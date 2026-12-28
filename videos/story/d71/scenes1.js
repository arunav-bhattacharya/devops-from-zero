/* Steps 2 to 4: the shop with half of its stock list, the old alarm, and why one limit does not fit day and night. The numbers of the Monday are from extra.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, W = k.watch, D = k.NM, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, P = D.P, E = D.E, big = D.big, mid = D.mid, NAVY = k.NAVY;

  S[2] = function () {
    var s = '', X = 96, w = 420, PX = 594, i, RX = 900;
    s += part('<rect class="hl" x="' + (X - 7) + '" y="105" width="' + (w + 14) + '" height="174" rx="20"/><g transform="translate(' + X + ' 112)">' + k.rack(w, 160, '', 'Server') + '</g>' + k.known('nailbox', X + 66, 214, 64) + text(X + 112, 208, 'Nailbox', { s: 'font-size:27px;font-weight:700' }) + text(X + 112, 240, 'The online shop', { c: 'k' }), KP({ on: 0, now: ['1@nailbox', '2@server', '6@healthy'] }));
    // who
    s += D.face('Nina', 720, 380, 2.3, 'Nina, developer', { on: 0, off: '3@stock', now: ['1@nina'] }) + D.face('cu6', 1060, 380, 2.3, 'Adam, shop owner', { on: 1, off: '3@stock', now: ['1@calls'], wait: '@adam' });
    s += D.arrow('M944,300 H850', [836, 300], { on: 1, off: '3@stock', wait: '@calls' }, D.SB, 180) + D.time(820, 206, '12:00', { on: 1, off: '3@stock', wait: '@noon' });
    // the customers and their answers
    s += [0, 1, 2].map(function (i) { var x = X + 74 + i * 136; return P(k.known('person', x, 392, 62) + mid(x, 446, 'Customer', 'font-size:21px;font-weight:600'), { on: 2, wait: L(2, '@customers', 0) + i * 130, now: ['2@customers'] }) + D.arrow('M' + (x - 14) + ',352 V292', [x - 14, 280], { on: 2, wait: L(2, '@answers', 0) - 300 + i * 100 }, NAVY, -90) + D.arrow('M' + (x + 14) + ',280 V340', [x + 14, 352], { on: 2, wait: L(2, '@answers', 0) + 200 + i * 100 }, D.SB, 90); }).join('');
    // the list
    s += D.stock(PX, 112, 1, 'full', { on: 3, off: '4@half', now: ['3@list', '3@pieces'], wait: '@stock' }) + D.stock(PX, 112, 1, 'half', { on: 4, off: '7@full', now: ['4@half', '5@list'], wait: '@half' }) + D.stock(PX, 112, 1, 'ok', { on: 7, now: ['7@list'], wait: '@full' });
    s += D.arrow('M' + (PX - 10) + ',190 H538', [526, 190], { on: 3, wait: '@loads' }, D.SB, 180) + D.time(PX + 55, 462, '07:00', { on: 3, off: '7@full', wait: '@seven' });
    // the page of the shop
    var row = [['Hammer', 'Sold out'], ['Drill', 'Sold out'], ['Saw', 'Sold out']];
    s += t.phone(RX, 90, 270, { on: 5, now: ['5@shop'], wait: 0 }, { name: 'Nailbox', input: 0 }).replace('>9:41<', '><') + row.map(function (r, i) { return D.prow(RX + 20, 220, 230, i, r[0], r[1], { on: 5, off: '7@full', now: [], wait: L(5, '@sold', 0) + i * 150 }, 'bad') + D.prow(RX + 20, 220, 230, i, r[0], 'Buy', { on: 7, now: [], wait: L(7, '@full', 0) + 300 + i * 120 }, 'ok'); }).join('');
    s += D.words(RX + 20, 440, 230, 92, ['An answer', 'with no error'], { on: 5, wait: '@normal' }, 'grey', 23);
    // the log and the only sign
    s += t.term(X, 474, w, 166, 'Log of the server', { on: 5, now: ['6@healthy'], wait: '@server' }) + ['/hammer', '/drill', '/saw'].map(function (q, i) { return t.cmd(X + 10, 536 + i * 34, w - 20, 'GET ' + (q + '      ').slice(0, 10) + ' <tspan fill="#3FD36B">200</tspan>', { on: 5, now: [], wait: L(5, '@server', 0) + 250 + i * 200 }); }).join('');
    s += P(D.panel(PX - 24, 532, 298, 108, 'bad') + text(PX - 2, 572, '07:00 to 12:00', { s: 'font-weight:650;fill:#8E3A26' }) + text(PX - 2, 606, 'orders', { s: 'font-weight:650;fill:#8E3A26' }) + big(PX + 254, 608, '14', 52, '#8E3A26', 'end'), { on: 6, off: '7@orders', wait: '@only' });
    s += P(D.panel(PX - 24, 532, 298, 108, 'good') + text(PX - 2, 572, '12:00 to 13:00', { s: D.GRN }) + text(PX - 2, 606, 'orders', { s: D.GRN }) + big(PX + 254, 608, '26', 52, '#1F5B3E', 'end'), { on: 7, wait: '@orders' });
    return { s: s, dy: 0 };
  };

  // ---- one day with its 24 hours. The columns of the Monday: 07 to 11 are the hours of the fault
  var DX = 150, DW = 1008, SL = 42, BASE = 388, U = 40, Y = function (v) { return BASE - v * U; }, HX = function (h) { return DX + h * SL; }, N = D.MON.now;
  var frame = function (o) { return P(D.sheet(96, 98, 1088, 334) + [0, 2, 4, 6].map(function (v) { return '<path class="own" d="M' + DX + ',' + Y(v) + ' h' + DW + '" stroke="' + (v ? '#DCE4F0' : '#8794AE') + '" stroke-width="' + (v ? 1.6 : 3) + '"/>' + text(DX - 12, Y(v) + 8, v, { a: 'end', s: 'font-size:22px;font-weight:600' }); }).join('') + [0, 3, 7, 12, 18].map(function (h) { return text(HX(h) + 2, BASE + 32, (h < 10 ? '0' : '') + h + ':00', { s: 'font-size:21px;font-weight:600' }); }).join('') + text(DX + 4, 130, 'Monday: orders in each hour', { s: 'font-size:23px;font-weight:650' }), o); };
  var bar = function (id, h, kind, o) { return D.col(id + h, HX(h) + 5, BASE, SL - 10, N[h] * U, N[h], o, { kind: kind, z: 26 }); }, FIVE = [['@three', 7], ['@three#2', 8], ['@two', 9], ['@three#3', 10], ['@three#4', 11]];
  var bellIn = function (x, y, z, kind, o) { return P((kind === 'grey' ? W.silentD(x, y, z, '#8794AE') : W.bellD(x, y, z, kind === 'good' ? '#2F7D55' : '#B4553F')), o); };

  S[3] = function () {
    var s = frame({ on: 0 }), i;
    s += FIVE.map(function (q) { return bar('n3', q[1], 'blue', { on: 3, wait: q[0], now: [] }); }).join('');
    s += part('<path class="own" d="M' + HX(7) + ',' + Y(1) + ' H' + HX(12) + '" stroke="#B4553F" stroke-width="4" stroke-dasharray="11 7"/>', KP({ on: 2, off: '5@same', now: [], wait: '@fewer' })) + P('<path class="own" d="M' + DX + ',' + Y(1) + ' h' + DW + '" stroke="#B4553F" stroke-width="4" stroke-dasharray="11 7"/>', { on: 5, wait: '@same' });
    s += P(text(HX(12) + 12, Y(1) - 14, 'The limit: 1', { s: D.RED }), { on: 2, wait: '@one' });
    // the alarm and its rule
    s += P(D.sheet(96, 456, 156, 184), { on: 1, now: ['1@alarm'] }) + P(W.bellD(174, 548, 84, '#5F6F8C'), { on: 1, off: '4@ring' }) + P(W.silentD(174, 548, 84, '#8794AE'), { on: 4, wait: '@ring' });
    s += part(D.sheet(276, 456, 420, 184) + text(304, 504, 'An alarm', { s: 'font-size:30px;font-weight:700' }) + text(304, 542, 'a rule about one number'), KP({ on: 1, now: ['1@rule'], wait: '@alarm#2' })) + P('<path class="own" d="M304,562 H668" stroke="#DCE4F0" stroke-width="2"/>' + text(304, 604, 'Ring below 1 order', { s: 'font-size:26px;font-weight:700;fill:#24478A' }), { on: 2, wait: '@ring', now: ['2@ring'] });
    s += D.words(720, 456, 464, 184, ['3, 3, 2, 3, 3', 'All are more than zero', 'The alarm does not ring'], { on: 4, off: 5, wait: '@more' }, 'bad', 27);
    s += part(D.sheet(720, 456, 464, 184) + big(952, 530, 'Fixed limit', 38, '#24478A') + mid(952, 584, 'One number, the same for all hours'), KP({ on: 5, now: ['5@fixed'], wait: '@fixed' }));
    return { s: s, dy: 0 };
  };

  S[4] = function () {
    var s = '', i, X2 = 776;
    s += frame({ on: 0 }) + P('<rect class="own" x="' + DX + '" y="142" width="' + 7 * SL + '" height="' + (BASE - 143) + '" fill="#DDE2F2" fill-opacity=".75"/>' + D.moon(DX + 30, 168, 28) + text(DX + 56, 176, 'Night', { s: 'font-weight:650' }), { on: 2, wait: '@night' });
    s += FIVE.map(function (q) { return bar('n4', q[1], 'blue', { on: 0, now: [] }); }).join('') + [0, 1, 2, 3, 4, 5, 6].map(function (h) { return bar('n4', h, 'grey', { on: 2, now: [], wait: L(2, '@three', 0) + Math.abs(h - 3) * 160 }); }).join('');
    s += '<g id="l4">' + P('<path class="own" d="M' + DX + ',' + Y(1) + ' h' + DW + '" stroke="#B4553F" stroke-width="4" stroke-dasharray="11 7"/>', { on: 0 }) + P(text(HX(12) + 12, Y(1) - 14, 'The limit: 1', { s: D.RED }), { on: 0, off: '1@five' }) + P(text(HX(12) + 12, Y(1) - 14, 'The limit: 5', { s: D.RED }), { on: 1, wait: '@five' }) + '</g>';
    s += FIVE.map(function (q, i) { return bellIn(HX(q[1]) + SL / 2, Y(4.45), 27, 'good', { on: 1, wait: L(1, '@rings', 0) + i * 120 }); }).join('') + [0, 1, 2, 3, 4, 5, 6].map(function (h) { return bellIn(HX(h) + SL / 2, Y(4.45), 27, 'bad', { on: 3, wait: L(3, '@rings', 0) + h * 90 }); }).join('');
    // below: the new rule, the phone in the night, then the two meanings
    s += part(D.sheet(96, 456, 156, 184) + W.bellD(174, 548, 84, '#5F6F8C'), KP({ on: 0, off: '4@three', now: [] })) + part(D.sheet(276, 456, 420, 184) + text(304, 504, 'Another try', { s: 'font-size:30px;font-weight:700' }) + text(304, 542, 'the same rule, a higher limit') + '<path class="own" d="M304,562 H668" stroke="#DCE4F0" stroke-width="2"/>', KP({ on: 0, off: '4@three', now: ['1@limit'] })) + P(text(304, 604, 'Ring below 5 orders', { s: 'font-size:26px;font-weight:700;fill:#24478A' }), { on: 1, off: '4@three', wait: '@five' }) + P(text(304, 604, 'Ring below 1 order', { s: 'font-size:26px;font-weight:700;fill:#24478A' }), { on: 0, off: '1@five' });
    s += D.words(720, 456, 464, 184, ['Each hour of the fault rings'], { on: 1, off: 2, wait: '@morning' }, 'good', 27) + D.words(720, 456, 464, 184, ['0 or 1 order at three', 'This is normal: people sleep'], { on: 2, off: 3, wait: '@one' }, 'blue', 27) + D.words(720, 456, 464, 184, ['The phone of Nina rings', 'in each night', 'Nothing is broken'], { on: 3, off: '4@three', wait: '@phone' }, 'bad', 27);
    var card = function (x, sky, when, kind, verdict, o) { return P(D.panel(x, 456, 532, 184, kind) + sky + text(x + 84, 508, when, { s: 'font-size:26px;font-weight:700' }) + text(x + 84, 594, verdict, { s: 'font-size:27px;font-weight:700;fill:' + D.KIND[kind][2] }) + big(x + 420, 578, '3', 116, D.KIND[kind][2]) + mid(x + 420, 616, 'orders', 'font-size:22px;font-weight:600'), o); };
    s += card(96, D.sun(136, 498, 34), 'Monday, 10:00', 'bad', 'A fault', { on: 4, wait: '@three' }) + card(652, D.moon(692, 500, 34), 'Monday, 03:00', 'good', 'Good', { on: 4, wait: '@three#2' });
    s += P(D.pill(HX(18), 256, 'One number, two meanings', 'blue', 24), { on: 5, off: 6, wait: '@same' }) + D.words(HX(12) + 24, 292, 450, 66, ['One limit cannot be right'], { on: 5, off: 6, wait: '@cannot' }, 'bad', 27);
    s += D.words(HX(12) + 24, 206, 450, 96, ['What is usual', 'for each hour of the day?'], { on: 6, wait: '@usual' }, 'blue');
    return { s: s, dy: 0, go: D.each(6, function (n, mv) { var u = [0, 0], v = [0, -4 * U], a = n === 1 ? L(1, '@five', 0) - 500 : 0; k.fly('l4', mv, n === 1 && mv ? [[0, u, 1], [a, u, 1, E], [a + 700, v, 1]] : [[0, n ? v : u, 1]]); }) };
  };
})();
