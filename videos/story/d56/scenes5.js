/* Steps 16 to 20: one error in eight pieces, the rule that puts them together, a drawer for each day, the sum of the days, and the mark of the disk. */
(function () {
  var k = KIT, S = k.S, LG = k.logs, t = k.work, part = k.part, D = k.d56, L = k.when, KP = t.KP, C = k.COL, tx = LG.tx, mo = LG.mo, INK = D.INK, MUT = D.MUT, NAVY = k.NAVY, E = 'cubic-bezier(.45,0,.2,1)';
  // the eight lines of the error on paper. now(i) = when a line lights up, c(i) = its colour
  var paper = function (x, y, w, g, o, at, now, first) { var s = D.sheet(x, y, w, 8 * g + 26, o, k.known('log', x + w - 30, y + 30, 32)); D.TB.forEach(function (q, i) { var yy = y + 13 + g * (i + .5); s += part('<rect class="hl" x="' + (x + 8) + '" y="' + (yy - g / 2 + 1) + '" width="' + (w - 16) + '" height="' + (g - 2) + '" rx="7"/><text x="' + (x + 34) + '" y="' + (yy + 7) + '" text-anchor="end" style="font-size:20px;fill:#8794AE;font-weight:600">' + (i + 1) + '</text>' + mo(x + 48, yy + 7, q.replace(/</g, '&lt;').replace(/>/g, '&gt;'), 20, i === 7 ? D.RED : INK), KP(Object.assign({ now: now(i) }, at(i)))); }); return s; };

  S[16] = function () {
    k.dir = 'cluster-logs';
    var s = '', y = function (i) { return 172 + i * 38; }, PX = 96, PY = 254, G = 43, X = 728, SH = ['Traceback ...', 'File ... line 42', 'code, text = ...', '~~~~^^^^^^^', 'File ... line 22', 'coach = COACH...', '~~~~~^^^^^^', 'KeyError: 99'], PL = [1, 3, 4, 6, 7, 0, 10, 9], GREY = [2, 5, 8, 11], pos = function (p) { return [X + 14 + (p % 2) * 216, PY + 58 + Math.floor(p / 2) * 51]; };
    s += t.term(96, 104, 1088, 134, 'Terminal', { on: 0, now: [] }) + t.cmd(108, y(0), 1064, '$ curl -d seat=99Z localhost:8000/orders/4830', { on: 1, now: ['1@max'], wait: 0 }) + t.cmd(108, y(1), 1064, 'order 4830: error', { on: 1, now: ['1@error'], wait: '@error' }, 1);
    s += '<g id="p16">' + paper(PX, PY, 596, G, { on: 2, now: [], wait: 0 }, function (i) { return { on: 2, wait: i === 7 ? L(2, '@name', 0) : L(2, '@lines', 0) + i * 130 }; }, function (i) { return i === 7 ? ['2@name', '3@eight'] : ['2@lines', '3@eight']; }) + '</g>' + D.sheet(400, 320, 480, 150, { on: 1, off: 2, now: ['1@seat'], wait: '@seat' }, k.known('tickets', 462, 395, 78) + tx(526, 382, 'Seat 99Z', 30, INK, 700)) + D.t(526, 424, 'Row 99 does not exist', 24, D.RED, { on: 1, off: 2, wait: '@row' });
    s += LG.store(X, PY, 456, 370, { on: 4, now: ['4@store'], wait: 0 });
    GREY.forEach(function (p) { var q = pos(p); s += D.box(q[0], q[1], 206, 43, 'another Pod', 'off', { on: 4, now: [], wait: 0 }, { z: 20 }); });
    PL.forEach(function (p, i) { var q = pos(p), o = { on: 4, now: i === 5 ? ['5@code'] : [], wait: L(4, '@each', 0) + 560 + i * 130 }; s += D.box(q[0], q[1], 206, 43, SH[i], 'bad', o, { z: 20, mono: 1 }); });
    var a = pos(9); s += part('<rect class="own" x="' + (a[0] - 6) + '" y="' + (a[1] - 6) + '" width="218" height="55" rx="15" fill="none" stroke="#2F6FD8" stroke-width="5"/>', KP({ on: 5, now: [], wait: '@finds' }));
    PL.forEach(function (p, i) { s += D.fbar('e16' + i, 150, '#C4573F'); });
    return { s: s, dy: 0, go: D.each(5, function (n, mv) { D.lift('p16', mv, n, 4, [246, 0]); PL.forEach(function (p, i) { var id = 'e16' + i, q = pos(p), u = L(4, '@each', 0) + 100 + i * 130, A = [PX + 300, PY + 13 + G * (i + .5)]; if (n === 4 && mv) k.fly(id, mv, [[0, A, 0], [Math.max(540, u), A, 0, E], [Math.max(540, u) + 60, A, 1, E], [Math.max(540, u) + 560, [q[0] + 103, q[1] + 21], 1], [Math.max(540, u) + 700, [q[0] + 103, q[1] + 21], 0]]); else k.see(id, 0); }); }) };
  };

  S[17] = function () {
    var s = '', PX = 96, PW = 624, JY = 104, PY = 176, G = 41, X = 744, W = 440, line = '{"level": "INFO", "event": "seat sold" ...}';
    s += D.sheet(PX, JY, PW, 56, { on: 0, now: ['2@normal'] }, mo(PX + 48, JY + 35, line, 20)) + part('<rect class="own" x="' + (PX + 43) + '" y="' + (JY + 11) + '" width="20" height="34" rx="6" fill="none" stroke="#2F6FD8" stroke-width="3.400"/>', KP({ on: 1, now: [], wait: '@first' }));
    s += '<g id="p17">' + paper(PX, PY, PW, G, { on: 0, now: ['2@error'] }, function () { return { on: 0 }; }, function (i) { return i ? ['3@seven'] : []; }) + part('<rect class="own" x="' + (PX + 42) + '" y="' + (PY + 16) + '" width="122" height="35" rx="6" fill="none" stroke="#2F6FD8" stroke-width="3.400"/>', KP({ on: 1, now: [], wait: '@first' }));
    s += part('<g class="own"><path d="M' + (PX + PW - 42) + ',' + (PY + 62) + ' h10 q8,0 8,8 v' + (G * 7 - 38) + ' q0,8 -8,8 h-10" fill="none" stroke="#5B7FB8" stroke-width="4" stroke-linecap="round"/></g>', KP({ on: 3, now: [], wait: '@seven' })) + '</g>';
    var rl = function (y, a, b, o) { return D.sheet(X, y, W, 96, o, mo(X + 22, y + 40, a, 24, '#1D5BBF') + tx(X + 22, y + 74, b, 23, INK, 600)); };
    s += rl(176, '{', 'Begins a normal line', { on: 2, now: ['2@brace'], wait: '@normal' }) + rl(288, 'Traceback', 'Begins an error', { on: 2, now: ['2@traceback'], wait: '@error' }) + D.sheet(X, 400, W, 96, { on: 3, now: ['3@belong'], wait: '@neither' }, tx(X + 22, 440, 'All other lines', 24, MUT, 650) + tx(X + 22, 474, 'Belong to the line above', 23, INK, 600));
    s += part(LG.hl(X, 104, W, 56, 14) + '<g class="own"><rect x="' + X + '" y="104" width="' + W + '" height="56" rx="11" fill="' + k.twoTone('#2F7F8F') + '"/></g>' + k.known('fluent-bit', X + 34, 132, 36) + tx(X + 64, 140, 'Rule:', 24, '#fff', 650) + '', KP({ on: 4, now: ['4@rule'], wait: '@writes' })) + D.t(X + 130, 140, 'multiline', 25, '#fff', { on: 4, wait: '@multiline' });
    s += D.pill(X + W / 2, 530, 'Test it with a real error', 'good', { on: 6, now: ['6@test'], wait: '@test' });
    s += LG.store(PX, 540, PW, 104, { on: 5, now: ['5@store'], wait: 0 }) + D.box(PX + 250, 558, 326, 68, 'One event, 8 lines', 'good', { on: 5, now: ['5@one'], wait: '@event' }, { z: 26 });
    return { s: s, dy: 0, go: D.each(6, function (n, mv) { if (n === 5 && mv) { var u = Math.max(700, L(5, '@store', 0)); k.morph('p17', mv, [[0, [0, 0], 1, 1], [u, [0, 0], 1, 1, E], [u + 800, [430, 530], .12, 1], [u + 900, [430, 530], .12, 0], [u + 920, [0, 0], 1, 0], [u + 1200, [0, 0], 1, 1]]); } else k.morph('p17', false, [[0, [0, 0], 1, 1]]); }) };
  };

  S[18] = function () {
    var s = '', DAY = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], w = 334, h = 62, pos = function (i) { return [116 + (i % 3) * 356, 156 + Math.floor(i / 3) * 74]; }, two = function (n) { return (n < 10 ? '0' : '') + n; }, p0 = pos(0), pl = pos(10), LY = 516;
    s += '<g id="g18">' + LG.store(96, 100, 1088, 364, { on: 0, now: ['1@store'] });
    DAY.forEach(function (d, i) { var q = pos(i); s += LG.hole(q[0], q[1], w, h, ['?'], { on: 0, off: '2@drawer', now: [] }, { c: 'grey' }); });
    s += LG.hole(p0[0], p0[1], w, h, ['Its space is free'], { on: 6, now: [], wait: L(6, '@piece', 0) + 500 }, { c: 'grey' });
    DAY.forEach(function (d, i) { var q = pos(i); s += D.dr('d18' + i, q[0], q[1], w, h, 'k8s-logs-2026.05.' + two(d), { on: 2, now: i === 0 ? ['6@drawer'] : i === 10 ? ['2@index', '3@last'] : [], wait: L(2, '@drawer', 0) + i * 90 }); });
    s += part(k.label(pl[0] + 470, pl[1] + 31, 'This is an index', [pl[0] + w + 2, pl[1] + 31], { from: [pl[0] + 372, pl[1] + 31] }), KP({ on: 2, now: ['2@index'], wait: '@index' }));
    s += D.sheet(96, LY, 330, 100, { on: 3, off: 4, now: ['3@line'], wait: 0 }, k.known('tickets', 142, LY + 50, 54) + tx(182, LY + 44, 'Order 4820', 25, INK, 700) + tx(182, LY + 76, 'today, 15 May', 22, MUT)) + LG.line('l18', D.LINE) + '</g>';
    // one large box: line after line
    var BX = 96, tl = function (i) { return [BX + 226 + (i % 4) * 74, LY - 4 + Math.floor(i / 4) * 40]; };
    s += D.sheet(BX, LY - 28, 532, 148, { on: 4, now: ['4@box', '5@box'], wait: '@large' }, tx(BX + 22, LY + 16, 'One large box', 25, INK, 700) + tx(BX + 22, LY + 50, 'for all days', 22, MUT));
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].forEach(function (i) { var q = tl(i); s += part('<g class="own"><rect x="' + q[0] + '" y="' + q[1] + '" width="66" height="33" rx="7" fill="#fff" stroke="#C4573F" stroke-width="1.600" stroke-dasharray="6 5"/></g>', KP({ on: 5, now: [], wait: 0 })) + '<g id="b18' + i + '">' + D.box(q[0], q[1], 66, 33, '', i < 5 ? 'bad' : '', { on: 4, now: [], wait: '@large' }) + '</g>'; });
    s += D.pill(BX + 120, LY + 90, 'Slow', 'bad', { on: 5, now: ['5@slow'], wait: '@slow' });
    s += D.sheet(652, LY - 28, 532, 148, { on: 6, now: ['6@drawer'], wait: 0 }, tx(674, LY + 16, 'One drawer for a day', 25, INK, 700) + tx(674, LY + 50, 'goes away as one piece', 22, MUT)) + D.pill(774, LY + 90, 'At once', 'good', { on: 6, now: ['6@piece'], wait: '@piece' }) + part(k.known('disk', 1120, LY + 46, 76, { state: 'new' }), KP({ on: 6, now: ['6@disk'], wait: '@space' }));
    return { s: s, dy: 0, go: D.each(6, function (n, mv) { D.lift('g18', mv, n, 3, [0, 70]); D.go('d180', mv, n, 6, L(6, '@piece', 0), [0, 0], [0, 40, 0], 500);
      if (n === 3 && mv) k.along('l18', 'M360,' + (LY + 40) + ' C520,' + (LY + 40) + ' ' + (pl[0] + 167) + ',' + (LY + 40) + ' ' + (pl[0] + 167) + ',' + (pl[1] + 50), mv, L(3, '@goes', 0), 900); else k.see('l18', 0);
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].forEach(function (i) { if (i < 5 && n === 5 && mv) { var u = L(5, '@line', 0) + i * 420; k.fly('b18' + i, mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 360, [0, -46], 0]]); } else k.see('b18' + i, i >= 5 || n < 5); }); }) };
  };

  S[19] = function () {
    var s = '', X = 150, Y = 112, W = 330, H = 512, lh = H * 27 / 320, T = [], i, N = []; for (i = 0; i < 12; i++) N.push(i * 27);
    s += part(LG.hl(X, Y, W, H, 20) + '<g class="own"><path d="M' + X + ',' + Y + ' V' + (Y + H - 16) + ' a16,16 0 0 0 16,16 H' + (X + W - 16) + ' a16,16 0 0 0 16,-16 V' + Y + ' Z" fill="#F7FAFE"/></g>', KP({ on: 0, now: ['1@disk'] }));
    var at = function (j) { return j === 0 ? [2, L(2, '@one', 0)] : j === 1 ? [2, L(2, '@two', 0)] : j === 2 ? [2, L(2, '@on', 0)] : [3, 60 + (j - 3) * 150]; };
    for (i = 0; i < 11; i++) { var a = at(i); s += '<g id="y19' + i + '">' + part('<rect class="hl" x="' + (X + 8) + '" y="' + (Y + H - 4 - lh * (i + 1)) + '" width="' + (W - 16) + '" height="' + (lh - 3) + '" rx="8"/><g class="own"><rect x="' + (X + 5) + '" y="' + (Y + H - 5 - lh * (i + 1) + 2) + '" width="' + (W - 10) + '" height="' + (lh - 3) + '" rx="7" fill="' + (i % 2 ? '#B4D2F0' : '#9CC3EA') + '"/></g>' + tx(X + 26, Y + H - lh * (i + .5) + 4, 'Day ' + (i + 1), 22, INK, 650) + tx(X + W - 26, Y + H - lh * (i + .5) + 4, '27 MB', 22, INK, 560, 'end'), KP({ on: a[0], now: i === 0 ? ['2@day', '5@old'] : i === 1 ? ['2@two'] : [], wait: a[1] })) + '</g>'; }
    s += part('<g class="own"><path d="M' + X + ',' + Y + ' V' + (Y + H - 16) + ' a16,16 0 0 0 16,16 H' + (X + W - 16) + ' a16,16 0 0 0 16,-16 V' + Y + '" fill="none" stroke="#5F7697" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>', KP({ on: 0, now: [] }));
    s += '<g id="y12">' + D.box(X + W + 26, Y + 8, 250, lh + 4, 'Day 12:  27 MB', 'bad', { on: 3, now: ['3@twelve', '4@twelve'], wait: '@twelve' }) + '</g>';
    s += D.sheet(560, 190, 624, 130, { on: 1, now: ['1@three'], wait: '@very' }, k.known('disk', 622, 255, 72) + tx(680, 246, 'The practice disk', 25, INK, 650) + tx(680, 288, '320 MB', 34, INK, 700));
    s += D.sheet(560, 344, 624, 130, { on: 2, now: ['2@twenty'], wait: '@one' }, tx(586, 394, 'Used', 25, MUT, 600) + tx(1158, 440, 'MB', 34, INK, 700, 'end')) + k.roll('r19', 1096, 440, N, 62, { on: 2, now: [], wait: '@one' }) + D.t(586, 440, 'days x 27 MB', 25, INK, { on: 2, wait: '@fifty' });
    s += k.duo(560, 500, 300, 'No mistake', 'Only the sum', { on: 4, now: ['4@sum'], wait: '@nobody' }, C.BLUE[1]) + D.sheet(884, 500, 300, 94, { on: 5, now: ['5@delete'], wait: '@delete' }, tx(906, 540, 'The store deletes', 23, INK, 650) + tx(906, 572, 'nothing by itself', 23, INK, 650));
    s += part(k.xmark(X + W + 276, Y + 10), KP({ on: 3, now: [], wait: '@place' }));
    return { s: s, dy: 0, go: D.each(5, function (n, mv) {
      for (var j = 0; j < 11; j++) { var a = at(j); if (mv && n === a[0]) { var u = a[1]; k.fly('y19' + j, mv, [[0, [0, -90], 0], [u, [0, -90], 0, E], [u + 60, [0, -80], 1, E], [u + 360, [0, 0], 1]]); } else k.fly('y19' + j, false, [[0, [0, 0], 1]]); }
      if (mv && n === 3) { var K = []; for (j = 3; j < 11; j++) K.push([at(j)[1] + 200, j + 1]); k.rollTo('r19', 12, mv, 3, K); } else if (mv && n === 2) k.rollTo('r19', 12, mv, 0, [[at(0)[1] + 200, 1], [at(1)[1] + 200, 2], [at(2)[1] + 200, 3]]); else k.rollTo('r19', 12, false, n < 2 ? 0 : n === 2 ? 3 : 11);
      if (mv && n === 3) { var v = L(3, '@twelve', 0) + 100; k.fly('y12', mv, [[0, [0, 0], 1], [v, [0, 0], 1, E], [v + 420, [-90, 0], 1, E], [v + 760, [0, 0], 1]]); } else k.fly('y12', false, [[0, [0, 0], 1]]); }) };
  };

  S[20] = function () {
    var s = '', X = 170, Y = 150, W = 250, H = 460, RX = 700, RW = 484;
    s += D.glass('g20', X, Y, W, H, { on: 0, now: ['1@disk'] }) + D.lid('l20', X, Y - 6, W, { on: 5 });
    s += part(LG.hl(RX, 120, RW, 126, 20) + '<rect class="sheet" x="' + RX + '" y="120" width="' + RW + '" height="126" rx="14"/>' + k.known('elasticsearch', RX + 70, 183, 84) + tx(RX + 134, 176, 'Elasticsearch', 28, INK, 700), KP({ on: 0, now: ['2@store'] }));
    s += D.t(RX + 134, 214, 'Works', 24, D.OK, { on: 0, off: '2@place' }) + part(k.known('elasticsearch', RX + 70, 183, 84, { state: 'off' }), KP({ on: 2, off: 3, now: [], wait: '@place' })) + D.t(RX + 134, 214, 'Cannot work: error 503', 24, D.RED, { on: 2, off: 3, wait: '@place' }) + D.t(RX + 134, 214, 'Works', 24, D.OK, { on: 3, wait: 0 });
    s += part(tx(X + W + 30, Y + 16, '100 %', 34, D.RED, 700), KP({ on: 1, off: 3, now: ['1@last'], wait: '@last' }));
    s += D.sheet(RX, 274, RW, 96, { on: 2, off: 3, now: ['2@notes'], wait: '@writes' }, k.known('document', RX + 50, 322, 50) + tx(RX + 90, 316, 'Its own notes', 25, INK, 700) + tx(RX + 90, 348, 'They need space on this disk too', 22, MUT));
    s += part('<g class="own"><rect x="' + (X + 5) + '" y="' + (Y + 3) + '" width="' + (W - 10) + '" height="' + H * .05 + '" rx="5" fill="#E3F2E9" stroke="#3F8F5F" stroke-width="2"/></g>', KP({ on: 3, now: [], wait: '@while' })) + D.t(X + W + 30, Y + 16, 'Stays free', 24, D.OK, { on: 3, off: '4@watermark', wait: '@free' });
    s += D.mark(X, Y, W, H, .95, 'Watermark', 'bad', { on: 4, off: '6@flood', now: ['4@watermark', '4@mark', '5@mark'], wait: '@mark' }) + D.mark(X, Y, W, H, .95, 'Flood stage', 'bad', { on: 6, now: ['6@flood'], wait: '@flood' }) + D.t(X + W + 34, Y + 94, '95 %', 34, D.RED, { on: 4, wait: '@ninety' });
    [['A new line', 'No: 429', 'bad', 5, '@new', '@four'], ['A search', 'Works', 'good', 6, '@search', '@works'], ['Delete a day', 'Works', 'good', 6, '@delete', '@works#2']].forEach(function (q, i) { var y = 288 + i * 104, c = q[2] === 'bad'; s += D.sheet(RX, y, RW, 84, { on: q[3], off: 7, now: [q[3] + q[4]], wait: q[4] }, tx(RX + 28, y + 52, q[0], 26, INK, 650)) + part((c ? k.xmark(RX + 300, y + 42) : k.tick(RX + 300, y + 42)) + tx(RX + 326, y + 51, q[1], 26, c ? D.RED : D.OK, 700), KP({ on: q[3], off: 7, now: [], wait: q[5] })); });
    [['Why not 99 %?', 'It looks at the disk each 30 seconds.', 'Lines come between two looks.', 7, '@ninety', '@looks', '@lines'], ['Why not 80 %?', '20 of 100 places stay empty,', 'and nobody can use them.', 8, '@eighty', '@fifth', '@empty']].forEach(function (q, i) { var y = 288 + i * 168; s += D.sheet(RX, y, RW, 148, { on: q[3], now: [q[3] + q[4]], wait: q[4] }, tx(RX + 28, y + 46, q[0], 28, '#2457B0', 700)) + D.t(RX + 28, y + 88, q[1], 24, INK, { on: q[3], wait: q[5] }, 0, 600) + D.t(RX + 28, y + 122, q[2], 24, INK, { on: q[3], wait: q[6] }, 0, 600); });
    return { s: s, dy: 0, go: D.each(8, function (n, mv) { D.lev('g20', mv, [.7, .7, 1, 1, .7, .7, .95, .95, .95][n], n === 1 ? [[L(1, '@uses', 0), 1, 1300]] : n === 3 ? [[0, .7, 700]] : n === 5 ? [[L(5, '@over', 0) - 200, .95, 900]] : []); if (!mv) D.lev('g20', false, [.7, 1, 1, .7, .7, .95, .95, .95, .95][n]); D.lidTo('l20', mv, n > 5 ? 1 : 0, n === 5 ? [[L(5, '@takes', 0), 1]] : []); }) };
  };
})();
