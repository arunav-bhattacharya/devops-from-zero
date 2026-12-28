/* Steps 5 to 8: the server, the IP address, DNS, the record. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = NA.E, G = NA.each, T20 = NA.T20, SH = NA.sheet, O1 = NA.O1, N8 = NA.N8, OKC = NA.OK, BADC = NA.BAD;

  // step 5: a server answers questions; then there are two of them
  S[5] = function () {
    var PH = [96, 110, 200, 520], A = [470, 104, 714, 252], N = [470, 386, 714, 252], s = '', X = 520, OX = 834, OW = 320;
    var shop = function (y) { return k.known('bookshop', X + 40, y, 84) + text(X + 98, y - 4, 'Bookshop', { s: 'font-size:30px;font-weight:700' }) + text(X + 98, y + 30, 'the program', { c: 'k' }); };
    var orders = function (y) { return '<rect class="sheet" x="' + OX + '" y="' + (y - 76) + '" width="' + OW + '" height="152" rx="12"/>' + k.known('document', OX + 32, y - 46, 34) + text(OX + 58, y - 38, 'Orders', B) + [0, 1, 2].map(function (i) { return '<g class="own"><rect x="' + (OX + 22) + '" y="' + (y - 8 + i * 25) + '" width="' + (OW - 44) + '" height="15" rx="7.500" fill="#DDE5F2"/></g>'; }).join(''); };
    s += NA.ph({ on: 0, now: ['3@phone', '3@laura'] }, PH) + NA.page('shelf', { on: 0, off: '3@back', now: [] }, PH) + NA.page('book', { on: 3, now: ['3@page'], wait: '@back' }, PH);
    s += NA.rack({ on: 1, off: '4@until', now: ['1@computer', '2@computer', '2@server', '3@server'], wait: '@computer' }, A, '', '', { plain: 1 }) + NA.rack({ on: 4, now: ['4@old', '5@old', '6@two'], wait: '@until' }, A, 'Old server', '', { plain: 1 });
    s += t.tag('Server: waits, and answers', 827, 384, { on: 2, off: 4, now: ['2@server'], wait: '@called' });
    s += part(shop(228), KP({ on: 0, now: ['1@shop', '1@program'] })) + part('<rect class="hl" x="' + (OX - 6) + '" y="146" width="' + (OW + 12) + '" height="164" rx="16"/>' + orders(228), KP({ on: 4, now: ['4@orders', '6@list'], wait: '@all' }));
    s += NA.rack({ on: 4, now: ['4@new', '6@two'], wait: '@copied' }, N, 'New server', '', { plain: 1 }) + part('<g id="cp5">' + shop(510) + '</g>', KP({ on: 4, now: ['6@shop'], wait: '@copied' })) + part('<g id="cq5"><rect class="hl" x="' + (OX - 6) + '" y="428" width="' + (OW + 12) + '" height="164" rx="16"/>' + orders(510) + '</g>', KP({ on: 4, now: ['6@list'], wait: '@copied' }));
    s += t.ar('M308,230 H444', [458, 230], { on: 2, now: [], wait: '@waits' }, NAVY) + t.ar('M458,270 H322', [308, 270], { on: 2, now: [], wait: '@answers' }, NA.GREEN, { a: 180 });
    s += part('<g class="own"><circle cx="1142" cy="128" r="17" fill="none" stroke="#38B26A" stroke-width="4"/></g>', KP({ on: 5, now: [], wait: '@stop' })) + NA.chip(310, 330, 146, '', 'Still on', { on: 5, off: 6, now: ['5@stop'], wait: '@stop' }, { c: OKC });
    s += NA.thing('q5', NA.ask(1)) + NA.thing('a5', NA.slip(.9, NA.GREEN));
    return { s: s, dy: 0, go: G(6, function (n, mv) { var q = 'M300,230 H470', a = 'M470,270 H300';
      NA.go('q5', mv && (n === 2 || n === 3), n === 2 ? [[L(2, '@questions', 0) - 200, q, 800]] : [[n === 3 ? L(3, '@sends', 0) : 0, q, 900]]); NA.go('a5', mv && (n === 2 || n === 3), n === 2 ? [[L(2, '@answers', 0), a, 800]] : [[n === 3 ? L(3, '@back', 0) - 700 : 0, a, 800]]);
      ['cp5', 'cq5'].forEach(function (id, i) { if (mv && n === 4) { var u = L(4, '@copied', 0) + 300 + i * 500; k.fly(id, mv, [[0, [0, -282], 0], [u, [0, -282], 0], [u + 100, [0, -282], 1, E], [u + 900, [0, 0], 1]]); } else k.fly(id, false, [[0, [0, 0], 1]]); }); }) };
  };

  // step 6: the number of a machine
  S[6] = function () {
    var PH = [96, 110, 200, 520], A = [800, 306, 384, 150], N = [800, 482, 384, 150], s = '', X = 340, Y = 190, W = 176, g = 40, R = [[430, 470], [560, 470], [690, 470]];
    s += NA.ph({ on: 0, now: ['1@phone'] }, PH) + NA.page('book', { on: 0, now: [] }, PH) + NA.rack({ on: 0, now: ['2@machine', '4@old', '6@old'] }, A, 'Old server', '') + NA.rack({ on: 0, now: ['2@machine', '4@new'] }, N, 'New server', '');
    s += NA.mtxt(916, 404, O1, { on: 4, now: [], wait: '@twenty' }, 24, 0, 0, 600) + NA.mtxt(916, 580, N8, { on: 4, now: [], wait: '@eighty' }, 24, 0, 0, 600);
    s += t.txt(X, 136, 'IP address', { on: 2, now: ['2@ip'], wait: '@ip' }, { s: 'font-size:32px;font-weight:700' }) + part(text(1184, 134, 'Example addresses', { a: 'end', c: 'k', s: 'font-size:20px' }), KP({ on: 2, now: [], wait: '@ip' }));
    var at = [L(3, '@four', 0), L(3, '@four', 0) + 260, L(3, '@four', 0) + 520, L(3, '@four', 0) + 780];
    ['203', '0', '113', '20'].forEach(function (q, i) { var x = X + i * (W + g), blk = function (v, c) { return '<rect class="hl" x="' + (x - 6) + '" y="152" width="' + (W + 12) + '" height="96" rx="18"/><g class="own"><rect x="' + x + '" y="158" width="' + W + '" height="84" rx="13" fill="' + (c ? k.twoTone(c) : '#EEF3FC') + '" stroke="' + (c || '#8DA3C4') + '" stroke-width="1.800"/></g>' + NA.mono(x + W / 2, 216, v, 46, c ? '#fff' : '#1F2A44', 'middle', 700); };
      s += part(blk(q), KP({ on: 2, off: i === 3 ? '4@twenty' : undefined, now: [], wait: '@number' })) + (i < 3 ? part('<g class="own"><circle cx="' + (x + W + g / 2) + '" cy="232" r="6" fill="#1F2A44"/></g>', KP({ on: 2, now: [], wait: '@number' })) : '') + part('<g class="own"><rect x="' + (x - 5) + '" y="153" width="' + (W + 10) + '" height="94" rx="17" fill="none" stroke="#4F8AEA" stroke-width="5"/></g>', KP({ on: 3, off: 4, now: [], wait: at[i] }));
      if (i === 3) s += part(blk('20', '#2E5FB4'), KP({ on: 4, off: '4@eighty', now: [], wait: '@twenty' })) + part(blk('80', '#2E5FB4'), KP({ on: 4, off: 5, now: [], wait: '@eighty' })) + part(blk('20', '#2E5FB4'), KP({ on: 5, now: [], wait: 0 })); });
    s += t.txt(X + (4 * W + 3 * g) / 2, 284, 'Each part: from 0 to 255', { on: 3, off: 4, wait: '@zero' }, { a: 'middle', s: 'font-weight:650' });
    // the network: three routers
    s += part('<g class="own"><path d="M308,470 H716 M716,470 C760,470 744,382 786,382 M716,470 C760,470 744,556 786,556" fill="none" stroke="#8794AE" stroke-width="3"/></g>', KP({ on: 5, now: [], wait: 0 })) + R.map(function (q, i) { return part('<rect class="hl" x="' + (q[0] - 36) + '" y="' + (q[1] - 36) + '" width="72" height="72" rx="20"/>' + k.known('network', q[0], q[1], 58), KP({ on: 5, now: ['5@network', '6@network'], wait: 0 })); }).join('') + t.txt(560, 536, 'The network', { on: 5, wait: '@network' }, { a: 'middle', s: 'font-weight:650' });
    var env = function (s2, c) { return '<g class="own"><rect x="-116" y="-29" width="232" height="58" rx="9" fill="#fff" stroke="' + (c || '#2C4273') + '" stroke-width="2.400" filter="url(#lift)"/></g>' + NA.mono(0, 7, s2, 20, 0, 'middle', 600); };
    s += part('<g transform="translate(440 390)">' + env('to: ?') + '</g>', KP({ on: 1, off: 2, now: ['1@message', '1@address'], wait: '@message' })) + NA.thing('e6', env('to: ' + O1));
    s += t.txt(560, 594, 'It reads only the line “to”', { on: 6, wait: '@ask' }, { a: 'middle', s: 'font-weight:650' });
    return { s: s, dy: 0, go: G(6, function (n, mv) { var d = 'M424,390 H676'; if (n === 5 || n === 6) NA.go('e6', mv, n === 5 ? [[L(5, '@message', 0), 'M424,390 H560', 900]] : [[L(6, '@address', 0) - 200, 'M560,390 H676', 900]], 1); else k.see('e6', 0); }) };
  };

  // step 7: DNS as an open book: the name at the left page, the number at the right page
  S[7] = function () {
    var PH = [96, 104, 200, 306], BX = 344, BY = 104, BW = 490, BH = 306, A = [876, 104, 308, 142], N = [876, 268, 308, 142], m = BX + BW / 2, s = '';
    s += NA.ph({ on: 0, now: ['4@phone'] }, PH) + NA.page('book', { on: 0, now: [] }, PH);
    var side = function (b, name, addr, now) { return NA.rack({ on: 0, now: now }, b, name, '', { plain: 1 }) + part(NA.mono(b[0] + b[2] / 2, b[1] + 98, addr, 22, 0, 'middle', 600), KP({ on: 0, now: [] })); }; s += side(A, 'Old server', O1, ['2@machines']) + side(N, 'New server', N8, ['5@moves']);
    s += part('<text x="' + m + '" y="310" text-anchor="middle" style="font-size:150px;font-weight:700;fill:#2E5FB4">?</text>', KP({ on: 0, off: '3@dns', now: [] }));
    s += part(NA.hl([BX, BY, BW, BH], 14) + '<g class="own"><rect x="' + BX + '" y="' + BY + '" width="' + BW + '" height="' + BH + '" rx="14" fill="' + k.twoTone('#2E5FB4') + '"/><path d="M' + m + ',134 C' + (m - 60) + ',114 ' + (BX + 90) + ',116 ' + (BX + 16) + ',122 V' + (BY + BH - 20) + ' C' + (BX + 90) + ',' + (BY + BH - 26) + ' ' + (m - 60) + ',' + (BY + BH - 28) + ' ' + m + ',' + (BY + BH - 10) + ' C' + (m + 60) + ',' + (BY + BH - 28) + ' ' + (BX + BW - 90) + ',' + (BY + BH - 26) + ' ' + (BX + BW - 16) + ',' + (BY + BH - 20) + ' V122 C' + (BX + BW - 90) + ',116 ' + (m + 60) + ',114 ' + m + ',134 Z" fill="#fff" stroke="#A9B9D6" stroke-width="1.400"/><path d="M' + m + ',134 V' + (BY + BH - 10) + '" stroke="#A9B9D6" stroke-width="2.400"/></g>' + text(BX + 30, 164, 'DNS', { s: 'font-size:32px;font-weight:700' }) + text(m + 22, 164, 'Address', { c: 'k', s: 'font-size:22px;font-weight:600' }) + text(BX + 30, 210, 'Name', { c: 'k', s: 'font-size:22px;font-weight:600' }), KP({ on: 3, now: ['3@dns', '3@book', '5@book'], wait: '@dns' }));
    s += part('<rect class="hl" x="' + (BX + 24) + '" y="226" width="' + (BW / 2 - 40) + '" height="92" rx="10"/>' + text(BX + 34, 262, 'www.bookshop', { s: 'font-size:26px;font-weight:700' }) + text(BX + 34, 296, '.example', { s: 'font-size:26px;font-weight:700' }), KP({ on: 3, now: ['3@name', '5@name'], wait: '@name' }));
    var num = function (q, o, c) { return part('<rect class="hl" x="' + (m + 14) + '" y="226" width="' + (BW / 2 - 40) + '" height="92" rx="10"/>' + text(m + 24, 280, q, { s: 'font-size:29px;font-weight:700' + (c ? ';fill:' + c : '') }), KP(o)); };
    s += num(O1, { on: 3, off: '5@number', now: ['3@address'], wait: '@gives' }) + num(N8, { on: 5, now: ['5@number'], wait: '@number' }, OKC);
    s += k.duoI('browser', 96, 438, 384, 'Laura typed a name', 'www.bookshop.example', { on: 1, off: 6, now: ['1@she', '1@name'], wait: '@typed' }, {}, { on: 1, off: 6, wait: '@name' }) + k.duoI('person', 504, 438, 312, 'People', 'remember names', { on: 2, off: 6, now: ['2@people'], wait: 0 }) + k.duoI('node', 840, 438, 344, 'Machines', 'need numbers', { on: 2, off: 6, now: ['2@machines'], wait: '@machines' });
    s += k.num(120, 598, 1, { on: 4, off: 6, wait: '@asks' }) + t.txt(148, 606, 'The phone asks for the address', { on: 4, off: 6, wait: '@asks' }, { s: 'font-weight:650' }) + k.num(660, 598, 2, { on: 4, off: 6, wait: '@sends' }) + t.txt(688, 606, 'Then it sends the first message', { on: 4, off: 6, wait: '@sends' }, { s: 'font-weight:650' });
    // without the book: each customer has a paper with the number
    s += [0, 1, 2].map(function (i) { var x = 96 + i * 372, o = { on: 6, now: [], wait: L(6, '@each', 0) + i * 250 }, o2 = { on: 6, now: [], wait: L(6, '@new', 0) + i * 200 }; return SH(x, 438, 344, 196, k.known('phone', x + 52, 536, 72) + text(x + 108, 482, 'Customer ' + (i + 1), { c: 'k', s: 'font-size:22px;font-weight:600' }) + NA.mono(x + 108, 530, O1, 22, 0, 0, 600), Object.assign({}, o, { now: ['6@customer'] })) + part('<g class="own"><path d="M' + (x + 104) + ',523 h168" stroke="#B4553F" stroke-width="3.600" stroke-linecap="round"/></g>' + k.xmark(x + 304, 523) + NA.mono(x + 108, 586, N8, 22, '#1F2A44', 0, 600), KP(o2)); }).join('');
    s += NA.thing('q7', NA.ask(.95)) + NA.thing('a7', NA.slip(.8, NA.GREEN)) + NA.thing('m7', NA.env(.8));
    return { s: s, dy: 0, go: G(6, function (n, mv) { var q = 'M296,250 H350', a = 'M350,290 H296'; NA.go('q7', mv && (n === 3 || n === 4), [[n === 3 ? L(3, '@give', 0) : n === 4 ? L(4, '@asks', 0) : 0, q, 600]]); NA.go('a7', mv && (n === 3 || n === 4), [[n === 3 ? L(3, '@gives', 0) + 300 : n === 4 ? L(4, '@asks', 0) + 800 : 0, a, 600]]); NA.go('m7', mv && n === 4, [[n === 4 ? L(4, '@sends', 0) : 0, 'M296,424 H835 Q855,424 855,404 V200 Q855,180 876,180', 1200]]); }) };
  };

  // step 8: the one line at the name server
  S[8] = function () {
    var s = '', NB = [250, 104, 934, 266], T, X = 284, Y = 232;
    s += t.who('Sam', 156, 200, 1.1, { on: 0, now: ['2@sam', '5@sam', '6@he'] }) + part(text(156, 300, 'Owner of', { a: 'middle', c: 'k' }) + text(156, 330, 'this name', { a: 'middle', c: 'k' }), KP({ on: 1, now: ['1@owner'], wait: '@owner' }));
    s += NA.sheet(NB[0], NB[1], NB[2], NB[3], '<g id="h8">' + k.known('document', NB[0] + 38, 138, 42) + '</g>' + text(NB[0] + 72, 147, 'The page for www.bookshop.example', { s: 'font-size:25px;font-weight:700' }), { on: 1, off: '2@name', now: ['1@page'], wait: '@writes' });
    s += NA.sheet(NB[0], NB[1], NB[2], NB[3], k.known('dns', NB[0] + 38, 138, 42) + text(NB[0] + 72, 147, 'Name server of the shop', { s: 'font-size:25px;font-weight:700' }) + text(NB[0] + NB[2] - 26, 146, 'one page, looked after by Sam', { a: 'end', c: 'k', s: 'font-size:22px;font-weight:500' }), { on: 2, now: ['2@name', '7@book'], wait: '@name' });
    s += part('<g class="own">' + [0, 1, 2].map(function (i) { return '<rect x="' + (X + 4) + '" y="' + (206 + i * 46) + '" width="' + [820, 700, 760][i] + '" height="16" rx="8" fill="#E1E8F4"/>'; }).join('') + '</g>', KP({ on: 1, off: 3, now: [], wait: '@writes' }));
    var rows = [['www.bookshop.example.', 'name', { on: 3, now: ['3@name'], wait: '@name' }, '#46536C'], ['86400', 'time', { on: 3, now: ['3@time'], wait: '@time' }, '#2F6FD8'], ['A', 'type', { on: 3, now: ['3@type', '4@type'], wait: '@type' }, '#7A5FB4']], q = k.anatomy(X, Y, rows, { gap: 14 }), x4 = q.x[2] + q.w[2] + 14, last = function (a, o, c) { return k.anatomy(x4, Y, [[a, 'address', o, c]]).s; };
    s += q.s + last(O1, { on: 3, off: '5@eighty', now: ['3@address', '4@address', '5@twenty'], wait: '@address' }, '#46536C') + last(N8, { on: 5, now: ['5@eighty', '6@new', '7@right'], wait: '@eighty' }, '#3F8F5F');
    s += part(k.tick(NB[0] + NB[2] - 38, Y), KP({ on: 7, now: [], wait: '@right' }));
    s += t.txt(X, 350, 'Record: one line on the page', { on: 3, off: '4@type', wait: '@record' }, { s: 'font-weight:650' }) + t.txt(X, 350, 'A = an address with four parts', { on: 4, off: '5@yesterday', wait: '@type' }, { s: 'font-weight:650' }) + t.txt(X, 350, 'Yesterday, 19:00: one line changes', { on: 5, off: 6, wait: '@yesterday' }, { s: 'font-weight:650' });
    // where this line leads: the old server, then the new one
    s += NA.rack({ on: 3, off: 6, now: ['3@address', '5@twenty'], wait: '@address' }, [250, 442, 450, 180], 'Old server', O1) + NA.rack({ on: 3, off: 6, now: ['5@eighty'], wait: '@address' }, [734, 442, 450, 180], 'New server', N8);
    s += t.ar('M' + (x4 + 110) + ',330 V384 Q' + (x4 + 110) + ',404 ' + (x4 + 90) + ',404 H495 Q475,404 475,418 V424', [475, 436], { on: 3, off: '5@eighty', now: [], wait: '@address' }, NAVY, { a: 90 }) + t.ar('M' + (x4 + 110) + ',330 V424', [x4 + 110, 436], { on: 5, off: 6, now: [], wait: '@eighty' }, NA.GREEN, { a: 90 });
    T = NA.tt(96, 396, 780, 150, 'office', { on: 6, now: ['6@tool'], wait: 0 }); s += T.s + T.idle(0, { on: 6, off: '6@dig' }) + T.l(0, '$ dig @203.0.113.10 +noall +answer www.bookshop.example', { on: 6, now: ['6@dig'], wait: '@dig' }) + T.l(1, NA.dig(86400, N8), { on: 6, now: ['6@address'], wait: '@new' });
    s += k.duoI('find', 900, 424, 284, 'dig', 'Asks DNS', { on: 6, now: ['6@dig'], wait: '@tool' });
    s += NA.chip(96, 576, 380, 'ok', 'The book is right', { on: 7, now: ['7@book'], wait: '@right' }) + NA.chip(500, 576, 684, 'phone', 'Laura still gets 203.0.113.20. Why?', { on: 7, now: ['7@laura'], wait: '@why' });
    return { s: s, dy: 0 };
  };
})();
