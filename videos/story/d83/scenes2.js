/* Steps 5 to 7: the afternoon again, one word between the two places, the first repair */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, I = k.ident, d = k.d83, OK = d.OK, BAD = d.BAD;

  S[5] = function () {
    d.prof(); var s = '', X = 96, W = 830, y = function (i) { return 168 + i * 32; };
    s += d.term(X, 104, W, 416, { on: 0 }, 'old') + t.cmd(X + 12, y(0), W - 24, '$ export AWS_REGION=eu-central-1', { on: 0, now: ['1@terminal'] }) + t.typ('c5', X + 12, y(1), W - 24, '$ ./shop-test.sh', { on: 1, now: [], wait: '@starts-200' }, L(1, '@starts', 0), 46);
    s += d.L(X, y(2), W, [[d.ERR + ': An error occurred (ResourceInUseException) when', { on: 2, now: ['2@error'], wait: '@error' }, 1], ['calling the CreateTable operation: <tspan style="font-weight:700">Table already exists</tspan>: customers', { on: 2, now: ['2@table'], wait: '@table' }, 1], ['the size was <tspan style="font-weight:700">500</tspan>, now it is <tspan style="font-weight:700">1</tspan>', { on: 4, now: ['4@size'], wait: '@size' }], ['test 1, new customer: ' + d.GR('good'), { on: 5, now: ['5@three'], wait: '@end' }], ['test 2, sign in: ' + d.GR('good'), { on: 5, now: ['5@three'], wait: '@end' }], ['test 3, customer leaves: ' + d.GR('good'), { on: 5, now: ['5@three'], wait: '@end' }], ['$ ./size.sh', { on: 7, now: ['7@asks'], wait: '@asks' }], ['live table customers, reads in a second: <tspan style="font-weight:700">1</tspan>', { on: 7, now: ['7@one'], wait: '@size' }]], 32);
    s += t.tag('The live table', 1066, 190, { on: 1, now: [] }) + d.tbl(950, 220, 234, 500, 'ok', { on: 1, off: '4@now', now: ['2@there'] }) + d.tbl(950, 220, 234, 1, 'bad', { on: 4, now: ['7@one'], wait: '@now' });
    s += d.card(X, 544, 1088, 'shell', 'The script sees: a table is there. It goes on.', 'In the test, a table often stays from the last run', { on: 3, off: 5, now: ['3@wrote'], wait: '@goes' }, 'look') + d.card(X, 544, 1088, 'find', 'The clue: no test table ever had five hundred', 'But Leo read only the end', { on: 5, off: 6, now: [], wait: '@ever' }, 'bad') + d.card(X, 544, 1088, 'test', 'One test customer needs only one read', 'So all three tests are right', { on: 6, off: 7, now: [], wait: '@one' }, 'ok');
    return k.typed({ s: s, dy: 0, go: {} }, 7);
  };

  S[6] = function () {
    d.prof(); var s = '', A = [120, 164, 500, 246], B2 = [660, 164, 500, 246], TX = 96, TW = 640, TY = 466;
    s += d.room(96, 104, 1088, 326, 'old', { on: 1, now: ['1@account'] }, { name: 'one account' });
    s += [[A, 'Frankfurt', 'eu-central-1', '2@place', { on: 1, now: ['2@region', '2@live'], wait: '@regions' }], [B2, 'Ireland', 'eu-west-1', '3', { on: 1, now: ['3@ireland'], wait: '@regions' }]].map(function (q) { var r = q[0]; return d.box(r[0], r[1], r[2], r[3], q[4], k.known('globe', r[0] + 38, r[1] + 38, 42) + text(r[0] + 70, r[1] + 47, q[1], { s: 'font-size:27px;font-weight:700' }) + '<text class="mono" x="' + (r[0] + r[2] - 20) + '" y="' + (r[1] + 46) + '" text-anchor="end" style="font-size:22px">' + q[2] + '</text>'); }).join('');
    s += d.tbl(146, 254, 250, 1, 'bad', { on: 1, now: ['1@live', '2@shop'], wait: '@table' }) + d.tbl(886, 254, 250, 'test table', 'wish', { on: 1, now: [], wait: '@tables' });
    s += part('<g class="own">' + I.R(414, 254, 190, 104, 10, '#FBE9E3', BAD, 2.4, '9 8') + '</g>' + text(509, 300, 'a second', { a: 'middle', s: 'font-size:22px;font-weight:600' }) + text(509, 330, 'customers', { a: 'middle', s: 'font-size:22px;font-weight:700' }) + k.xmark(604, 254), KP({ on: 3, off: 4, now: [], wait: '@only' }));
    // the window of the terminal, from the morning to the afternoon
    s += d.term(TX, TY, TW, 174, { on: 4, wait: '@set' }, 'old') + d.L(TX, TY + 68, TW, [['$ export AWS_REGION=eu-central-1', { on: 4, now: ['4@variable'], wait: '@variable' }], ['$ echo $AWS_REGION', { on: 5, now: ['5@variable'], wait: '@stays' }], ['eu-central-1', { on: 5, now: ['5@script'], wait: '@script' }]], 34);
    s += part('<path class="own" d="M840,520 H1100" stroke="#8794AE" stroke-width="4" stroke-linecap="round"/>', KP({ on: 4, now: [], wait: '@morning' })) + part(I.clock(850, 520, 24) + text(850, 582, '09:00', { a: 'middle', s: 'font-size:25px;font-weight:700' }) + text(850, 614, 'a look at the shop', { a: 'middle', c: 'k', s: 'font-size:21px' }), KP({ on: 4, now: [], wait: '@morning' })) + part(I.clock(1100, 520, 24, BAD) + text(1100, 582, '16:00', { a: 'middle', s: 'font-size:25px;font-weight:700' }) + text(1100, 614, 'the test script', { a: 'middle', c: 'k', s: 'font-size:21px' }), KP({ on: 5, now: [], wait: '@afternoon' })) + t.tag('the same window', 975, 482, { on: 5, now: [], wait: '@window' });
    s += part('<g class="own">' + I.R(470, 268, 300, 76, 18, '#1F3A78', '#fff', 5) + '</g><text class="onb mono" x="620" y="317" text-anchor="middle" style="font-size:34px;font-weight:700;fill:#fff">eu-central-1</text>', KP({ on: 6, now: [], wait: '@one' })) + t.ar('M462,306 H418', [406, 306], { on: 6, now: [], wait: '@stood' }, BAD, { a: 180, w: 4 });
    return { s: s, dy: 0 };
  };

  S[7] = function () {
    d.prof(); var s = '', TW = 690, X = 96, W = 440, Y = [246, 346, 446], RX = 850, RW = 334;
    s += d.term(X, 104, TW, 122, { on: 0 }, 'old') + d.L(X, 168, TW, [['$ ./back-to-500.sh teashop', { on: 1, now: ['1@gives'], wait: '@gives' }], ['live table customers, reads in a second: 500', { on: 1, now: [], wait: '@size' }]], 32);
    s += d.box(RX, 104, RW, 222, { on: 0, now: [] }, k.known('globe', RX + 34, 138, 38) + text(RX + 64, 147, 'Frankfurt', { s: 'font-size:25px;font-weight:700' })) + d.tbl(RX + 34, 184, 266, 1, 'bad', { on: 0, off: '1@size', now: [] }) + d.tbl(RX + 34, 184, 266, 500, 'ok', { on: 1, now: ['1@size', '6@live'], wait: '@size' });
    s += d.box(RX, 446, RW, 194, { on: 0, now: [] }, k.known('globe', RX + 34, 480, 38) + text(RX + 64, 489, 'Ireland', { s: 'font-size:25px;font-weight:700' })) + d.tbl(RX + 34, 514, 266, 'test table', 'wish', { on: 0, now: [] });
    s += d.card(X, Y[0], W, 'shell', 'This script', 'Frankfurt? Then stop', { on: 2, now: ['2@script', '3@one'], wait: '@check' }, 'ok') + d.card(X, Y[1], W, 'shell', 'The next script', 'no check in it', { on: 4, now: ['4@next'], wait: '@next' }) + d.card(X, Y[2], W, 'laptop', 'A command by hand', 'no check in it', { on: 4, now: ['4@command'], wait: '@command' });
    s += t.ar('M548,292 H620', [632, 292], { on: 2, now: [], wait: '@stop' }, OK) + part('<g class="own">' + I.R(642, 254, 14, 76, 4, OK) + '</g>' + k.tick(690, 292), KP({ on: 2, now: [], wait: '@stop' }));
    s += t.ar('M548,392 H760 V262 H826', [838, 262], { on: 4, now: [], wait: '@next' }, BAD) + t.ar('M548,492 H790 V296 H826', [838, 296], { on: 4, now: [], wait: '@command' }, BAD);
    s += d.badge(X, 560, W, 'Leo', 'all rights, in the full account', 'old', { on: 5, now: ['5@rights'], wait: '@rights' }, { icon: 'person' });
    s += part('<g class="own">' + I.R(RX, 344, RW, 84, 14, '#EEF3FC', '#4F8AEA', 2.6, '10 8') + '</g>' + text(RX + RW / 2, 396, 'What can stand here?', { a: 'middle', s: 'font-size:27px;font-weight:700' }), KP({ on: 7, now: [], wait: '@something' }));
    return { s: s, dy: 0 };
  };
})();
