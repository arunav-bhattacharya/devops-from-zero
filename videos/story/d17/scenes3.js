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

  // step 8: why a wall can exist. A process asks the kernel for each file. The same server as in step 7; Nailbox is lower, so that its own folder and its wall fit beside it
  S[8] = function () {
    var s = '', BX = 144, AY = 166, NY = 324, MX = 500, MY = 312, MW = 284, MH = 212, KY = W.KER[1];
    var q = function (id, w, o) { return part('<g id="' + id + '"><g class="own"><rect x="' + -w / 2 + '" y="-23" width="' + w + '" height="46" rx="23" fill="#2F6FD8" stroke="#fff" stroke-width="2.400"/></g><text class="onb" x="0" y="8" text-anchor="middle" style="font-size:22px;font-weight:650;fill:#fff">Python, please</text></g>', KP(Object.assign({ now: [], cls: 'keep' }, o))); };
    s += k.rack17({ on: 0 }) + k.kernel17({ on: 0, now: ['3@kernel', '4@kernel', '6@kernel', '9@kernel'] }) + k.files17({ on: 0, now: ['6@two'] }, ['1@old']);
    // the wall comes last, but it stands behind Nailbox and its folder
    s += part('<rect class="own" x="122" y="296" width="682" height="246" rx="18" fill="#2F6FD8" fill-opacity=".07" stroke="#2F7FB5" stroke-width="6"/>', KP({ on: 9, now: [], wait: '@wall' }));
    s += k.proc17(0, BX, NY, 'nailbox', 'app.py', 'Nailbox', { on: 0, now: ['1@nailbox', '2@process', '5@process', '8@second'] }) + k.proc17(0, BX, AY, 'schedule', 'cron', 'A program of Ubuntu', { on: 6, now: ['6@processes', '7@first'], wait: '@two' });
    // the direct way stops
    s += t.ar('M' + (BX + 312) + ',' + (NY + 42) + ' H806', [818, NY + 42], { on: 2, off: 3, now: [], wait: '@take' }, '#B4553F', { dash: '10 8' }) + part(k.xmark(842, NY + 42), KP({ on: 2, off: 3, now: [], wait: '@cannot' }));
    // down to the kernel, up to the files, and back
    s += t.ar('M190,414 V552', [190, 564], { on: 3, now: [], wait: '@ask' }, NAVY, { a: 90 }) + t.ar('M1014,570 V552', [1014, 540], { on: 3, off: 6, now: [], wait: '@gets' }, NAVY, { a: -90 }) + t.ar('M250,570 V426', [250, 414], { on: 3, now: [], wait: '@gives' }, NAVY, { a: -90 });
    s += q('q8', 190, { on: 3, off: 4, wait: '@please' }) + q('a8', 190, { on: 6, off: 7, wait: '@ask' }) + q('b8', 190, { on: 6, off: 7, wait: '@ask' });
    s += k.duos(488, 176, 366, [['nailbox', 'It needs 3.11 or newer', 'The server has 3.10', 1, '@needs', '@new'], ['document', 'Files are on the disk', 'But not in its reach', 2, '@opens', '@itself'], ['linux', 'The kernel gets the file', 'And brings it to Nailbox', 3, '@gets', '@gives'], ['cpu', 'Disk and network', 'Only for the kernel', 4, '@disk', '@network'], ['nailbox', 'It knows what it hears', 'Only the kernel tells it', 5, '@knows', '@tells']], '6@kernel');
    // the second folder
    s += part('<rect class="hl" x="' + (MX - 7) + '" y="' + (MY - 7) + '" width="' + (MW + 14) + '" height="' + (MH + 14) + '" rx="19"/><rect class="own" x="' + MX + '" y="' + MY + '" width="' + MW + '" height="' + MH + '" rx="13" fill="#EDF2FA" stroke="#8DA3C4" stroke-width="1.800"/>' + text(MX + 20, MY + 36, 'A second folder', B) + k.py(MX + 18, MY + 58, 248, '3.14', '', 'Python') + k.row17(MX + 18, MY + 138, 248, 'document', 'Date library'), KP({ on: 6, now: ['6@folders'], wait: '@folders' }));
    s += t.ar('M642,570 V544', [642, 532], { on: 7, now: [], wait: '@fourteen' }, NAVY, { a: -90 }) + t.ar('M1014,570 V552', [1014, 540], { on: 7, now: [], wait: '@ten' }, NAVY, { a: -90 });
    s += part('<g id="ra8">' + k.py(0, 0, 150, '3.10') + '</g>', KP({ on: 7, now: [], cls: 'keep', wait: '@gets' })) + part('<g id="rb8">' + k.py(0, 0, 150, '3.14', 'ok') + '</g>', KP({ on: 7, now: [], cls: 'keep', wait: '@fourteen' }));
    s += t.txt(306, 522, 'No 3.10 here', { on: 8, wait: '@exist' }, { s: 'font-size:22px;font-weight:650' }) + part('<rect class="own" x="868" y="148" width="292" height="394" rx="14" fill="#fff" fill-opacity=".62"/>', KP({ on: 8, now: [], cls: 'keep', wait: '@never' }));
    s += t.tag('A wall: what the process can see', 463, 267, { on: 9, now: ['9@wall'], wait: '@wall' });
    return { s: s, dy: 0, go: each(9, function (n, mv) {
      var D = [190, 470], K = [385, 600], A0 = [470, AY + 42], AK = [595, 600], RA = [470, AY + 10], RB = [290, 430];
      if (n === 3 && mv) { var u = L(3, '@please', 0); k.go('q8', mv, [[0, D, 0], [u, D, 0], [u + 120, D, 1], [u + 900, K, 1], [u + 2100, [1014, 600], 1], [u + 2700, [1014, 600], 1], [u + 3000, [1014, 600], 0]]); } else k.go('q8', false, [[0, [1014, 600], 0]]);
      if (n === 6 && mv) { var v = L(6, '@ask', 0); k.go('a8', mv, [[0, A0, 0], [v, A0, 0], [v + 120, A0, 1], [v + 900, AK, 1]]); k.go('b8', mv, [[0, D, 0], [v, D, 0], [v + 120, D, 1], [v + 900, K, 1]]); } else { k.go('a8', false, [[0, AK]]); k.go('b8', false, [[0, K]]); }
      if (n === 7 && mv) { var a = L(7, '@gets', 0), b = L(7, '@fourteen', 0) - 600; k.go('ra8', mv, [[0, [940, 568], 0], [a, [940, 568], 0], [a + 120, [940, 568], 1], [a + 700, [456, 568], 1], [a + 1300, RA, 1]]); k.go('rb8', mv, [[0, [568, 568], 0], [b, [568, 568], 0], [b + 120, [568, 568], 1], [b + 700, [290, 568], 1], [b + 1300, RB, 1]]); } else { k.go('ra8', false, [[0, RA]]); k.go('rb8', false, [[0, RB]]); }
    }) };
  };

  S[9] = function () {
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
  S[10] = function () {
    var s = '', IX = 96, IY = 104, IW = 330, IH = 316, CX = 478, CW = 236, REG = [812, 104, 372, 316];
    s += k.imageBox(0, IX, IY, IW, IH, 'Image', { on: 1, off: '2@packed', now: ['1@image'], wait: '@image' }, { plain: 1, fs: 26 }) + k.imageBox(0, IX, IY, IW, IH, 'Image', { on: 2, now: ['2@packed', '4@image'], wait: '@packed' }, { plain: 1, fs: 26, n: 3 });
    [['Libraries', '@libraries'], ['Python 3.14', '@python'], ['A small Linux', '@linux']].forEach(function (r, i) { var hh = (IH - 74 - 16) / 3; s += t.txt(IX + IW / 2, IY + 60 + i * (hh + 8) + hh / 2 + 9, r[0], { on: 2, wait: r[1] }, { a: 'middle', s: 'font-size:26px;font-weight:700;fill:#fff' }); });
    [0, 1, 2].forEach(function (i) { var y = IY + i * 108; s += part('<g id="q9' + i + '">' + k.crate(CX, y, CW, 96, 'Container', { sign: 'container', fs: 24 }) + '</g>', KP({ on: 4, now: ['4@containers'], wait: L(4, '@many', 0) + i * 260 })); });
    // one container, open: its files come from the image
    s += k.nbBox(0, REG[0], IY, REG[2], IH, 'Container', 'container', { on: 1, off: '6@registry', now: ['1@container'], wait: 0 }) + part(k.row17(REG[0] + 34, IY + 76, 304, 'python', 'Python', 58) + k.row17(REG[0] + 34, IY + 146, 304, 'document', 'Its libraries', 58) + k.row17(REG[0] + 34, IY + 216, 304, 'linux', 'A small Linux', 58), KP({ on: 1, off: '6@registry', now: ['1@files'], wait: '@files' }));
    s += t.ar('M' + (IX + IW + 14) + ',' + (IY + 158) + ' H' + (REG[0] - 24), [REG[0] - 10, IY + 158], { on: 1, off: 4, now: [], wait: '@image' }, NAVY) + t.txt((IX + IW + REG[0]) / 2, IY + 140, 'The files come from here', { on: 1, off: 4, wait: '@image' }, { a: 'middle', s: 'font-size:24px;font-weight:600' });
    s += k.duoI('image', 96, 474, 532, 'An image is a packed copy', 'Of all files that a program needs', { on: 2, off: 5, now: ['2@image'], wait: '@packed' }, {}, { on: 2, off: 5, wait: '@files' }) + k.duoI('container', 652, 474, 532, 'The image does not change', 'Many containers start from it', { on: 4, off: 5, now: ['4@change'], wait: '@change' }, {}, { on: 4, off: 5, wait: '@many' });
    // the name in its parts
    s += k.anatomy(150, 498, [['python', 'The name', { on: 5, now: ['5@name'], wait: '@name' }, '#3570A3'], [':', '', { on: 5, now: ['5@colon'], wait: '@colon' }, '#46536C'], ['3.14-slim', 'The tag: 3.14, small', { on: 5, now: ['5@tag'], wait: '@tag' }, '#8A5C86', { on: 5, wait: '@says' }]], { z: 44, gap: 14 }).s;
    // the registry
    s += part('<rect class="hl" x="' + (REG[0] - 7) + '" y="' + (REG[1] - 7) + '" width="' + (REG[2] + 14) + '" height="' + (REG[3] + 14) + '" rx="20"/><rect class="sheet" x="' + REG[0] + '" y="' + REG[1] + '" width="' + REG[2] + '" height="' + REG[3] + '" rx="14"/>' + k.known('cloud', REG[0] + 38, REG[1] + 38, 42) + text(REG[0] + 72, REG[1] + 46, 'Registry', { s: 'font-size:26px;font-weight:700' }) + text(REG[0] + REG[2] - 20, REG[1] + 46, 'On the internet', { a: 'end', s: 'font-size:20px' }) + '<path class="rule" d="M' + (REG[0] + 18) + ',' + (REG[1] + 72) + ' h336"/>', KP({ on: 6, now: ['6@registry', '7@registry'], wait: '@registry' }));
    [['python', 'python'], ['nginx', 'nginx'], ['redis', 'redis'], ['postgres', 'postgres']].forEach(function (r, i) { var x = REG[0] + 18 + i % 2 * 172, y = REG[1] + 90 + Math.floor(i / 2) * 106; s += part('<g class="own"><rect x="' + x + '" y="' + y + '" width="164" height="92" rx="11" fill="#F4EDF3" stroke="#8A5C86" stroke-width="1.600"/></g>' + k.known(r[0], x + 34, y + 46, 42) + '<text class="mono" x="' + (x + 62) + '" y="' + (y + 53) + '" style="font-size:20px;font-weight:600">' + r[1] + '</text>', KP({ on: 6, now: [], wait: L(6, '@store', 0) + i * 170 })); });
    s += k.duoI('whale', REG[0], 456, REG[2], 'Docker Hub', 'The default registry', { on: 7, now: ['7@hub'], wait: '@hub' });
    // the image of a server is another thing
    s += k.duo(652, 474, 256, 'Image of a server', 'A disk with a kernel', { on: 3, off: 4, now: ['3@server'], wait: '@server' }, '#8DA3C4', {}, { on: 3, off: 4, wait: '@disk' }) + k.duo(928, 474, 256, 'This image', 'Files, and no kernel', { on: 3, off: 4, now: ['3@kernel'], wait: '@this' }, '#8A5C86', {}, { on: 3, off: 4, wait: '@no' });
    return { s: s, dy: 0, go: each(7, function (n, mv) { [0, 1, 2].forEach(function (i) { k.go('q9' + i, false, [[0, [0, 0], 1]]); if (mv && n === 4) { var u = L(4, '@many', 0) + i * 260, a = [-330, 110 - i * 108]; k.go('q9' + i, mv, [[0, a, 0], [u, a, 0], [u + 100, a, 1], [u + 800, [0, 0], 1]]); } }); }) };
  };
})();
