/* Steps 15 to 20: the output in a file, the second output for errors, its message in a file, JSON, jq, and who is behind an address. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D5, o = D.o, cap = D.cap, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, X = 96, W = 1088, A66 = '203.0.113.66', S20 = '198.51.100.20', ORG = '#C77A3A', T3 = [0, 1, 2];
  var prompt = function (x, y, q) { return part('<text class="mono term" x="' + (x + 12) + '" y="' + (y + 7) + '" xml:space="preserve"><tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">error-count</tspan></text>', KP(q)); };
  var glyph = function (x, y, s, c, q, z, w) { z = z || 58; w = w || 76; return part('<g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - z / 2) + '" width="' + w + '" height="' + z + '" rx="16" fill="' + k.twoTone(c) + '"/></g>' + D.mono(x, y + 14, s, 40, '#fff', 'middle', 700), KP(q)); };
  var ten = function (r) { return D.pad(r[0]) + ' ' + r[1]; };

  // step 15: > sends the output into a file
  S[15] = function () {
    k.dir = 'error-count'; var s = '', tx = X + 14, tw = 692, y = 170, i, T = {}, F4 = { off: '5@careful' }, H = 300;
    s += D.pipe('M250,' + y + ' H400', o(0, 0, F4), 0, 46) + D.pipe('M400,' + y + ' H428 V136 H470', o(1, '@screen', { off: '2@greater' }), 0, 40) + D.pipe('M400,' + y + ' H428 V' + 212 + ' H470', o(2, '@sends', F4), '#6E8FCB', 40);
    s += D.mach(180, y, 140, 140, 'head', 'head', o(0, 0, F4), { z: 28 }) + glyph(338, y, '&gt;', D.ATT, { on: 2, off: '5@careful', now: ['2@greater', '3@sign'], wait: '@greater' });
    s += k.duoI('shell', 480, 96, 336, 'The screen', 'Only Alice sees it', { on: 1, off: '5@careful', now: ['1@screen'], wait: '@screen' }, { c: 'k' }, { on: 1, off: '4@nothing', wait: '@only' }) + t.txt(480 + 94, 169, 'Nothing comes here', { on: 4, off: '5@careful', wait: '@nothing' }, { c: 'k' }) + k.duoI('document', 480, 204, 336, 'A file', 'It keeps the output', { on: 2, off: '3@name', now: ['2@file'], wait: '@file' }, { c: 'k' }, { on: 2, off: '3@name', wait: '@file' }) + k.duoI('document', 480, 204, 336, 'top10.txt', 'It keeps the output', o(3, '@name', F4), { c: 'k' }, o(3, '@name', F4));
    s += t.term(X, 326, 720, 310, 'Terminal', o(0)) + t.cmd(tx, 396, tw, "$ awk '$9 &gt;= 400 {print $1}' access.log \\", o(0)) + t.cmd(tx, 430, tw, '    | sort | uniq -c | sort -rn | head', o(0, 0, { off: 3 })) + [0, 1, 2].map(function (i) { return t.cmd(tx, 464 + i * 34, tw, ' ' + ten(D.TEN[i]), o(0, 0, { off: 3, now: ['1@lines'] })); }).join('') + t.cmd(tx, 430, tw, '    | sort | uniq -c | sort -rn | head \\', o(3, 0)) + t.cmd(tx, 464, tw, '    &gt; top10.txt', o(3, '@sign', { now: ['3@sign'] })) + t.cmd(tx, 498, tw, '$ cat top10.txt', o(4, '@cat', { now: ['4@cat'] }));
    D.TEN.slice(0, 3).forEach(function (q, i) { s += t.cmd(tx, 532 + i * 32, tw, ' ' + ten(q), o(4, L(4, '@shows', 0) + i * 120)); });
    // the ten lines: for the team; then in the file
    s += D.sheet(846, 96, 338, 540, 'The ten lines', o(1, '@ten', { off: '3@name' })) + D.sheet(846, 96, 338, 540, 'top10.txt', { on: 3, off: '5@careful', now: ['4@file'], wait: '@name' }, 'document');
    D.TEN.forEach(function (q, i) { s += D.at(862, 176 + i * 47.5, D.row(ten(q), { w: 306, h: 40, z: 22, c: i ? undefined : 'ok' }), o(1, L(1, '@ten', 0) + i * 50, { off: 5 })); });
    // the trap: the old lines go first
    s += D.sheet(846, 96, 338, 540, 'top10.txt', o(5, '@careful'), 'document');
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (i) { s += D.mv('o15' + i, D.row('an old line', { w: 306, h: 40, z: 22, c: 'pale' }), { on: 5, wait: '@careful' }); T['o15' + i] = [[862, 176 + i * 47.5, 1], [5, '@empties', { x: 900, o: 0 }, 260, i * 45]]; });
    s += part('<rect class="own" x="862" y="156" width="306" height="464" rx="12" fill="#FBF1ED" stroke="' + D.BAD + '" stroke-width="2.500" stroke-dasharray="9 8"/>' + text(1015, 380, '0 lines', { a: 'middle', s: 'font-size:44px;font-weight:700;fill:#8E3A26' }) + text(1015, 420, 'The old ones are gone', { a: 'middle', s: 'font-weight:650;fill:#8E3A26' }), KP(o(5, L(5, '@empties', 0) + 700)));
    [['1', 'The name exists', 'top10.txt has old lines', '@name'], ['2', '&gt; empties the file', 'And it asks nothing', '@empties'], ['3', 'Then the new lines', 'Nobody gets the old ones back', '@asks']].forEach(function (q, i) { var yy = 96 + i * 74; s += D.card(X, yy, 720, 64, text(X + 66, yy + 41, q[1], B) + text(X + 700, yy + 41, q[2], { a: 'end', c: 'k' }), o(5, q[3])) + k.num(X + 34, yy + 32, q[0], o(5, q[3])); });
    return { s: s, dy: 2, go: D.go(5, T) };
  };

  // step 16: the message goes past the pipe
  var files = function (y, q1, q2, bad) { return k.file(X, y, 'access.log', q1, { icon: 'log', w: 226 }).s + k.file(X, y + 76, 'access.log.1', q2, { icon: 'log', w: 226 }).s + (bad ? part('<g class="own"><circle cx="' + (X + 226) + '" cy="' + (y + 76) + '" r="19" fill="#fff"/><circle cx="' + (X + 226) + '" cy="' + (y + 76) + '" r="16" fill="#B24A31"/><rect x="' + (X + 218) + '" y="' + (y + 74) + '" width="16" height="11" rx="2" fill="#fff"/><path d="M' + (X + 221) + ',' + (y + 74) + ' v-4 a5,5 0 0 1 10,0 v4" fill="none" stroke="#fff" stroke-width="2.600"/></g>', KP(bad)) : ''); };
  S[16] = function () {
    k.dir = 'error-count'; var s = '', tx = X + 14, tw = W - 28, y = 442, T = {};
    s += t.term(X, 104, W, 172, 'Terminal', o(2, 0)) + t.txt(640, 214, 'Did the attacker also come on the day before?', o(1, '@attacker', { off: 2, now: [] }), { a: 'middle', s: 'font-size:38px;font-weight:700' }) + k.duoI('d5bad', 400, 351, 420, '412 errors', 'The attacker, 30 October', o(1, '@attacker', { off: 2, now: [] }), { c: 'k' }) + k.duoI('d5bad', 400, 469, 420, '? errors', 'The attacker, the day before', o(1, '@before', { off: 2 }), { c: 'k' }) + t.cmd(tx, 174, tw, '$ cat access.log access.log.1 | wc -l', o(2, 0, { now: ['2@cat'] })) + t.cmd(tx, 210, tw, 'cat: access.log.1: Permission denied', o(3, '@message', { now: ['3@permission', '4@message'] }), 1) + t.cmd(tx, 246, tw, '   12400', o(3, '@denied', { now: [] }));
    s += D.pipe('M330,' + y + ' H420', o(2, '@gives'), 0, 46) + D.pipe('M560,' + y + ' H850', o(2, '@cat'), 0, 50) + D.pipe('M490,372 V288', o(4, '@directly'), ORG, 40) + D.pipe('M920,372 V288', o(3, '@denied'), 0, 40);
    s += D.mv('w16', D.lines(-34, -13, [68, 60, 68], '#1F4FA8', 11, 6)) + D.mv('e16', '<g class="own"><rect x="-17" y="-14" width="34" height="28" rx="6" fill="#B24A31"/><path d="M0,-7 v8 M0,6 v.5" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>');
    s += files(y - 64, { on: 0, now: ['2@one'] }, { on: 1, now: ['1@own', '2@two'], wait: '@day' }, o(3, '@right')) + D.mach(490, y, 140, 150, 'cat', 'cat', { on: 2, now: ['2@cat'], wait: '@cat' }, { z: 30 }) + D.mach(920, y, 140, 150, 'wc', 'wc', { on: 2, now: ['6@tool'], wait: '@reads' }, { z: 30 });
    s += cap(X + 113, y - 78, '30 October', o(0), 0, 22) + cap(X + 113, y + 88, 'The day before', o(1, '@before'), 0, 22);
    s += t.tag('Output', 705, y - 46, { on: 5, now: [], wait: '@way' }) + part('<g class="own"><rect x="524" y="306" width="142" height="44" rx="22" fill="' + ORG + '"/></g><text class="own" x="595" y="335" text-anchor="middle" style="font-size:23px;font-weight:650;fill:#fff">Error output</text>', KP(o(5, '@error')));
    s += t.txt(948, 335, 'Output', { on: 3, wait: '@denied' }, { s: 'font-weight:650' });
    s += cap(705, y + 48, '12,400 lines', o(3, '@denied', { off: 6 })) + cap(705, y + 48, 'Only lines, no message', o(6, '@never'), '#2F7D55') + D.sign(705, y + 82, 0, o(6, '@never'));
    s += D.card(1018, 370, 166, 146, '<g class="own"><rect x="1072" y="404" width="22" height="66" rx="5" fill="#B9A78C"/><rect x="1034" y="400" width="134" height="12" rx="6" fill="#8794AE"/><g transform="translate(1056 401)">' + D.apple(1, 0) + '</g><g transform="translate(1083 458)">' + D.apple(1.25, 1) + '</g><g transform="translate(1140 401)">' + D.apple(1, 0) + '</g></g>' + text(1101, 500, 'Bad fruit', { a: 'middle', s: 'font-size:22px;font-weight:650' }), o(5, '@belt'));
    s += k.duo(X, 550, 532, 'The message', 'Its own way, directly to the screen', { on: 4, now: ['4@message'], wait: '@message' }, ORG, 0, { on: 4, wait: '@directly' }) + k.duo(X + 556, 550, 532, 'Two ways out of each tool', 'The output, and the error output', { on: 5, now: ['5@second'], wait: '@second' }, 0, 0, { on: 5, wait: '@error' });
    T.w16 = [[380, y, 0], [2, '@reads', { o: 1 }, 40], [2, '@reads', { x: 490 }, 420], [3, '@denied', { x: 860 }, 700, -200], [3, '@denied', { o: 0 }, 40]]; T.e16 = [[490, 420, 0], [4, '@directly', { o: 1 }, 40], [4, '@directly', { y: 302 }, 700], [6, '@message', { y: 302 }, 10]];
    return { s: s, dy: 0, go: D.go(6, T) };
  };

  // step 17: 2> sends the message into a file
  S[17] = function () {
    k.dir = 'error-count'; var s = '', tx = X + 14, tw = 612, y = 486, T = {}, i;
    s += t.term(X, 104, 640, 236, 'Terminal', o(0)) + t.cmd(tx, 174, tw, '$ cat access.log access.log.1 | wc -l', o(0, 0, { off: '3@writes' })) + t.cmd(tx, 208, tw, 'cat: access.log.1: Permission denied', o(0, 0, { off: '3@writes', now: ['1@message', '2@message'] }), 1) + t.cmd(tx, 242, tw, '   12400', o(0, 0, { off: '3@writes', now: ['1@count'] }));
    s += t.cmd(tx, 174, tw, '$ cat access.log access.log.1 \\', o(3, '@writes+150')) + t.cmd(tx, 208, tw, '    2&gt; problems.txt | wc -l', o(3, '@writes+150', { now: ['3@two#2'] })) + t.cmd(tx, 242, tw, '   12400', o(4, '@number', { now: ['4@number'] })) + t.cmd(tx, 276, tw, '$ cat problems.txt', o(5, '@reads', { now: ['5@reads'] })) + t.cmd(tx, 310, tw, 'cat: access.log.1: Permission denied', o(6, '@line', { now: ['6@line'] }), 1);
    // one of the two days
    s += D.card(760, 104, 424, 116, k.known('schedule', 808, 162, 50) + text(850, 148, '30 October', B) + text(850, 192, '29 October', B), { on: 1, now: ['1@one'], wait: '@count' }) + t.txt(1010, 148, 'counted', { on: 1, wait: '@one' }, { c: 'k' }) + t.txt(1010, 192, 'missing', { on: 1, wait: '@one' }, { s: 'font-weight:650;fill:#8E3A26' }) + D.sign(1144, 140, 0, o(1, '@one'), .85) + D.sign(1144, 184, 1, o(1, '@one'), .85);
    // a message gets lost between many lines
    s += D.card(760, 240, 424, 390, '<rect class="own" x="774" y="254" width="396" height="314" rx="10" fill="#15171A"/>' + D.lines(792, 272, [310, 240, 340, 280, 330, 260, 300, 345, 250, 320, 290, 335, 270], ['#5D6778', '#5D6778', '#5D6778', '#5D6778', '#5D6778', '#5D6778', '#5D6778', '#A8584A', '#5D6778', '#5D6778', '#5D6778', '#5D6778', '#5D6778'], 22, 8) + text(972, 606, 'One message between many lines', { a: 'middle', s: 'font-size:22px;font-weight:650' }), o(2, '@many', { off: '3@number' }));
    // cat with its two ways out
    s += D.pipe('M246,' + y + ' H410', o(0), 0, 46) + D.pipe('M176,560 V600 H410', o(3, '@error'), ORG, 40);
    s += D.mach(176, y, 140, 150, 'cat', 'cat', o(0), { z: 30 }) + D.mach(480, y, 140, 118, 'wc', 'wc', o(0), { z: 28 }) + glyph(300, 600, '2&gt;', ORG, { on: 3, now: ['3@sign'], wait: '@two' }, 58, 84) + t.txt(262, 446, 'Output', { on: 0 }, { s: 'font-size:22px;font-weight:650' });
    s += k.file(420, 574, 'problems.txt', { on: 4, now: ['4@file', '5@file'], wait: '@message' }, { icon: 'document', w: 236 }).s + D.mv('e17', '<g class="own"><rect x="-17" y="-14" width="34" height="28" rx="6" fill="#B24A31"/><path d="M0,-7 v8 M0,6 v.5" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>', { on: 4 });
    // the two states of the file
    s += t.txt(760, 276, 'problems.txt', { on: 5, wait: '@file' }, { s: 'font-size:27px;font-weight:700' });
    s += k.duoI('document', 760, 300, 424, 'Empty', 'All the logs were there', { on: 5, now: ['5@empty'], wait: '@empty' }, { c: 'k' }, { on: 5, wait: '@logs' }) + D.sign(1146, 332, 0, o(5, '@logs'), .95) + k.duoI('document', 760, 414, 424, 'One line in it', 'One log is missing', { on: 6, now: ['6@one'], wait: '@one' }, { c: 'k' }, { on: 6, wait: '@one' }) + D.sign(1146, 446, 1, o(6, '@line'), .95);
    s += k.duoI('key', 760, 528, 424, 'Alice asks for the right', 'To read the old log', { on: 6, now: ['6@right'], wait: '@asks' }, { c: 'k' }, { on: 6, wait: '@read' });
    T.e17 = [[176, 600, 0], [4, '@message', { o: 1 }, 40], [4, '@message', { x: 400 }, 700], [4, '@message', { o: 0 }, 80]];
    return { s: s, dy: 0, go: D.go(6, T) };
  };

  // step 18: JSON: each value has a name
  var PAIR = [['"time"', '"05:00:50"'], ['"event"', '"login"'], ['"address"', '"203.0.113.217"'], ['"customer"', '4295']];
  S[18] = function () {
    k.dir = 'error-count'; var s = '', y0 = 348, H = 68, i;
    [[A66, '412 errors', 'att', '@these'], [S20, '238 errors', 'sch', '@two']].forEach(function (q, i) { var x = X + i * 278; s += D.card(x, 100, 262, 104, '<g transform="translate(' + (x + 14) + ' 128)">' + D.row(q[0], { z: 21, h: 36, w: 186, c: q[2] }) + '</g>' + text(x + 16, 184, q[1], { c: 'k' }) + '<g class="own"><circle cx="' + (x + 228) + '" cy="152" r="23" fill="' + k.twoTone('#C98A2B') + '"/><text x="' + (x + 228) + '" y="164" text-anchor="middle" style="font-size:33px;font-weight:700;fill:#fff">?</text></g>', { on: 0, now: ['1@behind'] }); });
    s += k.duoI('log', 652, 105, 532, 'access.log', 'It does not say who it is', { on: 1, off: 2, now: ['1@log'], wait: '@access' }, { c: 'k' }, { on: 1, off: 2, wait: '@not' }) + k.duoI('document', 652, 105, 532, 'events.jsonl', 'Who signed in, and who ordered', { on: 2, now: ['2@events'], wait: '@file' }, { c: 'k' }, { on: 2, wait: '@who' });
    s += t.txt(640, 330, 'Who is behind these two addresses?', { on: 1, off: 3, wait: '@behind' }, { a: 'middle', s: 'font-size:38px;font-weight:700' }) + k.duoI('key', X, 396, 532, '"login"', 'A customer signed in', { on: 2, off: 3, now: ['2@signed'], wait: '@signed' }, { c: 'k' }) + k.duoI('package', X + 556, 396, 532, '"order"', 'A customer ordered a book', { on: 2, off: 3, now: ['2@ordered'], wait: '@ordered' }, { c: 'k' });
    s += t.txt(640, 440, 'JSON: a form of text for data', { on: 3, off: 4, wait: '@json' }, { a: 'middle', s: 'font-size:38px;font-weight:700' }) + t.txt(640, 494, 'One line of the file = one event', { on: 3, off: 4, wait: '@form' }, { a: 'middle', c: 'k', s: 'font-size:28px' });
    s += t.term(X, 224, W, 112, 'Terminal', o(3, 0)) + t.cmd(X + 8, 288, W - 16, '$ head -n 1 events.jsonl', o(3, '@looks')) + t.cmd(X + 8, 318, W - 16, '{"time": "05:00:50", "event": "login", "address": "203.0.113.217", "customer": 4295}', o(3, '@first', { now: ['3@json'] }));
    PAIR.forEach(function (q, i) { var y = y0 + i * H, w = ['@each', '@event', '@address', '@customer'][i]; s += D.card(X, y, 540, 62, D.mono(X + 20, y + 39, q[0], 24, '#1F4FA8', 0, 700) + D.mono(X + 186, y + 39, ':', 24) + D.mono(X + 216, y + 39, q[1], 24, i === 3 ? '#8A5A10' : '#2F6E4C'), { on: 4, now: i ? ['4' + w] : [], wait: L(4, '@json', 0) + i * 90 }); });
    s += cap(X + 82, y0 + 291, 'name', o(4, '@name'), '#1F4FA8', 24) + cap(X + 290, y0 + 291, 'value', o(4, '@value'), '#2F6E4C', 24);
    s += D.card(664, y0, 520, 134, D.machSvg(730, y0 + 67, 92, 104, 'awk', 'awk', { z: 22 }) + text(800, y0 + 54, 'A value has a place', B) + text(800, y0 + 92, 'For example $9, the ninth', { c: 'k' }), { on: 5, now: ['5@awk'], wait: '@awk' }) + D.card(664, y0 + 146, 520, 132, '<g class="own"><rect x="684" y="' + (y0 + 162) + '" width="92" height="100" rx="17" fill="' + k.twoTone('#A2703C') + '"/></g>' + D.mono(730, y0 + 224, '{ }', 32, '#fff', 'middle', 700) + text(800, y0 + 200, 'A value has a name', B) + D.mono(800, y0 + 238, '"customer"', 22, '#1F4FA8'), { on: 5, now: ['5@name'], wait: '@json' });
    s += part('<rect class="own" x="658" y="' + (y0 + 140) + '" width="532" height="144" rx="17" fill="none" stroke="' + D.GOOD + '" stroke-width="4"/>', KP(o(6, '@names')));
    return { s: s, dy: 0 };
  };

  // step 19: jq asks for a name
  S[19] = function () {
    k.dir = 'error-count'; var s = '', y0 = 118, H = 60, MX = 660, my = 234, T = {}, i, NEW = [2, 3, 1, 0], VX = 846;
    s += D.pipe('M520,' + my + ' H820', o(0), 0, 52);
    PAIR.forEach(function (q, i) { s += D.mv('p19' + i, '<rect class="sheet" x="0" y="0" width="410" height="50" rx="10"/>' + D.mono(16, 33, q[0], 22, '#1F4FA8', 0, 700) + D.mono(164, 33, ':', 22) + D.mono(190, 33, q[1], 22, i === 3 ? '#8A5A10' : '#2F6E4C') + (i === 3 ? '<g id="hot19"><rect class="own" x="-4" y="-4" width="418" height="58" rx="14" fill="none" stroke="' + D.ATT + '" stroke-width="4"/></g>' : ''), {}); T['p19' + i] = [[X, y0 + i * H, 1], [4, '@order', { y: y0 + NEW[i] * H }, 800]]; });
    s += D.mach(MX, my, 190, 196, 'jq', 'jq', { on: 0, now: ['1@jq', '2@jq'] }, { z: 34 }) + part('<g class="own"><rect x="' + (MX - 104) + '" y="' + (my - 152) + '" width="208" height="46" rx="12" fill="#1F2A44"/></g>' + D.mono(MX, my - 121, '.customer', 26, '#fff', 'middle', 700), KP(o(1, '@dot')));
    s += D.at(VX, my, D.row('4295', { z: 34, h: 60, w: 130, mid: 1, c: 'att' }), o(1, '@value')) + cap(VX + 65, my + 64, 'The value', o(1, '@value')) + D.sign(VX + 130, my - 32, 0, o(4, '@looks'));
    s += t.term(X, 392, W, 142, 'Terminal', o(2, 0)) + part(D.mono(500, 486, '.', 84, D.ATT, 'middle', 700) + cap(500, 540, 'a dot', o(0), 0, 26), KP(o(1, '@dot', { off: 2 }))) + part(D.mono(560, 486, 'customer', 72, '#1F4FA8', 0, 700) + cap(733, 540, 'a name', o(0), 0, 26), KP(o(1, '@name', { off: 2 }))) + t.cmd(X + 14, 462, W - 28, '$ head -n 1 events.jsonl | jq .customer', o(2, 0, { now: ['2@jq'] })) + t.cmd(X + 14, 500, W - 28, '4295', o(3, '@number', { now: ['3@number'] }));
    s += t.txt(X, 588, 'Another order of the names, and the same answer', { on: 4, off: 5, wait: '@matter' }, { s: 'font-size:28px;font-weight:650' });
    // one more filter for the pipe
    s += D.pipe('M' + (VX + 140) + ',' + my + ' H1030', o(5, '@lines'), 0, 52) + D.mach(1106, my, 130, 150, 'sort', 'sort', { on: 5, now: ['5@filter'], wait: '@filter' }, { z: 28 }) + t.txt(X, 588, 'jq writes lines, so it is one more filter for the pipe', { on: 5, wait: '@lines' }, { s: 'font-size:28px;font-weight:650' });
    return { s: s, dy: 6, go: D.go(5, T, function (j, mv) { if (j === 1 && mv) k.fade('hot19', mv, L(1, '@name', 0), 1); else k.see('hot19', j >= 1); }) };
  };

  // step 20: how many customers are behind an address
  S[20] = function () {
    k.dir = 'error-count'; var s = '', tx = X + 14, tw = 692, y = 494, T = {}, i, EV = [[S20, 3067], ['203.0.113.217', 4295], [S20, 3131], [S20, 3042], [S20, 3067]], A = { off: 5 }, OUT = [3067, 3131, 3042, 3067], out = 0, UN = [3042, 3067, 3131];
    s += t.term(X, 100, 720, 214, 'Terminal', o(0)) + prompt(tx, 170, o(0, 0, { off: 1 }));
    [[S20, 1, '   200', 4, '@two', { off: 5 }], [A66, 5, '     0', 5, '@zero', {}]].forEach(function (q, i) { s += t.cmd(tx, 170, tw, "$ jq 'select(.address == \"" + q[0] + '")', o(q[1], i ? 0 : 0, Object.assign({ now: i ? ['5@address'] : ['1@select'] }, q[5]))) + t.cmd(tx, 203, tw, "    | .customer' events.jsonl \\", o(i ? 5 : 2, 0, Object.assign({ now: i ? [] : ['2@customer'] }, q[5]))) + t.cmd(tx, 236, tw, '    | sort | uniq | wc -l', o(i ? 5 : 3, 0, Object.assign({ now: i ? [] : ['3@sort'] }, q[5]))) + t.cmd(tx, 272, tw, '  ' + q[2], o(q[3], q[4], Object.assign({ now: [q[3] + q[4]] }, q[5]))); });
    // the way of the events
    s += D.pipe('M350,' + y + ' H440', o(1, 0, A), 0, 46) + D.pipe('M560,' + y + ' H620', o(2, '@takes', A), 0, 46) + D.pipe('M714,' + y + ' H760', o(3, '@sort', A), 0, 46) + D.pipe('M870,' + y + ' H936', o(3, '@uniq', A), 0, 46);
    EV.forEach(function (q, i) { var ok = q[0] === S20, yy = 398 + i * 48; s += D.at(X, yy, D.row(q[0], { w: 184, h: 38, c: ok ? 'sch' : 'pale' }), o(1, L(1, '@events', 0) + i * 60, A)) + D.at(X + 190, yy, D.row(String(q[1]), { w: 76, h: 38, c: ok ? 'plain' : 'pale' }), o(1, L(1, '@events', 0) + i * 60, A)); if (!ok) s += D.sign(X + 288, yy, 2, o(1, '@keeps', A), .85); else { s += D.at(626, 422 + out * 48, D.row(String(q[1]), { w: 82, h: 38, z: 22, c: 'plain' }), o(2, L(2, '@number', 0) + out * 120, A)); out++; } });
    s += D.mach(500, y, 116, 140, 'jq', 'jq', { on: 1, off: 5, now: ['1@jq'], wait: 0 }, { z: 28 }) + D.mach(815, y - 72, 112, 116, 'sort', 'sort', { on: 3, off: 5, now: ['3@sort'], wait: '@sort' }, { z: 26 }) + D.mach(815, y + 62, 112, 116, 'uniq', 'uniq', { on: 3, off: 5, now: ['3@uniq'], wait: '@uniq' }, { z: 26 });
    UN.forEach(function (q, i) { s += D.at(942, 446 + i * 48, D.row(String(q), { w: 82, h: 38, z: 22, c: 'plain' }), o(3, L(3, '@again', 0) + i * 120, A)); }); s += D.pipe('M1030,' + y + ' H1060', o(3, '@wc', A), 0, 46) + D.mach(1124, y, 108, 130, 'wc', 'wc', { on: 3, off: 5, now: ['3@wc'], wait: '@wc' }, { z: 28 });
    s += cap(X + 134, 366, 'Events', o(1, '@events', A)) + cap(667, 384, 'Customers', o(2, '@customer', A)) + cap(983, 408, 'Each one time', o(3, '@again', A));
    // the two answers
    s += D.card(840, 100, 344, 214, k.known('d5school', 880, 138, 46) + text(916, 134, 'The school', B) + D.mono(916, 162, S20, 20, '#236E70'), o(4, '@behind', A)) + D.big(860, 226, '200', 54, D.SCH, o(4, '@two', A), 'start') + t.txt(966, 224, 'customers', { on: 4, off: 5, wait: '@customers' }, { s: 'font-size:26px;font-weight:650' }) + k.grid(860, 244, 34, 200, 9, D.SCH, o(4, '@customers', A)).replace(/rx="4"/g, 'rx="2"');
    s += k.duoI('find', 840, 160, 344, 'The same question', 'The other address', o(5, 0), { c: 'k' });
    s += D.card(X, 342, 532, 280, k.known('d5school', X + 48, 392, 58) + text(X + 92, 388, 'The school', { s: 'font-size:27px;font-weight:700' }) + D.mono(X + 92, 420, S20, 22, '#236E70') + text(X + 30, 500, '238 errors', { s: 'font-size:30px;font-weight:650' }) + text(X + 30, 560, '200 customers', { s: 'font-size:40px;font-weight:700;fill:#236E70' }), o(5, 0)) + part('<path class="own" d="M' + (X + 340) + ',466 h170 v140 h-170 z" fill="none"/>', KP(o(5))) + k.grid(X + 344, 430, 14, 200, 11.5, D.SCH, o(5, 0)).replace(/rx="4"/g, 'rx="2.500"');
    s += D.card(X + 556, 342, 532, 280, k.known('d5bad', X + 604, 392, 58) + text(X + 648, 388, 'The attacker', { s: 'font-size:27px;font-weight:700' }) + D.mono(X + 648, 420, A66, 22, '#1F4FA8'), { on: 5, now: ['5@attacker'], wait: '@address' }, 1) + t.txt(X + 586, 500, '412 errors', { on: 6, wait: '@four' }, { s: 'font-size:30px;font-weight:650' }) + t.txt(X + 586, 560, '0 customers', { on: 5, wait: '@zero' }, { s: 'font-size:40px;font-weight:700;fill:#8E3A26' }) + part('<rect class="own" x="' + (X + 900) + '" y="452" width="160" height="150" rx="12" fill="#FBF1ED" stroke="' + D.BAD + '" stroke-width="2.200" stroke-dasharray="8 7"/>' + text(X + 980, 534, 'Nobody', { a: 'middle', s: 'font-weight:650;fill:#8E3A26' }), KP(o(6, '@one')));
    return { s: s, dy: 2, go: D.go(6, T) };
  };
})();
