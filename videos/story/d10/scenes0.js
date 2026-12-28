/* Step 1, the opening in three parts: Laura on the street, the page of the Bookshop on her phone, and behind the scene an old telephone book with letters at its side, open at the page of the bookshop.
   The page has the old number and says "use this page for 24 hours"; below it stands the old server, and the order falls into its tray. At the title the same page has the new number, in green, and it is good for 60 seconds only. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x + 4, w = B.w - 56, y = B.y + 108, h = 318, sy = y + h + 32, sh = B.y + 632 - sy, ph = y + 30;
    var tabs = 'ABCDEFG'.split(''), th = 41;
    var tab = tabs.map(function (q, i) { var ty = ph + 2 + i * th, on = q === 'B'; return T.svg(d.shape('M' + (x + w - 8) + ' ' + ty + 'h32a7 7 0 0 1 7 7v' + (th - 18) + 'a7 7 0 0 1 -7 7h-32z', on ? d.c.deep : d.c.blue, 1.4)) + T.row(x + w, ty, th - 4, q, 21, { b: 1, c: on ? '#fff' : T.INK, w: 28, al: 'center' }); }).join('');
    var num = function (id, s, c, f) { return T.g(id, T.svg(T.box(x + 18, ph + 104, w - 38, 78, 6, f, 2, c)) + T.row(x + 18, ph + 104, 78, s, 40, { b: 2, c: c, w: w - 38, al: 'center' }), x + w / 2, ph + 143); };
    var rule = function (id, a, c, f) { return T.g(id, T.svg(d.sheet(x + 96, ph + 206, w - 116, 66, f, 18)) + T.t(x + 112, ph + 213, 'use this page', 21, {}) + T.t(x + 112, ph + 238, 'for ' + a, 23, { b: 2, c: c }), x + w - 100, ph + 238); };
    return T.top('h0', '', 'The address book') + T.top('h1', '', 'The page is old', T.CLAY) + T.top('h2', '', 'The page is new', OK)
      + tab
      // the cover, the pages below, the open page, the rings
      + T.svg(T.box(x - 8, y + 8, w + 6, h, 10, d.c.deep, 1.8) + T.box(x + 4, y + 18, w - 8, h - 20, 4, d.c.mid, 1.3) + T.box(x, y + 14, w - 8, h - 22, 4, '#fff', 1.6) + d.many(9, function (q) { var X = x + 26 + q * (w - 60) / 8; return d.disc(X, y + 32, 5, d.c.mid, 1.2) + d.line('M' + X + ' ' + (y + 32) + 'V' + (y - 4), 0, 3.4); }))
      + T.t(x + 20, ph + 28, 'www.bookshop.example', 25, { b: 2 }) + T.svg(d.line('M' + (x + 18) + ' ' + (ph + 66) + 'H' + (x + w - 20), '#8EA3C6', 1.4)) + T.t(x + 20, ph + 73, 'Address (example)', 21, { c: T.MUT })
      + num('n0', '203.0.113.20', T.INK, d.c.pale) + num('n1', '203.0.113.20', '#B24A31', d.c.clay) + num('n2', '203.0.113.80', OK, d.c.green)
      + rule('r1', '24 hours', T.INK, '#fff') + rule('r2', '60 seconds', OK, d.c.green)
      + T.g('tk', T.svg(T.tick(x + w - 30, ph + 104, 18)), x + w - 30, ph + 104)
      // the server: a dark one with nobody beside it; the slip of the order goes into it
      + T.g('sl', T.svg(d.slip(x + w - 134, sy + 8, 112, 54, '#fff')) + T.row(x + w - 134, sy + 8, 46, 'Order 3120', 20.5, { b: 1, w: 112, al: 'center' }), x + w - 78, sy + 34)
      + ['old', 'new'].map(function (q, i) { var c = i ? d.c.deep : '#33446B', yy = sy + 50, hh = sh - 50; return T.g('s' + i, T.svg(T.box(x - 8, yy, w + 46, hh, 8, c, 1.8) + d.many(4, function (n) { return T.box(x + w - 120 + n * 34, yy + 14, 26, hh - 28, 3, i ? '#4B7ACB' : '#4B5C85', 1); }) + d.disc(x + 14, yy + hh / 2, 6, '#5DB974', 0)) + T.row(x + 32, yy, hh, 'The ' + q + ' server', 23, { b: 1, c: '#fff' })); }).join('');
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, d = T.d, cx = x + w / 2;
    return T.svg(T.box(cx - 52, y + 2, 104, 142, 6, d.c.deep, 1.6) + d.line('M' + (cx - 38) + ' ' + (y + 2) + 'v142', '#8FB0E6', 2) + d.disc(cx + 18, y + 46, 13, '#fff', 0) + d.line('M' + (cx - 24) + ' ' + (y + 104) + 'q9 -10 18 0t18 0t18 0', '#fff', 3)) + T.t(x, y + 158, 'The Blue Harbour', 25, { b: 2, w: w, al: 'center' }) + T.line('pr', x, y + 202, w, 'Price', '18.00')
      + T.btn('by', x, y + 264, w, 'Buy') + T.btn('pd', x, y + 264, w, 'Paid', { ok: 1 }) + T.note('th', x, y + 332, w, ['Thank you.', 'Your order is 3120.'], 'ok');
  };
  sc = k.scr({ id: 'g1', open: 1, pair: 'customer-street', clean: 1, tag: 'Laura, customer', app: 'Bookshop', icon: function (x, y) { return k.known.sign('bookshop', x, y, 20, '#24345A'); }, field: false, sad: [2, '@never'], three: [3, '@moved'], off: [6, '@dns'], ray: [1, '@orders'],
    cue: { want: ['Order at new server', [3, '@new']], got: ['Order at old server', [5, '@took']] }, panel: panel, body: body });
  sc.play('by', {}, [[1, '@pays', { o: 0 }, 160]]); sc.play('pd', { o: 0 }, [[1, '@pays', { o: 1 }, 220, -60]]); sc.play('th', { in: 1 }, [[2, '@confirmation']]);
  sc.play('h0', {}, [[4, '@old', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[4, '@old', { o: 1 }, 260, -180], [6, '@dns', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[6, '@answer', { o: 1 }, 260, -180]]);
  sc.play('n0', {}, [[4, '@old', { o: 0 }, 160, -120]]); sc.play('n1', { o: 0 }, [[4, '@old', { o: 1 }, 200], [6, '@dns', { o: 0 }, 200, -160]]); sc.play('n2', { o: 0 }, [[6, '@dns', { o: 1 }, 240, -160]]);
  sc.play('r1', {}, [[6, '@time', { o: 0 }, 160]]); sc.play('r2', { o: 0 }, [[6, '@time', { o: 1 }, 260, -160]]); sc.play('tk', { s: .4, o: 0 }, [[6, '@answer', { s: 1, o: 1 }, 260]]);
  sc.play('s0', { in: 1 }, [[4, '@server'], [6, '@dns', { o: 0 }, 200, -160]]); sc.play('s1', { o: 0 }, [[6, '@dns', { o: 1 }, 240, -160]]);
  sc.play('sl', { y: -30, o: 0 }, [[5, '@took', { y: 0, o: 1 }, 260], [5, '@order', { y: 44 }, 520, -200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html.replace('>9:41<', '>8:10<') + t.name(84, 86, ['DNS'], ['The address book', 'of the internet'], { on: 6, wait: '@dns+800' }, '@answer', 104) + t.promise(92, 400, [['How a name gets an address', '@name'], ['How long it lives', '@long'], ['Which step fails', '@fails']], 7) };
  };
})();
