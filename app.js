'use strict';
/* ============ النصوص ============ */
const L = {
  ar: {
    title: 'دومينو القهوة', sub: 'قعدة بلدي مع صحابك', nick: 'اسمك في القهوة', nickPh: 'مثلاً: أبو حميد', avatar: 'اختار شكلك',
    create: 'افتح ترابيزة', players: 'عدد اللعيبة', p2: 'لاعبين', p4: '٤ لعيبة', mode: 'طريقة اللعب', teams: 'شراكة ٢ ضد ٢', solo: 'كل واحد لوحده',
    target: 'الماتش على كام نقطة', privacy: 'الترابيزة', priv: 'خاصة بالكود', pub: 'عامة', createBtn: 'افتح الترابيزة', join: 'ادخل بكود',
    codePh: 'كود الأوضة', joinBtn: 'ادخل', publicRooms: 'ترابيزات عامة', noRooms: 'مفيش ترابيزات عامة دلوقتي', history: 'سجل الماتشات', profile: 'بروفايلي',
    played: 'ماتشات', wins: 'كسبت', losses: 'خسرت', noHistory: 'لسه مالعبتش ماتشات', needName: 'اكتب اسمك الأول',
    roomCode: 'كود الترابيزة', share: 'ابعت الدعوة', copied: 'اتنسخ اللينك', shareText: 'تعالى العب دومينو معايا! الكود', empty: 'كرسي فاضي، دوس تقعد', waiting: 'مستني صاحب الترابيزة يبدأ', waitPlayers: 'مستنيين الباقيين', start: 'ابدأ اللعب', leave: 'قوم من الترابيزة',
    team: 'فريق', you: 'إنت', online: 'متصل', offline: 'فاصل', leftSeat: 'خرج (الكمبيوتر بيلعب)', host: 'صاحب الترابيزة',
    yourTurn: 'دورك', firstTile: 'دورك: ابدأ بالقطعة المنورة', pickSide: 'اختار الطرف', turnOf: 'دور {n}', draw: 'اسحب', pass: 'خبّط (باص)', yard: 'السحب',
    autoIn: '{n} فاصل، هيتلعب بداله بعد {s} ث', didDraw: '{n} سحب', didPass: '{n} خبّط',
    domino: 'دومينو!', blocked: 'اللعب قفل!', draw0: 'قفلة بالتعادل، محدش خد نقط', roundWin: '{n} كسب {p} نقطة', next: 'الدور الجاي', ready: 'جاهز، مستنيين الباقي',
    matchWin: 'مبروك، كسبتوا الماتش!', matchWinSolo: 'مبروك، كسبت الماتش!', matchLose: '{n} كسب الماتش', rematch: 'ماتش تاني', restart: 'ابدأ الماتش من الأول', confirmRestart: 'النقط كلها هتتصفر. متأكد؟', confirmLeave: 'متأكد إنك عايز تقوم؟', yes: 'أيوه', no: 'لأ', close: 'اقفل', home: 'الرئيسية',
    scoreboard: 'ورقة النقط', round: 'الدور', menu: 'القائمة', reconnecting: 'الاتصال فصل، بنحاول نرجّعه…', replaced: 'اللعبة اتفتحت في صفحة تانية', resume: 'ارجع لترابيزتك', pipsLeft: 'فاضل معاه', win: 'فوز', lose: 'خسارة', lang: 'English',
    err: { noRoom: 'مفيش ترابيزة بالكود ده', roomFull: 'الترابيزة مليانة', notInRoom: 'إنت مش على الترابيزة دي', notYourTurn: 'مش دورك', badMove: 'القطعة دي متركبش هنا', badTile: 'القطعة مش معاك', canPlay: 'معاك قطعة تركب', mustDraw: 'لازم تسحب الأول', emptyYard: 'السحب خلص', needPlayers: 'لازم كل الكراسي تبقى مليانة ومتصلة', hostOnly: 'صاحب الترابيزة بس', serverFull: 'السيرفر مليان', net: 'مفيش اتصال بالسيرفر', badRequest: 'حصلت مشكلة', roundOver: 'الدور خلص', stale: '' },
  },
  en: {
    title: 'Domino Ahwa', sub: 'A baladi coffee shop table', nick: 'Your nickname', nickPh: 'e.g. Abu Hamid', avatar: 'Pick an avatar',
    create: 'New table', players: 'Players', p2: '2 players', p4: '4 players', mode: 'Mode', teams: 'Teams 2 vs 2', solo: 'Every player alone',
    target: 'Match target', privacy: 'Table', priv: 'Private (code)', pub: 'Public', createBtn: 'Open table', join: 'Join with code',
    codePh: 'Room code', joinBtn: 'Join', publicRooms: 'Public tables', noRooms: 'No public tables right now', history: 'Match history', profile: 'My profile',
    played: 'Matches', wins: 'Won', losses: 'Lost', noHistory: 'No matches yet', needName: 'Enter a nickname first',
    roomCode: 'Room code', share: 'Send invite', copied: 'Link copied', shareText: 'Come play dominoes with me! Code', empty: 'Empty chair, tap to sit', waiting: 'Waiting for the host to start', waitPlayers: 'Waiting for players', start: 'Start game', leave: 'Leave table',
    team: 'Team', you: 'You', online: 'Online', offline: 'Disconnected', leftSeat: 'Left (computer plays)', host: 'Host',
    yourTurn: 'Your turn', firstTile: 'Your turn: open with the lit tile', pickSide: 'Pick an end', turnOf: "{n}'s turn", draw: 'Draw', pass: 'Knock (pass)', yard: 'Boneyard',
    autoIn: '{n} disconnected, auto-play in {s}s', didDraw: '{n} drew', didPass: '{n} passed',
    domino: 'Domino!', blocked: 'Game blocked!', draw0: 'Blocked tie, no points', roundWin: '{n} scores {p}', next: 'Next round', ready: 'Ready, waiting for others',
    matchWin: 'Your team won the match!', matchWinSolo: 'You won the match!', matchLose: '{n} won the match', rematch: 'Rematch', restart: 'Restart match', confirmRestart: 'All scores reset. Sure?', confirmLeave: 'Leave this table?', yes: 'Yes', no: 'No', close: 'Close', home: 'Home',
    scoreboard: 'Score sheet', round: 'Round', menu: 'Menu', reconnecting: 'Connection lost, reconnecting…', replaced: 'The game was opened in another tab', resume: 'Back to your table', pipsLeft: 'Pips left', win: 'Won', lose: 'Lost', lang: 'عربي',
    err: { noRoom: 'No table with that code', roomFull: 'Table is full', notInRoom: 'You are not at this table', notYourTurn: 'Not your turn', badMove: "That tile doesn't fit there", badTile: "You don't have that tile", canPlay: 'You have a playable tile', mustDraw: 'You must draw first', emptyYard: 'Boneyard is empty', needPlayers: 'All chairs must be filled and online', hostOnly: 'Host only', serverFull: 'Server is full', net: 'Cannot reach the server', badRequest: 'Something went wrong', roundOver: 'Round is over', stale: '' },
  },
};
const AV = ['🧔🏽', '👨🏽', '👩🏽', '👴🏽', '👵🏽', '🧕🏽', '👳🏽', '😎', '🐪', '🐈', '🦅', '☕'];

