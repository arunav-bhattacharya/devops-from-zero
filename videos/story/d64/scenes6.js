/* Steps 27 to 30: the map with three questions, when less is enough, dos and don'ts, the greenhouse again. */
(function () {
  var k = KIT, S = k.S, t = k.work, L = k.when, Z = k.d64, O = Z.O, C = Z.C, tx = Z.tx, mn = Z.mn;

  S[27] = function () {
    var s = '', W = 346, G = 25, X = function (i) { return 96 + i * (W + G); }, Y = 112, H = 330, Q = [['Who are you?', 2, '@who'], ['Can you do it?', 3, '@can'], ['Is it good?', 4, '@is']];
    Q.forEach(function (q, i) { s += Z.hole(X(i), Y, W, H, '', O(1, '@way')) + Z.t(X(i) + W / 2, Y + H / 2 + 20, String(i + 1), O(1, '@three', { off: q[1] }), 60, 'middle', 700, '#A9B9D6') + Z.gate(X(i), Y, W, H, i + 1, q[0], O(q[1], q[2], { h: 1 })); });
    var card = function (i, r, icon, a, b, o, f) { return Z.sheet(X(i) + 20, Y + 82 + r * 122, W - 40, 106, k.known(icon, X(i) + 62, Y + 135 + r * 122, 56, f) + tx(X(i) + 104, Y + 128 + r * 122, a, 24, 0, 700) + tx(X(i) + 104, Y + 160 + r * 122, b, 22, 0, 600, C.MUT), o); };
    s += card(0, 0, 'person', 'A person', 'Daniel, a helper', O(2, '@person', { h: 1 })) + card(0, 1, 'serviceaccount', 'Service account', 'for a program', O(2, '@service', { h: 1 }));
    s += card(1, 0, 'role', 'Role', 'what', O(3, '@role', { h: 1 })) + card(1, 1, 'rolebinding', 'Role binding', 'who', O(3, '@binding', { h: 1 }));
    s += card(2, 0, 'guardrail', 'Admission control', 'asks the policy', O(4, '@admission', { h: 1 })) + card(2, 1, 'pod', 'The Pod', 'only then', O(4, '@pod', { h: 1 }));
    s = Z.g('u26', s);
    // the light through all three
    s += Z.p('<g id="l26"><circle class="own" r="17" fill="#fff"/><circle class="own" r="12" fill="' + C.OK + '"/></g>', O(0, 0));
    s += Z.sheet(96, 468, 1088, 76, k.known('key', 140, 506, 46, { c: C.SEC }) + tx(178, 515, 'The password is safe only if all three do their work', 27, 0, 700), O(5, '@password', { h: 1, off: 6 }));
    s += Z.sheet(96, 468, 532, 100, k.known('deployment', 146, 518, 56) + tx(190, 510, 'A person who can make a Deployment', 23, 0, 700) + tx(190, 543, 'goes around this policy', 23, 0, 600, '#7A5215'), O(6, '@person', { n: ['6@around'] }), { c: '#FDF7EA', s: C.SAND });
    s += Z.sheet(652, 468, 532, 100, k.known('person', 702, 518, 56, { c: '#4F8088' }) + tx(746, 510, 'An administrator', 23, 0, 700) + tx(746, 543, 'can still read all of it', 23, 0, 600, '#7A5215'), O(7, '@administrator', { h: 1 }), { c: '#FDF7EA', s: C.SAND });
    s += Z.p(k.tick(516, 610) + tx(544, 619, 'Keep both lists short', 27, 0, 700, C.OKT), O(8, '@lists'));
    return { s: s, dy: 0, go: Z.each(8, function (n, mv) { if (mv && n === 5) Z.go('u26', mv, [[0, [0, 90]], [450, [0, 0]]]); else k.fly('u26', false, [[0, [0, n < 5 ? 90 : 0], 1]]); Z.trip('l26', mv && n === 5, L(5, '@safe', 0), [[110, 316], [1170, 316]], 1500, 100); }) };
  };

  S[28] = function () {
    var s = '', Y = [112, 232, 410], hh = [104, 162, 104], row = function (i, icon, a, b, n, w) { return Z.sheet(96, Y[i], 1088, hh[i], k.known(icon, 150, Y[i] + 52, 58) + tx(196, Y[i] + 61, a, 25, 0, 700), O(n, w, { h: 1 })); };
    s += Z.sheet(196, 210, 888, 200, k.known('key', 290, 310, 96, { c: C.SEC }) + tx(370, 300, 'How many people', 38, 0, 700) + tx(370, 350, 'can come near your password?', 34, 0, 650), O(1, 0, { off: 2, n: ['1@people'] }));
    s += row(0, 'person', 'One person, one server', '', 2, 0) + Z.p(k.tick(586, 164) + tx(614, 157, 'A password manager', 24, 0, 650) + tx(614, 189, 'and a file outside of Git', 24, 0, 650), O(2, '@manager'));
    s += row(1, 'laptop', 'A small team', '', 3, 0) + Z.p(k.tick(586, 268) + tx(614, 277, 'Also: a scan of each change', 24, 0, 650), O(3, '@scanner'));
    s += Z.p(Z.R(614, 296, 250, 42, 9, '#DDF0E3', C.OK, 2) + mn(630, 324, 'ghp_••••••••', 21) + tx(884, 325, 'Known form: found', 22, 0, 650, C.OKT), O(4, '@form')) + Z.p(Z.R(614, 344, 250, 42, 9, '#FBE4DC', C.BAD, 2) + mn(630, 372, 'olive-pot-7703', 21) + tx(884, 373, 'Words: missed', 22, 0, 650, C.BADT), O(4, '@olive'));
    s += row(2, 'cluster', 'Many people, one cluster', '', 5, 0) + Z.p(k.tick(586, 462) + tx(614, 471, 'Also: small roles and a policy', 24, 0, 650), O(5, '@roles'));
    [['git', 'A repository', '@repository'], ['pipeline', 'A pipeline', '@pipeline'], ['cluster', 'A cluster', '@cluster']].forEach(function (q, i) { s += Z.sheet(96 + i * 371, 540, 346, 92, k.known(q[0], 146 + i * 371, 586, 54) + tx(188 + i * 371, 595, q[1], 26, 0, 650), O(6, q[2], { h: 1 })); });
    return { s: s, dy: 0 };
  };

  S[29] = function () {
    return { s: k.dos([['Rotate first, clean later', 'You cannot reach each copy', 1, '@rotate', '@because'], ['One user for each program', 'The log can say who it was', 2, '@give', '@because'], ['List who can start Pods', 'They can read the Secrets there', 3, '@keep', '@because']], [['A star in a role', 'It means all, also later things', 4, '@star', '@means'], ['Begin with Deny', 'A new rule can stop good work', 5, '@deny', '@because'], ['Print a password', 'Many people can read a log', 6, '@print', '@because']]), dy: 0 };
  };

  S[30] = function () {
    k.dir = 'my-app'; var s = '', PX = 470, PW = 330, T = Z.term(96, 300, 1088, 330, 'Your terminal', O(5, 0)), i;
    s += Z.p(k.halo(270, 545, 110, 46) + k.draw('PotCactus', 420, 560, 2, {}) + k.draw('Figure', 270, 540, 4.6, { who: 'cu24', pose: 'phone', top: '#6F7A4C', topD: '#58623B', hair: '#C9CCD2', beard: 1, hat: 'cap', hatC: '#6E6A60', wears: 'shirt', pants: '#4A4F5E', pantsD: '#3B404D' }) + k.label(270, 612, 'Oskar'), O(0, 0, { off: 3, n: ['1@oskar'] }));
    s += Z.sheet(PX, 112, PW, 510, k.known('greenleaf', PX + 42, 154, 48) + tx(PX + 76, 164, 'Greenleaf', 28, 0, 700), O(0, 0, { off: 3 })) + Z.p(Z.listArt('l29', PX + 20, 200, PW - 40, { H: 66, start: 'gggg' }), O(0, 0, { off: 3, n: ['1@prices'] })) + Z.p(k.tick(PX + 40, 534) + tx(PX + 66, 542, 'All prices are right', 24, 0, 650, C.OKT), O(1, '@right', { off: 3 })) + Z.t(PX + 24, 590, '26 people: informed', O(1, '@wrote', { off: 3 }), 23, 0, 600);
    // the note pad of the opening
    s += Z.p('<g>' + Z.R(850, 150, 334, 440, 6, '#fff', '#24345A', 2.4) + Z.R(850, 150, 334, 40, 6, '#BFD0EE', '#24345A', 2.4) + [0, 1, 2, 3, 4, 5, 6].map(function (j) { return '<circle class="own" cx="' + (880 + j * 46) + '" cy="170" r="6" fill="#24345A"/>'; }).join('') + mn(1017, 300, 'olive-pot-7703', 34, 'middle', 700, '#66718A') + Z.ln('M868,289 H1166', C.OK, 6) + tx(1017, 350, 'ended', 32, 'middle', 700, C.OKT) + k.known('key', 950, 470, 92, { c: C.OK }) + tx(1080, 482, 'new', 34, 'middle', 700, C.OKT) + '</g>', O(2, 0, { off: 3 }));
    // the claim
    s += Z.p(tx(640, 280, 'A deleted password still works', 52, 'middle', 700), O(3, 0, { off: 4 })) + Z.p(tx(640, 356, 'until somebody changes it.', 52, 'middle', 700, C.OKT), O(3, '@until', { off: 4 }));
    [['restart', 'Change it', '@change'], ['role', 'Few rights for each person', '@few'], ['guardrail', 'The cluster refuses the rest', '@refuse']].forEach(function (q, j) { s += Z.sheet(240, 150 + j * 160, 800, 130, k.known(q[0], 326, 215 + j * 160, 84) + tx(404, 229 + j * 160, q[1], 40, 0, 700), O(4, q[2], { h: 1, off: 5 })); });
    // your turn
    s += k.duoI('find', 96, 140, 1088, 'Your turn', 'Search the history of one repository for a password', O(5, 0, { h: 0 }), {}, O(5, '@search'));
    s += T.s + T.idle('5@search', 5) + T.l(0, "$ git log -p -S'DB_PASSWORD'", O(5, '@search', { h: 1 }));
    for (i = 0; i < 6; i++) s += Z.p(Z.R(120, T.y(i + 1) - 9, [420, 560, 380, 610, 300, 480][i], 18, 9, '#3A4250'), O(6, 80 * i));
    s += Z.p('<g id="sweep30">' + Z.R(108, T.y(1) - 17, 1064, 34, 8, '#4F8AEA') + '</g>', O(0, 0)).replace('fill="#4F8AEA"', 'fill="#4F8AEA" fill-opacity=".35"');
    s += Z.p(Z.R(108, T.y(4) - 17, 1064, 34, 8, 'none', '#E9B45E', 2.6), O(6, '@one')) + Z.ask(790, T.y(4), 16, O(6, '@one'), C.SAND) + Z.word(970, T.y(4), 'Change it today', 'ok', O(6, '@change'), 23);
    return { s: s, dy: 0, go: Z.each(6, function (n, mv) { Z.trip('sweep30', mv && n === 6, 100, [[0, 0], [0, 96]], 700, 100); }) };
  };
})();
