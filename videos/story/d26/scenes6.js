/* Steps 17 to 19: the same lines three times, a composite action, a reusable workflow, and which one to take. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, J = k.J, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, L = k.when, T = k.tokd, X = 96;

  S[17] = function () {
    var s = '', W1 = 612, N = ['lint', 'test', 'build'], Y = [92, 282, 472], H = 174, EX = 724, EW = 460;
    N.forEach(function (n, i) {
      var y = Y[i], old = i === 2; s += D.sheet(X, y, W1, H, A(0, 0, [['1@lint'], ['1@test'], ['1@build']][i])) + D.t(X + 26, y + 50, n, 30, A(0, 0), 0, 0, 700) + D.t(X + 26, y + 84, 'job', 22, A(0, 0), D.GREYT);
      var pk = function (v, o, bad) { return D.cs(X + 166, y + 24, 52, T.k('python-version') + ': ' + T.s('"' + v + '"'), 'python-version: "3.14"', o, { w: 420, c: bad ? ['#4A2B2B', '#E9EBEE'] : 0 }); };
      s += pk('3.14', A(1, '@same+' + i * 120, ['1@same', '2@gets'], old ? '3@forgets' : '3@change')) + (old ? pk('3.14', A(3, '@forgets', ['3@forgets'], '4@composite'), 1) + pk('3.14', A(4, '@composite', [], '5@moves')) + D.cross(X + 586, y + 24, 16, A(3, '@forgets', [], '4@composite')) : pk('3.15', A(3, '@change+' + i * 300, ['3@change'], '4@composite')) + pk('3.14', A(4, '@composite', [], '5@moves')));
      s += part('<rect class="hl" x="' + (X + 161) + '" y="' + (y + 87) + '" width="430" height="62" rx="15"/><g class="own"><rect x="' + (X + 166) + '" y="' + (y + 92) + '" width="420" height="52" rx="10" fill="#E6EFFC" stroke="#7FA3DB" stroke-width="1.8"/></g>' + k.known('tool', X + 194, y + 118, 32) + text(X + 222, y + 126, 'Install the tools', { s: 'font-size:23px;font-weight:600' }), KP(A(1, '@same+' + (i * 120 + 80), ['1@same', '2@installs'], '5@moves')));
      s += D.gap(X + 166, y + 24, 420, A(5, '@moves', [], '6@one'), '#AEBBD2', 120);
      s += part('<rect class="hl" x="' + (X + 161) + '" y="' + (y + 19) + '" width="430" height="54" rx="14"/><g class="own"><rect x="' + (X + 166) + '" y="' + (y + 24) + '" width="420" height="44" rx="10" fill="#E3F1E7" stroke="#7FB59B" stroke-width="1.8"/></g>' + J.icon(X + 192, y + 46, 'ok', 1) + text(X + 216, y + 54, 'Get the code', { s: 'font-size:23px;font-weight:600' }), KP(A(7, '@after', ['7@checkout']))) + D.svg('<path d="M' + (X + 376) + ',' + (y + 69) + ' v9 m-6,-5 l6,6 l6,-6" fill="none" stroke="#3F5C96" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>', A(7, '@after'));
      s += D.cs(X + 166, y + 84, 60, T.k('uses') + ': ./.github/actions/setup-app', 'uses: ./.github/actions/setup-app', A(6, '@one', ['6@uses']), { w: 420 });
    });
    // at the right
    s += k.duo(EX, 92, EW, 'The same lines', 'Three times', A(1, '@three', ['1@three'], 4), D.CLAY) + k.duoI('source', EX, 208, EW, 'Get Python', 'Then install the tools', A(2, '@python', ['2@python'], 4), {}, A(2, '@installs', [], 4)) + k.duo(EX, 324, EW, 'A new Python: 3.15', 'Three places to change', A(3, '@new', ['3@new'], 4), D.SK, {}, A(3, '@three', [], 4)) + k.duo(EX, 440, EW, 'One is forgotten', 'build still has 3.14', A(3, '@forgets', [], 4), D.CLAY);
    s += D.sheet(EX, 92, EW, 200, A(4, '@composite', ['4@composite'], 5)) + D.t(EX + 28, 156, 'A composite action', 31, A(4, '@composite', [], 5), 0, 0, 700) + D.t(EX + 28, 202, 'Some steps in one small file', 25, A(4, '@group', [], 5)) + D.t(EX + 28, 242, 'You use it as one step', 25, A(4, '@use', [], 5), D.BLUET, 0, 650);
    var ln = [[3, T.k('runs') + ':'], [4, '  ' + T.k('using') + ': composite'], [5, '  ' + T.k('steps') + ':'], [6, '    - ' + T.k('name') + ': Get Python'], [9, '        ' + T.k('python-version') + ': ' + T.s('"3.14"')], [10, '    - ' + T.k('name') + ': Install the tools'], [11, '      ' + T.k('run') + ': pip install ...']];
    s += D.ide(EX, 92, EW, 'action.yml', 7, A(5, '@file', ['5@file']), '') + ln.map(function (q, i) { return D.src(EX, 92, EW, i, q[0], q[1], A(5, '@file+' + (100 + i * 60), i === 1 ? ['5@file'] : [])); }).join('');
    s += D.sheet(EX, 416, EW, 100, A(5, '@folder', ['5@folder'])) + part(k.folderSign(EX + 44, 466, 48), KP(A(5, '@folder'))) + '<g>' + part('<text class="mono own" x="' + (EX + 82) + '" y="459" style="font-size:22px;font-weight:700;fill:#1F2A44">.github/actions/</text><text class="mono own" x="' + (EX + 82) + '" y="492" style="font-size:22px;font-weight:700;fill:#2F6FD8">setup-app</text>', KP(A(5, '@folder'))) + '</g>';
    s += k.duo(EX, 538, EW, 'One line is left', 'uses, and the path of the folder', A(6, '@one', ['6@line'], 7), D.OK, {}, A(6, '@uses', [], 7)) + k.duo(EX, 538, EW, 'After the checkout', 'The file is in the repository', A(7, '@after', ['7@file']), D.SK, {}, A(7, '@because'));
    return { s: s, dy: 0, go: {} };
  };

  S[18] = function () {
    var s = '', step = function (x, y, w, i, o, f) { return J.card(x, y, w, ['Get the package', 'Deploy', 'Ring the alarm'][i], '', o, Object.assign({ h: 56, fs: 24 }, f)); };
    // the wish: two servers, one after the other
    s += D.server(120, 200, 420, 260, 'test server', A(1, '@test', ['1@test'], 2)) + D.server(740, 200, 420, 260, 'shop', A(1, '@shop', ['1@shop'], 2)) + D.shop(1010, 354, 1.3, 1, A(1, '@shop', [], 2)) + D.ar(556, 330, 724, 330, A(1, '@then', [], 2)) + D.t(330, 360, 'First', 32, A(1, '@first', [], 2), D.BLUET, 'middle', 700) + D.t(640, 300, 'then', 26, A(1, '@then', [], 2), D.BLUET, 'middle', 650) + D.t(640, 550, 'One version, two servers', 32, A(1, 0, [], 2), 0, 'middle', 700);
    // the same job two times
    [['test server', X], ['shop', 652]].forEach(function (q, j) { s += D.sheet(q[1], 92, 532, 440, A(2, j ? '@two' : 0, ['2@job'], 3)) + D.t(q[1] + 30, 146, 'Job deploy', 31, A(2, j ? '@two' : 0, [], 3), 0, 0, 700) + D.t(q[1] + 502, 146, q[0], 25, A(2, j ? '@two' : 0, [], 3), D.BLUET, 'end', 650) + [0, 1, 2].map(function (i) { return step(q[1] + 30, 180 + i * 112, 472, i, A(2, ['@package', '@deploy', '@ring'][i], ['2' + ['@package', '@deploy', '@ring'][i]], 3), { h: 88, fs: 30 }); }).join(''); });
    s += D.t(640, 596, 'The same job, written two times', 30, A(2, '@times', [], 3), D.BADT, 'middle', 700);
    // the one file
    var EW = 596, ln = [[2, T.k('on') + ':'], [3, '  ' + T.k('workflow_call') + ':'], [4, '    ' + T.k('inputs') + ':'], [5, '      ' + T.k('server') + ':'], [8, '      ' + T.k('version') + ':'], [0, ''], [38, '        ' + T.k('if') + ': ' + T.f('failure()') + ' &amp;&amp; ...']];
    s += D.ide(X, 92, EW, 'deploy-to.yml', 7, A(3, 0, ['3@reusable']), '.github/workflows') + ln.map(function (q, i) { return D.src(X, 92, EW, i, q[0] || '', q[0] ? q[1] : '<tspan fill="#7E8796">...</tspan>', A(i === 0 ? 3 : i === 6 ? 7 : i === 5 ? 3 : 4, i === 6 ? '@condition' : [0, '@starts', '@inputs', '@server', '@version', 0][i], [[], ['4@workflow'], ['4@inputs'], ['4@server'], ['4@version'], [], ['7@condition']][i])); }).join('');
    s += D.sheet(716, 92, 468, 210, A(3, '@reusable', ['3@reusable'], 4)) + D.t(744, 156, 'A reusable workflow', 31, A(3, '@reusable', [], 4), 0, 0, 700) + D.t(744, 204, 'A full workflow in one file', 25, A(3, '@full', [], 4)) + D.t(744, 246, 'Another workflow calls it', 25, A(3, '@calls', [], 4), D.BLUET, 0, 650);
    s += k.duo(716, 92, 468, 'workflow_call', 'Another workflow can start it', A(4, '@starts', [], 5), D.SK) + k.duo(716, 208, 468, 'Two inputs', 'The server and the version', A(4, '@inputs', [], 5), D.SK);
    s += J.card(X, 430, EW, 'Another workflow', '', A(3, '@another', ['3@another'], 5), { h: 92, fs: 31, icon: 'pipeline' }) + D.svg('<path d="M' + (X + 120) + ',426 V404 m-10,10 l10,-11 l10,11" fill="none" stroke="#3F5C96" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', A(3, '@calls', [], 5)) + D.t(X + 150, 416, 'calls', 22, A(3, '@calls', [], 5), D.BLUET, 0, 650);
    s += D.cs(716, 330, 56, T.k('server') + ': test', 'server: test', A(4, '@server', ['4@server'], 5), { w: 468 }) + D.cs(716, 400, 56, T.k('version') + ': ' + D.VER, 'version: ' + D.VER, A(4, '@version', ['4@version'], 5), { w: 468 });
    // the two calls
    [['test-server', 'test', 430], ['shop', 'shop', 544]].forEach(function (q, i) {
      var y = q[2], sen = i ? '@second' : '@first', mk = function (st, o, right) { return J.card(X + 0, y, EW, q[0], st, o, { h: 92, fs: 31, right: right }); };
      s += mk('', A(5, sen, ['5' + sen], i ? '6@skips' : '6@fails'), 'server: ' + q[1]) + (i ? mk('skip', A(6, '@skips', ['6@skips']), 'needs test-server: skipped') : mk('bad', A(6, '@fails', ['6@fails']), 'server: test'));
      if (!i) s += D.svg('<path d="M' + (X + 120) + ',426 V404 m-10,10 l10,-11 l10,11" fill="none" stroke="#3F5C96" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', A(5, '@call'));
    });
    s += D.t(X + 150, 416, 'call', 22, A(5, '@call'), D.BLUET, 0, 650);
    s += D.server(716, 92, 468, 210, 'test server', A(5, 0, [])) + D.t(820, 222, 'Bookshop', 27, A(5, 0), 0, 0, 650) + J.sign(1128, 212, 2.2, 'bad', A(6, '@fails')) + D.server(716, 322, 468, 210, 'shop', A(5, 0, [])) + D.shop(920, 446, 1.35, 1, A(5, 0, ['6@shop'])) + D.t(1024, 455, 'old version', 23, A(6, '@skips'), D.OKT);
    s += k.duo(716, 550, 468, 'One file', 'The condition stands only here', A(7, '@one', ['7@one']), D.OK) + k.duo(716, 550, 468, 'The shop stays open', 'It never got the version', A(6, '@skips', [], 7), D.OK);
    return { s: s, dy: 0, go: {} };
  };

  S[19] = function () {
    var s = '', C1 = 356, C2 = 776, CW = 408, R = [230, 350, 470], H = 106, off = 5;
    s += D.sheet(X, 92, 1088, 498, A(0, 0, [], off)) + [[C1, 'Composite action', '2@composite', 'tool'], [C2, 'Reusable workflow', '3@reusable', 'pipeline']].map(function (q) { return part('<rect class="hl" x="' + (q[0] - 8) + '" y="104" width="' + (CW - 6) + '" height="92" rx="16"/>' + k.known(q[3], q[0] + 40, 150, 58) + text(q[0] + 84, 160, q[1], { s: 'font-size:29px;font-weight:700' }), KP(A(0, 0, [q[2]], off))); }).join('');
    [['You repeat', '@what', 1], ['Machine', '@machine', 2], ['Log', '@log', 4]].forEach(function (r, i) { s += D.svg('<path d="M' + (X + 20) + ',' + (R[i] - 14) + ' H1164" stroke="#E3E7EF" stroke-width="2"/>', A(0, 0, [], off)) + D.t(X + 28, R[i] + 58, r[0], 27, A(r[2], r[1], [], off), D.GREYT, 0, 650); });
    var cell = function (c, i, a, o) { return part('<rect class="hl" x="' + (c - 8) + '" y="' + R[i] + '" width="' + (CW - 6) + '" height="' + (H - 16) + '" rx="14"/>' + text(c + 24, R[i] + 58, a, { s: 'font-size:28px;font-weight:650' }), KP(o)); };
    s += cell(C1, 0, 'Some steps in a job', A(2, '@steps', ['2@steps'], off)) + cell(C1, 1, 'The one of your job', A(2, '@machine', ['2@machine'], off)) + cell(C2, 0, 'A full job', A(3, '@full', ['3@full'], off)) + cell(C2, 1, 'Its own', A(3, '@own', ['3@own'], off)) + cell(C1, 2, 'One step', A(4, '@one', ['4@one'], off)) + cell(C2, 2, 'Each of its steps', A(4, '@each', ['4@each'], off));
    s += D.t(640, 630, 'What do you repeat?', 32, A(1, '@ask', [], 2), D.BLUET, 'middle', 700);
    // the branch
    s += D.sheet(X, 92, 1088, 360, A(5, 0, [])) + part(k.known('branch', 146, 142, 46) + text(182, 151, 'Two branches', { s: 'font-size:29px;font-weight:700' }), KP(A(5, 0)));
    s += G.commit(420, 330, '0eaf411', 'The alarm names the version', A(5, 0, ['5@main']), { r: 18 }) + G.link(700, 200, 420, 330, A(5, '@branch')) + G.link(900, 200, 700, 200, A(5, '@branch+200')) + G.commit(700, 200, '', 'Composite action', A(5, '@branch', ['5@branch']), { r: 18, c: 'new' }) + G.commit(900, 200, '', 'Reusable workflow', A(5, '@branch+200', ['5@branch']), { r: 18, c: 'new' });
    s += part(k.label(232, 330, 'main'), KP(A(5, 0))) + part(k.label(1072, 200, 'tidy'), KP(A(5, '@branch+200')));
    s += D.sheet(X, 472, 532, 160, A(5, '@colleague', ['5@colleague'])) + part(k.ink.portrait(170, 610, 1.3, 'Zoe', 1, {}), KP(A(5, '@colleague'))) + D.t(256, 546, 'A colleague', 29, A(5, '@colleague'), 0, 0, 700) + D.t(256, 588, 'Reads the branch', 25, A(5, '@reads'));
    s += D.sheet(652, 472, 532, 160, A(5, '@alarm', ['5@main'])) + part(k.known('alarm', 726, 552, 80), KP(A(5, '@alarm'))) + D.t(790, 546, 'The alarm on main', 29, A(5, '@alarm'), 0, 0, 700) + D.t(790, 588, 'Works already', 25, A(5, '@works'), D.OKT, 0, 650) + J.sign(1130, 552, 1.9, 'ok', A(5, '@works'));
    return { s: s, dy: 0, go: {} };
  };
})();
