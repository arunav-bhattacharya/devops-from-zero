/* Step 1, the opening in three parts: Priya on her balcony, the last page of an order on her phone, and behind the scene a smoke detector on a ceiling. Its place for the battery is empty, but its label says OK.
   At the cure the battery is in, a finger holds the test button, and the lamp is on. */
(function () {
  var k = KIT, S = k.S, t = k.studio, A = k.AL, sc, OK = '#2F7D55', RED = '#B24A31';
  var panel = function (B, T) {
    var d = T.d, x = B.x + 8, w = B.w - 16, y = B.y + 96, cx = x + w / 2, by = y + 86, bx = cx - 150, dy = y + 450, i;
    var puff = function (X, Y, r, a) { return d.disc(X, Y, r, ['#C6CEDA', '#D3DAE4', '#BCC5D3'][Math.round(r) % 3], 0); };
    var sm = function (L) { return T.svg(L.map(function (q) { return puff(cx + q[0], y + q[1], q[2], q[3] || .8); }).join('')); };
    return T.top('hd', '', 'The disk is full', T.CLAY) + T.top('h0', '', 'Smoke, but no alarm') + T.top('h1', '', 'It says OK, and cannot ring', T.CLAY) + T.top('h2', '', 'Let it ring one time')
      // smoke that goes up from the full disk
      + T.g('s1', sm([[0, 424, 26], [-26, 396, 30], [22, 386, 32], [-6, 356, 36], [34, 336, 30], [-40, 338, 30]])) + T.g('s2', sm([[0, 312, 36], [-52, 300, 32], [52, 296, 34], [-96, 284, 26], [96, 280, 26]]))
      + T.g('s3', sm([[-196, 236, 24], [-190, 196, 28], [-198, 150, 24], [196, 236, 24], [190, 192, 28], [198, 146, 24], [-150, 282, 26], [150, 284, 26]]))
      // the ceiling and the detector
      + T.g('de', T.svg(d.box(x, y, w, 24, 3, d.c.mid, 1.6) + d.many(14, function (q) { return d.line('M' + (x + 14 + q * 31) + ' ' + (y + 18) + 'l10 -12', '#8FB0E6', 1.4); })
        + d.box(cx - 176, y + 24, 352, 26, 6, d.c.blue, 1.6) + d.shape('M' + (cx - 168) + ' ' + (y + 50) + 'H' + (cx + 168) + 'V' + (y + 236) + 'Q' + (cx + 164) + ' ' + (y + 270) + ' ' + (cx + 126) + ' ' + (y + 270) + 'H' + (cx - 126) + 'Q' + (cx - 164) + ' ' + (y + 270) + ' ' + (cx - 168) + ' ' + (y + 236) + 'Z', '#fff', 1.8)
        + d.many(15, function (q) { return d.box(cx - 122 + q * 16.6, y + 246, 9, 13, 3, d.c.mid, 0); }) + d.box(bx, by, 186, 78, 8, '#EEF2F9', 1.6)))
      // the empty place, and the lid that covers it
      + T.g('em', T.svg(d.box(bx, by, 186, 78, 8, '#F6D5CB', 2.4, RED) + d.line('M' + (bx + 14) + ' ' + (by + 28) + 'v22', RED, 4) + d.line('M' + (bx + 172) + ' ' + (by + 28) + 'v22', RED, 4)) + T.row(bx, by, 78, 'empty', 26, { b: 2, c: '#A03E28', w: 186, al: 'center' }))
      + T.g('ba', T.svg(d.box(bx, by, 186, 78, 8, '#CFE8DF', 2.2, OK) + d.box(bx + 18, by + 17, 140, 44, 7, OK, 1.6) + d.box(bx + 158, by + 28, 9, 22, 2, d.c.ink, 0)) + T.row(bx + 18, by + 17, 44, 'battery', 23, { b: 1, c: '#fff', w: 140, al: 'center' }))
      + T.g('li', T.svg(d.box(bx, by, 186, 78, 8, d.c.blue, 1.8) + d.many(4, function (q) { return d.line('M' + (bx + 63 + q * 20) + ' ' + (by + 30) + 'v18', '#8FB0E6', 3); })))
      + T.g('dl', T.svg(d.box(cx + 56, by, 96, 78, 8, '#CFE8DF', 1.8, OK)) + T.row(cx + 56, by, 78, 'OK', 36, { b: 2, c: '#1F5B3E', w: 96, al: 'center' })
      // the lamp and the test button
      + T.svg(d.disc(bx + 26, y + 206, 15, d.c.blue, 1.8) + d.disc(cx + 104, y + 206, 20, d.c.mid, 1.8) + d.disc(cx + 104, y + 206, 13, '#fff', 1.4)) + T.row(cx - 14, y + 190, 32, 'Test', 23, { b: 1, w: 88, al: 'right' }))
      + T.g('la', T.svg(d.disc(bx + 26, y + 206, 26, '#CFE8DF', 0) + d.disc(bx + 26, y + 206, 15, OK, 1.8) + d.disc(bx + 21, y + 201, 4, '#BFE6D0', 0)), bx + 26, y + 206)
      + T.g('di', T.svg(d.box(cx - 132, dy, 264, 84, 10, d.c.clay, 2, RED) + d.disc(cx - 88, dy + 42, 27, '#fff', 1.6) + d.disc(cx - 88, dy + 42, 7, d.c.mid, 1.4) + d.line('M' + (cx - 64) + ' ' + (dy + 66) + 'L' + (cx - 84) + ' ' + (dy + 45), d.c.ink, 4)) + T.t(cx - 46, dy + 12, 'order disk', 22, { b: 1 }) + T.t(cx - 46, dy + 42, 'full since noon', 22, { b: 2, c: '#A03E28' }))
      + T.g('fi', T.svg(A.finger(cx + 104, y + 200, 1.32)))
      + T.g('pg', T.svg(d.line('M' + (bx + 26) + ' ' + (y + 232) + 'V' + (y + 398), OK, 4.5) + d.shape('M' + (bx + 14) + ' ' + (y + 390) + 'h24l-12 16z', OK, 0) + d.box(x + 6, y + 412, 236, 122, 18, '#3A4660', 1.8) + d.box(x + 20, y + 426, 208, 62, 8, '#DDF0D2', 1.6) + d.disc(x + 38, y + 511, 8, '#5BBF87', 0) + d.box(x + 160, y + 503, 26, 16, 8, '#8C98B2', 0) + d.box(x + 194, y + 503, 26, 16, 8, '#8C98B2', 0)) + T.row(x + 20, y + 426, 62, 'It rings', 27, { b: 2, c: '#1D3324', w: 208, al: 'center' }));
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.row(x + 2, y, 36, 'Your order', 28, { b: 2 }) + T.svg(T.box(x, y + 50, w, 128, 14, '#F3F6FB', 1.3, '#A9B9D6') + T.box(x + 14, y + 68, 60, 88, 5, '#6E9A78', 1.4) + T.d.line('M' + (x + 24) + ' ' + (y + 68) + 'v88', '#3F6B4B', 2) + T.d.shape('M' + (x + 48) + ' ' + (y + 136) + 'q-2 -22 0 -38q-14 2 -14 14q4 8 14 6q14 0 14 -14q-8 -4 -14 6', '#DDEFD9', 1.2))
      + T.t(x + 88, y + 72, 'A book', 23, { b: 1 }) + T.t(x + 88, y + 100, 'about plants', 23, { b: 1 }) + T.t(x + 88, y + 134, '1 book', 21, { c: T.MUT })
      + T.btn('bt', x, y + 200, w, 'Order') + T.btn('bo', x, y + 200, w, 'Order', { off: 1 }) + T.tap('ta', x + w / 2, y + 226) + T.note('no', x, y + 268, w, ['Order', 'not possible'], 'bad');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu9-balcony', clean: 1, tag: 'Priya, a customer', app: 'Bookshop', icon: function (x, y) { return k.known('bookshop', x, y, 30); }, field: false, sad: [1, '@possible'], three: [2, '@disk'], off: [7, '@prometheus'], ray: [1, '@priya'],
    cue: { want: ['Order saved', [1, '@orders']], got: ['Order not possible', [1, '@possible']] }, panel: panel, body: body });
  sc.play('ta', { s: 1.6, o: 0 }, [[1, '@orders', { s: 1, o: 1 }, 200, 100], [1, '@orders', { s: 1.5, o: 0 }, 260, -240]]);
  sc.play('bt', {}, [[1, '@orders', { o: 0 }, 160, -200]]); sc.play('bo', { o: 0 }, [[1, '@orders', { o: 1 }, 160, -200]]); sc.play('no', { o: 0, y: 14 }, [[1, '@possible', { o: 1, y: 0 }, 240]]);
  sc.play('s1', { o: 0, y: 60 }, [[3, '@exactly', { o: 1, y: 0 }, 900], [6, '@cure', { o: 0 }, 220]]); sc.play('s2', { o: 0, y: 60 }, [[3, '@nobody', { o: 1, y: 0 }, 900], [6, '@cure', { o: 0 }, 220]]);
  sc.play('s3', { o: 0, y: 50 }, [[5, '@page', { o: 1, y: 0 }, 800], [6, '@cure', { o: 0 }, 220]]);
  sc.play('li', { o: 0 }, [[3, '@alarm', { o: 1 }, 420], [4, '@old', { y: -10, o: 0 }, 420]]); sc.play('em', { o: 0 }, [[4, '@old', { o: 1 }, 200, 60], [6, '@cure', { o: 0 }, 160, -120]]); sc.play('ba', { o: 0 }, [[6, '@cure', { o: 1 }, 300, -180]]);
  ['de', 'dl', 'li'].forEach(function (q) { if (q !== 'li') sc.play(q, { o: 0 }, [[3, '@alarm', { o: 1 }, 420]]); });
  sc.play('hd', {}, [[3, '@alarm', { o: 0 }, 160]]); sc.play('di', { y: -190 }, [[3, '@team', { y: 0 }, 600], [6, '@cure', { o: 0 }, 220]]);
  sc.play('fi', { o: 0, y: 90 }, [[6, '@ring', { o: 1, y: 0 }, 480]]); sc.play('la', { o: 0, s: .6 }, [[6, '@time', { o: 1, s: 1 }, 260]]); sc.play('pg', { o: 0 }, [[7, '@alertmanager', { o: 1 }, 340]]);
  sc.play('h0', { o: 0 }, [[3, '@alarm', { o: 1 }, 260, -180], [5, '@page', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@page', { o: 1 }, 260, -170], [6, '@cure', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@cure', { o: 1 }, 260, -180]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html.replace('>9:41<', '>19:40<') + t.name(84, 86, ['Prometheus', 'Alertmanager'], ['One finds the problem,', 'the other one decides who gets the call'], { on: 7, wait: '@prometheus+800' }, '@decides', 78) + t.promise(92, 400, [['Write an alarm', '@write'], ['Test it', '@test'], ['Send it to the right person', '@send']], 8) };
  };
})();
