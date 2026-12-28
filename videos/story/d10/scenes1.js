/* Steps 2 to 4: Sam looks for the order of Laura; then the comparison: a street with two houses, the address book of the town, the note of a friend and the letter. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, label = k.label, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = NA.E, G = NA.each, T20 = NA.T20, SH = NA.sheet;

  // step 2: the order is not on the new server, and the shop is healthy
  S[2] = function () {
    var s = '', RX = 620, RW = 564, T, o7 = function (o) { return Object.assign({ off: 7 }, o); };
    s += t.who('Sam', 146, 190, 1.0, { on: 0, off: 7, now: ['1@sam', '6@he'] }) + k.duo(236, 116, 360, 'Sam, engineer', 'Moved the shop at 19:00', { on: 0, off: 7, now: ['1@engineer'] }, C.BLUE[1], {}, { on: 1, off: 7, wait: '@seven' });
    s += NA.rack({ on: 0, off: '6@opens', now: [] }, [RX, 104, RW, 146], 'Old server', '', { plain: 1 }) + NA.rack({ on: 0, off: '6@opens', now: ['4@new'] }, [RX, 268, RW, 140], 'New server', '', { plain: 1 });
    s += part('<g id="m2">' + k.known('bookshop', RX + 70, 188, 54) + text(RX + 112, 196, 'The Bookshop', { s: 'font-size:26px;font-weight:700' }) + '</g>', KP({ on: 0, off: '6@opens', now: ['1@shop'] }));
    s += SH(96, 262, 500, 146, k.known('person', 142, 310, 54) + text(184, 303, 'The support team, 10:00', B), { on: 2, off: 7, now: ['2@support'], wait: '@ten' }) + t.txt(184, 338, 'Laura: when does my book come?', { on: 3, off: 7, wait: '@asks' }, { s: 'font-size:22px' }) + t.txt(184, 384, 'Order 3120', { on: 3, off: 7, wait: '@number' }, { s: 'font-size:26px;font-weight:700' });
    T = NA.tt(96, 432, 740, 206, 'new server', { on: 4, off: 7, now: [], wait: 0 }); s += T.s;
    s += T.l(0, '$ tail -n 3 /data/orders.txt', { on: 4, off: 7, now: ['4@reads'], wait: 0 }) + ['3118 18:47 Clara  A_Garden_in_May     15.50', '3119 20:15 Ida    Bread_at_Home       21.00', '3120 08:03 Paul   The_Night_Train     12.00'].map(function (q, i) { return T.l(i + 1, q, { on: 4, off: 7, now: i === 2 ? ['4@paul', '4@there'] : [], wait: '@orders' }); }).join('');
    s += NA.chip(860, 452, 324, 'person', '3120 is from Paul', { on: 4, off: 7, now: ['4@paul'], wait: '@paul' }) + NA.chip(860, 526, 324, 'no', 'No order from Laura', { on: 5, off: 7, now: ['5@laura'], wait: '@not' });
    // the shop on the laptop of Sam
    var by = 104; s += t.win(RX, by, RW, 304, 'www.bookshop.example', 'browser', { on: 6, off: 7, now: ['6@shop'], wait: '@opens' }) + part(NA.cover(RX + 34, by + 76, 136, 190) + text(RX + 204, by + 122, 'The Blue Harbour', { s: 'font-size:28px;font-weight:700' }) + text(RX + 204, by + 164, '18.00', { s: 'font-size:26px;font-weight:600' }) + '<g class="own"><rect x="' + (RX + 204) + '" y="' + (by + 190) + '" width="130" height="48" rx="24" fill="#2E5FB4"/></g>' + text(RX + 269, by + 222, 'Buy', { a: 'middle', s: 'font-size:23px;font-weight:650;fill:#fff' }), KP({ on: 6, off: 7, now: [], wait: '@opens' }));
    s += part(k.tick(RX + 380, by + 214) + text(RX + 404, by + 222, 'All is well', B), KP({ on: 6, off: 7, now: ['6@well'], wait: '@well' }));
    // the same name, two places
    var P7 = [110, 104, 200, 420], N7 = [730, 474, 444, 150];
    s += NA.ph({ on: 7, now: ['7@laura'], wait: 0 }, P7) + NA.page('book', { on: 7, now: [], wait: 0 }, P7) + part(label(210, 566, 'Laura'), KP({ on: 7, now: ['7@laura'], wait: 0 })) + t.laptop(800, 112, 310, { on: 7, now: ['7@sam'], wait: 0 }, NA.cover(830, 146, 86, 118) + text(940, 188, 'The Blue', { s: 'font-size:23px;font-weight:700' }) + text(940, 216, 'Harbour', { s: 'font-size:23px;font-weight:700' }) + text(940, 254, '18.00', { s: 'font-size:22px;font-weight:600' })) + part(label(955, 356, 'Sam'), KP({ on: 7, now: ['7@sam'], wait: 0 }));
    s += SH(380, 130, 350, 100, text(555, 168, 'The same name', { a: 'middle', c: 'k' }) + NA.mono(555, 206, NA.URL, 22, 0, 'middle', 600), { on: 7, now: ['7@name'], wait: '@name' });
    s += t.ar('M955,382 V452', [955, 466], { on: 7, now: [], wait: '@sam' }, NAVY, { a: 90 }) + NA.rack({ on: 7, now: [], wait: '@sam' }, N7, 'New server', '', { plain: 1 }) + part(k.known('bookshop', 800, 557, 58) + text(844, 566, 'His page comes from here', B), KP({ on: 7, now: [], wait: '@sam' }));
    s += t.ar('M322,400 H456', [470, 400], { on: 7, now: [], wait: '@how' }, NAVY) + part('<g class="own"><circle cx="532" cy="400" r="52" fill="#fff" stroke="#2E5FB4" stroke-width="5"/></g><text x="532" y="425" text-anchor="middle" style="font-size:72px;font-weight:700;fill:#2E5FB4">?</text>' + text(532, 496, 'A different place', { a: 'middle', s: 'font-weight:650' }), KP({ on: 7, now: ['7@different'], wait: '@how' }));
    return { s: s, dy: 0, go: G(7, function (n, mv) { if (!mv || n !== 1) k.fly('m2', false, [[0, [0, n >= 1 ? 160 : 0], 1]]); else { var u = L(1, '@moved', 0); k.fly('m2', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 1000, [0, 160], 1]]); } }) };
  };

  // ---- the street: the same places in steps 3 and 4
  var OX = 226, NX = 1054, HY = 384, YOU = { who: 'cu10' }, FR = { who: 'cu9' }, FY = 566, CX = 430, CW = 420;
  var street = function (now) { return NA.house(OX, HY, 'blue', { on: 0, now: now.old || [] }) + NA.house(NX, HY, 'teal', { on: 0, now: now['new'] || [] }) + NA.sign(118, 560, 20, { on: 0, now: now.old || [] }) + NA.sign(1162, 560, 80, { on: 0, now: now['new'] || [] }, '#3E7F80'); };
  var row = function (y, a, b, o, c, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (CX + 14) + '" y="' + (y - 32) + '" width="' + (CW - 28) + '" height="50" rx="9"/>' + text(CX + 28, y + 2, a, { s: 'font-size:26px;font-weight:600' }) + text(CX + CW - 28, y + 2, b, { a: 'end', s: 'font-size:28px;font-weight:700' + (c ? ';fill:' + c : '') }), KP(o)); };
  var card = function (h, sign, head, o) { return SH(CX, 104, CW, h, k.known(sign, CX + 38, 136, 40) + text(CX + 70, 145, head, { s: 'font-size:25px;font-weight:700' }) + '<path class="rule" d="M' + (CX + 24) + ',168 H' + (CX + CW - 24) + '"/>', o); };
  var stand = function (o) { return part('<g transform="translate(656 560) scale(1.7)">' + PRO.shadow(0, 0, -18, 18, -13, 13) + PRO.box(0, 0, -16, 16, -11, 11, 0, 38, { t: '#EADCC8', l: '#F4F1EB', r: '#DDD8CF' }) + '</g>' + k.draw('PhoneBook', 656, 560 - 38 * 1.7, 1.7, {}), KP(o)); };
  var letter = NA.env(.95);

  // step 3
  S[3] = function () {
    var s = street({ 'new': ['2@house', '5@house'] }) + stand({ on: 0, now: ['1@book', '3@book', '4@book'] });
    s += NA.man('y3', YOU, 340, FY, { on: 0, now: ['1@you'] }, 'You');
    s += '<g>' + part('<g id="x3">' + k.draw('MoveBox', 384, FY + 4, 1.15, {}) + '</g>', KP({ on: 0, off: 5, now: [] })) + '</g>';
    s += card(118, 'document', 'Address book of the town', { on: 1, off: 5, now: ['1@book', '4@book'], wait: '@address' }) + row(200, 'You', 'House 20', { on: 1, off: '1@change', now: [], wait: '@address' }) + row(200, 'You', 'House 80', { on: 1, off: 5, now: ['1@line', '2@finds'], wait: '@change' }, '#1F5B3E');
    s += NA.man('f3', FR, 560, FY, { on: 2, now: ['2@friend', '3@she', '5@she'], wait: 0 }, 'Your friend');
    // the note, and how long it is good
    s += part(NA.hl([CX, 236, CW, 168], 12) + '<g class="own"><rect x="' + CX + '" y="236" width="' + CW + '" height="168" rx="10" fill="#FFFDF4" stroke="#C9B98A" stroke-width="1.800" filter="url(#lift)"/></g>' + text(CX + 28, 274, 'Her note', { s: 'font-size:25px;font-weight:700' }) + text(CX + 28, 322, 'You', { s: 'font-size:26px;font-weight:600' }) + text(CX + CW - 28, 322, 'House 80', { a: 'end', s: 'font-size:28px;font-weight:700' }), KP({ on: 3, now: ['3@note'], wait: '@writes' }));
    s += part(k.known('clock10', CX + 46, 370, 38) + text(CX + 76, 378, 'Good for one day', { s: 'font-weight:650' }), KP({ on: 4, now: ['4@day'], wait: '@one' }));
    // the letter with the door, and the doors of the house
    s += SH(CX, 104, CW, 118, '<g transform="translate(' + (CX + 62) + ' 163)">' + NA.env(1.3) + '</g>' + text(CX + 126, 152, 'Your letter: House 80', { s: 'font-size:25px;font-weight:700' }), { on: 5, now: ['5@letter'], wait: 0 }) + t.txt(CX + 126, 192, 'Door 4', { on: 5, wait: '@door' }, { s: 'font-size:27px;font-weight:700;fill:#2E5FB4' });
    s += SH(744, 452, 212, 146, [1, 2, 3, 4, 5, 6].map(function (n, i) { var x = 760 + i % 3 * 62, y = 464 + Math.floor(i / 3) * 62; return '<g class="own"><rect x="' + x + '" y="' + y + '" width="54" height="56" rx="6" fill="#DCE6F6" stroke="#5F7FB4" stroke-width="1.600"/><circle cx="' + (x + 45) + '" cy="' + (y + 40) + '" r="2.600" fill="#5F7FB4"/></g>' + text(x + 27, y + 31, n, { a: 'middle', s: 'font-size:22px;font-weight:700' }); }).join(''), { on: 5, now: ['5@live'], wait: '@many' }) + part('<g class="own"><rect x="760" y="526" width="54" height="56" rx="6" fill="#2E5FB4" stroke="#1F3A78" stroke-width="1.600"/><circle cx="805" cy="566" r="2.600" fill="#fff"/></g>' + text(787, 557, '4', { a: 'middle', s: 'font-size:22px;font-weight:700;fill:#fff' }), KP({ on: 5, now: [], wait: '@number' }));
    return { s: s, dy: 0, go: G(5, function (n, mv) { var D = 660, end = [D, 0]; ['y3', 'x3'].forEach(function (id) { if (!mv || n !== 1) k.fly(id, false, [[0, n >= 1 ? end : [0, 0], 1]]); else { var u = L(1, '@move', 0); k.fly(id, mv, [[0, [0, 0], 1], [u, [0, 0], 1, 'cubic-bezier(.4,0,.4,1)'], [u + 1500, end, 1]]); } }); }) };
  };

  // step 4
  S[4] = function () {
    var s = street({ old: ['2@house', '4@house'], 'new': ['4@new'] }) + NA.box(330, 566, { on: 0, now: ['2@box'] }) + NA.box(934, 566, { on: 0, now: ['4@new'] });
    s += NA.man('y4', YOU, 1036, FY, { on: 0, now: ['1@you', '4@you', '5@you'] }, 'You') + NA.man('f4', FR, 560, FY, { on: 0, now: ['1@friend', '3@she'] }, 'Your friend');
    s += part(NA.hl([CX, 104, CW, 176], 12) + '<g class="own"><rect x="' + CX + '" y="104" width="' + CW + '" height="176" rx="10" fill="#FFFDF4" stroke="#C9B98A" stroke-width="1.800" filter="url(#lift)"/></g>' + text(CX + 28, 144, 'Her note', { s: 'font-size:25px;font-weight:700' }), KP({ on: 1, off: 5, now: ['2@note'], wait: 0 })) + part(k.known('clock10', CX + 46, 244, 38) + text(CX + 76, 252, 'One hour before the move', { s: 'font-weight:600' }), KP({ on: 1, off: 5, now: ['1@hour'], wait: '@one' })) + row(196, 'You', 'House 20', { on: 2, off: 5, now: ['2@old'], wait: '@old' }, '#A03E28', 1);
    s += NA.thing('l4', letter) + NA.thing('r4', letter);
    s += part(k.bubble(560, 372, 'All is well', 560), KP({ on: 3, off: 4, now: ['3@well'], wait: '@thinks' })) + t.tag('No letter', 924, 610, { on: 3, off: 4, now: [], wait: '@not' }) + t.tag('The letter stays here', 330, 604, { on: 2, off: 4, now: ['2@stays'], wait: '@stays' });
    s += part('<g id="c4">' + k.halo(0, 0, 44, 20) + k.draw('Courier', 0, 0, 1.65, { pose: 'stand' }) + label(0, 38, 'The post') + '</g>', KP({ on: 4, off: 5, now: ['4@post'], wait: 0 })) + NA.chip(CX, 300, CW, 'ok', 'The post brings it to house 80', { on: 4, off: 5, now: ['4@bring'], wait: '@bring' });
    // the call, and the note in a computer that nobody can call
    s += part(k.bubble(836, 372, 'I live in house 80 now', 1000), KP({ on: 5, now: ['5@call'], wait: '@call' }));
    s += part(k.draw('PaperBin', 666, FY, 2, {}), KP({ on: 5, off: '5@end', now: [], wait: 0 })) + part(k.draw('PaperBin', 666, FY, 2, { full: 1 }), KP({ on: 5, now: [], wait: '@end' })) + NA.thing('p4', '<g class="own"><rect x="-19" y="-22" width="38" height="44" rx="4" fill="#fff" stroke="#5F7FB4" stroke-width="2.200"/><path d="M-11,-9 h22 M-11,1 h22 M-11,11 h13" stroke="#8EA3C6" stroke-width="2.600" stroke-linecap="round"/></g>');
    s += part('<g id="n4">' + NA.hl([CX, 104, CW, 186], 12) + '<rect class="sheet" x="' + CX + '" y="104" width="' + CW + '" height="186" rx="12"/>' + k.known('find', CX + 38, 138, 40) + text(CX + 70, 147, 'The note in a computer', { s: 'font-size:25px;font-weight:700' }) + text(CX + 28, 204, 'You', { s: 'font-size:26px;font-weight:600' }) + text(CX + CW - 28, 204, 'House 20', { a: 'end', s: 'font-size:28px;font-weight:700' }) + '<g class="own"><rect x="' + (CX + 28) + '" y="238" width="' + (CW - 56) + '" height="18" rx="9" fill="#E4E9F2"/><clipPath id="n4c"><rect x="' + (CX + 28) + '" y="238" width="' + (CW - 56) + '" height="18" rx="9"/></clipPath><g clip-path="url(#n4c)"><g id="n4b"><rect x="' + (CX + 28) + '" y="238" width="' + (CW - 56) + '" height="18" rx="9" fill="#5F7FB4"/></g></g></g></g>', KP({ on: 5, now: ['5@note'], wait: '@nobody' })) + t.txt(640, 322, 'Its time must end', { on: 5, wait: '@time' }, { a: 'middle', s: 'font-size:26px;font-weight:700' });
    return { s: s, dy: 0, go: G(5, function (n, mv) { var W = CW - 56, u;
      NA.go('l4', mv && n === 2, [[n === 2 ? L(2, '@goes', 0) : 0, 'M530,470 C480,400 390,400 330,474', 900]], 0); if (!mv && n >= 2 && n < 4) k.see('l4', 0);
      var A = [404, FY], Z = [860, FY]; if (n === 4) { u = L(4, '@bring', 0) - 200; k.fly('c4', mv, mv ? [[0, A, 1], [u, A, 1, 'cubic-bezier(.4,0,.4,1)'], [u + 1700, Z, 1]] : [[0, Z, 1]]); var a = [436, 478], z = [892, 478]; k.fly('r4', mv, mv ? [[0, a, 0], [u - 500, a, 0], [u - 300, a, 1], [u, a, 1, 'cubic-bezier(.4,0,.4,1)'], [u + 1700, z, 1], [u + 1900, z, 1, E], [u + 2300, [934, 474], 1], [u + 2500, [934, 474], 0]] : [[0, z, 0]]); } else k.see('r4', 0);
      NA.go('p4', mv && n === 5, [[n === 5 ? L(5, '@end', 0) - 500 : 0, 'M666,362 V500', 420]]);
      if (n === 5) { u = L(5, '@time', 0); k.fly('n4b', mv, mv ? [[0, [0, 0], 1], [L(5, '@computer', 0) - 500, [0, 0], 1, 'linear'], [u, [-W, 0], 1]] : [[0, [-W, 0], 1]]); } else k.fly('n4b', false, [[0, [0, 0], 1]]); }) };
  };
})();
