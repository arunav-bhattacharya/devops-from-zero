/* Steps 2 to 5: the two shops, the week, the line that looks harmless, and the question to both places. The lines of the terminals are from the real run (redo/brief/runs/d48/film.log). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, O = k.gitops, G = k.git, X = k.X, tx = O.tx, mn = O.mn, NAVY = k.NAVY, D = k.tokd;
  var coin = function (x, y, a, real) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="27" fill="' + (real ? '#F0D9A2' : '#F3F5F9') + '" stroke="' + (real ? '#A8843F' : '#8794AE') + '" stroke-width="2.600"' + (real ? '' : ' stroke-dasharray="6 5"') + '/><circle cx="' + x + '" cy="' + y + '" r="20" fill="none" stroke="' + (real ? '#A8843F' : '#B4BDCD') + '" stroke-width="1.400"/></g>' + tx(x, y + 10, a, 27, 'middle', 750, real ? '#6E5218' : '#5B6B85'); };

  S[2] = function () {
    var s = '', Y = 154, H = 296, T = [344, 318], P = [736, 432], py = Y + 98;
    s += part('<rect class="hl" x="327" y="99" width="864" height="370" rx="26"/><rect class="own" x="334" y="106" width="850" height="356" rx="20" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.200"/>' + k.known('cluster', 362, 130, 32) + tx(386, 138, 'Cluster', 22, 0, 650), KP({ on: 6, now: ['6@cluster'], wait: '@cluster' }));
    s += t.who('Grace', 196, 330, 2.2, { on: 0, now: ['1@grace'] });
    s += X.shop('test', T[0], Y, T[1], H, { on: 1, now: ['2@test', '5@test'], wait: '@bookshop' }, { t: 'Test shop' }) + X.shop('prod', P[0], Y, P[1], H, { on: 1, now: ['3@production'], wait: '@two' });
    s += part('<g transform="translate(' + (T[0] + 14) + ' ' + (Y + 48) + ')">' + k.rack(T[1] - 28, H - 62, '', 'Server') + '</g><g transform="translate(' + (P[0] + 14) + ' ' + (Y + 48) + ')">' + k.rack(P[1] - 28, H - 62, '', 'Server') + '</g>', KP({ on: 6, now: [], wait: '@own' }));
    s += O.pods('t2', [{ x: T[0] + 95, y: py + 8, n: 'copy' }], { w: 128, h: 150, app: 'bookshop', use: { a: ['run'] } }, { on: 1, now: [], wait: '@bookshop' }) + O.pods('p2', [0, 1, 2].map(function (i) { return { x: P[0] + 33 + i * 124, y: py + 8, n: 'copy' }; }), { w: 118, h: 150, app: 'bookshop', use: { a: ['run'] } }, { on: 1, now: [], wait: '@two' });
    s += O.words(T[0] + T[1] - 14, Y + 32, 'Environment', { on: 4, wait: '@environment' }, { a: 'end', z: 22, w: 700, c: X.BLUE }) + O.words(P[0] + P[1] - 18, Y + 32, 'Environment', { on: 4, wait: '@environment' }, { a: 'end', z: 22, w: 700, c: X.BLUE });
    s += O.wire('M672,300 H708', [724, 300], { on: 5, wait: '@first' }, { w: 6, k: 1.9, c: O.C.ok }) + O.words(699, 270, 'Then', { on: 5, wait: '@first' }, { a: 'middle', z: 21 });
    s += t.who('Sam', 430, 576, 1.2, { on: 2, now: ['2@team'], wait: '@team' }, 0, 'Team') + part(coin(530, 526, '0', 0) + tx(570, 520, 'No real', 22) + tx(570, 547, 'money', 22), KP({ on: 2, now: ['2@real'], wait: '@order' }));
    s += X.bust('cu12', 860, 576, 1.2, 'Henry', { on: 3, now: ['3@henry'], wait: '@customers' }) + part(coin(960, 526, '€', 1) + tx(1000, 520, 'Real', 22) + tx(1000, 547, 'money', 22), KP({ on: 3, now: ['3@money'], wait: '@real' }));
    return { s: s, dy: 0, go: G.go(6, [O.podsLife('t2', 'a', []), O.podsLife('p2', 'aaa', [])]) };
  };

  S[3] = function () {
    var s = '', CX = [456, 662, 868, 1074], LY = 374, i, w = 132, h = 96, ty = 246, py = 520, sx = 190;
    s += X.shop('test', 340, 112, 844, 232, { on: 3, now: ['3@test'], wait: '@test' }, { t: 'Test shop' }) + X.shop('prod', 340, 414, 844, 232, { on: 7, now: ['7@production'], wait: '@production' });
    s += part('<path d="M340,' + LY + ' H1184 m-12,-8 l12,8 l-12,8" fill="none" stroke="#8794AE" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 1, now: [], wait: '@week' }));
    ['Monday', 'Tuesday', 'Wednesday', 'Thursday'].forEach(function (d, i) { var o = { on: i === 0 ? 1 : i === 1 ? 4 : i === 2 ? 4 : 7, now: [['1@monday'], [], ['5@wednesday'], ['7@thursday']][i], wait: i === 0 ? '@monday' : i === 3 ? '@thursday' : L(4, '@days', 0) + (i - 1) * 300 }, dw = k.tw2(d, 22, 650) + 28; s += part('<rect class="hl" x="' + (CX[i] - dw / 2 - 5) + '" y="' + (LY - 23) + '" width="' + (dw + 10) + '" height="46" rx="20"/><rect class="own" x="' + (CX[i] - dw / 2) + '" y="' + (LY - 18) + '" width="' + dw + '" height="36" rx="18" fill="#fff" stroke="#8794AE" stroke-width="2"/>' + tx(CX[i], LY + 8, d, 22, 'middle', 650), KP(o)); });
    s += X.machine(96, 112, 190, 200, { on: 1, now: ['2@machine', '5@built'], wait: '@built' });
    s += k.store('r3', 96, 336, 210, 310, 'Registry', { on: 3, now: ['3@registry'], wait: '@registry' }, { shelves: [500, 634] });
    // the program and all its files go into the machine
    s += [0, 1, 2].map(function (i) { return part('<g id="f3' + i + '">' + k.known('source', 0, 0, 34) + '</g>', { on: 2, off: 3, cls: 'keep' }); }).join('') + O.words(330, 204, 'All files in one package: an image', { on: 2, off: 3, wait: '@package' }, { z: 28, w: 700 });
    s += X.box('', sx + 11 - w / 2, 448 - h / 2, w, h, 'mon', { on: 6, now: [], wait: 0 }) + X.mov('m3', w, h, 'mon', '1.4.2', 0, { on: 1 }) + X.mov('mt3', w, h, 'mon', '1.4.2', 0, { on: 3 }) + X.mov('w3', w, h, 'wed', '1.4.2', 0, { on: 5 }) + X.mov('wp3', w, h, 'wed', '1.4.2', 0, { on: 7 });
    for (i = 0; i < 3; i++) s += part(k.tick(CX[i] - 78, 322) + tx(CX[i] - 56, 330, 'Voucher counted', 20, 0, 650, O.C.ok), KP({ on: 4, now: [], wait: L(4, i ? '@days' : '@three', 0) + (i ? (i - 1) * 300 : 0) }));
    s += part('<path d="M536,' + ty + ' H1160" stroke="' + X.KIND.mon[1] + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 16"/>', KP({ on: 4, now: [], wait: '@three' }));
    s += O.words(CX[2], 470, 'One line is new', { on: 5, off: 7, wait: '@line' }, { a: 'middle', z: 24 }) + O.words(CX[2], 504, 'The same name', { on: 6, off: 7, wait: '@same' }, { a: 'middle', z: 22, c: X.BLUE });
    s += part(X.stkD(CX[2], 550, '1.4.2', 28), KP({ on: 6, off: 7, now: [], wait: '@name' }));
    var mach = [191, 204, 0], sh1 = [sx + 11, 448, 1], sh2 = [sx + 11, 582, 1], fl = [0, 1, 2].map(function (i) { return G.track('f3' + i, [320, 160 + i * 40, 0], [[2, '@program', [320, 150 + i * 46, 1], 200], [2, '@files', [191, 204, 0], 700]]); });
    return { s: s, dy: 0, go: G.go(7, fl.concat([G.track('m3', mach, [[1, '@version', [191, 204, 1], 260], [3, '@registry', sh1, 800], [6, '@name+500', [sh1[0], sh1[1], 0], 400]]), G.track('mt3', [sh1[0], sh1[1], 0], [[3, '@there', [sh1[0], sh1[1], 1], 60], [3, '@there+80', [CX[0], ty, 1], 900]]), G.track('w3', mach, [[5, '@built', [191, 204, 1], 260], [6, '@name', sh2, 800]]), G.track('wp3', [sh2[0], sh2[1], 0], [[7, '@production', [sh2[0], sh2[1], 1], 60], [7, '@production+80', [CX[3], py, 1], 900]])])) };
  };

  S[4] = function () {
    var s = '', o = { on: 0, now: [] }, Y = 330, word = function (x, w, q, c, o, cap) { return k.field(x, Y, w, 112, o, { c: '#fff' }) + part(tx(x + w / 2, Y + 36, cap, 21, 'middle', 600, O.C.mut) + mn(x + w / 2, Y + 84, q, 34, 'middle', 700, c), KP(Object.assign({}, o, { now: [] }))); };
    s += k.edit(96, 104, 640, 200, 'shop.py', [[7, 'VOUCHERS = [' + D.s('"BOOK10"') + ']', { now: ['1@list', '4@list'] }, '', 0], ['', '...', {}, '', 1], [13, 'code = code.lower()', { on: 1, now: ['2@line', '3@line'], wait: '@line' }, 'add', 2], [14, D.k('if') + ' code ' + D.k('in') + ' VOUCHERS:', { now: ['4@looks'] }, '', 3]], o, { pitch: 32 });
    s += k.duoI('settings', 760, 104, 424, 'Capital letters', 'The list has BOOK10', { on: 1, now: ['1@word'], wait: '@word' }, {}, { on: 1, wait: '@capital' }) + k.duoI('source', 760, 210, 424, 'The new line', 'Each letter gets small', { on: 2, now: ['2@line'], wait: '@line' }, {}, { on: 2, wait: '@makes' });
    s += word(96, 230, 'book10', 0, { on: 2, off: 3, now: ['2@type'], wait: '@type' }, 'Some type') + word(96, 230, 'BOOK10', '#3F66B0', { on: 3, now: ['3@henry'], wait: '@henry' }, 'Henry types');
    s += O.wire('M334,' + (Y + 56) + ' H362', [378, Y + 56], { on: 2, wait: '@line' }) + part('<rect class="hl" x="379" y="' + (Y - 7) + '" width="204" height="126" rx="23"/><rect class="own" x="386" y="' + Y + '" width="190" height="112" rx="17" fill="#E3F1E7" stroke="#6FAF86" stroke-width="2"/>' + tx(481, Y + 48, 'The new line', 22, 'middle', 650) + tx(481, Y + 80, 'Big to small', 22, 'middle'), KP({ on: 2, now: ['2@small', '3@line'], wait: '@line' }));
    s += O.wire('M584,' + (Y + 56) + ' H612', [628, Y + 56], { on: 2, wait: '@small' }) + word(636, 210, 'book10', 0, { on: 2, now: ['3@small', '4@word'], wait: '@small' }, 'The shop has');
    s += X.sign(900, Y + 56, 60, '!', { on: 4, wait: '@finds' }, X.BAD) + word(954, 230, 'BOOK10', '#3F66B0', { on: 4, now: ['4@list'], wait: '@list' }, 'The list has');
    s += X.res(96, 478, 380, 0, { on: 5, now: ['5@full'], wait: '@full' }, 100) + k.duoI('log', 500, 481, 684, 'No error', 'For the shop, this is only a wrong voucher', { on: 5, now: ['5@error'], wait: '@error' }, {}, { on: 5, wait: '@customers' });
    s += part(k.known('test', 124, 618, 40) + tx(156, 626, 'One order in the test shop finds it', 23, 0, 650), KP({ on: 6, now: ['6@order'], wait: '@order' })) + O.words(640, 626, 'But the test shop never had this line', { on: 6, wait: '@never' }, { z: 23, c: '#8E3A26' });
    return { s: s, dy: 0 };
  };

  // the two boxes, one in each shop: the same sticker, different numbers
  X.pair = function (Y, H, kinds, o1, o2, f) {
    var s = '', w = 300, h = H - 66; f = f || {};
    s += X.shop('test', 96, Y, 440, H, o1, { t: 'Test shop' }) + X.shop('prod', 744, Y, 440, H, o2) + X.box('', 166, Y + 52, w, h, kinds[0], o1, f.a) + X.box('', 814, Y + 52, w, h, kinds[1], o2, f.b); return s;
  };
  S[5] = function () {
    k.dir = 'bookshop-places';
    var s = '', Y = 398, H = 248, one = function (n, w, now) { return { on: n, now: now || [], wait: w }; }, row = function (a, d, i, w, n3) { var y = 104 + 64 + i * 30, q = 108; return t.cmd(q, y, 1064, a + '    localhost:5001/bookshop:1.4.2   ' + d, one(1, w, n3)); };
    s += t.term(96, 104, 1088, 280, 'Grace’s terminal: branch main', { on: 0, now: [] }) + k.lines(96, 104, 1088, [['$ kubectl get pods -A -l app=bookshop \\', one(1, '@asks', ['1@asks'])], ['  -o "custom-columns=PLACE:.metadata.namespace,\\', one(1, '@asks', ['1@columns'])], ['IMAGE:.spec.containers[0].image,\\', one(1, '@asks', ['1@columns'])], ['IMAGE ID:.status.containerStatuses[0].imageID"', one(1, '@asks', ['1@columns'])], ['PLACE   IMAGE                           IMAGE ID', one(1, '@columns')]], 30);
    s += row('prod', k.ORA('sha256:92390b...'), 5, '@columns') + row('test', k.VIO('sha256:6bb11f...'), 6, '@columns') + O.words(860, 325, 'Three equal rows: 3 copies', { on: 2, wait: '@prod' }, { z: 21, c: '#A9B0BD' });
    [[112, 74, 2, '@place'], [208, 370, 3, '@name'], [592, 212, 5, '@number']].forEach(function (q) { s += part('<rect class="own" x="' + q[0] + '" y="272" width="' + q[1] + '" height="94" rx="8" fill="none" stroke="#6FA0F2" stroke-width="3"/>', KP({ on: q[2], off: q[2] + 1, now: [], wait: q[3] })); });
    s += X.pair(Y, H, ['mon', 'wed'], { on: 2, now: [], wait: '@place' }, { on: 2, now: [], wait: '@production' });
    s += X.stk('', 316, Y + 92, '1.4.2', { on: 3, now: ['3@tag', '4@both'], wait: '@tag' }, 28) + X.stk('', 964, Y + 92, '1.4.2', { on: 3, now: ['3@tag', '4@both'], wait: '@tag' }, 28);
    s += X.sign(640, Y + 92, 56, '=', { on: 4, wait: '@both' }, X.BLUE) + O.words(640, Y + 34, 'Tag', { on: 3, wait: '@tag' }, { a: 'middle', z: 23 });
    var num = function (x, q, w) { return part('<rect class="hl" x="' + (x - 126) + '" y="' + (Y + 158) + '" width="252" height="54" rx="10"/><g class="own"><rect x="' + (x - 120) + '" y="' + (Y + 164) + '" width="240" height="42" rx="6" fill="#F2E3CC" stroke="#8A6A48" stroke-width="1.800"/></g>' + mn(x, Y + 193, q, 23, 'middle', 700, '#4A2E1A'), KP({ on: 5, now: ['5@number', '6@numbers'], wait: w })); };
    s += num(316, 'sha256:6bb11f...', '@number') + num(964, 'sha256:92390b...', '@content') + X.sign(640, Y + 185, 56, '!', { on: 6, wait: '@different' }, X.BAD) + O.words(640, Y + 238, 'Two programs', { on: 6, wait: '@programs' }, { a: 'middle', z: 22, c: '#8E3A26' });
    return { s: s, dy: 0 };
  };
})();
