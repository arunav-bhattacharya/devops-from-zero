/* Steps 6 to 11: the assistant who makes the calls (one time), the proxy, and the inside of Envoy: listener, route, cluster. */
(function () {
  var k = KIT, S = k.S, M = k.mesh, t = k.work, part = k.part, text = k.text, label = k.label, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, each = k.each, at = k.offAt;
  var WK = { who: 'Emma' }, AS = { who: 'cu9' }, P1 = { who: 'cu19' }, P2 = { who: 'cu22' };
  // the two rooms with their people. o1, o2: the options of the worker and the assistant; f1, f2: the options of the two people of the company; off: who has the telephone in the hand
  var W0 = [-46, 6], A0 = [52, 6], C1 = [-50, 2], C2 = [50, 2], tel = function (side, p) { return at(side, p[0] + 23, p[1] + 1, 34); };
  var office = function (o) {
    var s = k.room('L', { on: 0 }) + k.room('R', o.hall), nm = function (side, p, y, w, q, x) { var z = at(side, p[0], p[1]); return part(label(z[0] + (x || 0), y, w), KP(q)); };
    s += k.sits('L', W0[0], W0[1], WK, o.w, { desk: 'D58Desk' });
    o.a.forEach(function (q) { s += k.sits('L', A0[0], A0[1], AS, q[0], { off: q[1] }); });
    s += k.sits('R', C1[0], C1[1], P1, o.c1, {}); o.c2.forEach(function (q) { s += k.sits('R', C2[0], C2[1], P2, q[0], { off: q[1] }); });
    s += nm('L', W0, 566, 'Worker', o.nw, -26) + nm('L', A0, 604, 'Assistant', o.na, -20) + nm('R', C1, 566, 'First person', o.n1, -10) + (o.n2 ? nm('R', C2, 616, 'Second person', o.n2, -10) : '');
    return s + part(label(1078, 184, 'Transport company'), KP(o.nh));
  };
  // the telephone line between the assistant and one person: out of the two rooms, along the floor of the page
  var TA = tel('L', A0), way = function (p) { var q = tel('R', p); return 'M' + TA + ' C' + (TA[0] + 70) + ',' + (TA[1] - 130) + ' ' + (q[0] - 110) + ',' + (q[1] - 150) + ' ' + q; }, W1 = way(C1), W2 = way(C2);
  var wire = function (d, o, c, dash) { return part('<g class="own"><path d="' + d + '" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="3.600" stroke-linecap="round"' + (dash ? ' stroke-dasharray="3 10"' : '') + '/></g>', KP(Object.assign({ now: [] }, o))); };
  var rings = function (o) { var q = tel('R', C1); return part('<g class="own"><path d="M' + (q[0] - 20) + ',' + (q[1] - 22) + ' a24,24 0 0 1 34,-6 M' + (q[0] - 27) + ',' + (q[1] - 32) + ' a36,36 0 0 1 48,-8" fill="none" stroke="#B4553F" stroke-width="3.600" stroke-linecap="round"/></g>', KP(Object.assign({ now: [] }, o))); };

  S[6] = function () {
    var z = at('L', W0[0], W0[1]), s = office({ hall: { on: 1, wait: '@transport' }, w: { on: 0, now: ['1@worker', '2@worker', '3@worker'] }, a: [[{ on: 2, off: 4, now: ['2@assistant'], wait: '@assistant' }, 0], [{ on: 4, now: ['4@assistant'], wait: 0 }, 1]], c1: { on: 1, now: ['4@first'], wait: '@transport' }, c2: [[{ on: 1, now: [], wait: '@transport' }, 0]],
      nw: { on: 1, now: ['1@worker'], wait: '@worker' }, na: { on: 2, now: ['2@assistant'], wait: '@assistant' }, n1: { on: 4, now: ['4@first'], wait: '@first' }, nh: { on: 1, now: ['1@company'], wait: '@transport' } });
    s += part(k.bubble(z[0] + 80, 132, 'Which day can we deliver?', z[0] + 4), KP({ on: 3, off: 4, now: ['3@ask'], wait: '@says' }));
    s += wire(W1, { on: 4, wait: '@calls' }, '#5F82B4', 1) + rings({ on: 4, wait: '@rings' }) + part(label(840, 178, 'Nobody answers', [888, 262]), KP({ on: 4, now: ['4@nobody'], wait: '@nobody' }));
    s += M.clock('k6', 640, 140, 36, { on: 4, now: ['4@rings'], wait: '@calls' }, { c: '#B4553F' }) + t.txt(690, 148, '40 seconds', { on: 4, wait: '@nobody' }, { s: 'font-weight:650;fill:#8E4636' }) + M.call('q6', { z: 1.05 });
    return { s: s, dy: 0, go: each(4, function (n, mv) { if (n === 4) { var u = L(4, '@calls', 0); M.clockTo('k6', mv, [[u, 0], [Math.max(u + 1500, L(4, '@nobody', 0) + 500), .667]]); M.callTo('q6', mv, [{ at: u + 100, to: W1, ms: 900, s: 'go' }, { at: u + 1100, off: 1 }]); } else { M.clockTo('k6', false, [[0, 0]]); M.callOff('q6'); } }) };
  };

  S[7] = function () {
    var za = at('L', A0[0], A0[1]), mk = function (i, w) { return part(k.cross(1010 + i * 40, 128), KP({ on: 3, now: [], wait: L(3, w, 0) })); };
    var s = office({ hall: { on: 0 }, w: { on: 0, now: ['2@worker'] }, a: [[{ on: 0, off: '1@calls', now: ['1@assistant'] }, 0], [{ on: 1, off: 3, now: ['1@calls'], wait: '@calls' }, 1], [{ on: 3, now: ['3@assistant', '4@assistant', '5@assistant'], wait: 0 }, 0]], c1: { on: 0, now: [] }, c2: [[{ on: 0, off: '1@different' }, 0], [{ on: 1, off: 3, now: ['1@different', '2@person'], wait: '@different' }, 1], [{ on: 3, now: ['4@others'], wait: 0 }, 0]],
      nw: { on: 0, now: ['2@worker'] }, na: { on: 0, now: ['1@assistant'] }, n1: { on: 0, now: [] }, n2: { on: 1, now: ['1@different'], wait: '@different' }, nh: { on: 0, off: 3, now: ['1@team'] } });
    s += wire(W1, { on: 0, off: '1@hangs' }, '#5F82B4', 1) + rings({ on: 0, off: '1@hangs' }) + wire(W2, { on: 1, off: 3, wait: '@calls' }, '#3F8F5F') + wire(W2, { on: 4, wait: '@go' }, '#3F8F5F');
    s += M.clock('k7', 640, 140, 36, { on: 0, off: 3, now: ['1@minute'] }, { c: '#B4553F' }) + t.txt(690, 148, 'One minute', { on: 1, off: 3, wait: '@minute' }, { s: 'font-weight:650' });
    var zw = at('L', W0[0], W0[1]); s += part(k.bubble(zw[0] + 60, 132, 'Thursday', zw[0] + 4), KP({ on: 2, off: 3, now: ['2@day'], wait: '@gets' }));

    // the list on the desk of the assistant
    s += part(M.hl(740, 100, 444, 108, 14) + '<rect class="sheet" x="740" y="100" width="444" height="108" rx="13"/><path class="rule" d="M764,154 H1160"/>', KP({ on: 3, now: [], wait: '@failed' })) + t.txt(766, 137, 'First person', { on: 3, wait: '@failed' }, B) + t.txt(766, 190, 'Second person', { on: 3, wait: '@failed' }, B) + mk(0, '@three') + mk(1, '@failed') + mk(2, '@first') + part(k.tick(1010, 181), KP({ on: 4, now: [], wait: '@others' }));

    s += part('<g class="own"><path d="M760,129 H914" stroke="#5F6F8C" stroke-width="3.400" stroke-linecap="round"/></g>', KP({ on: 3, off: '4@tries', now: [], wait: '@stops' })) + M.closed(440, 150, .9, { on: 3, off: '4@tries', now: ['3@stops'], wait: '@stops' }, 'No calls for some time') + part(label(590, 150, 'One more try, later'), KP({ on: 4, off: 5, now: ['4@tries'], wait: '@tries' }));
    s += part(M.hl(376, 104, 344, 120, 14) + '<rect class="sheet" x="376" y="104" width="344" height="120" rx="13"/>' + text(398, 142, 'What the helper sees', B), KP({ on: 5, now: ['5@helper'], wait: '@helper' })) + ['address', 'status', 'time'].map(function (q, i) { return part('<g class="own"><rect x="' + [396, 510, 610][i] + '" y="162" width="' + [104, 90, 90][i] + '" height="42" rx="10" fill="#E4EDFD" stroke="#8DA3C4" stroke-width="1.400"/></g>' + text([448, 555, 655][i], 190, q, { a: 'middle', s: 'font-size:21px;font-weight:600' }), KP({ on: 5, now: [], wait: '@' + q })); }).join('');
    s += M.call('q7', { z: 1.05 });
    var back = function (d) { var a = M.pts(d, 24).reverse(); return 'M' + a.map(function (p) { return p.join(','); }).join(' L'); };
    return { s: s, dy: 0, go: each(5, function (n, mv) { var u, v; if (n === 1) { M.clockTo('k7', mv, [[0, .667], [L(1, '@minute', 0) + 200, 1]]); u = L(1, '@calls', 0); M.callTo('q7', mv, [{ at: u, to: W2, ms: 900, s: 'go' }, { at: u + 1000, off: 1 }]); } else { M.clockTo('k7', false, [[0, n ? 1 : .667]]);
      if (n === 2) { u = L(2, '@answers', 0); v = L(2, '@worker', 0); M.callTo('q7', mv, [{ at: u - 200, to: back(W2), ms: 800, s: 'ok' }, { at: Math.max(u + 650, v), to: 'M' + TA + ' L' + at('L', W0[0] + 24, W0[1], 46), ms: 500, s: 'ok' }, { at: Math.max(u + 1300, v + 700), off: 1 }]); }
      else if (n === 4) { u = L(4, '@go', 0); M.callTo('q7', mv, [{ at: u, to: W2, ms: 800, s: 'go' }, { at: u + 850, to: back(W2), ms: 700, s: 'ok' }, { at: u + 1600, off: 1 }]); } else M.callOff('q7'); } }) };
  };

  // step 8: shop, proxy, two copies
  S[8] = function () {
    var s = '', LN = function (d, o) { return part('<g class="own"><path d="' + d + '" fill="none" stroke="#9DB0D0" stroke-width="3.600" stroke-linecap="round"/></g>', KP(o)); }, y0 = 262, A = 'M352,262 H516', T1 = 'M766,262 L910,188', T2 = 'M766,262 L910,336', q;
    s += M.app(96, 204, 252, 116, 'Shop', { on: 0, now: ['1@app', '2@caller', '4@shop'] }, { sign: 'wheelhouse', fs: 27 }) + M.app(914, 134, 270, 104, 'Copy A', { on: 0, now: ['2@service'] }, { sign: 'python', c: M.C.delivery }) + M.app(914, 288, 270, 104, 'Copy B', { on: 0, now: ['2@service'] }, { sign: 'python', c: M.C.delivery });
    s += LN('M352,262 L910,188 M352,262 L910,336', { on: 0, off: '2@between' }) + LN(A + ' ' + T1 + ' ' + T2, { on: 2, wait: '@between' });
    s += M.proxy(520, 192, 242, 140, { on: 2, off: '5@envoy', now: ['2@program', '3@it'], wait: '@between' }, { t: 'Proxy', sign: 'k-proxy', fs: 28 }) + M.proxy(520, 192, 242, 140, { on: 5, now: ['5@envoy', '6@envoy'], wait: '@envoy+120' }, { t: 'Envoy', fs: 27, sub: 'a proxy' });
    s += t.txt(222, 358, 'Caller', { on: 2, wait: '@caller' }, { a: 'middle', c: 'k' }) + t.txt(1049, 428, 'Service', { on: 2, wait: '@service' }, { a: 'middle', c: 'k' });
    // the assistant of the office
    s += t.who('cu9', 160, 520, 1.15, { on: 0, off: 3, now: ['1@assistant'] }, {}, 'Assistant') + t.ar('M244,510 H420', [432, 510], { on: 1, off: 3, now: [], wait: '@proxy' }, NAVY) + k.duoI('k-proxy', 446, 463, 420, 'Proxy', 'Makes the calls for an app', { on: 1, off: 3, now: ['1@proxy'], wait: '@proxy' });
    // three things that it does
    [['Takes the request', '@takes'], ['Makes the real call', '@real'], ['Brings the answer back', '@brings']].forEach(function (q, i) { s += k.num(420, 452 + i * 52, i + 1, { on: 3, off: 5, wait: q[1] }) + t.txt(450, 460 + i * 52, q[0], { on: 3, off: 5, wait: q[1] }, B); });
    s += M.clock('k8', 820, 520, 42, { on: 4, off: 5, now: ['4@limit'], wait: '@time' }) + t.txt(884, 512, 'The time limit', { on: 4, off: 5, wait: '@limit' }, B) + t.txt(884, 546, 'lives in the proxy', { on: 4, off: 5, wait: '@proxy' }, { c: 'k' }) + part(k.tick(118, 420) + text(142, 428, 'Stays as it is', { s: 'font-weight:650;fill:#2F7D55' }), KP({ on: 4, now: [], wait: '@stays' }));
    [['cost', 'Free', '@free'], ['network', 'In many service meshes', '@meshes']].forEach(function (q, i) { var x = [420, 420][i], y = 390 + i * 60; s += part(k.known(q[0], 552, y + 26, 40) + text(584, y + 34, q[1], B), KP({ on: 5, off: 6, now: [], wait: q[2] })); });
    s += part('<g class="own"><path d="M641,336 V398" stroke="' + M.C.proxy + '" stroke-width="3.400"/></g>', KP({ on: 6, wait: '@file' })) + k.lines(361, 402, 560, 'envoy.yaml', k.ENVOY, [[3], [18], [21], [36], [49]], { on: 6, wait: '@file' });
    s += k.scan('p8', 373, 479, 536, 32, { on: 0 }) + M.call('q8');
    return { s: s, dy: 0, go: each(6, function (n, mv) { M.clockTo('k8', mv && n === 4, n === 4 ? [[L(4, '@time', 0) + 200, 0], [L(4, '@time', 0) + 1300, 1]] : [[0, 1]]); var u, v, w;
      if (n === 6) { u = L(6, '@top', 0); k.fly('p8', mv, [[0, [0, 0], 0], [L(6, '@read', 0), [0, 0], 0], [L(6, '@read', 0) + 200, [0, 0], 1], [u, [0, 0], 1], [u + 1300, [0, 136], 1]]); } else k.see('p8', 0);
      if (n === 3) { u = L(3, '@takes', 0); v = L(3, '@real', 0); w = L(3, '@answer', 0); M.callTo('q8', mv, [{ at: u - 200, to: A, ms: 600, s: 'go' }, { at: Math.max(u + 450, v - 100), to: 'M516,262 H766 L910,188', ms: 700, s: 'go' }, { at: Math.max(u + 1200, w - 200), to: 'M910,188 L766,262 H352', ms: 1100, s: 'ok' }, { at: Math.max(u + 2500, w + 1100), off: 1 }]); } else M.callOff('q8'); }) };
  };

  // steps 9 to 11: the inside of Envoy, with the lines of its file
  var fileNote = 'in short';
  S[9] = function () {
    var s = k.inside({ frame: { on: 0, now: ['5@envoy'] }, door: { on: 2, off: '5@without', now: ['2@door', '3@port'], wait: '@door' }, filter: { on: 4, now: ['4@filter'], wait: '@filter' } });
    s += k.lines(96, 420, 830, 'envoy.yaml', k.ENVOY, [[3, ['1@listener', '3@listener']], [4, ['2@door']], [6, ['2@address', '3@port']]], { on: 0 });
    s += t.txt(950, 476, 'Listener', { on: 1, wait: '@listener' }, B) + t.txt(950, 512, 'The door of Envoy:', { on: 2, wait: '@door' }, { c: 'k', s: 'font-size:22px' }) + t.txt(950, 544, 'an address and a port', { on: 2, wait: '@address' }, { c: 'k', s: 'font-size:22px' });
    s += part('<g class="own"><rect x="214" y="190" width="32" height="132" rx="4" fill="#F6E4DE" stroke="#B4553F" stroke-width="3"/><path d="M214,218 l32,-20 M214,250 l32,-20 M214,282 l32,-20 M214,314 l32,-20" stroke="#C98F80" stroke-width="2.400"/></g>', KP({ on: 5, now: [], wait: '@without' })) + part(label(330, 414 - 62, 'No door, no request'), KP({ on: 5, now: ['5@no'], wait: '@no' }));
    s += part(text(152, 218, 'GET /day', { a: 'middle', s: 'font-size:22px;font-weight:650' }), KP({ on: 2, now: [], wait: '@requests' })) + part('<rect class="sheet" x="478" y="172" width="224" height="166" rx="13"/>', KP({ on: 4, now: [], wait: '@reads' })) + [['Method', 'GET', '@method'], ['Address', '/day', '@address']].map(function (q, i) { return part('<g class="own"><rect x="' + (490) + '" y="' + (263 - i * 66) + '" width="200" height="54" rx="11" fill="#fff" stroke="#8DA3C4" stroke-width="1.600"/></g>' + text(502, 297 - i * 66, q[0], { c: 'k', s: 'font-size:21px' }) + '<text class="mono" x="678" y="' + (297 - i * 66) + '" text-anchor="end" style="font-size:21px;font-weight:700">' + q[1] + '</text>', KP({ on: 4, now: [], wait: q[2] })); }).join('');
    s += M.call('q9');
    return { s: s, dy: 0, go: each(5, function (n, mv) { var u; if (n === 2) { u = L(2, '@requests', 0); M.callTo('q9', mv, [{ at: u - 200, to: 'M116,256 H276', ms: 900, s: 'go' }]); } else if (n === 3) M.callTo('q9', false, [{ at: 0, p: [276, 256], s: 'go' }, { at: 200, to: 'M276,256 h.1', ms: 10 }]); else if (n === 4) { u = L(4, '@reads', 0); M.callTo('q9', mv, [{ at: 0, p: [276, 256], s: 'go' }, { at: Math.max(200, u - 300), to: 'M276,256 H460', ms: 700 }, { at: u + 600, off: 1 }]); } else if (n === 5) { u = L(5, '@no', 0); M.callTo('q9', mv, [{ at: u - 500, to: 'M116,256 H190', ms: 700, s: 'go' }, { at: u + 400, s: 'bad' }]); } else M.callOff('q9'); }) };
  };

  S[10] = function () {
    var gr = function (i) { return { on: 5, now: [], wait: ['@payments', '@stock'][i] }; }, o = { on: 1, now: ['1@route', '2@rule'], wait: '@route' };
    var s = k.inside({ door: { on: 0, now: [] }, filter: { on: 0, now: [] }, route: Object.assign({}, o, { now: [] }), signs: [['/', 'delivery', { on: 1, now: ['1@route', '2@rule', '3@rule', '4@group'], wait: '@route' }], ['/pay', 'payments', gr(0)], ['/stock', 'stock', gr(1)]] });
    s += k.lines(96, 420, 560, 'envoy.yaml', k.ENVOY, [[18, ['2@address', '3@slash']], [19, ['1@route', '2@route']], [20, ['2@group', '4@delivery']]], { on: 1, wait: '@route' });
    s += part(M.hl(686, 420, 498, 168, 14) + '<rect class="sheet" x="686" y="420" width="498" height="168" rx="13"/>' + text(710, 460, 'Route = a rule', B), KP({ on: 2, now: [], wait: '@rule' })) + t.txt(710, 504, 'When the address begins with /', { on: 2, now: [], wait: '@address' }, { c: 'k' }) + t.txt(710, 544, 'then the group is: delivery', { on: 2, wait: '@group' }, { c: 'k' });
    s += part(text(1160, 460, '/day fits', { a: 'end', s: 'font-weight:650;fill:#2F7D55' }), KP({ on: 3, now: [], wait: '@fits' })) + t.tag('Example', 392, 350, { on: 5, now: [], wait: '@example' });
    s += t.txt(871, 266, 'The group', { on: 2, wait: '@group' }, { a: 'middle', c: 'k' });
    s += part('<g class="own"><rect x="' + 116 + '" y="190" width="76" height="38" rx="9" fill="#fff" stroke="#8DA3C4" stroke-width="1.600"/></g><text class="mono" x="154" y="216" text-anchor="middle" style="font-size:22px;font-weight:700">/day</text>', KP({ on: 0, now: ['2@address', '3@address'] })) + M.call('q10');
    return { s: s, dy: 0, go: each(5, function (n, mv) { var u; if (n === 1) { u = L(1, '@in', 0); M.callTo('q10', mv, [{ at: 0, p: [116, 256], s: 'go' }, { at: Math.max(200, u - 300), to: 'M116,256 H282', ms: 700 }, { at: Math.max(1100, L(1, '@route', 0)), to: 'M282,256 V324 H458 V256', ms: 900 }]); } else if (n === 2 || n === 3) M.callTo('q10', false, [{ at: 0, p: [458, 256], s: 'go' }, { at: 200, to: 'M458,256 h.1', ms: 10 }]); else if (n === 4) { u = L(4, '@go', 0); M.callTo('q10', mv, [{ at: 0, p: [458, 256], s: 'go' }, { at: Math.max(200, u - 100), to: 'M458,256 V330 H738 V256 H871', ms: 1300 }, { at: u + 1500, off: 1 }]); } else M.callOff('q10'); }) };
  };

  S[11] = function () {
    var z = { on: 0, now: [] }, s = k.inside({ door: { on: 0, now: ['5@listener'] }, filter: z, route: z, signs: [['/', 'delivery', { on: 0, now: ['5@route'] }]], cluster: { on: 1, now: ['1@cluster', '2@cluster', '5@cluster'], wait: '@cluster' }, ea: { on: 1, now: ['2@copy'], wait: '@list' }, eb: { on: 1, now: ['2@copy#2'], wait: '@list+240' }, copies: { on: 1, wait: '@copies' }, nowA: ['5@copy'], nowB: ['5@copy'] });
    s += k.lines(96, 420, 520, 'envoy.yaml', k.ENVOY, [[36, ['1@cluster']], [37, ['2@delivery']], [44, ['2@copy']], [45, ['2@copy#2']]], { on: 0 }, 'in short');
    s += part(M.hl(646, 420, 538, 196, 14) + '<rect class="sheet" x="646" y="420" width="538" height="196" rx="13"/>' + text(670, 458, 'Two things, one word', B), KP({ on: 4, now: [], wait: '@careful' }));
    s += part(k.known('envoy', 694, 502, 40) + text(726, 510, 'Envoy: a list of copies', {}), KP({ on: 4, now: [], wait: '@word' })) + part(k.known('cluster', 694, 562, 40) + text(726, 570, 'Kubernetes: a group of servers', { c: 'k' }), KP({ on: 4, now: [], wait: '@kubernetes' }));
    s += [0, 1, 2].map(function (i) { return part('<g transform="translate(' + (1090) + ' ' + (478 + i * 42) + ') scale(.42)">' + k.rack(180, 90, '', '') + '</g>', KP({ on: 4, now: [], wait: L(4, '@servers', 0) + i * 120 })); }).join('');
    s += part(M.hl(646, 420, 538, 130, 14) + '<rect class="sheet" x="646" y="420" width="538" height="130" rx="13"/>' + text(670, 460, 'Takes turns', B), KP({ on: 3, off: 4, now: [], wait: '@turns' })) + ['A', 'B', 'A', 'B'].map(function (q, i) { return part('<g class="own"><rect x="' + (670 + i * 100) + '" y="482" width="84" height="46" rx="11" fill="' + (i % 2 ? '#E3EAF6' : '#DCE8FC') + '" stroke="#8DA3C4" stroke-width="1.500"/></g>' + text(712 + i * 100, 513, q, { a: 'middle', s: 'font-weight:700' }), KP({ on: 3, off: 4, now: [], wait: L(3, '@one', 0) + i * 700 })); }).join('');
    ['a', 'b', 'c', 'd'].forEach(function (q) { s += M.call('q11' + q, { z: 1 }); });
    var GO = function (b) { return 'M740,256 L772,' + (b ? 308 : 242) + ' H980 L1050,' + (b ? 348 : 188); };
    return { s: s, dy: 0, go: each(5, function (n, mv) { ['a', 'b', 'c', 'd'].forEach(function (q, i) { if (n === 3) { var u = L(3, '@one', 0) + i * 700; M.callTo('q11' + q, mv, [{ at: u, to: GO(i % 2), ms: 800, s: 'go' }, { at: u + 850, off: 1 }]); } else if (n === 5 && !i) { var l = L(5, '@listener', 0), r = L(5, '@route', 0), c = L(5, '@cluster', 0), d = L(5, '@copy', 0); M.callTo('q11a', mv, [{ at: 0, p: [116, 256], s: 'go' }, { at: l - 200, to: 'M116,256 H282', ms: 500 }, { at: Math.max(l + 350, r - 200), to: 'M282,256 V324 H458 V256', ms: 600 }, { at: Math.max(l + 1000, c - 200), to: 'M458,256 V330 H738 V256', ms: 600 }, { at: Math.max(l + 1650, d - 200), to: GO(0), ms: 700 }]); } else M.callOff('q11' + q); }); }) };
  };
})();
