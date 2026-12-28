/* Steps 16 to 23: echo first, rm has no trash, the job done right, the softer way, when you need the star, the rules, the end. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = 'cubic-bezier(.45,0,.2,1)', BLUE = '#2F6FD8', PUR = '#7A5FB4', BAD = '#B4553F', GOOD = '#3F8F5F', GREY = '#7C879C', RED = { s: 'font-weight:650;fill:#8E3A26' }, GRN = { s: 'font-weight:650;fill:#2F7D55' }, SH = '/srv/bookshop', NM = ['app', 'config', 'logs', 'photos'];
  var ERR = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; };
  // the four folders of the shop in a row: name below the sign. tick: when a green tick comes
  var four = function (x, y, g, o, tick, z) { return NM.map(function (q, i) { return part('<rect class="hl" x="' + (x + i * g - 50) + '" y="' + (y - 36) + '" width="100" height="98" rx="13"/>' + k.folderSign(x + i * g, y, z || 60) + '<text class="mono" x="' + (x + i * g) + '" y="' + (y + (z || 60) * .42 + 25) + '" text-anchor="middle" style="font-size:22px;font-weight:650">' + q + '</text>', KP(o)) + (tick ? part(k.tick(x + i * g + 30, y - 20), KP(Object.assign({ now: [] }, tick))) : ''); }).join(''); };
  var card = function (x, y, w, h, inner, o, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="17"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + inner, KP(o)); };
  var key = function (x, y, s, w) { w = w || 58; return '<g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - 29) + '" width="' + w + '" height="58" rx="11" fill="#C9D3E3"/><rect x="' + (x - w / 2) + '" y="' + (y - 29) + '" width="' + w + '" height="52" rx="11" fill="#fff" stroke="#8896AE" stroke-width="1.8"/><text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" style="font-size:24px;font-weight:650;fill:#1F2A44">' + s + '</text></g>'; };
  var mono = function (x, y, s, z, c, a) { return '<text class="mono own" x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + z + 'px;font-weight:650;fill:' + (c || '#1F2A44') + '">' + s + '</text>'; };

  // step 16: echo in front of the line: the same list, and nothing starts
  S[16] = function () {
    k.shell = 'bash'; k.dir = 'bookshop';
    var s = '', X = 96, Z = 30, X2 = X + 4 * 18 + 30 + 14, y = function (i) { return 340 + i * 38; }, W = 620;
    s += k.cut('e16', X, 142, ['echo'], { z: Z, on: 3, wait: '@echo', c: { 0: GOOD }, now: { 0: ['3@echo', '4@echo'] } }).s;
    s += k.cut('c16', X2, 142, ['rm', '-rf', 'logs/old', '*'], { z: Z, on: 0, c: { 0: GREY, 1: GREY, 2: GREY, 3: BLUE }, now: { 0: ['1@rm', '4@rm'], 3: ['1@list'] }, star: { i: 3, at: [3, '@names'], names: NM, c: BAD, step: 260 } }).s;
    s += k.cutName('e16', 0, 'program', { on: 4, wait: '@but' }, GOOD) + k.cutName('c16', 0, 'a word', { on: 4, wait: '@word' }, GREY);
    s += t.term(X, 262, W, 176, 'Terminal', { on: 0, now: [] }) + t.typ('t16', X + 12, y(0), W - 24, '$ echo rm -rf logs/old *', { on: 5, now: ['5@jack'], wait: 0 }, 200, 44) + part(k.promptOnly(X + 12, y(0), 1), KP({ on: 0, off: 5, now: [] })) + t.cmd(X + 12, y(1), W - 24, 'rm -rf logs/old app config logs photos', { on: 5, now: ['5@answer', '6@list'], wait: '@answer' }) + part(k.promptOnly(X + 12, y(2), 1), KP({ on: 5, now: [], wait: '@photos' }));
    s += k.folder(740, 240, 444, 198, 'Test copy of the shop', { on: 0, now: ['5@test', '6@deleted'] }) + four(800, 344, 108, { on: 0, now: [] }, { on: 6, wait: '@deleted' }, 64);
    s += k.duoI('shell', X, 472, 350, 'The list comes first', 'Then rm starts', { on: 1, now: ['1@shell', '1@read'], wait: '@list' }, { c: 'k' }, { on: 1, wait: '@starts' }) + k.duoI('d3prog', 465, 472, 350, 'echo', 'Prints its arguments', { on: 2, now: ['2@echo'], wait: '@echo' }, { c: 'k' }, { on: 2, wait: '@prints' }) + k.duoI('d3prog', 834, 472, 350, 'rm', 'Does not start', { on: 4, now: ['4@rm'], wait: '@rm' }, { c: 'k' }, { on: 4, wait: '@start' });
    s += t.tag('This list is wrong: the shop is on it', 640, 612, { on: 6, now: ['6@wrong'], wait: '@wrong' });
    return k.typed({ s: s, dy: 0, go: k.each(6, function (n, mv) { k.cutGo('e16', n, mv); k.cutGo('c16', n, mv); }) }, 6);
  };

  // step 17: the laptop has a trash, rm has none; the backup of the night; the test without the f
  S[17] = function () {
    k.shell = 'bash'; k.dir = 'bookshop';
    var s = '', X = 96, W = 530, X2 = 654, HX = 96, y = function (i) { return 518 + i * 32; };
    s += t.win(X, 112, W, 196, 'On your laptop', 'laptop', { on: 1, now: ['2@laptop'], wait: '@look' }) + part('<g id="f17">' + k.fileSign(0, 0, 84) + '</g>', KP({ on: 1, now: [], wait: '@look' })) + part('<g id="b17">' + k.known('d3trash', X + 396, 222, 92) + '</g>', KP({ on: 2, now: ['2@trash'], wait: '@laptop' })) + t.txt(X + 396, 294, 'Trash', { on: 2, wait: '@laptop' }, { a: 'middle', s: 'font-size:22px;font-weight:600' });
    s += t.ar('M340,262 H226', [214, 262], { on: 2, now: [], wait: '@take' }, GOOD, { a: 180, w: 3.4, k: 1.3 }) + t.txt(276, 292, 'Take it back', { on: 2, wait: '@take' }, { a: 'middle', s: 'font-size:22px;font-weight:650;fill:#2F7D55' });
    s += t.win(X2, 112, W, 196, 'rm on the server', 'd3prog', { on: 1, now: ['1@rm', '3@rm'], wait: '@rm' }) + part('<g id="g17">' + k.fileSign(0, 0, 84) + '</g>', KP({ on: 1, now: [], wait: '@rm' }));
    s += part('<rect class="own" x="' + (X2 + 366) + '" y="176" width="116" height="92" rx="14" fill="#FBEAE4" stroke="' + BAD + '" stroke-width="2.200" stroke-dasharray="8 7"/>' + k.xmark(X2 + 424, 212) + text(X2 + 424, 252, 'No trash', { a: 'middle', s: 'font-size:22px;font-weight:650;fill:#8E3A26' }), KP({ on: 1, now: [], wait: '@trash' }));
    s += t.txt(X2 + 28, 208, 'Its name goes', { on: 3, wait: '@name' }, B) + t.txt(X2 + 28, 240, 'out of the folder', { on: 3, wait: '@folder' }, { c: 'k' }) + t.txt(X2 + 28, 284, 'No command brings it back', { on: 4, wait: '@back' }, RED);
    // the line of time
    s += card(HX, 324, 1088, 122, '<path class="own" d="M330,378 H1150" stroke="#A9B9D6" stroke-width="5" stroke-linecap="round"/>', { on: 4, now: ['4@backup'], wait: '@backup' }) + t.txt(HX + 26, 380, 'You need', { on: 4, wait: '@backup' }, B) + t.txt(HX + 26, 412, 'a backup', { on: 4, wait: '@backup' }, B);
    s += part(k.known('backup', 372, 378, 52), KP({ on: 4, now: [], wait: '@backup' })) + t.txt(372, 430, 'Night: backup', { on: 5, now: ['5@night'], wait: '@backup' }, { a: 'middle', s: 'font-size:22px;font-weight:600' });
    s += [0, 1, 2, 3].map(function (i) { var o = { on: 5, now: [], wait: L(5, '@photos', 0) - 200 + i * 130 }; return part(k.known('d3photo', 560 + i * 74, 378, 50, { state: 'dead' }), KP(o)); }).join('') + t.txt(671, 430, 'Today: new photos, lost', { on: 5, now: [], wait: '@today' }, { a: 'middle', s: 'font-size:22px;font-weight:650;fill:#8E3A26' });
    s += part(k.xmark(1016, 378).replace('<g', '<g') + text(1016, 430, 'Afternoon: rm', { a: 'middle', s: 'font-size:22px;font-weight:600' }), KP({ on: 5, now: [], wait: '@today' }));
    // the test without the f
    s += t.term(HX, 460, 720, 178, 'Test copy', { on: 6, now: [], wait: 0 }) + t.cmd(HX + 12, y(0) , 696, '$ rm -r logs/old *', { on: 6, now: ['6@leave'], wait: 0 }) + t.cmd(HX + 12, y(1) , 696, "rm: cannot remove 'logs/old': " + ERR('No such file or directory'), { on: 6, now: ['6@test'], wait: '@test' }, 1) + t.cmd(HX + 12, y(2) , 696, '$ ls', { on: 6, now: ['6@still'], wait: '@still' }) + part(k.promptOnly(HX + 12, y(3), 1), KP({ on: 6, now: [], wait: '@go' }));
    s += k.duo(836, 502, 348, 'Without the f', 'All four still go', { on: 6, off: '7@look', now: ['6@f', '7@protect'], wait: '@folders' }, '#C07F6E', RED) + k.duo(836, 502, 348, 'The look first', 'This protects the shop', { on: 7, now: ['7@look'], wait: '@look' }, '#7FA484', GRN);
    s = s.replace('<g id="b17">', '<g id="b17">');
    return { s: s, dy: 0, go: k.each(7, function (n, mv) { var a = [168, 214], b = [492, 214];
      if (n === 2 && mv) { var u = L(2, '@goes', 0), v = Math.max(u + 1100, L(2, '@take', 0)); k.fly('f17', mv, [[0, a, 1], [u, a, 1, E], [u + 760, b, .0], [v, b, 0], [v + 60, b, 1, E], [v + 860, a, 1]]); } else k.fly('f17', false, [[0, a, 1]]);
      var g = [X2 + 262, 214]; if (n === 3 && mv) { var w = L(3, '@takes', 0); k.fly('g17', mv, [[0, g, 1], [w, g, 1, E], [w + 800, [g[0] + 162, 214], 0]]); } else k.fly('g17', false, [[0, g, n < 3 ? 1 : 0]]); }) };
  };

  // step 18: pwd, ls, echo
  S[18] = function () {
    k.shell = 'bash'; k.dir = 'bookshop';
    var s = '', X = 96, W = 640, a = X + 12, w = W - 24, y = function (i) { return 188 + i * 40; }, R = 770, RW = 414, OFF = '4@echo';
    s += t.term(X, 112, W, 262, 'Terminal', { on: 0, now: [] }) + part(k.promptOnly(a, y(0), 1), KP({ on: 0, off: '2@pwd', now: [] })) + t.cmd(a, y(0), w, '$ pwd', { on: 2, off: OFF, now: ['2@pwd'], wait: '@pwd' }) + t.cmd(a, y(1), w, '/srv/bookshop', { on: 2, off: OFF, now: ['2@stands'], wait: '@stands' });
    s += t.typ('t18a', a, y(2), w, '$ ls logs', { on: 3, off: OFF, now: ['3@ls'], wait: 0 }, L(3, '@ls', 0), 48) + t.cmd(a, y(3), w, 'access.log  app.log  old-2026-09  old-2026-10', { on: 3, off: OFF, now: ['3@files', '3@folders'], wait: '@files' });
    s += t.typ('t18b', a, y(0), w, '$ echo rm -r logs/old*', { on: 4, now: ['4@echo'], wait: '@echo+260' }, L(4, '@echo', 0) + 500, 46) + t.cmd(a, y(1), w, 'rm -r logs/old-2026-09 logs/old-2026-10', { on: 5, now: ['5@answer'], wait: 0 }) + part(k.promptOnly(a, y(2), 1), KP({ on: 5, now: [], wait: '@two' }));
    s += part('<path class="own" d="M' + (a + 12 + 12 * 31) + ',' + (y(0) + 17) + ' l8,12 h-16 z" fill="#6FD39A"/><text class="own" x="' + (a + 12 + 12 * 31) + '" y="' + (y(0) + 52) + '" text-anchor="middle" style="font-size:22px;font-weight:650;fill:#8FD6A6">no space here</text>', KP({ on: 4, off: 5, now: [], wait: '@space' }));
    // three small steps with their ticks
    [['1', 'Where am I?', 'In bookshop', 2, '@pwd', '@correct'], ['2', 'What is there?', 'Two files, two old folders', 3, '@then', '@folders'], ['3', 'Which names?', 'Only the two old folders', 4, '@echo', 0]].forEach(function (q, i) { var yy = 112 + i * 89, b = i === 2 ? 5 : q[3];
      s += card(R, yy, RW, 82, '<g class="own"><circle cx="' + (R + 38) + '" cy="' + (yy + 41) + '" r="19" fill="#E3EAF6"/><text x="' + (R + 38) + '" y="' + (yy + 49) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#1F4FA8">' + q[0] + '</text></g>' + text(R + 74, yy + 35, q[1], B), { on: q[3], now: [q[3] + q[4]], wait: q[4] }) + t.txt(R + 74, yy + 66, q[2], { on: b, wait: i === 2 ? '@both' : q[5] }, { c: 'k', s: 'font-size:22px' }) + part('<circle class="own" cx="' + (R + 38) + '" cy="' + (yy + 41) + '" r="20" fill="#fff"/>' + k.tick(R + 38, yy + 41), KP({ on: b, now: [], wait: i === 2 ? '@right' : q[5] })); });
    // the shop is back
    s += k.folder(X, 400, 640, 232, 'bookshop', { on: 1, now: ['1@shop'], wait: '@puts' }) + four(186, 530, 154, { on: 1, now: [], wait: '@puts+300' }, { on: 1, wait: '@backup' }, 84);
    s += k.folder(R, 400, RW, 232, 'logs', { on: 1, now: ['1@old', '3@two'], wait: '@folders' }) + ['access.log', 'app.log', 'old-2026-09', 'old-2026-10'].map(function (q, i) { var cx = R + 108 + i % 2 * 198, cy = 474 + Math.floor(i / 2) * 88; return part((i < 2 ? k.fileSign : k.folderSign)(cx, cy, 52) + mono(cx, cy + 46, q, 21, 0, 'middle'), KP({ on: 1, now: i < 2 ? ['3@files'] : ['3@folders'], wait: '@folders' })); }).join('');
    return k.typed({ s: s, dy: 0, go: {} }, 5);
  };

  // step 19: the same line without echo; then two looks
  S[19] = function () {
    k.shell = 'bash'; k.dir = 'bookshop';
    var s = '', X = 96, W = 486, a = X + 12, w = W - 24, y = function (i) { return 184 + i * 37; }, x0 = a + 12 + 144, ST = { '/srv/bookshop': {}, app: { now: ['6@four'] }, config: { now: ['6@four'] }, logs: { now: ['5@logs', '6@four'] }, photos: { now: ['6@four'] } }, T = k.sideTree(ST), G = k.tree(['old-2026-09', 'old-2026-10'].map(function (q, i) { var p = T.at[SH + '/logs/' + q]; return [SH + '/logs/' + q, p.x, p.y, { on: 5, wait: '@gone', now: [] }, { state: 'pale' }]; }), { z: 48, fs: 21 });
    // the two old folders stand in groups of their own, so that they can go
    var ids = ['old-2026-09', 'old-2026-10'], n = T.nodes; ids.forEach(function (q, i) { var end = n.lastIndexOf('<g class="part', n.indexOf('>' + q + '</text>')), j = n.indexOf('data-off="', end); n = n.slice(0, j) + n.slice(j).replace(/data-off="\d+"/, 'data-off="5" data-offwait="' + Math.round(L(5, '@gone', 0) * k.RATE) + '"'); });
    s += T.lines + n + ids.map(function (q) { var p = T.at[SH + '/logs/' + q]; return part('<rect class="own" x="' + (p.x - 26) + '" y="' + (p.y - 21) + '" width="52" height="40" rx="8" fill="#F6F8FC" stroke="#A9B5CD" stroke-width="2" stroke-dasharray="7 6"/>' + text(p.x, p.y + 42, 'Gone', { a: 'middle', c: 'k', s: 'font-size:22px' }), KP({ on: 5, now: [], wait: '@gone' })); }).join('');
    s += ['app', 'config', 'logs', 'photos'].map(function (q, i) { var p = T.at[SH + '/' + q]; return part(k.tick(p.x + 26, p.y - 16), KP({ on: 6, now: [], wait: L(6, '@four', 0) + i * 160 })); }).join('') + ['access.log', 'app.log'].map(function (q) { var p = T.at[SH + '/logs/' + q]; return part(k.tick(p.x + 24, p.y - 16), KP({ on: 5, now: [], wait: '@files' })); }).join('');
    var LN = k.LINES['$ rm -r logs/old*'];
    s += t.term(X, 112, W, 292, 'Terminal', { on: 0, now: [] }) + part('<g id="n19">' + k.cmd(a, y(0), w, '') + '</g>' + k.promptOnly(a, y(0), 0) + '<g id="e19"><text class="mono term own" xml:space="preserve" x="' + x0 + '" y="' + (y(0) + 7) + '"><tspan fill="#3FD36B">echo</tspan></text></g><g id="r19"><text class="mono term own" xml:space="preserve" x="' + x0 + '" y="' + (y(0) + 7) + '">' + LN + '</text></g>', KP({ on: 1, now: ['1@line', '4@command'], wait: '@same' })) + part(k.promptOnly(a, y(0), 1), KP({ on: 0, off: '1@same', now: [] }));
    s += part(k.promptOnly(a, y(1), 1), KP({ on: 4, off: '5@logs', now: ['4@nothing'], wait: '@prints' })) + t.cmd(a, y(1), w, '$ ls logs', { on: 5, now: ['5@logs'], wait: '@logs' }) + t.cmd(a, y(2), w, 'access.log  app.log', { on: 5, now: ['5@files'], wait: '@files' }) + t.cmd(a, y(3), w, '$ ls', { on: 6, now: ['6@four'], wait: 0 }) + t.cmd(a, y(4), w, 'app  config  logs  photos', { on: 6, now: ['6@folders'], wait: '@folders' });
    s += card(X, 426, W, 94, key(X + 52, 473, '↑') + text(X + 100, 465, 'Arrow key up', B) + text(X + 100, 499, 'The same line comes back', { c: 'k' }), { on: 1, off: 3, now: ['1@arrow', '2@type'], wait: '@arrow' }) + k.duo(X, 536, W, 'No new typing', 'So no new space comes in', { on: 2, off: 4, now: ['2@space'], wait: '@space' }, '#7FA484');
    s += k.duo(X, 426, W, 'No option f', 'Jack wants to see each message', { on: 3, off: 5, now: ['3@option'], wait: 200 }, C.BLUE[1], {}, { on: 3, off: 5, wait: '@message' }) + k.duo(X, 536, W, 'No output', 'This is normal. He looks again', { on: 4, off: 6, now: ['4@normal'], wait: '@normal' }, C.BLUE[1]);
    s += k.duo(X, 426, W, 'In logs', 'The two files are still there', { on: 5, now: ['5@files'], wait: '@files' }, '#7FA484') + k.duoI('bookshop', X, 536, W, 'The shop is open', 'All four folders are there', { on: 6, now: ['6@shop'], wait: '@shop' }, GRN);
    return { s: s, dy: 0, go: k.each(6, function (n, mv) { if (n === 1 && mv) { var u = L(1, '@echo', 0); k.fly('e19', mv, [[0, [0, 0], 1], [u, [0, 0], 1], [u + 220, [0, 0], 0]]); k.fly('r19', mv, [[0, [60, 0], 1], [u + 200, [60, 0], 1, E], [u + 700, [0, 0], 1]]); } else { k.see('e19', n < 1); k.fly('r19', false, [[0, [n < 1 ? 60 : 0, 0], 1]]); } }) };
  };

  // step 20: a folder with the name trash, outside the shop
  S[20] = function () {
    k.shell = 'bash'; k.dir = 'bookshop';
    var s = '', X = 96, W = 520, a = X + 12, w = W - 24, y = function (i) { return 184 + i * 37; }, Y = [150, 276, 402, 528], TR = '/srv/trash', F = SH + '/logs/old-2026-11';
    var T = k.tree([['/srv', 920, Y[0], { on: 0 }], [SH, 806, Y[1], { on: 0, now: [] }], [TR, 1080, Y[1], { on: 2, wait: '@mkdir', now: ['2@trash', '5@deletes'] }], [SH + '/logs', 806, Y[2], { on: 0, now: ['1@logs'] }], [SH + '/logs/access.log', 700, Y[3], { on: 0 }, { file: 1 }], [SH + '/logs/app.log', 826, Y[3], { on: 0 }, { file: 1 }], [F, 966, Y[3], { on: 1, wait: '@new', now: ['1@old', '3@old', '6@folder'] }, { id: 'f20', line: { on: 1, off: '3@moves', wait: '@new' } }], [TR + '/old-2026-11', 1080, Y[2], { on: 99 }, { line: { on: 3, wait: '@into' } }]], { z: 62, fs: 23 }), P = T.at[F], D = [1080 - 966, Y[2] - Y[3]];
    s += T.s + part('<g id="q20"><g class="own"><circle cx="' + (P.x + 40) + '" cy="' + (P.y - 20) + '" r="17" fill="#C98A2B" stroke="#fff" stroke-width="2.500"/><text x="' + (P.x + 40) + '" y="' + (P.y - 11.500) + '" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#fff">?</text></g></g>', KP({ on: 1, off: 5, now: [], wait: '@sure' }));
    s += t.txt(976, 612, 'Who needs it?', { on: 1, off: 3, wait: '@who' }, { a: 'middle', c: 'k' });
    s += t.ar('M1004,' + (Y[2] + 6) + ' H866', [854, Y[2] + 6], { on: 4, off: 5, now: [], wait: '@brings' }, GOOD, { a: 180, dash: 1, w: 3.2, k: 1.3 }) + t.txt(936, Y[2] - 12, 'mv, back', { on: 4, off: 5, wait: '@brings' }, { a: 'middle', s: 'font-size:22px;font-weight:650;fill:#2F7D55' });
    s += t.term(X, 112, W, 218, 'Terminal', { on: 0, now: [] }) + part(k.promptOnly(a, y(0), 1), KP({ on: 0, off: '2@mkdir', now: [] })) + t.cmd(a, y(0), w, '$ mkdir /srv/trash', { on: 2, now: ['2@mkdir'], wait: '@mkdir' }) + t.cmd(a, y(1), w, '$ mv logs/old* /srv/trash', { on: 3, now: ['3@mv'], wait: '@mv' }) + t.cmd(a, y(2), w, '$ ls /srv/trash', { on: 3, now: [], wait: '@into+500' }) + t.cmd(a, y(3), w, 'old-2026-11', { on: 3, now: [], wait: '@into+900' });
    // one month, day by day
    s += card(X, 352, W, 138, text(X + 24, 392, 'One month', B) + text(X + 24, 426, 'Nobody asks', { c: 'k' }), { on: 5, now: ['5@month'], wait: '@nobody' }) + Array.from({ length: 30 }, function (_, i) { return part('<rect class="own" x="' + (X + 196 + i % 10 * 31) + '" y="' + (376 + Math.floor(i / 10) * 31) + '" width="26" height="26" rx="6" fill="#A9C5F3"/>', KP({ on: 5, now: [], wait: L(5, '@nobody', 0) + 200 + i * 45 })); }).join('') + t.txt(X + 24, 464, 'Then: delete', { on: 5, wait: '@deletes' }, { s: 'font-weight:650;fill:#8E3A26' });
    s += card(X, 508, W, 118, k.known('disk', X + 52, 566, 58) + text(X + 98, 548, 'The disk', B) + '<g class="own"><rect x="' + (X + 98) + '" y="566" width="390" height="30" rx="9" fill="#E3EAF6"/><path d="M' + (X + 107) + ',566 H' + (X + 338) + ' V596 H' + (X + 107) + ' a9,9 0 0 1 -9,-9 V575 a9,9 0 0 1 9,-9 z" fill="#8DA9D8"/><rect x="' + (X + 338) + '" y="566" width="60" height="30" fill="#D9866F"/></g>' + text(X + 488, 548, 'The folder is still there', { a: 'end', c: 'k', s: 'font-size:22px' }), { on: 6, now: ['6@disk'], wait: '@price' });
    return { s: s, dy: 0, go: k.each(6, function (n, mv) { var u = L(3, n === 3 ? '@moves' : 0, 0); ['f20', 'q20'].forEach(function (q) { if (n === 3 && mv) k.fly(q, mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 900, D, 1]]); else k.fly(q, false, [[0, n > 2 ? D : [0, 0], 1]]); }); }) };
  };

  // step 21: three questions
  S[21] = function () {
    var s = '', X = 142, W = 448, R = 676, RW = 508, H = 146, Y = [112, 288, 464];
    [['Only one file?', 'You know its name', '@one', 2, '@file'], ['Many files, same start?', 'old-..., old-..., old-...', '@same', 3, '@start'], ['The same job each month?', 'It comes back', '@month', 4, '@back']].forEach(function (q, i) { var y = Y[i], b = q[3];
      s += k.num(112, y + H / 2, i + 1, { on: 1, wait: L(1, '@three', 0) + i * 200 }) + card(X, y, W, H, text(X + 28, y + 64, q[0], { s: 'font-size:28px;font-weight:650' }) + text(X + 28, y + 102, q[1], { c: 'k' }), { on: 1, now: [b + q[4]], wait: L(1, '@three', 0) + i * 200 });
      s += t.ar('M' + (X + W + 12) + ',' + (y + H / 2) + ' H' + (R - 22), [R - 10, y + H / 2], { on: b, now: [], wait: '@then' }, NAVY, { w: 3.2, k: 1.3 }); });
    s += card(R, Y[0], RW, H, text(R + 28, Y[0] + 48, 'Its full name', { s: 'font-size:28px;font-weight:650' }) + mono(R + 28, Y[0] + 104, 'rm config/test.yaml', 25, '#1F4FA8'), { on: 2, now: ['2@name'], wait: '@write' }) + part(key(R + 424, Y[0] + 70, 'Tab', 92) + text(R + 424, Y[0] + 124, 'completes it', { a: 'middle', c: 'k', s: 'font-size:22px' }), KP({ on: 2, now: ['2@tab'], wait: '@tab' }));
    s += card(R, Y[1], RW, H, text(R + 28, Y[1] + 48, 'The star', { s: 'font-size:28px;font-weight:650' }), { on: 3, now: ['3@star'], wait: '@star' }) + part(mono(R + 28 + 78, Y[1] + 100, 'rm -r logs/old*', 26, '#1F4FA8'), KP({ on: 3, now: [], wait: '@star' })) + part(mono(R + 28, Y[1] + 100, 'echo', 26, '#2F7D55') + text(R + 28, Y[1] + 131, 'first', { s: 'font-size:22px;font-weight:650;fill:#2F7D55' }), KP({ on: 3, now: [], wait: '@echo' }));
    s += card(R, Y[2], RW, H, k.known('schedule', R + 62, Y[2] + H / 2, 72) + text(R + 116, Y[2] + 56, 'logrotate', { s: 'font-size:28px;font-weight:650' }) + text(R + 116, Y[2] + 104, 'Deletes old logs by a rule', { c: 'k' }), { on: 5, now: ['5@logrotate'], wait: '@tool' }) + part('<rect class="own" x="' + R + '" y="' + Y[2] + '" width="' + RW + '" height="' + H + '" rx="12" fill="#FBEAE4" stroke="' + BAD + '" stroke-width="2" stroke-dasharray="9 8"/>' + k.xmark(R + 150, Y[2] + H / 2) + text(R + 178, Y[2] + H / 2 + 8, 'Not by hand', RED), KP({ on: 4, off: 5, now: [], wait: '@hand' }));
    return { s: s, dy: 6 };
  };

  S[22] = function () {
    var s = k.dos([
      ['Run pwd first', 'Another folder, another result', 2, '@run', '@different'],
      ['Put echo before a line with a star', 'You read the list that rm gets', 3, '@put', '@read'],
      ['Put letters before the star: old*', 'A star alone takes each name', 4, '@put', '@alone']], [
      ['Use a space in a file name', 'old logs = two arguments', 5, '@use', '@two'],
      ['Type the f by habit', 'It hides a message that warns', 6, '@type', '@hides'],
      ['Wait for a question', 'zsh asks before a star, bash does not', 7, '@wait', '@asks']], { H: 146 });
    s += k.duo(652, 120, 532, 'On each server', 'Three things to do, three to avoid', { on: 1, off: 5, wait: '@rules' }, C.BLUE[1]);
    return { s: s, dy: 6 };
  };

  // step 23: the two lines, side by side, and the turn of the viewer
  S[23] = function () {
    var s = '', W = 356, X1 = 96, X2 = 470, X3 = 844, RW = 340, H = 372;
    var line = function (x, sp, o) { var z = 26, u = 15.6, w = (sp ? 17 : 16) * u + 28; return part('<g class="own"><rect x="' + (x + 24) + '" y="132" width="' + w + '" height="52" rx="11" fill="#2B313D"/>' + (sp ? '<rect x="' + (x + 38 + 15 * u + 1) + '" y="138" width="' + (u - 2) + '" height="40" rx="4" fill="#E0573C"/>' : '') + '<text class="mono" xml:space="preserve" x="' + (x + 38) + '" y="167" style="font-size:' + z + 'px;fill:#fff">rm -rf logs/old' + (sp ? ' *' : '*') + '</text></g>', KP(o)); };
    var row = function (x, i, q, c, o) { var y = 220 + i * 46, z = { bad: ['#FBE4DC', '#8E3A26'], good: ['#E3F3E8', '#1F5B3E'], none: ['#F1F4F9', '#7C879C'] }[c]; return part('<g class="own"><rect x="' + (x + 20) + '" y="' + (y - 21) + '" width="' + (W - 40) + '" height="42" rx="9" fill="' + z[0] + '"/></g>' + mono(x + 36, y + 8, q, 23, z[1]) + (c === 'bad' ? k.xmark(x + W - 46, y) : c === 'good' ? k.tick(x + W - 46, y) : ''), KP(Object.assign({ now: [] }, o))); };
    s += card(X1, 112, W, H, '', { on: 0, now: ['2@space'] }) + line(X1, 1, { on: 0, now: [] }) + ['logs/old'].concat(NM).map(function (q, i) { return row(X1, i, q, i ? 'bad' : 'none', { on: 2, wait: L(2, '@list', 0) + i * 160 }); }).join('') + t.txt(X1 + W / 2, 467, 'The shop is gone', { on: 2, wait: '@gone' }, { a: 'middle', s: 'font-weight:650;fill:#8E3A26' });
    s += card(X2, 112, W, H, '', { on: 0, now: ['3@space'] }) + line(X2, 0, { on: 0, now: [] }) + ['logs/old-2026-09', 'logs/old-2026-10'].map(function (q, i) { return row(X2, i, q, 'good', { on: 3, wait: L(3, '@two', 0) + i * 200 }); }).join('') + part('<circle class="own" cx="' + (X2 + W / 2) + '" cy="368" r="42" fill="#3F8F5F"/><path class="own" d="M' + (X2 + W / 2 - 19) + ',370 l13,13 l24,-28" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 3, now: [], wait: '@only' })) + t.txt(X2 + W / 2, 467, 'Only the old folders go', { on: 3, wait: '@only' }, { a: 'middle', s: 'font-weight:650;fill:#2F7D55' });
    s += part('<g transform="translate(' + X3 + ' 112)">' + k.rack(RW, 124, '', 'Server') + '</g>' + k.known('bookshop', X3 + 54, 197, 42) + text(X3 + 88, 205, 'Bookshop', B) + text(X3 + RW - 34, 205, 'Open', { a: 'end', s: 'font-weight:650;fill:#2F7D55' }), KP({ on: 3, now: [], wait: '@folders' }));
    s += k.duoI('shell', X3, 258, RW, 'The shell', 'First the names', { on: 4, now: ['4@shell'], wait: '@shell' }, {}, { on: 4, wait: '@names' }) + t.who('Jack', X3 + 46, 460, .9, { on: 5, now: ['5@jack'], wait: '@jack' }, {}, 0) + t.txt(X3 + 134, 424, 'Jack reads first', { on: 5, wait: '@reads' }, B) + t.txt(X3 + 134, 456, 'and then deletes', { on: 5, wait: '@deletes' }, { c: 'k' });
    s += part('<rect x="96" y="506" width="1088" height="124" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 576, 'Your turn', { s: 'font-size:28px;font-weight:650' }), KP({ on: 6, wait: 0 })) + k.num(300, 542, 1, { on: 6, wait: '@take' }) + t.txt(328, 550, 'Take your last line with a star', { on: 6, wait: '@take' }, B) + k.num(300, 594, 2, { on: 6, wait: '@put' }) + t.txt(328, 602, 'Put', { on: 6, wait: '@put' }, B) + part('<g class="own"><rect x="376" y="575" width="74" height="38" rx="8" fill="#15171A"/><text class="mono" x="389" y="601" style="font-size:20px;fill:#3FD36B">echo</text></g>', KP({ on: 6, now: [], wait: '@echo' })) + t.txt(464, 602, 'in front of it, and read the list', { on: 6, wait: '@front' }, B);
    return { s: s, dy: 0 };
  };
})();
