/* Steps 17 to 22: the step on GitHub, the pipe that hides the code, one run in one picture, when one line is enough, dos and don'ts, the Monday again.
   The lines under the step are from redo/brief/runs/d15/step.log; the page of GitHub is a drawing. Two real runs of 30 December 2026 agree with it (redo/brief/runs/d15/github-*.log). With no terminal, the message stands before the report. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)', T20 = 'font-size:20px;font-weight:600';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var MSG = 'logsum: 4.6% is above the limit of 1.0%', LOST = 'logsum: no such file: logs/access.log';

  // step 17: the step in the file, and the step on the page of the run
  S[17] = function () {
    var s = '', X = 96, W = 700, y = function (i) { return 186 + i * 33; }, RX = 824, RW = 360, ry = 376, LX = 440, ly = function (i) { return 448 + i * 30; };
    var run = function (dir) { return '        ' + D.k('run') + ': uv run logsum.py ' + D.s(dir + '/access.log'); };
    s += t.ide(X, 112, W, 236, 'report.yaml', { on: 0, now: ['1@pipeline', '2@file'] });
    [[10, '    ' + D.k('steps') + ':'], [11, '      - ' + D.k('uses') + ': actions/checkout@v7', ['2@dash']], [12, '      - ' + D.k('uses') + ': astral-sh/setup-uv@... ' + D.c('# v10.4.0'), ['2@dash']], [13, '      - ' + D.k('name') + ': Error report', ['1@step', '2@dash']]].forEach(function (q, i) { s += t.src(X + 12, y(i), W - 24, q[0], q[1], { on: 0, now: q[2] || [] }); });
    s += t.src(X + 12, y(4), W - 24, 14, run('shop'), { on: 0, off: '5@puts', now: ['3@run'] }) + t.src(X + 12, y(4), W - 24, 14, run('logs'), { on: 5, off: '7@writes', now: ['5@old'], wait: '@puts' }, 'bad') + t.src(X + 12, y(4), W - 24, 14, run('shop'), { on: 7, now: ['7@correct'], wait: '@writes' });
    // what GitHub does with the command
    s += t.who('Helen', RX + 52, 204, .9, { on: 0, off: 4, now: ['1@script'] }, {}, 0) + t.txt(RX + 116, 156, 'The script', { on: 0, off: 4, now: [] }, B) + t.txt(RX + 116, 190, 'is one step here', { on: 1, off: 4, wait: '@one' }, { c: 'k' });
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="106" width="' + (RW + 12) + '" height="146" rx="18"/><rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="134" rx="13"/>', KP({ on: 4, now: ['4@github'], wait: 0 }));
    [['Starts the command', '@starts'], ['Waits for its end', '@waits'], ['Reads the exit code', '@reads']].forEach(function (q, i) { s += k.num(RX + 34, 140 + i * 40, i + 1, { on: 4, wait: q[1] }) + t.txt(RX + 62, 148 + i * 40, q[0], { on: 4, wait: q[1] }, { s: 'font-weight:600' }); });
    s += k.codes(RX, 262, RW, [[0, 'Good', []], [1, 'Shop', ['7@one', '8@shop']], [2, 'Script', ['6@two']]], { on: 4, wait: '@exit' });
    // the page of the run
    s += k.run(X, ry, 1088, 262, 'fjord-shop / log-report', 'Shop report', { on: 1, now: ['1@github'], wait: '@github' });
    s += k.runStep(X + 12, 454, 322, 'Run actions/checkout@v7', 'ok', { on: 1, now: [], wait: '@github' }) + k.runStep(X + 12, 502, 322, 'Run astral-sh/setup-uv', 'ok', { on: 1, now: [], wait: '@github' });
    [['wait', { on: 1, off: '5@wants', now: ['1@one', '3@step'], wait: '@github' }], ['busy', { on: 5, off: '6@red', now: ['5@see'], wait: '@wants' }], ['bad', { on: 6, off: '7@writes', now: ['6@red'], wait: '@red' }], ['busy', { on: 7, off: '7@red', now: [], wait: '@writes' }], ['bad', { on: 7, now: ['7@red'], wait: '@red' }]].forEach(function (q) { s += k.runStep(X + 12, 550, 322, 'Error report', q[0], q[1]); });
    s += k.runLog(LX, 430, 732, 198, { on: 3, wait: 0 }) + k.runLine(LX + 10, ly(0), 712, 'Run uv run logsum.py shop/access.log', { on: 3, off: '5@puts', now: ['3@command'], wait: 0 });
    s += k.runLine(LX + 10, ly(0), 712, 'Run uv run logsum.py logs/access.log', { on: 5, off: '7@writes', now: [], wait: '@wants' }) + k.runLine(LX + 10, ly(1), 712, LOST, { on: 6, off: '7@writes', now: ['6@no'], wait: '@red' }, 1) + k.runLine(LX + 10, ly(2), 712, 'Error: Process completed with exit code 2.', { on: 6, off: '7@writes', now: ['6@exit'], wait: '@exit' }, 1);
    [[MSG, 1], ['238 requests, 11 server errors (4.6%)'], ['  6  500 /api/checkout'], ['  3  502 /api/payments/charge'], ['  2  504 /api/checkout'], ['Error: Process completed with exit code 1.', 1]].forEach(function (q, i) { s += k.runLine(LX + 10, ly(i), 712, q[0], { on: 7, now: i === 5 ? ['7@exit'] : i === 1 ? ['8@truth'] : [], wait: i === 5 ? '@exit' : L(7, '@still', 0) + i * 60 }, q[1]); });
    s += t.tag('It tells the truth', X + 174, 604, { on: 8, now: ['8@truth'], wait: '@truth' });
    s += k.duo(RX, 254, RW, 'Each dash is one step', 'Then names and values', { on: 2, off: 3, now: ['2@dash'], wait: '@dash' }, '#8DA3C4', {}, { on: 2, off: 3, wait: '@names' });
    return { s: s, dy: 0 };
  };

  // step 18: a pipe gives only its last code
  S[18] = function () {
    k.dir = 'log-report';
    var s = '', y = function (i) { return 412 + i * 34; }, RX = 800, RW = 384, tile = function (x, name, icon, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="106" width="172" height="112" rx="18"/><rect class="sheet" x="' + x + '" y="112" width="160" height="100" rx="13"/>' + (icon ? k.known(icon, x + 80, 146, 44) : '<text class="mono" x="' + (x + 80) + '" y="158" text-anchor="middle" style="font-size:32px;font-weight:700">jq</text>') + text(x + 80, 199, name, { a: 'middle', s: T20 }), KP(o)); };
    s += k.pipe('M250,162 H480', k.OUT, { on: 0, now: [] }) + tile(96, 'logsum.py', 'source', { on: 0, now: ['1@script', '2@first'] }) + tile(474, 'reads JSON', 0, { on: 0, now: ['1@jq', '2@second', '3@last'] });
    s += part('<g class="own"><rect x="337" y="136" width="52" height="52" rx="13" fill="#1F3A78"/><path d="M363,148 V176" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>' + text(363, 222, 'A pipe', { a: 'middle', s: 'font-weight:650' }), KP({ on: 1, now: ['1@pipe'], wait: '@sign' }));
    // the codes of the two programs, and the one that goes on
    s += part(text(96, 268, 'Exit codes', { c: 'k' }), KP({ on: 3, wait: '@exit' })) + part('<rect class="own" x="150" y="230" width="52" height="52" rx="14" fill="#F3F6FB" stroke="#A9B9D6" stroke-width="1.8" stroke-dasharray="6 6"/><rect class="own" x="528" y="230" width="52" height="52" rx="14" fill="#F3F6FB" stroke="#A9B9D6" stroke-width="1.8" stroke-dasharray="6 6"/>', KP({ on: 3, now: [], wait: '@exit' }));
    s = s.replace('x="96" y="268"', 'x="363" y="263" text-anchor="middle"');
    s += k.exit(176, 256, 2, { on: 4, now: ['4@two'], wait: '@two' }, { z: 52 }) + k.exit(554, 256, 0, { on: 5, now: ['5@no'], wait: '@no' }, { z: 52 });
    s += t.ar('M592,256 H782', [794, 256], { on: 3, now: ['3@last'], wait: '@last' }, NAVY) + part('<g class="own"><path d="M176,290 v14 q0,10 10,10 H738 q10,0 10,-10 V270" fill="none" stroke="#B4553F" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 8"/></g>', KP({ on: 6, now: [], wait: '@one' }));
    // the step on GitHub
    s += k.run(RX, 112, RW, 188, 'fjord-shop / log-report', '', { on: 0, now: [] });
    [['wait', { on: 0, off: '5@pipeline', now: [] }], ['ok', { on: 5, off: '6@code', now: ['5@green'], wait: '@pipeline' }], ['bad', { on: 6, now: ['6@two'], wait: '@code' }]].forEach(function (q) { s += k.runStep(RX + 12, 196, RW - 24, 'Error report', q[0], q[1]); });
    s += k.exit(RX + 44, 256, 0, { on: 5, off: '6@code', now: [], wait: '@zero' }, { z: 48 }) + k.exit(RX + 44, 256, 2, { on: 6, now: [], wait: '@code' }, { z: 48 }) + t.txt(RX + 82, 264, 'Hides the lost file', { on: 5, off: '6@code', wait: '@green' }, { s: 'font-weight:650;fill:#8E4636' }) + t.txt(RX + 82, 264, 'The fault is visible', { on: 6, wait: '@two' }, { s: 'font-weight:650;fill:#2B6B49' });
    // the terminal: the test, then the same with pipefail. The first line of the second part moves out at the top
    s += t.term(96, 340, 640, 226, 'Terminal', { on: 0, now: [] }); var c = function (i, q, o, bad) { s += t.cmd(108, y(i), 616, q, o, bad); }, Z = '6@code';
    c(0, '$ uv run logsum.py shop/access.log \\', { on: 0, off: 4, now: [] }); c(1, '    --json | jq .server_errors', { on: 0, off: 4, now: ['1@pipe', '2@pipe'] });
    c(0, '$ uv run logsum.py logs/access.log \\', { on: 4, off: 6, now: ['4@path'], wait: 0 }); c(1, '    --json | jq .server_errors', { on: 4, off: 6, now: [], wait: 0 }); c(2, LOST, { on: 4, off: 6, now: ['4@script'], wait: '@script' }); c(3, '$ echo $?', { on: 5, off: 6, now: [], wait: '@full' }); c(4, '0', { on: 5, off: 6, now: ['5@zero'], wait: '@zero' });
    c(0, '$ set -o pipefail', { on: 6, off: Z, now: ['6@pipefail'], wait: '@repairs' }); c(1, '$ uv run logsum.py logs/access.log \\', { on: 6, off: Z, now: [], wait: '@now' }); c(2, '    --json | jq .server_errors', { on: 6, off: Z, now: [], wait: '@now' }); c(3, LOST, { on: 6, off: Z, now: [], wait: '@failure' });
    c(0, '$ uv run logsum.py logs/access.log \\', { on: 6, now: [], wait: '@code' }); c(1, '    --json | jq .server_errors', { on: 6, now: [], wait: '@code' }); c(2, LOST, { on: 6, now: [], wait: '@code' }); c(3, '$ echo $?', { on: 6, now: [], wait: '@code' }); c(4, '2', { on: 6, now: ['6@two'], wait: '@two' });
    s += k.duo(RX, 340, RW, 'Only the last code counts', 'The code of jq', { on: 3, off: 6, now: ['3@only'], wait: '@only' }, C.BLUE[1], {}, { on: 3, off: 6, wait: '@last' }) + k.duo(RX, 340, RW, 'pipefail', 'One failure is enough', { on: 6, now: ['6@pipefail'], wait: '@pipefail' }, C.OK[1], {}, { on: 6, wait: '@enough' });
    s += t.ide(RX, 456, RW, 160, 'report.yaml', { on: 7, now: ['7@step'], wait: 0 }) + t.src(RX + 12, 530, RW - 24, 0, '- ' + D.k('name') + ': Error report', { on: 7, now: [], wait: 0 }) + t.src(RX + 12, 563, RW - 24, 0, '  ' + D.k('shell') + ': bash', { on: 7, now: ['7@shell'], wait: '@shell' }) + t.src(RX + 12, 596, RW - 24, 0, '  ' + D.k('run') + ': ...', { on: 7, now: [], wait: 0 });
    return { s: s, dy: 4 };
  };

  // step 19: one run in one picture
  S[19] = function () {
    var s = '', MX = 436, MW = 190, Y = [176, 344, 516], c3 = '#4F8A6A';
    s += part('<rect class="hl" x="' + (MX - 7) + '" y="123" width="' + (MW + 14) + '" height="450" rx="22"/><rect class="sheet" x="' + MX + '" y="130" width="' + MW + '" height="436" rx="16"/>' + k.known('source', MX + MW / 2, 250, 92) + '<text class="mono" x="' + (MX + MW / 2) + '" y="336" text-anchor="middle" style="font-size:22px">logsum.py</text>', KP({ on: 0, now: ['1@script'] }));
    s += part('<rect class="hl" x="' + (MX + 9) + '" y="432" width="' + (MW - 18) + '" height="110" rx="16"/><rect class="own" x="' + (MX + 15) + '" y="438" width="' + (MW - 30) + '" height="98" rx="12" fill="#EDF1F8" stroke="#B4C3DD" stroke-width="1.4"/>' + k.known('log', MX + MW / 2, 472, 42) + text(MX + MW / 2, 520, 'Reads the log', { a: 'middle', s: T20 }), KP({ on: 1, now: [], wait: '@run' }));
    // in
    s += k.duo(96, 160, 250, 'The file', 'shop/access.log', { on: 2, now: ['2@file'], wait: '@arguments' }, '#2F6FD8') + k.duo(96, 300, 250, 'The limit', '1 percent', { on: 2, now: ['2@limit'], wait: '@limit' }, '#7A5FB4');
    s += t.ar('M356,207 H' + (MX - 20), [MX - 8, 207], { on: 2, now: [], wait: '@file' }, NAVY) + t.ar('M356,347 H' + (MX - 20), [MX - 8, 347], { on: 2, now: [], wait: '@limit' }, NAVY) + t.txt(221, 142, 'Arguments', { on: 2, wait: '@arguments' }, { a: 'middle', c: 'k' });
    // out: three ways
    [[k.OUT, 'Standard output', '@report'], [k.ERR, 'Standard error', '@message'], [c3, 'Exit code', '@exit']].forEach(function (q, i) { s += k.pipe('M' + (MX + MW) + ',' + Y[i] + ' H886', q[0], { on: i + 3, now: [], wait: q[2] }) + t.txt(756, Y[i] - 26, q[1], { on: i + 3, wait: q[2] }, { a: 'middle', s: 'font-weight:650' }); });
    s += k.duoI('person', 886, 114, 298, 'A person', 'Reads the report', { on: 3, now: ['3@person'], wait: '@person' }) + part('<rect class="hl" x="880" y="212" width="310" height="66" rx="15"/><rect class="sheet" x="886" y="218" width="298" height="54" rx="11"/><text class="mono" x="926" y="253" text-anchor="middle" style="font-size:24px;font-weight:700">jq</text>' + text(966, 253, 'The next program', { s: T20 }), KP({ on: 3, now: ['3@program'], wait: '@next' }));
    s += t.who('Helen', 940, 372, .9, { on: 4, now: ['4@person'], wait: '@person' }, {}, 0) + t.txt(1006, 338, 'Helen', { on: 4, wait: '@person' }, B) + t.txt(1006, 370, 'Repairs the fault', { on: 4, wait: '@repairs' }, { c: 'k', s: 'font-size:22px' });
    s += k.duoI('pipeline', 886, 436, 298, 'The pipeline', 'Reads only this', { on: 5, now: ['5@pipeline'], wait: '@pipeline' }, {}, { on: 5, wait: '@nothing' }) + k.codes(886, 542, 298, [[0, 'Good', []], [1, 'Shop', []], [2, 'Script', []]], { on: 5, wait: '@pipeline' }, 0);
    s += k.dot('m19a', k.OUT, 'document') + k.dot('m19b', k.ERR, 'message') + k.dot('m19c', c3);
    return { s: s, dy: 0, go: each(5, function (n, mv) { ['a', 'b', 'c'].forEach(function (q, i) { k.along('m19' + q, 'M' + (MX + MW) + ',' + Y[i] + ' H876', mv && n === i + 3, L(Math.max(n, 1), n === i + 3 ? ['@goes', '@goes', '@goes'][i] : 0, 0) + 200, 900); }); }) };
  };

  // step 20: one line, or a script
  S[20] = function () {
    k.dir = 'log-report';
    var s = '', X = 146, W = 330, RX = 500, RW = 684;
    s += k.num(112, 163, 1, { on: 1, wait: '@two' }) + k.duo(X, 116, W, 'One time, for yourself', 'You read the answer', { on: 1, now: ['2@one'], wait: '@two' }, C.BLUE[1]) + k.num(112, 431, 2, { on: 1, wait: '@two+300' }) + k.duo(X, 384, W, 'Each day, for others', 'They trust the answer', { on: 1, now: ['5@each', '5@trust'], wait: '@two+300' }, C.BLUE[1]);
    s += part('<rect class="hl" x="90" y="106" width="0" height="0"/>' + text(X, 268, 'Do you need a script', { c: 'k', s: 'font-size:22px' }) + text(X, 298, 'for each question?', { c: 'k', s: 'font-size:22px' }), KP({ on: 0, off: 3, now: [] }));
    s += t.term(RX, 116, RW, 142, 'Terminal', { on: 3, now: ['3@line'], wait: 0 }) + t.cmd(RX + 12, 190, RW - 24, "$ awk '$9 &gt;= 500' shop/access.log | wc -l", { on: 3, now: ['3@awk'], wait: 0 }) + t.cmd(RX + 12, 226, RW - 24, '      11', { on: 3, now: ['3@eleven'], wait: '@eleven' });
    s += t.tag('One line is enough', RX + 124, 294, { on: 3, now: ['3@enough'], wait: '@enough' }) + part(label(RX + 460, 294, 'No file? You see the message'), { on: 4, now: ['4@see'], wait: '@see', cls: 'keep' });
    s += part('<path class="rule" d="M96,342 H1184"/>', KP({ on: 1, wait: '@two' }));
    s += t.ar('M' + (X + W + 6) + ',431 H' + (RX + 18), [RX + 30, 431], { on: 6, now: [], wait: 0 }, NAVY) + k.duoI('source', RX + 40, 384, RW - 40, 'A script', 'It says itself when something is wrong', { on: 6, now: ['6@script'], wait: '@write' }, { c: 'k' });
    [['A limit', '@limit', 'metric'], ['A clear message', '@message', 'message'], ['An exit code', '@exit', 0]].forEach(function (q, i) { var x = [RX + 40, RX + 208, RX + 462][i], w = [152, 238, 222][i]; s += part('<rect class="hl" x="' + (x - 6) + '" y="494" width="' + (w + 12) + '" height="68" rx="15"/><rect class="sheet" x="' + x + '" y="500" width="' + w + '" height="56" rx="11"/>' + (q[2] ? k.known(q[2], x + 30, 528, 36) : '<g class="own"><rect x="' + (x + 12) + '" y="510" width="36" height="36" rx="10" fill="' + k.twoTone('#B4553F') + '"/><text x="' + (x + 30) + '" y="535.500" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">2</text></g>') + text(x + 58, 535.5, q[0], { s: 'font-size:22px;font-weight:650' }), KP({ on: 6, now: ['6' + q[1]], wait: q[1] })); });
    return { s: s, dy: 6 };
  };

  S[21] = function () {
    var s = k.dos([
      ['Catch an error by its name', 'An unknown error still stops the script', 2, '@catch', '@unknown'],
      ['Send messages to standard error', 'The report stays clean', 3, '@send', '@report'],
      ['Say how much the script read', '0 errors in 0 requests is no result', 4, '@say', '@zero']], [
      ['Write except with pass', 'A hidden error looks like a success', 5, '@write', '@hidden'],
      ['Write a zero for a lost file', 'Nobody can see that it is not true', 6, '@write', '@nobody'],
      ['Use one number for each failure', 'Nobody knows where to look', 7, '@use', '@nobody']], { H: 120 });
    s += k.duo(652, 120, 532, 'For each script', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }, C.BLUE[1]);
    return { s: s + part('<rect class="hl" x="90" y="560" width="1100" height="72" rx="17"/><rect class="sheet" x="96" y="566" width="1088" height="60" rx="12"/>' + k.known('test', 134, 596, 38) + text(168, 604.5, 'Test the failure too, not only the success', B), KP({ on: 8, now: ['8@test'], wait: '@test' })), dy: 0 };
  };

  // step 22: the same Monday with the new script, and the turn of the viewer
  S[22] = function () {
    var s = '', d = k.pen, BX = 984, BY = 284, z = .5, RX = 660;
    s += k.run(96, 112, 536, 216, 'fjord-shop / log-report', 'Shop report', { on: 0, now: ['2@step'] }) + k.runStep(108, 186, 512, 'The day before', 'ok', { on: 0, now: [] });
    s += k.runStep(108, 232, 512, 'Next morning', 'busy', { on: 2, off: '2@red', now: [], wait: '@next' }) + k.runStep(108, 232, 512, 'Next morning', 'bad', { on: 2, now: ['2@red'], wait: '@red' }) + k.exit(588, 232, 2, { on: 2, now: [], wait: '@red' }, { z: 38 });
    s += k.runLog(108, 268, 512, 46, { on: 3, wait: 0 }) + k.runLine(116, 291, 496, LOST, { on: 3, now: ['3@message', '3@names'], wait: 0 }, 1);
    s += part(text(RX + 116, 156, 'Now with the new script', B) + text(RX + 116, 190, 'The same shop, the same log', { c: 'k' }), KP({ on: 1, off: 3, now: [], wait: '@now' })) + k.file(RX, 252, 'logs/access.log', { on: 2, off: 4, now: ['2@log'], wait: '@log' }, { icon: 'log' }).s + t.txt(RX + 270, 285, 'moved again', { on: 2, off: 4, wait: '@moves' }, { c: 'badt' });
    s += t.who('Helen', RX + 48, 200, .92, { on: 0, now: ['1@helen', '3@helen'] }, {}, 0) + t.txt(RX + 116, 156, 'Helen repairs the path', { on: 3, wait: '@repairs' }, B) + t.txt(RX + 116, 190, 'On the same day', { on: 3, wait: '@same' }, { c: 'k' });
    s += k.duo(RX, 234, 300, '11 server errors', '8 at the checkout', { on: 4, now: ['4@eleven', '4@checkout'], wait: '@eleven' }, '#C07F6E');
    s += k.duoI('person', 96, 366, 256, 'A message', 'For people', { on: 5, now: ['5@message'], wait: '@message' }) + k.duoI('pipeline', 370, 366, 284, 'An exit code', 'For the pipeline', { on: 5, now: ['5@exit'], wait: '@exit' });
    // the bridge of the opening, small: it is open, and its light says so
    s += part('<g class="own" transform="translate(' + BX + ' ' + BY + ') scale(' + z + ')"><g transform="translate(0 -40)">' + k.bridge(d, 0, 0, 'land') + k.bridge(d, 0, 0, 'gap') + k.light(d, 21, -30, 196, 'red') + '<rect x="104" y="6" width="196" height="88" rx="10" fill="#F6D5CB" stroke="#24345A" stroke-width="2.600"/><text x="202" y="65" text-anchor="middle" style="font-size:46px;font-weight:700;fill:#A03E28">exit 2</text></g></g>' + k.tick(BX + 150, BY - 18), KP({ on: 5, now: [], wait: '@loudly' }));
    s += part('<rect x="96" y="494" width="1088" height="132" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 536, 'Your turn', B), KP({ on: 6, wait: 0 })) + k.num(286, 528, 1, { on: 6, wait: '@take' }) + t.txt(314, 536, 'Start one of your scripts with a wrong path', { on: 6, now: [], wait: '@start' }) + k.num(286, 588, 2, { on: 7, wait: '@ask' }) + t.txt(314, 596, 'Then type', { on: 7, wait: '@ask' }) + part('<g class="own"><rect x="428" y="570" width="124" height="36" rx="8" fill="#15171A"/><text class="mono" x="440" y="595" style="font-size:20px;fill:#E9EBEE">echo $?</text></g>', KP({ on: 7, now: [], wait: '@echo' })) + t.txt(572, 596, '0 after a wrong path is not the truth', { on: 7, now: ['7@truth'], wait: '@zero' }, { s: 'font-weight:650;fill:#8E4636' });
    return { s: s, dy: 0 };
  };
})();
