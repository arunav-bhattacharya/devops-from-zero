/* Steps 2 to 6: the database and its door, the log, the history, the search in it, the copies. */
(function () {
  var k = KIT, S = k.S, t = k.work, L = k.when, Z = k.d64, O = Z.O, C = Z.C, tx = Z.tx, mn = Z.mn, D = k.tokd;

  S[2] = function () {
    var s = '', DX = 760, DW = 424, LX = 792, LW = 360, LY = 246, P = [['The shop', 'browser', 126], ['The labels', 'document', 306], ['The stock', 'package', 486]], ry = LY + 30;
    s += Z.face('daniel', 290, 420, 3.4, O(1, 0, { off: 2, n: ['1@daniel'] }));
    s += k.duoI('greenleaf', 420, 292, 300, 'Greenleaf', 'The web shop', O(1, '@greenleaf', { off: 2, h: 1 }), {}, O(1, '@greenleaf', { off: 2 }));
    s += Z.db(DX, 112, DW, 528, 'Database', O(3, '@database', { h: 1 }), { r: 42 });
    s += Z.list('l2', LX, LY + 30, LW, O(1, '@list', { h: 1, n: ['2@list', '3@lists'] }), { H: 60 });
    P.forEach(function (q, i) { s += Z.sheet(96, q[2], 236, 116, k.known(q[1], 146, q[2] + 58, 56) + tx(186, q[2] + 67, q[0], 25, 0, 650), O(2, i ? '@program' : '@more', { h: !i, n: i ? [] : ['7@shop'] })) + t.ar('M344,' + (q[2] + 58) + ' H' + (DX - 26), [DX - 14, q[2] + 58], O(3, '@database', { off: 4 }), '#4F7DB8') + t.ar(i === 1 ? 'M344,364 H766' : 'M344,' + (q[2] + 58) + ' C560,' + (q[2] + 58) + ' 560,' + (364 + (i - 1) * 54) + ' 766,' + (364 + (i - 1) * 54), [778, 364 + (i - 1) * 54], O(2, '@needs', { off: '3@database' }), '#4F7DB8'); });
    // one question and its answer, then one order
    s += t.ar('M344,160 H' + (DX - 26), [DX - 14, 160], O(4, 0, { off: 6 }), '#4F7DB8') + Z.word(546, 160, 'olive tree?', '', O(4, '@question', { off: 5 }), 26);
    s += t.ar('M' + (DX - 12) + ',214 H356', [344, 214], O(4, '@eighty', { off: 5 }), C.OK, { a: 180 }) + Z.word(546, 214, '89 euros', 'ok', O(4, '@eighty', { off: 5 }), 26);
    s += Z.word(546, 160, 'olive tree = 1', 'bad', O(5, '@order', { off: 6 }), 26) + Z.whatif(546, 232, O(5, '@order', { off: 6 })) + Z.t(546, 300, 'The database cannot', O(5, '@cannot', { off: 6 }), 25, 'middle', 650) + Z.t(546, 332, 'let everybody in', O(5, '@cannot', { off: 6 }), 25, 'middle', 650);
    // the door: a wall with a form in it
    s += Z.p(Z.R(DX - 48, 112, 20, 528, 8, '#8896AE', '#5F6F8C', 2), O(6, '@database'));
    s += Z.sheet(372, 206, 318, 316, k.known('key', 408, 246, 42) + tx(440, 255, 'Sign in', 28, 0, 700) + tx(396, 306, 'Name', 22, 0, 600, C.MUT) + Z.R(396, 316, 270, 52, 10, '#F4F7FC', '#A9B9D6', 2) + tx(396, 408, 'Password', 22, 0, 600, C.MUT) + Z.R(396, 418, 270, 52, 10, '#F4F7FC', '#A9B9D6', 2), O(6, '@name', { h: 1, n: ['6@sign'] }));
    s += Z.p(mn(414, 351, 'shop', 25), O(7, '@name')) + Z.p(mn(414, 453, '••••••••••', 25), O(7, '@password'));
    s += t.ar('M344,184 H354 V340 H360', [370, 340], O(7, '@name'), '#4F7DB8');
    return { s: s, dy: 0, go: Z.each(7, function (n, mv) { var a = L(5, '@change', 0); Z.listTo('l2', mv && n === 5, 'aaaa', n === 5 && mv ? [[a, 'baaa'], [L(5, '@let', 0) + 500, 'aaaa']] : []); }) };
  };

  S[3] = function () {
    var s = '', LY = [208, 262, 316], ln = ['connection authorized: user=shop database=shop'], X = 96, W = 1088;
    s += Z.sheet(X, 112, W, 246, k.known('log', X + 34, 146, 38) + tx(X + 62, 155, 'Log of the database', 25, 0, 650), O(0, 0, { n: ['1@log'] }));
    ['23:12', '23:58', '02:14'].forEach(function (q, i) { var o = i === 2 ? O(1, '@line', { n: ['2@night', '2@name'] }) : O(1, '@each'); s += Z.p('<rect class="hl" x="' + (X + 12) + '" y="' + (LY[i] - 25) + '" width="' + (W - 24) + '" height="48" rx="9"/>' + mn(X + 28, LY[i] + 8, q, 24, 0, 700) + mn(X + 130, LY[i] + 8, ln[0], 24, 0, 500), o); });
    s += Z.p(tx(X + W - 24, 155, 'The times are an example', 21, 'end', 600, C.MUT), O(1, '@line'));
    s += Z.p(k.tick(X + 860, LY[2]) + tx(X + 884, LY[2] + 8, 'Correct', 23, 0, 650, C.OKT), O(3, '@correct')) + Z.p(k.known('alarm', X + 1030, LY[2], 40, { state: 'off' }) + Z.ln('M' + (X + 1012) + ',' + (LY[2] + 18) + ' l36,-36', '#66718A', 4), O(3, '@alarm'));
    s += Z.face('daniel', 236, 580, 2.1, O(1, 0, { off: 4, n: ['1@daniel'] }));
    s += k.duoI('log', 420, 456, 360, 'One line', 'for each sign-in', O(1, '@line', { h: 1, off: 2 }), {}, O(1, '@sign', { off: 2 })) + k.duoI('schedule', 420, 456, 360, 'In the night', 'Somebody signed in', O(2, '@night', { h: 1, off: 4 }), {}, O(2, '@somebody', { off: 4 })) + k.duoI('database', 804, 456, 380, 'All was well', 'for the database', O(3, '@well', { h: 1, off: 4 }), {}, O(3, '@well', { off: 4 }));
    // four users of one name
    var ux = X + 130 + 23 * 14.45 + 60; s += Z.p('<rect class="own" x="' + (X + 130 + 23 * 14.45 - 5) + '" y="' + (LY[2] - 20) + '" width="' + (9 * 14.45 + 10) + '" height="40" rx="8" fill="none" stroke="#4F8AEA" stroke-width="4"/>', O(4, '@name', { off: 5 }));
    [['The web shop', 'browser'], ['Daniel', 'person'], ['A helper', 'person'], ['A stranger', 0]].forEach(function (q, i) { var x = 96 + i * 280, cx = x + 124; s += Z.sheet(x, 456, 248, 184, (q[1] ? k.known(q[1], cx, 526, 80) : k.ident.strangerArt(cx, 526, .92)) + tx(cx, 616, q[0], 25, 'middle', 650), O(4, i ? '@helpers' : '@shop', { off: 5 })) + Z.p(Z.ln('M' + cx + ',452 C' + cx + ',400 ' + ux + ',410 ' + ux + ',' + (LY[2] + 26), '#4F8AEA', 3, '8 7'), O(4, '@name', { off: 5 })); });
    s += Z.ask(640, 420, 24, O(4, '@who', { off: 5 }));
    // the code
    var I = Z.ide(96, 386, 600, 254, 'settings.py, one year ago', O(5, '@code', { h: 1 })); s += I.s;
    [[1, D.s('"""The settings of the shop."""')], [2, ''], [3, 'DB_HOST = ' + D.s('"db.greenleaf.example"')]].forEach(function (q, i) { s += I.l(i, q[0], q[1], O(5, '@code')); });
    s += '<g id="d3">' + I.l(3, 4, 'DB_PASSWORD = ' + D.s('"••••••••••"'), O(5, '@code', { n: ['6@line'] })) + '</g>' + Z.p(Z.R(150, I.y(3) - 17, 530, 34, 7, 'none', '#FFA79C', 2, '8 7') + '<text class="onb" x="166" y="' + (I.y(3) + 8) + '" style="font-size:22px;font-weight:600;fill:#FFA79C">This line is gone</text>', O(6, '@deleted'));
    s += k.duoI('commit', 736, 386, 448, 'A colleague deleted the line', 'One year ago', O(6, '@colleague', { h: 1, off: 7 }), {}, O(6, '@year', { off: 7 }));
    s += Z.sheet(736, 386, 448, 100, k.tick(780, 436) + tx(812, 446, 'Deleted from the code', 28, 0, 700), O(7, '@deleted', { h: 1 }));
    s += Z.p('<circle class="own" cx="960" cy="513" r="25" fill="#1F2A44"/>' + tx(960, 525, '≠', 34, 'middle', 700, '#fff'), O(7, '@not')) + Z.sheet(736, 540, 448, 100, k.xmark(780, 590) + tx(812, 600, 'Ended', 28, 0, 700, C.BADT), O(7, '@not'), { c: '#FBEDE8', s: C.BAD });
    return { s: s, dy: 0, go: Z.each(7, function (n, mv) { if (mv && n === 6) { var a = L(6, '@deleted', 0) - 300; Z.go('d3', mv, [[0, [0, 0], 1], [a, [0, 0], 1], [a + 320, [60, 0], 0]]); } else k.see('d3', n < 6); }) };
  };

  // the pages of settings.py for step 4: a sheet with short lines
  var page = function (x, y, w, h, title, lines, o, f) { return Z.sheet(x, y, w, h, k.known('source', x + 28, y + 28, 32) + tx(x + 52, y + 36, title, 22, 0, 650) + lines.map(function (q, i) { return mn(x + 20, y + 84 + i * 36, q[0], 20, 0, 600, q[1]); }).join(''), o, f); };

  S[4] = function () {
    k.dir = 'shop-code';
    var s = '', T = Z.term(96, 112, 1088, 128, 'Daniel’s terminal', O(0, 0)), GX = 230, GG = 273;
    s += T.s + T.idle('1@searches') + T.l(0, '$ git grep -n DB_PASSWORD settings.py', O(1, '@searches', { h: 1 })) + T.l(1, 'settings.py:5:DB_PASSWORD = os.environ["DB_PASSWORD"]', O(1, '@there', { n: ['1@there'] }));
    s += k.ring(120 + 12 * 28 - 3, T.y(1) - 13, 12 * 25 + 6, 26, 5, O(2, '@program', { off: 3 }));
    s += Z.sheet(640, 330, 544, 120, k.known('settings', 700, 390, 66) + tx(752, 382, 'The value comes from outside', 26, 0, 650) + tx(752, 418, 'when the program starts', 24, 0, 600, C.MUT), O(2, '@value', { h: 1, off: 3 })) + t.ar('M620,390 H480 V268', [480, 256], O(2, '@outside', { off: 3 }), '#4F7DB8', { a: -90 }) + Z.word(330, 390, 'No password here', 'ok', O(2, '@no', { off: 3 }), 26);
    s += Z.face('daniel', 300, 560, 2.8, O(1, 0, { off: 2 })) + k.duoI('source', 420, 400, 500, 'settings.py, the code of today', 'The line with the password is there', O(1, '@code', { h: 1, off: 2 }), {}, O(1, '@there', { off: 2 }));
    // one small change
    var L1 = [['name = "Greenleaf"'], ['color = "green"'], ['open = "9 to 18"']], PX = 150, QX = 700, PW = 400;
    s += Z.t(640, 292, 'A small example', O(3, '@small', { off: 5 }), 25, 'middle', 650, C.MUT);
    s += page(PX, 316, PW, 212, 'Old page', L1, O(3, '@small', { off: 5, n: ['4@old'] }));
    s += Z.p(Z.R(PX + 12, 412, PW - 24, 36, 8, '#FBE4DC', C.BAD, 2) + mn(PX + 20, 436, L1[1][0], 20, 0, 600, C.BADT) + tx(PX + PW - 26, 437, 'Delete', 21, 'end', 650, C.BADT), O(3, '@delete', { off: '4@write' }));
    s += t.ar('M' + (PX + PW + 16) + ',422 H' + (QX - 28), [QX - 14, 422], O(3, '@save', { off: 5 }), C.NAVY) + Z.word(625, 382, 'Save', '', O(3, '@save', { off: 5 }), 24);
    s += page(QX, 316, PW, 212, 'New page', [L1[0], L1[2]], O(3, '@save', { off: 5, n: ['4@new'] }));
    s += Z.t(PX + PW / 2, 576, 'Git keeps it', O(4, '@keeps', { off: 5 }), 27, 'middle', 700, C.OKT) + Z.t(QX + PW / 2, 576, 'and puts the new one beside it', O(4, '@puts', { off: 5 }), 25, 'middle', 650);
    // all versions
    s += Z.sheet(96, 292, 1088, 314, tx(640, 344, 'History', 32, 'middle', 700) + tx(640, 378, 'All versions of the project, from old to new', 23, 'middle', 600, C.MUT), O(5, 0, { n: ['5@history'] })) + Z.hist(GX, 458, GG, O(5, 0), { r: 22 });
    s += Z.word(GX + 3 * GG, 582, 'No password', 'ok', O(6, '@gone'), 24) + Z.p('<g id="q4"><circle class="own" cx="' + GX + '" cy="458" r="30" fill="' + C.SAND + '"/>' + tx(GX, 472, '?', 40, 'middle', 750, '#fff') + '</g>', O(6, '@today')) + Z.word(GX, 582, 'Still there?', 'sand', O(6, '@old'), 24);
    return { s: s, dy: 0, go: Z.each(6, function (n, mv) { var a = L(6, '@still', 0); if (mv && n === 6) Z.go('q4', mv, [[0, [3 * GG, 0], 1], [a, [3 * GG, 0], 1], [a + 1300, [0, 0], 1]]); else k.fly('q4', false, [[0, [0, 0], 1]]); }) };
  };

  S[5] = function () {
    k.dir = 'shop-code';
    var s = '', T = Z.term(96, 268, 1088, 372, 'Daniel’s terminal', O(0, 0)), GX = 168, GG = 187, CMD = "$ git log -p --oneline -S'DB_PASSWORD' settings.py", col = function (a) { return 276 + 12 * (a - 2); };
    s += Z.sheet(96, 112, 730, 138, '', O(0, 0)) + Z.hist(GX, 156, GG, O(0, 0, { off: 4 }), { r: 18 }) + Z.hist(GX, 156, GG, O(4, '@two'), { r: 18, grey: [1, 3] });
    s += Z.p('<g id="r5"><circle class="own" cx="' + GX + '" cy="156" r="27" fill="none" stroke="' + C.SAND + '" stroke-width="5"/></g>', O(1, '@open', { off: 2 }));
    [0, 2].forEach(function (i) { s += Z.p('<circle class="own" cx="' + (GX + i * GG) + '" cy="156" r="26" fill="none" stroke="#4F8AEA" stroke-width="5"/>', O(4, i ? '@new' : '@old')); });
    var card = function (icon, a, b, o, o2) { return k.duoI(icon, 842, 134, 342, a, b, o, {}, o2); };
    s += card('schedule', 'One by one, by hand', 'Slow', O(1, '@open', { h: 1, off: 2 }), O(1, '@hand', { off: 2 })) + card('find', '-S finds a word', 'Added or removed', O(2, '@capital', { h: 1, off: 3 }), O(2, '@adds', { off: 3 })) + card('document', '-p shows the lines', 'What is different', O(3, '@letter', { h: 1, off: 4 }), O(3, '@lines', { off: 4 })) + card('commit', 'Two of four', 'One in, and one out', O(4, '@two', { h: 1, off: 6 }), O(4, '@brought', { off: 6 }));
    s += Z.p('<g>' + Z.R(842, 112, 342, 138, 14, '#FBEDE8', C.BAD, 2.4) + tx(1013, 154, 'The old password', 23, 'middle', 650, C.BADT) + mn(1013, 210, 'olive-pot-7703', 36, 'middle', 700, C.BADT) + '</g>', O(6, '@olive'));
    s += T.s + T.l(0, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">shop-code</tspan>', O(0, 0, { off: 2 })) + T.typ('c5', 0, CMD, O(2, 0, { n: ['2@git'] }), L(2, '@git', 0) - 200, 42);
    s += k.ring(col(CMD.indexOf('-S')) - 2, T.y(0) - 13, 28, 26, 5, O(2, '@capital+900', { off: 3 })) + k.ring(col(CMD.indexOf('-p')) - 2, T.y(0) - 13, 28, 26, 5, O(3, '@letter', { off: 4 }));
    [['7d4d3df Remove the password from the code', '@two', []], [Z.gy('...'), '@two', []], [Z.rd('-DB_PASSWORD = "olive-pot-7703"'), '@two', ['5@minus', '6@stands']], [Z.gd('+DB_PASSWORD = os.environ["DB_PASSWORD"]'), '@two', ['5@plus']], ['b2bc840 First version of the shop', '@two', ['4@old']], [Z.gy('...'), '@two', []], [Z.gd('+DB_PASSWORD = "olive-pot-7703"'), '@two', []]].forEach(function (q, i) { s += T.l(i + 1, q[0], O(4, q[1], { n: q[2] })); });
    s += Z.word(860, T.y(3), 'minus: removed', 'bad', O(5, '@minus'), 23) + Z.word(1040, T.y(4), 'plus: new', 'ok', O(5, '@plus'), 23);
    return k.typed({ s: s, dy: 0, go: Z.each(6, function (n, mv) { var P = function (i) { return [i * GG, 0]; }, a = L(1, '@open', 0) + 200; if (mv && n === 1) Z.go('r5', mv, [[0, P(3), 1], [a, P(3), 1], [a + 500, P(2), 1], [a + 900, P(2), 1], [a + 1400, P(1), 1]]); else k.fly('r5', false, [[0, P(1), 1]]); }) }, 6);
  };

  S[6] = function () {
    var s = '', LW = 300, LX = [96, 416, 736], LY = 362, NM = ['Laptop of Daniel', 'Laptop of a colleague', 'A helper, last year'], RX = 343, MV = 148, row = function (x, y, gap, r) { return Z.histArt(x, y, gap, { r: r, bare: 1 }); };
    s += Z.sheet(RX, 112, 594 - 0, 146, k.known('git', RX + 34, 146, 38) + tx(RX + 62, 155, 'The code of the shop', 25, 0, 650) + row(RX + 110, 208, 122, 17), O(0, 0, { n: ['4@write'] }));
    s += Z.p(Z.dotAt(RX + 110, 208, C.BAD, 11), O(0, 0, { off: '4@no' })) + Z.p(Z.dotAt(RX + 110, 208, C.OK, 11) + k.tick(RX + 560, 208), O(4, '@no', { off: 6 })) + Z.p(Z.dotAt(RX + 110, 208, C.BAD, 11), O(6, 0)) + Z.whatif(212, 126, O(4, 0, { off: 6 }));
    LX.forEach(function (x, i) { var one = t.laptop(x + 6, LY, LW - 12, O(1, '@full', { n: i === 2 ? ['3@helper'] : ['2@copy'] }), k.known('git', x + 34, LY + 32, 30) + tx(x + 56, LY + 40, 'Full copy', 22, 0, 650) + row(x + 52, LY + 108, 65, 13)) + Z.p(Z.dotAt(x + 52, LY + 108, C.BAD, 11), O(2, '@old')) + Z.t(x + LW / 2, LY + 228, NM[i], O(1, '@laptop'), 23, 'middle', 650);
      s += t.ar('M640,264 C640,316 ' + (x + 150) + ',290 ' + (x + 150) + ',336', [x + 150, 350], O(1, '@full', { off: 3 }), '#6F84A8', { a: 90 }) + (i === 2 ? Z.g('h6', one) : one) + (i < 2 ? Z.p(k.xmark(x + LW - 34, LY + 36), O(5, '@copies')) : ''); });
    s += Z.g('h6b', Z.p(k.xmark(LX[2] + LW - 34, LY + 36), O(5, '@copies')));
    s += Z.word(212, 176, 'His own history', '', O(4, '@own', { off: 5 }), 24) + Z.word(212, 224, 'Clean', 'ok', O(4, '@no', { off: 5 }), 24) + Z.word(212, 190, 'Copies stay the same', 'bad', O(5, '@change', { off: 6 }), 22);
    s += Z.p(k.ident.strangerArt(1072, 170, 1.05) + tx(1072, 248, 'Who read it?', 23, 'middle', 650), O(6, '@who')) + Z.word(212, 184, 'How many copies?', 'sand', O(6, '@many', { off: 7 }), 24);
    s += Z.p(Z.R(96, 128, 230, 112, 14, '#FBEDE8', C.BAD, 2.4) + tx(211, 200, 'secret', 42, 'middle', 700, C.BADT), O(7, '@password')) + Z.p(Z.ln('M124,186 H298', C.BAD, 6), O(7, '@not'));
    s += Z.p('<g id="p6">' + Z.pillArt(0, 0, 'olive-pot-7703', 'old') + '</g>', O(0, 0));
    return { s: s, dy: 0, go: Z.each(7, function (n, mv) { var a = L(3, '@last', 0); ['h6', 'h6b'].forEach(function (q) { if (mv && n === 3) Z.go(q, mv, [[0, [0, 0]], [a, [0, 0]], [a + 900, [MV, 0]]]); else k.fly(q, false, [[0, [n < 3 ? 0 : MV, 0], 1]]); });
      Z.trip('p6', mv && n === 6, L(6, '@who', 0), [[1034, 400], [1072, 290]], 900); }) };
  };
})();
