/* Steps 11 to 16: the tree of folders, the place where you stand, the two addresses, the star, the space before the star, the hidden file. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = 'cubic-bezier(.45,0,.2,1)', BLUE = '#2F6FD8', PUR = '#7A5FB4', BAD = '#B4553F', GOOD = '#3F8F5F', GREY = '#7C879C', RED = { s: 'font-weight:650;fill:#8E3A26' };
  var ERR = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }, SH = '/srv/bookshop';

  // step 11: all folders in one tree; the camera goes down with the voice; the path grows
  S[11] = function () {
    var R1 = 244, R2 = 358, R3 = 472, R4 = 586, s = '', w = '', s2 = '';
    var P = [['/', 640, 130, '2@top'], ['/etc', 240, R1], ['/home', 440, R1], ['/srv', 640, R1, '3@srv'], ['/usr', 840, R1], ['/var', 1040, R1], [SH, 640, R2, '3@bookshop'], [SH + '/app', 359, R3, '3@folders'], [SH + '/config', 546, R3, '3@folders'], [SH + '/logs', 733, R3, '3@folders'], [SH + '/photos', 920, R3, '3@folders'], [SH + '/logs/access.log', 472, R4, 0, 1], [SH + '/logs/app.log', 646, R4, 0, 1], [SH + '/logs/old-2026-09', 820, R4], [SH + '/logs/old-2026-10', 994, R4]];
    var T0 = k.tree(P.map(function (q, i) { return [q[0], q[1], q[2], { on: 2, off: q[3], wait: L(2, '@one', 0) + i * 60 }, { file: q[4], state: 'pale', line: { on: 2, wait: L(2, '@one', 0) + i * 60 } }]; }));
    var T = k.tree(P.map(function (q) { var a = (q[3] || '').split('@'); return q[3] ? [q[0], q[1], q[2], { on: +a[0], wait: '@' + a[1], now: [q[3]].concat(q[0] === SH + '/logs' ? ['5@logs', '6@logs'] : q[0] === '/' ? ['4@top'] : []) }, { line: 0 }] : [q[0], q[1], q[2], { on: 99 }, { line: 0 }]; }));
    w = T0.lines + T.way(SH, { on: 4, wait: '@way' }) + T.way(SH + '/logs', { on: 5, wait: '@path' }) + T0.nodes + T.nodes;
    // before the tree: the server with its many files
    s += part('<rect class="hl" x="353" y="153" width="574" height="394" rx="24"/><g transform="translate(360 160)">' + k.rack(560, 380, '', 'Server') + '</g>', KP({ on: 0, off: 2, now: ['1@server'] }));
    s += Array.from({ length: 32 }, function (_, i) { var f = [2, 5, 7, 11, 14, 17, 20, 23, 27, 29].indexOf(i) > -1; return part((f ? k.fileSign : k.folderSign)(420 + i % 8 * 63, 252 + Math.floor(i / 8) * 72, 44), KP({ on: 1, off: 2, now: [], wait: L(1, '@all', 0) - 300 + i * 40 })); }).join('');
    s += t.tag('Which folder is logs?', 640, 122, { on: 0, off: 2, now: ['1@folder'] });
    s += '<defs><clipPath id="c10"><rect x="84" y="96" width="1112" height="556"/></clipPath></defs><g clip-path="url(#c10)"><g id="w10cam">' + w + '</g></g>';
    // the path, name by name
    s2 += part(text(96, 118, 'The path', { c: 'k', s: 'font-size:22px' }), KP({ on: 4, wait: '@path' })) + k.path(96, 156, [['/', { on: 4, wait: '@top' }], ['srv', { on: 4, wait: '@down' }], ['/', { on: 4, wait: '@slash' }], ['bookshop', { on: 4, wait: '@folder' }], ['/logs', { on: 5, wait: '@logs' }]], { z: 32 });
    s2 += part('<rect class="hl" x="854" y="84" width="336" height="112" rx="16"/><rect class="sheet" x="860" y="90" width="324" height="100" rx="12"/>', KP({ on: 6, now: ['6@ten'], wait: '@ten' })) + ['/srv/bookshop', '/srv/forum', '/var/cache/shop'].map(function (q, i) { return part('<text class="mono" x="878" y="' + (117 + i * 29) + '" style="font-size:21px;fill:#6B7893">' + q + '<tspan fill="#1F4FA8" font-weight="700">/logs</tspan></text>', KP({ on: 6, now: [], wait: L(6, '@ten', 0) + 200 + i * 300 })); }).join('');
    var V = { a: [[380, 90, 520, 330], [84, 96, 1112, 550]], b: [[270, 300, 740, 340], [84, 96, 1112, 550]] };
    return { s: s + s2, dy: 0, go: k.each(6, function (n, mv) { k.cam('w10', mv, n === 3 ? [[0, null], [L(3, '@srv', 0) - 200, null], [L(3, '@srv', 0) + 900, V.a], [L(3, '@folders', 0) - 500, V.a], [L(3, '@folders', 0) + 500, V.b]] : n === 4 ? [[0, V.b], [1100, null]] : [[0, null]]); }) };
  };

  // the tree at the right side of steps 11, 12 and 19
  var side = k.sideTree = function (o) {
    var a = [664, 776, 888, 1000, 1112], b = [690, 822, 954, 1086], c = [660, 788, 926, 1086], Y = [148, 256, 364, 472, 580], O = function (p) { return Object.assign({ on: 0, now: [] }, o[p]); };
    return k.tree([['/', 888, Y[0], O('/')]].concat(['etc', 'home', 'srv', 'usr', 'var'].map(function (q, i) { return ['/' + q, a[i], Y[1], O('/' + q), { state: q === 'srv' ? '' : 'pale' }]; }), [[SH, 888, Y[2], O(SH)]], ['app', 'config', 'logs', 'photos'].map(function (q, i) { return [SH + '/' + q, b[i], Y[3], O(q)]; }), ['access.log', 'app.log', 'old-2026-09', 'old-2026-10'].map(function (q, i) { return [SH + '/logs/' + q, c[i], Y[4], O('in'), { file: i < 2 }]; })), { z: 48, fs: 21 });
  };

  // step 12: you stand in one folder; pwd, ls, cd
  S[12] = function () {
    k.shell = 'bash'; k.dir = 'bookshop';
    var s = '', X = 96, W = 486, y = function (i) { return 184 + i * 37; }, a = X + 12, w = W - 24, T = side({ '/srv/bookshop': { now: ['1@stand', '5@up'] }, app: { now: ['3@app'] }, config: { now: ['3@config'] }, logs: { now: ['3@logs', '4@logs'] }, photos: { now: ['3@photos'] }, 'in': { now: ['4@names'] } });
    s += T.s + k.pin('p11', 'Jack', { on: 0 });
    s += t.term(X, 112, W, 292, 'Terminal', { on: 0, now: [] }) + part(k.promptOnly(a, y(0), 1), KP({ on: 0, off: '2@pwd', now: [] })) + t.cmd(a, y(0), w, '$ pwd', { on: 2, off: '4@cd', now: ['2@pwd'], wait: '@pwd' }) + t.cmd(a, y(1), w, '/srv/bookshop', { on: 2, off: '4@cd', now: ['2@prints'], wait: '@prints' }) + t.cmd(a, y(2), w, '$ ls', { on: 3, off: '4@cd', now: ['3@ls'], wait: '@ls' }) + t.cmd(a, y(3), w, 'app  config  logs  photos', { on: 3, off: '4@cd', now: ['3@app'], wait: '@app' });
    s += t.cmd(a, y(0), w, '$ cd logs', { on: 4, now: ['4@cd'], wait: '@cd+200' }); k.dir = 'logs'; s += t.cmd(a, y(1), w, '$ ls', { on: 4, now: ['4@same'], wait: '@same' }) + t.cmd(a, y(2), w, 'access.log  old-2026-09', { on: 4, now: ['4@names'], wait: '@other' }) + t.cmd(a, y(3), w, 'app.log     old-2026-10', { on: 4, now: ['4@names'], wait: '@other' }) + t.cmd(a, y(4), w, '$ cd ..', { on: 5, now: ['5@cd'], wait: '@cd' }); k.dir = 'bookshop'; s += part(k.promptOnly(a, y(5), 1), KP({ on: 5, now: [], wait: '@goes' }));
    s += k.duo(X, 426, W, 'The working directory', 'The folder where you stand', { on: 1, now: ['1@working', '6@stand'], wait: '@working' }, C.BLUE[1]);
    s += k.duo(X, 536, W, 'The same line: ls', 'Another folder, other names', { on: 6, now: ['6@same'], wait: '@same' }, '#C07F6E', {}, { on: 6, wait: '@different' });
    return { s: s, dy: 0, go: k.each(6, function (n, mv) { var D = SH + '/logs'; k.pinTo('p11', mv, T, n < 4 ? [[0, SH]] : n === 4 ? [[0, SH], [L(4, '@goes', 0), D]] : n === 5 ? [[0, D], [L(5, '@goes', 0), SH]] : [[0, SH]]); }) };
  };

  // step 13: the full path from the top, the short path from the place of Jack
  S[13] = function () {
    k.shell = 'bash'; k.dir = 'bookshop';
    var s = '', X = 96, W = 486, y = function (i) { return 184 + i * 37; }, a = X + 12, w = W - 24, OFF = '5@goes', D = SH + '/logs', T = side({ '/': { now: ['2@top', '5@top'] }, '/srv/bookshop': { now: ['3@stand'] }, logs: { now: ['1@folder', '2@path', '3@logs'] }, 'in': { now: ['4@names'] } });
    s += T.lines + T.way(D, { on: 2, wait: '@full' }) + T.link(SH, D, { on: 3, off: '5@short', wait: '@short' }, PUR) + T.nodes;
    // from the top folder there is no folder logs
    s += part('<path class="own" d="M916,138 H1064" stroke="' + BAD + '" stroke-width="5" stroke-dasharray="10 9" stroke-linecap="round"/><g opacity=".9"><rect class="own" x="1076" y="112" width="72" height="50" rx="9" fill="#FBEAE4" stroke="' + BAD + '" stroke-width="2" stroke-dasharray="7 6"/><text class="mono" x="1112" y="186" text-anchor="middle" style="font-size:21px;font-weight:650;fill:#8E3A26">logs?</text></g>' + k.xmark(1112, 137), KP({ on: 5, now: [], wait: '@short' })) + k.pin('p12', 'Jack', { on: 0 });
    s += t.term(X, 112, W, 292, 'Terminal', { on: 0, now: [] }) + part(k.promptOnly(a, y(0), 1), KP({ on: 0, off: '4@tries', now: [] }));
    s += t.cmd(a, y(0), w, '$ ls /srv/bookshop/logs', { on: 4, off: OFF, now: ['4@tries'], wait: '@tries' }) + t.cmd(a, y(3), w, '$ ls logs', { on: 4, off: OFF, now: ['4@both'], wait: '@both' }) + [1, 4].map(function (i) { return t.cmd(a, y(i), w, 'access.log  old-2026-09', { on: 4, off: OFF, now: ['4@same'], wait: i > 1 ? '@same' : '@both-200' }) + t.cmd(a, y(i + 1), w, 'app.log     old-2026-10', { on: 4, off: OFF, now: ['4@same'], wait: i > 1 ? '@same' : '@both-200' }); }).join('');
    s += t.cmd(a, y(0), w, '$ cd /', { on: 5, now: ['5@goes'], wait: '@goes+200' }); k.dir = '/'; s += t.cmd(a, y(1), w, '$ ls logs', { on: 5, now: ['5@short'], wait: '@short' }) + t.cmd(a, y(2), w, "ls: cannot access 'logs':", { on: 5, now: ['5@nothing'], wait: '@finds' }, 1) + t.cmd(a, y(3), w, ERR('No such file or directory'), { on: 5, now: ['5@nothing'], wait: '@finds' }, 1); k.dir = 'bookshop';
    var adr = function (yy, c, h, p, o) { return part('<rect class="hl" x="' + (X - 6) + '" y="' + (yy - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + X + '" y="' + yy + '" width="' + W + '" height="94" rx="10"/><path d="M' + X + ',' + (yy + 10) + ' v74" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>' + text(X + 24, yy + 38, h, B) + '<text class="mono own" x="' + (X + 24) + '" y="' + (yy + 73) + '" style="font-size:23px;font-weight:650;fill:' + c + '">' + p + '</text>', KP(o)); };
    s += adr(426, BLUE, 'Full path: from the top', '/srv/bookshop/logs', { on: 2, now: ['2@full', '2@correct'], wait: '@full' }) + adr(536, PUR, 'Short path: from your place', 'logs', { on: 3, off: '6@wrong', now: ['3@short', '5@short'], wait: '@short' });
    s += k.duo(X, 536, W, 'Short path, wrong folder', 'It can find the wrong files', { on: 6, now: ['6@wrong'], wait: '@wrong' }, '#C07F6E', {}, { on: 6, wait: '@find' });
    return { s: s, dy: 0, go: k.each(6, function (n, mv) { k.pinTo('p12', mv, T, n < 5 ? [[0, SH]] : n === 5 ? [[0, SH], [L(5, '@goes', 0), '/']] : [[0, '/']]); }) };
  };

  // step 14: the star; the shell looks into the folder and writes the names
  var cell = function (x, y, w, name, file, id, o, state) { return part('<g' + (id ? ' id="' + id + '"' : '') + '><rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="122" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="110" rx="12"/>' + (file ? k.fileSign : k.folderSign)(x + w / 2, y + 42, 62, state) + '<text class="mono" x="' + (x + w / 2) + '" y="' + (y + 95) + '" text-anchor="middle" style="font-size:22px;font-weight:650">' + name + '</text></g>', KP(o)); };
  S[14] = function () {
    var s = '', X = 96, FY = 224, cx = [122, 386, 650, 914], N = ['access.log', 'app.log', 'old-2026-09', 'old-2026-10'];
    // in a year: twelve old folders
    s += Array.from({ length: 12 }, function (_, i) { var m = (8 + i) % 12 + 1, nm = 'old-' + (i < 4 ? 2026 : 2027) + '-' + String(m).padStart(2, '0'); return part(k.folderSign(172 + i % 6 * 187, 268 + Math.floor(i / 6) * 150, 76, i < 2 ? '' : 'pale') + '<text class="mono" x="' + (172 + i % 6 * 187) + '" y="' + (328 + Math.floor(i / 6) * 150) + '" text-anchor="middle" style="font-size:22px;font-weight:650">' + nm + '</text>', KP({ on: 1, off: 2, now: i < 2 ? ['1@two'] : [], wait: i < 2 ? '@two' : L(1, '@twelve', 0) - 300 + i * 70 })); }).join('');
    s += t.tag('Nobody types twelve names', 640, 540, { on: 1, off: 2, now: ['1@nobody'], wait: '@nobody' });
    s += part('<rect class="hl" x="' + (X - 6) + '" y="230" width="306" height="212" rx="20"/><rect class="sheet" x="' + X + '" y="236" width="294" height="200" rx="16"/><text class="mono own" x="' + (X + 147) + '" y="388" text-anchor="middle" style="font-size:150px;font-weight:700;fill:#2F6FD8">*</text>', KP({ on: 2, off: 4, now: ['2@star'], wait: '@wildcard' }));
    s += k.duo(420, 236, 764, 'A wildcard', 'It stands for any text', { on: 2, off: 4, now: ['2@wildcard'], wait: '@wildcard' }, C.BLUE[1], {}, { on: 2, off: 4, wait: '@any' }) + part('<rect class="hl" x="414" y="342" width="776" height="106" rx="14"/><rect class="sheet" x="420" y="348" width="764" height="94" rx="10"/><text class="mono own" x="444" y="405" style="font-size:30px;font-weight:650;fill:#1F4FA8">old*</text>' + text(546, 404, '= all names that begin with old', B), KP({ on: 3, off: 4, now: ['3@all'], wait: '@means' }));
    // the folder, and the light of the shell that goes over its names
    s += k.folder(X, FY, 1088, 214, 'logs', { on: 4, now: ['4@folder'], wait: 0 });
    N.forEach(function (q, i) { s += cell(cx[i], FY + 72, 244, q, i < 2, 0, { on: 4, now: i > 1 ? ['5@two'] : [], wait: 0 }); });
    s += k.scan('m13', cx[0] - 8, FY + 127, 260, 128, { on: 4, wait: '@looks' }) + [2, 3].map(function (i) { return part(k.tick(cx[i] + 226, FY + 88), KP({ on: 5, now: [], wait: '@fit' })); }).join('');
    s += k.cut('c13', X, 146, ['rm', '-r', 'logs/old*'], { z: 32, on: 0, c: { 0: GREY, 1: GREY, 2: BLUE }, now: { 2: ['3@old'] }, star: { i: 2, at: [5, '@names'], names: ['logs/old-2026-09', 'logs/old-2026-10'], c: GOOD, step: 700, from: [[772, 390], [1036, 390]] } }).s;
    s += k.duoI('shell', X, 482, 420, 'The shell', 'Looks into the folder', { on: 4, now: ['4@shell', '5@writes'], wait: '@shell' }, {}, { on: 4, wait: '@looks' });
    s += t.ar('M524,529 H596', [608, 529], { on: 6, now: [], wait: '@start' }, NAVY, { w: 3, k: 1.2 }) + k.duoI('d3prog', 622, 482, 562, 'The program rm', 'Gets two names, and never a star', { on: 6, now: ['6@rm'], wait: '@program' }, {}, { on: 6, wait: '@list' });
    return { s: s, dy: 0, go: k.each(6, function (n, mv) { k.cutGo('c13', n, mv); if (n < 4) k.see('m13', 0); else if (n === 4 && mv) { var u = L(4, '@looks', 0), K = [[0, [0, 0], 0], [u, [0, 0], 0], [u + 160, [0, 0], 1]]; [1, 2, 3].forEach(function (i) { K.push([u + i * 460 - 100, [(i - 1) * 264, 0], 1, E], [u + i * 460 + 160, [i * 264, 0], 1]); }); k.fly('m13', mv, K); } else k.fly('m13', false, [[0, [792, 0], n === 4 ? 1 : 0]]); }) };
  };

  // step 15: the line of the mistake, piece by piece
  S[15] = function () {
    var s = '', X = 96, Z = 30, R = 700, RW = 484, NM = ['app', 'config', 'logs', 'photos'];
    s += k.cut('c14', X, 142, ['rm', '-rf', 'logs/old', '*'], { z: Z, on: 0, cut: [2, '@cuts'], c: { 0: GREY, 1: GREY, 2: GREY, 3: BLUE }, now: { 2: ['2@argument', '3@first'], 3: ['2@next', '4@star'] }, star: { i: 3, at: [4, '@name'], names: NM, c: BAD, step: 330 }, nnow: [['5@app'], ['5@config'], ['5@logs'], ['5@photos']] }).s + k.cutGap('c14', 2, { on: 1, off: '2@cuts', wait: '@mistake' }, 'the space');
    s += k.cutName('c14', 2, 'no star in it', { on: 3, off: '3@no', wait: '@star' }, GREY) + k.cutName('c14', 2, 'no such folder', { on: 3, wait: '@no' }, GREY) + k.cutName('c14', ['n0', 'n3'], 'each name in the working directory', { on: 4, wait: '@working' }, BAD);
    s += k.folder(X, 252, 572, 278, 'bookshop', { on: 0, now: ['4@working'] });
    NM.forEach(function (q, i) { s += part('<rect class="hl hbad" x="' + (X + 32 + i % 2 * 264) + '" y="' + (312 + Math.floor(i / 2) * 104) + '" width="244" height="92" rx="14"/>' + k.folderSign(X + 82 + i % 2 * 264, 358 + Math.floor(i / 2) * 104, 72) + '<text class="mono" x="' + (X + 134 + i % 2 * 264) + '" y="' + (366 + Math.floor(i / 2) * 104) + '" style="font-size:25px;font-weight:650">' + q + '</text>', KP({ on: 0, off: '6@four', now: ['5@' + q] })) + part('<rect class="own" x="' + (X + 46 + i % 2 * 264) + '" y="' + (330 + Math.floor(i / 2) * 104) + '" width="72" height="56" rx="9" fill="#F6F8FC" stroke="#A9B5CD" stroke-width="2.200" stroke-dasharray="8 7"/>' + text(X + 134 + i % 2 * 264, 366 + Math.floor(i / 2) * 104, 'Gone', { c: 'k', s: 'font-size:23px' }), KP({ on: 6, now: [], wait: '@four' })); });
    s += t.paper(R, 252, RW, 278, 'The program rm gets five names', '#8DA3C4', { on: 6, now: ['6@rm'], wait: '@rm' }) + part('<rect class="hl" x="' + (R + 14) + '" y="317" width="' + (RW - 28) + '" height="38" rx="8"/><text class="mono" x="' + (R + 30) + '" y="344" style="font-size:23px;fill:#7C879C">logs/old</text>' + text(R + RW - 30, 344, 'Not there', { a: 'end', c: 'k', s: 'font-size:22px' }), KP({ on: 6, now: ['6@one'], wait: '@five' }));
    NM.forEach(function (q, i) { var yy = 377 + i * 40; s += part('<g class="own"><rect x="' + (R + 14) + '" y="' + (yy - 17) + '" width="' + (RW - 28) + '" height="35" rx="8" fill="#FBE4DC"/></g><text class="mono own" x="' + (R + 30) + '" y="' + (yy + 8) + '" style="font-size:23px;font-weight:650;fill:#8E3A26">' + q + '</text>' + text(R + RW - 66, yy + 8, 'Deleted', { a: 'end', s: 'font-size:22px;font-weight:600;fill:#8E3A26' }) + k.xmark(R + RW - 40, yy), KP({ on: 6, now: [], wait: L(6, '@four', 0) + i * 160 })); });
    s += k.cut('c14b', X, 588, ['rm', '-rf', 'logs/old-2026-09', 'logs/old-2026-10'], { z: 28, on: 7, wait: '@list', c: { 0: GREY, 1: GREY, 2: GOOD, 3: GOOD }, now: { 2: ['7@two'], 3: ['7@two'] } }).s + part(k.tick(916, 588) + text(942, 583, 'Without the space:', { s: 'font-size:23px;font-weight:650' }) + text(942, 612, 'only two names', { c: 'k', s: 'font-size:23px' }), KP({ on: 7, now: [], wait: '@two' }));
    return { s: s, dy: 0, go: k.each(7, function (n, mv) { k.cutGo('c14', n, mv); k.cutGo('c14b', n, mv); }) };
  };

  // step 16: the hidden file, and the copy that has none
  S[16] = function () {
    k.shell = 'bash'; k.dir = 'bookshop';
    var s = '', X = 96, W = 560, y = function (i) { return 184 + i * 37; }, R = 684, RW = 500, a = X + 12, w = W - 24, FX = [712, 796, 880, 964];
    s += t.term(X, 112, W, 218, 'Terminal', { on: 0, now: [] }) + t.cmd(a, y(0), w, '$ ls', { on: 0, now: ['5@ls'] }) + part(k.promptOnly(a, y(1), 1), KP({ on: 0, off: '1@only', now: [] })) + t.cmd(a, y(1), w, '$ ls -A', { on: 1, now: ['1@option'], wait: '@only' }) + t.cmd(a, y(2), w, '.env', { on: 1, now: ['2@name'], wait: '@capital' });
    s += k.folder(R, 112, RW, 218, 'bookshop', { on: 0, now: ['6@folder'] }) + part('<g opacity=".35">' + k.fileSign(R + 100, 244, 104) + '</g>', KP({ on: 0, off: '1@capital', now: [] })) + part('<rect class="hl" x="' + (R + 40) + '" y="186" width="400" height="118" rx="18"/>' + k.fileSign(R + 100, 244, 104) + '<text class="mono" x="' + (R + 164) + '" y="240" style="font-size:34px;font-weight:700">.env</text>', KP({ on: 1, now: ['1@file', '2@name'], wait: '@capital' }));
    s += t.txt(R + 164, 276, 'A hidden file', { on: 2, wait: '@hidden' }, { c: 'k' }) + part('<rect class="own" x="' + (R + 161) + '" y="208" width="23" height="40" rx="7" fill="none" stroke="#2F6FD8" stroke-width="3.500"/>', KP({ on: 2, now: [], wait: '@dot' }));
    s += k.duoI('secret', X, 352, 350, 'Settings', 'Database password', { on: 3, now: ['3@settings', '3@password'], wait: '@settings' }, {}, { on: 3, wait: '@password' });
    s += k.duoI('shell', X + 369, 352, 350, 'A normal ls', 'Does not show it', { on: 5, now: ['5@show'], wait: '@normal' }) + part('<rect class="hl" x="828" y="346" width="362" height="106" rx="13"/><rect class="sheet" x="834" y="352" width="350" height="94" rx="10"/><g class="own"><rect x="852" y="370" width="58" height="58" rx="15" fill="' + k.twoTone(BLUE) + '"/><text class="mono" x="881" y="422" text-anchor="middle" style="font-size:46px;fill:#fff">*</text></g>' + text(928, 391, 'The star', B) + text(928, 425, 'Does not take it', { c: 'k' }), KP({ on: 5, now: ['5@star'], wait: '@star' }));
    s += t.tag('Empty list, but not an empty folder', 640, 500, { on: 6, off: 7, now: ['6@empty'], wait: '@empty' });
    s += k.duoI('database', X, 492, 536, 'The database', 'Keeps all orders', { on: 4, off: 5, now: ['4@database', '4@orders'], wait: '@database' }, { c: 'k' }, { on: 4, off: 5, wait: '@keeps' }) + k.duoI('key', 648, 492, 536, 'The password', 'The shop needs it to read the orders', { on: 4, off: 5, now: ['4@password'], wait: '@needs' }, { c: 'k' });
    // a copy with a star
    var mini = function (x0, o) { return part(['app', 'config', 'logs', 'photos'].map(function (q, i) { return k.folderSign(x0 + i * 84, 562, 52) + '<text class="mono" x="' + (x0 + i * 84) + '" y="604" text-anchor="middle" style="font-size:20px">' + q + '</text>'; }).join(''), KP(o)); };
    s += k.folder(X, 472, 484, 152, 'A shop', { on: 7, now: ['7@folder'], wait: 0 }) + mini(X + 52, { on: 7, now: [], wait: 0 }) + part(k.fileSign(X + 422, 560, 56) + '<text class="mono" x="' + (X + 422) + '" y="604" text-anchor="middle" style="font-size:20px">.env</text>', KP({ on: 7, now: [], wait: 0 }));
    s += t.ar('M592,570 H672', [684, 570], { on: 7, now: [], wait: '@star' }, NAVY, { w: 3, k: 1.2 }) + t.txt(638, 552, 'with *', { on: 7, wait: '@star' }, { a: 'middle', s: 'font-size:22px;font-weight:600' }) + k.folder(700, 472, 484, 152, 'Your copy', { on: 7, now: ['7@copy'], wait: '@copy#2' }) + mini(752, { on: 7, now: [], wait: '@copy#2' });
    s += part('<rect class="own" x="1078" y="530" width="88" height="84" rx="12" fill="#FBEAE4" stroke="' + BAD + '" stroke-width="2" stroke-dasharray="7 6"/>' + k.xmark(1122, 556) + '<text class="mono own" x="1122" y="600" text-anchor="middle" style="font-size:20px;fill:#8E3A26">.env</text>', KP({ on: 7, now: [], wait: '@no' }));
    return { s: s, dy: 0 };
  };
})();
