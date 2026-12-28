/* Step 1, the opening in three parts: Bruno beside his car, the graph on his phone that falls to zero, and behind the scene the mileage counter of a car. A new part comes in and all its wheels turn to zero, but the car drives at the same speed.
   At the title the speedometer stands under the counter, with a green needle that does not move. */
(function () {
  var k = KIT, S = k.S, t = k.studio, A = k.ask, sc, OK = '#2F7D55', WH = 104;
  var panel = function (B, T) {
    var d = T.d, x = B.x + 8, w = B.w - 16, y = B.y + 96, g = 10, ww = (w - 44 - 4 * g) / 5, cx = x + w / 2, cy = y + 356, R = 148, i, ROW = [['9', '6', '3', '0'], ['0', '8', '4', '0'], ['0', '7', '3', '0'], ['0', '9', '5', '0'], ['0', '6', '2', '0']], ry = y + 420;
    var at = function (r, v) { var a = Math.PI * (1 - v); return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }, arc = function (r, a, b, c, z) { var p = at(r, a), q = at(r, b); return '<path d="M' + p + ' A' + r + ',' + r + ' 0 0 1 ' + q + '" fill="none" stroke="' + c + '" stroke-width="' + z + '"/>'; };
    var wheels = function (id, last) { return ROW.map(function (L, n) { return '<div class="a" style="left:' + (x + 22 + n * (ww + g)) + 'px;top:' + (y + 22) + 'px;width:' + ww + 'px;height:' + WH + 'px;overflow:hidden;border-radius:7px">' + T.g(id + n, L.map(function (q, j) { return T.row(0, j * WH, WH, q, 72, { b: 2, c: j === 3 ? last : '#17233F', w: ww, al: 'center' }); }).join('')) + '</div>'; }).join(''); };
    var marks = d.many(11, function (q) { var a = at(R - 30, q / 10), b = at(R - (q % 5 ? 42 : 52), q / 10); return d.line('M' + a + ' L' + b, 0, q % 5 ? 1.4 : 2.4); }), n1 = at(R - 40, .5);
    var dash = d.many(16, function (q) { return d.box(x - 80 + q * 60, ry + 78, 34, 8, 2, '#fff', 0); });
    // the car from the side
    var car = '<g transform="translate(' + (cx - 92) + ' ' + (ry - 8) + ')">' + d.shape('M4 50V34Q4 26 14 24L44 20L66 4Q70 0 78 0H112Q120 0 126 6L142 21L170 26Q180 28 180 38V50Z', d.c.deep, 1.6) + d.shape('M58 20L74 7H90V20Z M97 20V7H112Q117 7 121 11L130 20Z', '#DCE6F6', 1.2) + d.disc(44, 50, 15, '#24345A', 1.5) + d.disc(44, 50, 6, '#DCE6F6', 0) + d.disc(140, 50, 15, '#24345A', 1.5) + d.disc(140, 50, 6, '#DCE6F6', 0) + '</g>';
    return T.top('h0', '', 'Customers still order') + T.top('h1', '', 'It starts again at zero', T.CLAY) + T.top('h2', '', 'Ask for the speed')
      + T.svg(d.box(x, y, w, WH + 44, 14, d.c.mid, 1.8) + d.many(5, function (n) { return d.box(x + 22 + n * (ww + g), y + 22, ww, WH, 7, '#fff', 1.5); }) + d.many(4, function (n) { return d.disc([x + 11, x + w - 11][n % 2], [y + 11, y + WH + 33][n > 1 ? 1 : 0], 3, '#8FB0E6', 0); }))
      + T.g('sa', wheels('a', '#B24A31')) + T.g('sb', wheels('b', '#17233F'))
      + T.svg(d.shape('M' + (cx - R) + ' ' + (cy + 22) + 'V' + cy + 'A' + R + ' ' + R + ' 0 0 1 ' + (cx + R) + ' ' + cy + 'V' + (cy + 22) + 'Z', d.c.pale, 1.8) + arc(R - 14, 0, 1, '#E3E9F4', 22) + marks)
      + T.g('ok', T.svg(arc(R - 14, 0, .8, '#9FD0B6', 22) + arc(R - 14, .8, 1, '#DDE5F1', 22) + marks + d.line('M' + cx + ' ' + cy + 'L' + n1, OK, 9) + d.disc(cx, cy, 13, '#24345A', 0) + T.tick(cx + R - 6, cy - R + 14, 17)))
      + '<div class="a" style="left:' + x + 'px;top:0;width:' + w + 'px;height:720px;overflow:hidden;border-radius:10px"><div class="a" style="left:' + -x + 'px;top:0;width:1280px;height:720px">' + T.svg(d.box(x, ry + 56, w, 52, 10, '#5B6785', 0)) + T.g('ro', T.svg(dash)) + '</div></div>' + T.svg(car);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, X = x + 6, Y = y + 72, W = w - 12, H = 190, nx = X + W * .7, sw = function (id, on) { return T.g(id, T.svg(T.box(x + w - 66, y + 356, 54, 30, 15, on ? OK : '#A3ABB9', 0) + '<circle cx="' + (on ? x + w - 27 : x + w - 51) + '" cy="' + (y + 371) + '" r="12" fill="#fff"/>')); };
    return T.row(x + 2, y, 36, 'Orders', 28, { b: 2 }) + T.row(x + 2, y + 40, 28, '90,000', 20.5, { b: 1, c: T.MUT })
      + T.svg(T.d.line('M' + X + ' ' + Y + 'V' + (Y + H) + 'H' + (X + W), '#8794AE', 2) + T.d.line('M' + X + ' ' + (Y + 2) + 'H' + (X + W), '#C3CDDD', 1.6, '6 6') + T.d.line('M' + nx + ' ' + (Y + H) + 'v7', '#8794AE', 2)) + T.row(nx - 40, Y + H + 8, 28, 'noon', 20.5, { b: 1, c: T.MUT, w: 80, al: 'center' })
      + T.svg('<path d="M' + (X + 2) + ' ' + (Y + 60) + ' L' + nx + ' ' + (Y + 3) + '" fill="none" stroke="' + T.BLUE + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>') + T.g('fa', T.svg('<path d="M' + nx + ' ' + (Y + 3) + ' V' + (Y + H - 3) + ' L' + (X + W - 4) + ' ' + (Y + H - 7) + '" fill="none" stroke="#B24A31" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'), nx, Y)
      + T.svg(T.box(x, y + 342, w, 58, 13, '#F1F4F9', 1.2, '#B7C3D6')) + T.row(x + 14, y + 342, 58, 'Campaign', 22, { b: 1 }) + sw('s1', 1) + sw('s0', 0);
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu6-car', clean: 1, tag: 'Bruno, campaign manager', app: 'Bookshop', icon: function (x, y) { return k.known('bookshop', x, y, 30); }, field: false, sad: [2, '@zero'], three: [4, '@nothing'], off: [8, '@promql'], ray: [1, '@opens'],
    cue: { want: ['Orders come in', [2, '@noon']], got: ['Orders at zero', [2, '@zero']] }, panel: panel, body: body });
  sc.play('fa', { o: 0 }, [[2, '@falls', { o: 1 }, 260]]);
  sc.play('s1', {}, [[3, '@stops', { o: 0 }, 160]]); sc.play('s0', { o: 0 }, [[3, '@stops', { o: 1 }, 200, -120]]);
  sc.play('h0', {}, [[5, '@counter', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@counter', { o: 1 }, 260, -180], [7, '@cure', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[7, '@cure', { o: 1 }, 260, -180]]);
  // the wheels: first the old counter with red zeros, at the cure one more time with calm ones
  [0, 1, 2, 3, 4].forEach(function (n) { sc.play('a' + n, {}, [[5, '@again', { y: -3 * WH }, 800, -60 * (4 - n)]]); sc.play('b' + n, {}, [[7, '@number', { y: -3 * WH }, 800, -60 * (4 - n)]]); });
  sc.play('sa', {}, [[7, '@cure', { o: 0 }, 120]]); sc.play('sb', { o: 0 }, [[7, '@cure', { o: 1 }, 160, -60]]); sc.play('ok', { o: 0 }, [[7, '@cure', { o: 1 }, 300, -100]]);
  // the road goes on at one speed: 60 units are one piece of it, so each sentence begins where the one before it ended
  sc.play('ro', {}, [[4, '@nothing', { x: 0 }, 10], [4, '@nothing', { x: -240 }, 2400, -20], [5, '@noon', { x: 0 }, 10], [5, '@noon', { x: -360 }, 3600, -20], [6, '@graph', { x: 0 }, 10], [6, '@graph', { x: -240 }, 2400, -20], [7, '@cure', { x: 0 }, 10], [7, '@cure', { x: -240 }, 2400, -20]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(9), s: t.light() + sc.html.replace('>9:41<', '>12:05<') + t.name(84, 86, ['PromQL'], ['Prometheus Query Language:', 'questions to Prometheus'], { on: 8, wait: '@promql+800' }, '@language+700', 120) + t.promise(92, 400, [['Orders for each minute', '@orders'], ['Errors in percent', '@errors'], ['Slow requests', '@slow']], 9) };
  };
})();
