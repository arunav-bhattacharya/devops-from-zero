/* Steps 16 to 20: a good line that the cluster refuses, and one small change from the laptop to the visitors */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, O = k.gitops, F = k.f68, C = F.C, o = F.o, D = k.tokd, X0 = O.tx, M0 = O.mn, INK = '#1F2A44', DIR = 'bookshop-final';

  S[16] = function () {
    k.dir = DIR; var s = '', w = 620, r = 740, rw = 444, i;
    s += F.ide(96, 104, w, 3, 'redis.yaml', { on: 1, off: 5, wait: 0 }, [[30, '          ' + D.k('resources') + ':', { on: 1, off: 5, wait: 0 }], [31, '            ' + D.k('requests') + ': {cpu: 20m, memory: 30Mi}', { on: 1, off: 5, wait: 0 }], [32, '            ' + D.k('limits') + ': {memory: ' + D.n('100Mi') + '}', { on: 1, off: 5, now: ['1@limit', '2@good'], wait: '@limit' }, 'add']]);
    // the way into the cluster
    s += F.shop('r16', r, 352, rw, 196, { on: 0 }, { redis: ['6@redis'], copies: ['6@sells'] });
    s += F.box(r, 104, rw, 210, { on: 2, off: 3, now: ['2@protects'], wait: '@limit' }) + F.tx(r + rw / 2, 142, 'One server', 24, { on: 2, off: 3, wait: '@limit' }, 'middle', INK, 700) + part('<g class="own"><rect x="' + (r + 24) + '" y="164" width="150" height="120" rx="10" fill="#F4E4E0" stroke="#9C5148" stroke-width="2.400"/><rect x="' + (r + 198) + '" y="164" width="222" height="120" rx="10" fill="#E3F1E7" stroke="' + C.OK + '" stroke-width="2.400"/><path d="M' + (r + 186) + ',156 v136" stroke="#1F3A78" stroke-width="6" stroke-linecap="round"/></g>' + X0(r + 99, 218, 'Redis', 23, 'middle', 700) + X0(r + 99, 250, '100Mi at most', 20, 'middle', 600, C.MUT) + X0(r + 309, 218, 'Other programs', 23, 'middle', 700) + X0(r + 309, 250, 'keep their place', 22, 'middle', 600, C.OKT), o({ on: 2, off: 3, wait: '@protects' }));
    s += F.one(r + 90, 104, rw - 90, 'The new redis.yaml', { on: 3, now: ['3@change', '6@change'], wait: '@pushes' }, 'look', { icon: 'source', h: 64 }) + F.ar('M' + (r + 267) + ',172 V212', [r + 267, 226], { on: 3, wait: '@pushes' }, null, { a: 90 });
    s += part(F.hl(r, 232, rw, 84, 12) + '<rect class="own" x="' + r + '" y="232" width="' + rw + '" height="84" rx="12" fill="#F1F4F9" stroke="#5F6F8C" stroke-width="2.400"/>' + k.known('guardrail', r + 45, 274, 52) + X0(r + 86, 268, 'The gate of the cluster', 24, 'start', 700), o({ on: 3, now: ['4@cluster'], wait: '@stage' })) + F.tx(r + 86, 300, 'Stopped: no team name', 22, { on: 4, now: ['4@not'], wait: '@not' }, 'start', C.BADT, 700);
    // the terminal
    s += F.term(96, 296, w, 6, { on: 3, now: [], wait: 0 }) + F.cmd(96, 296, w, 0, '$ git push', { on: 3, now: ['3@pushes'], wait: '@pushes' }) + F.cmd(96, 296, w, 1, '$ ./check.sh run', { on: 3, now: ['3@runs'], wait: '@runs' });
    [[F.G('PASS') + '  04 servers    no changes ...'], [F.G('PASS') + '  05 cluster    the front page says ...'], [F.R('FAIL') + '  06 argocd     shop OutOfSync Healthy ...', 1], ['2 pass, 1 fail']].forEach(function (q, i) { s += F.cmd(96, 296, w, i + 2, q[0], { on: 3, now: i === 2 ? ['3@red'] : [], wait: L(3, '@stage', 0) + i * 90 - 60 }, q[1]); });
    s += F.one(96, 566, 1088, 'The message: write the label “team”', { on: 4, now: ['4@write'], wait: '@message' }, 'bad', { icon: 'guardrail', h: 72, z: 30 });
    // older than the rule
    s += F.box(96, 104, w, 176, { on: 5, wait: 0 }) + part('<path class="own" d="M130,180 H680" stroke="#9DB2D3" stroke-width="7" stroke-linecap="round"/>', o({ on: 5, wait: 0 }));
    [[200, 'File of Redis', 'no team name', '@file', '#9C5148'], [408, 'The rule', 'name the team', '@rule', '#5F6F8C'], [612, 'Today', 'a new limit', '@refuses', C.BLUE]].forEach(function (q) { s += part('<circle class="hl" cx="' + q[0] + '" cy="180" r="24"/><circle class="own" cx="' + q[0] + '" cy="180" r="15" fill="' + q[4] + '" stroke="#fff" stroke-width="4"/>' + X0(q[0], 146, q[1], 24, 'middle', 700) + X0(q[0], 228, q[2], 22, 'middle', 600, C.MUT), o({ on: 5, now: ['5' + q[3]], wait: q[3] === '@refuses' ? '@refuses' : q[3] })); });
    s += F.tx(304, 264, 'older', 22, { on: 5, wait: '@older' }, 'middle', INK, 700);
    s += F.tx(r + rw - 20, 387, 'It still sells', 22, { on: 6, wait: '@sells' }, 'end', C.OKT, 700);
    return { s: s, dy: 0, go: F.go(6, {}, [F.redis('r16', 'on', [])]) };
  };

  S[17] = function () {
    var s = '', cw = 440, card = function (id, x, icon, a, op) { return F.g(id, F.hl(x, 104, cw, 100, 14) + '<rect class="own" x="' + x + '" y="104" width="' + cw + '" height="100" rx="14" fill="#E1F0E6" stroke="' + C.OK + '" stroke-width="2.400"/>' + k.known(icon, x + 52, 154, 58) + X0(x + 94, 163, a, 27, 'start', 700) + '<g transform="translate(' + (x + cw - 34) + ' 154) scale(1.4)">' + k.tick(0, 0) + '</g>', op); };
    s += card('a17', 96, 'limits', 'Limit for the memory', { on: 0 }) + card('b17', 744, 'guardrail', 'Rule: name the team', { on: 1, wait: '@rule' });
    s += part('<rect class="own" x="604" y="96" width="72" height="116" rx="12" fill="#F9E5DF" stroke="' + C.BAD + '" stroke-width="3" stroke-dasharray="8 6"/><g transform="translate(640 154) scale(1.8)">' + k.xmark(0, 0) + '</g>', o({ on: 1, off: '4@pushes', wait: '@red' })) + F.tick(640, 154, { on: 4, wait: '@pushes' }, 2);
    s += F.one(380, 226, 520, 'A joint', { on: 2, now: ['2@joint'], wait: '@joint' }, 'look', { h: 60, z: 30 });
    s += F.box(96, 310, 532, 128, { on: 2, off: 4, now: ['2@names'], wait: '@names' }) + F.tx(362, 348, 'The two names before', 24, { on: 2, off: 4, wait: '@names' }, 'middle', INK, 700) + F.mn(362, 382, 'bookshop:1.0', 24, { on: 2, off: 4, wait: '@names' }, 'middle', '#1F3A78', 700) + F.mn(362, 416, 'bookshop:v1.0', 24, { on: 2, off: 4, wait: '@names' }, 'middle', '#1F3A78', 700);
    s += F.box(652, 310, 532, 128, { on: 2, off: 4, now: ['2@practice'], wait: '@practice' }) + F.tx(918, 362, 'One small practice alone', 26, { on: 2, off: 4, wait: '@practice' }, 'middle', INK, 700) + F.tx(918, 400, 'never shows this fault', 24, { on: 2, off: 4, wait: '@shows' }, 'middle', C.BADT, 650);
    s += F.one(96, 462, 1088, 'Stage 6: the way from Git into the cluster', { on: 3, off: 5, now: ['3@way'], wait: '@way' }, 'look', { icon: 'argo', h: 62, z: 28 });
    s += F.ide(96, 306, 1088, 2, 'redis.yaml', { on: 4, now: [], wait: 0 }, [[20, '    ' + D.k('metadata') + ':', { on: 4, wait: 0 }], [21, '      ' + D.k('labels') + ': {app: redis}', { on: 4, off: '4@team', wait: 0 }, 0, 1], [21, '      ' + D.k('labels') + ': {app: redis, ' + D.s('team: felix') + '}', { on: 4, now: ['4@team'], wait: '@team' }, 'add', 1]]);
    s += F.one(96, 462, 1088, 'After each change: the full list, not only the newest check', { on: 5, now: ['5@full'], wait: '@full' }, 'ok', { h: 62, z: 28 });
    s += F.strip('l17', 544, { on: 0, now: ['3@list'] });
    return { s: s, dy: 0, go: F.go(5, { a17: { start: [0, 0], 1: [['@together', [64, 0], 500]] }, b17: { start: [0, 0], 1: [['@together', [-64, 0], 500]] } }, [F.lamps('l17', 'gggggbgggggggg', [[4, '@fourteen', F.OK]]), F.count('l17n', 13, [[4, '@fourteen', 14]])]) };
  };

  S[18] = function () {
    k.dir = DIR; var s = '', w = 760;
    s += F.one(96, 104, 1088, 'Interview: “Can you show us a change?”', { on: 1, now: ['1@show'], wait: '@interview' }, 'look', { icon: 'person', h: 66, z: 28 });
    s += F.ide(96, 188, 1088, 2, 'app.py', { on: 0, now: [] }, [[F.GL, 'GREETING = ' + D.s('"Welcome to the Bookshop."'), { on: 0, off: '2@changes', now: ['2@line'] }, 0, 0], [F.GL, 'GREETING = ' + D.s('"Welcome to the Bookshop."'), { on: 2, wait: '@changes' }, 'del', 0], [F.GL, 'GREETING = <tspan fill="#C9AEFF">"Which book do you read next? Welcome to the Bookshop."</tspan>', { on: 2, now: ['2@which'], wait: '@new' }, 'add', 1]]);
    s += F.term(96, 346, w, 2, { on: 3, now: [], wait: 0 }) + F.cmd(96, 346, w, 0, '$ git commit -am "A new greeting"', { on: 3, now: ['3@commit'], wait: '@makes' }) + F.typ('ty18', 96, 346, w, 1, '$ git push', { on: 3, now: ['3@git'], wait: '@types' }, L(3, '@git', 0), 48);
    s += F.clock('k18', 1020, 406, 60, ['0'], { on: 3, now: ['4@long'], wait: '@last' });
    s += [0, 1, 2].map(function (i) { return F.box(96 + i * 370, 488, 348, 152, { on: 0, off: ['4@ten', '4@one', '4@five'][i] }, { c: '#F7F9FD', s: '#C3CEE2', dash: 1 }); }).join('');
    ['10 seconds', '1 minute', '5 minutes'].forEach(function (q, i) { s += F.box(96 + i * 370, 488, 348, 152, { on: 4, now: ['4@guess'], wait: ['@ten', '@one', '@five'][i] }, { c: '#F4F7FC' }) + F.tx(270 + i * 370, 548, q, 34, { on: 4, wait: ['@ten', '@one', '@five'][i] }, 'middle', INK, 750) + F.ask(270 + i * 370, 594, 22, { on: 4, wait: '@guess' }); });
    return k.typed({ s: s, dy: 0, go: F.go(4, {}, [F.rollGo('k18', 1, 0, [])]) }, 4);
  };

  S[19] = function () {
    var T = F.ST, CL = ['0', '4', '8', '12', '16', '20', '60', '100', '140', '180', '210', '229', '233', '237'], s, i, n = 12, bx = 262, bw = 766, X = function (v) { return bx + bw * v / 237; };
    s = F.map('m19', { on: 0 }, { no: ['protect'], count: 0, user: { on: 0, now: ['5@visitor'] }, field: function (g) { return o({ on: 0, now: g === 'build' ? ['1@pipeline'] : g === 'run' ? ['4@copies'] : [] }); } });
    s += F.clock('k19', 160, 164, 56, CL, { on: 0, now: ['1@sixteen', '5@four'] });
    // each stage of the way that is done; the wait of Argo CD
    s += part(k.tick(412, 288) + '', o({ on: 1, wait: '@tests' }));
    s += part('<path class="own" d="M668,304 V256 Q668,246 658,246 H360 Q350,246 350,256 V292" fill="none" stroke="#D9622F" stroke-width="4" stroke-dasharray="9 8"/><path class="own" d="M341,284 L350,296 L359,284" fill="none" stroke="#D9622F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', o({ on: 3, wait: '@asks' })) + F.one(420, 226, 176, 'News?', { on: 3, off: '4@question', wait: '@news' }, '', { h: 40, z: 23 }) + F.one(420, 226, 176, 'Yes', { on: 4, wait: '@question' }, 'ok', { h: 40, z: 23 });
    s += F.tok('t19', { on: 0 }, 1.05);
    s += F.one(1067, 214, 116, 'New!', { on: 5, wait: '@reads' }, 'neu', { h: 44, z: 23 });
    // the time as one bar
    s += F.box(96, 468, 948, 172, { on: 0, now: ['6@most'] });
    s += F.tx(116, 517, 'The time', 23, { on: 0 }, 'start', INK, 700) + part('<rect class="own" x="' + bx + '" y="488" width="' + bw + '" height="44" rx="9" fill="#EEF2F9"/>', o({ on: 0 }));
    [['b19a', 0, 16, C.build, 1, '@green'], ['b19b', 16, 229, '#D9622F', 3, '@asks'], ['b19c', 229, 237, C.run, 4, '@copies']].forEach(function (q) { s += part('<rect class="own" x="' + (X(q[1]) + 1) + '" y="488" width="' + (X(q[2]) - X(q[1]) - 2) + '" height="44" rx="6" fill="' + k.twoTone(q[3]) + '"/>', o({ on: q[4], wait: q[5] })); });
    s += F.tx(bx, 560, '16 s: pipeline', 21, { on: 1, wait: '@green' }, 'start', C.build, 700) + F.tx(X(122), 518, 'The new commit waits', 24, { on: 3, wait: '@every' }, 'middle', '#fff', 700) + F.tx(X(122), 560, '213 s', 21, { on: 4, wait: '@question' }, 'middle', '#A8431A', 700) + F.tx(X(237), 560, '8 s: new copies', 21, { on: 4, wait: '@start' }, 'end', '#1F4FA8', 700);
    // six runs
    var R = [91, 184, 210, 237, 294, 349], Y = function (v) { return bx + bw * v / 360; };
    s += F.tx(116, 612, 'Six runs', 23, { on: 6, wait: '@six' }, 'start', INK, 700) + part('<path class="own" d="M' + bx + ',604 H' + (bx + bw) + '" stroke="#9DB2D3" stroke-width="5" stroke-linecap="round"/>' + X0(Y(91), 634, '91 seconds', 20, 'middle', 650) + X0(bx + bw, 634, '6 minutes', 20, 'end', 650), o({ on: 6, wait: '@six' })) + R.map(function (v, i) { return part('<circle class="own" cx="' + Y(v) + '" cy="604" r="11" fill="' + C.NEW + '" stroke="#fff" stroke-width="3"/>', o({ on: 6, wait: L(6, '@runs', 0) + i * 110 })); }).join('');
    s += F.box(1060, 468, 124, 172, { on: 7, now: ['7@no'], wait: '@shop' }, { c: '#E1F0E6', s: C.OK }) + F.tx(1122, 526, '0', 48, { on: 7, wait: '@no' }, 'middle', C.OKT, 750) + ['errors in', '791', 'questions'].map(function (q, i) { return F.tx(1122, 560 + i * 28, q, 21, { on: 7, wait: '@no' }, 'middle', INK, 650); }).join('');
    return { s: s, dy: 0, go: F.go(7, { t19: { start: T.git, 1: [['@sixteen-500', T.pipe, 450], ['@tests', T.img, 500]], 2: [['@writes', T.git, 800]], 4: [['@question+200', T.argo, 700], ['@start', T.cluster, 500]], 5: [['@first', T.door, 400], ['@visitor', T.user, 500]] } }, [F.lamps('m19', F.OK, []),
      F.rollGo('k19', CL.length, 0, [[1, '@sixteen-600', 1], [1, '@sixteen-450', 2], [1, '@sixteen-300', 3], [1, '@sixteen', 4], [2, '@writes', 5], [3, '@nothing', 6], [3, '@asks', 7], [3, '@every', 8], [4, '@waits', 9], [4, '@waits+400', 10], [4, '@question', 11], [4, '@start', 12], [5, '@four', 13]])]) };
  };

  S[20] = function () {
    var s = '', W = [96, 466, 836], w = 348, G = (k.graf.C.old68 = '#9DB4D8', k.graf.C.new68 = '#B58CFF', k.graf), V = C.NEW, y = 236, i, plate = function (x, yy, z, v, c) { var pw = v.length * z * .6 + 28; return '<rect class="own" x="' + (x - pw / 2) + '" y="' + (yy - z * .85) + '" width="' + pw + '" height="' + z * 1.7 + '" rx="10" fill="' + (c || V) + '"/>' + M0(x, yy + z * .35, v, z, 'middle', 700, '#fff'); };
    s += F.crate(96, 104, 250, 108, 'Shop', 'bookshop', C.SHOP, { on: 0, now: ['1@copy'] }) + F.crate(362, 104, 250, 108, 'Shop', 'bookshop', C.SHOP, { on: 0, now: ['1@copy'] }) + part(plate(221, 194, 23, 'bb5c0ca') + plate(487, 194, 23, 'bb5c0ca'), o({ on: 1, wait: '@version' }));
    s += F.box(636, 104, 548, 108, { on: 2, now: ['2@seven'], wait: '@version' }, { c: '#F6F1FE', s: V }) + part(M0(664, 154, 'bb5c0ca', 32, 'start', 700, V) + M0(664 + 7 * 19.2, 154, '..................', 32, 'start', 500, '#A9B6CB'), o({ on: 2, wait: '@seven' })) + F.tx(664, 194, 'The id of the commit: its first 7 signs', 23, { on: 2, wait: '@signs' }, 'start', INK, 650);
    s += W.map(function (x, i) { return F.box(x, y, w, 268, { on: 0, off: ['3@dashboard', '4@log', '4@git'][i] }, { c: '#F7F9FD', s: '#C3CEE2', dash: 1 }); }).join('');
    // the dashboard
    s += G.page(W[0], y, w, 268, o({ on: 3, wait: '@dashboard', now: ['3@dashboard'] }), { crumb: ['Bookshop'], z: 21 }) + G.graph('g20', W[0] + 12, y + 54, w - 24, 202, 'Paid orders each second', o({ on: 3, wait: '@dashboard' }), { max: 1.2, z: 20, yt: [[0, '0'], [1, '1']], xt: [], to: 10, legend: [['8639de0', 'old68'], ['bb5c0ca', 'new68']], lines: [{ id: 'a', c: '#9DB4D8', pts: [[0, 1], [2, .97], [4, 1], [5, .98], [6, .5], [7, 0], [10, 0]], o: o({ on: 3, wait: '@old' }) }, { id: 'b', c: '#B58CFF', pts: [[0, 0], [5, 0], [6, .5], [7, .99], [8, 1], [10, .98]], o: o({ on: 3, wait: '@new' }) }] });
    // the log and Git
    s += F.box(W[1], y, w, 268, { on: 4, now: ['4@log'], wait: '@log' }) + part(k.known('log', W[1] + 36, y + 32, 38) + X0(W[1] + 66, y + 40, 'One line of the log', 24, 'start', 700), o({ on: 4, wait: '@log' })) + ['"version":', '"event": "order paid"', '"order": 983'].map(function (q, i) { return F.mn(W[1] + 24, y + 108 + i * 54, q, 22, { on: 4, wait: '@each' }, 'start', INK, 500); }).join('') + part(plate(W[1] + 240, y + 101, 22, 'bb5c0ca'), o({ on: 4, now: [], wait: '@same' }));
    s += F.box(W[2], y, w, 268, { on: 4, now: ['4@git', '6@line'], wait: '@git' }) + part(k.known('git', W[2] + 36, y + 32, 38) + X0(W[2] + 66, y + 40, 'Git: the commits', 24, 'start', 700), o({ on: 4, wait: '@git' })) + part(M0(W[2] + 24, y + 108, 'adb5781', 21, 'start', 500, C.MUT) + X0(W[2] + 142, y + 108, 'Bring bb5c0ca ...', 21, 'start', 600, C.MUT) + X0(W[2] + 150, y + 162, 'A new greeting', 23, 'start', 700) + M0(W[2] + 24, y + 216, 'ad6349d', 21, 'start', 500, C.MUT) + X0(W[2] + 142, y + 216, 'Redis belongs to ...', 21, 'start', 600, C.MUT), o({ on: 4, wait: '@git' })) + part(plate(W[2] + 80, y + 154, 22, 'bb5c0ca'), o({ on: 4, now: [], wait: '@too' }));
    // what it is good for
    s += F.one(96, 528, 348, 'After 10:00, orders fail', { on: 5, now: ['5@fail'], wait: '@fail' }, 'bad', { h: 58, z: 24 }) + F.ar('M448,557 H486', [500, 557], { on: 5, wait: '@see' }) + F.one(506, 528, 678, 'Which version took them? Each line says it', { on: 5, now: ['5@version'], wait: '@which' }, 'neu', { h: 58, z: 24 });
    [['Which line', '@line'], ['Who', '@who'], ['Why', '@why']].forEach(function (q, i) { s += F.one(W[i], 600, w, q[0], { on: 6, now: ['6' + q[1]], wait: q[1] }, 'look', { h: 46, z: 24 }); });
    return { s: s, dy: 0, go: F.go(6, {}, [function (n, mv) { [['a', '@old'], ['b', '@new']].forEach(function (q) { G.grow('g20', q[0], mv && n === 3, n === 3 ? L(3, q[1], 0) : 0, 1100, 0, 10); }); }]) };
  };
})();
