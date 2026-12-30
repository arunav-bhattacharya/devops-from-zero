/* Steps 2 to 6: what a graph does not say, two names, world time, the two rows on one line of time, and what must change. */
(function () {
  var k = KIT, S = k.S, t = k.work, A = k.LO, G = k.graf, D = G.d, p = A.p, L = k.when, each = A.each, big = A.big, mid = A.mid, mono = A.mono;
  var HW = A.SV[2][2];

  // step 2: three students, a counter and three lines
  S[2] = function () {
    var s = '', X = function (i) { return 330 + i * 288; }, W = 270, i, R1 = 296, R2 = 480;
    s += A.face('Alice', 250, 330, 2.6, { on: 0, off: 2, now: ['1@alice'] }, 'Alice') + A.web(480, 150, 640, 400, 'campus.example', { on: 0, off: 2, now: ['1@site'] }) + p(k.known('document', 560, 268, 84) + big(626, 266, 'Campus', 50, 0, 'start') + mid(626, 312, 'courses, library, homework', 27, '#46536C') + big(800, 470, 'What happened?', 46, A.CLAY), { on: 0, off: 2 });
    for (i = 0; i < 3; i++) (function (i) {
      var x = X(i), w3 = ['@three', '@first', '@third'], wt = ['@first', '@first+500', '@third'][i], n = i < 2 ? 3 : 3;
      s += A.web(x, 104, W, 150, 'homework', { on: 2, wait: L(2, '@three', 0) + i * 260 }) + p('<rect class="own" x="' + (x + 24) + '" y="184" width="' + (W - 48) + '" height="50" rx="25" fill="#2E5FB4"/>' + mid(x + W / 2, 218, 'Hand in', 25, '#fff', 'middle'), { on: 2, off: i < 2 ? '3' + wt : '3@third', wait: L(2, '@hand', 0) + i * 200 });
      s += i < 2 ? A.pill(x + 24, 178, W - 48, 58, 'handed in', 'ok', { on: n, wait: wt }, { z: 26 }) : A.pill(x + 24, 178, W - 48, 58, 'error', 'bad', { on: 3, wait: '@error' }, { z: 26 });
    })(i);
    // the row of the graph
    s += p(A.sheet(96, R1 - 20, 1088, 184) + big(124, R1 + 48, 'graph', 40, '#1F4C9A', 'start'), { on: 2, now: ['2@graph'], wait: '@graph' }) + p(mid(124, R1 + 84, 'counts errors', 24, '#46536C'), { on: 2, off: '8@something', wait: '@count' });
    s += A.line('M' + (X(0) + 30) + ',' + (R1 + 136) + ' H' + (X(1) + W - 20), A.BLUE, 6, { on: 3, wait: '@good' }) + A.line('M' + (X(1) + W - 20) + ',' + (R1 + 136) + ' H' + (X(2) + 40) + ' L' + (X(2) + 80) + ',' + (R1 + 20) + ' H' + (X(2) + W - 20), A.CLAY, 6, { on: 3, wait: '@goes' });
    s += p(big(X(0) + W / 2, R1 + 92, '0', 64), { on: 3, wait: '@good' }) + p(big(X(1) + W / 2, R1 + 92, '0', 64), { on: 3, wait: '@good' }) + p(big(X(2) + W / 2 + 26, R1 + 98, '1', 72, A.CLAY), { on: 3, wait: '@goes' });
    s += p('<rect class="own" x="330" y="' + R2 + '" width="846" height="152" rx="16" fill="#FBF0EC" stroke="#C98F80" stroke-width="2.4" stroke-dasharray="10 8"/>' + big(753, R2 + 96, '1 what?  No reason.', 54, A.CLAY), { on: 4, off: 5, wait: '@what' });
    // the row of the log
    s += p(A.sheet(96, R2, 1088, 162) + big(124, R2 + 72, 'log', 40, '#1F4C9A', 'start'), { on: 5, now: ['5@line'], wait: '@program' }) + p(mid(124, R2 + 108, 'one line for each', 22, '#46536C'), { on: 5, off: '8@why', wait: '@each' });
    [['17:14', 'handed in', '201'], ['17:14', 'handed in', '201'], ['17:15', 'error', '503']].forEach(function (q, i) { var bad = i === 2, x = X(i); s += p('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (R2 + 14) + '" width="' + (W + 4) + '" height="134" rx="15"/><rect class="own" x="' + x + '" y="' + (R2 + 20) + '" width="' + (W - 8) + '" height="122" rx="10" fill="' + (bad ? '#FBEDE8' : '#F6F8FC') + '" stroke="' + (bad ? '#D39C8B' : '#B9C6DC') + '" stroke-width="1.8"/>' + mono(x + 16, R2 + 58, q[0], 26, '#46536C') + mono(x + W - 24, R2 + 58, q[2], 26, bad ? A.RED : A.GRN, 'end') + mid(x + 16, R2 + 96, q[1], 25), { on: 5, now: bad ? ['6@third'] : [], wait: L(5, '@wrote', 0) + i * 300 }); });
    s += p(mid(X(2) + 16, R2 + 128, 'no connection to the store', 20, A.RED), { on: 6, wait: '@connection' });
    s += p('<rect class="own" x="330" y="104" width="846" height="150" rx="16" fill="#E3ECFB" stroke="#8FB0E6" stroke-width="2"/>' + big(560, 174, 'log line', 50, '#1F4C9A') + mid(560, 218, 'one event', 27, '#46536C', 'middle'), { on: 7, wait: '@log' }) + p(big(946, 174, 'log', 50, '#1F4C9A') + mid(946, 218, 'all of them together', 27, '#46536C', 'middle'), { on: 7, wait: '@all' });
    s += p(mid(124, R1 + 84, 'wrong, since', 24, A.RED) + mid(124, R1 + 116, '17:15', 24, A.RED), { on: 8, wait: '@something' }) + p(mid(124, R2 + 110, 'the reason why', 24, A.GRN), { on: 8, wait: '@why' });
    return { s: s, dy: 0 };
  };

  // step 3: the number of the container and the name in the graph
  S[3] = function () {
    var s = '', cx = [112, 344, 640], cw = [212, 276, 168], i, id = ['c03f…', '7b96c1d0e2f4…', 'a81e…'], fw = 196;
    s += p('<g transform="translate(96 104)">' + k.rack(728, 200, '', 'Server') + '</g>', { on: 1, now: ['2@server'], wait: 0 }) + p(big(1010, 250, '?', 170, '#5F7FA8'), { on: 0, off: '5@graph' }) + p(big(460, 480, 'Why was it hard to find?', 50) + big(460, 556, '1. The name', 56, '#1F4C9A'), { on: 0, off: '3@docker', now: [] });
    var C = [[122, 196], [336, 248], [602, 196]];
    C.forEach(function (c, i) { s += i === 1 ? A.box(0, 'program', c[0], 164, c[1], 114, { on: 2, off: '9@new', now: ['2@container', '7@program'], wait: '@container' }, { fs: 26 }) : A.box(0, 'program', c[0], 164, c[1], 114, { on: 2, wait: '@container' }, { fs: 24, c: '#7E93B0' }); });
    s += A.box(0, 'new version', 336, 164, 248, 114, { on: 9, now: ['9@new'], wait: '@new' }, { fs: 26, state: 'new' });
    // Docker writes one file for each
    s += p(k.whale(284, 346, 56) + mid(320, 355, 'Docker', 27), { on: 3, wait: '@docker' });
    C.forEach(function (c, i) { var mx = c[0] + c[1] / 2; s += A.ar('M' + mx + ',292 V' + 384, mx, 396, 90, '#5F78A6', { on: 3, wait: '@writes' }); });
    var file = function (x, w, name, o, hot) { return p(A.sheet(x, 404, w, 96, 12) + (name ? mono(x + w / 2, 440, name, 22, hot ? '#1F4C9A' : 0, 'middle', 700) + mono(x + w / 2, 470, '-json.log', 20, '#46536C', 'middle') : ''), o); };
    s += file(122, 196, '', { on: 3, off: '4@name', wait: '@writes' }) + file(336, 248, '', { on: 3, off: '4@name', wait: '@writes' }) + file(602, 196, '', { on: 3, off: '4@name', wait: '@writes' }) + p(mid(220, 432, 'a file', 23, '#46536C', 'middle'), { on: 3, off: '4@name', wait: '@writes' }) + A.lines(146, 452, [140, 120, 146], { on: 3, off: '4@name', wait: '@print' }, '#C3CFE2', 18) + p(mid(460, 432, 'a file', 23, '#46536C', 'middle'), { on: 3, off: '4@name', wait: '@writes' }) + A.lines(362, 452, [190, 170, 196], { on: 3, off: '4@name', wait: '@print' }, '#8FB0E6', 18) + p(mid(700, 432, 'a file', 23, '#46536C', 'middle'), { on: 3, off: '4@name', wait: '@writes' }) + A.lines(626, 452, [140, 120, 146], { on: 3, off: '4@name', wait: '@print' }, '#C3CFE2', 18);
    s += file(122, 196, id[0], { on: 4, wait: '@name' }) + file(336, 248, id[1], { on: 4, off: '9@new', now: ['4@number'], wait: '@name' }, 1) + file(602, 196, id[2], { on: 4, wait: '@name' }) + file(336, 248, '52e8…', { on: 9, now: ['9@number'], wait: '@new' }, 1);
    // the graph and its settings
    s += G.graph('g3', 848, 104, 336, 200, 'homework', { on: 5, now: ['5@homework'], wait: '@graph' }, { max: 100, to: 30, yt: [[0, '0%'], [100, '100%']], xt: [[15, '17:15']], tz: 28, lines: [{ id: 'l', c: 'red', fill: 1, pts: G.data.share(15) }] });
    s += p(A.sheet(848, 380, 336, 120, 12) + mono(868, 418, 'prometheus.yml', 21, '#46536C') + mono(868, 466, 'service: homework', 25, '#1F4C9A', 0, 700), { on: 6, now: ['6@name'], wait: '@settings' }) + A.ar('M1016,372 V328', 1016, 314, -90, '#5F78A6', { on: 6, wait: '@settings' });
    // the program knows neither name; Docker can translate
    s += p(A.sheet(96, 526, 1088, 116) + mid(124, 566, 'A line of the program', 23, '#46536C') + mono(124, 612, '{"time": ..., "path": "/hand-in", "status": 503}', 25), { on: 7, off: 8, wait: '@program' }) + A.pill(900, 548, 256, 72, 'no name in it', 'bad', { on: 7, off: 8, wait: '@no' }, { z: 28 });
    s += p(A.sheet(96, 526, 1088, 116) + k.whale(152, 584, 66), { on: 8, wait: '@docker' }) + p(mono(226, 594, '7b96c1d0e2f4', 30, 0, 0, 700) + mid(476, 594, '=', 34) + big(518, 596, 'homework', 34, '#1F4C9A', 'start'), { on: 8, off: '9@new', wait: '@translate' }) + p(mono(226, 594, '7b96c1d0e2f4', 30, '#97A1B3', 0, 700) + mid(476, 594, 'is gone', 30, '#7D879A'), { on: 9, now: [], wait: '@new' }) + A.pill(760, 548, 396, 72, 'the number is new again', 'bad', { on: 9, wait: '@number' }, { z: 28 });
    return { s: s, dy: 0, go: each(9, function (n, mv) { G.grow('g3', 'l', mv && n === 5, n === 5 ? L(5, '@graph', 0) + 200 : 0, 1100, 0, 30); }) };
  };

  // step 4: two friends, one moment, and the clock of the world
  S[4] = function () {
    var s = '', X1 = 350, X2 = 930, o = { on: 1, off: 6, wait: 0 };
    var dig = function (x, y, s, o, c) { return p(big(x, y, s, 50, c), o); };
    s += A.dial(X1, 230, 104, 16, 15, { on: 0, off: 6, now: ['2@quarter'] }) + A.dial(X2, 230, 104, 17, 15, { on: 0, off: 6, now: ['3@quarter'] }) + A.face('Emma', 170, 420, 1.45, { on: 0, off: 5, now: ['1@friends'] }) + A.face('Max', 1110, 420, 1.45, { on: 0, off: 5, now: ['1@friends'] });
    s += p(big(X1, 446, 'London', 40, '#1F4C9A'), { on: 2, off: 5, wait: '@london' }) + dig(X1, 396, '16:15', { on: 2, off: 5, wait: '@quarter' }) + p(big(X2, 446, 'Paris', 40, '#1F4C9A'), { on: 3, off: 5, wait: '@paris' }) + dig(X2, 396, '17:15', { on: 3, off: 5, wait: '@quarter' });
    s += p(k.known('phone', X1 - 30, 560, 70) + k.known('phone', X2 + 30, 560, 70), { on: 0, off: 5 }) + A.line('M' + (X1 + 20) + ',560 H' + (X2 - 20), '#8EA3C6', 5, { on: 0, off: 5 }, '3 14') + p('<rect class="own" x="540" y="532" width="200" height="56" rx="12" fill="#F3F7FD"/>' + mid(640, 569, 'in winter', 27, '#46536C', 'middle'), { on: 0, off: 5, now: [] });
    s += A.line('M' + (X1 + 118) + ',230 H' + (X2 - 118), A.BLUE, 7, { on: 3, off: 4, wait: '@same' }) + p('<rect class="own" x="488" y="196" width="304" height="68" rx="14" fill="#E3ECFB" stroke="#8FB0E6" stroke-width="2"/>' + big(640, 242, 'the same moment', 32, '#1F4C9A'), { on: 3, off: 4, wait: '@same' });
    s += p('<rect class="hl" x="484" y="178" width="312" height="104" rx="20"/><rect class="sheet" x="490" y="184" width="300" height="92" rx="14"/>' + big(640, 244, 'time zone', 46, '#1F4C9A'), { on: 4, off: 6, now: ['4@zone'], wait: '@zone' });
    // the night in autumn
    s += p(A.sheet(96, 372, 1088, 270) + mid(124, 418, 'Paris, one night in autumn', 27, '#46536C'), { on: 5, off: 6, wait: '@autumn' });
    s += p('<g class="own"><path d="M420,476 H900" stroke="#5F78A6" stroke-width="5" stroke-linecap="round"/><path d="M420,590 H900" stroke="#5F78A6" stroke-width="5" stroke-linecap="round"/></g>' + mid(396, 485, '02:00', 27, 0, 'end') + mid(924, 485, '03:00', 27), { on: 5, off: 6, wait: '@autumn' }) + p('<g class="own"><path d="M900,488 C900,540 420,520 420,572" fill="none" stroke="' + A.CLAY + '" stroke-width="5" stroke-dasharray="10 9" stroke-linecap="round"/><path d="M409,564 L420,580 L431,564" fill="none" stroke="' + A.CLAY + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>' + mid(396, 599, '02:00', 27, 0, 'end') + mid(924, 599, '03:00', 27), { on: 5, off: 6, wait: '@back' });
    [[476, '@half'], [590, '@two']].forEach(function (q) { s += p('<circle class="own" cx="660" cy="' + q[0] + '" r="13" fill="' + A.CLAY + '" stroke="#fff" stroke-width="4"/><rect class="own" x="690" y="' + (q[0] - 25) + '" width="112" height="50" rx="10" fill="#F8E3DC" stroke="#D39C8B" stroke-width="1.8"/>' + mid(746, q[0] + 10, '02:30', 29, A.RED, 'middle'), { on: 5, off: 6, wait: q[1] }); });
    // the clock that never jumps
    s += A.dial(X1, 240, 126, 16, 15, { on: 6, wait: 0 }, '#2F6FD8') + p(big(X1, 424, '16:15', 58) , { on: 6, wait: 0 }) + p(big(X1, 480, 'UTC, the world time', 36, '#1F4C9A'), { on: 6, now: ['6@utc'], wait: '@utc' });
    s += p(big(X2, 220, 'the same everywhere', 40) + big(X2, 290, 'never goes back', 40), { on: 6, off: 7, wait: '@everywhere' });
    s += A.dial(X2, 240, 126, 17, 15, { on: 7, now: ['7@university'], wait: '@university' }) + p(big(X2, 424, '17:15', 58) + big(X2, 480, 'the university', 36), { on: 7, wait: '@university' }) + A.ar('M' + (X1 + 160) + ',240 H' + (X2 - 172), X2 - 158, 240, 0, A.BLUE, { on: 7, wait: '@one' }) + p('<rect class="own" x="548" y="172" width="184" height="54" rx="12" fill="#F6F9FD"/>' + big(640, 212, '+ 1 hour', 38, '#1F4C9A') + mid(640, 282, 'in winter', 26, '#46536C', 'middle'), { on: 7, wait: '@one' });
    s += p(A.sheet(96, 524, 1088, 118) + mid(124, 562, 'The line in the log', 23, '#46536C') + mono(124, 614, '16:15', 34, A.CLAY, 0, 700) + mono(244, 614, '/hand-in  503', 30), { on: 8, now: ['8@quarter'], wait: '@log' }) + A.ar('M560,596 H690', 704, 596, 0, A.BLUE, { on: 8, wait: '@means' }) + p(big(738, 612, '17:15 here', 46, '#1F4C9A', 'start'), { on: 8, wait: '@five' });
    return { s: s, dy: 0 };
  };

  // step 5: the two rows on one line of time. The same scale for both: 16:00 to 17:50
  S[5] = function () {
    var s = '', X = 96, W = 1088, T0 = 960, T1 = 1070, x0 = 180, x1 = 1160, tx = function (m) { return A.tx(x0, x1, T0, T1, m); }, LY = 590, UP = [102, 226], a = tx(975), b = tx(1035), no = tx(1000), F = 400;
    // above: the graph. Its plot stands on the same scale
    s += p('<rect class="hl" x="89" y="95" width="1102" height="240" rx="18"/>' + D.panel(X, UP[0], W, UP[1], ''), { on: 0, now: ['1@graph'] }) + A.tag(114, 114, 'homework', HW, { on: 0, now: ['1@homework'] }, { z: 26 }) + p(D.text(X + W - 20, 144, 'the graph', 26, '#B2B6C4', 600, 'end'), { on: 0 });
    s += p('<g class="own"><path d="M' + x0 + ',278 H' + x1 + '" stroke="#5A6274" stroke-width="3"/>' + [975, 990, 1005, 1020, 1035, 1050, 1065].map(function (m) { return '<path d="M' + tx(m) + ',270 v16" stroke="#B2B6C4" stroke-width="2.6"/>'; }).join('') + '</g>' + D.text(a, 312, '16:15', 24, '#B2B6C4', 600, 'middle'), { on: 0 });
    s += p('<g class="own"><path d="M' + x0 + ',268 H' + b + ' L' + (b + 10) + ',176 H' + tx(1060) + '" fill="none" stroke="#F2616D" stroke-width="5" stroke-linejoin="round"/></g>', { on: 1, wait: '@graph' }) + p('<circle class="own" cx="' + b + '" cy="278" r="10" fill="#F2616D" stroke="#fff" stroke-width="3"/>' + D.text(b, 314, '17:15', 27, '#fff', 700, 'middle'), { on: 1, wait: '@seventeen' }) + p(D.text(b - 24, 226, '9 of 10 requests fail', 30, '#fff', 650, 'end'), { on: 1, wait: '@errors' });
    // below: the file of Docker
    s += p(A.sheet(X, F, W, 242), { on: 0, now: ['2@file'] }) + A.tag(114, F + 14, '7b96c1d0e2f4', '#6B7690', { on: 0, now: ['2@file'] }, { z: 26, mono: 1 }) + p(mid(X + W - 20, F + 44, 'the log', 26, '#46536C', 'end'), { on: 0 });
    s += A.tl(x0, x1, LY, T0, T1, 5, [], { on: 0 }) + p('<circle class="own" cx="' + a + '" cy="' + LY + '" r="10" fill="' + A.CLAY + '" stroke="#fff" stroke-width="3"/>' + mid(a, LY + 36, '16:15', 27, 0, 'middle'), { on: 3, wait: '@sixteen' });
    s += A.row(tx(974), 467, 262, 36, '16:14 /hand-in 201', { on: 2, wait: '@sixteen' }, '', 20) + A.line('M' + (a - 4) + ',467 V' + (LY - 12), '#8EA3C6', 3, { on: 2, wait: '@sixteen' }) + A.row(tx(974), 510, 600, 36, '16:15 /hand-in 503 ConnectionError: ... store', { on: 3, off: '7@right', wait: '@sixteen' }, 'bad', 20) + A.row(tx(974), 510, 600, 36, '16:15 /hand-in 503 ConnectionError: ... store', { on: 7, now: ['7@right'], wait: '@right' }, 'amb', 20);
    // the search of the team
    s += A.clock(800, 348, '17:40', { on: 4, off: 9, now: ['4@twenty'], wait: 0 }, 22);
    var find = function (w, o, r, o2) { return p('<rect class="hl" x="424" y="406" width="372" height="58" rx="26"/><rect class="own" x="430" y="412" width="360" height="46" rx="23" fill="#fff" stroke="#2E5FB4" stroke-width="2.4"/>' + k.known.sign('find', 456, 435, 24, '#2E5FB4') + mono(480, 443, w, 24), o) + A.pill(806, 408, 142, 54, r, 'bad', o2, { z: 26 }); };
    s += find('homework', { on: 4, off: 5, now: ['4@word'], wait: '@word' }, '0 lines', { on: 4, off: 5, wait: '@no' }) + find('17:15', { on: 5, off: 7, now: ['5@seventeen'], wait: '@seventeen' }, '0 lines', { on: 6, off: 7, wait: '@again' });
    s += p('<rect class="own" x="' + (no + 2) + '" y="558" width="' + (x1 - no + 8) + '" height="50" rx="8" fill="#F1F4F9" stroke="#8EA3C6" stroke-width="2.4" stroke-dasharray="9 8"/>' + mid((no + x1) / 2, 592, 'nothing here yet', 26, '#5B6785', 'middle'), { on: 6, off: 7, wait: '@only' }) + p('<path class="own" d="M' + no + ',554 V' + (LY + 12) + '" stroke="#1F4C9A" stroke-width="4"/>' + mid(no, LY + 36, 'now: 16:40', 25, '#1F4C9A', 'middle'), { on: 6, off: 9, wait: '@sixteen' });
    s += p(A.yes(X + W - 172, 135), { on: 8, wait: '@program' }) + p(A.yes(X + W - 148, F + 35), { on: 8, wait: '@program' });
    s += p('<rect class="own" x="' + a + '" y="342" width="' + (b - a) + '" height="44" fill="#F6D5CB"/><path class="own" d="M' + a + ',336 v56 M' + b + ',336 v56" stroke="' + A.CLAY + '" stroke-width="4" stroke-linecap="round"/>' + big((a + b) / 2, 374, '1 hour, and another name', 28, A.RED), { on: 9, wait: '@gap' });
    return { s: s, dy: 0 };
  };

  // step 6: a sign on each line, one page with the clock of the reader
  S[6] = function () {
    var s = '', Y = 104, H = 206, i;
    s += p('<rect class="hl" x="89" y="97" width="546" height="220" rx="18"/>' + D.panel(96, Y, 532, H, ''), { on: 0, now: ['1@graph'] }) + p('<g class="own"><path d="M124,270 H440 L456,188 H600" fill="none" stroke="#F2616D" stroke-width="5" stroke-linejoin="round"/></g>' + D.text(604, 140, 'the graph', 25, '#B2B6C4', 600, 'end'), { on: 0 });
    s += p(A.sheet(652, Y, 532, H) + mid(1160, 140, 'the log line', 25, '#46536C', 'end') + mono(676, 236, '/hand-in  503', 28) + mid(676, 280, 'no connection to the store', 27, A.RED), { on: 0, now: ['1@program', '2@line'] });
    s += A.tag(116, 118, 'homework', HW, { on: 2, off: '4@label', now: ['2@name'], wait: '@name' }, { z: 27 }) + A.tag(676, 118, 'homework', HW, { on: 2, off: '4@label', now: ['2@sign'], wait: '@sign' }, { z: 27 });
    s += A.tag(116, 118, 'service = homework', HW, { on: 4, now: ['4@label'], wait: '@label' }, { z: 27 }) + A.tag(676, 118, 'service = homework', HW, { on: 4, now: ['4@label'], wait: '@label' }, { z: 27 });
    s += A.pill(180, 344, 420, 96, ['Prometheus', 'has such signs already'], 'grey', { on: 3, off: 5, wait: '@prometheus' }, { z: 32, icon: 'prometheus' }) + p('<rect class="hl" x="646" y="338" width="544" height="108" rx="20"/><rect class="own" x="652" y="344" width="532" height="96" rx="14" fill="#E3ECFB" stroke="#8FB0E6" stroke-width="2"/>' + big(748, 406, 'label', 42, '#1F4C9A') + mid(840, 403, '= a word and its value', 29), { on: 4, off: 5, wait: '@label' });
    s += A.dial(362, 392, 52, 17, 15, { on: 5, now: ['5@clock'], wait: '@clock' }) + p(big(500, 408, '17:15', 46), { on: 5, wait: '@clock' }) + A.dial(918, 392, 52, 17, 15, { on: 5, now: ['5@clock'], wait: '@clock' }) + p(big(1056, 408, '17:15', 46), { on: 5, wait: '@clock' }) + A.line('M590,392 H846', A.OK, 5, { on: 5, wait: '@reader' }) + p(mid(718, 372, 'the clock of the reader', 22, A.GRN, 'middle'), { on: 5, wait: '@reader' });
    s += p('<g class="own"><rect x="96" y="470" width="1088" height="172" rx="8" fill="#FFFEFA" stroke="#B9B4A4" stroke-width="2" filter="url(#lift)"/></g>', { on: 1, wait: '@change' }) + p('<path class="own" d="M458,490 V622 M822,490 V622" stroke="#DAD5C4" stroke-width="2"/>', { on: 6, wait: 0 });
    [['one place', 'for all log lines', 6, '@one'], ['somebody', 'puts the label on', 7, '@two'], ['one page', 'for both', 7, '@three']].forEach(function (q, i) { var x = 96 + i * 363; s += p('<rect class="hl" x="' + (x + 8) + '" y="480" width="347" height="152" rx="12"/><circle class="own" cx="' + (x + 58) + '" cy="556" r="27" fill="#1F4C9A"/>' + big(x + 58, 567, i + 1, 32, '#fff') + big(x + 104, 548, q[0], 36, 0, 'start') + mid(x + 104, 588, q[1], 27, '#46536C'), { on: q[2], now: [q[2] + q[3]], wait: q[3] }); });
    s += p(big(640, 570, 'What must change?', 50, '#1F4C9A'), { on: 1, off: 6, now: [], wait: '@change' });
    return { s: s, dy: 0 };
  };
})();
