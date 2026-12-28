/* Steps 2 to 5: what the page needs, Friday and Monday, what kubectl apply does, the repair by hand. The lines of the terminals are from the real run (redo/brief/runs/d47/weekend.log). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, KP = t.KP, O = k.gitops, G = k.git, tx = O.tx, NAVY = k.NAVY;

  S[2] = function () {
    k.dir = 'booking';
    var s = '', AX = 350, AW = 372, BX = 828, BW = 336, RY = 158, P = 160, py = RY + 52;
    s += t.who('Grace', 196, 340, 2.3, { on: 0, now: ['1@grace', '5@grace'] });
    s += O.side('cluster', 330, 112, 854, 362, 'Cluster of the clinic', { on: 1, now: ['1@cluster'], wait: '@cluster' });
    s += part('<g transform="translate(' + AX + ' ' + RY + ')">' + k.rack(AW, 190, '', 'web-1') + '</g><g transform="translate(' + BX + ' ' + RY + ')">' + k.rack(BW, 190, '', 'web-2') + '</g>', KP({ on: 1, now: [], wait: '@group' }));
    s += O.pods('p2', [{ x: AX + 21, y: py, n: 'page 1' }, { x: AX + 191, y: py, n: 'page 2' }], { w: P, h: 120, app: 'clinic', use: { a: ['run'] }, hl: [AX + 16, py - 2, 340, 124] }, { on: 2, now: ['2@page', '3@page'], wait: '@page' });
    s += O.podHole(BX + 14, py, 150, 120, { on: 5, wait: '@old' }) + O.podHole(BX + 172, py, 150, 120, { on: 6, wait: '@moved' });
    s += O.pods('c2', [{ x: BX + 14, y: py, n: 'calendar' }, { x: BX + 172, y: py, n: 'calendar' }], { w: 150, h: 120, app: 'schedule', use: { a: ['run'] } }, { on: 2, now: ['2@calendar'], wait: '@calendar' });
    // the question and its answer
    s += O.wire('M' + (AX + AW + 8) + ',236 H' + (BX - 24), [BX - 8, 236], { on: 2, off: '5@old', wait: '@asks' }) + O.wire('M' + (BX - 8) + ',284 H' + (AX + AW + 24), [AX + AW + 8, 284], { on: 2, off: '5@old', wait: '@free' }, { a: 180, c: O.C.ok });
    s += O.words(775, 190, 'A free', { on: 2, wait: '@free' }, { a: 'middle', z: 21 }) + O.words(775, 216, 'time?', { on: 2, wait: '@free' }, { a: 'middle', z: 21 }) + O.words(775, 316, '13 January,', { on: 2, off: '5@old', wait: '@time' }, { a: 'middle', z: 20, c: O.C.ok }) + O.words(775, 341, '09:30', { on: 2, off: '5@old', wait: '@time' }, { a: 'middle', z: 21, c: O.C.ok });
    s += O.wire('M' + (AX + AW + 8) + ',236 H' + (BX - 24), [BX - 8, 236], { on: 5, wait: '@old' }, { c: O.C.bad }) + O.words(775, 300, 'No answer', { on: 6, wait: '@nobody' }, { a: 'middle', z: 21, c: '#8E3A26' });
    s += O.words(AX + AW / 2, 418, 'Which address has the calendar?', { on: 3, off: 4, wait: '@address' }, { a: 'middle' });
    s += O.sheet('s2', AX, 366, AW, { icon: 'configmap', name: 'clinic-config', kind: 'ConfigMap', code: 1, rows: [['CALENDAR_URL', 'calendar-old', { wait: '@names' }]] }, { on: 4, now: ['4@configmap'], wait: '@configmap' });
    s += part(O.chip(BX + 4, 382, 'calendar-old', 40, { a: 'start' }), KP({ on: 5, wait: '@old' })) + part(O.chip(BX + BW - 4, 434, 'calendar-new', 40), KP({ on: 6, wait: '@new' }));
    s += t.term(96, 494, 1088, 152, 'Terminal of Grace: the cluster of the clinic', { on: 5, now: ['5@log'], wait: '@grace' }) + k.lines(96, 490, 1088, [['$ kubectl logs deployment/clinic', { on: 5, now: ['5@log'], wait: '@reads' }], ['booking page 1.3, calendar: ' + k.SND('http://calendar-old'), { on: 5, now: ['5@asks'], wait: '@asks' }], [k.RED('no calendar at http://calendar-old: ...'), { on: 6, now: ['6@nobody'], wait: 0 }]], 31);
    return { s: s, dy: 0, go: G.go(6, [O.podsLife('p2', 'aa', []), O.podsLife('c2', 'a.', [[5, '@old-200', '..'], [6, '@moved', '.a']])]) };
  };

  S[3] = function () {
    var s = '', X = [256, 570, 884], W = 300, cx = function (i) { return X[i] + W / 2; }, CY = 152, FY = 414, LY = 361, i, cl = function (i, a, o, r) { return O.sheet('c3' + i, X[i], CY, W, { icon: 'cluster', name: 'Cluster', plain: 1, rh: 54, rows: [['Address', a, r && r[0]], ['Page', i === 0 ? ['error', 'works'] : i === 1 ? ['works'] : ['works', 'error'], r && r[1]]] }, o); }, fl = function (i, v, o, r) { return O.sheet('f3' + i, X[i], FY, W, { icon: 'git', name: 'File in Git', plain: 1, rh: 54, rows: [['Version', v], ['Address', 'calendar-old', r]] }, o); };
    s += t.who('Leo', 150, 320, 2, { on: 1, now: ['1@leo', '2@he'], wait: '@leo' });
    s += part('<path d="M' + X[0] + ',' + LY + ' H1184 m-12,-8 l12,8 l-12,8" fill="none" stroke="#8794AE" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 1, now: [], wait: '@friday' }));
    [['Friday', 1, '@friday'], ['Weekend', 3, '@days'], ['Monday', 4, '@monday']].forEach(function (q, i) { s += O.words(cx(i), 134, q[0], { on: q[1], wait: q[2] }, { a: 'middle', z: 25, w: 700 }) + (i === 1 ? '' : part('<circle class="own" cx="' + cx(i) + '" cy="' + LY + '" r="10" fill="#fff" stroke="#46536E" stroke-width="4"/>', KP({ on: q[1], now: [], wait: q[2] }))); });
    s += cl(0, ['calendar-old', 'calendar-new'], { on: 1, now: ['1@address', '2@worked'], wait: '@friday' }) + fl(0, '1.2', { on: 2, now: ['2@file'], wait: '@file' });
    s += O.hand('h3', cx(0) - 6, CY + 92, '', { on: 1, off: 2, wait: '@changed' }) + O.words(cx(0), 616, 'Forgotten', { on: 2, wait: '@forgot' }, { a: 'middle', c: '#8E3A26' });
    s += cl(1, 'calendar-new', { on: 3, now: ['3@cluster'], wait: '@cluster' }) + fl(1, '1.2', { on: 3, now: ['3@file'], wait: '@file' }) + O.eq('e3', cx(1), LY, 58, { on: 3, wait: '@old' });
    s += cl(2, ['calendar-new', 'calendar-old'], { on: 4, now: ['5@old', '5@broke'], wait: '@monday' }) + fl(2, '1.3', { on: 4, now: ['4@files'], wait: '@version' });
    s += O.wire('M' + cx(2) + ',' + (FY - 4) + ' V' + (CY + 180), [cx(2), CY + 164], { on: 4, wait: '@files' }, { a: -90, w: 5, k: 1.6 }) + O.words(cx(2) + 18, LY - 14, 'All files', { on: 4, wait: '@files' }, { z: 22 });
    return { s: s, dy: 0, go: G.go(5, [O.set('c30', 0, 'calendar-old', [[1, '@changed+500', 'calendar-new']]), O.set('c30', 1, 'error', [[2, '@worked', 'works']]), O.set('c32', 0, 'calendar-new', [[5, '@old', 'calendar-old']]), O.set('c32', 1, 'works', [[5, '@broke', 'error']]), O.life('e3-', ['=', '!', '?'], '!', [])]) };
  };

  S[4] = function () {
    k.dir = 'booking';
    var s = '', W = 440, X2 = 744, Y = 112, RH = 64, r = function (i) { return Y + 46 + RH * i + RH / 2 + 2; };
    s += O.sheet('f4', 96, Y, W, { icon: 'git', name: 'The files', plain: 1, rh: RH, ch: 44, fs: 24, rows: [['Version', '1.3', { now: ['3@version'] }], ['Address', 'calendar-old', { now: ['4@address'] }]] }, { on: 0, now: ['2@files'] });
    s += O.sheet('c4', X2, Y, W, { icon: 'cluster', name: 'The cluster', plain: 1, rh: RH, ch: 44, fs: 24, rows: [['Version', ['1.2', '1.3'], { now: ['3@changes'] }], ['Address', ['calendar-new', 'calendar-old'], { now: ['4@changes'] }]] }, { on: 0, now: ['2@cluster'] });
    s += O.wire('M548,' + r(0) + ' H716', [732, r(0)], { on: 2, wait: '@writes' }) + O.wire('M548,' + r(1) + ' H716', [732, r(1)], { on: 2, wait: L2('@writes', 260) });
    s += k.duo(96, 312, W, 'The version', 'From 1.2 to 1.3: the plan', { on: 3, now: ['3@plan'], wait: '@version' }, '#7FA487', 0, { on: 3, wait: '@plan' }) + k.duo(X2, 312, W, 'The address', 'From new to old: the same work', { on: 4, now: ['4@same'], wait: '@address' }, '#C07F6E', 0, { on: 4, wait: '@same' });
    s += t.term(96, 430, 640, 216, 'Terminal: the cluster of the clinic', { on: 1, now: ['1@kubectl'], wait: '@command' }) + k.lines(96, 430, 640, [['$ kubectl apply -f k8s/', { on: 1, now: ['1@kubectl'], wait: '@kubectl' }], ['configmap/clinic-config ' + k.BLU('configured'), { on: 5, now: ['5@configured'], wait: '@answers' }], ['deployment.apps/clinic ' + k.BLU('configured'), { on: 5, now: ['5@configured'], wait: '@answers' }], ['service/clinic unchanged', { on: 5, wait: '@answers' }]], 34);
    s += k.duo(X2 + 16, 430, W - 16, 'No error', 'It did what the files say', { on: 5, now: ['5@error'], wait: '@did' }, '#8DA3C4', 0, { on: 5, wait: '@did' });
    s += k.duoI('person', X2 + 16, 546, W - 16, 'Who changed it, and why?', 'The cluster does not say it', { on: 6, now: ['6@cannot'], wait: '@cannot' }, {}, { on: 6, wait: '@value' });
    return { s: s, dy: 0, go: G.go(6, [O.set('c4', 0, '1.2', [[3, '@three', '1.3']]), O.set('c4', 1, 'calendar-new', [[4, '@old', 'calendar-old']])]) };
  };
  function L2(w, d) { return k.when(2, w, 0) + d; }

  S[5] = function () {
    k.dir = 'booking';
    var s = '', RX = 832, RW = 352, PW = 172, Y = 474, RH = 56;
    s += t.term(96, 112, 712, 340, 'Terminal: the cluster of the clinic', { on: 0, now: [] }) + k.lines(96, 112, 712, [['$ kubectl patch configmap clinic-config \\', { on: 2, now: ['2@writes'], wait: '@writes' }], ['    --type merge \\', { on: 2, now: ['2@writes'], wait: '@writes' }], ['    -p \'{"data":{"CALENDAR_URL":"http://calendar-new"}}\'', { on: 2, now: ['2@writes', '2@patch'], wait: '@writes' }], ['configmap/clinic-config patched', { on: 2, wait: '@patch+300' }], ['$ kubectl rollout restart deployment/clinic', { on: 3, now: ['3@starts'], wait: '@starts' }], ['deployment.apps/clinic restarted', { on: 3, wait: '@again' }], ['$ kubectl exec deployment/clinic \\', { on: 4, now: ['4@page'], wait: 0 }], ['    -- python book.py', { on: 4, now: ['4@page'], wait: 0 }], [k.GRN('Visit booked: 13 January, 09:30'), { on: 4, now: ['4@books'], wait: '@books' }]], 31);
    s += k.result(RX, 112, RW, 0, { on: 1, off: '4@books', now: ['1@patients'], wait: 0 }) + k.result(RX, 112, RW, 1, { on: 4, now: ['4@books'], wait: '@books' });
    s += O.words(RX, 246, 'The two copies of the page', { on: 3, wait: '@copy' }, { z: 22 }) + O.pods('p5', [0, 1].map(function (i) { return { x: RX + i * (PW + 8), y: 262, n: 'page ' + (i + 1) }; }), { w: PW, h: 188, use: { a: ['run', 'calendar-old'], s: ['start', 'calendar-new'], b: ['run', 'calendar-new'] }, hl: [RX, 262, RW, 188] }, { on: 3, now: ['3@copy', '3@copies'], wait: '@copy' });
    s += O.sheet('c5', 96, Y, 344, { icon: 'cluster', name: 'The cluster', plain: 1, rh: RH, rows: [['Version', '1.3'], ['Address', ['calendar-old', 'calendar-new']]] }, { on: 2, now: ['2@address', '5@cluster'], wait: '@address' });
    s += O.sheet('f5', 504, Y, 304, { icon: 'git', name: 'The file', plain: 1, rh: RH, rows: [['Version', '1.3'], ['Address', 'calendar-old']] }, { on: 5, now: ['5@file'], wait: '@file' }) + O.eq('e5', 472, Y + 82, 56, { on: 5, wait: '@wrong' });
    s += k.duoI('schedule', RX, Y, RW, 'The next deploy', 'The old address again', { on: 6, now: ['6@deploy'], wait: '@deploy' }, {}, { on: 6, wait: '@takes' }) + k.one(RX, Y + 108, RW, 'How can a repair stay?', { on: 6, now: ['6@way'], wait: '@wants' }, { h: 56 });
    return { s: s, dy: 0, go: G.go(6, [O.set('c5', 1, 'calendar-old', [[2, '@address+500', 'calendar-new']]), O.podsLife('p5', 'aa', [[3, '@starts', 's.'], [3, '@starts+700', 'ss'], [3, '@again', 'bb']]), O.life('e5-', ['=', '!', '?'], '!', [])]) };
  };
})();
