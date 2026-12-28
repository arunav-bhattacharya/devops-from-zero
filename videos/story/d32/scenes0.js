/* Step 1, the opening in three parts: Kate in a park with her phone, the page of her three shops, and behind the scene a row of three cinema seats with the numbers 0, 1 and 2.
   Berlin leaves, and the two others move one seat; the bags with the orders stay behind. At the title each seat has a name plate: Berlin goes with its seat, and nobody else moves. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', N = ['Berlin', 'Oslo', 'Rome'];
  var panel = function (B, T) {
    var d = k.pen32 = T.d, G = 152, W = 132, x0 = B.x + (B.w - 2 * G - W) / 2, y = B.y + 150, X = function (i) { return x0 + i * G; }, s = '', PY = B.y + 478;
    s += T.top('h0', '', 'A place for each server') + T.top('h1', '', 'The places moved', T.CLAY) + T.top('h2', '', 'Three to destroy', T.CLAY) + T.top('h3', '', 'Each one has its name', OK);
    [0, 1, 2].forEach(function (i) { s += T.g('st' + i, T.svg(k.seat32(d, X(i), y)), X(i) + 66, y + 110) + T.g('sg' + i, i ? T.svg(k.seat32(d, X(i), y, 1)) : '', X(i) + 66, y + 110); });
    var city = function (id, i, kind, c, sub) { return T.g(id, T.svg(k.sit32(d, X(i), y, kind)) + T.row(X(i) + 22, y + (sub ? 84 : 92), sub ? 28 : 40, N[i], 23, { b: 2, c: c, w: 88, al: 'center' }) + (sub ? T.row(X(i) + 22, y + 110, 26, sub, 21, { c: c, w: 88, al: 'center' }) : ''), X(i) + 66, y + 90); };
    s += city('ca', 0, 'calm') + city('cb', 1, 'calm') + city('cc', 2, 'calm') + city('eb', 1, 'bad', T.CLAY, 'empty') + city('ec', 2, 'bad', T.CLAY, 'empty') + city('gb', 1, 'ok', '#1F5B3E') + city('gc', 2, 'ok', '#1F5B3E');
    [0, 1, 2].forEach(function (i) {
      var bag = function (id, kind, c) { return T.g(id, T.svg(k.bag32(d, X(i), y + 236, kind)) + T.row(X(i) + 20, y + 250, 48, 'orders', 21, { b: 1, c: c, w: 92, al: 'center' }), X(i) + 66, y + 268); };
      s += bag('b' + i, 'calm') + bag('r' + i, 'bad', T.CLAY) + T.g('x' + i, T.svg(T.cross(X(i) + 112, y + 252, 12))) + (i ? bag('o' + i, 'ok', '#1F5B3E') : '');
      s += T.g('n' + i, T.svg(d.box(X(i) + 42, y + 148, 48, 44, 8, '#24345A', 0)) + T.row(X(i) + 42, y + 148, 44, String(i), 32, { b: 2, c: '#fff', w: 48, al: 'center' }), X(i) + 66, y + 170);
      if (i) s += T.g('m' + i, T.svg(d.box(X(i) + 22, y + 148, 88, 44, 8, OK, 0)) + T.row(X(i) + 22, y + 148, 44, N[i], 24, { b: 2, c: '#fff', w: 88, al: 'center' }), X(i) + 66, y + 170) + T.g('t' + i, T.svg(T.tick(X(i) + 118, y + 14, 15)), X(i) + 118, y + 14);
    });
    [0, 1].forEach(function (i) { var a = X(i) + 74, b = X(i + 1) + 58; s += T.g('w' + i, T.svg(d.line('M' + b + ' ' + (y - 8) + 'C' + (b - 14) + ' ' + (y - 40) + ' ' + (a + 14) + ' ' + (y - 40) + ' ' + a + ' ' + (y - 10), '#B24A31', 4) + d.line('M' + (a - 3) + ' ' + (y - 25) + 'l3 15 14-7', '#B24A31', 4))); });
    s += T.g('gh', T.svg(T.dash(X(0) + 8, y, 116, 228, 16)) + T.row(X(0) + 8, y + 72, 40, 'Berlin', 23, { b: 1, c: T.MUT, w: 116, al: 'center' }) + T.row(X(0) + 8, y + 104, 40, 'closed', 21, { c: T.MUT, w: 116, al: 'center' }), X(0) + 66, y + 110);
    // the plan: its last line
    s += T.svg(d.sheet(x0, PY, 2 * G + W, 132, '#fff', 24)) + T.t(x0 + 22, PY + 14, 'The last line of the plan', 21, { c: T.MUT }) + T.g('p0', T.row(x0 + 22, PY + 52, 60, 'In the log of the pipeline', 24, { c: T.MUT }));
    s += T.g('p1', T.t(x0 + 22, PY + 46, '2 to add, 3 to destroy', 34, { b: 2, c: T.CLAY })) + T.g('p2', T.t(x0 + 22, PY + 94, 'Nobody read it', 22, { b: 1, c: T.CLAY })) + T.g('p3', T.t(x0 + 22, PY + 46, '0 to add, 1 to destroy', 34, { b: 2, c: '#1F5B3E' }) + T.t(x0 + 22, PY + 94, 'Only Berlin goes', 22, { b: 1, c: '#1F5B3E' }));
    return s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, L = function (id, i, v, q) { return T.line(id, x, y + 34 + i * 60, w, N[i], v, Object.assign({ h: 52, z: 24 }, q)); };
    return T.t(x, y, 'Your shops', 22, { b: 1 }) + L('a0', 0, 'open', { ok: 1 }) + L('a1', 1, 'open', { ok: 1 }) + L('a2', 2, 'open', { ok: 1 }) + L('z0', 0, 'closed') + L('z1', 1, 'down', { bad: 1 }) + L('z2', 2, 'down', { bad: 1 })
      + T.note('c1', x, y + 224, w, ['A colleague takes', 'Berlin out of the list']) + T.note('c2', x, y + 308, w, ['Alarm: Oslo and Rome', 'do not answer'], 'bad') + T.sum('or', x, y + 392, w, 'Orders of today', 'Gone', { bad: 1, z: 34 });
  };
  sc = k.scr({ id: 'o32', open: 1, pair: 'kate-phone', clean: 1, field: false, app: 'Teashop', tag: 'Kate, on call', body: body, sad: [3, '@down'], ray: [1, '@shop'], three: [4, '@terraform'], off: [7, '@terraform'],
    cue: { want: ['One server goes', [2, '@berlin']], got: ['Three servers go', [3, '@down']] }, panel: panel });
  [0, 1, 2].forEach(function (i) { sc.play('a' + i, {}, [[i ? 3 : 2, i ? '@down' : '@closes', { o: 0 }, 160]]); sc.play('z' + i, { o: 0 }, [[i ? 3 : 2, i ? '@down' : '@closes', { o: 1 }, 220]]); });
  sc.play('c1', { in: 1 }, [[2, '@colleague']]); sc.play('c2', { in: 1 }, [[3, '@reports']]); sc.play('or', { in: 1 }, [[5, '@orders']]);
  sc.play('h0', {}, [[4, '@moved', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[4, '@moved', { o: 1 }, 260, -180], [6, '@three', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[6, '@three', { o: 1 }, 260, -180], [7, '@terraform', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[7, '@name', { o: 1 }, 260]]);
  // the seats and their numbers, then their names
  sc.play('st0', {}, [[7, '@terraform', { o: 0 }, 260]]); sc.play('sg0', { o: 0 }, []); sc.play('n0', {}, [[7, '@terraform', { o: 0 }, 260]]);
  sc.play('st1', {}, [[7, '@name', { o: 0 }, 260]]); sc.play('sg1', { o: 0 }, [[7, '@name', { o: 1 }, 260]]); sc.play('n1', {}, [[7, '@terraform', { o: 0 }, 220]]);
  sc.play('st2', {}, [[5, '@built', { o: .35 }, 260], [7, '@name', { o: 0 }, 260]]); sc.play('sg2', { o: 0 }, [[7, '@name', { o: 1 }, 260]]); sc.play('n2', {}, [[5, '@built', { o: .35 }, 260], [7, '@terraform', { o: 0 }, 220]]);
  [1, 2].forEach(function (i) { sc.play('m' + i, { o: 0 }, [[7, '@name', { o: 1 }, 260, -120]]); sc.play('t' + i, { s: .4, o: 0 }, [[7, '@number', { s: 1, o: 1 }, 300]]); sc.play('o' + i, { o: 0 }, [[7, '@name', { o: 1 }, 260]]); });
  // the servers: one goes, two move; then they are empty
  sc.play('ca', {}, [[4, '@moved', { y: -60, o: 0 }, 300, 260]]); sc.play('cb', {}, [[4, '@moved', { x: -152 }, 560], [5, '@built', { x: -152, o: 0 }, 160]]); sc.play('cc', {}, [[4, '@moved', { x: -152 }, 560, -200], [5, '@built', { x: -152, o: 0 }, 160]]);
  sc.play('eb', { x: -152, o: 0 }, [[5, '@built', { x: -152, o: 1 }, 240, -100], [7, '@terraform', { x: -152, o: 0 }, 220]]); sc.play('ec', { x: -152, o: 0 }, [[5, '@built', { x: -152, o: 1 }, 240, -100], [7, '@terraform', { x: -152, o: 0 }, 220]]);
  sc.play('gb', { o: 0 }, [[7, '@name', { o: 1 }, 300]]); sc.play('gc', { o: 0 }, [[7, '@name', { o: 1 }, 300]]);
  [0, 1].forEach(function (i) { sc.play('w' + i, { o: 0 }, [[4, '@moved', { o: 1 }, 260, -200], [7, '@terraform', { o: 0 }, 180]]); });
  // the orders stay behind and are lost
  [0, 1, 2].forEach(function (i) { sc.play('b' + i, {}, [[5, '@orders', { o: 0 }, 160]]); sc.play('r' + i, { o: 0 }, [[5, '@orders', { o: 1 }, 200], [7, '@terraform', { o: 0 }, 220]]); sc.play('x' + i, { o: 0 }, [[5, '@gone', { o: 1 }, 200], [7, '@terraform', { o: 0 }, 220]]); });
  sc.play('gh', { o: 0 }, [[7, '@name', { o: 1 }, 260]]);
  sc.play('p0', {}, [[6, '@three', { o: 0 }, 160]]); sc.play('p1', { o: 0 }, [[6, '@three', { o: 1 }, 260, -120], [7, '@terraform', { o: 0 }, 200]]); sc.play('p2', { o: 0 }, [[6, '@nobody', { o: 1 }, 240], [7, '@terraform', { o: 0 }, 200]]); sc.play('p3', { o: 0 }, [[7, '@number', { o: 1 }, 280]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Names,', 'not numbers'], ['Terraform gives each copy a name', 'in place of a number'], { on: 7, wait: '@terraform+800' }, '@name+500', 78) + t.promise(92, 400, [['Use variables', '@variables'], ['Try expressions', '@try'], ['Make copies that keep their names', '@copies']], 8) };
  };
})();
