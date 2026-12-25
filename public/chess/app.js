/* Tốt: app học cờ vua. Vanilla JS, luật cờ dùng chess.js 0.10.3. */
(function () {
  'use strict';
  const T = window.TOT, Chess = window.Chess;
  const $ = (s, r = document) => r.querySelector(s);
  const FILES = 'abcdefgh', EMPTY = '8/8/8/8/8/8/8/8 w - - 0 1';
  const PN = { p: 'Tốt', n: 'Mã', b: 'Tượng', r: 'Xe', q: 'Hậu', k: 'Vua' };
  const VI = { K: 'V', Q: 'H', R: 'X', B: 'T', N: 'M' };
  const viSan = s => String(s).replace(/[KQRBN]/g, c => VI[c]);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const ic = (n, c = '') => `<svg class="ic ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const pcs = (t, c = 'w') => `<svg class="pc ${c}" viewBox="0 0 100 100" aria-hidden="true"><use href="#pc-${t}"/></svg>`;
  const sideName = c => (c === 'w' ? 'Trắng' : 'Đen');
  const uciOf = m => m.from + m.to + (m.promotion || '');
  const toMv = u => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });

  /* ---------- state ---------- */
  const KEY = 'tot-chess-v1';
  const blank = () => ({ v: 1, xp: 0, lessons: {}, puzzles: {}, days: {}, best: 0, remind: { on: true, time: '20:00' }, unlockAll: false, sound: true, rec: { w: 0, d: 0, l: 0 } });
  let state = blank();
  function load() {
    try { const r = localStorage.getItem(KEY); if (r) { const o = JSON.parse(r); state = Object.assign(blank(), o); state.remind = Object.assign(blank().remind, o.remind); state.rec = Object.assign(blank().rec, o.rec); return true; } } catch (e) { /* storage có thể bị chặn */ }
    return false;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* vẫn chạy trong bộ nhớ */ } syncNative(); }
  const ui = { filter: 'all', level: 2, color: 'w' };

  const pad = n => String(n).padStart(2, '0');
  const keyOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const today = () => keyOf(new Date());
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const emptyDay = () => ({ l: 0, pz: [], daily: false, claim: {} });
  const peek = k => state.days[k] || emptyDay();
  const day = () => state.days[today()] || (state.days[today()] = emptyDay());

  function missions(k = today()) {
    const d = peek(k);
    return [
      { id: 'm1', label: 'Học 1 bài', cur: Math.min(d.l, 1), max: 1, xp: 20, go: 'next' },
      { id: 'm2', label: 'Giải 3 thế cờ', cur: Math.min(d.pz.length, 3), max: 3, xp: 30, go: 'practice' },
      { id: 'm3', label: 'Giải câu đố hôm nay', cur: d.daily ? 1 : 0, max: 1, xp: 15, go: 'daily' }
    ].map(m => Object.assign(m, { done: m.cur >= m.max }));
  }
  const doneCount = k => missions(k).filter(m => m.done).length;
  const active = k => doneCount(k) > 0; // ngày hợp lệ: xong ít nhất 1 nhiệm vụ
  function streak() {
    let d = new Date(); if (!active(keyOf(d))) d = addDays(d, -1);
    let n = 0; while (active(keyOf(d))) { n++; d = addDays(d, -1); }
    return n;
  }
  function claim(d) {
    let x = 0; const ms = missions();
    ms.forEach(m => { if (m.done && !d.claim[m.id]) { d.claim[m.id] = 1; x += m.xp; } });
    if (ms.every(m => m.done) && !d.claim.all) { d.claim.all = 1; x += 25; }
    return x;
  }
  function minsLeft() { const n = new Date(); return 24 * 60 - (n.getHours() * 60 + n.getMinutes()); }
  function leftText() { const m = minsLeft(), h = Math.floor(m / 60); return h ? `${h} giờ ${m % 60} phút` : `${m} phút`; }
  function remindState(sample) {
    const n = new Date(), [h, m] = state.remind.time.split(':').map(Number);
    if (sample || active(today())) return 'ok';
    return state.remind.on && n.getHours() * 60 + n.getMinutes() >= h * 60 + m ? 'urgent' : 'wait';
  }

  const LESSONS = T.units.flatMap((u, ui_) => u.lessons.map(l => Object.assign({}, l, { unit: u, ui: ui_ })));
  const lessonIdx = id => LESSONS.findIndex(l => l.id === id);
  const nextLesson = () => LESSONS.find(l => !state.lessons[l.id]) || null;
  const canOpen = i => state.unlockAll || i === 0 || !!state.lessons[LESSONS[i].id] || !!state.lessons[LESSONS[i - 1].id];
  const rankUnit = () => (nextLesson() || LESSONS[LESSONS.length - 1]).unit;
  const dayNum = d => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  function dailyPuzzle(d = new Date()) { return T.puzzles[dayNum(d) % T.puzzles.length]; }

  /* ---------- âm thanh (tổng hợp bằng Web Audio) ---------- */
  let AC = null;
  function actx() {
    if (!state.sound) return null;
    try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; } catch (e) { return null; }
  }
  function tone(f, at, dur, type, vol, f2) {
    const a = actx(); if (!a) return;
    const t = a.currentTime + at, o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.16, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.03);
  }
  function knock(at, vol, freq) { // tiếng quân gỗ chạm bàn: nhiễu ngắn qua bandpass cộng một nhịp trầm
    const a = actx(); if (!a) return;
    const t = a.currentTime + at, len = Math.floor(a.sampleRate * 0.05), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const s = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain();
    s.buffer = buf; bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = 1.2; g.gain.value = vol;
    s.connect(bp); bp.connect(g); g.connect(a.destination); s.start(t);
    tone(freq / 5, at, 0.09, 'sine', vol * 0.45, freq / 9);
  }
  const SFX = {
    move: () => knock(0, 0.9, 1100),
    capture: () => { knock(0, 1, 650); knock(0.055, 0.7, 1500); },
    castle: () => { knock(0, 0.9, 1100); knock(0.12, 0.8, 900); },
    check: () => { knock(0, 0.8, 1100); tone(988, 0.03, 0.16, 'triangle', 0.13); tone(1319, 0.13, 0.22, 'triangle', 0.11); },
    promote: () => { knock(0, 0.8, 1100); [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.05 + i * 0.06, 0.14, 'triangle', 0.12)); },
    good: () => { tone(659, 0, 0.12, 'triangle', 0.15); tone(988, 0.1, 0.24, 'triangle', 0.15); },
    bad: () => tone(196, 0, 0.24, 'sawtooth', 0.08, 130),
    pick: () => tone(520, 0, 0.05, 'sine', 0.06),
    win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, i === 4 ? 0.5 : 0.16, 'triangle', 0.16)),
    lose: () => [392, 349, 311, 262].forEach((f, i) => tone(f, i * 0.17, i === 3 ? 0.55 : 0.2, 'sine', 0.14)),
    draw: () => { tone(440, 0, 0.2, 'sine', 0.12); tone(440, 0.24, 0.3, 'sine', 0.1); }
  };
  const sfx = n => { try { SFX[n](); } catch (e) { /* không có âm thanh thì bỏ qua */ } };
  function moveSound(m, g) {
    if (g.in_checkmate()) return; // âm thắng thua phát riêng
    if (g.in_check()) sfx('check'); else if (m.flags.includes('p')) sfx('promote');
    else if (m.flags.includes('k') || m.flags.includes('q')) sfx('castle');
    else if (m.captured) sfx('capture'); else sfx('move');
  }
  function confetti(n = 110) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = $('#fx'), x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight;
    const cols = ['#4fcf86', '#e9aa42', '#efe9d8', '#f0705a', '#2f6145'];
    const ps = Array.from({ length: n }, (_, i) => ({ x: W / 2 + (Math.random() - 0.5) * Math.min(W, 460) * 0.6, y: H * 0.36, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 13 - 4, s: 5 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: cols[i % cols.length] }));
    const t0 = performance.now();
    (function f(t) {
      const k = (t - t0) / 1900; x.clearRect(0, 0, W, H); if (k >= 1) return;
      ps.forEach(p => { p.vy += 0.42; p.x += p.vx; p.y += p.vy; p.vx *= 0.99; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = 1 - k * k; x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.66); x.restore(); });
      requestAnimationFrame(f);
    })(t0);
  }
  /* Animation nước đi: bàn cờ được vẽ lại ngay ở thế mới, rồi quân vừa đi trượt từ ô cũ về ô mới. */
  const REDUCED = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  let ANIM = null;
  function queueAnim(m) {
    if (REDUCED || !m) return;
    const list = [[m.from, m.to]], rank = m.from[1];
    if (m.flags.includes('k')) list.push(['h' + rank, 'f' + rank]); // nhập thành: Xe cũng trượt
    else if (m.flags.includes('q')) list.push(['a' + rank, 'd' + rank]);
    ANIM = { list, cap: !!m.captured, chk: /[+#]/.test(m.san) };
  }
  function runAnim() {
    const a = ANIM; ANIM = null;
    const root = a && $('#pl-body .board'); if (!root) return;
    a.list.forEach(([from, to], i) => {
      const A = root.querySelector(`[data-sq="${from}"]`), B = root.querySelector(`[data-sq="${to}"]`), pc = B && B.querySelector('.pc');
      if (!A || !pc || !pc.animate) return;
      const ra = A.getBoundingClientRect(), rb = B.getBoundingClientRect();
      B.style.zIndex = '3';
      const slide = pc.animate([
        { transform: `translate(${ra.left - rb.left}px,${ra.top - rb.top}px) scale(1.08)` },
        { transform: 'translate(0,0) scale(1)' }
      ], { duration: 210, easing: 'cubic-bezier(.25,.75,.25,1)' });
      slide.onfinish = slide.oncancel = () => { B.style.zIndex = ''; };
      if (i === 0 && a.cap) B.animate([{ boxShadow: 'inset 0 0 0 5px rgba(240,112,90,.95)' }, { boxShadow: 'inset 0 0 0 0 rgba(240,112,90,0)' }], { duration: 420, delay: 150, easing: 'ease-out' });
    });
    if (a.chk) { const k = root.querySelector('.sq.chk .pc'); if (k && k.animate) k.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(0)' }], { duration: 260, delay: 200 }); }
  }
  let toastT = null;
  function toast(msg) {
    let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg; clearTimeout(toastT); toastT = setTimeout(() => el.remove(), 2600);
  }

  /* ---------- bàn cờ ---------- */
  function boardHTML(g, o = {}) {
    const b = g.board(), or = o.orient || 'w'; let h = '';
    for (let row = 0; row < 8; row++) for (let col = 0; col < 8; col++) {
      const r = or === 'b' ? row : 7 - row, f = or === 'b' ? 7 - col : col, sq = FILES[f] + (r + 1), p = b[7 - r][f];
      let c = 'sq ' + ((f + r) % 2 ? 'l' : 'd');
      if (o.sel === sq) c += ' sel'; if (o.last && o.last.includes(sq)) c += ' last';
      if (o.marks && o.marks[sq]) c += ' ' + o.marks[sq];
      if (o.static) { h += `<div class="${c}">${p ? pcs(p.type, p.color) : ''}</div>`; continue; }
      const dot = o.dots && o.dots.includes(sq) ? `<i class="dot${p ? ' cap' : ''}"></i>` : '';
      const co = (col === 0 ? `<span class="cr">${r + 1}</span>` : '') + (row === 7 ? `<span class="cf">${FILES[f]}</span>` : '');
      h += `<button type="button" class="${c}" data-sq="${sq}" aria-label="${sq}${p ? ', ' + PN[p.type] + ' ' + (p.color === 'w' ? 'trắng' : 'đen') : ''}">${co}${p ? pcs(p.type, p.color) : ''}${dot}</button>`;
    }
    return h;
  }
  const staticBoard = (fen, label) => { const g = new Chess(fen); return `<div class="board static" role="img" aria-label="${esc(label || 'Thế cờ')}">${boardHTML(g, { static: true, orient: g.turn() })}</div>`; };
  function kingSq(g) { const b = g.board(), t = g.turn(); for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const p = b[r][f]; if (p && p.type === 'k' && p.color === t) return FILES[f] + (8 - r); } return null; }

  /* ---------- tìm chiếu hết và engine ---------- */
  function canMate(g, n) {
    for (const m of g.moves({ verbose: true })) {
      g.move(m); const ok = g.in_checkmate() || (n > 1 && !g.game_over() && allLose(g, n - 1)); g.undo();
      if (ok) return m;
    }
    return null;
  }
  function allLose(g, n) {
    const ms = g.moves({ verbose: true }); if (!ms.length) return false;
    for (const m of ms) { g.move(m); const ok = canMate(g, n); g.undo(); if (!ok) return false; }
    return true;
  }
  const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
  function evalW(g) {
    let s = 0; const b = g.board();
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const p = b[r][f]; if (!p) continue;
      let v = VAL[p.type]; const cd = Math.max(Math.abs(f - 3.5), Math.abs(r - 3.5));
      if (p.type === 'n' || p.type === 'b') v += (3.5 - cd) * 8;
      else if (p.type === 'p') v += (p.color === 'w' ? 6 - r : r - 1) * 6 + (f > 1 && f < 6 ? (3.5 - cd) * 6 : 0);
      else if (p.type === 'k') v += cd * 4;
      s += p.color === 'w' ? v : -v;
    }
    return s;
  }
  function negamax(g, d, a, b) {
    if (d === 0) return (g.turn() === 'w' ? 1 : -1) * evalW(g);
    const ms = g.moves({ verbose: true });
    if (!ms.length) return g.in_check() ? -100000 - d : 0;
    const sc = m => (m.captured ? VAL[m.captured] * 10 - VAL[m.piece] : 0);
    ms.sort((x, y) => sc(y) - sc(x));
    let best = -Infinity;
    for (const m of ms) { g.move(m); const v = -negamax(g, d - 1, -b, -a); g.undo(); if (v > best) best = v; if (v > a) a = v; if (a >= b) break; }
    return best;
  }
  function bestMove(g, lv) { // lv 1: nhìn 1 nước và hay đi bừa; 2: nhìn 2 nước; 3: nhìn 3 nước
    const ms = g.moves({ verbose: true }); if (!ms.length) return null;
    if (lv === 1 && Math.random() < 0.35) return ms[Math.floor(Math.random() * ms.length)];
    const depth = lv, jit = lv === 3 ? 4 : 14; let best = -Infinity, pick = ms[0];
    for (const m of ms) { g.move(m); const v = -negamax(g, depth - 1, -Infinity, Infinity) + Math.random() * jit; g.undo(); if (v > best) { best = v; pick = m; } }
    return pick;
  }

  /* ---------- overlay chung ---------- */
  let OV = null; // 'learn' | 'sum' | 'replay' | 'game'
  let ovTimer = null, inTimer = null;
  const pl = () => $('#player');
  function openOverlay(kind) {
    if (!OV) { try { history.pushState({ ov: 1 }, ''); } catch (e) { /* không có history thì bỏ qua */ } } // để nút Back của Android đóng overlay
    const fresh = !OV || ovTimer, el = pl();
    if (ovTimer) { clearTimeout(ovTimer); ovTimer = null; }
    OV = kind; el.hidden = false; el.classList.remove('out', 'snap'); el.style.transform = '';
    if (fresh) { el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); clearTimeout(inTimer); inTimer = setTimeout(() => el.classList.remove('in'), 520); } // trượt vào từ bên phải; gỡ lớp để các lần vẽ lại sau đó không chạy lại hiệu ứng
    document.body.classList.add('lock'); }
  // dragged: đóng bằng cử chỉ vuốt, màn hình đang nằm lệch nên trượt tiếp từ vị trí đó.
  function closeOverlay(fromPop, dragged) {
    if (OV === 'game') leaveGame();
    if (R && R.timer) clearInterval(R.timer);
    OV = null; P = null; S = null; R = null; G = null;
    const el = pl();
    document.body.classList.remove('lock'); render(); // trang phía sau hiện ra ngay trong lúc màn hình trượt đi
    el.classList.remove('in');
    if (dragged) { el.classList.add('snap'); el.style.transform = 'translate3d(100%,0,0)'; } else el.classList.add('out');
    clearTimeout(ovTimer);
    ovTimer = setTimeout(() => {
      ovTimer = null; body(''); // gỡ nội dung để video đang phát dừng hẳn
      el.hidden = true; el.classList.remove('out', 'snap'); el.style.transform = '';
    }, 250);
    if (fromPop !== true) { try { if (history.state && history.state.ov) history.back(); } catch (e) { /* bỏ qua */ } }
  }
  /* Vuốt sang phải để về trang trước. Bỏ qua khi chạm vào bàn cờ đang chơi, video hoặc vùng cuộn ngang. */
  (function swipeBack() {
    const el = pl(); let x0 = 0, y0 = 0, t0 = 0, dx = 0, mode = null; // mode: null chưa rõ, 'x' đang kéo, 'no' bỏ qua
    el.addEventListener('touchstart', e => {
      mode = (!OV || ovTimer || e.touches.length !== 1 || e.target.closest('.board:not(.static), .yt, input, .moves')) ? 'no' : null;
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); dx = 0;
    }, { passive: true });
    el.addEventListener('touchmove', e => {
      if (mode === 'no') return;
      const mx = e.touches[0].clientX - x0, my = e.touches[0].clientY - y0;
      if (mode === null) {
        if (Math.abs(mx) < 10 && Math.abs(my) < 10) return;
        if (mx > 0 && Math.abs(mx) > 1.5 * Math.abs(my)) { mode = 'x'; el.classList.remove('in', 'snap'); } else { mode = 'no'; return; }
      }
      dx = Math.max(0, mx); e.preventDefault();
      el.style.transform = `translate3d(${dx}px,0,0)`;
    }, { passive: false });
    const end = () => {
      if (mode !== 'x') { mode = null; return; }
      mode = null;
      const fast = dx / Math.max(1, Date.now() - t0) > 0.5 && dx > 40;
      if (dx > el.clientWidth * 0.3 || fast) closeOverlay(false, true);
      else { el.classList.add('snap'); el.style.transform = ''; }
    };
    el.addEventListener('touchend', end, { passive: true });
    el.addEventListener('touchcancel', end, { passive: true });
  })();
  const head = h => { $('#pl-head').innerHTML = h; };
  const body = h => { $('#pl-body').innerHTML = h; };
  const foot = h => { $('#pl-foot').innerHTML = h; };

  /* ---------- học và giải thế cờ ---------- */
  let P = null, S = null;
  function openLesson(id) {
    const i = lessonIdx(id), L = LESSONS[i]; if (!L) return;
    if (!canOpen(i)) { toast('Học xong bài trước để mở bài này'); return; }
    P = { kind: 'lesson', id: L.id, title: L.title, eyebrow: `Chặng ${L.ui + 1} · ${L.title}`, steps: L.steps, i: 0, miss: 0 };
    openOverlay('learn'); stepInit();
  }
  function openPuzzle(pz, daily) {
    const st = Object.assign({ t: 'move', h: pz.goal, p: '' }, pz);
    P = { kind: 'puzzle', id: pz.id, title: pz.name, eyebrow: daily ? 'Câu đố hôm nay' : 'Thế cờ · ' + pz.name, steps: [st], i: 0, miss: 0, daily: !!daily };
    openOverlay('learn'); stepInit();
  }
  function stepInit() {
    const st = P.steps[P.i];
    S = { st, g: new Chess(st.fen || EMPTY), ply: 0, user: 0, sel: null, dots: [], marks: {}, last: null, done: false, busy: false, picked: [], k: 0, choice: null, fb: null, tries: 0, promo: null, shake: false };
    S.orient = S.g.turn();
    if (st.show) { S.g.moves({ square: st.show, verbose: true }).forEach(m => { S.marks[m.to] = 'mk'; }); S.marks[st.show] = 'src'; }
    if (st.marks) st.marks.forEach(s => { S.marks[s] = 'mk'; });
    if (st.t === 'targets') { S.ans = [...new Set(S.g.moves({ square: st.sq, verbose: true }).map(m => m.to))]; S.marks[st.sq] = 'src'; }
    if (st.t === 'read') S.done = true;
    paintStep(); $('#pl-body').scrollTop = 0;
  }
  function paintStep() {
    const st = S.st, n = P.steps.length;
    head(`<div class="pl-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${P.i + (S.done ? 1 : 0)}">${P.steps.map((_, i) => `<i class="${i < P.i || (i === P.i && S.done) ? 'on' : i === P.i ? 'cur' : ''}"></i>`).join('')}</div><span id="pl-count">${P.i + 1}/${n}</span>`);
    const marks = Object.assign({}, S.marks); S.picked.forEach(s => { if (!marks[s]) marks[s] = 'pick'; });
    if (st.t === 'move' && S.g.in_check()) { const k = kingSq(S.g); if (k && !marks[k]) marks[k] = 'chk'; }
    const title = st.t === 'find' ? st.h.replace('{sq}', st.seq[Math.min(S.k, st.seq.length - 1)]) : st.h;
    let h = `<p class="eyebrow">${esc(P.eyebrow)}</p><h2 class="pl-h">${fmt(title)}</h2>${st.p ? `<p class="pl-p">${fmt(st.p)}</p>` : ''}`;
    if (st.fen) h += `<div class="board${S.shake ? ' shake' : ''}">${boardHTML(S.g, { orient: S.orient, sel: S.sel, dots: S.dots, marks, last: S.last })}</div>`;
    if (S.promo) h += `<div class="promo" role="group" aria-label="Chọn quân phong cấp">${['q', 'r', 'b', 'n'].map(t => `<button data-promo="${t}" aria-label="${PN[t]}">${pcs(t, S.g.turn())}</button>`).join('')}</div>`;
    else if (st.t === 'move' && !S.done) h += `<p class="turn"><i class="tk ${S.g.turn()}"></i>${sideName(S.g.turn())} đi${S.busy ? ' · đối phương đang đáp' : ''}</p>`;
    if (st.t === 'choice') h += `<div class="opts" role="group">${st.opts.map((o, i) => `<button class="opt ${S.done ? (i === st.a ? 'right' : i === S.choice ? 'wrong' : '') : S.choice === i ? 'on' : ''}" data-opt="${i}" ${S.done ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
    body(h);
    const fb = S.fb ? `<div class="fb ${S.fb.k}" role="status"><b>${esc(S.fb.t)}</b>${S.fb.d ? `<span>${fmt(S.fb.d)}</span>` : ''}</div>` : '';
    let b = '';
    if (S.done) b = `<button class="btn" data-act="next">${P.i === n - 1 ? 'Hoàn thành' : 'Tiếp tục'}</button>`;
    else if (st.t === 'targets') b = `<button class="btn" data-act="check" ${S.picked.length ? '' : 'disabled'}>Kiểm tra${S.picked.length ? ' (' + S.picked.length + ' ô)' : ''}</button>`;
    else if (st.t === 'choice') b = `<button class="btn" data-act="check" ${S.choice == null ? 'disabled' : ''}>Kiểm tra</button>`;
    else if (st.t === 'move' && S.tries > 0 && !S.busy) b = `<button class="btn alt" data-act="hint">Xem gợi ý</button>`;
    const help = !fb && !S.done ? `<p class="help">${st.t === 'move' ? 'Chạm vào quân, rồi chạm vào ô muốn đi.' : st.t === 'targets' ? 'Chạm để chọn ô, chạm lần nữa để bỏ chọn.' : st.t === 'find' ? `Ô ${S.k + 1} trên ${st.seq.length}` : 'Chọn một đáp án.'}</p>` : '';
    foot(fb + help + b);
    S.shake = false; runAnim();
  }
  function finishStep(t, d) { S.done = true; S.busy = false; S.fb = { k: 'good', t, d }; sfx('good'); paintStep(); }
  function judge(st, mv) {
    const g = S.g;
    if (st.mate) {
      const m = g.move(mv); if (!m) return { ok: false };
      const left = st.mate - S.user - 1, stale = g.in_stalemate();
      const ok = g.in_checkmate() || (left > 0 && !g.game_over() && allLose(g, left));
      g.undo(); return { ok, stale };
    }
    const want = [].concat(st.line[S.ply]), u = mv.from + mv.to;
    return { ok: want.some(w => w.slice(0, 4) === u && (w.length < 5 || w[4] === (mv.promotion || ''))) };
  }
  function commit(mv) {
    const st = S.st, g = S.g; S.sel = null; S.dots = []; S.promo = null; delete S.marks.hintsq;
    Object.keys(S.marks).forEach(k => { if (S.marks[k] === 'hint') delete S.marks[k]; });
    const j = judge(st, mv);
    if (!j.ok) {
      S.tries++; P.miss++; S.shake = true; sfx('bad');
      S.fb = { k: 'bad', t: 'Chưa đúng', d: j.stale ? 'Nước này làm đối phương hết nước đi mà không bị chiếu: ván cờ hòa. Thử nước khác.' : (st.wrong || 'Nước đi hợp lệ, nhưng chưa phải nước cần tìm. Thử lại nhé.') };
      paintStep(); return;
    }
    const m = g.move(mv); S.last = [m.from, m.to]; S.ply++; S.user++; S.fb = null; moveSound(m, g); queueAnim(m);
    const more = st.mate ? !g.in_checkmate() : S.ply < st.line.length;
    if (!more) { finishStep('Chính xác', st.ok); return; }
    S.busy = true; paintStep();
    const ref = S;
    setTimeout(() => {
      if (S !== ref) return;
      const r = st.mate ? g.moves({ verbose: true })[0] : toMv(st.line[S.ply]);
      const rm = g.move(r); S.last = [rm.from, rm.to]; S.ply++; S.busy = false; moveSound(rm, g); queueAnim(rm);
      S.fb = { k: 'info', t: `${sideName(rm.color)} đáp ${viSan(rm.san)}`, d: 'Tìm nước tiếp theo.' };
      paintStep();
    }, 700);
  }
  function learnClick(d) {
    if (!S) return; const st = S.st;
    if (d.act === 'next') { if (!S.done) return; P.i++; if (P.i >= P.steps.length) finishSession(); else stepInit(); return; }
    if (d.act === 'hint') {
      let from = null;
      if (st.mate) { const m = canMate(S.g, st.mate - S.user); from = m && m.from; } else from = [].concat(st.line[S.ply])[0].slice(0, 2);
      if (from) { S.marks[from] = 'hint'; S.fb = { k: 'info', t: 'Gợi ý', d: `Hãy đi quân ${PN[S.g.get(from).type]} ở ô ${from}.` }; paintStep(); }
      return;
    }
    if (d.act === 'check') {
      if (st.t === 'targets') {
        const miss = S.ans.filter(s => !S.picked.includes(s)), extra = S.picked.filter(s => !S.ans.includes(s));
        if (!miss.length && !extra.length) { S.picked.forEach(s => { S.marks[s] = 'good'; }); S.picked = []; finishStep(`Đủ cả ${S.ans.length} ô`, st.ok); return; }
        P.miss++; sfx('bad'); extra.forEach(s => { S.marks[s] = 'bad'; }); S.picked = S.picked.filter(s => S.ans.includes(s));
        S.fb = { k: 'bad', t: 'Chưa đủ', d: [extra.length ? `Đã bỏ ${extra.length} ô sai.` : '', miss.length ? `Còn thiếu ${miss.length} ô.` : ''].join(' ').trim() };
        paintStep(); return;
      }
      if (st.t === 'choice' && S.choice != null) {
        S.done = true;
        if (S.choice === st.a) { S.fb = { k: 'good', t: 'Chính xác', d: st.ok }; sfx('good'); }
        else { P.miss++; S.fb = { k: 'bad', t: 'Chưa đúng', d: `Đáp án: ${st.opts[st.a]}. ${st.ok || ''}` }; sfx('bad'); }
        paintStep();
      }
      return;
    }
    if (d.opt != null && st.t === 'choice' && !S.done) { S.choice = +d.opt; sfx('pick'); paintStep(); return; }
    if (d.promo && S.promo) { commit({ from: S.promo.from, to: S.promo.to, promotion: d.promo }); return; }
    if (d.sq) learnSq(d.sq);
  }
  function learnSq(sq) {
    const st = S.st; if (S.done || S.busy) return;
    Object.keys(S.marks).forEach(k => { if (S.marks[k] === 'bad') delete S.marks[k]; });
    if (st.t === 'find') {
      if (sq === st.seq[S.k]) {
        S.marks[sq] = 'good'; S.k++;
        if (S.k >= st.seq.length) { finishStep('Chuẩn rồi', st.ok); return; }
        S.fb = { k: 'good', t: `Đúng ô ${sq}` }; sfx('pick');
      } else { P.miss++; S.marks[sq] = 'bad'; S.shake = true; sfx('bad'); S.fb = { k: 'bad', t: `Đó là ô ${sq}`, d: 'Đọc chữ cái của cột trước, rồi tới số của hàng.' }; }
      paintStep(); return;
    }
    if (st.t === 'targets') {
      if (sq === st.sq) return;
      S.picked = S.picked.includes(sq) ? S.picked.filter(x => x !== sq) : S.picked.concat(sq); S.fb = null; sfx('pick'); paintStep(); return;
    }
    if (st.t !== 'move') return;
    const g = S.g;
    if (S.sel && S.dots.includes(sq)) {
      const c = g.moves({ square: S.sel, verbose: true }).filter(m => m.to === sq);
      if (c.some(m => m.promotion)) { S.promo = { from: S.sel, to: sq }; paintStep(); return; }
      commit({ from: S.sel, to: sq }); return;
    }
    const p = g.get(sq);
    if (p && p.color === g.turn()) { S.sel = sq; S.dots = [...new Set(g.moves({ square: sq, verbose: true }).map(m => m.to))]; }
    else { S.sel = null; S.dots = []; }
    S.promo = null; paintStep();
  }
  function finishSession() {
    const before = streak(), d = day(); let gain = 0;
    if (P.kind === 'lesson') { const first = !state.lessons[P.id]; state.lessons[P.id] = 1; d.l++; gain += first ? 10 : 3; }
    else { const first = !state.puzzles[P.id]; state.puzzles[P.id] = 1; if (!d.pz.includes(P.id)) d.pz.push(P.id); if (P.daily || P.id === dailyPuzzle().id) d.daily = true; gain += first ? 5 : 1; }
    gain += claim(d); state.xp += gain;
    const after = streak(); state.best = Math.max(state.best, after); save();
    const perfect = P.miss === 0, grew = after > before, i = lessonIdx(P.id), nx = P.kind === 'lesson' ? LESSONS[i + 1] : null;
    OV = 'sum'; sfx('win'); confetti(perfect ? 150 : 80);
    head(`<div class="pl-title">${esc(P.title)}</div>`);
    body(`<div class="sum">
      <div class="seal">${ic('check')}</div>
      <div><p class="eyebrow">${P.kind === 'lesson' ? 'Xong bài học' : 'Đã giải thế cờ'}</p><h2>${perfect ? 'Hoàn hảo, không sai nước nào' : 'Làm tốt lắm'}</h2></div>
      <div class="gain"><span>${ic('bolt', 'fill')}+${gain} XP</span>${after ? `<span class="fire">${ic('flame', 'fill')}${after} ngày${grew ? ' · mới' : ''}</span>` : ''}</div>
      <div class="ms">${missionRows(false)}</div>
    </div>`);
    foot(`${nx ? `<button class="btn" data-act="lesson" data-id="${nx.id}">Bài tiếp: ${esc(nx.title)}</button>` : P.kind === 'puzzle' ? `<button class="btn" data-act="another">Thế cờ khác</button>` : ''}
      <div class="btns"><button class="btn alt" data-act="share">Chia sẻ thành tích</button><button class="btn alt" data-act="close">Về trang chính</button></div>`);
  }
  function shareText() {
    const s = streak(), n = Object.keys(state.lessons).length;
    return `Mình đang học cờ vua trên Tốt: ${s ? 'chuỗi ' + s + ' ngày, ' : ''}${n}/${LESSONS.length} bài, ${Object.keys(state.puzzles).length} thế cờ đã giải, ${state.xp} XP. Cấp hiện tại: ${rankUnit().name}.`;
  }
  function share() {
    const t = shareText();
    try { navigator.clipboard.writeText(t).then(() => toast('Đã sao chép thành tích. Dán vào nơi bạn muốn chia sẻ.'), () => toast(t)); } catch (e) { toast(t); }
  }
  function randomPuzzle(not) {
    const pool = T.puzzles.filter(p => p.id !== not && (ui.filter === 'all' || p.theme === ui.filter));
    const fresh = pool.filter(p => !state.puzzles[p.id]), from = fresh.length ? fresh : pool.length ? pool : T.puzzles;
    return from[Math.floor(Math.random() * from.length)];
  }
  function sumClick(d) {
    if (d.act === 'lesson') openLesson(d.id);
    else if (d.act === 'another') openPuzzle(randomPuzzle(P && P.id));
    else if (d.act === 'share') share();
    else if (d.act === 'rematch' && G) startGame(G.cfg);
  }

  /* ---------- ván đấu kinh điển ---------- */
  let R = null;
  function openClassic(id) {
    const c = T.classics.find(x => x.id === id); if (!c) return;
    R = { c, mv: c.moves.split(' '), i: 0, g: new Chess(), last: null, timer: null };
    openOverlay('replay'); paintReplay();
  }
  function replayGo(i, quiet) {
    i = Math.max(0, Math.min(R.mv.length, i)); const g = new Chess(); let m = null;
    for (let k = 0; k < i; k++) m = g.move(R.mv[k]);
    R.g = g; R.i = i; R.last = m ? [m.from, m.to] : null;
    if (m && !quiet) { if (g.in_checkmate()) sfx('win'); else moveSound(m, g); queueAnim(m); }
    if (i >= R.mv.length && R.timer) { clearInterval(R.timer); R.timer = null; }
    paintReplay();
  }
  function paintReplay() {
    const c = R.c, n = R.mv.length, note = c.notes[R.i], marks = {}, vid = FEED && FEED.videos.find(v => v && v.classic === c.id && safeUrl(v.url));
    if (R.g.in_check()) { const k = kingSq(R.g); if (k) marks[k] = 'chk'; }
    head(`<div class="pl-title">${esc(c.name)}</div><span id="pl-count">${R.i}/${n}</span>`);
    let list = '';
    R.mv.forEach((s, k) => { if (k % 2 === 0) list += `<span class="n">${k / 2 + 1}.</span>`; list += `<span class="${k + 1 === R.i ? 'on' : ''}" data-ply="${k + 1}">${esc(viSan(s))}</span>`; });
    body(`<div class="who"><span><i class="tk b" style="display:inline-block;vertical-align:-2px"></i> <b>${esc(c.black)}</b></span><span>${esc(c.place)}</span></div>
      <div class="board">${boardHTML(R.g, { last: R.last, marks })}</div>
      <div class="who"><span><i class="tk w" style="display:inline-block;vertical-align:-2px"></i> <b>${esc(c.white)}</b></span><span>${R.i >= n ? 'Chiếu hết' : sideName(R.g.turn()) + ' đi'}</span></div>
      <div class="say"><small>${R.i ? 'Nước ' + Math.ceil(R.i / 2) : 'Bối cảnh'}</small>${esc(R.i === 0 ? c.blurb : note || 'Bấm Tiếp để xem nước kế.')}</div>
      <div class="moves" id="mvlist">${list}</div>
      <a class="link" href="${esc(vid ? safeUrl(vid.url) : 'https://www.youtube.com/results?search_query=' + encodeURIComponent(c.query))}" target="_blank" rel="noopener noreferrer">${vid ? 'Xem video bình luận trên YouTube' : 'Tìm video bình luận ván này trên YouTube'} ${ic('chev')}</a>`);
    foot(`<div class="btns"><button class="btn alt" data-act="prev" ${R.i ? '' : 'disabled'} aria-label="Lùi một nước">${ic('back')}</button><button class="btn alt" data-act="auto">${R.timer ? 'Dừng' : 'Tự chạy'}</button><button class="btn" data-act="fwd" ${R.i >= n ? 'disabled' : ''}>Tiếp ${ic('chev')}</button></div>`);
    const on = $('#mvlist .on'); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest' });
    runAnim();
  }
  function replayClick(d) {
    if (d.act === 'prev') replayGo(R.i - 1, true);
    else if (d.act === 'fwd') replayGo(R.i + 1);
    else if (d.ply) replayGo(+d.ply, true);
    else if (d.act === 'auto') {
      if (R.timer) { clearInterval(R.timer); R.timer = null; paintReplay(); return; }
      if (R.i >= R.mv.length) replayGo(0, true);
      R.timer = setInterval(() => { if (!R) return; replayGo(R.i + 1); }, 1100); paintReplay();
    }
  }

  /* ---------- chơi tự do ---------- */
  const CAP = { room: undefined, sample: undefined }; // undefined: đang kết nối, null: không có
  let G = null;
  const MODE = { cpu: 'Đấu máy', local: 'Hai người một máy', online: 'Đấu online', ai: 'Chơi với AI' };
  const LV = { 1: 'Dễ', 2: 'Vừa', 3: 'Khó' };
  function startGame(cfg) {
    if (G) leaveGame(true);
    G = { cfg, mode: cfg.mode, level: cfg.level || 2, my: cfg.my || 'w', g: new Chess(), sel: null, dots: [], last: null, over: null, think: false, say: null, promo: null, code: cfg.code, nr: cfg.nr || null, opp: false, resigned: false };
    openOverlay('game');
    if (G.mode === 'online') hookRoom();
    if (G.mode === 'ai') G.say = CAP.sample ? 'Chào bạn. Mình sẽ nói ngắn gọn ý đồ sau mỗi nước, bạn cứ đi trước.' : 'AI không khả dụng ở đây, nên máy mức Vừa sẽ đi thay và không bình luận.';
    paintGame();
    if ((G.mode === 'cpu' || G.mode === 'ai') && G.g.turn() !== G.my) cpuTurn();
  }
  function leaveGame(keepRoom) {
    if (!G) return;
    if (G.unsub) { try { G.unsub(); } catch (e) { /* đã rời */ } }
    if (G.nr && !keepRoom) { try { G.nr.leave(); } catch (e) { /* đã rời */ } }
  }
  const gameOrient = () => (G.mode === 'local' ? 'w' : G.my);
  function paintGame() {
    const g = G.g, marks = {}; if (g.in_check()) { const k = kingSq(g); if (k) marks[k] = 'chk'; }
    head(`<div class="pl-title">${MODE[G.mode]}${G.mode === 'cpu' ? ' · ' + LV[G.level] : ''}</div>`);
    const hist = g.history(); let list = '';
    hist.forEach((s, k) => { if (k % 2 === 0) list += `<span class="n">${k / 2 + 1}.</span>`; list += `<span class="${k === hist.length - 1 ? 'on' : ''}">${esc(viSan(s))}</span>`; });
    let status;
    if (G.over) status = `<p class="status end" role="status">${esc(G.over.txt)}</p>`;
    else if (G.mode === 'online' && !G.opp) status = `<p class="status" role="status">Đang chờ đối thủ vào phòng</p>`;
    else if (G.think) status = `<p class="status" role="status">${G.mode === 'ai' ? 'AI đang nghĩ' : 'Máy đang nghĩ'}</p>`;
    else status = `<p class="status" role="status"><i class="tk ${g.turn()}"></i>${sideName(g.turn())} đi${G.mode !== 'local' ? (g.turn() === G.my ? ' · lượt của bạn' : ' · lượt đối thủ') : ''}${g.in_check() ? ' · đang bị chiếu' : ''}</p>`;
    const youLost = G.over && G.over.winner && G.mode !== 'local' && G.over.winner !== G.my;
    body(`${G.mode === 'online' ? `<div class="who"><span>Phòng <b class="num">${esc(G.code)}</b></span><span>Bạn cầm <b>${sideName(G.my)}</b></span></div>` : ''}
      ${G.mode === 'ai' && G.say ? `<div class="say"><small>AI</small><span id="say"></span></div>` : ''}
      <div class="board${youLost ? ' lost' : ''}">${boardHTML(g, { orient: gameOrient(), sel: G.sel, dots: G.dots, last: G.last, marks })}</div>
      ${G.promo ? `<div class="promo" role="group" aria-label="Chọn quân phong cấp">${['q', 'r', 'b', 'n'].map(t => `<button data-promo="${t}" aria-label="${PN[t]}">${pcs(t, g.turn())}</button>`).join('')}</div>` : ''}
      ${status}<div class="moves" id="mvlist">${list || '<span>Chưa có nước nào</span>'}</div>`);
    const sayEl = $('#say'); if (sayEl) sayEl.textContent = G.say; // lời AI là dữ liệu ngoài, chỉ gán dạng text
    const canUndo = !G.over && !G.think && G.mode !== 'online' && hist.length >= (G.mode === 'local' ? 1 : 2);
    foot(G.over
      ? `<div class="btns">${G.mode !== 'online' ? `<button class="btn" data-act="rematch">Ván mới</button>` : ''}<button class="btn alt" data-act="close">Thoát</button></div>`
      : `<div class="btns"><button class="btn alt" data-act="undo" ${canUndo ? '' : 'disabled'}>Đi lại</button><button class="btn alt" data-act="resign" ${hist.length ? '' : 'disabled'}>${ic('flag')} ${G.mode === 'local' ? 'Kết thúc' : 'Đầu hàng'}</button></div>`);
    const on = $('#mvlist .on'); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest' });
    runAnim();
  }
  function endGame(winner, txt) {
    G.over = { winner, txt }; G.think = false;
    const vs = G.mode === 'cpu' || G.mode === 'ai';
    if (!winner) { sfx('draw'); if (vs) state.rec.d++; }
    else if (G.mode === 'local') { sfx('win'); confetti(90); G.over.txt = `${txt}. ${sideName(winner)} thắng.`; }
    else if (winner === G.my) { sfx('win'); confetti(150); G.over.txt = `${txt}. Bạn thắng${vs ? ', +15 XP' : ''}.`; if (vs) { state.rec.w++; state.xp += 15; } }
    else { sfx('lose'); G.over.txt = `${txt}. Bạn thua ván này.`; if (vs) state.rec.l++; }
    save();
  }
  function checkOver() {
    const g = G.g;
    if (g.in_checkmate()) endGame(g.turn() === 'w' ? 'b' : 'w', 'Chiếu hết');
    else if (g.in_stalemate()) endGame(null, 'Hòa vì hết nước đi');
    else if (g.insufficient_material()) endGame(null, 'Hòa vì không đủ quân để chiếu hết');
    else if (g.in_threefold_repetition()) endGame(null, 'Hòa vì lặp lại thế cờ ba lần');
    else if (g.in_draw()) endGame(null, 'Hòa theo luật 50 nước');
  }
  function gameMove(mv, auto) {
    const m = G.g.move(mv); if (!m) return false;
    G.sel = null; G.dots = []; G.promo = null; G.last = [m.from, m.to]; moveSound(m, G.g); queueAnim(m); checkOver();
    if (G.mode === 'online') publish();
    paintGame();
    if (!G.over && !auto && (G.mode === 'cpu' || G.mode === 'ai')) cpuTurn();
    return true;
  }
  function cpuTurn() {
    G.think = true; paintGame(); const ref = G;
    setTimeout(async () => {
      if (G !== ref || G.over) return;
      let mv = null;
      if (G.mode === 'ai' && CAP.sample) mv = await aiPick(ref);
      if (G !== ref || G.over) return;
      if (!mv) mv = bestMove(G.g, G.mode === 'ai' ? 2 : G.level);
      G.think = false; if (mv) gameMove(mv, true); else paintGame();
    }, 380);
  }
  async function aiPick(ref) {
    const g = ref.g, legal = g.moves(), eng = bestMove(g, 2), hist = g.history();
    const prompt = `Bạn là đối thủ cờ vua thân thiện, đang chơi với một người mới học. Bạn cầm quân ${sideName(g.turn())}.
FEN hiện tại: ${g.fen()}
Các nước đã đi (SAN): ${hist.join(' ') || '(chưa có)'}
Nước vừa rồi của người chơi: ${hist[hist.length - 1] || '(chưa có)'}
Các nước hợp lệ của bạn: ${legal.join(', ')}
Engine gợi ý: ${eng ? eng.san : legal[0]}
Chọn đúng MỘT nước trong danh sách hợp lệ, ưu tiên nước hợp lý, không cần mạnh nhất.
Trả về JSON: {"move":"<nước, viết y như trong danh sách>","say":"<tối đa 2 câu tiếng Việt, nhận xét ngắn nước của người chơi rồi nói ý đồ nước của bạn, gọi tên quân là Vua, Hậu, Xe, Tượng, Mã, Tốt>"}`;
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 25000);
    try {
      const r = await CAP.sample.json(prompt, { modelTier: 'quick', cache: false, signal: ctl.signal });
      clearTimeout(to);
      const san = r && typeof r.move === 'string' && legal.includes(r.move.trim()) ? r.move.trim() : null;
      ref.say = r && typeof r.say === 'string' && r.say.trim() ? r.say.trim().slice(0, 320) : 'Mình đi nước này.';
      if (!san) { ref.say += ' (AI chọn nước không hợp lệ, máy đi thay.)'; return null; }
      const t = new Chess(g.fen()), m = t.move(san); return m ? { from: m.from, to: m.to, promotion: m.promotion } : null;
    } catch (e) {
      clearTimeout(to);
      if (e && e.code === 'not_granted') CAP.sample = null;
      ref.say = e && e.code === 'rate_limited' ? 'AI đang quá tải, máy đi thay nước này.' : 'Không gọi được AI, máy đi thay nước này.';
      return null;
    }
  }
  function gameClick(d) {
    if (!G) return;
    if (d.act === 'rematch') { startGame(G.cfg); return; }
    if (d.act === 'undo') { if (G.over || G.think || G.mode === 'online') return; G.g.undo(); if (G.mode !== 'local') G.g.undo(); const h = G.g.history({ verbose: true }), l = h[h.length - 1]; G.last = l ? [l.from, l.to] : null; G.sel = null; G.dots = []; sfx('pick'); paintGame(); return; }
    if (d.act === 'resign') {
      if (G.over) return;
      if (G.mode === 'local') endGame(null, 'Ván đấu kết thúc'); else { G.resigned = true; endGame(G.my === 'w' ? 'b' : 'w', 'Bạn đã đầu hàng'); if (G.mode === 'online') publish(); }
      paintGame(); return;
    }
    if (d.promo && G.promo) { gameMove({ from: G.promo.from, to: G.promo.to, promotion: d.promo }); return; }
    if (!d.sq || G.over || G.think) return;
    const g = G.g, sq = d.sq;
    if (G.mode !== 'local' && g.turn() !== G.my) return;
    if (G.mode === 'online' && !G.opp) { toast('Chưa có đối thủ trong phòng'); return; }
    if (G.sel && G.dots.includes(sq)) {
      const c = g.moves({ square: G.sel, verbose: true }).filter(m => m.to === sq);
      if (c.some(m => m.promotion)) { G.promo = { from: G.sel, to: sq }; paintGame(); return; }
      gameMove({ from: G.sel, to: sq }); return;
    }
    const p = g.get(sq);
    if (p && p.color === g.turn()) { G.sel = sq; G.dots = [...new Set(g.moves({ square: sq, verbose: true }).map(m => m.to))]; }
    else { G.sel = null; G.dots = []; }
    G.promo = null; paintGame();
  }
  /* online: mỗi máy công bố toàn bộ danh sách nước đi của mình qua presence, máy kia đối chiếu và đi theo */
  const uciHist = () => G.g.history({ verbose: true }).map(uciOf);
  function publish() { if (G && G.nr) G.nr.presence({ c: G.my, m: uciHist().join(' '), r: G.resigned ? 1 : 0 }).catch(() => {}); }
  function hookRoom() {
    publish();
    G.unsub = G.nr.onPeers(ch => { if (G && G.mode === 'online') syncPeers(ch.peers); }, () => { if (G && G.mode === 'online' && !G.over) { G.opp = false; toast('Mất kết nối với phòng'); paintGame(); } });
  }
  function syncPeers(peers) {
    const o = peers.find(p => !p.sameTab && p.kind === 'viewer' && p.presence && (p.presence.c === 'w' || p.presence.c === 'b') && p.presence.c !== G.my);
    const had = G.opp; G.opp = !!o; let changed = had !== G.opp;
    if (o && !G.over) {
      const theirs = String(o.presence.m || '').split(' ').filter(u => /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(u)), mine = uciHist();
      if (theirs.length > mine.length && mine.every((u, i) => u === theirs[i])) {
        for (const u of theirs.slice(mine.length)) { const m = G.g.move(toMv(u)); if (!m) break; G.last = [m.from, m.to]; moveSound(m, G.g); queueAnim(m); changed = true; }
        G.sel = null; G.dots = []; checkOver(); publish();
      } else if (mine.length > theirs.length) publish();
      if (o.presence.r && !G.over) { endGame(G.my, 'Đối thủ đầu hàng'); changed = true; }
    }
    if (changed && OV === 'game') paintGame();
  }
  async function goOnline(code, my) {
    if (!CAP.room) { toast('Đấu online chỉ chạy khi mở app qua link Claude'); return; }
    code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    if (code.length < 4) { toast('Mã phòng gồm ít nhất 4 ký tự'); return; }
    try { const nr = await CAP.room.join('tot-' + code.toLowerCase()); startGame({ mode: 'online', my, code, nr }); }
    catch (e) { toast('Không vào được phòng. Thử lại sau ít phút.'); }
  }
  const newCode = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('');

  /* ---------- các màn hình ---------- */
  const route = () => { const h = location.hash.slice(1); return ['today', 'path', 'practice', 'play', 'news'].includes(h) ? h : 'today'; };
  function missionRows(asButton) {
    return missions().map(m => {
      const inner = `<span class="tick">${ic('check')}</span><span><span class="lb">${m.label}</span><span class="bar"><i style="width:${m.cur / m.max * 100}%"></i></span></span><span class="xp">${m.done ? 'Xong' : m.cur + '/' + m.max} · +${m.xp}</span>`;
      return asButton ? `<button class="m ${m.done ? 'on' : ''}" data-act="${m.go}">${inner}</button>` : `<div class="m ${m.done ? 'on' : ''}">${inner}</div>`;
    }).join('');
  }
  function heat() {
    const now = new Date(), dow = (now.getDay() + 6) % 7, start = addDays(now, -dow - 28); let h = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(x => `<b>${x}</b>`).join('');
    for (let i = 0; i < 35; i++) { const d = addDays(start, i), k = keyOf(d), fut = i > 28 + dow, n = fut ? 0 : doneCount(k); h += `<i class="${fut ? 'fut' : 'l' + n}${k === today() ? ' now' : ''}"></i>`; }
    return `<div class="heat" role="img" aria-label="Hoạt động 5 tuần gần đây, ô càng sáng là càng nhiều nhiệm vụ">${h}</div>`;
  }
  function vToday() {
    const s = streak(), act = active(today()), pz = dailyPuzzle(), d = peek(today()), nx = nextLesson(), rs = remindState(), ms = missions();
    const cap = !s && !act ? ['Chưa có chuỗi nào', 'Xong 1 nhiệm vụ hôm nay để bắt đầu.'] : act ? ['ngày liên tiếp', 'Hôm nay đã giữ chuỗi.'] : ['ngày liên tiếp', `Hôm nay chưa học. Còn ${leftText()}.`];
    return `
    <header class="top"><div class="brand">${pcs('p')}Tốt</div><div class="chips"><span class="chip fire ${s ? '' : 'off'}" title="Chuỗi ngày">${ic('flame', 'fill')}${s}</span><span class="chip" title="Điểm kinh nghiệm">${ic('bolt', 'fill')}${state.xp} XP</span><button class="icbtn" data-act="settings" aria-label="Cài đặt">${ic('gear')}</button></div></header>
    ${rs === 'urgent' ? `<div class="banner" role="status">${ic('bell')}<span>Đã qua giờ nhắc ${esc(state.remind.time)}. Còn ${leftText()} để ${s ? 'giữ chuỗi ' + s + ' ngày' : 'bắt đầu chuỗi'}.</span></div>` : ''}
    <section class="card hero ${act || s ? '' : 'off'}">
      <div><p class="eyebrow">Chuỗi ngày học</p><div class="big">${s}${ic('flame', 'fill')}</div><p class="cap">${cap[0]}</p><p class="sub">${cap[1]}${state.best > s ? ` Kỷ lục ${state.best} ngày.` : ''}</p></div>
      ${heat()}
    </section>
    <section class="card daily">
      ${staticBoard(pz.fen, 'Thế cờ của câu đố hôm nay')}
      <div><p class="eyebrow">Nước đi hôm nay</p><h2>${esc(pz.name)}</h2><p class="sub">${esc(pz.goal)}</p>
      ${d.daily ? `<p class="done-tag">${ic('check')} Đã giải · câu mới vào ngày mai</p>` : `<button class="btn sm" data-act="daily">Giải ngay</button>`}</div>
    </section>
    <section class="card"><div class="sec-h"><h2>Nhiệm vụ hôm nay</h2><span class="num">${ms.filter(m => m.done).length}/3</span></div>
      <div class="ms">${missionRows(true)}</div>
      <p class="sub" style="margin-top:10px">Xong 1 nhiệm vụ là giữ được chuỗi. Xong cả 3 nhận thêm 25 XP.</p>
    </section>
    ${nx ? `<section class="card"><button class="next" data-act="lesson" data-id="${nx.id}"><span class="emb">${pcs(nx.unit.piece)}</span><span><span class="eyebrow">Học tiếp · Chặng ${nx.ui + 1}</span><b>${esc(nx.title)}</b><span class="sub">${nx.steps.length} bước · +10 XP</span></span>${ic('chev')}</button></section>`
      : `<section class="card"><p class="eyebrow">Lộ trình</p><h2>Bạn đã học hết ${LESSONS.length} bài</h2><p class="sub">Giữ phong độ bằng thế cờ mỗi ngày.</p></section>`}`;
  }
  function openSettings() {
    openOverlay('settings');
    head(`<div class="pl-title">Cài đặt</div>`);
    body(`<div class="set">
      <section class="card"><p class="eyebrow">Nhắc học</p>
        <div class="row"><label for="remind-on">Nhắc mỗi ngày<small>${HAS_WIDGETS ? 'Hiện băng nhắc trong app và trên widget Nhắc học' : 'Hiện băng nhắc trong app khi tới giờ mà chưa học'}</small></label><input class="sw" type="checkbox" id="remind-on" ${state.remind.on ? 'checked' : ''}></div>
        <div class="row"><label for="remind-time">Giờ nhắc</label><input type="time" id="remind-time" value="${esc(state.remind.time)}"></div></section>
      <section class="card"><p class="eyebrow">Âm thanh</p>
        <div class="row"><label for="sound-on">Âm thanh<small>Tiếng đặt quân, ăn quân, chiếu, thắng thua</small></label><input class="sw" type="checkbox" id="sound-on" ${state.sound ? 'checked' : ''}></div></section>
      <section class="card"><p class="eyebrow">Lộ trình</p>
        <div class="row"><label for="unlock-all">Mở khóa tất cả bài<small>Để xem thử bài nâng cao, không cần học tuần tự</small></label><input class="sw" type="checkbox" id="unlock-all" ${state.unlockAll ? 'checked' : ''}></div></section>
      ${HAS_WIDGETS ? `<section class="card"><p class="eyebrow">Widget màn hình chính</p><p class="sub">${PLATFORM === 'ios' ? 'Nhấn giữ vào chỗ trống trên màn hình chính, bấm Sửa rồi Thêm tiện ích, tìm Tốt.' : 'Nhấn giữ vào chỗ trống trên màn hình chính, chọn Widget rồi tìm Tốt.'} Có 4 mẫu: chuỗi ngày, nhắc học, nước đi hôm nay và nhiệm vụ.</p></section>` : ''}
      <section class="card"><p class="eyebrow">Thành tích</p>
        <div class="row"><span class="lbl">Chia sẻ thành tích<small>Sao chép một dòng tóm tắt để gửi bạn bè</small></span><button class="btn alt sm" data-act="share">Sao chép</button></div></section>
    </div>`);
    foot('');
    $('#pl-body').scrollTop = 0;
  }
  function vPath() {
    const done = Object.keys(state.lessons).filter(id => lessonIdx(id) >= 0).length, cur = nextLesson(); let n = 0;
    return `<header class="top"><h1 style="font-size:26px">Lộ trình</h1><span class="chip">${pcs(rankUnit().piece)}<span>Cấp ${rankUnit().name}</span></span></header>
    <section class="card"><div class="sec-h"><h2>Từ Tốt tới Vua</h2><span class="num">${done}/${LESSONS.length} bài</span></div><div class="bar" style="height:8px;margin:0"><i style="width:${done / LESSONS.length * 100}%"></i></div></section>
    ${T.units.map((u, ui_) => {
      const dn = u.lessons.filter(l => state.lessons[l.id]).length;
      return `<section class="card unit"><div class="unit-h"><span class="emb">${pcs(u.piece)}</span><div><p class="eyebrow">Chặng ${ui_ + 1} · ${u.name}</p><h2>${esc(u.title)}</h2></div><span class="xp">${dn}/${u.lessons.length}</span></div>
      <ol class="rail">${u.lessons.map(l => { const i = n++, isDone = !!state.lessons[l.id], open = canOpen(i), isCur = cur && cur.id === l.id;
        return `<li><button class="node ${isDone ? 'done' : isCur ? 'cur' : open ? '' : 'lock'}" data-act="lesson" data-id="${l.id}" ${open ? '' : 'aria-disabled="true"'}><span class="nb">${isDone ? ic('check') : open ? i + 1 : ic('lock')}</span><span class="nt">${esc(l.title)}<small>${l.steps.length} bước · ${isDone ? 'Đã học, ôn lại +3 XP' : '+10 XP'}</small></span>${ic('chev')}</button></li>`; }).join('')}</ol></section>`;
    }).join('')}
    ${(T.sources || []).length ? `<details class="card srcs"><summary>Giáo trình tham khảo</summary><div class="feed">${T.sources.map(x => `<div class="src"><span><b>${esc(x.name)}</b><small>${esc([x.by, x.note].filter(Boolean).join('. '))}</small></span></div>`).join('')}</div></details>` : ''}`;
  }
  function vPractice() {
    const fs = [['all', 'Tất cả'], ['mate', 'Chiếu hết'], ['tactic', 'Chiến thuật'], ['endgame', 'Tàn cuộc']], list = T.puzzles.filter(p => ui.filter === 'all' || p.theme === ui.filter);
    const solved = T.puzzles.filter(p => state.puzzles[p.id]).length;
    return `<header class="top"><h1 style="font-size:26px">Luyện tập</h1><span class="chip">${ic('target')}${solved}/${T.puzzles.length}</span></header>
    <button class="btn" data-act="random">Thế cờ ngẫu nhiên</button>
    <div class="filters" role="group" aria-label="Lọc theo chủ đề">${fs.map(f => `<button class="fchip ${ui.filter === f[0] ? 'on' : ''}" data-act="filter" data-f="${f[0]}" aria-pressed="${ui.filter === f[0]}">${f[1]}</button>`).join('')}</div>
    <div class="plist">${list.map(p => `<button class="pz" data-act="puzzle" data-id="${p.id}">${staticBoard(p.fen, p.name)}<span><b>${esc(p.name)}</b><small>${esc(p.goal)}</small><span class="lv" aria-label="Độ khó ${p.lv} trên 3">${[1, 2, 3].map(i => `<i class="${i <= p.lv ? 'on' : ''}"></i>`).join('')}</span></span>${state.puzzles[p.id] ? `<span class="ok-dot" aria-label="Đã giải">${ic('check')}</span>` : ic('chev')}</button>`).join('')}</div>
    <section class="card"><div class="sec-h"><h2>Ván đấu kinh điển</h2><span>Xem lại từng nước</span></div>
      <div class="plist">${T.classics.map(c => `<button class="classic" data-act="classic" data-id="${c.id}"><span class="eyebrow">${esc(c.place)} · ${Math.ceil(c.moves.split(' ').length / 2)} nước</span><b>${esc(c.name)}</b><small>${esc(c.white)} gặp ${esc(c.black)}</small><small>${esc(c.blurb)}</small></button>`).join('')}</div></section>`;
  }
  function vPlay() {
    const r = state.rec, roomNote = CAP.room === undefined ? 'Đang kết nối tới phòng chơi.' : CAP.room ? '' : 'Đấu online cần mở app qua link Claude đã chia sẻ, và cả hai người cùng đăng nhập. Ở bản chạy độc lập, hãy dùng chế độ hai người một máy.';
    const aiNote = CAP.sample === undefined ? 'Đang kiểm tra AI.' : CAP.sample ? 'Lần gọi đầu tiên, Claude sẽ hỏi bạn có cho phép không.' : 'AI chỉ hoạt động khi mở app trong Claude. Ở đây máy mức Vừa sẽ đi thay.';
    return `<header class="top"><h1 style="font-size:26px">Chơi tự do</h1></header>
    <section class="card mode"><div class="mode-h"><span class="emb">${pcs('r')}</span><div><h2>Đấu máy</h2><p class="sub">Chơi offline, máy tính toán ngay trên thiết bị.</p></div></div>
      <div class="seg" role="group" aria-label="Mức độ">${[1, 2, 3].map(l => `<button class="${ui.level === l ? 'on' : ''}" data-act="level" data-l="${l}" aria-pressed="${ui.level === l}">${LV[l]}</button>`).join('')}</div>
      <div class="seg" role="group" aria-label="Màu quân">${[['w', 'Cầm Trắng'], ['b', 'Cầm Đen']].map(c => `<button class="${ui.color === c[0] ? 'on' : ''}" data-act="color" data-c="${c[0]}" aria-pressed="${ui.color === c[0]}">${c[1]}</button>`).join('')}</div>
      <button class="btn" data-act="play-cpu">Bắt đầu</button>
      <div class="rec" aria-label="Thành tích đấu với máy và AI"><div><b>${r.w}</b><span>Thắng</span></div><div><b>${r.d}</b><span>Hòa</span></div><div><b>${r.l}</b><span>Thua</span></div></div></section>
    <section class="card mode"><div class="mode-h"><span class="emb">${pcs('q')}</span><div><h2>Chơi với AI <span class="new">Mới</span></h2><p class="sub">Claude cầm quân Đen, vừa đi vừa giải thích ý đồ bằng tiếng Việt.</p></div></div>
      <p class="note">${aiNote}</p><button class="btn" data-act="play-ai">Bắt đầu</button></section>
    <section class="card mode"><div class="mode-h"><span class="emb">${pcs('n')}</span><div><h2>Đấu online</h2><p class="sub">Tạo phòng rồi gửi mã cho bạn. Người tạo cầm Trắng.</p></div></div>
      ${roomNote ? `<p class="note">${roomNote}</p>` : ''}
      <button class="btn" data-act="room-new" ${CAP.room ? '' : 'disabled'}>Tạo phòng</button>
      <div class="code-in"><input id="room-code" inputmode="latin" autocapitalize="characters" maxlength="6" placeholder="Mã phòng" aria-label="Mã phòng"><button class="btn alt sm" data-act="room-join" ${CAP.room ? '' : 'disabled'}>Vào phòng</button></div></section>
    <section class="card mode"><div class="mode-h"><span class="emb">${pcs('k')}</span><div><h2>Hai người một máy</h2><p class="sub">Chuyền máy cho nhau sau mỗi nước.</p></div></div>
      <button class="btn alt" data-act="play-local">Bắt đầu</button></section>`;
  }

  /* ---------- widget màn hình chính (Android) ----------
     Widget là native. App chỉ tính sẵn dữ liệu rồi gửi sang qua plugin TotWidgets,
     và nhận lại câu trả lời người dùng đã bấm trên widget câu đố. */
  const NATIVE = !!(window.Capacitor && typeof window.Capacitor.nativePromise === 'function');
  const PLATFORM = NATIVE && typeof window.Capacitor.getPlatform === 'function' ? window.Capacitor.getPlatform() : 'web';
  const HAS_WIDGETS = PLATFORM === 'android' || PLATFORM === 'ios';
  const wcache = {};
  function widgetOpts(date = new Date()) {
    const k = keyOf(date); if (wcache[k]) return wcache[k];
    const pz = dailyPuzzle(date), g = new Chess(pz.fen), all = g.moves({ verbose: true });
    const isSol = m => { if (pz.mate) { g.move(m); const ok = g.in_checkmate() || (pz.mate > 1 && !g.game_over() && allLose(g, pz.mate - 1)); g.undo(); return ok; } return [].concat(pz.line[0]).some(w => w.slice(0, 4) === m.from + m.to); };
    const sols = all.filter(isSol), sol = sols[0], seen = new Set(sols.map(m => m.san));
    const sc = m => (m.san.includes('+') ? 2 : 0) + (m.captured ? 1 : 0);
    const others = all.filter(m => !seen.has(m.san)).sort((x, y) => sc(y) - sc(x)).slice(0, 2);
    const n = dayNum(date) % 3, opts = [sol].concat(others).map(m => ({ san: m.san, u: uciOf(m) }));
    return (wcache[k] = { pz, correct: uciOf(sol), opts: opts.slice(n).concat(opts.slice(0, n)) });
  }
  function widgetAnswer(u) { // câu trả lời bấm trên widget: một lượt mỗi ngày
    const d = day(), w = widgetOpts(); if (d.daily || d.w) return;
    d.w = u;
    if (u === w.correct) {
      const first = !state.puzzles[w.pz.id]; state.puzzles[w.pz.id] = 1; if (!d.pz.includes(w.pz.id)) d.pz.push(w.pz.id); d.daily = true;
      state.xp += (first ? 5 : 1) + claim(d); state.best = Math.max(state.best, streak());
    }
    save(); render();
  }
  function widgetPayload() {
    const now = new Date(), d = peek(today()), puzzles = {}, act = [];
    for (let i = 0; i < 7; i++) { const dt = addDays(now, i), w = widgetOpts(dt); puzzles[keyOf(dt)] = { goal: w.pz.goal, fen: w.pz.fen, correct: w.correct, opts: w.opts.map(o => ({ s: viSan(o.san).replace(/[+#]/g, ''), u: o.u })) }; }
    for (let i = 0; i < 14; i++) { const k = keyOf(addDays(now, -i)); if (active(k)) act.push(k); }
    return { day: today(), streak: streak(), lastActive: act[0] || '', active: act, missions: missions().map(m => ({ cur: m.cur, max: m.max })),
      solvedToday: !!d.daily, puzzleCounted: d.pz.includes(dailyPuzzle().id), answered: d.w || '', remind: state.remind, puzzles };
  }
  let syncT = null;
  function syncNative() {
    if (!HAS_WIDGETS) return; clearTimeout(syncT);
    syncT = setTimeout(() => { try { window.Capacitor.nativePromise('TotWidgets', 'sync', { data: JSON.stringify(widgetPayload()) }).catch(() => {}); } catch (e) { /* bản cũ chưa có plugin */ } }, 200);
  }
  function pullNative() {
    if (!HAS_WIDGETS) return;
    try {
      window.Capacitor.nativePromise('TotWidgets', 'pull', {}).then(r => {
        const u = r && r.answers && r.answers[today()], d = day();
        if (typeof u === 'string' && !d.daily && !d.w) widgetAnswer(u); else syncNative();
      }).catch(() => {});
    } catch (e) { /* bản cũ chưa có plugin */ }
  }

  /* ---------- tin tức: đọc feed.json do AI cập nhật ---------- */
  const FEED_REMOTE = 'https://ngodinhleduy.github.io/Portfolio/chess/feed.json';
  let FEED = null, feedState = 'loading';
  const okFeed = f => !!f && typeof f.updated === 'string' && Array.isArray(f.news) && Array.isArray(f.videos);
  const safeUrl = u => { try { const x = new URL(u); return x.protocol === 'https:' ? x.href : null; } catch (e) { return null; } };
  const viDate = s => (/^\d{4}-\d{2}-\d{2}$/.test(s) ? s.split('-').reverse().join('/') : '');
  function takeFeed(f) {
    if (!okFeed(f) || (FEED && f.updated < FEED.updated)) return;
    FEED = f; feedState = 'ok';
    try { localStorage.setItem(KEY + '-feed', JSON.stringify(f)); } catch (e) { /* không lưu được thì thôi */ }
    if (!OV && route() === 'news') render();
  }
  let feedBusy = false;
  // manual: người dùng bấm nút hoặc kéo xuống để tải lại, nên báo kết quả bằng toast.
  function loadFeed(manual) {
    if (feedBusy) return;
    try { const c = JSON.parse(localStorage.getItem(KEY + '-feed')); if (okFeed(c) && !(FEED && c.updated < FEED.updated)) { FEED = c; feedState = 'ok'; } } catch (e) { /* chưa có bản lưu */ }
    if (!FEED) feedState = 'loading';
    feedBusy = true;
    const before = FEED ? FEED.updated : '';
    let reached = false;
    const onNews = () => !OV && route() === 'news';
    if (manual && onNews()) render();
    const get = u => fetch(u, { cache: 'no-cache' }).then(r => (r.ok ? r.json() : Promise.reject(new Error('http')))).then(f => { if (okFeed(f)) reached = true; takeFeed(f); });
    // Bản đi kèm app trước, rồi bản mới nhất trên web (cần cho app cài trên máy, vì web đã luôn là bản mới).
    get('feed.json').catch(() => {}).then(() => (NATIVE ? get(FEED_REMOTE + '?t=' + Date.now()).catch(() => {}) : null)).then(() => {
      feedBusy = false;
      if (!FEED) feedState = 'error';
      if (manual) toast(!reached || navigator.onLine === false ? 'Chưa tải được tin. Kiểm tra kết nối mạng.' : FEED && FEED.updated > before ? 'Đã có tin mới' : 'Bạn đang xem tin mới nhất');
      if (onNews()) render();
    });
  }
  /* Kéo từ trên xuống ở tab Tin tức để tải lại. */
  (function pullToRefresh() {
    const NEED = 72; let y0 = null, dy = 0, el = null;
    const show = () => {
      if (!el) { el = document.createElement('div'); el.className = 'ptr'; el.setAttribute('aria-hidden', 'true'); document.body.appendChild(el); }
      const ready = dy >= NEED; el.classList.toggle('ready', ready);
      el.innerHTML = ic('refresh') + (ready ? 'Thả để tải lại' : 'Kéo để tải lại');
      el.style.opacity = Math.min(1, dy / NEED); el.style.transform = `translate(-50%,${Math.min(0, dy / 3 - 24)}px)`;
    };
    const hide = () => { if (el) { el.style.opacity = 0; el.style.transform = 'translate(-50%,-24px)'; } y0 = null; dy = 0; };
    document.addEventListener('touchstart', e => { y0 = (!OV && route() === 'news' && !feedBusy && window.scrollY <= 0 && e.touches.length === 1) ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
    document.addEventListener('touchmove', e => { if (y0 === null) return; dy = e.touches[0].clientY - y0; if (dy > 8 && window.scrollY <= 0) show(); else if (el) el.style.opacity = 0; }, { passive: true });
    document.addEventListener('touchend', () => { const go = y0 !== null && dy >= NEED && window.scrollY <= 0; hide(); if (go) loadFeed(true); }, { passive: true });
    document.addEventListener('touchcancel', hide, { passive: true });
  })();
  const ytId = u => { try { const x = new URL(u), id = x.hostname === 'youtu.be' ? x.pathname.slice(1) : x.searchParams.get('v') || ''; return /^[\w-]{11}$/.test(id) ? id : ''; } catch (e) { return ''; } };
  const CAN_EMBED = !window.claude; // trong Claude, CSP chặn iframe và ảnh từ trang ngoài
  // Ảnh từ trang ngoài có thể không tải được: khung .thumb tự chuyển sang nền trơn (xem listener 'error' bên dưới).
  const thumb = (url, cls, inner = '') => `<span class="thumb ${cls}${url ? '' : ' noimg'}">${url ? `<img src="${esc(url)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ''}${inner}</span>`;
  const newsList = () => FEED.news.filter(n => n && safeUrl(n.url)).sort((x, y) => String(y.date).localeCompare(String(x.date)));
  const vidList = () => FEED.videos.filter(v => v && safeUrl(v.url));
  const vidThumb = v => (ytId(v.url) ? `https://i.ytimg.com/vi/${ytId(v.url)}/hqdefault.jpg` : null);
  function vNews() {
    const top = `<header class="top"><h1 style="font-size:26px">Tin cờ vua</h1><button class="icbtn${feedBusy ? ' spin' : ''}" data-act="feed-reload" aria-label="${feedBusy ? 'Đang tải tin' : 'Tải lại tin'}"${feedBusy ? ' disabled' : ''}>${ic('refresh')}</button></header>`;
    if (!FEED) return top + (feedState === 'error'
      ? `<section class="card"><h2>Chưa tải được tin</h2><p class="sub">Kiểm tra kết nối mạng rồi thử lại.</p><button class="btn alt" style="margin-top:12px" data-act="feed-retry">Thử lại</button></section>`
      : `<section class="card" aria-busy="true"><p class="sub">Đang tải tin.</p></section>`);
    const news = newsList(), vids = vidList(), srcs = (FEED.sources || []).filter(x => x && safeUrl(x.url));
    return `${top}
    <p class="note">Cập nhật ${esc(viDate(FEED.updated))}. Tin do AI tổng hợp và tóm tắt từ nguồn công khai.</p>
    <section class="card"><div class="sec-h"><h2>Tin mới</h2><span class="num">${news.length}</span></div>
      ${news.length ? `<div class="feed">${news.map((n, i) => `<button class="news" data-act="article" data-i="${i}"><span class="nx"><span class="eyebrow">${esc(n.source || '')}${viDate(n.date) ? ' · ' + viDate(n.date) : ''}</span><b>${esc(n.title)}</b>${n.summary ? `<small>${esc(n.summary)}</small>` : ''}</span>${safeUrl(n.image) ? thumb(safeUrl(n.image), 'sm') : ''}</button>`).join('')}</div>` : `<p class="sub">Chưa có tin mới.</p>`}
    </section>
    <section class="card"><div class="sec-h"><h2>Video kinh điển</h2><span class="num">${vids.length}</span></div>
      ${vids.length ? `<div class="feed vids">${vids.map((v, i) => `<button class="vid" data-act="video" data-i="${i}">${thumb(vidThumb(v), 'wide', `<span class="vplay">${ic('video')}</span>`)}<b>${esc(v.title)}</b>${v.note ? `<small>${esc(v.note)}</small>` : ''}</button>`).join('')}</div>` : `<p class="sub">Chưa có video.</p>`}
    </section>
    ${srcs.length ? `<section class="card"><div class="sec-h"><h2>Nguồn theo dõi</h2></div><div class="feed">${srcs.map(x => `<a class="src" href="${esc(safeUrl(x.url))}" target="_blank" rel="noopener noreferrer"><span><b>${esc(x.name)}</b>${x.note ? `<small>${esc(x.note)}</small>` : ''}</span>${ic('chev')}</a>`).join('')}</div></section>` : ''}`;
  }
  function openArticle(i) {
    const n = FEED && newsList()[i]; if (!n) return;
    const paras = Array.isArray(n.body) && n.body.length ? n.body : [n.summary].filter(Boolean);
    openOverlay('article');
    head(`<div class="pl-title">Tin cờ vua</div>`);
    body(`<article class="art">${safeUrl(n.image) ? thumb(safeUrl(n.image), 'wide') : ''}
      <p class="eyebrow">${esc(n.source || '')}${viDate(n.date) ? ' · ' + viDate(n.date) : ''}</p>
      <h2 class="pl-h">${esc(n.title)}</h2>
      ${paras.map(t => `<p>${esc(t)}</p>`).join('')}
      <p class="note">Bản tóm tắt này do AI viết từ bài gốc và có thể thiếu chi tiết. Đọc bài gốc để có thông tin đầy đủ.</p></article>`);
    foot(`<a class="btn" href="${esc(safeUrl(n.url))}" target="_blank" rel="noopener noreferrer">Đọc bài gốc${n.source ? ' tại ' + esc(n.source) : ''}</a>`);
    $('#pl-body').scrollTop = 0;
  }
  function openVideo(i) {
    const v = FEED && vidList()[i]; if (!v) return;
    const id = ytId(v.url), c = T.classics.find(x => x.id === v.classic), embed = CAN_EMBED && id;
    openOverlay('video');
    head(`<div class="pl-title">Video kinh điển</div>`);
    body(`<article class="art">
      ${embed ? `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0" title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`
        : `<a href="${esc(safeUrl(v.url))}" target="_blank" rel="noopener noreferrer" aria-label="Mở video trên YouTube">${thumb(vidThumb(v), 'wide', `<span class="vplay">${ic('video')}</span>`)}</a>`}
      <h2 class="pl-h">${esc(v.title)}</h2>
      ${v.note ? `<p>${esc(v.note)}</p>` : ''}
      <p class="help">${embed ? 'Nếu khung video báo lỗi thì chủ kênh đã tắt quyền phát ngoài YouTube. Khi đó hãy mở trên YouTube.' : 'Ở đây không phát video trực tiếp được. Bấm vào ảnh để mở trên YouTube.'}</p></article>`);
    foot(`${c ? `<button class="btn" data-act="classic" data-id="${c.id}">Xem lại từng nước trong app</button>` : ''}<a class="btn alt" href="${esc(safeUrl(v.url))}" target="_blank" rel="noopener noreferrer">Mở trên YouTube</a>`);
    $('#pl-body').scrollTop = 0;
  }
  document.addEventListener('error', e => { const t = e.target; if (t && t.tagName === 'IMG' && t.closest) { const box = t.closest('.thumb'); if (box) box.classList.add('noimg'); } }, true);

  function render() {
    if (OV) return;
    const r = route(), ae = document.activeElement;
    if (ae && ae.tagName === 'INPUT' && ae.type !== 'checkbox' && $('#view').contains(ae)) return; // không vẽ lại khi đang gõ
    document.querySelectorAll('.tabs a').forEach(a => { const on = a.dataset.tab === r; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const view = $('#view');
    view.innerHTML = { today: vToday, path: vPath, practice: vPractice, play: vPlay, news: vNews }[r]();
    if (lastRoute !== r) { // đổi tab: nội dung trượt vào theo hướng của tab
      if (lastRoute) { navAt = Date.now(); view.style.setProperty('--dir', TABS.indexOf(r) < TABS.indexOf(lastRoute) ? -1 : 1); view.classList.remove('nav'); void view.offsetWidth; view.classList.add('nav'); }
      lastRoute = r;
    } else if (!navFresh()) view.classList.remove('nav');
  }
  const TABS = ['today', 'path', 'practice', 'play', 'news'];
  let lastRoute = null, navAt = 0;
  const navFresh = () => Date.now() - navAt < 600;

  /* ---------- sự kiện ---------- */
  $('#view').addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return; const d = b.dataset;
    switch (d.act) {
      case 'lesson': openLesson(d.id); break;
      case 'next': { const nx = nextLesson(); if (nx) openLesson(nx.id); else location.hash = 'path'; break; }
      case 'daily': openPuzzle(dailyPuzzle(), true); break;
      case 'puzzle': openPuzzle(T.puzzles.find(p => p.id === d.id)); break;
      case 'random': openPuzzle(randomPuzzle()); break;
      case 'classic': openClassic(d.id); break;
      case 'practice': location.hash = 'practice'; break;
      case 'go': location.hash = d.to; break;
      case 'filter': ui.filter = d.f; render(); break;
      case 'settings': openSettings(); break;
      case 'feed-retry': case 'feed-reload': loadFeed(true); break;
      case 'article': openArticle(+d.i); break;
      case 'video': openVideo(+d.i); break;
      case 'share': share(); break;
      case 'level': ui.level = +d.l; render(); break;
      case 'color': ui.color = d.c; render(); break;
      case 'play-cpu': startGame({ mode: 'cpu', level: ui.level, my: ui.color }); break;
      case 'play-ai': startGame({ mode: 'ai', my: 'w' }); break;
      case 'play-local': startGame({ mode: 'local' }); break;
      case 'room-new': goOnline(newCode(), 'w'); break;
      case 'room-join': goOnline($('#room-code').value, 'b'); break;
    }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'remind-on') state.remind.on = t.checked;
    else if (t.id === 'remind-time' && /^\d\d:\d\d$/.test(t.value)) state.remind.time = t.value;
    else if (t.id === 'sound-on') { state.sound = t.checked; if (t.checked) sfx('good'); }
    else if (t.id === 'unlock-all') state.unlockAll = t.checked;
    else return;
    save(); if (!OV) setTimeout(render, 0);
  });
  $('#player').addEventListener('click', e => {
    const b = e.target.closest('[data-sq],[data-act],[data-opt],[data-promo],[data-ply]'); if (!b || b.disabled) return; const d = b.dataset;
    if (d.act === 'close') { closeOverlay(); return; }
    if (d.act === 'share') { share(); return; }
    if (OV === 'learn') learnClick(d); else if (OV === 'replay') replayClick(d); else if (OV === 'game') gameClick(d); else if (OV === 'sum') sumClick(d);
    else if (OV === 'video' && d.act === 'classic') openClassic(d.id);
  });
  document.addEventListener('keydown', e => {
    if (!OV) return;
    if (e.key === 'Escape') closeOverlay();
    else if (OV === 'replay' && e.key === 'ArrowRight') replayGo(R.i + 1);
    else if (OV === 'replay' && e.key === 'ArrowLeft') replayGo(R.i - 1, true);
  });
  window.addEventListener('popstate', () => { if (OV) closeOverlay(true); });
  window.addEventListener('hashchange', () => { if (!OV) { render(); window.scrollTo(0, 0); } });
  setInterval(() => { if (!OV && route() === 'today') render(); }, 30000);

  /* ---------- khởi động ---------- */
  function start(hot) {
    const had = load();
    if (!had && hot && hot.state && typeof hot.state.xp === 'number') state = Object.assign(blank(), hot.state);
    render(); loadFeed(); pullNative();
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { pullNative(); if (!OV) render(); } });
  const cl = window.claude;
  if (cl && typeof cl.use === 'function') {
    ['room', 'sample'].forEach(n => Promise.resolve().then(() => cl.use(n)).then(v => { CAP[n] = v || null; }, () => { CAP[n] = null; }).then(() => { if (!OV && route() === 'play') render(); }));
  } else { CAP.room = null; CAP.sample = null; }
  // Bản web độc lập (GitHub Pages): đăng ký service worker để cài được và chạy offline. Trong Claude và trong app Android thì bỏ qua.
  if (!cl && !window.Capacitor && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
  }
  try { if (cl && cl.hot && cl.hot.snapshot) cl.hot.snapshot(() => ({ state })); } catch (e) { /* không có hot reload */ }
  if (cl && cl.hot && cl.hot.ready) cl.hot.ready(start); else start((cl && cl.hot && cl.hot.data) || {});
})();
