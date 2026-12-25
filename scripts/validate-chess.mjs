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

// thế cờ có đủ hai Vua thì phải hợp lệ: bên vừa đi xong không được đang bị chiếu
function checkLegal(id, fen) {
  const b = fen.split(' ')[0];
  if ((b.match(/k/g) || []).length !== 1 || (b.match(/K/g) || []).length !== 1) return;
  const f = fen.split(' '); f[1] = f[1] === 'w' ? 'b' : 'w'; f[3] = '-';
  const o = new Chess();
  if (o.load(f.join(' ')) && o.in_check()) fail(id, 'illegal position: side not to move is in check');
}
const SQ = /^[a-h][1-8]$/, TYPES = ['read', 'find', 'targets', 'move', 'choice'];
const noDash = (id, o) => { for (const k of Object.keys(o)) { const v = [].concat(o[k]); if (v.some(x => typeof x === 'string' && /[\u2013\u2014]/.test(x))) fail(id, 'dash in ' + k); } };
const seen = new Set();
const uniq = id => { if (seen.has(id)) fail(id, 'duplicate id'); seen.add(id); };

let nL = 0, nS = 0;
for (const u of T.units) {
  uniq(u.id);
  if (!u.name || !u.title || !'pnbrqk'.includes(u.piece) || !(u.lessons && u.lessons.length)) fail(u.id, 'unit needs name, title, piece and at least one lesson');
}
for (const u of T.units) for (const l of u.lessons) {
  nL++;
  uniq(l.id);
  if (!/^l\d\d+$/.test(l.id) || !l.title) fail(l.id, 'lesson id or title');
  if (l.steps.length < 2 || l.steps.length > 4) fail(l.id, 'lesson should have 2 to 4 steps');
  l.steps.forEach((st, i) => {
    nS++;
    const id = `${l.id}#${i + 1}`;
    if (!TYPES.includes(st.t)) return fail(id, 'unknown step type ' + st.t);
    noDash(id, st);
    if (st.fen) { const g = new Chess(); if (!g.load(st.fen)) return fail(id, 'bad fen'); checkLegal(id, st.fen); }
    if (st.marks && !st.marks.every(s => SQ.test(s))) fail(id, 'marks');
    if ((st.marks || st.show || st.t !== 'read' && st.t !== 'choice') && !st.fen) fail(id, 'step needs a fen');
    if (st.t === 'targets') {
      const n = new Chess(st.fen).moves({ square: st.sq, verbose: true }).length;
      if (n < 1 || n > 9) fail(id, 'targets count ' + n); else console.log('  targets', id, n);
    }
    if (st.show && !new Chess(st.fen).moves({ square: st.show }).length) fail(id, 'show has no moves');
    if (st.t === 'move') checkMove(id, st);
    if (st.t === 'choice' && !(Array.isArray(st.opts) && st.opts.length >= 2 && Number.isInteger(st.a) && st.a >= 0 && st.a < st.opts.length)) fail(id, 'answer index');
    if (st.t === 'find' && !(st.seq && st.seq.length && st.seq.every(s => SQ.test(s)))) fail(id, 'seq');
    if (!st.h) fail(id, 'no heading');
    if (st.t !== 'move' && !st.p) fail(id, 'no text');
    if (st.t !== 'read' && !st.ok) fail(id, 'no ok text');
  });
}
for (const p of T.puzzles) {
  uniq(p.id);
  if (!['mate', 'tactic', 'endgame'].includes(p.theme) || ![1, 2, 3].includes(p.lv) || !p.name || !p.goal || !p.ok) fail(p.id, 'puzzle fields');
  noDash(p.id, p);
  checkLegal(p.id, p.fen);
  checkMove(p.id, p);
}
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
// bẫy hòa pat: sau nước thí Xe, mọi cách đáp của Đen đều làm Trắng hết nước đi
{
  const g = new Chess('6R1/q7/8/8/7p/7k/8/7K w - - 0 1');
  g.move({ from: 'g8', to: 'g3' });
  const rs = g.moves();
  if (!rs.length) fail('l59#2', 'no reply');
  for (const m of rs) { g.move(m); if (!g.in_stalemate()) fail('l59#2', 'not stalemate after ' + m); g.undo(); }
}
// nguồn tham khảo
if (!Array.isArray(T.sources) || !T.sources.length) fail('sources', 'missing');
else T.sources.forEach((s, i) => { if (!s.name || !s.by || !s.note || (s.url && !/^https:\/\//.test(s.url))) fail('sources#' + (i + 1), 'needs name, by, note'); noDash('sources#' + (i + 1), s); });
console.log(`${T.units.length} units, ${nL} lessons, ${nS} steps, ${T.puzzles.length} puzzles, ${T.classics.length} classics, ${bad} failures`);
process.exit(bad ? 1 : 0);
