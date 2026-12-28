/* Step 1, the opening in three parts: Ben in his workshop, the page of Wheelhouse on his phone that loads and loads, and behind the scene a toll station with four lanes: the four workers of the shop.
   One barrier does not open, then the four lanes stand still, and each light is green. At the title the bad lane is closed, the other three move, and each one has a limit of one second. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', BAD = 2, LW = 111, CW = 74, CH = 56;
  var panel = function (B, T) {
    var d = T.d, c = d.c, x = B.x + 4, y = B.y + 108, W = 4 * LW, LX = function (i) { return x + i * LW; }, ROW = function (r) { return y + 232 + r * 76; };
    // a car from behind, 74 x 56
    var car = function (cx, cy, fill) { var a = cx - CW / 2; return d.box(a + 8, cy + 44, 13, 13, 3, c.ink, 0) + d.box(a + CW - 21, cy + 44, 13, 13, 3, c.ink, 0) + d.shape('M' + (a + 12) + ' ' + (cy + 20) + 'l8 -18q1 -2 4 -2h26q3 0 4 2l8 18z', '#fff', 1.4) + d.box(a, cy + 18, CW, 30, 8, fill, 1.5) + d.box(a + 5, cy + 26, 13, 8, 3, '#fff', 1) + d.box(a + CW - 18, cy + 26, 13, 8, 3, '#fff', 1) + d.box(a + CW / 2 - 12, cy + 31, 24, 10, 2, '#fff', 1); };
    var bar = function (i, col, dark) { return T.svg(d.box(LX(i) + 9, y + 208, LW - 12, 13, 4, col, 1.5) + d.many(4, function (q) { return d.shape('M' + (LX(i) + 20 + q * 23) + ' ' + (y + 209) + 'h9l-6 11h-9z', dark, 0); })); };
    var up = function (i, col) { return T.svg(d.box(LX(i) + 4, y + 118, 11, 92, 4, col, 1.5)); };
    var clock = function (id, i, col, turns) { var cx = LX(i) + 62, cy = y + 160; return T.g(id, T.svg(d.disc(cx, cy, 27, '#fff', 2.4, col) + d.dial(cx, cy, 24, 12, 3))) + (turns ? T.g(id + 'h', T.svg(d.line('M' + cx + ' ' + cy + 'V' + (cy - 17), col, 3.6)), cx, cy) : T.g(id + 'h', T.svg(d.disc(cx, cy, 22, '#fff', 0)) + T.row(cx - 26, cy - 15, 30, '1 s', 21, { b: 2, c: OK, w: 52, al: 'center' }))); };
    var s = T.top('h0', '4', 'workers of the shop') + T.top('h1', '', 'No time limit', T.CLAY) + T.top('h2', '4', 'workers wait', T.CLAY) + T.top('h3', '', 'And all lights are green', T.CLAY) + T.top('h4', '', 'Around the sick copy', OK);
    // the station: a roof, five posts, the road
    s += T.svg(d.box(x - 4, y + 46, W + 8, 474, 0, c.pale, 0) + d.many(3, function (q) { return d.line('M' + LX(q + 1) + ' ' + (y + 250) + 'V' + (y + 518), '#A9BEE0', 2, '16 14'); }) + d.box(x - 6, y - 16, W + 12, 62, 6, c.deep, 1.6) + d.many(5, function (q) { return d.box(LX(q) - 4, y + 46, 9, 180, 0, c.mid, 1.3); }) + d.many(4, function (q) { return d.box(LX(q) + 2, y + 200, 16, 30, 3, c.mid, 1.3); })) + T.row(x, y - 14, 34, 'Your shop', 26, { b: 2, c: '#fff', w: W, al: 'center' });
    // over each lane a small light, always green
    [0, 1, 2, 3].forEach(function (i) { s += T.g('li' + i, T.svg(d.disc(LX(i) + 57, y + 31, 11, '#1E4A93', 0) + d.disc(LX(i) + 57, y + 31, 7.5, '#4CC98A', 0)), LX(i) + 57, y + 31); });
    // the sign of the slow service, and the closed sign
    s += T.g('sg', T.svg(d.box(LX(BAD) + 10, y + 56, LW - 15, 62, 6, '#fff', 1.6)) + T.t(LX(BAD) + 10, y + 61, 'delivery<br>day', 21, { b: 2, w: LW - 15, al: 'center' }), LX(BAD) + 58, y + 87);
    [0, 1, 2, 3].forEach(function (i) { s += T.g('up' + i, up(i, i === BAD ? c.mid : c.mid)) + T.g('ug' + i, up(i, c.ok)) + T.g('dn' + i, bar(i, '#fff', c.red)) + clock('ck' + i, i, c.red, 1) + clock('cg' + i, i, c.ok, 0); });
    s += T.g('cl', T.svg(d.box(LX(BAD) + 9, y + 208, LW - 12, 13, 4, c.mid, 1.5) + d.box(LX(BAD) + 11, y + 128, LW - 17, 66, 8, c.ink, 0)) + T.row(LX(BAD) + 11, y + 128, 66, 'Closed', 24, { b: 2, c: '#fff', w: LW - 17, al: 'center' }), LX(BAD) + 58, y + 160);
    // the cars
    [0, 1, 2, 3].forEach(function (i) { [0, 1, 2, 3].forEach(function (r) { s += T.g('c' + i + r, T.svg(car(LX(i) + LW / 2 + 5, ROW(r), i === BAD && !r ? c.clay : r % 2 ? c.mid : c.blue))); }); s += T.g('go' + i, T.svg(car(LX(i) + LW / 2 + 5, ROW(0), c.green))) + T.g('gp' + i, T.svg(car(LX(i) + LW / 2 + 5, ROW(1), c.blue))); });
    return s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w, d = T.d, i, ch = '';
    for (i = 0; i < 7; i++) ch += d.box(x + 14 + i * (w - 40) / 7 + (i % 2 ? 0 : 0), y + 74, (w - 40) / 7 + 12, i % 2 ? 22 : 30, 11, i % 2 ? '#C7D2E6' : '#8FA4C8', 1.4).replace(/y="/, 'y="');
    for (i = 0; i < 8; i++) ch += d.disc(x + 20 + i * (w - 40) / 7, y + 87, 4, '#fff', 1.4);
    return T.t(x, y, 'Bicycle chain', 27, { b: 2 }) + T.svg(d.box(x, y + 46, w, 84, 12, '#F3F6FB', 1.2, '#A9B9D6') + ch) + T.t(x, y + 142, 'For your workshop', 21, { c: T.MUT }) + T.btn('bt', x, y + 180, w, 'Order') + T.tap('tp', x + w - 44, y + 206)
      + T.g('lb', T.svg(T.dash(x, y + 246, w, 128, 12)) + T.row(x, y + 324, 40, 'The page loads', 21.5, { c: T.MUT, w: w, al: 'center' })) + T.ring('rg', x + w / 2, y + 290, 25) + T.note('ow', x, y + 388, w, ['He buys it in', 'a different shop'], 'bad');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu4-workshop', clean: 1, tag: 'Ben, bicycle mechanic', app: 'Wheelhouse', field: false, sad: [2, '@error'], three: [3, '@small'], off: [7, '@service'], ray: [1, '@orders'],
    cue: { want: ['Order sent', [1, '@chain']], got: ['Page stands still', [2, '@error']] }, panel: panel, body: body });
  sc.play('bt', {}, []); sc.play('tp', { s: 1.6, o: 0 }, [[1, '@orders', { s: 1, o: 1 }, 200], [1, '@orders', { s: 1.5, o: 0 }, 240, -300]]); sc.play('lb', { o: 0 }, [[1, '@page', { o: 1 }, 200]]); sc.fade('rg', 0, [[1, '@page', 1]]);
  sc.play('ow', { in: 1 }, [[2, '@buys']]);
  [[null, [4, '@no']], [[4, '@no'], [5, '@four']], [[5, '@four'], [6, '@light']], [[6, '@light'], [7, '@service']], [[7, '@puts'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  sc.play('sg', { o: 0, s: .8 }, [[3, '@delivery', { o: 1, s: 1 }, 300]]);
  var STOP = [[5, '@soon', 0], [5, '@all', 0], [4, '@waits', 0], [5, '@four', 0]], T0 = 7;
  [0, 1, 2, 3].forEach(function (i) {
    var q = STOP[i], bad = i === BAD;
    sc.play('up' + i, {}, [[q[0], q[1], { o: 0 }, 120], [T0, '@service', { o: 0 }, 60]]); sc.play('dn' + i, { o: 0 }, [[q[0], q[1], { o: 1 }, 120], [T0, '@service', { o: 0 }, 160]]); sc.play('ug' + i, { o: 0 }, bad ? [] : [[T0, '@service', { o: 1 }, 200]]);
    var w = bad ? [4, '@no'] : q; sc.play('ck' + i, { o: 0 }, [[w[0], w[1], { o: 1 }, 220], [T0, '@service', { o: 0 }, 160]]);
    var H = [], n = 0, j, o = [w[0], w[1], { o: 1 }, 220]; H.push(o); for (j = 0; j < (bad ? 3 : 0); j++) H.push([4, '@no', { rz: 360 * ++n }, 1000, -240 - 1000 * j]); for (j = 0; j < 3; j++) H.push([5, bad ? '@soon' : q[1], { rz: 360 * ++n }, 1000, -240 - 1000 * j]); for (j = 0; j < 4; j++) H.push([6, '@each', { rz: 360 * ++n }, 1000, -1000 * j]); H.push([T0, '@service', { o: 0 }, 160]); sc.play('ck' + i + 'h', { o: 0 }, H);
    // cars: the first ones drive through; then a queue grows in this lane
    sc.play('c' + i + '0', { y: 200, o: 0 }, (bad ? [[3, '@slow', { o: 1 }, 160], [3, '@slow', { y: 0 }, 700, -160]] : [[3, '@slow', { o: 1 }, 160, -300 * i], [3, '@slow', { y: 0 }, 600, -160 - 300 * i], [3, '@tells', { y: -46, o: 0 }, 420, -200 * i], [q[0], q[1], { y: 60 }, 10, 420], [q[0], q[1], { y: 0, o: 1 }, 340, 380]]).concat([[T0, '@service', { o: 0 }, 200]]));
    [1, 2, 3].forEach(function (r) { var W = bad ? [[4, '@answer'], [4, '@limit'], [4, '@worker']][r - 1] : r === 1 ? q : [5, r === 2 ? '@each' : '@stands']; sc.play('c' + i + r, { y: 60, o: 0 }, [[W[0], W[1], { y: 0, o: 1 }, 340, -60 * i - 120], [T0, '@service', { o: 0 }, 200]]); });
    sc.play('cg' + i, { o: 0 }, bad ? [] : [[8, '@limit', { o: 1 }, 240]]); sc.play('cg' + i + 'h', { o: 0 }, bad ? [] : [[8, '@limit', { o: 1 }, 240]]);
    sc.play('go' + i, { y: 120, o: 0 }, bad ? [] : [[T0, '@helper', { o: 1 }, 160, -140 * i], [T0, '@helper', { y: -14 }, 600, -160 - 140 * i]]); sc.play('gp' + i, { y: 120, o: 0 }, bad ? [] : [[T0, '@beside', { o: 1 }, 160, -140 * i], [T0, '@beside', { y: 0 }, 600, -160 - 140 * i]]);
    sc.play('li' + i, {}, [[6, '@light', { s: 1.5 }, 240, -70 * i], [6, '@green', { s: 1.15 }, 300, -70 * i]]);
  });
  sc.play('cl', { o: 0, s: .8 }, [[T0, '@service', { o: 1, s: 1 }, 260, -100]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Service mesh'], ['A helper beside each service,', 'which makes the calls'], { on: 7, wait: '@service+800' }, '@puts+700', 92) + t.promise(92, 400, [['A time limit', '@limit'], ['A second try', '@tries'], ['A way around a sick copy', '@takes']], 8) };
  };
})();
