/* Steps 9 to 13: the text that the model reads, the two instructions, one question for both, the time, and why a long answer is slow. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, H = k.h72, M = k.llm, o = M.o, big = M.big, mid = M.mid, V = M.V;

  S[9] = function () {
    var s = '', X = 96, W = 610, RX = 808, RW = 376, y2 = 92 + M.sect.h(11, { p: 23 }) + 10, IN = ['You are the chat helper of this shop.', 'If a rule answers the question, say it in one short sentence.', 'If no rule answers it, say only this: I do not know, ...'], y3 = y2 + M.sect.h(3, { p: 24 }) + 10, IN2 = ['You are the warm and friendly chat helper of this shop.', 'Give a warm and complete answer, and explain it well.', 'Be positive and helpful, so that each customer ...'];
    s += M.sect(X, 92, W, '1. Rules of the shop', H.RULES, o(2, '@rules', ['2@rules', '4@full']), { p: 23 });
    s += M.sect(X, y2, W, '2. Instruction: old.txt', IN, o(3, '@instruction', ['3@instruction', '4@full', '5@instruction'], '6@changes'), { p: 24, c: V[0][0] }) + M.sect(X, y2, W, '2. Instruction: new.txt', IN2, o(6, '@changes', ['6@changes']), { p: 24, c: V[1][0] });
    s += M.sect(X, y3, W, '3. Question of the customer', [H.Q], o(4, '@question', ['4@question', '4@full']), { p: 24, c: '#7A5AA0', fs: 22 });
    s += '<g id="m9">' + k.ai.model(RX, 92, RW, 196, o(0, 0, ['1@model', '4@model'])) + M.box(RX, 304, RW, 96, '<g class="own"><rect x="' + (RX + 24) + '" y="318" width="54" height="68" rx="6" fill="#F6F8FC" stroke="#8794AE" stroke-width="2.400"/><path d="M' + (RX + 35) + ',318 v68" stroke="#8794AE" stroke-width="2.400"/></g>' + big(RX + 98, 346, 'Memory of the shop', 23) + text(RX + 98, 380, 'Empty', { s: 'font-size:23px;font-weight:650;fill:' + M.BAD }), o(1, '@memory', ['1@memory'])) + '</g>';
    s += t.ar('M' + (X + W + 10) + ',190 H' + (RX - 20), [RX - 8, 190], o(4, '@continues', []), k.NAVY, { w: 6 });
    s += M.box(RX, 416, RW, 96, big(RX + 24, 456, 'One full text', 23) + text(RX + 24, 490, 'About 250 tokens in', { s: 'font-size:23px' }), o(4, '@full', ['4@full']));
    s += M.box(RX, 528, RW, 118, big(RX + 24, 566, 'Only text', 23) + text(RX + 24, 600, 'It decides what the', { s: 'font-size:22px' }) + text(RX + 24, 628, 'helper writes', { s: 'font-size:22px' }), o(5, '@only', ['5@decides'], '6@version')) + M.box(RX, 528, RW, 118, k.known('source', RX + 44, 587, 48) + big(RX + 82, 578, 'helper.py', 23) + text(RX + 82, 612, 'No new line of code', { s: 'font-size:23px' }), o(6, '@version', ['6@code']));
    return { s: s, dy: 0, go: M.each(6, function (n, mv) { var d = [-356, 120]; if (n < 2) k.fly('m9', false, [[0, d, 1]]); else if (n === 2 && mv) k.fly('m9', mv, [[0, d, 1, 'cubic-bezier(.45,0,.2,1)'], [600, [0, 0], 1]]); else k.fly('m9', false, [[0, [0, 0], 1]]); }) };
  };

  // the two files: a sheet for each, one line of the file in one or two rows
  var ROW = 37, line = function (x, y, w, s, op, c) { return part('<rect class="hl" x="' + (x + 10) + '" y="' + (y - 26) + '" width="' + (w - 20) + '" height="37" rx="8"/>' + text(x + 26, y, s, { s: 'font-size:23px;font-weight:550' + (c ? ';fill:' + c : '') }), KP(op)); };
  var sheet = function (x, y, w, h, name, v, op) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="18"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/><path class="own" d="M' + x + ',' + (y + 48) + ' V' + (y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + w - 12) + ' a12,12 0 0 1 12,12 V' + (y + 48) + ' Z" fill="' + V[v][0] + '"/><text class="mono own" x="' + (x + 24) + '" y="' + (y + 32) + '" style="font-size:23px;font-weight:650;fill:#fff">' + name[0] + '</text><text x="' + (x + w - 22) + '" y="' + (y + 32) + '" text-anchor="end" style="font-size:21px;font-weight:600;fill:#fff">' + name[1] + '</text>', KP(op)); };
  H.sheet = sheet; H.line = line;
  S[10] = function () {
    var s = '', W = 532, X2 = 652, y = function (i) { return 174 + i * ROW; }, HH = 332;
    s += '<g id="a10">' + sheet(96, 92, W, HH, ['old.txt', 'The old instruction'], 0, o(1, '@old', ['1@old', '3@cold']));
    [['You are the chat helper of this shop.', o(1, '@old')], ['If a rule answers the question,', o(1, '@rule', ['1@rule'])], ['say it in one short sentence.', o(1, '@say', ['1@say'])], ['If no rule answers it, say only this:', o(2, '@no', ['2@no'])], ['I do not know, please call us at 555-0142.', o(2, '@know', ['2@know']), M.GOOD], ['Never say yes or no without a rule.', o(2, '@call', [])], ['The rules for shoes are not for bags.', o(2, '@call', [])]].forEach(function (r, i) { s += line(96, y(i), W, r[0], r[1], r[2]); });
    s += sheet(X2, 92, W, HH, ['new.txt', 'The new instruction'], 1, o(3, '@wrote', ['3@new']));
    [['You are the warm and friendly', o(3, '@wrote', [])], ['chat helper of this shop.', o(3, '@wrote', [])], ['Give a warm and complete answer,', o(4, '@give', ['4@give'])], ['and explain it well.', o(4, '@complete', ['4@give'])], ['Be positive and helpful, so that', o(4, '@positive', ['4@positive'])], ['each customer goes away happy.', o(4, '@customer', ['4@positive'])]].forEach(function (r, i) { s += line(X2, y(i), W, r[0], r[1]); });
    s += M.ghost(X2 + 16, 374, W - 32, 42, 'Gone: “I do not know”', o(5, '@gone', []), 1) + '</g>';
    // two questions are not many
    s += M.box(96, 446, 1088, 200, H.face(162, 602, 1.25, 'Tom') + big(236, 536, 'Tom tried two questions', 26) + text(236, 574, 'He liked both answers', { s: 'font-size:23px' }), o(6, 0, ['6@tom']));
    [0, 1].forEach(function (i) { s += M.say(560 + i * 178, 512, 162, ['Answer ' + (i + 1)], o(6, i ? '@liked' : '@two', ['6@answers']), { fs: 24, p: 44 }) + t.ok(560 + i * 178 + 134, 576, o(6, '@liked')); });
    s += t.ar('M912,546 H972', [986, 546], o(6, '@sent'), k.NAVY, { w: 5 }) + part(k.known('shoehouse', 1048, 520, 80) + mid(1048, 598, 'The shop', 24), KP(o(6, '@shop', ['6@shop'])));
    return { s: s, dy: 0, go: M.down('a10', 6, 110, 6) };
  };

  S[11] = function () {
    k.dir = 'shoehouse';
    var s = '', X = 96, BY = 456, i;
    s += H.term(X, 92, 1088, [['$ python3 helper.py old.txt "How long can I send back a bag?"', o(1, '@question', ['1@question'])], [H.G('I do not know, please call us at 555-0142.'), o(3, '@says', ['3@says'], '')], ['first word 0.2 s, last word 0.5 s, 251 tokens in, 20 tokens out', o(3, '@right', [])], ['$ python3 helper.py new.txt "How long can I send back a bag?"', o(4, 0, ['4@new'])],
      ['Hello! Thank you for reaching out to Shoehouse. ...', o(4, '@writes', [])], ['Yes, we have very generous policies for returning them! Here are the details:', o(4, '@long', [])], ['Timeframe: You can send it back within 14 days from the date of delivery.', o(4, '@letter', [])], ['...', o(4, '@letter+400', [])], ['So, rest assured that a bag is a great item for return in our store! ...', o(4, '@letter+700', [])]].map(function (r) { if (r[1].off === '') delete r[1].off; return r; }), o(0, 0, []), { p: 32, h: 344 });
    s += t.ok(1150, 92 + 66 + 32, o(3, '@right')) + part('<rect class="own" x="' + (X + 12 + 12 + 39 * 12 - 6) + '" y="' + (92 + 66 + 6 * 32 - 16) + '" width="96" height="32" rx="7" fill="none" stroke="#F08B74" stroke-width="3"/>', KP(o(4, '@fourteen', []))) + t.no(1150, 92 + 66 + 6 * 32, o(4, '@fourteen'));
    // the rules
    s += M.box(X, BY, 420, 190, big(X + 24, BY + 40, 'Rules of the shop', 24), o(2, 0, ['2@rules'])) + part(k.known('shoehouse', X + 46, BY + 86, 40, { c: '#3F74C4' }) + text(X + 76, BY + 82, 'Shoes can come back', { s: 'font-size:22px' }) + text(X + 76, BY + 108, 'within 14 days', { s: 'font-size:22px;font-weight:700' }), KP(o(2, '@shoes', ['2@shoes', '4@rule']))) + part('<g class="own" transform="translate(' + (X + 46) + ' ' + (BY + 152) + ')"><rect x="-17" y="-9" width="34" height="27" rx="5" fill="#C9B08F" stroke="#8B7450" stroke-width="2"/><path d="M-8,-9 v-3 a8,8 0 0 1 16,0 v3" fill="none" stroke="#8B7450" stroke-width="2.600"/></g>' + text(X + 76, BY + 164, 'Bags: no rule yet', { s: 'font-size:22px;font-weight:700;fill:' + M.BAD }), KP(o(2, '@bags#2', ['2@nobody'])));
    s += t.term(540, BY, 644, 112, 'Another try, new.txt', o(5, 0, ['5@another'])) + t.cmd(552, BY + 76, 620, '... within 30 days of delivery. ...', o(5, '@wrote', [])) + part('<rect class="own" x="' + (564 + 11 * 12 - 6) + '" y="' + (BY + 60) + '" width="96" height="32" rx="7" fill="none" stroke="#F08B74" stroke-width="3"/>', KP(o(5, '@thirty', []))) + t.no(1150, BY + 76, o(5, '@thirty'));
    s += part(text(540, 604, 'One try', { s: 'font-size:24px;font-weight:650' }) + text(540, 634, 'says little', { c: 'k', s: 'font-size:22px' }), KP(o(6, '@one', []))); for (i = 0; i < 20; i++) s += i ? H.card(664 + i * 26.2, 584, 21, 52, '', '', o(6, L(6, '@many', 0) - 500 + i * 30, [])) : H.card(664, 584, 21, 52, '', 'sand', o(6, '@one', []));
    return { s: s, dy: 0 };
  };

  // ---- the big picture: a question, an answer, and three numbers under them
  H.top = function (list, f) { f = f || {}; return M.flow(96, 92, 1088, { q: [H.Q, f.q || o(0, 0)], h: ['Helper', f.h || o(0, 0)], a: f.a || [[H.NO, o(0, 0)]] }) + M.three(96, 180, 1088, list); };
  S[12] = function () {
    var s = '', X = 330, W = 800, SC = function (v) { return X + W * v / 5; }, A = '3@last', y1 = 456, y2 = 536, i;
    s += H.top([[o(1, '@time', []), 0, 0, 1], 0, 0], { q: o(0, 0, ['1@customer']), a: [['...', o(1, '@moments', [], '2@word')], ['Hello', o(2, '@word', ['2@word', '2@answer'], '3@word')], ['Hello! ... Have a wonderful day!', o(3, '@word', ['3@word', '3@complete'])]] });
    // two moments of one answer
    s += '<g id="a12">' + M.box(96, 256, 1088, 112, '<path class="own" d="M150,322 H1130" stroke="#8794AE" stroke-width="4" stroke-linecap="round"/>', o(1, '@two', []));
    [[180, 'The question', o(1, '@two', [])], [420, 'The first word', o(2, '@first', ['2@first'])], [1000, 'The last word', o(3, '@last', ['3@last'])]].forEach(function (q, i) { s += part('<circle class="own" cx="' + q[0] + '" cy="322" r="12" fill="' + ['#46536C', '#2F6FD8', '#1F3A78'][i] + '" stroke="#fff" stroke-width="3"/>' + mid(q[0], 298, q[1], 24), KP(q[2])); });
    s += t.txt(300, 352, 'She waits', o(2, '@first', []), { a: 'middle', c: 'k', s: 'font-size:21px' }) + t.txt(710, 352, 'She reads, and the answer grows', o(3, 0, []), { a: 'middle', c: 'k', s: 'font-size:21px' }) + '</g>';
    // both versions on one scale of seconds
    s += M.box(96, 384, 1088, 262, '<g class="own">' + [0, 1, 2, 3, 4, 5].map(function (v) { return '<path d="M' + SC(v) + ',576 V596" stroke="#DCE4F0" stroke-width="' + (v ? 1.6 : 2.6) + '"/>'; }).join('') + '</g>' + [0, 1, 2, 3, 4, 5].map(function (v) { return mid(SC(v), 626, v ? v : '0 seconds', 21, 600); }).join(''), o(4, 0, []));
    [['Old version', y1, .4, 0], ['New version', y2, 4.6, 1]].forEach(function (q, i) { s += part('<rect class="own" x="118" y="' + (q[1] - 13) + '" width="22" height="22" rx="6" fill="' + V[i][0] + '"/>' + big(150, q[1] + 6, q[0], 24), KP(o(4, 0, [])));
      s += part('<clipPath id="b12c' + i + '"><rect class="own" id="b12' + i + '" x="' + X + '" y="' + (q[1] - 28) + '" width="' + W * q[2] / 5 + '" height="52"/></clipPath><g clip-path="url(#b12c' + i + ')"><rect class="own" x="' + X + '" y="' + (q[1] - 26) + '" width="' + W * q[2] / 5 + '" height="48" rx="8" fill="' + V[i][0] + '" fill-opacity=".82"/></g>', KP(o(5 + i, 0, [])));
      s += part('<path class="own" d="M' + SC(.2) + ',' + (q[1] - 32) + ' v60" stroke="#1F3A78" stroke-width="5" stroke-linecap="round"/>', KP(o(4, '@first', []))); });
    s += t.txt(SC(.2) + 14, 412, 'First word: about 0.2 s in both', o(4, '@quarter', ['4@quarter']), { s: 'font-size:22px;font-weight:650;fill:#1F3A78' });
    s += t.txt(SC(.4) + 16, y1 + 8, 'Last word: 0.4 s', o(5, '@half', ['5@half']), { s: 'font-size:25px;font-weight:700' }) + t.txt(SC(4.6) - 16, y2 + 8, 'Last word: 4.6 s', o(6, '@four', ['6@four']), { a: 'end', s: 'font-size:25px;font-weight:700;fill:#fff' });
    return { s: s, dy: 0, go: M.both(M.down('a12', 4, 110, 6), M.each(6, function (n, mv) { [[5, .4, 300], [6, 4.6, 2600]].forEach(function (q, i) { var w = W * q[1] / 5; k.fly('b12' + i, n === q[0] && mv, n === q[0] && mv ? [[0, [-w, 0], 1], [L(n, '@last', 0), [-w, 0], 1, 'linear'], [L(n, '@last', 0) + q[2], [0, 0], 1]] : [[0, [0, 0], 1]]); }); })) };
  };

  S[13] = function () {
    var s = '', i, P = ['Hello', '!', 'Thank', 'you', 'for', 'reaching', 'out', 'to', '...'], GX = 300, z = 12.6, RW = 65 * z, Y = function (r) { return 268 + r * 50; };
    s += '<g id="a13">' + k.ai.model(96, 92, 236, 156, o(0, 0, ['1@model'])) + t.ar('M344,170 H372', [384, 170], o(1, '@one', []), k.NAVY, { w: 5 });
    s += M.tokens(400, 134, P, { fs: 28, h: 70, pad: 13, gap: 8 }, function (i) { return o(1, i === 0 ? '@one' : i === 1 ? '@next' : L(1, '@next', 0) + (i - 1) * 260, i < 2 ? [i ? '1@next' : '1@one'] : []); }).s;
    var R0 = ''; for (i = 0; i < 5; i++) R0 += part(M.end(GX - 24, Y(i) + 25, i ? '+ 1 second' : '1 second', 25, 650), KP(o(i ? 4 : 2, i ? L(4, '@three', 0) + i * 420 : '@one', i ? [] : ['3@one']))) + M.stream('r13' + i, GX, Y(i) + 2, 65, 65, z, i ? '#C08A4A' : '#3F74C4', o(i ? 4 : 2, i ? L(4, '@three', 0) + i * 420 - 420 : '@sixty', []), 30);
    s += R0.slice(0, R0.indexOf('+ 1 second') > 0 ? R0.lastIndexOf('<g class="part', R0.indexOf('+ 1 second')) : 0) + t.txt(GX + RW + 12, Y(0) + 25, '65', o(3, '@sixty', []), { s: 'font-size:24px;font-weight:700' }) + '</g>' + R0.slice(R0.lastIndexOf('<g class="part', R0.indexOf('+ 1 second'))) + t.txt(GX + RW + 12, Y(4) + 25, '325', o(4, '@five', []), { s: 'font-size:24px;font-weight:700' });
    s += M.box(96, 540, 532, 106, k.known('laptop', 148, 593, 58) + big(196, 584, 'The computer', 25) + text(196, 618, 'The same for both versions', { s: 'font-size:23px' }), o(5, '@computer', ['5@computer'])) + t.ok(596, 566, o(5, '@computer', []));
    s += M.box(652, 540, 532, 106, k.known('document', 704, 593, 58, { c: '#A9604E' }) + big(752, 584, 'The length', 25, 650, M.BAD) + text(752, 618, 'It writes so much', { s: 'font-size:23px' }), o(5, '@writes', ['5@much']), 'bad') + t.no(1152, 566, o(5, '@writes', []));
    return { s: s, dy: 0, go: M.both(M.levels('a13', [[0, [0, 170]], [2, [0, 110]], [4, [0, 0]]], 5), M.each(5, function (n, mv) { for (var i = 0; i < 5; i++) { var b = i ? 4 : 2, a = i ? L(4, '@three', 0) + i * 420 - 420 : L(2, '@sixty', 0); M.fill('r13' + i, n === b && mv, a, i ? 420 : 1000, 65 * z + 4); } })) };
  };
})();
