/* Step 1, the opening in three parts: Sarah in the supermarket with the recipe page of Bookshop on her phone, and behind the scene a car park from the side. One level is a machine, one car is a copy of the app.
   Five levels are full, and twenty cars wait below. The levels above are only a frame. At the title the new levels are there, the cars are in, and one level always stays free. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x + 4, LH = 34, BW = 302, base = B.y + 96 + 11 * LH, RX = x + BW + 14, RW = 128;
    var car = function (cx, y, c, st) { return d.shape('M' + (cx + 14) + ' ' + (y - 13) + 'L' + (cx + 21) + ' ' + (y - 24) + 'H' + (cx + 42) + 'L' + (cx + 51) + ' ' + (y - 13) + 'Z', '#E9F0FB', 1.4, st) + d.line('M' + (cx + 31.5) + ' ' + (y - 24) + 'V' + (y - 13), st, 1.4) + T.box(cx, y - 14, 62, 10, 4, c, 1.4, st) + d.disc(cx + 14, y - 4, 4.6, '#24345A', 0) + d.disc(cx + 48, y - 4, 4.6, '#24345A', 0); };
    var lev = function (i) { return base - i * LH; }, cars = function (a, b, c, st) { var s = '', i, j; for (i = a; i < b; i++) for (j = 0; j < 4; j++) s += car(x + 12 + j * 71, lev(i) - 1, c, st); return s; };
    var solid = function (a, b, c, st) { var s = '', i; for (i = a; i < b; i++) s += T.box(x, lev(i) - LH, 7, LH, 0, c, 1.3, st) + T.box(x + BW - 7, lev(i) - LH, 7, LH, 0, c, 1.3, st) + T.box(x, lev(i + 1) - 1, BW, 5, 0, c, 1.3, st); return s; };
    var frame = function (a, b) { var s = '', i; for (i = a; i < b; i++) s += d.line('M' + (x + 3) + ' ' + lev(i) + 'V' + lev(i + 1) + 'H' + (x + BW - 3) + 'V' + lev(i), '#9AA9C4', 1.6, '6 6'); return s; };
    var wait = function (c, st) { var s = '', i; for (i = 0; i < 20; i++) s += car(x + (i % 6) * 76, base + 42 + Math.floor(i / 6) * 32, c, st); return s; }, free = function () { var s = '', j; for (j = 0; j < 4; j++) s += '<rect x="' + (x + 12 + j * 71) + '" y="' + (lev(11) + 7) + '" width="62" height="24" rx="4" fill="#E9F6EF" stroke="' + OK + '" stroke-width="2.400" stroke-dasharray="6 4"/>'; return s; };
    var two = function (y, a, b, c) { return T.row(RX, y, 26, a, 22, { b: 1, w: RW, c: c }) + T.row(RX, y + 26, 26, b, 22, { b: 2, w: RW, c: c }); }, mid = x + BW / 2, up = base - 8 * LH;
    return T.top('h0', '', 'Twenty more copies') + T.top('h1', '', 'All machines are full', T.CLAY) + T.top('h3', '', 'Four minutes later') + T.top('h2', '', 'Some places stay free', OK)
      + T.g('lo', T.svg(T.box(x - 4, base, 452, 8, 0, '#BFD0EE', 1.4) + solid(0, 5, '#DCE6F6', '#24345A') + cars(0, 5, '#6F93CF', '#24345A')) + two(base - 150, 'One level:', 'a machine') + two(base - 72, 'One car:', 'a copy'), mid, base)
      + T.g('fr', T.svg(frame(5, 10)), mid, up) + T.g('ub', T.svg(solid(5, 10, '#DCE6F6', '#24345A') + cars(5, 10, '#6F93CF', '#24345A')), mid, up) + T.g('ug', T.svg(solid(5, 11, '#CFE8DF', OK) + cars(5, 10, '#7FBF9F', '#1F5B3E') + free()), mid, up)
      + T.g('sg', T.svg(T.box(RX - 4, lev(9) - 6, RW + 4, 84, 10, '#F6D5CB', 1.8, '#B24A31')) + two(lev(9) + 10, ' Ready in', ' 4 minutes', T.CLAY), RX + 60, lev(9)) + T.g('gs', T.row(RX, lev(11) + 6, 26, 'Free', 24, { b: 2, w: RW, c: OK }) + T.row(RX, lev(8) + 6, 26, '20 copies', 22, { b: 2, w: RW, c: OK }), RX + 60, lev(10))
      + T.g('wa', T.svg(wait('#C9D7EE', '#24345A')), mid, base + 80) + T.g('wr', T.svg(wait('#EDB3A3', '#B24A31')), mid, base + 80);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w, d = T.d, cx = x + w / 2, bars = function (c, L) { return L.map(function (q, i) { return T.box(x, y + 232 + i * 26, w * q, 11, 5, c, 0); }).join(''); };
    return T.g('pg', T.t(x, y, 'Tonight:', 24, { b: 1 }) + T.t(x, y + 30, 'tomato tart', 28, { b: 2 }))
      + T.g('ld', T.svg(T.box(x, y + 80, w, 130, 12, '#E9ECF2', 0) + bars('#E1E5ED', [1, .86, .94, .6]) + '<circle cx="' + cx + '" cy="' + (y + 145) + '" r="22" fill="none" stroke="#C6CEDC" stroke-width="6"/><path d="M' + cx + ',' + (y + 123) + ' a22,22 0 0 1 22,22" fill="none" stroke="#7C8BA8" stroke-width="6" stroke-linecap="round"/>') + T.row(x, y + 346, 32, 'Loading ...', 23, { b: 1, w: w, al: 'center' }), cx, y + 220)
      + T.g('rc', T.svg(d.box(x, y + 80, w, 130, 12, '#EEF2F9', 1.2) + '<ellipse cx="' + cx + '" cy="' + (y + 152) + '" rx="78" ry="34" fill="#E8C48C" stroke="#8A5F2F" stroke-width="1.800"/><ellipse cx="' + cx + '" cy="' + (y + 147) + '" rx="64" ry="25" fill="#F3DCA9"/>' + [[-36, 0], [0, -8], [36, 0], [-17, 12], [19, 12]].map(function (q) { return '<circle cx="' + (cx + q[0]) + '" cy="' + (y + 146 + q[1]) + '" r="10.500" fill="#C8503C" stroke="#9A3526" stroke-width="1.400"/>'; }).join('')) + T.row(x, y + 224, 30, 'You need:', 23, { b: 2, w: w }) + T.row(x, y + 256, 30, '6 tomatoes', 23, { w: w }) + T.row(x, y + 288, 30, '200 g flour', 23, { w: w }) + T.row(x, y + 320, 30, '2 eggs', 23, { w: w }), cx, y + 220);
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu3-market', clean: 1, tag: 'Sarah, customer', app: 'Bookshop', field: false, sad: [2, '@load'], three: [3, '@saw'], off: [6, '@cure'], ray: [1, '@recipe'],
    cue: { want: ['The recipe opens', [2, '@opens']], got: ['No free machine', [4, '@full']] }, panel: panel, body: body });
  sc.play('pg', { o: 0 }, [[1, '@recipe', { o: 1 }, 220]]); sc.play('ld', { o: 0 }, [[2, '@recipe', { o: 1 }, 160], [5, '@works', { o: 0 }, 160]]); sc.play('rc', { o: 0 }, [[5, '@works', { o: 1 }, 220, -160]]);
  sc.play('h0', {}, [[4, '@machines', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[4, '@machines', { o: 1 }, 260, -200], [5, '@works', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[5, '@works', { o: 1 }, 260, -200], [6, '@cure', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[6, '@places', { o: 1 }, 260]]);
  sc.play('lo', {}, []); sc.play('fr', { o: 0 }, [[4, '@new', { o: 1 }, 260], [5, '@works', { o: 0 }, 200]]); sc.play('sg', { o: 0 }, [[4, '@four', { o: 1 }, 260], [5, '@works', { o: 0 }, 160]]);
  sc.play('wa', { o: 0 }, [[3, '@twenty', { o: 1 }, 320], [4, '@wait', { o: 0 }, 120]]); sc.play('wr', { o: 0 }, [[4, '@wait', { o: 1 }, 120], [5, '@works', { o: 0 }, 200]]);
  sc.play('ub', { o: 0 }, [[5, '@works', { o: 1 }, 260], [6, '@machines', { o: 0 }, 160]]); sc.play('ug', { o: 0 }, [[6, '@machines', { o: 1 }, 260]]); sc.play('gs', { o: 0 }, [[6, '@places', { o: 1 }, 260]]);
  S[1] = function () {
    var go = sc.all(7), i; for (i = 0; i <= 7; i++) (function (n, old) { go[n] = function (mv) { old(mv); if (n === 4 && mv) { var a = k.when(4, '@four', 0); k.fade('ck0', mv, a, 0, 60); k.fade('ck1', mv, a, 1, 60); } else { k.see('ck0', n < 4); k.see('ck1', n >= 4); } }; })(i, go[i]);
    return { bare: 1, go: go, s: t.light() + sc.html.replace('>9:41<', '><span id="ck0">20:00</span><span id="ck1" style="position:absolute;left:0;top:0">20:04</span><') + t.name(84, 86, ['Machines that', 'come and go'], ['More machines for a crowd,', 'fewer at night'], { on: 6, wait: '@cure+800' }, '@machines+500', 100) + t.promise(92, 470, [['Let machines come and go', '@both'], ['Keep some places free', '@laptop'], ['Find why a machine stays', '@why']], 7) };
  };
})();
