/* Step 1, the opening: Olivia in the office, her editor with a terminal below it, then the orders of the weekend. Behind the scene a safe with two keyholes: one key is turned, the second keyhole is empty, and the door is open all the same.
   At the title both keys are turned, and the paper has the right line. */
(function () {
  var k = KIT, S = k.S, t = k.studio, F = k.D.safe, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y + 112, W = 149, nm = function (id, i, s, c) { return T.g(id, T.row(x + 24 + i * 149, y + 394, 40, s, 25, { b: 2, c: c, w: W, al: 'center' })); };
    var pp = function (id, st, v, c) { return T.g(id, T.svg(F.paper(d, x, y, st)) + T.row(x + 60, y + 112, 44, T.mono('DISCOUNT = ' + v), 23, { b: 2, c: c, w: 236, al: 'center' })); };
    return T.top('h0', '', 'The way into main') + T.top('h1', '', 'No second person', T.CLAY) + T.top('h2', '', 'Two keys for main', OK)
      + T.svg(F.body(d, x, y) + F.open(d, x, y)) + T.row(x + 36, y + 48, 36, 'main', 25, { b: 2, w: 273, al: 'center' })
      + pp('p0', '', '0.5', '#24345A') + pp('p1', 'bad', '0.5', T.CLAY) + pp('p2', 'ok', '0.05', '#1F5B3E')
      + T.svg(F.lock(d, x, y, 0, 'key')) + T.g('a1', T.svg(F.lock(d, x, y, 0, 'ok'))) + T.svg(F.lock(d, x, y, 1, 'none')) + T.g('b1', T.svg(F.lock(d, x, y, 1, 'bad'))) + T.g('b2', T.svg(F.lock(d, x, y, 1, 'ok')))
      + nm('n0', 0, 'Olivia', '#24345A') + nm('n1', 0, 'author', OK) + nm('m1', 1, 'nobody', T.CLAY) + nm('m2', 1, 'reviewer', OK);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, D = T.dark, s = '', m = function (id, i, v, o) { return T.cmd(id, x, y + i * 34, v, o); };
    s += T.ttl('w0', b, 'prices.py', { dark: 1 }) + T.ttl('w1', b, 'Orders', { dark: 1 });
    s += T.g('ed', T.ed('e1', x, y + 42, 7, 'def to_pay(price):')) + T.ed('d0', x, y, 4, 'DISCOUNT = 0', { w: w }) + T.ed('d1', x, y, 4, 'DISCOUNT = <span style="color:#7FD0DA">0.5</span>', { hot: 1, w: w + 8 }) + T.ed('d2', x, y, 4, 'DISCOUNT = <span style="color:#F4B3A3">0.5</span>', { bad: 1, w: w + 8 });
    s += T.g('tl', T.svg('<path d="M' + (x - 14) + ' ' + (y + 118) + 'H' + (x + w + 14) + '" stroke="#46536E" stroke-width="1.6"/>') + T.t(x, y + 130, 'Terminal', 20.5, { c: '#A9B0BD' }));
    s += m('g0', 5.1, 'git push', { b: 1, c: '#fff' }) + m('g1', 6.1, 'd223b05..eda6352') + m('g2', 7.1, 'main -> main');
    s += T.card2('n180', x, y, w, 'This weekend', '180 orders', 'bad') + [0, 1, 2].map(function (i) { return T.card2('o' + i, x, y + 90 + i * 88, w, 'Book €20.00', 'paid €10.00', ''); }).join('');
    s += T.did('ok1', x, y + 366, 'Test: OK', { ok: 1 }) + T.did('ok2', x, y + 402, 'No error', { ok: 1 });
    return s;
  };
  sc = k.scr({ id: 'p1', open: 1, pair: 'olivia-office', clean: 1, dark: 1, tag: 'Olivia, developer', title: ' ', sad: [4, '@half'], three: [3, '@line'], off: [7, '@pull'], ray: [1, '@change'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 580,
    cue: { want: ['5 percent off', [1, '@five']], got: ['50 percent off', [3, '@fifty']] }, panel: panel, body: body });
  var one = function (id, on, off) { sc.play(id, on ? { o: 0 } : {}, (on ? [[on[0], on[1], { o: 1 }, 240, on[2] || 0]] : []).concat(off ? [[off[0], off[1], { o: 0 }, 180, off[2] || 0]] : [])); }, W4 = [4, '@weekend', 160];
  one('w0', 0, W4); one('w1', [4, '@weekend', -60]); one('ed', 0, W4); one('d0', 0, [1, '@one', 60]);
  sc.play('d1', { o: 0 }, [[1, '@one', { o: 1 }, 240], [3, '@fifty', { o: 0 }, 160]]); sc.play('d2', { o: 0 }, [[3, '@fifty', { o: 1 }, 200], [4, '@weekend', { o: 0 }, 180, 160]]);
  one('tl', 0, W4); one('g0', [2, '@directly'], W4); one('g1', [2, '@main'], W4); one('g2', [2, '@main', -200], W4);
  one('n180', [4, '@orders']); one('o0', [4, '@half']); one('o1', [4, '@half', -160]); one('o2', [4, '@half', -320]); one('ok2', [5, '@error']); one('ok1', [5, '@test']);
  one('h0', 0, [6, '@second', 180]); one('h1', [6, '@second', -80], [7, '@pull', 100]); one('h2', [7, '@second', -100]);
  one('p0', 0, [6, '@looked', 60]); one('p1', [6, '@looked'], [7, '@pull', 60]); one('p2', [7, '@second']); one('a1', [7, '@second']); one('n0', 0, [7, '@second', 160]); one('n1', [7, '@second', -60]);
  sc.play('b1', { o: 0 }, [[6, '@second', { o: 1 }, 240], [7, '@pull', { o: 0 }, 180, 60]]); one('b2', [7, '@second']); sc.play('m1', { o: 0 }, [[6, '@second', { o: 1 }, 240], [7, '@pull', { o: 0 }, 180, 60]]); one('m2', [7, '@second', -60]);
  S[1] = function () { return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Pull requests', 'and code review'], ['A second person looks', 'before a change goes into main'], { on: 7, wait: '@pull+800' }, '@second+700', 72) + t.promise(92, 392, [['Open a pull request', '@open'], ['Give a useful review', '@review'], ['Mark a version', '@mark']], 8) }; };
})();
