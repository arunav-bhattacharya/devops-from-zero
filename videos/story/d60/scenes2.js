/* Steps 5 and 6: the comparison. A traffic light in a village with one street, and the same light at a large crossing. */
(function () {
  var k = KIT, S = k.S, M = k.mesh, X = k.rb, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, o = X.o, each = X.each, tx = M.tx;
  var V = { cx: 640, cy: 392, f: 1.36 }, C = { cx: 640, cy: 408, f: 1.16 }, V2 = { cx: 350, cy: 350, f: .72 }, C2 = { cx: 926, cy: 350, f: .65 };
  // the light in its states: a list of [on, options]
  var light = function (T, u, v, L2, z) { return L2.map(function (q) { return X.put(T, 'D60Light', u, v, q[1], { on: q[0], z: z || 1 }); }).join(''); };
  var village = function (T, q, now) { var s = X.ground(T, 'village', q), w = function (n) { return Object.assign({}, q, { now: now && now[n] || [] }); }; [['HomeHouse', -186, 78, { tone: 'brick' }], ['VillageShop', -76, 82, { c: 'sage' }], ['HomeHouse', 168, 80, { tone: 'teal' }], ['D60Tree', -128, 52, {}], ['D60Tree', 112, 50, {}], ['D60Tree', 214, 58, { z: .9 }]].forEach(function (h) { s += X.put(T, h[0], h[1], h[2], w('house'), h[3]); }); return s; };
  var front = function (T, q) { return [[-200, -78, 1.1], [-120, -96, 1], [-20, -84, 1.15], [120, -72, 1], [196, -92, 1.1]].map(function (p) { return X.put(T, 'D60Tree', p[0], p[1], Object.assign({}, q, { now: [] }), { z: p[2] }); }).join(''); };

  S[5] = function () {
    var s = village(V, o(0), { house: ['1@village'] }), pl = X.at(V, 104, 62, 80), li = X.at(V, 42, 40, 60);
    s += X.lab(236, 172, 'One street', o(1, '@street', ['1@street'], 2));
    // the power line comes to the light, behind the light
    s += X.put(V, 'D60Pole', 100, 62, o(3, '@power', ['3@power'])) + part('<path d="M' + pl + ' Q' + (pl[0] + li[0]) / 2 + ',' + (Math.max(pl[1], li[1]) + 22) + ' ' + li + '" fill="none" stroke="#46536E" stroke-width="2.600"/>', KP(o(3, '@power', [])));
    s += light(V, 42, 40, [['green', o(2, '@light', ['2@light', '3@light'], '4@red')], ['red', o(4, '@red', ['4@red'])]], 1.15);
    s += X.put(V, 'Car', 0, 0, o(1, 0, []), { c: 'blue' }, 'v5a') + X.put(V, 'Car', 0, 0, o(4, 0, ['4@light']), { c: 'blue' }, 'v5b') + X.put(V, 'PostVan', 172, -14, o(3, '@repair', ['3@repair'], '4@nobody'), { tone: 'teal', z: .8 }) + front(V, o(0));
    s += part(k.tick(880, 146) + tx(902, 154, 'All people feel safe', 23, X.C.DG, 650), KP(o(2, '@people', [], 3)));
    s += X.lab(816, 196, 'Power', o(3, '@power', [], 4)) + X.lab(1066, 606, 'Repair service', o(3, '@repair', [], 4));
    s += X.sheet(948, 100, 236, 112, o(3, '@check', ['3@check'], '4@nobody'), k.known('schedule', 992, 156, 48) + text(1028, 150, 'Check:', B) + text(1028, 182, 'each year', { c: 'k' })) + X.sheet(948, 100, 236, 112, o(4, '@nobody'), k.known('schedule', 992, 156, 48, { state: 'dead' }) + tx(1028, 150, 'Check:', 24, X.C.DR, 650) + tx(1028, 182, 'nobody came', 22, X.C.DR, 600), X.RED);
    s += X.sheet(96, 510, 300, 126, o(4, '@stays', ['4@stays']), tx(200, 556, 'The car waits', 23, X.C.INK, 650) + tx(200, 596, 'Other cars: 0', 23, X.C.DR, 650)) + M.clock('k5', 148, 573, 34, o(4, '@stays'), { c: X.C.BAD });
    return { s: s, dy: 0, go: each(4, function (n, mv) { var u = n === 1 ? L(1, '@cars', 0) : 0, v = n === 4 ? L(4, '@red', 0) : 0; if (mv && n === 1) X.drive('v5a', V, mv, [[0, -190, -14, 0], [u, -190, -14, 0], [u + 200, -176, -14, 1], [u + 2300, 176, -14, 1], [u + 2500, 190, -14, 0]]); else X.off('v5a');
      if (n === 4) X.drive('v5b', V, mv, [[0, -190, -14, 0], [200, -176, -14, 1], [Math.max(1500, v - 200), -26, -14, 1]]); else X.off('v5b'); var w = n === 4 ? L(4, '@stays', 0) : 0; M.clockTo('k5', mv && n === 4, n === 4 ? [[w, 0], [w + 3600, 2]] : [[0, 0]]); }) };
  };

  var city = function (T, q, now) { var s = X.ground(T, 'city', q), w = function (n) { return Object.assign({}, q, { now: now && now[n] || [] }); }; [['HomeHouse', -196, 108, { flats: 1, tone: 'navy' }], ['GlassHouse', -112, 112, { z: 1.05 }], ['GlassHouse', -60, 104, { z: .8 }], ['Restaurant', 124, 112, { tone: 'sage' }], ['HomeHouse', 200, 108, { flats: 1, tone: 'brick' }]].forEach(function (h) { s += X.put(T, h[0], h[1], h[2], w('house'), h[3]); }); return s; };
  S[6] = function () {
    var s = '', ON = 1, OFF = 3, q = o(ON, 0, [], OFF);
    s += city(C, o(1, 0, [], 3), { house: ['1@city'] });
    s += light(C, -36, 58, [['green', o(1, '@crossing', ['1@crossing'], '2@nobody')], ['', o(2, '@nobody', [], '2@power')], ['green', o(2, '@power', ['2@power', '2@check'], 3)]], 1.2);
    // cars from the back come over the crossing; the bus and a car go to the right
    s += part('<g id="c6b"><g transform="scale(-1 1)">' + k.draw('Car', 0, 0, C.f, { c: 'blue' }) + '</g></g>', KP(o(1, '@roads', [], 3))) + part('<g id="c6c"><g transform="scale(-1 1)">' + k.draw('Car', 0, 0, C.f, {}) + '</g></g>', KP(o(1, '@roads', [], 3)));
    s += X.put(C, 'Car', 0, 0, o(1, '@roads', [], 3), {}, 'c6d') + X.put(C, 'SchoolBus', 0, 0, o(1, '@buses', ['1@buses'], 3), { kids: 4, z: .8 }, 'c6a');
    s += [['Tom', -96, -78], ['Grace', -70, -84], ['Jack', 92, -92], ['Emma', 118, -80]].map(function (p, i) { var z = X.at(C, p[1], p[2]); return part(k.draw('Figure', z[0], z[1], C.f * .72, { who: p[0], flip: i % 2 }), KP(o(1, L(1, '@people', 0) + i * 120, ['1@people'], 3))); }).join('');
    s += X.lab(232, 566, 'With no light, nobody gets through', o(2, '@through', [], '2@power')) + X.sheet(900, 104, 284, 92, o(2, '@power', ['2@worth'], 3), k.tick(930, 150) + text(956, 144, 'Power and check:', B) + text(956, 176, 'worth the money', { c: 'k' }));
    // the two places side by side, with the same light
    s += village(V2, o(3, 0)) + light(V2, 42, 40, [['green', o(3, 0, ['3@same', '4@light'], '5@power')], ['', o(5, '@power', ['5@light'])]], 1.5) + X.put(V2, 'Car', 0, 0, o(5, 0), { c: 'blue' }, 'c6v') + front(V2, o(3, 0));
    s += city(C2, o(3, 0, [], '5@mesh')) + light(C2, -36, 58, [['green', o(3, 0, ['3@same', '4@light'], '5@mesh')]], 1.5) + X.put(C2, 'Car', -80, 22, o(3, 0, [], '5@mesh'), {}) + X.put(C2, 'SchoolBus', 60, -24, o(3, 0, [], '5@mesh'), { kids: 4, z: .8 });
    s += X.lab(640, 124, 'The same light', o(3, '@same', ['3@same'], 4)) + X.lab(640, 124, 'The mesh is such a light', o(4, '@mesh', ['4@mesh'], 5)) + X.sheet(150, 546, 376, 84, o(3, '@place', ['3@place'], 4), text(338, 597, 'Not worth the work', { a: 'middle', s: 'font-weight:650' })) + X.sheet(752, 546, 376, 84, o(3, '@place', ['3@place'], 4), k.tick(800, 588) + text(826, 597, 'Worth the work', { s: 'font-weight:650' }));
    s += X.sheet(150, 546, 376, 84, o(4, '@three', ['4@three', '4@village'], 5), k.known('python', 200, 588, 44) + text(236, 597, 'An app with 3 programs', { s: 'font-weight:650' })) + X.sheet(752, 546, 376, 84, o(4, '@three', [], '5@mesh'), k.known('cluster', 802, 588, 44) + text(838, 597, 'Many programs', { s: 'font-weight:650' }));
    s += X.sheet(128, 546, 420, 84, o(5, '@lets', ['5@pass']), k.tick(168, 588) + text(194, 597, 'No power: cars pass with care', { s: 'font-weight:650;font-size:23px' }));
    s += X.px([700, 280, 150, 96], o(5, '@mesh', []), { t: 'proxy', fs: 24 }) + X.px([1034, 280, 150, 96], o(5, '@mesh', []), { t: 'proxy', fs: 24 }) + X.wire('M854,328 H1030', o(5, '@mesh')) + M.call('q6', { z: 1.6 }) + X.sheet(732, 546, 420, 84, o(5, '@refuses', []), k.xmark(772, 588) + tx(798, 596, 'An ended paper: no call', 23, X.C.DR, 650), X.RED);
    var P = function (id, u, v, a) { var z = X.at(C, u, v); k.fly(id, false, [[0, z, a === undefined ? 1 : a]]); };
    return { s: s, dy: 0, go: each(5, function (n, mv) {
      // c6a bus, c6d car (both to the right), c6b and c6c (towards us)
      if (n === 1 && mv) { var u = L(1, '@buses', 0), r = L(1, '@roads', 0); X.drive('c6a', C, mv, [[0, -200, -24, 0], [u, -200, -24, 0], [u + 160, -190, -24, 1], [u + 1500, -120, -24, 1]]); X.drive('c6d', C, mv, [[0, -200, 22, 0], [r, -200, 22, 0], [r + 160, -190, 22, 1], [r + 1300, -96, 22, 1]]); X.drive('c6b', C, mv, [[0, 0, 130, 0], [r, 0, 130, 0], [r + 160, 0, 126, 1], [r + 900, 0, 96, 1]]); X.drive('c6c', C, mv, [[0, 42, 134, 0], [r, 42, 134, 0], [r + 160, 42, 130, 1], [r + 1000, 42, 100, 1]]); }
      else if (n === 2 && mv) { var a = L(2, '@nobody', 0), g = L(2, '@power', 0) + 300; X.drive('c6b', C, mv, [[a, 0, 96], [a + 700, 0, 52], [g + 1200, 0, 52], [g + 1900, 0, 86]]); X.drive('c6c', C, mv, [[a, 42, 100], [a + 800, 42, 24], [g, 42, 24], [g + 900, 42, -112]]); X.drive('c6a', C, mv, [[a, -120, -24], [a + 900, -82, -24], [g + 800, -82, -24], [g + 2300, 132, -24]]); X.drive('c6d', C, mv, [[a, -96, 22], [a + 700, -48, 22], [g + 700, -48, 22], [g + 1900, 130, 22]]); }
      else if (n === 1) { P('c6a', -120, -24); P('c6d', -96, 22); P('c6b', 0, 96); P('c6c', 42, 100); } else { P('c6a', 132, -24); P('c6d', 130, 22); P('c6b', 0, 86); P('c6c', 42, -112); }
      if (n === 5 && mv) { var w = L(5, '@lets', 0); X.drive('c6v', V2, mv, [[0, -190, -14, 0], [200, -170, -14, 1], [w, -30, -14, 1], [w + 2200, 120, -14, 1]]); } else if (n === 5) X.drive('c6v', V2, false, [[0, 120, -14, 1]]); else X.off('c6v');
      if (n === 5) { var z = L(5, '@refuses', 0); M.callTo('q6', mv, [{ at: Math.max(0, z - 700), to: 'M854,328 H942', ms: 600, s: 'go' }, { at: z, s: 'bad' }]); } else M.callOff('q6'); }) };
  };
})();
