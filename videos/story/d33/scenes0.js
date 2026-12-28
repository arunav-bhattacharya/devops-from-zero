/* Step 1, the opening in three parts: Zoe in the meeting room, her laptop with the orders of the store, and behind the scene two stock books on two desks. The book of Tom has the database with the orders, the book of Zoe is empty,
   and then a second database comes into it, red, and the new orders go there. At the title one green book with a lock stands between the two desks. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#1F5B3E', N = [1042, 1043, 1044];
  var panel = function (B, T) {
    var d = k.pen33 = T.d, x = B.x, W = 166, X = [x, x + B.w - W], by = B.y + 196, bh = 226, dy = by + bh, M = x + B.w / 2, s = '';
    s += T.top('h0', '', 'The list of Terraform') + T.top('h1', '', 'Only on one laptop', T.CLAY) + T.top('h2', '', 'A second database', T.CLAY) + T.top('h3', '', 'One state for all', '#2F7D55');
    // the shop above the books, and its way to the red one
    s += T.g('sh', T.svg(d.box(x, B.y + 104, B.w, 50, 9, '#fff', 1.6) + k.known('teashop', x + 32, B.y + 129, 34)) + T.row(x + 60, B.y + 104, 50, 'The shop', 23, { b: 2 }), M, B.y + 129);
    s += T.svg(X.map(function (q) { return k.desk33(d, q, dy, W, 128); }).join('')) + ['Tom', 'Zoe'].map(function (n, i) { return T.row(X[i], dy + 14, 44, n, 24, { b: 2, w: W, al: 'center' }); }).join('');
    var book = function (id, i, kind) { return T.g(id, T.svg(k.book33(d, X[i], by, W, bh, kind)), X[i] + W / 2, by + bh / 2); }, at = function (id, i, y, q, z, o) { return T.g(id, T.t(X[i] + 32, by + y, q, z, o)); };
    s += book('b0', 0, 'calm') + at('l0', 0, 14, 'List', 22, { b: 2 }) + at('s0', 0, 14, 'State', 22, { b: 2 }) + at('c0', 0, 62, 'calm-owl', 23, { b: 2 }) + at('c1', 0, 94, '4 orders', 21, { c: T.MUT });
    s += book('b1', 1, 'none') + book('b2', 1, 'bad') + at('l1', 1, 14, 'List', 22, { b: 2 }) + at('s1', 1, 14, 'State', 22, { b: 2 }) + at('e1', 1, 100, 'Empty', 26, { b: 2, c: T.MUT }) + at('r1', 1, 62, 'brave-fox', 23, { b: 2, c: T.CLAY }) + at('r2', 1, 94, 'new, empty', 21, { c: T.CLAY });
    s += N.map(function (n, i) { var px = X[1] + 32, py = by + 126 + i * 30; return T.g('p' + i, T.svg(d.box(px, py, 84, 27, 4, '#fff', 1.6, '#B24A31')) + T.row(px, py, 27, String(n), 21, { b: 2, c: T.CLAY, w: 84, al: 'center' }), px + 42, py + 13); }).join('');
    // the cure: one book on a stand between the two desks
    var gx = x + 40, gw = B.w - 80, gy = B.y + 132, gh = 262;
    s += T.g('g0', T.svg(k.stand33(d, M, gy + gh + 4, dy + 128 - gy - gh - 6) + k.book33(d, gx, gy, gw, gh, 'ok') + d.lock(gx + gw - 38, gy + 30, 1, '#2F7D55')) + T.t(gx + 36, gy + 14, 'State', 25, { b: 2, c: OK }) + T.t(gx + 36, gy + 68, 'tea-db-calm-owl', 24, { b: 2, c: OK }) + T.t(gx + 36, gy + 104, 'One database', 22, { c: T.MUT }) + T.svg(d.line('M' + (gx + 34) + ' ' + (gy + 158) + 'H' + (gx + gw - 20), '#BFDDC9', 1.6)) + T.t(gx + 36, gy + 174, 'For Tom and Zoe', 23, { b: 1, c: OK }) + T.t(gx + 36, gy + 208, 'One lock', 22, { c: T.MUT }), M, gy + gh / 2) + T.g('g1', T.svg(T.tick(gx + gw - 2, gy + 84, 19)), gx + gw - 2, gy + 84);
    return s;
  };
  // the screen of Zoe: the orders of the store, the shop, her terminal
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, ty = y + 408;
    return T.t(x, y - 4, 'Orders of the store', 22, { b: 1 }) + ['Assam', 'Sencha', 'Earl Grey', 'Rooibos'].map(function (q, i) { return T.line('o' + i, x, y + 32 + i * 48, w, String(1038 + i), q, { h: 42 }); }).join('')
      + T.g('nw', T.svg(T.dash(x, y + 230, w, 98, 14)) + T.row(x, y + 230, 98, 'This afternoon', 21, { c: T.MUT, w: w, al: 'center' })) + T.sum('no', x, y + 230, w, 'Since noon', '0 orders', { bad: 1 }) + T.line('sp', x, y + 342, w, 'The shop', 'open', { ok: 1, h: 48 })
      + T.g('tb', T.svg(T.box(x, ty, w, 132, 12, '#15171A', 0))) + T.cmd('t0', x + 14, ty + 10, '$ terraform apply', { z: 20 }) + T.cmd('t1', x + 14, ty + 42, 'Apply complete!', { z: 20, c: T.dark.ok }) + T.cmd('t2', x + 14, ty + 84, 'tea-db-brave-fox', { z: 20 });
  };
  sc = k.scr({ id: 'o33', open: 1, pair: 'zoe-meeting', clean: 1, tag: 'Zoe, engineer', title: 'Teashop', sad: [1, '@no'], three: [4, '@list'], off: [7, '@state'], ray: [1, '@store'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, fade: 580,
    cue: { want: ['One database', [4, '@built']], got: ['Two databases', [5, '@second']] }, panel: panel, body: body });
  [0, 1, 2, 3].forEach(function (i) { sc.play('o' + i, {}, []); });
  sc.play('nw', {}, [[1, '@no', { o: 0 }, 160]]); sc.play('no', { o: 0 }, [[1, '@no', { o: 1 }, 240, -120]]); sc.play('sp', { in: 1 }, [[2, '@open']]);
  sc.play('tb', { o: 0 }, [[3, '@change', { o: 1 }, 240]]); sc.play('t0', { in: 1 }, [[3, '@terraform']]); sc.play('t1', { in: 1 }, [[3, '@no']]); sc.play('t2', { in: 1 }, [[6, '@address']]);
  var Z = [7, '@state'];
    // the head line
    sc.play('h0', {}, [[4, '@only', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[4, '@only', { o: 1 }, 260, -180], [5, '@second', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[5, '@second', { o: 1 }, 260, -180], [Z[0], Z[1], { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[7, '@memory', { o: 1 }, 260]]);
    // the two books
    ['b0', 'c0', 'c1'].forEach(function (q) { sc.play(q, {}, [[7, '@memory', { o: 0 }, 260]]); }); sc.play('l0', {}, [[7, '@state', { o: 0 }, 160]]); sc.play('s0', { o: 0 }, [[7, '@state', { o: 1 }, 200, -160], [7, '@memory', { o: 0 }, 260]]);
    sc.play('b1', { o: 0 }, [[5, '@knew', { o: 1 }, 260], [5, '@second', { o: 0 }, 200]]); sc.play('b2', { o: 0 }, [[5, '@second', { o: 1 }, 240], [7, '@memory', { o: 0 }, 260]]); sc.play('e1', { o: 0 }, [[5, '@nothing', { o: 1 }, 240], [5, '@second', { o: 0 }, 160]]);
    sc.play('l1', { o: 0 }, [[5, '@knew', { o: 1 }, 260], [7, '@state', { o: 0 }, 160]]); sc.play('s1', { o: 0 }, [[7, '@state', { o: 1 }, 200, -160], [7, '@memory', { o: 0 }, 260]]); sc.play('r1', { o: 0 }, [[5, '@second', { o: 1 }, 260, -160], [7, '@memory', { o: 0 }, 260]]); sc.play('r2', { o: 0 }, [[5, '@new', { o: 1 }, 260], [6, '@orders', { o: 0 }, 180], [7, '@memory', { o: 0 }, 260]]);
    // the orders of the afternoon go from the shop into the red book
    N.forEach(function (_, i) { sc.play('p' + i, { y: -208 - i * 30, o: 0 }, [[6, '@noon', { y: -208 - i * 30, o: 1 }, 140, -i * 200], [6, '@orders', { y: 0, o: 1 }, 620, -i * 200], [7, '@memory', { y: 0, o: 0 }, 260]]); });
    sc.play('sh', {}, [[7, '@state', { o: 0 }, 260]]); sc.play('g0', { y: 40, o: 0 }, [[7, '@memory', { y: 0, o: 1 }, 460, -160]]); sc.play('g1', { s: .4, o: 0 }, [[8, '@repair', { s: 1, o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['The', 'state'], ['The memory of Terraform:', 'what it built, and where'], { on: 7, wait: '@state+800' }, '@memory+500', 100) + t.promise(92, 466, [['Read the state', '@read'], ['Repair it', '@repair'], ['Share it safely', '@share']], 8) };
  };
})();
