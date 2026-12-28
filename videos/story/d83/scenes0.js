/* Step 1, the opening in three parts: Leo at his desk, the terminal with three good tests and the sign-in page of the shop that fails, and behind the scene a ship with no walls inside.
   At the title the same ship has a wall between test and production, and a rule above production. */
(function () {
  var k = KIT, S = k.S, t = k.studio, d = k.d83, sc, OK = '#23614A';
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, C = function (c, q) { return '<span style="color:' + c + '">' + q + '</span>'; };
    return T.g('tm', T.row(x, y, 30, 'This afternoon, 16:00', 20.5, { c: T.dark.dim })) + T.cmd('c1', x, y + 38, C('#3FD36B', '➜') + ' ' + C('#3FD36B', './shop-test.sh'))
      + T.g('tb', T.svg(T.box(x, y + 82, w, 72, 10, '#2C3444', 0)) + T.row(x + 14, y + 88, 30, 'The table customers', 20.5, { c: T.dark.dim }) + T.row(x + 14, y + 116, 32, 'the smallest size', 23, { c: '#fff', b: 2 }))
      + T.g('er', T.svg(T.box(x, y + 82, w, 72, 10, '#F6D5CB', 1.2, '#B24A31')) + T.row(x + 14, y + 88, 30, 'aws: error', 20.5, { c: '#8E3A26' }) + T.row(x + 14, y + 116, 32, 'Table already exists', 22, { b: 2, c: '#8E3A26' }))
      + T.g('ok', ['new customer', 'sign in', 'customer leaves'].map(function (q, i) { return T.svg(T.tick(x + 13, y + 190 + i * 36, 11)) + T.row(x + 36, y + 172 + i * 36, 36, q + ': good', 21.5, { c: '#fff' }); }).join(''))
      + T.g('pg', T.svg(T.box(x, y + 298, w, 172, 14, '#FFFFFF', 0)) + T.row(x + 16, y + 308, 34, 'Teashop', 22, { b: 2 }) + T.svg(T.box(x + 16, y + 348, w - 32, 44, 9, '#E8EFFA', 1.2, '#A9B9D6')) + T.row(x + 16, y + 348, 44, 'Sign in', 22, { b: 1, w: w - 32, al: 'center' }) + T.svg(T.box(x + 16, y + 404, w - 32, 50, 9, '#F6D5CB', 1.2, '#B24A31')) + T.row(x + 16, y + 404, 50, 'Please try again later', 20.5, { b: 2, w: w - 32, al: 'center', c: '#8E3A26' }));
  };
  var panel = function (B, T) {
    var D = T.d, W = 344, x = B.x + 4, y = B.y + 100, H = 516, q = d.ship('sh', x, y, W, H), a = q.a, b = q.b, s = '';
    var tag = function (r, n) { return T.svg(D.box(r[0] + 8, r[1] + 4, r[2] - 18, 38, 8, '#fff', 1.4)) + T.row(r[0] + 8, r[1] + 4, 38, n, 22, { b: 2, w: r[2] - 18, al: 'center' }); }, tab = function (r, n, fill, c) { return T.svg(D.box(r[0] + 10, r[1] + 56, r[2] - 22, 82, 9, fill, 1.5, c)) + T.row(r[0] + 10, r[1] + 60, 30, 'customers', 20.5, { b: 1, w: r[2] - 22, al: 'center' }) + T.row(r[0] + 10, r[1] + 88, 46, n, 34, { b: 2, w: r[2] - 22, al: 'center' }); };
    s += T.top('h0', '', 'No wall inside') + T.top('h1', '', 'The live table is small', T.CLAY) + T.top('h2', '', 'Now a wall and a rule', OK);
    s += T.svg(q.base) + T.g('dry', T.svg(q.dry)) + T.g('low', T.svg(q.low)) + T.g('high', T.svg(q.high)) + T.g('wet', T.svg(q.wet)) + T.g('hole', T.svg(q.hole));
    s += tag(a, 'test') + tag(b, 'production') + T.g('n5', tab(b, '500', '#fff', '#24345A')) + T.g('n1', tab(b, '1', '#F6D5CB', '#B24A31')) + T.g('g5', tab(b, '500', '#CFE8DF', '#2F7D55')) + T.g('t1', tab(a, '1', '#fff', '#2E5FB4')) + T.g('wal', T.svg(q.wall + q.rule));
    return s;
  };
  sc = k.scr({ id: 'o83', open: 1, pair: 'leo-office', clean: 1, dark: 1, title: 'Laptop of Leo', tag: 'Leo, developer', sad: [1, '@almost'], three: [4, '@terminal'], off: [7, '@second'], ray: [1, '@sign'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, fade: 580,
    cue: { want: ['A small test table', [3, '@smallest']], got: ['Sign-in fails', [5, '@small']] }, panel: panel, body: body });
  var one = function (id, on, off) { sc.play(id, on ? { o: 0 } : {}, (on ? [[on[0], on[1], { o: 1 }, 240, on[2] || 0]] : []).concat(off ? [[off[0], off[1], { o: 0 }, 180, off[2] || 0]] : [])); };
  one('pg', [1, '@sign']); one('ok', [1, '@says']); one('tm', [2, '@afternoon']); one('tb', [3, '@table'], [5, '@error']); one('er', [5, '@error', -160]);
  one('h0', 0, [5, '@real']); one('h1', [5, '@real'], [7, '@second']); one('h2', [7, '@second']);
  one('hole', [5, '@script']); one('low', [5, '@script', -200], [7, '@second']); one('high', [5, '@small'], [7, '@second']);
  one('n5', 0, [5, '@small']); one('n1', [5, '@small', -160], [7, '@second']); one('g5', [7, '@second', -160]); one('dry', [7, '@second']); one('wet', [7, '@second']); one('wal', [7, '@second', -200]); one('t1', [7, '@second', -160]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Many accounts,', 'one rule'], ['Production has an account of its own,', 'and a rule stands above it'], { on: 7, wait: '@second+800' }, '@rule+500', 88) + t.promise(92, 400, [['Split one account', '@split'], ['Write a rule that stops an admin', '@write'], ['Give the logs a safe place', '@logs']], 8) };
  };
})();
