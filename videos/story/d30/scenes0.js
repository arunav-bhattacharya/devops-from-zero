/* Step 1, the opening in three parts: Frank in the hall of the airport, the app Cloudbird on his phone with a page that stays empty, and behind the scene a balloon in a small cage, with the log of the app below it.
   The balloon is the heap, the cage is the memory limit. It grows, touches the bars and bursts. At the title a balloon of a firm size stands in the same cage, in green, with free space around it. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x + 70, y = B.y + 92, ly = B.y + 482, lw = 440, lx = B.x, r = function (i) { return ly + 10 + i * 34; };
    var ball = function (id, q, f, c, s) { return T.g(id, T.svg(k.balloon30(d, x, y, q, f, c)) + (s || ''), x + 150, y + 300); };
    var word = function (id, yy, a, b, f, c) { var w = b ? 172 : 92; return T.g(id, T.svg(T.box(x + 150 - w / 2, yy - 7, w, b ? 74 : 42, 9, f, 0)) + T.t(x, yy, a, 23, { w: 300, al: 'center', c: c || '#fff', b: 1 }) + T.t(x, yy + 28, b, 29, { w: 300, al: 'center', c: c || '#fff', b: 2 }), x + 150, yy + 25); };
    return T.top('h0', '', 'It stops and starts again') + T.top('h1', '', 'No error, no warning') + T.top('h2', '', 'Java in a container') + T.top('h3', '', 'Too much memory', T.CLAY) + T.top('h4', '', 'The heap has its size', OK)
      + T.svg(k.cage30(d, x, y, 'back'))
      + ball('b0', 52, d.c.mid, '#5C6F96') + ball('b1', 78, d.c.deep, T.INK) + ball('b2', 134, d.c.deep, T.INK)
      + ball('b4', 100, '#8CCBA8', OK)
      + T.g('bu', T.svg(d.many(10, function (q) { var a = q * Math.PI / 5 + .2, X = x + 150, Y = y + 176; return d.line('M' + (X + 34 * Math.cos(a)) + ' ' + (Y + 34 * Math.sin(a)) + 'L' + (X + 92 * Math.cos(a)) + ' ' + (Y + 92 * Math.sin(a)), d.c.red, 5); }) + d.many(5, function (q) { return d.shape('M' + (x + 64 + q * 40) + ' ' + (y + 302) + 'l9 -' + (12 + q % 2 * 8) + ' 15 ' + (12 + q % 2 * 8) + 'z', d.c.clay, 1.6, d.c.red); })), x + 150, y + 176)
      + T.svg(k.cage30(d, x, y, 'front')) + T.g('hot', T.svg(k.cage30(d, x, y, 'hot')))
      + word('w1', y + 176, 'heap', '', d.c.deep) + word('w2', y + 128, 'heap', 'up to 1 GB', d.c.deep) + word('w4', y + 150, 'heap', '384 MB', '#8CCBA8', '#17402C')
      + T.g('ws', T.svg(T.box(x + 84, y + 154, 132, 44, 9, '#fff', 2, d.c.red)) + T.row(x + 84, y + 154, 44, 'stopped', 26, { w: 132, al: 'center', c: d.c.red, b: 2 }), x + 150, y + 176) + T.g('lm', T.svg(T.box(x + 34, y + 332, 232, 42, 8, '#fff', 1.8)) + T.row(x + 34, y + 332, 42, 'limit: 512 MB', 24, { b: 2, w: 232, al: 'center' }), x + 150, y + 353)
      // the log
      + T.g('lg', T.svg(T.box(lx, ly, lw, 150, 9, '#141A24', 1.6)) + T.row(lx + 18, r(0) - 4, 32, 'The log of the app', 20.5, { c: T.dark.dim }))
      + T.cmd('l1', lx + 18, r(1) - 4, 'GET /pass 200', { z: 21 }) + T.cmd('l2', lx + 18, r(2) - 4, 'Cloudbird listens on port 8080', { z: 21 }) + T.cmd('l3', lx + 18, r(3) - 4, 'GET /pass 200', { z: 21 })
      + T.g('nl', T.svg(T.box(lx + 228, r(3) - 5, 196, 32, 7, '#2C3444', 0)) + T.row(lx + 228, r(3) - 5, 32, 'the last line', 20.5, { c: '#fff', w: 196, al: 'center' })) + T.g('no', T.svg(T.box(lx + 228, r(3) - 5, 196, 32, 7, '#4A2B2B', 0)) + T.row(lx + 228, r(3) - 5, 32, 'no line about it', 20.5, { c: T.dark.bad, w: 196, al: 'center' }));
  };
  var body = function (b, T) {
    var x = b.x, y = b.y - 6, w = b.w, H = 262;
    return T.t(x, y, 'Flight CB 204', 25, { b: 2 }) + T.t(x, y + 34, 'Seat 12A', 22, { c: T.MUT }) + T.g('gt', T.svg(T.box(x, y + 72, w, 46, 10, '#F3F6FB', 1.3, '#A9B9D6')) + T.row(x + 14, y + 72, 46, 'Gate closes in 10 min', 21, { b: 1 })) + T.g('gh', T.svg(T.box(x, y + 72, w, 46, 10, '#FBE9C8', 1.3, '#D9AE55')) + T.row(x + 14, y + 72, 46, 'Gate closes in 10 min', 21, { b: 2 }))
      + T.svg(T.dash(x, y + 134, w, H, 14)) + T.g('sp', T.g('rg', '<div></div>') + T.ring('rn', x + w / 2, y + 246, 34) + T.t(x, y + 316, 'Your boarding pass', 21, { w: w, al: 'center', c: T.MUT }))
      + T.g('em', T.svg(T.box(x, y + 134, w, H, 14, '#F6D5CB', 1.6, '#CF8F7C') + T.cross(x + w / 2, y + 226, 26)) + T.t(x, y + 272, 'It does not load', 24, { w: w, al: 'center', b: 2, c: T.CLAY }) + T.t(x, y + 316, 'Your boarding pass', 21, { w: w, al: 'center', c: T.CLAY }));
  };
  sc = k.scr({ id: 'o30', open: 1, pair: 'cu10-airport', clean: 1, tag: 'A passenger', app: 'Cloudbird', icon: function (x, y) { return k.known.sign('cloudbird', x, y, 20, '#24345A'); }, field: false, sad: [1, '@load'], three: [3, '@app'], off: [8, '@video'], ray: [1, '@opens'],
    cue: { want: ['The boarding pass', [1, '@opens']], got: ['It does not load', [1, '@load']] }, panel: panel, body: body });
  sc.play('gt', {}, []); sc.play('gh', { o: 0 }, [[2, '@closes', { o: 1 }, 260]]); sc.turn('rn', [[1, '@opens', 3]]); sc.play('sp', {}, [[1, '@load', { o: 0 }, 160]]); sc.play('em', { o: 0 }, [[1, '@load', { o: 1 }, 240, -120]]);
  [[null, [4, '@log']], [[4, '@log'], [5, '@java']], [[5, '@java'], [6, '@more']], [[6, '@more'], [8, '@video']], [[8, '@video'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  // sentence 3: the small balloon goes, and a new one comes. Then the heap grows
  sc.play('b0', {}, [[3, '@stops', { o: 0 }, 120], [3, '@starts', { o: 1 }, 260], [5, '@java', { o: 0 }, 160]]);
  sc.play('b1', { o: 0 }, [[5, '@java', { o: 1 }, 260, -120], [6, '@took', { o: 0 }, 160, -200]]); sc.play('b2', { s: .6, o: 0 }, [[6, '@took', { s: .6, o: 1 }, 160, -140], [6, '@more', { s: 1 }, 900], [6, '@stopped', { o: 0 }, 80]]);
  sc.play('hot', { o: 0 }, [[6, '@limit', { o: 1 }, 200], [8, '@video', { o: 0 }, 160]]); sc.play('bu', { s: .7, o: 0 }, [[6, '@stopped', { s: 1, o: 1 }, 220], [8, '@video', { o: 0 }, 160]]); sc.play('lm', { o: 0 }, [[5, '@memory', { o: 1 }, 260]]);
  sc.play('w1', { o: 0 }, [[5, '@java', { o: 1 }, 260, -260], [6, '@took', { o: 0 }, 120, -160]]); sc.play('w2', { o: 0 }, [[6, '@more', { o: 1 }, 220, -500], [6, '@stopped', { o: 0 }, 80]]); sc.play('ws', { o: 0 }, [[6, '@stopped', { o: 1 }, 200, -120], [8, '@video', { o: 0 }, 160]]); sc.play('w4', { o: 0 }, [[8, '@video', { o: 1 }, 260, -360]]);
  sc.play('b4', { s: .7, o: 0 }, [[8, '@video', { s: 1, o: 1 }, 420, -200]]);
  sc.play('lg', { in: 1 }, [[4, '@log']]); sc.play('l1', { in: 1 }, [[4, '@log', {}, 260, -120]]); sc.play('l2', { in: 1 }, [[4, '@log', {}, 260, -260]]); sc.play('l3', { in: 1 }, [[4, '@last']]); sc.play('nl', { o: 0 }, [[4, '@normal', { o: 1 }, 240], [7, '@cannot', { o: 0 }, 140]]); sc.play('no', { o: 0 }, [[7, '@cannot', { o: 1 }, 240, -140], [8, '@video', { o: 0 }, 160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Java in a', 'container'], ['A heap that fits', 'the memory limit'], { on: 8, wait: '@video+800' }, '@memory+500', 92) + t.promise(92, 400, [['Make the memory limit correct', '@correct'], ['Make the build fast', '@fast'], ['Make the image small', '@small']], 8) };
  };
})();
