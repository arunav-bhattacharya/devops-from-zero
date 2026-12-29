/* Steps 10 to 13: a number by hand, SHA-256, two images with one tag, and why the test shop stayed good. Real output: redo/brief/runs/d48/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, O = k.gitops, G = k.git, X = k.X, tx = O.tx, mn = O.mn, NAVY = k.NAVY, V = X.KIND.mon[1], R = X.KIND.wed[1], BLU = '#3F66B0';
  // a plate with a burned number: (x, y) its middle
  X.plate = function (x, y, w, h, q, z, o, c) { return part('<rect class="hl" x="' + (x - w / 2 - 6) + '" y="' + (y - h / 2 - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="7" fill="#F2E3CC" stroke="' + (c || '#8A6A48') + '" stroke-width="2.600"/></g>' + mn(x, y + z * .35, q, z, 'middle', 700, '#4A2E1A'), KP(o)); };

  S[10] = function () {
    var s = '', CX = [250, 640, 1030], PY = 486, col = function (i, q, sum, res, c, o, o2, o3) { return X.sheet(CX[i] - 90, 180, 180, 128, q, 0, o, { c: c, z: 64 }) + part(mn(CX[i], 372, sum, 34, 'middle', 700), KP(o2)) + O.wire('M' + CX[i] + ',392 V422', [CX[i], 436], Object.assign({}, o3, { now: [] }), { a: 90 }) + X.plate(CX[i], PY, 130, 84, res, 54, o3, c); };
    s += k.one(410, 104, 460, 'The rule: add the digits', { on: 1, now: ['1@rule', '5@rule'], wait: '@rule' }, { h: 54, z: 26, mid: 1 });
    s += col(0, '18', '1 + 8 = 9', '9', V, { on: 1, now: ['2@eighteen'], wait: '@number' }, { on: 2, now: [], wait: '@one' }, { on: 2, now: ['3@numbers', '5@nine'], wait: '@nine' }) + col(1, '20', '2 + 0 = 2', '2', R, { on: 1, now: ['2@twenty'], wait: '@number' }, { on: 2, now: [], wait: '@two' }, { on: 2, now: ['3@numbers'], wait: '@two#2' });
    s += O.words(640, 584, 'Nobody chooses the numbers: they come from the content', { on: 3, off: 4, wait: '@nobody' }, { a: 'middle', z: 26 });
    s += col(2, '18', '1 + 8 = 9', '9', V, { on: 4, off: 5, now: ['4@same'], wait: '@same' }, { on: 4, off: 5, now: [], wait: '@always' }, { on: 4, off: 5, now: ['4@number'], wait: '@number' }) + O.words(1030, 166, 'A copy', { on: 4, off: 5, wait: '@same' }, { a: 'middle', z: 23 });
    s += col(2, '27', '2 + 7 = 9', '9', BLU, { on: 5, now: ['5@seven'], wait: 0 }, { on: 5, now: [], wait: '@seven' }, { on: 5, now: ['5@nine'], wait: '@nine' });
    var link = function (y, a, b, c, o) { return part('<path class="own" d="M' + CX[a] + ',' + (PY + 50) + ' V' + (y - 14) + ' q0,14 14,14 H' + (CX[b] - 14) + ' q14,0 14,-14 V' + (PY + 50) + '" fill="none" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>', KP(o)); };
    s += link(588, 0, 2, O.C.ok, { on: 4, off: 5, now: [], wait: '@number' }) + O.words(640, 624, 'The same content, the same number', { on: 4, off: 5, wait: '@number' }, { a: 'middle', z: 25, c: O.C.ok }) + X.sign(445, PY, 50, '!', { on: 4, off: 5, wait: '@different' }, O.C.ok);
    s += link(588, 0, 2, X.BAD, { on: 5, now: [], wait: '@also' }) + O.words(640, 616, 'Different content, the same number', { on: 5, wait: '@also' }, { a: 'middle', z: 25, c: '#8E3A26' });
    s += O.words(900, 140, 'Too weak', { on: 5, wait: '@weak' }, { z: 27, w: 700, c: '#8E3A26' }) + O.words(640, 651, 'A good rule: nobody finds such a pair', { on: 6, wait: '@good' }, { a: 'middle', z: 25, c: O.C.ok });
    return { s: s, dy: 0 };
  };

  var N1 = '7ee29791fc17e986b97128845622b077fb45e349fdb80523fac9dba879b4ad60', N2 = '5378796307535df3ec8d8b15a2e2dc5641419c3d3060cfe32238c0fa973f7aa3';
  S[11] = function () {
    k.dir = 'names';
    var s = '', W = 780, one = function (n, w, now) { return { on: n, now: now || [], wait: w }; };
    s += t.term(96, 104, W, 260, 'Terminal of Grace', { on: 1, now: [], wait: 0 }) + k.lines(96, 104, W, [['$ shasum -a 256 monday/1.4.2.txt wednesday/1.4.2.txt', one(1, '@name', ['2@shasum'])], [k.VIO('7ee29791fc17e986...') + '  monday/1.4.2.txt', one(2, '@calculates', ['3@result'])], [k.ORA('5378796307535df3...') + '  wednesday/1.4.2.txt', one(2, '@calculates', ['3@result'])], ['$ shasum -a 256 copy.txt', one(5, '@copies', ['5@copies'])], [k.VIO('7ee29791fc17e986...') + '  copy.txt', one(5, '@number', ['5@number'])]], 36);
    s += k.duoI('function', 900, 104, 284, 'SHA-256', 'A better rule', { on: 1, now: ['1@name'], wait: '@name' }, {}, { on: 1, wait: '@name' }) + k.duoI('digest', 900, 268, 284, 'Digest', 'Of the content', { on: 6, now: ['6@digest'], wait: '@digest' }, { c: 'k' }, { on: 6, wait: '@content' });
    s += O.words(96, 402, 'Monday: 18', { on: 3, wait: 0 }, { z: 23 }) + O.words(230, 402, 'and copy.txt: 18', { on: 5, wait: '@copies' }, { z: 23 }) + X.plate(640, 446, 1088, 60, N1, 25, { on: 3, now: ['3@characters', '5@stays', '6@number'], wait: 0 }, V);
    s += X.plate(640, 580, 1088, 60, N2, 25, { on: 3, now: ['3@characters'], wait: 0 }, R) + O.words(96, 538, 'Wednesday: 20', { on: 3, wait: 0 }, { z: 23 });
    s += part('<g class="own"><path d="M' + 161 + ',614 V626 H1119 V614" fill="none" stroke="' + BLU + '" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/></g><rect class="own" x="480" y="613" width="320" height="28" rx="8" fill="#F4F8FF"/>' + tx(640, 635, '64 characters: 0 to 9, a to f', 22, 'middle', 650, BLU), KP({ on: 3, now: [], wait: '@characters' }));
    s += X.sign(640, 512, 50, '!', { on: 4, wait: '@same' }, O.C.ok) + O.words(340, 538, 'Never found equal', { on: 4, wait: '@nobody' }, { z: 23, c: O.C.ok });
    return { s: s, dy: 0 };
  };

  S[12] = function () {
    k.dir = 'bookshop-places';
    var s = '', W = 800, Y = 396, H = 250, one = function (n, w, now) { return { on: n, now: now || [], wait: w }; }, A = [136, 470, 170, 124], B = [386, 470, 170, 124];
    s += t.term(96, 104, W, 274, 'The log of the two builds: branch main', { on: 1, now: [], wait: '@log' }) + k.lines(96, 104, W, [['$ docker push localhost:5001/bookshop:1.4.2', one(1, '@log', ['2@docker'])], ['...', one(2, '@sent')], ['1.4.2: digest: ' + k.VIO('sha256:6bb11f...') + ' size: 1572', one(2, '@last', ['2@last'])], ['$ docker push localhost:5001/bookshop:1.4.2', one(3, '@pushed', ['3@pushed'])], ['...', one(3, '@same')], ['1.4.2: digest: ' + k.ORA('sha256:92390b...') + ' size: 1572', one(4, 0, ['4@last'])]], 34);
    s += k.duoI('schedule', 920, 112, 264, 'Monday', 'Grace', { on: 1, now: ['2@monday'], wait: '@two' }, {}, { on: 1, wait: '@two' }) + k.duoI('schedule', 920, 230, 264, 'Wednesday', 'A colleague', { on: 1, now: ['3@wednesday'], wait: '@builds' }, {}, { on: 1, wait: '@builds' });
    s += k.store('r12', 96, Y, 500, H, 'Registry', { on: 2, now: ['2@registry'], wait: 0 }, { shelves: [600] });
    s += X.box('', A[0], A[1], A[2], A[3], 'mon', { on: 2, now: ['6@image'], wait: '@sent' }, { num: 1, at: .75, fs: 28 }) + X.box('', B[0], B[1], B[2], B[3], 'wed', { on: 3, now: ['3@image'], wait: '@pushed' }, { num: 1, at: .75, fs: 28 }) + part('<g id="k12">' + X.stkD(0, 0, '1.4.2', 24) + '</g>', { on: 2, cls: 'keep', wait: '@sent' });
    s += O.words(A[0] + 85, 634, 'Monday', { on: 2, wait: '@sent' }, { a: 'middle', z: 21 }) + O.words(B[0] + 85, 634, 'Wednesday', { on: 3, wait: '@pushed' }, { a: 'middle', z: 21 });
    // the two last lines, compared
    [['Tag', '1.4.2', '1.4.2', '=', '@tag', 0], ['Digest', '6bb1', '9239', '!', '@digest', 1]].forEach(function (q, i) { var y = Y + 34 + i * 82, c = ['#3F66B0', '#3F66B0'], d = [V, R], z = q[5] ? d : c, o = { on: 4, now: [], wait: q[4] }; s += O.words(630, y + 8, q[0], o, { z: 25 }) + part(O.chip(830, y, q[1], 50, { a: 'middle', c: z[0] }) + O.chip(1074, y, q[2], 50, { a: 'middle', c: z[1] }), KP(o)) + X.sign(952, y, 50, q[3], o, q[5] ? X.BAD : X.BLUE); });
    s += k.duoI('alarm', 630, Y + 156, 262, 'No warning', 'By default', { on: 5, now: ['5@warning'], wait: '@warning' }, {}, { on: 5, wait: '@default' }) + k.duoI('digest', 908, Y + 156, 276, '6bb1', 'Still finds it', { on: 6, now: ['6@digest'], wait: '@digest' }, {}, { on: 6, wait: '@finds' });
    return { s: s, dy: 0, go: G.go(6, [G.track('k12', [A[0] + 85, A[1] + 30, 1], [[3, '@same', [B[0] + 85, B[1] + 30, 1], 800]])]) };
  };

  S[13] = function () {
    var s = '', SX = 580, SW = 604, Y = [112, 390], H = 250, A = [131, 176, 170, 130], B = [131, 404, 170, 130], BX = 966, cy = function (i) { return Y[i] + 142; };
    s += k.store('r13', 96, 112, 240, 528, 'Registry', { on: 1, now: ['5@moved'], wait: 0 }, { shelves: [314, 542] });
    s += X.box('', A[0], A[1], A[2], A[3], 'mon', { on: 1, now: [], wait: 0 }, { num: 1, at: .75, fs: 28 }) + X.box('', B[0], B[1], B[2], B[3], 'wed', { on: 1, now: ['5@moved'], wait: '@wednesday' }, { num: 1, at: .75, fs: 28 }) + part('<g id="k13">' + X.stkD(0, 0, '1.4.2', 24) + '</g>', { on: 1, cls: 'keep', wait: 0 });
    [0, 1].forEach(function (i) { var o = { on: 1, now: [[['4@test']], [['5@production']]][i][0], wait: '@servers' }, n = i ? 5 : 3;
      s += k.srv('', SX, Y[i], SW, H, i ? 'Production server' : 'Test server', o) + O.podHole(BX, Y[i] + 72, 184, 136, { on: 1, wait: '@servers' }) + O.words(BX + 92, Y[i] + 228, 'Its own images', { on: 2, wait: '@keeps' }, { a: 'middle', z: 20 });
      s += part(k.known('cluster', SX + 74, cy(i), 72) + tx(SX + 74, cy(i) + 62, 'Kubernetes', 21, 'middle', 650), KP({ on: n, now: [n + (i ? '@asked' : '@kubernetes')], wait: i ? '@had' : '@kubernetes' }));
      s += O.words(816, cy(i) - 40, i ? '1.4.2?' : 'Do you have 1.4.2?', { on: n, wait: i ? '@had' : '@have' }, { a: 'middle', z: 22 }) + O.wire('M' + (SX + 124) + ',' + (cy(i) - 18) + ' H934', [952, cy(i) - 18], { on: n, wait: i ? '@had' : '@have' }) + O.wire('M952,' + (cy(i) + 26) + ' H724', [706, cy(i) + 26], { on: i ? 5 : 4, wait: i ? '@never' : '@got' }, { a: 180, c: i ? X.GREY : O.C.ok }) + O.words(828, cy(i) + 60, i ? 'No' : 'Yes, since Monday', { on: i ? 5 : 4, wait: i ? '@never' : '@got' }, { a: 'middle', z: 22, c: i ? O.C.mut : O.C.ok }); });
    s += O.words(BX + 92, cy(1) + 8, 'Empty', { on: 1, off: '5@asked', wait: '@servers' }, { a: 'middle', z: 22, c: O.C.mut });
    s += X.mov('b13', 160, 116, 'mon', '1.4.2', 1, { on: 1 }) + X.mov('c13', 160, 116, 'wed', '1.4.2', 1, { on: 5 });
    s += O.wire('M' + 566 + ',480 H372', [352, 480], { on: 5, wait: '@asked' }, { a: 180, c: R, w: 5, k: 1.7 }) + O.words(460, 452, 'Asks for', { on: 5, wait: '@asked' }, { a: 'middle', z: 22 }) + O.words(460, 516, '1.4.2', { on: 5, wait: '@asked' }, { a: 'middle', z: 24 });
    s += O.words(460, 214, 'No question', { on: 4, wait: '@not' }, { a: 'middle', z: 22, c: O.C.mut }) + O.words(460, 242, 'to the registry', { on: 4, wait: '@registry' }, { a: 'middle', z: 22, c: O.C.mut });
    s += part(k.tick(384, 326) + tx(406, 334, 'Tested', 24, 0, 700, O.C.ok), KP({ on: 6, now: [], wait: '@same' })) + part(k.xmark(384, 590) + tx(406, 598, 'Not tested', 24, 0, 700, '#8E3A26'), KP({ on: 6, now: [], wait: '@different' }));
    return { s: s, dy: 0, go: G.go(6, [G.track('k13', [A[0] + 85, A[1] + 30, 1], [[1, '@wednesday', [B[0] + 85, B[1] + 30, 1], 700]]), G.track('b13', [BX + 92, cy(0) - 2, 1], []), G.track('c13', [B[0] + 85, B[1] + 65, 0], [[5, '@asked+700', [B[0] + 85, B[1] + 65, 1], 60], [5, '@asked+800', [BX + 92, cy(1) - 2, 1], 1100]])]) };
  };
})();
