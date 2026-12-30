/* Steps 2, 5 to 8: Sam reads the proof, the memory from the ground, the limit, the normal evening and the sale, the chain of failures. Lines of the terminals: redo/brief/runs/d43. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mo = k.mo, C = k.K, NAVY = k.NAVY, D = k.tokd, Y = k.Y;

  S[2] = function () {
    k.dir = 'bookshop-shop';
    var s = '', X = 400, W = 784, y = function (i) { return 180 + i * 34; }, cm = function (i, q, o, b) { return t.cmd(X + 12, y(i), W - 24, q, Object.assign({ now: [] }, o), b); }, BY = 372, BH = 268, off5 = { on: 2, off: 4 };
    s += t.who('Sam', 236, 320, 2.1, { on: 0, now: ['1@sam'] }) + k.time43(161, 424, '22:05', { on: 0, now: [] });
    s += t.term(X, 112, W, 242, 'Sam’s terminal', { on: 1, now: [], wait: '@shop' });
    s += t.cmd(X + 12, y(0), W - 24, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">bookshop-shop</tspan> <tspan fill="#E9EBEE">█</tspan>', { on: 1, off: 2, now: [], wait: '@shop' });
    s += t.typ('t2', X + 12, y(0), W - 24, '$ kubectl get pods -l app=bookshop', { on: 2, off: 4, now: ['2@command'], wait: 0 }, L(2, '@command', 0) - 100, 46);
    s += cm(1, 'NAME                        READY   STATUS             RESTARTS', { on: 2, off: 4, wait: '@copies' });
    [['56nxt', 'Running           ', 3], ['7frzs', 'CrashLoopBackOff  ', 2], ['fzwdz', 'CrashLoopBackOff  ', 2]].forEach(function (q, i) { s += cm(2 + i, 'bookshop-548b65cccb-' + q[0] + '   ' + k.RED('0/1') + '     ' + q[1] + ' ' + q[2], { on: 2, off: 4, now: ['3@none'], wait: '@copies' }); });
    // the cluster
    s += part(k.hlr43(X, BY, W, BH, 20) + '<rect class="own" x="' + X + '" y="' + BY + '" width="' + W + '" height="' + BH + '" rx="20" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.400"/>' + k.known('cluster', X + 34, BY + 26, 32) + tx(X + 60, BY + 34, 'Cluster: a group of servers', 23, 'start', 650), KP({ on: 1, off: 5, now: ['1@cluster'], wait: '@cluster' }));
    [0, 1, 2].forEach(function (i) { var x = X + 18 + i * 252; s += part('<g transform="translate(' + x + ' ' + (BY + 46) + ')">' + k.rack(244, 214, '', 'web-' + (i + 1)) + '</g>', KP({ on: 1, off: 5, now: [], wait: L(1, '@group', 0) + i * 180 })) + t.txt(x + 122, BY + 176, 'Server ' + (i + 1), { on: 1, off: '2@pod', wait: L(1, '@group', 0) + i * 180 }, { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#5B6B85' });
      s += part(k.pod('p2' + i, x + 33, BY + 46 + 47, { name: ['56nxt', '7frzs', 'fzwdz'][i], states: ['error'], z: .96, app: 'bookshop' }), KP({ on: 2, off: 5, now: ['3@none'], wait: L(2, '@pod', 0) + i * 160 })); });
    // describe
    s += cm(0, '$ kubectl describe pod \\', { on: 4, off: 7, now: ['4@kubectl'], wait: 0 }) + cm(1, '    bookshop-548b65cccb-56nxt', { on: 4, off: 7, wait: 0 }) + cm(2, 'Last State:     Terminated', { on: 4, off: 7, now: ['4@stop'], wait: '@shows' }) + cm(3, '  Reason:       ' + k.RED('OOMKilled'), { on: 4, off: 7, now: ['4@oomkilled', '5@first'], wait: '@shows' }) + cm(4, '  Exit Code:    ' + k.RED('137'), { on: 4, off: 7, now: ['4@number', '6@number'], wait: '@shows' });
    // OOMKilled, letter by letter
    s += k.field(X, BY, 380, BH, { on: 5, off: 7, now: ['5@first'], wait: 0 }) + part(tx(X + 24, BY + 42, 'OOM Killed', 27, 'start', 750, C.BAD), KP({ on: 5, off: 7, wait: 0 }));
    [['O', 'Out', '@out'], ['O', 'of', '@of'], ['M', 'Memory', '@memory']].forEach(function (q, i) { var yy = BY + 66 + i * 64; s += part('<g class="own"><rect x="' + (X + 24) + '" y="' + yy + '" width="54" height="54" rx="13" fill="' + k.twoTone('#B4553F') + '"/></g>' + tx(X + 51, yy + 39, q[0], 34, 'middle', 750, '#fff') + tx(X + 98, yy + 38, q[1], 30, 'start', 650), KP({ on: 5, off: 7, wait: q[2] })); });
    // 137: from outside
    var RX = X + 404; s += k.field(RX, BY, 380, BH, { on: 6, off: 7, now: ['6@number'], wait: 0 }) + part(tx(RX + 24, BY + 42, 'Exit code 137', 27, 'start', 750, C.BAD), KP({ on: 6, off: 7, wait: 0 }));
    s += part(k.crate(RX + 176, BY + 84, 180, 116, '', { state: 'dead' }) + '<rect x="' + (RX + 206) + '" y="' + (BY + 119) + '" width="120" height="46" rx="8" fill="#fff"/>' + tx(RX + 266, BY + 150, 'Program', 23, 'middle', 650), KP({ on: 6, off: 7, wait: '@stopped' }));
    s += part(k.known('linux', RX + 60, BY + 142, 62) + tx(RX + 24, BY + 236, 'Stopped from outside', 25, 'start', 650, C.BAD), KP({ on: 6, off: 7, wait: '@outside' })) + t.ar('M' + (RX + 98) + ',' + (BY + 142) + ' H' + (RX + 158), [RX + 170, BY + 142], { on: 6, off: 7, now: [], wait: '@outside' }, '#B4553F', { w: 5 });
    // the log
    s += cm(0, '$ kubectl logs --previous \\', { on: 7, now: ['7@log'], wait: 0 }) + cm(1, '    bookshop-548b65cccb-56nxt', { on: 7, wait: 0 }) + cm(2, 'shop 1.5 starts', { on: 7, now: ['7@diary'], wait: '@log' }) + cm(3, 'the shop listens on port 8000', { on: 7, now: ['7@diary'], wait: '@log' });
    s += k.duoI('log', X, BY + 30, W, 'The log: the diary of the program', 'No error is in it', { on: 7, now: ['7@diary'], wait: '@diary' }, {}, { on: 7, wait: '@no' }) + k.duoI('linux', X, BY + 146, W, 'Stopped from outside', 'The program had no time to write', { on: 7, now: ['7@program#2'], wait: '@program#2' }, {}, { on: 7, wait: '@time' });
    return k.typed({ s: s, dy: 0 }, 7);
  };

  // the picture of a book that goes from the disk to the desk
  var fly5 = function (id, mv, from, to, at) { k.fly(id, mv, [[0, from, 0], [at, from, 0], [at + 160, from, 1, 'cubic-bezier(.45,0,.2,1)'], [at + 900, to, 1]]); };
  S[5] = function () {
    var s = '', z = 1, DX = 516, DY = 164, dk = function (i) { return k.DK(DX, DY, z, i); }, src = [148, 262], i;
    s += part('<g transform="translate(96 104)">' + k.rack(1088, 400, '', 'Server') + '</g>', KP({ on: 0, now: ['6@server'] }));
    s += k.desk(DX, DY, z, { on: 1, now: ['1@space', '5@memory'], wait: '@space' });
    s += part(k.known('bookshop', 412, 218, 76) + tx(412, 286, 'Shop', 24, 'middle', 650), KP({ on: 1, now: ['1@program'], wait: '@program' }));
    s += part(k.hlr43(124, 170, 184, 300, 16) + '<rect class="own" x="124" y="170" width="184" height="300" rx="16" fill="#EDF1F7" stroke="#8794AE" stroke-width="2"/>' + k.known('disk', 156, 202, 40) + tx(186, 211, 'Disk', 24, 'start', 650), KP({ on: 1, now: ['2@picture'], wait: '@puts' })) + part(k.pic43(src[0] + 22, src[1], 1, '#7E99AE').replace(/<text[^>]*>4<\/text>/, '').replace('<rect x="20" y="64" width="62" height="36" rx="8" fill="#fff"/>', ''), KP({ on: 1, now: [], wait: '@needs' }));
    s += part([0, 1, 2].map(function (j) { return '<g id="b5' + j + '">' + k.pic43(0, 0, z) + '</g>'; }).join(''), { on: 0, cls: 'keep' }) + part([6, 7].map(function (j) { var p = dk(j); return k.pic43(p[0], p[1], z, '#7D8698'); }).join('') + k.known('database', 412, 372, 76, { c: '#7D8698' }) + tx(412, 440, 'Basket', 24, 'middle', 650), KP({ on: 6, now: ['6@programs'], wait: '@programs' }));
    s += t.txt(DX + 322, 474, 'Its work space', { on: 1, off: '5@memory', wait: '@space' }, { a: 'middle', s: 'font-size:27px;font-weight:650' }) + t.txt(DX + 322, 474, 'Memory', { on: 5, off: '6@fixed', wait: '@memory' }, { a: 'middle', s: 'font-size:29px;font-weight:750;fill:#2457B0' }) + t.txt(DX + 322, 474, 'Memory: always 12 places on this server', { on: 6, wait: '@fixed' }, { a: 'middle', s: 'font-size:25px;font-weight:700;fill:#2457B0' });
    // the customers and the sum
    var who = ['Nina', 'Tom', 'Emma'];
    who.forEach(function (q, j) { s += part('<g id="c5' + j + '">' + k.known('phone', 140 + j * 128, 574, 62) + tx(140 + j * 128, 632, 'Page ' + (j + 1), 22, 'middle', 650) + '</g>', KP({ on: j ? 3 : 2, now: j ? ['3@three'] : ['2@page'], wait: j ? L(3, '@three', 0) + j * 200 : '@open' })); });
    s += t.txt(560, 590, '1 page: 4 megabytes', { on: 2, off: 3, wait: '@megabytes' }, { s: 'font-size:34px;font-weight:700' });
    s += k.sum43(560, 590, [['3', { on: 3, off: 4, wait: '@three#2' }], ['×', { on: 3, off: 4, wait: '@three#2' }], ['4', { on: 3, off: 4, wait: '@four' }], ['=', { on: 3, off: 4, wait: '@twelve' }], ['12 megabytes', { on: 3, off: 4, wait: '@twelve' }, '#2457B0']], 38);
    s += k.sum43(560, 590, [['2 × 4', { on: 4, off: 5, wait: '@away' }], ['=', { on: 4, off: 5, wait: '@eight' }], ['8 megabytes', { on: 4, off: 5, wait: '@eight' }, '#2457B0']], 38);
    s += k.duoI('memory', 560, 530, 624, 'Memory: the work space of a program', 'More open pages need more memory', { on: 5, now: ['5@memory'], wait: '@called' }, {}, { on: 5, wait: '@more' });
    return { s: s, dy: 0, go: k.each43(6, function (n, mv) {
      [0, 1, 2].forEach(function (j) { var on = j ? 3 : 2, p = dk(j); if (n < on) k.see('b5' + j, 0); else if (n === on && mv) fly5('b5' + j, mv, [src[0] + 22, src[1]], p, j ? L(3, '@time', 0) + j * 250 : L(2, '@puts', 0)); else if (j === 0 && n === 4 && mv) k.fly('b50', mv, [[0, p, 1], [L(4, '@goes', 0), p, 1], [L(4, '@goes', 0) + 300, p, 0]]); else k.fly('b5' + j, false, [[0, p, j === 0 && n >= 4 ? 0 : 1]]); });
      if (n === 4 && mv) k.fade('c50', mv, L(4, '@complete', 0) + 500, 0, 300); else k.see('c50', n < 4); }) };
  };

  S[6] = function () {
    var s = '', z = .84, DX = 96, DY = 112, dk = function (i) { return k.DK(DX, DY, z, i); }, i, GX = 660, GY = 226, GH = 414, GW = 250, HY = GY + 62, lim;
    s += k.desk(DX, DY, z, { on: 0, now: [] });
    // the shop takes all of it, then the border, and the basket gets its place
    for (i = 0; i < 12; i++) { var p = dk(i), over = i % 6 > 3; s += part(k.pic43(p[0], p[1], z), KP(Object.assign({ on: 1, now: ['1@all'], wait: L(1, '@takes', 0) + i * 90 }, over ? { off: '2@border' } : {}))); }
    s += part([4, 5].map(function (j) { var q = dk(j); return k.pic43(q[0], q[1], z, '#7D8698'); }).join(''), KP({ on: 2, now: [], wait: '@most' }));
    s += part('<path class="own" d="M' + (dk(4)[0] - 5) + ',' + (DY - 6) + ' v' + (k.deskH(z) + 12) + '" stroke="#8E3A26" stroke-width="6" stroke-linecap="round"/>', KP({ on: 2, now: [], wait: '@border' }));
    s += k.one(96, 360, 262, 'bookshop', 'Shop', { on: 1, off: 3, now: ['1@one'], wait: 0 }, { h: 68, z: 26 }) + k.one(375, 360, 262, 'database', 'Basket', { on: 1, off: 3, now: ['1@other'], wait: '@other' }, { h: 68, z: 26, i: { c: '#7D8698' } }) + t.txt(506, 464, 'No place', { on: 1, off: '2@border', wait: '@none' }, { a: 'middle', s: 'font-size:27px;font-weight:700;fill:' + C.BAD }) + t.txt(506, 464, 'Has its place', { on: 2, off: 3, wait: '@most' }, { a: 'middle', s: 'font-size:27px;font-weight:700;fill:' + C.OK }) + t.txt(227, 464, 'Stops at the line', { on: 2, off: 3, wait: '@most' }, { a: 'middle', s: 'font-size:27px;font-weight:700' });
    s += k.duoI('memory', GX, 112, 524, 'One program takes all', 'The other programs have none', { on: 1, off: '2@limit', now: ['1@none'], wait: '@takes' }, {}, { on: 1, off: '2@limit', wait: '@none' });
    s += k.duoI('limits', GX, 112, 524, 'Memory limit', 'The most that one copy may use', { on: 2, now: ['2@limit'], wait: '@limit' }, {}, { on: 2, wait: '@limit' });
    s += t.ide(96, 360, 541, 172, 'bookshop.yaml', { on: 3, now: ['3@file'], wait: '@file' }) + k.lines43(96, 360, 541, [[26, '          ' + Y('resources'), { on: 3, wait: '@file' }], [28, '            ' + Y('limits') + ' { ' + Y('memory', D.n('256Mi')) + ' }', { on: 3, now: ['3@two'], wait: '@says' }]]);
    s += k.duo(96, 550, 541, 'Mi: mebibyte', 'A little more than 1 megabyte', { on: 3, now: ['3@mebibyte'], wait: '@mebibytes' }, C.GR, 0, { on: 3, wait: '@mebibyte' });
    // one copy
    s += part(k.glass('g6', GX, GY, GW, GH, { max: 300, limit: 256, lab: [[256, 'Limit 256']], st: { e: { m: 0, t: '' }, z: { m: 16, t: '16 Mi' }, u: { m: 236, t: '236 Mi' }, o: { m: 268, t: 'Over the limit' }, d: { m: 0, t: 'Killed', dead: 1 } }, word: 0 }), KP({ on: 4, now: ['4@copy'], wait: '@copy' }));
    var AX = 936, AW = 248;
    s += part(tx(AX, 612, 'No customer: 16', 25, 'start', 700), KP({ on: 4, off: 5, wait: '@sixteen' })) + part(tx(AX, 440, 'Much room', 25, 'start', 700, C.OK), KP({ on: 4, off: 5, wait: '@room' }));
    s += part(k.hlr43(AX, 300, 92, 110, 10) + k.pic43(AX, 300, 1), KP({ on: 5, off: '6@goes', now: ['5@picture'], wait: '@program' })) + t.txt(AX, 446, 'Needs its place now', { on: 5, off: '6@goes', wait: '@now' }, { s: 'font-size:25px;font-weight:700' }) + t.txt(AX, 480, 'It cannot wait', { on: 5, off: '6@goes', wait: '@cannot' }, { s: 'font-size:23px;font-weight:600' });
    s += part(k.hlr43(AX, 300, AW, 116, 15) + '<rect class="sheet" x="' + AX + '" y="300" width="' + AW + '" height="116" rx="15"/>' + k.known('linux', AX + 50, 358, 64) + tx(AX + 96, 350, 'Linux', 26, 'start', 700) + tx(AX + 96, 382, 'kills the copy', 22), KP({ on: 6, now: ['6@linux'], wait: '@linux' }));
    s += part(k.hlr43(AX, 474, AW, 130, 15) + '<rect class="own" x="' + AX + '" y="474" width="' + AW + '" height="130" rx="15" fill="#F8E3DC" stroke="#B4553F" stroke-width="2.200"/>' + mo(AX + AW / 2, 520, 'OOMKilled', 30, 'middle', 750, C.BAD) + tx(AX + AW / 2, 556, 'Out of memory,', 23, 'middle', 600) + tx(AX + AW / 2, 584, 'killed', 23, 'middle', 600), KP({ on: 7, now: ['7@reason'], wait: '@reason' }));
    return { s: s, dy: 0, go: k.each43(7, function (n, mv) { var a;
      if (n < 4) k.glassTo('g6', false, 'e'); else if (n === 4) k.glassTo('g6', mv, 'e', [[L(4, '@sixteen', 0), 'z', 400]]); else if (n === 5) k.glassTo('g6', mv, 'z', [[L(5, '@needs', 0), 'u', 1500]]);
      else if (n === 6) { a = L(6, '@goes', 0); k.glassTo('g6', mv, 'u', [[a, 'o', 500], [Math.max(a + 900, L(6, '@kills', 0)), 'd']]); } else k.glassTo('g6', false, 'd'); }) };
  };

  S[7] = function () {
    var s = '', GX = 900, GW = 284, GY = 112, GH = 528, W = 780, H = function (v) { return k.glassLim('g7', GY, GH, v, 300); }, F = [112, 294, 476], i;
    s += part(k.glass('g7', GX, GY, GW, GH, { max: 300, limit: 256, lab: [[256, 'Limit 256 Mi']], fz: 24, z: 24, st: { z: { m: 16, t: '16 Mi' }, n: { m: 76, t: '76 Mi' }, h: { m: 110, t: '110 Mi' }, s: { m: 216, t: '216 Mi' }, a: { m: 204, t: '204 Mi' }, b: { m: 224, t: '224 Mi' }, c: { m: 212, t: '212 Mi' }, o: { m: 260, t: '260 Mi' } } }), KP({ on: 0, now: ['2@one', '5@line'] }));
    s += part('<path class="own" d="M' + (GX + 16) + ',' + H(110) + ' H' + (GX + GW - 16) + '" stroke="#1F2A44" stroke-width="3"/>' + tx(GX + 26, H(110) - 9, 'Highest: 110', 21, 'start', 650), KP({ on: 2, off: 3, now: [], wait: '@highest' }));
    var box = function (y, name, o) { return k.field(96, y, W, 164, o) + part(tx(120, y + 36, name, 24, 'start', 700, '#4A5E85'), KP(Object.assign({}, o, { now: [] }))); };
    s += box(F[0], 'Normal evening', { on: 1, now: ['1@normal'], wait: 0 }) + part(k.folk('f7a', 3, 15, 5), KP({ on: 1, wait: '@forty' })) + k.sum43(372, F[0] + 112, [['45', { on: 1, wait: '@forty' }], [': 3 copies', { on: 1, wait: '@fifteen' }], ['=', { on: 1, wait: '@fifteen' }], ['15', { on: 1, wait: '@fifteen' }, '#2457B0']], 42);
    s += box(F[1], 'Sale', { on: 3, now: ['3@sale'], wait: 0 }) + part(k.folk('f7b', 6, 25, 5, { z: 8.6 }), KP({ on: 3, wait: '@one' })) + k.sum43(372, F[1] + 82, [['150', { on: 3, wait: '@one' }], [': 3 copies', { on: 3, wait: '@fifty#2' }], ['=', { on: 3, wait: '@fifty#2' }], ['50', { on: 3, wait: '@fifty#2' }, '#2457B0']], 42);
    s += k.sum43(372, F[1] + 138, [['16 + 50 × 4', { on: 3, wait: '@needs' }], ['= 216', { on: 3, wait: '@two' }, '#2457B0']], 30);
    s += box(F[2], 'The Service sends each customer by chance', { on: 4, now: ['4@service'], wait: '@but' }) + part(k.known('service', 166, F[2] + 102, 76), KP({ on: 4, wait: '@service' })) + t.txt(224, F[2] + 98, 'The fixed door', { on: 4, wait: '@door' }, { s: 'font-size:24px;font-weight:650' }) + t.txt(224, F[2] + 128, 'It does not count', { on: 4, wait: '@not' }, { s: 'font-size:24px' });
    s += part(tx(660, F[2] + 98, 'Open pages', 24, 'end', 650) + tx(660, F[2] + 128, 'in this copy', 24, 'end'), KP({ on: 4, wait: '@count' })) + k.roll('r7', 700, F[2] + 126, ['50', '47', '52', '49', '61'], 74, { on: 4, now: [], wait: '@count' }, { a: 'start' });
    return { s: s, dy: 0, go: k.each43(5, function (n, mv) { var a = L(5, '@chance', 0) - 900, b = L(5, '@more', 0), K = [];
      k.folkTo('f7a', false, [[156, F[0] + 100], [226, F[0] + 100], [296, F[0] + 100]]); k.folkTo('f7b', false, [0, 1, 2, 3, 4, 5].map(function (j) { return [156 + j % 3 * 58, F[1] + 74 + Math.floor(j / 3) * 56]; }));
      if (n === 0) k.glassTo('g7', false, 'z'); else if (n === 1) k.glassTo('g7', mv, 'z', [[L(1, '@each', 0), 'n']]); else if (n === 2) k.glassTo('g7', mv, 'n', [[L(2, '@about', 0), 'h', 500], [L(2, '@moment', 0), 'n', 500]]); else if (n === 3) k.glassTo('g7', mv, 'n', [[L(3, '@each', 0), 's', 1400]]); else if (n === 4) k.glassTo('g7', false, 's');
      else k.glassTo('g7', mv, 's', [[a, 'a', 350], [a + 500, 'b', 350], [a + 1000, 'c', 350], [Math.max(a + 1500, b), 'o', 500]]);
      k.rollTo('r7', 5, mv && n === 5, n === 5 && !mv ? 4 : 0, n === 5 && mv ? [[a, 1], [a + 500, 2], [a + 1000, 3], [Math.max(a + 1500, b), 4]] : []); }) };
  };

  // the big picture: three copies in a row, their customers above them, a place for the customers who find no copy at the left
  k.TRI = { X: [356, 640, 924], W: 260, Y: 272, H: 292, cx: function (i) { return 356 + i * 284 + 130; }, seat: function (i, n, j) { return k.seat(486 + i * 284, n > 3 ? 162 : 230, n, j, 3, 68); }, pen: function (j) { return [146 + j % 2 * 72 + 32, 318 + Math.floor(j / 2) * 72]; } };
  // who stands where: a list of numbers of groups for the three copies; the rest waits at the left. own: which groups stand at each copy
  k.stand = function (own) { var P = []; own.forEach(function (g, i) { g.forEach(function (j, m) { P[j] = i === 'pen' ? k.TRI.pen(m) : k.TRI.seat(i, g.length, m); }); }); for (var j = 0; j < 6; j++) if (!P[j]) P[j] = k.TRI.pen(j); return P; };
  S[8] = function () {
    var s = '', T = k.TRI, i, ST = { e: { m: 16, t: '16 Mi' }, a: { m: 216, t: '216 Mi' }, b: { m: 290, t: 'Over 256 Mi' }, d: { m: 0, t: '', dead: 1 }, c: { m: 176, t: '176 Mi' }, h: { m: 270, t: 'Over 256 Mi' } }, N = ['0', '50', '75', '150', '40', '60'], TX = 380, TW = 700, TY = 596;
    s += k.field(96, 112, 236, 528, { on: 0, now: [] }, { c: '#F6F8FC' }) + part(tx(214, 164, '150', 46, 'middle', 750) + tx(214, 196, 'customers', 24, 'middle', 650), KP({ on: 0, off: 5, now: [] })) + part(tx(214, 164, '120', 46, 'middle', 750, '#2457B0') + tx(214, 196, 'customers', 24, 'middle', 650), KP({ on: 5, now: [], wait: 0 }));
    s += t.txt(214, 556, 'White page', { on: 3, off: 5, wait: '@third' }, { a: 'middle', s: 'font-size:25px;font-weight:700;fill:' + C.BAD }) + t.txt(214, 556, 'White page', { on: 6, wait: '@dead' }, { a: 'middle', s: 'font-size:25px;font-weight:700;fill:' + C.BAD });
    s += t.txt(214, 604, 'The sale', { on: 0, off: 5 }, { a: 'middle', s: 'font-size:24px;font-weight:650' }) + t.txt(214, 604, 'A second test', { on: 5, wait: '@second' }, { a: 'middle', s: 'font-size:24px;font-weight:650;fill:#2457B0' });
    for (i = 0; i < 3; i++) { s += k.hole43(T.X[i], T.Y, T.W, T.H, { on: 0 }) + part(k.glass('g8' + i, T.X[i], T.Y, T.W, T.H, { name: 'Copy ' + (i + 1), max: 300, limit: 256, lab: [[256, '256']], st: ST, start: 'a' }), { on: 0, cls: 'keep', now: i ? [] : ['1@copy'] }); s += part(N.map(function (q) { if (q === '0') return '<g id="n8' + i + '-0"></g>'; return '<g id="n8' + i + '-' + q + '" opacity="0">' + tx(T.cx(i), q === '150' ? 122 : 186, q, 32, 'middle', 750, q === '75' || q === '60' || q === '150' ? C.BAD : '#1F2A44') + '</g>'; }).join(''), { on: 0, cls: 'keep' }); }
    s += part(k.folk('f8', 6, 25, 5), { on: 0, off: 5, cls: 'keep' }) + part(k.folk('f9', 6, 20, 5), { on: 5, cls: 'keep', wait: 0 });
    // the seconds between the ends
    s += k.line43(TX, TY, TW, 1.5, [], { on: 3, off: 5, now: [], wait: 0 }); [[0, '0 s', 'Copy 1', 0], [1.1, '1.1 s', 'Copy 2', '@second'], [1.3, '1.3 s', 'Copy 3', '@third']].forEach(function (q, j) { var x = TX + TW * q[0] / 1.5; s += part('<circle class="own" cx="' + x + '" cy="' + TY + '" r="11" fill="#B4553F" stroke="#fff" stroke-width="3"/>' + tx(x + (j === 1 ? -14 : j ? 14 : 0), TY + 40, q[1], 25, j === 1 ? 'end' : j ? 'start' : 'middle', 700, C.BAD), KP({ on: 3, off: 5, now: [], wait: q[3] })); });
    s += t.txt(770, 610, '60 seconds: nothing falls', { on: 6, off: '6@then', wait: '@nothing' }, { a: 'middle', s: 'font-size:27px;font-weight:700;fill:' + C.OK }) + t.txt(770, 610, 'One copy less: 120 : 2 = 60 for each', { on: 6, wait: '@taken' }, { a: 'middle', s: 'font-size:27px;font-weight:700;fill:' + C.BAD }) + t.txt(770, 610, '120 : 3 = 40 for each copy', { on: 5, off: 6, wait: '@carry' }, { a: 'middle', s: 'font-size:27px;font-weight:700' }) + t.txt(770, 610, '150 : 2 = 75 for each', { on: 2, off: 3, wait: '@seventy' }, { a: 'middle', s: 'font-size:27px;font-weight:700;fill:' + C.BAD });
    var A = k.stand([[0, 1], [2, 3], [4, 5]]), B = k.stand([[], [2, 3, 0], [4, 5, 1]]), C3 = k.stand([[], [], [4, 5, 1, 2, 3, 0]]), PEN = k.stand([[], [], []]), ONE = k.stand([[0, 1, 2, 3, 4, 5], [], []]);
    var one = function (mv, st, keys) { [0, 1, 2].forEach(function (i) { k.glassTo('g8' + i, mv, st[i], keys && keys[i]); }); }, num = function (mv, st, keys) { [0, 1, 2].forEach(function (i) { k.svTurn('n8' + i + '-', N, mv, st[i], keys && keys.map(function (q) { return [q[0], q[1][i]]; })); }); }, put = function () { [0, 1, 2].forEach(function (i) { k.glassPut('g8' + i, false, 1); }); };
    return { s: s, dy: 0, go: k.each43(6, function (n, mv) { var a, b, c; put();
      if (n === 0) { one(false, 'aaa'); num(false, ['50', '50', '50']); k.folkTo('f8', false, A); }
      if (n === 1) { a = L(1, '@dies', 0); one(mv, 'aaa', [[[a - 500, 'b', 350], [a + 100, 'd']]]); num(mv, ['50', '50', '50']); k.folkTo('f8', mv, A, [[L(1, '@load', 0), A.map(function (q, j) { return j < 2 ? [q[0], q[1] - 16] : q; }), 260], [L(1, '@load', 0) + 300, A, 260]]); }
      if (n === 2) { a = L(2, '@sends', 0); c = L(2, '@too', 0); one(mv, 'daa', [null, [[c - 300, 'b', 900]], [[c - 300, 'b', 900]]]); num(mv, ['50', '50', '50'], [[a + 100, ['0', '50', '50']], [a + 900, ['0', '75', '75']]]); k.folkTo('f8', mv, A, [[a, B, 900]]); }
      if (n === 3) { a = L(3, '@second', 0); b = L(3, '@third', 0); one(mv, 'dbb', [null, [[a, 'd']], [[b, 'd']]]); num(mv, ['0', '75', '75'], [[a + 200, ['0', '0', '150']], [b + 100, ['0', '0', '0']]]); k.folkTo('f8', mv, B, [[a + 150, C3, 700], [b + 150, PEN, 900]]); }
      if (n === 4) { a = L(4, '@back', 0) - 200; b = L(4, '@gets', 0); c = L(4, '@dies', 0); one(mv, 'ddd', [[[a, 'e', 300], [b + 500, 'b', 800], [c, 'd']]]); num(mv, ['0', '0', '0'], [[b + 300, ['150', '0', '0']], [c + 100, ['0', '0', '0']]]); k.folkTo('f8', mv, PEN, [[b, ONE, 800], [c + 150, PEN, 800]]); }
      if (n < 5) k.folkTo('f9', false, PEN);
      if (n >= 5) k.folkTo('f8', false, PEN);
      if (n === 5) { a = L(5, '@carry', 0); one(mv, 'eee', [0, 1, 2].map(function () { return [[a + 500, 'c', 900]]; })); num(mv, ['0', '0', '0'], [[a + 500, ['40', '40', '40']]]); k.folkTo('f9', mv, PEN, [[a, A, 900]]); }
      if (n === 6) { a = L(6, '@taken', 0); b = L(6, '@dead', 0); one(mv, 'ccc', [null, [[a + 700, 'h', 900], [b - 100, 'd']], [[a + 700, 'h', 900], [b + 100, 'd']]]); num(mv, ['40', '40', '40'], [[a + 300, ['0', '60', '60']], [b + 200, ['0', '0', '0']]]); k.glassPut('g80', mv, 0, a); k.folkTo('f9', mv, A, [[a + 150, B, 800], [b + 250, PEN, 700]]); }
    }) };
  };
})();
