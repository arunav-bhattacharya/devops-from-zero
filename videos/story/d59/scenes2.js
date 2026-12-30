/* Steps 6 to 10: the comparison (a badge, and a list at the door), one proxy beside each app, the installation, the restart. */
(function () {
  var k = KIT, S = k.S, M = k.mesh, X = k.ist, t = k.work, part = k.part, text = k.text, label = k.label, L = k.when, KP = t.KP, B = t.B, o = X.o, c = X.c, each = X.each, tx = M.tx, E = 'cubic-bezier(.45,0,.2,1)', G = X.geo(), ALL = ['checkout', 'newsletter', 'payments'];
  var NW = 'cu9', CW = 'cu22', at = X.at, IN = at(-60, -30), DESK = at(-116, -26), D1 = at(-8, 20), D2 = at(136, 14), D3 = at(66, -10);

  S[6] = function () {
    var s = X.hall(o(1, 0), {}), p = at(-140, 6);
    s += X.clerk(o(1, '@offices', ['2@clerk', '2@badge'])) + X.man('m6', NW, o(2, 0, ['2@worker', '3@worker', '4@person'], '4@proves')) + '';
    s += part(label(188, 404, 'Badge office'), KP(o(2, '@office', ['2@office'])));
    s += part(label(at(-35, 54, 88)[0] + 74, at(-35, 54, 88)[1] - 24, 'An office'), KP(o(1, '@offices', ['1@offices'], '4@reader')));
    s += X.badge(96, 452, 'Newsletter', '', o(3, '@badge', ['3@badge', '4@badge']), o(3, '@day', []));
    s += X.reader(860, 120, o(4, '@reader', ['4@reader']), 'Newsletter', o(4, '@proves', [])) + X.wire('M860,214 L' + (at(2, 54, 38)[0] + 6) + ',' + (at(2, 54, 38)[1] - 6), o(4, '@reader'), 'dash');
    s += X.man('m6b', NW, o(4, '@proves', ['4@person']));
    return { s: s, dy: 0, go: each(4, function (n, mv) { var u = L(4, '@door', 0); if (mv && n === 2) k.fly('m6', mv, [[0, at(-20, -34), 0], [Math.max(60, L(2, '@worker', 0) - 100), at(-20, -34), 0], [L(2, '@worker', 0) + 100, at(-26, -34), 1, E], [L(2, '@worker', 0) + 1100, DESK, 1]]); else if (mv && n === 4) k.fly('m6', mv, [[0, DESK, 1], [Math.max(60, u - 700), DESK, 1, E], [u + 500, D1, 1]]); else k.fly('m6', false, [[0, n > 3 ? D1 : DESK, 1]]); k.fly('m6b', false, [[0, D1, 1]]); }) };
  };

  S[7] = function () {
    var s = X.hall(o(0, 0, [], '3@list'), {}) + X.hall(o(3, '@list', [], '4@opens'), { list: 1 }) + X.hall(o(4, '@opens'), { list: 1, open: 1, r2: '#3FAF72' }) + X.clerk(o(0));
    s += part(label(at(113, 54, 90)[0] + 96, at(113, 54, 90)[1] - 20, 'Cash office'), KP(o(1, '@cash', ['1@cash', '4@door'], 5)));
    s += X.man('m7', NW, o(0, 0, ['1@worker', '2@person'], 5)) + X.man('m7c', CW, o(4, 0, ['4@worker'], 5)) + X.badge(96, 452, 'Newsletter', '', o(1, '@badge', ['1@badge', '2@badge'], '4@worker')) + X.badge(96, 452, 'Checkout', '', o(4, '@worker', ['4@checkout'], 5));
    s += X.reader(884, 96, o(1, '@door', ['2@reader'], '4@worker'), 'Newsletter', o(2, '@name', [], '4@worker')) + X.reader(884, 96, o(4, '@worker', [], 5), 'Checkout', o(4, '@checkout', [], 5));
    s += part(label(730, 130, 'May this person go in?'), KP(o(2, '@may', ['2@may'], '3@list')));
    s += X.list(616, 96, 244, 'May go in', [['Checkout', o(3, '@list', ['4@list'], 5), 'ok']], o(3, '@list', ['3@list'], 5)) + part(k.cross(at(120, 54, 30)[0], at(120, 54, 30)[1]), KP(o(3, '@closed', [], '4@worker'))) + part(label(724, 209, 'Not on the list: closed'), KP(o(3, '@name', [], '4@worker')));
    // two people speak, a third one hears it
    s += X.man('m7d', NW, o(5, 0, [])) + X.man('m7e', CW, o(5, 0, []), { flip: 1 }) + X.man('m7f', 'cu19', o(5, 0, []), { flip: 1 });
    var a = at(-20, -4), b = at(20, 4), h = at(110, -12); s += part(k.bubble(a[0] + 40, a[1] - 190, 'The customer is Edith', a[0] + 12), KP(o(5, '@say', ['5@say']))) + part('<g class="own"><path d="M' + (h[0] - 34) + ',' + (h[1] - 110) + ' q-12,12 0,26 M' + (h[0] - 47) + ',' + (h[1] - 118) + ' q-18,20 0,42" fill="none" stroke="#B4553F" stroke-width="3.600" stroke-linecap="round"/></g>' + label(h[0] + 98, h[1] - 150, 'hears it too'), KP(o(5, '@corridor', [])));
    s += part(M.hl(96, 452, 320, 168, 14) + '<g class="own">' + X.letter(96, 452, 320, 168, 'sealed', 1) + '</g>', KP(o(5, '@hides', ['5@hides'])));
    return { s: s, dy: 0, go: each(5, function (n, mv) {
      var w = L(4, '@worker', 0), d = L(4, '@opens', 0), ST = at(20, -20); if (mv && n === 1) k.fly('m7', mv, [[0, D1, 1], [Math.max(60, L(1, '@stands', 0) - 500), D1, 1, E], [L(1, '@stands', 0) + 700, D2, 1]]); else if (mv && n === 4) k.fly('m7', mv, [[0, D2, 1, E], [900, ST, 1]]); else k.fly('m7', false, [[0, n < 1 ? D1 : n < 4 ? D2 : ST, 1]]);
      if (mv && n === 4) k.fly('m7c', mv, [[0, at(40, -40), 0], [Math.max(500, w - 100), at(40, -40), 0], [Math.max(620, w + 100), at(60, -30), 1, E], [Math.max(1500, d - 150), at(112, 16), 1]]); else k.fly('m7c', false, [[0, at(112, 16), 1]]);
      k.fly('m7d', false, [[0, a, 1]]); k.fly('m7e', false, [[0, b, 1]]); k.fly('m7f', false, [[0, h, 1]]); }) };
  };

  // step 8: the proxies come, one call goes through two of them, istiod above
  S[8] = function () {
    var g = X.geo({ y: 196 }), s = X.frame(g, o(0)), IX = 470, IW = 340;
    ALL.forEach(function (n, i) { s += X.pod(g, n, { box: o(0), wide: o(0, 0, ['1@app', '1@code'], '2@second'), app: o(2, '@second', n === 'payments' ? ['4@app#2'] : n === 'checkout' ? ['4@app'] : []), px: o(2, L(2, '@program', 0) + i * 300, n === 'payments' ? ['2@proxy', '3@proxies', '4@other', '5@proxy', '7@proxy'] : n === 'checkout' ? ['2@proxy', '3@proxies', '4@proxy', '7@proxy'] : ['2@proxy', '3@proxies', '7@proxy']) }); });
    s += X.line(g, 'checkout', o(4, 0)) + X.line(g, 'newsletter', o(4, 0));
    s += X.istiod(IX, 100, IW, o(6, '@program', ['6@istiod', '7@office', '7@it']), '', 70);
    s += k.duoI('source', 96, 510, 532, 'The code of the apps', 'It must not change', o(1, '@code', ['1@code'], 2), {}, o(1, '@change', [], 2));
    s += k.duoI('envoy', 96, 510, 532, 'Proxy', 'It takes each call first', o(2, '@proxy', ['2@proxy']), {}, o(2, '@stands')) + k.duoI('istio', 652, 510, 532, 'Service mesh, for example Istio', 'One program looks after all proxies', o(3, '@mesh', ['3@mesh', '3@istio']), {}, o(3, '@istio'));
    s += part(label(g.px.payments[0] + 60, g.y + 246, 'Like the reader at the door'), KP(o(5, '@reader', ['5@reader']))) + part(label(970, 135, 'Like the badge office'), KP(o(7, '@badge', ['7@badge']))) ;
    ALL.forEach(function (n, i) { s += X.paper('p8' + i); }); s += M.call('q8');
    var A = [IX + IW / 2, 170];
    return { s: s, dy: 0, go: each(7, function (n, mv) { ALL.forEach(function (q, i) { var r = g.px[q], e = [r[0] + r[2] - 4, r[1] + 2]; if (n === 7) X.fly('p8' + i, mv, A, e, L(7, '@sends', 0), 900); else X.off('p8' + i); });
      if (n === 4) { var u = L(4, '@app', 0), v = L(4, '@other', 0), a = g.out('checkout'), b = g.in('checkout'), q = g.px.checkout, r = g.px.payments; M.callTo('q8', mv, [{ at: Math.max(150, u - 100), to: 'M' + (q[0] - 5) + ',' + a[1] + ' H' + a[0], ms: 700, s: 'go' }, { at: Math.max(1000, v - 500), to: 'M' + a + ' L' + b, ms: 900 }, { at: Math.max(2000, v + 700), to: 'M' + b + ' H' + (r[0] + r[2] + 5), ms: 700 }]); } else M.callOff('q8'); }) };
  };

  // step 9: the installation; the shop has no proxy yet
  S[9] = function () {
    k.dir = 'wheelhouse-mesh';
    var g = X.row(414, 432, 752), s = t.term(96, 96, 1088, 290, 'Terminal', o(1, 0)), y = 96, q = { y: y };
    s += t.cmd(108, X.Y(0, y), 1064, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', o(1, 0, [], 2));      // the prompt waits for the command
    s += t.typ('c9', 108, X.Y(0, y), 1064, '$ istioctl install --set profile=minimal -y', o(2, 0, ['2@command', '3@minimal']), 200, 46) + k.duoI('istio', 96, 434, 316, 'istioctl', 'The tool of Istio', o(1, '@tool', ['1@tool'], 4), {}, o(1, '@project', [], 4));
    s += ['Istio core installed', 'Istiod installed', 'Installation complete'].map(function (w, i) { return c(1 + i, X.K('✔') + ' ' + w, o(3, L(3, '@part', 0) + i * 420, i === 1 ? ['3@istiod'] : []), q); }).join('');
    s += c(4, '$ kubectl get pods -n istio-system', o(4, 0, ['4@seconds']), q) + c(5, 'NAME                      READY   STATUS    RESTARTS   AGE', o(4, '@runs'), q) + c(6, 'istiod-575c755c8d-8mvwm   1/1     Running   0          8s', o(4, '@runs+80', ['4@pod']), q);
    s += X.frame({ x: 96, y: 414, w: 316, h: 162 }, o(4, '@namespace', ['4@namespace']), { t: 'istio-system' }) + X.podBox(114, 456, 280, 108, o(4, '@pod')) + X.istiod(124, 492, 260, o(4, '@pod', ['4@pod']), '', 62);
    s += X.shop(g, o(2, '@cluster', []), { now: { checkout: ['5@app'], newsletter: ['5@app'], payments: ['5@app'], frame: ['5@shop'] } });
    s += t.txt(808, 616, 'No proxy in the shop yet', o(5, '@proxy'), { a: 'middle', s: 'font-weight:650' });
    return k.typed({ s: s, dy: 0 }, 5);
  };

  // step 10: the label, the plan of a new Pod, the restart
  S[10] = function () {
    k.dir = 'wheelhouse-mesh';
    var g = X.row(414), s = '', q = { y: 96 }, H = 'NAME                          READY   STATUS    RESTARTS   AGE', P = function (n, a, b, r, age) { return k.apart(n) + '                              '.slice(n.length) + r + '     Running   0          ' + age; };
    s += X.frame(g, o(0, 0, ['1@namespace'])) + part(k.label2(222, 420, 'istio-injection=enabled', '#3F63A8').s, KP(o(1, '@label', ['1@label'])));
    ALL.forEach(function (n, i) { s += X.pod(g, n, { box: o(0, 0, ['2@pods', '4@pod']), wide: o(0, 0, ['2@container'], 5) }); s += X.pod(g, n, { app: o(5, 0, ['6@app']), px: o(5, L(5, '@again', 0) + 100 + i * 200, ['6@proxy', '7@sidecar']) }); });
    s += X.term(o(0, 0, [], 3), { y: 96, h: 300 }) + X.term(o(5, 0), { y: 96, h: 300 });
    s += c(0, '$ kubectl label namespace shop istio-injection=enabled', o(1, '@marks', ['1@marks'], 3), q) + c(1, 'namespace/shop labeled', o(1, '@label', [], 3), q) + c(2, '$ kubectl get pods', o(2, 0, ['2@looks'], 3), q) + c(3, H, o(2, '@pods', [], 3), q);
    [['checkout-796cb95d55-zpmsw', 'checkout-6dbbcb7c5-c9qm2'], ['newsletter-75755c8f7c-wsxz6', 'newsletter-6bbcf64fd7-58nr6'], ['payments-799f6b54dd-ppvvl', 'payments-674cc6f864-ng7x2']].forEach(function (r, i) {
      s += c(4 + i, P(r[0], 0, 0, '1/1', '28s'), o(2, L(2, '@pods', 0) + 80, [], '2@one'), q) + c(4 + i, P(r[0], 0, 0, X.H('1/1'), '28s'), o(2, '@one', ['2@one'], 3), q);
      s += c(1 + i, 'deployment.apps/' + ALL[i] + ' restarted', o(5, L(5, '@again', 0) + i * 130, [], 6), q) + c(2 + i, P(r[1], 0, 0, X.K('2/2'), '38s'), o(6, '@two', ['6@two']), q); });
    s += c(0, '$ kubectl rollout restart deployment', o(5, '@starts', ['5@starts'], 6), q) + c(0, '$ kubectl get pods', o(6, 0), q) + c(1, H, o(6, '@shows'), q);
    // the plan of a new Pod goes to istiod, and comes back with a proxy
    var plan = function (x, w, on, now, px) { return X.sheet(x, 148, w, 178, on, k.known('document', x + 34, 180, 36) + text(x + 60, 188, now, B) + '<g class="own"><rect x="' + (x + 20) + '" y="214" width="' + (w - 40) + '" height="40" rx="8" fill="#EEF1F6" stroke="#A9B9D6" stroke-width="1.500"/>' + (px ? '<rect x="' + (x + 20) + '" y="264" width="' + (w - 40) + '" height="40" rx="8" fill="#DCE8FC" stroke="#2F5FD0" stroke-width="2"/>' : '') + '</g>' + tx(x + w / 2, 241, 'the app', 21, '#1F2A44', 600, 'middle') + (px ? tx(x + w / 2, 291, 'the proxy', 21, '#1F2A44', 650, 'middle') : '')); };
    s += plan(149, 260, o(3, '@plan', ['3@plan'], 5), 'Plan of a Pod', 0) + t.ar('M415,237 H497', [509, 237], o(3, '@shows', [], 5)) + X.istiod(515, 204, 250, o(3, '@istiod', ['3@istiod'], 5), '', 70) + t.ar('M771,237 H853', [865, 237], o(3, '@adds', [], 5)) + plan(871, 260, o(3, '@adds', ['3@proxy'], 5), 'New plan', 1);
    s += part(label(640, 366, 'These Pods run already: no plan, no proxy'), KP(o(4, '@runs', ['4@plan'], 5)));
    s += part(label(640, 612, 'Sidecar: a second container beside the app'), KP(o(7, '@sidecar', ['7@sidecar'])));
    return { s: s, dy: 0 };
  };
})();
