/* Steps 2 to 4: the Friday, the test that reads the same line, the Monday. The lines of the terminals are from docs/stories/notes/d23.md. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, NAVY = k.NAVY, L = k.when, C = D.S, X = k.tokd, BL = '#2F6FD8';

  S[2] = function () {
    k.dir = 'olivia'; var s = '', EX = 96, EY = 92, EW = 600, TY = 444, RX = 736, RW = 448, src = function (i, n, h, o, q) { return D.src(EX, EY, EW, i, n, h, o, q); }, c = function (i, v, o, b) { return D.c(EX, TY, EW, i, v, o, b); };
    // who she is, and the shop
    s += t.who('Olivia', 220, 254, 1.7, A(0, 0, ['1@olivia'], 2)) + part(text(340, 156, 'Olivia', { s: 'font-size:34px;font-weight:700' }) + text(340, 198, 'Developer at Bookshop', { s: 'font-size:28px' }), KP(A(1, '@developer', [], 2)));
    s += part('<rect class="hl" x="89" y="329" width="1102" height="282" rx="24"/><rect class="sheet" x="96" y="336" width="1088" height="268" rx="18"/>' + k.known('bookshop', 260, 470, 160) + text(380, 456, 'Bookshop', { s: 'font-size:52px;font-weight:700' }) + text(380, 514, 'An online shop for books', { s: 'font-size:32px' }), KP(A(1, '@bookshop', ['1@bookshop'], 2)));
    // the file
    s += t.ide(EX, EY, EW, 340, 'prices.py', A(2, 0, ['2@file']), 'Bookshop') + src(0, 1, C.doc, A(2, '@prices', ['2@prices'])) + src(1, 2, C.imp, A(2, '@prices')) + src(2, 3, '', A(2, 0)) + src(3, 4, C.disc('0'), A(2, '@prices', ['3@zero'], '3@point')) + src(3, 4, C.disc('0.5'), A(3, '@point', ['3@point', '8@so'])) + src(4, 5, '', A(2, 0)) + src(5, 6, '', A(2, 0)) + src(6, 7, C.def, A(2, '@prices')) + src(7, 8, C.ret, A(2, '@prices'));
    s += t.who('Olivia', 960, 284, 2.05, A(2, 0, ['3@she'], 6)) + k.duo(780, 356, 360, 'One line', 'From 0 to 0.5', A(3, '@one', ['3@line'], 5), 0, {}, A(3, '@discount', [], 5));
    // the terminal
    s += D.term(EX, TY, EW, 4, 'Olivia', A(4, 0)) + D.idle(EX, TY, EW, A(4, 0, [], '4@test')) + c(0, '$ python3 -m unittest', A(4, '@test', ['4@test'], 5)) + c(1, 'Ran 1 test in 0.000s', A(4, '@test+500', [], 5)) + c(2, D.GR('OK'), A(4, '@green', ['4@green'], 5));
    s += c(0, '$ git commit -am "5 percent off"', A(5, '@commit', ['5@commit'], 8)) + c(1, '[main eda6352] 5 percent off', A(5, '@text', ['5@five'], 8));
    s += D.point(960, 388, 'bad', A(5, '@five', ['5@five'], 6), { r: 26, sha: 'eda6352', msg: '5 percent off' });
    s += c(2, '$ git push', A(6, '@pushes', ['6@pushes'], 8)) + c(3, '   d223b05..eda6352  main -> main', A(6, '@main', ['6@main'], 8));
    s += c(0, '$ python3 prices.py 20', A(8, 0, ['8@book'])) + c(1, 'A book of 20.00 euros costs ' + D.RD('10.00') + ' euros.', A(8, '@costs', ['8@costs']));
    // from main to the customers
    s += k.duoI('branch', RX, 92, RW, 'main', 'The branch of the full team', A(6, '@main', ['6@branch']), {}, A(6, '@full')) + k.duoI('pipeline', RX, 256, RW, 'A machine', 'Brings each new commit live', A(7, '@machine', ['7@machine']), {}, A(7, '@brings')) + k.duoI('bookshop', RX, 420, RW, 'The shop', 'Some minutes later', A(7, '@customers', ['7@customers', '8@book']), {}, A(7, '@minutes'));
    s += t.ar('M960,192 V238', [960, 250], A(7, '@machine'), NAVY, { a: 90, w: 4, k: 1.3 }) + t.ar('M960,356 V402', [960, 414], A(7, '@brings'), NAVY, { a: 90, w: 4, k: 1.3 });
    s += part('<g id="c2"><g class="own"><circle r="15" fill="#fff"/><circle r="12" fill="' + k.twoTone('#B4553F') + '"/><circle r="4.4" fill="#fff"/></g></g>', KP(A(6, '@pushes')));
    s += D.price(RX, 532, 218, 'It costs', '€10.00', 'bad', A(8, '@ten', ['8@ten']), 52) + D.price(RX + 230, 532, 218, 'It must cost', '€19.00', 'ok', A(8, '@nineteen', ['8@nineteen']), 52);
    var Q = [[1144, 139], [1144, 303], [1144, 467]];
    return { s: s, dy: 0, go: D.go(8, G.track('c2', [650, 550, 0], [[6, '@pushes', [650, 550, 1], 120], [6, '@pushes', [Q[0][0], Q[0][1], 1], 800], [7, '@machine', [Q[1][0], Q[1][1], 1], 700], [7, '@customers', [Q[2][0], Q[2][1], 1], 700]])) };
  };

  S[3] = function () {
    var s = '', W = 690, src = function (y, i, n, h, o, q) { return D.src(96, y, W, i, n, h, o, q); }, YB = 454;
    s += t.ide(96, 92, W, 144, 'prices.py', A(0, 0, ['2@shop']), 'The shop') + src(92, 0, 7, C.def, A(0, 0)) + src(92, 1, 8, C.ret, A(0, 0, ['2@calculates', '4@both']));
    s += t.ide(96, YB, W, 178, 'test_prices.py', A(0, 0, ['1@test', '3@test']), 'The test') + src(YB, 0, 6, '    ' + X.k('def') + ' ' + X.f('test_discount') + '(self):', A(0, 0)) + src(YB, 1, 7, '        right = ' + X.n('20') + ' * (' + X.n('1') + ' - prices.DISCOUNT)', A(0, 0, ['1@answer', '3@answer'])) + src(YB, 2, 8, '        self.assertEqual(prices.to_pay(' + X.n('20') + '), right)', A(0, 0, ['4@agree']));
    s += D.codeline(276, 316, 330, 'DISCOUNT = 0.5', '', A(2, '@line', ['2@discount', '3@same', '4@line']), 30);
    s += t.ar('M441,306 V256', [441, 244], A(2, '@line'), BL, { a: -90, w: 5, k: 1.5 }) + t.ar('M441,390 V434', [441, 446], A(3, '@same'), BL, { a: 90, w: 5, k: 1.5 });
    s += t.txt(626, 356, 'One line for both', A(3, '@same', [], 5), { s: 'font-size:22px;font-weight:600;fill:#2F5FB0' });
    s += D.price(830, 104, 354, 'The shop says', '€10.00', '', A(4, '@ten', ['4@ten'])) + D.price(830, YB + 30, 354, 'The test says', '€10.00', '', A(4, '@ten+350', ['4@ten']));
    s += part('<rect class="hl" x="824" y="296" width="366" height="112" rx="22"/><g class="own"><rect x="830" y="302" width="354" height="100" rx="16" fill="#E3F1E7" stroke="#7FB59B" stroke-width="1.6"/><circle cx="890" cy="352" r="26" fill="#3F8F5F"/><path d="M878,353 l8.500,8.500 l15,-17.500" fill="none" stroke="#fff" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/></g>' + text(934, 362, 'They agree', { s: 'font-size:31px;font-weight:700;fill:#1F5B3E' }), KP(A(4, '@agree', ['4@agree'], 5)));
    s += k.duo(830, 305, 354, 'The test looks', 'at the code itself', A(5, '@test', ['5@test'], 6), D.CLAY, {}, A(5, '@itself', [], 6));
    s += k.duoI('commit', 826, 305, 362, '5 percent off', 'The text of the commit', A(6, '@five', ['6@wanted', '7@text']), {}, A(7, '@text'));
    s += t.ar('M826,352 H670', [656, 352], A(7, '@read'), '#A9B3C4', { a: 180, w: 4, k: 1.3, dash: 1 }) + part(k.xmark(742, 352).replace(/r="12"/, 'r="17"'), KP(A(7, '@not')));
    return { s: s, dy: 0, go: {} };
  };

  S[4] = function () {
    k.dir = 'olivia'; var s = '', TX = 530, TY = 92, TW = 654, c = function (i, v, o, b) { return D.c(TX, TY, TW, i, v, o, b); }, Y = 536, P = [260, 600, 940];
    s += D.orders(96, 92, 400, '10.00', 1, A(0, 0, ['1@list']), A(1, 0, ['1@orders']), A(1, '@one', ['1@hundred', '5@money']));
    s += t.who('Olivia', 860, 310, 2.2, A(0, 0, ['1@olivia'], 2));
    s += D.row(Y, [[P[0], 'ok', 'd223b05', 'Start the prices', A(1, '@half')], [P[1], 'bad', 'eda6352', '5 percent off', A(1, '@half', ['2@change', '3@last'])]]);
    s += D.wire(P[2], Y, P[1], Y, A(3, '@new')) + D.point(P[2], Y, 'new', A(3, '@new', ['3@new', '5@right']), { sha: '139dbb2', msg: 'Revert “5 percent off”' });
    s += G.label('m4', 'main', 'main', A(1, '@half', ['3@commit', '4@pushes']));
    s += D.term(TX, TY, TW, 6, 'Olivia', A(2, 0, [], 6)) + D.idle(TX, TY, TW, A(2, 0, [], '2@git')) + c(0, '$ git revert --no-edit HEAD', A(2, '@git', ['2@git'], 6)) + c(1, '[main 139dbb2] Revert "5 percent off"', A(3, '@makes', ['3@makes'], 6)) + c(2, '$ git push', A(4, '@pushes', ['4@pushes'], 6)) + c(3, '   eda6352..139dbb2  main -> main', A(4, '@pushes+500', [], 6)) + c(4, '$ python3 prices.py 20', A(4, '@book', [], 6)) + c(5, 'A book of 20.00 euros costs ' + D.GR('20.00') + ' euros.', A(4, '@twenty', ['4@twenty', '5@right'], 6));
    s += D.safeAt(560, 96, .7, ['key', 'bad', ''], ['Olivia', '', 'DISCOUNT = 0'], A(6, '@way', ['6@open'])) + k.duo(850, 146, 334, 'Still open', 'One key is enough', A(6, '@open', ['6@open']), D.CLAY, {}, A(6, '@another')) + k.duo(850, 266, 334, 'Another Friday', 'Another wrong line', A(6, '@friday', ['6@wrong']), D.CLAY, {}, A(6, '@wrong'));
    var on = function (i) { return G.on(P[i], Y - 3); };
    return { s: s, dy: 0, go: D.go(6, G.track('m4', on(1), [[3, '@new+200', on(2), 700]])) };
  };
})();
