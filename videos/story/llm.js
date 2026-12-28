/* An app with an AI model inside: its question and its answer, the text that the model reads, its tokens, and the three numbers (time, cost, quality) of its versions. First made for d72, for d70 too.
   It needs the engine, known.js, lib.js and ai.js, and nothing of this film. All of it is k.llm (here M). op = the options of part(): on, off, wait, now. (x, y) = the upper left corner if nothing else is said.

   Small tools
     M.o(on, wait, now, off)                 the options in one line
     M.each(n, f), M.both(go, go, ...)       a go for sentences 0 to n that calls f(sentence, mv); some go in one
     M.down(id, b, d, n)                     the group id stands d lower until sentence b, so that a step with one thing does not look empty
     M.levels(id, [[sentence, [dx, dy]], ...], n)      the same with more places: from this sentence on, the group stands there
     M.come(id, n, mv, b, at, [dx, dy], ms)  in EACH go: a thing comes from (dx, dy) to its place, in sentence b, at `at` ms
     M.mid, M.big, M.mono                    a text in the middle, a text from the left, a text in the code font: (x, y, words, size, weight, colour)
     M.box(x, y, w, h, svg, op, kind)        a white card with its content; kind 'ok' green, 'bad' red, 'blue', 'sand'
     M.ghost(x, y, w, h, words, op, bad)     an empty place with a broken line
   The app
     M.flow(x, y, w, f)                      one question goes in at the left, one answer comes out at the right, 74 high. f: { q: [words, op], h: [name, op], a: [[words, op, kind], ...] }
     M.say(x, y, w, rows, op, f)             a message of a chat, 32 for each row and 24. f.me: of the customer (blue). f.head: a small line above. f.marks: [[row, from letter, to letter, 'bad' | 'ok', op], ...] a frame around some words
     M.sect(x, y, w, name, rows, op, f)      one part of the text that the model reads, with its colour at the left: 30 for the name, f.p (25) for each row, and 16. f.c: colour, f.fs: size
   Tokens
     M.tokens(x, y, list, f, opOf)           text cut into its pieces, one tile for each: { s, x: [], w: [], end }. opOf(i) = the options of tile i. f: { fs, h, pad, gap, c }
     M.stream(id, x, y, cols, n, z, c, op, h)   n small squares, for many tokens. M.fill(id, mv, at, ms, h) lets the rows come one after the other (h = pitch x rows)
     M.chances(x, y, w, h, list, op)         one bar for all chances of the next piece: list = [[words, percent, colour], ...]. M.pick(id, x, y, op) = the hand above it that takes one
   The three numbers
     M.three(x, y, w, list)                  three fields, 54 high: list = [[state options, value, its options, 1 = the voice speaks about it now], ...] for time, cost, quality; before its options a field is pale
     M.table(x, y, w, op)                    the table: one row for each version, a column for each number, 180 high. It gives a T for M.row
     M.row(T, i, f)                          row i. f: { name: [words, op], t: [middle, slowest, op], c: [dollars, op], q: [right, of, op], bad: { t: op, c: op, q: op }, ok: {...} }
   The judge and the gate
     M.verdict(x, y, words, kind, op)        a stamp: 'ok' green, 'bad' red. (x, y) = its middle
     M.gate(x, y, w, h, limits, op, f)       a gate with one bar for each limit: limits = [[words, [[state, op], ...]], ...], state '' | 'ok' | 'bad' */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, M = k.llm = {}, E = 'cubic-bezier(.45,0,.2,1)', r1 = function (v) { return Math.round(v * 10) / 10; };
  M.GOOD = '#2B6B49'; M.BAD = '#8E3A26'; M.BLUE = '#2F6FD8';
  M.V = [['#3F74C4', '#E6EEFB'], ['#A8783C', '#F8EFE0'], ['#2A8280', '#E1F1F0']];      // the colours of the versions: old, new, third
  k.known.add('llm-time', 'Time', '#4A6FA5', '<g fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="1" r="6.600"/><path d="M0,1 V-2.800 M0,1 L2.700,2.600 M-2,-8 h4"/></g>');
  k.known.add('llm-right', 'Quality', '#3F8F5F', '<path d="M-6,.6 l4,4.200 l8,-9.400" fill="none" stroke="#fff" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>');
  k.known.add('llm-app', 'Chat helper', '#5A6FB0', '<g fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><path d="M-7,-6 h14 v9.500 h-8 l-4,3.600 v-3.600 h-2 z"/><path d="M-3.600,-1.300 h.01 M0,-1.300 h.01 M3.600,-1.300 h.01" stroke-width="2.600"/></g>');

  // ---- small tools
  M.o = function (on, w, now, off) { return { on: on, wait: w, now: now || [], off: off }; };
  M.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  M.both = function () { var g = {}; [].slice.call(arguments).forEach(function (a) { Object.keys(a).forEach(function (n) { var p = g[n]; g[n] = function (mv) { if (p) p(mv); a[n](mv); }; }); }); return g; };
  M.down = function (id, b, d, max) { return M.each(max, function (n, mv) { if (n === b && mv) k.fly(id, mv, [[0, [0, d], 1, E], [480, [0, 0], 1]]); else k.fly(id, false, [[0, [0, n < b ? d : 0], 1]]); }); };
  M.levels = function (id, list, max) { var at = function (n) { var d = [0, 0]; list.forEach(function (q) { if (n >= q[0]) d = q[1]; }); return d; }; return M.each(max, function (n, mv) { var a = at(n - 1), b = at(n); if (mv && n > 0 && (a[0] !== b[0] || a[1] !== b[1])) k.fly(id, mv, [[0, a, 1, E], [520, b, 1]]); else k.fly(id, false, [[0, b, 1]]); }); };
  M.come = function (id, n, mv, b, at, d, ms) { if (n < b) k.fly(id, false, [[0, d, 0]]); else if (n > b || !mv) k.fly(id, false, [[0, [0, 0], 1]]); else k.fly(id, mv, [[0, d, 0], [at, d, 0], [at + 100, d, 1, E], [at + (ms || 700), [0, 0], 1]]); };
  M.mid = function (x, y, s, z, w, c) { return text(x, y, s, { a: 'middle', s: 'font-size:' + (z || 24) + 'px;font-weight:' + (w || 650) + (c ? ';fill:' + c : '') }); };
  M.big = function (x, y, s, z, w, c) { return text(x, y, s, { s: 'font-size:' + (z || 24) + 'px;font-weight:' + (w || 650) + (c ? ';fill:' + c : '') }); };
  M.end = function (x, y, s, z, w, c) { return text(x, y, s, { a: 'end', s: 'font-size:' + (z || 24) + 'px;font-weight:' + (w || 650) + (c ? ';fill:' + c : '') }); };
  M.mono = function (x, y, s, z, w, c) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '" style="font-size:' + (z || 20) + 'px;font-weight:' + (w || 500) + ';fill:' + (c || '#1F2A44') + '">' + s + '</text>'; };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r + 6) + '"/>'; }, KIND = { ok: ['#E6F4EA', '#7FB08F'], bad: ['#FBEBE6', '#CF8F7C'], blue: ['#EEF4FE', '#8FB0E4'], sand: ['#FBF4E8', '#D8BC8C'], pale: ['#F6F8FC', '#C3CDDD'] };
  M.box = function (x, y, w, h, s, op, kind) { var c = KIND[kind]; return part(hl(x, y, w, h, 14) + '<rect class="' + (c ? 'own' : 'sheet') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"' + (c ? ' fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"' : '') + '/>' + s, KP(op)); };
  M.ghost = function (x, y, w, h, s, op, bad) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13" fill="' + (bad ? '#FDF5F2' : '#F6F8FC') + '" stroke="' + (bad ? '#B4553F' : '#9FB1CE') + '" stroke-width="2.200" stroke-dasharray="9 8"/>' + (s ? M.mid(x + w / 2, y + h / 2 + 8, s, 23, 650, bad ? M.BAD : '#5A6884') : ''), KP(op)); };

  // ---- the app
  M.flow = function (x, y, w, f) {
    var g = 40, hw = f.hw || 196, cw = (w - hw - 2 * g) / 2, hx = x + cw + g, ax = hx + hw + g, m = y + 37, s = '', fit = function (q, ic) { if (k.tw2(q, 22, 600) + 30 + (ic ? 46 : 0) > cw) throw new Error('flow too narrow: ' + q); return q; };
    if (f.q) s += M.box(x, y, cw, 74, k.known('person', x + 36, m, 40) + text(x + 66, m + 8, fit(f.q[0], 1), { s: 'font-size:22px;font-weight:600' }), f.q[1]);
    if (f.h) s += M.box(hx, y, hw, 74, k.known('llm-app', hx + 34, m, 40) + M.big(hx + 62, m + 8, f.h[0], 22), f.h[1]);
    (f.a || []).forEach(function (a) { s += M.box(ax, y, cw, 74, text(ax + 22, m + 8, fit(a[0]), { s: 'font-size:22px;font-weight:600' + (a[2] === 'bad' ? ';fill:' + M.BAD : a[2] === 'ok' ? ';fill:' + M.GOOD : '') }), a[1], a[2]); });
    if (f.h && f.q) s += t.ar('M' + (hx - g + 6) + ',' + m + ' H' + (hx - 18), [hx - 6, m], Object.assign({}, f.in || f.h[1], { now: [] }), k.NAVY, { w: 4 });
    if (f.a) s += t.ar('M' + (hx + hw + 6) + ',' + m + ' H' + (ax - 18), [ax - 6, m], Object.assign({}, f.a[0][1], { now: [], off: f.off }), k.NAVY, { w: 4 });
    return s;
  };
  M.say = function (x, y, w, rows, op, f) {
    f = f || {}; var z = f.fs || 22, p = f.p || 32, h0 = f.head ? 30 : 0, h = h0 + rows.length * p + 22, c = f.me ? ['#2E5FB4', '#2E5FB4', '#fff'] : ['#fff', '#B9C6DE', '#1F2A44'], s;
    rows.forEach(function (r) { if (k.tw2(r, z, 550) + 36 > w) throw new Error('message too narrow: ' + r + ' ' + Math.ceil(k.tw2(r, z, 550) + 36)); });
    s = part(hl(x, y, w, h, 18) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.700"/>' + (f.head ? text(x + 20, y + 32, f.head, { s: 'font-size:20px;font-weight:600;fill:' + (f.me ? '#D9E4F8' : '#5A6680') }) : '') + rows.map(function (r, i) { return text(x + 20, y + h0 + 34 + i * p, r, { s: 'font-size:' + z + 'px;font-weight:550;fill:' + c[2] }); }).join(''), KP(op));
    (f.marks || []).forEach(function (m) { var r = rows[m[0]], b = k.tw2(r.slice(0, m[2]), z, 550), a = b - k.tw2(r.slice(m[1], m[2]), z, 550), cc = m[3] === 'ok' ? '#3F8F5F' : '#B4553F'; s += part('<rect class="own" x="' + r1(x + 20 + a - 6) + '" y="' + (y + h0 + 34 + m[0] * p - z * 1.02) + '" width="' + r1(b - a + 12) + '" height="' + r1(z * 1.42) + '" rx="7" fill="' + cc + '" fill-opacity=".13" stroke="' + cc + '" stroke-width="2.800"/>', KP(Object.assign({}, m[4], { now: [] }))); });
    return s;
  };
  M.say.h = function (n, f) { return (f && f.head ? 30 : 0) + n * (f && f.p || 32) + 22; };
  M.sect = function (x, y, w, name, rows, op, f) {
    f = f || {}; var z = f.fs || 20, p = f.p || 25, h = 30 + rows.length * p + 16, c = f.c || '#4A6FA5';
    rows.forEach(function (r) { if (k.tw2(r, z, 500) + 42 > w) throw new Error('part too narrow: ' + r + ' ' + Math.ceil(k.tw2(r, z, 500) + 42)); });
    return part(hl(x, y, w, h, 10) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><rect class="own" x="' + x + '" y="' + y + '" width="9" height="' + h + '" rx="4" fill="' + c + '"/>' + M.big(x + 24, y + 28, name, 22, 700, c) + rows.map(function (r, i) { return text(x + 24, y + 54 + i * p, r, { s: 'font-size:' + z + 'px;font-weight:500' }); }).join(''), KP(op));
  };
  M.sect.h = function (n, f) { return 30 + n * (f && f.p || 25) + 16; };

  // ---- tokens
  M.tokens = function (x, y, list, f, opOf) {
    f = f || {}; var z = f.fs || 26, h = f.h || 58, pad = f.pad || 10, g = f.gap === undefined ? 6 : f.gap, s = '', X = [], W = [], c = f.c || ['#E6EEFB', '#8FB0E4'];
    list.forEach(function (q, i) { var w = Math.max(f.min || 24, k.tw2(q, z, 650) + 2 * pad); X.push(r1(x)); W.push(r1(w)); s += part(hl(x, y, w, h, 9) + '<rect class="own" x="' + r1(x) + '" y="' + y + '" width="' + r1(w) + '" height="' + h + '" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/>' + M.mid(r1(x + w / 2), y + h / 2 + z * .33, q, z, 650), KP(opOf(i))); x += w + g; });
    return { s: s, x: X, w: W, end: x - g };
  };
  M.stream = function (id, x, y, cols, n, z, c, op, hh) { var s = '', i, R = Math.ceil(n / cols), g = z * .2; for (i = 0; i < n; i++) s += '<rect x="' + r1(x + i % cols * z) + '" y="' + r1(y + Math.floor(i / cols) * z) + '" width="' + r1(z - g) + '" height="' + r1(hh || z - g) + '" rx="' + r1(z * .2) + '" fill="' + c + '"/>'; return part('<clipPath id="' + id + 'c"><rect id="' + id + '" class="own" x="' + (x - 2) + '" y="' + (y - 2) + '" width="' + (cols * z + 4) + '" height="' + ((hh || R * z) + 4) + '"/></clipPath><g class="own" clip-path="url(#' + id + 'c)">' + s + '</g>', KP(op)); };
  M.fill = function (id, mv, at, ms, w) { k.fly(id, mv, mv ? [[0, [-w, 0], 1], [at, [-w, 0], 1, 'linear'], [at + ms, [0, 0], 1]] : [[0, [0, 0], 1]]); };      // one row that grows from left to right, w = its width
  M.chances = function (x, y, w, h, list, op) { var X = x, s = ''; list.forEach(function (q, i) { var ww = w * q[1] / 100; s += part('<rect class="hl" x="' + r1(X + 1) + '" y="' + (y - 5) + '" width="' + r1(ww - 2) + '" height="' + (h + 10) + '" rx="12"/><rect class="own" x="' + r1(X + 2) + '" y="' + y + '" width="' + r1(ww - 4) + '" height="' + h + '" rx="9" fill="' + q[2] + '"/>' + (ww < 80 ? M.mid(X + ww / 2, y + h + 27, q[0], 20, 650) + M.mid(X + ww / 2, y + h / 2 + 8, q[1] + '%', 22, 650, q[3] || '#fff') : M.mid(X + ww / 2, y + h / 2 - 4, q[0], ww < 90 ? 20 : 24, 700, q[3] || '#fff') + M.mid(X + ww / 2, y + h / 2 + 24, q[1] + '%', ww < 90 ? 20 : 23, 650, q[3] || '#fff')), KP(q[4] || op)); X += ww; }); return s; };
  M.pick = function (id, x, y, op) { return part('<g id="' + id + '"><path class="own" d="M' + (x - 15) + ',' + (y - 26) + ' h30 l-15,24 z" fill="#1F3A78" stroke="#fff" stroke-width="2"/></g>', KP(Object.assign({ now: [] }, op))); };

  // ---- the three numbers
  var N3 = [['llm-time', 'Time'], ['cost', 'Cost'], ['llm-right', 'Quality']];
  M.three = function (x, y, w, list) {
    var g = 16, cw = (w - 2 * g) / 3, s = '';
    list.forEach(function (q, i) { var cx = x + i * (cw + g), a = q[0], pale = a && a.on === 0 && !a.wait;
      if (!pale) s += part('<rect class="own" x="' + r1(cx + 1) + '" y="' + (y + 1) + '" width="' + r1(cw - 2) + '" height="52" rx="13" fill="#F6F8FC" stroke="#B4C2DA" stroke-width="2" stroke-dasharray="8 7"/>' + M.mid(cx + cw / 2, y + 35, '?', 24, 700, '#8794AE'), KP(M.o(0, 0, [], a ? (a.wait ? a.on + a.wait : a.on) : undefined)));
      if (a) s += part(hl(cx, y, cw, 54, 13) + '<rect class="own" x="' + r1(cx) + '" y="' + y + '" width="' + r1(cw) + '" height="54" rx="13" fill="' + (q[3] ? '#E3ECFB' : '#fff') + '" stroke="' + (q[3] ? '#2F6FD8' : '#B9C6DE') + '" stroke-width="' + (q[3] ? 2.8 : 1.7) + '"/>' + k.known(N3[i][0], cx + 34, y + 27, 34) + M.big(cx + 62, y + 35, N3[i][1], 24, 700), KP(a));
      if (q[1]) s += part(M.end(cx + cw - 18, y + 35, q[1], 22, 600), KP(Object.assign({ now: [] }, q[2]))); });
    return s;
  };
  M.table = function (x, y, w, op) {
    var c = [0, .215, .50, .69, 1].map(function (q) { return r1(x + w * q); }), T = { x: x, y: y, w: w, c: c, H: 42, R: 46 }, s, i, d = '';
    for (i = 1; i < 4; i++) d += '<path d="M' + c[i] + ',' + (y + 8) + ' V' + (y + 172) + '" stroke="#DDE4F0" stroke-width="1.600"/>'; for (i = 0; i < 3; i++) d += '<path d="M' + (x + 10) + ',' + (y + 42 + i * 46) + ' H' + (x + w - 10) + '" stroke="' + (i ? '#E3E7EF' : '#A9B9D6') + '" stroke-width="1.600"/>';
    s = part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="180" rx="14"/><g class="own">' + d + '</g>' + M.big(x + 20, y + 30, 'Version', 22, 700) + N3.map(function (q, j) { return k.known(q[0], c[j + 1] + 30, y + 21, 28) + M.big(c[j + 1] + 54, y + 29, q[1], 22, 700); }).join(''), KP(Object.assign({ now: [] }, op))); T.s = s; return T;
  };
  // the part of right answers: up to 20 of them as single bars, more as one bar
  M.share = function (x, y, w, h, right, of, list) { var s = '', i, p = w / of; if (of > 20) return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="#DDA896"/><rect x="' + x + '" y="' + y + '" width="' + r1(w * right / of) + '" height="' + h + '" rx="5" fill="#5FA37C"/></g>'; for (i = 0; i < of; i++) s += '<rect x="' + r1(x + i * p) + '" y="' + y + '" width="' + r1(p - 2) + '" height="' + h + '" rx="2" fill="' + ((list ? list.indexOf(i + 1) < 0 : i < right) ? '#5FA37C' : '#C46F57') + '"/>'; return '<g class="own">' + s + '</g>'; };
  M.row = function (T, i, f) {
    var y = T.y + T.H + i * T.R, b = y + 31, c = T.c, V = M.V[i], s = '', cell = function (j) { return '<rect class="hl" x="' + (c[j] + 4) + '" y="' + (y + 3) + '" width="' + r1(c[j + 1] - c[j] - 8) + '" height="40" rx="9"/>'; };
    if (f.name) s += part(cell(0) + '<rect class="own" x="' + (T.x + 18) + '" y="' + (y + 13) + '" width="20" height="20" rx="6" fill="' + V[0] + '"/>' + M.big(T.x + 48, b, f.name[0], 22, 650), KP(f.name[1]));
    if (f.t) s += part(cell(1) + M.big(c[1] + 22, b, f.t[0], 24, 700) + M.big(c[1] + 98, b, 'slowest ' + f.t[1], 22, 560), KP(f.t[2]));
    if (f.c) s += part(cell(2) + M.big(c[2] + 22, b, f.c[0], 24, 700), KP(f.c[1]));
    if (f.q) s += part(cell(3) + M.big(c[3] + 22, b, Math.round(100 * f.q[0] / f.q[1]) + '%', 24, 700) + M.share(c[3] + 86, y + 12, 150, 22, f.q[0], f.q[1], f.q[3]) + M.end(T.x + T.w - 14, b, f.q[0] + ' of ' + f.q[1], 20, 560), KP(f.q[2]));
    [['bad', '#B4553F'], ['ok', '#3F8F5F']].forEach(function (z) { ['t', 'c', 'q'].forEach(function (n, j) { if (f[z[0]] && f[z[0]][n]) s += part('<rect class="own" x="' + (c[j + 1] + 5) + '" y="' + (y + 4) + '" width="' + r1(c[j + 2] - c[j + 1] - 10) + '" height="38" rx="9" fill="' + z[1] + '" fill-opacity=".10" stroke="' + z[1] + '" stroke-width="2.600"/>', KP(Object.assign({}, f[z[0]][n], { now: [] }))); }); });
    return s;
  };

  // ---- the judge and the gate
  M.verdict = function (x, y, s, kind, op) { var ok = kind === 'ok', w = k.tw2(s, 23, 700) + 62; return part('<rect class="own" x="' + r1(x - w / 2) + '" y="' + (y - 22) + '" width="' + r1(w) + '" height="44" rx="22" fill="' + (ok ? '#E3F1E8' : '#F8E5DF') + '" stroke="' + (ok ? '#3F8F5F' : '#B4553F') + '" stroke-width="2.600"/>' + (ok ? k.tick(x - w / 2 + 25, y) : k.xmark(x - w / 2 + 25, y)) + M.big(x - w / 2 + 44, y + 8, s, 23, 700, ok ? M.GOOD : M.BAD), KP(Object.assign({ now: [] }, op))); };
  M.gate = function (x, y, w, h, limits, op, f) {
    f = f || {}; var n = limits.length, bh = (h - 52) / n, s = part(hl(x, y, w, h, 14) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#F2F5FB" stroke="#8DA3C4" stroke-width="1.800"/><rect x="' + x + '" y="' + y + '" width="15" height="' + h + '" rx="7" fill="#6E86AB"/><rect x="' + (x + w - 15) + '" y="' + y + '" width="15" height="' + h + '" rx="7" fill="#6E86AB"/></g>' + M.mid(x + w / 2, y + 32, f.name || 'Gate', 24, 700), KP(op));
    limits.forEach(function (l, i) { l[1].forEach(function (q) { var yy = y + 44 + i * bh, c = q[0] === 'ok' ? ['#E3F1E8', '#3F8F5F', M.GOOD] : q[0] === 'bad' ? ['#F8E5DF', '#B4553F', M.BAD] : ['#fff', '#8DA3C4', '#1F2A44']; s += part('<rect class="hl" x="' + (x + 10) + '" y="' + (yy - 3) + '" width="' + (w - 20) + '" height="' + r1(bh - 2) + '" rx="10"/><rect class="own" x="' + (x + 9) + '" y="' + yy + '" width="' + (w - 18) + '" height="' + r1(bh - 8) + '" rx="8" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.200"/>' + M.mid(x + w / 2 - (q[0] ? 12 : 0), yy + bh / 2 + 4, l[0], 22, 650, c[2]) + (q[0] === 'ok' ? k.tick(x + w - 32, yy + bh / 2 - 4) : q[0] === 'bad' ? k.xmark(x + w - 32, yy + bh / 2 - 4) : ''), KP(q[1])); }); });
    return s;
  };
})();
