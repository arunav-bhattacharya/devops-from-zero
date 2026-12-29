/* What only this film has. The picture of the film is F.map: one way from the laptop of Felix (left) to the visitors (right), and on it the fourteen stages in four fields. F = k.f68.
     F.go(n, plans, fns)               the go of a step with n sentences. plans[id] = { start, 1: [['@word+100', [x, y] or null, ms], ...] }: it remembers the last place. fns: functions (sentence, mv), also those of k.gitops (O.life, O.show)
     F.map(id, o, f)                   the big picture as one group with a camera (id + 'cam') in a group that fades (id + 'v'). f.no: ['protect', 'watch'] leaves a field out, f.clock: 1 = a place for the clock, f.count: 0 = no counter
     On the map a lamp has no number, only a tick when its check passes: the stages stand in the order of the way, and their numbers would read 1, 3, 2. The columns and the row have the numbers.
     F.lamps(id, start, moves)         the life of the fourteen lamps: start = a state or a text of 14 letters (. off, g good, b bad, q good with a question), moves = [[sentence, '@word', text, ms between two lamps], ...]
     F.count(id, start, moves)         the counter 0 to 14
     F.dive(id, field, n, inWord, outN, outWord)      the camera goes into a field at sentence n, the picture fades into the detail; it comes back at outN
     F.strip(id, y, o)                 the fourteen lamps in one row, with their groups (96 high)
     F.tok(id, o), F.ST                the new greeting, a small violet card that moves along the way; its places
     F.col(i, no, icon, name, o)       one of three columns for the detail of a stage
     F.shop(id, x, y, o, f)            the cluster with two copies of the shop and Redis: Redis has the states on, off, new */
