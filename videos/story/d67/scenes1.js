/* Steps 2 to 4: a computer that waits costs money, the Pods with an empty team, twelve teams that each do the same job. */
(function () {
  var k = KIT, S = k.S, t = k.work, L = k.when, Z = k.d67, O = Z.O, C = Z.C, tx = Z.tx, mn = Z.mn;

  S[2] = function () {
    var s = '', RX = 616, RW = 568, i;
    s += Z.room(96, 112, 480, 528, 'cloud', 'A cloud company', O(1, '@cloud', { h: 1 }));
    for (i = 0; i < 12; i++) { var x = 122 + i % 3 * 146, y = 176 + Math.floor(i / 3) * 112, mine = i > 2 && i < 6; s += Z.p(Z.rackAt(x, y, 134, 92), O(1, '@many')); if (mine) s += Z.p(Z.R(x - 4, y - 4, 142, 100, 18, 'none', '#4F8AEA', 5) + tx(x + 67, y + 72, 'rented', 21, 'middle', 700, '#1F4FA0'), O(1, '@rent')); }
    s += Z.sheet(RX, 250, RW, 190, k.known('person', RX + 90, 345, 100) + tx(RX + 170, 334, 'You rent some of them', 34, 0, 700) + tx(RX + 170, 382, 'and you pay for each one', 27, 0, 600, C.MUT), O(1, '@rent', { h: 1, off: 2 }));
    // one of them
    s += Z.p(Z.rackAt(RX, 112, 300, 124, 0, 'Computer 1'), O(2, '@one', { off: 6 })) + Z.p(tx(RX + 150, 200, 'Works', 26, 'middle', 650), O(2, '@one', { off: 4 })) + Z.p(tx(RX + 150, 200, 'Waits', 26, 'middle', 650, C.MUT), O(4, '@waits', { off: 5 })) + Z.p(tx(RX + 150, 200, 'Off', 26, 'middle', 650, C.MUT), O(5, '@switches', { off: 6 }));
    s += Z.p(k.known('schedule', RX + 352, 174, 58) + tx(RX + 390, 183, '1 hour', 26, 0, 700), O(2, '@ten', { off: 6 })) + Z.p(Z.coinArt(RX + 520, 174, 36, '10¢'), O(2, '@ten', { off: '5@switches' }));
    s += Z.sheet(RX, 262, RW, 176, Z.ln('M' + (RX + 20) + ',328 H' + (RX + RW - 20), '#E3E7EF', 1.6) + tx(RX + 24, 418, 'Example price', 21, 0, 600, C.MUT), O(3, 0, { off: 6 }));
    [['1 day', '24 x 10 cents', '$2.40', '@day', 304], ['30 days', '30 x $2.40', '$72.00', '@seventy', 370]].forEach(function (q) { s += Z.p('<rect class="hl" x="' + (RX + 10) + '" y="' + (q[4] - 32) + '" width="' + (RW - 20) + '" height="50" rx="9"/>' + tx(RX + 24, q[4], q[0], 26, 0, 700) + tx(RX + 176, q[4], q[1], 25, 0, 600, C.MUT) + tx(RX + RW - 24, q[4], q[2], 30, 'end', 750), O(3, q[3], { off: 6, h: 1 })); });
    // used, or not used
    [['Somebody uses it', 0, '@uses'], ['It only waits', 1, '@waits']].forEach(function (q, i) { var x = RX + i * 292; s += Z.sheet(x, 464, 276, 176, tx(x + 138, 508, q[0], 25, 'middle', 700, i ? C.BADT : INK()) + Z.coinArt(x + 82, 574, 34, '10¢', i ? C.BAD : 0) + tx(x + 128, 583, 'each hour', 24, 0, 650), O(4, q[2], { off: 5, h: 1 }), i ? { c: '#FFF6F3', s: C.BAD } : 0); });
    s += Z.sheet(RX, 464, RW, 176, Z.power(RX + 96, 552, 48, 0) + tx(RX + 176, 540, 'Switched off', 30, 0, 700) + tx(RX + 176, 584, '0 cents for each hour', 26, 0, 650, C.OKT), O(5, '@switches', { off: 6, h: 1 }));
    // the bill
    s += Z.sheet(RX, 112, RW, 528, k.known('cost', RX + 44, 156, 46) + tx(RX + 78, 166, 'The bill', 30, 0, 700) + Z.ln('M' + (RX + 24) + ',478 H' + (RX + RW - 24), INK(), 2), O(6, 0));
    for (i = 0; i < 3; i++) s += Z.p(tx(RX + 28, 258 + i * 74, 'Computer ' + (i + 1), 27, 0, 650) + tx(RX + RW - 28, 258 + i * 74, '$72.00', 28, 'end', 700), O(6, i ? '@adds' : 0)) + Z.p(Z.R(RX + 206, 228 + i * 74, 190, 44, 8, '#FFF3EF', C.BAD, 2, '8 7'), O(6, '@who'));
    s += Z.p(tx(RX + 28, 546, 'All of them', 30, 0, 750) + tx(RX + RW - 28, 546, '$216.00', 38, 'end', 750), O(6, '@adds')) + Z.p(tx(RX + 301, 206, 'Who needs it?', 23, 'middle', 700, C.BADT), O(6, '@who')) + Z.t(RX + 28, 604, 'Example price', O(6, '@adds'), 21, 0, 600, C.MUT);
    return { s: s, dy: 0 };
  };
  function INK() { return '#1F2A44'; }

  var HEAD = 'NAME                            READY   STATUS    RESTARTS   AGE   TEAM', ROWS = ['address-check-dd754ffb4-q8zdh   1/1     Running   0          2s', 'driver-app-58bcfc8b45-5ngfl     1/1     Running   0          2s    drivers', 'parcel-track-84ff96bd4b-dvm82   1/1     Running   0          2s    tracking', 'parcel-track-84ff96bd4b-xkrg9   1/1     Running   0          2s    tracking', 'pickup-time-7d55f78c9-skvhd     1/1     Running   0          2s', 'price-list-d9fbc7b56-6mpn9      1/1     Running   0          1s', 'route-plan-557f486b4c-xtsgp     1/1     Running   0          1s'];

  S[3] = function () {
    k.dir = 'cargobird'; var s = '', T = Z.term(96, 112, 1088, 366, 'Terminal of Olivia', O(4, '@asks')), CX = 460, i;
    s += Z.face('olivia', 250, 540, 4.2, O(1, '@olivia', { off: '4@asks', h: 1 }));
    s += Z.sheet(CX, 112, 724, 110, k.known('cargobird', CX + 66, 167, 76) + tx(CX + 124, 160, 'Cargobird', 32, 0, 750) + tx(CX + 124, 196, 'A parcel company', 25, 0, 600, C.MUT), O(1, '@cargobird', { off: '4@asks', h: 1 }));
    // the cluster
    s += Z.room(CX, 250, 724, 390, 'cluster', 'Cluster: servers that work as one', O(2, '@cluster', { off: 3, h: 1 }));
    for (i = 0; i < 3; i++) s += Z.p(Z.rackAt(CX + 24 + i * 230, 320, 216, 290), O(2, '@servers', { off: 3 })) + ['app', 'app', 'app'].map(function (q, j) { return Z.p(k.known('pod', CX + 78 + i * 230, 402 + j * 66, 46) + tx(CX + 112 + i * 230, 411 + j * 66, 'An app', 24, 0, 650), O(2, '@cluster+' + (200 + j * 80), { off: 3 })); }).join('');
    // the small one
    s += Z.p(Z.R(CX + 20, 250, 684, 350, 20, '#33456B') + Z.R(CX + 34, 264, 656, 322, 10, '#F4F7FC') + '<path class="own" d="M' + (CX - 10) + ',606 h744 l-24,30 h-696 z" fill="#8896AE"/>' + k.known('cluster', CX + 66, 296, 36) + tx(CX + 94, 305, 'Practice cluster', 25, 0, 700), O(3, '@practice', { off: '4@asks' }));
    Z.APPS.forEach(function (q, j) { var x = CX + 52 + j % 2 * 318, y = 334 + Math.floor(j / 2) * 82; s += Z.p('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="314" height="78" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="302" height="66" rx="12"/>' + k.known('pod', x + 36, y + 33, 42) + mn(x + 68, y + 41, q[0], 23, 0, 700), O(3, '@six', { off: '4@asks', n: [] })); });
    // the list
    s += T.s + T.typ('ty3', 0, '$ kubectl get pods -n cargo -L team', O(4, '@asks', { n: ['5@small', '6@option'] }), L(4, '@asks', 0) + 260, 44) + T.l(1, HEAD, O(7, 0)) + ROWS.map(function (q, j) { var m = /(drivers|tracking)$/.exec(q); return m ? T.l(j + 2, q, O(7, '@seven', { off: '7@have', n: m[0] === 'tracking' ? ['7@copies'] : [] })) + T.l(j + 2, q.replace(m[0], Z.gd(m[0])), O(7, '@have')) : T.l(j + 2, q, O(7, '@seven')); }).join('');
    var LX = 120 + 12 * (11 + 28); s += k.ring(LX - 12 * 9 + 1, T.y(0) - 14, 12 * 8 - 2, 28, 5, O(5, '@small', { off: 6 })) + k.ring(LX + 1, T.y(0) - 14, 12 * 7 - 2, 28, 5, O(6, '@option', { off: 7 }));
    s += k.ring(120 + 12 * 67 - 2, T.y(1) - 15, 12 * 8 + 6, 32 * 8 - 2, 7, O(7, '@have', { off: 8 }));
    [0, 4, 5, 6].forEach(function (j) { s += Z.p(Z.R(120 + 12 * 67 - 4, T.y(j + 2) - 13, 12 * 8 + 10, 26, 6, 'none', '#FF9C8E', 2.4, '7 6'), O(8, '@empty')); });
    s += k.duoI('pod', 96, 512, 520, 'A Pod', 'One copy of an app that runs', O(4, '@pod', { h: 1, off: 7 }), {}, O(4, '@copy', { off: 7 })) + k.duoI('cluster', 640, 512, 544, 'The small n', 'The namespace: a folder in the cluster', O(5, '@small', { h: 1, off: 6 }), {}, O(5, '@folder', { off: 6 })) + k.duoI('person', 640, 512, 544, 'The big L', 'One more column: the team', O(6, '@option', { h: 1, off: 7 }), {}, O(6, '@column', { off: 7 }));
    s += Z.sheet(96, 512, 532, 110, tx(140, 582, '3', 56, 'middle', 750, C.OKT) + tx(186, 577, 'Pods have a team', 28, 0, 700), O(7, '@three', { h: 1 })) + Z.sheet(652, 512, 532, 110, tx(696, 582, '4', 56, 'middle', 750, C.BADT) + tx(742, 560, 'Pods have an empty field', 26, 0, 700) + tx(742, 595, 'Whose are they?', 25, 0, 650, C.BADT), O(8, '@four', { h: 1 }));
    return k.typed({ s: s, dy: 0 }, 8);
  };

  S[4] = function () {
    var s = '', i, W = 172, H = 118, X = function (i) { return 96 + i % 4 * 184; }, Y = function (i) { return 160 + Math.floor(i / 4) * 162; }, RX = 860;
    for (i = 0; i < 12; i++) { var x = X(i), y = Y(i), g = Z.TEAMS[i][0], c = Z.COL[g] || '#6F7F9C';
      s += Z.sheet(x, y, W, H, k.known('person', x + 28, y + 28, 36, { c: c }) + tx(x + 52, y + 36, g, 21, 0, 700), O(2, 40 * i + 0 ? '@twelve+' + 50 * i : '@twelve', { off: 6 })) + Z.p(k.known('source', x + W / 2, y + 82, 46), O(2, '@services', { off: '5@alone' }));
      s += Z.p(Z.F4.map(function (q, j) { return k.known(q[0], x + 28 + j * 38.6, y + 84, 32); }).join(''), O(5, '@alone+' + i * 60, { off: 6 }));
      s += Z.sheet(x, y, W, H, k.known('person', x + 28, y + 28, 36, { c: c }) + tx(x + 52, y + 36, g, 21, 0, 700), O(7, 0)); }
    s += Z.t(96, 136, 'Twelve teams', O(2, '@twelve', { off: 6 }), 25, 0, 700);
    s += Z.sheet(250, 250, 780, 170, k.known('person', 330, 335, 90) + tx(406, 322, 'How does this happen?', 38, 0, 700) + tx(406, 372, 'Nobody does it on purpose', 29, 0, 600, C.MUT), O(1, 0, { off: 2 }));
    s += Z.t(RX, 136, 'One service needs', O(3, '@needs', { off: 6 }), 25, 0, 700) + Z.four(RX, 160, 324, '....', [O(3, '@image', { h: 1, off: 6 }), O(4, '@checks', { h: 1, off: 6 }), O(4, '@files', { h: 1, off: 6 }), O(4, '@name', { h: 1, off: 6 })], { H: 82 });
    s += Z.p(tx(RX, 548, '12 times', 46, 0, 750, C.SANDT || '#7A5215') + tx(RX, 592, 'the same job', 28, 0, 650), O(5, '@twelve', { off: 6 }));
    // two of them
    [['One team', 'nyyn', '@good', 'tom', 'yyyn'], ['Another team', 0, '@another', 'grace', 'ynyy']].forEach(function (q, i) { var x = 96 + i * 556; s += Z.sheet(x, 112, 532, 528, tx(x + 28, 160, q[0], 30, 0, 700), O(6, i ? '@another' : 0, { off: 7 })) + Z.p(k.halo(x + 104, 560, 60, 26) + k.draw('Figure', x + 104, 560, 3.6, Object.assign({ pose: 'stand' }, Z.WHO[q[3]][1])), O(6, i ? '@another' : 0, { off: 7 })) + Z.four(x + 200, 204, 308, q[4], O(6, q[2], { off: 7 }), { H: 96 }); });
    // the rule falls on each desk
    var ok = [0, 4, 6]; for (i = 0; i < 12; i++) { s += Z.p('<g id="r4-' + i + '">' + Z.R(X(i) + 9, Y(i) + 54, 118, 54, 6, '#FFFDF6', '#B07C3A', 2) + tx(X(i) + 68, Y(i) + 88, 'team name?', 20, 'middle', 650, '#7A5215') + '</g>', O(7, '@rule')) + Z.p(ok.indexOf(i) > -1 ? k.tick(X(i) + W - 22, Y(i) + 81) : k.xmark(X(i) + W - 22, Y(i) + 81), O(7, '@forget')); }
    s += Z.sheet(RX, 160, 324, 206, k.known('document', RX + 52, 214, 60, { c: '#B07C3A' }) + tx(RX + 96, 223, 'Rule for all', 29, 0, 700) + tx(RX + 26, 292, 'Write your', 28, 0, 650) + tx(RX + 26, 330, 'team name', 28, 0, 650), O(7, '@rule', { h: 1 })) + Z.sheet(RX, 392, 324, 210, tx(RX + 26, 450, 'More work,', 30, 0, 700) + tx(RX + 26, 494, 'so tired people', 27, 0, 650) + tx(RX + 26, 532, 'forget it', 27, 0, 650, C.BADT), O(7, '@more', { h: 1 }));
    return { s: s, dy: 0, go: Z.each(7, function (n, mv) { if (n !== 7) return; for (var i = 0; i < 12; i++) { var a = L(7, '@rule', 0) + i * 40; Z.go('r4-' + i, mv, [[0, [0, -40], 0], [a, [0, -40], 0], [a + 300, [0, 0], 1]]); } }) };
  };
})();
