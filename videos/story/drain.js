/* The machines of a cluster with their places, first made for d78 (update a cluster in use), for d82 too (a cluster that gets more machines and gives them back). It is a shared file: each film has it.
   It needs known.js, lib.js, camera.js and service.js (k.tx, k.mo, k.svTurn). Nothing in it knows the story: names, numbers and states come from the scene.

   A COPY OF AN APP (a Pod with its container)
     N.copy(id, x, y, w, h, { name: 'gq784', app: 'orders', icon, c })        svg, put it into part(...). w 100 or more, h 98 or more. The icon needs w 140
     N.copyTo(id, mv, start, [[ms, 'R'], ...])      its state:   .  not there    S  starts (pale, a bar fills until the next change)    R  ready    E  ends (dark)    X  lost at once (red)
         A copy never travels: it comes at its place from above, and it goes dark at its place. A new copy is a new one, with a new name

   THE BIG PICTURE     s += part(N.fleet('f7', {...}), { on: 1, cls: 'keep' })
     N.fleet(id, { x, y, w, h, names: ['worker', ...], ver: ['1.36', ...], cp: { ver: '1.37' } or 0, app, icon, c,      c: the colour of the container
                   copies: [[machine, place, 'name', { app, icon, c, tag }], ...], per: places on one machine (2), help: [['network', 'kindnet'], ...] or 0, asks: how many questions fit into the control plane (0, 1, 2), askW, noC: colour of a "no" })
     N.G[id]        after it:  node[n], place(n, i), help(n, j) = [x, y, w, h];  gate(n) = [x, y] above machine n;  cp = [x, y, w, h];  sched = the middle of the scheduler;  door = the middle of the control plane
     N.to(id, mv, start, [[ms, state], ...])        the state of all in one text:  copies|ropes|machines    for example 'RR..|010|111'
         copies: one letter for each entry of `copies`, as above.   ropes: 1 = a rope stands before this machine (cordon).   machines: 1 there, 0 not there, D no power (red), P pale ("what if", or not yet there)
         A part that you leave out: no rope, all machines there
     N.helpTo(id, mv, start, [[ms, '11 01 11'], ...])     the helpers of each machine (DaemonSet), one digit for each
     N.ask(id, i, 'May x leave?') is made by asks: give the texts with N.askTo(id, i, mv, start, [[ms, 'q0'], [ms, 'y0'], ...])      '.', q = asked, y = yes, n = no; the digit = the number of the text in askT
     N.view(id, mv, start, [[ms, 'n1'], [ms, '']])  the camera: 'n1' = near to machine 1, 'h1' = nearer, to its lower part with the helpers, 'cp', '' = all
     N.look(id, n, o)                                a blue frame around machine n ('cp' = the control plane, [n, i] = one place). Only when the camera shows all

   THE BUDGET (ready - must stay = may leave)
     N.budget(id, x, y, { z, col, w, words, max })   svg: a row (622 x 136, times z), or col: 1 = one below the other, as on paper (w x 196)
     N.budgetTo(id, mv, '2-1', [[ms, '1-1'], ...])   the third number is calculated

   THE GUESTS
     N.guests(id, x, y, { n, cols, z, lost: [15, 16] })     svg: small people in rows, one for each second; the lost ones are red.    N.points(id, x, y, '...XX..', cols, lh)  the same as signs in a terminal, 12 units each
     N.runTo(id, mv, start, [[ms, how many stand there, how long], ...])       for both

   THINGS ON THE WAY
     N.trip(id, mv, 0, [[ms, [[x, y], [x, y], ...], how long, stay], ...])     moves a group from point to point; it is there only on the way (stay: 1 = it stays at the end).   N.mail(id, c) a letter,  N.ghost(id, w, h, text) a pale copy that looks for a place

   THE TIMES
     go = N.tell(number of sentences, [[function (mv, start, keys), start, { 3: [['@word', 200, value, ...], ...], 5: [...] }], ...])
         one line for each thing that moves: its first value, and in which sentence, at which word (+ ms) it changes to which value. The value before each sentence is found by itself */
