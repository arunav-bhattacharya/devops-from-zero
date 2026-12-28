/* Steps 7 to 9: a process, the container around it, the image. Steps 7 and 8 have the same big picture (parts-world.js). In step 8 the camera goes into the container and comes back out. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, each = k.each, W = k.W17, C1 = W.C1, C2 = W.C2, F = W.FILES, T20 = 'font-size:20px;font-weight:600';
  var PX = C1[0] + 24, PY = C1[1] + 50;      // the process of Nailbox: the same place in both steps

  S[7] = function () {
    var s = '', FX = F[0] + 18, FY = F[1] + 300, P2 = [[PX, 322, 'shell', 'sshd', 'Process 640'], [PX, 434, 'schedule', 'cron', 'Process 702']], x1 = PX + 302, i;
    s += k.rack17({ on: 0 }) + k.kernel17({ on: 0, now: ['3@kernel'] });
    // the ways from each process to the files
    [PY + 42, 364, 476].forEach(function (y, i) { s += t.ar('M' + (x1 + 6) + ',' + y + ' H468 V' + (F[1] + 92) + ' H' + (F[0] - 18), [F[0] - 6, F[1] + 92], { on: 5, off: i ? 6 : 99, now: [], wait: L(5, '@same', 0) + i * 160 }, NAVY); });
    s += k.files17({ on: 0, now: ['5@files'] }, ['6@python']);
    s += part('<g>' + k.fileD(FX, FY, 'app.py', 'source', 'off') + '</g>', KP({ on: 0, now: ['1@file'] }));
    s += k.proc17('p7', PX, PY, 'nailbox', 'app.py', 'Process 812', { on: 1, now: ['2@program', '6@nailbox'], wait: 0 });
    P2.forEach(function (q, i) { s += k.proc17(0, q[0], q[1], q[2], q[3], q[4], { on: 4, now: ['4@processes'], wait: L(4, '@many', 0) + i * 300 }); });
    s += t.ar('M' + (PX + 40) + ',562 V' + (PY + 104), [PX + 40, PY + 92], { on: 3, off: 4, now: [], wait: '@starts' }, NAVY, { a: -90 }) + part(k.row17(PX + 70, PY + 170, 232, 'memory', 'Its memory', 56), KP({ on: 3, off: 4, now: ['3@memory'], wait: '@memory' }));
    s += k.duos(488, 424, 366, [['source', 'A file with code', 'It does nothing yet', 1, '@file', '@nothing'], ['cpu', 'A process', 'A program that runs', 2, '@program', '@now'], ['linux', 'The kernel', 'It starts each process', 3, '@kernel', '@starts'], ['cpu', 'Many processes', 'Beside each other', 4, '@many', '@beside'], ['python', 'All share one Python', 'They see the same files', 5, '@share', '@python'], ['nailbox', 'The trouble of Nailbox', 'It saw Python 3.10', 6, '@trouble', '@python']]);
    return { s: s, dy: 0, go: each(6, function (n, mv) { k.go('p7', false, [[0, [0, 0], n ? 1 : 0]]); if (mv && n === 1) { var u = L(1, '@start', 0), a = [FX - PX, FY - PY - 20]; k.go('p7', mv, [[0, a, 0, .7], [u - 100, a, 0, .7], [u, a, 1, .7], [u + 900, [0, 0], 1, 1]]); } }) };
  };

  S[8] = function () {
    var s = '', w = '', q = { now: [] }, IN = [[C1[0] - 6, C1[1] - 6, C1[2] + 12, C1[3] + 12], [100, 100, 560, 545]], RX = 692, RW = 492;
    k.VIEW.in8 = IN;
    w += '<g id="o8">' + k.rack17({ on: 0 }) + k.kernel17({ on: 0, now: ['5@kernel'] }) + k.files17({ on: 0, now: [] }) + '</g>';
    w += t.ar('M' + (C1[0] + 175) + ',544 V562', [C1[0] + 175, 572], { on: 5, now: [], wait: '@uses' }, '#2F6FD8', { a: 90, w: 5 }) + t.ar('M' + (C2[0] + 175) + ',544 V562', [C2[0] + 175, 572], { on: 7, now: [], wait: '@beside' }, '#2F6FD8', { a: 90, w: 5 });
    w += k.walls17('w8', C1, 'Container', { on: 1, now: ['1@walls', '6@ready'], wait: 0 }) + k.proc17(0, PX, PY, 'nailbox', 'app.py', 'A process', { on: 0, now: ['1@process'] });
    w += k.inside17(C1, '3.14', { on: 2, now: ['2@files'], wait: '@files' }, { on: 3, now: ['3@list'], wait: '@list' }, { on: 3, now: ['3@network'], wait: '@network' });
    w += k.walls17('x8', C2, 'Container 2', { on: 7, now: ['7@two'], wait: '@two' }) + k.proc17(0, C2[0] + 24, PY, 'python', 'test.py', 'A process', { on: 7, now: [], wait: L(7, '@containers', 0) + 200 }) + k.inside17(C2, '3.10', { on: 7, now: [], wait: '@pythons' }, { on: 7, now: [], wait: '@pythons+150' }, { on: 7, now: [], wait: '@pythons+300' });
    s += '<defs><clipPath id="c8clip"><rect x="0" y="92" width="1280" height="622"/></clipPath></defs><g clip-path="url(#c8clip)"><g id="w8cam">' + w + '</g></g>';
    // beside the open container, while the camera is in it
    s += k.duoI('document', RX, 150, RW, 'Its own files', 'It does not see those of the server', { on: 2, off: 4, now: ['2@sees'], wait: '@only' }, {}, { on: 2, off: 4, wait: '@only+300' }) + k.duoI('python', RX, 266, RW, 'Its own Python', 'Here 3.14, as on the laptop', { on: 2, off: 4, now: ['2@python'], wait: '@python' }) + k.duoI('log', RX, 382, RW, 'Its own list of processes', 'It sees only itself', { on: 3, off: 4, now: ['3@list'], wait: '@list' }) + k.duoI('network', RX, 498, RW, 'Its own network', 'With its own ports', { on: 3, off: 4, now: ['3@network'], wait: '@network' });
    // back out: what the container is not
    s += k.duo(514, 170, 322, 'Not a computer', 'A process with walls', { on: 4, off: 7, now: ['4@computer'], wait: '@computer' }, '#C07F6E', {}, { on: 4, off: 7, wait: '@computer+200' }) + k.duo(514, 288, 322, 'The same kernel', 'That of the server', { on: 5, off: 7, now: ['5@kernel'], wait: '@kernel' }, '#8DA3C4', {}, { on: 5, off: 7, wait: '@server' }) + k.duo(514, 406, 322, 'Ready very fast', 'In less than a second', { on: 6, off: 7, now: ['6@ready'], wait: '@ready' }, '#7FA487', {}, { on: 6, off: 7, wait: '@less' });
    return { s: s, dy: 0, go: each(7, function (n, mv) {
      if (n === 2) k.cam('w8', mv, [[0, null], [L(2, '@walls', 0), null], [L(2, '@walls', 0) + 1500, 'in8']]); else if (n === 4) k.cam('w8', mv, [[0, 'in8'], [80, 'in8'], [1050, null]]); else k.cam('w8', false, [[0, n === 3 ? 'in8' : null]]);
      k.see('o8', n === 3 || n === 2 ? 0 : 1); if (mv && n === 2) k.fade('o8', mv, L(2, '@walls', 0) + 300, 0, 700); if (mv && n === 4) k.fade('o8', mv, 400, 1, 600);
      k.go('w8', false, [[0, [0, 0], n ? 1 : 0]]); if (mv && n === 1) { var u = L(1, '@walls', 0); k.go('w8', mv, [[0, [0, 0], 0, 1.16], [u - 100, [0, 0], 0, 1.16], [u + 80, [0, 0], 1, 1.12], [u + 700, [0, 0], 1, 1]]); }
    }) };
  };

  // step 9: the image, the containers from it, its name, the store
  S[9] = function () {
    var s = '', IX = 96, IY = 104, IW = 330, IH = 316, CX = 478, CW = 236, REG = [812, 104, 372, 316];
    s += k.imageBox(0, IX, IY, IW, IH, 'Image', { on: 1, off: '2@packed', now: ['1@image'], wait: '@image' }, { plain: 1, fs: 26 }) + k.imageBox(0, IX, IY, IW, IH, 'Image', { on: 2, now: ['2@packed', '3@image'], wait: '@packed' }, { plain: 1, fs: 26, n: 3 });
    [['Libraries', '@libraries'], ['Python 3.14', '@python'], ['A small Linux', '@linux']].forEach(function (r, i) { var hh = (IH - 74 - 16) / 3; s += t.txt(IX + IW / 2, IY + 60 + i * (hh + 8) + hh / 2 + 9, r[0], { on: 2, wait: r[1] }, { a: 'middle', s: 'font-size:26px;font-weight:700;fill:#fff' }); });
    [0, 1, 2].forEach(function (i) { var y = IY + i * 108; s += part('<g id="q9' + i + '">' + k.crate(CX, y, CW, 96, 'Container', { sign: 'container', fs: 24 }) + '</g>', KP({ on: 3, now: ['3@containers'], wait: L(3, '@many', 0) + i * 260 })); });
    // one container, open: its files come from the image
    s += k.nbBox(0, REG[0], IY, REG[2], IH, 'Container', 'container', { on: 1, off: '5@registry', now: ['1@container'], wait: 0 }) + part(k.row17(REG[0] + 34, IY + 76, 304, 'python', 'Python', 58) + k.row17(REG[0] + 34, IY + 146, 304, 'document', 'Its libraries', 58) + k.row17(REG[0] + 34, IY + 216, 304, 'linux', 'A small Linux', 58), KP({ on: 1, off: '5@registry', now: ['1@files'], wait: '@files' }));
    s += t.ar('M' + (IX + IW + 14) + ',' + (IY + 158) + ' H' + (REG[0] - 24), [REG[0] - 10, IY + 158], { on: 1, off: 3, now: [], wait: '@image' }, NAVY) + t.txt((IX + IW + REG[0]) / 2, IY + 140, 'The files come from here', { on: 1, off: 3, wait: '@image' }, { a: 'middle', s: 'font-size:24px;font-weight:600' });
    s += k.duoI('image', 96, 474, 532, 'An image is a packed copy', 'Of all files that a program needs', { on: 2, off: 4, now: ['2@image'], wait: '@packed' }, {}, { on: 2, off: 4, wait: '@files' }) + k.duoI('container', 652, 474, 532, 'The image does not change', 'Many containers start from it', { on: 3, off: 4, now: ['3@change'], wait: '@change' }, {}, { on: 3, off: 4, wait: '@many' });
    // the name in its parts
    s += k.anatomy(150, 498, [['python', 'The name', { on: 4, now: ['4@name'], wait: '@name' }, '#3570A3'], [':', '', { on: 4, now: ['4@colon'], wait: '@colon' }, '#46536C'], ['3.14-slim', 'The tag: 3.14, small', { on: 4, now: ['4@tag'], wait: '@tag' }, '#8A5C86', { on: 4, wait: '@says' }]], { z: 44, gap: 14 }).s;
    // the registry
    s += part('<rect class="hl" x="' + (REG[0] - 7) + '" y="' + (REG[1] - 7) + '" width="' + (REG[2] + 14) + '" height="' + (REG[3] + 14) + '" rx="20"/><rect class="sheet" x="' + REG[0] + '" y="' + REG[1] + '" width="' + REG[2] + '" height="' + REG[3] + '" rx="14"/>' + k.known('cloud', REG[0] + 38, REG[1] + 38, 42) + text(REG[0] + 72, REG[1] + 46, 'Registry', { s: 'font-size:26px;font-weight:700' }) + text(REG[0] + REG[2] - 20, REG[1] + 46, 'On the internet', { a: 'end', s: 'font-size:20px' }) + '<path class="rule" d="M' + (REG[0] + 18) + ',' + (REG[1] + 72) + ' h336"/>', KP({ on: 5, now: ['5@registry', '6@registry'], wait: '@registry' }));
    [['python', 'python'], ['nginx', 'nginx'], ['redis', 'redis'], ['postgres', 'postgres']].forEach(function (r, i) { var x = REG[0] + 18 + i % 2 * 172, y = REG[1] + 90 + Math.floor(i / 2) * 106; s += part('<g class="own"><rect x="' + x + '" y="' + y + '" width="164" height="92" rx="11" fill="#F4EDF3" stroke="#8A5C86" stroke-width="1.600"/></g>' + k.known(r[0], x + 34, y + 46, 42) + '<text class="mono" x="' + (x + 62) + '" y="' + (y + 53) + '" style="font-size:20px;font-weight:600">' + r[1] + '</text>', KP({ on: 5, now: [], wait: L(5, '@store', 0) + i * 170 })); });
    s += k.duoI('whale', REG[0], 456, REG[2], 'Docker Hub', 'Docker asks here first', { on: 6, now: ['6@hub'], wait: '@hub' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { [0, 1, 2].forEach(function (i) { k.go('q9' + i, false, [[0, [0, 0], 1]]); if (mv && n === 3) { var u = L(3, '@many', 0) + i * 260, a = [-330, 110 - i * 108]; k.go('q9' + i, mv, [[0, a, 0], [u, a, 0], [u + 100, a, 1], [u + 800, [0, 0], 1]]); } }); }) };
  };
})();
