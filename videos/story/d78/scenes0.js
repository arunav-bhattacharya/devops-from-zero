/* Step 1, the opening in three parts: Laura in the café with the page of Tabletop on her phone, and behind the scene a table with two baskets. Both eggs (the two copies of the order app) lie in one basket, and a hand lifts it away.
   At the title each basket has one egg: one is lifted, and the other egg stays on the table. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x + 4, w = B.w - 8, ty = B.y + 540, BW = 196, BH = 118, X = [x + 14, x + w - BW - 14], by = ty - BH, C = ['#E6D3B3', '#A8865A'], RC = ['#F0C9BC', '#B24A31'], GC = ['#CFE8DF', '#2F7D55'];
    // a basket from the front: back = the handle, front = the woven side that hides the lower part of the eggs
    var back = function (i, c) { return d.line('M' + (X[i] + 16) + ' ' + (by + 8) + 'C' + (X[i] + 16) + ' ' + (by - 170) + ' ' + (X[i] + BW - 16) + ' ' + (by - 170) + ' ' + (X[i] + BW - 16) + ' ' + (by + 8), c[1], 9) + d.line('M' + (X[i] + 16) + ' ' + (by + 8) + 'C' + (X[i] + 16) + ' ' + (by - 170) + ' ' + (X[i] + BW - 16) + ' ' + (by - 170) + ' ' + (X[i] + BW - 16) + ' ' + (by + 8), c[0], 5); };
    var front = function (i, c) { var q = X[i], s = d.shape('M' + q + ' ' + (by + 16) + 'H' + (q + BW) + 'L' + (q + BW - 18) + ' ' + (by + BH) + 'H' + (q + 18) + 'Z', c[0], 1.8, c[1]), r, j; for (r = 0; r < 4; r++) for (j = 0; j < 8; j++) s += T.box(q + 20 + j * 20 + (r % 2 ? 9 : 0), by + 32 + r * 20, 13, 7, 2, c[1], 0).replace('<path', '<path opacity=".5"'); return s + T.box(q - 5, by + 6, BW + 10, 15, 6, c[0], 1.8, c[1]); };
    var egg = function (cx, n, c, st) { var cy = by - 26, H = 64, W = 44; return T.svg('<path d="M' + cx + ' ' + (cy - H) + 'C' + (cx + W * .72) + ' ' + (cy - H) + ' ' + (cx + W) + ' ' + (cy - 6) + ' ' + (cx + W) + ' ' + (cy + 16) + 'A' + W + ' ' + W + ' 0 0 1 ' + (cx - W) + ' ' + (cy + 16) + 'C' + (cx - W) + ' ' + (cy - 6) + ' ' + (cx - W * .72) + ' ' + (cy - H) + ' ' + cx + ' ' + (cy - H) + 'Z" fill="' + c + '" stroke="' + st + '" stroke-width="2"/>') + T.row(cx - W, cy - 30, 26, 'order', 22, { b: 2, w: 2 * W, al: 'center' }) + T.row(cx - W, cy - 5, 26, 'app ' + n, 22, { b: 2, w: 2 * W, al: 'center' }); };
    // the hand from above that holds the handle
    var hand = function (i) { var cx = X[i] + BW / 2, y = by - 128; return d.box(cx - 32, y - 128, 64, 94, 4, '#5E7FB6', 1.8) + d.box(cx - 36, y - 48, 72, 18, 5, '#DCE6F6', 1.6) + d.shape('M' + (cx - 26) + ' ' + (y - 30) + 'H' + (cx + 26) + 'V' + (y - 4) + 'H' + (cx - 26) + 'Z', '#E2BFA4', 1.6) + [0, 1, 2, 3].map(function (j) { return d.box(cx - 32 + j * 16, y - 12, 16, 30, 8, '#E2BFA4', 1.6); }).join(''); };
    var name = function (i, c) { return T.row(X[i] + (i ? -12 : 12), ty + 36, 32, 'Computer ' + (i + 1), 24, { b: 1, w: BW, al: 'center', c: c }); }, A = X[0] + BW / 2, B2 = X[1] + BW / 2, cl = '#FBF7EF', ce = '#8A6F55';
    var full = function (i, col, e) { return T.svg(back(i, col)) + e + T.svg(front(i, col)); };
    return T.top('h0', '', 'Two copies of the order app') + T.top('h1', '', 'Both on one computer', T.CLAY) + T.top('h2', '', 'One copy stays', OK)
      + T.svg(T.box(x - 4, ty, w + 8, 22, 4, '#D9C6A9', 1.8, '#8A6F55') + T.box(x + 2, ty + 22, 18, 66, 0, '#C9B08F', 1.6, '#8A6F55') + T.box(x + w - 20, ty + 22, 18, 66, 0, '#C9B08F', 1.6, '#8A6F55')) + name(0) + name(1)
      + T.g('b2', full(1, C, ''), B2, by) + T.g('g2', full(1, GC, egg(B2, 2, '#E9F6EF', OK)), B2, by) + T.g('gt', T.svg(T.tick(B2 + 92, by - 96, 19)), B2, by)
      + T.g('a0', full(0, C, egg(A - 44, 1, cl, ce) + egg(A + 44, 2, cl, ce)), A, by)
      + T.g('ar', T.svg(back(0, RC)) + egg(A - 44, 1, '#FBEAE4', '#B24A31') + egg(A + 44, 2, '#FBEAE4', '#B24A31') + T.svg(front(0, RC) + hand(0)), A, by)
      + T.g('a1', T.svg(back(0, C)) + egg(A, 1, cl, ce) + T.svg(front(0, C)), A, by) + T.g('ah', T.svg(hand(0)), A, by);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w, d = T.d, cx = x + w / 2;
    return T.g('pg', T.t(x, y, 'Lunch', 28, { b: 2 }) + T.svg(d.box(x, y + 44, w, 168, 12, '#EEF2F9', 1.2) + '<ellipse cx="' + cx + '" cy="' + (y + 176) + '" rx="92" ry="13" fill="#DCE4F0"/>' + d.shape('M' + (cx - 78) + ' ' + (y + 118) + 'H' + (cx + 78) + 'C' + (cx + 74) + ' ' + (y + 168) + ' ' + (cx + 34) + ' ' + (y + 180) + ' ' + cx + ' ' + (y + 180) + 'C' + (cx - 34) + ' ' + (y + 180) + ' ' + (cx - 74) + ' ' + (y + 168) + ' ' + (cx - 78) + ' ' + (y + 118) + 'Z', '#fff', 1.6) + '<ellipse cx="' + cx + '" cy="' + (y + 118) + '" rx="78" ry="17" fill="#fff" stroke="#24345A" stroke-width="1.600"/><ellipse cx="' + cx + '" cy="' + (y + 119) + '" rx="66" ry="12" fill="#C8694C"/>' + d.line('M' + (cx - 24) + ' ' + (y + 88) + 'c-9 -10 9 -14 0 -26 M' + (cx + 4) + ' ' + (y + 88) + 'c-9 -10 9 -14 0 -26 M' + (cx + 32) + ' ' + (y + 88) + 'c-9 -10 9 -14 0 -26', '#9AA9C4', 3)) + T.line('so', x, y + 226, w, 'Tomato soup', '7 euros') + T.btn('bt', x, y + 330, w, 'Order'))
      + T.g('er', T.svg(T.box(x - 2, y + 218, w + 4, 176, 0, '#FDFDFE', 0) + T.box(x, y + 226, w, 158, 14, '#F6D5CB', 1.6, '#B24A31') + T.cross(cx, y + 262, 18)) + T.row(x, y + 290, 36, 'Please try', 25, { b: 2, c: T.CLAY, w: w, al: 'center' }) + T.row(x, y + 324, 36, 'again later', 25, { b: 2, c: T.CLAY, w: w, al: 'center' }), cx, y + 300);
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu1-cafe', clean: 1, tag: 'Laura, guest', app: 'Tabletop', field: false, sad: [2, '@error'], three: [4, '@computers'], off: [6, '@cure'], ray: [1, '@orders'],
    cue: { want: ['Lunch in the break', [1, '@lunch']], got: ['Six minutes closed', [2, '@short']] }, panel: panel, body: body });
  sc.play('pg', {}, []); sc.play('so', {}, []); sc.play('bt', {}, []); sc.play('er', { o: 0 }, [[2, '@error', { o: 1 }, 220, -120]]);
  sc.play('h0', {}, [[5, '@both', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[5, '@both', { o: 1 }, 260, -200], [6, '@cure', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[6, '@must', { o: 1 }, 260]]);
  sc.play('a0', {}, [[5, '@stood', { o: 0 }, 120, 120]]); sc.play('ar', { o: 0 }, [[5, '@stood', { o: 1 }, 120], [5, '@same', { y: -64 }, 800], [6, '@cure', { o: 0 }, 160]]);
  sc.play('b2', {}, [[6, '@two', { o: 0 }, 160]]); sc.play('g2', { o: 0 }, [[6, '@two', { o: 1 }, 200]]); sc.play('gt', { o: 0 }, [[6, '@must', { o: 1 }, 220]]);
  sc.play('a1', { o: 0 }, [[6, '@two', { o: 1 }, 200], [7, '@empty', { y: -64 }, 900]]); sc.play('ah', { o: 0, y: -40 }, [[7, '@then', { o: 1, y: 0 }, 300], [7, '@empty', { y: -64 }, 900]]);
  S[1] = function () {
    var go = sc.all(7), i; for (i = 0; i <= 7; i++) (function (n, old) { go[n] = function (mv) { old(mv); if (n === 2 && mv) { var a = k.when(2, '@then', 0); k.fade('ck0', mv, a, 0, 60); k.fade('ck1', mv, a, 1, 60); } else { k.see('ck0', n < 2); k.see('ck1', n >= 2); } }; })(i, go[i]);
    return { bare: 1, go: go, s: t.light() + sc.html.replace('>9:41<', '><span id="ck0">12:04</span><span id="ck1" style="position:absolute;left:0;top:0">12:10</span><') + t.name(84, 86, ['Update', 'a cluster'], ['Empty one machine', 'while the others work'], { on: 6, wait: '@cure+800' }, '@computers+500', 100) + t.promise(92, 470, [['Spread the copies', '@video'], ['Say how many must always run', '@both'], ['Empty a machine with no pause', '@empty']], 7) };
  };
})();
