/* Steps 7 to 9: the operator, the DynaKube, and the two ways out of the cluster. The commands did not run against a cluster (notes, "To run"), so they have no output. The line with the state is the example of the documentation. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, D = k.tokd, BLUE = '#2F6FD8', GR = '#7FA487', RD = '#C07F6E', X = 96, SQ = '#8E3A26';

  S[7] = function () {
    k.dir = 'ticketline-report';
    var s = k.clus(104, 262, { on: 0, now: ['2@kubernetes'] }), Y = 104, P = function (n, i) { return k.spot(Y, n, i); }, p, W = [[0, 0, 'web'], [0, 1, 'checkout'], [1, 1, 'mail']], hole = function (n, i, o) { var q = P(n, i); return k.hole(q[0], q[1], 162, 92, '', o); };
    s += hole(0, 2, { on: 0, off: '4@installs' }) + hole(1, 2, { on: 0, off: '2@new' });
    W.forEach(function (r) { p = P(r[0], r[1]); s += k.podlet(p[0], p[1], r[2], { on: 0, off: '6@not', now: ['2@program'] }) + k.podlet(p[0], p[1], r[2], { on: 6, now: [], wait: '@not' }, { state: 'off' }); });
    p = P(1, 0); s += k.podlet(p[0], p[1], 'payments', { on: 0, off: '3@goes', now: ['2@program', '3@old'] }) + k.hole(p[0], p[1], 162, 92, 'gone', { on: 3, wait: '@goes' });
    p = P(1, 2); s += k.podlet(p[0], p[1], 'payments', { on: 2, off: '6@not', now: ['2@new'], wait: '@new' }, { state: 'fresh', head: 'New Pod' }) + k.podlet(p[0], p[1], 'payments', { on: 6, now: [], wait: '@not' }, { state: 'off' });
    p = P(0, 2); s += k.podlet(p[0], p[1], 'operator', { on: 4, now: ['4@operator', '5@operator'], wait: '@installs' }, { state: 'op', sign: 'dt-operator' });
    // the question, the logs that are lost
    s += t.who('Nina', 180, 580, 2, { on: 0, off: 3, now: ['1@nina'] }, {}, 0) + k.duo(310, 410, 420, 'Do all log lines come in?', 'Or do some of them get lost?', { on: 1, off: 3, now: ['1@all'], wait: '@do' }, C.BLUE[1]) + k.duo(310, 526, 420, 'A Pod', 'One program runs in it', { on: 2, off: 3, now: ['2@pod'], wait: '@program' }, BLUE) + k.duo(748, 526, 436, 'A new version', 'It gets new Pods', { on: 2, off: 3, now: ['2@version'], wait: '@version' }, '#3F8F5F');
    s += k.hole(646, 400, 534, 226, '', { on: 3, off: 4, wait: '@log' }) + part(text(670, 436, 'The log lines of the old Pod', B), KP({ on: 3, off: 4, wait: '@log' }));
    ['ERROR order 42958: bank: no answer', 'INFO  order 42959: paid', 'INFO  order 42960: paid'].forEach(function (r, i) { s += '<g id="f7' + i + '">' + part('<text class="mono" xml:space="preserve" x="670" y="' + (484 + i * 38) + '" style="font-size:20px">' + r + '</text>', KP({ on: 3, off: 4, now: [], wait: '@log' })) + '</g>'; });
    s += part(text(670, 608, 'Gone with the Pod', { s: 'font-weight:700;fill:' + SQ }), KP({ on: 3, off: 4, wait: '@too' })) + k.duo(X, 400, 520, 'When an old Pod goes', 'Its log lines go too', { on: 3, off: 4, now: ['3@old'], wait: 0 }, RD, {}, { on: 3, off: 4, wait: '@log' }) + k.duo(X, 528, 520, 'Something must send them out', 'Before the Pod goes', { on: 3, off: 4, now: ['3@send'], wait: '@something' }, GR, {}, { on: 3, off: 4, wait: '@before' });
    // the operator and its command
    s += k.duoI('dt-operator', X, 392, 536, 'Dynatrace Operator', 'A program that runs in the cluster', { on: 4, off: 6, now: ['4@dynatrace', '5@operator'], wait: '@dynatrace' }, {}, { on: 5, off: 6, wait: '@program' }) + k.duo(648, 392, 536, 'It installs a different tool', 'And it looks after this tool', { on: 5, off: 6, now: ['5@installs'], wait: '@installs' }, BLUE, {}, { on: 5, off: 6, wait: '@looks' });
    s += t.who('Nina', 180, 640, 1.5, { on: 4, off: 6, now: ['4@nina'], wait: 0 }, {}, 0) + k.duo(290, 520, 342, 'Nina installs it', 'For this one job', { on: 4, off: 6, now: [], wait: '@nina' }, C.BLUE[1]) + k.duo(648, 520, 536, 'The other tool here', 'The programs that collect the data', { on: 5, off: 6, now: [], wait: '@tool' }, C.BLUE[1]);
    s += t.term(X, 394, 716, 176, 'Terminal', { on: 6, now: ['6@command'], wait: 0 }) + ['$ helm install dynatrace-operator \\', '  oci://public.ecr.aws/dynatrace/dynatrace-operator \\', '  --namespace dynatrace --create-namespace'].map(function (r, i) { return t.cmd(X + 12, 466 + i * 36, 692, r, { on: 6, now: [], wait: '@command' }); }).join('');
    s += k.duoI('helm', 832, 394, 352, 'Helm', 'It installs the operator', { on: 6, now: ['6@helm'], wait: '@helm' }) + k.duo(832, 512, 352, 'Grey: not watched yet', 'The four Pods of the shop', { on: 6, now: ['6@shop'], wait: '@not' }, '#9AA7BE');
    return { s: s, dy: 0, go: k.ev(6, function (n, mv) { [0, 1, 2].forEach(function (i) { var d = [700 - 670, 274 - 484 - i * 38], a; if (n === 3 && mv) { a = L(3, '@log', 0) + i * 200; k.fly('f7' + i, mv, [[0, d, 0], [a, d, 0], [a + 160, d, 1, 'cubic-bezier(.45,0,.2,1)'], [a + 900, [0, 0], 1], [a + 2400, [0, 0], 1], [a + 2900, [0, 0], .45]]); } else k.fly('f7' + i, false, [[0, [0, 0], .45]]); }); }) };
  };

  S[8] = function () {
    k.dir = 'ticketline-report';
    var s = '', w = 740, RX = 856, rw = 328, y = function (i) { return 176 + i * 34; }, F = [[4, 'kind: ' + D.s('DynaKube'), ['2@dynakube']], [9, '  apiUrl: ' + D.s('https://ENVIRONMENTID.live.dynatrace.com/api'), ['3@address']], [10, '  tokens: ' + D.s('dynakube'), ['3@secret']], [11, '  oneAgent:', ['4@requests']], [12, '    applicationMonitoring:', ['4@requests']], [16, '  logMonitoring: {}', ['4@log']]], AT = ['@name', '@address', '@name', '@requests', '@requests', '@log'];
    s += t.ide(X, 104, w, 268, 'dynakube.yaml', { on: 2, now: ['2@file'], wait: '@order' }, 'the important lines') + F.map(function (r, i) { return t.src(X + 12, y(i), w - 24, r[0], r[1], { on: i > 2 ? 4 : i ? 3 : 2, now: r[2], wait: AT[i] }); }).join('');
    // two servers with their programs
    s += k.rackAt(RX, 104, rw, 254, 'Server 1', { on: 0, now: [] }) + k.rackAt(RX, 376, rw, 254, 'Server 2', { on: 0, now: [] });
    s += k.item(RX + 18, 158, rw - 36, 76, 'dt-operator', 'Operator', { on: 0, now: ['1@operator', '5@operator'] }, { fill: '#DCE8FC', edge: '#2F5FD0', sub: '&#160;' }) + part(text(RX + 78, 220, 'waits for an order', { c: 'k', s: 'font-size:21px' }), KP({ on: 1, off: '5@operator', wait: '@waits' })) + part(text(RX + 78, 220, 'has its order', { s: 'font-size:21px;fill:#1F5B3E;font-weight:600' }), KP({ on: 5, wait: '@operator' }));
    [[250, 'log', 'Log program', 'one on each server'], [522, 'log', 'Log program', 'one on each server'], [430, 'activegate', 'ActiveGate', 'the door to Dynatrace']].forEach(function (r, i) { s += k.hole(RX + 18, r[0], rw - 36, 76, 'missing', { on: 1, off: '5@starts' }) + k.item(RX + 18, r[0], rw - 36, 76, r[1], r[2], { on: 5, now: i === 0 ? ['5@programs'] : [], wait: L(5, '@starts', 0) + i * 300 }, { fill: '#E6F4EA', edge: '#3F8F5F', sub: r[3] }); });
    s += t.who('Nina', 220, 470, 2.6, { on: 0, off: '2@order', now: [] }, {}, 0) + k.duo(400, 310, 420, 'What do you want to see?', 'The operator needs an order', { on: 1, off: '2@order', now: ['1@what'], wait: '@what' }, BLUE);
    s += k.duo(X, 402, 740, 'DynaKube: the order', 'A file for the operator', { on: 2, off: 3, now: ['2@name'], wait: '@name' }, BLUE);
    [['cloud', 'Where to?', 'Your own address', 3, '@address', 0, 0], ['secret', 'With which key?', 'It stands in a secret', 3, '@secret', 1, 0], ['trace', 'The requests', 'Under oneAgent', 4, '@requests', 0, 1], ['log', 'The log lines', 'Under logMonitoring', 4, '@log', 1, 1]].forEach(function (r) { s += k.duoI(r[0], X + r[5] * 376, 402 + r[6] * 116, 364, r[1], r[2], { on: r[3], off: 5, now: [r[3] + r[4]], wait: r[4] }); });
    s += t.term(X, 392, w, 196, 'Terminal', { on: 5, now: [], wait: 0 }) + t.cmd(X + 12, 462, w - 24, '$ kubectl apply -f dynakube.yaml', { on: 5, now: ['5@applies'], wait: 0 }) + t.cmd(X + 12, 498, w - 24, '$ kubectl -n dynatrace get dynakube', { on: 6, now: ['6@asks'], wait: 0 }) + t.cmd(X + 12, 532, w - 24, 'NAME      ...  STATUS   AGE', { on: 6, now: [], wait: '@state' }) + t.cmd(X + 12, 564, w - 24, 'dynakube  ...  Running  45s', { on: 6, now: ['6@running'], wait: '@say' });
    s += part(text(X + w, 622, 'Example from the documentation', { a: 'end', c: 'k' }), KP({ on: 6, wait: '@state' }));
    return { s: s, dy: 0 };
  };

  S[9] = function () {
    k.dir = 'ticketline-report';
    var s = '', w = 660, RX = 880, rw = 304;
    s += k.rackAt(X, 104, w, 372, 'Server 2', { on: 0, now: ['1@server'] }) + k.dyna(RX, 104, rw, 372, { on: 0, now: ['2@dynatrace'] }, 'Dynatrace');
    // the old Pod and the new one
    var pod = function (id, o, fresh) { return '<g id="' + id + '">' + part(k.podOpen(118, 156, 300, 218, fresh ? 'New Pod' : 'Pod', { state: fresh ? 'new' : 0 }), KP(o)) + '</g>'; };
    s += pod('p9a', { on: 0, off: '6@again', now: [] }) + pod('p9b', { on: 6, now: [], wait: '@new' }, 1);
    s += k.item(134, 294, 268, 62, 'tl-payments', 'payments', { on: 0, off: '6@again', now: ['1@log'] }) + k.item(134, 294, 268, 62, 'tl-payments', 'payments', { on: 6, now: ['6@payments'], wait: '@new' });
    s += k.hole(134, 216, 268, 62, 'OneAgent?', { on: 4, off: '6@again', wait: '@inside' }) + k.item(134, 216, 268, 62, 'oneagent', 'OneAgent', { on: 6, now: ['6@agent'], wait: L(6, '@new', 0) + 200 }, { fill: '#DCE8FC', edge: '#2F5FD0' });
    // the log file, the program that reads it
    s += k.item(486, 288, 246, 74, 'document', 'Log file', { on: 2, now: ['2@write'], wait: '@write' }, { sub: 'on the server' }) + t.ar('M410,325 H470', [482, 325], { on: 2, now: [], wait: '@write' }, BLUE, { w: 4 });
    s += k.item(486, 394, 246, 62, 'log', 'Log program', { on: 1, now: ['1@program', '2@reads'], wait: '@program' }, { fill: '#E6F4EA', edge: '#3F8F5F' }) + t.ar('M609,366 V378', [609, 391], { on: 2, now: [], wait: '@reads' }, BLUE, { a: 90, w: 4 }) + t.ar('M738,425 H' + (RX + 2), [RX + 14, 425], { on: 2, now: [], wait: '@sends' }, BLUE, { w: 5, k: 1.2 });
    s += k.hole(RX + 20, 394, rw - 40, 62, 'no log lines yet', { on: 0, off: '2@sends' }) + k.item(RX + 20, 394, rw - 40, 62, 'log', 'Log lines', { on: 2, now: ['2@line'], wait: '@sends+500' }) + k.hole(RX + 20, 216, rw - 40, 62, 'no requests yet', { on: 4, off: '6@agent', wait: '@requests' }) + k.item(RX + 20, 216, rw - 40, 62, 'trace', 'Requests', { on: 6, now: [], wait: '@agent' }) + t.ar('M408,247 H' + (RX + 2), [RX + 14, 247], { on: 6, now: [], wait: '@agent' }, '#8460A8', { w: 5, k: 1.2 }) + k.dot('d9a', 0, 'log') + k.dot('d9b', 0, 'log') + k.dot('d9c', 0, 'trace');
    // below: the line and its labels
    s += k.duo(X, 502, 532, 'The log lines: easy', 'One small program on each server', { on: 1, off: 3, now: ['1@one'], wait: '@log' }, GR, {}, { on: 1, off: 3, wait: '@one' }) + k.duo(652, 502, 532, 'It reads the lines of all containers', 'And sends each one to Dynatrace', { on: 2, off: 3, now: [], wait: '@reads' }, BLUE, {}, { on: 2, off: 3, wait: '@sends' });
    s += t.paper(X, 496, 1088, 144, 0, '#8793AC', { on: 3, off: 4, now: [], wait: 0 }) + part('<text class="mono" x="122" y="546" style="font-size:22px">' + k.logText2('ERROR order 42958: bank: no answer in 10 s') + '</text>', KP({ on: 3, off: 4 }));
    [['The cluster', '@cluster', 122, '#2B4FA6'], ['The Pod', '@pod', 300, '#326CE5'], ['The workload: payments', '@part', 444, '#7A5FB4']].forEach(function (r) { var q = k.label2(0, 0, r[0], r[3]); s += part('<g transform="translate(' + r[2] + ' 574) scale(1.18)">' + q.s + '</g>', KP({ on: 3, off: 4, now: [], wait: r[1] })); });
    s += part(text(1160, 598, 'The labels come on the way', { a: 'end', c: 'k' }), KP({ on: 3, off: 4, wait: '@labels' }));
    s += k.duoI('oneagent', X, 502, 532, 'OneAgent sees the requests', 'It must sit inside the program', { on: 4, off: 6, now: ['4@oneagent'], wait: '@oneagent' }, {}, { on: 4, off: 6, wait: '@inside' }) + k.duo(652, 502, 532, 'This Pod started before', 'Only a new Pod gets the agent', { on: 5, off: 6, now: ['5@only'], wait: '@only' }, RD, {}, { on: 5, off: 6, wait: '@new' });
    s += t.term(X, 494, 930, 132, 'Terminal', { on: 6, now: [], wait: 0 }) + t.cmd(X + 12, 564, 906, '$ kubectl label namespace shop monitoring=dynatrace', { on: 6, now: ['6@label'], wait: '@gives' }) + t.cmd(X + 12, 600, 906, '$ kubectl -n shop rollout restart deployment payments', { on: 6, now: ['6@starts'], wait: '@starts' });
    s += k.big(1038, 494, 146, 132, 'New Pod', '', { on: 6, now: [], wait: '@have' }) + k.ok22(1111, 580, { on: 6, now: [], wait: '@have' });
    return { s: s, dy: 0, go: k.ev(6, function (n, mv) { ['a', 'b', 'c'].forEach(function (q) { k.see('d9' + q, 0); }); if (!mv) return; if (n === 2) { k.along('d9a', 'M402,325 H609 V425', mv, L(2, '@reads', 0) - 200, 900); k.along('d9b', 'M736,425 H' + (RX + 40), mv, L(2, '@sends', 0) + 100, 900); } if (n === 6) k.along('d9c', 'M402,247 H' + (RX + 40), mv, L(6, '@agent', 0) + 100, 900); }) };
  };
})();
