/* Steps 9 to 12: the first broken copy (gift), its cause, the four broken apps, and the station that stands in each status word. Lines of the terminals: docs/stories/notes/d46.md.
   The page of each case: the terminal at the left, the list of the questions at the right, the way of the Pod below, always at the same place. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mo = k.mo, Q = k.q46, C = Q.C, D = k.tokd, W = 820, X = 96;
  var chars = Q.chars = function (n) { return 120 + 12 * n; };

  S[9] = function () {
    k.dir = 'bookshop-broken'; var s = '', H = 206, TY = 104, o1 = { on: 2, off: 4 };
    s += t.who('Daniel', 186, 308, 1.8, { on: 0, off: '2@sends', now: [] }) + t.who('Sam', 366, 308, 1.8, { on: 1, off: '2@sends', now: ['1@sam'], wait: '@sam' }) + Q.field(500, 132, 416, 176, { on: 1, off: '2@sends', now: ['1@test'], wait: '@test' }, { c: '#F3F1FB', s: '#7A6CA4', dash: 1 }) + part(k.known('test', 566, 220, 74) + tx(622, 212, 'Test cluster', 29, 'start', 700) + tx(622, 248, 'no customers', 25), KP({ on: 1, off: '2@sends', now: [], wait: '@test' }));
    s += Q.one(X, 372, W, 'package', 'First app: gift', { on: 2, off: 3, now: ['2@gift'], wait: '@first' }, { h: 84, z: 28 });
    s += Q.term(X, TY, W, H, 'Daniel’s terminal: test cluster', { on: 2, wait: '@sends' }, [['$ kubectl apply -f gift.yaml', { on: 2, off: 4, now: ['2@kubectl'], wait: '@sends' }], ['deployment.apps/gift created', { on: 3, off: 4, now: ['3@created'], wait: '@answer' }]]);
    s += k.duoI('document', X, 362, W, 'The plan is stored', 'No more: nothing runs because of this word', { on: 3, off: 5, now: ['3@plan'], wait: '@plan' }, {}, { on: 3, off: 5, wait: '@no' });
    s += t.typ('t9', 108, Q.ty(TY, 0), W - 24, '$ kubectl get pods', { on: 4, now: ['4@daniel'], wait: 0 }, L(4, '@daniel', 0) + 200, 46);
    s += t.cmd(108, Q.ty(TY, 1), W - 24, 'NAME                    READY   STATUS    RESTARTS', { on: 5, now: [], wait: 0 }) + t.cmd(108, Q.ty(TY, 2), W - 24, 'gift-6b8c9f6595-5h2pf   0/1     Pending   0', { on: 5, now: [], wait: 0 });
    var ring = function (a, n, o) { return part('<rect class="own" x="' + (chars(a) - 5) + '" y="' + (Q.ty(TY, 2) - 16) + '" width="' + (n * 12 + 10) + '" height="32" rx="8" fill="none" stroke="#5E9BFF" stroke-width="3"/>', KP(Object.assign({ now: [] }, o))); };
    s += ring(24, 3, { on: 5, off: 6, wait: '@zero' }) + ring(32, 7, { on: 6, wait: '@pending' });
    s += Q.one(X, 330, 402, 0, 'READY  0/1', { on: 5, now: ['5@zero'], wait: '@zero' }, { h: 62, z: 27, mono: 1, mid: 1 }) + Q.one(X, 402, 402, 0, 'ready: 0, belong to it: 1', { on: 5, now: [], wait: '@belongs' }, { h: 58, z: 25, mid: 1 });
    s += Q.one(X + 418, 330, 402, 0, 'STATUS  Pending', { on: 6, now: ['6@pending'], wait: '@pending' }, { h: 62, z: 27, mono: 1, mid: 1 }) + Q.one(X + 418, 402, 402, 0, 'waits: no server has it', { on: 6, now: [], wait: '@waits' }, { h: 58, z: 25, mid: 1 });
    s += Q.list({ on: 0 }, [{ now: ['4@question', '4@state'], a: ['station 1', 7, '@station'] }, {}, {}, {}]);
    s += Q.way('w9', { on: 0 }, { pods: [['p9', 'gift']], now: ['7@station'] });
    return k.typed({ s: s, dy: 0, go: Q.each(7, function (n, mv) { Q.go('w9', 'p9', mv, { at: 1, on: n > 6 ? 1 : 0, st: 'off' }, n === 6 ? [[L(6, '@pod', 0), { on: 1, at: 1 }]] : n === 7 ? [[L(7, '@stands', 0), { s: 'rppppp', st: 'bad' }]] : []); }) }, 7);
  };

  S[10] = function () {
    k.dir = 'bookshop-broken'; var s = '', TY = 104, H = 206, o1 = { on: 2, off: 8 }, BX = 262, u = 640 / 500, i;
    s += Q.term(X, TY, W, H, 'Daniel’s terminal: test cluster', { on: 0 });
    s += t.typ('t10', 108, Q.ty(TY, 0), W - 24, '$ kubectl describe pod gift-6b8c9f6595-5h2pf', { on: 1, off: 8, now: ['1@command'], wait: 0 }, 900, 46);
    s += [['...', { on: 2, off: 8, wait: '@long' }], ['Events:', { on: 2, off: 8, now: ['2@events'], wait: '@events' }], ['Warning  ' + Q.R('FailedScheduling') + '  0/3 nodes are available: ...', { on: 2, off: 8, now: ['3@failed'], wait: '@one' }], ['2 Insufficient memory.', { on: 2, off: 8, now: ['4@insufficient'], wait: '@one' }]].map(function (q, i) { return t.cmd(108, Q.ty(TY, i + 1, 30), W - 24, q[0], Object.assign({ now: [] }, q[1])); }).join('');
    // three servers and the order of the Pod on one scale
    s += [0, 1, 2].map(function (i) { return Q.one(X + i * 278, 330, 264, 'node', 'Server ' + (i + 1) + ': no', { on: 3, off: 5, now: [], wait: L(3, '@looked', 0) + i * 260 }, { h: 62, z: 24 }); }).join('') + Q.one(X, 406, W, 'memory', 'Memory: the work space of a program', { on: 4, off: 5, now: ['4@memory#2'], wait: '@memory#2' }, { h: 58, z: 25 });
    s += Q.field(X, 322, W, 148, { on: 5, off: 6, now: [], wait: 0 }) + part(tx(X + 20, 374, 'Pod gift', 23, 'start', 700) + '<rect class="own" x="' + BX + '" y="346" width="' + 500 * u + '" height="38" rx="6" fill="#D98C78" stroke="#B4553F" stroke-width="2"/>' + tx(BX + 320, 373, '500 gibibytes', 25, 'middle', 750, '#5E2415'), KP({ on: 5, off: 6, now: ['5@five'], wait: '@five' }));
    s += part(tx(X + 20, 438, 'One server', 23, 'start', 700) + '<rect class="own" x="' + BX + '" y="410" width="' + 8 * u + '" height="38" rx="3" fill="#6C9BE4" stroke="#2457B0" stroke-width="2"/>' + tx(BX + 26, 438, 'about 8 gibibytes', 25, 'start', 750, '#2457B0'), KP({ on: 5, off: 6, now: ['5@server'], wait: '@each' }));
    s += Q.field(X, 330, W, 132, { on: 6, off: 7, now: ['6@stop'] }, { c: '#FFFDF6', s: '#C9B89A' }) + part(Q.ask(X + 80, 396, 36) + tx(X + 140, 408, 'What do you change?', 38, 'start', 750), KP({ on: 6, off: 7, now: [], wait: '@what' }));
    s += Q.edit(X, 326, W, 146, 'gift.yaml', { on: 7, wait: 0 }, [[23, Q.Y('resources'), { on: 7, wait: 0 }], [24, '  ' + Q.Y('requests') + ' { ' + Q.Y('memory', D.n('500Gi')) + ' }', { on: 7, off: '8@corrects', now: ['7@number'], wait: 0 }, 'del'], [24, '  ' + Q.Y('requests') + ' { ' + Q.Y('memory', D.n('50Mi')) + ' }', { on: 8, line: 1, now: ['8@corrects'], wait: '@corrects+200' }, 'add']]);
    s += Q.say(chars(41), 326 + 72 + 34 + 8, 'enough: 50Mi', 24, { on: 7, off: '8@corrects', wait: '@fifty' }, '#8FE0AE');
    s += [['$ kubectl apply -f gift.yaml', '@sends'], ['deployment.apps/gift configured', '@file'], ['$ kubectl get pods', '@copy'], ['NAME                    READY   STATUS    RESTARTS', '@copy'], ['gift-69455cdc47-q42g9   ' + Q.G('1/1     Running') + '   0', '@runs']].map(function (q, i) { return t.cmd(108, Q.ty(TY, i, 29), W - 24, q[0], { on: 8, now: i === 4 ? ['8@runs'] : [], wait: q[1] }); }).join('');
    s += Q.list({ on: 0 }, [{ a: ['station 1', 0, 0], b: ['ready: 1 of 1', 8, '@runs'] }, { now: ['1@question', '1@events'], a: ['no server fits', 4, '@reason'] }, {}, {}]);
    s += Q.way('w10', { on: 0 }, { pods: [['p10', 'gift']] });
    return k.typed({ s: s, dy: 0, go: Q.each(8, function (n, mv) { Q.go('w10', 'p10', mv, { at: 1, st: 'bad', s: 'rppppp' }, n === 8 ? [[L(8, '@copy', 0), { st: 'ok', s: 'bppppp' }], [L(8, '@goes', 0), { to: 6, end: 'g', st: 'run', per: 330 }]] : []); }) }, 8);
  };

  var A4 = Q.A4 = [['catalog', ['ImagePull', 'BackOff'], 'ImagePullBackOff', 2], ['checkout', ['CreateContainer', 'ConfigError'], 'CreateContainerConfigError', 3], ['reports', ['CrashLoop', 'BackOff'], 'CrashLoopBackOff', 4], ['search', ['Running', '1/1'], 'Running', 5.5]];
  S[11] = function () {
    k.dir = 'bookshop-broken'; var s = '', TY = 104, H = 280, ln = function (i) { return TY + 66 + i * 31; }, CW = 263, cx = function (i) { return 96 + i * 275; };
    s += Q.diary(150, 208, 420, 250, 'Log of gift', { on: 0, off: 2, now: ['1@diary'] }, [], { off: 1, nz: 27 }) + part(tx(376, 360, 'Empty', 36, 'middle', 750, C.MUT), KP({ on: 1, off: 2, now: [], wait: '@no' })) + Q.one(620, 240, 480, 'log', 'Question 3: did he need it?', { on: 0, off: 2, now: [] }, { h: 76, z: 28 }) + Q.one(620, 336, 480, 0, 'No start, no diary', { on: 1, off: 2, now: ['1@never'], wait: '@never' }, { h: 76, z: 29, mid: 1 });
    s += t.term(96, TY, 1088, H, 'Sam’s terminal: test cluster', { on: 2, off: 3, now: [], wait: 0 }) + t.term(96, TY, 1088, H, 'Daniel’s terminal: test cluster', { on: 3, now: [], wait: 0 }) + t.idle(108, ln(0), 1064, { on: 2, off: '2@removes', wait: 0 }) + t.idle(108, ln(0), 1064, { on: 3, off: '3@question', wait: 0 });
    s += t.cmd(108, ln(0), 1064, '$ kubectl delete -f gift.yaml', { on: 2, off: '2@starts', now: ['2@removes'], wait: '@removes' }) + t.cmd(108, ln(1), 1064, 'deployment.apps "gift" deleted from default namespace', { on: 2, off: '2@starts', now: [], wait: '@gift' });
    s += [['$ kubectl apply -f broken/', '@starts+200'], ['deployment.apps/catalog created', '@four'], ['configmap/checkout-settings created', '@four'], ['deployment.apps/checkout created', '@four'], ['deployment.apps/reports created', '@four'], ['service/search created', '@four'], ['deployment.apps/search created', '@four']].map(function (q, i) { return t.cmd(108, ln(i), 1064, q[0], { on: 2, off: 3, now: i ? [] : ['2@starts'], wait: q[1] }); }).join('');
    s += t.cmd(108, ln(0), 1064, '$ kubectl get pods', { on: 3, now: ['3@question'], wait: '@question' }) + t.cmd(108, ln(1), 1064, 'NAME                        READY   STATUS                       RESTARTS', { on: 4, now: [], wait: 0 });
    [['catalog-6d7c54d69b-d5j42    0/1     ImagePullBackOff             0', 4, '@catalog'], ['checkout-78fdbfc7cd-5hxmt   0/1     CreateContainerConfigError   0', 4, '@checkout'], ['reports-7fcff78c97-xnpm2    0/1     CrashLoopBackOff             4 (78s ago)', 5, '@reports'], ['search-5999554694-f5szh     1/1     Running                      0', 6, '@search'], ['search-5999554694-pg5gb     1/1     Running                      0', 6, '@search']].forEach(function (q, i) { s += t.cmd(108, ln(i + 2), 1064, q[0], { on: q[1], now: [q[1] + q[2]], wait: q[2] }); });
    s += Q.time(560, 420, '2 minutes', { on: 3, off: 4, now: ['3@two'], wait: '@waits' }, { w: 196 });
    A4.forEach(function (q, i) { var x = cx(i), a = k.APP[q[0]], w = [[4, '@imagepullbackoff'], [4, '@createcontainerconfigerror'], [5, '@crashloopbackoff'], [6, '@running']][i];
      s += part(Q.hl(x, 494, CW, 66, 15) + '<rect class="sheet" x="' + x + '" y="494" width="' + CW + '" height="66" rx="15"/>' + k.known(a[1], x + 38, 527, 44, { c: a[0] }) + tx(x + 70, 536, q[0], 26, 'start', 700), KP({ on: 2, now: [w[0] + w[1]], wait: L(2, '@four', 0) + i * 200 })) + part('<rect class="own" x="' + x + '" y="570" width="' + CW + '" height="74" rx="10" fill="#EEF1F6" stroke="#A9B4C6" stroke-width="1.800"/>' + q[1].map(function (z, j) { return mo(x + CW / 2, 600 + j * 29, z, 24, 'middle', 700, '#46536C'); }).join(''), KP({ on: w[0], now: ['7@words'], wait: w[1] })); });
    s += Q.say(640, 462, 'Four faults, four words', 30, { on: 2, off: '3@waits', wait: '@different' }, 0, 'middle', 700) + Q.say(640, 462, 'Learn them by heart?', 32, { on: 7, wait: '@learn' }, 0, 'middle', 750);
    return { s: s, dy: 0 };
  };

  S[12] = function () {
    var s = '', Y = 384, ask = [[2, 2, 'Events', 'document', 'events'], [3, 3, 'Events', 'document', 'events'], [4, 4, 'Log', 'log', 'log'], [6, 6, 'Way', 'network', 'way']], hx = [232, 504, 776, 1048], W4 = [[2, '@image'], [3, '@config'], [4, '@crash'], [5, '@running']], blue = [['ImagePull'], ['ConfigError'], ['CrashLoop'], ['Running', '1/1']];
    s += Q.way('w12', { on: 0 }, { y: Y, big: 1, now: ['1@way'], pods: [['pc', 'catalog'], ['pk', 'checkout'], ['pr', 'reports'], ['ps', 'search']] });
    A4.forEach(function (q, i) { var a = W4[i], at = q[3] === 5.5 ? Q.X(5) + 90 : q[3]; s += Q.word(hx[i], 104, q[1], 'n', { on: 0, off: a[0] + a[1], now: ['1@word'] }, { z: 22 });
      var x = at > 20 ? at : Q.X(at), w = Math.max(q[1][0].length, q[1][1].length) * 12.04 + 20; s += part(Q.hl(x - w / 2, 454, w, 66, 10) + '<rect class="own" x="' + (x - w / 2) + '" y="454" width="' + w + '" height="66" rx="10" fill="#fff" stroke="#5E8FDD" stroke-width="2"/>' + q[1].map(function (z, j) { return mo(x, 481 + j * 26, z, 20, 'middle', 700, blue[i].indexOf(z) > -1 ? '#2457B0' : '#7C899F'); }).join(''), KP({ on: a[0], now: [a[0] + a[1]], wait: a[1] + '+300' })); });
    [[2, 'No package', 2, '@package'], [3, 'No settings', 3, '@settings'], [4, 'It stopped', 4, '@stopped']].forEach(function (q) { s += Q.say(Q.X(q[0]), 550, q[1], 23, { on: q[2], wait: q[3] }, C.BAD, 'middle', 700); }); s += Q.say(Q.X(5) + 90, 550, 'Only the call is left', 23, { on: 5, wait: '@call' }, 0, 'middle', 700);
    ask.forEach(function (q, i) { s += Q.one((i === 3 ? Q.X(5) + 90 : Q.X(q[0])) - 78, 576, 156, q[3], q[2], { on: 6, now: ['6@ask'], wait: L(6, '@each', 0) + i * 260 }, { h: 62, z: 24, i: { c: C[q[4]] } }); }); s += Q.say(640, 146, 'No cause yet, but the next question', 32, { on: 6, wait: '@knows' }, 0, 'middle', 700) + Q.say(96, 616, 'He must ask:', 23, { on: 6, wait: '@each' }, 0, 'start', 700);
    return { s: s, dy: 0, go: Q.each(6, function (n, mv) { var ST = ['pppppp', 'pppppp', 'pppppp', 'prpppp', 'prrppp', 'prrrpp', 'prrrpb'], c = ['', '', 'pc', 'pk', 'pr', 'ps'], w = ['', '', '@image', '@config', '@crash', '@running'];
      Q.go('w12', 0, mv, { at: 1, s: mv ? ST[n] : ST[Math.min(n + 1, 6)] }, mv && n > 1 && n < 6 ? [[L(n, w[n], 0) + 250, { s: ST[n + 1] }]] : []);
      ['pc', 'pk', 'pr', 'ps'].forEach(function (p, i) { var at = [2, 3, 4, 5.5][i], on = n > i + 2; Q.go(0, p, mv, { at: at, on: on ? 1 : 0, st: i < 3 ? 'bad' : 'run' }, n === i + 2 ? [[L(n, w[n], 0), { on: 1, at: at }]] : []); }); }) };
  };
})();
