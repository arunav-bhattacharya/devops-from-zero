/* Step 1, the opening in three parts: Alice at the market, the page of Nailbox on her phone, and behind the scene two jars with the same label and different content.
   A jar is a server, the label is the tag, the paper in the jar is the price rule. At the title both jars have the same paper, and the label is the start of the digest. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, c = d.c, w = 204, X = [B.x + 6, B.x + B.w - 6 - w], y = B.y + 100, h = 512, G = y + h, s = '';
    var jar = function (x) { var e = 30; return d.shape('M' + (x + 34) + ' ' + (y + 40) + 'V' + (y + 62) + 'C' + (x + 34) + ' ' + (y + 86) + ' ' + x + ' ' + (y + 84) + ' ' + x + ' ' + (y + 122) + 'V' + (G - e) + 'a' + e + ' ' + e + ' 0 0 0 ' + e + ' ' + e + 'H' + (x + w - e) + 'a' + e + ' ' + e + ' 0 0 0 ' + e + ' ' + -e + 'V' + (y + 122) + 'C' + (x + w) + ' ' + (y + 84) + ' ' + (x + w - 34) + ' ' + (y + 86) + ' ' + (x + w - 34) + ' ' + (y + 62) + 'V' + (y + 40) + 'Z', c.pale, 2) + d.line('M' + (x + 14) + ' ' + (y + 130) + 'V' + (G - 44), '#fff', 5)
      + T.box(x + 26, y, w - 52, 42, 7, c.mid, 1.8) + d.many(12, function (q) { return d.line('M' + (x + 39 + q * 11.5) + ' ' + (y + 9) + 'v24', '#7F9BCB', 2); }); };
    var paper = function (id, x, p, fill, ink) { return T.g(id, T.svg(d.sheet(x + 32, y + 140, w - 64, 132, fill, 24)) + T.row(x + 32, y + 160, 60, p, 52, { b: 2, c: ink, w: w - 64, al: 'center' }) + T.row(x + 32, y + 220, 34, 'euros', 24, { c: ink, w: w - 64, al: 'center' }), x + w / 2, y + 206); };
    var lab = function (id, x, a, b, fill, ink, st) { return T.g(id, T.svg(T.box(x - 1, y + 312, w + 2, 100, 4, fill, 2, st)) + T.row(x, y + 322, 34, a, 22, { c: ink, w: w, al: 'center' }) + T.row(x, y + 356, 42, b, 30, { b: 2, c: ink, w: w, al: 'center' }), x + w / 2, y + 362); };
    X.forEach(function (x, i) { s += T.svg(jar(x)) + T.g('e' + i, T.svg(T.dash(x + 32, y + 140, w - 64, 132, 6)));
      s += paper('p' + i, x, i ? '89' : '79', '#fff', '#24345A') + (i ? '' : paper('p9', x, '89', c.green, '#1F5B3E')) + (i ? paper('p8', x, '89', c.green, '#1F5B3E') : '')
        + lab('a' + i, x, 'nailbox', 'latest', '#fff', '#24345A') + lab('b' + i, x, 'nailbox', 'latest', c.clay, T.CLAY, '#B24A31') + lab('c' + i, x, 'sha256', 'cce9ac...', c.green, '#1F5B3E', '#2F7D55')
        + T.row(x, y + 440, 36, 'Server ' + (i + 1), 25, { b: 1, w: w, al: 'center' }) + T.g('k' + i, T.svg(T.tick(x + w - 8, y + 312, 18)), x + w - 8, y + 312); });
    s += T.svg(T.box(B.x - 4, G, B.w + 8, 14, 3, c.mid, 1.6));
    return T.top('h0', '', 'One name, two servers') + T.top('h1', '', 'One name, two prices', T.CLAY) + T.top('h2', '', 'One number, one content', OK) + s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.g('hd', T.row(x + 2, y - 4, 30, 'Drill', 23, { b: 1 })) + T.svg(T.box(x, y + 34, w, 118, 14, '#F3F6FB', 1.3, '#A9B9D6') + k.drillD(x + w / 2 - 8, y + 90, 1.12, 1))
      + T.sum('s79', x, y + 166, w, 'Price today', '79 euros') + T.g('ld', T.svg(T.box(x, y + 166, w, 98, 14, '#F3F6FB', 1.3, '#A9B9D6'))) + T.ring('rg', x + w / 2, y + 215, 18) + T.sum('s89', x, y + 166, w, 'Price today', '89 euros', { bad: 1 })
      + T.line('l1', x, y + 280, w, 'Her friend', '79', { ok: 1 }) + T.line('l2', x, y + 334, w, 'Alice', '89', { bad: 1 }) + T.line('l3', x, y + 388, w, 'Angry', '40 more', { bad: 1 });
  };
  sc = k.scr({ id: 'a18', open: 1, pair: 'alice-phone', clean: 1, tag: 'Alice, customer', app: 'Nailbox', icon: function (x, y) { return k.known.sign('nailbox', x, y, 18, '#24345A'); }, field: false, sad: [2, '@eighty'], three: [4, '@servers'], off: [7, '@digest'], ray: [1, '@alice'], cue: { want: ['One price', [2, '@again']], got: ['79, then 89', [2, '@eighty']] }, panel: panel, body: body });
  sc.play('s79', { in: 1 }, [[1, '@seventy'], [2, '@again', { o: 0 }, 160]]); sc.play('ld', { o: 0 }, [[2, '@again', { o: 1 }, 160], [2, '@eighty', { o: 0 }, 200]]); sc.play('rg', { o: 0 }, [[2, '@again', { o: 1 }, 160], [2, '@eighty', { o: 0 }, 160]]); sc.play('s89', { o: 0 }, [[2, '@eighty', { o: 1 }, 220]]);
  sc.play('l1', { in: 1 }, [[3, '@friend']]); sc.play('l2', { in: 1 }, [[3, '@alice']]); sc.play('l3', { in: 1 }, [[3, '@forty']]);
  sc.play('h0', {}, [[6, '@different', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[6, '@different', { o: 1 }, 260, -180], [7, '@digest', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[7, '@names', { o: 1 }, 260]]);
  [0, 1].forEach(function (i) {
    sc.play('e' + i, {}, [[6, '@different', { o: 0 }, 200]]); sc.play('p' + i, { y: -26, o: 0 }, [[6, '@different', { y: 0, o: 1 }, 420, i ? -320 : 0], [7, '@digest', { o: 0 }, 160]]);
    sc.play('a' + i, { o: 0 }, [[4, '@nailbox', { o: 1 }, 260, i ? -200 : 0], [5, '@label', { o: 0 }, 200]]); sc.play('b' + i, { o: 0 }, [[5, '@label', { o: 1 }, 200]].concat(i ? [[5, '@moved', { y: -18 }, 300], [5, '@build', { y: 0 }, 360]] : []).concat([ [7, '@digest', { o: 0 }, 200]])); sc.play('c' + i, { o: 0 }, [[7, '@digest', { o: 1 }, 260]]);
    sc.play('k' + i, { s: .4, o: 0 }, [[7, '@each', { s: 1, o: 1 }, 260, i ? -200 : 0]]); sc.play(i ? 'p8' : 'p9', { o: 0 }, [[7, '@digest', { o: 1 }, 260, -120]]);
  });
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Digest'], ['A number that names', 'exactly one content'], { on: 7, wait: '@digest+800' }, '@number+700', 104) + t.promise(92, 400, [['Look into an image', '@look'], ['Give it a version', '@version'], ['Start the same content everywhere', '@start']], 8) };
  };
})();
