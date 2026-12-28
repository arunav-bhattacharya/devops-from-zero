/* Steps 5 to 7: two copies of the app, the short way, and the other order. Output from redo/brief/runs/d75/film.log. The big picture begins here: two copies above, one table below. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY, V = k.V75, db = k.db, o = V.o, VAL = ['2093', '4417', '8850'], TW = [96, 440, 1088, 206];
  var copies = function (B, a, b) { return db.app(B.O, 'Old copy', 'wheelaway', a) + db.app(B.N, 'New copy', 'wheelaway', b || a); };

  S[5] = function () {
    k.dir = 'wheelaway'; var s = '', G0 = db.grid(330, 230, [150, 210, 260], 3, { hh: 60, rh: 66, z: 30 }), B = V.big({ ws: [150, 190] }), T = V.tt(TW[0], TW[1], TW[2], TW[3], 'Terminal', o(3, 0));
    // why a new name: a second code comes
    s += db.sheet(G0, 'booking', o(1, 0, 3), { cols: 2 }) + db.head(G0, 0, 'number', o(1, 0, 3)) + db.head(G0, 1, 'code', o(1, 0, 3)) + db.vals(G0, 0, ['1', '2', '3'], o(1, 0, 3)) + db.vals(G0, 1, VAL, o(1, 0, 3));
    s += V.p('<rect class="own" x="' + (G0.X[2] + 10) + '" y="230" width="250" height="' + G0.H + '" rx="12" fill="#F7F9FC" stroke="#8DA3C4" stroke-width="2.200" stroke-dasharray="9 8"/>' + text(G0.cx(2) + 5, 269, 'gate', V.mid(28, V.MUT)) + ['58', '71', '33'].map(function (q, r) { return db.mono(G0.cx(2) + 5, G0.cy(r) + 10, q, 30, V.MUT, 'middle', 600); }).join(''), o(1, '@second', 3)) + V.cx(G0.cx(2) + 5, 200, 'Soon: a second code', o(1, '@second', 3), 24, V.MUT);
    s += V.cx(G0.cx(1), 536, 'Code of the key box', o(1, '@code', 3), 25) + V.cx(G0.cx(2) + 5, 536, 'Code of the gate', o(1, '@gate', 3), 25, V.MUT) + V.ask(G0.X[2] - 26, 246, o(2, '@clear', 3), 22);
    s += V.p(db.box(G0.cx(1) - 95, 120, 190, 56, 12, db.C.wish, 1) + db.mono(G0.cx(1), 158, 'key_code', 30, db.C.wish[2], 'middle', 700), o(2, '@gets', 3)) + t.ar('M' + G0.cx(1) + ',224 V194', [G0.cx(1), 182], o(2, '@gets', 3), '#3D8C92', { a: -90 }) + V.tx(G0.cx(1) + 112, 157, 'the new name', o(2, '@name#2', 3), 24, db.C['new'][2]);
    // one database, two copies
    s += T.s + T.l(0, '$ docker compose up -d --build --wait', o(3, 0, 6, ['3@compose'])) + T.l(1, '...', o(3, '@starts', 6)) + T.l(2, ' Container wheelaway-new-1 Healthy', o(3, '@copies', 6)) + T.l(3, ' Container wheelaway-old-1 Healthy', o(3, '@copies', 6));
    s += db.sheet(B.G, 'booking', o(3, '@database', 0, ['3@database'])) + db.head(B.G, 0, 'number', o(3, '@database')) + db.head(B.G, 1, 'code', o(3, '@database')) + V.nums(B.G, o(3, '@database')) + db.vals(B.G, 1, VAL, o(3, '@database'));
    s += db.app(B.O, 'Old copy', 'wheelaway', o(3, '@copies', '4@stops', ['3@copies'])) + db.app(B.O, 'Old copy', 'wheelaway', o(4, '@stops', 5), { off: 1 }) + V.p(text(B.O.x + 76, B.O.y + 75, 'stopped', V.fz(22, V.MUT)), o(4, '@stops', 5)) + db.app(B.O, 'Old copy', 'wheelaway', o(5, 0)) + db.app(B.N, 'New copy', 'wheelaway', o(3, '@copies', 0, ['3@copies', '4@others']));
    s += [B.O, B.N].map(function (A, i) { return V.p(text(A.x + 76, A.y + 75, 'the app Wheelaway', V.fz(21, V.MUT, 550)), o(3, '@copies', i ? '4@work' : '4@stops')); }).join('');
    s += V.p(text(B.N.x + 76, B.N.y + 75, 'does the work', V.fz(22, V.OK)), o(4, '@work', 5));
    [B.O, B.N].forEach(function (A, i) { var f = { dx: i ? 18 : -18 }, W = db.wireD(A, B.G, 1, f); s += db.ver(A, 1, o(5, '@version', 0, ['5@version'])) + db.asks(A, 'SELECT |code', o(5, '@ask', 0, ['5@ask'])) + db.wire(A, B.G, 1, o(5, '@code', '7@good'), 0, f) + db.wire(A, B.G, 1, o(7, '@good'), 'ok', f) + db.result(A, '5 of 5', 'ok', o(7, '@five')); });
    s += db.ringR(B.G, 1, o(6, '@frank')) + T.l(0, '$ python3 look.py', o(6, '@program', 0, ['6@program'])) + T.l(1, V.look('old', 1, '5 of 5', '4417'), o(7, '@answers', 0, ['7@each'])) + T.l(2, V.look('new', 1, '5 of 5', '4417'), o(7, '@answers+120', 0, ['7@each']));
    [0, 1].forEach(function (c) { for (var i = 0; i < 5; i++) s += k.dot('s5' + c + i, '#2F74DA'); });
    return { s: s, dy: 0, go: V.each(7, function (n, mv) { [B.O, B.N].forEach(function (A, c) { for (var i = 0; i < 5; i++) k.along('s5' + c + i, db.wireD(A, B.G, 1, { dx: c ? 18 : -18 }), mv && n === 6, L(6, '@asks', 0) + i * 330, 700); }); }) };
  };

  S[6] = function () {
    k.dir = 'wheelaway'; var s = '', B = V.big({ ws: [150, 190] }), G = B.G, C = V.con(TW[0], TW[1], TW[2], TW[3], o(1, '@psql+500', 4)), T = V.tt(TW[0], TW[1], TW[2], TW[3], 'Terminal', o(4, 0)), T0 = V.tt(TW[0], TW[1], TW[2], TW[3], 'Terminal', o(0, 0, '1@psql+500')), fO = { dx: -18 }, fN = { dx: 18 }, RN = 'ALTER TABLE booking RENAME COLUMN code TO key_code;';
    s += copies(B, o(0)) + db.ver(B.O, 1, o(0)) + db.ver(B.N, 1, o(0, 0, '5@starts')) + db.ver(B.N, 4, o(5, '@starts', 0, ['5@version'])) + db.asks(B.O, 'SELECT |code', o(0, 0, '4@column')) + db.asks(B.O, 'SELECT |code', o(4, '@column'), 'bad') + db.asks(B.N, 'SELECT |code', o(0, 0, '4@column')) + db.asks(B.N, 'SELECT |code', o(4, '@column', '5@starts'), 'bad') + db.asks(B.N, 'SELECT |key_code', o(5, '@asks', 0, ['5@asks']));
    s += db.wire(B.O, G, 1, o(0, 0, '4@zero'), 0, fO) + db.wire(B.N, G, 1, o(0, 0, '4@zero'), 0, fN) + db.wire(B.O, G, 1, o(4, '@zero'), 'bad', fO) + db.wire(B.N, G, 1, o(4, '@zero', '5@starts'), 'bad', fN) + db.wire(B.N, G, 1, o(5, '@asks'), 'ok', fN);
    s += db.result(B.O, '0 of 5', 'bad', o(4, '@zero')) + db.result(B.N, '0 of 5', 'bad', o(4, '@zero', '5@starts')) + db.result(B.N, '5 of 5', 'ok', o(5, '@good'));
    // the name changes, the values stay
    s += db.sheet(G, 'booking', o(0, 0, 0, ['1@table'])) + db.head(G, 0, 'number', o(0)) + db.head(G, 1, 'code', o(0, 0, '3@works')) + db.head(G, 1, 'key_code', o(3, '@works', 0, ['3@name']), 'new') + V.nums(G, o(0)) + db.vals(G, 1, VAL, o(0)) + V.tx(G.x + G.W + 20, G.cy(1) + 8, 'The values stay', o(3, '@values', 4), 24) + V.tx(G.x + G.W + 20, G.y + 30, 'Only the name is new', o(3, '@only', 4), 24, db.C['new'][2]);
    s += T0.s + T0.l(0, '$ docker compose exec db psql', o(0, 0, '1@psql+500', ['1@opens']));
    s += C.s + C.idle(0, o(1, '@psql+500', 2)) + C.typ('t6', 0, RN, o(2, 0, 4), 500, 46) + C.l(1, 'ALTER TABLE', o(3, '@works', 4, ['3@works'])) + C.idle(2, o(3, '@works', 4));
    s += V.cx(640, 570, 'ALTER TABLE = change the form of a table', o(1, '@alter', 2), 28, '#E9EBEE');
    s += T.s + T.l(0, '$ python3 look.py', o(4, 0, 5)) + T.l(1, V.look('old', 1, '0 of 5', V.NOCOL('code'), 1), o(4, '@shows', 5, ['4@column'])) + T.l(2, V.look('new', 1, '0 of 5', V.NOCOL('code'), 1), o(4, '@shows+100', 5, ['4@column']));
    s += T.l(0, '$ NEW=4 docker compose up -d --wait new', o(5, 0, 0, ['5@starts'])) + T.l(1, '$ python3 look.py', o(5, '@asks')) + T.l(2, V.look('old', 1, '0 of 5', V.NOCOL('code'), 1), o(5, '@answers', 0, ['6@fails'])) + T.l(3, V.look('new', 4, '5 of 5', '4417'), o(5, '@answers+100', 0, ['5@good']));
    // the customer who gets the old copy
    s += V.phone(140, 248, 'error', 'bad', o(6, '@customer', 0, ['7@frank'])) + V.p('<path class="own" d="M199,194 V236" stroke="#B4553F" stroke-width="3" stroke-dasharray="7 7"/>', o(6, '@customer')) + V.tx(276, 330, 'Frank', o(7, '@frank'), 24) + V.tx(276, 360, 'at the airport', o(7, '@airport'), 22, V.MUT, 550);
    return k.typed({ s: s, dy: 0, go: {} }, 7);
  };

  // a line of time with two events: before, a red piece, after
  var line = function (y, a, b, o1, o2, o3) {
    var X = 420, W = 764; return V.tx(96, y + 6, a[0], o1, 25) + V.tx(96, y + 38, a[1], o1, 25) + V.p('<g class="own"><rect x="' + X + '" y="' + (y - 14) + '" width="' + W + '" height="52" rx="12" fill="#DDF0E4" stroke="#3F8F5F" stroke-width="1.600"/></g>' + '<path class="own" d="M' + (X + 240) + ',' + (y - 26) + ' v76 M' + (X + 540) + ',' + (y - 26) + ' v76" stroke="#24345F" stroke-width="3.600" stroke-linecap="round"/>' + text(X + 240, y - 36, b[0], V.mid(22)) + text(X + 540, y - 36, b[1], V.mid(22)), o2) + V.p('<rect class="own" x="' + (X + 242) + '" y="' + (y - 13) + '" width="296" height="50" fill="#F6D5CB"/>' + text(X + 390, y + 20, 'some see an error', V.mid(24, V.CLAY)), o3);
  };
  S[7] = function () {
    k.dir = 'wheelaway'; var s = '', B = V.big({ ws: [150, 190] }), G = B.G, C = V.con(TW[0], TW[1], TW[2], TW[3], o(1, 0, '2@works')), T = V.tt(TW[0], TW[1], TW[2], TW[3], 'Terminal', o(2, '@works', 3)), fO = { dx: -18 }, fN = { dx: 18 }, OF = 3;
    s += copies(B, o(0, 0, OF, ['1@first'])) + db.ver(B.O, 1, o(0, 0, OF)) + db.ver(B.N, 4, o(0, 0, OF)) + db.asks(B.O, 'SELECT |code', o(0, 0, '2@back'), 'bad') + db.asks(B.O, 'SELECT |code', o(2, '@back', OF)) + db.asks(B.N, 'SELECT |key_code', o(0, 0, '2@fails')) + db.asks(B.N, 'SELECT |key_code', o(2, '@fails', OF), 'bad');
    s += db.wire(B.O, G, 1, o(0, 0, '2@works'), 'bad', fO) + db.wire(B.O, G, 1, o(2, '@works', OF), 'ok', fO) + db.wire(B.N, G, 1, o(0, 0, '2@fails'), 'ok', fN) + db.wire(B.N, G, 1, o(2, '@fails', OF), 'bad', fN) + db.result(B.O, '5 of 5', 'ok', o(2, '@works', OF)) + db.result(B.N, '0 of 5', 'bad', o(2, '@fails', OF));
    s += db.sheet(G, 'booking', o(0, 0, OF)) + db.head(G, 0, 'number', o(0, 0, OF)) + db.head(G, 1, 'key_code', o(0, 0, '2@name'), 'new') + db.head(G, 1, 'code', o(2, '@name', OF, ['2@name'])) + V.nums(G, o(0, 0, OF)) + db.vals(G, 1, VAL, o(0, 0, OF));
    s += V.pill(258, 336, '1. The new app', 0, o(1, '@app', 2), 25) + V.pill(1022, 336, '2. The new name', 0, o(1, '@name', 2), 25);
    s += C.s + C.idle(0, o(1, 0, '2@gives')) + C.q(0, 'ALTER TABLE booking RENAME COLUMN key_code TO code;', o(2, '@gives', '2@works', ['2@gives'])) + C.l(1, 'ALTER TABLE', o(2, '@name', '2@works'));
    s += T.s + T.l(0, '$ python3 look.py', o(2, '@works', 3)) + T.l(1, V.look('old', 1, '5 of 5', '4417'), o(2, '@works+100', 3, ['2@works'])) + T.l(2, V.look('new', 4, '0 of 5', V.NOCOL('key_code'), 1), o(2, '@fails', 3, ['2@fails']));
    // both orders, on a line of time
    s += line(166, ['First the name,', 'then the app'], ['new name', 'new app'], o(3, 0, 5), o(3, 0, 5), o(3, '@error', 5)) + line(300, ['First the app,', 'then the name'], ['new app', 'new name'], o(3, '@orders', 5), o(3, '@orders', 5), o(3, '@error', 5));
    // a rollout: one copy after the other
    s += V.cx(640, 428, 'A rollout: one copy after the other', o(4, 0, 5), 27); var CW = 250, cx = function (i) { return 96 + i * 279.3; };
    for (var i = 0; i < 4; i++) { var a = ['@one', '@other'][i], A = { x: cx(i), y: 456, w: CW, h: 90 }; s += db.app(A, 'Copy ' + (i + 1), 'wheelaway', o(4, 0, 5)) + db.ver({ x: cx(i) - 120, y: 498, w: CW }, 1, o(4, 0, a ? '4' + a : 5)) + (a ? db.ver({ x: cx(i) - 120, y: 498, w: CW }, 4, o(4, a, 5)) : ''); }
    s += V.p('<rect class="own" x="86" y="446" width="1108" height="110" rx="20" fill="none" stroke="#B4553F" stroke-width="4"/>', o(4, '@both', 5)) + V.cx(640, 600, 'For some minutes, version 1 and version 4 run together', o(4, '@both', 5), 27, V.CLAY);
    // or stop all of them
    for (i = 0; i < 4; i++) { A = { x: cx(i), y: 160, w: CW, h: 90 }; s += db.app(A, 'Copy ' + (i + 1), 'wheelaway', o(5, 0, '5@stop')) + db.app(A, 'Copy ' + (i + 1), 'wheelaway', o(5, '@stop', '5@start'), { off: 1 }) + db.app(A, 'Copy ' + (i + 1), 'wheelaway', o(5, '@start', 6)) + db.ver({ x: cx(i) - 120, y: 202 }, 1, o(5, 0, '5@stop')) + db.ver({ x: cx(i) - 120, y: 202 }, 4, o(5, '@start', 6)); }
    s += [['Stop all copies', '@stop'], ['Rename the column', '@rename'], ['Start them again', '@start']].map(function (q, i) { return k.num(424, 330 + i * 60, i + 1, o(5, q[1], 6)) + V.tx(456, 339 + i * 60, q[0], o(5, q[1], 6), 28); }).join('') + V.pill(640, 540, 'A pause: nobody gets an answer', 'bad', o(5, '@pause', 6), 30);
    // two tests, each with its own table
    [[96, 'Test 1', 1, 'code'], [784, 'Test 2', 4, 'key_code']].forEach(function (q, j) { var on = o(6, j ? '@each+350' : '@each', 7), A = { x: q[0], y: 150, w: 400, h: 94, m: q[0] + 200 }, g = db.grid(q[0] + 40, 320, [130, 190], 3, { rh: 40, hh: 46, z: 24 }); s += V.p('<rect class="own" x="' + (q[0] - 14) + '" y="116" width="428" height="420" rx="22" fill="#EFF8F2" stroke="#3F8F5F" stroke-width="2.400"/>', on) + db.app(A, q[1], 'wheelaway', on) + db.ver(A, q[2], on, { x: 164 }) + db.asks(A, 'SELECT |' + q[3], on) + db.wire(A, g, 1, on, 'ok', { dx: 0 }) + db.sheet(g, 'booking', on) + db.head(g, 0, 'number', on) + db.head(g, 1, q[3], on, j ? 'new' : 0) + db.vals(g, 0, ['1', '2', '3'], on) + db.vals(g, 1, VAL, on) + V.sign(q[0] + 404, 126, 0, on, 1.4) + V.cx(q[0] + 200, 584, 'Green', on, 27, V.OK); });
    s += V.p('<rect class="own" x="530" y="236" width="220" height="180" rx="18" fill="#FBEEEA" stroke="#B4553F" stroke-width="2.400" stroke-dasharray="9 8"/>' + text(640, 312, 'Both together', V.mid(27, V.CLAY)) + text(640, 354, 'No test', V.mid(27, V.CLAY)), o(6, '@show', 7));
    // the idea: a table that fits both
    var W = V.big({ ws: [150, 190, 210] }), g2 = db.grid(W.G.x, 330, [150, 190, 210], 3, { hh: 52, rh: 52, z: 25 }), OO = db.place(96, 130, 400, 94), NN = db.place(784, 130, 400, 94);
    s += db.app(OO, 'Old copy', 'wheelaway', o(7, 0)) + db.app(NN, 'New copy', 'wheelaway', o(7, 0)) + db.ver(OO, 1, o(7, 0)) + db.ver(NN, 4, o(7, 0)) + db.asks(OO, 'SELECT |code', o(7, 0)) + db.asks(NN, 'SELECT |key_code', o(7, 0));
    s += db.sheet(g2, 'booking', o(7, '@table')) + db.head(g2, 0, 'number', o(7, '@table')) + db.head(g2, 1, 'code', o(7, '@table')) + db.head(g2, 2, 'key_code', o(7, '@table'), 'wish') + db.vals(g2, 0, ['1', '2', '3'], o(7, '@table')) + db.vals(g2, 1, VAL, o(7, '@table')) + db.vals(g2, 2, VAL, o(7, '@table')) + db.wire(OO, g2, 1, o(7, '@fits'), 'ok') + db.wire(NN, g2, 2, o(7, '@both'), 'ok') + V.cx(640, 606, 'The idea: one table that fits both versions', o(7, '@fits'), 28, V.OK);
    return { s: s, dy: 0 };
  };
})();
