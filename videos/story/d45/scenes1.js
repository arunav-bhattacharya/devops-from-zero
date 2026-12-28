/* Steps 2, 3, 6 and 7: Sam counts the copies, the queue of one copy with its numbers, two files for one shop, the line that is forgotten. Lines of the terminals: redo/brief/runs/d45. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mo = k.mo, H = k.hk, C = H.C, E = H.E, Y = H.Y, D = k.tokd;

  // the plan in the cluster: a sheet with two lines
  H.plan = function (x, y, w, head, ver, n, o, f) { f = f || {}; return part(H.hl(x, y, w, 158, 13) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="158" rx="13" fill="' + (f.pale ? '#F5F6F9' : '#fff') + '" stroke="' + (f.pale ? '#A9B4C6' : '#326CE5') + '" stroke-width="2.200"' + (f.pale ? ' stroke-dasharray="9 7"' : '') + '/>' + k.known('deployment', x + 34, y + 32, 40, f.pale ? { state: 'off' } : 0) + tx(x + 64, y + 40, head, 23, 'start', 700), KP(o)) + part(tx(x + 24, y + 92, 'version: ' + ver, 26, 'start', 600), KP(Object.assign({}, o, { now: [] }, f.v))) + part('<rect class="hl' + (f.bad ? ' hbad' : '') + '" x="' + (x + 14) + '" y="' + (y + 104) + '" width="' + (w - 28) + '" height="42" rx="9"/>' + tx(x + 24, y + 134, 'copies: ' + n, 28, 'start', 750), KP(Object.assign({}, o, { now: [] }, f.n))); };

  S[2] = function () {
    k.dir = 'bookshop-chart'; var s = '', X = 400, W = 784, CY = 288, CH = 190, i;
    s += t.who('Sam', 236, 330, 2.1, { on: 0, now: ['1@sam'] }) + H.time(161, 434, '15:00', { on: 0, now: [] });
    s += H.plan(X, 112, 380, 'Deployment: bookshop', '2.1', '1', { on: 2, now: ['2@deployment'], wait: '@deployment' }, { v: { wait: '@version' }, n: { wait: '@copies', now: ['5@plan'] } });
    s += H.plan(X + 404, 112, 380, 'Yesterday', '2.0', '6', { on: 6, now: ['6@yesterday'], wait: '@yesterday' }, { pale: 1, n: { wait: '@six', now: ['6@six'] } }) + part(H.ask(X + 392, 236, 24, '#B08A3E'), KP({ on: 6, wait: '@who' }));
    s += part(H.hl(X, CY, W, CH, 20) + '<rect class="own" x="' + X + '" y="' + CY + '" width="' + W + '" height="' + CH + '" rx="20" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.400"/>' + k.known('cluster', X + 34, CY + 26, 32) + tx(X + 60, CY + 34, 'Cluster: a group of servers', 23, 'start', 650), KP({ on: 1, now: ['1@cluster', '3@cluster'], wait: '@cluster' }));
    for (i = 0; i < 3; i++) s += part('<g transform="translate(' + (X + 18 + i * 252) + ' ' + (CY + 46) + ')">' + k.rack(244, 130, '', 'Server ' + (i + 1)) + '</g>', KP({ on: 1, now: [], wait: L(1, '@group', 0) + i * 180 }));
    s += H.box('b2', X + 18 + 252 + 34, CY + 99, 176, 60, { on: 3, wait: '@keeps' }, { pw: 116 });
    s += t.term(X, 492, W, 154, 'Terminal of Sam', { on: 4, now: [], wait: 0 }) + H.cmds(X, 492, W, [['$ kubectl get deployment bookshop', { on: 4, now: ['4@command'], wait: '@command' }], ['NAME       READY   UP-TO-DATE   AVAILABLE', { on: 4, wait: '@answer' }], ['bookshop   ' + H.B('1/1') + '     1            1', { on: 4, now: ['4@one', '5@one'], wait: '@answer' }]], 31);
    return { s: s, dy: 0, go: H.each(6, function (n, mv) { H.ver('b2', false, '21'); H.put('b2', mv && n === 3, n > 2, n === 3 ? L(3, '@keeps', 0) : undefined); }) };
  };

  // the queue of the orders. 120 slips in 12 columns
  S[3] = function () {
    var s = '', QX = 96, QY = 112, QW = 420, QH = 372, i, j, X3 = 560, W3 = 624, one = [700, 214, 260, 150];
    s += H.field(QX, QY, QW, QH, { on: 1, now: ['2@wait', '3@queue'], wait: 0 }, { c: '#F6F8FC' }) + H.say(QX + 22, QY + 38, 'Orders that wait', 25, { on: 1, wait: 0 }, 0, 0, 700);
    s += k.roll('q3', QX + QW - 22, QY + 42, ['0', '2', '30', '60', '90', '120'], 38, { on: 1, now: [] });
    for (j = 0; j < 10; j++) { var g = ''; for (i = 0; i < 12; i++) g += H.slip(QX + 34 + i * 32, QY + 80 + j * 30, 24, '#fff'); s += part('<g id="r3' + j + '">' + g + '</g>', { on: 2, cls: 'keep' }); }
    s += part('<g id="t3">' + H.slip(QX + 34, QY + 80, 24) + H.slip(QX + 66, QY + 80, 24) + '</g>', { on: 2, cls: 'keep' });
    // the copies: one large, then six
    s += H.field(X3, QY, W3, QH, { on: 0, now: [] }, { c: '#fff' }) + H.say(X3 + 22, QY + 38, 'The shop', 25, { on: 0 }, 0, 0, 700);
    s += H.box('a3', one[0], one[1], one[2], one[3], { on: 0, now: ['1@copy', '6@copy'] }, { pw: 150 }); for (i = 0; i < 6; i++) s += H.box('b3' + i, X3 + 26 + i % 3 * 194, QY + 72 + Math.floor(i / 3) * 128, 182, 112, { on: 5 }, { pw: 116 });
    // the orders that are done
    s += part([0, 1].map(function (i) { return '<g id="s3' + i + '">' + H.slip(0, 0, 46) + '</g>'; }).join('') + [0, 1].map(function (i) { return '<g id="d3' + i + '">' + H.slip(0, 0, 46) + '<g transform="translate(15 17)">' + k.tick(0, 0) + '</g></g>'; }).join(''), { on: 0, cls: 'keep' });
    s += part([0, 1, 2, 3].map(function (i) { return '<g id="n3' + i + '">' + H.slip(0, 0, 46) + '</g>'; }).join(''), { on: 0, cls: 'keep' });
    s += H.say(one[0] + 130, QY + 340, '2 orders in 1 second', 27, { on: 1, off: 5, wait: '@two' }, C.BLUE, 'middle', 700) + H.say(X3 + W3 / 2, QY + 354, '6 × 2 = 12 orders in 1 second', 27, { on: 5, off: 6, wait: '@twelve' }, C.OK, 'middle', 700) + H.say(one[0] + 130, QY + 340, 'Healthy, but too much work', 27, { on: 6, wait: '@broken' }, 0, 'middle', 700);
    // the sums
    s += H.field(96, 508, 1088, 132, { on: 2, now: [], wait: '@four' });
    s += H.sum(130, 592, [['4 come', { on: 2, off: 3, wait: '@four' }], ['−', { on: 2, off: 3, wait: '@stay' }], ['2 go', { on: 2, off: 3, wait: '@stay' }], ['=', { on: 2, off: 3, wait: '@stay' }], ['2 wait, in each second', { on: 2, off: 3, wait: '@wait' }, C.BAD]], 44);
    s += H.sum(130, 592, [['60 seconds', { on: 3, off: 4, wait: '@minute' }], ['×', { on: 3, off: 4, wait: '@one' }], ['2', { on: 3, off: 4, wait: '@one' }], ['=', { on: 3, off: 4, wait: '@orders' }], ['120 orders wait', { on: 3, off: 4, wait: '@orders' }, C.BAD]], 44);
    s += H.sum(130, 592, [['120', { on: 4, off: 5, wait: '@needs' }], [':', { on: 4, off: 5, wait: '@needs' }], ['2', { on: 4, off: 5, wait: '@needs' }], ['=', { on: 4, off: 5, wait: '@minute' }], ['60 seconds', { on: 4, off: 5, wait: '@minute' }, C.BAD]], 44) + part(k.known('phone', 850, 574, 62) + tx(896, 584, 'Carl gives up', 30, 'start', 700), KP({ on: 4, off: 5, wait: '@carl' }));
    s += H.say(130, 592, 'Most orders: less than 1 second', 44, { on: 5, off: 6, wait: '@queue' }, C.OK, 0, 700) + part(k.known('cluster', 152, 574, 56) + tx(196, 588, 'One is wanted, one is there: no fault', 38, 'start', 700), KP({ on: 6, wait: '@kubernetes' }));
    return { s: s, dy: 0, go: H.each(6, function (n, mv) {
      var a, i, mid = [830, 289], SL = function (id, from, to, at, ms, end) { if (!mv || at === undefined) { k.fly(id, false, [[0, to, end ? 1 : 0]]); return; } k.fly(id, mv, [[0, from, 0], [at, from, 0], [at + 120, from, 1, E], [at + ms, to, 1], [at + ms + 120, to, end ? 1 : 0]]); };
      H.ver('a3', false, '21'); for (i = 0; i < 6; i++) { H.ver('b3' + i, false, '21'); if (n === 5) H.put('b3' + i, mv, 1, Math.max(140, L(5, '@six', 0)) + i * 110); else H.put('b3' + i, false, 0); }
      if (n === 5 && mv) k.fade('a3', mv, Math.max(60, L(5, '@six', 0) - 60), 0, 60); else k.see('a3', n !== 5);
      // sentence 1: two slips go in and come out
      a = n === 1 ? L(1, '@completes', 0) - 200 : undefined; [0, 1].forEach(function (i) { SL('s3' + i, [590, 260 + i * 58], [mid[0], 260 + i * 58], n === 1 ? a : undefined, 700, 0); SL('d3' + i, [mid[0], 260 + i * 58], [1080, 260 + i * 58], n === 1 ? a + 900 : undefined, 700, n === 1); if (n !== 1) k.fly('d3' + i, false, [[0, [1080, 260 + i * 58], 0]]); });
      // sentence 2: four come, two go through, two stay
      a = n === 2 ? Math.max(100, L(2, '@four', 0) - 100) : undefined; var g1 = n === 2 ? Math.max(a + 1100, L(2, '@second', 0)) : 0, g2 = g1 + 700;
      [0, 1, 2, 3].forEach(function (i) { var from = [590, 214 + i * 60], to = i < 2 ? [mid[0], 260 + i * 58] : [QX + 34 + (i - 2) * 32, QY + 80]; if (n !== 2 || !mv) { k.fly('n3' + i, false, [[0, to, 0]]); return; }
        k.fly('n3' + i, mv, [[0, from, 0], [a + i * 90, from, 0], [a + i * 90 + 140, from, 1], [i < 2 ? g1 : g2, from, 1, E], [(i < 2 ? g1 : g2) + 700, to, 1], [(i < 2 ? g1 : g2) + 820, to, 0]]); });
      if (n === 2 && mv) k.fade('t3', mv, g2 + 640, 1, 160); else k.see('t3', n === 2);
      for (i = 0; i < 10; i++) { if (n === 3 && mv) k.fade('r3' + i, mv, 200 + i * 300, 1, 200); else if (n === 5 && mv) k.fade('r3' + i, mv, L(5, '@queue', 0) - 900 + (9 - i) * 120, 0, 160); else k.see('r3' + i, n === 3 || n === 4 || n === 6); }
      k.rollTo('q3', 6, mv, n === 0 || n === 1 ? 0 : n === 2 ? (mv ? 0 : 1) : n === 3 ? (mv ? 1 : 5) : n === 5 ? (mv ? 5 : 0) : 5, !mv ? [] : n === 2 ? [[g2 + 700, 1]] : n === 3 ? [[900, 2], [1700, 3], [2500, 4], [3200, 5]] : n === 5 ? [[L(5, '@queue', 0) - 600, 3], [L(5, '@queue', 0) + 200, 0]] : []);
    }) };
  };

  S[6] = function () {
    k.dir = 'bookshop-chart'; var s = '', X = [96, 652], W = 532, off = { off: 5 }, o = function (q) { return Object.assign({}, q, off); }, i;
    s += part('<g class="own"><rect x="530" y="96" width="220" height="38" rx="12" fill="#46536C"/></g>' + tx(640, 122, 'Before Helm', 23, 'middle', 700, '#fff'), KP(o({ on: 1, now: [], wait: '@before' })));
    [['Test shop', 1, '@second', '1@shop', ['1@tests']], ['Production', 2, '@real', '2@production', ['2@production']]].forEach(function (q, n) { s += H.field(X[n], 330, W, 310, o({ on: q[1], now: q[4], wait: q[2] }), { c: '#EEF4FF', s: '#326CE5' }) + H.say(X[n] + 22, 368, q[0], 26, o({ on: q[1], wait: q[2] }), 0, 0, 700); });
    s += part(H.crowd(X[0] + 330, 346, 3, 3, 38, '#5F7D70') + tx(X[0] + 508, 376, 'Team', 22, 'end', 600), KP(o({ on: 2, now: [], wait: '@team' }))) + part(H.crowd(X[1] + 214, 342, 14, 28, 21, '#3A5C94'), KP(o({ on: 2, now: [], wait: '@customers' })));
    s += H.box('t6', X[0] + 176, 440, 180, 130, o({ on: 4, now: ['4@one'], wait: '@test' }), { pw: 116 }); for (i = 0; i < 6; i++) s += H.box('p6' + i, X[1] + 16 + i % 3 * 170, 402 + Math.floor(i / 3) * 116, 160, 104, o({ on: 4, now: ['4@six'], wait: L(4, '@six', 0) + i * 90 }), { pw: 112 });
    s += H.say(X[0] + 266, 616, '1 copy is enough', 24, o({ on: 4, wait: '@one' }), 0, 'middle', 700);
    ['bookshop-test.yaml', 'bookshop-prod.yaml'].forEach(function (nm, n) { s += H.one(X[n] + 96, 156, 340, 'source', nm, o({ on: 3, now: ['3@file'], wait: '@plan' }), { h: 62, z: 24 }) + t.ar('M' + (X[n] + 266) + ',230 V306', [X[n] + 266, 318], o({ on: 3, now: [], wait: '@command' }), '#326CE5', { a: 90, w: 5 }) + part(mo(X[n] + 286, 282, 'kubectl apply', 22, 'start', 700, C.BLUE), KP(o({ on: 3, now: [], wait: '@command' }))); });
    // the comparison
    var TW = 660, G = [['6c6', '&lt;   replicas: 1', '&gt;   replicas: 6'], ['20c20', '&lt;               value: "Welcome"', '&gt;               value: "Free delivery for books"'], ['22c22', '&lt;             limits: { memory: 128Mi }', '&gt;             limits: { memory: 256Mi }']], at = [[5, '@prints', '6@text'], [6, '@text', '6@memory'], [6, '@memory', 0]];
    s += t.term(96, 112, TW, 288, 'Terminal of Sam', { on: 5, now: [], wait: 0 }) + H.cmds(96, 112, TW, [['$ diff two-files/bookshop-test.yaml \\', { on: 5, now: ['5@tool'], wait: 0 }], ['    two-files/bookshop-prod.yaml', { on: 5, now: ['5@tool'], wait: 0 }]]);
    G.forEach(function (g, i) { var a = at[i], q = { on: a[0], wait: a[1] }; if (a[2]) q.off = a[2]; s += H.cmds(96, 112, TW, [[g[0], Object.assign({}, q, { now: [] })], [g[1], Object.assign({}, q)], ['---', q], [g[2], Object.assign({}, q)]].map(function (r) { return r; })).replace(/y="(\d+(?:\.\d+)?)"/g, function (m, v) { return 'y="' + (+v + 68) + '"'; }); });
    s += part(mo(790, 150, '&lt;', 26, 'start', 750, C.SAND) + tx(818, 150, 'the test shop', 24) + mo(980, 150, '&gt;', 26, 'start', 750, C.BLUE) + tx(1008, 150, 'production', 24), KP({ on: 5, now: [], wait: '@prints' }));
    [['Copies', '1', '6', '@copies'], ['Text', 'Welcome', 'Free ...', '@text'], ['Memory', '128Mi', '256Mi', '@memory']].forEach(function (q, i) { var y = 170 + i * 78; s += part(H.hl(780, y, 404, 66, 12) + '<rect class="sheet" x="780" y="' + y + '" width="404" height="66" rx="12"/>' + tx(800, y + 42, q[0], 25, 'start', 700) + H.val(916, y + 33, q[1], 's', 21) + H.val(1056, y + 33, q[2], 'b', 21), KP({ on: 6, now: ['6' + q[3]], wait: q[3] })); });
    var gm = (216 - 60) / 25, MKS = ''; [[6, '@copies'], [20, '@text'], [22, '@memory']].forEach(function (q) { [96, 824].forEach(function (x) { MKS += part('<g class="own"><rect x="' + (x + 10) + '" y="' + (H.miniY(424, 216, q[0]) - 5) + '" width="340" height="10" rx="4" fill="#BCD2F6"/>' + H.bar(x, H.miniY(424, 216, q[0]), 360, q[0] - 1, gm * 1.3, '#2F6FD8') + '</g>', KP({ on: 6, now: [], wait: q[1] })); }); });
    [['6c6', 'line 6', [5, '@prints', '6@text']], ['20c20', 'line 20', [6, '@text', '6@memory']], ['22c22', 'line 22', [6, '@memory', 7]]].forEach(function (q) { s += part(mo(640, 512, q[0], 36, 'middle', 700, C.BLUE) + tx(640, 556, 'means: ' + q[1], 27, 'middle', 650) + tx(640, 590, 'is different', 27, 'middle', 650), KP({ on: q[2][0], off: q[2][2], now: [], wait: q[2][1] })); });
     s += H.mini(96, 424, 360, 216, 'bookshop-test.yaml', { on: 5, now: ['5@compares'], wait: 0 }) + H.mini(824, 424, 360, 216, 'bookshop-prod.yaml', { on: 5, now: ['5@compares'], wait: 0 }) + MKS + part(H.eq(640, 500, 40), KP({ on: 7, wait: '@equal' })) + H.say(640, 580, '22 lines are equal', 32, { on: 7, wait: '@equal' }, 0, 'middle', 700) + H.say(640, 618, '3 are different', 26, { on: 7, wait: '@other' }, C.BLUE, 'middle', 700);
    s += [[96, '1', 's'], [824, '6', 'b']].map(function (q) { return part(tx(q[0] + 250, H.miniY(424, 216, 6) + 8, 'line 6', 21, 'end', 650, C.MUT) + H.val(q[0] + 262, H.miniY(424, 216, 6), q[1], q[2], 21), KP({ on: 5, off: '6@text', now: [], wait: '@prints' })); }).join('');
    return { s: s, dy: 0 };
  };

  S[7] = function () {
    var s = '', X = [96, 480], W = 368, Y0 = 112, HH = 528, g = (HH - 44 - 16) / 25, ly = function (i) { return H.miniY(Y0, HH, i); }, i, RX = 872, RW = 312, off6 = { off: '6@one' }, o = function (q) { return Object.assign({}, off6, q); };
    var OTH = [6, 9, 12, 16, 17, 20, 22, 24], HIDE = OTH.concat([25]);
    ['bookshop-test.yaml', 'bookshop-prod.yaml'].forEach(function (nm, n) { s += H.mini(X[n], Y0, W, HH, nm, o({ on: 0, now: [] }), { skip: [25] });
      s += part('<rect class="hl" x="' + (X[n] + 10) + '" y="' + (ly(25) - 9) + '" width="' + (W - 20) + '" height="28" rx="7"/>' + mo(X[n] + 24, ly(25) + 12, 'periodSeconds: 2', 22, 'start', 700), KP(o({ on: 1, off: n ? '6@one' : '2@writes', now: n ? ['1@line', '2@forgets'] : ['1@line'], wait: '@line' }))); });
    s += part('<rect class="hl" x="106" y="' + (ly(25) - 9) + '" width="' + (W - 20) + '" height="28" rx="7"/>' + mo(120, ly(25) + 12, 'periodSeconds: 5', 22, 'start', 700, C.BLUE), KP(o({ on: 2, now: ['2@writes'], wait: '@writes' })));
    s += H.duo2(RX, 112, RW, '“Are you ready?”', 'every 2 or 5 seconds?', o({ on: 1, off: 2, now: ['1@often'], wait: '@often' }));
    s += part(H.call(RX + 84, 188, 74) + tx(RX + 176, 197, 'A call', 27, 'start', 700), KP(o({ on: 2, off: 4, now: ['2@calls'], wait: '@calls' }))) + H.say(RX, 288, 'Second file: forgotten', 25, o({ on: 2, off: 4, wait: '@forgets' }), C.BAD, 0, 700);
    s += H.one(RX, 336, RW, 'cluster', 'Both files: correct', o({ on: 3, off: 4, now: ['3@correct'], wait: '@correct' }), { h: 66, z: 24 }) + H.one(RX, 420, RW, 'bookshop', 'Both shops: start', o({ on: 3, off: 4, now: ['3@start'], wait: '@start' }), { h: 66, z: 24 });
    // a year later: nine lines
    OTH.forEach(function (i, j) { [0, 1].forEach(function (n) { s += part('<rect class="own" x="' + (X[n] + 10) + '" y="' + (ly(i) - g * .46) + '" width="' + (W - 20) + '" height="' + g * .92 + '" rx="6" fill="#F6ECD6"/><g class="own">' + H.bar(X[n], ly(i), W, i - 1, g, '#B08A3E', H.LEN[i - 1] + (n ? 5 : 0) - (j % 2 ? 3 : 0)) + '</g>', KP(o({ on: 4, now: [], wait: L(4, '@nine', 0) - 500 + j * 90 }))); }); });
    s += part(tx(RX, 172, '9', 78, 'start', 750, C.SAND) + tx(RX + 62, 172, 'different lines', 28, 'start', 700) + tx(RX, 214, 'after a year (an example)', 24, 'start', 600, C.MUT), KP(o({ on: 4, now: [], wait: '@nine' }))) + part(H.ask(RX + 26, 280, 24, '#2F6FD8') + tx(RX + 66, 290, 'Wanted?', 28, 'start', 700), KP(o({ on: 4, wait: '@want' }))) + part(H.ask(RX + 26, 346, 24, '#B4553F') + tx(RX + 66, 356, 'A mistake?', 28, 'start', 700), KP(o({ on: 4, wait: '@mistakes' }))) + H.say(RX, 440, 'The same line', 27, o({ on: 5, wait: '@same' }), 0, 0, 700) + H.say(RX, 476, 'stands in two places', 27, o({ on: 5, wait: '@two' }), C.BAD, 0, 700) + H.say(RX, 530, 'Nothing keeps them equal', 25, o({ on: 5, wait: '@nothing' }), 0, 0, 650);
    // one place
    s += H.mini(180, 112, 420, 528, 'one file', { on: 6, now: ['6@one'], wait: '@one+200' }, { skip: [6, 20, 22] }) + H.say(640, 250, 'Equal lines:', 32, { on: 6, wait: '@one+200' }, 0, 0, 700) + H.say(640, 292, 'one time, in one place', 32, { on: 6, wait: '@place' }, C.OK, 0, 700) + H.field(640, 380, 440, 170, { on: 6, now: ['6@different'], wait: '@different' }, { dash: 1, s: '#7F93B6' }) + part(H.ask(700, 465, 34, '#2F6FD8') + tx(754, 456, 'The different ones:', 28, 'start', 700) + tx(754, 494, 'where?', 28, 'start', 700), KP({ on: 6, wait: '@different' }));
    return { s: s, dy: 0 };
  };

})();
