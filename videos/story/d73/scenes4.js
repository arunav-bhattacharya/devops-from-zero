/* Steps 13 to 17: the four roles. The lanes below fill one after the other, and the page at the right gets one line for each role. */
(function () {
  var k = KIT, S = k.S, t = k.work, text = k.text, L = k.when, V = k.V73, o = V.o, db = k.db, NAVY = k.NAVY;
  var LY = 420, LH = 50, LG = 7, LX = 370, my = function (i) { return LY + i * (LH + LG) + LH / 2; };
  var lanes = function (a) { return V.roles(96, LY, 690, LH, LG, [['Lead', 'lead', 'Zoe', a[0]], ['Worker', 'work', 'Nina', a[1]], ['Speaker', 'sand', 'Leo', a[2]], ['Writer', 'sand', 'Sam', a[3]]], o(0)); };
  // the page with its empty lines. a = when each role is written
  var page = function (a, now) { var P = V.page(808, 104, 376, 540, o(0), { st: 35, z: 23 }); P.all = P.s + P.t(0, '# Incident: nobody can pay', o(0)) + P.f(1, 'Level', '', o(0)) + P.f(2, 'Lead', a[0] ? 'Zoe' : '', o(0), 'lead', a[0]) + P.f(3, 'Worker', a[1] ? 'Nina' : '', o(0), 'work', a[1]) + P.f(4, 'Speaker', a[2] ? 'Leo' : '', o(0), 'sand', a[2]) + P.f(5, 'Writer', a[3] ? 'Sam' : '', o(0), 'sand', a[3]) + P.f(6, 'Over', '', o(0)) + P.t(7.5, '## Times', o(0)); return P; };

  S[13] = function () {
    var a = [o(6, '@lead'), 0, 0, 0], P = page(a), s = '', C = [['How bad is it?', '@bad'], ['What do we know?', '@know'], ['What comes next?', '@next'], ['Who does it?', '@who']];
    s += P.all + lanes(a) + V.man('Zoe', 176, 396, 3.3, o(1, 0)) + V.card(276, 118, 510, 84, 'Knows the full picture', o(1, '@full', 3), 'lead', 28) + V.card(276, 214, 510, 84, 'Says what comes next', o(1, '@next', 3), 'lead', 28) + V.pill(531, 352, 'A role, not a rank', 'look', o(2, '@role', 4), 28);
    C.forEach(function (q, i) { [[o(3, q[1], 4)], [o(6, 0)]].forEach(function (z, j) { var x = 276 + (i % 2) * 260, y = 118 + Math.floor(i / 2) * 96; s += V.card(x, y, 250, 84, q[0], z[0], 'lead', 25); }); });
    // no command
    s += V.p('<g opacity=".5">' + k.term(290, 122, 480, 262, 'Terminal') + '</g>', o(4, '@types', 6)) + V.p('<path class="own" d="M300,374 L760,132" stroke="#8A95A9" stroke-width="13" stroke-linecap="round"/>', o(4, '@no', 6)) + V.pill(530, 254, 'Not the job of the lead', 'grey', o(4, '@repairs', 6), 26).replace('#8A95A9">Not', V.MUT + '">Not');
    // deep in one line of a log, the rest is dark
    s += V.p('<rect class="own" x="84" y="94" width="1112" height="562" rx="18" fill="#1C2742" fill-opacity=".84"/>', o(5, '@deep', 6)) + V.p('<g class="own"><path d="M700,430 L806,536" stroke="#8DA3C4" stroke-width="34" stroke-linecap="round"/><circle cx="560" cy="300" r="190" fill="#FDFEFF" stroke="#8DA3C4" stroke-width="16"/>' + [0, 1, 3, 4].map(function (i) { return '<path d="M' + (420 + (i % 2 ? 0 : 30)) + ',' + (200 + i * 50) + ' h' + (i % 2 ? 250 : 200) + '" stroke="#D5DDEA" stroke-width="15" stroke-linecap="round"/>'; }).join('') + '</g>' + db.mono(560, 309, '18:07:06 pay: failed', 25, V.INK, 'middle', 700), o(5, '@deep', 6)) + V.p('<text class="own" x="900" y="250" style="font-size:32px;font-weight:650;fill:#fff">And the rest?</text>', o(5, '@rest', 6));
    s += V.say(276, 322, 'This is an incident, and I lead', 'l', o(6, '@says#2'), 'lead', 27) + V.act(LX, my(0), 'I lead', 'lead', o(6, '@lead'), 22);
    return { s: s, dy: 0 };
  };

  S[14] = function () {
    var a = [o(0), o(3, '@yes'), 0, 0], P = page(a), s = P.all + lanes(a), H = [[330, 150, 8], [250, 208, 0], [330, 262, -4], [240, 312, 4], [330, 362, -10]], i;
    s += V.p(k.known('bookshop', 636, 134, 40) + text(664, 143, 'The shop', V.fz(24)), o(1, 0, 3)) + V.pkg(540, 166, 226, '2.4', 'bad', o(1, 0, 3));
    H.forEach(function (h, j) { s += V.p(V.handD(h[0] + 160, h[1], 1.15, 180 + h[2], ['#8E78A8', '#5E9698', '#6484B4', '#4F8088', '#7C5468'][j], ['#E3B795', '#E8BC98', '#B07F55', '#C99468', '#A06F4C'][j]), o(1, L(1, '@change', 0) + j * 70, '1@one')); });
    s += V.p(V.handD(490, 250, 1.35, 180, '#A8604F', V.SKIN.Nina), o(1, '@one', 3)) + V.pill(214, 132, 'Only one person', 'work', o(1, '@worker', 3), 26) + V.pill(214, 366, 'One hand: nothing crosses', 'ok', o(2, '@cannot', 3), 22).replace(/x="214"/g, 'x="260"').replace(/<rect class="hl"[^>]*>/, '').replace(/<rect class="own" x="([\d.]+)"/, function (m, x) { return '<rect class="own" x="' + (+x + 46) + '"'; });
    // the question has a name, and it gets an answer
    s += V.face('Zoe', 156, 178, 50, o(3, 0, 5)) + V.say(230, 146, 'Nina, are you the worker?', 'l', o(3, '@nina', 5), 'lead', 28) + V.face('Nina', 726, 300, 50, o(3, 0, '4@somebody')) + V.say(560, 268, 'Yes', 'r', o(3, '@yes', '4@somebody'), 'work', 28) + V.act(LX, my(1), 'I change the system', 'work', o(3, '@yes'), 22);
    s += V.p('<g opacity=".6">', o(9)) .slice(0, 0) + V.say(230, 256, 'Can somebody ...?', 'l', o(4, '@somebody', 5), 'grey', 28).replace('fill:#8A95A9', 'fill:' + V.MUT) + ['Leo', 'Sam', 'Max', 'Emma'].map(function (n, j) { return V.face(n, 548 + j * 64, 288, 30, o(4, L(4, '@each', 0) + j * 90, 5)) + V.ask(568 + j * 64, 262, o(4, L(4, '@waits', 0) + j * 90, 5), 15); }).join('');
    // the others look, and an idea takes its way
    [['Graphs', 'metric', '@graphs', 'Leo'], ['Logs', 'log', '@logs', 'Sam'], ['Code', 'source', '@code', 'Max']].forEach(function (q, j) { var y = 118 + j * 94; s += V.face(q[3], 146, y + 38, 36, o(5, '@others', 0)) + V.p(V.lensD(214, y + 34, 22), o(5, '@look')) + V.p(db.hl(262, y, 180, 76, 12) + V.sheetD(262, y, 180, 76, 'ok') + k.known(q[1], 300, y + 38, 42) + text(332, y + 47, q[0], V.fz(25, V.OK)), o(5, q[2])); });
    s += V.face('Tom', 530, 172, 34, o(6, 0)) + V.face('Zoe', 726, 172, 34, o(6, 0)) + V.face('Nina', 726, 340, 34, o(6, 0)) + V.p(text(530, 232, 'Tom', V.mid(22)), o(6, 0)) + V.arr('M572,172 H672', [684, 172], o(6, '@goes'), V.C.lead[1]) + V.arr('M726,214 V288', [726, 300], o(6, '@worker'), V.C.work[1], { a: 90 }) + V.pill(628, 134, 'Idea', 'look', o(6, '@idea'), 22) + V.p('<path class="own" d="M560,208 L688,316" stroke="#A9B4C8" stroke-width="5" stroke-dasharray="3 11" stroke-linecap="round"/><path class="own" d="M604,282 l40,-40 M604,242 l40,40" stroke="#8A95A9" stroke-width="6" stroke-linecap="round"/>', o(6, '@decides'));
    s += V.act(LX + 0, my(0), 'I decide', 'lead', o(6, '@decides'), 22);
    return { s: s, dy: 0 };
  };

  S[15] = function () {
    var s = '', y1 = 104, y2 = 292, lh = 176, m1 = y1 + lh / 2 + 14, m2 = y2 + 66;
    // the lane of the worker, large, and under it the lane of all others
    s += V.p(V.sheetD(96, y1, 1088, lh, 'work'), o(1, 0)) + V.face('Nina', 158, y1 + 70, 46, o(1, 0)) + V.cx(158, y1 + 146, 'Worker', o(1, 0), 23, V.C.work[2], 700) + V.p(V.sheetD(96, y2, 1088, 132, 'grey'), o(1, 0)) + V.cx(158, y2 + 74, 'Others', o(1, 0, 3), 24, V.MUT, 650) + V.face('Tom', 158, y2 + 50, 38, o(3, 0)) + V.cx(158, y2 + 116, 'Tom', o(3, 0), 22, V.MUT, 650);
    var hd = function (x, n, q, op) { return k.num(x + 14, y1 + 30, n, op) + V.tx(x + 40, y1 + 38, q, op, 24, V.C.work[2]); };
    s += hd(236, 1, 'Say it', o(1, '@says')) + V.say(236, y1 + 62, ['I put version 2.3', 'back now.'], 'l', o(2, 0), 0, 25);
    s += V.p('<rect class="own" x="500" y="' + (y1 + 54) + '" width="128" height="' + (y2 + 116 - y1 - 54) + '" rx="14" fill="#FBF3DC" fill-opacity=".8" stroke="#C9A24A" stroke-width="2.200" stroke-dasharray="9 8"/>' + text(564, y1 + 108, 'A short', V.mid(23, '#6E5317')) + text(564, y1 + 138, 'wait', V.mid(23, '#6E5317')), o(2, '@waits')) + V.say(236, y2 + 38, 'Stop!', 'l', o(3, '@stop', 4), 'look', 28) + V.tx(236, m2 + 9, 'Nobody says stop', o(4, 0), 26, V.MUT, 650) + V.arr('M352,' + m2 + ' H482', [494, m2], o(3, '@stop', 4), '#4F8AEA');
    s += hd(652, 2, 'Do it', o(4, '@does')) + V.p('<rect class="own" x="652" y="' + (y1 + 62) + '" width="150" height="88" rx="10" fill="#15171A"/>' + '<text class="mono own" x="668" y="' + (y1 + 98) + '" style="font-size:20px;fill:#3FD36B;font-weight:700">➜</text><rect class="own" x="692" y="' + (y1 + 86) + '" width="92" height="12" rx="6" fill="#8D97A8"/>' + V.signD(727, y1 + 126, 0, .9), o(4, '@does'));
    s += hd(826, 3, 'Say what you see', o(4, '@says')) + V.say(826, y1 + 62, ['It is back. I see', 'a payment: paid.'], 'l', o(4, '@sees'), 'work', 25);
    // the shop under it: the version changes when she does it
    s += V.sheet(96, 446, 532, 198, k.known('bookshop', 136, 486, 42) + text(168, 495, 'The shop', V.fz(25)), o(1, 0, 5)) + V.pkg(350, 474, 190, '2.4', 'bad', o(1, 0, '4@does')) + V.pkg(350, 474, 190, '2.3', 'ok', o(4, '@does', 5)) + V.sheet(652, 446, 532, 198, text(680, 495, 'The next payment', V.fz(25)), o(4, '@sees', 5)) + V.p(V.coinD(716, 570, 32, 'ok') + text(768, 581, 'Paid', V.fz(34, V.OK)), o(4, '@sees', 5));
    // one change, or two
    var y3 = 446, w = 200, bx = function (x, y, a, kind, op) { return V.card(x, y, w, 58, a, op, kind, 24); };
    s += V.sheet(96, y3, 532, 198, '', o(5, '@one')) + bx(120, y3 + 26, 'One change', 'look', o(5, '@change')) + V.arr('M330,' + (y3 + 55) + ' H380', [392, y3 + 55], o(5, '@result')) + bx(402, y3 + 26, 'One result', 'ok', o(5, '@result')) + V.p(V.signD(140, y3 + 146, 0, 1.15) + text(170, y3 + 155, 'I know what helped', V.fz(27, V.OK)), o(5, '@result'));
    s += V.sheet(652, y3, 532, 198, '', o(6, 0)) + bx(676, y3 + 14, 'Change 1', 'look', o(6, 0)) + bx(676, y3 + 80, 'Change 2', 'look', o(6, '@two')) + V.arr('M886,' + (y3 + 43) + ' L934,' + (y3 + 66), [945, y3 + 71], o(6, '@once'), 0, { a: 25 }) + V.arr('M886,' + (y3 + 109) + ' L934,' + (y3 + 86), [945, y3 + 81], o(6, '@once'), 0, { a: -25 }) + bx(960, y3 + 47, 'One result', 'grey', o(6, '@once')).replace(/#8A95A9/g, V.MUT) + V.p(V.signD(696, y3 + 168, 1, 1.05) + text(724, y3 + 177, 'Nobody knows which one helped', V.fz(25, V.CLAY)), o(6, '@nobody'));
    return { s: s, dy: 0 };
  };

  S[16] = function () {
    var a = [o(0), o(0), o(2, '@leo'), 0], P = page(a), s = P.all + lanes(a), A = [['cu19', 'How long will it take?', 150], ['cu2', 'Can I pay?', 246], ['cu14', 'What is wrong?', 342]];
    s += V.act(LX, my(0), 'I decide', 'lead', o(0), 22) + V.act(LX, my(1), 'I change the system', 'work', o(0), 22);
    A.forEach(function (q, i) { s += V.face(q[0], 140, q[2], 38, o(1, i ? '@customers' : '@boss', 3)) + V.say(196, q[2] - 28, q[1], 'l', o(1, i ? L(1, '@questions', 0) + i * 160 : '@questions', 3), 0, 23); });
    s += V.face('Nina', 716, 246, 52, o(1, 0, 3)) + V.cx(716, 326, 'Nina', o(1, 0, 3), 23);
    A.forEach(function (q) { var d = 'M' + (208 + V.sw(q[1], 23)) + ',' + q[2] + ' L' + (q[2] === 246 ? 634 : 640) + ',' + (246 + (q[2] - 246) * .28); s += V.p('<path class="own" d="' + d + '" stroke="#B4553F" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>', o(1, '@questions+500', '2@speaker')); });
    s += V.face('Leo', 560, 246, 50, o(2, '@speaker', 3)) + V.cx(560, 326, 'Leo', o(2, '@speaker', 3), 23) + A.map(function (q) { return V.p('<path class="own" d="M' + (208 + V.sw(q[1], 23)) + ',' + q[2] + ' L502,' + (246 + (q[2] - 246) * .4) + '" stroke="#3F8F5F" stroke-width="4.500" stroke-linecap="round"/>', o(2, '@answers', 3)); }).join('') + V.pill(716, 160, 'Can work', 'ok', o(2, '@worker', 3), 23) + V.act(LX, my(2), 'I answer all questions', 'sand', o(2, '@leo'), 22);
    // the message in three parts
    [['What do customers feel?', 'You cannot pay at the moment.', 3, '@customers', '@cannot'], ['What do we do?', 'We put the last version back.', 4, 0, '@put'], ['When is the next news?', 'Next news at 18:30.', 5, 0, '@half']].forEach(function (q, i) { var y = 104 + i * 100; s += V.sheet(96, y, 690, 90, k.num(130, y + 45, i + 1, o(0)).replace(/^<g class="part[^>]*>/, '<g>'), o(q[2], q[3]), 'sand') + V.tx(166, y + 33, q[0], o(q[2], q[3]), 21, V.C.sand[2], 600) + V.tx(166, y + 69, q[1], o(q[2], q[4]), 29); });
    s += V.time(610, 320, '18:30', o(6, '@time'), 'look');
    s += V.sheet(556, 220, 216, 58, '', o(7, '@guess'), 'bad') + V.tx(568, 256, 'Maybe the network?', o(7, '@guess'), 21, V.CLAY) + V.sign(770, 218, 1, o(7, '@wrong'), 1.15);
    return { s: s, dy: 0 };
  };

  S[17] = function () {
    var a = [o(0), o(0), o(0), o(1, '@writer')], P = page(a), s = P.all + lanes(a), one = ['5@late', 6];
    s += V.act(LX, my(0), '18:06', 'lead', o(1, '@fact'), 22) + V.act(LX + 104, my(0), '18:11 Decides', 'lead', o(1, '@fact+500'), 22) + V.act(LX + 208 + 72, my(1), '18:12', 'work', o(1, '@change'), 22) + V.act(LX, my(3), 'I write each line', 'sand', o(1, '@line'), 22);
    s += P.l(8.6, '18:06', 'Zoe leads', o(1, '@fact', 0, ['1@fact'])) + P.l(9.6, '18:11', ['Zoe: version 2.3', 'goes back'], o(1, '@fact+500')) + P.l(11.6, '18:12', 'Nina: 2.3 is back', o(1, '@change', 0, ['1@change']));
    s += V.card(300, 142, 230, 84, 'Each fact', o(1, '@fact', 2), 0, 28) + V.arr('M540,184 H776', [792, 184], o(1, '@fact', 2)) + V.card(300, 262, 230, 84, 'Each change', o(1, '@change', 2), 0, 28) + V.arr('M540,304 H776', [792, 304], o(1, '@change', 2));
    s += V.man('Sam', 176, 396, 3.3, o(1, 0, 3)) + V.sheet(290, 150, 190, 110, text(385, 198, 'First', V.mid(23, V.MUT, 600)) + text(385, 236, 'the time', V.mid(29, V.BLUE)), o(2, '@time', 3)) + V.sheet(500, 150, 286, 110, text(643, 198, 'then', V.mid(23, V.MUT, 600)) + text(643, 236, 'what happened', V.mid(29)), o(2, '@what', 3)) + V.pill(538, 320, 'The timeline', 'look', o(2, '@timeline', 3), 32);
    // the order of the chat is not the order of the changes
    var ln = function (x, y, tm, q, kind, op) { return V.p(V.sheetD(x, y, 316, 82, kind) + text(x + 20, y + 52, tm, V.fz(25, V.C[kind][2], 700)) + text(x + 98, y + 52, q, V.fz(25, V.C[kind][2])), op); };
    s += V.tx(96, 134, 'The chat: who wrote', o(3, 0, 5), 24, V.MUT) + ln(96, 156, '18:21', 'Tom writes', 'grey', o(3, '@tom', 5)).replace(/#8A95A9/g, V.MUT) + ln(96, 298, '18:23', 'Nina writes', 'grey', o(3, '@nina', 5)).replace(/#8A95A9/g, V.MUT);
    s += V.tx(470, 134, 'The truth: who changed', o(4, 0, 5), 24, V.MUT) + ln(470, 156, '18:18', 'Nina', 'ok', o(4, '@nina', 5)) + ln(470, 298, '18:19', 'Tom', 'bad', o(4, '@tom', 5)) + V.p('<path class="own" d="M416,339 L466,197" stroke="#3F8F5F" stroke-width="5" stroke-linecap="round"/>', o(4, '@nina+300', 5)) + V.p('<path class="own" d="M416,197 L466,339" stroke="#B4553F" stroke-width="5" stroke-linecap="round"/>', o(4, '@tom+300', 5));
    // who comes late reads the page
    s += V.man('Kate', 176, 396, 3.3, o(5, 0, 6)) + V.say(270, 150, 'I read it. No question.', 'l', o(5, '@reads', 6), 'ok', 27) + V.arr('M290,280 H776', [792, 280], o(5, '@reads', 6), V.C.ok[1]) + V.pill(520, 322, 'Comes late', 0, o(5, '@late', 6), 24);
    // a small team
    s += V.man('Nina', 206, 396, 3.3, o(6, 0)) + V.man('Zoe', 480, 396, 3.3, o(6, 0)) + V.pill(326, 206, 'Worker', 'work', o(6, '@works'), 24) + V.pill(596, 156, 'Lead', 'lead', o(6, '@rest'), 24) + V.pill(616, 212, 'Speaker', 'sand', o(6, '@rest+150'), 24) + V.pill(606, 268, 'Writer', 'sand', o(6, '@rest+300'), 24);
    s += V.pill(326, 268, 'Lead', 'grey', o(7, '@never'), 24).replace(/#8A95A9/g, V.MUT) + V.p('<path class="own" d="M286,292 L366,244" stroke="#8A95A9" stroke-width="6" stroke-linecap="round"/>', o(7, '@never')) + V.pill(630, 366, 'Both need words', 0, o(7, '@counted'), 23);
    return { s: s, dy: 0 };
  };
})();
