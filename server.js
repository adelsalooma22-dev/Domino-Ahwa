'use strict';
// سيرفر دومينو القهوة - من غير أي مكتبات خارجية: node server.js
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const R = require('./rules');

const PORT = process.env.PORT || 3000;
const AWAY_MS = Number(process.env.AWAY_MS) || 45000;   // مهلة اللاعب الفاصل قبل اللعب بداله
const BOT_MS = Number(process.env.BOT_MS) || 1500;      // سرعة اللعب مكان اللي خرج
const STALE_MS = 25000;
const IDLE_ROOM_MS = 30 * 60 * 1000;
const MAX_ROOMS = 500;
const AVATARS = 12;

const rooms = new Map();
const FILES = {
  '/': ['index.html', 'text/html'],
  '/index.html': ['index.html', 'text/html'],
  '/style.css': ['style.css', 'text/css'],
  '/app.js': ['app.js', 'text/javascript'],
};

const now = () => Date.now();
const cleanName = n => String(n || '').replace(/[\u0000-\u001f\u007f‪-‮⁦-⁩]/g, '').trim().slice(0, 14) || 'ضيف';
const cleanAvatar = a => Number.isInteger(a) && a >= 0 && a < AVATARS ? a : 0;
const validToken = t => typeof t === 'string' && /^[a-f0-9]{32}$/.test(t);

function newCode() {
  const abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let c;
  do { c = Array.from({ length: 5 }, () => abc[crypto.randomInt(abc.length)]).join(''); } while (rooms.has(c));
  return c;
}
const newPlayer = (token, name, avatar) => ({ token, name: cleanName(name), avatar: cleanAvatar(avatar), streams: new Set(), seen: now(), left: false, awaySince: null });
const seatOf = (room, token) => room.seats.findIndex(s => s && !s.left && s.token === token);
const isOnline = s => !!s && !s.left && s.streams.size > 0 && now() - s.seen < STALE_MS;

function hostSeat(room) {
  if (isOnline(room.seats[room.host])) return room.host;
  const i = room.seats.findIndex(isOnline);
  return i >= 0 ? i : room.host;
}

function view(room, me) {
  const g = room.round;
  const over = g && g.result;
  return {
    code: room.code, max: room.max, public: room.public, teams: room.teams, target: room.target,
    phase: room.phase, me, host: hostSeat(room), version: room.version,
    seats: room.seats.map((s, i) => s && {
      name: s.name, avatar: s.avatar, online: isOnline(s), left: s.left,
      count: g ? g.hands[i].length : 0,
      ready: room.ready.has(i),
      autoIn: g && !g.result && g.turn === i && !isOnline(s) && s.awaySince && !s.left
        ? Math.max(0, Math.ceil((AWAY_MS - (now() - s.awaySince)) / 1000)) : null,
    }),
    scores: room.scores, history: room.history, matchId: room.matchId, matchWinner: room.matchWinner,
    game: g && {
      chain: g.chain, origin: g.origin, turn: g.turn, boneyard: g.boneyard.length, seq: g.seq,
      roundNo: room.history.length + (over ? 0 : 1), last: g.last, result: g.result,
      hand: g.hands[me],
      moves: !over && g.turn === me ? g.hands[me].map(t => R.validSides(g, t)) : null,
      reveal: over ? g.hands : null,
    },
  };
}

