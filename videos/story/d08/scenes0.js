/* Step 1, the opening: Grace at her desk, the terminal on her laptop, and behind the scene two lines with six photos on pegs. Three photos fall to the floor. At the title they hang again, in green, and the list of the reflog stands in their place. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', N = ['Start', 'Delivery', '20 euros', 'Cart', 'Number', 'Remove'];
  var panel = function (B, T) {
    var d = T.d, x = B.x + 4, y = B.y + 118, W = 342, w = 104, h = 112, g = (W - 3 * w) / 2, L2 = y + 152, fl = B.y + 624, s = '';
    var X = function (i) { return x + (i % 3) * (w + g); }, Y = function (i) { return (i < 3 ? y : L2) + 10; };
    var pic = function (i, st) { return T.svg(k.photo(d, X(i), Y(i), i, st)) + T.row(X(i), Y(i) + 74, 38, N[i], 21, { b: 1, w: w, al: 'center' }); };
    s += T.top('h0', '', 'The history of Git') + T.top('h1', '', 'Three commits fall off', T.CLAY) + T.top('h2', '', 'Still on the disk') + T.top('h3', '', 'The commits are back', OK);
    s += T.svg([y, L2].map(function (q) { return d.line('M' + (x - 6) + ' ' + q + 'H' + (x + W + 6), 0, 2.2); }).join('') + d.line('M' + (x - 6) + ' ' + fl + 'H' + (x + W + 6), 0, 2));
    s += T.g('em', T.svg([3, 4, 5].map(function (i) { return '<rect x="' + X(i) + '" y="' + Y(i) + '" width="' + w + '" height="' + h + '" rx="4" fill="#FBF1EE" stroke="#C98F80" stroke-width="2" stroke-dasharray="8 7"/>'; }).join('')));
    // the list of the reflog, in the place of the photos on the floor
    s += T.g('rl', T.svg(d.box(x, fl - 134, W, 118, 10, '#fff', 1.6) + '<path d="M' + (x + 1) + ' ' + (fl - 92) + 'v-32a9 9 0 0 1 9-9h' + (W - 20) + 'a9 9 0 0 1 9 9v32z" fill="' + d.c.green + '"/>') + T.row(x + 18, fl - 134, 42, 'The reflog', 22, { b: 1 }) + T.row(x + 18, fl - 84, 56, T.mono('HEAD@{1}  9d8d7c6'), 24, { b: 1 }));
    for (var i = 0; i < 3; i++) s += T.g('p' + i, pic(i, 0));
    for (i = 3; i < 6; i++) s += T.g('p' + i, pic(i, 0) + T.g('r' + i, pic(i, 'bad')) + T.g('g' + i, pic(i, 'ok')));
    s += T.svg([0, 1, 2, 3, 4, 5].map(function (q) { return k.peg(d, X(q) + w / 2, (q < 3 ? y : L2) + 2); }).join(''));
    return s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, D = T.dark, s = '';
    s += T.cmd('k0', x, y, 'git reset --hard HEAD~3', { b: 1, c: '#fff' }) + T.card2('one', x, y + 318, w, 'One saved state', 'A commit') + T.card2('big', x, y + 50, w, 'This morning', '3 hours of work: gone', 'bad');
    s += T.g('fh', T.t(x, y, 'Files', 21, { c: D.dim })) + ['README.md', 'delivery.py', 'cart.py'].map(function (q, i) { return T.cmd('f' + i, x, y + 30 + i * 34, q); }).join('') + T.cmd('fx', x, y + 98, '<span style="text-decoration:line-through">cart.py</span> is gone', { c: D.bad });
    s += T.g('ch', T.t(x, y + 152, 'Commits of this morning', 21, { c: D.dim })) + ['Add the cart', 'Change the number', 'Remove a book'].map(function (q, i) { return T.did('c' + i, x, y + 184 + i * 34, q, { ok: 1 }) + T.did('d' + i, x, y + 184 + i * 34, q, { bad: 1 }); }).join('') + T.did('df', x, y + 252, 'Remove a book: fault', { bad: 1 });
    s += T.cmd('k1', x, y + 312, 'git reset --hard HEAD~3', { b: 1, c: '#fff' }) + T.g('k2', T.cmd('k3', x, y + 350, 'HEAD is now at d24e5f5') + T.cmd('k4', x, y + 380, 'Free delivery from 20') + T.cmd('k5', x, y + 410, 'euros'));
    return s;
  };
  sc = k.scr({ id: 'g1', open: 1, pair: 'grace-office', clean: 1, dark: 1, tag: 'Grace, developer', title: 'Terminal', sad: [5, '@back'], three: [5, '@three'], off: [8, '@video'], ray: [1, '@three'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, fade: 580,
    cue: { want: ['One commit back', [4, '@undo']], got: ['Three commits gone', [6, '@gone']] }, panel: panel, body: body });
  sc.play('k0', {}, [[2, '@grace', { o: 0 }, 200]]); sc.play('one', { o: 0 }, [[3, '@one', { o: 1 }, 280], [4, '@last', { o: 0 }, 200]]);
  sc.play('big', { o: 0 }, [[1, '@three', { o: 1 }, 300], [2, '@grace', { o: 0 }, 200]]);
  sc.play('fh', { o: 0 }, [[2, '@wrote', { o: 1 }, 260]]); sc.play('f0', { o: 0 }, [[2, '@wrote', { o: 1 }, 260]]); sc.play('f1', { o: 0 }, [[2, '@wrote', { o: 1 }, 260, -100]]); sc.play('f2', { o: 0 }, [[2, '@cart', { o: 1 }, 260], [6, '@gone', { o: 0 }, 200]]); sc.play('fx', { o: 0 }, [[6, '@gone', { o: 1 }, 260, -200]]);
  sc.play('ch', { o: 0 }, [[2, '@saved', { o: 1 }, 260]]);
  [0, 1, 2].forEach(function (i) { sc.play('c' + i, { o: 0 }, [[2, '@three', { o: 1 }, 260, -i * 240], i === 2 ? [4, '@fault', { o: 0 }, 180] : [6, '@history', { o: 0 }, 180, -i * 120]]); sc.play('d' + i, { o: 0 }, [[6, '@history', { o: 1 }, 240, -180 - i * 120]]); });
  sc.play('df', { o: 0 }, [[4, '@fault', { o: 1 }, 240], [6, '@history', { o: 0 }, 180, -420]]);   // the last commit has a fault: red at its word
  sc.play('k1', { o: 0 }, [[4, '@copies', { o: 1 }, 260]]); sc.play('k2', { o: 0 }, [[6, '@answers', { o: 1 }, 260]]); ['k3', 'k4', 'k5'].forEach(function (q) { sc.play(q, {}, []); });
  // the photos: they fall straight, are red on the floor, and go up again in green
  var M = [[null, [5, '@gives']], [[5, '@gives'], [7, '@still']], [[7, '@still'], [8, '@video']], [[8, '@undo'], null]];
  M.forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  for (var i = 0; i < 3; i++) sc.play('p' + i, {}, []);
  for (i = 3; i < 6; i++) { sc.play('p' + i, {}, [[5, '@gives', { y: 222 }, 620, (i - 3) * 130 - 260], [8, '@undo', { y: 0 }, 760, -(i - 3) * 160]]); sc.play('r' + i, { o: 0 }, [[5, '@no', { o: 1 }, 260], [8, '@undo', { o: 0 }, 260]]); sc.play('g' + i, { o: 0 }, [[8, '@undo', { o: 1 }, 260]]); }
  sc.play('em', { o: 0 }, [[5, '@gives', { o: 1 }, 260], [8, '@undo', { o: 0 }, 300, -800]]);
  sc.play('rl', { o: 0 }, [[8, '@lost', { o: 1 }, 300]]);
  S[1] = function () { return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['How Git keeps', 'your work'], ['What you committed', 'comes back'], { on: 8, wait: '@video+800' }, '@video+1300', 78) + t.promise(92, 400, [['Save in small steps', '@steps'], ['Choose the correct undo', '@undo'], ['Get a lost commit back', '@lost']], 8) }; };
})();
