/* Step 1, the opening in three parts: Kate in the park, the alarm of the Teashop on her phone, and behind the scene a house plant with a card on a string.
   The card has three questions, and nobody wrote a name beside them. At the title, the same card has its three names, in green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, V = k.V79, sc, OK = '#23614A';
  var panel = function (B, T) {
    var d = T.d, c = d.c, cx = B.x + B.w / 2, x = B.x + 8, w = B.w - 16, sh = B.y + 414, y = sh + 40, rh = 56, Q = ['Who gives water?', 'Who cuts?', 'Who comes on Sunday?'], N = ['the cloud', 'Kate', 'the cloud'], AX = x + 284, AW = w - 296;
    var s = T.svg(V.plantD(cx, sh, .98) + d.line('M' + (cx - 66) + ' ' + (sh - 108) + 'L' + (x + 60) + ' ' + (y + 14) + 'M' + (cx + 66) + ' ' + (sh - 108) + 'L' + (x + w - 60) + ' ' + (y + 14), 0, 1.6) + T.box(B.x, sh, B.w, 12, 2, c.mid, 1.6) + T.box(x, y, w, 3 * rh + 10, 8, '#fff', 1.8) + d.disc(x + 60, y + 11, 4, c.mid, 1.3) + d.disc(x + w - 60, y + 11, 4, c.mid, 1.3));
    Q.forEach(function (q, i) { var Y = y + 8 + i * rh; s += (i ? T.svg('<path d="M' + (x + 14) + ' ' + Y + 'H' + (x + w - 14) + '" stroke="#C6D1E4" stroke-width="1.3"/>') : '') + T.row(x + 16, Y, rh, q, 22, { b: 1 }); s += T.g('e' + i, T.svg(T.dash(AX, Y + 8, AW, rh - 16, 8)));
      s += T.g('r' + i, T.svg(T.box(AX, Y + 8, AW, rh - 16, 8, c.clay, 1.8, c.red) + T.cross(AX + AW / 2, Y + rh / 2, 11)), AX + AW / 2, Y + rh / 2) + T.g('n' + i, T.svg(T.box(AX, Y + 8, AW, rh - 16, 8, c.green, 1.8, c.ok)) + T.row(AX, Y + 8, rh - 16, N[i], 22, { b: 2, c: OK, w: AW, al: 'center' }), AX + AW / 2, Y + rh / 2); });
    return T.top('h0', '', 'A plant needs care') + T.top('h1', '', 'Nobody asked: who?', T.CLAY) + T.top('h2', '', 'A name on each line', OK) + s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w;
    return T.note('al', x, y, w, ['No customer', 'can order'], 'bad') + T.line('db', x, y + 90, w, 'Database', '', { h: 50 }) + T.g('dd', T.svg(T.box(x, y + 90, w, 50, 10, '#F6D5CB', 1.3, '#CF8F7C')) + T.row(x + 14, y + 90, 50, 'Database disk: dead', 21, { b: 2, c: T.CLAY })) + T.line('sc', x, y + 152, w, 'Second copy', 'ready', { ok: 1, h: 50 })
      + T.g('gd', T.svg(T.box(x, y + 218, w, 88, 12, '#FFFFFF', 1.4, '#A9B9D6')) + T.t(x + 14, y + 229, 'The guide', 20.5, { c: T.MUT }) + T.t(x + 14, y + 260, '1. Ask Peter', 25, { b: 2 }))
      + T.g('pl', T.svg(T.box(x, y + 318, w, 58, 12, '#E9F0FB', 1.4, '#A9B9D6') + k.known('w79plane', x + 32, y + 347, 36)) + T.row(x + 60, y + 318, 58, 'Peter', 23, { b: 2 })) + T.sum('no', x, y + 388, w, '11:00 to 16:00', 'No orders', { bad: 1, z: 34 });
  };
  sc = k.scr({ id: 'o79', open: 1, pair: 'kate-phone', clean: 1, tag: 'Kate, engineer', app: 'Alarm: Teashop', field: false, sad: [2, '@dead'], three: [6, '@three'], off: [7, '@cure'], ray: [1, '@best'], cue: { want: ['Two minutes', [3, '@ready']], got: ['Five hours', [5, '@five']] }, panel: panel, body: body });
  var one = function (id, on, off) { sc.play(id, on ? { o: 0 } : {}, (on ? [[on[0], on[1], { o: 1 }, 240, on[2] || 0]] : []).concat(off ? [[off[0], off[1], { o: 0 }, 180, off[2] || 0]] : [])); };
  one('al', [1, '@customer']); one('db', [2, '@phone']); one('dd', [2, '@dead']); one('sc', [3, '@second']); one('gd', [4, '@guide']); one('pl', [5, '@plane']); one('no', [5, '@nothing']);
  one('h0', 0, [6, '@asked']); one('h1', [6, '@asked', -180], [7, '@cure']); one('h2', [7, '@managed']);
  [0, 1, 2].forEach(function (i) { sc.play('e' + i, {}, [[6, '@asked', { o: 0 }, 160, -i * 260]]); sc.play('r' + i, { o: 0 }, [[6, '@asked', { o: 1 }, 240, -i * 260], [7, '@cure', { o: 0 }, 180]]); });
  one('n0', [7, '@cloud']); one('n2', [7, '@work']); one('n1', [7, '@rest']);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html.replace('>9:41<', '>11:00<') + t.name(84, 86, ['A database that', 'the cloud runs'], ['A managed database: the cloud', 'does the work of the machine'], { on: 7, wait: '@cure+800' }, '@cloud+300', 76) + t.promise(92, 420, [['Build a database from code', '@build'], ['Write down what stays your work', '@write']], 8) };
  };
})();
