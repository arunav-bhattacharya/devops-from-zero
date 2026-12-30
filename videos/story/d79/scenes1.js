/* Steps 2 to 4: the order button, the two copies on their servers, the split brain as a "what if", and the list of the work. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, V = k.V79, db = k.db, o = V.o;
  // a copy on its server: the frame, the cylinder is its sign, the table inside. Places of steps 2 and 3
  var W = 340, H = 250, X = 844, Y1 = 96, Y2 = 390;

  S[2] = function () {
    var s = '', T = {}, tb = function (y, q, f) { return V.tab(X + 112, y + 58, V.R3, q, Object.assign({ rh: 36, hh: 36, z: 20 }, f)); }, cyl = function (y, q) { return db.cyl(X + 18, y + 84, 78, 100, '', q); };
    s += V.who('Kate', 330, 440, 3.1, 'Kate, engineer', o(1, 0, 2, ['1@kate'])) + V.sheet(600, 240, 460, 190, k.known('tea', 690, 335, 104) + text(764, 328, 'Teashop', V.fz(42, 0, 700)) + text(764, 370, 'an online shop for tea', V.fz(25, V.MUT, 600)), o(1, '@teashop', 2, ['1@teashop']));
    s += V.phone(96, 176, 220, 330, o(2), k.known('tea', 206, 316, 84) + text(206, 400, 'Assam', V.mid(28, 0, 700)) + V.btn(122, 434, 168, 'Order'));
    s += V.p('<circle class="own" cx="206" cy="456" r="34" fill="#4F8AEA" fill-opacity=".25" stroke="#2F6FD8" stroke-width="3"/>', o(2, '@tap', 3));
    s += V.prog(400, 300, 260, 92, 'browser', 'The shop', 'a program', o(2, '@shop', 0, ['2@shop'])) + V.arr('M322,346 H382', [396, 346], o(2, '@shop'), NAVY, { w: 4 });
    s += db.cyl(X + 70, 200, 200, 236, 'Database', o(2, '@database', 3, ['2@database'])) + V.arr('M666,346 H890', [906, 346], o(2, '@gives', 3), NAVY, { w: 4 }) + V.cx(1014, 480, 'It keeps data', o(2, '@keeps', 3), 28);
    // Postgres on its server
    s += V.box(X, Y1, W, H, 'Database', o(3, 0, '4@two'), { kind: 'server' }) + V.box(X, Y1, W, H, 'First copy', o(4, '@two', '6@died'), { kind: 'server' }) + V.box(X, Y1, W, H, 'First copy', o(6, '@died'), { kind: 'server', bad: 1, off: 1 });
    s += cyl(Y1, o(3)) + V.cx(X + 57, Y1 + 212, 'Postgres', o(3), 20);
    var A = tb(Y1, o(3, '@table', 0)); s += A.s + db.ringR(A.G, 1, o(3, '@row', 4));
    s += V.arr('M666,330 H748 V219 H824', [838, 219], o(3), NAVY, { w: 4 });
    s += V.g('a2', V.chipD('Rooibos', 0, 24)); T.a2 = [[500, 260, 0], [4, '@orders', { o: 1 }, 100, -300], [4, '@orders', { x: 746 }, 300], [4, '@orders', { y: 219 }, 200], [4, '@orders', { x: 900 }, 260], [4, '@orders', { o: 0 }, 100]];
    s += V.box(X, Y2, W, H, 'Second copy', o(4, '@two'), { kind: 'server', pale: 1 }) + cyl(Y2, o(5, '@second')) + V.cx(X + 57, Y2 + 212, 'waits', o(5, '@waits'), 20);
    var C = tb(Y2, o(5, '@copy')); s += C.s + V.arr('M1014,346 V374', [1014, 388], o(5, '@copy', '6@died'), NAVY, { a: 90, w: 4 });
    // the disk dies, and the shop still asks this server
    s += V.pill(746, 156, 'Disk: dead', 'bad', o(6, '@died'), 24);
    s += V.g('b2', V.chipD('new order', 0, 24)); T.b2 = [[500, 260, 0], [6, '@asked', { o: 1 }, 100, -300], [6, '@asked', { x: 746 }, 360], [6, '@asked', { y: 219 }, 260]];
    s += V.pill(530, 430, 'No answer', 'bad', o(6, '@answer'), 26);
    s += V.p('<path class="own" d="M666,362 H748 V500 H830" fill="none" stroke="#8D97A8" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/>', o(7, '@way')) + V.ask(748, 442, o(7, '@way'), 22) + V.pill(X + 218, Y2 + 225, 'Three orders: safe', 'ok', o(7, '@safe'), 20);
    return { s: s, dy: 0, go: V.life(7, T) };
  };

  // step 3: a "what if". Two customers, two copies, the same number
  S[3] = function () {
    var s = '', T = {}, BX = [330, 784], BW = 400, BY = 148, BH = 330, tab = function (i, q) { return V.tab(BX[i] + 60, BY + 62, V.R3, q, { n: 4, rh: 46, hh: 40, z: 26, ws: [120, 160], wide: 1 }); }, A = tab(0, o(1)), B = tab(1, o(1));
    s += V.who('Kate', 190, 330, 1.7, 'Kate', o(1, 0, 3)) ;
    s += V.box(BX[0], BY, BW, BH, 'First copy', o(1, 0, '2@restart'), { kind: 'server', off: 1 }) + V.box(BX[0], BY, BW, BH, 'First copy', o(2, '@restart', '7@old'), { kind: 'server' }) + V.box(BX[0], BY, BW, BH, 'First copy', o(7, '@old'), { kind: 'server', off: 1 }) + V.box(BX[1], BY, BW, BH, 'Second copy', o(1), { kind: 'server' });
    s += A.s + B.s + V.pill(BX[1] + 200, 534, 'Take the orders now?', 0, o(1, '@take', 2), 26) + V.sign(BX[0] + BW, BY, 1, o(1, 0, '2@again'), 1.3);
    s += V.pill(530, 534, 'It can come back', 'bad', o(2, '@back', 3), 26);
    s += V.pill(640, 112, 'What if ...', 0, o(3, 0, 7), 24);
    // two customers
    var ph = function (y, tea, q, id) { return V.phone(96, y, 190, 150, q, text(191, y + 104, tea, V.mid(26, 0, 700)) + text(191, y + 132, 'order', V.mid(20, V.MUT, 600)), 'Teashop'); };
    s += ph(148, 'Sencha', o(3, '@customers', 7)) + ph(328, 'Rooibos', o(3, '@customers', 7));
    s += V.g('c3a', V.chipD('Sencha', 0, 24)) + V.g('c3b', V.chipD('Rooibos', 0, 24)); T.c3a = [[191, 240, 0], [4, '@four', { o: 1 }, 80, -200], [4, '@four', { x: 530, y: 418 }, 700], [4, '@four', { o: 0 }, 100]]; T.c3b = [[191, 420, 0], [4, '@sencha', { o: 1 }, 80, 200], [4, '@sencha', { x: 540, y: 520 }, 420], [4, '@sencha', { x: 984, y: 418 }, 420], [4, '@sencha', { o: 0 }, 100]];
    s += V.row(A.G, 3, ['5004', 'Sencha'], o(4, '@sencha', '5@different')) + V.row(B.G, 3, ['5004', 'Rooibos'], o(4, '@rooibos', '5@different')) + V.row(A.G, 3, ['5004', 'Sencha'], o(5, '@different', '7'), 'bad') + V.row(B.G, 3, ['5004', 'Rooibos'], o(5, '@different', '7'), 'bad');
    s += V.pill(757, 534, 'The same number, two different orders', 'bad', o(5, '@order', 6), 26);
    s += V.pill(757, 534, 'Split brain', 'bad', o(6, '@split', 7), 38) + V.cx(757, 600, 'A person must repair it, order by order', o(6, '@person', 7), 26);
    // the switch
    s += V.p(V.switchD(530, 540, 1.5, 0), o(7, '@old')) + V.tx(612, 550, 'It must stay off', o(7, '@off'), 28) + V.ask(436, 540, o(7, '@old+300'), 22) + V.who('Peter', 190, 330, 1.7, 'Peter', o(7, '@peter', 0, ['7@peter'])) + V.pill(191, 420, 'He knows how', 0, o(7, '@knew'), 22);
    return { s: s, dy: 0, go: V.life(7, T) };
  };

  V.WORK = [['node', 'The machine'], ['disk', 'The disk'], ['restart', 'The updates'], ['w79moon', 'A copy each night'], ['database', 'The second copy'], ['w79clock', 'The change to it']];
  S[4] = function () {
    var s = '', T = {}, X = 96, W = 470, RY = function (i) { return 176 + i * 76; }, at = [[2, '@machine'], [3, '@disk'], [4, '@updates'], [5, '@copy'], [6, '@second'], [6, '@change']], CX = 890, big = function (i, inner, off) { return V.sheet(620, 150, 564, 440, inner, o(at[i][0], at[i][1], off)); };
    s += V.p('<rect class="sheet" x="' + X + '" y="96" width="' + W + '" height="546" rx="14"/>' + text(X + 28, 140, 'The work of a database', V.fz(29, V.BLUE, 700)), o(1, '@list'));
    s += V.who('Kate', CX, 470, 3, 'Kate, on Monday', o(1, 0, 2, ['1@kate']));
    V.WORK.forEach(function (q, i) { s += V.p('<path class="own" d="M' + (X + 20) + ',' + (RY(i) - 16) + ' H' + (X + W - 20) + '" stroke="#D5DEEC" stroke-width="1.500"/>' + db.hl(X + 14, RY(i) - 10, W - 28, 64, 10) + k.known(q[0], X + 52, RY(i) + 22, 44) + text(X + 92, RY(i) + 31, q[1], V.fz(28, 0, 700)), o(at[i][0], at[i][1], 0, [at[i][0] + at[i][1]])); });
    // 1 the machine: a part breaks, a new one comes
    s += V.p('<g transform="translate(700 230)">' + k.rack(400, 250, '') + '</g>', o(2, '@machine', 3)) + V.g('p4a', V.partD('#8D97A8', 1)) + V.g('p4b', V.partD('#3F8F5F'));
    T.p4a = [[900, 372, 0], [2, '@machine', { o: 1 }, 60], [2, '@breaks', { y: 372 }, 60], [2, '@somebody', { x: 1130, y: 560, o: 0 }, 420], [3, 0, { o: 0 }, 10]]; T.p4b = [[640, 180, 0], [2, '@bring', { o: 1 }, 80], [2, '@bring', { x: 900, y: 372 }, 700], [3, 0, { o: 0 }, 100]];
    s += V.sign(985, 330, 1, o(2, '@breaks', '2@somebody'), 1.5) + V.sign(985, 330, 0, o(2, '@new', 3), 1.5);
    // 2 the disk fills up
    s += V.diskF('d4', 760, 170, 280, 330, o(3, '@disk', 4)); T.d4 = [[0, 210], [3, '@order', { y: 90 }, 900], [3, '@full', { y: 0 }, 700]];
    s += V.pill(900, 560, 'Full: no new order', 'bad', o(3, '@cannot', 4), 28);
    // 3 a small new version
    s += V.p(k.known('postgres', 900, 290, 150), o(4, '@postgres', 5)) + V.pill(810, 450, '18.1', 0, o(4, '@faults', 5), 32) + V.arr('M866,450 H916', [932, 450], o(4, '@new', 5), NAVY, { w: 5 }) + V.pill(990, 450, '18.2', 'ok', o(4, '@new', 5), 32) + V.pill(900, 536, 'Example: the repair of a fault', 0, o(4, '@repair', 5), 24);
    // 4 a copy each night
    s += V.p(k.known('w79moon', 760, 290, 120) + k.known('backup', 1040, 290, 120), o(5, '@copy', 6)) + V.arr('M836,290 H952', [968, 290], o(5, '@copy', 6), NAVY, { w: 5 }) + V.sheet(700, 430, 400, 64, text(900, 471, '5002&#160;&#160; Sencha', V.mid(27, V.CLAY, 700)) + '<path class="own" d="M770,463 H1030" stroke="#B4553F" stroke-width="3.500"/>', o(5, '@deletes', 6), 'bad') + V.cx(900, 540, 'deleted by mistake', o(5, '@mistake', 6), 25);
    // 5, 6 the second copy, and the change to it
    s += db.cyl(660, 230, 180, 210, 'First', o(6, 0, '6@dies')) + V.p('<g opacity=".45">' + db.cyl(660, 230, 180, 210, 'First', { on: 6 }).replace(/<g class="part[^>]*>/, '<g>') + '</g>', o(6, '@dies', 7)) + V.sign(840, 240, 1, o(6, '@dies', 7), 1.5) + db.cyl(970, 230, 180, 210, 'Second', o(6, '@second', 7, ['6@second']));
    s += V.arr('M750,474 V530 H1060 V474', [1060, 456], o(6, '@change', 7), '#B4553F', { a: -90, w: 5, dash: '10 9' }) + V.p('<g class="own"><circle cx="905" cy="530" r="26" fill="#B4553F" stroke="#fff" stroke-width="3"/><text x="905" y="542" text-anchor="middle" style="font-size:34px;font-weight:700;fill:#fff">?</text></g>', o(6, '@change', 7));
    // 7 not about tea
    s += V.g('t4', k.known('tea', 0, 0, 96)); T.t4 = [[1120, 220, 0], [7, '@tea', { o: 1 }, 80, -900], [7, '@tea', { x: 628, y: 250 }, 420], [7, '@tea', { y: 560 }, 700], [7, '@shop', { x: 700, y: 210, s: .8 }, 500]];
    s += V.p(text(770, 222, 'Teashop', V.fz(34, 0, 700)), o(7, L(7, '@shop', 0) + 500)) + [['w79book', 'A shop for books', '@books'], ['w79shoe', 'A shop for shoes', '@same']].map(function (q, i) { return V.p(k.known(q[0], 700, 340 + i * 130, 76) + text(770, 352 + i * 130, q[1], V.fz(34, 0, 700)), o(7, q[2])); }).join('') + V.pill(880, 580, 'The same list', 'look', o(7, '@same'), 30);
    return { s: s, dy: 0, go: V.life(7, T) };
  };
})();
