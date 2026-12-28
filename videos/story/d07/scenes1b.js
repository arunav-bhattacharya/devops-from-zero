/* Steps 2 and 3: what broke. A very small shop keeps its orders in one file, two programs save at one moment, and the order of Ben is gone (step 2). One program keeps the list, answers a question, and gets its name: a database (step 3).
   The three orders are the same in both steps: Ann, Ben, Cem. The run: redo/brief/runs/d07/ground.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D7, o = D.o, part = k.part, text = k.text, L = k.when, KP = t.KP, X = 96, W = 1088, NAVY = k.NAVY, i;
  var R = { ann: ['Ann', 'The Last Tram', 'paid'], ben: ['Ben', 'Small Boats', 'not paid'], cem: ['Cem', 'A Map of Rain', 'paid'] };
  // one order as a line of the list. (x, y) = the middle of its left edge, 44 high
  var row = function (x, y, w, r, c) { return '<rect class="own" x="' + x + '" y="' + (y - 22) + '" width="' + w + '" height="44" rx="8" fill="' + (c || '#EAF0FA') + '" stroke="#A9B9D6" stroke-width="1.600"/>' + text(x + 16, y + 8, r[0], { s: 'font-size:23px;font-weight:700' }) + text(x + w * .235, y + 8, r[1], { s: 'font-size:22px;font-weight:600' }) + text(x + w - 16, y + 8, r[2], { a: 'end', s: 'font-size:22px;font-weight:650;fill:' + (r[2] === 'paid' ? '#46536C' : D.BLUE) }); };
  var slots = function (x, y, w, n) { return Array.from({ length: n }, function (_, i) { return D.box(x, y + i * 52 - 22, w, 44, '#F8FAFD', '#B9C5D9', 8, 1); }).join(''); };

  // step 2: one file, two programs
  S[2] = function () {
    var s = '', T = {}, FX = 300, FW = 680, fy = 188, P = [X, 652], PW = 532, py = 372, U6 = { off: 6 }, sy = function (i) { return fy + i * 52; }, qy = function (i) { return py + 100 + i * 52; };
    s += t.txt(640, 170, 'What broke tonight?', o(1, 0, { off: 2 }), D.mid(52, D.BLUE, 700)) + part(k.known('bookshop', 640, 350, 170) + text(640, 494, 'A very small shop', D.mid(38, 0, 700)), KP(o(1, '@small', { off: 2 })));
    // the file of the shop
    s += D.card(FX, 92, FW, 236, k.fileSign(FX + 34, 124, 40) + D.mono(FX + 64, 132, 'orders.csv', 23, 0, 0, 700) + text(FX + FW - 20, 132, 'One line for each order', { a: 'end', c: 'k', s: 'font-size:22px' }) + slots(FX + 20, sy(0), FW - 40, 3), o(2, '@file', { now: ['2@file'] }));
    s += part(row(FX + 20, sy(0), FW - 40, R.ann), KP(o(2, '@ann')));
    // two programs, each with its own copy
    [['browser', 'The website', 'Ben buys', '@ben'], ['phone', 'The app', 'Cem buys', '@cem']].forEach(function (q, i) { var x = P[i], on = o(3, q[3], { off: 6, now: [i ? '5@second' : '4@first'] });
      s += D.card(x, py, PW, 262, k.known(q[0], x + 44, py + 40, 48) + text(x + 80, py + 48, q[1], { s: 'font-size:26px;font-weight:700' }) + text(x + PW - 20, py + 48, q[2], { a: 'end', s: 'font-size:24px;font-weight:650;fill:' + D.BLUE }), on);
      s += part(slots(x + 20, qy(0), PW - 40, 3) + row(x + 20, qy(0), PW - 40, R.ann), KP(o(3, L(3, '@open', 0) + i * 160, U6))) + t.ar('M' + (x + 266) + ',332 V354', [x + 266, 366], o(3, L(3, '@open', 0) + i * 160, { off: 4 }), NAVY, { a: 90, w: 4, k: 1.3 }); });
    s += part('<rect class="own" x="' + (P[1] + 14) + '" y="' + (qy(0) - 28) + '" width="' + (PW - 28) + '" height="56" rx="11" fill="none" stroke="#2F6FD8" stroke-width="3.400"/>', KP(o(5, '@old', { off: '5@adds' }))) + t.txt(P[1] + PW / 2, qy(2) + 8, 'The old text: only Ann', o(5, '@old', { off: '5@adds' }), D.mid(25, D.BLUE, 700));
    // Ben goes in, and Cem goes over him
    s += part(row(P[0] + 20, qy(1), PW - 40, R.ben), KP(o(4, '@adds', U6))) + part(row(P[1] + 20, qy(1), PW - 40, R.cem), KP(o(5, '@adds', U6)));
    s += D.mv('bn2', row(-320, 0, FW - 40, R.ben, '#E3F1EA'), { on: 4, off: '5@saves+500' }) + D.mv('cm2', row(-320, 0, FW - 40, R.cem, '#E3F1EA'), { on: 5 });
    T.bn2 = [[P[0] + 266, qy(1), 0], [4, '@saves', { o: 1 }, 140], [4, '@saves', { x: FX + 340, y: sy(1) }, 700]]; T.cm2 = [[P[1] + 266, qy(1), 0], [5, '@saves', { o: 1 }, 140], [5, '@saves', { x: FX + 340, y: sy(1) }, 700]];
    s += part(D.box(FX + 20, sy(2) - 22, FW - 40, 44, '#FBEAE4', '#B4553F', 8, 1) + text(FX + 340, sy(2) + 8, 'Ben is not in the file', D.mid(24, D.CLAY, 700)), KP(o(5, '@gone')));
    // nobody sees it
    s += D.card(P[0], py + 30, PW, 180, k.known('log', P[0] + 82, py + 120, 88) + text(P[0] + 152, py + 112, 'No error', { s: 'font-size:36px;font-weight:700' }) + text(P[0] + 152, py + 152, 'in the two programs', { c: 'k', s: 'font-size:25px' }), o(6, '@error', { now: ['6@error'] }));
    s += D.card(P[1], py + 30, PW, 180, D.signSvg(P[1] + 82, py + 120, 1, 2.6) + text(P[1] + 152, py + 112, 'One order is lost', { s: 'font-size:36px;font-weight:700;fill:' + D.CLAY }), o(6, '@lost', { now: ['6@lost'] }), 1) + t.txt(P[1] + 152, py + 152, 'And nobody knows it', o(6, '@nobody'), { c: 'k', s: 'font-size:25px' });
    return { s: s, dy: 0, go: D.go(6, T) };
  };

  // step 3: one program keeps the list
  S[3] = function () {
    var s = '', T = {}, AW = 250, LX = 704, LW = 480, ly = 172, cx = 500, sy = function (i) { return ly + i * 54; }, U6 = { off: 6 }, BY = 404, BH = 236, app = function (y, n, name, oo) { return D.card(X, y, AW, 104, k.known(n, X + 52, y + 52, 64) + text(X + 98, y + 61, name, { s: 'font-size:25px;font-weight:700' }), oo); };
    s += app(92, 'browser', 'The website', o(0, 0, { now: ['1@others'] })) + app(258, 'phone', 'The app', o(0, 0, { now: ['1@others'] }));
    s += D.card(LX, 92, LW, 270, '', o(0, 0, { now: ['5@table'] })) + t.txt(LX + 20, 130, 'The list', o(0, 0, { off: '5@table' }), D.left(25, 0, 700)) + t.txt(LX + 20, 130, 'The table orders', o(5, '@table'), D.left(25, D.BLUE, 700));
    s += part(slots(LX + 20, sy(0), LW - 40, 3) + row(LX + 20, sy(0), LW - 40, R.ann), KP(o(0, 0, U6)));
    // the program in the middle
    s += D.card(cx - 92, 128, 184, 198, k.known('source', cx, 200, 92) + text(cx, 292, 'One program', D.mid(24, 0, 700)), o(1, '@program', { off: '4@database', now: ['1@write'] })) + D.card(cx - 92, 128, 184, 198, k.known('database', cx, 200, 92) + text(cx, 292, 'Database', D.mid(26, D.BLUE, 700)), o(4, '@database', { off: '7@broke', now: ['4@keeps'] }));
    s += t.ar('M352,144 H376 V186 H388', [400, 186], o(1, '@ask'), NAVY, { w: 4, k: 1.3 }) + t.ar('M352,310 H376 V268 H388', [400, 268], o(1, '@ask'), NAVY, { w: 4, k: 1.3 }) + t.ar('M598,227 H680', [694, 227], o(1, '@write', { off: '7@broke' }), '#3F8F5F', { w: 5, k: 1.5 });
    // two orders, one after the other
    [['bn3', R.ben, 144, '@ben', 1], ['cm3', R.cem, 310, '@cem', 2]].forEach(function (q) { s += D.mv(q[0], row(-(LW - 40) / 2, 0, LW - 40, q[1], '#E3F1EA'), { on: 2, off: 6 }); T[q[0]] = [[LX + LW / 2, sy(q[4]) + 40, 0], [2, q[3], { o: 1 }, 200, 500], [2, q[3], { y: sy(q[4]) }, 420, 500]]; });
    [[144, 186, '@ben', 'Ben'], [310, 268, '@cem', 'Cem']].forEach(function (q, i) { var id = 'tk3' + i, c = '<rect class="own" x="-38" y="-21" width="76" height="42" rx="10" fill="' + k.twoTone('#3F8F5F') + '"/>' + text(0, 8, q[3], { a: 'middle', s: 'font-size:22px;font-weight:700;fill:#fff' }); s += D.mv(id, c, { on: 2, off: 3 }); T[id] = [[300, q[0] + (i ? 38 : -38), 0], [2, q[2], { o: 1 }, 120, -260], [2, q[2], { x: cx, y: q[1] }, 480], [2, q[2], { o: 0 }, 140]]; });
    s += t.txt(640, 520, 'Three orders came, three are there', o(2, '@nobody', { off: 3 }), D.mid(42, D.OK, 700));
    // a question and its answer
    s += D.card(X, BY, 532, BH, text(X + 30, BY + 50, 'The question', { c: 'k', s: 'font-size:24px' }) + text(X + 30, BY + 128, 'Which order', { s: 'font-size:42px;font-weight:700' }) + text(X + 30, BY + 182, 'is not paid?', { s: 'font-size:42px;font-weight:700' }), o(3, '@which', { off: 4, now: ['3@which'] }));
    s += D.card(652, BY, 532, BH, text(682, BY + 50, 'The answer', { c: 'k', s: 'font-size:24px' }) + text(682, BY + 128, 'Ben', { s: 'font-size:42px;font-weight:700;fill:' + D.OK }) + text(682, BY + 182, 'Small Boats, not paid', { s: 'font-size:32px;font-weight:700' }), o(3, '@says', { off: 4, now: ['3@ben'] }));
    for (i = 0; i < 3; i++) s += part('<rect class="own" x="' + (LX + LW - 136) + '" y="' + (sy(i) - 26) + '" width="122" height="52" rx="11" fill="none" stroke="' + (i === 1 ? '#3F8F5F' : '#2F6FD8') + '" stroke-width="3.400"/>', KP(o(3, L(3, '@looks', 0) + i * 260, { off: 4 })));
    // the names
    s += t.txt(640, 476, 'Database', o(4, '@database', { off: 5 }), D.mid(70, D.BLUE, 700)) + k.duoI('document', X, 520, 532, 'Keeps lists', 'It alone writes them', o(4, '@keeps', { off: 5, now: ['4@lists'] }), { c: 'k' }) + k.duoI('find', 652, 520, 532, 'Answers questions', 'About these lists', o(4, '@answers', { off: 5, now: ['4@questions'] }), { c: 'k' });
    s += D.card(X, 420, 532, 200, text(X + 32, 498, 'Table', { s: 'font-size:52px;font-weight:700;fill:#1F4FA8' }) + text(X + 32, 556, 'One list in the database', { s: 'font-size:28px;font-weight:600' }), o(5, '@table', { off: 6, now: [] })) + D.card(652, 420, 532, 200, text(684, 498, 'Row', { s: 'font-size:52px;font-weight:700;fill:#1F4FA8' }) + text(684, 556, 'One order in the table', { s: 'font-size:28px;font-weight:600' }), o(5, '@row', { off: 6, now: [] })) + part('<rect class="own" x="' + (LX + 12) + '" y="' + (sy(1) - 28) + '" width="' + (LW - 24) + '" height="56" rx="11" fill="none" stroke="#2F6FD8" stroke-width="3.600"/>', KP(o(5, '@row', U6)));
    // the table of Bookshop
    s += part('<g class="own">' + Array.from({ length: 14 }, function (_, i) { var y = 152 + i * 14.4; return '<rect x="' + (LX + 20) + '" y="' + y + '" width="' + (LW - 40) + '" height="10.500" rx="3" fill="#DCE5F4"/><rect x="' + (LX + 28) + '" y="' + (y + 3) + '" width="' + [54, 40, 62, 48][i % 4] + '" height="4.500" rx="2" fill="#5B7BB0"/><rect x="' + (LX + 126) + '" y="' + (y + 3) + '" width="' + [150, 120, 170][i % 3] + '" height="4.500" rx="2" fill="#8DA3C4"/>'; }).join('') + '</g>', KP(o(6, 0))) + t.txt(LX + LW - 20, 130, 'thousands of rows', o(6, '@thousands'), { a: 'end', s: 'font-size:23px;font-weight:650' });
    s += D.card(X, 420, W, 200, k.known('bookshop', X + 130, 520, 120) + text(X + 240, 508, 'Bookshop', { s: 'font-size:42px;font-weight:700' }), o(6, 0, { off: 7 })) + t.txt(X + 240, 558, 'With no database, the shop must close', o(6, '@close', { off: 7 }), D.left(31, D.CLAY));
    // broken
    s += D.card(cx - 92, 128, 184, 198, k.known('database', cx, 200, 92, { state: 'dead' }) + text(cx, 292, 'Broken', D.mid(26, D.CLAY, 700)) + D.signSvg(cx + 62, 152, 1, 1.3), o(7, '@broke', { now: ['7@broke'] }), 1);
    s += part(D.box(LX, 92, LW, 270, '#FBEAE4', '#C98F80', 12).replace('<rect', '<rect fill-opacity=".86"') + text(LX + LW / 2, 240, 'All orders are gone', D.mid(36, D.CLAY, 700)), KP(o(7, '@broke')));
    s += D.card(X, 420, W, 210, '<g transform="translate(' + (X + 150) + ' 508)">' + k.fileSign(0, 0, 130, 'good') + '</g>' + text(X + 270, 506, 'A copy in a different place', { s: 'font-size:34px;font-weight:700' }), o(7, '@copy', { now: ['7@copy'] })) + t.txt(X + 270, 566, 'The backup', o(7, '@backup'), D.left(46, D.OK, 700)) + t.ar('M944,410 V384', [944, 370], o(7, '@brings'), '#3F8F5F', { a: -90, w: 5, k: 1.5 });
    return { s: s, dy: 0, go: D.go(7, T) };
  };
})();
