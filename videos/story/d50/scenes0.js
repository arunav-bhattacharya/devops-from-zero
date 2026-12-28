/* Step 1, the opening in three parts: Leo in the hall of a station, the dashboard on his phone with three graphs that stop at ten past three, and behind the scene a chest of drawers in a room: the memory. Each customer gets a drawer, until the chest goes through the ceiling.
   At the title the chest has four drawers with fixed names, and it fits. */
(function () {
  var k = KIT, S = k.S, t = k.studio, D = k.PR, sc, OK = '#2F7D55', CL = '#B24A31';
  var CH = { w: 268, h: 40 }, floor = 616;
  var panel = function (B, T) {
    var d = T.d, x0 = B.x + 6, w = B.w - 12, cx = x0 + 22, yf = B.y + floor, yc = B.y + 188, y = function (i) { return yf - 14 - (i + 1) * CH.h; }, tx = x0 + w - 74, s = '';
    var drawer = function (id, i, name, c, h) { h = h || CH.h; var yy = c === 'ok' ? yf - 14 - (i + 1) * h : y(i), q = { b: ['#DCE6F6', '#17233F', '#8EA3C6'], r: ['#F6D5CB', '#7C2F1D', CL], ok: ['#CFE8DF', '#1F5B3E', OK] }[c]; return T.g(id, T.svg(T.box(cx, yy, CH.w, h, 3, q[0], 1.8, c === 'b' ? 0 : q[2]) + T.box(cx + CH.w - 72, yy + h / 2 - 6, 48, 12, 6, '#fff', 1.4, c === 'b' ? 0 : q[2])) + T.row(cx + 18, yy, h, name, c === 'ok' ? 28 : 22.5, { b: c === 'b' ? 1 : 2, c: q[1] }), cx + CH.w / 2, yy + h / 2); };
    // the room: its walls, the floor and the ceiling. The ceiling breaks when the chest goes through it
    s += T.svg(d.line('M' + x0 + ' ' + yc + 'V' + yf + 'H' + (x0 + w) + 'V' + yc, 0, 3)) + T.g('ce', T.svg(d.box(x0 - 2, yc - 14, w + 4, 14, 2, d.c.mid, 1.8)))
      + T.g('cb', T.svg(d.shape('M' + (x0 - 2) + ' ' + (yc - 14) + 'H' + (cx - 10) + 'l7 5 l-6 4 l5 5H' + (x0 - 2) + 'Z', d.c.clay, 1.8, CL) + d.shape('M' + (x0 + w + 2) + ' ' + (yc - 14) + 'H' + (cx + CH.w + 12) + 'l-8 5 l7 4 l-6 5H' + (x0 + w + 2) + 'Z', d.c.clay, 1.8, CL)))
      + T.g('mm', T.row(cx + CH.w + 8, yc + 12, 30, 'Memory', 24, { b: 2, c: T.MUT, w: w - CH.w - 34, al: 'center' }))
      + T.svg(d.box(cx + 12, yf - 14, 30, 14, 0, d.c.mid, 1.6) + d.box(cx + CH.w - 42, yf - 14, 30, 14, 0, d.c.mid, 1.6));
    s += T.g('em', T.svg(T.dash(cx, y(2), CH.w, CH.h * 3, 4)) + T.row(cx, y(2) + 14, 44, 'The new word:', 22, { c: T.MUT, w: CH.w, al: 'center' }) + T.row(cx, y(2) + 54, 44, 'customer', 30, { b: 2, c: T.BLUE, w: CH.w, al: 'center' }));
    for (var i = 0; i < 12; i++) s += drawer('d' + i, i, 'Customer ' + (i + 1), i < 3 ? 'b' : 'r');
    [['503', 3], ['500', 2], ['404', 1], ['200', 0]].forEach(function (q) { s += drawer('f' + q[1], q[1], 'Status ' + q[0], 'ok', 66); });
    var tile = function (id, yy, name, sign, kind) { return T.g(id, T.svg(k.known(sign, tx, yy, 78) + (kind ? D.badge(tx + 36, yy - 36, kind, 1.15) : '')) + T.row(tx - 70, yy + 42, 30, name, 21.5, { b: 1, w: 140, al: 'center' }), tx, yy); };
    s += tile('sh', yf - 260, 'Shop', 'bookshop', 'wait') + tile('pd', yf - 106, 'Prometheus', 'prometheus', 'bad') + tile('pg', yf - 106, 'Prometheus', 'prometheus', 'ok');
    return s + T.top('h0', '3', 'customers in the test') + T.top('h1', '', 'Thousands of rows', T.CLAY) + T.top('h2', '4', 'fixed values') + T.top('hh', '', 'One row for each customer');
  };
  // the dashboard: three graphs. A white sheet over each line goes to the right, so the line grows until ten past three
  var G = [['Time for one answer', [[0, .82], [.2, .78], [.4, .8], [.44, .76], [.53, .5], [.6, .14]]], ['Answers of the shop', [[0, .7], [.15, .6], [.3, .66], [.45, .5], [.6, .3]]], ['Requests that wait', [[0, .86], [.3, .84], [.44, .82], [.53, .6], [.6, .34]]]];
  var body = function (b, T) {
    var x = b.x, w = b.w, H = 132, clock = function (id, s) { return T.g(id, T.t(x + 4, b.y - 107, s, 20, { b: 1, c: T.MUT })); };
    return clock('c0', '15:05') + clock('c1', '15:10') + G.map(function (g, i) { var y = b.y + 2 + i * (H + 20), ph = H - 38, X = function (v) { return (v * w).toFixed(1); }, Y = function (v) { return (8 + v * (ph - 16)).toFixed(1); };
      return T.t(x, y, g[0], 20.5, { b: 1 }) + T.svg(T.box(x, y + 32, w, ph, 9, '#F4F7FC', 1.2, '#B7C3D6')) + '<div class="a" style="left:' + (x + 2) + 'px;top:' + (y + 33) + 'px;width:' + (w - 4) + 'px;height:' + (ph - 2) + 'px;overflow:hidden;border-radius:8px">' + T.svg('<path d="M0 ' + ph * .33 + 'H' + w + 'M0 ' + ph * .66 + 'H' + w + '" stroke="#DCE4F0" stroke-width="1.4"/><path d="M' + g[1].map(function (q) { return X(q[0]) + ' ' + Y(q[1]); }).join('L') + '" fill="none" stroke="#2E5FB4" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>') + T.g('cv' + i, T.svg('<rect x="' + w * .44 + '" y="0" width="' + w + '" height="' + ph + '" fill="#F4F7FC"/>')) + '</div>'
        + T.g('st' + i, T.svg('<path d="M' + (x + w * .6 + 6) + ' ' + (y + 34) + 'v' + (ph - 4) + '" stroke="' + CL + '" stroke-width="2.6" stroke-dasharray="6 5"/>') + T.row(x + w * .6 + 8, y + 32, ph, 'No data', 20, { b: 1, c: CL, w: w * .4 - 10, al: 'center' })); }).join('');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'leo-phone', clean: 1, tag: 'Leo, on call', app: 'Bookshop', icon: function (x, y) { return k.known('bookshop', x, y, 30); }, field: false, sad: [1, '@stop'], three: [3, '@colleague'], off: [7, '@label'], ray: [1, '@past'], fade: 560,
    cue: { want: ['Graph until now', [2, '@needs']], got: ['Graph stops', [2, '@now']] }, panel: panel, body: body });
  sc.play('c0', {}, [[1, '@ten', { o: 0 }, 140]]); sc.play('c1', { o: 0 }, [[1, '@ten', { o: 1 }, 200, -160]]);
  [0, 1, 2].forEach(function (i) { sc.play('cv' + i, {}, [[1, '@many', { x: 62 }, 2200]]); sc.play('st' + i, { o: 0 }, [[1, '@stop', { o: 1 }, 240]]); });
  sc.play('em', { o: 0 }, [[3, '@added', { o: 1 }, 260, -500], [4, '@each', { o: 0 }, 160]]); sc.play('mm', { o: 0 }, [[4, '@memory', { o: 1 }, 260]]);
  for (var i = 0; i < 12; i++) sc.play('d' + i, { y: -26, o: 0 }, [i < 3 ? [4, '@customer', { y: 0, o: 1 }, 260, -i * 330] : i < 9 ? [5, '@many', { y: 0, o: 1 }, 170, -(i - 3) * 200] : [5, '@full', { y: 0, o: 1 }, 200, 300 - (i - 9) * 240]].concat([i < 3 ? [7, '@few', { o: 0 }, 160, 60] : [7, '@label', { o: 0 }, 180]]));
  sc.play('ce', {}, [[5, '@full', { o: 0 }, 60], [7, '@label', { o: 1 }, 160]]); sc.play('cb', { o: 0 }, [[5, '@full', { o: 1 }, 60], [7, '@label', { o: 0 }, 160]]);
  sc.play('hh', { o: 0 }, [[4, '@row', { o: 1 }, 240], [5, '@test', { o: 0 }, 140]]); sc.play('h0', { o: 0 }, [[5, '@three', { o: 1 }, 240], [5, '@today', { o: 0 }, 140]]); sc.play('h1', { o: 0 }, [[5, '@thousands', { o: 1 }, 260], [7, '@called', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[7, '@few', { o: 1 }, 260]]);
  sc.play('sh', { s: .7, o: 0 }, [[6, '@slow', { s: 1, o: 1 }, 260], [7, '@label', { o: 0 }, 180]]); sc.play('pd', { s: .7, o: 0 }, [[6, '@prometheus', { s: 1, o: 1 }, 260], [7, '@label', { o: 0 }, 180]]); sc.play('pg', { o: 0 }, [[7, '@cure', { o: 1 }, 220, -200]]);
  [0, 1, 2, 3].forEach(function (i) { sc.play('f' + i, { y: -24, o: 0 }, [[7, '@few', { y: 0, o: 1 }, 260, -i * 170]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html.replace('>9:41<', '><') + t.name(84, 86, ['Label'], ['A word that says where', 'a number belongs'], { on: 7, wait: '@label+800' }, '@cure', 124) + t.promise(92, 400, [['See how Prometheus gets its numbers', '@prometheus'], ['Find a bad label', '@find'], ['Remove it', '@remove']], 8) };
  };
})();
