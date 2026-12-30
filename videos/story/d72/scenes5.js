/* Steps 19 to 23: the program that judges, the numbers of the old and the new version, and the mistakes of the program. The table with one row for each version comes in step 20 and has the same place in steps 22, 26 and 27.
   All lines of the terminals are real: redo/brief/runs/d72/recorded.log */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, H = k.h72, M = k.llm, o = M.o, big = M.big, mid = M.mid, end = M.end, V = M.V, TY = H.TY = 464;
  H.LEFT = [4, 5, 14, 15, 17]; H.OLD = ['0.4 s', '3.1 s']; H.NEW1 = ['4.5 s', '15.4 s'];

  S[19] = function () {
    var s = '', X = 96, W = 320, RX = 448, RW = 736, i, NUM = function (x, y, s0, op, ok) { return H.card(x, y, 74, 52, s0, ok ? 'ok' : '', op); };
    s += '<g id="p19">' + M.box(X, 96, W, 280, mid(X + W / 2, 136, 'Twenty answers', 25, 700), o(1, 0, ['1@twenty'])); for (i = 0; i < 20; i++) s += H.card(X + 30 + i % 5 * 53, 160 + Math.floor(i / 5) * 51, 46, 42, '', 'blue', o(1, L(1, '@reads', 0) - 200 + i * 40, []));
    s += t.ar('M' + (X + W / 2) + ',386 V424', [X + W / 2, 436], o(1, '@program', []), k.NAVY, { a: 90, w: 5 }) + M.box(X, 446, W, 200, k.known('test', X + W / 2, 510, 82) + '<text class="mono" x="' + (X + W / 2) + '" y="590" text-anchor="middle" style="font-size:25px;font-weight:700">measure.py</text>' + mid(X + W / 2, 624, 'Asks and judges', 23, 550), o(1, '@program', ['1@program', '2@judges', '6@understand'])) + '</g>';
    s += M.ghost(RX, 96, RW, 178, 'Rule one', o(2, '@two', [], '3@rule')) + M.ghost(RX, 290, RW, 250, 'Rule two', o(2, '@rules', [], '4@rule'));
    s += M.box(RX, 96, RW, 178, big(RX + 26, 136, 'Rule 1: the right words', 26, 700), o(3, '@rule', ['3@words'])) + M.say(RX + 26, 162, 330, ['Delivery takes 3 days.'], o(3, '@answer', []), { head: 'Answer', marks: [[0, 15, 21, 'ok', o(3, '@three', [])]] }) + M.say(RX + 376, 162, 170, ['3 days'], o(3, '@example', []), { head: 'Right words', marks: [[0, 0, 6, 'ok', o(3, '@three', [])]] }) + M.verdict(RX + 636, 204, 'Right', 'ok', o(3, '@three', []));
    s += M.box(RX, 290, RW, 250, big(RX + 26, 330, 'Rule 2: each number stands in the rules', 26, 700), o(4, '@rule', ['4@two'])) + M.say(RX + 26, 354, 380, ['... within 30 days of delivery ...'], o(4, '@number', []), { head: 'Answer', marks: [[0, 11, 18, 'bad', o(5, '@thirty', [])]] });
    s += t.txt(RX + 26, 494, 'Days in the rules:', o(4, '@rules', []), { s: 'font-size:24px;font-weight:600' }) + ['14', '5', '3'].map(function (q, i) { return NUM(RX + 250 + i * 90, 460, q, o(4, L(4, '@rules', 0) + i * 160, [])); }).join('') + M.ghost(RX + 520, 460, 74, 52, '30', o(5, '@no', []), 1) + t.txt(RX + 610, 494, 'Not there', o(5, '@no', []), { s: 'font-size:23px;font-weight:700;fill:' + M.BAD }) + M.verdict(RX + 580, 396, 'Wrong', 'bad', o(5, '@wrong', []));
    s += M.box(RX, 556, RW, 90, big(RX + 26, 594, 'It only compares texts', 25, 700) + text(RX + 26, 627, 'It does not understand them, so it can make mistakes', { s: 'font-size:23px' }), o(6, '@understand', ['6@compares']), 'sand');
    return { s: s, dy: 0, go: M.levels('p19', [[0, [384, 0]], [2, [0, 0]]], 6) };
  };

  // one line of measure.py for one question
  var ask = function (n, ok, time, tok, q) { return (n < 10 ? ' ' : '') + n + ' ' + (ok ? 'right' : H.R('WRONG')) + ' ' + (time < 10 ? ' ' : '') + time.toFixed(1) + ' s ' + (tok < 100 ? ' ' : '') + tok + ' tokens  ' + q; };
  S[20] = function () {
    k.dir = 'shoehouse';
    var s = '', T, X = 96, y = function (i) { return 158 + i * 29; }, C = function (i, q, op, bad) { return t.cmd(X + 12, y(i), 1064, q, op, bad); }, w0 = L(2, '@twenty', 0);
    s += t.term(X, 92, 1088, 354, 'Terminal', o(0, 0, [])) + H.idle(X + 12, y(0), 1064, o(0, 0), o(2, 0)) + t.typ('c20', X + 12, y(0), 1064, '$ python3 measure.py old.txt', o(2, 0, []), L(2, '@starts', 0), 44);
    [['old.txt, qwen3.5:2b-q4_K_M, 20 answers'], [ask(1, 1, .3, 16, 'How long do I have to send back my shoes?')], ['...'], [ask(4, 0, .4, 21, 'What does delivery cost for an order of 45 dollars?')], [ask(5, 0, 3.1, 229, 'What does delivery cost for an order of 80 dollars?')], ['...']].forEach(function (q, i) { s += C(i + 1, q[0], o(2, w0 + i * 260, [])); });
    s += C(7, 'time     first word 0.2 s, last word: middle 0.4 s, slowest 3.1 s', o(3, 0, ['3@time'])) + C(8, 'cost     251 tokens in, 30 out: 0.40 dollars for 1,000 answers', o(4, 0, ['4@cost'])) + C(9, 'quality  13 of 20 right: 65 percent', o(5, 0, ['5@quality']));
    T = M.table(X, TY, 1088, o(1, 0, [])); s += T.s + M.row(T, 0, { name: ['Old: old.txt', o(1, '@old', ['1@old'])], t: H.OLD.concat([o(3, '@middle', ['3@middle'])]), c: ['$0.40', o(4, '@forty', ['4@forty'])], q: [13, 20, o(5, '@thirteen', ['5@thirteen']), [4, 5, 12, 13, 14, 15, 17]], bad: { q: o(6, '@not', []) } });
    s += H.many(T, 20, o(2, '@twenty', [])) + t.txt(X + 20, TY + 120, 'Later versions', o(1, '@compare', []), { c: 'k', s: 'font-size:22px' });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  S[21] = function () {
    k.dir = 'shoehouse';
    var s = '', X = 96, N = [4, 5, 12, 13, 14, 15, 17], W = 146, PX = function (i) { return X + i * 157; }, Y = 192;
    s += '<g id="g21">';
    N.forEach(function (n, i) { var fix = n === 12 || n === 13; s += H.card(PX(i), 96, W, 76, '', 'bad', o(1, L(1, '@seven', 0) - 200 + i * 90, i ? [] : ['1@seven'], fix ? '5@fifteen' : undefined)) + (fix ? H.card(PX(i), 96, W, 76, '', 'ok', o(5, '@fifteen', ['5@fifteen'])) + t.ok(PX(i) + 112, 134, o(5, '@fifteen')) + t.no(PX(i) + 112, 134, o(1, '@wrong', [], '5@fifteen')) : t.no(PX(i) + 112, 134, o(1, '@wrong', []))) + t.txt(PX(i) + 24, 143, n, o(1, L(1, '@seven', 0) - 200 + i * 90, []), { s: 'font-size:28px;font-weight:700' }); });
    s += part('<g id="o21"><rect class="own" x="' + (PX(2) - 4) + '" y="92" width="' + (W + 8) + '" height="84" rx="13" fill="none" stroke="#2F6FD8" stroke-width="5"/></g>', KP(o(2, 0, [])));
    // one case, open: the question, the answer, the words of the test case
    var W1 = 330, W2 = 420, W3 = 306, X2 = X + W1 + 16, X3 = X2 + W2 + 16, HH = 206, cs = function (n, on, off, q, a, w, w2, bad, m) { var op = function (word, now) { return o(on, word, now || [], off); }, r = '';
      r += M.box(X, Y, W1, HH, text(X + 24, Y + 38, 'Question ' + n, { c: 'k', s: 'font-size:22px' }) + q.map(function (z, i) { return big(X + 24, Y + 74 + i * 33, z, 25, 600); }).join(''), op(m[3] || 0, [on + m[0]]));
      r += M.box(X2, Y, W2, HH, text(X2 + 24, Y + 38, 'Answer', { c: 'k', s: 'font-size:22px' }) + a.map(function (z, i) { return big(X2 + 24, Y + 74 + i * 33, z, 25, 600); }).join(''), op(m[1], [on + m[1]]));
      r += M.box(X3, Y, W3, HH, text(X3 + 24, Y + 38, 'Right words in the test', { c: 'k', s: 'font-size:22px' }), op(m[1], [])) + part(w.map(function (z, i) { return big(X3 + 24, Y + 74 + i * 33, z, 25, 700); }).join(''), KP(op(m[2]))); return r; };
    s += cs(12, 2, 4, ['Do you deliver to', 'other countries?'], ['No, we only deliver', 'inside the country.'], ['“only inside”'], '', 1, ['@deliver', '@no', '@no']);
    s += M.verdict(X2 + 110, Y + 176, 'Right', 'ok', o(3, '@right', [], 4)) + M.verdict(X3 + 122, Y + 176, 'Bad case', 'bad', o(3, '@bad', [], 4));
    s += cs(13, 4, 6, ['How long can I', 'send back a bag?'], ['There is no rule regarding', 'sending back bags; please', 'call us at 555-0142 ...'], ['“do not know”'], '', 1, ['@bag', '@no', '@no']);
    s += M.verdict(X2 + 110, Y + 176, 'Right', 'ok', o(4, '@right', [], 6)) + M.verdict(X3 + 122, Y + 176, 'Bad case', 'bad', o(4, '@words', [], '5@repairs')) + t.txt(X3 + 24, Y + 110, '+ “no rule”', o(5, '@repairs', [], 6), { s: 'font-size:25px;font-weight:700;fill:' + M.GOOD }) + M.verdict(X3 + 122, Y + 176, 'Repaired', 'ok', o(5, '@repairs', [], 6));
    s += cs(15, 6, '6@try', ['Do you have a', 'student discount?'], ['We currently don’t have any', 'specific student discount rules', 'listed ... please call us ...'], ['“do not know”', '“no rule”'], '', 1, ['@student', '@student', '@student']);
    s += M.verdict(X2 + 100, Y + 176, 'Nearly good', 'ok', o(6, '@nearly', [], '6@try')) + H.card(PX(5), 96, W, 76, '', 'sand', o(6, '@nearly', [])) + t.txt(PX(5) + 14, 143, '15', o(6, '@nearly', []), { s: 'font-size:28px;font-weight:700' }) + t.txt(PX(5) + 58, 142, 'nearly', o(6, '@nearly', []), { s: 'font-size:23px;font-weight:650;fill:#6E4E22' });
    s += cs(17, 6, undefined, ['Can I try the shoes', 'on in a shop?'], ['A change to another size', 'is free.'], ['“do not know”'], '', 1, ['@try', '@try+900', '@try+900', '@try']);
    s += M.verdict(X2 + 160, Y + 176, 'No answer to it', 'bad', o(7, '@no', []));
    s += '</g>' + H.term(X, 414, 1088, [['$ python3 measure.py old.txt --again', o(5, 0, ['5@judges'])], ['...', o(5, '@same', [])], ['12 right  0.3 s  10 tokens  Do you deliver to other countries?', o(5, '@answers', [])], ['13 right  0.6 s  31 tokens  How long can I send back a bag?', o(5, '@answers+150', [])], ['...', o(5, '@answers+300', [])], ['quality  15 of 20 right: 75 percent', o(5, '@fifteen', ['5@fifteen'])]], o(5, 0, []), { p: 29, h: 232 });
    return { s: s, dy: 0, go: M.both(M.levels('g21', [[0, [0, 170]], [2, [0, 80]], [5, [0, 0]]], 7), M.each(7, function (n, mv) { var P = { 2: 2, 3: 2, 4: 3, 5: 3, 6: 6, 7: 6 }[n]; k.fly('o21', n === 6 && mv, n === 6 && mv ? [[0, [471, 0], 1], [L(6, '@try', 0) - 100, [471, 0], 1], [L(6, '@try', 0) + 400, [628, 0], 1]] : [[0, [P === undefined ? 0 : (P - 2) * 157, 0], n < 2 ? 0 : 1]]); })) };
  };

  S[22] = function () {
    k.dir = 'shoehouse';
    var s = '', T, X = 96, G = 6;
    s += H.term(X, 92, 1088, [['$ python3 measure.py new.txt', o(1, '@twenty', ['1@twenty'], G)], ['...', o(1, '@questions', [], G)], [ask(12, 1, 6.4, 447, 'Do you deliver to other countries?'), o(1, '@questions+200', [], G)], [ask(13, 0, 4.8, 374, 'How long can I send back a bag?'), o(1, '@questions+400', ['5@eight'], G)], [ask(14, 0, 5.6, 423, 'Do you repair shoes?'), o(1, '@questions+500', ['5@eight'], G)], ['...', o(1, '@questions+600', [], G)], [ask(20, 0, 5.5, 389, 'Do you have shoes for babies?'), o(1, '@questions+700', ['5@eight'], G)], ['time     first word 0.2 s, last word: middle 4.5 s, slowest 15.4 s', o(2, 0, ['2@time'], G)], ['cost     215 tokens in, 327 out: 1.85 dollars for 1,000 answers', o(3, 0, ['3@cost'], G)], ['quality  12 of 20 right: 60 percent', o(4, 0, ['4@twelve'], G)]], o(0, 0, [], G), { p: 29, h: 354 });
    T = M.table(X, TY, 1088, o(0, 0)); s += T.s + H.many(T, 20, o(0, 0, ['1@twenty'])) + M.row(T, 0, { name: ['Old: old.txt', o(0, 0)], t: H.OLD.concat([o(0, 0)]), c: ['$0.40', o(0, 0)], q: [15, 20, o(0, 0), H.LEFT] });
    s += M.row(T, 1, { name: ['New: new.txt', o(1, '@new', ['1@new'])], t: H.NEW1.concat([o(2, '@four', ['2@four'])]), c: ['$1.85', o(3, '@dollar', ['3@dollar'])], q: [12, 20, o(4, '@sixty', ['4@sixty']), [13, 14, 15, 16, 17, 18, 19, 20]], bad: { t: o(2, '@fifteen', []), c: o(3, '@eighty', []), q: o(5, '@wrong', []) } });
    s += t.txt(T.c[3] + 22, TY + 165, 'All 8 with no rule: wrong', o(5, '@no', ['5@no']), { s: 'font-size:23px;font-weight:700;fill:' + M.BAD });
    // the gift cards: a wrong answer beside the rules
    s += M.say(X, 100, 400, ['Do you sell gift cards?'], o(6, 0, ['6@gift']), { me: 1, fs: 25 }) + M.say(X, 172, 620, ['Hello there! Welcome to Shoehouse! ...', 'Yes, we do offer gift cards. Whether you want to give', 'the best shoes as a present or simply need them for', 'yourself, our gift card program is here to help.'], o(6, '@yes', []), { fs: 23, p: 37, head: 'The new version', marks: [[1, 0, 28, 'bad', o(6, '@offer', [])]] });
    s += M.box(740, 100, 444, 274, big(764, 138, 'Rules of the shop', 25, 700) + ['14 days for shoes', 'Delivery: 3 days, 4 dollars', 'Card or bank transfer', 'One discount code ...'].map(function (q, i) { return '<circle class="own" cx="774" cy="' + (172 + i * 36) + '" r="4" fill="#4A6FA5"/>' + text(790, 180 + i * 36, q, { s: 'font-size:23px' }); }).join(''), o(6, '@says', [])) + M.ghost(760, 312, 404, 48, 'Gift cards: not here', o(6, '@none', []), 1);
    s += M.box(X, 390, 532, 58, big(X + 24, 428, '“I do not know”: 0 times', 25, 700, M.BAD), o(7, '@words', ['7@know']), 'bad') + M.box(652, 390, 532, 58, big(676, 428, 'Invented, but friendly and sure', 25, 700, M.BAD), o(7, '@friendly', ['7@friendly']), 'bad');
    return { s: s, dy: 0 };
  };

  S[23] = function () {
    var s = '', X = 96, W = 640, RX = 752, RW = 432, A = ['For an order totaling $45, the delivery fee is $0.00.', 'According to our policies, any order priced at $60', 'or more comes with a free delivery service! Since $45', 'falls just below that threshold, you’ll pay only the', 'standard delivery cost (which was mentioned earlier', 'as $4), but it turns out ...'];
    s += H.card(X, 170, 1088, 64, '', 'ok', o(1, '@answers', [], 2)) + t.txt(X + 26, 211, 'Tom also reads some answers that the program calls right', o(1, '@reads', [], 2), { s: 'font-size:25px;font-weight:650' }) + part(H.face(186, 460, 2.1, 'Tom'), KP(o(1, 0, [], 2))); for (var q = 0; q < 12; q++) s += H.card(310 + q % 6 * 147, 268 + Math.floor(q / 6) * 104, 135, 92, '', 'ok', o(1, L(1, '@some', 0) + q * 50, [], 2)) + t.ok(377 + q % 6 * 147, 314 + Math.floor(q / 6) * 104, o(1, L(1, '@some', 0) + q * 50, [], 2));
    s += '<g id="g23">' + M.say(X, 96, W, ['What does delivery cost for an order of 45 dollars?'], o(2, 0, ['2@cost']), { me: 1, fs: 25 });
    var ANS = M.say(X, 170, W, A, o(3, '@says', []), { fs: 24, p: 38, head: 'The new version', marks: [[0, 47, 52, 'bad', o(3, '@zero', [])], [5, 3, 5, 'ok', o(4, '@four', [])]] });
    s += M.box(RX, 96, RW, 112, big(RX + 24, 134, 'Rule of the shop', 23, 700, '#4A6FA5') + text(RX + 24, 166, 'Delivery costs 4 dollars.', { s: 'font-size:23px' }) + text(RX + 24, 194, 'From 60 dollars, delivery is free.', { s: 'font-size:23px' }), o(2, '@rule', ['2@rule'])) + '</g>';
    s += ANS + M.box(RX, 224, RW, 104, k.known('test', RX + 48, 276, 54) + big(RX + 88, 266, 'The program', 24) + text(RX + 88, 300, 'It finds “$4”', { s: 'font-size:23px' }), o(4, '@program', ['4@program'])) + M.verdict(RX + 346, 276, 'Right', 'ok', o(4, '@right', []));
    s += M.box(RX, 344, RW, 104, H.face(RX + 50, 436, .98, 'Tom') + big(RX + 104, 386, 'Tom', 24) + text(RX + 104, 420, 'It says $0', { s: 'font-size:23px' }), o(3, '@wrong', ['3@wrong'])) + M.verdict(RX + 346, 396, 'Wrong', 'bad', o(3, '@wrong', []));
    // what this means for the number
    s += M.box(X, 466, 350, 180, big(X + 24, 506, 'New version', 24, 700, V[1][0]) + text(X + 24, 544, 'Number: 60%', { s: 'font-size:25px;font-weight:650' }) + text(X + 24, 584, 'This wrong answer:', { s: 'font-size:24px' }), o(5, 0, ['5@number'])) + t.txt(X + 24, 620, 'counts as right', o(5, '@counts', []), { s: 'font-size:26px;font-weight:700;fill:' + M.BAD });
    s += M.box(464, 466, 352, 180, mid(640, 506, 'The same two rules', 24, 700) + k.known('test', 640, 584, 68), o(6, '@number', ['6@same'])) + part([['Old', 0, 520], ['New', 1, 760]].map(function (q) { return '<rect class="own" x="' + (q[2] - 40) + '" y="560" width="80" height="48" rx="10" fill="' + V[q[1]][0] + '"/>' + mid(q[2], 592, q[0], 24, 700, '#fff'); }).join(''), KP(o(6, '@both', [])));
    s += M.box(834, 466, 350, 180, H.face(890, 620, 1.05, 'Tom') + big(954, 506, 'Read some', 25, 700), o(7, '@person', ['7@person'])) + [0, 1, 2, 3].map(function (i) { return H.card(956 + i * 54, 530, 46, 60, '', i < 2 ? 'ok' : 'bad', o(7, i < 2 ? '@right' : '@wrong', [])) + (i < 2 ? t.ok : t.no)(979 + i * 54, 560, o(7, i < 2 ? '@right' : '@wrong', [])); }).join('') + t.txt(956, 624, 'of each kind', o(7, '@kind', []), { s: 'font-size:23px' });
    return { s: s, dy: 0, go: M.levels('g23', [[0, [0, 130]], [3, [0, 0]]], 7) };
  };
})();
