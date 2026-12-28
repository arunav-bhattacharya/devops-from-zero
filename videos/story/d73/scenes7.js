/* Steps 28 to 32: the tasks with a name, a date and a check, the second look, when less is enough, dos and don'ts, and the wheel again. */
(function () {
  var k = KIT, S = k.S, t = k.work, text = k.text, L = k.when, V = k.V73, o = V.o, db = k.db, NAVY = k.NAVY;

  S[28] = function () {
    var s = '', X = [96, 566, 702, 874, 1184], RY = [276, 382, 488], H = 100, HY = 212;
    s += V.card(240, 220, 800, 130, 'We must be more careful', o(1, '@careful', 3), 'bad', 44) + V.sign(1040, 220, 1, o(1, '@not', 3), 1.7) + V.card(96, 104, 454, 84, 'We must be more careful', o(3, 0), 'bad', 29) + V.sign(550, 104, 1, o(3, 0), 1.25);
    ['Name?', 'Date?', 'Check?'].forEach(function (q, i) { s += V.hole(240 + i * 273, 390, 254, 120, q, o(2, ['@who', '@when', '@done'][i], 3), 36, 1); });
    ['One name', 'One date', 'One check'].forEach(function (q, i) { s += V.card(574 + i * 208, 106, 194, 80, q, o(3, ['@name', '@date', '@check'][i]), 'ok', 27); });
    s += V.p('<rect class="own" x="96" y="' + HY + '" width="1088" height="52" rx="12" fill="#E3EAF5"/>' + ['Task', 'Name', 'By', 'How do we see it?'].map(function (q, i) { return text(X[i] + 18, HY + 35, q, V.fz(24, V.BLUE)); }).join(''), o(3, 0));
    var row = function (i, a, n, d, c, oa, on, od, oc) { var y = RY[i]; return V.sheet(96, y, 1088, H, '', oa) + V.p(a.map(function (q, j) { return text(X[0] + 18, y + (a.length > 1 ? 42 + j * 32 : 58), q, V.fz(24)); }).join(''), oa) + V.face(n, X[1] + 54, y + 38, 26, on) + V.cx(X[1] + 54, y + 88, n, on, 20) + V.p(text(X[2] + 18, y + 58, d, V.fz(25, V.BLUE)), od) + V.p(c.map(function (q, j) { return text(X[3] + 18, y + (c.length > 1 ? 42 + j * 32 : 58), q, V.fz(24, V.OK)); }).join(''), oc); };
    s += row(0, ['In an incident,', 'only the worker ships'], 'Tom', '14 January', ['Tom tries to ship:', 'the pipeline says stop'], o(4, 0), o(4, '@tom'), o(4, '@fourteenth'), o(5, '@tries'));
    s += V.card(330, 420, 620, 76, 'One name, not a team', o(6, '@name', 7), 'look', 31) + V.p('<rect class="own" x="' + (X[1] + 2) + '" y="' + (RY[0] + 6) + '" width="106" height="' + (H - 12) + '" rx="12" fill="none" stroke="#4F8AEA" stroke-width="4"/>', o(6, '@name', 7)) + V.cx(640, 548, 'In a team, each one waits for another one', o(6, '@thinks', 7), 25, V.MUT, 600);
    s += row(1, ['A test pays with', 'a practice bank'], 'Nina', '14 January', ['Version 2.4', 'fails the test'], o(7, '@test'), o(7, 0), o(7, '@test'), o(7, '@test+300')) + row(2, ['The graph also shows', 'each minute alone'], 'Sam', '12 January', ['18:18 stands out'], o(7, '@graph'), o(7, '@sam'), o(7, '@graph'), o(7, '@graph+300'));
    return { s: s, dy: 0 };
  };

  S[29] = function () {
    k.dir = 'first-thirty';
    var s = '', c = V.tt(84, 104, 712, 166, o(3, 0), { step: 33 }), P = V.page(816, 104, 368, 306, o(3, 0), { z: 22, st: 34, title: 'game.md' }), RY = [430, 502, 574], R = [['Tom', 'Only the worker ships'], ['Nina', 'A test pays with a practice bank'], ['Sam', 'The graph shows each minute alone']];
    s += V.p('<g class="own"><rect x="96" y="112" width="300" height="280" rx="18" fill="#fff" stroke="#8DA3C4" stroke-width="2.200"/><path d="M96,174 V130 a18,18 0 0 1 18,-18 H378 a18,18 0 0 1 18,18 V174 Z" fill="#5F82B4"/><text x="246" y="154" text-anchor="middle" style="font-size:29px;font-weight:700;fill:#fff">January</text><text x="246" y="286" text-anchor="middle" style="font-size:94px;font-weight:700;fill:#1F2A44">21</text><text x="246" y="356" text-anchor="middle" style="font-size:27px;font-weight:650;fill:#4A5670">the tasks</text></g>', o(1, '@date', 3)) + V.card(440, 140, 744, 90, 'Two weeks after the review', o(2, '@two', 3), 0, 32) + V.card(440, 262, 744, 90, '10 minutes: do each check', o(2, '@ten', 3), 'look', 32);
    R.forEach(function (r, i) { var y = RY[i]; s += V.sheet(96, y, 1088, 62, '', o(1, i ? L(1, '@tasks', 0) + i * 130 : '@tasks')) + V.face(r[0], 132, y + 31, 25, o(1, i ? L(1, '@tasks', 0) + i * 130 : '@tasks')) + V.tx(172, y + 40, r[0], o(1, i ? L(1, '@tasks', 0) + i * 130 : '@tasks'), 25) + V.tx(262, y + 40, r[1], o(1, i ? L(1, '@tasks', 0) + i * 130 : '@tasks'), 25, V.MUT, 600); });
    s += c.s + c.typ('c29', 0, '$ ./may-ship.sh Tom game.md', o(3, 0), L(3, '@small', 0) - 400, 46) + c.l(1, V.rd('STOP:') + ' an incident is open. Only Nina ships. Ask Zoe.', o(5, '@stop', 0, ['5@stop']));
    s += P.s + P.t(0, '# Incident: nobody can pay', o(3, 0)) + P.f(1, 'Level', '1', o(3, 0)) + P.f(2, 'Lead', 'Zoe', o(3, 0), 'lead') + P.f(3, 'Worker', 'Nina', o(3, 0), 'work') + P.f(4, 'Speaker', 'Leo', o(3, 0), 'sand') + P.f(5, 'Writer', 'Sam', o(3, 0), 'sand') + P.f(6, 'Over', '', o(3, 0));
    [[3, '@worker'], [6, '@over']].forEach(function (q) { s += V.p('<rect class="own" x="822" y="' + (P.Y(q[0]) - 28) + '" width="354" height="38" rx="9" fill="none" stroke="#4F8AEA" stroke-width="4"/>', o(4, q[1])); });
    s += V.act(96, 312, 'Tom ships: stop', 'grey', o(5, '@pipeline'), 24).replace(/#8A95A9/g, V.MUT) + V.act(96, 376, 'Zoe: yes', 'lead', o(5, '@zoe'), 24) + V.arr('M236,376 H290', [302, 376], o(5, '@zoe+300')) + V.act(314, 376, 'Nina ships', 'work', o(5, '@nina'), 24);
    s += V.p(V.signD(1148, RY[0] + 31, 0, 1.15), o(5, '@stop+500')) + V.p(V.signD(1148, RY[1] + 31, 0, 1.15), o(6, '@ready')) + V.pill(1060, RY[2] + 31, 'By 28 January', 'look', o(6, '@date'), 23) + V.p('<rect class="own" x="90" y="' + (RY[0] - 6) + '" width="1100" height="146" rx="18" fill="none" stroke="#3F8F5F" stroke-width="4"/>', o(7, '@check'));
    return k.typed({ s: s, dy: 0 }, 7);
  };

  S[30] = function () {
    var s = '', nm = [['Lead', 'Incident commander', 'lead'], ['Worker', 'Operations lead', 'work'], ['Speaker', 'Communications lead', 'sand'], ['Writer', 'Scribe', 'sand']];
    s += V.sheet(96, 104, 1088, 168, text(330, 152, 'A small fault, 10 minutes', V.fz(30)) + text(330, 202, 'One person, no roles', V.fz(26, V.MUT, 600)), o(1, 0)) + V.face('Emma', 190, 188, 62, o(1, 0)) + V.sheet(820, 122, 340, 132, ['09:10', '09:14', '09:19'].map(function (q, i) { return text(842, 160 + i * 36, q, V.fz(23, '#33529C', 700)) + '<rect class="own" x="920" y="' + (145 + i * 36) + '" width="' + [200, 160, 184][i] + '" height="14" rx="7" fill="#D5DEEC"/>'; }).join(''), o(2, '@times')) + V.tx(330, 252, 'The next person can read it', o(2, '@next'), 24, V.BLUE);
    s += V.sheet(96, 290, 1088, 168, '', o(3, 0)) + V.pill(214, 322, 'A long night', 0, o(3, '@night'), 23) + V.face('Zoe', 180, 400, 46, o(3, '@lead')) + V.face('Kate', 1100, 400, 46, o(3, '@away')) + V.arr('M250,430 H1024', [1038, 430], o(3, '@away'), V.C.lead[1]) + V.pill(640, 430, 'Lead', 'lead', o(3, '@away'), 24) + V.say(256, 354, 'You lead now.', 'l', o(4, '@now'), 'lead', 27) + V.say(842, 354, 'Yes, I lead.', 'r', o(4, '@yes'), 'ok', 27) + V.sign(1066, 356, 0, o(4, '@without'), .9);
    nm.forEach(function (q, i) { var x = 96 + i * 276, op = o(5, i ? L(5, '@commander', 0) + i * 200 : '@incident'); s += V.sheet(x, 476, 260, 92, text(x + 130, 512, q[0], V.mid(23, V.C[q[2]][2], 700)) + text(x + 130, 548, q[1], V.mid(23)), op, q[2]); });
    s += V.sheet(96, 584, 1088, 58, '', o(6, 0)) + V.cx(640, 622, 'Review = postmortem', o(6, '@postmortem'), 27) ;
    return { s: s, dy: 0 };
  };

  S[31] = function () { return { s: k.dos([['Say the word incident early', 'Late costs orders, early costs minutes', 2, '@say', '@because'], ['Say each change before you do it', 'Another person can say stop', 3, '@say', '@another'], ['Write the time of each change', 'The chat shows only when people wrote', 4, '@write', '@because']], [['Repair and lead at the same time', 'One of the two stops', 5, '@repair', '@one'], ['Trust an average alone', 'Look at each minute after a change', 6, '@trust', '@look'], ['A task with no name and no date', 'Nobody does it', 7, '@task', '@because']]), dy: 0 }; };

  S[32] = function () {
    var s = '', cx = 300, cy = 420, F = [['Lead', 'lead', ['lead, worker,', 'speaker, writer'], 4, '@lead'], ['Stop', 'ok', ['old version back,', 'one change at a time'], 4, '@stop'], ['Learn', 'look', ['timeline, causes,', 'tasks with a name'], 4, '@learn']];
    s += V.p(V.roadD(110, 112, 380, 104), o(1, 0, 5)) + V.p('<g transform="translate(300 164)">' + V.carD(1.25, '#5F82B4') + '</g>', o(1, 0, 5)) + V.p(V.wheelD(cx, cy, 128, 0), o(1, 0, '2@one')) + V.p(V.wheelD(cx, cy, 128, 1) + V.handD(cx - 120, cy + 42, .95, 118, '#8A8F5C', V.SKIN.Zoe) + '<g transform="translate(' + 2 * cx + ' 0) scale(-1 1)">' + V.handD(cx - 120, cy + 42, .95, 118, '#8A8F5C', V.SKIN.Zoe) + '</g>', o(2, '@one', 5)) + V.p(V.signD(cx + 118, cy - 108, 0, 1.5), o(2, '@one#2', 5));
    s += V.pill(cx, 618, 'One hand changes the system', 'ok', o(2, '@hand', 5), 24);
    s += V.time(620, 120, '18:02', o(1, 0, 4)) + V.tx(794, 160, 'Another fault, one day', o(1, '@another', 4), 28) + V.card(620, 214, 564, 86, 'Customers hear the truth', o(2, '@customers', 4), 'sand', 29) + V.card(620, 320, 564, 86, 'First: the damage stops', o(3, '@damage', 4), 'ok', 29) + V.card(620, 426, 564, 86, 'The next day: the cause', o(3, '@cause', 4), 'look', 29) + V.card(620, 532, 564, 86, 'It is not a person', o(3, '@person', 4), 0, 29);
    F.forEach(function (q, i) { var y = 104 + i * 182; s += V.sheet(560, y, 624, 166, '<rect class="own" x="580" y="' + (y + 20) + '" width="176" height="126" rx="13" fill="' + V.C[q[1]][1] + '"/><text class="own" x="668" y="' + (y + 98) + '" text-anchor="middle" style="font-size:44px;font-weight:700;fill:#fff">' + q[0] + '</text>' + q[2].map(function (z, j) { return text(784, y + 76 + j * 42, z, V.fz(30)); }).join(''), o(q[3], q[4], 5), q[1]); });
    // your turn
    var P = V.page(96, 104, 470, 536, o(5, '@empty'), { z: 26, st: 43 }); s += P.s + P.t(0, '# Incident:', o(5, '@empty')) + [['Level', '@level'], ['Lead', '@roles'], ['Worker', '@roles'], ['Speaker', '@roles'], ['Writer', '@roles']].map(function (q, i) { return P.f(i + 1, q[0], '', o(5, '@empty')); }).join('') + P.f(6, 'Over', '', o(5, '@empty')) + P.t(7.5, '## Times', o(5, '@empty'));
    [[1, 1, '@level', '#4F8AEA'], [2, 4, '@four', '#7A5FB4'], [7.5, 1, '@times', '#4F8AEA']].forEach(function (q) { s += V.p('<rect class="own" x="103" y="' + (P.Y(q[0]) - 32) + '" width="456" height="' + (q[1] * 43 - 1) + '" rx="10" fill="none" stroke="' + q[3] + '" stroke-width="4"/>', o(6, q[2])); });
    s += V.sheet(620, 150, 564, 190, k.num(662, 196, 1, o(0)).replace(/^<g class="part[^>]*>/, '<g>') + text(694, 206, 'Copy incident.md', V.fz(31)) + text(694, 250, 'into your repository', V.fz(31)), o(5, '@put')) + V.arr('M566,245 H602', [614, 245], o(5, '@repository')) + V.sheet(620, 380, 564, 190, k.num(662, 426, 2, o(0)).replace(/^<g class="part[^>]*>/, '<g>') + text(694, 436, 'Tell your team', V.fz(31)) + text(694, 480, 'where it is', V.fz(31)), o(7, '@tell'));
    return { s: s, dy: 0 };
  };
})();
