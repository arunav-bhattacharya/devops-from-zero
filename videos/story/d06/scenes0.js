/* Step 1, the opening in three parts: Victor at his desk, on his laptop the page of the shop with numbers that stand still, and behind the scene the drawer with three locks: owner, group, others.
   After one start with sudo, the lock of the owner has the key of root, and the job stands in front of it with its own key. At the title the key of the job is in the lock, green, and 411 lies in the drawer. */
(function () {
  var k = KIT, S = k.S, t = k.studio, D = k.D6, sc, OK = '#23614A';
  var DY = 92;
  var C = function (c, q, w) { return '<span style="color:' + c + (w ? ';font-weight:700' : '') + '">' + q + '</span>'; }, G = '#3FD36B', PR = C(G, '➜', 1) + ' ';
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, RH = 43, y2 = y + 330;
    var row = function (i, v, c, bold) { return T.row(x + 12, y + 56 + i * RH, RH - 6, v, 21, { w: w - 24, al: 'right', b: bold, c: c }); };
    return T.row(x, y, 40, 'Sales in December', 24, { b: 2 }) + T.svg(D.BOOKS.slice(0, 4).map(function (_, i) { return T.box(x, y + 54 + i * RH, w, RH - 4, 8, '#F3F6FB', 0); }).join('')) + D.BOOKS.slice(0, 4).map(function (q, i) { return T.row(x + 12, y + 56 + i * RH, RH - 6, q, 21) + row(i, D.OLD[i], 0, 1); }).join('')
      + T.g('wh', T.svg(T.box(x, y + 228, w, 84, 11, '#E8EFFA', 1.4)) + T.t(x + 14, y + 238, 'The Winter Harbour', 22, { b: 1 }) + T.t(x + 14, y + 270, 'Copies sold', 20.5, { c: T.MUT }) + T.row(x + w - 92, y + 252, 54, '3', 46, { b: 2, w: 78, al: 'right' }))
      + T.g('w2', T.svg(T.box(x, y + 228, w, 84, 11, '#F6D5CB', 1.4)) + T.t(x + 14, y + 238, 'The Winter Harbour', 22, { b: 1 }) + T.t(x + 14, y + 270, 'Really sold: <span style="font-weight:700">411</span>', 21, { c: T.CLAY, b: 1 }) + T.row(x + w - 92, y + 252, 54, '3', 46, { b: 2, w: 78, al: 'right', c: T.CLAY }))
      // the days: 1 to 10
      + T.g('dy', T.row(x, y2 + 6, 34, 'December', 21, { b: 1, c: T.MUT }) + T.svg(T.d.many(10, function (i) { return T.box(x + i % 5 * (w + 8) / 5, y2 + 46 + Math.floor(i / 5) * 66, (w + 8) / 5 - 8, 58, 9, '#F3F6FB', 1.2, '#A9B9D6'); })) + T.d.many(10, function (i) { return T.row(x + i % 5 * (w + 8) / 5, y2 + 46 + Math.floor(i / 5) * 66, 58, i + 1, 23, { b: 1, w: (w + 8) / 5 - 8, al: 'center' }); }))
      + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { var c = (w + 8) / 5, X = x + i % 5 * c, Y = y2 + 46 + Math.floor(i / 5) * 66; return T.g('d' + i, T.svg(T.box(X, Y, c - 8, 58, 9, i ? '#F6D5CB' : '#CFE0F7', 1.6)) + T.row(X, Y, 58, i + 1, 23, { b: 2, w: c - 8, al: 'center', c: i ? T.CLAY : 0 })); }).join('')
      // the terminal of the first of the month
      + T.g('tm', T.svg(T.box(x, y2, w, 188, 13, '#15171A', 0)) + T.row(x + 14, y2 + 8, 30, 'December 1', 20.5, { c: '#A9B4C6' }))
      + T.g('t1', T.cmd('c1', x + 14, y2 + 44, PR + C(G, 'sales-report')) + T.row(x + 14, y2 + 76, 32, T.mono('Permission denied'), 20.5, { c: '#F4A79A' })) + T.g('t2', T.cmd('c2', x + 14, y2 + 112, PR + C(G, 'sudo') + ' ' + C(G, 'sales-report'))) + T.g('t3', T.row(x + 14, y2 + 144, 32, T.mono('... 41 books'), 20.5, { c: '#E9EBEE' }));
  };
  var panel = function (B, T) {
    var d = T.d, W = 345, x = B.x, y = B.y + DY, s = '';
    s += T.top('h0', '', 'One file, three locks') + T.top('h1', '', 'The key of root', T.CLAY) + T.top('h2', '', 'The key of the job', OK);
    // the paper is higher here: name and number
    s += T.svg(d.box(x + 24, y - 14, W - 48, 86, 6, '#fff', 1.6)) + T.row(x + 38, y - 8, 32, D.F12, 20.5, { c: T.MUT }) + T.g('n0', T.row(x + 38, y + 24, 42, 'Winter Harbour', 22, { b: 1 }) + T.row(x + 38, y + 24, 42, '3', 34, { b: 2, w: W - 76, al: 'right', c: T.CLAY })) + T.g('n1', T.row(x + 38, y + 24, 42, 'Winter Harbour', 22, { b: 1 }) + T.row(x + 38, y + 24, 42, '411', 34, { b: 2, w: W - 76, al: 'right', c: OK }));
    s += T.svg(d.box(x, y + 68, W, 224, 12, d.c.mid, 1.7) + d.many(3, function (i) { return d.box(x + 9 + i * 112, y + 79, 103, 202, 7, d.c.pale, 1.2); })) + D.L3.map(function (q, i) { return T.row(x + 9 + i * 112, y + 84, 32, q, 21, { b: 2, w: 103, al: 'center' }); }).join('');
    var lock = function (i, c) { return T.svg(D.padlock(x + 60.5 + i * 112, y + 148, 1.15, c)); }, name = function (i, q, c, yy) { return T.svg(T.box(x + 15 + i * 112, yy, 91, 31, 7, c, 0)) + T.row(x + 15 + i * 112, yy, 31, T.mono(q), 20.5, { b: 2, w: 91, al: 'center', c: '#fff' }); }, key = function (i, c) { return T.svg(D.key(x + 60.5 + i * 112, y + 224, 1, c)); };
    s += lock(0, '#8EA3C6') + lock(1, '#8EA3C6') + lock(2, '#8EA3C6') + T.g('k1', key(1, '#8794AE') + name(1, 'root', '#75829B', y + 242)) + T.g('k2', key(2, '#8794AE') + name(2, 'all', '#75829B', y + 242));
    s += T.g('kr', lock(0, '#B24A31') + key(0, '#B24A31') + name(0, 'root', '#B24A31', y + 242), x + 60, y + 224) + T.g('kg', lock(0, d.c.ok) + key(0, d.c.ok) + name(0, 'report', d.c.ok, y + 242), x + 60, y + 224);
    s += T.g('g1', key(1, '#8794AE') + name(1, 'report', '#75829B', y + 242));
    // the job with its own key, in front of the drawer
    var jy = y + 330;
    s += T.g('jb', T.svg(T.box(x, jy, W, 186, 13, '#fff', 1.6) + D.gear(x + 60, jy + 62, 44, d.c.ok, '#fff', '#24345A') + D.key(x + 312, jy + 142, 1.15, d.c.ok)) + T.t(x + 126, jy + 28, 'The nightly job', 24, { b: 2 }) + T.t(x + 126, jy + 62, 'User: ' + T.mono('report'), 21, { b: 1, c: OK }));
    s += T.g('no', T.svg(T.cross(x + 34, jy + 148, 15)) + T.row(x + 60, jy + 128, 40, 'Its key does not fit', 24, { b: 2, c: T.CLAY })) + T.g('ys', T.svg(T.tick(x + 34, jy + 148, 15)) + T.row(x + 60, jy + 128, 40, 'Writes each night', 24, { b: 2, c: OK }));
    return s;
  };
  k.dir = '';
  sc = k.scr({ id: 'o6', open: 1, pair: 'victor-office', clean: 1, title: 'Bookshop', tag: 'Victor, engineer', sad: [3, '@sold'], three: [5, '@worked'], off: [7, '@users'], ray: [1, '@sales'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 560,
    cue: { want: ['New numbers each night', [1, '@shows']], got: ['Nine days old', [1, '@nine']] }, panel: panel, body: body });
  k.dir = '~';
  var one = function (id, on, off) { sc.play(id, on ? { o: 0 } : {}, (on ? [[on[0], on[1], { o: 1 }, 220, on[2] || 0]] : []).concat(off ? [[off[0], off[1], { o: 0 }, 180, off[2] || 0]] : [])); }, T4 = [4, '@started'], i;
  one('dy', 0, T4); for (i = 0; i < 10; i++) one('d' + i, i ? [1, '@same', -i * 190] : 0, T4);
  one('w2', [3, '@four']); one('wh', 0, [3, '@four']);
  one('tm', T4); one('t1', [4, '@rights']); one('t2', [5, '@sudo', 260]); one('t3', [5, '@worked', 300]);
  one('h0', 0, [5, '@root', 160]); one('h1', [5, '@root'], [7, '@users', 500]); one('h2', [7, '@may']);
  one('n0', 0, [7, '@decide']); one('n1', [7, '@decide', -200]);
  one('kr', [5, '@belongs', -260], [7, '@decide']); one('kg', [7, '@decide', -200]); one('k1', [5, '@belongs', -260], [7, '@decide']); one('g1', [7, '@decide', -200]); one('k2', 0);
  one('jb', [6, '@nightly']); one('no', [6, '@cannot'], [7, '@users', 300]); one('ys', [7, '@decide', -600]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 74, ['Users and', 'permissions'], ['Who you are, and what', 'you may do with a file'], { on: 7, wait: '@users+800' }, '@who+500', 92) + t.promise(92, 470, [['Read who may use a file', '@read'], ['Repair the owner', '@repair'], ['Let systemd run the job', '@systemd']], 8) };
  };
})();
