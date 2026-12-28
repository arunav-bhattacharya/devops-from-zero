/* Step 1, the opening in three parts: Paula in the entrance hall with a letter, the letter large, and behind the scene a shop window. Somebody opens its blind by hand, and people in the street read the invoices.
   The calendar goes on by three pages. At the title the blind is down, green, with a lock. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OKC = '#1F5B3E', MON = ['1', '2', '3'];
  var panel = function (B, T) {
    var d = k.pen35 = T.d, x = B.x + 6, w = B.w - 12, y = B.y + 92, h = 356, s = '', gy = B.y + 632, cx = x + w - 104, cy = gy - 124;
    s += T.top('h0', '', 'The storage of the shop') + T.top('h1', '', 'Open to the street', T.CLAY) + T.top('h2', '', 'Open for 3 months', T.CLAY) + T.top('h3', '', 'Closed, in the code', '#2F7D55');
    s += T.svg(k.win35(d, x, y, w, h)) + T.row(x, y + 2, 42, 'Invoices', 24, { b: 2, w: w, al: 'center' });
    s += T.g('bc', T.svg(k.blind35(d, x, y, w, h, 'calm')), x + w / 2, y + 46) + T.g('br', T.svg(k.blind35(d, x, y, w, 100, 'bad')), x + w / 2, y + 46);
    s += T.g('pu', T.svg(d.box(x + w / 2 - 66, y + 53, 132, 42, 8, '#fff', 2, '#B24A31')) + T.row(x + w / 2 - 66, y + 53, 42, 'public', 25, { b: 2, c: T.CLAY, w: 132, al: 'center' }), x + w / 2, y + 74);
    s += [[x + 34, .8], [x + 102, .9], [x + 170, .8]].map(function (q, i) { return T.g('f' + i, T.svg(k.folk35(d, q[0], gy, q[1]))); }).join('');
    s += T.g('ca', T.svg(d.box(cx, cy, 104, 124, 9, '#fff', 1.800) + d.box(cx, cy, 104, 34, 9, '#F6D5CB', 1.600) + d.many(3, function (i) { return d.line('M' + (cx + 24 + i * 28) + ' ' + (cy - 7) + 'v14', '#24345A', 3); })) + T.row(cx, cy + 34, 32, 'month', 21, { c: T.MUT, w: 104, al: 'center' })) + MON.map(function (m, i) { return T.g('m' + i, T.row(cx, cy + 62, 58, m, 48, { b: 2, c: T.CLAY, w: 104, al: 'center' })); }).join('');
    // the cure: the blind is down, with its lock
    s += T.g('bg', T.svg(k.blind35(d, x, y, w, h, 'ok')), x + w / 2, y + 46) + T.g('gl', T.svg(d.box(x + 34, y + 122, w - 68, 142, 14, '#fff', 2.200, '#2F7D55') + d.lock(x + w / 2, y + 160, 1.300, '#2F7D55')) + T.row(x + 34, y + 186, 32, 'private', 28, { b: 2, c: OKC, w: w - 68, al: 'center' }) + T.row(x + 34, y + 221, 28, 'written in the code', 22.5, { b: 1, c: OKC, w: w - 68, al: 'center' }), x + w / 2, y + 190) + T.g('gt', T.svg(T.tick(x + w - 34, y + 124, 19)), x + w - 34, y + 124)
      + T.g('gf', T.svg(d.box(x, gy - 132, w, 96, 12, '#EFF8F2', 2, '#2F7D55') + k.known('terraform', x + 46, gy - 84, 54)) + T.t(x + 88, gy - 118, 'main.tf', 25, { b: 2 }) + T.t(x + 88, gy - 84, 'The block: all four on', 22.5, { b: 1, c: OKC }), x + w / 2, gy - 84);
    return s;
  };
  // the letter: a sheet of paper that lies over the window
  var body = function (b, T) {
    var X = b.x - 21, Y = b.y - 69, W = b.w + 42, HH = b.h + 90, x = X + 26, w = W - 52, ln = function (id, i, s, c) { return T.g(id, T.t(x, Y + 176 + i * 37, s, 27, { b: 2, c: c })); };
    return T.svg('<rect x="' + (X - 2) + '" y="' + (Y - 2) + '" width="' + (W + 4) + '" height="' + (HH + 4) + '" fill="#fff"/>' + T.box(X, Y, W, HH, 5, '#FFFEFA', 1.600) + k.known('teashop', x + 24, Y + 50, 48) + '<path d="M' + x + ' ' + (Y + 92) + 'h' + w + '" stroke="#C6D1E4" stroke-width="1.600"/>') + T.row(x + 62, Y + 26, 48, 'Teashop', 31, { b: 2 })
      + T.t(x, Y + 114, 'Dear Paula,', 24) + ln('l0', 0, 'We are sorry.') + ln('l1', 1, 'For three months,') + ln('l2', 2, 'your invoices were') + T.g('hb', T.svg('<rect x="' + (x - 8) + '" y="' + (Y + 285) + '" width="' + (w + 16) + '" height="80" rx="9" fill="#F6D5CB"/>')) + ln('l3', 3, 'open to everybody', T.CLAY) + ln('l4', 4, 'on the internet.', T.CLAY)
      + T.g('on', T.row(x, Y + 384, 32, 'On each invoice:', 22.5, { c: T.MUT })) + ['your name', 'your address', 'all that you bought'].map(function (q, i) { return T.g('q' + i, T.svg(T.box(x, Y + 424 + i * 58, w, 48, 10, '#F3F6FB', 1.300, '#A9B9D6')) + T.row(x + 16, Y + 424 + i * 58, 48, q, 24, { b: 1 }), x + w / 2, Y + 448 + i * 58); }).join('');
  };
  sc = k.scr({ id: 'o35', open: 1, pair: 'cu9-hall', screen: 'window', clean: 1, tag: 'Paula, a customer', title: ' ', sad: [1, '@open'], three: [4, '@somebody'], off: [6, '@terraform'], ray: [1, '@sorry'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 560, keep: 1,
    cue: { want: ['Only for Paula', [3, '@invoices']], got: ['Open to everybody', [4, '@hand']] }, panel: panel, body: body });
  [['l0', '@sorry'], ['l1', '@three'], ['l2', '@invoices'], ['l3', '@open'], ['l4', '@internet']].forEach(function (q) { sc.play(q[0], { in: 1 }, [[1, q[1]]]); }); sc.play('hb', { o: 0 }, [[1, '@everybody', { o: 1 }, 260]]);
  sc.play('on', { in: 1 }, [[3, '@invoices']]); ['@name', '@address', '@bought'].forEach(function (q, i) { sc.play('q' + i, { in: 1 }, [[3, q]]); });
  var Z = [6, '@lock'];
  sc.play('h0', {}, [[4, '@hand', { o: 0 }, 180, -500]]); sc.play('h1', { o: 0 }, [[4, '@hand', { o: 1 }, 260, -680], [5, '@closed', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[5, '@closed', { o: 1 }, 260, -180], [6, '@terraform', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@lock', { o: 1 }, 260]]);
  // the blind goes up by hand: the calm one gets short, then a red one stays above
  sc.play('bc', {}, [[4, '@hand', { o: 0 }, 260, -500]]); sc.play('br', { o: 0 }, [[4, '@hand', { o: 1 }, 260, -500], [6, '@lock', { o: 0 }, 220]]); sc.play('pu', { s: .6, o: 0 }, [[4, '@help', { s: 1, o: 1 }, 260], [6, '@lock', { o: 0 }, 200]]);
  ['@customer', '@download'].forEach(function (q, i) { sc.play('f' + i, { x: -40, o: 0 }, [[4, q, { x: 0, o: 1 }, 460], [6, '@lock', { x: 0, o: 0 }, 240]]); }); sc.play('f2', { x: 40, o: 0 }, [[5, '@nobody', { x: 0, o: 1 }, 460], [6, '@lock', { x: 0, o: 0 }, 240]]);
  sc.play('ca', { in: 1 }, [[5, '@closed'], [6, '@lock', { o: 0 }, 240]]); [['@closed', '@shop'], ['@shop', '@person'], ['@person', null]].forEach(function (q, i) { sc.play('m' + i, { o: 0 }, [[5, q[0], { o: 1 }, 160, -100]].concat([q[1] ? [5, q[1], { o: 0 }, 100] : [6, '@lock', { o: 0 }, 240]])); });
  sc.play('bg', { o: 0 }, [[6, '@lock', { o: 1 }, 320]]); sc.play('gl', { y: -30, o: 0 }, [[6, '@storage', { y: 0, o: 1 }, 380]]); sc.play('gt', { s: .4, o: 0 }, [[6, '@code', { s: 1, o: 1 }, 300]]);
  sc.play('gf', { y: 24, o: 0 }, [[6, '@code', { y: 0, o: 1 }, 380]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Terraform on', 'a real cloud'], ['The lock stands in the code,', 'and each plan checks it'], { on: 6, wait: '@terraform+800' }, '@code', 92) + t.promise(92, 420, [['Make a private store', '@private'], ['Share the state', '@share'], ['A pipeline with no stored key', '@pipeline']], 7) };
  };
})();
