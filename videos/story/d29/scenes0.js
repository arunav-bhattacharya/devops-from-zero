/* Step 1, the opening in three parts: Hanna between the shelves with her phone, the app Cloudbird with the button "Invoice", and behind the scene four gears.
   The bag labels bring a new PDF gear with fine teeth. The invoice gear has coarse teeth, so it stands still. At the title it has new teeth, and all four turn, in green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (Bx, T) {
    var d = T.d, c = d.c, X = Bx.x + 8, Y = Bx.y, g = k.GEARS, P = function (q) { return [X + g[q][0], Y + g[q][1]]; };
    // a gear that turns, and its words that do not turn
    var gear = function (id, q, at, gap, a, fill, st) { var p = P(q); return T.g(id, T.svg(k.gear29(p[0], p[1], g[q][2], g[q][3], at, gap, a, fill, st)), p[0], p[1]); };
    var hub = function (id, q, a, b, col, big) { var p = P(q); return T.g(id, T.svg(d.disc(p[0], p[1], q === 'la' ? 60 : 55, '#fff', 1.5, col || c.ink)) + (b ? T.row(p[0] - 54, p[1] - 38, 30, a, 21, { b: 1, c: col, w: 108, al: 'center' }) + T.row(p[0] - 54, p[1] - 10, 46, b, 40, { b: 2, c: col, w: 108, al: 'center' }) : T.row(p[0] - 54, p[1] - 17, 34, a, 21, { b: 1, c: col, w: 108, al: 'center' })), p[0], p[1]); };
    var strip = function (id, a, fill, st, col, sign) { return T.g(id, T.svg(T.box(X + 60, Y + 578, 316, 50, 10, fill, 1.6, st) + sign(X + 90, Y + 603, 13)) + T.row(X + 114, Y + 578, 50, a, 24, { b: 2, c: col })); };
    return T.top('h0', '', 'The parts of your app') + T.top('h1', '', 'They do not fit', T.CLAY) + T.top('h2', '', 'All parts fit', OK)
      + gear('bo', 'bo', 0, 0, 8, c.blue) + hub('bo1', 'bo', 'Booking') + T.g('nl', T.svg(T.dash(X + 250, Y + 112, 168, 168, 84)))
      + gear('la', 'la', 180, 1, 8, c.mid) + hub('la1', 'la', 'Bag labels')
      + gear('io', 'io', 0, 0, 15, c.blue) + gear('ir', 'io', 0, 0, 15, c.clay, c.red) + hub('io1', 'io', 'Invoice') + hub('ir1', 'io', 'Invoice', 0, T.CLAY)
      + gear('p2', 'p2', 180, 1, 15, c.blue) + hub('p21', 'p2', 'PDF', '2') + gear('p3', 'p3', -90, 1, 8, c.deep) + hub('p31', 'p3', 'PDF', '3', T.BLUE)
      + T.g('gp', T.svg(d.line('M' + (X + 213) + ' ' + (Y + 352) + 'q12 26 9 58', c.red, 5, '10 9') + T.cross(X + 222, Y + 446, 16)))
      + gear('ni', 'ni', -25, 0, 8, c.green, c.ok) + hub('ni1', 'ni', 'Invoice', 0, '#1F5B3E') + T.g('tk', T.svg(T.tick(P('ni')[0] - 84, P('ni')[1] - 84, 18)), P('ni')[0] - 84, P('ni')[1] - 84)
      + strip('bg', 'Build: green', '#E9F6EE', c.ok, '#1F5B3E', T.tick) + strip('st', 'No invoice', '#F6D5CB', c.red, T.CLAY, T.cross);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.sum('fl', x, y, w, 'Your flight', 'CB 204') + T.line('am', x, y + 110, w, 'Total', '170 dollars', { z: 21 }) + T.line('am2', x, y + 110, w, 'Total', '170 dollars', { z: 21, bad: 1 })
      + T.note('du', x, y + 170, w, ['The employer pays', 'only until midnight']) + T.btn('bt', x, y + 264, w, 'Invoice') + T.tap('tp', x + w - 40, y + 290)
      + T.g('er', T.svg(T.box(x, y + 332, w, 96, 12, '#F6D5CB', 1.3, '#CF8F7C') + T.cross(x + 24, y + 362, 12)) + T.t(x + 44, y + 346, 'Sorry, something', 22, { b: 1, c: T.CLAY }) + T.t(x + 44, y + 380, 'went wrong.', 22, { b: 1, c: T.CLAY }));
  };
  sc = k.scr({ id: 'o29', open: 1, pair: 'cu7-library', clean: 1, field: false, tag: 'Hanna, a customer', app: 'Cloudbird', body: body, sad: [2, '@error'], ray: [1, '@customer'], three: [3, '@library'], off: [7, '@which'],
    cue: { want: ['An invoice as PDF', [1, '@invoice']], got: ['An error page', [2, '@error']] }, panel: panel });
  sc.play('du', { in: 1 }, [[1, '@employer']]); sc.play('er', { in: 1 }, [[2, '@error']]); sc.play('am', {}, [[6, '@lose', { o: 0 }, 200]]); sc.play('am2', { o: 0 }, [[6, '@lose', { o: 1 }, 220]]);
  sc.play('tp', { s: 1.6, o: 0 }, [[2, '@taps', { s: 1, o: 1 }, 220, 200], [2, '@taps', { s: 1.5, o: 0 }, 260, -260]]); sc.play('bt', {}, [[2, '@taps', { s: .95 }, 120, 20], [2, '@taps', { s: 1 }, 120, -160]]);
  // the large line
  sc.play('h0', {}, [[4, '@need', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[4, '@need', { o: 1 }, 260, -180], [7, '@which', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[8, '@choose', { o: 1 }, 260]]);
  // the turns: each gear goes on by full teeth, so the teeth meet at each rest. Fine: 14 teeth = 25.71 degrees for one, 15 = 24, coarse 9 = 40
  var F14 = 360 / 14, F15 = 24, C9 = 40;
  sc.play('bo', {}, [[3, '@prints', { rz: 3 * F14 }, 1600], [4, '@new', { rz: 7 * F14 }, 2400], [5, '@pages', { rz: 11 * F14 }, 2400], [8, '@choose', { rz: 15 * F14 }, 2600]]);
  sc.play('nl', {}, [[3, '@prints', { o: 0 }, 220]]);
  sc.play('la', { y: -70, o: 0 }, [[3, '@prints', { y: 0, o: 1 }, 460], [4, '@new', { rz: -4 * F14 }, 2400], [5, '@pages', { rz: -8 * F14 }, 2400], [8, '@choose', { rz: -12 * F14 }, 2600]]); sc.play('la1', { y: -70, o: 0 }, [[3, '@prints', { y: 0, o: 1 }, 460]]);
  sc.play('p2', {}, [[3, '@prints', { rz: 2 * C9 }, 1600], [4, '@brought', { x: 90, o: 0 }, 380]]); sc.play('p21', {}, [[4, '@brought', { x: 90, o: 0 }, 380]]);
  sc.play('p3', { y: 60, o: 0 }, [[4, '@new', { y: 0, o: 1 }, 460], [5, '@pages', { rz: 4 * F15 }, 2400], [8, '@choose', { rz: 8 * F15 }, 2600]]); sc.play('p31', { y: 60, o: 0 }, [[4, '@new', { y: 0, o: 1 }, 460]]);
  sc.play('io', {}, [[3, '@prints', { rz: -2 * C9 }, 1600], [4, '@need', { o: 0 }, 220]]); sc.play('io1', {}, [[4, '@need', { o: 0 }, 220]]);
  sc.play('ir', { o: 0 }, [[4, '@need', { o: 1 }, 220], [7, '@which', { o: 0 }, 200]]); sc.play('ir1', { o: 0 }, [[4, '@need', { o: 1 }, 220], [7, '@which', { o: 0 }, 200]]); sc.play('gp', { o: 0 }, [[4, '@need', { o: 1 }, 260, -200], [7, '@which', { o: 0 }, 180]]);
  sc.play('ni', { x: -60, o: 0 }, [[7, '@which', { x: 0, o: 1 }, 460, -240], [8, '@choose', { rz: -4 * F15 }, 2600]]); sc.play('ni1', { x: -60, o: 0 }, [[7, '@which', { x: 0, o: 1 }, 460, -240]]); sc.play('tk', { s: .4, o: 0 }, [[8, '@choose', { s: 1, o: 1 }, 300]]);
  sc.play('bg', { o: 0 }, [[5, '@green', { o: 1 }, 260], [6, '@customer', { o: 0 }, 180]]); sc.play('st', { o: 0 }, [[6, '@customer', { o: 1 }, 260, -180], [7, '@which', { o: 0 }, 180]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html.replace('>9:41<', '>15:20<') + t.name(84, 86, ['Which version', 'of a library?'], ['Two parts of your app want one library,', 'each in a different version'], { on: 7, wait: '@which+800' }, '@library+400', 88) + t.promise(92, 420, [['Find who brought a library', '@find'], ['Choose one version', '@choose'], ['Keep one list for all', '@keep']], 8) };
  };
})();
