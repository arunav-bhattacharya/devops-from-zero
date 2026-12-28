/* Step 1, the opening in three parts: Frida at her kitchen table at night, the list of alarms on her phone, and behind the scene a wall with two hundred and one bells, all alike. The one that counts is red. At the title only three bells are left, and one of them is large and green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, W = k.watch, sc, OK = '#2F7D55', LIST = [['Disk half full', 1, '@hundred'], ['Processor busy', 2, '@processor'], ['Program restarted', 2, '@program'], ['Disk half full', 2, '@disk'], ['Payments fail', 4, '@right']];
  var panel = function (B, T) {
    var d = T.d, x = B.x + 8, w = B.w - 16, y = B.y + 96, px = w / 14, py = 34.4, i, A = '', Z = '', cell = function (n) { return [x + px * (n % 14 + .5) + (n > 195 ? px * 4.5 : 0), y + 26 + py * Math.floor(n / 14)]; }, RED = 105;
    for (i = 0; i < 201; i++) { if (i === RED) continue; var q = cell(i), s = W.bellD(q[0], q[1], 20, '#BFD0EE', '#5F78A6'); if ((i % 14 + Math.floor(i / 14)) % 2) A += s; else Z += s; }
    var c = cell(RED), bell = function (id, yy, h, a, fill, line, big) { return T.g(id, T.svg(T.box(x, yy, w, h, 12, fill, 1.8) + W.bellD(x + (big ? 74 : 54), yy + h / 2, big ? 84 : 40, big ? OK : '#5F78A6')) + a.map(function (v, j) { return T.row(x + (big ? 146 : 100), yy + h / 2 - a.length * 21 + j * 42, 42, v, big ? 32 : 25, { b: big ? 2 : 1, c: big ? '#1F5B3E' : 0 }); }).join(''), x + w / 2, yy + h / 2); };
    return T.top('h0', '201', 'alarms, all alike') + T.top('h1', '', 'Nobody hears the right one', T.CLAY) + T.top('h2', '3', 'alarms that count')
      + T.g('wall', T.svg(T.box(x - 8, y, w + 16, 536, 10, d.c.pale, 1.8)))
      + T.g('ba', T.svg(A)) + T.g('bz', T.svg(Z)) + T.g('rd', T.svg(d.disc(c[0], c[1], 19, '#F6D5CB', 2.4, '#B24A31') + W.bellD(c[0], c[1], 20, '#B24A31')), c[0], c[1])
      + bell('g0', y + 18, 200, ['Customers', 'cannot pay'], '#CFE8DF', 0, 1) + T.g('gt', T.svg(T.tick(x + w - 34, y + 50, 17)), x + w - 34, y + 50) + bell('g1', y + 240, 128, ['The shop is very slow'], '#fff') + bell('g2', y + 390, 128, ['The shop does not answer'], '#fff');
  };
  // the phone: the alarms of the app, each one with the same grey bell; the number of the alarms; the clock
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, clock = function (id, s) { return T.g(id, T.t(x + 4, y - 107, s, 20, { b: 1, c: T.MUT })); };
    var al = function (id, n, s) { var yy = y + 62 + n * 60; return T.g(id, T.svg(T.box(x, yy, w, 50, 11, '#F1F4F9', 1.2, '#B7C3D6') + W.bellD(x + 23, yy + 25, 22, '#8794AE')) + T.row(x + 43, yy, 50, s, 20.5, { b: 1 }), x + w / 2, yy + 25); };
    var head = function (id, n) { return T.g(id, T.row(x, y - 4, 50, n, 34, { b: 2 }) + T.row(x + 74, y, 50, 'alarms', 22, { c: T.MUT })); };
    return clock('c0', '22:40') + clock('c1', '02:10') + clock('c2', '07:00') + head('n0', '200') + head('n1', '201')
      + T.g('be', T.svg(W.bellD(x + w - 20, y + 24, 30, '#46536C'))) + T.g('si', T.svg(W.silentD(x + w - 20, y + 24, 30, '#46536C')))
      + LIST.map(function (q, i) { return al('a' + i, 0, q[0]); }).join('');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu12-night', clean: 1, tag: 'Frida, on call', app: 'Bookshop alarms', icon: function (x, y) { return k.known('bookshop', x, y, 30); }, field: false, sad: [4, '@fail'], three: [5, '@same'], off: [6, '@slo'], ray: [1, '@week'], fade: 560,
    cue: { want: ['Frida wakes up', [4, '@alarm']], got: ['Alarm on silent', [5, '@nobody']] }, panel: panel, body: body });
  sc.play('c0', {}, [[4, '@ten', { o: 0 }, 140]]); sc.play('c1', { o: 0 }, [[4, '@ten', { o: 1 }, 200, -160], [5, '@seven', { o: 0 }, 140]]); sc.play('c2', { o: 0 }, [[5, '@seven', { o: 1 }, 200, -160]]);
  sc.play('n0', { in: 1 }, [[1, '@hundred'], [4, '@number', { o: 0 }, 140]]); sc.play('n1', { o: 0 }, [[4, '@number', { o: 1 }, 200, -160]]);
  sc.play('be', {}, [[3, '@silent', { o: 0 }, 140]]); sc.play('si', { o: 0 }, [[3, '@silent', { o: 1 }, 220, -150]]);
  // the newest alarm comes at the top, and the older ones go one place down
  LIST.forEach(function (q, i) { sc.play('a' + i, { y: -34, o: 0 }, LIST.slice(i).map(function (r, j) { return [r[1], r[2], j ? { y: j * 60 } : { y: 0, o: 1 }, 320, j ? -20 : -200]; })); });
  // the wall: all bells move in the same way
  var ring = function (id, a) { sc.play(id, {}, [[5, '@all', { x: a }, 130], [5, '@others', { x: -a }, 180], [5, '@so', { x: a }, 180], [5, '@nobody', { x: 0 }, 160], [6, '@slo', { o: 0 }, 220]]); };
  ring('ba', 3); ring('bz', -3); sc.play('rd', { o: 1 }, [[5, '@all', { x: 3 }, 130], [5, '@others', { x: -3 }, 180], [5, '@so', { x: 3 }, 180], [5, '@nobody', { x: 0 }, 160], [6, '@slo', { o: 0 }, 220]]);
  sc.play('h0', {}, [[5, '@nobody', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[5, '@nobody', { o: 1 }, 260, -170], [6, '@slo', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@slo', { o: 1 }, 260, -900]]);
  sc.play('g0', { s: .6, o: 0 }, [[6, '@slo', { s: 1, o: 1 }, 420, -300]]); sc.play('g1', { o: 0 }, [[6, '@target', { o: 1 }, 300, -500]]); sc.play('g2', { o: 0 }, [[6, '@target', { o: 1 }, 300, -650]]); sc.play('gt', { s: .4, o: 0 }, [[6, '@good', { s: 1, o: 1 }, 280]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html.replace('>9:41<', '><') + t.name(84, 86, ['SLO'], ['A target: how good', 'the shop must be'], { on: 6, wait: '@slo+800' }, '@target+600', 120) + t.promise(92, 400, [['Write a target', '@write'], ['Calculate an error budget', '@calculate'], ['Keep the few alarms that count', '@few']], 7) };
  };
})();
