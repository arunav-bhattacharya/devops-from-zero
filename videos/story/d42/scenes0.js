/* Step 1, the opening in three parts: Adam at his kitchen table with the page of Bookshop on his phone, and behind the scene a split-flap board as in an old station. Its flap hangs between 4 and 6.
   Three lamps below it show what each copy of the shop says. At the title the board shows one clear 6 in green, and all lamps say 6. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', DK = '#22304F';
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 104, FH = 304, CY = y + 78, H = 200, X = [x + 22, x + 178, x + 308], W = [124, 122, 122], LX = [x + 78, x + w / 2, x + w - 78], LY = y + 392;
    // half of a flap: up = the upper half. The digit is cut at the middle line
    var half = function (i, v, up, fill) { var h = H / 2 - 2; return T.svg(T.box(X[i], CY + (up ? 0 : H / 2 + 2), W[i], h, 7, fill || DK, 1.4)) + '<div class="a" style="left:' + X[i] + 'px;top:' + (CY + (up ? 0 : H / 2 + 2)) + 'px;width:' + W[i] + 'px;height:' + h + 'px;overflow:hidden">' + T.row(0, up ? 0 : -(H / 2 + 2), H, v, 172, { b: 2, c: '#fff', w: W[i], al: 'center' }) + '</div>'; };
    var full = function (id, v, fill) { return T.g(id, half(0, v, 1, fill) + half(0, v, 0, fill), X[0] + W[0] / 2, CY + H / 2); };
    var lamp = function (id, i, v, fill, st, c) { return T.g(id, T.svg(d.disc(LX[i], LY, 42, fill, 2.2, st)) + T.row(LX[i] - 42, LY - 40, 80, v, 46, { b: 2, c: c, w: 84, al: 'center' }), LX[i], LY); };
    return T.top('h0', '', 'One price is changed') + T.top('h1', '', 'The board is stuck', T.CLAY) + T.top('h2', '', 'Two old starts', T.CLAY) + T.top('h3', '', 'One price again', OK)
      // the board hangs from two rods
      + T.svg(T.box(x + 86, y - 22, 10, 24, 0, d.c.mid, 1.3) + T.box(x + w - 96, y - 22, 10, 24, 0, d.c.mid, 1.3) + T.box(x, y, w, FH, 10, d.c.mid, 1.8) + T.box(x, y, w, 56, 10, d.c.deep, 1.8) + T.box(x + 10, y + 64, w - 20, FH - 76, 6, '#F4F7FC', 1.4) + d.disc(x + 162, CY + H - 16, 7, DK, 0))
      + T.row(x, y, 56, 'Delivery, euros', 27, { b: 2, c: '#fff', w: w, al: 'center' })
      + half(1, '0', 1) + half(1, '0', 0) + half(2, '0', 1) + half(2, '0', 0) + full('f4', '4') + T.g('u6', half(0, '6', 1), X[0] + 60, CY + 50)
      + full('g6', '6', d.c.ok) + T.svg([0, 1, 2].map(function (i) { return T.box(X[i] - 5, CY + H / 2 - 7, 7, 14, 2, d.c.mid, 1.1) + T.box(X[i] + W[i] - 2, CY + H / 2 - 7, 7, 14, 2, d.c.mid, 1.1); }).join(''))
      + T.g('lf', T.svg(d.shape('M' + (X[0] - 2) + ' ' + (CY + H / 2) + 'H' + (X[0] + W[0] + 2) + 'L' + (X[0] + W[0] + 9) + ' ' + (CY + H / 2 + 27) + 'H' + (X[0] - 9) + 'Z', d.c.red, 1.6) + d.line('M' + (X[0] + 26) + ' ' + (CY + H / 2 + 14) + 'H' + (X[0] + W[0] - 26), '#fff', 5) + T.cross(X[0] + W[0] + 3, CY + H / 2 + 13, 13)), X[0] + 60, CY + H / 2)
      // the three copies of the shop
      + T.svg(LX.map(function (q) { return d.line('M' + q + ' ' + (y + FH) + 'V' + (LY - 42), 0, 2.2) + T.box(q - 13, LY - 54, 26, 14, 2, d.c.mid, 1.3) + d.disc(q, LY, 42, '#EEF1F6', 2, d.c.grey); }).join(''))
      + [0, 1, 2].map(function (i) { return lamp('l' + i, i, i === 1 ? '6' : '4', i === 1 ? d.c.blue : d.c.clay, i === 1 ? d.c.deep : d.c.red, i === 1 ? d.c.deep : T.CLAY) + lamp('g' + i, i, '6', d.c.green, d.c.ok, '#1F5B3E') + T.g('s' + i, T.row(LX[i] - 74, LY + 46, 30, i === 1 ? 'New start' : 'Old start', 23, { b: 1, c: i === 1 ? 0 : T.CLAY, w: 148, al: 'center' }), LX[i], LY + 60); }).join('')
      + T.g('c3', T.row(x, LY + 46, 30, 'Three copies of the shop', 23, { b: 1, c: T.MUT, w: w, al: 'center' }), x + w / 2, LY + 60)
      + T.g('ag', T.row(x, LY + 46, 32, 'All copies started again', 25, { b: 2, c: '#1F5B3E', w: w, al: 'center' }), x + w / 2, LY + 60);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w, d = T.d, cw = 132;
    return T.g('pg', T.t(x, y, 'Travel guide', 26, { b: 2 }) + T.svg(d.box(x + w / 2 - cw / 2, y + 44, cw, 146, 6, '#3F7C86', 1.6) + d.line('M' + (x + w / 2 - cw / 2 + 12) + ' ' + (y + 44) + 'v146', '#fff', 1.6) + k.known.sign('bookshop', x + w / 2 + 6, y + 117, 64, '#fff')) + T.line('bk', x, y + 206, w, 'Book', '12.00 euros') + T.btn('bt', x, y + 330, w, 'Order'))
      + T.svg(T.dash(x, y + 262, w, 50, 12)) + T.line('p4', x, y + 262, w, 'Delivery', '4.00 euros') + T.g('p6', T.svg(T.box(x, y + 262, w, 50, 12, '#F6D5CB', 1.4, '#B24A31')) + T.row(x + 14, y + 262, 50, 'Delivery', 21, { c: T.CLAY }) + T.row(x + 14, y + 262, 50, '6.00 euros', 21, { b: 2, c: T.CLAY, w: w - 28, al: 'right' }), x + w / 2, y + 287)
      + T.g('no', T.svg(T.box(x - 4, y - 4, w + 8, 396, 0, '#fff', 0) + T.dash(x, y + 130, w, 110, 14)) + T.row(x, y + 146, 40, 'Page closed', 26, { b: 2, w: w, al: 'center' }) + T.row(x, y + 188, 34, 'No order', 23, { b: 1, c: T.CLAY, w: w, al: 'center' }), x + w / 2, y + 185);
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu6-table', clean: 1, tag: 'Adam, customer', app: 'Bookshop', field: false, sad: [2, '@six'], three: [4, '@days'], off: [7, '@configmap'], ray: [1, '@travel'],
    cue: { want: ['6 euros', [2, '@now']], got: ['4 euros, then 6', [2, '@six']] }, panel: panel, body: body });
  sc.play('p4', { o: 0 }, [[1, '@four', { o: 1 }, 240, -120], [2, '@again', { o: 0 }, 160]]); sc.play('p6', { o: 0 }, [[2, '@six', { o: 1 }, 220, -120]]); sc.play('pg', {}, []); sc.play('bk', {}, []); sc.play('bt', {}, []);
  sc.play('no', { o: 0 }, [[3, '@closes', { o: 1 }, 260]]);
  // the head line
  [[null, [5, '@two'], 'h0'], [[5, '@two'], [6, '@reads'], 'h1'], [[6, '@reads'], [7, '@configmap'], 'h2'], [[7, '@configmap'], null, 'h3']].forEach(function (q) { sc.play(q[2], q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  // the board: 4 stands there, the upper half turns to 6, and the leaf hangs in the middle
  sc.play('f4', {}, [[7, '@configmap', { o: 0 }, 160]]); sc.play('u6', { o: 0 }, [[4, '@six', { o: 1 }, 120], [7, '@configmap', { o: 0 }, 160]]);
  sc.play('lf', { y: -44, o: 0 }, [[5, '@two', { o: 1 }, 60], [5, '@two', { y: 0 }, 320, -60], [7, '@configmap', { o: 0 }, 160]]); sc.play('g6', { o: 0 }, [[7, '@configmap', { o: 1 }, 240, -160]]);
  ['@two', '@three', '@old'].forEach(function (q, i) { sc.play('l' + [0, 2, 1][i], { o: 0 }, [[5, i === 1 ? '@two' : i ? '@old' : '@two', { o: 1 }, 220, i === 1 ? -240 : 0], [7, '@start', { o: 0 }, 160, i * -160]]); sc.play('g' + i, { o: 0 }, [[7, '@start', { o: 1 }, 220, i * -160 - 100]]); });
  [0, 1, 2].forEach(function (i) { sc.play('s' + i, { o: 0 }, [[6, '@starts', { o: 1 }, 240, i * -120], [7, '@configmap', { o: 0 }, 160]]); });
  sc.play('c3', {}, [[6, '@starts', { o: 0 }, 160, 260]]); sc.play('ag', { o: 0 }, [[7, '@again', { o: 1 }, 260, 200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['ConfigMap', 'and Secret'], ['The settings of an app,', 'outside of its image'], { on: 7, wait: '@configmap+800' }, '@after+500', 92) + t.promise(92, 470, [['Give an app its settings', '@give'], ['Learn when a change arrives', '@learn'], ['See what a Secret hides', '@hides']], 8) };
  };
})();
