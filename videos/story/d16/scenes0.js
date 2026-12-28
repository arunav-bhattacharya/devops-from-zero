/* Step 1, the opening in three parts: Zoe in the library, her laptop with the list, the task and the attack, and behind the scene a ring binder that is open at page 1 of 4.
   Pages 2, 3 and 4 stick together, in red: 82 not read. At the title all four pages lie open side by side, with the sum 112 in green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y + 112, by = y + 330;
    var pg = function (px, py, n, c) { return T.t(x + px + (px > 100 ? 28 : 12), y + py + 10, 'Page ' + n, 21, { c: T.MUT }) + T.row(x + px, y + py + 48, 60, c, 50, { b: 2, w: 146, al: 'center' }); };
    var sum = function (id, fill, st, a, b, c, w) { return T.g(id, T.svg(T.box(x, by, 345, 96, 12, fill, 1.8, st)) + T.row(x + 18, by, 96, a, 60, { b: 2, c: c }) + T.row(x + w, by, 96, b, 27, { b: 1, c: c })); };
    return T.top('h0', '', 'Page 1 of 4') + T.top('h1', '', 'Nobody saw the rest', T.CLAY) + T.top('h2', '', 'All four pages', OK)
      + T.svg(AP.binder(d, x, y, 'board')) + T.g('lb', T.t(x + 24, y + 30, 'The list of', 21, { c: T.MUT }) + T.t(x + 24, y + 58, 'fjord-shop', 24, { b: 2 }))
      + T.g('st', T.svg(AP.binder(d, x, y, 'stuck')) + [['Page 2', 30], ['Page 3', 30], ['Page 4', 22]].map(function (q, i) { return T.row(x + 196, y + 194 + i * 33, 33, q[0], 21, { b: 1, c: T.CLAY }) + T.row(x + 184, y + 194 + i * 33, 33, q[1], 22, { b: 2, c: T.CLAY, w: 134, al: 'right' }); }).join(''))
      + T.g('p1', T.svg(AP.binder(d, x, y, 'first')) + pg(184, 16, 1, 30))
      + T.g('op', T.svg(AP.binder(d, x, y, 'open')) + pg(17, 16, 1, 30) + pg(184, 16, 2, 30) + pg(17, 160, 3, 30) + pg(184, 160, 4, 22) + T.svg([[143, 28], [310, 28], [143, 172], [310, 172]].map(function (q) { return T.tick(x + q[0], y + q[1], 11); }).join('')))
      + sum('s1', '#F6D5CB', '#B24A31', '82', 'not read', T.CLAY, 104) + sum('s2', '#CFE8DF', '#7FB59B', '112', 'names, all read', '#1F5B3E', 138);
  };
  // the laptop: the library, the script, the task, the attack, the number on GitHub
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, dash = function (id, yy, h, s) { return T.g(id, T.svg(T.dash(x, yy, w, h, 12)) + T.row(x, yy, h, s, 21, { c: T.MUT, w: w, al: 'center' })); };
    return T.g('l0', T.note('ln', x, y, w, ['The image library:', 'it lets strangers in'], 'bad'))
      + T.svg(T.box(x, y + 88, w, 122, 12, '#15171A', 0)) + T.row(x + 14, y + 98, 32, T.mono('uv run gh_repos.py \\'), 20, { c: '#E9EBEE' }) + T.row(x + 14, y + 126, 32, T.mono('&nbsp;&nbsp;fjord-shop'), 20, { c: '#E9EBEE' }) + T.g('out', T.row(x + 14, y + 162, 38, '30 repositories', 27, { b: 2, c: '#fff' }))
      + dash('d1', y + 222, 98, 'The task') + T.sum('t0', x, y + 222, w, 'Repair the library', '0 of 30') + T.sum('t1', x, y + 222, w, 'Repair the library', '30 of 30', { ok: 1 })
      + T.note('at', x, y + 332, w, ['photo-import:', 'a stranger was in'], 'bad')
      + T.sum('ct', x, y + 420, w, 'On the website of GitHub', '112 repositories', { hot: 1, z: 29 });
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'zoe-library', clean: 1, tag: 'Zoe, engineer', title: 'Her laptop', sad: [4, '@breaks'], three: [6, '@answer'], off: [7, '@api'], ray: [1, '@fault'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 560,
    cue: { want: ['112 repositories', [5, '@twelve']], got: ['Only 30', [6, '@only']] }, panel: panel, body: body });
  sc.play('l0', { o: 0 }, [[1, '@fault', { o: 1 }, 260]]); sc.play('out', { o: 0 }, [[2, '@thirty', { o: 1 }, 260]]);
  sc.play('d1', {}, [[3, '@team', { o: 0 }, 160]]); sc.play('t0', { o: 0 }, [[3, '@team', { o: 1 }, 240, -160], [3, '@closes', { o: 0 }, 180]]); sc.play('t1', { o: 0 }, [[3, '@closes', { o: 1 }, 260, -120]]);
  sc.play('at', { o: 0 }, [[4, '@breaks', { o: 1 }, 260]]); sc.play('ct', { o: 0 }, [[5, '@count', { o: 1 }, 260]]);
  [[null, [6, '@nobody']], [[6, '@nobody'], [7, '@api']], [[7, '@list'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  sc.play('p1', {}, [[7, '@list', { o: 0 }, 220]]); sc.play('st', {}, [[7, '@list', { o: 0 }, 220]]); sc.play('lb', {}, [[7, '@list', { o: 0 }, 160]]); sc.play('op', { o: 0 }, [[7, '@list', { o: 1 }, 300, -120]]);
  sc.play('s1', { o: 0 }, [[6, '@nobody', { o: 1 }, 260], [7, '@list', { o: 0 }, 180]]); sc.play('s2', { o: 0 }, [[7, '@list', { o: 1 }, 260, -200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Read an API', 'to its last page'], ['An API, a door for programs,', 'gives a long list page by page'], { on: 7, wait: '@api+800' }, '@list', 78) + t.promise(92, 400, [['All pages of an API', '@last'], ['A time limit for each request', '@time'], ['A test with no network', '@test']], 8) };
  };
})();