/* ============ التخزين ============ */
const store = {
  get(k, d) { try { const v = localStorage.getItem('ahwa.' + k); return v === null ? d : JSON.parse(v); } catch (_) { return d; } },
  set(k, v) { try { localStorage.setItem('ahwa.' + k, JSON.stringify(v)); } catch (_) { /* وضع خاص */ } },
};
const hex = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
let token = store.get('token', null);
if (!token) { token = hex(); store.set('token', token); }

const S = {
  lang: store.get('lang', 'ar'), name: store.get('name', ''), avatar: store.get('avatar', 0), sound: store.get('sound', true),
  code: store.get('code', null), state: null, es: null, lastMsg: 0, online: true, sel: null, busy: false,
  opts: { max: 2, teams: true, target: 101, public: false }, modal: null, rooms: [], seen: null,
  joinCode: (new URLSearchParams(location.search).get('room') || '').toUpperCase().slice(0, 5),
};
const t = (k, v = {}) => String(L[S.lang][k] ?? k).replace(/\{(\w)\}/g, (_, x) => v[x]);

/* ============ DOM ============ */
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v === null || v === undefined) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'class') e.className = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(Infinity)) if (c !== null && c !== undefined && c !== false) e.append(c);
  return e;
}
const svg = markup => { const d = h('div'); d.innerHTML = markup; return d.firstElementChild; };
const $app = document.getElementById('app'), $modal = document.getElementById('modal'), $toast = document.getElementById('toast');
let toastTimer;
function toast(msg) {
  if (!msg) return;
  $toast.textContent = msg; $toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $toast.classList.remove('show'), 2600);
}

/* رسومات أصلية */
const LANTERN = '<svg class="lantern" viewBox="0 0 54 78"><path d="M27 0v14" stroke="#c9953c" stroke-width="2"/><path d="M17 20q10-12 20 0z" fill="#b57e28"/><path d="M14 20h26l6 18-9 24H17L8 38z" fill="#ffcf6b" stroke="#8a5a17" stroke-width="3"/><path d="M27 20v42M14 20l6 18-3 24M40 20l-6 18 3 24M8 38h38" stroke="#8a5a17" stroke-width="2" fill="none"/><path d="M17 62h20l-5 8H22z" fill="#b57e28"/><circle cx="27" cy="74" r="3" fill="#c9953c"/></svg>';
const CHAIR = '<svg viewBox="0 0 84 100"><g stroke="#c98d4a" stroke-width="5" fill="none" stroke-linecap="round"><path d="M20 58V18q22-20 44 0v40"/><path d="M32 56V30q10-12 20 0v26"/><path d="M18 62l-6 34M66 62l6 34M30 66l-2 26M54 66l2 26M16 82h52"/></g><ellipse cx="42" cy="60" rx="30" ry="8" fill="#d8a15a" stroke="#7a4a1e" stroke-width="2"/></svg>';
const SHISHA = '<svg viewBox="0 0 84 100"><path d="M30 14h20l-4 10h-12zM37 24h6v36h-6z" fill="#d6a54c"/><path d="M40 4q-8 4 0 10" stroke="#eee" stroke-width="2" fill="none" opacity=".6"/><path d="M36 58q-26 12-16 30 5 8 20 8t20-8q10-18-16-30z" fill="#2d8f86" stroke="#d6a54c" stroke-width="3"/><path d="M43 44q34 0 32 28T54 86" stroke="#8d2b24" stroke-width="5" fill="none" stroke-linecap="round"/></svg>';
const TEA = '<svg viewBox="0 0 44 58"><ellipse cx="22" cy="50" rx="20" ry="6" fill="#d9dde0" stroke="#8c949a"/><path d="M11 14h22l-4 34q-7 4-14 0z" fill="rgba(255,255,255,.35)" stroke="#eef" stroke-width="1.5"/><path d="M13 23h18l-3 24q-6 3-12 0z" fill="#9a3b12"/><path d="M24 24q4-14 10-18" stroke="#4d8a3c" stroke-width="3" fill="none"/><path d="M18 10q-5-4 0-9" stroke="#fff" opacity=".6" fill="none"/></svg>';

