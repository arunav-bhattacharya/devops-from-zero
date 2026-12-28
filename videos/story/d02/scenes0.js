/* Step 1, the opening in three parts: Mia on the sofa of the office, the terminal of her laptop (done, and then command not found, two times), and behind the scene a tool board on the wall.
   Three tools hang in their outlines. gh and kind lie in the box below the board. At the title they hang on the board too, and each tool has its version. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  // five hand tools as an outline, 72 wide and 88 high, with their middle at 0, 0
  var SHAPE = {
    git: 'M-30 -42 H8 Q26 -42 31 -26 H8 V44 H-8 V-20 H-30 Z',                                                              // a hammer
    python: 'M-7 40 V-6 A23 23 0 0 1 -13 -43 V-23 L0 -15 L13 -23 V-43 A23 23 0 0 1 7 -6 V40 A7 7 0 0 1 -7 40 Z',             // a spanner
    docker: 'M-17 -44 H17 V-18 H12 L10 44 H-4 L-6 36 L-12 32 L-7 26 L-13 21 L-8 15 L-14 10 L-9 4 L-15 -1 L-10 -7 L-16 -12 L-17 -18 Z',      // a saw
    gh: 'M-11 -38 Q-11 -44 -5 -44 H5 Q11 -44 11 -38 V-4 H5 V30 L8 44 H-8 L-5 30 V-4 H-11 Z',                                // a screwdriver
    kind: 'M-10 -44 H-2 V-16 H2 V-44 H10 L13 -14 Q12 -6 8 -1 Q24 18 20 44 H11 Q12 22 0 10 Q-12 22 -11 44 H-20 Q-24 18 -8 -1 Q-12 -6 -13 -14 Z'     // pliers
  };
  var panel = function (B, T) {
    var d = T.d, W = 345, x = B.x, y0 = B.y + 84, bh = 372, by = y0 + bh + 74, s = '', P = { git: [x + 62, y0 + 78], python: [x + 172, y0 + 78], docker: [x + 283, y0 + 78], gh: [x + 112, y0 + 254], kind: [x + 234, y0 + 254] }, V = { git: '2.56.0', python: '3.14.7', docker: '29.5.3', gh: '2.105.0', kind: '0.33.0' };
    var put = function (n, c, fill, sw, dash) { return '<g transform="translate(' + c[0] + ' ' + c[1] + ')">' + (dash ? '<path d="' + SHAPE[n] + '" fill="' + fill + '" stroke="' + sw + '" stroke-width="2.400" stroke-dasharray="6 5" stroke-linejoin="round"/>' : d.shape(SHAPE[n], fill, 1.7) + '<circle cx="0" cy="' + (n === 'kind' ? -6 : n === 'python' ? 32 : -34) + '" r="3" fill="#fff" stroke="#24345A" stroke-width="1.200"/>') + '</g>'; };
    s += T.top('h0', '', 'The tools are there') + T.top('h1', '', 'Not on the list', T.CLAY) + T.top('h2', '', 'Each tool answers', OK);
    // the board with its holes
    s += T.svg(d.box(x, y0, W, bh, 10, d.c.pale, 1.8) + d.many(15 * 16, function (q) { return d.disc(x + 18 + (q % 15) * 22, y0 + 18 + Math.floor(q / 15) * 22.4, 1.6, '#C3D1E8', 0); }));
    ['git', 'python', 'docker', 'gh', 'kind'].forEach(function (n) { var c = P[n], miss = n === 'gh' || n === 'kind';
      s += T.svg(T.box(c[0] - 50, c[1] - 60, 100, 158, 8, '#fff', 1.1, '#BFD0EE'));
      if (miss) s += T.g('o' + n, T.svg(put(n, c, '#fff', '#8794AE', 1))) + T.g('r' + n, T.svg(T.box(c[0] - 50, c[1] - 60, 100, 158, 8, d.c.clay, 1.8, '#A03E28') + put(n, c, '#fff', '#A03E28', 1))) + T.g('g' + n, T.svg(T.box(c[0] - 50, c[1] - 60, 100, 158, 8, d.c.green, 1.8, OK)));
      else s += T.g('g' + n, T.svg(T.box(c[0] - 50, c[1] - 60, 100, 158, 8, d.c.green, 1.8, OK))) + T.svg(put(n, c, d.c.mid));
      s += T.row(c[0] - 50, c[1] + 43, 28, n, 22, { b: 2, w: 100, al: 'center' }) + T.g('v' + n, T.row(c[0] - 50, c[1] + 69, 26, V[n], 21, { b: 2, c: OK, w: 100, al: 'center' })); });
    // the box with the two tools
    s += T.svg(d.box(x + 40, by - 8, W - 80, 22, 4, d.c.mid, 1.5));
    ['gh', 'kind'].forEach(function (n) { s += T.g('t' + n, T.svg(put(n, P[n], d.c.deep)), P[n][0], P[n][1]); });
    s += T.g('xgh', T.svg(T.cross(P.gh[0] + 38, P.gh[1] - 50, 13)), P.gh[0] + 38, P.gh[1] - 50) + T.g('xkind', T.svg(T.cross(P.kind[0] + 38, P.kind[1] - 50, 13)), P.kind[0] + 38, P.kind[1] - 50);
    s += T.svg(d.box(x + 28, by + 10, W - 56, 78, 6, d.c.blue, 1.8) + d.box(x + W / 2 - 30, by + 18, 60, 9, 4, '#fff', 1.3)) + T.g('bl', T.row(x + 28, by + 36, 40, 'On the disk: gh, kind', 23, { b: 2, w: W - 56, al: 'center' })) + T.g('be', T.row(x + 28, by + 36, 40, 'Empty now', 23, { b: 1, w: W - 56, al: 'center', c: T.MUT }));
    return s;
  };
  // the terminal: the script, done, the first command; and the same one more time
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, P = '<span style="color:#3FD36B">➜</span> ', C = function (c, q) { return '<span style="color:' + c + '">' + q + '</span>'; }, set = P + C('#3FD36B', 'bash') + ' ' + C('#D392F0', 'setup.sh'), gh = P + C('#3FD36B', 'gh') + ' ' + C('#3CCFE0', '--version');
    var two = function (n, y0) { return T.cmd('a' + n, x, y0, set) + T.cmd('d' + n, x, y0 + 40, C('#5DB974', 'done')) + T.cmd('c' + n, x, y0 + 84, gh) + T.card2('e' + n, x, y0 + 128, w, 'zsh', 'command not found: gh', 'bad'); };
    return ['9:00', '9:20', '9:50', '12:00'].map(function (q, i) { return T.time('t' + i, b, q, { dark: 1 }); }).join('') + two(1, y + 4) + two(2, y + 248)
      + T.g('nl', T.row(x, y + 486, 36, 'Noon: no line of code', 22, { b: 2, c: T.dark.bad, w: w, al: 'center' }));
  };
  sc = k.scr({ id: 'o2', open: 1, pair: 'mia-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Mia, new developer', sad: [3, '@found'], three: [6, '@script'], off: [8, '@video'], ray: [1, '@script'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 560,
    cue: { want: ['Version 2', [3, '@first']], got: ['command not found', [3, '@found']] }, panel: panel, body: body });
  sc.play('a1', { in: 1 }, [[1, '@script']]); sc.play('d1', { in: 1 }, [[2, '@done']]); sc.play('c1', { in: 1 }, [[3, '@command']]); sc.play('e1', { in: 1 }, [[3, '@found']]);
  sc.play('a2', { in: 1 }, [[4, '@install']]); sc.play('d2', { in: 1 }, [[4, '@same']]); sc.play('c2', { in: 1 }, [[4, '@same', undefined, undefined, -500]]); sc.play('e2', { in: 1 }, [[4, '@words']]); sc.play('nl', { in: 1 }, [[5, '@write']]);
  sc.play('t0', {}, [[2, '@twenty', { o: 0 }, 160]]); [[1, [2, '@twenty'], [4, '@same']], [2, [4, '@same'], [5, '@noon']], [3, [5, '@noon'], null]].forEach(function (q) { sc.play('t' + q[0], { o: 0 }, [[q[1][0], q[1][1], { o: 1 }, 160, -170]].concat(q[2] ? [[q[2][0], q[2][1], { o: 0 }, 160]] : [])); });
  [[null, [7, '@old']], [[7, '@old'], [8, '@video']], [[8, '@finds'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  ['gh', 'kind'].forEach(function (n, i) { var l = -i * 220;
    sc.play('o' + n, {}, []); sc.play('r' + n, { o: 0 }, [[7, '@old', { o: 1 }, 240, l], [8, '@video', { o: 0 }, 200]]); sc.play('x' + n, { s: .4, o: 0 }, [[7, '@old', { s: 1, o: 1 }, 240, l - 100], [8, '@video', { o: 0 }, 160]]);
    sc.play('t' + n, { y: 206 }, [[8, '@finds', { y: 0 }, 700, l]]); });
  ['git', 'python', 'docker', 'gh', 'kind'].forEach(function (n, i) { sc.play('g' + n, { o: 0 }, [[8, '@tool', { o: 1 }, 240, -500 - i * 120]]); sc.play('v' + n, { o: 0 }, [[8, '@check', { o: 1 }, 220, -i * 140]]); });
  sc.play('bl', { o: 0 }, [[6, '@disk', { o: 1 }, 240], [8, '@finds', { o: 0 }, 200]]); sc.play('be', { o: 0 }, [[8, '@finds', { o: 1 }, 240, -500]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Set up', 'your laptop'], ['A tool is ready when your shell', 'finds it and it answers'], { on: 8, wait: '@video+800' }, '@see+700', 104) + t.promise(92, 480, [['How a terminal finds a tool', '@finds'], ['One check for each tool', '@check'], ['Your project on GitHub', '@project']], 8) };
  };
})();
