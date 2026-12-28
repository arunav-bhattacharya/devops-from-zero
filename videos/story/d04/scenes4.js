/* Steps 17 to 23: why it was only a warning, the lines around the line, the first good payment, the search in one picture, when to use what, the rules, and the night again. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = 'cubic-bezier(.45,0,.2,1)', BLUE = '#2F6FD8', AMB = '#C98A2B', GREY = '#7C879C', BAD = '#B4553F', GOOD = '#3F8F5F', D = '2026-11-27 ', RED = 'font-weight:650;fill:#8E3A26', GRN = 'font-weight:650;fill:#2F7D55', BIG = 'font-size:28px;font-weight:650';
  var code = function (x, y, z, list) { return '<text class="mono own" xml:space="preserve" x="' + x + '" y="' + y + '" style="font-size:' + z + 'px;fill:#F1F3F6">' + list.map(function (q) { return '<tspan fill="' + q[1] + '">' + q[0] + '</tspan>'; }).join('') + '</text>'; }, dark = function (x, y, w, h) { return '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#15171A"/>'; };

  // step 17: the rule of the service; one amber point and then only grey ones
  S[17] = function () {
    var s = '', X = 96, W = 1088, i, TY = 566, tx = function (m) { return X + 60 + (W - 120) * m / 132; };
    s += part('<rect class="hl" x="' + (X - 7) + '" y="101" width="' + (W + 14) + '" height="78" rx="19"/>' + dark(X, 108, W, 64) + code(X + 24, 149, 25, [['22:00:03 ', '#A9B4C6'], ['WARN', '#F2BD62'], [' payments ', '#A9B4C6'], ['bank login refused: key expired', '#F1F3F6']]), KP({ on: 0, now: [] })) + part('<rect class="own" x="' + (X + 24 + 9 * 15 - 9) + '" y="120" width="78" height="40" rx="9" fill="none" stroke="#F2BD62" stroke-width="3.400"/>', KP({ on: 1, now: [], wait: '@warning' }));
    s += t.txt(X + W - 26, 149, 'Not an error', { on: 1, wait: '@error' }, { a: 'end', s: 'font-size:24px;font-weight:650;fill:#F2BD62' });
    [['The bank refuses the login', 2, '@refuses'], ['Stop all payments', 2, '@stops'], ['Write one warning', 4, '@wrote']].forEach(function (q, j) { var x = X + j * 370; s += k.card(x, 200, 348, 74, text(x + 62, 245, q[0], { s: 'font-size:22px;font-weight:650' }), { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + k.num(x + 34, 237, j + 1, { on: q[1], wait: q[2] }); });
    s += k.card(X, 200, W, 74, text(X + 28, 246, 'The developer made a rule', B), { on: 1, off: 2, now: [], wait: '@developer' });
    // no question again and again
    s += k.duoI('bookshop', X, 318, 316, 'Payment service', 'Stops asking', { on: 2, off: 6, now: ['3@it'], wait: '@service' }, {}, { on: 3, off: 6, wait: '@does' }) + k.duoI('d4bank', X + 772, 318, 316, 'The bank', 'Refuses the key', { on: 2, off: 6, now: [], wait: '@bank' }, {}, { on: 2, off: 6, wait: '@refuses' });
    s += t.ar('M' + (X + 326) + ',330 H' + (X + 748), [X + 760, 330], { on: 2, off: 6, wait: '@login' }, NAVY, { w: 3.2, k: 1.2 }) + t.txt(X + 543, 316, 'One question, with the old key', { on: 2, off: 6, wait: '@login' }, { a: 'middle', s: 'font-size:22px;font-weight:600' });
    [0, 1, 2].forEach(function (j) { var y = 356 + j * 26; s += t.ar('M' + (X + 326) + ',' + y + ' H' + (X + 748), [X + 760, y], { on: 3, off: 6, wait: L(3, '@again', 0) + j * 170 }, '#A9B5CD', { w: 2.600, dash: 1 }) + part('<circle class="own" cx="' + (X + 543) + '" cy="' + y + '" r="15" fill="#fff"/><circle class="own" cx="' + (X + 543) + '" cy="' + y + '" r="11" fill="#8794AE"/><path class="own" d="M' + (X + 539) + ',' + (y - 4) + ' l8,8 m0,-8 l-8,8" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/>', KP({ on: 3, off: 6, now: [], wait: L(3, '@again', 0) + 200 + j * 170 })); });
    // two hours of lines
    s += k.card(X, 448, W, 180, '<path class="own" d="M' + tx(0) + ',' + TY + ' H' + tx(132) + '" stroke="#CBD5E4" stroke-width="6" stroke-linecap="round"/>' + text(tx(0), 612, '22:00', { a: 'middle', c: 'k', s: 'font-size:22px' }) + text(tx(132), 612, '00:12', { a: 'middle', c: 'k', s: 'font-size:22px' }), { on: 4, now: [], wait: '@wrote' });
    s += part('<circle class="own" cx="' + tx(0) + '" cy="' + TY + '" r="15" fill="#fff"/><circle class="own" cx="' + tx(0) + '" cy="' + TY + '" r="12" fill="' + AMB + '"/>' , KP({ on: 4, now: [], wait: '@wrote' })) + t.txt(X + 28, 496, 'One warning', { on: 4, wait: '@warning' }, { s: 'font-weight:650;fill:#8A5A10' });
    for (i = 1; i < 42; i++) s += part('<circle class="own" cx="' + tx(i * 3.1 + 2) + '" cy="' + TY + '" r="8" fill="#9AA7BC"/>', KP({ on: 5, now: [], wait: L(5, '@normal', 0) + i * 45 }));
    s += t.txt(X + 340, 496, 'order=... not started', { on: 5, wait: '@orders' }, { c: 'k' }) + t.txt(X + 620, 496, 'health check ok', { on: 5, wait: '@health' }, { c: 'k' }) + t.txt(X + W - 28, 496, 'No red point', { on: 5, wait: '@ok' }, { a: 'end', s: 'font-weight:650' });
    s += t.txt(tx(0) + 60, 612, 'The reason was here all the time', { on: 7, wait: '@reason' }, B) + t.txt(tx(132) - 60, 612, 'But nobody asked', { on: 7, wait: '@nobody' }, { a: 'end', s: RED });
    s += k.duoI('d4event', X, 314, 532, 'The health check asks', 'Do you still run? Yes, so: OK', { on: 6, now: ['6@asks'], wait: '@health' }, { c: 'k' }, { on: 6, wait: '@run' }) + k.duoI('d4card', X + 556, 314, 532, 'It does not ask', 'Can the customers pay?', { on: 6, now: ['6@pay'], wait: '@not' }, { s: 'font-weight:650;fill:#8E3A26' }, { on: 6, wait: '@customers' });
    return { s: s, dy: 6 };
  };

  // step 18: two lines before, two lines after
  S[18] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 1088, a = X + 12, w = W - 24, y = function (i) { return 180 + i * 38; };
    s += t.term(X, 112, W, 284, 'Terminal', { on: 0, now: [] });
    s += part(k.promptOnly(a, y(0), 1), KP({ on: 0, off: '2@option', now: [] })) + t.cmd(a, y(0), w, "$ grep -C 2 'key expired' payments.log", { on: 2, now: ['2@option', '2@capital'], wait: '@option' });
    ['22:00:01 INFO payments order=5508 paid: 19.95 EUR', '22:00:02 INFO payments order=5509 received: 18.50 EUR', '22:00:03 WARN payments bank login refused: key expired', '22:00:03 INFO payments all payments stopped', '22:00:03 INFO payments order=5509 not started: payments stopped'].forEach(function (l, i) { s += k.logOut(a, y(i + 1), w, D + l, { on: i === 2 ? 0 : 3, now: [['3@before', '4@payment'], ['3@before'], ['1@line', '5@login'], ['3@after', '5@stopped'], ['3@after', '6@order']][i], wait: i === 2 ? 0 : i < 2 ? '@before' : '@after' }); });
    s += t.txt(X + W - 30, 224, '2 lines before', { on: 3, wait: '@before' }, { a: 'end', s: 'font-size:22px;font-weight:650;fill:#A9C8FF' }) + t.txt(X + W - 30, 338, '2 lines after', { on: 3, wait: '@after' }, { a: 'end', s: 'font-size:22px;font-weight:650;fill:#A9C8FF' }) + t.txt(X + W - 30, 301, 'The reason', { on: 1, wait: '@reason' }, { a: 'end', s: 'font-size:22px;font-weight:650;fill:#F2BD62' });
    s += k.duoI('find', X, 430, W, 'The context', 'The lines around a line show what happened', { on: 2, off: 4, now: ['2@context'], wait: '@lines' }, {}, { on: 2, off: 4, wait: '@context' });
    // three seconds
    [['22:00:01', 'One more good payment', 'Order 5508', 4, '@payment', GRN], ['22:00:03', 'Login refused', 'All payments stop', 5, '@refused', RED], ['22:00:03', 'Order 5509', 'Did not start', 6, '@order', RED]].forEach(function (q, i) { var x = X + i * 370; s += k.card(x, 422, 348, 132, text(x + 24, 460, q[0], { c: 'k' }) + text(x + 24, 497, q[1], { s: 'font-size:26px;font-weight:650' }) + text(x + 24, 533, q[2], { s: q[5] }), { on: q[3], now: [q[3] + q[4]], wait: q[4] }); });
    s += k.card(X, 574, W, 58, k.tick(X + 32, 603) + text(X + 60, 611, 'The reason: the key expired', B) + text(X + W - 28, 611, 'The time: 22:00:03', { a: 'end', s: 'font-weight:650' }), { on: 7, now: ['7@reason'], wait: '@knows' });
    return { s: s, dy: 6 };
  };

  // step 19: the new key, and the new lines when they come
  S[19] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 1088, a = X + 12, w = W - 24, y = function (i) { return 300 + i * 36; }, RX = 744, RW = 440, D2 = '2026-11-28 ', K0 = [480, 155], K1 = [RX + 396, 180];
    s += k.duoI('d4bank', X, 108, 344, 'Page of the bank', 'Gives a new key', { on: 1, now: ['1@bank'], wait: 0 }) + t.ar('M' + (X + 354) + ',155 H' + (RX - 22), [RX - 10, 155], { on: 1, wait: '@puts' }, NAVY, { w: 3.2, k: 1.2 });
    var rack = function (st) { return '<g transform="translate(' + RX + ' 96)">' + k.rack(RW, 122, st, 'Server') + '</g>' + k.known('bookshop', RX + 50, 180, 42, st ? { state: 'off' } : 0) + text(RX + 82, 188, 'Payment service', B); };
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="89" width="' + (RW + 14) + '" height="136" rx="22"/>' + rack(''), KP({ on: 0, now: ['1@settings'] })) + part(rack('dead').replace(/text-anchor/g, 'text-anchor'), KP({ on: 1, off: '1@again', now: [], wait: '@starts' }));
    s += part('<g id="k19">' + k.known('key', 0, 0, 50, { state: 'new' }) + '</g>', KP({ on: 1, now: [], wait: '@key' }));
    s += t.term(X, 238, W, 298, 'Terminal', { on: 0, now: [] }) + part(k.promptOnly(a, y(0), 1), KP({ on: 0, off: '3@tail', now: [] }));
    s += t.typ('t19', a, y(0), w, '$ tail -n 1 -f payments.log', { on: 3, now: ['3@tail', '4@f'], wait: '@tail' }, L(3, '@tail', 0) + 150, 46) + k.logOut(a, y(1), w, D2 + '00:12:00 INFO payments queue: 0 waiting, 5797 done', { on: 3, now: ['3@last'], wait: '@only' });
    s += part('<rect class="own" x="' + (a + 13) + '" y="' + (y(2) - 12) + '" width="10" height="24" fill="#E9EBEE"/>', KP({ on: 4, off: '5@bank', now: [], wait: '@open' })) + t.txt(a + 40, y(2) + 7, 'tail waits for the next line', { on: 4, off: '5@bank', wait: '@open' }, { s: 'font-size:22px;font-weight:600;fill:#A9C8FF' });
    [['00:13:01 INFO payments bank login ok', 5, '@bank'], ['00:13:01 INFO payments all payments open again', 5, '@all'], ['00:13:03 INFO payments order=5521 sent to the bank', 6, '@sent'], ['00:13:04 INFO payments order=5521 bank says yes in 398 ms', 6, '@says'], ['00:13:04 INFO payments order=5521 paid: 24.90 EUR', 6, '@paid']].forEach(function (q, i) { s += k.logOut(a, y(i + 2), w, D2 + q[0], { on: q[1], now: [q[1] + q[2]].concat(i === 4 ? ['7@money'] : []), wait: q[2] }); });
    s += k.duoI('log', X, 548, W / 2 - 10, 'Does it work now?', 'The next lines tell him', { on: 2, off: 7, now: ['2@work'], wait: '@work' }, {}, { on: 2, off: 7, wait: '@next' });
    s += k.clock4('c19', X + 76, 588, ['00:13'], { on: 7, wait: '@thirteen' }) + k.card(X + 174, 555, W - 174, 66, k.tick(X + 208, 588) + text(X + 238, 597, 'The shop takes money again', { s: BIG }), { on: 7, now: ['7@shop'], wait: '@shop' });
    return k.typed({ s: s, dy: 2, go: k.each(7, function (n, mv) { k.rollTo('c19', 1, false, 0); if (n === 1 && mv) { var u = L(1, '@puts', 0); k.fly('k19', mv, [[0, K0, 1], [u, K0, 1, E], [u + 900, K1, 1]]); } else k.fly('k19', false, [[0, n < 1 ? K0 : K1, 1]]); }) }, 7);
  };

  // step 20: the full search as a stair
  S[20] = function () {
    var s = '', X = 96, W = 902, H = 112, P = 129, y = function (i) { return 104 + i * P; }, x = function (i) { return X + i * 62; };
    var mini = function (px, py, n, hot, dim) { var o = '', i; for (i = 0; i < n; i++) { var c = hot === i ? BLUE : dim ? '#C3CFE2' : '#A9B5CD', g = n > 3 ? 15 : 24; o += '<path d="M' + px + ',' + (py - (n - 1) * g / 2 + i * g) + ' h34 m10,0 h' + [92, 104, 98, 86, 100][i % 5] + '" stroke="' + c + '" stroke-width="' + (n > 3 ? 8 : 11) + '" stroke-linecap="round"/>'; } return '<g class="own">' + o + '</g>'; };
    var row = function (i, q, isCode, n, hot, a1, a2, o, o2) { var X0 = x(i), Y = y(i); return k.card(X0, Y, W, H, (isCode ? k.mono4(X0 + 74, Y + 65, q, 24, '#1F4FA8') : text(X0 + 74, Y + 65, q, B)) , o) + k.num(X0 + 40, Y + H / 2, i + 1, Object.assign({}, o, { now: [] })) + part(mini(X0 + 440, Y + H / 2, n, hot), KP(Object.assign({}, o2, { now: [] }))) + t.txt(X0 + 640, Y + 48, a1, Object.assign({}, o2, { now: [] }), { c: 'k' }) + t.txt(X0 + 640, Y + 84, a2[0], a2[1], { s: 'font-size:26px;font-weight:650;fill:#1F4FA8' }); };
    var T = k.logTape('l20', x(0) + 440, y(0) + 32, 180, 48, 48000, { on: 1, now: [], wait: '@full' });
    s += k.card(X, y(0), W, H, text(X + 74, y(0) + 65, 'payments.log', B), { on: 0, now: ['2@file'] }) + k.num(X + 40, y(0) + H / 2, 1, { on: 0 }) + T.s + t.txt(X + 640, y(0) + 48, 'The full log', { on: 2, wait: '@file' }, { c: 'k' }) + t.txt(X + 640, y(0) + 84, '48,000 lines', { on: 2, wait: '@forty' }, { s: 'font-size:26px;font-weight:650;fill:#1F4FA8' });
    s += row(1, 'order=5521', 1, 3, -1, '3 lines', ['Payments stopped', { on: 3, wait: '@payments' }], { on: 3, now: ['3@order'], wait: '@order' }, { on: 3, wait: '@three' });
    s += row(2, 'refused|expired|timeout', 1, 3, 2, '3 lines', ['The key expired', { on: 4, wait: '@reason' }], { on: 4, now: ['4@pattern'], wait: '@pattern' }, { on: 4, wait: '@lines' });
    s += row(3, 'The lines around it', 0, 5, 2, '5 lines', ['At 22:00:03', { on: 5, wait: '@ten' }], { on: 5, now: ['5@lines'], wait: '@lines' }, { on: 5, wait: '@lines+250' });
    [[3, '@order'], [4, '@pattern'], [5, '@lines']].forEach(function (q, i) { var ax = x(i) + W - 0 + 34, ay = y(i) + H / 2; s += t.ar('M' + (x(i) + W + 4) + ',' + ay + ' H' + (ax - 12) + ' q12,0 12,12 V' + (y(i + 1) - 18), [ax, y(i + 1) - 5], { on: q[0], now: ['6@next'], wait: q[1] }, BLUE, { a: 90, w: 3.6, k: 1.4 }); });
    return { s: s, dy: 6 };
  };

  // step 21: four cases
  S[21] = function () {
    var s = '', X = 96, W = 640, R = 800, RW = 384, H = 118, y = function (i) { return 106 + i * 133; }, pic = [
      function (cx, cy) { return k.logSign(cx, cy, 86); },
      function (cx, cy) { var q = '', i; for (i = 0; i < 9; i++) q += '<path d="M' + (cx - 46) + ',' + (cy - 38 + i * 9.5) + ' h20 m6,0 h' + [56, 48, 60][i % 3] + '" stroke="#A9BBD8" stroke-width="4" stroke-linecap="round"/>'; return '<g class="own"><rect x="' + (cx - 58) + '" y="' + (cy - 47) + '" width="116" height="94" rx="8" fill="#fff" stroke="#6E86AB" stroke-width="2"/>' + q + '</g>'; },
      function (cx, cy) { var q = '', i; for (i = 0; i < 20; i++) q += '<rect x="' + (cx - 62 + i % 5 * 26) + '" y="' + (cy - 42 + Math.floor(i / 5) * 22) + '" width="22" height="17" rx="4" fill="#CBD5E4" stroke="#8896AE" stroke-width="1.300"/><circle cx="' + (cx - 46 + i % 5 * 26) + '" cy="' + (cy - 33.5 + Math.floor(i / 5) * 22) + '" r="2.600" fill="#38B26A"/>'; return '<g class="own">' + q + '</g>'; },
      function (cx, cy) { return k.known('phone', cx, cy, 78); }];
    [['One page or two', 'You can read it', '@two', 'less', 'Read it', '@less', 'log'], ['A large log', 'On one server', '@large', 'grep', 'Ask it', '@grep', 'find'], ['Twenty servers', 'Each one has its own log', '@twenty', 'One place', 'For all logs', '@one', 'database'], ['A problem at night', 'You want to know it first', '@problem', 'An alarm', 'Not a search', '@alarm', 'alarm']].forEach(function (q, i) { var Y = y(i), b = i + 2, w0 = L(1, '@four', 0) + i * 160;
      s += k.card(X, Y, W, H, pic[i](X + 92, Y + H / 2) + text(X + 190, Y + 55, q[0], { s: BIG }) + text(X + 190, Y + 91, q[1], { c: 'k' }), { on: 1, now: [b + q[2]], wait: w0 });
      s += t.ar('M' + (X + W + 10) + ',' + (Y + H / 2) + ' H' + (R - 20), [R - 8, Y + H / 2], { on: b, wait: q[5] }, NAVY, { w: 3.2, k: 1.3 });
      s += k.card(R, Y, RW, H, k.known(q[6], R + 64, Y + H / 2, 72) + text(R + 120, Y + 55, q[3], { s: BIG }) + text(R + 120, Y + 91, q[4], { c: 'k' }), { on: b, now: [b + q[5]], wait: q[5] }); });
    return { s: s, dy: 4 };
  };

  S[22] = function () {
    var s = k.dos([
      ['Start with a thing that you know', 'An order number: a short answer', 2, '@start', '@answer'],
      ['Put the pattern in single quotes', 'The shell uses the line | for itself', 3, '@put', '@uses'],
      ['Read the lines around a result', 'One line does not show what came first', 5, '@read', '@one']], [
      ['Search only for the word error', 'The reason can be a warning', 6, '@search', '@reason'],
      ['Believe an empty answer at once', 'The pattern can be wrong', 7, '@believe', '@pattern'],
      ['Print a large log with cat', 'Nobody reads lines that fly past', 8, '@print', '@nobody']], { H: 122 });
    s += k.duo(652, 120, 532, 'With each log', 'Three things to do, and what to avoid', { on: 1, off: 6, wait: '@rules' }, C.BLUE[1]);
    s += k.duo(652, 240, 532, 'The line | with no quotes', 'Gives the output to another tool', { on: 4, off: 6, now: ['4@output'], wait: '@means' }, '#C07F6E', {}, { on: 4, off: 6, wait: '@give' }) + k.duo(652, 360, 532, 'The line | in quotes', 'It is a part of the pattern', { on: 4, off: 6, now: ['4@quotes'], wait: '@quotes' }, '#7FA484', {}, { on: 4, off: 6, wait: '@part' });
    s += part('<rect class="hl hbad" x="90" y="558" width="1100" height="78" rx="17"/><rect class="sheet" x="96" y="564" width="1088" height="66" rx="12"/>' + k.xmark(132, 597) + text(160, 605, 'Never write a password or a card number into a log', B), KP({ on: 9, now: ['9@password'], wait: '@never' })) + t.txt(1158, 605, 'Many people can read it', { on: 9, wait: '@many' }, { a: 'end', c: 'k' });
    return { s: s, dy: 6 };
  };

  // step 23: the night again, with questions; and the turn of the viewer
  S[23] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 1088;
    s += t.who('Max', 146, 190, .98, { on: 0, now: [] }, {}, 0) + k.clock4('c23', 300, 148, ['22:10', '22:11'], { on: 0 }, 1.1) + k.asked(780, 101, 404, { on: 1, now: ['1@phone'], wait: '@phone' }) + part('<rect class="own" x="1066" y="150" width="104" height="36" rx="10" fill="#E3F3E8"/>' + k.tick(1086, 168) + text(1106, 176, 'Found', { s: 'font-size:22px;' + GRN }), KP({ on: 4, now: [], wait: '@line' }));
    [["$ grep 'order=5521' payments.log", 'Payments stopped', 2, '@order', 3, '@payments'], ["$ grep -n -E 'refused|expired|timeout' payments.log", 'The reason', 3, '@refused', 4, '@line']].forEach(function (q, i) { var y = 212 + i * 70; s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 6) + '" width="780" height="68" rx="17"/><rect class="own" x="' + X + '" y="' + y + '" width="768" height="56" rx="13" fill="#15171A"/>', KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })) + part((function () { var d = k.dir; k.dir = ''; var h = k.cmd(X + 8, y + 28, 750, q[0]); k.dir = d; return h; })(), { on: q[2], wait: q[3], cls: 'code dark' });
      s += t.ar('M' + (X + 778) + ',' + (y + 28) + ' H' + (X + 812), [X + 824, y + 28], { on: q[4], wait: q[5] }, NAVY, { w: 3.2, k: 1.2 }) + t.txt(X + 838, y + 37, q[1], { on: q[4], wait: q[5] }, B); });
    s += part('<rect class="hl" x="' + (X - 7) + '" y="355" width="' + (W + 14) + '" height="78" rx="18"/><rect class="own" x="' + X + '" y="362" width="' + W + '" height="64" rx="13" fill="#DDF0E3" stroke="#7FB59B" stroke-width="1.800"/>' + k.mono4(X + 24, 403, '44612:', 26, '#2F7D55') + k.mono4(X + 136, 403, 'WARN payments bank login refused: key expired', 26, '#1F5B3E') + k.tick(X + W - 38, 394), KP({ on: 4, now: ['4@key'], wait: '@line' }));
    s += t.txt(640, 480, 'Ask it one question, then the next one', { on: 5, wait: '@ask' }, { a: 'middle', s: 'font-size:32px;font-weight:700;fill:#1F4FA8' });
    s += part('<rect x="96" y="510" width="1088" height="124" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 580, 'Your turn', { s: BIG }), KP({ on: 6, wait: 0 })) + k.num(300, 546, 1, { on: 6, wait: '@open' }) + t.txt(328, 554, 'Open a log of your app, and count its lines', { on: 6, wait: '@open' }, B) + k.num(300, 598, 2, { on: 7, wait: 0 }) + t.txt(328, 606, 'Ask it one question', { on: 7, wait: '@ask' }, B);
    s += part('<g class="own"><rect x="890" y="528" width="130" height="38" rx="8" fill="#15171A"/><text class="mono" x="955" y="554" text-anchor="middle" style="font-size:21px;fill:#3FD36B">wc -l</text></g>', KP({ on: 6, now: [], wait: '@wc' })) + part('<g class="own"><rect x="890" y="580" width="130" height="38" rx="8" fill="#15171A"/><text class="mono" x="955" y="606" text-anchor="middle" style="font-size:21px;fill:#3FD36B">grep</text></g>', KP({ on: 7, now: [], wait: '@grep' }));
    return { s: s, dy: 4, go: k.each(7, function (n, mv) { k.rollTo('c23', 2, mv && n === 4, n < 4 || (n === 4 && mv) ? 0 : 1, n === 4 ? [[L(4, '@minute', 0), 1]] : null); }) };
  };
})();
