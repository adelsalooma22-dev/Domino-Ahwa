'use strict';
// قوانين الدومينو المصري (بدون أي اعتماد على الشبكة)

function fullSet() {
  const t = [];
  for (let a = 0; a <= 6; a++) for (let b = a; b <= 6; b++) t.push([a, b]);
  return t;
}
const same = (x, y) => (x[0] === y[0] && x[1] === y[1]) || (x[0] === y[1] && x[1] === y[0]);
const pips = hand => hand.reduce((s, t) => s + t[0] + t[1], 0);

function shuffle(a, rnd = Math.random) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// starter = null في أول دور: صاحب أعلى دوبل يبدأ بيه
function newRound(players, starter = null, rnd = Math.random) {
  const deck = shuffle(fullSet(), rnd);
  const hands = [];
  for (let p = 0; p < players; p++) hands.push(deck.splice(0, 7));
  const r = { hands, boneyard: deck, chain: [], origin: 0, turn: starter, must: null, passes: 0, result: null, last: null, seq: 0 };
  if (starter === null) {
    const rank = t => (t[0] === t[1] ? 100 : 0) + (t[0] + t[1]) * 1 + Math.max(...t) / 10;
    let best = -1;
    hands.forEach((h, p) => h.forEach(t => {
      if (rank(t) > best) { best = rank(t); r.turn = p; r.must = [t[0], t[1]]; }
    }));
  }
  return r;
}

const ends = r => r.chain.length ? [r.chain[0][0], r.chain[r.chain.length - 1][1]] : null;

function validSides(r, tile) {
  if (!r.chain.length) return !r.must || same(r.must, tile) ? ['right'] : [];
  const [l, rt] = ends(r), s = [];
  if (tile.includes(l)) s.push('left');
  if (tile.includes(rt)) s.push('right');
  return s;
}
const canPlay = (r, p) => r.hands[p].some(t => validSides(r, t).length);

function guard(r, p) {
  if (r.result) return 'roundOver';
  if (r.turn !== p) return 'notYourTurn';
  return null;
}
const advance = r => { r.turn = (r.turn + 1) % r.hands.length; };

// الفريق: في وضع الشراكة (٤ لعيبة) الكراسي المتقابلة فريق واحد
const sideOf = (p, teams) => (teams ? p % 2 : p);

function finish(r, teams, winner, blocked) {
  const n = r.hands.length;
  const totals = {};
  r.hands.forEach((h, p) => { const s = sideOf(p, teams); totals[s] = (totals[s] || 0) + pips(h); });
  let side = null;
  if (!blocked) side = sideOf(winner, teams);
  else {
    const min = Math.min(...Object.values(totals));
    const lows = Object.keys(totals).filter(s => totals[s] === min);
    if (lows.length === 1) side = Number(lows[0]);
  }
  let points = 0;
  if (side !== null) for (const s in totals) if (Number(s) !== side) points += totals[s];
  if (blocked && side !== null) {
    // اللي هيبدأ الدور الجاي: أقل لاعب نقط في الفريق الكسبان
    let best = Infinity;
    for (let p = 0; p < n; p++) if (sideOf(p, teams) === side && pips(r.hands[p]) < best) { best = pips(r.hands[p]); winner = p; }
  }
  r.result = { blocked, side, winner: side === null ? null : winner, points, pips: r.hands.map(pips) };
}

function checkBlocked(r, teams) {
  if (r.boneyard.length || !r.chain.length) return;
  if (r.hands.every((_, p) => !canPlay(r, p))) finish(r, teams, null, true);
}

function play(r, p, tile, side, teams) {
  const g = guard(r, p); if (g) return g;
  if (!Array.isArray(tile)) return 'badTile';
  const i = r.hands[p].findIndex(t => same(t, tile));
  if (i < 0) return 'badTile';
  const t = r.hands[p][i];
  const sides = validSides(r, t);
  if (!sides.includes(side)) return 'badMove';
  const [a, b] = t;
  if (!r.chain.length) { r.chain.push([a, b]); r.origin = 0; }
  else if (side === 'left') {
    const e = ends(r)[0];
    r.chain.unshift(b === e ? [a, b] : [b, a]); r.origin++;
  } else {
    const e = ends(r)[1];
    r.chain.push(a === e ? [a, b] : [b, a]);
  }
  r.hands[p].splice(i, 1);
  r.must = null; r.passes = 0;
  r.last = { type: 'play', seat: p, side, tile: [a, b] };
  r.seq++;
  if (!r.hands[p].length) finish(r, teams, p, false);
  else { advance(r); checkBlocked(r, teams); }
  return null;
}

function draw(r, p, teams) {
  const g = guard(r, p); if (g) return g;
  if (canPlay(r, p)) return 'canPlay';
  if (!r.boneyard.length) return 'emptyYard';
  r.hands[p].push(r.boneyard.pop());
  r.last = { type: 'draw', seat: p };
  r.seq++;
  checkBlocked(r, teams);
  return null;
}

function pass(r, p, teams) {
  const g = guard(r, p); if (g) return g;
  if (canPlay(r, p)) return 'canPlay';
  if (r.boneyard.length) return 'mustDraw';
  r.passes++;
  r.last = { type: 'pass', seat: p };
  r.seq++;
  advance(r); checkBlocked(r, teams);
  return null;
}

// حركة تلقائية لو لاعب فصل أو خرج
function autoMove(r, teams) {
  const p = r.turn;
  const options = r.hands[p].filter(t => validSides(r, t).length)
    .sort((x, y) => (y[0] + y[1]) - (x[0] + x[1]));
  if (options.length) return play(r, p, options[0], validSides(r, options[0])[0], teams);
  return r.boneyard.length ? draw(r, p, teams) : pass(r, p, teams);
}

module.exports = { fullSet, newRound, ends, validSides, canPlay, play, draw, pass, autoMove, pips, sideOf };
