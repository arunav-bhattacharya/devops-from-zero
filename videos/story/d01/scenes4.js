/* Steps 17 to 25: the list of ten deployments and its five numbers, a number is not a target, what to change first, when you need it, the rules, the two ways again. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D1, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, E = 'cubic-bezier(.45,0,.2,1)', BLUE = '#2F6FD8', PX = 688, PW = 496, HRS = [2, 3, 4, 5, 5, 6, 18, 6, 1.08, 2];
  var MID = function (s) { return { a: 'middle', s: s || D.S22 }; }, dots = function (x, y, n, bad, o, c) { var s = '', i; for (i = 0; i < n; i++) s += '<circle cx="' + (x + i * 46) + '" cy="' + y + '" r="17" fill="' + (bad.indexOf(i) > -1 ? (c || D.BAD) : '#9CCBB0') + '"/>'; return part('<g class="own">' + s + '</g>', KP(o)); };
  var colRing = function (i, w, o) { return k.ring(D.LX + D.CX[i] - 10, D.LY + 4, w, 440, 9, o); };

  // step 17: the list, its three facts, and ten deployments in five days
  S[17] = function () {
    var s = '', DAY = [['Mon', 2], ['Tue', 2], ['Wed', 2], ['Thu', 3], ['Fri', 1]];
    s += t.who('Olivia', 640, 420, 3.1, { on: 1, off: 2, wait: 0, now: ['1@olivia'] }, {}, 0) + D.pill(640, 476, 'She counts', D.WORK, { on: 1, off: 2, wait: '@counts', now: ['1@counts'] }, { mid: 1, z: 30 });
    s += D.list({ on: 2, wait: '@list', now: ['2@list'] }, { row: function (i) { return { on: 2, wait: L(2, '@line', 0) + i * 130, now: i === 9 ? ['4@price'] : [] }; } });
    s += [[1, 144, '@sent'], [2, 144, '@live'], [3, 136, '@result']].map(function (q) { return colRing(q[0], q[1], { on: 3, off: 4, wait: q[2] }); }).join('');
    s += k.duoI('pipeline', PX, 104, PW, 'The pipeline', 'One line for each deployment', { on: 2, off: 4, wait: '@pipeline', now: ['2@pipeline'] }, { c: 'k' });
    s += D.card(PX, 104, PW, 270, text(PX + 24, 144, 'Live on this day', B) + DAY.map(function (q, i) { return text(PX + 62 + i * 93, 350, q[0], MID()); }).join(''), { on: 4, wait: '@ten', now: ['4@ten'] });
    var no = 0; DAY.forEach(function (q, i) { for (var j = 0; j < q[1]; j++) { s += part('<g class="own"><circle cx="' + (PX + 62 + i * 93) + '" cy="' + (298 - j * 48) + '" r="20" fill="' + (i === 4 ? '#3F74C4' : '#8FB0DF') + '"/></g>' + '<text class="own" x="' + (PX + 62 + i * 93) + '" y="' + (305.500 - j * 48) + '" text-anchor="middle" style="font-size:20px;font-weight:650;fill:' + (i === 4 ? '#fff' : '#1F2A44') + '">' + (no + 1) + '</text>', KP({ on: 4, wait: L(4, '@monday', 0) + no * 110, now: [] })); no++; } });
    s += D.pill(PX, 396, 'Deployment frequency', BLUE, { on: 5, wait: '@deployment', now: ['5@frequency'] }, { z: 27 }) + part(D.big(PX, 510, '2 a day', 50, '#1F4FA8'), KP({ on: 6, wait: '@two', now: [] })) + t.txt(PX + PW, 494, 'Before:', { on: 6, wait: '@old' }, { a: 'end', c: 'k', s: 'font-size:22px' }) + t.txt(PX + PW, 524, '1 a month', { on: 6, wait: '@one' }, { a: 'end', s: 'font-size:24px;font-weight:650;fill:#7C879C' });
    s += D.cards({ on: 5, wait: '@first' }, [{ on: 6, wait: '@each', now: ['6@each'] }]) + t.txt(PX + PW, 426, 'Example numbers', { on: 5, wait: '@deployment' }, { a: 'end', c: 'k', s: 'font-size:20px' });
    return { s: s };
  };

  // step 18: ten times come out of the list and stand in their order; the middle is 4.5 hours
  S[18] = function () {
    var s = '', XA = 716, XB = 800, ord = [8, 0, 9, 1, 2, 3, 4, 5, 7, 6], o0 = { on: 0, now: [] }, X = 930, W = 254;
    s += D.list(o0, { row: function (i) { return { on: 0, now: i === 9 ? ['1@sent', '2@price'] : i === 6 ? ['5@night'] : [] }; } });
    s += k.duoI('d1watch', PX, 104, PW, 'Lead time', 'From sent until live', { on: 1, off: 2, wait: '@lead', now: ['1@lead'] }, { c: 'k' }, { on: 1, off: 2, wait: '@sent' }) + colRing(1, 300, { on: 1, off: 2, wait: '@sent' });
    HRS.forEach(function (h, i) { var to = ord.indexOf(i), last = i === 9; s += part('<g id="t16' + i + '"><rect class="hl" x="-50" y="-19" width="100" height="38" rx="11"/><g class="own"><rect x="-46" y="-16.500" width="92" height="33" rx="9" fill="' + (last ? '#3F74C4' : '#E4ECF9') + '" stroke="#8DA3C4" stroke-width="1.200"/><text y="7.500" text-anchor="middle" style="font-size:21px;font-weight:650;fill:' + (last ? '#fff' : '#1F2A44') + '">' + D.TIME[i] + '</text></g></g>', KP(last ? { on: 2, wait: '@two', now: ['2@two'] } : { on: 3, wait: L(3, '@each', 0) + i * 90, now: i === 6 ? ['5@eighteen'] : [] })); });
    s += D.card(800, 330, 384, 200, text(992, 374, 'The price fix', MID('font-size:24px;font-weight:650')) + D.big(992, 440, '2 hours', 52, '#1F4FA8', 'middle') + text(992, 494, 'from 9:00 to 11:00', MID('font-size:24px')), { on: 2, off: 3, wait: '@nine', now: ['2@two'] });
    s += t.txt(XB, D.LY + 29, 'Sorted', { on: 3, wait: '@sorts' }, MID('font-size:21px;font-weight:650')) + t.txt(XA, D.LY + 29, 'Hours', { on: 2, off: '3@sorts', wait: '@two' }, MID('font-size:21px;font-weight:650'));
    s += k.ring(XB - 50, D.ry(4) - 19, 100, 78, 11, { on: 4, wait: '@middle' }) + t.ar('M860,' + (D.ry(4) + 20) + ' H904', [918, D.ry(4) + 20], { on: 4, wait: '@middle', now: [] }, '#4F8AEA', { w: 4, k: 1.500 });
    s += part(D.big(X, 330, '4.5 hours', 46, '#1F4FA8'), KP({ on: 4, wait: '@half', now: [] })) + t.txt(X, 268, 'The middle value:', { on: 4, wait: '@value' }, { c: 'k' }) + t.txt(X, 378, 'the median', { on: 4, wait: '@median' }, { s: 'font-size:24px;font-weight:650' });
    s += part('<g class="own"><path d="M' + (X + 30) + ',420 a26,26 0 1 0 26,38 a21,21 0 0 1 -26,-38 z" fill="#5B6FA8"/></g>' + text(X + 74, 436, 'One night', { s: 'font-size:24px;font-weight:650' }) + text(X + 74, 466, '18 hours', { c: 'k' }), KP({ on: 5, off: 6, wait: '@night', now: [] })) + t.txt(X, 508, 'The middle stays', { on: 5, off: 6, wait: '@median' }, { s: 'font-size:24px;' + D.GRN });
    s += D.card(X, 104, W, 124, text(X + 24, 144, 'Old way', { c: 'k' }) + D.big(X + 24, 198, '19 days', 44, '#A03E28'), { on: 6, wait: '@old', now: ['6@nineteen'] }, 1) + D.block(X, 414, W, 36, D.WAIT, 'before', '', { on: 6, wait: '@nineteen', now: [] }) + D.block(X, 474, 6, 30, D.WORK, '', '', { on: 6, wait: '@nineteen', now: [] }) + t.txt(X + 20, 497, 'now', { on: 6, wait: '@nineteen' }, { c: 'k' });
    s += D.cards(o0, [{ on: 0, now: [] }, { on: 4, wait: '@half', now: ['4@half'] }]);
    return { s: s, go: D.each(6, function (n, mv) { HRS.forEach(function (h, i) { D.path('t16' + i, n, mv, [XA, D.ry(i)], 1, [[3, '@sorts', [XB, D.ry(ord.indexOf(i))], 1, 1100]]); }); }) };
  };

  // step 19: two of ten failed; 25 and 95 minutes
  S[19] = function () {
    var s = '', o0 = { on: 0, now: [] }, U = 3.4, BX = PX + 24;
    s += D.list(o0, { bad: 1, row: function (i) { return { on: 0, now: i === 3 ? ['2@failed', '4@two'] : i === 7 ? ['3@failed', '4@two'] : [] }; } });
    s += k.duoI('metric', PX, 104, PW, 'Olivia also counts', 'changes that hurt the customers', { on: 1, off: 2, wait: '@counts', now: ['1@hurt'] }, { c: 'k' }, { on: 1, off: 2, wait: '@hurt' });
    s += k.duoI('restart', PX, 104, PW, 'Number 4 failed', 'Old version back after 25 minutes', { on: 2, wait: '@four', now: ['2@back'] }, { s: D.RED }, { on: 2, wait: '@old' }) + k.duoI('tool', PX, 212, PW, 'Number 8 failed', 'Repaired after 95 minutes', { on: 3, wait: '@eight', now: ['3@repair'] }, { s: D.RED }, { on: 3, wait: '@repair' });
    s += dots(PX + 20, 346, 10, [3, 7], { on: 4, off: 5, wait: '@two', now: [] }) + D.pill(PX, 386, 'Change fail rate', BLUE, { on: 4, off: 5, wait: '@change', now: ['4@change'] }, { z: 27 }) + part(D.big(PX, 500, '20%', 60, '#A03E28') + text(PX + 144, 498, '2 of 10', { c: 'k', s: 'font-size:26px' }), KP({ on: 4, off: 5, wait: '@twenty', now: [] }));
    s += D.pill(PX, 326, 'Recovery time', BLUE, { on: 5, wait: '@recovery', now: ['5@recovery'] }, { z: 27 }) + t.txt(PX + 236, 360, 'until the shop is good again', { on: 5, wait: '@until' }, { c: 'k', s: 'font-size:21px' });
    s += D.block(PX, 402, 25 * U, 38, D.WAIT, '25', '', { on: 6, wait: '@twenty', now: [] }) + D.block(PX, 452, 95 * U, 38, D.WAIT, '95', '', { on: 6, wait: '@ninety', now: [] });
    s += part('<path class="own" d="M' + (PX + 60 * U) + ',394 V500" stroke="' + BLUE + '" stroke-width="5" stroke-linecap="round"/>' + text(PX + 60 * U, 530, 'Average: 60 minutes', { a: 'middle', s: 'font-size:24px;' + D.BLU }), KP({ on: 6, wait: '@average', now: [] }));
    s += D.cards(o0, [{ on: 0, now: [] }, { on: 0, now: [] }, { on: 4, wait: '@twenty', now: ['4@twenty'] }, { on: 6, wait: '@sixty', now: ['6@sixty'] }]);
    return { s: s };
  };

  // step 20: number nine repairs number eight; then the five numbers in their two groups
  S[20] = function () {
    var s = '', o0 = { on: 0, off: 3, now: [] }, G = [[0, 1, 3], [2, 4]], X, w = 196, g = 14, xg = [96, 756], WG = [642, 428], Y = 300;
    s += D.list(o0, { row: function (i) { return { on: 0, off: 3, now: i === 8 ? ['1@nine', '2@one'] : i === 7 ? ['1@eight'] : [] }; } });
    s += t.ar('M632,' + D.ry(8) + ' C668,' + D.ry(8) + ' 668,' + D.ry(7) + ' 646,' + D.ry(7), [634, D.ry(7)], { on: 1, off: 3, wait: '@repairs', now: [] }, BLUE, { a: 180, w: 4, k: 1.400 });
    s += k.duoI('tool', PX, 338, PW, 'Number 9: not planned', 'It repairs number 8', { on: 1, off: 3, wait: '@nobody', now: ['1@planned'] }, { c: 'k' }, { on: 1, off: 3, wait: '@repairs' });
    s += dots(PX + 20, 126, 10, [8], { on: 2, off: 3, wait: '@one', now: [] }, D.WORK) + D.pill(PX, 166, 'Rework rate', BLUE, { on: 2, off: 3, wait: '@rework', now: ['2@rework'] }, { z: 27 }) + part(D.big(PX, 288, '10%', 60, '#1F4FA8') + text(PX + 144, 286, '1 of 10', { c: 'k', s: 'font-size:26px' }), KP({ on: 2, off: 3, wait: '@ten#2', now: [] }));
    s += D.cards(o0, [0, 1, 2, 3].map(function () { return { on: 0, off: 3, now: [] }; }).concat([{ on: 2, off: 3, wait: '@percent', now: ['2@percent'] }]));
    // the two groups
    s += D.pill(640, 104, 'The DORA numbers', '#1F4FA8', { on: 3, wait: '@dora', now: ['3@dora'] }, { mid: 1, z: 40 }) + t.txt(640, 216, 'DevOps Research and Assessment', { on: 3, wait: '@research' }, MID('font-size:25px;font-weight:600'));
    G.forEach(function (q, j) { var c = j ? D.GOOD : D.WORK, n = j ? 7 : 5; s += part('<rect class="hl" x="' + (xg[j] - 7) + '" y="' + (Y - 57) + '" width="' + (WG[j] + 14) + '" height="254" rx="23"/><rect class="own" x="' + xg[j] + '" y="' + (Y - 50) + '" width="' + WG[j] + '" height="240" rx="17" fill="' + (j ? '#EAF5EE' : '#EAF1FC') + '" stroke="' + c + '" stroke-width="2.400"/>' + '<text class="own" x="' + (xg[j] + 20) + '" y="' + (Y - 11) + '" style="font-size:27px;font-weight:700;fill:' + (j ? '#2F7D55' : '#1F4FA8') + '">' + (j ? 'Safe: how often changes hurt' : 'Fast: how fast changes flow') + '</text>', KP({ on: n, wait: j ? '@two' : '@three', now: [n + (j ? '@hurt' : '@fast')] }));
      q.forEach(function (i, m) { var W1 = (WG[j] - 32 - (q.length - 1) * g) / q.length; s += D.num(xg[j] + 16 + m * (W1 + g), Y + 16, W1, 148, i, { on: 3, wait: L(3, '@five', 0) + (j * 3 + m) * 140, now: [n + ['@frequency', '@lead', '@fail', '@recovery', '@rework'][i]].concat(i === 3 ? ['6@recovery'] : []) }, 0, { z: 36 }); }); });
    s += k.duoI('metric', 296, 516, 688, 'The research', 'About teams and their software', { on: 4, off: 8, wait: '@research', now: ['4@research'] }, { c: 'k' }) + k.duoI('metric', 96, 516, 536, 'The research', 'Good teams are good at both', { on: 8, wait: 0, now: ['8@both'] }, { s: D.GRN }, { on: 8, wait: '@good' }) + k.duoI('package', 648, 516, 536, 'The reason: a small change', 'Fast to bring, its error is easy to find', { on: 9, wait: '@reason', now: ['9@small'] }, { s: D.GRN }, { on: 9, wait: '@fast' });
    return { s: s };
  };

  // step 21: read them together; a number that became the target; compare with yourself
  S[21] = function () {
    var s = '', Y = 104, w = 206, g = 14.500, X = function (i) { return 96 + i * (w + g); }, row = function (y, i, o) { var r = D.LIST[i]; return D.card(96, y, 560, 62, text(130, y + 39, String(i + 1), { s: 'font-size:24px;font-weight:700' }) + text(180, y + 39, r[0], { s: 'font-size:22px' }) + text(340, y + 39, r[1], { s: 'font-size:22px' }) + k.xmark(516, y + 31) + text(540, y + 39, 'failed', { s: 'font-size:22px;' + D.RED }), o, 1); };
    D.FIVE.forEach(function (c, i) { if (i) s += D.num(X(i), Y, w, 110, i, { on: 0, off: 6, now: i === 2 ? ['1@fails'] : i === 1 ? ['1@fast'] : [] }, i === 2 ? 'bad' : 0); });
    s += D.num(X(0), Y, w, 110, 0, { on: 0, off: '3@five', now: ['1@fast'] }) + D.num(X(0), Y, w, 110, 0, { on: 3, off: 6, wait: '@five', now: ['3@five', '4@number', '5@target'] }, 0, { t: '5 a day' });
    s += row(262, 3, { on: 1, off: 3, wait: '@one', now: ['2@four'] }) + row(338, 7, { on: 1, off: 3, wait: '@fails', now: ['2@eight'] }) + part(D.big(740, 366, 'Why?', 72, '#1F4FA8'), KP({ on: 2, off: 3, wait: '@why', now: [] })) + t.txt(96, 460, 'Not: how can we be faster?', { on: 2, off: 3, wait: '@faster' }, { c: 'k' });
    // the target
    s += t.who('cu19', 156, 372, 1.250, { on: 3, off: 6, wait: '@manager', now: ['3@manager'] }, {}, 0) + D.pill(236, 292, 'I want 5 a day', '#5B6C93', { on: 3, off: 6, wait: '@says', now: ['3@want'] }, { z: 27 });
    s += part(D.box(520, 270, 300, 110, 'One change', 'fix'), KP({ on: 4, off: '4@five', wait: '@cuts', now: [] })) + [0, 1, 2, 3, 4].map(function (i) { return part(D.box(520 + i * 66, 270, 54, 110, String(i + 1), 'fix'), KP({ on: 4, off: 6, wait: '@five', now: [] })); }).join('') + t.txt(670, 416, 'One change in five pieces', { on: 4, off: 6, wait: '@pieces' }, MID(D.S22)) + part(k.tick(X(0) + w - 22, Y + 22), KP({ on: 4, off: '5@but', wait: '@good', now: [] })) + part(k.xmark(X(0) + w - 22, Y + 22), KP({ on: 5, off: 6, wait: '@target', now: [] }));
    s += D.crowd(1090, 326, 1, 0, 1.250, { on: 5, off: 6, wait: '@customers', now: ['5@customers'] }, 1) + t.ar('M868,326 H1008', [1024, 326], { on: 5, off: 6, wait: '@customers', now: [] }, D.GREY, { w: 4, k: 1.500 }) + t.txt(1090, 416, 'Nothing more', { on: 5, off: 6, wait: '@more' }, MID('font-size:22px;' + D.RED));
    s += k.duoI('metric', 96, 488, 1088, 'The number was the target', 'and not the shop', { on: 5, off: 6, wait: '@target', now: ['5@target'] }, { s: D.RED }, { on: 5, off: 6, wait: '@not' });
    s = '<g transform="translate(0 30)">' + s + '</g>';
    // the two sets
    s += part('<g class="own"><path d="M430,150 l320,72 m0,-72 l-320,72" stroke="' + D.BAD + '" stroke-width="7" stroke-linecap="round" stroke-opacity=".9"/></g>', KP({ on: 6, off: '6@compare#2', wait: '@bank', now: [] }));
    s = s + k.duoI('bookshop', 96, 138, 400, 'A small shop', 'Bookshop', { on: 6, off: '6@compare#2', wait: '@small', now: [] }, { c: 'k' }) + k.duoI('cost', 784, 138, 400, 'A bank', 'Another kind of app', { on: 6, off: '6@compare#2', wait: '@bank', now: [] }, { c: 'k' });
    [['Bookshop, some months ago', 118, ['1 a month', '19 days', '?', '?', '?'], '@ago', D.WAIT], ['Bookshop, now', 372, null, '@itself', D.GOOD]].forEach(function (q, j) { s += t.txt(96, q[1] + 24, q[0], { on: 6, wait: q[3] }, { s: 'font-size:26px;font-weight:700;fill:' + (j ? '#2F7D55' : '#8E3A26') }); D.FIVE.forEach(function (c, i) { s += D.num(X(i), q[1] + 44, w, 130, i, { on: 6, wait: L(6, q[3], 0) + i * 60, now: [] }, 0, { t: q[2] ? q[2][i] : 0, z: 32 }); }); });
    return { s: s };
  };

  // step 22: the line of the board again; the longest wait goes first, then the test by hand
  S[22] = function () {
    var s = '', x = 96, y = 218, H = 110, bl = [['Write', '1 h', 120], ['Review', '30 min', 112], ['Test by hand', '30 min', 160]], bx = x, X = [], N7 = '4@saturday';
    bl.forEach(function (q) { X.push(bx); bx += q[2] + 5; }); var qx = bx + 6, dw = 130, dx = 1184 - dw, NX = bx;
    s += t.who('Olivia', 134, 152, .76, { on: 2, wait: '@olivia', now: ['2@olivia'] }, {}, 0) + t.txt(180, 132, 'The way of the price fix', { on: 2, wait: '@went' }, { s: 'font-size:26px;font-weight:650' });
    s += t.txt(640, 360, 'How did the Bookshop get here?', { on: 1, wait: 0, off: '1@buy' }, { a: 'middle', s: 'font-size:44px;font-weight:700;fill:#1D4FA3' });
    s += [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return part(k.known('tool', 236 + (i % 5) * 200, 270 + Math.floor(i / 5) * 150, 100), KP({ on: 1, off: 2, wait: '@buy', now: [] })); }).join('') + D.pill(640, 520, 'Not ten tools in one day', D.BAD, { on: 1, off: 2, wait: '@ten', now: ['1@ten'] }, { mid: 1, z: 30 });
    s += D.block(X[0], y, 120, H, D.WORK, 'Write', '1 h', { on: 2, wait: '@went', now: [] }) + D.block(X[1], y, 112, H, D.WORK, 'Review', '30 min', { on: 2, wait: '@went', now: [] }) + D.block(X[2], y, 160, H, D.WORK, 'Test by hand', '30 min', { on: 2, off: '3@faster', wait: '@went', now: [] });
    s += D.block(X[2], y, 80, H, D.WORK, 'Test', '15 min', { on: 3, off: '4@so', wait: '@faster', now: ['3@faster'] }) + D.block(X[2], y, 160, H, D.WORK, 'Test by hand', '30 min', { on: 4, off: '5@machine', wait: '@so', now: ['5@hand'] }) + D.block(X[2], y, 160, H, D.GOOD, 'Test', 'a machine', { on: 5, wait: '@machine', now: ['5@machine'] });
    s += D.block(qx, y, dx - qx - 5, H, D.WAIT, 'The fix waits', '19 days', { on: 2, off: N7, wait: '@went', now: ['2@longest'] }) + part('<g id="d20">' + D.block(dx, y, dw, H, D.WORK, 'Deploy', '1 h', { on: 2, wait: '@went', now: [] }) + '</g>', KP({ on: 2, wait: '@went', now: [] }));
    s += t.txt(1184, y - 16, 'Live: Saturday 24, 11:00', { on: 2, off: N7, wait: '@went' }, { a: 'end', s: D.S22 }) + part('<g id="e20"><rect class="own" x="' + (x - 6) + '" y="' + (y - 6) + '" width="132" height="' + (H + 12) + '" rx="15" fill="none" stroke="#F0A92B" stroke-width="6"/></g>', KP({ on: 2, off: 3, wait: '@searched', now: [] })) + part('<rect class="own" x="' + (qx - 6) + '" y="' + (y - 6) + '" width="' + (dx - qx + 7) + '" height="' + (H + 12) + '" rx="15" fill="none" stroke="#F0A92B" stroke-width="6"/>', KP({ on: 2, off: 3, wait: '@longest', now: [] }));
    s += D.pill(X[2] - 20, y + H + 26, 'A faster test', '#5B6C93', { on: 3, off: 4, wait: '@test', now: [] }, { z: 24 }) + D.pill(1184 - 442, y + H + 26, 'Still live on the fourth Saturday', D.BAD, { on: 3, off: 4, wait: '@still', now: ['3@still'] }, { z: 24 });
    s += D.pill((qx + dx) / 2, y + H + 26, 'The longest wait', D.BAD, { on: 2, off: 3, wait: '@longest', now: [] }, { mid: 1, z: 28 });
    // the hatch
    var HX = 590, HY = 428; s += part(D.wall(HX, 362, 70, 250, HY, 120) + D.shut('sh20', HX, 70, HY, 120), KP({ on: 4, off: 5, wait: '@fourth', now: [] })) + part('<g id="b20">' + D.box(-46, -40, 92, 80, 'Fix', 'good') + '</g>', KP({ on: 4, off: 5, wait: '@release', now: [] })) + t.txt(720, 474, 'One team', { on: 4, off: 5, wait: '@team' }, { s: 'font-size:28px;font-weight:650' }) + t.txt(720, 516, 'A release for each good change', { on: 4, off: 5, wait: '@release' }, { s: 'font-size:24px;' + D.GRN });
    s += k.duoI('test', 96, 400, 480, 'Next: the test by hand', 'A machine does it now', { on: 5, off: 6, wait: '@needed', now: ['5@needed'] }, { s: D.GRN }, { on: 5, off: 6, wait: '@machine' });
    [['Find', 'the longest wait', 'find', '@find'], ['Take it away', 'only then the next', 'restart', '@take'], ['Measure', 'again', 'd1watch', '@measure']].forEach(function (q, i) { var cx = 96 + i * 379; s += k.duoI(q[2], cx, 404, 330, q[0], q[1], { on: 6, wait: q[3], now: ['6' + q[3]] }, { c: 'k' }) + (i ? t.ar('M' + (cx - 44) + ',451 H' + (cx - 24), [cx - 9, 451], { on: 6, wait: q[3], now: [] }, D.GREY, { w: 4, k: 1.400 }) : ''); });
    s += t.ar('M1019,504 V564 Q1019,590 993,590 H287 Q261,590 261,564 V522', [261, 506], { on: 6, wait: '@again', now: [] }, '#4C7F8A', { a: -90, w: 6, k: 1.900 });
    return { s: s, go: D.each(6, function (n, mv) {
      D.path('d20', n, mv, [0, 0], 1, [[4, '@release', [NX - dx, 0], 1, 1000]]); D.path('sh20', n, mv, [0, 0], 1, [[4, '@one', [0, -106], 1, 500]]); D.path('b20', n, mv, [400, 488], 1, [[4, '@good', [625, 488], 1, 900]]);
      D.path('e20', n, mv, [0, 0], 1, [[2, L(2, n === 2 ? '@searched' : 0, 0) + 300, [X[1] - X[0], 0], 1, 500], [2, L(2, n === 2 ? '@longest' : 0, 0) - 60, [X[2] - X[0], 0], 0, 200]]); }) };
  };

  // step 23: three questions, each with its answer
  S[23] = function () {
    var s = '', Q = [['person', 'One person, one small app?', 'Nobody waits for it', 2, '@alone', 3, 'A test and one script', '@test', D.WORK, 'source'], ['person', 'More people, or customers?', 'They need it each day', 4, '@people', 5, 'One team, one pipeline', '@one', D.GOOD, 'pipeline'], ['pipeline', 'Many teams?', 'Each makes the same pipeline', 6, '@teams', 7, 'A platform: shared tools', '@shared', '#7A5FB4', 'd1build']];
    Q.forEach(function (q, i) { var y = 112 + i * 180; s += part('<rect class="own" x="96" y="' + y + '" width="1088" height="152" rx="16" fill="#F6F9FE" stroke="#C9D4E6" stroke-width="1.800"/>' + D.big(128, y + 88, String(i + 1), 42, '#9AA8C2'), KP({ on: 1, wait: i * 150, now: [] })) + k.duoI(q[0], 176, y + 29, 472, q[1], q[2], { on: q[3], wait: q[4], now: [q[3] + q[4]] }, { c: 'k' });
      s += t.ar('M664,' + (y + 76) + ' H706', [722, y + 76], { on: q[5], wait: q[7], now: [] }, D.GREY, { w: 4, k: 1.500 }) + D.pill(738, y + 49, q[6], q[8], { on: q[5], wait: q[7], now: [q[5] + q[7]] }, { z: 28, icon: q[9] }); });
    return { s: s };
  };

  S[24] = function () { return { s: k.dos([['Bring small changes', 'A bad one is easy to find', 1, '@small', '@easy'], ['Give fixed steps to a machine', 'A person forgets one on a bad day', 2, '@machine', '@person'], ['Look at production each time', 'A test does not know everything', 3, '@look', '@test']], [['Only hire a DevOps engineer', 'The wall stays', 4, '@hire', '@wall'], ['Start with a tool', 'The queue stays', 5, '@start', '@queue'], ['Make a number the target', 'People work for the number', 6, '@make', '@people']]) }; };

  // step 25: the two ways to look at, one under the other, and three lines for the viewer
  S[25] = function () {
    var s = '', x = 96, c = { on: 1, wait: 0, now: [] };
    s += D.card(96, 98, 1088, 178, text(120, 138, 'The old way', { s: 'font-size:26px;font-weight:700' }), { on: 1, wait: '@look', now: ['2@old'] }) + t.txt(1160, 138, '19 days', { on: 2, wait: '@nineteen' }, { a: 'end', s: 'font-size:28px;' + D.RED });
    s += ['Write', 'Review', 'Test'].map(function (q, i) { return D.block(120 + i * 84, 158, 80, 58, D.WORK, q, '', { on: 1, wait: '@fix', now: ['2@three'] }); }).join('') + D.grow('q23', 374, 158, 672, 58, D.WAIT, { on: 2, wait: '@waited' }) + part('<text class="own" x="710" y="195" text-anchor="middle" style="font-size:24px;font-weight:650;fill:#fff">Waits for the monthly release</text>', KP({ on: 2, wait: '@monthly', now: [] })) + D.block(1050, 158, 110, 58, D.WORK, 'Deploy', '', { on: 2, wait: '@waited', now: [] }) + t.txt(120, 252, 'Monday 5, 9:00', { on: 1, wait: '@fix' }, { s: D.S22 }) + t.txt(1160, 252, 'Saturday 24, 11:00', { on: 2, wait: '@nineteen' }, { a: 'end', s: D.S22 });
    s += D.card(96, 294, 1088, 178, text(120, 334, 'The new way, on Friday', { s: 'font-size:26px;font-weight:700' }), { on: 3, wait: '@new', now: ['3@new'] }) + part('<path class="wire own" pathLength="1" d="M136,384 H560" stroke="' + D.WORK + '" stroke-width="12" stroke-linecap="round"/>', KP({ on: 3, wait: '@live', cls: 'draw keep' }));
    [[136, '9:00', D.WORK, '@new', 'start'], [560, '11:00, live', D.GOOD, '@live', 'middle']].forEach(function (q, i) { s += part('<circle class="own" cx="' + q[0] + '" cy="384" r="14" fill="' + q[2] + '" stroke="#fff" stroke-width="4"/>' + text(i ? q[0] : 120, 438, q[1], { a: q[4], s: D.S22 }), KP({ on: 3, wait: q[3], now: [] })); });
    s += part(k.xmark(300, 384) + k.tick(356, 384) + text(328, 438, 'A test found an error', { a: 'middle', s: D.S22 }), KP({ on: 3, wait: '@test', now: [] })) + part(D.big(650, 400, '2 hours', 46, '#2F7D55'), KP({ on: 3, wait: '@two', now: [] })) + D.pill(894, 358, 'One team', D.GOOD, { on: 4, wait: '@team', now: ['4@team'] }, { z: 30 });
    s += t.txt(894, 442, 'Small steps, and it measures', { on: 4, wait: '@small' }, { s: 'font-size:20px;font-weight:600' });
    s += D.pill(96, 496, 'Your last change', '#1F4FA8', { on: 5, wait: '@change', now: ['5@last'] }, { z: 26 });
    [['Sent', 5, '@sent', D.WORK, 'commit'], ['Live', 6, '@customers', D.GOOD, 'bookshop'], ['It waited at', 6, '@waited', D.WAIT, 'd1watch']].forEach(function (q, i) { var X = 96 + i * 369; s += D.card(X, 560, 350, 84, k.known(q[4], X + 42, 602, 50) + text(X + 78, 610, q[0], { s: 'font-size:24px;font-weight:650' }) + '<path class="own" d="M' + (X + (i > 1 ? 220 : 146)) + ',614 H' + (X + 326) + '" stroke="#8DA3C4" stroke-width="2.600" stroke-dasharray="3 7" stroke-linecap="round"/>', { on: q[1], wait: q[2], now: i > 1 ? ['6' + q[2], '7@longest'] : [q[1] + q[2]] }); });
    s += t.txt(1184, 531, 'Change this first', { on: 7, wait: '@first' }, { a: 'end', s: 'font-size:26px;' + D.RED });
    return { s: s, go: D.each(7, function (n, mv) { D.growTo('q23', 672, n, mv, 0, [[2, '@waited', 1, 1400]]); }) };
  };
})();
