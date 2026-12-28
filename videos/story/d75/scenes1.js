/* Steps 2 to 4: the table, the question that uses the name of a column, and the same name in the table and in the app. Output from redo/brief/runs/d75/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY, V = k.V75, db = k.db, o = V.o;

  S[2] = function () {
    var s = '', G = db.grid(470, 150, [230, 290], 3, { hh: 58, rh: 72, z: 32 });
    // she, her app, and the thing that it must remember
    s += t.who('Grace', 300, 470, 3.6, o(1, 0, 2, ['1@grace']), {}, 0) + t.tag('Grace, developer', 300, 540, o(1, 0, 2));
    s += k.duoI('wheelaway', 610, 200, 500, 'Wheelaway', 'An app for rental cars', o(1, '@wheelaway', 2, ['1@wheelaway']), {}, o(1, '@wheelaway', 2)) + k.duoI('document', 610, 330, 500, 'It remembers each booking', 'Also after a restart', o(1, '@remember', 2, ['1@remember']), {}, o(1, '@restart', 2));
    // the database, large, then small beside its table
    s += db.cyl(530, 190, 220, 250, 'Postgres', o(2, '@database', 3, ['2@database']));
    s += k.duoI('document', 96, 268, 330, 'Keeps data', 'All the bookings', o(2, '@keeps', 3), {}, o(2, '@keeps', 3)) + t.ar('M438,315 H502', [516, 315], o(2, '@keeps', 3), NAVY) + k.duoI('find', 854, 268, 330, 'Gives answers', 'To each question', o(2, '@answers', 3), {}, o(2, '@answers', 3)) + t.ar('M766,315 H830', [842, 315], o(2, '@answers', 3), NAVY);
    s += V.cx(640, 500, 'A database is a program', o(2, '@program', 3), 28);
    s += db.cyl(140, 150, 160, 176, 'Postgres', o(3, 0, 0, ['3@postgres'])) + t.ar('M314,240 H440', [456, 240], o(3, '@table'), NAVY) + V.cx(385, 222, 'keeps', o(3, '@table'), 22, V.MUT);
    s += db.sheet(G, 'booking', o(3, '@table', 0, ['3@table']));
    s += V.pill(1090, 326, 'Rows', 'look', o(3, '@rows', 4), 26) + V.pill(730, 474, 'Columns', 'look', o(3, '@columns', 4), 26) + [0, 1, 2].map(function (r) { return V.p('<path class="own" d="M1002,' + G.cy(r) + ' h28" stroke="#4F8AEA" stroke-width="5" stroke-linecap="round"/>', o(3, '@rows', 4)); }).join('') + [0, 1].map(function (i) { return V.p('<path class="own" d="M' + G.cx(i) + ',438 v-' + 0 + ' m0,-2 v14" stroke="#4F8AEA" stroke-width="5" stroke-linecap="round"/>', o(3, '@columns', 4)); }).join('');
    [0, 1, 2].forEach(function (r) { s += db.ringR(G, r, o(4, L(4, '@three', 0) + r * 330, 5)); s += V.tx(1010, G.cy(r) + 9, 'a booking', o(4, L(4, '@three', 0) + r * 330, 5), 26, '#1F3F86'); });
    s += V.pill(730, 480, 'One row = one booking', 0, o(4, '@booking', 5), 26);
    s += db.head(G, 0, 'number', o(5, '@number', 0, ['5@number', '8@number'])) + db.head(G, 1, 'code', o(5, '@code', 0, ['5@code'])) + db.vals(G, 0, ['1', '2', '3'], o(5, '@number+350'), 0, 140) + db.vals(G, 1, ['2093', '4417', '8850'], o(5, '@code+350'), 0, 140);
    s += V.pill(730, 480, 'One column = one kind of value', 0, o(5, '@kind', 6), 26);
    [0, 1, 2].forEach(function (r) { [0, 1].forEach(function (i) { s += V.p('<rect class="own" x="' + (G.cx(i) - (i ? 48 : 16)) + '" y="' + (G.cy(r) - 9) + '" width="' + (i ? 96 : 32) + '" height="18" rx="9" fill="#D5DEEC"/>', o(3, '@list', '5@' + (i ? 'code' : 'number'))); }); });
    // Frank
    s += db.ringR(G, 1, o(6, '@frank', 8)) + t.who(V.frank, 1096, 372, 2.1, o(6, '@frank', 0), {}, 0) + V.cx(1096, 424, 'Frank', o(6, '@frank'), 24) + db.cell(G, 1, 1, '4417', o(6, '@code'), 'look');
    s += V.p(V.keyboxD(140, 440, 0), o(7, 0)) + V.p(db.mono(208, 480, '4417', 26, '#1F5B3E', 'middle', 700), o(7, '@opens', 0)) + V.p(V.keyboxD(140, 440, 1) + db.mono(208, 480, '4417', 26, '#1F5B3E', 'middle', 700), o(7, '@key')) + V.tx(376, 516, 'The key box', o(7, 0, 8), 26) + V.tx(376, 554, 'The code opens it,', o(7, '@opens', 8), 23, V.MUT, 550) + V.tx(376, 586, 'the car key is inside', o(7, '@key', 8), 23, V.MUT, 550);
    // a second row with the number 2 is refused
    s += db.ringC(G, 0, o(8, '@number'));
    s += V.p('<rect class="own" x="470" y="470" width="520" height="72" rx="12" fill="#FBEEEA" stroke="#B4553F" stroke-width="2.200" stroke-dasharray="9 8"/>' + db.mono(585, 517, '2', 32, V.CLAY, 'middle', 700) + db.mono(845, 517, '5120', 32, V.CLAY, 'middle'), o(8, '@only')) + V.sign(990, 470, 1, o(8, '@only+500'), 1.15) + V.cx(730, 590, 'Not possible: number 2 is there already', o(8, '@only+500'), 25, V.CLAY);
    return { s: s, dy: 0 };
  };

  S[3] = function () {
    var s = '', G = db.grid(96, 340, [120, 170], 3, { hh: 50, rh: 56, z: 25 }), Z = 28, Q = ['SELECT code', 'FROM booking', 'WHERE number = 2'], X = [174], i, W = Q.map(function (q) { return db.tileW(q, Z); }), c = V.con(452, 268, 732, 378, o(2, 0), { step: 33 });
    for (i = 1; i < 3; i++) X.push(X[i - 1] + W[i - 1] + 16);
    s += db.sheet(G, 'booking', o(0)) + db.head(G, 0, 'number', o(0)) + db.head(G, 1, 'code', o(0)) + db.vals(G, 0, ['1', '2', '3'], o(0)) + db.vals(G, 1, ['2093', '4417', '8850'], o(0));
    s += V.ask(G.X[2] - 30, G.cy(1), o(1, '@value', 3), 20) + V.pill(818, 330, 'SQL', 'look', o(1, '@sql', 2), 56) + V.cx(818, 420, 'The language of databases', o(1, '@language', 2), 30);
    s += c.s + c.idle(0, o(2, '@types', 3)) + V.cx(818, 236, 'psql sends her text to Postgres', o(2, '@psql', 3), 26);
    // the question in three parts, each with its place in the table
    s += db.tile(X[0], 112, Q[0], o(3, '@select', 5, ['3@select']), 0, Z) + db.tile(X[1], 112, Q[1], o(3, '@from', 0, ['3@from']), 0, Z) + db.tile(X[2], 112, Q[2], o(3, '@where', 0, ['3@where']), 0, Z);
    [['The column', 0, '@column', 5], ['The table', 1, '@table', 5], ['The row', 2, '@row', 5]].forEach(function (q) { s += V.cx(X[q[1]] + W[q[1]] / 2, 204, q[0], o(3, q[2], q[3]), 25, '#1F3F86'); });
    s += db.ringC(G, 1, o(3, '@column', 5)) + V.p('<rect class="own" x="90" y="294" width="152" height="46" rx="14" fill="none" stroke="#4F8AEA" stroke-width="4.500"/>', o(3, '@booking', 4)) + db.ringR(G, 1, o(3, '@row', 5));
    s += c.q(0, 'SELECT code FROM booking WHERE number = 2;', o(3, '@select', 5)) + db.cell(G, 1, 1, '4417', o(4, '@column', 5), 'look');
    [' code ', '------', ' 4417', '(1 row)'].forEach(function (q, j) { s += c.l(j + 1, q, o(4, L(4, '@answers', 0) + j * 60, 5, j === 2 ? ['4@seventeen'] : [])); });
    // one word is different
    s += db.tile(X[0] - 67, 112, 'SELECT key_code', o(5, '@asks', 0, ['5@asks']), 'new', Z) + c.q(0, 'SELECT key_code FROM booking WHERE number = 2;', o(5, '@asks'));
    s += V.p('<rect class="own" x="' + (G.X[2] + 8) + '" y="' + G.y + '" width="42" height="' + G.H + '" rx="12" fill="#fff" fill-opacity=".6" stroke="#B4553F" stroke-width="2.400" stroke-dasharray="8 7"/>', o(6, '@column', 7)) + V.ask(G.X[2] + 29, G.y + G.H / 2, o(6, '@column', 7), 16);
    s += c.l(1, V.rd('ERROR:') + '  column "key_code" does not exist', o(6, '@error', 0, ['6@error'])) + c.l(2, 'LINE 1: SELECT key_code FROM booking WHERE number = 2;', o(6, '@error+80')) + c.l(3, '               ^', o(6, '@error+80'));
    s += V.pill(818, 516, 'Postgres never guesses', 0, o(6, '@never', 7), 28);
    // the two names
    s += db.ringV({ X: G.X, cy: function () { return G.y + 25; }, rh: 50, ws: G.ws }, 0, 1, o(7, '@table')) + V.p(db.box(560, 470, 200, 62, 12, db.C['new']) + db.mono(660, 511, 'key_code', 29, db.C['new'][2], 'middle', 700) + text(660, 566, 'in the question', V.mid(23, '#E9EBEE')), o(7, '@question')) + V.p(db.box(910, 470, 200, 62, 12, db.C[0]) + db.mono(1010, 511, 'code', 29, db.C[0][2], 'middle', 700) + text(1010, 566, 'in the table', V.mid(23, '#E9EBEE')), o(7, '@table')) + V.p('<g class="own"><path d="M818,492 h34 M818,508 h34 M825,520 l20,-40" stroke="#F4A79A" stroke-width="5" stroke-linecap="round"/></g>', o(7, '@table'));
    return { s: s, dy: 0 };
  };

  S[4] = function () {
    var s = '', G = db.grid(864, 300, [140, 180], 3, { hh: 48, rh: 54, z: 25 }), AX = 336, AW = 404, AY = 236, D = k.tokd;
    // the phone, the app, the database
    s += V.phone(96, 236, '', '', o(1, 0, '2@two'), { w: 150, h: 220, head: 'Booking 2' }).replace(/<rect x="109" y="336"[^>]*>/, '') + [[2, '@two', '5@fails'], [6, 0, 0]].map(function (q) { return V.phone(96, 236, '4417', 'ok', o(q[0], q[1], q[2]), { w: 150, h: 220, head: 'Booking 2', z: 32 }); }).join('') + V.phone(96, 236, 'error', 'bad', o(5, '@fails', 6), { w: 150, h: 220, head: 'Booking 2', z: 30 }) + V.cx(171, 492, 'Phone of Frank', o(1, 0), 23);
    s += V.g('s4a', part(db.hl(AX, AY, AW, 220, 16) + '<rect class="sheet" x="' + AX + '" y="' + AY + '" width="' + AW + '" height="220" rx="16"/>' + k.known('wheelaway', AX + 38, AY + 38, 46) + text(AX + 74, AY + 47, 'The app Wheelaway', V.fz(25)), KP({ on: 0, now: ['2@app'] })) + V.p('<rect class="own" x="' + (AX + 14) + '" y="' + (AY + 74) + '" width="' + (AW - 28) + '" height="130" rx="12" fill="#191A1C"/>', o(1, '@app'))
      + V.p('<text class="mono ide" xml:space="preserve" x="' + (AX + 30) + '" y="' + (AY + 110) + '">' + D.k('SELECT') + '      ' + D.k('FROM') + ' booking</text><text class="mono ide" xml:space="preserve" x="' + (AX + 30) + '" y="' + (AY + 146) + '">' + D.k('WHERE') + ' number =</text>', o(2, '@question')) + V.p('<rect class="own" x="' + (AX + 111) + '" y="' + (AY + 89) + '" width="54" height="30" rx="7" fill="#2B4B86"/><text class="mono ide" x="' + (AX + 114) + '" y="' + (AY + 110) + '" style="fill:#fff;font-weight:700">code</text>', o(2, '@question'))
      + V.p('<text class="mono ide" x="' + (AX + 222) + '" y="' + (AY + 146) + '">' + D.p('%(number)s') + '</text>', o(2, '@question', '2@number')) + V.p('<rect class="own" x="' + (AX + 216) + '" y="' + (AY + 125) + '" width="28" height="30" rx="7" fill="#2F7D55"/><text class="mono ide" x="' + (AX + 224) + '" y="' + (AY + 146) + '" style="fill:#fff;font-weight:700">2</text>', o(2, '@number')) + V.p('<text class="mono ide" x="' + (AX + 30) + '" y="' + (AY + 184) + '">' + D.c('the code of the app') + '</text>', o(1, '@app')));
    s += t.ar('M262,330 H312', [326, 330], o(1, '@sends'), NAVY) + V.cx(292, 312, '2', o(1, '@number'), 26, '#1F3F86', 700) + V.cx(538, 492, 'On a server', o(1, '@server'), 23) + t.ar('M756,340 H840', [854, 340], o(2, '@puts'), NAVY) + V.cx(804, 322, 'asks', o(2, '@puts'), 22, V.MUT);
    [[2, '@two', '5@fails'], [6, 0, 0]].forEach(function (q) { s += t.ar('M850,410 H768', [754, 410], o(q[0], q[1], q[2]), '#3F8F5F', { a: 180 }) + V.cx(804, 442, '4417', o(q[0], q[1], q[2]), 24, V.OK, 700) + t.ar('M322,410 H276', [262, 410], o(q[0], q[1], q[2]), '#3F8F5F', { a: 180 }); });
    s += db.sheet(G, 'booking', o(0)) + db.head(G, 0, 'number', o(0)) + db.head(G, 1, 'code', o(0, 0, '5@change')) + db.head(G, 1, 'key_code', o(5, '@change', 6), 'bad') + db.head(G, 1, 'code', o(6, 0)) + db.vals(G, 0, ['1', '2', '3'], o(0)) + db.vals(G, 1, ['2093', '4417', '8850'], o(0)) + V.cx(1024, 550, 'Postgres', o(0), 23) + db.ringR(G, 1, o(2, '@two', 3));
    // one name, two places
    var CX = AX + 138, hx = G.cx(1), A = 'M' + CX + ',222 V170 Q' + CX + ',154 ' + (CX + 16) + ',154 H' + (hx - 16) + ' Q' + hx + ',154 ' + hx + ',170 V290';
    s += db.ringV({ X: G.X, cy: function () { return G.y + 24; }, rh: 48, ws: G.ws }, 0, 1, o(3, '@table', 5)) + V.p('<rect class="own" x="' + (AX + 105) + '" y="' + (AY + 83) + '" width="66" height="42" rx="11" fill="none" stroke="#4F8AEA" stroke-width="4.500"/>', o(3, '@app', 4));
    s += V.p('<path class="own" d="' + A.replace('222', '230') + '" fill="none" stroke="#4F8AEA" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 10"/>', o(3, '@app', 4)) + V.p('<path class="own" d="' + A.replace('222', '230') + '" fill="none" stroke="#4F8AEA" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 10"/>', o(6, 0)) + V.pill(749, 154, 'The same name', 'look', o(3, '@places', 4), 26) + V.pill(749, 154, 'One name, two places', 'look', o(6, '@one'), 30);
    s += V.pill(538, 176, 'Changes today', 0, o(4, '@moment', 5), 24) + V.pill(1024, 176, 'Changes next week', 0, o(4, '@moment+300', 5), 24);
    s += V.p('<path class="own" d="M' + CX + ',230 V170 Q' + CX + ',154 ' + (CX + 16) + ',154 H690 M810,154 H' + (hx - 16) + ' Q' + hx + ',154 ' + hx + ',170 V290" fill="none" stroke="#B4553F" stroke-width="4" stroke-linecap="round"/>', o(5, '@fails', 6)) + V.sign(749, 154, 1, o(5, '@fails', 6), 1.6) + V.cx(749, 600, 'The question asks for code, and the table has only key_code', o(5, '@fails', 6), 26, V.CLAY);
    s += V.cx(640, 600, 'The app and the table must agree', o(6, '@places'), 28);
    return { s: s, dy: 0, go: V.life(6, { s4a: [[0, 0], [4, '@each', { y: -14 }, 400], [4, '@each', { y: 0 }, 400, 300]] }) };
  };
})();
