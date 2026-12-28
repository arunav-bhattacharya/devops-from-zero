/* Steps 6 to 11: the railway, the railway beside the software, kubectl diff, a program that looks, push and pull, the three parts of Argo CD. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, O = k.gitops, G = k.git, tx = O.tx, NAVY = k.NAVY, Q = PRO.Q, C = O.C;
  // the railway: the office at the left, the station at the right. It gives the places
  var rail = function (id, OX, OY, oz, SX, SY, sz, f) {
    var q = function (x, y, z, u, v, h) { var p = Q(0, 0, u, v, h || 0); return [x + z * p[0], y + z * p[1]]; }, d = k.draw, R = { a: function (u, v, h) { return q(OX, OY, oz, u, v, h); }, b: function (u, v, h) { return q(SX, SY, sz, u, v, h === undefined ? 9 : h); } }, ds = R.a(6, -14), cl = R.a(-30, 34);
    R.s = part(d('RailOffice', OX, OY, oz) + d('Figure', cl[0], cl[1], oz * .95, { pose: 'stand', who: 'cu14' }) + d('KitchenTable', ds[0], ds[1], oz, {}), KP({ on: 0, now: [] })) + part(d('TrainStop', SX, SY, sz, {}), KP({ on: 0, now: [] })); return R;
  };
  k.rail = rail;

  S[6] = function () {
    var s = '', R = rail('r6', 316, 452, 1.55, 850, 452, 2.05), a = R.b(100, -30), b = R.b(-20, -30), c = R.b(-46, -36), TX = 116, W = 400, SX = 708, walk = function (m) { return G.track('m6', [a[0], a[1], 0], m); };
    s += R.s;
    s += t.tag('Head office', 316, 626, { on: 1, now: ['1@head'], wait: '@head' }) + t.tag('Station', 716, 632, { on: 1, now: ['1@stations'], wait: '@railway' });
    s += part('<g id="g6">' + k.draw('Figure', c[0], c[1], 2, { pose: 'raise', flip: 1, who: 'cu10' }) + '</g>', { on: 3, cls: 'keep', wait: '@somebody' });
    s += part('<g id="m6">' + k.draw('Figure', 0, 0, 2.05, { pose: 'hold', flip: 1, who: 'cu12' }) + '</g>', { on: 2, cls: 'keep' });
    s += O.sheet('p6', TX, 112, W, { icon: 'schedule', name: 'Timetable', plain: 1, rh: 62, ch: 44, fs: 24, rows: [['Next train', ['10:20', '10:30']]] }, { on: 1, now: ['1@timetable', '2@timetable', '5@timetable', '6@reads'], wait: '@timetable' });
    s += O.sheet('q6', SX, 112, W, { icon: 'find', name: 'Sign at the station', plain: 1, rh: 62, ch: 44, fs: 24, rows: [['Next train', ['10:20', '10:30']]] }, { on: 2, now: ['2@signs', '3@sign', '4@sets', '6@changes'], wait: '@signs' });
    s += O.eq('e6', (TX + W + SX) / 2, 168, 66, { on: 2, wait: '@compares' });
    s += O.first(TX + W - 8, 118, 1, 'First', { on: 5, wait: '@changes' }) + O.first(SX + W - 8, 118, 1, 'First', { on: 3, off: 5, wait: '@half' }) + O.first(SX + W - 8, 118, 2, 'Then', { on: 6, wait: '@changes' });
    s += part(k.label(a[0] - 60, b[1] - 190, 'Manager'), KP({ on: 2, off: 3, now: ['2@manager'], wait: '@manager' })) + part(k.label(a[0] - 60, b[1] - 190, 'Manager'), KP({ on: 4, now: ['4@manager'], wait: '@manager' })) + part(k.label(a[0] - 120, b[1] - 190, 'Somebody', [c[0] + 26, c[1] - 128], { from: [a[0] - 186, b[1] - 190] }), KP({ on: 3, off: 4, now: [], wait: '@somebody' }));
    return { s: s, dy: 0, go: G.go(6, [walk([[2, '@manager', [a[0], a[1], 1], 200], [2, '@walks', [b[0], b[1], 1], 1600], [3, '@one', [a[0], a[1], 0], 700], [4, '@manager', [a[0], a[1], 1], 150], [4, '@next', [b[0], b[1], 1], 1000]]), G.track('g6', [0, 0, 1], [[4, '@manager', [-40, 24, 0], 500]]),
      O.set('p6', 0, '10:20', [[5, '@changes', '10:30']]), O.set('q6', 0, '10:20', [[3, '@half', '10:30'], [4, '@sets', '10:20'], [6, '@changes', '10:30']]), O.life('e6-', ['=', '!', '?'], '=', [[3, '@half', '!'], [4, '@sets', '='], [5, '@changes', '!'], [6, '@changes', '=']])]) };
  };

  S[7] = function () {
    var s = '', R = rail('r7', 192, 262, .72, 408, 262, .86), Y = 392, p = R.b(-10, -30), RX = 604;
    s += k.field(96, 112, 464, 252, { on: 0, now: [] }) + R.s + part(k.draw('Figure', p[0], p[1], .86, { pose: 'hold', flip: 1, who: 'cu12' }), KP({ on: 0, now: [] }));
    [['Timetable', 'git', 'The files in Git', 1, '@timetable', '@files'], ['Sign', 'cluster', 'The cluster', 2, '@signs', '@cluster'], ['Manager', 'controller', 'A program', 3, '@manager', '@program'], ['Moved sign', 'person', 'A change by hand', 4, '@moved', '@change']].forEach(function (q, i) { var y = Y + i * 64;
      s += k.one(96, y, 156, q[0], { on: q[3], now: [q[3] + q[4]], wait: q[4] }, { h: 54 }) + t.ar('M258,' + (y + 27) + ' H278', [290, y + 27], { on: q[3], now: [], wait: q[5] }, NAVY) + k.one(298, y, 262, q[2], { on: q[3], now: [q[3] + q[5]], wait: q[5] }, { h: 54, icon: q[1] }); });
    // the same three things as software
    s += O.side('git', RX, 112, 180, 400, 'Git', { on: 1, off: 5, now: ['1@files'], wait: '@files' }) + part(k.known('source', RX + 90, 266, 104) + tx(RX + 90, 372, 'What must', 24, 'middle') + tx(RX + 90, 404, 'run', 24, 'middle'), KP({ on: 1, off: 5, now: [], wait: '@must' }));
    s += O.side('cluster', RX + 400, 112, 180, 400, 'Cluster', { on: 2, off: 5, now: ['2@cluster'], wait: '@cluster' }) + part(k.known('pod', RX + 490, 266, 104) + tx(RX + 490, 372, 'What runs', 24, 'middle') + tx(RX + 490, 404, 'now', 24, 'middle'), KP({ on: 2, off: 5, now: [], wait: '@runs' }));
    s += O.app('a7', RX + 290, 266, 136, { on: 3, off: 5, now: ['3@program'], wait: '@program' }, { icon: 'controller' }) + O.wire('M' + (RX + 188) + ',266 H' + (RX + 200), [RX + 214, 266], { on: 3, off: 5, wait: '@compares' }) + O.wire('M' + (RX + 366) + ',266 H' + (RX + 382), [RX + 396, 266], { on: 3, off: 5, wait: '@compares+300' }) + O.words(RX + 290, 380, 'Again and again', { on: 3, off: 5, wait: '@again' }, { a: 'middle', z: 22 });
    s += O.hand('h7', RX + 490, 522, '', { on: 4, off: 5, wait: '@hand' }) + O.words(RX + 290, 560, 'A person changes', { on: 4, off: 5, wait: '@change' }, { a: 'middle' }) + O.words(RX + 290, 592, 'the cluster by hand', { on: 4, off: 5, wait: '@hand' }, { a: 'middle' });
    // the difference
    var bx = function (y, o) { return k.field(RX, y, 580, 256, o); };
    s += bx(112, { on: 5, now: ['5@manager'], wait: 0 }) + part(k.halo(RX + 84, 320, 54, 24) + k.draw('Figure', RX + 84, 318, 2.2, { pose: 'stand', who: 'cu12' }) + tx(RX + 84, 350, 'Manager', 22, 'middle', 650), KP({ on: 5, now: [], wait: 0 }));
    s += O.sheet('p7', RX + 190, 136, 366, { icon: 'schedule', name: 'Timetable', plain: 1, rh: 58, ch: 42, rows: [['Next train', '25:10']] }, { on: 5, now: ['5@wrong'], wait: '@stops' }) + part(k.tick(RX + 206, 296) + tx(RX + 230, 304, 'Stops, and asks the office', 24, 0, 650, C.ok), KP({ on: 5, now: [], wait: '@stops' }));
    s += bx(388, { on: 6, now: ['6@program'], wait: 0 }) + O.app('b7', RX + 84, 496, 112, { on: 6, now: [], wait: 0 }, { icon: 'controller', name: 'Program' });
    s += O.sheet('u7', RX + 190, 408, 366, { icon: 'cluster', name: 'The cluster', plain: 1, rh: 58, ch: 42, rows: [['Address', ['calendar-new', 'calendar-old']]] }, { on: 6, now: ['6@follows'], wait: 0 }) + part(k.xmark(RX + 206, 566) + tx(RX + 230, 574, 'Writes the wrong plan too', 24, 0, 650, '#8E3A26'), KP({ on: 6, now: [], wait: '@follows' }));
    return { s: s, dy: 0, go: G.go(6, [O.spin('a7', [[3, '@compares', 1]], RX + 290, 266), O.spin('b7', [[6, '@judge', 1]], RX + 84, 496), O.set('u7', 0, 'calendar-new', [[6, '@follows', 'calendar-old']])]) };
  };

  S[8] = function () {
    k.dir = 'booking';
    var s = '', W = 440, X2 = 744, TY = 250, ly = function (i) { return TY + 64 + i * 33; }, n = function (a) { return { on: a[0], now: [a[0] + a[1]], wait: a[2] || a[1] }; };
    s += O.sheet('f8', 96, 112, W, { icon: 'git', name: 'The files', plain: 1, rh: 62, ch: 42, fs: 24, rows: [['Address', 'calendar-old']] }, { on: 0, now: ['1@files'] }) + O.sheet('c8', X2, 112, W, { icon: 'cluster', name: 'The cluster', plain: 1, rh: 62, ch: 42, fs: 24, rows: [['Address', 'calendar-new']] }, { on: 0, now: ['1@cluster'] }) + O.eq('e8', 640, 170, 72, { on: 1, wait: '@difference' });
    s += t.term(96, TY, 620, 236, 'Terminal: the cluster of the clinic', { on: 2, now: ['2@kubectl'], wait: 0 }) + k.lines(96, TY, 620, [['$ kubectl diff -f k8s/', { on: 2, now: ['2@kubectl'], wait: '@kubectl' }], ['...', { on: 2, wait: '@compares' }], [k.RED('-  CALENDAR_URL: http://calendar-new'), { on: 2, now: ['4@minus'], wait: '@compares' }], [k.GRN('+  CALENDAR_URL: http://calendar-old'), { on: 2, now: ['4@plus'], wait: '@compares' }], ['...', { on: 2, wait: '@compares' }]], 33);
    s += k.one(752, TY, 432, 'It changes nothing', { on: 3, now: ['3@nothing'], wait: '@nothing' }, { h: 54, icon: 'find' });
    s += k.one(752, ly(2) - 40, 432, 'Minus: in the cluster now', { on: 4, now: ['4@minus'], wait: '@minus' }, { h: 50 }) + k.one(752, ly(3) - 7, 432, 'Plus: in the file', { on: 4, now: ['4@plus'], wait: '@plus' }, { h: 50 }) + k.one(752, ly(3) + 53, 432, 'So the next apply writes it', { on: 4, now: [], wait: '@file' }, { h: 50 });
    s += k.field(96, 530, 470, 116, { on: 5, now: ['5@drift'], wait: '@name' }, { c: '#FBF2E0', s: '#CDA45E' }) + O.words(331, 582, 'Drift', { on: 5, wait: '@drift' }, { a: 'middle', z: 44, w: 750, c: '#7A5413' }) + O.words(331, 624, 'Files and cluster are different', { on: 5, wait: '@difference' }, { a: 'middle', z: 24 });
    // four days, one look
    var dx = function (i) { return 598 + i * 149; };
    ['Friday', 'Saturday', 'Sunday', 'Monday'].forEach(function (d, i) { s += k.field(dx(i), 530, 139, 116, { on: 6, now: i === 3 ? ['6@sees'] : i ? [] : ['7@friday'], wait: 0 }) + O.words(dx(i) + 69, 556, d, { on: 6, wait: 0 }, { a: 'middle', z: 22 }) + (i === 3 ? part(k.known('find', dx(i) + 69, 588, 38) + tx(dx(i) + 69, 634, 'One look', 21, 'middle', 650, C.ok), KP({ on: 6, now: [], wait: '@sees' })) : part(k.known('find', dx(i) + 69, 588, 38, { state: 'off' }) + tx(dx(i) + 69, 634, 'No look', 21, 'middle', 650, i ? O.C.mut : '#8E3A26'), KP({ on: 7, now: [], wait: i ? '@only' : '@nobody' }))); });
    return { s: s, dy: 0, go: G.go(7, [O.life('e8-', ['=', '!', '?'], '!', [])]) };
  };

  S[9] = function () {
    var s = '', GX = 96, GW = 330, CX = 476, Y = 112, H = 292, AX = 592, AY = 262;
    s += O.side('git', GX, Y, GW, H, 'Git: the plan', { on: 0, now: ['2@plan', '4@git'] }) + O.side('cluster', CX, Y, 1184 - CX, H, 'Cluster: the facts', { on: 0, now: ['2@facts'] });
    s += O.sheet('f9', GX + 14, 206, GW - 28, { icon: 'source', name: 'k8s', kind: 'Folder', rh: 58, rows: [['Address', ['calendar-old', 'calendar-new']]] }, { on: 0, now: ['2@folder'] }) + O.sheet('c9', 746, 206, 420, { icon: 'configmap', name: 'clinic-config', rh: 58, rows: [['Address', ['calendar-old', 'calendar-new']]] }, { on: 0, now: ['2@facts'] });
    s += O.app('a9', AX, AY, 122, { on: 1, now: ['1@program', '1@controllers'], wait: '@program' }, { icon: 'controller' });
    s += O.wire('M' + (GX + GW + 6) + ',' + AY + ' H' + (AX - 88), [AX - 72, AY], { on: 2, wait: '@plan' }) + O.wire('M' + (AX + 70) + ',' + AY + ' H728', [744, AY], { on: 2, wait: '@facts' }) + O.words(AX, 364, 'Compares', { on: 2, wait: '@compares' }, { a: 'middle' }) + O.words(AX, 182, 'Controller', { on: 1, wait: '@controllers' }, { a: 'middle', z: 22 });
    s += k.duoI('person', 96, 440, 524, 'A person', 'Looks only sometimes', { on: 1, off: 3, now: ['1@person'], wait: '@person' }, { s: 'fill:#8E3A26' }, { on: 1, off: 3, wait: '@person' }) + k.duoI('controller', 660, 440, 524, 'A controller', 'Looks again and again', { on: 1, off: 3, now: ['1@controllers', '2@controller'], wait: '@controllers' }, { s: 'fill:#2F7D55' }, { on: 1, off: 3, wait: '@controllers' });
    // the rule: a hand goes to the cluster (no) and to Git (yes)
    s += O.hand('i9', 1010, 300, '', { on: 3, off: 4, wait: '@change' }) + part(k.xmark(1080, 336), KP({ on: 3, off: 4, now: [], wait: '@nowhere' })) + O.hand('j9', 262, 300, '', { on: 3, off: 4, wait: '@git' }) + part(k.tick(332, 336), KP({ on: 3, off: 4, now: [], wait: '@git' }));
    s += k.field(96, 428, 1088, 78, { on: 3, now: ['3@rule'], wait: '@rule' }, { c: '#EAF1FD', s: '#8DA3C4' }) + O.words(640, 478, 'One rule: a change goes into Git, and nowhere else', { on: 3, wait: '@rule' }, { a: 'middle', z: 30, w: 700 });
    [['What runs', 'The files', 'source', '@what'], ['Who', 'The name', 'person', '@who'], ['When', 'The time', 'schedule', '@when'], ['Why', 'The message', 'document', '@why']].forEach(function (q, i) { s += k.duoI(q[2], 96 + i * 277, 540, 257, q[0], q[1], { on: 4, off: 5, now: ['4' + q[3]], wait: q[3] }); });
    s += k.field(96, 526, 1088, 120, { on: 5, now: ['5@gitops'], wait: '@way' }, { c: '#FBF5EC', s: '#CDB07B' }) + part(k.known('git', 158, 586, 72) + tx(212, 605, 'GitOps', 54, 0, 750), KP({ on: 5, wait: '@gitops' })) + O.words(470, 595, 'You operate your system through Git', { on: 5, wait: '@operate' }, { z: 28 });
    return { s: s, dy: 0, go: G.go(5, [O.spin('a9', [[1, '@controllers', 1], [2, '@again', 2], [4, '@runs', 1]], AX, AY), G.track('i9', [0, 70, 1], [[3, '@change', [0, 0, 1], 500]]), G.track('j9', [0, 70, 1], [[3, '@git', [0, 0, 1], 500]])]) };
  };

  S[10] = function () {
    var s = '', H = 256, Y = [112, 390], GX = 250, GW = 170, box = function (x, y, o) { return part(k.known('configmap', x, y, 50) + k.known('service', x + 74, y, 50) + k.known('deployment', x + 148, y, 50), KP(Object.assign({ now: [] }, o))); };
    [0, 1].forEach(function (i) { var o = i ? { on: 5, wait: 0 } : { on: 1, wait: '@usual' }, y = Y[i];
      s += k.field(96, y, 136, H, o) + O.words(164, y + 44, i ? 'Turned' : 'The usual', o, { a: 'middle', z: 22 }) + O.words(164, y + 72, i ? 'around' : 'way', o, { a: 'middle', z: 22 }) + O.words(164, y + 150, i ? 'Pull' : 'Push', { on: 7, wait: i ? '@pull' : '@push' }, { a: 'middle', z: 40, w: 750, c: i ? C.ok : NAVY });
      s += O.side('git', GX, y, GW, H, 'Git', Object.assign({ now: [] }, o)) + part(k.known('source', GX + 85, y + 122, 74) + tx(GX + 85, y + 190, 'The files', 22, 'middle'), KP(Object.assign({ now: [] }, o))); });
    // push
    s += O.side('cluster', 820, Y[0], 364, H, 'Cluster', { on: 1, now: ['3@cluster'], wait: '@usual' }) + box(928, Y[0] + 126, { on: 2, wait: '@sends' }) + O.words(1002, Y[0] + 210, 'Nobody compares', { on: 4, wait: '@nobody' }, { a: 'middle', c: '#8E3A26' });
    s += k.field(496, Y[0], 260, H, { on: 2, off: '4@ends', now: ['2@pipeline', '3@pipeline'], wait: '@pipeline' }) + part(k.known('pipeline', 626, Y[0] + 74, 72) + tx(626, Y[0] + 138, 'Pipeline', 24, 'middle', 650), KP({ on: 2, off: '4@ends', now: [], wait: '@pipeline' }));
    s += k.field(496, Y[0], 260, H, { on: 4, now: [], wait: '@ends' }, { dash: 1, c: '#F7F9FD' }) + part(k.known('pipeline', 626, Y[0] + 74, 72, { state: 'off' }) + tx(626, Y[0] + 138, 'Ended', 24, 'middle', 650, C.mut), KP({ on: 4, now: [], wait: '@ends' }));
    s += part(k.known('key', 558, Y[0] + 200, 46) + tx(592, Y[0] + 208, 'Key outside', 23, 0, 650, '#8E3A26'), KP({ on: 3, now: ['3@key'], wait: '@key' }));
    s += O.wire('M428,' + (Y[0] + 110) + ' H472', [488, Y[0] + 110], { on: 2, off: '4@ends', wait: '@machine' }) + O.wire('M764,' + (Y[0] + 110) + ' H796', [812, Y[0] + 110], { on: 2, off: '4@ends', wait: '@sends' }, { w: 5, k: 1.6 });
    // pull
    s += O.side('cluster', 496, Y[1], 688, H, 'Cluster', { on: 5, now: ['5@cluster', '6@cluster'], wait: 0 }) + O.app('a10', 640, Y[1] + 128, 122, { on: 5, now: ['5@program', '6@program'], wait: '@program' }, { icon: 'controller', name: 'Program' });
    s += O.wire('M574,' + (Y[1] + 128) + ' H444', [428, Y[1] + 128], { on: 5, wait: '@gets' }, { a: 180, c: C.ok, w: 5, k: 1.6 }) + O.wire('M710,' + (Y[1] + 128) + ' H766', [782, Y[1] + 128], { on: 5, wait: '@files' }, { c: C.ok }) + box(828, Y[1] + 128, { on: 5, wait: '@files' });
    s += part(k.known('key', 822, Y[1] + 208, 40, { state: 'new' }) + tx(854, Y[1] + 216, 'No key goes out', 23, 0, 650, C.ok), KP({ on: 6, now: ['6@key'], wait: '@key' })) + O.words(1166, Y[1] + 33, 'All day', { on: 6, wait: '@day' }, { a: 'end', c: C.ok });
    return { s: s, dy: 0, go: G.go(7, [O.spin('a10', [[6, '@program', 2]], 640, Y[1] + 128)]) };
  };

  S[11] = function () {
    var s = '', cy = function (i) { return 210 + i * 106; }, NX = 430, NW = 420;
    s += O.side('git', 96, 112, 240, 236, 'Git', { on: 0, now: ['2@git'] }) + part(k.known('source', 216, 226, 74) + tx(216, 300, 'Folder k8s', 22, 'middle'), KP({ on: 0, now: [] })) + O.side('cluster', 400, 112, 784, 534, 'Cluster', { on: 0, now: ['1@kubernetes', '3@cluster'] });
    s += O.words(NX + NW / 2, 300, 'Argo CD', { on: 1, off: 2, wait: '@argo' }, { a: 'middle', z: 44, w: 750 }) + part(k.known('argo', NX + NW / 2, 420, 150), KP({ on: 1, off: 2, now: ['1@argo'], wait: '@argo' })) + O.words(NX + NW / 2, 550, 'Three main parts', { on: 1, off: 2, wait: '@three' }, { a: 'middle', z: 26 });
    s += O.side('ns', NX - 14, 158, NW + 28, 474, 'argocd', { on: 5, now: ['5@namespace'], wait: '@namespace' }, { right: 'Namespace' });
    [['source', 'Repo server', 'Gets the files from Git', 2, '@repo', '@gets'], ['controller', 'Application controller', 'Compares and applies', 3, '@application', '@compares'], ['dashboard', 'Argo CD server', 'Shows the result', 4, '@argo', '@shows']].forEach(function (q, i) { s += k.duoI(q[0], NX, cy(i), NW, q[1], q[2], { on: q[3], now: [q[3] + q[4], '5@pods'], wait: q[4] }, {}, { on: q[3], wait: q[5] }) + part(k.known('pod', NX + NW - 28, cy(i) + 28, 36), KP({ on: 5, now: [], wait: '@pods' })); });
    s += part([0, 1, 2, 3].map(function (i) { return k.known('pod', NX + 40 + i * 46, 574, 36, { state: 'off' }); }).join('') + tx(NX + 212, 582, 'Four helpers', 22, 0, 600, C.mut), KP({ on: 5, now: [], wait: '@normal' }));
    s += O.side('ns', 896, 158, 270, 474, 'clinic', { on: 0, now: ['3@cluster'] }) + part(['configmap', 'service', 'deployment'].map(function (q, i) { return k.known(q, 950, 246 + i * 116, 58) + tx(994, 254 + i * 116, ['ConfigMap', 'Service', 'Deployment'][i], 23); }).join(''), KP({ on: 0, now: [] }));
    s += O.wire('M' + (NX - 4) + ',' + (cy(0) + 47) + ' H360', [344, cy(0) + 47], { on: 2, wait: '@gets' }, { a: 180, w: 4.4, k: 1.5 }) + O.wire('M' + (NX + NW / 2) + ',' + (cy(0) + 98) + ' v-2', [NX + NW / 2, cy(0) + 105], { on: 3, wait: '@application' }, { a: 90, k: 1.2 }) + O.wire('M' + (NX + NW + 4) + ',' + (cy(1) + 47) + ' H872', [890, cy(1) + 47], { on: 3, wait: '@compares' }, { w: 4.4, k: 1.5 });
    // the web page
    s += part('<rect class="hl" x="89" y="413" width="254" height="240" rx="21"/><g class="own"><rect x="96" y="420" width="240" height="226" rx="14" fill="#fff" stroke="#46536E" stroke-width="2"/><path d="M96,460 V434 a14,14 0 0 1 14,-14 H322 a14,14 0 0 1 14,14 V460 Z" fill="#E4ECF9"/><circle cx="116" cy="440" r="5" fill="#DE6F62"/><circle cx="133" cy="440" r="5" fill="#E3B65B"/><circle cx="150" cy="440" r="5" fill="#6FAF7E"/></g>' + k.known('argo', 130, 496, 38) + tx(158, 504, 'Argo CD', 23, 0, 700) + '<g class="own"><path d="M114,540 h200 M114,568 h160 M114,596 h182" stroke="#C3D1E8" stroke-width="9" stroke-linecap="round"/></g>' + tx(216, 632, 'Web page', 21, 'middle', 600, C.mut), KP({ on: 4, now: ['4@web'], wait: '@shows' })) + O.wire('M' + (NX - 4) + ',' + (cy(2) + 47) + ' H360', [344, cy(2) + 47], { on: 4, wait: '@shows' }, { a: 180, w: 4.4, k: 1.5 });
    return { s: s, dy: 0 };
  };
})();
