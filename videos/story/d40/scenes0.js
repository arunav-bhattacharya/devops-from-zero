/* Step 1, the opening in three parts: Robert in his hotel room with the page of Bookshop on his phone, and behind the scene a chain of three lamps. They are changed one after the other; each new lamp sits in its socket and stays dark.
   At the title one new lamp hangs beside the chain, still dark, and the three old lamps are on: the change waits. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 112, sag = 17, F = [.165, .5, .835], X = F.map(function (f) { return x + w * f; }), Y = F.map(function (f) { return k.lampAt(y, sag, f); }), RY = y + 246, LX = x + 84, LY = RY + 22, cw = w;
    var lamp = function (id, X0, Y0, z, st, v, c) { var cy = Y0 + 94 * z; return T.g(id, T.svg(k.lampBulb(X0, Y0, z, st)) + T.row(X0 - 40, cy - 20, 40, v, 27 * z, { b: 2, c: c, w: 80, al: 'center' }), X0, cy); };
    return T.top('h0', '', 'Three copies of the shop') + T.top('h1', '', 'One after the other') + T.top('h2', '', 'All new, and none works', T.CLAY) + T.top('h4', '', 'Nobody asked') + T.top('h3', '', 'The change waits', OK)
      + T.svg(d.box(x - 2, y - 9, 12, 18, 2, d.c.mid) + d.box(x + w - 10, y - 9, 12, 18, 2, d.c.mid) + k.lampCable(x + 4, y, w - 8, sag) + X.map(function (q, i) { return k.lampSocket(q, Y[i] - 3); }).join(''))
      + [0, 1, 2].map(function (i) { return lamp('a' + i, X[i], Y[i], 1, 'on', '1.1', '#1F5B3E') + lamp('b' + i, X[i], Y[i], 1, 'off', '1.2') + lamp('c' + i, X[i], Y[i], 1, 'bad', '1.2', T.CLAY); }).join('')
      // the report below the chain
      + T.g('rp', T.svg(d.sheet(x + 40, RY, cw - 80, 104, '#fff', 24) + T.tick(x + 82, RY + 62, 19)) + T.t(x + 62, RY + 8, 'Report', 21, { c: T.MUT }) + T.row(x + 114, RY + 40, 44, 'Success', 34, { b: 2, c: '#1F5B3E' }), x + w / 2, RY + 52)
      // the question that nobody asked
      + T.g('qu', T.svg(T.dash(x + 4, RY + 128, cw - 8, 104, 14, '#B24A31')) + T.row(x + 4, RY + 138, 42, 'Can you do your work?', 27, { b: 2, w: cw - 8, al: 'center' }), x + w / 2, RY + 180) + T.g('qn', T.svg(T.cross(x + w / 2 - 72, RY + 205, 12)) + T.row(x + w / 2 - 50, RY + 188, 34, 'Never asked', 23, { b: 1, c: T.CLAY }), x + w / 2, RY + 205)
      // the cure: the new lamp beside the chain, and the question
      + T.g('nw', T.svg(d.box(LX - 46, LY - 12, 92, 12, 3, d.c.mid) + k.lampSocket(LX, LY, 1.1)) + lamp('nl', LX, LY, 1.1, 'off', '1.2'), LX, LY + 90) + T.g('nq', T.svg(d.box(x + 176, LY + 26, w - 176, 156, 14, '#fff', 1.6)) + T.t(x + 194, LY + 40, 'Can you do<br>your work?', 26, { b: 2 })) + T.g('na', T.svg(d.box(x + 194, LY + 124, 124, 42, 21, d.c.blue, 1.3)) + T.row(x + 194, LY + 124, 42, 'Not yet', 24, { b: 2, w: 124, al: 'center' }), x + 256, LY + 145);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w, d = T.d, cw = 132;
    return T.t(x, y, 'Travel guide', 26, { b: 2 }) + T.svg(d.box(x + w / 2 - cw / 2, y + 44, cw, 146, 6, '#3F7C86', 1.6) + d.line('M' + (x + w / 2 - cw / 2 + 12) + ' ' + (y + 44) + 'v146', '#fff', 1.6) + k.known.sign('bookshop', x + w / 2 + 6, y + 117, 64, '#fff'))
      + T.line('pr', x, y + 206, w, 'E-book', '$12') + T.btn('bt', x, y + 266, w, 'Pay') + T.tap('tp', x + w / 2, y + 292) + T.note('er', x, y + 326, w, ['Payment not possible'], 'bad');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu10-hotel', clean: 1, tag: 'Robert, customer', app: 'Bookshop', field: false, sad: [2, '@cannot'], three: [3, '@shop'], off: [7, '@deployment'], ray: [1, '@train'],
    cue: { want: ['Travel guide paid', [1, '@buy']], got: ['Payment not possible', [2, '@cannot']] }, panel: panel, body: body });
  sc.play('pr', {}, []); sc.play('bt', {}, []); sc.play('tp', { s: 1.6, o: 0 }, [[2, '@but', { s: 1, o: 1 }, 200], [2, '@but', { s: 1.5, o: 0 }, 240, -240]]); sc.play('er', { o: 0 }, [[2, '@cannot', { o: 1 }, 220, -160]]);
  // the head line
  [[null, [4, '@one'], 'h0'], [[4, '@one'], [5, '@none'], 'h1'], [[5, '@none'], [6, '@kubernetes'], 'h2'], [[6, '@kubernetes'], [7, '@deployment'], 'h4'], [[7, '@old'], null, 'h3']].forEach(function (q) { sc.play(q[2], q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  // the lamps: the old one goes down, the new one comes up into the same socket
  ['@three', '@after', '@lamps'].forEach(function (q, i) {
    sc.play('a' + i, {}, [[4, q, { y: 56, o: 0 }, 420, 200], [4, q, { y: 0 }, 1, -260], [7, '@old', { o: 1 }, 240, -i * 160]]);
    sc.play('b' + i, { y: 56, o: 0 }, [[4, q, { y: 0, o: 1 }, 420, -280], [5, '@none', { o: 0 }, 160, -i * 180 - 120]]);
    sc.play('c' + i, { o: 0 }, [[5, '@none', { o: 1 }, 160, -i * 180], [7, '@deployment', { o: 0 }, 200]]);
  });
  sc.play('rp', { y: 14, o: 0 }, [[3, '@success', { y: 0, o: 1 }, 300], [7, '@deployment', { o: 0 }, 200]]);
  sc.play('qu', { o: 0 }, [[6, '@asked', { o: 1 }, 260], [7, '@deployment', { o: 0 }, 200]]); sc.play('qn', { o: 0 }, [[6, '@work', { o: 1 }, 240, -300], [7, '@deployment', { o: 0 }, 200]]);
  sc.play('nw', { o: 0 }, [[7, '@new', { o: 1 }, 300]]); sc.play('nl', {}, []); sc.play('nq', { o: 0 }, [[7, '@step', { o: 1 }, 260]]); sc.play('na', { s: .6, o: 0 }, [[7, '@step', { s: 1, o: 1 }, 260, -500]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html.replace('>9:41<', '>9:10<') + t.name(84, 86, ['Deployment'], ['It replaces old copies', 'with new ones, step by step'], { on: 7, wait: '@deployment+800' }, '@replaces+500', 92) + t.promise(92, 400, [['Tell it what ready means', '@ready'], ['Stop a bad version', '@stop'], ['Go back with one command', '@back']], 8) };
  };
})();
