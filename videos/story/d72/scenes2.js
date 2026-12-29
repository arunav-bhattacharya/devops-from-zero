/* Steps 5 to 8: the model on the laptop, the next piece, the token, and why the model writes thirty days. All outputs are real: redo/brief/runs/d72/film.log and pieces.log */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, H = k.h72, M = k.llm, o = M.o, big = M.big, mid = M.mid, E = 'cubic-bezier(.45,0,.2,1)';
  // the model as one large file: a block that is full of numbers
  var NUM = ['0.0213', '-0.871', '0.4402', '0.0098', '-0.312', '0.7751', '-0.054', '0.1960', '0.6627', '-0.408', '0.0381', '-0.929'];
  H.file = function (x, y, w, h, name, op, f) {
    f = f || {}; var i, s = '', cols = Math.max(1, Math.floor((w - 24) / 84)), rows = Math.max(1, Math.floor((h - 66) / 27)); for (i = 0; i < cols * rows; i++) s += '<text class="mono" x="' + (x + 14 + i % cols * ((w - 20) / cols)) + '" y="' + (y + 74 + Math.floor(i / cols) * 27) + '" style="font-size:20px;fill:#7C6BB0">' + NUM[i % 12] + '</text>';
    return part((f.id ? '<g id="' + f.id + '">' : '<g>') + '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="20"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#F1EEFA" stroke="#9C8CC8" stroke-width="2"/>' + k.known('llm', x + 30, y + 28, 36) + big(x + 56, y + 36, name, 22, 700) + s + '</g>', KP(op));
  };

  S[5] = function () {
    k.dir = 'shoehouse';
    var s = '', LX = 120, LW = 500, LY = 100, ap = [LX + 26, LY + 34, 190, 144], fx = LX + 258, fy = LY + 34, fw = 216, fh = 184, CX = 700, CW = 484, OFF = '4@tests';
    s += '<g id="a5">' + t.laptop(LX, LY, LW, o(4, '@tests', ['4@laptop', '5@computer'])) + M.box(ap[0], ap[1], ap[2], ap[3], k.known('llm-app', ap[0] + 40, ap[1] + 42, 48) + big(ap[0] + 22, ap[1] + 96, 'The helper', 23) + text(ap[0] + 22, ap[1] + 120, 'A small program', { c: 'k', s: 'font-size:20px' }), o(1, '@helper', ['1@helper']));
    // rented: the file stands at another company
    s += part('<rect class="hl" x="' + (CX - 6) + '" y="94" width="' + (CW + 12) + '" height="312" rx="26"/><rect class="own" x="' + CX + '" y="100" width="' + CW + '" height="300" rx="22" fill="#EFF5FF" stroke="#8FB0E4" stroke-width="2"/>' + k.known('cloud', CX + 36, 136, 42) + big(CX + 66, 144, 'Another company', 24), KP(o(3, '@company', ['3@company'], OFF)));
    s += H.file(CX + 60, 176, 364, 204, 'AI model', o(1, '@model', ['1@model', '2@file', '2@numbers'], OFF));
    s += t.ar('M' + (ap[0] + 200) + ',' + 190 + ' H' + (CX + 42), [CX + 54, 190], o(1, '@answers', [], OFF), k.NAVY, { w: 4 }) + t.ar('M' + (CX + 54) + ',240 H' + (ap[0] + 212), [ap[0] + 200, 240], o(1, '@answers+300', [], OFF), k.NAVY, { w: 4, a: 180 }) + t.txt(530, 176, 'Question', o(1, '@answers', [], OFF), { a: 'middle', s: 'font-size:22px;font-weight:600' }) + t.txt(530, 272, 'Answer', o(1, '@answers+300', [], OFF), { a: 'middle', s: 'font-size:22px;font-weight:600' });
    s += part([0, 1, 2].map(function (i) { return '<g class="own"><circle cx="' + (470 + i * 60) + '" cy="318" r="24" fill="#6F8F4E"/><text x="' + (470 + i * 60) + '" y="327" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#fff">$</text></g>'; }).join('') + mid(530, 374, 'For each answer', 22, 600), KP(o(3, '@pay', [], OFF)));
    // the free model comes down to the laptop
    s += M.ghost(fx, fy, fw, fh, '', o(4, '@model', [], '6@gets')) + part(mid(fx + fw / 2, fy + 84, 'Place for a', 22, 600, '#5A6884') + mid(fx + fw / 2, fy + 112, 'small free model', 22, 600, '#5A6884'), KP(o(4, '@model', [], '6@gets'))) + H.file(fx, fy, fw, fh, 'AI model', o(6, '@gets', ['7@ask']), { id: 'f5' }) + t.txt(LX + 26, LY + 252, 'No question leaves this laptop', o(4, '@leaves', []), { s: 'font-size:23px;font-weight:650;fill:' + M.GOOD }) + t.ok(LX + 372, LY + 244, o(4, '@leaves', []));
    s += k.duo(CX, 100, CW, 'A small free model', 'For the tests of Tom', o(4, '@small', ['4@free']), '#9C8CC8') + M.box(CX, 214, CW, 94, '<g class="own"><rect x="' + (CX + 18) + '" y="232" width="58" height="58" rx="15" fill="#fff" stroke="#C3CDDD" stroke-width="1.600"/></g>' + k.logo('ollama', CX + 47, 261, 40) + big(CX + 92, 253, 'Ollama', 24) + text(CX + 92, 287, 'Runs such models on your computer', { c: 'k', s: 'font-size:22px' }), o(5, '@ollama', ['5@ollama']));
    s += M.box(CX, 328, CW, 94, big(CX + 24, 364, 'Memory of the laptop', 22) + M.end(CX + CW - 24, 364, '1.9 of 32 GB', 22) + '<g class="own"><rect x="' + (CX + 24) + '" y="380" width="' + (CW - 48) + '" height="24" rx="7" fill="#E3E9F4"/><rect x="' + (CX + 24) + '" y="380" width="' + ((CW - 48) * 1.9 / 32).toFixed(1) + '" height="24" rx="5" fill="#8A78C0"/></g>', o(6, '@memory', ['6@memory'])) + '</g>';
    s += t.term(96, 462, 1088, 134, 'Terminal', o(6, 0, [])) + t.typ('c5', 108, 528, 1064, '$ ollama pull qwen3.5:2b-q4_K_M', o(6, 0, []), L(6, '@command', 0), 45) + t.cmd(108, 564, 1064, 'success', o(7, 0, []));
    s += t.txt(640, 632, 'Bill for the tests: $0', o(7, '@bill', ['7@bill']), { a: 'middle', s: 'font-size:26px;font-weight:700;fill:' + M.GOOD });
    return k.typed({ s: s, dy: 0, go: M.both(M.down('a5', 6, 80, 7), M.each(7, function (n, mv) { M.come('f5', n, mv, 6, Math.max(L(6, '@gets', 0), 200), [330, -40], 1100); })) }, 7);
  };

  // step 6: the chances of the next piece, one bar of 100; a hand takes one piece; the text gets longer and goes into the model again
  S[6] = function () {
    k.dir = 'shoehouse';
    var s = '', X = 96, TW = 806, MX = 930, MW = 254, Z = 30, Q = 'Shoes can come back within 14', w = k.tw2(Q, Z, 600), SY = 326, CY = 440, W = 1088, cx = function (p) { return 96 + W * p / 100; };
    s += '<g id="t6">' + H.term(X, 92, TW, [['$ python3 next.py "Shoes can come back within 14"', o(2, '@gives', ['2@start'])], ['Shoes can come back within 14', o(3, 0, [])], ['   61 percent  [ days]', o(3, '@days', ['3@days'])], ['    8 percent  [ years]', o(3, '@years', ['3@years'])], ['    6 percent  [ months]', o(3, '@years+500', [])]], o(2, 0, []), { p: 30, h: 210 }) + '</g>';
    s += '<g id="m6">' + k.ai.model(MX, 92, MW, 210, o(1, '@model', ['1@model', '2@tom', '5@asks'])) + '</g>';
    s += '<g id="q6">' + M.box(X, SY, W, 88, text(X + 24, SY + 54, 'Shoes can come back within 14', { s: 'font-size:' + Z + 'px;font-weight:600' }), o(1, '@text', ['1@text', '2@shoes'])) + M.ghost(X + 38 + w, SY + 18, 110, 52, '?', o(1, '@piece', [], '5@takes')) + '</g>';
    s += part('<g id="w6"><rect class="own" x="' + (X + 38 + w) + '" y="' + (SY + 18) + '" width="110" height="52" rx="10" fill="#E3ECFB" stroke="#2F6FD8" stroke-width="2.400"/>' + mid(X + 93 + w, SY + 54, 'days', Z, 700, '#1D4FA3') + '</g>', KP(o(5, '@takes', ['5@text'])));
    s += t.ar('M1057,' + (SY - 6) + ' V322', [1057, 310], o(5, '@asks'), '#2F6FD8', { a: -90, w: 5 }) + t.txt(1168, SY + 54, 'Again', o(5, '@again', ['5@grows']), { a: 'end', s: 'font-size:24px;font-weight:700;fill:#1D4FA3' });
    s += t.txt(X, CY - 6, 'Chances of the next piece', o(3, '@chances', []), { s: 'font-size:23px;font-weight:650' });
    s += M.chances(X, CY + 18, W, 68, [['days', 61, '#3F74C4', '#fff', o(3, '@days', ['3@days', '6@high'])], ['years', 8, '#7E9FD8', '#fff', o(3, '@years', ['3@years'])], ['months', 6, '#94A9D0', '#fff', o(3, '@years+500', [])], ['all other pieces', 25, '#DCE4F1', '#1F2A44', o(4, '@each', ['4@each'])]]);
    s += M.pick('p6', cx(30), CY + 18, o(5, '@takes'));
    s += M.box(X, 568, 330, 76, k.known('person', X + 38, 609, 42) + big(X + 70, 617, 'The same question', 23), o(7, 0, ['7@question'])) + t.ar('M436,609 H470', [482, 609], o(7, '@can'), k.NAVY, { w: 4 }) + M.box(494, 568, 338, 76, big(518, 617, 'Answer: “14 days”', 24), o(7, '@two', ['7@different'])) + M.box(846, 568, 338, 76, big(870, 617, 'Answer: “14 years”', 24), o(7, '@different', ['7@different']));
    var F = M.each(7, function (n, mv) {
      if (n === 5 && mv) { var a = L(5, '@takes', 0); k.fly('w6', mv, [[0, [cx(30) - (X + 93 + w), CY + 10 - SY], 0], [a, [cx(30) - (X + 93 + w), CY + 10 - SY], 0], [a + 260, [cx(30) - (X + 93 + w), CY + 10 - SY], 1, E], [Math.max(a + 900, L(5, '@adds', 0) + 300), [0, 0], 1]]); } else k.fly('w6', false, [[0, [0, 0], n < 5 ? 0 : 1]]);
      if (n === 6 && mv) { var b = L(6, '@usually', 0), c = L(6, '@always', 0), P = function (p) { return [cx(p) - cx(30), 0]; }; k.fly('p6', mv, [[0, P(30), 1], [b + 200, P(30), 1, E], [b + 700, P(12), 1, E], [b + 1300, P(48), 1], [c, P(48), 1, E], [c + 700, P(65), 1]]); } else k.fly('p6', false, [[0, [n >= 6 ? cx(65) - cx(30) : 0, 0], 1]]);
      if (n < 2) { k.fly('m6', false, [[0, [-416, 60], 1]]); k.fly('q6', false, [[0, [0, 60], 1]]); } else if (n === 2 && mv) { k.fly('m6', mv, [[0, [-416, 60], 1, E], [600, [0, 0], 1]]); k.fly('q6', mv, [[0, [0, 60], 1, E], [600, [0, 0], 1]]); } else { k.fly('m6', false, [[0, [0, 0], 1]]); k.fly('q6', false, [[0, [0, 0], 1]]); } });
    return { s: s, dy: 0, go: F };
  };

  S[7] = function () {
    k.dir = 'shoehouse';
    var s = '', P = ['I', 'do', 'not', 'know', ',', 'please', 'call', 'us', 'at', '5', '5', '5', '-', '0', '1', '4', '2', '.'], TY = 282, a = L(2, 0, 0), W2 = ['@i', '@do', '@not', '@know', '@comma', '@comma+500', '@comma+640', '@comma+780', '@comma+920'], T;
    s += '<g id="a7">' + H.term(96, 92, 1088, [['$ python3 helper.py old.txt "Do you sell gift cards?" --pieces', o(0, 0, ['1@show'])], ['I· do· not· know·,· please· call· us· at· 5·5·5·-·0·1·4·2·.·', o(1, '@dot', ['1@dot'])], ['first word 0.1 s, last word 0.3 s, 248 tokens in, 20 tokens out', o(6, 0, ['6@tokens'])]], o(0, 0, []), { p: 34, h: 162 });
    T = M.tokens(96, TY, P, { fs: 32, h: 72, pad: 13, gap: 5.5, min: 33 }, function (i) { return i < 9 ? o(2, W2[i], i < 5 ? ['2' + W2[i], '4@piece'] : ['4@piece']) : o(3, L(3, '@phone', 0) + (i - 9) * 130, i < 16 ? ['3@digit', '4@piece'] : ['4@piece']); });
    s += T.s;
    var br = function (i, j, words, op) { var x0 = T.x[i] + 4, x1 = T.x[j] + T.w[j] - 4, c = (x0 + x1) / 2; return part('<path class="own" d="M' + x0 + ',364 v8 q0,8 8,8 H' + (x1 - 8) + ' q8,0 8,-8 v-8" fill="none" stroke="#5B8BE0" stroke-width="2.600"/>' + mid(c, 412, words, 24, 650), KP(op)); };
    s += br(0, 3, 'Four pieces', o(2, '@four', ['2@four'])) + br(4, 4, 'One', o(2, '@comma+300', [])) + br(9, 16, 'One piece for each sign', o(3, '@digit', []));
    s += t.txt(580, 412, 'About 20 pieces', o(3, '@twenty', []), { a: 'middle', s: 'font-size:26px;font-weight:700;fill:#1D4FA3' }) + '</g>';
    s += M.box(96, 446, 640, 200, k.known('llm-app', 0, 0, 0.01) + big(126, 500, 'Token', 38, 700, '#1D4FA3') + M.tokens(126, 548, ['know', 'Sho', 'eh', 'ouse', ','], { fs: 26, h: 52, gap: 8 }, function () { return { on: 0 }; }).s.replace(/class="part[^"]*"/g, 'class="own"'), o(4, '@called', ['4@token'])) + t.txt(262, 500, 'One piece of a text', o(4, '@called', []), { s: 'font-size:25px' });
    s += t.txt(126, 630, 'A word,', o(4, '@word', []), { s: 'font-size:22px;font-weight:600' }) + t.txt(214, 630, 'a part of a word,', o(4, '@part', []), { s: 'font-size:22px;font-weight:600' }) + t.txt(392, 630, 'or one character', o(4, '@character', []), { s: 'font-size:22px;font-weight:600' });
    s += M.box(760, 446, 424, 200, k.known('key', 806, 492, 52, { c: '#8794AE' }) + big(846, 500, 'Token of an API', 25) + text(786, 560, 'It is a key: it lets you in.', { s: 'font-size:23px' }), o(5, '@key', ['5@key'])) + t.txt(786, 606, 'The same name, a different thing', o(5, '@different', []), { s: 'font-size:23px;font-weight:650' });
    return { s: s, dy: 0, go: M.down('a7', 4, 110, 6) };
  };

  S[8] = function () {
    k.dir = 'shoehouse';
    var s = '', X = 96, TW = 880, RX = 990, RW = 194, SY = 440, Z = 34, Q = 'A customer can send a bag back within', w = k.tw2(Q, Z, 600), c0 = X + 34 + w, at3 = ['@three', '@zero', '@days'], G = '5@likely', R = M.R;
    s += H.term(X, 92, TW, [['$ python3 next.py "A customer can send a bag back within" 4', o(1, '@gives', ['1@start'])], ['A customer can send a bag back within', o(2, 0, ['2@customer'])], ['   63 percent  [ ]', o(3, 0, [])], ['A customer can send a bag back within ', o(3, '@piece', [])], ['   34 percent  [3]', o(3, '@three', ['3@three'])], ['A customer can send a bag back within 3', o(3, '@zero-300', [])], ['   71 percent  [0]', o(3, '@zero', ['3@zero'])], ['A customer can send a bag back within 30', o(3, '@days-300', [])], ['   96 percent  [ days]', o(3, '@days', ['3@days'])]], o(1, 0, []), { p: 29, h: 322 });
    s += M.box(RX, 92, RW, 322, mid(RX + RW / 2, 132, 'Rules of', 24) + mid(RX + RW / 2, 162, 'the shop', 24) + '<path d="M' + (RX + 30) + ',200 h134 M' + (RX + 30) + ',234 h134 M' + (RX + 30) + ',268 h134" stroke="#D5DEEC" stroke-width="2.400" stroke-dasharray="7 7"/>' + mid(RX + RW / 2, 330, 'Not in', 24, 650, M.BAD) + mid(RX + RW / 2, 360, 'this text', 24, 650, M.BAD), o(2, '@rule', ['2@rule'])) + t.no(RX + RW / 2, 390, o(2, '@stands', []));
    s += M.box(X, SY, 1088, 88, text(X + 24, SY + 56, Q, { s: 'font-size:' + Z + 'px;font-weight:600' }), o(1, '@start', ['1@sentence', '6@sentence']));
    var tok = M.tokens(c0, SY + 15, ['3', '0', 'days'], { fs: Z, h: 58, pad: 14, gap: 6 }, function (i) { return o(3, at3[i], ['3' + at3[i], '5@wrote']); }); s += tok.s;
    s += M.ghost(tok.x[0] - 5, SY + 9, tok.end - tok.x[0] + 10, 70, '', o(2, '@text', [], '3@three'));
    ['... within 30 days ...', 'You have 30 days to ...', '30 days after delivery'].forEach(function (q, j) { s += M.box(X + j * 368, 556, 352, 78, k.known('document', X + 38 + j * 368, 595, 42) + text(X + 70 + j * 368, 603, q, { s: 'font-size:23px;font-weight:600' }), o(4, L(4, '@many', 0) + j * 260, ['4@usual'], G)); });
    s += M.box(X, 556, 532, 90, big(X + 26, 610, 'Likely', 28, 700) + text(X + 130, 610, 'Many texts say it', { s: 'font-size:24px' }), o(5, '@likely', ['5@likely'], '6@invented'), 'blue') + M.box(X + 556, 556, 532, 90, big(X + 582, 610, 'True?', 28, 700, M.BAD) + text(X + 682, 610, 'The model did not check it', { s: 'font-size:24px' }), o(5, '@check', ['5@check'], '6@invented'), 'bad');
    s += M.box(X, 548, 1088, 98, text(X + 1060, 608, 'An invented fact in a sure sentence', { a: 'end', s: 'font-size:27px;font-weight:600' }), o(6, '@invented', ['6@invented']), 'bad') + t.txt(X + 28, 610, 'Hallucination', o(6, '@hallucination', []), { s: 'font-size:38px;font-weight:700;fill:' + M.BAD });
    return { s: s, dy: 0 };
  };
})();
