/* Step 1, the opening in three parts: Kate at her high desk, the video call with the shared browser and her terminal, and behind the scene a switchboard with five switches in a row.
   The lamp over "Ready" is dark, and the switch of the app is on and red. At the title all five are on, from left to right, the lamp over "Ready" is green, and the app came last. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', NM = ['Network', 'Volume', 'Database', 'Ready', 'App'];
  var panel = function (B, T) {
    var d = T.d, c = d.c, x = B.x, w = B.w, g = w / 5, cx = function (i) { return x + g * (i + .5); }, by = B.y + 190, sy = by + 82, oy = B.y + 562;
    // one switch: a plate, a slot, a lever that is up (on) or down (off)
    var sw = function (id, i, on, fill, dark) { var X = cx(i), y = on ? sy + 12 : sy + 62; return T.g(id, T.svg(T.box(X - 25, sy, 50, 124, 7, '#fff', 1.6) + T.box(X - 6, sy + 16, 12, 92, 6, '#C9D3E3', 1.1) + T.box(X - 17, y, 34, 50, 6, fill, 1.6, dark) + d.many(3, function (q) { return d.line('M' + (X - 9) + ' ' + (y + 17 + q * 8) + 'h18', on || fill !== '#fff' ? '#fff' : '#8EA0BF', 2); }))); };
    var lamp = function (id, i, fill, glow) { return T.g(id, T.svg((glow ? d.disc(cx(i), by + 44, 21, fill, 0).replace('/>', ' fill-opacity=".26"/>') : '') + d.disc(cx(i), by + 44, 12.5, fill, 1.6))); };
    var out = function (id, s, fill, col, sign) { return T.g(id, T.svg(T.box(x + 24, oy, w - 48, 62, 8, fill, 1.8)) + T.row(x + 24, oy, 62, s, 25, { b: 2, c: col, w: w - 48, al: 'center' }) + (sign ? T.svg(sign === 1 ? T.cross(x + w - 26, oy + 2, 15) : T.tick(x + w - 26, oy + 2, 15)) : '')); };
    var clock = function (id, a, s, col) { var X = cx(3), Y = B.y + 128, u = a * 2 * Math.PI; return T.g(id, T.svg(d.disc(X, Y, 36, '#fff', 2) + d.wedge(X, Y, 28, 0, a, col === OK ? c.green : c.clay) + d.dial(X, Y, 32, 12, 3) + d.line('M' + X + ' ' + Y + 'L' + (X + 24 * Math.sin(u)) + ' ' + (Y - 24 * Math.cos(u)), c.ink, 3) + d.disc(X, Y, 3.5, c.ink, 0)) + T.row(X - 196, Y - 20, 40, s, 27, { b: 2, c: col, w: 146, al: 'right' })); };
    return T.top('h0', '', 'Started') + T.top('hd', '', 'On all other days') + T.top('h1', '', 'Started, not ready', T.CLAY) + T.top('h2', '', 'The app comes last', OK)
      + T.svg(d.line('M' + cx(4) + ' ' + (by + 330) + 'V' + (oy + 2), c.ink, 7) + d.line('M' + cx(4) + ' ' + (by + 330) + 'V' + (oy + 2), '#8FA9D6', 4) + T.box(x, by, w, 336, 10, c.blue, 1.8) + [[14, 14], [w - 14, 14], [14, 322], [w - 14, 322]].map(function (q) { return d.disc(x + q[0], by + q[1], 4.5, '#fff', 1.2) + d.line('M' + (x + q[0] - 2.5) + ' ' + (by + q[1]) + 'h5', c.ink, 1.1); }).join('') + d.line('M' + cx(0) + ' ' + (by + 44) + 'H' + cx(4), '#8EA3C6', 4)
        + NM.map(function (q, i) { return d.line('M' + cx(i) + ' ' + (sy + 128) + 'V' + (sy + (i % 2 ? 184 : 144)), '#8EA3C6', 1.6); }).join(''))
      + NM.map(function (q, i) { var W = q.length * 11 + 14, y = sy + (i % 2 ? 186 : 146), X = Math.max(x + 6, Math.min(x + w - 6 - W, cx(i) - W / 2)); return T.svg(T.box(X, y, W, 32, 5, '#fff', 1.2)) + T.row(X, y, 32, q, 21, { b: 1, w: W, al: 'center' }); }).join('')
      + [0, 1, 2].map(function (i) { return lamp('l' + i, i, c.deep) + sw('s' + i, i, 1, c.deep, '#1D3F7C') + lamp('m' + i, i, '#3C9A6B', 1) + sw('u' + i, i, 1, '#3C9A6B', '#1F6343'); }).join('')
      + lamp('l3', 3, '#5A6884') + sw('s3', 3, 0, '#fff', c.ink) + lamp('m3', 3, '#3C9A6B', 1) + sw('u3', 3, 1, '#3C9A6B', '#1F6343')
      + lamp('l4', 4, c.deep) + sw('s4', 4, 1, c.deep, '#1D3F7C') + lamp('r4', 4, '#C4513A', 1) + sw('q4', 4, 1, '#B24A31', '#7E2F1D') + lamp('o4', 4, '#5A6884') + sw('p4', 4, 0, '#fff', c.ink) + lamp('m4', 4, '#3C9A6B', 1) + sw('u4', 4, 1, '#3C9A6B', '#1F6343')
      + clock('k1', .08, 'Under 1 s', OK) + clock('k8', .67, '8 seconds', T.CLAY) + clock('k9', .67, 'It waits', OK)
      + out('t0', 'The shop', '#fff', T.MUT) + out('t1', 'Page not reached', c.clay, T.CLAY, 1) + out('t2', 'The shop opens', c.green, '#1F5B3E', 2);
  };
  // the screen of Kate: the call, the shared browser, the terminal
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, ok = { c: T.dark.ok, b: 1 }, by = y + 116, ty = y + 270;
    return T.video(b, ['cu10', 'Kate'], ['Customer', 'Kate']) + T.svg(T.box(x, by, w, 142, 12, '#fff', 1.3, '#A9B9D6') + T.box(x + 10, by + 10, w - 20, 32, 16, '#E9EFF9', 0)) + T.row(x + 24, by + 10, 32, 'localhost:8000', 20.5, { c: T.MUT })
      + T.g('g0', T.row(x, by + 62, 40, 'Loading ...', 24, { w: w, al: 'center', c: T.MUT })) + T.g('g1', T.row(x, by + 54, 36, 'Page not reached', 25, { b: 2, c: T.CLAY, w: w, al: 'center' }) + T.row(x, by + 94, 30, 'refused to connect', 21, { w: w, al: 'center' }))
      + T.svg(T.box(x, ty, w, 262, 12, '#15171A', 0)) + T.g('n0', T.row(x + 14, ty + 8, 30, 'Terminal', 20.5, { c: T.dark.dim })) + T.cmd('p0', x + 14, ty + 42, '$ █', { z: 20 }) + T.cmd('c1', x + 14, ty + 42, '$ docker compose up -d', { z: 20 }) + T.cmd('c2', x + 14, ty + 75, 'redis  Started', ok) + T.cmd('c3', x + 14, ty + 106, 'web    Started', ok) + T.cmd('c4', x + 14, ty + 146, '$ docker compose down', { z: 20 }) + T.cmd('c5', x + 14, ty + 179, '$ docker compose up -d', { z: 20 }) + T.cmd('c6', x + 14, ty + 212, 'Started, Started', ok);
  };
  sc = k.scr({ id: 'a21', open: 1, pair: 'kate-office', clean: 1, tag: 'Kate, engineer', title: 'Video call', sad: [1, '@finds'], three: [4, '@asked'], off: [7, '@compose'], ray: [0, ''], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, fade: 580,
    cue: { want: ['The shop opens', [1, '@customer']], got: ['Page not reached', [1, '@finds']] }, panel: panel, body: body });
  sc.play('g0', {}, [[1, '@finds', { o: 0 }, 140], [3, '@stops', { o: 1 }, 200], [3, '@still', { o: 0 }, 140]]); sc.play('g1', { o: 0 }, [[1, '@finds', { o: 1 }, 220, -150], [3, '@stops', { o: 0 }, 140], [3, '@still', { o: 1 }, 220, -150]]);
  sc.play('n0', {}, []); sc.play('p0', {}, [[2, '@command', { o: 0 }, 60]]); sc.play('c1', { in: 1 }, [[2, '@command']]); sc.play('c2', { in: 1 }, [[2, '@docker']]); sc.play('c3', { in: 1 }, [[2, '@started#2']]); sc.play('c4', { in: 1 }, [[3, '@stops']]); sc.play('c5', { in: 1 }, [[3, '@starts']]); sc.play('c6', { in: 1 }, [[3, '@again']]);
  // the head line
  sc.play('h0', {}, [[5, '@days', { o: 0 }, 160]]); sc.play('hd', { o: 0 }, [[5, '@days', { o: 1 }, 220, -170], [6, '@demo', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[6, '@demo', { o: 1 }, 260, -180], [7, '@compose', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[7, '@wait', { o: 1 }, 260]]);
  // the switches: on and blue, then the app is red, then all come on in green, from left to right
  [0, 1, 2].forEach(function (i) { ['l', 's'].forEach(function (q) { sc.play(q + i, {}, [[7, '@starts', { o: 0 }, 160, -i * 260 - 100]]); }); ['m', 'u'].forEach(function (q) { sc.play(q + i, { o: 0 }, [[7, '@starts', { o: 1 }, 200, -i * 260]]); }); });
  sc.play('l3', {}, [[5, '@ready', { o: 0 }, 140], [6, '@demo', { o: 1 }, 160], [7, '@wait', { o: 0 }, 160, -1000]]); sc.play('s3', {}, [[5, '@ready', { o: 0 }, 140], [6, '@demo', { o: 1 }, 160], [7, '@wait', { o: 0 }, 160, -1000]]);
  sc.play('m3', { o: 0 }, [[5, '@ready', { o: 1 }, 180], [6, '@demo', { o: 0 }, 160], [7, '@wait', { o: 1 }, 220, -900]]); sc.play('u3', { o: 0 }, [[5, '@ready', { o: 1 }, 180], [6, '@demo', { o: 0 }, 160], [7, '@wait', { o: 1 }, 220, -900]]);
  ['l4', 's4'].forEach(function (q) { sc.play(q, {}, [[4, '@ended', { o: 0 }, 160], [5, '@days', { o: 1 }, 200], [6, '@eight', { o: 0 }, 160]]); }); ['r4', 'q4'].forEach(function (q) { sc.play(q, { o: 0 }, [[4, '@ended', { o: 1 }, 200], [5, '@days', { o: 0 }, 160], [6, '@eight', { o: 1 }, 200], [7, '@compose', { o: 0 }, 160]]); });
  ['o4', 'p4'].forEach(function (q) { sc.play(q, { o: 0 }, [[7, '@compose', { o: 1 }, 180], [8, '@app', { o: 0 }, 140]]); }); ['m4', 'u4'].forEach(function (q) { sc.play(q, { o: 0 }, [[8, '@app', { o: 1 }, 220]]); });
  sc.play('k1', { o: 0 }, [[5, '@less', { o: 1 }, 240], [6, '@demo', { o: 0 }, 160]]); sc.play('k8', { o: 0 }, [[6, '@eight', { o: 1 }, 260], [7, '@compose', { o: 0 }, 160]]); sc.play('k9', { o: 0 }, [[7, '@wait', { o: 1 }, 260]]);
  sc.play('t0', {}, [[4, '@ended', { o: 0 }, 160], [5, '@days', { o: 1 }, 220, -160], [5, '@less', { o: 0 }, 160], [6, '@demo', { o: 1 }, 220, -160], [6, '@eight', { o: 0 }, 160], [7, '@compose', { o: 1 }, 220, -160], [8, '@wait', { o: 0 }, 160]]); sc.play('t1', { o: 0 }, [[4, '@ended', { o: 1 }, 220], [5, '@days', { o: 0 }, 160], [6, '@eight', { o: 1 }, 220, -160], [7, '@compose', { o: 0 }, 160]]); sc.play('t2', { o: 0 }, [[5, '@less', { o: 1 }, 220, -160], [6, '@demo', { o: 0 }, 160], [8, '@wait', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Docker', 'Compose'], ['One file for all containers,', 'and the right order to start'], { on: 7, wait: '@compose+800' }, '@file+700', 100) + t.promise(92, 466, [['One file for two containers', '@write'], ['A check: is it ready?', '@make'], ['An app that waits', '@wait']], 8) };
  };
})();
