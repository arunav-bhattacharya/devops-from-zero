/* Steps 2 to 6: the evening of Sam, what a connection is (a database with three places), the leak, the six minutes, and half of the cause. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, H = k.n70, M = k.llm, o = M.o, big = M.big, mid = M.mid, W = k.watch, E = 'cubic-bezier(.45,0,.2,1)';

  S[2] = function () {
    k.dir = ''; k.shell = 'bash';
    var s = '', X = 500, TW = 684;
    s += '<g id="p2">' + t.who('Sam', 174, 380, 1.9, o(0, 0, ['1@sam', '5@sam']), { pose: 'phone' }, 0) + k.duo(96, 552, 372, 'Sam, engineer', 'He is on call this evening', o(0, 0, ['1@call']), k.COL.OK[1], 0, o(1, '@call'));
    s += W.phone(268, 96, 216, o(1, '@alarms', ['1@phone']), { app: 'Bookshop', clocks: [['20:03', o(1, '@alarms')]] });
    s += '</g>' + W.alarm(286, 226, 180, 'Alarm', '20:03', o(2, '@alarm', ['2@alarm']), 'bad') + t.txt(376, 336, 'No new order', o(2, '@no', []), { a: 'middle', s: 'font-size:21px;font-weight:650' }) + t.txt(376, 366, 'in the last', o(2, '@no', []), { a: 'middle', s: 'font-size:21px' }) + t.txt(376, 396, 'minute', o(2, '@no', []), { a: 'middle', s: 'font-size:21px' });
    k.dir = 'shop';
    s += H.term(X, 96, TW, [['$ tail -n 2 shop.log', o(3, '@opens', ['3@log'])], ['20:02:53 ERROR order 1075 not saved: remaining ...', o(4, 0, [])], ['20:02:58 ERROR order 1076 not saved: remaining ...', o(4, 0, [])]], o(3, '@opens', ['3@diary']), { title: 'Server of the shop', p: 40, h: 196 });
    s += H.mark(X + 12 + 12 + 26 * 12 - 6, 184, 9 * 12 + 14, 36, 'bad', o(4, '@not')) + H.mark(X + 12 + 12 + 26 * 12 - 6, 224, 9 * 12 + 14, 36, 'bad', o(4, '@not')); k.shell = 'zsh';
    s += k.ai.win(X, 316, TW, 330, o(5, '@asks', ['5@assistant']), { title: 'AI assistant', folder: 'laptop of Sam' }) + k.ai.you(X + 16, 372, TW - 32, ['The shop saves no orders. Why?'], o(5, '@why', ['5@why']));
    [['The PostgreSQL database has reached its', '@database'], ['connection limit, causing new orders to be', '@limit'], ['rejected. Grant more connections or increase', '@grant'], ['the resource limits to resolve this issue.', '@connections']].forEach(function (q, i) { s += t.cmd(X + 12, 452 + i * 42, TW - 24, q[0], o(6, q[1], [])); });
    s += H.mark(X + 12 + 12 - 6, 476, 16 * 12 + 12, 36, 'look', o(6, '@limit')) + H.mark(X + 12 + 12 + 10 * 12 - 6, 518, 22 * 12 + 12, 36, 'look', o(6, '@grant'));
    return { s: s, dy: 0 };
  };

  // ---- the small database with three places: steps 3 and 4 have the same picture
  var DX = 470, DW = 340, SY = [268, 366, 464];
  var drum = function (op, now) { var x = DX, w = DW, y = 96, h = 550, ry = 38; return part(H.hl(x, y, w, h, 22) + '<g class="own"><path d="M' + x + ',' + (y + ry) + ' V' + (y + h - ry) + ' a' + w / 2 + ',' + ry + ' 0 0 0 ' + w + ',0 V' + (y + ry) + ' Z" fill="' + k.twoTone('#3A618C') + '"/><ellipse cx="' + (x + w / 2) + '" cy="' + (y + ry) + '" rx="' + w / 2 + '" ry="' + ry + '" fill="#B9CCE2"/><ellipse cx="' + (x + w / 2) + '" cy="' + (y + ry) + '" rx="' + (w / 2 - 9) + '" ry="' + (ry - 6) + '" fill="#8FACCB"/></g>' + k.known('postgres', x + 62, 214, 50) + '<text class="own" x="' + (x + 98) + '" y="223" style="font-size:26px;font-weight:700;fill:#fff">Database</text>', KP(Object.assign({}, op, { now: now || [] }))); };
  var slot = function (i, op) { var x = DX + 34, y = SY[i], w = DW - 68; return part(H.hl(x, y, w, 80, 12) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="80" rx="12" fill="#EAF0F9" stroke="#fff" stroke-width="2" stroke-dasharray="8 7"/>' + big(x + 20, y + 49, 'Place ' + (i + 1), 24, 650, '#3A4C70'), KP(op)); };
  var full = function (i, op, c, who) { var x = DX + 34, y = SY[i], w = DW - 68; return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="80" rx="12" fill="' + c + '" stroke="#fff" stroke-width="2.400"/>' + big(x + 20, y + 49, 'Place ' + (i + 1), 24, 700, '#fff') + M.end(x + w - 20, y + 49, who, 22, 650, '#fff'), KP(Object.assign({ now: [] }, op))); };
  var wire = function (side, i, op, c, y0) { var y = SY[i] + 40, x1 = side ? 940 : 340, x2 = side ? DX + DW - 32 : DX + 32, m = side ? 876 : 406; return part('<g class="own"><path d="M' + x1 + ',' + y0 + ' H' + m + ' V' + y + ' H' + x2 + '" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round"/><path d="M' + x1 + ',' + y0 + ' H' + m + ' V' + y + ' H' + x2 + '" fill="none" stroke="' + c + '" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="' + x2 + '" cy="' + y + '" r="8" fill="' + c + '"/></g>', KP(Object.assign({ now: [] }, op))); };
  var order = function (id, op) { return part('<g id="' + id + '"><rect class="own" x="346" y="286" width="110" height="44" rx="8" fill="#fff" stroke="' + H.SHOP + '" stroke-width="2.400"/>' + mid(401, 316, 'Order', 22, 650) + '</g>', KP(Object.assign({ now: [] }, op))); };

  S[3] = function () {
    var s = '', i, a = L(6, '@same', 0);
    s += drum(o(1, '@opens'), ['2@database', '3@database', '4@database']) + t.txt(DX + DW / 2, 592, 'Example: three places', o(4, '@three'), { a: 'middle', s: 'font-size:23px;font-weight:650;fill:#fff' });
    s += k.duoI('bookshop', 96, 262, 244, 'shop', 'a program', o(1, '@program', ['1@program', '5@shop', '6@order']), {}, o(1, '@program'));
    for (i = 0; i < 3; i++) s += slot(i, o(i ? 3 : 2, i ? '@fixed' : '@place', i ? ['3@number', '4@places'] : ['2@place', '3@number', '4@places']));
    // sentence 1 and 2: the line and the place; sentence 5: take, save, give back; sentence 6: three times quickly
    s += wire(0, 0, o(1, '@opens', [], '4@small'), H.SHOP, 309) + full(0, o(2, '@keeps', [], '4@small'), H.SHOP, 'shop');
    s += wire(0, 0, o(5, '@takes', [], '5@back'), H.SHOP, 309) + full(0, o(5, '@takes', [], '5@back'), H.SHOP, 'shop');
    s += '<g id="q3">' + wire(0, 0, o(6, 0), H.SHOP, 309) + full(0, o(6, 0), H.SHOP, 'shop') + '</g>' + order('or3', o(5, 0));
    s += k.duo(96, 420, 300, 'A connection', 'An agreement: yes', o(2, '@agreement', ['2@agreement']), H.SHOP);
    // the memory
    s += M.box(860, 262, 324, 180, big(884, 306, 'Memory for places', 24) + '<g class="own"><rect x="884" y="334" width="276" height="34" rx="9" fill="#E3E9F4"/><rect x="884" y="334" width="92" height="34" rx="9" fill="' + H.SHOP + '"/></g>' + text(884, 412, 'Each place needs some', { s: 'font-size:22px' }), o(3, '@memory', ['3@memory'], 5));
    s += M.box(860, 262, 324, 180, big(884, 306, 'Orders, one after', 24) + big(884, 338, 'the other', 24) + text(884, 412, 'One place is enough', { s: 'font-size:23px;font-weight:650;fill:' + M.GOOD }), o(6, '@enough', ['6@enough']));
    return { s: s, dy: 0, go: M.each(6, function (n, mv) { var P = [[0, 0], [250, 160]]; if (n === 5 && mv) { var b = L(5, '@saves', 0); k.fly('or3', mv, [[0, [0, 0], 0], [b, [0, 0], 0], [b + 150, [0, 0], 1, E], [b + 850, [170, 0], 1], [b + 1050, [190, 0], 0]]); } else if (n === 6 && mv) { var F = [[0, [0, 0], 0]], Z = [[0, [0, 0], 0]], u = L(6, '@same', 0) - 300, j; for (j = 0; j < 3; j++) { var c = u + j * 1300; F.push([c, [0, 0], 0], [c + 120, [0, 0], 1], [c + 260, [0, 0], 1, E], [c + 760, [170, 0], 1], [c + 860, [185, 0], 0], [c + 870, [0, 0], 0]); Z.push([c, [0, 0], 0], [c + 120, [0, 0], 1], [c + 900, [0, 0], 1], [c + 1040, [0, 0], 0]); } k.fly('or3', mv, F); k.fly('q3', mv, Z); return; } else k.fly('or3', false, [[0, [190, 0], 0]]); k.fly('q3', false, [[0, [0, 0], 0]]); }) };
  };

  S[4] = function () {
    var s = '', i, C = H.SAND, IN = [[2, '@opens'], [3, '@new'], [3, '@more']];
    s += drum(o(0)) + t.txt(DX + DW / 2, 592, 'Example: three places', o(0), { a: 'middle', s: 'font-size:23px;font-weight:650;fill:#fff' }) + k.duoI('bookshop', 96, 262, 244, 'shop', 'a program', o(0, 0, ['4@shop']));
    for (i = 0; i < 3; i++) s += slot(i, o(0));
    s += k.duoI('report-py', 940, 262, 244, 'report.py', 'a script', o(1, '@program', ['1@program', '2@close', '6@script']), {}, o(1, '@script'));
    // the shelves of books that it counts
    s += part('<rect class="hl" x="934" y="374" width="256" height="148" rx="16"/><rect class="sheet" x="940" y="380" width="244" height="136" rx="10"/>', KP(o(1, '@shelf', ['1@books'])));
    ['first', 'second', 'third'].forEach(function (q, j) { var y = 412 + j * 40, w = [o(2, '@shelf'), o(3, '@second'), o(3, '@third')][j]; s += t.txt(960, y, 'Shelf ' + (j + 1), o(1, '@shelf'), { s: 'font-size:22px;font-weight:600' }) + part('<g class="own">' + [0, 1, 2, 3, 4, 5].map(function (b) { return '<rect x="' + (1050 + b * 15) + '" y="' + (y - 20) + '" width="11" height="24" rx="2" fill="' + ['#8DA3C4', '#C9A46C', '#A9BDDA'][b % 3] + '"/>'; }).join('') + '</g>', KP(o(1, '@books'))) + t.ok(1160, y - 8, j ? w : o(2, '@counts')); });
    IN.forEach(function (q, j) { s += wire(1, j, o(q[0], q[1]), C, 309) + full(j, o(q[0], q[1] + '+200'), C, 'report.py'); });
    s += part('<g class="own"><path d="M340,309 H430" stroke="' + H.SHOP + '" stroke-width="7" stroke-linecap="round"/></g>', KP(o(4, '@asks'))) + part(k.xmark(446, 309), KP(o(4, '@no'))) + t.txt(218, 396, 'No free place', o(4, '@no'), { a: 'middle', s: 'font-size:24px;font-weight:700;fill:' + M.BAD });
    s += M.box(96, 440, 330, 206, big(120, 492, 'Connection leak', 30, 700, M.BAD) + text(120, 540, 'A program takes', { s: 'font-size:23px' }) + text(120, 572, 'connections and gives', { s: 'font-size:23px' }) + text(120, 604, 'none back', { s: 'font-size:23px' }), o(5, '@leak', ['5@leak']), 'bad');
    s += M.box(860, 540, 324, 106, big(884, 584, 'No error in the script', 23) + text(884, 620, 'The report is written', { c: 'k', s: 'font-size:22px' }), o(6, '@error', ['6@error']));
    return { s: s, dy: 0 };
  };

  // ---- 20 places, then 40
  S[5] = function () {
    var s = '', X = 96, Y = 190, P = 58, i, a = L(2, '@ten', 0), f15 = H.seq(0, 14), k5 = H.seq(15, 19), Z = 4, b = L(6, '@thirty', 0), z5 = H.seq(35, 39);
    var clock = function (tm, op) { return t.txt(X + 570, 152, tm, op, { a: 'end', s: 'font-size:32px;font-weight:700' }); };
    s += '<g id="g5">' + t.txt(X, 150, 'Places of the database: 20', o(1, 0, [], '4@forty'), { s: 'font-size:27px;font-weight:700' }) + H.places(X, Y, 10, P, 20, o(1, 0, ['1@twenty'], '4@forty')) + H.locks(X, Y, 10, P, k5, o(1, '@five', [], '4@forty'));
    s += part('<g class="own"><path d="M' + (X + 5 * P + 2) + ',316 v8 q0,8 8,8 H' + (X + 10 * P - 15) + ' q8,0 8,-8 v-8" fill="none" stroke="' + H.KEEP + '" stroke-width="3"/></g>' + mid(X + 7.5 * P - 2, 366, 'Kept for special users', 23, 650), KP(o(1, '@kept', [], '4@forty')));
    s += part('<g class="own"><path d="M' + (X + 2) + ',316 v8 q0,8 8,8 H' + (X + 5 * P - 15) + ' q8,0 8,-8 v-8" fill="none" stroke="#3F74C4" stroke-width="3"/></g>' + mid(X + 2.5 * P - 2, 366, '15 free', 23, 650), KP(o(2, '@fifteen', [], '4@forty'))) + '</g>';
    f15.forEach(function (q) { s += H.taken(X, Y, 10, P, 20, [q], o(q < 5 ? 2 : 3, q < 5 ? a + q * 300 : 100 + (q - 5) * 170, [], '4@forty')); });
    s += clock('20:00:03', o(2, '@script', [], '3@minutes')) + clock('20:02:28', o(3, '@minutes', [], '4@forty'));
    // forty places
    s += t.txt(X, 150, 'Places of the database: 40', o(4, '@forty'), { s: 'font-size:27px;font-weight:700' }) + H.places(X, Y, 10, P, 40, o(4, '@forty', ['4@forty', '5@thirty'])) + H.locks(X, Y, 10, P, z5, o(4, '@forty')) + clock('20:08', o(4, '@starts', [], '6@stops'));
    for (i = 0; i < 35; i++) s += H.taken(X, Y, 10, P, 40, [i], o(i < 4 ? 5 : 6, i < 4 ? L(5, '@too', 0) - 300 + i * 200 : 200 + (i - 4) * 110, []));
    s += clock('20:13:46', o(6, '@stops'));
    s += t.txt(X, 460, '35 free, 5 kept', o(5, '@thirty'), { s: 'font-size:24px;font-weight:650' });
    // the line of time: works, stops, works, stops
    var TX = function (sec) { return 96 + 568 * sec / 960; }, seg = function (a0, a1, ok, op) { return part('<rect class="own" x="' + TX(a0) + '" y="530" width="' + (TX(a1) - TX(a0) - 3) + '" height="46" rx="8" fill="' + (ok ? '#5FA37C' : '#D58B76') + '"/>' + (a1 - a0 > 200 ? mid((TX(a0) + TX(a1)) / 2, 561, ok ? 'orders saved' : 'no orders', 22, 700, '#fff') : ''), KP(op)); }, tm = function (sec, w, op, an) { return t.txt(TX(sec), 606, w, op, { a: an || 'middle', s: 'font-size:21px;font-weight:600' }); };
    s += seg(0, 148, 1, o(3, '@minutes', [], '7@higher')) + tm(0, '20:00', o(3, '@minutes', [], '7@higher'), 'start') + seg(148, 480, 0, o(3, '@lost', [], '7@higher')) + tm(148, '20:02', o(3, '@lost', [], '7@higher'), 'start') + seg(480, 826, 1, o(5, '@works', [], '7@higher')) + tm(480, '20:08', o(4, '@starts', [], '7@higher')) + seg(826, 960, 0, o(6, '@stops', [], '7@higher')) + tm(826, '20:13', o(6, '@stops', [], '7@higher'));
    // the two programs
    var RX = 724, RW = 460;
    s += k.duoI('report-py', RX, 96, RW, 'report.py', 'One place each 10 seconds', o(2, '@script', ['2@script', '5@script', '7@leak']), {}, o(2, '@ten')) + k.duoI('bookshop', RX, 210, RW, 'shop', 'One order each 5 seconds', o(3, '@first', ['3@order', '5@shop', '6@shop']), {}, o(3, '@first'));
    s += t.no(RX + RW - 32, 256, o(3, '@lost', [], '5@works')) + t.ok(RX + RW - 32, 256, o(5, '@works', [], '6@stops')) + t.no(RX + RW - 32, 256, o(6, '@stops'));
    s += M.box(RX, 324, RW, 96, mid(RX + RW / 2, 384, '15 x 10 s = 150 s = 2.5 minutes', 26), o(3, 0, ['3@half'], '6')) + M.box(RX, 324, RW, 96, mid(RX + RW / 2, 384, '35 x 10 s = 350 s, almost 6 minutes', 24), o(6, 0, ['6@seconds']));
    s += t.who('Sam', RX + 60, 566, 1.5, o(4, 0, ['4@sam'], '7@higher'), { pose: 'type' }, 0) + M.say(RX + 130, 470, RW - 130, ['Limit 20 becomes 40'], o(4, '@sets', ['4@limit'], '7@higher'), { fs: 25 }) + M.say(RX + 130, 540, RW - 130, ['New start of the database'], o(4, '@starts', ['4@starts'], '7@higher'), { fs: 25 });
    s += M.box(96, 500, 1088, 146, big(126, 560, 'A higher limit does not stop a leak', 32, 700) + text(126, 608, 'It only takes longer until all places are gone', { s: 'font-size:26px' }), o(7, '@higher', ['7@limit']), 'bad');
    return { s: s, dy: 0, go: M.levels('g5', [[0, [250, 130]], [2, [0, 0]]], 7) };
  };

  S[6] = function () {
    var s = '', X = 96, WW = 640, RX = 770, RW = 414, G = '5@next';
    s += '<g id="a6">' + M.box(X, 96, WW, 214, k.known('llm', X + 42, 138, 46) + big(X + 76, 146, 'The answer', 25) + text(X + 26, 206, 'The database has reached its connection limit.', { s: 'font-size:26px;font-weight:600' }) + text(X + 26, 262, 'Grant more connections ...', { s: 'font-size:26px;font-weight:600' }), o(0, 0, ['1@answer']));
    s += H.mark(X + 18, 172, k.tw2('The database has reached its connection limit.', 26, 600) + 16, 48, 'ok', o(1, '@reached')) + t.ok(X + WW - 34, 138, o(1, '@true')) + '</g>';
    s += M.ghost(X, 330, WW, 80, 'Who holds all the connections?', o(2, '@who', [], '3@command'), 1);
    s += t.txt(RX, 128, 'Only one half', o(2, '@half'), { s: 'font-size:32px;font-weight:700;fill:' + M.BAD }) + t.txt(RX, 168, 'What is full: yes', o(2, '@half'), { s: 'font-size:24px' }) + t.txt(RX, 202, 'Who fills it: no', o(2, '@half'), { s: 'font-size:24px' });
    s += part('<g class="obj">' + k.ink.portrait(RX + 42, 288, .84, 'Nina', 1, {}) + '</g>', KP(o(3, 0, ['3@colleague'], G))) + M.say(RX + 92, 236, RW - 92, ['Count the connections', 'of each program'], o(3, '@helped', ['3@colleague'], G), { head: 'A colleague' });
    s += M.box(X, 330, WW, 116, M.mono(X + 26, 366, 'program', 20, 500, '#5A6680') + M.mono(X + 300, 366, 'connections', 20, 500, '#5A6680') + '<path d="M' + (X + 26) + ',380 H' + (X + WW - 26) + '" stroke="#C3CDDD" stroke-width="1.600"/>', o(3, '@command', ['3@counts'])) + part(M.mono(X + 26, 424, 'report', 28, 700, '#8A5F22') + M.mono(X + 300, 424, '35', 28, 700, M.BAD), KP(o(4, '@thirty', ['4@script'])));
    s += k.duoI('report-py', X, 470, 310, 'report.py', 'running', o(4, 0, [], '4@stopped')) + part('<rect class="own" x="' + X + '" y="470" width="310" height="94" rx="10" fill="#DDE2EA" stroke="#B4BECF" stroke-width="1.600"/>' + k.known('report-py', X + 45, 517, 54, { c: '#9AA5B8' }) + big(X + 86, 509, 'report.py', 24, 650, '#5A6884') + big(X + 86, 543, 'stopped', 22, 500, '#5A6884'), KP(o(4, '@stopped')));
    s += k.duoI('bookshop', X + 330, 470, 310, 'shop', '20:15:11 saved', o(4, '@next', ['4@order'])) + t.ok(X + WW - 28, 496, o(4, '@saved'));
    // the next morning
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="230" width="' + (RW + 12) + '" height="422" rx="20"/><rect class="own" x="' + RX + '" y="236" width="' + RW + '" height="410" rx="16" fill="#EAF3FD" stroke="#A9C2E4" stroke-width="1.800"/><g class="own"><circle cx="' + (RX + RW - 56) + '" cy="292" r="26" fill="#F3C94F"/></g>' + big(RX + 26, 282, 'The next morning', 25), KP(o(5, '@next')));
    s += t.who('Sam', RX + 80, 470, 1.7, o(5, '@sam', ['5@sam', '6@wants']), { pose: 'carry' }, 0) + M.say(RX + 160, 330, RW - 184, ['An answer in', 'some seconds'], o(5, '@seconds', ['5@seconds']), {});
    s += M.box(RX + 20, 532, RW - 40, 46, mid(RX + RW / 2, 563, 'What did it read?', 24), o(6, '@what', ['6@read']), 'blue') + M.box(RX + 20, 588, RW - 40, 46, mid(RX + RW / 2, 619, 'What did it not read?', 24), o(6, '@what#2', ['6@read#2']), 'sand');
    s += t.txt(X, 616, 'So: keep the assistant, and find out what it saw', o(6, 0, []), { s: 'font-size:25px;font-weight:650' });
    return { s: s, dy: 0, go: M.levels('a6', [[0, [224, 140]], [2, [0, 0]]], 6) };
  };
})();
