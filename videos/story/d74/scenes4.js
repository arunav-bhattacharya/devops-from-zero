/* Steps 18 to 23: WHERE, the accident, the follower, the time, the second database, the stop. The output is from redo/brief/runs/d74/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY, V = k.V74, db = k.db, o = V.o, D = k.tokd;

  S[18] = function () {
    var s = '', Z = 26, G = db.grid(270, 320, [160, 280, 300], 3, { hh: 56, rh: 68, z: 29 }), Q1 = "UPDATE medicine SET name = 'Vitamin D'", Q2 = "WHERE patient = 'Otto Lind'", X2 = 96 + db.tileW(Q1, Z) + 14, W2 = db.tileW(Q2, Z), BY = 110;
    s += V.med(G, o(0));
    s += db.ringR(G, 1, o(1, '@otto', 2)) + V.pill(640, 190, 'Ibuprofen → Vitamin D', 'look', o(1, '@vitamin', 2), 34);
    s += db.tile(96, BY, Q1, o(2, '@update', 0, ['2@update', '4@command']), 'look', Z) + db.tile(X2, BY, Q2, o(3, '@where', '4@forgets', ['3@where']), 'look', Z) + V.hole(X2, BY, W2, 49, '', o(4, '@forgets')) + V.cx(X2 + W2 / 2, BY + 34, 'forgotten', o(4, '@forgets'), 25, V.CLAY);
    [['The table', 96 + 13 + 11 * 15.6, '@table'], ['The column', 96 + 13 + 22 * 15.6, '@column'], ['The new value', 96 + 13 + 32.5 * 15.6, '@value']].forEach(function (q) { s += V.cx(q[1], BY + 84, q[0], o(2, q[2]), 23, V.BLUE); });
    s += V.cx(X2 + W2 / 2, BY + 84, 'Which rows?', o(3, '@rows'), 23, V.BLUE);
    s += db.cell(G, 1, 2, 'Ibuprofen', o(3, '@only', 4), 'ok') + db.ringR(G, 1, o(3, '@only', 4), 'ok') + V.tx(1030, G.cy(1) + 10, 'Only this', o(3, '@only', 4), 28, V.OK, 700);
    s += V.pill(640, 254, 'Correct for Postgres: no error', 0, o(4, '@correct'), 27);
    [0, 1, 2].forEach(function (r) { s += db.ringR(G, r, o(5, L(5, '@all', 0) + r * 260), 'bad'); s += V.tx(1030, G.cy(r) + 10, 'this too', o(5, L(5, '@all', 0) + r * 260), 28, V.CLAY, 700); });
    s += V.p('<g class="own"><rect x="96" y="' + (G.cy(1) - 40) + '" width="146" height="80" rx="14" fill="#fff" stroke="#8DA3C4" stroke-width="2" stroke-dasharray="8 7"/></g>' + text(169, G.cy(1) - 4, 'What if?', V.mid(25, 0, 700)) + text(169, G.cy(1) + 25, 'not done', V.mid(21, V.MUT, 600)), o(4, '@if'));
    return { s: s, dy: 0 };
  };

  var CNT = function (A, i, n, q0, q1, bad, c) { return A.l(i, '$ docker exec ' + (c || 'desk-live') + ' psql -c \\', q0) + A.l(i + 1, '    "SELECT count(*), count(DISTINCT name) FROM medicine;"', q0) + A.l(i + 2, ' count | count', q1) + A.l(i + 3, '  1003 |     ' + (bad ? V.rd(n) : V.co(n)), q1); }; V.CNT = CNT;
  S[19] = function () {
    k.dir = V.DIR; var s = '', A = V.tt(96, 92, 760, 320, o(0), { step: 32, d: 68 }), G = db.grid(880, 142, [152, 152], 3, { hh: 42, rh: 46, z: 20 }), R = ['Ines Holm', 'Otto Lind', 'Mila Berg'], N = ['Iron', 'Ibuprofen', 'Insulin'];
    s += A.s + A.idle(0, o(0, 0, '1@emma')) + A.typ('t19a', 0, '$ docker exec desk-live psql -c \\', o(1, '@emma', 0, ['1@update']), L(1, '@emma', 0) + 40, 42) + A.typ('t19b', 1, "    \"UPDATE medicine SET name = 'Vitamin D';\"", o(1, L(1, '@emma', 0) + 1360, 0, ['1@update']), L(1, '@emma', 0) + 1420, 42);
    s += A.l(2, V.rd('UPDATE 1003'), o(2, 0, 0, ['2@thousand']), 1) + CNT(A, 3, '1', o(3, 0, 0, ['3@counts']), o(3, '@all', 0, ['3@one']), 1);
    s += db.sheet(G, 'medicine', o(0)) + db.head(G, 0, 'patient', o(0)) + db.head(G, 1, 'name', o(0)) + db.vals(G, 0, R, o(0)) + N.map(function (q, r) { return db.cell(G, r, 1, q, o(0, 0, 2)) + db.cell(G, r, 1, 'Vitamin D', o(2, 0), 'bad'); }).join('') + db.more(G, 322, 90, o(0), '1,003 rows');
    s += V.cx(476, 480, 'She wanted 1 row', o(2, '@wanted', 3), 34, V.OK, 700) + V.cx(476, 530, 'She changed 1,003', o(2, '@wanted', 3), 34, V.CLAY, 700);
    s += V.sheet(96, 442, 368, 124, text(124, 494, 'All rows: 1,003', V.fz(30, 0, 700)) + text(124, 536, 'as before: it shows nothing', V.fz(24, V.MUT, 600)), o(4, '@count', 0, ['4@count'])) + V.sheet(488, 442, 368, 124, text(516, 494, 'Different names: 1', V.fz(30, V.CLAY, 700)) + text(516, 536, 'before: 9. Here is the fault', V.fz(24, V.CLAY, 600)), o(4, '@different', 0, ['4@different']), 'bad');
    s += V.p('<rect class="own" x="872" y="95" width="320" height="327" rx="18" fill="none" stroke="#33529C" stroke-width="5" stroke-dasharray="12 9"/>', o(5, '@one')) + V.cx(1032, 462, 'One change:', o(5, '@one'), 26, 0, 700) + V.cx(1032, 496, 'all or none', o(5, '@none'), 26, 0, 700);
    s += V.pill(1032, 546, 'Transaction 762', 'look', o(6, '@transaction', 0, ['6@transaction', '6@number']), 29) + V.tx(96, 616, 'One transaction = one change of the database, with its own number', o(6, '@number'), 27);
    return k.typed({ s: s, dy: 0 }, 6);
  };

  S[20] = function () {
    var s = '', T = {}, Y = 170, H = 290, LX = 130, RX = 890, W = 260, my = 330, name = function (x, a, b, q) { return V.cx(x + W / 2, 122, a, q, 30, 0, 700) + V.cx(x + W / 2, 152, b, q, 23, V.MUT, 550); };
    s += db.cyl(LX, Y, W, H, 'live', o(0)) + name(LX, 'The database', 'of Practice Desk', o(0)) + db.cyl(RX, Y, W, H, 'follower', o(1, '@follower', 0, ['1@follower'])) + name(RX, 'The follower', 'a second copy, all the time', o(1, '@follower'));
    s += V.p('<g class="own"><path d="M412,' + my + ' H856" stroke="#33529C" stroke-width="7" stroke-linecap="round"/><path d="M852,' + (my - 14) + ' L878,' + my + ' L852,' + (my + 14) + ' Z" fill="#33529C"/></g>', o(1, '@copies', '4@breaks')) + V.p('<g class="own"><path d="M412,' + my + ' H856" stroke="#33529C" stroke-width="7" stroke-linecap="round"/><path d="M852,' + (my - 14) + ' L878,' + my + ' L852,' + (my + 14) + ' Z" fill="#33529C"/></g>', o(5, 0)) + V.cx(640, my + 44, 'each new line of the journal', o(2, '@journal', 4), 25, V.MUT);
    s += V.g('n20', V.chipD('Iron', 0, 26)); T.n20 = [[470, my - 46, 0], [2, '@line', { o: 1 }, 100], [2, '@line', { x: 800 }, 800], [2, '@line', { o: 0 }, 160]];
    s += V.g('u20', V.chipD('Vitamin D for all', 'bad', 26)); T.u20 = [[520, my - 46, 0], [3, '@wrong', { o: 1 }, 100], [3, '@same', { x: 750 }, 700], [4, 0, { o: 0 }, 100]];
    var red = function (x, q) { return V.p('<rect class="own" x="' + (x + 20) + '" y="' + (Y + 206) + '" width="' + (W - 40) + '" height="52" rx="11" fill="#F6D5CB" stroke="#B4553F" stroke-width="2.400"/>' + text(x + W / 2, Y + 241, 'all Vitamin D', V.mid(25, V.CLAY, 700)), q); };
    s += red(LX, o(3, '@wrong', '4@helps')) + red(RX, o(3, '@test', '4@helps')) + V.pill(640, 200, 'In a test: in less than 1 second', 'bad', o(3, '@second', 4), 28);
    s += V.p('<g class="own"><rect x="' + (LX - 14) + '" y="' + (Y - 8) + '" width="' + (W + 28) + '" height="' + (H + 16) + '" rx="26" fill="#5C6679" fill-opacity=".72"/></g><text class="own" x="' + (LX + W / 2) + '" y="' + (Y + 160) + '" text-anchor="middle" style="font-size:32px;font-weight:700;fill:#fff">broken</text>', o(4, '@breaks', 5)) + V.sign(RX + W, Y + 10, 0, o(4, '@helps', 5), 1.7) + V.pill(640, 200, 'The follower goes on', 'ok', o(4, '@helps', 5), 30);
    s += red(LX, o(5, 0)) + red(RX, o(5, 0)) + V.sign(RX + W, Y + 10, 1, o(5, '@mistake'), 1.7);
    s += V.sheet(96, 510, 532, 116, V.signD(146, 568, 0, 1.4) + text(186, 578, 'A computer breaks: it helps', V.fz(29, V.OK, 700)), o(4, '@helps'), 'ok') + V.sheet(652, 510, 532, 116, V.signD(702, 568, 1, 1.4) + text(742, 578, 'A mistake: it copies it', V.fz(29, V.CLAY, 700)), o(5, '@mistake'), 'bad') + V.pill(640, 200, 'No backup', 'bad', o(5, '@not#2'), 38);
    return { s: s, dy: 0, go: V.life(5, T) };
  };

  S[21] = function () {
    k.dir = V.DIR; var s = '', A = V.tt(96, 92, 1088, 178, o(3, 0), { step: 33, d: 72 }), TX = 298, X0 = 220, X1 = 860, Y = 520;
    s += V.sheet(96, 96, 1088, 170, V.clockD(196, 181, 56, 3, 54) + text(290, 170, 'The wrong UPDATE', V.fz(38, 0, 700)) + text(290, 218, 'In which second?', V.fz(32, V.BLUE, 700)), o(0, 0, 3)) + A.s + A.l(0, '$ docker logs desk-live 2&gt;&amp;1 | grep UPDATE', o(3, 0, 0, ['3@grep'])) + A.l(1, "2026-12-28 15:54:29.026 UTC [307] LOG:  statement: UPDATE medicine SET name =", o(3, '@finds', 0, ['3@finds'])) + A.l(2, " 'Vitamin D';", o(3, '@finds', 0, ['3@finds']));
    s += k.duoI('log', 96, 320, 520, 'The log: for people', 'It says what happened, and when', o(1, '@log', 4, ['1@log', '2@people']), {}, o(1, '@log', 4)) + k.duoI('w74journal', 664, 320, 520, 'The journal: for Postgres', 'It has the changes', o(2, '@journal', 4, ['2@journal']), {}, o(2, '@journal', 4));
    s += V.p('<rect class="own" x="' + (108 + 11 * 12 + 4) + '" y="' + (92 + 72 + 33 - 17) + '" width="' + (12 * 12 + 16) + '" height="34" rx="8" fill="none" stroke="#7FB6FF" stroke-width="3.500"/>', o(4, '@time'));
    s += V.p('<text class="own" x="640" y="378" text-anchor="middle" style="font-size:72px;font-weight:700;fill:#1F2A44">15:54:29<tspan style="fill:#B4553F">.026</tspan></text>', o(4, '@time', 0, [])) + V.cx(815, 424, '26 thousandths', o(4, '@parts'), 25, V.CLAY);
    s += V.p('<g class="own"><path d="M110,' + Y + ' H1150" stroke="#5B6B85" stroke-width="5" stroke-linecap="round"/><path d="M1148,' + (Y - 11) + ' L1170,' + Y + ' L1148,' + (Y + 11) + ' Z" fill="#5B6B85"/></g>', o(5, 0));
    s += V.p('<g transform="translate(' + X0 + ' ' + (Y - 62) + ')">' + V.stopD(1) + '</g>' + text(X0, Y + 72, '15:54:29.000', V.mid(27, V.OK, 700)) + text(X0, Y + 106, 'the target', V.mid(25, V.OK, 650)), o(5, '@start'));
    s += V.p('<g class="own"><path d="M' + X1 + ',' + (Y - 46) + ' V' + (Y + 24) + '" stroke="#B4553F" stroke-width="6" stroke-linecap="round"/><circle cx="' + X1 + '" cy="' + Y + '" r="12" fill="#B4553F" stroke="#fff" stroke-width="3"/></g>' + text(X1, Y + 72, '15:54:29.026', V.mid(27, V.CLAY, 700)) + text(X1, Y + 106, 'the UPDATE', V.mid(25, V.CLAY, 650)), o(5, 0));
    s += V.cx((X0 + X1) / 2 + 20, Y - 20, 'a moment before', o(5, '@before'), 26, V.OK);
    s += V.p(V.clockD(1060, 370, 46, 3, 58) + text(1060, 446, 'the wall: 15:58', V.mid(23, V.CLAY, 650)), o(6, '@wall')) + V.p(k.known('postgres', 398, 354, 60) + text(354, 362, 'the database', { a: 'end', s: 'font-size:24px;font-weight:650;fill:' + V.OK }), o(6, '@clock'));
    return { s: s, dy: 0 };
  };

  S[22] = function () {
    k.dir = V.DIR; var s = '', T = {}, A = V.tt(96, 92, 1088, 196, o(3, 0), { step: 32, d: 68 }), Y = 310, H = 330;
    s += V.sheet(96, 96, 1088, 184, V.signD(170, 188, 1, 2) + text(236, 178, 'A wrong step in the live database', V.fz(36, 0, 700)) + text(236, 226, 'makes the damage larger', V.fz(32, V.CLAY, 700)), o(1, 0, 2)) + V.sheet(96, 96, 1088, 184, V.signD(170, 188, 0, 2) + text(236, 178, 'A second database beside it', V.fz(36, 0, 700)) + text(236, 226, 'Here a wrong step does no harm', V.fz(32, V.OK, 700)), o(2, 0, 3)) + A.s + A.l(0, '$ docker compose run --rm second \\', o(3, 0, 0, ['3@gets'])) + A.l(1, '    cp -r /base/monday /restore/data', o(3, 0, 0, ['3@gets'])) + A.l(2, '$ docker compose run --rm second \\', o(4, 0, 0, ['4@makes'])) + A.l(3, '    touch /restore/data/recovery.signal', o(4, 0, 0, ['4@makes']));
    s += V.boxC(96, Y, 320, H, 'desk-live', o(0)) + db.cyl(176, Y + 64, 160, 180, 'live', o(0)) + V.pill(256, Y + 292, 'Do not touch', 'bad', o(1, '@not', 0, ['1@touch']), 26);
    s += V.monday(462, Y + 40, 280, 230, o(3, 0, 0, ['3@itself'])) + V.cx(602, Y + 160, 'medicine', o(3, 0), 24) + V.cx(602, Y + 192, 'journal, index ...', o(3, 0), 24, V.MUT, 550) + V.pill(602, Y + 306, 'It stays as it is', 'ok', o(3, '@stays'), 24);
    s += V.boxC(788, Y, 396, H, 'desk-second', o(2, '@container', 0, ['2@second']), 0, 1) + V.hole(822, Y + 76, 328, 220, 'Empty', o(2, '@container', '3@gets'), 28);
    s += V.g('c22', k.folder(0, 0, 300, 160, 'data', { on: 3, wait: '@copy', cls: 'keep' }) + V.cx(150, 110, 'a copy of monday', o(3, '@copy'), 25)); T.c22 = [[462, Y + 60, 0], [3, '@copy', { o: 1 }, 80], [3, '@copy', { x: 836, y: Y + 76 }, 900]];
    s += V.p(k.known('w74flag', 868, Y + 278, 52) + '<text class="mono own" x="906" y="' + (Y + 274) + '" style="font-size:22px;font-weight:700;fill:#1F2A44">recovery.signal</text>' + text(906, Y + 303, 'an empty file', V.fz(22, V.MUT, 600)), o(4, '@empty', 0, ['4@name', '5@file']));
    s += V.pill(602, Y + 10, 'First the journal', 'look', o(5, '@sees', 0, ['5@lines']), 25);
    return { s: s, dy: 0, go: V.life(5, T) };
  };

  S[23] = function () {
    k.dir = V.DIR; var s = '', T = {}, E = V.ide(96, 92, 1088, 272, 'compose.yaml', o(0, 0, 5)), A = V.tt(96, 92, 1088, 272, o(5, 0), { step: 30, d: 66 }), C = [[40, 'restore_command', D.s('cp /archive/%f %p'), 2, '@command'], [42, 'recovery_target_time', D.s('${TARGET:-}'), 3, '@time'], [44, 'recovery_target_action', D.s('promote'), 4, '@promote']], Y = 392;
    s += E.s; C.forEach(function (q, i) { s += E.l(i * 2 - (i ? 0 : 0), LN0 + i * 2, '- ' + D.k(q[1]) + '=' + q[2], o(1, 0, 5, [q[3] + q[4]])); if (i < 2) s += E.l(i * 2 + 1, LN0 + 1 + i * 2, '- -c', o(1, 0, 5)); });
    [['brings a piece back', 2, '@brings'], ['where it stops', 3, '@stop'], ['then a normal database', 4, '@normal']].forEach(function (q, i) { s += V.pill([890, 890, 890][i], E.y(i * 2), q[0], 'look', o(q[1], q[2], 5), 23); });
    s += A.s + A.idle(0, o(5, 0, '5@gives')) + A.typ('t23a', 0, '$ TARGET="2026-12-28 15:54:29+00" \\', o(5, '@gives', 0, ['5@time', '5@plus']), L(5, '@gives', 0) + 40, 42) + A.typ('t23b', 1, '    docker compose up -d --wait second', o(5, L(5, '@gives', 0) + 1440, 0, ['5@starts']), L(5, '@gives', 0) + 1500, 42) + A.l(2, ' Container desk-second  ' + V.co('Healthy'), o(6, 0));
    s += A.l(3, '$ docker logs desk-second 2&gt;&amp;1 | grep recovery', o(6, 0)) + A.l(4, 'starting point-in-time recovery to 2026-12-28 15:54:29+00 ...', o(6, '@log')) + A.l(5, 'recovery ' + V.co('stopping before commit of transaction 762') + ', time 2026-12-28 15:54:29.032558+00', o(6, '@stopped', 0, ['6@stopped'])) + A.l(6, 'archive recovery complete', o(6, '@wrong'));
    // the way of the replay: the archive at the left, the lines of the journal, the stop mark, the wrong line, and desk-second at the right
    var LY = 470, CX = [390, 550, 712], W = ['Iron', 'Ibuprofen', 'Insulin'];
    s += V.shelf(96, Y, 200, 250, o(0, 0, 0, ['2@archive']), { name: 'Archive' }) + V.p(V.pieceD(150, Y + 92, 3, 0), o(0));
    s += V.boxC(988, Y, 196, 250, 'second', o(0, 0, 6), 0, 1) + V.boxC(988, Y, 196, 250, 'second', o(6, 0)) + V.cx(1086, Y + 78, '1,000 rows', o(0, 0, '6@stopped'), 25, 0, 700) + V.cx(1086, Y + 78, '1,003 rows', o(6, '@stopped'), 25, V.OK, 700);
    s += V.p('<g class="own"><path d="M316,' + LY + ' H960" stroke="#33529C" stroke-width="5" stroke-linecap="round" stroke-opacity=".35"/></g>', o(0)) + V.cx(640, Y + 14, 'The lines of the journal', o(0), 24, V.MUT);
    W.forEach(function (c, i) { s += V.chip(CX[i], LY, c, 0, o(0), 20); s += V.g('r23' + i, V.chipD(c, 'ok', 20)); T['r23' + i] = [[CX[i], LY, 0], [6, '@log', { o: 1 }, 60, i * 200], [6, '@log', { x: 1086, y: Y + 112 + i * 48 }, 560]]; });
    s += V.chip(890, LY, 'Vitamin D', 'bad', o(0), 20) + V.cx(890, LY + 48, '762', o(0), 24, V.CLAY, 700);
    s += V.p('<g transform="translate(800 ' + (LY + 26) + ')"><path class="own" d="M0,-72 V76" stroke="#3F8F5F" stroke-width="6" stroke-linecap="round"/><g transform="translate(0 86)"><path class="own" d="M-14,-34 h28 l20,20 v28 l-20,20 h-28 l-20,-20 v-28 z" fill="#3F8F5F" stroke="#fff" stroke-width="3"/><text class="own" y="7.500" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">Stop</text></g></g>', o(3, '@stop')) + V.cx(690, LY + 122, '15:54:29', o(3, '@time'), 30, V.OK, 700);
    return k.typed({ s: s, dy: 0, go: V.life(6, T) }, 6);
  };
  var LN0 = 40;
})();
