/* Steps 16 to 21: the failover by hand, the name, the watcher, the shop with its old connection, with a new one, and a dead machine that says nothing. The output is from redo/brief/runs/d79/film-laptop.log.
   The line of time has the real counts: 23 saved and 76 lost with the old connection; 84 sent and 0 lost with a new one, and one order that waits for 3.0 seconds. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, V = k.V79, db = k.db, o = V.o, G4 = ['5004', 'Earl Grey'], GR = '#3F8F5F', RD = '#B4553F';
  // a small copy of a database: its frame and one word
  V.mini = function (x, y, w, name, word, q, f) { return V.box(x, y, w, 86, name, q, f) + V.cx(x + w / 2, y + 73, word, Object.assign({}, q, { now: [] }), 21, f && f.off ? V.MUT : 0, 650); };
  V.broken = function (x, y, q) { return V.p('<g class="own"><circle cx="' + x + '" cy="' + y + '" r="19" fill="#B4553F" stroke="#fff" stroke-width="3"/><path d="M' + (x - 7) + ',' + (y - 7) + ' l14,14 m0,-14 l-14,14" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>', q); };

  S[16] = function () {
    k.dir = V.DIR; k.shell = 'zsh'; var s = '', T = {}, B = V.two(356, 284), R4 = V.R3.concat([G4]), A = V.tt(96, 92, 1088, 252, o(0, 0, 6), { title: 'stand-in: two Postgres' });
    s += V.src('lap', o(0)) + A.s + A.typ('t16', 0, '$ docker kill teashop-db1', o(1, 0, '4@now', ['1@stops']), L(1, '@with', 0), 45) + A.l(1, 'teashop-db1', o(1, '@stops', '4@now'));
    s += V.full(B, 0, 'db1', o(0, 0, '1@stops'), { rows: R4, tag: 'takes orders' }) + V.full(B, 0, 'db1', o(1, '@stops'), { rows: R4, off: 1, tag: 'dead' });
    s += V.full(B, 1, 'db2', o(0, 0, '4@true'), { rows: R4, tag: 'standby', pale: 1 }) + V.full(B, 1, 'db2', o(4, '@true'), { rows: R4, tag: 'main copy' });
    s += V.arr('M582,500 H682', [698, 500], o(0, 0, '1@stops'), NAVY, { w: 4 }) + V.pill(640, 440, 'waits', 0, o(2, '@waits', '3@says'), 22);
    s += A.l(2, '$ docker exec teashop-db2 psql -c "SELECT pg_promote();"', o(3, 0, '4@now', ['3@command'])) + A.l(3, ' pg_promote', o(4, 0, '4@now')) + A.l(4, k.apart('------------'), o(4, 0, '4@now')) + A.l(5, ' ' + V.co('t'), o(4, 0, '4@now', ['4@t']));
    s += A.l(0, '$ docker exec teashop-db2 psql -c \\', o(4, '@kate', 6, ['4@sends'])) + A.l(1, "    \"INSERT INTO orders VALUES (5005, 'Assam');\"", o(4, '@kate', 6, ['4@sends'])) + A.l(2, V.co('INSERT 0 1'), o(5, 0, 6, ['5@time']));
    s += B.line(1, 4, '5005|Assam', o(5, '@saves'), 'ok') + B.row(1, 4, ['5005', 'Assam'], o(5, '@saves'), 'ok');
    s += V.sheet(96, 92, 1088, 240, '', o(6)) + V.cx(640, 180, 'Failover', o(6, '@failover', 0, []), 62, V.BLUE, 700) + V.cx(400, 250, 'The first one fails', o(6, '@fails'), 28, V.CLAY) + V.arr('M546,242 H694', [710, 242], o(6, '@second'), NAVY, { w: 5 }) + V.cx(890, 250, 'the second one takes over', o(6, '@second'), 28, V.OK) + V.cx(640, 306, 'On that Sunday, nobody was able to do this', o(7, '@nobody'), 25, V.MUT);
    s += V.arr('M582,500 H682', [698, 500], o(6, '@second'), GR, { w: 7, k: 1.4 });
    return k.typed({ s: s, dy: 0, go: V.life(7, T) }, 7);
  };

  S[17] = function () {
    k.dir = V.DIR; k.shell = 'zsh'; var s = '', T = {}, Y = 276, A = V.tt(96, 446, 1088, 190, o(3, 0, 5), { title: 'stand-in: two Postgres' }), PX = 640, PY = 268;
    s += V.src('lap', o(0, 0, 5)) + V.src('doc', o(5));
    s += V.prog(510, 96, 260, 86, 'browser', 'The shop', 'knows only a name', o(0, 0, 0, ['1@name', '4@shop'])) + V.arr('M640,188 V236', [640, 252], o(0), NAVY, { a: 90, w: 4 });
    s += V.mini(96, Y, 300, 'db1', '172.31.79.11', o(0, 0, 5), { off: 1 }) + V.mini(884, Y, 300, 'db2', '172.31.79.12', o(0, 0, 5)) + V.mini(96, Y, 300, 'First machine', 'dead', o(5), { off: 1, kind: 'server' }) + V.mini(884, Y, 300, 'Second machine', 'takes orders', o(5), { kind: 'server' });
    s += V.post(PX, PY, 'l', o(1, '@name', '2@address'), { H: 140 }) + V.post(PX, PY, 'l', o(2, '@address', '3@gives'), { sub: '172.31.79.11', H: 140 }) + V.post(PX, PY, 'r', o(3, '@gives', 5), { sub: '172.31.79.12', H: 140 });
    s += V.arr('M508,305 H418', [402, 305], o(2, '@db1', '3@gives'), '#8D97A8', { a: 180, w: 5, dash: '9 8' }) + V.arr('M772,305 H862', [878, 305], o(3, '@leads', 5), GR, { w: 5 });
    // the terminal: the change, and the question for the name
    s += V.book(300, 446, 680, 150, 'The address book', o(0, 0, 3, ['2@behind'])) + V.p(db.mono(352, 538, 'teashop-db', 27), o(1, '@name', 3)) + V.arr('M536,529 H606', [622, 529], o(2, '@address', 3), NAVY, { w: 4 }) + V.p(db.mono(646, 538, '172.31.79.11', 27, V.BLUE), o(2, '@address', 3)) + A.s + A.l(0, '$ docker network connect --alias teashop-db \\', o(3, 0, 5, ['3@gives'])) + A.l(1, '    --ip 172.31.79.12 teashop-door teashop-db2', o(3, 0, 5, ['3@gives'])) + A.l(2, '$ docker exec teashop-shop getent hosts teashop-db', o(3, '@leads', 5, ['3@address'])) + A.l(3, V.co('172.31.79.12') + '   teashop-db', o(3, '@leads+500', 5, ['3@address']));
    s += V.pill(940, 139, 'No line changed', 'ok', o(4, '@changed', 5), 26);
    // the same at AWS
    s += V.post(PX, PY, 'l', o(5, 0, '6@changes'), { name: 'teashop.aaa...', H: 140 }) + V.post(PX, PY, 'r', o(6, '@changes'), { name: 'teashop.aaa...', H: 140 }) + V.arr('M790,292 H862', [878, 292], o(6, '@changes'), GR, { w: 5 }) + V.arr('M490,292 H418', [402, 292], o(5, 0, '6@changes'), '#8D97A8', { a: 180, w: 5, dash: '9 8' });
    s += V.sheet(200, 446, 880, 176, k.known('dns', 278, 534, 92) + text(350, 500, 'DNS', V.fz(38, V.BLUE, 700)) + text(440, 499, 'the address book of the internet', V.fz(27, 0, 600)), o(6, 0, 0, ['6@dns'])) + V.p(db.mono(350, 558, 'teashop.aaa...', 25), o(6)) + V.arr('M580,549 H626', [642, 549], o(6), NAVY, { w: 4 }) + V.tx(664, 559, 'the first machine', o(6, 0, '6@changes'), 26, V.MUT) + V.tx(664, 559, 'the second machine', o(6, '@changes'), 26, V.OK, 700) + V.pill(640, 534, 'The long address stays the same', 'look', o(5, '@address', 6), 30);
    return { s: s, dy: 0, go: V.life(6, T) };
  };

  // step 18: the clock of the log: 10:38:03 is second 0
  S[18] = function () {
    k.dir = V.DIR; k.shell = 'zsh'; var s = '', T = {}, A = V.tt(96, 92, 560, 312, o(2, 0), { title: 'stand-in: two Postgres', step: 30 }), X = function (q) { return 130 + q * 78; }, Y = 548, DX = [676, 954], i;
    s += V.src('lap', o(1, 0, 7)) + V.src('doc', o(7));
    s += V.p(V.clockD(376, 250, 92, 11, 0) + text(376, 396, 'Sunday, 11:00', V.mid(28, 0, 700)) + text(376, 438, 'Nobody at the desk', V.mid(26, V.CLAY, 650)), o(1, 0, 2));
    s += A.s + A.l(0, '$ ./takeover.sh', o(2, 0, 0, ['2@takeover'])) + A.l(1, '10:38:03 I ask db1 each second', o(2, '@asks', 0, ['2@asks']));
    [['10:38:10', 1, '@one'], ['10:38:11', 2, '@waits'], ['10:38:13', 3, '@three']].forEach(function (q, j) { s += A.l(2 + j, q[0] + ' db1 gives ' + V.rd('no answer (' + q[1] + ')'), o(3, q[2], 0, ['3' + q[2]])); });
    s += A.l(5, '10:38:13 ' + V.co('db1 is off'), o(4, '@turns', 0, ['4@off'])) + A.l(6, '10:38:13 ' + V.co('db2 takes orders'), o(5, '@tells', 0, ['5@tells'])) + A.l(7, '10:38:13 ' + V.co('the name teashop-db leads to db2'), o(5, '@name', 0, ['5@name']));
    var m = function (j, name, w, q, f) { return V.mini(DX[j], 100, 230, name, w, q, f); };
    s += m(0, 'db1', 'takes orders', o(1, 0, 3)) + m(0, 'db1', 'looks dead', o(3, 0, '4@turns'), { off: 1 }) + m(0, 'db1', 'off', o(4, '@turns'), { off: 1 }) + m(1, 'db2', 'standby', o(1, 0, '5@tells'), { pale: 1 }) + m(1, 'db2', 'main copy', o(5, '@tells'));
    s += V.sheet(806, 300, 250, 92, k.known('w79eye', 850, 346, 56) + text(888, 354, 'The watcher', V.fz(25, 0, 700)), o(1, '@program', 0, ['1@program', '2@watcher']));
    s += V.arr('M830,296 V210', [830, 192], o(2, '@asks', '4@turns'), NAVY, { a: -90, w: 4 }) + V.pill(746, 246, 'are you there?', 0, o(2, '@are', 3), 20);
    s += V.p(V.switchD(745, 246, 1.15, 0), o(4, '@turns')) + V.p(V.switchD(1112, 246, 1.15, 1), o(5, '@tells')) + V.arr('M1032,296 V210', [1032, 192], o(5, '@tells'), GR, { a: -90, w: 4 });
    // the line of time: one question each second
    s += V.p('<path class="own" d="M' + X(0) + ',' + Y + ' H' + X(11.2) + '" stroke="#5B6B85" stroke-width="4" stroke-linecap="round"/>', o(2, 0, 7));
    for (i = 0; i < 7; i++) s += V.sign(X(i), Y, 0, o(2, L(2, '@each', 0) + i * 200, 7), 1);
    s += V.cx(X(3), Y + 48, 'an answer each second', o(2, '@each', 7), 23, V.OK);
    [[7, '@one'], [8, '@waits'], [10, '@three']].forEach(function (q, j) { s += V.p('<g class="own"><circle cx="' + X(q[0]) + '" cy="' + Y + '" r="17" fill="#FBEEEA" stroke="#B4553F" stroke-width="3" stroke-dasharray="6 5"/><text x="' + X(q[0]) + '" y="' + (Y + 8) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#8E3A26">' + (j + 1) + '</text></g>', o(3, q[1], 7)); });
    s += V.cx(X(8.4), Y + 48, 'no answer, three times', o(3, '@three', 7), 23, V.CLAY);
    s += [['1. db1 off', 'look', 4, '@turns', 450], ['2. db2 on', 'ok', 5, '@tells', 498], ['3. the name', 'ok', 5, '@name', 598]].map(function (q, j) { return V.pill(1100, [484, 536, 588][j], q[0], q[1], o(q[2], q[3], 7, j < 2 ? ['6@' + (j ? 'on' : 'first')] : []), 23); }).join('');
    s += V.pill(X(4), 456, 'First off, then on: no split brain', 'ok', o(6, '@order', 7), 27);
    s += V.sheet(96, 430, 1088, 200, k.known('cloud', 180, 530, 96) + k.known('w79eye', 292, 530, 84) + text(370, 516, 'AWS watches, day and night', V.fz(34, 0, 700)), o(7, '@aws')) + V.tx(370, 566, 'It does not tell how.', o(7, '@tell'), 28, V.MUT);
    return { s: s, dy: 0, go: V.life(7, T) };
  };

  // the middle row of steps 19 and 20: the shop, its connection, the two copies, the sign
  var MY = 340, row = function (now) { return V.prog(96, MY, 230, 86, 'browser', 'The shop', '', now); }, TT = { title: 'stand-in: the shop' }, TW = { title: 'stand-in: watcher' };
  var watch = function (id, n1, w1, n2, w2, off) { var A = V.tt(848, 92, 336, 232, o(0, 0, off), TW); return A.s + A.idle(0, o(0, 0, n1)) + A.l(0, '$ ./takeover.sh', o(n1, w1, off)) + A.l(1, '...', o(n2, w2, off)) + A.l(2, id + ' ' + V.co('db1 is off'), o(n2, w2, off)) + A.l(3, id + ' ' + V.co('db2 takes orders'), o(n2, w2, off)); };
  var post = function (d, q) { return V.post(815, MY + 14, d, q, { z: 20, H: 84, base: 0 }); };

  S[19] = function () {
    k.dir = V.DIR; k.shell = 'zsh'; var s = '', T = {}, A = V.tt(96, 92, 744, 232, o(0), TT), Y = 578;
    s += V.src('lap', o(0)) + A.s + A.l(0, '$ ./again.sh', o(0)) + A.l(1, 'db1 takes orders, db2 follows', o(0)) + A.l(2, '$ docker exec teashop-shop python shop.py 20 --keep', o(1, '@starts', 0, ['1@starts'])) + A.l(3, 'connected: teashop-db is 172.31.79.11', o(1, '@sends', 0, ['5@connection'])) + A.l(4, 'order 5027: ... server closed the connection unexpectedly', o(2, '@stops', 0, ['6@dead']));
    s += A.l(5, V.co('23 orders saved') + ', ' + V.rd('76 orders lost'), o(3, 0, 0, ['3@saved'])) + watch('10:38:13', 2, 0, 4, 0);
    s += row(o(0, 0, 0, ['5@start', '7@shop'])) + V.mini(440, MY, 220, 'db1', 'takes orders', o(0, 0, '2@stops')) + V.mini(440, MY, 220, 'db1', 'dead', o(2, '@stops'), { off: 1 }) + V.mini(964, MY, 220, 'db2', 'standby', o(0, 0, '4@db2'), { pale: 1 }) + V.mini(964, MY, 220, 'db2', 'main copy', o(4, '@db2'));
    s += V.p('<path class="own" d="M332,383 H434" stroke="#2F6FD8" stroke-width="7" stroke-linecap="round"/>', o(1, '@sends', '2@stops')) + V.p('<path class="own" d="M332,383 H396" stroke="#B4553F" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 12"/>', o(2, '@stops')) + V.broken(410, 383, o(2, '@stops')) + V.pill(383, 446, 'one connection', 'look', o(5, '@connection', 6), 21) + V.pill(383, 446, 'dead too', 'bad', o(6, '@agreement'), 21);
    s += post('l', o(0, 0, '4@db2')) + post('r', o(4, '@db2')) + V.pill(815, 446, 'leads to db2', 'ok', o(7, '@leads'), 21);
    // 20 seconds, one mark for each order
    s += V.axisS(Y, o(1)) + V.reveal('g19', V.sec(0), Y - 52, 1050, 42, V.marks(Y - 50, 38, 0, 23, .205, 'ok') + V.marks(Y - 50, 38, 23 * .205, 76, .2, 'bad'), o(1));
    T.g19 = [[-1050, 0], [1, '@sends', { x: -930 }, 500], [2, '@after', { x: -806 }, 900], [2, '@stops', { x: -560 }, 700], [3, 0, { x: 0 }, 900]];
    s += V.flag(4.72, 470, Y + 8, 'db1 stops', 'bad', o(2, '@stops'), 'l') + V.pill(451, 446, 'nobody notices', 0, o(4, '@ready', 5), 21) + V.flag(8, 470, Y + 8, 'db2 is ready, the name turns', 'ok', o(4, '@seconds')) + V.cx(230, 638, '23 saved', o(3, '@saved'), 22, V.OK, 700) + V.cx(770, 638, '76 lost', o(3, '@lost'), 22, V.CLAY, 700);
    return { s: s, dy: 0, go: V.life(7, T) };
  };

  S[20] = function () {
    k.dir = V.DIR; k.shell = 'zsh'; var s = '', T = {}, A = V.tt(96, 92, 744, 232, o(0), TT), Y = 578, W0 = 24 * .2;
    s += V.src('lap', o(0)) + A.s + A.l(0, '$ ./again.sh', o(0, 0, '3@starts')) + A.l(1, 'db1 takes orders, db2 follows', o(0, 0, '3@starts')) + watch('10:38:41', 3, 0, 4, 0);
    s += A.l(0, '$ docker exec teashop-shop python shop.py 20', o(3, '@starts', 0, ['3@starts'])) + A.l(1, 'connected: teashop-db is 172.31.79.11', o(3, '@time')) + A.l(2, 'order 5028: ... server closed the connection unexpectedly', o(3, '@stops')) + A.l(3, 'connected: teashop-db is ' + V.co('172.31.79.12'), o(4, 0, 0, ['4@sends'])) + A.l(4, '84 orders sent, ' + V.co('0 lost') + ', 84 new rows in the table', o(4, '@eighty', 0, ['4@none'])) + A.l(5, 'the longest wait of an order: ' + V.co('3.0 s', '#F0C75E'), o(5, 0, 0, ['5@waited']));
    s += row(o(0, 0, 0, ['1@shop'])) + V.mini(440, MY, 220, 'db1', 'takes orders', o(0, 0, '3@stops')) + V.mini(440, MY, 220, 'db1', 'dead', o(3, '@stops'), { off: 1 }) + V.mini(964, MY, 220, 'db2', 'standby', o(0, 0, 4), { pale: 1 }) + V.mini(964, MY, 220, 'db2', 'main copy', o(4)) + post('l', o(0, 0, 4)) + post('r', o(4));
    s += V.p('<path class="own" d="M332,383 H434" stroke="#2F6FD8" stroke-width="7" stroke-linecap="round"/>', o(3, '@starts', '3@stops')) + V.p('<path class="own" d="M332,383 H396" stroke="#B4553F" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 12"/>', o(3, '@stops', 4)) + V.broken(410, 383, o(3, '@stops', 4)) + V.p('<path class="own" d="M210,432 V452 H1074 V432" fill="none" stroke="#3F8F5F" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>', o(4));
    // the two lines of the program
    var c = function (x, n, a, b, q) { return V.sheet(x, 488, 520, 146, '<circle class="own" cx="' + (x + 58) + '" cy="561" r="32" fill="#2F6FD8"/><text class="own" x="' + (x + 58) + '" y="573" text-anchor="middle" style="font-size:34px;font-weight:700;fill:#fff">' + n + '</text>' + text(x + 112, 554, a, V.fz(30, 0, 700)) + text(x + 112, 592, b, V.fz(24, V.MUT, 600)), q); };
    s += c(96, 1, 'A new connection', 'after an error', o(1, '@open', 3, ['2@connection'])) + c(664, 2, 'The same order again', 'nothing is lost', o(1, '@same', 3)) + V.pill(640, 452, 'look up the name again: db2', 'look', o(2, '@look', 3), 23);
    s += V.axisS(Y, o(3, 0, 6)) + V.reveal('g20', V.sec(0), Y - 52, 1050, 42, V.marks(Y - 50, 38, 0, 24, .2, 'ok') + V.marks(Y - 50, 38, W0 + 3, 60, .203, 'ok') + '<rect class="own" x="' + (V.sec(W0) + 1) + '" y="' + (Y - 50) + '" width="' + (3 * 52 - 3) + '" height="38" rx="8" fill="#FBF4E2" stroke="#C39A3F" stroke-width="2.400"/>', o(3, 0, 6)) + V.cx(V.sec(W0 + 1.5), Y - 24, '3.0 s', o(5, 0, 6), 24, '#7A5B12', 700);
    T.g20 = [[-1050, 0], [3, '@starts', { x: -800 }, 1100], [3, '@stops', { x: -700 }, 500], [4, 0, { x: 0 }, 1300]];
    s += V.flag(W0, 478, Y + 8, 'db1 stops', 'bad', o(3, '@stops', 6), 'l') + V.flag(W0 + 3, 478, Y + 8, 'the shop goes on with db2', 'ok', o(4, '@none', 6)) + V.cx(790, 638, '84 saved, 0 lost', o(4, '@none', 6), 23, V.OK, 700) + V.pill(V.sec(W0 + 1.5), 496, 'one waits', 0, o(5, '@order', 6), 20);
    // whose work it is
    s += V.sheet(96, 466, 500, 168, k.known('browser', 262, 546, 60) + text(306, 538, 'Your program', V.fz(29, 0, 700)) + text(306, 576, 'its connection', V.fz(24, V.MUT, 600)), o(6)) + t.who('Kate', 164, 600, 1.15, o(6), {}, 0) + V.wall(684, 466, 500, 168, o(6), { name: 'The cloud' }) + V.p('<rect class="own" x="720" y="536" width="428" height="74" rx="12" fill="#fff" stroke="#C9CEE8" stroke-width="1.600"/>' + text(934, 582, 'two copies, one name', V.mid(27, 0, 700)), o(6));
    return { s: s, dy: 0, go: V.life(6, T) };
  };

  S[21] = function () {
    k.dir = V.DIR; k.shell = 'zsh'; var s = '', T = {}, A = V.tt(96, 92, 1088, 188, o(3), { title: 'stand-in: two Postgres' }), Y = 320;
    s += V.src('lap', o(1));
    // one says goodbye, one says nothing
    [96, 664].forEach(function (x, j) { var n = j + 1; s += (j ? V.hole(x, 120, 520, 470, 'And a machine with no power?', o(1, 0, 2), 28) : '') + V.sheet(x, 120, 520, 470, '', o(n, 0, 3)) + V.p(text(x + 260, 170, j ? 'A machine with no power' : 'In the test', V.mid(29, 0, 700)), o(n, 0, 3)) + V.box(x + 130, 200, 260, 100, 'db1', o(n, 0, 3), { off: 1 }) + V.prog(x + 130, 470, 260, 92, 'browser', 'The shop', '', o(n, 0, 3)); });
    s += V.arr('M356,306 V446', [356, 462], o(1, '@told', 3), RD, { a: 90, w: 5 }) + V.pill(356, 380, 'I am gone', 'bad', o(1, '@told', 3), 26);
    s += V.p('<path class="own" d="M924,312 V456" stroke="#A9B9D6" stroke-width="4" stroke-dasharray="3 13" stroke-linecap="round"/>', o(2, 0, 3)) + V.pill(924, 384, 'silence', 0, o(2, '@silence', 3), 28);
    // the cable is cut
    s += A.s + A.l(0, '$ ./try.sh silent --no-limit', o(3, 0, 6, ['3@cuts'])) + A.l(1, '...', o(3, '@after', 6)) + A.l(2, 'connected: teashop-db is 172.31.79.11', o(3, '@after', 6)) + A.l(3, 'the shop still ' + V.rd('waits after 40 seconds') + ', so I stop it', o(3, '@still', 6, ['3@waits']));
    s += V.prog(96, Y, 280, 100, 'browser', 'The shop', '', o(3)) + V.box(884, Y, 300, 100, 'db1', o(3, 0, '6@opens')) + V.cx(1034, Y + 82, 'has power', o(3, 0, '6@opens'), 22) + V.box(884, Y, 300, 100, 'db2', o(6, '@opens')) + V.cx(1034, Y + 82, 'main copy', o(6, '@opens'), 22) + V.p('<path class="own" d="M382,370 H878" stroke="#3F8F5F" stroke-width="7" stroke-linecap="round"/>', o(6, '@opens')) + V.pill(640, 420, 'a new connection', 'ok', o(6, '@opens'), 24) + V.p('<path class="own" d="M382,370 H604 M676,370 H878" stroke="#5B6B85" stroke-width="7" stroke-linecap="round"/><path class="own" d="M604,370 l14,-13 M604,370 l14,13 M676,370 l-14,-13 M676,370 l-14,13" stroke="#B4553F" stroke-width="5" stroke-linecap="round"/>', o(3, '@network', '6@opens')) + V.pill(640, 420, 'cable cut', 'bad', o(3, '@network', '6@opens'), 24);
    s += V.p(V.secD(236, 530, 62, 40), o(3, '@forty', 4)) + V.tx(320, 512, '40 seconds', o(3, '@forty', 4), 36, 0, 700) + V.tx(320, 556, 'and no error', o(3, '@waits', 4), 28, V.CLAY);
    // the limit: one scale, 100 units for a second
    var X0 = 460, bar = function (y, n, c, q) { return V.p('<rect class="own" x="' + X0 + '" y="' + y + '" width="' + n * 110 + '" height="46" rx="8" fill="' + k.twoTone(c) + '"/>', q); };
    s += V.cx(640, 492, 'How much silence is too much?', o(4, 0, 5), 34, 0, 700) + [['Too short', 'a slow answer counts as dead', '@short'], ['Too long', 'the customers wait', '@long']].map(function (q, j) { var x = 96 + j * 556; return V.sheet(x, 522, 532, 112, text(x + 266, 570, q[0], V.mid(30, V.CLAY, 700)) + text(x + 266, 608, q[1], V.mid(26, 0, 600)), o(4, q[2], 5)); }).join('');
    s += V.tx(120, 502, 'A good answer', o(5, '@good'), 27, 0, 700) + bar(470, .9, GR, o(5, '@less')) + V.tx(X0 + 118, 502, 'less than 1 s', o(5, '@less'), 26) + V.tx(120, 564, 'The limit', o(5, '@limit'), 27, 0, 700) + bar(532, 5, '#2F6FD8', o(5, '@limit')) + V.tx(X0 + 568, 564, '5 s', o(5, '@five'), 28, 0, 700);
    s += V.tx(120, 626, 'The longest wait', o(6, '@longest'), 27, 0, 700) + bar(594, 5.9, '#7A5FB4', o(6, '@longest')) + V.tx(X0 + 662, 626, '5.9 s', o(6, '@longest'), 27, 0, 700);
    s += A.l(0, '$ ./try.sh silent', o(6, 0, 0, ['6@gives'])) + A.l(1, '...', o(6, '@gives')) + A.l(2, '70 orders sent, ' + V.co('0 lost') + ', 70 new rows in the table', o(6, '@opens')) + A.l(3, 'the longest wait of an order: ' + V.co('5.9 s', '#F0C75E'), o(6, '@longest', 0, ['6@longest']));
    return { s: s, dy: 0, go: V.life(6, T) };
  };
})();
