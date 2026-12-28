/* Steps 2 to 4: three programs run and nothing works, the proxies between them, the test command of Linkerd. The output is real (redo/brief/runs/d60: end.log, film.log). */
(function () {
  var k = KIT, S = k.S, M = k.mesh, X = k.rb, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, o = X.o, c = X.c, each = X.each, tx = M.tx, G = X.geo();
  X.LIST = ['NAME                       READY   STATUS    RESTARTS', 'app-6b767c65d7-5d5g8       2/2     Running   0', 'boats-6b8f58ddc-b48z8      2/2     Running   0', 'booking-748d8874b7-jg4n2   2/2     Running   0'];
  X.run = function (s) { return s.replace('Running', X.K('Running')); };

  S[2] = function () {
    k.dir = 'rowboat';
    var g = X.geo({ x: 236, w: 948, pod: 320 }), s = '', a = g.pod.app;
    s += t.who('Max', 158, 232, 1.2, o(0, 0, ['1@max', '2@he', '4@max']), {}, 'Max');
    s += X.sheet(270, 130, 914, 400, o(1, '@kubernetes', ['1@kubernetes'], 2), k.known('cluster', 322, 182, 56) + text(364, 192, 'Kubernetes', { s: 'font-size:28px;font-weight:700' })) + [0, 1, 2].map(function (i) { return part('<g transform="translate(' + (302 + i * 288) + ' 250) scale(.84)">' + k.rack(325, 200, '', '') + '</g>' + tx(302 + i * 288 + 136, 462, 'Machine ' + (i + 1), 22, '#3A4866', 600, 'middle'), KP({ on: 1, off: 2, now: [], wait: L(1, '@machines', 0) + i * 160 })); }).join('');
    s += X.frame(g, o(2, '@pods', []));
    X.ALL.forEach(function (n) { var p = g.pod[n], q = n === 'app' ? o(2, '@house', ['2@house', '3@app']) : o(3, '@' + n, ['3@' + n]); s += X.podBox(p[0], p[1], p[2], p[3], q) + X.app(g.wide[n], n, n === 'app' ? o(2, '@program', ['2@program', '6@app']) : o(3, '@' + n, [])); });
    s += X.line(g, 'boats', o(4, '@phone')) + X.line(g, 'booking', o(4, '@phone')) + M.clock('k2', g.mid, 340, 30, o(5, 0, ['5@seconds']), { c: X.C.BAD }) + part(tx(g.mid + 40, 372, '2 s', 22, X.C.DR, 700), KP(o(5, 0, [])));
    s += part(tx(156, 330, 'as the phone', 21, '#3A4866', 600, 'middle') + tx(156, 358, 'of Nora', 21, '#3A4866', 600, 'middle'), KP(o(4, '@phone', [], 6)));
    s += X.term(o(2, '@asks'));
    s += c(0, '$ kubectl get pods', o(2, '@list', ['2@list'], 4)) + c(1, X.LIST[0], o(2, '@pods', [], 4)) + [1, 2, 3].map(function (i) { return c(1 + i, X.LIST[i], o(3, '@' + X.ALL[i - 1], [], '3@running')) + c(1 + i, X.run(X.LIST[i]), o(3, '@running', ['3@running'], 4)); }).join('');
    s += c(0, '$ curl localhost:8600/rent', o(4, 0, ['4@asks'])) + c(1, 'Sorry, no boats now', o(5, '@same', ['5@same']), { bad: 1 });
    s += c(3, '$ kubectl logs deploy/app -c web --tail=1', o(6, 0, ['6@log'])) + c(4, 'no answer from a service: timed out', o(6, '@says', ['6@answer']), { bad: 1 }) + M.call('q2');
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      if (n === 4) { var u = L(4, '@asks', 0); M.callTo('q2', mv, [{ at: u, to: 'M212,276 H' + (a[0] + 60), ms: 900, s: 'go' }]); } else if (n === 5) { var v = L(5, '@same', 0); M.callTo('q2', mv, [{ at: 0, p: [a[0] + 60, 276], s: 'go' }, { at: 60, to: 'M' + (a[0] + 60) + ',276 L' + g.at('boats', .5), ms: 500 }, { at: 580, s: 'wait' }, { at: Math.max(700, v - 100), s: 'bad' }]); M.clockTo('k2', mv, [[500, 0], [Math.max(700, v - 100), 1]]); }
      else if (n === 6) { M.callTo('q2', false, [{ at: 0, p: g.at('boats', .5), s: 'bad' }]); } else M.callOff('q2'); if (n !== 5) M.clockTo('k2', false, [[0, n > 5 ? 1 : 0]]); }) };
  };

  // step 3: the proxies stand in the middle, and with the center they are the mesh
  X.meshBox = function (G, y, h, q) { var a = G.px.app[0] - 12, b = G.px.boats[0] + G.pxw + 12; return part('<g class="own"><rect x="' + a + '" y="' + y + '" width="' + (b - a) + '" height="' + h + '" rx="20" fill="#2F6FD8" fill-opacity=".07" stroke="#2F6FD8" stroke-width="3.200" stroke-dasharray="3 9" stroke-linecap="round"/></g>', KP(q)); };
  S[3] = function () {
    k.dir = 'rowboat';
    var s = '<g id="y3">';
    s += X.frame(G, o(0)) + X.pods(G, o(0), { px: o(1, '@programs', ['1@programs']), look: { t: '?', fs: 30 }, now: { app: ['2@program', '3@program'], 'app.pod': ['1@pod', '1@house'], 'boats.pod': ['1@house'], 'booking.pod': ['1@house'], boats: ['5@boats'] } });
    s += X.ALL.map(function (n) { return X.px(G.px[n], o(2, '@proxy', n === 'app' ? ['2@proxy', '3@proxy', '4@proxies', '5@proxies'] : ['2@proxy', '4@proxies', '5@proxies']), { t: 'proxy' }); }).join('');
    s += X.line(G, 'boats', o(3, '@carries')) + X.line(G, 'booking', o(4, '@many')) + '</g>';
    s += X.center(500, 104, 280, 66, o(4, '@center', ['4@center']), '', { t: 'Control plane', sign: 'control-plane' }) + X.wire('M520,174 L410,346', o(4, '@leads'), 'dash') + X.wire('M760,174 L880,274', o(4, '@leads'), 'dash') + X.wire('M690,174 C700,340 760,436 826,436', o(4, '@leads'), 'dash') + X.meshBox(G, 90, 420, o(4, '@mesh', []));
    s += X.lab(640, 556, 'Service mesh', o(4, '@mesh', ['4@mesh'], 5)) + X.lab(640, 556, 'Each proxy can stop the call', o(5, '@stop', ['5@stop']));
    s += X.term(o(0, 0, [], 4)) + c(0, '$ kubectl get pods', o(0, 0, [], 4)) + X.LIST.map(function (q, i) { return c(1 + i, i ? X.run(q) : q, o(0, 0, i ? ['1@list'] : [], i ? '1@two' : 4)) + (i ? c(1 + i, X.run(q).replace('2/2', X.H('2/2')), o(1, '@two', ['1@two'], 4)) : ''); }).join('');
    s += M.call('q3');
    var a = G.out('boats'), b = G.in('boats'), ax = G.app.app[0] + 100, pa = G.px.app[0] + 56, pb = G.px.boats[0] + 56, bx = G.app.boats[0] + 100, d = 110;
    return { s: s, dy: 0, go: each(5, function (n, mv) { X.sh('y3', n, mv, [0, 0, 0, 0, d, d]); if (n === 3) { var u = L(3, '@takes', 0), v = L(3, '@carries', 0); M.callTo('q3', mv, [{ at: u, to: 'M' + ax + ',' + a[1] + ' H' + pa, ms: 700, s: 'go' }, { at: Math.max(v, u + 720), to: 'M' + pa + ',' + a[1] + ' H' + a[0] + ' L' + b + ' H' + pb, ms: 900 }, { at: Math.max(v, u + 720) + 1000, to: 'M' + pb + ',' + b[1] + ' H' + bx, ms: 500 }, { at: Math.max(v, u + 720) + 1700, off: 1 }]); }
      else if (n === 5) { var w = L(5, '@goes', 0), z = L(5, '@stop', 0), m = G.at('boats', .5); M.callTo('q3', mv, [{ at: w - 200, to: 'M' + ax + ',' + (a[1] + d) + ' H' + a[0] + ' L' + m[0] + ',' + (m[1] + d), ms: 1100, s: 'go' }, { at: Math.max(z, w + 950), s: 'bad' }]); } else M.callOff('q3'); }) };
  };

  S[4] = function () {
    k.dir = 'rowboat';
    var s = X.term(o(0), { y: 96, h: 300 }), q = { y: 96 }, r = o(3, 0);
    s += t.typ('c4', 108, X.Y(0, 96), 1064, '$ linkerd check', o(1, 0, ['1@command'], 3), Math.max(300, L(1, '@brings', 0)), 48);
    ['linkerd-existence', "√ 'linkerd-config' config map exists", '√ control plane pods are ready', 'linkerd-config', '√ control plane Namespace exists', '...'].forEach(function (z, i) { var w = L(2, i < 3 ? '@looks' : '@part#2', 0) + (i % 3) * 200; s += c(1 + i, z[0] === '√' ? X.K('√') + z.slice(1) : z, o(2, w, z[0] === '√' ? ['2@tick'] : [], 3), q); });
    s += c(0, 'linkerd-identity', r, q) + c(1, X.K('√') + ' certificate config is valid', r, q) + c(2, X.K('√') + ' trust anchors are using supported crypto algorithm', r, q) + c(3, '× trust anchors are within their validity period', o(3, '@line', ['3@cross', '3@anchors', '4@word']), { y: 96, bad: 1 }) + c(4, '    Invalid anchors:', o(3, '@not', []), q) + c(5, '    * 3692... root.linkerd.cluster.local not valid anymore. Expired on ...', o(3, '@not', ['3@ended', '4@date']), q) + c(6, 'Status check results are ×', o(3, '@ended', []), q);
    s += X.sheet(96, 440, 520, 150, o(1, '@linkerd', ['1@linkerd'], 4), k.known('linkerd', 150, 515, 66) + text(200, 509, 'Linkerd', { s: 'font-size:27px;font-weight:700' }) + text(200, 545, 'the mesh of Rowboat', { c: 'k' })) + X.sheet(640, 440, 544, 150, o(1, '@test', ['1@test'], 4), k.known('test', 694, 515, 62) + text(744, 509, 'linkerd check', { s: 'font-size:26px;font-weight:700' }) + text(744, 545, 'its test command', { c: 'k' }));
    s += X.sheet(96, 424, 520, 210, o(4, 0, ['4@word']), text(356, 486, 'trust anchor', { a: 'middle', s: 'font-size:38px;font-weight:700' }) + '<g class="own"><rect x="126" y="516" width="460" height="92" rx="12" fill="#F6F8FC" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="9 7"/></g>') + X.say(356, 572, 'What is it?', o(4, '@not', [], '4@file'), '', 'middle', 26) + X.say(356, 572, 'a file, and its end date is over', o(4, '@file', []), 'bad', 'middle', 24);
    s += X.sheet(640, 424, 544, 210, o(5, '@somebody', ['5@installed'], 6), k.known('schedule', 700, 484, 58) + text(750, 476, 'One year ago', B) + text(750, 512, 'Somebody installed the mesh', { c: 'k' }) + k.tick(700, 580) + text(728, 588, 'It always worked', {}));
    s += X.sheet(640, 424, 544, 96, o(6, 0, ['6@do']), tx(676, 482, '1', 30, '#2F6FD8', 750) + text(712, 481, 'What does it do for us?', { s: 'font-size:27px;font-weight:650' })) + X.sheet(640, 538, 544, 96, o(6, '@want', ['6@want']), tx(676, 596, '2', 30, '#2F6FD8', 750) + text(712, 595, 'What does it want from us?', { s: 'font-size:27px;font-weight:650' }));
    return k.typed({ s: s, dy: 0 }, 6);
  };
})();
