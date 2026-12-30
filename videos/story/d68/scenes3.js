/* Steps 11 to 15: the camera goes into one field of the big picture after the other; at its end the lamps get green */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, O = k.gitops, F = k.f68, C = F.C, o = F.o, X0 = O.tx, M0 = O.mn, INK = '#1F2A44', X = F.CX, w = F.CW, mid = function (i) { return X[i] + w / 2; };
  var line = function (x, y, a, b, op, c) { return part(X0(x, y, a, 23, 'start', 650) + (b ? X0(x, y + 29, b, 21, 'start', 600, c || C.MUT) : ''), o(op)); };

  S[11] = function () {
    var s = F.map('m11', { on: 0 }), e = '8@script', i, m;
    s += F.pale(1, 2, { on: 1, off: '4@image', wait: L(1, '@stage', 0) - 100 }) + F.pale(2, 3, { on: 1, off: '6@pipeline', wait: L(1, '@stage', 0) - 100 });
    // 1 the code
    s += F.col(0, 1, 'git', 'Code', [1, '@code'], e, []); m = mid(0);
    s += part(F.hl(X[0] + 24, 194, 300, 66, 12) + '<rect class="own" x="' + (X[0] + 24) + '" y="194" width="300" height="66" rx="12" fill="#FBF5EC" stroke="#CDB07B" stroke-width="2"/>' + k.known('git', X[0] + 60, 227, 42) + X0(X[0] + 92, 235, 'The Git server', 24, 'start', 700), o({ on: 1, off: e, wait: '@code' }));
    [['3@also', 2], [e, 4]].forEach(function (q) {
    s += F.ar('M' + m + ',264 V296', [m, 308], { on: q[1], off: q[0], wait: q[1] === 2 ? '@fresh' : 0 }, null, { a: 90 }) + part(F.hl(X[0] + 24, 312, 300, 150, 12) + '<rect class="own" x="' + (X[0] + 24) + '" y="312" width="300" height="150" rx="12" fill="#E9F0FB" stroke="#8DA3C4" stroke-width="2"/>' + X0(X[0] + 44, 348, 'A fresh copy', 24, 'start', 700) + M0(X[0] + 44, 384, 'app.py', 21) + M0(X[0] + 44, 414, 'test_app.py', 21) + M0(X[0] + 44, 444, '...', 21), o({ on: q[1], off: q[0], now: q[1] === 2 ? ['2@copy'] : [], wait: q[1] === 2 ? '@copy' : 0 }));
    s += F.one(X[0] + 24, 478, 300, '3 tests pass', { on: q[1], off: q[0], now: q[1] === 2 ? ['2@tests'] : [], wait: q[1] === 2 ? '@tests' : 0 }, 'ok', { icon: 'test', h: 58 });
    });
    s += part('<rect class="own" x="' + (X[0] + 14) + '" y="306" width="320" height="324" rx="14" fill="#FFF8F5" stroke="' + C.BAD + '" stroke-width="2.400" stroke-dasharray="9 7"/>' + X0(m, 340, 'What if?', 24, 'middle', 750, C.BADT), o({ on: 3, off: 4, wait: '@also' })) + t.laptop(X[0] + 74, 360, 200, o({ on: 3, off: 4, wait: '@forgets' }), M0(m, 412, 'order.py', 23, 'middle', 700) + X0(m, 446, 'only here', 22, 'middle', 600, C.MUT)) + F.one(X[0] + 24, 550, 300, 'FAIL: a file is missing', { on: 3, off: 4, now: ['3@fail'], wait: '@push' }, 'bad', { h: 62, z: 21 });
    // 2 the image
    s += F.col(1, 2, 'image', 'Image', [4, '@image'], e, []); m = mid(1);
    s += F.box(X[1] + 24, 194, 300, 236, { on: 4, off: e, now: ['4@registry'], wait: '@registry' }, { c: '#F6F0F6', s: '#A98AA6' }) + part(k.known('registry', X[1] + 58, 226, 40) + X0(X[1] + 88, 234, 'Registry', 24, 'start', 700) + '<path d="M' + (X[1] + 40) + ',404 h268" stroke="#A98AA6" stroke-width="6" stroke-linecap="round"/>', o({ on: 4, off: e, wait: '@registry' })) + part(k.imgD(X[1] + 64, 276, 220, 122, 'app', { word: 'bookshop', fs: 28 }), o({ on: 4, off: e, wait: '@store' }));
    s += F.box(X[1] + 24, 450, 300, 170, { on: 5, off: e, now: ['5@root'], wait: '@run' }) + part(k.known('person', X[1] + 66, 496, 50), o({ on: 5, off: e, wait: '@run' })) + line(X[1] + 104, 490, 'Runs as user', '10001', { on: 5, off: e, wait: '@run' }, INK) + F.one(X[1] + 44, 552, 260, 'Not root', { on: 5, off: e, wait: '@root' }, 'ok', { h: 50 });
    // 3 the pipeline
    s += F.col(2, 3, 'pipeline', 'Pipeline', [6, '@pipeline'], e, []); m = mid(2);
    ['Run the tests', 'Build the image', 'Write it into Git'].forEach(function (q, i) { var y = 196 + i * 88; s += F.one(X[2] + 20, y, 308, q, { on: 6, off: e, wait: L(6, '@steps', 0) + i * 260 }, '', { h: 62, z: 23 }) + (i ? F.ar('M' + m + ',' + (y - 24) + ' V' + (y - 14), [m, y - 3], { on: 6, off: e, wait: L(6, '@steps', 0) + i * 260 }, null, { a: 90 }) : ''); });
    s += F.one(X[2] + 20, 462, 308, 'GitHub: a runner', { on: 7, off: e, now: ['7@runner'], wait: '@runner' }, '', { icon: 'github-actions', h: 62 });
    s += F.stand(X[2] + 20, 540, 308, 'runner.py', 'stands in for it', { on: 7, off: e, now: ['7@program'], wait: '@program' });
    return { s: s, dy: 0, go: F.go(8, {}, [F.dive('m11', 'build', 1, '@build', 8, '@script'), F.lamps('m11', F.OFF, [[8, '@three', 'ggg...........', 140]]), F.count('m11n', 0, [[8, '@three', 1], [8, '@three+140', 2], [8, '@three+280', 3]])]) };
  };

  S[12] = function () {
    var s = F.map('m12', { on: 0 }), e = '6@six', m = mid(0), b = X[0] + 24, i;
    s += F.pale(1, 5, { on: 1, off: '4@cluster', wait: '@stage+500' }) + F.pale(2, 6, { on: 1, off: '5@argo', wait: '@stage+500' });
    s += F.col(0, 4, 'server68', 'Servers', [1, '@four'], e, []) + part(F.hl(b, 194, 300, 84, 12) + '<g transform="translate(' + b + ' 194)">' + k.rack(300, 84, '', '') + '</g>', o({ on: 1, off: '2@door', wait: '@two' })) + part(F.hl(b, 488, 300, 84, 12) + '<g transform="translate(' + b + ' 488)">' + k.rack(300, 84, '', '') + '</g>', o({ on: 1, off: '2@graphs', wait: '@two' }));
    s += F.crate(b, 194, 300, 84, 'The door', 'nginx', '#5E8A74', { on: 2, off: e, now: ['2@door'], wait: '@door' }, { fs: 25 }) + F.tx(m, 306, 'for the visitors', 22, { on: 2, off: e, wait: '@visitors' }, 'middle', C.MUT) + F.crate(b, 488, 300, 84, 'The graphs', 'grafana', '#A9744F', { on: 2, off: e, now: ['2@graphs'], wait: '@graphs' }, { fs: 25 });
    s += part(F.hl(b + 30, 352, 240, 76, 12) + '<rect class="own" x="' + (b + 30) + '" y="352" width="240" height="76" rx="12" fill="#fff" stroke="#7340C4" stroke-width="2.200"/>' + k.known('terraform', b + 68, 390, 46) + M0(b + 104, 398, 'main.tf', 25, 'start', 700), o({ on: 2, off: e, now: ['2@terraform'], wait: '@terraform' })) + F.ar('M' + m + ',350 V326', [m, 314], { on: 2, off: e, wait: '@made' }, null, { a: -90 }) + F.ar('M' + m + ',430 V470', [m, 482], { on: 2, off: e, wait: '@made' }, null, { a: 90 });
    s += O.eq('eq12', b + 270, 390, 52, o({ on: 3, off: e, now: [], wait: '@difference' })) + F.one(b, 582, 300, 'No difference', { on: 3, off: e, now: ['3@difference'], wait: '@files' }, 'ok', { h: 48, z: 23 });
    // 5 the cluster
    s += F.col(1, 5, 'cluster', 'Cluster', [4, '@cluster'], e, []) + F.shop('r12', X[1] + 14, 190, 320, 220, { on: 4, off: e, wait: '@cluster' }, { copies: ['4@copies'] });
    s += F.page(X[1] + 44, 428, 260, 198, { on: 4, off: e, now: ['4@front'], wait: '@check' }) + F.tx(mid(1), 536, 'Welcome to', 25, { on: 4, off: e, wait: '@front' }, 'middle', INK, 700) + F.tx(mid(1), 568, 'the Bookshop.', 25, { on: 4, off: e, wait: '@front' }, 'middle', INK, 700) + F.tick(X[1] + 284, 446, { on: 4, off: e, wait: '@page' }, 1.5);
    // 6 Argo CD
    m = mid(2); s += F.col(2, 6, 'argo', 'Argo CD', [5, '@argo'], e, []);
    s += part(F.hl(X[2] + 24, 194, 300, 92, 12) + '<rect class="own" x="' + (X[2] + 24) + '" y="194" width="300" height="92" rx="12" fill="#FBF5EC" stroke="#CDB07B" stroke-width="2"/>' + k.known('git', X[2] + 62, 240, 46) + X0(X[2] + 98, 234, 'Git', 24, 'start', 700) + X0(X[2] + 98, 264, 'The last commit', 22, 'start', 600, C.MUT), o({ on: 5, off: e, now: ['5@git', '5@last'], wait: '@git' }));
    s += O.app('ap12', m, 368, 104, o({ on: 5, off: e, now: ['5@reads'], wait: '@argo' })) + F.ar('M' + m + ',290 V300', [m, 311], { on: 5, off: e, wait: '@reads' }, C.build, { a: 90 }) + F.ar('M' + m + ',424 V438', [m, 450], { on: 5, off: e, wait: '@makes' }, null, { a: 90 });
    s += part(F.hl(X[2] + 24, 454, 300, 84, 12) + '<rect class="own" x="' + (X[2] + 24) + '" y="454" width="300" height="84" rx="12" fill="#EEF4FF" stroke="#326CE5" stroke-width="2"/>' + k.known('cluster', X[2] + 62, 496, 46) + X0(X[2] + 98, 490, 'The cluster', 24, 'start', 700) + X0(X[2] + 98, 520, 'is equal to it', 22, 'start', 600, C.OKT), o({ on: 5, off: e, now: ['5@equal'], wait: '@cluster' }));
    s += part('<g transform="translate(' + (X[2] + 70) + ' 566) scale(.86)">' + O.handD(0, 0) + '</g>', o({ on: 6, off: e, wait: '@sends' })) + F.one(X[2] + 120, 570, 204, 'Nothing by hand', { on: 6, off: e, wait: '@nothing' }, '', { h: 50, z: 22 });
    return { s: s, dy: 0, go: F.go(6, {}, [F.dive('m12', 'run', 1, '@run', 6, '@six'), F.lamps('m12', 'ggg...........', [[6, '@six', 'gggggg........', 90]]), F.count('m12n', 3, [[6, '@six+270', 4], [6, '@six+360', 5], [6, '@six+450', 6]]), O.life('eq12-', ['=', '!', '?'], '?', [[3, '@files', '=']]), O.spin('ap12', [[5, '@reads', 1]], m, 368)]) };
  };

  S[13] = function () {
    var s = F.map('m13', { on: 0 }), i, y = 104, W = k.watch;
    // the numbers
    s += F.box(96, y, 1088, 254, { on: 1, wait: '@watch+800' });
    s += F.stand(120, 190, 300, 'visitors', 'play the visitors', { on: 1, now: ['1@program'], wait: '@program' }) + F.tx(270, 312, 'One order in each second', 23, { on: 1, wait: '@one' }, 'middle', INK, 650);
    [0, 1].forEach(function (i) { var cy = 170 + i * 114; s += F.ar('M424,232 C470,232 470,' + cy + ' 508,' + cy, [522, cy], { on: 1, wait: '@one' }) + F.crate(526, cy - 40, 260, 80, 'Shop', 'bookshop', C.SHOP, { on: 1, now: ['2@copies'], wait: '@visitors' }, { fs: 25 }) + F.ar('M930,232 C880,232 880,' + cy + ' 804,' + cy, [792, cy], { on: 2, wait: '@asks' }, '#D1492A', { a: 180 }) + part('<g class="own"><rect x="806" y="' + (cy - (i ? -14 : 50)) + '" width="84" height="36" rx="9" fill="#fff" stroke="#D1492A" stroke-width="2"/></g>' + X0(848, cy + (i ? 39 : -25), 'a number'.slice(2), 20, 'middle', 700), o({ on: 2, wait: '@how' })); });
    s += part(F.hl(936, 158, 224, 148, 14) + '<rect class="own" x="936" y="158" width="224" height="148" rx="14" fill="#FFF6F2" stroke="#D1492A" stroke-width="2"/>' + k.known('prometheus', 1048, 204, 62) + X0(1048, 262, 'Prometheus', 25, 'middle', 700) + X0(1048, 291, 'asks again and again', 20, 'middle', 600, C.MUT), o({ on: 2, now: ['2@prometheus'], wait: '@prometheus' })) + part(F.lampD(130, 136, 18, 7, 'off') + X0(158, 145, 'Numbers', 25, 'start', 750), o({ on: 2, wait: '@seven' }));
    s += F.box(96, 374, 1088, 266, { on: 1, off: '3@stage', wait: '@watch+800' }, { c: '#F7F9FD', s: '#C3CEE2', dash: 1 });
    // the alarm: the scale and the minute
    s += F.box(96, 374, 1088, 266, { on: 3, wait: '@stage' }) + part(F.lampD(130, 408, 18, 8, 'off') + X0(158, 417, 'Alarm', 25, 'start', 750), o({ on: 3, wait: '@alarm' }));
    var sx = 130, sw = 560, sy = 494, px = function (v) { return sx + sw * v / 100; };
    s += part(F.hl(sx, sy, sw, 40, 10) + '<rect class="own" x="' + sx + '" y="' + sy + '" width="' + sw + '" height="40" rx="10" fill="#F0CFC5"/><path class="own" d="M' + (sx + 10) + ',' + sy + ' H' + px(5) + ' V' + (sy + 40) + ' H' + (sx + 10) + ' a10,10 0 0 1 -10,-10 v-20 a10,10 0 0 1 10,-10 z" fill="#9CCBB0"/><path class="own" d="M' + px(5) + ',' + (sy - 14) + ' v68" stroke="#1F3A78" stroke-width="5" stroke-linecap="round"/>' + X0(px(5) + 2, sy + 82, '5 of 100', 23, 'middle', 750) + X0(sx + sw, sy + 82, '100 of 100 orders fail', 22, 'end', 600, C.MUT) + X0(sx, sy - 26, 'Lost orders', 23, 'start', 650), o({ on: 3, now: ['3@five', '4@five'], wait: '@five' }));
    s += F.clock('k13', 790, 500, 62, ['60'], { on: 3, now: ['3@minute', '5@minute'], wait: '@minute' });
    s += part(W.bellD(960, 470, 70, '#5F6F8C'), o({ on: 3, now: ['3@rings'], wait: '@rings' }));
    s += F.stand(884, 540, 284, 'phone.py', 'in place of a phone', { on: 3, wait: '@rings' });
    s += F.orders(130, 594, 14, 26, 'ok', { on: 4, off: 5, wait: '@one' }, 30) + F.orders(130, 594, 1, 26, 'bad', { on: 4, off: 5, wait: '@lost' }, 0, 14) + F.tx(608, 615, 'One lost: chance', 22, { on: 4, off: 5, wait: '@chance' }, 'start', INK, 650);
    s += F.orders(130, 594, 9, 26, 'ok', { on: 5, off: 6, wait: 0 }, 20) + F.orders(130, 594, 5, 26, 'bad', { on: 5, off: 6, wait: '@needs' }, 90, 9) + F.orders(130, 594, 3, 26, 'ok', { on: 5, off: 6, wait: '@seconds+500' }, 90, 14) + F.orders(130, 594, 4, 26, 'ok', { on: 6, wait: 0 }, 20) + F.orders(130, 594, 13, 26, 'bad', { on: 6, wait: '@real' }, 170, 4) + F.tx(670, 615, 'A new start', 22, { on: 5, off: 6, wait: '@again' }, 'start', INK, 650);
    s += F.tx(1010, 456, 'Silent', 26, { on: 4, off: 6, now: ['4@not', '5@not'], wait: '@not' }, 'start', C.OKT, 750) + F.tx(1010, 488, 'nobody wakes up', 20, { on: 4, off: 5, wait: '@wake' }, 'start', C.MUT);
    s += F.tx(1010, 456, 'A real fault', 24, { on: 6, wait: '@real' }, 'start', C.BADT, 750) + F.tx(1010, 488, 'rings after 1 min', 20, { on: 6, wait: '@longer' }, 'start', INK, 650) + F.tx(670, 615, 'costs orders', 22, { on: 6, wait: '@costs' }, 'start', C.BADT, 700);
    return { s: s, dy: 0, go: F.go(6, {}, [F.dive('m13', 'watch', 1, '@watch', 99, ''), F.lamps('m13', 'gggggg........', []), F.count('m13n', 6, []), F.rollGo('k13', 1, 0, [])]) };
  };

  S[14] = function () {
    var s = F.map('m14', { on: 0 }), e = '6@eleven', G = k.graf, b, m, i;
    s += F.pale(0, 9, { on: 0, off: 1 }) + F.pale(1, 10, { on: 0, off: 2 }) + F.pale(2, 11, { on: 0, off: 4 });
    // 9 the dashboard
    s += F.col(0, 9, 'grafana', 'Dashboard', [1, 0], e, []); b = X[0] + 14;
    s += G.page(b, 190, 320, 440, o({ on: 1, off: e, now: [], wait: '@dashboard' }), { crumb: ['Bookshop'], z: 21 });
    [['Paid orders', 'green', [[0, 3], [5, 4], [10, 3.4], [15, 4.2], [20, 3.8], [25, 4.1], [30, 4]]], ['Failed orders', 'red', [[0, .1], [30, .1]]], ['Time of an order', 'blue', [[0, 2], [6, 2.4], [12, 1.9], [18, 2.6], [24, 2.1], [30, 2.3]]]].forEach(function (q, i) { s += G.graph('g14' + i, b + 12, 242 + i * 128, 296, 118, q[0], o({ on: 1, off: e, now: ['1@values'], wait: L(1, '@graphs', 0) + i * 160 }), { max: 5, yt: [[0, ''], [2.5, ''], [5, '']], xt: [], to: 30, lines: [{ id: 'l', c: q[1], pts: q[2], o: o({ on: 1, off: e, wait: '@values' }) }] }); });
    // 10 the logs
    m = mid(1); s += F.col(1, 10, 'log', 'Logs', [2, 0], e, []);
    [0, 1].forEach(function (i) { s += F.crate(X[1] + 18 + i * 160, 194, 152, 74, 'Shop', 'bookshop', C.SHOP, { on: 2, off: e, now: ['2@copy'], wait: '@copy' }, { fs: 21 }) + F.ar('M' + (X[1] + 94 + i * 160) + ',272 V312', [X[1] + 94 + i * 160, 324], { on: 2, off: e, wait: '@writes' }, null, { a: 90 }); });
    s += F.box(X[1] + 18, 328, 312, 178, { on: 2, off: e, now: ['2@store'], wait: '@store' }, { c: '#F4F7FC', s: '#6E7686' }) + F.tx(m, 362, 'One store: Loki', 24, { on: 2, off: e, wait: '@store' }, 'middle', INK, 700);
    ['order paid', 'order paid', 'order paid'].forEach(function (q, i) { s += part('<rect class="own" x="' + (X[1] + 36) + '" y="' + (378 + i * 40) + '" width="276" height="34" rx="6" fill="#fff" stroke="#C3CEE2" stroke-width="1.600"/>' + M0(X[1] + 50, 402 + i * 40, q, 20) + M0(X[1] + 298, 402 + i * 40, String(980 + i), 20, 'end', 500, C.MUT), o({ on: 2, off: e, wait: L(2, '@keeps', 0) + i * 120 })); });
    s += F.one(X[1] + 18, 520, 312, 'From the last 5 minutes', { on: 3, off: e, now: ['3@five'], wait: '@five' }, 'ok', { h: 50, z: 23 }) + F.one(X[1] + 18, 580, 312, 'Old: proves nothing now', { on: 3, off: e, now: ['3@old'], wait: '@old' }, 'bad', { h: 50, z: 23 });
    // 11 the trace
    m = mid(2); b = X[2] + 20; s += F.col(2, 11, 'jaeger', 'Traces', [4, 0], e, []);
    s += F.one(b, 194, 308, 'One single order', { on: 4, off: e, now: ['4@single'], wait: '@single' }, '', { icon: 'package', h: 60 });
    [['POST /order', 0, 300, C.SHOP, 0, '@time'], ['INCRBY', 96, 130, '#5F6F8C', 0, '@each']].forEach(function (q, i) { var yy = 300 + i * 96; s += part(M0(b + q[1], yy, q[0], 22, 'start', 700) + '<rect class="own" x="' + (b + q[1]) + '" y="' + (yy + 12) + '" width="' + q[2] + '" height="36" rx="7" fill="' + k.twoTone(q[3]) + '"/>', o({ on: 4, off: e, wait: q[5] })); });
    s += F.tx(b + 96, 474, 'The call to Redis', 22, { on: 4, off: e, wait: '@step' }, 'start', C.MUT) + F.box(b, 498, 308, 130, { on: 5, off: e, now: ['5@number', '5@exactly'], wait: '@sends' }, { c: '#E3ECFA', s: C.BLUE }) + F.tx(m, 534, 'Its own number', 23, { on: 5, off: e, wait: '@own' }, 'middle', '#1F3A78', 700) + F.mn(m, 572, '5e2f...9b1', 27, { on: 5, off: e, wait: '@number' }, 'middle', '#1F3A78', 700) + F.tx(m, 610, 'Found', 23, { on: 5, off: e, wait: '@exactly' }, 'middle', C.OKT, 750);
    return { s: s, dy: 0, go: F.go(6, {}, [F.dive('m14', 'watch', -1, '', 6, '@eleven'), F.lamps('m14', 'gggggg........', [[6, '@eleven', 'ggggggggggg...', 60]]), F.count('m14n', 6, [7, 8, 9, 10, 11].map(function (v) { return [6, '@eleven+' + (v - 1) * 60, v]; })), function (n, mv) { [0, 1, 2].forEach(function (i) { G.grow('g14' + i, 'l', mv && n === 1, n === 1 ? L(1, '@values', 0) + i * 120 : 0, 700, 0, 30); }); }]) };
  };

  S[15] = function () {
    var s = F.map('m15', { on: 0 }), e = '7@fourteen', m = mid(0), b = X[0] + 24;
    s += F.pale(1, 13, { on: 1, off: '3@signature', wait: L(1, '@stage', 0) - 100 }) + F.pale(2, 14, { on: 1, off: '5@fourteen', wait: L(1, '@stage', 0) - 100 });
    s += F.col(0, 12, 'backup', 'Backup', [1, '@backup'], e, []);
    var store = function (y, name, num, a, dash) { return part(F.hl(b, y, 300, 108, 12) + '<rect class="own" x="' + b + '" y="' + y + '" width="300" height="108" rx="12" fill="#fff" stroke="#9C5148" stroke-width="2.200"' + (dash ? ' stroke-dasharray="8 7"' : '') + '/>' + k.known('redis', b + 40, y + 54, 50) + X0(b + 78, y + 44, name, 23, 'start', 700) + X0(b + 78, y + 80, num ? 'Orders:' : '', 22, 'start', 600, C.MUT), o(a)); };
    s += store(194, 'Redis', 1, { on: 1, off: e, wait: '@backup' }) + F.tx(b + 160, 276, '213', 30, { on: 1, off: e, now: [], wait: '@orders' }, 'start', INK, 750);
    s += F.ar('M' + m + ',306 V326', [m, 338], { on: 1, off: e, wait: '@second' }, null, { a: 90 }) + F.one(b + 30, 342, 240, 'The copy', { on: 1, off: e, now: ['1@copy'], wait: '@copy' }, '', { icon: 'backup', h: 56 }) + F.ar('M' + m + ',402 V424', [m, 436], { on: 2, off: e, wait: '@empty' }, null, { a: 90 });
    s += store(440, 'An empty Redis', 0, { on: 2, off: e, wait: '@starts', now: ['2@empty'] }) + F.tx(b + 78, 520, 'Orders:', 22, { on: 2, off: e, wait: '@counts' }, 'start', C.MUT, 600) + F.tx(b + 160, 522, '213', 30, { on: 2, off: e, wait: '@counts' }, 'start', C.OKT, 750) + F.one(b, 566, 300, 'The way back works', { on: 2, off: e, now: ['2@proves'], wait: '@proves' }, 'ok', { h: 56 });
    // 13 the signature
    m = mid(1); b = X[1] + 24; s += F.col(1, 13, 'certificate', 'Signature', [3, '@signature'], e, []);
    var seal = function (x, y) { return '<g class="own"><path d="M' + (x - 11) + ',' + (y + 14) + ' l-5,26 16,-8 16,8 -5,-26 z" fill="#2F7650"/><circle cx="' + x + '" cy="' + y + '" r="21" fill="' + C.OK + '" stroke="#fff" stroke-width="3"/><path d="M' + (x - 8) + ',' + y + ' l6,7 11,-13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>'; };
    s += part(k.imgD(b + 60, 192, 180, 84, 'app', { word: 'shop', fs: 25 }), o({ on: 3, off: e, wait: '@image' })) + part(seal(b + 240, 216), o({ on: 3, off: e, wait: '@signs' })) + F.tx(m, 310, 'The pipeline signs it', 22, { on: 3, off: e, wait: '@signs' }, 'middle', C.MUT);
    s += part(F.hl(b, 330, 300, 88, 12) + '<rect class="own" x="' + b + '" y="330" width="300" height="88" rx="12" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.200"/>' + k.known('guardrail', b + 44, 374, 50) + X0(b + 82, 367, 'The gate', 24, 'start', 700) + X0(b + 82, 397, 'of the cluster', 22, 'start', 600, C.MUT), o({ on: 4, off: e, now: ['4@refuses'], wait: '@cluster' }));
    s += part(k.imgD(b + 60, 444, 180, 84, 'app', { word: 'shop', fs: 25, state: 'off' }), o({ on: 4, off: e, wait: '@image' })) + F.one(b, 546, 300, 'No signature: refused', { on: 4, off: e, now: ['4@no'], wait: '@refuses' }, 'ok', { h: 62, z: 23 });
    // 14 the rules
    m = mid(2); b = X[2] + 24; s += F.col(2, 14, 'guardrail', 'Rules', [5, '@fourteen'], e, []);
    s += F.box(b, 194, 300, 184, { on: 5, off: e, now: ['5@team'], wait: '@each' }) + F.tx(b + 20, 230, 'Each part of the shop', 23, { on: 5, off: e, wait: '@each' }, 'start', INK, 700) + part('<rect class="own" x="' + (b + 20) + '" y="248" width="260" height="48" rx="9" fill="#191A1C"/><text class="mono" x="' + (b + 36) + '" y="279" style="font-size:22px;fill:#D5D9E2">team: <tspan fill="#6AAB73">felix</tspan></text>', o({ on: 5, off: e, wait: '@name' })) + F.one(b + 20, 310, 260, 'No team: refused', { on: 5, off: e, wait: '@team' }, 'ok', { h: 52, z: 23 });
    s += F.box(b, 396, 300, 230, { on: 6, off: e, now: ['6@helper'], wait: '@helper' }) + part(k.known('agent', b + 48, 442, 58) + X0(b + 90, 436, 'A helper', 23, 'start', 700) + X0(b + 90, 466, 'an AI agent', 22, 'start', 600, C.MUT), o({ on: 6, off: e, wait: '@helper' })) + F.one(b + 20, 488, 260, 'May look', { on: 6, off: e, wait: '@look' }, 'ok', { h: 56, icon: 'find' }) + F.one(b + 20, 556, 260, 'May not delete', { on: 6, off: e, wait: '@cannot' }, 'ok', { h: 56, icon: 'guardrail' });
    return { s: s, dy: 0, go: F.go(7, {}, [F.dive('m15', 'protect', 1, '@protect', 7, '@fourteen'), F.lamps('m15', 'ggggggggggg...', [[7, '@fourteen', F.OK, 60]]), F.count('m15n', 11, [12, 13, 14].map(function (v) { return [7, '@fourteen+' + (v - 1) * 60, v]; }))]) };
  };
})();
