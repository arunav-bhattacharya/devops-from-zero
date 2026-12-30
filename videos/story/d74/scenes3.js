/* Steps 13 to 17: the base copy, the copy with the journal, the archive, the quiet evening, three new medicines. The output is from redo/brief/runs/d74/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY, V = k.V74, db = k.db, o = V.o, D = k.tokd;

  S[13] = function () {
    k.dir = V.DIR; var s = '', T = {}, A = V.tt(96, 92, 1088, 132, o(2, 0), { step: 32 }), LX = 96, RX = 720, Y = 250, H = 390, FL = [['medicine', 'w74table'], ['appointment', 'w74table'], ['index', 'w74index'], ['journal', 'w74journal']], fy = function (i) { return Y + 66 + i * 58; };
    // the need: one medicine came back, and now all the lists
    s += V.book(150, 170, 420, 260, 'The journal', o(1, 0, 2, ['1@journal'])) + V.bl(150, 246, 420, 1, 'Test Person: Magnesium', o(1, 0, 2), 'ok') + V.cx(360, 480, 'It saved one medicine', o(1, 0, 2), 27);
    s += V.arr('M604,300 H676', [690, 300], o(1, '@lists', 2), NAVY, { w: 4, k: 1.3 }) + V.sheet(714, 170, 420, 260, k.known('practice-desk', 924, 254, 76) + text(924, 340, 'All the lists?', V.mid(34, 0, 700)) + text(924, 384, 'It needs a start', V.mid(26, V.BLUE)), o(1, '@lists', 2, ['1@start']));
    s += A.s + A.idle(0, o(2, 0, '2@copy')) + A.typ('t13a', 0, '$ docker exec desk-live \\', o(2, '@copy', 0), L(2, '@copy', 0) + 40, 44) + A.typ('t13b', 1, '    pg_basebackup -D /base/monday -c fast', o(2, L(2, '@copy', 0) + 1100, 0), L(2, '@copy', 0) + 1160, 44);
    s += V.boxC(LX, Y, 420, H, 'desk-live', o(2, 0)) + FL.map(function (f, i) { return V.p(db.hl(LX + 24, fy(i), 230, 46, 10) + V.fileD(LX + 24, fy(i), 230, f[0], f[1]), o(2, L(2, '@files', 0) + i * 130, 0, i === 3 ? ['4@journal'] : i === 2 ? ['5@indexes'] : [])); }).join('');
    s += V.tx(LX + 28, Y + 332, '1,000 medicines', o(2, '@files'), 24);
    s += V.hole(RX, Y + 42, 464, H - 42, 'Here comes the copy', o(2, '@copy', 3), 28) + V.monday(RX, Y, 464, H, o(3, 0, 0, ['6@base']));
    var g = function (i, w, x) { return x; }, m = [[0, 3, '@goes', 0], [1, 3, '@goes', 700], [3, 4, '@journal', 0], [2, 5, '@indexes', 0]];
    m.forEach(function (q) { var f = FL[q[0]]; s += V.g('f13' + q[0], V.fileD(0, 0, 230, f[0], f[1])); T['f13' + q[0]] = [[LX + 24, fy(q[0]), 0], [q[1], q[2], { o: 1 }, 60, q[3]], [q[1], q[2], { x: RX + 24 }, 720]]; });
    // the app goes on: Clara writes, and one file is newer than the other
    s += V.who(V.clara, LX + 338, Y + 224, 1.25, 'Clara writes', o(3, '@app'));
    s += V.pill(RX + 344, fy(0) + 23, '09:59', 0, o(3, '@newer', '4@fit'), 23) + V.pill(RX + 344, fy(1) + 23, '10:00', 0, o(3, '@newer', '4@fit'), 23) + V.pill(RX + 232, Y + 344, 'Some files are newer', 'look', o(3, '@newer', '4@fit'), 25);
    s += [0, 1, 3].map(function (i) { return V.sign(RX + 290, fy(i) + 23, 0, o(4, '@fit'), 1.05); }).join('') + V.tx(RX + 318, fy(3) + 31, 'fits together', o(4, '@fit'), 22, V.OK) + V.sign(RX + 290, fy(2) + 23, 0, o(5, '@files'), 1.05) + V.tx(RX + 318, fy(2) + 31, 'is ready', o(5, '@files'), 22, V.OK);
    s += V.pill(RX + 232, Y + 344, 'The base copy', 'look', o(6, '@base', '6@one', ['6@base']), 30) + V.p(V.clockD(RX + 74, Y + 338, 36, 10, 0) + text(RX + 126, Y + 332, 'One moment: 10:00', V.fz(28, 0, 700)) + text(RX + 126, Y + 364, 'the end of the copy', V.fz(23, V.MUT, 550)), o(6, '@one'));
    return k.typed({ s: s, dy: 0, go: V.life(6, T) }, 6);
  };

  // step 14: small numbers, calm and large. The replay is one thing that goes down the lines and stops at the mark
  S[14] = function () {
    var s = '', T = {}, BX = 560, BW = 624, Y = 104, yl = function (i) { return Y + 92 + i * 74; }, LN = [['11:00', 'Ines Holm: Iron'], ['12:00', 'Ines Holm: Insulin'], ['15:00', 'All patients: Vitamin D']];
    s += V.p(db.hl(96, Y, 350, 210, 16) + '<rect class="sheet" x="96" y="' + Y + '" width="350" height="210" rx="16"/>' + k.known('backup', 140, Y + 46, 48) + text(176, Y + 55, 'The base copy', V.fz(27, 0, 700)) + V.clockD(150, Y + 134, 38, 10, 0) + text(206, Y + 128, '10:00', V.fz(34, 0, 700)) + text(206, Y + 164, 'Ines: no medicine', V.fz(24, V.MUT, 600)), o(1, '@copy', 0, ['1@copy', '4@copy']));
    s += V.book(BX, Y, BW, 300, 'The journal', o(1, '@example', 0, ['2@journal']));
    s += LN.map(function (q, i) { return V.bl(BX, yl(i), BW, 0, q[0] + '|' + q[1], o(2, ['@eleven', '@twelve', '@wrong'][i], 0, []), i === 2 ? 'bad' : 0, 28); }).join('');
    s += V.p('<rect class="own" x="' + (BX + 32) + '" y="' + (yl(0) - 26) + '" width="90" height="' + (148 + 52) + '" rx="10" fill="none" stroke="#4F8AEA" stroke-width="4.500"/>', o(3, '@time', 4));
    // the stop mark at the right end of the notebook, between two lines
    var stop = '<g class="own"><path d="M' + -(BW - 40) + ',0 H0" stroke="#3F8F5F" stroke-width="6" stroke-linecap="round"/></g>' + '<g transform="translate(-16 0) scale(.86)"><path class="own" d="M-14,-34 h28 l20,20 v28 l-20,20 h-28 l-20,-20 v-28 z" fill="#3F8F5F" stroke="#fff" stroke-width="3"/><text class="own" y="7.500" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#fff">Stop</text></g>';
    s += V.g('st14', stop); T.st14 = [[BX + BW - 6, yl(0) + 37, 0], [4, '@half', { o: 1 }, 260], [5, 0, { o: 0 }, 160], [5, '@second', { y: yl(1) + 37, o: 0 }, 20], [5, '@second', { o: 1 }, 260], [6, '@moment', { o: 0 }, 160]];
    // the state of Ines
    s += V.sheet(96, 442, 1088, 196, text(130, 496, 'The list of Ines Holm', V.fz(27, 0, 700)), o(1, '@medicine', 6)) + V.tx(760, 496, 'at 10:00', o(1, '@medicine', '4@half'), 30, V.BLUE, 700) + V.tx(760, 496, 'at 11:30', o(4, '@half', 5), 30, V.BLUE, 700) + V.tx(760, 496, 'at 14:59:59', o(5, '@second', 6), 30, V.BLUE, 700);
    s += V.hole(130, 524, 470, 84, 'No medicine', o(1, '@medicine', '4@one'), 26) + V.hole(130, 524, 470, 84, 'No medicine', o(5, 0, '5@lines'), 26);
    var chip = function (id, i, y) { s += V.g(id, V.chipD(['Iron', 'Insulin'][i], 'ok', 32)); };
    chip('i14', 0); chip('j14', 1); T.i14 = [[BX + 260, yl(0), 0], [4, '@one', { o: 1 }, 60], [4, '@one', { x: 230, y: 566 }, 760], [5, 0, { x: BX + 260, y: yl(0), o: 0 }, 60], [5, '@one#2', { o: 1 }, 60], [5, '@one#2', { x: 230, y: 566 }, 700], [6, 0, { o: 0 }, 100]]; T.j14 = [[BX + 270, yl(1), 0], [5, '@two', { o: 1 }, 60], [5, '@two', { x: 460, y: 566 }, 700], [6, 0, { o: 0 }, 100]];
    s += V.sign(900, 566, 0, o(5, '@stop', 6), 1.3) + V.tx(932, 576, 'Not line 3', o(5, '@stop', 6), 30, V.OK, 700);
    // each moment after the copy
    s += V.p('<g class="own"><path d="M130,520 H1140" stroke="#5B6B85" stroke-width="6" stroke-linecap="round"/><path d="M130,520 H1140" stroke="#7DBB95" stroke-width="16" stroke-linecap="round" stroke-opacity=".5"/></g>' + [['10:00', 130], ['11:00', 332], ['12:00', 534], ['15:00', 1140]].map(function (q) { return '<circle class="own" cx="' + q[1] + '" cy="520" r="11" fill="' + (q[1] > 1100 ? '#B4553F' : '#33529C') + '" stroke="#fff" stroke-width="3"/>' + text(q[1] < 200 ? 142 : q[1] > 1100 ? 1130 : q[1], 566, q[0], V.mid(26, 0, 700)); }).join(''), o(6, '@copy'));
    s += V.g('d14', '<g class="own"><path d="M0,-14 l-15,-24 h30 z" fill="#3F8F5F" stroke="#fff" stroke-width="2"/></g>'); T.d14 = [[130, 520, 0], [6, '@moment', { o: 1 }, 100], [6, '@moment', { x: 1110 }, 1700]];
    s += V.cx(640, 468, 'You choose the moment', o(6, '@moment'), 28, V.OK, 700) + V.pill(640, 620, 'Point in time recovery', 'look', o(7, '@point', 0, ['7@point']), 32);
    return { s: s, dy: 0, go: V.life(7, T) };
  };

  var K = function (n, f) { return '- ' + D.k(n) + '=' + f; }, CP = function (a, b) { return D.s('test ! -f /archive/%f') + ' &amp;&amp; ' + D.s('cp %p /archive/%f'); };
  S[15] = function () {
    var s = '', T = {}, Y = 100, px = function (i) { return 124 + i * 116; }, py = Y + 82, AX = 740, ax = function (i) { return AX + 28 + i * 128; }, E = V.ide(96, 446, 1088, 200, 'compose.yaml', o(6, 0));
    s += '<g id="w15">'; T.w15 = [[0, 90], [6, 0, { y: 0 }, 500]];
    s += V.disk(96, Y, 510, 226, o(1, '@disk'), { name: 'Disk of desk-live', sub: 'tables and journal' }) + [0, 1, 2, 3].map(function (i) { return V.piece(px(i), py, i + 1, o(1, L(1, '@pieces', 0) + i * 130, i === 0 ? '2@old' : 0, i === 0 ? ['1@sixteen'] : [])); }).join('');
    // the old piece is written again
    s += V.piece(px(0), py, 5, o(2, '@old', '4@so'), 'bad') + V.pill(px(0) + 116, Y + 262, 'The old lines are gone', 'bad', o(2, '@gone', 3), 26);
    s += V.p('<rect class="own" x="90" y="' + (Y - 6) + '" width="522" height="238" rx="22" fill="#F6D5CB" fill-opacity=".45" stroke="#B4553F" stroke-width="5"/>', o(3, '@breaks', 4)) + V.sign(606, Y + 4, 1, o(3, '@breaks', 4), 1.7) + V.pill(351, Y + 262, 'Tables and journal: gone together', 'bad', o(3, '@gone', 4), 26);
    s += V.piece(px(0), py, 1, o(4, '@so'));
    s += V.shelf(AX, Y, 444, 226, o(4, '@second', 0, ['4@second', '5@archive']), { name: 'A second place' }).replace('A second place', '') + V.tx(AX + 68, Y + 44, 'A second place', o(4, '@second', '5@archive'), 26, 0, 700) + V.tx(AX + 68, Y + 44, 'The archive', o(5, '@archive'), 26, 0, 700);
    [0, 1, 2].forEach(function (i) { s += V.g('p15' + i, V.pieceD(0, 0, i + 1, 'ok')); T['p15' + i] = [[px(i), py, 0], [4, '@full', { o: 1 }, 60, i * 260], [4, '@full', { x: ax(i), y: Y + 78 }, 760]]; });
    s += V.cx(674, Y + 124, 'copy', o(4, '@copy'), 24, V.OK) + V.arr('M622,' + (Y + 144) + ' H710', [724, Y + 144], o(4, '@copy'), '#3F8F5F', { w: 5, k: 1.5 });
    s += k.duoI('node', AX, Y + 240, 444, 'A different computer', 'So one broken disk is no end', o(5, '@different', 0, ['5@different']), {}, o(5, '@different'));
    s += V.pill(351, Y + 262, 'Failed: counted, then tried again', 'look', o(8, '@counts', 0, ['8@counts']), 24) + '</g>';
    s += E.s + E.l(0, 13, '- -c', o(6, 0)) + E.l(1, 14, K('archive_mode', D.s('on')), o(6, 0, 0, ['6@setting'])) + E.l(2, 15, '- -c', o(6, 0)) + E.l(3, 16, K('archive_command', CP()), o(6, 0, 0, ['6@command']));
    var RG = function (x, w, c, q) { return V.p('<rect class="own" x="' + x + '" y="609" width="' + w + '" height="34" rx="8" fill="none" stroke="#7FB6FF" stroke-width="3"/><g class="own"><rect x="' + x + '" y="566" width="' + (k.tw2(c, 21, 650) + 32) + '" height="34" rx="9" fill="#DCE8FA"/></g>' + text(x + 16, 590, c, V.fz(21, V.BLUE, 650)), q); };
    s += RG(678, 216, 'copy one piece', o(6, '@copies', 7)) + RG(377, 264, 'only if it is not there', o(7, '@never'));
    return { s: s, dy: 0, go: V.life(8, T) };
  };

  S[16] = function () {
    var s = '', T = {}, GX = 150, GY = 146, GW = 240, GH = 300, AX = 760, E = V.ide(96, 500, 1088, 144, 'compose.yaml', o(3, 0, 5));
    // the piece as a glass: how full is it?
    var glass = function (c, closed) { return '<g class="own"><path d="M0,0 V' + (GH - 18) + ' a18,18 0 0 0 18,18 H' + (GW - 18) + ' a18,18 0 0 0 18,-18 V0" fill="#F7FAFE" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>' + [0, 1, 2].map(function (i) { return '<rect x="22" y="' + (GH - 32 - i * 20) + '" width="' + (GW - 44) + '" height="11" rx="5" fill="#33529C"/>'; }).join('') + (closed ? '<rect x="-10" y="-14" width="' + (GW + 20) + '" height="22" rx="8" fill="' + c + '"/>' : '') + '</g>'; };
    s += V.g('g16', glass('#33529C')); T.g16 = [[GX, GY], [4, '@closes', { o: 0 }, 120]]; T.h16 = [[GX, GY, 0], [4, '@closes', { o: 1 }, 120], [4, '@minute', { x: AX + 254, y: 252, s: .56 }, 900, 300]];
    s += V.cx(GX + GW / 2, 126, 'One piece, 16 MB', o(0, 0, '4@minute'), 25);
    s += V.p(k.known('schedule', 470, 230, 50) + text(506, 226, 'A quiet evening', V.fz(27, 0, 700)) + text(506, 260, '3 new lines', V.fz(24, V.MUT, 600)), o(1, '@quiet', 3)) + V.pill(560, 330, 'Full only after hours', 'bad', o(1, '@hours', 3), 25);
    s += V.shelf(AX, 100, 424, 350, o(0, 0, 7), { name: 'Archive' }) + V.piece(AX + 20, 304, 1, o(0, 0, 7), 'ok') + V.piece(AX + 128, 304, 2, o(0, 0, 7), 'ok') + V.hole(AX + 238, 244, 168, 176, 'Not here', o(2, '@newest', '4@minute'), 25) + V.pill(560, 400, 'Only on the live disk', 'bad', o(2, '@only', 3), 26);
    s += V.g('h16', glass('#3F8F5F', 1));
    s += E.s + E.l(0, 17, '- -c', o(3, 0, 5)) + E.l(1, 18, K('archive_timeout', D.n('60')), o(3, 0, 5, ['3@sixty', '3@archive']));
    s += V.p('<g class="own"><circle cx="560" cy="270" r="66" fill="#fff" stroke="#33406B" stroke-width="7"/></g>' + text(560, 366, 'one minute', V.mid(25)), o(3, '@sixty', 7)) + V.p('<g class="own"><circle cx="560" cy="270" r="7" fill="#B4553F"/></g>', o(3, '@sixty', 7));
    s += '<g transform="translate(560 270)"><g id="n16">' + V.p('<path class="own" d="M0,8 V-50" stroke="#B4553F" stroke-width="5" stroke-linecap="round"/>', o(3, '@sixty', 7)) + '</g></g>';
    // one minute against five
    s += V.p('<g class="own"><rect x="96" y="500" width="1088" height="140" rx="16" fill="#fff" stroke="' + V.RPO[1] + '" stroke-width="2.600"/><rect x="112" y="516" width="104" height="108" rx="12" fill="' + V.RPO[1] + '"/><text x="164" y="583" text-anchor="middle" style="font-size:36px;font-weight:700;fill:#fff">RPO</text><rect x="250" y="532" width="900" height="34" rx="9" fill="' + V.RPO[0] + '" stroke="' + V.RPO[1] + '" stroke-width="2"/></g>' + text(250, 606, 'the limit: 5 minutes', { s: 'font-size:26px;font-weight:650;fill:' + V.RPO[2] }), o(5, 0, 7)) + V.p('<rect class="own" x="970" y="532" width="180" height="34" rx="9" fill="#3F8F5F"/>' + text(1150, 606, 'about 1 minute can be lost', { a: 'end', s: 'font-size:26px;font-weight:650;fill:' + V.OK }), o(5, '@one', 7));
    s += V.cx(610, 557, 'the other 4 minutes: time to try again', o(6, '@four', 7), 24, V.RPO[2]);
    // the price: one small square for each minute of a day
    s += k.grid(620, 118, 60, 1440, 9.4, '#33529C', o(7, '@each')) + V.tx(620, 384, '1,440 minutes = 1,440 pieces a day', o(7, '@each'), 27) + V.tx(620, 424, 'each one 16 MB', o(7, '@sixteen'), 27);
    s += V.sheet(620, 470, 564, 120, text(652, 543, 'Up to 23 GB in a day', V.fz(38, V.CLAY, 700)), o(7, '@gigabytes', 0, []), 'bad');
    s += V.tx(620, 634, '10 seconds: up to 138 GB in a day', o(8, '@six'), 30, V.CLAY, 700);
    T.h16.push([7, 0, { x: 220, y: 200, s: 1 }, 400]); s += V.cx(340, 560, 'Closed after one minute', o(7, '@price'), 26);
    return { s: s, dy: 0, go: V.life(8, T, function (j, mv) { var e = document.getElementById('n16'); if (!e) return; var t0 = L(4, '@closes', 0) - 1300; e.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: mv && j === 4 ? 1200 : 1, delay: mv && j === 4 ? Math.max(0, t0) : 0, fill: 'both' }); }) };
  };

  // steps 17 and later: three things below the terminal
  S[17] = function () {
    k.dir = V.DIR; var s = '', T = {}, A = V.tt(96, 92, 1088, 300, o(0)), Y = 410, H = 234, X = [96, 470, 844], CC = ['Iron', 'Ibuprofen', 'Insulin'];
    s += A.s + A.idle(0, o(0, 0, 2));
    s += A.l(0, '$ docker exec desk-live psql -c "INSERT INTO medicine \\', o(2, 0, 0, ['2@saves'])) + A.l(1, "    (patient, name) VALUES ('Ines Holm', 'Iron'), \\", o(2, 0, 0, ['2@iron'])) + A.l(2, "    ('Otto Lind', 'Ibuprofen'), ('Mila Berg', 'Insulin');\"", o(2, 0, 0, ['2@otto'])) + A.l(3, 'INSERT 0 3', o(2, '@mila'));
    s += A.l(4, '$ docker exec desk-live psql -c \\', o(3, 0, 0, ['3@counts'])) + A.l(5, '    "SELECT count(*), count(DISTINCT name) FROM medicine;"', o(3, 0, 0, ['3@counts'])) + A.l(6, ' count | count', o(4, 0)) + A.l(7, '  ' + V.co('1003') + ' |     ' + V.co('9'), o(4, 0));

    s += V.boxC(X[0], Y, 340, H, 'desk-live', o(0)) + V.cx(X[0] + 170, Y + 92, '1,000 rows', o(0, 0, '2@mila'), 32, 0, 700) + V.cx(X[0] + 170, Y + 92, '1,003 rows', o(2, '@mila'), 32, 0, 700);
    s += V.book(X[1], Y, 340, H, 'The journal', o(0, 0, 0, ['5@journal']));
    s += V.monday(X[2], Y, 340, H, o(0, 0, 0, ['1@base'])) + V.cx(X[2] + 170, Y + 112, '1,000 rows', o(0), 32, 0, 700);
    ['@iron', '@ibuprofen', '@insulin'].forEach(function (w, i) { var c = CC[i], y = Y + 68 + i * 44; s += V.g('a17' + i, V.chipD(c, 0, 20)) + V.g('b17' + i, V.chipD(['Ines: ', 'Otto: ', 'Mila: '][i] + c, 0, 22)); T['a17' + i] = [[X[0] + 170, 330, 0], [2, w, { o: 1 }, 60], [2, w, { x: X[0] + [90, 230, 170][i], y: Y + [140, 140, 190][i] }, 520]]; T['b17' + i] = [[X[0] + 170, Y + 140, 0], [2, w, { o: 1 }, 60, 540], [2, w, { x: X[1] + 180, y: y }, 420]]; });
    // her paper
    s += V.note(940, 190, 218, 178, o(4, '@writes', 0, ['4@writes']), 'Emma notes:') + V.tx(960, 276, '1,003 rows', o(4, '@writes'), 29, 0, 700) + V.tx(960, 324, '9 names', o(4, '@writes'), 29, 0, 700);
    s += V.pill(X[2] + 170, Y + 178, 'The new ones: not here', 'bad', o(5, '@not'), 23) + V.pill(X[1] + 176, Y + 204, 'Only here', 'ok', o(5, '@only'), 20);
    return { s: s, dy: 0, go: V.life(5, T) };
  };
})();
