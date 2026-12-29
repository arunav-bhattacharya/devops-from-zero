/* Step 1, the opening in three parts: Ines at her desk, the terminal on her laptop, and behind the scene a tower of three blocks.
   The low block, the app files, is changed, so the block above it is made again. At the title the two blocks change their places: the libraries are below and stay, and only the small block on top is new.
   The start command of the plan has no block: CMD makes no layer. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, c = d.c, w = 268, x = B.x + 8, G = B.y + 612, hb = 128, hf = 104, hl = 208, gap = 8, yb = G - hb, yf = yb - gap - hf, yl = yf - gap - hl, s = '';
    k.OPEN19 = { up: -(hl + gap), down: hf + gap };
    var body = function (y, h, fill, line) { return T.box(x, y, w, h, 7, fill, 1.8, line) + [[0, 0], [w - 16, 0], [0, h - 12], [w - 16, h - 12]].map(function (q) { return T.box(x + q[0], y + q[1], 16, 12, 2, line || d.c.ink, 0); }).join(''); };
    var sheets = function (y, fill) { return d.many(3, function (q) { var X = x + 150 + q * 34; return d.sheet(X, y + 32, 26, 38, fill, 9) + d.line('M' + (X + 5) + ' ' + (y + 50) + 'h14M' + (X + 5) + ' ' + (y + 58) + 'h14', c.grey, 1.4); }); };
    var packs = function (y, fill) { return d.many(12, function (q) { var X = x + 24 + (q % 6) * 37.4, Y = y + 74 + Math.floor(q / 6) * 58; return T.box(X, Y, 32, 48, 4, fill, 1.4) + d.line('M' + X + ' ' + (Y + 14) + 'h32M' + (X + 16) + ' ' + Y + 'v14', 0, 1.2); }); };
    var name = function (y, h, a, col) { return T.row(x + 24, y + 16, 40, a, 26, { b: 2, c: col }); };
    var files = function (id, fill, st, col) { return T.g(id, T.svg(body(yf, hf, fill, st) + sheets(yf, '#fff')) + T.t(x + 24, yf + 24, 'App<br>files', 25, { b: 2, c: col }), x + w / 2, yf + hf / 2); };
    var libs = function (id, fill, st, col, pk) { return T.g(id, T.svg(body(yl, hl, fill, st) + packs(yl, pk)) + name(yl, hl, 'Libraries', col), x + w / 2, yl + hl / 2); };
    var side = function (id, y, h, a, col) { return T.g(id, T.svg(d.line('M' + (x + w + 14) + ' ' + (y + 8) + 'h12v' + (h - 16) + 'h-12', col, 3)) + T.row(x + w + 32, y, h, a, 21, { b: 2, c: col })); };
    s += T.svg(T.box(x - 12, G, w + 24, 16, 3, c.mid, 1.6)) + T.svg(body(yb, hb, c.blue) + d.many(9, function (q) { return d.disc(x + 34 + q * 25, yb + hb - 26, 4, '#fff', 1.3); }));
    s += T.g('bk', T.svg(T.box(x, yb, w, hb, 7, c.green, 1.8, OK) + [[0, 0], [w - 16, 0], [0, hb - 12], [w - 16, hb - 12]].map(function (q) { return T.box(x + q[0], yb + q[1], 16, 12, 2, OK, 0); }).join('') + d.many(9, function (q) { return d.disc(x + 34 + q * 25, yb + hb - 26, 4, '#fff', 1.3); }))) + T.row(x + 24, yb + 18, 40, 'Linux, Python', 26, { b: 2 });
    s += T.g('fl', files('f0', '#F4F7FC', '#24345A', '#24345A') + files('f1', c.clay, c.red, T.CLAY) + files('f2', '#BFD5F7', '#2E5FB4', '#1D3F7C'), 0, 0) + T.g('lb', libs('l0', '#F4F7FC', '#24345A', '#24345A', '#DCE6F6') + libs('l1', c.clay, c.red, T.CLAY, '#fff') + libs('l2', c.green, OK, '#1F5B3E', '#fff'), 0, 0);
    s += side('s0', yf, hf, 'New', T.CLAY) + side('s1', yl, hl, 'Again', T.CLAY);
    // two lines in the wrong order
    s += T.g('sw', T.svg(d.line('M' + (x + w + 18) + ' ' + (yl + 110) + 'c34 30 34 110 0 146', c.red, 3.4) + d.line('M' + (x + w + 18) + ' ' + (yl + 122) + 'v-12h13M' + (x + w + 18) + ' ' + (yl + 244) + 'v12h13', c.red, 3.4)));
    s += [[yb + hb / 2, 'k0'], [yf - k.OPEN19.up * 0 - 0 + hf / 2, 'k1']].map(function (q, i) { var Y = i ? yf + k.OPEN19.down + 0 - hl / 2 + 0 : q[0]; return T.g(q[1], T.svg(T.tick(x + w + 28, i ? yb - gap - hl / 2 : q[0], 17)), x + w + 28, i ? yb - gap - hl / 2 : q[0]); }).join('') + T.g('k2', T.row(x + w + 14, yb - 2 * gap - hl - hf, hf, 'New', 23, { b: 2, c: T.BLUE }));
    return T.top('h0', '', 'Steps of the build') + T.top('h1', '', 'Made again each time', T.CLAY) + T.top('h2', '', 'Only one is new', OK) + s;
  };
  var MIN = ['0:00', '2:00', '4:00', '6:00', '8:00', '10:00', '11:00'];
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, C = T.dark, clock = function (p, Y) { return T.svg(T.box(x, Y, w, 82, 11, '#2C3444', 0)) + T.t(x + 16, Y + 10, 'Building', 20.5, { c: '#D9E1F0' }) + MIN.map(function (m, i) { return T.g(p + i, T.t(x + 16, Y + 36, m, 29, { b: 2, c: i === 6 ? C.bad : '#fff' })); }).join('') + T.row(x + w - 116, Y + 38, 34, 'minutes', 20.5, { c: '#D9E1F0', w: 100, al: 'right' }); };
    return T.g('c0', T.t(x, y + 36, '$ <span style="color:#fff">█</span>', 21.5, { c: '#D9E1F0' }), x, y) + T.did('w0', x, y - 4, '1 word corrected') + T.cmd('c1', x, y - 4, '$ docker build .') + T.g('q1', clock('m', y + 36)) + T.did('w1', x, y + 128, '1 word is wrong', { bad: 1 })
      + T.cmd('c2', x, y + 178, '$ docker build .') + T.g('q2', clock('n', y + 218)) + T.g('dy', T.svg(T.box(x, y + 326, w, 116, 11, '#4A2B2B', 0)) + T.t(x + 16, y + 338, '20 times each day', 21.5, { c: '#fff' }) + T.g('hr', T.t(x + 16, y + 370, 'More than', 20.5, { c: '#D9E1F0' }) + T.t(x + 16, y + 396, '3 hours', 29, { b: 2, c: C.bad })));
  };
  sc = k.scr({ id: 'i19', open: 1, pair: 'cu3-desk', clean: 1, tag: 'Ines, developer', title: 'Terminal', dark: 1, sad: [2, '@wrong'], three: [5, '@word'], off: [7, '@dockerfile'], ray: [1, '@corrects'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 540,
    cue: { want: ['Some seconds', [1, '@starts']], got: ['Eleven minutes', [2, '@eleven']] }, panel: panel, body: body });
  sc.play('c0', {}, [[1, '@starts', { o: 0 }, 120, 100]]); sc.play('w0', { in: 1 }, [[1, '@corrects'], [1, '@starts', { o: 0 }, 160]]);
  sc.play('c1', { in: 1 }, [[1, '@starts', , , 200]]); sc.play('q1', { in: 1 }, [[1, '@build']]);
  MIN.forEach(function (_, i) {
    sc.play('m' + i, i ? { o: 0 } : {}, (i ? [i === 6 ? [2, '@eleven', { o: 1 }, 60] : [1, '@build', { o: 1 }, 60, -300 * i]] : []).concat(i === 6 ? [] : [i === 5 ? [2, '@eleven', { o: 0 }, 60] : [1, '@build', { o: 0 }, 60, -300 * (i + 1)]]));
    sc.play('n' + i, i ? { o: 0 } : {}, (i ? [[3, '@waits', { o: 1 }, 60, -260 * i]] : []).concat(i === 6 ? [] : [[3, '@waits', { o: 0 }, 60, -260 * (i + 1)]]));
  });
  sc.play('w1', { in: 1 }, [[2, '@word']]); sc.play('c2', { in: 1 }, [[3, '@word']]); sc.play('q2', { in: 1 }, [[3, '@waits', , , 200]]); sc.play('dy', { in: 1 }, [[4, '@twenty']]); sc.play('hr', { o: 0 }, [[4, '@three', { o: 1 }, 260]]);
  // the tower
  sc.play('h0', {}, [[5, '@installs', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[5, '@installs', { o: 1 }, 260, -180], [7, '@dockerfile', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[7, '@order', { o: 1 }, 260]]);
  sc.play('f0', {}, [[5, '@file', { o: 0 }, 220]]); sc.play('f1', { o: 0 }, [[5, '@file', { o: 1 }, 220], [7, '@dockerfile', { o: 0 }, 220]]); sc.play('f2', { o: 0 }, [[7, '@dockerfile', { o: 1 }, 220]]);
  sc.play('l0', {}, [[5, '@installs', { o: 0 }, 220]]); sc.play('l1', { o: 0 }, [[5, '@installs', { o: 1 }, 220], [7, '@dockerfile', { o: 0 }, 220]]); sc.play('l2', { o: 0 }, [[7, '@dockerfile', { o: 1 }, 220]]);
  sc.play('s0', { o: 0 }, [[5, '@file', { o: 1 }, 220], [6, '@two', { o: 0 }, 200]]); sc.play('s1', { o: 0 }, [[5, '@again', { o: 1 }, 220], [6, '@two', { o: 0 }, 200]]); sc.play('sw', { o: 0 }, [[6, '@two', { o: 1 }, 260, -200], [7, '@dockerfile', { o: 0 }, 180]]);
  var O = k.OPEN19; sc.play('fl', {}, [[7, '@order', { y: O.up }, 700]]); sc.play('lb', {}, [[7, '@order', { y: O.down }, 700]]); sc.play('bk', { o: 0 }, [[7, '@dockerfile', { o: 1 }, 220]]);
  ['k0', 'k1'].forEach(function (q, i) { sc.play(q, { s: .4, o: 0 }, [[7, '@decides', { s: 1, o: 1 }, 260, -200 * i]]); }); sc.play('k2', { o: 0 }, [[7, '@decides', { o: 1 }, 260, -400]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Dockerfile'], ['The list of steps', 'that packs your app'], { on: 7, wait: '@dockerfile+800' }, '@list+700', 104) + t.promise(92, 400, [['Write a Dockerfile', '@write'], ['Find the slow step', '@find'], ['Put the steps in the right order', '@put']], 8) };
  };
})();
