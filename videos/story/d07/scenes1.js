/* Steps 4 to 7: Zoe starts the script by hand and it works; the five lines of the script; the recipe for a substitute cook (the comparison, one time). */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D7, o = D.o, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, X = 96, W = 1088, i;

  // step 4
  S[4] = function () {
    k.shell = 'bash'; k.dir = '~'; var s = '', TX = 460, TW = 724, tx = TX + 12, w = TW - 24, y = function (i) { return 160 + i * 36; }, T = {}, C4 = { off: 4 }, OFF = { off: '9@works' };
    s += t.who('Zoe', 152, 196, 1.15, { on: 0, now: ['1@zoe'] }, {}, 0) + [['0', 0, [22, 0], '22:00', { off: '5@starts' }], ['5', '@starts', [22, 10], '22:10', {}]].map(function (q) { return D.night(330, 160, 52, o(+q[0], q[1], q[4]), q[2]) + part(D.mono(330, 246, q[3], 24, 0, 'middle', 700), KP(o(+q[0], q[1], Object.assign({ now: [] }, q[4])))); }).join('');
    // the shop, closed and then open with the old copy
    s += D.card(X, 268, 340, 246, k.known('bookshop', X + 54, 322, 64) + text(X + 100, 316, 'Bookshop', { s: 'font-size:27px;font-weight:700' }) + text(X + 100, 346, 'An online shop', { c: 'k', s: 'font-size:22px' }), o(1, '@bookshop', { now: ['1@bookshop'] }));
    s += part(D.box(X + 20, 376, 300, 46, '#FBEAE4', '#C98F80', 10) + text(X + 170, 407, 'Closed', D.mid(23, D.CLAY)), KP(o(1, '@shop', { off: '2@open' }))) + part(D.box(X + 20, 376, 300, 46, '#E3F1EA', '#7FB59B', 10) + text(X + 170, 407, 'Open again', D.mid(23, D.OK)), KP(o(2, '@open')));
    s += D.mv('db2', D.box(-150, -30, 300, 60, '#EAF0FA', '#8DA3C4', 11) + k.known('disk', -118, 0, 40) + D.mono(-88, 7, 'shop.db', 21, 0, 0, 700) + text(138, 7, '11 days', { a: 'end', s: 'font-size:21px;font-weight:600' }), { on: 2 });
    T.db2 = [[X + 170, 620, 0], [2, '@old', { o: 1 }, 200], [2, '@copy', { y: 466 }, 700, 100]];
    // the terminal
    s += t.term(TX, 92, TW, 422, 'Terminal', o(0, 0)) + D.prompt(tx, y(0), { on: 0, off: '3@cat' });
    s += t.cmd(tx, y(0), w, '$ cat backup.log', o(3, '@cat', { off: 4, now: ['3@cat'] })); for (i = 0; i < 11; i++) s += t.cmd(tx, 188 + i * 29, 300, 'backup done', o(3, L(3, '@reads', 0) + i * 120, C4));
    s += part('<text class="own" x="1010" y="350" text-anchor="middle" style="font-size:120px;font-weight:700;fill:#E9EBEE">11</text><text class="own" x="1010" y="396" text-anchor="middle" style="font-size:24px;font-weight:600;fill:#C8D2E4">lines, all good</text>', KP(o(3, '@eleven', C4)));
    s += t.cmd(tx, y(0), w, '$ ls -l /srv/backup', o(4, 0, { now: ['4@folder'] })) + t.cmd(tx, y(1), w, D.red('total 0'), o(4, '@no', { now: ['4@no'] })) + t.cmd(tx, y(3), w, '$ ./backup.sh', o(5, '@starts', { now: ['5@starts'] })) + t.cmd(tx, y(4), w, 'backup done', o(6, 0)) + t.cmd(tx, y(6), w, '$ ls -l /srv/backup', o(6, '@now')) + t.cmd(tx, y(7), w, D.LS('3 22:10'), o(6, '@file', { now: ['6@file'] }));
    // what the log says, and what is in the folder
    s += k.duoI('log', X, 542, 532, 'The log', '11 times backup done', { on: 3, off: '7@byte', now: [], wait: '@eleven' }, { c: 'k' }) + k.duoI('document', 652, 542, 532, 'The folder', 'No file', { on: 4, off: '6@file', now: [], wait: '@no' }, { s: 'font-weight:650;fill:' + D.CLAY }) + k.duoI('document', 652, 542, 532, 'The folder', 'shop.dump, 212434 bytes', { on: 6, off: '7@byte', now: [], wait: '@file' }, { s: 'font-weight:650;fill:' + D.OK });
    // the size of a file, in letters
    s += D.card(X, 538, 400, 102, D.box(X + 24, 556, 66, 66, '#DCE5F4', '#2F6FD8', 10) + D.mono(X + 57, 602, 'Z', 40, 0, 'middle', 700) + text(X + 112, 582, '1 byte', { s: 'font-size:28px;font-weight:700' }) + text(X + 112, 616, 'The space for one letter', { c: 'k', s: 'font-size:22px' }), o(7, '@byte', { off: 8, now: ['7@letter'] }));
    s += D.card(520, 538, 664, 102, k.fileSign(572, 589, 62) + text(622, 582, '212434 bytes', { s: 'font-size:28px;font-weight:700' }) + text(622, 616, 'As long as a book of about 100 pages', { c: 'k', s: 'font-size:22px' }), o(7, '@long', { off: 8, now: ['7@book'] }));
    [['1 megabyte', 'One million bytes', '@megabyte'], ['1 gigabyte', 'One thousand megabytes', '@gigabyte']].forEach(function (q, i) { s += D.card(i ? 652 : X, 538, 532, 102, text((i ? 652 : X) + 28, 582, q[0], { s: 'font-size:30px;font-weight:700;fill:#1F4FA8' }) + text((i ? 652 : X) + 28, 616, q[1], { s: 'font-size:23px;font-weight:600' }), o(8, q[2], { off: 9, now: ['8' + q[2]] })); });
    // by hand and by night
    s += D.card(X, 538, 532, 102, k.known('person', X + 56, 589, 60) + text(X + 104, 599, 'Zoe starts it', { s: 'font-size:28px;font-weight:700' }) + D.signSvg(X + 484, 589, 0, 1.2), o(9, '@works', { now: ['9@works'] })) + D.card(652, 538, 532, 102, D.nightSvg(708, 589, 32, [2, 0]) + text(756, 599, 'The night starts it', { s: 'font-size:28px;font-weight:700' }) + D.signSvg(1136, 589, 1, 1.2), o(9, '@fails', { now: ['9@fails'] }), 1);
    return { s: s, dy: 0, go: D.go(9, T) };
  };

  // step 5: the five lines, and what each one does
  S[5] = function () {
    var s = '', EW = 640, f = { H: 48 }, ey = 194, FX = 772, T = {}, mk = function (n) { return { now: [n] }; };
    s += D.word(X, 156, 'Script', 'A text file with commands', o(0, 0), o(1, '@text'));
    s += D.script(X, ey, EW, [['sh', mk('2@first')], ['cd', mk('3@goes')], ['rm', mk('4@deletes')], ['ex', mk('5@tool')], ['ec', mk('6@last')]], o(1, '@file'), f);
    s += k.folder(FX, ey, 412, 308, D.DIR, o(1, '@file', { now: ['3@folder'] }));
    s += D.mv('od3', D.dump('shop.dump', 'The old one', '', 112)) + D.mv('nw3', D.dump('shop.dump', 'The new one', 'good', 112), { on: 5 });
    T.od3 = [[FX + 206, ey + 146, 0], [1, '@file', { o: 1 }, 260], [4, '@old', { x: FX + 206, y: ey + 330, o: 0 }, 700]]; T.nw3 = [[FX + 206, ey + 20, 0], [5, '@writes', { o: 1 }, 200], [5, '@new', { y: ey + 146 }, 700, -100]];
    // below: one time and many times; the program; the open question
    s += k.duoI('source', X, 536, 532, 'You write it', 'One time', { on: 1, off: 2, now: ['1@write'], wait: '@write' }, { c: 'k' }) + k.duoI('restart', 652, 536, 532, 'You start it', 'Many times', { on: 1, off: 2, now: ['1@start'], wait: '@start' }, { c: 'k' });
    s += k.duoI('shell', X, 536, 640, 'bash', 'The shell reads the file, line by line', { on: 2, off: 6, now: ['2@bash'], wait: '@bash' }, { c: 'k' });
    s += D.card(X, 530, W, 110, D.mono(X + 32, 594, 'echo "backup done"', 26, 0, 0, 700), o(6, '@writes', { now: ['6@done'] })) + t.txt(X + 372, 594, 'After the tool, or because of the tool?', { on: 7, wait: '@look' }, { s: 'font-size:29px;font-weight:700' });
    return { s: s, dy: 0, go: D.go(7, T) };
  };

  // the recipe at the right
  var RX = 818, RW = 366, HEAD = function (u, v) { var h = D.head(u, v); return h; };
  S[6] = function () {
    var s = '', T = {}, a = D.at(28, -8), dr = D.at(-88, 6), out = D.at(112, -34), sb = D.at(-58, -22), h, d1 = D.drawerAt(0);
    s += D.kitchen({ on: 0, now: ['1@kitchen'] }) + D.pot(o(0, 0)) + D.open1('o4', o(0, 0));
    s += D.man('p4r', D.COOK, { on: 0, now: ['1@cook'] }) + D.man('p4s', D.SUB, { on: 2, now: ['2@substitute'], wait: '@substitute' });
    s += k.duo(RX, 112, RW, 'The regular cook', 'Knows each drawer', { on: 1, off: '2@recipe', now: ['1@cook'], wait: '@cook' }, 0, 0, { on: 1, off: '2@recipe', wait: '@knows' });
    s += D.recipe(RX, 112, RW, 4, o(2, '@recipe', { now: ['2@recipe'] }), [['1  Take the large spoon', o(2, '@recipe', { now: ['3@large'] })], ['2  Stir the soup', o(2, '@recipe')], ['3  Serve the soup', o(2, '@recipe')], ['Drawer 1: the large spoon', o(5, '@names', { now: ['5@names'] })]]);
    s += k.duoI('d7cook', RX, 448, RW, 'A substitute', 'New in this kitchen', { on: 2, now: ['2@kitchen'], wait: '@substitute' }, { c: 'k' });
    s += t.txt(RX + RW / 2, 602, 'Which drawer?', { on: 3, off: '4@not', wait: '@which' }, D.mid(30, '#1F4FA8')) + t.txt(RX + RW / 2, 602, 'Not written down', { on: 4, off: 5, wait: '@not' }, D.mid(30, D.CLAY)) + t.txt(RX + RW / 2, 602, 'Now it is clear', { on: 5, wait: '@names' }, D.mid(30, D.OK));
    // ten drawers, one question for each
    for (i = 0; i < 10; i++) { var p = D.drawerAt(i); s += part('<g class="own"><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="13" fill="#2F6FD8" stroke="#fff" stroke-width="2.500"/><text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 7).toFixed(1) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">?</text></g>', KP(o(3, L(3, '@which', 0) + i * 110, { off: 5 }))); }
    s += t.tag('Drawer 1', d1[0] + 10, d1[1] - 74, { on: 5, wait: '@drawer', now: ['5@drawer'] });
    T.o4 = [[0, 0, 0], [1, '@each', { o: 1 }, 200], [2, 0, { o: 0 }, 200], [5, '@drawer', { o: 1 }, 220]];
    T.p4r = [[a[0], a[1], 1], [1, '@knows', { x: dr[0], y: dr[1] }, 700, -200], [2, '@evening', { x: a[0], y: a[1] }, 500], [2, '@substitute', { x: out[0], y: out[1], o: 0 }, 500]];
    T.p4s = [[out[0], out[1], 0], [2, '@who', { o: 1 }, 200], [2, '@who', { x: sb[0], y: sb[1] }, 1000]];
    return { s: s, dy: 2, go: D.go(5, T) };
  };

  // step 7
  S[7] = function () {
    var s = '', T = {}, p = D.at(48, 4), h = D.head(48, 4), pt = D.at(68, 40, 58), F6 = RX, M = function (id, more, q) { return D.man(id, Object.assign({}, D.SUB, more), q); };
    s += D.kitchen({ on: 0, now: [] }) + D.pot(o(0, 0, { off: 5 })) + D.pot(o(5, 0, { now: ['5@empty'] }), 1);
    s += '<g transform="translate(' + p[0] + ' ' + p[1] + ')">' + M('p5a', {}, { on: 0, off: '2@stop', now: [] }) + M('p5b', { pose: 'raise' }, { on: 2, off: '3@taste', wait: '@stop', now: ['2@stop'] }) + M('p5c', { mood: 'happy' }, { on: 3, off: '5@cook', wait: '@taste', now: ['3@taste'] }) + M('p5d', { mood: 'wow', pose: 'raise' }, { on: 5, wait: '@cook', now: ['5@cook'] }) + '</g>';
    s += D.mv('sp5', D.spoon(0, 0, 1.5), { on: 3, off: '5@cook' }); T.sp5 = [[pt[0] - 4, pt[1] - 6, 0], [3, '@taste', { o: 1 }, 160], [3, '@taste', { x: h[0] + 12, y: h[1] + 62 }, 620, 100]];
    s += D.recipe(RX, 112, RW, 5, o(0, 0, { off: '4@script' }), [['1  Take the large spoon', o(0, 0, { off: '4@script' })], ['2  Stir the soup', o(0, 0, { off: '4@script' })], ['3  Serve the soup', o(0, 0, { off: '4@script' })], ['A step fails? Stop.', o(2, '@fails', { off: '4@script', now: ['2@stop'] })], ['Taste it before it goes out.', o(3, '@taste', { off: '4@script', now: ['3@taste'] })]]);
    s += t.txt(RX + RW / 2, 540, 'The plates stay empty', { on: 2, off: 3, wait: '@serve' }, D.mid(27, D.CLAY)) + t.txt(RX + RW / 2, 540, 'Good for the guests', { on: 3, off: 4, wait: '@guests' }, D.mid(27, D.OK));
    s += D.plates(RX + RW / 2 - 104, 598, o(2, '@serve', { off: 3 })) + D.plates(RX + RW / 2 - 104, 598, o(3, '@guests', { off: 4 }), 1);
    // the script beside it
    s += D.card(RX, 112, RW, 200, k.fileSign(RX + 66, 190, 90) + text(RX + 128, 176, 'The script', { s: 'font-size:27px;font-weight:700' }) + D.mono(RX + 128, 212, 'backup.sh', 22), o(4, '@script', { now: ['4@script'] })) + part(D.nightSvg(RX + 48, 272, 24, [2, 0]) + text(RX + 86, 280, 'A substitute starts it', { s: 'font-size:23px;font-weight:600' }), KP(o(4, '@night')));
    s += k.duoI('d7cook', RX, 340, RW, 'A cook', 'Sees the empty pot', { on: 5, now: ['5@sees'], wait: '@cook' }, { c: 'k' }, { on: 5, wait: '@sees' });
    s += k.duoI('source', RX, 460, RW, 'A script', 'Sees nothing', { on: 6, now: ['6@nothing'], wait: '@script' }, { s: 'fill:' + D.CLAY + ';font-weight:650' }, { on: 6, wait: '@nothing' }) + t.txt(RX + RW / 2, 602, 'Tell it what to check', { on: 6, wait: '@tell' }, D.mid(27, D.BLUE));
    return { s: s, dy: 2, go: D.go(6, T) };
  };
})();
