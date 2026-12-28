/* What this film has of its own (k.d56, here D): the big picture with three nodes and one store, the glass (the disk of the store) with its layers and marks, small drawers for the days, files with three lines, the door of the store.
   The town of steps 4 and 5 is in parts-town.js. o = the options of part(). mv = the second value of go[n]. */
(function () {
  var k = KIT, LG = k.logs, t = k.work, part = k.part, KP = t.KP, D = k.d56 = {}, E = 'cubic-bezier(.45,0,.2,1)', INK = D.INK = '#1F2A44', MUT = D.MUT = '#52627F', OK = D.OK = '#1F5B3E', RED = D.RED = '#A03E28', TEAL = '#1B6F86', tx = LG.tx, mo = LG.mo, hl = LG.hl;
  var no = D.no = function (o) { return Object.assign({}, o, { now: [] }); };
  D.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // a group that stands d away until sentence N and then moves to its place
  D.lift = function (id, mv, n, N, d) { if (mv && n === N) k.fly(id, mv, [[0, d, 1, E], [520, [0, 0], 1]]); else k.fly(id, false, [[0, n < N ? d : [0, 0], 1]]); };
  // one movement in one sentence: before it at a, after it at b. a, b = [x, y, opacity]
  D.go = function (id, mv, n, N, at, a, b, ms) { var A = [[a[0], a[1]], a[2] === undefined ? 1 : a[2]], B = [[b[0], b[1]], b[2] === undefined ? 1 : b[2]]; if (mv && n === N) k.fly(id, mv, [[0, A[0], A[1]], [at, A[0], A[1], E], [at + (ms || 620), B[0], B[1]]]); else { var q = n < N ? A : B; k.fly(id, false, [[0, q[0], q[1]]]); } };
  D.sheet = function (x, y, w, h, o, more, r) { return part(hl(x, y, w, h, (r || 12) + 4) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 12) + '"/>' + (more || ''), KP(o)); };
  D.t = function (x, y, s, z, c, o, a, w) { return part(tx(x, y, s, z, c, w || 650, a), KP(no(o))); };
  D.pill = function (x, y, s, kind, o) { var w = k.tw2(s, 22, 650) + 62, c = kind === 'bad' ? ['#F8E4DE', '#C4573F', '#8E3A26'] : ['#E3F2E9', '#3F8F5F', OK]; return part('<rect class="hl" x="' + (x - w / 2 - 5) + '" y="' + (y - 26) + '" width="' + (w + 10) + '" height="52" rx="26"/><g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="21" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/><text x="' + (x - w / 2 + 44) + '" y="' + (y + 7.6) + '" style="font-size:22px;font-weight:650;fill:' + c[2] + '">' + s + '</text></g>' + (kind === 'bad' ? k.xmark(x - w / 2 + 24, y) : k.tick(x - w / 2 + 24, y)), KP(o)); };
  // a coloured box with a word in its middle. kind: '' blue, 'bad', 'good', 'off', 'ask'
  var KC = D.KC = { '': ['#DCE8FC', '#4F7FC4', INK], bad: ['#FBEEEA', '#C4573F', RED], good: ['#E3F2E9', '#3F8F5F', OK], off: ['#F2F4F8', '#A9B9D6', MUT], ask: ['#fff', '#46536E', INK], wait: ['#FBF1DD', '#C98A2B', '#7A5412'] };
  D.box = function (x, y, w, h, s, kind, o, f) { f = f || {}; var c = KC[kind || ''], z = f.z || 22; return part(hl(x, y, w, h, 13) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(10, h / 3) + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/></g>' + (s ? (f.mono ? mo(x + w / 2, y + h / 2 + z * .34, s, z, c[2], 'middle') : tx(x + w / 2, y + h / 2 + z * .35, s, z, c[2], 650, 'middle')) : ''), KP(o)); };
  // a small line of a log that is on its way or lies in a file: a bar with a dot, 26 high
  D.bar = function (x, y, w, c) { return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" rx="8" fill="#fff" stroke="' + (c || '#2C86B8') + '" stroke-width="2"/><circle cx="' + (x + 14) + '" cy="' + (y + 13) + '" r="4.500" fill="' + (c || '#2C86B8') + '"/><path d="M' + (x + 26) + ',' + (y + 13) + ' H' + (x + w - 12) + '" stroke="#A9BEE0" stroke-width="5" stroke-linecap="round"/></g>'; };
  D.fbar = function (id, w, c) { return part('<g id="' + id + '" opacity="0">' + D.bar(-w / 2, -13, w, c) + '</g>', { on: 0, cls: 'keep' }); };

  // ---- the disk of the store as a glass. The water (or the layers of the days) stands in a group with the id; D.lev(id, mv, before, [[ms, share, how long]]) moves its upper edge. A layer that goes away at the bottom goes out through the floor
  var GL = {};
  D.glass = function (id, x, y, w, h, o, f) {
    f = f || {}; GL[id] = h; var i, s = '', L = f.layers || [], lh = f.lh || 0, top = y, in0 = '';
    if (L.length) L.forEach(function (d, j) { var ly = y + lh * (L.length - 1 - j); in0 += '<rect x="' + x + '" y="' + ly + '" width="' + w + '" height="' + lh + '" fill="' + (j % 2 ? '#B4D2F0' : '#9CC3EA') + '"/>' + '<path d="M' + x + ',' + ly + ' h' + w + '" stroke="#fff" stroke-width="2"/>' + (f.z === 0 ? '' : tx(x + w / 2, ly + lh / 2 + 7, d, f.z || 20, INK, 600, 'middle')); });
    else in0 = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + k.grad(['#A9CDEF', '#6FA3D8']) + '"/><path d="M' + x + ',' + (y + 1.5) + ' h' + w + '" stroke="#4F84BE" stroke-width="3"/>';
    s = '<defs><clipPath id="' + id + 'c"><path d="M' + (x + 3) + ',' + (y - 60) + ' V' + (y + h - 16) + ' a13,13 0 0 0 13,13 H' + (x + w - 16) + ' a13,13 0 0 0 13,-13 V' + (y - 60) + ' Z"/></clipPath></defs>';
    s += part('<rect class="hl" x="' + (x - 8) + '" y="' + (y - 8) + '" width="' + (w + 16) + '" height="' + (h + 16) + '" rx="22"/><g class="own"><path d="M' + x + ',' + y + ' V' + (y + h - 16) + ' a16,16 0 0 0 16,16 H' + (x + w - 16) + ' a16,16 0 0 0 16,-16 V' + y + ' Z" fill="#F7FAFE"/></g>', KP(o));
    s += part('<g class="own" clip-path="url(#' + id + 'c)"><g id="' + id + '">' + in0 + '</g></g>', KP(no(f.water || o)));
    return s + part('<g class="own"><path d="M' + x + ',' + y + ' V' + (y + h - 16) + ' a16,16 0 0 0 16,16 H' + (x + w - 16) + ' a16,16 0 0 0 16,-16 V' + y + '" fill="none" stroke="#5F7697" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>', KP(no(o)));
  };
  D.lev = function (id, mv, start, keys) { var h = GL[id], P = function (q) { return [0, h * (1 - q)]; }, K = [[0, P(start), 1]], at = start; (keys || []).forEach(function (q) { K.push([q[0], P(at), 1, E], [q[0] + (q[2] || 900), P(q[1]), 1]); at = q[1]; }); if (!mv) K = [[0, P(at), 1]]; k.fly(id, mv, K); };
  // a mark on this glass: a line over it, and its words at the right (f.left: at the left)
  D.mark = function (x, y, w, h, share, s, kind, o, f) { f = f || {}; var c = { bad: '#B4553F', sand: '#A87B1E', good: '#3F8F5F' }[kind], my = y + h * (1 - share), tw = k.tw2(s, 22, 650) + 28, X = f.left ? x - 26 - tw : x + w + 26; return part('<rect class="hl" x="' + (X - 5) + '" y="' + (my - 25) + '" width="' + (tw + 10) + '" height="50" rx="14"/><g class="own"><path d="M' + (x - (f.left ? 26 : 10)) + ',' + my + ' H' + (x + w + (f.left ? 10 : 26)) + '" stroke="#fff" stroke-width="8"/><path d="M' + (x - (f.left ? 26 : 10)) + ',' + my + ' H' + (x + w + (f.left ? 10 : 26)) + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/><rect x="' + X + '" y="' + (my - 20) + '" width="' + tw + '" height="40" rx="10" fill="' + c + '"/><text x="' + (X + tw / 2) + '" y="' + (my + 7.6) + '" text-anchor="middle" style="font-size:22px;font-weight:650;fill:#fff">' + s + '</text></g>', KP(o)); };
  // a lid over an opening, w wide. D.lid(id, mv, before, [[ms, 1 = closed]])
  D.lid = function (id, x, y, w, o) { return part('<g id="' + id + '" class="own"><rect x="' + (x + w / 2 - 26) + '" y="' + (y - 15) + '" width="52" height="12" rx="6" fill="#8E3A26"/><rect x="' + (x - 10) + '" y="' + (y - 7) + '" width="' + (w + 20) + '" height="17" rx="7" fill="' + k.twoTone('#B4553F') + '" stroke="#8E3A26" stroke-width="1.400"/></g>', KP(no(o))); };
  D.lidTo = function (id, mv, start, keys) { var P = function (q) { return [[0, q ? 0 : -44], q ? 1 : 0]; }, K = [[0].concat(P(start))], at = start; (keys || []).forEach(function (q) { K.push([q[0]].concat(P(at), E), [q[0] + 420].concat(P(q[1]))); at = q[1]; }); if (!mv) K = [[0].concat(P(at))]; k.fly(id, mv, K); };

  // ---- a small drawer with the day on its plate, all in a group with the id. f.age: words below the plate, f.fs: size of the name, f.look: 'new'
  D.dr = function (id, x, y, w, h, name, o, f) {
    f = f || {}; var c = f.kind === 'new' ? '#3F8F5F' : TEAL, z = f.z || 20, pw = name.length * z * .6 + 24;
    return '<g id="' + id + '">' + part(hl(x, y, w, h, 13) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + k.grad(f.kind === 'new' ? ['#EAF6EE', '#C9E4D4'] : ['#E3EFF3', '#BFD8E0']) + '" stroke="' + c + '" stroke-width="2"/><rect x="' + (x + 10) + '" y="' + (y + h / 2 - z * .85) + '" width="' + pw + '" height="' + z * 1.7 + '" rx="6" fill="#fff" stroke="#8FB2BD" stroke-width="1.400"/><rect x="' + (x + w - 52) + '" y="' + (y + h / 2 - 6) + '" width="38" height="12" rx="6" fill="#7FA3AF" stroke="' + c + '" stroke-width="1.400"/></g>' + mo(x + 22, y + h / 2 + z * .34, name, z) + (f.more || ''), KP(o)) + (f.in || '') + '</g>';
  };

  // a drawer that stands upright in a row, its day on the plate: 05.14. f.age: words below it, f.in: things that belong to it
  D.mini = function (id, x, y, w, h, name, o, f) {
    f = f || {}; var g = f.kind === 'good', c = g ? '#3F8F5F' : TEAL; return '<g id="' + id + '">' + part(hl(x, y, w, h, 12) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + k.grad(g ? ['#EAF6EE', '#C9E4D4'] : ['#E3EFF3', '#BFD8E0']) + '" stroke="' + c + '" stroke-width="2"/><rect x="' + (x + 7) + '" y="' + (y + 10) + '" width="' + (w - 14) + '" height="34" rx="6" fill="#fff" stroke="#8FB2BD" stroke-width="1.400"/><rect x="' + (x + w / 2 - 19) + '" y="' + (y + h - 24) + '" width="38" height="12" rx="6" fill="#7FA3AF" stroke="' + c + '" stroke-width="1.400"/></g>' + mo(x + w / 2, y + 34, name, 20, INK, 'middle'), KP(o)) + (f.in || '') + '</g>';
  };

  // ---- a file with room for three lines. (x, y), 212 high; its lines are D.ln at D.lny(y, i)
  D.fileH = 212; D.lny = function (y, i) { return y + 50 + i * 52; };
  D.file = function (id, x, y, w, name, o, inner) { var s = ''; for (var i = 0; i < 3; i++) s += '<rect x="' + (x + 14) + '" y="' + D.lny(y, i) + '" width="' + (w - 28) + '" height="44" rx="9" fill="#F6F8FC" stroke="#B9C6DC" stroke-width="1.600" stroke-dasharray="6 6"/>'; return '<g id="' + id + '">' + part(hl(x, y, w, D.fileH, 16) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + D.fileH + '" rx="12"/><g class="own">' + s + '</g>' + k.known('log', x + 28, y + 25, 30) + tx(x + 50, y + 33, name, 23, INK, 650), KP(o)) + (inner || '') + '</g>'; };
  D.ln = function (x, y, w, i, s, o, kind) { return D.box(x + 14, D.lny(y, i), w - 28, 44, s, kind || '', o); };

  // ---- the big picture: the cluster with its three nodes as three streets, and the store at the right. The same places in each step
  var W = D.W = { node: function (n) { return [112, 144 + n * 164, 728, 154]; }, names: ['control-plane', 'worker', 'worker2'], pods: { 1: '...qjlsq', 2: '...np62w' }, store: [900, 104, 284, 540] };
  var slot = function (n, x, w) { var r = W.node(n); return [x, r[1] + 51, w, 86]; };
  W.pod = function (n) { return slot(n, 134, 236); }; W.fold = function (n) { return slot(n, 390, 200); }; W.bit = function (n) { return slot(n, 610, 214); };
  D.frame = function (o, s) { return part(hl(96, 104, 760, 540, 24) + '<g class="own"><rect x="96" y="104" width="760" height="540" rx="20" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.600"/></g>' + k.known('cluster', 126, 125, 28) + tx(148, 132, s || 'Cluster', 22, INK, 650), KP(o)); };
  D.node = function (n, o, f) { f = f || {}; var r = W.node(n); return part(hl(r[0], r[1], r[2], r[3], 20) + '<g transform="translate(' + r[0] + ' ' + r[1] + ')">' + k.rack(r[2], r[3], f.state || '', f.name || W.names[n]) + '</g>', KP(o)); };
  D.podS = function (q, name, o, f) { f = f || {}; var x = q[0], y = q[1], w = q[2], h = q[3], c = f.c || '#326CE5'; return part(hl(x, y, w, h, 14) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11" fill="' + (f.fill || '#EAF1FF') + '" stroke="' + c + '" stroke-width="2.200"/></g>' + k.known('pod', x + 21, y + 19, 27, f.c ? { c: c } : 0) + mo(x + 42, y + 27, name, 22) + k.crate(x + 10, y + 38, w - 20, h - 47, '', { c: f.crate }) + k.known(f.sign || 'tickets', x + w / 2, y + 38 + (h - 47) / 2, 32), KP(o)); };
  D.pod = function (n, o) { return D.podS(W.pod(n), W.pods[n], o); };
  D.foldS = function (q, name, o, kind) { return k.folder(q[0], q[1], q[2], q[3], name, o, kind) + part('<g class="own">' + [0, 1, 2].map(function (i) { return '<rect x="' + (q[0] + 16 + i * (q[2] - 32) / 3) + '" y="' + (q[1] + 53) + '" width="' + ((q[2] - 32) / 3 - 8) + '" height="22" rx="4" fill="#fff" stroke="#8DA3C4" stroke-width="1.400"/><path d="M' + (q[0] + 24 + i * (q[2] - 32) / 3) + ',' + (q[1] + 60) + ' h' + ((q[2] - 32) / 3 - 24) + ' m' + (24 - (q[2] - 32) / 3) + ',8 h' + ((q[2] - 32) / 3 - 30) + '" stroke="#A9BEE0" stroke-width="3" stroke-linecap="round"/>'; }).join('') + '</g>', KP(no(o))); };
  D.fold = function (n, o, kind) { return D.foldS(W.fold(n), 'Log files', o, kind); };
  D.bitS = function (q, o, f) { f = f || {}; var x = q[0], y = q[1], w = q[2], h = q[3], c = f.good ? '#3F8F5F' : '#2F7F8F', nm = f.name === undefined ? 'Fluent Bit' : f.name, z = Math.min(46, h - 24); return part((f.id ? '<g id="' + f.id + '">' : '') + hl(x, y, w, h, 14) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11" fill="' + (f.good ? '#E3F2E9' : '#EEF6F7') + '" stroke="' + c + '" stroke-width="2.200"/></g>' + k.known('fluent-bit', nm ? x + 16 + z / 2 : x + w / 2, y + h / 2, z) + (nm ? tx(x + 28 + z, y + h / 2 + 8, nm, 23, INK, 650) : '') + (f.id ? '</g>' : ''), KP(o)); };
  D.bit = function (n, o, f) { return D.bitS(W.bit(n), o, f); };
  D.store = function (o, days, d) { var q = W.store, s = LG.store(q[0], q[1], q[2], q[3], o); (days || []).forEach(function (n, i) { s += D.dr((d && d.id || 'sd') + i, q[0] + 14, q[1] + 66 + i * 92, q[2] - 28, 78, '...05.' + n, Object.assign({}, no(o), d && d.o, i === days.length - 1 && d ? d.last : 0)); }); return s; };
  // the camera around the big picture: D.cam(id, svg). Move it with k.cam(id, mv, keys). Nothing goes over the title
  D.cam = function (id, s) { return '<defs><clipPath id="' + id + 'clip"><rect x="80" y="92" width="1120" height="562"/></clipPath></defs><g clip-path="url(#' + id + 'clip)"><g id="' + id + 'cam">' + s + '</g></g>'; };

  // the line of order 4820, in the film always this card: D.o4820 = its fields; LG.line(id, 'order 4820') on its way
  D.F = [['event', 'seat sold'], ['order', '4820'], ['seat', '12A']]; D.LINE = 'order 4820';
  // a traceback on paper
  D.TB = ['Traceback (most recent call last):', '  File "/app/seats.py", line 42, in do_POST', '    code, text = sell(order, seat)', '                 ~~~~^^^^^^^^^^^^^', '  File "/app/seats.py", line 22, in sell', '    coach = COACH[int(seat[:-1])]', '            ~~~~~^^^^^^^^^^^^^^^^', 'KeyError: 99'];
  // an arrow
  D.ar = function (d, tip, o, a, c) { return t.ar(d, tip, no(o), c || k.NAVY, { a: a || 0 }); };
})();
