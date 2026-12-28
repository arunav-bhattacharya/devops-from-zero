/* Steps 23 to 27: the review. Three lengths on one line of time, the test with another person, no blame, five times why, and more than one chain. */
(function () {
  var k = KIT, S = k.S, t = k.work, text = k.text, L = k.when, V = k.V73, o = V.o, db = k.db, NAVY = k.NAVY;

  S[23] = function () {
    var s = '', X = function (m) { return Math.round(118 + m * 7.2); }, y1 = 190, y2 = 430, h = 58;
    var bar = function (a, b, y, kind, op, c) { c = c || V.C[kind]; return V.p('<rect class="own" x="' + X(a) + '" y="' + y + '" width="' + (X(b) - X(a)) + '" height="' + h + '" rx="' + (b - a < 5 ? 5 : 11) + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.200"/>', op); }, tm = function (m, y, q, op, c) { return V.cx(X(m), y + h + 30, q, op, 22, c || V.MUT, 650); };
    s += V.tx(96, 128, 'Monday', o(0), 27) + V.tx(96, y2 - 20, 'The game', o(0), 27) + [y1, y2].map(function (y) { return V.p('<path class="own" d="M' + X(0) + ',' + (y + h / 2) + ' H1040" stroke="#B4C1D8" stroke-width="5" stroke-linecap="round"/>', o(0)); }).join('');
    s += V.pill(780, 120, 'The review: one hour, all together', 'look', o(1, '@review', 3), 25);
    s += bar(0, 122, y1, 'bad', o(3, '@damage', 5)) + bar(0, 16, y1, 'bad', o(5, 0)) + V.p('<rect class="own" x="' + X(16) + '" y="' + y1 + '" width="' + (X(122) - X(16)) + '" height="' + h + '" rx="11" fill="#fff" stroke="#B4BECF" stroke-width="2.200" stroke-dasharray="9 8"/>', o(5, '@no')) + bar(0, 10, y2, 'bad', o(3, '@damage'));
    s += bar(0, 3, y1, 'look', o(2, '@three')) + bar(0, 3, y2, 'look', o(2, '@three')) + tm(0, y1, '18:02', o(2, 0)) + tm(0, y2, '18:02', o(2, 0));
    s += V.p('<path class="own" d="M' + (X(0) + 11) + ',' + (y1 - 4) + ' V' + (y1 - 28) + ' H258" fill="none" stroke="#4F8AEA" stroke-width="2.600"/>', o(2, '@somebody')) + V.pill(382, y1 - 30, '1. Seen: 3 minutes', 'look', o(2, '@somebody'), 22);
    s += tm(122, y1, '20:04', o(3, '@stopped')) + V.p(text(X(63), y1 + 38, '2. Stopped: 122 minutes', V.mid(27, V.CLAY, 700)), o(3, '@stopped', 5)) + tm(10, y2, '18:12', o(3, '@stopped')) + V.pill(X(10) + 170, y2 + 29, '2. Stopped: 10 minutes', 'bad', o(3, '@stopped'), 24);
    s += V.card(330, y1 + 104, 660, 66, '122 minutes x 10 payments = 1,220', o(4, '@more', 5), 'bad', 29) + V.card(330, y1 + 104, 660, 66, '16 minutes x 10 payments = 160', o(5, '@hundred'), 'ok', 29) + tm(16, y1, '18:18', o(5, '@sixteen'), V.OK) + V.p(text(X(69), y1 + 38, 'With no second change, customers pay here', V.mid(25, V.MUT, 650)), o(5, '@sixteen'));
    s += V.p('<g class="own" stroke="#5B6B85" stroke-width="4" stroke-linecap="round"><path d="M1050,' + (y1 + 14) + ' l-9,30 M1064,' + (y1 + 14) + ' l-9,30"/><path d="M1070,' + (y1 + h / 2) + ' H1078"/></g>' + V.sheetD(1080, y1 - 14, 104, 86, 'look') + text(1132, y1 + 20, '3. Repair', V.mid(20, V.BLUE)) + text(1132, y1 + 52, 'days', V.mid(26, V.BLUE, 700)), o(6, '@third'));
    s += V.pill(1112, y1 + 106, 'Nobody waits', 0, o(6, '@customer'), 20);
    s += V.card(96, 548, 532, 84, 'Why did it break?', o(8, '@why'), 0, 31) + V.card(652, 548, 532, 84, 'Why did it stay broken?', o(8, '@stay', 0, ['8@stay']), 'look', 31);
    [['1. A better alarm', '@alarm'], ['2. A quick way back', '@way'], ['3. A calm repair', '@calm']].forEach(function (q, i) { s += V.card(96 + i * 370, 548, 348, 84, q[0], o(7, q[1], 8), 'ok', 28); });
    return { s: s, dy: 0 };
  };

  S[24] = function () {
    var s = '', FX = 344, FY = 622, cy = [222, 314, 406];
    s += V.card(96, 104, 500, 86, 'The cause: Tom was careless', o(1, '@careless'), 'grey', 29).replace(/#8A95A9/g, V.MUT) + V.sign(596, 104, 1, o(5, '@not'), 1.3);
    s += V.time(96, 214, '18:19', o(1, '@repair'));
    s += V.man('Tom', FX, FY, 4.3, o(1, '@tom', '2@away')) + V.p('<ellipse class="own" cx="' + FX + '" cy="' + FY + '" rx="74" ry="20" fill="none" stroke="#4F8AEA" stroke-width="4" stroke-dasharray="10 8"/>', o(2, '@away')) + V.man('Leo', FX, FY, 4.3, o(2, '@leo')) + V.pill(180, 540, 'Tom', 0, o(1, '@tom', '2@away'), 26) + V.pill(180, 540, 'Leo', 0, o(2, '@leo'), 26);
    s += V.card(520, 222, 664, 90, 'He asked nobody', o(1, '@asked', 2), 0, 30) + V.card(520, 222, 664, 90, 'The test: another person', o(2, '@test', 3), 'look', 30) + V.card(520, 332, 664, 90, 'The same place, the same minute', o(2, '@place', 3), 0, 30);
    [['The same loud call', '@loud', 'w73chat'], ['The same chat', '@chat', 0]].forEach(function (q, i) { s += V.sheet(520, cy[i], 664, 78, (i ? k.known('w73chat', 566, cy[i] + 39, 44) : k.known('phone', 566, cy[i] + 39, 44)) + text(604, cy[i] + 49, q[0], V.fz(28)), o(3, q[1])); });
    s += V.sheet(520, cy[2], 664, 78, k.known('person', 566, cy[2] + 39, 44, { c: '#8794AE' }) + text(604, cy[2] + 49, 'Nobody tells him about Nina', V.fz(28)), o(3, '@nobody'));
    s += V.sheet(520, 498, 664, 142, k.known('pipeline', 566, 542, 44) + text(604, 552, 'The pipeline', V.fz(28)) + text(604, 596, 'asks nobody', V.fz(25, V.MUT, 600)), o(4, '@pipeline')) + V.arr('M812,570 H946', [958, 570], o(4, '@ships'), V.C.bad[1], { w: 4.5 }) + V.pkg(980, 510, 160, '2.5', 'bad', o(4, '@live')) + V.p('<text class="own" x="880" y="548" text-anchor="middle" style="font-size:23px;font-weight:650;fill:#8E3A26">ships it</text>', o(4, '@ships'));
    s += V.pill(180, 594, 'The same', 'bad', o(5, '@same'), 24);
    s += V.card(620, 104, 564, 86, ['The cause: two people can ship,', 'and nobody sees it'], o(6, '@pipeline'), 'ok', 26) + V.sign(1184, 104, 0, o(6, '@pipeline'), 1.3) + V.p('<rect class="own" x="512" y="490" width="680" height="158" rx="20" fill="none" stroke="#3F8F5F" stroke-width="5"/>', o(7, '@change'));
    return { s: s, dy: 0 };
  };

  S[25] = function () {
    var s = '', X = [96, 468, 840], W = 344, H = 178, Y = [104, 304];
    var bx = function (c, r, inner, op, kind) { return V.sheet(X[c], Y[r], W, H, inner, op, kind); }, go = function (c, r, op, col) { return V.arr('M' + (X[c] + W + 3) + ',' + (Y[r] + H / 2) + ' H' + (X[c + 1] - 12), [X[c + 1] - 2, Y[r] + H / 2], op, col); }, f = function (n, c, r, op, dx) { return V.face(n, X[c] + (dx || 62), Y[r] + 70, 42, op); }, pg = function (c, r, hole, op) { var x = X[c] + 24, y = Y[r] + 22; return V.p('<g class="own">' + [['18:18', 1], ['18:19', !hole], ['18:23', 1]].map(function (q, i) { return (q[1] ? '<text x="' + x + '" y="' + (y + 22 + i * 38) + '" style="font-size:22px;font-weight:700;fill:#33529C">' + q[0] + '</text><rect x="' + (x + 70) + '" y="' + (y + 8 + i * 38) + '" width="' + (i === 1 ? 210 : 170) + '" height="14" rx="7" fill="' + (i === 1 ? '#A9D4BA' : '#D5DEEC') + '"/>' : '<rect x="' + (x - 6) + '" y="' + (y - 2 + i * 38) + '" width="296" height="33" rx="8" fill="#FBF3DC" stroke="#C9A24A" stroke-width="2" stroke-dasharray="7 6"/><text x="' + (x + 142) + '" y="' + (y + 22 + i * 38) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#6E5317">18:19 ?</text>'); }).join('') + '</g>', op); };
    s += V.man('Zoe', 220, 618, 5.2, o(1, 0, 2)) + V.card(420, 250, 700, 100, 'First: a person is not the cause', o(1, '@reason', 2), 0, 32) + V.card(420, 380, 700, 100, 'Second: this person knows things', o(1, '@guilty', 2), 'look', 32);
    // below: the way without blame. It begins with Tom, who knows it
    s += bx(0, 1, text(X[0] + 172, Y[1] + 146, 'Tom knows it', V.mid(25)), o(2, 0, 4)) + f('Tom', 0, 1, o(2, 0), 172) + V.pill(X[0] + 280, Y[1] + 70, '18:19', 'look', o(2, '@nineteen', 4), 23) + bx(0, 0, text(X[0] + 172, Y[0] + 146, 'Zoe found it', V.mid(25)), o(2, 0, 3)) + f('Zoe', 0, 0, o(2, 0, 3), 172) + V.pill(X[0] + 280, Y[0] + 70, '18:18', 'ok', o(2, '@good', 3), 23);
    // above: the way with blame
    s += bx(0, 0, text(X[0] + 172, Y[0] + 146, 'Tom gets the blame', V.mid(25, V.CLAY)), o(3, '@tom'), 'bad') + f('Tom', 0, 0, o(3, '@tom'), 172) + go(0, 0, o(3, '@next'), V.C.bad[1]) + bx(1, 0, text(X[1] + 172, Y[0] + 146, 'The next one is silent', V.mid(25, V.CLAY)), o(3, '@next'), 'bad') + f('Max', 1, 0, o(3, '@next'), 172) + go(1, 0, o(3, '@page'), V.C.bad[1]) + bx(2, 0, text(X[2] + 172, Y[0] + 160, 'The hole stays', V.mid(25, V.CLAY)), o(3, '@page'), 'bad') + pg(2, 0, 1, o(3, '@page'));
    s += bx(0, 1, text(X[0] + 172, Y[1] + 146, 'Tom tells it', V.mid(25, V.OK)), o(4, 0), 'ok') + f('Tom', 0, 1, o(4, 0), 172) + go(0, 1, o(4, '@names'), V.C.ok[1]) + bx(1, 1, text(X[1] + 172, Y[1] + 78, '18:19', V.mid(32, V.OK, 700)) + text(X[1] + 172, Y[1] + 120, 'Tom brings in 2.5', V.mid(25, V.OK)), o(4, '@happened'), 'ok') + go(1, 1, o(4, '@happened+300'), V.C.ok[1]) + bx(2, 1, text(X[2] + 172, Y[1] + 160, 'No hole', V.mid(25, V.OK)), o(4, '@happened+300'), 'ok') + pg(2, 1, 0, o(4, '@happened+300'));
    s += V.pill(640, 520, 'A review with no blame', 'look', o(4, '@blame', 6), 32) + V.card(340, 566, 600, 72, 'It still ends with tasks', o(5, '@tasks', 6), 0, 29);
    s += V.sheet(96, 510, 532, 128, text(362, 584, 'Why did you not think?', V.mid(29, V.MUT)), o(6, 0)) + V.p('<path class="own" d="M182,574 H542" stroke="#8A95A9" stroke-width="5" stroke-linecap="round"/>', o(6, '@changes')) + V.card(652, 510, 532, 128, ['What did you see', 'at that moment?'], o(6, '@what'), 'ok', 31);
    return { s: s, dy: 0 };
  };

  var CH = ['The damage took two hours', 'Nobody saw that 2.3 helped', 'Version 2.5 took its place', 'Tom did not know', 'It stood nowhere', 'Nobody had the job to write'];
  S[26] = function () {
    var s = '', w = 452, h = 64, st = 78, X = function (i) { return 96 + i * 114; }, Y = function (i) { return 104 + i * st; }, at = [[2, '@hours'], [2, '@nobody'], [3, '@because'], [4, '@know'], [5, '@nowhere'], [6, '@because']], why = [0, [2, '@why'], [3, '@why'], [4, '@why'], [5, '@why'], [6, '@why']];
    s += V.p(CH.map(function (_, i) { return '<rect class="own" x="' + X(i) + '" y="' + Y(i) + '" width="' + w + '" height="' + h + '" rx="13" fill="#fff" fill-opacity=".5" stroke="#B4C1D8" stroke-width="1.800" stroke-dasharray="8 8"/>'; }).join(''), o(1, '@ask'));
    CH.forEach(function (q, i) { s += V.card(X(i), Y(i), w, h, q, o(at[i][0], at[i][1]), i ? 0 : 'bad', 26); if (i) s += V.pill(X(i) - 58, Y(i) + 32, 'Why?', 'look', o(why[i][0], why[i][1]), 21); });
    s += V.pill(980, 150, 'Ask why, again and again', 'look', o(1, '@why', 7), 26);
    s += V.p('<path class="own" d="M892,562 V578" stroke="#3F8F5F" stroke-width="5" stroke-linecap="round"/>', o(7, '@change')) + V.card(666, 582, 518, 62, 'From now on, one person writes', o(7, '@change'), 'ok', 28) + V.sign(1184, 582, 0, o(7, '@one'), 1.2) + V.pill(980, 150, 'Stop: the team can change this', 'ok', o(7, '@stop'), 26);
    return { s: s, dy: 0 };
  };

  S[27] = function () {
    var s = '', w = 326, h = 50, Y = function (i) { return 104 + i * 66; }, dn = function (x, a, b, op, c) { return V.p('<path class="own" d="M' + x + ',' + a + ' V' + b + '" stroke="' + (c || '#8DA3C4') + '" stroke-width="4" stroke-linecap="round"/>', op); }, RX = 790, RW = 394, MX = 452, MW = 306;
    CH.forEach(function (q, i) { s += V.card(96, Y(i), w, h, q, o(0), i ? 0 : 'bad', 21); if (i) s += dn(259, Y(i) - 14, Y(i) - 2, o(0)); });
    s += V.pill(RX + 100, 129, '3 times why?', 0, o(1, '@three', 2), 24) + V.pill(RX + 280, 129, '7 times why?', 0, o(1, '@seven', 2), 24);
    // the second answer to one question
    s += V.p('<path class="own" d="M424,' + (Y(2) + 25) + ' H' + (MX + MW / 2 - 14) + ' q14,0 14,14 V' + (Y(3) - 4) + '" fill="none" stroke="#4F8AEA" stroke-width="4" stroke-linecap="round"/>', o(2, '@two')) + V.pill(MX + 78, Y(2) + 2, 'Why?', 'look', o(2, '@question'), 20) + V.card(MX, Y(3), MW, 72, 'The pipeline let him', o(2, '@pipeline', 0, ['2@pipeline']), 0, 24);
    // one more first question
    s += V.card(RX, 104, RW, h, 'Why did 2.4 go live at all?', o(3, '@why'), 'look', 25);
    s += dn(RX + RW / 2, 156, 168, o(4, '@log')) + V.p('<rect class="own" x="' + RX + '" y="172" width="' + RW + '" height="54" rx="10" fill="#15171A"/><text class="mono own" x="' + (RX + 18) + '" y="206" style="font-size:21px;fill:#E9EBEE">bank: <tspan style="fill:#F4A79A">no field amount</tspan></text>', o(4, '@bank'));
    var msg = function (y, v, key, kind, op) { return V.sheet(RX, y, RW, 66, V.pkgD(RX + 12, y + 7, 70, v, kind) + db.mono(RX + 98, y + 42, key + ': 1250', 24, V.C[kind][2], 'start', 700), op, kind); };
    s += dn(RX + RW / 2, 230, 242, o(5, 0)) + msg(246, '2.3', 'amount', 'ok', o(5, 0)) + msg(322, '2.4', 'total', 'bad', o(5, '@total')) + dn(RX + RW / 2, 392, 402, o(6, 0)) + V.card(RX, 408, RW, 60, 'No test pays the bank', o(6, '@test'), 0, 25);
    // the end of each way
    [[96, w, 'One person writes', Y(5) + h], [MX, MW, 'One person ships', Y(3) + 72], [RX, RW, 'A test pays first', 468]].forEach(function (q, i) { var op = o(7, L(7, '@each', 0) + i * 260); s += dn(q[0] + q[1] / 2, q[3] + 6, 548, op, '#3F8F5F') + V.card(q[0], 556, q[1], 82, q[2], op, 'ok', 27) + V.sign(q[0] + q[1], 556, 0, op, 1.15); });
    return { s: s, dy: 0 };
  };
})();
