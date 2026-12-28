/* Steps 24 to 29: the count, one table back, the names to their rows, the two bars, the test of each week, red with a reason. The output is from redo/brief/runs/d74/film.log and red.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY, V = k.V74, db = k.db, o = V.o, D = k.tokd;

  S[24] = function () {
    k.dir = V.DIR; var s = '', A = V.tt(96, 92, 826, 352, o(0), { step: 31, d: 68 }), Y = 466, card = function (x, name, bad, q, now) { return V.sheet(x, Y, 530, 174, k.known('postgres', x + 52, Y + 54, 58) + text(x + 94, Y + 50, name, V.fz(28, 0, 700)) + text(x + 94, Y + 82, bad ? 'the app uses this one' : '15:54:29, before the accident', V.fz(23, V.MUT, 550)) + text(x + 28, Y + 140, '1,003 rows', V.fz(30, 0, 700)) + text(x + 220, Y + 140, bad ? '1 name: Vitamin D' : '9 names', V.fz(30, bad ? V.CLAY : V.OK, 700)), Object.assign({}, q, { now: now }), bad ? 'bad' : 'ok'); };
    s += A.s + V.CNT(A, 0, '9', o(1, 0, 0, ['1@counts']), o(2, 0, 0, ['2@thousand']), 0, 'desk-second');
    s += A.l(4, '$ docker exec desk-second psql -c \\', o(3, 0, 0, ['3@looks'])) + A.l(5, '    "SELECT patient, name FROM medicine ORDER BY id DESC LIMIT 3;"', o(3, 0, 0, ['3@looks'])) + A.l(6, ' Mila Berg | ' + V.co('Insulin'), o(3, '@iron')) + A.l(7, ' Otto Lind | ' + V.co('Ibuprofen'), o(3, '@iron')) + A.l(8, ' Ines Holm | ' + V.co('Iron'), o(3, '@iron', 0, []));
    s += V.note(946, 92, 238, 230, o(0, 0, 0, ['2@before']), 'Emma noted:') + V.tx(970, 190, '1,003 rows', o(0), 30, 0, 700) + V.tx(970, 256, '9 names', o(0), 30, 0, 700) + V.sign(1150, 180, 0, o(2, '@thousand'), 1.05) + V.sign(1150, 246, 0, o(2, '@nine'), 1.05) + V.pill(1065, 370, 'All three are back', 'ok', o(3, '@all'), 23);
    s += card(96, 'desk-second', 0, o(4, '@second'), ['4@second']) + card(654, 'desk-live', 1, o(5, '@live'), ['5@wrong']);
    return { s: s, dy: 0 };
  };

  // the two databases with their two tables. (x, y) of a small table: its name and two or three rows
  var tab = function (x, y, w, name, rows, kind, q) { var c = kind ? db.C[kind] : ['#fff', '#8DA3C4', '#1F2A44'], h = 40 + Math.max(1, rows.length) * 30 + 12; return V.p(db.hl(x, y, w, h, 10, kind === 'bad') + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + ({ bad: '#FBEEEA', ok: '#EFF8F2' }[kind] || '#fff') + '" stroke="' + c[1] + '" stroke-width="2.200"/><path d="M' + x + ',' + (y + 36) + ' V' + (y + 10) + ' a10,10 0 0 1 10,-10 H' + (x + w - 10) + ' a10,10 0 0 1 10,10 V' + (y + 36) + ' Z" fill="#46638F"/><text x="' + (x + 14) + '" y="' + (y + 26) + '" style="font-size:21px;font-weight:700;fill:#fff">' + name + '</text></g>' + rows.map(function (r, i) { return text(x + 14, y + 66 + i * 30, r, V.fz(21, c[2], 600)); }).join(''), q); };
  S[25] = function () {
    k.dir = V.DIR; var s = '', T = {}, Y = 92, H = 318, A = V.tt(96, 428, 1088, 216, o(4, 0), { step: 32, d: 68 }), LX = 96, RX = 744;
    s += V.boxC(LX, Y, 440, H, 'desk-live', o(0)) + V.boxC(RX, Y, 440, H, 'desk-second', o(0));
    s += tab(LX + 18, Y + 60, 192, 'medicine', ['Vitamin D', 'Vitamin D', 'Vitamin D'], 'bad', o(0)) + tab(LX + 226, Y + 60, 196, 'appointment', ['Ines, 11 January', 'Mila, 12 January'], 'ok', o(2, '@appointment', 0, ['2@only']));
    s += tab(RX + 18, Y + 60, 192, 'medicine', ['Iron', 'Ibuprofen', 'Insulin'], 'ok', o(0)) + tab(RX + 226, Y + 60, 196, 'appointment', ['no row'], 0, o(2, '@live'));
    // the wrong way: the full database
    s += V.p('<g class="own"><path d="M728,226 H586" stroke="#8DA3C4" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + '1 26' + '"/><path d="M588,200 L552,226 L588,252 Z" fill="#8DA3C4"/></g>', o(1, '@place', 4)) + V.cx(640, 184, 'All of it?', o(1, '@place', 3), 26) + V.cx(640, 184, 'All of it', o(3, 0, 4), 26, V.CLAY) + V.sign(640, 226, 1, o(3, '@lost', 4), 1.6) + V.pill(640, 520, 'Both appointments are lost', 'bad', o(3, '@lost', 4), 34) + V.p('<path class="own" d="M' + (LX + 240) + ',' + (Y + 118) + ' h170 M' + (LX + 240) + ',' + (Y + 148) + ' h170" stroke="#B4553F" stroke-width="3.500"/>', o(3, '@lost', 4));
    s += V.pill(640, 520, 'Look at the other tables first', 'look', o(1, '@look', 3), 32);
    // the good way: one table
    s += tab(RX + 18, Y + 222, 230, 'medicine_good', [''], 'ok', o(4, '@table')) + V.tx(RX + 32, Y + 288, '1,003 good rows', o(4, '@table'), 21, V.OK);
    s += V.g('g25', '<g class="own"><rect x="-80" y="-28" width="160" height="56" rx="12" fill="#fff" stroke="#3F8F5F" stroke-width="2.400"/></g>' + k.known('source', -54, 0, 34) + '<text class="mono own" x="-32" y="7" style="font-size:20px;font-weight:700;fill:#1F5B3E">good.sql</text>'); T.g25 = [[RX + 130, Y + 270, 0], [5, '@dump', { o: 1 }, 120], [5, '@goes', { x: LX + 344 }, 1000]]; s += tab(LX + 18, Y + 222, 230, 'medicine_good', [''], 'ok', o(5, '@quick')) + V.tx(LX + 32, Y + 288, '1,003 good rows', o(5, '@quick'), 21, V.OK);
    s += V.arr('M' + (RX - 10) + ',' + (Y + 270) + ' H566', [550, Y + 270], o(5, '@dump'), '#3F8F5F', { a: 180, w: 5, k: 1.5 }) + V.cx(640, Y + 246, 'one table', o(5, '@one'), 25, V.OK);
    s += A.s + A.l(0, '$ docker exec desk-second psql -c "CREATE TABLE medicine_good \\', o(4, 0, 5, ['4@copies'])) + A.l(1, '    AS SELECT * FROM medicine;"', o(4, 0, 5, ['4@copies'])) + A.l(2, 'SELECT 1003', o(4, '@name', 5));
    s += A.l(0, '$ docker exec desk-second \\', o(5, 0, 0, ['5@dump'])) + A.l(1, '    pg_dump -t medicine_good &gt; good.sql', o(5, 0, 0, ['5@dump'])) + A.l(2, '$ docker exec -i desk-live psql -q &lt; good.sql', o(5, '@goes', 0, ['5@goes']));
    return { s: s, dy: 0, go: V.life(5, T) };
  };

  S[26] = function () {
    k.dir = V.DIR; var s = '', T = {}, G1 = db.grid(96, 132, [96, 170, 176], 3, { hh: 40, rh: 46, z: 21 }), G2 = db.grid(742, 132, [96, 170, 176], 3, { hh: 40, rh: 46, z: 21 }), R = V.ROWS, A = V.tt(96, 344, 1088, 300, o(0), { step: 29 });
    s += db.sheet(G1, 'medicine', o(1, 0)) + db.sheet(G2, 'medicine_good', o(1, '@good', 0, ['1@good']));
    [[G1, 0], [G2, 1]].forEach(function (g) { var on = g[1] ? o(1, '@good') : o(1, 0); ['id', 'patient', 'name'].forEach(function (h, i) { s += db.head(g[0], i, h, on); }); R.forEach(function (r, j) { s += db.cell(g[0], j, 0, r[0], on) + db.cell(g[0], j, 1, r[1], on) + (g[1] ? db.cell(g[0], j, 2, r[2], on, 'ok') : ''); }); });
    R.forEach(function (r, j) { var y = G1.cy(j), w = L(2, '@takes', 0) + 500 + j * 420; s += db.cell(G1, j, 2, 'Vitamin D', o(1, 0, '2@takes+' + (960 + j * 160)), 'bad'); s += db.cell(G1, j, 2, r[2], o(2, '@takes+' + (960 + j * 160)), 'ok');
      s += V.g('n26' + j, V.chipD(r[2], 'ok', 21)); T['n26' + j] = [[G2.cx(2), y, 0], [2, '@takes', { o: 1 }, 60, j * 160], [2, '@takes', { x: G1.cx(2) }, 900], [2, '@takes', { o: 0 }, 160, 1200 + j * 160]];
      s += V.p('<path class="own" d="M548,' + y + ' H732" stroke="#4F8AEA" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9"/>', o(2, '@same')) ; });
    s += V.cx(640, 126, 'Same number', o(2, '@same', 0), 25, V.BLUE) + [0, 1, 2].map(function (j) { return db.ringV(G1, j, 0, o(3, '@equal')) + db.ringV(G2, j, 0, o(3, '@equal')); }).join('');
    s += A.s + A.idle(0, o(0, 0, 2)) + A.l(0, '$ docker exec desk-live psql -c "UPDATE medicine \\', o(2, 0, 5, ['2@update'])) + A.l(1, '    SET name = medicine_good.name FROM medicine_good \\', o(2, 0, 5, ['2@takes'])) + A.l(2, '    WHERE medicine.id = medicine_good.id;"', o(2, 0, 5, ['3@where'])) + A.l(3, V.co('UPDATE 1003'), o(4, 0, 5, ['4@thousand']));
    s += V.CNT(A, 0, '9', o(5, 0), o(5, '@nine')) + A.l(4, '$ docker exec desk-live psql -c \\', o(5, '@two')) + A.l(5, '    "SELECT patient, day FROM appointment;"', o(5, '@two')) + A.l(6, ' Ines Holm | ' + V.co('2027-01-11'), o(5, '@appointments')) + A.l(7, ' Mila Berg | ' + V.co('2027-01-12'), o(5, '@appointments'));
    s += V.p('<g class="own"><rect x="620" y="520" width="520" height="84" rx="14" fill="#DDF0E4" stroke="#3F8F5F" stroke-width="2.200"/></g>' + V.signD(664, 562, 0, 1.3) + text(700, 572, 'This time, all rows is right', V.fz(29, V.OK, 700)), o(4, '@correct', 5)) + V.p('<g class="own"><rect x="838" y="396" width="318" height="92" rx="14" fill="#DDF0E4" stroke="#3F8F5F" stroke-width="2.200"/></g>' + text(997, 435, '9 names again', V.mid(26, V.OK, 700)) + text(997, 469, '2 appointments', V.mid(26, V.OK, 700)), o(5, '@appointments'));
    return { s: s, dy: 0, go: V.life(5, T) };
  };

  S[27] = function () {
    var s = '', T = {}, X0 = 316, F = 8.4, bar = function (id, x, y, w, h, c, q) { return V.p('<clipPath id="' + id + 'c"><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/></clipPath><g clip-path="url(#' + id + 'c)"><rect id="' + id + '" class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + k.twoTone(c) + '"/></g>', q); };
    s += V.tx(96, 124, '10 million rows', o(0), 28, V.BLUE, 700) + V.tx(980, 124, 'A Mac with 12 cores', o(0), 22, V.MUT, 550);
    s += V.tx(96, 182, 'The old way', o(1, 0), 28) + bar('a27', X0, 146, 70.5 * F, 54, '#B4553F', o(1, '@seventy')) + V.tx(X0 + 70.5 * F + 16, 182, '70 seconds', o(1, L(1, '@seventy', 0) + 700), 28, 0, 700);
    s += V.tx(96, 260, 'The new way', o(1, '@new'), 28) + bar('b27', X0, 224, 4.8 * F, 54, '#3F8F5F', o(1, '@five')) + V.tx(X0 + 4.8 * F + 16, 260, '5 seconds', o(1, '@five', '4@million'), 28, V.OK, 700);
    T.a27 = [[-70.5 * F, 0], [1, '@seventy', { x: 0 }, 800]];
    [['w74table', 'No row is written again', '@rows'], ['w74index', 'No name is sorted again', '@names'], ['source', 'The files are copied', '@copies']].forEach(function (q, i) { s += V.sheet(96, 326 + i * 102, 1088, 86, k.known(q[0], 150, 369 + i * 102, 54) + text(200, 379 + i * 102, q[1], V.fz(30, V.OK, 700)), o(2, q[2], 3), 'ok'); });
    // the two parts
    s += V.sheet(96, 340, 532, 92, '<rect class="own" x="116" y="364" width="44" height="44" rx="10" fill="#3F8F5F"/><text class="own" x="138" y="395" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#fff">1</text>' + text(180, 380, 'Copy the files', V.fz(26, 0, 700)) + text(180, 412, 'grows with the database', V.fz(23, V.MUT, 600)), o(3, '@first', 6, ['3@first'])) + V.sheet(652, 340, 532, 92, '<rect class="own" x="672" y="364" width="44" height="44" rx="10" fill="#33529C"/><text class="own" x="694" y="395" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#fff">2</text>' + text(736, 380, 'Do the journal', V.fz(26, 0, 700)) + text(736, 412, 'grows with the changes', V.fz(23, V.MUT, 600)), o(4, 0, 6, ['4@journal']));
    var X1 = X0 + 4.8 * F, W1 = (37 - 4.8) * F, W2 = (94.7 - 4.8) * F;
    s += bar('c27', X1, 224, W1, 54, '#33529C', o(4, '@million')) + V.tx(X1 + W1 + 16, 260, '37 seconds', o(4, L(4, '@million', 0) + 700, 5), 28, V.BLUE, 700) + V.tx(X1 + 24, 260, '1 million changes', o(4, L(4, '@million', 0) + 700, 5), 24, '#fff', 700); T.c27 = [[-W1, 0], [4, '@million', { x: 0 }, 800], [5, '@journal', { x: -W1 + 60 }, 800]];
    s += V.p('<g class="own"><rect x="' + X0 + '" y="458" width="' + (4.8 * F) + '" height="40" rx="6" fill="#3F8F5F"/><rect x="' + (X0 + 4.8 * F) + '" y="458" width="' + Math.min(W2, 736) + '" height="40" rx="6" fill="#33529C"/></g>' + text(96, 486, '2 million changes', V.fz(24, 0, 650)) + '<text class="own" x="' + (X0 + 60) + '" y="486" style="font-size:24px;font-weight:700;fill:#fff">95 seconds</text>', o(4, '@seven', 5));
    s += [0, 1, 2, 3, 4].map(function (i) { var x = 316 + i * 172; return V.p('<g class="own"><rect x="' + x + '" y="500" width="50" height="56" rx="9" fill="#3F8F5F"/><rect x="' + (x + 54) + '" y="508" width="106" height="40" rx="6" fill="#33529C"/></g>' + text(x + 25, 536, String(i + 1), { a: 'middle', s: 'font-size:22px;font-weight:700;fill:#fff' }), o(5, L(5, '@each', 0) + i * 150, 6)); }).join('') + V.tx(96, 526, 'A base copy', o(5, '@base', 6), 25) + V.tx(96, 556, 'each night', o(5, '@each', 6), 25) + V.tx(316, 600, 'The journal between two of them: one day at most', o(5, '@longer', 6), 26, V.BLUE);
    // the real database: a part of an hour
    s += V.p('<g class="own"><rect x="96" y="350" width="1088" height="280" rx="18" fill="#fff" stroke="' + V.RTO[1] + '" stroke-width="2.800"/><rect x="120" y="374" width="116" height="82" rx="12" fill="' + V.RTO[1] + '"/><text x="178" y="427" text-anchor="middle" style="font-size:36px;font-weight:700;fill:#fff">RTO</text><rect x="140" y="486" width="1000" height="62" rx="12" fill="' + V.RTO[0] + '" stroke="' + V.RTO[1] + '" stroke-width="2.400"/></g>' + text(262, 410, 'The real database of Practice Desk', V.fz(29, 0, 700)) + text(262, 446, 'an example', V.fz(23, V.MUT, 550)) + text(1140, 600, 'the limit: 1 hour', { a: 'end', s: 'font-size:28px;font-weight:700;fill:' + V.RTO[2] }), o(6, 0)) + V.p('<g class="own"><rect x="140" y="486" width="667" height="62" rx="12" fill="' + k.twoTone('#3F8F5F') + '"/></g><text class="own" x="780" y="527" text-anchor="end" style="font-size:30px;font-weight:700;fill:#fff">40 minutes</text>', o(6, '@forty'));
    return { s: s, dy: 0, go: V.life(6, T) };
  };

  S[28] = function () {
    k.dir = V.DIR; var s = '', C = [['Write a mark', 'one row with the time', 'live', 2, '@mark'], ['Wait for the archive', '5 minutes at most', 'RPO', 3, '@waits'], ['Build a new database', '1 hour at most', 'RTO', 4, '@builds'], ['Look for the mark', 'and count the medicines', '', 5, '@looks']], A = V.tt(96, 448, 1088, 156, o(1, '@script'), { step: 34, d: 74 });
    s += V.who('Emma', 200, 350, 2.2, 'Emma', o(0, 0, 2)) + V.sheet(420, 170, 700, 170, k.known('shell', 500, 255, 84) + '<text class="mono own" x="566" y="248" style="font-size:36px;font-weight:700;fill:#1F2A44">restore-test.sh</text>' + text(566, 292, 'The script does it each week', V.fz(27, V.MUT, 600)), o(1, '@script', 2, ['1@script']));
    C.forEach(function (c, i) { var x = 96 + (i % 2) * 552, y = 96 + Math.floor(i / 2) * 168, q = o(c[3], 0, 0, [c[3] + c[4]]), col = c[2] === 'RPO' ? V.RPO : c[2] === 'RTO' ? V.RTO : null;
      s += V.sheet(x, y, 536, 146, '<circle class="own" cx="' + (x + 52) + '" cy="' + (y + 73) + '" r="28" fill="#33529C"/><text class="own" x="' + (x + 52) + '" y="' + (y + 84) + '" text-anchor="middle" style="font-size:31px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(x + 100, y + 64, c[0], V.fz(30, 0, 700)), q);
      s += V.tx(x + 100, y + 106, c[1], o(c[3], ['@row', '@minutes', '@hour', '@counts'][i]), 26, col ? col[2] : V.MUT, 600);
      if (col) s += V.p('<g class="own"><rect x="' + (x + 424) + '" y="' + (y + 40) + '" width="92" height="64" rx="12" fill="' + col[1] + '"/><text x="' + (x + 470) + '" y="' + (y + 82) + '" text-anchor="middle" style="font-size:29px;font-weight:700;fill:#fff">' + c[2] + '</text></g>', o(c[3], i === 1 ? '@rpo' : '@rto'));
      else s += V.p(i ? k.known('find', x + 480, y + 73, 56) : k.known('w74flag', x + 480, y + 73, 56, { c: '#3F8F5F' }), o(c[3], c[4])); });
    s += A.s + A.idle(0, o(1, '@script', 2)) + A.typ('t28', 0, '$ ./restore-test.sh', o(2, 0), 300, 46);
    s += A.l(1, '2026-12-28 08:56 ' + V.co('GREEN') + ' 1003 medicines, the mark is there, 3 s', o(6, '@green', 0, ['6@database', '6@newest', '6@time']));
    s += V.p('<g class="own">' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<rect x="' + (620 + i * 94) + '" y="612" width="84" height="32" rx="8" fill="#DDF0E4" stroke="#3F8F5F" stroke-width="1.600"/><path d="M' + (653 + i * 94) + ',628 l6,6 11,-12" fill="none" stroke="#3F8F5F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'; }).join('') + '</g>' + text(600, 637, 'One test each week', { a: 'end', s: 'font-size:25px;font-weight:650' }), o(6, '@back'));
    return k.typed({ s: s, dy: 0 }, 6);
  };

  S[29] = function () {
    k.dir = V.DIR; var s = '', T = {}, Y = 96, px = function (i) { return 330 + i * 118; }, A = V.tt(96, 420, 780, 224, o(1, 0), { step: 33, d: 72 });
    s += V.monday(96, Y + 40, 208, 156, o(0), 'monday') + V.cx(200, Y + 146, 'Base copy', o(0), 25);
    s += V.p('<g class="own"><rect x="316" y="' + (Y + 206) + '" width="480" height="14" rx="4" fill="#C9B08C" stroke="#A48C6C" stroke-width="1.400"/></g>' + text(556, Y + 30, 'The archive: the pieces of the journal', V.mid(24, V.MUT, 600)), o(0));
    [0, 1, 3].forEach(function (i) { s += V.piece(px(i), Y + 84, i + 3, o(0, 0, i === 3 ? '6@green' : 0), i === 3 ? 0 : 'ok'); }); s += V.piece(px(3), Y + 84, 6, o(6, '@green'), 'ok');
    s += V.g('p29', V.pieceD(0, 0, 5, 'ok')); T.p29 = [[px(2), Y + 84], [1, '@takes', { y: Y + 214, x: 600, o: 0 }, 700], [6, 0, { x: 600, y: Y + 214, o: 0 }, 60], [6, '@back', { x: px(2), y: Y + 84, o: 1 }, 700]];
    s += V.hole(px(2), Y + 84, 92, 116, '', o(1, '@takes', '6@back')) + V.cx(px(2) + 46, Y + 150, 'hole', o(3, '@hole', '6@back'), 24, V.CLAY, 700) + V.p('<rect class="own" x="' + px(2) + '" y="' + (Y + 84) + '" width="92" height="116" rx="12" fill="none" stroke="#B4553F" stroke-width="3.500"/>', o(3, '@hole', '6@back'));
    s += V.p(k.known('w74flag', px(3) + 92, Y + 78, 40, { c: '#3F8F5F' }) + text(px(3) + 46, Y + 250, 'the mark', V.mid(24, V.OK, 700)), o(0, 0, 0, ['4@mark']));
    // the replay goes from left to right and ends at the hole
    s += V.p('<path class="own" d="M330,' + (Y + 60) + ' H' + (px(2) - 18) + '" stroke="#3F8F5F" stroke-width="7" stroke-linecap="round"/>', o(3, '@stopped', '6@green')) + V.p('<g class="own"><path d="M' + (px(2) - 8) + ',' + (Y + 46) + ' v28" stroke="#B4553F" stroke-width="8" stroke-linecap="round"/></g>', o(3, '@stopped', '6@back')) + V.p('<path class="own" d="M330,' + (Y + 60) + ' H' + (px(3) + 60) + '" stroke="#3F8F5F" stroke-width="7" stroke-linecap="round"/>', o(6, '@green'));
    s += V.pill(440, Y + 276, 'done, in their order', 'ok', o(3, '@order', 6), 23) + V.pill(px(3) + 10, Y + 292, 'never read', 'bad', o(4, '@behind', 6), 22);
    // the new database
    s += V.sheet(858, Y, 326, 290, k.known('postgres', 906, Y + 48, 56) + text(948, Y + 46, 'New database', V.fz(27, 0, 700)) + text(948, Y + 78, 'for the test', V.fz(23, V.MUT, 550)), o(2, 0, 0, ['2@database']));
    s += V.p(V.lampD(900, Y + 140, 1) + text(932, Y + 149, 'It starts', V.fz(26, V.OK, 700)), o(2, '@starts')) + V.tx(932, Y + 185, 'no error', o(2, '@error'), 24, V.MUT, 600);
    s += V.p(V.signD(900, Y + 236, 1, 1.05) + text(932, Y + 245, 'No mark in it', V.fz(26, V.CLAY, 700)), o(4, '@red', '6@green')) + V.p(V.signD(900, Y + 236, 0, 1.05) + text(932, Y + 245, 'The mark is there', V.fz(26, V.OK, 700)), o(6, '@green'));
    s += A.s + A.idle(0, o(1, 0, '1@starts')) + A.l(0, '$ ./restore-test.sh', o(1, '@starts', 6, ['1@starts'])) + A.l(1, '2026-12-28 09:42 ' + V.rd('RED the mark is not there: a piece is missing'), o(4, '@red', 6, ['4@red', '4@missing']), 1) + A.l(2, '$ echo $?', o(5, 0, 6, ['5@code'])) + A.l(3, V.rd('1'), o(5, '@one', 6, []));
    s += A.l(0, '$ ./restore-test.sh', o(6, 0, 0, ['6@test'])) + A.l(1, '... ' + V.co('GREEN') + ' 1003 medicines, the mark is there', o(6, '@green', 0, ['6@green']));
    s += t.phone(916, 420, 250, o(5, '@alarm', 6), { h: 226, name: 'Alarm' }).replace('>9:41<', '>9:42<') + V.p('<g class="own"><rect x="934" y="540" width="214" height="92" rx="14" fill="#F6D5CB"/></g>' + k.known('alarm', 962, 570, 34, { state: 'dead' }) + text(988, 578, 'Restore test', V.fz(22, V.CLAY, 700)) + text(950, 616, 'A piece is missing', V.fz(21, V.CLAY, 600)), o(5, '@alarm', 6));
    return { s: s, dy: 0, go: V.life(6, T) };
  };
})();
