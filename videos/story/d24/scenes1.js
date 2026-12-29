/* Steps 2 and 3: the file that git commit -am leaves out, and the same code in an empty folder. The lines of the terminals are from docs/stories/notes/d24.md. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, NAVY = k.NAVY, L = k.when;

  S[2] = function () {
    k.dir = 'bookshop'; var s = '', TX = 96, TY = 92, TW = 650, c = function (i, v, o, b) { return D.c(TX, TY, TW, i, v, o, b); }, FX = 776, FW = 408, ry = function (i) { return 166 + i * 160; }, CY = 424;
    // who he is, and the shop
    s += t.who('Victor', 300, 440, 3.3, A(0, 0, ['1@victor'], 2)) + part('<rect class="hl" x="543" y="243" width="634" height="254" rx="26"/><rect class="sheet" x="550" y="250" width="620" height="240" rx="20"/>' + k.known('bookshop', 650, 370, 130) + text(744, 358, 'Bookshop', { s: 'font-size:46px;font-weight:700' }) + text(744, 408, 'An online shop for books', { s: 'font-size:28px' }), KP(A(1, '@shop', ['1@bookshop'], 2)));
    // his change: three files
    s += t.who('Victor', 250, 420, 2.7, A(2, 0, ['2@his'], 3)) + k.duo(430, 316, 316, 'His change', 'Three files', A(2, '@change', ['2@change'], 3), 0, {}, A(2, '@three', [], 3));
    s += D.place(FX, 92, FW, 554, 'folder', 'bookshop', A(2, 0, []));
    [['app.py', 'The page', '@page', ['2@page', '4@m', '6@takes']], ['test_app.py', 'Its test', '@test', ['2@test', '4@m', '6@takes']], ['discount.py', 'New: the discount', '@new', ['2@discount', '5@discount', '7@third', '8@question']]].forEach(function (q, i) {
      s += D.file(FX + 24, ry(i), q[0], A(2, q[2], q[3]), { w: 200 }) + t.txt(FX + 26, ry(i) + 82, q[1], A(2, q[2]), { s: 'font-size:24px;font-weight:600' });
      if (i < 2) s += D.svg('<rect x="' + (FX + 304) + '" y="' + (ry(i) - 8) + '" width="80" height="62" rx="14" fill="#FBF0DD" stroke="#D9B878" stroke-width="1.8"/><text class="mono" x="' + (FX + 344) + '" y="' + (ry(i) + 35) + '" text-anchor="middle" style="font-size:36px;font-weight:700;fill:#8A6114">M</text>', A(4, '@m', [], '6@takes')) + D.svg(k.tick(FX + 344, ry(i) + 23).replace(/^/, '<g transform="translate(' + (FX + 344) + ' ' + (ry(i) + 23) + ') scale(1.6) translate(' + -(FX + 344) + ' ' + -(ry(i) + 23) + ')">') + '</g>', A(6, '@takes'));
      else s += D.svg('<rect x="' + (FX + 304) + '" y="' + (ry(i) - 8) + '" width="80" height="62" rx="14" fill="#F9E5DF" stroke="#CF8F7C" stroke-width="1.8"/><text class="mono" x="' + (FX + 344) + '" y="' + (ry(i) + 35) + '" text-anchor="middle" style="font-size:36px;font-weight:700;fill:#8E3A26;font-feature-settings:\'calt\' 0!important">??</text>', A(5, '@two')); });
    // the terminal
    s += D.term(TX, TY, TW, 7, 'Victor', A(3, 0)) + D.idle(TX, TY, TW, A(3, 0, [], '3@pytest')) + c(0, '$ pytest', A(3, '@pytest', ['3@pytest'], '6@types')) + c(1, D.GR('2 passed'), A(3, '@two', ['3@passed'], '6@types'));
    s += c(2, '$ git status --short', A(4, '@status', ['4@status'], '6@types')) + c(3, ' <tspan fill="#E9CF5E">M</tspan> app.py', A(4, '@each', [], '6@types')) + c(4, ' <tspan fill="#E9CF5E">M</tspan> test_app.py', A(4, '@each+120', [], '6@types')) + c(5, D.RD(k.apart('??')) + ' discount.py', A(4, '@each+240', ['5@question'], '6@types'));
    s += D.typ('t2', TX, TY, TW, 0, '$ git commit -am "Show the discount"', A(6, '@types', []), L(6, '@types', 0) + 200, 44) + D.cr(TX, TY, 0, 23, 3, A(6, '@a', [], 7), '#E9CF5E');
    s += c(1, '[main 275afff] Show the discount', A(7, 0, [])) + c(2, ' 2 files changed, 8 insertions(+), 2 deletions(-)', A(7, '@two', ['7@files'])) + c(3, '$ git push', A(8, '@pushes', ['8@pushes'])) + c(4, '$ git status --short', A(8, '@status', ['8@status'])) + c(5, D.RD(k.apart('??')) + ' discount.py', A(8, '@two', ['8@question']));
    // what the two signs mean
    s += t.who('Victor', 180, 566, 1.35, A(3, 0, ['3@his'], 4)) + k.duo(290, 484, 456, 'Two tests, two passed', 'On the laptop of Victor', A(3, '@two', ['3@passed'], 4), D.OK);
    [['M', 'Git knows this file', 'It is different now', '#8A6114', A(4, '@m', ['4@knows'], 6), A(4, '@different', [], 6)], ['??', 'Git does not know this file', 'It is a new file', '#8E3A26', A(5, '@two', ['5@know'], 6), A(5, '@discount', [], 6)]].forEach(function (q, i) { var y = CY + 4 + i * 112; s += part('<rect class="hl" x="' + (TX - 6) + '" y="' + (y - 6) + '" width="' + (TW + 12) + '" height="106" rx="18"/><rect class="sheet" x="' + TX + '" y="' + y + '" width="' + TW + '" height="94" rx="14"/><text class="mono" x="' + (TX + 62) + '" y="' + (y + 61) + '" text-anchor="middle" style="font-size:42px;font-weight:700;fill:' + q[3] + '">' + k.apart(q[0]) + '</text>' + text(TX + 126, y + 40, q[1], { s: 'font-size:27px;font-weight:650' }), KP(q[4])) + t.txt(TX + 126, y + 75, q[2], q[5], { c: 'k' }); });
    // the box of the commit
    s += D.commit(TX, CY, TW, 'Commit: Show the discount', A(6, '@commit', ['6@commit', '7@files']), { h: 222 }) + D.gap(TX + 420, CY + 92, 206, A(7, '@third')) + t.txt(TX + 523, CY + 172, 'Not in the commit', A(7, '@third'), { a: 'middle', s: 'font-size:22px;font-weight:650;fill:#8E3A26' }) + D.svg('<circle cx="' + (TX + 523) + '" cy="' + (CY + 115) + '" r="15" fill="#B4553F"/><path d="M' + (TX + 517.5) + ',' + (CY + 109.5) + ' l11,11 m0,-11 l-11,11" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>', A(7, '@third'));
    s += D.file(0, 0, 'app.py', A(6, '@takes', ['7@files']), { id: 'c2a', w: 170 }) + D.file(0, 0, 'test_app.py', A(6, '@takes', ['7@files']), { id: 'c2b', w: 204 });
    s += part('<g class="own">' + k.logo('github', TX + 452, CY + 33, 30) + '</g>' + text(TX + 476, CY + 41, 'On GitHub', { s: 'font-size:24px;font-weight:650' }), KP(A(8, '@pushes', ['8@pushes'])));
    return k.typed({ s: s, dy: 0, go: D.go(8, [G.track('c2a', [FX + 24, ry(0), 0], [[6, '@takes', [FX + 24, ry(0), 1], 80], [6, '@takes', [TX + 22, CY + 92, 1], 900]]), G.track('c2b', [FX + 24, ry(1), 0], [[6, '@takes', [FX + 24, ry(1), 1], 80], [6, '@takes+200', [TX + 204, CY + 92, 1], 900]])]) }, 8);
  };

  S[3] = function () {
    k.dir = 'bookshop'; var s = '', TX = 96, TY = 92, TW = 780, c = function (i, v, o, b) { return D.c(TX, TY, TW, i, v, o, b); }, FY = 424, FH = 222, X2 = 654, FW = 530, fx = [20, 226], fy = [60, 120, 178], RX = 904, RW = 280;
    var slot = function (X, i) { return [[X + 20, FY + 64], [X + 20, FY + 136], [X + 214, FY + 64], [X + 214, FY + 136]][i]; }, W4 = [184, 184, 298, 298];
    // what the colleague saw
    k.dir = 'shop'; s += t.who('cu2', 250, 290, 2, A(0, 0, ['1@colleague'], 2), {}, 'Colleague') + D.term(420, 170, 764, 3, 'Colleague', A(0, 0, [], 2)) + D.c(420, 170, 764, 0, '$ python app.py', A(0, 0, [], 2)) + D.c(420, 170, 764, 1, 'ModuleNotFoundError: ' + D.RD("No module named 'discount'"), A(0, 0, ['1@saw'], 2), 1);
    s += t.who('Victor', 250, 566, 2, A(1, '@victor', ['1@victor'], 2)) + k.duo(420, 460, 764, 'What did my colleague see?', 'Victor looks for it on his own laptop', A(1, '@wants', ['1@wants'], 2), 0, {}, A(1, '@see', [], 2)); k.dir = 'bookshop';
    // the terminal
    s += D.term(TX, TY, TW, 7, 'Victor', A(2, 0)) + D.idle(TX, TY, TW, A(2, 0, [], '2@git')) + c(0, '$ git clone https://github.com/.../shop ../clean', A(2, '@git', ['2@clone'], '4@starts')) + c(1, "Cloning into '../clean'...", A(2, '@fresh', [], '4@starts')) + c(2, 'done.', A(2, '@repository', [], '4@starts'));
    s += c(0, '$ cd ../clean', A(4, '@starts', [])); k.dir = 'clean'; s += c(1, '$ python app.py', A(4, '@app', ['4@app'])) + c(2, D.DIM('Traceback (most recent call last):'), A(4, '@python')) + c(3, D.DIM('  File "~/clean/app.py", ') + 'line 1' + D.DIM(', in &lt;module&gt;'), A(4, '@python', ['4@one'])) + c(4, '    from discount import reduced', A(4, '@one', ['4@one'])) + c(5, 'ModuleNotFoundError: ' + D.RD("No module named 'discount'"), A(4, '@no', ['4@module']), 1);
    // the two folders
    s += D.place(TX, FY, FW, FH, 'folder', 'bookshop', A(2, 0, ['3@two', '5@one', '6@old'])) + D.place(X2, FY, FW, FH, 'folder', 'clean', A(2, '@folder', ['2@clean', '3@two', '5@other']));
    [].concat(D.FILES, D.LOST).forEach(function (n, i) { var p = slot(TX, i), q = slot(X2, i); s += D.file(p[0], p[1], n, A(2, 0, i === 3 ? ['3@discount'] : []), { w: W4[i] }); if (i < 3) s += D.file(0, 0, n, A(2, '@makes', []), { w: W4[i], id: 'f3' + i }); else s += D.gap(q[0], q[1], W4[i], A(3, '@not')); });
    s += D.svg('<circle cx="' + (X2 + 363) + '" cy="' + (FY + 159) + '" r="15" fill="#B4553F"/><path d="M' + (X2 + 357.5) + ',' + (FY + 153.5) + ' l11,11 m0,-11 l-11,11" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>', A(3, '@not'));
    s += D.flag(TX + FW - 18 - D.flagW('It starts', 21), FY + 24, 'It starts', 'ok', A(5, '@starts', ['5@starts']), 21) + D.flag(X2 + FW - 18 - D.flagW('It stops', 21), FY + 24, 'It stops', 'bad', A(5, '@stops', ['5@stops']), 21);
    // at the right: Victor, the old folders, the machine
    s += t.who('Victor', RX + 140, 286, 1.8, A(2, 0, ['3@he'], 5));
    s += k.duo(RX, 200, RW, 'One laptop', 'Two results', A(5, 0, ['5@laptop'], 6), 0, {}, A(5, '@other', [], 6));
    s += ['Victor', 'cu2', 'cu14'].map(function (n, i) { return t.who(n, RX + 50 + i * 90, 186, .85, A(6, '@each+' + i * 160, ['6@person'], 7), {}, 0); }).join('') + k.duo(RX, 250, RW, 'An old folder', 'It hides the fault', A(6, '@old', ['6@old'], 7), D.CLAY, {}, A(6, '@nobody', [], 7));
    s += D.rack(RX, 92, RW, 312, 'A machine', A(7, '@machine', ['7@machine'])) + D.big(RX + RW / 2, 330, '?', 120, A(7, '@machine'), D.SK);
    return { s: s, dy: 0, go: D.go(7, [0, 1, 2].map(function (i) { var p = slot(TX, i), q = slot(X2, i); return G.track('f3' + i, [p[0], p[1], 0], [[2, '@folder+' + (100 + i * 160), [p[0], p[1], 1], 60], [2, '@folder+' + (160 + i * 160), [q[0], q[1], 1], 750]]); })) };
  };
})();
