/* Steps 9 to 12: the diff, the check, what Tom sees, his comment and his answer. The page is k.pr (parts-pr.js). */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, R = k.pr, C = D.S, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, NAVY = k.NAVY, L = k.when, RX = 824, RW = 360;
  var PL = { doc: '"""The prices of the Bookshop, in euros."""', imp: 'import sys', def: 'def to_pay(price):' };

  S[9] = function () {
    var s = '', X = 96, Y = 92, W = 704, y = function (i) { return Y + 206 + 60 + i * 32; }, ln = function (i, a, b, v, q, o) { return R.line(X + 16, y(i), W - 32, a, b, v, q, o); }, o = A(0, 0);
    s += R.page(X, Y, W, 554, A(0, 0, ['1@page'])) + R.tabs(X, Y, W, 3, o) + R.tab(X, Y, W, 3, A(1, '@tab', [], 2)) + R.file(X + 16, Y + 206, W - 32, 330, 'prices.py', A(1, '@files', ['2@diff']), { plus: 1, minus: 1 });
    s += ln(0, 1, 1, PL.doc, '', A(1, '@files')) + ln(1, 2, 2, PL.imp, '', A(1, '@files')) + ln(2, 3, 3, '', '', A(1, '@files')) + ln(3, 4, '', 'DISCOUNT = 0', 'del', A(1, '@files', ['2@lines', '3@red', '4@zero', '5@change'])) + ln(4, '', 4, 'DISCOUNT = 0.5', 'add', A(1, '@files', ['2@lines', '3@green', '4@point', '5@change'])) + ln(5, 5, 5, '', '', A(1, '@files')) + ln(6, 6, 6, '', '', A(1, '@files')) + ln(7, 7, 7, PL.def, '', A(1, '@files'));
    s += k.duoI('document', RX, 100, RW, 'Files changed', 'It shows the diff', A(1, '@name', ['1@files'], 2), {}, A(1, '@shows', [], 2)) + k.duoI('find', RX, 100, RW, 'A diff', 'Only the changed lines', A(2, '@diff', ['2@list'], 5), {}, A(2, '@lines', [], 5));
    var leg = function (yy, sign, a, col, o) { return part('<rect class="hl" x="' + (RX - 6) + '" y="' + (yy - 6) + '" width="' + (RW + 12) + '" height="100" rx="20"/><g class="own"><rect x="' + RX + '" y="' + yy + '" width="' + RW + '" height="88" rx="14" fill="' + col[0] + '" stroke="' + col[1] + '" stroke-width="1.6"/></g><text x="' + (RX + 48) + '" y="' + (yy + 60) + '" text-anchor="middle" style="font-size:50px;font-weight:700;fill:' + col[2] + '">' + sign + '</text><text x="' + (RX + 88) + '" y="' + (yy + 54) + '" style="font-size:28px;font-weight:650;fill:' + col[2] + '">' + a + '</text>', KP(o)); };
    s += leg(226, '−', 'goes away', ['#FFEBE9', '#F0B5AF', '#A5272F'], A(3, '@minus', ['3@red', '4@away'], 5)) + leg(334, '+', 'comes in', ['#E6F6EA', '#A6D9B5', '#1A6B34'], A(3, '@plus', ['3@green', '4@comes'], 5));
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="458" width="' + (RW + 12) + '" height="136" rx="20"/><rect class="sheet" x="' + RX + '" y="464" width="' + RW + '" height="124" rx="14"/>' + text(RX + 84, 550, '0', { a: 'middle', s: 'font-size:66px;font-weight:700;fill:#A5272F' }), KP(A(4, '@zero', ['4@zero'], 5))) + t.ar('M954,527 H1016', [1032, 527], A(4, '@comes', [], 5), NAVY, { w: 5, k: 1.6 }) + D.big(RX + 272, 550, '0.5', 66, A(4, '@point', [], 5), '#1A6B34');
    // the full file: 13 lines, only one has a colour
    s += t.win(RX, 96, RW, 546, 'The full file: 13 lines', 'source', A(5, '@file', ['5@thirteen'], 6));
    var wd = [250, 90, 0, 120, 0, 0, 130, 250, 0, 0, 200, 210, 270]; s += part('<g class="own">' + wd.map(function (w, i) { var yy = 172 + i * 35, hot = i === 3; return (hot ? '<rect x="' + (RX + 12) + '" y="' + (yy - 16) + '" width="' + (RW - 24) + '" height="32" rx="6" fill="#CDEFD6"/>' : '') + (w ? '<rect x="' + (RX + 62) + '" y="' + (yy - 5) + '" width="' + w + '" height="10" rx="5" fill="' + (hot ? '#1A7F37' : '#C6CFDD') + '"/>' : ''); }).join('') + '</g>' + wd.map(function (_, i) { return '<text class="mono" x="' + (RX + 46) + '" y="' + (179 + i * 35) + '" text-anchor="end" style="font-size:20px;fill:#7685A0">' + (i + 1) + '</text>'; }).join(''), KP(A(5, '@lines', [], 6)));
    // two full projects
    var fo = function (yy, n, o) { return k.folder(RX, yy, RW, 216, n, o) + part('<g class="own">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<rect x="' + (RX + 22 + i % 4 * 82) + '" y="' + (yy + 60 + Math.floor(i / 4) * 74) + '" width="70" height="62" rx="7" fill="#fff" stroke="#AEBBD2" stroke-width="1.4"/><path d="M' + (RX + 32 + i % 4 * 82) + ',' + (yy + 76 + Math.floor(i / 4) * 74) + ' h44 m-44,14 h50 m-50,14 h30" stroke="#C6CFDD" stroke-width="4" stroke-linecap="round"/>'; }).join('') + '</g>', KP(Object.assign({}, o, { now: [] }))); };
    s += fo(96, 'main', A(6, '@compare', ['6@two'])) + fo(426, 'five-percent-off', A(6, '@compare', ['6@two'])) + part('<rect class="sheet" x="914" y="344" width="180" height="50" rx="25"/>' + text(1004, 378, 'By hand', { a: 'middle', s: 'font-size:26px;font-weight:700;fill:#8E3A26' }), KP(A(6, '@hand')));
    return { s: s, dy: 0, go: {} };
  };

  S[10] = function () {
    k.dir = 'shop'; var s = '', X = 96, Y = 92, W = 630, MX = 752, MW = 432, c = function (i, v, o) { return t.cmd(MX + 34, 226 + i * 38, MW - 68, v, o); }, M = 562, U = 466;
    s += R.page(X, Y, W, 340, A(0, 0, ['1@pull'])) + R.file(X + 16, Y + 146, W - 32, 114, 'prices.py', A(0, 0), { plus: 1, minus: 1 }) + R.line(X + 16, Y + 206, W - 32, 4, '', 'DISCOUNT = 0', 'del', A(0, 0)) + R.line(X + 16, Y + 238, W - 32, '', 4, 'DISCOUNT = 0.5', 'add', A(0, 0, ['5@line']));
    var ck = function (st, w, o) { return R.checks(X + 16, Y + 276, W - 32, [['tests', st, w]], o); };
    s += ck('wait', 'waits', A(0, 0, [], '2@runs')) + ck('busy', 'runs', A(2, '@runs', ['4@bottom'], 5)) + t.txt(MX, 476, 'One of these two', A(4, '@answer', [], 5), { s: 'font-size:26px;font-weight:650' }) + R.checks(MX, 498, MW, [['tests', 'ok', 'passed']], A(4, '@tick', ['4@green'], 5)) + R.checks(MX, 566, MW, [['tests', 'bad', 'failed']], A(4, '@red', ['4@red'], 5)) + ck('ok', 'passed', A(5, 0, ['5@tick']));
    // the machine
    var SCR = part('<rect class="own" x="' + (MX + 24) + '" y="146" width="' + (MW - 48) + '" height="202" rx="10" fill="#15171A"/>', KP(A(1, '@machine')));
    s += part('<g transform="translate(' + MX + ' 92)"><rect class="hl" x="-7" y="-7" width="' + (MW + 14) + '" height="294" rx="24"/>' + k.rack(MW, 280, '', 'A check') + '</g>', KP(A(1, '@machine', ['1@check', '2@machine']))) + t.cmd(MX + 34, 226, MW - 68, 'Pull request 12', A(1, '@machine', [], '2@runs')).replace(/^/, SCR) + part('<rect class="own" x="' + (MX + 24) + '" y="146" width="' + (MW - 48) + '" height="202" rx="10" fill="#15171A"/><text x="' + (MX + 46) + '" y="180" style="font-size:20px;font-weight:600;fill:#A9B0BD" class="own">Test run</text>', KP(A(2, '@runs')));
    s += c(0, '$ python3 -m unittest', A(2, '@tests', ['2@tests'])) + c(1, 'Ran 1 test in 0.000s', A(3, '@tests', ['3@code'])) + c(2, D.GR('OK'), A(3, '@after', ['3@after']));
    // the trial: branch and main together
    var P0 = [180, M], P1 = [420, U], P2 = [650, M];
    s += D.wire(P1[0], U, P0[0], M, A(2, '@branch'), { c: 'br' }) + D.point(P0[0], M, 'new', A(2, '@github', ['2@main']), { sha: '139dbb2', msg: 'main' }) + D.point(P1[0], U, 'br', A(2, '@branch', ['2@branch']), { sha: 'e148977' });
    s += D.wire(P2[0], M, P0[0], M, A(2, '@trial'), { dash: 1 }) + D.wire(P2[0], M, P1[0], U, A(2, '@trial'), { dash: 1, c: 'br' }) + D.point(P2[0], M, 'ok', A(2, '@trial', ['2@trial', '3@merge']), { dash: 1, msg: 'branch + main' });
    s += k.duo(MX, 480, MW, 'Only for a trial', 'As the code is after the merge', A(2, '@trial', ['2@trial', '3@merge'], 4), 0, {}, A(3, '@as', [], 4));
    s += k.duo(MX, 480, MW, 'A green tick', 'The line is wrong all the same', A(5, '@tick', ['5@wrong'], 6), D.CLAY, {}, A(5, '@although', [], 6));
    s += D.codeline(MX + 81, 396, 270, 'DISCOUNT = 0.5', '', A(6, '@reads', ['6@same'], 7), 26) + t.ar('M968,456 V498', [968, 510], A(6, '@reads', [], 7), '#2F6FD8', { a: 90, w: 4, k: 1.4 }) + D.codeline(MX, 516, MW, 'right = 20 * (1 - prices.DISCOUNT)', '', A(6, '@test', ['6@test'], 7), 20) + t.txt(968, 594, 'The test knows only this line', A(6, '@same', [], 7), { a: 'middle', s: 'font-size:24px;font-weight:600' });
    s += k.duoI('pipeline', MX, 480, MW, 'Your first workflow', 'Builds such a check', A(7, '@lesson', ['7@workflow']), {}, A(7, '@builds'));
    return { s: s, dy: 0, go: {} };
  };

  S[11] = function () {
    k.dir = 'tom'; var s = '', X = 96, Y = 92, W = 704, TT = k.tw2('5 percent off', 27, 650), c = function (i, v, o) { return D.c(X, 486, W, i, v, o); };
    s += R.page(X, Y, W, 372, A(1, '@opens', ['1@page'])) + R.tabs(X, Y, W, 3, A(1, '@opens')) + R.file(X + 16, Y + 206, W - 32, 150, 'prices.py', A(1, '@opens'), { plus: 1, minus: 1 }) + R.line(X + 16, Y + 270, W - 32, 4, '', 'DISCOUNT = 0', 'del', A(1, '@opens')) + R.line(X + 16, Y + 302, W - 32, '', 4, 'DISCOUNT = 0.5', 'add', A(1, '@opens', ['3@line', '7@line'])) + R.line(X + 16, Y + 334, W - 32, 5, 5, '', '', A(1, '@opens'));
    s += k.ring(114, Y + 57, TT + 4, 34, 8, A(2, '@title', [], 4)) + k.ring(X + 118, Y + 288, 172, 28, 6, A(3, '@line', [], 4));
    s += t.who('Tom', 904, 196, 1.25, A(0, 0, ['1@tom', '7@he'])) + part(text(984, 136, 'Not in the office', { s: 'font-size:22px' }) + text(984, 168, 'on Friday', { s: 'font-size:22px' }), KP(A(1, '@friday', [], 2)));
    s += k.duo(RX, 262, RW, 'The title says', '5 percent off', A(2, '@title', ['2@five'], 7), 0, {}, A(2, '@five', [], 7)) + k.duo(RX, 374, RW, 'The line says', '1 − 0.5 = 0.5, one half', A(3, '@line', ['3@half'], 7), 0, {}, A(3, '@one', [], 7));
    s += k.ring(RX, 262, RW, 94, 12, A(4, '@title', [], 5)).replace(/#4F8AEA/g, '#B4553F') + k.ring(RX, 374, RW, 94, 12, A(4, '@line', [], 5)).replace(/#4F8AEA/g, '#B4553F');
    s += D.price(RX, 486, 172, 'The title', '5%', 'ok', A(4, '@title', [], 5), 52) + D.price(RX + 188, 486, 172, 'The line', '50%', 'bad', A(4, '@line', [], 5), 52);
    s += k.duoI('pipeline', RX, 486, RW, 'The check', 'Does not read the title', A(5, '@check', ['5@check'], 6), {}, A(5, '@read', [], 6));
    s += D.term(X, 486, W, 2, 'Tom', A(6, 0)) + D.idle(X, 486, W, A(6, 0, [], '6@tries')) + c(0, '$ python3 prices.py 20', A(6, '@tries', ['6@tries'])) + c(1, 'A book of 20.00 euros costs ' + D.RD('10.00') + ' euros.', A(6, '@costs', ['6@costs'])) + D.price(RX, 486, RW, 'A real price', '€10.00', 'bad', A(6, '@costs', ['6@ten'], 7));
    s += k.duo(RX, 290, RW, 'Tom reads', 'what the line says', A(7, '@reads', ['7@reads']), D.OK, {}, A(7, '@says')) + k.duo(RX, 410, RW, 'Olivia reads', 'what she wanted', A(7, '@not', ['7@wanted']), D.CLAY, {}, A(7, '@wanted'));
    return { s: s, dy: 0, go: {} };
  };

  S[12] = function () {
    var s = '', X = 96, Y = 92, W = 704, BY = Y + 298, line = 'DISCOUNT = 0.5';
    s += R.page(X, Y, W, 554, A(0, 0)) + R.tabs(X, Y, W, 3, A(0, 0)) + R.file(X + 16, Y + 206, W - 32, 236, 'prices.py', A(0, 0), { plus: 1, minus: 1 }) + R.line(X + 16, Y + 264, W - 32, 4, '', 'DISCOUNT = 0', 'del', A(0, 0)) + R.line(X + 16, Y + 296, W - 32, '', 4, line, 'add', A(0, 0, ['1@line', '4@line']));
    var bx = function (rows, o, f) { return R.box(X + 32, BY + 22, W - 64, rows, o, f); };
    s += bx(['Write a comment'], A(1, '@writes', ['1@comment'], '2@words')) + bx(['This is wrong'], A(2, '@words', ['2@this'], 3), { bad: 1 }) + bx(['The title says 5 percent.'], A(3, 0, ['3@title'], '3@is'), {});
    s += R.comment(X + 32, BY + 20, W - 64, 'Tom', ['The title says 5 percent.', 'Is 0.5 not 50 percent?'], A(3, '@is', ['3@is']));
    s += k.ring(X + 88, BY + 68, 262, 23, 5, A(4, '@reader', [], '4@asks')) + k.ring(X + 88, BY + 98, 250, 23, 5, A(4, '@asks', [], 5));
    s += t.who('Tom', 1004, 250, 1.6, A(0, 0, ['1@tom'], 2)) + k.duo(RX, 330, RW, 'At the line', 'Not in a chat, not later', A(1, '@clicks', ['1@there'], 2), 0, {}, A(1, '@there', [], 2));
    s += t.who('Olivia', 1004, 250, 1.6, A(2, 0, ['2@olivia'], 3)) + k.duo(RX, 330, RW, 'What is wrong?', 'And why?', A(2, '@what', ['2@what'], 3), D.CLAY, {}, A(2, '@why', [], 3));
    s += t.who('Tom', 1004, 250, 1.6, A(3, 0, ['3@he'], 4)) + k.duo(RX, 330, RW, 'What Tom sees', 'And one question', A(3, '@title', ['3@title'], 4), D.OK, {}, A(3, '@is', [], 4));
    [['1', 'At the line', '@line'], ['2', 'What the reader sees', '@reader'], ['3', 'A question', '@question']].forEach(function (q, i) { var y = 120 + i * 110; s += part('<rect class="hl" x="' + (RX - 6) + '" y="' + (y - 6) + '" width="' + (RW + 12) + '" height="98" rx="18"/><rect class="sheet" x="' + RX + '" y="' + y + '" width="' + RW + '" height="86" rx="14"/>' + text(RX + 76, y + 52, q[1], { s: 'font-size:25px;font-weight:650' }), KP(A(4, q[2], ['4' + q[2]], 5))) + k.num(RX + 40, y + 43, q[0], A(4, q[2], [], 5)); });
    s += R.menu(RX - 6, 96, RW + 12, [['Comment', 'I say something', A(5, '@three', ['6@comment']), A(6, '@say')], ['Approve', 'This can go into main', A(5, '@three', ['6@approve']), A(6, '@main')], ['Request changes', 'Please repair this first', A(5, '@three', ['7@request']), A(7, '@please')]], A(5, 0, ['5@review']), { pick: [2, A(7, '@takes')], btn: A(5, 0, ['5@sends']) });
    s += R.event(X + 16, Y + 500, W - 32, 'Tom', 'requested changes', 'bad', A(7, '@takes', ['7@takes'])) + k.duo(RX, 500, RW, 'Changes requested', 'Repair it first', A(7, '@takes', []), D.CLAY);
    return { s: s, dy: 0, go: {} };
  };
})();
