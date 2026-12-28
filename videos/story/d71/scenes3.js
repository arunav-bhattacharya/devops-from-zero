/* Steps 7 to 10: usual by hand. Five Mondays as columns, the average, the middle; then the file with twelve weeks, and the same hour on eight Mondays. All numbers are from orders.csv. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.NM, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, P = D.P, E = D.E, big = D.big, mid = D.mid, mono = D.mono;
  // five columns: 14 units for each order
  var V = [24, 26, 20, 27, 3], DAY = ['3 Aug', '10 Aug', '17 Aug', '24 Aug', '31 Aug'], U = 14, BASE = 596, CX = function (i) { return 118 + i * 132; }, CW = 92, Y = function (v) { return BASE - v * U; };
  var ORDER = [2, 3, 1, 4, 0];      // the place of each Monday in the order of the size

  S[7] = function () {
    var s = P(D.sheet(96, 96, 690, 548) + text(120, 134, 'Monday, 10:00 to 11:00: orders', { s: 'font-size:25px;font-weight:700' }), { on: 0, now: ['1@monday'] }) + D.ground(110, BASE, 660, { on: 0 });
    s += V.map(function (v, i) { return P('<rect class="own" x="' + CX(i) + '" y="260" width="' + CW + '" height="332" rx="12" fill="#F6F9FE" stroke="#A9B9D6" stroke-width="1.8" stroke-dasharray="9 8"/>' + big(CX(i) + CW / 2, 440, '?', 44, '#8794AE'), { on: 0, off: 2 }); }).join('') + V.map(function (v, i) { return D.col('c7' + i, CX(i), BASE, CW, v * U, v, { on: 2, wait: ['@twenty', '@six', '@twenty#3', '@seven', '@three'][i], now: i === 4 ? ['4@three'] : [] }, { kind: i === 4 ? 'grey' : 'blue', label: DAY[i] }); }).join('');
    s += P('<path class="own" d="M110,' + Y(24) + ' H770" stroke="#1F3A78" stroke-width="3.4" stroke-dasharray="10 7"/>' + D.pill(706, Y(24) - 28, 'about 24?', 'blue', 23), { on: 3, wait: '@twenty' });
    s += P(D.cal(CX(4) + CW / 2, 442, 84, 'Holiday', 'red'), { on: 4, wait: '@holiday' });
    s += P('<path class="own" d="M110,' + Y(20) + ' H770" stroke="#B4553F" stroke-width="4"/>' + D.pill(706, Y(20) + 28, 'average: 20', 'bad', 23), { on: 6, wait: '@twenty' });
    // at the right: who asks, then the sum
    s += D.face('Nina', 996, 296, 2.2, 'Nina', { on: 0, off: 5, now: ['1@nina'] }) + D.words(826, 372, 358, 104, ['What is usual', 'in this hour?'], { on: 3, off: 5, wait: 0 }, 'blue', 27) + D.words(826, 506, 358, 104, ['The 3 does not fit', 'It was a holiday'], { on: 4, off: 5, wait: '@fit' }, 'bad', 27);
    s += part(D.sheet(826, 96, 358, 380) + text(852, 142, 'The average', { s: 'font-size:28px;font-weight:700' }), KP({ on: 5, now: ['5@average'], wait: 0 })) + V.map(function (v, i) { return P(big(1080, 192 + i * 36, v, 28, 0, 'end') + (i ? big(1010, 192 + i * 36, '+', 26, '#5F6F8C') : ''), { on: 5, wait: L(5, '@add', 0) + i * 170 }); }).join('') + P('<path class="own" d="M990,352 H1096" stroke="#1F2A44" stroke-width="3"/>' + big(1080, 388, '100', 30, 0, 'end'), { on: 5, wait: '@hundred' }) + P(big(1005, 446, '100 / 5 = 20', 34, '#24478A'), { on: 5, wait: '@divide' });
    s += D.words(826, 506, 358, 130, ['One holiday pulled', 'the average down'], { on: 6, wait: '@pulled' }, 'bad', 27);
    return { s: s, dy: 0 };
  };

  S[8] = function () {
    var s = P(D.sheet(96, 96, 690, 548) + text(120, 134, 'The same five Mondays', { s: 'font-size:25px;font-weight:700' }), { on: 0, off: '1@order' }) + P(D.sheet(96, 96, 690, 548) + text(120, 134, 'In order, from small to large', { s: 'font-size:25px;font-weight:700' }), { on: 1, wait: '@order' }) + D.ground(110, BASE, 660, { on: 0 });
    s += P('<rect class="own" x="' + (CX(2) - 14) + '" y="' + (Y(24) - 58) + '" width="' + (CW + 28) + '" height="' + (24 * U + 100) + '" rx="16" fill="#E1F0E6" stroke="#3F8F5F" stroke-width="3.4"/>', { on: 2, wait: '@middle' });
    s += V.map(function (v, i) { return i === 4 ? D.col('c84', CX(4), BASE, CW, 3 * U, 3, { on: 0, off: '4@zero' }, { kind: 'grey' }) + D.col('c8z', CX(4), BASE, CW, 0, 0, { on: 4, wait: '@zero' }, { kind: 'grey' }) : D.col('c8' + i, CX(i), BASE, CW, v * U, v, { on: 0 }, { kind: i === 0 ? 'blue' : 'blue' }); }).join('');
    // the places: two at the left, two at the right
    s += P(D.pill(CX(0) + CW + 20, 236, '2 are smaller', 'grey', 23), { on: 2, wait: '@smaller' }) + P(D.pill(CX(3) + CW + 20, 160, '2 are larger', 'grey', 23), { on: 2, wait: '@larger' });
    s += [[0, 1], [1, 2], [3, 1], [4, 2]].map(function (q, i) { return P('<g class="own"><circle cx="' + (CX(q[0]) + CW / 2) + '" cy="620" r="16" fill="' + (i < 2 ? '#5F6F8C' : '#5F6F8C') + '"/></g><text x="' + (CX(q[0]) + CW / 2) + '" y="627.4" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + q[1] + '</text>', { on: 5, wait: i < 2 ? '@left' : '@right' }); }).join('');
    s += P(D.pill(CX(2) + CW / 2, 620, 'The median', 'good', 24), { on: 6, wait: '@name' });
    // average and middle, side by side
    var card = function (y, name, a, b, kind, o) { return part(D.sheet(826, y, 358, 156) + text(852, y + 44, name, { s: 'font-size:26px;font-weight:700' }), KP({ on: 0, now: o.now })); };
    s += part(D.sheet(826, 96, 358, 170) + text(852, 142, 'The average', { s: 'font-size:26px;font-weight:700' }), KP({ on: 0, now: ['4@average'] })) + P(big(1005, 220, '20', 52), { on: 0, off: '4@falls' }) + P(big(900, 220, '20', 40, '#8794AE') + k.arrow('M942,206 H1002', [1014, 206], '#B4553F', { w: 3.6, k: 1.3 }) + big(1096, 222, '19.4', 52, '#8E3A26'), { on: 4, wait: '@falls' });
    s += part(D.sheet(826, 288, 358, 170) + text(852, 334, 'The one in the middle', { s: 'font-size:26px;font-weight:700' }), KP({ on: 2, now: ['2@middle', '4@middle'], wait: '@middle' })) + P(big(1005, 412, '?', 52, '#8794AE'), { on: 2, off: '3@twenty', wait: '@middle' }) + P(big(1005, 412, '24', 52, '#1F5B3E'), { on: 3, off: '4@middle', wait: '@twenty' }) + P(big(900, 412, '24', 40, '#8794AE') + k.arrow('M942,398 H1002', [1014, 398], '#3F8F5F', { w: 3.6, k: 1.3 }) + big(1096, 414, '24', 52, '#1F5B3E'), { on: 4, wait: '@middle' });
    s += D.words(826, 480, 358, 164, ['It counts how many', 'stand left and right,', 'not how far away'], { on: 5, off: 6, wait: '@counts' }, 'blue', 26) + part(D.sheet(826, 480, 358, 164) + big(1005, 556, 'Median', 44, '#24478A') + mid(1005, 606, 'the value in the middle'), KP({ on: 6, now: ['6@median'], wait: '@name' }));
    var go = D.each(6, function (n, mv) { V.forEach(function (v, i) { var id = 'c8' + i, to = [(ORDER[i] - i) * 132, 0], a = n === 1 ? L(1, '@order', 0) : 0; k.fly(id, mv, n === 1 && mv ? [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 900, to, 1]] : [[0, n ? to : [0, 0], 1]]); }); k.fly('c8z', false, [[0, [-4 * 132, 0], 1]]); });
    return { s: s, dy: 0, go: go };
  };

  S[9] = function () {
    k.dir = 'normal-or-not';
    var s = '', i, X = 96, TY = 300, TW = 568;
    // from the database to the file
    s += P(D.sheet(X, 96, 1088, 180), { on: 0 }) + part('<rect class="hl" x="112" y="104" width="196" height="164" rx="18"/>' + k.known('database', 210, 164, 88) + mid(210, 240, 'Database'), KP({ on: 0, now: ['1@database'] })) + P([0, 1, 2].map(function (i) { return '<g transform="translate(' + (350 + i * 21) + ' ' + (140 + i * 20) + ')">' + k.nbSlip({ n: 1040 + i, t: ['saw', 'drill', 'hammer'][i], z: 1 }) + '</g>'; }).join('') + mid(374, 254, 'all orders', 'font-size:22px;font-weight:600'), { on: 1, wait: '@orders' });
    s += D.arrow('M450,170 H502', [514, 170], { on: 2, wait: '@counts' }) + [0, 1, 2, 3, 4, 5].map(function (i) { return P('<rect class="own" x="' + (530 + i * 48) + '" y="138" width="42" height="64" rx="7" fill="#EAF1FC" stroke="#8DA9D8" stroke-width="1.8"/>' + big(551 + i * 48, 181, D.MON.now[i + 7 > 11 ? 5 : i + 7], 27), { on: 2, wait: L(2, '@counts', 0) + 150 + i * 110 }); }).join('') + P(mid(674, 240, 'one number for each hour'), { on: 2, wait: '@hour' }) + D.arrow('M826,170 H880', [892, 170], { on: 2, wait: '@file' });
    var F = k.file(908, 128, 'orders.csv', { on: 2, wait: '@orderscsv', now: ['2@file', '6@numbers'] }, { w: 250 }); s += F.s + P(D.pill(1033, 224, 'A script made the numbers', 'warn', 20), { on: 6, wait: '@script' });
    s += D.face('Nina', 270, 560, 2.5, 'Nina', { on: 0, off: 3 }) + D.words(470, 330, 714, 130, ['Five Mondays are not enough'], { on: 1, off: 3, wait: '@more' }, 'grey', 34) + D.words(470, 484, 714, 130, ['Count the orders of each hour'], { on: 2, off: 3, wait: '@counts' }, 'blue', 34);
    // the terminal
    s += D.term(X, TY, TW, 340, { on: 3, wait: 0 });
    var c = function (i, q, o) { return D.line(X, TY, TW, i, q, o); };
    s += c(0, '$ wc -l orders.csv', { on: 3, now: ['3@tool', '3@counts'], wait: 0 }) + c(1, '    2016 orders.csv', { on: 3, wait: '@thousand', now: ['3@thousand'] }) + c(2, '$ tail -n 3 orders.csv', { on: 4, now: ['4@tail'], wait: 0 }) + ['21:00,6', '22:00,0', '23:00,2'].map(function (q, i) { return c(3 + i, '2026-10-04 Sun ' + q, { on: 4, wait: '@prints', now: i === 2 ? ['5@last'] : [] }); }).join('');
    // at the right: what the count means, the four pieces of a line, the last line in words
    s += part(D.sheet(690, TY, 494, 92) + mid(937, TY + 40, '24 hours x 7 days x 12 weeks') + big(937, TY + 76, '= 2,016 hours', 28, '#24478A'), KP({ on: 3, now: ['3@twelve'], wait: '@hours' }));
    var A = k.anatomy(692, 448, [['2026-10-04', 'date', { on: 4, wait: '@line' }, '#46536C'], ['Sun', 'day', { on: 4, wait: '@line' }, '#5E7FB8'], ['23:00', 'hour', { on: 4, wait: '@hour' }, '#2F6FD8'], ['2', 'orders', { on: 4, wait: '@orders' }, '#3F8F5F']], { gap: 13 }); s += A.s;
    s += D.words(690, 558, 494, 82, ['Sunday, 23:00 to 24:00: 2 orders'], { on: 5, wait: '@sunday' }, 'blue', 26);
    return { s: s, dy: 0 };
  };

  // step 10: eight Mondays. 13 units for each order
  var V8 = [24, 26, 20, 27, 3, 21, 28, 24], D8 = ['3 Aug', '10 Aug', '17 Aug', '24 Aug', '31 Aug', '7 Sept', '14 Sept', '21 Sept'], P8 = [3, 5, 1, 6, 0, 2, 7, 4], X8 = function (i) { return 116 + i * 94; };
  S[10] = function () {
    k.dir = 'normal-or-not';
    var s = '', X = 96, W = 716, FULL = ['2026-08-03', '2026-08-10', '2026-08-17', '2026-08-24', '2026-08-31', '2026-09-07', '2026-09-14', '2026-09-21', '2026-09-28'];
    s += D.term(X, 96, W, 548, { on: 0, off: 3 }) + D.line(X, 96, W, 0, '$ grep "Mon 10:00" orders.csv | tail -n 9', { on: 1, off: 3, now: ['1@grep', '1@tail'], wait: 0 });
    s += FULL.map(function (q, i) { return t.cmd(X + 10, 160 + 48 + i * 44, W - 20, q + ' Mon 10:00,' + V8.concat([3])[i], { on: 1, off: 3, now: i === 8 ? ['2@last'] : [], wait: '@prints' }, i === 8 ? 0 : 0); }).join('');
    s += P('<rect class="own" x="' + (X + 14) + '" y="186" width="480" height="' + (8 * 44) + '" rx="10" fill="none" stroke="#5DB974" stroke-width="3.4"/>', { on: 2, off: 3, wait: '@eight' }) + D.words(846, 186, 338, 352, ['8 weeks:', 'the shop worked'], { on: 2, off: 3, wait: '@eight' }, 'good', 28) + P('<rect class="own" x="' + (X + 14) + '" y="541" width="480" height="42" rx="10" fill="none" stroke="#E08A76" stroke-width="3.4"/>', { on: 2, off: 3, wait: '@last' }) + D.words(846, 556, 338, 88, ['The day of the fault', '3 orders'], { on: 2, off: 3, wait: '@fault' }, 'bad', 25);
    s += part(D.sheet(846, 96, 338, 74) + mid(1015, 142, 'Only Mondays at ten', 'font-size:25px;font-weight:700'), KP({ on: 1, off: 3, now: [], wait: '@mon' }));
    // the columns
    s += P(D.sheet(96, 96, 790, 548) + text(120, 134, 'Monday, 10:00 to 11:00: eight weeks', { s: 'font-size:25px;font-weight:700' }), { on: 3, wait: 0 }) + D.ground(108, 596, 766, { on: 3, wait: 0 });
    s += P('<rect class="own" x="' + (X8(3) - 12) + '" y="222" width="190" height="416" rx="16" fill="#E1F0E6" stroke="#3F8F5F" stroke-width="3.4"/>', { on: 4, wait: '@two' });
    s += V8.map(function (v, i) { return D.col('c10' + i, X8(i), 596, 72, v * 13, v, { on: 3, wait: i * 40, now: v === 3 ? ['6@strange'] : [] }, { kind: v === 3 ? 'grey' : 'blue' }); }).join('');
    s += P(mid(X8(3) + 83, 627, 'in the middle', 'font-size:22px;font-weight:650;fill:#1F5B3E'), { on: 4, wait: '@middle' });
    s += D.words(914, 96, 270, 236, ['In order:', 'from small', 'to large'], { on: 3, off: '4@halfway', wait: '@order' }, 'grey', 28) + D.words(914, 96, 270, 236, ['An even number:', 'take the value', 'halfway between', 'the two'], { on: 4, off: 6, wait: '@halfway' }, 'blue', 26) + D.words(914, 354, 270, 104, ['24 and 24: so 24'], { on: 5, off: 6, wait: '@both' }, 'good', 26) + D.words(914, 96, 270, 190, ['Why 8 weeks?', 'One strange day', 'moves it a little'], { on: 6, wait: '@eight' }, 'good', 26) + D.words(914, 306, 270, 152, ['Much older:', 'a different shop'], { on: 7, wait: '@older' }, 'grey', 26);
    s += part(D.sheet(914, 480, 270, 164) + mid(1049, 522, 'Monday, 10:00') + big(1049, 584, '24', 58, '#24478A') + mid(1049, 624, 'orders are usual'), KP({ on: 5, now: ['5@usual'], wait: '@monday' }));
    return { s: s, dy: 0, go: D.each(5, function (n, mv) { V8.forEach(function (v, i) { var to = [(P8[i] - i) * 94, 0], a = n === 3 ? L(3, '@order', 0) : 0; k.fly('c10' + i, mv, n === 3 && mv ? [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 1000, to, 1]] : [[0, n > 3 ? to : n === 3 ? to : [0, 0], 1]]); }); }) };
  };
})();
