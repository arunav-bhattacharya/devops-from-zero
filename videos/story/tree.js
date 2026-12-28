/* Two helpers for films about files and the shell (d03, and then d04 to d07). They need lib.js and camera.js, and nothing else of this film.

   1. THE TREE OF FOLDERS
     T = k.tree(list, f)            draws folders and files at their places, with a line from each folder to the folder above it
     T.way(path, o, c)              a thick line from the top folder down to `path`: the full path
     T.link(from, to, o, c)         a thick line from one folder down to another one: a short path
     k.pin(id, name, o)             the mark "you are here" (the working directory)
     k.pinTo(id, mv, T, keys)       moves the mark from folder to folder
     k.path(id, x, y, names, o)     a path that grows, name by name
   2. A LINE THAT THE SHELL CUTS
     C = k.cut(id, x, y, pieces, f) a command, large. It stands there as one line; at a word it falls apart at its spaces; at another word the piece with the star becomes the names
     k.cutGo(id, n, mv)             call it in EACH go[n], or the pieces stand at the wrong place
     k.cutName(id, i, text, o, c)   a bracket and a word below piece i, for example "command"
     k.cutGap(id, i, o, text)       a red mark on the space after piece i, while the line is still one line
     k.cutX(id, i)                  the place of a piece after the cut: { x, w, cx }. i = 'n0', 'n1' ... for a name of the star
   o = the options of part(): on, off, wait, now. mv = the second value that the engine gives to go[n]. */
