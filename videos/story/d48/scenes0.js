/* Step 1, the opening in three parts: Henry in the shop for old books, the order page on his phone, and behind the scene a customs gate. The paper at the gate and the parcel on the scale have the same name, 1.4.2.
   Their numbers are different: 6bb1 on the paper, 9239 on the parcel, in red. At the title the parcel with 6bb1 stands on the scale, both numbers are green, and the gate is open. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', Z = k.X.gate;
  var panel = function (B, T) {
    var x = B.x, y = B.y + 92, p = Z.P, b = Z.B, px = x + p[0], py = y + p[1], bx = x + b[0], by = y + b[1], C = T.d.c;
    var name = function (id, X0, Y0, w, c, bg, st) { return T.g(id, T.svg(T.box(X0, Y0, w, 50, 8, bg, 2, st)) + T.row(X0, Y0, 50, '1.4.2', 32, { b: 2, c: c, w: w, al: 'center' }), X0 + w / 2, Y0 + 25); };
    var seal = function (id, X0, Y0, s, kind) { return T.g(id, T.svg(Z.seal(X0, Y0, kind)) + T.row(X0 + 38, Y0, 46, s, 25, { b: 2, c: kind === 'bad' ? '#A03E28' : kind === 'ok' ? '#1F5B3E' : 0 }), X0 + 58, Y0 + 23); };
    return T.top('h0', '', 'A program goes to the shop') + T.top('h1', '', 'The same name') + T.top('h2', '', 'But another content', T.CLAY) + T.top('h3', '', 'The same number', OK)
      + T.svg(Z.frame(x, y)) + T.g('gs', T.svg(Z.shut(x, y))) + T.g('go', T.svg(Z.open(x, y))) + T.row(x, y, 48, 'The way to production', 24, { b: 2, w: 452, al: 'center' }) + T.svg(Z.paper(x, y) + Z.scale(x, y) + Z.parcel(x, y))
      + T.row(px, py + 12, 34, 'Tested', 23, { b: 1, w: p[2], al: 'center' }) + name('n1', px + 16, py + 54, 116, 0, '#F4F7FC', '#8EA3C6') + name('n2', bx + 47, by + 22, 116, 0, '#fff', '#8EA3C6') + name('m1', px + 16, py + 54, 116, '#fff', C.deep, C.deep) + name('m2', bx + 47, by + 22, 116, '#fff', C.deep, C.deep)
      + seal('s1', px + 16, py + 132, '6bb1') + seal('s2', bx + 47, by + 98, '9239', 'bad') + seal('g1', px + 16, py + 132, '6bb1', 'ok') + seal('g2', bx + 47, by + 98, '6bb1', 'ok');
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.t(x, y + 2, 'Your order', 27, { b: 2 }) + T.line('p1', x, y + 52, w, 'One book', '20 euros') + T.line('p2', x, y + 108, w, 'Voucher', 'BOOK10') + T.btn('bt', x, y + 172, w, 'Order')
      + T.g('nt', T.svg(T.dash(x, y + 244, w, 84, 12)) + T.row(x, y + 244, 84, 'Two euros off', 22, { c: T.MUT, w: w, al: 'center' })) + T.note('er', x, y + 244, w, ['Full price paid:', '20 euros'], 'bad');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu12-books', clean: 1, tag: 'Henry, customer', app: 'Bookshop', field: false, sad: [2, '@full'], three: [3, '@team'], off: [6, '@cure'], ray: [1, '@orders'],
    cue: { want: ['Voucher counted', [1, '@voucher']], got: ['Full price paid', [2, '@full']] }, panel: panel, body: body });
  var P = function (id, on, L) { sc.play(id, on ? {} : { o: 0 }, L || []); }, IN = function (a, b, ms, lead) { return [a, b, { o: 1 }, ms || 240, lead || 0]; }, OUT = function (a, b, ms, lead) { return [a, b, { o: 0 }, ms || 180, lead || 0]; };
  ['p1', 'p2', 'bt'].forEach(function (q) { P(q, 1); }); P('nt', 0, [IN(1, '@two'), OUT(2, '@full')]); P('er', 0, [IN(2, '@full', 220, -120)]);
  [[null, [4, '@same'], 'h0'], [[4, '@same'], [5, '@wrong'], 'h1'], [[5, '@wrong'], [6, '@cure'], 'h2'], [[6, '@cure'], null, 'h3']].forEach(function (q) { P(q[2], !q[0], (q[0] ? [IN(q[0][0], q[0][1], 260, -180)] : []).concat(q[1] ? [OUT(q[1][0], q[1][1])] : [])); });
  P('gs', 1, [OUT(6, '@cure', 300)]); P('go', 0, [IN(6, '@cure', 300, -200)]); P('n1', 1, [OUT(4, '@same'), IN(5, '@wrong')]); P('n2', 1, [OUT(4, '@same'), IN(5, '@wrong')]); P('m1', 0, [IN(4, '@same'), OUT(5, '@wrong')]); P('m2', 0, [IN(4, '@same', 240, -160), OUT(5, '@wrong')]);
  P('s1', 0, [IN(5, '@wrong'), OUT(6, '@cure')]); P('s2', 0, [IN(5, '@wrong', 240, -200), OUT(6, '@cure')]); P('g1', 0, [IN(6, '@cure', 260, -200)]); P('g2', 0, [IN(6, '@cure', 260, -200)]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 80, ['From test to', 'production', 'with GitOps'], ['One image, moved by its number'], { on: 6, wait: '@cure+800' }, '@number+300', 82) + t.promise(92, 440, [['Send exactly what you tested', '@tested'], ['Let Git hold the number', '@gitops'], ['Ask a colleague to read it', '@pull']], 7) };
  };
})();
