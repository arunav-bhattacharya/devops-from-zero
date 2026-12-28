/* Step 1, the opening in three parts: Max at his desk at night, the alarms of the Bookshop on his phone, and behind the scene a long row of dominoes that all lie down. The first piece, far at the back, is the network box. At the title the full row stands in one green frame, and the first piece is large, green and in front. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', NAMES = ['web-17', 'web-31', 'web-21', 'web-14', 'web-13', 'web-33', 'web-23'];
  var PL = (window.PEOPLE || {}).places; if (PL && PL['max-office']) PL['max-office'] = Object.assign({}, PL['max-office'], { screen: false });      // his laptop shows nothing here: the alarms are on the phone, so no light goes out of the laptop
  var panel = function (B, T) {
    var d = T.d, x = B.x + 16, w = B.w - 32, bot = B.y + 632, r = k.domino(d, x, bot, w, NAMES), cx = B.x + B.w / 2, fy = r.top[1] - 98, fr = B.y + 92, g = 'k';
    var row = T.svg(r.s) + T.g('rn', r.names.map(function (q) { return T.row(q[1], q[2], q[3], q[0], q[4], { b: 1 }); }).join(''));
    return T.top('h0', '', 'All these servers are healthy') + T.top('h1', '', 'The first piece came late', T.CLAY) + T.top('h2', '', 'One incident', OK)
      + T.g('fr', T.svg(T.box(B.x + 2, fr, B.w - 4, 540, 16, '#EAF5EE', 4, OK)))
      + T.g('rw', row, cx, bot)
      + T.g('p0', T.svg(T.box(cx - 26, fy, 52, 94, 7, '#fff', 1.6) + d.line('M' + (cx - 20) + ' ' + (fy + 47) + 'h40', 0, 1.4) + d.disc(cx, fy + 24, 4, '#24345A', 0) + d.disc(cx, fy + 70, 4, '#24345A', 0)))
      + T.g('p1', T.svg(T.box(cx - 26, fy, 52, 94, 7, '#F6D5CB', 2.6, '#B24A31') + d.line('M' + (cx - 20) + ' ' + (fy + 47) + 'h40', '#B24A31', 1.4) + d.disc(cx, fy + 24, 4, '#B24A31', 0) + d.disc(cx, fy + 70, 4, '#B24A31', 0) + T.cross(cx + 26, fy + 2, 12)))
      + T.g('nm', T.t(cx + 46, fy + 14, 'network box', 22, { b: 2, c: T.CLAY }) + T.t(cx + 46, fy + 42, 'rack-7', 22, { b: 2, c: T.CLAY })) + T.g('ck', T.svg(d.clock ? d.disc(B.x + 44, fy + 46, 17, '#fff', 1.8) + d.line('M' + (B.x + 44) + ' ' + (fy + 36) + 'v10l7 5', 0, 2) : '') + T.row(B.x + 70, fy + 30, 32, '01:42:32', 23, { b: 2, c: T.CLAY }))
      + T.g('bg', T.svg(T.box(cx - 170, bot - 262, 340, 240, 16, '#CFE8DF', 3, OK) + d.line('M' + (cx - 150) + ' ' + (bot - 116) + 'h300', OK, 2) + [-60, 0, 60].map(function (v) { return d.disc(cx + v, bot - 69, 13, OK, 0); }).join('') + T.tick(cx + 170, bot - 262, 21)) + T.row(cx - 170, bot - 236, 44, 'network box', 36, { b: 2, c: '#1F5B3E', w: 340, al: 'center' }) + T.row(cx - 170, bot - 188, 44, 'rack-7', 36, { b: 2, c: '#1F5B3E', w: 340, al: 'center' }), cx, bot - 142);
  };
  var LIST = ['web-17', 'web-31', 'web-21', 'web-14', 'web-13', 'web-33'];
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, clk = function (id, s) { return T.g(id, T.row(x + w - 80, y - 2, 50, s, 24, { b: 1, c: T.MUT, w: 80, al: 'right' })); }, num = function (id, s) { return T.g(id, T.row(x, y - 6, 50, s, 40, { b: 2, c: s === '300' ? T.CLAY : 0 })); };
    return clk('c0', '01:40') + clk('c1', '01:44') + clk('c2', '02:20') + ['1', '40', '120', '210', '300'].map(function (s, i) { return num('n' + i, s); }).join('') + T.row(x, y + 40, 30, 'alarms', 22, { c: T.MUT })
      + LIST.map(function (q, i) { var yy = y + 82 + i * 62; return T.g('a' + i, T.svg(T.box(x, yy, w, 54, 11, '#F1F4F9', 1.2, '#B7C3D6')) + T.t(x + 14, yy + 3, q, 20.5, { b: 2 }) + T.t(x + 14, yy + 26, 'does not answer', 20, { c: T.MUT }), x + w / 2, yy + 27); }).join('');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'max-office', clean: 1, screen: 'phone', tag: 'Max, on call', app: 'Bookshop', icon: function (x, y) { return k.known('bookshop', x, y, 30); }, field: false, sad: [2, '@different'], three: [4, '@servers'], off: [6, '@cure'], fade: 500,
    cue: { want: ['One incident', [3, '@fault']], got: ['300 alarms', [3, '@other']] }, panel: panel, body: body });
  var turn = function (id, a, b) { sc.play(id, a ? { o: 0 } : {}, (a ? [[a[0], a[1], { o: 1 }, 160, a[2] || 0]] : []).concat(b ? [[b[0], b[1], { o: 0 }, 130, b[2] || 0]] : [])); };
  turn('c0', 0, [1, '@minutes']); turn('c1', [1, '@minutes', -140], [3, '@forty']); turn('c2', [3, '@forty', -140]);
  [[0, [1, '@phone']], [[1, '@phone', -140], [1, '@three']], [[1, '@three', -140], [1, '@hundred']], [[1, '@hundred', -140], [1, '@alarms']], [[1, '@alarms', -140], 0]].forEach(function (q, i) { turn('n' + i, q[0], q[1]); });
  LIST.forEach(function (q, i) { sc.play('a' + i, i ? { in: 1 } : {}, i ? [[1, '@phone', {}, 260, -i * 330]] : []); });
  turn('h0', 0, [5, '@own']); turn('h1', [5, '@own', -180], [6, '@cure']); turn('h2', [6, '@cure', -900]);
  sc.play('p0', {}, [[4, '@dead', { o: 0 }, 200]]); sc.play('p1', { o: 0 }, [[4, '@dead', { o: 1 }, 200, 120], [6, '@cure', { o: 0 }, 200]]); sc.play('nm', { o: 0 }, [[4, '@network', { o: 1 }, 260], [6, '@cure', { o: 0 }, 200]]); sc.play('ck', { o: 0 }, [[5, '@late', { o: 1 }, 260], [6, '@cure', { o: 0 }, 200]]);
  sc.play('rn', {}, [[6, '@cure', { o: 0 }, 160]]);      // the small row at the title has no names: nobody could read them
  sc.play('rw', {}, [[6, '@cure', { y: -290, s: .56 }, 700, -500]]); sc.play('fr', { o: 0 }, [[6, '@group', { o: 1 }, 420]]); sc.play('bg', { s: .5, o: 0 }, [[6, '@cure', { s: 1, o: 1 }, 460, -1000]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html.replace('>9:41<', '><') + t.name(84, 86, ['Group', 'the alarms'], ['Many alarms, one cause:', 'one incident'], { on: 6, wait: '@cure+800' }, '@same+300', 100) + t.promise(92, 446, [['Ten alarms by hand', '@hand']], 7) + t.promise(92, 493, [['Three hundred with a script', '@script']], 7) + t.promise(92, 540, [['Count its mistakes', '@count']], 8) };
  };
})();
