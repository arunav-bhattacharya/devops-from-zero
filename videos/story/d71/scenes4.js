/* Steps 11 to 16: how far away is still normal? One line of numbers stays for all of them: the distances, the spread, three times the spread, the band, the anomaly. Then an hour with a spread of zero. */
(function () {
  var k = KIT, S = k.S, t = k.work, W = k.watch, D = k.NM, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, P = D.P, E = D.E, big = D.big, mid = D.mid;
  var V8 = [24, 26, 20, 27, 3, 21, 28, 24], DIST = [0, 0, 2, 3, 3, 4, 4, 21];
  // the line: 0 to 35 orders, 28 units for each order
  var AX = 150, AW = 980, X = function (v) { return AX + v * 28; }, line = function (y, o) { return D.axis(AX, y, AW, 0, 35, 5, o, 23).s; };
  // the eight Mondays on it; the two with 24 stand on each other
  var dots = function (y, o, kind) { return V8.map(function (v, i) { return P(D.dot(X(v), y - 20 - (i === 7 ? 29 : 0), kind || (v === 3 ? 'grey' : 'blue')), typeof o === 'function' ? o(i) : o); }).join(''); };
  var usual = function (y, top, o) { return P('<path class="own" d="M' + X(24) + ',' + (y - 64) + ' V' + (top + 20) + '" stroke="#1F3A78" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>' + D.pill(X(24), top, 'usual: 24', 'blue', 24), o); };
  var cards = function (id, y, h, z, o) { return DIST.map(function (v, i) { return part((id ? '<g id="' + id + i + '">' : '<g>') + D.sheet(108 + i * 134, y, 118, h) + big(167 + i * 134, y + h / 2 + z * .36, v, z) + '</g>', KP(Object.assign({ now: [] }, o(i)))); }).join(''); };

  S[11] = function () {
    var Y = 424, s = P(D.sheet(96, 96, 1088, 390), { on: 0 }) + line(Y, { on: 0 }) + usual(Y, 134, { on: 0, now: ['1@twenty'] });
    s += dots(Y, function (i) { return { on: 2, wait: L(2, '@mondays', 0) + i * 70 }; });
    s += P(D.pill(X(21) - 6, 250, '21 ?', 'grey', 24) + '<path class="own" d="M' + X(21) + ',276 V' + (Y - 10) + '" stroke="#8794AE" stroke-width="2.6"/>', { on: 1, off: 2, wait: '@one' }) + P(D.pill(X(15), 250, '15 ?', 'grey', 24) + '<path class="own" d="M' + X(15) + ',276 V' + (Y - 10) + '" stroke="#8794AE" stroke-width="2.6"/>', { on: 1, off: 2, wait: '@fifteen' });
    // the distances: each one has its own height, so that no arrow lies on another one
    var R = [[26, 352, 2, 3, '@two'], [20, 312, 4, 3, '@four'], [21, 352, 3, 4, 0], [27, 306, 3, 4, 240], [28, 260, 4, 4, 480], [3, 262, 21, 4, 720]];
    s += R.map(function (q) { return D.reach(X(24), X(q[0]), q[1], q[2], { on: q[3], wait: typeof q[4] === 'string' ? q[4] : L(4, '@eight', 0) - 400 + q[4], now: q[4] === '@two' ? ['3@twenty'] : [] }, q[0] === 3 ? '#B4553F' : '#3F74C4'); }).join('') + P(D.pill(X(24) + 112, 188, 'two are 0 away', 'grey', 21), { on: 4, wait: '@do', off: 6 });
    s += D.words(96, 506, 1088, 138, ['Are 21 orders still normal? And 15?'], { on: 1, off: 2, wait: '@one' }, 'grey', 32) + D.words(96, 506, 1088, 138, ['How far away from 24 was each old Monday?'], { on: 2, off: 3, wait: '@far' }, 'blue', 32) + D.words(96, 506, 1088, 138, ['Above or below: only the distance counts'], { on: 3, off: '4@order', wait: '@above' }, 'blue', 32);
    // the distances in order
    s += P(text(108, 526, 'How far away? In order:', { s: 'font-size:23px;font-weight:650' }), { on: 4, wait: '@order' }) + DIST.map(function (v, i) { return P('<rect class="own" x="' + (108 + i * 134) + '" y="544" width="118" height="92" rx="14" fill="#F6F9FE" stroke="#A9B9D6" stroke-width="1.8" stroke-dasharray="8 7"/>', { on: 4, wait: '@order' }); }).join('');
    s += cards('d11', 544, 92, 44, function (i) { return { on: 5, wait: ['@zero', '@zero#2', '@two', '@three', '@three#2', '@four', '@four#2', '@twenty'][i] }; });
    s += P(D.cal(X(3) + 12, 320, 76, 'Holiday', 'red') + D.panel(1046, 544, 118, 92, 'bad') + big(1105, 606, 21, 44, '#8E3A26'), { on: 6, wait: '@holiday' });
    return { s: s, dy: 0, go: D.each(6, function (n, mv) { DIST.forEach(function (v, i) { k.fly('d11' + i, false, [[0, [0, 0], 1]]); }); }) };
  };

  S[12] = function () {
    var s = P(D.sheet(96, 92, 1088, 170) + text(120, 128, 'How far each Monday is away from 24', { s: 'font-size:23px;font-weight:650' }), { on: 0, now: ['1@distances'] });
    s += P('<rect class="own" x="' + (108 + 3 * 134 - 8) + '" y="140" width="268" height="112" rx="18" fill="#E1F0E6" stroke="#3F8F5F" stroke-width="3.4"/>', { on: 3, wait: '@middle' });
    s += cards('', 148, 96, 44, function (i) { return { on: 0, now: i === 3 || i === 4 ? ['3@three'] : [] }; }) + P(D.panel(1046, 148, 118, 96, 'bad') + big(1105, 212, 21, 44, '#8E3A26'), { on: 2, wait: '@holiday' });
    s += P(D.panel(836, 286, 348, 92, 'bad') + text(860, 342, 'The average', { s: 'font-size:25px;font-weight:650;fill:#8E3A26' }) + big(1160, 346, '4.6', 40, '#8E3A26', 'end'), { on: 2, off: 5, wait: '@average' }) + D.arrow('M1105,250 V270', [1105, 282], { on: 2, off: 5, wait: '@holiday' }, D.CLAY, 90) + P(D.panel(96, 286, 716, 92, 'good') + text(120, 342, 'The middle distance', { s: 'font-size:25px;font-weight:650;fill:#1F5B3E' }) + big(788, 346, '3 orders', 40, '#1F5B3E', 'end'), { on: 3, off: 5, wait: '@distance' });
    // the spread on the line
    s += P(D.sheet(96, 402, 1088, 242), { on: 0, off: 5 }) + line(588, { on: 0, off: 5 }) + dots(588, { on: 0, off: 5 }) + D.words(96, 286, 716, 92, ['One number for all eight: which one?'], { on: 1, off: '3@distance', wait: '@one' }, 'blue', 28) + D.reach(X(24), X(27), 500, 3, { on: 4, off: 5, wait: '@spread' }, '#2F74DA') + D.reach(X(24), X(21), 500, 3, { on: 4, off: 5, wait: '@spread' }, '#2F74DA') + part(big(120, 470, 'The spread: 3 orders', 38, '#24478A', 'start') + text(120, 512, 'So much does this hour usually move'), KP({ on: 4, off: 5, now: [], wait: '@spread' }));
    // small and large
    [['A small spread', 'All Mondays are almost the same', 96, [-41, -41, -14, -14, 13, 13, 40, 40], 40, 5, '@small', '@same'], ['A large spread', 'The Mondays jump', 652, [-205, -150, -80, 0, 60, 120, 178, 215], 150, 6, '@large', '@jump']].forEach(function (q, j) {
      var cx = q[2] + 266, y = 500; s += part(D.sheet(q[2], 286, 532, 358) + big(cx, 340, q[0], 34, '#24478A') + '<path class="own" d="M' + (cx - 232) + ',' + y + ' h464" stroke="#5F6F8C" stroke-width="3" stroke-linecap="round"/><path class="own" d="M' + cx + ',' + (y - 74) + ' v88" stroke="#1F3A78" stroke-width="3" stroke-dasharray="3 7"/>', KP({ on: q[5], now: [], wait: q[6] })) + q[3].map(function (d, i) { return P(D.dot(cx + d, y - 18 - (j ? 0 : i % 2 * 27), 'blue', 12), { on: q[5], wait: L(q[5], q[6], 0) + 150 + i * 60 }); }).join('') + D.reach(cx, cx + q[4], 552, '', { on: q[5], wait: q[7] }, '#2F74DA') + P(mid(cx, 612, q[1], 'font-size:26px;font-weight:650'), { on: q[5], wait: q[7] }); });
    return { s: s, dy: 0 };
  };

  // the line of steps 13 to 15
  var bellAt = function (v, y, o) { return P('<g class="own"><circle cx="' + X(v) + '" cy="' + y + '" r="23" fill="#fff" stroke="#B4553F" stroke-width="2.6"/></g>' + W.bellD(X(v), y, 27, '#B4553F'), o); };
  S[13] = function () {
    var Y = 410, s = P(D.sheet(96, 96, 1088, 388), { on: 0 }), i;
    s += D.band(X(21), X(27), Y, 200, { on: 1, wait: '@one' }, 'blue');
    for (i = 1; i < 3; i++) s += D.band(X(24 - 3 * (i + 1)), X(24 - 3 * i), Y, 200, { on: 4, wait: L(4, '@three', 0) + i * 330 - 200 }, 'blue') + D.band(X(24 + 3 * i), X(24 + 3 * (i + 1)), Y, 200, { on: 4, wait: L(4, '@three', 0) + i * 330 - 200 }, 'blue');
    s += line(Y, { on: 0 }) + dots(Y, { on: 0 }) + P(D.cal(X(3), Y - 102, 74, 'Holiday', 'red'), { on: 0 }) + usual(Y, 134, { on: 0 });
    s += P(D.pill(X(21) + 84, 182, 'one spread', 'blue', 22), { on: 1, off: '4@three', wait: '@spread' });
    [[20, '@twenty'], [28, '@eight']].forEach(function (q) { s += bellAt(q[0], Y - 78, { on: 3, off: '4@three', wait: '@rings' }) + P(k.tick(X(q[0]), Y + 55) , { on: 2, wait: '@healthy' }) + P('<circle class="own" cx="' + X(q[0]) + '" cy="' + (Y - 20) + '" r="21" fill="none" stroke="#2F74DA" stroke-width="4"/>', { on: 2, wait: q[1] }); });
    // below: what the narrow rule does, then the sum
    s += D.words(96, 502, 532, 142, ['20 and 28 are outside', 'But the shop was healthy'], { on: 2, off: '4@three', wait: '@healthy' }, 'good', 28) + D.words(652, 502, 532, 142, ['The alarm rings on good days', 'The rule needs more room'], { on: 3, off: '4@three', wait: '@rings' }, 'bad', 28);
    s += part(D.sheet(96, 502, 532, 142) + text(124, 552, 'Three times the spread', { s: 'font-size:26px;font-weight:700' }), KP({ on: 4, now: [], wait: '@three' })) + P(big(124, 612, '3 x 3 = 9 orders', 42, '#24478A', 'start'), { on: 4, wait: '@nine' });
    s += D.words(652, 502, 532, 142, ['Why 3, and not 2 or 4?', 'A first choice: she counts later'], { on: 5, wait: '@three' }, 'warn', 28);
    return { s: s, dy: 0 };
  };

  S[14] = function () {
    var Y = 440, s = P(D.sheet(96, 96, 1088, 406), { on: 0 });
    s += D.band(X(15), X(33), Y, 220, { on: 0, off: '2@normal' }, 'blue') + D.band(X(15), X(33), Y, 220, { on: 2, wait: '@normal' }, 'good') + line(Y, { on: 0 }) + dots(Y, { on: 0 });
    s += P(D.pill(X(19.4), 262, 'The band', 'good', 30), { on: 2, wait: '@band' }) + P(D.pill(X(15), 194, '15', 'good', 28), { on: 1, wait: '@fifteen' }) + P(D.pill(X(33), 194, '33', 'good', 28), { on: 1, off: '5@lower', wait: '@thirty' });
    s += P('<rect class="own" x="' + (X(24) + 16) + '" y="' + (Y - 224) + '" width="' + (X(35) - X(24) + 18) + '" height="222" fill="#fff" fill-opacity=".72"/>', { on: 5, wait: '@lower' }) + P('<path class="own" d="M' + X(15) + ',' + (Y - 220) + ' V' + (Y - 2) + '" stroke="#2F7D55" stroke-width="10" stroke-linecap="round"/>', { on: 5, wait: '@lower' });
    s += P(D.dot(X(3), Y - 52, 'bad', 14), { on: 3, wait: '@three' }) + D.words(108, 296, 250, 66, ['Fault: 3 orders'], { on: 3, wait: '@fault' }, 'bad', 25) + D.reach(X(15) - 8, X(3) + 22, 282, '', { on: 3, wait: '@below' }, '#B4553F');
    // the sums, then the other side, then the choice
    s += P(D.sheet(96, 524, 346, 120) + mid(269, 568, 'Lower edge') + big(269, 618, '24 − 9 = 15', 34, '#1F5B3E'), { on: 1, wait: '@minus', now: ['5@lower'] }) + P(D.sheet(466, 524, 346, 120) + mid(639, 568, 'Upper edge') + big(639, 618, '24 + 9 = 33', 34, '#1F5B3E'), { on: 1, wait: '@plus', off: '5@lower' }) + P('<g opacity=".5">' + D.sheet(466, 524, 346, 120) + mid(639, 568, 'Upper edge') + big(639, 618, 'not used now', 30, '#5F6F8C') + '</g>', { on: 5, wait: '@lower' });
    s += P(D.panel(836, 524, 348, 120, 'warn') + text(860, 570, 'Too many orders?', { s: 'font-weight:650;fill:#6B4E0E' }) , { on: 4, off: 5, wait: '@many' }) + P(text(860, 614, 'A drill: 1 cent', { s: 'font-size:30px;font-weight:700;fill:#6B4E0E' }), { on: 4, off: 5, wait: '@drill' }) + D.words(836, 524, 348, 120, ['Lost orders:', 'only the lower edge'], { on: 5, wait: '@lost' }, 'good', 26);
    s += P(D.dot(X(35) + 6, Y - 52, 'bad', 14) + D.pill(X(35) - 14, 290, 'more', 'warn', 22), { on: 4, off: 5, wait: '@many' });
    return { s: s, dy: 0 };
  };

  S[15] = function () {
    var Y = 330, s = P(D.sheet(96, 92, 1088, 300), { on: 0 });
    s += D.band(X(15), X(33), Y, 160, { on: 0 }, 'good') + line(Y, { on: 0 }) + V8.map(function (v, i) { return v === 3 ? '' : P(D.dot(X(v), Y - 20 - (i === 7 ? 29 : 0), 'blue'), { on: 0 }); }).join('') + P(mid(X(24), 214, 'The band', 'font-size:27px;font-weight:700;fill:#1F5B3E'), { on: 0 });
    s += P(D.dot(X(3) - 17, Y - 22, 'bad', 14), { on: 0 }) + P(D.pill(X(3) + 34, 208, 'An anomaly', 'bad', 27) + '<path class="own" d="M' + (X(3) - 17) + ',234 V' + (Y - 44) + '" stroke="#B4553F" stroke-width="3"/>', { on: 1, wait: '@anomaly' });
    s += P(D.dot(X(3) + 17, Y - 22, 'grey', 14), { on: 3, wait: '@holiday' });
    s += D.words(96, 416, 532, 104, ['Unusual does not mean broken'], { on: 2, off: 4, wait: '@broken' }, 'blue', 28) + D.words(652, 416, 532, 104, ['Unusual means: look here'], { on: 2, off: 4, wait: '@look' }, 'good', 28);
    s += P(D.panel(96, 540, 532, 104, 'bad') + D.dot(134, 592, 'bad', 15) + text(166, 601, 'Fault: 3 orders, half of the list', { s: D.RED }), { on: 3, off: 4, wait: '@three' }) + P(D.panel(652, 540, 532, 104, 'good') + D.cal(702, 592, 66, '', 'red') + text(752, 601, 'Holiday: 3 orders, a healthy shop', { s: D.GRN }), { on: 3, off: 4, wait: '@holiday' });
    s += part(D.sheet(96, 416, 532, 228) + big(362, 476, 'AIOps', 40, '#24478A') + mid(362, 526, 'Programs look for a pattern') + mid(362, 562, 'in the numbers and alarms') + mid(362, 610, 'A person decides', 'font-weight:700'), KP({ on: 4, now: ['4@aiops'], wait: '@aiops' }));
    s += part(D.sheet(652, 416, 532, 228) + mid(918, 610, 'You found it with 8 numbers', 'font-size:26px;font-weight:700'), KP({ on: 5, now: ['5@you'], wait: '@you' })) + [3, 20, 21, 24, 24, 26, 27, 28].map(function (v, i) { return P('<rect class="own" x="' + (672 + i % 4 * 126) + '" y="' + (434 + Math.floor(i / 4) * 70) + '" width="114" height="58" rx="11" fill="#EAF1FC" stroke="#8DA9D8" stroke-width="1.6"/>' + big(729 + i % 4 * 126, 474 + Math.floor(i / 4) * 70, v, 30), { on: 5, wait: L(5, '@you', 0) + 200 + i * 80 }); }).join('');
    return { s: s, dy: 0 };
  };

  // an hour with five orders each week. Its own line: -2 to 12
  S[16] = function () {
    var X5 = function (v) { return 136 + (v + 2) * 50; }, Y = 560, s = '', i;
    s += P(D.sheet(96, 92, 780, 236) + text(120, 128, 'One hour, eight weeks: orders', { s: 'font-size:23px;font-weight:650' }), { on: 0, now: ['1@hour'] });
    for (i = 0; i < 8; i++) s += P('<rect class="own" x="' + (118 + i * 93) + '" y="142" width="82" height="62" rx="11" fill="#EAF1FC" stroke="#8DA9D8" stroke-width="1.6"/>' + big(159 + i * 93, 185, 5, 34), { on: 1, wait: L(1, '@five', 0) + i * 110 }) + P('<rect class="own" x="' + (118 + i * 93) + '" y="250" width="82" height="62" rx="11" fill="#F1F4F9" stroke="#B7C3D6" stroke-width="1.6"/>' + big(159 + i * 93, 293, 0, 34), { on: 2, wait: L(2, '@distances', 0) + i * 60 });
    s += P(text(120, 236, 'How far away from 5', { s: 'font-size:23px;font-weight:650' }), { on: 2, wait: '@distances' });
    s += P(D.sheet(900, 92, 284, 236) + mid(1042, 134, 'The spread', 'font-size:25px;font-weight:700'), { on: 2, wait: '@spread' }) + P(big(1042, 204, '0', 62), { on: 2, off: '5@two', wait: '@spread' }) + P(big(1042, 278, '3 x 0 = 0', 38, '#8E3A26'), { on: 2, off: '5@two', wait: '@three' });
    s += P(big(1042, 194, '2', 62, '#1F5B3E') + mid(1042, 232, 'the smallest one', D.GRN) + big(1042, 292, '3 x 2 = 6', 38, '#1F5B3E'), { on: 5, wait: '@two' });
    s += P(D.sheet(96, 350, 780, 294), { on: 1, wait: '@five' }) + D.band(X5(-1), X5(11), Y, 130, { on: 5, wait: '@smallest' }, 'good') + P('<path class="own" d="M' + X5(5) + ',' + (Y - 4) + ' v-126" stroke="#3F8F5F" stroke-width="7" stroke-linecap="round"/>', { on: 3, off: '5@smallest', wait: 0 }) + D.axis(136, Y, 700, -2, 12, 2, { on: 1, wait: '@five' }).s + P(D.dot(X5(5), Y - 24, 'blue', 14), { on: 1, wait: '@each' }) + P(D.pill(X5(5), 454, 'all eight weeks: 5', 'blue', 22), { on: 1, off: 3, wait: '@each' });
    s += P(D.pill(X5(5) + 118, 454, 'only 5 is normal', 'good', 22), { on: 3, off: '5@smallest', wait: '@normal' }) + P(D.dot(X5(4), Y - 24, 'bad', 14), { on: 3, off: '5@smallest', wait: '@less' }) + P(D.dot(X5(4), Y - 24, 'blue', 14), { on: 5, wait: '@smallest' }) + P('<g class="own"><circle cx="' + X5(4) + '" cy="' + (Y - 76) + '" r="24" fill="#fff" stroke="#B4553F" stroke-width="2.6"/></g>' + W.bellD(X5(4), Y - 76, 28, '#B4553F'), { on: 3, off: '5@smallest', wait: '@alarm' });
    s += P(D.pill(X5(5), 394, 'the band: up to 6 away', 'good', 24), { on: 5, wait: '@smaller' });
    s += D.face('cu11', 1042, 482, 1.5, 0, { on: 4, off: 5, wait: '@customer' }) + D.words(900, 512, 284, 132, ['No time today', 'I buy it tomorrow'], { on: 4, off: 5, wait: '@tomorrow' }, 'grey', 25);
    s += D.words(900, 350, 284, 132, ['Spread below 2?', 'Take 2'], { on: 5, wait: '@smaller' }, 'good', 27);
    s += P('<rect class="own" x="112" y="' + (Y - 128) + '" width="' + (X5(0) - 112) + '" height="126" fill="#98A5BC" fill-opacity=".45"/>' + D.pill(X5(-1) + 6, 394, '−1', 'warn', 26), { on: 7, wait: '@price' }) + D.words(900, 502, 284, 142, ['Why 2?', 'Most hours of the day', 'move by 2 or more'], { on: 6, off: 7, wait: '@two' }, 'blue', 24) + D.words(900, 502, 284, 142, ['5 − 6 = −1', 'No hour is so low:', 'more in the night'], { on: 7, wait: '@price' }, 'warn', 25);
    return { s: s, dy: 0 };
  };
})();
