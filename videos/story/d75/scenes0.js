/* Step 1, the opening in three parts: Frank in the hall of the airport, the page of Wheelaway on his phone, and behind the scene a railway platform, straight from the front. Its one large sign gets a new name, and the train of the old version stands there with the old name on its door: the door stays closed.
   At the title the same platform has two signs side by side, and both trains stand there with open doors. */
(function () {
  var k = KIT, S = k.S, t = k.studio, V = k.V75, sc, GR = '#2F7D55', OK = '#1F5B3E';
  var panel = function (B, T) {
    var d = V.d = T.d, c = d.c, x = B.x, w = B.w, m = x + w / 2, roof = B.y + 100, sy = roof + 30, cy = sy + 92, ground = cy + 212, h = (w - 18) / 2, s = '';
    var word = function (X, y, W, H, q, z, col) { return T.row(X, y, H, q, z, { b: 2, c: col, w: W, al: 'center' }); };
    s += T.svg(d.box(x, roof - 14, w, 16, 3, c.mid, 1.6)) + T.svg(V.railD(d, x, ground, w));
    // one sign, its name changes
    s += T.g('b0', T.svg(V.boardD(d, m - 130, sy, 260)) + T.g('n0', word(m - 130, sy, 260, 58, 'code', 32, '#fff')) + T.g('n1', word(m - 130, sy, 260, 58, 'key_code', 32, '#fff')), m, sy);
    s += T.g('t0', T.svg(V.coachD(d, m - 170, cy, 340, 0)) + T.svg(T.box(m - 42, cy + 96, 84, 40, 8, '#fff', 1.6)) + word(m - 42, cy + 96, 84, 40, 'code', 24, '#24345A') + word(m - 170, ground + 28, 340, 28, 'Old version', 21), m, cy + 100) + T.g('x0', T.svg(T.cross(m, cy + 62, 21)), m, cy + 62);
    // two signs, two open doors
    [['code', 'Old version', x, '#24345F'], ['key_code', 'New version', x + h + 18, '#2F7D85']].forEach(function (q, i) { s += T.g('c' + i, T.svg(V.boardD(d, q[2] + 14, sy, h - 28, q[3]) + V.coachD(d, q[2], cy, h, 1) + T.tick(q[2] + h / 2, cy + 82, 17)) + word(q[2] + 14, sy, h - 28, 58, q[0], 28, '#fff') + word(q[2], ground + 36, h, 30, q[1], 22), q[2] + h / 2, cy + 90); });
    // two tests, each with one version
    var ty = ground + 64; s += T.g('q0', T.svg(T.box(x + 6, ty, h - 6, 74, 10, '#fff', 1.6) + T.tick(x + 32, ty + 37, 13)) + T.t(x + 54, ty + 10, 'Test: old', 22, { b: 2 }) + T.t(x + 54, ty + 38, 'green', 21, { c: OK, b: 1 })) + T.g('q1', T.svg(T.box(x + h + 18, ty, h - 6, 74, 10, '#fff', 1.6) + T.tick(x + h + 44, ty + 37, 13)) + T.t(x + h + 66, ty + 10, 'Test: new', 22, { b: 2 }) + T.t(x + h + 66, ty + 38, 'green', 21, { c: OK, b: 1 })) + T.g('q2', T.row(x, ty + 80, 34, 'Together: no test', 23, { b: 2, c: T.CLAY, w: w, al: 'center' }));
    return T.top('h0', '', 'One sign, one name') + T.top('h1', '', 'The sign has a new name') + T.top('h2', '', 'The door stays closed', T.CLAY) + T.top('h3', '', 'Both doors are open', GR) + s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w, red = { c: T.CLAY };
    return T.sum('bk', x, y, w, 'Your booking', 'Booking 2') + T.line('l0', x, y + 116, w, 'Code of the car', '') + T.g('e0', T.row(x, y + 174, 74, 'error', 42, { b: 2, c: T.CLAY, w: w, al: 'center' })) + T.g('eb', T.svg(T.box(x, y + 174, w, 74, 12, '#F6D5CB', 1.3, '#B24A31'))+ T.row(x, y + 174, 74, 'error', 42, { b: 2, c: T.CLAY, w: w, al: 'center' }))
      + T.g('ld', T.svg(T.box(x, y + 174, w, 74, 12, '#F3F6FB', 1.3, '#8EA3C6')) + T.row(x, y + 174, 74, '...', 34, { b: 2, w: w, al: 'center' })) + T.line('bs', x, y + 280, w, 'Last bus', '3 min') + T.note('bg', x, y + 344, w, ['The bus left'], 'bad');
  };
  sc = k.scr({ id: 'a75', open: 1, pair: 'cu10-airport', clean: 1, tag: 'Frank, traveller', app: 'Wheelaway', field: false, sad: [2, '@error'], three: [3, '@wheelaway'], off: [7, '@time'], ray: [1, '@frank'], shrink: [6, '@frank'],
    cue: { want: ['Code of the car', [2, '@code']], got: ['Error at the bus', [2, '@error']] }, panel: panel, body: body });
  sc.play('bs', { in: 1 }, [[1, '@bus']]); sc.play('ld', {}, [[2, '@error', { o: 0 }, 120]]); sc.play('e0', { o: 0 }, []); sc.play('eb', { o: 0 }, [[2, '@error', { o: 1 }, 260, -100]]); sc.play('bg', { in: 1 }, [[6, '@leaves']]);
  var Z = '@time';
  sc.play('n0', {}, [[3, '@name', { o: 0 }, 200]]); sc.play('n1', { o: 0 }, [[3, '@name', { o: 1 }, 260, -180]]);
  sc.play('h0', {}, [[3, '@name', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[3, '@name', { o: 1 }, 260, -180], [4, '@ask', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[4, '@ask', { o: 1 }, 260, -180], [7, Z, { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[7, '@both', { o: 1 }, 260]]);
  sc.play('t0', { x: -70, o: 0 }, [[4, '@copies', { x: 0, o: 1 }, 700], [7, Z, { o: 0 }, 240]]); sc.play('x0', { s: .4, o: 0 }, [[4, '@ask', { s: 1, o: 1 }, 260], [7, Z, { o: 0 }, 200]]); sc.play('b0', {}, [[7, Z, { o: 0 }, 240]]);
  sc.play('c0', { o: 0 }, [[7, '@both', { o: 1 }, 320]]); sc.play('c1', { o: 0 }, [[7, '@both', { o: 1 }, 320, -200]]);
  sc.play('q0', { o: 0 }, [[5, '@green', { o: 1 }, 260], [7, Z, { o: 0 }, 200]]); sc.play('q1', { o: 0 }, [[5, '@green', { o: 1 }, 260, -200], [7, Z, { o: 0 }, 200]]); sc.play('q2', { o: 0 }, [[5, '@together', { o: 1 }, 260], [7, Z, { o: 0 }, 200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Change a database', 'with no pause'], ['For some time, the table fits', 'the old and the new version'], { on: 7, wait: Z + '+800' }, '@names', 66) + t.promise(92, 400, [['Change it in small steps', '@small'], ['Keep the app at work', '@works']], 8) };
  };
})();
