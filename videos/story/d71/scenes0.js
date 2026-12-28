/* Step 1, the opening in three parts: Adam behind his counter, the orders and the shop page on his phone, and behind the scene a water gauge in a harbour. The usual water is the usual Monday, the dark water is today.
   The painted line waits for zero, and today stands over it. At the title a green band goes up and down with the usual water, today is under it, and a green bell hangs there. */
(function () {
  var k = KIT, S = k.S, t = k.studio, W = k.watch, D = k.NM, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = D.d = T.d, x = B.x + 4, y = B.y + 112, w = B.w - 8, h = 500, g = D.gauge(d, x, y, w, h), bx = +g.X(9), by = +g.Y(9.5);
    return T.top('h0', '', 'Orders, as water') + T.top('h1', '', 'The alarm is silent', T.CLAY) + T.top('h2', '', 'A limit for each hour')
      + T.svg(g.wall) + [10, 20, 30].map(function (v) { return T.row(g.sx + 1, +g.Y(v) + 3, 26, v, 22, { b: 2, w: 38, al: 'center' }); }).join('')
      + T.g('us', T.svg(g.usual)) + T.g('ut', T.row(+g.X(15), +g.Y(23.5), 28, 'Usual', 22.5, { b: 1, c: '#24478A' })) + T.g('bd', T.svg(g.band)) + T.g('gp', T.svg(g.gap)) + T.g('nw', T.svg(g.now)) + T.g('nt', T.row(+g.X(5), +g.Y(2.75), 28, 'Today', 21, { b: 2, c: '#fff', w: +g.X(11) - +g.X(5), al: 'center' }))
      + T.g('rl', T.svg(g.red)) + T.g('rt', T.row(+g.X(12) + 6, +g.Y(3.9), 28, 'Alarm line', 22, { b: 1, c: T.CLAY }))
      + T.g('zz', T.svg(D.moon(+g.X(2), +g.Y(9.5), 30) + T.tick(+g.X(2), +g.Y(6), 12)), +g.X(2), +g.Y(6)) + T.g('xx', T.svg(T.cross(+g.X(9.4), +g.Y(12), 17)), +g.X(9.4), +g.Y(12))
      + T.g('bl', T.svg(d.disc(bx, by, 27, '#fff', 2.6, OK) + W.bellD(bx, by, 32, OK) + W.wavesD(bx, by, 30, OK)), bx, by)
      + T.row(g.gx, g.y0 + 4, 26, 'Night', 20.5, { b: 1 }) + T.row(+g.X(12) - 40, g.y0 + 4, 26, 'Noon', 20.5, { b: 1, w: 80, al: 'center' }) + T.row(+g.X(23) - 80, g.y0 + 4, 26, 'Night', 20.5, { b: 1, w: 80, al: 'right' });
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.t(x + 2, y - 6, 'Monday, online orders', 21, { b: 1 }) + T.sum('no', x, y + 30, w, 'Usual until noon', 'About 100', { ok: 1 }) + T.sum('to', x, y + 140, w, 'Today since 07:00', '14', { bad: 1 })
      + T.g('sh', T.t(x + 2, y + 254, 'The page of the shop', 21, { b: 1 })) + [['Hammer', 'ha'], ['Drill', 'dr'], ['Saw', 'sa']].map(function (q, i) { return T.line(q[1], x, y + 290 + i * 54, w, q[0], 'Sold out', { bad: 1 }); }).join('');
  };
  sc = k.scr({ id: 'u1', open: 1, pair: 'cu6-shop', clean: 1, tag: 'Adam, shop owner', app: 'Nailbox', icon: function (x, y) { return k.known.sign('nailbox', x, y, 18, '#24345A'); }, field: false, sad: [1, '@fourteen'], three: [3, '@alarm'], off: [6, '@compare'], ray: [1, '@normal'],
    cue: { want: ['100 orders', [1, '@hundred']], got: ['14, no alarm', [3, '@only']] }, panel: panel, body: body });
  sc.play('no', { in: 1 }, [[1, '@hundred']]); sc.play('to', { in: 1 }, [[1, '@fourteen']]); sc.play('sh', { o: 0 }, [[2, '@seven', { o: 1 }, 220]]);
  ['ha', 'dr', 'sa'].forEach(function (q, i) { sc.play(q, { o: 0, y: -10 }, [[2, '@sold', { o: 1, y: 0 }, 260, -i * 180]]); });
  sc.play('rl', { o: 0 }, [[3, '@rings', { o: 1 }, 260, -300], [6, '@cure', { o: 0 }, 180]]); sc.play('rt', { o: 0 }, [[3, '@no', { o: 1 }, 240, -300], [6, '@cure', { o: 0 }, 180]]);
  sc.play('nw', { o: 0 }, [[4, '@two', { o: 1 }, 420]]); sc.play('nt', { o: 0 }, [[4, '@two', { o: 1 }, 300, -200]]);
  sc.play('us', { o: 0 }, [[5, '@quiet', { o: 1 }, 380], [6, '@hour', { o: .5 }, 260]]); sc.play('ut', { o: 0 }, [[5, '@quiet', { o: 1 }, 300], [6, '@cure', { o: 0 }, 180]]); sc.play('zz', { s: .4, o: 0 }, [[5, '@good', { s: 1, o: 1 }, 260], [6, '@cure', { o: 0 }, 180]]);
  sc.play('gp', { o: 0 }, [[5, '@morning', { o: 1 }, 360], [6, '@cure', { o: 0 }, 200]]); sc.play('xx', { s: .4, o: 0 }, [[5, '@fault', { s: 1, o: 1 }, 260], [6, '@cure', { o: 0 }, 180]]);
  sc.play('bd', { o: 0 }, [[6, '@hour', { o: 1 }, 380]]); sc.play('bl', { s: .3, o: 0 }, [[6, '@same', { s: 1, o: 1 }, 320]]);
  sc.play('h0', {}, [[4, '@said', { o: 0 }, 150]]); sc.play('h1', { o: 0 }, [[4, '@said', { o: 1 }, 240, -160], [6, '@cure', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@hour', { o: 1 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html.replace('>9:41<', '>12:00<') + t.name(84, 80, ['Unusual', 'or normal?'], ['Compare each hour with', 'the same hour of last weeks'], { on: 6, wait: '@compare+800' }, '@weeks', 78) + t.promise(92, 430, [['Calculate what is normal', '@calculate'], ['First by hand, then with Python', '@hand']], 7) + t.promise(92, 542, [['See where this method fails', '@method']], 8) };
  };
})();
