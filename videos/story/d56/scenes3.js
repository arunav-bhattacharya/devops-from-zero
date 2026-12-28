/* Steps 6 to 9: a cluster with its nodes, the file on the node, the three parts of its name, and how a small folder throws its oldest file away. */
(function () {
  var k = KIT, S = k.S, LG = k.logs, t = k.work, part = k.part, D = k.d56, W = D.W, L = k.when, KP = t.KP, C = k.COL, tx = LG.tx, mo = LG.mo, INK = D.INK, MUT = D.MUT, NAVY = k.NAVY, E = 'cubic-bezier(.45,0,.2,1)', POD = 'tickets-7d79b7bf-qjlsq';

  S[6] = function () {
    var s = '', one = function (st, o) { return part(LG.hl(400, 200, 480, 240, 20) + '<g transform="translate(400 200)">' + k.rack(480, 240, st, 'One computer') + '</g>' + k.crate(440, 280, 400, 110, 'Train Tickets', { sign: 'tickets', state: st, fs: 27 }), KP(o)); };
    s += one('', { on: 0, off: '1@stops', now: [] }) + one('dead', { on: 1, off: 2, now: ['1@stops'], wait: '@stops' }) + D.pill(640, 494, 'The shop is away', 'bad', { on: 1, off: 2, now: ['1@shop'], wait: '@shop' });
    var c = D.frame({ on: 2, now: ['2@cluster'], wait: '@cluster' });
    [0, 1, 2].forEach(function (n) { c += D.node(n, { on: 2, now: ['2@node', '5@three'], wait: L(2, '@computers', 0) - 700 + n * 180 }); });
    c += D.pod(1, { on: 3, now: ['3@pod', '4@this'], wait: '@runs' }) + D.pod(2, { on: 4, now: ['4@that'], wait: '@two' });
    s += '<g id="lap6">' + t.laptop(212, 98, 856, { on: 5, now: ['5@laptop'], wait: '@max' }) + '</g>' + '<g id="w6">' + c + '</g>';
    s += part(k.label(1048, 256, 'Node', [990, 256], { left: 1016 }), KP({ on: 2, off: 5, now: ['2@node'], wait: '@node' })) + part(k.label(1048, 124, 'Cluster', [986, 124], { left: 1016 }), KP({ on: 2, off: 5, now: ['2@cluster'], wait: '@cluster' }));
    s += D.sheet(96, 270, 116, 92, { on: 4, off: 5, now: ['4@two'], wait: '@program' }, tx(154, 310, 'Same', 23, INK, 650, 'middle') + tx(154, 340, 'program', 23, INK, 650, 'middle'));
    s += D.sheet(80, 270, 104, 92, { on: 5, now: ['5@practice'], wait: '@only' }, tx(132, 310, 'Only for', 22, INK, 650, 'middle') + tx(132, 340, 'practice', 22, INK, 650, 'middle'));
    return { s: s, dy: 0, go: D.each(5, function (n, mv) { var a = [[164, 0], 1, 1], b = [[199, 9], .926, 1], u = n === 5 ? L(5, '@max', 0) : 0; if (n === 5 && mv) k.morph('w6', mv, [[0, a[0], 1, 1], [u, a[0], 1, 1, E], [u + 800, b[0], b[1], 1]]); else k.morph('w6', false, [[0].concat(n < 5 ? a : b)]); }) };
  };

  // step 7: into the node worker
  S[7] = function () {
    k.dir = 'cluster-logs';
    var s = '', y = function (i) { return 420 + i * 42; }, V = [W.node(1), [96, 108, 1088, 230]], P = W.pod(1), F = W.fold(1), w = '';
    w += D.frame({ on: 0, off: 4, now: [] }) + [0, 1, 2].map(function (n) { return D.node(n, { on: 0, off: n === 1 ? undefined : 4, now: n === 1 ? ['2@node', '3@node'] : [] }); }).join('') + D.pod(1, { on: 0, now: ['1@program'] }) + D.pod(2, { on: 0, off: 4, now: [] });
    w += D.fold(1, { on: 2, now: ['2@file', '3@files', '4@folder', '5@file'], wait: '@node#1' }) + D.t(P[0] + 236 + 260, F[1] + 34, 'Its disk', 20, MUT, { on: 2, wait: '@disk' });
    w += LG.line('a7', 'app started');
    s += D.cam('v7', w);
    s += part(k.label(985, 285, 'This node is a container'), KP({ on: 3, now: ['3@container'], wait: '@container' }));
    s += t.term(96, 352, 1088, 294, 'Terminal', { on: 4, now: [], wait: 0 });
    s += t.cmd(108, y(0) + 10, 1064, '$ docker exec train-tickets-worker ls /var/log/containers', { on: 4, now: ['4@docker'], wait: '@docker' });
    ['elasticsearch-..._logging_elasticsearch-....log', 'kindnet-..._kube-system_kindnet-cni-....log', 'kube-proxy-..._kube-system_kube-proxy-....log', POD + '_default_shop-....log'].forEach(function (q, i) { s += t.cmd(108, y(i + 1) + 6, 1064, q, { on: 4, now: i === 3 ? ['5@one', '5@last'] : ['5@one'], wait: L(4, '@lists', 0) + i * 110 }); });
    return { s: s, dy: 0, go: D.each(5, function (n, mv) { var a = [P[0] + 118, P[1] + 60], b = [P[0] + 340, P[1] + 24], c = [F[0] + 100, F[1] + 64], u;
      if (n < 1) k.cam('v7', false, [[0, null]]); else if (n === 1 && mv) k.cam('v7', mv, [[0, null], [100, null], [1100, V]]); else k.cam('v7', false, [[0, V]]);
      if (n === 1) { u = Math.max(1150, L(1, '@line', 0)); k.fly('a7', mv, mv ? [[0, a, 0], [u, a, 0, E], [u + 420, b, 1]] : [[0, b, 1]]); }
      else if (n === 2 && mv) { u = Math.max(L(2, '@writes', 0), 500); k.fly('a7', mv, [[0, b, 1], [u, b, 1, E], [u + 900, c, 1], [u + 1300, c, 1], [u + 1450, c, 0]]); } else k.see('a7', 0); }) };
  };

  // step 8: the long name in three parts
  S[8] = function () {
    var s = '', Y = 212, A = k.anatomy(96, Y, [[POD, 0, { on: 2, now: ['2@pod', '5@says'], wait: 0 }, '#326CE5'], ['default', 0, { on: 3, now: ['3@namespace', '5@says'], wait: 0 }, '#7A5FB4'], ['shop', 0, { on: 4, now: ['4@third', '5@says'], wait: 0 }, '#2C86B8'], ['....log', 0, { on: 4, now: ['4@long'], wait: 0 }, '#8794AE']], { z: 32, gap: 32 }), G = k.anatomy(96, Y, [[POD, 0, { on: 1, off: 2, now: [], wait: '@three' }, '#8794AE'], ['default', 0, { on: 1, off: 3, now: [], wait: '@three+160' }, '#8794AE'], ['shop', 0, { on: 1, off: 4, now: [], wait: '@three+320' }, '#8794AE'], ['....log', 0, { on: 1, off: 4, now: [], wait: '@three+320' }, '#8794AE']], { z: 32, gap: 32 });
    var gapx = function (i) { return A.x[i] + A.w[i] + 16; };
    s += '<g id="g8">' + D.sheet(96, Y - 40, 1024, 80, { on: 0, off: '1@three', now: ['1@name'] }, k.known('log', 142, Y, 46) + mo(190, Y + 10, POD + '_default_shop-....log', 29)) + G.s + A.s;
    s += part([0, 1].map(function (i) { return '<rect class="hl" x="' + (gapx(i) - 14) + '" y="' + (Y - 28) + '" width="28" height="60" rx="8"/>' + mo(gapx(i), Y + 8, '_', 32, INK, 'middle'); }).join('') + mo(gapx(2), Y + 10, '-', 28, INK, 'middle'), KP({ on: 1, now: ['1@line'], wait: '@three+160' }));
    var nm = function (i, a, b, o) { var x = A.x[i] + A.w[i] / 2; return part('<g class="own"><path d="M' + (A.x[i] + 6) + ',' + (Y + 38) + ' v6 q0,7 7,7 H' + (A.x[i] + A.w[i] - 13) + ' q7,0 7,-7 v-6" fill="none" stroke="#5B7FB8" stroke-width="2.400" stroke-linecap="round"/></g>' + tx(x, Y + 88, a, 25, INK, 700, 'middle'), KP(o)); };
    s += nm(0, 'Name of the Pod', 0, { on: 2, now: ['2@name'], wait: '@name' }) + nm(1, 'Namespace', 0, { on: 3, now: ['3@namespace'], wait: '@namespace' }) + nm(2, 'Container', 0, { on: 4, now: ['4@container'], wait: '@container' });
    // two folders for names
    var fold = function (x, name, pods, o) { return k.folder(x, 366, 532, 190, 'Namespace: ' + name, o) + pods.map(function (q, i) { return part('<g class="own"><rect x="' + (x + 24) + '" y="' + (424 + i * 60) + '" width="484" height="48" rx="10" fill="#fff" stroke="#326CE5" stroke-width="1.800"/></g>' + k.known('pod', x + 50, 448 + i * 60, 30) + mo(x + 76, 455 + i * 60, q), KP(D.no(o))); }).join(''); };
    s += fold(96, 'default', [POD, 'tickets-7d79b7bf-np62w'], { on: 3, now: ['3@default'], wait: '@folder' }) + fold(652, 'logging', ['elasticsearch-54cf57b99d-sjwfl'], { on: 3, now: [], wait: '@folder+300' }) + '</g>';
    s += part('<rect class="own" x="78" y="164" width="' + (A.x[2] + A.w[2] - 60) + '" height="160" rx="22" fill="none" stroke="#3F8F5F" stroke-width="4" stroke-dasharray="10 8"/>', KP({ on: 5, now: [], wait: '@says' })) + D.pill(330, 132, 'Who wrote the lines', 'good', { on: 5, now: ['5@who'], wait: '@who' }) + part(k.label(980, 612, 'We need this later'), KP({ on: 5, now: ['5@later'], wait: '@need' }));
    return { s: s, dy: 0, go: D.each(5, function (n, mv) { D.lift('g8', mv, n, 3, [32, 110]); }) };
  };

  // step 9: two files with room for three lines
  S[9] = function () {
    var s = '<g id="g9">', X = [96, 470, 844], w = 340, Y = 168, FN = ['File 1', 'File 2', 'File 3'], at = function (i) { var a = [[3, '@one'], [3, '@two'], [3, '@three'], [4, 0, 0], [4, 0, 180], [4, 0, 360], [4, '@seven', 0]][i]; return { on: a[0], wait: (a[1] ? L(a[0], a[1], 0) : 0) + (a[2] || 0) }; };
    s += part('<g class="own"><rect x="78" y="100" width="1124" height="300" rx="20" fill="#F2F6FC" stroke="#A9B9D6" stroke-width="2"/></g>' + k.known('node', 112, 130, 34) + tx(140, 138, 'The node', 24, INK, 650), KP({ on: 0, now: [] })) + D.t(1180, 138, 'Example: 3 lines in a file, 2 files', 24, '#2457B0', { on: 2, wait: '@three' }, 'end');
    s += D.sheet(250, 210, 480, 130, { on: 0, off: 2, now: ['1@file'] }, k.known('log', 306, 275, 66) + tx(360, 268, 'A file of the shop', 27, INK, 700) + tx(360, 304, 'It grows with each line', 23, MUT)) + part(k.known('disk', 900, 275, 74) + tx(900, 344, 'The disk has an end', 23, D.RED, 650, 'middle') + k.xmark(940, 240), KP({ on: 1, off: 2, now: ['1@end'], wait: '@disk' }));
    s += LG.hole(X[0], Y, w, D.fileH, ['File 1 is deleted', 'Lines 1, 2, 3: gone'], { on: 4, now: ['5@gone'], wait: L(4, '@deleted', 0) + 500 });
    var ln = function (a, i, now) { return D.ln(X[a], Y, w, i, 'Line ' + (a * 3 + i + 1), Object.assign({ now: now || [] }, at(a * 3 + i))); };
    s += D.file('f91', X[0], Y, w, FN[0], { on: 2, now: ['4@first'], wait: '@file' }, [0, 1, 2].map(function (i) { return ln(0, i, ['3' + ['@one', '@two', '@three'][i]]); }).join('') + D.t(X[0] + w - 20, Y + 33, 'full', 22, MUT, { on: 3, wait: L(3, '@three', 0) + 300 }, 'end'));
    s += part('<g class="own"><rect x="' + X[1] + '" y="' + Y + '" width="' + w + '" height="' + D.fileH + '" rx="12" fill="none" stroke="#A9B9D6" stroke-width="2" stroke-dasharray="9 8"/></g>' + tx(X[1] + w / 2, Y + 112, 'Place for file 2', 23, MUT, 600, 'middle'), KP({ on: 2, off: '3@new', now: [], wait: '@two' }));
    s += D.file('f92', X[1], Y, w, FN[1], { on: 3, now: ['3@new'], wait: '@new' }, [0, 1, 2].map(function (i) { return ln(1, i); }).join('') + D.t(X[1] + w - 20, Y + 33, 'full', 22, MUT, { on: 4, wait: 560 }, 'end')) + D.file('f93', X[2], Y, w, FN[2], { on: 4, now: ['4@again'], wait: '@seven' }, ln(2, 0, ['4@seven']));
    s += D.pill(X[1] + 170, 432, 'Three files: too many', 'bad', { on: 4, off: '4@deleted', now: ['4@many'], wait: '@many' });
    // the name, and the real numbers
    s += '</g>' + k.duo(430, 440, 420, 'Log rotation', 'New file in, oldest file out', { on: 5, off: 6, now: ['5@rotation'], wait: '@change' }, C.BLUE[1]);
    s += D.t(96, 446, 'A real node, for each container', 24, INK, { on: 6, wait: 0 });
    s += D.sheet(884, 474, 300, 96, { on: 7, off: 8, now: ['7@fifty'], wait: '@each' }, tx(1034, 514, '5 x 10 = 50 MB', 26, INK, 700, 'middle') + tx(1034, 548, 'for each container', 23, MUT, 600, 'middle'));
    [1, 2, 3, 4, 5].forEach(function (n, i) { var x = 96 + i * 150; s += D.sheet(x, 466, 136, 112, { on: 6, now: i ? ['6@five'] : ['6@five', '8@file'], wait: L(6, '@five', 0) + i * 130 }, k.known('log', x + 68, 498, 36) + tx(x + 68, 554, '10 MB', 25, INK, 700, 'middle')); });
    s += D.t(96, 614, 'The oldest one: deleted next', 23, D.RED, { on: 8, wait: '@some' }) + t.ar('M856,522 H930', [942, 522], { on: 8, now: [], wait: '@leave' }, '#3F8F5F', { w: 5, k: 1.3 }) + D.sheet(956, 474, 228, 96, { on: 8, now: ['8@leave'], wait: '@leave' }, tx(1070, 514, 'Leave the node', 23, D.OK, 700, 'middle') + tx(1070, 546, 'in time', 23, D.OK, 700, 'middle'));
    return { s: s, dy: 6, go: D.each(8, function (n, mv) { D.lift('g9', mv, n, 5, [0, 90]); D.go('f91', mv, n, 4, L(4, '@deleted', 0), [0, 0], [0, 110, 0], 700); }) };
  };
})();
