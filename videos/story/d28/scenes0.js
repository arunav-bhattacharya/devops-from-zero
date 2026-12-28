/* Step 1, the opening in three parts: Leo at his desk, the terminal of his laptop with the build that stops, and behind the scene a screw with a cross in its head, the old build file, and a flat screwdriver, the new Gradle.
   They do not fit. At the title the screw has its own screwdriver on a cord, with the name gradlew. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y + 150, v = function (w) { return T.svg(k.screw(d, x, y, w)); };
    var tag = function (id, yy, s, fill, c) { return T.g(id, T.svg(T.box(x + 148, y + yy, 197, 46, 9, fill, 1.6)) + T.row(x + 148, y + yy, 46, s, 23, { b: 2, c: c, w: 197, al: 'center' }), x + 246, y + yy + 23); };
    return T.top('h0', '', 'The build file is old') + T.top('h1', '', 'They do not fit', T.CLAY) + T.top('h2', '', 'The guide: no version', T.CLAY) + T.top('h3', '', 'The correct tool', OK)
      + v('wood') + T.g('d0', v('head')) + T.g('dr', v('headR')) + T.g('dg', v('headG'))
      + T.g('fl', v('flat') + T.svg('')) + T.g('t0', v('tipF')) + T.g('t1', v('tipR')) + T.g('gp', v('gap')) + tag('nw', 6, 'The new Gradle', '#fff', T.INK)
      + T.g('cr', v('cross')) + T.g('t2', v('tipC')) + T.g('tu', v('turn')) + tag('gw', 12, 'gradlew', d.c.green, '#1F5B3E')
      + T.svg(T.box(x + 118, y + 340, 210, 46, 9, '#fff', 1.6)) + T.row(x + 118, y + 340, 46, 'The build file', 23, { b: 2, w: 210, al: 'center' });
  };
  // the terminal: the command, the error, the three other laptops, the evening
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, C = function (c, q) { return '<span style="color:' + c + '">' + q + '</span>'; }, g = (w - 24) / 3;
    var lap = function (i) { var lx = x + i * (g + 12); return T.box(lx + 4, y + 286, g - 8, 58, 7, '#24402F', 1.6, '#8FD6A6') + '<path d="M' + (lx + 2) + ' ' + (y + 351) + 'h' + (g - 4) + '" stroke="#A9B0BD" stroke-width="5" stroke-linecap="round"/>' + T.tick(lx + g / 2, y + 315, 13); };
    return T.g('jb', T.svg(T.box(x, y, w, 92, 12, '#2C3444', 0)) + T.row(x + 16, y + 12, 30, 'Your job today', 20.5, { c: T.dark.dim }) + T.row(x + 16, y + 44, 36, 'Build the app', 25, { c: '#fff', b: 2 })) + T.g('gd', T.row(x, y, 30, 'The guide says', 20.5, { c: T.dark.dim }) + T.row(x, y + 30, 32, '1. Install Gradle', 22, { c: '#fff' }) + T.row(x, y + 60, 32, '2. Type the command', 22, { c: '#fff' }))
      + T.cmd('c1', x, y + 108, C('#3FD36B', '➜') + ' ' + C('#3FD36B', 'gradle') + ' build')
      + T.card2('er', x, y + 150, w, 'build.gradle line: 2', 'BUILD FAILED', 'bad')
      + T.g('ot', T.row(x, y + 244, 32, 'All other laptops', 21, { c: '#fff', b: 1 }) + T.svg([0, 1, 2].map(lap).join('')) + T.row(x, y + 362, 32, 'BUILD SUCCESSFUL', 21, { c: T.dark.ok, b: 2, w: w, al: 'center' }))
      + T.card2('ev', x, y + 410, w, 'In the evening', 'The team waits', 'bad');
  };
  sc = k.scr({ id: 'o28', open: 1, pair: 'leo-office', clean: 1, dark: 1, title: 'Terminal', tag: 'Leo, developer', sad: [3, '@stops'], three: [6, '@good'], off: [8, '@video'], ray: [1, '@different'], x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, fade: 580,
    cue: { want: ['Build successful', [1, '@easy']], got: ['Build failed, line 2', [3, '@stops']] }, panel: panel, body: body });
  sc.play('jb', {}, [[2, '@guide', { o: 0 }, 160]]); sc.play('gd', { o: 0 }, [[2, '@guide', { o: 1 }, 260, -180]]); sc.play('c1', { in: 1 }, [[2, '@command']]); sc.play('er', { in: 1 }, [[3, '@stops']]); sc.play('ot', { in: 1 }, [[4, '@other']]); sc.play('ev', { in: 1 }, [[5, '@evening']]);
  [[null, [6, '@new']], [[6, '@new'], [7, '@guide']], [[7, '@guide'], [8, '@video']], [[8, '@video'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  // the flat driver comes from above, and the two ends get red
  sc.play('d0', {}, []); sc.play('dr', { o: 0 }, [[6, '@new', { o: 1 }, 240, -160], [8, '@video', { o: 0 }, 160]]); sc.play('dg', { o: 0 }, [[8, '@video', { o: 1 }, 260, -160]]);
  sc.play('fl', { y: -46, o: 0 }, [[6, '@does', { y: 0, o: 1 }, 460], [8, '@video', { o: 0 }, 160]]); sc.play('nw', { o: 0 }, [[6, '@fit', { o: 1 }, 260], [8, '@video', { o: 0 }, 160]]);
  sc.play('t0', { o: 0 }, [[6, '@fit', { o: 1 }, 260], [8, '@video', { o: 0 }, 160]]); sc.play('t1', { o: 0 }, [[6, '@new', { o: 1 }, 240, -160], [8, '@video', { o: 0 }, 160]]); sc.play('gp', { o: 0 }, [[6, '@new', { o: 1 }, 240, -160], [8, '@video', { o: 0 }, 160]]);
  sc.play('cr', { y: -46, o: 0 }, [[8, '@video', { y: 0, o: 1 }, 420, -160]]); sc.play('t2', { o: 0 }, [[8, '@video', { o: 1 }, 260, -160]]); sc.play('gw', { o: 0 }, [[8, '@video', { o: 1 }, 260, -200]]); sc.play('tu', { o: 0 }, [[8, '@correct', { o: 1 }, 260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['What Gradle', 'does'], ['The same tool for each person,', 'and only the necessary work'], { on: 8, wait: '@video+800' }, '@build+500', 92) + t.promise(92, 400, [['Build with the correct Gradle', '@correct'], ['Read its tasks', '@read'], ['See which ones it skips', '@skips']], 8) };
  };
})();
