/* Step 1, the opening in three parts: Jack at his desk, the black terminal of his laptop with the line that has one space too much, and behind the scene a paper shredder that pulls in the list of names.
   The list has five names, and four of them are the shop. At the title the list has only the two old folders, in green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var NAMES = ['logs/old', 'app', 'config', 'logs', 'photos'];
  var panel = function (B, T) {
    var d = T.d, W = 345, x = B.x, lx = x + 38, lw = W - 76, ly = B.y + 92, rh = 46, lh = 5 * rh + 22, hy = ly + lh - 8, hh = 82, by = hy + hh, bh = 190, sx = x + 24, sw = W - 48, s = '';
    var row = function (id, i, s1, fill, c, y0) { return T.g(id, T.svg(T.box(lx + 12, y0 + i * rh, lw - 24, rh - 8, 7, fill, 1.2)) + T.row(lx + 28, y0 + i * rh, rh - 8, s1, 23, { b: 1, c: c })); };
    s += T.top('h0', '', 'One list of names') + T.top('h1', '', 'Four names too many', T.CLAY) + T.top('h2', '', 'Photos of today: lost', T.CLAY) + T.top('h3', '', 'Only two names', OK);
    // the place of the list when it is gone
    s += T.g('em', T.svg(T.dash(lx, ly + 40, lw, 150, 12) + T.cross(lx + lw / 2, ly + 88, 19)) + T.row(lx, ly + 118, 44, 'The shop is gone', 25, { b: 2, c: T.CLAY, w: lw, al: 'center' }));
    // the wrong list: it goes down into the slot, behind the machine
    s += T.g('li', T.svg(d.sheet(lx, ly, lw, lh, '#fff', 0)) + NAMES.map(function (n, i) { return row('n' + i, i, n, '#F3F6FB', i ? 0 : T.MUT, ly + 12) + (i ? row('r' + i, i, n, d.c.clay, T.CLAY, ly + 12) + T.g('x' + i, T.svg(T.cross(lx + lw - 34, ly + 12 + i * rh + 19, 12)), lx + lw - 34, ly + 12 + i * rh + 19) : ''); }).join(''));
    // the right list
    var gy = ly + lh - 8 - 2 * 58 - 26;
    s += T.g('ok', T.svg(d.sheet(lx - 10, gy, lw + 20, 2 * 58 + 40, '#fff', 0)) + ['logs/old-2026-09', 'logs/old-2026-10'].map(function (n, i) { return T.bar('g' + i, lx + 2, gy + 12 + i * 56, lw - 4, 48, n, { fill: d.c.green, z: 25, b: 2, r: 7, mid: 1, c: '#1F5B3E' }); }).join(''));
    s += T.g('tk', T.svg(T.tick(x + W / 2, gy - 48, 30)), x + W / 2, gy - 48);
    // the machine: head with its slot, lamps and a button; the bin with a window
    s += T.svg(d.box(sx, by - 6, sw, bh, 8, d.c.mid, 1.6) + d.box(sx + 30, by + 22, sw - 60, bh - 58, 8, '#fff', 1.4) + d.box(sx + 14, by + bh - 6, 34, 12, 3, d.c.ink, 0) + d.box(sx + sw - 48, by + bh - 6, 34, 12, 3, d.c.ink, 0));
    s += T.g('st', T.svg(d.many(26, function (q) { var px = sx + 42 + q * ((sw - 84) / 25), hgt = 58 + (q * 37 % 41); return d.box(px - 3, by + 22 + (bh - 58) - 5 - hgt, 6, hgt, 1, q % 3 ? '#fff' : d.c.clay, 1); })));
    s += T.svg(d.box(x, hy, W, hh, 14, d.c.deep, 1.8) + d.box(lx - 14, hy + 13, lw + 28, 12, 6, d.c.ink, 0) + d.many(5, function (q) { return d.line('M' + (x + 30 + q * 11) + ' ' + (hy + 44) + 'v20', '#8EB0E6', 3); }) + d.disc(x + W - 40, hy + 54, 11, '#fff', 1.4)) + T.row(x, hy + 34, 40, 'rm', 28, { b: 2, c: '#fff', w: W, al: 'center' }) + T.svg(d.disc(x + W - 40, hy + 54, 6, '#8794AE', 0)) + T.g('l1', T.svg(d.disc(x + W - 40, hy + 54, 6, d.c.red, 0))) + T.g('l2', T.svg(d.disc(x + W - 40, hy + 54, 6, '#3C9A6B', 0)));
    return s;
  };
  // the terminal: the line, the mark on its space, the empty prompt, and what is lost
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, u = 11.72, P = '<span style="color:#3FD36B">➜</span> ', C = function (c, q) { return '<span style="color:' + c + '">' + q + '</span>'; };
    return T.g('lg', T.row(x, y + 52, 36, 'log = what a program did', 21, { b: 1, c: '#8DB6FF', w: w, al: 'right' })) + T.g('sa', T.row(x, y + 52, 36, '* = all names that fit', 21, { b: 1, c: '#8DB6FF', w: w, al: 'right' })) + T.g('sp', T.svg(T.box(x + u * 17 + 1, y + 3, u - 2, 34, 3, '#E0573C', 0) + '<path d="M' + (x + u * 17.5) + ' ' + (y + 42) + 'l9 13h-18z" fill="#E0573C"/>') + T.t(x + u * 17.5 - 150, y + 60, 'One space too much', 21, { b: 2, c: T.dark.bad, w: 214, al: 'right' }))
      + T.cmd('c1', x, y + 4, P + C('#3FD36B', 'rm') + ' ' + C('#3CCFE0', '-rf') + ' logs/old ' + C('#5C9DFF', '*'))
      + T.cmd('c2', x, y + 104, P + '<span style="display:inline-block;width:11px;height:22px;background:#E9E9E7;vertical-align:-4px"></span>')
      + T.g('no', T.svg('<rect x="' + x + '" y="' + (y + 158) + '" width="' + w + '" height="86" rx="12" fill="none" stroke="#5B6880" stroke-width="2" stroke-dasharray="8 7"/>') + T.row(x, y + 164, 36, 'No question', 22, { c: '#D9E1F0', w: w, al: 'center' }) + T.row(x, y + 200, 36, 'No message', 22, { c: '#D9E1F0', w: w, al: 'center' }))
      + T.card2('go', x, y + 268, w, 'Bookshop', 'Everything is gone', 'bad') + T.card2('bk', x, y + 360, w, 'Backup', 'From the night', '') + T.card2('ph', x, y + 452, w, 'New photos of today', 'Lost', 'bad');
  };
  sc = k.scr({ id: 'o3', open: 1, pair: 'jack-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Jack, engineer', sad: [6, '@gone'], three: [5, '@asks'], off: [8, '@shell'], ray: [1, '@delete'], x: 420, wide: 330, panelWidth: 345, shift: { x: -96 }, fade: 560,
    cue: { want: ['Two folders deleted', [1, '@two']], got: ['The shop is empty', [6, '@gone']] }, panel: panel, body: body });
  sc.play('c1', {}, []); sc.play('lg', { in: 1 }, [[2, '@log'], [3, '@type', { o: 0 }, 140]]); sc.play('sa', { in: 1 }, [[3, '@stands'], [4, '@space', { o: 0 }, 140, 160]]); sc.play('sp', { o: 0 }, [[4, '@space', { o: 1 }, 260]]); sc.play('c2', { o: 0 }, [[5, '@prints', { o: 1 }, 200]]); sc.play('no', { in: 1 }, [[5, '@nothing']]); sc.play('go', { in: 1 }, [[6, '@gone']]); sc.play('bk', { in: 1 }, [[7, '@backup']]); sc.play('ph', { in: 1 }, [[7, '@photos']]);
  [[null, [6, '@app']], [[6, '@app'], [7, '@photos']], [[7, '@photos'], [8, '@shell']], [[8, '@list'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  sc.play('n0', {}, []); [[1, '@app', 0], [2, '@settings', 0], [3, '@settings', -340], [4, '@photos', 0]].forEach(function (q) { sc.play('n' + q[0], {}, []); sc.play('r' + q[0], { o: 0 }, [[6, q[1], { o: 1 }, 240, q[2]]]); sc.play('x' + q[0], { s: .4, o: 0 }, [[6, q[1], { s: 1, o: 1 }, 240, q[2] - 80]]); });
  sc.play('li', {}, [[6, '@gone', { y: 250 }, 900], [6, '@gone', { o: 0 }, 60]]); sc.play('em', { o: 0 }, [[6, '@gone', { o: 1 }, 260, -920], [8, '@shell', { o: 0 }, 180]]);
  sc.play('st', { o: 0 }, [[6, '@gone', { o: 1 }, 500, -300], [8, '@shell', { o: 0 }, 200]]); sc.play('l1', { o: 0 }, [[6, '@app', { o: 1 }, 160], [8, '@shell', { o: 0 }, 160]]);
  sc.play('ok', { y: -40, o: 0 }, [[8, '@list', { y: 0, o: 1 }, 420]]); sc.play('tk', { s: .4, o: 0 }, [[8, '@star', { s: 1, o: 1 }, 300]]); sc.play('l2', { o: 0 }, [[8, '@list', { o: 1 }, 200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(9), s: t.light() + sc.html + t.name(84, 86, ['The shell'], ['It reads your line, and it', 'writes names for the star'], { on: 8, wait: '@shell+800' }, '@reads+700', 104) + t.promise(92, 400, [['How the shell reads a line', '@reads'], ['Your way on a server', '@way'], ['How to delete safely', '@delete']], 9) };
  };
})();
