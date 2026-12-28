/* Steps 18 to 22: the same evening as a game. The board with the graph, the minutes and one lane for each role; the page incident.md fills line by line. */
(function () {
  var k = KIT, S = k.S, t = k.work, text = k.text, L = k.when, V = k.V73, o = V.o, db = k.db, NAVY = k.NAVY;

  // the page of the game. at = { minute: options }: a line that stands there from the start has o(0). The lines are shorter than in labs/first-thirty/game.md
  var ROWS = { 2: [8, '18:02', 'version 2.4 goes live'], 5: [9, '18:05', 'the alarm comes'], 6: [10, '18:06', ['Zoe: this is an incident,', 'and I lead']], 7: [12, '18:07', 'Nina, Leo, Sam: yes'], 8: [13, '18:08', 'level 1: nobody can pay'], 9: [14, '18:09', 'Leo: next news at 18:30'], 10: [15, '18:10', 'Zoe: what changed last?'], 11: [16, '18:11', 'Zoe: version 2.3 goes back'], 12: [17, '18:12', ['Nina: 2.3 is back,', 'and a payment is good']], 13: [19, '18:13', 'Tom has 2.5: not now'] };
  var page = function (last, news, f) { f = f || {}; var P = V.page(808, 100, 376, 546, o(0), { st: 24.6, z: 20 }), s = P.s + P.t(0, '# Incident: nobody can pay', o(0)), z = o(0);
    s += P.f(1, 'Level', '1', z, 0, f.level || z) + P.f(2, 'Lead', 'Zoe', z, 'lead', f.lead || z) + P.f(3, 'Worker', 'Nina', z, 'work', f.rest || z) + P.f(4, 'Speaker', 'Leo', z, 'sand', f.rest || z) + P.f(5, 'Writer', 'Sam', z, 'sand', f.rest || z) + (f.over ? P.f(6, 'Over', '18:22', z, 'ok', f.over) : P.f(6, 'Over', '', z)) + P.t(7, '## Times', z);
    Object.keys(ROWS).forEach(function (m) { var r = ROWS[m]; if (+m <= last) s += P.l(r[0], r[1], r[2], o(0)); else if (news[m]) s += P.l(r[0], r[1], r[2], news[m]); }); return s; };
  // a thing that somebody does: a dot in the lane at its minute, and words beside it as long as the voice speaks about it
  var LN = [['Lead', 'lead', 'Zoe'], ['Worker', 'work', 'Nina'], ['Speaker', 'sand', 'Leo'], ['Writer', 'sand', 'Sam']], LY = 334, LH = 54, LG = 7, my = function (i) { return LY + i * (LH + LG) + LH / 2; };
  var lanes = function (list, op) { return list.map(function (i, j) { return V.lane(96, LY + j * (LH + LG), 690, LH, i === 9 ? 'Tom' : LN[i][2], i === 9 ? 'an idea' : LN[i][0], i === 9 ? 'none' : LN[i][1], op || o(0)); }).join(''); };
  var dot = function (B, j, m, kind, op) { return V.p('<circle class="own" cx="' + B.X(m + .5) + '" cy="' + my(j) + '" r="8.500" fill="' + V.C[kind][1] + '" stroke="#fff" stroke-width="2.400"/>', op); };
  var act = function (B, j, m, s, kind, n, w, off, left) { return dot(B, j, m, kind, o(n, w)) + V.act(left ? B.X(m + .5) - 14 : B.X(m + .5) + 14, my(j), s, kind, o(n, w, off), 21, left); };
  var past = function (B, list, till) { var E = [[0, 6, 'lead'], [1, 7, 'work'], [2, 7, 'sand'], [3, 7, 'sand'], [0, 8, 'lead'], [2, 9, 'sand'], [0, 10, 'lead'], [0, 11, 'lead'], [1, 12, 'work'], [0, 13, 'lead'], [3, 13, 'sand']]; return E.map(function (e) { var j = list.indexOf(e[0]); return j > -1 && e[1] <= till ? dot(B, j, e[1], e[2], o(0)) : ''; }).join(''); };
  var frame = function (B, op, f) { return B.graph(op) + B.axis(op, f || 5); };

  S[18] = function () {
    var s = '', B = V.board('g18', 'game', { from: 0, to: 24, y: 130, h: 92, w: 520 }), on = o(2, 0), LV = [0, 1, 2, 3], i;
    // Wednesday: a practice shop, away from the real one
    s += V.p('<g class="own"><rect x="96" y="110" width="250" height="200" rx="18" fill="#fff" stroke="#8DA3C4" stroke-width="2.200"/><path d="M96,164 V128 a18,18 0 0 1 18,-18 H328 a18,18 0 0 1 18,18 V164 Z" fill="#5F82B4"/><text x="221" y="147" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#fff">January</text><text x="221" y="236" text-anchor="middle" style="font-size:64px;font-weight:700;fill:#1F2A44">6</text><text x="221" y="284" text-anchor="middle" style="font-size:27px;font-weight:650;fill:#4A5670">Wednesday</text></g>', o(1, 0, 2));
    s += V.sheet(96, 340, 250, 300, k.known('bookshop', 221, 420, 76) + text(221, 510, 'The real shop', V.mid(27)) + text(221, 550, 'Nobody touches it', V.mid(23, V.MUT, 600)), o(1, '@shop', 2)) + V.p('<rect class="own" x="376" y="110" width="410" height="530" rx="20" fill="#FBF6EC" stroke="#B0935E" stroke-width="2.600" stroke-dasharray="11 9"/>' + k.known('bookshop', 581, 214, 92, { c: '#B0935E' }) + text(581, 316, 'The practice shop', V.mid(31, V.C.sand[2], 700)), o(1, '@practice', 2)) + V.coins(436, 420, 14, 'pale', 19, 48, o(1, '@customers', 2), 7) + V.p(text(581, 540, 'Practice customers', V.mid(26, V.C.sand[2])), o(1, '@customers', 2));
    // the board
    s += frame(B, on) + B.strip(function (m) { return m < 6 ? o(2, m < 2 ? 0 : m < 5 ? L(2, '@live', 0) + (m - 2) * 350 : '@alarm') : m === 6 ? o(3, 0) : m === 7 ? o(3, '@nina') : m === 8 ? o(4, 0) : o(4, '@nine'); }, 0, 0, 10) + V.p(text(226, B.ys + 22, 'Each minute', { a: 'end', s: 'font-size:20px;font-weight:600' }), on) + lanes(LV, on) + V.pill(730, 112, 'Practice', 'sand', on, 21);
    s += page(0, { 2: o(2, '@live', 0, ['2@version']), 5: o(2, '@alarm', 0, ['2@alarm']), 6: o(3, '@zoe', 0, ['3@incident']), 7: o(3, '@nina', 0, ['3@worker']), 8: o(4, '@level', 0, ['4@level']), 9: o(4, '@first', 0, ['4@message']) }, { lead: o(3, '@lead'), rest: o(3, '@writes'), level: o(4, '@level') });
    s += B.stem(2.05, B.ya + 4, V.C.bad[1], o(2, '@live'), 134) + V.p(k.watch.bellD(+B.X(5.5) + 14, 196, 30, '#B4553F'), o(2, '@alarm'));
    s += act(B, 0, 6, 'This is an incident, and I lead', 'lead', 3, '@lead', 4) + act(B, 1, 7, 'Yes', 'work', 3, '@worker', 4) + act(B, 2, 7, 'Yes', 'sand', 3, '@speaks', 4) + act(B, 3, 7, 'Yes', 'sand', 3, '@writes', 4) + act(B, 0, 8, 'Level 1', 'lead', 4, '@level', 6) + act(B, 2, 9, 'The first message', 'sand', 4, '@first', 6);
    s += V.p('<rect class="own" x="' + B.X(5) + '" y="' + (B.ys - 5) + '" width="' + 4 * B.S + '" height="40" rx="9" fill="none" stroke="#4F8AEA" stroke-width="4"/>', o(5, '@four', 6)) + V.pill(660, B.ys + 15, '4 minutes', 'look', o(5, '@four', 6), 23) + V.card(396, 606 - 28, 390, 58, 'They know the fault', o(6, '@knows'), 'grey', 24).replace(/#8A95A9/g, V.MUT) + V.act(B.X(6.5) + 14, my(0), 'This is an incident, and I lead', 'lead', o(7, '@words'), 21) + V.act(B.X(7.5) + 14, my(1), 'Yes', 'work', o(7, '@words'), 21) + V.act(B.X(7.5) + 14, my(2), 'Yes', 'sand', o(7, '@words'), 21) + V.act(B.X(7.5) + 14, my(3), 'Yes', 'sand', o(7, '@words'), 21);
    return { s: s, dy: 0, go: V.each(7, function (n, mv) { var K = { 2: [[L(2, '@live', 0), 6, 1700]], 3: [[300, 8, 1600]], 4: [[200, 10, 1500]] }; if (n < 2) B.graphTo(false, 2); else if (K[n]) B.graphTo(mv, n === 2 ? 2 : n === 3 ? 6 : 8, K[n]); else B.graphTo(false, 10); }) };
  };

  S[19] = function () {
    var s = '', i, R = 5;
    s += V.sheet(96, 104, 532, 88, text(362, 158, 'Why does the payment fail?', V.mid(29)), o(1, '@why')) + V.sheet(652, 104, 532, 88, text(918, 158, 'How do customers pay again?', V.mid(29)), o(1, '@how'));
    s += V.pkg(212, 260, 300, '2.4', 'bad', o(1, '@why', 2)) + V.ask(470, 336, o(1, '@why', 2), 30) + V.p(k.known('person', 918, 344, 150) + text(918, 480, 'They wait', V.mid(30, V.MUT)), o(1, '@customers', 2));
    // a bath that runs over
    s += V.p('<rect class="own" x="96" y="212" width="1088" height="428" rx="20" fill="#EDF2FA" stroke="#B9C6DC" stroke-width="2"/><path class="own" d="M97,584 H1183 V620 a19,19 0 0 1 -19,19 H116 a19,19 0 0 1 -19,-19 Z" fill="#CBD6E8"/>', o(2, 0, 3));
    s += V.p('<path class="own" d="M196,590 q150,-16 330,-6 q170,-8 300,12 q-120,26 -330,22 q-220,6 -300,-28 Z" fill="#8FB8EE" fill-opacity=".75"/>', o(2, 0, 3)) + V.p('<g class="own"><path d="M282,402 v170 M690,402 v170" stroke="#6FA3E8" stroke-width="17" stroke-linecap="round"/></g>', o(2, 0, '2@close'));
    s += V.p('<g class="own"><path d="M280,404 H692 q4,150 -94,164 H374 q-98,-14 -94,-164 Z" fill="#fff" stroke="#5B6B85" stroke-width="4" stroke-linejoin="round"/><rect x="266" y="388" width="440" height="22" rx="11" fill="#fff" stroke="#5B6B85" stroke-width="4"/><path d="M300,398 H672" stroke="#6FA3E8" stroke-width="11" stroke-linecap="round"/><path d="M390,570 l-10,16 M582,570 l10,16" stroke="#5B6B85" stroke-width="9" stroke-linecap="round"/><path d="M700,300 H604 q-20,0 -20,20 v20" fill="none" stroke="#5B6B85" stroke-width="26"/><path d="M700,300 H604 q-20,0 -20,20 v20" fill="none" stroke="#C5CEDC" stroke-width="18"/><path d="M640,288 v-22 M618,262 h44" stroke="#5B6B85" stroke-width="11" stroke-linecap="round"/><rect x="694" y="274" width="16" height="52" rx="5" fill="#8794AE"/></g>', o(2, 0, 3));
    s += V.p('<path class="own" d="M584,342 V392" stroke="#6FA3E8" stroke-width="17" stroke-linecap="round"/>', o(2, 0, '2@close')) + V.p(V.handD(668, 250, 1.05, -24, '#5F82B4', '#E3B795'), o(2, '@close', 3)) + V.pill(330, 268, 'Close the tap', 'ok', o(2, '@tap', 3), 27) + V.sheet(806, 252, 340, 230, '<g class="own"><path d="M840,330 h80 v50 h90 v-70 h90 M920,380 v56 h140" fill="none" stroke="#B4BECF" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/></g>' + text(976, 294, 'Plan of the pipes', V.mid(25, V.MUT)), o(2, '@plan', 3)) + V.pill(976, 520, 'Not now', 'plain', o(2, '@plan', 3), 25);
    // ten payments in each minute
    s += V.sheet(96, 300, 532, 340, text(124, 344, 'Failed payments', V.fz(26)), o(3, 0)); for (i = 0; i < R; i++) s += V.p(text(124, 394 + i * 52, 'Minute ' + (i + 1), V.fz(22, V.MUT, 600)), o(3, L(3, '@ten', 0) + i * 420)) + V.coins(244, 387 + i * 52, 10, 'bad', 15, 39, o(3, L(3, '@ten', 0) + i * 420));
    // what is first and what is later
    s += V.p('<rect class="own" x="652" y="104" width="532" height="88" rx="14" fill="none" stroke="#3F8F5F" stroke-width="4.500"/>', o(4, '@stop')) + V.card(652, 212, 532, 70, 'First: stop the damage', o(4, '@stop'), 'ok', 29) + V.card(96, 212, 532, 70, 'Later: find the cause', o(5, '@cause'), 'look', 29);
    s += V.sheet(652, 300, 532, 160, '', o(5, '@only')) + V.pkg(680, 320, 160, '2.3', 'ok', o(5, '@last')) + V.p(text(866, 372, 'The last', V.fz(28)) + text(866, 410, 'good state', V.fz(28)), o(5, '@last'));
    s += V.sheet(652, 480, 532, 160, '', o(6, '@traces')) + V.pkg(680, 500, 160, '2.4', 'bad', o(6, '@traces')) + V.arr('M852,560 H908', [920, 560], o(6, '@saves')) + V.p(k.known('log', 976, 548, 64) + text(1022, 546, 'Saved:', V.fz(24, V.OK)) + text(1022, 578, 'its log', V.fz(24)), o(6, '@saves'));
    return { s: s, dy: 0 };
  };

  S[20] = function () {
    k.dir = 'first-thirty';
    var s = '', B = V.board('g20', 'game', { from: 0, to: 24, y: 130, h: 92, w: 520 }), LV = [0, 1], c = V.tt(84, 462, 714, 180, o(5, '@now'), { step: 33 });
    s += frame(B, o(0)) + B.strip(function (m) { return m < 10 ? o(0) : m === 10 ? o(1, 0) : m === 11 ? o(4, 0) : o(7, '@payment'); }, 'Each minute', 0, 13) + lanes(LV) + past(B, LV, 9) + page(9, { 10: o(1, '@asks', 0, ['1@changed']), 11: o(4, '@writes', 0, ['4@writes']), 12: o(7, '@back', 0, ['7@good']) });
    s += act(B, 0, 10, 'What changed last?', 'lead', 1, '@question', 4) + act(B, 0, 11, 'Version 2.3 goes back', 'lead', 4, '@decides', 5) + dot(B, 1, 12, 'work', o(6, '@twelve')) + V.act(B.X(12.5) + 14, my(1), 'I put 2.3 back now', 'work', o(5, '@now', 6), 21) + V.act(B.X(12.5) + 14, my(1), '2.3 is back: paid', 'work', o(7, '@sees'), 21);
    // the last change
    s += V.pkg(130, 486, 150, '2.3', 'navy', o(2, '@until', 5)) + V.cx(205, 630, 'until 18:02', o(2, '@until', 5), 23, V.MUT) + V.arr('M292,542 H352', [364, 542], o(2, '@two', 5)) + V.pkg(376, 486, 150, '2.4', 'bad', o(2, '@version', 5)) + V.cx(451, 630, 'since 18:02', o(2, '@version', 5), 23, V.CLAY) + B.stem(2.05, B.ya + 4, V.C.bad[1], o(2, '@version'), 134);
    s += V.pill(664, 492, 'Not a proof', 0, o(3, '@proof', 5), 23) + V.pill(664, 552, 'But quick', 'ok', o(3, '@quick', 5), 23) + V.pill(664, 612, 'Can be taken back', 'ok', o(3, '@take', 5), 23);
    s += c.s + c.idle(0, o(5, '@now', 6)) + c.typ('c20', 0, '$ kubectl rollout undo deployment/bookshop', o(6, 0), L(6, '@command', 0) - 200, 44) + c.l(1, 'deployment.apps/bookshop rolled back', o(6, '@twelve', 0)) + V.p(V.coinD(684, 586, 27, 'ok') + '<text class="own" x="724" y="595" style="font-size:25px;font-weight:650;fill:#8FD6A6">Paid</text>', o(7, '@payment'));
    return k.typed({ s: s, dy: 0, go: V.each(7, function (n, mv) { if (n < 1) B.graphTo(false, 10); else if (n === 1) B.graphTo(mv, 10, [[200, 11, 500]]); else if (n < 4) B.graphTo(false, 11); else if (n === 4) B.graphTo(mv, 11, [[200, 12, 500]]); else if (n < 7) B.graphTo(false, 12); else B.graphTo(mv, 12, [[L(7, '@payment', 0), 13, 700]]); }) }, 7);
  };

  S[21] = function () {
    var s = '', B = V.board('g21', 'game', { from: 0, to: 24, y: 130, h: 92, w: 520 }), LV = [0, 1, 3, 9];
    s += frame(B, o(0)) + B.strip(function (m) { return m < 13 ? o(0) : m === 13 ? o(1, 0) : o(6, m === 14 ? '@fourteen' : '@fifteen'); }, 'Each minute', 0, 16) + lanes(LV) + past(B, LV, 12) + page(12, { 13: o(3, '@writes', 0, ['3@idea']) });
    s += V.pkg(246, my(3) - 26, 70, '2.5', 'grey', o(1, '@repair', '3@fight')).replace(/#8A95A9/g, '#5C6679') + act(B, 3, 13, 'Can I bring it in?', 'plain', 1, '@can', 3) + act(B, 0, 13, 'Not now', 'lead', 2, '@not', 4) + act(B, 2, 13, 'Not lost', 'sand', 3, '@writes', 5);
    s += V.p('<circle class="own" cx="' + B.X(12.5) + '" cy="' + my(1) + '" r="15" fill="none" stroke="#4F8AEA" stroke-width="4"/>', o(2, '@change', 3)) + V.act(B.X(12.5) + 20, my(1), 'One change', 'work', o(2, '@change', 4), 21);
    // the shelf for later
    s += V.p('<g class="own"><path d="M96,642 H372" stroke="#8B7355" stroke-width="7" stroke-linecap="round"/></g>' + text(196, 622, 'Later', V.fz(25, V.MUT)), o(3, '@fight')) + V.pkg(108, 584, 72, '2.5', 'grey', o(3, '@fight')).replace(/#8A95A9/g, '#5C6679');
    s += V.pill(480, 612, 'Monday', 0, o(4, '@monday', 5), 23) + V.p('<g opacity=".8">' + text(546, 620, 'He did not ask', V.fz(24, V.MUT)) + '</g>', o(4, '@asked', 5));
    s += V.pkg(440, 584, 72, '2.3', 'ok', o(5, '@version')) + V.tx(528, 620, 'stays in the shop', o(5, '@version'), 24, V.OK) + V.p('<rect class="own" x="' + (B.X(13) - 3) + '" y="' + (B.ys - 5) + '" width="' + (3 * B.S + 6) + '" height="40" rx="9" fill="none" stroke="#3F8F5F" stroke-width="4"/>', o(6, '@fifteen'));
    return { s: s, dy: 0, go: V.each(6, function (n, mv) { if (n < 1) B.graphTo(false, 13); else if (n === 1) B.graphTo(mv, 13, [[200, 14, 500]]); else if (n < 6) B.graphTo(false, 14); else B.graphTo(mv, 14, [[L(6, '@fourteen', 0), 16, 900]]); }) };
  };

  S[22] = function () {
    var s = '', B = V.board('g22', 'game', { from: 8, to: 24, y: 134, h: 186, sh: 36, w: 520 }), LX = 436, m1 = LX + 27, m2 = LX + 61 + 27, bx = function (m, y) { return V.p(''); };
    s += frame(B, o(0), 2) + B.strip(function (m) { return m < 16 ? o(0) : m === 16 ? o(2, 0) : m === 17 ? o(3, 0) : m < 23 ? o(4, L(4, '@five', 0) + (m - 18) * 230) : o(6); }, 'Each minute', 0, 23) + page(13, {}, { over: o(6, '@over') });
    // the lanes of the lead and the speaker
    s += V.lane(96, LX, 690, 54, 'Zoe', 'Lead', 'lead', o(0)) + V.lane(96, LX + 61, 690, 54, 'Leo', 'Speaker', 'sand', o(0));
    s += [[8.5, m1, 'lead'], [10.5, m1, 'lead'], [11.5, m1, 'lead'], [13.5, m1, 'lead'], [9.5, m2, 'sand']].map(function (q) { return V.p('<circle class="own" cx="' + B.X(q[0]) + '" cy="' + q[1] + '" r="8.500" fill="' + V.C[q[2]][1] + '" stroke="#fff" stroke-width="2.400"/>', o(0)); }).join('');
    s += V.pill(560, 172, 'Is it over?', 'look', o(1, '@over', 2), 28) + V.card(96, 576, 690, 62, 'Monday: one good minute, then red again', o(1, '@monday', 2), 'bad', 25);
    s += V.p('<g id="g22w"><rect class="own" x="' + (B.X(12) - 4) + '" y="' + (B.ys - 6) + '" width="' + (5 * B.S + 8) + '" height="48" rx="11" fill="none" stroke="#2F6FD8" stroke-width="5"/></g>', o(2, '@five', 4)) + V.card(96, 576, 690, 62, 'The graph needs five good minutes', o(2, '@needs', 4), 'look', 25);
    s += V.p('<g class="own"><circle cx="' + B.X(17.5) + '" cy="320" r="12" fill="#3F8F5F" stroke="#fff" stroke-width="3"/></g>', o(3, '@zero')) + V.pill(+B.X(17.5) + 74, 286, '0 percent', 'ok', o(3, '@zero', 6), 23);
    s += V.p('<rect class="own" x="' + (B.X(18) - 2) + '" y="' + (B.ys - 6) + '" width="' + (5 * B.S + 4) + '" height="48" rx="11" fill="none" stroke="#3F8F5F" stroke-width="5"/>', o(4, '@five')) + V.card(96, 576, 690, 62, 'Five minutes more: a fault has time to show', o(4, '@fault', 5), 'ok', 25);
    s += V.card(96, 576, 335, 62, 'An hour: all wait', o(5, '@hour', 6), 0, 25) + V.card(451, 576, 335, 62, 'The alarm watches', o(5, '@alarm', 6), 'ok', 25);
    s += V.act(+B.X(22.5) - 10, m1, 'The incident is over', 'lead', o(6, '@aloud'), 22, 1) + V.p('<circle class="own" cx="' + B.X(22.5) + '" cy="' + m1 + '" r="8.500" fill="#7A5FB4" stroke="#fff" stroke-width="2.400"/>', o(6, '@aloud')) + V.time(96, 580, '18:22', o(6, 0), 'ok');
    s += V.act(+B.X(22.5) - 10, m2, 'You can pay again', 'sand', o(7, '@leo'), 22, 1) + V.p('<circle class="own" cx="' + B.X(22.5) + '" cy="' + m2 + '" r="8.500" fill="#B0935E" stroke="#fff" stroke-width="2.400"/>', o(7, '@leo')) + V.card(268, 578, 518, 62, 'Without this word, some go on', o(7, '@without'), 0, 25);
    return { s: s, dy: 0, go: V.each(7, function (n, mv) {
      var a = L(2, '@five', 0); if (n < 1) B.graphTo(false, 16); else if (n === 1) B.graphTo(false, 16); else if (n === 2) B.graphTo(mv, 16, [[300, 17, 700]]); else if (n === 3) B.graphTo(mv, 17, [[200, 18, 700]]); else if (n === 4) B.graphTo(mv, 18, [[L(4, '@five', 0), 23, 1300]]); else B.graphTo(false, 23);
      if (n === 2) k.fly('g22w', mv, mv ? [[0, [-4 * B.S, 0], 0], [a, [-4 * B.S, 0], 0], [a + 200, [-4 * B.S, 0], 1, 'cubic-bezier(.45,0,.2,1)'], [a + 2200, [0, 0], 1]] : [[0, [0, 0], 1]]); else if (n === 3) k.fly('g22w', mv, mv ? [[0, [0, 0], 1], [200, [0, 0], 1], [900, [B.S, 0], 1]] : [[0, [B.S, 0], 1]]); else k.fly('g22w', false, [[0, [n < 2 ? 0 : B.S, 0], 1]]); }) };
  };
})();
