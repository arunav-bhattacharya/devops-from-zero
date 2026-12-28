/* Step 1, the opening in three parts: Edith at her desk with a letter of her bank, the letter large, and behind the scene the door of the payments with a letter slot.
   Letters with an empty line "From:" go in, also the one from the newsletter. At the title a reader stands above the slot: the letter of the checkout goes in, the one of the newsletter lies on the floor. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, c = d.c, x = B.x, w = B.w, y = B.y + 92, m = x + w / 2, LW = 250, LH = 112, LY = y + 212, FY = y + 420;
    var env = function (id, yy, fill, from, col, stamp) { var X = m - LW / 2; return T.g(id, T.svg(d.box(X, yy, LW, LH, 6, fill, 1.7) + d.line('M' + X + ' ' + (yy + 5) + 'L' + m + ' ' + (yy + 40) + 'L' + (X + LW) + ' ' + (yy + 5), 0, 1.4) + (stamp ? d.box(X + 40, yy + 58, LW - 80, 40, 6, '#fff', 2.4, col) : d.line('M' + (X + 84) + ' ' + (yy + 90) + 'h142', '#8794AE', 1.8, '5 6'))) + (stamp ? T.row(X + 40, yy + 58, 40, from, 24, { b: 2, c: col, w: LW - 80, al: 'center' }) : T.row(X + 18, yy + 64, 34, 'From:', 23, { b: 1, c: col })), m, yy + LH / 2); };
    return T.top('h0', '', 'From: nobody knows') + T.top('h1', '', 'From: nobody knows', T.CLAY) + T.top('h2', '', 'From: checkout', OK)
      + T.svg(d.box(x - 8, FY, w + 16, B.y + 632 - FY, 4, '#EEF2F8', 1.3) + d.box(x + 22, y - 6, w - 44, FY - y + 6, 6, c.mid, 1.8) + d.box(x + 48, y + 214, w - 96, 184, 4, '#D3E0F5', 1.4) + d.many(2, function (q) { return d.box(x + 15, y + 30 + q * 330, 13, 46, 2, '#8FA2BF', 1.3); }))
      + env('l1', LY, '#fff', '', T.INK) + env('l2', LY, '#fff', '', T.INK) + env('ln', LY, c.clay, 'newsletter', T.CLAY, 1) + env('l3', LY, '#fff', '', T.INK) + env('l4', LY, c.clay, '', T.CLAY) + env('lc', LY, c.green, 'checkout', OK, 1)
      // the upper part of the door hides a letter that went in
      + T.svg(d.box(x + 22, y - 6, w - 44, 214, 6, c.mid, 1.8) + d.box(m - 100, y + 14, 200, 50, 6, '#fff', 1.6) + d.disc(x + w - 46, y + 128, 13, '#E3B65B', 1.6) + d.disc(x + w - 46, y + 128, 5, '#fff', 1.1) + d.box(m - 142, y + 168, 284, 38, 7, c.deep, 1.6) + d.box(m - 130, y + 180, 260, 14, 5, '#22304F', 1.2)) + T.row(m - 100, y + 14, 50, 'payments', 27, { b: 2, w: 200, al: 'center' })
      + T.g('rd', T.svg(d.box(m - 100, y + 82, 200, 68, 9, '#22304F', 1.6) + d.box(m - 88, y + 94, 176, 44, 6, '#E9F5EC', 1.2) + T.tick(m - 64, y + 116, 12)) + T.row(m - 44, y + 94, 44, 'checkout', 23, { b: 2, c: OK }), m, y + 116)
      + env('fl', FY + 6, c.clay, 'newsletter', T.CLAY, 1);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, d = T.d, bx = function (id, yy, s) { return T.svg(d.box(x, yy, w, 62, 10, '#fff', 1.4, '#A9B9D6') + d.box(x + 18, yy + 16, 30, 30, 4, '#fff', 2)) + T.row(x + 66, yy, 62, s, 26, { b: 1 }); };
    return T.svg(d.shape('M' + (x + 4) + ' ' + (y - 44) + 'l17-11 17 11z', '#2E5FB4', 0) + d.many(3, function (q) { return d.box(x + 8 + q * 11, y - 42, 5, 13, 0, '#2E5FB4', 0); }) + d.box(x + 4, y - 28, 34, 5, 0, '#2E5FB4', 0))
      + T.t(x, y + 10, 'Did you make<br>this payment?', 29, { b: 2 }) + T.sum('sm', x, y + 104, w, 'Wheelhouse', '480.00 euros', { z: 36 }) + bx('a', y + 230, 'Yes') + bx('b', y + 306, 'No')
      + T.g('pen', T.svg('<path d="M' + (x + 20) + ' ' + (y + 322) + 'l27 29m2-32l-31 34" fill="none" stroke="#A03E28" stroke-width="5" stroke-linecap="round"/>'), x + 33, y + 337)
      + T.svg(d.many(3, function (q) { return d.box(x, y + 404 + q * 26, [w, w - 40, w - 130][q], 9, 4, '#DCE3EF', 0); })) + T.t(x, y + 494, 'Send this letter back.', 21, { c: T.MUT });
  };
  sc = k.scr({ id: 'i1', open: 1, pair: 'cu5-letters', clean: 1, screen: 'window', title: 'Your bank', tag: 'Edith, customer', sad: [2, '@not'], three: [3, '@program'], off: [6, '@istio'],
    cue: { want: ['Only checkout may pay', [2, '@bicycle']], got: ['Anyone inside may pay', [4, '@took']] }, panel: panel, body: body });
  sc.play('pen', { s: 1.4, o: 0 }, [[2, '@not', { s: 1, o: 1 }, 260]]);
  sc.play('h0', {}, [[5, '@who', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@who', { o: 1 }, 240, -160], [6, '@istio', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@name', { o: 1 }, 260]]);
  var IN = { y: -150 };
  sc.play('l1', {}, [[3, '@one', IN, 620], [3, '@sends', { o: 0 }, 60, -300]]);
  sc.play('l2', { y: 60, o: 0 }, [[3, '@sends', { y: 0, o: 1 }, 380, -100], [4, '@there', IN, 520], [4, '@there', { o: 0 }, 60, -540]]);
  sc.play('ln', { y: 60, o: 0 }, [[4, '@there', { y: 0, o: 1 }, 380, -560], [4, '@took', IN, 760], [4, '@money', { o: 0 }, 60, -700]]);
  sc.play('l3', { y: 60, o: 0 }, [[5, '@not', { y: 0, o: 1 }, 380], [5, '@who', { o: 0 }, 160]]); sc.play('l4', { o: 0 }, [[5, '@who', { o: 1 }, 160], [6, '@istio', { o: 0 }, 200]]);
  sc.play('rd', { s: .8, o: 0 }, [[6, '@name', { s: 1, o: 1 }, 280]]); sc.play('lc', { y: 60, o: 0 }, [[6, '@name', { y: 0, o: 1 }, 380, -160], [6, '@prove', { y: -44 }, 620]]);
  sc.play('fl', { y: -90, o: 0 }, [[6, '@list', { o: 1 }, 160], [6, '@list', { y: 0 }, 480, -160]]);
  S[1] = function () {
    var h = sc.html.replace(/<circle[^>]*r="6" fill="#(DE6F62|E3B65B|6FAF7E)"\/>/g, '');
    return { bare: 1, go: sc.all(7), s: t.light() + h + t.name(84, 86, ['Istio'], ['A proven name for each program,', 'a list of callers for each service'], { on: 6, wait: '@istio+800' }, '@program+700', 112) + t.promise(92, 400, [['Prove the name', '@prove'], ['Hide the text', '@hide'], ['Say who may call', '@say']], 7) };
  };
})();
