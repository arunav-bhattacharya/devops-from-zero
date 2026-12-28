/* Step 1, the opening: Daniel in the café with the alarm on his phone, and behind the scene a ladder with five steps. He stands on the fifth one, the change, and the four steps below it are empty. The cause lies at the second one.
   At the title, the same ladder has a green tick on each of the four lower steps, and one green change on the fifth. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', RED = '#A03E28', NM = ['State', 'Events', 'Log', 'Way', 'Change'];
  var panel = function (B, T) {
    var d = T.d, x = B.x + 4, w = B.w - 8, y = B.y + 90, H = 396, LW = 252, ph = 74, Y = function (i) { return y + 10 + (4 - i) * 76; }, rx = x + LW + 14, rw = w - LW - 14, cy = y + H + 14, s = '', M = function (q) { return T.mono(q); };
    s += d.box(x + 8, y, 14, H, 7, '#E3D6C2', 1.5) + d.box(x + LW - 22, y, 14, H, 7, '#E3D6C2', 1.5);
    var step = function (id, i, st) { var F = { e: ['#fff', '#8794AE'], r: ['#F6D5CB', '#B24A31'], g: ['#CFE8DF', OK], o: ['#fff', '#24345A'] }[st], yy = Y(i); return T.g(id, T.svg((st === 'e' ? T.dash(x, yy, LW, ph - 12, 9) : d.box(x, yy, LW, ph - 12, 9, F[0], 1.8, F[1])) + (st === 'g' ? T.tick(x + LW - 28, yy + 31, 13) : st === 'r' ? T.cross(x + LW - 28, yy + 31, 13) : '')) + T.row(x + 18, yy, ph - 12, (i + 1) + '&nbsp; ' + NM[i], 25, { b: 2, c: st === 'e' ? '#52627F' : st === 'r' ? RED : st === 'g' ? '#1F5B3E' : 0 }), x + LW / 2, yy + 31); };
    var chip = function (id, j, a, kind) { var yy = Y(4) + j * 50; return T.g(id, T.svg(T.box(rx, yy, rw, 42, 8, kind ? '#CFE8DF' : '#F6D5CB', 1.4, kind ? OK : '#CF8F7C')) + T.row(rx, yy, 42, a, 21, { b: 1, w: rw, al: 'center', c: kind ? '#1F5B3E' : RED }), rx + rw / 2, yy + 21); };
    var same = function (id, j) { var yy = Y(3 - j) + 4; return T.g(id, T.svg(T.box(rx, yy, rw, 54, 8, '#F6D5CB', 1.4, '#CF8F7C')) + T.row(rx, yy, 54, 'Payment fails', 22, { b: 2, w: rw, al: 'center', c: RED }), rx + rw / 2, yy + 27); };
    var card = function (id, bg, st) { return T.svg(d.box(x, cy, w, 122, 11, bg, 1.8, st)); };
    return T.top('h0', '', 'Change after change', T.CLAY) + T.top('h1', '', 'Two hours later', T.CLAY) + T.top('h2', '', 'The cause: one line') + T.top('h3', '', 'Many faults, one look') + T.top('h4', '', 'Look first, then change', OK)
      + T.svg(s) + [0, 1, 2, 3].map(function (i) { return step('e' + i, i, 'e') + step('g' + i, i, 'g'); }).join('') + step('e4', 4, 'o') + step('r4', 4, 'r') + step('g4', 4, 'g')
      + T.g('me', T.svg(T.box(rx, Y(4) + 4, rw, 54, 8, '#DCE6F6', 1.4)) + T.row(rx, Y(4) + 4, 54, 'Daniel is here', 22, { b: 2, w: rw, al: 'center' }), rx + rw / 2, Y(4) + 30)
      + chip('c0', 0, 'Payment app') + chip('c1', 1, 'Database') + chip('c2', 2, 'Whole server') + T.g('cl', T.row(rx, Y(4) + 152, 40, '10:12 to 12:12', 22, { b: 2, w: rw, al: 'center', c: RED }))
      + same('f0', 0) + same('f1', 1) + same('f2', 2)
      + T.g('ln', card('a', '#fff', '#24345A') + T.svg(d.line('M' + (x + LW + 1) + ' ' + (Y(1) + 31) + 'h16V' + cy, '#B24A31', 2.4)) + T.row(x + 18, cy + 8, 32, 'One line in the events', 22, { b: 2 }), x + w / 2, cy + 60)
      + T.g('b0', T.svg(d.box(x + 18, cy + 58, w - 60, 12, 6, '#DCE6F6', 0) + d.box(x + 18, cy + 88, w - 150, 12, 6, '#DCE6F6', 0)))
      + T.g('n0', T.row(x + 18, cy + 44, 34, 'Looks for', 21, { b: 1 }) + T.row(x + 132, cy + 44, 34, M('checkout-config'), 22, { b: 2, c: RED })) + T.g('n1', T.row(x + 18, cy + 80, 34, 'New name', 21, { b: 1 }) + T.row(x + 132, cy + 80, 34, M('checkout-settings'), 22, { b: 2 }))
      + T.g('ok', card('b', '#CFE8DF', OK) + T.row(x + 18, cy + 14, 34, 'One change: the right name', 23, { b: 2, c: '#1F5B3E' }) + T.row(x + 18, cy + 62, 38, M('checkout-settings'), 27, { b: 2, c: '#1F5B3E' }), x + w / 2, cy + 60);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w, d = T.d, al = function (id, yy, h, a, L, last) { return T.g(id, T.svg(T.box(x, yy, w, h, 14, last ? '#F6D5CB' : '#F6D5CB', 1.4, '#CF8F7C') + T.cross(x + 28, yy + 30, 13)) + T.row(x + 50, yy + 13, 34, a, 23, { b: 2, c: RED }) + L.map(function (q, i) { return T.row(x + 16, yy + 54 + i * 32, 32, q, 22, { b: 1 }); }).join(''), x + w / 2, yy + h / 2); };
    return T.g('p0', T.row(x, y, 34, 'Alarms', 25, { b: 2 }) + T.row(x, y + 44, 34, 'No alarm today', 21, { c: '#52627F' })) + T.g('p1', T.row(x, y, 34, 'Alarms', 25, { b: 2 })) + al('a0', y + 48, 130, '10:12', ['Bookshop:', 'payment fails']) + al('a1', y + 194, 130, '12:12', ['Payment still fails', '400 orders lost'], 1);
  };
  sc = k.scr({ id: 'o46', open: 1, pair: 'daniel-phone', clean: 1, tag: 'Daniel, engineer', app: 'On call', field: false, sad: [1, '@nobody'], three: [2, '@runs'], off: [7, '@cure'], ray: [1, '@bread'],
    cue: { want: ['Cause in two minutes', [1, '@nobody']], got: ['Two hours, no cause', [3, '@nothing']] }, panel: panel, body: body });
  var P = function (id, a, b) { sc.play(id, a ? { o: 0 } : {}, (a ? [[a[0], a[1], { o: 1 }, a[3] || 240, a[2] || 0]] : []).concat(b ? [[b[0], b[1], { o: 0 }, 160, b[2] || 0]] : [])); };
  P('p0', 0, [1, '@alarm']); P('p1', [1, '@alarm']); P('a0', [1, '@alarm']); P('a1', [3, '@nothing']);
  P('h0', 0, [3, '@after']); P('h1', [3, '@after', -180], [4, '@cause']); P('h2', [4, '@cause', -180], [6, '@many']); P('h3', [6, '@many', -180], [7, '@cure']); P('h4', [7, '@cure', -180]);
  [0, 1, 2, 3].forEach(function (i) { P('e' + i, 0, [7, '@cure']); P('g' + i, [7, '@cure', -120]); }); P('e4', 0, [2, '@payment']); P('r4', [2, '@payment', -100], [7, '@cure']); P('g4', [7, '@cure', -120]);
  P('me', 0, [2, '@payment']); P('c0', [2, '@payment', -100], [6, '@shop']); P('c1', [2, '@database'], [6, '@shop']); P('c2', [2, '@server'], [6, '@shop']); P('cl', [3, '@hours'], [6, '@shop']);
  P('ln', [4, '@one'], [7, '@cure']); P('b0', [4, '@one'], [5, '@looks']); P('n0', [5, '@looks', -160], [7, '@cure']); P('n1', [5, '@new'], [7, '@cure']); P('ok', [7, '@cure', -200]);
  P('f0', [6, '@many'], [7, '@cure']); P('f1', [6, '@faults'], [7, '@cure']); P('f2', [6, '@same'], [7, '@cure']);
  S[1] = function () { return { bare: 1, go: sc.all(8), s: t.light() + sc.html.replace('>9:41<', '>10:12<') + t.name(84, 86, ['Find the fault', 'in Kubernetes'], ['Four looks first,', 'then one change'], { on: 7, wait: '@cure+800' }, '@four', 78) + t.promise(92, 440, [['One fixed order of commands', '@order'], ['Four broken apps', '@repair']], 8) }; };
})();
