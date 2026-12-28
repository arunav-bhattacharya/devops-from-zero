/* Steps 5 to 7: the Deployment, its Pod template, its ReplicaSet. The file is labs/bookshop-shop/bookshop-1.1.yaml, the lines of the terminals are from redo/brief/runs/d40/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, C = k.C, NAVY = k.NAVY;

  S[5] = function () {
    k.dir = 'bookshop-shop';
    var s = '', go = {}, X = 96, W = 590, RX = 702, RW = 482, F = k.YAML(), PW = 146, px = function (i) { return RX + 14 + i * (PW + 8); }, PY = 470;
    s += t.ide(X, 112, W, 262, 'bookshop.yaml', { on: 0, now: ['2@file'] }); [0, 1, 2, 3, 4, 5].forEach(function (i) { s += t.src(X + 12, 184 + i * 34, W - 24, i + 1, F[i], { on: 0, now: i === 5 ? ['2@number'] : i === 1 ? ['1@deployment'] : [] }); });
    s += t.term(X, 390, W, 132, 'Terminal of Sam', { on: 3, now: ['3@sends'], wait: '@sends' }) + t.cmd(X + 12, 460, W - 24, '$ kubectl apply -f bookshop.yaml', { on: 3, now: ['3@kubectl'], wait: '@sends' }) + t.cmd(X + 12, 494, W - 24, 'deployment.apps/bookshop created', { on: 3, now: [], wait: '@stores' });
    s += k.duoI('deployment', RX, 112, RW, 'Deployment', 'The plan for one app', { on: 1, now: ['1@deployment'], wait: '@deployment' }, {}, { on: 1, wait: '@plan' });
    [['image', 'Which image', '@image'], ['settings', 'Which settings', '@settings'], ['pod', 'How many copies', '@many']].forEach(function (q, i) { s += k.one(RX, 222 + i * 62, RW, q[0], q[1], { on: 1, now: i === 2 ? ['1@many', '2@copies'] : ['1' + q[2]], wait: q[2] }); });
    s += part(tx(RX + RW - 24, 222 + 124 + 35, '3', 27, 'end', 750), KP({ on: 2, wait: '@three' }));
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="411" width="' + (RW + 14) + '" height="236" rx="25"/><rect class="own" x="' + RX + '" y="418" width="' + RW + '" height="222" rx="20" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.400"/>' + k.known('cluster', RX + 34, 445, 30) + tx(RX + 58, 453, 'Cluster', 22) + [0, 1, 2].map(function (i) { return k.podHole(px(i), PY, PW, 156); }).join(''), KP({ on: 3, now: ['3@cluster'], wait: '@cluster' }));
    s += part(k.pods('p5', [{ x: px(0), y: PY, v: '1.1', name: '7jrr2' }, { x: px(1), y: PY, v: '1.1', name: 'phvwz' }, { x: px(2), y: PY, v: '1.1', name: 'tpqhf' }, { x: px(2), y: PY, v: '1.1', name: 'qsqpr' }], { w: PW, h: 156, word: { R: 'Runs' } }), KP({ on: 3, wait: '@stores' }));
    // the controller compares two numbers
    s += part('<rect class="hl" x="' + (X - 7) + '" y="531" width="' + (W + 14) + '" height="116" rx="20"/><rect class="sheet" x="' + X + '" y="538" width="' + W + '" height="102" rx="14"/>' + k.known('controller', X + 50, 589, 60) + tx(X + 98, 597, 'Controller', 25, 'start', 650), KP({ on: 4, now: ['4@controller', '5@makes'], wait: '@controller' }));
    s += part(tx(X + 318, 570, 'Plan', 21, 'middle', 600, '#5B6B85') + tx(X + 318, 618, '3', 42, 'middle', 750), KP({ on: 4, wait: '@plan' })) + part(tx(X + 484, 570, 'Facts', 21, 'middle', 600, '#5B6B85'), KP({ on: 4, wait: '@facts' })) + k.roll('n5', X + 484, 618, [2, 3], 42, { on: 4, wait: '@facts' }, { a: 'middle' });
    s += part('<g id="c5q">' + tx(X + 402, 616, '=', 36, 'middle', 700, '#2F7D55') + '</g>', KP({ on: 4, wait: '@facts+300' })) + part('<g id="c5x">' + tx(X + 402, 616, '≠', 36, 'middle', 700, '#A03E28') + '</g>', KP({ on: 5, wait: 0 }));
    s += t.txt(RX + RW - 22, 453, 'Each payment was good', { on: 6, wait: '@payment' }, { a: 'end', s: 'font-size:22px;font-weight:650;fill:#2F7D55' });
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { var u; k.podsTo('p5', false, n < 3 ? '....' : n < 5 ? 'RRR.' : 'RR.R'); k.rollTo('n5', 2, false, 1); k.see('c5q', 1); k.see('c5x', 0); if (!mv) return;
      if (n === 3) { u = L(3, '@stores', 0) + 200; k.podsTo('p5', mv, '....', [[u, 'S...'], [u + 200, 'SS..'], [u + 400, 'SSS.'], [u + 1300, 'RRR.']]); }
      if (n === 5) { u = L(5, '@lost', 0); var v = L(5, '@makes', 0); k.podsTo('p5', mv, 'RRR.', [[u, 'RR..'], [v, 'RR.S'], [v + 800, 'RR.R']]); k.rollTo('n5', 2, mv, 1, [[u, 0], [v + 800, 1]]); k.fly('c5q', mv, [[0, [0, 0], 1, 'steps(1,end)'], [u, [0, 0], 0, 'steps(1,end)'], [v + 800, [0, 0], 1], [v + 820, [0, 0], 1]]); k.fly('c5x', mv, [[0, [0, 0], 0, 'steps(1,end)'], [u, [0, 0], 1, 'steps(1,end)'], [v + 800, [0, 0], 0], [v + 820, [0, 0], 0]]); } }; });
    return { s: s, dy: 0, go: go };
  };

  S[6] = function () {
    var s = '', go = {}, X = 96, W = 500, F = k.YAML(), y = function (i) { return 184 + i * 34.5; }, RX = 620, RW = 564, G = 8, PW = (RW - 3 * G) / 4, px = function (i) { return RX + i * (PW + G); }, PY = 112, PH = 156, BY = 344;
    s += t.ide(X, 112, W, 526, 'bookshop.yaml', { on: 0, now: ['1@file'] }) + t.src(X + 12, y(0), W - 24, 6, F[5], { on: 0, off: '6@four', now: [] }) + t.src(X + 12, y(0), W - 24, 6, k.YAML({ replicas: 4 })[5], { on: 6, now: ['6@four'], wait: '@four' }) + t.txt(X + 36, y(1) + 6, '...', { on: 0 }, { s: 'fill:#7A7E85' });
    [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23].forEach(function (i, j) { s += t.src(X + 12, y(j + 2), W - 24, i + 1, F[i], { on: 0, now: { 15: ['2@labels'], 16: ['2@labels'], 18: ['2@container'], 19: ['2@container'], 20: ['2@image'], 21: ['2@settings'], 22: ['2@settings', '3@name'], 23: ['2@settings', '3@name'] }[i] || [] }); });
    s += k.ring(X + 14, y(2) - 14, W - 28, 11 * 34.5 - 6, 6, { on: 1, now: [], wait: '@pod' }) + t.tag('Pod template', X + W - 108, y(2) + 3, { on: 1, now: ['1@template', '5@template'], wait: '@template' });
    // three copies from one form
    s += part([0, 1, 2].map(function (i) { return k.podHole(px(i), PY, PW, PH); }).join(''), KP({ on: 1, wait: '@form' })) + part(k.podHole(px(3), PY, PW, PH), KP({ on: 6, wait: '@four' }));
    s += part(k.pods('p6', [0, 1, 2, 3].map(function (i) { return { x: px(i), y: PY, v: '1.1', name: ['7jrr2', 'phvwz', 'qsqpr', 'jrm4h'][i] }; }), { w: PW, h: PH, word: { R: 'Runs' } }), KP({ on: 1, wait: '@each' }));
    s += [0, 1, 2].map(function (i) { return t.ar('M' + (px(i) + PW / 2) + ',' + (PY + PH + 4) + ' V' + (BY - 18), [px(i) + PW / 2, BY - 6], { on: 3, wait: L(3, '@basket', 0) + 300 + i * 150 }, '#8DA3C4', { a: 90 }); }).join('') + t.ar('M' + (px(3) + PW / 2) + ',' + (PY + PH + 4) + ' V' + (BY - 18), [px(3) + PW / 2, BY - 6], { on: 6, wait: '@one' }, '#8DA3C4', { a: 90 });
    s += k.basket(RX, BY, RW, 70, 'basket', { on: 3, now: ['3@basket'], wait: '@basket' }) + t.txt(RX + RW - 22, BY + 43, 'Needed for each payment', { on: 3, wait: '@needs' }, { a: 'end', s: 'font-size:22px;font-weight:500' });
    s += k.duo(RX, 438, RW, 'One form', 'So all copies are the same', { on: 4, now: ['4@form'], wait: '@form' }, C.GR, 0, { on: 4, off: '5@change', wait: '@same' });
    var ca = function (y0, a, b, o, o2, c) { return part('<rect class="hl" x="' + (RX - 6) + '" y="' + (y0 - 6) + '" width="' + (RW + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + RX + '" y="' + y0 + '" width="' + RW + '" height="94" rx="10"/><path d="M' + RX + ',' + (y0 + 10) + ' v74" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>' + a, KP(o)) + part(b, KP(o2)); };
    var arw = function (x, y0) { return '<path d="M' + x + ',' + y0 + ' h26 m-8,-6 l8,6 l-8,6" fill="none" stroke="' + NAVY + '" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>'; }, m = function (x, y0, q) { return '<text class="mono" x="' + x + '" y="' + y0 + '" style="font-size:21px">' + q + '</text>'; };
    s += ca(438, m(RX + 24, 476, 'bookshop:1.1') + arw(RX + 196, 469) + m(RX + 240, 476, 'bookshop:1.2'), tx(RX + 24, 512, 'A new version', 24, 'start', 650), { on: 5, now: ['5@change'], wait: '@change' }, { on: 5, wait: '@version' }, '#7A5FB4');
    s += ca(546, m(RX + 24, 584, 'replicas: 3') + arw(RX + 184, 577) + m(RX + 228, 584, 'replicas: 4'), tx(RX + 24, 620, 'An example: the same version', 24, 'start', 650), { on: 6, now: ['6@number'], wait: '@number' }, { on: 6, wait: '@not' }, '#C27A2C');
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { var u; if (!mv || n !== 1 && n !== 6) { k.podsTo('p6', false, n < 6 ? 'RRR.' : 'RRRR'); return; } if (n === 1) { u = L(1, '@each', 0) - 100; k.podsTo('p6', mv, '....', [[u, 'R...'], [u + 250, 'RR..'], [u + 500, 'RRR.']]); } else { u = L(6, '@four', 0) + 200; k.podsTo('p6', mv, 'RRR.', [[u, 'RRRS'], [u + 1000, 'RRRR']]); } }; });
    return { s: s, dy: 0, go: go };
  };

  S[7] = function () {
    k.dir = 'bookshop-shop';
    var s = '', go = {}, W = 712, RX = 824, RW = 360, y = function (i) { return 180 + i * 33; }, DY = 296, A = { on: 3, now: [] };
    s += t.term(96, 112, W, 158, 'Terminal of Sam', { on: 3, now: ['3@sees'], wait: 0 }) + t.cmd(108, y(0), W - 24, '$ kubectl get replicasets -l app=bookshop', { on: 3, now: ['3@kubectl'], wait: '@kubectl' }) + t.cmd(108, y(1), W - 24, 'NAME                  DESIRED   CURRENT   READY   AGE', { on: 3, now: [], wait: '@replicasets' }) + t.cmd(108, y(2), W - 24, 'bookshop-6f66667cd7   3         3         3       8s', { on: 3, now: ['3@three'], wait: '@replicasets+200' });
    s += k.duoI('deployment', 96, 112, 348, 'Deployment', 'Makes no Pods itself', { on: 1, off: 3, now: ['1@deployment'], wait: '@deployment' }, {}, { on: 1, off: 3, wait: '@not' }) + k.duoI('replicaset', 460, 112, 348, 'ReplicaSet', 'Makes the Pods', { on: 1, off: 3, now: ['1@replicaset'], wait: '@replicaset' }, {}, { on: 1, off: 3, wait: '@makes#2' });
    s += k.duo(RX, 112, RW, 'ReplicaSet', 'One template, one number', { on: 2, off: 4, now: ['2@one'], wait: '@replicaset' }, NAVY, 0, { on: 2, off: 4, wait: '@one' });
    s += k.ring(120 + 9 * 12 + 5, y(2) - 12, 110, 24, 5, { on: 4, off: 5, wait: '@name' }) + k.ring(120 + 22 * 12 - 3, y(2) - 14, 18, 28, 5, { on: 3, off: 4, wait: '@wanted' }) + k.ring(120 + 42 * 12 - 3, y(2) - 14, 18, 28, 5, { on: 3, off: 4, wait: '@ready' });
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="106" width="' + (RW + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="94" rx="10"/><path d="M' + RX + ',122 v74" stroke="#C27A2C" stroke-width="4" stroke-linecap="round"/>' + tx(RX + 22, 150, 'The name of one Pod', 23, 'start', 650) + '<text class="mono" x="' + (RX + 22) + '" y="186" style="font-size:20px">bookshop-<tspan fill="#A9641C" style="font-weight:700">6f66667cd7</tspan>-7jrr2</text>', KP({ on: 4, off: 5, now: ['4@pod'], wait: '@pod' }));
    s += k.duo(RX, 112, RW, 'A new version', 'A second ReplicaSet', { on: 5, off: 6, now: ['5@version'], wait: '@version' }, '#7A5FB4', 0, { on: 5, off: 6, wait: '@second' }) + k.duo(RX, 112, RW, 'The old one stays', 'For the way back', { on: 6, now: ['6@need'], wait: '@old' }, C.OK, 0, { on: 6, wait: '@need' });
    s += k.deploy('d7', { y: DY, ph: 200, o: { on: 1, wait: 0, now: ['1@deployment', '5@deployment'] }, sets: [{ v: '1.1', code: '6f66667cd7', pods: ['7jrr2', 'phvwz', 'qsqpr'], o: { on: 1, wait: '@replicaset', now: ['1@replicaset', '2@replicaset', '6@old'] }, podO: { on: 1, wait: 0 } }, { v: '1.2', code: '65f5b8b4f7', pods: ['2l45f', 'p92g9', 'qh2ld'], o: { on: 5, wait: '@makes', now: ['5@second'] }, podO: { on: 5, wait: 0 } }] });
    var c = k.DP.d7.code[0]; s += k.ring(c[0] - 1, c[1] + 2, c[2] + 2, 26, 5, { on: 4, off: 5, wait: '@code' });
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { var u; if (!mv || n !== 1 && n !== 6) { k.deployTo('d7', false, n < 1 ? '...|...' : n < 6 ? 'RRR|...' : '...|RRR'); return; }
      if (n === 1) { u = L(1, '@makes#2', 0); k.deployTo('d7', mv, '...:3|...', [[u, 'S..:3|...'], [u + 200, 'SS.:3|...'], [u + 400, 'SSS|...'], [u + 1100, 'RRR|...']]); } else { u = L(6, '@old', 0) - 200; var z = L(6, '@zero', 0); k.deployTo('d7', mv, 'RRR|...', [[u, 'RRR|R..'], [u + 350, 'RR.|R..'], [u + 700, 'RR.|RR.'], [u + 1050, 'R..|RR.'], [u + 1400, 'R..|RRR'], [Math.max(u + 1750, z), '...|RRR']]); } }; });
    return { s: s, dy: 0, go: go };
  };
})();
