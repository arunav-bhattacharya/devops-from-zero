/* Steps 7 to 12: the file of the night, the index, the bars of the old way, memory and disk, the journal, and the proof with docker kill. The output is from redo/brief/runs/d74/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY, V = k.V74, db = k.db, o = V.o, D = k.tokd;
  var ROWS = V.ROWS = [['1034', 'Ines Holm', 'Iron'], ['1035', 'Otto Lind', 'Ibuprofen'], ['1036', 'Mila Berg', 'Insulin']];
  // the table medicine with its three newest rows. rows: options of each row, kinds of the last column
  V.med = function (G, q, f) { f = f || {}; var s = db.sheet(G, f.name || 'medicine', q); ['id', 'patient', 'name'].forEach(function (h, i) { s += db.head(G, i, h, q); }); ROWS.forEach(function (r, j) { [0, 1].forEach(function (i) { s += db.cell(G, j, i, r[i], q); }); if (!f.free) s += db.cell(G, j, 2, f.bad ? 'Vitamin D' : r[2], q, f.bad ? 'bad' : f.kind || 0); }); return s; };

  S[7] = function () {
    k.dir = V.DIR; var s = '', G = db.grid(96, 146, [96, 172, 172], 3, { hh: 44, rh: 44, z: 22 }), EX = 580, E = V.ide(EX, 146, 604, 320, 'practice.sql', o(3, 0)), T = {}, CX = 316;
    s += V.cx(640, 200, 'Why eleven hours?', o(1, '@why', 2), 54, V.BLUE, 700) + V.who('Emma', 440, 520, 2.5, 'Emma', o(1, '@emma', 2, ['1@emma'])) + V.sheet(620, 330, 330, 180, k.known('source', 785, 398, 70) + '<text class="mono own" x="785" y="478" text-anchor="middle" style="font-size:27px;font-weight:650;fill:#1F2A44">practice.sql</text>', o(1, '@file', 2, ['1@file']));
    s += V.med(G, o(2, '@table', 0));
    s += db.cyl(720, 180, 190, 220, 'Postgres', o(2, '@postgres', 3, ['2@postgres'])) + V.arr('M700,290 H566', [552, 290], o(2, '@keeps', 3), NAVY, { a: 180, w: 4, k: 1.3 }) + V.cx(630, 268, 'keeps', o(2, '@keeps', 3), 24) + db.ringR(G, 1, o(2, '@row', 3)) + V.pill(CX, 366, 'One medicine = one row', 0, o(2, '@row', 3), 24);
    s += E.s + E.l(0, 1, D.k('CREATE TABLE') + ' medicine (', o(3, '@command', 0, ['3@command'])) + E.l(1, 2, '    id, patient, name);', o(3, '@command', 0, ['3@command']));
    ROWS.forEach(function (r, i) { s += E.l(2 + i, 3 + i, D.n(r[0]) + '  ' + D.s(r[1] + '  ' + r[2]), o(3, L(3, '@rows', 0) + i * 260, 0, ['3@rows', '6@reads'])); });
    s += E.l(5, 6, '...', o(3, L(3, '@rows', 0) + 800)) + E.l(6, '', '<tspan fill="#8C93A0">CREATE INDEX medicine_patient ...</tspan>', o(3, L(3, '@rows', 0) + 1000));
    s += V.pill(EX + 302, 112, 'A dump: a file with commands and rows', 'look', o(4, '@dump', 0, ['4@dump']), 26);
    s += V.sheet(EX, 500, 604, 92, text(EX + 28, 555, 'It is a list of work, not a database', V.fz(29, 0, 700)), o(5, '@database', 6, ['5@list']));
    // the way back: each row again
    s += db.cyl(216, 396, 200, 236, 'New', o(6, '@postgres', 0)) + V.pill(660, 604, 'Each row, one after the other', 'bad', o(6, '@each'), 26);
    ROWS.forEach(function (r, i) { s += V.g('w7' + i, V.chipD(r[1] + ': ' + r[2], 0, 21)); T['w7' + i] = [[EX + 200, 146 + 78 + (2 + i) * 34, 0], [6, '@writes', { o: 1 }, 100, i * 560 - 900], [6, '@writes', { x: 316, y: 424, s: .8 }, 520], [6, '@writes', { y: 560, o: 0, s: .6 }, 200]]; });
    return { s: s, dy: 0, go: V.life(6, T) };
  };

  S[8] = function () {
    var s = '', G = db.grid(96, 146, [110, 200, 190], 3, { hh: 46, rh: 58, z: 24 }), MY = 146 + 46 + 174, IX = 834, IW = 350, YI = function (i) { return 234 + i * 58; }, T = {}, ix = function (n) { return '<g class="own"><rect x="0" y="-24" width="' + (IW - 24) + '" height="48" rx="9" fill="#EAF1E5" stroke="#8FAE80" stroke-width="1.600"/></g>' + text(20, 9, n, V.fz(26, 0, 650)); };
    s += V.med(G, o(0)) + db.more(G, MY, 150, o(0), 'and all the other rows');
    s += V.who(V.clara, 770, 330, 1.9, 'Clara', o(1, '@clara', 3)) + V.say(870, 206, 314, ['The medicines', 'of Otto Lind?'], 'l', o(1, '@asks', 3));
    s += V.g('r8', '<rect class="own" x="90" y="194" width="512" height="54" rx="10" fill="#4F8AEA" fill-opacity=".18" stroke="#4F8AEA" stroke-width="4"/>') + V.pill(1000, 420, 'Each row, one after the other', 'bad', o(2, '@each', 3), 24);
    T.r8 = [[0, 0, 0], [2, '@without', { o: 1 }, 150], [2, '@must', { y: 58 }, 260], [2, '@must', { y: 116 }, 260, 340], [2, '@must', { y: 174 }, 260, 680], [2, '@must', { y: 268 }, 1100, 1000], [3, 0, { o: 0 }, 100], [3, '@name', { y: 58 }, 60], [3, '@row', { o: 1 }, 240], [5, 0, { o: 0 }, 200]];
    // the sorted list
    s += V.sheet(IX, 146, IW, 236, k.known('w74index', IX + 34, 180, 38) + text(IX + 64, 189, 'Sorted by the name', V.fz(24, 0, 700)), o(3, '@second', 0, ['4@list']));
    [['Holm', 1, 0], ['Lind', 2, 1], ['Berg', 0, 2]].forEach(function (q, i) { s += V.p('<g id="i8' + i + '">' + ix(q[0]) + '</g>', o(3, '@second')); T['i8' + i] = [[IX + 12, YI(i)], [3, '@sorted', { y: YI(q[1]) }, 700], [6, 0, { y: YI(i) }, 400], [6, '@sort', { y: YI(q[1]) }, 800]]; });
    [[0, 2], [1, 0], [2, 1]].forEach(function (q) { var y0 = YI(q[0]), y1 = G.cy(q[1]); s += V.arr('M' + (IX + 4) + ',' + y0 + ' C' + (IX - 80) + ',' + y0 + ' ' + (G.X[3] + 110) + ',' + y1 + ' ' + (G.X[3] + 24) + ',' + y1, [G.X[3] + 10, y1], o(3, '@each', '6'), q[0] === 2 ? '#2F6FD8' : '#7F9A72', { a: 180, w: q[0] === 2 ? 4 : 2.8 }); });
    s += V.pill(IX + IW / 2, 418, 'An index', 'look', o(4, '@index', 0, ['4@index']), 30) + V.cx(IX + IW / 2, 470, 'as at the end of a book', o(4, '@book', 5), 24);
    s += V.p('<rect class="own" x="96" y="540" width="1088" height="96" rx="12" fill="#1E1F22"/><text class="mono own" x="122" y="572" style="font-size:20px;fill:#9AA5B8">practice.sql, the last line</text><text class="mono own" xml:space="preserve" x="122" y="612" style="font-size:25px;font-weight:600;fill:#E1E4EA"><tspan fill="#CF8E6D">CREATE INDEX</tspan> medicine_patient <tspan fill="#CF8E6D">ON</tspan> medicine (patient);</text>', o(5, '@dump')) + V.pill(1040, 588, 'Only a command', 'look', o(5, '@command'), 23);
    s += V.pill(IX + IW / 2, 484, 'Sort all the names again', 'bad', o(6, '@sort'), 26);
    return { s: s, dy: 0, go: V.life(6, T) };
  };

  S[9] = function () {
    var s = '', X0 = 380, F = 9.4, R = [['100,000 rows', 1.1, '1 second', 1, '@hundred', '@second'], ['1 million rows', 2.3, '2 seconds', 2, '@million', '@two'], ['10 million rows', 70.5, '70 seconds', 3, '@million', '@seventy']], T = {};
    s += V.tx(96, 128, 'The old way back, from a dump', o(0), 28, V.BLUE, 700) + V.tx(980, 128, 'A Mac with 12 cores', o(1, '@laptop'), 22, V.MUT, 550);
    R.forEach(function (r, i) { var y = 156 + i * 80, w = r[1] * F; s += V.tx(96, y + 38, r[0], o(r[3], r[4]), 28) + V.p('<clipPath id="k9' + i + '"><rect class="own" x="' + X0 + '" y="' + y + '" width="' + w + '" height="58"/></clipPath><g clip-path="url(#k9' + i + ')"><rect id="b9' + i + '" class="own" x="' + X0 + '" y="' + y + '" width="' + w + '" height="58" rx="' + Math.min(9, w / 4) + '" fill="' + k.twoTone(i === 2 ? '#B4553F' : '#4E74B8') + '"/></g>', o(r[3], r[5])) + (i < 2 ? V.tx(X0 + w + 18, y + 38, r[2], o(r[3], r[5]), 27, 0, 700) : V.p('<text class="own" x="' + (X0 + w - 22) + '" y="' + (y + 39) + '" text-anchor="end" style="font-size:29px;font-weight:700;fill:#fff">70 seconds</text>', o(3, L(3, '@seventy', 0) + 600))); T['b9' + i] = [[-w, 0], [r[3], r[5], { x: 0 }, i === 2 ? 1000 : 300]]; });
    s += V.tx(96, 434, 'Practice Desk', o(4, '@practice'), 28) + V.p('<g class="own"><path d="M' + X0 + ',396 H1130 L1184,425 L1130,454 H' + X0 + ' Z" fill="' + k.twoTone('#B4553F') + '"/></g><text class="own" x="' + (X0 + 28) + '" y="435" style="font-size:29px;font-weight:700;fill:#fff">Much larger: hours</text>', o(4, '@larger'));
    [['source', 'The file', '@file'], ['disk', 'A free disk', '@disk'], ['shell', 'The command', '@command']].forEach(function (q, i) { var x = 96 + i * 372; s += V.sheet(x, 520, 344, 104, k.known(q[0], x + 56, 572, 58) + text(x + 102, 582, q[1], V.fz(29, 0, 700)), o(5, q[2], 0, ['5' + q[2]])) + V.ask(x + 338, 526, o(5, q[2]), 21); });
    s += V.tx(96, 502, 'In the eleven hours, people also looked for:', o(5, '@people'), 25);
    return { s: s, dy: 0, go: V.life(5, T) };
  };

  // ---- the three places. The same places in steps 10 and 11
  var M = [96, 96, 1088, 170], K = [96, 306, 1088, 340], F = [[560, 382, 190, 246, 'medicine'], [770, 382, 190, 246, 'patient'], [980, 382, 190, 246, 'appointment']];
  V.CH = ['Ines Holm: Iron', 'Otto Lind: Ibuprofen', 'Mila Berg: Insulin'];
  var SP = [[0, 9], [0, 31], [0, 52], [1, 14], [1, 38], [1, 60], [2, 3], [2, 25], [2, 47], [2, 64]];
  S[10] = function () {
    var s = '', T = {}, f = function (q) { return F[q[0]]; };
    s += V.who('Emma', 300, 470, 3, 'Emma', o(1, 0, 2, ['1@emma'])) + V.sheet(560, 240, 560, 180, db.lockD ? k.known('postgres', 640, 330, 84) + text(706, 322, 'What does Postgres do', V.fz(32, 0, 700)) + text(706, 364, 'when it writes?', V.fz(32, 0, 700)) : '', o(1, '@postgres', 2));
    s += V.mem(M[0], M[1], M[2], M[3], o(2, '@memory', '6@power', ['2@memory'])) + V.mem(M[0], M[1], M[2], M[3], o(6, '@power', 0, ['6@power']), { off: 1 });
    s += V.disk(K[0], K[1], K[2], K[3], o(3, '@disk', 0, ['3@disk']));
    F.forEach(function (q, i) { s += V.table(118 + i * 357, q[1], 330, q[3], q[4], o(4, L(4, '@tables', 0) + i * 150)); });
    var FX = function (i) { return 118 + i * 357; };
    SP.forEach(function (q, i) { var g = V.GR(FX(q[0]), F[q[0]][1], 330, 246), n = (q[1] * 3 + i * 5) % (g.c * g.r), cx = g.x + n % g.c * 22 + 8, cy = g.y + Math.floor(n / g.c) * 20 + 7; s += V.cell(FX(q[0]), F[q[0]][1], 330, 246, n, '#2F6FD8', o(4, L(4, '@ten', 0) + i * 110, '5@memory')) + V.p('<rect class="own" x="' + (cx - 11) + '" y="' + (cy - 10) + '" width="22" height="20" rx="4" fill="none" stroke="#2F6FD8" stroke-width="2.600" stroke-dasharray="3 3"/>', o(5, '@memory', '6@gone')) + V.p('<rect class="own" x="' + (cx - 11) + '" y="' + (cy - 10) + '" width="22" height="20" rx="4" fill="#F6D5CB" stroke="#B4553F" stroke-width="2.600"/>', o(6, '@gone'));
      s += V.g('m10' + i, '<g class="own"><rect x="-38" y="-24" width="76" height="48" rx="10" fill="#2F6FD8" stroke="#fff" stroke-width="2"/><rect x="-19" y="-8" width="38" height="16" rx="8" fill="#fff"/><path d="M0,-8 v16" stroke="#2F6FD8" stroke-width="2.600"/></g>'); T['m10' + i] = [[cx, cy, 0, .25], [5, '@memory', { o: 1 }, 60, -200 + i * 30], [5, '@memory', { x: 170 + i * 104, y: 206, s: 1 }, 700], [6, '@power', { o: 0 }, 200]]; });
    s += V.pill(640, 604, 'Ten small places, far apart: slow', 'bad', o(5, '@slow', '5@memory'), 27);
    s += V.pill(640, 206, 'The ten new medicines are gone', 'bad', o(6, '@gone'), 30);
    return { s: s, dy: 0, go: V.life(6, T) };
  };

  S[11] = function () {
    var s = '', T = {}, BX = 126, BY = 382, BW = 410, YL = function (i) { return BY + 72 + i * 48; }, C = [9, 31, 52];
    s += V.mem(M[0], M[1], M[2], M[3], o(0)) + V.disk(K[0], K[1], K[2], K[3], o(0)) + F.map(function (q) { return V.table(q[0], q[1], q[2], q[3], q[4], o(0, 0, 0, q[4] === 'medicine' ? ['4@tables'] : [])); }).join('');
    s += V.hole(BX, BY, BW, 246, 'A second place', o(1, '@second', '2@notebook'), 28);
    s += V.book(BX, BY, BW, 246, '&#160;', o(2, '@notebook', 0, ['2@notebook', '5@notebook'])) + V.p('<text class="own" x="' + (BX + 38) + '" y="' + (BY + 29.5) + '" style="font-size:22px;font-weight:700;fill:#fff">The notebook</text>', o(2, '@notebook', '5@journal')) + V.p('<text class="own" x="' + (BX + 38) + '" y="' + (BY + 29.5) + '" style="font-size:22px;font-weight:700;fill:#fff">The journal, WAL</text>', o(5, '@journal'));
    // three medicines: into the memory, then a line at the end of the notebook, and only then the tick for the doctor
    var at = [[2, '@ines'], [2, '@otto'], [3, '@end']], MX = [290, 640, 990];
    V.CH.forEach(function (c, i) { s += V.g('c11' + i, V.chipD(c, 0, 22)); s += V.bl(BX, YL(i), BW, i + 1, c, o(at[i][0], L(at[i][0], at[i][1], 0) + 760)); s += V.g('l11' + i, V.chipD(c, 0, 22)); s += V.sign(MX[i] + V.cw(c, 22) / 2 + 26, 208, 0, o(at[i][0], L(at[i][0], at[i][1], 0) + 1050), 1.05);
      T['c11' + i] = [[MX[i], 70, 0], [at[i][0], at[i][1], { o: 1, y: 208 }, 320, -200]]; T['l11' + i] = [[MX[i], 208, 0], [at[i][0], at[i][1], { o: 1 }, 60, 160], [at[i][0], at[i][1], { x: BX + 200, y: YL(i) }, 520], [at[i][0], at[i][1], { o: 0 }, 120]];
      var g = V.GR(F[0][0], F[0][1], F[0][2], F[0][3]), n = C[i] % (g.c * g.r); s += V.cell(F[0][0], F[0][1], F[0][2], F[0][3], n, '#3F8F5F', o(4, L(4, '@later', 0) + 600 + i * 60)); s += V.g('f11' + i, '<g class="own"><rect x="-30" y="-19" width="60" height="38" rx="9" fill="#2F6FD8" stroke="#fff" stroke-width="2"/><rect x="-15" y="-6.500" width="30" height="13" rx="6.500" fill="#fff"/></g>'); T['f11' + i] = [[MX[i], 208, 0], [4, '@later', { o: 1 }, 60, i * 60], [4, '@later', { x: g.x + n % g.c * 22 + 8, y: g.y + Math.floor(n / g.c) * 20 + 7, s: .3 }, 560], [4, '@later', { o: 0 }, 60]]; });
    s += V.pill(880, 134, 'A tick = saved', 'ok', o(2, L(2, '@ines', 0) + 1100), 23) + V.who(V.clara, 1040, 164, .72, '', o(2, L(2, '@ines', 0) + 1100));
    s += V.pill(BX + 236, YL(3) + 1, 'Always at the end: quick', 'look', o(3, '@quick', '4'), 24);
    s += V.pill(BX + 210, YL(3), 'Write-ahead log', 'look', o(5, '@write', 6, ['5@write']), 27);
    s += V.p('<g class="own"><circle cx="' + (BX + BW - 34) + '" cy="' + (BY + 21) + '" r="0"/></g>', o(6, 0)) + V.pill(BX + 210, YL(3), '1. First the journal', 'look', o(6, '@first', 0, ['6@journal']), 27) + V.pill(865, 346, '2. Then the tables', 'look', o(6, '@then', 0, ['6@tables']), 27);
    return { s: s, dy: 0, go: V.life(6, T) };
  };

  // step 12 in two pictures: the terminal above, the container with the three places below
  S[12] = function () {
    k.dir = V.DIR; k.shell = 'zsh'; var s = '', T = {}, A = V.tt(96, 92, 1088, 306, o(0), { step: 29 }), Y = 416, P1 = { off: 5 }, q = function (n, w, off, now) { return o(n, w, off, now); };
    s += A.s + A.l(0, '$ docker compose up -d --build --wait', q(1, 0, 5, ['1@starts'])) + A.l(1, ' Container desk-live  ' + V.co('Healthy'), q(1, '@container', 5, ['1@container']));
    s += A.l(2, '$ docker exec desk-live psql -c "INSERT INTO medicine \\', q(2, 0, 5, ['2@saves'])) + A.l(3, "    (patient, name) VALUES ('Test Person', 'Magnesium');\"", q(2, 0, 5, ['2@saves'])) + A.l(4, 'INSERT 0 1', q(2, '@magnesium', 5));
    s += A.l(5, '$ ./look.sh Magnesium', q(3, 0, 5, ['3@script'])) + A.l(6, 'in the file of the table: ' + V.rd('0'), q(3, '@zero', 5, ['3@zero'])) + A.l(7, 'in the journal: ' + V.co('1'), q(4, '@one', 5, ['4@one']));
    s += A.l(0, '$ docker kill desk-live', q(5, 0, 7, ['5@kill'])) + A.l(1, 'desk-live', q(5, '@stops', 7)) + A.l(2, '$ docker start desk-live', q(6, 0, 7, ['6@starts'])) + A.l(3, 'desk-live', q(6, '@again', 7)) + A.l(4, '$ docker logs desk-live 2&gt;&amp;1 | grep "LOG:  redo"', q(6, '@log', 7, ['6@log'])) + A.l(5, '2026-12-28 15:54:03.756 UTC [19] LOG:  ' + V.co('redo starts') + ' at 0/1C11D10', q(6, '@redo', 7, ['6@redo'])) + A.l(6, '... LOG:  ' + V.co('redo done') + ' at 0/1C2C508 ...', q(6, '@redo+300', 7, ['6@redo']));
    s += A.l(0, '$ docker exec desk-live psql -c \\', q(7, 0, 0, ['7@asks'])) + A.l(1, "    \"SELECT id, name FROM medicine WHERE name = 'Magnesium';\"", q(7, 0, 0, ['7@asks'])) + A.l(2, '  id  |   name', q(7, '@medicine')) + A.l(3, ' 1001 | ' + V.co('Magnesium'), q(7, '@medicine', 0, ['7@there'])) + A.l(4, '$ docker exec desk-live psql -c \\', q(8, 0, 0, ['8@deletes'])) + A.l(5, "    \"DELETE FROM medicine WHERE name = 'Magnesium';\"", q(8, 0, 0, ['8@deletes'])) + A.l(6, 'DELETE 1', q(8, '@row'));
    var B = [96, Y, 1088, 230], X = [120, 480, 840], W = 320, H = 160, y = Y + 56;
    s += V.boxC(B[0], B[1], B[2], B[3], 'desk-live', o(1, '@container', '5@kill')) + V.boxC(B[0], B[1], B[2], B[3], 'desk-live, stopped', o(5, '@kill', '6@starts'), 1) + V.boxC(B[0], B[1], B[2], B[3], 'desk-live', o(6, '@starts'));
    s += V.mem(X[0], y, W, H - 10, o(1, '@container', '5@kill'), { sub: 0 }) + V.mem(X[0], y, W, H - 10, o(5, '@kill', '6@starts'), { sub: 0, off: 1 }) + V.mem(X[0], y, W, H - 10, o(6, '@starts'), { sub: 0 }) + V.book(X[1], y, W, H, 'Journal, on the disk', o(1, '@container', 0, ['4@journal'])) + V.table(X[2], y, W, H, 'Table medicine, on the disk', o(1, '@container', 0, ['3@table']));
    s += V.p('<g class="own"><rect x="' + (X[2] + 70) + '" y="' + (y + 70) + '" width="180" height="50" rx="12" fill="#fff" stroke="#46638F" stroke-width="1.800"/></g>' + text(X[2] + 160, y + 104, '1,000 rows', V.mid(27, 0, 700)), o(1, '@thousand', '3@file')) + V.p('<g class="own"><rect x="' + (X[2] + 70) + '" y="' + (y + 70) + '" width="180" height="50" rx="12" fill="#fff" stroke="#46638F" stroke-width="1.800"/></g>' + text(X[2] + 160, y + 104, '1,000 rows', V.mid(27, 0, 700)), o(8, '@thousand'));
    s += V.g('m12', V.chipD('Magnesium', 0, 24)) + V.g('j12', V.chipD('Magnesium', 0, 24)) + V.g('t12', V.chipD('Magnesium', 'ok', 24));
    T.m12 = [[X[0] + 160, Y - 6, 0], [2, '@saves', { o: 1, y: y + 100 }, 420], [5, '@gone', { o: 0 }, 260]]; T.j12 = [[X[0] + 160, y + 100, 0], [2, '@saves', { o: 1 }, 60, 460], [2, '@saves', { x: X[1] + 170, y: y + 82 }, 520]];
    T.t12 = [[X[1] + 170, y + 82, 0], [6, '@reads', { o: 1 }, 80], [6, '@does', { x: X[2] + 160, y: y + 96 }, 700], [8, '@deletes', { y: y + 200, o: 0 }, 700]];
    s += V.p('<g class="own"><rect x="' + (X[2] + 52) + '" y="' + (y + 66) + '" width="216" height="56" rx="12" fill="#FBEEEA" stroke="#B4553F" stroke-width="2.200" stroke-dasharray="8 7"/></g>' + text(X[2] + 160, y + 103, 'Not here: 0', V.mid(27, V.CLAY, 700)), o(3, '@zero', '6@does'));
    s += V.pill(X[1] + 170, y + 133, 'Only here: 1', 'ok', o(4, '@only', '6@reads'), 22) + V.cx(X[0] + 160, y + 106, 'Empty', o(5, '@gone', '6@starts'), 27, '#fff', 700);
    return { s: s, dy: 0, go: V.life(8, T) };
  };
})();
