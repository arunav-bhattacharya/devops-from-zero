/* Steps 5 to 7: the average over five minutes, the count of each minute alone, and the two changes that cross: first on the line of time, then as two switches and one lamp. */
(function () {
  var k = KIT, S = k.S, t = k.work, text = k.text, L = k.when, V = k.V73, o = V.o, db = k.db, NAVY = k.NAVY;

  S[5] = function () {
    var s = '', B = V.board('g5', 'mon', { from: 5, to: 24, x0: 470, w: 700, y: 180, h: 300 }), i, j, W = 200, G = 22, X = function (q) { return 96 + q * (W + G); };
    // Nina and her graph
    s += V.man('Nina', 226, 610, 5.2, o(1, 0, 3)) + V.sheet(368, 104, 816, 520, '', o(1, '@looked', 3, ['1@graph'])) + B.graph(o(1, '@looked', 3));
    s += V.p([5, 10, 15, 20].map(function (m) { return text(B.X(m + .5), 524, '18:' + String(m).padStart(2, '0'), V.mid(22, 0, 600)); }).join(''), o(1, '@looked', 3)) + V.p('<g id="g5w"><rect class="own" x="' + (B.X(5)) + '" y="164" width="' + 5 * B.S + '" height="332" rx="12" fill="#4F8AEA" fill-opacity=".13" stroke="#4F8AEA" stroke-width="3.500"/></g>', o(2, '@five', 3)) + V.pill(776, 578, 'One point = the last five minutes', 'look', o(2, '@point', 3), 25);
    // five minutes with ten payments each
    for (i = 0; i < 5; i++) {
      s += V.sheet(X(i), 104, W, 172, text(X(i) + W / 2, 140, 'Minute ' + (i + 1), V.mid(23, V.MUT)), o(3, L(3, '@five', 0) + i * 130, 0));
      for (j = 0; j < 10; j++) { var cx = X(i) + 32 + (j % 5) * 34, cy = 180 + Math.floor(j / 5) * 52, coin = function (kind, op) { return V.p(V.coinD(cx, cy, 14, kind), op); };
        s += coin('pale', o(3, '@ten', i === 3 ? '4@one' : '3@four'));
        s += i === 3 ? coin('ok', o(4, '@one', 6)) + coin('ok', o(7, 0)) : coin('bad', o(3, L(3, '@four', 0) + i * 110, 6)) + coin('bad', o(7, 0));
        s += coin(i === 1 && j === 6 ? 'bad' : 'ok', o(6, '@uses', 7)); }
      s += V.cx(X(i) + W / 2, 318, i === 3 ? '0' : '10', o(4, L(4, '@forty', 0) - 500 + i * 90, 6), 34, i === 3 ? V.OK : V.CLAY, 700) + V.cx(X(i) + W / 2, 318, i === 1 ? '1' : '0', o(6, '@one', 7), 34, i === 1 ? V.CLAY : V.OK, 700) + V.cx(X(i) + W / 2, 318, i === 3 ? '0' : '10', o(7, 0), 34, i === 3 ? V.OK : V.CLAY, 700);
      if (i < 4) s += V.cx(X(i) + W + G / 2, 318, '+', o(4, '@forty', 0), 30, V.MUT, 700);
    }
    var full = 1088, by = 420, bar = function (p, op, c) { return V.p('<rect class="own" x="96" y="' + by + '" width="' + full * p / 100 + '" height="76" rx="12" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.200"/>', op); };
    s += V.p(text(96, 396, 'Failed: 40 of 50', V.fz(28)), o(4, '@forty', 6)) + V.p(text(96, 396, 'Failed: 1 of 50', V.fz(28)), o(6, '@one', 7)) + V.p(text(96, 396, 'Failed: 40 of 50', V.fz(28)), o(7, 0));
    s += V.p('<rect class="own" x="96" y="' + by + '" width="' + full + '" height="76" rx="12" fill="#E7EDF6" stroke="#B4C1D8" stroke-width="2"/>' + text(1184, 396, '50 payments', { a: 'end', s: 'font-size:24px;font-weight:600;fill:' + V.MUT }), o(4, '@forty'));
    s += bar(80, o(5, '@eighty', 6), V.C.bad) + V.p(text(96 + full * .4, by + 50, '80 percent', V.mid(34, V.CLAY, 700)), o(5, '@eighty', 6)) + bar(2, o(6, '@one', 7), V.C.bad) + V.tx(136, by + 50, '2 percent', o(6, '@failed', 7), 34, V.CLAY, 700) + bar(80, o(7, 0), V.C.bad) + V.p(text(96 + full * .4, by + 50, '80 percent', V.mid(34, V.CLAY, 700)), o(7, 0));
    s += V.pill(640, 566, 'An average: one number for many minutes', 'look', o(5, '@average', 6), 30) + V.card(290, 530, 700, 76, 'One failed payment stays small: good', o(6, '@disaster', 7), 'ok', 29) + V.card(250, 530, 780, 76, 'One good minute stays hidden too: bad', o(7, '@repair'), 'bad', 29);
    s += V.p('<rect class="own" x="' + (X(3) - 6) + '" y="98" width="' + (W + 12) + '" height="184" rx="19" fill="none" stroke="#3F8F5F" stroke-width="5"/>', o(7, '@good'));
    return { s: s, dy: 0, go: V.each(7, function (n, mv) {
      if (n < 2) B.graphTo(mv, n ? 5 : 24, n && mv ? [[L(1, '@looked', 0) + 300, 24, 1500]] : [[0, 24]]); else B.graphTo(false, 24);
      if (n === 2) k.fly('g5w', mv, mv ? [[0, [0, 0], 0], [L(2, '@five', 0) - 200, [0, 0], 0], [L(2, '@five', 0), [0, 0], 1, 'cubic-bezier(.45,0,.2,1)'], [L(2, '@five', 0) + 1500, [14 * B.S, 0], 1]] : [[0, [14 * B.S, 0], 1]]); else k.fly('g5w', false, [[0, [14 * B.S, 0], 1]]); }) };
  };

  S[6] = function () {
    k.dir = 'first-thirty';
    var s = '', c = V.tt(96, 104, 804, 366, o(1, '@also'), { step: 32 }), i, X = 924, R = [['18:15  10 of 10   100 percent', '@fifteen', 3], ['18:16  10 of 10   100 percent', '@sixteen', 3], ['18:17  10 of 10   100 percent', '@seventeen', 3], ['18:18   1 of 10    82 percent', 0, 4], ['18:19  10 of 10    82 percent', 0, 5], ['18:20  10 of 10    82 percent', 0, 5], ['18:21  10 of 10    82 percent', 0, 5]];
    s += c.s + c.idle(0, o(1, '@also', 2)) + c.typ('c6', 0, '$ python3 minutes.py payments-1.csv 18:15 18:21', o(2, 0), L(2, '@script', 0) - 500, 44);
    s += c.l(1, 'minute   failed   last 5 minutes', o(2, '@each'));
    R.forEach(function (r, j) { s += c.l(j + 2, r[0], o(2, L(2, '@each', 0) + 90 + j * 60, 0, [r[2] + (r[1] || (j === 3 ? '@eighteen' : j === 4 ? '@ten' : '@again'))].filter(function () { return j < 5; }))); });
    s += V.p('<rect class="own" x="102" y="' + (c.y(5) - 17) + '" width="404" height="34" rx="8" fill="none" stroke="#6CC08B" stroke-width="3.500"/>', o(4, '@nine')) + V.p('<rect class="own" x="' + (108 + 12 * 17) + '" y="' + (c.y(1) - 18) + '" width="' + (12 * 16) + '" height="' + (7 * 32 + 36) + '" rx="8" fill="none" stroke="#4F8AEA" stroke-width="3.500"/>', o(6, '@last'));
    // the file with one line for each payment
    s += V.sheet(X, 104, 260, 366, k.known('document', X + 32, 134, 34) + text(X + 58, 142, 'payments-1.csv', V.fz(22)), o(1, '@saves', 0, ['1@saves']));
    [['time,version,result', '@time'], ['...', '@time'], ['18:18:02,2.4,failed', '@failed'], ['18:18:08,2.3,paid', '@paid']].forEach(function (q, j) { var y = 196 + j * 42; s += V.p('<rect class="own" x="' + (X + 10) + '" y="' + (y - 26) + '" width="240" height="38" rx="7" fill="' + (j === 2 ? V.C.bad[0] : j === 3 ? V.C.ok[0] : '#EEF1F6') + '"/>' + db.mono(X + 17, y, q[0], 20, j === 2 ? V.CLAY : j === 3 ? V.OK : V.MUT), o(1, j < 2 ? '@line' : q[1])); });
    s += V.tx(X + 18, 396, 'One line for', o(1, '@each'), 23, V.MUT, 600) + V.tx(X + 18, 428, 'each payment', o(1, '@each'), 23, V.MUT, 600);
    // the same seven minutes as a picture
    var B = V.board('g6', 'mon', { from: 15, to: 22, x0: 230, w: 954, y: 520, h: 1, ys: 488, sh: 62 }), P = [100, 100, 100, 82, 82, 82, 82], F = [10, 10, 10, 1, 10, 10, 10], when = [[3, '@fifteen'], [3, '@sixteen'], [3, '@seventeen'], [4, '@eighteen'], [5, '@ten'], [5, '@ten'], [5, '@ten']];
    s += B.strip(function (m) { var q = when[m - 15]; return o(q[0], L(q[0], q[1], 0) + (m > 19 ? (m - 19) * 200 : 0)); }, 'Each minute');
    P.forEach(function (p, j) { var q = when[j]; s += V.cx(B.X(15.5 + j), 528, F[j] + ' failed', o(q[0], L(q[0], q[1], 0) + (j > 4 ? (j - 4) * 200 : 0)), 24, j === 3 ? V.OK : V.CLAY) + V.p('<rect class="own" x="' + (B.X(15 + j) + 1.200) + '" y="' + (574 + 62 * (1 - p / 100)) + '" width="' + (B.S - 2.4) + '" height="' + 62 * p / 100 + '" fill="#A9C6F2" stroke="#2F74DA" stroke-width="1.400"/>' + text(B.X(15.5 + j), 618, p + '%', V.mid(24, V.BLUE)), o(6, L(6, '@graph', 0) + j * 90)); });
    s += V.p(text(218, 612, 'The graph', { a: 'end', s: 'font-size:22px;font-weight:600' }), o(6, '@graph')) + V.p('<rect class="own" x="' + (B.X(18) - 5) + '" y="482" width="' + (B.S + 10) + '" height="164" rx="13" fill="none" stroke="#3F8F5F" stroke-width="5"/>', o(7, '@good'));
    return k.typed({ s: s, dy: 0 }, 7);
  };

  S[7] = function () {
    var s = '', B = V.board('g7', 'mon', { from: 12, to: 24, x0: 238, w: 510 }), LY = [352, 460], P = V.page(808, 104, 376, 536, o(0), { st: 31 }), OFF = 4, i;
    s += P.s + P.t(0, '# Incident: nobody can pay', o(0)) + P.t(1, '## Times', o(0)) + P.l(2, '18:02', 'version 2.4 goes live', o(0)) + P.l(3, '18:05', 'the alarm comes', o(0)) + P.l(4, '18:08', 'twelve people in one call', o(0));
    s += P.hole(5, 4, o(0, 0, '1@eighteen')) + P.l(5, '18:18', ['Nina puts version', '2.3 back'], o(1, '@eighteen', 0, ['1@nina']), 'ok') + P.l(7, '18:19', ['Tom: version 2.5,', 'built on 2.4'], o(2, '@nineteen', 0, ['2@tom']), 'bad');
    s += P.l(9.15, '18:23', ['Nina: the old version', 'did not help'], o(0)) + P.hole(11.3, 1.4, o(0)) + P.l(12.9, '20:04', ['Nina: the old version', 'works'], o(0));
    // the line of time with the two lanes
    s += B.graph(o(1, 0, OFF)) + B.strip(o(1, 0, OFF)) + B.axis(o(1, 0, OFF), 2);
    s += V.lane(96, LY[0], 682, 88, 'Nina', 0, 'none', o(1, 0, OFF)) + V.lane(96, LY[1], 682, 88, 'Tom', 0, 'none', o(1, 0, OFF));
    s += B.stem(18.05, LY[0] + 22, V.C.ok[1], o(1, '@eighteen', OFF)) + B.stem(19.05, LY[1] + 22, V.C.bad[1], o(2, '@nineteen', OFF)) + V.act(B.X(18.05), LY[0] + 44, 'Old version 2.3', 'ok', o(1, '@nina', OFF), 23) + V.act(B.X(19.05), LY[1] + 44, 'His repair 2.5', 'bad', o(2, '@tom', OFF), 23);
    s += V.pkg(250, LY[1] + 12, 84, '2.5', 'bad', o(2, '@version', OFF)) + V.pkg(130, 566, 92, '2.4', 'bad', o(3, '@started', OFF)) + V.pkg(332, 566, 92, '2.5', 'bad', o(3, '@started', OFF)) + V.arr('M232,602 H312', [326, 602], o(3, '@started', OFF), V.C.bad[1]) + V.tx(446, 610, 'Built on the broken version', o(3, '@broken', OFF), 25, V.CLAY);
    s += V.p('<rect class="own" x="' + (B.X(18) - 4) + '" y="' + (B.ys - 5) + '" width="' + (B.S + 8) + '" height="40" rx="10" fill="none" stroke="#3F8F5F" stroke-width="4.500"/>', o(1, '@eighteen', OFF));
    // the stair with its lamp. (440, 104) = where the lamp hangs
    var x = 96, y = 104, w = 690, h = 536, on1 = ['4@light', '5@goes'], NX = 210, TX = 700, TF = 420;
    s += V.p(V.stairD(x, y, w, h), o(4, 0)) + V.p(V.lampD(330, y, 0), o(4, 0)) + V.p(V.lampD(330, y, 1), o(4, on1[0] === '4@light' ? '@light' : 0, '5@goes')) + V.p(V.lampD(330, y, 1), o(7, '@pressed'));
    s += V.man('Nina', NX, 616, 2.7, o(4, '@nina')) + V.man('Tom', TX, TF, 2.7, o(4, '@switches', '7@home'), { flip: 1 });
    var sw = function (sx, sy, D) { return V.p(V.switchD(sx, sy, 0), o(4, 0)) + D.map(function (q) { return V.p(V.switchD(sx, sy, 1), q); }).join(''); };
    s += sw(NX + 76, 470, [o(4, '@presses')]) + sw(TX - 80, 274, [o(5, '@presses')]);
    s += V.p(V.handD(NX + 50, 478, .52, 180, '#A8604F', V.SKIN.Nina), o(4, '@presses', 5)) + V.p(V.handD(TX - 54, 282, .52, 0, '#5E9698', V.SKIN.Tom), o(5, '@presses', 6)) + V.p(V.handD(NX + 50, 478, .52, 180, '#A8604F', V.SKIN.Nina), o(7, '@pressed'));
    s += V.say(114, 296, 'My switch is broken', 'd', o(6, '@both', 7), 0, 23) + V.say(410, 158, 'My switch is broken', 'r', o(6, '@both', 7), 0, 23);
    s += V.pill(NX, 590 + 36, 'Nina', 0, o(4, '@nina'), 22) + V.pill(TX, TF + 26, 'Tom', 0, o(4, '@switches', '7@home'), 22) + V.time(116, 124, '20:04', o(7, 0), 'ok');
    // not more hands
    for (i = 0; i < 5; i++) s += V.p(V.handD(438 + i * 58, 520 + (i % 2) * 44, .62, -20 + i * 12, '#D5DDEA', '#E6EAF1', '#A9B4C8'), o(8, 0, '8@needed'));
    s += V.card(424, 500, 340, 76, 'One hand at a time', o(8, '@one'), 'ok', 28);
    return { s: s, dy: 0, go: V.each(8, function (n, mv) { B.graphTo(false, 24); }) };
  };
})();
