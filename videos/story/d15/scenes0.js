/* Step 1, the opening in three parts: Helen at her desk, the page of the pipeline on her laptop with two weeks of green mornings and a report that says zero, and behind the scene a bridge that is open in the middle.
   In front of the hole stands a green light, "exit 0". At the title the bridge is still open, but the light is red and says "exit 2": the fault is visible. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y + 206, dk = y + 196, lx = x + 22, ly = B.y + 100, gr = function (id, on) { return T.g(id, T.svg(k.light(d, lx, ly, dk, on))); };
    var sign = function (id, s, fill, c) { return T.g(id, T.svg(T.box(lx + 82, ly + 26, 196, 88, 10, fill, 1.8) + d.line('M' + (lx + 62) + ' ' + (ly + 70) + 'h20', 0, 3)) + T.row(lx + 82, ly + 26, 88, s, 42, { b: 2, c: c, w: 196, al: 'center' }), lx + 180, ly + 70); };
    var bank = function (px, s) { return T.svg(T.box(px, dk + 62, 84, 38, 6, '#fff', 1.2)) + T.row(px, dk + 62, 38, s, 21, { b: 1, w: 84, al: 'center' }); };
    return T.top('h0', '', 'The way to the log') + T.top('h1', '', 'The log is not there', T.CLAY) + T.top('h2', '', 'The light says: good', T.CLAY) + T.top('h3', '', 'The fault is visible', OK)
      + T.svg(k.bridge(d, x, y, 'land')) + bank(x + 2, 'Script') + bank(x + 259, 'Log')
      + T.g('mid', T.svg(k.bridge(d, x, y, 'mid'))) + T.g('gap', T.svg(k.bridge(d, x, y, 'gap'))) + T.g('gt', T.svg(T.cross(x + 172, dk + 52, 15)) + T.t(x + 104, dk + 76, 'No such<br>file', 24, { b: 2, c: T.CLAY, w: 137, al: 'center' }))
      + gr('l0', 'none') + gr('l1', 'green') + gr('l2', 'red') + sign('s1', 'exit 0', '#CFE8DF', '#1F5B3E') + sign('s2', 'exit 2', '#F6D5CB', T.CLAY) + T.g('tk', T.svg(T.tick(lx + 278, ly + 26, 20)), lx + 278, ly + 26);
  };
  // the page of the pipeline: the report, two weeks of mornings; then the call of the customer and the count of Helen
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, g = (w - 6 * 6) / 7, day = 'MTWTFSS'.split('');
    return T.sum('su', x, y, w, 'Server errors', '0', { ok: 1 })
      + T.t(x, y + 114, 'Each morning', 21, { b: 1 }) + T.g('gr', T.row(x + w - 90, y + 110, 30, 'Green', 21, { b: 2, c: OK, w: 90, al: 'right' }))
      + [0, 1].map(function (r) { return T.g('wk' + r, T.svg(day.map(function (_, i) { var bx = x + i * (g + 6), by = y + 146 + r * 44; return T.box(bx, by, g, 38, 8, '#E3F1EA', 1.2, '#7FB59B') + T.tick(bx + g / 2, by + 19, 10); }).join(''))); }).join('')
      + T.g('nm', T.svg(T.dash(x, y + 246, w, 76, 12)) + T.row(x, y + 246, 76, 'No message', 21, { c: T.MUT, w: w, al: 'center' })) + T.g('nl', T.svg(T.dash(x, y + 332, w, 98, 12)) + T.row(x, y + 332, 98, 'Nobody opens the log', 21, { c: T.MUT, w: w, al: 'center' }))
      + T.note('cu', x, y + 246, w, ['A customer calls:', 'checkout failed 3 times'], 'bad')
      + T.sum('ct', x, y + 332, w, 'In the log of today', '11 errors', { bad: 1 }) + T.line('c8', x, y + 440, w, 'Checkout', '8', { bad: 1 }) + T.line('c3', x, y + 494, w, 'Payments', '3');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'helen-office', clean: 1, tag: 'Helen, engineer', title: 'Shop report', sad: [3, '@failed'], three: [5, '@file'], off: [7, '@exit'], ray: [1, '@weeks'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 560,
    cue: { want: ['Eleven errors', [4, '@eleven']], got: ['Zero errors', [6, '@zero']] }, panel: panel, body: body });
  sc.play('wk0', {}, []); sc.play('wk1', {}, []); sc.play('gr', { in: 1 }, [[2, '@green']]); sc.play('nm', {}, [[3, '@customer', { o: 0 }, 160, 160]]); sc.play('nl', { in: 1 }, [[2, '@nobody'], [4, '@count', { o: 0 }, 180]]); sc.play('cu', { in: 1 }, [[3, '@customer']]);
  sc.play('ct', { in: 1 }, [[4, '@eleven']]); sc.play('c8', { in: 1 }, [[4, '@eight']]); sc.play('c3', { in: 1 }, [[4, '@checkout']]);
  // the head line of the panel
  [[null, [5, '@not']], [[5, '@not'], [6, '@told']], [[6, '@told'], [7, '@exit']], [[7, '@number'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  // the middle of the bridge goes away, and the hole gets red when the script does not find its file
  sc.play('mid', {}, [[5, '@folder', { y: 210, o: 0 }, 760]]); sc.play('gap', { o: 0 }, [[5, '@not', { o: 1 }, 260]]); sc.play('gt', { o: 0 }, [[5, '@find', { o: 1 }, 260]]);
  // the light: dark, green, red
  sc.play('l0', {}, []); sc.play('l1', { o: 0 }, [[6, '@told', { o: 1 }, 220], [7, '@exit', { o: 0 }, 200]]); sc.play('l2', { o: 0 }, [[7, '@exit', { o: 1 }, 220, -160]]);
  sc.play('s1', { o: 0 }, [[6, '@good', { o: 1 }, 260], [7, '@exit', { o: 0 }, 180]]); sc.play('s2', { o: 0 }, [[7, '@exit', { o: 1 }, 260, -200]]); sc.play('tk', { s: .4, o: 0 }, [[7, '@number', { s: 1, o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['A script that', 'tells the truth'], ['Its exit code says loudly', 'that something went wrong'], { on: 7, wait: '@exit+800' }, '@number+500', 78) + t.promise(92, 400, [['A report with options', '@options'], ['Clear errors', '@errors'], ['An exit code you can trust', '@exit']], 8) };
  };
})();
