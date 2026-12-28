/* Steps 11 to 16: the questions of Max: an error? this order? why? and the shape of a text. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = 'cubic-bezier(.45,0,.2,1)', BLUE = '#2F6FD8', AMB = '#C98A2B', GREY = '#7C879C', PUR = '#7A5FB4', BAD = '#B4553F', GOOD = '#3F8F5F', D = '2026-11-27 ', RED = 'font-weight:650;fill:#8E3A26', GRN = 'font-weight:650;fill:#2F7D55';
  var max = function (o) { return t.who('Max', 138, 164, .8, o || { on: 0, now: [] }, {}, 0); }, BIG = 'font-size:28px;font-weight:650';
  // a big text of the code font in coloured words: [[text, colour], ...]
  var code = function (x, y, z, list) { return '<text class="mono own" xml:space="preserve" x="' + x + '" y="' + y + '" style="font-size:' + z + 'px;fill:#F1F3F6">' + list.map(function (q) { return '<tspan fill="' + q[1] + '">' + q[0] + '</tspan>'; }).join('') + '</text>'; }, dark = function (x, y, w, h) { return '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#15171A"/>'; };

  // step 11: any error? 0, and 0 again
  S[11] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 640, a = X + 12, w = W - 24, y = function (i) { return 250 + i * 40; }, R = 762, RW = 422;
    s += max() + k.askLine(1, 'Any error?', { on: 1, wait: '@word' }, 206);
    s += t.term(X, 180, W, 262, 'Terminal', { on: 0, now: [] }) + part(k.promptOnly(a, y(0), 1), KP({ on: 0, off: '1@now', now: [] }));
    s += t.typ('t11', a, y(0), w, '$ grep -c ERROR payments.log', { on: 1, now: ['2@c', '2@capital'], wait: '@now' }, L(1, '@now', 0) + 150, 44) + t.cmd(a, y(1), w, '0', { on: 2, now: ['2@zero'], wait: '@zero' });
    s += t.cmd(a, y(2), w, '$ grep -c -i error payments.log', { on: 4, now: ['4@option', '4@i'], wait: '@option' }) + t.cmd(a, y(3), w, '0', { on: 4, now: ['4@zero'], wait: '@zero' }) + k.prompt(a, y(4), { on: 4, wait: '@again' });
    // capital letters and small letters
    s += k.card(R, 112, RW, 330, text(R + 26, 160, 'For grep', { c: 'k' }) + dark(R + 24, 190, RW - 48, 118) + code(R + 48, 262, 36, [['ERROR', '#F1F3F6']]) + code(R + RW - 48 - 108, 262, 36, [['error', '#F1F3F6']]), { on: 3, now: [], wait: '@grep' });
    s += part('<g class="own"><circle cx="' + (R + RW / 2) + '" cy="249" r="30" fill="#5F74A0"/><path d="M' + (R + RW / 2 - 14) + ',241 h28 M' + (R + RW / 2 - 14) + ',257 h28 M' + (R + RW / 2 + 8) + ',231 l-16,36" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>', KP({ on: 3, off: '4@same', now: [], wait: '@different' })) + t.txt(R + RW / 2, 358, 'Different', { on: 3, off: '4@same', wait: '@different' }, { a: 'middle', s: BIG }) + t.txt(R + RW / 2, 398, 'Capital and small letters', { on: 3, wait: '@capital' }, { a: 'middle', c: 'k' });
    s += part('<g class="own"><circle cx="' + (R + RW / 2) + '" cy="249" r="30" fill="' + GOOD + '"/><path d="M' + (R + RW / 2 - 14) + ',241 h28 M' + (R + RW / 2 - 14) + ',257 h28" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>', KP({ on: 4, now: [], wait: '@same' })) + t.txt(R + RW / 2, 358, 'The same, with -i', { on: 4, wait: '@same' }, { a: 'middle', s: BIG });
    // what 0 says
    s += k.duo(X, 494, W, 'No error in this log', 'In no form', { on: 5, off: 6, now: ['5@no'], wait: '@no' }, C.BLUE[1]);
    [['No line has', 'your text', '@no', 1], ['All is well', 'It does not say this', '@all', 0]].forEach(function (q, i) { var x = X + i * 328, v = q[3]; s += k.card(x, 466, 312, 160, text(x + 26, 570, '0', { s: 'font-size:74px;font-weight:700;fill:' + (v ? '#1F2A44' : '#7C879C') }) + text(x + 90, 541, q[0], B) + text(x + 90, 575, i ? 'Not said' : q[1], { c: 'k' }) + (v ? k.tick(x + 278, 496) : k.xmark(x + 278, 496)), { on: 6, now: ['6' + q[2]], wait: q[2] }); });
    s += k.card(R, 466, RW, 160, '<g class="own" transform="translate(' + (R + 88) + ' 546)"><circle r="56" fill="' + k.twoTone('#3A4F7E') + '"/><circle r="45" fill="' + k.twoTone('#5F74A0') + '"/><g id="d11"><path d="M0,-10 V-37" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g></g>' + text(R + 170, 536, 'Another setting', B) + text(R + 170, 570, 'Another question', { c: 'k' }), { on: 7, now: ['7@setting'], wait: '@detector' });
    return k.typed({ s: s, dy: 4, go: k.each(7, function (n, mv) { k.dialGo('d11', mv && n === 7, 'silver', n === 7 ? [[L(7, '@changes', 0), 'gold']] : []); }) }, 7);
  };

  // step 12: the order of one customer
  S[12] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 1088, a = X + 12, w = W - 24, y = function (i) { return 292 + i * 40; };
    s += max() + k.askLine(1, 'What happened to one order?', { on: 1, wait: '@question' }, 206) + k.asked(780, 104, 404, { on: 1, now: ['1@know', '2@order', '2@number'], wait: '@know' });
    s += t.term(X, 222, W, 218, 'Terminal', { on: 0, now: [] }) + part(k.promptOnly(a, y(0), 1), KP({ on: 0, off: '3@searches', now: [] }));
    s += t.typ('t12', a, y(0), w, "$ grep 'order=5521' payments.log", { on: 3, now: ['3@order'], wait: '@searches' }, L(3, '@searches', 0) + 150, 46);
    ['22:08:07 INFO payments order=5521 received: 24.90 EUR', '22:08:07 INFO payments order=5521 not started: payments stopped', '22:09:42 INFO payments order=5521 not started: payments stopped'].forEach(function (l, i) { s += k.logOut(a, y(i + 1), w, D + l, { on: 5, now: [['5@order', '6@not', '7@tries'][i]], wait: L(5, '@three', 0) + i * 120 }); });
    s += k.card(X, 470, W, 152, text(X + 28, 516, 'The number alone also finds this line', B) + dark(X + 24, 538, 900, 58) + code(X + 44, 574, 21, [['21:00:50 INFO payments queue: 0 waiting, ', '#A9B4C6'], ['5521', '#F4A79A'], [' done', '#A9B4C6']]) + text(X + W - 28, 575, 'No order', { a: 'end', s: RED }), { on: 4, off: 5, now: [], wait: '@alone' });
    [['22:08:07', 'The order comes in', '24.90 EUR', 5, '@comes', 0], ['22:08:07', 'Not started', 'Payments stopped', 6, '@not', 1], ['22:09:42', 'The second try', 'The same answer', 7, '@one', 1]].forEach(function (q, i) { var x = X + i * 370; s += k.card(x, 470, 348, 152, text(x + 26, 512, q[0], { c: 'k' }) + text(x + 26, 556, q[1], { s: BIG }) + text(x + 26, 594, q[2], q[5] ? { s: RED } : { c: 'k' }), { on: q[3], now: [q[3] + q[4]], wait: q[4] }) + (i ? t.ar('M' + (x - 20) + ',546 H' + (x - 12), 0, { on: 99 }) : ''); });
    return k.typed({ s: s, dy: 4, go: {} }, 7);
  };

  // step 13: the way of the order stops at the service; 204 lines; the next question
  S[13] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 636, a = X + 12, w = W - 24, y = function (i) { return 432 + i * 40; }, GX = 772, GY = 372;
    s += part('<rect class="hl" x="' + (X - 7) + '" y="105" width="1102" height="78" rx="19"/>' + dark(X, 112, 1088, 64) + code(X + 24, 153, 25, [['22:08:07 INFO payments ', '#A9B4C6'], ['order=5521 ', '#F1F3F6'], ['not started: ', '#F1F3F6'], ['payments stopped', '#F2BD62']]), KP({ on: 0, now: ['1@nothing'] }));
    s += k.duoI('person', X, 208, 316, 'The customer', 'Order 5521', { on: 1, now: ['1@customer'], wait: '@customer' }) + k.duoI('bookshop', X + 386, 208, 316, 'Payment service', 'Stops here', { on: 1, now: ['1@service', '4@service'], wait: '@service' }, { s: RED }, { on: 1, wait: '@not' }) + k.duoI('d4bank', X + 772, 208, 316, 'The bank', 'Gets no question', { on: 1, now: ['1@bank'], wait: '@not' }, {}, { on: 1, wait: '@bank' });
    s += t.ar('M' + (X + 324) + ',255 H' + (X + 364), [X + 376, 255], { on: 1, wait: '@customer+300' }, NAVY, { w: 3.2, k: 1.2 }) + t.ar('M' + (X + 710) + ',255 H' + (X + 750), [X + 762, 255], { on: 1, wait: '@not' }, BAD, { w: 3.2, k: 1.2, dash: 1 }) + part('<circle class="own" cx="' + (X + 734) + '" cy="255" r="17" fill="#fff"/>' + k.xmark(X + 734, 255), KP({ on: 1, now: [], wait: '@not+200' })) + k.dot('o13', BLUE);
    s += t.term(X, 362, W, 156, 'Terminal', { on: 2, now: [], wait: 0 }) + part(k.promptOnly(a, y(0), 1), KP({ on: 2, off: '2@counts', now: [], wait: 0 })) + t.cmd(a, y(0), w, "$ grep -c 'not started' payments.log", { on: 2, now: ['2@counts', '2@words'], wait: '@counts' }) + t.cmd(a, y(1), w, '204', { on: 3, now: ['3@two'], wait: '@two' });
    s += k.grid(GX, GY, 17, 204, 24.2, '#A9B9D6', { on: 3, now: [], wait: '@lines' }) + k.level(GX + 206, GY + 134, 'INFO', { on: 3, wait: '@info' }, 1.5);
    s += k.duo(X, 542, W, 'The service follows its own rule', 'For the service, all this is normal', { on: 4, off: 5, now: ['4@rule'], wait: '@rule' }, C.GREY[1], {}, { on: 4, off: 5, wait: '@normal' });
    s += part('<g class="own"><circle cx="' + (X + 40) + '" cy="590" r="36" fill="' + k.twoTone(BLUE) + '"/><text x="' + (X + 40) + '" y="605" text-anchor="middle" style="font-size:44px;font-weight:700;fill:#fff">?</text></g>' + text(X + 96, 584, 'Why did the payments stop?', { s: 'font-size:30px;font-weight:650' }), KP({ on: 5, now: [], wait: '@why' })) + t.txt(X + 96, 620, 'In which words is the reason?', { on: 6, wait: '@words' }, { c: 'k' });
    return { s: s, dy: 4, go: k.each(6, function (n, mv) { k.along('o13', 'M' + (X + 320) + ',255 H' + (X + 380), mv && n === 1, L(1, n === 1 ? '@service' : 0, 0), 600); }) };
  };

  // step 14: a pattern for a shape
  S[14] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 744, a = X + 12, w = W - 24, z = 34, u = z * .6, Y = 150, RY = function (i) { return 300 + i * 62; }, R = 862;
    var blk = function (x, str, c, name, o, on2) { var bw = str.length * u + 30; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (Y - 38) + '" width="' + (bw + 12) + '" height="76" rx="18"/><g class="own"><rect x="' + x + '" y="' + (Y - 32) + '" width="' + bw + '" height="64" rx="13" fill="' + k.twoTone(c) + '"/><text class="mono" x="' + (x + 15) + '" y="' + (Y + 12) + '" style="font-size:' + z + 'px;fill:#fff">' + str + '</text></g>', KP(o)) + t.txt(x + bw / 2, Y + 66, name, on2, { a: 'middle', s: 'font-size:22px;font-weight:600' }); };
    var x1 = X + 20, x2 = x1 + 6 * u + 48, x3 = x2 + 5 * u + 48, x4 = x3 + u + 54;
    s += blk(x1, 'order=', '#46536C', 'the word', { on: 3, now: ['3@order'], wait: '@order' }, { on: 3, wait: '@order' }) + part('<rect class="own" x="' + x2 + '" y="' + (Y - 32) + '" width="' + (x4 - x2 - 12) + '" height="64" rx="13" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2.200" stroke-dasharray="9 8"/>' + text((x2 + x4 - 12) / 2, Y + 9, 'a number', { a: 'middle', c: 'k' }), KP({ on: 3, off: '4@zero', now: [], wait: '@number' }));
    s += blk(x2, '[0-9]', BLUE, 'one digit', { on: 4, now: ['4@zero'], wait: '@zero' }, { on: 4, wait: '@one' }) + blk(x3, '+', PUR, 'or more', { on: 5, now: ['5@plus'], wait: '@plus' }, { on: 5, wait: '@more' }) + blk(x4, 'paid', '#46536C', 'the word', { on: 3, now: ['3@paid'], wait: '@paid' }, { on: 3, wait: '@paid' });
    s += k.duoI('find', 700, 106, 484, 'A regular expression', 'A pattern that describes a shape', { on: 2, now: ['2@regular'], wait: '@pattern' });
    // the three lines, and the shape on them
    [['order=', '1012', ' paid: 60.95 EUR', 1], ['order=', '5508', ' paid: 19.95 EUR', 1], ['order=', '5521', ' received: 24.90 EUR', 0]].forEach(function (q, i) { var yy = RY(i), v = 15.6, x0 = X + 28;
      s += k.card(X, yy - 25, 1088, 50, '', { on: 1, now: [], wait: L(1, '@text', 0) + i * 160 });
      if (q[3]) s += part('<g class="own"><rect x="' + (x0 - 6) + '" y="' + (yy - 18) + '" width="' + (15 * v + 12) + '" height="36" rx="9" fill="#DCE8FB" stroke="#2F6FD8" stroke-width="2.600"/><rect x="' + (x0 + 6 * v) + '" y="' + (yy - 16) + '" width="' + 4 * v + '" height="32" rx="6" fill="#A9C5F3"/></g>', KP({ on: 5, now: [], wait: L(5, '@more', 0) + i * 200 })) + t.txt(X + 720, yy + 8, 'Fits', { on: 5, wait: L(5, '@more', 0) + i * 200 }, { s: GRN }) + part(k.tick(X + 690, yy), KP({ on: 5, now: [], wait: L(5, '@more', 0) + i * 200 }));
      else s += t.txt(X + 720, yy + 8, 'Does not fit: not paid', { on: 5, wait: L(5, '@more', 0) + 400 }, { c: 'k' });
      s += part(k.mono4(x0, yy + 9, q.slice(0, 3).join(''), 26), KP({ on: 1, now: [], wait: L(1, '@text', 0) + i * 160 })); });
    s += t.term(X, 482, W, 144, 'Terminal', { on: 6, now: [], wait: 0 }) + part(k.promptOnly(a, 550, 1), KP({ on: 6, off: '6@grep', now: [], wait: 0 })) + t.cmd(a, 550, w, "$ grep -c -E 'order=[0-9]+ paid' payments.log", { on: 6, now: ['6@option', '6@e'], wait: '@grep' }) + t.cmd(a, 590, w, '4497', { on: 7, now: ['7@four'], wait: '@four' });
    s += k.card(R, 482, 1184 - R, 144, text(R + 161, 604, 'good payments', { a: 'middle', c: 'k' }), { on: 7, now: ['7@good'], wait: '@four' }) + k.count('c14', R + 161, 560, 4497, 58, { on: 7, now: [], wait: '@four' }, { a: 'middle' });
    return { s: s, dy: 4, go: k.each(7, function (n, mv) { k.countGo('c14', mv && n === 7, L(7, n === 7 ? '@four' : 0, 0), 900); }) };
  };

  // step 15: three words in one pattern, and the forgotten -E
  S[15] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 1088, a = X + 12, w = W - 24, Q = [['refused', 'The bank said no', '@refused'], ['expired', 'A key or a card is too old', '@expired'], ['timeout', 'No answer came in time', '@timeout']], z = 34, u = z * .6, bw = 7 * u + 36, gap = 86, X0 = 640 - (3 * bw + 2 * gap) / 2;
    s += k.card(X, 112, W, 124, text(X + 28, 184, 'What can stop a service that needs a bank?', { s: BIG }), { on: 1, off: 2, now: [], wait: '@stop' });
    Q.forEach(function (q, i) { var x = X + i * 370; s += k.card(x, 112, 348, 124, k.mono4(x + 26, 166, q[0], 32, '#1F4FA8') + text(x + 26, 208, q[1], { c: 'k' }), { on: 2, now: ['2' + q[2]], wait: q[2] }); });
    // the pattern
    s += part('<rect class="own" x="' + (X0 - 24) + '" y="260" width="' + (1280 - 2 * X0 + 48) + '" height="92" rx="16" fill="#EDF1F8" stroke="#A9B9D6" stroke-width="1.600"/>', KP({ on: 3, now: [], wait: '@pattern' }));
    Q.forEach(function (q, i) { var x = X0 + i * (bw + gap); s += part('<g id="w15' + i + '" class="own"><rect x="' + x + '" y="274" width="' + bw + '" height="64" rx="13" fill="' + k.twoTone(BLUE) + '"/><text class="mono" x="' + (x + 18) + '" y="318" style="font-size:' + z + 'px;fill:#fff">' + q[0] + '</text></g>', KP({ on: 3, now: [], wait: '@pattern' }));
      if (i) s += part('<path class="own" d="M' + (x - gap / 2) + ',278 V334" stroke="' + PUR + '" stroke-width="7" stroke-linecap="round"/>', KP({ on: 3, now: [], wait: '@line' })) + t.txt(x - gap / 2, 384, 'or', { on: 3, off: '5@but', wait: '@or' }, { a: 'middle', s: 'font-size:28px;font-weight:700;fill:#5A41A0' }); });
    s += t.term(X, 402, W, 116, 'Terminal', { on: 0, now: [] }) + part(k.promptOnly(a, 468, 1), KP({ on: 0, off: '4@starts', now: [] })) + t.cmd(a, 468, w, "$ grep 'refused|expired|timeout' payments.log", { on: 4, now: ['4@search'], wait: '@starts' }) + part(k.promptOnly(a, 500, 1), KP({ on: 4, now: ['4@empty'], wait: '@answer' }));
    s += t.txt(X + 200, 508, 'Empty', { on: 4, off: '5@forgot', wait: '@empty' }, { s: 'font-size:22px;font-weight:650;fill:#F2BD62' });
    var gx = a + 12 + 12 * 16.5; s += part('<g class="own"><path d="M' + gx + ',480 l9,13 h-18 z" fill="#E0573C"/><path d="M' + gx + ',455 v24" stroke="#E0573C" stroke-width="4" stroke-linecap="round"/></g>' + '<text class="own" x="' + (gx + 18) + '" y="508" style="font-size:22px;font-weight:650;fill:#F4A79A">Here, -E is missing</text>', KP({ on: 5, now: [], wait: '@forgot' }));
    // without -E: one long text
    s += k.card(X, 540, 640, 88, k.mono4(X + 24, 594, 'refused<tspan fill="#B4553F" font-weight="700">|</tspan>expired<tspan fill="#B4553F" font-weight="700">|</tspan>timeout', 26) + text(X + 416, 576, 'One long text:', { s: 'font-size:22px;font-weight:650' }) + text(X + 416, 606, 'no line has it', { s: 'font-size:22px;' + RED }), { on: 6, now: ['6@itself'], wait: '@looks' }) + k.card(X + 660, 540, 428, 88, text(X + 684, 576, 'An empty answer?', B) + text(X + 684, 609, 'First check the pattern', { c: 'k' }), { on: 7, now: ['7@check'], wait: '@empty' });
    return { s: s, dy: 4, go: k.each(7, function (n, mv) { Q.forEach(function (q, i) { var x = X0 + i * (bw + gap), d = [X + i * 370 + 8 - x, 128 - 274], u0 = L(3, n === 3 ? '@pattern' : 0, 0); if (n === 3 && mv) k.fly('w15' + i, mv, [[0, d, 0], [u0 + i * 160, d, 0], [u0 + i * 160 + 120, d, 1, E], [u0 + i * 160 + 900, [0, 0], 1]]); else k.fly('w15' + i, false, [[0, [0, 0], n > 2 ? 1 : 0]]); }); }) };
  };

  // step 16: three lines of 48,000
  S[16] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 1088, a = X + 12, w = W - 24, y = function (i) { return 300 + i * 40; }, T = k.logTape('l16', X, 138, W, 56, 48000, { on: 0, now: [] });
    s += T.s + t.txt(X, 124, 'payments.log', { on: 0 }, { s: 'font-size:22px;font-weight:650' }) + t.txt(X + 160, 124, '48,000 lines', { on: 0 }, { c: 'k', s: 'font-size:22px' });
    s += t.term(X, 232, W, 212, 'Terminal', { on: 0, now: [] }) + part(k.promptOnly(a, y(0), 1), KP({ on: 0, off: '1@now', now: [] }));
    s += t.typ('t16', a, y(0), w, "$ grep -n -E 'refused|expired|timeout' payments.log", { on: 1, now: ['1@e', '1@n'], wait: 0 }, L(1, '@now', 0) + 60, 42);
    [['14583:', '11:17:42 WARN payments bank timeout: 3000 ms, second try', ['3@two']], ['28184:', '16:05:09 WARN payments bank timeout: 3000 ms, second try', ['3@two']], ['44612:', '22:00:03 WARN payments bank login refused: key expired', ['4@third', '5@line']]].forEach(function (q, i) { s += k.logOut(a, y(i + 1), w, q[0] + D + q[1], { on: 2, now: q[2], wait: L(2, '@three', 0) + i * 130 }); });
    s += k.tapeMark(T, 14583, AMB, { on: 2, now: [], wait: '@three' }) + k.tapeMark(T, 28184, AMB, { on: 2, now: [], wait: '@three+130' }) + k.tapeMark(T, 44612, GOOD, { on: 2, now: [], wait: '@three+260' }) + t.txt(T.at(44612) - 16, 124, 'Line 44612', { on: 5, wait: '@line' }, { a: 'middle', s: 'font-size:24px;font-weight:700;fill:#2F7D55' });
    var sun = function (x, yy) { var q = '', i; for (i = 0; i < 8; i++) q += '<path d="M0,-27 V-35" transform="rotate(' + i * 45 + ')" stroke="#C98A2B" stroke-width="4.500" stroke-linecap="round"/>'; return '<g class="own" transform="translate(' + x + ' ' + yy + ')"><circle r="19" fill="#F2BD62" stroke="#C98A2B" stroke-width="2"/>' + q + '</g>'; };
    s += k.card(X, 474, 348, 150, sun(X + 56, 549) + text(X + 108, 541, 'Daytime', B) + text(X + 108, 577, 'Payments continued', { c: 'k' }), { on: 3, now: ['3@daytime'], wait: '@daytime' });
    s += k.card(X + 370, 474, 348, 150, '<g class="own"><circle cx="' + (X + 432) + '" cy="549" r="34" fill="#2C4273"/><circle cx="' + (X + 444) + '" cy="539" r="28" fill="#fff"/></g>' + text(X + 488, 541, 'Ten in the evening', B) + text(X + 488, 577, 'The bank says no', { s: RED }), { on: 4, now: ['4@evening'], wait: '@evening' });
    s += k.card(X + 740, 474, 348, 150, k.known('key', X + 802, 549, 76) + text(X + 858, 541, 'The key', B) + text(X + 858, 577, 'Ends at 22:00', { s: RED }), { on: 6, now: ['6@key'], wait: '@key' });
    return k.typed({ s: s, dy: 4, go: {} }, 6);
  };
})();
