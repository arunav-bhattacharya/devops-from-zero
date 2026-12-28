/* Steps 23 to 25: change, one rule less, remove. Output from redo/brief/runs/d75/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, V = k.V75, db = k.db, o = V.o, VAL = ['2093', '4417', '8850', '9052', '6618'], D = k.tokd;
  var note = function (x, y, w, s, kind, on, z) { var c = db.C[kind]; return V.p('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="56" rx="14" fill="' + { ok: '#EFF8F2', bad: '#FBEEEA', look: '#EEF3FD' }[kind] + '" stroke="' + c[1] + '" stroke-width="2"/>' + text(x + w / 2, y + 36, s, V.mid(z || 23, c[2])), on); };

  S[23] = function () {
    k.dir = 'wheelaway'; var s = '', B = V.tall({ n: 4 }), G = B.G, T = V.tt(96, 478, 1088, 170, 'Terminal', o(3, 0), { step: 28, d: 62 }), fO = { dx: -18, dy: .28 }, fN = { dx: 18, dy: .28 };
    s += V.base(B) + V.copy(B.O, 2, o(0), ['3@two']) + V.copy(B.N, 2, o(0, 0, '3@starts')) + V.copy(B.N, 3, o(3, '@starts'), ['3@three', '5@three']) + V.four(3, o(0));
    s += db.sheet(G, 'booking', o(0)) + V.heads(G) + V.nums(G, o(0), 4) + db.vals(G, 1, VAL.slice(0, 4), o(0)) + db.vals(G, 2, VAL.slice(0, 4), o(0)) + db.ringC(G, 1, o(1, '@columns', 2), 'ok') + db.ringC(G, 2, o(1, '@columns', 2), 'ok');
    s += db.wire(B.O, G, 1, o(0, 0, '4@both'), 0, fO) + db.wire(B.O, G, 1, o(4, '@both'), 'ok', fO) + db.wire(B.N, G, 1, o(0, 0, '3@starts'), 0, fN) + db.wire(B.N, G, 2, o(3, '@reads', '4@both'), 0, { dy: .28 }) + db.wire(B.N, G, 2, o(4, '@both'), 'ok', { dy: .28 });
    [['v2.py', 'code', 96, '@version'], ['v3.py', 'key_code', 648, '@version']].forEach(function (q, i) { var w = i ? '@key' : '@version'; s += t.ide(q[2], 480, 536, 166, q[0], o(2, i ? '@version+200' : 0, 3)) + t.src(q[2] + 8, 562, 520, 0, D.k('SELECT') + ' <tspan fill="' + (i ? '#8FE0AE' : '#BCBEC4') + '" font-weight="700">' + q[1] + '</tspan> ' + D.k('FROM') + ' booking ...', o(2, w, 3, ['2' + w])) + t.src(q[2] + 8, 604, 520, 0, D.c('# saves in both columns'), o(2, i ? '@version+200' : 0, 3)); });
    s += V.pill(640, 558, 'The new column is complete, so the app can read it', 'ok', o(1, '@read', 2), 26);
    s += T.s + T.l(0, '$ OLD=2 NEW=3 docker compose up -d --wait', o(3, 0, 0, ['3@starts'])) + T.l(1, '$ python3 look.py', o(4, 0)) + T.l(2, V.look('old', 2, '5 of 5', '4417'), o(4, '@answer', 0, ['4@seventeen'])) + T.l(3, V.look('new', 3, '5 of 5', '4417'), o(4, '@answer+100', 0, ['4@seventeen'])) + db.result(B.O, '5 of 5', 'ok', o(4, '@answer')) + db.result(B.N, '5 of 5', 'ok', o(4, '@answer')) + db.ringR(G, 1, o(4, '@answer', 5));
    s += V.ask(G.cx(1) + 70, G.y + 20, o(5, '@why', 6), 17) + db.ringC(G, 1, o(5, '@old', 0));
    // the way back
    s += V.p('<g transform="translate(906 342)"><rect class="own" x="0" y="-22" width="112" height="44" rx="12" fill="' + db.VER[3] + '"/><rect class="own" x="166" y="-22" width="112" height="44" rx="12" fill="' + db.VER[2] + '"/><g class="own"><text x="56" y="7.500" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">version 3</text><text x="222" y="7.500" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">version 2</text><path d="M122,0 H150 M142,-8 L152,0 L142,8" fill="none" stroke="#3F8F5F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></g>', o(6, '@back')) + V.cx(1045, 398, 'The way back is open', o(6, '@back#1'), 23, V.OK) + V.sign(1045, 436, 0, o(7, '@each'), 1.1);
    s += V.tx(112, 336, 'Version 2 needs', o(7, '@reads'), 23, V.MUT) + V.tx(112, 368, 'the old column', o(7, '@reads'), 23, V.MUT);
    return { s: s, dy: 0 };
  };

  S[24] = function () {
    k.dir = 'wheelaway'; var s = '', B = V.tall({ n: 5, rh: 31 }), G = B.G, Y = 496, OP = { step: 30, d: 64 }, T = V.tt(96, Y, 1088, 152, 'Terminal', o(0, 0, '5@takes'), OP), T2 = V.tt(96, Y, 1088, 152, 'Terminal', o(5, '@saves'), OP), C = V.con(96, Y, 1088, 152, o(5, '@takes', '5@saves'), OP), CU = '$ curl -d 6618 localhost:8002/code/5', fO = { dx: -18, dy: .28 }, fN = { dx: 18, dy: .28 };
    s += V.base(B) + V.copy(B.O, 3, o(0), ['2@both', '6@version']) + V.copy(B.N, 3, o(0, 0, '2@changes')) + V.copy(B.N, 4, o(2, '@changes'), ['2@four', '5@version']) + V.four(3, o(0));
    s += db.sheet(G, 'booking', o(0, 0, 5), { rows: 4 }) + db.sheet(G, 'booking', o(3, 0)) + V.heads(G) + V.nums(G, o(0), 4) + db.vals(G, 1, VAL.slice(0, 4), o(0)) + db.vals(G, 2, VAL.slice(0, 4), o(0));
    s += db.wire(B.O, G, 2, o(0), 0, fO) + db.wire(B.N, G, 2, o(0), 0, fN);
    s += V.p('<g class="own"><rect x="906" y="316" width="112" height="40" rx="12" fill="' + db.VER[4] + '"/><text x="962" y="343.500" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">version 4</text></g>' + text(1034, 344, 'the goal', V.fz(24)), o(1, '@four', 3)) + V.tx(906, 392, 'knows only key_code', o(1, '@knows', 3), 23, V.MUT);
    s += T.s + T.idle(0, o(0, 0, '2@changes')) + T.l(0, '$ OLD=3 NEW=4 docker compose up -d --wait', o(2, '@changes', '5@takes', ['2@changes'])) + T.l(1, CU, o(2, '@saves', '5@takes', ['2@saves'])) + T.l(2, V.rd('error: null value in column "code" of relation "booking" violates not-null constraint'), o(3, '@error', '5@takes', ['3@error']));
    s += db.cell(G, 4, 0, '5', o(3, 0)) + db.cell(G, 4, 1, 'none', o(3, '@no', '5@takes'), 'bad') + db.cell(G, 4, 2, '6618', o(3, 0, '5@saves')) + db.cell(G, 4, 2, '6618', o(5, '@saves'), 'ok') + db.cell(G, 4, 1, '', o(5, '@saves'), 'empty') + db.ringR(G, 4, o(3, '@value', '5@takes'), 'bad');
    s += V.pill(238, 330, 'must have a value', 'bad', o(4, '@must', '5@takes'), 23) + V.p('<path class="own" d="M352,316 H392" stroke="#B4553F" stroke-width="3" stroke-dasharray="7 7"/><rect class="own" x="' + (G.X[1] + 30) + '" y="' + (G.y + 5) + '" width="100" height="30" rx="8" fill="none" stroke="#B4553F" stroke-width="3.600"/>', o(4, '@must', '5@takes')) + V.p(db.box(168, 366, 140, 44, 10, db.C.look) + db.mono(238, 395, 'NOT NULL', 23, db.C.look[2], 'middle', 700), o(4, '@null', 5));
    s += C.s + C.q(0, 'ALTER TABLE booking ALTER COLUMN code DROP NOT NULL;', o(5, '@takes', '5@saves', ['5@takes'])) + C.l(1, 'ALTER TABLE', o(5, '@rule', '5@saves')) + V.pill(238, 330, 'can be empty', 'ok', o(5, '@rule'), 23);
    s += T2.s + T2.l(0, CU, o(5, '@saves', 0, ['5@saves'])) + T2.l(1, 'saved', o(5, '@again', 0, ['6@works']));
    s += db.wire(B.O, G, 2, o(6, '@read'), 'ok', fO) + V.pill(1040, G.cy(4), 'version 3 reads it', 'ok', o(6, '@read'), 22);
    s += V.p('<g class="own"><rect x="906" y="320" width="112" height="40" rx="12" fill="' + db.VER[2] + '"/><text x="962" y="347.500" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">version 2</text></g>', o(7, '@two')) + V.pill(1106, 340, 'no code', 'bad', o(7, '@finds'), 21) + V.sign(1172, 318, 1, o(7, '@finds'), .9) + note(640, 574, 520, 'The way back ends at version 3', 'look', o(7, '@ends'), 25);
    return { s: s, dy: 0 };
  };

  S[25] = function () {
    k.dir = 'wheelaway'; var s = '', B = V.tall({ n: 5, rh: 31 }), G = B.G, N = db.grid(G.x, G.y, [130, 190], 5, { rh: 31, hh: 40, z: 21 }), Y = 496, OP = { step: 30, d: 64 }, C = V.con(96, Y, 1088, 152, o(3, 0, 6), OP), T = V.tt(96, Y, 1088, 152, 'Terminal', o(6, 0), OP), fO = { dx: -18, dy: .28 }, fN = { dx: 18, dy: .28 }, DR = 'ALTER TABLE booking DROP COLUMN code;', OUT = '4@takes';
    s += V.base(B) + V.copy(B.O, 4, o(0), ['1@both']) + V.copy(B.N, 4, o(0), ['1@both']) + V.four(4, o(0));
    s += db.sheet(N, 'booking', o(3, 0)) + db.sheet(G, 'booking', o(0, 0, OUT)) + db.head(G, 0, 'number', o(0)) + V.nums(G, o(0), 5);
    s += db.head(G, 1, 'code', o(0, 0, '3@drop')) + db.vals(G, 1, VAL.slice(0, 4), o(0, 0, '3@drop')) + db.cell(G, 4, 1, '', o(0, 0, '3@drop'), 'empty') + db.head(G, 1, 'code', o(3, '@drop', OUT), 'grey') + db.vals(G, 1, VAL.slice(0, 4), o(3, '@drop', OUT), 'grey') + V.p('<rect class="own" x="' + (G.X[1] + 3) + '" y="' + (G.y + 3) + '" width="154" height="' + (G.H - 6) + '" rx="10" fill="none" stroke="#8A95A9" stroke-width="3" stroke-dasharray="8 7"/>', o(1, '@no', OUT));
    s += V.g('c25', db.head(G, 2, 'key_code', o(0), 'new') + db.vals(G, 2, VAL, o(0)), o(0));
    s += db.wire(B.O, G, 2, o(0, 0, OUT), 0, fO) + db.wire(B.N, G, 2, o(0, 0, OUT), 0, fN) + db.wire(B.O, N, 1, o(4, '@list', '6@five'), 0, fO) + db.wire(B.N, N, 1, o(4, '@list', '6@five'), 0, fN) + db.wire(B.O, N, 1, o(6, '@five'), 'ok', fO) + db.wire(B.N, N, 1, o(6, '@five'), 'ok', fN);
    // some days, and a search for the old name
    s += k.duoI('schedule', 96, 510, 240, 'Some days', 'no change', o(2, '@days', 3), {}, o(2, '@days', 3)) + V.tx(96, 336, 'Nobody uses it', o(1, '@uses', 2), 23, V.MUT);
    s += [['wheelaway', 'The app', 352], ['w75report', 'The report', 632], ['document', 'The letters', 912]].map(function (q, i) { return k.duoI(q[0], q[2], 510, 270, q[1], 'uses code? No', o(2, L(2, '@report', 0) + i * 220, 3), {}, o(2, L(2, '@name', 0) + i * 160, 3)) + V.sign(q[2] + 260, 520, 0, o(2, L(2, '@looks', 0) + i * 180, 3), 1); }).join('');
    s += C.s + C.typ('t25', 0, DR, o(3, 0, 6), 350, 46) + C.l(1, 'ALTER TABLE', o(3, '@only', 6)) + C.l(2, 'Time: ' + V.gd('3.2 ms'), o(3, '@only+100', 6, ['3@milliseconds']));
    // the short list of the columns
    s += V.sheet(904, 300, 280, 176, text(924, 334, 'Columns of booking', V.fz(22)), o(4, '@touches', 6)) + [['number', 0], ['code', 'grey'], ['key_code', 'new']].map(function (q, i) { return V.p(db.mono(932, 372 + i * 38, q[0], 23, db.C[q[1]][2], 0, 700), o(4, '@touches', 6)); }).join('') + V.p('<path class="own" d="M924,402 h74" stroke="#B4553F" stroke-width="4" stroke-linecap="round"/>', o(4, '@list', 6));
    s += V.p('<g class="own"><rect x="120" y="318" width="230" height="84" rx="12" fill="#2F5FA8" stroke="#fff" stroke-width="4"/><path d="M146,360 H314 M290,338 L316,360 L290,382" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>' + text(235, 440, 'No simple way back', V.mid(24, V.CLAY)), o(5, '@way', 7));
    s += T.s + T.l(0, '$ python3 look.py', o(6, 0)) + T.l(1, V.look('old', 4, '5 of 5', '4417'), o(6, '@shows', 0, ['6@five'])) + T.l(2, V.look('new', 4, '5 of 5', '4417'), o(6, '@shows+100', 0, ['6@five'])) + db.result(B.O, '5 of 5', 'ok', o(6, '@five')) + db.result(B.N, '5 of 5', 'ok', o(6, '@five')) + db.ringR(N, 1, o(6, '@five'));
    s += note(740, 330, 444, 'Each error stayed on her laptop', 'ok', o(7, '@laptop'), 24) + note(740, 400, 444, 'No customer sees one', 'ok', o(7, '@customer'), 24);
    return k.typed({ s: s, dy: 0, go: V.life(7, { c25: [[0, 0], [4, '@takes', { x: -160 }, 600, 260]] }) }, 7);
  };
})();
