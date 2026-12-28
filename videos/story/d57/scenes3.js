/* Steps 7 to 10: a trace, a span, the trace ID, and the header that carries it. The big picture: four services and the store in one row, one request on its way, and below it the bars that grow at the same moment. */
(function () {
  var k = KIT, S = k.S, LG = k.logs, TR = k.tr, SV = TR.SV, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, each = k.each, NAVY = k.NAVY, INK = '#1F2A44', MUT = '#52627F', OK = '#1F5B3E', BAD = '#8E3A26', E = 'cubic-bezier(.45,0,.2,1)', esc = TR.esc;
  // the four things of a good order: name, start, length (ms), box, word
  var PC = [['Ask for the price', .6, 1.9, 1, '@price'], ['Ask for the seat', 2.7, 1.7, 2, '@seat'], ['Take the payment', 4.7, 31.5, 3, '@payment'], ['Write to the store', 36.3, .27, 4, '@write']], X0 = 350, BW = 800, X = function (v) { return X0 + v * BW / 36.8; };

  S[7] = function () {
    var s = '', RY = 226, Y = 316, u = PC.map(function (q) { return L(2, q[4], 0) - 60; }), AX = 512, tick = function (v) { return '<path d="M' + X(v) + ',292 V' + (AX - 12) + '" stroke="#DCE3EE" stroke-width="1.500"/>'; };
    s += TR.row(108, 80, function (i) { return { on: 0, now: i ? ['2' + PC[i - 1][4]] : ['1@order'] }; }) + TR.rail(RY, 190, { on: 0, now: [] });
    s += part(LG.hl(96, 264, 1088, 268, 18) + '<rect class="sheet" x="96" y="264" width="1088" height="268" rx="13"/>', KP({ on: 2, now: ['4@trace'], wait: 0 }));
    s += part('<g class="own">' + [0, 9.2, 18.4, 27.6, 36.8].map(tick).join('') + '<path d="M' + X0 + ',' + (AX - 12) + ' H' + X(36.8) + '" stroke="#5B7FB8" stroke-width="3" stroke-linecap="round"/></g>' + [['0', 0], ['18.4 ms', 18.4], ['36.8 ms', 36.8]].map(function (q) { return LG.tx(X(q[1]), AX + 6, q[0], 20, MUT, 600, q[1] > 30 ? 'end' : q[1] ? 'middle' : 'start'); }).join('') + LG.tx(118, AX + 6, 'Line of time', 21, MUT, 600), KP({ on: 3, now: ['3@line'], wait: '@line' }));
    s += part(LG.tx(118, 304, 'Order 4901', 23, INK, 650), KP({ on: 2, now: [], wait: 0 })) + TR.bar('b7', X0, 284, BW, 28, SV.ticket[0], { on: 2, now: ['4@one'], wait: 0 }, { 'in': '36.8 ms', z: 21 });
    PC.forEach(function (q, i) { var y = Y + 6 + i * 42, w = Math.max(8, q[2] * BW / 36.8), x = Math.min(X(q[1]), X(36.8) - w); s += part('<g class="own"><circle cx="124" cy="' + (y + 14) + '" r="7" fill="' + ['#2A8C9A', '#7A5AB8', '#A8801C', '#CC3B2E'][i] + '"/></g>' + LG.tx(140, y + 22, q[0], 23, INK, 600), KP({ on: 2, now: [], wait: q[4] })) + TR.bar('b7' + i, x, y, w, 28, SV.ticket[0], { on: 2, now: ['3@each'], wait: q[4] }, w > 200 ? { 'in': '31.5 ms', z: 21 } : i === 3 ? {} : { out: q[2] + ' ms', z: 21 }); if (i === 3) s += part(LG.tx(x - 10, y + 21, '0.3 ms', 21, MUT, 600, 'end'), KP({ on: 2, now: [], wait: q[4] })); });
    s += t.tag('Trace', 800, 363, { on: 4, now: ['4@trace'], wait: '@trace' });
    s += k.duoI('log', 96, 549, 532, 'A log', 'What one service did', { on: 5, now: ['5@log'], wait: '@log' }) + k.duoI('trace', 652, 549, 532, 'A trace', 'What happened to one request', { on: 5, now: ['5@trace'], wait: '@trace' });
    s += TR.req('r7', '4901', { on: 1, wait: '@number' });
    return { s: '<g id="g7">' + s + '</g>', dy: 0, go: each(5, function (n, mv) {
      k.lift('g7', mv, n, 2, [0, 150]); var K = []; u.forEach(function (a, i) { if (i) K.push([a - 330, 0, 300]); K.push([a, PC[i][3], i > 2 ? 420 : 340]); }); TR.ride('r7', RY, mv && n === 2, n < 2 || (n === 2 && mv) ? 0 : n === 2 ? 4 : 0, n === 2 && mv ? K : []);
      TR.grow('b7', BW, mv && n === 2, 100, u[3] + 700); PC.forEach(function (q, i) { TR.grow('b7' + i, Math.max(8, q[2] * BW / 36.8), mv && n === 2, u[i] + 200, i === 2 ? Math.max(500, u[3] - u[2] - 300) : 300); }); }) };
  };

  // step 8: one piece of the trace comes out, with its five facts, and the tree of all spans
  S[8] = function () {
    var s = '', x0 = 330, y = 110, F = [['name', 'POST /payment/' + esc('<order>'), '@name'], ['service', 'payment', '@name'], ['start', '+5.4 ms', '@start'], ['length', '30.1 ms', '@long'], ['parent', 'ticket: POST', '']];
    s += TR.sheet(96, y, 1088, 84, { on: 0, now: [] }, LG.tx(118, y + 50, 'Order 4901', 23, INK, 650));
    [[0, 36.8, 'ticket', 0], [1.6, .45, 'price', 1], [3.5, .47, 'seat', 1], [5.4, 30.1, 'payment', 1], [36.3, .27, 'ticket', 1]].forEach(function (q, i) { var w = Math.max(12, q[1] * BW / 36.8); s += part((i === 3 ? '<rect class="hl" x="' + (X(q[0]) - 6) + '" y="' + (y + 42) + '" width="' + (w + 12) + '" height="38" rx="9"/>' : '') + '<g class="own"><rect x="' + Math.min(X(q[0]), X(36.8) - w) + '" y="' + (y + (q[3] ? 48 : 14)) + '" width="' + w + '" height="26" rx="5" fill="' + SV[q[2]][0] + '"/></g>' + (i === 3 ? LG.tx(X(q[0]) + 14, y + 68, 'payment', 21, '#fff', 650) : ''), KP({ on: 0, now: i === 3 ? ['1@payment'] : [] })); });
    s += part('<g class="own"><path d="M' + X(5.4) + ',188 L96,232 M' + X(35.5) + ',188 L600,232" stroke="#A8801C" stroke-width="2.400" stroke-dasharray="7 7"/></g>', KP({ on: 1, now: [], wait: '@work' }));
    s += TR.sheet(96, 232, 504, 292, { on: 1, now: ['1@span'], wait: '@work' }, k.known('payment', 132, 266, 42) + LG.tx(164, 274, 'One span', 26, INK, 700) + '<path class="rule" d="M96,298 H600"/>');
    F.forEach(function (q, i) { var yy = 330 + i * 42, o = i < 4 ? { on: 2, now: ['2' + q[2]], wait: L(2, q[2], 0) + (i === 1 ? 160 : 0) } : { on: 3, now: ['3@parent'], wait: '@parent' }; s += part('<rect class="hl" x="108" y="' + (yy - 20) + '" width="480" height="38" rx="8"/>' + LG.mo(122, yy + 7, q[0], 22, '#35609F') + LG.mo(240, yy + 7, q[1], 22), KP(o)); });
    // the tree
    var TX = 640, ry = function (i) { return 250 + i * 34.5; }, W3 = { 0: 1, 5: 1, 6: 1 };
    s += TR.sheet(TX, 232, 544, 292, { on: 3, now: ['4@tree'], wait: '@parent' });
    TR.ROWS.forEach(function (r, i) { var cy = ry(i) + 6, a = TX + 28 + r[2] * 34, up = r[2] === 2 ? 34.5 : i ? (r[2] === 1 && i > 1 && TR.ROWS[i - 1][2] === 2 ? 69 : 34.5) : 0, o = W3[i] && i ? { on: 3, now: i === 5 ? ['3@call'] : ['3@parent'], wait: L(3, i === 5 ? '@call' : '@parent', 0) } : i ? { on: 4, now: [], wait: L(4, '@tree', 0) + i * 70 } : { on: 4, now: ['4@first'], wait: '@tree' };
      if (r[2]) s += part('<g class="own"><path d="M' + (a - 34) + ',' + (cy - up + 8) + ' V' + cy + ' H' + (a - 9) + '" fill="none" stroke="' + (i === 6 ? '#2F6FD8' : '#9DB2D3') + '" stroke-width="' + (i === 6 ? 3.4 : 2.2) + '"/></g>', KP(Object.assign({}, o, { off: '5@without', now: [], on: i === 5 ? 4 : o.on, wait: i === 5 ? '@tree' : o.wait })));
      s += part('<rect class="hl" x="' + (a - 13) + '" y="' + (cy - 16) + '" width="' + (TX + 532 - a) + '" height="32" rx="8"/><g class="own"><circle cx="' + a + '" cy="' + cy + '" r="7" fill="' + SV[r[0]][0] + '"/></g>' + LG.tx(a + 16, cy + 7, r[0], 21, INK, 650) + LG.mo(a + 26 + k.tw2(r[0], 21, 650), cy + 7, esc(r[1]), 20, MUT), KP(o)); });
    s += part(LG.tx(TX + 514, 263, 'no parent', 21, OK, 650, 'end'), KP({ on: 4, off: '5@without', now: [], wait: '@no' }));
    s += t.tag('The step that called it', 640, 580, { on: 3, off: 4, now: ['3@step'], wait: '@step' }) + t.tag('First span = the full order', 912, 580, { on: 4, off: 5, now: ['4@full'], wait: '@full' }) + k.pill(912, 580, 'Eight loose times: who waited for whom?', 'bad', { on: 5, now: ['5@whom'], wait: '@eight' });
    return { s: s, dy: 0 };
  };

  // step 9: a heap of spans from three orders, one number for each order, and one search
  S[9] = function () {
    var s = '', IDS = ['95bc...', '5f62...', '92e6...'], M = '021201021102120102101202'.split('').map(Number), n = 0, W = 116, H = 64, cx = function (i) { return 96 + (i % 6) * 126; }, cy = function (i) { return 206 + Math.floor(i / 6) * 84; }, ID8 = [], i;
    // the full number
    s += TR.sheet(96, 104, 1088, 84, { on: 2, now: ['2@number'], wait: '@number' }, LG.tx(118, 154, 'Trace ID', 25, INK, 650)) + ['5f62b22d', '7a26c533', 'e760eb64', 'ed61601e'].map(function (q, j) { return part('<rect class="hl" x="' + (246 + j * 160) + '" y="122" width="148" height="48" rx="9"/><g class="own"><rect x="' + (250 + j * 160) + '" y="126" width="140" height="40" rx="8" fill="#E4EDFD"/></g>' + LG.mo(320 + j * 160, 154, q, 24, '#1D4FA3', 'middle'), KP({ on: 2, now: ['3@two'], wait: L(2, '@trace', 0) + j * 90 })); }).join('') + part(LG.tx(1164, 154, 'random, 32 signs', 23, MUT, 600, 'end'), KP({ on: 3, now: [], wait: '@random' }));
    for (i = 0; i < 24; i++) (function (i) { var m = M[i], me = m === 1; if (me) ID8.push(i); var x = cx(i), y = cy(i), body = function (c, d) { return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" rx="10" fill="' + c + '" stroke="' + d + '" stroke-width="1.800"/></g>'; };
      s += '<g' + (me ? ' id="h9' + (ID8.length - 1) + '"' : '') + '>' + part(body('#EEF1F6', '#A9B6CC') + LG.tx(x + W / 2, y + 40, 'span', 21, MUT, 600, 'middle'), KP({ on: 1, off: 2, now: [], wait: 60 + i * 30 })) + part(body('#EEF1F6', '#A9B6CC') + LG.mo(x + W / 2, y + 39, IDS[m], 20, MUT, 'middle'), KP({ on: 2, off: me ? '4@same' : 99, now: [], wait: '@each' })) + (me ? part(LG.hl(x, y, W, H, 14) + body('#2F6FD8', '#1D4FA3') + LG.mo(x + W / 2, y + 39, IDS[1], 20, '#fff', 'middle'), KP({ on: 4, now: ['4@same'], wait: '@same' })) : '') + '</g>'; })(i);
    s += TR.ask(1000, 330, { on: 1, off: 2, wait: '@which' }) + part(LG.tx(1000, 384, 'Which order?', 25, BAD, 650, 'middle'), KP({ on: 1, off: 2, now: [], wait: '@which' }));
    // the search
    s += TR.sheet(876, 206, 308, 60, { on: 5, now: ['5@search'], wait: '@search' }, k.known('find', 910, 236, 40) + LG.mo(942, 244, '5f62b22d...', 21));
    TR.ROWS.forEach(function (r, j) { var y = 282 + j * 43; s += part('<rect class="sheet pile" x="876" y="' + y + '" width="308" height="38" rx="9"/><g class="own"><circle cx="898" cy="' + (y + 19) + '" r="7" fill="' + SV[r[0]][0] + '"/></g>' + LG.tx(914, y + 27, r[0], 22, INK, 650) + LG.mo(1172, y + 26, r[1].split(' ')[0], 20, MUT, 'end'), KP({ on: 5, now: [], wait: L(5, '@gives', 0) + 420 + j * 60 })); });
    s += k.pill(462, 580, '8 spans, 1 order', 'ok', { on: 5, now: ['5@eight'], wait: '@eight' });
    s += '';
    return { s: s, dy: 0, go: each(5, function (n, mv) { ID8.forEach(function (i, j) { var a = L(5, '@gives', 0) + j * 60, d = [876 + 96 - cx(i), 274 + j * 43 - cy(i)]; if (n === 5 && mv) k.fly('h9' + j, mv, [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 420, d, 1], [a + 560, d, 0]]); else k.fly('h9' + j, false, [[0, n < 5 ? [0, 0] : d, n < 5 ? 1 : 0]]); }); }) };
  };

  // step 10: a request with its lines; one line has the number
  S[10] = function () {
    var s = '', LX = 640, LW = 520, card = function (x, y, h, o, more) { return part(LG.hl(x, y, LW, h, 16) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + LW + '" height="' + h + '" rx="12" fill="#fff" stroke="#2F6FD8" stroke-width="2.400" filter="url(#lift)"/></g>' + (more || ''), KP(o)); }, x = LX - LW / 2;
    s += TR.svc(96, 112, 220, 112, 'ticket', { on: 0, now: ['1@ticket', '3@ticket'] }) + TR.svc(964, 112, 220, 112, 'price', { on: 0, now: ['1@price', '5@price'] }) + part('<g class="own"><path d="M324,168 H956" stroke="#C6D3E8" stroke-width="7" stroke-linecap="round"/></g>', KP({ on: 0, now: [] }));
    s += '<g id="l10">' + card(x, 104, 128, { on: 2, now: ['2@request'], wait: '@web' }, k.known('document', x + 34, 134, 36) + LG.mo(x + 62, 141, 'GET /price/4902', 21)) + part('<rect class="hl" x="' + (x + 10) + '" y="158" width="' + (LW - 20) + '" height="30" rx="7"/>' + LG.mo(x + 20, 180, 'Host: price', 20, MUT), KP({ on: 2, now: ['2@header'], wait: '@lines' })) + part('<rect class="hl" x="' + (x + 10) + '" y="192" width="' + (LW - 20) + '" height="32" rx="7"/>' + LG.mo(x + 20, 215, 'traceparent: 00-5f62b22d...-01', 20, '#1D4FA3'), KP({ on: 3, now: ['3@traceparent'], wait: '@traceparent' })) + '</g>';
    s += part(LG.tx(640, 262, 'header: a line before the content', 22, MUT, 600, 'middle'), KP({ on: 2, off: 4, now: [], wait: '@header' }));
    var A = k.anatomy(146, 326, [['00', 'version', { on: 3, wait: L(3, '@name', 0), now: [] }, '#5E6E8C', { on: 4, wait: 0 }], ['5f62b22d7a26c533e760eb64ed61601e', 'trace ID', { on: 3, wait: L(3, '@name', 0) + 90, now: ['4@trace'] }, '#2F6FD8', { on: 4, wait: '@trace' }], ['25a56420088f11a2', 'the calling span', { on: 3, wait: L(3, '@name', 0) + 180, now: ['4@span'] }, '#7A5AB8', { on: 4, wait: '@span' }], ['01', 'keep it', { on: 3, wait: L(3, '@name', 0) + 270, now: [] }, '#5E6E8C', { on: 4, wait: L(4, '@call', 0) + 300 }]], { z: 24 });
    s += A.s;
    var rows = function (a, b, o) { return [['trace ID', '5f62b22d...', o[0]], [a, b, o[1]]]; };
    s += LG.doc(96, 450, 480, rows('span ID', '25a56420...', [{ now: ['5@same', '6@one'] }, {}]), { on: 5, now: [], wait: 0 }, { head: 'Span of the ticket service', c: SV.ticket[0] }) + LG.doc(704, 450, 480, rows('parent', '25a56420...', [{ now: ['5@same', '6@one'] }, {}]), { on: 5, now: [], wait: '@uses' }, { head: 'Span of the price service', c: SV.price[0] });
    s += t.ar('M584,526 H690', [702, 526], { on: 5, now: [], wait: '@uses' }, '#2F6FD8') + k.pill(640, 616, 'One trace, two programs', 'ok', { on: 6, now: ['6@trace'], wait: '@trace' });
    return { s: '<g id="g10">' + s + '</g>', dy: 0, go: each(6, function (n, mv) { k.lift('g10', mv, n, 3, [0, 130]); var a = L(5, '@reads', 0) - 500, z = [54, 0]; if (n < 5) k.fly('l10', false, [[0, [-54, 0], 1]]); else if (n === 5 && mv) k.fly('l10', mv, [[0, [-54, 0], 1], [Math.max(0, a), [-54, 0], 1, E], [Math.max(0, a) + 700, z, 1]]); else k.fly('l10', false, [[0, z, 1]]); }) };
  };
})();
