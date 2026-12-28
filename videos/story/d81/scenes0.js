/* Step 1, the opening in three parts: Victor at his desk, on his laptop the page with the invoices of the year, which is empty, and behind the scene a remote control: the script may press each button.
   At the title the same remote control has a cover, and only three buttons are free. */
(function () {
  var k = KIT, S = k.S, t = k.studio, d = k.d81, sc, OK = '#23614A';
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, Y = y + 312, L = T.d.many, cw = (w + 8) / 3;
    return T.row(x, y, 40, 'Invoices 2025', 25, { b: 2 }) + T.svg(L(12, function (i) { return T.box(x + i % 3 * cw, y + 52 + Math.floor(i / 3) * 44, cw - 8, 36, 7, '#F6F8FC', 1.2, '#C3D1E8'); }))
      + T.g('zero', T.svg(T.box(x, y + 236, w, 56, 11, '#F6D5CB', 1.4)) + T.row(x + 16, y + 236, 56, '0 files', 26, { b: 2, c: T.CLAY }))
      + T.g('job', T.svg(T.box(x, Y, w, 66, 11, '#E8EFFA', 1.3)) + T.t(x + 14, Y + 8, T.mono('count-invoices'), 21, { b: 1 }) + T.t(x + 14, Y + 35, 'Each night, 02:00', 20.5, { c: T.MUT })) + T.g('done', T.svg(T.tick(x + w - 28, Y + 33, 14)))
      + T.g('word', T.svg(T.box(x, Y + 80, w, 92, 11, '#FFFFFF', 1.4)) + T.t(x + 14, Y + 88, 'The folder in the script', 20.5, { c: T.MUT }) + T.row(x + 14, Y + 116, 50, T.mono('LIST'), 40, { b: 2 })) + T.g('ess', T.row(x + 14 + 96, Y + 116, 50, T.mono('S'), 40, { b: 2, c: T.CLAY }), x + 122, Y + 140) + T.g('gap', T.svg(T.box(x + 112, Y + 120, 26, 42, 5, '#F6D5CB', 1.6, '#B24A31')));
  };
  var panel = function (B, T) {
    var D = T.d, W = 338, x = B.x + 4, y = B.y + 98, H = 520, r = d.remote(x, y, W, H, { need: 0 }), c = d.cover(x, y, W, H), s = '', q = r.wide;
    s += T.top('h0', '', 'All buttons are open') + T.top('h1', '', 'It may press them all', T.CLAY) + T.top('h2', '', 'Three buttons are free', OK);
    s += T.svg(r.s) + T.svg(D.box(q[0], q[1], q[2], q[3], 12, '#fff', 1.5)) + T.g('w0', T.row(q[0], q[1], q[3], 'delete all', 24, { b: 2, w: q[2], al: 'center' })) + T.g('w1', T.svg(D.box(q[0], q[1], q[2], q[3], 12, D.c.red, 1.5)) + T.row(q[0], q[1], q[3], 'delete all', 24, { b: 2, w: q[2], al: 'center', c: '#fff' }), q[0] + q[2] / 2, q[1] + q[3] / 2);
    s += d.NAMES.map(function (n, i) { var g = r.group(i); return T.row(g[0] + 6, g[1], g[3], n, 21, { b: 1 }); }).join('');
    s += T.g('need', T.svg([0, 1, 2].map(function (i) { var g = r.group(i); return D.box(r.bx + 1, g[1] + 4, r.bw - 2, r.bh + 2, 4, D.c.deep, 0); }).join('')));
    s += T.g('press', T.svg(D.many(5, function (i) { var g = r.group(i); return D.many(20, function (j) { return D.box(r.bx + j % 10 * r.bw + 2, g[1] + 5 + Math.floor(j / 10) * (r.bh + 4), r.bw - 4, r.bh, 4, D.c.clay, 1.1, D.c.red); }); })));
    s += T.g('cov', T.svg(c.s) + c.b.map(function (b, i) { return T.svg(D.box(b[0], b[1], b[2], b[3], 14, D.c.green, 2, D.c.ok)) + T.row(b[0], b[1], b[3], d.THREE[i], 27, { b: 2, w: b[2], al: 'center', c: OK }); }).join('') + T.svg(D.box(q[0], q[1], q[2], q[3], 12, '#EEF2F9', 1.5, '#A9B9D6')) + T.row(q[0], q[1], q[3], 'delete all: closed', 22, { b: 1, w: q[2], al: 'center', c: T.MUT }), x + W / 2, y + H / 2);
    return s;
  };
  sc = k.scr({ id: 'o81', open: 1, pair: 'victor-office', clean: 1, title: 'Bookshop', tag: 'Victor, engineer', sad: [1, '@gone'], three: [4, '@script'], off: [6, '@policy'], ray: [1, '@folder'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 560,
    cue: { want: ['One list deleted', [2, '@only']], got: ['A year deleted', [4, '@did']] }, panel: panel, body: body });
  var one = function (id, on, off) { sc.play(id, on ? { o: 0 } : {}, (on ? [[on[0], on[1], { o: 1 }, 220, on[2] || 0]] : []).concat(off ? [[off[0], off[1], { o: 0 }, 180, off[2] || 0]] : [])); };
  one('zero', [1, '@empty']); one('job', [2, '@night']); one('done', [2, '@end']); one('word', [3, '@line']); one('gap', [3, '@missing', -260]);
  sc.play('ess', { o: 0 }, [[3, '@line', { o: 1 }, 220], [3, '@missing', { o: 0, y: 40 }, 420]]);
  one('h0', 0, [5, '@rights', 160]); one('h1', [5, '@rights'], [6, '@policy']); one('h2', [6, '@only']);
  one('w1', [4, '@delete'], [6, '@policy', 200]); one('press', [4, '@everything'], [5, '@rights']); one('need', [5, '@worked'], [6, '@policy']); one('cov', [6, '@policy', -500]); one('w0', 0, [4, '@delete']);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Rights in', 'the cloud'], ['A policy: the text that says', 'what a program may do'], { on: 6, wait: '@policy+800' }, '@text+500', 92) + t.promise(92, 470, [['Read a policy', '@read'], ['See what a script really used', '@see'], ['Cut its rights to that', '@cut']], 7) };
  };
})();
