/* Step 1, the opening in three parts: Nora on her bench, the app Rowboat on her phone, and behind the scene a beam balance. On its right tray lie the three small programs.
   A signed file comes on the left tray, and it ended; then the large block "service mesh" comes under it, and the left side goes down to the ground.
   At the title the beam is level and green: two small weights at the left, the three programs at the right. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', RED = '#A03E28';
  var panel = function (B, T) {
    var d = T.d, c = d.c, x = B.x, m = x + B.w / 2, by = B.y + 190, ty = by + 326, GY = ty + 62, A = 118, TW = 208, L = m - A, R = m + A;
    var tray = function (q) { return d.line('M' + q + ' ' + by + 'L' + (q - TW / 2 + 6) + ' ' + ty + 'M' + q + ' ' + by + 'L' + (q + TW / 2 - 6) + ' ' + ty, '#8794AE', 2.2) + d.box(q - TW / 2, ty, TW, 14, 6, c.mid, 1.6); };
    var bl = function (q, y, w, h, s, fill, o) { o = o || {}; return T.svg(d.box(q - w / 2, y, w, h, o.r || 7, fill, 1.6, o.st)) + T.row(q - w / 2, y, h, s, o.z || 24, { b: o.b || 1, c: o.c, w: w, al: 'center' }); };
    var beam = function (id, f, st) { return T.g(id, T.svg(d.box(L - 16, by - 10, 2 * A + 32, 20, 9, f, 1.8, st) + d.disc(L, by, 5, '#fff', 1.4) + d.disc(R, by, 5, '#fff', 1.4)), m, by); };
    var cy = ty - 66, cert = function (id, a, b, f, col, cross) { return T.g(id, T.svg(d.sheet(L - 88, cy, 176, 66, f, 18) + (cross ? T.cross(L + 62, cy + 46, 13) : '')) + T.t(L - 74, cy + 7, a, 22, { b: 1, c: col }) + T.t(L - 74, cy + 35, b, 21, { b: cross ? 2 : 0, c: col }), L, cy + 33); };
    return T.top('h0', '3', 'programs, and all run') + T.top('h1', '', '3 programs, 1 mesh') + T.top('h2', '', '3 programs, no mesh', OK)
      // the ground, the post
      + T.svg(d.line('M' + (x + 2) + ' ' + GY + 'H' + (x + B.w - 2), T.INK, 2) + d.shape('M' + (m - 8) + ' ' + by + 'h16l8 ' + (GY - by - 14) + 'h-32z', c.blue, 1.6) + d.box(m - 62, GY - 16, 124, 16, 5, c.mid, 1.6))
      + T.g('lt', T.svg(tray(L)) + T.g('mb', bl(L, ty - 96, 196, 96, 'service mesh', c.deep, { c: '#fff', b: 2, z: 26 }), L, ty - 48)
        + T.g('cw', cert('c0', 'signed file', 'with an end', '#fff', 0) + cert('c1', 'signed file', 'ended', c.clay, RED, 1) + cert('c2', 'certificate', 'ended', c.clay, RED, 1), L, cy)
        + T.g('w1', bl(L - 49, ty - 96 - 66 - 42, 94, 42, 'updates', c.blue, { z: 22 }), L - 49, ty) + T.g('w2', bl(L + 49, ty - 96 - 66 - 42, 94, 42, 'memory', c.blue, { z: 22 }), L + 49, ty)
        + T.g('g1', bl(L, ty - 50, 186, 50, 'network policy', c.green, { c: OK, b: 2 }), L, ty - 25) + T.g('g2', bl(L, ty - 102, 150, 50, 'time limit', c.green, { c: OK, b: 2 }), L, ty - 77))
      + T.g('rt', T.svg(tray(R)) + ['booking', 'boats', 'app'].map(function (s, i) { return T.g('p' + i, bl(R, ty - 52 * (i + 1), 132, 50, s, ['#D9D1EE', '#C9E2E4', '#F3DDBB'][i], { b: 2 }) + T.svg(''), R, ty - 52 * i - 25); }).join(''))
      + beam('b0', c.mid) + beam('b1', c.green, OK) + T.svg(d.disc(m, by, 15, '#fff', 2) + d.disc(m, by, 4.5, T.INK, 0));
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 4, w = b.w, d = T.d;
    return T.t(x, y, 'Rent a boat', 30, { b: 2 }) + T.svg(d.box(x, y + 52, w, 116, 14, '#E3EEF8', 1.3, '#A9B9D6') + d.shape('M' + (x + 48) + ' ' + (y + 112) + 'h' + (w - 96) + 'l-20 28h' + (-(w - 136)) + 'z', '#fff', 1.8) + d.line('M' + (x + w / 2 - 8) + ' ' + (y + 112) + 'l-14 -30M' + (x + w / 2 + 26) + ' ' + (y + 112) + 'l16 -30', T.INK, 2.4) + d.line('M' + (x + 16) + ' ' + (y + 152) + 'q14 -9 28 0t28 0t28 0t28 0t28 0', '#6E8FCB', 2.6)) + T.t(x, y + 180, 'One hour on the pond', 21.5, { c: T.MUT })
      + T.btn('bt', x, y + 220, w, 'Rent') + T.tap('tp', x + w - 44, y + 246) + T.note('ow', x, y + 288, w, ['Sorry, no boats now'], 'bad') + T.note('ot', x, y + 352, w, ['Each other visitor', 'gets the same line']);
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu7-park', clean: 1, tag: 'Nora, visitor', app: 'Rowboat', field: false, sad: [2, '@sorry'], three: [3, '@three'], off: [7, '@video'], ray: [1, '@rent'],
    cue: { want: ['Boat rented', [1, '@rent']], got: ['No boats now', [2, '@sorry']] }, panel: panel, body: body });
  sc.play('bt', {}, []); sc.play('tp', { s: 1.6, o: 0 }, [[1, '@phone', { s: 1, o: 1 }, 200], [1, '@phone', { s: 1.5, o: 0 }, 240, -300]]);
  sc.play('ow', { o: 0, y: 14 }, [[2, '@sorry', { o: 1, y: 0 }, 260]]); sc.play('ot', { o: 0, y: 14 }, [[2, '@visitor', { o: 1, y: 0 }, 260]]);
  sc.play('h0', {}, [[5, '@mesh', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@mesh', { o: 1 }, 260, -180], [7, '@mesh', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[7, '@mesh', { o: 1 }, 260, -180]]);
  var UP = { x: 9, y: -45 }, DOWN = { x: 9, y: 45 }, RU = { x: -9, y: -45 }, RD = { x: -9, y: 45 };
  [['b0', 0], ['b1', 1]].forEach(function (q) { sc.play(q[0], { rz: 22.4, o: q[1] ? 0 : 1 }, [[5, '@mesh', { rz: -22.4 }, 620, -340], [7, '@mesh', { rz: 0 }, 620, -200], [7, '@mesh', { o: q[1] ? 1 : 0 }, 200, -840]]); });
  sc.play('lt', UP, [[5, '@mesh', DOWN, 620, -340], [7, '@mesh', { x: 0, y: 0 }, 620, -200]]); sc.play('rt', RD, [[5, '@mesh', RU, 620, -340], [7, '@mesh', { x: 0, y: 0 }, 620, -200]]);
  [0, 1, 2].forEach(function (i) { sc.play('p' + i, {}, [[3, '@run', { s: 1.08 }, 220, -90 * i], [3, '@run', { s: 1 }, 260, -260 - 90 * i]]); });
  sc.play('cw', { y: 0 }, [[5, '@mesh', { y: -96 }, 300], [7, '@mesh', { o: 0 }, 200]]);
  sc.play('c0', { o: 0, y: -50 }, [[4, '@signed', { o: 1 }, 140], [4, '@signed', { y: 0 }, 420, -140], [4, '@ended', { o: 0 }, 140]]); sc.play('c1', { o: 0 }, [[4, '@ended', { o: 1 }, 140], [5, '@certificate', { o: 0 }, 140]]); sc.play('c2', { o: 0 }, [[5, '@certificate', { o: 1 }, 140]]);
  sc.play('mb', { o: 0, y: -10 }, [[5, '@mesh', { o: 1, y: 0 }, 320], [7, '@mesh', { o: 0 }, 200]]);
  sc.play('w1', { o: 0, y: -60 }, [[6, '@costs', { o: 1 }, 140], [6, '@costs', { y: 0 }, 360, -140], [7, '@mesh', { o: 0 }, 200]]); sc.play('w2', { o: 0, y: -60 }, [[6, '@work', { o: 1 }, 140], [6, '@work', { y: 0 }, 360, -140], [7, '@mesh', { o: 0 }, 200]]);
  sc.play('g1', { o: 0, y: -40 }, [[7, '@mesh', { o: 1 }, 160, -240], [7, '@mesh', { y: 0 }, 380, -400]]); sc.play('g2', { o: 0, y: -40 }, [[7, '@mesh', { o: 1 }, 160, -420], [7, '@mesh', { y: 0 }, 380, -580]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Service', 'mesh'], ['Helpers beside the programs,', 'and the work that they need'], { on: 7, wait: '@video+800' }, '@video+1000', 96) + t.promise(92, 430, [['What a mesh costs', '@costs+500'], ['One route, two meshes', '@route'], ['How you decide', '@decide']], 7) };
  };
})();
