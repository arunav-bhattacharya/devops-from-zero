/* Steps 5 to 8: the fridge at work, the fridge beside the bill, the platform team, the golden path. */
(function () {
  var k = KIT, S = k.S, t = k.work, L = k.when, Z = k.d67, O = Z.O, C = Z.C, tx = Z.tx, mn = Z.mn, INK = '#1F2A44', GOLD = '#C2963C';
  var BC = ['#6F93B8', '#B58A9C', '#A9A08E', '#9BA7A0', '#A99F95'];

  S[5] = function () {
    var s = '', FX = 430, FY = 96, FW = 300, FH = 540, sh = function (n) { return Z.shelf(FY, FH, n); }, i, BW = 116, BH = 62, bx = [FX + 26, FX + 158], man = function (who, x, name, o) { return Z.p(k.halo(x, 582, 60, 26) + k.draw('Figure', x, 582, 3.3, Object.assign({ pose: 'stand' }, Z.WHO[who][1])) + (name ? k.label(x, 624, name) : ''), o); };
    s += Z.p(Z.win('w5', 100, 108, 170, 130), O(0, 0));
    s += Z.p(Z.fridge(FX, FY, FW, FH), O(0, 0, { n: ['1@fridge'] }));
    // the boxes: Tom, Lena, and three with no name
    s += Z.p(Z.box(bx[1], sh(1) - BH, BW, BH, 'Lena', BC[1]), O(1, '@everybody+150', { off: 4 })) + Z.p(Z.box(bx[1], sh(1) - BH, BW, BH, 'Omar', BC[0]), O(4, '@months'));      // a box with a name goes home, and the next one comes
    [[0, 2, BC[2]], [1, 2, BC[3]], [0, 3, BC[4]]].forEach(function (q, j) { s += Z.p(Z.box(bx[q[0]], sh(q[1]) - BH, BW, BH, '', q[2]), O(1, '@everybody+' + (300 + j * 150))); });
    s += Z.p('<g id="p5t">' + k.halo(200, 582, 60, 26) + k.draw('Figure', 200, 582, 3.7, Object.assign({ pose: 'stand' }, Z.WHO.tom[1])) + k.label(200, 624, 'Tom') + '</g>', O(2, '@evening', { off: 3 }));
    s += Z.p('<g id="b5t">' + Z.box(bx[0], sh(1) - BH, BW, BH, 'Tom', BC[0]) + '</g>', O(1, '@everybody'));      // after Tom, so the box lies in front of him
    s += Z.word(930, 180, 'A name', 'ok', O(2, '@name', { off: 3 }), 30) + Z.word(930, 250, 'An owner', 'ok', O(2, '@owner', { off: 3 }), 30);
    // nobody
    s += man('grace', 150, 'A colleague', O(3, '@person', { off: 4 })) + man('max', 330, 'A colleague', O(3, '@person', { off: 4 })) + Z.word(150, 270, 'Not mine', 'sand', O(3, '@belongs', { off: 4 }), 23) + Z.word(330, 270, 'Not mine', 'sand', O(3, '@somebody', { off: 4 }), 23);
    s += Z.word(970, 180, 'No name', 'bad', O(3, 0, { off: 5 }), 30) + Z.word(970, 250, 'It stays there', 'bad', O(3, '@stays', { off: 5 }), 30);
    // some months
    s += Z.p(Z.R(100, 290, 220, 150, 14, '#fff', '#8A9BB6', 2) + Z.R(100, 290, 220, 44, 14, '#C46A54') + Z.R(100, 316, 220, 18, 0, '#C46A54') + ['March', 'April', 'May', 'June'].map(function (m, j) { return '<g id="m5-' + j + '">' + tx(210, 402, m, 40, 'middle', 700) + '</g>'; }).join(''), O(4, 0, { off: 5 }));
    // the empty boxes
    for (i = 0; i < 3; i++) s += Z.p('<g>' + Z.box(926, 566 - i * 104, 256, 76, '', '#7FA0BE', { bare: 1 }) + Z.R(940, 582 - i * 104, 228, 46, 7, '#fff', '#8A9BB6', 1.8) + tx(952, 613 - i * 104, 'Name:', 23, 0, 700, C.MUT) + Z.ln('M1026,' + (617 - i * 104) + ' H1156', '#8A9BB6', 2) + '</g>', O(5, '@empty+' + i * 160, { n: i === 2 ? ['5@field', '6@asks'] : [] }));
    s += man('zoe', 850, 'A colleague', O(5, '@somebody', { off: 6 }));
    s += Z.p(tx(1032, 405, 'Nina', 26, 0, 750, C.OKT), O(6, '@name')) + Z.p(k.tick(1148, 397), O(6, '@name')) + man('nina', 850, 'Nina', O(6, 0, { off: 7 }));
    s += Z.word(1054, 290, 'Almost no work', 'ok', O(6, '@work', { off: 7 }), 26);
    // Friday
    s += Z.p(Z.R(FX + 24, FY + 14, 226, 108, 6, '#FFFDF6', '#B07C3A', 2.2) + '<circle class="own" cx="' + (FX + 137) + '" cy="' + (FY + 22) + '" r="6" fill="' + C.BAD + '"/>' + tx(FX + 137, FY + 62, 'No name:', 27, 'middle', 700) + tx(FX + 137, FY + 100, '3 boxes', 29, 'middle', 750, C.BADT), O(7, '@list', { n: [] })) + Z.word(185, 290, 'Friday', '', O(7, '@friday'), 28);
    [[0, 2], [1, 2], [0, 3]].forEach(function (q) { s += Z.p(Z.R(bx[q[0]] - 7, sh(q[1]) - BH - 12, BW + 14, BH + 18, 12, 'none', C.BAD, 4), O(7, '@these')); });
    return { s: s, dy: 0, go: Z.each(7, function (n, mv) {
      var a = L(2, '@takes', 0); if (n === 2) { Z.go('b5t', mv, [[0, [0, 0]], [a, [0, 0]], [a + 700, [-280, 90]], [a + 750, [-280, 90]], [a + 1500, [-330, 90], 0]]); Z.go('p5t', mv, [[0, [0, 0]], [a + 750, [0, 0]], [a + 1500, [-50, 0], 0]]); } else { k.see('b5t', n < 2); k.see('p5t', n === 2); }
      // day and night
      var K = []; if (mv && n === 2) K = [[L(2, '@evening', 0), 'n']]; if (mv && n === 3) K = [[100, 'd']]; if (mv && n === 4) [0, 1, 2, 3, 4, 5].forEach(function (i) { K.push([200 + i * 330, i % 2 ? 'd' : 'n']); });
      Z.pick('w5-', ['d', 'n'], mv, n === 3 ? 'n' : 'd', K); if (!mv) Z.pick('w5-', ['d', 'n'], false, n === 2 ? 'n' : 'd', []);
      Z.pick('m5-', [0, 1, 2, 3], mv, mv && n === 4 ? 0 : n < 4 ? 0 : 3, mv && n === 4 ? [[600, 1], [1200, 2], [1800, 3]] : []);
    }) };
  };

  S[6] = function () {
    var s = '', FX = 96, FY = 96, FW = 300, FH = 540, sh = function (n) { return Z.shelf(FY, FH, n); }, BW = 116, BH = 62, bx = [FX + 26, FX + 158], CX = 700, CW = 484;
    s += Z.p(Z.fridge(FX, FY, FW, FH), O(0, 0)) + Z.p(Z.R(FX + 24, FY + 14, 226, 108, 6, '#FFFDF6', '#B07C3A', 2.2) + tx(FX + 137, FY + 62, 'No name:', 27, 'middle', 700) + tx(FX + 137, FY + 100, '3 boxes', 29, 'middle', 750, C.BADT), O(0, 0));
    s += Z.p(Z.box(bx[1], sh(1) - BH, BW, BH, 'Omar', BC[0]) + Z.box(bx[0], sh(2) - BH, BW, BH, '', BC[2]) + Z.box(bx[1], sh(2) - BH, BW, BH, '', BC[3]) + Z.box(bx[0], sh(3) - BH, BW, BH, '', BC[4]), O(0, 0));
    [0, 1].forEach(function (i) { s += Z.p(Z.box(496, 580 - i * 82, 150, 52, '', '#7FA0BE', { bare: 1 }) + Z.R(504, 588 - i * 82, 134, 36, 6, '#fff', '#8A9BB6', 1.8) + tx(514, 614 - i * 82, 'Name:', 22, 0, 700, C.MUT), O(0, 0)); });
    // which thing is which
    var line = function (d, a, o) { return Z.p(Z.ln(d, '#4F8AEA', 3.4, '9 8') + Z.dotAt(a[0], a[1], '#4F8AEA', 9), o); };
    [['document', 'The report', 'The list on the door', 112, 4, '@report', 'M352,150 C470,150 560,150 ' + (CX - 6) + ',158', [352, 150]], ['cost', 'The cloud bill', 'The full fridge', 220, 1, '@bill', 'M470,268 C560,262 600,266 ' + (CX - 6) + ',266', [470, 268]], ['person', 'The team of an app', 'The name on the box', 328, 2, '@team', 'M374,336 C500,330 600,374 ' + (CX - 6) + ',374', [374, 336]], ['node', 'The forgotten test system', 'The box with no name', 436, 3, '@forgotten', 'M374,462 C500,462 600,482 ' + (CX - 6) + ',482', [374, 462]], ['source', 'A ready start for a service', 'The ready box', 544, 4, '@start', 'M646,590 H' + (CX - 6), [640, 590]]].forEach(function (q) {
      var o = O(q[4], q[5], { off: 5, h: 1 }); s += line(q[6], q[7], O(q[4], q[5], { off: 5 })) + Z.sheet(CX, q[3], CW, 94, k.known(q[0], CX + 50, q[3] + 47, 58, q[4] === 3 ? { state: 'dead' } : 0) + tx(CX + 94, q[3] + 41, q[1], 27, 0, 700) + tx(CX + 94, q[3] + 75, q[2], 22, 0, 600, C.MUT), o); });
    // the difference
    s += Z.sheet(CX, 112, CW, 210, Z.box(CX + 34, 188, 130, 74, '', BC[2]) + tx(CX + 200, 172, 'The old box', 27, 0, 700) + tx(CX + 200, 240, '$0', 54, 0, 750) + tx(CX + 284, 240, 'more', 28, 0, 650) + tx(CX + 200, 284, 'It costs nothing more', 23, 0, 600, C.MUT), O(5, '@old', { h: 1 }));
    s += Z.sheet(CX, 346, CW, 290, Z.rackAt(CX + 26, 384, 146, 116) + tx(CX + 200, 396, 'No owner', 27, 0, 700, C.BADT) + tx(CX + 200, 530, 'and more each hour', 25, 0, 650), O(6, '@computer', { h: 1 }), { c: '#FFF6F3', s: C.BAD }) + k.roll('r6', CX + 200, 480, ['$0.10', '$0.20', '$0.30', '$0.40', '$0.50', '$0.60'], 66, O(6, '@costs'), { a: 'start', c: C.BADT });
    s += Z.p(Z.power(CX + 66, 592, 28, 0) + tx(CX + 116, 601, 'until somebody switches it off', 25, 0, 650), O(6, '@until'));
    return { s: s, dy: 0, go: Z.each(6, function (n, mv) { var a = L(6, '@costs', 0); k.rollTo('r6', 6, mv && n === 6, n < 6 ? 0 : mv ? 0 : 5, mv && n === 6 ? [1, 2, 3, 4, 5].map(function (i) { return [a + i * 420, i]; }) : []); }) };
  };

  S[7] = function () {
    var s = '', LX = 96, i, fig = function (who, x, y, z, f) { return k.draw('Figure', x, y, z, Object.assign({ pose: 'stand' }, Z.WHO[who][1], f)); }, TOOLS = [['image', 'Image'], ['test', 'Checks'], ['cluster', 'Cluster files'], ['person', 'Team name']];
    // the four things, and an empty chair
    s += Z.sheet(96, 150, 520, 420, tx(124, 200, 'The same four things', 30, 0, 700), O(1, 0, { off: 2 })) + Z.four(124, 226, 464, '....', O(1, '@four', { off: 2 }), { H: 80 });
    s += Z.hole(700, 150, 484, 420, '', O(1, '@who', { off: 2 })) + Z.p(k.known('person', 942, 300, 120, { state: 'off' }) + tx(942, 430, 'Who makes them', 32, 'middle', 700) + tx(942, 474, 'one time for all?', 32, 'middle', 700), O(1, '@who', { off: 2 }));
    // the support team
    s += Z.room(96, 112, 520, 528, 'person', 'A support team', O(2, 0, { off: 6 }), { c: '#F7F9FC', s: '#8DA3C4' }) + Z.p(fig('jack', 176, 590, 3) + k.label(176, 624, 'You'), O(2, '@you', { off: 6 })) + Z.p(fig('alice', 540, 590, 3) + k.label(510, 624, 'Support'), O(2, '@support', { off: 6 }));
    var env = function (x, y, c) { return Z.R(x, y, 150, 34, 5, c ? '#FBF0DC' : '#fff', c ? '#B07C3A' : '#8DA3C4', 2) + Z.ln('M' + (x + 3) + ',' + (y + 3) + ' l72,15 l72,-15', c ? '#B07C3A' : '#8DA3C4', 2); };
    s += Z.word(330, 210, 'Please prepare a new service', '', O(2, '@please', { off: 6 }), 25);
    for (i = 0; i < 11; i++) s += Z.p(env(284, 566 - i * 23), O(3, '@eleven+' + i * 50, { off: 6 }));
    s += Z.p('<g id="e7">' + env(284, 566 - 11 * 23, 1) + '</g>', O(2, '@write', { off: 6 }));
    s += Z.p(k.known('schedule', 150, 276, 58) + tx(190, 287, '3 days', 32, 0, 750, C.BADT), O(3, '@three', { off: 6 }));
    // the table with ready tools
    s += Z.room(660, 112, 524, 528, 'tool', 'Ready tools', O(4, '@another', { off: 6, n: ['4@ready'] }), { c: '#F1F8F3', s: C.OK });
    [['olivia', 800, 'Olivia', '@platform'], ['victor', 922, 'A colleague', '@platform'], ['zoe', 1044, 'A colleague', '@platform']].forEach(function (q, j) { s += Z.p(fig(q[0], q[1], 540, 3.4), O(5, q[3], { off: 6 })); });
    s += Z.p(Z.R(704, 432, 436, 176, 6, '#EFE2CB', '#8C6A40', 1.8) + Z.R(690, 416, 464, 24, 8, '#D9BF98', '#8C6A40', 2), O(4, '@ready', { off: 6 }));
    TOOLS.forEach(function (q, j) { s += Z.p('<g id="' + (j === 1 ? 't7' : 't7' + j) + '">' + k.known(q[0], 748 + j * 116, 380, 66) + '</g>', O(4, '@ready+' + j * 90, { off: 5 })); });
    s += Z.p(k.known('person', 820, 540, 74, { c: '#8C5D3D' }) + tx(866, 550, 'You take it alone', 26, 0, 700, C.OKT), O(4, '@alone', { off: 5 }));
    s += Z.word(922, 494, 'Platform team', '', O(5, '@platform', { off: 6, h: 1 }), 34) + Z.t(922, 570, 'Customers: the other teams', O(5, '@customers', { off: 6 }), 25, 'middle', 650);
    // what it does
    s += Z.sheet(96, 112, 532, 528, tx(124, 162, 'Your job', 30, 0, 700), O(6, 0, { off: 7 })) + Z.p(tx(124, 226, 'Before', 24, 0, 600, C.MUT) + Z.R(124, 244, 476, 62, 12, '#DDE5F1', '#8DA3C4', 2) + Z.R(124, 244, 300, 62, 12, '#F0D9B5', '#B07C3A', 2) + tx(274, 283, 'Same four things', 24, 'middle', 650) + tx(512, 283, 'Your app', 24, 'middle', 650), O(6, '@job', { off: 7 }));
    s += Z.p(tx(124, 376, 'With ready tools', 24, 0, 600, C.MUT) + Z.R(124, 394, 236, 62, 12, '#DDF0E3', C.OK, 2) + Z.R(124, 394, 60, 62, 12, '#F0D9B5', '#B07C3A', 2) + tx(272, 433, 'Your app', 24, 'middle', 650), O(6, '@shorter', { off: 7 })) + Z.p(k.tick(142, 530) + tx(172, 540, 'Shorter', 32, 0, 750, C.OKT) + tx(124, 594, 'You still do your own part', 25, 0, 600, C.MUT), O(6, '@shorter', { off: 7 }));
    s += Z.p(k.halo(906, 580, 90, 34) + fig('olivia', 906, 580, 4.6) + k.label(906, 624, 'Olivia, platform team'), O(6, 0, { off: 7 }));
    // the danger
    s += Z.sheet(96, 112, 500, 528, tx(124, 162, 'The danger', 30, 0, 700, C.BADT) + k.known('tool', 346, 320, 170, { state: 'off' }) + tx(346, 480, 'A tool that nobody needs', 29, 'middle', 700) + tx(346, 530, 'No team takes it', 25, 'middle', 600, C.MUT), O(7, 0));
    s += Z.p(fig('olivia', 716, 560, 3.6) + k.label(716, 606, 'Olivia'), O(7, '@olivia')) + Z.p(fig('jack', 1010, 590, 2.5) + fig('grace', 1120, 590, 2.5) + k.label(1066, 624, 'A team'), O(7, '@teams')) + Z.word(790, 200, 'What takes long?', '', O(7, '@asks'), 30) + Z.sheet(850, 240, 334, 112, tx(876, 282, 'Our answer:', 23, 0, 600, C.MUT) + tx(876, 326, 'a new service', 32, 0, 750), O(7, '@long', { h: 1 }));
    return { s: s, dy: 0, go: Z.each(7, function (n, mv) { var a = L(2, '@write', 0), b = L(4, '@use', 0); if (n === 2) Z.go('e7', mv, [[0, [-90, 240], 0], [a, [-90, 240], 0], [a + 150, [-90, 240], 1], [a + 900, [0, 253], 1]]); else if (n === 3) { var c = L(3, '@eleven', 0); Z.go('e7', mv, [[0, [0, 253]], [c, [0, 253]], [c + 600, [0, 0]]]); } else k.fly('e7', false, [[0, [0, n < 2 ? 253 : 0], 1]]); if (n === 4) Z.go('t7', mv, [[0, [0, 0]], [b, [0, 0]], [b + 700, [-44, 104], 1], [b + 760, [-44, 104], 0]]); else k.fly('t7', false, [[0, [0, 0], 1]]); }) };
  };

  S[8] = function () {
    var s = '', AY = 440, A = [110, 1000], X = [330, 500, 670, 840], i;
    // the wish
    s += Z.p(k.draw('Figure', 200, 560, 3.8, Object.assign({ pose: 'stand' }, Z.WHO.jack[1])) + k.draw('Figure', 330, 560, 3.8, Object.assign({ pose: 'stand' }, Z.WHO.grace[1])) + k.label(265, 606, 'The teams'), O(1, 0, { off: 2 })) + Z.sheet(480, 220, 704, 230, k.known('restart', 580, 335, 100) + tx(662, 322, 'Again and again:', 30, 0, 600, C.MUT) + tx(662, 376, 'we start a new service', 38, 0, 750), O(1, '@again', { h: 1, off: 2 }));
    // from the left to the right
    var end = function (x, w, icon, a, b, o) { return Z.sheet(x, AY - 70, w, 140, k.known(icon, x + w / 2, AY - 26, 58) + tx(x + w / 2, AY + 32, a, 23, 'middle', 700) + (b ? tx(x + w / 2, AY + 58, b, 21, 'middle', 600, C.MUT) : ''), o); };
    s += end(96, 176, 'source', 'A new service', '', O(2, 0)) + end(1008, 176, 'cluster', 'It runs', 'in the cluster', O(2, 0));
    // the old way
    s += Z.p(Z.ln('M184,366 V270 C184,200 260,190 300,200 C350,214 330,280 390,286 M560,268 C640,250 600,170 690,170 C740,170 750,196 762,204 M940,244 C1000,262 1096,230 1096,300 V350', '#8896AE', 9) + '<path class="own" d="M1096,366 l-11,-18 h22 z" fill="#8896AE"/>', O(2, '@copies', { off: 7 }));
    s += Z.word(476, 280, 'No check', 'bad', O(2, '@check', { off: 7 }), 26) + Z.word(850, 222, 'No team name', 'bad', O(2, '@team', { off: 7 }), 26) + Z.t(640, 134, 'Today: a copy of an old project', O(2, '@old', { off: 7 }), 26, 'middle', 650, C.MUT);
    // the golden one
    s += Z.p(Z.ln('M280,' + AY + ' H996', GOLD, 14), O(3, '@way'));
    Z.F4.forEach(function (q, j) { s += Z.p('<circle class="own" cx="' + X[j] + '" cy="' + AY + '" r="38" fill="#fff" stroke="' + GOLD + '" stroke-width="5"/>' + k.known(q[0], X[j], AY, 46) + tx(X[j] + 0, AY + 72, q[1], 23, 'middle', 700), O(3, '@four+' + j * 120)); });
    s += Z.p(tx(585, 582, 'Golden path', 54, 'middle', 750, '#7A5215'), O(4, '@golden', { off: 6 })) + Z.p(tx(585, 624, 'a ready and tested way for a common job', 26, 'middle', 650), O(4, '@ready', { off: 5 }));
    s += Z.p(Z.ln('M756,' + (AY + 6) + ' V530 C756,580 800,574 1040,570 C1080,568 1096,550 1096,520', '#3F74C4', 7) + '<path class="own" d="M1096,510 l-11,18 h22 z" fill="#3F74C4"/>', O(6, '@leave')) + Z.word(900, 616, 'One team, a good reason', '', O(6, '@reason', { off: 7 }), 24) + Z.t(330, 600, 'An offer, not an order', O(6, '@offer', { off: 7 }), 30, 'middle', 700);
    for (i = 0; i < 4; i++) s += Z.p(Z.ln('M756,' + (AY - 6) + ' C770,' + (330 - i * 46) + ' 900,' + (290 - i * 40) + ' 1060,' + (310 - i * 48) + ' C' + (1090 + i * 14) + ',' + (320 - i * 44) + ' ' + (1080 + i * 12) + ',340 ' + (1066 + i * 20) + ',362', '#3F74C4', 6), O(7, '@leave+' + i * 110));
    s += Z.p('<circle class="own" cx="756" cy="' + AY + '" r="30" fill="none" stroke="' + C.BAD + '" stroke-width="7"/>', O(7, '@place')) + Z.word(520, 200, 'Many leave here', 'bad', O(7, '@place'), 28) + Z.word(520, 262, 'So the path is wrong', 'bad', O(7, '@wrong'), 28) + Z.p(k.draw('Figure', 180, 640, 1.5, Object.assign({ pose: 'stand' }, k.CAST.Olivia)) + tx(222, 612, 'Olivia repairs the path', 30, 0, 700, C.OKT), O(7, '@olivia'));
    s = Z.g('m8', s);
    // the same list two times: made by hand, and from the path
    s += Z.sheet(96, 112, 532, 528, tx(124, 162, 'Made by hand', 30, 0, 750), O(5, 0, { off: 6 })) + Z.four(124, 186, 476, 'ynyn', O(5, 0, { off: 6 }), { H: 90 }) + Z.t(124, 602, 'Two places are empty', O(5, '@rule', { off: 6 }), 28, 0, 700, C.BADT);
    s += Z.sheet(652, 112, 532, 528, tx(680, 162, 'From the golden path', 30, 0, 750, '#7A5215'), O(5, 200, { off: 6 })) + Z.four(680, 186, 476, 'yyyy', O(5, 200, { off: 6 }), { H: 90 }) + Z.p(k.tick(694, 592) + tx(722, 602, 'quick', 30, 0, 700, C.OKT), O(5, '@quick', { off: 6 })) + Z.p(k.tick(866, 592) + tx(894, 602, 'and good', 30, 0, 700, C.OKT), O(5, '@good', { off: 6 }));
    return { s: s, dy: 0, go: Z.each(7, function (n) { k.see('m8', n !== 5); }) };
  };
})();
