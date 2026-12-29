/* Steps 6 to 10: why outside of the image, the ConfigMap, the variable, envFrom, the way of a setting. The lines of the files are those of labs/bookshop-shop. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mn = k.mn, C = k.C, NAVY = k.NAVY, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)';

  S[6] = function () {
    var s = '', W = 532, FH = 330, crate = function (x, y, w, h, n, f) { return k.crate(x, y, w, h, n, Object.assign({ sign: 'image', c: '#6F93B8' }, f)); };
    s += part('<rect class="hl" x="204" y="184" width="452" height="192" rx="20"/>' + crate(210, 190, 440, 180, 'bookshop:1.4', { fs: 32 }), KP({ on: 0, off: '2@runs', now: ['1@image', '2@image'] })) + part(k.price(920, 280, 4, 92), KP({ on: 1, off: '2@runs', now: [], wait: '@price' })) + t.ar('M' + (920 - k.priceW(4, 92) / 2 - 12) + ',280 H672', [660, 280], { on: 1, off: '2@runs', now: [], wait: '@outside' }, '#5F6F8C', { dash: 1, a: 180 }) + t.txt(920, 370, 'It stands outside', { on: 1, off: '2@runs', wait: '@outside' }, { a: 'middle', s: 'font-size:24px;font-weight:650' });
    [['The test cluster', '@test', 0, 'basket-test', 'c6a'], ['Production', '@production', 4, 'basket', 'c6b']].forEach(function (q, i) { var x = 96 + i * 556;
      s += k.field(x, 112, W, FH, { on: 2, now: ['2' + q[1]], wait: q[1] }, { c: '#EEF4FF', s: '#326CE5' }) + part(k.known('cluster', x + 34, 142, 32) + tx(x + 60, 150, q[0], 24, 0, 650), KP({ on: 2, wait: q[1] }));
      s += part('<rect class="hl" x="' + (x + 18) + '" y="170" width="' + (W - 36) + '" height="96" rx="16"/>' + crate(x + 24, 176, W - 48, 84, 'bookshop:1.4'), KP({ on: 2, now: ['5@image'], wait: q[1] })) + k.cfg(q[4], x + 24, 274, W - 48, { vals: [q[2]], rows: [['DELIVERY_PRICE', 'P'], ['BASKET_HOST', q[3]]], name: 'shop-config', ro: [{ on: 3, wait: '@price', now: ['3@price'] }, { on: 3, wait: '@address', now: ['3@address'] }] }, { on: 3, now: ['5@settings'], wait: '@settings' }); });
    // the wrong way
    s += k.field(96, 456, 1088, 184, { on: 4, now: [], wait: '@if' }, { c: '#FBF3EE', s: '#C98F80', dash: 1 });
    [[120, 4, '@price', 'It ran in the test', 1, '@needs'], [664, 6, '@new', 'Nobody tested it', 0, '@nobody']].forEach(function (q) { s += part('<g>' + k.crate(q[0], 478, 280, 140, '', { c: '#A7A2A0' }) + k.price(q[0] + 140, 548, q[1], 60) + '</g>', KP({ on: 4, now: [], wait: q[2] })) + part(tx(q[0] + 300, 536, q[4] ? 'Image 1' : 'Image 2', 24, 0, 650), KP({ on: 4, wait: q[2] })) + part(tx(q[0] + 300, 572, q[3], 23, 0, 600, q[4] ? 0 : '#8E3A26'), KP({ on: 4, wait: q[5] })); });
    return { s: s, dy: 0 };
  };

  S[7] = function () {
    var s = '', X = 620, W = 564, F = k.FCFG(4), y = function (i) { return 184 + i * 37; };
    s += k.field(96, 112, 500, 300, { on: 0, now: ['1@cluster'] }, { c: '#EEF4FF', s: '#326CE5' }) + part(k.known('cluster', 130, 142, 32) + tx(156, 150, 'Cluster', 23, 0, 650), KP({ on: 0 }));
    s += k.cfg('c7', 116, 180, 460, { vals: [4], rows: k.R3, kind: 'ConfigMap', ro: [{ on: 2, wait: '@three', now: ['3@one'] }, { on: 2, wait: L(2, '@three', 0) + 260 }, { on: 2, wait: L(2, '@three', 0) + 520 }] }, { on: 1, now: ['1@configmap', '2@name'], wait: '@object' });
    s += t.txt(136, 268, 'Name', { on: 1, off: '2@three', wait: '@names' }, { s: 'font-size:24px;font-weight:650' }) + t.txt(556, 268, 'Value', { on: 1, off: '2@three', wait: '@values' }, { a: 'end', s: 'font-size:24px;font-weight:650' }) + part([0, 1, 2].map(function (i) { var yy = 296 + i * 36; return '<rect class="own" x="136" y="' + yy + '" width="' + [170, 130, 150][i] + '" height="14" rx="7" fill="#C9D5E8"/><rect class="own" x="' + (556 - [40, 90, 120][i]) + '" y="' + yy + '" width="' + [40, 90, 120][i] + '" height="14" rx="7" fill="#C9D5E8"/>'; }).join(''), KP({ on: 1, off: '2@three', wait: '@names' }));
    s += k.duoI('configmap', X, 112, W, 'ConfigMap', 'A small list of names and values', { on: 1, off: 3, now: ['1@configmap'], wait: '@configmap' }, {}, { on: 1, off: 3, wait: '@small' }) + k.duoI('bookshop', X, 230, W, 'shop-config', 'Three settings for the shop', { on: 2, off: 3, now: ['2@name'], wait: '@name' }, {}, { on: 2, off: 3, wait: '@three' });
    s += t.ide(X, 112, W, 376, 'shop-config.yaml', { on: 3, now: ['3@one'], wait: 0 });
    F.forEach(function (q, i) { s += t.src(X + 12, y(i), W - 24, i + 1, q, { on: 3, now: i === 5 ? ['3@name'] : [], wait: 150 + i * 60 }); });
    s += k.ring(X + 72 + 18 * 12 + 1, y(5) - 13, 38, 26, 6, { on: 4, off: 5, wait: '@quotes' });
    s += k.duo(X, 512, W, 'Name: DELIVERY_PRICE', 'Value: 4', { on: 3, off: 4, now: [], wait: '@name' }, NAVY, 0, { on: 3, off: 4, wait: '@value' }) + k.duo(X, 512, W, '"4" stands in quotes', 'Each value is a text, not a number', { on: 4, now: ['4@quotes'], wait: '@quotes' }, NAVY, 0, { on: 4, wait: '@each' });
    // who can read it
    s += k.field(96, 436, 500, 204, { on: 5, now: ['5@list'], wait: '@list' }) + part([0, 1, 2].map(function (i) { return k.known('person', 146 + i * 62, 484, 46); }).join('') + tx(318, 492, 'The team can read it', 24, 0, 650), KP({ on: 5, wait: '@not' }));
    s += part('<rect class="own" x="120" y="534" width="452" height="82" rx="12" fill="#FBF0EC" stroke="#B4553F" stroke-width="2" stroke-dasharray="9 7"/>' + k.known('key', 160, 575, 40, { state: 'dead' }) + tx(196, 583, 'A password: not here', 24, 0, 650, '#8E3A26'), KP({ on: 5, now: [], wait: '@password' }));
    return { s: s, dy: 0 };
  };

  S[8] = function () {
    var s = '', X = 96, W = 560, RX = 684, RW = 500, big = function (n) { return { on: n }; };
    s += part(k.podHole(X, 112, W, 528), KP({ on: 0 }));
    s += '<g id="p8g">' + k.open42(X, 112, W, 528, 'bookshop', { on: 0, now: ['2@program', '5@container'] }) + k.env('e8', X + 48, 268, 'DELIVERY_PRICE', [4, 6], { on: 1, now: ['1@environment', '2@value', '3@delivery'], wait: '@environment' }, { z: 28, h: 64 })
      + t.ar('M' + (X + 200) + ',310 V396', [X + 200, 408], { on: 2, now: [], wait: '@starts' }, NAVY, { a: 90 }) + t.txt(X + 226, 366, 'One time, at the start', { on: 2, wait: '@starts' }, { s: 'font-size:24px;font-weight:650' }) + k.page42('g8', X + 48, 424, 464, [4, 6], { on: 2, now: [], wait: '@starts' }, { h: 130 }) + '</g>';
    s += k.duoI('settings', RX, 112, RW, 'Environment variable', 'A value with a name', { on: 1, now: ['1@environment'], wait: '@environment' }, {}, { on: 2, wait: '@value' });
    s += t.ide(RX, 230, RW, 128, 'shop.py', { on: 3, now: ['3@code'], wait: '@code' }) + t.src(RX + 12, 312, RW - 24, 0, 'os.environ.get(' + D.s('"DELIVERY_PRICE"') + ')', { on: 3, now: ['3@line'], wait: '@line' });
    // a new value from outside comes back
    s += k.field(RX, 382, RW, 258, { on: 4, off: 5, now: [], wait: '@after' }) + t.txt(RX + RW / 2, 424, 'From outside', { on: 4, off: 5, wait: '@outside' }, { a: 'middle', s: 'font-size:24px;font-weight:650' }) + part('<g id="b8">' + k.price(RX + 250, 500, 6, 76) + '</g>', { on: 4, off: 5, cls: 'keep', wait: '@nobody' }) + part(k.xmark(RX + 132, 590) + tx(RX + 158, 598, 'No change after the start', 24, 0, 650, '#8E3A26'), KP({ on: 4, off: 5, wait: '@change' })) + part(k.lock(X + 480, 262, 1.7, k.PC[4]), KP({ on: 4, off: 5, wait: '@after' }));
    s += k.duoI('container', RX, 382, RW, 'A new container', 'It gets a new value: 6', { on: 5, now: ['5@container'], wait: '@new' }, {}, { on: 5, wait: '@value' });
    return { s: s, dy: 0, go: k.each42(5, function (n, mv) { var u = L(5, '@new', 0), z = mv && n === 5;
      k.fly('p8g', z, z ? [[0, [0, 0], 1], [100, [0, 0], 1, E], [Math.max(400, u - 200), [0, 40], 0], [Math.max(401, u - 199), [0, -26], 0], [Math.max(500, u + 100), [0, -20], 1, E], [Math.max(900, u + 600), [0, 0], 1]] : [[0, [0, 0], 1]]);
      k.envTo('e8', z, n < 5 || z ? 4 : 6, z ? [[Math.max(420, u - 180), 6]] : []); k.pageTo('g8', z, n < 5 || z ? 4 : 6, z ? [[Math.max(420, u - 180), 6]] : []);
      if (mv && n === 4) { var a = L(4, '@nobody', 0) + 300; k.fly('b8', mv, [[0, [30, 0], 1], [a, [30, 0], 1, E], [a + 500, [-138, 0], 1, E], [a + 900, [30, 0], 1]]); } else k.fly('b8', false, [[0, [30, 0], 1]]); }) };
  };

  S[9] = function () {
    var s = '', W = 560, y = function (i) { return 178 + i * 33; }, RX = 680, RW = 504, BY = 392, F = k.FSHOP(), Y = k.Y, CW = 400, PX = 690, PW = 494, ry = function (i) { return BY + 81 + i * 46; };
    s += t.ide(96, 112, W, 266, 'bookshop.yaml', { on: 0, now: ['1@deployment', '4@file'] });
    [F[0], F[1]].forEach(function (q, i) { s += t.src(108, y(i), W - 24, 20 + i, q, { on: 0, now: [] }); });
    ['          ' + Y('env'), '            - ' + Y('name', D.s('DELIVERY_PRICE')), '              ' + Y('value', D.s('"4"')), '            - ' + Y('name', D.s('BASKET_HOST'))].forEach(function (q, i) { s += t.src(108, y(2 + i), W - 24, 22 + i, q, { on: 2, off: '2@shorter', now: ['2@name'], wait: L(2, '@name', 0) + i * 200 }); });
    [F[2], F[3], F[4], '          ' + Y('readinessProbe')].forEach(function (q, i) { s += t.src(108, y(2 + i), W - 24, 22 + i, q, { on: 2, now: i === 2 ? ['3@shop', '5@name'] : i < 3 ? ['2@envfrom'] : [], wait: '@shorter+200' }); });
    s += k.duoI('deployment', RX, 112, RW, 'bookshop.yaml', 'The Deployment file of the shop', { on: 1, now: ['1@file', '4@file'], wait: '@deployment' });
    s += k.duo(RX, 224, RW, 'One by one', 'Each name, and each value', { on: 2, off: '2@shorter', now: [], wait: '@one' }, C.GR) + k.duo(RX, 224, RW, 'envFrom', 'The full list, in three lines', { on: 2, off: 5, now: ['2@envfrom'], wait: '@shorter+200' }, C.OK) + t.txt(RX + 26, 356, 'This file does not change', { on: 4, off: 5, wait: '@not' }, { s: 'font-size:24px;font-weight:650;fill:#2F7D55' });
    s += t.txt(RX + 4, 244, 'Another cluster: the same name', { on: 5, wait: '@only' }, { s: 'font-size:23px;font-weight:650' }) + k.cfg('c9b', RX, 262, RW, { vals: [0] }, { on: 5, now: ['5@name'], wait: '@only' });
    // the list and the container
    s += k.cfg('c9', 96, BY, CW, { vals: [4], rows: k.R3.concat([['LANGUAGE', 'en']]), ro: [{ on: 0, now: [] }, { on: 0, now: [] }, { on: 0, now: [] }, { on: 4, now: ['4@row'], wait: '@row' }] }, { on: 0, now: ['1@things', '3@list'] });
    s += part(k.podHole(PX, BY, PW, 250), KP({ on: 0 })) + '<g id="p9g">' + part('<rect class="hl" x="' + (PX - 7) + '" y="' + (BY - 7) + '" width="' + (PW + 14) + '" height="264" rx="25"/>' + k.podOpen(PX, BY, PW, 250, 'bookshop', {}), KP({ on: 0, now: ['1@things'] }));
    s += t.txt(PX + PW / 2, BY + 140, 'It has no settings yet', { on: 0, off: '3@variable' }, { a: 'middle', s: 'font-size:24px;font-weight:600;fill:#5B6B85' });
    [['DELIVERY_PRICE', 4], ['BASKET_HOST', 'basket'], ['PRICES_URL', 'http://prices'], ['LANGUAGE', 'en']].forEach(function (q, i) { s += k.env('e9' + i, PX + 28, ry(i), q[0], [q[1]], { on: i < 3 ? 3 : 4, now: [], wait: i < 3 ? L(3, '@variable', 0) + i * 260 : L(4, '@more', 0) + 1400 }, { z: 21, h: 38 }); });
    s += '</g>';
    [0, 1, 2, 3].forEach(function (i) { s += t.ar('M' + (96 + CW + 8) + ',' + ry(i) + ' H' + (PX + 6), [PX + 18, ry(i)], { on: i < 3 ? 3 : 4, now: [], wait: i < 3 ? L(3, '@variable', 0) + i * 260 - 200 : L(4, '@more', 0) + 1200 }, '#4F7DB8'); });
    s += part('<rect class="own" x="' + (PX + PW - 158) + '" y="' + (BY + 12) + '" width="142" height="32" rx="10" fill="#3F8F5F"/>' + tx(PX + PW - 87, BY + 35, 'New start', 21, 'middle', 650, '#fff'), KP({ on: 4, off: 5, wait: L(4, '@more', 0) + 1100 }));
    return { s: s, dy: 0, go: k.each42(5, function (n, mv) { var u = L(4, '@more', 0) + 500; if (mv && n === 4) k.fly('p9g', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 300, [0, 26], 0], [u + 301, [0, -20], 0], [u + 420, [0, -16], 1, E], [u + 800, [0, 0], 1]]); else k.fly('p9g', false, [[0, [0, 0], 1]]); }) };
  };

  S[10] = function () {
    var s = '', FY = 112, FH = 340, F = [[96, 350, 'Store', '@store', 2], [486, 230, 'Fetch', '@fetch', 3], [844, 340, 'Start', '@start', 4]], GX = 780, VY = 330, go;
    F.forEach(function (q, i) { s += k.field(q[0], FY, q[1], FH, { on: 1, now: [q[4] + q[3]], wait: q[3] }, i ? { c: '#F7F9FD' } : { c: '#EEF4FF', s: '#326CE5' }) + k.num(q[0] + 32, FY + 34, i + 1, { on: 1, wait: q[3] }) + t.txt(q[0] + 58, FY + 44, q[2], { on: 1, wait: q[3] }, { s: 'font-size:29px;font-weight:700' }); });
    s += k.cfg('c10', 112, 208, 318, { vals: [4, 6] }, { on: 2, now: ['2@configmap', '6@change'], wait: '@configmap' }) + t.txt(271, 366, 'It waits in the cluster', { on: 2, wait: '@waits' }, { a: 'middle', s: 'font-size:23px;font-weight:600' });
    s += part(k.known('kubelet', 601, 246, 92) + tx(601, 326, 'kubelet', 24, 'middle', 650), KP({ on: 3, wait: '@kubelet' })) + t.txt(601, 366, 'The helper', { on: 3, wait: '@helper' }, { a: 'middle', s: 'font-size:23px;font-weight:600' }) + t.txt(601, 396, 'on each server', { on: 3, wait: '@server' }, { a: 'middle', s: 'font-size:23px;font-weight:600' });
    s += part(k.podOpen(858, 176, 312, 256, 'bookshop', {}), KP({ on: 4, wait: '@container' })) + k.env('e10', 872, 262, 'DELIVERY_PRICE', [4], { on: 4, now: [], wait: '@variables' }) + k.page42('g10', 872, 316, 284, [4], { on: 4, now: [], wait: '@reads' }, { h: 96, head: 'App' });
    s += t.ar('M452,262 H530', [542, 262], { on: 3, now: [], wait: '@reads' }, '#4F7DB8') + k.gate('gt', GX, 262, { on: 4, now: ['5@way', '6@itself'], wait: 0 }) + part('<path class="own" d="M664,262 H' + (GX - 50) + '" stroke="#4F7DB8" stroke-width="3" stroke-linecap="round"/>', KP({ on: 4, wait: '@gets' })) + t.ar('M' + (GX + 14) + ',262 H844', [856, 262], { on: 4, wait: '@gets' }, '#4F7DB8');
    s += part('<g id="v10">' + k.val(0, 0, 4, 48) + '</g>', { on: 0, cls: 'keep' }) + part('<g id="w10">' + k.val(0, 0, 6, 48) + '</g>', { on: 0, cls: 'keep' });
    var card = function (y, a, b, ok, o, o2) { return part('<rect class="hl" x="90" y="' + (y - 6) + '" width="1100" height="82" rx="18"/><rect class="sheet" x="96" y="' + y + '" width="1088" height="70" rx="13"/>' + (ok ? k.tick(130, y + 35) : k.xmark(130, y + 35)) + tx(160, y + 43, a, 25, 0, 650), KP(o)) + part(tx(620, y + 43, b, 24, 0, 600, ok ? '#2F7D55' : '#8E3A26'), KP(o2)); };
    s += card(478, 'A new container', 'The way is open', 1, { on: 5, now: ['5@only'], wait: '@open' }, { on: 5, wait: '@open' }) + card(564, 'A running container', 'The way is closed, so the app keeps 4', 0, { on: 5, now: ['6@itself'], wait: '@container' }, { on: 5, wait: '@container' });
    var A = [404, 289], K1 = [625, 262], G1 = [740, 262], Z = [1090, 262];
    return { s: s, dy: 0, go: k.each42(6, function (n, mv) { var u, v; k.see('v10', 0); k.see('w10', 0);
      k.cfgTo('c10', mv && n === 6, n < 6 || mv ? 4 : 6, n === 6 && mv ? [[L(6, '@change', 0), 6]] : []);
      k.gateTo('gt', mv && n > 3, n === 4 ? (mv ? 'c' : 'o') : n === 5 ? (mv ? 'o' : 'c') : 'c', !mv ? [] : n === 4 ? [[L(4, '@gets', 0) - 200, 'o']] : n === 5 ? [[L(5, '@container', 0) + 200, 'c']] : []);
      if (!mv) return;
      if (n === 3) { u = L(3, '@reads', 0); k.fly('v10', mv, [[0, A, 0], [u, A, 0], [u + 120, A, 1, E], [u + 900, K1, 1], [u + 1500, K1, 1], [u + 1700, K1, 0]]); }
      if (n === 4) { u = L(4, '@gets', 0); k.fly('v10', mv, [[0, K1, 0], [u - 300, K1, 0], [u - 160, K1, 1, E], [u + 800, Z, 1], [u + 980, Z, 0]]); }
      if (n === 6) { u = L(6, '@change', 0) + 500; k.fly('w10', mv, [[0, A, 0], [u, A, 0], [u + 120, A, 1, E], [u + 1100, G1, 1, E], [u + 1500, [690, 262], 1], [u + 2300, [690, 262], 1], [u + 2500, [690, 262], 0]]); } }) };
  };
})();
