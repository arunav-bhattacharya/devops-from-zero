/* Steps 11 to 14: the rules of kube-proxy, the cluster DNS, the two ports, the full way of a call. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mo = k.mo, C = k.C, NAVY = k.NAVY, OKC = '#3F8F5F', BADC = '#B4553F', CIP = '10.96.192.174', D = k.tokd;
  // a plate in the font of the code, h high, for a port or an address; (x, y) = its middle
  var plate = function (x, y, s, z, c, fill) { var w = s.length * z * .62 + 26, h = z * 1.75; return '<g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="9" fill="' + (fill || '#fff') + '" stroke="' + c + '" stroke-width="2.400"/></g>' + mo(x, y + z * .35, s, z, 'middle', 750, fill ? '#fff' : 0); };
  k.svPlate = plate;

  S[11] = function () {
    var s = '', go = {}, Y = 274, H = 246, LY = 470, helper = function (x, on, now) { return part('<rect class="hl" x="' + (x - 66) + '" y="' + (Y + 48) + '" width="132" height="104" rx="14"/>' + k.known('k-proxy', x, Y + 86, 60) + tx(x, Y + 140, 'kube-proxy', 21, 'middle', 650), KP({ on: 1, now: now, wait: on })); }, rules = function (x, now) { return part('<rect class="hl" x="' + (x - 62) + '" y="' + (LY - 32) + '" width="124" height="64" rx="16"/><rect class="sheet" x="' + (x - 56) + '" y="' + (LY - 26) + '" width="112" height="52" rx="10"/>' + k.known('source', x - 32, LY, 32) + tx(x - 10, LY + 8, 'Rules', 21, 'start', 650), KP({ on: 2, now: now, wait: '@rules' })) + part('<g class="own"><path d="M' + x + ',' + (LY - 42) + ' v8" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round"/></g>', KP({ on: 2, now: [], wait: '@rules' })); };
    s += k.server(96, Y, 470, H, 'web-1', { on: 0, now: ['1@server'] }) + k.server(714, Y, 470, H, 'web-2', { on: 0, now: ['1@server'] });
    s += part(k.svPod('w11s', 120, Y + 118, 'bookshop', { w: 190, ch: 60, name: 'shop' }), KP({ on: 0, now: ['5@shop'] })) + part(k.svPod('w11a', 738, Y + 54, 'prices', { w: 226, ch: 0, ip: '10.244.3.6' }) + k.svPod('w11n', 738, Y + 54, 'prices', { w: 226, ch: 0, ip: '10.244.3.9' }) + k.svPod('w11b', 738, Y + 146, 'prices', { w: 226, ch: 0, ip: '10.244.3.2' }), KP({ on: 0, now: ['5@pod'] }));
    s += helper(460, '@helper', ['1@helper', '2@it']) + helper(1080, L(1, '@helper', 0) + 250, ['1@helper', '2@it']) + rules(460, ['2@rules', '6@gets']) + rules(1080, ['2@rules']);
    s += k.slice('e11', 440, 104, 400, [{ ip: '10.244.3.6', slot: 0 }, { ip: '10.244.3.9', slot: 0 }, { ip: '10.244.3.2', slot: 1 }], { on: 2, now: ['2@services', '4@list'], wait: '@services' }, { slots: 2, title: 'Service prices: its list' });
    s += part('<path d="M460,262 V306" stroke="#8DA3C4" stroke-width="3"/><path d="M846,180 H1066 a14,14 0 0 1 14,14 V306" fill="none" stroke="#8DA3C4" stroke-width="3"/>', KP({ on: 2, now: [], wait: '@lists' }));
    // the rule, large
    var RY = 540, ip = function (x, q, o) { return part(plate(x, RY + 66, q, 23, '#8DA3C4'), KP(o)); };
    s += part('<rect class="hl" x="89" y="' + (RY - 7) + '" width="1102" height="116" rx="20"/><rect class="sheet" x="96" y="' + RY + '" width="1088" height="102" rx="13"/>' + tx(120, RY + 34, 'A call to this address', 21, 'start', 600) + tx(566, RY + 34, 'goes to one of these two Pods', 21, 'start', 600) + tx(880, RY + 74, 'or', 24, 'middle', 650), KP({ on: 3, now: ['3@rule', '4@rule'], wait: '@rule' })) + ip(270, CIP + ':80', { on: 3, wait: '@call' }) + t.ar('M430,' + (RY + 66) + ' H528', [540, RY + 66], { on: 3, now: [], wait: '@goes' }, NAVY, { w: 3 });
    s += ip(706, '10.244.3.6:8000', { on: 3, off: '4@again', wait: '@two' }) + ip(706, '10.244.3.9:8000', { on: 4, now: [], wait: '@again' }) + ip(1052, '10.244.3.2:8000', { on: 3, wait: '@two' });
    // the call: over the rule, beside the helper
    var P = [Y + 95, Y + 187].map(function (y) { return 'M516,' + LY + ' H600 C664,' + LY + ' 656,' + y + ' 724,' + y; });
    s += part('<path d="M316,' + LY + ' H400" stroke="' + OKC + '" stroke-width="3.600"/>', KP({ on: 5, now: [], wait: '@directly' })) + P.map(function (p, i) { return t.ar(p, [736, Y + 95 + i * 92], { on: i ? 5 : 6, now: [], wait: i ? '@directly' : '@one' }, OKC, { w: 3.6 }); }).join('') + t.txt(640, 236 + 288, '', { on: 5 });
    s += k.dot('d11a', OKC) + k.dot('d11b', '#7A5FB4');
    s += k.ring(706 - 121, RY + 46, 242, 40, 9, { on: 6, off: '6@each', wait: '@one' }) + k.ring(1052 - 121, RY + 46, 242, 40, 9, { on: 6, wait: '@each' }) + t.tag('At random', 640, Y + 116, { on: 6, now: ['6@random'], wait: '@random' });
    var F = P.map(function (p) { return p.replace('M516', 'M316'); });
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { k.svPodTo('w11s', false, 'R'); k.svPodTo('w11b', false, 'R'); k.see('d11a', 0); k.see('d11b', 0);
      if (mv && n === 2) k.sliceTo('e11', mv, '...', [[L(2, '@lists', 0), 'R.R']]); else if (mv && n === 4) { var u = L(4, '@list', 0); k.sliceTo('e11', mv, 'R.R', [[u, '..R'], [u + 600, '.RR']]); k.svPodTo('w11a', mv, 'R', [[u - 200, '.']]); k.svPodTo('w11n', mv, '.', [[u + 350, 'R']]); } else k.sliceTo('e11', false, n < 2 ? '...' : n < 4 ? 'R.R' : '.RR');
      if (!(mv && n === 4)) { k.svPodTo('w11a', false, n < 4 ? 'R' : '.'); k.svPodTo('w11n', false, n < 4 ? '.' : 'R'); }
      if (mv && n === 5) k.along('d11a', F[1], mv, L(5, '@directly', 0) + 300, 1300); if (mv && n === 6) { k.along('d11a', F[0], mv, L(6, '@one', 0) + 200, 1000); k.along('d11b', F[1], mv, L(6, '@each', 0) + 200, 1000); } }; });
    return { s: s, dy: 0, go: go };
  };

  S[12] = function () {
    var s = '', go = {}, O = { on: 0 };
    s += part(k.svPod('w12s', 96, 124, 'bookshop', { w: 226, ch: 96, name: 'shop' }), KP({ on: 0, now: ['1@shop', '3@shop'] })) + k.svSign(880, 124, 304, 'prices', { on: 0, now: ['1@name'] }, { ip: [CIP, { on: 0, now: ['3@clusterip'] }] });
    s += k.bubbleCall(209, 302, 'http://prices', { on: 1, now: ['1@name'], wait: '@name' });
    s += part('<rect class="hl" x="551" y="117" width="254" height="178" rx="22"/><rect class="sheet" x="558" y="124" width="240" height="164" rx="16"/>' + k.known('dns', 678, 178, 72) + tx(678, 246, 'Cluster DNS', 23, 'middle', 700), KP({ on: 2, now: ['2@dns', '3@asks'], wait: '@dns' })) + part(tx(678, 274, 'CoreDNS', 21, 'middle', 500), KP({ on: 2, wait: '@coredns' }));
    s += t.ar('M330,186 H534', [546, 186], { on: 3, now: [], wait: '@asks' }, NAVY, { w: 3 }) + k.bubbleCall(438, 154, 'prices?', { on: 3, now: ['3@prices'], wait: '@prices' }) + t.ar('M550,236 H346', [334, 236], { on: 3, now: [], wait: '@clusterip' }, OKC, { w: 3.4, a: 180 }) + k.bubbleCall(438, 270, CIP, { on: 3, now: ['3@clusterip'], wait: '@clusterip' }, 0);
    // two namespaces
    var Y = 344, H = 298;
    s += k.zone(96, Y, 620, H, 'namespace', 'Namespace default', { on: 4, off: 6, now: ['4@namespace'], wait: 0 }) + k.zone(752, Y, 432, H, 'namespace', 'Namespace test', { on: 5, off: 6, now: ['5@another'], wait: 0 }, ['#F4F5F8', '#687488']);
    s += part(k.svPod('w12a', 120, Y + 82, 'bookshop', { w: 180, ch: 62, name: 'shop' }), KP({ on: 4, off: 6, now: ['4@pods'], wait: 0 })) + k.svSign(462, Y + 82, 230, 'prices', { on: 4, off: 6, now: [], wait: 0 });
    s += t.ar('M308,' + (Y + 140) + ' H440', [452, Y + 140], { on: 4, off: 6, now: [], wait: '@enough' }, OKC, { w: 3.4 }) + k.bubbleCall(380, Y + 104, 'prices', { on: 4, off: 6, now: ['4@short'], wait: '@short' }, 0) + t.txt(380, Y + 238, 'The short name works', { on: 4, off: 6, now: [], wait: '@enough' }, { a: 'middle', s: 'font-size:23px;font-weight:650;fill:#2F7D55' });
    s += part(k.svPod('w12b', 1010, Y + 82, 'stranger', { w: 152, ch: 62, name: 'caller' }), KP({ on: 5, off: 6, now: [], wait: 0 }));
    s += t.ar('M1002,' + (Y + 110) + ' H780', [766, Y + 110], { on: 5, off: 6, now: [], wait: '@another' }, BADC, { w: 3.4, a: 180 }) + k.bubbleCall(884, Y + 78, 'prices', { on: 5, off: 6, now: [], wait: '@another' }, 1) + t.no(734, Y + 110, { on: 5, off: 6, now: [], wait: '@another' });
    s += t.ar('M1002,' + (Y + 156) + ' H708', [696, Y + 156], { on: 5, off: 6, now: [], wait: '@where' }, OKC, { w: 3.4, a: 180 }) + k.bubbleCall(884, Y + 192, 'prices.default', { on: 5, off: 6, now: ['5@prices'], wait: '@prices' }, 0) + t.txt(968, Y + 262, 'Say where the Service is', { on: 5, off: 6, now: [], wait: '@where' }, { a: 'middle', s: 'font-size:23px;font-weight:650' });
    // two clusters
    [['Cluster for tests', '10.96.41.20', 96], ['Cluster for customers', CIP, 652]].forEach(function (q, i) { s += k.zone(q[2], Y, 532, H, 'cluster', q[0], { on: 6, now: [], wait: i ? 300 : 0 }) + t.ide(q[2] + 22, Y + 60, 488, 100, 'bookshop.yaml', { on: 6, now: ['6@name'], wait: i ? 300 : 0 }) + t.src(q[2] + 34, Y + 130, 464, 26, k.ENV('http://prices')[3], { on: 6, now: ['6@name'], wait: i ? 300 : 0 }) + part(tx(q[2] + 24, Y + 216, 'Its address', 22, 'start', 600) + plate(q[2] + 390, Y + 208, q[1], 23, '#2E8B8B') + tx(q[2] + 24, Y + 262, i ? 'The same line works' : 'Example address', 21, 'start', 500), KP({ on: 6, now: ['6@addresses'], wait: '@addresses' })); });
    s += k.dot('d12') + k.dot('d12b', OKC);
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { ['s', 'a', 'b'].forEach(function (q) { k.svPodTo('w12' + q, false, 'R'); }); k.see('d12', 0); k.see('d12b', 0); if (mv && n === 3) { k.along('d12', 'M330,186 H540', mv, L(3, '@prices', 0), 700); k.along('d12b', 'M550,236 H340', mv, L(3, '@clusterip', 0) + 200, 700); } }; });
    return { s: s, dy: 0, go: go };
  };

  S[13] = function () {
    var s = '', go = {}, LY = 296, big = function (x, q, w, o, c) { return part('<rect class="hl" x="' + (x - 62) + '" y="' + (LY - 32) + '" width="124" height="64" rx="15"/><g class="own"><rect x="' + (x - 54) + '" y="' + (LY - 26) + '" width="108" height="52" rx="11" fill="' + c + '"/></g>' + mo(x, LY + 10, q, 28, 'middle', 750, '#fff'), KP(o)) + (w ? part(tx(x, LY + 60, w, 23, 'middle', 650), KP(Object.assign({}, o, { now: [] }))) : ''); };
    s += part(k.svPod('w13s', 96, 196, 'bookshop', { w: 226, ch: 96, name: 'shop' }), KP({ on: 0, now: ['4@shop'] })) + part(k.svPod('w13p', 958, 196, 'prices', { w: 226, ch: 96 }), KP({ on: 0, now: ['2@app'] })) + k.svSign(450, 112, 330, 'prices', { on: 0, now: ['3@service'] });
    s += part('<path d="M328,' + LY + ' H554 M676,' + LY + ' H840" stroke="#8DA3C4" stroke-width="3.400" stroke-dasharray="9 8"/>', KP({ on: 1, off: 4, now: [], wait: '@port' }));
    s += part('<path d="M328,' + LY + ' H554 M676,' + LY + ' H840" stroke="' + OKC + '" stroke-width="3.600"/>', KP({ on: 4, off: 6, now: [], wait: 0 })) + part('<path d="M328,' + LY + ' H554 M676,' + LY + ' H790" stroke="' + BADC + '" stroke-width="3.600"/>' + k.xmark(812, LY), KP({ on: 6, now: [], wait: '@refused' }));
    s += t.txt(615, LY - 38, 'Two ports', { on: 1, off: 3, now: [], wait: '@two' }, { a: 'middle', s: 'font-size:23px;font-weight:650' });
    var DX = 902; s += big(DX, '8000', 'targetPort', { on: 2, off: '5@gets', now: ['2@port', '2@targetport'], wait: '@port' }, '#2F8487') + big(DX, '9000', 'targetPort', { on: 5, off: 6, now: ['5@another'], wait: '@gets' }, '#7A5FB4') + big(DX, '8000', 'The app', { on: 6, now: [], wait: 0 }, '#2F8487') + big(615, '80', 'port', { on: 3, now: ['3@port'], wait: '@port' }, '#2E5FB4');
    s += k.bubbleCall(209, 390, 'http://prices', { on: 4, now: ['4@name'], wait: '@name' }) + t.txt(330, 398, 'No number', { on: 4, off: 6, now: [], wait: '@no' }, { s: 'font-size:23px;font-weight:600' });
    s += k.duo(96, 440, 688, 'A port', 'The number of one program at an address', { on: 1, off: 2, now: ['1@port'], wait: 0 });
    // the two lines of the file
    var Y = 440, ln = function (i, q, o) { return t.src(108, Y + 72 + i * 38, 496, 9 + i, q, o); }, F = function (to) { return k.SVC({ to: to })[9]; };
    s += t.ide(96, Y, 520, 146, 'prices-service.yaml', { on: 2, now: [], wait: '@targetport' }) + ln(0, k.SVC()[8], { on: 3, now: ['3@eighty'], wait: '@port' }) + ln(1, F(8000), { on: 2, off: '5@changes', now: ['2@targetport'], wait: '@targetport' }) + ln(1, F(9000), { on: 5, off: 6, now: ['5@line'], wait: '@changes' }) + ln(1, F(8080), { on: 6, now: ['6@wrong'], wait: 0 });
    s += k.duo(640, Y, 544, 'One line in the Service', 'And no caller changes', { on: 5, off: 6, now: ['5@line'], wait: '@line' }, C.OK, 0, { on: 5, off: 6, wait: '@no' });
    s += k.slice('e13', 640, Y, 300, [{ ip: '10.244.3.6' }, { ip: '10.244.3.2' }], { on: 6, now: ['6@list'], wait: '@list' }) + k.duo(956, Y, 228, 'Looks good', 'Two addresses', { on: 6, now: [], wait: '@good' }, C.GR) + k.one(640, Y + 160, 544, '', 'Connection refused: nobody listens at 8080', { on: 6, now: ['6@refused'], wait: '@refused' }, { h: 44, z: 23, c: '#8E3A26' });
    s += k.dot('d13', OKC);
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { k.svPodTo('w13s', false, 'R'); k.svPodTo('w13p', false, 'R'); k.sliceTo('e13', false, 'RR'); k.see('d13', 0); if (mv && n === 4) k.along('d13', 'M328,' + LY + ' H842', mv, L(4, '@writes', 0), 1500); }; });
    return { s: s, dy: 0, go: go };
  };

  S[14] = function () {
    var s = '', go = {}, X = [96, 466, 836], W = 348, Y = 104, H = 428, c = [['#F4F3FB', '#8F8CC4'], ['#EEF6F5', '#2E8B8B'], ['#EEF4FF', '#326CE5']];
    ['Name', 'Choose', 'Answer'].forEach(function (q, i) { s += k.zone(X[i], Y, W, H, 0, (i + 1) + '  ' + q, { on: 0, now: ['1@' + q.toLowerCase(), (i + 2) + '@' + q.toLowerCase()].concat(i ? [] : ['5@name']) }, c[i]); });
    s += part(k.svPod('w14s', 120, 156, 'bookshop', { w: 300, ch: 50, name: 'shop' }), KP({ on: 0, now: ['2@shop', '5@shop'] })) + k.one(120, 276, 300, 'dns', 'Cluster DNS', { on: 0, now: ['2@dns'] }, { h: 64, z: 24 }) + k.svSign(120, 362, 300, 'prices', { on: 0, now: [] }, { ip: [CIP, { on: 0, now: ['2@fixed'] }] });
    s += part('<path class="own" d="M270,256 v14 M270,342 v14" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round"/>', KP({ on: 2, now: [], wait: '@asks' }));
    s += k.one(490, 156, 300, 'find', 'Selector: app: prices', { on: 0, now: ['3@selector'] }, { h: 64, z: 21 }) + k.slice('e14', 490, 240, 300, [{ ip: '10.244.3.6', slot: 0 }, { ip: '10.244.1.7', slot: 0 }, { ip: '10.244.3.2', slot: 1 }, { ip: '10.244.3.9', slot: 1 }], { on: 0, now: ['3@list'] }, { slots: 2 }) + k.one(490, 412, 300, 'k-proxy', 'Rule: take one', { on: 0, now: ['3@rule'] }, { h: 78, z: 24 });
    var O = function (ip) { return { w: 300, ch: 60, ip: ip }; }; s += part(k.svPod('w14a', 860, 156, 'prices', O('10.244.3.6')) + k.svPod('w14c', 860, 156, 'prices', O('10.244.1.7')), KP({ on: 0, now: ['4@pod', '5@pods'] })) + part(k.svPod('w14b', 860, 334, 'prices', O('10.244.3.2')) + k.svPod('w14d', 860, 334, 'prices', O('10.244.3.9')), KP({ on: 0, now: ['5@pods'] }));
    // the call goes from field to field; the answer goes back below
    s += t.ar('M426,450 H466', [478, 450], { on: 3, now: [], wait: '@choose' }, NAVY, { w: 3.4 }) + t.ar('M796,450 C834,450 818,232 838,232', [850, 232], { on: 4, now: [], wait: '@gets' }, OKC, { w: 3.6 });
    s += t.ar('M1010,540 V590 H270 V556', [270, 544], { on: 4, now: [], wait: '@sends' }, OKC, { w: 3.6, a: -90 }) + part('<g class="own"><rect x="552" y="562" width="176" height="56" rx="15" fill="#E3F1EA" stroke="' + OKC + '" stroke-width="2.400"/></g>' + tx(640, 600, '22 euros', 28, 'middle', 700, '#1F5B3E'), KP({ on: 4, now: [], wait: '@price' }));
    s += k.ring(X[0], Y, W, H, 20, { on: 5, wait: '@name' }) + t.txt(300, 634, 'The name stays', { on: 5, now: [], wait: '@name' }, { s: 'font-size:23px;font-weight:650;fill:#2F7D55' }) + t.txt(984, 634, 'The Pods change', { on: 5, now: [], wait: '@change' }, { a: 'end', s: 'font-size:23px;font-weight:650' });
    s += k.dot('d14') + k.dot('d14b', OKC);
    [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { var u; k.see('d14', 0); k.see('d14b', 0); k.svPodTo('w14s', false, 'R'); if (mv && n === 5) { u = L(5, '@change', 0); k.svPodTo('w14a', mv, 'R', [[u, '.']]); k.svPodTo('w14c', mv, '.', [[u + 450, 'R']]); k.svPodTo('w14b', mv, 'R', [[u + 900, '.']]); k.svPodTo('w14d', mv, '.', [[u + 1350, 'R']]); k.sliceTo('e14', mv, 'R.R.', [[u + 200, '..R.'], [u + 700, '.RR.'], [u + 1100, '.R..'], [u + 1600, '.R.R']]); }
      else { ['a', 'b'].forEach(function (q) { k.svPodTo('w14' + q, false, n < 5 ? 'R' : '.'); }); ['c', 'd'].forEach(function (q) { k.svPodTo('w14' + q, false, n < 5 ? '.' : 'R'); }); k.sliceTo('e14', false, n < 5 ? 'R.R.' : '.R.R'); }
      if (mv && n === 2) k.along('d14', 'M270,250 V450', mv, L(2, '@asks', 0), 1400); if (mv && n === 4) k.along('d14b', 'M1010,540 V590 H270 V548', mv, L(4, '@sends', 0) + 200, 1400); }; });
    return { s: s, dy: 0, go: go };
  };
})();
