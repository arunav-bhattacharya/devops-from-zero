/* Steps 3 and 4: the supermarket, and the supermarket beside the shop. 6 customers, then 12: 4 at each of three checkouts. When the first one closes, 6 at each of two. With a fourth one in time: 3 at each. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, C = k.K, E = 'cubic-bezier(.45,0,.2,1)';

  S[3] = function () {
    var s = '', M = k.market(486, 376, 1.5), i, RX = 916, RW = 268, N = ['a', 'b', 'c', 'x', 'n', 'z', 'y'], bus = [196, 566], T = { a: ['2 customers'], b: ['4 customers'], c: ['6 customers', C.BAD], x: ['Closed', C.BAD], z: ['Closed', '#5B6B85'], n: ['3 customers', C.OK], y: ['Open', C.OK] };
    s += M.hall({ on: 0, now: [] });
    [0, 1, 2, 3].forEach(function (q) { s += M.lane('m3' + q, q, { on: 0, now: q < 3 ? ['1@checkouts'] : ['5@new'] }, { shut: q === 3, goods: q === 3 ? 'none' : 'half', empty: q === 3 }); });
    // the manager behind the fourth checkout
    var mg = M.at(66, 30); s += part(k.halo(mg[0], mg[1], 24, 12) + k.draw('Figure', mg[0], mg[1], 1.16, { pose: 'stand', top: '#36425C', topD: '#2A3550', hair: '#8C9099', wears: 'blazer', glasses: 1 }), KP({ on: 0, now: ['5@new'] }));
    s += part(k.halo(bus[0], bus[1], 120, 50) + k.draw('SchoolBus', bus[0], bus[1], .92, { c: 'blue', kids: 5 }).replace(/>School</g, '><'), KP({ on: 2, now: ['2@bus'], wait: '@bus' }));
    // the people: the last ones to walk are drawn last
    var LANE = [2, 5, 8, 11, 1, 4, 7, 10, 0, 3, 6, 9]; LANE.forEach(function (j) { s += M.man('q3' + j, k.PEOPLE43[(j * 5 + (j > 5 ? 1 : 0)) % 6], { on: j < 6 ? 0 : 2 }); });
    // a card for each checkout
    [0, 1, 2, 3].forEach(function (q) { var y = 122 + q * 104; s += part(k.hlr43(RX, y, RW, 90, 14) + '<rect class="sheet" x="' + RX + '" y="' + y + '" width="' + RW + '" height="90" rx="14"/>' + tx(RX + 66, y + 38, 'Checkout ' + (q + 1), 24, 'start', 700) + ['on', 'off'].map(function (w) { return '<g id="d3' + q + '-' + w + '" class="own" opacity="' + ((w === 'on') === (q < 3) ? 1 : 0) + '"><circle cx="' + (RX + 36) + '" cy="' + (y + 45) + '" r="16" fill="' + (w === 'on' ? '#46A871' : '#C9CFDA') + '" stroke="' + (w === 'on' ? '#2F7D55' : '#7E8596') + '" stroke-width="2.400"/></g>'; }).join('') + N.map(function (w) { return '<g id="n3' + q + '-' + w + '" opacity="0">' + tx(RX + 66, y + 70, T[w][0], 23, 'start', 600, T[w][1]) + '</g>'; }).join(''), KP({ on: 0, now: q < 3 ? [] : ['5@new'] })); });
    s += t.txt(RX + 134, 582, '6 customers', { on: 1, off: '2@many', wait: '@three' }, { a: 'middle', s: 'font-size:28px;font-weight:700' }) + t.txt(RX + 134, 582, '12 customers', { on: 2, wait: '@many' }, { a: 'middle', s: 'font-size:28px;font-weight:700' }) + t.txt(RX + 134, 618, '4 checkouts, 3 at each', { on: 5, wait: '@open' }, { a: 'middle', s: 'font-size:23px;font-weight:650;fill:' + C.OK });
    s += part(k.label(700, 116, 'Manager', [mg[0], mg[1] - 92]), KP({ on: 5, now: ['5@new'], wait: '@new' })) + part(k.label(200, 140, 'Cashier', [M.cash(0)[0] - 6, M.cash(0)[1] - 26]), KP({ on: 1, off: 3, now: [], wait: '@checkouts' }));
    // where everybody stands: a place [checkout, number] for each person
    var pl = function (W) { return W.map(function (q) { return q === 'bus' ? [bus[0] + 40, bus[1] + 26] : q ? M.queue(q[0], q[1]) : null; }); };
    var P1 = [], P2 = [], P3 = [], P4 = [], j; for (j = 0; j < 12; j++) { P1.push(j < 6 ? [j % 3, Math.floor(j / 3)] : 'bus'); P2.push([j % 3, Math.floor(j / 3)]); } P3 = P2.map(function (q, m) { return q[0] ? q : [[1, 4], 0, 0, [2, 4], 0, 0, [1, 5], 0, 0, [2, 5]][m]; }); P4 = P2.map(function (q) { return q[1] < 3 ? q : [3, q[0]]; });
    var folk = function (mv, from, keys) { for (var j = 0; j < 12; j++) (function (j) { var a = pl(from)[j], hide = from[j] === 'bus', K = [[0, a, hide ? 0 : 1]], T = 0; (keys || []).forEach(function (q) { var b = pl(q[1])[j]; if (b[0] === a[0] && b[1] === a[1]) return; var u = Math.max(T, q[0] + (q[3] || 0) * j); K.push([u, a, hide ? 0 : 1]); if (hide) { K.push([u + 60, a, 1, E]); hide = false; } else K[K.length - 1].push(E); K.push([u + q[2], b, 1]); T = u + q[2]; a = b; }); k.fly('q3' + j, mv && K.length > 1, mv ? K : [[0, a, hide ? 0 : 1]]); })(j); };
    var set = function (mv, st, keys) { [0, 1, 2, 3].forEach(function (q) { var f = function (w) { return { a: ['half', 'on'], b: ['full', 'on'], c: ['over', 'on'], o: ['over', 'on'], x: ['over', 'off'], z: ['none', 'off'], n: ['half', 'on'], y: ['none', 'on'] }[w]; }, K = (keys || []).filter(function (w) { return 1; }); k.laneTo('m3' + q, mv, f(st[q])[0], K.map(function (w) { return [w[0], f(w[1][q])[0]]; })); ['m3' + q + 'l-', 'd3' + q + '-'].forEach(function (id) { k.svTurn(id, ['on', 'off'], mv, f(st[q])[1], K.map(function (w) { return [w[0], f(w[1][q])[1]]; })); }); k.svTurn('n3' + q + '-', N, mv, st[q] === 'o' ? 'b' : st[q], K.map(function (w) { return [w[0], w[1][q] === 'o' ? 'b' : w[1][q]]; })); }); };
    return { s: s, dy: 0, go: k.each43(5, function (n, mv) { var a, b;
      if (n < 2) { folk(false, P1); set(false, 'aaaz'); }
      if (n === 2) { a = L(2, '@many', 0); folk(mv, P1, [[a - 500, P2, 1000, 90]]); set(mv, 'aaaz', [[a + 1300, 'bbbz']]); }
      if (n === 3) { folk(false, P2); set(mv, 'bbbz', [[L(3, '@too', 0), 'obbz'], [L(3, '@close', 0), 'xbbz']]); }
      if (n === 4) { a = L(4, '@they', 0); folk(mv, P2, [[a, P3, 1100, 40]]); set(mv, 'xbbz', [[a + 1200, 'xccz']]); }
      if (n === 5) { a = L(5, '@too', 0); b = L(5, '@new', 0) - 100; folk(mv, P3, [[b, P2, 500], [b + 900, P4, 900]]); set(mv, 'xccz', [[a + 300, 'xxcz'], [b, 'bbbz'], [b + 700, 'bbby'], [b + 1700, 'nnnn']]); }
    }) };
  };

  S[4] = function () {
    var s = '', M = k.market(0, 0, 1), RX = 480, i, W4 = [['Checkout', 'bookshop', 'A copy of the shop', 1, '@checkout', '@copy'], ['Belt', 'memory', 'Its work space', 1, '@belt', '@work'], ['The sign: open', 'browser', '“I am open”', 2, '@sign', '@shop'], ['A look at the cashier', 'find', 'A question to the copy', 3, '@checks', '@still'], ['One more checkout', 'bookshop', 'One more copy', 3, '@one', '@more']];
    // one checkout, large
    s += k.field(96, 112, 352, 528, { on: 0, now: [] }, { c: '#F6F8FC' });
    var f = 2.25, X = 262, Y = 400, at = function (u, v, z) { var q = PRO.Q(0, 0, u, v, z || 0); return [X + f * q[0], Y + f * q[1]]; }, cs = at(-22, 24), q0 = at(2, -40);
    s += part(k.halo(X, Y + 20, 160, 90) + k.draw('Figure', cs[0], cs[1], 1.8, { pose: 'stand', top: '#4F7DB8', topD: '#3E6699', hair: '#3A2F2B', long: 1 }) + k.draw('CheckDesk', X, Y, f) + ['half', 'full'].map(function (q, j) { return '<g id="g4-' + q + '" opacity="' + (j ? 0 : 1) + '">' + k.draw('CheckGoods', X, Y, f, { n: j ? 7 : 3, over: 0 }) + '</g>'; }).join('') + k.draw('CheckLamp', X, Y, f, { on: 1 }) + k.draw('Figure', q0[0], q0[1], 1.7, Object.assign({ pose: 'stand' }, k.PEOPLE43[3])), KP({ on: 0, now: ['1@checkout', '5@cashier'] }));
    s += t.txt(272, 616, 'Slow, but it goes on', { on: 5, wait: '@slowly' }, { a: 'middle', s: 'font-size:26px;font-weight:700;fill:' + C.SAND });
    // the pairs
    W4.forEach(function (q, i) { var y = 112 + i * 62; s += k.one(RX, y, 290, '', q[0], { on: q[3], now: [q[3] + q[4]], wait: q[4] }, { h: 52 }) + t.ar('M' + (RX + 298) + ',' + (y + 26) + ' H' + (RX + 336), [RX + 348, y + 26], { on: q[3], now: [], wait: q[5] }, k.NAVY) + k.one(RX + 358, y, 346, q[1], q[2], { on: q[3], now: [q[3] + q[5]], wait: q[5] }, { h: 52 }); });
    s += k.duoI('cluster', RX, 440, 704, 'The cluster can do both', 'You tell it how, and with which numbers', { on: 4, off: 5, now: ['4@cluster'], wait: '@cluster' }, {}, { on: 4, off: 5, wait: '@tell' });
    s += part(k.glass('g4', RX, 430, 190, 210, { name: 'Copy', max: 100, limit: 78, st: { h: { m: 40, t: '' }, o: { m: 90, t: '' }, d: { m: 0, t: '', dead: 1 } }, word: 0 }), KP({ on: 5, now: ['6@copy'], wait: '@different' }));
    s += t.txt(RX + 222, 500, 'A copy with too little work space', { on: 6, wait: '@copy' }, { s: 'font-size:26px;font-weight:650' }) + t.txt(RX + 222, 548, 'is stopped at once,', { on: 6, wait: '@stopped' }, { s: 'font-size:28px;font-weight:700;fill:' + C.BAD }) + t.txt(RX + 222, 588, 'with all its customers', { on: 6, wait: '@customers' }, { s: 'font-size:28px;font-weight:700;fill:' + C.BAD });
    return { s: s, dy: 0, go: k.each43(6, function (n, mv) { k.svTurn('g4-', ['half', 'full'], mv && n === 5, n > 5 || n === 5 && !mv ? 'full' : 'half', n === 5 && mv ? [[L(5, '@full', 0), 'full']] : []);
      if (n === 6) k.glassTo('g4', mv, 'h', [[L(6, '@too', 0), 'o', 700], [Math.max(L(6, '@stopped', 0), L(6, '@too', 0) + 900), 'd']]); else k.glassTo('g4', false, 'h'); }) };
  };
})();
