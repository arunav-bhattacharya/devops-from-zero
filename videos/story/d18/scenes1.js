/* Steps 2 to 4: the price rule and the two servers, then the comparison: the sign on the door, and the fingerprint. All lines of the terminals are from redo/brief/runs/d18/film1.log. */
(function () {
  // a lone dot with a line under it looks like another sign, and the dot of docker build is important here
  Object.keys(KIT.LINES).forEach(function (q) { KIT.LINES[q] = KIT.LINES[q].replace(' text-decoration="underline">.</tspan>', '>.</tspan>'); });
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, each = k.each, D = k.tokd, W = k.W18, BLUE = '#2F6FD8';

  S[2] = function () {
    var s = '', off = '5@started', A, Z, i;
    s += t.who('Nina', 146, 182, .96, { on: 0, off: off, now: ['1@nina'] }, {}, 0) + k.duoI('nailbox', 232, 100, 408, 'Nina', 'The developer of Nailbox', { on: 1, off: off, now: ['1@nina'], wait: '@nina' }, {}, { on: 1, off: off, wait: '@developer' });
    s += k.duoI('database', 664, 100, 520, 'No database for the price', 'The price is a rule in the code', { on: 2, off: off, now: ['2@database'], wait: '@database' }, {}, { on: 2, off: off, wait: '@rule' });
    // the file, and the sum of each day
    s += t.ide(96, 226, 544, 222, 'price.py', { on: 0, off: off, now: ['2@code'] }) + t.src(108, 300, 520, 1, 'OFFER = ' + D.n('20'), { on: 0, off: '4@smaller', now: ['3@offer'] }) + t.src(108, 300, 520, 1, 'OFFER = ' + D.n('10'), { on: 4, off: off, now: ['4@offer'], wait: '@smaller' });
    s += t.src(108, 333, 520, 2, '', { on: 0, off: off }) + t.src(108, 366, 520, 3, D.k('def') + ' ' + D.f('price') + '(list_price):', { on: 0, off: off, now: ['2@rule'] }) + t.src(108, 399, 520, 4, '    ' + D.k('return') + ' list_price - OFFER', { on: 0, off: off, now: ['2@rule'] });
    [['Before', '20', '79', 3, '@ninety', '@offer', '@twenty'], ['Thursday', '10', '89', 4, '@thursday', '@smaller', '@ten']].forEach(function (q, i) { var x = 664 + i * 268, n = q[3];
      s += part('<rect class="hl" x="' + (x - 7) + '" y="219" width="266" height="236" rx="19"/><rect class="sheet" x="' + x + '" y="226" width="252" height="222" rx="12"/>' + text(x + 22, 262, q[0], B) + text(x + 22, 306, 'List price') + text(x + 230, 306, '99', { a: 'end', s: 'font-size:27px;font-weight:650' }), KP({ on: n, off: off, now: [n + q[4]], wait: q[4] }));
      s += part(text(x + 22, 346, 'Offer') + text(x + 230, 346, '- ' + q[1], { a: 'end', s: 'font-size:27px;font-weight:650' }), KP({ on: n, off: off, wait: q[5] })) + part('<path d="M' + (x + 22) + ',364 h208" stroke="#A9B9D6" stroke-width="2"/><rect class="own" x="' + (x + 14) + '" y="378" width="224" height="56" rx="10" fill="' + k.IMG[q[2]] + '"/><text class="own" x="' + (x + 126) + '" y="417" text-anchor="middle" style="font-size:32px;font-weight:700;fill:#fff">' + q[2] + ' euros</text>', KP({ on: n, off: off, now: [], wait: q[6] })); });
    // the new image goes from the laptop to the registry of the shop
    s += part(k.known('laptop', 158, 552, 88) + text(158, 628, 'Laptop', { a: 'middle', s: 'font-size:22px;font-weight:600' }), KP({ on: 4, off: off, now: [], wait: '@image' })) + t.ar('M216,552 H640', [652, 552], { on: 4, off: off, now: [], wait: '@image' }, NAVY) + k.store('', 664, 472, 520, 174, 'Registry of the shop', { on: 4, off: off, now: [], wait: '@image' }) + '<g id="g2p">' + part(k.imgD(690, 530, 104, 96, 89) + k.tagD(808, 560, 'nailbox:latest'), KP({ on: 4, off: off, now: [], wait: '@image' })) + '</g>';
    // the big picture for the first time: the registry in the middle, the two servers at the right
    var app = function (n) { var q = W.in(n).run; return k.nbCrate(q[0] - 119, q[1], q[2] + 114, q[3], 'nailbox', 'nailbox') + k.nbApp(q[0] + 21, q[1] + 100, 'The shop', 'nailbox', 76); };
    s += k.server18(1, { on: 5, now: ['5@one', '6@servers', '8@load'], wait: '@started' }) + k.server18(2, { on: 5, now: ['5@two', '6@servers', '8@load'], wait: '@new' });
    [1, 2].forEach(function (n) { s += part(app(n), KP({ on: 5, off: '7@' + (n === 1 ? 'seventy' : 'eighty'), now: [], wait: n === 1 ? '@one' : '@two' })); var q = W.in(n).run; s += part(k.runD(q[0] - 119, q[1], q[2] + 114, q[3], n === 1 ? 79 : 89, { fs: 56 }), KP({ on: 7, now: [], wait: n === 1 ? '@seventy' : '@eighty' })); });
    s += t.who('Nina', 164, 418, 1.35, { on: 5, off: 6, wait: '@started' }, {}, 0) + k.duoI('server', 318, 183, 484, 'Server 1', 'She starts the shop again', { on: 5, off: 6, now: ['5@one'], wait: '@started' }, {}, { on: 5, off: 6, wait: '@again' }) + k.duoI('server', 318, 465, 484, 'Server 2', 'A new server, since Thursday', { on: 5, off: 6, now: ['5@new'], wait: '@new' }, {}, { on: 5, off: 6, wait: '@two' });
    s += t.ar('M164,290 V230 H296', [308, 230], { on: 5, off: 6, now: [], wait: '@started' }, NAVY) + t.ar('M164,452 V512 H296', [308, 512], { on: 5, off: 6, now: [], wait: '@new' }, NAVY);
    // the question on both servers
    k.shell = 'bash'; k.dir = 'nailbox'; [1, 2].forEach(function (n) { var T = k.tt(96, W['S' + n][1], 732, 268, 'Server ' + n, { on: 6, off: 8, wait: 0 }, 34, 74), d = n === 2 ? 350 : 0, u = L(6, '@asks', 0);
      s += T.s + T.idle('6@asks', 6) + T.l(0, '$ docker ps', { on: 6, off: 8, now: ['6@asks'], wait: '@asks' }) + T.l(1, 'IMAGE                                     STATUS', { on: 6, off: 8, wait: '@which' }) + T.l(2, 'registry.nailbox.example/' + '<tspan fill="#8FC1FF" font-weight="700">nailbox:latest</tspan>   Up 4 seconds', { on: 6, off: 8, now: ['6@name'], wait: '@image' });
      s += T.l(3, '$ curl localhost:8000', { on: 7, off: 8, now: ['7@asks'], wait: '@asks' }) + T.l(4, 'Drill: ' + (n === 1 ? 79 : 89) + ' euros', { on: 7, off: 8, now: [n === 1 ? '7@seventy' : '7@eighty'], wait: n === 1 ? '@seventy' : '@eighty' }); }); k.shell = 'zsh';
    // the load balancer
    s += k.nbPhone(96, 170, 262, 400, { on: 8, now: ['8@alice'], wait: 0 }, [['Drill', '79', { on: 8, wait: '@one' }], ['Drill', '89', { on: 8, wait: '@both' }]]);
    s += part('<rect class="hl" x="473" y="289" width="254" height="164" rx="21"/><rect class="sheet" x="480" y="296" width="240" height="150" rx="14"/>' + k.known('load-balancer', 600, 346, 64) + text(600, 416, 'Load balancer', { a: 'middle', s: 'font-size:25px;font-weight:650' }), KP({ on: 8, now: ['8@load'], wait: 0 }));
    s += t.ar('M372,371 H460', [472, 371], { on: 8, now: [], wait: '@request' }, NAVY) + t.ar('M728,344 H776 V230 H830', [842, 230], { on: 8, now: [], wait: '@sends' }, NAVY) + t.ar('M728,398 H776 V512 H830', [842, 512], { on: 8, now: [], wait: '@sends' }, NAVY) + t.txt(600, 502, 'One name, two prices', { on: 8, wait: '@both' }, { a: 'middle', s: 'font-size:28px;font-weight:700' }) + k.dot('r2a', BLUE) + k.dot('r2b', BLUE);
    return { s: s, dy: 0, go: each(8, function (n, mv) {
      k.go('g2p', false, [[0, [0, 0], 1]]); if (mv && n === 4) { var u = L(4, '@image', 0), F = [-520, 0]; k.go('g2p', mv, [[0, F, 1], [u + 300, F, 1], [u + 1500, [0, 0], 1]]); }
      var v = n === 8 ? L(8, '@sends', 0) : 0; k.along('r2a', 'M372,371 H470 M728,344 H776 V230 H842'.replace(' M728,344', ' H728 V344'), n === 8 && mv, v + 300, 1100); k.along('r2b', 'M372,371 H728 V398 H776 V512 H842', n === 8 && mv, v + 1700, 1100); }) };
  };

  // step 3: one door, one sign, two persons
  S[3] = function () {
    var c = [372, 498], s = '', X = 694, RW = 490, sign = k.at(c, 9, 38, 125), dr = function (o, f) { return part(k.draw('D18Office', c[0], c[1], k.F, f), KP(Object.assign({ now: [] }, o))); };
    s += part(k.under(c[0], c[1], 92, 38, k.F), KP({ on: 0, now: ['1@office'] }));
    s += dr({ on: 0 }, {}) + '<g id="o3a">' + dr({ on: 2, wait: 0 }, { open: 1, who: Object.assign({ mood: 'gentle' }, k.M1) }) + '</g><g id="o3b">' + dr({ on: 3, wait: 0 }, { open: 1, who: Object.assign({ mood: 'gentle' }, k.M2) }) + '</g>';
    s += part('<rect class="hl" x="' + (sign[0] - 81) + '" y="' + (sign[1] - 29) + '" width="162" height="58" rx="12"/><rect class="own" x="' + (sign[0] - 74) + '" y="' + (sign[1] - 22) + '" width="148" height="44" rx="6" fill="#F7F9FC" stroke="#46536E" stroke-width="2"/><text class="own" x="' + sign[0] + '" y="' + (sign[1] + 9) + '" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#1F2A44">Manager</text>', KP({ on: 0, now: ['1@sign', '3@sign', '5@sign'] }));
    s += k.man('you3', Object.assign({ pose: 'raise' }, k.YOU), k.at(c, -50, 6), { on: 2, now: ['2@you', '4@you'], wait: '@you' }, k.F * .98) + part(k.label(k.at(c, -50, 6)[0] - 10, 622, 'You'), KP({ on: 2, now: [], wait: '@you' }));
    s += part(k.bubble(sign[0] + 88, 100, '“79 euros”', sign[0] + 40), KP({ on: 2, off: 3, now: [], wait: '@seventy' })) + part(k.bubble(sign[0] + 88, 100, '“89 euros”', sign[0] + 40), KP({ on: 4, now: [], wait: '@eighty' }));
    s += k.duoI('schedule', X, 100, RW, 'Monday', 'The person says 79', { on: 2, now: ['2@monday'], wait: '@monday' }, {}, { on: 2, wait: '@seventy' }) + k.duoI('schedule', X, 212, RW, 'Thursday', 'A new person', { on: 3, now: ['3@thursday'], wait: '@thursday' }, {}, { on: 3, off: '4@answer', wait: '@person' }) + t.txt(X + 94, 285, 'The new person says 89', { on: 4, wait: '@eighty' }, { c: 'k' });
    s += k.duo(X, 324, RW, 'The sign on the door', 'Still the same', { on: 3, now: ['3@sign'], wait: '@sign' }, '#8DA3C4', {}, { on: 3, wait: '@same' });
    s += k.duo(X, 436, RW, 'The sign names the office', 'It does not name the person', { on: 5, now: ['5@names'], wait: '@names' }, '#8DA3C4', {}, { on: 5, wait: '@person' });
    s += part('<rect class="own" x="' + X + '" y="548" width="' + RW + '" height="94" rx="10" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + text(X + 94, 587, 'The person from Monday', B) + text(X + 94, 621, 'How do you find exactly this one?', { c: 'k' }) + k.known('person', X + 49, 595, 58), KP({ on: 6, now: [], wait: '@find' }));
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      k.see('o3a', n === 2 ? 1 : 0); k.see('o3b', n >= 3 ? 1 : 0); if (!mv) return;
      if (n === 2) k.fade('o3a', mv, L(2, '@person', 0) - 300, 1, 240); if (n === 3) k.fade('o3b', mv, L(3, '@new', 0), 1, 240);
      if (n === 4) { var u = L(4, '@answer', 0); k.fly('o3b', mv, [[0, [0, 0], 1], [200, [0, 0], 1], [440, [0, 0], 0], [Math.max(u, 900), [0, 0], 0], [Math.max(u, 900) + 240, [0, 0], 1]]); } }) };
  };

  // step 4: the two persons, the sign that moves, two fingerprints
  S[4] = function () {
    var s = '', P1 = 226, P2 = 536, FY = 366, Z = 2.2, X = 760, RW = 424, card = function (x, w, o) { return part('<rect class="hl" x="' + (x - 97) + '" y="399" width="194" height="244" rx="21"/><rect class="sheet" x="' + (x - 90) + '" y="406" width="180" height="230" rx="14"/>' + k.printD(x, 502, 150, w, k.IMG[w === 1 ? 79 : 89]) + text(x, 614, 'Fingerprint', { a: 'middle', s: 'font-size:23px;font-weight:650' }), KP(o)); };
    s += k.man('m4a', k.M1, [P1, FY], { on: 0, now: ['4@person', '1@person'] }, Z) + k.man('m4b', k.M2, [P2, FY], { on: 0, now: ['2@new', '4@new', '6@face'] }, Z);
    s += t.txt(P1 + 62, 262, 'Monday', { on: 0 }, B) + t.txt(P2 + 62, 262, 'Thursday', { on: 0 }, B);
    s += part('<g id="sg4"><rect class="hl" x="' + (P1 - 81) + '" y="89" width="162" height="60" rx="13"/><rect class="own" x="' + (P1 - 74) + '" y="96" width="148" height="46" rx="6" fill="#F7F9FC" stroke="#46536E" stroke-width="2"/><text class="own" x="' + P1 + '" y="128" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#1F2A44">Manager</text></g>', KP({ on: 0, now: ['2@sign', '3@sign'] }));
    s += card(P1, 1, { on: 1, off: '6@images', now: ['1@fingerprint', '2@fingerprint', '5@fingerprint'], wait: '@fingerprint' }) + card(P2, 2, { on: 2, off: '6@images', now: ['2@fingerprint', '5@fingerprint'], wait: '@fingerprint' });
    s += k.duoI('person', X, 324, RW, 'It belongs to one person', 'It cannot move', { on: 1, off: 3, now: ['1@belongs'], wait: '@belongs' }, {}, { on: 2, off: 3, wait: '@cannot' });
    s += k.duoI('tag', X, 100, RW, 'The sign on the door', 'The tag: latest', { on: 3, now: ['3@tag'], wait: '@tag' }) + k.duoI('image', X, 236, RW, 'The person behind the door', 'The image', { on: 4, now: ['4@image'], wait: '@image' }) + k.duoI('cloud', X, 372, RW, 'A new person, the old sign', 'A push with the same tag', { on: 4, now: ['4@push'], wait: '@push' }) + k.duoI('digest', X, 508, RW, 'The fingerprint', 'The digest', { on: 5, now: ['5@digest'], wait: '@digest' });
    [P1, P2].forEach(function (x, i) { s += part('<g class="own"><rect x="' + (x - 90) + '" y="414" width="180" height="150" rx="12" fill="' + k.twoTone('#9AA5B8') + '"/><path d="M' + (x - 90) + ',456 h180 M' + x + ',414 v42" stroke="#6E7B94" stroke-width="2.400"/></g>' + k.tagD(x - k.tagW('latest') / 2, 492, 'latest') + text(x, 594, 'Closed image', { a: 'middle', s: 'font-size:23px;font-weight:650' }), KP({ on: 6, now: ['6@images'], wait: '@images' })); });
    s += part('<g class="own"><path d="M' + ((P1 + P2) / 2 - 20) + ',478 h40 M' + ((P1 + P2) / 2 - 20) + ',496 h40" stroke="#1F2A44" stroke-width="6" stroke-linecap="round"/></g>', KP({ on: 6, now: [], wait: '@equal' })) + t.txt((P1 + P2) / 2, 634, 'They look equal', { on: 6, wait: '@equal' }, { a: 'middle', s: 'font-size:25px;font-weight:700' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { var T = [P2 - P1, 0]; if (n < 2) k.go('sg4', false, [[0, [0, 0], 1]]); else if (n === 2 && mv) { var u = L(2, '@move', 0); k.go('sg4', mv, [[0, [0, 0], 1], [u, [0, 0], 1], [u + 1000, T, 1]]); } else k.go('sg4', false, [[0, T, 1]]); }) };
  };
})();
