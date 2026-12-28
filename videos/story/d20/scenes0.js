/* Step 1, the opening in three parts: Adam behind his counter, the page of Nailbox on his phone, and behind the scene a shelf with the container of the shop and a bin below it.
   The order book is in the container. The update throws the container into the bin, with the book in it. At the title the book stands on the shelf beside the new container, in green, and only the empty old container is in the bin. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 92, sh = y + 208, cx = x + 8, cw = 262, ch = 196, cy = sh - ch, bx = x + 356, by = sh - 62, G = B.y + 632;
    // the old container goes from the shelf into the bin: this far
    var crate = function (px, py, fill, dark) { return T.box(px, py, cw, ch, 6, fill, 1.8) + d.many(16, function (q) { return d.line('M' + (px + 16 + q * 15.4) + ' ' + (py + 8) + 'v32', dark, 2.2); }) + T.box(px + 14, py + 48, cw - 28, ch - 62, 4, '#fff', 1.5) + [[0, 0], [cw - 14, 0], [0, ch - 12], [cw - 14, ch - 12]].map(function (q) { return T.box(px + q[0], py + q[1], 14, 12, 2, dark, 0); }).join(''); };
    var name = function (px, py, s) { return T.svg(T.box(px + 28, py + 9, 150, 32, 5, '#fff', 1.2)) + T.row(px + 28, py + 9, 32, s, 22, { b: 2, w: 150, al: 'center' }); };
    var book = function (id, px, py, fill, dark) { return T.g(id, T.svg(d.shape('M' + (px - 62) + ' ' + (py - 48) + 'h118a8 8 0 0 1 8 8v96h-118a8 8 0 0 1-8-8z', dark, 1.4) + T.box(px - 56, py + 36, 118, 14, 0, '#fff', 1.2) + T.box(px - 62, py - 54, 118, 92, 5, fill, 1.6) + d.line('M' + (px - 47) + ' ' + (py - 54) + 'v92', dark, 3) + T.box(px - 37, py - 42, 82, 64, 4, '#fff', 1)) + T.row(px - 37, py - 38, 28, 'Orders', 20.5, { b: 1, w: 82, al: 'center' }) + T.row(px - 37, py - 12, 30, '1,042', 26, { b: 2, w: 82, al: 'center' }), px, py); };
    var dy = G - 14 - sh, bw = 344, bt = G - 226, bcx = cx + cw / 2 + 46, dx = 46;
    k.OPEN = { dx: dx, dy: dy };
    var side = function (s) { return 'M' + (bcx + s * bw / 2) + ' ' + bt + 'L' + (bcx + s * (bw / 2 - 26)) + ' ' + G; };
    return T.top('h0', '', 'Orders in the container') + T.top('h1', '', 'A restart keeps them') + T.top('h2', '', 'All orders are gone', T.CLAY) + T.top('h3', '', 'The data stays', OK)
      // the bin, its back
      + T.svg(d.shape('M' + (bcx - bw / 2) + ' ' + bt + 'H' + (bcx + bw / 2) + 'L' + (bcx + bw / 2 - 26) + ' ' + G + 'H' + (bcx - bw / 2 + 26) + 'Z', '#EEF2F9', 0) + d.many(13, function (q) { var u = -1 + 2 * (q + 1) / 14; return d.line('M' + (bcx + u * bw / 2) + ' ' + bt + 'L' + (bcx + u * (bw / 2 - 26)) + ' ' + G, '#8EA0BF', 1.2); }))
      // the free place on the shelf, and the shelf
      + T.g('fp', T.svg(T.dash(bx - 72, sh - 128, 148, 122, 8)))
      // the old container with its book, and the new one
      + T.g('nw', T.svg(crate(cx, cy, d.c.deep, '#1D3F7C')) + name(cx, cy, 'Nailbox') + T.g('nn', T.svg(T.dash(cx + 60, cy + 66, 142, 104, 8)) + T.row(cx + 60, cy + 66, 104, 'No orders', 22, { b: 1, c: T.CLAY, w: 142, al: 'center' })))
      + T.g('old', T.svg(crate(cx, cy, d.c.deep, '#1D3F7C')) + T.g('gr', T.svg(crate(cx, cy, '#C9D3E3', '#8C99B0'))) + name(cx, cy, 'Nailbox') + T.g('em', T.row(cx, cy + 82, 72, 'Empty', 24, { b: 1, c: T.MUT, w: cw, al: 'center' })) + book('b1', cx + cw / 2, cy + 116, d.c.deep, '#1D3F7C') + book('b2', cx + cw / 2, cy + 116, '#B24A31', '#7E2F1D') + T.g('ok', T.svg(T.tick(cx + cw - 38, cy + 74, 15)), cx + cw - 38, cy + 74), cx + cw / 2, cy + ch / 2)
      + T.svg(T.box(x, sh, w, 16, 3, d.c.mid, 1.6) + d.shape('M' + (x + 30) + ' ' + (sh + 16) + 'h22v26z', d.c.blue, 1.4) + d.shape('M' + (x + w - 30) + ' ' + (sh + 16) + 'h-22v26z', d.c.blue, 1.4))
      + book('b3', bx + 2, by, '#3C9A6B', '#1F6343') + T.g('tk', T.svg(T.tick(bx + 62, by - 56, 17)), bx + 62, by - 56)
      // the bin, its front
      + T.svg(d.line(side(-1) + side(1) + 'M' + (bcx - bw / 2 + 26) + ' ' + G + 'h' + (bw - 52), 0, 2.4) + T.box(bcx - bw / 2 - 8, bt - 7, bw + 16, 14, 7, d.c.mid, 1.6));
  };
  // the page of the shop on the phone of Adam
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.g('hd', T.row(x + 2, y - 4, 30, 'Good morning, Adam', 21, { b: 1 })) + T.g('ld', T.svg(T.box(x, y + 38, w, 98, 14, '#F3F6FB', 1.3, '#A9B9D6')) + T.t(x + 16, y + 49, 'Orders', 20.5, { c: T.MUT })) + T.ring('rg', x + 34, y + 106, 13)
      + T.sum('su', x, y + 38, w, 'Orders', 'None', { bad: 1 }) + T.note('up', x, y + 152, w, ['Update installed', 'Yesterday evening'], 'hot') + T.line('np', x, y + 244, w, 'New page', 'Works', { ok: 1 })
      + T.sum('lo', x, y + 306, w, 'Lost', '1,042', { bad: 1 }) + T.line('pd', x, y + 418, w, 'Who paid?', 'Not known', { bad: 1 });
  };
  sc = k.scr({ id: 'n1', open: 1, pair: 'cu6-shop', clean: 1, tag: 'Adam, shop owner', app: 'Nailbox', icon: function (x, y) { return k.known.sign('nailbox', x, y, 18, '#24345A'); }, field: false, sad: [1, '@empty'], three: [4, '@container'], off: [7, '@volume'], ray: [1, '@app'], cue: { want: ['1,042 orders', [1, '@orders']], got: ['No orders', [1, '@empty']] }, panel: panel, body: body });
  sc.play('rg', {}, [[1, '@orders', { o: 0 }, 140]]); sc.turn && sc.turn('rg', [[1, '@adam', 2]]); sc.play('ld', {}, []); sc.play('su', { o: 0 }, [[1, '@empty', { o: 1 }, 220]]); sc.play('up', { in: 1 }, [[2, '@update']]); sc.play('np', { in: 1 }, [[2, '@page']]);
  sc.play('lo', { in: 1 }, [[3, '@one']]); sc.play('pd', { in: 1 }, [[3, '@paid']]);
  // the head line of the panel
  [[null, [5, '@restart']], [[5, '@restart'], [6, '@threw']], [[6, '@threw'], [7, '@volume']], [[7, '@stays'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  // the old container: it sleeps one time and comes back, then it falls into the bin
  var O = k.OPEN; sc.play('old', {}, [[5, '@restart', { s: .97, o: .35 }, 260], [5, '@keeps', { s: 1, o: 1 }, 300], [6, '@threw', { x: O.dx, y: -30 }, 320], [6, '@old', { x: O.dx, y: O.dy }, 560]]);
  sc.play('gr', { o: 0 }, [[7, '@volume', { o: 1 }, 240]]); sc.play('em', { o: 0 }, [[7, '@volume', { o: 1 }, 240]]);
  sc.play('b1', { o: 0 }, [[4, '@orders', { o: 1 }, 300], [6, '@file', { o: 0 }, 200, -60]]); sc.play('b2', { o: 0 }, [[6, '@file', { o: 1 }, 200], [7, '@volume', { o: 0 }, 200]]); sc.play('ok', { s: .4, o: 0 }, [[5, '@keeps', { s: 1, o: 1 }, 260, -200], [6, '@update', { o: 0 }, 160]]);
  sc.play('nw', { y: -40, o: 0 }, [[6, '@container', { y: 0, o: 1 }, 420, -500]]); sc.play('nn', {}, [[7, '@volume', { o: 0 }, 200]]);
  sc.play('fp', {}, [[7, '@data', { o: 0 }, 200]]); sc.play('b3', { y: -30, o: 0 }, [[7, '@data', { y: 0, o: 1 }, 420]]); sc.play('tk', { s: .4, o: 0 }, [[7, '@stays', { s: 1, o: 1 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Volumes'], ['A volume is a place for data', 'outside of the container'], { on: 7, wait: '@volume+800' }, '@place+700', 104) + t.promise(92, 400, [['Data in a volume', '@data'], ['A new container, the same data', '@replace'], ['Two containers that talk', '@connect']], 8) };
  };
})();
