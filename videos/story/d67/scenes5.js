/* Steps 20 to 25: the cost of one Pod, the sum of each team, showback, the empty part, tags, a machine with no owner. */
(function () {
  var k = KIT, S = k.S, t = k.work, L = k.when, Z = k.d67, O = Z.O, C = Z.C, tx = Z.tx, mn = Z.mn, INK = '#1F2A44', X0 = 96, W0 = 1088, F = W0 / 10;
  var two = function (v) { return v.toFixed(2); };

  S[20] = function () {
    var s = '', i, BY = 336, BH = 104;
    s += Z.p(Z.rackAt(96, 150, 640, 300, 0, 'Server'), O(1, 0, { off: 2 })) + Z.p(tx(416, 336, '$400', 84, 'middle', 750) + tx(416, 392, 'for one month', 28, 'middle', 650), O(1, '@server', { off: 2 })) + Z.t(416, 500, 'Example price', O(1, '@server', { off: 2 }), 23, 'middle', 600, C.MUT);
    s += Z.sheet(800, 196, 384, 200, k.known('pod', 870, 296, 92) + tx(936, 286, 'A Pod', 32, 0, 700) + tx(936, 330, 'no price', 28, 0, 700, C.BADT), O(1, '@pod', { off: 2, h: 1 }));
    // the ten processors
    s += Z.p(k.known('node', 122, 142, 48) + tx(158, 151, '1 server, 10 processors', 27, 0, 700), O(2, '@server')) + Z.p(tx(1184, 151, '$400 a month', 27, 'end', 700), O(2, '@four')) + Z.t(1184, 184, 'Example price', O(2, '@four'), 21, 'end', 600, C.MUT);
    s += Z.srv(X0, BY, W0, BH, O(2, '@ten')); for (i = 0; i < 10; i++) s += Z.p(k.known('cpu', X0 + F * (i + .5), BY + BH / 2, 42, { state: 'off' }), O(2, '@ten', i ? {} : { off: '3@one' })) + Z.t(X0 + F * (i + .5), BY + BH + 36, '$40', O(2, '@forty+' + i * 50), 25, 'middle', 700);
    // one Pod
    s += Z.p('<g id="p20">' + k.podOpen(96, 186, 330, 116, 'address-check', {}) + Z.R(112, 246, 298, 44, 8, '#fff', '#4F7DB8', 1.8) + '</g>', O(3, '@pod', { n: ['3@request'] })) + Z.p(tx(128, 276, 'Request: 0.5', 25, 0, 700), O(3, '@half')) + Z.p(k.known('schedule', 392, 214, 34, { state: 'off' }) + tx(446, 252, 'The app sleeps', 26, 0, 700, C.MUT), O(5, '@sleeps', { off: 6 }));
    s += Z.fill(X0, BY, W0, BH, 0, .5, Z.COL.addresses, O(3, '@half')) + Z.p(Z.lock(X0 + F * .25, BY + BH / 2 - 2, 1.7, '#fff'), O(4, '@keeps'));
    s += Z.p(Z.R(500, 196, 250, 92, 13, '#F4F7FC', '#8DA3C4', 2) + k.known('pod', 540, 242, 44, { state: 'off' }) + tx(574, 251, 'Another Pod', 25, 0, 700), O(4, '@another', { off: 5 })) + Z.p(Z.ln('M510,292 C470,330 300,310 ' + (X0 + F * .5 + 14) + ',' + (BY + 40), C.BAD, 4, '9 8'), O(4, '@another', { off: 5 })) + Z.word(850, 242, 'Not for you', '', O(4, '@another', { off: 5 }), 26);
    s += Z.word(900, 242, 'Reserved: this costs', '', O(5, '@reserved#2', { off: 6, h: 1 }), 30);
    s += Z.sheet(500, 196, 684, 106, tx(842, 268, '0.5 x $40 = <tspan fill="' + C.OKT + '">$20</tspan> a month', 44, 'middle', 750), O(6, '@one', { h: 1 }));
    s = Z.g('u20', s);
    s += Z.p(Z.R(X0, 532, W0, 64, 12, '#E6EAF1', '#9AA5B8', 2) + k.known('memory', X0 + 40, 564, 42, { state: 'off' }) + tx(X0 + 74, 573, 'The memory of the server', 25, 0, 700, C.MUT), O(7, '@memory')) + Z.t(X0 + W0 - 24, 573, 'not in this sum', O(7, '@only'), 25, 'end', 700, C.MUT);
    return { s: s, dy: 0, go: Z.each(7, function (n, mv) { if (mv && n === 7) Z.go('u20', mv, [[0, [0, 60]], [500, [0, 0]]]); else k.fly('u20', false, [[0, [0, n > 1 && n < 7 ? 60 : 0], 1]]); var a = L(3, '@pod', 0); if (n === 3) Z.go('p20', mv, [[0, [0, -40], 0], [a, [0, -40], 0], [a + 400, [0, 0], 1]]); else k.fly('p20', false, [[0, [0, 0], 1]]); }) };
  };

  // the nine Pods: [team, request]
  var PODS = [['addresses', .5], ['drivers', .25], ['print', .1], ['print', .1], ['tracking', .2], ['tracking', .2], ['pickup', .3], ['prices', .15], ['routes', 1]];
  S[21] = function () {
    k.dir = 'cargobird'; var s = '', CW = 144, CX = function (i) { return 96 + i * 157.3; }, BY = 452, seen = {}, pos = [], order = Z.LST.map(function (q) { return q[0]; }), T = Z.term(96, 120, 690, 440, 'Terminal of Olivia', O(3, 0)), RX = 816, RW = 368;
    PODS.forEach(function (q, i) { var c = order.indexOf(q[0]), n = seen[q[0]] = (seen[q[0]] || 0) + 1, x = CX(c), y = BY - n * 92; pos.push([96 + i % 5 * 222 - x, 130 + Math.floor(i / 5) * 108 - y]);
      s += Z.p('<g id="d21-' + i + '">' + Z.R(x, y, CW, 82, 12, '#fff', Z.COL[q[0]], 2.4) + Z.R(x, y, CW, 30, 12, Z.COL[q[0]]) + Z.R(x, y + 16, CW, 16, 0, Z.COL[q[0]]) + '<text class="onb" x="' + (x + CW / 2) + '" y="' + (y + 24) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + q[0] + '</text>' + tx(x + CW / 2, y + 67, two(q[1]), 28, 'middle', 750) + '</g>', O(1, 0, { off: 3 })); });
    Z.LST.forEach(function (q, i) { s += Z.p(Z.ln('M' + CX(i) + ',' + (BY + 4) + ' h' + CW, '#8896AE', 4) + tx(CX(i) + CW / 2, BY + 40, q[0], 23, 'middle', 700), O(1, '@pile', { off: 3 })) + Z.t(CX(i) + CW / 2, BY + 90, two(q[1]), O(2, '@adds+' + i * 60, { off: 3 }), 30, 'middle', 750) + Z.t(CX(i) + CW / 2, BY + 172, '$' + q[2], O(2, '@forty+' + i * 50, { off: 3 }), 34, 'middle', 750, C.OKT); });
    s += Z.p(Z.R(96, BY + 104, W0, 34, 8, '#E6EFFC') + tx(640, BY + 129, 'x $40', 24, 'middle', 700), O(2, '@multiplies', { off: 3 })) + Z.t(640, 112, 'Request of each Pod, in processors', O(1, 0, { off: 3 }), 23, 'middle', 650, C.MUT);
    // the command
    s += T.s + T.typ('ty21a', 0, '$ kubectl get pods -n cargo -o json \\', O(3, 0), 200, 44) + T.typ('ty21b', 1, '    | jq -r -f cost.jq', O(3, 0), 200 + 36 * 44 + 60, 44);
    ['TEAM        PROCESSORS  DOLLARS', 'routes      1.00        40.00', 'addresses   0.50        20.00', 'tracking    0.40        16.00', 'pickup      0.30        12.00', 'drivers     0.25        10.00', 'print       0.20        8.00', 'prices      0.15        6.00', 'all         2.80        112.00'].forEach(function (q, j) { s += T.l(j + 2, q, O(4, j ? '@seven+' + j * 60 : 0, { n: j === 1 ? ['5@routes'] : j === 6 ? ['6@print'] : j === 8 ? ['7@all'] : [] })); });
    s += k.duoI('pod', RX, 130, RW, 'kubectl', 'reads the Pods', O(3, '@kubectl', { off: 5, h: 1 }), {}, O(3, '@reads', { off: 5 })) + k.duoI('cost', RX, 250, RW, 'jq', 'does the sums', O(3, '@jq', { off: 5, h: 1 }), {}, O(3, '@does', { off: 5 })) + Z.p(tx(RX + RW / 2, 450, '7 teams, 7 rows', 32, 'middle', 750), O(4, '@rows', { off: 5 }));
    var sum = function (n, team, w, rows, dol) { var h = 130 + rows.length * 48; return Z.sheet(RX, 150, RW, h, Z.R(RX, 150, RW, 58, 14, Z.COL[team] || '#46536C') + Z.R(RX, 190, RW, 20, 0, Z.COL[team] || '#46536C') + '<text class="onb" x="' + (RX + 24) + '" y="188" style="font-size:27px;font-weight:700;fill:#fff">' + (team || 'All teams') + '</text>' + rows.map(function (q, j) { return tx(RX + 24, 250 + j * 48, q[0], 24, 0, 600, C.MUT) + tx(RX + RW - 24, 250 + j * 48, q[1], 27, 'end', 700); }).join(''), O(n, w, { off: n + 1 })) + Z.p(tx(RX + RW - 24, 250 + rows.length * 48 + 4, dol, 40, 'end', 750, C.OKT), O(n, n === 7 ? '@hundred' : n === 6 ? '@eight' : '@forty', { off: n + 1 })); };
    s += sum(5, 'routes', '@routes', [['Reserved', '1.00'], ['One processor', '$40']], '$40') + sum(6, 'print', '@print', [['Pod 1', '0.10'], ['Pod 2', '0.10'], ['Sum', '0.20'], ['x', '$40']], '$8') + sum(7, '', '@all', [['Reserved', '2.80'], ['x', '$40']], '$112');
    s += Z.t(RX + RW / 2, 540, 'Example price', O(5, 0), 22, 'middle', 600, C.MUT);
    return k.typed({ s: s, dy: 0, go: Z.each(7, function (n, mv) { var a = L(1, '@go', 0); PODS.forEach(function (q, i) { if (n === 1) Z.go('d21-' + i, mv, [[0, pos[i]], [a + i * 60, pos[i]], [a + i * 60 + 700, [0, 0]]]); else k.fly('d21-' + i, false, [[0, n < 1 ? pos[i] : [0, 0], 1]]); }); }) }, 7);
  };

  S[22] = function () {
    var s = '', LX = 96, LW = 520, H = 68, RX = 660, RW = 524;
    s += Z.sheet(LX, 112, LW, 528, tx(LX + 24, 154, 'Dollars for one month', 24, 0, 700) + tx(LX + LW - 20, 154, 'Example price', 20, 'end', 600, C.MUT), O(0, 0, { n: ['1@list'] }));
    Z.LST.forEach(function (q, i) { var y = 180 + i * 64; s += Z.p('<rect class="hl" x="' + (LX + 10) + '" y="' + y + '" width="' + (LW - 20) + '" height="56" rx="9"/>' + tx(LX + 24, y + 37, q[0], 24, 0, 700) + Z.R(LX + 166, y + 12, 260 * q[2] / 40, 32, 6, k.twoTone(Z.COL[q[0]])) + tx(LX + 178 + 260 * q[2] / 40, y + 37, '$' + q[2], 25, 0, 750), O(0, 0, { n: i ? [] : ['1@routes', '3@routes'] })); });
    // she alone
    s += Z.p(k.draw('Figure', 800, 580, 4.2, Object.assign({ pose: 'stand' }, k.CAST.Olivia)) + k.label(800, 622, 'Olivia'), O(1, 0, { off: 2 })) + Z.sheet(910, 230, 274, 180, tx(934, 286, 'routes:', 28, 0, 700) + tx(934, 330, 'one full', 28, 0, 650) + tx(934, 370, 'processor?', 28, 0, 650), O(1, '@cannot', { off: 2 })) + Z.ask(1140, 270, 24, O(1, '@cannot', { off: 2 }), C.SAND);
    // each team gets its row
    Z.LST.forEach(function (q, i) { var x = RX + i % 2 * 270, y = 112 + Math.floor(i / 2) * 134; s += Z.p('<g id="s22-' + i + '">' + Z.R(x, y, 254, 116, 12, '#fff', Z.COL[q[0]], 2.4) + k.known('person', x + 36, y + 38, 44, { c: Z.COL[q[0]] }) + tx(x + 68, y + 47, 'Team ' + q[0], 22, 0, 700) + tx(x + 24, y + 98, '$' + q[2], 32, 0, 750) + tx(x + 234, y + 97, 'each week', 20, 'end', 600, C.MUT) + '</g>', O(2, '@each', { off: 3 })); });
    // routes looks at its row
    s += Z.p(k.draw('Figure', 740, 586, 3.5, Object.assign({ pose: 'stand' }, k.CAST.Max)) + k.label(740, 624, 'Team routes'), O(3, 0, { off: 4 })) + Z.sheet(850, 190, 334, 130, k.known('person', 896, 236, 46, { c: Z.COL.routes }) + tx(930, 245, 'routes', 27, 0, 700) + tx(1160, 262, '$40', 50, 'end', 750), O(3, '@forty', { off: 4 })) + Z.p(tx(850, 390, 'Do we need', 34, 0, 700) + tx(850, 434, 'all of this?', 34, 0, 700), O(3, '@need', { off: 4 }));
    // the request and the use
    var CY = function (v) { return 560 - v * 300; }, use = 'M720,' + CY(.2) + ' L770,' + CY(.26) + ' L820,' + CY(.22) + ' L870,' + CY(.31) + ' L920,' + CY(.24) + ' L970,' + CY(.29) + ' L1020,' + CY(.35) + ' L1070,' + CY(.27) + ' L1120,' + CY(.3) + ' L1160,' + CY(.25);
    s += Z.sheet(RX, 112, RW, 528, tx(RX + 24, 154, 'routes: processors', 25, 0, 700) + tx(RX + RW - 24, 154, 'Example', 21, 'end', 600, C.MUT) + Z.ln('M720,200 V560 H1164', '#8896AE', 2.4) + [0, .5, 1].map(function (v) { return tx(708, CY(v) + 8, v === .5 ? '0.5' : v, 21, 'end', 600, C.MUT); }).join('') + tx(942, 604, 'one week', 22, 'middle', 600, C.MUT), O(4, 0, { off: 5 }));
    s += Z.p(Z.ln('M720,' + CY(1) + ' H1160', C.SAND, 5) + tx(728, CY(1) - 14, 'Request: 1.0', 24, 0, 700, '#7A5215'), O(4, '@request', { off: 5 })) + Z.p(Z.ln(use, '#3F74C4', 4.5) + tx(728, CY(.3) + 72, 'Real use', 24, 0, 700, '#1F4FA0'), O(4, '@use', { off: 5 })) + Z.p(Z.ln('M720,' + CY(.5) + ' H1160', C.OK, 5, '12 9') + tx(1160, CY(.5) - 14, 'New request: 0.5', 24, 'end', 700, C.OKT), O(4, '@lower', { off: 5 }));
    s += Z.sheet(RX, 170, RW, 200, tx(RX + 30, 250, 'Showback', 58, 0, 750, '#1F4FA0') + tx(RX + 30, 304, 'You show each team the cost', 27, 0, 650) + tx(RX + 30, 340, 'of what it uses', 27, 0, 650), O(5, '@showback', { h: 1 }));
    // one purse
    s += Z.sheet(RX, 400, RW, 200, k.known('cost', RX + 96, 500, 116) + tx(RX + 180, 484, 'One budget', 34, 0, 750) + tx(RX + 180, 530, 'No team pays', 27, 0, 650) + tx(RX + 180, 566, 'from its own purse', 27, 0, 650), O(6, '@purse', { n: ['6@budget'] }));
    return { s: s, dy: 0, go: Z.each(6, function (n, mv) { var a = L(2, '@each', 0); Z.LST.forEach(function (q, i) { var x = RX + i % 2 * 270, y = 112 + Math.floor(i / 2) * 134, st = [LX + 40 - x, 174 + i * 64 - y]; if (n === 2) Z.go('s22-' + i, mv, [[0, st, 0], [a + i * 90, st, 0], [a + i * 90 + 120, st, 1], [a + i * 90 + 800, [0, 0], 1]]); else k.fly('s22-' + i, false, [[0, [0, 0], 1]]); }); }) };
  };

  S[23] = function () {
    var s = '', BY = 220, BH = 130, at = 0, mid = function (a, b) { return X0 + F * (a + b) / 2; };
    s += Z.p(k.known('node', 122, 156, 50) + tx(160, 166, 'The server: 10 processors', 28, 0, 700), O(0, 0)) + Z.p(tx(1184, 168, '$400', 44, 'end', 750), O(1, '@four', { h: 1 })) + Z.t(1060, 166, 'Example price', O(1, '@four'), 21, 'end', 600, C.MUT) + Z.srv(X0, BY, W0, BH, O(0, 0));
    Z.LST.forEach(function (q, i) { s += Z.fill(X0, BY, W0, BH, at, at + q[1], Z.COL[q[0]], O(2, '@teams+' + i * 70)); at += q[1]; });
    var lab = function (a, b, c, n, dol, w1, w2, o1, o2) { var x = mid(a, b); return Z.p(Z.ln('M' + (X0 + F * a + 5) + ',' + (BY + BH + 12) + ' v10 H' + (X0 + F * b - 5) + ' v-10', c, 4) + n.map(function (q, j) { return tx(x, BY + BH + 56 + j * 28, q, 23, 'middle', 700); }).join(''), o1) + Z.t(x, BY + BH + 126, dol, o2, 38, 'middle', 750, c); };
    s += lab(0, 2.8, '#1F4FA0', ['The teams'], '$112', 0, 0, O(2, '@teams'), O(2, '@hundred')) + Z.t(mid(3.95, 10), BY + BH / 2 + 14, 'Where is the rest?', O(2, '@where', { off: 3 }), 36, 'middle', 700, C.MUT);
    s += Z.fill(X0, BY, W0, BH, 2.8, 3.95, '#8794AE', O(3, '@kubernetes')) + lab(2.8, 3.95, '#5B6B85', ['Kubernetes', 'and its tools'], '$46', 0, 0, O(3, '@kubernetes'), O(3, '@forty'));
    s += Z.p(Z.R(X0 + F * 3.95 + 5, BY + 5, F * 6.05 - 10, BH - 10, 8, 'none', C.SAND, 3.4, '12 9'), O(4, 0)) + lab(3.95, 10, '#7A5215', ['Nobody reserved it'], '$242', 0, 0, O(4, '@nobody'), O(4, 0)) + Z.t(mid(3.95, 10), BY + BH / 2 + 13, 'Empty: 6.05 processors', O(4, '@left', { off: 5 }), 30, 'middle', 700, '#7A5215');
    s += Z.p(tx(mid(3.95, 10), BY + BH / 2 + 18, 'Idle cost', 52, 'middle', 750, '#7A5215'), O(5, '@idle', { off: '6@crowd' }));
    s = Z.g('u23', s) + Z.sheet(530, 520, 654, 104, tx(857, 583, 'Idle cost: the price of the empty part', 29, 'middle', 700), O(5, '@price', { off: 6, h: 1 }));
    // a new copy
    s += Z.p('<g id="n23">' + Z.R(X0 + F * 3.95 + 12, BY + 10, F - 20, BH - 20, 8, '#DDF0E3', C.OK, 2.6) + k.known('pod', X0 + F * 4.45 + 2, BY + 48, 44, { state: 'new' }) + tx(X0 + F * 4.45 + 2, BY + 104, 'new', 22, 'middle', 700, C.OKT) + '</g>', O(6, '@new')) + Z.p([0, 1, 2, 3, 4].map(function (j) { return k.draw('Figure', 570 + j * 52, 624, 1.35, Object.assign({ pose: 'stand' }, [k.CAST.Alice, k.CAST.Jack, k.CAST.Grace, k.CAST.Tom, k.CAST.Kate][j])); }).join('') + tx(850, 562, 'A crowd comes:', 27, 0, 700) + tx(850, 602, 'a place is free at once', 27, 0, 700, C.OKT), O(6, '@crowd', { off: 7 }));
    s += Z.word(700, 562, 'Too much is waste', 'bad', O(7, '@waste'), 28) + Z.p(k.draw('Figure', 900, 636, 1.5, Object.assign({ pose: 'stand' }, k.CAST.Olivia)) + tx(944, 556, 'Owner:', 25, 0, 600, C.MUT) + tx(944, 594, 'platform team', 32, 0, 750, C.OKT), O(7, '@platform'));
    return { s: s, dy: 0, go: Z.each(7, function (n, mv) { if (mv && n === 5) Z.go('u23', mv, [[0, [0, 60]], [500, [0, 0]]]); else k.fly('u23', false, [[0, [0, n < 5 ? 60 : 0], 1]]); var a = L(6, '@new', 0); if (n === 6) Z.go('n23', mv, [[0, [0, -110], 0], [a, [0, -110], 0], [a + 150, [0, -110], 1], [a + 700, [0, 0], 1]]); else k.fly('n23', false, [[0, [0, 0], 1]]); }) };
  };

  S[24] = function () {
    var s = '', LX = 96, LW = 560, RX = 700, RW = 484, R4 = [['cluster', 'Cluster', '@cluster'], ['database', 'Databases', '@databases'], ['disk', 'Storage', '@storage'], ['node', 'Test machines', '@test']], YY = function (i) { return 172 + i * 116; };
    s += Z.sheet(LX, 112, LW, 528, k.known('cost', LX + 38, 142, 40) + tx(LX + 68, 151, 'The bill of Henry', 26, 0, 700), O(0, 0, { n: ['1@bill'] }));
    R4.forEach(function (q, i) { s += Z.p('<rect class="hl" x="' + (LX + 14) + '" y="' + (YY(i) - 6) + '" width="' + (LW - 28) + '" height="112" rx="14"/>' + Z.R(LX + 20, YY(i), LW - 40, 100, 12, i ? '#F4F7FC' : '#EEF4FF', i ? '#8DA3C4' : C.POD, 2) + k.known(q[0], LX + 62, YY(i) + 50, 54) + tx(LX + 100, YY(i) + 59, q[1], 27, 0, 700), O(1, q[2], { h: !i })); });
    s += Z.sheet(RX, 172, RW, 150, tx(RX + 28, 232, 'The cluster:', 30, 0, 700) + tx(RX + 28, 280, 'only one part of the bill', 28, 0, 650), O(1, '@cluster', { off: 2 }));
    s += Z.p(Z.tagArt(LX + 330, YY(0) + 50, 'team', 'ok', 21) + Z.tagArt(LX + 452, YY(0) + 50, 'team', 'ok', 21), O(2, '@label'));
    s += Z.sheet(RX, 150, RW, 170, k.known('cluster', RX + 58, 214, 70) + tx(RX + 108, 206, 'A label', 30, 0, 750) + tx(RX + 108, 246, 'only in Kubernetes', 26, 0, 650) + tx(RX + 28, 296, 'It does not reach the rest', 25, 0, 650, C.BADT), O(2, '@label', { off: 3 }));
    // the tag
    s += Z.sheet(RX, 150, RW, 170, k.known('cloud', RX + 58, 214, 70) + tx(RX + 108, 210, 'A tag', 38, 0, 750, '#7A5215') + tx(RX + 108, 252, 'a note on a rented thing', 26, 0, 650) + tx(RX + 28, 298, 'Same idea, another name', 24, 0, 600, C.MUT), O(3, '@tag', { h: 1, off: 6 })) + Z.p(Z.R(LX + 286, YY(1) + 26, 236, 48, 6, '#FBF0DC', C.SAND, 2.2) + mn(LX + 404, YY(1) + 58, 'team=tracking', 21, 'middle', 700, '#7A5215'), O(3, '@note'));
    s += Z.p(Z.R(LX + 20, YY(3), LW - 40, 100, 12, '#FBE4DC', C.BAD, 2.6) + k.known('node', LX + 62, YY(3) + 50, 54, { state: 'dead' }) + tx(LX + 100, YY(3) + 43, 'Test system', 27, 0, 700, C.BADT) + tx(LX + 100, YY(3) + 77, '$9,000', 26, 0, 750, C.BADT) + Z.R(LX + 330, YY(3) + 26, 192, 48, 6, '#fff', C.BAD, 2.2, '8 7') + tx(LX + 426, YY(3) + 58, 'no tag', 23, 'middle', 700, C.BADT), O(4, '@forgotten'));
    s += Z.sheet(RX, 350, RW, 150, k.known('node', RX + 58, 425, 70, { state: 'dead' }) + tx(RX + 108, 416, 'No tag, no owner:', 28, 0, 700) + tx(RX + 108, 458, 'nobody could see it', 27, 0, 650, C.BADT), O(4, '@no', { off: 5 }), { c: '#FFF6F3', s: C.BAD });
    // the switch
    s += Z.sheet(RX, 350, RW, 220, k.known('settings', RX + 50, 398, 54) + tx(RX + 90, 407, 'AWS: billing settings', 27, 0, 700) + tx(RX + 28, 472, 'Cost allocation tags', 26, 0, 650) + Z.power(RX + 420, 464, 34, 1) + tx(RX + 28, 536, 'On the bill: up to 24 hours later', 24, 0, 650, C.MUT), O(5, '@aws', { h: 1, off: 6 }));
    // one list
    s += Z.sheet(RX, 150, RW, 310, k.known('person', RX + 50, 200, 54, { c: Z.COL.tracking }) + tx(RX + 90, 210, 'Team tracking', 30, 0, 750) + Z.R(RX + 24, 254, RW - 48, 66, 10, '#EEF4FF', C.POD, 2) + tx(RX + 46, 296, 'Cluster', 26, 0, 700) + mn(RX + RW - 44, 295, 'team: tracking', 20, 'end', 700, C.OKT) + Z.R(RX + 24, 336, RW - 48, 66, 10, '#FBF0DC', C.SAND, 2) + tx(RX + 46, 378, 'Cloud', 26, 0, 700) + mn(RX + RW - 44, 377, 'team=tracking', 20, 'end', 700, '#7A5215'), O(6, '@same', { h: 1 })) + Z.p(k.tick(RX + 40, 510) + tx(RX + 70, 520, 'One list, the full cost', 32, 0, 750, C.OKT), O(6, '@full'));
    return { s: s, dy: 0 };
  };

  S[25] = function () {
    var s = '', i, RX = 650, RW = 534;
    s += Z.p(Z.rackAt(96, 130, 470, 210, 0, 'Machine'), O(1, 0, { off: '6@deletes' })) + Z.p(Z.R(150, 210, 362, 88, 10, '#FFF3EF', C.BAD, 2.4, '9 7') + tx(331, 264, 'Team: none', 30, 'middle', 700, C.BADT), O(1, '@no', { off: '3@switches' })) + Z.p('<circle class="own" cx="524" cy="154" r="11" fill="#AEB8CB"/>' + Z.power(230, 254, 40, 0) + tx(296, 265, 'Off', 34, 0, 750), O(3, '@switches', { off: '6@deletes' }));
    s += Z.hole(96, 130, 470, 210, 'Deleted', O(6, '@deletes'));
    s += Z.p(Z.ln('M331,344 V398', '#8896AE', 5), O(1, 0, { off: '6@deletes' })) + Z.sheet(196, 400, 270, 110, k.known('disk', 250, 455, 64) + tx(296, 465, 'Its disk', 28, 0, 700), O(1, 0, { off: '6@deletes', n: ['3@disk'] })) + Z.hole(196, 400, 270, 110, 'Deleted', O(6, '@deletes'));
    // a letter to all teams
    s += Z.sheet(RX, 130, RW, 150, k.known('document', RX + 62, 205, 74) + tx(RX + 118, 196, 'To all teams:', 25, 0, 600, C.MUT) + tx(RX + 118, 238, 'whose machine is this?', 30, 0, 700), O(1, '@team', { off: 2 })) + Z.word(RX + RW / 2, 350, 'No answer', 'bad', O(1, '@answers', { off: 2 }), 34);
    // what if
    s += Z.whatif(RX + RW / 2, 140, O(2, 0, { off: 3 }), 'What if she deletes it') + Z.sheet(RX, 190, RW, 250, k.known('document', RX + 62, 262, 74, { state: 'dead' }) + tx(RX + 118, 254, 'The report of finance', 30, 0, 700) + tx(RX + 118, 294, 'one time each month', 26, 0, 600, C.MUT) + tx(RX + 30, 380, 'This month it does not come', 29, 0, 700, C.BADT), O(2, '@maybe', { off: 3 }), { c: '#FFF6F3', s: C.BAD });
    // off
    s += Z.sheet(RX, 130, RW, 150, k.known('restart', RX + 62, 205, 74, { state: 'new' }) + tx(RX + 118, 196, 'A way back', 32, 0, 750, C.OKT) + tx(RX + 118, 238, 'switch it on again', 27, 0, 650), O(3, '@way', { off: 6, h: 1 }));
    s += Z.sheet(RX, 306, RW, 204, tx(RX + 28, 352, 'On the bill, each hour', 24, 0, 600, C.MUT) + tx(RX + 28, 410, 'The computer', 28, 0, 700) + tx(RX + 28, 472, 'The disk', 28, 0, 700), O(4, 0, { off: 6 })) + Z.p(tx(RX + RW - 28, 410, '0', 34, 'end', 750, C.OKT), O(4, '@stop', { off: 6 })) + Z.p(Z.coinArt(RX + RW - 52, 462, 26, '¢') + tx(RX + RW - 90, 472, 'a little', 26, 'end', 700), O(4, '@little', { off: 6 }));
    // one month
    for (i = 0; i < 30; i++) s += Z.p(Z.R(96 + i * 36.4, 558, 30, 40, 5, '#fff', '#8DA3C4', 1.6), O(5, 0, { off: 6 })) + Z.p(Z.R(96 + i * 36.4, 558, 30, 40, 5, '#BFD0EE', '#4F7DB8', 1.6), O(5, '@waits+' + i * 45, { off: 6 }));
    s += Z.t(96, 634, 'One full month', O(5, '@month', { off: 6 }), 25, 0, 700) + Z.t(1184, 634, 'Somebody needs it? Then it gets a name', O(5, '@somebody', { off: 6 }), 25, 'end', 700, C.OKT);
    s += k.duoI('phone', RX, 130, RW, 'Nobody calls', 'for one full month', O(6, '@nobody', { h: 1 })) + Z.sheet(RX, 260, RW, 170, k.known('backup', RX + 70, 345, 86, { state: 'new' }) + tx(RX + 134, 336, 'A copy of the data', 32, 0, 750) + tx(RX + 134, 380, 'saved first', 27, 0, 650, C.OKT), O(6, '@saves', { h: 1 })) + Z.sheet(RX, 456, RW, 110, tx(RX + 28, 524, 'Then the machine goes', 32, 0, 750), O(6, '@deletes'));
    return { s: s, dy: 0 };
  };
})();
