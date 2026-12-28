/* Step 1, the opening in three parts: David on the steps of the university, the page of the hand-in on his phone, and behind the scene two rulers of time, one above the other.
   Above stands the graph with its point at 17:15, below stands the log line at 16:15 and with another name. At the cure the line slides one hour to the right, exactly under the point. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', RED = '#B24A31';
  var panel = function (B, T) {
    var d = T.d, x = B.x + 8, w = B.w - 16, y = B.y + 92, a = x + 128, b = x + 348, gy = y + 54, gh = 128, ry = y + 194, ly = y + 356, cw = 228, cx = a - 124;
    var ruler = function (Y) { return d.box(x, Y - 7, w, 14, 3, d.c.mid, 1.4) + d.many(20, function (q) { return d.line('M' + (x + 18 + q * 22) + ' ' + (Y - 7) + 'v' + ((q % 5) ? 6 : 11), 0, 1.2); }); };
    var tag = function (Y, s, c, ink, st) { var W = Math.round(k.tw2(s, 25, 700)) + 52; return T.svg(d.box(x, Y, W, 42, 9, c, 1.6, st) + d.disc(x + 17, Y + 21, 5, '#fff', 1.4)) + T.row(x + 32, Y, 42, s, 25, { b: 2, c: ink }); };
    return T.top('h0', '', 'One fault, two places') + T.top('h1', '', 'The marks do not meet', T.CLAY) + T.top('h2', '', 'Same name, same clock')
      // above: the graph, its name and its ruler
      + T.g('gr', tag(y, 'homework', d.c.blue, '#17233F') + T.t(x + w - 180, y + 8, 'graph', 24, { b: 1, c: T.MUT, w: 180, al: 'right' })
        + T.svg(d.box(x, gy, w, gh, 6, '#fff', 1.6) + d.many(3, function (q) { return d.line('M' + (x + 2) + ' ' + (gy + 32 * (q + 1)) + 'h' + (w - 4), '#DCE6F6', 1.4); }) + d.line('M' + (x + 4) + ' ' + (gy + gh - 10) + 'H' + b + 'L' + (b + 16) + ' ' + (gy + 18) + 'H' + (x + w - 4), RED, 5) + ruler(ry) + d.line('M' + b + ' ' + (gy + gh - 10) + 'V' + ry, d.c.ink, 1.6, '5 5') + d.disc(b, ry, 9, RED, 1.6))
        + T.t(a - 50, ry + 14, '16:15', 25, { b: 1, c: T.MUT, w: 100, al: 'center' }) + T.t(b - 50, ry + 12, '17:15', 29, { b: 2, w: 100, al: 'center' }))
      // below: the log, its name and its ruler; the line with the reason is one group that can slide
      + T.g('lo', T.svg(ruler(ly)) + T.t(x + w - 180, y + 506, 'log', 24, { b: 1, c: T.MUT, w: 180, al: 'right' }))
      + T.g('n1', tag(y + 500, '7b96c1d0e2f4', d.c.clay, '#7C2F1D', RED)) + T.g('n2', tag(y + 500, 'homework', d.c.blue, '#17233F'))
      + T.g('gp', T.svg(d.box(a, y + 258, b - a, 44, 0, d.c.clay, 0) + d.line('M' + a + ' ' + (y + 246) + 'v84M' + b + ' ' + (y + 246) + 'v84', RED, 2.6) + d.arrow(b - 60, y + 280, b - 4, y + 280, RED, 3) + d.arrow(a + 60, y + 280, a + 4, y + 280, RED, 3)) + T.row(a, y + 258, 44, '1 hour', 25, { b: 2, c: '#7C2F1D', w: b - a, al: 'center' }))
      + T.g('nt', T.svg(d.line('M' + b + ' ' + (y + 246) + 'V' + (y + 452), '#8794AE', 3.4, '9 8')) + T.t(b - 60, y + 456, 'nothing', 25, { b: 2, c: T.MUT, w: 146, al: 'center' }))
      + T.g('gl', T.svg(d.line('M' + b + ' ' + (y + 244) + 'V' + (ly - 16), OK, 5) + d.shape('M' + (b - 12) + ' ' + (ly - 28) + 'h24l-12 17z', OK, 0)))
      + T.g('ln', T.svg(d.line('M' + a + ' ' + ly + 'v42', d.c.ink, 1.6) + d.disc(a, ly, 9, RED, 1.6) + d.box(cx, y + 398, cw, 88, 6, '#fff', 1.8) + d.line('M' + (cx + 12) + ' ' + (y + 410) + 'v64', RED, 5)) + T.t(cx + 28, y + 406, 'no connection', 25, { b: 2 }) + T.t(cx + 28, y + 440, 'to the store', 25, { b: 2 }))
      + T.g('l6', T.svg(d.box(a - 104, ly - 52, 88, 36, 6, '#fff', 0)) + T.t(a - 110, ly - 48, '16:15', 29, { b: 2, c: T.CLAY, w: 100, al: 'center' })) + T.g('l7', T.t(b - 116, ly - 48, '17:15', 29, { b: 2, c: '#1F5B3E', w: 100, al: 'center' }));
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, ck = function (id, s) { return T.g(id, T.t(x + 4, y - 107, s, 20, { b: 1, c: T.MUT })); };
    return ck('c0', '17:50') + ck('c1', '18:00') + T.row(x + 2, y, 36, 'Homework', 28, { b: 2 }) + T.svg(T.box(x, y + 50, w, 100, 14, '#F3F6FB', 1.3, '#A9B9D6') + k.known('document', x + 42, y + 100, 52)) + T.t(x + 80, y + 70, 'essay.pdf', 24, { b: 2 }) + T.t(x + 80, y + 104, 'ready', 21, { c: T.MUT })
      + T.btn('bt', x, y + 170, w, 'Hand in') + T.btn('bo', x, y + 170, w, 'Hand in', { off: 1 }) + T.tap('ta', x + w / 2, y + 196) + T.note('no', x, y + 236, w, ['Error, try again'], 'bad') + T.line('cl', x, y + 304, w, 'Closes at', '18:00') + T.line('cd', x, y + 304, w, 'Closed', '18:00', { bad: 1 });
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu8-campus', clean: 1, tag: 'David, a student', app: 'Campus', icon: function (x, y) { return k.known('document', x, y, 30); }, field: false, sad: [1, '@error'], three: [3, '@graph'], off: [7, '@video'], ray: [1, '@david'],
    cue: { want: ['Work handed in', [1, '@hands']], got: ['Too late', [2, '@late']] }, panel: panel, body: body });
  var on = function (id, a, z, ms) { sc.play(id, { o: 0 }, [[a[0], a[1], { o: 1 }, ms || 260]].concat(z ? [[z[0], z[1], { o: 0 }, 160]] : [])); };
  sc.play('c0', {}, [[2, '@six', { o: 0 }, 140, -60]]); sc.play('c1', { o: 0 }, [[2, '@six', { o: 1 }, 200]]);
  sc.play('ta', { s: 1.6, o: 0 }, [[1, '@hands', { s: 1, o: 1 }, 200, 100], [1, '@hands', { s: 1.5, o: 0 }, 260, -240]]);
  sc.play('bt', {}, [[2, '@closes', { o: 0 }, 160]]); sc.play('bo', { o: 0 }, [[2, '@closes', { o: 1 }, 160]]); on('no', [1, '@error']); sc.play('cl', {}, [[2, '@closes', { o: 0 }, 160]]); on('cd', [2, '@closes']);
  on('gr', [3, '@graph']); on('lo', [4, '@reason']); on('n1', [4, '@another#2'], [6, '@name']); on('n2', [6, '@name']); on('l7', [6, '@clock']);
  sc.play('ln', { o: 0 }, [[4, '@log', { o: 1 }, 260], [6, '@clock', { x: 220 }, 900]]); on('l6', [5, '@clock'], [6, '@clock']); on('gp', [5, '@hour'], [6, '@cure']); on('nt', [5, '@nothing'], [6, '@cure']); on('gl', [6, '@one'], 0, 420);
  on('h0', [3, '@graph'], [5, '@hour']); on('h1', [5, '@hour'], [6, '@cure']); on('h2', [6, '@cure']);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html.replace('>9:41<', '><') + t.name(84, 86, ['Loki'], ['The logs of all containers,', 'beside your graphs'], { on: 7, wait: '@video+700' }, '@logs', 124) + t.promise(92, 400, [['Put logs beside graphs', '@graphs'], ['Search them', '@search'], ['Make one alarm', '@make']], 7) };
  };
})();
