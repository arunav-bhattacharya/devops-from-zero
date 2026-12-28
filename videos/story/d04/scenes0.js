/* Step 1, the opening in three parts: Max at his desk at night, the terminal with the log (equal grey lines, a search for error with no result), and behind the scene a paper roll that has no end.
   One line of the paper is red. At the title the roll is cut: one short strip stays, its line is green and has its number. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  // times of real lines of the log, from its first line to the end: at 23:10 Max is in the middle of the log (14:36), at 00:10 he is at its end
  var TM = ['06:00:00', '06:00:04', '06:00:08', '06:00:10', '06:00:12', '06:00:16', '06:00:20', '06:00:24', '06:00:28', '06:52:08', '07:22:08', '08:22:08', '09:22:08', '10:22:08', '11:22:08', '12:22:08', '13:22:08', '14:22:08', '14:36:00', '14:36:04', '14:36:08', '14:36:10', '14:36:12', '14:36:16', '14:36:20', '14:36:24', '14:36:28', '00:09:24', '00:09:28', '00:09:32', '00:09:36', '00:09:40', '00:09:44', '00:09:48', '00:09:52', '00:09:56'];
  var panel = function (B, T) {
    var d = T.d, W = 345, x = B.x, y0 = B.y + 92, px = x + 40, pw = W - 80, fy = B.y + 596, s = '', i, ln = '', G = 19;
    s += T.top('h0', '', '48,000 grey lines') + T.top('h1', '', 'Two hours of reading', T.CLAY) + T.top('h2', '', 'One line has the reason', T.CLAY) + T.top('h3', '', 'In under one second', OK);
    // the paper below the roll, its equal lines, and the folded pile on the floor
    for (i = 0; i < 100; i++) ln += d.box(18, i * G, 46, 5, 2.5, '#BCC9DE', 0) + d.box(76, i * G, pw - 98, 5, 2.5, '#BCC9DE', 0);
    s += T.g('pp', T.svg(d.box(px, y0 + 40, pw, fy - y0 - 84, 0, '#fff', 1.5)) + '<div class="a" style="left:' + (px + 1) + 'px;top:' + (y0 + 76) + 'px;width:' + (pw - 2) + 'px;height:' + (fy - y0 - 122) + 'px;overflow:hidden">' + T.g('ln', T.svg(ln)) + '</div>'
      + T.svg(d.many(6, function (q) { return d.box(px - 14 + (q % 2) * 10, fy - 44 + q * 9, pw + 18, 9, 4, q % 2 ? '#fff' : d.c.blue, 1.3); })));
    s += T.g('rd', T.svg(T.box(x, y0 + 236, W, 56, 9, d.c.clay, 1.8, '#A03E28')) + T.row(x, y0 + 236, 56, 'bank login refused: key expired', 22.5, { b: 2, c: T.CLAY, w: W, al: 'center' }), x + W / 2, y0 + 264);
    s += T.g('wn', T.svg(T.box(x, y0 + 194, 100, 36, 9, '#C98A2B', 0)) + T.row(x, y0 + 194, 36, 'WARN', 22, { b: 2, c: '#fff', w: 100, al: 'center' }), x + 50, y0 + 212);
    // the short end of the paper after the cut, and the strip
    s += T.g('sh', T.svg(d.slip(px, y0 + 40, pw, 62, '#fff')));
    s += T.g('ok', T.svg(d.box(x, y0 + 212, W, 176, 4, '#fff', 1.6) + d.line('M' + x + ' ' + (y0 + 212) + 'h' + W, '#fff', 3) + d.line('M' + x + ' ' + (y0 + 212) + 'h' + W, null, 1.6, '9 7') + d.line('M' + x + ' ' + (y0 + 388) + 'h' + W, '#fff', 3) + d.line('M' + x + ' ' + (y0 + 388) + 'h' + W, null, 1.6, '9 7'))
      + T.t(x + 20, y0 + 232, 'Line', 24, { c: T.MUT }) + T.t(x + 72, y0 + 219, '44612', 40, { b: 2, c: OK }) + T.svg(T.box(x + 6, y0 + 296, W - 12, 62, 9, d.c.green, 1.6, '#7FB59B')) + T.row(x + 6, y0 + 296, 62, 'bank login refused: key expired', 21.5, { b: 2, c: '#1F5B3E', w: W - 12, al: 'center' }));
    s += T.g('tk', T.svg(T.tick(x + W - 42, y0 + 250, 24)), x + W - 42, y0 + 250);
    // the roll on its holder
    s += T.svg(d.box(x + 6, y0 - 4, 22, 84, 5, d.c.mid, 1.5) + d.box(x + W - 28, y0 - 4, 22, 84, 5, d.c.mid, 1.5) + d.box(x + 28, y0 + 26, W - 56, 24, 0, d.c.deep, 1.5) + d.box(px, y0, pw, 72, 7, '#fff', 1.6) + d.many(4, function (q) { return d.line('M' + (px + 8) + ' ' + (y0 + 50 + q * 5) + 'h' + (pw - 16), '#C3D1E8', 1.2); }) + d.disc(x + 17, y0 + 38, 5, '#fff', 1.4) + d.disc(x + W - 17, y0 + 38, 5, '#fff', 1.4));
    return s;
  };
  // the terminal: the log, line after line, and the search in it
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.time('c0', b, '22:10', { dark: 1 }) + T.time('c1', b, '23:10', { dark: 1 }) + T.time('c2', b, '00:10', { dark: 1 }) + T.card2('pay', x, y, w, 'Bookshop, since 22:00', 'Nobody can pay', 'bad')
      + T.g('ps', T.svg(T.box(x, y + 98, w, 76, 12, '#2C3444', 0)) + T.row(x, y + 102, 36, 'Payment service', 22, { b: 2, c: '#fff', w: w, al: 'center' }) + T.row(x, y + 134, 36, 'It asks the bank', 21, { c: '#A9B4C6', w: w, al: 'center' }))
      + T.g('hd', T.row(x, y + 92, 34, 'payments.log', 22, { b: 2, c: '#fff' }) + T.svg('<path d="M' + x + ' ' + (y + 130) + 'h' + w + '" stroke="#3A465C" stroke-width="1.6"/>') + '<div class="a" style="left:' + x + 'px;top:' + (y + 138) + 'px;width:' + w + 'px;height:288px;overflow:hidden">' + T.g('ls', TM.map(function (q, i) { return T.row(0, i * 32, 32, q + ' INFO payments', 21, { c: '#A9B4C6' }); }).join('')) + '</div>')
      + T.g('se', T.svg(T.box(x, y + 440, w, 44, 9, '#2C3444', 0)) + T.row(x + 14, y + 440, 44, '/error', 22, { b: 1, c: '#fff' })) + T.g('no', T.row(x + 14, y + 490, 40, 'Pattern not found', 22, { b: 1, c: T.dark.bad }));
  };
  sc = k.scr({ id: 'o4', open: 1, pair: 'max-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Max, on call', sad: [6, '@hours'], three: [5, '@line'], off: [8, '@search'], ray: [1, '@customer'], x: 420, wide: 330, panelWidth: 345, shift: { x: -96 }, fade: 560,
    cue: { want: ['Reason in one minute', [3, '@open']], got: ['Two hours of scrolling', [6, '@hours']] }, panel: panel, body: body });
  sc.play('pay', { in: 1 }, [[1, '@pay']]); sc.play('ps', { in: 1 }, [[2, '@payment'], [3, '@log', { o: 0 }, 140]]); sc.play('hd', { in: 1 }, [[3, '@log']]); sc.play('se', { in: 1 }, [[4, '@search']]); sc.play('no', { in: 1 }, [[4, '@none']]);
  sc.play('ls', {}, [[5, '@read', { y: -9 * 32 }, 900], [5, '@forty', { y: -18 * 32 }, 1500], [6, '@hours', { y: -27 * 32 }, 1200, 500]]);
  sc.play('c0', {}, [[5, '@read', { o: 0 }, 160]]); sc.play('c1', { o: 0 }, [[5, '@read', { o: 1 }, 160, -170], [6, '@hours', { o: 0 }, 160]]); sc.play('c2', { o: 0 }, [[6, '@hours', { o: 1 }, 160, -170]]);
  [[null, [6, '@hours']], [[6, '@hours'], [7, '@reason']], [[7, '@reason'], [8, '@search']], [[8, '@finds'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  sc.play('ln', {}, [[5, '@forty', { y: -48 * 19 }, 2200], [6, '@after', { y: -70 * 19 }, 1800], [7, '@after', { y: -76 * 19 }, 900]]);
  sc.play('rd', { s: .9, o: 0 }, [[7, '@reason', { s: 1, o: 1 }, 260], [8, '@search', { o: 0 }, 200]]); sc.play('wn', { s: .6, o: 0 }, [[7, '@warning', { s: 1, o: 1 }, 240], [8, '@search', { o: 0 }, 200]]);
  sc.play('pp', {}, [[8, '@search', { o: 0 }, 220, -400]]); sc.play('sh', { o: 0 }, [[8, '@search', { o: 1 }, 200, -400]]); sc.play('ok', { y: -34, o: 0 }, [[8, '@finds', { y: 0, o: 1 }, 420]]); sc.play('tk', { s: .4, o: 0 }, [[8, '@less', { s: 1, o: 1 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(9), s: t.light() + sc.html + t.name(84, 70, ['Search in', 'log files'], ['The right question finds', 'the one line you need'], { on: 8, wait: '@search+800' }, '@finds+300', 104) + t.promise(92, 480, [['Look into a large log', '@look'], ['Search it with grep', '@grep'], ['Describe a text by its shape', '@describe']], 9) };
  };
})();
