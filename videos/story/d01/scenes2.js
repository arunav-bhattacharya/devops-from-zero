/* Steps 5 to 8: production, a release, DevOps, a pipeline. At the foot of 5 to 7 stands the old line of time, to its scale. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D1, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, E = 'cubic-bezier(.45,0,.2,1)', C = k.COL;
  var MID = function (s) { return { a: 'middle', s: s || D.S22 }; };

  // step 5: the laptop shows the right price, production the wrong one; the word done goes to production
  S[5] = function () {
    var s = '', LX = 118, RX = 676, RW = 508;
    s += t.laptop(LX, 136, 400, { on: 1, wait: '@laptop', now: ['1@laptop', '3@laptop'] }) + t.txt(LX + 200, 120, 'The laptop of Olivia', { on: 1, wait: '@laptop' }, MID(t.bold));
    s += D.page(LX + 46, 162, 308, 188, { on: 1, wait: '@laptop', now: [] }) + D.price(LX + 46, 162, 188, '€20', { on: 1, off: '3@twenty', wait: '@laptop', now: [] }) + D.price(LX + 46, 162, 188, '€20', { on: 3, wait: '@twenty', now: ['3@twenty'] }, 'good');
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="97" width="' + (RW + 14) + '" height="310" rx="22"/><g transform="translate(' + RX + ' 104)">' + k.rack(RW, 296, '', 'Production') + '</g>', KP({ on: 2, wait: '@production', now: ['2@live', '5@production'] }));
    s += D.page(RX + 84, 176, 340, 200, { on: 2, wait: '@shop', now: ['2@shop'] }) + D.price(RX + 84, 176, 200, '€25', { on: 2, off: '4@still', wait: '@shop', now: [] }) + D.price(RX + 84, 176, 200, '€25', { on: 4, wait: '@still', now: ['4@twenty'] }, 'bad');
    s += D.crowd(RX + 100, 512, 4, 102, 1.04, { on: 2, wait: '@customers', now: ['2@customers'] }) + t.txt(RX + 254, 586, 'The customers use this shop now', { on: 2, wait: '@use' }, MID(D.S22));
    s += [0, 1, 2, 3].map(function (i) { return t.ar('M' + (RX + 100 + i * 102) + ',458 V424', [RX + 100 + i * 102, 412], { on: 2, wait: '@use', now: [] }, '#5A7FC0', { a: -90, w: 3 }); }).join('');
    // the way of the customers to the laptop ends at a wall
    s += part(D.wall(560, 108, 34, 420, 0, 0), KP({ on: 3, wait: '@no', now: [] })) + t.ar('M' + (RX + 44) + ',506 H612', [600, 506], { on: 3, wait: '@no', now: [] }, D.BAD, { a: 180, w: 3.4, k: 1.3 }) + part(k.label(LX + 200, 470, 'No customer can see it'), { on: 3, wait: '@see', now: ['3@see'] });
    // done
    s += part('<g id="p5d">' + D.pill(0, 0, 'Done', D.GOOD, { on: 0 }, { mid: 1, z: 28 }) + '</g>', KP({ on: 1, off: '6@customers', wait: '@laptop', now: ['6@done'] })) + D.pill(RX + 254, 602, 'Done: only when it is live', D.WORK, { on: 6, wait: '@customers', now: [] }, { mid: 1, z: 24 });
    s += D.pill(RX + 254, 602, 'Complete only when it runs here', D.WORK, { on: 5, off: 6, wait: '@complete', now: ['5@complete'] }, { mid: 1, z: 22 });
    return { s: s, go: D.each(6, function (n, mv) { D.path('p5d', n, mv, [LX + 200, 540], 1, [[6, '@done', [RX + 254, 602], 1, 1100]]); }) };
  };

  // step 6: forty boxes before the closed hatch, one frame around them, and which one did it
  S[6] = function () {
    var s = '', G = 60, H = 46, X = 104, Y = 226, WX = 690, HY = 262, HH = 150, P = 21, i, xy = function (j) { return [X + (j % 8) * (G + 5), Y + Math.floor(j / 8) * (H + 6)]; }, W8 = 8 * (G + 5) - 5, H5 = 5 * (H + 6) - 6, SX = 824;
    s += part(D.wall(WX, 98, 54, 470, HY, HH) + D.shut('sh6', WX, 54, HY, HH), KP({ on: 1, wait: 0, now: [] }));
    s += k.duoI('schedule', SX, 98, 360, 'The release', 'One time in a month', { on: 2, wait: '@month', now: ['2@month'], off: '4@imagine' }, { c: 'k' });
    s += D.page(SX, 212, 360, 218, { on: 1, wait: '@customers', now: ['1@customers'] }) + D.crowd(SX + 74, 500, 3, 104, 1, { on: 1, wait: '@customers', now: [] });
    // the boxes: they come one after the other, then they go through, and pale places stay
    s += '<defs><clipPath id="c6"><rect x="0" y="90" width="' + (WX + 27) + '" height="520"/></clipPath></defs>';
    var set = '', pale = ''; for (i = 0; i < 40; i++) { var q = xy(i); set += part(D.box(q[0], q[1], G, H, '', i === P ? 'fix' : ''), KP({ on: 1, wait: L(1, '@set', 0) + i * 42, now: i === P ? ['3@price'] : [] })); pale += D.box(q[0], q[1], G, H, '', 'pale'); }
    s += part(pale, KP({ on: 4, wait: '@fails', off: 6, now: [] })) + '<g clip-path="url(#c6)"><g id="g6">' + set + '</g></g>';
    s += part('<rect x="' + (X - 9) + '" y="' + (Y - 9) + '" width="' + (W8 + 18) + '" height="' + (H5 + 18) + '" rx="14" fill="none" class="own" stroke="#2F6FD8" stroke-width="4"/>', KP({ on: 1, wait: '@release', off: 6, now: [] })) + D.pill(X - 9, Y - 74, 'A release', '#2F6FD8', { on: 1, wait: '@release', off: 6, now: ['1@release'] });
    var pq = xy(P); s += t.txt(X + W8 + 8, Y - 28, '40 changes', { on: 2, wait: '@changes', off: 6 }, { a: 'end', s: 'font-size:26px;font-weight:700' });
    s += part(k.label(pq[0] + 30, Y + H5 + 40, 'The price fix: 1 of 40', [pq[0] + 30, pq[1] + H]), { on: 3, off: 4, wait: '@price', now: ['3@one'] });
    s += part('<rect class="own" x="' + SX + '" y="258" width="360" height="172" rx="10" fill="#FBE7E1"/>' + k.xmark(SX + 180, 314) + text(SX + 180, 372, 'The shop fails', { a: 'middle', s: 'font-size:28px;' + D.RED }), KP({ on: 4, wait: '@fails', off: 7, now: [] }));
    s += part(D.big(X + W8 / 2, Y + 176, '?', 150, '#A03E28', 'middle'), KP({ on: 4, wait: '@which', off: 6, now: [] }));
    s += part(k.label(X + W8 / 2, Y + H5 + 40, 'Which of the 40 did it?'), { on: 4, wait: '@which', off: 6, now: ['4@which'] });
    s += k.duoI('schedule', SX, 98, 360, 'The next release', 'Later', { on: 5, wait: '@next', off: 7, now: ['5@later'] }, { s: D.RED }, { on: 5, wait: '@later', off: 7 });
    // the next pile is larger
    var big = ''; for (i = 0; i < 56; i++) { var b = i % 8, r = Math.floor(i / 8); big += part(D.box(X + b * (G + 5), Y + H5 - H - r * (H + 6), G, H, '', ''), KP({ on: 6, off: '7@one', wait: L(6, '@next', 0) + r * 130, now: [] })); }
    s += big + D.pill(X + W8 / 2, Y + H5 + 22, 'Larger pile, larger risk', D.BAD, { on: 6, off: '7@one', wait: '@risk', now: ['6@risk'] }, { mid: 1 });
    // one box alone
    s += part('<g id="o6">' + D.box(-60, -52, 120, 104, 'Fix', 'good') + '</g>', KP({ on: 7, wait: '@one', now: [] }));
    s += D.price(SX, 212, 218, '€20', { on: 7, wait: '@change', now: [] }, 'good') + D.pill(X + W8 / 2, 200, 'One possible cause', D.GOOD, { on: 7, wait: '@cause', now: ['7@cause'] }, { mid: 1, z: 28 });
    s += D.strip('t6', 588, { on: 2, wait: '@month', off: 7 }) + t.txt(96, 637, 'Example numbers', { on: 2, wait: '@changes' }, { c: 'k', s: 'font-size:20px' });
    return { s: s, go: D.each(7, function (n, mv) {
      D.path('sh6', n, mv, [0, 0], 1, [[4, '@imagine', [0, -HH + 14], 1, 500], [5, '@search', [0, 0], 1, 500], [7, '@release', [0, -HH + 14], 1, 500]]);
      D.growTo('t6', 800 - 5 - 3 - 4, n, mv, 0, [[2, '@month', 1, 1200]]);
      D.path('g6', n, mv, [0, 0], 1, [[4, L(4, n === 4 ? '@imagine' : 0, 0) + 500, [640, 0], 1, 900]]);
      D.path('o6', n, mv, [X + 200, HY + 75], 1, [[7, '@change', [WX + 27, HY + 75], 1, 900]]);
    }) };
  };

  // step 7: two rooms and two good wishes, then one room
  S[7] = function () {
    var s = '', Y = 98, H = 356, F = 438, off = '3@takes', one = { on: 3, wait: '@takes' };
    s += D.room(96, Y, 512, H, 'Build', { on: 0, off: off, now: ['1@developers'] }) + D.room(672, Y, 512, H, 'Run', { on: 0, off: off, now: ['1@operations'] }) + D.room(96, Y, 1088, H, 'One team: build and run', Object.assign({ now: ['3@one'] }, one));
    s += part(D.wall(608, 90, 64, 372, 226, 130) + D.shut('sh7', 608, 64, 226, 130), KP({ on: 0, off: off, now: [] })) + part('<rect class="own" x="602" y="85" width="76" height="382" rx="9" fill="none" stroke="' + D.BAD + '" stroke-width="6"/>' + k.xmark(640, 180), KP({ on: 2, wait: '@wall', off: off, now: [] }));
    s += '<g id="p7a">' + D.person('Olivia', 352, F, 2.55, { on: 0, now: ['1@developers', '5@people'] }) + '</g><g id="p7b">' + D.person('cu15', 928, F, 2.55, { on: 0, now: ['1@operations'] }, 'stand', { nr: 1 }) + '</g>';
    s += D.pill(118, 170, 'Bring changes', D.GOOD, { on: 1, wait: '@bring', off: off, now: ['1@bring', '2@right'] }, { z: 22 }) + D.pill(1010, 170, 'Never fail', D.GOOD, { on: 1, wait: '@never', off: off, now: ['1@never', '2@right'] }, { z: 22 });
    s += D.page(808, 176, 320, 196, { on: 3, wait: '@shop', off: 6, now: ['3@shop', '5@shop'] }) + D.price(808, 176, 196, '€20', { on: 3, wait: '@shop', off: '5@fails', now: [] }, 0) + part('<rect class="own" x="808" y="222" width="320" height="150" rx="10" fill="#FBE7E1"/>' + k.xmark(968, 272) + text(968, 326, 'The shop fails', { a: 'middle', s: 'font-size:24px;' + D.RED }), KP({ on: 5, off: 6, wait: '@fails', now: [] }));
    // the phone on the common table
    s += part('<g class="own"><path d="M640,374 h150 v12 h-150 z M654,386 h10 v52 h-10 z M766,386 h10 v52 h-10 z" fill="#B9A58A"/></g>' + k.known('phone', 715, 334, 70) + '<path class="own" d="M668,308 q-12,24 0,48 M654,300 q-18,32 0,64 M762,308 q12,24 0,48 M776,300 q18,32 0,64" fill="none" stroke="' + D.BAD + '" stroke-width="4.500" stroke-linecap="round"/>', KP({ on: 5, wait: '@phone', off: 6, now: [] })) + part(k.label(715, 262, 'The phone call'), { on: 5, wait: '@phone', off: 6, now: ['5@phone'] });
    s += D.pill(804, 190, 'Small changes', D.GOOD, { on: 6, wait: '@small', now: ['6@small'] }, { z: 28 }) + D.pill(804, 274, 'Tests for each one', D.GOOD, { on: 6, wait: '@test', now: ['6@test'] }, { z: 28 });
    // the name
    s += D.pill(96, 486, 'Development', '#3F6B7A', { on: 4, wait: '@development', off: 7, now: ['4@development'] }, { z: 30 }) + part(D.big(344, 524, '+', 40, D.GREY, 'middle'), KP({ on: 4, wait: '@operations', off: 7, now: [] })) + D.pill(384, 486, 'Operations', '#7A5FB4', { on: 4, wait: '@operations', off: 7, now: ['4@operations'] }, { z: 30 }) + t.ar('M612,512 H716', [730, 512], { on: 4, wait: '@operations', off: 7, now: [] }, D.GREY, { w: 4, k: 1.5 }) + D.pill(760, 478, 'DevOps', '#1F4FA8', { on: 4, wait: '@operations+500', off: 7, now: [] }, { z: 44 });
    var w3 = 350; [['d1loop', 'DevOps', 'A way of work', '@way', 'ok'], ['tool', 'DevOps', 'Not a tool', '@tool', 'no'], ['d1badge', 'DevOps engineer', 'Not a job title', '@title', 'no']].forEach(function (q, i) { var x = 96 + i * 369; s += k.duoI(q[0], x, 480, w3, q[1], q[2], { on: 7, wait: q[3], now: ['7' + q[3]] }, { s: q[4] === 'ok' ? D.GRN : D.RED }) + part(q[4] === 'ok' ? k.tick(x + w3 - 30, 527) : k.xmark(x + w3 - 30, 527), KP({ on: 7, wait: q[3], now: [] })); });
    s += D.strip('t7', 606, { on: 2, wait: '@wall', off: '3@away' }) + t.txt(96, 627, 'The price fix', { on: 3, wait: '@away', now: [] }, { s: D.S22 }) + D.block(250, 606, 26, 26, D.WORK, '', '', { on: 3, wait: '@away', now: [] }) + t.txt(292, 627, 'No queue at a wall', { on: 3, wait: '@away' }, { s: 'font-size:22px;' + D.GRN });
    return { s: s, go: D.each(7, function (n, mv) { D.growTo('t7', 788, n, mv, 1, []); D.path('sh7', n, mv, [0, 0], 1, []); D.path('p7a', n, mv, [0, 0], 1, [[3, '@one', [-40, 0], 1, 900]]); D.path('p7b', n, mv, [0, 0], 1, [[3, '@one', [-396, 0], 1, 900]]); }) };
  };

  // ---- the belt with its four stations. y = the upper edge of the belt; the machines stand over it
  D.ST = [['Build', 'd1build', '#8A6B45'], ['Test', 'test', '#4F8A6A'], ['Package', 'package', '#94683F'], ['Deploy', 'd1deploy', '#5A66B8']];
  D.sx = function (i) { return 290 + i * 240; };
  D.belt = function (y, o) { var i, s = '<rect x="96" y="' + y + '" width="1088" height="30" rx="15" fill="#AEBBD2" stroke="#7F8EAA" stroke-width="1.600"/>'; for (i = 0; i < 37; i++) s += '<circle cx="' + (114 + i * 29.200) + '" cy="' + (y + 15) + '" r="8.500" fill="#F7FAFE" stroke="#7F8EAA" stroke-width="1.400"/>'; return part('<g class="own">' + s + '</g>', KP(o)); };
  // a machine: a gate over the belt with its sign, and an arm that points down to the box
  D.gate = function (i, y, o, f) { var x = D.sx(i), q = D.ST[i], c = f && f.c || q[2]; return part('<rect class="hl" x="' + (x - 96) + '" y="' + (y - 176) + '" width="192" height="100" rx="20"/><g class="own"><path d="M' + (x - 78) + ',' + (y - 84) + ' h14 v84 h-14 z M' + (x + 64) + ',' + (y - 84) + ' h14 v84 h-14 z" fill="#C3CEE0" stroke="#8D9BB5" stroke-width="1.200"/><rect x="' + (x - 90) + '" y="' + (y - 170) + '" width="180" height="88" rx="15" fill="' + k.twoTone(c) + '"/><path d="M' + (x - 7) + ',' + (y - 82) + ' h14 v14 h10 v7 h-34 v-7 h10 z" fill="#5B6880"/></g>' + k.known(q[1], x - 54, y - 126, 46, { c: c }) + '<text class="own" x="' + (x - 22) + '" y="' + (y - 118) + '" style="font-size:25px;font-weight:650;fill:#fff">' + q[0] + '</text>', KP(o)); };

  // step 8: the second fix, and the machine that carries it
  S[8] = function () {
    var s = '', Y = 478, bx = D.box(-52, -48, 104, 46, 'Fix', 'fix'), top = { on: 1, wait: 0, off: 4 };
    s += k.duoI('schedule', 96, 100, 372, 'Some months later', 'Friday, 9:00', { on: 1, wait: '@months', now: ['1@months', '3@nine'] }, { c: 'k' }, { on: 3, wait: '@friday' }) + t.txt(190, 173, 'A wrong price again', { on: 1, wait: '@price', off: '3@friday' }, { s: D.RED });
    s += D.page(96, 228, 440, 268, { on: 1, wait: '@price', off: 4, now: ['1@price'] }) + D.price(96, 228, 268, '€25', { on: 1, wait: '@five', off: 4, now: ['1@five'] }, 'bad') + t.txt(282, 454, 'in place of €20', { on: 1, wait: '@high', off: 4 }, { c: 'k' });
    s += D.card(610, 228, 290, 268, k.known('d1gift', 755, 316, 104) + text(755, 412, 'Gift wrap', { a: 'middle', s: 'font-size:28px;font-weight:650' }) + text(755, 456, '+ €5 on each book', { a: 'middle', s: 'font-size:24px;' + D.RED }), { on: 2, wait: '@gift', off: 4, now: ['2@gift'] }, 1) + t.ar('M600,362 H562', [548, 362], { on: 2, wait: '@adds', off: 4, now: [] }, D.BAD, { a: 180, w: 4, k: 1.500 });
    s += '<g id="p8o">' + D.person('Olivia', 1030, 496, 3.7, { on: 3, wait: 0, off: 4, now: ['3@olivia'] }, 'type') + '</g>';
    s += part('<g id="b8">' + D.box(-48, -56, 96, 58, 'Fix', 'fix') + '</g>', KP({ on: 3, wait: '@sends', now: ['3@fix'] }));
    s += D.pill(610, 520, 'No person carries it from here', D.WORK, { on: 3, off: 4, wait: '@person', now: ['3@person'] }, { z: 24 });
    // the belt
    s += D.belt(Y, { on: 4, wait: 0, now: [] }) + D.pill(492, 124, 'A pipeline', '#4A69B8', { on: 4, off: 7, wait: '@pipeline', now: ['4@pipeline'] }, { icon: 'pipeline', z: 30 }) + t.txt(730, 156, 'The same steps, the same order', { on: 4, off: 7, wait: '@same' }, { s: 'font-size:24px;font-weight:600' });
    var w4 = ['@builds', '@tests', '@packs', '@brings']; D.ST.forEach(function (q, i) { s += D.gate(i, Y, { on: 4, wait: L(4, '@fixed', 0) + i * 420, now: ['5' + w4[i], '6@machine'], off: i === 1 ? 7 : 99 }); });
    s += part('<g class="own"><rect x="' + (D.sx(1) - 90) + '" y="' + (Y - 170) + '" width="180" height="88" rx="15" fill="#FBEAE4" stroke="' + D.BAD + '" stroke-width="2.500" stroke-dasharray="9 7"/></g>' + text(D.sx(1), Y - 118, 'Forgotten', { a: 'middle', s: 'font-size:25px;' + D.RED }), KP({ on: 7, wait: '@forgets', now: [] }));
    s += D.crowd(1149, Y - 42, 1, 0, .76, { on: 5, wait: '@customers', now: ['5@customers'] });
    s += k.duoI('person', 96, 542, 530, 'A person', 'Decides what must change', { on: 6, wait: '@person', off: 7, now: ['6@decides'] }, { c: 'k' }) + k.duoI('pipeline', 654, 542, 530, 'The machine', 'Does the steps that never change', { on: 6, wait: '@machine', off: 7, now: ['6@always'] }, { c: 'k' });
    s += k.duoI('person', 96, 542, 1088, 'By hand, on a bad day', 'One step is forgotten', { on: 7, wait: '@person', now: ['7@forgets'] }, { s: D.RED }, { on: 7, wait: '@forgets' });
    var pt = function (i) { return [D.sx(i), Y - 2]; };
    return { s: s, go: D.each(7, function (n, mv) { D.path('b8', n, mv, [1030, 400], 0, [[3, '@sends', [1126, 400], 1, 700], [4, '@goes', [150, Y - 2], 1, 60], [5, '@builds', pt(0), 1, 500], [5, '@tests', pt(1), 1, 600], [5, '@packs', pt(2), 1, 600], [5, '@brings', pt(3), 1, 600], [7, 0, [150, Y - 2], 1, 60], [7, '@forgets', pt(2), 1, 1300]]); }) };
  };
})();
