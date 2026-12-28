/* Steps 8 to 12: the fire brigade with its four jobs, the roles that somebody must say, what an incident is, its three levels, and two jobs at one time. */
(function () {
  var k = KIT, S = k.S, t = k.work, text = k.text, L = k.when, V = k.V73, o = V.o, db = k.db, NAVY = k.NAVY, P = PRO;

  // the scene of steps 8 and 9. water(o) = the way of the water from the hose into the window
  var HOUSE = [316, 424, 3.4], FEET = { lead: [628, 598], w1: [452, 570], w2: [508, 592], talk: [828, 594], wr: [992, 598] };
  var WQ = P.Q(0, 0, 18.5, -24, 18.5), WIN = [Math.round(HOUSE[0] + HOUSE[2] * WQ[0]), Math.round(HOUSE[1] + HOUSE[2] * WQ[1])];
  var house = function (op) { return V.p(k.halo(HOUSE[0], HOUSE[1] + 40, 190, 70) + k.draw('HomeHouse', HOUSE[0], HOUSE[1], HOUSE[2], { tone: 'blue' }), op); };
  var fire = function (op) { return V.p(V.smoke(WIN[0] - 8, WIN[1] - 26, '#7E8BA3', 6) + '<g class="own" transform="translate(' + WIN[0] + ' ' + WIN[1] + ')"><path d="M-20,20 q-10,-18 4,-34 q0,12 8,14 q-2,-22 10,-34 q0,18 12,28 q12,12 2,28 Z" fill="#D9795F" stroke="#B4553F" stroke-width="1.600"/><path d="M-8,20 q-4,-12 6,-20 q8,8 8,20 Z" fill="#F3C98B"/></g>', op); };
  var water = function (op) { return V.p('<g class="own" fill="none" stroke-linecap="round"><path d="M430,474 Q400,400 ' + (WIN[0] + 14) + ',' + WIN[1] + '" stroke="#6FA3E8" stroke-width="11" stroke-opacity=".8"/><path d="M430,474 Q400,400 ' + (WIN[0] + 14) + ',' + WIN[1] + '" stroke="#DCEBFF" stroke-width="4"/></g>', op); };
  var hose = function (op) { return V.p('<g class="own" fill="none" stroke-linecap="round"><path d="M430,474 L468,500 Q548,544 590,504 Q630,466 700,474" stroke="#7C2F1D" stroke-width="11"/><path d="M430,474 L468,500 Q548,544 590,504 Q630,466 700,474" stroke="#C9574A" stroke-width="7"/><path d="M424,469 l22,15" stroke="#46536E" stroke-width="13"/></g>', op); };
  var engine = function (op) { return V.p('<g class="own" transform="translate(720 330) scale(3.1)">' + k.ENGINE73 + '</g>', op); };
  var board = function (lines, op) { var x = 1022, y = 420; return V.p('<g class="own"><path d="M' + (x + 14) + ',' + (y + 120) + ' v62 M' + (x + 134) + ',' + (y + 120) + ' v62" stroke="#8B7355" stroke-width="6" stroke-linecap="round"/><rect x="' + x + '" y="' + y + '" width="150" height="126" rx="8" fill="#fff" stroke="#8B7355" stroke-width="4"/></g>', op) + lines.map(function (q, i) { return V.p(text(x + 10, y + 34 + i * 40, q[0], V.fz(20, '#33529C', 700)) + text(x + 66, y + 34 + i * 40, q[1], V.fz(20, V.INK, 600)), q[2]); }).join(''); };
  var folk = { lead: ['cu15', 1], w1: ['cu6', 1], w2: ['work2', 2], talk: ['cu4', 1], wr: ['site', 2] };
  var man = function (r, op) { return V.fireman(folk[r][0], folk[r][1], FEET[r][0], FEET[r][1], 1.95, op, r === 'lead'); };
  var NB = function (op) { return [['cu2', 882], ['cu14', 922], ['cu20', 960]].map(function (q, i) { return V.p(k.halo(q[1], 520 + i * 6, 34, 12) + k.draw('Figure', q[1], 520 + i * 6, 1.8, { who: q[0], flip: 1 }), op); }).join(''); };

  S[8] = function () {
    var s = V.ground(o(1, 0)) + house(o(1, 0)) + fire(o(1, 0, '6@water')) + engine(o(1, '@brigade', 0));
    s += man('lead', o(2, 0)) + V.pill(628, 620, 'Leads, no hose', 'lead', o(2, '@holds'), 21);
    s += hose(o(3, '@works')) + water(o(3, '@hose')) + man('w1', o(3, 0)) + man('w2', o(3, 0));
    s += NB(o(4, 0)) + man('talk', o(4, 0)) + V.say(706, 318, 'You are safe here', 'd', o(4, '@talks', 5), 0, 22);
    s += board([['21:04', 'arrived', o(5, '@arrived')], ['21:06', 'water', o(5, '@water')], ['21:15', 'all out', o(5, '@all')]], o(5, '@board')) + man('wr', o(5, 0));
    s += V.p(V.smoke(WIN[0] - 8, WIN[1] - 26, '#DDE3EE', 5), o(6, '@water')) + V.pill(560, 142, 'First the water', 'ok', o(6, '@water'), 25) + V.p('<g class="own" opacity=".75"><rect x="690" y="121" width="250" height="42" rx="21" fill="#EEF1F6" stroke="#B4BECF" stroke-width="1.800"/><text x="815" y="150" text-anchor="middle" style="font-size:23px;font-weight:650;fill:#4A5670">Later: who? why?</text></g>', o(6, '@question'));
    return { s: s, dy: 0 };
  };

  S[9] = function () {
    var s = V.ground(o(0)) + house(o(0)) + V.p(V.smoke(WIN[0] - 8, WIN[1] - 26, '#DDE3EE', 5), o(0)) + engine(o(0)) + hose(o(0)) + water(o(0)) + man('lead', o(0)) + man('w1', o(0)) + man('w2', o(0)) + NB(o(0)) + man('talk', o(0)) + board([['21:04', 'arrived', o(0)], ['21:06', 'water', o(0)], ['21:15', 'all out', o(0)]], o(0)) + man('wr', o(0));
    var R = [['Leads', 'lead', 628, 'Zoe', '@leads'], ['Works', 'work', 480, 'Nina', '@works'], ['Talks', 'sand', 828, 'Leo', '@talks'], ['Writes', 'sand', 992, 'Sam', '@writes']];
    R.forEach(function (r) { s += V.pill(r[2], 620, r[0], r[1], o(1, r[4]), 24); });
    // the team, over the street
    s += V.sheet(116, 118, 560, 178, '', o(2, '@team'));
    ['Zoe', 'Nina', 'Leo', 'Sam'].forEach(function (n, i) { var x = 186 + i * 140, r = R[i]; s += V.face(n, x, 176, 44, o(2, L(2, '@team', 0) + i * 120)) + V.pill(x, 258, r[0], r[1], o(2, L(2, '@same', 0) + i * 160, 3), 22) + V.pill(x, 258, n, 0, o(3, 0), 22) + V.ask(x + 38, 142, o(3, L(3, '@little', 0) + i * 120), 17); });
    // the brigade trains each week, and its jackets show it
    s += V.sheet(716, 118, 448, 178, text(740, 156, 'The brigade trains', V.fz(25)), o(4, '@trains')) + [0, 1, 2, 3].map(function (i) { var x = 740 + i * 104; return V.p('<g class="own"><rect x="' + x + '" y="176" width="92" height="100" rx="10" fill="#F4F7FC" stroke="#8DA3C4" stroke-width="1.800"/><path d="M' + x + ',202 V186 a10,10 0 0 1 10,-10 h72 a10,10 0 0 1 10,10 V202 Z" fill="#5F82B4"/></g>' + V.signD(x + 46, 240, 0, 1.15), o(4, L(4, '@trains', 0) + 150 + i * 170)); }).join('');
    R.forEach(function (r) { s += V.p('<rect class="own" x="' + (r[2] - V.pw(r[0], 24) / 2 - 6) + '" y="592" width="' + (V.pw(r[0], 24) + 12) + '" height="56" rx="28" fill="none" stroke="#4F8AEA" stroke-width="4.500"/>', o(4, '@jacket', 5)); });
    s += V.say(122, 312, 'Who does what?', 'u', o(5, '@say'), 'lead', 30, 186);
    return { s: s, dy: 0 };
  };

  S[10] = function () {
    var s = '', Q = [['Do customers feel it?', [2, '@customers'], 'yes'], ['Must a second team help?', [3, '@must']], ['Still there after one hour?', [3, '@still']]], i;
    s += V.man('Zoe', 206, 616, 5.4, o(1, 0));
    s += V.card(460, 200, 560, 84, 'A small fault', o(1, '@small', 2), 0, 30) + V.card(460, 320, 560, 84, 'A big fault', o(1, '@fault', 2), 0, 30) + V.p(text(1064, 254, 'No roles', V.fz(26, V.MUT)), o(1, '@fault', 2)) + V.p(text(1064, 374, 'Roles', V.fz(26, V.BLUE)), o(1, '@team', 2)) + V.pill(740, 466, 'Which one is it? A sign is needed', 'look', o(1, '@sign', 2), 27);
    Q.forEach(function (q, j) { var y = 190 + j * 92; s += V.sheet(380, y, 804, 78, text(412, y + 49, q[0], V.fz(30)) , o(q[1][0], q[1][1])); s += V.p('<rect class="own" x="1040" y="' + (y + 13) + '" width="122" height="52" rx="12" fill="#F4F7FC" stroke="#B4C1D8" stroke-width="2" stroke-dasharray="7 6"/>', o(q[1][0], q[1][1], j ? 0 : '5@one')); });
    s += V.p('<rect class="own" x="1040" y="203" width="122" height="52" rx="12" fill="#2F6FD8"/><text class="own" x="1101" y="239" text-anchor="middle" style="font-size:28px;font-weight:700;fill:#fff">Yes</text>', o(5, '@one'));
    s += V.pill(782, 138, 'An incident: before all other work', 'look', o(5, '@incident', 0, ['5@incident']), 32);
    s += V.say(380, 486, 'This is an incident', 'l', o(6, '@says', 7), 'lead', 30) + V.pill(956, 518, 'From now, the roles count', 0, o(6, '@roles', 7), 25);
    s += V.sheet(380, 482, 390, 150, text(406, 524, 'Too early', V.fz(26)) + text(406, 578, 'Some minutes of talk', V.fz(26, V.MUT, 600)), o(7, '@early')) + V.sheet(794, 482, 390, 150, text(820, 524, 'Too late', V.fz(26, V.CLAY)), o(8, '@late'), 'bad') + V.coins(832, 568, 10, 'bad', 14, 36, o(8, '@ten')) + V.tx(820, 616, 'in each minute', o(8, '@each'), 23, V.CLAY, 600);
    s += V.pill(782, 500, 'The first ideas are used up', 'look', o(4, '@ideas', 5), 28);
    return { s: s, dy: 0 };
  };

  S[11] = function () {
    var s = '', R = [[2, 'Level 1', 'Nobody can pay', '@level', '@pay', 3, 'Now, also at night', '@now', 'Each minute costs orders', '@because'], [4, 'Level 2', 'The search is broken', '@level', '@search', 5, 'Today', '@today', 'They can still buy', '@still'], [6, 'Level 3', 'No customer sees it', '@level', '@no', 6, 'A ticket', '@ticket', 'A line in the list of work', '@line']], cy = [96 + 14, 294, 478], H = 162;
    // a small page for each level
    var pg = function (x, y, kind) { var a = '<g class="own"><rect x="' + x + '" y="' + y + '" width="176" height="126" rx="10" fill="#fff" stroke="#8DA3C4" stroke-width="2"/><path d="M' + x + ',' + (y + 24) + ' V' + (y + 10) + ' a10,10 0 0 1 10,-10 h156 a10,10 0 0 1 10,10 V' + (y + 24) + ' Z" fill="' + (kind === 3 ? '#D9A08F' : '#DCE5F4') + '"/>'; if (kind === 1) a += '<rect x="' + (x + 28) + '" y="' + (y + 46) + '" width="120" height="50" rx="10" fill="#C9D3E3"/><text x="' + (x + 88) + '" y="' + (y + 79) + '" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#fff">Pay</text></g>' + V.signD(x + 148, y + 98, 1, 1.05);
      else if (kind === 2) a += '<rect x="' + (x + 14) + '" y="' + (y + 36) + '" width="148" height="28" rx="8" fill="#E3E7EF" stroke="#B4BECF" stroke-dasharray="6 5" stroke-width="1.800"/>' + [0, 1, 2].map(function (i) { return '<rect x="' + (x + 14 + i * 51) + '" y="' + (y + 76) + '" width="44" height="38" rx="5" fill="#C6D8F3"/>'; }).join('') + '</g>' + V.signD(x + 152, y + 50, 1, .8);
      else a += '<path d="M' + (x + 16) + ',' + (y + 48) + ' h110 M' + (x + 16) + ',' + (y + 70) + ' h140 M' + (x + 16) + ',' + (y + 92) + ' h84" stroke="#C3CDDD" stroke-width="9" stroke-linecap="round"/></g>'; return a; };
    s += V.man('Zoe', 200, 600, 5, o(1, 0, 2)) + V.cx(740, 300, 'Wake twelve people?', o(1, '@wake', 2), 40) + V.pill(740, 372, 'Three levels', 'look', o(1, '@three', 2), 34);
    s += [1, 2].map(function (i) { return V.hole(96, cy[i], 1088, H, '', o(2, 0, i === 1 ? 4 : 6)); }).join('');
    R.forEach(function (r, i) { var y = cy[i], kind = i === 0 ? 'bad' : 0; s += V.sheet(96, y, 1088, H, V.p(pg(116, y + 18, i + 1), o(r[0], r[3])) , o(r[0], r[3]), 0);
      s += V.p('<rect class="own" x="322" y="' + (y + 24) + '" width="118" height="42" rx="12" fill="' + ['#B4553F', '#5F82B4', '#8794AE'][i] + '"/><text class="own" x="381" y="' + (y + 53) + '" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#fff">' + r[1] + '</text>', o(r[0], r[3])) + V.tx(322, y + 116, r[2], o(r[0], r[4]), 29);
      s += V.p(text(720, y + 60, r[6], V.fz(29, V.BLUE)), o(r[5], r[7])) + V.p(text(720, y + 108, r[8], V.fz(25, V.MUT, 600)), o(r[5], r[9])); });
    s += V.p('<g class="own"><path d="M1130,' + (cy[1] + 122) + ' V' + (cy[0] + 98) + '" stroke="#2F6FD8" stroke-width="9" stroke-linecap="round"/><path d="M1108,' + (cy[0] + 104) + ' L1130,' + (cy[0] + 70) + ' L1152,' + (cy[0] + 104) + ' Z" fill="#2F6FD8" stroke="#2F6FD8" stroke-width="3" stroke-linejoin="round"/></g>', o(7, '@higher'));
    return { s: s, dy: 0 };
  };

  S[12] = function () {
    var s = '', N = ['30', '27', '24', '21', '18', '15'], ry = [104, 368], X = function (i) { return 330 + i * 142; }, off = 5;
    var row = function (y, head, op, op2) { return V.sheet(96, y, 1088, 214, '', op) + V.tx(124, y + 46, head, op, 27); };
    // the mouth and the pen
    s += row(ry[0], 'Count aloud', o(1, 0, off)) + row(ry[1], 'Write your address', o(1, '@ten', off)) + V.p('<g class="own"><path d="M136,224 q46,-34 92,0 q-46,46 -92,0 Z" fill="#C98F80" stroke="#8E4F41" stroke-width="3" stroke-linejoin="round"/><path d="M146,224 q36,12 72,0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></g>', o(1, 0, off));
    s += V.p('<g class="own" transform="translate(178 500) rotate(38)"><rect x="-9" y="-58" width="18" height="86" rx="3" fill="#5F82B4" stroke="#33529C" stroke-width="2"/><path d="M-9,28 L0,52 L9,28 Z" fill="#F1E3CF" stroke="#33529C" stroke-width="2" stroke-linejoin="round"/><path d="M-3,43 L0,52 L3,43 Z" fill="#24345A"/></g>', o(1, '@ten', off));
    var tile = function (i, y, a, op, pale) { return V.p('<rect class="own" x="' + (X(i) - 54) + '" y="' + y + '" width="108" height="78" rx="14" fill="#DCE8FA" stroke="#4F8AEA" stroke-width="2.200"/><text class="own" x="' + X(i) + '" y="' + (y + 54) + '" text-anchor="middle" style="font-size:38px;font-weight:700;fill:' + V.BLUE + '">' + a + '</text>', op); };
    s += tile(0, 184, '30', o(2, '@thirty#2', off)) + tile(1, 184, '27', o(2, '@seven', off)) + tile(2, 184, '24', o(2, '@four', off));
    // the pen writes, and the numbers stop
    s += V.p('<path class="own" d="M276,534 H1150" stroke="#B4C1D8" stroke-width="2.500"/>', o(1, '@ten', off)) + V.tx(700, 522, '12 Garden', o(3, '@write', off), 40, V.BLUE) + V.p('<rect class="own" x="' + (X(3) - 66) + '" y="174" width="' + (2 * 142 + 0) + '" height="98" rx="14" fill="#FBF3DC" stroke="#C9A24A" stroke-width="2.200" stroke-dasharray="9 8"/>' + text(X(4) - 66, 232, 'Silence', V.mid(28, '#6E5317')), o(4, '@stops', off)) + tile(5, 184, '21', o(4, '@because', off)) + V.p('<rect class="own" x="978" y="476" width="172" height="66" rx="14" fill="#FBF3DC" stroke="#C9A24A" stroke-width="2.200" stroke-dasharray="9 8"/>' + text(1064, 518, 'The pen stops', V.mid(23, '#6E5317')), o(4, '@because', off)) + V.pill(640, 622, 'Both jobs need words', 'look', o(4, '@words', off), 26);
    // the same with Nina
    s += V.man('Nina', 214, 616, 5.4, o(5, 0)) + V.sheet(390, 116, 794, 220, text(420, 164, 'Her answer', V.fz(27)), o(5, '@boss')) + V.face('cu19', 466, 246, 46, o(5, '@boss')) + V.say(540, 212, 'How long will it take?', 'l', o(5, '@how'), 0, 28) + V.tx(930, 258, 'It ...', o(6, '@answer'), 34, V.BLUE);
    k.dir = 'first-thirty'; s += t.term(390, 372, 794, 190, 'Terminal', o(5, '@repairs')) + t.cmd(402, 440, 770, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">first-thirty</tspan> <tspan fill="#3FD36B">kubectl</tspan> rollout <tspan fill="#E9EBEE">█</tspan>', o(5, '@repairs'));
    s += V.pill(787, 616, 'One of them waits, or goes wrong', 'bad', o(6, '@waits'), 27);
    return { s: s, dy: 0 };
  };
})();
