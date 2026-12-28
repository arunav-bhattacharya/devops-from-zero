/* Steps 17 to 22: the script does the same for each hour, two kinds of mistakes, the sheet of four weeks with the eight bad hours, and the bells of the fixed limits and of the band. The bells are counted from the lab (parts-data.js); the lines of the terminals are from film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, W = k.watch, D = k.NM, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, P = D.P, E = D.E, big = D.big, mid = D.mid, mono = D.mono, A = D.DATA, CX = D.C.x, CW = D.C.w;
  var mix = function (a, b, f) { return '#' + [1, 3, 5].map(function (i) { return Math.round(parseInt(a.substr(i, 2), 16) * (1 - f) + parseInt(b.substr(i, 2), 16) * f).toString(16).padStart(2, '0'); }).join(''); };

  S[17] = function () {
    k.dir = 'normal-or-not';
    var s = '', GX = 172, GY = 140, w = 41.6, h = 34, DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], cell = function (d, q) { return [GX + q * w, GY + d * h]; }, box = function (d, q, c, st) { var a = cell(d, q); return '<rect class="own" x="' + (a[0] + 1.5) + '" y="' + (a[1] + 1.5) + '" width="' + (w - 3) + '" height="' + (h - 3) + '" rx="6" fill="' + c + '"' + (st ? ' stroke="' + st + '" stroke-width="3"' : '') + '/>'; };
    s += P(D.sheet(96, 92, 1088, 304), { on: 0 }) + P([0, 1, 2, 3, 4, 5, 6].map(function (d) { var r = ''; for (var q = 0; q < 24; q++) r += box(d, q, '#F1F4F9'); return r; }).join(''), { on: 0 });
    s += P(DAYS.map(function (q, d) { return text(116, GY + d * h + 25, q, { s: 'font-size:22px;font-weight:650' }); }).join(''), { on: 0, now: [] }) + P([0, 3, 6, 10, 14, 18, 22].map(function (q) { return mid(GX + (q + .5) * w, 128, (q < 10 ? '0' : '') + q, 'font-size:21px;font-weight:600'); }).join(''), { on: 0 });
    s += DAYS.map(function (q, d) { var r = ''; for (var i = 0; i < 24; i++) r += box(d, i, mix('#F3F7FD', '#4F86D6', Math.min(1, A.USUAL[d * 24 + i] / 30))); return P(r, { on: 2, wait: L(2, '@seven', 0) + d * 190 }); }).join('');
    var m = cell(0, 10), tag = function (d, q, x, kind, o) { var a = cell(d, q); return P(box(d, q, D.KIND[kind][3], '#1F2A44') + '<text x="' + (a[0] + w / 2) + '" y="' + (a[1] + h / 2 + 8) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">' + x + '</text>', o); };
    s += tag(0, 10, '24', 'good', { on: 0 }) + tag(1, 10, '?', 'warn', { on: 1, off: 3, wait: '@tuesday' }) + tag(0, 11, '?', 'warn', { on: 1, off: 3, wait: '@eleven' });
    s += D.words(96, 420, 340, 224, ['Monday, 10:00', 'has its band'], { on: 1, off: 4, wait: 0 }, 'good', 28) + P(D.sheet(460, 420, 724, 224) + big(822, 508, '7 x 24 = 168', 62, '#24478A') + mid(822, 566, 'hours in one week', 'font-size:28px;font-weight:650'), { on: 2, off: 4, wait: '@hundred' }) + P(mid(822, 616, 'Each one: 8 numbers, a middle, a spread', 'font-size:25px;font-weight:600'), { on: 3, off: 4, wait: '@eight' });
    s += D.term(96, 420, 830, 224, { on: 4, wait: 0 });
    s += t.typ('p17', 106, 484, 810, '$ python3 normal.py --show "2026-09-28 Mon 10:00"', { on: 5, wait: 0, now: ['5@option'] }, L(5, '@option', 0) - 300, 44);
    s += ['earlier: 24 26 20 27 3 21 28 24', 'sorted:  3 20 21 24 24 26 27 28', 'usual 24, spread 3, limit 15', 'now: 3 too low'].map(function (q, i) { return D.line(96, 420, 830, i + 1, q, { on: 6, wait: i < 2 ? 0 : i === 2 ? 60 : 120, now: i === 2 ? ['6@usual'] : [] }); }).join('');
    s += P(k.logo('python', 510, 548, 62) + '<text class="mono" x="560" y="557" style="font-size:28px;font-weight:600;fill:#E9EBEE">normal.py</text>', { on: 4, off: 5, wait: '@small' });
    s += part(D.sheet(946, 420, 238, 224) + text(966, 458, 'By hand', { s: 'font-size:25px;font-weight:700' }), KP({ on: 4, now: [], wait: '@same' })) + [['usual', 24, '@usual'], ['spread', 3, '@three'], ['limit', 15, '@fifteen']].map(function (q, i) { return P(text(966, 508 + i * 48, q[0], { s: 'font-size:25px;font-weight:600' }) + big(1112, 510 + i * 48, q[1], 30, 0, 'end'), { on: 4, wait: '@same' }) + P(k.tick(1150, 500 + i * 48), { on: 6, wait: q[2] }); }).join('');
    return k.typed({ s: s, dy: 0 }, 6);
  };

  S[18] = function () {
    var s = '', row = function (y, sky, when, n, one) { return D.sheet(96, y, 1088, 262) + sky + text(182, y + 50, when, { s: 'font-size:28px;font-weight:700' }) + big(128, y + 158, n, 92, '#1F2A44', 'start') + text(196, y + 156, one, { s: 'font-size:27px;font-weight:650' }); }, shop = function (x, y, ok) { x -= 24; return '<g transform="translate(' + x + ' ' + y + ')">' + k.rack(300, 150, ok ? '' : '', 'Shop') + '</g>' + k.known('nailbox', x + 56, y + 98, 54, ok ? 0 : { state: 'dead' }) + text(x + 96, y + 106, ok ? 'It works' : 'Sold out', { s: 'font-size:26px;font-weight:700;fill:' + (ok ? '#1F5B3E' : '#8E3A26') }); };
    s += part(D.sheet(96, 92, 532, 262) + big(362, 206, 'The rule rings', 38) + mid(362, 256, 'Is the shop broken?', 'font-size:27px;font-weight:600') + D.sheet(652, 92, 532, 262) + big(918, 206, 'The rule is silent', 38) + mid(918, 256, 'Is the shop healthy?', 'font-size:27px;font-weight:600'), KP({ on: 1, off: 2, now: [], wait: 0 })) + D.words(96, 382, 1088, 262, ['Is this rule better than the old one?', 'Nina counts the mistakes: two kinds'], { on: 1, off: 2, wait: '@mistakes' }, 'blue', 34);
    s += P(row(92, D.moon(146, 132, 38), 'Three in the night', '0', 'orders: people sleep'), { on: 2, wait: 0 }) + P(W.bellD(556, 220, 84, '#B4553F') + W.wavesD(556, 220, 62, '#B4553F') + mid(556, 316, 'The alarm rings', 'font-weight:650'), { on: 2, wait: '@rings' }) + P(shop(700, 146, 1), { on: 3, wait: 0 }) + P(D.pill(1084, 224, 'False alarm', 'bad', 24), { on: 3, wait: '@false' });
    s += P(row(382, D.sun(146, 422, 38), 'Monday at ten', '3', 'orders: far too few'), { on: 4, wait: 0 }) + P(shop(700, 436, 0), { on: 4, wait: '@broken' }) + P(W.silentD(556, 510, 84, '#8794AE') + mid(556, 606, 'The alarm is silent', 'font-weight:650'), { on: 4, wait: '@silent' }) + P(D.pill(1084, 514, 'Missed fault', 'bad', 24), { on: 5, wait: '@missed' });
    s += P(text(120, 318, 'It costs sleep', { s: 'font-size:25px;font-weight:700;fill:#8E3A26' }), { on: 6, wait: '@sleep' }) + P(D.facedown(1028, 262, 112, 72) + mid(846, 328, 'Nobody looks any more', D.RED), { on: 6, wait: '@nobody' }) + P(text(120, 608, 'It costs orders', { s: 'font-size:25px;font-weight:700;fill:#8E3A26' }), { on: 7, wait: '@orders' });
    return { s: s, dy: 0 };
  };

  var MON = A.BAD.slice(3), WED = A.BAD.slice(0, 3), F8 = ['09-23 Wed 02:00', '09-23 Wed 03:00', '09-23 Wed 04:00', '09-28 Mon 07:00', '09-28 Mon 08:00', '09-28 Mon 09:00', '09-28 Mon 10:00', '09-28 Mon 11:00'];
  S[19] = function () {
    var s = D.sheet4({ on: 0, now: ['1@four'] }) + D.fields(MON, { on: 3, wait: '@five' }, 'bad') + D.fields(WED, { on: 4, wait: '@three' }, 'bad'), a = D.cell(MON[0]), b = D.cell(WED[0]);
    s += D.face('Nina', 154, 206, 1.25, 0, { on: 0, off: '7@eight' }) + D.words(232, 104, 630, 108, ['The last four weeks: 28 days, 24 hours each'], { on: 1, off: 2, wait: '@four' }, 'blue', 26) + D.words(232, 104, 630, 108, ['In which hours was the shop broken?'], { on: 2, off: 5, wait: '@broken' }, 'blue', 28) + D.words(232, 104, 630, 108, ['Eight bad hours: this is the truth'], { on: 5, off: '7@eight', wait: '@eight' }, 'bad', 28);
    s += P(D.pill(a[0] + 104, a[1] + 36, 'Stock list', 'bad', 21), { on: 3, wait: '@seven' }) + P(D.pill(b[0] + 100, b[1] + 22, 'Payment', 'bad', 21), { on: 4, wait: '@payment' });
    // the log of the night, then the file with the answers and the wall
    s += D.words(CX, 254, CW, 130, ['Mon, 07:00 to 12:00', '5 bad hours'], { on: 3, off: 5, wait: '@five' }, 'bad', 24) + D.words(CX, 404, CW, 130, ['Wed, 02:00 to 05:00', '3 bad hours'], { on: 4, off: 5, wait: '@three' }, 'bad', 24) + D.words(CX, 554, CW, 86, ['Payment service:', 'no answer'], { on: 4, off: 5, wait: '@answer' }, 'grey', 22);
    s += part(D.sheet(CX, 96, CW, 318) + mono(CX + 18, 132, 'orders-faults.csv', 21, '#8E3A26', 'start', 700) + '<path class="own" d="M' + (CX + 16) + ',146 h' + (CW - 32) + '" stroke="#D39C8B" stroke-width="2"/>' + F8.map(function (q, i) { return mono(CX + 18, 174 + i * 30, q, 21, '#1F2A44'); }).join(''), KP({ on: 5, now: ['5@file'], wait: '@second' }));
    s += P('<g class="own"><rect x="' + (CX - 6) + '" y="432" width="' + (CW + 12) + '" height="20" rx="5" fill="#5F6F8C"/><path d="M' + [0, 1, 2, 3, 4, 5].map(function (i) { return (CX + 24 + i * 50) + ',432 v20'; }).join(' M') + '" stroke="#fff" stroke-width="2.4"/></g>', { on: 5, wait: '@rule' }) + P(D.sheet(CX, 470, CW, 62) + k.logo('python', CX + 36, 501, 34) + mono(CX + 66, 508, 'normal.py', 22, '#1F2A44', 'start', 600), { on: 5, wait: '@rule' });
    s += D.words(CX, 548, CW, 92, ['It must not see', 'the answers'], { on: 5, off: 6, wait: '@see' }, 'grey', 24) + D.words(CX, 548, CW, 92, ['It knows the answers?', 'It proves nothing'], { on: 6, off: '7@only', wait: '@answers' }, 'bad', 24) + D.words(CX, 548, CW, 92, ['It sees only', 'the eight weeks before'], { on: 7, wait: '@only' }, 'good', 24);
    // one hour and its eight weeks
    var c = D.cell(MON[3]); s += P(D.sheet(96, 92, 766, 142) + text(116, 126, 'For one hour: the same hour in the eight weeks before', { s: 'font-size:22px;font-weight:650' }), { on: 7, wait: '@eight' }) + [24, 26, 20, 27, 3, 21, 28, 24].map(function (v, i) { return P('<rect class="own" x="' + (116 + i * 76) + '" y="146" width="66" height="70" rx="11" fill="#EAF1FC" stroke="#8DA9D8" stroke-width="1.6"/>' + big(149 + i * 76, 192, v, 30), { on: 7, wait: L(7, '@eight', 0) + 150 + (7 - i) * 90 }); }).join('') + P('<rect class="own" x="' + (116 + 8 * 76 + 6) + '" y="146" width="98" height="70" rx="11" fill="#2F74DA"/><text x="' + (116 + 8 * 76 + 55) + '" y="190" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#fff">now: 3</text>', { on: 7, wait: '@each' }) + D.ringF([MON[3]], { on: 7, wait: '@each' });
    return { s: s, dy: 0 };
  };

  // the place of the terminal over the sheet, in steps 20 to 25: three lines
  D.T3 = function (o) { return D.term(96, 92, 766, 148, o); }; D.L3 = function (i, q, o, bad) { return D.line(96, 92, 766, i, q, o, bad); };
  var CY = [96, 254, 350, 446];
  S[20] = function () {
    k.dir = 'normal-or-not';
    var one = D.split('one'), five = D.split('five'), s = D.sheet4({ on: 0 }) + D.fields(A.BAD, { on: 0 }, 'bad');
    s += D.bells(one.wrong, { on: 2, off: 4, wait: '@rings' }, 'false') + D.bells(one.found, { on: 3, off: 4, wait: '@finds' }, 'found') + D.ringF(MON, { on: 3, off: 4, wait: '@misses' }, '#8E3A26');
    s += D.bells(five.wrong, { on: 5, wait: 0 }, 'false') + D.bells(five.found, { on: 4, wait: '@finds' }, 'found');
    s += D.T3({ on: 0 }) + D.L3(0, '$ python3 normal.py --limit 1', { on: 1, off: 4, now: ['1@limit'], wait: 0 }) + D.L3(1, '...', { on: 2, off: 4, wait: 0 }) + D.L3(2, 'alarms: 56, false: 53, found: 3 of 8 bad hours', { on: 2, off: 4, wait: 0, now: ['2@fifty'] });
    s += t.typ('p20', 106, 156, 746, '$ python3 normal.py --limit 5', { on: 4, wait: 0, now: [] }, 260, 45) + D.L3(1, '...', { on: 4, wait: '@finds' }) + D.L3(2, 'alarms: 236, false: 228, found: 8 of 8 bad hours', { on: 4, wait: '@finds', now: ['5@two'] });
    s += D.count(CY[0], 'grey', 'below 1', 'Rule', { on: 1, off: 4, wait: '@ring' }) + D.count(CY[0], 'grey', 'below 5', 'Rule', { on: 4, wait: 0 });
    s += D.count(CY[1], 'false', 53, 'false alarms', { on: 2, off: 4, wait: '@false' }) + D.count(CY[2], 'found', '3 of 8', 'found', { on: 3, off: 4, wait: '@finds' }) + D.count(CY[3], 'missed', 5, 'missed', { on: 3, off: 4, wait: '@misses' });
    s += D.count(CY[2], 'found', '8 of 8', 'found', { on: 4, wait: '@finds' }) + D.count(CY[1], 'false', 228, 'false alarms', { on: 5, wait: '@two' }) + D.words(CX, CY[3], CW, 82, ['About 8 each day'], { on: 5, wait: '@eight' }, 'bad', 26);
    s += P(D.facedown(CX + 4, 552, 116, 84) + text(CX + 138, 590, 'Nobody', { s: D.RED }) + text(CX + 138, 622, 'looks', { s: D.RED }), { on: 6, wait: '@nobody' });
    s += D.words(CX, 254, CW, 180, ['The old rule first', 'What does it find?'], { on: 1, off: '2@false', wait: 0 }, 'blue', 26);
    return k.typed({ s: s, dy: 0 }, 6);
  };

  S[21] = function () {
    k.dir = 'normal-or-not';
    var band = D.split('band'), s = '', R = [['07:00', 3, 7, '@seven'], ['08:00', 3, 13, '@thirteen'], ['09:00', 2, 14, '@fourteen'], ['10:00', 3, 15, '@fifteen'], ['11:00', 3, 10, '@ten']], FRI = 25 * 24 + 13, yy = function (i) { return 156 + i * 53; }, c = function (i, q, o) { return t.cmd(106, yy(i), 680, q, Object.assign({ now: [], off: 3 }, o)); };
    s += D.term(96, 92, 700, 552, { on: 0, off: 3 }) + c(0, '$ python3 normal.py', { on: 1, wait: 0, now: ['1@band'] });
    s += R.map(function (q, i) { return c(i + 1, '2026-09-28 Mon ' + q[0] + '   ' + q[1] + ' orders, limit ' + q[2], { on: 1, wait: '@prints', now: ['2' + q[3]] }); }).join('') + c(6, '2026-10-02 Fri 13:00   9 orders, limit 10', { on: 1, wait: '@prints' }) + c(7, 'hours checked: 672, hours that can never ring: 274', { on: 1, wait: '@count' }) + c(8, 'alarms: 30, false: 25, found: 5 of 8 bad hours', { on: 1, wait: '@count' });
    // each hour has its own limit
    s += D.words(820, 186, 364, 258, ['5 alarms', 'on the Monday'], { on: 1, off: 2, wait: '@six' }, 'grey', 30) + D.words(820, 454, 364, 44, ['1 alarm on a Friday'], { on: 1, off: 2, wait: '@six' }, 'grey', 25) + D.words(820, 508, 364, 96, ['The count'], { on: 1, off: 2, wait: '@count' }, 'blue', 30);
    s += P(D.sheet(820, 92, 364, 552) + text(844, 132, 'Orders, and the limit', { s: 'font-size:25px;font-weight:700' }), { on: 2, off: 3, wait: 0 }) + R.map(function (q, i) { var y = 160 + i * 96; return P(text(844, y + 26, 'Monday, ' + q[0], { s: 'font-size:22px;font-weight:600' }) + '<rect class="own" x="844" y="' + (y + 38) + '" width="' + q[2] * 18.4 + '" height="34" rx="8" fill="#CFE8DA" stroke="#3F8F5F" stroke-width="2"/><rect class="own" x="844" y="' + (y + 38) + '" width="' + q[1] * 18.4 + '" height="34" rx="8" fill="#B4553F"/><text x="' + (844 + q[1] * 9.2) + '" y="' + (y + 63) + '" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">' + q[1] + '</text>' + big(844 + q[2] * 18.4 + 10, y + 65, q[2], 28, '#1F5B3E', 'start'), { on: 2, off: 3, wait: q[3] }); }).join('');
    // the sheet
    s += D.T3({ on: 3, wait: 0 }) + D.L3(0, '$ python3 normal.py', { on: 3, wait: 0 }) + D.L3(1, '...', { on: 3, wait: 0 }) + D.L3(2, 'alarms: 30, false: 25, found: 5 of 8 bad hours', { on: 3, wait: 0, now: ['4@twenty'] });
    s += D.sheet4({ on: 3, wait: 0 }) + D.fields(A.BAD, { on: 3, wait: 0 }, 'bad') + D.bells(band.found, { on: 3, wait: '@five' }, 'found') + D.bells(band.wrong, { on: 4, wait: '@twenty' }, 'false') + D.ringF([FRI], { on: 5, wait: '@friday' });
    s += D.count(CY[0], 'grey', 'the band', 'Rule', { on: 3, wait: 0 }) + D.count(CY[2], 'found', '5 of 8', 'found', { on: 3, wait: '@found' }) + D.count(CY[1], 'false', 25, 'false alarms', { on: 4, wait: '@twenty' }) + D.words(CX, CY[3], CW, 82, ['The limit 5 had 228'], { on: 4, wait: '@two' }, 'grey', 24);
    var f = D.cell(FRI); s += D.words(CX, 552, CW, 88, ['Friday, 13:00: why?'], { on: 5, wait: '@friday' }, 'warn', 26);
    return { s: s, dy: 0 };
  };

  S[22] = function () {
    k.dir = 'normal-or-not';
    var X = function (v) { return 150 + v * 28; }, Y = 580, s = '', i, x, y;
    s += D.term(96, 92, 830, 226, { on: 0, off: 5 }) + D.line(96, 92, 830, 0, '$ python3 normal.py --show "2026-10-02 Fri 13:00"', { on: 0, off: 5 }) + ['earlier: 13 16 14 18 16 16 18 18', 'sorted:  13 14 16 16 16 18 18 18', 'usual 16, spread 2, limit 10', 'now: 9 too low'].map(function (q, i) { return D.line(96, 92, 830, i + 1, q, { on: 1, off: 5, wait: i === 3 ? 0 : 0, now: i === 2 ? ['1@usually', '1@limit'] : i === 3 ? ['2@nine'] : [] }); }).join('');
    s += P('<g transform="translate(948 92)">' + k.rack(236, 226, '', '') + '</g>' + k.known('nailbox', 1066, 200, 74) + mid(1066, 276, 'It works', 'font-size:25px;font-weight:700;fill:#1F5B3E'), { on: 2, off: 5, wait: '@healthy' });
    s += P(D.sheet(96, 340, 1088, 304) + text(120, 378, 'Friday, 13:00 to 14:00', { s: 'font-size:23px;font-weight:650' }), { on: 0, off: '4@hundreds' }) + D.band(X(10), X(22), Y, 120, { on: 1, off: '4@hundreds', wait: '@limit' }, 'good') + D.axis(150, Y, 980, 0, 35, 5, { on: 0, off: '4@hundreds' }, 23).s + P(D.pill(X(16), 430, 'usual: 16', 'blue', 23), { on: 1, off: '4@hundreds', wait: '@sixteen' }) + P(D.pill(X(10), 424, '10', 'good', 24), { on: 1, off: '4@hundreds', wait: '@ten' }) + P(D.dot(X(9), Y - 26, 'bad', 13), { on: 2, off: '4@hundreds', wait: '@nine' }) + P(D.pill(X(4), Y - 74, '9: one below', 'bad', 23), { on: 2, off: '4@hundreds', wait: '@one' }) + D.words(836, 392, 320, 116, ['Nothing happened:', 'they bought later'], { on: 3, off: '4@hundreds', wait: '@nothing' }, 'good', 26);
    // all healthy hours that the band can judge: 379 dots, 11 of them below the edge
    var zy = function (z) { return Math.round((476 - z * 20) * 10) / 10; }, G = '', R = ''; A.Z.forEach(function (z, i) { x = Math.round((132 + i * 2.72) * 10) / 10; if (z < -3) R += '<circle cx="' + x + '" cy="' + zy(z) + '" r="7.500" fill="#B4553F" stroke="#fff" stroke-width="1.6"/>'; else G += '<circle cx="' + x + '" cy="' + zy(z) + '" r="4.200" fill="#5E8FDA" fill-opacity=".75"/>'; });
    s += P(D.sheet(96, 340, 1088, 304) + '<rect class="own" x="116" y="' + zy(6.9) + '" width="1048" height="' + (zy(-3) - zy(6.9)) + '" fill="#DDF0E4"/><path class="own" d="M116,' + zy(-3) + ' h1048" stroke="#3F8F5F" stroke-width="4"/>' + text(120, 632, 'Each dot: one healthy hour', { s: 'font-size:22px;font-weight:650' }) + text(1164, 632, 'below its band: 11', { a: 'end', s: 'font-size:22px;font-weight:650;fill:#8E3A26' }), { on: 4, wait: '@hundreds' }) + P('<g class="own">' + G + '</g>', { on: 4, wait: '@hundreds' }) + P('<g class="own">' + R + '</g>', { on: 4, wait: '@low' });
    s += D.words(96, 92, 532, 226, ['A wider band:', 'fewer such alarms'], { on: 5, wait: '@wider' }, 'good', 32) + D.words(652, 92, 532, 226, ['But it also misses', 'more faults'], { on: 5, wait: '@misses' }, 'bad', 32);
    return { s: s, dy: 0 };
  };
})();
