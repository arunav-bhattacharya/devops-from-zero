/* Steps 2 to 5: the graph of six weeks, the same fall on the laptop of Leo, and the step counter on the arm (one time). */
(function () {
  var k = KIT, S = k.S, t = k.work, W = k.watch, A = k.ask, part = k.part, draw = k.draw, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, each = A.each, big = A.big, M = { a: 'middle' }, E = 'cubic-bezier(.45,0,.2,1)';

  // step 2: six weeks with no restart, then the new version, and the wrong question
  S[2] = function () {
    var s = '', X = 190, Y = 306, WD = 540, H = 250, yt = [[0, '0'], [45000, '45,000'], [90000, '90,000']], xt = [1, 2, 3, 4, 5, 6].map(function (i) { return [i - .5, 'week ' + i]; }), RX = 818, RW = 366;
    var up = [[0, 0], [1, 6000], [2, 12500], [3, 19500], [4, 27000], [5, 35000], [5.5, 40000], [6, 90000]], F = { max: 90000, xmax: 6.8, yt: yt, xt: xt, lines: [] }, px = function (v) { return X + WD * v / 6.8; };
    s += t.who('Leo', 146, 160, .9, { on: 0, now: ['1@leo'] }) + k.duo(236, 104, 500, 'The next morning', 'Why did nobody see the fault?', { on: 0, now: ['1@morning'] }, C.BLUE[1], {}, { on: 1, wait: '@why' });
    s += part(A.sheet(96, 228, 672, 414), KP({ on: 0, now: ['1@graph', '5@graph'] })) + part(text(120, 268, 'Orders', { s: 'font-size:28px;font-weight:650' }), KP({ on: 0, now: [] })) + W.chart('c2', X, Y, WD, H, { on: 0, now: [] }, F);
    // the graph as Bruno saw it, pale; then the story of the line
    s += part('<path class="own" d="M' + up.concat([[6, 0], [6.8, 900]]).map(function (q) { return px(q[0]).toFixed(1) + ',' + (Y + H - H * q[1] / 90000).toFixed(1); }).join(' L') + '" fill="none" stroke="#A9B6CE" stroke-width="4" stroke-linejoin="round"/>', KP({ on: 1, off: '2@only', now: [], wait: '@looks' }));
    s += W.chart('c2b', X, Y, WD, H, { on: 2, now: [], wait: '@only' }, { max: 90000, xmax: 6.8, yt: [], xt: [], lines: [{ id: 'u', c: A.BLUE, pts: up }] }) + part(k.tick(X + 40, Y + 26) + text(X + 66, Y + 34, 'Looks good', { s: A.b(A.GRN) }), KP({ on: 2, off: 3, now: [], wait: '@good' }));
    s += W.point('c2b', 5.5, 40000, 'campaign starts', { on: 2, now: [], wait: '@up' }, { dx: -20, dy: -14, a: 'end' });      // 90,000 in six weeks, and 10 each minute at the end: so the line is steep only in the last days
    s += W.point('c2b', 6, 90000, '90,000 orders', { on: 3, off: 4, now: [], wait: '@ninety' }, { dx: -26, dy: 18, a: 'end' });
    s += part('<path class="own" d="M' + px(6) + ',' + (Y - 14) + ' V' + (Y + H) + '" stroke="#46536C" stroke-width="2.8" stroke-dasharray="8 7"/>' + text(px(6), Y - 28, 'new version', { a: 'middle', s: 'font-weight:650' }), KP({ on: 3, now: ['4@new'], wait: '@new' }));
    s += part('<path class="own" d="M' + px(6) + ',' + (Y + H) + ' L' + px(6.8) + ',' + (Y + H - 3) + '" stroke="' + A.BLUE + '" stroke-width="5" stroke-linecap="round"/><circle class="own" cx="' + px(6) + '" cy="' + (Y + H) + '" r="8" fill="' + A.BLUE + '"/>', KP({ on: 4, now: [], wait: '@began' })) + part(k.tick(px(6) + 34, Y + H - 30), KP({ on: 4, now: [], wait: '@correct' }));
    // right: what the graph asks, and what Leo wants
    s += k.duoI('restart', RX, 104, RW, 'Six weeks', 'No restart', { on: 2, now: ['2@six'], wait: '@six' }, {}, { on: 2, wait: '@time' }) + k.duoI('metric', RX, 222, RW, 'The counter', 'It counts since the start', { on: 4, now: ['4@counts', '5@counter'], wait: '@counts' });
    s += k.duo(RX, 334, RW, 'The graph asks', 'How many since the start?', { on: 5, now: ['5@asks'], wait: '@graph' }, A.CLAY, {}, { on: 5, wait: '@asks' });
    s += A.graph(RX, 446, RW, 194, 'Orders for each minute', null, { on: 6, now: ['6@another'], wait: '@another' }) + part(big(RX + RW / 2 + 6, 594, '?', 72, A.BLUE), KP({ on: 6, now: [], wait: '@many' }));
    s += A.note(752, 628, 'Example numbers', { on: 0 }, 'end');
    return { s: s, dy: 0, go: each(6, function (n, mv) { W.grow('c2b', 'u', mv && n === 2, L(2, '@only', 0), 1500, 0, 6.8); }) };
  };

  // step 3: three files, three containers, five payments each second, and the counter before and after a restart
  S[3] = function () {
    k.dir = 'bookshop-watch';
    var s = '', TW = 716, RX = 836, RW = 348, T = A.term(96, 104, TW, 278, { on: 0, now: [] }), ROW = 'shop_orders_total{instance="shop:8000", job="shop"}  ';
    k.LINES['$ export COMPOSE_FILE=compose.yaml:'] = '<tspan fill="#E9CF5E">export</tspan> COMPOSE_FILE=compose.yaml:';
    s += T.s + T.l(0, '$ export COMPOSE_FILE=compose.yaml:', { on: 1, off: 4, now: ['1@setting'], wait: 0 }) + T.l(1, 'compose.watch.yaml:compose.query.yaml', { on: 1, off: 4, now: ['1@setting'], wait: 0 });
    s += T.l(2, '$ docker compose up -d --wait', { on: 2, off: 4, now: ['2@start'], wait: 0 }) + T.l(3, ' Container bookshop-watch-shop-1 Healthy', { on: 2, off: 4, wait: '@customers' });
    s += T.t('c3a', 0, "$ python3 ask.py 'shop_orders_total'", { on: 4, now: ['4@asks'], wait: 0 }, 260, 44) + T.l(1, ROW + '2344', { on: 4, now: ['4@two'], wait: '@more' });
    s += T.t('c3b', 2, '$ docker compose restart shop', { on: 5, now: ['5@restarts'], wait: 0 }, 260, 44) + T.l(3, ' Container bookshop-watch-shop-1 Started', { on: 5, wait: '@noon' });
    s += T.l(4, "$ python3 ask.py 'shop_orders_total'", { on: 6, now: ['6@asks'], wait: '@asks' }) + T.l(5, ROW + '70', { on: 6, now: ['6@seventy'], wait: '@seventy' }, 1);
    // the laptop: first the three files, then the three containers
    s += part(A.sheet(RX, 104, RW, 366) + k.known('laptop', RX + 34, 134, 34) + text(RX + 62, 143, 'Laptop of Leo', B) + k.whale(RX + RW - 40, 136, 40), KP({ on: 0, now: ['1@laptop'] }));
    [['compose.yaml', 'the shop'], ['compose.watch.yaml', 'Prometheus'], ['compose.query.yaml', 'the customers']].forEach(function (q, i) { var y = 176 + i * 98; s += part('<rect class="hl" x="' + (RX + 14) + '" y="' + (y - 6) + '" width="' + (RW - 28) + '" height="90" rx="15"/><rect class="own" x="' + (RX + 20) + '" y="' + y + '" width="' + (RW - 40) + '" height="78" rx="11" fill="#F6F8FC" stroke="#C3CDDD" stroke-width="1.6"/>' + k.known('source', RX + 54, y + 39, 40) + A.mono(RX + 86, y + 32, q[0], 20) + text(RX + 86, y + 62, q[1], { c: 'k' }), KP({ on: 1, off: 2, now: ['1@files'], wait: L(1, '@setting', 0) + i * 240 })); });
    var CY = [170, 274, 378], cr = function (i, name, f, o) { return A.shop(RX + 20, CY[i], RW - 40, 76, name, o, f); };
    s += cr(0, 'Shop', {}, { on: 2, off: '5@restarts', now: ['2@shop'], wait: 0 }) + cr(0, 'Shop', { c: '#9AA5B8' }, { on: 5, off: '5@noon', now: ['5@restarts'], wait: '@restarts' }) + cr(0, 'Shop', { state: 'new' }, { on: 5, now: [], wait: '@noon' });
    s += cr(1, 'Prometheus', { sign: 'prometheus', c: '#5F7FA8' }, { on: 2, now: ['2@prometheus', '6@visit'], wait: '@prometheus' }) + cr(2, 'Customers', { sign: 'person', c: '#7A8FB0' }, { on: 2, now: ['2@script', '3@script'], wait: '@script' });
    s += A.dots('f3', 14);
    // below: the right answer, and the same fall as on the phone of Bruno
    s += A.right(96, 404, 372, { on: 3, now: ['3@three'], wait: '@right' }) + part(text(492, 446, '5 each second', B) + text(492, 480, '5 x 60 = 300', { c: 'k' }), KP({ on: 3, off: 6, now: [], wait: '@five' }));
    s += part(A.sheet(96, 522, TW, 120), KP({ on: 4, now: ['7@graph'], wait: '@two' })) + part('<path d="M230,540 V620 H790" fill="none" stroke="#8794AE" stroke-width="2.2"/>' + text(218, 554, '2,344', { a: 'end', s: 'font-size:22px;font-weight:600' }) + text(218, 628, '0', { a: 'end', s: 'font-size:22px;font-weight:600' }), KP({ on: 4, now: [], wait: '@two' })) + part('<path class="own" d="M232,618 L600,546" fill="none" stroke="' + A.BLUE + '" stroke-width="4.6" stroke-linecap="round"/>', KP({ on: 4, now: [], wait: '@two' })) + part('<path class="own" d="M600,546 V617 L640,615" fill="none" stroke="' + A.BLUE + '" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/><circle class="own" cx="640" cy="615" r="6.500" fill="' + A.CLAY + '"/>', KP({ on: 6, now: [], wait: '@visit' })) + part(text(656, 606, '70', { s: A.b(A.RED) }), KP({ on: 6, now: [], wait: '@seventy' }));
    s += A.clock(492, 430, 'Some seconds later', { on: 6, off: 7, now: [], wait: '@waits' }) + part(A.sheet(RX, 492, RW, 150) + text(RX + 24, 534, 'How does the shop sell?', B) + text(RX + 24, 574, 'The number does not say it', { c: 'k' }), KP({ on: 7, now: ['7@not'], wait: '@not' })) + part(k.xmark(RX + 38, 612) + text(RX + 64, 620, 'No speed', { s: A.b(A.RED) }), KP({ on: 7, now: [], wait: '@sells' }));
    var P0 = 'M' + (RX + 40) + ',412 C' + (RX - 34) + ',412 ' + (RX - 34) + ',210 ' + (RX + 40) + ',210';
    return k.typed({ s: s, dy: 0, go: each(7, function (n, mv) { A.flow('f3', 14, P0, mv && (n === 3 || n === 7), 200, 200, 700); }) }, 7);
  };

  // steps 4 and 5: the park and the step counter
  var G = A.park, F = G.f, at = function (u, v, z) { return G.at(u, v, z); }, WALK = function (u) { var a = at(0, -16), b = at(u, -16); return [b[0] - a[0], b[1] - a[1]]; };
  var park = function (o) { return part(k.under(G.x, G.y, G.U, G.V, F) + draw('D51Park', G.x, G.y, F), KP(o)); }, man = function (id, o, f) { var p = at(0, -16); return part('<g id="' + id + '">' + k.halo(p[0], p[1], 40, 18) + draw('Figure', p[0], p[1], F * 1.12, Object.assign({}, k.CAST.Olivia, { pose: 'walk' }, f)) + '</g>', KP(o)); };
  var bridge = function (x0, x1, y, o) { return part('<path class="own" d="M' + x0 + ',' + y + ' H' + x1 + '" stroke="' + A.BLUE + '" stroke-width="5" stroke-linecap="round"/><circle class="own" cx="' + x0 + '" cy="' + y + '" r="8" fill="' + A.BLUE + '"/><circle class="own" cx="' + x1 + '" cy="' + y + '" r="8" fill="' + A.BLUE + '"/>', KP(Object.assign({ now: [] }, o))); };

  S[4] = function () {
    var s = '', X1 = 772, X2 = 1052, Y = 256, R = 92, w = function (x, q, o, f) { return A.watch(x, Y, R, q, o, f); }, tm = function (x, q, o) { return A.clock(x - 58, 408, q, o); };
    s += park({ on: 0, now: [] }) + man('m4', { on: 0, now: ['1@arm', '2@walk', '6@walk'] });
    s += A.watch(912, 316, 140, '8,000', { on: 0, off: 2, now: ['1@counter'] }) + part(text(912, 566, 'Only goes up', { a: 'middle', s: 'font-size:30px;font-weight:650' }), KP({ on: 1, off: 2, now: [], wait: '@up' })) + w(X1, '8,000', { on: 2, off: '6@battery', now: ['3@eight'], wait: 0 });
    s += part('<text id="n4" x="' + X1 + '" y="' + (Y + 12) + '" text-anchor="middle" fill="none" style="font-size:44px;font-weight:700;fill:none">8,000</text>', KP({ on: 2, off: 3, now: [], wait: 0 }));
    // the same number for two people
    [['Walks', 1008, 0], ['Sits', 1008, 1]].forEach(function (q, i) { var y = 112 + i * 176; s += part(A.sheet(912, y, 272, 156), KP({ on: 2, off: 3, now: [i ? '2@sit' : '2@walk'], wait: i ? '@sit' : '@walk' })) + part((i ? k.solid ? draw('BagBench', 978, y + 128, 1.02, { bag: 0 }) : '' : '') + draw('Figure', i ? 976 : 972, i ? y + 122 : y + 138, 1.42, Object.assign({}, k.CAST.Olivia, i ? { sit: 'legs' } : { pose: 'walk' })), KP({ on: 2, off: 3, now: [], wait: i ? '@sit' : '@walk' })) + part(text(1034, y + 62, q[0] + '?', B) + big(1034, y + 108, '8,000', 34, 0, 'start'), KP({ on: 2, off: 3, now: [], wait: i ? '@sit' : '@walk' })); });
    s += tm(X1, '10:00', { on: 3, off: 6, now: ['3@ten'], wait: '@ten' }) + w(X2, '8,100', { on: 4, off: 6, now: ['4@says'], wait: '@says' }) + tm(X2, '10:01', { on: 4, off: 6, now: ['4@minute'], wait: '@minute' });
    s += bridge(X1, X2, 482, { on: 5, off: 6, wait: '@difference' }) + A.pill((X1 + X2) / 2 - 170, 502, 340, 58, '100 steps in 1 minute', 'blue', { on: 5, off: 6, now: [], wait: '@hundred' }, { z: 27 }) + part(text((X1 + X2) / 2, 604, 'Your speed', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 5, off: 6, now: [], wait: '@speed' }));
    // the new battery
    s += w(X1, '', { on: 6, off: '6@zero', now: [], wait: '@battery' }, { dark: 1 }) + w(X1, '0', { on: 6, now: ['6@zero', '7@zero'], wait: '@zero' }) + part('<g id="b4">' + A.battery(X2, Y, 2.3) + '</g>', KP({ on: 6, off: '6@zero', now: [], wait: '@new' })) + part(text(X2, Y + 78, 'New battery', { a: 'middle', s: B.s }), KP({ on: 6, off: 7, now: [], wait: '@battery' })) + A.pill(X1 - 120, 502, 520, 58, 'The same walk, the same speed', 'ok', { on: 6, off: 7, now: [], wait: '@walk' }, { z: 27 });
    s += tm(X1, '10:05', { on: 7, now: [], wait: '@first' }) + w(X2, '100', { on: 7, now: ['7@one'], wait: '@one' }) + tm(X2, '10:06', { on: 7, now: [], wait: '@minute' }) + bridge(X1, X2, 482, { on: 7, wait: '@hundred' }) + A.pill((X1 + X2) / 2 - 170, 502, 340, 58, '100 steps in 1 minute', 'blue', { on: 7, now: [], wait: '@hundred' }, { z: 27 });
    s += A.note(1184, 640, 'Example numbers', { on: 0 }, 'end');
    var U = [-108, -84, -60, -36, -12, 12, 40, 66];
    return { s: s, dy: 0, go: each(7, function (n, mv) { var a = WALK(U[Math.max(0, n - 1)]), b = WALK(U[n]); k.fly('m4', mv && n > 0, mv && n > 0 ? [[0, a, 1], [4200, b, 1]] : [[0, b, 1]]);
      var u = L(6, '@battery', 0); if (mv && n === 6) k.fly('b4', mv, [[0, [0, 0], 1], [u + 150, [0, 0], 1, E], [u + 800, [X1 - X2, 0], 1]]); else k.fly('b4', false, [[0, [0, 0], 1]]); }) };
  };

  // step 5: the four pairs, and where the comparison stops
  S[5] = function () {
    var s = '', RX = 626, CW = 244, PW = 278, y = function (i) { return 104 + i * 92; }, PX = 906;
    s += park({ on: 0, now: [] }) + man('m5', { on: 0, now: [] });
    [['Step counter', 'Counter in the shop', 1, '@counter#2', '@counter', 'metric'], ['New battery', 'Restart', 1, '@battery', '@restart', 'restart'], ['A look, with the time', 'Visit of Prometheus', 2, '@looks', '@writes', 'prometheus'], ['Steps in one minute', 'PromQL', 3, '@speed', '@promql', 'find']].forEach(function (q, i) {
      var cell = function (x, a, o, icon) { var z = icon ? 34 : 0, CW = icon ? 278 : 244; if (k.tw2(a, 22, 650) + 28 + (icon ? 42 : 0) > CW) throw new Error('narrow ' + a + (k.tw2(a, 22, 650) + 28 + (icon ? 42 : 0))); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y(i) - 6) + '" width="' + (CW + 12) + '" height="84" rx="15"/><rect class="sheet" x="' + x + '" y="' + y(i) + '" width="' + CW + '" height="72" rx="12"/>' + (icon ? k.known(icon, x + 30, y(i) + 36, z) : '') + text(x + (icon ? 54 : 16), y(i) + 44, a, { s: 'font-size:22px;font-weight:650' }), KP(o)); };
      s += cell(RX, q[0], { on: q[2], now: [q[2] + q[3]], wait: q[2] === 2 ? '@looks' : q[2] === 3 ? '@looks' : q[4] }) + cell(PX, q[1], { on: q[2], now: [q[2] + q[4]], wait: q[2] === 1 ? q[4] : 0 }, q[5]) + part('<path class="own" d="M' + (RX + CW + 6) + ',' + (y(i) + 30) + ' h20 M' + (RX + CW + 6) + ',' + (y(i) + 41) + ' h20" stroke="#5F78A6" stroke-width="4" stroke-linecap="round"/>', KP({ on: q[2], now: [], wait: q[2] === 2 ? '@looks' : q[2] === 3 ? '@looks' : q[4] })); });
    s += part(A.sheet(RX, 484, CW, 158) + text(RX + 20, 522, 'Steps today', B) + big(RX + 20, 580, '8,100', 46, 0, 'start'), KP({ on: 4, now: ['4@steps'], wait: '@steps' })) + part(k.tick(RX + CW - 34, 566) + text(RX + 20, 622, 'A day has a start', { s: A.b(A.GRN) }), KP({ on: 4, now: [], wait: '@good' }));
    s += part(A.sheet(PX, 484, PW, 158) + text(PX + 20, 522, 'Since the last start', B) + big(PX + 20, 580, '90,000', 46, 0, 'start'), KP({ on: 5, now: ['5@counts'], wait: '@program' })) + part(big(PX + PW - 34, 582, '?', 50, A.CLAY) + text(PX + 20, 622, 'Nobody asks for this', { s: A.b(A.RED) }), KP({ on: 5, now: [], wait: '@nobody' }));
    s += A.note(96, 640, 'Example numbers', { on: 0 }, 'start');
    var U = [-96, -66, -36, -6, 24, 54];
    return { s: s, dy: 0, go: each(5, function (n, mv) { var a = WALK(U[Math.max(0, n - 1)]), b = WALK(U[n]); k.fly('m5', mv && n > 0, mv && n > 0 ? [[0, a, 1], [4600, b, 1]] : [[0, b, 1]]); }) };
  };
})();
