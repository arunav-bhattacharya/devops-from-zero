/* Steps 2 to 6: the token of the shop, the Dockerfile of nailbox:1.1, the clean container, the layers of the image, and why a delete only hides. All lines of the terminals are from redo/brief/runs/d22/film1.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, each = k.each, D = k.tokd, BLUE = '#2F6FD8';

  S[2] = function () {
    k.dir = 'nailbox'; var s = '', TX = 464, i, SX = 784, SW = 400, T = k.tt(96, 372, 700, 190, 'Terminal', { on: 5, off: 6, wait: 0 }, 34, 74), tw = k.tokenW22('nbx-practice-4711');
    // the shop and the private store, with the token between them
    s += k.nbBox(0, 96, 96, 340, 250, 'nailbox', 'nailbox', { on: 1, now: ['1@nailbox', '2@shop'], wait: '@nailbox' }, { inner: k.nbApp(266, 196, 'The shop', 'nailbox', 72) });
    s += '<g id="p2">' + part(k.hl22(140, 276, 252, 44, 10) + k.file22(140, 276, 'nailbox-prices', 'package', 252), KP({ on: 2, now: ['2@library', '3@library'], wait: '@library' })) + '</g>';
    s += k.store22('s2', SX, 96, SW, 250, { on: 3, now: ['3@store', '4@store', '5@store'], wait: '@private' });
    s += t.ar('M' + (SX - 10) + ',298 H410', [398, 298], { on: 3, now: [], wait: '@comes' }, NAVY, { a: 180 });
    s += '<g id="k2">' + k.token22(0, TX, 170, 'nbx-practice-4711', '', { on: 4, off: '5@invalid', now: ['4@token'], wait: '@token' }) + k.token22(0, TX, 170, 'nbx-practice-4711', 'bad', { on: 5, off: 7, now: ['5@token'], wait: '@invalid' }) + k.token22(0, TX, 170, 'nbx-practice-4711', 'off', { on: 7, now: [], wait: 0 }) + part(k.xmark(TX + tw - 4, 170), KP({ on: 5, now: [], wait: '@invalid' })) + '</g>';
    s += t.txt(TX + tw / 2, 152, 'The token', { on: 4, off: 7, wait: '@token' }, k.mid(23));
    s += k.token22(0, TX, 108, 'nbx-practice-4712', 'ok', { on: 7, now: ['7@new'], wait: '@new' }) + part(k.tick(TX + tw - 4, 108), KP({ on: 7, now: [], wait: '@help' }));
    // below: the words of sentences 1 to 5
    s += t.who('Helen', 160, 600, 1.7, { on: 1, off: 5, now: ['1@helen'], wait: 0 }, {}, 0);
    s += k.duos(284, 400, 900, [['nailbox', 'Helen, engineer at Nailbox', 'An online shop for tools', 1, '@engineer', '@online'], ['package', 'nailbox-prices: the library of the company', 'It has the rules for the prices', 2, '@library', '@rules'], ['package', 'A private package store', 'Only for the company', 3, '@private', '@store'], ['key', 'A token: a secret text', 'A program shows it in place of a password', 4, '@secret', '@program']], 5);
    s += T.s + T.l(0, '$ curl -u build:nbx-practice-4711 \\', { on: 5, off: 6, now: ['5@tests'], wait: '@tests' }) + T.l(1, '    https://packages.nailbox.example/simple/', { on: 5, off: 6, now: ['5@tests'], wait: '@tests' }) + T.l(2, 'wrong token', { on: 5, off: 6, now: ['5@wrong'], wait: '@wrong' });
    s += k.duoI('key', 820, 420, 364, 'The old token', 'It opens nothing now', { on: 5, off: 6, now: ['5@old'], wait: '@old' }, {}, { on: 5, off: 6, wait: '@wrong' });
    // the public registry, the bin, and the copies of other people
    s += k.store(0, 96, 372, 300, 274, 'Public registry', { on: 6, off: '7@reason', now: ['6@public'], wait: 0 }, { shelves: [600] }) + k.nbBinAt(480, 640, 118, 110, 'back', { on: 6, off: '7@reason', wait: '@deletes' }) + part(k.imgD(186, 440, 116, 152, 'app', { word: '1.1', fs: 38 }), KP({ on: 6, off: '6@deletes', now: ['6@image'], wait: 0 })) + '<g id="i2">' + part(k.imgD(448, 552, 62, 76, 'app', { word: '1.1', fs: 21 }), KP({ on: 6, off: '7@reason', now: [], wait: '@deletes' })) + '</g>' + k.nbBinAt(480, 640, 118, 110, 'front', { on: 6, off: '7@reason', wait: '@deletes' });
    [580, 790, 1000].forEach(function (x, i) { s += t.laptop(x + 14, 440, 156, { on: 6, now: ['6@copies'], wait: L(6, '@people', 0) + i * 200 }, k.imgD(x + 58, 448, 68, 78, 'app', { word: '1.1', fs: 22 })) + part(k.known('person', x + 92, 400, 44), KP({ on: 6, now: [], wait: L(6, '@people', 0) + i * 200 })) + t.txt(x + 92, 594, 'Copy', { on: 6, off: '7@new', wait: '@copies' }, k.mid(22)) + part('<rect class="own" x="' + (x + 2) + '" y="578" width="180" height="44" rx="10" fill="#EEF1F6" stroke="#9AA5B8" stroke-width="1.600"/><text class="mono own" x="' + (x + 92) + '" y="607" text-anchor="middle" style="font-size:20px;font-weight:650;fill:#5A6884">4711 invalid</text>', KP({ on: 7, now: [], wait: '@new' })); });
    s += t.who('Helen', 160, 600, 1.7, { on: 7, now: [], wait: '@reason' }, {}, 0) + t.txt(248, 500, 'How did the token', { on: 7, wait: '@reason' }, k.fz(26)) + t.txt(248, 536, 'get into the image?', { on: 7, wait: '@reason' }, k.fz(26));
    return { s: s, dy: 0, go: each(7, function (n, mv) {
      k.go('p2', false, [[0, [0, 0]]]); if (mv && n === 2) { var u = L(2, '@library', 0); k.go('p2', mv, [[0, [260, 0], 0], [u, [260, 0], 0], [u + 60, [260, 0], 1], [u + 800, [0, 0], 1]]); }
      var op = n === 4 || n === 7 ? 1 : 0, W = SW; if (mv && n === 4) { var a = L(4, '@shows', 0); k.door22('s2', W, mv, [[0, 0], [a, 0], [a + 900, 1]]); } else if (mv && n === 5) { var b = L(5, '@invalid', 0); k.door22('s2', W, mv, [[0, 1], [b, 1], [b + 700, 0]]); } else if (mv && n === 7) { var c = L(7, '@help', 0); k.door22('s2', W, mv, [[0, 0], [c, 0], [c + 800, 1]]); } else k.door22('s2', W, false, [[0, op]]);
      if (mv && n === 6) { var v = L(6, '@deletes', 0) + 150, U = [-235, -80]; k.go('i2', mv, [[0, U], [v, U], [v + 700, [0, -130]], [v + 1200, [0, 0]]]); } else k.go('i2', false, [[0, [0, 0]]]);
    }) };
  };

  var DF = [[1, D.k('FROM') + ' python:3.13-slim'], [2, D.k('WORKDIR') + ' /app'], [3, D.k('COPY') + ' pip.conf /etc/pip.conf'], [4, D.k('COPY') + ' requirements.txt .'], [5, D.k('RUN') + ' pip install -r requirements.txt'], [6, D.k('RUN') + ' rm /etc/pip.conf'], [7, D.k('COPY') + ' app.py .'], [8, D.k('CMD') + ' [' + D.s('"python"') + ', ' + D.s('"app.py"') + ']']];
  S[3] = function () {
    var s = '', X = 684, W = 500, now = { 3: ['3@copy'], 5: ['1@pip', '4@pip'], 6: ['5@line'] };
    s += t.ide(96, 96, 564, 366, 'Dockerfile', { on: 0, now: ['1@dockerfile'] }, 'nailbox:1.1') + DF.map(function (q) { return t.src(108, 174 + (q[0] - 1) * 36, 540, q[0], q[1], { on: 0, now: now[q[0]] || [] }); }).join('');
    s += t.ide(96, 486, 1088, 150, 'pip.conf', { on: 2, off: 6, now: ['2@file'], wait: '@small' }) + t.src(108, 562, 1064, 1, '[' + D.k('global') + ']', { on: 2, off: 6, wait: '@small' }) + t.src(108, 600, 1064, 2, D.k('index-url') + ' = https://build:<tspan fill="#F4A79A" font-weight="700">nbx-practice-4711</tspan>@packages.nailbox.example/simple/', { on: 2, off: 6, now: ['2@address', '2@token'], wait: '@small' });
    // what Helen expects in the image
    s += k.sheet22(X, 96, W, 366, k.known('image', X + 38, 132, 38) + text(X + 68, 141, 'The image, as Helen sees it', B), { on: 1, now: [], wait: '@build' });
    var row = function (y, ic, a, b, o, o2) { return part(k.hl22(X + 20, y, W - 40, 60, 10) + '<rect class="own" x="' + (X + 20) + '" y="' + y + '" width="' + (W - 40) + '" height="60" rx="10" fill="#F3F6FB" stroke="#A9B9D6" stroke-width="1.500"/>' + k.known(ic, X + 54, y + 30, 38) + text(X + 86, y + 38, a, B) + text(X + W - 38, y + 38, b, { a: 'end' }), KP(o)); };
    s += row(170, 'python', 'Linux and Python', 'The base', { on: 1, now: [], wait: '@build' });
    s += row(242, 'settings', 'pip.conf', 'Address and token', { on: 3, off: '5@deletes', now: ['3@file'], wait: '@brings' }) + k.hole22(X + 20, 242, W - 40, 60, ['pip.conf: deleted'], { on: 5, wait: '@deletes' });
    s += row(314, 'package', 'Libraries', 'nailbox-prices', { on: 4, now: ['4@library'], wait: '@installs' }) + row(386, 'nailbox', 'The app', 'app.py', { on: 5, now: ['5@app'], wait: '@app' });
    s += k.sheet22(96, 486, 1088, 150, k.known('pull-request', 154, 561, 66) + text(206, 552, 'Code review', { s: 'font-size:28px;font-weight:700' }) + text(206, 590, 'The last step deletes the file', { s: 'font-size:24px' }), { on: 6, now: ['6@review'], wait: '@clean' });
    ['Tom', 'Nina', 'Kate'].forEach(function (q, i) { s += t.who(q, 720 + i * 170, 622, 1.35, { on: 6, now: [], wait: L(6, '@everybody', 0) + i * 160 }, {}, 0) + part(k.tick(772 + i * 170, 536), KP({ on: 6, now: [], wait: L(6, '@yes', 0) + i * 100 })); });
    return { s: s, dy: 0 };
  };

  S[4] = function () {
    k.dir = 'nailbox'; var s = '', T = k.tt(96, 96, 1088, 156, 'Terminal', 0, 36, 74), X = 748;
    s += T.s + T.idle('1@starts') + T.l(0, '$ docker run --rm nailbox:1.1 cat /etc/pip.conf', { on: 1, now: ['1@starts'], wait: '@starts' }) + T.l(1, 'cat: /etc/pip.conf: No such file or directory', { on: 2, now: ['2@no'], wait: '@answer' });
    s += k.nbBox(0, 96, 280, 620, 366, 'nailbox:1.1', 'container', { on: 1, now: ['1@container', '4@container'], wait: '@container' });
    s += part(k.nbDir(128, 348, 262, 126, '/app') + k.file22(148, 402, 'app.py', 'nailbox', 220), KP({ on: 3, now: ['3@app'], wait: '@app' })) + part(k.nbDir(128, 490, 556, 126, 'Libraries') + k.file22(148, 546, 'jinja2', 'package', 180) + k.file22(346, 546, 'nailbox-prices', 'package', 262), KP({ on: 3, now: ['3@libraries'], wait: '@libraries' }));
    s += part(k.nbDir(414, 348, 270, 126, '/etc'), KP({ on: 2, now: [], wait: '@answer' })) + k.hole22(434, 394, 230, 62, ['No pip.conf'], { on: 2, now: [], wait: '@no' });
    s += k.duoI('container', X, 280, 436, 'Helen looks into the container', 'She asks for pip.conf', { on: 1, off: 5, now: [], wait: '@starts' }, {}, { on: 1, off: 5, wait: '@asks' }) + k.duoI('find', X, 398, 436, 'She sees no token', 'Only the app and its libraries', { on: 3, off: 5, now: ['3@sees'], wait: '@no' }, {}, { on: 3, off: 5, wait: '@no' }) + k.duoI('container', X, 516, 436, 'Each look into a container', 'says that all is well', { on: 4, off: 5, now: ['4@look'], wait: '@look' }, {}, { on: 4, off: 5, wait: '@well' });
    s += part(k.known('person', X + 40, 312, 58) + text(X + 82, 320, 'The stranger', { s: 'font-size:26px;font-weight:650' }), KP({ on: 5, now: [], wait: '@stranger' })) + k.sheet22(X, 356, 436, 290, k.known('image', X + 38, 392, 38) + text(X + 68, 401, 'The image nailbox:1.1', B), { on: 5, now: ['5@image'], wait: '@opened' }) + part(k.stkD22('11', X + 24, 428, 260, 17, 3.4, { no: 0, name: function () { return ''; }, kind: function (q) { return '#66789A'; } }), KP({ on: 5, now: [], wait: '@opened' }));
    s += part('<g id="z4"><circle class="own" cx="' + (X + 330) + '" cy="522" r="50" fill="#EAF1FC" fill-opacity=".75" stroke="#24345A" stroke-width="8"/><path class="own" d="M' + (X + 366) + ',558 l36,38" stroke="#24345A" stroke-width="14" stroke-linecap="round"/></g>', KP({ on: 5, now: [], wait: '@opened' }));
    return { s: s, dy: 0, go: each(5, function (n, mv) { k.go('z4', false, [[0, [-90, 0]]]); if (mv && n === 5) { var u = L(5, '@image', 0); k.go('z4', mv, [[0, [30, 0]], [u - 300, [30, 0]], [u + 600, [-90, 0]]]); } }) };
  };

  // steps 5 and 6: the ten layers, the lowest at the bottom
  S[5] = function () {
    k.dir = 'nailbox'; var s = '', X = 116, W = 340, H = 41, G = 8, Y0 = 156, TX = 500, TW = 684, T = k.tt(TX, 96, TW, 324, 'Terminal', { on: 4, wait: 0 }, 38, 74), y = function (i) { return Y0 + i * (H + G); }, i;
    s += k.sheet22(96, 96, 380, 550, k.known('image', 134, 128, 34) + text(160, 136, 'nailbox:1.1', B), { on: 1, now: ['1@image'], wait: 0 });
    s += part('<rect class="own" x="106" y="368" width="360" height="272" rx="14" fill="#E9F0FB" stroke="#2F6FD8" stroke-width="2.600"/>' + k.known('disk', 140, 400, 36) + '<text class="mono" x="168" y="408" style="font-size:23px;font-weight:650">image.tar</text>', KP({ on: 1, off: 2, now: ['1@file'], wait: '@writes' }));
    s += t.txt(456, 136, 'image.tar', { on: 2, wait: 0 }, { a: 'end', s: 'font-size:22px;font-weight:600' });
    s += '<g id="c5">' + part(k.stkD22('11', 116, 440, 340, 16, 3, { no: 0, name: function () { return ''; }, kind: function (q, d) { return q === 6 || d === 'hide' ? 'base' : d; } }), KP({ on: 1, off: 2, now: ['1@image'], wait: 0 })) + '</g>';
    s += k.IM22['11'].map(function (r, i) { var no = r[0], nm = { 10: 'app.py', 8: 'Libraries', 7: 'requirements.txt', 5: '/app', 3: 'Python', 1: 'Linux' }[no] || '';
      return '<g id="r5_' + no + '">' + k.row22(0, X, y(i), W, H, no, nm, '', no === 6 ? 'base' : r[2] === 'hide' ? 'base' : r[2], { on: 2, off: no === 6 ? '5@six' : undefined, now: ['2@layer'], wait: 0 }) + (no === 6 ? k.row22(0, X, y(i), W, H, 6, 'pip.conf', 'Token', 'key', { on: 5, now: ['5@six', '6@layer'], wait: '@six' }, { mono: 1, fs: 21 }) : '') + '</g>'; }).reverse().join('');
    s += '<g id="f5">' + part('<rect class="own" x="' + (X - 6) + '" y="' + (y(9) - 5) + '" width="' + (W + 12) + '" height="' + (H + 10) + '" rx="11" fill="none" stroke="#F0B94A" stroke-width="5"/>', KP({ on: 4, now: [], cls: 'keep', off: '5@file', wait: '@opens' })) + '</g>';
    s += k.duoI('docker', TX, 110, TW, 'docker save', 'It writes the full image into one file', { on: 1, off: 4, now: ['1@docker'], wait: '@docker' }, {}, { on: 1, off: 4, wait: '@full' }) + k.duoI('image', TX, 232, TW, 'One layer = one small archive', 'Each one has its own files', { on: 2, off: 4, now: ['2@archive'], wait: '@layer' }, {}, { on: 2, off: 4, wait: '@files' });
    s += T.s + T.idle('4@script', 4) + T.l(0, '$ ./open-layers.sh nailbox:1.1 pip.conf', { on: 4, now: ['4@script'], wait: '@script' }) + T.l(1, 'layer 6: ' + k.rd('etc/pip.conf'), { on: 5, now: ['5@layer'], wait: '@six' }) + T.l(3, '$ tar -xOf layers/6.tar etc/pip.conf', { on: 6, now: ['6@prints'], wait: '@prints' }) + T.l(4, '[global]', { on: 6, wait: '@layer' }) + T.l(5, 'index-url = https://build:' + k.rd('nbx-practice-4711') + '@...', { on: 6, now: ['6@token'], wait: '@layer' });
    s += k.duos(TX, 440, TW, [['bash', 'A short script opens all ten layers', 'It looks for pip.conf in each one', 4, '@short', '@looks'], ['image', 'Layer 6 has the file', 'etc/pip.conf', 5, '@layer', '@file'], ['key', 'She can read the token', 'In the image that was public', 6, '@read', '@token'], ['person', 'She needed no password', 'Each person with the image can do this', 7, '@needed', '@person']]);
    ['Tom', 'Rosa', 'Leo', 'Zoe'].forEach(function (q, i) { s += part(k.known('person', TX + 46 + i * 92, 596, 60, { c: '#66789A' }) + '', KP({ on: 7, now: [], wait: L(7, '@each', 0) + i * 140 })); }); s += t.ar('M884,596 H948', [960, 596], { on: 7, now: [], wait: '@image' }, NAVY) + part(k.keyD(1010, 596, 1.9, '#B4553F'), KP({ on: 7, now: [], wait: '@can' }));
    s += k.duoI('package', TX, 354, TW, 'An archive', 'One file with many files in it. The tool tar opens it', { on: 3, off: 4, now: ['3@archive'], wait: '@archive' }, {}, { on: 3, off: 4, wait: '@many' });
    return { s: s, dy: 0, go: each(7, function (n, mv) {
      k.IM22['11'].forEach(function (r, i) { var id = 'r5_' + r[0], c = [0, 440 + i * 19 - 12 - y(i)]; if (n === 2 && mv) { var v = L(2, '@layer', 0); k.go(id, mv, [[0, c], [v, c], [v + 900, [0, 0]]]); } else k.go(id, false, [[0, [0, 0]]]); });
      if (n === 1 && mv) { var u = L(1, '@writes', 0) + 200; k.go('c5', mv, [[0, [0, -262]], [u, [0, -262]], [u + 1000, [0, 0]]]); } else k.go('c5', false, [[0, n < 1 ? [0, -262] : [0, 0]]]);
      var st = H + G, six = [0, -5 * st], top = [0, -9 * st]; if (n === 4 && mv) { var w = L(4, '@opens', 0), K = [[0, [0, 0]], [w, [0, 0]]]; for (var q = 1; q < 10; q++) { K.push([w + q * 230 - 90, [0, -(q - 1) * st]]); K.push([w + q * 230, [0, -q * st]]); } k.go('f5', mv, K); } else k.go('f5', false, [[0, n < 4 ? [0, 0] : top]]); }) };
  };

  S[6] = function () {
    k.dir = 'nailbox'; var s = '', X = 96, W = 400, H = 44, G = 7, Y0 = 140, RX = 548, RW = 636, y = function (no) { return Y0 + (10 - no) * (H + G); }, on = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: [2, '@six'], 7: [2, '@file'], 8: [2, '@file'], 9: [3, '@nine'], 10: [5, 0] }, T = k.tt(RX, 352, RW, 170, 'Terminal', { on: 4, off: 6, wait: 0 }, 32, 68);
    var nm = { 6: 'COPY pip.conf', 8: 'pip install', 9: 'RUN rm' };
    var lay = function (off) { return k.IM22['11'].map(function (r) { var o = on[r[0]], q = r[0] === 6 ? ['2@layer', '3@six'] : r[0] === 9 ? ['3@nine'] : r[0] < 6 ? ['1@layer'] : []; return k.row22(0, X, y(r[0]), W, H, r[0], nm[r[0]] || '', '', r[2], { on: o ? o[0] : 0, off: off, now: q, wait: o ? (o[0] === 2 && r[0] > 6 ? L(2, '@file', 0) + (r[0] - 6) * 200 : o[1]) : 0 }, { mono: 1, fs: 20 }); }).reverse().join(''); };
    s += lay(7);
    // the file in layer 6, the paper in layer 9
    var tag = function (no, a, c, o) { return part('<rect class="own" x="' + (X + W - 176) + '" y="' + (y(no) + 5) + '" width="168" height="' + (H - 10) + '" rx="6" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.600"/><text class="own" x="' + (X + W - 92) + '" y="' + (y(no) + H / 2 + 7) + '" text-anchor="middle" style="font-size:20px;font-weight:650;fill:' + c[2] + '">' + a + '</text>', KP(o)); };
    s += tag(6, 'The token', ['#FBE9E3', '#8E3A26', '#8E3A26'], { on: 2, off: 7, now: [], wait: '@file' }) + tag(9, 'hide pip.conf', ['#FFFDF6', '#5A6884', '#1F2A44'], { on: 4, off: 7, now: ['4@mark'], wait: '@mark' });
    // the eye from above. Its light stops at the paper
    s += part('<g class="own"><path d="M' + (X + W - 176) + ',' + y(9) + ' L' + (X + W - 104) + ',118 h24 L' + (X + W - 8) + ',' + y(9) + ' Z" fill="#F6C65B" fill-opacity=".38"/><path d="M' + (X + W - 130) + ',110 q38,-34 76,0 q-38,34 -76,0 Z" fill="#fff" stroke="#24345A" stroke-width="3"/><circle cx="' + (X + W - 92) + '" cy="110" r="11" fill="#24345A"/></g>', KP({ on: 5, off: 6, now: [], wait: '@above' })) + t.txt(X + W - 144, 118, 'A container', { on: 5, off: 6, wait: '@above' }, { a: 'end', s: 'font-size:23px;font-weight:650' });
    // at the right: the words
    s += k.duoI('image', RX, 96, RW, 'Each step can make a layer', 'A finished layer never changes', { on: 1, off: 6, now: ['1@step'], wait: '@step' }, {}, { on: 1, off: 6, wait: '@finished' });
    s += t.ide(RX, 210, RW, 124, 'Dockerfile', { on: 2, off: 6, wait: 0 }) + t.src(RX + 12, 280, RW - 24, 3, DF[2][1], { on: 2, off: 6, now: ['2@copy'], wait: 0 }) + t.src(RX + 12, 314, RW - 24, 6, DF[5][1], { on: 3, off: 6, now: ['3@delete'], wait: '@delete' });
    s += T.s + T.l(0, '$ ./open-layers.sh nailbox:1.1 pip.conf', { on: 4, off: 6, wait: 0 }) + T.l(1, 'layer 6: etc/pip.conf', { on: 4, off: 6, wait: 0 }) + T.l(2, 'layer 9: etc/' + k.bl('.wh.') + 'pip.conf', { on: 4, off: 6, now: ['4@mark'], wait: '@mark' });
    s += k.duoI('container', RX, 540, RW, 'From above, the file is hidden', 'But layer 6 still has it', { on: 5, off: 6, now: ['5@hidden'], wait: '@hidden' }, {}, { on: 5, off: 6, wait: '@hidden' });
    // the image goes out
    s += k.store(0, 764, 96, 420, 550, 'Public registry', { on: 6, now: ['6@image'], wait: 0 }, {});
    s += '<g id="c6">' + part(k.stkD22('11', X, Y0, W - 28, H - 3, G - 1.2, { name: function (q) { return nm[q] || ''; }, mono: 1, fs: 20 }) + k.keyD(X + W - 100, Y0 + 4 * (H - 3 + G - 1.2) + 20, .95, '#fff'), KP({ on: 6, now: ['6@ten'], wait: '@goes' })) + '</g>';
    s += t.ar('M512,370 H738', [752, 370], { on: 6, off: 7, now: [], wait: '@goes' }, NAVY, { w: 4, k: 1.5 }) + t.txt(630, 344, 'All ten layers', { on: 6, off: 7, wait: '@ten' }, k.mid(25));
    s += part('<rect class="sheet" x="96" y="180" width="500" height="380" rx="18"/>' + k.keyD(280, 262, 2.6, '#B4553F') + k.xmark(436, 222) + text(346, 392, 'A secret must never', k.mid(36)) + text(346, 440, 'go into a layer', k.mid(36)) + text(346, 506, 'Each layer goes out with the image', { a: 'middle', s: 'font-size:24px' }), KP({ on: 7, now: [], wait: '@secret' }));
    return { s: s, dy: 0, go: each(7, function (n, mv) { var E = [692, 12], u; if (n === 6 && mv) { u = L(6, '@goes', 0); k.go('c6', mv, [[0, [0, 0], 0], [u, [0, 0], 0], [u + 500, [230, 4], 1], [u + 1500, E, 1]]); } else k.go('c6', false, [[0, E]]); }) };
  };
})();