const PIPS = [[], [4], [2, 6], [2, 4, 6], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
function half(n) {
  const el = h('div', { class: 'half' });
  for (let i = 0; i < 9; i++) el.append(h('i', { class: PIPS[n].includes(i) ? 'p' : '' }));
  return el;
}
const tileEl = (a, b, horiz) => h('div', { class: 'tile' + (horiz ? ' h' : '') }, half(a), half(b));

/* ============ الصوت ============ */
let ac;
function audio() {
  if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
  if (ac && ac.state !== 'running') ac.resume().catch(() => {});
  return ac;
}
document.addEventListener('pointerdown', audio);
function tone(freq, at, dur, type = 'sine', vol = .15) {
  const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(freq, s);
  g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(.001, s + dur);
  o.connect(g).connect(ac.destination); o.start(s); o.stop(s + dur);
}
function click(at, vol = .5) {
  const n = ac.sampleRate * .05, buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 5);
  const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  src.buffer = buf; f.type = 'bandpass'; f.frequency.value = 1800; g.gain.value = vol * 2;
  src.connect(f).connect(g).connect(ac.destination); src.start(ac.currentTime + at);
}
function sfx(kind) {
  if (!S.sound || !audio()) return;
  if (kind === 'play') { click(0, .8); tone(160, 0, .12, 'triangle', .25); }
  if (kind === 'draw') { click(0, .25); click(.07, .2); }
  if (kind === 'pass') { tone(110, 0, .12, 'triangle', .4); tone(100, .17, .14, 'triangle', .4); }
  if (kind === 'turn') { tone(660, .15, .14); tone(880, .27, .2); }
  if (kind === 'win') [523, 659, 784, 1047].forEach((f, i) => tone(f, .2 + i * .12, .28, 'triangle'));
  if (kind === 'lose') [392, 330, 262].forEach((f, i) => tone(f, .2 + i * .16, .3, 'triangle'));
}

/* ============ الشبكة ============ */
async function api(type, extra = {}) {
  try {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 12000);
    const r = await fetch('api/action', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctl.signal, body: JSON.stringify({ type, token, code: S.code, ...extra }) });
    clearTimeout(timer);
    return await r.json();
  } catch (_) { return { error: 'net' }; }
}
const showErr = r => { if (r.error) toast(L[S.lang].err[r.error] ?? L[S.lang].err.badRequest); return !r.error; };
async function act(type, extra) {
  if (S.busy) return;
  S.busy = true;
  const r = await api(type, extra);
  S.busy = false;
  showErr(r);
}
function disconnect() { if (S.es) S.es.close(); S.es = null; }
function connect() {
  disconnect();
  if (!S.code) return;
  const es = new EventSource(`api/events?code=${encodeURIComponent(S.code)}&token=${token}`);
  S.es = es; S.lastMsg = Date.now();
  const on = (name, fn) => es.addEventListener(name, e => { if (S.es !== es) return; S.lastMsg = Date.now(); fn(JSON.parse(e.data)); });
  on('state', st => { const back = !S.online; S.online = true; onState(st, back); });
  on('ping', () => {});
  on('gone', () => { exitRoom(); toast(L[S.lang].err.noRoom); });
  on('replaced', () => { disconnect(); S.state = null; S.code = null; closeModal(); render(); toast(t('replaced')); });
  es.onerror = () => {
    if (S.es !== es) return;
    if (S.online) { S.online = false; render(); }
    if (es.readyState === 2) setTimeout(() => { if (S.es === es) connect(); }, 2000);
  };
}
setInterval(async () => {
  if (!S.code || !S.es) return;
  if (Date.now() - S.lastMsg > 32000) { S.online = false; render(); connect(); return; }
  const r = await api('ping');
  if (r.error === 'noRoom' || r.error === 'notInRoom') { exitRoom(); toast(L[S.lang].err[r.error]); }
  else if (r.error === 'net' && S.online) { S.online = false; render(); }
  else if (!r.error && !S.online) connect();
}, 8000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.code) connect(); });
window.addEventListener('online', () => { if (S.code) connect(); });

