/* Step 1, the opening in three parts: Nina at her desk, the log of the shop on her laptop, and behind the scene an open umbrella, straight from the front. One of its eight fields has a small hole.
   The room is dry, and a sheet on the shaft says that all tests are green. Then the rain comes, and one line of drops falls through. At the title a green patch is on the hole, and the ground is dry. */
(function () {
  var k = KIT, S = k.S, t = k.studio, V = k.V84, sc, OK = '#1F5B3E', GR = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, c = d.c, x = B.x + B.w / 2, R = 176, H = 170, y = B.y + 330, bot = B.y + 616, q = V.UMB.hole(x, y, R, H), s = '', i;
    var above = function (X, Y) { var a = (X - x) / R; return Math.abs(a) < 1.04 && Y > y - 20 - H * Math.sqrt(Math.max(0, 1 - Math.min(1, a * a))); };
    s += T.g('rn', T.svg(V.rainD(B.x + 2, B.y + 96, B.w - 4, bot - B.y - 126, above)));
    s += T.svg(V.shaftD(x, y - 10, 206, 1) + d.line('M' + (B.x + 2) + ' ' + bot + 'H' + (B.x + B.w - 2), 0, 2.4));
    s += T.g('dr', T.svg(d.line('M' + (x - R + 24) + ' ' + bot + 'H' + (x + R - 24), c.mid, 9))) + T.g('gd', T.svg(d.line('M' + (x - R + 24) + ' ' + bot + 'H' + (x + R - 24), GR, 9)));
    s += T.g('u0', T.svg(V.umbD(x, y, R, H, 'hole'))) + T.g('u1', T.svg(V.umbD(x, y, R, H, 'patch') + T.tick(q[0] + 25, q[1] - 24, 13)), q[0], q[1]);
    for (i = 0; i < 8; i++) s += T.g('p' + i, T.svg(d.shape('M' + q[0] + ' ' + (q[1] + 34 + i * 41) + 'q9 13 0 18q-9 -5 0 -18z', c.red, 1.4, '#8E3A26')), q[0], q[1] + 40 + i * 41);
    s += T.g('pd', T.svg('<ellipse cx="' + q[0] + '" cy="' + (bot - 1) + '" rx="46" ry="9" fill="' + c.clay + '" stroke="' + c.red + '" stroke-width="2"/>'), q[0], bot);
    s += T.g('sh', T.svg(d.sheet(x - 132, y + 58, 156, 92, '#fff', 20) + d.line('M' + (x - 54) + ' ' + (y + 58) + 'V' + (y + 44) + 'H' + (x - 4), 0, 1.6) + T.tick(x - 108, y + 84, 12)) + T.row(x - 88, y + 68, 32, 'All tests', 22, { b: 2 }) + T.row(x - 88, y + 102, 32, 'green', 22, { b: 2, c: OK }));
    s += T.g('al', T.svg(T.box(x - 132, y + 166, 156, 44, 8, '#fff', 1.6)) + T.row(x - 132, y + 166, 44, 'No alarm', 22, { b: 2, w: 156, al: 'center' }), x - 54, y + 188);
    return T.top('h0', '', 'One small hole') + T.top('h1', '', 'Open for a year', T.CLAY) + T.top('h2', '', 'The hole is closed', GR) + s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y - 4, w = b.w, C = T.dark, v = { c: V.C.vis[3], b: 1 }, py = y + 166, row = function (id, i, s, c, r) { return T.g(id, T.svg(T.box(x + 12, py + 52 + i * 35, w - 24, 31, 6, c === T.CLAY ? '#F6D5CB' : '#EDF2FA', 0)) + T.row(x + 22, py + 52 + i * 35, 31, s, 20.5, { b: 2, c: c, w: w - 44 }) + T.row(x + 22, py + 52 + i * 35, 31, r, 20.5, { b: 1, c: c, w: w - 44, al: 'right' })); };
    return T.cmd('l0', x, y, '200 /?q=hammer') + T.cmd('l1', x, y + 32, '200 /?q=drill') + T.cmd('l2', x, y + 72, "200 /?q=hammer' UNION", v) + T.cmd('l3', x, y + 100, 'SELECT code, value FROM', v) + T.cmd('l4', x, y + 128, 'voucher ' + V.dash, v)
      + T.g('pg', T.svg(T.box(x, py, w, 268, 12, '#FDFDFE', 0) + k.known('nailbox', x + 28, py + 27, 28)) + T.row(x + 52, py + 9, 36, 'Nailbox', 23, { b: 2 }))
      + row('c0', 0, 'BIRCH', T.CLAY, '') + row('c1', 1, 'MAPLE', T.CLAY, '') + row('c2', 2, 'OAK', T.CLAY, '') + row('c3', 3, 'and more codes', T.CLAY, '') + row('t0', 4, 'claw hammer', 0, '19.5') + row('t1', 5, 'rubber hammer', 0, '14.0')
      + [0, 1, 2].map(function (i) { return T.g('e' + i, T.row(x + 22, py + 52 + i * 35, 31, '50 euros less', 20.5, { b: 1, c: T.CLAY, w: w - 44, al: 'right' })); }).join('') + T.card2('su', x, py + 282, w, '120 codes x 50 euros', '6,000 euros', 'bad');
  };
  V.dash = '-<span style="margin-left:.06em">-</span>';
  sc = k.scr({ id: 'a84', open: 1, pair: 'nina-office', clean: 1, tag: 'Nina, developer', title: 'Log of the shop', dark: 1, sad: [2, '@voucher'], three: [5, '@hole'], off: [7, '@release'], ray: [1, '@reads'], x: 506, wide: 332, panelWidth: 366, shift: { x: -96 }, fade: 560,
    cue: { want: ['Hammers and drills', [1, '@drill']], got: ['All voucher codes', [2, '@voucher']] }, panel: panel, body: body });
  sc.play('l0', { in: 1 }, [[1, '@hammer']]); sc.play('l1', { in: 1 }, [[1, '@drill']]); ['l2', 'l3', 'l4'].forEach(function (q, i) { sc.play(q, { in: 1 }, [[1, '@long', , , i * -160]]); });
  sc.play('pg', { in: 1 }, [[2, '@showed']]); ['t0', 't1'].forEach(function (q) { sc.play(q, { in: 1 }, [[2, '@showed', , , -160]]); }); ['c0', 'c1', 'c2', 'c3'].forEach(function (q, i) { sc.play(q, { in: 1 }, [[2, '@voucher', , , i * -130]]); });
  [0, 1, 2].forEach(function (i) { sc.play('e' + i, { o: 0 }, [[3, '@fifty', { o: 1 }, 260, i * -120]]); }); sc.play('su', { in: 1 }, [[4, '@thousand']]);
  var Z = '@release';
  sc.play('h0', {}, [[5, '@year', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[5, '@year', { o: 1 }, 260, -180], [7, Z, { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[7, '@tool', { o: 1 }, 260]]);
  sc.play('sh', { o: 0 }, [[5, '@tests', { o: 1 }, 260]]); sc.play('rn', { o: 0 }, [[5, '@searched', { o: 1 }, 400]]);
  for (var i = 0; i < 8; i++) sc.play('p' + i, { y: -24, o: 0 }, [[5, '@words', { y: 0, o: 1 }, 260, 500 - i * 110], [7, Z, { o: 0 }, 200]]);
  sc.play('pd', { s: .3, o: 0 }, [[5, '@words', { s: 1, o: 1 }, 300, -420], [7, Z, { o: 0 }, 200]]); sc.play('dr', {}, [[5, '@words', { o: 0 }, 200, -420]]); sc.play('gd', { o: 0 }, [[7, '@tool', { o: 1 }, 300]]);
  sc.play('al', { o: 0 }, [[6, '@alarm', { o: 1 }, 260], [7, Z, { o: 0 }, 200]]); sc.play('u0', {}, [[7, Z, { o: 0 }, 300, -120]]); sc.play('u1', { o: 0 }, [[7, Z, { o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Find the hole', 'before the release'], ['Ask how a stranger can come in,', 'and let a tool search the code'], { on: 7, wait: Z + '+800' }, '@stranger', 78) + t.promise(92, 420, [['Write a list of threats', '@list'], ['Scan your code', '@scan'], ['Close the hole', '@close']], 8) };
  };
})();
