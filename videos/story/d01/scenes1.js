/* Steps 2 to 4: the way of the price fix on the white board (one line of time), and the relay race, one time. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D1, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, E = 'cubic-bezier(.45,0,.2,1)';

  // step 2: three small blocks of work, a long red queue, one more block of work. The calendar below fills day after day
  S[2] = function () {
    var s = '', X = 262, W = 922, x = X + 26, y = 168, H = 70, CX = X + 26, CY = 352, cw = 62, ch = 50, i, d;
    s += part('<g class="own"><rect x="' + X + '" y="98" width="' + W + '" height="540" rx="14" fill="#B9C3D4"/><rect x="' + (X + 9) + '" y="107" width="' + (W - 18) + '" height="522" rx="8" fill="#FFFFFF"/><rect x="' + (X + 330) + '" y="632" width="260" height="13" rx="5" fill="#8E9BB2"/></g>', KP({ on: 0 }));
    s += D.person('Olivia', 172, 628, 4.1, { on: 0, now: ['1@olivia'] }) + part(k.label(172, 196, 'Olivia'), { on: 0, now: ['1@olivia'] });
    s += k.duoI('bookshop', 531, 300, 384, 'Bookshop', 'An online shop for books', { on: 1, off: 2, now: ['1@bookshop'], wait: '@bookshop' }, { c: 'k' }, { on: 1, off: 2, wait: '@online' });
    // the line
    s += part('<path class="wire own" pathLength="1" d="M' + x + ',' + (y + H + 16) + ' H1158" stroke="#5B6880" stroke-width="4" stroke-linecap="round"/>', KP({ on: 2, wait: '@draws', cls: 'draw keep' }));
    s += t.txt(x, y - 14, 'Monday 9:00', { on: 2, wait: '@way', now: [] }, { s: D.S22 });
    var bl = [['Write', '1 h', 100, 3, '@one'], ['Review', '30 min', 92, 3, '@half'], ['Test by hand', '30 min', 142, 4, '@test']], bx = x;
    bl.forEach(function (q) { s += D.block(bx, y, q[2], H, D.WORK, q[0], q[1], { on: q[3], wait: q[4], now: [q[3] + q[4], '8@three'] }); bx += q[2] + 4; });
    s += t.txt(bx - 32, y - 14, 'Monday 11:00', { on: 4, wait: '@eleven' }, { a: 'end', s: D.S22 }) + part(k.tick(bx - 14, y - 21), KP({ on: 4, wait: '@complete' }));
    var qx = bx + 34, dx = 1050, dw = 108;
    s += part(D.wall(bx + 2, y - 4, 26, H + 26, 0, 0), KP({ on: 5, now: ['5@operations'], wait: '@operations' })) + part(k.label(0, y - 27, 'Operations team', null, { right: 1158 }), { on: 5, off: '7@one', wait: '@operations', now: ['5@people'] });
    s += D.grow('q2', qx, y, dx - qx - 4, H, D.WAIT, { on: 6, wait: '@fourth' }) + part('<text x="' + (qx + dx - 4) / 2 + '" y="' + (y + 43) + '" text-anchor="middle" style="font-size:24px;font-weight:650;fill:#fff" class="own">The fix waits</text>', KP({ on: 6, wait: L(6, '@fourth', 0) + 1700, now: [] }));
    s += D.block(dx, y, dw, H, D.WORK, 'Deploy', '1 h', { on: 7, wait: '@hour', now: ['7@hour', '8@three'] }) + t.txt(1158, y - 14, 'Live: Saturday 24, 11:00', { on: 7, wait: '@customers' }, { a: 'end', s: D.S22 });
    // what the three steps are, and who comes next: the board is not empty while the voice tells them
    [['source', 'Write', 'The new price', 3, '@wrote'], ['d1eye', 'Review', 'A colleague reads it', 3, '@colleague'], ['person', 'Test by hand', 'A person tries the shop', 4, '@test']].forEach(function (q, i) {
      var cx = X + 26 + i * 298; s += D.card(cx, 316, 274, 226, k.known(q[0], cx + 137, 390, 88) + text(cx + 137, 478, q[1], { a: 'middle', s: 'font-size:28px;font-weight:700' }) + text(cx + 137, 514, q[2], { a: 'middle', c: 'k', s: 'font-size:23px' }), { on: q[3], off: '5@operations', wait: q[4], now: [q[3] + q[4]] }); });
    s += D.card(X + 26, 316, 870, 226, '<g transform="translate(' + (X + 66) + ' 350)">' + k.rack(330, 156, '', 'The shop') + '</g>' + text(X + 440, 420, 'The operations team', { s: 'font-size:32px;font-weight:700' }) + text(X + 440, 462, 'They look after these computers', { c: 'k', s: 'font-size:25px' }), { on: 5, off: 6, wait: '@operations', now: ['5@people'] });
    // October
    s += t.txt(CX, CY - 40, 'October', { on: 6, wait: 0, now: [] }, B) + part(['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(function (q, j) { return text(CX + j * cw + cw / 2, CY - 10, q, { a: 'middle', c: 'k', s: 'font-size:20px' }); }).join(''), KP({ on: 6, wait: 0, now: [] }));
    for (i = 0; i < 28; i++) { d = i - 2; var c = i % 7, r = Math.floor(i / 7), gx = CX + c * cw, gy = CY + r * ch, red = d >= 5 && d <= 24; if (d < 1) continue;
      s += part('<g class="own"><rect x="' + (gx + 2) + '" y="' + (gy + 2) + '" width="' + (cw - 4) + '" height="' + (ch - 4) + '" rx="7" fill="#F0F4FA"/></g>' + text(gx + cw / 2, gy + 30, String(d), { a: 'middle', s: 'font-size:21px;font-weight:600' }), KP({ on: 6, wait: 0, now: [] }));
      if (red) s += part('<g class="own"><rect x="' + (gx + 2) + '" y="' + (gy + 2) + '" width="' + (cw - 4) + '" height="' + (ch - 4) + '" rx="7" fill="' + (d === 5 ? '#DCE6F6' : '#F0C6BA') + '"/>' + (d === 5 || d === 24 ? '<rect x="' + (gx + 2) + '" y="' + (gy + ch - 9) + '" width="' + (cw - 4) + '" height="7" rx="3" fill="' + D.WORK + '"/>' : '') + '<text x="' + (gx + cw / 2) + '" y="' + (gy + 30) + '" text-anchor="middle" style="font-size:21px;font-weight:650;fill:' + (d === 5 ? '#1F2A44' : '#7A2E1C') + '">' + d + '</text></g>', KP({ on: 6, wait: L(6, '@fourth', 0) + (d - 5) * 85, now: [] })); }
    s += k.ring(CX + 5 * cw + 4, CY + 3 * ch + 4, cw - 8, ch - 8, 5, { on: 6, wait: L(6, '@fourth', 0) + 1750 }) + t.txt(CX, CY + 4 * ch + 34, 'One release: the fourth Saturday', { on: 6, wait: '@saturday' }, { s: D.S22 });
    // the two sums, and the line to its real scale
    var SX = 764; s += D.card(SX, 296, 186, 128, D.big(SX + 93, 354, '3 hours', 40, '#2B5FAE', 'middle') + text(SX + 93, 396, 'of work', { a: 'middle' }), { on: 8, wait: '@three', now: ['8@three'] }) + D.card(SX + 206, 296, 188, 128, D.big(SX + 300, 354, '19 days', 40, '#A03E28', 'middle') + text(SX + 300, 396, 'of queue', { a: 'middle' }), { on: 8, wait: '@nineteen', now: ['8@nineteen'] }, 1);
    s += t.txt(SX, 474, 'The same line, to scale', { on: 8, wait: '@nineteen' }, { s: D.S22 }) + D.thin('t2', SX, 488, 394, { on: 8, wait: '@nineteen' }) + t.txt(SX, 544, 'Blue: work', { on: 8, wait: '@queue' }, { s: 'font-size:21px;' + D.BLU }) + t.txt(SX + 394, 544, 'Red: queue', { on: 8, wait: '@queue' }, { a: 'end', s: 'font-size:21px;' + D.RED });
    s += t.txt(SX + 394, 600, 'Example numbers', { on: 8, wait: '@queue' }, { a: 'end', c: 'k', s: 'font-size:20px' });
    return { s: s, go: D.each(8, function (n, mv) { D.growTo('q2', dx - qx - 4, n, mv, 0, [[6, '@fourth', 1, 1700]]); D.growTo('t2', 394, n, mv, 0, [[8, '@nineteen', 1, 1200]]); }) };
  };

  // ---- the race
  var P1 = D.PL[1], HOLD = P1 - 24, WAY = [17, -41], HAND = [21, -50], OFF = [P1 + 34, D.V + 22];      // where runner 1 stops, the hand while it runs and while it holds, the place of the next runner beside the track
  var add = function (p, h) { return [p[0] + D.F * h[0], p[1] + D.F * h[1]]; }, foot = function (u, v) { return D.at(u, v || 0); };
  var c0 = D.at(P1 + 12, 20, 34), VIEW = [[c0[0] - 212, c0[1] - 104, 424, 212], [96, 96, 1088, 544]], Z = k.pose(VIEW), zp = function (p) { return [Z[0][0] + p[0] * Z[1], Z[0][1] + p[1] * Z[1]]; };
  var clip = function (id, s) { return '<defs><clipPath id="' + id + 'cl"><rect x="0" y="88" width="1280" height="640"/></clipPath></defs><g clip-path="url(#' + id + 'cl)"><g id="' + id + 'cam">' + s + '</g></g>'; };
  var track = function (o) { return part(k.draw('D01Track', D.RX, D.RY, D.F), KP(o)); };
  var empty = function (o) { var p = foot(P1); return part('<g class="own"><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="27" ry="13" fill="#fff" fill-opacity=".45" stroke="#B4553F" stroke-width="2.200" stroke-dasharray="6 5"/></g>', KP(o)); };
  var watch = function (x, y, w, id, o, now, head) { return D.card(x, y, w, 96, k.known('d1watch', x + 48, y + 48, 58) + text(x + 92, y + 38, head, { c: 'k', s: 'font-size:22px' }), Object.assign({}, o, { now: now })); };

  S[3] = function () {
    var s = '', T = ['0:00', '0:04', '0:08', '0:11', '0:12', '0:13', '0:14', '0:15', '0:16', '0:17', '0:18', '0:19', '0:20', '0:21'], o0 = { on: 0, now: ['1@four'] };
    s += clip('w3', track({ on: 0, now: ['1@race'] }) + D.runner('n31', 1, { on: 0, now: ['1@four', '4@next'] }, 'stand') + empty({ on: 4, wait: '@next', now: [] }) + D.runner('n30a', 0, { on: 0, now: ['1@four', '2@fast'] }, 'walk') + D.runner('n30b', 0, { on: 0, now: ['4@one'] }, 'stand', 'hold') + D.runner('n32', 2, o0, 'stand') + D.runner('n33', 3, o0, 'stand') + D.baton('b3', { on: 0, now: ['1@baton', '4@baton', '5@baton'] }));
    s += watch(904, 104, 280, 'c3', { on: 0 }, ['5@clock'], 'The clock') + k.roll('d3', 996, 180, T, 36, { on: 0, now: [] }, { a: 'start' });
    var p = add(foot(D.PL[0]), WAY); s += part(k.label(p[0] + 130, p[1] - 34, 'One baton', [p[0] + 8, p[1] - 4]), { on: 1, off: 2, wait: '@baton', now: ['1@baton'] });
    var h = zp(add(foot(HOLD), HAND)), e = zp(foot(P1)), r = zp(add(foot(OFF[0], OFF[1]), [0, -90]));
    s += part(k.label(h[0] + 134, h[1] - 84, 'Holds the baton out', [h[0] + 14, h[1] - 16]), { on: 4, wait: '@holds', now: ['4@holds'] });
    s += part(k.label(e[0] + 60, e[1] + 92, 'The next place is empty', [e[0], e[1] + 26]), { on: 4, wait: '@there', now: ['4@there'] });
    s += part(k.label(h[0] + 134, h[1] - 136, 'The baton waits'), { on: 5, wait: '@waits', now: ['5@waits'] });
    return { s: s, go: D.each(5, function (n, mv) {
      var a = foot(D.PL[0]), b = foot(HOLD), run = [[2, '@fast', b, 1, 1000]];
      D.path('n30a', n, mv, a, 1, run.concat([[2, L(2, n === 2 ? '@fast' : 0, 0) + 1010, b, 0, 60]])); D.path('n30b', n, mv, b, 0, [[2, L(2, n === 2 ? '@fast' : 0, 0) + 1010, b, 1, 60]]);
      D.path('b3', n, mv, add(a, WAY), 1, [[2, '@fast', add(b, WAY), 1, 1000], [2, L(2, n === 2 ? '@fast' : 0, 0) + 1010, add(b, HAND), 1, 120]]);
      k.fly('n31', false, [[0, foot(OFF[0], OFF[1]), 1]]); k.fly('n32', false, [[0, foot(D.PL[2]), 1]]); k.fly('n33', false, [[0, foot(D.PL[3]), 1]]);
      if (n === 3 && mv) { var z = L(3, '@look', 0) + 200; k.cam('w3', mv, [[0, null], [z, null], [z + 1300, VIEW]]); } else k.cam('w3', false, [[0, n > 2 ? VIEW : null]]);
      var st = [0, 0, 0, 4, 6, 8][n], f = L(2, n === 2 ? '@fast' : 0, 0), ks = n === 2 ? [[f, 1], [f + 350, 2], [f + 700, 3], [f + 1050, 4]] : n === 3 ? [[900, 5], [1900, 6]] : n === 4 ? [[900, 7], [2100, 8]] : n === 5 ? [[500, 9], [1100, 10], [1700, 11], [2300, 12], [2900, 13]] : null;
      k.rollTo('d3', T.length, mv, st, ks);
    }) };
  };

  // step 4: who is who; one runner against the full race; many batons, and the way back to the start
  S[4] = function () {
    var s = '', q = foot(HOLD), h = add(q, HAND), r3 = foot(D.PL[2]), a = foot(D.PL[0], -D.V - 26), a1 = foot(HOLD, -D.V - 26), z = foot(D.PL[3] + 30, -D.V - 26), X = 812, W = 372;
    s += track({ on: 0 }) + D.runner('n41', 1, { on: 0, now: ['2@operations'] }, 'stand') + D.runner('n40', 0, { on: 0, now: ['2@olivia'] }, 'stand', 'hold') + part('<g class="own"><ellipse cx="' + foot(P1)[0] + '" cy="' + foot(P1)[1] + '" rx="27" ry="13" fill="#fff" fill-opacity=".45" stroke="#B4553F" stroke-width="2.200" stroke-dasharray="6 5"/></g>', KP({ on: 0, off: '5@many', now: [] }));
    s += D.runner('n42', 2, { on: 0, now: ['1@runner'] }, 'stand') + D.runner('n43', 3, { on: 0 }, 'stand') + D.baton('b4', { on: 0, now: ['1@change', '2@fix', '4@baton'] });
    // the name cards
    s += part(k.label(h[0] + 116, h[1] - 60, 'The change', [h[0] + 6, h[1] - 5]), { on: 1, off: 2, wait: '@change', now: ['1@change'] }) + part(k.label(r3[0] + 120, r3[1] - 150, 'A step: test', [r3[0] + 18, r3[1] - 108]), { on: 1, off: 3, wait: '@test', now: ['1@test'] });
    s += part(k.label(q[0] - 74, q[1] - 152, 'Olivia', null), { on: 2, off: 3, wait: '@olivia', now: ['2@olivia'] }) + part(k.label(foot(OFF[0], OFF[1])[0] + 128, foot(OFF[0], OFF[1])[1] - 122, 'Operations team'), { on: 2, off: 3, wait: '@operations', now: ['2@operations'] });
    s += part(k.label(foot(P1)[0] - 116, foot(P1)[1] + 82, 'The hand-over: the fix waited here', [foot(P1)[0] - 8, foot(P1)[1] + 14]), { on: 2, off: 3, wait: '@waited', now: ['2@waited'] });
    // two ways to measure
    s += part('<path class="wire own" pathLength="1" d="M' + a + ' L' + a1 + '" stroke="' + D.GOOD + '" stroke-width="9" stroke-linecap="round"/>', KP({ on: 3, off: 5, wait: '@one', cls: 'draw keep' })) + part('<path class="wire own" pathLength="1" d="M' + [a[0] - 22, a[1] + 15] + ' L' + [z[0] - 22, z[1] + 15] + '" stroke="' + D.BAD + '" stroke-width="9" stroke-linecap="round"/>', KP({ on: 3, off: 5, wait: '@full', cls: 'draw keep' }));
    s += k.duoI('d1watch', X, 104, W, 'The board', 'Time of one runner', { on: 3, off: 5, wait: '@board', now: ['3@one'] }, { s: D.GRN }, { on: 3, off: 5, wait: '@one' }) + k.duoI('d1watch', X, 212, W, 'The customers', 'Time of the full race', { on: 3, off: 5, wait: '@customers', now: ['3@full'] }, { s: D.RED }, { on: 3, off: 5, wait: '@full' });
    s += part(k.label(290, 588, 'Where does the baton wait?', null), { on: 4, off: 5, wait: '@where', now: ['4@where'] });
    // many batons, and the way back
    s += [0, 1, 2].map(function (i) { return D.baton('m4' + i, { on: 5, now: ['5@many'], wait: '@many' }); }).join('') + k.duoI('d1loop', X, 104, W, 'A team', 'Many changes at a time', { on: 5, wait: '@team', now: ['5@many'] }, { c: 'k' }, { on: 5, wait: '@many' });
    var e = foot(D.PL[3] + 40, -D.V - 14), g = foot(D.PL[0] - 34, -D.V - 14);
    s += t.ar('M' + (e[0] - 10) + ',' + (e[1] + 8) + ' C' + (e[0] - 190) + ',' + (e[1] + 50) + ' ' + (g[0] - 20) + ',' + (g[1] + 320) + ' ' + (g[0] + 2) + ',' + (g[1] + 34), [g[0] + 3, g[1] + 22], { on: 6, wait: '@learns', now: [] }, '#4C7F8A', { a: -88, w: 5, k: 1.7 }) + part(k.label(236, 570, 'What the team learns'), { on: 6, wait: '@learns', now: ['6@learns'] }) + part(k.label(236, 618, 'starts the next change'), { on: 6, wait: '@starts', now: ['6@next'] });
    return { s: s, go: D.each(6, function (n, mv) {
      k.fly('n40', false, [[0, q, 1]]); k.fly('n42', false, [[0, r3, 1]]); k.fly('n43', false, [[0, foot(D.PL[3]), 1]]); k.fly('b4', false, [[0, h, 1]]);
      D.path('n41', n, mv, foot(OFF[0], OFF[1]), 1, [[5, '@many', foot(P1 + 16), 1, 700]]);
      [[-150, -20, 0], [0, 18, 0], [90, -20, 0]].forEach(function (m, i) { D.path('m4' + i, n, mv, D.at(m[0], m[1], 14), 1, [[5, '@many', D.at([0, 116, 160][i], m[1], 14), 1, 1500]]); });
    }) };
  };
})();
