/* Step 1, the opening in three parts: Helen at her kitchen table in the evening, the mail of a stranger on her laptop, and behind the scene the X-ray picture of a suitcase.
   The suitcase is the image. From the outside it is only the app. In the X-ray picture the layers lie one on the other, and a key lies in one of them. At the title only Python, the libraries and the app are in it, and the key lies outside. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#1F5B3E', GR = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, c = d.c, x = B.x + 4, w = 252, y = B.y + 92, h = 500, ix = x + 14, iw = w - 28, y0 = y + 54, s = '';
    k.O22 = { kx: x + w + 16, ky: y + 300 };
    var rows = [['App', 58, c.blue], ['Delete the file', 48, c.mid], ['Libraries', 84, c.blue], ['', 104, '#fff'], ['Linux, Python', 104, c.blue]], Y = y0, ky = 0;
    s += T.svg(k.caseD22(x, y, w, h));
    rows.forEach(function (r, i) { var yy = Y; Y += r[1] + 6; if (i === 3) { ky = yy; s += T.g('kl', T.svg(T.box(ix, yy, iw, r[1], 6, '#fff', 1.6))) + T.g('kr', T.svg(T.box(ix, yy, iw, r[1], 6, c.clay, 2.4, c.red))); return; }
      s += T.g('w' + i, T.svg(T.box(ix, yy, iw, r[1], 6, r[2], 1.6)) + T.row(ix + 16, yy, r[1], r[0], 23, { b: 2 })); });
    // the key: in its layer, first blue, then red
    s += T.g('k0', T.svg(d.key(ix + 58, ky + 50, 2.1, c.deep)), ix + 100, ky + 52) + T.g('k1', T.svg(d.key(ix + 58, ky + 50, 2.1, c.red)), ix + 100, ky + 52) + T.g('kt', T.svg(d.line('M' + (x + w + 8) + ' ' + (ky + 52) + 'h12', c.red, 3)) + T.row(x + w + 26, ky + 26, 52, 'Token', 23, { b: 2, c: T.CLAY }));
    // the cure: three green blocks, the key outside
    s += T.g('g0', T.svg(T.box(ix, y0, iw, 130, 6, c.green, 1.8, GR)) + T.row(ix + 18, y0, 130, 'App', 30, { b: 2, c: OK })) + T.g('g1', T.svg(T.box(ix, y0 + 136, iw, 140, 6, c.green, 1.8, GR) + T.box(ix, y0 + 282, iw, 140, 6, c.green, 1.8, GR)) + T.row(ix + 18, y0 + 136, 140, 'Libraries', 30, { b: 2, c: OK }) + T.row(ix + 18, y0 + 282, 140, 'Linux, Python', 26, { b: 2, c: OK })) + T.g('g2', T.svg(T.tick(x + w - 6, y + 52, 19)), x + w - 6, y + 52);
    s += T.g('g3', T.svg(d.key(x + w + 32, y + h - 74, 1.35, c.deep)) + T.t(x + w + 14, y + h - 46, 'Token,<br>outside', 21, { b: 2 }));
    // the suitcase from the outside
    s += T.g('cl', T.svg(k.caseD22(x, y, w, h, { closed: 1, c: '#DCE6F6' }) + T.box(x + 74, y + 190, w - 148, 118, 10, '#fff', 1.6) + k.known('nailbox', x + w / 2, y + 236, 52)) + T.row(x + 74, y + 266, 36, 'The app', 22, { b: 2, w: w - 148, al: 'center' }));
    s += T.g('tg', T.svg(T.box(x + 40, y + h + 8, w - 80, 38, 8, '#fff', 1.6)) + T.row(x + 40, y + h + 8, 38, 'nailbox:1.1', 22, { b: 2, w: w - 80, al: 'center' }));
    return T.top('h0', '', 'The image, in X-ray') + T.top('h1', '', 'The token is inside', T.CLAY) + T.top('h2', '', 'Only what it needs', GR) + s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.g('m0', T.t(x, y - 2, 'Inbox', 23, { b: 1 }) + T.svg(d0(T, x, y + 40, w))) + T.g('m1', T.mail(b, 'From', 'A stranger', 'Is this yours?') + T.t(x, y + 122, 'I found this in your<br>public image:', 22, { lh: 1.36 }) + T.svg(T.box(x, y + 196, w, 54, 11, '#F6E4DE', 1.6, '#CF8F7C')) + T.row(x, y + 196, 54, T.mono('nbx-practice-4711'), 21, { b: 2, c: T.CLAY, w: w, al: 'center' }))
      + T.line('l1', x, y + 268, w, 'The image', 'public', { h: 48 }) + T.line('l2', x, y + 326, w, 'Private code', 'open', { bad: 1, h: 48 }) + T.line('l3', x, y + 384, w, 'Build step', 'rm pip.conf', { h: 48 }) + T.line('l4', x, y + 442, w, 'Seen in 3 months', 'no', { h: 48 });
  };
  function d0(T, x, y, w) { return [0, 1, 2].map(function (i) { return T.box(x, y + i * 74, w, 62, 11, '#F3F6FB', 1.2, '#C6D1E4') + T.d.text(x + 18, y + 18 + i * 74, w * .6, 2, 20, 5 + i); }).join(''); }
  sc = k.scr({ id: 'h22', open: 1, pair: 'helen-home', clean: 1, tag: 'Helen, engineer', title: 'Mail', sad: [2, '@public'], three: [5, '@image'], off: [7, '@image'], ray: [1, '@writes'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, fade: 580,
    cue: { want: ['The file is deleted', [4, '@deletes']], got: ['The token is inside', [5, '@keeps']] }, panel: panel, body: body });
  sc.play('m0', {}, [[1, '@writes', { o: 0 }, 200]]); sc.play('m1', { o: 0 }, [[1, '@writes', { o: 1 }, 260, -180]]);
  sc.play('l1', { in: 1 }, [[2, '@public']]); sc.play('l2', { in: 1 }, [[3, '@read']]); sc.play('l3', { in: 1 }, [[4, '@build']]); sc.play('l4', { in: 1 }, [[6, '@months']]);
  // the suitcase
  var Z = '@image';
  sc.play('cl', {}, [[5, '@layers', { o: 0 }, 420]]); sc.play('h0', {}, [[6, '@hid', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[6, '@hid', { o: 1 }, 260, -180], [7, Z, { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[7, '@only', { o: 1 }, 260]]);
  [0, 1, 2, 4].forEach(function (i) { sc.play('w' + i, {}, [[7, Z, { o: 0 }, 260]]); }); sc.play('kl', {}, [[7, Z, { o: 0 }, 200]]); sc.play('kr', { o: 0 }, [[6, '@hid', { o: 1 }, 240], [7, Z, { o: 0 }, 260]]);
  sc.play('k0', { o: 0, s: .5 }, [[5, '@keeps', { o: 1, s: 1 }, 360], [6, '@hid', { o: 0 }, 200]]); sc.play('k1', { o: 0 }, [[6, '@hid', { o: 1 }, 240], [7, Z, { o: 0 }, 260]]); sc.play('kt', { o: 0 }, [[6, '@hid', { o: 1 }, 260, -200], [7, Z, { o: 0 }, 200]]);
  sc.play('g0', { o: 0 }, [[7, Z, { o: 1 }, 300, -200]]); sc.play('g1', { o: 0 }, [[7, Z, { o: 1 }, 300, -200]]); sc.play('g3', { o: 0 }, [[7, '@only', { o: 1 }, 300]]); sc.play('g2', { s: .4, o: 0 }, [[7, '@needs', { s: 1, o: 1 }, 260]]); sc.play('tg', {}, [[7, Z, { o: 0 }, 200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Image'], ['A stack of layers', 'with your app in it'], { on: 7, wait: '@image+800' }, '@world+500', 104) + t.promise(92, 400, [['Keep secrets out', '@keep'], ['Build in two stages', '@build'], ['Check an image before you share it', '@check']], 8) };
  };
})();
