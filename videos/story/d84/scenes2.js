/* Steps 6 to 10: the shop glues its question together, one mark too many, UNION, the strange word piece by piece, and the name of the hole. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY, V = k.V84, C = V.C, DIR = 'nailbox-search', A = "SELECT name, price FROM tool WHERE kind = '";
  // one piece alone comes to the glued line: id moves by [dx, 0] to its place
  var glue = function (ids, n, mv, at, w, gap) { ids.forEach(function (id, i) { var a = [i * gap, 0]; if (n === at && mv) { var u = L(at, w, 0); V.go(id, mv, [[0, a], [u, a], [u + 700, [0, 0]]]); } else V.go(id, false, [[0, n < at ? a : [0, 0]]]); }); };

  S[6] = function () {
    var s = '', E = V.ide(96, 96, 1088, 176, 'shop/search.py', { on: 0, now: [] }), Z = 27, X = 96, Y = 348, G = 46, P = [[A, 'shop'], ['hammer', 'vis'], ["'", 'shop']], xs = V.lx(X, P, Z), a = V.w(A, Z), h = V.w('hammer', Z), dr = V.w('drill', Z), H = 58;
    s += E.s + [6, 7, 8].map(function (n, i) { return E.l(i, n, V.SRC[n], { on: 0, now: n === 7 ? ['1@program', '2@line', '5@line'] : [] }); }).join('');
    var ty = E.y(1), cx = function (i, n) { return 96 + 12 + 58 + (i + n / 2) * 12; };
    s += V.g('a6', V.q(0, xs[0], Y, A, 'shop', { on: 2, now: ['2@first'], wait: '@first' }, { z: Z, h: H })) + V.g('b6', V.q(0, xs[1], Y, 'hammer', 'vis', { on: 2, off: '4@drill', now: ['2@search', '4@hammer'], wait: '@search' }, { z: Z, h: H }) + V.q(0, xs[1], Y, 'drill', 'vis', { on: 4, off: 5, now: ['4@drill'], wait: '@drill' }, { z: Z, h: H }) + V.q(0, xs[1], Y, 'hammer', 'vis', { on: 5, now: ['6@middle'], wait: 0 }, { z: Z, h: H })) + V.g('c6', V.g('d6', V.q(0, xs[2], Y, "'", 'shop', { on: 2, now: ['2@last'], wait: '@last' }, { z: Z, h: H })));
    // the plus sign between two pieces
    [xs[1] + G / 2, xs[2] + G * 1.5].forEach(function (x) { s += V.ctx(x, Y + 40, '+', { on: 2, off: '3@glues', wait: x > xs[2] ? '@last' : '@search' }, 34, '#1F3F86', 700); });
    s += part(text(xs[0] + a / 2, Y - 18, 'First piece', V.mid(23, C.shop[2])), KP({ on: 2, off: 3, wait: '@first' })) + part(text(xs[1] + h / 2 + G, Y - 18, 'Search word', V.mid(23, C.vis[2])), KP({ on: 2, off: 3, wait: '@search' })) + part(text(1184, Y - 18, 'End mark', { a: 'end', s: 'font-size:23px;font-weight:650;fill:' + C.shop[2] }), KP({ on: 2, off: 3, wait: '@last' }));
    s += V.ctx(640, Y - 20, 'One long text', { on: 3, off: 4, wait: '@long' }, 27);
    s += part(text(96, 318, 'The question of this search', V.fz(24)), KP({ on: 4, now: [], wait: 0 }));
    s += k.duoI('source', 340, 330, 600, 'The program makes the question', 'A new one for each search', { on: 1, off: 2, now: ['1@makes'], wait: '@program' }, {}, { on: 1, off: 2, wait: '@each' });
    // two customers
    [['hammer', '@hammer', 'claw hammer, rubber hammer'], ['drill', '@drill', 'hand drill']].forEach(function (q, i) { var x = 96 + i * 554; s += V.sheet(x, 460, 534, 128, k.known('person', x + 46, 524, 56, { c: '#7456A8' }) + text(x + 92, 502, 'A customer types', V.fz(23, '#4A5670', 600)) + V.mo(x + 290, 502, q[0], 25, C.vis[2], 0, 700) + text(x + 92, 548, 'He gets: ' + q[2], V.fz(23)), { on: 4, off: 5, now: ['4' + q[1]], wait: q[1] }); });
    s += k.duoI('commit', 96, 470, 534, 'One year ago: a small change', 'It worked, and the tests were green', { on: 5, off: 6, now: ['5@year'], wait: '@year' }, {}, { on: 5, off: 6, wait: '@worked' }) + k.duoI('find', 650, 470, 534, 'Since then', 'Nobody looked at this line again', { on: 5, off: 6, now: ['5@nobody'], wait: '@nobody' });
    s += V.br(xs[0], Y + H + 14, a, 'The shop wrote this', 'cmd', { on: 6, wait: '@look' }, 26) + V.br(xs[1], Y + H + 14, h, '', 'text', { on: 6, wait: '@outside' }, 26);
    s += t.ar('M' + (xs[1] + h / 2) + ',552 V' + (Y + H + 46), [xs[1] + h / 2, Y + H + 34], { on: 6, now: [], wait: '@outside' }, '#7456A8', { a: -90 }) + V.pill(xs[1] + h / 2 - 110, 582, 'From outside: a visitor wrote this', 'vis', { on: 6, now: ['6@outside'], wait: '@outside' }, 26);
    return { s: s, dy: 0, go: V.each(6, function (n, mv) { glue(['a6', 'b6', 'c6'], n, mv, 3, '@glues', G); var sh = [dr - h, 0]; if (n === 4 && mv) { var u = L(4, '@drill', 0); V.go('d6', mv, [[0, [0, 0]], [u, [0, 0]], [u + 240, sh]]); } else V.go('d6', false, [[0, n === 4 ? sh : [0, 0]]]); }) };
  };

  S[7] = function () {
    k.dir = DIR; var s = '', Z = 26, X = 104, Y = 316, W = "carpenter's hammer", P = [[A, 'shop'], [W, 'vis'], ["'", 'shop']], xs = V.lx(X, P, Z), H = 58, G = 14, ch = Z * .6, cut = xs[1] + 12 + 10 * ch, e0 = xs[1] + 12, end = xs[2] + V.w("'", Z), m1 = xs[0] + 12 + (A.length - .5) * ch, m2 = cut - ch / 2;
    s += V.site(96, 96, 560, 172, { on: 1, now: [], wait: 0 }, { head: 0 }) + V.word(96, 96, 560, W, { on: 1, now: ['1@mark'], wait: '@carpenters' }, { head: 0 });
    s += part(k.known('person', 726, 150, 68, { c: '#7456A8' }) + text(776, 144, 'A harmless customer', V.fz(27)) + text(776, 180, 'needs a hammer for a carpenter', V.fz(23, '#4A5670', 500)), KP({ on: 1, now: [], wait: '@customer' }));
    ['a7', 'b7', 'c7'].forEach(function (id, i) { s += V.g(id, V.q(0, xs[i], Y, P[i][0], P[i][1], { on: 2, now: ['2@glues'], wait: 0 }, { z: Z, h: H })); });
    // the database reads from the left to the right
    s += part('<g id="r7" class="own"><path d="M0,' + (Y - 12) + ' V' + (Y + H + 12) + '" stroke="#3F7C86" stroke-width="5" stroke-linecap="round"/><path d="M-11,' + (Y - 26) + ' h22 l-11,15 z" fill="#3F7C86"/></g>', KP({ on: 3, off: '4@stands', now: [], wait: '@reads' })) + V.ltx(104, Y - 26, 'The database reads', { on: 3, wait: '@reads' }, 23, '#2B5F68');
    s += k.ring(m1 - 9, Y + 9, 18, H - 18, 6, { on: 3, off: 4, wait: L(3, '@reads', 0) + 900 }) + k.ring(m2 - 9, Y + 9, 18, H - 18, 6, { on: 3, off: '4@stands', wait: '@second' });
    s += V.br(xs[0], Y + H + 14, A.length * ch + 10, 'Commands', 'cmd', { on: 4, wait: 0 }, 25) + V.br(e0 - 4, Y + H + 14, 9 * ch + 4, 'Text', 'text', { on: 4, wait: '@only' }, 25) + V.br(cut + 1, Y + H + 14, end - cut - 4, 'Commands', 'bad', { on: 4, wait: '@outside' }, 25);
    s += part('<rect class="own" x="' + (cut - 1) + '" y="' + (Y + 5) + '" width="' + (end - cut - 6) + '" height="' + (H - 10) + '" rx="8" fill="#B4553F" fill-opacity=".20" stroke="#B4553F" stroke-width="3"/>', KP({ on: 4, now: [], wait: '@letter' }));
    // the answer: the log and the page
    var T = V.tt(96, 478, 640, 162, 'Terminal 2: the shop', { on: 5, off: 7, wait: 0 }, 38, 76); s += T.s + T.l(0, 'OperationalError: near "' + V.rd('s') + '": syntax error', { on: 5, off: 7, now: ['5@know'], wait: '@know' }) + T.l(1, V.rd('500') + " /?q=carpenter's hammer", { on: 5, off: 7, now: ['5@error'], wait: '@error' }, 1);
    s += V.res(96, 96, 0, 'The shop has a problem.', { on: 5, now: [], wait: '@error' }, 'bad', { head: 0 }).replace(/y="194"/, 'y="194"');
    s += k.duo(754, 512, 430, 'He did nothing wrong', 'His word was read as a command', { on: 6, off: 7, now: ['6@nothing'], wait: '@nothing' }, '#7456A8', 0, { on: 6, off: 7, wait: '@read' });
    s += V.hole(560, 500, 624, 110, 'What if a real command stands here?', { on: 7, now: ['7@command'], wait: '@real' }, 29) + t.ar('M' + ((cut + end) / 2) + ',490 V462', [(cut + end) / 2, 448], { on: 7, now: [], wait: '@there' }, '#7456A8', { a: -90 });
    return { s: s, dy: 0, go: V.each(7, function (n, mv) { if (n === 2 && mv) { var u = L(2, '@glues', 0); ['a7', 'b7', 'c7'].forEach(function (id, i) { V.go(id, mv, [[0, [(i - 1) * 40, 0]], [u, [(i - 1) * 40, 0]], [u + 700, [0, 0]]]); }); } else ['a7', 'b7', 'c7'].forEach(function (id) { V.go(id, false, [[0, [0, 0]]]); });
      if (n === 3 && mv) { var a = L(3, '@reads', 0), b = Math.max(a + 900, L(3, '@second', 0)); V.go('r7', mv, [[0, [xs[0], 0]], [a, [xs[0], 0]], [b, [cut, 0]]]); } else V.go('r7', false, [[0, [n < 3 ? xs[0] : cut, 0]]]); }) };
  };

  S[8] = function () {
    var s = '', Z = 23, Q1 = "SELECT name, price FROM tool WHERE kind = 'hammer'", Q2 = 'SELECT code, value FROM voucher', X = 96, RX = 852, RW = 332, RH = 44, Y1 = 150, Y2 = 400, i, ch = Z * .6;
    s += V.q(0, X, Y1, Q1, 'shop', { on: 2, now: ['2@two', '3@first'], wait: '@two' }, { z: Z, h: 56 }) + V.q(0, X, Y2, Q2, 'shop', { on: 2, now: ['2@two', '3@second'], wait: '@two+300' }, { z: Z, h: 56 });
    s += V.ltx(X, Y1 - 18, 'Question 1', { on: 2, wait: '@two' }, 23, '#4A5670') + V.ltx(X, Y2 - 18, 'Question 2', { on: 2, wait: '@two+300' }, 23, '#4A5670');
    s += V.hole(330, 230, 620, 130, 'One more word of SQL', { on: 1, off: 2, now: ['1@word'], wait: '@word' }, 34);
    // the empty list that a person wants, then the rows of the two answers
    var LY = 158, slot = function (j) { return LY + 58 + j * 50; }, R = [['BIRCH', '50', 2], ['MAPLE', '50', 2], ['OAK', '50', 2], ['claw hammer', '19.5', 1], ['rubber hammer', '14.0', 1]], from = function (j) { return j > 2 ? Y1 + 6 + (j - 3) * 50 : Y2 - 44 + j * 50; };
    s += V.hole(RX - 14, LY, RW + 28, 322, '', { on: 2, off: 3, wait: '@list' }) + V.ctx(RX + RW / 2, LY + 40, 'One list', { on: 2, off: 3, wait: '@list' }, 25);
    s += V.sheet(RX - 14, LY, RW + 28, 322, text(RX + RW / 2, LY + 38, 'One list: five rows', V.mid(25)), { on: 4, now: ['4@list'], wait: '@union' });
    R.forEach(function (r, j) { s += V.g('w8' + j, part('<rect class="own" x="' + RX + '" y="0" width="' + RW + '" height="' + RH + '" rx="9" fill="' + (r[2] === 1 ? '#E9F0FB' : '#EDF5F6') + '" stroke="' + (r[2] === 1 ? '#8DA3C4' : '#7FB0B7') + '" stroke-width="1.700"/>' + text(RX + 16, 30, r[0], V.fz(23)) + text(RX + RW - 16, 30, r[1], { a: 'end', s: 'font-size:23px;font-weight:500' }), KP({ on: 3, now: [], wait: r[2] === 1 ? '@two' : '@three' }))); });
    s += t.ar('M' + (X + V.w(Q1, Z) + 10) + ',' + (Y1 + 28) + ' H' + (RX - 30), [RX - 18, Y1 + 28], { on: 3, off: 4, now: [], wait: '@first' }, NAVY) + t.ar('M' + (X + V.w(Q2, Z) + 10) + ',' + (Y2 + 28) + ' H' + (RX - 30), [RX - 18, Y2 + 28], { on: 3, off: 4, now: [], wait: '@second' }, NAVY);
    s += V.q(0, X, 274, 'UNION', 'shop', { on: 4, now: ['4@union', '6@union'], wait: '@union' }, { z: 32, h: 66 }) + V.ltx(X + 160, 316, 'joins the two answers', { on: 4, wait: '@joins' }, 26);
    // the condition: the same number of columns
    var ring = function (y, a, n, w) { return k.ring(X + 12 + a * ch - 3, y + 9, n * ch + 6, 38, 7, { on: 5, off: 6, wait: w }); }; s += ring(Y1, 7, 11, '@columns') + ring(Y2, 7, 11, '@columns+300');
    s += V.pill(X + 12 + 12.5 * ch, Y1 + 84, '2 columns', 0, { on: 5, off: 6, now: [], wait: '@two' }) + V.pill(X + 12 + 12.5 * ch, Y2 + 84, '2 columns', 0, { on: 5, off: 6, now: [], wait: '@two+200' });
    s += k.duoI('database', X, 530, 700, 'A normal word of SQL', 'For example: the orders of this year and of last year', { on: 6, now: ['6@normal'], wait: '@normal' }, {}, { on: 6, wait: '@example' });
    return { s: s, dy: 0, go: V.each(6, function (n, mv) { R.forEach(function (_, j) { var a = [0, from(j)], b = [0, slot(j)]; if (n === 4 && mv) { var u = L(4, '@joins', 0); V.go('w8' + j, mv, [[0, a], [u, a], [u + 900, b]]); } else V.go('w8' + j, false, [[0, n < 4 ? a : b]]); }); }) };
  };

  S[9] = function () {
    k.dir = DIR; var s = '', Z = 34, ch = Z * .6, W = V.STRANGE, X = 640 - V.w(W, Z) / 2, Y = 108, H = 74, x = function (i) { return X + 12 + i * ch; }, z = 21;
    var top = V.q(0, X, Y, W, 'grey', { on: 1, now: [], wait: 0 }, { z: Z, h: H });
    // the four pieces light up
    [[0, 6, 'The text', 1, '@hammer', 0], [6, 7, 'Ends the text', 1, '@quote', '2@ends'], [8, 45, 'A second question', 2, '@command', '3@second'], [46, 48, 'Ignore the rest', 4, '@dashes', '4@ignore']].forEach(function (p, i) { var a = x(p[0]) - 3, w = (p[1] - p[0]) * ch + 6, mx = i === 1 ? a + w / 2 + 42 : i === 3 ? a + w / 2 - 50 : i === 0 ? a + w / 2 - 12 : a + w / 2 + 30, nt = p[5] || '1@hammer';
      top += part('<rect class="own" x="' + a + '" y="' + (Y + 10) + '" width="' + w + '" height="' + (H - 20) + '" rx="8" fill="' + C.vis[0] + '" stroke="' + C.vis[1] + '" stroke-width="2.400"/>' + V.mo(x(p[0]), Y + H / 2 + Z * .35, i === 3 ? V.dd : W.slice(p[0], p[1]), Z, C.vis[2]), KP({ on: p[3], now: [], wait: p[4] }));
      top += part('<path class="own" d="M' + (a + w / 2) + ',' + (Y + H + 4) + ' V' + (Y + H + 18) + '" stroke="' + C.vis[1] + '" stroke-width="3" stroke-linecap="round"/>' + text(mx, Y + H + 44, p[2], V.mid(23, C.vis[2])), KP({ on: +nt.split('@')[0], now: [], wait: '@' + nt.split('@')[1] })); });
    s += V.g('u9', top);
    // the glued question in two lines: the last mark is ignored
    var P1 = [["... WHERE kind = '", 'shop'], [W, 'vis'], ["'", 'shop']], X1 = 640 - V.lw(P1, 24) / 2, xe = V.lx(X1, P1, 24); s += V.line(0, X1, 268, P1, { on: 4, now: ['4@last'], wait: '@rest' }, { z: 24, h: 54 }) + part('<path class="own" d="M' + (xe[2] + 5) + ',295 h' + (V.w("'", 24) - 10) + '" stroke="#8E3A26" stroke-width="4" stroke-linecap="round"/>', KP({ on: 4, now: [], wait: '@last' }));
    s += V.pill(xe[2] - 6, 352, 'Ignored: no error', 0, { on: 4, off: 5, now: [], wait: '@error' });
    // the page, with the codes first, and the log
    s += V.site(96, 344, 752, 300, { on: 5, now: [], wait: 0 }, { head: 0 }) + V.word(96, 344, 752, W, { on: 5, now: ['5@types'], wait: '@types' }, { head: 0 });
    ['BIRCH, 50 euros', 'MAPLE, 50 euros', 'OAK, 50 euros', 'claw hammer, 19.5 euros', 'rubber hammer, 14.0 euros'].forEach(function (r, i) { s += V.res(96, 344, i, r, { on: 5, now: [i < 3 ? '5@three' : '5@two'], wait: L(5, i < 3 ? '@three' : '@two', 0) + (i < 3 ? i * 140 : (i - 3) * 140) }, i < 3 ? 'bad' : 0, { head: 0 }); });
    var T = V.tt(868, 344, 316, 176, 'Log of the shop', { on: 6, wait: 0 }, 32, 72); s += T.s + T.l(0, V.gd('200') + " /?q=hammer' UNION", { on: 6, now: ['6@hundred'], wait: '@says' }) + T.l(1, 'SELECT code, value FROM', { on: 6, now: ['6@hundred'], wait: '@says' }) + T.l(2, 'voucher ' + V.dd, { on: 6, now: ['6@hundred'], wait: '@says' });
    s += k.duo(868, 544, 316, 'The table name?', 'A guess, or a question', { on: 7, now: ['7@name'], wait: '@name' }, '#7456A8', 0, { on: 7, wait: '@guess' });
    return { s: s, dy: 0, go: V.each(7, function (n, mv) { var A = [0, 150], O = [0, 0]; if (n === 4 && mv) { var u = L(4, '@ignore', 0); V.go('u9', mv, [[0, A], [u, A], [u + 700, O]]); } else V.go('u9', false, [[0, n < 4 ? A : O]]); }) };
  };

  S[10] = function () {
    var s = '', Z = 24, H = 58, Y = 250, P = [["kind = '", 'shop'], [V.STRANGE, 'vis'], ["'", 'shop']], X = 640 - V.lw(P, Z) / 2, xs = V.lx(X, P, Z), ch = Z * .6, cut = xs[1] + 12 + 7 * ch, end = xs[2] + V.w("'", Z), nm = 'SQL injection';
    s += V.ctx(640, 150, nm, { on: 1, wait: '@called' }, 58, '#1F3F86', 700) + V.ctx(640, 196, 'A command of a stranger in the question of the shop', { on: 1, wait: '@called' }, 25, '#4A5670', 500);
    s += V.line(0, X, Y, P, { on: 1, off: 3, now: ['1@stranger', '2@line'], wait: 0 }, { z: Z, h: H });
    s += V.br(xs[1] + 8, Y + H + 12, cut - xs[1] - 8, 'Text', 'text', { on: 1, off: 3, wait: '@puts' }, 25) + V.br(cut + 2, Y + H + 12, end - cut - 2, 'Command', 'bad', { on: 1, off: 3, wait: '@command' }, 25);
    s += V.legend(350, 420, { on: 2, off: 3, now: ['2@command'], wait: '@command' }, { on: 2, off: 3, now: ['2@text'], wait: '@text' }) + V.pill(640, 490, 'Two writers, one line', 'bad', { on: 2, off: 3, now: ['2@glued'], wait: '@glued' }, 28);
    // what the database gets: one line with no colours
    var full = "kind = '" + V.STRANGE + "'"; s += V.q(0, 640 - V.w(full, Z) / 2, Y, full, 'grey', { on: 3, off: 5, now: ['3@line'], wait: 0 }, { z: Z, h: H }) + part(V.cyl(560, 360, 160, 130, '', '', ''), KP({ on: 3, off: 5, now: [], wait: 0 })) + t.ar('M640,318 V340', [640, 352], { on: 3, off: 5, now: [], wait: '@gets' }, NAVY, { a: 90 }) + V.ltx(744, 408, 'It sees one line,', { on: 3, off: 5, wait: '@see' }, 26) + V.ltx(744, 458, 'and no colours', { on: 3, off: 5, wait: '@wrote' }, 26);
    s += V.pill(390, 540, 'It can change the prices', 'bad', { on: 4, off: 5, now: ['4@change'], wait: '@change' }, 26) + V.pill(890, 540, 'It can delete a table', 'bad', { on: 4, off: 5, now: ['4@delete'], wait: '@delete' }, 26) + V.ctx(640, 594, 'With some databases', { on: 4, off: 5, wait: '@some' }, 24, '#4A5670', 500);
    // the same border in the shell
    s += V.line(0, X, Y, P, { on: 5, now: [], wait: 0 }, { z: Z, h: H }) + V.ltx(X, Y - 14, 'A question to a database', { on: 5, wait: 0 }, 22, '#4A5670').replace(/(<text[^>]*>)A question/, '$1A question');
    var Q = [['wc -c ', 'shop'], ['photo.jpg; echo I am a command', 'vis']], q0 = X, qs = V.lx(q0, Q, Z), Y2 = 452, c2 = qs[1] + 12 + 9 * ch; s += V.line(0, q0, Y2, Q, { on: 5, now: ['5@file'], wait: '@example' }, { z: Z, h: H }) + V.ltx(X, Y2 - 14, 'A command in the shell, with a file name', { on: 5, wait: '@example' }, 22, '#4A5670');
    s += V.br(qs[1] + 8, Y2 + H + 12, c2 - qs[1] - 8, 'File name', 'text', { on: 5, off: 6, wait: '@name' }, 25) + V.br(c2 + 2, Y2 + H + 12, qs[1] + V.w(Q[1][0], Z) - c2 - 4, 'Command', 'bad', { on: 5, off: 6, wait: '@goes' }, 25);
    [[cut, Y], [c2, Y2]].forEach(function (q, i) { s += part('<path class="own" d="M' + q[0] + ',' + (q[1] - 8) + ' V' + (q[1] + H + 30) + '" stroke="#2F6FD8" stroke-width="7" stroke-linecap="round"/>', KP({ on: 6, now: [], wait: '@border' })) + V.pill(Math.max(q[0], X + 100), q[1] + H + 50, 'The border', 'shop', { on: 6, now: ['6@border'], wait: '@border' }, 23); });
    s += V.ltx(700, Y2 + H + 60, 'No text from outside crosses it', { on: 6, wait: '@cross' }, 27);
    return { s: s, dy: 24 };
  };
})();
