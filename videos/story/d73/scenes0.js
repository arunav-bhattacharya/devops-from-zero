/* Step 1, the opening in three parts: Zoe in the meeting room, the call with twelve faces on her laptop, and behind the scene one steering wheel with six hands on it: two pull to the left with the old version, two to the right with the own repair.
   At the title the same wheel has only the two hands of one person, and the car is on its road. */
(function () {
  var k = KIT, S = k.S, t = k.studio, V = k.V73, sc, OK = '#2F7D55', DO = '#1F5B3E', RED = '#C9705A', N = ['Zoe', 'Nina', 'Tom', 'Leo', 'Sam', 'Max', 'Emma', 'Kate', 'Daniel', 'Victor', 'Olivia', 'cu19'];
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, cx = x + w / 2, ry = B.y + 92, cy = B.y + 400, gy = B.y + 344, r = 104, s = '', two = function (y, q) { return V.handD(cx - q * .93, y + q * .36, .62, 118, '#8A8F5C', V.SKIN.Zoe) + '<g transform="translate(' + 2 * cx + ' 0) scale(-1 1)">' + V.handD(cx - q * .93, y + q * .36, .62, 118, '#8A8F5C', V.SKIN.Zoe) + '</g>'; };
    s += T.top('h0', '', 'Six hands, one wheel', T.CLAY) + T.top('h1', '', 'One person steers', OK) + T.svg(V.roadD(x, ry, w, 104)) + T.g('c0', T.svg('<g transform="translate(' + cx + ' ' + (ry + 52) + ') rotate(90)">' + V.carD(1.12, '#D98C78') + '</g>')) + T.g('c1', T.svg('<g transform="translate(' + cx + ' ' + (ry + 52) + ')">' + V.carD(1.12, '#5F82B4') + '</g>'));
    // the wheel with six hands
    s += T.g('w0', T.svg(V.wheelD(cx, cy, r, 0) + V.handD(cx, cy - r, .62, -90, '#9FB0CC', V.SKIN.Leo) + V.handD(cx, cy + r, .62, 90, '#9FB0CC', V.SKIN.Sam)), cx, cy);
    s += T.g('hl', T.svg(V.handD(cx - r * .88, cy - r * .46, .68, 180, RED, V.SKIN.Nina) + V.handD(cx - r * .88, cy + r * .46, .68, 180, RED, V.SKIN.Nina)) + T.row(x, cy + 96, 34, 'Old version', 23, { b: 2, c: T.CLAY }) + T.svg(d.arrow(x + 96, cy + 146, x + 8, cy + 146, '#B24A31', 4)));
    s += T.g('hr', T.svg(V.handD(cx + r * .88, cy - r * .46, .68, 0, RED, V.SKIN.Tom) + V.handD(cx + r * .88, cy + r * .46, .68, 0, RED, V.SKIN.Tom)) + T.row(x + w - 130, cy + 96, 34, 'Own repair', 23, { b: 2, c: T.CLAY, w: 130, al: 'right' }) + T.svg(d.arrow(x + w - 96, cy + 146, x + w - 8, cy + 146, '#B24A31', 4)));
    // the cure
    var sg = function (id, bx, by, bw, q) { return T.g(id, T.svg(T.box(bx, by, bw, 48, 10, '#CFE8DF', 1.8, OK) + T.tick(bx + 25, by + 24, 13)) + T.row(bx + 46, by, 48, q, 23, { b: 2, c: DO }), bx + bw / 2, by + 24); };
    s += T.g('w1', T.svg(V.wheelD(cx, gy, r, 1) + two(gy, r)), cx, gy) + sg('g0', x, B.y + 520, (w - 12) / 2, 'Talks') + sg('g1', x + (w + 12) / 2, B.y + 520, (w - 12) / 2, 'Writes') + sg('g2', x, B.y + 580, w, 'Asks before each change');
    return s;
  };
  // the call on her laptop, and the page of a customer in it
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, g = w / 4, clk = function (id, q) { return T.g(id, T.row(x + w - 90, y - 6, 34, q, 25, { b: 2, w: 90, al: 'right' })); };
    return T.g('n0', T.row(x, y - 6, 34, 'Call: 1 person', 21, { b: 1 })) + T.g('n1', T.row(x, y - 6, 34, 'Call: 12 people', 21, { b: 1 })) + clk('k0', '18:02') + clk('k1', '18:18') + clk('k2', '18:19') + clk('k3', '20:04')
      + N.map(function (n, i) { var px = x + g * (i % 4 + .5), py = y + 102 + Math.floor(i / 4) * 74; return T.g('d' + i, T.svg('<circle cx="' + px + '" cy="' + (py - 29) + '" r="31" fill="none" stroke="#B7C3D6" stroke-width="1.6" stroke-dasharray="5 5"/>')) + T.face('f' + i, px, py, .74, n); }).join('')
      + T.sum('p0', x, y + 268, w, 'Travel guide', 'Pay 12.50', {}) + T.sum('p1', x, y + 268, w, 'Travel guide', 'Payment failed', { bad: 1 }) + T.sum('p2', x, y + 268, w, 'Travel guide', 'Paid', { ok: 1 }) + T.sum('p3', x, y + 268, w, 'Travel guide', 'Payment failed', { bad: 1 })
      + T.g('ds', T.svg(T.dash(x, y + 384, w, 126, 12))) + T.line('m0', x, y + 384, w, 'Nina', 'old version is back', { h: 58 }) + T.line('m1', x, y + 452, w, 'Tom', 'my repair is in', { h: 58 });
  };
  sc = k.scr({ id: 'o73', open: 1, pair: 'zoe-meeting', clean: 1, tag: 'Zoe, engineer', title: 'Bookshop', sad: [1, '@nobody'], three: [5, '@payments'], off: [7, '@leads'], ray: [1, '@past'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, fade: 580,
    cue: { want: ['Over in 10 minutes', [3, '@work']], got: ['Two hours', [6, '@two']] }, panel: panel, body: body });
  var turn = function (id, a, b) { sc.play(id, a ? { o: 0 } : {}, (a ? [[a[0], a[1], { o: 1 }, 180, a[2] || 0]] : []).concat(b ? [[b[0], b[1], { o: 0 }, 140, b[2] || 0]] : [])); };
  turn('n0', 0, [2, '@eleven']); turn('n1', [2, '@eleven', -140]); turn('k0', 0, [3, '@nina']); turn('k1', [3, '@nina', -140], [4, '@tom']); turn('k2', [4, '@tom', -140], [6, '@two']); turn('k3', [6, '@two', -140]);
  N.forEach(function (_, i) { sc.play('d' + i, {}, []); sc.play('f' + i, i ? { s: .5, o: 0 } : {}, i ? [[2, '@eleven', { s: 1, o: 1 }, 220, -i * 70]] : []); });
  turn('p0', 0, [1, '@nobody']); turn('p1', [1, '@nobody', -140], [3, '@payments']); turn('p2', [3, '@payments', -140], [5, '@fail']); turn('p3', [5, '@fail', -140]);
  sc.play('ds', {}, [[4, '@brings', { o: 0 }, 200]]); sc.play('m0', { in: 1 }, [[3, '@puts']]); sc.play('m1', { in: 1 }, [[4, '@brings']]);
  var Z = [7, '@leads', 200];
  turn('h0', 0, Z); turn('h1', [7, '@leads']); turn('c0', 0, Z); turn('c1', [7, '@leads']); sc.play('w0', {}, [[7, '@leads', { o: 0 }, 240, 200]]);
  sc.play('hl', { x: 40, o: 0 }, [[5, '@old', { x: 0, o: 1 }, 420], [7, '@leads', { o: 0 }, 200, 200]]); sc.play('hr', { x: -40, o: 0 }, [[5, '@nina', { x: 0, o: 1 }, 420], [7, '@leads', { o: 0 }, 200, 200]]);
  sc.play('w1', { o: 0 }, [[7, '@leads', { o: 1 }, 260]]); ['g0', 'g1', 'g2'].forEach(function (q, i) { sc.play(q, { o: 0 }, [[7, ['@leads', '@changes', '@aloud'][i], { o: 1 }, 260]]); });
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['The first', '30 minutes'], ['Of an incident:', 'four roles, one change at a time'], { on: 7, wait: '@leads+800' }, '@changes+600', 92) + t.promise(92, 456, [['Give out four roles', '@four'], ['Stop the damage first', '@damage'], ['A review with no blame', '@review']], 8) };
  };
})();
