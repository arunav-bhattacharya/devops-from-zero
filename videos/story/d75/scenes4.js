/* Steps 10 to 13: the four steps, a transaction, a lock, weak and strong locks. Output from redo/brief/runs/d75/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY, V = k.V75, db = k.db, o = V.o, VAL = ['2093', '4417', '8850'];

  S[10] = function () {
    var s = '', X = function (i) { return 96 + i * 279; }, Y = 196, W = [['add', '@add'], ['copy', '@copy'], ['change', '@change'], ['remove', '@remove']], sn = [2, 3, 4, 4], cap = ['A new, empty column', 'The old values come', 'The app reads the new one', 'The old column goes'], F = { hh: 44, rh: 46, z: 20 };
    s += V.p('<rect class="own" x="78" y="96" width="1126" height="398" rx="22" fill="#F1F6FE" stroke="#4F8AEA" stroke-width="3.600"/>', o(6, '@planned')) + V.pill(640, 96, 'A migration', 'look', o(6, '@migration'), 30);
    W.forEach(function (w, i) {
      var x = X(i), wt = i < 3 ? [86, 66, 110] : [90, 114], G = db.grid(i < 3 ? x - 5 : x + 24, Y, wt, 3, F), on = o(sn[i], w[1]);
      s += V.p('<rect class="own" x="' + x + '" y="126" width="252" height="52" rx="14" fill="#EEF1F6" stroke="#B4BECF" stroke-width="1.800" stroke-dasharray="8 7"/>' + text(x + 126, 161, String(i + 1), V.mid(26, '#5B6B85', 700)), o(1, L(1, '@four', 0) + i * 160, sn[i] + w[1]));
      s += V.p(db.hl(x, 126, 252, 52, 14) + '<rect class="own" x="' + x + '" y="126" width="252" height="52" rx="14" fill="' + k.twoTone('#2F6FD8') + '"/><text class="own" x="' + (x + 126) + '" y="161" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#fff">' + (i + 1) + ' &#160;' + w[0] + '</text>', Object.assign({}, on, { now: [sn[i] + w[1]] }));
      s += db.sheet(G, '', on) + db.head(G, 0, 'number', on) + db.vals(G, 0, ['1', '2', '3'], on);
      if (i < 3) s += db.head(G, 1, 'code', on) + db.vals(G, 1, VAL, on) + db.head(G, 2, 'key_code', on, 'new'); else s += db.head(G, 1, 'key_code', on, 'new') + db.vals(G, 1, VAL, on);
      if (i === 0) s += [0, 1, 2].map(function (r) { return db.cell(G, r, 2, '', o(2, '@empty'), 'empty'); }).join('');
      if (i === 1) s += [0, 1, 2].map(function (r) { return V.g('v10' + r, db.mono(0, 7, VAL[r], 20, '#17626A', 'middle', 700), o(3, 0)); }).join('');
      if (i === 2) s += db.vals(G, 2, VAL, on) + V.g('r10', '<rect class="own" x="' + (G.X[1] + 2) + '" y="' + (G.y + 2) + '" width="' + 58 + '" height="' + (G.H - 4) + '" rx="9" fill="none" stroke="#4F8AEA" stroke-width="4.500"/>', o(4, '@change', '4@new')) + db.ringC(G, 2, o(4, '@new'));
      s += V.cx(x + 126, 414, cap[i], on, 21, V.MUT, 600) + V.sign(x + 126, 456, 0, o(5, L(5, '@each', 0) + i * 200), 1.25);
    });
    s += k.duoI('schedule', 96, 526, 420, 'Wait after each step', 'An hour, or a week', o(5, '@wait', 7), {}, o(5, '@hour', 7)) + V.pill(890, 573, 'The app works after each step', 'ok', o(5, '@always', 7), 27);
    s += k.duoI('schedule', 96, 526, 460, 'And during a change?', 'Do the customers wait?', o(7, 0, 0, ['7@question']), {}, o(7, '@customers')) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return V.p('<g transform="translate(' + (640 + i * 76) + ' 573)">' + V.mini('wait', 1.15) + '</g>', o(7, L(7, '@customers', 0) + i * 110)); }).join('') + V.ask(1160, 573, o(7, '@wait'), 24);
    var g1 = db.grid(X(1) - 5, Y, [86, 66, 110], 3, F), T = {}; [0, 1, 2].forEach(function (r) { T['v10' + r] = [[g1.cx(1), g1.cy(r), 0], [3, '@copy', { o: 1 }, 60], [3, '@comes', { x: g1.cx(2) }, 600, r * 160]]; });
    return { s: s, dy: 0, go: V.life(7, T) };
  };

  S[11] = function () {
    var s = '', G = db.grid(96, 150, [120, 160], 3, { hh: 48, rh: 52, z: 25 }), PX = 396, PW = 788, U = ["UPDATE booking SET code = '8850' WHERE number = 2;", "UPDATE booking SET code = '4417' WHERE number = 3;"], C = V.con(PX, 338, PW, 312, o(6, '@rollback'), { step: 30, d: 62 }), ly = function (i) { return 158 + i * 42; };
    s += db.sheet(G, 'booking', o(0)) + db.head(G, 0, 'number', o(0)) + db.head(G, 1, 'code', o(0)) + db.vals(G, 0, ['1', '2', '3'], o(0)) + db.cell(G, 0, 1, '2093', o(0));
    s += db.cell(G, 1, 1, '4417', o(0, 0, '3@first')) + db.cell(G, 1, 1, '8850', o(3, '@first', '5@both'), 'bad') + db.cell(G, 1, 1, '8850', o(5, '@both', '6@takes'), 'ok') + db.cell(G, 1, 1, '4417', o(6, '@takes'), 'look');
    s += db.cell(G, 2, 1, '8850', o(0, 0, '3@same')) + db.cell(G, 2, 1, '8850', o(3, '@same', '5@both'), 'bad') + db.cell(G, 2, 1, '4417', o(5, '@both', '6@takes'), 'ok') + db.cell(G, 2, 1, '8850', o(6, '@takes'), 'look');
    // two bookings, two cars. The cars change their places
    s += V.tx(96, 446, 'Booking 2', o(1, '@bookings'), 23) + V.tx(96, 472, 'Frank', o(1, '@bookings'), 21, V.MUT, 550) + V.tx(96, 562, 'Booking 3', o(1, '@bookings'), 23);
    s += V.g('ca', V.carD('#5C86C9', 1.3) + db.mono(0, 32, '4417', 22, INK(), 'middle', 700), o(1, '@bookings')) + V.g('cb', V.carD('#C9A24F', 1.3) + db.mono(0, 32, '8850', 22, INK(), 'middle', 700), o(1, '@bookings'));
    s += t.who(V.frank, 700, 460, 3, o(1, 0, 2), {}, 0) + t.tag('Frank', 700, 500, o(1, 0, 2)) + t.who({ who: 'cu19' }, 940, 460, 3, o(1, '@three', 2), {}, 0) + t.tag('Booking 3', 940, 500, o(1, '@three', 2)) + V.pill(820, 128, 'They exchange their cars', 0, o(1, '@exchange', 2), 30) + V.p('<path class="own" d="M770,300 H868 M856,290 L870,300 L856,310 M870,340 H772 M784,330 L770,340 L784,350" fill="none" stroke="#1F3A78" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', o(1, '@exchange', 2));
    // the two commands, and what stands around them
    s += V.sheet(PX, 96, PW, 226, '', o(2, '@update')) + V.p('<rect class="own" x="' + (PX + 12) + '" y="126" width="' + (PW - 24) + '" height="186" rx="14" fill="#EFF4FD" stroke="#4F8AEA" stroke-width="3.400"/>', o(5, '@then')) + V.pill(PX + PW - 130, 126, 'A transaction', 'look', o(5, '@transaction'), 25);
    var ln = function (i, q, c, on, now) { return V.p('<rect class="hl" x="' + (PX + 22) + '" y="' + (ly(i) - 19) + '" width="' + (q.length * 12.6 + 20) + '" height="38" rx="8"/>' + db.mono(PX + 32, ly(i) + 7, q, 21, c, 0, 600), Object.assign(on, { now: now || [] })); };
    s += ln(1, U[0], '#1F2A44', o(2, '@update'), ['3@first']) + ln(2, U[1], '#1F2A44', o(2, '@value'), ['5@both']) + ln(0, 'BEGIN;', '#1F3F86', o(4, '@begin'), ['4@begin']) + ln(3, 'COMMIT;', '#1F3F86', o(4, '@commit', '6@rollback'), ['4@commit']) + ln(3, 'ROLLBACK;', '#8E3A26', o(6, '@rollback'), ['6@rollback']);
    s += V.cx(790, 412, 'Both codes must change', o(2, '@must', 3), 28) + V.p('<rect class="own" x="480" y="370" width="620" height="112" rx="16" fill="#FBEEEA" stroke="#B4553F" stroke-width="2.200"/>' + text(790, 416, 'After the first UPDATE: one code two times', V.mid(26, V.CLAY)) + text(790, 454, 'Frank gets the car of a stranger', V.mid(24, V.CLAY)), o(3, '@same', 4)) + V.pill(790, 424, 'They belong together', 0, o(4, '@together', 5), 30);
    s += V.p('<rect class="own" x="480" y="370" width="620" height="68" rx="16" fill="#EFF8F2" stroke="#3F8F5F" stroke-width="2.200"/>' + text(790, 413, 'COMMIT: both changes are saved', V.mid(26, V.OK)), o(5, '@both', '6@rollback')) + V.p('<rect class="own" x="480" y="456" width="620" height="68" rx="16" fill="#F4F7FC" stroke="#8DA3C4" stroke-width="2.200"/>' + text(790, 499, 'Something fails: none of them', V.mid(26)), o(5, '@none', '6@rollback'));
    s += C.s + C.q(0, 'BEGIN;', o(6, '@rollback')) + C.l(1, 'BEGIN', o(6, '@rollback')) + C.q(2, U[0], o(6, '@rollback')) + C.l(3, 'UPDATE 1', o(6, '@rollback')) + C.q(4, U[1], o(6, '@rollback')) + C.l(5, 'UPDATE 1', o(6, '@rollback')) + C.q(6, 'ROLLBACK;', o(6, '@takes', 0, ['6@takes'])) + C.l(7, 'ROLLBACK', o(6, '@takes+300', 0, ['6@back']));
    s += V.pill(PX + 534, 590, 'No BEGIN = a small transaction of its own', 'look', o(7, '@begin'), 23);
    return { s: s, dy: 0, go: V.life(7, { ca: [[300, 460], [1, '@exchange', { y: 576 }, 900], [6, '@takes', { y: 460 }, 700]], cb: [[300, 576], [1, '@exchange', { y: 460 }, 900], [6, '@takes', { y: 576 }, 700]] }) };
  };
  function INK() { return '#1F2A44'; }

  S[12] = function () {
    var s = '', G = db.grid(435, 146, [130, 140, 140], 3, { hh: 42, rh: 38, z: 22 }), G2 = db.grid(435, 146, [130, 140], 3, { hh: 42, rh: 38, z: 22 }), A = V.con(96, 372, 536, 276, o(0), { title: 'Window 1', step: 30, d: 62 }), B = V.con(648, 372, 536, 276, o(0), { title: 'Window 2', step: 30, d: 62 });
    s += db.sheet(G2, 'booking', o(0)) + db.sheet(G, '', o(1, '@adds', '7@rollback')) + db.head(G, 0, 'number', o(0)) + db.head(G, 1, 'code', o(0)) + V.nums(G, o(0)) + db.vals(G, 1, VAL, o(0)) + db.head(G, 2, 'test', o(1, '@column', '7@rollback'), 'wish') + [0, 1, 2].map(function (r) { return db.cell(G, r, 2, '', o(1, '@column', '7@rollback'), 'empty'); }).join('');
    s += A.s + B.s + A.idle(0, o(0, 0, '1@begins')) + B.idle(0, o(0, 0, '3@asks'));
    s += A.q(0, 'BEGIN;', o(1, '@begins', 0, ['1@begins'])) + A.l(1, 'BEGIN', o(1, '@begins+150')) + A.q(2, 'ALTER TABLE booking', o(1, '@adds', 0, ['1@adds'])) + A.m(3, 'ADD COLUMN test text;', o(1, '@adds+200', 0, ['1@column'])) + A.l(4, 'ALTER TABLE', o(1, '@column+500')) + A.idle(5, o(2, 0, '7@rollback')) + A.q(5, 'ROLLBACK;', o(7, '@rollback', 0, ['7@rollback'])) + A.l(6, 'ROLLBACK', o(7, '@rollback+400'));
    s += B.q(0, 'SELECT code FROM booking', o(3, '@asks', 0, ['3@asks'])) + B.m(1, 'WHERE number = 2;', o(3, '@asks+200', 0, ['3@question'])) + B.cur(2, o(3, '@no', '7@answer')) + [' code ', '------', ' 4417', '(1 row)'].map(function (q, i) { return B.l(2 + i, q, o(7, '@answer', 0, i === 2 ? ['7@answer'] : [])); }).join('');
    s += V.pill(226, 232, 'Made, but not saved', 0, o(2, '@saved', 4), 23) + V.clock('k12', 960, 190, 200, ['0 s', '1 s', '2 s', '3 s', '4 s', '5 s'], o(3, '@no')) + V.cx(1060, 296, 'no answer', o(3, '@no', '7@answer'), 24, V.CLAY) + V.cx(1060, 296, 'the answer is here', o(7, '@answer'), 24, V.OK);
    s += V.pill(255, 232, 'Half a change', 0, o(4, '@half', 5), 24);
    s += V.p('<path class="own" d="M435,262 V360" stroke="#24345F" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9"/>', o(5, '@transaction', '7@same')) + db.lock(435, 226, 2.5, o(5, '@mark', '7@same')) + db.lock(435, 226, 2.5, o(7, '@same', 0), 'ok', 1);
    s += V.tx(168, 218, 'Window 1 works here', o(5, '@works', 6), 23, 0, 650) + V.tx(168, 250, 'the others wait', o(5, '@wait', 6), 23, V.MUT, 550) + V.pill(280, 212, 'A lock', 'look', o(6, '@lock'), 32) + V.cx(256, 266, 'until the transaction ends', o(6, '@ends'), 22, V.MUT);
    return { s: s, dy: 0, go: V.each(7, function (n, mv) { var b = L(3, '@no', 0); if (n === 3) k.rollTo('k12', 6, mv, 0, [1, 2, 3].map(function (i) { return [b + i * 450, i]; })); else k.rollTo('k12', 6, false, n < 3 ? 0 : n === 4 ? 4 : 5); }) };
  };

  S[13] = function () {
    var s = '', Y = [100, 284, 468], H = 170, TX = 812;
    var band = function (i, on) { return V.sheet(96, Y[i], 1088, H, '', on) + V.p('<rect class="own" x="' + TX + '" y="' + (Y[i] + 14) + '" width="358" height="' + (H - 28) + '" rx="12" fill="#F4F7FC" stroke="#8DA3C4" stroke-width="1.800"/><rect class="own" x="' + (TX + 14) + '" y="' + (Y[i] + 26) + '" width="130" height="32" rx="9" fill="#46638F"/><text class="own" x="' + (TX + 79) + '" y="' + (Y[i] + 49) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">booking</text>', on); };
    var card = function (i, j, icon, a, b, on, o2) { return k.duoI(icon, 116 + j * 316, Y[i] + 38, 300, a, b, on, {}, o2 || on); };
    var arr = function (i, on, bad) { return t.ar('M738,' + (Y[i] + 85) + ' H790', [804, Y[i] + 85], on, bad ? '#C9963A' : '#3F8F5F'); };
    s += band(0, o(1, '@no')) + card(0, 0, 'find', 'A reader', 'SELECT', o(1, '@readers')) + card(0, 1, 'find', 'A reader', 'SELECT', o(1, '@readers')) + arr(0, o(1, '@hurt')) + V.pill(TX + 258, Y[0] + 42, 'both go in', 'ok', o(1, '@hurt'), 22);
    for (var i = 0; i < 5; i++) s += db.lock(TX + 52 + i * 64, Y[0] + 106, 1.5, o(2, i < 1 ? '@weak' : L(2, '@many', 0) + i * 200), 'weak');
    s += V.cx(TX + 180, Y[0] + 147, 'weak locks: many fit', o(2, '@fit', 3), 20, V.MUT) + V.cx(TX + 180, Y[0] + 147, 'nobody removes a column now', o(3, '@nobody'), 20, V.OK);
    s += band(1, o(4, 0)) + card(1, 0, 'find', 'A reader', 'SELECT', o(4, 0)) + card(1, 1, 'source', 'A writer', 'UPDATE', o(4, '@update'), 0) + arr(1, o(4, '@go')) + V.pill(TX + 258, Y[1] + 42, 'both go in', 'ok', o(4, '@go'), 22) + db.lock(TX + 52, Y[1] + 106, 1.5, o(4, '@go'), 'weak') + db.lock(TX + 116, Y[1] + 106, 1.5, o(4, '@go'), 'weak') + V.tx(TX + 156, Y[1] + 98, 'reader sees &#160;4417', o(4, '@old'), 21, V.OK) + V.tx(TX + 156, Y[1] + 132, 'new: 9052', o(4, '@see'), 21, V.MUT);
    s += band(2, o(5, 0)) + card(2, 1, 'settings', 'Grace', 'ALTER TABLE', o(5, '@alter')) + db.lock(TX + 70, Y[2] + 104, 2.4, o(5, '@strongest')) + V.tx(TX + 124, Y[2] + 100, 'the strongest lock', o(5, '@strongest'), 23) + V.tx(TX + 124, Y[2] + 134, 'no other lock fits', o(5, '@no', 7), 21, V.MUT);
    s += card(2, 0, 'find', 'A reader', 'must wait', o(6, 0), o(6, '@reader')) + V.sign(414, Y[2] + 40, 1, o(6, '@reader'), 1.1) + V.p(db.box(TX + 150, Y[2] + 24, 212, 36, 9, db.C.look).replace('width="212"', 'width="206"') + db.mono(TX + 253, Y[2] + 49, 'ACCESS EXCLUSIVE', 20, db.C.look[2], 'middle', 700), o(6, '@access'));
    s += V.pill(TX + 216, Y[2] + 132, 'For how long?', 'look', o(7, '@long'), 23);
    return { s: s, dy: 0 };
  };
})();
