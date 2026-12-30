/* Steps 9 to 11: one second of a processor, a turn that waits, the request as a reserved place. The numbers 250 of 1,000, 1,000 and 400 are small examples. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mo = k.mo, C = k.K, D = k.tokd, Y = k.Y, SH = C.SHOP, OT = C.OTHER, E = 'cubic-bezier(.45,0,.2,1)';
  // the processor: a chip with pins. z = its size
  k.chip43 = function (x, y, z) { var s = '', i, n = 7, g = (z - 40) / (n - 1); for (i = 0; i < n; i++) { var q = -z / 2 + 20 + i * g; s += '<path d="M' + (x + q) + ',' + (y - z / 2 - 13) + ' v13 M' + (x + q) + ',' + (y + z / 2) + ' v13 M' + (x - z / 2 - 13) + ',' + (y + q) + ' h13 M' + (x + z / 2) + ',' + (y + q) + ' h13" stroke="#7C8AA3" stroke-width="7" stroke-linecap="round"/>'; } return '<g class="own">' + s + '<rect x="' + (x - z / 2) + '" y="' + (y - z / 2) + '" width="' + z + '" height="' + z + '" rx="14" fill="' + k.twoTone('#56657F') + '"/><rect x="' + (x - z / 2 + 15) + '" y="' + (y - z / 2 + 15) + '" width="' + (z - 30) + '" height="' + (z - 30) + '" rx="8" fill="#EAF0F8"/></g>'; };

  S[9] = function () {
    var s = '', cx = 330, cy = 372, r = 180, u0 = L(2, '@two', 0), i, CX = 1076, CY = 226;
    s += k.sec(cx, cy, r, [], { on: 1, now: ['3@second'], wait: '@processor' });
    for (i = 0; i < 4; i++) { s += k.sec(cx, cy, r, [[i * 250, i * 250 + 62.5, SH]], { on: 2, now: ['3@quarter', '4@two'], wait: u0 + i * 420, cls: 'keep plain' }, { base: 0 }) + k.sec(cx, cy, r, [[i * 250 + 62.5, i * 250 + 250, OT]], { on: 2, now: [], wait: u0 + i * 420 + 210, cls: 'keep plain' }, { base: 0 }); }
    s += k.hand43('h9', cx, cy, 104, { on: 1, wait: '@processor' }) + t.txt(cx, 632, 'One second', { on: 3, wait: '@second' }, { a: 'middle', s: 'font-size:28px;font-weight:700' });
    [[1000, '1,000'], [250, '250'], [500, '500'], [750, '750']].forEach(function (q, j) { s += k.mark43(cx, cy, r, q[0], q[1], { on: 4, now: [], wait: '@thousand' }, 24); });
    // the chip and its two programs
    s += k.field(590, 112, 594, 228, { on: 1, now: ['1@processor', '6@cpu'], wait: 0 }) + part(k.chip43(CX, CY, 150), KP({ on: 1, wait: '@processor' }));
    s += t.txt(620, 156, 'Processor', { on: 1, off: 6, wait: '@processor' }, { s: 'font-size:28px;font-weight:700' }) + t.txt(620, 188, 'The part that calculates', { on: 1, wait: '@calculates' }, { s: 'font-size:23px' }) + t.txt(620, 156, 'Processor = CPU', { on: 6, wait: '@cpu' }, { s: 'font-size:28px;font-weight:700;fill:#2457B0' });
    s += part('<g id="a9">' + k.known('bookshop', 0, 0, 74, { c: SH }) + '</g>', KP({ on: 2, now: [], wait: '@programs' })) + part('<g id="b9">' + k.known('database', 0, 0, 74, { c: '#7D8698' }) + '</g>', KP({ on: 2, now: [], wait: '@programs' }));
    s += part(tx(660, 318, 'Shop', 23, 'middle', 650) + tx(790, 318, 'Basket', 23, 'middle', 650), KP({ on: 2, now: [], wait: '@programs' }));
    // the shares
    s += k.field(590, 362, 594, 278, { on: 3, now: ['3@quarter', '5@five'], wait: '@shop' });
    var row = function (y, c, a, b, o) { return part('<rect class="own" x="616" y="' + (y - 24) + '" width="32" height="32" rx="8" fill="' + c + '"/>' + tx(664, y, a, 26, 'start', 700) + tx(1158, y, b, 26, 'end', 700), KP(o)); };
    s += row(416, SH, 'Shop', 'One quarter', { on: 3, off: '4@two', wait: '@quarter' }) + row(416, SH, 'Shop', '250 parts', { on: 4, off: 5, wait: '@two' }) + row(470, OT, 'Others', 'The rest', { on: 3, off: 5, wait: '@others' }) + t.txt(616, 540, 'One second = 1,000 parts', { on: 4, off: 5, wait: '@thousand' }, { s: 'font-size:26px;font-weight:700;fill:#2457B0' });
    var X2 = 1050, Y2 = 500; s += k.sec(X2, Y2, 116, [[0, 125, SH], [125, 250, OT], [250, 375, SH], [375, 500, OT], [500, 625, SH], [625, 750, OT], [750, 875, SH], [875, 1000, OT]], { on: 5, now: [], wait: '@calculate' });
    s += t.txt(616, 432, 'Two times as many', { on: 5, wait: '@many' }, { s: 'font-size:26px;font-weight:700' }) + t.txt(616, 464, 'customers', { on: 5, wait: '@many' }, { s: 'font-size:26px;font-weight:700' }) + t.txt(616, 534, '2 × 250 = 500', { on: 5, wait: '@five' }, { s: 'font-size:34px;font-weight:750;fill:#2457B0' }) + part(mo(616, 600, '500m', 30, 'start', 750, C.SHOP) + tx(700, 599, '=', 25, 'start', 650) + tx(736, 599, '500 parts', 25, 'start', 650), KP({ on: 6, wait: '@letter' }));
    s += part('<g class="own"><rect x="' + (cx - 56) + '" y="' + (cy - 26) + '" width="112" height="52" rx="14" fill="#fff" stroke="' + SH + '" stroke-width="2.400"/></g>' + mo(cx, cy + 10, '250m', 29, 'middle', 750, SH), KP({ on: 6, now: ['6@letter'], wait: '@letter' }));
    var A0 = [660, 252], B0 = [790, 252], P = [CX, CY];
    return { s: s, dy: 0, go: k.each43(6, function (n, mv) {
      k.handTo('h9', mv && n === 2, n === 2 ? u0 : 0, 1680, 1, 0); if (n >= 6) k.see('h9', 0); else if (n !== 2 || !mv) { /* it stands at the top */ }
      if (n === 2 && mv) { var a = [[0, A0, 1]], b = [[0, B0, 1]], j, T; for (j = 0; j < 4; j++) { T = u0 + j * 420; a.push([T, A0, 1, E], [T + 90, P, 1], [T + 200, P, 1, E], [T + 290, A0, 1]); b.push([T + 200, B0, 1, E], [T + 290, P, 1], [T + 400, P, 1, E], [T + 419, B0, 1]); } k.fly('a9', mv, a); k.fly('b9', mv, b); }
      else { k.fly('a9', false, [[0, n > 2 ? P : A0, 1]]); k.fly('b9', false, [[0, B0, 1]]); } }) };
  };

  S[10] = function () {
    var s = '', cx = 742, cy = 338, r = 130, i, PG = function (x, y) { return '<g class="own"><rect x="' + (x - 21) + '" y="' + (y - 27) + '" width="42" height="54" rx="6" fill="#fff" stroke="' + SH + '" stroke-width="2.400"/><path d="M' + (x - 11) + ',' + (y - 13) + ' h22 M' + (x - 11) + ',' + (y - 2) + ' h22 M' + (x - 11) + ',' + (y + 9) + ' h14" stroke="#8FB0E6" stroke-width="3.400" stroke-linecap="round"/></g>'; };
    s += k.field(96, 112, 420, 528, { on: 0, now: ['4@picture'] }) + k.field(540, 112, 644, 528, { on: 0, now: ['1@processor'] });
    s += t.txt(306, 156, 'Memory limit', { on: 0 }, { a: 'middle', s: 'font-size:27px;font-weight:700' }) + t.txt(862, 156, 'Processor limit', { on: 1, wait: '@limit' }, { a: 'middle', s: 'font-size:27px;font-weight:700' });
    s += part(k.glass('g10', 201, 180, 210, 330, { name: 'Copy', max: 300, limit: 256, lab: [[256, '256']], st: { o: { m: 275, t: 'Over the limit' }, d: { m: 0, t: 'Over the limit', dead: 1 } }, word: 0 }), KP({ on: 0, now: [] }));
    s += k.sec(cx, cy, r, [], { on: 1, now: ['2@parts'], wait: '@processor' }) + k.sec(cx, cy, r, [[0, 100, SH]], { on: 2, now: ['2@tenth'], wait: '@hundred' }, { base: 0 }) + k.mark43(cx, cy, r, 100, '100', { on: 2, now: [], wait: '@hundred' }, 25) + k.mark43(cx, cy, r, 1000, '1,000', { on: 2, now: [], wait: '@hundred' }, 23);
    s += k.sec(cx, cy, r, [[100, 1000, '#EBD08F']], { on: 3, now: [], wait: '@wait' }, { base: 0 }) + k.hand43('h10', cx, cy, 78, { on: 1, wait: '@processor' }) + t.txt(cx, cy + 176, 'Waits until the next turn', { on: 3, wait: '@wait' }, { a: 'middle', s: 'font-size:25px;font-weight:700;fill:' + C.SAND });
    // the pages before the gate
    s += part('<g class="own"><rect x="930" y="222" width="13" height="150" rx="5" fill="#8896AE"/><rect x="920" y="262" width="33" height="70" rx="7" fill="#C69A3F" stroke="#fff" stroke-width="2"/><path d="M931,284 v26 M942,284 v26" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/></g>', KP({ on: 3, now: [], wait: '@lets' }));
    for (i = 0; i < 8; i++) s += part(PG(992 + i % 4 * 50, i < 4 ? 264 : 334), KP({ on: i < 4 ? 3 : 5, now: [], wait: i < 4 ? L(3, '@lets', 0) + i * 160 : L(5, '@crowd', 0) + (i - 4) * 160 }));
    s += t.txt(1066, 412, 'Pages wait', { on: 3, wait: '@wait' }, { a: 'middle', s: 'font-size:24px;font-weight:650' });
    s += t.txt(306, 562, 'A picture cannot wait', { on: 4, off: '6@killed', wait: '@picture' }, { a: 'middle', s: 'font-size:26px;font-weight:650' }) + t.txt(862, 562, 'A turn can wait: no copy dies', { on: 4, off: 5, wait: '@turn' }, { a: 'middle', s: 'font-size:26px;font-weight:650' });
    s += part(tx(600, 566, 'One page', 26, 'start', 650), KP({ on: 5, off: 6, wait: '@page' })) + k.sum43(760, 570, [['1 s', { on: 5, off: 6, wait: '@one' }], ['→', { on: 5, off: 6, wait: '@now' }], ['2 or 3 s', { on: 5, off: 6, wait: '@two' }, C.SAND]], 42);
    s += part('<g class="own"><rect x="146" y="546" width="320" height="70" rx="16" fill="#F8E3DC" stroke="#B4553F" stroke-width="2.400"/></g>' + tx(306, 592, 'Killed', 34, 'middle', 750, C.BAD), KP({ on: 6, now: ['6@killed'], wait: '@killed' })) + part('<g class="own"><rect x="702" y="546" width="320" height="70" rx="16" fill="#F6ECD6" stroke="#C69A3F" stroke-width="2.400"/></g>' + tx(862, 592, 'Slow', 34, 'middle', 750, C.SAND), KP({ on: 6, now: ['6@slow'], wait: '@slow' }));
    return { s: s, dy: 0, go: k.each43(6, function (n, mv) { k.handTo('h10', mv && n === 3, n === 3 ? L(3, '@used', 0) - 300 : 0, 2200, 1, 0); if (n === 0) k.glassTo('g10', false, 'd'); else k.glassTo('g10', false, 'd'); }) };
  };

  S[11] = function () {
    var s = '', X = [96, 366], W = 250, YB = 540, U = .36, TOP = YB - 1000 * U, RX = 650, RW = 534, i, H4 = 400 * U, col = ['#6F93B8', '#6F93B8', '#6F93B8'];
    X.forEach(function (x, i) { s += part('<g transform="translate(' + x + ' 112)">' + k.rack(W, 448, '', 'web-' + (i + 1)) + '</g>', KP({ on: 0, now: ['1@server'] })) + t.txt(x + W / 2, 350, 'Room?', { on: 0, off: i ? '4@goes' : '4@two' }, { a: 'middle', s: 'font-size:32px;font-weight:700;fill:#5B6B85' }) + part('<path class="own" d="M' + (x + 24) + ',' + (TOP - 3) + ' h' + (W - 48) + '" stroke="#5F6F8C" stroke-width="3"/>', KP({ on: 3, now: [], wait: '@thousand' })); });
    // what is free on each server
    s += k.say43('v11', X[0] + W / 2, 606, { q: 'Free: ?', a: 'Free: 1,000', b: 'Free: 600', c: ['Free: 200', C.SAND] }, 28, { on: 1, now: [], wait: '@room' }) + k.say43('w11', X[1] + W / 2, 606, { q: 'Free: ?', a: 'Free: 1,000', b: 'Free: 600' }, 28, { on: 1, now: [], wait: '@room' });
    s += t.txt((X[0] + X[1] + W) / 2, 638, 'Mi of memory, an example', { on: 3, wait: '@mebibytes' }, { a: 'middle', s: 'font-size:21px' });
    var cp = function (id, name, n, w, h, c, o) { return part('<g id="' + id + '">' + '<g class="own"><rect x="0" y="2" width="' + w + '" height="' + (h - 4) + '" rx="10" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.200"/></g>' + k.crate(8, 10, w - 16, Math.min(56, h - 20), '', { c: c }) + '<rect x="' + (w / 2 - 58) + '" y="21" width="116" height="34" rx="7" fill="#fff"/>' + k.known('bookshop', w / 2 - 38, 38, 25) + tx(w / 2 - 18, 46, name, 22, 'start', 650) + '<g id="' + id + '-n">' + tx(w / 2, h - 28, n, 33, 'middle', 750) + '</g></g>', Object.assign({ cls: 'keep' }, o)); }, cw = W - 44, WAIT = [RX + 20, 250];
    [0, 1, 2].forEach(function (j) { s += cp('c11' + j, 'Copy ' + (j + 1), '400', cw, H4, col[j], { on: j ? 3 : 1, wait: j ? 0 : '@copy' }); });
    s += part(tx(WAIT[0] + cw + 28, 310, 'A new copy', 27, 'start', 700), KP({ on: 1, off: 3, wait: '@copy' })) + part(tx(WAIT[0] + cw + 28, 348, 'Which server?', 25, 'start', 600), KP({ on: 1, off: 2, wait: '@which' })) + part(tx(WAIT[0] + cw + 28, 348, 'How much does it need?', 25, 'start', 600), KP({ on: 2, off: 3, wait: '@much' }));
    s += part(tx(WAIT[0] + cw + 28, 310, 'Needs 400', 27, 'start', 700), KP({ on: 3, off: '4@goes', wait: '@four' }));
    s += part(tx(WAIT[0] + cw + 28, 348, 'web-1: only 200 free', 25, 'start', 650, C.SAND), KP({ on: 4, off: '4@goes', now: [], wait: '@only' }));
    s += t.ide(RX, 112, RW, 146, 'An example', { on: 5, now: ['5@request'], wait: '@number' }) + k.lines43(RX, 112, RW, [[26, '          ' + Y('resources'), { on: 5, wait: '@number' }], [27, '            ' + Y('requests') + ' { ' + Y('memory', D.n('400Mi')) + ' }', { on: 5, now: ['5@request', '6@number'], wait: '@number' }]]);
    s += k.duo(RX, 276, RW, 'Request', 'The part that a server keeps free', { on: 5, off: 8, now: ['5@part'], wait: '@request' }, C.GRN, 0, { on: 5, off: 8, wait: '@part' });
    s += k.duoI('scheduler', RX, 388, RW, 'Scheduler', 'Chooses the server with this number', { on: 6, off: 8, now: ['6@scheduler'], wait: '@scheduler' }, {}, { on: 6, off: 8, wait: '@chooses' });
    s += k.field(RX, 500, RW, 140, { on: 7, off: 8, now: ['7@copy'], wait: '@if' }, { c: '#FBF6EA', s: '#C69A3F', dash: 1 }) + part(k.crate(RX + 18, 520, 210, 100, '', { c: '#C3A15A' }) + '<rect x="' + (RX + 52) + '" y="544" width="142" height="52" rx="8" fill="#fff"/>' + tx(RX + 123, 582, '900', 34, 'middle', 750), KP({ on: 7, off: 8, wait: '@if' })) + part(tx(RX + 254, 562, 'No server has 900 free', 23, 'start', 650), KP({ on: 7, off: 8, wait: '@no' })) + part(mo(RX + 254, 604, 'Pending', 30, 'start', 750, C.SAND), KP({ on: 7, off: 8, wait: '@pending' }));
    s += k.duoI('volume', RX, 330, RW, 'Request: a reserved place', 'The server keeps it free', { on: 8, now: ['8@request'], wait: '@request' }, {}, { on: 8, wait: '@reserved' }) + k.duoI('limits', RX, 452, RW, 'Limit: a border', 'The most that the copy may use', { on: 8, now: ['8@limit'], wait: '@limit' }, {}, { on: 8, wait: '@border' });
    var at = function (i, m) { return [X[i] + 22, YB - (m + 1) * H4]; }, OUT = [WAIT[0], WAIT[1]];
    return { s: s, dy: 0, go: k.each43(8, function (n, mv) { var u, f = function (j, p) { k.fly('c11' + j, false, [[0, p || OUT, p ? 1 : 0]]); };
      k.see('c110-n', n > 2); if (n < 3) { f(0, OUT); f(1); f(2); if (n === 2) k.see('c110-n', 0); k.svTurn('v11-', ['q', 'a', 'b', 'c'], false, 'q'); k.svTurn('w11-', ['q', 'a', 'b'], false, 'q'); }
      else if (n === 3) { f(0, OUT); f(1); f(2); u = L(3, '@thousand', 0); k.svTurn('v11-', ['q', 'a', 'b', 'c'], mv, 'q', [[u, 'a']]); k.svTurn('w11-', ['q', 'a', 'b'], mv, 'q', [[u, 'a']]); }
      else if (n === 4) { u = L(4, '@two', 0) - 100; var g = L(4, '@goes', 0);
        if (!mv) { f(0, at(0, 0)); f(1, at(0, 1)); f(2, at(1, 0)); } else { k.fly('c110', mv, [[0, OUT, 1, E], [u, OUT, 1, E], [u + 600, at(0, 0), 1]]); k.fly('c111', mv, [[0, OUT, 0], [u + 350, OUT, 0], [u + 450, OUT, 1, E], [u + 1050, at(0, 1), 1]]); k.fly('c112', mv, [[0, OUT, 0], [u + 900, OUT, 0], [u + 1000, OUT, 1], [Math.max(g, u + 1050), OUT, 1, E], [Math.max(g, u + 1050) + 700, at(1, 0), 1]]); }
        k.svTurn('v11-', ['q', 'a', 'b', 'c'], mv, 'a', [[u + 600, 'b'], [u + 1050, 'c']]); k.svTurn('w11-', ['q', 'a', 'b'], mv, 'a', [[g + 700, 'b']]); }
      else { f(0, at(0, 0)); f(1, at(0, 1)); f(2, at(1, 0)); k.svTurn('v11-', ['q', 'a', 'b', 'c'], false, 'c'); k.svTurn('w11-', ['q', 'a', 'b'], false, 'b'); } }) };
  };
})();
