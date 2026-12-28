/* Step 1, the opening in three parts: Edith in her armchair, the page of City Power on her phone, and behind the scene the identity card of the server in the hand of nginx, with a drawer below it.
   The card in the hand ended last night, the new one lies in the closed drawer. At the title the new card, in green, stands in the hand of nginx: it is a copy, and the file stays in the drawer. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 90, cy = y + 74, ch = 248, dy = cy + ch + 28, dh = 108;
    var photo = function (px, py, pw, ph) { var g = ph / 3.5; return T.box(px, py, pw, ph, 6, d.c.pale, 1.4) + d.many(3, function (q) { var yy = py + ph * .1 + q * g * .96; return T.box(px + pw * .14, yy, pw * .72, g * .78, 4, d.c.mid, 1.4) + d.line('M' + (px + pw * .26) + ' ' + (yy + g * .39) + 'h' + pw * .26, 0, 2.4) + d.disc(px + pw * .72, yy + g * .39, pw * .045, OK, 0); }); };
    var row = function (yy, a, s, z, c) { return T.t(x + 150, yy, a, 21, { c: T.MUT }) + T.t(x + 150, yy + 25, s, z, { b: 2, c: c }); };
    var card = function (id, date, head, c) { return T.g(id, T.svg(T.box(x + 8, cy, w - 16, ch, 14, '#fff', 1.8) + d.shape('M' + (x + 9) + ' ' + (cy + 46) + 'v-32a13 13 0 0 1 13-13h' + (w - 44) + 'a13 13 0 0 1 13 13v32z', head, 0) + d.line('M' + (x + 8) + ' ' + (cy + 46) + 'h' + (w - 16), 0, 1.4) + photo(x + 28, cy + 66, 102, 160)) + T.row(x + 28, cy + 1, 45, 'Certificate', 23, { b: 1 }) + row(cy + 56, 'Name', 'pay.citypower.example', 24) + row(cy + 120, 'Valid until', date, 32, c), x + w / 2, cy + ch / 2); };
    // the drawer: the hollow, the small card in it, and the front that closes it
    var small = T.g('sm', T.svg(T.box(x + 60, dy + 6, w - 120, 96, 9, '#fff', 1.6) + d.shape('M' + (x + 61) + ' ' + (dy + 20) + 'v-5a8 8 0 0 1 8-8h' + (w - 138) + 'a8 8 0 0 1 8 8v5z', d.c.green, 0) + photo(x + 74, dy + 26, 40, 40)) + T.t(x + 128, dy + 20, 'Valid until', 21, { c: T.MUT }) + T.t(x + 128, dy + 43, '29 January', 25, { b: 2, c: OK }), x + w / 2, dy + 60);
    return T.top('h0', '', 'The certificate') + T.top('h1', '', 'It ended last night', T.CLAY) + T.top('h2', '', 'Never loaded', T.CLAY) + T.top('h3', '', 'The new one is loaded', OK)
      // nginx holds the card with two clips
      + T.svg(T.box(x, y, w, 56, 10, d.c.deep, 1.8) + d.many(5, function (q) { return d.disc(x + w - 26 - q * 18, y + 28, 4, '#8FB0E6', 0); })) + T.row(x + 22, y, 56, 'nginx, the web server', 24, { b: 1, c: '#fff' })
      + T.g('ds', T.svg(T.dash(x + 8, cy, w - 16, ch, 14)))
      + card('ca', '30 November', d.c.blue, T.INK) + card('cb', '30 November', d.c.clay, T.CLAY) + card('cc', '29 January', d.c.green, OK)
      + T.svg([x + 92, x + w - 92].map(function (q) { return T.box(q - 13, y + 48, 26, 38, 4, d.c.mid, 1.6) + d.line('M' + (q - 6) + ' ' + (y + 78) + 'h12', 0, 1.6); }).join(''))
      + T.g('st', T.svg(T.box(x + 150, cy + 196, 236, 42, 6, '#fff', 3.2, '#B24A31')) + T.row(x + 150, cy + 196, 42, 'ended last night', 25, { b: 2, c: '#B24A31', w: 236, al: 'center' }), x + 268, cy + 217)
      + T.g('tk', T.svg(T.tick(x + w - 46, cy + 164, 19)), x + w - 46, cy + 164)
      // the drawer
      + T.svg(T.box(x + 20, dy - 12, w - 40, B.y + 632 - dy + 12, 8, d.c.mid, 1.8) + T.box(x + 38, dy, w - 76, dh, 4, '#33446B', 1.4)) + small
      + T.g('fr', T.svg(T.box(x + 28, dy + 78, w - 56, dh + 2, 7, d.c.blue, 1.8) + T.box(x + w / 2 - 38, dy + 146, 76, 13, 6.5, '#fff', 1.5)) + T.row(x + 48, dy + 90, 46, 'The disk', 22, { b: 1 }) + T.g('ck', T.svg(T.tick(x + w - 150, dy + 113, 12)) + T.row(x + w - 130, dy + 90, 46, 'checked', 22, { b: 1, c: OK })));
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, red = '#B3261E';
    return T.g('bl', T.sum('bs', x, y + 4, w, 'Bill for November', '64.20') + T.line('b1', x, y + 118, w, 'Pay from', 'Bank') + T.btn('bp', x, y + 188, w, 'Pay'))
      + T.g('rd', T.svg('<path d="M' + (x + 32) + ' ' + (y + 12) + 'l30 52h-60z" fill="' + red + '" stroke="' + red + '" stroke-width="6" stroke-linejoin="round"/><path d="M' + (x + 32) + ' ' + (y + 30) + 'v16" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="' + (x + 32) + '" cy="' + (y + 56) + '" r="3" fill="#fff"/>')
        + T.t(x, y + 88, 'Your connection<br>is not private', 26, { b: 2 }) + T.t(x, y + 166, 'Attackers might be<br>trying to steal your<br>information from<br>pay.citypower.example', 21, { c: T.MUT, lh: 1.28 }) + T.btn('bk', x, y + 292, w, 'Back to safety'));
  };
  sc = k.scr({ id: 'e1', open: 1, pair: 'cu5-window', clean: 1, tag: 'Edith, customer', app: 'City Power', icon: function (x, y) { return k.known.sign('citypower', x, y, 20, '#24345A'); }, field: false, sad: [2, '@not'], three: [4, '@certificate'], off: [7, '@certificate'], ray: [1, '@edith'],
    cue: { want: ['Bill paid', [1, '@pay']], got: ['Connection not private', [3, '@not']] }, panel: panel, body: body });
  sc.play('bl', {}, [[2, '@red', { o: 0 }, 140]]); sc.play('rd', { o: 0 }, [[2, '@red', { o: 1 }, 200, -60]]);
  // the head line of the panel: neutral, wrong, green
  [[null, [4, '@ended']], [[4, '@ended'], [5, '@server']], [[5, '@never'], [7, '@certificate']], [[7, '@identity'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  sc.play('ds', {}, []);
  sc.play('ca', {}, [[4, '@ended', { o: 0 }, 160, -160]]); sc.play('cb', { o: 0 }, [[4, '@ended', { o: 1 }, 160], [7, '@certificate', { o: 0 }, 240, -200]]); sc.play('st', { s: 1.25, o: 0 }, [[4, '@last', { s: 1, o: 1 }, 240], [7, '@certificate', { o: 0 }, 160, -200]]);
  sc.play('sm', { y: -40, o: 0 }, [[5, '@new', { y: 0, o: 1 }, 420], [5, '@never', { o: 0 }, 60, -460], [7, '@certificate', { o: 1 }, 200]]);
  sc.play('fr', { y: 0 }, [[5, '@never', { y: -79 }, 480], [7, '@certificate', { y: 0 }, 420, -420]]); sc.play('ck', { o: 0 }, [[6, '@good', { o: 1 }, 260], [7, '@certificate', { o: 0 }, 160]]);
  sc.play('cc', { y: 60, o: 0 }, [[7, '@identity', { y: 0, o: 1 }, 460, -300]]); sc.play('tk', { s: .4, o: 0 }, [[7, '@server', { s: 1, o: 1 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html.split('>9:41<').join('>7:45<') + t.name(84, 86, ['HTTPS'], ['A certificate is the identity', 'card of your server'], { on: 7, wait: '@certificate+800' }, '@identity+500', 104) + t.promise(92, 400, [['Read a certificate', '@read'], ['Renew it', '@renew'], ['One server, two copies', '@put']], 8) };
  };
})();
