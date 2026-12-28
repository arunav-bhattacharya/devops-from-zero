/* Steps 15 to 20: who can open the box, role and binding, the name of a program, the helper, the way around the role, the rule from it. */
(function () {
  var k = KIT, S = k.S, t = k.work, L = k.when, Z = k.d64, O = Z.O, C = Z.C, tx = Z.tx, mn = Z.mn, D = k.tokd, NEW6 = 'ae38d2••••';
  // two ends of a string, with a point at each end
  var str = function (d, a, b, o) { return Z.p(Z.ln(d, '#6D7F52', 4) + Z.dotAt(a[0], a[1], '#6D7F52', 7) + Z.dotAt(b[0], b[1], '#6D7F52', 7), o); };

  S[15] = function () {
    var s = '', CX = 560, CW = 624, RX = CX + 24, RW = CW - 48, who = [['daniel', 160], ['helper', 306], ['two', 452]];
    s += Z.room(CX, 112, CW, 528, 'cluster', 'Cluster', O(0, 0, { n: ['1@cluster'] }));
    s += Z.p(Z.R(RX, 176, RW, 440, 18, '#fff', '#687488', 2.6, '11 8') + k.known('namespace', RX + 34, 210, 36) + tx(RX + 62, 219, 'Namespace shop', 24, 0, 700), O(6, '@namespace')) + Z.t(RX + RW - 24, 218, 'one room', O(6, '@room'), 23, 'end', 600, C.MUT);
    s += Z.box(RX + 24, 280, 250, 118, O(0, 0, { n: ['1@box'] })) + Z.p(Z.pillArt(RX + 149, 362, NEW6, 'new', 20), O(0, 0));
    s += Z.sheet(RX + 306, 254, 246, 200, k.known('pod', RX + 338, 286, 34) + tx(RX + 362, 295, 'Pods', 23, 0, 650) + mn(RX + 330, 346, 'shop', 23) + mn(RX + 330, 390, 'shop', 23), O(0, 0, { n: ['4@names'] }));
    // everybody can do all things
    who.forEach(function (q, i) { s += Z.face(q[0], q[1], 400, 2, O(1, i ? '@people' : 0, { off: 3 }), {}, ['Daniel', 'A helper', 'A colleague'][i]); });
    s += Z.ask(RX + 149, 456, 30, O(1, '@who', { off: '2@all' }), C.SAND) + Z.whatif(306, 160, O(2, 0, { off: 3 })) + Z.p(Z.ln('M150,470 V540 H730 V416 M306,470 V540 M452,470 V540', C.BAD, 4), O(2, '@all', { off: 3 })) + Z.p(k.xmark(730, 540), O(2, '@wrong', { off: 3 })) + Z.word(306, 580, 'Each of them can do all things', 'bad', O(2, '@all', { off: 3 }), 24);
    // the sheet
    s += Z.face('helper', 190, 420, 2.2, O(4, 0, { off: 7 }), {}, 'One person');
    s += Z.hole(286, 240, 240, 210, 'Nothing', O(3, '@nothing', { off: '3@write' }));
    s += Z.role(286, 180, 240, 'role', 'Role', [['list Pods', O(3, '@list', { off: 7, h: 1 })], ['make Pods', O(5, '@permitted', { off: 7 })], ['delete Pods', O(5, L(5, '@permitted', 0) + 250, { off: 7 })]], O(3, '@write', { off: 7, n: ['5@list'] }), { h: 200, head: O(5, '@role', { off: 7 }) });
    s += t.ar('M534,216 C640,150 990,140 996,228', [997, 242], O(4, '@names', { off: 6 }), C.OK, { a: 88 }) + Z.p(k.tick(RX + 306 + 222, 278), O(4, '@names', { off: 7 }));
    s += Z.word(RX + 149, 440, 'Closed', '', O(4, '@more', { off: 7 }), 23);
    s += Z.sheet(96, 540, 440, 96, tx(120, 580, 'It counts only in this room', 25, 0, 650) + tx(120, 614, 'and not in the next one', 23, 0, 600, C.MUT), O(6, '@only', { off: 7 }));
    s += Z.role(130, 200, 360, 'role', 'Role', [], O(7, 0), { h: 200 }) + Z.t(310, 316, 'No line for Secrets', O(7, '@no'), 25, 'middle', 650) + Z.word(310, 460, 'Forbidden', 'bad', O(7, '@forbidden'), 32) + Z.p(k.xmark(RX + 149, 446), O(7, '@forbidden')) + Z.p(Z.ln('M400,460 C520,460 610,480 ' + (RX + 126) + ',450', C.BAD, 4, '9 8'), O(7, '@forbidden'));
    return { s: s, dy: 0 };
  };

  S[16] = function () {
    k.dir = 'access'; var s = '', PX = 96, BX = 440, RX = 850, BW = 330, RW = 334;
    s += Z.role(RX, 150, RW, 'role', 'Role: pod-starter', [['make Pods', O(0, 0)], ['list Pods', O(0, 0)], ['delete Pods', O(0, 0)]], O(0, 0, { n: ['1@role', '6@roles'] }));
    s += Z.word(RX + RW / 2, 388, 'What', '', O(1, '@what', { n: [] }), 26) + Z.p(k.known('person', 200, 220, 84, { state: 'off' }) + tx(200, 300, 'Who?', 28, 'middle', 700, C.MUT), O(1, '@who', { off: 2 }));
    s += Z.sheet(PX, 150, 230, 88, k.known('person', PX + 46, 194, 54, { c: '#8A7A4E' }) + tx(PX + 84, 203, 'The helper', 25, 0, 650), O(2, '@helper')) + Z.sheet(PX, 266, 230, 88, k.known('person', PX + 46, 310, 54, { c: '#7C5E8C' }) + tx(PX + 84, 319, 'A colleague', 25, 0, 650), O(4, '@ten'));
    s += Z.role(BX, 150, BW, 'rolebinding', 'Role binding', [['Who: helper', O(2, '@helper')], ['Role: pod-starter', O(2, '@role')]], O(2, '@line', { off: '5@cut', h: 1, n: ['3@binding'] }), { head: O(3, '@role', { off: '5@cut' }), c: '#7C8A50' });
    s += str('M' + (PX + 230) + ',194 H' + BX, [PX + 230, 194], [BX, 194], O(3, '@ties', { off: '5@cut' })) + str('M' + (BX + BW) + ',194 H' + RX, [BX + BW, 194], [RX, 194], O(3, '@ties', { off: '5@cut' }));
    s += str('M' + (PX + 230) + ',310 C420,340 420,378 520,378 H740 C810,378 800,300 ' + RX + ',300', [PX + 230, 310], [RX, 300], O(4, '@same')) + Z.p(k.known('rolebinding', 605, 378, 48), O(4, '@same'));
    s += Z.hole(BX, 150, BW, 160, 'This binding is cut', O(5, '@cut')) + Z.word(PX + 115, 124, 'Leaves', '', O(5, '@leaves', { off: 6 }), 22) + Z.p(k.tick(RX + RW - 24, 178), O(5, '@only', { off: 6 }));
    s += Z.t(605, 136, 'An example', O(0, 0, { off: 7 }), 23, 'middle', 600, C.MUT);
    s = Z.g('u16', s);      // the upper half stands lower until RBAC comes
    ['Role', 'Based', 'Access', 'Control'].forEach(function (q, i) { var x = 340 + i * 214; s += Z.sheet(x, 470, 202, 150, tx(x + 101, 556, q[0], 78, 'middle', 750, C.NAVY) + tx(x + 101, 602, ['role', '-based', 'access', 'control'][i], 26, 'middle', 650), O(6, ['@role', '@based', '@access', '@control'][i], { off: 7 })); });
    s += Z.p(tx(96, 560, 'RBAC', 58, 0, 750, C.NAVY), O(6, '@rbac', { off: 7 }));
    var T = Z.term(96, 460, 760, 172, 'Terminal of Daniel', O(7, 0)); s += T.s + T.l(0, '$ kubectl auth can-i get secrets -n shop', O(7, '@daniel', { h: 1 })) + T.l(1, Z.gd('yes'), O(7, '@yes', { h: 1 }));
    s += Z.sheet(886, 460, 298, 172, k.known('person', 936, 546, 72, { c: '#4F8088' }) + tx(986, 536, 'Daniel', 28, 0, 700) + tx(986, 572, 'administrator', 24, 0, 600), O(7, '@administrator', { h: 1 }));
    return { s: s, dy: 0, go: Z.each(7, function (n, mv) { var a = L(6, '@roles', 0) - 100; if (mv && n === 6) Z.go('u16', mv, [[0, [0, 90]], [a, [0, 90]], [a + 600, [0, 0]]]); else k.fly('u16', false, [[0, [0, n < 6 ? 90 : 0], 1]]); }) };
  };

  S[17] = function () {
    var s = '', CX = 470, CW = 714, DX = 516, ey = 246;
    s += Z.room(CX, 112, CW, 528, 'cluster', 'Cluster', O(0, 0)) + Z.sheet(DX - 90, 196, 150, 100, k.known('api', DX - 15, 232, 54) + tx(DX - 15, 284, 'Entrance', 22, 'middle', 650), O(0, 0, { n: ['1@orders'] }));
    s += Z.sheet(96, 112, 236, 92, k.known('person', 146, 158, 54) + tx(186, 167, 'People', 25, 0, 650), O(1, '@people')) + Z.sheet(96, 224, 236, 92, k.known('pipeline', 146, 270, 54) + tx(186, 279, 'A pipeline', 25, 0, 650), O(1, '@pipeline', { h: 1 }));
    s += t.ar('M340,158 C380,158 380,232 408,232', [420, 234], O(1, '@people'), '#4F7DB8') + t.ar('M340,270 C380,270 380,256 408,256', [420, 254], O(1, '@pipeline'), '#4F7DB8');
    s += Z.word(214, 350, 'Start a new version', '', O(1, '@start', { off: 3 }), 22);
    // the name card
    s += Z.p('<g>' + Z.hl(96, 400, 330, 130, 16) + Z.R(96, 400, 330, 130, 16, '#EEF4EE', '#5C7A64', 2.6) + Z.R(231, 390, 60, 18, 7, '#8FA2BF', '#5F7393', 2) + k.known('serviceaccount', 146, 466, 62) + tx(192, 456, 'Service account', 23, 0, 600, C.MUT) + tx(192, 494, 'shop', 32, 0, 700) + '</g>', O(2, '@name', { n: ['2@account'] }));
    s += Z.t(261, 566, 'The name of a program', O(2, '@program'), 24, 'middle', 650);
    s += Z.pod(690, 172, 470, 436, 'shop', O(3, '@pod', { h: 1 })) + Z.p(k.crate(716, 244, 418, 92, 'One running copy', { sign: 'greenleaf' }), O(3, '@running'));
    s += Z.p(Z.R(716, 360, 200, 84, 12, '#EEF4EE', '#5C7A64', 2.4) + k.known('serviceaccount', 752, 402, 44) + tx(784, 411, 'shop', 25, 0, 700), O(3, '@one', { n: [] })) + Z.p(Z.ln('M430,470 C560,500 620,420 706,404', '#5C7A64', 3, '8 8'), O(3, '@one', { off: 4 }));
    s += Z.p(Z.ln('M690,236 H590', '#4F7DB8', 4, '9 8'), O(4, '@shop', { off: '4@no' })) + Z.ask(632, 200, 22, O(4, '@orders', { off: '4@no' }), C.SAND) + Z.p(k.known('greenleaf', 760, 548, 54) + tx(798, 557, 'It only sells plants', 25, 0, 650), O(4, '@sells', { off: 6 }));
    s += Z.hole(940, 360, 194, 84, 'No token', O(5, '@token')) + Z.word(815, 478, 'No role', 'ok', O(5, '@role'), 23) + Z.word(1037, 478, 'Nothing to steal', 'ok', O(6, '@name'), 21);
    s += Z.sheet(96, 590, 330, 50, tx(261, 623, 'A token proves the name', 23, 'middle', 650), O(5, '@proves'));
    s += Z.p(k.ident.strangerArt(770, 548, .98) + tx(836, 556, 'No orders with its name', 24, 0, 650, C.OKT), O(6, '@stranger')) + Z.p(Z.ln('M690,236 H590', '#A9B3C4', 4, '9 8') + k.known('guardrail', 640, 236, 38), O(6, '@cannot'));
    return { s: s, dy: 0 };
  };

  var HY = function (i) { return [[7, 'rules:'], [8, '  - ' + Z.y('apiGroups', '[' + Z.a('""') + ']')], [9, '    ' + Z.y('resources', Z.a('[pods, pods/log]'))], [10, '    ' + Z.y('verbs', Z.a('[get, list, watch, create, delete]'))]][i]; };

  S[18] = function () {
    k.dir = 'access'; var s = '', I = Z.ide(96, 112, 646, 218, 'helper.yaml', O(2, 0)), T = Z.term(96, 352, 1088, 290, 'Terminal of Daniel', O(2, 0)), i;
    s += Z.face('helper', 300, 520, 4, O(1, 0, { off: 2 })) + k.duoI('pod', 480, 300, 420, 'The job of the helper', 'Start Pods for some tests', O(1, '@start', { h: 1, off: 2 }), {}, O(1, '@tests', { off: 2 }));
    s += I.s + I.l(0, 7, Z.y('rules'), O(2, '@role')); for (i = 1; i < 4; i++) s += I.l(i, HY(i)[0], HY(i)[1], O(2, i === 1 ? '@role' : i === 2 ? '@pods' : '@make', { n: i === 2 ? ['2@logs', '2@names'] : i === 3 ? ['2@make'] : [] }));
    s += Z.word(610, 144, 'No Secrets', 'ok', O(2, '@secrets'), 22);
    s += Z.room(760, 112, 424, 218, 'namespace', 'Namespace shop', O(2, 0), { c: '#fff', s: '#687488', d: '10 8' }) + Z.box(908, 196, 244, 112, O(2, 0, { n: ['5@secrets'] })) + Z.p(Z.pillArt(1030, 276, NEW6, 'new', 20), O(2, 0));
    s += Z.p(k.draw('Figure', 818, 294, 1.35, Object.assign({ pose: 'stand' }, Z.HELP)), O(2, 0)) + Z.t(818, 318, 'helper', O(2, 0), 20, 'middle', 650);
    s += Z.p(k.known('role', 872, 250, 44, { c: C.OK }), O(6, '@refuses'));
    s += T.s + T.l(0, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">access</tspan>', O(2, 0, { off: '3@sends' })) + T.l(0, '$ kubectl apply -f helper.yaml', O(3, '@sends', { h: 1 })) + T.l(1, 'role.rbac.authorization.k8s.io/pod-starter created', O(3, '@role')) + T.l(2, 'rolebinding.rbac.authorization.k8s.io/helper-starts-pods created', O(3, '@binding'));
    s += T.l(3, '$ kubectl auth can-i create pods -n shop --as=helper', O(4, '@asks', { off: 6, h: 1, n: ['4@option'] })) + T.l(4, Z.gd('yes'), O(4, '@yes', { off: 6, h: 1 }));
    s += T.l(5, '$ kubectl auth can-i get secrets -n shop --as=helper', O(5, 0, { off: 6, n: ['5@get'] })) + T.l(6, Z.gd('no'), O(5, '@no', { off: 6 }));
    s += k.ring(120 + 12 * (10 + '$ kubectl auth can-i create pods -n shop '.length - 2) - 2, T.y(3) - 13, 12 * 11 + 6, 26, 5, O(4, '@option', { off: 5 }));
    s += T.l(3, '$ kubectl get secret shop-db -n shop --as=helper', O(6, 0, { n: ['6@tries'] })) + T.l(4, Z.rd('Error from server (Forbidden): secrets "shop-db" is forbidden: ...'), O(6, '@refuses', { h: 1 }));
    s += Z.word(1120, 144, 'Safe?', 'sand', O(7, '@safe'), 24);
    return { s: s, dy: 0 };
  };

  S[19] = function () {
    k.dir = 'access'; var s = '', W = Z.WX, WW = Z.WW, Y = Z.WY, H = Z.WH, my = Y + H / 2, i;
    s += Z.way('w19', { a: O(0, 0, { n: ['1@helper'] }), b: O(0, 0, { n: ['4@cluster', '5@cluster'] }), c: O(4, '@starts#1', { h: 1 }), d: O(6, '@log', { h: 1 }), h2: O(1, '@pod', { off: '4@starts' }), h3: O(3, '@prints', { off: '6@log' }) });
    s += Z.p(Z.pillArt(W[1] + 118, Y + 148, NEW6, 'new', 19.5), O(0, 0));
    s += Z.wayAr(0, O(1, '@start')) + Z.wayAr(1, O(5, '@brings'), C.SEC) + Z.wayAr(2, O(6, '@reads'), C.BAD);
    s += [1, 2, 3, 4].map(function (n) { return k.num(W[n - 1] - 2, Y - 6, n, [O(1, '@start'), O(4, '@asks'), O(5, '@pod'), O(6, '@log')][n - 1]); }).join('');
    s += Z.p('<g id="g19">' + Z.pillArt(0, 0, NEW6, 'new', 19.5) + '</g>', O(0, 0)) + Z.p(Z.pillArt(W[2] + 100, Y + 106, NEW6, 'old', 19.5), O(5, L(5, '@brings', 0) + 700)) + Z.p(Z.pillArt(W[3] + 112, Y + 106, NEW6, 'old', 19.5), O(6, '@password'));
    s += Z.p(tx(W[1] + 118, Y + H + 64, 'Closed for the helper', 21, 'middle', 600, C.MUT), O(1, '@open')) + Z.p(tx(W[2] + 100, Y + H + 64, 'Open: start a Pod', 21, 'middle', 650, C.BADT), O(1, '@pod'));
    s += k.duoI('key', 96, 440, 530, 'The box', 'The helper cannot open it', O(1, '@cannot', { h: 1, off: 2 }), {}, O(1, '@cannot', { off: 2 })) + k.duoI('pod', 654, 440, 530, 'A Pod', 'The helper can start one', O(1, '@start', { h: 1, off: 2 }), {}, O(1, '@start', { off: 2 }));
    // the file
    var I = Z.ide(96, 388, 620, 252, 'look.yaml', O(2, 0, { off: 4 })); s += I.s;
    [[11, '      ' + Z.y('command', Z.a('[printenv, DB_PASSWORD]')), ['3@command']], [12, '      ' + Z.y('envFrom'), []], [13, '        - ' + Z.y('secretRef'), ['2@secret']], [14, '            ' + Z.y('name', Z.a('shop-db')), ['2@file']]].forEach(function (q, n) { s += I.l(n, q[0], q[1], O(2, 0, { off: 4, n: q[2] })); });
    s += k.duoI('key', 744, 420, 440, 'Lines 12 to 14', 'Bring the values of shop-db', O(2, '@secret', { h: 1, off: 4 }), {}, O(2, '@ask', { off: 4 })) + k.duoI('shell', 744, 536, 440, 'Line 11', 'Print the password', O(3, '@command', { h: 1, off: 4 }), {}, O(3, '@print', { off: 4 }));
    // the terminal
    var T = Z.term(96, 388, 690, 252, 'Terminal of Daniel, as the helper', O(4, 0)); s += T.s + T.l(0, '$ kubectl create -f look.yaml --as=helper', O(4, '@asks', { h: 1 })) + T.l(1, 'pod/look created', O(4, '@starts', { h: 1 })) + T.l(3, '$ kubectl logs look -n shop --as=helper', O(6, '@reads', { h: 1 })) + T.l(4, Z.rd('ae38d2' + '•'.repeat(18)), O(6, '@password', { h: 1 }));
    s += Z.sheet(816, 388, 368, 104, k.known('role', 862, 440, 52) + tx(900, 432, 'Can start Pods?', 24, 0, 650) + tx(900, 466, 'yes', 25, 0, 700, C.OKT), O(4, '@can')) + Z.p(k.tick(1154, 440), O(7, '@worked')) + Z.sheet(816, 512, 368, 128, tx(840, 552, 'Nobody asked:', 24, 0, 650) + tx(840, 588, 'What is in this Pod?', 26, 0, 700, C.BADT), O(7, '@wrong'), { c: '#FBEDE8', s: C.BAD });
    return { s: s, dy: 0, go: Z.each(7, function (n, mv) { Z.trip('g19', mv && n === 5, L(5, '@brings', 0) - 300, [[W[1] + 118, Y + 148], [W[1] + 118, my - 26], [W[2] + 90, my + 14]], 520, 60); }) };
  };

  S[20] = function () {
    var s = '', RY = 256, RH = 384, SX = 96, SW = 420, PX = 540, PW = 330, LX = 896, LW = 288;
    s += Z.sheet(96, 112, 1088, 122, '', O(1, 0)) + Z.p(k.known('pod', 146, 173, 56) + tx(190, 184, 'Can start Pods here', 33, 0, 700), O(1, '@start')) + Z.p(tx(640, 190, '=', 54, 'middle', 700, C.NAVY), O(1, '@can#2')) + Z.p(k.known('key', 720, 173, 56, { c: C.SEC }) + tx(764, 184, 'Can read all Secrets here', 32, 0, 700, C.BADT), O(1, '@read'));
    s += Z.room(SX, RY, SW, RH, 'namespace', 'Namespace shop', O(1, '@namespace'), { c: '#fff', s: '#687488', d: '10 8' }) + Z.box(SX + 196, RY + 96, 200, 104, O(1, '@secrets'), { name: 'shop-db' }) + Z.p(Z.pillArt(SX + 296, RY + 172, NEW6, 'new', 19.5), O(1, '@secrets'));
    [0, 1].forEach(function (i) { s += Z.p(k.podOpen(SX + 196 + i * 104, RY + 236, 96, 60, '', {}), O(5, '@shop')); }); s += Z.t(SX + 296, RY + 326, 'The shop', O(5, '@shop'), 21, 'middle', 650);
    s += Z.room(PX, RY, PW, RH, 'namespace', 'Namespace practice', O(3, '@second', { h: 1 }), { c: '#fff', s: '#687488', d: '10 8' });
    s += Z.hole(PX + 156, RY + 86, 150, 96, 'No Secret', O(3, '@no'));
    s += Z.p('<g id="h20">' + k.draw('Figure', 0, 0, 2.2, Object.assign({ pose: 'stand' }, Z.HELP)) + tx(0, 30, 'helper', 21, 'middle', 650) + '</g>', O(1, 0));
    s += Z.p(k.podOpen(PX + 156, RY + 204, 150, 60, 'look', { state: 'gone' }) + k.known('pod', PX + 182, RY + 234, 30, { state: 'off' }) + tx(PX + 204, RY + 242, 'look', 22, 0, 650), O(4, '@pod', { off: 5 })) + Z.p(tx(PX + PW / 2, RY + 346, 'secret &quot;shop-db&quot; not found', 22, 'middle', 650) + k.tick(PX + PW - 26, RY + 234), O(4, '@not', { off: 5 }));
    s += Z.role(LX, RY, LW, 'pod', 'Can start Pods', [['Daniel', O(2, '@list', { off: 6 })], ['The helper', O(2, '@people', { off: 6 })]], O(2, '@list', { h: 1, off: 6 }), { h: 186, c: C.GR, t: '#E3ECF8', head: O(2, '@list', { off: 6 }) }) + Z.word(LX + LW / 2, RY + 226, 'Keep it short', 'ok', O(2, '@short', { off: 6 }), 24);
    s += Z.sheet(LX, RY + 270, LW, 114, k.known('guardrail', LX + 50, RY + 327, 58) + tx(LX + 92, RY + 320, 'One more', 25, 0, 700) + tx(LX + 92, RY + 352, 'guard', 25, 0, 700), O(5, '@guard', { h: 1 }));
    s += Z.sheet(LX, RY, LW, 170, '', O(6, '@log')) + Z.p(k.known('log', LX + 36, RY + 38, 36) + tx(LX + 64, RY + 46, 'Log of look', 23, 0, 650) + Z.pillArt(LX + LW / 2, RY + 88, NEW6, 'old', 22), O(6, '@log')) + Z.p(k.ident.clock(LX + 42, RY + 140, 16) + tx(LX + 68, RY + 148, 'New one: later', 22, 0, 650), O(6, '@change')) + Z.word(LX + LW / 2, RY + 226, 'First: close the way', '', O(6, '@closes'), 23);
    return { s: s, dy: 0, go: Z.each(6, function (n, mv) { var A = [SX + 96, RY + 300], B = [PX + 84, RY + 280], a = L(3, '@there', 0), b = L(5, '@room', 0) - 200; if (mv && n === 3) Z.go('h20', mv, [[0, A], [a, A], [a + 900, B]]); else if (mv && n === 5) Z.go('h20', mv, [[0, B], [b, B], [b + 900, A]]); else k.fly('h20', false, [[0, n === 3 || n === 4 ? B : A, 1]]); }) };
  };
})();
