/* Steps 19 to 23: who may call, the closed door, the types of a Service, dos and don'ts, the turn of the viewer. The terminals: redo/brief/runs/d41/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mo = k.mo, C = k.C, NAVY = k.NAVY, OKC = '#3F8F5F', BADC = '#B4553F';

  S[19] = function () {
    k.dir = 'bookshop-shop';
    var s = '', go = {}, X = 96, W = 744, ln = function (y, q, o, bad) { return t.cmd(X + 12, y, W - 24, q, Object.assign({ now: [] }, o), bad); }, TY = 452, O = { w: 220, ch: 60, name: 'shop' }, PX = 954, Y = [112, 288], M = [Y[0] + 74, Y[1] + 74];
    var pr = function (id, y, app) { return k.svPod(id, PX, y, app, { w: 230, ch: 60, label: 'app: ' + app }); };
    s += part(k.svPod('w19s', 96, Y[0], 'bookshop', { w: 220, ch: 60, name: 'shop', label: 'app: bookshop' }), KP({ on: 0, now: ['1@shop'] })) + k.svSign(440, 112, 390, 'prices', { on: 0, now: ['1@name'] }, { z: 38 });
    s += part(pr('w19a', Y[0], 'prices') + pr('w19b', Y[1], 'prices'), KP({ on: 0, off: '5@payments', now: ['3@price'] })) + part(pr('w19c', Y[0], 'payments') + pr('w19d', Y[1], 'payments'), KP({ on: 5, off: 6, now: ['5@payments'], wait: '@payments' })) + part(pr('w19e', Y[0], 'prices') + pr('w19f', Y[1], 'prices'), KP({ on: 6, now: ['6@group'], wait: 0 }));
    s += part(k.svPod('w19x', 96, Y[1], 'stranger', { w: 220, ch: 60, grey: 1 }), KP({ on: 2, now: ['2@stranger', '3@stranger'], wait: '@stranger' }));
    var A = 'M322,214 H790 C860,214 850,' + M[0] + ' 932,' + M[0], Z = 'M322,' + (M[1] + 6) + ' H790 C860,' + (M[1] + 6) + ' 850,' + (M[1] + 6) + ' 932,' + (M[1] + 6);
    s += t.ar(A, [944, M[0]], { on: 1, off: 6, now: [], wait: '@helps' }, OKC, { w: 3.4 }) + t.ar(Z, [944, M[1] + 6], { on: 3, off: '5@payments', now: [], wait: '@asks' }, '#5B6B85', { w: 3.4 }) + t.ar(Z, [944, M[1] + 6], { on: 5, off: 6, now: [], wait: '@payments' }, BADC, { w: 4 });
    s += part('<path class="own" d="M206,264 V284 M206,284 l0,0 M322,230 C520,240 620,340 940,340 M322,350 C520,340 640,250 940,206 M1069,262 V284" fill="none" stroke="#8DA3C4" stroke-width="3" stroke-dasharray="8 7"/>', KP({ on: 4, off: 6, now: [], wait: '@each' })) + t.txt(560, 422, 'Each Pod can call each other Pod', { on: 4, off: 6, now: [], wait: '@call' }, { a: 'middle', s: 'font-size:24px;font-weight:650' });
    // the door comes with an empty list
    s += k.door(890, 104, 336, 186, { on: 6, now: ['6@networkpolicy'], wait: '@networkpolicy' }) + k.callers(610, 236, 262, [], { on: 6, now: ['6@list'], wait: '@list' }, 0, 'Allowed callers') + t.txt(634, 316, 'Nobody yet', { on: 6, now: [], wait: '@list' }, { s: 'font-size:22px;font-weight:500' });
    s += t.term(X, TY, W, 192, 'Sam’s terminal', { on: 2, now: ['2@starts'], wait: 0 }) + ln(TY + 68, '$ kubectl run stranger --image=bookshop:1.3 \\', { on: 2, now: ['2@starts'], wait: 150 }) + ln(TY + 99, '    --rm -i --restart=Never --quiet \\', { on: 2, now: ['2@starts'], wait: 250 }) + ln(TY + 130, '    -- python calls.py', { on: 2, now: ['2@starts'], wait: 350 }) + ln(TY + 164, '22 euros', { on: 3, now: ['3@gets'], wait: '@gets' });
    s += k.duo(864, 456, 320, 'With no rule', 'All doors are open', { on: 4, off: 6, now: ['4@no'], wait: 0 }, C.GR) + k.duo(864, 550, 320, 'The prices of books', 'Not so bad', { on: 5, off: '5@payments', now: ['5@prices'], wait: 0 }, C.GR) + k.duo(864, 550, 320, 'Payments', 'A stranger gets in', { on: 5, off: 6, now: ['5@payments'], wait: '@payments' }, C.RED) + k.duoI('networkpolicy', 864, 456, 320, 'NetworkPolicy', 'Allowed callers', { on: 6, now: ['6@networkpolicy'], wait: '@networkpolicy' }) + k.duoI('pod', 864, 550, 320, 'A group of Pods', 'app: prices', { on: 6, now: ['6@group'], wait: '@group' });
    s += k.dot('d19', '#5B6B85');
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { 'sabcdefx'.split('').forEach(function (q) { k.svPodTo('w19' + q, false, 'R'); }); k.see('d19', 0); if (mv && n === 3) k.along('d19', Z, mv, L(3, '@asks', 0) + 300, 1100); }; });
    return { s: s, dy: 0, go: go };
  };

  S[20] = function () {
    k.dir = 'bookshop-shop';
    var s = '', go = {}, X = 524, TY = 374, term = function (X, W) { return function (i, q, o, bad) { return t.cmd(X + 12, TY + 66 + i * 30, W - 24, q, Object.assign({ now: [] }, o), bad); }; }, l1 = term(524, 660), l2 = term(96, 748), F = k.NETP, PX = 976, PW = 208, DX = 904, Y = [104, 236], GY = 165, SY = 300;
    // the file, from line 5 to its end
    s += t.ide(96, 104, 412, 484, 'prices-callers.yaml', { on: 1, off: 5, now: ['1@file'], wait: 0 }); for (var i = 4; i < 16; i++) { var on = i < 5 ? [1, 0] : i < 9 ? [2, 0] : [3, 0]; s += t.src(108, 176 + (i - 4) * 34, 388, i + 1, F[i], { on: on[0], off: 5, now: i === 5 || i === 6 ? ['2@door'] : i === 7 ? ['2@label'] : i > 10 && i < 14 ? ['3@bookshop'] : i === 15 ? ['3@port'] : [], wait: on[1] }); }
    // the door in front of the two Pods
    var pod = function (id, y) { return k.svPod(id, PX, y, 'prices', { w: PW, ch: 32, label: 'app: prices' }); };
    s += part(pod('w20a', Y[0]) + pod('w20b', Y[1]), KP({ on: 0, now: ['2@pods'] })) + part(k.svPod('w20s', X, Y[0], 'bookshop', { w: 178, ch: 32, name: 'shop', label: 'app: bookshop' }), KP({ on: 0, now: ['3@bookshop', '6@shop'] })) + part(k.svPod('w20x', X, Y[1], 'stranger', { w: 178, ch: 60, grey: 1 }), KP({ on: 0, now: ['5@stranger'] }));
    s += k.door(DX, 104, 254, GY, { on: 2, off: 6, now: ['2@door', '4@closed'], wait: '@door' }) + k.door(DX, 104, 254, GY, { on: 6, now: [], wait: 0 }, { open: 1 }) + k.callers(710, 188, 184, ['app: bookshop'], { on: 2, now: [], wait: '@door' }, { on: 3, now: ['3@bookshop'], wait: '@bookshop' });
    s += t.ar('M704,' + SY + ' H858', [870, SY], { on: 5, now: [], wait: '@asks' }, '#5B6B85', { w: 3.6 }) + part('<g class="own"><circle cx="886" cy="' + SY + '" r="13" fill="#B4553F"/><rect x="878.500" y="' + (SY - 2.2) + '" width="15" height="4.400" rx="1.500" fill="#fff"/></g>', KP({ on: 5, now: [], wait: '@no' })) + t.ar('M704,' + GY + ' H954', [966, GY], { on: 6, now: [], wait: '@asks' }, OKC, { w: 3.6 });
    s += t.term(X, TY, 660, 172, 'Sam’s terminal', { on: 4, off: 5, now: ['4@sends'], wait: 0 }) + l1(0, '$ kubectl apply -f prices-callers.yaml', { on: 4, off: 5, now: ['4@sends'], wait: 150 }) + l1(1, 'networkpolicy.networking.k8s.io/prices-callers', { on: 4, off: 5, now: ['4@closed'], wait: '@door' }) + l1(2, 'created', { on: 4, off: 5, now: ['4@closed'], wait: '@door' });
    // the two labels of the file, and then the test
    s += k.duo(96, 104, 392, 'Whose door?', 'app: prices', { on: 5, off: 7, now: [], wait: 0 }, C.GR) + k.duo(96, 240, 392, 'Who can come in?', 'app: bookshop, on port 8000', { on: 5, off: 7, now: [], wait: 0 }, C.OK);
    s += t.term(96, TY, 748, 272, 'Sam’s terminal', { on: 5, now: [], wait: 0 }) + l2(0, '$ kubectl run stranger --image=bookshop:1.3 \\', { on: 5, now: ['5@stranger'], wait: 0 }) + l2(1, '    --rm -i --restart=Never --quiet \\', { on: 5, now: ['5@stranger'], wait: 60 }) + l2(2, '    -- python calls.py', { on: 5, now: ['5@stranger'], wait: 120 }) + l2(3, 'no answer from prices: timed out', { on: 5, now: ['5@timed'], wait: '@timed' });
    s += l2(4, '$ kubectl exec deployment/bookshop \\', { on: 6, now: ['6@asks'], wait: 0 }) + l2(5, '    -- python book.py', { on: 6, now: ['6@asks'], wait: 80 }) + l2(6, k.GRN('Cookbook: 22 euros'), { on: 6, now: ['6@price'], wait: '@price' });
    s += k.duo(864, TY, 320, 'The stranger', 'No answer', { on: 5, off: 7, now: ['5@no'], wait: '@no' }, C.OK) + k.duo(864, TY + 108, 320, 'The shop', 'It gets its price', { on: 6, off: 7, now: ['6@price'], wait: '@price' }, C.OK);
    // a cluster whose network does not know the rules
    var ZY = 104; s += k.zone(96, ZY, 392, 254, 'cluster', 'Cluster with no support', { on: 7, now: ['7@cluster'], wait: 0 }) + k.callers(112, ZY + 50, 184, ['app: bookshop'], { on: 7, now: ['7@apply'], wait: '@apply' }, { on: 7, now: [], wait: '@apply' }) + part(tx(312, ZY + 90, 'Not read', 21, 'start', 650), KP({ on: 7, now: [], wait: '@apply' })) + part(tx(312, ZY + 120, 'It gets in', 21, 'start', 650, '#8E3A26'), KP({ on: 7, now: [], wait: '@apply' }));
    s += part(k.svPod('w20y', 108, ZY + 154, 'stranger', { w: 168, ch: 36, grey: 1 }) + k.svPod('w20z', 340, ZY + 154, 'prices', { w: 136, ch: 36 }), KP({ on: 7, now: [], wait: '@network' })) + t.ar('M282,' + (ZY + 200) + ' H320', [332, ZY + 200], { on: 7, now: [], wait: '@apply' }, BADC, { w: 3.6 });
    s += k.duo(864, TY, 320, 'Test the closed door', 'With a call that must fail', { on: 7, now: ['7@test'], wait: '@test' }, C.OK, 0, { on: 7, wait: '@closed' });
    s += k.dot('d20', '#5B6B85') + k.dot('d20b', OKC);
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { 'absxyz'.split('').forEach(function (q) { k.svPodTo('w20' + q, false, 'R'); }); k.see('d20', 0); k.see('d20b', 0); if (mv && n === 5) k.along('d20', 'M704,' + SY + ' H862', mv, L(5, '@asks', 0) + 200, 700); if (mv && n === 6) k.along('d20b', 'M704,' + GY + ' H962', mv, L(6, '@asks', 0) + 200, 900); }; });
    return { s: s, dy: 0, go: go };
  };

  S[21] = function () {
    var s = '', X = 146, W = 408, RX = 640, RW = 544, y = function (i) { return 184 + i * 117; };
    s += part('<rect class="hl" x="89" y="97" width="1102" height="72" rx="20"/><rect class="sheet" x="96" y="104" width="1088" height="58" rx="13"/>' + k.known('service', 130, 133, 40) + tx(166, 142, 'Who must reach your app?', 26, 'start', 700), KP({ on: 1, now: ['1@who'], wait: 0 })) + t.txt(1160, 142, 'The type of the Service', { on: 1, now: [], wait: '@type' }, { a: 'end', s: 'font-size:23px;font-weight:600' });
    var pic = [function (x, Y) { return '<g class="own"><rect x="' + x + '" y="' + (Y + 14) + '" width="126" height="66" rx="13" fill="#EEF4FF" stroke="#326CE5" stroke-width="2"/><path d="M' + (x + 44) + ',' + (Y + 47) + ' h36" stroke="' + OKC + '" stroke-width="3.400"/></g>' + k.known('pod', x + 26, Y + 47, 30) + k.known('pod', x + 100, Y + 47, 30); },
      function (x, Y) { return '<g class="own" transform="translate(' + x + ' ' + (Y + 12) + ')"><rect width="126" height="32" rx="6" fill="#CBD5E4" stroke="#8896AE" stroke-width="1.500"/><rect y="38" width="126" height="32" rx="6" fill="#CBD5E4" stroke="#8896AE" stroke-width="1.500"/><rect x="12" y="8" width="44" height="16" rx="3" fill="#46536C"/><rect x="12" y="46" width="44" height="16" rx="3" fill="#46536C"/><rect x="92" y="5" width="20" height="22" rx="4" fill="#2E8B8B"/><rect x="92" y="43" width="20" height="22" rx="4" fill="#2E8B8B"/></g>'; },
      function (x, Y) { return k.known('cloud', x + 28, Y + 47, 50) + '<g class="own"><path d="M' + (x + 60) + ',' + (Y + 47) + ' h26 m-8,-6 l8,6 l-8,6" fill="none" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>' + k.known('service', x + 108, Y + 47, 36); },
      function (x, Y) { return k.crate(x, Y + 28, 58, 38, '', { c: '#A4653F' }) + k.crate(x + 68, Y + 28, 58, 38, '', { c: '#2F8487' }); }];
    [['Other apps in the cluster?', 'The shop calls the prices', 'service', 'ClusterIP', 'The normal type', 2, '@only', '@prices', '@clusterip', '@normal'], ['You, for a short test?', 'From outside the cluster', 'node', 'NodePort', 'One port on each server', 3, '@test', '@outside', '@nodeport', '@one'], ['Customers on the internet?', 'All day, from each place', 'load-balancer', 'LoadBalancer', 'An address outside', 4, '@customers', '@internet', '@loadbalancer', '@address'], ['Two containers, one computer?', 'No cluster at all', 'whale', 'Docker Compose', 'It gives them names too', 5, '@two', '@computer', '@docker', '@names']].forEach(function (r, i) { var Y = y(i), n = r[5], w1 = n === 2 ? 0 : r[7];
      s += k.num(112, Y + 47, i + 1, { on: n, wait: 0 }) + k.duo(X, Y, W, r[0], r[1], { on: n, now: [n + r[6]], wait: 0 }, C.GR, 0, { on: n, wait: w1 });
      s += t.ar('M' + (X + W + 10) + ',' + (Y + 47) + ' H' + (RX - 24), [RX - 12, Y + 47], { on: n, now: [], wait: r[8] }, NAVY) + k.duoI(r[2], RX, Y, RW, r[3], r[4], { on: n, now: [n + r[8]], wait: r[8] }, {}, { on: n, wait: r[9] }) + part(pic[i](RX + RW - 146, Y), KP({ on: n, now: [], wait: r[8] })); });
    return { s: s, dy: 0 };
  };

  S[22] = function () {
    k.dir = '';
    var s = k.dos([
      ['Call an app by its Service', 'Its Pods get new addresses', 2, '@call', '@pods'],
      ['Look at the EndpointSlice first', 'An empty list shows a wrong label', 3, '@look', '@empty'],
      ['Give each app its own label', 'Or two apps get mixed calls', 4, '@label', '@two']], [
      ['Copy a Pod address into a setting', 'It is right only today', 5, '@copy', '@right'],
      ['Trust it only because it exists', 'Nobody checks its selector', 6, '@trust', '@kubernetes'],
      ['Leave an important app open', 'Each Pod in the cluster can call it', 7, '@leave', '@each']], { H: 152 });
    s += k.duoI('service', 652, 116, 532, 'For each Service', 'Three things to do, three to avoid', { on: 1, off: 5, now: ['1@rules'], wait: '@rules' }, {}, { on: 1, off: 5, wait: '@each' });
    return { s: s, dy: 0 };
  };

  S[23] = function () {
    var s = '', go = {}, b = k.sb, G = '#2F7D55', PX = 292, PY = 108, PW = 226, PH = 352, BX = 560, BW = 624, BY = 108, CX = BX + BW / 2, BH = 254, bx = function (x, w, y, h, q, z) { return b.box(x - w / 2, y, w, h, G, '#CFE8DF') + tx(x, y + h / 2 + z * .35, q, z, 'middle', 700, '#1F5B3E'); };
    s += t.who({ who: 'cu16' }, 182, 356, 2.3, { on: 0, now: ['1@sarah'] }, {}, 'Sarah');
    s += k.app(PX, PY, PW, PH, '10:15', { on: 0, now: ['1@scans'] }, k.known('bookshop', PX + 42, PY + 62, 34) + tx(PX + 68, PY + 70, 'Bookshop', 22)) + part(k.cover(PX + 62, PY + 92, 102, 118) + tx(PX + 24, PY + 244, 'Cookbook', 23, 'start', 650), KP({ on: 1, now: [], wait: '@scans' })) + part(tx(PX + PW - 24, PY + 282, '22 euros', 32, 'end', 750, G), KP({ on: 2, now: [], wait: '@twenty' }));
    s += part('<g class="own"><rect x="' + (PX + 20) + '" y="' + (PY + 296) + '" width="' + (PW - 40) + '" height="40" rx="20" fill="#2E5FB4"/></g>' + tx(PX + PW / 2, PY + 324, 'Order', 22, 'middle', 650, '#fff'), KP({ on: 2, off: '2@orders', now: [], wait: '@twenty' })) + part('<g class="own"><rect x="' + (PX + 20) + '" y="' + (PY + 296) + '" width="' + (PW - 40) + '" height="40" rx="12" fill="#CFE8DF" stroke="#2F7D55" stroke-width="1.800"/></g>' + tx(PX + PW / 2, PY + 324, 'Ordered', 22, 'middle', 650, '#1F5B3E'), KP({ on: 2, now: [], wait: '@orders' }));
    // the switchboard: the cable stays in the socket with the name, the copies behind it change
    s += part('<rect class="hl" x="' + (BX - 12) + '" y="' + (BY - 8) + '" width="' + (BW + 24) + '" height="' + (BH + 36) + '" rx="16"/>' + b.board(BX, BY, BW, BH) + b.line('M' + (CX - 160) + ',' + (BY + 78) + ' V' + (BY + 100) + ' H' + (CX + 160) + ' V' + (BY + 78) + ' M' + CX + ',' + (BY + 100) + ' V' + (BY + 118)) + bx(CX, 200, BY + 116, 44, 'prices', 28) + b.jack(CX, BY + 196, 150, G) + b.cord(CX, BY + 196, BX + 86, BY + 296, G) + b.box(BX + 12, BY + 294, 148, 56, 0, '#DCE6F6') + tx(BX + 86, BY + 330, 'shop', 26, 'middle', 700), KP({ on: 3, now: ['4@service'], wait: 0 }));
    var cp = function (id, i, ip) { return '<g id="' + id + '">' + b.box(CX - 160 + i * 320 - 112, BY + 24, 224, 54, G, '#CFE8DF') + mo(CX - 160 + i * 320, BY + 59, ip, 23, 'middle', 700, '#1F5B3E') + '</g>'; };
    s += part(cp('q23a', 0, '10.244.3.9') + cp('q23b', 1, '10.244.1.7') + cp('q23c', 0, 'New Pod') + cp('q23d', 1, 'New Pod'), KP({ on: 3, now: ['4@pods'], wait: 0 }));
    s += t.txt(BX + 236, BY + 310, 'The shop did not see it', { on: 3, off: 4, now: [], wait: '@shop' }, { s: 'font-size:25px;font-weight:650' }) + part(tx(BX + 236, BY + 310, 'Pods come and go', 25, 'start', 600), KP({ on: 4, now: [], wait: 0 })) + part(tx(BX + 236, BY + 349, 'The name stays', 25, 'start', 700, G), KP({ on: 4, now: [], wait: '@name' }));
    // your turn
    var TY = 486, D = k.tokd; s += t.ide(96, TY, 736, 158, 'Your settings', { on: 5, now: ['5@settings'], wait: '@search' }) + part('<g class="own"><rect x="536" y="' + (TY + 8) + '" width="280" height="36" rx="9" fill="#2A3038" stroke="#5B6B85" stroke-width="1.400"/></g>' + k.known('find', 558, TY + 26, 26) + mo(580, TY + 33, '10.', 21, 'start', 700, '#E9EBEE'), KP({ on: 5, now: [], wait: '@address' }));
    s += t.src(108, TY + 78, 712, 1, D.k('BASKET_HOST') + ': ' + D.s('basket'), { on: 5, now: [], wait: '@search' }) + t.src(108, TY + 116, 712, 2, D.k('PRICES_URL') + ': ' + D.s('http://10.244.1.3:8000'), { on: 5, off: '6@name', now: ['5@ten'], wait: '@search' }) + t.src(108, TY + 116, 712, 2, D.k('PRICES_URL') + ': ' + D.s('http://prices'), { on: 6, now: ['6@name'], wait: '@name' });
    s += k.duo(852, TY, 332, 'Did you find one?', 'Can a name stand here?', { on: 6, now: ['6@find'], wait: 0 }, NAVY, 0, { on: 6, wait: '@name' });
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { var o = n < 4 && !(n === 3), u; if (mv && n === 3) { u = L(3, '@new', 0); k.fade('q23a', mv, u, 0, 240); k.fade('q23b', mv, u + 300, 0, 240); k.fade('q23c', mv, u + 260, 1, 240); k.fade('q23d', mv, u + 560, 1, 240); } else { k.see('q23a', o); k.see('q23b', o); k.see('q23c', !o); k.see('q23d', !o); } }; });
    return { s: s, dy: 0, go: go };
  };
})();
