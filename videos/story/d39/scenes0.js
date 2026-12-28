/* Step 1, the opening in three parts: Felix at the bus stop in the rain with the reader of Bookshop on his phone, and behind the scene a revolving door that never stands still.
   The app goes in at the left and comes out at the right, red, with its tag LIBRARY_HOTS. Below the door the pauses grow. At the title the door stands still, and the app stays in it, in green, with the tag LIBRARY_HOST. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', R = 104;
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 100, cx = x + w / 2, fl = y + 292, aw = 104, ah = 74, ay = fl - ah - 4, PX = function (i) { return x + 8 + i * 112; }, BY = y + 496, BH = [16, 30, 58, 100];
    var app = function (id, ax, fill, c, st) { return T.g(id, T.svg(T.box(ax, ay, aw, ah, 8, fill, 1.6, st) + k.known.sign('bookshop', ax + aw / 2, ay + 24, 30, c)) + T.row(ax, ay + 40, 28, 'Reader', 22, { b: 2, c: c, w: aw, al: 'center' }), ax + aw / 2, ay + ah / 2); };
    var stile = function (sx) { return T.box(sx - 4, y + 56, 8, 236, 2, d.c.mid, 1.2) + d.line('M' + (sx - 10) + ' ' + (y + 130) + 'v70', d.c.deep, 4); };
    var tag = function (id, tx, fill, c, st, a, b, z) { return T.g(id, T.svg(d.line('M' + (tx + 91) + ' ' + (fl - 3) + 'V' + (fl + 26), c, 2) + d.shape('M' + (tx + 14) + ' ' + (fl + 22) + 'H' + (tx + 182) + 'V' + (fl + 66) + 'H' + (tx + 14) + 'L' + tx + ' ' + (fl + 52) + 'V' + (fl + 36) + 'Z', fill, 1.6, st)) + T.row(tx, fl + 22, 44, T.mono('LIBRARY_' + a + '<span style="font-weight:700;text-decoration:underline;text-underline-offset:4px">' + b + '</span>'), 21, { b: 2, c: c, w: 188, al: 'center' }), tx + 91, fl + 44); };
    return T.top('h0', '', 'The app starts') + T.top('h1', '', 'It stops, again and again', T.CLAY) + T.top('h2', '', 'One wrong setting', T.CLAY) + T.top('h4', '', 'Good for five seconds') + T.top('h3', '', 'The app stays', OK)
      // the door: canopy, drum of glass, wings, floor
      + T.svg(T.box(cx - R - 22, y, 2 * R + 44, 50, 4, d.c.deep, 1.6) + T.box(cx - R - 10, y + 50, 2 * R + 20, 242, 0, d.c.pale, 1.6) + T.box(cx - R - 10, y + 50, 12, 242, 0, d.c.mid, 1.4) + T.box(cx + R - 2, y + 50, 12, 242, 0, d.c.mid, 1.4) + d.shape('M' + (cx - 66) + ' ' + (y + 62) + 'H' + (cx + 66) + 'V' + (fl - 6) + 'H' + (cx - 66) + 'Z', d.c.blue, 0) + T.box(cx - 5, y + 50, 10, 242, 0, d.c.mid, 1.4) + stile(cx - 66) + stile(cx + 66) + d.shape('M' + (cx - R - 22) + ' ' + (y + 49) + 'H' + (cx + R + 22) + 'Q' + cx + ' ' + (y + 78) + ' ' + (cx - R - 22) + ' ' + (y + 49) + 'Z', d.c.deep, 1.6) + d.shape('M' + (cx - R - 16) + ' ' + fl + 'Q' + cx + ' ' + (fl - 22) + ' ' + (cx + R + 16) + ' ' + fl + 'Z', d.c.mid, 1.4))
      + T.g('ar', T.svg(d.line('M' + (cx - 62) + ' ' + (y + 100) + 'Q' + cx + ' ' + (y + 128) + ' ' + (cx + 60) + ' ' + (y + 101), d.c.deep, 5) + d.line('M' + (cx + 44) + ' ' + (y + 98) + 'L' + (cx + 62) + ' ' + (y + 100) + 'L' + (cx + 52) + ' ' + (y + 116), d.c.deep, 5))) + T.g('wg', T.svg(stile(cx - 66)))
      + T.row(cx - R - 22, y, 50, 'Pod', 28, { b: 2, c: '#fff', w: 2 * R + 44, al: 'center' }) + T.svg(d.line('M' + x + ' ' + fl + 'H' + (x + w), 0, 2.6))
      + app('a', x + 4, d.c.deep, '#fff') + app('b', cx - aw / 2, d.c.clay, T.CLAY, d.c.red) + app('g', cx - aw / 2, d.c.green, '#1F5B3E', d.c.ok) + T.g('gt', T.svg(T.tick(cx + aw / 2, ay, 16)), cx + aw / 2, ay)
      + tag('tb', x + w - 188 + 0, d.c.clay, T.CLAY, d.c.red, 'HO', 'TS') + tag('tg', cx - 91, d.c.green, '#1F5B3E', d.c.ok, 'HO', 'ST')
      // the pauses
      + T.g('pn', T.t(x + 2, fl + 30, 'Pauses', 23, { b: 1 })) + T.svg(d.line('M' + x + ' ' + BY + 'H' + (x + w), 0, 1.8)) + [0, 1, 2, 3].map(function (i) { return T.g('e' + i, T.svg(T.dash(PX(i), BY - 34, 98, 30, 5))) + T.g('p' + i, T.svg(T.box(PX(i), BY - BH[i], 98, BH[i], 3, d.c.clay, 1.5, d.c.red)) + T.row(PX(i), BY + 4, 30, [10, 20, 40, 80][i] + ' s', 22, { b: 2, c: T.CLAY, w: 98, al: 'center' }), PX(i) + 49, BY); }).join('')
      + T.g('p5', T.row(x, fl + 36, 30, 'Up to 5 minutes', 22, { b: 2, c: T.CLAY })) + T.g('np', T.row(x, BY - 34, 30, 'No pause', 22, { b: 2, c: OK, w: w, al: 'center' }));
  };
  // the reader on the phone: the book, the page that does not come, and the button that he presses again and again
  var body = function (b, T) {
    var x = b.x, y = b.y + 4, w = b.w, d = T.d, cw = 128;
    return T.t(x, y, 'Your e-book', 26, { b: 2 }) + T.svg(d.box(x + w / 2 - cw / 2, y + 46, cw, 150, 6, '#A4653F', 1.6) + d.line('M' + (x + w / 2 - cw / 2 + 12) + ' ' + (y + 46) + 'v150', '#fff', 1.6) + k.known.sign('bookshop', x + w / 2 + 6, y + 121, 66, '#fff'))
      + T.g('ld', T.svg(T.dash(x, y + 214, w, 52, 12)) + T.row(x, y + 214, 52, 'Loads ...', 21, { c: T.MUT, w: w, al: 'center' })) + T.note('nf', x, y + 214, w, ['Page does not load'], 'bad') + T.btn('bt', x, y + 280, w, 'Try again') + T.tap('t1', x + w - 40, y + 306) + T.tap('t2', x + w - 40, y + 306);
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu4-bus', clean: 1, tag: 'Felix, customer', app: 'Bookshop', field: false, sad: [2, '@load'], three: [3, '@behind'], off: [7, '@pod'], ray: [1, '@opens'],
    cue: { want: ['Chapter one', [1, '@book']], got: ['Page does not load', [2, '@load']] }, panel: panel, body: body });
  sc.play('ld', { in: 1 }, [[1, '@opens'], [2, '@load', { o: 0 }, 160]]); sc.play('nf', { o: 0 }, [[2, '@load', { o: 1 }, 220, -160]]); sc.play('bt', { in: 1 }, [[2, '@load']]);
  sc.play('t1', { s: 1.6, o: 0 }, [[2, '@tries', { s: 1, o: 1 }, 200], [2, '@tries', { s: 1.5, o: 0 }, 240, -240]]); sc.play('t2', { s: 1.6, o: 0 }, [[2, '@again', { s: 1, o: 1 }, 200], [2, '@again', { s: 1.5, o: 0 }, 240, -240]]);
  // the head line
  [[null, [3, '@stops']], [[3, '@stops'], [5, '@cause']], [[5, '@cause'], [6, '@five']], null, [[6, '@five'], [7, '@pod']]].forEach(function (q, i) { if (q) sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat([[q[1][0], q[1][1], { o: 0 }, 180]])); });
  sc.play('h3', { o: 0 }, [[7, '@smallest', { o: 1 }, 260]]);
  // the app goes in (blue) and comes out (red). Each way pushes the door one wing further
  var IN = 170, OUT = 174, A = [], X = [], W = [], push = function (n, w, l) { W.push([n, w, { x: 132 }, 560, l], [n, w, { x: 0 }, 1, l - 640]); };
  var goIn = function (n, w, l) { A.push([n, w, { o: 1 }, 160, l + 260], [n, w, { x: IN }, 560, l]); push(n, w, l); }, goOut = function (n, w, l) { A.push([n, w, { o: 0 }, 10, l], [n, w, { x: 0 }, 1, l - 30]); X.push([n, w, { o: 1 }, 10, l], [n, w, { x: OUT }, 560, l - 20]); push(n, w, l - 20); }, away = function (n, w, l) { X.push([n, w, { o: 0 }, 160, l], [n, w, { x: 0 }, 1, l - 180]); };
  goIn(3, '@starts', 200); goOut(3, '@stops', 0); away(3, '@starts#2', 100); goIn(3, '@starts#2', -100);
  goOut(4, '@pause', 0); away(4, '@longer', 100); goIn(4, '@longer', -100); goOut(4, '@five', 0);
  away(6, '@accepted', 100); goIn(6, '@accepted', -200); goOut(6, '@well', -500); away(7, '@pod', 0);
  sc.play('a', { o: 0 }, A); sc.play('b', { o: 0 }, X); sc.play('wg', {}, W);
  [['@pause', 0], ['@longer', 0], ['@last', 0], ['@up', 0]].forEach(function (q, i) { sc.play('p' + i, { y: 12, o: 0 }, [[4, q[0], { y: 0, o: 1 }, 300], [7, '@pod', { o: 0 }, 200]]); sc.play('e' + i, {}, [[4, q[0], { o: 0 }, 160]]); });
  sc.play('np', { o: 0 }, [[7, '@runs', { o: 1 }, 260]]); sc.play('ar', {}, [[7, '@pod', { o: 0 }, 160]]);
  sc.play('pn', {}, [[4, '@five', { o: 0 }, 160]]); sc.play('p5', { o: 0 }, [[4, '@five', { o: 1 }, 240, -160], [7, '@pod', { o: 0 }, 160]]);
  sc.play('tb', { y: -14, o: 0 }, [[5, '@setting', { y: 0, o: 1 }, 320], [6, '@accepted', { o: 0 }, 160]]);
  sc.play('g', { x: -IN, o: 0 }, [[7, '@smallest', { o: 1 }, 160], [7, '@smallest', { x: 0 }, 600, -160]]); sc.play('gt', { s: .4, o: 0 }, [[7, '@runs', { s: 1, o: 1 }, 260]]); sc.play('tg', { o: 0 }, [[7, '@runs', { o: 1 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Pod'], ['The smallest thing', 'that Kubernetes runs'], { on: 7, wait: '@pod+800' }, '@smallest+500', 112) + t.promise(92, 400, [['Write a Pod as a file', '@write'], ['Read its state and its log', '@read'], ['Repair it', '@repair']], 8) };
  };
})();
