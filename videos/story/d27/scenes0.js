/* Step 1, the opening: Mia at the tram stop, the chat of her team on the phone. Behind the scene a crossing with one sign, v3. The words on the sign never change; its point goes from the known road to the road of the stranger.
   At the title a stone with the number of the commit lies in the left road, and the way goes over it. The sign still points to the right, and nobody follows it. */
(function () {
  var k = KIT, S = k.S, t = k.studio, W = k.D.way, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x + 6, y = B.y + 94, m = function (s) { return T.mono(s); };
    var house = function (id, side, sha, sub, fill, st, c) { var X = side ? x + 252 : x; return T.g(id, T.svg(W.house(d, x, y, side, fill, st)) + T.t(X, y + 256, 'commit', 21, { w: 188, al: 'center', c: c || T.MUT }) + T.t(X, y + 283, m(sha), 27, { w: 188, al: 'center', b: 2, c: c }) + T.t(X, y + 323, sub, 21, { w: 188, al: 'center', b: 1, c: c })); };
    return T.top('h0', '', 'One name: v3') + T.top('h1', '', 'The same name, other code', T.CLAY) + T.top('h2', '', 'The commit id cannot turn', OK)
      + T.svg(W.roads(d, x, y)) + T.g('rr', T.svg(W.half(d, x, y, 1, d.c.clay, d.c.red))) + T.g('rg', T.svg(W.half(d, x, y, 0, d.c.green, OK)))
      + house('a0', 0, '25d5812', 'known code', d.c.blue) + house('a1', 0, '25d5812', 'known code', d.c.green, OK, '#1F5B3E') + house('b0', 1, '18d7642', 'other code', '#FFFFFF') + house('b1', 1, '18d7642', 'a stranger', d.c.clay, d.c.red, T.CLAY) + house('b2', 1, '18d7642', 'not used', '#EDF1F8', '#A9B3C4', T.MUT)
      + T.g('lg', T.svg(W.log(d, x, y)) + T.t(x + 268, y + 124, 'the log', 20.5, { c: T.MUT }) + T.row(x + 262, y + 176, 32, 'your key', 22, { b: 2, c: T.CLAY, w: 168, al: 'center' }))
      + T.svg(W.post(d, x, y)) + T.g('pl', T.svg(W.point(d, x, y, 0, d.c.deep))) + T.g('pr', T.svg(W.point(d, x, y, 1, d.c.red))) + T.g('pq', T.svg(W.point(d, x, y, 1, '#C3CEE0'))) + T.svg(W.body(d, x, y)) + T.row(x + 130, y + 8, 76, m('v3'), 44, { b: 2, w: 180, al: 'center' })
      + T.g('st', T.svg(W.stone(d, x, y)) + T.row(x + 14, y + 386, 46, m('25d5812'), 26, { b: 2, w: 158, al: 'center' }))
      + T.g('w0', T.svg(W.go(d, x, y, 0, d.c.deep))) + T.g('w1', T.svg(W.go(d, x, y, 1, d.c.red))) + T.g('w2', T.svg(d.line('M' + (x + 220) + ' ' + (y + 524) + 'V' + (y + 428) + 'q0 -20 -20 -20h-18', OK, 6)))
      + T.g('tk', T.svg(T.tick(x + 188, y + 244, 17)), x + 188, y + 244);
  };
  sc = k.scr({ id: 'o27', open: 1, pair: 'mia-phone', clean: 1, tag: 'Mia, developer', app: 'Bookshop team', field: false, sad: [1, '@change'], three: [3, '@another'], off: [6, '@image'],
    cue: { want: ['The same step', [2, '@green']], got: ["A stranger’s code", [4, '@stranger']] }, panel: panel,
    chat: [{ from: 'Max', it: ['Change all our', 'passwords, now.'], on: [1, '@change'] }, { from: 'Max', it: ['Nobody changed', 'a line. The run', 'was green.'], on: [2, '@not'] }] });
  var one = function (id, on, off) { sc.play(id, on ? { o: 0 } : {}, (on ? [[on[0], on[1], { o: 1 }, 240, on[2] || 0]] : []).concat(off ? [[off[0], off[1], { o: 0 }, 180, off[2] || 0]] : [])); };
  one('h0', 0, [4, '@moved', 60]); one('h1', [4, '@moved', -160], [6, '@image', 100]); one('h2', [6, '@know', -100]);
  // the point of the sign goes into the body at the left, and comes out at the right
  sc.play('pl', {}, [[4, '@moved', { x: 62 }, 260], [6, '@image', { o: 0 }, 60]]); sc.play('pr', { x: -62 }, [[4, '@moved', { x: 0 }, 300, -260], [6, '@image', { o: 0 }, 200]]); one('pq', [6, '@image']);
  one('w0', [3, '@name'], [4, '@moved']); one('w1', [4, '@code'], [6, '@image']); one('rr', [4, '@code'], [6, '@image']); one('b0', [4, '@stranger'], [4, '@code']); one('b1', [4, '@code', -60], [6, '@image', 100]); one('b2', [6, '@image', -80]); one('lg', [5, '@log'], [6, '@image']);
  one('st', [6, '@know']); one('rg', [6, '@which']); one('a1', [6, '@which']); one('a0', 0, [6, '@which', -120]); one('w2', [6, '@code']); sc.play('tk', { s: .4, o: 0 }, [[6, '@runs', { s: 1, o: 1 }, 300]]);
  S[1] = function () { return { bare: 1, go: sc.all(7), s: t.light() + sc.html.replace('>9:41<', '>7:52<') + t.name(84, 86, ['Publish an', 'image safely'], ['Know which code runs,', 'and which key it has'], { on: 6, wait: '@image+800' }, '@know+300', 78) + t.promise(92, 400, [['A key that ends with the job', '@small'], ['A person who says yes', '@person'], ['Steps that cannot move', '@fixed']], 7) }; };
})();
