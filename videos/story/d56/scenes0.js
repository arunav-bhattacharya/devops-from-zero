/* Step 1, the opening: Ines in the train with her ticket on the phone, seat 12A two times. Behind the scene a rain barrel under a pipe: full to its mark, the lid closed, the new water runs into the ground.
   At the title the same barrel with an open tap: the old water goes out, the new water goes in, green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', WAT = '#8DB6E3';
  var panel = function (B, T) {
    var d = T.d, c = d.c, cx = B.x + 214, y0 = B.y + 196, H = 300, yb = y0 + H, hw = 138, bul = 26, G = yb + 40, MARK = y0 + 34;
    // the outline of the barrel, and the window in its front through which we see the water
    var L = function (s) { return 'M' + (cx - hw) + ' ' + y0 + 'Q' + (cx - hw - bul * 2) + ' ' + (y0 + H / 2) + ' ' + (cx - hw) + ' ' + yb + 'H' + (cx + hw) + 'Q' + (cx + hw + bul * 2) + ' ' + (y0 + H / 2) + ' ' + (cx + hw) + ' ' + y0 + 'Z'; }, wx = cx - 104, ww = 208, wy = y0 + 8, wh = 178, win = 'M' + wx + ' ' + wy + 'V' + (wy + wh) + 'H' + (wx + ww) + 'V' + wy + 'Z';
    var stave = d.many(9, function (q) { var f = (q - 4) / 4.6; return Math.abs(f) < .72 ? d.line('M' + (cx + f * hw) + ' ' + (wy + wh) + 'Q' + (cx + f * (hw + 14)) + ' ' + (yb - 60) + ' ' + (cx + f * hw) + ' ' + yb, '#7F9FD3', 1.3) : d.line('M' + (cx + f * hw) + ' ' + y0 + 'Q' + (cx + f * (hw + bul * 2)) + ' ' + (y0 + H / 2) + ' ' + (cx + f * hw) + ' ' + yb, '#7F9FD3', 1.3); });
    var band = function (y, b) { return d.shape('M' + (cx - hw - b) + ' ' + y + 'h' + 2 * (hw + b) + 'v18h' + -2 * (hw + b) + 'z', c.mid, 1.4); };
    var pipe = d.shape('M' + (B.x + 4) + ' ' + (y0 - 98) + 'H' + (cx + 20) + 'V' + (y0 - 52) + 'H' + (cx - 20) + 'V' + (y0 - 60) + 'H' + (B.x + 4) + 'Z', c.blue, 1.6) + d.box(cx - 27, y0 - 62, 54, 12, 2, c.mid) + d.box(B.x + 60, y0 - 104, 12, 50, 2, c.mid);
    var jet = function (col, to) { return d.shape('M' + (cx - 11) + ' ' + (y0 - 50) + 'V' + to + 'H' + (cx + 11) + 'V' + (y0 - 50) + 'Z', col, 0); };
    var over = d.shape('M' + (cx - 11) + ' ' + (y0 - 50) + 'H' + (cx + 11) + 'V' + (y0 - 24) + 'H' + (cx + hw + 24) + 'q14 0 14 14V' + (y0 + 40) + 'Q' + (cx + hw + 74) + ' ' + (y0 + H / 2) + ' ' + (cx + hw + 40) + ' ' + G + 'H' + (cx + hw + 18) + 'Q' + (cx + hw + 52) + ' ' + (y0 + H / 2) + ' ' + (cx + hw + 16) + ' ' + (y0 + 44) + 'V' + (y0 - 4) + 'H' + (cx - 11) + 'Z', '#E9A797', 1.3, c.red);
    var drop = function (i) { var x = B.x + 34 + i * 92, y = G + 24; return T.g('dp' + i, T.svg(d.shape('M' + x + ' ' + (y - 20) + 'C' + (x + 34) + ' ' + (y + 18) + ' ' + (x + 26) + ' ' + (y + 54) + ' ' + x + ' ' + (y + 54) + 'S' + (x - 34) + ' ' + (y + 18) + ' ' + x + ' ' + (y - 20) + 'Z', c.clay, 1.8, c.red)) + T.t(x - 30, y + 12, String(10 + i), 24, { b: 2, c: T.CLAY, w: 60, al: 'center' }), x, y + 20); };
    return T.top('h0', '', 'The disk of the log store') + T.top('h1', '', 'New lines run away', T.CLAY) + T.top('h2', '', 'Five days are lost', T.CLAY) + T.top('h3', '', 'Old lines go in time', OK)
      + T.svg(d.shape(L(), '#fff', 0)) + T.g('wa', T.svg('<rect x="' + wx + '" y="' + MARK + '" width="' + ww + '" height="160" fill="' + WAT + '"/>' + d.line('M' + wx + ' ' + MARK + 'h' + ww, '#3E6FB5', 2.4)))
      + T.g('jt', T.svg(jet(WAT, y0 + 130))) + T.g('jo', T.svg(jet('#7DC0A0', y0 + 130)))
      + T.svg('<path fill-rule="evenodd" d="' + L() + win + '" fill="#DCE6F6" stroke="' + c.ink + '" stroke-width="1.8" stroke-linejoin="round"/>' + d.line(win, 0, 1.4) + stave + band(y0 + 192, 25) + band(yb - 34, 9) + pipe + d.box(cx - 108, yb, 44, 40, 2, c.mid, 1.4) + d.box(cx + 64, yb, 44, 40, 2, c.mid, 1.4) + d.line('M' + (B.x + 2) + ' ' + G + 'h446', 0, 2))
      + T.g('mk', T.svg(d.line('M' + (wx - 8) + ' ' + MARK + 'h' + (ww + 16), c.ink, 2.6)) + T.bar('mt', B.x + 2, MARK - 20, 74, 40, '95 %', { fill: '#fff', mid: 1, b: 2, z: 22, r: 7 }))
      + T.g('ov', T.svg(over)) + T.g('ld', T.svg(d.box(cx - hw - 12, y0 - 14, 2 * hw + 24, 17, 5, c.red, 1.6) + d.box(cx - 86, y0 - 22, 30, 10, 4, c.red, 1.4)))
      + [0, 1, 2, 3, 4].map(drop).join('')
      // the cure: a tap at the bottom, and the old water that goes out
      + T.g('tp', T.svg(d.shape('M' + (cx + hw + 18) + ' ' + (yb - 72) + 'h44q14 0 14 14v18h-20v-10h-38z', c.green, 1.8, OK) + d.box(cx + hw + 30, yb - 92, 10, 22, 2, c.green, 1.6, OK) + d.box(cx + hw + 18, yb - 98, 34, 9, 4, c.green, 1.6, OK) + d.shape('M' + (cx + hw + 58) + ' ' + (yb - 38) + 'h16V' + G + 'h-16z', '#7DC0A0', 0))) + T.g('tl', T.t(B.x + 2, G + 14, 'Old water goes out,', 24, { b: 2, c: '#1F5B3E' }) + T.t(B.x + 2, G + 44, 'new water goes in', 24, { b: 2, c: '#1F5B3E' })) + T.g('lv', T.svg(T.tick(wx + ww - 24, wy + 146, 14)), wx + ww - 24, wy + 146);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 4, w = b.w;
    return T.t(x, y, 'Your ticket', 27, { b: 2 }) + T.t(x, y + 40, '15 May', 22, { b: 1, c: T.MUT }) + T.sum('s1', x, y + 82, w, 'Ines', 'Seat 12A') + T.sum('s1b', x, y + 82, w, 'Ines', 'Seat 12A', { bad: 1 }) + T.g('d1', T.t(x + 4, y + 190, 'Bought on 14 May', 21, { c: T.MUT })) + T.sum('s2', x, y + 252, w, 'Another passenger', 'Seat 12A', { bad: 1 }) + T.g('d2', T.t(x + 4, y + 360, 'Bought on 14 May', 21, { c: T.MUT }));
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu3-train', clean: 1, tag: 'Ines, passenger', app: 'Train Tickets', field: false, sad: [1, '@another'], three: [4, '@day'], off: [7, '@cure'], ray: [1, '@ines'],
    cue: { want: ['Lines of May 14', [3, '@log']], got: ['Last line: May 9', [4, '@ninth']] }, panel: panel, body: body });
  sc.play('s1', {}, [[1, '@same', { o: 0 }, 200]]); sc.play('s1b', { o: 0 }, [[1, '@same', { o: 1 }, 200]]); sc.play('s2', { in: 1 }, [[1, '@another']]); sc.play('d1', { in: 1 }, [[2, '@fourteenth']]); sc.play('d2', { in: 1 }, [[2, '@fourteenth', undefined, undefined, -200]]);
  [[null, [5, '@refused']], [[5, '@refused'], [6, '@five']], [[6, '@five'], [7, '@cure']], [[7, '@old'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  sc.play('wa', {}, [[7, '@old', { y: 92 }, 1100, -300]]); sc.play('jt', { o: 1 }, [[5, '@refused', { o: 0 }, 120]]); sc.play('jo', { o: 0 }, [[7, '@new', { o: 1 }, 260]]);
  sc.play('ld', { x: 0, y: -40, o: 0 }, [[5, '@refused', { o: 1 }, 100, 260], [5, '@refused', { y: 0 }, 300, 160], [7, '@cure', { o: 0 }, 180]]); sc.play('ov', { o: 0 }, [[5, '@refused', { o: 1 }, 260, -300], [7, '@cure', { o: 0 }, 160]]);
  [0, 1, 2, 3, 4].forEach(function (i) { sc.play('dp' + i, { s: .4, o: 0 }, [[6, '@five', { s: 1, o: 1 }, 260, 100 - i * 150], [7, '@cure', { o: 0 }, 160]]); });
  sc.play('tp', { o: 0 }, [[7, '@old', { o: 1 }, 280]]); sc.play('tl', { o: 0 }, [[7, '@new', { o: 1 }, 280]]); sc.play('lv', { s: .4, o: 0 }, [[7, '@place', { s: 1, o: 1 }, 260]]); sc.play('mk', {}, []);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['The logs of', 'a cluster'], ['Collect them all, and give', 'old lines an end date'], { on: 7, wait: '@cure+800' }, '@lines', 78) + t.promise(92, 400, [['Collect the logs of each computer', '@collect'], ['Let old lines go in time', '@old']], 8) };
  };
})();
