/* Steps 14 to 18: Alloy between Docker and Loki, where the label comes from, two files for one start, one moment on both sides, and the fault again. */
(function () {
  var k = KIT, S = k.S, t = k.work, A = k.LO, G = k.graf, D = G.d, K = k.tokd, p = A.p, L = k.when, each = A.each, big = A.big, mid = A.mid, mono = A.mono, SV = A.SV, HW = SV[2][2], E = 'cubic-bezier(.45,0,.2,1)';

  // step 14: the way of a line
  S[14] = function () {
    var s = '', Y = 116, H = 270, i, q3 = [0, 1, 2];
    s += A.box(SV[2][1], 'homework', 96, 184, 236, 132, { on: 0, now: ['1@programs'] }, { fs: 27, c: HW }) + p(A.sheet(392, Y, 236, H) + k.whale(442, 160, 60) + big(482, 171, 'Docker', 32, 0, 'start') + mono(510, 366, '1c73f0e27b5b…', 21, '#46536C', 'middle'), { on: 0, now: ['1@docker', '6@docker'] });
    s += p(A.sheet(948, Y, 236, H) + k.known('loki', 990, 160, 54) + big(1028, 171, 'Loki', 32, 0, 'start') + q3.map(function (i) { return A.shelfD(964, 200 + i * 58, 204, 48, SV[i][2]) + mid(976, 229 + i * 58, SV[i][0], 20, SV[i][2]); }).join(''), { on: 0, now: ['1@loki'] });
    s += A.ar('M340,250 H374', 388, 250, 0, '#5F78A6', { on: 1, wait: '@print' }) + p(A.book(420, 206, 40, 54, HW) + A.book(466, 206, 40, 54, HW), { on: 1, wait: '@writes' });
    s += A.dash(692, Y, 192, H, { on: 1, off: '2@helper', wait: '@nothing' }, 14, 1) + p(big(788, 244, 'nobody', 34, A.CLAY) + mid(788, 284, 'brings them', 27, A.RED, 'middle'), { on: 1, off: '2@helper', wait: '@nothing' });
    var al = function (o, off, nm) { return p(A.sheet(692, Y, 192, H) + k.known('alloy', 788, 176, 88, off ? { state: 'off' } : 0) + (nm ? big(788, 258, 'Alloy', 36, off ? '#7D879A' : '#1F4C9A') : '') + (nm ? mid(788, 292, off ? 'stopped' : 'a collector', 26, off ? A.RED : '#46536C', 'middle') : ''), o); };
    s += al({ on: 2, off: '2@alloy', wait: '@helper' }) + al({ on: 2, off: '5@stops', now: ['2@alloy', '3@alloy'], wait: '@alloy' }, 0, 1) + al({ on: 5, off: '6@back', wait: '@stops' }, 1, 1) + al({ on: 6, now: ['6@alloy'], wait: '@back' }, 0, 1);
    s += A.ar('M636,250 H672', 686, 250, 0, A.BLUE, { on: 3, wait: '@reads' }) + A.ar('M892,250 H928', 942, 250, 0, A.BLUE, { on: 4, wait: '@sends' });
    // the question to Docker and its answer
    s += p(A.sheet(96, 420, 1088, 222), { on: 1, wait: '@docker' }) + p(mid(640, 500, 'The programs only print.', 38, 0, 'middle') + mid(640, 566, 'Docker writes it down.', 38, 0, 'middle'), { on: 1, off: 3, wait: '@docker' });
    s += p(k.known('alloy', 150, 474, 54) + mid(192, 484, 'Which containers run here?', 32), { on: 3, off: 4, wait: '@asks+350' }) + p(k.whale(150, 582, 60), { on: 3, off: 4, wait: '@run' }) + q3.map(function (i) { return A.pill(200 + i * 232, 550, 216, 64, SV[i][0], 'blue', { on: 3, off: 4, wait: L(3, '@run', 0) + i * 200 }, { z: 28 }); }).join('');
    s += p(mono(330, 542, '/hand-in  503  no connection ...', 30), { on: 4, off: 5, wait: 0 }) + A.tag(120, 506, 'homework', HW, { on: 4, off: 5, now: ['4@label'], wait: '@label' }, { z: 30 }) + A.clock(996, 500, '1 second', { on: 4, off: 5, now: ['4@second'], wait: '@second' }, 22);
    s += p(big(640, 548, 'The programs do not know Alloy', 40), { on: 5, off: '5@stops', wait: '@programs' });
    s += p(big(640, 512, 'Alloy is away', 40, A.CLAY), { on: 5, off: 6, wait: '@stops+350' }) + p(A.yes(250, 580) + big(280, 594, 'the students can still hand in', 40, A.GRN, 'start'), { on: 5, off: 6, wait: '@students' });
    s += p(big(640, 512, 'Docker keeps the lines', 40, 0) , { on: 6, wait: '@keeps+350' }) + p(big(640, 590, 'Alloy goes on where it stopped', 40, A.GRN), { on: 6, wait: '@goes' });
    // lines on their way
    s += p('<g id="l14">' + A.book(512, 206, 40, 54, HW) + '</g>', { on: 3, off: 5, wait: '@line' }) + q3.map(function (i) { return p('<g id="w14' + i + '">' + A.book(420 + i * 46, 276, 40, 54, HW) + '</g>', { on: 5, wait: L(5, '@stops', 0) + 500 + i * 400 }); }).join('');
    s += p(A.book(1090, 319, 22, 32, HW), { on: 4, wait: L(4, '@sends', 0) + 900 }) + p(A.book(1115, 319, 22, 32, HW) + A.book(1140, 319, 22, 32, HW), { on: 6, wait: L(6, '@goes', 0) + 1100 });
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      if (n === 3) { var a = L(3, '@reads', 0); k.fly('l14', mv, [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 900, [256, 100], 1]]); }
      else if (n === 4) { var b = L(4, '@sends', 0); k.fly('l14', mv, [[0, [256, 100], 1], [b, [256, 100], 1, E], [b + 900, [572, 104], 1], [b + 1000, [572, 104], 0]]); }
      else k.see('l14', 0);
      q3.forEach(function (i) { var g = [672 - i * 24, 36]; if (n === 6) { var c = L(6, '@goes', 0) + i * 200; k.fly('w14' + i, mv, [[0, [0, 0], 1], [c, [0, 0], 1, E], [c + 1000, g, 1], [c + 1100, g, 0]]); } else k.see('w14' + i, 1); });
    }) };
  };

  // step 15: the name that Compose writes on a container
  S[15] = function () {
    var s = '', e = A.ide(96, 352, 704, 290, 'loki/config.alloy', { on: 4, wait: 0 }, 34), st = K.s, kk = K.k, i;
    s += A.box(0, '1c73f0e27b5b', 96, 110, 420, 126, { on: 0, off: '7@new', now: ['1@container'] }, { fs: 34, c: HW }) + A.box(0, '138332b000e8', 96, 110, 420, 126, { on: 7, now: ['7@number'], wait: '@new' }, { fs: 34, state: 'new' }) + p(big(580, 208, '?', 104, '#5F7FA8'), { on: 1, off: '3@writes', wait: '@know' });
    s += p(A.sheet(700, 104, 484, 222) + mono(724, 142, 'compose.yaml', 23, '#46536C'), { on: 2, now: ['2@file'], wait: '@file' }) + p(mono(724, 184, 'services:', 24), { on: 2, wait: '@file' });
    for (i = 0; i < 3; i++) s += p((i === 2 ? '<rect class="hl" x="744" y="' + (194 + i * 38) + '" width="200" height="38" rx="8"/>' : '') + mono(752, 221 + i * 38, SV[i][0] + ':', 25, SV[i][2], 0, 700), { on: 2, now: i === 2 ? ['2@name'] : [], wait: L(2, '@service', 0) + i * 160 });
    s += p('<g id="n15"><rect class="own" x="96" y="254" width="560" height="66" rx="10" fill="#FFFEFA" stroke="' + HW + '" stroke-width="2.6"/>' + mono(114, 295, 'com.docker.compose.service = homework', 22, 0, 0, 700) + '</g>', { on: 3, wait: '@writes' }) + A.ar('M740,306 H680', 666, 296, 180, HW, { on: 3, off: 4, wait: '@writes' });
    s += p('<rect class="own" x="96" y="352" width="1088" height="290" rx="14" fill="#F3F6FB" stroke="#C3CDDD" stroke-width="2"/>' + big(640, 484, 'The number says no name', 44) , { on: 1, off: '3@alloy', wait: '@number' }) + p('<rect class="own" x="96" y="352" width="1088" height="290" rx="14" fill="#F3F6FB" stroke="#C3CDDD" stroke-width="2"/>' + k.known('alloy', 330, 497, 104) + big(420, 513, 'Alloy reads this name', 46, '#1F4C9A', 'start'), { on: 3, off: 4, wait: '@alloy' });
    s += e.s + [[14, 'discovery.relabel ' + st('"campus"') + ' {'], ['', '  ...'], [17, '  source_labels = [', ['4@first']], [18, '    ' + st('"__meta_..._docker_compose_service"') + ',', ['4@name']], [19, '  ]'], [20, '  target_label = ' + st('"service"'), ['5@second']]].map(function (q, i) { return e.l(i, q[0], q[1], { on: 4, now: q[2] || [], wait: 0 }); }).join('');
    s += A.pill(824, 352, 360, 134, ['take the name', 'that Compose wrote'], 'blue', { on: 4, off: 6, wait: '@take' }, { z: 36 }) + A.pill(824, 508, 360, 134, ['call it service', 'the choice of Alice'], 'blue', { on: 5, off: 6, wait: '@write' }, { z: 36 });
    s += p(A.sheet(824, 352, 360, 134) + mono(848, 392, 'prometheus.yml', 22, '#46536C') + '<rect class="own" x="842" y="418" width="126" height="44" rx="9" fill="#CFE8DF" stroke="#3F8F5F" stroke-width="2.4"/>' + mono(850, 449, 'service', 25, A.GRN, 0, 700) + mono(958, 449, ': homework', 25), { on: 6, now: ['6@settings'], wait: '@same' }) + p('<rect class="own" x="366" y="' + (e.y(5) - 18) + '" width="118" height="37" rx="8" fill="none" stroke="#6BC08F" stroke-width="3.6"/>', { on: 6, off: 7, wait: '@same' }) + A.pill(824, 508, 360, 134, ['one name', 'on both sides'], 'ok', { on: 6, off: 7, wait: '@both' }, { z: 40 });
    s += A.shelf(824, 508, 360, 134, 2, { on: 7, now: ['7@shelf'], wait: '@lines' }, { z: 26, tw: 180 }) + p(A.book(1036, 530, 50, 70, HW) + A.book(1096, 530, 50, 70, '#3F8F5F'), { on: 7, wait: '@lines' });
    return { s: s, dy: 0, go: each(7, function (n, mv) { if (n === 3) { var a = L(3, '@writes', 0); k.fly('n15', mv, [[0, [560, 10], 1], [a + 100, [560, 10], 1, E], [a + 1000, [0, 0], 1]]); } else k.see('n15', 1); }) };
  };

  // step 16: two files, one start
  S[16] = function () {
    k.dir = 'campus-logs';
    var s = '', T = A.term(96, 396, 1088, 246, { on: 6, wait: 0 }), i, c = function (sign, name, X, Y, o, f0) { return A.box(sign, name, X, Y, 188, 68, o, Object.assign({ fs: 20 }, f0)); }, P1 = '#5F7FA8', cell = [[120, 152], [324, 152], [528, 152], [120, 226], [324, 226], [528, 226], [120, 300]];
    s += p('<rect class="hl" x="89" y="97" width="650" height="288" rx="21"/><rect class="own" x="96" y="104" width="636" height="274" rx="16" fill="#F3F7FD" stroke="#8DA3C4" stroke-width="2"/>', { on: 0, now: ['1@campus'] }) + p(mid(120, 137, 'on the laptop of Alice', 23, '#46536C'), { on: 0, off: '5@read' }) + p(mono(120, 137, 'compose.yaml', 24, '#1F4C9A', 0, 700), { on: 5, now: [], wait: '@read' });
    for (i = 0; i < 3; i++) s += c(SV[i][1], SV[i][0], cell[i][0], cell[i][1], { on: 0, now: ['1@three'] }, { c: SV[i][2] });
    s += c('prometheus', 'Prometheus', 120, 226, { on: 0, now: ['1@prometheus'] }, { c: P1 }) + c('grafana', 'Grafana', 324, 226, { on: 0, now: ['1@grafana'] }, { c: P1 }) + c('person', 'students', 528, 226, { on: 2, now: ['2@script'], wait: '@script' }, { c: '#8C6F93' }) + c('redis', 'store', 120, 300, { on: 3, now: ['3@store'], wait: '@store' }, { c: '#7E6A52' }) + p(mid(324, 342, 'the work of the students', 25, '#46536C'), { on: 3, wait: '@work' });
    var N = [['loki', 'Loki', '4@loki', 152, '#C27A1C'], ['alloy', 'Alloy', '4@alloy', 226, '#B95A2C'], ['phone', 'messages', '4@phone', 300, '#6B7690']];
    s += p('<rect class="hl" x="757" y="97" width="434" height="288" rx="21"/><rect class="own" x="764" y="104" width="420" height="274" rx="16" fill="#FFF9EF" stroke="#D9A45C" stroke-width="2"/>' + mono(788, 137, 'compose.loki.yaml', 24, '#8A5210', 0, 700), { on: 4, now: ['4@file'], wait: '@second' });
    N.forEach(function (q) { s += c(q[0], q[1], 788, q[3], { on: 4, off: '7@starts', now: [q[2]], wait: '@' + q[2].slice(2) }, { off: 1 }) + c(q[0], q[1], 788, q[3], { on: 7, now: q[1] === 'Loki' ? ['8@loki'] : [], wait: '@starts' }, { c: q[4] }); });
    s += p(mid(994, 194, 'keeps', 25, '#46536C'), { on: 4, wait: '@loki' }) + p(mid(994, 268, 'brings', 25, '#46536C'), { on: 4, wait: '@alloy' }) + p(mid(994, 342, 'plays a phone', 25, '#46536C'), { on: 4, wait: '@phone' });
    s += p('<g class="own"><circle cx="748" cy="241" r="25" fill="#1F4C9A" stroke="#fff" stroke-width="4"/><path d="M748,230 v22 M737,241 h22" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>', { on: 6, wait: '@adds' });
    var F1 = k.file(150, 512, 'compose.yaml', { on: 5, off: 6, now: ['5@files'], wait: '@files' }, { w: 330 }), F2 = k.file(560, 512, 'compose.loki.yaml', { on: 5, off: 6, now: ['5@files'], wait: L(5, '@files', 0) + 200 }, { w: 330 });
    s += p(A.sheet(96, 396, 1088, 246), { on: 0, off: 6 }) + p(big(640, 534, 'What runs already', 48), { on: 0, off: 4 }) + p(big(640, 534, 'What is new', 48, '#8A5210'), { on: 4, off: 5, wait: '@new' }) + p(big(150, 470, 'Compose can read both', 40, '#1F4C9A', 'start'), { on: 5, off: 6, wait: '@read' }) + F1.s + F2.s;
    s += T.s;
    s += T.t('t16a', 0, '$ docker compose -f compose.yaml \\', { on: 6, now: ['6@option'] }, 260, 42) + T.t('t16b', 1, '  -f compose.loki.yaml up -d --wait', { on: 6, now: ['6@second'], wait: 1840 }, 1900, 42) + T.l(2, ' Container campus-logs-alloy-1 Healthy', { on: 7, wait: '@command' });
    s += T.l(3, '$ curl localhost:3100/ready', { on: 8, now: ['8@asks'], wait: '@asks' }) + T.l(4, 'ready', { on: 8, wait: '@it' }) + p(k.tick(196, T.y(4)), { on: 8, wait: '@it' }) + A.clock(970, 496, 'about 16 s', { on: 8, wait: '@then' }, 23);
    return k.typed({ s: s, dy: 0 }, 8);
  };

  // step 17: one more data source; then one moment on both sides
  S[17] = function () {
    var s = '', e = A.ide(96, 404, 1088, 238, 'grafana/loki.yaml', { on: 2, off: 3, wait: 0 }, 36), st = K.s, kk = K.k, X = 640, TY = 316, a = { on: 3, wait: 0 };
    s += A.app('grafana', 'Grafana', 96, 104, 270, 272, { on: 0, off: 3, now: ['1@grafana'] }, 120) + A.app('prometheus', 'Prometheus', 800, 104, 384, 126, { on: 0, off: 3, now: ['1@prometheus'] }, 58) + A.app('loki', 'Loki', 800, 250, 384, 126, { on: 0, off: 3, now: ['1@loki'] }, 58);
    s += A.ar('M374,167 H774', 790, 167, 0, A.OK, { on: 0, off: 3 }) + p(mid(582, 152, 'the numbers', 26, A.GRN, 'middle'), { on: 1, off: 3, wait: '@numbers' }) + A.line('M374,313 H774', '#8EA3C6', 4, { on: 1, off: '2@address', wait: '@ask' }, '4 12') + A.ar('M374,313 H774', 790, 313, 0, A.OK, { on: 2, off: 3, wait: '@address' }) + p(mid(582, 298, 'the lines', 26, A.GRN, 'middle'), { on: 2, off: 3, wait: '@address' });
    s += p('<rect class="own" x="96" y="404" width="1088" height="238" rx="14" fill="#F3F6FB" stroke="#C3CDDD" stroke-width="2"/>' + big(640, 540, 'Where is Loki?', 48), { on: 1, off: 2, wait: '@ask' });
    s += e.s + [[4, kk('datasources') + ':'], [5, '  - ' + kk('name') + ': Loki', ['2@name'], 'its name'], [6, '    ' + kk('type') + ': loki', ['2@kind'], 'which program'], [8, '    ' + kk('url') + ': http://loki:3100', ['2@address'], 'where']].map(function (q, i) { return e.l(i, q[0], q[1], { on: 2, off: 3, now: q[2] || [], wait: 0 }) + (q[3] ? p(D.text(1150, e.y(i) + 8, q[3], 24, '#9DB9F2', 600, 'end'), { on: 2, off: 3, wait: q[2][0].slice(1) }) : ''); }).join('');
    // the count of the seconds: one number, one place
    s += p(A.sheet(96, 104, 1088, 428), a) + p(mid(640, 178, 'And the clocks?', 44, 0, 'middle'), { on: 3, off: 4, wait: '@clocks' }) + A.line('M170,' + TY + ' H1130', '#5F78A6', 6, { on: 3, wait: '@clocks' }) + p('<circle class="own" cx="190" cy="' + TY + '" r="13" fill="#5F78A6" stroke="#fff" stroke-width="4"/>' + big(190, TY + 56, '1970', 34) , { on: 4, now: ['4@nineteen'], wait: '@nineteen' });
    s += p('<path class="own" d="M' + X + ',' + (TY - 4) + ' v8" stroke="#1F4C9A" stroke-width="3"/><circle class="own" cx="' + X + '" cy="' + TY + '" r="16" fill="' + A.CLAY + '" stroke="#fff" stroke-width="5"/>' + mono(X, TY + 64, '1798449310', 44, '#1F4C9A', 'middle', 700) , { on: 4, wait: '@seconds' }) + p(mid(X, TY + 102, 'seconds since 1970', 26, '#46536C', 'middle'), { on: 4, wait: '@since' });
    s += A.pill(300, 124, 300, 90, ['London', 'the same number'], 'blue', { on: 5, off: 6, wait: '@london' }, { z: 34 }) + A.pill(680, 124, 300, 90, ['Paris', 'the same number'], 'blue', { on: 5, off: 6, wait: '@paris' }, { z: 34 });
    // the point and the line hang on it
    s += p('<rect class="hl" x="425" y="113" width="430" height="152" rx="17"/>' + D.panel(432, 120, 416, 138, 'Prometheus', 24) + '<g class="own"><path d="M450,238 H640 L660,172 H830" fill="none" stroke="#F2616D" stroke-width="5" stroke-linejoin="round"/><circle cx="640" cy="238" r="8" fill="#F2616D" stroke="#fff" stroke-width="3"/><path d="M640,262 V298" stroke="#F2616D" stroke-width="4" stroke-dasharray="6 6"/></g>', { on: 6, now: ['6@point'], wait: '@point' });
    s += A.row(352, 454, 576, 56, 'Loki: "status": 503, ...', { on: 6, now: ['6@line'], wait: '@line' }, 'bad', 28) + A.line('M640,428 V448', A.CLAY, 4, { on: 6, wait: '@line' }, '6 6');
    s += p(k.known('grafana', 176, 592, 64) + big(222, 604, 'draws', 30, 0, 'start'), { on: 7, off: 9, wait: '@grafana' }) + A.pill(400, 552, 372, 88, ['10:15', 'a reader in Paris'], 'ok', { on: 7, off: 9, wait: '@zone' }, { z: 38, icon: 'laptop' }) + A.pill(796, 552, 388, 88, ['09:15', 'a reader in London'], 'grey', { on: 7, off: 9, wait: L(7, '@zone', 0) + 700 }, { z: 38, icon: 'laptop' });
    s += p('<rect class="own" x="394" y="546" width="384" height="100" rx="18" fill="none" stroke="' + A.OK + '" stroke-width="5"/>', { on: 8, off: 9, wait: '@same' });
    s += t.term(96, 548, 1088, 94, 'One line of the answer', { on: 9, wait: 0 }) + t.cmd(108, 616, 1064, '10:15:10 {"time": "2026-12-28T09:15:10Z", "path": "/hand-in", "status": 503, ...', { on: 9, wait: 0 });
    return { s: s, dy: 0 };
  };

  // step 18: the fault again
  S[18] = function () {
    k.dir = 'campus-logs';
    var s = '', T = A.term(96, 104, 1088, 288, { on: 0 }), Y = 416, i;
    s += T.s + p(D.text(640, 280, 'the evening, one more time', 38, '#9AA5B8', 600, 'middle'), { on: 0, off: 2 });
    s += T.l(0, "$ curl -X POST 'localhost:8000/hand-in?student=1503'", { on: 2, now: ['2@hands'], wait: 0 }) + T.l(1, 'handed in', { on: 2, now: ['2@handed'], wait: '@handed' });
    s += T.t('t18', 2, '$ docker compose stop store', { on: 3, now: ['3@stops'] }, 200, 44) + T.l(3, ' Container campus-logs-store-1 Stopped', { on: 3, wait: '@happened' });
    s += T.l(4, "$ curl -X POST 'localhost:8000/hand-in?student=1042'", { on: 4, now: ['4@again'], wait: '@hands' }) + T.l(5, 'error, try again', { on: 4, now: ['4@error'], wait: '@error' }, 1);
    s += A.clock(1010, 158, '10:15', { on: 1, now: ['1@past'], wait: '@quarter' }, 25);
    // homework and its store
    s += p(A.sheet(96, Y, 484, 226), { on: 0 }) + A.box(SV[2][1], 'homework', 116, Y + 20, 190, 78, { on: 0 }, { fs: 21, c: HW }) + A.box('redis', 'store', 400, Y + 20, 160, 78, { on: 0, off: '3@happened', now: ['3@store'] }, { fs: 21, c: '#7E6A52' }) + A.box('redis', 'store', 400, Y + 20, 160, 78, { on: 3, wait: '@happened' }, { fs: 21, off: 1 });
    s += A.line('M316,' + (Y + 59) + ' H390', A.OK, 6, { on: 0, off: '3@happened' }) + A.line('M316,' + (Y + 59) + ' H330 M376,' + (Y + 59) + ' H390', A.CLAY, 6, { on: 3, wait: '@happened' }) + p(k.cross(353, Y + 59, '#B4553F'), { on: 3, wait: '@happened' });
    s += p(big(338, Y + 172, 'homework needs its store', 30), { on: 0, off: 5 });
    s += p(mid(120, Y + 142, '10 requests to homework', 24, '#46536C'), { on: 5, wait: '@ten' }); for (i = 0; i < 10; i++) s += p('<rect class="own" x="' + (120 + i * 44) + '" y="' + (Y + 156) + '" width="36" height="36" rx="8" fill="' + (i < 9 ? '#D8604B' : '#4FA372') + '"/>', { on: 5, wait: i < 9 ? L(5, '@nine', 0) + i * 90 : '@tenth' });
    s += p(mid(120, Y + 215, '9 fail', 22, A.RED), { on: 5, wait: '@fail' }) + p(mid(552, Y + 215, 'the front page', 22, A.GRN, 'end'), { on: 5, wait: '@front' });
    // David again; then the graph
    s += p(A.sheet(604, Y, 580, 226), { on: 0, off: 5 }) + p(big(894, Y + 124, 'What will happen?', 38, '#46536C'), { on: 0, off: '3@evening' }) + A.face('cu8', 710, Y + 100, 1.7, { on: 3, off: 5, wait: '@evening' }, 'David') + p(mid(812, Y + 88, 'his evening, too:', 28, '#46536C'), { on: 3, off: 5, wait: '@david' }) + A.pill(812, Y + 112, 344, 76, 'error, try again', 'bad', { on: 4, off: 5, wait: '@error' }, { z: 32 });
    s += G.graph('g18', 604, Y, 580, 226, 'Errors of homework', { on: 5, now: ['5@graph'], wait: 0 }, { max: 100, to: 15, tz: 24, z: 22, yt: [[0, '0%'], [50, '50%'], [100, '100%']], xt: [[3, '10:05'], [8, '10:10'], [13, '10:15']], lines: [{ id: 'l', c: 'red', fill: 1, pts: A.share(13.2) }] });
    s += p('<circle class="own" cx="' + G.X('g18', 13.2) + '" cy="' + G.Y('g18', 0) + '" r="10" fill="#F2616D" stroke="#fff" stroke-width="3"/>' + D.text(G.X('g18', 12.4), G.Y('g18', 60), 'since 10:15', 32, '#fff', 700, 'end'), { on: 6, wait: '@since' }) + p(D.text(G.X('g18', 12.4), G.Y('g18', 22), 'but why?', 32, '#F6A043', 700, 'end'), { on: 6, wait: '@why' });
    return k.typed({ s: s, dy: 0, go: each(6, function (n, mv) { G.grow('g18', 'l', mv && n === 5, n === 5 ? L(5, '@graph', 0) : 0, 1600, 0, 15); }) }, 6);
  };
})();