(function () {
  var k = KIT, t = k.work, part = k.part, KP = t.KP, L = k.when, E = 'cubic-bezier(.45,0,.2,1)', BLUE = '#2F6FD8', BAD = '#B4553F', GOOD = '#3F8F5F', DARK = '#2B313D';
  var LOOK = { '': ['#8DB6F0', '#5C8FDD', '#3F6FBE'], bad: ['#E7A897', '#C9705A', '#A34C36'], good: ['#A3D3B4', '#5FA97C', '#3F8F5F'], pale: ['#E3E9F2', '#CBD5E4', '#A9B5CD'] };

  // ---- 1. the tree
  // the sign of a folder or a file, z wide, (x, y) = its middle. state: '' | 'bad' | 'good' | 'pale'
  k.folderSign = function (x, y, z, state) { var c = LOOK[state || ''], q = z / 60; return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + q + ')"><path d="M-30,-14 V-17 a6,6 0 0 1 6,-6 H-9 q3,0 5,2.500 l3,3.500 H24 a6,6 0 0 1 6,6 V0 H-30 Z" fill="' + c[1] + '"/><rect x="-30" y="-12" width="60" height="35" rx="6" fill="' + k.grad([c[0], c[1]]) + '" stroke="' + c[2] + '" stroke-width="1.3"/><path d="M-25,-9.500 H25" stroke="#fff" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/></g>'; };
  k.fileSign = function (x, y, z, state) { var c = LOOK[state || ''], q = z / 60; return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + q + ')"><path d="M-17,-25 H7 L18,-14 V20 a4,4 0 0 1 -4,4 H-17 a4,4 0 0 1 -4,-4 V-21 a4,4 0 0 1 4,-4 Z" fill="' + (state === 'bad' ? '#FBEAE4' : state === 'good' ? '#E9F6EE' : '#fff') + '" stroke="' + c[2] + '" stroke-width="2"/><path d="M7,-25 V-14 H18" fill="none" stroke="' + c[2] + '" stroke-width="2" stroke-linejoin="round"/><path d="M-12,-4 H9 M-12,4 H9 M-12,12 H2" stroke="' + c[1] + '" stroke-width="2.600" stroke-linecap="round"/></g>'; };
  // list = [[path, x, y, o, more], ...]: (x, y) = the middle of the sign, the name stands below it. A folder above comes first in the list, and a path whose folder above is not in the list gets no line.
  //   more.file: 1 = a file; more.state: 'bad', 'good', 'pale'; more.name: another name; more.id: for a movement; more.line: 0 = no line, or the options of the line
  // f.z: the width of a sign (56); f.fs: the size of a name (22)
  //   T = k.tree([['/', 640, 130, { on: 0 }], ['/srv', 640, 240, { on: 1, wait: '@srv', now: ['1@srv'] }], ['/srv/app.log', 640, 350, { on: 2 }, { file: 1 }]]);  s += T.s;
  k.tree = function (list, f) {
    f = f || {}; var z = f.z || 56, fs = f.fs || 22, P = {}, lines = '', nodes = '';
    var up = function (p) { if (p === '/') return null; var a = p.slice(0, p.lastIndexOf('/')); return P[a || '/'] || null; };
    var way = function (a, b) { var y0 = a.bottom, y1 = b.top, m = y1 - (y1 - y0) * .5, r = Math.min(10, Math.abs(b.x - a.x) / 2, (y1 - y0) / 2), d = b.x > a.x ? 1 : -1; return Math.abs(b.x - a.x) < 1 ? 'M' + a.x + ',' + y0 + ' V' + y1 : 'M' + a.x + ',' + y0 + ' V' + (m - r) + ' q0,' + r + ' ' + d * r + ',' + r + ' H' + (b.x - d * r) + ' q' + d * r + ',0 ' + d * r + ',' + r + ' V' + y1; };
    list.forEach(function (q) {
      var p = q[0], x = q[1], y = q[2], o = q[3] || {}, m = q[4] || {}, name = m.name || (p === '/' ? '/' : p.slice(p.lastIndexOf('/') + 1)), w = Math.max(z, name.length * fs * .6), h = z * .42, a = up(p), here = { x: x, y: y, w: w, top: y - h - 5, bottom: y + h + fs + 9, name: name, up: a }; if (!P[p]) P[p] = here;
      if (a && m.line !== 0) lines += part('<path class="own" d="' + way(a, here) + '" fill="none" stroke="#B3C0D6" stroke-width="2.600" stroke-linecap="round"/>', KP(Object.assign({}, m.line || o, { now: [] })));
      nodes += part('<g' + (m.id ? ' id="' + m.id + '"' : '') + '><rect class="hl' + (m.state === 'bad' ? ' hbad' : '') + '" x="' + (x - w / 2 - 10) + '" y="' + (y - h - 8) + '" width="' + (w + 20) + '" height="' + (2 * h + fs + 22) + '" rx="13"/>' + (m.file ? k.fileSign : k.folderSign)(x, y, z, m.state) + '<text class="mono" x="' + x + '" y="' + (y + h + fs * .95) + '" text-anchor="middle" style="font-size:' + fs + 'px;font-weight:650' + (m.state === 'pale' ? ';fill:#6B7893' : m.state === 'bad' ? ';fill:#8E3A26' : '') + '">' + name + '</text></g>', KP(o));
    });
    var thick = function (d, o, c) { return part('<path class="own" d="' + d + '" fill="none" stroke="' + (c || BLUE) + '" stroke-width="6" stroke-linecap="round"/>', KP(Object.assign({ now: [] }, o))); };
    return { s: lines + nodes, lines: lines, nodes: nodes, at: P,      // for a thick line behind the signs: T.lines + T.way(...) + T.nodes
      way: function (p, o, c) { var q = P[p], d = ''; while (q && q.up) { d = way(q.up, q) + ' ' + d; q = q.up; } return thick(d, o, c); },
      link: function (a, b, o, c) { return thick(way(P[a], P[b]), o, c); } };
  };
  // the mark "you are here": a blue label with a tail. It stands on the sign of a folder. Move it with k.pinTo('p11', mv, T, [[0, '/srv/bookshop'], [ms, '/srv/bookshop/logs']]): it is at the first folder, and at ms it goes to the next one (700 ms)
  k.pin = function (id, name, o) { var w = k.tw2(name, 22, 650) + 28; return part('<g id="' + id + '" class="own"><path d="M' + -w / 2 + ',-46 a9,9 0 0 1 9,-9 H' + (w / 2 - 9) + ' a9,9 0 0 1 9,9 V-28 a9,9 0 0 1 -9,9 H9 L0,-7 L-9,-19 H' + (-w / 2 + 9) + ' a9,9 0 0 1 -9,-9 Z" fill="#1F5FC9" stroke="#fff" stroke-width="2.400"/><text x="0" y="-29.500" text-anchor="middle" style="font-size:22px;font-weight:650;fill:#fff">' + name + '</text></g>', KP(Object.assign({ now: [] }, o))); };
  k.pinTo = function (id, mv, T, keys) { var A = function (p) { return [T.at[p].x, T.at[p].y]; }, K = [[0, A(keys[0][1]), 1]], i; if (!mv || keys.length < 2) { k.fly(id, false, [[0, A(keys[keys.length - 1][1]), 1]]); return; } for (i = 1; i < keys.length; i++) K.push([keys[i][0], A(keys[i - 1][1]), 1, E], [keys[i][0] + 700, A(keys[i][1]), 1]); k.fly(id, mv, K); };
  // a path that grows: k.path(96, 140, [['/', { on: 2 }], ['srv', { on: 3, wait: '@srv' }], ['/bookshop', {...}]], { z: 30 }). Each text comes at its own word and stands where the text before it ends. (x, y) = the left end of the base line
  k.path = function (x, y, list, f) { var z = f && f.z || 30; return list.map(function (q) { var s = part('<text class="mono own" x="' + x + '" y="' + y + '" style="font-size:' + z + 'px;font-weight:650;fill:' + (q[2] || '#1F4FA8') + '">' + q[0] + '</text>', KP(q[1])); x += q[0].length * z * .6; return s; }).join(''); };

  // ---- 2. the line that the shell cuts
  var CU = {};
  // pieces = the words of the line: ['rm', '-rf', 'logs/old', '*']. (x, y) = the left edge and the middle of the line
  // f.on, f.off, f.wait: when the line comes and goes        f.z: the size of a letter (28)     f.gap: the room between two pieces after the cut (14)     f.edge: the room beside the letters (15)
  // f.cut:  [sentence, '@word']   it falls apart. Without it, the pieces stand apart from the start; f.whole: 1 = it stays one line
  // f.star: { i: 3, at: [sentence, '@word'], names: ['app', 'config'], c: colour of the names, step: ms between two names (260), from: [[x, y], ...] }: piece i goes, and the names come out of it, in its place. from = the middle of the folder that a name flies in from
  // f.c:    { 0: colour, ... }    the colour of a piece after the cut. f.now: { 0: ['2@first'] }: when a piece lights up; f.nnow: the same for the names
  //   C = k.cut('c14', 96, 170, ['rm', '-rf', 'logs/old', '*'], { on: 0, cut: [2, '@cuts'], star: { i: 3, at: [4, '@fits'], names: ['app', 'config'] } });  s += C.s;     in each go: k.cutGo('c14', n, mv)
  k.cut = function (id, x, y, pieces, f) {
    f = f || {}; var z = f.z || 28, u = z * .6, pad = f.edge || 15, gap = f.gap === undefined ? 14 : f.gap, h = z * 1.95, ch = 0, ax = x, A = [], O = { on: f.on || 0, off: f.off, wait: f.wait }, s = '';
    var block = function (w, txt, c, xx) { return '<rect x="' + xx + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="11" fill="' + (c ? k.twoTone(c) : DARK) + '"/><text class="mono" xml:space="preserve" x="' + (xx + pad) + '" y="' + (y + z * .35) + '" style="font-size:' + z + 'px;fill:#fff">' + txt + '</text>'; };
    pieces.forEach(function (p, i) { var w = p.length * u + 2 * pad; A.push({ x: ax, w: w, dx: x + ch * u - ax, gx: x + pad + (ch + p.length) * u }); ax += w + gap; ch += p.length + 1; });
    var all = (ch - 1) * u + 2 * pad, end = ax - gap, st = f.star, N = [], nx;
    var frame = function (xx, w) { return '<rect class="hl" x="' + (xx - 6) + '" y="' + (y - h / 2 - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="16"/>'; };
    s += part('<g id="' + id + 'b"><rect class="own" x="' + x + '" y="' + (y - h / 2) + '" width="' + all + '" height="' + h + '" rx="11" fill="' + DARK + '"/></g>', KP(O));
    pieces.forEach(function (p, i) { var c = f.c && f.c[i]; s += part('<g id="' + id + i + '">' + frame(A[i].x, A[i].w) + '<g class="own">' + block(A[i].w, p, 0, A[i].x) + '</g>' + (c ? '<g class="own" id="' + id + i + 'c">' + block(A[i].w, p, c, A[i].x) + '</g>' : '') + '</g>', KP(Object.assign({}, O, { now: f.now && f.now[i] || [] }))); });
    if (st) { nx = A[st.i].x; st.names.forEach(function (p, j) { var w = p.length * u + 2 * pad, c = st.c && st.c.map ? st.c[j] : st.c; N.push({ x: nx, w: w, dx: (st.from ? st.from[j][0] : A[st.i].x + A[st.i].w / 2) - nx - w / 2, dy: st.from ? st.from[j][1] - y : 0 }); s += part('<g id="' + id + 'n' + j + '">' + frame(nx, w) + '<g class="own">' + block(w, p, c || BLUE, nx) + '</g></g>', KP(Object.assign({}, O, { now: f.nnow && f.nnow[j] || [] }))); nx += w + gap; }); }
    CU[id] = { f: f, A: A, N: N, y: y, h: h, c: f.c || {}, wide: st ? nx - gap - A[st.i].x - A[st.i].w : 0 };
    return { s: s, A: A, N: N, end: end, endStar: st ? end + CU[id].wide : end, whole: all };
  };
  k.cutGo = function (id, n, mv) {
    var q = CU[id], f = q.f, st = f.star, state = function (at) { return !at ? 2 : n > at[0] || n === at[0] && !mv ? 2 : n === at[0] ? 1 : 0; }, a = f.whole ? 0 : state(f.cut), b = st ? state(st.at) : 0, ta = a === 1 ? L(f.cut[0], f.cut[1], 0) : 0, tb = b === 1 ? L(st.at[0], st.at[1], 0) : 0;
    var show = function (i, s, at) { if (s === 1) k.fade(i, mv, at, 1, 260); else k.see(i, s === 2); };
    if (a === 1) k.fade(id + 'b', mv, ta, 0, 160); else k.see(id + 'b', a === 0);
    q.A.forEach(function (p, i) {
      var late = st && i > st.i ? q.wide : 0, star = st && i === st.i, K;
      if (q.c[i]) show(id + i + 'c', a, ta + 420);
      if (a === 1) K = [[0, [p.dx, 0], 1], [ta, [p.dx, 0], 1, E], [ta + 640, [0, 0], 1]]; else if (b === 1) K = [[0, [0, 0], 1], [tb, [0, 0], 1, E], [tb + 600, [late, 0], star ? 0 : 1]]; else { k.fly(id + i, false, [[0, [a ? (b === 2 ? late : 0) : p.dx, 0], star && b === 2 ? 0 : 1]]); return; }
      if (a === 1 && b === 1) { tb = Math.max(tb, ta + 700); K.push([tb, [0, 0], 1, E], [tb + 600, [late, 0], star ? 0 : 1]); }
      k.fly(id + i, mv, K);
    });
    q.N.forEach(function (p, j) { var u = tb + 60 + j * (st.step || 260), i = id + 'n' + j; if (b === 1) k.fly(i, mv, p.dy ? [[0, [p.dx, p.dy], 0], [u, [p.dx, p.dy], 0], [u + 160, [p.dx, p.dy], 1, E], [u + 860, [0, 0], 1]] : [[0, [p.dx, 0], 0], [u, [p.dx, 0], 0, E], [u + 420, [0, 0], 1]]); else k.fly(i, false, [[0, [b === 2 ? 0 : p.dx, 0], b === 2 ? 1 : 0]]); });
  };
  k.cutX = function (id, i) { var q = CU[id], p = String(i)[0] === 'n' ? q.N[+String(i).slice(1)] : q.A[i]; return { x: p.x, w: p.w, cx: p.x + p.w / 2, y: q.y, h: q.h }; };
  // i can be one piece, or [first, last]: one bracket below some pieces
  k.cutName = function (id, i, s, o, c) { var a = k.cutX(id, i.map ? i[0] : i), b = k.cutX(id, i.map ? i[1] : i), x = a.x + 4, z = b.x + b.w - 4, m = (x + z) / 2, y = a.y + a.h / 2 + 9; c = c || BLUE; return part('<path class="own" d="M' + x + ',' + y + ' v5 q0,7 7,7 H' + (m - 8) + ' q8,0 8,8 q0,-8 8,-8 H' + (z - 7) + ' q7,0 7,-7 v-5" fill="none" stroke="' + c + '" stroke-width="2.400" stroke-linecap="round"/>' + k.text(m, y + 45, s, { a: 'middle', s: 'font-weight:650;fill:' + c }), KP(Object.assign({ now: [] }, o))); };
  k.cutGap = function (id, i, o, s) { var q = CU[id], u = (q.f.z || 28) * .6, x = q.A[i].gx, y = q.y; return part('<g class="own"><rect x="' + (x + 1) + '" y="' + (y - q.h / 2 + 6) + '" width="' + (u - 2) + '" height="' + (q.h - 12) + '" rx="4" fill="#E0573C"/><path d="M' + (x + u / 2) + ',' + (y + q.h / 2 + 4) + ' l8,13 h-16 z" fill="' + BAD + '"/></g>' + (s ? k.text(x + u / 2, y + q.h / 2 + 42, s, { a: 'middle', s: 'font-weight:650;fill:#8E3A26' }) : ''), KP(Object.assign({ now: [] }, o))); };
})();
