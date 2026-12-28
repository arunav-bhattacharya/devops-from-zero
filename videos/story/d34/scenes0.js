/* Step 1, the opening in three parts: Frank in his hallway, the email on his phone, and behind the scene a sheet of twelve stamps. Each stamp is one setting. The sheet of test becomes the sheet of production, and one stamp stays as it was.
   At the title all twelve stamps come from one printing plate, green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#1F5B3E', BADI = 4;
  var panel = function (B, T) {
    var d = k.pen34 = T.d, W = 126, HH = 98, GX = 12, GY = 11, x0 = B.x + (B.w - 3 * W - 2 * GX) / 2, y0 = B.y + 96, X = function (i) { return x0 + (i % 3) * (W + GX); }, Y = function (i) { return y0 + Math.floor(i / 3) * (HH + GY); }, s = '', i, by = y0 + 4 * (HH + GY) + 8, w = 3 * W + 2 * GX;
    s += T.top('h0', '', 'The settings of the shop') + T.top('h1', '', 'One line is still old', T.CLAY) + T.top('h2', '', 'Written one time', '#2F7D55');
    var st = function (id, i, kind, word, c) { return T.g(id, T.svg(k.stamp34(d, X(i), Y(i), W, HH, kind)) + T.row(X(i), Y(i) + HH - 38, 26, word, 22, { b: 2, c: c, w: W, al: 'center' }), X(i) + W / 2, Y(i) + HH / 2); };
    for (i = 0; i < 12; i++) s += st('o' + i, i, 'old', 'test', T.MUT) + (i === BADI ? st('b' + i, i, 'bad', 'test', T.CLAY) : st('p' + i, i, 'calm', 'prod')) + st('g' + i, i, 'ok', 'prod', OK);
    s += T.g('c0', T.row(x0, by, 40, 'A copy of the test', 24, { c: T.MUT, w: w, al: 'center' })) + T.g('c1', T.svg(d.box(x0, by, w, 72, 10, '#FBEEEA', 1.8, '#B24A31') + k.known('database', x0 + 40, by + 36, 44, { state: 'dead' })) + T.t(x0 + 76, by + 9, 'The test database', 23, { b: 2, c: T.CLAY }) + T.t(x0 + 76, by + 38, 'Order 1250: Test Testman', 21.5, { c: T.CLAY }), x0 + w / 2, by + 36);
    s += T.g('pl', T.svg(k.plate34(d, x0, by, w, 72)), x0 + w / 2, by + 36);
    return s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, R = function (i, a, v, q) { return T.row(x, y + 104 + i * 42, 38, a, 21, { c: T.MUT }) + T.row(x + (q || 84), y + 104 + i * 42, 38, v, 21.5, { b: 1 }); };
    return T.g('or', T.svg(T.box(x, y - 2, w, 82, 12, '#F3F6FB', 1.3)) + T.t(x + 14, y + 8, 'His order', 21, { c: T.MUT }) + T.t(x + 14, y + 38, 'Earl Grey tea', 23, { b: 2 }) + T.g('eu', T.row(x + 14, y + 7, 28, '40 euros', 22, { b: 2, w: w - 28, al: 'right' })))
      + T.g('ma', R(0, 'From', 'Teashop') + R(1, 'To', 'frank@example.com', 48) + R(2, 'Subject', 'Your order 1250') + T.svg('<path d="M' + x + ' ' + (y + 96) + 'h' + w + 'M' + x + ' ' + (y + 236) + 'h' + w + '" stroke="#C6D1E4" stroke-width="1.4"/>'))
      + T.g('m0', T.t(x, y + 250, 'Thank you,', 25, { b: 1 })) + T.g('m1', T.svg(T.box(x - 6, y + 284, w + 12, 40, 9, '#F6D5CB', 0)) + T.row(x + 4, y + 284, 40, 'Test Testman,', 26, { b: 2, c: T.CLAY })) + T.g('m2', T.t(x, y + 332, 'for your order 1250:', 24, { b: 1 })) + T.g('m3', T.svg(T.box(x - 6, y + 364, w + 12, 40, 9, '#F6D5CB', 0)) + T.row(x + 4, y + 364, 40, 'one test product', 25, { b: 2, c: T.CLAY }))
      + T.g('tw', T.svg(T.box(x, y + 420, w, 60, 12, '#F6D5CB', 1.3, '#CF8F7C')) + T.row(x + 14, y + 420, 60, 'Today', 22, { c: T.MUT }) + T.row(x + 14, y + 420, 60, '200 emails', 26, { b: 2, c: T.CLAY, w: w - 28, al: 'right' }));
  };
  sc = k.scr({ id: 'o34', open: 1, pair: 'cu10-hallway', clean: 1, field: false, tag: 'Frank, a customer', app: 'Mail', body: body, sad: [2, '@test'], ray: [1, '@tea'], three: [5, '@settings'], off: [7, '@module'],
    cue: { want: ['Your tea order', [1, '@email']], got: ['Test Testman', [2, '@testman']] }, panel: panel });
  sc.play('ma', { in: 1 }, [[1, '@email']]); [['m0', '@thank'], ['m1', '@test'], ['m2', '@order'], ['m3', '@test#2']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[2, q[1]]]); }); sc.play('tw', { in: 1 }, [[4, '@two']]);
  sc.play('h0', {}, [[5, '@one', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[5, '@one', { o: 1 }, 260, -180], [7, '@module', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[7, '@write', { o: 1 }, 260]]);
  for (var i = 0; i < 12; i++) {
    if (i === BADI) { sc.play('o' + i, {}, [[5, '@old', { o: 0 }, 240]]); sc.play('b' + i, { o: 0 }, [[5, '@one', { o: 1 }, 240], [7, '@module', { o: 0 }, 220]]); }
    else { sc.play('o' + i, {}, [[5, '@copy', { o: 0 }, 220, -i * 60 - 60]]); sc.play('p' + i, { o: 0 }, [[5, '@copy', { o: 1 }, 220, -i * 60], [7, '@module', { o: 0 }, 220]]); }
    sc.play('g' + i, { y: 60, o: 0 }, [[7, '@write', { y: 0, o: 1 }, 420, -(3 - Math.floor(i / 3)) * 200 - 100]]);
  }
  sc.play('c0', { o: 0 }, [[5, '@copy', { o: 1 }, 240], [6, '@looked', { o: 0 }, 180]]); sc.play('c1', { o: 0 }, [[6, '@looked', { o: 1 }, 260, -180], [7, '@module', { o: 0 }, 220]]); sc.play('pl', { o: 0 }, [[7, '@module', { o: 1 }, 300, -260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['One module for', 'test and', 'production'], ['A folder with the settings,', 'written one time'], { on: 7, wait: '@module+800' }, '@one+300', 78) + t.promise(92, 480, [['Write one module', '@write'], ['Use it two times', '@use'], ['Test it with no real server', '@test']], 8) };
  };
})();
