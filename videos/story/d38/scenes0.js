/* Step 1, the opening in three parts: Sam at his kitchen table at night, the pager app on his phone, and behind the scene a rack with two servers. The shop is a block in the upper server. The server dies, and the free place in the
   lower one stays empty until Sam starts the shop by hand. The top slot of the rack is empty too: nobody compares the plan with the facts. At the title Kubernetes fills this slot, and the shop stands in the lower server, in green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x + 6, w = B.w - 12, y = B.y + 92, h = 530, ix = x + 30, iw = w - 60, U = [y + 14, y + 118, y + 322], H = [94, 194, 194];
    // a post of the rack with its square holes
    var post = function (px) { return T.box(px, y, 26, h, 3, d.c.mid, 1.6) + d.many(20, function (q) { return T.box(px + 9, y + 14 + q * 26, 8, 8, 1.5, '#fff', 1); }); };
    var screws = function (sy, sh) { return [[ix + 11, sy + 12], [ix + iw - 11, sy + 12], [ix + 11, sy + sh - 12], [ix + iw - 11, sy + sh - 12]].map(function (q) { return d.disc(q[0], q[1], 4.2, '#fff', 1.2) + d.line('M' + (q[0] - 2.4) + ' ' + (q[1] - 2.4) + 'l4.8 4.8', 0, 1.1); }).join(''); };
    // a server from the front: name, lights, air holes, and one place for a program
    var led = function (i, c) { return d.disc(ix + iw - 38, U[i] + 27, 7, c, 1.2); };
    var srv = function (i, fill) { var sy = U[i]; return T.box(ix, sy, iw, H[i], 6, fill, 1.6) + screws(sy, H[i]) + d.many(9, function (q) { return d.line('M' + (ix + 168 + q * 13) + ' ' + (sy + 17) + 'v20', '#8EA3C6', 2.6); }); };
    var place = function (i) { return [ix + 26, U[i] + 56, iw - 52, 112]; }, P1 = place(1), P2 = place(2);
    var shop = function (id, p, fill, c) { return T.g(id, T.svg(T.box(p[0], p[1], p[2], p[3], 8, fill, 1.5) + k.known.sign('bookshop', p[0] + 66, p[1] + p[3] / 2, 52, c)) + T.row(p[0] + 116, p[1], p[3], 'Bookshop', 30, { b: 2, c: c }), p[0] + p[2] / 2, p[1] + p[3] / 2); };
    var name = function (i, s) { return T.row(ix + 28, U[i] + 10, 34, s, 23, { b: 1 }); };
    return T.top('h0', '', 'Two servers in a rack') + T.top('h1', '', 'web-1 is dead', T.CLAY) + T.top('h2', '', 'Nothing starts the shop', T.CLAY) + T.top('h3', '', 'Started by hand') + T.top('h4', '', 'One command, one time') + T.top('h5', '', 'Plan and facts agree')
      + T.svg(T.box(x + 14, y + h, 54, 10, 2, d.c.ink, 0) + T.box(x + w - 68, y + h, 54, 10, 2, d.c.ink, 0) + T.box(x, y, w, h, 4, d.c.pale, 1.8) + post(x) + post(x + w - 26))
      // the top slot: empty, then the unit of Kubernetes
      + T.svg(T.box(ix, U[0], iw, H[0], 6, '#fff', 1.2, '#8EA3C6')) + T.g('sl', T.svg(T.dash(ix + 8, U[0] + 8, iw - 16, H[0] - 16, 6))) + T.g('sl1', T.row(ix, U[0], H[0], 'Empty slot', 22, { c: T.MUT, w: iw, al: 'center' })) + T.g('sl2', T.svg(T.cross(ix + 54, U[0] + H[0] / 2, 13)) + T.row(ix + 78, U[0], H[0], 'Nothing checks', 26, { b: 2, c: T.CLAY }))
      + T.g('ku', T.svg(T.box(ix, U[0], iw, H[0], 6, d.c.deep, 1.6) + screws(U[0], H[0]) + k.known.sign('cluster', ix + 58, U[0] + H[0] / 2, 54, '#FFFFFF')) + T.t(ix + 104, U[0] + 14, 'Plan: the shop runs', 22, { c: '#fff', b: 1 }) + T.t(ix + 104, U[0] + 50, 'Now: the shop runs', 22, { c: '#CFE8DF', b: 1 }) + T.g('kt', T.svg(T.tick(ix + iw - 42, U[0] + 62, 13, '#3C9A6B')), ix + iw - 42, U[0] + 62), ix + iw / 2, U[0] + H[0] / 2)
      // web-1
      + T.svg(srv(1, d.c.blue)) + '<div class="a" id="' + T.id('r1') + '" style="inset:0">' + T.svg(srv(1, d.c.clay)) + '</div><div class="a" id="' + T.id('g1') + '" style="inset:0">' + T.svg(srv(1, '#E3E8F1')) + '</div>' + name(1, 'web-1') + T.svg(led(1, '#5DB974')) + T.g('l1', T.svg(led(1, d.c.red))) + T.g('l2', T.svg(led(1, '#AEB9CC'))) + T.svg(T.dash(P1[0], P1[1], P1[2], P1[3], 8)) + shop('s1', P1, d.c.deep, '#fff') + T.g('dx', T.svg(T.cross(P1[0] + 62, P1[1] + P1[3] / 2, 17)) + T.row(P1[0] + 94, P1[1], P1[3], 'Shop is gone', 28, { b: 2, c: T.CLAY })) + T.g('dg', T.row(P1[0], P1[1], P1[3], 'Off', 26, { b: 1, c: T.MUT, w: P1[2], al: 'center' }))
      // web-2
      + T.svg(srv(2, d.c.blue)) + name(2, 'web-2') + T.svg(led(2, '#5DB974')) + T.svg(T.dash(P2[0], P2[1], P2[2], P2[3], 8)) + T.g('fr', T.row(P2[0], P2[1], P2[3], 'Free', 26, { c: T.MUT, b: 1, w: P2[2], al: 'center' }))
      + shop('s2', P2, d.c.deep, '#fff') + T.g('s3', T.svg(T.box(P2[0], P2[1], P2[2], P2[3], 8, d.c.green, 1.5) + k.known.sign('bookshop', P2[0] + 66, P2[1] + P2[3] / 2, 52) + T.tick(P2[0] + P2[2] - 40, P2[1] + P2[3] / 2, 16)) + T.row(P2[0] + 116, P2[1], P2[3], 'Bookshop', 30, { b: 2 }), P2[0] + P2[2] / 2, P2[1] + P2[3] / 2);
  };
  // the pager app: the state of the shop and of the two servers, the alarm, and the bill of the night
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, clock = function (id, s) { return T.g(id, T.t(x + 4, y - 107, s, 20, { b: 1, c: T.MUT })); };
    return clock('c0', '21:40') + clock('c1', '3:07') + clock('c2', '3:47')
      + T.line('a0', x, y, w, 'Bookshop', 'Open', { ok: 1 }) + T.line('a1', x, y, w, 'Bookshop', 'Closed', { bad: 1 }) + T.line('a2', x, y, w, 'Bookshop', 'Open', { ok: 1 }) + T.line('b0', x, y + 56, w, 'web-1', 'Works', { ok: 1 }) + T.line('b1', x, y + 56, w, 'web-1', 'Dead', { bad: 1 }) + T.line('c', x, y + 112, w, 'web-2', 'Free') + T.line('d', x, y + 112, w, 'web-2', 'Bookshop', { ok: 1 })
      + T.note('al', x, y + 178, w, ['Alarm, 3:07', 'web-1: no reply'], 'bad') + T.sum('su', x, y + 270, w, 'The shop was closed', '40 min', { bad: 1 });
  };
  sc = k.scr({ id: 'k1', open: 1, pair: 'sam-kitchen', clean: 1, tag: 'Sam, engineer', app: 'Pager', icon: function (x, y) { return '<path d="M' + (x - 8) + ' ' + (y + 5) + 'c3-2 2.500-6 2.500-9a5.500 5.500 0 0 1 11 0c0 3-.5 7 2.500 9zM' + (x - 2.5) + ' ' + (y + 8) + 'a2.600 2.600 0 0 0 5 0" fill="#fff" stroke="#24345A" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>'; }, field: false, sad: [2, '@wakes'], three: [2, '@alarm'], off: [6, '@kubernetes'], ray: [1, '@evening'], cue: { want: ['The shop stays open', [2, '@shop']], got: ['Closed for 40 minutes', [4, '@forty']] }, panel: panel, body: body });
  // the phone
  sc.play('c0', {}, [[2, '@three', { o: 0 }, 140]]); sc.play('c1', { o: 0 }, [[2, '@three', { o: 1 }, 200, -160], [4, '@hand', { o: 0 }, 140]]); sc.play('c2', { o: 0 }, [[4, '@hand', { o: 1 }, 200, -160]]);
  sc.play('a0', { in: 1 }, [[1, '@online'], [2, '@shop', { o: 0 }, 160]]); sc.play('a0v', { o: 0 }, [[1, '@well', { o: 1 }, 240]]); sc.play('b0', { in: 1 }, [[1, '@server'], [2, '@dead', { o: 0 }, 160]]);
  sc.play('b1', { o: 0 }, [[2, '@dead', { o: 1 }, 220, -170]]); sc.play('a1', { o: 0 }, [[2, '@shop', { o: 1 }, 220, -170], [4, '@hand', { o: 0 }, 160]]); sc.play('a2', { o: 0 }, [[4, '@hand', { o: 1 }, 220, -170]]); sc.play('al', { in: 1 }, [[2, '@alarm']]); sc.play('c', { in: 1 }, [[3, '@second'], [4, '@hand', { o: 0 }, 160]]); sc.play('d', { o: 0 }, [[4, '@hand', { o: 1 }, 220, -170]]); sc.play('su', { in: 1 }, [[4, '@forty']]);
  // the head line of the panel
  [[null, [2, '@dead']], [[2, '@dead'], [3, '@nothing']], [[3, '@nothing'], [4, '@hand']], [[4, '@hand'], [5, '@one']], [[5, '@one'], [6, '@keeps']], [[6, '@keeps'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  // web-1 dies, and the shop in it goes out
  sc.fade('r1', 0, [[2, '@dead', 1, 260, -200], [6, '@kubernetes', 0, 200]]); sc.fade('g1', 0, [[6, '@kubernetes', 1, 260]]); sc.play('l1', { o: 0 }, [[2, '@dead', { o: 1 }, 160, -200], [6, '@kubernetes', { o: 0 }, 160]]); sc.play('l2', { o: 0 }, [[6, '@kubernetes', { o: 1 }, 200]]);
  sc.play('s1', {}, [[2, '@shop', { o: 0 }, 320, -100]]); sc.play('dx', { o: 0 }, [[2, '@shop', { o: 1 }, 260, -400], [6, '@kubernetes', { o: 0 }, 160]]); sc.play('dg', { o: 0 }, [[6, '@kubernetes', { o: 1 }, 240, -160]]);
  // the free place, then the shop by hand
  sc.play('fr', {}, [[3, '@free', { s: 1 }, 10], [4, '@hand', { o: 0 }, 160]]); sc.play('s2', { y: -40, o: 0 }, [[4, '@hand', { y: 0, o: 1 }, 420, -120], [6, '@keeps', { o: 0 }, 200]]); sc.play('s3', { o: 0 }, [[6, '@keeps', { o: 1 }, 320]]);
  // the empty slot on top: nothing compares. Then Kubernetes stands there
  sc.play('sl', {}, [[6, '@write', { o: 0 }, 160]]); sc.play('sl1', {}, [[5, '@nothing', { o: 0 }, 160]]); sc.play('sl2', { o: 0 }, [[5, '@nothing', { o: 1 }, 260, -160], [6, '@kubernetes', { o: 0 }, 160]]);
  sc.play('ku', { x: 60, o: 0 }, [[6, '@write', { x: 0, o: 1 }, 460]]); sc.play('kt', { s: .4, o: 0 }, [[6, '@true', { s: 1, o: 1 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html.replace('>9:41<', '><') + t.name(84, 86, ['Kubernetes'], ['You write what must run,', 'and it keeps this true'], { on: 6, wait: '@kubernetes+300' }, '@write', 96) + t.promise(92, 400, [['How its loop works', '@loop'], ['Which parts it has', '@parts'], ['When you need it', '@need']], 7) };
  };
})();
