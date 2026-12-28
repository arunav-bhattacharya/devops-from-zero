/* Steps 18 to 24: Kibana with the two payments, the line that is missing, one query for all orders, the full way, when to use it, dos and don'ts, Carl again. Kibana is drawn from the pictures in redo/brief/runs/d55. */
(function () {
  var k = KIT, S = k.S, LG = k.logs, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, each = k.each, NAVY = k.NAVY, INK = '#1F2A44', MUT = '#52627F', OK = '#1F5B3E', RED = '#A03E28';
  var sheet = function (x, y, w, h, o, more) { return part(LG.hl(x, y, w, h, 16) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + (more || ''), KP(o)); };
  var ver = function (x, y, v, o) { return part('<rect class="hl" x="' + (x - 33) + '" y="' + (y - 22) + '" width="66" height="44" rx="13"/>' + LG.ver(x, y, v), KP(o)); };
  var up = function (x, y) { return '<path class="own" d="M' + x + ',' + y + ' v-15 m-5,5 l5,-5 l5,5" fill="none" stroke="#52627F" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>'; };

  S[18] = function () {
    var s = '', X = 96, Y = 100, W = 1088, F = LG.field(X, Y, W), Q = 'order: "4711" and event: "payment taken"', xs = [X + 24, X + 378, X + 610, X + 740, X + 890];
    s += LG.kibana(X, Y, W, 540, { on: 0, now: ['1@kibana'] }, { view: 'tickets-logs-*', vo: { on: 2, wait: '@data', now: ['2@data'] } });
    s += part(k.known('kibana', 640, 330, 120) + text(640, 436, 'A web page for the data in Elasticsearch', { a: 'middle', s: 'font-weight:650' }), KP({ on: 1, off: 2, now: [], wait: '@web' }));
    // the data view
    s += sheet(360, 246, 560, 280, { on: 2, off: 3, now: ['2@tells'], wait: 0 }, LG.tx(390, 296, 'Create data view', 28, INK, 700) + LG.tx(390, 346, 'Index pattern', 22, MUT, 600) + '<g class="own"><rect x="390" y="362" width="500" height="54" rx="9" fill="#fff" stroke="#2F6FD8" stroke-width="2.400"/><rect x="640" y="446" width="250" height="50" rx="9" fill="#1D5BBF"/></g>' + LG.tx(765, 479, 'Save data view', 22, '#fff', 650, 'middle')) + part(LG.mo(408, 398, 'tickets-logs-*', 24), KP({ on: 2, off: 3, now: [], wait: '@pattern' }));
    // the form of a question
    var an = function (y, n, v, o, w) { var q = function (i) { return { on: o, off: 5, now: [o + w[i]], wait: w[i] }; }; return k.anatomy(y[0], y[1], [[n, 'A name', q(0), '#35609F'], [':', 'A colon', q(1), '#46536C'], [v, 'A value', q(2), '#A6336B']], { z: 36, gap: 40 }).s; };
    s += t.txt(640, 236, 'KQL, the search language of Kibana', { on: 3, off: 5, wait: '@kql' }, { a: 'middle', s: 'font-size:26px;font-weight:650' }) + an([276, 310], 'order', '"4711"', 3, ['@name', '@colon', '@value']) + an([276, 460], 'event', '"payment taken"', 4, ['@event', '@event+200', '@payment']) + part(LG.mo(214, 395, 'and', 30, '#1F2A44', 'middle'), KP({ on: 4, off: 5, now: [], wait: '@and' }));
    s += LG.type('q18', F[0] + 38, F[1] + 21, LG.kql(Q), Q.length, { on: 4, now: ['4@order', '4@payment'], wait: 0 });
    s += LG.hits(X + 24, Y + 150, 2, { on: 5, now: [], wait: 0 }) + LG.heads(X + 16, Y + 200, W - 32, xs, ['@timestamp', 'event', 'order', 'amount', 'version'], { on: 5, now: [], wait: 0 }) + part(up(X + 160, Y + 200), KP({ on: 5, now: [], wait: 0 }));
    [['26.376', '1.4', '@first', '@four'], ['30.543', '1.5', '@second', '@five']].forEach(function (r, i) { var y = Y + 222 + i * 58; s += LG.row(X + 16, y, W - 32, xs, ['Dec 28, 2026 @ 00:36:' + r[0], ['payment taken', '#1D5BBF'], ['4711', '#1D5BBF'], '48'], { on: 5, now: ['5@two', '5' + r[2]], wait: L(5, '@gets', 0) + i * 260 }) + ver(xs[4] + 27, y + 22, r[1], { on: 5, now: ['6' + r[3]], wait: L(5, '@gets', 0) + i * 260 }); });
    s += k.pill(400, Y + 386, 'Paid two times', 'bad', { on: 5, now: ['5@paid'], wait: '@paid' }) + part(k.label(800, Y + 386, '4 seconds between them'), KP({ on: 5, now: ['5@seconds'], wait: '@seconds' }));
    s += k.duo(X + 60, Y + 428, 460, 'Version 1.4', 'The old container took one', { on: 6, now: ['6@four'], wait: '@one' }, LG.VER['1.4']) + k.duo(X + 560, Y + 428, 460, 'Version 1.5', 'The new one took the other', { on: 6, now: ['6@five'], wait: '@other' }, LG.VER['1.5']);
    return { s: s, dy: 0, go: each(6, function (n, mv) { LG.typeGo('q18', mv && n === 4, Q.length, L(4, '@order', 0) - 300, 46); }) };
  };

  // step 19: the five lines of order 4711, the gap, and the key
  S[19] = function () {
    var s = '', X = 96, Y = 100, W = 690, F = LG.field(X, Y, W, { time: 0 }), xs = [X + 24, X + 220, X + 440, X + 572], ry = function (i) { return Y + 206 + i * 45; }, R = [['26.375', 'order received', '1.4'], ['26.376', 'payment taken', '1.4'], ['30.541', 'order open', '1.5'], ['30.543', 'payment taken', '1.5'], ['50.549', 'order saved', '1.5']];
    s += '<g id="g19">' + LG.kibana(X, Y, W, 482, { on: 0, now: [] }, { time: 0 }) + part(LG.mo(F[0] + 38, F[1] + 28, LG.kql('order: "4711" and event: ...')), KP({ on: 0, off: '1@away', now: ['1@second'] })) + part('<rect class="hl" x="' + (F[0] + 32) + '" y="' + (F[1] + 4) + '" width="170" height="34" rx="6"/>' + LG.mo(F[0] + 38, F[1] + 28, LG.kql('order: "4711"')), KP({ on: 1, now: ['1@away'], wait: '@away' }));
    s += LG.hits(X + 24, Y + 140, 5, { on: 1, now: [], wait: '@sees' }) + LG.heads(X + 16, Y + 190, W - 32, xs, ['@timestamp', 'event', 'order', 'version'], { on: 1, now: [], wait: '@sees' }) + part(up(X + 160, Y + 190), KP({ on: 1, now: [], wait: '@sees' }));
    s += LG.hole(X + 16, ry(2) + 3, W - 32, 38, ['order saved, version 1.4: no line'], { on: 2, now: ['2@missing'], wait: L(2, '@missing', 0) + 300 }) + part(k.xmark(X + W - 40, ry(2) + 22), KP({ on: 2, now: [], wait: L(2, '@missing', 0) + 300 }));
    var row = function (i, now) { var o = { on: 1, now: now, wait: L(1, '@sees', 0) + 100 + i * 150 }, r = R[i]; return LG.row(X + 16, ry(i), W - 32, xs, ['00:36:' + r[0], r[1], '4711'], o, i === 3) + ver(xs[3] + 27, ry(i) + 23, r[2], Object.assign({}, o, { now: [] })); };
    s += row(0, []) + row(1, ['2@payment']) + '<g id="r19">' + row(2, ['3@open']) + row(3, ['3@paid']) + row(4, []) + '</g></g>';
    // the payment service
    var PX = 810, PW = 374, req = function (y, v, key, ans, kind, o) { var c = kind === 'bad' ? ['#FBEEEA', '#C4573F', RED] : ['#E3F2E9', '#3F8F5F', OK]; return part(LG.hl(PX + 14, y, PW - 28, 50, 13) + '<g class="own"><rect x="' + (PX + 14) + '" y="' + y + '" width="' + (PW - 28) + '" height="50" rx="10" fill="#fff" stroke="#C3CDDD" stroke-width="1.600"/><rect x="' + (PX + PW - 122) + '" y="' + (y + 7) + '" width="100" height="36" rx="18" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/></g>' + LG.ver(PX + 50, y + 25, v) + LG.tx(PX + 88, y + 33, key, 22, INK, 600) + LG.tx(PX + PW - 72, y + 32.5, ans, 21, c[2], 650, 'middle'), KP(o)); };
    s += LG.panel('cost', 'Payment service', PX, 100, PW, 482, { on: 3, now: ['4@service'], wait: '@paid' }, { fill: '#F6F8FC' });
    s += part(LG.tx(PX + 20, 192, 'No key: it cannot know', 23, RED, 650), KP({ on: 3, now: [], wait: '@paid' })) + req(208, '1.4', 'order 4711', 'yes', 'ok', { on: 3, now: ['5@not'], wait: '@paid' }) + req(268, '1.5', 'order 4711', 'yes', 'bad', { on: 3, now: ['5@not'], wait: '@paid+400' });
    s += part('<path class="rule" d="M' + (PX + 20) + ',344 H' + (PX + PW - 20) + '"/>' + LG.tx(PX + 20, 388, 'Both have the same key', 23, OK, 650), KP({ on: 4, now: [], wait: '@both' })) + req(404, '1.4', 'key 4711', 'yes', 'ok', { on: 4, now: ['4@same'], wait: '@both' }) + req(464, '1.5', 'key 4711', 'known', 'ok', { on: 4, now: ['4@same'], wait: '@same' });
    s += k.pill(997, 616, 'The fault: no key was sent', 'bad', { on: 5, now: ['5@fault'], wait: '@fault' }) + k.pill(441, 616, 'The log shows the place of the fault', 'ok', { on: 6, now: ['6@finds'], wait: '@without' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { k.lift('g19', mv, n, 3, [199, 0]); if (n === 2 && mv) { var u = L(2, '@missing', 0) - 100; k.fly('r19', mv, [[0, [0, 0], 1], [u, [0, 0], 1, 'cubic-bezier(.45,0,.2,1)'], [u + 420, [0, 45], 1]]); } else k.fly('r19', false, [[0, [0, n > 1 ? 45 : 0], 1]]); }) };
  };

  // step 20: one query, four lines, and what is left after each one
  S[20] = function () {
    var s = '', X = 96, W = 640, PX = 768, PW = 416, qy = function (i) { return 196 + i * 60; }, K = function (q) { return '<tspan fill="#A6336B" font-weight="700">' + q + '</tspan>'; }, F = function (q) { return '<tspan fill="#1D5BBF">' + q + '</tspan>'; };
    [['Carl', 'Wrote to the shop', '@carl', 0], ['A customer', 'Did not see it?', '@who', 1], ['A customer', 'Did not see it?', '@did', 1]].forEach(function (q, i) { s += k.duoI('person', 96 + i * 370, 280, 348, q[0], q[1], { on: i ? 1 : 0, off: 2, now: ['1' + q[2]], wait: i ? q[2] : 0 }, i ? { s: 'font-weight:600;fill:#8E3A26' } : { c: 'k' }); });
    s += '<g id="g20">' + LG.kibana(X, 100, W, 404, { on: 2, now: ['2@kibana'], wait: 0 }, { free: 1 }) + part(LG.tx(X + W - 20, 131, 'ES|QL', 23, '#fff', 650, 'end'), KP({ on: 2, now: [], wait: '@es' }));
    [[K('FROM') + ' tickets-logs-*', '@take', '@line'], ['| ' + K('WHERE') + ' event == ' + F('"payment taken"'), '@keep', '@line+150'], ['| ' + K('STATS') + ' payments = ' + F('COUNT') + '(*) ' + K('BY') + ' order', '@count', '@line+300'], ['| ' + K('WHERE') + ' payments &gt; ' + F('1'), '@keep#2', '@line+450']].forEach(function (q, i) { s += part('<rect class="hl" x="' + (X + 14) + '" y="' + (qy(i) - 26) + '" width="' + (W - 28) + '" height="50" rx="9"/><g class="own"><text x="' + (X + 30) + '" y="' + (qy(i) + 7) + '" style="font-size:20px;fill:#8794AE;font-weight:600">' + (i + 1) + '</text></g>' + LG.mo(X + 60, qy(i) + 7, q[0], 22), KP({ on: 2, now: ['3' + q[1]], wait: q[2] })); });
    s += '</g>' + part(LG.tx(X + 30, 462, '3 groups', 24, INK, 700), KP({ on: 4, now: ['4@answer'], wait: '@answer' }));
    // the data
    s += part(LG.hl(PX, 100, PW, 540, 18) + '<rect class="sheet" x="' + PX + '" y="100" width="' + PW + '" height="540" rx="14"/>', KP({ on: 3, now: [], wait: 0 }));
    var W3 = ['@take', '@keep', '@count', '@keep#2'], head = ['All lines', 'Only the payments', 'Payments for each order', 'More than one'], T = W3.map(function (w) { return L(3, w, 0); });
    head.forEach(function (h, i) { s += part(LG.tx(PX + 24, 144, h, 25, INK, 650), KP({ on: 3, off: ['3@keep', '3@count', '3@orders'][i], now: [], wait: i === 3 ? '@orders+260' : W3[i] + (i ? '+260' : '') })); });
    [['order received', 4710], ['payment taken', 4710], ['order saved', 4710], ['payment taken', 4711], ['payment taken', 4712], ['payment taken', 4713], ['order open', 4711], ['payment taken', 4711], ['payment taken', 4712], ['payment taken', 4713], ['order saved', 4711], ['payment taken', 4714]].forEach(function (q, i) { var y = 166 + i * 38, p = q[0] === 'payment taken'; s += part('<g class="own"><rect x="' + (PX + 20) + '" y="' + y + '" width="' + (PW - 40) + '" height="32" rx="8" fill="' + (p ? '#E4EDFD' : '#F2F4F8') + '"/></g>' + LG.mo(PX + 34, y + 23, q[0], 20, p ? INK : MUT) + LG.mo(PX + PW - 34, y + 23, q[1], 20, p ? INK : MUT, 'end'), KP({ on: 3, off: p ? '3@count' : '3@keep', now: [], wait: T[0] + i * 30 })); });
    [['4710', 1], ['4711', 2], ['4712', 2], ['4713', 2], ['4714', 1]].forEach(function (q, i) { var y = 172 + i * 88, two = q[1] > 1, bx = function (bad, o) { return part(LG.hl(PX + 20, y, PW - 40, 74, 14) + '<g class="own"><rect x="' + (PX + 20) + '" y="' + y + '" width="' + (PW - 40) + '" height="74" rx="11" fill="' + (bad ? '#FBEEEA' : '#F6F8FC') + '" stroke="' + (bad ? '#C4573F' : '#C3CDDD') + '" stroke-width="1.800"/></g>' + LG.mo(PX + 40, y + 46, q[0], 26, bad ? RED : INK) + '<text x="' + (PX + PW - 44) + '" y="' + (y + 49) + '" text-anchor="end" style="font-size:34px;font-weight:700;fill:' + (bad ? RED : INK) + '">' + q[1] + '</text>', KP(o)); };
      s += bx(0, { on: 3, off: '3@orders', now: [], wait: T[2] + 260 + i * 60 }); if (two) s += bx(1, { on: 3, now: ['4' + (i === 1 ? '@carl' : '@two')], wait: '@orders+240' });
      if (i === 1) s += part(LG.tx(PX + 130, y + 46, 'Carl', 23, INK, 650), KP({ on: 4, now: [], wait: '@carl' })); if (i === 2 || i === 3) s += part(LG.tx(PX + 130, y + 46, 'One more', 23, INK, 650), KP({ on: 4, now: [], wait: L(4, '@two', 0) + (i - 2) * 200 })); });
    s += k.duo(96, 530, 308, 'Order 4712', 'Gets €31.50 back', { on: 5, now: ['5@money'], wait: '@get' }, '#3F8F5F') + k.duo(428, 530, 308, 'Order 4713', 'Gets €96.00 back', { on: 5, now: ['5@money'], wait: '@money' }, '#3F8F5F');
    return { s: s, dy: 0, go: each(5, function (n, mv) { k.lift('g20', mv, n, 3, [224, 50]); }) };
  };

  // step 21: write, collect, search
  S[21] = function () {
    var s = '', Y = 104, H = 416, X = [96, 456, 800], W = [340, 324, 384];
    [['Write', '@shop'], ['Collect', '@collects'], ['Search', '@elasticsearch']].forEach(function (q, i) { s += part(LG.hl(X[i], Y, W[i], H, 22) + '<g class="own"><rect x="' + X[i] + '" y="' + Y + '" width="' + W[i] + '" height="' + H + '" rx="18" fill="#fff" stroke="#B9C9E4" stroke-width="2"/></g>' + LG.tx(X[i] + 22, Y + 44, (i + 1) + '  ' + q[0], 28, '#2457B0', 700), KP({ on: 0, now: [] })); });
    s += LG.hole(112, 180, 308, 110, ['Gone'], { on: 5, off: '5@container#2', now: [], wait: '@container' }) + '<g id="a21">' + LG.app(112, 180, 308, 110, '1.4', { on: 0, now: ['2@shop'] }) + '</g>' + LG.app(112, 180, 308, 110, '1.5', { on: 5, now: ['5@container#2'], wait: '@container#2' });
    s += t.ar('M266,298 V352', [266, 365], { on: 0, now: [] }, NAVY, { a: 90 }) + k.duoI('whale', 112, 372, 308, 'Docker', 'Takes each line', { on: 0, now: ['2@docker'] }) + t.ar('M428,419 H448', [470, 419], { on: 0, now: [] }, NAVY);
    s += k.duoI('fluent-bit', 480, 180, 276, 'Fluent Bit', 'Three parts', { on: 0, now: ['3@fluent'] }); [['Input', '@collects'], ['Filter', '@makes'], ['Output', '@sends']].forEach(function (q, i) { s += sheet(480, 292 + i * 66, 276, 54, { on: 0, now: ['3' + q[1]] }, LG.tx(504, 327 + i * 66, q[0], 23, INK, 650) + LG.tx(736, 326 + i * 66, ['takes', 'makes fields', 'sends'][i], 21, MUT, 560, 'end')); });
    s += t.ar('M764,227 H800', [816, 227], { on: 0, now: [] }, NAVY) + k.duoI('elasticsearch', 822, 180, 340, 'Elasticsearch', 'One index for a day', { on: 0, now: ['4@elasticsearch'] }) + sheet(822, 290, 340, 50, { on: 0, now: ['4@index', '5@stays'] }, LG.mo(992, 322, 'tickets-logs-2026.12.28', 20, INK, 'middle')) + t.ar('M992,414 V356', [992, 346], { on: 0, now: [] }, NAVY, { a: -90 }) + k.duoI('kibana', 822, 416, 340, 'Kibana', 'Asks, and shows it', { on: 0, now: ['4@kibana'] });
    s += LG.way('w21', 96, 546, 1088, ['Shop', 'Docker', 'Fluent Bit', 'Elasticsearch', 'Kibana'], { on: 0, now: ['1@way'] });
    return { s: s, dy: 0, go: each(5, function (n, mv) { if (n < 5) LG.here('a21'); else if (mv) LG.gone('a21', mv, L(5, '@container', 0)); else LG.gone('a21');
      var from = [0, 0, 0, 1, 2, 4][n], K = n === 2 ? [[L(2, '@docker', 0) - 200, 1]] : n === 3 ? [[L(3, '@fluent', 0), 2]] : n === 4 ? [[L(4, '@elasticsearch', 0), 3], [L(4, '@kibana', 0) - 200, 4]] : []; if (!mv) from = [0, 0, 1, 2, 4, 3][n]; if (n === 5) from = 3; LG.wayTo('w21', mv && K.length, from, mv ? K : []); }) };
  };

  S[22] = function () {
    var s = '', RX = 540, RW = 644, rack = function (x, y, w, h, name, o) { return part(LG.hl(x, y, w, h, 20) + '<g transform="translate(' + x + ' ' + y + ')">' + k.rack(w, h, '', name) + '</g>', KP(o)); };
    s += part(k.known('elasticsearch', 640, 270, 120) + text(640, 380, 'One store for all logs: always?', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 2, now: [] })) + k.pill(640, 432, 'No', 'bad', { on: 1, off: 2, now: ['1@no'], wait: '@no' });
    s += rack(96, 104, 370, 170, 'One server', { on: 2, now: ['2@server'], wait: 0 }) + '<g id="a22">' + LG.app(120, 166, 322, 72, '1.4', { on: 2, now: [], wait: 0 }, { name: 'Few new versions', fs: 22 }) + '</g>' + LG.hole(120, 166, 322, 72, ['The container goes'], { on: 3, now: [], wait: L(3, '@container', 0) + 500 }, { c: 'grey' });
    s += t.ar('M474,151 H518', [530, 151], { on: 2, now: [], wait: '@let' }, NAVY) + k.duoI('linux', RX, 104, RW, 'Journal of the server', 'Logging driver of Docker: journald', { on: 2, now: ['2@journal'], wait: '@journal' }) + k.pill(RX + 130, 242, 'The lines stay', 'ok', { on: 3, now: ['3@stay'], wait: '@stay' }) + k.pill(RX + 430, 242, 'No new program', 'ok', { on: 3, now: ['3@no'], wait: '@no' });
    s += part('<path class="rule" d="M96,300 H1184"/>', KP({ on: 4, now: [], wait: 0 }));
    s += rack(96, 326, 178, 130, '', { on: 4, now: ['4@many'], wait: 0 }) + rack(288, 326, 178, 130, '', { on: 4, now: ['4@many'], wait: 200 });
    [0, 1, 2, 3].forEach(function (i) { var x = 118 + (i % 2) * 68 + (i > 1 ? 192 : 0); s += part(k.crate(x, 386, 62, 42, '', { c: LG.VER[i % 2 ? '1.5' : '1.4'] }), KP({ on: 4, now: [], wait: L(4, '@versions', 0) + i * 120 })); });
    s += t.ar('M474,391 H518', [530, 391], { on: 4, now: [], wait: '@one' }, NAVY) + k.duoI('elasticsearch', RX, 326, RW, 'One store for all logs', 'Many servers, or many versions in a day', { on: 4, now: ['4@store'], wait: '@one' });
    s += [['Elasticsearch: 1 GB', '#1B6F86', '@elasticsearch'], ['Kibana: 1 GB', '#1D6E77', '@kibana']].map(function (q, i) { return part(LG.hl(RX + i * 326, 440, 318, 58, 14) + '<g class="own"><rect x="' + (RX + i * 326) + '" y="440" width="318" height="58" rx="11" fill="' + k.twoTone(q[1]) + '"/></g>' + LG.tx(RX + i * 326 + 159, 477, q[0], 23, '#fff', 650, 'middle'), KP({ on: 5, now: ['5' + q[2]], wait: q[2] })); }).join('') + k.duo(96, 482, 370, 'The price', 'About 2 GB of memory', { on: 5, now: ['5@price'], wait: '@price' }, '#C07F6E', {}, { on: 5, wait: '@two' });
    s += k.duoI('log', RX, 532, RW, 'Loki, a smaller store', 'Sorts by labels, no list of all words', { on: 6, now: ['6@loki', '6@labels', '6@no'], wait: '@loki' }, {}, { on: 6, wait: '@sorts' });
    return { s: '<g id="g22">' + s + '</g>', dy: 8, go: each(6, function (n, mv) { k.lift('g22', mv, n, 4, n < 2 ? [0, 0] : [0, 150]); if (n < 3) LG.here('a22'); else if (n === 3 && mv) LG.gone('a22', mv, L(3, '@container', 0), [0, -20]); else LG.gone('a22'); }) };
  };

  S[23] = function () {
    var s = k.dos([
      ['Give each value a name', 'A program cannot guess it', 2, '@give', '@program'],
      ['Write the order number', 'One search finds the full story', 3, '@write', '@search'],
      ['Send each line at once', 'The container can go away', 4, '@send', '@container']], [
      ['Write a password or a card number', 'Each copy keeps it', 5, '@write', '@copy'],
      ['Trust a zero', 'The word can be a different one', 6, '@trust', '@word'],
      ['Open the store with no password', 'All can read and delete it', 7, '@open', '@read']]);
    return { s: s + k.duo(652, 120, 532, 'For each log', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }, C.BLUE[1]), dy: 0 };
  };

  // step 24: the same evening with the store, the money, and the turn of the viewer
  S[24] = function () {
    var s = '', DX = 560, W = 624, row = function (y, v, kind, o) { return part(LG.hl(112, y, 380, 50, 12) + '<g class="own"><rect x="112" y="' + y + '" width="380" height="50" rx="10" fill="' + (kind ? '#E3F2E9' : '#F6F8FC') + '" stroke="' + (kind ? '#3F8F5F' : '#C3CDDD') + '" stroke-width="1.800"/></g>' + LG.tx(128, y + 33, 'Train Tickets', 22, INK, 560) + LG.tx(476, y + 33, v, 23, kind ? OK : INK, 700, 'end'), KP(o)); };
    s += '<g id="g24">' + t.who('cu2', 150, 174, .92, { on: 0, now: ['4@carl'] }, {}, 0) + part(LG.tx(222, 160, 'Carl', 26, INK, 650) + LG.tx(222, 194, 'His bank account', 22, MUT), KP({ on: 0, now: [] }));
    s += sheet(96, 238, 412, 222, { on: 0, now: [] }) + row(254, '−€48.00', 0, { on: 0, now: [] }) + row(318, '−€48.00', 0, { on: 0, now: [] }) + row(382, '+€48.00', 1, { on: 4, now: ['4@gets'], wait: '@back' }) + part(k.tick(494, 382), KP({ on: 4, now: [], wait: '@back' }));
    s += LG.hole(DX, 104, 296, 80, ['Version 1.4: deleted'], { on: 2, now: [], wait: L(2, '@goes', 0) + 500 }, { c: 'grey' }) + '<g id="a24">' + LG.app(DX, 104, 296, 80, '1.4', { on: 0, now: [] }, { name: 'Tickets 1.4' }) + '</g>' + LG.app(DX + 328, 104, 296, 80, '1.5', { on: 2, now: ['2@new'], wait: '@comes' }, { name: 'Tickets 1.5' });
    s += k.diary(DX, 202, W, 196, { on: 1, now: ['1@store'], wait: '@one' }, { on: 1, now: ['2@lines'], wait: '@one' }, { on: 3, wait: '@two' }, { on: 2, now: [], wait: '@comes' });
    s += k.pill(DX + 150, 432, 'All lines are there', 'ok', { on: 2, now: ['2@already'], wait: '@already' }) + k.pill(DX + 470, 432, 'Key added', 'ok', { on: 3, now: ['3@adds'], wait: '@adds' }) + '</g>';
    s += part(LG.hl(96, 490, 1088, 140, 18) + '<g class="own"><rect x="96" y="490" width="1088" height="140" rx="14" fill="' + k.twoTone('#2E5FB4') + '"/></g>' + LG.tx(640, 548, 'The log goes away with its container,', 28, '#fff', 650, 'middle'), KP({ on: 5, off: 6, now: [], wait: 0 })) + part(LG.tx(640, 592, 'so send each line to one store at once', 28, '#fff', 650, 'middle'), KP({ on: 5, off: 6, now: [], wait: '@send' }));
    s += part('<rect x="96" y="490" width="1088" height="140" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 534, 'Your turn', B), KP({ on: 6, wait: 0 })) + k.num(286, 526, 1, { on: 6, wait: '@turn' }) + t.txt(314, 534, 'Find the time of your last new version', { on: 6, now: [], wait: '@turn' }) + k.num(286, 566, 2, { on: 6, wait: '@ask' }) + t.txt(314, 574, 'Ask for one line from before it', { on: 6, now: ['6@line'], wait: '@ask' }) + part(LG.tx(314, 612, 'No line? Then you know what is missing', 24, '#8E4636', 650), KP({ on: 7, now: ['7@missing'], wait: '@cannot' }));
    return { s: s, dy: 0, go: each(7, function (n, mv) { k.lift('g24', mv, n, 5, [0, 74]); if (n < 2) LG.here('a24'); else if (n === 2 && mv) LG.gone('a24', mv, L(2, '@goes', 0), [0, -20]); else LG.gone('a24'); }) };
  };
})();
