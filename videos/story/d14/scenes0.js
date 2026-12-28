/* Step 1, the opening in three parts: Emma in the office, the page of the firewall rule and later the slow page of Practice Desk on her laptop, and behind the scene the front of a house with door 22 and a very long row of people with keys.
   One key turns. Below, the log that nobody reads. At the title the same house has a wall in place of the door, the row is gone, and a green telephone line goes from the house out to AWS. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', G = k.d14;
  var panel = function (B, T) {
    var d = T.d, c = d.c, w = 330, x = B.x + 8, y = B.y + 92, H = 236, dx = x + w / 2 - 42, dy = y + 96, py = y + H + 22, ly = py + 150;
    var row = function (r) { return T.g('p' + r, T.svg(d.many(10, function (q) { return !r && q === 4 ? '' : G.mini(x + 14 + q * 33.6, py + r * 46, '#E3E8F0', '#8794AE'); }))); };
    var wall = function () { var s = '', r, hh = 192 / 8; s += '<rect x="' + (dx - 9) + '" y="' + (dy - 8) + '" width="102" height="' + (H - 97 + 9) + '" fill="#EAF0FA"/>'; for (r = 0; r < 6; r++) s += '<path d="M' + (dx - 9) + ',' + (dy - 4 + r * hh) + ' h102 M' + (dx + (r % 2 ? 20 : 41)) + ',' + (dy - 4 + r * hh) + ' v' + hh + (r % 2 ? ' m41,-' + hh + ' v' + hh : '') + '" stroke="#7FB59B" stroke-width="1.600" fill="none"/>'; return s; };
    return T.top('h0', '', 'A door with a number') + T.top('h1', '', 'One key turns', T.CLAY) + T.top('h2', '', 'Nobody reads the log', T.CLAY) + T.top('h3', '', 'No door, one call out', OK)
      + T.g('hs', T.svg(G.front(x, y, w, H))) + T.g('d0', T.svg(G.door22(dx, dy, 84, H - 96, 0))) + T.g('d1', T.svg(G.door22(dx, dy, 84, H - 96, 1))) + T.g('dn', T.svg(d.box(dx + 18, dy + 12, 48, 34, 6, '#fff', 1.4)) + T.row(dx + 18, dy + 12, 34, '22', 25, { b: 2, w: 48, al: 'center' })) + T.g('dw', T.svg(wall()))
      + row(0) + row(1) + row(2) + T.g('rd', T.svg(G.mini(x + 148.4, py, '#F0B3A3', c.red)), x + 148.4, py + 38)
      + T.g('ps', T.svg(d.box(x + 192, dy + 74, 138, 40, 8, c.clay, 1.8, c.red)) + T.row(x + 192, dy + 74, 40, 'test / test', 22, { b: 2, c: T.CLAY, w: 138, al: 'center' }))
      + T.g('lg', T.svg(d.sheet(x, ly, w, 132, '#fff')) + [0, 1, 2, 3].map(function (i) { return T.row(x + 16, ly + 10 + i * 28, 28, T.mono((i === 3 ? 'Accepted' : 'Failed') + ' password'), 20.5, { c: i === 3 ? T.CLAY : T.MUT, b: i === 3 ? 2 : 0 }); }).join(''))
      // the cure: the telephone in the house, its line out, AWS that asks
      + T.g('tl', T.svg(d.box(dx + 10, dy + 22, 64, 64, 14, c.green, 2, c.ok) + '<g transform="translate(' + (dx + 42) + ' ' + (dy + 54) + ') scale(3)"><path d="M-6.600,-5.400 c0,-1.200 1.600,-2 2.700,-1.900 c1.200,.1 2,2.600 2.100,3.600 c.1,1 -1.500,1.700 -1.400,2.500 c.2,1.700 2.900,4.400 4.600,4.600 c.8,.1 1.500,-1.500 2.500,-1.400 c1,.1 3.500,.9 3.600,2.100 c.1,1.100 -.7,2.700 -1.900,2.700 c-6.500,.3 -12.300,-5.500 -12.200,-12.200 Z" fill="' + c.ok + '"/></g>'))
      + T.g('ln', T.svg(d.arrow(dx + 42, dy + 88, dx + 42, py + 62, c.ok, 6)), dx + 42, py) + T.g('aw', T.svg(d.box(x + 20, py + 74, w - 40, 112, 14, c.green, 2, c.ok)) + T.row(x + 20, py + 84, 44, 'AWS', 30, { b: 2, c: '#1F5B3E', w: w - 40, al: 'center' }) + T.row(x + 20, py + 130, 40, 'Who are you?', 25, { b: 1, c: '#1F5B3E', w: w - 40, al: 'center' }));
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.t(x, y - 4, 'Firewall rule', 26, { b: 2 }) + T.line('r1', x, y + 38, w, 'SSH, port', '22') + T.line('r2', x, y + 92, w, 'From', 'All addresses') + T.line('u1', x, y + 164, w, 'User', 'test') + T.line('u2', x, y + 218, w, 'Password', 'test')
      + T.note('nt', x, y + 164, w, ['Close the port: later'], '') + T.sum('su', x, y + 230, w, 'Practice Desk, one page', '20 seconds', { bad: 1 }) + T.line('cp', x, y + 344, w, 'Work of the server', '100%', { bad: 1 }) + T.line('sp', x, y + 398, w, 'Program', 'unknown', { bad: 1 });
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'emma-office', clean: 1, tag: 'Emma, engineer', title: 'Server', sad: [4, '@twenty'], three: [5, '@stranger'], off: [7, '@server'], ray: [1, '@opens'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 560,
    cue: { want: ['Open five minutes', [1, '@five']], got: ['Open six months', [4, '@half']] }, panel: panel, body: body });
  sc.play('r1', { in: 1 }, [[1, '@door']]); sc.play('r2', { in: 1 }, [[1, '@full']]); sc.play('u1', { in: 1 }, [[2, '@test'], [3, '@forgets', { o: 0 }, 180]]); sc.play('u2', { in: 1 }, [[2, '@password'], [3, '@forgets', { o: 0 }, 180]]);
  sc.play('nt', { in: 1 }, [[3, '@forgets+260']]); sc.play('su', { in: 1 }, [[4, '@pages']]); sc.play('cp', { in: 1 }, [[5, '@hard']]); sc.play('sp', { in: 1 }, [[5, '@strange']]);
  [[null, [5, '@guessed']], [[5, '@guessed'], [6, '@log']], [[6, '@log'], [7, '@server']], [[7, '@server'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  [0, 1, 2].forEach(function (r) { sc.play('p' + r, {}, [[7, '@server', { o: 0 }, 200]]); });
  sc.play('hs', {}, []); sc.play('d0', {}, [[5, '@password', { o: 0 }, 160]]); sc.play('d1', { o: 0 }, [[5, '@password', { o: 1 }, 160], [7, '@server', { o: 0 }, 160]]); sc.play('dn', {}, [[7, '@server', { o: 0 }, 160]]); sc.play('dw', { o: 0 }, [[7, '@no', { o: 1 }, 220]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['A server with', 'no open door'], ['It calls out, and AWS', 'checks who comes in'], { on: 7, wait: '@server+800' }, '@calls', 72) + t.promise(92, 400, [['Start a server', '@start'], ['Get in with no open port', '@get'], ['Watch it', '@watch'], ['Delete it', '@delete']], 8) };
  };
  sc.play('lg', { in: 1 }, [[6, '@wrong'], [7, '@server', { o: 0 }, 180]]);
  sc.play('ps', { s: .6, o: 0 }, [[5, '@password', { s: 1, o: 1 }, 260], [7, '@server', { o: 0 }, 160]]);
  sc.play('tl', { s: .5, o: 0 }, [[7, '@calls', { s: 1, o: 1 }, 260]]); sc.play('ln', { o: 0 }, [[7, '@out', { o: 1 }, 260]]); sc.play('aw', { in: 1 }, [[7, '@aws']]);
  // the red one stands in the row, and goes into the door
  sc.play('rd', {}, [[5, '@password+200', { x: 22, y: -66, s: 1.7 }, 520], [7, '@server', { o: 0 }, 160]]);
})();
