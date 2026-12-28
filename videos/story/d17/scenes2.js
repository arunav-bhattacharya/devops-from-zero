/* Steps 5 and 6, the comparison: a cook who rents a kitchen in each town, and then travels with a caravan. Soft 3D. Two places in each step: L at the left, R at the right. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, each = k.each, at = k.at, F = k.F, A = [354, 432], R = [926, 432], COOK = k.D17COOK;
  // the paper with the recipe, from the front
  var recipe = function (id, o) { return part('<g id="' + id + '" class="own"><rect x="-17" y="-22" width="34" height="44" rx="3" fill="#fff" stroke="#5A6884" stroke-width="1.600"/><rect x="-11" y="-16" width="22" height="7" rx="2" fill="#C07F6E"/><path d="M-11,-2 h22 M-11,5 h22 M-11,12 h14" stroke="#8792A8" stroke-width="2.400" stroke-linecap="round"/></g>', KP(Object.assign({ now: [] }, o))); };

  S[5] = function () {
    var s = '', c1 = at(A, 22, -18), c2 = at(R, 22, -18), h1 = [c1[0] + 34, c1[1] - 62], h2 = [c2[0] + 34, c2[1] - 62], CV = [690, 494];
    s += k.room('D17Kitchen', A, { on: 2, off: 5, now: ['2@kitchen', '3@good'], wait: '@place' }) + k.room('D17Kitchen', R, { on: 3, off: '4@soup', now: ['3@old'], wait: '@next' }, { old: 1 }) + k.room('D17Kitchen', R, { on: 4, off: 5, now: ['4@fails'], wait: '@soup' }, { old: 1, over: 1 });
    s += k.man('k5', 'Cook', Object.assign({ pose: 'carry' }, COOK), [0, 0], { on: 0, now: ['1@cook', '2@cook'] }) + recipe('r5', { on: 0 });
    // where the cook works in the first sentence: three towns
    s += t.tag('A cook sells soup', 640, 132, { on: 1, off: 2, now: ['1@cook'], wait: '@cook' });
    [['May', 1], ['June', 2], ['July', 3]].forEach(function (q, i) { s += k.duo(150 + i * 340, 546, 300, 'Town ' + (i + 1), q[0], { on: 1, off: 2, now: [], wait: L(1, '@month', 0) + i * 260 }, '#C07F6E'); });
    s += t.tag('A rented kitchen', 354, 118, { on: 2, off: '3@good', now: ['2@rents'], wait: '@rents' }) + t.tag('A good stove', 354, 118, { on: 3, off: 5, now: ['3@good'], wait: '@good' }) + t.tag('An old stove, small pots', 926, 118, { on: 3, off: 5, now: ['3@old'], wait: '@old' });
    s += t.tag('Good soup', 354, 622, { on: 3, off: 5, now: [], wait: '@stove' }) + t.tag('The same recipe', 926, 622, { on: 4, off: '4@soup', now: ['4@recipe'], wait: '@recipe' }) + t.tag('The soup fails', 926, 622, { on: 4, off: 5, now: ['4@fails'], wait: '@soup' });
    // the caravan
    s += k.obj('v5', 'D17Caravan', CV, { on: 5, now: [], wait: 0 }, { open: 1 }, 2.9) + t.tag('A caravan', 690, 112, { on: 5, now: ['5@caravan'], wait: '@caravan' }) + t.tag('Its own kitchen in it', 690, 622, { on: 5, now: ['5@kitchen'], wait: '@kitchen' });
    var P0 = [640, 490], P5 = [290, 580];
    return { s: s, dy: 0, go: each(5, function (n, mv) {
      var C = [P0, P0, c1, c2, c2, P5][n], z = n < 2 ? 2.3 : n === 5 ? 1.9 : 1, off = [34 * z, -62 * z];
      k.go('k5', false, [[0, C, 1, z]]); k.go('r5', false, [[0, [C[0] + off[0], C[1] + off[1]], 1, z]]); if (!mv) return;
      var both = function (keys) { k.go('k5', mv, keys); k.go('r5', mv, keys.map(function (q) { return [q[0], [q[1][0] + 34 * q[3], q[1][1] - 62 * q[3]], q[2], q[3]]; })); };
      if (n === 2) { both([[0, P0, 1, 2.3], [100, P0, 1, 2.3], [800, c1, 1, 1]]); }
      if (n === 3) { var b = L(3, '@next', 0); both([[0, c1, 1, 1], [b, c1, 1, 1], [b + 1100, c2, 1, 1]]); }
      if (n === 5) { var v = L(5, '@caravan', 0); both([[0, c2, 0, 1], [200, P5, 0, 1.9], [500, P5, 1, 1.9]]); k.go('v5', mv, [[0, [-64, -32], 0], [Math.max(0, v - 300), [-64, -32], 0], [Math.max(100, v - 60), [-50, -25], 1], [v + 700, [0, 0], 1]]); }
    }) };
  };

  // step 6: two camp sites. The same caravan stands on each one
  S[6] = function () {
    var s = '', G = 1.56, FA = [350, 398], FB = [930, 398], CZ = 1.72, a0 = [16, 14], pa = at(FA, a0[0], a0[1], 0, G), pb = at(FB, a0[0], a0[1], 0, G), qa = at(FA, -90, 2, 0, G), qb = at(FB, -90, 2, 0, G), ga = at(FA, -14, -50, 0, G), gb = at(FB, -14, -50, 0, G);
    var site = function (P0, o, f) { return part(k.under(P0[0], P0[1], 112, 70, G) + k.draw('D17Site', P0[0], P0[1], G, f), KP(o)); };
    s += site(FA, { on: 0, now: ['2@site', '6@site'] }) + site(FB, { on: 1, now: [], wait: '@each' }, { c2: 1 });
    // water and power: two lines from the post to the caravan
    [[qa, FA, 'a'], [qb, FB, 'b']].forEach(function (q, i) { var o = { on: 2, now: [], wait: '@water' }, o2 = { on: 2, now: [], wait: '@power' }, m = at(q[1], -38, 2, 0, G), m2 = at(q[1], -38, 10, 0, G);
      s += part(k.halo(q[0][0], q[0][1], 26, 13) + k.draw('D17Post', q[0][0], q[0][1], G * 1.35), KP({ on: 2, wait: '@place', now: ['2@water'] }));
      s += part('<path class="own" d="M' + q[0][0] + ',' + (q[0][1] - 40) + ' Q' + (q[0][0] + 34) + ',' + (q[0][1] + 20) + ' ' + m[0] + ',' + (m[1] - 14) + '" fill="none" stroke="#3E73C9" stroke-width="5" stroke-linecap="round"/>', KP(o)) + part('<path class="own" d="M' + q[0][0] + ',' + (q[0][1] - 22) + ' Q' + (q[0][0] + 24) + ',' + (q[0][1] + 44) + ' ' + m[0] + ',' + (m[1] - 2) + '" fill="none" stroke="#C99526" stroke-width="5" stroke-linecap="round"/>', KP(o2)); });
    s += k.obj('v6a', 'D17Caravan', pa, { on: 0, now: ['1@kitchen', '5@kitchen'] }, { open: 1, cook: 1 }, CZ, '') + k.obj('v6b', 'D17Caravan', pb, { on: 1, wait: 0, now: ['5@kitchen'] }, { open: 1, cook: 1 }, CZ);
    s += k.man('g6a', 'Figure', { top: '#5E9698', topD: '#47787B', pants: '#465069', pantsD: '#394259', hair: '#4A3325', cut: 'short', wears: 'tee', pose: 'carry' }, [0, 0], { on: 4, wait: 0, now: ['4@guests'] }, 1.25) + k.man('g6b', 'Figure', { top: '#B0757C', topD: '#935C64', pants: '#4A4F5E', pantsD: '#3B404D', hair: '#C2A27E', cut: 'bob', wears: 'cardigan', pose: 'carry' }, [0, 0], { on: 4, wait: 0, now: ['4@guests'] }, 1.25);
    s += part('<g id="b6a">' + k.draw('CreamSoup', 0, 0, 1.7) + '</g><g id="b6b">' + k.draw('CreamSoup', 0, 0, 1.7) + '</g>', KP({ on: 4, wait: 0, now: [] }));
    s += t.tag('The same soup', 346, 112, { on: 1, off: 2, now: ['1@soup'], wait: '@same' }) + t.tag('The same soup', 934, 112, { on: 1, off: 2, now: ['1@soup'], wait: '@town' });
    s += t.tag('A place, water, power', 346, 112, { on: 2, off: 3, now: ['2@place'], wait: '@place' }) + t.tag('Here it is the same', 934, 112, { on: 2, off: 3, now: ['2@power'], wait: '@power' });
    s += t.tag('The stove of the site', 640, 112, { on: 3, off: 4, now: ['3@stove'], wait: '@stove' }) + t.tag('The cook does not use it', 640, 612, { on: 3, off: 4, now: ['3@not#2'], wait: '@cook' }) + t.tag('One window for all guests', 640, 112, { on: 4, off: 5, now: ['4@window'], wait: '@window' });
    [[FA, 0], [FB, 1]].forEach(function (q) { var e = at(q[0], 66, -46, 0, G); s += part(k.halo(e[0], e[1], 46, 22) + k.draw('D17Stove', e[0], e[1], G * 1.1, { old: q[1] }), KP({ on: 3, now: ['3@stove'], wait: '@stove' })); });
    // the pairs
    s += part(k.label(350, 112, 'The cook = your program', null, { icon: 'source' }), { on: 5, now: ['5@cook'], wait: '@cook' }) + part(k.label(930, 112, 'The kitchen = its files, its Python', null, { icon: 'python' }), { on: 5, now: ['5@kitchen'], wait: '@kitchen' }) + part(k.label(350, 616, 'The camp site = the server', null, { icon: 'server' }), { on: 6, now: ['6@site'], wait: '@camp' }) + part(k.label(930, 616, 'The window = the port', null, { icon: 'network' }), { on: 6, now: [], wait: '@server' });
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      var wa = [ga[0] + 58, ga[1] + 2], wb = [gb[0] + 58, gb[1] + 2], ba = [wa[0] + 25, wa[1] - 58], bb = [wb[0] + 25, wb[1] - 58], sa = at(FA, -22, -26, 34, G), sb = at(FB, -22, -26, 34, G);
      k.see('v6a', 1); k.see('v6b', n > 0 ? 1 : 0); k.go('g6a', false, [[0, wa]]); k.go('g6b', false, [[0, wb]]); k.go('b6a', false, [[0, ba]]); k.go('b6b', false, [[0, bb]]); if (!mv) return;
      if (n === 1) { var tr = L(1, '@travels', 0); k.go('v6a', mv, [[0, [-150, -75], 1], [Math.max(100, tr - 300), [-150, -75], 1], [tr + 900, [0, 0], 1]]); } if (n === 1) { var e = L(1, '@each', 0); k.go('v6b', mv, [[0, [-420, -210], 0], [e - 300, [-240, -120], 0], [e - 100, [-220, -110], 1], [e + 1100, [0, 0], 1]]); }
      if (n === 4) { var g = L(4, '@guests', 0), w = L(4, '@soup', 0); [['g6a', wa], ['g6b', wb]].forEach(function (q) { var f = [q[1][0] + 90, q[1][1] + 45]; k.go(q[0], mv, [[0, f, 0], [g - 200, f, 0], [g, f, 1], [g + 700, q[1], 1]]); }); [['b6a', sa, ba], ['b6b', sb, bb]].forEach(function (q) { k.go(q[0], mv, [[0, q[1], 0], [Math.max(g + 800, w - 100), q[1], 0], [Math.max(g + 900, w), q[1], 1], [Math.max(g + 1700, w + 900), q[2], 1]]); }); }
    }) };
  };
})();
