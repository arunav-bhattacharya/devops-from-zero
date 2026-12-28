/* Step 1, the opening in three parts: Carl in his armchair in the evening, the page of his bank account on the phone with two equal payments, and behind the scene a diary: the log of the shop. The pages before version 1.5 are torn out.
   At the title the pages are back as copies from one store, in green, and the two payments are marked. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, c = d.c, x = B.x + 2, y = B.y + 96, W = 448, H = 392, P = [x + 14, y + 56, 206, H - 72], Q = [x + 228, y + 56, 206, H - 72], SH = y + H + 34;
    var rules = function (p) { return d.many(8, function (q) { return d.line('M' + (p[0] + 12) + ' ' + (p[1] + 72 + q * 32) + 'h' + (p[2] - 24), '#D5DFEF', 1.1); }); };
    var row = function (p, i, a, s, o) { return T.t(p[0] + 14, p[1] + 48 + i * 32, a, 20.5, { c: T.MUT }) + T.t(p[0] + 14, p[1] + 48 + (i + 1) * 32, s, 22, Object.assign({ b: 1 }, o)); };
    var page = function (p, fill, st) { return d.box(p[0], p[1], p[2], p[3], 4, fill, st ? 2.6 : 1.4, st) + rules(p); };
    var day = function (p) { return T.t(p[0] + 14, p[1] + 9, '28 December', 21, { b: 2 }); };
    var left = function (p) { return day(p) + row(p, 0, '20:14', 'order 4711') + row(p, 2.4, '20:14', 'payment taken'); };
    var torn = 'M' + (P[0] + 206) + ' ' + P[1] + 'v' + P[3] + 'h-30' + d.many(16, function (q) { return 'l' + [9, -13, 7, -6][q % 4] + ' -20'; }) + 'Z';
    var mark = function (id, p, i) { return T.g(id, T.svg(d.box(p[0] + 7, p[1] + 45 + i * 32, p[2] - 14, 38, 7, c.green, 2, OK)) + T.t(p[0] + 14, p[1] + 48 + i * 32, 'payment taken', 22, { b: 2, c: '#1F5B3E' })); };
    return T.top('h0', '', 'The log of the shop') + T.top('h1', '', 'The log is deleted', T.CLAY) + T.top('h2', '', 'The reason is lost', T.CLAY) + T.top('h3', '', 'Each line is still there', OK)
      + T.svg(d.box(x, y, W, H, 10, c.deep, 1.8) + d.box(P[0] - 5, P[1] + 5, 436, H - 72, 4, c.mid, 1.2) + d.box(P[0], P[1], 206, H - 72, 4, '#E9EEF7', 1.2)) + T.row(x + 18, y + 4, 48, 'Log of Train Tickets', 24, { b: 2, c: '#fff' })
      + T.svg(page(Q, '#fff')) + day(Q) + T.g('r1', row(Q, 0, '20:15', 'version 1.5 starts')) + T.g('r2', row(Q, 2.4, '20:15', 'payment taken'))
      + T.g('tn', T.svg(d.shape(torn, c.clay, 2.2, c.red))) + T.g('q', T.svg(T.dash(P[0] + 10, P[1] + 96, 150, 96, 10, '#C4573F')) + T.t(P[0] + 10, P[1] + 114, 'First<br>payment: ?', 23, { b: 2, c: T.CLAY, w: 150, al: 'center' }))
      + T.g('lp', T.svg(page(P, '#fff')) + left(P))
      + T.svg(d.line('M' + (x + W / 2 - 3) + ' ' + (y + 54) + 'V' + (y + H - 14), c.ink, 2.4) + d.many(7, function (q) { return d.box(x + W / 2 - 13, y + 78 + q * 46, 20, 9, 4.5, '#fff', 1.4); }))
      // the store below: a shelf with copies
      + T.g('sh', T.svg(d.box(x, SH + 78, W, 14, 3, c.ok, 1.4) + d.box(x + 18, SH + 92, 12, 14, 0, c.mid, 1.2) + d.box(x + W - 30, SH + 92, 12, 14, 0, c.mid, 1.2) + d.many(10, function (q) { return d.box(x + 232 + q * 21, SH + 14, 15, 64, 2, q === 4 ? c.ok : c.green, 1.3); })) + T.t(x + 6, SH + 16, 'One store', 27, { b: 2, c: '#1F5B3E' }) + T.t(x + 6, SH + 48, 'outside the containers', 20.5, { c: T.MUT }))
      + T.g('cp', T.svg(page(P, '#F4FBF7', OK)) + left(P)) + mark('m1', P, 3.4) + mark('m2', Q, 3.4) + T.g('tk', T.svg(T.tick(P[0] + 184, P[1] + 22, 14)), P[0] + 184, P[1] + 22);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w;
    return T.t(x, y, 'Your account', 25, { b: 2 }) + T.t(x, y + 42, '28 December', 21, { b: 1, c: T.MUT }) + T.line('p1', x, y + 76, w, 'Train Tickets', '−€48', { h: 54 }) + T.line('p2', x, y + 140, w, 'Train Tickets', '−€48', { bad: 1, h: 54 }) + T.sum('su', x, y + 212, w, 'Paid for one ticket', '€96', { bad: 1 })
      + T.note('ml', x, y + 326, w, ['Message sent to', 'Train Tickets']) + T.line('bk', x, y + 412, w, 'Train Tickets', '+€48', { ok: 1, h: 54 });
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu2-lamp', clean: 1, tag: 'Carl, customer', app: 'My bank', field: false, sad: [1, '@two'], three: [4, '@evening'], off: [7, '@cure'], ray: [1, '@bank'],
    cue: { want: ['Reason in the log', [3, '@see']], got: ['Log is deleted', [4, '@deleted']] }, panel: panel, body: body });
  sc.play('p1', { in: 1 }, [[1, '@bought']]); sc.play('p2', { in: 1 }, [[1, '@two']]); sc.play('su', { in: 1 }, [[2, '@again']]); sc.play('ml', { in: 1 }, [[3, '@writes']]); sc.play('bk', { in: 1 }, [[6, '@back']]);
  [[null, [4, '@deleted']], [[4, '@deleted'], [6, '@reason']], [[6, '@reason'], [7, '@cure']], [[7, '@keep'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  sc.play('r1', {}, []); sc.play('r2', { o: 0 }, [[5, '@lines', { o: 1 }, 300]]);
  sc.play('tn', { o: 0 }, [[4, '@deleted', { o: 1 }, 60], [7, '@keep', { o: 0 }, 160]]); sc.play('lp', {}, [[4, '@deleted', { x: -40, y: 210, o: 0 }, 760]]);
  sc.play('q', { o: 0 }, [[6, '@reason', { o: 1 }, 280], [7, '@cure', { o: 0 }, 160]]);
  sc.play('sh', { o: 0 }, [[7, '@cure', { o: 1 }, 300, -500]]); sc.play('cp', { y: 330, o: 0 }, [[7, '@logs', { o: 1 }, 100], [7, '@logs', { y: 0 }, 760, -100]]); sc.play('tk', { s: .4, o: 0 }, [[7, '@outside', { s: 1, o: 1 }, 280]]);
  sc.play('m1', { o: 0 }, [[8, '@double', { o: 1 }, 260]]); sc.play('m2', { o: 0 }, [[8, '@double', { o: 1 }, 260, -300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html.replace('>9:41<', '>21:40<') + t.name(84, 86, ['All logs', 'in one place'], ['A store that stands outside', 'of the containers'], { on: 7, wait: '@cure+800' }, '@place', 78) + t.promise(92, 400, [['Send each line to one store', '@send'], ['Search in Elasticsearch', '@elasticsearch'], ['Find the double payment', '@find']], 8) };
  };
})();
