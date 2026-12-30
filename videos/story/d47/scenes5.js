/* Steps 26 to 31: a bad release, back in Git, the full picture, when you need it, dos and don'ts, the turn of the viewer. The lines of the terminals are from the real run (redo/brief/runs/d47/film.log). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, O = k.gitops, G = k.git, tx = O.tx, mn = O.mn, NAVY = k.NAVY, C = O.C, D = k.tokd, y = k.Y, GRN = k.GRN, RED = k.RED, SND = k.SND, USE = { a: ['run', 'clinic:1.3'], b: ['bad', 'clinc:1.4'] };

  S[26] = function () {
    k.dir = 'booking';
    var s = '', W = 700, PY = 486, H = 160, one = function (n, off, w, now) { return { on: n, off: off, now: now ? [n + now] : [], wait: w }; }, im = function (v) { return '          ' + y('image', D.s(v)); };
    s += k.edit(96, 104, W, 118, 'deployment.yaml', [[18, im('clinic:1.3'), { off: '1@writes' }, '', 0], [18, im('clinc:1.4'), { on: 1, now: ['1@writes', '2@name'], wait: '@writes' }, '', 0]], { on: 0, now: ['1@file'] }, { note: 'Deployment' });
    s += O.words(520, 183, 'An i is missing', { on: 2, wait: '@missing' }, { z: 23, c: '#FFA79C' });
    // the two names, letter below letter
    var nm = function (yy, q, c, o) { return part(mn(360, yy, q, 46, 0, 700, c), KP(Object.assign({ off: 3, now: [] }, o))); };
    s += k.field(96, 238, W, 232, { on: 1, off: 3, now: ['2@name'], wait: '@next' }) + O.words(132, 320, 'Before', { on: 1, off: 3, wait: '@next' }, { z: 26 }) + O.words(132, 416, 'Now', { on: 1, off: 3, wait: '@writes' }, { z: 26 }) + nm(324, 'clinic:1.3', '#3F66B0', { on: 1, wait: '@next' }) + nm(420, 'clinc:1.4', '#7A5FB4', { on: 1, off: '2@letter', wait: '@writes' }) + nm(420, 'clin c:1.4', '#7A5FB4', { on: 2, wait: '@letter' });
    s += part('<rect class="own" x="' + (360 + 27.6 * 4 + 1) + '" y="382" width="26" height="48" rx="6" fill="#F9E5DF" stroke="#B4553F" stroke-width="2.600" stroke-dasharray="6 5"/>', KP({ on: 2, off: 3, now: [], wait: '@letter' }));
    s += t.term(96, 238, W, 232, 'Grace’s terminal: the test cluster', { on: 3, now: [], wait: 0 }) + k.lines(96, 238, W, [['$ git push', one(3, 4, 0, '@pushes')], [k.GETL, one(3, 4, '@follows', '@state')], [k.HEADL, one(3, 4, '@state')], ['clinic   ' + GRN('Synced') + '        ' + SND('Progressing'), one(3, 4, '@synced', '@synced')]], 34);
    s += k.lines(96, 238, W, [['$ kubectl -n clinic get pods', one(4, 5, 0, '@healthy')], ['NAME                      READY  STATUS', one(4, 5, '@healthy')], ['clinic-5687fc9cb9-6sr56   1/1    ' + GRN('Running'), one(4, 5, '@healthy')], ['clinic-5687fc9cb9-8fmmn   1/1    ' + GRN('Running'), one(4, 5, '@healthy')], ['clinic-6dd9749b47-nvp8w   0/1    ' + RED('ErrImagePull'), one(4, 5, '@healthy', '@copy')]], 33);
    s += k.lines(96, 238, W, [[k.GETL, one(5, 99, '@minute', '@state')], [k.HEADL, one(5, 99, '@state')], ['clinic   ' + GRN('Synced') + '        ' + RED('Degraded'), one(5, 99, '@degraded', '@degraded')]], 34);
    s += O.lamp('l26', 820, 104, 364, 'Equal to Git?', [['Synced', 'ok']], { on: 3, now: ['3@synced'], wait: '@state' }) + O.lamp('m26', 820, 222, 364, 'Do the copies run?', [['Progressing', 'wait'], ['Degraded', 'bad']], { on: 4, now: ['4@healthy', '5@degraded', '7@second'], wait: 0 });
    s += k.duoI('schedule', 820, 344, 364, 'After 1 minute', 'The limit in the file', { on: 5, now: ['5@minute'], wait: '@limit' }, {}, { on: 5, wait: '@minute' });
    s += O.podHole(608, PY, 240, H, { on: 3, wait: '@name' }) + O.pods('p26', ['6sr56', '8fmmn', 'nvp8w'].map(function (q, i) { return { x: 96 + i * 256, y: PY, n: q }; }), { w: 240, h: H, use: USE, word: { bad: 'No image' }, hl: [96, PY, 496, H] }, { on: 0, now: ['6@copies'] });
    s += k.result(872, PY, 312, 1, { on: 6, now: ['6@work'], wait: '@work' }, { h: 96 }) + O.words(1028, PY + 132, 'The page still books', { on: 6, wait: '@work' }, { a: 'middle', z: 23, c: C.ok });
    return { s: s, dy: 0, go: G.go(7, [O.life('l26-', ['Synced'], 'Synced', []), O.life('m26-', ['Progressing', 'Degraded'], 'Progressing', [[5, '@degraded', 'Degraded']]), O.podsLife('p26', 'aa.', [[4, '@image', 'aab']])]) };
  };

  S[27] = function () {
    k.dir = 'booking';
    var s = '', X = [210, 490, 780, 1064], HY = 132, W = 700, TY = 270, PY = 486, H = 160, one = function (n, off, w, now) { return { on: n, off: off, now: now ? [n + now] : [], wait: w }; };
    [['8b13376', 'Booking page 1.3', 'ok', 'clinic:1.3'], ['e5886ea', 'Calendar has a new address', 'ok', 'clinic:1.3'], ['2f9678b', 'Booking page 1.4', 'bad', 'clinc:1.4'], ['5fdc148', 'Revert "Booking page 1.4"', 'ok', 'clinic:1.3']].forEach(function (q, i) { var o = i === 3 ? { on: 2, now: ['2@new'], wait: '@makes' } : { on: 0, now: i === 2 ? ['1@plan', '2@last', '3@mistake'] : [] };
      if (i) s += G.link(X[i], HY, X[i - 1], HY, o, { r: 18 }); s += G.commit(X[i], HY, q[0], q[1], o, { r: 18, c: q[2] }) + part(O.chip(X[i], HY + 107, q[3], 38, { a: 'middle' }), KP(i === 3 ? { on: 3, now: [], wait: '@image' } : { on: 0, now: [] })); });
    s += t.term(96, TY, W, 200, 'Grace’s terminal: the test cluster', { on: 1, now: [], wait: '@git' }) + t.idle(108, TY + 64, W - 24, { on: 1, off: 2, wait: '@git' }) + t.typ('t27', 108, TY + 64, W - 24, '$ git revert --no-edit HEAD', { on: 2, now: ['2@revert'], wait: 0 }, L(2, '@git', 0), 46) + k.lines(96, TY, W, [['[main 5fdc148] Revert "Booking page 1.4"', one(2, 99, '@opposite', '@opposite'), 1], [' 1 file changed, 1 insertion(+), 1 deletion(-)', one(2, 99, '@opposite'), 2], ['$ git push', one(4, 99, 0, '@pushes'), 3]], 34);
    s += O.lamp('l27', 820, TY, 364, 'Equal to Git?', [['Synced', 'ok']], { on: 0, now: [] }, { h: 94 }) + O.lamp('m27', 820, TY + 106, 364, 'Do the copies run?', [['Degraded', 'bad'], ['Healthy', 'ok']], { on: 0, now: ['4@healthy'] }, { h: 94 });
    s += O.podHole(608, PY, 240, H, { on: 0 }) + O.pods('p27', ['6sr56', '8fmmn', 'nvp8w'].map(function (q, i) { return { x: 96 + i * 256, y: PY, n: q }; }), { w: 240, h: H, use: USE, word: { bad: 'No image' }, }, { on: 0 });
    s += k.field(872, PY, 312, H, { on: 5, now: ['5@not'], wait: '@not' }, { c: '#FFF9F7', s: '#CF8F7C' }) + O.words(1028, PY + 42, 'kubectl rollout undo', { on: 5, wait: '@kubectl' }, { a: 'middle', z: 23 }) + part(k.known('argo', 926, PY + 104, 50) + '<g class="own"><path d="M962,' + (PY + 104) + ' H982 m-10,-8 l10,8 l-10,8" fill="none" stroke="' + C.argo + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>' + tx(1000, PY + 98, 'Self-heal', 22) + tx(1000, PY + 126, 'takes it back', 22), KP({ on: 5, now: [], wait: '@self' }));
    return k.typed({ s: s, dy: 0, go: G.go(5, [O.life('l27-', ['Synced'], 'Synced', []), O.life('m27-', ['Degraded', 'Healthy'], 'Degraded', [[4, '@healthy', 'Healthy']]), O.podsLife('p27', 'aab', [[4, '@bad', 'aa.']])]) }, 5);
  };

  S[28] = function () {
    var s = '', F = [[96, 280, 'Write'], [404, 384, 'Compare'], [816, 368, 'Run']], Y = 104, H = 542, it = function (n, x, yy, a, o, z) { return part('<rect class="hl" x="' + (x - 78) + '" y="' + (yy - 46) + '" width="156" height="118" rx="18"/>' + k.known(n, x, yy, z || 68) + tx(x, yy + 60, a, 21, 'middle', 650), KP(o)); }, WX = 236, AX = 596, RX = 1000;
    F.forEach(function (f, i) { var w = ['@write', '@compare', '@run'][i]; s += k.field(f[0], Y, f[1], H, { on: 1, now: ['1' + w], wait: w }, { c: ['#FBF5EC', '#FFF8F3', '#EEF4FF'][i], s: ['#CDB07B', '#E2A27E', '#326CE5'][i] }) + k.num(f[0] + 34, Y + 32, i + 1, { on: 1, wait: w }) + O.words(f[0] + 60, Y + 41, f[2], { on: 1, wait: w }, { z: 26, w: 700 }); });
    s += it('person', WX, 210, 'Engineer', { on: 2, now: ['2@engineer'], wait: '@engineer' }) + it('pull-request', WX, 366, 'Pull request', { on: 2, now: ['2@pull'], wait: '@colleague' }) + it('git', WX, 536, 'Repository', { on: 2, now: ['2@git'], wait: '@commit' });
    s += O.wire('M' + WX + ',282 V306', [WX, 320], { on: 2, wait: '@reads' }, { a: 90 }) + O.wire('M' + WX + ',438 V474', [WX, 488], { on: 2, wait: '@commit' }, { a: 90 });
    s += it('source', 496, 536, 'Repo server', { on: 3, now: ['3@repo'], wait: '@repo' }) + O.app('a28', AX, 366, 116, { on: 3, now: ['3@controller', '6@loop'], wait: '@controller' }, { icon: 'controller' }) + O.words(AX, 462, 'Controller', { on: 3, wait: '@controller' }, { a: 'middle', z: 21 }) + it('dashboard', 700, 536, 'Web page', { on: 3, now: [], wait: '@compares' });
    s += k.duoI('argo', 424, 168, 344, 'Application', 'k8s goes to clinic', { on: 4, now: ['4@application'], wait: '@application' }, {}, { on: 4, wait: '@folder' });
    s += O.wire('M314,536 H432', [448, 536], { on: 3, wait: '@gets' }, { w: 4.4, k: 1.4 }) + O.wire('M496,488 V420 Q496,392 516,384', [534, 378], { on: 3, wait: '@controller' }, { a: -18, w: 4, k: 1.4 });
    s += it('api', RX, 210, 'API server', { on: 5, now: ['5@api'], wait: '@api' }) + part('<rect class="hl" x="843" y="313" width="314" height="70" rx="17"/>', KP({ on: 5, now: ['5@plan'], wait: '@changes' })) + k.one(849, 319, 302, 'Deployment', { on: 5, now: [], wait: '@changes' }, { h: 58, icon: 'deployment' });
    s += O.sheet('c28', 849, 392, 302, { icon: 'configmap', name: 'clinic-config-2', rh: 54, rows: [['', ['calendar-new', 'other']]] }, { on: 5, now: ['6@cluster'], wait: '@changes' }) + O.pods('p28', [0, 1].map(function (i) { return { x: 849 + i * 156, y: 510, n: 'copy ' + (i + 1) }; }), { w: 146, h: 124, app: 'clinic', use: { a: ['run'] }, hl: [849, 510, 302, 124] }, { on: 5, now: ['5@copies'], wait: '@copies' });
    s += O.wire('M' + (AX + 66) + ',350 C800,330 760,214 930,214', [946, 214], { on: 5, wait: '@gets' }, { w: 4.4, k: 1.4 }) + O.wire('M' + RX + ',282 V300', [RX, 314], { on: 5, wait: '@changes' }, { a: 90 });
    s += O.hand('h28', 896, 486, '', { on: 6, off: 7, wait: '@somebody' }) + O.wire('M' + (AX + 70) + ',400 C720,436 770,446 826,446', [843, 446], { on: 6, wait: '@same' }, { w: 5, k: 1.6, c: C.argo });
    var r1 = O.run('r28', 'M280,536 H470', [[3, '@commit', 900]], 'commit'), r2 = O.run('q28', 'M' + (AX + 60) + ',350 C800,330 760,214 960,214', [[5, '@plan', 900]], 'commit'); s += r1.s + r2.s;
    return { s: s, dy: 0, go: G.go(6, [r1.go, r2.go, O.podsLife('p28', 'aa', []), O.set('c28', 0, 'calendar-new', [[6, '@changes', 'other'], [6, '@back', 'calendar-new']]), O.spin('a28', [[3, '@compares', 1], [6, '@same', 1]], AX, 366), G.track('h28', [0, 40, 1], [[6, '@changes', [0, 0, 1], 300], [6, '@same', [0, 60, 0], 400]])]) };
  };

  S[29] = function () {
    var s = '', X = 146, W = 500, RX = 746, RW = 438;
    s += k.duoI('argo', X, 112, 1038, 'Argo CD is one more system', 'You must learn it, and you must update it', { on: 1, now: ['1@system'], wait: '@argo' }, {}, { on: 1, wait: '@learn' });
    [['One person, one cluster?', 'And only few changes', 'Git and kubectl', 'kubectl diff before each apply', 'shell', 2, '@person', '@few', '@git', '@diff', 3], ['More people?', 'Or many clusters?', 'Argo CD', 'It compares all day', 'argo', 4, '@people', '@many', '@argo', '@compare', 5], ['Do you still try things out?', 'Many changes in one hour', 'A test cluster', 'Without Argo CD', 'cluster', 6, '@while', '@try', '@test', '@without', 6]].forEach(function (r, i) { var yy = 244 + i * 134, b = r[10];
      s += part('<rect class="own" x="' + X + '" y="' + yy + '" width="' + W + '" height="94" rx="12" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>', KP({ on: 1, off: r[5], now: [], wait: L(1, '@ask', 0) + i * 140 }));
      s += k.num(112, yy + 47, i + 1, { on: 1, wait: L(1, '@ask', 0) + i * 140 }) + k.duo(X, yy, W, r[0], r[1], { on: r[5], now: [r[5] + r[6]], wait: r[6] }, '#8DA3C4', 0, { on: r[5], wait: r[7] });
      s += t.ar('M' + (X + W + 12) + ',' + (yy + 47) + ' H' + (RX - 26), [RX - 14, yy + 47], { on: i === 1 ? 5 : r[5], now: [], wait: r[8] }, NAVY) + k.duoI(r[4], RX, yy, RW, r[2], r[3], { on: i === 1 ? 5 : r[5], now: [(i === 1 ? 5 : r[5]) + r[8]], wait: r[8] }, {}, { on: b, wait: r[9] }); });
    return { s: s, dy: 0 };
  };

  S[30] = function () {
    var s = k.dos([
      ['Write each repair into Git the same day', 'The next deploy knows only Git', 2, '@write', '@next'],
      ['Look at both words', 'Synced does not say that it works', 3, '@look', '@synced'],
      ['Test your page after a sync', 'Argo CD also follows a wrong plan', 4, '@test', '@argo']], [
      ['Turn on prune before you know it', 'A lost file means a lost app', 5, '@prune', '@lost'],
      ['Let two programs own one value', 'Each one sets it back again and again', 6, '@two', '@each'],
      ['Put passwords into the repository', 'Each reader sees them', 7, '@passwords', '@reader']], { H: 152 });
    s += k.duoI('git', 652, 116, 532, 'Cluster and files stay equal', 'Three things to do, three to avoid', { on: 1, off: 5, now: ['1@rules'], wait: '@rules' }, {}, { on: 1, off: 5, wait: '@equal' });
    return { s: s, dy: 0 };
  };

  S[31] = function () {
    k.dir = 'my-app';
    var s = '', PX = 292, PY = 112, PW = 236, PH = 306, R = k.piano, Z = .58, OX = 574, OY = 112, HX = 860, W = 324;
    s += t.who({ who: 'cu18' }, 182, 318, 2.3, { on: 0, now: ['2@miriam'] }, {}, 'Miriam');
    s += part('<rect class="hl" x="' + (PX - 7) + '" y="' + (PY - 7) + '" width="' + (PW + 14) + '" height="' + (PH + 14) + '" rx="38"/><g class="own"><rect x="' + PX + '" y="' + PY + '" width="' + PW + '" height="' + PH + '" rx="32" fill="#fff" stroke="#1F2A44" stroke-width="7"/><rect x="' + (PX + PW / 2 - 31) + '" y="' + (PY + 14) + '" width="62" height="18" rx="9" fill="#1F2A44"/></g>' + k.known('clinic', PX + 40, PY + 66, 34) + tx(PX + 64, PY + 73, 'Clinic Booking', 21) + tx(PX + 20, PY + 122, 'Next visit', 25, 0, 700) + '<g class="own"><rect x="' + (PX + 18) + '" y="' + (PY + 140) + '" width="' + (PW - 36) + '" height="46" rx="23" fill="#2E5FB4"/></g>' + tx(PX + PW / 2, PY + 171, 'Book', 23, 'middle', 650, '#fff'), KP({ on: 0, now: ['2@tries'] }));
    s += part('<g class="own"><rect x="' + (PX + 18) + '" y="' + (PY + 202) + '" width="' + (PW - 36) + '" height="86" rx="12" fill="#CFE8DF"/></g>' + tx(PX + PW / 2, PY + 237, 'Visit booked:', 22, 'middle', 700, '#1F5B3E') + tx(PX + PW / 2, PY + 270, '13 January, 09:30', 21, 'middle', 650, '#1F5B3E'), KP({ on: 2, now: [], wait: '@books' }));
    // the piano of the opening, with the new hole
    s += part('<rect class="hl" x="' + (OX - 10) + '" y="' + (OY - 8) + '" width="282" height="' + (538 * Z + 14) + '" rx="16"/><g class="own" transform="translate(' + OX + ' ' + OY + ') scale(' + Z + ')">' + R.body(0, 0) + '<rect x="' + R.RX + '" y="' + R.RY + '" width="' + R.RW + '" height="' + R.RH + '" fill="#fff"/><rect x="' + (R.cx(R.NEW) - 9) + '" y="' + R.RY + '" width="18" height="' + R.RH + '" fill="#2F7D55"/>' + R.top(0, 0) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return R.keyD(0, 0, i); }).join('') + R.keyD(0, 0, R.NEW, '#2F7D55', 1) + R.blacks(0, 0) + '</g>' + tx(OX + 131, OY + 34, 'The files', 21, 'middle', 650) + tx(OX + 131, OY + 283, 'What runs', 21, 'middle', 650), KP({ on: 3, now: ['3@repair'], wait: '@next' }));
    s += k.duoI('cluster', 574, 112, 610, 'The cluster of the clinic', 'Now Argo CD follows Git here too', { on: 1, off: 3, now: ['1@cluster'], wait: '@cluster' }, {}, { on: 1, off: 3, wait: '@way' }) + k.duoI('commit', 574, 232, 610, 'The same commit', 'Calendar has a new address', { on: 1, off: 3, now: ['1@commit'], wait: '@commit' }, {}, { on: 1, off: 3, wait: '@commit' });
    s += k.duoI('commit', HX, 112, W, 'The next deploy', 'The repair stays', { on: 3, now: ['3@deploy'], wait: '@deploy' }, { s: 'fill:#2F7D55' }, { on: 3, wait: '@stays' }) + k.duoI('git', HX, 220, W, 'Git', 'What must run', { on: 4, now: ['4@git'], wait: '@git' }, {}, { on: 4, wait: '@must' }) + k.duoI('argo', HX, 328, W, 'Argo CD', 'Keeps it equal', { on: 4, now: ['4@argo'], wait: '@argo' }, {}, { on: 4, wait: '@equal' });
    // the turn of the viewer
    s += t.term(96, 450, 740, 196, 'Your terminal', { on: 5, now: ['5@run'], wait: 0 }) + k.lines(96, 450, 740, [['$ kubectl diff -f k8s/', { on: 5, now: ['5@kubectl'], wait: '@kubectl' }], [RED('-  replicas: 3'), { on: 6, now: ['6@line'], wait: '@line' }], [GRN('+  replicas: 2'), { on: 6, now: ['6@line'], wait: '@line' }]], 38);
    s += O.words(400, 559, 'In your cluster', { on: 6, wait: '@cluster' }, { z: 23, c: '#FFA79C' }) + O.words(400, 597, 'In your file', { on: 6, wait: '@git' }, { z: 23, c: '#8FE0AE' });
    s += k.duoI('source', HX, 450, W, 'Your turn', 'One app of yours', { on: 5, now: ['5@turn'], wait: '@turn' }, {}, { on: 5, wait: '@one' }) + k.duoI('find', HX, 552, W, 'No lines?', 'Both are equal', { on: 6, now: [], wait: '@git' }, { s: 'fill:#2F7D55' }, { on: 6, wait: '@have' });
    return { s: s, dy: 0 };
  };
})();