function enterRoom(code) { S.code = code; store.set('code', code); S.state = null; S.seen = null; S.sel = null; S.online = true; closeModal(); connect(); history.replaceState(null, '', location.pathname); S.joinCode = ''; }
function exitRoom() { disconnect(); S.code = null; S.state = null; store.set('code', null); closeModal(); render(); loadRooms(); }

function onState(st, reconnected) {
  const prev = S.seen;
  S.state = st;
  const g = st.game;
  const key = g ? `${st.matchId}.${g.roundNo}.${g.seq}` : null;
  let fresh = false;
  if (g) {
    if (prev && prev.key !== key && !reconnected && g.last && prev.round === `${st.matchId}.${g.roundNo}`) {
      fresh = g.last.type === 'play';
      sfx(g.last.type);
      if (g.last.type !== 'play' && g.last.seat !== st.me) toast(t(g.last.type === 'draw' ? 'didDraw' : 'didPass', { n: st.seats[g.last.seat]?.name || '' }));
    }
    const myTurn = !g.result && g.turn === st.me;
    if (myTurn && !(prev && prev.myTurn)) sfx('turn');
    if (prev && !prev.over && g.result) sfx(g.result.side === mySide(st) ? 'win' : 'lose');
    if (!prev || prev.key !== key) S.sel = null;
    S.seen = { key, round: `${st.matchId}.${g.roundNo}`, myTurn, over: !!g.result };
  } else S.seen = null;
  if (st.phase === 'matchEnd') saveMatch(st);
  // النوافذ بتاعة الأدوار بتتحدث مع الحالة
  if (st.phase === 'roundEnd' || st.phase === 'matchEnd') { if (!S.modal || S.modal === 'result') S.modal = 'result'; }
  else if (S.modal === 'result') S.modal = null;
  render(fresh);
}

const mySide = st => (st.teams ? st.me % 2 : st.me);
function sideName(st, side) {
  if (!st.teams) return st.seats[side]?.name || '—';
  return [side, side + 2].map(i => st.seats[i]?.name).filter(Boolean).join(' + ');
}
function saveMatch(st) {
  const list = store.get('history', []);
  if (list.some(m => m.id === st.matchId)) return;
  list.unshift({ id: st.matchId, at: Date.now(), won: st.matchWinner === mySide(st), sides: st.scores.map((s, i) => ({ n: sideName(st, i), s })) });
  store.set('history', list.slice(0, 30));
  const p = store.get('stats', { played: 0, wins: 0 });
  p.played++; if (st.matchWinner === mySide(st)) p.wins++;
  store.set('stats', p);
}

/* ============ الرئيسية ============ */
function seg(options, value, onPick) {
  return h('div', { class: 'seg' }, options.map(([v, label]) => h('button', { class: v === value ? 'on' : '', 'aria-pressed': String(v === value), onclick: () => onPick(v) }, label)));
}
function setLang(l) { S.lang = l; store.set('lang', l); render(); renderModal(); }
function needName() {
  if (S.name.trim()) return true;
  toast(t('needName')); document.getElementById('nick')?.focus(); return false;
}
async function createRoom() {
  if (!needName() || S.busy) return;
  S.busy = true;
  const r = await api('create', { name: S.name, avatar: S.avatar, ...S.opts });
  S.busy = false;
  if (showErr(r)) enterRoom(r.code);
}
async function joinRoom(code) {
  code = code.trim().toUpperCase();
  if (!needName() || !code || S.busy) return;
  S.busy = true;
  const r = await api('join', { code, name: S.name, avatar: S.avatar });
  S.busy = false;
  if (showErr(r)) enterRoom(r.code);
}
function roomsList() {
  if (!S.rooms.length) return h('p', { class: 'muted center' }, t('noRooms'));
  return S.rooms.map(r => h('div', { class: 'item' }, h('span', { class: 'av' }, AV[r.avatar]),
    h('div', { class: 'grow' }, h('div', {}, h('bdi', {}, r.host)), h('div', { class: 'muted' }, `${r.players}/${r.max} · ${r.target}${r.max === 4 ? ' · ' + t(r.teams ? 'teams' : 'solo') : ''}`)),
    h('button', { class: 'btn small', onclick: () => joinRoom(r.code) }, t('joinBtn'))));
}
async function loadRooms() {
  if (S.code || document.hidden) return;
  try {
    const r = await (await fetch('api/rooms')).json();
    S.rooms = r.rooms || [];
    document.getElementById('rooms')?.replaceChildren(...[roomsList()].flat());
  } catch (_) { /* هنحاول تاني */ }
}
setInterval(loadRooms, 4000);

