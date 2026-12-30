/* Steps 28 to 32: why the seat was sold two times, the full way of a line, when to use it, dos and don'ts, and the fourteenth of May with an end date. The terminal is real (redo/brief/runs/d56/boxes.log). */
(function () {
  var k = KIT, S = k.S, LG = k.logs, t = k.work, part = k.part, text = k.text, D = k.d56, L = k.when, KP = t.KP, C = k.COL, tx = LG.tx, mo = LG.mo, INK = D.INK, MUT = D.MUT, NAVY = k.NAVY, E = 'cubic-bezier(.45,0,.2,1)', two = function (n) { return (n < 10 ? '0' : '') + n; };

  S[28] = function () {
    k.dir = 'cluster-logs';
    var s = '', y = function (i) { return 167 + i * 33; }, PY = 392, LYR = PY + 100, P = [['tickets-7d79b7bf-qjlsq', 96, '4820', '5@pod'], ['tickets-7d79b7bf-np62w', 784, '4821', '5@one']];
    s += t.term(96, 104, 1088, 256, 'Terminal: the practice store', { on: 2, now: [], wait: '@tries' }) + LG.store(400, 150, 480, 150, { on: 1, off: '2@tries', now: ['1@store'], wait: 0 }) + D.pill(640, 242, 'Takes lines again', 'good', { on: 1, off: '2@tries', now: ['1@takes'], wait: '@takes' });
    s += t.cmd(108, y(0), 1064, '$ for n in 4821 4822 4823; do \\', { on: 2, off: 4, now: ['2@tries'], wait: '@tries' }) + t.cmd(108, y(1), 1064, '    curl -d seat=12A localhost:8000/orders/$n; done', { on: 2, off: 4, now: ['2@tries'], wait: '@tries' });
    s += t.cmd(108, y(2), 1064, 'order 4821: seat 12A is yours', { on: 3, off: 4, now: ['3@sells'], wait: '@sells' }, 1) + ['4822', '4823'].map(function (n, i) { return t.cmd(108, y(3 + i), 1064, 'order ' + n + ': seat 12A is not free', { on: 3, off: 4, now: ['3@no'], wait: L(3, '@next', 0) + i * 200 }); }).join('');
    ['$ curl -s \\', "    'localhost:9200/k8s-logs-*/_search?q=seat:12A+AND+event:\"seat+sold\"' \\", "    | jq -r '.hits.hits[]._source", "      | [.event, .order, .kubernetes.pod_name] | join(\"  \")'"].forEach(function (q, i) { s += t.cmd(108, y(i), 1064, q, { on: 4, now: ['4@asks'], wait: 0 }); });
    [['4821', 'np62w'], ['4820', 'qjlsq']].forEach(function (q, i) { s += t.cmd(108, y(4 + i), 1064, 'seat sold  ' + q[0] + '  tickets-7d79b7bf-<tspan fill="#F4A79A" font-weight="700">' + q[1] + '</tspan>', { on: 4, now: ['4@lines', '4@two'], wait: L(4, '@come', 0) + i * 200 }); });
    // the seat, until the Pods come
    s += D.sheet(400, 420, 480, 140, { on: 1, off: '4@two', now: ['1@seat'], wait: 0 }, k.known('tickets', 462, 490, 78) + tx(526, 478, 'Seat 12A', 30, INK, 700)) + D.t(526, 520, 'Order 4820', 25, '#2457B0', { on: 2, off: '4@two', wait: '@forty' }) + D.t(674, 520, 'and order 4821', 25, D.RED, { on: 3, off: '4@two', wait: '@again' });
    P.forEach(function (q, i) { s += D.podS([q[1], PY, 400, 88], q[0], { on: 4, now: ['4@pods'], wait: '@two#2' }); s += D.sheet(q[1], LYR, 400, 132, { on: 5, off: '6@database', now: ['5@list'], wait: L(5, '@list', 0) + i * 260 }, tx(q[1] + 22, LYR + 38, 'Its own list of sold seats', 23, INK, 650)) + D.box(q[1] + 22, LYR + 58, 356, 54, '12A:  order ' + q[2], i ? 'bad' : '', { on: 5, off: '6@database', now: [], wait: L(5, '@list', 0) + i * 260 }, { z: 25 }); });
    s += part(k.known('database', 640, PY + 44, 84), KP({ on: 6, now: ['6@database'], wait: '@database' })) + D.sheet(440, LYR, 400, 132, { on: 6, now: ['6@one'], wait: '@database' }, tx(462, LYR + 38, 'One list for both Pods', 23, INK, 650)) + D.box(462, LYR + 58, 356, 54, '12A:  order 4820', 'good', { on: 6, now: [], wait: '@database' }, { z: 25 });
    s += D.ar('M296,' + (PY + 100) + ' V' + (LYR + 58) + ' q0,8 8,8 H414', [428, LYR + 66], { on: 6, wait: '@database' }, 0, '#3F8F5F') + D.ar('M984,' + (PY + 100) + ' V' + (LYR + 58) + ' q0,8 -8,8 H866', [852, LYR + 66], { on: 6, wait: '@database' }, 180, '#3F8F5F') + D.pill(238, 606, 'The stamp shows it', 'good', { on: 6, now: ['6@stamp'], wait: '@stamp' });
    return { s: s, dy: 0 };
  };

  S[29] = function () {
    var s = '', F = [['1  Write', 96, 300, '@write'], ['2  Collect', 412, 356, '@collect'], ['3  Keep', 784, 400, '@keep']], Y = 104, H = 400, KX = 784, by = 524, GX = KX + 292, GY = 176, GW = 84, GH = 300;
    F.forEach(function (q) { s += part(LG.hl(q[1], Y, q[2], H, 22) + '<g class="own"><rect x="' + q[1] + '" y="' + Y + '" width="' + q[2] + '" height="' + H + '" rx="18" fill="#fff" stroke="#B9C9E4" stroke-width="2"/></g>' + tx(q[1] + 20, Y + 42, q[0], 27, '#2457B0', 700), KP({ on: 0, now: ['1' + q[3]] })); });
    s += D.podS([114, 168, 264, 124], '...qjlsq', { on: 0, now: ['2@pod'] }) + D.ar('M246,300 V322', [246, 334], { on: 0 }, 90) + D.foldS([114, 344, 264, 130], 'File on the node', { on: 0, now: ['2@file'] });
    s += LG.bit(430, 168, 320, 326, { on: 0, now: ['3@fluent'] }) + D.sheet(448, 230, 284, 100, { on: 0, now: ['3@puts', '3@pieces'] }, tx(468, 272, 'multiline', 24, INK, 700) + tx(468, 306, 'One error, one event', 22, MUT)) + D.sheet(448, 348, 284, 104, { on: 0, now: ['3@stamp'] }, tx(468, 392, 'Kubernetes filter', 24, INK, 700) + tx(468, 426, 'Pod, namespace, node', 22, MUT));
    s += LG.store(KX + 16, 168, 252, 306, { on: 0, now: ['4@store'] }) + D.dr('d29', KX + 28, 224, 228, 60, '...05.15', { on: 0, now: ['4@drawer'] }, {}) + D.sheet(KX + 28, 298, 228, 78, { on: 0, now: [] }, tx(KX + 44, 330, 'Index template', 22, INK, 700) + tx(KX + 44, 360, 'each new drawer', 21, MUT)) + D.sheet(KX + 28, 386, 228, 78, { on: 0, now: ['4@seven'] }, tx(KX + 44, 418, 'Lifecycle', 22, INK, 700) + tx(KX + 44, 448, 'after 7 days: gone', 21, MUT));
    s += D.glass('g29', GX, GY, GW, GH, { on: 0, now: ['5@space'] }) + part('<g class="own"><path d="M' + (GX - 8) + ',' + (GY + GH * .2) + ' h' + (GW + 16) + '" stroke="#fff" stroke-width="8"/><path d="M' + (GX - 8) + ',' + (GY + GH * .2) + ' h' + (GW + 16) + '" stroke="#A87B1E" stroke-width="4" stroke-linecap="round"/></g>', KP({ on: 6, now: [], wait: '@eighty' }));
    s += D.ar('M388,410 H412', [424, 410], { on: 0 }) + D.ar('M756,320 H782', [794, 320], { on: 0 });
    // below: the travelling line, then the busy week and the alarm
    s += D.sheet(96, by, 530, 96, { on: 0, off: 7, now: ['1@line'] }, k.known('tickets', 146, by + 48, 58) + tx(190, by + 42, 'The line of order 4820', 25, INK, 700)) + D.t(190, by + 74, 'goes the full way', 22, MUT, { on: 1, off: 7, wait: '@way' }, 0, 560);
    s += D.sheet(650, by, 256, 96, { on: 5, now: ['5@busy'], wait: '@busy' }, tx(670, by + 42, 'A busy week', 24, INK, 700) + tx(670, by + 74, 'Each day is larger', 22, D.RED)) + D.sheet(928, by, 256, 96, { on: 6, now: ['6@alarm'], wait: '@alarm' }, k.known('alarm', 972, by + 48, 52) + tx(1010, by + 42, 'Alarm', 24, INK, 700)) + D.t(1010, by + 74, 'at 80 %', 22, '#7A5412', { on: 6, wait: '@eighty' });
    [['A normal week', '61 %: no alarm', 7, '@normal'], ['From 80 to 95 %', 'one more day fits', 8, '@eighty']].forEach(function (q, i) { s += D.sheet(96 + i * 273, by, 257, 96, { on: q[2], now: [q[2] + q[3]], wait: q[3] }, tx(116 + i * 273, by + 42, q[0], 24, INK, 700) + tx(116 + i * 273, by + 74, q[1], 22, D.OK, 650)); });
    s += part('<g id="w29">' + '<g class="own"><rect x="-82" y="-19" width="164" height="38" rx="10" fill="#fff" stroke="#2C86B8" stroke-width="2.800"/><circle cx="-64" cy="0" r="5.500" fill="#2C86B8"/></g>' + mo(-50, 7, D.LINE) + '</g>', { on: 1, cls: 'keep', now: [] });
    var A = [361, 552], B = [246, 262], B2 = [246, 444], C1 = [664, 158], C2 = [590, 473], Z = [KX + 142, 254];
    return { s: s, dy: 6, go: D.each(8, function (n, mv) { var go = function (l) { k.fly('w29', mv, l); }, u, v, w; D.lev('g29', mv, [.6, .6, .6, .6, .6, .6, .82, .82, .82][n], n === 5 ? [[L(5, '@needs', 0), .82, 1100]] : []); if (n === 5 && !mv) D.lev('g29', false, .82);
      if (n === 2 && mv) { u = L(2, '@writes', 0) - 100; v = L(2, '@file', 0); go([[0, B, 0], [u, B, 0, E], [u + 200, B, 1], [Math.max(v, u + 600), B, 1, E], [Math.max(v, u + 600) + 600, B2, 1]]); }
      else if (n === 3 && mv) { u = L(3, '@takes', 0); v = L(3, '@adds', 0); go([[0, B2, 1], [u, B2, 1, E], [u + 700, C1, 1], [Math.max(v, u + 1100), C1, 1, E], [Math.max(v, u + 1100) + 700, C2, 1]]); }
      else if (n === 4 && mv) { u = L(4, '@puts', 0); go([[0, C2, 1], [u, C2, 1, E], [u + 800, Z, 1], [u + 860, Z, 1], [u + 1060, Z, 0]]); }
      else k.fly('w29', false, [[0, [0, B2, B2, C2, Z, Z, Z][n] || B, n === 2 || n === 3 ? 1 : 0]]); }) };
  };

  S[30] = function () {
    var s = '', X = 96, W = 1088, row = function (y, sg, a, b, sg2, c, d, o, o2, z) { return k.duoI(sg, X, y, 400, a, b, o) + D.ar('M506,' + (y + 47) + ' H546', [560, y + 47], o2) + k.duoI(sg2, 576, y, 608, c, d, o2); };
    s += '<g id="g30">' + part(tx(640, 260, 'Do you always need all of this?', 32, INK, 700, 'middle'), KP({ on: 0, off: 2, now: [] })) + part(k.label(640, 330, 'No'), KP({ on: 1, off: 2, now: ['1@no'], wait: '@no' })) + '</g>';
    s += row(110, 'node', 'One server', 'All lines are in one place', 'linux', 'The journal of the server', 'Its own log is enough', { on: 2, now: ['2@server'], wait: 0 }, { on: 2, now: ['2@journal'], wait: '@log' });
    s += row(230, 'cluster', 'A small cluster', 'Some nodes', 'cloud', 'The log service of the cloud, or Loki', 'Loki needs less memory', { on: 3, now: ['3@cluster'], wait: 0 }, { on: 3, now: ['3@service', '3@loki'], wait: '@log' });
    s += row(350, 'find', 'Many people search', 'In all lines', 'elasticsearch', 'Elasticsearch', 'It has a list of all words', { on: 4, now: ['4@people'], wait: 0 }, { on: 4, now: ['4@elasticsearch'], wait: 0 });
    [['disk', 'Its disk', '@disk'], ['memory', 'Its memory', '@memory'], ['person', 'A person', '@person']].forEach(function (q, i) { s += D.sheet(576 + i * 206, 462, 196, 66, { on: 5, now: ['5' + q[2]], wait: q[2] }, k.known(q[0], 608 + i * 206, 495, 40) + tx(638 + i * 206, 503, q[1], 22, INK, 650)); });
    s += D.box(X, 462, 400, 66, 'The test lab: about 2.7 GB of memory', '', { on: 5, now: [], wait: '@memory' }, { z: 21 });
    s += D.sheet(X, 552, W, 80, { on: 6, now: ['6@store'], wait: 0 }, k.known('schedule', 146, 592, 52) + tx(188, 601, 'Each store needs an end date for old lines', 27, INK, 700)) + part(k.tick(1146, 592), KP({ on: 6, now: [], wait: '@date' }));
    return { s: s, dy: 0 };
  };

  S[31] = function () {
    var s = k.dos([
      ['Set the end date on the first day', 'You cannot choose the day it is full', 2, '@set', '@because'],
      ['Make an alarm for no new line', 'The shop does not feel this fault', 3, '@make', '@because'],
      ['Test with a real error', 'Half of an error helps nobody', 4, '@test', '@because']], [
      ['Raise the last mark of the disk', 'Some hours more, but no more space', 5, '@raise', '@hours'],
      ['Delete files of the store by hand', 'It breaks the data. Delete a full day', 6, '@delete', '@because'],
      ['Keep all lines for ever', 'Old lines take the place of new ones', 7, '@keep', '@because']]);
    return { s: s + k.duo(652, 120, 532, 'For each log store', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }, C.BLUE[1]), dy: 0 };
  };

  // the barrel of the opening, small: green tap, the level under its mark
  var barrel = function (x, y) {
    var W = 200, H = 220, c = '#24345A', L0 = 'M' + x + ',' + y + ' Q' + (x - 38) + ',' + (y + H / 2) + ' ' + x + ',' + (y + H) + ' H' + (x + W) + ' Q' + (x + W + 38) + ',' + (y + H / 2) + ' ' + (x + W) + ',' + y + ' Z', wx = x + 26, ww = W - 52;
    return '<g class="own"><path d="M' + (x - 56) + ',' + (y - 74) + ' H' + (x + W / 2 + 16) + ' v34 h-32 v-6 H' + (x - 56) + ' Z" fill="#DCE6F6" stroke="' + c + '" stroke-width="1.800"/><path d="' + L0 + '" fill="#DCE6F6" stroke="' + c + '" stroke-width="2"/><rect x="' + wx + '" y="' + (y + 10) + '" width="' + ww + '" height="122" fill="#fff" stroke="' + c + '" stroke-width="1.600"/><rect x="' + (x + W / 2 - 8) + '" y="' + (y - 38) + '" width="16" height="122" fill="#7DC0A0"/><rect x="' + (wx + 1) + '" y="' + (y + 84) + '" width="' + (ww - 2) + '" height="47" fill="#8DB6E3"/><path d="M' + (wx - 6) + ',' + (y + 32) + ' h' + (ww + 12) + '" stroke="' + c + '" stroke-width="2.400"/><path d="M' + (x - 23) + ',' + (y + 144) + ' h' + (W + 46) + ' v14 h-' + (W + 46) + ' z" fill="#BFD0EE" stroke="' + c + '" stroke-width="1.400"/><path d="M' + (x + W + 18) + ',' + (y + 166) + ' h34 q12,0 12,12 v14 h-16 v-8 h-30 z" fill="#CFE8DF" stroke="#2F7D55" stroke-width="2"/><rect x="' + (x + W + 50) + '" y="' + (y + 192) + '" width="12" height="42" fill="#7DC0A0"/><path d="M' + (x - 56) + ',' + (y + H + 14) + ' h338" stroke="' + c + '" stroke-width="2"/></g>' + tx(x - 24, y + 39, '95 %', 20, INK, 650, 'end');
  };
  S[32] = function () {
    var s = '', DD = [9, 10, 11, 12, 13, 14, 15], X = function (j) { return 488 + j * 100; }, Y = 112;
    s += '<g id="g32">' + D.sheet(96, 98, 372, 330, { on: 0, now: ['1@end', '2@space'] }, barrel(170, 184)) + D.pill(282, 456, 'The disk has space', 'good', { on: 2, now: ['2@space'], wait: '@space' });
    DD.forEach(function (d, j) { s += D.mini('m32' + j, X(j), Y, 92, 104, '05.' + two(d), { on: 1, now: d === 9 ? ['1@ninth'] : d === 14 ? ['3@fourteenth'] : [], wait: L(1, '@ninth', 0) + j * 100 }, { in: d === 14 ? part('<rect class="own" x="' + (X(j) - 4) + '" y="' + (Y - 4) + '" width="100" height="112" rx="13" fill="none" stroke="#3F8F5F" stroke-width="5"/>', KP({ on: 3, now: [], wait: '@fourteenth' })) : '' }); });
    s += part(k.known('elasticsearch', 512, 258, 42) + tx(542, 266, 'The store takes each new line', 24, INK, 650), KP({ on: 2, now: ['2@takes'], wait: '@takes' })) + part(k.tick(886, 258), KP({ on: 2, now: [], wait: '@takes' }));
    s += D.sheet(488, 306, 692, 170, { on: 0, now: ['3@ines'] }, '') + t.who('cu3', 560, 430, 1.3, { on: 0, now: ['3@ines'] }, {}, 0) + D.t(640, 356, 'Ines, in the train', 24, INK, { on: 0 }) + D.box(640, 376, 220, 70, 'Seat 12A', 'bad', { on: 0, now: [] }, { z: 30 }) + D.ar('M868,411 H902', [916, 411], { on: 3, wait: '@gets' }) + D.box(930, 376, 226, 70, 'Seat 14C', 'good', { on: 3, now: ['3@seat'], wait: '@gets' }, { z: 30 }) + part(k.tick(1154, 378), KP({ on: 3, now: [], wait: '@new' })) + '</g>';
    s += part(LG.hl(96, 500, 1088, 140, 18) + '<g class="own"><rect x="96" y="500" width="1088" height="140" rx="14" fill="' + k.twoTone('#2E5FB4') + '"/></g>' + tx(640, 558, 'A log store without an end date fills its disk,', 28, '#fff', 650, 'middle'), KP({ on: 4, off: 5, now: [], wait: 0 })) + part(tx(640, 602, 'and then it refuses the new lines', 28, '#fff', 650, 'middle'), KP({ on: 4, off: 5, now: [], wait: '@then' }));
    s += part('<rect x="96" y="500" width="1088" height="140" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 544, 'Your turn', t.B), KP({ on: 5, wait: 0 })) + k.num(292, 536, 1, { on: 5, wait: '@oldest' }) + t.txt(320, 544, 'The oldest line', { on: 5, now: ['5@oldest', '6@oldest'], wait: '@oldest' }) + k.num(292, 596, 2, { on: 5, wait: '@newest' }) + t.txt(320, 604, 'The newest line', { on: 5, now: ['5@newest', '6@newest'], wait: '@newest' });
    s += D.t(560, 544, 'Is there an end date?', 24, '#2457B0', { on: 6, wait: '@shows' }) + D.t(560, 604, 'Does the store still work?', 24, '#2457B0', { on: 6, wait: '@shows#2' });
    return { s: s, dy: 0, go: D.each(6, function (n, mv) { D.lift('g32', mv, n, 4, [0, 60]); }) };
  };
})();
