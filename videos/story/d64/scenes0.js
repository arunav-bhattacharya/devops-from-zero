/* Step 1, the opening: Oskar between his plants with the web shop on the phone, and behind the scene a note pad. Its first sheet is torn off and lies below; a pencil makes the pressed letters of the old password visible on the next sheet.
   At the title a line goes through these letters (ended), and a green key (new) stands beside them. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', DKG = '#1F5B3E';
  var ROWS = [['Olive tree', 0], ['Lemon tree', 1], ['Lavender', 2], ['Rosemary', 3]];
  var panel = function (B, T) {
    var d = T.d, c = d.c, x = B.x + 8, w = B.w - 16, y = B.y + 100, H = 372, i, hatch = '', ly = y + 196;
    // the marks of the pencil: short lines in rows, straight
    for (i = 0; i < 62; i++) hatch += d.line('M' + (x + 22 + i * (w - 44) / 61) + ' ' + (ly - 44 + (i * 7) % 9) + 'V' + (ly + 44 - (i * 5) % 11), '#8794AE', 2.6);
    var ring = function (j) { var X = x + 34 + j * (w - 68) / 8; return d.line('M' + X + ' ' + (y + 34) + 'V' + (y - 10), T.INK, 3.4) + d.disc(X, y + 34, 5, '#fff', 1.4); };
    var word = function (col) { return T.svg('<text class="mono" x="' + (x + w / 2) + '" y="' + (ly + 14) + '" text-anchor="middle" style="font-size:42px;font-weight:700;fill:' + col + '">olive-pot-7703</text>'); };
    var s = T.svg(d.box(x + 7, y + 8, w, H, 5, c.mid, 1.6) + d.box(x, y, w, H, 5, '#fff', 1.8) + d.box(x, y, w, 50, 5, c.blue, 1.8) + d.many(9, ring) + d.many(2, function (q) { return d.line('M' + (x + 26) + ' ' + (y + 292 + q * 40) + 'H' + (x + w - 26), '#C3D1E8', 1.4); }));
    s += T.g('tn', T.row(x + 26, y + 70, 34, 'The next sheet', 24, { b: 1, c: T.MUT }));
    s += T.g('ht', T.svg('<g opacity=".55">' + hatch + '</g>')) + T.g('wd', word('#24345A')) + T.g('wr', word('#A03E28'));
    // the pencil
    s += T.g('pe', T.svg(d.shape('M' + (x + 40) + ' ' + (ly + 58) + 'l-11 28 26 0z', '#F1E3CC', 1.6) + d.shape('M' + (x + 40) + ' ' + (ly + 58) + 'l-4 10 8 0z', T.INK, 0) + d.box(x + 29, ly + 86, 26, 84, 3, c.deep, 1.6) + d.box(x + 29, ly + 170, 26, 16, 3, c.clay, 1.6)), x + 40, ly + 90);
    // the first sheet, torn off
    s += T.g('t1', T.svg(d.slip(x + 14, y + H + 30, w - 28, 88, '#F4F7FC')) + T.row(x + 36, y + H + 34, 44, 'The first sheet: torn off', 24, { b: 1 }) + T.row(x + 36, y + H + 72, 34, 'The code of today', 21, { c: T.MUT }));
    // the cure
    s += T.g('en', T.svg(d.line('M' + (x + 24) + ' ' + (ly + 1) + 'H' + (x + w - 24), OK, 6)) + T.row(x, ly + 40, 44, 'ended', 34, { b: 2, c: DKG, w: w, al: 'center' }));
    s += T.g('nk', T.svg(d.box(x + 14, y + H + 30, w - 28, 92, 14, c.green, 1.8, OK) + d.key(x + 74, y + H + 72, 1.7, OK)) + T.row(x + 190, y + H + 30, 92, 'new', 44, { b: 2, c: DKG }), x + w / 2, y + H + 70);
    return T.top('h0', '', 'Old code, still readable') + T.top('h1', '', 'The password is there', T.CLAY) + T.top('h2', '', 'Changed, not only deleted', OK) + s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 4, w = b.w, s = T.t(x, y, 'Plants', 30, { b: 2 });
    ROWS.forEach(function (q, i) { var Y = y + 56 + i * 62; s += T.svg(T.box(x, Y, w, 52, 12, '#fff', 1.3, '#A9B9D6')) + T.row(x + 14, Y, 52, q[0], 22) + T.g('q' + i, T.svg(T.box(x, Y, w, 52, 12, '#F6D5CB', 1.4, '#B24A31')) + T.row(x + 14, Y, 52, q[0], 22, { c: T.CLAY }) + T.row(x + 14, Y, 52, '1 euro', 23, { b: 2, c: T.CLAY, w: w - 28, al: 'right' }), x + w / 2, Y + 26); });
    return s + T.g('od', T.svg(T.box(x, y + 316, w, 58, 14, '#F6D5CB', 1.4, '#B24A31')) + T.row(x, y + 316, 58, '26 orders', 27, { b: 2, c: T.CLAY, w: w, al: 'center' }), x + w / 2, y + 345);
  };
  sc = k.scr({ id: 'o64', open: 1, pair: 'cu11-greenhouse', clean: 1, tag: 'Oskar, owner', app: 'Greenleaf', field: false, sad: [2, '@wrong'], three: [5, '@history'], off: [7, '@secret'], ray: [1, '@web'],
    cue: { want: ['Password deleted', [4, '@deleted']], got: ['Password still works', [6, '@opened']] }, panel: panel, body: body });
  var Z = [7, '@secret'];
  sc.play('q0', {}, []); [1, 2, 3].forEach(function (i) { sc.play('q' + i, { o: 0 }, [[2, '@all', { o: 1 }, 200, -i * 220]]); }); sc.play('od', { o: 0 }, [[2, '@twenty', { o: 1 }, 260]]);
  sc.play('h0', {}, [[5, '@password', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[5, '@password', { o: 1 }, 260, -180], [7, Z[1], { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[7, Z[1], { o: 1 }, 260, -200]]);
  sc.play('t1', {}, [[7, Z[1], { o: 0 }, 160]]); sc.play('tn', {}, []);
  sc.play('ht', { o: 0 }, [[5, '@old', { o: 1 }, 400]]); sc.play('wd', { o: 0 }, [[5, '@old', { o: 1 }, 400, -200], [5, '@password', { o: 0 }, 160], [7, Z[1], { o: 1 }, 200]]); sc.play('wr', { o: 0 }, [[5, '@password', { o: 1 }, 200], [7, Z[1], { o: 0 }, 160]]);
  sc.play('pe', { x: 0 }, [[5, '@old', { x: 330 }, 900], [7, Z[1], { o: 0 }, 160]]);
  sc.play('en', { o: 0 }, [[7, '@end', { o: 1 }, 260]]); sc.play('nk', { o: 0 }, [[7, '@end', { o: 1 }, 260, -300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Secrets', 'and access'], ['Few people can read a secret,', 'and you can end it'], { on: 7, wait: '@secret+800' }, '@few', 92) + t.promise(92, 470, [['End a leaked password', '@end'], ['See who can read a secret', '@see'], ['Let a rule help', '@rule']], 8) };
  };
})();
