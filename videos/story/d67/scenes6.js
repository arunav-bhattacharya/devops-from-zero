/* Steps 26 to 28: when less is enough, dos and don'ts, the bill again and your turn. */
(function () {
  var k = KIT, S = k.S, t = k.work, L = k.when, Z = k.d67, O = Z.O, C = Z.C, tx = Z.tx, mn = Z.mn;

  S[26] = function () {
    var s = '', Y = [112, 246, 380], H = 120, dots = function (x, y, n, sp) { var q = '', i; for (i = 0; i < n; i++) q += k.known('person', x + i % 4 * sp, y + Math.floor(i / 4) * sp, sp * .86, { c: ['#5B7FC7', '#8A6FB8', '#3E8C98', '#B07C3A', '#6C7A92', '#B8628A', '#94683F', '#5F7393'][i % 8] }); return q; };
    s += Z.sheet(240, 240, 800, 180, dots(330, 300, 8, 58) + tx(590, 322, 'Count your teams', 40, 0, 750) + tx(590, 370, 'Not each company needs all of it', 26, 0, 600, C.MUT), O(1, 0, { off: 2, n: ['1@count'] }));
    [[1, 'One team', 'one cluster', 1, '@one', 'A template and a label', 'You all know each other', '@template', '@because'], [2, 'Some teams', 'one cluster', 3, '@some', 'Also: a policy and the cost list', 'Nobody sees all apps', '@policy', '@because'], [3, 'Many teams', 'they do not know each other', 8, '@many', 'Also: a platform team, a catalog', 'Somebody must know the owner', '@platform', '@help']].forEach(function (q, i) { var n = i + 2, y = Y[i];
      s += Z.sheet(96, y, 1088, H, dots(q[3] > 4 ? 130 : 140, q[3] > 4 ? y + 40 : y + 60, q[3], q[3] > 4 ? 42 : 48) + tx(312, y + 54, q[1], 28, 0, 750) + tx(312, y + 88, q[2], 22, 0, 600, C.MUT), O(n, i ? q[4] : 0, { h: 1 }));
      s += Z.p(k.tick(654, y + 46) + tx(684, y + 55, q[5], 27, 0, 700), O(n, q[7])) + Z.t(684, y + 90, q[6], O(n, q[8]), 23, 0, 600, C.MUT); });
    s += Z.sheet(96, 520, 532, 116, k.known('dashboard', 156, 578, 70, { state: 'off' }) + tx(210, 570, 'Only a catalog, no template', 26, 0, 700) + tx(210, 606, 'saves nobody any work', 24, 0, 650, C.BADT), O(5, '@catalog', { off: 6, h: 1 })) + Z.sheet(652, 520, 532, 116, k.known('source', 712, 578, 70, { state: 'new' }) + tx(766, 588, 'Start with the template', 28, 0, 700, C.OKT), O(5, '@template', { off: 6 }));
    [['git', 'A repository', '@repository'], ['deployment', 'A Deployment file', '@file'], ['cost', 'A cloud bill', '@bill']].forEach(function (q, i) { s += Z.sheet(96 + i * 371, 528, 346, 100, k.known(q[0], 148 + i * 371, 578, 58) + tx(190 + i * 371, 588, q[1], 25, 0, 700), O(6, q[2], { h: 1 })); });
    return { s: s, dy: 0 };
  };

  S[27] = function () {
    return { s: k.dos([['Ask the teams first', 'Or nobody takes the path', 2, '@ask', '@because'], ['Test the template after each change', 'A fault goes into each new service', 3, '@test', '@because'], ['Show the cost each week', 'After a month, nobody remembers', 4, '@show', '@because']], [['Refuse on the first day', 'Old apps have no label yet', 5, '@refuse', '@because'], ['Write the label only at the top', 'The Pods do not get it', 6, '@label', '@because'], ['Use the list to blame people', 'Then they hide their costs', 7, '@blame', '@because']]), dy: 0 };
  };

  S[28] = function () {
    k.dir = '~'; var s = '', PX = 600, PW = 584, PY = 104, i, RH = 31, X = PX + 32, W = PW - 64, y = function (i) { return PY + 60 + i * RH + (i > 5 ? 52 : 0); }, T = Z.term(96, 290, 1088, 350, 'Your terminal', O(7, 0));
    s += Z.p(k.draw('RiverBank', 222, 510, 1.5, {}), O(0, 0, { off: 5 })) + Z.p('<g class="own">' + [0, 1, 2].map(function (j) { return Z.R(110, 388 + j * 24, 220, 16, 4, '#C9A878', '#8C6A40', 1.6); }).join('') + Z.R(102, 462, 236, 18, 4, '#D9BF98', '#8C6A40', 1.6) + Z.R(122, 480, 12, 62, 3, '#5F6F8C') + Z.R(306, 480, 12, 62, 3, '#5F6F8C') + '</g>', O(0, 0, { off: 5 }));
    s += Z.p(k.draw('Figure', 230, 560, 4.2, { who: 'cu12', nr: 2, pose: 'phone', top: '#2F3A52', topD: '#263046', hair: '#C9CCD2', beard: 1, wears: 'jumper', skin: '#8A5F47', skinD: '#744D38', pants: '#5A5D66', pantsD: '#474A53' }) + k.label(230, 616, 'Henry'), O(0, 0, { off: 5, n: ['1@henry'] }));
    s += Z.p(Z.paper(PX, PY, PW, 528) + tx(X, PY + 38, 'The next bill', 25, 0, 750) + tx(X + W, PY + 38, 'Dollars', 21, 'end', 600, C.MUT) + Z.ln('M' + X + ',' + (PY + 52) + ' H' + (X + W), '#24345A', 1.8) + Z.ln('M' + X + ',' + (PY + 488) + ' H' + (X + W) + ' M' + X + ',' + (PY + 493) + ' H' + (X + W), '#24345A', 1.8) + tx(X, PY + 521, 'Sum', 27, 0, 750), O(1, '@bill', { off: 5 }));
    Z.TEAMS.forEach(function (q, j) { s += Z.p('<rect class="hl" x="' + (X - 12) + '" y="' + (y(j) + 1) + '" width="' + (W + 24) + '" height="30" rx="7"/>' + tx(X, y(j) + 24, q[0], 23, 0, 700, C.OKT), O(2, '@name+' + j * 60, { off: 5, n: q[0] === 'print' ? ['4@parcel'] : [] })) + Z.p(tx(X + W, y(j) + 24, q[1], 23, 'end', 650), O(1, '@bill', { off: 5 })); });
    var by = PY + 60 + 6 * RH + 4; s += Z.p(Z.R(X - 12, by, W + 24, 44, 8, '#EEF0F4', '#8794AE', 1.8) + tx(X, by + 31, 'test system', 25, 0, 700, C.MUT) + tx(X + W, by + 31, '9,000', 27, 'end', 700, C.MUT) + Z.ln('M' + (X - 4) + ',' + (by + 23) + ' H' + (X + W + 4), C.OK, 4), O(3, '@test', { off: 5 }));
    s += Z.p(tx(X + W, PY + 522, '22,000', 32, 'end', 750, C.OKT), O(1, '@bill', { off: 5 }));
    s += Z.sheet(350, 180, 226, 130, tx(374, 226, 'Smaller by', 24, 0, 650) + tx(374, 282, '$9,000', 42, 0, 750, C.OKT), O(3, '@nine', { off: 5 }));
    s += Z.sheet(350, 340, 226, 150, k.known('package', 386, 380, 46) + mn(374, 434, 'parcel-print', 22, 0, 700) + tx(374, 468, 'named at once', 23, 0, 650, C.OKT), O(4, '@parcel', { off: 5 }));
    // the claim
    [['image', 'Image', 0], ['test', 'Its checks', 0], ['person', 'Its team name', 0]].slice(1).forEach(function (q, j) { s += Z.sheet(250 + j * 400, 430, 380, 120, k.known(q[0], 316 + j * 400, 490, 72) + tx(366 + j * 400, 501, q[1], 32, 0, 700), O(5, j ? '@team' : '@checks', { off: 7 })); });
    s += Z.p(tx(640, 236, 'A good template gives each new service', 46, 'middle', 750) + tx(640, 298, 'its checks and its team name.', 46, 'middle', 750), O(5, 0, { off: 7 })) + Z.p(tx(640, 378, 'So each cost has an owner.', 46, 'middle', 750, C.OKT), O(6, 0, { off: 7 }));
    // your turn
    s += k.duoI('find', 96, 130, 532, 'Your Pods', 'Show each one with its owner', O(7, '@pods', { h: 1 })) + k.duoI('cloud', 652, 130, 532, 'Or your cloud machines', 'The same question', O(7, '@cloud', { h: 1 }));
    s += T.s + T.l(0, '$ kubectl get pods -A -L team', O(7, 0, { n: ['7@show'] }));
    for (i = 0; i < 6; i++) s += Z.p(Z.R(120, T.y(i + 1) - 9, [420, 560, 380, 610, 300, 480][i], 18, 9, '#3A4250'), O(7, '@owner+' + i * 70)) + (i === 3 ? '' : Z.p(Z.R(850, T.y(i + 1) - 9, [140, 110, 160, 0, 120, 150][i], 18, 9, '#4C7F63'), O(7, '@owner+' + (60 + i * 70))));
    s += Z.p(Z.R(842, T.y(4) - 16, 200, 32, 7, 'none', '#FF9C8E', 2.6, '8 6'), O(7, '@owner+400', { off: '8@name' })) + Z.p(Z.R(842, T.y(4) - 16, 200, 32, 7, C.OK) + '<text class="onb" x="942" y="' + (T.y(4) + 8) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">a name</text>', O(8, '@name'));
    return { s: s, dy: 0 };
  };
})();
