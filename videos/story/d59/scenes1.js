/* Steps 2 to 5: the call that takes the money, the two holes, the open text, and why an address or a label is no name. The output is real (redo/brief/runs/d59: film.log, ground.log). */
(function () {
  var k = KIT, S = k.S, M = k.mesh, X = k.ist, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, o = X.o, c = X.c, each = X.each, tx = M.tx, mo = k.mo, E = 'cubic-bezier(.45,0,.2,1)', G = X.geo();
  X.CURL2 = "  -w '\\n%{http_code}\\n' -d 'customer=edith&amp;euros=480' payments/charge";

  S[2] = function () {
    k.dir = 'wheelhouse-mesh';
    var s = '', q = function (w) { return o(3, w); }, g = '<g id="y2">';
    // Alice and the two clusters
    s += t.who('Alice', 236, 330, 2, { on: 0, off: 3, now: ['1@alice', '2@she'] });
    s += X.sheet(470, 130, 714, 196, { on: 1, off: 3, now: ['1@cluster'], wait: '@cluster' }, k.known('cluster', 516, 174, 48) + text(552, 183, 'The cluster of Wheelhouse', B)) + [0, 1, 2].map(function (i) { return part('<g transform="translate(' + (500 + i * 224) + ' 216) scale(.62)">' + k.rack(330, 130, '', '') + '</g>', KP({ on: 1, off: 3, now: [], wait: L(1, '@servers', 0) + i * 160 })); }).join('');
    s += X.sheet(470, 366, 714, 176, { on: 2, off: 3, now: ['2@test'], wait: '@test' }, k.known('cluster', 516, 412, 48) + text(552, 421, 'A small test cluster', B) + text(500, 488, 'It runs on her laptop', { c: 'k' })) + t.laptop(960, 388, 170, { on: 2, off: 3, now: [], wait: '@laptop' }, '') + part(k.known('cluster', 1045, 439, 54), KP({ on: 2, off: 3, now: [], wait: '@laptop' }));
    // the shop
    g += X.frame(G, o(5, '@namespace', ['5@namespace']));
    ['checkout', 'newsletter', 'payments'].forEach(function (n) { g += X.pod(G, n, { box: o(4, '@pod', n === 'newsletter' ? ['4@pod', '6@pod'] : ['4@pod']), wide: o(3, '@' + n, n === 'newsletter' ? ['3@newsletter', '6@newsletter', '9@newsletter'] : n === 'payments' ? ['3@payments', '8@payment'] : ['3@checkout']) }); });
    g += X.line(G, 'newsletter', o(7, '@sends', [], '9@newsletter')) + X.line(G, 'newsletter', o(9, '@newsletter'), 'red');
    g += X.status(G.mid, 326, '200', '', o(8, '@two', ['8@two'], '9@newsletter'), 40) + X.status(G.mid, 326, '200', 'bad', o(9, '@newsletter', []), 40) + '</g>';
    s += g + X.term(o(5, '@file'));
    s += c(0, '$ kubectl apply -f shop.yaml', o(5, '@starts', ['5@starts'], 6)) + ['payments', 'checkout', 'newsletter'].map(function (n, i) { return c(1 + i, 'deployment.apps/' + n + ' created', o(5, L(5, '@starts', 0) + 350 + i * 130, [], 6)); }).join('') + c(4, '$ kubectl config set-context --current --namespace shop', o(5, '@namespace', ['5@namespace'], 6)) + c(5, 'Context "kind-wheelhouse" modified.', o(5, '@shop', [], 6));
    s += t.typ('c2a', 108, X.Y(0), 1064, '$ kubectl exec deploy/newsletter -- curl -sS \\', o(6, 0, ['6@command']), 200, 46) + t.typ('c2b', 108, X.Y(1), 1064, X.CURL2, o(7, 0, ['7@curl', '7@take']), 160, 44);
    s += c(2, 'paid 480 euros', o(8, '@paid', ['8@paid'])) + c(3, '200', o(8, '@two', ['8@status'])) + M.call('q2');
    return k.typed({ s: s, dy: 0, go: each(9, function (n, mv) {
      X.shift('y2', n, mv, 5);
      if (n === 7) { var u = L(7, '@sends', 0); M.callTo('q2', mv, [{ at: u, to: G.way('newsletter'), ms: 1300, s: 'go' }]); } else if (n === 8) { var v = L(8, '@paid', 0); M.callTo('q2', mv, [{ at: 0, p: G.in('newsletter'), s: 'go' }, { at: v, to: G.back('newsletter'), ms: 900, s: 'ok' }, { at: v + 1000, off: 1 }]); } else M.callOff('q2'); }) }, 9);
  };

  S[3] = function () {
    k.dir = 'wheelhouse-mesh';
    var s = X.shop(G, o(0), { now: { payments: ['1@payment', '3@door'], newsletter: ['2@who'] } }), a = G.out('newsletter'), b = G.in('newsletter'), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    s += X.line(G, 'newsletter', o(0));
    s += t.term(96, 398, 640, 134, 'Terminal', o(1, 0)) + c(0, '$ kubectl logs deploy/payments', o(1, '@reads', ['1@log']), { w: 640 }) + c(1, 'paid 480 euros, card of edith', o(1, '@log', ['2@amount', '2@customer']), { w: 640 });
    s += X.sheet(760, 398, 424, 134, o(2, '@who', ['2@who']), text(790, 440, 'Who sent the call?', B) + mo(790, 494, 'From:', 23, 'start', 700, '#8E3A26') + '<g class="own"><rect x="876" y="462" width="282" height="48" rx="10" fill="#fff" stroke="#B4553F" stroke-width="2.200" stroke-dasharray="8 7"/></g>' + tx(1017, 496, '?', 28, '#A03E28', 700, 'middle'), X.RED);
    var mark = function (x, y, n, w, q, lx, ly) { return part('<circle class="hl hbad" cx="' + x + '" cy="' + y + '" r="28"/><g class="own"><circle cx="' + x + '" cy="' + y + '" r="24" fill="#fff"/><circle cx="' + x + '" cy="' + y + '" r="21" fill="#B4553F"/></g>' + tx(x, y + 9, n, 25, '#fff', 750, 'middle'), KP(q)) + part(k.label(lx, ly, w), KP(Object.assign({}, q, { now: [] }))); };
    s += mark(b[0], b[1] - 12, 1, 'No name asked', o(3, '@door', []), b[0] - 118, 200) + mark(m[0], m[1], 2, 'Open text', o(4, '@open', []), m[0], m[1] + 48);
    s += [['1', 'Ask for the name', '@cure', 0], ['2', 'Hide the text', '@cure', 260]].map(function (q, i) { var x = 96 + i * 556; return X.sheet(x, 560, 532, 76, o(5, L(5, q[2], 0) + q[3], []), tx(x + 34, 607, q[0], 26, '#2B6B49', 750, 'middle') + text(x + 64, 607, q[1], B), ['#F1F8F3', '#3F8F5F', 1]); }).join('');
    return { s: s, dy: 0 };
  };

  S[4] = function () {
    k.dir = 'wheelhouse-mesh';
    var s = '<g id="y4">', d = 'M' + G.out('checkout') + ' L' + G.in('checkout'), W = [474, 300];
    s += X.frame(G, o(1, '@node', ['1@node']), { t: 'Node: a server', icon: 'node', c: '#5F7393', fill: '#F3F5F9', solid: 1 });
    s += X.pod(G, 'checkout', { box: o(0, 0, ['1@pods', '2@one']), wide: o(0, 0, ['5@checkout']) }) + X.pod(G, 'payments', { box: o(0, 0, ['1@pods', '2@other']), wide: o(0) }) + X.pod(G, 'newsletter', { box: o(3, '@normal', ['3@pod']), wide: o(3, '@normal') });
    s += X.line(G, 'checkout', o(1, '@talk'));
    s += part('<g class="own"><rect x="' + W[0] + '" y="264" width="13" height="112" rx="5" fill="' + k.twoTone('#8794AE') + '"/></g>', KP(o(3, '@not'))) + part(text(504, 350, 'sees nothing', { c: 'k' }), KP(o(3, '@see', [], 4)));
    s += X.stranger(716, 340, .74, o(4, '@somebody', ['4@somebody']), 0) + part(text(764, 358, 'controls the node', { s: 'font-weight:650;fill:#8E4636' }), KP(o(4, '@controls'))) + X.wire('M716,296 V248', o(4, '@read'), 'dash');
    s += part(k.label(640, 196, 'POST /charge'), KP(o(2, '@text', ['2@text'], 6))) + part(k.label(640, 184, 'Open text'), KP(o(7, '@open', []))) + [0, 1, 2].map(function (i) { return k.dot('p4' + i); }).join('') + '</g>';
    s += X.term(o(5, '@listens'), { h: 180 }) + c(0, '$ ./listen.sh', o(5, '@listens', ['5@script'])) + c(1, 'listening ...', o(5, '@node', [])) + c(2, 'POST /charge HTTP/1.1 ... customer=edith&amp;euros=480', o(6, '@one', ['6@one', '6@read'], '6@edith')) + c(2, 'POST /charge HTTP/1.1 ... ' + X.R('customer=edith&amp;euros=480'), o(6, '@edith', ['6@edith', '7@message']));
    s += t.txt(108, 620, 'Each reader on the way can read this message', o(7, '@each'), { s: 'font-weight:650;fill:#8E4636' });
    return { s: s, dy: 0, go: each(7, function (n, mv) { X.shift('y4', n, mv, 5); [0, 1, 2].forEach(function (i) { if (n === 2) k.along('p4' + i, d, mv, Math.max(100, L(2, '@pieces', 0)) + i * 260, 900); else if (n === 5) k.along('p4' + i, d, mv, L(5, '@sends', 0) - 100 + i * 200, 700); else k.see('p4' + i, 0); }); }) };
  };

  S[5] = function () {
    k.dir = 'wheelhouse-mesh';
    var s = '<g id="y5">', Y = 214, P = function (id, x, app, f) { return k.svPod(id, x, Y, app, Object.assign({ w: 330, ip: 0 }, f)); }, slot = function (v, q, c2, x) { return part(mo(1006, 151, v, 25, 'middle', 700, c2) + (x || ''), KP(q)); };
    s += X.sheet(96, 104, 640, 78, o(0, 0, ['1@service']), k.known('log', 134, 143, 44) + mo(172, 151, 'paid 480 euros, card of edith', 22, 'start', 600)) + X.sheet(760, 104, 424, 78, o(0, 0, ['1@name', '2@address', '6@address']), mo(784, 151, 'from:', 23, 'start', 700) + '<g class="own"><rect x="864" y="118" width="298" height="50" rx="10" fill="#F6F8FC" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="8 7"/></g>');
    s += slot('?', o(1, '@look', [], '2@address'), '#5B6780') + slot('10.244.0.7', o(2, '@address', [], '3@different')) + slot('10.244.0.7', o(3, '@different', []), '#8E3A26', '<g class="own"><path d="M924,143 H1088" stroke="#B4553F" stroke-width="3.400"/></g>' + k.xmark(1134, 143));
    s += part(P('p5a', 96, 'newsletter', { ip: '10.244.0.7' }), KP(o(2, '@address', ['2@newsletter']))) + part(P('p5b', 96, 'newsletter', { ip: '10.244.0.8' }), KP(o(3, 0, ['3@different'])));
    s += part(P('p5c', 475, 'checkout', { ip: 0, label: 'app=checkout' }), KP(o(4, '@pod', ['4@label', '4@sign']))) + part(P('p5d', 854, 'stranger', { ip: 0, label: 'app=checkout', name: 'copy', grey: 1 }), KP(o(5, '@copy', ['5@copy', '5@same'], '6@deletes'))) + '</g>';
    s += X.term(o(3, 420, [], 6), { h: 200 }) + c(0, '$ kubectl rollout restart deployment/newsletter', o(3, Math.max(480, L(3, '@starts', 0)), ['3@starts'], 6)) + c(1, 'deployment.apps/newsletter restarted', o(3, '@again', [], 6)) + c(2, '$ kubectl run copy --image=nginx:1.28 --labels app=checkout', o(5, '@starts', ['5@starts'], 6)) + c(3, 'pod/copy created', o(5, '@copy', [], 6));
    s += t.chip(854, 366, 330, '$ kubectl delete pod copy', o(6, '@deletes', []));
    [['An address', 'changes', '@address', 0, 6], ['A label', 'can be copied', '@label', 0, 6], ['A name', 'that nobody can copy', '@name', 1, 7]].forEach(function (q, i) { var x = 96 + i * 372; s += X.sheet(x, 420, 344, 178, o(q[4], q[2], [q[4] + q[2]]), text(x + 28, 474, q[0], { s: 'font-size:28px;font-weight:700' }) + text(x + 28, 518, q[1], { s: 'font-size:24px' }) + (q[3] ? text(x + 28, 566, 'Alice looks for this', { c: 'k' }) : tx(x + 62, 568, 'no name', 23, '#8E3A26', 650) + k.xmark(x + 42, 560)), q[3] ? ['#EEF4FF', '#2F6FD8', 1] : 0); });
    return { s: s, dy: 0, go: each(7, function (n, mv) { X.shift('y5', n, mv, 3); var u = n === 3 ? L(3, '@again', 0) + 200 : 0; k.svPodTo('p5a', mv && n === 3, n < 4 ? 'R' : '.', n === 3 ? [[u + 500, '.']] : []); k.svPodTo('p5b', mv && n === 3, n > 3 ? 'R' : '.', n === 3 ? [[u + 950, 'R']] : []); k.svPodTo('p5c', false, 'R'); k.svPodTo('p5d', false, 'R'); }) };
  };
})();
