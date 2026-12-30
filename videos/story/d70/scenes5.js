/* Steps 20 to 24: evidence, lines that nobody wrote, the program that looks them up, a true line under a wrong cause, and all parts together. All answers are real: labs/night-assistant/recorded (answers 28, 17 and 6).
   The picture of these steps: each quote gets a thread to its real line. A quote with no line hangs in the air. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, H = k.n70, M = k.llm, o = M.o, big = M.big, mid = M.mid, E = 'cubic-bezier(.45,0,.2,1)';
  var K0 = function (s) { return '<tspan fill="#CF8E6D">' + s + '</tspan>'; };

  S[20] = function () {
    var s = '', X = 96, EX = 262, EY = 238;
    s += '<g id="e20">' + M.box(X, 92, 900, 188, M.mono(X + 24, 136, 'CAUSE:', 22, 700, '#6A58A8') + M.mono(X + 124, 136, "... the 'report' program holds 15 connections,", 21, 600) + M.mono(X + 124, 168, "exhausting the available slots ...", 21, 600), o(1, 0, ['1@answer']));
    s += H.sam(1078, 200, 1.1, o(1, '@sam', ['1@sam', '5@sam'])) + t.txt(1156, 176, '?', o(1, '@how', [], '5@now'), { a: 'middle', s: 'font-size:54px;font-weight:700;fill:#1D4FA3' }) + t.ok(1156, 160, o(5, '@reads'));
    s += part('<path class="own" d="M' + (X + 24) + ',194 H' + (X + 876) + '" stroke="#D5DEEC" stroke-width="1.800"/>' + M.mono(X + 24, EY, 'EVIDENCE:', 22, 700, '#6A58A8') + M.mono(EX, EY, 'shop.log:30 20:02:28 ERROR order 1070 not saved ...', 21, 600), KP(o(2, '@evidence', ['2@lines'])));
    var c = 12.6, z = function (a, n, words, op, col) { var x = EX + a * c - 5, w = n * c + 8; return part('<rect class="own" x="' + x + '" y="' + (EY - 26) + '" width="' + w + '" height="38" rx="7" fill="' + col + '" fill-opacity=".14" stroke="' + col + '" stroke-width="2.800"/>', KP(op)); };
    s += z(0, 8, '', o(3, '@file'), '#3F74C4') + z(9, 2, '', o(3, '@number'), '#2A8280') + z(12, 39, '', o(3, '@words'), '#A8783C') + '</g>';
    [['1', 'The file', '@file', '#3F74C4'], ['2', 'The number of the line', '@number', '#2A8280'], ['3', 'The words', '@words', '#A8783C']].forEach(function (q, i) { s += part('<rect class="own" x="' + (X + i * 368) + '" y="306" width="352" height="66" rx="13" fill="#fff" stroke="' + q[3] + '" stroke-width="2.600"/>' + mid(X + 176 + i * 368, 348, q[1], 25, 700, q[3]), KP(o(3, q[2], [], 4))); });
    var R = ['20:02:18 INFO order 1068 saved', '20:02:23 INFO order 1069 saved', '20:02:28 ERROR order 1070 not saved: ...', '20:02:33 ERROR order 1071 not saved: ...', '20:02:38 ERROR order 1072 not saved: ...'];
    s += t.ide(X, 346, 566, 300, 'shop.log', o(4, 0, ['4@line', '5@goes'])) + R.map(function (q, i) { return t.src(X + 10, 420 + i * 42, 546, 28 + i, i > 1 ? q.replace('ERROR', '<tspan fill="#F4A79A">ERROR</tspan>') : q, o(4, 0, i === 2 ? ['4@thirty', '5@thirty'] : [])); }).join('');
    s += H.mark(X + 10, 486, 546, 36, 'ok', o(4, '@thirty')) + part('<g class="own"><path d="M' + (EX - 8) + ',' + (EY + 14) + ' C' + (EX - 8) + ',330 60,330 60,410 S60,504 98,504" fill="none" stroke="#3F8F5F" stroke-width="4.500" stroke-linecap="round"/><circle cx="' + (EX - 8) + '" cy="' + (EY + 14) + '" r="7" fill="#3F8F5F"/><circle cx="100" cy="504" r="7" fill="#3F8F5F"/></g>', KP(o(4, '@order')));
    s += M.box(682, 346, 502, 116, big(708, 394, 'He does not have to believe', 26, 700) + text(708, 434, 'He goes to line 30 and reads it', { s: 'font-size:24px' }), o(5, '@believe', ['5@believe']), 'ok');
    var F = ['Answer in this form:', K0('CAUSE:') + ' one sentence. ...', 'If nothing ...: not known.', K0('EVIDENCE:') + ' two or three lines, ...', '... name and number, ...'];
    s += t.ide(682, 480, 502, 166, 'checked.txt', o(6, '@new', ['6@model'])) + F.map(function (q, i) { return i === 2 || i === 4 ? '' : t.src(692, 548 + [0, 34, 0, 68][i], 482, 4 + i, q, o(6, '@new', i ? ['6@form'] : [])); }).join('');
    return { s: s, dy: 0, go: M.down('e20', 3, 130, 6) };
  };

  S[21] = function () {
    var s = '', X = 96, W = 1088, i, Y = [198, 238, 278], T = ['- network.log:2 14:22:04 WARN connection to database server lost', '- shop.log:5 14:22:06 INFO no orders saved; local buffer too small ...', '- database.log:10 14:22:05 ERROR shop cannot connect to order table'], TW = ['@lines', '@files', '@exact'];
    // twenty older evenings
    s += t.txt(X, 150, 'Twenty older evenings, other faults', o(2, '@twenty', [], 3), { s: 'font-size:30px;font-weight:700' }) + part(H.seq(0, 19).map(function (q) { var p = H.at(X, 180, 10, 98, 112, 12, q); return '<g class="own"><rect x="' + p[0] + '" y="' + p[1] + '" width="98" height="112" rx="13" fill="#2F3D5E"/>' + H.sheet(p[0] + 26, p[1] + 26, 46, 60, 0) + '</g>'; }).join(''), KP(o(2, '@twenty', [], 3))) + part('<rect class="own" x="' + (X + 7 * 110 - 4) + '" y="176" width="106" height="120" rx="16" fill="none" stroke="#4F8AEA" stroke-width="6"/>', KP(o(2, '@this', [], 3)));
    s += part(k.known('llm', 640, 270, 110) + mid(640, 376, 'A model writes likely text', 34, 700) + mid(640, 424, 'also when it has read nothing?', 28, 600), KP(o(1, 0, ['1@model'], 2)));
    s += H.file(X, 92, W, 226, 'One of our 60 answers', o(3, 0)) + t.cmd(X + 12, 156, W - 24, H.Y('CAUSE:') + ' ... it cannot reach the backend server due to a network disconnection ...', o(3, '@lost', ['3@network']));
    T.forEach(function (q, j) { s += t.cmd(X + 12, Y[j], W - 24, q, o(3, TW[j], j === 2 ? ['5@ten'] : [])); });
    // each quote hangs in the air
    T.forEach(function (q, j) { var x = X + 24 + q.length * 12 + 12, y = Y[j]; s += part('<g class="own"><path d="M' + x + ',' + y + ' C' + (x + 60) + ',' + (y - 14) + ' ' + (x + 60) + ',' + (y + 14) + ' ' + (x + 104) + ',' + y + '" fill="none" stroke="#E58E78" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 10"/></g>' + k.xmark(x + 124, y), KP(o(5, L(5, '@invented', 0) + j * 260))); });
    var SX = X, SY = 336, SW = 676, G = H.shelf(SX, SY, SW, 200, 'h', o(4, '@open', ['4@log']), { logs: ['database.log', 'mail.log', 'network.log', 'shop.log'] });
    s += G.s + t.txt(SX + SW / 2, 572, 'Not one lamp is on: it opened no log', o(4, '@single'), { a: 'middle', s: 'font-size:25px;font-weight:700;fill:' + M.BAD });
    s += t.ide(792, 336, 392, 200, 'database.log', o(5, '@ten', ['5@log'])) + t.src(802, 402, 372, 1, '21:00:03 LOG checkpoint ...', o(5, '@ten')) + t.src(802, 436, 372, 2, '21:00:09 LOG checkpoint ...', o(5, '@ten')) + part('<rect class="own" x="806" y="474" width="364" height="42" rx="8" fill="none" stroke="#E58E78" stroke-width="2.600" stroke-dasharray="9 8"/><text class="mono own" x="830" y="502" style="font-size:20px;fill:#F4A79A">10  no such line</text>', KP(o(5, '@two')));
    s += M.box(X, 590, W, 56, big(X + 22, 627, 'The true cause', 24, 700, M.GOOD) + M.mono(X + 212, 626, 'network.log:2  new list is loaded, 40 names, orders-db is gone', 20), o(6, '@true', ['6@name']), 'ok');
    s += part('<rect class="own" x="' + X + '" y="590" width="' + W + '" height="56" rx="14" fill="#1F3A78"/>' + mid(640, 627, 'A line with a number is no proof. Somebody must look it up.', 26, 700, '#fff'), KP(o(7, '@number', [])));
    return { s: s, dy: 0 };
  };

  S[22] = function () {
    var s = '', X = 96, QW = 380, RX = 580, RW = 386, SX = 984, SW = 200, Y = [136, 232, 328, 424], R = [
      ['network.log:2', 'connection to database server lost', ['name server: new list is loaded,', '40 names, orders-db is gone'], 'DIFFERENT', 'warn', '@different'],
      ['shop.log:5', 'no orders saved; local buffer ...', ['order 2214 saved'], 'DIFFERENT', 'warn', '@different+300'],
      ['database.log:10', 'shop cannot connect to order table', 0, 'NO SUCH LINE', 'bad', '@third'],
      ['shop.log:30', 'order 1070 not saved: ...', ['order 1070 not saved: ...'], 'same', 'ok', '@same']];
    s += '<g id="r22">' + t.txt(X, 120, 'The quote of the model', o(1, 0), { s: 'font-size:24px;font-weight:700' }) + t.txt(RX, 120, 'The real line', o(2, '@opens'), { s: 'font-size:24px;font-weight:700' }) + t.txt(SX, 120, 'The program', o(3, 0), { s: 'font-size:24px;font-weight:700' });
    R.forEach(function (q, i) { var y = Y[i], b = i < 3 ? 1 : 4, w0 = i < 3 ? 0 : '@line';
      s += M.box(X, y, QW, 82, M.mono(X + 20, y + 33, q[0], 21, 700, '#6A58A8') + text(X + 20, y + 65, q[1], { s: 'font-size:21px' }), o(b, w0, i < 3 ? ['2@name'] : ['4@order']), 'pale');
      if (q[2]) s += M.box(RX, y, RW, 82, q[2].length > 1 ? text(RX + 20, y + 34, q[2][0], { s: 'font-size:22px' }) + text(RX + 20, y + 65, q[2][1], { s: 'font-size:22px' }) : text(RX + 20, y + 50, q[2][0], { s: 'font-size:23px;font-weight:600' }), o(i < 3 ? 2 : 4, i < 3 ? L(2, '@opens', 0) + i * 250 : '@says', ['6@real'])) + H.thread(X + QW + 8, y + 41, RX - 8, y + 41, i === 3 ? 'ok' : 'warn', o(i < 3 ? 2 : 4, i < 3 ? '@compares' : '@says'));
      else s += M.ghost(RX, y, RW, 82, 'nothing here', o(2, L(2, '@opens', 0) + i * 250), 1) + H.thread(X + QW + 8, y + 41, RX - 40, y + 41, 'air', o(3, '@third')) + part(k.xmark(RX - 24, y + 41), KP(o(3, '@third')));
      s += H.stamp(SX, y + 17, SW, q[3], q[4], o(i < 3 ? 3 : 4, q[5], [])); });
    s += '</g>' + t.txt(X, 542, 'About 100 quotes in 60 answers', o(5, '@hundred'), { s: 'font-size:23px;font-weight:700' }) + H.cards(X, 554, 51, 17, 26, 4.4, H.seq(0, 100), '', o(5, '@hundred')) + H.cards(X, 554, 51, 17, 26, 4.4, H.seq(0, 31), 'ok', o(5, '@three'), { plain: 1 }) + t.txt(1184, 542, 'the same: 1 of 3', o(5, '@three'), { a: 'end', s: 'font-size:23px;font-weight:700;fill:' + M.GOOD });
    s += t.txt(X, 636, 'It compares words. It does not understand them.', o(7, '@words'), { s: 'font-size:25px;font-weight:700' });
    return { s: s, dy: 0, go: M.down('r22', 5, 60, 7) };
  };

  S[23] = function () {
    var s = '', X = 96, W = 1088;
    s += '<g id="f23">' + H.file(X, 92, W, 244, 'Another answer for the evening of Sam', o(1, 0)) + t.cmd(X + 12, 156, W - 24, H.Y('CAUSE:') + ' The database\'s "remaining connection slots" have been exhausted and', o(2, '@look', ['2@one'])) + t.cmd(X + 12, 188, W - 24, 'reserved for another role, preventing new orders from being saved.', o(2, '@look', ['3@says']));
    [['quote     database.log:3  same', '@quotes'], ['quote     shop.log:30  same', '@same'], ['NOT READ  nothing', '@logs']].forEach(function (q, i) { s += t.cmd(X + 12, 236 + i * 32, W - 24, H.G(q[0]), o(1, q[1], ['2@check'])); });
    s += H.mark(X + 18, 171, 25 * 12 + 12, 34, 'bad', o(3, '@reserved')) + t.txt(1160, 276, 'It passes each check', o(2, '@passes'), { a: 'end', s: 'font-size:26px;font-weight:700;fill:#8FD6A6' }) + '</g>';
    // what happened, and why
    var FX = 520, FW = 300;
    s += M.box(FX, 396, FW, 122, big(FX + 24, 446, 'Order 1070', 27, 700) + text(FX + 24, 484, 'not saved', { s: 'font-size:25px' }), o(4, '@order', ['4@order'])) + t.txt(FX + FW / 2, 382, 'It happened', o(4, '@happened'), { a: 'middle', s: 'font-size:26px;font-weight:700;fill:#1D4FA3' });
    s += t.txt(X + 160, 382, 'Why?', o(4, '@why'), { a: 'middle', s: 'font-size:26px;font-weight:700;fill:#1D4FA3' }) + M.ghost(X, 396, 330, 56, 'another role', o(4, '@why+200'), 1) + M.box(X, 466, 330, 56, k.known('report-py', X + 32, 494, 36) + big(X + 60, 502, 'report.py holds 15', 24, 650), o(4, '@why+500'), 'ok');
    s += t.ar('M434,424 H502', [514, 424], o(4, '@why+200'), H.BAD, { w: 4, dash: 1 }) + part(k.xmark(468, 424), KP(o(4, '@why+300'))) + t.ar('M434,494 H502', [514, 494], o(4, '@why+500'), H.GOOD, { w: 5 });
    s += M.box(856, 356, 328, 78, big(878, 390, 'The check finds', 23, 700, M.GOOD) + text(878, 420, 'invented lines, closed logs', { s: 'font-size:21px' }), o(5, '@finds', ['5@finds']), 'ok') + M.box(856, 448, 328, 78, big(878, 482, 'It cannot find', 23, 700, M.BAD) + text(878, 512, 'a wrong thought', { s: 'font-size:21px' }), o(5, '@cannot', ['5@wrong']), 'bad');
    s += part('<rect class="hl" x="90" y="538" width="1100" height="114" rx="20"/><rect class="own" x="' + X + '" y="544" width="' + W + '" height="102" rx="14" fill="#F1F7F0" stroke="#8FB38A" stroke-width="2"/>' + big(X + 130, 590, 'Sam decides', 30, 700, '#3F5F3B') + text(X + 130, 626, 'with a test in the real shop', { s: 'font-size:24px' }), KP(o(6, 0, ['6@sam']))) + H.sam(X + 66, 596, .8, o(6, 0)) + H.sw(1080, 595, .78, 0, o(6, '@test')) + H.hand('h23', 1077, 607, 2.2, o(6, '@test'));
    return { s: s, dy: 0, go: M.down('f23', 4, 130, 6) };
  };

  S[24] = function () {
    k.dir = 'night-assistant';
    var s = '', X = 96, W = 744, RX = 860, RW = 324, y = function (i) { return 150 + i * 28; }, G = H.shelf(RX, 92, RW, 250, 'v', o(1, 0, ['1@parts'])), all = H.seq(0, 19), ok = [0, 3, 4, 5, 7, 10, 11, 13, 15, 17, 18], C = [29, 36, 5];
    s += '<g id="p24">' + t.term(X, 92, W, 384, 'Terminal', o(1, 0, [])) + t.typ('c24a', X + 12, y(0), W - 24, '$ python3 assistant.py checked.txt \\', o(1, 0, []), L(1, '@evening', 0), 42) + t.typ('c24b', X + 12, y(1), W - 24, '    "The shop saves no orders. Why?" --check --all', o(1, L(1, '@evening', 0) + 36 * 42 - 60, []), L(1, '@evening', 0) + 36 * 42, 42);
    s += H.mark(X + 24 + 37 * 12 - 4, y(1) - 16, 7 * 12 + 8, 32, 'look', o(2, '@check', [], 3)) + H.mark(X + 24 + 45 * 12 - 4, y(1) - 16, 5 * 12 + 8, 32, 'look', o(2, '@all', [], 3));
    ['read_log database.log', 'read_log report.log', 'read_log shop.log', 'count_connections'].forEach(function (q, i) { var w = i < 3 ? L(3, '@reads', 0) + i * 350 : '@counts'; s += t.cmd(X + 12, y(2.3 + i), W - 24, 'asked     ' + q, o(3, w, [])); });
    s += t.cmd(X + 12, y(6.6), W - 24, H.Y('CAUSE:') + " ... the 'report' program holds 15 connections,", o(4, '@report', ['4@fifteen'])) + t.cmd(X + 12, y(7.6), W - 24, 'exhausting the available slots needed by the \'shop\' ...', o(4, '@shop', ['4@none']));
    s += t.cmd(X + 12, y(8.9), W - 24, 'quote     shop.log:30  ' + H.G('same'), o(5, 0)) + t.cmd(X + 12, y(9.9), W - 24, 'quote     report.log:16  ' + H.G('same'), o(5, '@both')) + t.cmd(X + 12, y(10.9), W - 24, 'NOT READ  ' + H.G('nothing'), o(5, '@not'));
    s += G.s;
    ['read_log database.log', 'read_log report.log', 'read_log shop.log'].forEach(function (q, i) { s += G.on([1, 2, 0][i], o(3, L(3, '@reads', 0) + i * 350, ['3@logs'])); });
    s += M.box(RX, 354, RW, 56, k.known('report-py', RX + 32, 382, 36) + big(RX + 62, 390, 'report: 15', 25, 700), o(3, '@counts', ['3@counts', '4@report']), 'sand') + M.box(RX, 420, RW, 56, k.tick(RX + 32, 448) + big(RX + 62, 456, 'The lines are real', 25, 700, M.GOOD), o(5, '@same', ['5@quotes']), 'ok') + '</g>';
    var row = function (yy, name, op) { return t.txt(X, yy + 26, name, op, { s: 'font-size:24px;font-weight:700' }); }, GX = 326;
    s += t.txt(X, 516, 'About 30 seconds', o(6, '@thirty', [], 7), { s: 'font-size:25px;font-weight:700' }) + row(508, 'First order', o(7, 0)) + H.cards(GX, 508, 20, C[0], C[1], C[2], all, '', o(6, '@twenty')) + H.cards(GX, 584, 20, C[0], C[1], C[2], all, '', o(6, '@twenty')) + H.cards(GX, 508, 20, C[0], C[1], C[2], all, 'bad', o(7, '@no')) + t.txt(1184, 534, '0 of 20', o(7, '@no'), { a: 'end', s: 'font-size:27px;font-weight:700;fill:' + M.BAD });
    s += row(584, 'All parts', o(7, '@now')) + H.cards(GX, 584, 20, C[0], C[1], C[2], ok, 'ok', o(7, '@eleven')) + H.cards(GX, 584, 20, C[0], C[1], C[2], all.filter(function (q) { return ok.indexOf(q) < 0; }), 'bad', o(7, '@eleven+500')) + t.txt(1184, 610, '11 of 20', o(7, '@eleven'), { a: 'end', s: 'font-size:27px;font-weight:700;fill:' + M.GOOD });
    return k.typed({ s: s, dy: 0, go: M.down('p24', 6, 70, 7) }, 7);
  };
})();
