/* Step 1, the opening: Tom at home with the chat of his shop on the laptop, and behind the scene a vending machine for answers. Its one lamp stays green while the clock, the price and the box in the tray get red.
   At the title the same machine has three gauges, and in the tray lies the right answer. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = k.h72, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y + 100, W = function (what) { return (H.machT[what] || []).map(function (q) { return T.row(x + q[0], y + q[1], q[2], q[4], q[5], { b: 2, c: d.c[q[6]], w: q[3], al: what === 'lamp' ? '' : 'center' }); }).join(''); };
    var F = function (id, what) { return T.g(id, T.svg(H.mach(d, x, y, what)) + W(what)); };
    return T.top('h0', '', 'A machine for answers') + T.top('h1', '', 'The lamp is green') + T.top('h2', '', 'Three gauges, not one', OK)
      + F('m', 'body') + T.svg(d.disc(x + 44, y + 39, 13, '#E3E9F4', 1.5)) + F('la', 'lamp') + F('sl', 'slot') + F('c0', 'clock0') + F('p0', 'price0') + F('c1', 'clock') + F('p1', 'price') + F('bb', 'bad')
      + [0, 1, 2].map(function (i) { return F('g' + i, 'g' + i) + F('k' + i, 'g' + i + 'ok'); }).join('') + F('go', 'good');
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, L = ['Hello there! ...', 'We encourage customers', 'to return items ... within', '30 days of delivery ...'];
    return T.ttl('w0', b, 'Shoehouse chat') + T.bub('q', b, y, ['How long can I', 'send back a bag?'], 1) + T.bub('dots', b, y + 104, ['...']) + T.bub('a', b, y + 104, L)
      + T.g('hi', T.svg(T.box(x + 12, y + 204, 88, 34, 8, 'none', 3, '#2E5FB4'))) + T.g('hb', T.svg(T.box(x + 12, y + 204, 88, 34, 8, 'none', 3, '#B24A31')))
      + T.line('st', x, y + 276, w, 'Rule for bags', 'None', { bad: 1 }) + T.g('hc', T.t(x, y + 346, 'Health check', 20.5, { c: T.MUT }) + T.line('hl', x, y + 376, w, 'Each minute', 'Healthy', { ok: 1 }));
  };
  sc = k.scr({ id: 'o72', open: 1, pair: 'tom-office', clean: 1, screen: 'window', tag: 'Tom, developer', title: ' ', sad: [3, '@invented'], three: [4, '@warmer'], off: [6, '@all'], ray: [1, '@bag'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 560,
    cue: { want: ['I do not know', [3, '@rule']], got: ['30 days', [3, '@invented']] }, panel: panel, body: body });
  var P = function (id, a, L) { sc.play(id, a, L); }, IN = { in: 1 };
  P('q', {}, []); P('dots', { o: 0 }, [[2, '@wrote', { o: 1 }, 200, 300], [2, '@thirty', { o: 0 }, 120, 560]]); P('a', { o: 0 }, [[2, '@thirty', { o: 1 }, 220, 420]]);
  P('hi', { o: 0 }, [[2, '@thirty', { o: 1 }, 200], [3, '@invented', { o: 0 }, 160]]); P('hb', { o: 0 }, [[3, '@invented', { o: 1 }, 240]]); P('st', IN, [[3, '@rule']]); P('hc', IN, [[5, '@checks']]);
  // the head line, the machine
  P('h0', {}, [[5, '@checks', { o: 0 }, 180]]); P('h1', { o: 0 }, [[5, '@checks', { o: 1 }, 260, -180], [7, '@measure', { o: 0 }, 180]]); P('h2', { o: 0 }, [[7, '@measure', { o: 1 }, 260, -180]]);
  P('la', { o: 0 }, [[5, '@green', { o: 1 }, 260]]);
  var C = [6, '@all']; P('c0', {}, [[4, '@slow', { o: 0 }, 160], [6, '@all', { o: 0 }, 10]]); P('p0', {}, [[4, '@expensive', { o: 0 }, 160]]); P('sl', {}, [[6, '@all', { o: 0 }, 200]]);
  P('c1', { o: 0 }, [[4, '@slow', { o: 1 }, 260], [C[0], C[1], { o: 0 }, 220]]); P('p1', { o: 0 }, [[4, '@expensive', { o: 1 }, 260], [C[0], C[1], { o: 0 }, 220]]);
  P('bb', { y: -92, o: 0 }, [[5, '@wrong', { y: 0, o: 1 }, 460], [C[0], C[1], { y: 0, o: 0 }, 220]]);
  [['g0', '@time'], ['g1', '@cost'], ['g2', '@quality']].forEach(function (q, i) { P(q[0], { o: 0 }, [[C[0], C[1], { o: 1 }, 260, -220], [7, q[1], { o: 0 }, 160]]); P('k' + i, { o: 0 }, [[7, q[1], { o: 1 }, 260]]); });
  P('go', { y: -92, o: 0 }, [[7, '@stop', { y: 0, o: 1 }, 460]]);
  S[1] = function () { return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Run an', 'AI app'], ['It can be healthy, slow,', 'expensive and wrong'], { on: 6, wait: '@all+800' }, '@all+1000', 92) + t.promise(92, 400, [['Measure time, cost and quality', '@measure'], ['Stop a worse version', '@stop']], 7) }; };
})();