function send(res, event, data) {
  try { res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`); } catch (_) { /* اتقفل */ }
}
function broadcast(room) {
  room.version++;
  room.seats.forEach((s, i) => { if (s && !s.left) for (const res of s.streams) send(res, 'state', view(room, i)); });
}

function startMatch(room) {
  room.scores = new Array(room.teams ? 2 : room.max).fill(0);
  room.history = [];
  room.matchWinner = null;
  room.matchId = crypto.randomBytes(6).toString('hex');
  startRound(room, null);
}
function startRound(room, starter) {
  room.round = R.newRound(room.max, starter);
  room.starter = room.round.turn;
  room.phase = 'playing';
  room.ready.clear();
  room.turnAt = now();
  room.seats.forEach(s => { if (s && !isOnline(s)) s.awaySince = now(); });
}
function afterMove(room) {
  room.turnAt = now();
  const res = room.round.result;
  if (res && room.phase === 'playing') {
    if (res.side !== null) room.scores[res.side] += res.points;
    room.history.push({ side: res.side, points: res.points, blocked: res.blocked, scores: room.scores.slice() });
    room.ready.clear();
    if (res.side !== null && room.scores[res.side] >= room.target) {
      room.phase = 'matchEnd';
      room.matchWinner = res.side;
    } else room.phase = 'roundEnd';
  }
  broadcast(room);
}
function checkReady(room) {
  if (room.phase !== 'roundEnd' && room.phase !== 'matchEnd') return false;
  const online = room.seats.map((s, i) => (isOnline(s) ? i : -1)).filter(i => i >= 0);
  if (!online.length || !online.every(i => room.ready.has(i))) return false;
  if (room.phase === 'matchEnd') startMatch(room);
  else {
    const w = room.round.result.winner;
    startRound(room, w === null ? (room.starter + 1) % room.max : w);
  }
  return true;
}

function leaveRoom(room, i) {
  const s = room.seats[i];
  for (const res of s.streams) res.end();
  s.streams.clear();
  if (room.phase === 'lobby') room.seats[i] = null;
  else { s.left = true; s.awaySince = now(); room.ready.delete(i); }
  if (!room.seats.some(x => x && !x.left)) { rooms.delete(room.code); return; }
  if (room.host === i) room.host = room.seats.findIndex(x => x && !x.left);
  checkReady(room);
  broadcast(room);
}

function action(b) {
  const { type, token } = b;
  if (!validToken(token)) return { error: 'badRequest' };

  if (type === 'create') {
    if (rooms.size >= MAX_ROOMS) return { error: 'serverFull' };
    const max = b.max === 4 ? 4 : 2;
    const room = {
      code: newCode(), max, public: !!b.public, teams: max === 4 && b.teams !== false,
      target: [51, 101, 151].includes(b.target) ? b.target : 101,
      seats: new Array(max).fill(null), host: 0, phase: 'lobby', round: null, scores: [], history: [],
      ready: new Set(), version: 0, turnAt: now(), activeAt: now(), matchId: null, matchWinner: null,
    };
    room.seats[0] = newPlayer(token, b.name, b.avatar);
    rooms.set(room.code, room);
    return { code: room.code };
  }

  const room = rooms.get(String(b.code || '').toUpperCase().trim());
  if (!room) return { error: 'noRoom' };
  let i = seatOf(room, token);

  if (type === 'join') {
    if (i >= 0) { room.seats[i].name = cleanName(b.name); room.seats[i].avatar = cleanAvatar(b.avatar); broadcast(room); return { code: room.code }; }
    // لاعب خرج وراجع تاني يرجع لنفس كرسيه
    i = room.seats.findIndex(s => s && s.left && s.token === token);
    if (i < 0) i = room.seats.findIndex(s => !s);
    if (i < 0) i = room.seats.findIndex(s => s && s.left);
    if (i < 0) return { error: 'roomFull' };
    room.seats[i] = newPlayer(token, b.name, b.avatar);
    room.seats[i].awaySince = now();
    broadcast(room);
    return { code: room.code };
  }

  if (i < 0) return { error: 'notInRoom' };
  const me = room.seats[i];
  me.seen = now();
  room.activeAt = now();

  switch (type) {
    case 'ping': return {};
    case 'leave': leaveRoom(room, i); return {};
    case 'sit': {
      const to = b.seat;
      if (room.phase !== 'lobby' || !Number.isInteger(to) || to < 0 || to >= room.max || room.seats[to]) return { error: 'badRequest' };
      room.seats[to] = me; room.seats[i] = null;
      if (room.host === i) room.host = to;
      broadcast(room); return {};
    }
    case 'start':
      if (i !== hostSeat(room)) return { error: 'hostOnly' };
      if (room.phase !== 'lobby') return { error: 'badRequest' };
      if (!room.seats.every(isOnline)) return { error: 'needPlayers' };
      startMatch(room); broadcast(room); return {};
    case 'restart':
      if (i !== hostSeat(room)) return { error: 'hostOnly' };
      if (room.phase === 'lobby') return { error: 'badRequest' };
      startMatch(room); broadcast(room); return {};
    case 'ready':
      if (room.phase !== 'roundEnd' && room.phase !== 'matchEnd') return {};
      room.ready.add(i); checkReady(room); broadcast(room); return {};
    case 'play': case 'draw': case 'pass': {
      if (room.phase !== 'playing') return { error: 'roundOver' };
      // رقم الحركة بيمنع تنفيذ ضغطة قديمة أو مكررة
      if (b.seq !== room.round.seq) return { error: 'stale' };
      const err = type === 'play' ? R.play(room.round, i, b.tile, b.side, room.teams)
        : R[type](room.round, i, room.teams);
      if (err) return { error: err };
      afterMove(room); return {};
    }
    default: return { error: 'badRequest' };
  }
}

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  let url;
  try { url = new URL(req.url, 'http://x'); } catch (_) { res.writeHead(400); return res.end(); }

  if (req.method === 'POST' && url.pathname === '/api/action') {
    let body = '';
    req.on('data', d => { body += d; if (body.length > 4096) req.destroy(); });
    req.on('end', () => {
      try { json(res, 200, action(JSON.parse(body) || {})); }
      catch (e) { json(res, 400, { error: 'badRequest' }); }
    });
    return;
  }
  if (req.method !== 'GET') { res.writeHead(405); return res.end(); }

  if (url.pathname === '/api/events') {
    const room = rooms.get(url.searchParams.get('code'));
    const token = url.searchParams.get('token');
    const i = room && validToken(token) ? seatOf(room, token) : -1;
    res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache, no-transform', Connection: 'keep-alive', 'X-Accel-Buffering': 'no' });
    if (i < 0) { send(res, 'gone', {}); return res.end(); }
    const s = room.seats[i];
    // اتصال واحد لكل لاعب: الأحدث بيكسب
    for (const old of s.streams) { send(old, 'replaced', {}); old.end(); }
    s.streams.clear();
    s.streams.add(res);
    s.seen = now(); s.awaySince = null; room.activeAt = now();
    res.write('retry: 2000\n\n');
    broadcast(room);
    req.on('close', () => {
      if (!s.streams.delete(res)) return;
      if (rooms.get(room.code) !== room || s.left || s.streams.size) return;
      s.awaySince = now();
      checkReady(room);
      broadcast(room);
    });
    return;
  }

  if (url.pathname === '/api/rooms') {
    const list = [];
    for (const r of rooms.values()) {
      if (!r.public || !r.seats.some(isOnline)) continue;
      const free = r.seats.filter(s => !s || s.left).length;
      if (!free) continue;
      const h = r.seats[hostSeat(r)];
      list.push({ code: r.code, host: h.name, avatar: h.avatar, max: r.max, players: r.max - free, target: r.target, teams: r.teams, playing: r.phase !== 'lobby' });
    }
    return json(res, 200, { rooms: list.slice(0, 50) });
  }

  const f = FILES[url.pathname];
  if (!f) { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(path.join(__dirname, f[0]), (err, data) => {
    if (err) { res.writeHead(500); return res.end(); }
    res.writeHead(200, { 'Content-Type': f[1] + '; charset=utf-8', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
});

// نبضة كل ثانية: حالة الاتصال، اللعب التلقائي، مسح الأوض الفاضية
let beat = 0;
setInterval(() => {
  beat++;
  for (const room of rooms.values()) {
    let changed = false;
    room.seats.forEach(s => {
      if (!s || s.left) return;
      const on = isOnline(s);
      if (!on && !s.awaySince) { s.awaySince = now(); changed = true; }
      if (on && s.awaySince) { s.awaySince = null; changed = true; }
      if (beat % 10 === 0) for (const res of s.streams) send(res, 'ping', {});
    });
    const anyone = room.seats.some(isOnline);
    if (anyone) room.activeAt = now();
    else if (now() - room.activeAt > IDLE_ROOM_MS) { rooms.delete(room.code); continue; }

    if (checkReady(room)) changed = true;

    if (anyone && room.phase === 'playing') {
      const s = room.seats[room.round.turn];
      const wait = s.left ? BOT_MS : AWAY_MS;
      if (!isOnline(s) && now() - Math.max(room.turnAt, s.left ? 0 : s.awaySince) >= wait) {
        R.autoMove(room.round, room.teams);
        afterMove(room);
        continue;
      }
      if (!isOnline(s) && !s.left) changed = true; // تحديث العداد
    }
    if (changed) broadcast(room);
  }
}, Math.min(1000, BOT_MS)).unref();

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`☕ دومينو القهوة شغالة:  http://localhost:${PORT}`);
    for (const list of Object.values(os.networkInterfaces()))
      for (const n of list || []) if (n.family === 'IPv4' && !n.internal) console.log(`   من موبايل على نفس الواي فاي:  http://${n.address}:${PORT}`);
  });
}
module.exports = server;
