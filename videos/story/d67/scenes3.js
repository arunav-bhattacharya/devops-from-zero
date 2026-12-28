/* Steps 9 to 14: the template, the empty field, a new team on the path, the folder, the repair, the catalog. */
(function () {
  var k = KIT, S = k.S, t = k.work, L = k.when, Z = k.d67, O = Z.O, C = Z.C, tx = Z.tx, mn = Z.mn, INK = '#1F2A44', A = Z.a, Y = Z.y;
  // a list of files. rows: [icon, name, options]
  var files = function (x, y, w, rows, H) { H = H || 46; return rows.map(function (q, i) { var cy = y + H * i + H / 2; return Z.p('<rect class="hl" x="' + x + '" y="' + (cy - H / 2 + 2) + '" width="' + w + '" height="' + (H - 4) + '" rx="8"/>' + k.known(q[0], x + 26, cy, 32) + mn(x + 52, cy + 8, q[1], 21), q[2]); }).join(''); };
  var pass = function (s) { return '<tspan fill="#8FE0AE" font-weight="700">PASS</tspan>  ' + s; }, fail = function (s) { return '<tspan fill="#FFA79C" font-weight="700">FAIL</tspan>  ' + s; };

  S[9] = function () {
    var s = '', FX = 470, FY = 112, FW = 400, FH = 528, on = O(2, '@service');
    s += k.folder(FX, FY, FW, FH, 'A new folder', O(1, 0, { off: '6@template' })) + k.folder(FX, FY, FW, FH, 'service-template', O(6, '@template', { h: 1 }));
    s += Z.t(FX + FW / 2, FY + 270, 'Empty', O(1, '@files', { off: '2@takes' }), 34, 'middle', 700, C.MUT) + Z.ask(FX + FW / 2, FY + 340, 32, O(1, '@files', { off: '2@takes' }), C.SAND);
    s += Z.p(k.draw('Figure', 230, 560, 4, Object.assign({ pose: 'stand' }, k.CAST.Olivia)) + k.label(230, 608, 'Olivia'), O(1, 0, { off: 2 }));
    // the good service
    s += Z.pod(96, 160, 310, 200, 'parcel-track', O(2, 0), Z.p(k.crate(120, 228, 262, 104, 'It runs already', { state: 'new', fs: 23 }), O(2, '@runs')), 'new') + Z.t(251, 398, 'A good service', O(2, '@good'), 26, 'middle', 700);
    s += Z.p(Z.ln('M416,260 H446', C.NAVY, 4) + '<path class="own" d="M460,260 l-16,-9 v18 z" fill="' + C.NAVY + '"/>', O(2, '@takes'));
    var F = [['source', 'app.py', ['3@server']], ['test', 'test_app.py', ['3@test']], ['image', 'Dockerfile', ['3@dockerfile']], ['shell', 'check.sh', ['4@check']], ['cluster', 'chart/parcel-track/', ['5@chart', '5@fields']], ['pipeline', '.github/.../check.yml', []], ['person', 'catalog-info.yaml', []], ['document', 'README.md', []]];
    s += files(FX + 20, FY + 62, FW - 40, F.map(function (q, i) { return [q[0], q[1], O(2, '@takes+' + (100 + i * 70), { n: q[2] })]; }), 55);
    // what each one is
    var note = function (y, a, b, o, h) { return Z.sheet(904, y, 280, h || 100, tx(928, y + 42, a, 25, 0, 700) + tx(928, y + 76, b, 22, 0, 600, C.MUT), o); };
    s += note(168, 'A web server', 'with a test', O(3, '@server', { off: 4 })) + note(288, 'Dockerfile', 'the steps for the image', O(3, '@dockerfile', { off: 4 })) + note(330, 'One command,', 'and all checks run', O(4, '@one', { off: 5, h: 1 })) + note(386, 'A Helm chart', 'files for the cluster', O(5, '@chart', { off: 6, h: 1 })) + Z.p(Z.sheet(904, 508, 280, 118, tx(928, 546, 'Fields to fill', 22, 0, 600, C.MUT) + mn(928, 582, 'team: ____', 22) + mn(928, 612, 'copies: __', 22), O(5, '@fields', { off: 6 })), O(5, '@fields', { off: 6 }));
    [0, 1].forEach(function (i) { var y = 150 + i * 178; s += Z.p('<g id="c9-' + i + '">' + Z.R(914, y + 26, 260, 130, 14, '#E9F0FB', '#8DA3C4', 1.8) + '<path class="own" d="M914,' + (y + 40) + ' V' + (y + 14) + ' a10,10 0 0 1 10,-10 h84 l16,22 z" fill="#CBDAF1" stroke="#8DA3C4" stroke-width="1.800"/>' + F.map(function (q, j) { return k.known(q[0], 950 + j % 4 * 62, y + 62 + Math.floor(j / 4) * 58, 44); }).join('') + '</g>', O(6, '@copies')); });
    s += Z.t(1044, 544, 'Each new service', O(6, '@service', { off: 7 }), 25, 'middle', 700) + Z.t(1044, 576, 'gets all files', O(6, '@service', { off: 7 }), 25, 'middle', 600, C.MUT) + Z.word(251, 480, 'A template', '', O(6, '@called', { h: 1 }), 36);
    s += Z.sheet(904, 530, 280, 110, k.logo('github', 936, 560, 32) + tx(962, 568, 'GitHub, settings', 22, 0, 700) + Z.R(922, 590, 28, 28, 7, '#1F6FEB') + '<path class="own" d="M929,604 l5,6 l10,-12" fill="none" stroke="#fff" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/>' + tx(960, 613, 'Template repository', 22, 0, 650), O(7, '@github', { h: 1 }));
    return { s: s, dy: 0, go: Z.each(7, function (n, mv) { var a = L(6, '@copies', 0); [0, 1].forEach(function (i) { if (n === 6) Z.go('c9-' + i, mv, [[0, [-330, 60 - i * 90], 0], [a + i * 250, [-330, 60 - i * 90], 0], [a + i * 250 + 650, [0, 0], 1]]); else k.see('c9-' + i, n > 6); }); }) };
  };

  S[10] = function () {
    var s = '', I = Z.ide(96, 112, 560, 256, 'chart/parcel-track/values.yaml', O(0, 0)), RX = 690, RW = 494, hi = '#FFB4A8';
    s += I.s + I.l(0, 1, Y('image', A('parcel-track:1.0')), O(0, 0)) + I.l(1, 2, Y('team', A('tracking')), O(0, 0, { off: '3@my', n: ['1@team'] })) + I.l(1, 2, Y('team', '<tspan fill="#8FC1FF" font-weight="700">my-team</tspan>'), O(3, '@my', { h: 1, n: ['4@word'] })) + I.l(2, 3, Y('copies', D('2')), O(0, 0)) + I.l(3, 4, Y('cpu', A('100m')), O(0, 0)) + I.l(4, 5, Y('memory', A('64Mi')), O(0, 0));
    s += k.ring(150, I.y(1) - 14, 12.1 * 14 + 8, 28, 6, O(1, '@tracking', { off: 3 })).replace('#4F8AEA', '#FF9C8E');
    s += Z.p(tx(RX + 8, 190, 'This file goes', 29, 0, 700) + tx(RX + 8, 230, 'into each copy', 29, 0, 700) + tx(RX + 8, 282, 'Line 2 names one team', 25, 0, 600, C.BADT), O(1, '@dangerous', { off: 2 }));
    // the copy of a stranger
    s += Z.sheet(RX, 112, RW, 256, k.known('person', RX + 40, 152, 48, { c: Z.COL.print }) + tx(RX + 74, 162, 'A new team copies it', 26, 0, 700) + mn(RX + 24, 226, 'image: new-app:1.0', 22, 0, 600) + Z.R(RX + 14, 244, RW - 28, 44, 8, '#FBE4DC', C.BAD, 2) + mn(RX + 24, 274, 'team: tracking', 22, 0, 700, C.BADT) + tx(RX + RW - 26, 274, 'forgotten', 23, 'end', 700, C.BADT) + mn(RX + 24, 326, 'copies: 2', 22), O(2, '@copies', { off: 3 }));
    s += Z.p(Z.ln('M' + (RX + 240) + ',378 V424', C.BAD, 4) + '<path class="own" d="M' + (RX + 240) + ',440 l-10,-17 h20 z" fill="' + C.BAD + '"/>', O(2, '@gets', { off: 3 })) + Z.sheet(RX, 450, RW, 130, k.known('cost', RX + 58, 515, 66) + tx(RX + 108, 505, 'The bill of tracking', 26, 0, 700) + tx(RX + 108, 546, 'and the cost of a stranger', 25, 0, 650, C.BADT), O(2, '@gets', { off: 3 }), { c: '#FFF6F3', s: C.BAD });
    s += Z.sheet(RX, 150, RW, 180, tx(RX + 30, 218, 'my-team', 46, 0, 750, '#1F4FA0') + tx(RX + 30, 280, 'No team has this name', 28, 0, 650), O(3, '@no', { off: 4, h: 1 }));
    // on the Pod
    s += Z.pod(RX + 40, 124, 414, 216, 'A Pod of the service', O(4, '@pod', { off: 7 }), '') + Z.p('<g id="t10">' + Z.tagArt(RX + 247, 246, 'team: my-team', '', 26) + '</g>', O(4, '@puts', { off: 7 }));
    s = Z.g('u10', s);
    // the check
    s += Z.sheet(96, 396, 1088, 244, k.known('shell', 136, 436, 44) + mn(168, 444, 'check.sh', 25, 0, 700), O(5, 420, { off: 7 }));
    ['tests', 'scripts', 'workflow', 'chart'].forEach(function (q, i) { s += Z.p(Z.R(330 + i * 212, 414, 196, 46, 10, '#F4F7FC', '#A9B9D6', 1.8) + tx(428 + i * 212, 445, q, 23, 'middle', 650), O(5, 420, { off: 7 })); });
    s += Z.p(Z.R(120, 484, 1040, 66, 12, '#E6EFFC', '#4F7DB8', 2) + k.known('find', 156, 517, 44) + tx(192, 526, 'New: team name', 26, 0, 700) + tx(430, 526, 'Is the word my-team still in the files?', 25, 0, 650), O(5, '@check', { off: 7 }));
    s += Z.p(Z.R(120, 566, 1040, 58, 10, '#15171A') + '<text class="mono own" xml:space="preserve" x="144" y="603" style="font-size:24px;font-weight:700;fill:#FFA79C">FAIL  team name</text>', O(6, '@fails', { off: 7 })) + Z.word(1010, 595, 'The word is there', 'bad', O(6, '@fails', { off: 7 }), 23);
    s += Z.p('<g id="g10">' + Z.R(150, I.y(0) - 16, 490, 34, 7, '#8FC1FF') + '</g>', O(6, 0, { off: 7 })).replace('fill="#8FC1FF"', 'fill="#8FC1FF" fill-opacity=".28"');
    // side by side
    [['tracking', 'Looks right,', 'and is wrong', 0, 'bad'], ['my-team', 'Looks wrong,', 'and is seen at once', 1, 'ok']].forEach(function (q, i) { var x = 96 + i * 556, b = q[4] === 'bad'; s += Z.sheet(x, 396, 532, 244, mn(x + 30, 456, 'team: ' + q[0], 32, 0, 700, b ? C.BADT : C.OKT) + tx(x + 30, 524, q[1], 30, 0, 650) + tx(x + 30, 568, q[2], 30, 0, 700, b ? C.BADT : C.OKT) + (b ? k.xmark(x + 490, 446) : k.tick(x + 490, 446)), O(7, i ? '@shows' : '@wrong'), b ? { c: '#FFF6F3', s: C.BAD } : { c: '#F1F8F3', s: C.OK }); });
    s += Z.p(tx(RX + 8, 210, 'A loud mistake', 38, 0, 750, C.OKT) + tx(RX + 8, 262, 'is better than a quiet one', 28, 0, 650), O(7, '@quiet'));
    return { s: s, dy: 0, go: Z.each(7, function (n, mv) { if (mv && n === 5) Z.go('u10', mv, [[0, [0, 60]], [400, [0, 0]]]); else k.fly('u10', false, [[0, [0, n < 5 ? 60 : 0], 1]]); var a = L(4, '@puts', 0); if (n === 4) Z.go('t10', mv, [[0, [-560, -45], 0], [a, [-560, -45], 0], [a + 150, [-560, -45], 1], [a + 950, [0, 0], 1]]); else k.fly('t10', false, [[0, [0, 0], 1]]); if (n === 6) Z.go('g10', mv, [[0, [0, 0]], [200, [0, 0]], [800, [0, 33]]]); else k.fly('g10', false, [[0, [0, 0], n === 6 ? 1 : 0]]); }) };
    function D(q) { return '<tspan fill="#E9CF5E">' + q + '</tspan>'; }
  };

  S[11] = function () {
    var s = '', TY = 312, i; k.dir = '~'; var T = Z.term(96, TY, 1088, 330, 'Terminal of Olivia', O(3, '@command'));
    s += Z.p(k.draw('Figure', 250, 560, 4.2, Object.assign({ pose: 'stand' }, k.CAST.Olivia)) + k.label(250, 610, 'Olivia'), O(1, 0, { off: 3 })) + Z.sheet(440, 180, 744, 130, k.known('person', 510, 245, 72, { c: Z.COL.print }) + tx(570, 234, 'She plays a team', 32, 0, 700) + tx(570, 276, 'that needs a new service', 26, 0, 600, C.MUT), O(1, '@plays', { h: 1, off: 3 }));
    s += Z.sheet(440, 340, 744, 240, Z.parcel(1060, 460, 1.5) + tx(470, 396, 'Team', 23, 0, 600, C.MUT) + tx(470, 434, 'print', 34, 0, 750, Z.COL.print) + tx(470, 488, 'Service', 23, 0, 600, C.MUT) + mn(470, 528, 'parcel-print', 32, 0, 700), O(2, 0, { off: 3 })) + Z.p(tx(790, 420, 'The sticker', 25, 0, 700) + Z.ln('M926,414 C980,404 1050,410 1084,446', '#4F7DB8', 3), O(2, '@sticker', { off: 3 }));
    // the way of the files
    var box = function (x, w, icon, a, b, o) { return Z.sheet(x, 112, w, 176, (icon === 'github' ? k.logo('github', x + 36, 146, 38) : k.known(icon, x + 36, 146, 42)) + mn(x + 64, 154, a, 21, 0, 700) + tx(x + 20, 266, b, 22, 0, 600, C.MUT), o); }, dots = function (x, id) { return '<g' + (id ? ' id="' + id + '"' : '') + '>' + ['source', 'test', 'image', 'shell', 'cluster'].map(function (q, j) { return k.known(q, x + 42 + j * 56, 206, 44); }).join('') + '</g>'; };
    s += box(96, 330, 'github', 'service-template', 'The template', O(3, '@github')) + Z.p(dots(96), O(3, '@template'));
    s += box(476, 330, 'github', 'parcel-print', 'A new repository', O(3, '@new')) + Z.p(dots(476, 'd11'), O(3, '@template')) + Z.p(k.known('laptop', 1014, 190, 110) + tx(1014, 274, 'Her laptop', 24, 'middle', 650), O(4, 0)) + Z.p(Z.ln('M816,190 H908', C.NAVY, 4) + '<path class="own" d="M924,190 l-17,-10 v20 z" fill="' + C.NAVY + '"/>', O(4, 0));
    s += Z.p(k.known('commit', 700, 260, 34) + tx(722, 268, '1 entry', 22, 0, 700, C.OKT), O(4, '@one'));
    s += T.s + T.typ('ty11a', 0, '$ gh repo create cargobird/parcel-print \\', O(3, '@command', { off: '5@starts' }), L(3, '@command', 0) + 200, 42) + T.l(1, '    --template cargobird/service-template \\', O(3, '@template', { off: '5@starts', n: [] })) + T.l(2, '    --private --clone', O(3, '@template+250', { off: '5@starts' }));
    k.dir = 'parcel-print'; s += T.typ('ty11b', 0, '$ ./check.sh', O(5, '@starts'), L(5, '@starts', 0) + 150, 46);
    [pass('tests'), pass('scripts'), pass('workflow'), fail('team name'), '      chart/parcel-print'.replace('print', 'track') + '/values.yaml:2:team: my-team', '      catalog-info.yaml:8:  owner: my-team', pass('chart')].forEach(function (q, j) { s += T.l(j + 1, q, O(5, j === 3 || j === 4 || j === 5 ? '@fails' : j === 6 ? '@fails' : '@four', { n: j === 3 ? ['5@fails'] : j === 4 || j === 5 ? ['6@two'] : [] })); });
    s += Z.word(990, T.y(4), 'The check works', 'ok', O(6, '@right'), 25) + Z.word(990, T.y(5) + 26, 'my-team found, two files', '', O(6, '@found'), 23);
    return k.typed({ s: s, dy: 0, go: Z.each(6, function (n, mv) { var a = L(3, '@template', 0); if (n === 3) Z.go('d11', mv, [[0, [-380, 0], 0], [a, [-380, 0], 0], [a + 120, [-380, 0], 1], [a + 900, [0, 0], 1]]); else k.fly('d11', false, [[0, [0, 0], 1]]); }) }, 6);
  };

  S[12] = function () {
    k.dir = 'parcel-print'; var s = '', TY = 288, T = Z.term(96, TY, 1088, 356, 'Terminal of Olivia', O(0, 0)), prompt = '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">parcel-print</tspan>';
    var card = function (x, w, h1, o) { return Z.sheet(x, 108, w, 158, tx(x + 24, 146, h1, 23, 0, 650, C.MUT), o); };
    s += card(96, 532, 'Two old words in the files', O(1, 0)) + Z.pill(230, 206, 'parcel-track', 'bad', O(1, '@parcel', { off: '2@both' }), 25) + Z.pill(480, 206, 'my-team', 'bad', O(1, '@my', { off: '2@both' }), 25);
    s += Z.pill(230, 206, 'parcel-print', 'ok', O(2, '@both'), 25) + Z.pill(480, 206, 'print', 'ok', O(2, '@both+200'), 25);
    s += card(652, 532, 'The name of the folder', O(4, '@folder', { h: 1 })) + Z.p(k.known('find', 690, 204, 44) + mn(724, 212, 'chart/parcel-print', 25, 0, 700) + tx(1160, 212, 'missing', 24, 'end', 700, C.BADT), O(4, '@parcel', { off: '5@folder' }));
    s += Z.p('<path class="own" d="M676,226 v-36 a6,6 0 0 1 6,-6 h16 l6,8 h26 a6,6 0 0 1 6,6 v28 z" fill="#CBDAF1" stroke="#8DA3C4" stroke-width="2"/>', O(5, '@folder')) + Z.p(mn(752, 214, 'chart/parcel-track', 25, 0, 700, C.BADT) + tx(1160, 214, 'still old', 24, 'end', 700, C.BADT), O(5, '@folder', { off: '6@new' })) + Z.p(mn(752, 214, 'chart/parcel-print', 25, 0, 700, C.OKT) + k.tick(1146, 206), O(6, '@new'));
    s += T.s + T.l(0, prompt, O(0, 0, { off: 2 }));
    s += T.l(0, "$ perl -pi -e 's/parcel-track/parcel-print/g;' \\", O(2, '@change', { off: 3 })) + T.l(1, "    -e 's/my-team/print/g' \\", O(2, '@change+150', { off: 3 })) + T.l(2, '    $(grep -rl --exclude-dir=.git parcel-track .)', O(2, '@change+300', { off: 3 }));
    s += T.l(4, prompt, O(2, '@does', { off: 3 }));
    s += Z.word(1000, T.y(1), 'All files, one command', '', O(2, '@one', { off: 3 }), 23);
    s += T.l(0, '$ ./check.sh', O(3, '@starts', { off: '6@gives', h: 1 }));
    [[pass('tests'), '@again'], [pass('scripts'), '@again'], [pass('workflow'), '@again'], [pass('team name'), '@again'], [fail('chart'), '@fails'], ['      ==&gt; Linting chart/parcel-print', '@fails'], ['      Error ... stat chart/parcel-print/Chart.yaml: no such file or directory', '@fails'], ['      Error: 1 chart(s) linted, 1 chart(s) failed', '@fails']].forEach(function (q, j) { s += T.l(j + 1, q[0], O(3, q[1], { off: '6@gives', n: j === 3 ? ['3@team'] : j === 4 ? ['3@fails'] : j === 6 ? ['4@looks'] : [] })); });
    s += k.ring(120 + 12 * 21 - 3, T.y(7) - 14, 12 * 18 + 6, 28, 5, O(4, '@folder', { off: 5 }));
    s += T.l(0, '$ mv chart/parcel-track chart/parcel-print', O(6, '@gives', { h: 1 })) + T.l(1, '$ ./check.sh', O(6, '@all')); ['tests', 'scripts', 'workflow', 'team name', 'chart'].forEach(function (q, j) { s += T.l(j + 2, pass(q), O(6, '@five+' + j * 60)); });
    s += Z.word(1040, T.y(4), '5 of 5', 'ok', O(6, '@pass'), 38);
    return { s: s, dy: 0 };
  };

  S[13] = function () {
    k.dir = 'parcel-photo'; var s = '', T = Z.term(96, 322, 1088, 322, 'Terminal of Olivia', O(5, '@tests')), i;
    var proj = function (x, w, icon, a, b, o, kind) { return Z.sheet(x, 126, w, 150, k.known(icon, x + 40, 168, 48, kind === 'bad' ? { state: 'dead' } : kind === 'ok' ? { state: 'new' } : 0) + mn(x + 74, 176, a, 21, 0, 700) + tx(x + 24, 236, b, 24, 0, 700, kind === 'bad' ? C.BADT : kind === 'ok' ? C.OKT : C.MUT), o, kind === 'bad' ? { c: '#FFF6F3', s: C.BAD } : kind === 'ok' ? { c: '#F1F8F3', s: C.OK } : 0); };
    var up = proj(96, 260, 'package', 'parcel-print', 'All checks pass', O(1, 0), 'ok');
    up += proj(420, 330, 'source', 'service-template', 'Old instructions', O(1, '@template', { off: '3@repairs' }), 'bad') + proj(420, 330, 'source', 'service-template', '', O(3, '@repairs'), 'ok') + Z.p('<g id="f13">' + k.known('shell', 458, 230, 38) + mn(486, 238, 'start.sh', 24, 0, 700, C.OKT) + '</g>', O(3, '@script'));
    [['team', 'The next team', '@next'], ['team', 'The team after it', '@after']].forEach(function (q, i) { var y = 112 + i * 92; var one = function (o, bad) { return Z.sheet(850, y, 334, 78, k.known('person', 890, y + 39, 44, { state: bad ? 'dead' : 'new' }) + tx(924, y + 33, q[1], 22, 0, 700) + tx(924, y + 62, bad ? 'same fault' : 'no fault', 22, 0, 700, bad ? C.BADT : C.OKT), o, bad ? { c: '#FFF6F3', s: C.BAD } : { c: '#F1F8F3', s: C.OK }); };
      up += one(O(2, q[2], { off: '4@changes' }), 1) + one(O(4, '@changes', { off: 7 }), 0) + Z.p(Z.ln('M758,200 C800,200 800,' + (y + 39) + ' 832,' + (y + 39), '#6F84A8', 4) + '<path class="own" d="M846,' + (y + 39) + ' l-15,-8 v16 z" fill="#6F84A8"/>', O(2, q[2])); });
    up += Z.sheet(850, 112, 334, 78, k.known('source', 890, 151, 44, { state: 'new' }) + tx(924, 145, 'New services', 23, 0, 700) + tx(924, 174, 'get the repair', 22, 0, 650, C.OKT), O(7, 0), { c: '#F1F8F3', s: C.OK }) + Z.sheet(850, 204, 334, 78, k.known('source', 890, 243, 44, { state: 'off' }) + tx(924, 237, 'Older copies', 23, 0, 700) + tx(924, 266, 'do not get it', 22, 0, 650, C.BADT), O(7, '@old'), { s: C.BAD, d: '8 7' });
    s += Z.g('u13', up);
    // what the script needs
    s += Z.p(tx(200, 470, 'start.sh needs', 30, 0, 700) + Z.R(440, 420, 250, 84, 14, '#E6EFFC', '#4F7DB8', 2.2) + tx(565, 473, 'the service', 28, 'middle', 700) + Z.R(716, 420, 250, 84, 14, '#E6EFFC', '#4F7DB8', 2.2) + tx(841, 473, 'the team', 28, 'middle', 700), O(4, '@two', { off: '5@tests' })) + Z.p(tx(200, 578, 'and changes', 30, 0, 700) + Z.R(440, 530, 250, 78, 14, '#F1F8F3', C.OK, 2.2) + tx(565, 578, 'the files', 28, 'middle', 700, C.OKT) + Z.R(716, 530, 250, 78, 14, '#F1F8F3', C.OK, 2.2) + tx(841, 578, 'the folder', 28, 'middle', 700, C.OKT), O(4, '@changes', { off: '5@tests' }));
    s += T.s + T.l(0, '$ ./start.sh parcel-photo delivery', O(5, '@tests', { h: 1 })) + T.l(1, 'parcel-photo belongs to the team delivery now. Next: ./check.sh', O(5, '@delivery')) + T.l(2, '$ ./check.sh', O(6, 0)); ['tests', 'scripts', 'workflow', 'team name', 'chart'].forEach(function (q, j) { s += T.l(j + 3, pass(q), O(6, '@five+' + j * 60)); });
    s += Z.word(1040, T.y(5), '5 of 5', 'ok', O(6, '@pass'), 38);
    return { s: s, dy: 0, go: Z.each(7, function (n, mv) { var a = L(3, '@script', 0), q = L(4, '@two', 0) - 300; if (n === 3) Z.go('f13', mv, [[0, [-240, 200], 0], [a, [-240, 200], 0], [a + 150, [-240, 200], 1], [a + 800, [0, 0], 1]]); else k.fly('f13', false, [[0, [0, 0], n > 3 ? 1 : 0]]); if (n < 4) k.fly('u13', false, [[0, [0, 130], 1]]); else if (n === 4) Z.go('u13', mv, [[0, [0, 130]], [Math.max(50, q - 500), [0, 130]], [Math.max(500, q), [0, 0]]]); else k.fly('u13', false, [[0, [0, 0], 1]]); }) };
  };

  S[14] = function () {
    var s = '', RX = 700, RW = 484, NM = ['parcel-track', 'driver-app', 'parcel-print'], i;
    s += Z.p(k.halo(210, 580, 70, 30) + k.draw('Figure', 210, 580, 4.2, Object.assign({}, k.CAST.Nina, { pose: 'phone' })) + k.label(210, 622, 'Nina'), O(1, 0, { off: 3 }));
    s += Z.sheet(340, 150, 330, 170, k.known('alarm', 384, 194, 50) + tx(420, 203, 'Alarm', 27, 0, 700) + mn(364, 256, 'parcel-print', 25, 0, 700) + tx(364, 294, 'does not answer', 25, 0, 650, C.BADT), O(1, '@problem', { off: 3 }), { c: '#FFF6F3', s: C.BAD }) + Z.sheet(340, 350, 330, 110, k.known('phone', 390, 405, 58) + tx(432, 414, 'Whom to call?', 28, 0, 700), O(1, '@whom', { off: 3, h: 1 }));
    [0, 1, 2].forEach(function (j) { s += Z.p(k.known('package', 740 + j * 170, 170, 70), O(2, '@three', { off: 3 })); }); s += Z.t(910, 244, '3 services: easy', O(2, '@easy', { off: 3 }), 25, 'middle', 700, C.OKT);
    s += Z.p([].concat.apply([], [0, 1, 2, 3, 4].map(function (r) { return [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (c) { return k.known('package', 722 + c * 48, 310 + r * 56, 40, { state: 'off' }); }); })).join('') + tx(910, 610, '50 services: who owns them?', 27, 'middle', 700, C.BADT), O(2, '@fifty', { off: 3 }));
    // the page
    var row = function (i, a, b, o, h) { var y = 214 + i * 66; return Z.p('<rect class="hl" x="108" y="' + (y - 30) + '" width="516" height="60" rx="9"/>' + (i ? Z.ln('M116,' + (y - 33) + ' H616', '#E3E7EF', 1.6) : '') + mn(124, y + 8, a, 23, 0, 700) + b(420, y), o); }, own = function (q, c) { return function (x, y) { return Z.R(x, y - 20, k.tw2(q, 23, 700) + 28, 40, 10, c || '#E6EFFC', '#4F7DB8', 1.6) + tx(x + 14, y + 8, q, 23, 0, 700); }; };
    s += Z.sheet(96, 112, 540, 396, Z.R(96, 112, 540, 56, 14, '#E4ECFA') + tx(124, 149, 'Service', 23, 0, 700) + tx(420, 149, 'Owner', 23, 0, 700) + tx(612, 149, 'Example', 21, 'end', 600, C.MUT), O(3, '@page', { h: 1 }));
    s += row(0, 'parcel-track', own('tracking'), O(3, '@service')) + row(1, 'driver-app', own('drivers'), O(3, '@service')) + row(2, 'parcel-photo', own('delivery'), O(3, '@service')) + row(3, 'stamp-shop', own('stamps'), O(3, '@service', { off: '7@changes' })) + row(4, 'parcel-print', own('print', '#DDF0E3'), O(6, '@row', { h: 1 }));
    s += row(3, 'stamp-shop', function (x, y) { return Z.R(x, y - 20, 112, 40, 10, '#FBE4DC', C.BAD, 1.8) + tx(x + 14, y + 8, 'stamps', 23, 0, 700, C.BADT) + Z.ln('M' + (x + 8) + ',' + y + ' h96', C.BAD, 3); }, O(7, '@changes'));
    s += Z.word(366, 580, 'A catalog', '', O(3, '@called', { h: 1, off: 7 }), 38) + Z.p(tx(124, 566, 'This team is gone, and the page', 26, 0, 650) + tx(124, 604, 'still names it: change the file', 26, 0, 650, C.BADT), O(7, '@changes'));
    s += Z.p(k.halo(930, 580, 66, 28) + k.draw('Figure', 930, 580, 3.6, Object.assign({}, k.CAST.Nina, { pose: 'phone' })) + k.label(930, 622, 'Nina') + tx(930, 196, 'One page to look at', 30, 'middle', 700), O(3, '@page', { off: 4 }));
    // where the rows come from
    s += Z.sheet(RX, 112, RW, 100, k.known('backstage', RX + 56, 162, 62) + tx(RX + 102, 154, 'Backstage', 29, 0, 750) + tx(RX + 102, 190, 'a tool for such a page', 23, 0, 600, C.MUT), O(4, '@backstage', { h: 1 }));
    [0, 1, 2].forEach(function (j) { s += Z.p(k.logo('github', RX + 70 + j * 170, 300, 44) + Z.R(RX + 16 + j * 170, 336, 112, 2, 0, '#A9B9D6') + tx(RX + 70 + j * 170, 372, 'repository', 21, 'middle', 650), O(4, '@repository', { off: 5 })) + Z.p('<g id="f14-' + j + '">' + k.known('source', RX + 70 + j * 170, 428, 46) + '</g>', O(4, '@one', { off: 5 })); });
    var P = Z.code(RX, 236, RW, 'catalog-info.yaml', [[2, Y('kind', A('Component')), {}], [3, Y('metadata'), {}], [4, '  ' + Y('name', A('parcel-print')), { now: [] }], [5, Y('spec'), {}], [6, '  ' + Y('type', A('service')), { now: ['5@service'] }], [7, '  ' + Y('lifecycle', A('production')), { now: ['5@customers'] }], [8, '  ' + Y('owner', A('print')), { now: ['5@owns', '6@brings'] }]], O(5, 0)); s += P.s;
    s += Z.p(k.tick(RX + 20, 576) + tx(RX + 46, 585, 'The template brings this file', 26, 0, 700, C.OKT), O(6, '@file', { off: 7 })) + Z.p(tx(RX + 6, 585, 'The page is as good as its files', 27, 0, 700), O(7, 0));
    return { s: s, dy: 0, go: Z.each(7, function (n, mv) { var a = L(4, '@reads', 0); [0, 1, 2].forEach(function (j) { if (mv && n === 4) { var b = Math.max(a, L(4, '@one', 0) + 100); Z.go('f14-' + j, mv, [[0, [0, 0]], [b + j * 160, [0, 0]], [b + j * 160 + 700, [-330 - j * 120, -120], 1], [b + j * 160 + 850, [-330 - j * 120, -120], 0], [b + j * 160 + 900, [0, 0], 0], [b + j * 160 + 1100, [0, 0], 1]]); } else k.fly('f14-' + j, false, [[0, [0, 0], 1]]); }); }) };
  };
})();
