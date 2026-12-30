/* Steps 21 and 22: one big copy, and small batches. Output from redo/brief/runs/d75/update-1.log and film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, V = k.V75, db = k.db, o = V.o, VAL = ['2093', '4417', '8850', '9052'], RX = 452, RW = 732, WS = [94, 90, 132];
  var lx = 430;      // the small locks stand at the right edge of the table, one for each row
  var many = function (y, h, kind, open) { var s = '', i; for (i = 0; i * 30 < h - 20; i++) s += db.lockD(lx, y + 20 + i * 30, .95, { strong: '#24345F', ok: '#3F8F5F' }[kind], open); return s; };

  S[21] = function () {
    k.dir = 'wheelaway'; var s = '', G = db.grid(96, 142, WS, 4, { hh: 42, rh: 34, z: 21 }), y1 = 142 + 178, H = 648 - y1, C = V.con(RX, 96, RW, 166, o(0), { step: 30, d: 64 }), T = V.tt(RX, 482, RW, 166, 'Terminal 2', o(7, 0), { step: 30, d: 64 });
    s += db.sheet(G, 'booking', o(0)) + db.more(G, y1, H, o(0), '2 million rows') + V.tx(254, 126, 'only a test', o(0), 22, V.MUT) + V.heads(G) + V.nums(G, o(0), 4) + db.vals(G, 1, VAL, o(0)) + V.empt(G, [0, 1, 2], o(0, 0, '1@copy')) + db.cell(G, 3, 2, '7230', o(0, 0, '1@copy')) + VAL.map(function (v, r) { return db.cell(G, r, 2, v, o(1, L(1, '@copy', 0) + 150 + r * 260), 'new'); }).join('');
    s += C.s + C.idle(0, o(0, 0, '1@update')) + C.q(0, 'UPDATE booking SET key_code = code;', o(1, '@update', 0, ['1@update'])) + C.cur(1, o(1, '@all', 7)) + C.l(1, 'UPDATE 2000003', o(7, 0)) + C.l(2, 'Time: ' + V.rd('13480.974 ms (00:13.481)'), o(7, 0));
    s += V.pill(822, 330, 'Two million rows with one command', 0, o(1, '@million', 2), 27);
    // a reader goes in
    s += k.duoI('find', RX, 286, 350, 'A reader', 'gets the answer', o(2, '@readers'), {}, o(2, '@go')) + V.sign(RX + 336, 300, 0, o(2, '@go'), 1.1) + V.pill(1000, 333, 'No strong lock on the table', 'ok', o(2, '@strong', 6), 22);
    // the small locks
    [0, 1, 2, 3].forEach(function (r) { s += V.p(db.lockD(lx, G.cy(r) - 4, .95, '#24345F'), o(3, L(3, '@small', 0) + r * 260, '7@slowest')); s += V.p(db.lockD(lx, G.cy(r) - 4, .95, '#3F8F5F', 1), o(7, '@slowest')); });
    s += '<clipPath id="c21"><rect class="own" x="412" y="' + y1 + '" width="40" height="' + H + '"/></clipPath>' + V.p('<g clip-path="url(#c21)"><g clip-path="url(#d21)">' + many(y1, H, 'strong') + '</g></g><clipPath id="d21"><rect class="own" id="l21" x="412" y="' + (y1 - H) + '" width="40" height="' + H + '"/></clipPath>', o(3, 0, '7@slowest')) + V.p(many(y1, H, 'ok', 1), o(7, '@slowest'));
    s += V.pill(640, 430, 'one small lock for each row', 0, o(3, '@each', 4), 24) + V.sheet(RX, 402, RW, 66, text(RX + 362, 444, 'A lock stays until its transaction ends', V.mid(27)), o(4, '@lock', 6), 0);
    s += V.clock('k21', RX, 502, 230, ['0 s', '3 s', '6 s', '9 s', '13.5 s'], o(5, 0, 7), 37) + V.tx(RX + 258, 548, 'All rows are locked', o(5, '@locked', 7), 27);
    // a writer waits
    s += k.duoI('phone', RX + 374, 286, 350, 'Frank: a new car', 'writes a new code', o(6, '@different'), {}, o(6, '@write')) + V.p('<rect class="own" x="' + (RX + 374) + '" y="400" width="350" height="62" rx="13" fill="#FBEEEA" stroke="#B4553F" stroke-width="2.200"/>' + text(RX + 549, 440, 'waits at row 2', V.mid(26, V.CLAY)), o(6, '@waits')) + db.ringR(G, 1, o(6, '@waits', '7@slowest'), 'bad');
    var LN = function (i, c, n, sl, w) { return T.l(i, c + ' copy, version 2: ' + V.gd(n + ' of ' + n + ' good') + ', saved, slowest ' + V.rd(sl), o(7, w, 0, ['7@thirteen'])); };
    s += T.s + T.l(0, '$ python3 look.py 30 change', o(7, 0)) + LN(1, 'old', 71, '13.00 s', '@slowest') + LN(2, 'new', 75, '12.38 s', '@slowest+100');
    return { s: s, dy: 0, go: V.each(7, function (n, mv) { var P = [0, 0, 0, .3, .5, 1, 1, 1], b = L(3, '@each', 0); k.fly('l21', mv && n > 2 && n < 6, mv && n > 2 && n < 6 ? [[0, [0, H * P[n - 1]], 1, 'linear'], [n === 3 ? b : 300, [0, H * P[n - 1]], 1, 'linear'], [(n === 3 ? b : 300) + 1500, [0, H * P[n]], 1]] : [[0, [0, H * P[n]], 1]]);
      var a = n === 5 ? L(5, '@thirteen', 0) : 300; k.rollTo('k21', 5, mv && (n === 5 || n === 6), n < 6 ? 0 : 2, n === 5 ? [[a, 1], [a + 900, 2]] : n === 6 ? [[a + 700, 3], [L(6, '@waits', 0), 4]] : n > 6 ? [[0, 4]] : null); }) };
  };

  S[22] = function () {
    k.dir = 'wheelaway'; var s = '', G = db.grid(96, 142, WS, 4, { hh: 42, rh: 34, z: 21 }), y1 = 142 + 178, H = 648 - y1, T = V.tt(RX, 148, RW, 158, 'Terminal', o(0), { step: 30, d: 64 }), C = V.con(RX, 492, RW, 156, o(9, 0), { step: 30, d: 62 }), BH = 60;
    s += V.four(2, o(0), { row: 1, x: RX, y: 96 });
    s += db.sheet(G, 'booking', o(0)) + db.more(G, y1, H, o(0)) + V.heads(G) + V.nums(G, o(0), 4) + db.vals(G, 1, VAL, o(0)) + V.empt(G, [0, 1, 2], o(0, 0, '2@save')) + VAL.slice(0, 3).map(function (v, r) { return db.cell(G, r, 2, v, o(2, '@save'), 'new'); }).join('') + db.cell(G, 3, 2, '7230', o(0, 0, '2@save'), 'bad') + db.cell(G, 3, 2, '9052', o(2, '@save', 0, ['7@booking']), 'ok') + db.ringR(G, 3, o(7, '@repairs', 8), 'ok');
    // the frame of one batch with its locks: it goes down the table
    s += V.p('<g id="g22"><rect class="own" x="90" y="182" width="356" height="' + 142 + '" rx="12" fill="#4F8AEA" fill-opacity=".10" stroke="#2F6FD8" stroke-width="4"/>' + [0, 1, 2, 3].map(function (i) { return db.lockD(lx, 200 + i * 34, .95, '#24345F'); }).join('') + '</g>', o(1, '@groups', 9));
    s += T.s + T.idle(0, o(0, 0, '1@small')) + T.l(0, '$ docker compose exec new python batches.py', o(1, '@small', 0, ['1@program', '6@program'])) + T.l(1, '2000004 rows in 201 batches, 21 s', o(8, '@batches', 0, ['8@batches'])) + T.l(2, 'the slowest batch: 0.33 s', o(8, '@batches+150', 0));
    s += [['10,000 numbers', '@numbers'], ['Save', '@save'], ['A short rest', '@rest'], ['The next group', '@next']].map(function (q, i) { var x = RX + i * 184; return V.p('<rect class="own" x="' + x + '" y="330" width="172" height="58" rx="13" fill="#EEF3FB" stroke="#8DA3C4" stroke-width="1.800"/>' + text(x + 86, 367, q[0], V.mid(21)), o(2, q[1], 4)); }).join('');
    s += V.pill(560, 440, 'A batch', 'look', o(3, '@batch', 4), 30) + V.tx(650, 450, 'its own small transaction', o(3, '@own', 4), 26) + V.pill(822, 514, 'Its locks go away soon', 'ok', o(3, '@away', 4), 26);
    s += V.pill(822, 380, 'The big UPDATE is taken back', 0, o(1, '@back', 2), 27);
    // why ten thousand: three sizes of a group
    s += [['Larger', 'writers wait longer', 5, '@larger', 'bad', 322], ['10,000 numbers', 'about 0.1 s for each group', 4, '@tenth', 'ok', 394], ['Smaller', 'the full copy needs more time', 5, '@smaller', 0, 466]].map(function (q) { return V.sheet(RX, q[5], RW, 62, text(RX + 26, q[5] + 40, q[0], V.fz(25, 0, 700)) + text(RX + 300, q[5] + 40, q[1], V.fz(24, q[4] === 'ok' ? V.OK : q[4] ? V.CLAY : V.MUT)), o(q[2], q[3], 6), q[4] === 'ok' ? 'ok' : 0); }).join('');
    s += [['different', '9052', '7230', 'bad', '@different'], ['empty', '4417', '', 'empty', '@empty']].map(function (q, i) { var y = 330 + i * 74, on = o(6, q[4], 8); return V.p(db.box(RX, y, 470, 62, 13, ['#fff', '#8DA3C4']) + db.mono(RX + 70, y + 39, q[1], 25, '#1F2A44', 'middle') + db.box(RX + 140, y + 11, 96, 40, 9, db.C[q[3]], i) + db.mono(RX + 188, y + 39, q[2], 25, db.C.bad[2], 'middle') + text(RX + 268, y + 39, q[0], V.fz(24, i ? V.MUT : V.CLAY)), on) + V.tx(RX + 496, y + 40, 'copy the value', on, 24, db.C['new'][2]); }).join('');
    s += V.tx(RX + 16, 612, 'Writers go in between', o(3, '@soon', 8), 24, V.OK) + [0, 1, 2, 3, 4, 5].map(function (i) { return V.p('<g transform="translate(' + (RX + 330 + i * 74) + ' 600)">' + V.mini('ok', 1.2) + '</g>', o(3, L(3, '@soon', 0) + i * 160, 8)); }).join('');
    // the counter of the batches, and the writers between them
    s += V.sheet(RX, 326, 344, 142, text(RX + 26, 368, 'Batches', V.fz(24)), o(8, 0)) + k.roll('n22', RX + 318, 438, ['1', '50', '100', '150', '201'], 60, o(8, 0), { c: '#1F3F86' }) + V.sheet(RX + 364, 326, 360, 142, text(RX + 390, 368, 'The slowest write', V.fz(24)), o(8, '@slowest'), 'ok') + V.tx(RX + 390, 438, '0.30 s', o(8, '@less'), 50, V.OK, 700);
    s += C.s + C.q(0, 'SELECT count(*) FROM booking', o(9, '@many', 0, ['9@many'])) + C.m(1, 'WHERE key_code IS DISTINCT FROM code;', o(9, '@different', 0, ['9@different'])) + C.l(2, '     0', o(9, '@zero', 0, ['9@zero'])) + V.pill(960, 618, '0 rows are different', 'ok', o(9, '@zero'), 20);
    s += [0, 1, 2, 3].map(function (r) { return db.ringV(G, r, 2, o(9, '@goes'), 'ok'); }).join('');
    var y = function (i) { return i * 53; };
    return { s: s, dy: 0, go: V.life(9, { g22: [[0, 0], [2, '@next', { y: 142 }, 600, 200], [3, '@each', { y: 190 }, 500], [3, '@soon', { y: 240 }, 500], [6, '@copies', { y: 284 }, 500], [8, '@needs', { y: 324 }, 2200]] }, function (n, mv) { var b = L(8, '@needs', 0); k.rollTo('n22', 5, mv && n === 8, n < 9 ? 0 : 4, n === 8 ? [[b + 400, 1], [b + 800, 2], [b + 1200, 3], [b + 1700, 4]] : null); }) };
  };
})();
