/* Steps 21 to 26: the third gate, the policy, its three parts, the report, the rule that refuses, and the way over the disk. */
(function () {
  var k = KIT, S = k.S, t = k.work, L = k.when, Z = k.d64, O = Z.O, C = Z.C, tx = Z.tx, mn = Z.mn, D = k.tokd, NEW6 = 'ae38d2••••';
  // an order as a sheet: closed (only the word Pod) or open (with its lines). w 190
  var order = function (x, y, w, h, name, lines) { return '<g>' + Z.R(x, y, w, h, 12, '#fff', C.POD, 2.4) + k.known('pod', x + 28, y + 28, 34) + tx(x + 52, y + 36, name, 23, 0, 650) + (lines || []).map(function (q, i) { var c = q[1]; return (c ? Z.R(x + 10, y + 58 + i * 36, w - 20, 34, 7, c === 'bad' ? '#FBE4DC' : '#DDF0E3', c === 'bad' ? C.BAD : C.OK, 1.8) : '') + mn(x + 20, y + 82 + i * 36, q[0], 20, 0, 600, c === 'bad' ? C.BADT : 0); }).join('') + '</g>'; };

  S[21] = function () {
    var s = '', GW = 222, GX = [326, 566, 806], GY = 130, GH = 326, i, my = 306, Q = [['1', 'Who?'], ['2', 'Can you?'], ['3', 'Is it good?']];
    s += Z.t(376, 174, 'A good Pod', O(1, '@good', { off: 2 }), 28, 'middle', 700, C.OKT) + Z.p(order(196, 200, 360, 250, 'Pod', [['name: hello'], ['command: echo']]), O(1, '@good', { off: 2 })) + Z.t(904, 174, 'The bad Pod', O(1, '@bad', { off: 2 }), 28, 'middle', 700, C.BADT) + Z.p(order(724, 200, 360, 250, 'Pod', [['name: look'], ['command: printenv'], ['secretRef: shop-db', 'bad']]), O(1, '@bad', { off: 2 }));
    s += Z.sheet(196, 490, 888, 110, k.known('role', 250, 545, 60) + tx(300, 555, 'For RBAC, both have the same name: Pod', 30, 0, 700), O(1, '@rbac', { off: 2 }));
    var one = s; s = Z.p(Z.ln('M250,' + my + ' H1040', '#A9B9D6', 4, '3 12'), O(2, 0));
    for (i = 0; i < 3; i++) s += Z.hole(GX[i], GY, GW, GH, '', O(2, '@gates')) + Z.gate(GX[i], GY, GW, GH, Q[i][0], Q[i][1], O(i + 2, ['@who', '@asks', '@third'][i], { h: 1 }));
    s += Z.p(k.known('person', 437, 236, 50) + tx(437, 410, 'A name', 22, 'middle', 650), O(2, '@who')) + Z.p(k.known('role', 677, 236, 50) + tx(677, 410, 'RBAC', 24, 'middle', 700), O(3, '@rbac')) + Z.p(tx(677, 440, 'Pod? yes', 21, 'middle', 600, C.MUT), O(3, '@pod'));
    s += Z.p(Z.eye(917, 218, 1.2, C.NAVY), O(4, '@reads')) + Z.t(917, 418, 'Admission', O(5, '@admission'), 24, 'middle', 700) + Z.t(917, 444, 'control', O(5, '@control'), 24, 'middle', 700);
    s += Z.p(k.tick(GX[0] + GW - 26, 306 - 62), O(2, L(2, '@who', 0) + 900)) + Z.p(k.tick(GX[1] + GW - 26, 306 - 62), O(3, '@start'));
    s += Z.sheet(1050, GY, 134, GH, k.known('disk', 1117, 246, 62) + tx(1117, 318, 'Store', 24, 'middle', 700) + tx(1117, 350, 'of the', 21, 'middle') + tx(1117, 376, 'cluster', 21, 'middle'), O(5, '@stores', { h: 1 }));
    s += Z.p('<g id="o21"><g id="o21-c">' + order(-84, -38, 168, 76, 'look') + '</g><g id="o21-o">' + order(-100, -56, 200, 142, 'look', [['command: ...'], ['secretRef', 'bad']]) + '</g></g>', O(2, 0, { off: 6 })); s = one + Z.g('u21', s);
    s += Z.sheet(96, 494, 1088, 140, '', O(6, 0)) + Z.p(k.known('person', 150, 546, 60) + tx(150, 610, 'A reader', 22, 'middle', 650), O(6, '@reader')) + t.ar('M196,546 H1010', [1024, 546], O(6, '@reader'), '#4F7DB8') + Z.p(Z.word(437, 546, 'Who?', '', { on: 0 }) + Z.word(677, 546, 'Can you?', '', { on: 0 }), O(6, '@reader')) + Z.word(1096, 546, 'get, list', '', O(6, '@reader'), 24);
    s += Z.p(tx(917, 530, 'does not look here', 21, 'middle', 600, C.MUT), O(6, '@only')) + Z.t(640, 614, 'Only RBAC helps', O(6, '@rbac'), 25, 'middle', 700, C.OKT) + Z.t(940, 614, 'New or changed things only', O(6, '@new'), 21, 'middle', 600, C.MUT);
    return { s: s, dy: 0, go: Z.each(6, function (n, mv) { var P = [[176, my], [437, my], [677, my], [917, my - 8], [917, my - 8]], p = Math.max(0, Math.min(4, n - 1)), a = n > 1 && n < 5 ? L(n, ['', '', '@first', '@second', '@third'][n], 0) + 200 : 0; if (mv && n > 1 && n < 5) Z.go('o21', mv, [[0, P[n - 2]], [a, P[n - 2]], [a + 800, P[n - 1]]]); else k.fly('o21', false, [[0, P[p], 1]]);
      var u = L(6, '@only', 0) - 200; if (mv && n === 6) Z.go('u21', mv, [[0, [0, 80]], [Math.max(100, u - 500), [0, 80]], [Math.max(500, u), [0, 0]]]); else k.fly('u21', false, [[0, [0, n < 6 ? 80 : 0], 1]]);
      Z.pick('o21-', ['c', 'o'], mv && n === 4, n < 4 || (mv && n === 4) ? 'c' : 'o', mv && n === 4 ? [[L(4, '@opens', 0), 'o']] : []); }) };
  };

  S[22] = function () {
    k.dir = 'access'; var s = '', GX = 846, GW = 338;
    s += Z.p(Z.R(96, 130, 520, 200, 10, '#F1ECE3', '#B9A98F', 3) + tx(356, 212, 'Please do not use Secrets', 32, 'middle', 700) + tx(356, 262, 'in your own Pods', 32, 'middle', 700), O(1, '@sentence', { off: 2 })) + Z.p('<g id="b22">' + order(0, 0, 210, 116, 'look', [['secretRef', 'bad']]) + '</g>', O(1, '@stop', { off: 2 })) + Z.p(k.ident.stamp ? '' : '', O(1, 0)) + Z.word(900, 548, 'Nobody stops it', 'bad', O(1, '@program', { off: 2 }), 26);
    s += Z.ask(900, 230, 60, O(1, '@ask', { off: 2 }), C.SAND);
    // the question
    var one = s; s = '';
    s += Z.sheet(96, 112, 420, 150, tx(306, 178, 'Does this Pod', 32, 'middle', 700) + tx(306, 222, 'use a Secret?', 32, 'middle', 700), O(2, '@question', { h: 1, off: 3 }));
    s += Z.p(order(610, 112, 240, 116, 'look', [['secretRef', 'bad']]), O(2, '@pod', { off: 3 })) + Z.p(order(610, 270, 240, 116, 'hello', [['echo']]), O(2, '@pod', { off: 3 }));
    s += t.ar('M862,170 H922', [936, 170], O(2, '@yes', { off: 3 }), C.BAD) + Z.word(1050, 170, 'yes: stop', 'bad', O(2, '@yes', { off: 3 }), 32) + t.ar('M862,328 H922', [936, 328], O(2, '@no', { off: 3 }), C.OK) + Z.word(1050, 328, 'no: go', 'ok', O(2, '@no', { off: 3 }), 32);
    s = one + '<g transform="translate(0 80)">' + s + '</g>';
    // the file, Git, the gate
    s += Z.sheet(480, 130, 704, 240, tx(520, 196, 'Does this Pod use a Secret?', 34, 0, 700), O(3, 0, { off: 4 })) + Z.p(Z.word(620, 290, 'yes: stop', 'bad', { on: 0 }, 32) + Z.word(850, 290, 'no: go', 'ok', { on: 0 }, 32), O(3, 0, { off: 4 }));
    s += Z.sheet(96, 130, 340, 240, k.known('source', 266, 202, 82) + tx(266, 282, 'no-secret-in-own-pod', 24, 'middle', 700) + mn(266, 316, '.yaml', 23, 'middle'), O(3, '@file', { h: 1 })) + Z.t(266, 420, 'A policy', O(3, '@policy'), 36, 'middle', 700);
    s += t.ar('M444,250 H490', [504, 250], O(4, '@goes'), C.NAVY) + Z.sheet(512, 130, 270, 240, k.known('git', 548, 166, 44) + tx(580, 175, 'Git', 26, 0, 700), O(4, '@git', { h: 1 })) + Z.p(Z.R(532, 204, 230, 64, 9, '#F4F7FC', C.GR, 1.8) + k.known('pull-request', 562, 236, 38) + tx(590, 244, 'A change', 22, 0, 650), O(4, '@change')) + Z.p(k.known('person', 562, 320, 38) + tx(590, 328, 'looks at it', 22, 0, 650) + k.tick(746, 320), O(4, '@colleague'));
    s += Z.sheet(96, 470, 686, 130, k.known('source', 156, 535, 64) + tx(208, 526, 'Policy as code', 34, 0, 700) + tx(208, 568, 'Rules in files, as the code of a program', 24, 0, 600), O(5, '@rules', { h: 1 }));
    s += t.ar('M790,250 H824', [838, 250], O(6, '@reads'), C.NAVY) + Z.gate(GX, 130, GW, 470, 3, 'Is it good?', O(6, '@cluster')) + Z.guard(GX + GW / 2, 330, 120, O(6, '@kyverno', { h: 1 })) + Z.t(GX + GW / 2, 500, 'reads these files', O(6, '@reads'), 25, 'middle', 650);
    return { s: s, dy: 0, go: Z.each(6, function (n, mv) { var a = L(1, '@stop', 0) - 500; if (mv && n === 1) Z.go('b22', mv, [[0, [120, 400], 1], [a, [120, 400], 1], [a + 1400, [795, 390], 1]]); else k.fly('b22', false, [[0, [795, 390], 1]]); }) };
  };

  S[23] = function () {
    k.dir = 'access'; var s = '', I = Z.ide(96, 112, 880, 364, 'no-secret-in-own-pod.yaml', O(0, 0)), T = Z.term(96, 502, 880, 134, 'Terminal of Daniel', O(5, 0)), X = 994, W = 190;
    s += I.s; [[9, '      ' + Z.y('matchLabels', '{kubernetes.io/metadata.name: ' + Z.a('shop') + '}'), 0, ['1@namespace']], [14, '        ' + Z.y('resources', Z.a('[pods]')), 0, ['1@pod']], [16, '    - ' + Z.y('name', Z.a('not-from-a-deployment')), 0, ['3@part']], [17, '      ' + Z.y('expression', Z.a('&gt;-')), 0, []], [18, Z.a('        !request.userInfo.username.startsWith('), 0, ['3@person']], [19, Z.a("        'system:serviceaccount:kube-system:')"), 0, ['3@person']], [24, '    - ' + Z.y('message', Z.a('"A Pod that you start yourself cannot use a Secret."')), 0, ['4@what']]].forEach(function (q, i) { s += I.l(i + (i > 1 ? 1 : 0) + (i > 5 ? 1 : 0), q[0], q[1], O(0, 0, { n: q[3] })); });
    [2, 7].forEach(function (i) { s += I.l(i, '', Z.gy('...'), O(0, 0)); });
    [['1', 'Where', 1, '@where', 211], ['2', 'Who', 3, '@part', 310], ['3', 'What', 4, '@what', 409]].forEach(function (q) { s += k.num(860, q[4] - 1, q[0], O(q[2], q[3])) + Z.p('<text class="onb" x="882" y="' + (q[4] + 7) + '" style="font-size:22px;font-weight:700;fill:#fff">' + q[1] + '</text>', O(q[2], q[3])); });
    s += Z.sheet(X, 112, W, 108, k.known('deployment', X + 34, 166, 42) + tx(X + 62, 160, 'Deployment', 21, 0, 650) + tx(X + 62, 188, 'shop', 21, 0, 600), O(2, '@deployment', { h: 1 })) + t.ar('M' + (X + W / 2) + ',228 V252', [X + W / 2, 264], O(2, '@starts'), C.NAVY, { a: 90 });
    [0, 1].forEach(function (i) { s += Z.pod(X, 272 + i * 106, W, 98, 'shop', O(2, L(2, '@starts', 0) + i * 260), Z.pillArt(X + W / 2, 342 + i * 106, NEW6, 'new', 19.5)); });
    s += Z.sheet(X, 502, W, 134, k.tick(X + 28, 540) + tx(X + 50, 548, 'Not asked', 23, 0, 700, C.OKT) + tx(X + 20, 584, 'Kubernetes', 21) + tx(X + 20, 612, 'sends them', 21), O(3, '@only'));
    [['Where', 'Each new Pod in the namespace shop', 1, '@each'], ['Who?', 'Kubernetes starts the Pods of the shop', 2, '@kubernetes'], ['Who', 'Ask only when a person sends the Pod', 3, '@only'], ['What', 'Such a Pod cannot use a Secret', 4, '@such']].forEach(function (q) { s += Z.sheet(96, 502, 880, 134, tx(130, 580, q[0], 34, 0, 700, C.NAVY) + tx(270, 579, q[1], 29, 0, 650), O(q[2], q[3], { off: q[2] + 1 })); });
    s += T.s + T.typ('c23', 0, '$ kubectl apply -f policy/no-secret-in-own-pod.yaml', O(5, 0), 100, 42) + T.l(1, 'validatingpolicy.policies.kyverno.io/no-secret-in-own-pod created', O(5, L(5, '@cluster', 0) + 700));
    return k.typed({ s: s, dy: 0, go: {} }, 5);
  };

  S[24] = function () {
    k.dir = 'access'; var s = '', GX = 536, GW = 240, RX = 800, RW = 384, T = Z.term(96, 402, 674, 236, 'Terminal of Daniel, as the helper', O(4, 350));
    s += Z.gate(GX, 112, GW, 256, 3, 'Is it good?', O(0, 0)) + Z.guard(GX + GW / 2, 224, 66, O(0, 0));
    // too strict
    s += Z.whatif(160, 134, O(1, 0, { off: 2 })) + Z.p(order(110, 190, 210, 116, 'hello', [['echo', 'ok']]), O(1, '@stop', { off: 2 })) + t.ar('M332,250 H504', [518, 250], O(1, '@stop', { off: 2 }), C.BAD) + Z.p(k.xmark(424, 226), O(1, '@good', { off: 2 })) + Z.word(1000, 240, 'A good Pod is stopped', 'bad', O(1, '@good', { off: 2 }), 28);
    // the word Audit
    var I = Z.ide(96, 112, 420, 110, 'The policy, line 6', O(2, 0)); s += I.s + I.l(0, 6, Z.y('validationActions', '[' + D.s('Audit') + ']'), O(2, 0, { n: ['2@audit'] }));
    s += Z.p(tx(306, 290, 'Audit:', 30, 'middle', 700) + tx(306, 330, 'look and write', 25, 'middle', 650), O(3, '@audit'));
    s += Z.p(Z.ln('M520,314 H790', C.OK, 5, '12 9') + tx(GX + GW / 2, 350, 'Open', 24, 'middle', 700, C.OKT), O(3, '@lets'));
    s += Z.sheet(RX, 112, RW, 256, k.known('log', RX + 34, 146, 40) + tx(RX + 64, 155, 'Report', 27, 0, 700), O(3, '@report', { h: 1, n: ['5@report'] })) + Z.p([0, 1, 2].map(function (i) { return Z.R(RX + 24, 226 + i * 44, [270, 200, 240][i], 12, 6, '#E3E8F1'); }).join(''), O(3, '@writes', { off: '4@report' }));
    s += Z.p(tx(RX + 24, 204, 'Kind', 21, 0, 650, C.MUT) + tx(RX + 120, 204, 'Name', 21, 0, 650, C.MUT) + tx(RX + 250, 204, 'Pass', 21, 'middle', 650, C.MUT) + tx(RX + 336, 204, 'Fail', 21, 'middle', 650, C.MUT) + Z.R(RX + 12, 220, RW - 24, 52, 9, '#FBE4DC', C.BAD, 2) + tx(RX + 24, 254, 'Pod', 24, 0, 650) + tx(RX + 120, 254, 'look', 24, 0, 650) + tx(RX + 250, 254, '0', 25, 'middle', 700) + tx(RX + 336, 254, '1', 25, 'middle', 700, C.BADT), O(4, '@report')) + Z.t(RX + RW / 2, 330, 'No line for the shop', O(5, '@no'), 24, 'middle', 650, C.OKT);
    s = Z.g('u24', s);
    s += T.s + T.l(0, '$ kubectl delete pod look -n shop --as=helper', O(4, '@deletes', { h: 1, off: '4@starts' })) + T.l(1, 'pod "look" deleted from shop namespace', O(4, '@deletes', { off: '4@starts' })) + T.l(0, '$ kubectl create -f look.yaml --as=helper', O(4, '@starts', { h: 1 })) + T.l(1, 'pod/look created', O(4, '@runs')) + T.l(2, '$ kubectl get policyreports -n shop', O(4, '@report', { h: 1 })) + T.l(3, Z.gy('KIND   NAME   PASS   FAIL'), O(4, '@says')) + T.l(4, 'Pod    look   0      ' + Z.rd('1'), O(4, '@one', { h: 1 }));
    s += Z.pod(RX, 402, RW, 104, 'look', O(4, '@runs', { off: '5@daniel' }), Z.word(RX + 270, 474, 'It runs', 'sand', { on: 0 }, 21), '');
    [0, 1].forEach(function (i) { s += Z.p(Z.g('p24' + i, k.podOpen(RX + i * 200, 402, 184, 126, 'shop', { state: 'new' }) + Z.pillArt(RX + i * 200 + 92, 488, NEW6, 'new', 19.5)), O(5, '@shop')); });
    s += Z.sheet(RX, 548, RW, 90, k.tick(RX + 34, 593) + tx(RX + 62, 586, 'Finds the bad one,', 23, 0, 650) + tx(RX + 62, 616, 'lets the good ones work', 23, 0, 650), O(6, '@finds'), { c: '#EAF5EE', s: C.OK });
    return { s: s, dy: 0, go: Z.each(6, function (n, mv) { if (mv && n === 4) Z.go('u24', mv, [[0, [0, 110]], [450, [0, 0]]]); else k.fly('u24', false, [[0, [0, n < 4 ? 110 : 0], 1]]); [0, 1].forEach(function (i) { var a = L(5, '@starts', 0) + 300 + i * 500; if (mv && n === 5) Z.go('p24' + i, mv, [[0, [0, -20], 0], [a, [0, -20], 0], [a + 450, [0, 0], 1]]); else k.see('p24' + i, n >= 5); }); }) };
  };

  S[25] = function () {
    k.dir = 'access'; var s = '', W = Z.WX, Y = Z.WY, H = Z.WH, my = Y + H / 2, T = Z.term(96, 396, 724, 246, 'Terminal of Daniel, as the helper', O(2, 0, { off: 6 })), RX = 846, RW = 338, wx = (W[0] + Z.WW[0] + W[1]) / 2;
    // the same line as in step 19; now it stops at its beginning
    s += Z.way('w25', { a: O(0, 0, { n: ['2@helper'] }), b: O(0, 0, { n: ['3@cluster'] }) }) + Z.p(Z.pillArt(W[1] + 118, Y + 148, NEW6, 'new', 19.5), O(0, 0)) + Z.t(W[2] + 100, my + 8, 'look', O(0, 0), 23, 'middle', 600, C.MUT) + Z.t(W[3] + 112, my + 8, 'Log', O(0, 0), 23, 'middle', 600, C.MUT);
    s += [1, 2, 3, 4].map(function (n) { return k.num(W[n - 1] - 2, Y - 6, n, O(0, 0)); }).join('') + Z.p([1, 2].map(function (i) { return Z.ln('M' + (W[i] + Z.WW[i] + 10) + ',' + my + ' H' + (W[i + 1] - 10), '#A9B3C4', 4, '4 11'); }).join(''), O(0, 0));
    s += t.ar('M' + (W[0] + Z.WW[0] + 8) + ',' + my + ' H' + (wx - 32), [wx - 20, my], O(2, '@starts', { off: '4@pod' }), C.NAVY) + Z.p(k.known('guardrail', wx + 3, my, 46), O(1, '@deny')) + Z.t(wx + 2, Y + H + 32, 'Kyverno', O(1, '@deny'), 21, 'middle', 650) + Z.word(wx + 2, my - 58, 'Stop', 'ok', O(3, '@refuses', { off: '4@pod' }), 21);
    // the word Deny
    var I = Z.ide(96, 396, 520, 150, 'The policy, line 6', O(1, 0, { off: 2 })); s += I.s + I.l(0, 6, Z.y('validationActions', '[' + D.s('Audit') + ']'), O(1, 0, { off: '1@becomes' })) + I.l(0, 6, Z.y('validationActions', '[' + D.s('Deny') + ']'), O(1, '@becomes', { off: 2, n: ['1@deny'] }));
    s += Z.p(tx(720, 460, 'Audit', 34, 'middle', 700, C.MUT) + Z.ln('M676,448 H764', '#66718A', 4), O(1, '@audit', { off: 2 })) + t.ar('M790,448 H850', [864, 448], O(1, '@becomes', { off: 2 }), C.NAVY) + Z.word(950, 448, 'Deny', 'ok', O(1, '@deny', { off: 2 }), 34);
    s += T.s + T.l(0, '$ kubectl delete pod look -n shop --as=helper', O(2, '@deletes', { h: 1, off: '2@starts' })) + T.l(1, 'pod "look" deleted from shop namespace', O(2, '@deletes', { off: '2@starts' })) + T.l(0, '$ kubectl create -f look.yaml --as=helper', O(2, '@starts', { h: 1, off: 6 })) + ['Error from server: ... denied the request:', 'Policy no-secret-in-own-pod failed:'].map(function (q, i) { return T.l(1 + i, Z.rd(q), O(3, '@refuses', { off: 6 })); }).join('') + T.l(3, Z.rd('A Pod that you start yourself cannot use a Secret.'), O(3, '@why', { off: 6, n: ['3@yourself'] }));
    // what still works
    s += Z.pod(RX, 396, RW, 74, 'hello', O(4, '@pod', { h: 1, off: 6 }), tx(RX + 312, 432, 'no Secret', 22, 'end', 650, C.OKT), 'new');
    [0, 1].forEach(function (i) { s += Z.pod(RX + i * 173, 484, 165, 112, 'shop', O(5, L(5, '@starts', 0) + i * 250, { off: 6 }), Z.pillArt(RX + i * 173 + 82, 560, 'ae38d2••', 'new', 19.5), 'new'); });
    s += Z.p(k.tick(RX + 26, 622) + tx(RX + 50, 630, 'The good ones start', 23, 0, 650, C.OKT), O(5, '@too', { off: 6 }));
    // is it the only way?
    s += Z.sheet(96, 396, 532, 236, '<g transform="translate(362 470) scale(2.8)">' + k.tick(0, 0) + '</g>' + tx(362, 560, 'This way is closed', 34, 'middle', 700, C.OKT), O(6, '@closed')) + Z.sheet(652, 396, 532, 236, tx(918, 560, 'One more way?', 34, 'middle', 700), O(6, '@only')) + Z.ask(918, 470, 38, O(6, '@only'), C.SAND);
    return { s: s, dy: 0 };
  };

  S[26] = function () {
    k.dir = 'access'; var s = '', RX = 96, RW = 600, RY = 112, RH = 262, FX = 736, FW = 448, T = Z.term(96, 396, 1088, 246, 'Terminal of Daniel, as the helper', O(4, 0, { off: 5 })), U = Z.term(96, 396, 1088, 246, 'Terminal of Daniel', O(6, 0, { off: 8 }));
    s += Z.p('<g transform="translate(' + RX + ' ' + RY + ')">' + k.rack(RW, RH, 'on', 'Server') + '</g>', O(1, 0));
    s += Z.pod(RX + 34, RY + 78, 220, 150, 'look-node', O(1, 0, { h: 1, off: '7@refuses', n: ['4@reads'] }), Z.pillArt(RX + 144, RY + 180, NEW6, 'old', 19.5).replace('<g>', '<g id="o26">'));
    [0, 1].forEach(function (i) { s += Z.pod(RX + 34, RY + 70 + i * 86, 220, 78, 'shop', O(7, L(7, '@shop', 0) + i * 250), '', 'new'); });
    s += Z.sheet(RX + 400, RY + 78, 170, 150, k.known('disk', RX + 485, RY + 130, 66) + tx(RX + 485, RY + 200, 'Disk', 26, 'middle', 700), O(1, '@disk', { h: 1 }));
    s += t.ar('M' + (RX + 262) + ',' + (RY + 153) + ' H' + (RX + 380), [RX + 392, RY + 153], O(1, '@ask', { off: '7@refuses' }), C.NAVY) + Z.word(RX + 327, RY + 112, 'A folder?', '', O(1, '@folder', { off: 4 }), 20) + Z.p(k.known('guardrail', RX + 327, RY + 153, 56), O(7, '@refuses'));
    s += Z.p(Z.ln('M' + (RX + 574) + ',' + (RY + 153) + ' H' + FX, C.GR, 3, '7 7'), O(2, '@file')) + Z.sheet(FX, RY, FW, RH, k.known('source', FX + 36, RY + 38, 42) + tx(FX + 68, RY + 47, 'All Secrets of the cluster', 25, 0, 700), O(2, '@file', { h: 1, n: ['4@file'] }));
    s += Z.p(Z.R(FX + 18, RY + 78, FW - 36, 74, 10, '#FBF3F7', C.SEC, 2) + k.known('key', FX + 48, RY + 115, 38, { c: C.SEC }) + tx(FX + 76, RY + 124, 'shop-db', 24, 0, 650) + Z.pillArt(FX + 312, RY + 115, NEW6, 'new', 20), O(2, '@secrets#1', { off: 8 }));
    s += Z.p(Z.R(FX + 18, RY + 78, FW - 36, 74, 10, '#FBF3F7', C.SEC, 2) + k.known('key', FX + 48, RY + 115, 38, { c: C.SEC }) + tx(FX + 76, RY + 124, 'shop-db', 24, 0, 650) + Z.pillArt(FX + 312, RY + 115, '••••••••••', 'new', 20), O(8, 0));
    s += Z.p(Z.R(FX + 18, RY + 166, FW - 36, 74, 10, '#FBF3F7', C.SEC, 2) + k.known('key', FX + 48, RY + 203, 38, { c: C.SEC }) + tx(FX + 76, RY + 212, 'The Secrets of all others', 24, 0, 650), O(2, '@all', { n: [] }));
    // the file of the Pod, and the policy
    var I = Z.ide(96, 396, 600, 200, 'look-node.yaml', O(3, 0, { off: 4 })); s += I.s + I.l(0, 10, '  ' + Z.y('volumes'), O(3, 0, { off: 4 })) + I.l(1, 11, '    - ' + Z.y('name', Z.a('disk')), O(3, 0, { off: 4 })) + I.l(2, 12, '      ' + Z.y('hostPath', '{' + Z.y('path', Z.a('/var/lib/etcd')) + '}'), O(3, 0, { off: 4, n: ['3@tries'] }));
    s += Z.sheet(FX, 396, FW, 200, k.known('guardrail', FX + 66, 496, 78) + tx(FX + 126, 470, 'Names a Secret?', 26, 0, 650) + tx(FX + 126, 506, 'No', 28, 0, 700), O(3, '@names', { h: 1, off: 4 })) + Z.p(tx(FX + 126, 550, 'So it goes in', 26, 0, 700, '#7A5215'), O(3, '@lets', { off: 4 }));
    s += T.s + T.l(0, '$ kubectl create -f look-node.yaml --as=helper', O(4, 0, { off: 5 })) + T.l(1, 'pod/look-node created', O(4, 0, { off: 5 })) + T.l(2, '$ kubectl logs look-node -n shop --as=helper', O(4, '@reads', { h: 1, off: 5 })) + T.l(3, 'DB_PASSWORD: ' + Z.rd('ae38d2'), O(4, '@passwords', { h: 1, off: 5 })) + T.l(4, 'DB_PASSWORD: olive-', O(4, '@passwords', { off: 5 }));
    // the ready rule
    s += Z.sheet(96, 420, 532, 190, k.known('greenleaf', 176, 515, 84) + tx(244, 506, 'The shop', 30, 0, 700) + tx(244, 548, 'does not need this disk', 26, 0, 600), O(5, '@shop', { h: 1, off: 6 })) + Z.sheet(652, 420, 532, 190, k.known('guardrail', 732, 515, 84) + tx(800, 506, 'Pod Security', 32, 0, 700) + tx(800, 548, 'a ready rule of Kubernetes', 26, 0, 600), O(5, '@ready', { h: 1, off: 6 }));
    s += U.s + U.l(0, '$ kubectl label namespace shop \\', O(6, '@label', { h: 1, off: 7 })) + U.l(1, '    pod-security.kubernetes.io/enforce=baseline', O(6, '@label', { h: 1, off: 7 })) + U.l(2, 'namespace/shop labeled', O(6, '@switches', { off: 7 })) + Z.word(1010, 610, 'One for each namespace', '', O(6, '@each', { off: 7 }), 22);
    s += U.l(0, '$ kubectl delete pod look-node -n shop --as=helper', O(7, 0, { off: 8 })) + U.l(1, 'pod "look-node" deleted from shop namespace', O(7, 0, { off: 8 })) + U.l(2, '$ kubectl create -f look-node.yaml --as=helper', O(7, 250, { off: 8 })) + U.l(3, Z.rd('Error from server (Forbidden): ... violates PodSecurity ...'), O(7, '@refuses', { h: 1, off: 8 }));
    // the last rotation
    s += Z.sheet(96, 386, 1088, 256, tx(640, 434, 'He rotates one last time', 30, 'middle', 700), O(8, 0)) + ['New password', 'New value in the box', 'New start of the shop'].map(function (q, i) { var x = 124 + i * 350; return Z.sheet(x, 462, 332, 74, k.known(['database', 'key', 'greenleaf'][i], x + 40, 499, 48, i === 1 ? { c: C.SEC } : 0) + tx(x + 74, 507, q, 23, 0, 650), O(8, L(8, '@rotates', 0) + i * 450)); }).join('') + Z.p(k.known('log', 420, 590, 44) + tx(452, 599, 'In the old log:', 24, 0, 650) + Z.pillArt(720, 590, NEW6, 'ended', 23) + k.tick(836, 590), O(8, '@stood'));
    return { s: s, dy: 0, go: Z.each(8, function (n, mv) { var a = L(4, '@reads', 0) + 500; if (mv && n === 4) Z.go('o26', mv, [[0, [0, 0], 0], [a, [0, 0], 0], [a + 250, [0, 0], 1]]); else k.see('o26', n >= 4); }) };
  };
})();