(function () {
  var k = KIT, P = PRO, Q = P.Q, K = P.K, t = k.work, part = k.part, KP = t.KP, L = k.when, O = k.gitops, INK = '#1F2A44', E = 'cubic-bezier(.45,0,.2,1)', F = k.f68 = {}, X0 = O.tx, M0 = O.mn;
  var C = F.C = { NEW: '#7C4DD6', OLD: '#5F7FA8', BAD: '#B4553F', BADT: '#8E3A26', OK: '#3F8F5F', OKT: '#1F5B3E', BLUE: '#2F6FD8', MUT: '#52627F', SHOP: '#A4653F', REDIS: '#CC3B2E', build: '#A2703C', run: '#326CE5', watch: '#2F8487', protect: '#5F6F8C' };
  var op = F.o = function (o, m) { return KP(Object.assign({ now: [] }, o, m)); };
  F.GL = 24; F.G = function (q) { return '<tspan fill="#8FE0AE">' + q + '</tspan>'; }; F.R = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; }; F.V = function (q) { return '<tspan fill="#C9AEFF">' + q + '</tspan>'; };
  var hl = F.hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r + 6) + '"/>'; };
  k.known.add('server68', 'Servers', '#5F6F8C', '<rect x="-7" y="-7" width="14" height="6" rx="1.500" fill="none" stroke="#fff" stroke-width="1.600"/><rect x="-7" y="1" width="14" height="6" rx="1.500" fill="none" stroke="#fff" stroke-width="1.600"/><path d="M-4,-4 h.1 M-4,4 h.1 M0,-4 h4 M0,4 h4" stroke="#fff" stroke-width="1.700" stroke-linecap="round"/>');
  k.known.add('quote68', 'Greeting', C.NEW, '<path d="M-7,-6 H7 V4 H0 L-4,8 V4 H-7 Z" fill="none" stroke="#fff" stroke-width="1.700" stroke-linejoin="round"/><path d="M-4,-2.500 H4 M-4,.8 H2" stroke="#fff" stroke-width="1.500" stroke-linecap="round"/>');

  // ---- words, cards, terminal, editor
  F.tx = function (x, y, s, z, o, a, c, w) { return part(X0(x, y, s, z, a, w || 650, c), op(o)); };
  F.mn = function (x, y, s, z, o, a, c, w) { return part(M0(x, y, s, z, a, w || 600, c), op(o)); };
  F.box = function (x, y, w, h, o, f) { f = f || {}; return part(hl(x, y, w, h, 16) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="' + (f.c || '#fff') + '" stroke="' + (f.s || '#C3D1E8') + '" stroke-width="' + (f.sw || 2) + '"' + (f.dash ? ' stroke-dasharray="9 8"' : '') + '/>', op(o)); };
  var KIND = { bad: ['#F8E3DC', C.BAD, C.BADT], ok: ['#E1F0E6', C.OK, C.OKT], look: ['#E3ECFA', C.BLUE, '#1F3A78'], neu: ['#EEE7FB', C.NEW, '#4B2A96'], grey: ['#F1F4F9', '#A9B6CB', '#46536E'], '': ['#fff', '#C3D1E8', INK] };
  F.one = function (x, y, w, s, o, kind, f) { f = f || {}; var h = f.h || 56, z = f.z || 24, q = KIND[kind || ''], ic = f.icon ? h * .62 : 0, sw = k.tw2(s, z, 650) + (ic ? ic + 14 : 0), x0 = f.left ? x + 18 : x + (w - sw) / 2; if (sw + 24 > w) throw new Error('card too narrow: ' + s + ', it needs ' + Math.ceil(sw + 24));
    return part(hl(x, y, w, h, 13) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="2"' + (f.dash ? ' stroke-dasharray="8 7"' : '') + '/>' + (ic ? k.known(f.icon, x0 + ic / 2, y + h / 2, ic) : '') + X0(x0 + (ic ? ic + 14 : 0), y + h / 2 + z * .35, s, z, 'start', 650, q[2]), op(o)); };
  F.pic = function (n, x, y, z, o, f) { return part('<rect class="hl" x="' + (x - z / 2 - 6) + '" y="' + (y - z / 2 - 6) + '" width="' + (z + 12) + '" height="' + (z + 12) + '" rx="' + (z * .26 + 6) + '"/>' + k.known(n, x, y, z, f), op(o)); };
  F.crate = function (x, y, w, h, name, sign, c, o, f) { return part(hl(x, y, w, h, 9) + k.crate(x, y, w, h, name, Object.assign({ c: c, sign: sign, fs: 23 }, f)), op(o)); };
  F.termH = function (n) { return 40 + 24 + (n - 1) * 33 + 22; };
  F.term = function (x, y, w, n, o, name) { return t.term(x, y, w, F.termH(n), name || 'Terminal', op(o)); };
  F.cmd = function (x, y, w, i, s, o, bad) { return t.cmd(x + 12, y + 62 + i * 33, w - 24, s, Object.assign({ now: [] }, o), bad); };
  F.typ = function (id, x, y, w, i, s, o, at, ms) { return t.typ(id, x + 12, y + 62 + i * 33, w - 24, s, Object.assign({ now: [] }, o), at, ms || 44); };
  F.ideH = function (n) { return 72 + n * 36 - 4; };
  F.ide = function (x, y, w, n, name, o, rows, note) { return t.ide(x, y, w, F.ideH(n), name, op(o), note) + rows.map(function (q, i) { return t.src(x + 12, y + 72 + (q[4] === undefined ? i : q[4]) * 36, w - 24, q[0], q[1], Object.assign({ now: [] }, q[2]), q[3]); }).join(''); };
  F.ar = function (d, tip, o, c, f) { return t.ar(d, tip, Object.assign({ now: [] }, o), c || k.NAVY, f); };
  F.g = function (id, svg, o) { return part('<g id="' + id + '">' + svg + '</g>', Object.assign({ cls: 'keep', now: [] }, o)); };
  F.man = function (x, y, z, c) { return '<g class="own"><circle cx="' + x + '" cy="' + (y - z * .28) + '" r="' + z * .2 + '" fill="' + c + '"/><path d="M' + (x - z * .32) + ',' + (y + z * .48) + ' v' + -z * .2 + ' a' + z * .32 + ',' + z * .3 + ' 0 0 1 ' + z * .64 + ',0 v' + z * .2 + ' z" fill="' + c + '"/></g>'; };
  F.tick = function (x, y, o, z) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + (z || 1.2) + ')">' + k.tick(0, 0) + '</g>', op(o)); };
  F.no = function (x, y, o, z) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + (z || 1.2) + ')">' + k.xmark(0, 0) + '</g>', op(o)); };
  F.askD = function (x, y, r, c) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + (r + 2) + '" fill="#fff"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (c || '#8794AE') + '"/><text x="' + x + '" y="' + (y + r * .5) + '" text-anchor="middle" style="font-size:' + r * 1.4 + 'px;font-weight:700;fill:#fff">?</text></g>'; };
  F.ask = function (x, y, r, o, c) { return part(F.askD(x, y, r, c), op(o)); };
  // the round face of Felix (or another person) with a name
  F.face = function (who, x, y, z, o, name) { return t.who(who, x, y, z, Object.assign({ cls: 'keep', now: [] }, o), {}, 0) + (name ? F.tx(x, y + 36, name, 23, Object.assign({}, o, { now: [] }), 'middle', INK, 700) : ''); };
  // a cloud of thought or a spoken line
  F.say = function (cx, y, s, tail, o) { return part(k.bubble(cx, y, s, tail), op(o)); };
  // a page of the shop: the greeting and the button. f.old, f.neu: options of the two greetings; f.res: rows below the button
  F.page = function (x, y, w, h, o, f) { f = f || {}; return part(hl(x, y, w, h, 24) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="24" fill="#151B2A"/><rect x="' + (x + 8) + '" y="' + (y + 8) + '" width="' + (w - 16) + '" height="' + (h - 16) + '" rx="17" fill="#fff"/></g>' + (f.name === 0 ? '' : k.known('bookshop', x + 34, y + 36, 32) + X0(x + 58, y + 44, 'Bookshop', 22, 'start', 700) + '<path d="M' + (x + 18) + ',' + (y + 62) + ' h' + (w - 36) + '" stroke="#DCE4F1" stroke-width="2"/>'), op(o)); };
  F.btn = function (x, y, w, s, o, c) { return part(hl(x, y, w, 46, 23) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="23" fill="' + (c || '#3F6DB5') + '"/>' + X0(x + w / 2, y + 31, s, 22, 'middle', 650, '#fff'), op(o)); };

  // ---- movement
  F.go = function (N, plans, fns) {
    plans = plans || {}; return k.git.go(N, [function (n, mv) { Object.keys(plans).forEach(function (id) {
      var p = plans[id], st = p.start === undefined ? null : p.start, j, keys; for (j = 0; j < n; j++) if (p[j] && p[j].length) st = p[j][p[j].length - 1][1];
      keys = (p[n] || []).map(function (q) { return [L(n, q[0], 0), q[1], q[2]]; });
      var at = st, X = 0, M = [[0, at || (keys[0] && keys[0][1]) || [0, 0], at ? 1 : 0]]; keys.forEach(function (q) { var to = q[1], a = Math.max(X, q[0]), d = q[2] || 500; if (!at && !to) return; if (!at) { M.push([a, to, 0], [a + 180, to, 1]); X = a + 180; } else if (!to) { M.push([a, at, 1], [a + 180, at, 0]); X = a + 180; } else { M.push([a, at, 1, E], [a + d, to, 1]); X = a + d; } at = to; });
      k.fly(id, mv, mv && M.length > 1 ? M : [[0, at || [0, 0], at ? 1 : 0]]); }); }].concat(fns || [])); };
  // a number that is one of a list: moves = [[sentence, '@word', index], ...]
  F.roll = function (id, x, y, list, z, o, f) { return k.roll(id, x, y, list, z, op(o), f); };
  F.rollGo = function (id, len, start, moves) { return function (n, mv) { var v = start, K = []; (moves || []).forEach(function (m) { if (m[0] < n) v = m[2]; else if (m[0] === n) K.push([L(n, m[1], 0) + (m[3] || 0), m[2]]); }); k.rollTo(id, len, mv, v, K); }; };

  // ---- the lamps
  F.NAMES = ['code', 'image', 'pipeline', 'servers', 'cluster', 'Argo CD', 'numbers', 'alarm', 'dashboard', 'logs', 'traces', 'backup', 'signature', 'rules'];
  F.GR = [['Build', C.build, [0, 1, 2]], ['Run', C.run, [3, 4, 5]], ['Watch', C.watch, [6, 7, 8, 9, 10]], ['Protect', C.protect, [11, 12, 13]]];
  var ST = { off: ['#fff', '#8794AE', '#52627F'], good: [C.OK, '#2F7650', '#fff'], bad: [C.BAD, '#8E3A26', '#fff'], ask: [C.OK, '#2F7650', '#fff'] };
  F.lampD = function (x, y, r, n, st) { var q = ST[st]; return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + (r + 2) + '" fill="#fff"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="' + (st === 'off' ? 2 : 1.5) + '"/><text x="' + x + '" y="' + (y + Math.max(19, r) * .36) + '" text-anchor="middle" style="font-size:' + Math.max(19, r) + 'px;font-weight:700;fill:' + q[2] + '">' + n + '</text>'
    + (st === 'bad' ? '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 3.4) + '" fill="none" stroke="' + C.BAD + '" stroke-width="2.400"/>' : st === 'ask' ? F.askD(x + r * (r < 20 ? 1.2 : .95), y - r * (r < 20 ? .3 : .95), Math.max(14, r * .6), '#B07C1E') : '') + '</g>'; };
  var ALL = ['off', 'good', 'bad', 'ask'], LET = { '.': 'off', g: 'good', b: 'bad', q: 'ask' };
  var REG = {}; F.lamp = function (id, i, x, y, r, bare) { REG[id + i] = 1; return ALL.map(function (s) { return '<g id="' + id + i + '-' + s + '"' + (s === 'off' ? '' : ' opacity="0"') + '>' + F.lampD(x, y, r, bare ? (s === 'good' ? '✓' : '') : i + 1, s) + '</g>'; }).join(''); };
  F.lamps = function (id, start, moves) { return function (n, mv) { for (var i = 0; i < 14; i++) { if (!REG[id + i]) continue; var c = start[i], mm = []; (moves || []).forEach(function (m) { if (m[2][i] !== c) { mm.push([m[0], m[1].split('+')[0] + '+' + ((+m[1].split('+')[1] || 0) + (m[3] || 0) * i), LET[m[2][i]]]); c = m[2][i]; } }); O.life(id + i + '-', ALL, LET[start[i]], mm)(n, mv); } }; };
  F.OFF = '..............'; F.OK = 'gggggggggggggg';
  F.N14 = Array.from({ length: 15 }, function (_, i) { return i; });
  F.count = function (id, start, moves) { return F.rollGo(id, 15, start, moves); };

  // the lamps in one row: 96 high, with the names of the groups
  F.stripX = function (i) { return 132 + i * 60 + [0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3][i] * 24; };
  F.strip = function (id, y, o, f) { f = f || {}; var s = part(hl(96, y, 1088, 96, 16) + '<rect class="sheet" x="96" y="' + y + '" width="1088" height="96" rx="16"/>', op(o));
    F.GR.forEach(function (g) { var a = F.stripX(g[2][0]) - 24, b = F.stripX(g[2][g[2].length - 1]) + 24; s += part('<g class="own"><rect x="' + a + '" y="' + (y + 8) + '" width="' + (b - a) + '" height="80" rx="13" fill="' + g[1] + '" fill-opacity=".1"/></g>' + X0((a + b) / 2, y + 31, g[0], 20, 'middle', 700, g[1]), op(o, { now: [] })); });
    s += part(F.N14.slice(0, 14).map(function (i) { return F.lamp(id, i, F.stripX(i), y + 62, 17); }).join(''), op(o, { now: [] }));
    return s + (f.count === 0 ? '' : F.roll(id + 'n', 1100, y + 65, F.N14, 46, Object.assign({}, o, { now: [] }), { c: INK }) + F.tx(1108, y + 62, 'of 14', 22, Object.assign({}, o, { now: [] }), 'start', C.MUT)); };

  // ---- the big picture
  var LY = 420;      // the height of the way
  F.ST = { home: [156, LY], git: [310, LY], pipe: [412, LY], img: [514, LY], argo: [668, LY], cluster: [816, LY], door: [964, LY], user: [1126, LY] };
  F.FIELD = { build: [250, 262, 324, 184], run: [594, 262, 446, 184], watch: [250, 104, 790, 122], protect: [250, 484, 790, 122] };
  var PL = [[310, 336, 'git'], [514, 336, 'image'], [412, 336, 'pipeline'], [964, 336, 'server68'], [816, 336, 'cluster'], [668, 336, 'argo'], [430, 146, 'prometheus'], [566, 146, 'alarm'], [702, 146, 'grafana'], [838, 146, 'log'], [974, 146, 'jaeger'], [470, 526, 'backup'], [702, 526, 'certificate'], [934, 526, 'guardrail']];
  F.PL = PL;
  F.map = function (id, o, f) {
    f = f || {}; var no = f.no || [], s = '', has = function (g) { return no.indexOf(g) < 0; }, base = op(o, { now: [] }), fo = f.field || function () { return base; }, so = f.stage || fo;
    s += part('<g class="own"><path d="M156,' + LY + ' H1130" stroke="#fff" stroke-width="16" stroke-linecap="round"/><path d="M156,' + LY + ' H1130" stroke="#BFD0EC" stroke-width="10" stroke-linecap="round"/></g>', f.way ? op(f.way) : base);
    ['build', 'run', 'watch', 'protect'].forEach(function (g, j) { if (!has(g)) return; var q = F.FIELD[g], G = F.GR[j];
      var w0 = fo(g); if (w0.on > 0) s += part('<rect class="own" x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="18" fill="#F7F9FD" stroke="#C3CEE2" stroke-width="2" stroke-dasharray="8 7"/>', op({ on: 0, off: w0.on + w0.wait }));
      s += part(hl(q[0], q[1], q[2], q[3], 18) + '<rect class="own" x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="18" fill="#fff"/><rect class="own" x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="18" fill="' + G[1] + '" fill-opacity=".09" stroke="' + G[1] + '" stroke-width="2.200"/>' + (j < 2 ? X0(q[0] + 16, q[1] + 32, G[0], 24, 'start', 750, G[1]) : X0(q[0] + 20, q[1] + 70, G[0], 26, 'start', 750, G[1])), op(fo(g)));
      if (j < 2) s += part('<path class="own" d="M' + (q[0] + 2) + ',' + LY + ' H' + (q[0] + q[2] - 2) + '" stroke="#BFD0EC" stroke-width="10"/>', op(fo(g), { now: [] }));
      G[2].forEach(function (i) { var p = PL[i]; s += part(k.known(p[2], p[0], p[1], 50) + X0(p[0], p[1] + 50, F.NAMES[i], 20, 'middle', 650) + F.lamp(id, i, p[0] + 28, p[1] - 23, 14, 1), op(so(g), { now: [] })); }); });
    // the two ends
    s += part(hl(90, 264, 138, 136, 14) + '<rect class="own" x="90" y="264" width="138" height="136" rx="14" fill="#fff" fill-opacity=".92"/>' + X0(158, 288, 'Felix', 23, 'middle', 700) + '<g class="own"><rect x="106" y="308" width="104" height="66" rx="8" fill="#fff" stroke="#46536E" stroke-width="6"/><path d="M92,380 h132 l-8,11 h-116 z" fill="#A9B2C4" stroke="#8792A8" stroke-width="1.400" stroke-linejoin="round"/><path d="M120,326 h42 M120,340 h64 M120,354 h34" stroke="#BFD0EC" stroke-width="5" stroke-linecap="round"/></g>', f.home ? op(f.home) : base);
    s += part(hl(1058, 264, 134, 136, 14) + '<rect class="own" x="1058" y="264" width="134" height="136" rx="14" fill="#fff" fill-opacity=".92"/>' + X0(1126, 288, 'Visitors', 23, 'middle', 700) + F.man(1092, 350, 62, '#6C8FC9') + F.man(1160, 350, 62, '#6C8FC9') + F.man(1126, 344, 76, '#3F6DB5'), f.user ? op(f.user) : base);
    if (f.count !== 0) s += part('<rect class="sheet" x="96" y="484" width="128" height="122" rx="16"/>' + X0(160, 588, 'of 14 pass', 20, 'middle', 600, C.MUT), base) + F.roll(id + 'n', 160, 552, F.N14, 58, base, { a: 'middle', c: INK });
    return '<defs><clipPath id="' + id + 'cl"><rect x="80" y="92" width="1120" height="566"/></clipPath></defs><g id="' + id + 'v"><g clip-path="url(#' + id + 'cl)"><g id="' + id + 'cam">' + s + '</g></g></g>';
  };
  // into a field and back. n, w: where the camera goes in; m, u: where it comes back
  F.dive = function (id, g, n, w, m, u) { var q = F.FIELD[g], V = [[q[0], q[1], q[2], q[3]], [84, 96, 1112, 550]];
    return function (j, mv) {
      if (j < n) { k.cam(id, false, [[0, null]]); k.see(id + 'v', 1); return; }
      if (j === n && mv) { var a = L(n, w, 0); k.cam(id, mv, [[0, null], [a, null], [a + 900, V]]); k.fly(id + 'v', mv, [[0, [0, 0], 1], [a + 560, [0, 0], 1], [a + 860, [0, 0], 0]]); return; }
      if (j < m) { k.cam(id, false, [[0, V]]); k.see(id + 'v', 0); return; }
      if (j === m && mv) { var b = L(m, u, 0); k.cam(id, mv, [[0, V], [b, V], [b + 800, null]]); k.fly(id + 'v', mv, [[0, [0, 0], 0], [b, [0, 0], 0], [b + 260, [0, 0], 1]]); return; }
      k.cam(id, false, [[0, null]]); k.see(id + 'v', 1); }; };
  // the new greeting on its way: a violet card
  F.tokD = function (z) { z = z || 1; return '<g class="own" transform="scale(' + z + ')"><path d="M-24,-17 H24 a6,6 0 0 1 6,6 V9 a6,6 0 0 1 -6,6 H-6 L-14,23 V15 H-24 a6,6 0 0 1 -6,-6 V-11 a6,6 0 0 1 6,-6 z" fill="' + C.NEW + '" stroke="#fff" stroke-width="2.600"/><path d="M-18,-6 H18 M-18,4 H8" stroke="#fff" stroke-width="3.600" stroke-linecap="round"/></g>'; };
  F.tok = function (id, o, z) { return F.g(id, F.tokD(z), o); };

  // ---- three columns for the detail of a group
  F.CX = [96, 466, 836]; F.CW = 348;
  F.col = function (i, no, icon, name, on, off, now) { var x = F.CX[i], w = F.CW, y = 104, h = 536;
    return F.box(x, y, w, h, { on: on[0], off: off, now: now || [], wait: on[1] }) + part(k.known(icon, x + 40, y + 40, 46) + X0(x + 74, y + 49, name, 25, 'start', 750) + F.lampD(x + w - 34, y + 39, 18, no, 'off') + '<path d="M' + (x + 18) + ',' + (y + 74) + ' h' + (w - 36) + '" stroke="#DCE4F1" stroke-width="2"/>', op({ on: on[0], off: off, wait: on[1] })); };
  F.pale = function (i, no, off) { var x = F.CX[i]; return part('<rect class="own" x="' + x + '" y="104" width="' + F.CW + '" height="536" rx="16" fill="#F7F9FD" stroke="#C3CEE2" stroke-width="2" stroke-dasharray="8 7"/>' + F.lampD(x + F.CW / 2, 372, 26, no, 'off'), op(off)); };

  // ---- a program that stands in for a real thing
  F.stand = function (x, y, w, a, b, o) { return part(hl(x, y, w, 84, 13) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="84" rx="13" fill="#F6F3EC" stroke="#B9A57F" stroke-width="2" stroke-dasharray="8 6"/>' + k.known('python', x + 38, y + 42, 46) + M0(x + 72, y + 37, a, 21, 'start', 650) + X0(x + 72, y + 65, b, 20, 'start', 600, C.MUT), op(o)); };

  // ---- the cluster of the shop: two copies and Redis. 560 x 250. f: { redis: 'on' | 'off', w }
  F.shop = function (id, x, y, w, h, o, f) {
    f = f || {}; var cw = (w - 60) / 2, rh = Math.min(76, (h - 82) / 2), y1 = y + 46, y2 = y1 + rh + 24, rx = x + w / 2 - cw / 2, one = function (q) { return op(o, q || {}); };
    var s = part(hl(x, y, w, h, 18) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.200"/>' + k.known('cluster', x + 30, y + 27, 32) + X0(x + 54, y + 35, 'Cluster', 22, 'start', 700), op(o));
    [0, 1].forEach(function (i) { var cx = x + 20 + i * (cw + 20) + cw / 2; s += part('<path class="own" d="M' + cx + ',' + (y1 + rh) + ' v12 H' + (x + w / 2) + ' v12" fill="none" stroke="#9DB2D3" stroke-width="4"/>', one({ now: [] })) + F.crate(x + 20 + i * (cw + 20), y1, cw, rh, 'Shop', 'bookshop', C.SHOP, one({ now: f.copies || [] })); });
    s += part(hl(rx, y2, cw, rh, 9) + '<g id="' + id + '-off" opacity="0"><rect class="own" x="' + rx + '" y="' + y2 + '" width="' + cw + '" height="' + rh + '" rx="9" fill="#F9E5DF" stroke="' + C.BAD + '" stroke-width="2.600" stroke-dasharray="8 7"/>' + X0(rx + cw / 2, y2 + rh / 2 + 8, 'No Redis', 23, 'middle', 700, C.BADT) + '</g><g id="' + id + '-on">' + k.crate(rx, y2, cw, rh, 'Redis', { c: '#9C5148', sign: 'redis', fs: 23 }) + '</g>', one({ now: f.redis || [] }));
    F.rx = [rx, y2, cw, rh]; return s; };
  F.redis = function (id, start, moves) { return O.life(id + '-', ['on', 'off'], start, moves); };
  // orders as squares in one row, one for each second: list = 'gggbbb'. id + i; each comes at its time
  F.orders = function (x, y, n, z, kind, o, gap, from) { var s = '', i; for (i = 0; i < n; i++) s += part('<g class="own"><rect x="' + (x + ((from || 0) + i) * (z + 5)) + '" y="' + y + '" width="' + z + '" height="' + z + '" rx="5" fill="' + (kind === 'bad' ? C.BAD : C.OK) + '"/>' + (kind === 'bad' ? '<path d="M' + (x + ((from || 0) + i) * (z + 5) + z * .3) + ',' + (y + z * .3) + ' l' + z * .4 + ',' + z * .4 + ' m0,' + -z * .4 + ' l' + -z * .4 + ',' + z * .4 + '" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>' : '') + '</g>', op(o, { wait: typeof o.wait === 'string' ? L(o.on, o.wait, 0) + i * (gap || 60) : (o.wait || 0) + i * (gap || 60) })); return s; };
  // the sheet with the expectation. rows = [[text, options], ...]
  F.sheet = function (x, y, w, h, title, o, rows, rh) { rh = rh || 56; return part(hl(x, y, w, h, 12) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#FFFDF7" stroke="#CDB07B" stroke-width="2"/>' + X0(x + 24, y + 40, title, 25, 'start', 750) + '<path d="M' + (x + 20) + ',' + (y + 56) + ' h' + (w - 40) + '" stroke="#E3D3B0" stroke-width="2"/>', op(o))
    + rows.map(function (q, i) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y + 64 + i * rh) + '" width="' + (w - 24) + '" height="' + (rh - 6) + '" rx="9"/><circle class="own" cx="' + (x + 40) + '" cy="' + (y + 61 + (i + .5) * rh) + '" r="16" fill="#2C4273"/><text class="own" x="' + (x + 40) + '" y="' + (y + 68 + (i + .5) * rh) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + X0(x + 68, y + 69 + (i + .5) * rh, q[0], 23, 'start', 650), op(q[1])); }).join(''); };
  // the page of Felix on GitHub. card: one folder with its sign and its result
  F.repo = function (x, y, w, name, icon, o, f) { f = f || {}; return part(hl(x, y, w, f.h || 62, 10) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + (f.h || 62) + '" rx="10" fill="#fff" stroke="#C6D1E4" stroke-width="1.800"/>' + k.known(icon, x + 32, y + 31, 36) + X0(x + 60, y + 39, name, 22, 'start', 650, '#1F2328') + k.tick(x + w - 26, y + 31), op(o)); };
  F.hub = function (x, y, w, h, o, right) { return part(hl(x, y, w, h, 16) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="#C6D1E4" stroke-width="2"/><path d="M' + (x + 1) + ',' + (y + 52) + ' V' + (y + 14) + ' a13,13 0 0 1 13,-13 H' + (x + w - 14) + ' a13,13 0 0 1 13,13 V' + (y + 52) + ' Z" fill="#F1F4F9"/><path d="M' + x + ',' + (y + 52) + ' h' + w + '" stroke="#C6D1E4" stroke-width="1.600"/></g>' + k.logo('github', x + 34, y + 27, 30) + X0(x + 60, y + 35, 'felix', 24, 'start', 700, '#1F2328') + (right ? X0(x + w - 22, y + 35, right, 21, 'end', 600, '#59636E') : ''), op(o)); };
  F.REPOS = [['test-docker', 'docker'], ['test-helm', 'helm'], ['try-prometheus', 'prometheus'], ['first-cluster', 'cluster'], ['try-terraform', 'terraform'], ['argo-demo', 'argo'], ['log-search', 'log'], ['pipeline-test', 'pipeline']];

  // ---- a flat clock with the seconds: (x, y) = its middle
  F.clock = function (id, x, y, r, list, o) { var s = '', i; for (i = 0; i < 12; i++) { var a = i * Math.PI / 6; s += '<path d="M' + (x + Math.sin(a) * r * .84).toFixed(1) + ',' + (y - Math.cos(a) * r * .84).toFixed(1) + ' L' + (x + Math.sin(a) * r * .94).toFixed(1) + ',' + (y - Math.cos(a) * r * .94).toFixed(1) + '" stroke="#8794AE" stroke-width="2.600" stroke-linecap="round"/>'; }
    return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + (r + 8) + '"/><g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="#2C4273" stroke-width="4.500"/>' + s + '</g>' + X0(x, y + r * .56, 'seconds', 19, 'middle', 600, C.MUT), op(o)) + F.roll(id, x, y + r * .2, list, r * .62, Object.assign({}, o, { now: [] }), { a: 'middle', c: '#1F3A78' }); };

  // ---- the chair of the comparison, in soft 3D. Its parts: 'l0' to 'l3' (legs, from the back to the front), 'seat', 'back'
  var WD = { t: '#DDBF98', l: '#C49F72', r: '#A98357' }, WL = { t: '#CFAE84', l: '#B58F62', r: '#987549' }, LEG = [[-15, 11], [11, 11], [-15, -15], [11, -15]];
  K.Leg68 = function (x, y, o) { var q = LEG[o.i]; return P.box(x, y, q[0], q[0] + 4, q[1], q[1] + 4, 0, 25, WL); };
  K.Seat68 = function (x, y) { return P.box(x, y, -17, 17, -17, 17, 25, 29, WD, { R: 2, f: 1 }); };
  K.Back68 = function (x, y) { return P.box(x, y, -15, -11, 11, 15, 29, 62, WL) + P.box(x, y, -11, 11, 12, 14, 34, 40, WD) + P.box(x, y, -11, 11, 12, 14, 46, 58, WD) + P.box(x, y, 11, 15, 11, 15, 29, 62, WL); };
  K.Chair68 = function (x, y) { var s = P.shadow(x, y, -17, 17, -17, 17), i; for (i = 0; i < 4; i++) s += K.Leg68(x, y, { i: i }); return s + K.Seat68(x, y) + K.Back68(x, y); };
  K.Bench68 = function (x, y, o) { o = o || {}; var U = o.U || 70, V = o.V || 24, s = P.shadow(x, y, -U, U, -V, V); [[-U + 4, V - 9], [U - 9, V - 9], [-U + 4, -V + 4], [U - 9, -V + 4]].forEach(function (p) { s += P.box(x, y, p[0], p[0] + 5, p[1], p[1] + 5, 0, 26, { t: '#E9DDCD', l: '#C9B79E', r: '#AF9B80' }); }); return s + P.box(x, y, -U, U, -V, V, 26, 31, { t: '#EFE5D7', l: '#D6C5AF', r: '#C0AD95' }, { R: 2, f: 1 }); };
  // the small practice pieces: 0 a cut, 1 a hole, 2 a joint, 3 a smooth piece
  K.Bit68 = function (x, y, o) { var i = o.i, s = P.shadow(x, y, -10, 10, -6, 6); if (i === 0) return s + P.box(x, y, -10, -1, -6, 6, 0, 8, WD) + P.box(x, y, 1, 10, -6, 6, 0, 8, WD); if (i === 1) { var p = Q(x, y, 0, 0, 8); return s + P.box(x, y, -10, 10, -6, 6, 0, 8, WD) + '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="2.900" fill="#6E5233"/>'; } if (i === 2) return s + P.box(x, y, -10, 0, -6, 6, 0, 8, WD) + P.box(x, y, 0, 10, -2, 2, 0, 8, WL); return s + P.box(x, y, -10, 10, -6, 6, 0, 4, WD); };
  // flat signs of the three tools: saw, plane, glue
  F.toolD = function (n, x, y, z) { var g = { saw: '<path d="M-20,-4 L16,-10 L16,4 L-20,4 Z" fill="#D5DDE9" stroke="#46536E" stroke-width="1.800" stroke-linejoin="round"/><path d="M-20,4 l3,4 3,-4 3,4 3,-4 3,4 3,-4 3,4 3,-4 3,4 3,-4 3,4 3,-4" fill="none" stroke="#46536E" stroke-width="1.800" stroke-linejoin="round"/><path d="M15,-12 h10 q5,0 5,6 v8 q0,6 -5,6 h-10 z M20,-6 h3 v8 h-3 z" fill="#A9744F" fill-rule="evenodd" stroke="#6E4A30" stroke-width="1.600"/>',
      plane: '<path d="M-26,4 h52 v8 h-52 z" fill="#C49F72" stroke="#6E4A30" stroke-width="1.800" stroke-linejoin="round"/><path d="M-2,4 L8,-12 l5,2 L6,4 z" fill="#D5DDE9" stroke="#46536E" stroke-width="1.800" stroke-linejoin="round"/><path d="M-20,4 q-1,-9 5,-9 q6,0 5,9 z M14,4 q0,-10 5,-10 q5,0 3,10 z" fill="#A9744F" stroke="#6E4A30" stroke-width="1.600"/>',
      glue: '<path d="M-12,-4 h24 v14 q0,4 -4,4 h-16 q-4,0 -4,-4 z" fill="#F4F7FC" stroke="#46536E" stroke-width="1.800"/><path d="M-12,-4 q12,-6 24,0" fill="#E9D8A8" stroke="#46536E" stroke-width="1.800"/><path d="M3,-6 L12,-24" stroke="#A9744F" stroke-width="4" stroke-linecap="round"/>' }[n]; return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')">' + g + '</g>'; };
})();
