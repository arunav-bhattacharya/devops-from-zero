/* Step 1, the opening: Zoe in the train, her screen is GitHub: the release of today, then main with six changes of four people, each one red.
   Behind the scene a tower of three sieves. The finest one, the image, is on top, so all changes wait there, and one goes past the tower. At the title the coarse sieve is on top: one bad grain stays there, all others get to main. */
(function () {
  var k = KIT, S = k.S, t = k.studio, W = k.D.tower, sc, OK = '#2F7D55', PEOPLE = ['Tom', 'Olivia', 'Victor', 'Zoe', 'Olivia', 'Tom'], WHAT = ['Gift cards', 'New search', 'Faster cart', 'Book covers', 'Order mail', 'Price list'];
  var panel = function (B, T) {
    var d = T.d, x = B.x + 12, y = B.y + 100, H = W.pitch, sv = function (id, i, gap, name, min) { var Y = y + 84 + i * H; return T.g(id, T.svg(W.sieve(d, x, Y, gap)) + T.row(x + 18, Y, 42, name, 25, { b: 2 }) + T.row(x + 138, Y, 42, min, 21, { b: 1, w: 114, al: 'right', c: T.MUT })); }, ty = y + 456;
    return T.top('h0', '', 'The slow check first') + T.top('h1', '', 'Merged without it', T.CLAY) + T.top('h2', '', 'The quick check first', OK)
      + T.svg(W.frame(d, x, y)) + sv('s0', 0, 7, 'image', '14 min') + sv('s1', 1, 14, 'tests', '10 min') + sv('s2', 2, 27, 'style', '1 min')
      + T.g('p0', T.svg(W.pile(d, x + 134, y + 83, 13, d.c.deep))) + T.g('p1', T.svg(W.pile(d, x + 134, y + 83, 13, d.c.red)))
      + T.svg(W.tray(d, x, ty)) + T.g('tk', T.svg(W.tray(d, x, ty, 1))) + T.row(x + 10, ty, 46, 'main', 25, { b: 2 })
      + T.g('g0', T.svg(d.disc(x + 303, y + 40, 13, d.c.deep, 1.4))) + T.g('g1', T.svg(d.disc(x + 303, y + 40, 13, d.c.red, 1.4)))
      + T.g('bad', T.svg(d.disc(x + 134, y + 69, 14, d.c.red, 1.4))) + T.g('gd', T.svg(W.pile(d, x + 172, ty + 42, 9, d.c.deep, 2).replace(/r="7.5"/g, 'r="7"')))
      + T.g('ok', T.svg(T.tick(x + 292, ty + 23, 14)), x + 292, ty + 23) + T.t(x - 12, ty + 54, 'Example numbers', 20.5, { c: T.MUT });
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, s = '';
    s += T.g('rl', T.svg(T.box(x, y, w, 82, 12, '#EAF1FC', 1.2)) + T.t(x + 16, y + 11, 'Today', 21, { c: T.MUT }) + T.t(x + 16, y + 39, 'Release of the shop', 24, { b: 2 }));
    s += T.g('bt', T.svg(T.box(x, y + 98, w, 50, 12, T.BLUE, 0)) + T.row(x, y + 98, 50, 'Send the new version', 23, { b: 2, c: '#fff', w: w, al: 'center' })) + T.g('wt', T.svg(T.box(x, y + 98, w, 50, 12, '#F6D5CB', 1.4, T.CLAY)) + T.row(x, y + 98, 50, 'The release waits', 23, { b: 2, c: T.CLAY, w: w, al: 'center' }));
    s += T.g('mn', T.svg(k.logo('github', x + 14, y + 182, 26)) + T.row(x + 38, y + 164, 36, 'main', 24, { b: 2 })) + T.g('mr', T.svg(T.cross(x + 114, y + 182, 12)) + T.row(x + 134, y + 164, 36, 'The tests fail', 22, { b: 1, c: T.CLAY }));
    PEOPLE.forEach(function (p, i) { var Y = y + 208 + i * 50; s += T.g('c' + i, T.svg(T.box(x, Y, w, 44, 9, '#FFFFFF', 1.2, '#A9B9D6') + k.ink.portrait(x + 26, Y + 40, .4, p, 1, {}) + T.cross(x + w - 22, Y + 22, 11)) + T.row(x + 52, Y, 44, WHAT[i], 22, { b: 1 })); });
    return s;
  };
  sc = k.scr({ id: 'o25', open: 1, pair: 'zoe-train', clean: 1, screen: 'window', tag: 'Zoe, developer', title: 'Bookshop', sad: [2, '@red'], three: [4, '@checks'], off: [6, '@ci'], ray: [1, '@team'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 580,
    cue: { want: ['Main is green', [1, '@new']], got: ['Main is red', [2, '@red']] }, panel: panel, body: body });
  var one = function (id, on, off) { sc.play(id, on ? { o: 0 } : {}, (on ? [[on[0], on[1], { o: 1 }, 240, on[2] || 0]] : []).concat(off ? [[off[0], off[1], { o: 0 }, 180, off[2] || 0]] : [])); }, H2 = W.pitch * 2;
  one('bt', [1, '@send'], [3, '@release', 60]); one('wt', [3, '@release', -120]); one('mn', [2, '@main']); one('mr', [2, '@red']); PEOPLE.forEach(function (_, i) { one('c' + i, [2, '@six', -i * 130]); });
  // the slow check on top: the changes fall on it and wait; one goes past the tower, and it gets red only at its end
  one('h0', 0, [4, '@merged', 60]); one('h1', [4, '@merged', -160], [6, '@ci', 100]); one('h2', [6, '@row', -100]);
  sc.play('p0', { o: 0, y: -110 }, [[4, '@twenty', { o: 1, y: 0 }, 520], [4, '@weeks', { o: 0 }, 200, -200]]); sc.play('p1', { o: 0 }, [[4, '@weeks', { o: 1 }, 240], [6, '@ci', { o: 0 }, 200]]);
  sc.play('g0', { o: 0 }, [[4, '@merged', { o: 1 }, 120, 200], [4, '@merged', { y: 403 }, 700], [5, '@red', { o: 0 }, 160]]); sc.play('g1', { o: 0, y: 403 }, [[5, '@red', { o: 1 }, 200], [6, '@ci', { o: 0 }, 200]]);
  sc.play('s0', {}, [[6, '@pipeline', { y: H2 }, 620, -100]]); sc.play('s2', {}, [[6, '@pipeline', { y: -H2 }, 620, -100]]);
  sc.play('bad', { o: 0, y: -90 }, [[6, '@checks', { o: 1, y: 0 }, 460]]); sc.play('gd', { o: 0, y: -430 }, [[6, '@change', { o: 1, y: 0 }, 720]]); one('tk', [6, '@merge']); sc.play('ok', { s: .4, o: 0 }, [[6, '@merge', { s: 1, o: 1 }, 300]]);
  S[1] = function () { return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['A CI pipeline that', 'people wait for'], ['A row of checks for each change,', 'before the merge'], { on: 6, wait: '@pipeline+800' }, '@row+500', 70) + t.promise(92, 400, [['Put quick checks first', '@quick'], ['Make them faster', '@faster'], ['Stop a red merge', '@stop']], 7) }; };
})();
