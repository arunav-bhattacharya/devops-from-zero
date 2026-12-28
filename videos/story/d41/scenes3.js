/* Steps 7 to 10: the big picture. A caller at the left, the Service with its fixed name in the middle, the Pods behind it. Then the selector, the list, the ClusterIP. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mo = k.mo, C = k.C, NAVY = k.NAVY, OKC = '#3F8F5F', BADC = '#B4553F', CIP = '10.96.192.174';
  var ask = function (y, x, s, o, z) { return part(tx(x, y, s, z || 44, 'middle', 700, '#5B6B85'), KP(o)); };

  S[7] = function () {
    var s = '', go = {}, O = { w: 236, ch: 56, ip: 1 }, H = k.svPodH(O), PX = 948, PY = [104, 268], R = 366, A = [328, R], J = [760, R], B = PY.map(function (y) { return [PX - 14, y + H / 2]; }), P0 = k.way(A, J, B[0]), P1 = k.way(A, J, B[1]);
    s += part(k.svPod('w7s', 96, 268, 'bookshop', { w: 226, ch: 104, name: 'shop' }), KP({ on: 0, now: ['3@shop', '4@shop'] }));
    s += part(k.svPod('w7a', PX, PY[0], 'prices', { w: 236, ch: 56, ip: '10.244.3.6' }) + k.svPod('w7n', PX, PY[0], 'prices', { w: 236, ch: 56, ip: '10.244.1.7' }) + k.svPod('w7b', PX, PY[1], 'prices', { w: 236, ch: 56, ip: '10.244.3.2' }), KP({ on: 0, now: ['2@group', '4@pods'] }));
    // the Service hangs above the way of the call
    s += k.svSign(396, 112, 384, 'prices', { on: 1, off: '6@never', now: ['1@service#2', '3@name'], wait: '@object' }, { z: 38, ip: [CIP, { on: 2, off: '6@never', now: ['2@address'], wait: '@address' }] }) + k.svSign(396, 112, 384, '', { on: 6, now: [], wait: '@never' }, { gone: 'No Service prices' }).replace(/height="84"/, 'height="128"');
    s += k.duo(96, 470, 536, 'On a Linux server', 'A service is a program that runs', { on: 1, off: 2, now: ['1@program'], wait: '@far' }, C.GR) + k.duo(648, 470, 536, 'In Kubernetes', 'A Service is a fixed name, and no program', { on: 1, off: 3, now: ['1@object'], wait: '@kubernetes' }, C.OK);
    s += part('<rect class="own" x="470" y="150" width="160" height="42" rx="12" fill="none" stroke="#4F8AEA" stroke-opacity=".75" stroke-width="5"/>', KP({ on: 2, off: 3, now: [], wait: '@name' }));
    s += t.ar(P0, B[0].map(function (v, i) { return v + (i ? 0 : 12); }), { on: 3, off: 6, now: [], wait: '@calls' }, '#8DA3C4', { w: 3 }) + t.ar(P1, [B[1][0] + 12, B[1][1]], { on: 3, off: 6, now: [], wait: '@calls' }, '#8DA3C4', { w: 3 }) + k.bubbleCall(520, 320, 'http://prices', { on: 3, off: 6, now: ['3@calls'], wait: '@calls' });
    s += t.txt(588, 408, 'The name stays', { on: 4, off: 6, now: [], wait: '@behind' }, { a: 'middle', s: 'font-size:24px;font-weight:650;fill:#2F7D55' });
    s += part(tx(588, 340, 'No name, no fixed address', 24, 'middle', 650, '#8E3A26') + '<g class="own"><path d="M334,366 H560 M640,366 H900" stroke="#B4553F" stroke-width="4" stroke-dasharray="10 9"/><path d="M588,354 l24,24 m0,-24 l-24,24" stroke="#B4553F" stroke-width="6" stroke-linecap="round"/></g>', KP({ on: 6, now: [], wait: '@never' }));
    // the basket has its Service
    var Y = 462; s += part('<rect class="hl" x="89" y="' + (Y - 7) + '" width="1102" height="188" rx="25"/><rect class="sheet" x="96" y="' + Y + '" width="1088" height="174" rx="18"/>', KP({ on: 5, now: [], wait: '@basket' }));
    s += part(k.svPod('w7t', 120, Y + 38, 'bookshop', { w: 190, ch: 50, name: 'shop' }), KP({ on: 5, now: ['5@shop'], wait: '@basket' })) + k.svSign(460, Y + 14, 330, 'basket', { on: 5, now: ['5@service'], wait: '@basket' }) + part(k.svPod('w7k', 970, Y + 38, 'basket', { w: 190, ch: 50 }), KP({ on: 5, now: [], wait: '@basket' }));
    s += t.ar('M316,' + (Y + 122) + ' H948', [960, Y + 122], { on: 5, now: [], wait: '@finds' }, OKC, { w: 3.4 });
    s += k.dot('d7');
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { k.see('d7', 0); ['s', 'b', 't', 'k'].forEach(function (q) { k.svPodTo('w7' + q, false, 'R'); });
      if (mv && n === 4) { var u = L(4, '@come', 0); k.svPodTo('w7a', mv, 'R', [[u + 300, '.']]); k.svPodTo('w7n', mv, '.', [[u + 900, 'R']]); } else { var now = n < 4 || n === 6; k.svPodTo('w7a', false, now ? 'R' : '.'); k.svPodTo('w7n', false, now ? '.' : 'R'); }      // step 7.6 goes back to today: no Service, and the addresses of this morning
      if (mv && n === 3) k.along('d7', P1, mv, L(3, '@calls', 0) + 500, 1300); }; });
    return { s: s, dy: 0, go: go };
  };

  S[8] = function () {
    var s = '', go = {}, W = 236, O = { w: W, ch: 50, label: 1 }, H = k.svPodH(O), X = [650, 924], Y = [134, 316, 500], pod = function (id, x, y, app) { return k.svPod(id, x, y, app, { w: W, ch: 50, label: 'app: ' + app }); }, G = [626, 110, 558];
    s += part('<g id="f8a"><rect class="own" x="' + G[0] + '" y="' + G[1] + '" width="' + G[2] + '" height="' + (H + 48) + '" rx="22" fill="#E3F1F0" stroke="#2E8B8B" stroke-width="2.600" stroke-dasharray="10 8"/></g><g id="f8b"><rect class="own" x="' + G[0] + '" y="' + G[1] + '" width="' + G[2] + '" height="' + (2 * H + 90) + '" rx="22" fill="#E3F1F0" stroke="#2E8B8B" stroke-width="2.600" stroke-dasharray="10 8"/></g>', KP({ on: 0, now: [] }));
    s += k.svSign(96, 112, 420, 'prices', { on: 0, now: ['1@service'] }, { z: 38, ip: [CIP, { on: 0 }], sel: ['app: prices', { on: 2, now: ['2@selector'], wait: '@question' }] });
    s += k.duo(96, 312, 420, 'Not this: a list of names', 'Names of Pods change', { on: 1, off: 2, now: ['1@list'], wait: '@not' }, C.GR) + k.duo(96, 312, 420, 'The selector: a question', 'Which Pods have this label?', { on: 2, now: ['2@question'], wait: '@question' }, NAVY, 0, { on: 2, wait: '@which' });
    s += part(pod('w8a', X[0], Y[0], 'prices') + pod('w8b', X[1], Y[0], 'prices'), KP({ on: 0, now: ['3@both'] })) + part(pod('w8k', X[1], Y[2], 'basket'), KP({ on: 0, now: ['4@basket'] })) + part(pod('w8n', X[0], Y[1], 'prices'), KP({ on: 5, now: ['5@new'], wait: 0 }));
    s += t.ar('M522,232 H612', [624, 232], { on: 3, now: [], wait: '@both' }, '#2E8B8B', { w: 3.4 });
    s += t.ide(96, 430, 420, 200, 'Template of the Deployment', { on: 3, now: ['3@template'], wait: '@template' }) + ['template:', '  metadata:', '    labels:', '      app: prices'].map(function (q, i) { var D = k.tokd, m = q.match(/^( *)(\w+):(.*)$/); return t.src(108, 494 + i * 33, 396, 10 + i, m[1] + D.k(m[2]) + ':' + D.s(m[3]), { on: 3, now: i > 2 ? ['3@label', '5@label'] : [], wait: '@template' }); }).join('');
    s += t.txt(X[1] - 16, Y[2] + 66, 'A different label:', { on: 4, now: [], wait: '@different' }, { a: 'end', s: 'font-size:23px;font-weight:650' }) + t.txt(X[1] - 16, Y[2] + 98, 'not in the group', { on: 4, now: [], wait: '@belong' }, { a: 'end', s: 'font-size:23px;font-weight:500' });
    [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { ['a', 'b', 'k'].forEach(function (q) { k.svPodTo('w8' + q, false, 'R'); }); k.see('f8a', n === 3 || n === 4); k.see('f8b', n === 5);
      if (mv && n === 3) k.fade('f8a', mv, L(3, '@both', 0), 1, 300); if (mv && n === 5) { var u = L(5, '@new', 0); k.svPodTo('w8n', mv, '.', [[u, 'R']]); k.fade('f8b', mv, L(5, '@belongs', 0), 1, 300); k.see('f8a', 1); k.fade('f8a', mv, L(5, '@belongs', 0), 0, 300); } else k.svPodTo('w8n', false, n < 5 ? '.' : 'R'); }; });
    return { s: s, dy: 0, go: go };
  };

  S[9] = function () {
    var s = '', go = {}, O = { w: 236, ch: 50, ip: 1, label: 1 }, H = k.svPodH(O), PX = 948, PY = [112, 322], SX = 430, SW = 404, SY = 226, R = 584, A = [328, R], J = [800, R], pod = function (id, y, ip) { return k.svPod(id, PX, y, 'prices', { w: 236, ch: 50, ip: ip, label: 'app: prices' }); };
    s += part(pod('w9a', PY[0], '10.244.3.6') + pod('w9n', PY[0], '10.244.1.7') + pod('w9b', PY[1], '10.244.3.2'), KP({ on: 0, now: ['3@pods'] }));
    s += k.svSign(SX, 112, SW, 'prices', { on: 0, now: ['1@again'] });
    s += part('<rect class="hl" x="90" y="106" width="284" height="254" rx="22"/><rect class="sheet" x="96" y="112" width="272" height="242" rx="16"/><g id="c9">' + k.known('controller', 232, 190, 96) + '</g>' + tx(232, 276, 'Controller', 24, 'middle', 700) + tx(232, 312, 'Which Pods have', 21, 'middle', 500) + tx(232, 339, 'app: prices?', 21, 'middle', 650), KP({ on: 1, now: ['1@controller'], wait: '@asks' }));
    s += t.ar('M374,302 H406', [418, 302], { on: 2, now: [], wait: '@writes' }, NAVY, { w: 3 });
    s += k.slice('e9', SX, SY, SW, [{ ip: '10.244.3.6', slot: 0 }, { ip: '10.244.1.7', slot: 0 }, { ip: '10.244.3.2', slot: 1 }], { on: 2, now: ['2@endpointslice', '3@list'], wait: '@endpointslice' }, { slots: 2, rows: { on: 3, wait: '@list' } });
    s += part('<g class="own"><path d="M842,302 C892,302 886,226 934,226 M842,346 C892,346 886,436 934,436" fill="none" stroke="#8DA3C4" stroke-width="2.600" stroke-dasharray="7 6"/></g>', KP({ on: 3, now: [], wait: '@two' }));
    // a call goes to those that are ready
    var P = 'M328,' + R + ' H870 C912,' + R + ' 896,250 934,250';
    s += part(k.svPod('w9s', 96, 524, 'bookshop', { w: 226, ch: 70, name: 'shop' }), KP({ on: 4, off: 5, now: ['4@calls'], wait: '@calls' })) + t.ar(P, [946, 250], { on: 4, off: 5, now: [], wait: '@calls' }, OKC, { w: 3.4 }) + t.txt(560, 566, 'Only to a Pod that is ready', { on: 4, off: 5, now: [], wait: '@ready#2' }, { a: 'middle', s: 'font-size:24px;font-weight:650' });
    s += k.duo(SX, 420, SW, 'Ready, or not ready', 'The answer of the Pod', { on: 4, off: 5, now: ['4@mark'], wait: '@mark' }, C.GR) + k.duo(SX, 420, SW, 'The list follows the Pods', 'One goes out, one comes in', { on: 5, off: 6, now: ['5@goes'], wait: '@goes' }, C.GR) + k.duoI('find', SX, 420, SW, 'Read this list first', 'When a Service is silent', { on: 6, now: ['6@read'], wait: '@read' }, {}, { on: 6, wait: '@service' });
    s += k.dot('d9', OKC) + k.ring(SX, SY, SW, k.sliceH(2), 13, { on: 6, wait: '@read' });
    var spin = function (mv, ms) { if (!mv) { k.fly('c9', false, [[0, [0, 0], 1]]); return; } var K = [[0, [0, 0], 1]], i; for (i = 0; i < 4; i++) K.push([ms + i * 420, [0, i % 2 ? 0 : -6], 1]); K.push([ms + 4 * 420, [0, 0], 1]); k.fly('c9', mv, K); };
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { var u, v; k.see('d9', 0); k.svPodTo('w9s', false, 'R'); spin(mv && n === 1, L(1, '@controller', 0) || 0);
      var st = n < 3 ? '...' : n < 5 ? 'R.R' : '.RR';
      if (mv && n === 3) { k.sliceTo('e9', mv, '...', [[L(3, '@list', 0), 'R..'], [L(3, '@list', 0) + 350, 'R.R']]); }
      else if (mv && n === 4) { u = L(4, '@not', 0); v = L(4, '@those', 0) + 1500; k.sliceTo('e9', mv, 'R.R', [[u, 'R.N'], [v, 'R.R']]); }
      else if (mv && n === 5) { u = L(5, '@goes', 0); v = L(5, '@comes', 0); k.sliceTo('e9', mv, 'R.R', [[u + 350, '..R'], [Math.max(v + 500, L(5, '@comes#2', 0)), '.RR']]); }
      else k.sliceTo('e9', false, st);
      if (mv && n === 4) { k.svPodTo('w9b', mv, 'R', [[L(4, '@not', 0), 'N'], [L(4, '@those', 0) + 1500, 'R']]); k.along('d9', P, mv, L(4, '@calls', 0) + 500, 1300); } else k.svPodTo('w9b', false, 'R');
      if (mv && n === 5) { k.svPodTo('w9a', mv, 'R', [[L(5, '@goes', 0), '.']]); k.svPodTo('w9n', mv, '.', [[L(5, '@comes', 0), 'R']]); } else { k.svPodTo('w9a', false, n < 5 ? 'R' : '.'); k.svPodTo('w9n', false, n < 5 ? '.' : 'R'); } }; });
    return { s: s, dy: 0, go: go };
  };

  S[10] = function () {
    var s = '', go = {}, CX = 316, CW = 868, PX = 932, PW = 228, PY = [160, 322], pod = function (id, y, ip) { return k.svPod(id, PX, y, 'prices', { w: PW, ch: 50, ip: ip }); };
    s += k.zone(CX, 104, CW, 538, 'cluster', 'Cluster', { on: 0, now: ['4@cluster'] });
    s += k.svSign(344, 160, 430, 'prices', { on: 0, now: ['1@service'] }) + part('<rect class="hl" x="338" y="254" width="442" height="102" rx="20"/><g class="own"><rect x="344" y="260" width="430" height="90" rx="14" fill="#2E8B8B"/></g>' + tx(366, 292, 'ClusterIP', 22, 'start', 600, '#fff') + mo(559, 332, CIP, 36, 'middle', 750, '#fff'), KP({ on: 1, now: ['1@clusterip', '2@same'], wait: '@clusterip' }));
    s += part(pod('w10a', PY[0], '10.244.3.6') + pod('w10b', PY[1], '10.244.3.2') + pod('w10c', PY[0], '10.244.1.7') + pod('w10d', PY[1], '10.244.3.9'), KP({ on: 0, now: ['3@pod'] }));
    s += t.txt(559, 388, 'Stays while the Service exists', { on: 2, off: 3, now: [], wait: '@long' }, { a: 'middle', s: 'font-size:24px;font-weight:650;fill:#2F7D55' });
    s += k.server(344, 490, 270, 130, 'web-1', { on: 3, now: ['3@server'], wait: '@server' }) + k.server(634, 490, 270, 130, 'web-2', { on: 3, now: ['3@server'], wait: '@server' }) + [344, 634].map(function (x) { return t.txt(x + 135, 582, 'Another address', { on: 3, now: [], wait: '@address' }, { a: 'middle', s: 'font-size:22px;font-weight:600' }); }).join('');
    s += t.txt(559, 388, 'Nobody has it, nobody listens there', { on: 3, off: 4, now: [], wait: '@program' }, { a: 'middle', s: 'font-size:23px;font-weight:650' });
    // from inside and from outside
    s += part(k.svPod('w10s', 344, 384, 'bookshop', { w: 190, ch: 44, name: 'shop' }), KP({ on: 4, now: ['4@only'], wait: '@only' })) + t.ar('M540,430 H606 V376', [606, 364], { on: 4, off: 5, now: [], wait: '@only' }, OKC, { w: 3.6, a: -90 }) + t.ok(640, 408, { on: 4, off: 5, now: [], wait: '@only' });
    s += t.laptop(118, 240, 150, { on: 4, now: ['4@laptop'], wait: '@laptop' }, '<g class="own"><rect x="124" y="246" width="138" height="78" rx="5" fill="#15171A"/><path d="M136,266 l9,7 l-9,7 M152,282 h18" fill="none" stroke="#3FD36B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>') + t.txt(193, 392, 'Your laptop', { on: 4, now: [], wait: '@laptop' }, { a: 'middle', s: 'font-size:23px;font-weight:650' }) + t.ar('M193,226 V188 H286', [298, 188], { on: 4, now: [], wait: '@cannot' }, BADC, { w: 3.6 }) + t.no(193, 164, { on: 4, now: [], wait: '@cannot' });
    s += part('<path class="own" d="M782,305 H842 C890,305 880,230 920,230 M842,305 C890,305 880,392 920,392" fill="none" stroke="#5B6B85" stroke-width="3.400" stroke-dasharray="10 9"/>', KP({ on: 5, now: [], wait: '@how' })) + ask(290, 846, '?', { on: 5, now: [], wait: '@how' }, 56);
    [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { var u, v; k.svPodTo('w10s', false, 'R'); if (mv && n === 2) { u = L(2, '@same', 0); v = L(2, '@service', 0); k.svPodTo('w10a', mv, 'R', [[u, '.']]); k.svPodTo('w10c', mv, '.', [[u + 500, 'R']]); k.svPodTo('w10b', mv, 'R', [[v, '.']]); k.svPodTo('w10d', mv, '.', [[v + 500, 'R']]); } else { ['a', 'b'].forEach(function (q) { k.svPodTo('w10' + q, false, n < 2 ? 'R' : '.'); }); ['c', 'd'].forEach(function (q) { k.svPodTo('w10' + q, false, n < 2 ? '.' : 'R'); }); } }; });
    return { s: s, dy: 0, go: go };
  };
})();