function home() {
  const o = S.opts, pick = (k, v) => { o[k] = v; render(); };
  const codeInput = h('input', { type: 'text', id: 'code', maxlength: 5, placeholder: t('codePh'), dir: 'ltr', autocapitalize: 'characters', autocomplete: 'off', value: S.joinCode, oninput: e => { S.joinCode = e.target.value.toUpperCase(); }, onkeydown: e => { if (e.key === 'Enter') joinRoom(S.joinCode); } });
  return h('div', { class: 'screen scroll' }, h('div', { class: 'wrap' },
    h('div', { class: 'row' }, h('button', { class: 'btn alt small', onclick: () => setLang(S.lang === 'ar' ? 'en' : 'ar') }, t('lang')), h('div', { class: 'grow' }),
      h('button', { class: 'icon', 'aria-label': t('history'), onclick: () => openModal('history') }, '📜'), soundBtn()),
    h('div', { class: 'hero' }, svg(LANTERN), h('div', { class: 'sign' }, h('h1', {}, t('title')), h('p', {}, t('sub')))),
    S.joinCode.length === 5 && h('button', { class: 'btn', onclick: () => joinRoom(S.joinCode) }, `${t('joinBtn')} ‎${S.joinCode}`),
    h('div', { class: 'card' }, h('label', { for: 'nick' }, t('nick')),
      h('input', { type: 'text', id: 'nick', maxlength: 14, placeholder: t('nickPh'), value: S.name, autocomplete: 'nickname', oninput: e => { S.name = e.target.value; store.set('name', S.name); } }),
      h('label', {}, t('avatar')), h('div', { class: 'avatars' }, AV.map((a, i) => h('button', { class: i === S.avatar ? 'on' : '', 'aria-label': `${t('avatar')} ${i + 1}`, onclick: () => { S.avatar = i; store.set('avatar', i); render(); } }, a)))),
    h('div', { class: 'card' }, h('h2', {}, t('join')),
      h('div', { class: 'row' }, h('div', { class: 'grow' }, codeInput), h('button', { class: 'btn', onclick: () => joinRoom(S.joinCode) }, t('joinBtn')))),
    h('div', { class: 'card' }, h('h2', {}, t('create')),
      h('label', {}, t('players')), seg([[2, t('p2')], [4, t('p4')]], o.max, v => pick('max', v)),
      o.max === 4 && [h('label', {}, t('mode')), seg([[true, t('teams')], [false, t('solo')]], o.teams, v => pick('teams', v))],
      h('label', {}, t('target')), seg([[51, '51'], [101, '101'], [151, '151']], o.target, v => pick('target', v)),
      h('label', {}, t('privacy')), seg([[false, t('priv')], [true, t('pub')]], o.public, v => pick('public', v)),
      h('button', { class: 'btn', onclick: createRoom }, t('createBtn'))),
    h('div', { class: 'card' }, h('h2', {}, t('publicRooms')), h('div', { id: 'rooms', class: 'card', style: 'background:none;border:0;padding:0;box-shadow:none' }, roomsList())),
    h('div', { class: 'decor' }, svg(CHAIR), svg(SHISHA), svg(CHAIR))));
}

