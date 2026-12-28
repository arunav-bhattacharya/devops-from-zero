/* Steps 2 to 4: one query with two answers, and the comparison, a small shop for umbrellas. The query is labs/ticketline-report/report.dql; the three log lines are from logs.csv. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, BLUE = '#2F6FD8', GR = '#7FA487', RD = '#C07F6E', Z = k.shop, q = k.Q;

  S[2] = function () {
    var s = '', X = 96, w = 600, RX = 724, y = function (i) { return 104 + 76 + i * 60; };
    s += k.qed(X, 104, w, 'Notebook', [[q.fetch, { on: 1, now: ['3@takes'], wait: '@opens' }], [q.pay, { on: 1, now: ['4@payments'], wait: '@opens+250' }], [q.err, { on: 1, now: ['4@errors'], wait: '@opens+500' }], [q.count, { on: 1, now: ['4@counts'], wait: '@opens+750' }]], { on: 1, now: [], wait: '@opens' }, { note: 'Example', y0: 76, g: 60, h: 292 });
    // what each line leaves
    s += part(text(RX, 138, 'What each line leaves', B), KP({ on: 3, wait: '@takes' })) + k.strip(RX, y(0), 0, { on: 3, wait: '@takes' }) + k.strip(RX, y(1), 1, { on: 4, wait: '@payments' }) + k.strip(RX, y(2), 2, { on: 4, wait: '@errors' }) + part(text(RX, y(3) + 11, 'One number', { s: 'font-size:28px;font-weight:700;fill:#2457B0' }), KP({ on: 4, wait: '@counts' }));
    s += part([['#5B86D0', 'payments'], ['#A37F93', 'mail'], ['#5E9698', 'web'], ['#B4553F', 'error']].map(function (r, i) { var x = RX + [0, 134, 220, 300][i]; return '<g class="own"><rect x="' + x + '" y="396" width="18" height="18" rx="4" fill="' + r[0] + '"/></g>' + text(x + 26, 412, r[1], { s: 'font-size:21px' }); }).join(''), KP({ on: 3, wait: '@takes+300' }));
    s += t.who('Nina', 170, 610, 1.95, { on: 0, now: ['1@nina'] }, {}, 0) + k.duo(300, 450, 396, 'Nina writes the reports', 'The query behind the email', { on: 0, off: '3@log', now: ['1@writes'] }, C.BLUE[1], {}, { on: 1, off: '3@log', wait: '@query' });
    s += k.duo(RX, 104, 460, 'The bad Friday', 'Payments failed in the big sale', { on: 1, off: 3, now: ['1@friday'], wait: '@bad' }, RD);
    s += k.duo(724, 450, 460, 'It runs with no fault', 'Four short lines', { on: 2, off: '3@log', now: ['2@runs'], wait: '@four' }, GR);
    s += t.paper(300, 440, 884, 200, 0, '#8793AC', { on: 3, off: 5, now: ['3@lines'], wait: '@log' }) + part(text(326, 482, 'Log lines', B), KP({ on: 3, off: 5, wait: '@log' })) + [['10:33:56 ERROR payments order 42958: bank: no answer in 10 s', 1], ['10:34:08 ERROR mail     mailbox is full', 1], ['11:54:44 INFO  payments order 43000: paid', 0]].map(function (r, i) { return t.line(314, 520 + i * 42, 856, k.logText2(r[0]), { on: 3, off: 5, now: [], wait: L(3, '@lines', 0) + i * 300 }); }).join('');
    s += k.big(300, 450, 400, 180, 'In the notebook', '412', { on: 5, now: ['5@notebook'], wait: '@notebook' }, 0, 'For these seven days') + k.big(784, 450, 400, 180, 'In the report', '3', { on: 6, now: ['6@report'], wait: '@report' }, 0, 'By email, on Thursday');
    s += part('<g class="own"><circle cx="742" cy="540" r="34" fill="#fff" stroke="' + BLUE + '" stroke-width="4"/><text x="742" y="555" text-anchor="middle" style="font-size:42px;font-weight:700;fill:' + BLUE + '">?</text></g>', KP({ on: 7, now: [], wait: '@what' }));
    return { s: s, dy: 0 };
  };

  var X = Z.X, W = Z.W, base = function (n) { return Z.room({ on: 0, now: [] }) + n; };
  S[3] = function () {
    var s = Z.room({ on: 0, now: ['1@shop'] }) + Z.man({ on: 0, now: ['2@assistant'] }) + Z.counter(0, { on: 0, off: '2@three' }) + Z.counter(3, { on: 2, now: [], wait: '@three' }) + Z.owner({ on: 0, now: ['1@owner', '3@owner'] }) + Z.names({ on: 0, now: [] });
    var o = Z.at(-30, -34, 0), a = Z.at(-6, 27, 0);
    s += part(k.bubble(o[0] - 26, o[1] - 250, 'What did we sell this week?', o[0] + 10), KP({ on: 1, off: 2, wait: '@what' })) + part(k.bubble(a[0] - 84, a[1] - 262, 'Three umbrellas.', a[0] + 10), KP({ on: 2, off: 3, wait: '@three' }));
    s += k.duo(X, 112, W, 'Saturday evening', 'What did we sell this week?', { on: 0, off: '3@full', now: ['1@saturday'] }, C.BLUE[1], {}, { on: 1, off: '3@full', wait: '@what' });
    s += k.duo(X, 112, W, 'The owner thinks', 'Nobody buys umbrellas here', { on: 3, off: '5@shift', now: ['3@thinks'], wait: '@full' }, RD, {}, { on: 3, off: '5@shift', wait: '@nobody' }) + k.duoI('hat', X, 226, W, 'Next week', 'Hats on this shelf?', { on: 4, off: '5@shift', now: ['4@next'], wait: '@next' }, {}, { on: 4, off: '5@shift', wait: '@different' });
    // the week with the shift at its end
    var dw = (W - 48) / 6, d = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    s += part(k.hlr(X, 112, W, 208, 18) + '<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="208" rx="12"/>' + text(X + 24, 150, 'His shift: from 14:00', B) + d.map(function (n, i) { var x = X + 24 + i * dw; return text(x + dw / 2, 192, n, { a: 'middle', s: 'font-size:21px;font-weight:600' }) + '<rect class="own" x="' + (x + 3) + '" y="206" width="' + (dw - 6) + '" height="66" rx="7" fill="#F3F6FB" stroke="#A9B9D6" stroke-width="1.600" stroke-dasharray="6 5"/>'; }).join(''), KP({ on: 5, now: ['5@shift'], wait: '@shift' })) + part('<g class="own"><rect x="' + (X + W - 24 - dw * .45) + '" y="206" width="' + (dw * .45 - 3) + '" height="66" rx="5" fill="' + BLUE + '"/></g>' + text(X + W - 24, 302, 'today, 14:00', { a: 'end', s: 'font-size:21px;font-weight:650;fill:#2457B0' }), KP({ on: 5, now: [], wait: '@two' }));
    // his list
    s += t.paper(X, 344, W, 290, 'His own list', '#5E9698', { on: 2, now: ['2@list', '6@number'], wait: '@list' }) + ['red', 'violet', 'yellow'].map(function (v, i) { var y = 504 + i * 46; return part(k.known('umbrella', X + 42, y - 8, 34, { c: ['#A8604F', '#8E78A8', '#C08A4E'][i] }) + text(X + 74, y, '1 umbrella') + text(X + W - 26, y, v, { a: 'end', c: 'k' }), KP({ on: 2, wait: L(2, '@list', 0) + 250 + i * 160 })); }).join('');
    s += k.hole(X + 20, 416, W - 40, 44, 'No hours on this list', { on: 6, wait: '@not' }, { c: '', s: 'font-weight:650;fill:#8E3A26' });
    return { s: s, dy: 0 };
  };

  S[4] = function () {
    var s = Z.room({ on: 0, now: [] }) + Z.man({ on: 0, now: [] }) + Z.counter(3, { on: 0, now: ['2@answer'] }) + Z.owner({ on: 0, now: ['1@owner'] }) + Z.names({ on: 0 }), o = Z.at(-30, -34, 0), a = Z.at(-6, 27, 0);
    s += part(k.bubble(o[0] - 26, o[1] - 250, 'From Monday to Saturday?', o[0] + 10), KP({ on: 1, off: 2, wait: '@asks' })) + part(k.bubble(a[0] - 84, a[1] - 262, 'Sixty-four.', a[0] + 10), KP({ on: 2, off: 3, wait: '@sixty' }));
    var dw = (W - 48) / 6;
    s += part(k.hlr(X, 112, W, 140, 18) + '<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="140" rx="12"/>' + text(X + 24, 150, 'The days in his question', B) + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(function (n, i) { return '<rect class="own" x="' + (X + 27 + i * dw) + '" y="172" width="' + (dw - 6) + '" height="58" rx="7" fill="#DCE8FC" stroke="' + BLUE + '" stroke-width="2.200"/>' + text(X + 24 + (i + .5) * dw, 208, n, { a: 'middle', s: 'font-size:21px;font-weight:650' }); }).join(''), KP({ on: 1, off: 3, now: ['1@days'], wait: '@monday' }));
    s += part(k.hlr(X, 272, W, 366, 18) + '<rect class="sheet" x="' + X + '" y="272" width="' + W + '" height="366" rx="12"/>' + k.known('document', X + 42, 312, 44, { c: '#5E7199' }) + text(X + 76, 320, 'The book of the shop', B), KP({ on: 2, off: 3, now: ['2@book'], wait: '@book' })) + k.umbrellas(X + 26, 348, 10, 64, 33.2, { on: 2, off: 3, wait: '@sixty' }) + part(text(X + W / 2, 616, '64 umbrellas', { a: 'middle', s: 'font-size:28px;font-weight:700' }), KP({ on: 2, off: 3, wait: '@sixty' }));
    // the shop and the tool, side by side
    [['The question', 'The query', '3@query', 3, '@question', '@query'], ['The days', 'The time range', '3@range', 3, '@days', '@time'], ['The last shift', 'The last two hours', '4@hours', 4, '@two', '@shift']].forEach(function (r, i) { var y = 122 + i * 112; s += part(k.hlr(X, y, W, 92) + '<rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="92" rx="10"/>' + text(X + 22, y + 37, r[0], { c: 'k' }), KP({ on: r[3], now: [r[2]], wait: r[5] })) + part(text(X + 22, y + 72, r[1], { s: 'font-size:26px;font-weight:700;fill:#2457B0' }), KP({ on: r[3], wait: r[4] })); });
    s += part(k.known('schedule', X + W - 44, 122 + 224 + 46, 44), KP({ on: 4, wait: '@two' }));
    s += part(k.hlr(X, 462, W, 172, 18) + '<rect class="sheet" x="' + X + '" y="462" width="' + W + '" height="172" rx="12"/>' + text(X + 24, 500, 'A report, alone', B) + '<text x="' + (X + 24) + '" y="590" style="font-size:76px;font-weight:700;fill:#1F2A44">3</text>' + text(X + 96, 560, 'Nobody stands beside it', {}) + text(X + 96, 592, 'who can answer', {}), KP({ on: 5, now: ['5@report'], wait: '@number' }));
    s += part(k.bubble(o[0] - 10, o[1] - 250, 'Which days?', o[0] + 10), KP({ on: 5, wait: '@ask' }));
    return { s: s, dy: 0 };
  };
})();
