/* Step 1, the opening: Simon with a paper letter in his kitchen, the letter large, and behind the scene a chain with nine links. The chain hangs straight from the top to the bottom, so that each link has room for its name at its right.
   One link is another metal, red, with a crack: textfix. At the title a good link is in its place, green, with its version, and a seal closes the chain. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#1F5B3E', GR = '#2F7D55';
  var NAMES = ['The app', 'Flask', 'Web server', 'Jinja2', 'textfix', 'click', 'Werkzeug', 'pip', 'Base system'];
  var panel = function (B, T) {
    var d = T.d, c = d.c, p = 51, H = 78, W = 58, cx = B.x + 52, y0 = B.y + 176, s = '';
    // a ring that lies flat, or a link on its edge; h = its height
    var ring = function (cy, f, st, z) { z = z || 1; var w = W * z, h = H * z, b = 14 * z, o = 'M' + (cx - w / 2) + ' ' + (cy - h / 2 + w / 2) + 'a' + w / 2 + ' ' + w / 2 + ' 0 0 1 ' + w + ' 0v' + (h - w) + 'a' + w / 2 + ' ' + w / 2 + ' 0 0 1 ' + -w + ' 0z', q = w / 2 - b; return '<path fill-rule="evenodd" d="' + o + 'M' + (cx - q) + ' ' + (cy - h / 2 + w / 2) + 'a' + q + ' ' + q + ' 0 0 1 ' + 2 * q + ' 0v' + (h - w) + 'a' + q + ' ' + q + ' 0 0 1 ' + -2 * q + ' 0z" fill="' + f + '" stroke="' + (st || c.ink) + '" stroke-width="' + (st ? 2.4 : 1.8) + '" stroke-linejoin="round"/>'; };
    var bar = function (cy, f) { return d.box(cx - 8, cy - H / 2, 16, H, 8, f || c.mid, 1.8); };
    var y = function (i) { return y0 + i * p; };
    var rings = '', bars = '', names = '';
    NAMES.forEach(function (q, i) { if (i !== 4) { if (i % 2) bars += bar(y(i)); else rings += ring(y(i), c.mid); names += T.svg(d.line('M' + (cx + 38) + ' ' + y(i) + 'h16', c.grey, 1.6)) + T.row(cx + 66, y(i) - 18, 36, q, 24, { b: 1 }); } });
    s += T.g('ch', T.svg(rings) + names);
    s += T.g('l0', T.svg(ring(y(4), c.mid) + d.line('M' + (cx + 38) + ' ' + y(4) + 'h16', c.grey, 1.6)) + T.row(cx + 66, y(4) - 18, 36, 'textfix', 24, { b: 1 }));
    s += T.g('l1', T.svg(ring(y(4), c.clay, c.red, 1.12) + d.line('M' + (cx + 13) + ' ' + (y(4) + 5) + 'l8-8 5 9 10-10', '#fff', 7) + d.line('M' + (cx + 13) + ' ' + (y(4) + 5) + 'l8-8 5 9 10-10', '#8E3A26', 3) + d.box(cx + 52, y(4) - 25, 252, 50, 11, '#F6D5CB', 1.8, '#B24A31')) + T.row(cx + 70, y(4) - 25, 50, 'textfix, poisoned', 25, { b: 2, c: T.CLAY }), cx, y(4));
    s += T.g('l2', T.svg(ring(y(4), c.green, GR, 1.2) + d.box(cx + 52, y(4) - 29, 252, 58, 12, c.green, 2, GR) + T.tick(cx + 300, y(4) - 27, 15)) + T.row(cx + 70, y(4) - 29, 58, 'textfix 3.1.0', 29, { b: 2, c: OK }), cx, y(4));
    s += T.svg(bars);      // the links on their edge go through the rings, so they lie over them
    s += T.g('se', T.svg(k.sealD63(cx, y(8) + H / 2 - 2, 52)), cx, y(8) + H / 2 - 2);
    s += T.g('tp', T.svg(d.box(B.x, B.y + 82, 236, 42, 21, c.green, 1.6, GR) + T.tick(B.x + 23, B.y + 103, 12)) + T.row(B.x + 44, B.y + 82, 42, 'All tests passed', 23, { b: 1, c: OK }));
    return T.top('h0', '', 'The parts of the app') + T.top('h1', '', 'One poisoned part', T.CLAY) + T.top('h2', '', 'Each part is known', GR) + s;
  };
  // the letter: a sheet of paper that lies over the window
  var body = function (b, T) {
    var X = b.x - 21, Y = b.y - 69, W = b.w + 42, HH = b.h + 90, x = X + 28, w = W - 56, hot = ['your name and', 'your address'];
    return T.svg('<rect x="' + (X - 2) + '" y="' + (Y - 2) + '" width="' + (W + 4) + '" height="' + (HH + 4) + '" fill="#fff"/>' + T.box(X, Y, W, HH, 5, '#FFFEFA', 1.6) + k.known('greenleaf', x + 26, Y + 58, 54) + '<path d="M' + x + ' ' + (Y + 106) + 'h' + w + '" stroke="#C6D1E4" stroke-width="1.6"/>') + T.row(x + 68, Y + 28, 36, 'Greenleaf', 31, { b: 2 }) + T.row(x + 68, Y + 64, 28, 'Plants and garden', 21, { c: T.MUT })
      + T.t(x, Y + 142, 'Dear Simon,', 27) + T.t(x, Y + 206, 'a stranger copied', 28, { b: 1 })
      + T.g('ho', T.svg('<rect x="' + (x - 10) + '" y="' + (Y + 249) + '" width="' + (w + 20) + '" height="90" rx="10" fill="#F6D5CB"/>')) + hot.map(function (q, i) { return T.g('n' + i, T.t(x, Y + 256 + i * 40, q, 28, { b: 1 })) + T.g('r' + i, T.t(x, Y + 256 + i * 40, q, 28, { b: 1, c: T.CLAY })); }).join('')
      + T.t(x, Y + 356, 'from our shop.', 28, { b: 1 }) + T.t(x, Y + 440, 'We are very sorry.', 25) + T.t(x, Y + 510, 'Your team', 25, { c: T.MUT }) + T.t(x, Y + 544, 'at Greenleaf', 25, { c: T.MUT });
  };
  sc = k.scr({ id: 'h63', open: 1, pair: 'cu2-counter', screen: 'window', clean: 1, tag: 'Simon, a customer', title: ' ', sad: [2, '@copied'], three: [4, '@parts'], off: [7, '@supply'], ray: [0], x: 506, wide: 332, panelWidth: 366, shift: { x: -96 }, fade: 560, keep: 1,
    cue: { want: ['Only our own code', [3, '@care']], got: ['A poisoned part', [5, '@poisoned']] }, panel: panel, body: body });
  var Z = [7, '@supply'], P = '@poisoned';
  sc.play('ho', { o: 0 }, [[2, '@copied', { o: 1 }, 260]]); [0, 1].forEach(function (i) { sc.play('n' + i, {}, [[2, '@copied', { o: 0 }, 160]]); sc.play('r' + i, { o: 0 }, [[2, '@copied', { o: 1 }, 160]]); });
  sc.play('h0', {}, [[5, P, { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[5, P, { o: 1 }, 260, -180], [7, Z[1], { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[7, '@know', { o: 1 }, 260]]);
  sc.play('l0', {}, [[5, P, { o: 0 }, 160]]); sc.play('l1', { o: 0 }, [[5, P, { o: 1 }, 260], [7, Z[1], { o: 0 }, 220]]); sc.play('l2', { o: 0 }, [[7, Z[1], { o: 1 }, 320, -160]]);
  sc.play('tp', { o: 0 }, [[6, '@passed', { o: 1 }, 260], [7, Z[1], { o: 0 }, 160]]); sc.play('se', { s: .4, o: 0 }, [[7, '@check', { s: 1, o: 1 }, 320]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Supply chain'], ['All that goes into your app,', 'also from other people'], { on: 7, wait: '@supply+800' }, '@know', 96) + t.promise(92, 400, [['List the parts of an image', '@list'], ['Sign the image', '@sign'], ['What a signature proves', '@proves']], 8) };
  };
})();