/* ============ الانتظار ============ */
async function share() {
  const url = `${location.origin}${location.pathname}?room=${S.code}`;
  const text = `${t('shareText')}: ${S.code}`;
  if (navigator.share) { try { await navigator.share({ title: t('title'), text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(`${text}\n${url}`); toast(t('copied')); }
  catch (_) { prompt(t('share'), url); }
}
function lobby(st) {
  const full = st.seats.every(s => s && s.online);
  return h('div', { class: 'screen scroll' }, offlineBar(), h('div', { class: 'wrap' },
    h('div', { class: 'row' }, h('button', { class: 'btn alt small', onclick: () => act('leave').then(exitRoom) }, t('leave')), h('div', { class: 'grow' }), soundBtn()),
    h('div', { class: 'card' }, h('h2', { class: 'center' }, t('roomCode')), h('div', { class: 'code' }, st.code), h('button', { class: 'btn', onclick: share }, t('share'))),
    h('div', { class: 'card' }, h('p', { class: 'muted center' }, `${st.max === 2 ? t('p2') : t('p4') + ' · ' + t(st.teams ? 'teams' : 'solo')} · ${st.target}`),
      st.seats.map((s, i) => {
        const team = st.teams ? `${t('team')} ${i % 2 + 1}` : '';
        if (!s) return h('button', { class: 'item seat empty', onclick: () => act('sit', { seat: i }) }, h('span', { class: 'av' }, '🪑'), h('div', { class: 'grow' }, t('empty'), h('div', { class: 'muted' }, team)));
        return h('div', { class: 'item seat' }, h('span', { class: 'av' }, AV[s.avatar]), h('div', { class: 'grow' },
          h('div', {}, h('bdi', {}, s.name), i === st.me ? ` (${t('you')})` : '', i === st.host ? ' 👑' : ''),
          h('div', { class: 'muted' }, h('span', { class: 'dot' + (s.online ? '' : ' off') }), t(s.online ? 'online' : 'offline'), team && ` · ${team}`)));
      })),
    st.me === st.host ? h('button', { class: 'btn', disabled: !full, onclick: () => act('start') }, t(full ? 'start' : 'waitPlayers'))
      : h('p', { class: 'center' }, t(full ? 'waiting' : 'waitPlayers'))));
}

/* ============ الترابيزة ============ */
// ترتيب القطع على الترابيزة على شكل تعبان. الوحدة = عرض القطعة
function layout(chain, origin, limit) {
  const out = new Array(chain.length);
  if (!chain.length) return out;
  const [oa, ob] = chain[origin], od = oa === ob;
  out[origin] = od ? { x: -.5, y: -1, w: 1, h: 2, a: oa, b: ob } : { x: -1, y: -.5, w: 2, h: 1, a: oa, b: ob };
  for (const arm of [1, -1]) {
    let ex = arm * (od ? .5 : 1), ey = 0, dir = arm, flat = false;
    for (let i = origin + arm; i >= 0 && i < chain.length; i += arm) {
      const [a, b] = chain[i];
      const inner = arm === 1 ? a : b, outer = arm === 1 ? b : a;
      const dbl = a === b && !flat, len = dbl ? 1 : 2;
      if (a !== b && !flat && Math.abs(ex + dir * len) > limit) {
        // قطعة الركن
        const x = dir > 0 ? ex : ex - 1;
        out[i] = arm === 1 ? { x, y: ey - .5, w: 1, h: 2, a: inner, b: outer } : { x, y: ey - 1.5, w: 1, h: 2, a: outer, b: inner };
        ex += dir; ey += arm * 2; dir = -dir; flat = true;
        continue;
      }
      const x = dir > 0 ? ex : ex - len;
      out[i] = dbl ? { x, y: ey - 1, w: 1, h: 2, a, b } : { x, y: ey - .5, w: 2, h: 1, a: dir > 0 ? inner : outer, b: dir > 0 ? outer : inner };
      ex += dir * len; flat = false;
    }
  }
  return out;
}

const U = 40;
let boardView = null; // آخر تحجيم، علشان الحركة تبقى ناعمة
function drawBoard(st, fresh) {
  const table = document.querySelector('.table'); if (!table || !st.game) return;
  const g = st.game, W = table.clientWidth, H = table.clientHeight;
  const limit = Math.max(4.5, Math.min(11, Math.round(W / H * 7 * 2) / 2));
  const placed = layout(g.chain, g.origin, limit);

  // أماكن مقترحة للقطعة المختارة
  const ghosts = [];
  if (S.sel !== null && g.moves) {
    const tile = g.hand[S.sel];
    for (const side of g.moves[S.sel]) {
      const l = g.chain[0][0], r = g.chain[g.chain.length - 1][1], [a, b] = tile;
      const next = side === 'left' ? [b === l ? a : b, l] : [r, a === r ? b : a];
      const c = side === 'left' ? [next, ...g.chain] : [...g.chain, next];
      const o = side === 'left' ? g.origin + 1 : g.origin;
      ghosts.push({ side, tile, p: layout(c, o, limit)[side === 'left' ? 0 : c.length - 1] });
    }
  }
  const all = placed.concat(ghosts.map(x => x.p));
  let x1 = -4, x2 = 4, y1 = -3, y2 = 3;
  for (const p of all) { x1 = Math.min(x1, p.x); x2 = Math.max(x2, p.x + p.w); y1 = Math.min(y1, p.y); y2 = Math.max(y2, p.y + p.h); }
  const scale = Math.min((W - 20) / ((x2 - x1) * U), (H - 56) / ((y2 - y1) * U), 1.1);
  const tx = W / 2 - (x1 + x2) / 2 * U * scale, ty = (H - 24) / 2 - (y1 + y2) / 2 * U * scale;
  const board = h('div', { class: 'board' });
  const lastIdx = g.last && g.last.type === 'play' ? (g.last.side === 'left' ? 0 : g.chain.length - 1) : -1;
  let lastEl = null;
  placed.forEach((p, i) => {
    const el = tileEl(p.a, p.b, p.w === 2);
    el.style.left = p.x * U + 'px'; el.style.top = p.y * U + 'px';
    if (i === lastIdx) { el.classList.add('last'); lastEl = el; }
    board.append(el);
  });
  for (const gh of ghosts) {
    board.append(h('button', { class: 'ghost', 'data-side': gh.side, 'aria-label': t('pickSide'), style: `left:${gh.p.x * U}px;top:${gh.p.y * U}px;width:${gh.p.w * U}px;height:${gh.p.h * U}px`, onclick: () => playTile(gh.tile, gh.side) }));
  }
  const target = `translate(${tx}px,${ty}px) scale(${scale})`;
  board.style.transform = boardView || target;
  table.querySelector('.board')?.remove();
  table.append(board);
  if (boardView !== target) { board.getBoundingClientRect(); board.style.transform = target; }
  boardView = target;

  if (fresh && lastEl && lastEl.animate) {
    // القطعة بتطير من مكان اللاعب لمكانها
    const from = document.querySelector(`[data-seat="${g.last.seat}"]`)?.getBoundingClientRect();
    const tb = table.getBoundingClientRect(), p = placed[lastIdx];
    if (from) {
      const cx = tb.left + table.clientLeft + tx + (p.x + p.w / 2) * U * scale, cy = tb.top + table.clientTop + ty + (p.y + p.h / 2) * U * scale;
      const dx = (from.left + from.width / 2 - cx) / scale, dy = Math.max(-cy + tb.top, from.top + from.height / 2 - cy) / scale;
      // الترابيزة بتقص اللي بره حدودها
      lastEl.animate([{ transform: `translate(${dx * .7}px,${dy * .7}px) scale(1.7) rotate(25deg)`, opacity: .4 }, { transform: 'scale(1.25)', opacity: 1, offset: .75 }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.3,.7,.3,1)' });
    }
  }
}
function playTile(tile, side) { S.sel = null; act('play', { tile, side, seq: S.state.game.seq }); }
function tapTile(i) {
  const g = S.state.game;
  if (!g.moves) return toast(L[S.lang].err.notYourTurn);
  const sides = g.moves[i];
  if (!sides.length) return toast(L[S.lang].err.badMove);
  if (sides.length === 1) return playTile(g.hand[i], sides[0]);
  S.sel = S.sel === i ? null : i; render();
}
function playerChip(st, i) {
  const s = st.seats[i], g = st.game;
  return h('div', { class: 'player' + (!g.result && g.turn === i ? ' turn' : ''), 'data-seat': i },
    h('span', { class: 'av' }, s.left ? '🤖' : AV[s.avatar]),
    h('div', { class: 'info' }, h('div', { class: 'name' }, h('span', { class: 'dot' + (s.online ? '' : ' off'), title: t(s.left ? 'leftSeat' : s.online ? 'online' : 'offline') }), h('bdi', {}, s.name), st.teams && i !== st.me && i % 2 === st.me % 2 ? ' 🤝' : ''),
      i === st.me ? h('div', {}, t('you')) : h('div', { class: 'row' }, h('span', { class: 'backs' }, Array.from({ length: Math.min(s.count, 10) }, () => h('i'))), h('b', {}, s.count))));
}
function game(st) {
  const g = st.game, mine = !g.result && g.turn === st.me, cur = st.seats[g.turn];
  const others = [];
  for (let k = st.max - 1; k >= 1; k--) others.push((st.me + k) % st.max);
  const canAny = mine && g.moves.some(m => m.length);
  let banner = '';
  if (!g.result) {
    if (cur.autoIn !== null) banner = t('autoIn', { n: cur.name, s: cur.autoIn });
    else if (mine) banner = t(S.sel !== null ? 'pickSide' : g.chain.length ? 'yourTurn' : 'firstTile');
    else banner = t('turnOf', { n: cur.name });
  }
  const sides = st.scores.map((v, i) => h('div', { class: 'score' }, h('span', {}, h('bdi', {}, sideName(st, i))), h('b', {}, v)));
  return h('div', { class: 'screen' }, offlineBar(),
    h('div', { class: 'top' }, h('button', { class: 'icon', 'aria-label': t('menu'), onclick: () => openModal('menu') }, '☰'),
      h('div', { class: 'scores', onclick: () => openModal('score') }, sides), soundBtn()),
    h('div', { class: 'opps' }, others.map(i => playerChip(st, i))),
    h('div', { class: 'tablewrap' }, h('div', { class: 'table' }, h('div', { class: 'glass a' }, svg(TEA)), h('div', { class: 'glass b' }, svg(TEA)),
      banner && h('div', { class: 'banner' + (mine ? ' mine' : '') }, banner))),
    h('div', { class: 'mebar' }, playerChip(st, st.me), h('div', { class: 'spacer' }),
      st.max === 2 && h('span', { class: 'muted' }, `${t('yard')}: ${g.boneyard}`),
      mine && !canAny && (g.boneyard ? h('button', { class: 'btn small', id: 'draw', onclick: () => act('draw', { seq: g.seq }) }, `${t('draw')} (${g.boneyard})`)
        : h('button', { class: 'btn red small', id: 'pass', onclick: () => act('pass', { seq: g.seq }) }, t('pass'))),
      (st.phase === 'roundEnd' || st.phase === 'matchEnd') && h('button', { class: 'btn small', onclick: () => openModal('result') }, t('scoreboard'))),
    h('div', { class: 'hand' + (g.hand.length > 9 ? ' many' : '') }, g.hand.map((tl, i) => {
      const ok = mine && g.moves[i].length > 0;
      return h('button', { class: ok ? (S.sel === i ? 'can sel' : 'can') : mine ? 'no' : '', 'aria-label': `${tl[0]} - ${tl[1]}`, onclick: () => tapTile(i) }, tileEl(tl[0], tl[1], false));
    })));
}

/* ============ النوافذ ============ */
function openModal(m) { S.modal = m; renderModal(); }
function closeModal() { S.modal = null; renderModal(); }
function scoreTable(st) {
  return h('table', {}, h('tr', {}, h('th', {}, t('round')), st.scores.map((_, i) => h('th', {}, h('bdi', {}, sideName(st, i))))),
    st.history.map((r, n) => h('tr', {}, h('td', {}, `${n + 1}${r.blocked ? ' 🔒' : ''}`), r.scores.map((v, i) => h('td', {}, r.side === i ? `${v} (+${r.points})` : v)))),
    !st.history.length && h('tr', {}, h('td', {}, '—'), st.scores.map(v => h('td', {}, v))));
}
function modalBody() {
  const st = S.state, m = S.modal;
  const closeBtn = h('button', { class: 'btn alt', onclick: closeModal }, t('close'));
  if (m === 'history') {
    const p = store.get('stats', { played: 0, wins: 0 }), list = store.get('history', []);
    return [h('h2', {}, t('profile')), h('div', { class: 'item' }, h('span', { class: 'av' }, AV[S.avatar]), h('div', { class: 'grow' }, h('bdi', {}, S.name || '—'),
      h('div', { class: 'muted' }, `${t('played')}: ${p.played} · ${t('wins')}: ${p.wins} · ${t('losses')}: ${p.played - p.wins}`))),
      h('h2', {}, t('history')), list.length ? list.map(x => h('div', { class: 'item' }, h('span', { class: 'av' }, x.won ? '🏆' : '☕'), h('div', { class: 'grow' },
        h('div', {}, `${t(x.won ? 'win' : 'lose')} · ${new Date(x.at).toLocaleDateString(S.lang === 'ar' ? 'ar-EG' : 'en-GB')}`),
        x.sides.map(s => h('div', { class: 'muted' }, h('bdi', {}, s.n), `: ${s.s}`))))) : h('p', { class: 'muted' }, t('noHistory')), closeBtn];
  }
  if (!st) return null;
  if (m === 'score') return [h('h2', {}, `${t('scoreboard')} · ${st.target}`), scoreTable(st), closeBtn];
  if (m === 'menu') return [h('h2', {}, `${t('menu')} · ‎${st.code}`),
    h('button', { class: 'btn', onclick: () => openModal('score') }, t('scoreboard')),
    h('button', { class: 'btn alt', onclick: share }, t('share')),
    h('button', { class: 'btn alt', onclick: () => setLang(S.lang === 'ar' ? 'en' : 'ar') }, t('lang')),
    st.me === st.host && h('button', { class: 'btn alt', onclick: () => openModal('restart') }, t('restart')),
    h('button', { class: 'btn red', onclick: () => openModal('leave') }, t('leave')), closeBtn];
  if (m === 'restart' || m === 'leave') return [h('h2', {}, t(m === 'leave' ? 'confirmLeave' : 'confirmRestart')),
    h('button', { class: 'btn red', onclick: () => { closeModal(); if (m === 'leave') act('leave').then(exitRoom); else act('restart'); } }, t('yes')),
    h('button', { class: 'btn alt', onclick: closeModal }, t('no'))];
  if (m === 'result' && st.game?.result) {
    const r = st.game.result, over = st.phase === 'matchEnd', me = st.seats[st.me];
    const title = over ? (st.matchWinner === mySide(st) ? t(st.teams ? 'matchWin' : 'matchWinSolo') : t('matchLose', { n: sideName(st, st.matchWinner) })) : t(r.blocked ? 'blocked' : 'domino');
    return [h('h2', { class: 'center' }, (over ? '🏆 ' : '') + title),
      h('p', { class: 'center' }, r.side === null ? t('draw0') : t('roundWin', { n: sideName(st, r.side), p: r.points })),
      st.seats.map((s, i) => h('div', {}, h('div', { class: 'muted' }, h('bdi', {}, s.name), ` · ${t('pipsLeft')}: ${r.pips[i]}${s.ready ? ' ✅' : ''}`), h('div', { class: 'reveal' }, st.game.reveal[i].map(x => tileEl(x[0], x[1], true))))),
      scoreTable(st),
      h('button', { class: 'btn', id: 'ready', disabled: me.ready, onclick: () => act('ready') }, t(me.ready ? 'ready' : over ? 'rematch' : 'next')),
      h('div', { class: 'row' }, h('button', { class: 'btn alt grow', onclick: closeModal }, t('close')), over && h('button', { class: 'btn red grow', onclick: () => openModal('leave') }, t('leave')))];
  }
  return null;
}
function renderModal() {
  const body = S.modal && modalBody();
  if (!body) { $modal.hidden = true; $modal.replaceChildren(); return; }
  const old = $modal.firstElementChild?.scrollTop || 0;
  const card = h('div', { class: 'card', role: 'dialog', 'aria-modal': 'true' }, body);
  $modal.replaceChildren(card); $modal.hidden = false; card.scrollTop = old;
}

/* ============ الرسم ============ */
function soundBtn() { return h('button', { class: 'icon', 'aria-label': 'sound', 'aria-pressed': String(S.sound), onclick: () => { S.sound = !S.sound; store.set('sound', S.sound); render(); } }, S.sound ? '🔊' : '🔇'); }
function offlineBar() { return !S.online && h('div', { class: 'offline' }, t('reconnecting')); }
function render(fresh) {
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('title');
  const st = S.state;
  const scroll = $app.querySelector('.scroll')?.scrollTop || 0;
  const focus = document.activeElement?.id;
  if (!st || st.phase === 'lobby') boardView = null;
  $app.replaceChildren(!st ? (S.code ? h('div', { class: 'screen' }, offlineBar(), h('div', { class: 'wrap center' }, h('div', { class: 'card' }, '☕ …', h('button', { class: 'btn alt', onclick: exitRoom }, t('home'))))) : home())
    : st.phase === 'lobby' ? lobby(st) : game(st));
  const sc = $app.querySelector('.scroll'); if (sc) sc.scrollTop = scroll;
  if (focus && (focus === 'nick' || focus === 'code')) document.getElementById(focus)?.focus();
  if (st && st.game) drawBoard(st, fresh);
  renderModal();
}
let resizeTimer;
window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (S.state?.game) { boardView = null; drawBoard(S.state); } }, 120); });

if (S.joinCode && S.joinCode !== S.code) { disconnect(); S.code = null; }
render();
if (S.code) connect(); else loadRooms();
