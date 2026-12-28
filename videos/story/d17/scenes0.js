/* Step 1, the opening in three parts: Nina at her desk, the terminal on her laptop (first the laptop, then the server), and behind the scene a plug that does not fit into a socket.
   The plug is the new version, made with Python 3.14. The socket is the Python 3.10 of the server. At the title the plug is in a box with its own socket, the box stands on the server, and the sign of the shop says "Open". */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, c = d.c, x = B.x + (B.w - 344) / 2, w = 344, y0 = B.y + 90, px = x + 46, py = y0 + 118, sy = B.y + 446, bot = B.y + 632, DK = '#1D3F7C';
    var sign = function (id, s, fill, col) { return T.g(id, T.svg(T.box(x + w - 124, y0 + 4, 122, 52, 8, fill, 1.8)) + T.row(x + w - 124, y0 + 4, 52, s, 24, { b: 2, c: col, w: 122, al: 'center' }), x + w - 63, y0 + 30); };
    var lamp = function (id, col, glow) { return T.g(id, T.svg((glow ? d.disc(x + w - 34, sy + 96, 21, col, 0).replace('/>', ' fill-opacity=".28"/>') : '') + d.disc(x + w - 34, sy + 96, 12, col, 1.4))); };
    // the socket of the server: two narrow holes, the plug has three flat pins
    var holes = [[px - x + 46, 14], [px - x + 128, 14]], cable = 'M' + (px + 95) + ' ' + (py + 60) + 'V' + (y0 + 44) + 'a14 14 0 0 1 14 -14H' + (x + w - 126);
    var bw = 250, bx = px - 30, by = py - 54, bh = sy - by;      // the box of the cure
    return T.top('h0', '', 'The new version') + T.top('h1', '', 'It does not fit', T.CLAY) + T.top('h2', '', 'It brings its own', OK)
      // the box, behind the plug
      + T.g('bx', T.svg(T.box(bx, by, bw, bh, 6, '#2C86B8', 1.8) + d.many(15, function (q) { return d.line('M' + (bx + 18 + q * 15.2) + ' ' + (by + 9) + 'v24', '#1E6187', 2.2); }) + T.box(bx + 14, by + 42, bw - 28, bh - 56, 4, '#fff', 1.5) + [[0, 0], [bw - 14, 0], [0, bh - 12], [bw - 14, bh - 12]].map(function (q) { return T.box(bx + q[0], by + q[1], 14, 12, 2, '#1E6187', 0); }).join('')), bx + bw / 2, by + bh)
      + T.svg(d.line(cable, c.ink, 8) + d.line(cable, '#8FA9D6', 4.4)) + sign('g0', 'The shop', '#fff', T.MUT) + sign('g1', 'Closed', '#F6D5CB', T.CLAY) + sign('g2', 'Open', '#CFE8DF', '#1F5B3E')
      // the server: a rack with the socket in its upper edge
      + T.svg(k.socketD(d, x, sy, w, bot - sy - 12, holes, c.blue, c.ink) + T.box(x + 26, bot - 12, 44, 12, 2, c.mid, 1.2) + T.box(x + w - 70, bot - 12, 44, 12, 2, c.mid, 1.2) + d.many(6, function (q) { return T.box(x + 22 + q * 51, sy + 134, 43, 22, 4, '#46536C', 0) + d.line('M' + (x + 29 + q * 51) + ' ' + (sy + 145) + 'h18', '#A9B7D0', 2) + d.disc(x + 57 + q * 51, sy + 145, 2.6, '#7FD3A2', 0); })) + T.row(x + 24, sy + 54, 32, 'Server', 21, { b: 1, c: T.MUT }) + T.g('v2', T.row(x + 24, sy + 82, 40, 'Python 3.10', 29, { b: 2 }))
      + lamp('l0', '#C9D3E3') + lamp('l1', '#C4513A', 1) + lamp('l2', '#3C9A6B', 1)
      // the gap: a pin that finds no hole
      + T.g('gp', T.svg(d.many(3, function (q) { var X = px + 44 + q * 51; return d.line('M' + X + ' ' + (py + 144) + 'V' + (sy - 6), c.red, 2.4, '6 6'); }) + d.line('M' + (px + 14) + ' ' + (sy - 4) + 'h162', c.red, 4)) + T.svg(T.cross(x + w - 52, py + 128, 16)))
      + T.g('ut', T.svg(T.box(x + w - 104, py + 152, 104, 42, 8, '#F6D5CB', 1.6, '#B24A31')) + T.row(x + w - 104, py + 152, 42, 'No UTC', 22, { b: 2, c: T.CLAY, w: 104, al: 'center' }))
      // the plug, and the socket that comes with it
      + T.g('pl', T.svg(k.plugD(d, px, py, c.deep, DK)) + T.g('n0', T.row(px, py + 10, 30, 'Laptop', 21, { c: '#D9E4F8', w: 190, al: 'center' })) + T.g('n1', T.row(px, py + 10, 30, 'Nailbox', 21, { c: '#D9E4F8', w: 190, al: 'center' })) + T.g('v1', T.row(px, py + 38, 44, 'Python 3.14', 28, { b: 2, c: '#fff', w: 190, al: 'center' })), px + 95, py + 60)
      + T.g('so', T.svg(k.socketD(d, px, py + 98, 190, 92, k.OWN, '#3C9A6B', '#1F6343')) + T.row(px, py + 146, 40, '3.14', 29, { b: 2, c: '#fff', w: 190, al: 'center' }), px + 95, py + 140) + T.g('tk', T.svg(T.tick(bx + 6, by + 6, 20)), bx + 6, by + 6);
  };
  // the terminal of the laptop: the laptop first, then the server
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, C = T.dark, dim = { c: C.dim }, ok = { c: C.ok, b: 1 }, bad = { c: C.bad, b: 1 };
    return T.g('r1', T.row(x, y - 4, 28, 'Her laptop', 20.5, { c: C.dim })) + T.cmd('c1', x, y + 26, '$ python3 app.py') + T.cmd('c2', x, y + 58, 'Nailbox 0.9', ok) + T.cmd('c3', x, y + 98, '$ python3 -m unittest') + T.cmd('c4', x, y + 130, 'OK', ok)
      + T.g('r2', T.svg(T.box(x, y + 174, w, 2, 1, '#46536C', 0)) + T.row(x, y + 184, 28, 'The server', 20.5, { c: C.dim })) + T.did('s0', x, y + 216, 'Old version: stopped') + T.cmd('s1', x, y + 254, '$ python3 app.py') + T.cmd('s2', x, y + 286, 'ImportError: cannot', bad) + T.cmd('s3', x, y + 316, "import name 'UTC'", bad)
      + T.card2('s4', x, y + 366, w, 'The shop is closed', '50 minutes', 'bad') + T.g('s5', T.row(x, y + 456, 32, 'Saturday, many customers', 21, { c: '#fff' })) + T.g('s6', T.row(x, y + 494, 32, 'The same app.py on both', 21, { c: '#9DC1F5' }));
  };
  sc = k.scr({ id: 'a17', open: 1, pair: 'nina-office', clean: 1, tag: 'Nina, developer', title: 'Terminal', dark: 1, sad: [3, '@error'], three: [5, '@laptop'], off: [7, '@container'], ray: [1, '@laptop'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, fade: 580,
    cue: { want: ['The shop opens', [2, '@starts']], got: ['Closed 50 minutes', [3, '@closed']] }, panel: panel, body: body });
  sc.play('r1', {}, []); sc.play('c1', {}, []); sc.play('c2', { in: 1 }, [[1, '@starts']]); sc.play('c3', { in: 1 }, [[1, '@all']]); sc.play('c4', { in: 1 }, [[1, '@green']]);
  sc.play('r2', { in: 1 }, [[2, '@stops', , , 300]]); sc.play('s0', { in: 1 }, [[2, '@stops']]); sc.play('s1', { in: 1 }, [[2, '@starts']]); sc.play('s2', { in: 1 }, [[3, '@error']]); sc.play('s3', { in: 1 }, [[3, '@error']]); sc.play('s4', { in: 1 }, [[3, '@closed']]); sc.play('s5', { in: 1 }, [[3, '@busy']]); sc.play('s6', { in: 1 }, [[4, '@same']]);
  // the head line
  sc.play('h0', {}, [[6, '@name', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[6, '@name', { o: 1 }, 260, -180], [7, '@container', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[7, '@own', { o: 1 }, 260]]);
  sc.play('n0', {}, [[7, '@program', { o: 0 }, 160]]); sc.play('n1', { o: 0 }, [[7, '@program', { o: 1 }, 220, -160]]);
  sc.play('v1', { o: 0 }, [[5, '@fourteen', { o: 1 }, 240]]); sc.play('v2', { o: 0 }, [[5, '@ten', { o: 1 }, 240]]);
  // the plug goes down to the server, finds no hole, and later it goes into its own socket
  sc.play('pl', {}, [[6, '@code', { y: 44 }, 700], [7, '@container', { y: 0 }, 400]]); sc.play('gp', { o: 0 }, [[6, '@name', { o: 1 }, 260], [7, '@container', { o: 0 }, 180]]); sc.play('ut', { o: 0 }, [[6, '@older', { o: 1 }, 260], [7, '@container', { o: 0 }, 180]]);
  sc.play('g0', {}, [[6, '@older', { o: 0 }, 180]]); sc.play('g1', { o: 0 }, [[6, '@older', { o: 1 }, 220], [7, '@python', { o: 0 }, 180]]); sc.play('g2', { o: 0 }, [[7, '@python', { o: 1 }, 260, -160]]);
  sc.play('l0', {}, []); sc.play('l1', { o: 0 }, [[6, '@older', { o: 1 }, 220], [7, '@container', { o: 0 }, 180]]); sc.play('l2', { o: 0 }, [[7, '@python', { o: 1 }, 260, -160]]);
  sc.play('bx', { o: 0 }, [[7, '@box', { o: 1 }, 420]]); sc.play('so', { y: 40, o: 0 }, [[7, '@own', { y: 0, o: 1 }, 460]]); sc.play('tk', { s: .4, o: 0 }, [[7, '@python', { s: 1, o: 1 }, 300, -200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Container'], ['A box for a program, with its', 'own files and its own Python'], { on: 7, wait: '@container+800' }, '@program+700', 104) + t.promise(92, 400, [['Start your first container', '@start'], ['Open a port, read its log', '@open'], ['Stop it, and remove it', '@stop']], 8) };
  };
})();
