/* Step 1, the opening: Olivia at the white board, with no phone and no laptop. Beside her stands the drawing that she looks at: two rooms, a wall between them, and a hatch that opens one time in a month.
   Her box "Price fix" stands at the end of a pile. Below, the line of time to its scale: a sliver of work, and a queue. At the title the hatch is open and one green box goes through. */
(function () {
  var k = KIT, S = k.S, t = k.studio, D = k.D1, sc, OK = '#23614A';
  // a wall with a hatch from the front; open: the shutter is up
  var wall = function (T, x, y, w, h, hy, hh) { var d = T.d, n = Math.round(h / 20), g = h / n; return d.box(x, y, w, h, 3, '#C9D3E6', 1.6) + d.many(n, function (r) { return (r ? d.line('M' + x + ' ' + (y + r * g) + 'H' + (x + w), '#fff', 2) : '') + d.line('M' + (x + (r % 2 ? .3 : .68) * w) + ' ' + (y + r * g + 2) + 'v' + (g - 4), '#fff', 2); }) + d.box(x - 6, hy - 8, w + 12, hh + 16, 4, d.c.ink, 0) + d.box(x, hy, w, hh, 0, '#fff', 0); };
  var shut = function (T, x, w, hy, hh) { var d = T.d, n = Math.round(hh / 12); return d.box(x, hy, w, hh, 0, '#8794AE', 0) + d.many(n - 1, function (q) { return d.line('M' + x + ' ' + (hy + (q + 1) * hh / n) + 'h' + w, '#5C6B87', 1.8); }) + d.box(x + w / 2 - 13, hy + hh - 11, 26, 6, 3, d.c.ink, 0); };
  var box = function (T, x, y, w, h, s, fill, c) { var d = T.d; return T.svg(d.box(x, y, w, h, 6, fill, 1.5) + d.box(x + w / 2 - w * .1, y, w * .2, h * .2, 0, '#fff', 0)) + (s ? T.row(x, y + h * .2, h * .7, s, 24, { b: 2, c: c || '#fff', w: w, al: 'center' }) : ''); };
  var sign = function (T, x, y, s) { var w = Math.round(k.tw2(s, 23, 700)) + 34; return T.svg(T.box(x, y, w, 38, 7, '#24345A', 0)) + T.row(x, y, 38, s, 23, { b: 2, c: '#fff', w: w, al: 'center' }); };
  var free = function (b, T) {
    var d = T.d, x = b.x, w = b.w, y = b.y + 56, h = 356, rw = 372, wx = x + rw, ww = 52, fl = y + h - 26, hy = fl - 142, hh = 142, rx = wx + ww, rr = x + w - rx, s = '', by = y + h + 34, bx = x + 112, bw = w - 112;
    s += T.svg(d.box(x, y, rw, h, 8, '#F4F7FC', 1.6) + d.box(rx, y, rr, h, 8, '#F4F7FC', 1.6) + d.box(x, fl, rw, 26, 4, '#DAD3C6', 1.2) + d.box(rx, fl, rr, 26, 4, '#DAD3C6', 1.2)) + sign(T, x + 14, y + 14, 'Build') + sign(T, rx + 22, y + 14, 'Run');
    s += T.svg(wall(T, wx, y - 6, ww, h + 12, hy, hh) + shut(T, wx, ww, hy, hh));
    s += T.g('mo', T.svg(T.box(wx + 26 - 160, y - 56, 320, 42, 9, '#F6D5CB', 1.4) + d.shape('M' + (wx + 18) + ' ' + (y - 15) + 'h16l-8 10z', '#F6D5CB', 0)) + T.row(wx + 26 - 160, y - 56, 42, 'Opens one time in a month', 22.5, { b: 2, c: T.CLAY, w: 320, al: 'center' }));
    // the others, and her own box
    s += [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var c = i % 3, r = Math.floor(i / 3); return T.g('p' + i, box(T, x + 178 + c * 62, fl - (r + 1) * 50, 58, 46, '', '#D6C8B2')); }).join('');
    s += T.g('fx', box(T, x + 22, fl - 78, 136, 76, 'Price fix', d.c.deep));
    s += T.g('dn', T.svg(T.box(x + 22, fl - 130, 136, 42, 10, '#CFE8DF', 1.4) + T.tick(x + 46, fl - 109, 12)) + T.row(x + 66, fl - 130, 42, 'Done', 24, { b: 2, c: OK }));
    s += T.g('dy', T.svg(T.box(x + 22, fl - 138, 136, 50, 10, d.c.red, 0)) + T.row(x + 22, fl - 138, 50, '19 days', 28, { b: 2, c: '#fff', w: 136, al: 'center' }));
    // the customers
    s += T.svg([0, 1, 2].map(function (i) { return k.ink.portrait(rx + 62 + i * 78, fl - 88, .78, D.CU[i], 1, {}); }).join('')) + T.row(rx, fl - 70, 30, 'Customers', 22, { b: 1, c: T.MUT, w: rr, al: 'center' });
    s += T.g('cu', T.t(rx, y + 74, '900', 54, { b: 2, c: T.CLAY, w: rr, al: 'center', lh: 1.1 }) + T.row(rx, y + 134, 32, 'pay €5 too much', 24, { b: 2, c: T.CLAY, w: rr, al: 'center' }));
    s += T.g('wp', T.t(rx, y + 74, '€25', 54, { b: 2, c: T.CLAY, w: rr, al: 'center', lh: 1.1 }) + T.row(rx, y + 134, 32, 'must be €20', 24, { b: 2, c: T.CLAY, w: rr, al: 'center' }));
    // the line of time, to its scale
    s += T.g('wk', T.row(x, by, 40, 'Work', 25, { b: 2 }) + T.svg(d.box(bx, by, 6, 40, 1, d.c.deep, 0)) + T.row(bx + 20, by, 40, '3 hours', 25, { b: 2, c: T.BLUE }));
    s += T.g('qu', T.row(x, by + 60, 56, 'Queue', 25, { b: 2 })) + '<div class="a" style="left:' + bx + 'px;top:' + (by + 60) + 'px;width:' + bw + 'px;height:56px;overflow:hidden;border-radius:8px">' + T.g('qb', T.svg(d.box(0, 0, bw, 56, 8, d.c.red, 0))) + '</div>' + T.g('qt', T.row(bx, by + 60, 56, '19 days, and no list shows it', 26, { b: 2, c: '#fff', w: bw, al: 'center' }));
    return s;
  };
  var fin = function (B, T) {
    var d = T.d, x = B.x + 24, w = B.w - 48, y = B.y + 96, h = 372, ww = 50, rw = (w - ww) / 2, wx = x + rw, rx = wx + ww, fl = y + h - 26, hh = 130, hy = fl - 142, s = '';
    s += T.row(x, B.y + 26, 52, 'One team', 36, { b: 2, c: '#17233F', w: w, al: 'center' });
    s += T.svg(d.box(x, y, rw, h, 8, '#F4F7FC', 1.6) + d.box(rx, y, rw, h, 8, '#F4F7FC', 1.6) + d.box(x, fl, rw, 26, 4, '#DAD3C6', 1.2) + d.box(rx, fl, rw, 26, 4, '#DAD3C6', 1.2)) + sign(T, x + 14, y + 14, 'Build') + sign(T, rx + 20, y + 14, 'Run');
    s += T.svg(wall(T, wx, y - 6, ww, h + 12, hy, hh) + shut(T, wx, ww, hy, 16));
    s += T.g('gb', box(T, rx + 26, fl - 92, 134, 90, 'Price fix', d.c.ok), rx + 93, fl - 47);
    s += T.g('gl', T.svg(d.arrow(x + 24, fl - 46, wx - 14, fl - 46, d.c.ok, 6)));
    s += T.g('gs', T.svg(T.box(x, y + h + 28, w, 104, 14, '#CFE8DF', 1.6) + T.tick(x + 58, y + h + 80, 24)) + T.row(x + 98, y + h + 28, 104, 'Same day', 46, { b: 2, c: OK }));
    return s;
  };
  sc = k.scr({ id: 'o1', pair: 'olivia-board', clean: 1, tag: 'Olivia, developer', sad: [4, '@nineteen'], three: [0], off: [6, '@devops'], ray: [0], x: 530, wide: 698, panelWidth: 480, shift: { x: 0 }, big: { x: 0 }, free: free, fin: fin,
    cue: { want: ['Correct price today', [2, '@done']], got: ['19 days later', [4, '@nineteen']] } });
  sc.play('fx', { in: 1 }, [[1, '@repair']]); sc.play('dn', { in: 1 }, [[2, '@done'], [4, '@nineteen', { o: 0 }, 160, 160]]); sc.play('mo', { in: 1 }, [[3, '@month']]);
  [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (i) { sc.play('p' + i, { y: -40, o: 0 }, [[4, '@fix', { y: 0, o: 1 }, 300, -i * 70 + 200]]); });
  sc.play('dy', { o: 0 }, [[4, '@nineteen', { o: 1 }, 260, -60]]); sc.play('cu', { in: 1 }, [[4, '@hundred']]); sc.play('wp', { in: 1 }, [[1, '@five'], [4, '@nine', { o: 0 }, 160, 0]]);
  sc.play('wk', { in: 1 }, [[5, '@three']]); sc.play('qu', { in: 1 }, [[5, '@rest']]); sc.play('qb', { x: -590 }, [[5, '@rest', { x: 0 }, 1100]]); sc.play('qt', { o: 0 }, [[5, '@queue', { o: 1 }, 260, -500]]);
  sc.play('gb', { x: -190, s: 1, o: 1 }, [[6, '@same', { x: 0 }, 900]]); sc.play('gl', { o: 0 }, [[6, '@same', { o: 1 }, 260, -700]]); sc.play('gs', { in: 1 }, [[6, '@runs']]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 92, ['DevOps'], ['One team builds the software,', 'and the same team runs it'], { on: 6, wait: '@devops+800' }, '@builds', 124) + t.promise(92, 430, [['Follow one change', '@follow'], ['Find where it waits', '@find'], ['Measure a team with five numbers', '@measure']], 7) };
  };
})();
