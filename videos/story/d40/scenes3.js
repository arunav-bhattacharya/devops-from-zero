/* Steps 8 to 11: the two lines, the rollout, the two borders, and what ready means. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, C = k.C, NAVY = k.NAVY;
  var O7 = ['7jrr2', 'phvwz', 'qsqpr'], N7 = ['2l45f', 'p92g9', 'qh2ld'];

  S[8] = function () {
    k.dir = 'bookshop-shop';
    var s = '', go = {}, X = [96, 648], W = 536, YB = 112, YC = 408, EW = 480, RX = 592, RW = 592, F0 = k.YAML(), F1 = k.YAML({ v: '1.2', basket: 'basket-test' }), y = function (i) { return YB + 72 + i * 38; };
    // the file: lines 20 to 24
    s += t.ide(96, YB, EW, 278, 'bookshop.yaml', { on: 0, now: ['6@file'] });
    [19, 20, 21, 22, 23].forEach(function (i, j) { var ch = i === 20 ? [1, '@version'] : i === 23 ? [2, '@copies'] : 0; if (!ch) { s += t.src(108, y(j), EW - 24, i + 1, F0[i], { on: 0, now: i === 22 ? ['2@basket'] : [] }); return; }
      s += t.src(108, y(j), EW - 24, i + 1, F0[i], { on: 0, off: ch[0] + ch[1], now: ch[0] === 1 ? ['1@image'] : ['2@name'] }) + t.src(108, y(j), EW - 24, i + 1, F1[i], { on: ch[0], now: [ch[0] + ch[1]].concat(i === 23 ? ['5@basket'] : []), wait: ch[1] }); });
    s += k.duo(RX, YB, RW, 'Line 21: the image', 'Version 1.2', { on: 1, off: '6@sends', now: ['1@first'], wait: '@first' }, '#7A5FB4', 0, { on: 1, off: '6@sends', wait: '@version' }) + k.duo(RX, YB + 108, RW, 'Line 24: the name of the basket', 'Copied from the file for the test cluster', { on: 2, off: '6@sends', now: ['2@second'], wait: '@second' }, C.GR, 0, { on: 2, off: '6@sends', wait: '@copies' }) + k.one(RX, YB + 218, RW, '', 'Sam does not see this', { on: 5, off: '6@sends', now: ['5@sam'], wait: '@sam' }, { h: 60 });
    s += t.term(RX, YB, RW, 142, 'Terminal of Sam', { on: 6, now: ['6@sends'], wait: '@sends' }) + t.cmd(RX + 4, YB + 74, RW - 8, '$ kubectl apply -f bookshop.yaml', { on: 6, now: ['6@sends'], wait: '@sends' }) + t.cmd(RX + 4, YB + 110, RW - 8, 'deployment.apps/bookshop configured', { on: 6, now: [], wait: '@accepts' });
    s += k.duo(RX, YB + 166, RW, 'Kubernetes accepts it', 'A setting can be any text', { on: 6, now: ['6@accepts'], wait: '@accepts' }, C.GR, 0, { on: 6, wait: '@setting' });
    // the two clusters
    [['The test cluster', 3, '@there', 'basket-test', '1.2', '@name'], ['The cluster for the customers', 4, '@cluster', 'basket', '1.1', '@name']].forEach(function (q, i) { var x = X[i], o = { on: q[1], now: [q[1] + q[2]], wait: 0 };
      s += part('<rect class="hl" x="' + (x - 7) + '" y="' + (YC - 7) + '" width="' + (W + 14) + '" height="246" rx="25"/><rect class="own" x="' + x + '" y="' + YC + '" width="' + W + '" height="232" rx="20" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.400"/>' + k.known('cluster', x + 34, YC + 28, 30) + tx(x + 58, YC + 36, q[0], 22), KP(o));
      s += part(k.pods('p8' + i, [{ x: x + 24, y: YC + 60, v: q[4], name: 'shop' }], { w: 150, h: 152, word: { R: 'Runs' } }), KP({ on: q[1], wait: i ? 0 : '@there' })) + k.basket(x + 292, YC + (i ? 66 : 100), 220, 72, q[3], { on: q[1], now: [q[1] + (i ? '@name' : '@database')], wait: i ? '@name' : '@database' });
      s += t.ar('M' + (x + 178) + ',' + (YC + (i ? 102 : 136)) + ' H' + (x + 272), [x + 284, YC + (i ? 102 : 136)], { on: q[1], wait: q[5] }, C.OK); });
    s += t.ok(X[0] + 230, YC + 104, { on: 3, wait: '@good' }) + t.txt(X[0] + W - 22, YC + 36, 'Each test payment is good', { on: 3, wait: '@good' }, { a: 'end', s: 'font-size:21px;font-weight:600;fill:#2F7D55' });
    s += k.basket(X[1] + 192, YC + 158, 320, 52, 'basket-test? Nobody', { on: 5, wait: '@nobody' }, 1);
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function () { k.podsTo('p80', false, 'R'); k.podsTo('p81', false, 'R'); }; });
    return { s: s, dy: 0, go: go };
  };

  S[9] = function () {
    var s = '', go = {}, CW = 146, CG = 11, CY = 562, ST = [[3, 0], [3, 1], [2, 1], [2, 2], [1, 2], [1, 3], [0, 3]], at = [[2, 0], [2, '@number'], [3, '@goes'], [4, '@one'], [4, '@old'], [5, '@three'], [5, '@none']];
    s += k.deploy('d9', { ph: 176, o: { on: 0, now: ['1@deployment'] }, sets: [{ v: '1.1', code: '6f66667cd7', pods: O7, o: { now: ['3@old', '5@none'] } }, { v: '1.2', code: '65f5b8b4f7', pods: N7, o: { on: 1, wait: '@copies', now: ['2@replicaset', '5@set'] } }] });
    s += k.duo(96, 450, 532, 'Rollout', 'From the old copies to the new ones', { on: 1, now: ['1@rollout'], wait: '@rollout' }, NAVY, 0, { on: 1, wait: '@rollout' }) + k.duo(652, 450, 532, 'The way is correct', 'The Deployment did its job', { on: 6, now: ['6@way'], wait: '@way' }, C.OK, 0, { on: 6, wait: '@correct' });
    s += t.txt(676, 494, 'A new one is ready,', { on: 3, off: 6, wait: '@ready' }, t.B) + t.txt(676, 526, 'and only then an old one goes', { on: 3, off: 6, wait: '@old' });
    // the numbers of the two sets, one after the other
    ST.forEach(function (q, i) { var x = 96 + i * (CW + CG), o = { on: at[i][0], now: [], wait: at[i][1] }; s += part('<rect x="' + x + '" y="' + CY + '" width="' + CW + '" height="78" rx="13" fill="#fff" stroke="#A9B9D6" stroke-width="1.600" stroke-dasharray="7 7"/>', KP({ on: 1, off: at[i][0] + (at[i][1] || ''), wait: '@change', now: [] })) + part('<rect class="sheet" x="' + x + '" y="' + CY + '" width="' + CW + '" height="78" rx="13"/><g class="own"><rect x="' + (x + 9) + '" y="' + (CY + 9) + '" width="60" height="60" rx="10" fill="' + k.VER['1.1'] + '"/><rect x="' + (x + 77) + '" y="' + (CY + 9) + '" width="60" height="60" rx="10" fill="' + k.VER['1.2'] + '"/></g>' + tx(x + 39, CY + 51, q[0], 34, 'middle', 750, '#fff') + tx(x + 107, CY + 51, q[1], 34, 'middle', 750, '#fff'), KP(o)); });
    var end = ['RRR|...', 'RRR|...', 'RRR|S..', 'RR.|R..', 'R..|RR.', '...|RRR', '...|BBB'];
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { if (!mv || n < 2) { k.deployTo('d9', false, end[n]); return; } var u, v;
      if (n === 2) { u = L(2, '@number', 0); v = L(2, '@pod', 0); k.deployTo('d9', mv, 'RRR|...', [[u, 'RRR|...:1'], [v, 'RRR|S..']]); }
      if (n === 3) k.deployTo('d9', mv, 'RRR|S..', [[L(3, '@ready', 0), 'RRR|R..'], [L(3, '@goes', 0), 'RR.|R..']]);
      if (n === 4) { u = L(4, '@one', 0); v = L(4, '@old', 0); k.deployTo('d9', mv, 'RR.|R..', [[u, 'RR.|RS.'], [Math.max(u + 800, v - 400), 'RR.|RR.'], [Math.max(u + 1100, v), 'R..|RR.']]); }
      if (n === 5) { u = L(5, '@new', 0) - 500; v = L(5, '@three', 0); k.deployTo('d9', mv, 'R..|RR.', [[u, 'R..|RRS'], [Math.max(v, u + 700), 'R..|RRR'], [L(5, '@none', 0), '...|RRR']]); }
      if (n === 6) k.deployTo('d9', mv, '...|RRR', [[L(6, '@fault', 0), '...|BBB']]); }; });
    return { s: s, dy: 0, go: go };
  };

  S[10] = function () {
    var s = '', go = {}, F = k.YAML(), X = 96, W = 470, NY = 340, NW = 1088, NH = 296, PW = 168, G = 14, px = function (i) { return X + 34 + i * (PW + G); }, PY = NY + 66, PH = 196;
    s += t.ide(X, 112, W, 210, 'bookshop.yaml', { on: 0, now: ['1@file'] }); [6, 7, 8, 9].forEach(function (i, j) { s += t.src(X + 12, 186 + j * 36, W - 24, i + 1, F[i], { on: 0, now: i === 8 ? ['1@two', '2@maxsurge'] : i === 9 ? ['1@two', '3@maxunavailable'] : [] }); });
    s += k.duo(582, 112, 602, 'maxSurge: 1', 'One extra copy is allowed', { on: 2, now: ['2@maxsurge'], wait: '@maxsurge' }, '#7A5FB4', 0, { on: 2, wait: '@extra' }) + k.duo(582, 222, 602, 'maxUnavailable: 0', 'No copy can be missing', { on: 3, now: ['3@maxunavailable'], wait: '@maxunavailable' }, '#C27A2C', 0, { on: 3, wait: '@missing' });
    s += part('<rect class="hl" x="' + (X - 7) + '" y="' + (NY - 7) + '" width="' + (NW + 14) + '" height="' + (NH + 14) + '" rx="22"/><g transform="translate(' + X + ' ' + NY + ')">' + k.rack(NW, NH, '', 'Node') + '</g>' + [0, 1, 2].map(function (i) { return k.podHole(px(i), PY, PW, PH); }).join(''), KP({ on: 0, now: ['5@node'] })) + part(k.podHole(px(3), PY, PW, PH), KP({ on: 2, wait: '@extra' }));
    s += part(k.pods('p10', [0, 1, 2, 3].map(function (i) { return { x: px(i), y: PY, v: i < 3 ? '1.1' : '1.2', name: i < 3 ? O7[i] : N7[0] }; }), { w: PW, h: PH }), KP({ on: 0 }));
    s += k.ring(px(0), PY, 3 * PW + 2 * G, PH, 13, { on: 3, off: 4, wait: '@many' }) + k.ring(px(3), PY, PW, PH, 13, { on: 5, off: 6, wait: '@room' }) + [0, 1, 2].map(function (i) { return k.ring(px(i) + 16, PY + PH - 34, PW - 32, 28, 8, { on: 6, wait: '@ready' }); }).join('');
    var RX = px(3) + PW + 34, big = function (y, a, b, o, o2, c) { return part(tx(RX, y, a, 23, 'start', 600, '#5B6B85'), KP(o)) + part(tx(RX, y + 62, b, 62, 'start', 750, c), KP(o2)); };
    s += big(PY + 32, 'At most', '4', { on: 4, off: 5, wait: '@four' }, { on: 4, off: 5, wait: '@four' }, '#7A5FB4') + big(PY + 134, 'Always ready', '3', { on: 4, off: 5, wait: '@always' }, { on: 4, off: 5, wait: '@three' }, '#C27A2C');
    s += t.txt(RX, PY + 70, 'The price:', { on: 5, off: 6, wait: '@price' }, { s: 'font-size:27px;font-weight:700' }) + t.txt(RX, PY + 108, 'free space', { on: 5, off: 6, wait: '@free' }, { s: 'font-size:27px;font-weight:700' }) + t.txt(RX, PY + 144, 'on a node', { on: 5, off: 6, wait: '@node' });
    s += t.txt(RX, PY + 70, 'Ready:', { on: 6, wait: '@ready' }, { s: 'font-size:34px;font-weight:750' }) + t.txt(RX, PY + 108, 'who says it?', { on: 6, wait: '@ready+400' }, { s: 'font-size:26px;font-weight:600' });
    var end = ['RRR.', 'RRR.', 'RRRS', 'RRRS', 'RRRR', 'RRRR', 'RRRR']; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { if (mv && n === 2) k.podsTo('p10', mv, 'RRR.', [[L(2, '@one', 0) - 200, 'RRRS']]); else if (mv && n === 4) k.podsTo('p10', mv, 'RRRS', [[L(4, '@four', 0), 'RRRR']]); else k.podsTo('p10', false, end[n]); }; });
    return { s: s, dy: 0, go: go };
  };

  S[11] = function () {
    var s = '', go = {}, TX = 330, TW = 800, U = TW / 4, Y0 = 206, sx = function (q) { return TX + q * U; };
    // one new copy, and the seconds after its start
    s += part('<rect class="sheet" x="96" y="112" width="1088" height="226" rx="16"/>' + k.podHole(116, 134, 170, 182), KP({ on: 0 })) + part(k.pods('p11', [{ x: 116, y: 134, v: '1.2', name: '2l45f' }], { w: 170, h: 182 }), KP({ on: 1, wait: '@pod' }));
    s += part('<path d="M' + TX + ',' + (Y0 + 40) + ' H' + (TX + TW + 24) + '" stroke="#8794AE" stroke-width="2.600" stroke-linecap="round"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<path d="M' + sx(i) + ',' + (Y0 + 34) + ' v14" stroke="#8794AE" stroke-width="2.600" stroke-linecap="round"/>' + tx(sx(i), Y0 + 74, i + ' s', 21, 'middle'); }).join(''), KP({ on: 1, wait: '@pod' }));
    s += t.txt(sx(0) - 4, 146, 'Container starts', { on: 1, wait: '@container' }, { s: 'font-size:22px;font-weight:650' }) + part('<g class="own"><rect x="' + (sx(0) - 4) + '" y="160" width="142" height="40" rx="10" fill="#3F8F5F"/></g>' + tx(sx(0) + 67, 188, 'Ready 1/1', 23, 'middle', 700, '#fff'), KP({ on: 1, now: [], wait: '@starts' }));
    s += part('<rect class="own" x="' + sx(0) + '" y="' + (Y0 + 6) + '" width="' + 3 * U + '" height="22" rx="6" fill="#E9B3A4"/>', KP({ on: 2, wait: '@three' })) + part('<rect class="own" x="' + (sx(3) + 4) + '" y="' + (Y0 + 6) + '" width="' + (U + 10) + '" height="22" rx="6" fill="#9CCBB0"/>' + tx(sx(3) + 4, 188, 'The shop answers', 22, 'start', 650, '#2F7D55'), KP({ on: 2, wait: '@answer' }));
    s += part(k.known('phone', sx(1) + 30, 178, 42) + tx(sx(1) + 60, 175, 'First customer', 22, 'start', 650) + tx(sx(1) + 60, 201, 'No answer', 22, 'start', 600, '#8E3A26') + k.xmark(sx(1) + 180, 193), KP({ on: 2, wait: '@customer' }));
    s += k.duoI('cluster', 96, 362, 1088, 'If you say nothing', 'Started means ready', { on: 1, off: '5@morning', now: ['1@simple'], wait: '@simple' }, {}, { on: 1, off: '5@morning', wait: '@ready' });
    s += k.duoI('schedule', 96, 474, 534, 'Kubernetes does not know', 'The shop needs three seconds', { on: 3, off: '5@morning', now: ['3@not'], wait: '@not' }) + k.duoI('database', 650, 474, 534, 'Kubernetes does not know', 'The shop needs its basket', { on: 4, off: '5@morning', now: ['4@not'], wait: '@not' }, {}, { on: 4, off: '5@morning', wait: '@needs' });
    // the hole goes through three times
    s += part('<rect class="sheet" x="96" y="354" width="1088" height="174" rx="16"/>', KP({ on: 5, wait: '@morning' }));
    [0, 1, 2].forEach(function (i) { var x = 112 + i * 356, w = 'x', a = L(5, '@bad', 0) + i * 620, b = L(5, '@old', 0) + i * 420; s += part('<g transform="translate(' + x + ' 366)">' + k.pods('q11' + i, [{ x: 0, y: 0, v: '1.2', name: N7[i] }], { w: 152, h: 150 }) + '</g>', KP({ on: 5, wait: a })) + t.ar('M' + (x + 158) + ',441 H' + (x + 180), [x + 192, 441], { on: 5, wait: b - 200 }, '#8794AE') + part('<g transform="translate(' + (x + 196) + ' 366)">' + k.podHole(0, 0, 144, 150) + k.pods('r11' + i, [{ x: 0, y: 0, v: '1.1', name: O7[i] }], { w: 144, h: 150 }) + '</g>', KP({ on: 5, wait: '@morning' })); });
    s += k.duo(96, 546, 420, 'Started', 'The program is there', { on: 6, now: ['6@started'], wait: '@started' }, C.GR) + k.duo(764, 546, 420, 'Ready', 'It can do its work', { on: 6, now: ['6@ready'], wait: '@ready' }, C.OK) + part(tx(640, 584, '≠', 48, 'middle', 700, '#A03E28') + tx(640, 622, 'Not the same', 23, 'middle', 650), KP({ on: 6, wait: '@same' }));
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { k.podsTo('p11', false, n ? 'R' : '.'); if (mv && n === 1) { var u = L(1, '@pod', 0); k.podsTo('p11', mv, '.', [[u, 'S'], [Math.max(u + 700, L(1, '@starts', 0)), 'R']]); }
      [0, 1, 2].forEach(function (i) { k.podsTo('q11' + i, false, 'B'); if (mv && n === 5) k.podsTo('r11' + i, mv, 'R', [[L(5, '@old', 0) + i * 420 + 100, '.']]); else k.podsTo('r11' + i, false, n < 5 ? 'R' : '.'); }); }; });
    return { s: s, dy: 0, go: go };
  };
})();
