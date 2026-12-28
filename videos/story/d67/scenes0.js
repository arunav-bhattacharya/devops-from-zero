/* Step 1, the opening: Henry on a bench at the river with the cloud bill on the phone. Behind the scene: a long bill, as in a restaurant, with an empty line where each name belongs, and one large row that nobody knows.
   At the title each row has the name of a team, and a line goes through the test system. */
(function () {
  var k = KIT, S = k.S, t = k.studio, Z = k.d67, sc, OK = '#2F7D55', DKG = '#1F5B3E';
  var RH = 27, HD = 50, BIG = 58, SUM = 56, ry = function (y, i) { return y + HD + i * RH + (i > 5 ? BIG + 12 : 0); };
  var panel = function (B, T) {
    var d = T.d, x = B.x + 26, w = B.w - 52, y = B.y + 92, H = HD + 12 * RH + BIG + 12 + SUM + 16, by = y + HD + 6 * RH + 6, sy = y + H - SUM - 8, X = x + 24, W = w - 48;
    var s = T.svg(Z.paper(x, y, w, H) + d.line('M' + X + ' ' + (y + HD - 8) + 'H' + (X + W), '#24345A', 1.6) + d.line('M' + X + ' ' + sy + 'H' + (X + W) + 'M' + X + ' ' + (sy + 5) + 'H' + (X + W), '#24345A', 1.6)) + T.row(X, y + 2, 40, 'The bill', 24, { b: 1 }) + T.row(X, y + 2, 40, 'Dollars', 20.5, { c: T.MUT, w: W, al: 'right' });
    Z.TEAMS.forEach(function (q, i) { var Y = ry(y, i); s += T.row(X, Y, RH, q[1], 21, { w: W, al: 'right' }) + T.g('e' + i, T.svg(d.box(X, Y + 3, 150, RH - 7, 4, '#FFF3EF', 1.5, '#B24A31'))) + T.g('n' + i, T.row(X, Y, RH, q[0], 21, { b: 1, c: OK })); });
    s += T.svg(d.box(X - 10, by, W + 20, BIG, 6, '#F6D5CB', 1.8, '#B24A31')) + T.g('gb', T.svg(d.box(X - 10, by, W + 20, BIG, 6, '#EEF0F4', 1.8, '#8794AE')));
    s += T.g('be', T.svg(d.box(X + 4, by + 13, 150, BIG - 26, 4, '#fff', 1.5, '#B24A31'))) + T.g('bt', T.row(X + 4, by, BIG, 'test system', 27, { b: 2, c: T.CLAY })) + T.g('ba', T.row(X, by, BIG, '9,000', 30, { b: 2, c: T.CLAY, w: W, al: 'right' }));
    s += T.g('bg', T.row(X + 4, by, BIG, 'test system', 27, { b: 1, c: T.MUT }) + T.row(X, by, BIG, '9,000', 30, { b: 1, c: T.MUT, w: W, al: 'right' })) + T.g('ln', T.svg(d.line('M' + (X - 2) + ' ' + (by + BIG / 2 + 1) + 'H' + (X + W + 2), OK, 4)));
    s += T.row(X, sy + 8, SUM - 8, 'Sum', 26, { b: 2 }) + T.g('s0', T.row(X, sy + 8, SUM - 8, '31,000', 32, { b: 2, w: W, al: 'right' })) + T.g('s1', T.row(X, sy + 8, SUM - 8, '22,000', 32, { b: 2, c: DKG, w: W, al: 'right' }));
    return T.top('h0', '', 'Nine thousand: whose?', T.CLAY) + T.top('h1', '', 'A test system, no name', T.CLAY) + T.top('h2', '', 'Each row has a name', OK) + s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 6, w = b.w;
    return T.t(x, y, 'Cloud bill', 30, { b: 2 }) + T.row(x, y + 46, 34, 'This month', 22, { c: T.MUT }) + T.svg(T.box(x, y + 96, w, 112, 16, '#fff', 1.4, '#8DA3C4')) + T.row(x, y + 96, 112, '$31,000', 46, { b: 2, w: w, al: 'center' })
      + T.g('nn', T.svg(T.box(x, y + 226, w, 60, 14, '#F6D5CB', 1.4, '#B24A31')) + T.row(x, y + 226, 60, 'No names', 26, { b: 2, c: T.CLAY, w: w, al: 'center' }), x + w / 2, y + 256)
      + T.g('tw', T.svg(T.box(x, y + 304, w, 60, 14, '#fff', 1.4, '#8DA3C4')) + T.row(x, y + 304, 60, '12 teams: who?', 24, { b: 1, w: w, al: 'center' }), x + w / 2, y + 334);
  };
  sc = k.scr({ id: 'o67', open: 1, pair: 'cu12-bank', clean: 1, tag: 'Henry, head of finance', app: 'Cargobird', field: false, sad: [2, '@names'], three: [3, '@makes'], off: [7, '@golden'], ray: [1, '@reads'],
    cue: { want: ['Costs have a name', [2, '@spends']], got: ['Nobody knows', [3, '@missing']] }, panel: panel, body: body });
  var G = [7, '@golden'];
  sc.play('nn', { o: 0 }, [[2, '@names', { o: 1 }, 260]]); sc.play('tw', { o: 0 }, [[2, '@twelve', { o: 1 }, 260]]);
  sc.play('h0', {}, [[4, '@test', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[4, '@test', { o: 1 }, 260, -180], [7, G[1], { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[7, G[1], { o: 1 }, 260, -200]]);
  Z.TEAMS.forEach(function (q, i) { sc.play('e' + i, {}, [[7, G[1], { o: 0 }, 160]]); sc.play('n' + i, { o: 0 }, [[7, '@team', { o: 1 }, 200, -1100 - i * 60]]); });
  sc.play('gb', { o: 0 }, [[7, G[1], { o: 1 }, 200]]); sc.play('be', {}, [[4, '@test', { o: 0 }, 160]]); sc.play('bt', { o: 0 }, [[4, '@test', { o: 1 }, 260, -160], [7, G[1], { o: 0 }, 160]]); sc.play('ba', {}, [[7, G[1], { o: 0 }, 160]]);
  sc.play('bg', { o: 0 }, [[7, G[1], { o: 1 }, 200, -160]]); sc.play('ln', { o: 0 }, [[7, '@team', { o: 1 }, 260]]); sc.play('s0', {}, [[7, '@team', { o: 0 }, 160]]); sc.play('s1', { o: 0 }, [[7, '@team', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Golden paths and', 'the cost of each team'], ['A ready start for each new service,', 'with its checks and its team name'], { on: 7, wait: '@golden+800' }, '@ready', 72) + t.promise(92, 470, [['Make a golden path', '@make'], ['See the cost of each team', '@cost']], 8) };
  };
})();
