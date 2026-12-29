/* Steps 18 to 20: add, write to both, and the danger of two columns. Output from redo/brief/runs/d75/film.log. The big picture, with what each version reads and writes. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, V = k.V75, db = k.db, o = V.o, VAL = ['2093', '4417', '8850'];
  var base = V.base = function (B, n, on2) { var G = B.G, s = db.app(B.O, 'Old copy', 'wheelaway', o(0)) + db.app(B.N, 'New copy', 'wheelaway', o(0)); return s; };
  var heads = V.heads = function (G, kind) { return db.head(G, 0, 'number', o(0)) + db.head(G, 1, 'code', o(0)) + db.head(G, 2, 'key_code', o(0), kind || 'new'); };
  V.empt = function (G, rows, on) { return rows.map(function (r) { return db.cell(G, r, 2, '', on, 'empty'); }).join(''); };

  S[18] = function () {
    k.dir = 'wheelaway'; var s = '', B = V.tall(), G = B.G, G2 = db.grid(G.x, G.y, [130, 160], 3, { rh: 33, hh: 40, z: 21 }), Y = 446, C = V.con(96, Y, 1088, 202, o(0, 0, 4)), T = V.tt(96, Y, 1088, 202, 'Terminal', o(4, 0)), fO = { dx: -18, dy: .28 }, fN = { dx: 18, dy: .28 }, AD = 'ALTER TABLE booking ADD COLUMN key_code text;';
    s += base(B) + V.copy(B.O, 1, o(0), ['4@version']) + V.copy(B.N, 1, o(0), ['4@version']) + V.four(1, o(2, '@one'));
    s += db.sheet(G2, 'booking', o(0, 0, 3)) + db.sheet(G, 'booking', o(2, '@column')) + db.head(G, 0, 'number', o(0)) + db.head(G, 1, 'code', o(0)) + db.head(G, 2, 'key_code', o(2, '@column', 0, ['2@column']), 'new') + V.nums(G, o(0)) + db.vals(G, 1, VAL, o(0)) + V.empt(G, [0, 1, 2], o(3, '@empty'));
    s += db.wire(B.O, G, 1, o(0, 0, '4@five'), 0, fO) + db.wire(B.N, G, 1, o(0, 0, '4@five'), 0, fN) + db.wire(B.O, G, 1, o(4, '@five'), 'ok', fO) + db.wire(B.N, G, 1, o(4, '@five'), 'ok', fN) + db.result(B.O, '5 of 5', 'ok', o(4, '@five')) + db.result(B.N, '5 of 5', 'ok', o(4, '@five+100'));
    s += V.pill(238, 330, 'The report is over', 0, o(1, '@report', 3), 23) + V.pill(238, 384, 'lock_timeout: 2 s', 'ok', o(1, '@timeout', 3), 23);
    s += C.s + C.idle(0, o(0, 0, '2@adds')) + C.typ('t18', 0, AD, o(2, '@adds', 4), L(2, '@adds', 0) + 100, 42) + C.l(1, 'ALTER TABLE', o(2, '@milliseconds', 4)) + C.l(2, 'Time: ' + V.gd('1.7 ms'), o(2, '@milliseconds+100', 4, ['2@milliseconds'])) + C.idle(3, o(3, 0, 4));
    s += T.s + T.l(0, '$ python3 look.py', o(4, '@runs', 0, ['4@runs'])) + T.l(1, V.look('old', 1, '5 of 5', '4417'), o(4, '@five', 0, ['4@five'])) + T.l(2, V.look('new', 1, '5 of 5', '4417'), o(4, '@five+100', 0, ['4@five'])) + T.idle(3, o(5, 0));
    s += db.ringC(G, 1, o(5, '@asks', 6)) + V.tx(896, 344, 'Version 1 never', o(5, '@never', 6), 23, V.MUT) + V.tx(896, 374, 'asks for this one', o(5, '@never', 6), 23, V.MUT);
    s += db.ringC(G, 2, o(6, '@accept')) + V.pill(1040, 330, 'can be empty', 'ok', o(6, '@empty'), 23) + V.pill(1040, 392, 'must have a value', 'bad', o(7, '@rule'), 23) + V.sign(1158, 372, 1, o(7, '@rule+200'), 1) + V.p('<rect class="own" x="640" y="560" width="520" height="68" rx="14" fill="#FBEEEA" stroke="#B4553F" stroke-width="2"/>' + text(900, 602, 'With a strict rule, version 1 cannot save', V.mid(23, V.CLAY)), o(7, '@fails'));
    return k.typed({ s: s, dy: 0, go: {} }, 7);
  };

  // a value that goes from a copy to a cell
  var token = function (id, v, c) { return V.g(id, '<g class="own"><rect x="-40" y="-20" width="80" height="40" rx="11" fill="' + (c || '#2F6FD8') + '" stroke="#fff" stroke-width="2.600"/></g>' + db.mono(0, 8, v, 23, '#fff', 'middle', 700), o(0)); };

  S[19] = function () {
    k.dir = 'wheelaway'; var s = '', B = V.tall({ n: 4 }), G = B.G, Y = 478, T = V.tt(96, Y, 1088, 170, 'Terminal', o(5, 0), { step: 28, d: 62 }), fO = { dx: -18, dy: .28 }, fN = { dx: 18, dy: .28 }, D = k.tokd, g = function (q) { return '<tspan fill="#8FE0AE" font-weight="700">' + q + '</tspan>'; };
    s += base(B) + V.copy(B.O, 1, o(0)) + V.copy(B.N, 1, o(0, 0, '5@starts')) + V.copy(B.N, 2, o(5, '@starts'), ['5@version']) + V.four(1, o(0));
    s += db.sheet(G, 'booking', o(0), { rows: 3 }) + db.sheet(G, '', o(6, '@saves')) + heads(G) + V.nums(G, o(0)) + db.vals(G, 1, VAL, o(0)) + V.empt(G, [0, 1, 2], o(0, 0, 7)) + [0, 1, 2].map(function (r) { return db.cell(G, r, 2, '', o(7, 0, 0, ['7@empty']), 'empty'); }).join('') + db.ringC(G, 2, o(1, '@empty', 2), 0, 3) + V.ask(G.X[3] + 26, G.cy(1), o(1, '@who', 3), 20) + db.ringC(G, 2, o(7, '@old'), 'bad', 3);
    s += V.pill(640, 540, 'Who fills the new column? The app, for each new booking', 0, o(1, '@app', 2), 26);
    s += db.wire(B.O, G, 1, o(0), 0, fO) + db.wire(B.N, G, 1, o(0), 0, fN);
    s += t.ide(96, 448, 476, 200, 'v1.py', o(2, 0, 5)) + t.ide(584, 448, 600, 200, 'v2.py', o(3, 0, 5));
    [['INSERT INTO booking (number, code)', o(2, '@insert', 5, ['2@insert'])], ['VALUES (%(number)s, %(code)s)', o(2, '@two', 5, ['2@two'])]].forEach(function (q, i) { s += t.src(104, 526 + i * 36, 460, 0, q[0], q[1]); });
    s += V.tx(118, 612, '%(code)s: the app puts the code in', o(2, '@values', 5), 20, '#9FB6D9');
    [['INSERT INTO booking (number, code, ' + g('key_code') + ')', o(3, '@writes', 5, ['3@writes'])], ['VALUES (%(number)s, %(code)s, ' + g('%(code)s') + ')', o(3, '@two', 5, ['3@two'])], ['SELECT code FROM booking ...', o(4, '@reads', 5, ['4@reads'])]].forEach(function (q, i) { s += t.src(592, 526 + i * 36, 584, 0, q[0], q[1]); });
    s += db.ringR(G, 1, o(4, '@frank', 5)) + V.tx(896, G.cy(1) + 8, 'still empty for Frank', o(4, '@new', 5), 23, V.MUT);
    s += T.s + T.l(0, '$ OLD=1 NEW=2 docker compose up -d --wait', o(5, '@starts', 6, ['5@starts'])) + T.l(1, '$ python3 look.py', o(5, '@now', 6)) + T.l(2, V.look('old', 1, '5 of 5', '4417'), o(5, '@both', 6)) + T.l(3, V.look('new', 2, '5 of 5', '4417'), o(5, '@both+100', 6)) + db.result(B.O, '5 of 5', 'ok', o(5, '@both', 6)) + db.result(B.N, '5 of 5', 'ok', o(5, '@both', 6));
    s += T.l(0, '$ curl -d 7230 localhost:8002/code/4', o(6, '@saves', 0, ['6@saves'])) + T.l(1, 'saved', o(6, '@both')) + db.cell(G, 3, 0, '4', o(6, '@four')) + db.cell(G, 3, 1, '7230', o(6, L(6, '@both', 0) + 100), 'ok') + db.cell(G, 3, 2, '7230', o(6, L(6, '@both', 0) + 100), 'ok');
    s += token('a19', '7230') + token('b19', '7230') + V.pill(1040, G.cy(3), 'complete', 'ok', o(7, '@complete'), 23) + V.pill(1040, G.cy(1), 'still empty', 'bad', o(7, '@old'), 23);
    var P = [1132, 150], q = function (x) { return [[P[0], P[1], 0], [6, '@code', { o: 1 }, 200, -300], [6, '@both', { x: x, y: G.cy(3) }, 700, -650], [6, '@both', { o: 0 }, 120, 100]]; };
    return { s: s, dy: 0, go: V.life(7, { a19: q(G.cx(1)), b19: q(G.cx(2)) }) };
  };

  S[20] = function () {
    k.dir = 'wheelaway'; var s = '', B = V.tall({ n: 4 }), G = B.G, T = V.tt(96, 478, 1088, 170, 'Terminal', o(0), { step: 30, d: 64 }), fO = { dx: -18, dy: .28 }, fN = { dx: 18, dy: .28 };
    s += base(B) + V.copy(B.O, 1, o(0, 0, '7@changes'), ['1@old', '3@version']) + V.copy(B.O, 2, o(7, '@changes'), ['7@version']) + V.copy(B.N, 2, o(0)) + V.four(1, o(0));
    s += db.sheet(G, 'booking', o(0)) + heads(G) + V.nums(G, o(0), 4) + db.vals(G, 1, VAL, o(0)) + V.empt(G, [0, 1, 2], o(0)) + db.cell(G, 3, 1, '7230', o(0, 0, '3@writes')) + db.cell(G, 3, 1, '9052', o(3, '@writes', 0, ['4@old']), 'look') + db.cell(G, 3, 2, '7230', o(0, 0, '4@new#2')) + db.cell(G, 3, 2, '7230', o(4, '@new#2'), 'bad');
    s += db.wire(B.O, G, 1, o(0), 0, fO) + db.wire(B.N, G, 1, o(0), 0, fN);
    s += V.pill(238, 330, 'Copy now? Not yet', 'bad', o(1, '@yet', 2), 25) + T.s + T.idle(0, o(0, 0, '3@writes'));
    s += V.p('<g transform="translate(180 360)">' + V.carD('#C9A24F', 1.5) + '</g>', o(2, '@car', 5)) + V.tx(250, 340, 'booking 4', o(2, '@car', 5), 22, V.MUT) + V.p(db.mono(250, 372, '9052', 27, '#1F3F86', 0, 700), o(2, '@ninety', 5));
    s += T.l(0, '$ curl -X PUT -d 9052 localhost:8001/code/4', o(3, '@writes', 7, ['3@writes'])) + T.l(1, 'saved', o(3, '@writes+500', 7, ['5@nobody'])) + token('a20', '9052') + db.ringR(G, 3, o(4, '@row', 0), 'bad');
    s += V.pill(1040, G.cy(3), 'not the same', 'bad', o(5, '@different'), 23) + V.pill(1040, G.cy(1), 'no error comes', 'bad', o(5, '@error'), 23);
    s += k.num(130, 316, 1, o(6, '@first')) + V.tx(156, 324, 'The last old copy goes', o(6, '@first'), 22) + k.num(130, 368, 2, o(6, '@go')) + V.tx(156, 376, 'Then copy the values', o(6, '@go'), 22);
    s += T.l(0, '$ OLD=2 NEW=2 docker compose up -d --wait', o(7, 0, 0, ['7@changes'])) + V.p('<rect class="own" x="640" y="572" width="520" height="58" rx="14" fill="#EFF8F2" stroke="#3F8F5F" stroke-width="2"/>' + text(900, 609, 'Each write goes to both columns', V.mid(24, V.OK)), o(7, '@both'));
    return { s: s, dy: 0, go: V.life(7, { a20: [[444, 150, 0], [3, '@copy', { o: 1 }, 200], [3, '@writes', { x: G.cx(1), y: G.cy(3) }, 700], [3, '@writes', { o: 0 }, 100, 760]] }) };
  };
})();
