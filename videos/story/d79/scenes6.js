/* Steps 22 to 27: the answer that got lost, the real cloud, the wrong command, the days, the way back, the protection. The output is from redo/brief/runs/d79/film-laptop.log and film-cloud.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, V = k.V79, db = k.db, o = V.o, GR = '#3F8F5F', RD = '#B4553F';
  var card = function (x, y, w, h, icon, a, b, q, kind) { return V.sheet(x, y, w, h, k.known(icon, x + 50, y + h / 2, 56) + text(x + 92, y + h / 2 + (b ? -4 : 9), a, V.fz(27, 0, 700)) + (b ? text(x + 92, y + h / 2 + 30, b, V.fz(23, V.MUT, 600)) : ''), q, kind); };

  S[22] = function () {
    k.dir = V.DIR; k.shell = 'zsh'; var s = '', T = {}, X = function (i) { return 96 + i * 278; }, W = 254, sm = function (x, y, n, q, off) { return V.box(x, y, 104, 74, n, q, { off: off }); }, box = function (x, y, n, off) { return '<g class="own"><rect x="' + x + '" y="' + y + '" width="100" height="70" rx="11" fill="' + (off ? '#CFD5DE' : '#EAF4F9') + '" stroke="' + (off ? '#8D97A8' : '#2C86B8') + '" stroke-width="3"/></g>' + text(x + 50, y + 44, n, V.mid(25, off ? V.MUT : 0, 700)); };
    var at = ['@order', '@both', '@dies', '@say'], cap = ['The order comes', 'Both write it', 'db1 dies', 'The answer is lost'];
    s += V.src('lap', o(1));
    cap.forEach(function (c, i) { var q = o(1, at[i]), x = X(i); s += V.sheet(x, 96, W, 220, '<circle class="own" cx="' + (x + 28) + '" cy="126" r="16" fill="#24345F"/><text class="own" x="' + (x + 28) + '" y="133.500" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(x + 52, 134, c, V.fz(22, i > 1 ? V.CLAY : 0, 700)) + box(x + 20, 214, 'db1', i > 1) + box(x + 134, 214, 'db2')
      + (i === 1 ? V.signD(x + 114, 212, 0, .95) + V.signD(x + 230, 212, 0, .95) : i > 1 ? V.signD(x + 230, 212, 0, .95) : ''), q); });
    s += V.g('o22', V.chipD('5028', 0, 22)); T.o22 = [[X(0) + 70, 160, 0], [1, '@order', { o: 1 }, 60, 200], [1, '@order', { y: 186 }, 400]];
    s += V.g('p22', '<g class="own"><rect x="-44" y="-19" width="88" height="38" rx="10" fill="#F6D5CB" stroke="#B4553F" stroke-width="2.200"/></g>' + text(0, 8, 'saved', V.mid(22, V.CLAY, 700))); T.p22 = [[X(3) + 70, 190, 0], [1, '@saved', { o: 1 }, 60, -300], [1, '@saved', { y: 176 }, 260]]; s += V.sign(X(3) + 134, 176, 1, o(1, '@saved'), .95);
    // the shop does not know
    s += V.prog(96, 420, 270, 110, 'browser', 'The shop', '', o(1, '@order', 6)) + V.pill(231, 390, 'saved?', 0, o(2, '@no', 5), 27) + V.arr('M372,475 H520', [536, 475], o(2, '@again', 6), NAVY, { w: 5 }) + V.pill(454, 436, 'again', 0, o(2, '@again', 5), 24);
    s += V.p('<rect class="own" x="560" y="360" width="624" height="250" rx="16" fill="#fff" fill-opacity=".7" stroke="#A9B9D6" stroke-width="2" stroke-dasharray="9 8"/>' + text(872, 494, 'One time, or two times?', V.mid(34, 0, 700)), o(3, 0, 4)) + V.pill(872, 556, 'It depends on the number', 'look', o(3, '@depends', 4), 26);
    // a new number for each try: two rows, two parcels
    var A = V.tab(560, 396, [], o(4, 0, 6), { n: 3, rh: 46, hh: 42, z: 26, wide: 1, ws: [120, 160] }), par = function (x, q) { return V.p(k.draw('ParcelBox', x, 540, 2.1, {}), q); };
    s += A.s + V.row(A.G, 0, ['5027', 'Earl Grey'], o(4, 0, 6)) + V.row(A.G, 1, ['5028', 'Assam'], o(4, '@two', 5), 'bad') + V.row(A.G, 2, ['5029', 'Assam'], o(4, '@two', 5), 'bad') + par(950, o(4, '@parcels', 5)) + par(1090, o(4, '@parcels', 5)) + V.pill(1020, 420, 'Two parcels', 'bad', o(4, '@parcels', 5), 26);
    // one number, chosen first
    s += V.pill(231, 390, '5028', 'look', o(5, '@chooses', 6), 27) + V.row(A.G, 1, ['5028', 'Assam'], o(5, '@table', 6), 'ok') + V.g('q22', V.chipD('5028', 0, 24)); T.q22 = [[300, 390, 0], [5, '@number', { o: 1 }, 60], [5, '@table', { x: 470, y: 520 }, 600], [6, 0, { o: 0 }, 100]];
    s += par(1020, o(5, '@comes', 6)) + V.pill(1020, 420, 'One parcel', 'ok', o(5, '@comes', 6), 26) + V.pill(700, 622, 'The second try finds the row', 'ok', o(5, '@time', 6), 23);
    var M = V.tt(96, 346, 1088, 192, o(6), { title: 'stand-in: two Postgres' }); s += M.s + M.l(0, '$ ./try.sh worst', o(6, 0, 0, ['6@tests'])) + M.l(1, '...', o(6, '@shop')) + M.l(2, V.co('order 5028 was there already'), o(6, '@order', 0, ['6@already'])) + M.l(3, '83 orders sent, ' + V.co('0 lost') + ', 83 new rows in the table', o(7, 0, 0, ['7@lost']));
    s += V.pill(400, 594, 'No order is lost', 'ok', o(7, '@lost'), 30) + V.pill(840, 594, 'No order two times', 'ok', o(7, '@two'), 30);
    return { s: s, dy: 0, go: V.life(7, T) };
  };

  S[23] = function () {
    var s = '', T = {}, X = function (q) { return 330 + q * 5.4; }, Y1 = 150, Y2 = 252, i, axis = '';
    for (i = 0; i <= 150; i += 30) axis += '<path class="own" d="M' + X(i) + ',' + (Y2 + 46) + ' v12" stroke="#5B6B85" stroke-width="3"/>' + text(X(i), Y2 + 84, i + ' s', V.mid(21, V.MUT, 600));
    s += V.src('doc', o(2)) + V.p('<path class="own" d="M' + X(0) + ',' + (Y2 + 50) + ' H' + X(157) + '" stroke="#5B6B85" stroke-width="4" stroke-linecap="round"/>' + axis, o(1));
    s += V.tx(96, Y1 + 2, 'The laptop', o(1), 26, 0, 700) + V.tx(96, Y1 + 30, 'stand-in', o(1), 22, V.MUT, 600) + V.p('<rect class="own" x="' + X(0) + '" y="' + (Y1 - 26) + '" width="' + 3 * 5.4 + '" height="52" rx="4" fill="#C39A3F"/>', o(1, '@seconds')) + V.tx(X(3) + 14, Y1 + 9, 'about 3 s', o(1, '@seconds'), 26, 0, 700);
    s += V.tx(96, Y2 + 2, 'AWS', o(1, '@aws'), 26, 0, 700) + V.tx(96, Y2 + 30, 'two zones', o(1, '@zones'), 22, V.MUT, 600) + V.p('<rect class="own" x="' + X(0) + '" y="' + (Y2 - 26) + '" width="' + 60 * 5.4 + '" height="52" rx="8" fill="' + k.twoTone('#5B55B0') + '"/><text class="own" x="' + X(30) + '" y="' + (Y2 + 9) + '" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#fff">60 s</text>', o(2, '@sixty')) + V.p('<rect class="own" x="' + X(60) + '" y="' + (Y2 - 26) + '" width="' + 60 * 5.4 + '" height="52" rx="8" fill="#C9CEE8" stroke="#5B55B0" stroke-width="2.400"/>' + text(X(90), Y2 + 9, 'to 120 s', V.mid(27, 0, 700)), o(2, '@twenty')) + V.p('<rect class="own" x="' + X(120) + '" y="' + (Y2 - 26) + '" width="' + 30 * 5.4 + '" height="52" rx="8" fill="#fff" stroke="#5B55B0" stroke-width="2.400" stroke-dasharray="9 8"/>' + text(X(135), Y2 + 9, 'longer?', V.mid(25, V.MUT, 650)), o(3, '@longer')) + V.cx(640, 460, 'A very large change that is not complete: longer', o(3, '@large', 4), 29, 0, 650);
    s += V.zone(330, 376, 300, 236, 'Zone a', o(1, '@zones', 3)) + V.zone(700, 376, 300, 236, 'Zone b', o(1, '@zones', 3)) + db.cyl(410, 436, 140, 160, 'First', o(1, '@zones', 3)) + db.cyl(780, 436, 140, 160, 'Standby', o(1, '@zones', 3)) + V.arr('M556,516 H758', [774, 516], o(1, '@zones', 3), NAVY, { w: 5 });
    // the shop on this line
    var Y3 = 402; s += V.tx(96, Y3 + 8, 'The shop', o(4), 26, 0, 700) + V.sign(X(5), Y3, 1, o(4, '@five', 0), 1.1) + V.tx(X(5) + 28, Y3 + 8, 'one try, no answer: 5 s', o(4, '@five', '4@tries'), 24, V.CLAY);
    for (i = 1; i < 11; i++) s += V.p('<circle class="own" cx="' + X(5 + i * 10) + '" cy="' + Y3 + '" r="9" fill="#fff" stroke="#2F6FD8" stroke-width="4"/>', o(4, L(4, '@tries', 0) + i * 130)); s += V.sign(X(116), Y3, 0, o(4, L(4, '@minutes', 0) + 300), 1.25) + V.tx(X(116) + 28, Y3 + 8, 'it works', o(4, L(4, '@minutes', 0) + 300), 24, V.OK);
    s += V.p('<rect class="own" x="96" y="456" width="760" height="112" rx="12" fill="#15171A"/><text class="mono own" xml:space="preserve" x="122" y="504" style="font-size:21px;fill:#E9EBEE">' + k.LINES['$ aws rds reboot-db-instance \\'] + '</text><text class="mono own" xml:space="preserve" x="122" y="540" style="font-size:21px;fill:#E9EBEE">' + k.LINES['    --db-instance-identifier teashop --force-failover'] + '</text>', o(5, '@force')) + V.pill(476, 606, 'Only for the real AWS, not run here', 0, o(5, '@command'), 23);
    s += V.who('Kate', 1020, 590, 1.6, '', o(6)) + V.pill(1020, 624, 'a quiet hour', 0, o(6, '@quiet', 7), 23) + V.pill(1020, 624, 'Kate tests it', 'ok', o(7, '@you'), 23);
    return { s: s, dy: 0, go: V.life(7, T) };
  };

  S[24] = function () {
    k.dir = V.DIR; k.shell = 'zsh'; var s = '', T = {}, B = V.two(332, 300), A = V.tt(96, 92, 1088, 228, o(0, 0, 6), { title: 'stand-in: two Postgres' }), e = function (j, q) { return V.tab(B.i[j].tx, B.i[j].ty, [], q, { n: 5 }).s; };
    s += V.src('lap', o(0)) + A.s + A.l(0, '$ ./again.sh', o(0, 0, 3)) + A.l(1, 'db1 takes orders, db2 follows', o(0, 0, 3)) + A.l(2, '$ docker exec teashop-db1 psql -c "DELETE FROM orders;"', o(1, '@types', 3, ['1@delete'])) + A.l(3, V.rd('DELETE 3'), o(2, '@deletes', 3, ['2@three']));
    [0, 1].forEach(function (j) { s += B.fr(j, 'db' + (j + 1), o(0), { tag: j ? 'standby' : 'takes orders' }) + e(j, o(0)) + B.jour(j, o(0, 0, 0, j ? [] : ['4@journal'])); V.R3.forEach(function (r, i) { s += B.row(j, i, r, o(0, 0, j ? '3@zero' : '2@deletes')) + B.line(j, i, r[0] + '|' + r[1], o(0)); }); });
    s += V.cx(B.rx(0), B.ry(1) + 8, 'empty', o(2, '@deletes'), 26, V.CLAY, 700) + V.cx(B.rx(1), B.ry(1) + 8, 'empty', o(3, '@zero'), 26, V.CLAY, 700);
    s += A.idle(0, o(3, 0, '3@counts')) + A.l(0, '$ docker exec teashop-db2 psql -c \\', o(3, '@counts', 6, ['3@counts'])) + A.l(1, '    "SELECT count(*) FROM orders;"', o(3, '@counts', 6, ['3@counts'])) + A.l(2, ' count', o(3, '@zero', 6)) + A.l(3, k.apart('-------'), o(3, '@zero', 6)) + A.l(4, '     ' + V.rd('0'), o(3, '@zero', 6, ['3@zero']));
    s += V.arr('M582,480 H682', [698, 480], o(0), NAVY, { w: 4 }) + B.line(0, 3, 'delete all', o(4, '@line'), 'bad') + B.line(1, 3, 'delete all', o(4, '@follows'), 'bad') + V.g('d24', V.chipD('delete all', 'bad', 20)); T.d24 = [[B.lx(0), B.ly(3), 0], [4, '@line', { o: 1 }, 60, 300], [4, '@follows', { x: B.lx(1) }, 640, -700], [4, '@follows', { o: 0 }, 60]];
    s += V.pill(640, 420, 'mistake?', 0, o(5, '@mistake', 6), 20);
    s += card(96, 130, 344, 130, 'node', 'Dead machine', 'the standby helps', o(6, '@dead'), 'ok') + V.sign(436, 134, 0, o(6, '@dead'), 1.3) + card(468, 130, 344, 130, 'shell', 'Wrong command', 'it does not help', o(6, '@wrong'), 'bad') + V.sign(808, 134, 1, o(6, '@wrong'), 1.3) + V.hole(840, 130, 344, 130, '?', o(6, '@wrong', '7@something'), 44) + card(840, 130, 344, 130, 'backup', 'A backup', 'keeps yesterday', o(7, '@something'), 'ok');
    return { s: s, dy: 0, go: V.life(7, T) };
  };

  S[25] = function () {
    k.dir = 'cloud'; k.shell = 'zsh'; var s = '', T = {}, X = function (i) { return 250 + i * 134; }, D7 = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], days = function (q, kind) { return D7.map(function (d, i) { return V.p('<rect class="own" x="' + X(i) + '" y="100" width="112" height="82" rx="10" fill="' + (kind === 'ok' ? '#DDF0E4' : '#F1F4F9') + '" stroke="' + (kind === 'ok' ? GR : '#8DA3C4') + '" stroke-width="2.200"/>' + k.known('backup', X(i) + 32, 141, 36) + text(X(i) + 58, 149, d, V.fz(22, 0, 700)), q); }).join('') + V.p('<rect class="own" x="' + X(0) + '" y="198" width="' + (X(6) + 112 - X(0)) + '" height="30" rx="8" fill="' + (kind === 'ok' ? '#9CCBB0' : '#A9BFE0') + '"/>', q); };
    s += V.src('doc', o(1, 0, 3)) + V.src('moto', o(3, 0, 5)) + V.src('doc', o(5, 0, 6)) + V.src('moto', o(6));
    s += V.tx(96, 150, 'A copy a day', o(1, '@copy'), 23, 0, 700) + V.tx(96, 221, 'The journal', o(1, '@journal'), 23, 0, 700) + days(o(1, '@copy', '4@no')) + D7.map(function (d, i) { return V.hole(X(i), 100, 112, 82, '', o(4, '@no', '6@writes')); }).join('') + V.pill(X(3) + 56, 214, 'No backup at all', 'bad', o(4, '@no', '6@writes'), 27) + days(o(6, '@writes'), 'ok');
    s += V.g('f25', '<g class="own"><path d="M0,-32 V32" stroke="#1F3A78" stroke-width="6" stroke-linecap="round"/><path d="M-13,46 L0,30 L13,46 Z" fill="#1F3A78"/></g>'); T.f25 = [[X(6) + 100, 213, 0], [2, '@go', { o: 1 }, 60], [2, '@moment', { x: X(1) + 60 }, 900, -500], [2, '@wrong', { x: X(4) + 30 }, 500], [3, 0, { o: 0 }, 100]];
    s += V.p(k.known('backup', 470, 420, 110) + k.known('w79journal', 810, 420, 110) + '<path class="own" d="M640,392 v56 M612,420 h56" stroke="#24345F" stroke-width="9" stroke-linecap="round"/>' + text(470, 520, 'a copy each day', V.mid(28, 0, 700)) + text(810, 520, 'the journal after it', V.mid(28, 0, 700)), o(1, '@journal', 2));
    s += V.sheet(300, 340, 680, 180, V.clockD(396, 430, 56, 14, 30) + text(486, 420, 'Each moment', V.fz(36, 0, 700)) + text(486, 464, 'also the second before a mistake', V.fz(25, V.MUT, 600)), o(2, '@each', 3));
    var A = V.tt(96, 262, 1088, 164, o(3, 0, 6), { title: 'practice (moto)' }); s += A.s + A.l(0, '$ aws rds describe-db-instances \\', o(3, 0, 6, ['3@asks'])) + A.l(1, "    --query 'DBInstances[0].BackupRetentionPeriod'", o(3, 0, 6, ['3@asks'])) + A.l(2, V.rd('0'), o(3, '@zero', 6, ['3@zero']));
    [['Terraform', '0 days', o(4, '@terraform', 6), 'bad'], ['Command of AWS', '1 day', o(5, '@command', 6), 0], ['Website', '7 days', o(5, '@website', 6), 0]].forEach(function (q, i) { s += V.sheet(96 + i * 372, 456, 344, 150, text(268 + i * 372, 508, q[0], V.mid(26, V.MUT, 700)) + text(268 + i * 372, 570, q[1], V.mid(44, i ? 0 : V.CLAY, 700)), q[2], q[3]); });
    s += V.edit(96, 270, 480, 220, 25, 26, o(6), o(6, '@writes'), ['6@writes', '6@line']) + V.sheet(620, 270, 564, 220, text(902, 334, '7 days', V.mid(54, V.OK, 700)), o(6, '@seven', 0)) + V.cx(902, 382, 'some mistakes show only days later', o(6, '@mistakes'), 25, 0, 600) + V.cx(902, 428, 'largest: 35 days', o(7, '@largest'), 25, 0, 600) + V.cx(902, 466, 'more days: more space, more money', o(7, '@space'), 25, V.CLAY, 600);
    var C = V.tt(96, 508, 1088, 136, o(8), { title: 'practice (moto)' }); s += C.s + C.l(0, '$ terraform plan', o(8, 0)) + C.l(1, '  ' + k.tfPlan('~', ' backup_retention_period = 0 -> 7'), o(8, '@says', 0, ['8@zero']));
    return { s: s, dy: 0, go: V.life(8, T) };
  };

  S[26] = function () {
    k.dir = 'cloud'; k.shell = 'zsh'; var s = '', T = {}, A = V.tt(96, 214, 1088, 246, o(2), { title: 'practice (moto)', step: 27, d: 62 }), YT = 134, DY = 492, DH = 152;
    s += V.src('moto', o(2, 0, 3)) + V.src('doc', o(3));
    // the line of time
    s += V.p('<path class="own" d="M110,' + YT + ' H1170" stroke="#5B6B85" stroke-width="5" stroke-linecap="round"/>', o(1)) + V.p('<path class="own" d="M700,' + (YT - 26) + ' V' + (YT + 14) + '" stroke="' + RD + '" stroke-width="5" stroke-linecap="round"/>' + text(716, YT + 40, '14:30:00', V.fz(25, V.CLAY, 700)) + text(716, YT - 16, 'all orders deleted', V.fz(24, V.CLAY, 650)), o(1, '@half')) + V.p('<path class="own" d="M640,' + (YT - 26) + ' V' + (YT + 14) + '" stroke="' + GR + '" stroke-width="5" stroke-linecap="round"/>' + text(624, YT + 40, '14:29:59', { a: 'end', s: V.fz(25, V.OK, 700).s }) + text(624, YT - 16, 'all orders are there', { a: 'end', s: V.fz(24, V.OK, 650).s }), o(1, '@second'));
    s += V.who('Kate', 640, 500, 2.4, 'Kate', o(1, '@kate', 2)) + V.p('<path class="own" d="M1010,' + YT + ' H1168" stroke="#C3CBD8" stroke-width="13" stroke-linecap="round"/>' + text(1090, YT + 42, 'not there yet', V.mid(22, V.MUT, 650)) + text(1090, YT - 18, 'five minutes', V.mid(22, V.MUT, 650)), o(6, '@last'));
    var C = ['$ aws rds restore-db-instance-to-point-in-time \\', '    --source-db-instance-identifier teashop \\', '    --target-db-instance-identifier teashop-back \\', '    --restore-time 2026-12-28T14:29:59Z \\', '    --query DBInstance.Endpoint.Address'], w = ['@asks', '@old', '@new', '@time', '@time'];
    s += A.s + C.map(function (c, i) { return A.l(i, c, o(2, i === 0 ? 0 : w[i], 0, i && i < 4 ? ['2' + w[i]] : ['2@restore'].slice(0, i ? 0 : 1))); }).join('') + A.l(5, V.co('"teashop-back.aaaaaaaaaa.eu-central-1.rds.amazonaws.com"'), o(3, '@new', 0, ['3@address']));
    // the two databases, and the shop
    var tb = function (x, rows, q) { return V.tab(x + 66, DY + 50, rows, q, { n: 3, rh: 24, hh: 26, z: 20 }).s; };
    s += V.box(400, DY, 344, DH, 'teashop', o(3, 0), { kind: 'cloud', tag: 'old' }) + tb(400, [], o(3, 0)) + V.cx(572, DY + 116, 'empty', o(3, 0), 24, V.CLAY, 700) + V.box(840, DY, 344, DH, 'teashop-back', o(3, '@new'), { kind: 'cloud', tag: 'new' }) + tb(840, V.R3, o(3, '@new'));
    s += V.pill(792, DY + 80, 'both', 'ok', o(4, '@both', 5), 21) + V.prog(96, DY + 40, 220, 84, 'browser', 'The shop', '', o(5)) + V.arr('M322,' + (DY + 82) + ' H378', [394, DY + 82], o(5, '@old', '5@change'), RD, { w: 5 }) + V.p('<path class="own" d="M206,' + (DY + 34) + ' V476 H1012 V480" fill="none" stroke="' + GR + '" stroke-width="5" stroke-linejoin="round"/><path class="own" d="M1003,478 h18 l-9,14 z" fill="' + GR + '"/>', o(5, '@change'));
    s += V.sheet(800, 262, 366, 84, text(822, 297, 'moto brings no rows back.', V.fz(22, 0, 700)) + text(822, 327, 'The three rows: a drawing', V.fz(22, V.MUT, 600)), o(7)) + V.sheet(800, 360, 366, 84, text(822, 395, 'How long does it take?', V.fz(22, 0, 700)) + text(822, 425, 'Your own test says it', V.fz(22, V.OK, 650)), o(7, '@long'));
    return { s: s, dy: 0, go: V.life(7, T) };
  };

  S[27] = function () {
    k.dir = 'cloud'; k.shell = 'zsh'; var s = '', T = {}, A = V.tt(96, 304, 1088, 236, o(3), { title: 'practice (moto)' });
    s += V.src('moto', o(2)) + db.cyl(830, 112, 170, 178, 'teashop', o(1)) + V.pill(400, 200, 'delete the database', 'bad', o(1, '@deletes', 2), 32) + V.arr('M590,200 H800', [816, 200], o(1, '@deletes', 2), RD, { w: 6 }) + V.cx(640, 420, 'One command: the database, and all its orders', o(1, '@database', 2), 30);
    s += V.edit(96, 92, 480, 200, 26, 27, o(2), o(2, '@deletion'), ['2@deletion']);
    s += V.p('<g class="own" transform="translate(772 200) scale(5.600)"><path d="M0,-13 L10.500,-9.500 V-1 Q10.500,8.500 0,13 Q-10.500,8.500 -10.500,-1 V-9.500 Z" fill="#DDF0E4" stroke="#3F8F5F" stroke-width="1.300"/></g>' + db.lockD(772, 200, 2.1, '#3F8F5F'), o(2, '@protection')) + V.arr('M600,200 H684', [700, 200], o(4, '@no'), RD, { w: 6 });
    s += A.s + A.typ('t27a', 0, '$ aws rds delete-db-instance \\', o(3, 0, 0, ['3@delete']), 60, 42) + A.typ('t27b', 1, '    --db-instance-identifier teashop --skip-final-snapshot', o(3, 28 * 42 + 40, 0, ['3@delete']), 60 + 28 * 42 + 40, 42);
    ['aws: [ERROR]: An error occurred (InvalidParameterCombination) when calling the', 'DeleteDBInstance operation: ' + V.rd('Cannot delete protected DB Instance') + ', please disable', 'deletion protection and try again.'].forEach(function (q, i) { s += A.l(2 + i, i ? q : k.apart(q), o(4, '@answer', 0, i === 1 ? ['4@cannot'] : [])); });
    [['1', 'Take the line out', 'a colleague reads it', '@take'], ['2', 'Then delete', 'with a new command', '@colleague']].forEach(function (q, i) { var x = 96 + i * 556; s += V.sheet(x, 556, 532, 86, '<circle class="own" cx="' + (x + 46) + '" cy="599" r="24" fill="#3F8F5F"/><text class="own" x="' + (x + 46) + '" y="609" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#fff">' + q[0] + '</text>' + text(x + 88, 608, q[1], V.fz(26, 0, 700)) + text(x + 510, 608, q[2], { a: 'end', s: V.fz(22, V.MUT, 600).s }), o(5, q[3])); });
    s += V.pill(1090, 200, 'still there', 'ok', o(6, '@wrong'), 24);
    return k.typed({ s: s, dy: 0, go: V.life(6, T) }, 6);
  };
})();
