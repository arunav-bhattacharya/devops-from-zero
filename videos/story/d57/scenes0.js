/* Step 1, the opening in three parts: Ivo on the platform beside his train, the page of Train Tickets on his phone that turns and turns, and behind the scene the map of a metro line with five stations: the five programs.
   The train stands between payment and store, and nobody measures this place. At the title the line is green, and the train has one number for the full way. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', ST = ['ticket', 'price', 'seat', 'payment', 'store'];
  var panel = function (B, T) {
    var d = T.d, c = d.c, x = B.x + 96, y0 = B.y + 124, G = 100, Y = function (i) { return y0 + i * G + (i > 3 ? 72 : 0); }, s = '';
    s += T.top('h0', '5', 'programs, one ticket') + T.top('h1', '', '“My part is fast”') + T.top('h2', '', 'Nobody measures this', T.CLAY) + T.top('h3', '', 'One number, all the way', OK);
    var rail = function (a, b, col) { return d.line('M' + x + ' ' + a + 'V' + b, col, 16) + d.line('M' + x + ' ' + (a + 4) + 'V' + (b - 4), '#fff', 2.4, '2 12'); };
    s += T.g('ln', T.svg(rail(Y(0), Y(4), '#8FA8D6'))) + T.g('rd', T.svg(rail(Y(3) + 22, Y(4) - 22, c.red))) + T.g('gr', T.svg(rail(Y(0), Y(4), c.ok)));
    ST.forEach(function (n, i) { s += T.g('s' + i, T.svg(d.disc(x, Y(i), 19, '#fff', 5, '#2C4273')) + T.row(x + 44, Y(i) - 20, 40, n, 27, { b: 2 })); 
      s += T.g('t' + i, i ? T.svg(T.tick(x + 236, Y(i), 15)) + T.row(x + 262, Y(i) - 20, 40, 'fast', 24, { b: 1, c: OK }) : T.svg(T.cross(x + 236, Y(i), 15)) + T.row(x + 262, Y(i) - 20, 40, '8 seconds', 24, { b: 2, c: T.CLAY }), x + 236, Y(i)); 
      s += T.g('g' + i, T.svg(d.disc(x, Y(i), 19, '#fff', 5, OK))); });
    s += T.g('q', T.svg(T.dash(x + 44, Y(3) + 54, 296, 64, 10, '#C4573F')) + T.row(x + 44, Y(3) + 54, 64, 'The wait: ?', 25, { b: 2, c: T.CLAY, w: 296, al: 'center' }), x + 190, Y(3) + 86);
    s += T.g('t9', T.svg(T.tick(x + 236, Y(0), 15)) + T.row(x + 262, Y(0) - 20, 40, 'fast', 24, { b: 1, c: OK }), x + 236, Y(0));
    var train = function (fill, line) { return d.box(x - 27, y0 - 38, 54, 76, 12, fill, 1.8) + d.box(x - 18, y0 + 6, 36, 20, 5, '#fff', 1.3) + d.box(x - 18, y0 - 28, 36, 14, 4, '#fff', 1.3) + d.disc(x - 15, y0 + 32, 2.6, '#fff', 0) + d.disc(x + 15, y0 + 32, 2.6, '#fff', 0); };
    s += T.g('tr', T.svg(train(c.deep))) + T.g('tg', T.svg(train(c.ok)) + T.svg(d.box(x - 84, y0 - 62, 168, 34, 9, '#fff', 2, OK)) + T.row(x - 84, y0 - 62, 34, 'order 4902', 22, { b: 2, c: '#1F5B3E', w: 168, al: 'center' }));
    return s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w, d = T.d, c = d.c, i, s, DY = y + 286, DH = 110, m = x + w / 2;
    s = T.t(x, y, 'Your train', 26, { b: 2 }) + T.line('l1', x, y + 38, w, '1 ticket', '€19.50', { h: 54 }) + T.btn('bt', x, y + 102, w, 'Buy') + T.tap('tp', x + w - 44, y + 128);
    s += T.g('lo', T.svg(T.dash(x, y + 162, w, 112, 12)) + T.row(x + 104, y + 168, 34, 'Please wait', 21.5, { c: T.MUT })) + T.ring('rg', x + 54, y + 218, 27);
    for (i = 0; i <= 8; i++) s += T.g('n' + i, T.row(x + 104, y + 200, 60, i + ' s', 44, { b: 2, c: i > 1 ? T.CLAY : '#17233F' }));
    // the doors of the train
    s += '<div class="a" style="left:' + (x) + 'px;top:' + DY + 'px;width:' + w + 'px;height:' + DH + 'px;overflow:hidden;border-radius:12px"><div class="a" style="left:' + -x + 'px;top:' + -DY + 'px;width:1280px;height:720px">' + T.svg(d.box(x, DY, w, DH, 12, '#C9D8F0', 1.6) + d.box(m - 62, DY + 14, 124, DH - 14, 4, '#FBF3DD', 1.6) + d.box(x + 10, DY + 24, m - 62 - x - 22, 40, 6, '#fff', 1.3) + d.box(m + 74, DY + 24, m - 62 - x - 22, 40, 6, '#fff', 1.3));
    [-1, 1].forEach(function (q) { var a = q < 0 ? m - 62 : m; s += T.g(q < 0 ? 'dl' : 'dr', T.svg(d.box(a, DY + 14, 62, DH - 14, 3, c.deep, 1.6) + d.box(a + 12, DY + 24, 38, 38, 5, '#DCE6F6', 1.2))); });
    return s + '</div></div>' + T.note('gn', x, y + 408, w, ['The train leaves'], 'bad');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu8-platform', clean: 1, tag: 'Ivo, passenger', app: 'Train Tickets', field: false, sad: [2, '@doors'], three: [3, '@programs'], off: [7, '@trace'], ray: [1, '@buys'],
    cue: { want: ['Ticket in a second', [1, '@ticket']], got: ['Eight seconds', [2, '@eight']] }, panel: panel, body: body });
  sc.play('tp', { s: 1.6, o: 0 }, [[1, '@buys', { s: 1, o: 1 }, 200], [1, '@buys', { s: 1.5, o: 0 }, 240, -300]]); sc.play('lo', { o: 0 }, [[1, '@phone', { o: 1 }, 200]]); sc.fade('rg', 0, [[1, '@phone', 1]]);
  for (var i = 0; i <= 8; i++) (function (i) { var at = function (j) { return j ? [2, '@page', { o: 1 }, 20, -(j - 1) * 290] : [1, '@phone', { o: 1 }, 20]; }, a = at(i), z = i < 8 ? at(i + 1) : null; sc.play('n' + i, { o: 0 }, z ? [a, [z[0], z[1], { o: 0 }, 20, z[4]]] : [a]); })(i);
  sc.play('dl', { x: -58 }, [[2, '@close', { x: 0 }, 420]]); sc.play('dr', { x: 58 }, [[2, '@close', { x: 0 }, 420]]); sc.play('gn', { in: 1 }, [[2, '@train']]);
  [[null, [4, '@four']], [[4, '@four'], [5, '@nobody']], [[5, '@nobody'], [7, '@cure']], [[7, '@number'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  ST.forEach(function (n, i) { sc.play('s' + i, {}, []); sc.play('t' + i, { o: 0, s: .6 }, [[4, i ? '@fast' : '@eight', { o: 1, s: 1 }, 260, i ? -(i - 1) * 110 : 0]].concat(i ? [] : [[7, '@cure', { o: 0 }, 160]])); sc.play('g' + i, { o: 0 }, [[7, '@number', { o: 1 }, 200, -i * 160]]); });
  sc.play('rd', { o: 0 }, [[5, '@wait', { o: 1 }, 220], [7, '@cure', { o: 0 }, 180]]); sc.play('q', { o: 0, s: .8 }, [[5, '@wait', { o: 1, s: 1 }, 260], [7, '@cure', { o: 0 }, 160]]); sc.play('gr', { o: 0 }, [[7, '@number', { o: 1 }, 500]]);
  var G = 100; sc.play('tr', {}, [[3, '@each', { y: G }, 380], [3, '@each', { y: 2 * G }, 380, -480], [3, '@each', { y: 3 * G }, 380, -960], [4, '@first', { y: 3 * G + 86 }, 500], [7, '@cure', { o: 0 }, 160]]);
  sc.play('tg', { o: 0 }, [[7, '@number', { o: 1 }, 200], [7, '@line', { y: 4 * G + 72 }, 1500]]);
  sc.play('t9', { o: 0, s: .6 }, [[7, '@full', { o: 1, s: 1 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html.replace('>9:41<', '>18:02<') + t.name(84, 86, ['Traces with', 'OpenTelemetry'], ['One number and one line of time', 'for the full way of a request'], { on: 7, wait: '@trace+800' }, '@number+500', 78) + t.promise(92, 400, [['Trace four services', '@opentelemetry'], ['Follow one request', '@follow'], ['Find the slow part', '@find']], 8) };
  };
})();
