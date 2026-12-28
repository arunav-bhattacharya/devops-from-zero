/* Steps 2 to 5: one request with no answer, the four workers, the time limit, the two places for the cure. The output of each terminal is real (redo/brief/runs/d58/film.log). */
(function () {
  var k = KIT, S = k.S, M = k.mesh, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, T20 = 'font-size:20px;font-weight:600', each = k.each;
  var RED = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }, OK = function (s) { return '<tspan fill="#7FD3A2">' + s + '</tspan>'; };

  // step 2: the three programs, then copy B gives no answer, and its health page says ok
  S[2] = function () {
    k.dir = 'wheelhouse';
    var s = '', y = function (i) { return 470 + i * 34; }, YA = 112, YB = 252, TX = 96, tw = 1064, bl = function (d, o) { return part('<g class="own"><path d="' + d + '" fill="none" stroke="#9DB0D0" stroke-width="3.400" stroke-linecap="round"/></g>', KP(o)); };
    s += '<g id="y2t">' + t.who('Tom', 146, 196, 1.05, { on: 0, now: ['1@tom'] }) + '</g>';
    s += '<g id="y2">' + bl('M480,214 H548', { on: 2, off: 3, wait: '@second' }) + bl('M480,214 H516 V158 H548 M516,214 V298 H548', { on: 3, wait: '@copy' }) + bl('M802,158 H872', { on: 3, wait: '@reads' }) + bl('M802,298 H872', { on: 3, wait: '@reads' });
    s += M.app(230, 160, 250, 108, 'Wheelhouse', { on: 1, now: ['1@wheelhouse', '2@shop'], wait: '@shop' }, { sign: 'wheelhouse', fs: 23 }) + t.txt(355, 300, 'A shop for bicycle parts', { on: 1, off: 5, wait: '@sells' }, { a: 'middle', c: 'k', s: 'font-size:21px' });
    s += M.app(552, YA, 250, 92, 'Copy A', { on: 3, now: ['3@copy'], wait: '@copy' }, { sign: 'python', c: M.C.delivery, sub: 'delivery-a' }) + M.app(552, YB, 250, 92, 'Copy B', { on: 3, now: ['3@copy#2', '5@copy', '7@copy'], wait: '@copy#2' }, { sign: 'python', c: M.C.delivery, sub: 'delivery-b' });
    s += M.app(552, 168, 250, 100, 'Delivery service', { on: 2, off: 3, now: ['2@delivery#2'], wait: '@second' }, { sign: 'python', c: M.C.delivery, fs: 20 });
    s += M.timetable(876, YA, 190, 92, 'Thursday', { on: 3, now: ['3@timetable'], wait: '@timetable' }) + M.timetable(876, YB, 190, 92, 'Thursday', { on: 3, now: ['3@timetable', '4@timetable', '8@timetable'], wait: '@timetable+300' }) + M.pause(1064, YB + 8, 24, { on: 4, now: ['4@pause'], wait: '@stops' }) + '</g>';
    s += t.term(TX, 402, 1088, 234, 'Terminal', { on: 4, now: [], wait: 420 });
    s += t.cmd(TX + 12, y(0), tw, '$ docker compose up -d --wait', { on: 4, off: 5, now: ['4@starts'], wait: '@starts' }) + t.cmd(TX + 12, y(1), tw, ' Container wheelhouse-delivery-a-1 ' + OK('Healthy'), { on: 4, off: 5, now: [], wait: '@laptop' }) + t.cmd(TX + 12, y(2), tw, ' Container wheelhouse-delivery-b-1 ' + OK('Healthy'), { on: 4, off: 5, now: [], wait: '@laptop+160' });
    s += t.cmd(TX + 12, y(3), tw, '$ docker compose pause timetable-b', { on: 4, off: 5, now: ['4@stops'], wait: '@stops' }) + t.cmd(TX + 12, y(4), tw, ' Container wheelhouse-timetable-b-1 Paused', { on: 4, off: 5, now: [], wait: '@pause' });
    s += t.typ('c2a', TX + 12, y(0), tw, '$ curl -m 10 localhost:8002/day', { on: 5, now: ['5@asks'], wait: 0 }, L(5, '@asks', 0) - 200, 46) + t.cmd(TX + 12, y(1), tw, 'curl: (28) Operation timed out after 10010 milliseconds with ' + RED('0 bytes received'), { on: 6, now: ['6@byte'], wait: '@not' }, 1);
    s += t.cmd(TX + 12, y(2) + 14, tw, '$ curl localhost:8002/health', { on: 7, now: ['7@health'], wait: '@asks' }) + t.cmd(TX + 12, y(3) + 14, tw, 'ok', { on: 7, now: ['7@ok'], wait: '@ok' });
    s += M.clock('k2', 1142, 474, 27, { on: 5, wait: '@limit' }, { c: '#B4553F', dark: 1 }) + k.roll('n2', 1100, 484, ['0 s', '2 s', '4 s', '6 s', '8 s', '10 s'], 25, { on: 5, wait: '@limit' }, { c: '#E9EBEE' });
    s += M.light(552, 356, 'Health page: ok', { on: 7, now: ['7@ok', '8@light'], wait: '@ok' }) + M.light(790, 356, '/day: no answer in 10 s', { on: 6, now: ['8@timetable'], wait: '@not' }, 1);
    s += M.call('q2');
    return k.typed({ s: s, dy: 0, go: each(8, function (n, mv) {
      ['y2', 'y2t'].forEach(function (g) { if (mv && n === 4) k.fly(g, mv, [[0, [0, 120], 1, 'cubic-bezier(.45,0,.2,1)'], [520, [0, 0], 1]]); else k.fly(g, false, [[0, [0, n < 4 ? 120 : 0], 1]]); });
      var u = n === 5 ? L(5, '@limit', 0) : 0, v = n === 6 ? L(6, '@not', 0) : 0;
      if (n === 5) { M.clockTo('k2', mv, [[u, 0], [u + 1900, .5]]); k.rollTo('n2', 6, mv, 0, [[u + 760, 1], [u + 1500, 2]]); } else if (n === 6) { M.clockTo('k2', mv, [[0, .5], [Math.max(700, v - 100), 1]]); k.rollTo('n2', 6, mv, 2, [[200, 3], [Math.max(400, v * .55), 4], [Math.max(700, v - 100), 5]]); } else { M.clockTo('k2', false, [[0, n > 6 ? 1 : 0]]); k.rollTo('n2', 6, false, n > 6 ? 5 : 0); }
      if (n === 5) { u = L(5, '@limit', 0) - 700; M.callTo('q2', mv, [{ at: Math.max(200, u), to: 'M677,430 V350', ms: 400, s: 'go' }, { at: Math.max(700, u + 500), to: 'M677,350 V298 H838', ms: 600, s: 'go' }, { at: Math.max(1400, u + 1200), s: 'wait' }]); }
      else if (n === 6) M.callTo('q2', mv, [{ at: 0, to: 'M838,298 H838.5', ms: 60, s: 'wait' }, { at: v, s: 'bad' }]);
      else if (n === 7) { u = L(7, '@asks', 0); v = L(7, '@once', 0); M.callTo('q2', mv, [{ at: u + 200, to: 'M677,430 V318', ms: 500, s: 'go' }, { at: Math.max(u + 900, v), to: 'M677,318 V430', ms: 500, s: 'ok' }, { at: Math.max(u + 1600, v + 700), off: 1 }]); }
      else M.callOff('q2'); }) }, 8);
  };

  // the counter with its four workers and the two copies: steps 3 and 18. f.env: Envoy stands between them
  var SX = 200, SY = 104, view = function (id, f) {
    var s = '', q = { on: 0, now: [] }, a = f.a || q, b = f.b || q, i, d = '';
    if (f.env) { for (i = 0; i < 4; i++) d += 'M552,' + k.WK(SX, SY, i)[1] + ' L644,256 '; d += 'M806,240 L856,176 M806,272 L856,332'; } else for (i = 0; i < 4; i++) d += 'M552,' + k.WK(SX, SY, i)[1] + ' L856,176 M552,' + k.WK(SX, SY, i)[1] + ' L856,332 ';
    s += part('<g class="own"><path d="' + d + '" fill="none" stroke="#C3D1E8" stroke-width="2.200"/></g>', KP({ on: f.at || 0, wait: f.atw || 0 }));
    s += k.shop(id, SX, SY, { on: 0 }, f.o2, f.now) + (f.env ? M.proxy(646, 214, 160, 84, f.env) : '') + M.app(858, 130, 168, 92, 'Copy A', a, { c: M.C.delivery }) + M.app(858, 286, 168, 92, 'Copy B', b, { c: M.C.delivery }) + part('<path d="M1028,176 h20 M1028,332 h20" stroke="#9DB0D0" stroke-width="3"/>', KP(Object.assign({}, a, { now: [] }))) + M.timetable(1050, 130, 134, 92, 'Thursday', Object.assign({}, a, { now: [] })) + M.timetable(1050, 286, 134, 92, 'Thursday', Object.assign({}, b, { now: f.nowT || [] })) + M.pause(1180, 290, 20, Object.assign({}, b, { now: [] }));
    return s;
  };
  var W = function (i) { return [552, k.WK(SX, SY, i)[1]]; }, IN = function (i) { return 'M110,' + W(i)[1] + ' H224'; }, TO = function (i, c) { return 'M' + W(i) + ' L850,' + (c === 'a' ? 176 : 332); }, BACK = function (i, c) { return 'M850,' + (c === 'a' ? 176 : 332) + ' L' + W(i); };

  S[3] = function () {
    k.dir = 'wheelhouse';
    var s = '<g id="y3">' + view('w3', { at: 3, atw: 0, a: { on: 3, now: ['3@copy', '3@copy#2'], wait: 0 }, b: { on: 3, now: ['3@copy#2', '4@copy'], wait: 0 }, o2: function (i) { return { on: 1, wait: L(1, '@four', 0) - 200 + i * 170 }; }, now: ['1@shop'] }), y = function (i) { return 494 + i * 34; };
    s += part(text(600, 236, 'One page = one worker', B) + text(600, 270, 'from its start to its end', { c: 'k' }), KP({ on: 2, off: 3, now: [], wait: '@worker' }));
    s += ['a', 'b', 'c', 'd'].map(function (q) { return M.call('q3' + q); }).join('') + '</g>';
    s += t.term(96, 424, 640, 212, 'Terminal', { on: 5, now: [], wait: 420 }) + t.cmd(108, y(0), 616, '$ python3 orders.py 20', { on: 5, now: ['5@twenty'], wait: 480 }) + t.cmd(108, y(1), 616, '20 orders, 5 sent, ' + RED('15 with no good answer'), { on: 5, now: ['5@five'], wait: '@five' }) + t.cmd(108, y(2), 616, 'time: 10.1 seconds', { on: 5, now: [], wait: '@wait' }) + t.cmd(108, y(3), 616, 'front page: no answer in 5 seconds', { on: 6, now: ['6@front'], wait: '@front' }, 1);
    // the twenty orders
    s += part(M.hl(760, 424, 424, 96, 12) + '<rect class="sheet" x="760" y="424" width="424" height="96" rx="12"/>' + text(784, 458, '20 orders', B), KP({ on: 5, now: ['5@five'], wait: '@orders' })) + t.txt(1160, 458, '5 sent', { on: 5, wait: '@five' }, { a: 'end', s: 'font-weight:650;fill:#2F7D55' }) + k.grid(784, 478, 20, 20, 18.900, '#C9D5E8', { on: 5, wait: '@orders' }) + k.grid(784, 478, 20, 20, 18.900, '#3F8F5F', { on: 5, wait: '@five' }, { pick: [0, 1, 2, 3, 4] }) + k.grid(784, 478, 20, 20, 18.900, '#C98F80', { on: 5, wait: '@wait' }, { pick: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19] });
    s += k.duoI('browser', 760, 540, 424, 'The front page', 'It needs no delivery day', { on: 6, now: ['6@front'], wait: 0 }, { c: 'k' }, { on: 6, wait: '@need' });
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      if (mv && n === 5) k.fly('y3', mv, [[0, [0, 110], 1, 'cubic-bezier(.45,0,.2,1)'], [520, [0, 0], 1]]); else k.fly('y3', false, [[0, [0, n < 5 ? 110 : 0], 1]]);
      var i, u, v, off = function (l) { l.forEach(function (q) { M.callOff('q3' + q); }); }, set = function (l) { [0, 1, 2, 3].forEach(function (j) { k.workerTo('w3', j, false, l); }); };
      if (n === 2) { u = L(2, '@needs', 0); v = Math.max(u + 1500, L(2, '@last', 0)); k.workerTo('w3', 0, mv, 'free', [[u + 400, 'busy'], [v, 'ok'], [v + 700, 'free']]); [1, 2, 3].forEach(function (j) { k.workerTo('w3', j, false, 'free'); }); M.callTo('q3a', mv, [{ at: u - 200, to: IN(0), ms: 500, s: 'go' }, { at: v, to: 'M224,186 H110', ms: 500, s: 'ok' }, { at: v + 700, off: 1 }]); off(['b', 'c', 'd']); return; }
      if (n === 3) { u = L(3, '@from', 0); v = Math.max(u + 900, L(3, '@answer', 0)); k.workerTo('w3', 0, mv, 'free', [[u - 500, 'busy'], [v + 550, 'ok'], [v + 1300, 'free']]); [1, 2, 3].forEach(function (j) { k.workerTo('w3', j, false, 'free'); }); M.callTo('q3a', mv, [{ at: u - 1000, to: IN(0), ms: 450, s: 'go' }, { at: u - 400, to: TO(0, 'a'), ms: 600, s: 'go' }, { at: v, to: BACK(0, 'a'), ms: 550, s: 'ok' }, { at: v + 1100, off: 1 }]); off(['b', 'c', 'd']); return; }
      if (n === 4) { [['a', '@copy'], ['b', '@next'], ['c', '@take'], ['d', '@so']].forEach(function (q, j) { u = L(4, q[1], 0) + (j ? 0 : -200) + (j === 3 ? 100 : 0); k.workerTo('w3', j, mv, 'free', [[u + 300, 'busy'], [u + 1050, 'wait']]); M.callTo('q3' + q[0], mv, [{ at: u, to: 'M' + W(j) + ' h1', ms: 60, s: 'go' }, { at: u + 350, to: TO(j, 'b').replace('850,332', (812 - j * 26) + ',' + (W(j)[1] + (332 - W(j)[1]) * (260 - j * 26) / 298)), ms: 600, s: 'go' }, { at: u + 1000, s: 'wait' }]); }); return; }
      if (n === 5) { u = L(5, '@same', 0); v = Math.max(u + 900, L(5, '@four', 0)); [0, 1, 2, 3].forEach(function (j) { k.workerTo('w3', j, mv, 'free', [[u + j * 60, 'busy'], [v + j * 140, 'wait']]); var at = [812 - j * 26, W(j)[1] + (332 - W(j)[1]) * (260 - j * 26) / 298]; M.callTo('q3' + 'abcd'[j], mv, [{ at: u + j * 60, to: TO(j, 'a'), ms: 420, s: 'go' }, { at: u + 460 + j * 60, to: BACK(j, 'a'), ms: 400, s: 'ok' }, { at: v - 350 + j * 140, to: 'M' + W(j) + ' L' + at, ms: 340, s: 'go' }, { at: v + 30 + j * 140, s: 'wait' }]); }); return; }
      if (n === 6) { set('wait'); [0, 1, 2, 3].forEach(function (j) { M.callTo('q3' + 'abcd'[j], false, [{ at: 0, p: [812 - j * 26, W(j)[1] + (332 - W(j)[1]) * (260 - j * 26) / 298], s: 'wait' }, { at: 200, to: 'M' + (812 - j * 26) + ',' + (W(j)[1] + (332 - W(j)[1]) * (260 - j * 26) / 298) + ' h.1', ms: 10 }]); }); return; }
      set('free'); off(['a', 'b', 'c', 'd']); }) };
  };

  // step 4: the line with no limit, a time that never ends, and a gate at one second
  S[4] = function () {
    var s = '', X0 = 262, G = 520, Y1 = 366, Y2 = 540, axis = function (y, o) { return part('<path d="M' + X0 + ',' + (y + 34) + ' H1184" stroke="#C3CAD8" stroke-width="2"/>', KP(o)); };
    var SH = { 13: D.k('if') + ' self.path == ' + D.s('"/order"') + ':', 14: '    ' + D.k('try') + ':', 15: '        answer = json.' + D.f('load') + '(' + D.f('urlopen') + '(DELIVERY + ' + D.s('"/day"') + '))    ' + D.c('# no time limit') };
    s += k.lines(96, 104, 1088, 'shop.py', SH, [[13], [14], [15, ['1@line']]], { on: 0 });
    s += part('<g class="own"><rect x="486" y="233" width="320" height="32" rx="7" fill="none" stroke="#7FB0FF" stroke-width="3"/></g>', KP({ on: 1, off: 3, wait: '@asks' }));
    s += t.tag('What to ask', 646, 304, { on: 1, off: 3, now: ['1@what'], wait: '@ask' }) + t.tag('How long to wait? Not a word', 960, 304, { on: 2, off: 3, now: ['2@long'], wait: '@long' });
    // no limit
    s += part(M.hl(96, Y1 - 32, 150, 64) + '<rect class="sheet" x="96" y="' + (Y1 - 32) + '" width="150" height="64" rx="12"/>' + k.known('person', 128, Y1, 38) + text(154, Y1 + 8, 'Worker', { s: 'font-size:22px;font-weight:650' }), KP({ on: 2, now: ['2@worker'], wait: '@so' }));
    s += axis(Y1, { on: 2, wait: '@so' }) + part('<g class="own" transform="translate(' + X0 + ' 0)"><g id="g4a"><rect x="0" y="' + (Y1 - 21) + '" width="922" height="42" fill="' + k.grad(['#EFC9BD', '#DDA28F']) + '"/></g></g>', KP({ on: 2, wait: '@so' })) + ['1 h', '2 h', '3 h'].map(function (q, i) { return t.txt(X0 + 270 + i * 280, Y1 + 62, q, { on: 2, wait: L(2, '@hours', 0) - 500 + i * 260 }, { a: 'middle', c: 'k' }); }).join('') + t.txt(X0 + 24, Y1 + 8, 'waits, and waits, and waits', { on: 2, wait: '@wait#2' }, { s: 'font-weight:650;fill:#7E3624' });
    // with a limit; this line has a scale of its own
    s += t.txt(1184, Y2 + 66, 'This line shows seconds, not hours', { on: 3, off: 5, wait: '@longest' }, { a: 'end', c: 'k' });
    s += part(M.hl(96, Y2 - 32, 150, 64) + '<rect class="sheet" x="96" y="' + (Y2 - 32) + '" width="150" height="64" rx="12"/>' + k.known('person', 128, Y2, 38) + text(154, Y2 + 8, 'Worker', { s: 'font-size:22px;font-weight:650' }), KP({ on: 3, now: ['4@worker', '5@worker'], wait: 0 })) + axis(Y2, { on: 3, wait: 0 });
    s += part('<g class="own" transform="translate(' + X0 + ' 0)"><g id="g4b"><rect x="0" y="' + (Y2 - 21) + '" width="' + (G - X0) + '" height="42" fill="' + k.grad(['#BFD3FB', '#8FB0EA']) + '"/></g></g>', KP({ on: 3, wait: 0 }));
    s += part('<g class="own"><path d="M' + X0 + ',' + (Y2 - 34) + ' v-10 H' + G + ' v10" fill="none" stroke="#2F6FD8" stroke-width="3" stroke-linejoin="round"/></g>', KP({ on: 3, wait: '@longest' })) + t.tag('Time limit', (X0 + G) / 2, Y2 - 72, { on: 3, now: ['3@limit'], wait: '@limit' }) + t.txt(G + 26, Y2 - 64, 'The longest time that a caller waits', { on: 3, off: 5, wait: '@longest' }, { c: 'k' });
    s += part('<g class="own"><rect x="' + (G - 6) + '" y="' + (Y2 - 44) + '" width="12" height="84" rx="5" fill="' + k.twoTone('#3F8F5F') + '"/></g>' + text(G, Y2 + 66, '1 s', { a: 'middle', s: 'font-weight:700;fill:#2F7D55' }), KP({ on: 4, now: [], wait: '@one' }));
    s += t.tag('The call stops', G + 118, Y2, { on: 4, off: 5, now: ['4@stops'], wait: '@stops' }) + part(M.hl(G + 24, Y2 - 26, 176, 52, 14) + '<rect class="sheet" x="' + (G + 24) + '" y="' + (Y2 - 26) + '" width="176" height="52" rx="11"/>' + text(G + 112, Y2 + 8, 'Error: too late', { a: 'middle', s: 'font-size:22px;font-weight:650;fill:#8E4636' }), KP({ on: 5, now: ['5@error'], wait: '@error' }));
    s += t.ar('M' + (G + 212) + ',' + Y2 + ' H' + (G + 262), [G + 274, Y2], { on: 5, now: [], wait: '@next' }, NAVY) + k.duoI('person', G + 284, Y2 - 47, 380, 'The next customer', 'The worker is free again', { on: 5, now: ['5@customer'], wait: '@next' }, {}, { on: 5, wait: '@have' });
    return { s: s, dy: 0, go: each(5, function (n, mv) { var u = n === 2 ? L(2, '@so', 0) + 300 : 0; M.anim('g4a', mv && n === 2, 'scaleX', n === 2 ? [[u, .02], [Math.max(u + 2600, L(2, '@hours', 0) + 900), 1]] : [[0, n > 2 ? 1 : .02]]); if (n === 4) { u = L(4, '@one', 0); M.anim('g4b', mv, 'scaleX', [[Math.max(0, u - 700), 0.02], [u + 500, 1]]); } else M.anim('g4b', false, 'scaleX', [[0, n > 4 || n === 3 ? 1 : .02]]); }) };
  };

  // step 5: a library in each app, or one helper beside each app
  S[5] = function () {
    var s = '', A = [['Shop', 'python', 'Python', '#3570A3', '#3D8F8A'], ['Payments', 'java', 'Java', '#B5562C', '#B07A2E'], ['Newsletter', 'nodejs', 'Node.js', '#4C8A45', '#8A5FA8']], X = [96, 672], Y = function (i) { return 186 + i * 154; };
    var app = function (x, i, o, w) { var a = A[i]; return part(M.hl(x, Y(i), w, 124) + '<rect class="sheet" x="' + x + '" y="' + Y(i) + '" width="' + w + '" height="124" rx="14"/>' + k.known(a[1], x + 46, Y(i) + 62, 58) + text(x + 88, Y(i) + 55, a[0], B) + text(x + 88, Y(i) + 89, a[2], { c: 'k' }), KP(o)); };
    s += k.num(112, 138, 1, { on: 1, wait: '@two' }) + t.txt(138, 146, 'In the app', { on: 1, wait: '@two' }, B) + t.txt(138 + k.tw2('In the app', 24, 650), 146, ': a library', { on: 2, wait: '@library' }, B) + k.num(688, 138, 2, { on: 1, wait: '@places' }) + t.txt(714, 146, 'Beside the app', { on: 1, wait: '@places' }, B) + t.txt(714 + k.tw2('Beside the app', 24, 650), 146, ': one helper', { on: 4, wait: '@helper' }, B);
    var hole = function (x, y, w, h, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#F6F8FC" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="8 7"/>' + text(x + w / 2, y + h / 2 + 9, '?', { a: 'middle', s: 'font-size:26px;font-weight:700;fill:#8EA3C6' }), KP(Object.assign({ now: [] }, o))); };
    [0, 1, 2].forEach(function (i) { var lx = X[0] + 262, o = L(2, '@library', 0) + i * 240;
      s += app(X[0], i, { on: 1, now: ['2@app'], wait: i * 120 }, 488) + hole(lx, Y(i) + 34, 204, 56, { on: 1, off: '2@library', wait: '@two' }) + hole(X[1] + 282, Y(i), 230, 124, { on: 1, off: '4@helper', wait: '@places' }) + part('<rect class="hl" x="' + (lx - 5) + '" y="' + (Y(i) + 29) + '" width="214" height="66" rx="14"/><g class="own"><rect x="' + lx + '" y="' + (Y(i) + 34) + '" width="204" height="56" rx="11" fill="' + k.twoTone(A[i][4]) + '"/><text x="' + (lx + 102) + '" y="' + (Y(i) + 70) + '" text-anchor="middle" style="font-size:22px;font-weight:650;fill:#fff">Library ' + (i + 1) + '</text></g>', KP({ on: 2, now: ['2@library', '3@different'], wait: o }));
      s += part('<g class="own"><rect x="' + (X[0] + 368) + '" y="' + (Y(i) - 17) + '" width="134" height="38" rx="19" fill="#FBEFEA" stroke="#C07F6E" stroke-width="1.800"/></g>' + M.tx(X[0] + 435, Y(i) + 9, 'New build', 21, '#8E3A26', 650, 'middle'), KP({ on: 3, now: [], wait: L(3, '@build', 0) + (i - 1) * 260 }));
      s += app(X[1], i, { on: 1, now: ['4@app', '5@app'], wait: 200 + i * 120 }, 264) + M.proxy(X[1] + 282, Y(i), 230, 124, { on: 4, now: ['4@helper', '5@same'], wait: L(4, '@helper', 0) + i * 220 }, { t: 'Helper', sign: 'k-proxy' }) + M.paper(X[1] + 494, Y(i) + 104, 1, { on: 5, now: ['5@settings'], wait: L(5, '@settings', 0) + i * 160 }); });
    return { s: s, dy: 0 };
  };
  k.view58 = view;
})();