(function () {
  var k = KIT, N = k.nodes = { G: {} }, INK = '#1F2A44', POD = '#326CE5', OKC = '#3F8F5F', BADC = '#B4553F', MUT = '#5B6B85', E = 'cubic-bezier(.45,0,.2,1)', O = [0, 0];
  var tx = function (x, y, s, z, a, w, c) { return k.tx(x, y, s, z, a, w, c); }, R = function (x, y, w, h, r, f, s, sw, m) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 1.6) + '"' : '') + (m || '') + '/>'; };
  var tick = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="' + OKC + '"/><path d="M' + (x - 4.6) + ',' + (y + .4) + ' l3.400,3.500 l6,-7" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var cross = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="' + BADC + '"/><path d="M' + (x - 3.6) + ',' + (y - 3.6) + ' l7.200,7.200 m0,-7.200 l-7.200,7.200" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>'; };

  // ---- the times
  N.tell = function (beats, actors) {
    var go = {}, i; for (i = 0; i <= beats; i++) (function (n) { go[n] = function (mv) { actors.forEach(function (a) {
      var st = a[1], m, K = a[2] || {}; for (m = 0; m < n; m++) if (K[m] && K[m].length) st = K[m][K[m].length - 1][2];
      var last = 0, keys = (K[n] || []).map(function (q) { var at = Math.max(last + 20, (typeof q[0] === 'string' ? k.when(n, q[0], 0) : q[0]) + (q[1] || 0), 20); last = at; return [at].concat(q.slice(2)); }); a[0](keys.length ? mv : false, st, keys); }); }; })(i); return go;
  };

  // ---- a copy
  var CP = {}, ST = { S: ['#F6F8FC', '#8DA3C4', 'Starts'], R: ['#EEF4FF', POD, 'Ready'], E: ['#E3E6EC', '#8E97A8', 'Ends'], X: ['#F7E7E2', BADC, 'Lost'] };
  N.copy = function (id, x, y, w, h, o) {
    o = o || {}; var app = o.app || 'app', ic = o.icon && w >= 140 ? 30 : 0, aw = k.tw2(app, 20, 650), pw = Math.min(w - 26, aw + ic + 18), ch = h - 31 - 29, c = o.c || '#6F93B8', cy = 31 + ch / 2, ph = Math.min(36, ch - 8), px = (w - pw) / 2; CP[id] = { bar: w >= 140 };
    return '<g id="' + id + '"><g transform="translate(' + x + ' ' + y + ')"><g class="own">' + Object.keys(ST).map(function (q) { var L = ST[q], off = q === 'E' || q === 'X', s = '<g id="' + id + '-' + q + '" opacity="' + (q === 'R' ? 1 : 0) + '">' + R(1.1, 1.1, w - 2.2, h - 2.2, 13, L[0], L[1], 2.2, q === 'S' ? ' stroke-dasharray="7 5"' : '');
      s += k.crate(10, 31, w - 20, ch, '', { c: q === 'S' ? '#B9C8DA' : q === 'E' ? '#7E8596' : q === 'X' ? '#A9705F' : c }) + R(px, cy - ph / 2, pw, ph, 7, '#fff') + (ic ? k.known(o.icon, px + 20, cy, 25, off ? { state: 'off' } : q === 'S' ? { c: '#9AA9BF' } : 0) : '') + tx(px + ic + 9, cy + 7, app, 20, 'start', 650, off || q === 'S' ? MUT : INK);
      var tw = k.tw2(L[2], 20, 650), full = q === 'S' && w >= 140, x0 = full ? 14 : (w - tw - 26) / 2;
      s += tx(x0, h - 9, L[2], 20, 'start', 650, q === 'X' ? '#8E3A26' : q === 'R' ? INK : MUT) + (q === 'R' ? tick(x0 + tw + 16, h - 16) : q === 'X' ? cross(x0 + tw + 16, h - 16) : '');
      if (full) { var bx = x0 + tw + 10, bw = w - bx - 14; CP[id].w = bw; s += '<defs><clipPath id="' + id + 'bc">' + R(bx, h - 21, bw, 11, 5.5, '#fff') + '</clipPath></defs>' + R(bx, h - 21, bw, 11, 5.5, '#DDE5F1') + '<g clip-path="url(#' + id + 'bc)">' + '<rect id="' + id + 'b" x="' + bx + '" y="' + (h - 21) + '" width="' + bw + '" height="11" fill="#6C9BE4"/></g>'; }
      return s + '</g>'; }).join('') + k.known('pod', 20, 17, 23) + tx(37, 24, o.name || 'copy', 20, 'start', 650) + (o.tag ? '<g>' + tx(w - 10, 24, o.tag, 20, 'end', 600, MUT) + '</g>' : '') + '</g></g></g>';
  };
  N.copyTo = function (id, mv, start, keys) {
    keys = keys || []; var last = start, K = [[0, O, start === '.' ? 0 : 1]], IN = [], T = 0, first = start === '.' ? 0 : start, q0 = CP[id], end = keys.length ? keys[keys.length - 1][1] : start, bar = function (a, b) { if (!q0.bar) return; if (a === undefined) k.fly(id + 'b', false, [[0, [-q0.w * .5, 0], 1]]); else k.fly(id + 'b', mv, [[0, [-q0.w, 0], 1], [a, [-q0.w, 0], 1], [b, O, 1]]); };
    if (!mv || !keys.length) { k.see(id, end !== '.'); k.svTurn(id + '-', ['S', 'R', 'E', 'X'], false, end === '.' ? 'R' : end); bar(); return; }
    var barred = 0;
    keys.forEach(function (w, i) { var q = w[1], a = Math.max(w[0], T); if (q === last) return;
      if (last === '.') { K.push([a, [0, -20], 0], [a + 120, [0, -16], 1, E], [a + 460, O, 1]); T = a + 460; } else if (q === '.') { K.push([a, O, 1], [a + 360, O, 0]); T = a + 361; }
      if (q !== '.') { if (!first) first = q; IN.push([a, q]); }
      if (q === 'S') { var nx = keys.slice(i + 1).filter(function (z) { return z[1] !== 'S'; })[0]; bar(a + 300, nx ? Math.max(nx[0], a + 600) : a + 5000); barred = 1; } last = q; });
    if (K.length > 1) k.fly(id, mv, K); else k.see(id, last !== '.'); if (!barred) bar(); k.svTurn(id + '-', ['S', 'R', 'E', 'X'], mv, first || 'R', IN);
  };

  // ---- the machines, with the control plane above them
  N.pill = function (x, y, s, c) { var w = k.tw2(s, 20, 700) + 20; return '<g class="own">' + R(x, y, w, 30, 9, c || '#4B5F86') + '</g>' + tx(x + w / 2, y + 22, s, 20, 'middle', 700, '#fff'); };
  N.rope = function (x, y, w, h) { var a = x + 20, b = x + w - 20, m = (a + b) / 2, post = function (p) { return R(p - 4, y + 6, 8, h - 6, 2, '#7F8CA6', '#5B6780', 1.2) + '<circle cx="' + p + '" cy="' + (y + 5) + '" r="6.500" fill="#C9D3E4" stroke="#5B6780" stroke-width="1.400"/>' + R(p - 11, y + h - 4, 22, 5, 2, '#5B6780'); };
    return '<g class="own"><path d="M' + a + ',' + (y + 11) + ' Q' + m + ',' + (y + h - 2) + ' ' + b + ',' + (y + 11) + '" fill="none" stroke="#24499A" stroke-width="7" stroke-linecap="round"/><path d="M' + a + ',' + (y + 10) + ' Q' + m + ',' + (y + h - 3) + ' ' + b + ',' + (y + 10) + '" fill="none" stroke="#6C9BE4" stroke-width="3" stroke-linecap="round"/>' + post(a) + post(b) + R(m - 48, y + h / 2 - 15, 96, 32, 8, '#fff', '#2F5FB4', 2.2) + '</g>' + tx(m, y + h / 2 + 8, 'Closed', 21, 'middle', 700, '#24499A'); };
  N.fleet = function (id, o) {
    var P = 10, x = o.x + P, y = o.y + P, w = o.w - 2 * P, h = o.h - 2 * P, n = o.names.length, cph = o.cp ? o.cph || 44 : 0, gap = o.gap === undefined ? 42 : o.gap, g = 14, mw = (w - g * (n - 1)) / n, my = y + cph + gap, mh = h - cph - gap, per = o.per || 2, hh = o.help ? 34 : 0, cw = Math.min(o.cw || 170, (mw - 32 - 10 * (per - 1) - 10) / per), room = mh - 46 - 16 - 10 - (hh ? hh + 6 : 0), ch = Math.min(room, o.ch || 150), G = N.G[id] = { n: n, per: per, C: o.copies || [], o: o, box: [o.x, o.y, o.w, o.h] }, s;
    G.cp = [x, y, w, cph]; G.node = o.names.map(function (_, i) { return [x + i * (mw + g), my, mw, mh]; });
    G.place = function (m, i) { var q = G.node[m], x0 = q[0] + (mw - per * cw - (per - 1) * 10) / 2; return [x0 + i * (cw + 10), my + 46 + 5 + (room - ch) / 2, cw, ch]; };
    G.help = function (m, j) { var q = G.node[m], hw = (mw - 32 - 10 - 8) / o.help.length; return [q[0] + 21 + j * (hw + 8), my + mh - 16 - hh - 3, hw, hh - 2]; };
    G.gate = function (m) { return [G.node[m][0] + mw / 2, my - gap + 4]; }; G.sched = [x + w - 132, y + cph / 2]; G.door = [x + w / 2, y + cph / 2];
    s = '<defs><clipPath id="' + id + 'clip"><rect x="' + (o.x - 3) + '" y="' + (o.y - 3) + '" width="' + (o.w + 6) + '" height="' + (o.h + 6) + '" rx="22"/></clipPath></defs><g clip-path="url(#' + id + 'clip)"><g id="' + id + 'cam">' + (o.frame === 0 ? '' : '<g class="own">' + R(o.x, o.y, o.w, o.h, 20, '#EEF4FF', POD, 2.4) + '</g>');
    if (cph) { var tw = k.tw2('Control plane', 21, 650); s += '<g class="own">' + R(x, y, w, cph, 13, '#F4F3FB', '#8F8CC4', 1.8) + k.known('control-plane', x + 26, y + cph / 2, 31) + (o.sched === 0 ? '' : k.known('scheduler', x + w - 132, y + cph / 2, 31)) + '</g>' + tx(x + 50, y + cph / 2 + 7.5, 'Control plane', 21, 'start', 650) + (o.cp.ver ? N.pill(x + 62 + tw, y + cph / 2 - 15, o.cp.ver, '#4B4F9E') : '') + (o.sched === 0 ? '' : tx(x + w - 110, y + cph / 2 + 7.5, 'Scheduler', 21, 'start', 650));
      var aw = o.askW || 236, na = o.asks || 0, ax = x + w / 2 + 34 - (na * aw + (na - 1) * 10) / 2, T = o.askT || []; G.askAt = []; for (var a = 0; a < na; a++) { var X = ax + a * (aw + 10), Y = y + (cph - 34) / 2; G.askAt.push([X + aw / 2, y + cph / 2]); s += '<g id="' + id + 'q' + a + '" opacity="0">' + '<g class="own">' + R(X, Y, aw, 34, 9, '#fff', '#8F8CC4', 1.8) + '</g>' + T.map(function (q, i) { return '<g id="' + id + 'q' + a + 't' + i + '">' + tx(X + 12, Y + 24, q, 20, 'start', 650) + '</g>'; }).join('') + [['y', 'Yes', OKC], ['n', 'No', o.noC || OKC]].map(function (q) { return '<g id="' + id + 'q' + a + q[0] + '" opacity="0"><g class="own">' + R(X + aw - 56, Y + 3, 53, 28, 7, q[2]) + '</g>' + tx(X + aw - 29.5, Y + 24, q[1], 20, 'middle', 700, '#fff') + '</g>'; }).join('') + '</g>'; } }
    o.names.forEach(function (nm, m) { var q = G.node[m], i, body = ''; for (i = 0; i < per && o.holes !== 0; i++) { var z = G.place(m, i); body += R(z[0] + 1, z[1] + 1, z[2] - 2, z[3] - 2, 13, '#F3F6FB', '#C3CFE2', 1.6, ' stroke-dasharray="6 6"'); }
      var rack = function (st) { return '<g transform="translate(' + q[0] + ' ' + q[1] + ')">' + k.rack(mw, mh, st, nm) + '</g>' + (o.ver ? '<g class="own">' + R(q[0] + mw - 128, q[1] + 8, 70, 32, 9, st ? '#D3C8C6' : '#DDE4EF') + '</g>' + N.pill(q[0] + mw - 124, q[1] + 9, o.ver[m], o.verC && o.verC[m]) : ''); };
      s += '<g id="' + id + 'm' + m + '">' + rack('') + '<g class="own">' + body + '</g>' + '<g id="' + id + 'd' + m + '" opacity="0">' + rack('dead') + '</g>' + (o.help ? o.help.map(function (H, j) { var b = G.help(m, j); return '<g id="' + id + 'h' + m + j + '"><g class="own">' + R(b[0], b[1], b[2], b[3], 8, '#EEF0F4', '#A3AEC2', 1.6) + k.known(H[0], b[0] + 17, b[1] + b[3] / 2, 21, { c: '#7D8698' }) + '</g>' + tx(b[0] + 32, b[1] + b[3] / 2 + 7, H[1], 19.5, 'start', 600, '#4A5670') + '</g>'; }).join('') : '') + '</g>'; });
    G.C.forEach(function (c, i) { var q = G.place(c[0], c[1]); s += N.copy(id + 'c' + i, q[0], q[1], q[2], q[3], Object.assign({ name: c[2], app: o.app, icon: o.icon, c: o.c }, c[3])); });
    if (gap > 24) o.names.forEach(function (_, m) { var q = G.node[m]; s += '<g id="' + id + 'r' + m + '" opacity="0">' + N.rope(q[0], q[1] - gap + 3, mw, gap - 3) + '</g>'; });
    G.rope = gap > 24; return s + '</g></g>';
  };
  var seen = function (id, mv, start, keys, f) { var K = [[0, O, f(start)]], at = f(start); (keys || []).forEach(function (q) { var v = f(q[1]); if (v === at) return; K.push([q[0], O, at], [q[0] + 260, O, v]); at = v; }); if (!mv || K.length < 2) k.fly(id, false, [[0, O, at]]); else k.fly(id, mv, K); };
  N.to = function (id, mv, start, keys) {
    var G = N.G[id], cut = function (s) { var p = s.split('|'), i, z = '', u = ''; for (i = 0; i < G.n; i++) { z += '0'; u += '1'; } return [p[0], p[1] || z, p[2] || u]; }; keys = keys || [];
    G.C.forEach(function (_, i) { N.copyTo(id + 'c' + i, mv, cut(start)[0][i], keys.map(function (q) { return [q[0], cut(q[1])[0][i]]; })); });
    for (var m = 0; m < G.n; m++) (function (m) { if (G.rope) seen(id + 'r' + m, mv, start, keys, function (s) { return cut(s)[1][m] === '1' ? 1 : 0; }); seen(id + 'm' + m, mv, start, keys, function (s) { return { '0': 0, P: .32 }[cut(s)[2][m]] === undefined ? 1 : { '0': 0, P: .32 }[cut(s)[2][m]]; }); seen(id + 'd' + m, mv, start, keys, function (s) { return cut(s)[2][m] === 'D' ? 1 : 0; }); })(m);
  };
  N.helpTo = function (id, mv, start, keys) { var G = N.G[id]; G.node.forEach(function (_, m) { G.o.help.forEach(function (_, j) { seen(id + 'h' + m + j, mv, start, keys, function (s) { return +s.split(' ')[m][j]; }); }); }); };
  N.askTo = function (id, i) { return function (mv, start, keys) { var q = id + 'q' + i, T = N.G[id].o.askT; seen(q, mv, start, keys, function (s) { return s === '.' ? 0 : 1; }); T.forEach(function (_, j) { seen(q + 't' + j, mv, start, keys, function (s) { return +s[1] === j || s === '.' && !j ? 1 : 0; }); }); ['y', 'n'].forEach(function (a) { seen(q + a, mv, start, keys, function (s) { return s[0] === a ? 1 : 0; }); }); }; };
  N.view = function (id, mv, start, keys) { var G = N.G[id], V = function (v) { if (!v) return null; var r = v === 'cp' ? G.cp : G.node[+v[1]], b = G.box, t = v === 'cp' ? r : v[0] === 'h' ? [r[0] + 4, r[1] + r[3] * .36, r[2] - 8, r[3] * .64] : [r[0] - 8, r[1] - 44, r[2] + 16, r[3] + 50]; return [t, [b[0] + 6, b[1] + 6, b[2] - 12, b[3] - 12]]; }, K = [[0, V(start)]], at = start; (keys || []).forEach(function (q) { K.push([q[0], V(at)], [q[0] + 900, V(q[1])]); at = q[1]; }); k.cam(id, mv && K.length > 1, mv && K.length > 1 ? K : [[0, V(at)]]); };
  N.look = function (id, n, o) { var G = N.G[id], r = n === 'cp' ? G.cp : n === 'sched' ? [G.sched[0] - 22, G.cp[1] + 2, 150, G.cp[3] - 4] : n[0] === 'h' ? (function () { var a = G.help(+n[1], 0), b = G.help(+n[1], 1); return [a[0], a[1], b[0] + b[2] - a[0], a[3]]; })() : n.length ? G.place(n[0], n[1]) : G.node[n]; return k.ring(r[0], r[1], r[2], r[3], n === 'cp' || n === 'sched' ? 11 : n.length ? 12 : 15, o); };

  // ---- the budget
  N.budget = function (id, x, y, o) {
    o = o || {}; var z = o.z || 1, W = o.words || ['Ready', 'Must stay', 'May leave'], M = (o.max || 3) + 1, nums = function (q, cx, cy, fz, c) { var s = '', i; for (i = 0; i < M; i++) s += '<g id="' + id + q + i + '" opacity="0">' + tx(cx, cy, i, fz, 'middle', 750, c) + '</g>'; return s; }; BU[id] = M;
    if (o.col) { var w = o.w || 300; return '<g class="own">' + R(x, y, w, 196, 16, '#fff', '#C3D1E8', 2) + R(x + 12, y + 132, w - 24, 52, 11, '#DCE6F6') + '<path d="M' + (x + 18) + ',' + (y + 124) + ' H' + (x + w - 18) + '" stroke="#5F6F8C" stroke-width="3" stroke-linecap="round"/></g>' + W.map(function (q, i) { var cy = y + [46, 102, 169][i]; return tx(x + 26, cy, ['', '−', '='][i], 32, 'start', 700, MUT) + tx(x + 58, cy - 2, q, 26, 'start', 650) + nums('abc'[i], x + w - 40, cy + 2, 38, i === 2 ? '#2457B0' : INK); }).join(''); }
    return W.map(function (q, i) { var X = x + i * 226 * z; return '<g class="own">' + R(X, y, 170 * z, 136 * z, 16, i === 2 ? '#DCE6F6' : '#fff', i === 2 ? '#6C9BE4' : '#C3D1E8', 2.2) + '</g>' + nums('abc'[i], X + 85 * z, y + 78 * z, 68 * z, i === 2 ? '#2457B0' : INK) + tx(X + 85 * z, y + 116 * z, q, Math.max(20, 26 * z), 'middle', 650) + (i ? tx(X - 28 * z, y + 84 * z, i === 1 ? '−' : '=', 54 * z, 'middle', 700, MUT) : ''); }).join('');
  };
  var BU = {};
  N.budgetTo = function (id, mv, start, keys) { var L = [], i, C = function (s) { var p = s.split('-').map(Number); return [p[0], p[1], Math.max(0, p[0] - p[1])]; }; for (i = 0; i < BU[id]; i++) L.push(i); [0, 1, 2].forEach(function (j) { k.svTurn(id + 'abc'[j], L, mv, C(start)[j], (keys || []).map(function (q) { return [q[0] + (j === 2 ? 350 : 0), C(q[1])[j]]; })); }); };

  // ---- the guests, second by second
  var RU = {}, man = function (x, y, z, c) { return '<circle cx="' + x + '" cy="' + (y - z * .27) + '" r="' + z * .2 + '" fill="' + c + '"/><path d="M' + (x - z * .32) + ',' + (y + z * .46) + ' v' + -z * .14 + ' a' + z * .32 + ',' + z * .3 + ' 0 0 1 ' + z * .64 + ',0 v' + z * .14 + ' z" fill="' + c + '"/>'; };
  var rows = function (id, x, y, n, cols, u, lh, up, f) { var m = Math.ceil(n / cols), s = '', r; RU[id] = { n: n, cols: cols, u: u, m: m }; for (r = 0; r < m; r++) { s += '<defs><clipPath id="' + id + 'k' + r + '"><rect id="' + id + 'w' + r + '" x="' + x + '" y="' + (y + r * lh - up) + '" width="' + cols * u + '" height="' + lh + '"/></clipPath></defs><g clip-path="url(#' + id + 'k' + r + ')">' + f(r * cols, Math.min(n, (r + 1) * cols), y + r * lh) + '</g>'; } return s; };
  N.guests = function (id, x, y, o) { var z = o.z || 16, lh = z * 1.6, L = o.lost || []; return '<g class="own">' + rows(id, x, y, o.n, o.cols || o.n, z, lh, lh / 2, function (a, b, Y) { var s = '', i; for (i = a; i < b; i++) s += man(x + (i - a + .5) * z, Y, z * 1.24, L.indexOf(i) > -1 ? '#C4573F' : '#4C78BD'); return s; }) + '</g>'; };
  N.points = function (id, x, y, str, cols, lh) { return rows(id, x, y, str.length, cols, 12, lh || 28, 20, function (a, b, Y) { return '<text class="mono term" xml:space="preserve" x="' + x + '" y="' + Y + '">' + str.slice(a, b).replace(/X+/g, function (q) { return '<tspan fill="#FFA79C" font-weight="700">' + q + '</tspan>'; }) + '</text>'; }); };
  N.runTo = function (id, mv, start, keys) { var q = RU[id], W = q.cols * q.u, r; for (r = 0; r < q.m; r++) { var P = function (c) { return [Math.max(0, Math.min(q.cols, c - r * q.cols)) * q.u - W, 0]; }, K = [[0, P(start), 1]], at = start; (keys || []).forEach(function (w) { var a = w[0], d = w[2] || 1000, to = w[1], lo = Math.max(at, r * q.cols), hi = Math.min(to, (r + 1) * q.cols); if (hi > lo) { var t = function (c) { return a + d * (c - at) / (to - at); }; K.push([Math.max(t(lo), K[K.length - 1][0] + 1), P(lo), 1, 'steps(' + (hi - lo) + ',end)'], [t(hi) + 2, P(hi), 1]); } at = to; }); if (!mv || K.length < 2) k.fly(id + 'w' + r, false, [[0, P(at), 1]]); else k.fly(id + 'w' + r, mv, K); } };

  // ---- on the way
  N.trip = function (id, mv, _, keys) { if (!mv || !keys || !keys.length) { var l = _ && _.stay ? _.at : 0; k.fly(id, false, [[0, l || O, l ? 1 : 0]]); return; } var K = [[0, keys[0][1][0], 0]]; keys.forEach(function (q) { var P = q[1], d = q[2] || 800, m = P.length - 1, last = K[K.length - 1][0]; var a = Math.max(q[0], last + 1); K.push([a, P[0], 0], [a + 100, P[0], 1, E]); P.slice(1).forEach(function (p, i) { K.push([a + 100 + d * (i + 1) / m, p, 1, E]); }); if (!q[3]) K.push([a + 100 + d + 200, P[m], 1], [a + 100 + d + 420, P[m], 0]); }); k.fly(id, mv, K); };
  N.mail = function (id, c) { c = c || '#7A5FB4'; return k.part('<g id="' + id + '"><g class="own">' + R(-24, -16, 48, 32, 6, '#fff', c, 2.6) + '<path d="M-22,-13 L0,4 L22,-13" fill="none" stroke="' + c + '" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"/></g></g>', { on: 0, cls: 'keep' }); };
  N.ghost = function (id, w, h, s) { return k.part('<g id="' + id + '"><g class="own">' + R(-w / 2, -h / 2, w, h, 10, '#F6F8FC', '#5F7FB4', 2.4, ' stroke-dasharray="7 5"') + k.known('pod', -w / 2 + 21, 0, 24) + '</g>' + tx(-w / 2 + 40, 7.5, s, 20, 'start', 650) + '</g>', { on: 0, cls: 'keep' }); };
})();
