// Kiểm tra mọi thế cờ trong public/chess/content.js: FEN hợp lệ, lời giải hợp lệ, chiếu hết đúng số nước.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const read = f => readFileSync(new URL('../public/chess/' + f, import.meta.url), 'utf8');
const win = {}, lib = { exports: {} };
vm.runInNewContext(read('chess.js'), lib);
vm.runInNewContext(read('content.js'), { window: win });
const { Chess } = lib.exports;
const T = win.TOT;
let bad = 0;
const fail = (id, msg) => { bad++; console.log('FAIL', id, msg); };

function canMate(g, n) {
  for (const m of g.moves()) {
    g.move(m);
    const ok = g.in_checkmate() || (n > 1 && !g.game_over() && allLose(g, n - 1));
    g.undo();
    if (ok) return true;
  }
  return false;
}
function allLose(g, n) {
  const ms = g.moves();
  if (!ms.length) return false;
  for (const m of ms) { g.move(m); const ok = canMate(g, n); g.undo(); if (!ok) return false; }
  return true;
}
function checkMove(id, st) {
  const g = new Chess();
  if (!g.load(st.fen)) return fail(id, 'bad fen ' + st.fen);
  if (st.mate) {
    if (!canMate(g, st.mate)) fail(id, 'no mate in ' + st.mate);
    if (st.mate > 1 && canMate(g, st.mate - 1)) fail(id, 'mate is faster than stated');
    return;
  }
  if (!st.line || st.line.length % 2 === 0) return fail(id, 'line must end on the player move');
  st.line.forEach((e, i) => {
    const alts = [].concat(e), at = g.fen();
    alts.forEach((u, k) => {
      const t = new Chess(at);
      const m = t.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
      if (!m) fail(id, `illegal ${u} at ply ${i}`);
      if (k === 0 && m) g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
    });
  });
  console.log('  line', id, g.history().join(' '), g.in_checkmate() ? '#' : '', '|', g.fen());
}

let nL = 0, nS = 0;
for (const u of T.units) for (const l of u.lessons) {
  nL++;
  l.steps.forEach((st, i) => {
    nS++;
    const id = `${l.id}#${i + 1}`;
    if (st.fen) { const g = new Chess(); if (!g.load(st.fen)) return fail(id, 'bad fen'); }
    if (st.t === 'targets') {
      const n = new Chess(st.fen).moves({ square: st.sq, verbose: true }).length;
      if (n < 1 || n > 9) fail(id, 'targets count ' + n); else console.log('  targets', id, n);
    }
    if (st.show && !new Chess(st.fen).moves({ square: st.show }).length) fail(id, 'show has no moves');
    if (st.t === 'move') checkMove(id, st);
    if (st.t === 'choice' && !(st.a >= 0 && st.a < st.opts.length)) fail(id, 'answer index');
    if (st.t === 'find' && !st.seq.every(s => /^[a-h][1-8]$/.test(s))) fail(id, 'seq');
    if (!st.h) fail(id, 'no heading');
  });
}
for (const p of T.puzzles) checkMove(p.id, p);
for (const c of T.classics) {
  const g = new Chess();
  const mv = c.moves.split(' ');
  mv.forEach((s, i) => { if (!g.move(s)) { fail(c.id, `illegal ${s} at ply ${i + 1}`); throw new Error('stop ' + c.id); } });
  if (!g.in_checkmate()) fail(c.id, 'does not end in mate');
  for (const k of Object.keys(c.notes)) if (+k < 1 || +k > mv.length) fail(c.id, 'note index ' + k);
  console.log('  classic', c.id, mv.length, 'plies', g.in_checkmate() ? 'mate' : '');
}
// các thế hòa pat dùng trong bài
const st = new Chess('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1');
if (!st.in_stalemate()) fail('l13#1', 'not stalemate');
console.log(`${nL} lessons, ${nS} steps, ${T.puzzles.length} puzzles, ${T.classics.length} classics, ${bad} failures`);
process.exit(bad ? 1 : 0);
