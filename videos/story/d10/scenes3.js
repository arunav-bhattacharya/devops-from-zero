/* Steps 9 to 12: the cache of a resolver, the time to live, the line of time of one old answer, the orders on the old server. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = NA.E, G = NA.each, T20 = NA.T20, SH = NA.sheet, M = NA.M, O1 = NA.O1, N8 = NA.N8, OKC = NA.OK, BADC = NA.BAD, GREEN = NA.GREEN;

  // step 9: three phones, one resolver, one question
  S[10] = function () {
    var R = [372, 104, 350, 212], N = [834, 104, 350, 146], F = [372, 452, 350, 180], Y = [138, 210, 282], s = '';
    s += ['Laura', 'A customer', 'A customer'].map(function (q, i) { return NA.chip(96, Y[i] - 28, 196, 'phone', q, { on: i ? 4 : 0, now: i ? ['4@phone'] : ['1@phone'], wait: i ? L(4, '@next', 0) + (i - 1) * 700 : 0 }); }).join('');
    s += NA.res({ on: 1, now: ['1@resolver', '2@mobile', '3@resolver', '6@resolver'], wait: '@helper' }, R, 0) + t.txt(R[0] + R[2] - 16, R[1] + 33, 'mobile network', { on: 2, wait: '@mobile' }, { a: 'end', c: 'k', s: T20 }) + NA.none({ on: 1, off: '3@keeps', wait: '@helper' }, R, 'no answer yet');
    s += NA.ns({ on: 0, now: ['1@name', '3@name'] }, N) + NA.rec({ on: 0, off: '6@change', now: ['3@name'] }, N, O1, '1 day') + NA.rec({ on: 6, now: ['6@change'], wait: '@change' }, N, N8, '1 day', 'ok');
    s += NA.mem('m9', { on: 3, off: '6@old', now: ['3@answer', '4@store'], wait: '@keeps' }, R, O1, 'good for one day', 1, 'n', { two: 1 }) + NA.mem('n9', { on: 6, now: ['6@old'], wait: '@old' }, R, O1, 'not over yet', .6, 'bad', { two: 1 });
    s += t.tag('Cache: a store of answers', 547, 346, { on: 4, off: 6, now: ['4@cache'], wait: '@cache' }) + t.tag('It does not hear of the change', 547, 346, { on: 6, now: [], wait: '@hear' });
    var ln = function (y, o) { return t.ar('M296,' + y + ' H358', [370, y], Object.assign({ now: [] }, o), NAVY); }; s += ln(Y[0], { on: 1, wait: '@asks' }) + ln(Y[1], { on: 4, wait: '@next' }) + ln(Y[2], { on: 4, wait: L(4, '@next', 0) + 700 }) + t.ar('M726,177 H820', [832, 177], { on: 3, off: '6@change', now: [], wait: '@asks' }, NAVY) + part('<g class="own"><path d="M726,177 H832" stroke="#8794AE" stroke-width="2.600" stroke-dasharray="6 7"/></g>', KP({ on: 6, now: [], wait: '@change' }));
    // the office has a resolver of its own
    s += NA.chip(96, 512, 196, 'laptop', 'Sam', { on: 2, now: ['2@sam'], wait: '@office' }) + ln(540, { on: 2, wait: '@office' }) + NA.res({ on: 2, now: ['2@office'], wait: '@office' }, F, 'office') + NA.none({ on: 2, wait: '@office' }, F, 'a memory of its own');
    // how many questions the name server gets
    var card = function (o) { return SH(834, 290, 350, 142, text(860, 330, 'Questions here', B) + '<text x="1156" y="402" text-anchor="end" style="font-size:64px;font-weight:700;fill:#1F2A44">1</text>' + text(860, 394, 'for all phones', { c: 'k' }), o); };
    s += card({ on: 3, now: ['3@one', '4@next'], wait: '@one' });
    s += SH(834, 452, 350, 180, text(860, 490, 'Without a cache', B), { on: 5, now: ['5@without'], wait: 0 }) + k.grid(860, 508, 15, 60, 20, '#C98A78', { on: 5, now: [], wait: '@each' }) + part(text(860, 614, 'Each phone asks here', { s: 'font-size:22px;font-weight:650;fill:' + BADC }), KP({ on: 5, now: [], wait: '@each' }));
    s += [0, 1, 2].map(function (i) { return NA.thing('q9' + i, NA.ask(.9)) + NA.thing('a9' + i, NA.slip(.75, GREEN)); }).join('') + NA.thing('u9', NA.ask(.9)) + NA.thing('v9', NA.slip(.75, GREEN));
    return { s: s, dy: 0, go: G(6, function (n, mv) { var q = function (i) { return 'M292,' + Y[i] + ' H372'; }, a = function (i) { return 'M372,' + Y[i] + ' H292'; }, u;
      NA.go('q90', mv && (n === 1 || n === 6), n === 1 ? [[L(1, '@asks', 0), q(0), 700]] : [[n === 6 ? L(6, '@gives', 0) - 700 : 0, q(0), 500]]); NA.go('a90', mv && (n === 3 || n === 6), [[n === 3 ? L(3, '@keeps', 0) + 700 : n === 6 ? L(6, '@old', 0) : 0, a(0), 700]]);
      NA.go('u9', mv && n === 3, [[n === 3 ? L(3, '@asks', 0) : 0, 'M722,177 H834', 700]]); NA.go('v9', mv && n === 3, [[n === 3 ? L(3, '@keeps', 0) - 700 : 0, 'M834,177 H722', 600]]);
      [1, 2].forEach(function (i) { u = n === 4 ? L(4, '@next', 0) + 300 + (i - 1) * 700 : 0; NA.go('q9' + i, mv && n === 4, [[u, q(i), 500]]); NA.go('a9' + i, mv && n === 4, [[Math.max(u + 800, n === 4 ? L(4, '@gets', 0) + (i - 1) * 600 : 0), a(i), 500]]); }); NA.run('m9', false, 0, 0, 1, 1, R[2], 1); NA.run('n9', false, 0, 0, .6, .6, R[2], .6); }) };
  };

  // ---- the small map with its state: who asks (the phone of Laura, or the laptop of Sam), what the resolver remembers
  var servers = function (a, b) { return NA.rack({ on: 0, now: a || [] }, M.OLD, 'Old server', O1) + NA.rack({ on: 0, now: b || [] }, M.NEW, 'New server', N8); };

  // step 10: the same question at two resolvers
  S[11] = function () {
    var s = '', T, V, U = '$ dig +noall +answer www.bookshop.example', X = 284;
    s += t.who('Sam', 176, 176, 1.05, { on: 0, now: ['3@sam', '5@he'] }) + part('<rect class="hl" x="126" y="262" width="100" height="100" rx="26"/>' + k.known('laptop', 176, 312, 76), KP({ on: 0, now: ['5@laptop'] }));
    s += NA.ns({ on: 0, now: ['1@record'] }) + NA.rec({ on: 0, now: ['1@seconds', '2@number'] }, 0, N8, '86,400 s') + servers();
    s += NA.res({ on: 0, off: 5, now: ['4@office'] }, 0, 'office') + NA.none({ on: 0, off: '4@new' }, 0, 'asked after the move') + NA.mem('o10', { on: 4, off: 5, now: ['4@new'], wait: '@new' }, 0, N8, '9 h left', .375, 'ok');
    s += NA.res({ on: 5, now: ['5@mobile', '7@cache'], wait: 0 }) + NA.none({ on: 5, off: '6@old', wait: 0 }, 0, '?') + NA.mem('p10', { on: 6, now: ['6@old', '7@counts'], wait: '@old' }, 0, O1, '8 h left', .333, 'bad');
    s += NA.wire({ on: 3 }, M, 'ask');
    // the record, large, with its time
    var q = k.anatomy(X, 486, [['www.bookshop.example.', '', { on: 1, off: 3, now: [], wait: '@record' }, '#46536C'], ['86400', '', { on: 1, off: 3, now: ['1@seconds', '2@number'], wait: '@record' }, '#2F6FD8'], ['A', '', { on: 1, off: 3, now: [], wait: '@record' }, '#46536C'], [N8, '', { on: 1, off: 3, now: [], wait: '@record' }, '#46536C']], { gap: 14 }), cx = q.x[1] + q.w[1] / 2;
    s += q.s + t.txt(cx, 562, 'Time to live', { on: 2, off: 3, wait: '@time' }, { a: 'middle', s: 'font-size:28px;font-weight:700' }) + t.txt(cx, 604, '86,400 seconds = 1 day', { on: 2, off: 3, wait: '@one' }, { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#2E5FB4' });
    T = NA.tt(96, 424, 760, 214, 'office', { on: 3, off: 5, now: ['3@types'], wait: 0 }); s += T.s + T.typ('c10', 0, U, { on: 3, off: 5, now: ['3@dig'], wait: 0 }, L(3, '@types', 0), 46) + T.l(1, NA.dig(32400, N8), { on: 4, off: 5, now: ['4@address'], wait: '@new' });
    V = NA.tt(96, 424, 760, 214, 'mobile network', { on: 5, now: ['5@network'], wait: 0 }); s += V.s + V.idle(0, { on: 5, off: '5@asks' }) + V.l(0, U, { on: 5, now: ['5@question'], wait: '@asks' }) + V.l(1, NA.dig('<tspan font-weight="700">28800</tspan>', O1, 1), { on: 6, now: ['6@address', '6@twenty'], wait: '@old' }) + V.l(2, U, { on: 7, now: [], wait: 0 }) + V.l(3, NA.dig('<tspan font-weight="700">28795</tspan>', O1, 1), { on: 7, now: ['7@number'], wait: '@later' });
    s += NA.chip(872, 432, 312, 'ok', 'Office: new address', { on: 4, off: 5, now: ['4@office'], wait: '@new' }) + NA.chip(872, 504, 312, 'restart', 'Sam emptied the cache', { on: 4, off: 5, now: ['4@emptied'], wait: '@emptied' }, {});
    s += NA.chip(872, 424, 312, 'phone', 'Through his phone', { on: 5, off: '6@twenty', now: ['5@mobile'], wait: '@connects' }) + SH(872, 424, 312, 128, text(896, 466, '28,800 seconds', B), { on: 6, now: ['6@seconds'], wait: '@twenty' }) + t.txt(896, 524, '= 8 hours', { on: 6, wait: '@hours' }, { s: 'font-size:36px;font-weight:700' }) + NA.chip(872, 576, 312, 'clock10', '5 seconds later: 28,795', { on: 7, now: ['7@smaller'], wait: '@smaller' });
    s += NA.thing('q10', NA.ask(.9)) + NA.thing('a10', NA.slip(.75, GREEN)) + NA.thing('b10', NA.slip(.75, NA.RED));
    var w = NA.way(M, 'ask'); return k.typed({ s: s, dy: 0, go: G(7, function (n, mv) { NA.go('q10', mv && (n === 4 || n === 5), [[n === 4 ? 0 : n === 5 ? L(5, '@asks', 0) : 0, w.go, 600]]); NA.go('a10', mv && n === 4, [[n === 4 ? L(4, '@new', 0) : 0, w.back, 700]]); NA.go('b10', mv && (n === 6 || n === 7), [[n === 6 ? L(6, '@old', 0) : n === 7 ? L(7, '@later', 0) : 0, w.back, 700]]); if (n === 7) NA.run('p10', mv, L(7, '@counts', 0), 1200, .333, .325, M.RS[2], .333); else NA.run('p10', false, 0, 0, .333, .333, M.RS[2], .333); }) }, 7);
  };

  // step 11: one line of time, from six in the evening to six in the evening
  S[12] = function () {
    var X0 = 130, W = 1010, H = W / 24, x = function (h) { return X0 + H * h; }, Y = 322, HH = 54, s = '', A = x(1), D = x(14.17), T10 = x(16), Z = x(24);
    var card = function (cx, y, w, time, a, b, o, o2, c) { return SH(cx, y, w, 116, text(cx + 20, y + 36, time, { s: 'font-size:28px;font-weight:700;fill:#2E5FB4' }) + text(cx + 20, y + 68, a, { s: 'font-size:22px;font-weight:650' }), o) + NA.mtxt(cx + 20, y + 99, b, o2 || o, 20, c, 0, 600); };
    var stem = function (px, y1, y2, o) { return part('<g class="own"><path d="M' + px + ',' + y1 + ' V' + y2 + '" stroke="#2E5FB4" stroke-width="3" stroke-linecap="round"/><circle cx="' + px + '" cy="' + (Math.abs(y2 - Y) < 60 || Math.abs(y2 - Y - HH) < 5 ? y2 : y1) + '" r="7" fill="#2E5FB4" stroke="#fff" stroke-width="2"/></g>', KP(Object.assign({ now: [] }, o))); };
    s += part('<g class="own"><rect x="' + X0 + '" y="' + Y + '" width="' + (1184 - X0) + '" height="' + HH + '" rx="10" fill="#EDF1F8" stroke="#C6D3E8" stroke-width="1.600"/></g>', KP({ on: 0, now: [] }));
    // the old answer: one piece for each hour
    var HR = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 14.17, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24]; s += part('<g class="own">' + HR.slice(1).map(function (h, i) { return '<g id="b11' + i + '"><rect x="' + x(HR[i]) + '" y="' + Y + '" width="' + (x(h) - x(HR[i]) + .6) + '" height="' + HH + '" fill="#E3A797"/></g>'; }).join('') + '</g>', KP({ on: 2, now: [], wait: 0 })) + t.txt(X0 + 190, Y + 35, 'The cache keeps the old address', { on: 2, wait: '@keep' }, { s: 'font-weight:650;fill:#6E2A1A' });
    s += part('<g class="own"><rect x="' + Z + '" y="' + Y + '" width="' + (1184 - Z) + '" height="' + HH + '" rx="6" fill="#8CC5A4"/></g>', KP({ on: 6, now: [], wait: '@new' }));
    s += stem(X0, 226, Y, { on: 1, wait: '@six' }) + card(96, 110, 268, '18:00', 'The resolver asks', O1, { on: 1, now: ['1@asked', '2@address'], wait: '@six' }, { on: 2, wait: '@old' });
    s += stem(A, 446, Y + HH, { on: 1, wait: '@before' }) + card(96, 446, 330, '19:00', 'The move: a new record', N8, { on: 1, now: ['3@seven', '3@record', '3@changed'], wait: '@before' }, { on: 3, wait: '@changed' }, OKC);
    s += stem(D, 226, Y, { on: 4, wait: 0 }) + card(D - 150, 110, 300, '08:10', 'Laura orders', 'goes to ...20', { on: 4, now: ['4@laura', '5@phone'], wait: 0 }, { on: 5, wait: '@old' }, BADC) + part(k.known('phone', D + 112, 150, 48), KP({ on: 4, now: ['4@laura', '5@phone'], wait: 0 }));
    s += part('<g class="own"><path d="M' + (X0 + 8) + ',276 H' + (D - 8) + ' M' + (X0 + 8) + ',266 v20 M' + (D - 8) + ',266 v20" stroke="#46536C" stroke-width="3" stroke-linecap="round"/><rect x="' + ((X0 + D) / 2 - 84) + '" y="256" width="168" height="40" rx="10" fill="#fff"/></g>' + text((X0 + D) / 2, 284, '14 h 10 min', { a: 'middle', s: 'font-size:25px;font-weight:700' }), KP({ on: 4, now: ['4@fourteen'], wait: '@fourteen' }));
    s += stem(T10, 446, Y + HH, { on: 5, wait: '@network' }) + card(T10 - 170, 446, 270, '10:00', 'Sam asks: 8 h left', O1, { on: 5, now: [], wait: '@network' }, 0, BADC);
    s += stem(Z, 226, Y, { on: 6, wait: 0 }) + card(904, 110, 280, '18:00', 'The time is over', N8, { on: 6, now: ['6@time', '6@asks'], wait: 0 }, { on: 6, wait: '@new' }, OKC);
    s += part('<g class="own"><rect x="' + A + '" y="' + (Y - 7) + '" width="' + (Z - A) + '" height="' + (HH + 14) + '" rx="14" fill="none" stroke="#2E5FB4" stroke-width="5"/></g>', KP({ on: 7, now: [], wait: '@move' })) + NA.big(640, 622, 'After a move: up to one full time to live (here 23 h)', { on: 7, wait: '@full' }, 30, 0, 'middle');
    return { s: s, dy: 0, go: G(7, function (n, mv) { var to = [0, 0, 1, 1, 14.17, 16, 24, 24], from = n ? to[n - 1] : 0, u = !mv ? 0 : n === 2 ? L(2, '@keep', 0) : n === 4 ? 200 : n === 5 ? L(5, '@network', 0) - 300 : 0, step = n === 4 ? 105 : 90;
      HR.slice(1).forEach(function (h, i) { var id = 'b11' + i, seen = h <= to[n]; if (!mv || !seen || h <= from) k.see(id, seen); else { var at = u + (h - from) * step; k.fly(id, mv, [[0, [0, 0], 0, 'steps(1,end)'], [at, [0, 0], 1], [at + 20, [0, 0], 1]]); } }); }) };
  };

  // step 12: two lost orders, and one number two times
  S[13] = function () {
    var s = '', T, F = '$ tail -n 3 /data/orders.txt';
    s += NA.ph({ on: 0, now: ['2@order'] }) + NA.page('book', { on: 0, off: '4@laura', now: [] }) + NA.page('paid', { on: 4, now: [], wait: '@laura' });
    s += NA.res({ on: 0, now: [] }) + NA.mem('p12', { on: 0, now: ['1@address'] }, 0, O1, '8 h left', .333, 'bad') + NA.ns({ on: 0, now: [] }) + NA.rec({ on: 0, now: [] }, 0, N8, '1 day', 'ok') + NA.rack({ on: 0, now: ['1@answered', '2@shop', '6@healthy'] }, M.OLD, 'Old server', O1) + NA.rack({ on: 0, now: [] }, M.NEW, 'New server', N8) + NA.wire({ on: 0 }, M, 'ask') + NA.wire({ on: 0 }, M, 'old', NA.RED);
    T = NA.tt(96, 424, 700, 214, 'old server', { on: 3, now: ['3@tail'], wait: 0 }); s += T.s + T.idle(0, { on: 3, off: '3@tail' }) + T.l(0, F, { on: 3, now: ['3@tail'], wait: '@tail' }) + [['3118 18:47 Clara  A_Garden_in_May     15.50', []], ['3119 21:32 ' + 'Omar   Maps_of_the_North   24.00', ['4@omar']], ['3120 08:10 Laura  The_Blue_Harbour    18.00', ['4@laura', '5@thirty']]].map(function (q, i) { return T.l(i + 1, q[0], { on: 3, now: q[1], wait: '@shows' }); }).join('');
    s += part('<g class="own"><path d="M108,' + (T.y(2) - 18) + ' H650" stroke="#E9CF5E" stroke-width="2.400" stroke-dasharray="8 6"/><rect x="658" y="' + (T.y(2) - 49) + '" width="126" height="31" rx="8" fill="#E9CF5E"/></g><text x="721" y="' + (T.y(2) - 26) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#1F2A44">19:00 move</text>', KP({ on: 4, now: [], wait: '@move' }));
    s += NA.chip(820, 424, 364, 'no', 'Two orders after the move', { on: 4, off: 6, now: ['4@two'], wait: '@two' });
    s += SH(820, 496, 364, 142, text(844, 532, 'Order 3120, two times', B) + NA.mono(844, 574, 'old: 08:10 Laura', 21) + NA.mono(844, 612, 'new: 08:03 Paul', 21), { on: 5, off: 6, now: ['5@twenty', '5@two#2'], wait: '@thirty' }, 1);
    s += SH(820, 424, 364, 100, k.known('alarm', 866, 474, 56, { c: '#B4553F' }) + text(908, 465, 'An error is loud', B) + text(908, 498, 'Somebody looks', { c: 'k' }), { on: 6, now: ['6@error', '6@somebody'], wait: '@error' }) + SH(820, 538, 364, 100, k.known('node', 866, 588, 56) + text(908, 579, 'A healthy old server', B) + text(908, 612, 'Silent: nobody looks', { c: 'k' }), { on: 6, now: ['6@silent'], wait: '@healthy' });
    s += [0, 1].map(function (i) { return NA.thing('z12' + i, NA.slip(.9, NA.RED)); }).join('');
    var w = NA.way(M, 'old').go; return { s: s, dy: 0, go: G(6, function (n, mv) { NA.go('z120', mv && (n === 1 || n === 2 || n === 4), n === 1 ? [[L(1, '@answered', 0) - 500, w, 900]] : n === 2 ? [[L(2, '@took', 0), w, 700], [L(2, '@took', 0) + 1000, w, 700]] : [[n === 4 ? L(4, '@omar', 0) : 0, w, 700]]); NA.go('z121', mv && n === 4, [[n === 4 ? L(4, '@laura', 0) : 0, w, 700]]); NA.run('p12', false, 0, 0, .333, .333, M.RS[2], .333); }) };
  };
})();
