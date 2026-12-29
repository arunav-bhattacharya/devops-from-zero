/* Steps 13 to 16: the repair, CODEOWNERS, the rule on main, the merge with squash. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, R = k.pr, C = D.S, X0 = k.tokd, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, NAVY = k.NAVY, L = k.when, RX = 824, RW = 360;

  S[13] = function () {
    k.dir = 'olivia'; var s = '', W = 712, TY = 386, c = function (i, v, o, b) { return D.c(96, TY, W, i, v, o, b); };
    s += D.ide(96, 92, W, 'prices.py', 1, A(0, 0, [], 6)) + D.src(96, 92, W, 0, 4, C.disc('0.5'), A(0, 0, [], '1@five')) + D.src(96, 92, W, 0, 4, C.disc('0.05'), A(1, '@five', ['1@five'], 6), 'add');
    s += D.ide(96, 208, W, 'test_prices.py', 2, A(2, '@writes', ['2@test'], 6), 'The second test') + D.src(96, 208, W, 0, 10, '    ' + X0.k('def') + ' ' + X0.f('test_book_of_20_euros') + '(self):', A(2, '@second', ['3@book'], 6), 'add') + D.src(96, 208, W, 1, 11, '        self.assertEqual(prices.to_pay(' + X0.n('20') + '), ' + X0.n('19') + ')', A(3, '@real', ['3@nineteen'], 6), 'add');
    s += t.who('Olivia', 1004, 220, 1.42, A(0, 0, ['1@olivia', '2@she'], 6));
    s += k.duo(RX, 292, RW, 'The question of Tom', 'Is 0.5 not 50 percent?', A(1, '@comment', ['1@comment'], 2)) + k.duo(RX, 292, RW, 'A tired reviewer', 'can miss such a line', A(2, '@tired', ['2@miss'], 3), D.CLAY, {}, A(2, '@miss', [], 3));
    s += D.price(RX, 292, RW, 'A book of 20 euros must cost', '€19.00', 'ok', A(3, '@nineteen', ['3@nineteen'], 6)) + D.price(RX, 430, RW, 'With the old line', '€10.00', 'bad', A(4, '@ten', ['4@ten'], 5));
    s += D.term(96, TY, W, 5, 'Olivia', A(4, 0)) + t.txt(120, TY + 146, 'With DISCOUNT = 0.5', A(4, '@old', [], 5), { s: 'font-size:21px;font-weight:600;fill:#A9B0BD' });
    s += c(0, '$ python3 -m unittest', A(4, 0, [], 5)) + c(1, D.RD('AssertionError: 10.0 != 19'), A(4, '@red', ['4@red'], 5), 1);
    s += c(0, '$ git commit -am "Use 0.05 for 5 percent"', A(5, '@makes', ['5@commit'])) + c(1, '[five-percent-off 1284334] Use 0.05 for 5 percent', A(5, '@commit+300')) + c(2, '$ git push', A(5, '@pushes', ['5@pushes'])) + c(3, ' e148977..1284334  five-percent-off -> five-percent-off', A(5, '@same', ['5@branch']));
    // the same page
    s += R.page(96, 92, 1088, 276, A(6, 0, ['6@page']), { commits: 2 }) + R.commit(116, 246, 1048, 'e148977', '5 percent off', A(6, 0)) + R.commit(116, 304, 1048, '1284334', 'Use 0.05 for 5 percent', A(6, '@new#2', ['6@commit'])) + R.commit(116, 304, 1048, '1284334', 'Use 0.05 for 5 percent', A(7, '@green', []), 'ok');
    s += k.duoI('pull-request', RX, 392, RW, 'The same page', 'Still number 12', A(6, '@same', ['6@same'], 7), {}, A(6, '@shows', [], 7));
    s += part('<g transform="translate(' + RX + ' 386)"><rect class="hl" x="-7" y="-7" width="' + (RW + 14) + '" height="254" rx="24"/>' + k.rack(RW, 240, '', 'A check') + '</g>', KP(A(7, 0, ['7@check']))) + part('<rect class="own" x="' + (RX + 24) + '" y="440" width="' + (RW - 48) + '" height="162" rx="10" fill="#15171A"/>', KP(A(7, 0)));
    k.dir = ''; s += t.cmd(RX + 32, 474, RW - 64, '$ python3 -m unittest', A(7, '@runs')) + t.cmd(RX + 32, 518, RW - 64, 'Ran 2 tests in 0.000s', A(7, '@two', ['7@two'])) + t.cmd(RX + 32, 562, RW - 64, D.GR('OK'), A(7, '@green', ['7@green'])); k.dir = 'olivia';
    return { s: s, dy: 0, go: {} };
  };

  S[14] = function () {
    var s = '', W = 712, GY = 516, cm = function (v) { return X0.c(v); };
    // a new colleague
    s += t.who('Olivia', 420, 330, 2.4, A(0, 0, ['1@olivia'], 2)) + t.ar('M550,240 H730', [746, 240], A(1, '@knew', [], 2), NAVY, { w: 5, k: 1.6 }) + t.who('Tom', 876, 330, 2.4, A(1, '@whom', ['1@whom'], 2));
    s += t.who('Zoe', 420, 580, 2.1, A(1, '@new', ['1@colleague'], 2), {}, 'New colleague') + t.ar('M550,500 H730', [746, 500], A(1, '@not', [], 2), '#B4553F', { w: 5, k: 1.6, dash: 1 }) + part('<g class="own"><circle cx="876" cy="500" r="74" fill="#F6F8FC" stroke="#B4553F" stroke-width="3" stroke-dasharray="9 8"/></g><text x="876" y="532" text-anchor="middle" style="font-size:92px;font-weight:700;fill:#B4553F">?</text>', KP(A(1, '@not', [], 2)));
    // the file
    s += D.ide(96, 92, W, '.github/CODEOWNERS', 2, A(2, '@file', ['2@file'])) + D.src(96, 92, W, 0, 1, cm('# prices.py goes to the people who know the prices'), A(2, '@name')) + D.src(96, 92, W, 1, 2, '/prices.py  ' + X0.f('@bookshop/prices'), A(2, '@name', ['4@line', '5@changes']));
    s += k.duoI('github', RX, 112, RW, 'GitHub asks', 'the right people', A(2, '@github', ['2@github'], 7), {}, A(2, '@right', [], 7));
    var a = k.anatomy(230, 296, [['/prices.py', 'The place', A(3, '@place', ['3@place', '4@prices'], 5), '#46536C'], ['@bookshop/prices', 'The people', A(3, '@people', ['3@people', '4@team'], 5), '#2F6FD8']], { z: 34, gap: 40 }); s += a.s;
    // a pull request and who gets it
    var card = function (x, y, title, file, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="352" height="140" rx="18"/><g class="own"><rect x="' + x + '" y="' + y + '" width="340" height="128" rx="12" fill="#fff" stroke="#D1D9E0" stroke-width="1.4" filter="url(#lift)"/>' + R.icon.pull(x + 30, y + 36, '#1F883D') + '</g>' + R.tx(x + 54, y + 44, title, 23, '#1F2328', 650) + '<g class="own"><rect x="' + (x + 16) + '" y="' + (y + 66) + '" width="308" height="46" rx="8" fill="#F6F8FA" stroke="#D1D9E0" stroke-width="1.4"/></g><text class="mono" x="' + (x + 32) + '" y="' + (y + 96) + '" style="font-size:22px">' + file + '</text>', KP(o)); };
    var o4 = A(4, 0, ['4@team'], 6), team = function (o, y) { return t.who('Kate', 930, y, 1.35, o, {}, 'Kate') + t.who('Leo', 1090, y, 1.35, o, {}, 'Leo'); };
    s += part('<rect class="own" x="' + RX + '" y="392" width="' + RW + '" height="236" rx="20" fill="#EEF3FC" stroke="#9DB5DB" stroke-width="1.8"/>' + text(RX + RW / 2, 428, 'Team prices', { a: 'middle', s: 'font-size:24px;font-weight:650' }), KP(A(4, '@belongs'))) + team(A(4, '@team', ['4@team', '5@asks']), 566);
    s += card(96, 446, 'A new price', 'prices.py', A(5, '@each', ['5@pull'], 6)) + t.ar('M446,510 H796', [812, 510], A(5, '@asks', [], 6), '#2F6FD8', { w: 5, k: 1.6 }) + k.duo(494, 380, 270, 'GitHub asks', 'for a review', A(5, '@asks', ['5@review'], 6), 0, {}, A(5, '@review', [], 6));
    s += card(96, 446, 'A new text', 'README.md', A(6, 0, ['6@file'], 7)) + t.ar('M446,510 H600', [616, 510], A(6, '@asks', [], 7), '#A9B3C4', { w: 5, k: 1.6, dash: 1 }) + k.duo(494, 380, 270, 'No line for it', 'Nobody is asked', A(6, '@nobody', ['6@nobody'], 7), 0, {}, A(6, '@line', [], 7));
    s += part('<rect class="own" x="90" y="86" width="' + (W + 12) + '" height="146" rx="20" fill="#fff" fill-opacity=".78"/><g class="own"><rect x="300" y="126" width="304" height="62" rx="31" fill="#fff" stroke="#B4553F" stroke-width="2.4"/></g>' + text(452, 166, 'Without this file', { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#8E3A26' }), KP(A(7, 0, [])));
    s += card(96, 446, 'A new price', 'prices.py', A(7, 0, ['7@price'])) + t.ar('M446,510 H520', [536, 510], A(7, '@reviewer'), '#B4553F', { w: 5, k: 1.6 }) + t.who('Jack', 640, 548, 1.6, A(7, '@reviewer', ['7@who']), {}, 'Jack') + k.duo(RX, 112, RW, 'Any reviewer', 'does not know the prices', A(7, '@reviewer', ['7@not']), D.CLAY, {}, A(7, '@not'));
    return { s: s, dy: 0, go: D.go(7, []) };
  };

  S[15] = function () {
    k.dir = 'olivia'; var s = '', X = 604, W = 580, SX = 140, SY = 128, c = function (i, v, o, b) { return D.c(X, 92, W, i, v, o, b); }, W3 = ['Olivia', 'Tom', ''], safe = function (st, w, o) { return D.safeAt(SX, SY, 1.02, st, w, o); };
    s += safe(['key', 'none', ''], ['Olivia', '', ''], A(0, 0, ['1@main'], '3@only')) + safe(['key', 'none', 0], ['Olivia', '', ''], A(3, '@only', ['3@comes'], '6@second')) + safe(['key', 'wait', 0], ['Olivia', 'Tom', ''], A(6, '@second', ['6@key']));
    s += D.big(SX + 180, 118, 'main', 30, A(0, 0));
    s += D.term(X, 92, W, 3, 'Olivia', A(0, 0)) + D.idle(X, 92, W, A(0, 0, [], '1@push')) + c(0, '$ git push', A(1, '@push', ['1@push', '4@push'])) + c(1, ' ' + D.RD('! [remote rejected]') + ' main -> main', A(4, '@refuses', ['4@refuses']), 1) + c(2, '   (push declined due to repository rule ...)', A(4, '@refuses+300', ['4@refuses']), 1);
    s += t.ar('M594,250 H516', [500, 250], A(1, '@directly', [], '3@only'), '#B4553F', { a: 180, w: 6, k: 1.8 }) + t.ar('M594,250 H556', [540, 250], A(4, '@direct'), '#B4553F', { a: 180, w: 6, k: 1.8 }) + part('<g class="own"><rect x="516" y="212" width="10" height="76" rx="5" fill="#B4553F"/></g>', KP(A(4, '@refuses')));
    s += t.win(X, 264, W, 184, 'Ruleset for main', 'github', A(2, '@rule', ['2@rule'])) + [['Require a pull request before merging', '@through'], ['Required approvals: 1', '@person']].map(function (q, i) { var y = 342 + i * 62; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 27) + '" width="' + (W - 24) + '" height="54" rx="10"/>' + text(X + 72, y + 8.5, q[0], { s: 'font-weight:600' }) + '<rect class="own" x="' + (X + 28) + '" y="' + (y - 14) + '" width="28" height="28" rx="7" fill="#fff" stroke="#8B949E" stroke-width="1.8"/>', KP(A(2, '@settings', ['3' + q[1]]))) + part('<g class="own"><rect x="' + (X + 28) + '" y="' + (y - 14) + '" width="28" height="28" rx="7" fill="#0969DA"/><path d="M' + (X + 35) + ',' + (y + .5) + ' l5.500,5.500 l9.500,-11" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/></g>', KP(A(3, q[1]))); }).join('');
    var who = function (n, words, kind, sub, o, o2) { return part('<rect class="hl" x="' + (X - 6) + '" y="456" width="' + (W + 12) + '" height="172" rx="22"/><rect class="sheet" x="' + X + '" y="462" width="' + W + '" height="160" rx="16"/>', KP(o)) + t.who(n, X + 90, 556, 1, Object.assign({}, o, { now: [] }), {}, n) + part(text(X + 190, 520, words, { s: 'font-size:27px;font-weight:650' }) + text(X + 190, 556, sub), KP(Object.assign({}, o, { now: [] }))) + R.btn(X + W - 150, 566, 'Approve', kind, o2, { w: 130 }); };
    s += who('Olivia', 'Her own pull request', 'off', 'She cannot approve it', A(5, 0, ['5@olivia'], 6), A(5, 0, ['5@approve'], 6)) + who('Tom', 'A second person', 'green', 'The second key', A(6, 0, ['6@person'], 7), A(6, 0, ['6@belongs'], 7));
    s += k.duoI('pipeline', X, 478, W, 'A CI pipeline that people wait for', 'Sets such a rule, step by step', A(7, '@lesson', ['7@pipeline']), {}, A(7, '@sets'));
    return { s: s, dy: 0, go: {} };
  };

  S[16] = function () {
    k.dir = 'olivia'; var s = '', W = 690, SX = 890, c = function (i, v, o, b) { return D.c(96, 92, W, i, v, o, b); }, M = 562, U = 438, P0 = [190, M], B1 = [400, U], B2 = [620, U], N = [830, M], oB = A(0, 0, [], '5@takes');
    s += R.page(96, 92, W, 262, A(0, 0, ['1@page'], 4), { commits: 2 }) + R.event(112, 262, W - 32, 'Olivia', 'pushed 1284334', 'commit', A(0, 0, ['1@line'], '1@approve')) + R.event(112, 262, W - 32, 'Tom', 'approved these changes', 'ok', A(1, '@approve', ['1@approve'], 4)) + R.checks(112, 292, W - 32, [['tests', 'ok', '2 passed']], A(0, 0, ['1@tests'], 4));
    s += D.safeAt(SX, 96, .62, ['key', 'wait', 0], ['', '', ''], A(0, 0, [], '1@approve')) + D.safeAt(SX, 96, .62, ['ok', 'ok', 'ok'], ['', '', 'DISCOUNT = 0.05'], A(1, '@approve', ['1@approve', '2@merge'], 4));
    // the history
    s += '<g id="q16">' + D.wire(B1[0], U, P0[0], M, oB, { c: 'br' }) + D.wire(B2[0], U, B1[0], U, oB, { c: 'br' }) + '</g>' + D.point(P0[0], M, 'new', A(0, 0), { sha: '139dbb2', msg: 'Revert' });
    // the two points stay on the branch until it goes away; their copies fly to main
    s += D.point(B1[0], U, 'br', A(0, 0, ['3@wrong'], '5@takes'), { sha: 'e148977', msg: '0.5' }) + D.point(B2[0], U, 'br', A(0, 0, ['3@repair'], '5@takes'), { sha: '1284334', msg: '0.05' });
    s += D.point(B1[0], U, 'br', A(4, '@one', [], 5), { sha: 'e148977', msg: '0.5', g: 'c16a' }) + D.point(B2[0], U, 'br', A(4, '@one', [], 5), { sha: '1284334', msg: '0.05', g: 'c16b' });
    s += D.wire(N[0], M, P0[0], M, A(4, '@one')) + D.point(N[0], M, 'ok', A(4, '@one+700', ['4@commit', '6@later']), { sha: 'd7ac17f', msg: '5 percent off (#12)', r: 20 });
    s += G.label('m16', 'main', 'main', A(0, 0, ['2@main'])) + '<g id="f16">' + G.label('b16', 'five-percent-off', 'branch', A(0, 0, ['3@branch', '5@branch'])) + '</g>';
    s += k.duo(SX - 60, 436, 354, 'Two commits', 'A wrong line, a repair', A(3, '@two', ['3@nobody'], 4), 0, {}, A(3, '@wrong', [], 4));
    // the merge
    s += D.term(96, 92, W, 4, 'Olivia', A(4, 0)) + D.typ('t16', 96, 92, W, 0, '$ gh pr merge --squash --delete-branch', A(4, 0, ['4@squash', '5@option']), L(4, '@types', 0) + 100, 46);
    s += k.duoI('merge', 812, 96, 372, 'squash', 'One commit from two', A(4, '@squash', ['4@squash']), {}, A(4, '@one')) + k.duoI('branch', 812, 210, 372, 'delete-branch', 'Its work is in main', A(5, '@delete', ['5@branch'], 6), {}, A(5, '@work', [], 6));
    s += c(1, D.GR('✓') + ' Squashed and merged pull request bookshop/shop#12 ...', A(4, '@one', [], 6)) + c(2, D.GR('✓') + ' Deleted local branch five-percent-off ...', A(5, '@takes', [], 6)) + c(3, D.GR('✓') + ' Deleted remote branch five-percent-off', A(5, '@takes+300', [], 6));
    s += c(1, '$ python3 prices.py 20', A(6, '@later')) + c(2, 'A book of 20.00 euros costs ' + D.GR('19.00') + ' euros.', A(6, '@costs', ['6@costs'])) + D.price(812, 210, 372, 'A book of 20 euros', '€19.00', 'ok', A(6, '@nineteen', ['6@nineteen', '6@five']));
    var on = function (p) { return G.on(p[0], p[1] - 3); }, d = function (p) { return [N[0] - p[0], N[1] - p[1], 0]; };
    return k.typed({ s: s, dy: 0, go: D.go(6, [G.track('m16', on(P0), [[4, '@one+800', on([N[0], N[1] - 3]), 700]]), G.track('b16', on([B2[0], B2[1] - 8]), []), G.track('f16', [0, 0, 1], [[5, '@takes', [0, -40, 0], 600]]), G.track('q16', [0, 0, 1], [[5, '@takes', [0, 0, 0], 500]]), G.track('c16a', [0, 0, 1], [[4, '@one', d(B1), 800]]), G.track('c16b', [0, 0, 1], [[4, '@one', d(B2), 800]])]) }, 6);
  };
})();
