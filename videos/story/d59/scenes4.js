/* Steps 18 to 24: the turn of the film (a true name, and still 200), the list, the same call refused, the good caller, the open connection, all parts in one map, what stays open. */
(function () {
  var k = KIT, S = k.S, M = k.mesh, X = k.ist, D = k.tokd, t = k.work, part = k.part, text = k.text, label = k.label, L = k.when, KP = t.KP, B = t.B, o = X.o, c = X.c, each = X.each, tx = M.tx, mo = k.mo, G = X.geo(), ALL = ['checkout', 'newsletter', 'payments'];
  var kv = function (a, b) { return D.k(a) + ': ' + b; }, CN = '$ kubectl exec deploy/newsletter -- curl -sS \\', CC = '$ kubectl exec deploy/checkout -- curl -sS \\', DR = G.in('newsletter');
  var pipes = function (q) { return X.line(G, 'checkout', q, 'pipe') + X.line(G, 'newsletter', q, 'pipe'); };
  // the full picture with names, pipes and the list
  var full = function (now, list) { return X.shop(G, o(0), { px: 1, cert: 1, now: now }) + pipes(o(0)) + (list ? X.door(G, Object.assign(o(0), { now: list })) : ''); };

  S[18] = function () {
    k.dir = 'wheelhouse-mesh';
    var s = full({ newsletter: ['1@newsletter', '4@stranger'], 'newsletter.id': ['3@certificate', '4@name'], payments: ['2@payment'], 'payments.px': ['8@reader'] }), P = G.pod.payments;
    s += X.term(o(1, 0, [], 5), { h: 200 }) + c(0, CN, o(1, '@sends', ['1@sends'], 5)) + c(1, X.CURL2, o(1, '@sends+80', ['1@call'], 5)) + c(2, 'paid 480 euros', o(2, '@money', ['2@money'], 5)) + c(3, '200', o(2, '@two', ['2@status'], 5));
    s += X.status(G.mid + 6, 324, '200', 'bad', o(2, '@two', ['2@two']), 58);
    s += part(k.tick(486, 256) + tx(508, 264, 'true certificate', 22, '#1F5B3E', 650), KP(o(3, '@true', []))) + X.stranger(120, 336, .52, o(4, '@stranger', [])) ;
    s += part(tx(120, 632, 'The stranger uses the good name of the newsletter', 22, '#8E3A26', 650), KP(o(4, '@good', [], 5)));
    // the two questions, large
    s += X.sheet(96, 400, 532, 240, o(5, '@first', ['5@who', '6@authentication']), text(128, 466, 'Who are you?', { s: 'font-size:36px;font-weight:700' }) + text(128, 512, 'The name in the certificate', { c: 'k' })) + part('<g transform="translate(144 578) scale(1.7) translate(-144 -578)">' + k.tick(144, 578) + '</g>' + tx(182, 588, 'authentication', 28, '#1F5B3E', 700), KP(o(6, '@answers', ['6@called'])));
    s += X.sheet(652, 400, 532, 240, o(7, '@second', ['7@may']), text(684, 466, 'May you do this?', { s: 'font-size:36px;font-weight:700' })) + part(text(684, 512, 'Nobody asks', { s: 'font-weight:650;fill:#8E3A26' }), KP(o(7, '@nobody', []))) + part('<g class="own"><circle cx="700" cy="578" r="19" fill="#FFF8F5" stroke="#B4553F" stroke-width="3" stroke-dasharray="7 6"/></g>' + tx(738, 588, 'authorization', 28, '#8E3A26', 700), KP(o(7, '@authorization', [])));
    s += X.list(P[0] + 10, P[1] - 96, 236, 'No list here', [['anyone may call', o(8, '@list', [])]], o(8, '@list', ['8@list']), { dash: 1 }) + M.call('q18');
    return { s: s, dy: 0, go: each(8, function (n, mv) { if (n === 1) { var u = L(1, '@sends', 0); M.callTo('q18', mv, [{ at: u, to: G.way('newsletter', 'app'), ms: 1200, s: 'go' }]); } else if (n === 2) { var v = L(2, '@money', 0); M.callTo('q18', mv, [{ at: 0, to: G.way('newsletter', 'app'), ms: 10, s: 'go' }, { at: v, to: G.back('newsletter'), ms: 900, s: 'ok' }, { at: v + 1000, off: 1 }]); } else M.callOff('q18'); }) };
  };

  S[19] = function () {
    var s = '<g id="y19">', NOW = function (w) { return o(1, 0, w); }, pr = D.s('cluster.local/ns/shop/sa/checkout');
    s += X.file(96, 100, 696, 'authorizationpolicy.yaml', [[2, kv('kind', 'AuthorizationPolicy'), NOW(['1@authorization'])], [8, '    ' + D.k('matchLabels') + ':', NOW(['2@for'])], [9, '      ' + kv('app', 'payments'), NOW(['2@for', '2@app'])], [10, '  ' + kv('action', D.s('ALLOW')), NOW(['3@allows'])], [12, '    - ' + D.k('from') + ':', NOW(['4@from'])], [14, '            ' + D.k('principals') + ':', NOW(['4@from'])], [15, '              - ' + pr, NOW(['4@name', '5@name'])]], o(1, 0));
    var y = 282, PX = 812, g = { pod: { payments: [PX, y, 372, 108] }, pxw: 112, fs: 22 }; X.fill(g);
    s += X.pod(g, 'payments', { box: o(0, 0, ['2@pods']), app: o(0, 0, ['2@payments']), px: o(0), cert: o(0) });
    s += X.list(PX, 104, 372, 'May call', [['checkout', o(4, '@checkout', ['4@checkout']), 'ok']], o(1, '@list', ['1@list'])) + X.sheet(PX, 200, 372, 62, o(7, '@each', ['7@each']), tx(PX + 24, 239, 'each other caller: no', 22, '#1F5B3E', 650), X.GREEN);
    [['For whom?', 190, '@for', 2], ['What?', 258, '@what', 3], ['From whom?', 324, '@from', 4]].forEach(function (q, i) { s += part(label(708, q[1], q[0]), KP(o(q[3], q[2], [q[3] + q[2]]))); });
    s += '</g>' + X.cert(96, 474, 696, 'checkout', o(5, '@certificate', ['5@certificate']), o(5, '@certificate', ['5@same'])) + part(text(120, 612, 'The certificate of the checkout', { c: 'k' }), KP(o(5, '@certificate', []))) + X.wire('M440,408 V472', o(5, '@same'), 'red').replace(/#B4553F/g, '#3F8F5F');
    s += X.sheet(PX, 440, 372, 90, o(6, '@newsletter', ['6@newsletter']), k.known('newsletter', PX + 44, 485, 48) + text(PX + 80, 478, 'newsletter', B) + part(text(PX + 80, 510, 'no line in the file', { c: 'k' }), KP(o(6, '@line', []))) + part(k.xmark(PX + 338, 485), KP(o(7, '@no', []))));
    s += part(label(PX + 186, 566, 'Nobody knows the next stranger'), KP(o(8, '@nobody', ['8@stranger']))) + part(k.tick(PX + 44, 616) + tx(PX + 68, 624, 'So: a list of good names', 22, '#1F5B3E', 650), KP(o(8, '@safer', [])));
    return { s: s, dy: 0, go: each(8, function (n, mv) { X.shift('y19', n, mv, 5); }) };
  };

  S[20] = function () {
    k.dir = 'wheelhouse-mesh';
    var P = G.pod.payments, s = X.shop(G, o(0), { px: 1, cert: 1, now: { newsletter: ['2@newsletter'], 'payments.px': ['6@proxy'], payments: ['7@payment'] } }) + pipes(o(0)) + X.door(G, o(1, '@applies+700', ['1@policy', '6@list']));
    s += X.term(o(1, 0), { h: 176 }) + t.typ('c20', 108, X.Y(0), 1064, '$ kubectl apply -f authorizationpolicy.yaml', o(1, 0, ['1@applies'], 2), 200, 44) + c(1, 'authorizationpolicy.security.istio.io/payments-callers created', o(1, '@waits', [], 2));
    s += M.clock('k20', 536, 158, 34, o(1, '@waits', ['1@minute'], 2)) + part(tx(586, 166, 'one minute', 23, '#1F2A44', 650), KP(o(1, '@one', [], 2)));
    s += c(0, CN, o(2, 0, ['2@sends'], 7)) + c(1, X.CURL2, o(2, 80, ['2@call'], 7)) + c(2, 'RBAC: access denied', o(2, '@access', ['2@access', '4@exactly'], 7)) + c(3, '403', o(2, '@four', ['2@four', '3@status'], 7));
    s += X.status(G.mid + 6, 330, '403', 'ok', o(2, '@four', ['2@four', '4@four']), 48, 'the list works');
    s += part(text(120, 624, 'RBAC: the check of who may do what', { c: 'k' }), KP(o(2, '@access', [], 3)));
    s += X.sheet(96, 586, 1088, 56, o(3, '@four', ['3@four', '4@may'], 7), tx(120, 624, '4..', 34, '#1F2A44', 750) + text(196, 622, 'the fault is in the question', {})) + part(tx(560, 624, '403', 30, '#1F2A44', 750) + text(632, 622, 'I understood you, but you may not do this', { s: 'font-size:23px' }), KP(o(4, '@four', [], 7)));
    s += part('<g class="own"><rect x="478" y="122" width="318" height="50" rx="25" fill="#EEF1F6" stroke="#8794AE" stroke-width="1.800"/></g>' + tx(637, 155, 'report: 000, no answer', 22, '#46536E', 650, 'middle'), KP(o(5, '@report', [])));
    s += c(0, '$ kubectl logs deploy/payments', o(7, 0, ['7@log'])) + [0, 1, 2].map(function (i) { return c(1 + i, 'paid 480 euros, card of edith', o(7, '@log')); }).join('') + part(X.status(1064, 504, '3', '', o(0), 52, 'lines, as before'), KP(o(7, '@log', []))) + M.call('q20');
    return k.typed({ s: s, dy: 0, go: each(7, function (n, mv) { var e = [G.px.payments[0] - 2, DR[1]]; if (n === 1) { var w = L(1, '@waits', 0); M.clockTo('k20', mv, [[w + 100, 0], [w + 1700, 1]]); } else M.clockTo('k20', false, [[0, 1]]);
      if (n === 2) { var u = L(2, '@sends', 0), v = L(2, '@access', 0); M.callTo('q20', mv, [{ at: u, to: G.way('newsletter', 'door'), ms: 1100, s: 'go' }, { at: Math.max(u + 1150, v), s: 'bad' }]); } else if (n > 2) M.callTo('q20', false, [{ at: 0, p: DR, s: 'bad' }, { at: 100, to: 'M' + DR + ' h.1', ms: 10, s: 'bad' }]); else M.callOff('q20'); }) }, 7);
  };

  S[21] = function () {
    k.dir = 'wheelhouse-mesh';
    var s = full({ checkout: ['1@caller', '2@checkout'], payments: ['2@paid', '4@code'], 'newsletter': ['5@newsletter'] }, []);
    s += X.term(o(1, 0, [], 5)) + c(0, CC, o(1, '@tests', ['1@tests', '2@sends'], 5)) + c(1, X.CURL2, o(1, '@tests+80', ['2@call'], 5)) + c(2, 'paid 480 euros', o(2, '@paid', ['2@paid'], 3)) + c(3, '200', o(2, '@two', ['2@status'], 3));
    s += X.status(G.mid + 4, 158, '200', 'ok', o(2, '@two', ['2@two']), 44);
    s += X.term(o(3, 0, [], 5)) + c(0, '$ kubectl logs deploy/payments', o(3, 0, ['3@log'], 5)) + [0, 1, 2, 3].map(function (i) { return c(1 + i, i === 3 ? X.K('paid 480 euros, card of edith') : 'paid 480 euros, card of edith', o(3, i === 3 ? '@new' : '@has', i === 3 ? ['3@new'] : [], 5)); }).join('') + X.status(1074, 506, '4', 'ok', o(3, '@line', [], 5), 48, 'one new line');
    s += part(label(1006, 350, 'The code: no change'), KP(o(4, '@changed', ['4@changed'], 5)));
    s += part(text(96, 424, 'The same call of the newsletter', B), KP(o(5, '@call', [])));
    [['no mesh', '200', 'bad', 5, '@first'], ['with a true name', '200', 'bad', 6, '@two'], ['with the list', '403', 'ok', 6, '@no']].forEach(function (q, i) { var x = 96 + i * 372; s += X.sheet(x, 444, 344, 192, o(q[3], q[4], [q[3] + q[4]]), '', q[2] === 'ok' ? X.GREEN : X.RED) + X.status(x + 172, 516, q[1], q[2], o(q[3], q[4], []), 60) + part(text(x + 172, 610, q[0], { a: 'middle', s: 'font-size:25px;font-weight:650' }), KP(o(q[3], q[4], []))); });
    s += M.call('q21');
    return { s: s, dy: 0, go: each(6, function (n, mv) { if (n === 2) { var u = L(2, '@sends', 0), v = L(2, '@paid', 0); M.callTo('q21', mv, [{ at: Math.max(80, u - 200), to: G.way('checkout', 'app'), ms: 1000, s: 'go' }, { at: Math.max(u + 850, v), to: G.back('checkout'), ms: 800, s: 'ok' }, { at: Math.max(u + 1750, v + 900), off: 1 }]); } else M.callOff('q21'); }) };
  };

  S[22] = function () {
    var s = '<g id="y22">', y = 104, C = [96, y, 340, 108], P = [844, y, 340, 108], g = { pod: { checkout: C, payments: P, newsletter: C }, pxw: 112, fs: 22 }; X.fill(g); var Y = y + 68, d = 'M439,' + Y + ' H841', J = 'M460,' + Y + ' H820', K2 = 'M820,' + Y + ' H460';
    s += X.podBox.apply(null, C.concat([o(0)])) + X.app(g.app.newsletter, 'newsletter', o(0)) + X.px(g, 'newsletter', o(0, 0, ['1@both', '2@proxies'])) + X.pill(427, y + 5, 'newsletter', o(0), 'cert') + X.pod(g, 'payments', { box: o(0), app: o(0), px: o(0, 0, ['1@both', '2@proxies']), cert: o(0) });
    s += X.wire(d, o(1, '@connection', [], 2), 'dash') + X.wire(d, o(2, '@connection'), 'pipe') + part(label(640, 128, 'Each new connection: work'), KP(o(1, '@costs', ['1@work'], 2))) + part(label(640, 128, 'The connection stays open'), KP(o(2, '@open', ['2@open'], 3))) + M.light(536, 112, 'Rule from before', o(3, '@old', ['3@old'], 7), 1) + M.clock('k22', 640, 262, 30, o(1, '@costs', [], 2));
    ['a', 'b'].forEach(function (q) { s += part('<g id="c22' + q + '">' + k.known('certificate', 0, 0, 42) + '</g>', { on: 0, cls: 'keep' }) + M.call('q22' + q, { z: 1 }); });
    s += '</g>';
    var row = function (yy, n, name, old, w, nw) { var h = part(M.hl(96, yy, 1088, 138, 16) + '<rect class="sheet" x="96" y="' + yy + '" width="1088" height="138" rx="14"/>' + text(122, yy + 38, name, B), KP(o(n, w, [n + w]))); for (var i = 0; i < 10; i++) { var x = 122 + i * 104, bad = i < old, q = o(n, L(n, bad ? nw[0] : nw[1], 0) + (bad ? i * 260 : (i - old) * 90), []); h += part('<g class="own"><rect x="' + x + '" y="' + (yy + 58) + '" width="94" height="60" rx="13" fill="' + k.twoTone(bad ? '#B4553F' : '#3F8F5F') + '"/></g>' + tx(x + 47, yy + 98, bad ? '200' : '403', 29, '#fff', 700, 'middle'), KP(q)); } return h; };
    s += part(label(640, 262, 'New list, then ten calls of the newsletter'), KP(o(4, '@applies', ['4@ten']))) ;
    s += X.sheet(96, 304, 1088, 138, o(4, '@twenty', ['4@twenty'], 5), text(122, 342, '20 seconds later', B)) + row(304, 5, '20 seconds later', 2, 0, ['@first', '@other']) + row(454, 6, '60 seconds later', 0, '@waits', ['@now', '@all']);
    s += part(label(640, 622, 'After each change: wait one minute, then test'), KP(o(7, '@wait', ['7@wait']))) + part(label(640, 128, 'Closed after about 45 s'), KP(o(7, '@old', ['7@end'])));
    return { s: s, dy: 0, go: each(7, function (n, mv) { X.shift('y22', n, mv, 4); var u = n === 1 ? L(1, '@both', 0) : 0; if (mv && n === 1) { M.clockTo('k22', mv, [[u, 0], [u + 1600, .8]]); k.along('c22a', J, mv, u, 1100); k.along('c22b', K2, mv, u + 500, 1100); } else { M.clockTo('k22', false, [[0, .8]]); k.see('c22a', 0); k.see('c22b', 0); }
      ['a', 'b'].forEach(function (q, i) { if (n === 2) { var v = L(2, '@next', 0) + i * 500; M.callTo('q22' + q, mv, [{ at: v, to: J, ms: 900, s: 'go' }, { at: v + 950, off: 1 }]); } else M.callOff('q22' + q); }); }) };
  };

  // step 23: the three fields, and two calls through them
  S[23] = function () {
    var s = '<g id="y23">', W = 346, X0 = function (i) { return 96 + i * 371; }, F = [['Decide', '#3F63A8', '#EEF1FB', '@decide', [['document', 'Two policy files', 2, '@files'], ['istio', 'istiod', 2, '@istiod']]], ['Prove', '#2F6FD8', '#EEF4FF', '@prove', [['serviceaccount', 'Service account', 3, '@service'], ['certificate', 'Certificate', 3, '@certificate'], ['secret', 'Mutual TLS', 3, '@mutual']]], ['Check', '#3F8F5F', '#EDF6F0', '@check', [['envoy', 'Proxy at the payments', 4, '@proxy'], ['certificate', 'Name of the caller', 4, '@name'], ['role', 'List of the payments', 4, '@list']]]];
    F.forEach(function (f, i) { var x = X0(i), g = ['@decide', '@prove', '@check'][i], hd = '<g class="own"><rect x="' + x + '" y="104" width="' + W + '" height="64" rx="18" fill="' + f[2] + '" stroke="' + f[1] + '" stroke-width="2.400"/></g>' + tx(x + 24, 148, (i + 1) + '  ' + f[0], 28, '#1F2A44', 700); s += part(M.hl(x, 104, W, 64, 20) + hd, KP(o(1, f[3], ['1' + f[3]], (i + 2) + g))) + part(M.hl(x, 104, W, 316, 20) + '<g class="own"><rect x="' + x + '" y="104" width="' + W + '" height="316" rx="18" fill="' + f[2] + '" stroke="' + f[1] + '" stroke-width="2.400"/></g>' + tx(x + 24, 148, (i + 1) + '  ' + f[0], 28, '#1F2A44', 700), KP(o(i + 2, g, [(i + 2) + g])));
      f[4].forEach(function (q, j) { var y = 172 + j * 80, w = q[3].split('+'), at = L(q[2], w[0], 0) + (+w[1] || 0); s += part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 5) + '" width="' + (W - 24) + '" height="76" rx="17"/><rect class="sheet" x="' + (x + 17) + '" y="' + y + '" width="' + (W - 34) + '" height="66" rx="12"/>' + k.known(q[0], x + 54, y + 33, 44) + text(x + 86, y + 41, q[1], { s: 'font-size:22px;font-weight:650' }), KP(o(q[2], at, [q[2] + w[0]]))); }); });
    s += '</g>';
    ['checkout', 'newsletter'].forEach(function (n, i) { var y = 484 + i * 100, w = '@' + n, q = o(5, w, ['5' + w]); s += M.app(96, y - 32, 220, 64, n, q, { sign: X.APP[n][0], c: X.APP[n][1], fs: 22 }) + X.wire('M324,' + y + ' H' + (i ? 1000 : 1090), o(5, w)) + part('<path d="M0 0"/>' + tx(1108, y + 9, i ? '' : '200', 30, '#1F5B3E', 750) + (i ? tx(1040, y + 9, '403: no', 30, '#1F5B3E', 750) : ''), KP(o(5, i ? '@stops' : '@three', [])));
      [0, 1, 2].forEach(function (j) { var u = L(5, w, 0) + 300 + j * 350; s += part('<g transform="translate(' + (X0(j) + (j ? 170 : 290)) + ' ' + y + ') scale(1.35)">' + (i && j === 2 ? k.xmark(0, 0) : k.tick(0, 0)) + '</g>', KP(o(5, i && j === 2 ? '@last' : u, []))); }); });
    return { s: s, dy: 0, go: each(5, function (n, mv) { X.shift('y23', n, mv, 5); }) };
  };

  S[24] = function () {
    var s = full({ checkout: ['1@checkout', '2@checkout'], 'checkout.id': ['2@name'] }, ['2@list']), Y = 400, H = 240;
    s += X.stranger(120, 206, .52, o(1, '@stranger', ['1@stranger'])) + X.line(G, 'checkout', o(2, '@open'), 'red') + X.status(G.mid + 20, 176, '200', 'bad', o(2, '@open', ['2@open']), 44);
    s += part(k.tick(530, 356) + tx(552, 364, 'one way open, not all', 22, '#1F5B3E', 650), KP(o(3, '@small', [])));
    var mini = function (x, y, n, sign, bad, q) { return part('<g class="own"><rect x="' + x + '" y="' + y + '" width="300" height="72" rx="14" fill="#EAF1FF" stroke="#326CE5" stroke-width="2.200"/></g>' + tx(x + 16, y + 44, n, 22, '#1F2A44', 650), KP(Object.assign({}, q, { now: [] }))) + X.pill(x + 290, y + 22, sign, Object.assign({}, q, { now: [] }), bad ? 'bad' : 0); };
    s += X.sheet(96, Y, 340, H, o(4, '@works', ['4@account']), text(118, Y + 40, 'Two apps, two accounts', { s: 'font-size:23px;font-weight:650' }), X.GREEN) + X.sheet(470, Y, 340, H, o(5, '@share', ['5@share']), text(492, Y + 40, 'Two apps, one account', { s: 'font-size:23px;font-weight:650' }), X.RED) + X.sheet(844, Y, 340, H, o(6, '@check', ['6@check']), text(866, Y + 40, 'In the payment program', { s: 'font-size:23px;font-weight:650' }));
    ['checkout', 'newsletter'].forEach(function (n, i) { s += mini(116, Y + 62 + i * 84, n, n, 0, o(4, '@own')) + mini(490, Y + 62 + i * 84, n, 'shop', 1, o(5, '@one')); });
    [['amount', 'Is 480 euros too much?'], ['order', 'Is there an order?'], ['customer', 'Is it Edith?']].forEach(function (q, i) { s += part(k.known(['cost', 'package', 'person'][i], 888, Y + 84 + i * 54, 36) + text(916, Y + 92 + i * 54, q[1], { s: 'font-size:22px' }), KP(o(6, '@' + q[0], []))); });
    s += M.call('q24');
    return { s: s, dy: 0, go: each(6, function (n, mv) { if (n === 2) { var u = L(2, '@call', 0); M.callTo('q24', mv, [{ at: u, to: G.way('checkout', 'app'), ms: 1300, s: 'go' }, { at: u + 1500, off: 1 }]); } else M.callOff('q24'); }) };
  };
})();
