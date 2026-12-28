/* Step 1, the opening in three parts: Clara in her practice room, the page of Practice Desk that stays white, and behind the scene the data centre with the two copies.
   The two copies stand wall to wall on one cable. When the cable loses its power, the two are dark. At the title copy 2 has its own place and its own cable: zone a is still dark, zone b works. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', MOVE = 62;
  var panel = function (B, T) {
    var d = T.d, c = d.c, w = 138, x = B.x + 4, y = B.y + 128, g = y + 316, X = [x, x + w];
    // one half of the building: a flat roof with a cooling box, two rows of slots, the place of the copy, a base
    var half = function (px, dark) { var wall = dark ? '#33405F' : c.blue, slot = dark ? '#4A587C' : '#fff'; return d.box(px + 44, y, 50, 18, 2, dark ? '#4A587C' : c.mid, 1.4) + T.box(px, y + 18, w, 18, 0, dark ? '#26314D' : c.mid, 1.6) + T.box(px, y + 36, w, g - y - 36, 0, wall, 1.6) + d.many(4, function (q) { return d.box(px + 14 + q * 28.5, y + 54, 22, 34, 1, slot, 1.1); }) + d.many(4, function (q) { return d.box(px + 14 + q * 28.5, y + 230, 22, 34, 1, slot, 1.1); }) + d.line('M' + (px - 0) + ' ' + g + 'h' + w, 0, 2.6); };
    var win = function (id, px, s, fill, col, st) { return T.g(id, T.svg(T.box(px + 12, y + 106, w - 24, 104, 6, fill, 2, st)) + T.row(px + 12, y + 106, 104, s, 30, { b: 2, c: col, w: w - 24, al: 'center' }), px + w / 2, y + 158); };
    var plug = function (id, px, s, fill, col, st) { return T.svg(T.box(px, g + 88, 120, 50, 9, fill, 2, st)) + T.row(px, g + 88, 50, s, 27, { b: 2, c: col, w: 120, al: 'center' }); };
    var a = X[0] + w / 2, b = X[1] + w / 2, one = function (col, sw) { return d.line('M' + a + ' ' + g + 'v44H' + b + 'M' + b + ' ' + g + 'v44M' + (x + w) + ' ' + (g + 44) + 'v44', col, sw); };
    return T.top('h0', '', 'The data centre') + T.top('h1', '', 'No power, five hours', T.CLAY) + T.top('h2', '', 'One building for both', T.CLAY) + T.top('hq', '', 'Nobody asked: where?', T.CLAY) + T.top('h3', '', 'Two copies, two zones', OK)
      // the ways of the power, under the house
      + T.g('c0', T.svg(one(c.deep, 6)) + plug('', x + w - 60, 'power', '#fff', T.BLUE, c.deep)) + T.g('c1', T.svg(one(c.red, 6)) + plug('', x + w - 60, 'zone a', c.clay, T.CLAY, c.red)) + T.g('ca', T.svg(d.line('M' + a + ' ' + g + 'v88', c.red, 6)) + plug('', a - 60, 'zone a', c.clay, T.CLAY, c.red)) + T.g('cb', T.svg(d.line('M' + b + ' ' + g + 'v88', c.ok, 6)) + plug('', b - 60, 'zone b', c.green, '#1F5B3E', c.ok))
      + T.g('ha', T.svg(half(X[0], 0))) + T.g('hb', T.svg(half(X[1], 0))) + T.g('da', T.svg(half(X[0], 1))) + T.g('db', T.svg(half(X[1], 1)))
      + win('wa', X[0], 'Copy 1', '#fff', T.BLUE) + win('wb', X[1], 'Copy 2', '#fff', T.BLUE) + win('na', X[0], 'Copy 1', '#1B2438', '#C9D3E6', '#0F1728') + win('nb', X[1], 'Copy 2', '#1B2438', '#C9D3E6', '#0F1728') + win('gb', X[1], 'Copy 2', c.green, '#1F5B3E', c.ok)
      + T.g('cx', T.svg(T.cross(x + w + 60, g + 88, 17)), x + w + 60, g + 88) + T.g('tk', T.svg(T.tick(X[1] + w - 12, y + 106, 18)), X[1] + w - 12, y + 106);
  };
  // the page of the app: the button, the white page, the nine patients, the missing medicines
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.t(x, y, 'Patient file', 28, { b: 2 }) + T.btn('bt', x, y + 46, w, 'Open the file') + T.tap('tp', x + w - 44, y + 72)
      + T.g('wp', T.svg(T.box(x, y + 112, w, 176, 12, '#FFFFFF', 1.6, '#8EA3C6'))) + T.g('wt', T.row(x, y + 112, 176, 'The page stays white', 22, { c: T.MUT, w: w, al: 'center' }))
      + T.line('md', x, y + 306, w, 'Medicines', 'not visible', { bad: 1 }) + T.note('np', x, y + 366, w, ['Nine patients wait'], 'bad');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu13-practice', clean: 1, tag: 'Clara, a doctor', title: 'Practice Desk', sad: [2, '@cannot'], three: [3, '@practice'], off: [7, '@rent'], ray: [1, '@opens'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 560,
    cue: { want: ['Two copies', [5, '@copies']], got: ['Both are down', [5, '@building']] }, panel: panel, body: body });
  sc.play('bt', {}, []); sc.play('tp', { s: 1.6, o: 0 }, [[1, '@opens', { s: 1, o: 1 }, 200, 100], [1, '@file', { s: 1.5, o: 0 }, 260, -240]]); sc.play('wp', { o: 0 }, [[1, '@file', { o: 1 }, 260]]); sc.play('wt', { o: 0 }, [[1, '@white', { o: 1 }, 260]]);
  sc.play('np', { in: 1 }, [[2, '@patients']]); sc.play('md', { in: 1 }, [[2, '@medicines']]);
  [[null, [4, '@no']], [[4, '@no'], [5, '@both']], [[5, '@both'], [6, '@nobody']], [[6, '@nobody'], [7, '@rent']], [[7, '@rent'], null]].forEach(function (q, i) { sc.play(['h0', 'h1', 'h2', 'hq', 'h3'][i], q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  // the power goes away in the two halves at the same moment
  sc.play('c0', {}, [[4, '@power', { o: 0 }, 160]]); sc.play('c1', { o: 0 }, [[4, '@power', { o: 1 }, 160], [7, '@rent', { o: 0 }, 160]]); sc.play('cx', { s: .4, o: 0 }, [[4, '@power', { s: 1, o: 1 }, 300, -200], [7, '@rent', { o: 0 }, 120]]);
  sc.play('ha', {}, []); sc.play('da', { o: 0 }, [[4, '@power', { o: 1 }, 200]]); sc.play('wa', {}, [[4, '@power', { o: 0 }, 200]]); sc.play('na', { o: 0 }, [[4, '@power', { o: 1 }, 200]]);
  // at the title copy 2 goes to its own place
  sc.play('hb', {}, [[7, '@choose', { x: MOVE }, 600]]); sc.play('db', { o: 0 }, [[4, '@power', { o: 1 }, 200], [7, '@rent', { o: 0 }, 200]]); sc.play('wb', {}, [[4, '@power', { o: 0 }, 200]]); sc.play('nb', { o: 0 }, [[4, '@power', { o: 1 }, 200], [7, '@rent', { o: 0 }, 200]]);
  sc.play('gb', { o: 0 }, [[7, '@rent', { o: 1 }, 200], [7, '@choose', { x: MOVE }, 600]]); sc.play('ca', { o: 0 }, [[7, '@rent', { o: 1 }, 160, -160]]); sc.play('cb', { o: 0, x: MOVE }, [[7, '@place', { o: 1 }, 260, -300]]); sc.play('tk', { s: .4, o: 0, x: MOVE }, [[7, '@zone', { s: 1, o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['A small network', 'in the cloud'], ['Rent servers, and choose', 'the place of each one'], { on: 7, wait: '@rent+800' }, '@choose', 72) + t.promise(92, 400, [['A network in two zones', '@network'], ['Limited rights', '@limit'], ['An eye on the cost', '@watch']], 8) };
  };
})();
