/* Steps 9 to 14: the saved evening, the trip of one wish (the model asks, the program opens), what it read, the list of the model, the list of the program, and sending the model back.
   The shelf is the same in all of them: a dark place = nobody opened this log, a lamp = the program opened it. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, H = k.n70, M = k.llm, o = M.o, big = M.big, mid = M.mid, E = 'cubic-bezier(.45,0,.2,1)';
  var Q1 = '$ python3 assistant.py first.txt \\', Q2 = '    "The shop saves no orders. Why?" --check';

  S[9] = function () {
    k.dir = 'night-assistant';
    var s = '', SX = 96, SY = 232, SW = 790, SH = 220, i;
    var G = H.shelf(SX, SY, SW, SH, 'h', o(2, '@saves', ['2@folder']), { ops: [o(3, '@shop', ['3@shop']), o(3, '@database', ['3@database']), o(3, '@report', ['3@report'])] });
    s += '<g id="t9">' + H.term(96, 96, 1088, [['$ ls evening', o(2, '@folder', [])], ['connections.txt  database.log  report.log  shop.log', o(2, '@laptop', [])]], o(2, 0, ['2@laptop']), { p: 32, h: 120 }) + '</g>';
    s += t.txt(640, 210, 'One evening, tested again and again', o(1, '@same', [], 2), { a: 'middle', s: 'font-size:34px;font-weight:700' }) + ['@same', '@again', '@again#2'].map(function (q, j) { var x = 96 + j * 376; return part(H.hl(x, 260, 336, 220, 18) + '<g class="own"><rect x="' + x + '" y="260" width="336" height="220" rx="18" fill="#2F3D5E"/><path d="M' + (x + 262) + ',298 a26,26 0 1 0 22,38 a21,21 0 0 1 -22,-38 z" fill="#E9EEF8"/><text x="' + (x + 28) + '" y="322" style="font-size:36px;font-weight:700;fill:#fff">20:00</text><text x="' + (x + 28) + '" y="438" style="font-size:25px;font-weight:600;fill:#DCE4F3">The evening of Sam</text></g>', KP(o(1, q, ['1' + q], 2))); }).join('');
    s += G.s + t.txt(SX + SW / 2, SY + SH / 2 + 10, 'The folder “evening”', o(2, '@folder', [], 3), { a: 'middle', s: 'font-size:30px;font-weight:700;fill:#5B4630' }) + [['the orders', '@shop'], ['what the database says', '@database'], ['the shelves', '@report']].map(function (q, j) { return t.txt(G.mid(j)[0], SY + SH + 34, q[0], o(3, q[1]), { a: 'middle', s: 'font-size:23px;font-weight:600' }); }).join('');
    s += part(H.hl(910, SY, 274, SH, 14) + '<rect class="own" x="910" y="' + SY + '" width="274" height="' + SH + '" rx="14" fill="#F4F6FA" stroke="#A9B4C6" stroke-width="2" stroke-dasharray="9 8"/><g class="own" opacity=".55">' + H.sheet(1005, SY + 46, 84, 96, 0) + '</g>' + H.mm(1047, SY + SH - 30, 'connections.txt', 20, 600, '#5A6884'), KP(o(4, '@fourth', ['4@file']))) + t.txt(1047, SY + SH + 34, 'for later', o(4, '@later'), { a: 'middle', s: 'font-size:23px;font-weight:600' });
    // three tests with the same four sheets
    for (i = 0; i < 3; i++) (function (j) { var x = 96 + j * 238; s += part(H.hl(x, 520, 222, 126, 13) + '<rect class="sheet" x="' + x + '" y="520" width="222" height="126" rx="13"/>' + big(x + 18, 552, 'Test ' + (j + 1), 23) + '<g class="own">' + [0, 1, 2, 3].map(function (q) { return '<g' + (q === 3 ? ' opacity=".55"' : '') + '>' + H.sheet(x + 18 + q * 48, 566, 40, 64, 0) + '</g>'; }).join('') + '</g>', KP(o(5, L(5, '@each', 0) + j * 280, ['5@start']))); })(i);
    s += M.box(824, 520, 360, 126, big(850, 562, 'The true cause', 23) + k.known('report-py', 874, 606, 44) + M.mono(908, 613, 'report.py', 22, 700) + k.tick(1150, 606), o(5, '@true', ['5@cause']), 'ok');
    return { s: s, dy: 0, go: M.levels('t9', [[0, [0, 0]]], 5) };
  };

  // the three things of one trip. The model at the left, the program in the middle, the shelf at the right
  var MX = 96, MW = 236, PX = 452, PW = 290, RX = 846, RW = 338, TY = 100, TH = 300;
  var ghostLine = function (x1, x2, y, op, back, c) { return t.ar(back ? 'M' + x2 + ',' + y + ' H' + (x1 + 16) : 'M' + x1 + ',' + y + ' H' + (x2 - 16), back ? [x1 + 4, y] : [x2 - 4, y], op, c || (back ? '#2A8280' : '#7A68B4'), { w: 4, a: back ? 180 : 0 }); };

  S[10] = function () {
    var s = '', G = H.shelf(RX, TY, RW, TH, 'v', o(1, '@open', ['1@file'])), W = 'read_log shop.log';
    s += k.ai.model(MX, TY, MW, TH, o(1, 0, ['1@model', '5@model', '7@model'])) + G.s;
    // a model cannot reach the shelf: a wall of glass
    s += part('<path class="own" d="M' + (MX + MW + 6) + ',250 H768" stroke="#7A68B4" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 12"/><rect class="own" x="776" y="' + TY + '" width="20" height="' + TH + '" rx="8" fill="#CFE0F4" fill-opacity=".8" stroke="#8DA3C4" stroke-width="2"/>', KP(o(1, '@cannot', [], '2@program'))) + part(k.xmark(748, 250), KP(o(1, '@cannot', [], '2@program'))) + t.txt(560, 226, 'cannot open a file', o(1, '@cannot', [], '2@program'), { a: 'middle', s: 'font-size:25px;font-weight:700;fill:' + M.BAD });
    s += t.txt(214, 436, 'writes likely text', o(1, '@likely', [], '7@asks'), { a: 'middle', s: 'font-size:23px;font-weight:600' });
    s += H.prog(PX, TY, PW, TH, o(2, '@program', ['2@program', '5@program', '7@program'])) + t.txt(PX + PW / 2, 436, 'a short file in Python', o(2, '@short', [], '7@does'), { a: 'middle', s: 'font-size:23px;font-weight:600' });
    s += part('<g class="own">' + H.sheet(PX + 70, 176, 150, 190, 1, '#8DB8B6') + '</g>', KP(o(2, '@program', [], '3@list')));
    s += t.txt(PX + 20, 178, 'Tools', o(3, '@list', ['3@tools']), { s: 'font-size:23px;font-weight:700' }) + H.tool(PX + 18, 192, PW - 36, 'list_logs', o(4, '@lists', ['4@lists'])) + H.tool(PX + 18, 252, PW - 36, 'read_log', o(4, '@reads', ['4@reads', '3@tool']));
    s += M.ghost(PX + 18, 192, PW - 36, 50, 'one action', o(3, '@action', [], '4@lists')) + M.ghost(PX + 18, 252, PW - 36, 50, 'one action', o(3, '@action+200', [], '4@reads'));
    // the wish, the open log, the text that goes back
    s += ghostLine(MX + MW + 4, PX, 340, o(5, '@wish')) + ghostLine(PX + PW + 4, RX, 180, o(5, '@opens'), 0, '#2A8280') + ghostLine(MX + MW + 4, PX, 376, o(5, '@sends'), 1);
    s += G.on(0, o(5, '@opens')) + H.slip('w10', PX + 14, 340, W, o(5, 0)) + H.slip('v10', PX + 14, 340, 'next wish', o(6, 0)) + part('<g id="b10"><g class="own">' + H.sheet(PX + 100, 312, 60, 74, 1) + '</g></g>', KP(o(5, 0)));
    s += part(H.lamp(RX + 34, 430, 1, 1.05) + text(RX + 66, 440, 'on: the program opened it', { s: 'font-size:22px;font-weight:600' }), KP(o(5, '@file')));
    // the answer
    s += t.ar('M214,456 V506', [214, 518], o(6, '@answer'), '#7A68B4', { w: 4, a: 90 }) + M.box(96, 526, 646, 100, k.known('llm', 142, 576, 48) + big(180, 584, 'The cause is ...', 28), o(6, '@answer', ['6@answer'])) + t.ar('M750,576 H806', [820, 576], o(6, '@answer+300'), k.NAVY, { w: 4 }) + H.sam(890, 576, 1.1, o(6, '@answer+300')) + t.txt(956, 586, 'Sam reads it', o(6, '@answer+300'), { s: 'font-size:24px;font-weight:650' });
    s += part('<rect class="own" x="104" y="412" width="220" height="50" rx="25" fill="#6A58A8"/>' + mid(214, 446, 'only asks', 28, 700, '#fff'), KP(o(7, '@asks', ['7@asks']))) + part('<rect class="own" x="' + (PX + 14) + '" y="412" width="' + (PW - 28) + '" height="50" rx="25" fill="#1F6665"/>' + mid(PX + PW / 2, 446, 'does the work', 28, 700, '#fff'), KP(o(7, '@does', ['7@work'])));
    var go = M.each(7, function (n, mv) {
      var A = [-(PX + 14 - 104), 0];
      if (n === 5 && mv) { var a = L(5, '@wish', 0), b = L(5, '@sends', 0); k.fly('w10', mv, [[0, A, 0], [a, A, 0], [a + 160, A, 1, E], [a + 1300, [0, 0], 1], [b, [0, 0], 1], [b + 200, [0, 0], 0]]); k.fly('b10', mv, [[0, [300, -120], 0], [b - 500, [300, -120], 0], [b - 400, [300, -120], 1, E], [b + 200, [0, 0], 1], [b + 1300, [-370, 0], 1], [b + 1500, [-370, 0], 0]]); }
      else if (n === 6 && mv) { var c = L(6, '@goes', 0); k.fly('w10', false, [[0, [0, 0], 0]]); k.fly('v10', mv, [[0, A, 0], [c, A, 0], [c + 120, A, 1, E], [c + 700, [0, 0], 1], [c + 900, [0, 0], 0]]); k.fly('b10', mv, [[0, [0, 0], 0], [c + 1000, [0, 0], 0], [c + 1100, [0, 0], 1, E], [c + 1700, [-370, 0], 1], [c + 1850, [-370, 0], 0]]); }
      else { k.fly('w10', false, [[0, [0, 0], 0]]); k.fly('b10', false, [[0, [-370, 0], 0]]); } if (n !== 6 || !mv) k.fly('v10', false, [[0, [0, 0], 0]]); });
    return { s: '<g id="a10">' + s + '</g>', dy: 0, go: M.both(M.down('a10', 6, 84, 7), go) };
  };

  var Dk = function (s) { return s.replace(/(tools:|CAUSE:|EVIDENCE:|NOT READ:)/, '<tspan fill="#CF8E6D">$1</tspan>'); };
  S[11] = function () {
    k.dir = 'night-assistant';
    var s = '', X = 96, W = 768, RX2 = 888, RW2 = 296, G = H.shelf(RX2, 96, RW2, 304, 'v', o(3, '@list', ['3@names'])), all = H.seq(0, 19), F = ['tools: list_logs read_log', 'You help the engineer on call of an online bookshop.', 'Look at the logs with your tools.', 'Then say the cause and what to do, in two short sentences.'];
    s += '<g id="e11">' + t.ide(X, 96, W, 196, 'first.txt', o(1, 0, ['1@text'])) + F.map(function (q, i) { return t.src(X + 10, 160 + i * 34, W - 20, i + 1, Dk(q), o(1, 0, i === 2 ? ['1@read'] : i === 3 ? ['1@cause'] : [])); }).join('') + '</g>';
    s += t.term(X, 310, W, 336, 'Terminal', o(2, 0, [])) + t.typ('c11a', X + 12, 372, W - 24, Q1, o(2, 0, []), L(2, '@starts', 0), 42) + t.typ('c11b', X + 12, 402, W - 24, Q2, o(2, L(2, '@starts', 0) + 34 * 42 - 60, []), L(2, '@starts', 0) + 34 * 42, 42);
    s += t.cmd(X + 12, 440, W - 24, 'asked     list_logs', o(3, '@asks', ['3@list'])) + t.cmd(X + 12, 470, W - 24, 'asked     read_log shop.log', o(4, '@reads', ['4@one']));
    ['The PostgreSQL database has reached its connection limit,', 'causing new orders to be rejected. Grant more connections', 'or increase the resource limits to resolve this issue.'].forEach(function (q, i) { s += t.cmd(X + 12, 514 + i * 30, W - 24, q, o(4, L(4, '@answers', 0) + i * 160, i ? [] : ['4@answers'])); });
    s += H.mark(X + 24 + 35 * 12 - 5, 527, 22 * 12 + 10, 32, 'look', o(5, '@grant'));
    s += G.s + G.on(0, o(4, '@one')) + t.txt(RX2 + RW2 / 2, 432, 'Two logs are still closed', o(5, '@closed', [], 6), { a: 'middle', s: 'font-size:23px;font-weight:700;fill:' + M.BAD });
    s += H.minis(RX2, 424, 5, 54, 38, 6.5, all.slice(0, 10), [1, 0, 0], o(6, '@twenty')) + H.minis(RX2, 424, 5, 54, 38, 6.5, all.slice(10), [1, 0, 0], o(6, '@twenty+400')) + t.txt(RX2, 632, 'Names the script: 0 of 20', o(6, '@not'), { s: 'font-size:23px;font-weight:700;fill:' + M.BAD });
    return k.typed({ s: s, dy: 0, go: M.levels('e11', [[0, [140, 110]], [2, [0, 0]]], 6) }, 6);
  };

  S[12] = function () {
    var s = '', X = 96, W = 1088, i, all = H.seq(0, 19), F = ['You help the engineer on call of an online bookshop.', 'Look at the logs with your tools.', 'Then say the cause and what to do, in two short sentences.', 'Then write a last line: NOT READ: and the names of the logs', 'that you did not open.'];
    var no4 = [12, 19], ok2 = [0, 16], bad2 = [1, 2, 4, 7, 8, 12, 13, 14, 18, 19], none2 = all.filter(function (q) { return ok2.concat(bad2).indexOf(q) < 0; }), C = [48, 46, 6.7], R1 = 318, R2 = 420;
    s += '<g id="e12">' + t.ide(X, 92, W, 190, 'first.txt', o(1, 0)) + F.map(function (q, j) { return t.src(X + 10, 152 + j * 27, W - 20, j < 4 ? j + 2 : '', (j === 4 ? '   ' : '') + Dk(q), o(1, j > 2 ? '@adds' : 0, j > 2 ? ['1@line', '1@write'] : [])); }).join('') + '</g>';
    var row = function (y, name, op) { return t.txt(X, y - 10, name, op, { s: 'font-size:23px;font-weight:700' }); };
    s += row(R1, 'Our model: 20 answers', o(2, '@twenty')) + H.cards(X, R1, 20, C[0], C[1], C[2], all, '', o(2, '@twenty')) + H.cards(X, R1, 20, C[0], C[1], C[2], all.filter(function (q) { return no4.indexOf(q) < 0; }), 'ok', o(2, '@eighteen')) + H.cards(X, R1, 20, C[0], C[1], C[2], no4, 'bad', o(2, '@eighteen+400')) + t.txt(X + W, R1 - 10, '18 lists are right', o(2, '@eighteen'), { a: 'end', s: 'font-size:23px;font-weight:700;fill:' + M.GOOD });
    s += row(R2, 'A smaller model: 20 answers', o(3, '@smaller', ['3@smaller'])) + H.cards(X, R2, 20, C[0], C[1], C[2], all, '', o(3, '@smaller')) + H.cards(X, R2, 20, C[0], C[1], C[2], ok2, 'ok', o(3, '@two')) + H.cards(X, R2, 20, C[0], C[1], C[2], bad2, 'bad', o(3, '@two+500')) + H.cards(X, R2, 20, C[0], C[1], C[2], none2, 'grey', o(3, '@eight')) + t.txt(X + W, R2 - 10, '2 right, 10 wrong, 8 with no list', o(3, '@eight'), { a: 'end', s: 'font-size:23px;font-weight:700;fill:' + M.BAD });
    // one answer of the smaller model, opened
    s += part('<g class="own"><path d="M' + (X + 13 * (C[0] + C[2]) + 24) + ',' + (R2 + 50) + ' V484" stroke="#B4553F" stroke-width="3"/></g>', KP(o(4, 0))) + M.box(X, 486, W, 160, big(X + 24, 524, 'It read', 24) + H.LOGS.map(function (q, j) { return '<g class="own">' + H.lamp(X + 150 + j * 200, 510, 1, .8) + '</g>' + M.mono(X + 174 + j * 200, 524, q); }).join(''), o(4, '@read', ['4@logs']));
    s += t.txt(X + 24, 574, 'It wrote', o(4, '@wrote'), { s: 'font-size:24px;font-weight:650' }) + part(M.mono(X + 130, 574, 'NOT READ: database.log', 24, 700, M.BAD) + k.xmark(X + 480, 566), KP(o(4, '@wrote')));
    s += part('<rect class="own" x="' + (X + 24) + '" y="592" width="466" height="42" rx="11" fill="#F1EEFA" stroke="#9C8CC8" stroke-width="1.800"/>' + text(X + 42, 621, 'Likely text. Nobody compares it.', { s: 'font-size:24px;font-weight:650' }), KP(o(5, '@likely', ['5@text'])));
    s += M.box(X + 740, 500, 324, 132, mid(X + 902, 556, 'You cannot count', 27, 700, M.BAD) + mid(X + 902, 592, 'on this list', 27, 700, M.BAD), o(6, '@cannot', ['6@count']), 'bad');
    return { s: s, dy: 0, go: M.levels('e12', [[0, [0, 150]], [2, [0, 0]]], 6) };
  };

  S[13] = function () {
    var s = '', X = 96, G = H.shelf(620, 96, 564, 216, 'h', o(1, 0, ['1@logs'])), CX = [96, 292, 488], N = ['database.log', 'report.log', 'shop.log'], y = 356;
    s += '<g id="a13">' + H.prog(X, 96, 500, 216, o(1, '@program', ['1@program', '2@program'])) + part('<g class="own"><rect x="' + (X + 22) + '" y="160" width="456" height="134" rx="9" fill="#fff" stroke="#8DB8B6" stroke-width="1.800"/><path d="M' + (X + 40) + ',208 H' + (X + 460) + ' M' + (X + 40) + ',246 H' + (X + 460) + ' M' + (X + 40) + ',280 H' + (X + 460) + '" stroke="#DCE8E7" stroke-width="2"/></g>' + big(X + 40, 194, 'Opened', 23, 700, '#1F6665'), KP(o(2, '@writes', ['2@writes'])));
    s += G.s + G.on(0, o(1, '@open', ['1@open', '2@opens'])) + t.ar('M606,204 H610', [618, 204], o(1, '@opened'), '#2A8280', { w: 4 }) + part(M.mono(X + 40, 239, 'shop.log', 24, 700), KP(o(2, '@name', ['2@name', '3@list']))) + '</g>';
    s += t.txt(X, 340, 'All names', o(3, '@three', [], '5@line'), { s: 'font-size:23px;font-weight:700' }) + N.map(function (q, i) { return H.name('', CX[i], y, 182, q, o(3, L(3, '@three', 0) + i * 150, i < 2 ? ['4@read', '4@and'] : ['3@crosses'])); }).join('');
    s += part('<path class="own" d="M' + (CX[2] + 10) + ',' + (y + 23) + ' h162" stroke="#B4553F" stroke-width="5" stroke-linecap="round"/>', KP(o(3, '@crosses')));
    s += t.txt(700, 392, '3 - 1 = 2', o(4, '@three', ['4@two'], '5@model'), { s: 'font-size:38px;font-weight:700' });
    s += H.file(X, 426, 768, 92, 'Last line of the program', o(4, '@read', ['5@line'])) + t.cmd(X + 12, 494, 744, 'NOT READ  database.log, report.log', o(4, '@read', [])) + H.mark(X + 18, 476, 34 * 12 + 12, 34, 'warn', o(4, '@read'));
    s += part('<rect class="own" x="900" y="336" width="284" height="182" rx="18" fill="#F6F5FB" stroke="#B9AFD8" stroke-width="2" stroke-dasharray="9 8"/><g opacity=".5">' + k.known('llm', 1042, 396, 64) + '</g>' + mid(1042, 462, 'AI model', 24, 700, '#6E659A') + mid(1042, 496, 'not needed here', 22, 600, '#6E659A'), KP(o(5, '@model', ['5@model'])));
    s += M.box(X, 536, 532, 110, big(X + 26, 578, 'Read', 25, 700, M.GOOD) + M.mono(X + 26, 618, 'shop.log', 22), o(6, 0), 'ok') + M.box(652, 536, 532, 110, big(678, 578, 'Not read: here the answer is blind', 25, 700, '#6E4E12') + M.mono(678, 618, 'database.log, report.log', 22), o(6, '@see', ['6@blind']), 'sand');
    return { s: s, dy: 0, go: M.down('a13', 3, 130, 6) };
  };

  S[14] = function () {
    var s = '', G = H.shelf(RX, 96, RW, 286, 'v', o(0)), PH = 286, OFF = 6, PY = 96;
    s += k.ai.model(MX, PY, MW, PH, o(0, 0, ['1@model', '3@model', '6@model'])) + H.prog(PX, PY, PW, PH, o(0, 0, ['1@program', '2@looks'])) + G.s + G.on(0, o(0)) + G.on(1, o(3, '@read', ['3@logs'])) + G.on(2, o(3, '@logs', ['3@logs', '6@log']));
    s += t.txt(PX + 20, 178, 'Opened', o(0, 0, [], '2@list'), { s: 'font-size:23px;font-weight:700' }) + H.name('', PX + 18, 192, PW - 36, 'shop.log', o(0, 0, [], '2@list'), 'ok');
    s += t.txt(PX + 20, 178, 'Not read', o(2, '@list', ['2@list']), { s: 'font-size:23px;font-weight:700' }) + H.name('', PX + 18, 192, PW - 36, 'database.log', o(2, '@two', ['2@names'], '3@read'), 'warn') + H.name('', PX + 18, 248, PW - 36, 'report.log', o(2, '@two+200', ['2@names'], '3@logs'), 'warn') + part(mid(PX + PW / 2, 246, 'nothing', 27, 700, M.GOOD), KP(o(3, '@answer')));
    // the answer waits at the gate; the program sends the model back
    s += part('<g id="a14"><rect class="own" x="344" y="156" width="96" height="60" rx="9" fill="#fff" stroke="#7A68B4" stroke-width="2.400"/>' + mid(392, 193, 'Answer', 22, 650) + '</g>', KP(o(1, 0, [], '3@writes'))) + ghostLine(MX + MW + 4, PX, 316, o(1, '@send'), 1) + t.txt(392, 350, 'back', o(1, '@back'), { a: 'middle', s: 'font-size:23px;font-weight:700;fill:#1F6665' });
    s += part('<g class="own"><path d="M' + (PX + PW + 4) + ',239 H' + (RX - 14) + '" stroke="#2A8280" stroke-width="4"/><path d="M' + (RX - 20) + ',231 l12,8 l-12,8" fill="none" stroke="#2A8280" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>', KP(o(3, '@read')));
    s += M.box(96, 410, 646, 160, k.known('fetch-py', 130, 442, 36) + big(158, 450, 'The program writes to the model', 23) + text(120, 492, 'First use these tools:', { s: 'font-size:23px' }) + M.mono(120, 524, 'read_log database.log, read_log report.log.') + text(120, 556, 'Then answer again in the same form.', { s: 'font-size:23px' }), o(3, '@writes', ['3@writes'], OFF));
    s += t.txt(96, 622, 'Sent back', o(4, 0, [], OFF), { s: 'font-size:26px;font-weight:700' }) + [1, 2].map(function (i) { return part('<rect class="own" x="' + (160 + i * 74) + '" y="590" width="58" height="48" rx="12" fill="#1F6665"/>' + mid(189 + i * 74, 624, String(i), 28, 700, '#fff'), KP(o(4, L(4, '@two', 0) + (i - 1) * 420, [], OFF))); }).join('') + t.txt(390, 622, 'then the loop ends', o(4, '@end', [], OFF), { s: 'font-size:26px;font-weight:600' });
    s += M.box(770, 410, 414, 160, big(796, 452, 'If a log is still closed', 24) + '<rect class="own" x="796" y="474" width="362" height="66" rx="10" fill="#FBF1D2" stroke="#C99A2E" stroke-width="2"/>' + M.mono(814, 515, 'NOT READ  ...', 24, 700), o(5, '@closed', ['5@line'], OFF));
    // the log of the script, large
    s += H.file(96, 406, 1088, 150, 'report.log', o(6, 0)) + t.cmd(108, 474, 1064, '20:02:13 INFO shelf 14: opened a connection, 120 books', o(6, '@opened')) + t.cmd(108, 514, 1064, '20:02:23 INFO shelf 15: opened a connection, 120 books', o(6, '@opened+300'));
    s += H.mark(120 + 24 * 12 - 6, 457, 19 * 12 + 12, 34, 'look', o(6, '@opened')) + H.mark(120 + 24 * 12 - 6, 497, 19 * 12 + 12, 34, 'look', o(6, '@opened+300'));
    s += M.ghost(96, 574, 1088, 72, '', o(7, 0)) + t.txt(124, 619, '“closed”: no line says it', o(7, '@closed', ['7@nothing']), { s: 'font-size:27px;font-weight:700' }) + t.txt(1156, 619, 'A log shows only what happened', o(7, '@log'), { a: 'end', s: 'font-size:25px;font-weight:600' });
    var go = M.each(7, function (n, mv) { if (n === 1 && mv) { var a = L(1, '@send', 0); k.fly('a14', mv, [[0, [-190, 0], 1, E], [a - 100, [0, 0], 1]]); } else if (n === 2 && mv) k.fly('a14', mv, [[0, [0, 0], 1]]); else k.fly('a14', false, [[0, [0, 0], n ? 1 : 0]]); });
    return { s: '<g id="q14">' + s + '</g>', dy: 0, go: M.both(M.down('q14', 3, 110, 7), go) };
  };
})();
