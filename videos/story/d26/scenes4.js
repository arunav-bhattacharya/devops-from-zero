/* Steps 9 to 11: the fault again on the test server, the repair, and the question which version failed. The row of doors stands below the terminal in 9 and 10: the same row, first with the wrong condition, then with the right one. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, J = k.J, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, L = k.when, T = k.tokd, W = k.watch, GX = D.GX, GW = D.GW;
  var X = 96, TW = 768, RX = 884, RW = 300, DY = 456, DH = 94, c = function (i, v, o, b) { return D.c(X, 92, TW, i, v, o, b); };
  var LIST = ['JOBS', D.GR('✓') + ' build', D.RD('X') + ' deploy', '  ' + D.GR('✓') + ' Get the code', '  ' + D.GR('✓') + ' Get the package', '  ' + D.RD('X') + ' Deploy', '  ' + D.DIM('-') + ' Ring the alarm'];
  // the four doors with their conditions. cond: the plate of the last door
  var row = function (o, list) { return D.STEPS.map(function (n, i) { return (i < 3 ? D.plate(GX[i], DY, GW, 'success()', o, { mono: 1, st: 'blue' }) : '') + D.gates(GX[i], DY, GW, DH, n, list[i], { off: o.off }); }).join(''); };

  S[9] = function () {
    k.dir = 'bookshop'; var s = '', ed = [[2, T.k('on') + ':'], [3, '  ' + T.k('workflow_dispatch') + ':'], [4, '    ' + T.k('inputs') + ':'], [5, '      ' + T.k('break-deploy') + ':'], [6, '        ' + T.k('description') + ': Make the deploy fail, ...'], [7, '        ' + T.k('type') + ': boolean'], [8, '        ' + T.k('default') + ': false']];
    // he wants to see it again
    s += t.who('Sam', 270, 380, 2.700, A(0, 0, ['1@sam'], 2)) + D.sheet(480, 150, 704, 120, A(1, '@line', ['1@line'], 2)) + D.t(520, 222, 'The line is still the old one', 32, A(1, '@line', [], 2), 0, 0, 650) + J.card(480, 300, 340, 'Deploy', 'bad', A(1, '@fault', ['1@fault'], 2), { h: 92, fs: 30 }) + J.card(844, 300, 340, 'Ring the alarm', 'skip', A(1, '@fault+200', ['1@fault'], 2), { h: 92, fs: 30 }) + D.t(832, 450, 'The same fault, but in the light of day', 29, A(1, '@light', [], 2), D.BLUET, 'middle', 650);
    // the input
    s += D.ide(X, 92, TW, 'deploy.yml', 7, A(2, 0, [], '4@types'), '.github/workflows') + ed.map(function (q, i) { return D.src(X, 92, TW, i, q[0], q[1], A(2, 0, i === 3 ? ['2@break'] : i === 2 ? ['2@input'] : [], '4@types')); }).join('') + k.duo(RX, 92, RW, 'An input', 'A value for one run', A(2, '@input#2', ['2@value'], 3), D.SK, {}, A(2, '@value', [], 3));
    // two servers
    s += D.server(RX, 92, RW, 162, 'test server', A(3, 0, ['3@test'])) + D.t(RX + 116, 188, 'Bookshop', 23, A(3, 0), 0, 0, 650) + D.server(RX, 274, RW, 162, 'shop', A(3, 0, [])) + D.shop(RX + 196, 364, 1.05, 1, A(3, 0, ['3@open'])) + J.sign(RX + 264, 178, 1.7, 'bad', A(3, '@fails', [], '4@types')) + J.sign(RX + 264, 178, 1.7, 'bad', A(6, '@deploy'));
    // the terminal
    s += D.term(X, 92, TW, 8, 'Sam', A(4, '@types')) + D.typ('t9a', X, 92, TW, 0, '$ gh workflow run deploy.yml -f break-deploy=true', A(4, '@types', [], 5), L(4, '@types', 0) + 200, 42) + c(1, D.GR('✓') + ' Created workflow_dispatch event for deploy.yml at main', A(4, '@true', [], 5));
    s += D.typ('t9b', X, 92, TW, 0, '$ gh run watch', A(5, 0, [], 7), L(5, '@gh', 0), 46) + c(3, D.DIM('*') + ' deploy', A(5, '@follows+150', [], '6@deploy')) + LIST.map(function (v, i) { return c(1 + i, v, A(i < 5 && i !== 2 ? 5 : 6, ['@follows', '@follows', '@deploy', '@steps', '@steps+200', '@deploy', '@alarm'][i], [[], [], [], [], [], ['6@red'], ['6@skipped']][i], 7), i === 5); }).join('');
    s += c(0, '$ actionlint', A(7, '@actionlint', ['7@actionlint'])) + k.duoI('find', X + 24, 190, 400, 'actionlint', 'Checks workflow files', A(7, '@tool', ['7@checks'])) + k.duo(X + 440, 190, TW - 464, 'No output', 'It finds no fault', A(7, '@finds', ['7@nothing']), D.CLAY);
    // the doors
    s += row(A(2, 0), [[['', 2, 0], ['ok', 5, '@steps']], [['', 2, 0], ['ok', 5, '@steps+200']], [['', 2, 0, ['3@fails']], ['bad', 6, '@deploy', ['6@red']]], [['', 2, 0], ['skip', 6, '@alarm', ['6@skipped']]]]) + D.plate(GX[3], DY, GW, 'success() &amp;&amp; ...', A(2, 0), { mono: 1, st: 'blue' });
    return k.typed({ s: s, dy: 0, go: {} }, 7);
  };

  S[10] = function () {
    k.dir = 'bookshop'; var s = '', src = function (i, n, v, o, q) { return D.src(X, 92, 1088, i, n, v, o, q); }, IN = '        ', CR = function (from, len, o) { return k.ring(X + 68 + from * 12 - 2, 92 + 74 + 68 - 14, len * 12 + 4, 27, 4, o); };
    // the repair
    s += D.ide(X, 92, 1088, 'deploy.yml', 4, A(0, 0, [], 5), '.github/workflows') + src(0, 52, '      - ' + T.k('name') + ': Ring the alarm', A(0, 0, [], 5)) + src(1, 53, IN + T.k('if') + ": steps.deploy.outcome == " + T.s("'failure'"), A(0, 0, [], '1@writes')) + src(1, 53, IN + T.k('if') + ": steps.deploy.outcome == " + T.s("'failure'"), A(1, '@writes', [], 5), 'del') + src(2, 53, IN + T.k('if') + ': ' + T.f('failure()') + ' &amp;&amp; steps.deploy.outcome == ' + T.s("'failure'"), A(1, '@writes', ['1@failure'], 5), 'add') + src(3, 54, IN + T.k('run') + ': ./alarm.sh ' + T.s('"The deploy failed"'), A(0, 0, [], 5));
    s += CR(12, 9, A(2, '@did', [], 3)) + CR(25, 33, A(2, '@deploy', [], 3)) + CR(25, 33, A(3, '@second', [], 5));
    s += k.duo(X, 316, 532, 'failure()', 'Did a step fail?', A(1, '@failure', ['2@did'], 3), D.OK, {}, A(2, '@did', [], 3)) + k.duo(652, 316, 532, '&amp;&amp;', 'And', A(1, '@and#2', [], '2@deploy'), D.SK) + k.duo(652, 316, 532, "steps.deploy.outcome == 'failure'", 'Was it the deploy?', A(2, '@deploy', ['2@deploy'], 3), D.OK);
    s += part('<rect class="hl" x="' + (X - 7) + '" y="309" width="546" height="128" rx="24"/><g transform="translate(' + X + ' 316)">' + k.rack(532, 114, '', 'shop') + '</g>', KP(A(3, 0, ['3@version'], 5))) + part(k.known('bookshop', X + 56, 388, 50), KP(A(3, 0, [], 5))) + D.t(X + 96, 397, 'The old version still runs', 24, A(3, '@old', [], 5)) + D.shop(X + 468, 394, .9, 1, A(3, '@runs', [], 5));
    s += D.sheet(652, 316, 532, 114, A(4, 0, ['4@nobody'], 5)) + part(D.moonD(702, 374, 24), KP(A(4, 0, [], 5))) + D.t(752, 383, 'No reason to wake somebody', 27, A(4, '@nobody', [], 5), 0, 0, 650);
    // the terminal
    s += D.term(X, 92, TW, 8, 'Sam', A(5, 0)) + D.c(X, 92, TW, 0, k.idle(), A(5, 0, [], '5@commits')) + c(0, '$ git commit -am "Ring after a failed deploy"', A(5, '@commits', ['5@commits'], 6)) + c(1, '[main dd536e1] Ring after a failed deploy', A(5, '@commits+350', [], 6)) + c(2, ' 1 file changed, 1 insertion(+), 1 deletion(-)', A(5, '@commits+350', [], 6)) + c(3, '$ git push', A(5, '@pushes', ['5@pushes'], 6)) + c(4, '   e390eb5..dd536e1  main -&gt; main', A(5, '@pushes+350', [], 6)) + c(5, '$ gh workflow run deploy.yml -f break-deploy=true', A(5, '@breaks', ['5@breaks'], 6)) + c(6, D.GR('✓') + ' Created workflow_dispatch event for deploy.yml at main', A(5, '@breaks+450', [], 6));
    var L2 = LIST.slice(0, 6).concat('  ' + D.GR('✓') + ' Ring the alarm'), L3 = [LIST[0], LIST[1], D.GR('✓') + ' deploy', LIST[3], LIST[4], '  ' + D.GR('✓') + ' Deploy', LIST[6]];
    s += c(0, '$ gh run watch', A(6, 0, [], 7)) + L2.map(function (v, i) { return c(1 + i, v, A(6, i < 5 ? 0 : i === 5 ? '@red' : '@tick', i === 5 ? ['6@red'] : i === 6 ? ['6@tick'] : [], 7), i === 5); }).join('');
    s += c(0, '$ gh workflow run deploy.yml', A(7, 0, ['7@run'])) + c(1, '$ gh run watch', A(7, '@fault-200', [])) + L3.slice(1).map(function (v, i) { return c(2 + i, v, A(7, i < 5 ? '@fault' : '@skipped', i === 5 ? ['7@skipped'] : [])); }).join('');
    // the phone on the desk
    s += D.phone(RX + 18, 92, RW - 36, 348, A(5, 0, ['6@phone']), '11:20') + D.sheet(RX + 38, 214, 224, 120, A(6, '@rings', [])) + part(W.bellD(RX + 74, 252, 32, '#B4553F') + text(RX + 102, 260, 'Alarm', { s: 'font-size:23px;font-weight:700' }) + text(RX + 56, 308, 'The deploy failed', { s: 'font-size:23px;font-weight:600' }), KP(A(6, '@rings')));
    s += D.flag(RX + 150 - D.flagW('No new alarm', 24) / 2, 396, 'No new alarm', 'ok', A(7, '@right', ['7@right']), 24);
    // the doors, now with the right condition
    s += row(A(0, 0), [[['', 0, 0], ['ok', 3, '@if'], ['', 5, 0], ['ok', 6, 0], ['ok', 7, '@fault']], [['', 0, 0], ['bad', 3, '@earlier', ['3@earlier']], ['', 5, 0], ['ok', 6, 0], ['ok', 7, '@fault']], [['', 0, 0], ['skip', 3, '@fails'], ['', 5, 0], ['bad', 6, '@red', ['6@red']], ['ok', 7, '@fault']], [['', 0, 0], ['skip', 3, '@fails+200', ['4@nobody']], ['', 5, 0], ['ok', 6, '@tick', ['6@tick']], ['skip', 7, '@skipped', ['7@skipped']]]]) + D.plate(GX[3], DY, GW, 'success() &amp;&amp; ...', A(0, 0, [], '1@writes'), { mono: 1, st: 'blue' }) + D.plate(GX[3], DY, GW, 'failure() &amp;&amp; ...', A(1, '@writes', []), { mono: 1, st: 'new' });
    return { s: s, dy: 0, go: {} };
  };

  S[11] = function () {
    var s = '', NX = 200, NY = 120, Z = 44, cw = Z * .6, a = '1.4.0-ci.', b = '0eaf411', w1 = a.length * cw + 40, w2 = b.length * cw + 40, x0 = 640 - (w1 + w2 + 8) / 2;
    // the phone says too little
    s += D.phone(130, 92, 270, 554, A(0, 0, ['1@alarm'], 2), '02:10') + D.sheet(152, 230, 226, 150, A(0, 0, ['1@failed'], 2)) + part(W.bellD(190, 272, 34, '#B4553F') + text(220, 280, 'Alarm', { s: 'font-size:24px;font-weight:700' }) + text(172, 340, 'The deploy failed', { s: 'font-size:23px;font-weight:600' }), KP(A(0, 0, [], 2)));
    s += D.t(800, 160, 'Which version?', 44, A(1, '@which', [], 2), D.BLUET, 'middle', 700) + ['1.2.0', '1.3.0', '1.4.0'].map(function (v, i) { var x = 500 + i * 232, o = A(1, '@which+' + i * 180, [], 2); return D.sheet(x, 220, 212, 250, o) + part(k.known('package', x + 106, 320, 110) + text(x + 106, 434, v, { a: 'middle', s: 'font-size:34px;font-weight:700' }), KP(o)); }).join('') + D.t(834, 530, 'Versions of the shop', 27, A(1, '@version', [], 2), D.GREYT, 'middle');
    // the name in two parts
    s += D.gap(x0, 160, w1 + w2 + 8, A(2, 0, [], '3@number'), '#4F8AEA', 96) + D.t(640, 218, 'a name of its own', 30, A(2, '@name', [], '3@number'), D.BLUET, 'middle', 650) + D.t(640, 136, 'One deploy, one name', 30, A(2, 0, [], 4), 0, 'middle', 700) + part(k.known('package', 640, 420, 170) + text(640, 548, 'Bookshop', { a: 'middle', s: 'font-size:32px;font-weight:700' }), KP(A(2, 0, ['2@deploy'], 3)));
    s += D.cs(x0, 160, 96, a, a, A(3, '@number', ['3@number'], 4), { z: Z, w: w1, c: D.VC, b: 1 }) + D.cs(x0 + w1 + 8, 160, 96, b, b, A(3, '@seven', ['3@seven'], 4), { z: Z, w: w2, c: ['#2F6FD8', '#FFFFFF'], b: 1 });
    s += k.duoI('package', 140, 330, 440, 'Release 1.4.0', 'The number of the release', A(3, '@number', [], 4)) + D.sheet(600, 330, 584, 200, A(3, '@seven', [], 4)) + part(k.known('commit', 640, 372, 44) + text(674, 382, 'The id of the commit', { s: 'font-size:26px;font-weight:650' }) + '<text class="mono own" x="624" y="452" style="font-size:21px;fill:#59636E"><tspan style="font-size:30px;font-weight:700;fill:#2F6FD8">0eaf411</tspan>767ac49d4208045a0f37...</text>' + text(624, 500, 'The first seven characters', { s: 'font-size:25px;font-weight:600' }), KP(A(3, '@seven', [], 4)));
    // the jobs and their machines
    var RXX = [96, 476, 856], RWW = 328, N = ['version', 'build', 'deploy'];
    N.forEach(function (n, i) { var x = RXX[i], w = i ? '@all+' + (i - 1) * 160 : 0, o = A(4, w); s += J.card(x + 28, 280, RWW - 56, n, '', A(4, w, i ? ['4@jobs'] : ['4@one']), { h: 80, fs: 30, icon: i === 2 ? 'cloud' : i ? 'package' : 'commit' }); s += '<g>' + D.rack(x, 210, RWW, 390, 'Machine ' + (i + 1), A(5, '@machine+' + i * 160, ['5@machine'])) + '</g>' + J.card(x + 28, 280, RWW - 56, n, '', A(5, 0, []), { h: 80, fs: 30, icon: i === 2 ? 'cloud' : i ? 'package' : 'commit' }); });
    s += D.ver(RXX[0] + 164 - 110, 440, A(4, '@name', ['4@name', '6@name'])) + [1, 2].map(function (i) { return D.gap(RXX[i] + 54, 440, 220, A(5, '@nothing'), '#AEBBD2', 44) + D.t(RXX[i] + 164, 536, 'no name here', 24, A(5, '@nothing'), D.GREYT, 'middle'); }).join('');
    s += [436, 816].map(function (x) { return D.svg('<rect x="' + (x - 2) + '" y="196" width="28" height="418" rx="5" fill="#A7B2C6" stroke="#6B7890" stroke-width="1.6"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (j) { return '<path d="M' + (x - 1) + ',' + (236 + j * 38) + ' h26 M' + (x + (j % 2 ? 8 : 17)) + ',' + (198 + j * 38) + ' v38" stroke="#E6ECF5" stroke-width="2"/>'; }).join(''), A(5, '@share', [], '6@way')); }).join('');
    s += D.t(640, 150, 'One name for all jobs', 34, A(4, 0, [], 5), 0, 'middle', 700) + D.t(640, 150, 'The machines share nothing', 34, A(5, '@share', [], 6), D.BADT, 'middle', 700) + D.t(640, 150, 'The name needs a way', 34, A(6, 0), D.BLUET, 'middle', 700) + D.dash(380, 462, 516, 462, A(6, '@way')) + part('<g class="own"><circle cx="450" cy="462" r="25" fill="#2F6FD8"/></g><text class="own" x="450" y="473" text-anchor="middle" style="font-size:32px;font-weight:700;fill:#fff">?</text>', KP(A(6, '@way')));
    return { s: s, dy: 0, go: {} };
  };
})();
