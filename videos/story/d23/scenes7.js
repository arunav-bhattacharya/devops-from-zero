/* Steps 21 to 24: two green branches that break main, when you need it, dos and don'ts, the Friday again. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, R = k.pr, X0 = k.tokd, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, NAVY = k.NAVY, L = k.when;

  S[21] = function () {
    k.dir = 'shop'; var s = '', PX = [96, 652], W = 532, Y = 92, H = 342, TY = 446, TW = 790, c = function (i, v, o, b) { return D.c(96, TY, TW, i, v, o, b); };
    var pg = function (i, title, no, from, file, lines, o, oL, now) { var x = PX[i], n = lines.length; return R.page(x, Y, W, H, o, { title: title, no: no, from: from }) + R.file(x + 14, Y + 146, W - 28, 50 + n * 32, file, oL) + lines.map(function (q, j) { return R.line(x + 14, Y + 206 + j * 32, W - 28, q[0], q[1], q[2], q[3], q[4]); }).join('') + R.checks(x + 14, Y + 280, W - 28, [['tests', 'ok', 'passed']], Object.assign({}, o, { now: now })); };
    s += pg(0, 'Give to_pay a clear name', 14, 'clear-name', 'prices.py', [[7, '', 'def to_pay(price):', 'del', A(2, '@function', ['2@function'], 9)], ['', 7, 'def price_to_pay(price):', 'add', A(2, '@clear', ['2@name'], 9)]], A(1, '@two', ['1@requests', '2@tom']), A(2, '@function', ['4@files']), ['1@green', '6@good']);
    s += pg(1, 'Add the cart', 15, 'cart', 'cart.py', [['', 6, 'return sum(prices.to_pay(book)', 'add', A(3, '@calls', ['3@calls', '3@old'], 9)], ['', '', '           for book in books)', 'add', A(3, '@calls', [], 9)]], A(1, '@two+300', ['1@requests', '3@olivia']), A(3, '@cart', ['4@files']), ['1@green', '6@good']);
    s += k.duoI('person', 96, 470, W, 'Tom', 'A clear name for the function', A(2, 0, ['2@tom'], 4), {}, A(2, '@clear', [], 4)) + k.duoI('person', 652, 470, W, 'Olivia', 'Calls the function by its old name', A(3, 0, ['3@olivia'], 4), {}, A(3, '@old', [], 4));
    s += k.duoI('source', 96, 470, W, 'Different files', 'prices.py and cart.py', A(4, '@different', ['4@files'], 5), {}, A(4, '@files', [], 5)) + k.duoI('merge', 652, 470, W, 'Git finds no conflict', 'It compares lines, not the sense', A(4, '@no', ['4@conflict'], 5), {}, A(4, '@conflict', [], 5));
    // both in main: the test
    s += R.state(PX[0], Y, 'Merged', A(5, '@both')) + R.state(PX[1], Y, 'Merged', A(5, '@main'));
    s += D.term(96, TY, TW, 3, 'main', A(5, 0, [], 6)) + D.idle(96, TY, TW, A(5, 0, [], '5@test')) + c(0, '$ python3 -m unittest', A(5, '@test', ['5@test'], 6)) + c(1, D.RD("AttributeError: module 'prices' has no attribute 'to_pay'"), A(5, '@red', ['5@red'], 6), 1) + c(2, D.RD('FAILED (errors=1)'), A(5, '@red+400', ['5@old'], 6), 1);
    s += k.duo(908, 470, 276, 'The old name', 'is gone', A(5, '@old', ['5@gone'], 6), D.CLAY, {}, A(5, '@gone', [], 6));
    // the history: each branch was tested with the old main
    var M = 560, q = function (on, w, now) { return A(on, w, now); };
    s += D.wire(420, M, 180, M, q(6, 0)) + D.wire(660, M, 420, M, q(6, 0)) + D.point(180, M, 'ok', q(6, 0, ['6@main']), { msg: 'main, morning' }) + D.point(420, M, 'tom', q(6, 0), { msg: '#14' }) + D.point(660, M, 'bad', q(6, 0, ['6@together']), { msg: '#14 and #15' });
    s += k.duo(800, 444, 384, 'Tested alone: green', 'With the main of the morning', A(6, '@each', ['6@good'], 7), D.OK, {}, A(6, '@morning', [], 7)) + k.duo(800, 548, 384, 'The two together', 'Nobody tested it', A(6, '@nobody', ['6@together'], 7), D.CLAY, {}, A(6, '@tested', [], 7));
    s += part('<rect class="hl" x="565" y="455" width="190" height="62" rx="18"/><g class="own"><rect x="572" y="462" width="176" height="48" rx="12" fill="#DCE8FC" stroke="#2F6FD8" stroke-width="2"/></g>' + k.known('test', 600, 486, 32) + text(626, 494, 'Check', { s: 'font-weight:650' }) + '<path class="own" d="M660,512 v18" stroke="#2F6FD8" stroke-width="4" stroke-linecap="round"/>', KP(A(7, '@checks', ['7@checks'])));
    s += k.duoI('test', 800, 456, 384, 'Checks on main too', 'After each merge', A(7, '@main', ['7@main']), {}, A(7, '@after')) + part('<rect class="hl" x="794" y="556" width="396" height="90" rx="18"/><rect class="sheet" x="800" y="562" width="384" height="78" rx="14"/><g class="own"><rect x="818" y="587" width="28" height="28" rx="7" fill="#0969DA"/><path d="M825,601.500 l5.500,5.500 l9.500,-11" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/></g>' + text(862, 594, 'Require branches to be', { s: 'font-size:22px;font-weight:600' }) + text(862, 622, 'up to date before merging', { s: 'font-size:22px;font-weight:600' }), KP(A(8, '@rule', ['8@rule', '8@newest'])));
    return { s: s, dy: 0, go: {} };
  };

  S[22] = function () {
    var s = '', rows = [[2, '@alone', 'Alone, no users', 'A branch and the checks', ['branch', 'test', 'merge'], '@branch'], [4, 0, 'Alone, with users', 'Read your own diff', ['branch', 'pull-request', 'test', 'find', 'merge'], '@open'], [5, 0, 'A team, or customers who pay', 'The full way, and the rule', ['branch', 'pull-request', 'test', 'person', 'key', 'merge'], '@use']], NM = { branch: 'branch', test: 'check', merge: 'main', 'pull-request': 'request', find: 'own diff', person: 'second', key: 'rule' };
    s += D.big(640, 390, 'Do you need all this?', 60, A(1, 0, [], 2));
    rows.forEach(function (r, i) { var y = 96 + i * 184, n = r[4].length, x0 = 1130 - (n - 1) * 112, o = A(r[0], r[1], [r[0] + '@' + ['alone', 'alone', 'team'][i]]), o2 = A(r[0], r[5]);
      s += part('<rect class="hl" x="90" y="' + (y - 6) + '" width="1100" height="178" rx="24"/><rect class="sheet" x="96" y="' + y + '" width="1088" height="166" rx="18"/>' + text(124, y + 62, r[2], { s: 'font-size:27px;font-weight:700' }), KP(o)) + t.txt(124, y + 104, r[3], o2, { c: 'k', s: 'font-size:25px' });
      r[4].forEach(function (ic, j) { var x = x0 + j * 112, w = L(r[0], r[5], 0) + j * 130; s += (j ? t.ar('M' + (x - 78) + ',' + (y + 66) + ' H' + (x - 46), [x - 35, y + 66], { on: r[0], now: [], wait: w }, NAVY, { w: 3.4, k: 1.1 }) : '') + D.st(x, y + 66, ic, '', { on: r[0], now: ic === 'test' && i === 0 ? ['2@checks'] : ic === 'find' ? ['4@diff'] : ic === 'person' ? ['5@person'] : ic === 'key' ? ['5@rule'] : [], wait: w }, 60) + t.txt(x, y + 132, NM[ic], { on: r[0], now: [], wait: w }, { a: 'middle', s: 'font-size:21px;font-weight:600' }); }); });
    s += part('<g class="own"><rect x="510" y="118" width="290" height="124" rx="16" fill="#F9E5DF" stroke="#CF8F7C" stroke-width="1.6"/></g>' + text(655, 166, 'Rule: 1 approval', { a: 'middle', s: 'font-size:25px;font-weight:650;fill:#8E3A26' }) + text(655, 204, 'You cannot approve', { a: 'middle', s: 'font-size:23px;fill:#8E3A26' }) , KP(A(3, '@rule', ['3@wrong'], 4)));
    return { s: s, dy: 0, go: {} };
  };

  S[23] = function () {
    return { s: k.dos([['Keep a change small', 'A person reads 20 lines with care', 2, '@keep', '@person'], ['Say why the change is there', 'The reviewer reads it hours later', 3, '@say', '@reviewer'], ['Ask a question at the line', 'The author knows more than you', 4, '@ask', '@author']],
      [['Push to main', 'Then the customer sees it first', 5, '@push', '@customer'], ['Approve without a look', 'All others trust your name', 6, '@approve', '@others'], ['Trust a green check alone', 'It knows only the tests you have', 7, '@trust', '@knows']]), dy: 8 };
  };

  S[24] = function () {
    var s = '', X = 96, Y = 92, W = 704, RX = 824, RW = 360, o = function (on, w, now) { return A(on, w, now, 5); }, wrong = function (on, w, now, off) { return A(on, w, now, off); };
    s += t.who('Olivia', 640, 452, 3.8, A(1, 0, ['1@friday'], 2), {}, 0) + D.big(640, 550, 'Friday, one more time', 44, A(1, '@friday', [], 2));
    s += R.page(X, Y, W, 544, o(2, 0, ['2@branch'])) + R.file(X + 16, Y + 146, W - 32, 114, 'prices.py', o(2, 0)) + R.line(X + 16, Y + 206, W - 32, 4, '', 'DISCOUNT = 0', 'del', o(2, 0)) + R.line(X + 16, Y + 238, W - 32, '', 4, 'DISCOUNT = 0.5', 'add', wrong(2, 0, ['2@five', '3@line'], '4@repair')) + R.line(X + 16, Y + 238, W - 32, '', 4, 'DISCOUNT = 0.05', 'add', o(4, '@repair', ['4@repair', '4@right']));
    s += R.checks(X + 16, Y + 274, W - 32, [['tests', 'ok', 'passed']], o(3, '@check', ['3@green'])) + R.comment(X + 16, Y + 334, W - 32, 'Tom', ['The title says 5 percent.', 'Is 0.5 not 50 percent?'], o(3, '@asks', ['3@question'])) + R.event(X + 16, Y + 482, W - 32, 'Tom', 'approved these changes', 'ok', o(4, '@approves', ['4@approves']));
    s += t.who('Olivia', 1004, 250, 1.6, A(2, 0, ['2@olivia'], 3)) + k.duoI('branch', RX, 330, RW, 'main', 'Does not move', A(2, '@main', ['2@main'], 4), {}, A(2, '@not', [], 4)) + t.who('Tom', 1004, 250, 1.6, A(3, 0, ['3@tom'], 5)) + k.duoI('merge', RX, 330, RW, 'main', 'DISCOUNT = 0.05', A(4, 0, ['4@main'], 5), {}, A(4, '@goes', [], 5));
    // the weekend, the safe
    s += D.orders(96, 92, 400, '19.00', 0, A(5, 0, ['5@weekend']), A(5, '@weekend', []), A(5, '@one', ['5@orders', '5@five']));
    s += D.price(580, 110, 520, 'A book of 20 euros', '€19.00', 'ok', A(5, '@five', ['5@five'], 6), 130) + t.txt(840, 380, '5 percent off, as the title says', A(5, '@percent', [], 6), { a: 'middle', s: 'font-size:30px;font-weight:650' });
    s += D.safeAt(552, 96, .69, ['ok', 'ok', 'ok'], ['', '', 'DISCOUNT = 0.05'], A(6, 0, ['6@main'])) + k.duoI('pull-request', 824, 96, 360, 'A pull request', 'The only way into main', A(6, '@pull', ['6@pull']), {}, A(6, '@only')) + k.duoI('test', 824, 212, 360, 'The checks', 'A machine looks', A(6, '@checks', ['6@checks'])) + k.duoI('person', 824, 328, 360, 'A second person', 'Reads each line', A(6, '@second', ['6@person']));
    [[96, 1, 'Open one pull request', 'In your own project', 7, '@open', '7@request', '@project'], [652, 2, 'Read your own diff', 'Before you merge', 8, '@read', '8@diff', '@before']].forEach(function (q) { s += part('<rect class="hl" x="' + (q[0] - 7) + '" y="453" width="546" height="174" rx="22"/><rect class="sheet" x="' + q[0] + '" y="460" width="532" height="160" rx="16"/>' + text(q[0] + 100, 532, q[2], { s: 'font-size:32px;font-weight:700' }), KP(A(q[4], q[5], [q[6]]))) + t.txt(q[0] + 100, 576, q[3], A(q[4], q[7]), { c: 'k', s: 'font-size:26px' }) + part('<circle class="own" cx="' + (q[0] + 54) + '" cy="521" r="25" fill="#2C4273"/><text class="own" x="' + (q[0] + 54) + '" y="532" text-anchor="middle" style="font-size:32px;font-weight:700;fill:#fff">' + q[1] + '</text>', KP(A(q[4], q[5]))); });
    return { s: s, dy: 0, go: {} };
  };
})();
