/* Steps 11 to 15: the second copy follows, the wait for it, the standby, the second zone, the price. The output is from redo/brief/runs/d79/film-laptop.log and film-cloud.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, V = k.V79, db = k.db, o = V.o, P = V.plain, G4 = ['5004', 'Earl Grey'];

  S[11] = function () {
    k.dir = V.DIR; k.shell = 'zsh'; var s = '', T = {}, B = V.two(356, 284), A = V.tt(96, 92, 1088, 252, o(2), { title: 'stand-in: two Postgres' }), i;
    s += V.src('lap', o(2, '@laptop')) + V.wall(150, 150, 420, 380, o(1, 0, 2), { name: 'The cloud' }) + db.cyl(260, 240, 200, 230, 'teashop', o(1, 0, 2)) + V.sign(470, 240, 1, o(1, '@break', 2), 1.8) + V.hole(710, 150, 420, 380, 'A second copy', o(1, '@second', 2), 34);
    s += A.s + A.l(0, '$ docker compose up -d --build --wait', o(2, 0, 6, ['2@laptop'])) + A.l(1, '...', o(2, '@containers', 6)) + A.l(2, ' Container teashop-db1 ' + V.co('Healthy'), o(2, '@containers', 6)) + A.l(3, ' Container teashop-db2 ' + V.co('Healthy'), o(2, '@containers+300', 6));
    s += B.fr(0, 'db1', o(2, '@db1', '3@takes')) + B.fr(0, 'db1', o(3, '@takes'), { tag: 'takes orders' }) + B.fr(1, 'db2', o(2, '@db2'));
    s += B.tab(0, V.R3, o(3, 0)) + B.tab(1, [], o(3, 0)) + B.jour(0, o(4, '@journal', 0, ['4@journal'])) + B.jour(1, o(5, 0));
    V.R3.forEach(function (r, i) { var q = r[0] + '|' + r[1]; s += B.line(0, i, q, o(4, L(4, '@line', 0) + i * 260 - 500)) + B.line(1, i, q, o(5, L(5, '@sends', 0) + 700 + i * 300)) + B.row(1, i, r, o(5, L(5, '@change', 0) + i * 260)); s += V.g('m11' + i, V.chipD(P(r[1]), 0, 20)); T['m11' + i] = [[B.lx(0), B.ly(i), 0], [5, '@sends', { o: 1 }, 60, i * 300], [5, '@sends', { x: B.lx(1) }, 600], [5, '@sends', { o: 0 }, 60]]; });
    s += V.pill(B.lx(0), B.ly(3) + 4, 'at the end', 'look', o(4, '@end', 5), 21) + V.arr('M582,500 H682', [698, 500], o(5, '@sends'), NAVY, { w: 4 });
    s += A.l(0, '$ docker exec teashop-db1 psql -c \\', o(6, 0, 7, ['6@saves'])) + A.l(1, "    \"INSERT INTO orders VALUES (5004, 'Earl Grey');\"", o(6, 0, 7, ['6@saves'])) + A.l(2, 'INSERT 0 1', o(6, '@grey', 7));
    s += B.line(0, 3, G4.join('|'), o(6, '@five'), 'look') + B.row(0, 3, G4, o(6, L(6, '@five', 0) + 400), 'look') + V.g('m113', V.chipD('Earl Grey', 0, 20)) + B.line(1, 3, G4.join('|'), o(6, L(6, '@five', 0) + 1500), 'look') + B.row(1, 3, G4, o(6, L(6, '@five', 0) + 1800), 'look');
    T.m113 = [[B.lx(0), B.ly(3), 0], [6, '@five', { o: 1 }, 60, 700], [6, '@five', { x: B.lx(1) }, 650], [6, '@five', { o: 0 }, 60]];
    s += A.l(0, '$ docker exec teashop-db2 psql -c "SELECT * FROM orders;"', o(7, 0, 0, ['7@asks'])) + A.l(1, ' number |    tea', o(7, '@orders')) + V.R3.map(function (r, i) { return A.l(2 + i, '   ' + r[0] + ' | ' + r[1], o(7, '@orders')); }).join('') + A.l(5, '   ' + V.co('5004 | Earl Grey'), o(7, '@orders', 0, ['7@new'])) + db.ringR(B.G[1], 3, o(7, '@new'), 'ok');
    return { s: s, dy: 0, go: V.life(7, T) };
  };

  // step 12: three small orders, calm and large. First with no wait, then the same with the wait
  S[12] = function () {
    var s = '', T = {}, Y = 128, H = 330, X = [400, 844], W = 340, ly = function (i) { return Y + 134 + i * 62; }, on = [[2, '@one'], [2, '@two'], [2, '@three']], PY = function (i) { return Y + 6 + i * 112; };
    [0, 1].forEach(function (j) { s += V.box(X[j], Y, W, H, 'db' + (j + 1), j ? o(1) : o(1, 0, '4@dies')) + V.book(X[j] + 26, Y + 62, W - 46, 246, 'Journal', o(1)); }); s += V.src('lap', o(1));
    s += V.box(X[0], Y, W, H, 'db1', o(4, '@dies', 5), { off: 1 }) + V.box(X[0], Y, W, H, 'db1', o(5));
    s += V.book(X[0] + 26, Y + 62, W - 46, 246, 'Journal', o(4, '@dies', 5), { dim: 1 }) + V.book(X[0] + 26, Y + 62, W - 46, 246, 'Journal', o(5));
    s += V.arr('M746,290 H824', [840, 290], o(1, '@way'), NAVY, { w: 4 });
    // the customers
    [0, 1, 2].forEach(function (i) { var c = function (q, w, kind) { return V.sheet(96, PY(i), 230, 98, k.known('phone', 134, PY(i) + 49, 48) + text(170, PY(i) + 42, 'Order ' + (i + 1), V.fz(25, 0, 700)) + (w ? text(170, PY(i) + 76, w, V.fz(26, kind === 'bad' ? V.CLAY : V.OK, 700)) : ''), q, kind); }, last = i === 2;
      s += last ? c(o(1, '@three', '2@saved')) + c(o(2, '@saved', '4@lost'), 'saved') + c(o(4, '@lost', 5), 'saved?', 'bad') + c(o(5, 0, '5@db2+900')) + c(o(5, '@db2+900'), 'saved', 'ok') : c(o(1, '@three', '2@saved')) + c(o(2, '@saved', 5), 'saved');
      s += V.g('n12' + i, V.chipD('' + (i + 1), 0, 28)) + V.bl(X[0] + 26, ly(i), W - 46, 0, 'order ' + (i + 1), o(on[i][0], L(2, on[i][1], 0) + 460, last ? '4@dies' : 5), 0, 28); T['n12' + i] = [[300, PY(i) + 49, 0], [2, on[i][1], { o: 1 }, 50, -60], [2, on[i][1], { x: X[0] + 160, y: ly(i) }, 420], [2, on[i][1], { o: 0 }, 60]];
      s += V.g('q12' + i, V.chipD('' + (i + 1), 0, 28)); if (!last) { s += V.bl(X[1] + 26, ly(i), W - 46, 0, 'order ' + (i + 1), o(3, L(3, '@one', 0) + 500 + i * 420, 5), 0, 28); T['q12' + i] = [[X[0] + 180, ly(i), 0], [3, '@one', { o: 1 }, 50, i * 420 - 100], [3, '@one', { x: X[1] + 160 }, 500], [3, '@one', { o: 0 }, 60]]; }
      else T.q122 = [[X[0] + 180, ly(2), 0], [3, '@three', { o: 1 }, 50], [3, '@three', { x: 794 }, 800], [4, '@dies', { y: ly(2) + 130, o: 0 }, 500]]; });
    s += V.bl(X[0] + 26, ly(2), W - 46, 0, 'order 3', o(4, '@dies', 5), 0, 28);
    s += V.pill(792, 540, 'Order 3: not in db2, lost', 'bad', o(4, '@lost', 5), 30);
    // with the wait: order 3 alone
    s += V.bl(X[0] + 26, ly(0), W - 46, 0, 'order 3', o(5, '@wait'), 0, 28) + V.g('w12', V.chipD('3', 0, 28)) + V.bl(X[1] + 26, ly(0), W - 46, 0, 'order 3', o(5, '@only'), 0, 28) + V.arr('M840,350 H764', [748, 350], o(5, '@db2'), '#3F8F5F', { a: 180, w: 4 }) + V.arr('M392,' + (PY(2) + 49) + ' H350', [334, PY(2) + 49], o(5, L(5, '@db2', 0) + 700), '#3F8F5F', { a: 180, w: 4 });
    T.w12 = [[X[0] + 180, ly(0), 0], [5, '@wait', { o: 1 }, 60, 200], [5, '@wait', { x: X[1] + 160 }, 700], [5, '@wait', { o: 0 }, 60]];
    s += V.pill(792, 496, 'I have it', 'ok', o(5, '@db2', 6), 27);
    s += V.pill(640, 540, 'Synchronous', 'look', o(6, 0, 7, ['6@synchronous']), 40) + V.cx(640, 606, 'It counts only when both copies have it', o(6, '@counts', 7), 28);
    s += V.p(V.clockD(560, 556, 52, 12, 10), o(7, '@price')) + V.tx(632, 546, 'Each order waits', o(7, '@waits'), 30, 0, 700) + V.tx(632, 586, 'for the way there and back', o(7, '@back'), 27);
    return { s: s, dy: 0, go: V.life(7, T) };
  };

  S[13] = function () {
    k.dir = V.DIR; k.shell = 'zsh'; var s = '', T = {}, B = V.two(300, 300), A = V.tt(96, 92, 1088, 176, o(1, 0, 6), { title: 'stand-in: two Postgres' }), R4 = V.R3.concat([G4]), q = o(1, 0, 6);
    s += V.src('lap', o(1, 0, 6)) + V.src('doc', o(6)) + A.s + A.idle(0, o(1, 0, '1@kate')) + A.l(0, '$ docker exec teashop-db2 psql -c \\', o(1, '@kate', 6, ['1@sends'])) + A.l(1, "    \"INSERT INTO orders VALUES (5005, 'Assam');\"", o(1, '@kate', 6, ['1@sends'])) + A.l(2, V.rd('ERROR:') + '  cannot execute INSERT in a read-only transaction', o(2, 0, 6, ['2@refuses']));
    s += V.full(B, 0, 'db1', q, { rows: R4, tag: 'takes orders' }) + V.full(B, 1, 'db2', o(1, 0, '5@standby'), { rows: R4 }) + V.full(B, 1, 'db2', o(5, '@standby', 6), { rows: R4, tag: 'standby' });
    s += V.arr('M582,450 H682', [698, 450], q, NAVY, { w: 4 });
    s += V.g('e13', V.chipD('5005 Assam', 0, 24)); T.e13 = [[640, 340, 0], [1, '@order', { o: 1 }, 60, -200], [1, '@order', { x: 930, y: 322 }, 600], [2, 0, { o: 1 }, 20], [2, '@refuses', { x: 640, y: 340, o: 0 }, 360]];
    s += V.pill(790, 624, 'read: yes', 'ok', o(2, '@read#2', 6), 24) + V.pill(980, 624, 'write: no', 'ok', o(2, '@write', 6), 24);
    s += V.pill(336, 624, 'Split brain: cannot happen', 'ok', o(3, '@split', 6), 25);
    s += V.pill(640, 396, 'follows', 0, o(4, '@follows', 6), 21);
    // the two copies at AWS: the standby has no opening
    s += V.wall(96, 130, 1088, 440, o(6), { name: 'A database with two copies at AWS' }) + [[250, 'Main copy'], [830, 'Standby']].map(function (c, i) { return db.cyl(c[0], 240, 210, 240, c[1], o(6, i ? '@standby' : 0)); }).join('') + V.p('<g class="own"><rect x="90" y="315" width="18" height="90" rx="5" fill="#fff" stroke="#3F8F5F" stroke-width="4"/></g>', o(6)) + V.arr('M116,360 H228', [244, 360], o(6), '#3F8F5F', { w: 5 }) + V.arr('M468,360 H806', [822, 360], o(6, '@standby'), NAVY, { w: 5 }) + V.pill(645, 312, 'each change', 0, o(6, '@standby'), 26) + V.pill(1112, 360, 'no answer', 0, o(6, '@answer'), 23);
    return { s: s, dy: 0, go: V.life(6, T) };
  };

  S[14] = function () {
    k.dir = 'cloud'; k.shell = 'zsh'; var s = '', T = {}, X = [96, 660], W = 524, Y = 92, H = 262, cy = function (x, n, q, dead) { return dead ? V.p('<g opacity=".38">' + db.cyl(x, Y + 66, 150, 170, n, { on: 1 }).replace(/<g class="part[^>]*>/, '<g>') + '</g>', q) : db.cyl(x, Y + 66, 150, 170, n, q); };
    s += V.src('moto', o(3, 0, 5)) + V.src('doc', o(5));
    s += V.zone(X[0], Y, W, H, 'Zone a', o(1, 0, '1@loss')) + V.zone(X[0], Y, W, H, 'Zone a', o(1, '@loss', 2), { dark: 1 }) + V.zone(X[0], Y, W, H, 'Zone a', o(2, 0, 0, ['2@power'])) + V.zone(X[1], Y, W, H, 'Zone b', o(2, '@second', 0));
    s += V.hole(X[1], Y, W, H, 'A different place?', o(1, '@where', 2), 30);
    s += cy(X[0] + 90, 'First', o(1, 0, '1@loss')) + cy(X[0] + 290, 'Standby', o(1, '@beside', '1@loss')) + cy(X[0] + 90, 'First', o(1, '@loss', 2), 1) + cy(X[0] + 290, 'Standby', o(1, '@loss', 2), 1) + V.sign(X[0] + 440, Y + 80, 1, o(1, '@both', 2), 1.6) + cy(X[0] + 90, 'First', o(2)) + cy(X[1] + 290, 'Standby', o(2, '@standby'));
    s += V.p('<g class="own">' + [0, 1, 2].map(function (i) { return '<g transform="translate(' + (190 + i * 330) + ' 440)"><rect width="240" height="150" rx="10" fill="#DCE5F1" stroke="#5B6B85" stroke-width="2.600"/>' + [0, 1].map(function (r) { return [0, 1, 2, 3].map(function (c) { return '<rect x="' + (20 + c * 52) + '" y="' + (22 + r * 60) + '" width="40" height="40" rx="4" fill="#fff" stroke="#8896AE" stroke-width="1.600"/>'; }).join(''); }).join('') + '</g>'; }).join('') + '</g>' + text(640, 632, 'A zone: one or more data centers, with their own power', V.mid(27, 0, 700)), o(2, '@zone', '3'));
    s += V.edit(96, 372, 480, 234, 25, 25, o(3), o(3, '@line'), ['3@line']) + V.cx(331, 636, 'AZ = availability zone', o(3, '@means'), 25);
    var A = V.tt(592, 372, 592, 234, o(4), { title: 'practice (moto)' }); s += A.s + A.l(0, '$ terraform plan', o(4, 0)) + A.l(1, '...', o(4, '@says')) + A.l(2, '  ' + k.tfPlan('~', ' multi_az = false -> true'), o(4, '@setting', 0, ['4@setting'])) + A.l(4, 'Plan: 0 to add, ' + V.co('1 to change', '#F0C75E') + ', 0 to destroy.', o(4, '@one', 0, ['4@one']));
    s += V.pill(884, 630, 'No second server, no copy by hand', 'ok', o(5, '@rents', 6), 23);
    s += V.arr('M344,212 H930', [946, 212], o(5, '@aws'), NAVY, { w: 5 }) + V.pill(630, 178, 'each new line', 0, o(5, '@aws'), 23) + V.arr('M944,272 H360', [344, 272], o(6, '@wait'), '#3F8F5F', { a: 180, w: 5 }) + V.pill(630, 306, 'I have it', 'ok', o(6, '@wait'), 23) + V.pill(884, 630, 'The first one waits for this answer', 'look', o(6, '@waits'), 23);
    return { s: s, dy: 0, go: V.life(6, T) };
  };

  S[15] = function () {
    var s = '', C = [430, 560, 690], Y = function (i) { return 218 + i * 70; }, num = function (x, i, v, q, c) { return V.p(text(x, Y(i), v, { a: 'end', s: V.fz(27, c || 0, 700).s }), q); };
    s += V.sheet(96, 96, 640, 410, text(124, 142, 'The bill of one month', V.fz(27, V.BLUE, 700)) + '<path class="own" d="M124,' + (Y(2) + 26) + ' H708" stroke="#8DA3C4" stroke-width="2.400"/>', o(1)) + V.p(text(540, 178, 'one zone', { a: 'end', s: V.fz(22, V.MUT, 650).s }), o(2)) + V.p(text(708, 178, 'two zones', { a: 'end', s: V.fz(22, V.MUT, 650).s }), o(4, '@two'));
    [['One hour, small', '$0.037', '$0.074', o(2, '@hour'), o(2, '@costs')], ['720 hours', '$26.64', '$53.28', o(3, '@seven'), o(3, '@twenty')], ['20 GB disk', '$2.74', '$5.48', o(4, '@disk'), o(4, '@disk')], ['In a month', '$29.38', '$58.76', o(4, '@costs'), o(4, '@costs')]].forEach(function (r, i) { var y = i; s += V.tx(124, Y(y) + (i === 3 ? 12 : 0), r[0], r[3], 27, 0, i === 3 ? 700 : 600) + V.p(text(540, Y(y) + (i === 3 ? 12 : 0), r[1], { a: 'end', s: V.fz(i === 3 ? 34 : 27, 0, 700).s }), r[4]) + V.p(text(708, Y(y) + (i === 3 ? 12 : 0), r[2], { a: 'end', s: V.fz(i === 3 ? 34 : 27, i === 3 ? V.BLUE : 0, 700).s }), o(4, '@double')); });
    s += V.cx(416, 546, 'Frankfurt, price file of AWS, December 2026', o(2, '@frankfurt'), 21, V.MUT, 550);
    s += db.cyl(870, 190, 180, 210, 'Standby', o(1, 0, 6, ['1@standby'])) + V.cx(960, 450, 'It only waits', o(1, '@waits', 5), 29) + V.pill(960, 510, 'What does it cost?', 0, o(1, '@much', 5), 27);
    s += V.p('<path class="own" d="M508,496 v14 q0,12 12,12 H616" fill="none" stroke="none"/>', o(5)) + V.pill(960, 470, 'The second copy: $29.38 more', 'look', o(5, '@second', 6), 26) + V.cx(960, 540, 'Is it worth this?', o(5, '@worth', 6), 30);
    s += V.sheet(772, 96, 412, 236, text(800, 142, 'Example: the Teashop sells', V.fz(24, V.MUT, 650)), o(6)) + V.tx(800, 196, '$200 in an hour', o(6, '@dollars'), 31, 0, 700) + V.tx(800, 246, '5 hours x $200', o(6, '@five'), 28) + V.tx(800, 302, '= $1,000 not sold', o(6, '@thousand'), 33, V.CLAY, 700);
    var i, g = ''; for (i = 0; i < 34; i++) { var x = 782 + i % 9 * 44, y = 356 + Math.floor(i / 9) * 48; g += '<g class="own"><rect x="' + x + '" y="' + y + '" width="36" height="40" rx="5" fill="#fff" stroke="#3F8F5F" stroke-width="2"/><path d="M' + x + ',' + (y + 12) + ' v-7 a5,5 0 0 1 5,-5 h26 a5,5 0 0 1 5,5 v7 z" fill="#3F8F5F"/><path d="M' + (x + 9) + ',' + (y + 22) + ' h18 M' + (x + 9) + ',' + (y + 30) + ' h12" stroke="#A9CDB8" stroke-width="3" stroke-linecap="round"/></g>'; }
    s += V.p(g, o(7, '@pays')) + V.cx(978, 590, '$1,000 : $29.38 = 34 months', o(7, '@thirty'), 27, V.OK, 700);
    return { s: s, dy: 0, go: V.each(7, function () {}) };
  };
})();
