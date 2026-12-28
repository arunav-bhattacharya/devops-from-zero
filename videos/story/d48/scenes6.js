/* Steps 25 to 28: the same image with another answer, the way back, the comparison of the plans, the number with its setting. Real output: redo/brief/runs/d48/film.log. The pages of GitHub come from its documentation. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, O = k.gitops, G = k.git, X = k.X, R = k.pr, tx = O.tx, mn = O.mn, NAVY = k.NAVY, D = k.tokd, y = k.Y, C = O.C;
  var one = function (n, w, now, off) { return { on: n, off: off || 99, now: now || [], wait: w }; };

  S[25] = function () {
    k.dir = 'bookshop-places';
    var s = '', Y = 404, H = 242;
    s += t.term(96, 104, 790, 284, 'Terminal of Grace: production', { on: 1, now: [], wait: 0 }) + k.lines(96, 104, 790, [['$ kubectl exec -n prod deployment/bookshop \\', one(1, 0, ['1@test'])], ['  -- python smoke.py', one(1, 0, ['1@test'])], [k.RED('Full price paid: 20 euros'), one(1, '@full', ['1@full'])], [k.RED('command terminated with exit code 1'), one(1, '@full')], ['$ kubectl logs -n prod deployment/bookshop', one(5, '@program', ['6@log'])], ['...', one(5, '@shows')], ['shop starts, vouchers: ' + k.RED('[]'), one(6, '@log', ['6@brackets'])]], 31);
    s += O.sheet('e25', 906, 104, 278, { icon: 'digest', name: 'Which content?', plain: 1, rh: 70, ch: 42, rows: [['Test', '6129'], ['Production', '6129']] }, { on: 0, now: ['2@digest'] }) + part(k.tick(930, 326) + tx(954, 334, 'The same number', 23, 0, 650, C.ok), KP({ on: 2, now: [], wait: '@equal' }));
    [['test', 96, 400], ['prod', 516, 400]].forEach(function (q, i) { var x = q[1]; s += X.shop(q[0], x, Y, q[2], H, { on: 2, now: i ? ['4@production'] : ['4@test'], wait: '@digest' }) + X.box('', x + 18, Y + 60, 160, 160, 'new', { on: 2, now: [], wait: '@digest' }, { num: 1, fs: 32, at: .5 }) + O.words(x + 286, Y + 84, i ? 'No setting' : 'Its setting', { on: i ? 4 : 3, wait: i ? '@production' : '@reads' }, { a: 'middle', z: 22 }); });
    s += X.setting(290, Y + 104, 190, { on: 3, now: ['4@setting'], wait: '@reads' }, 'BOOK10', 54) + O.words(384, Y + 192, 'List: BOOK10', { on: 5, wait: '@list' }, { a: 'middle', z: 21 });
    s += X.noset(710, Y + 104, 190, { on: 4, now: ['4@not'], wait: '@not' }, 'Missing', 54) + O.words(804, Y + 192, 'List: empty', { on: 5, wait: '@empty' }, { a: 'middle', z: 21, c: '#8E3A26' });
    s += k.duoI('image', 936, Y + 14, 248, 'Image', 'The same', { on: 7, now: ['7@image'], wait: '@image' }, {}, { on: 7, wait: '@same' }) + k.duoI('settings', 936, Y + 132, 248, 'Settings', 'Different', { on: 7, now: ['7@settings'], wait: '@settings' }, {}, { on: 7, wait: '@settings' });
    return { s: s, dy: 0 };
  };

  S[26] = function () {
    k.dir = 'bookshop-places';
    var s = '', W = X.world('w26', 384, 262, { on: 0 }, { ph: 112, now: { git: ['4@pushes', '7@git'], argo: ['4@argo'], prod: ['4@copies', '1@customers', '5@production'] }, set: { on: 0, now: [] } }), r = O.run('r26', 'M390,515 H440', [[4, '@pushes', 600]], 'commit');
    s += t.term(96, 104, 790, 262, 'Terminal of Grace: branch main', { on: 1, now: [], wait: 0 }) + t.typ('t26', 108, 168, 766, '$ git revert --no-edit HEAD', { on: 2, now: ['2@revert'], wait: 0 }, L(2, '@revert', 0) - 200, 46) + k.lines(96, 104, 790, [['$ kubectl exec -n prod deployment/bookshop \\', one(1, 0, [], 2)], ['  -- python smoke.py', one(1, 0, [], 2)], [k.RED('Full price paid: 20 euros'), one(1, 0, ['1@customers'], 2)]], 32) + k.lines(96, 104, 790, [['[main 35bf947] Revert "Production gets 1.4.3"', one(2, '@opposite', ['2@commit']), 1], ['$ git push', one(4, 0, ['4@pushes']), 2], ['$ kubectl exec -n prod deployment/bookshop \\', one(6, 0, ['6@test']), 3], ['  -- python smoke.py', one(6, 0, ['6@test']), 4], [k.GRN('Voucher counted: 18 euros'), one(6, '@counts', ['6@counts']), 5]], 32);
    // the two lines of the promotion, and of the way back
    var diff = function (Y, name, a, b, o, oa, ob) { return k.field(906, Y, 278, 122, o) + O.words(922, Y + 32, name, Object.assign({}, o, { now: [] }), { z: 22, w: 700 }) + [[a, '-', '#FFEBE9', '#CF222E', oa], [b, '+', '#E6F6EA', '#1A7F37', ob]].map(function (q, i) { var yy = Y + 46 + i * 36; return part('<rect class="own" x="914" y="' + yy + '" width="262" height="34" rx="6" fill="' + q[2] + '"/>' + mn(926, yy + 25, q[1], 24, 0, 750, q[3]) + O.chip(1090, yy + 17, q[0], 28), KP(q[4])); }).join(''); }, o1 = { on: 1, now: [], wait: '@back' };
    s += diff(104, 'Promotion', '6bb1', '6129', o1, o1, o1) + diff(244, 'Way back', '6129', '6bb1', { on: 2, now: ['3@line'], wait: '@opposite' }, { on: 3, now: [], wait: '@new' }, { on: 3, now: [], wait: '@old' });
    var own = O.words(943, 618, 'Its server still has 6bb1: no download', { on: 5, wait: '@still' }, { a: 'middle', z: 21, c: C.ok });
    var ro = X.roll(4, '@argo', 'g', 'V', 'v', 900);
    return k.typed({ s: s + W.s + own + r.s, dy: 0, go: G.go(7, [r.go, O.set('w26g', 0, '6129', []), O.set('w26g', 1, '6129', [[4, '@pushes', '6bb1']]), O.podsLife('w26t', 'g.', []), X.life('w26p', 4, 'ggg.', ro), O.spin('w26a', [[4, '@argo', 1]], W.x, W.y)]) }, 7);
  };

  S[27] = function () {
    k.dir = 'bookshop-places';
    var s = '', PW = 290, rows = function (a, b, c, d) { return [['Copies', a, { now: ['2@copies'] }], ['Server', b, { now: ['2@server'] }], ['Image', c, { now: ['6@images'] }], ['VOUCHERS', d, d ? { now: ['3@name'] } : {}]]; };
    s += O.sheet('a27', 96, 104, PW, { icon: 'test', name: 'Plan: test', plain: 1, rh: 50, ch: 36, rows: rows('1', 'test', '6129', 'BOOK10') }, { on: 1, now: [], wait: '@plans' }) + O.sheet('b27', 400, 104, PW, { icon: 'bookshop', name: 'Plan: production', plain: 1, rh: 50, ch: 36, rows: rows('3', 'prod', '6bb1', '') }, { on: 1, now: [], wait: '@two' });
    s += X.noset(560, 304, 120, { on: 3, now: ['3@missing'], wait: '@missing' }, 'Missing', 40) + part(tx(393, 392, 'Copies and server: each place needs its own', 21, 'middle', 600, C.mut), KP({ on: 2, now: [], wait: '@right' }));
    s += t.term(96, 412, 594, 142, 'Terminal of Grace: branch main', { on: 5, now: [], wait: 0 }) + k.lines(96, 412, 594, [['$ python3 compare.py', one(5, '@compare', ['5@compare'])], [k.GRY('image:    different'), one(6, 0, ['6@images'])], [k.RED('settings: VOUCHERS is only in test'), one(6, '@vouchers', ['6@vouchers'])]], 31);
    s += k.one(96, 572, 288, 'Its image: went back', { on: 6, now: [], wait: '@back' }, { h: 62, icon: 'image', z: 21 }) + k.one(398, 572, 292, 'Its setting: missing', { on: 6, now: [], wait: '@only' }, { h: 62, icon: 'settings', z: 21 });
    // the page shows only what changed
    s += R.page(706, 104, 478, 372, { on: 4, now: ['4@page'], wait: 0 }, { title: 'Production gets 1.4.3', no: 14, state: 'Merged', repo: 'bookshop / bookshop-places', by: 'grace', from: 'production-1.4.3' }) + R.state(706, 104, 'Open', { on: 7, now: [], wait: 0 });
    s += R.file(722, 250, 446, 88, 'kustomization.yaml', { on: 4, now: ['4@changes'], wait: '@shows' }, { plus: 1, minus: 1 }) + part('<g class="own"><rect x="723" y="293" width="444" height="22" fill="#FFEBE9"/><rect x="723" y="315" width="444" height="22" fill="#E6F6EA"/><path d="M768,304 h250" stroke="#E5A7A1" stroke-width="8" stroke-linecap="round"/><path d="M768,326 h250" stroke="#8CC79D" stroke-width="8" stroke-linecap="round"/></g>' + mn(738, 311, '-', 20, 0, 700, '#CF222E') + mn(738, 333, '+', 20, 0, 700, '#1A7F37'), KP({ on: 4, now: [], wait: '@shows' }));
    s += part('<rect class="own" x="706" y="496" width="478" height="60" rx="10" fill="#FBF0EC" stroke="#B4553F" stroke-width="2" stroke-dasharray="7 6"/>' + tx(945, 534, 'Not on the page: the missing line', 23, 'middle', 650, '#8E3A26'), KP({ on: 4, off: 7, now: [], wait: '@missing' }));
    s += R.checks(722, 352, 446, [['compare', 'bad', 'Failing', { on: 7, now: ['7@check'], wait: '@check' }]], { on: 7, now: [], wait: '@check' }) + R.btn(722, 416, 'Merge pull request', 'off', { on: 7, now: ['7@closed'], wait: '@fault' }) + O.words(945, 534, 'This fault does not get through', { on: 7, wait: '@closed' }, { a: 'middle', z: 23, c: C.ok });
    return { s: s, dy: 0 };
  };

  S[28] = function () {
    k.dir = 'bookshop-places';
    var s = '', W = X.world('w28', 390, 256, { on: 0 }, { ph: 106, now: { git: ['4@follows'], argo: ['4@argo'], prod: ['4@production'] }, set: { on: 0, now: [] }, pset: { on: 4, now: [], wait: '@follows' } }), r = O.run('r28', 'M390,518 H440', [[4, '@argo', 600]], 'commit'), a = function (n, w, now) { return { on: n, off: 5, now: now || [], wait: w }; };
    s += R.page(96, 104, 600, 274, a(1, 0, ['1@branch']), { title: '1.4.3 and its setting', no: 15, repo: 'bookshop / bookshop-places', by: 'grace', from: 'production-1.4.3-again' }); s += R.state(96, 104, 'Merged', a(4, 0));
    [['    digest: sha256:6bb11f... # 1.4.2', 'del', '@number', 8, ''], ['    digest: sha256:61299d... # 1.4.3', 'add', '@number', '', 8], ['            - name: VOUCHERS', 'add', '@setting', '', 14], ['              value: BOOK10', 'add', '@setting', '', 15]].forEach(function (q, i) { s += R.line(108, 262 + i * 32, 576, q[3], q[4], q[0], q[1], a(1, q[2], i === 1 ? ['2@digest'] : i > 1 ? ['1@setting'] : [])); });
    s += t.term(712, 104, 472, 168, 'Her branch', a(3, 0)) + k.lines(700, 104, 484, [['$ python3 compare.py', a(3, 0, ['3@check'])], ['image:    ' + k.GRN('the same'), a(3, '@image', ['3@image'])], ['settings: ' + k.GRN('the same names'), a(3, '@names', ['3@names'])]], 32);
    s += t.who('Sam', 754, 362, .92, a(3, '@sam', ['3@sam']), 0, 0) + part(k.tick(816, 324) + tx(838, 333, 'Yes', 26, 0, 700, C.ok), KP(a(3, '@yes'))) + X.res(904, 286, 280, 1, a(4, '@voucher', ['4@counted']), 90);
    // what if the setting stood in the base
    s += k.field(96, 104, 1088, 274, { on: 5, now: [], wait: 0 }, { dash: 1 }) + O.words(122, 142, 'What if the setting stands in the base?', { on: 5, wait: 0 }, { z: 24, w: 700 });
    s += k.field(122, 166, 300, 188, { on: 5, now: ['5@base'], wait: '@setting' }, { c: '#FBF5EC', s: '#CDB07B' }) + part(k.known('source', 152, 198, 36) + tx(178, 206, 'base', 24, 0, 700), KP({ on: 5, now: [], wait: '@setting' })) + X.setting(140, 238, 262, { on: 5, now: ['6@change'], wait: '@setting' }, 'VOUCHERS = BOOK10', 54) + O.words(272, 334, 'Both places share it', { on: 5, wait: '@share' }, { a: 'middle', z: 22 });
    [['test', 'Test', 166], ['bookshop', 'Production', 264]].forEach(function (q, i) { var yy = q[2]; s += k.one(620, yy, 250, q[1], { on: 5, now: ['6@places'], wait: '@places' }, { h: 88, icon: q[0], z: 25 }) + O.wire('M430,260 C500,260 510,' + (yy + 44) + ' 588,' + (yy + 44), [606, yy + 44], { on: 6, wait: '@reaches' }, { w: 5, k: 1.7, c: i ? X.BAD : NAVY }); });
    s += O.words(890, 218, 'At the same moment', { on: 6, wait: '@moment' }, { z: 24 }) + O.words(890, 306, 'No test comes first', { on: 6, wait: '@test' }, { z: 24, c: '#8E3A26' });
    var ro = X.roll(4, '@argo', 'v', 'G', 'g', 900);
    return { s: s + W.s + r.s, dy: 0, go: G.go(6, [r.go, O.set('w28g', 0, '6129', []), O.set('w28g', 1, '6bb1', [[4, 0, '6129']]), O.podsLife('w28t', 'g.', []), X.life('w28p', 4, 'vvv.', ro), O.spin('w28a', [[4, '@argo', 1]], W.x, W.y)]) };
  };
})();
