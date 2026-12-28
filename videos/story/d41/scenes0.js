/* Step 1, the opening in three parts: Sarah in the supermarket with the Bookshop app on her phone, and behind the scene an old telephone switchboard. The cable of the shop is in the socket of last night, which is dead now.
   At the title the same board has one wide socket with the name prices, and behind it lines go to both copies. */
(function () {
  var k = KIT, S = k.S, t = k.studio, b = k.sb, sc, OK = '#2F7D55', RED = '#C0573F', BLUE = '#2E5FB4';
  var panel = function (B, T) {
    var x = B.x + 4, w = B.w - 8, y = B.y + 92, H = 292, X = [.18, .5, .82].map(function (q) { return x + w * q; }), JY = y + 218, SX = x + 76, SY = y + 440, IP = ['10.244.1.3', '10.244.3.6', '10.244.3.2'], C = x + w / 2;
    var tag = function (id, i) { return T.g(id, T.row(X[i] - 60, y + 78, 28, 'prices', 23, { b: 2, c: '#1F5B3E', w: 120, al: 'center' }) + T.svg(b.lamp(X[i], y + 122, 1)), X[i], y + 110); };
    var copy = function (i) { var cx = i ? x + w * .75 : x + w * .25; return T.svg(b.box(cx - 78, y + 26, 156, 58, OK, '#CFE8DF')) + T.row(cx - 78, y + 26, 58, 'Copy ' + (i + 1), 24, { b: 2, c: '#1F5B3E', w: 156, al: 'center' }); };
    return T.top('h0', '', 'All copies are healthy') + T.top('h1', '', 'The socket of last night', T.CLAY) + T.top('h4', '', 'One copy moved') + T.top('h2', '', 'No alarm') + T.top('h3', '', 'One fixed name', OK)
      + T.svg(b.board(x, y, w, H)) + T.g('dc', T.svg(b.small(x, y + 32, w, 2)))
      + T.g('jk', T.svg(X.map(function (q) { return b.jack(q, JY) + b.lamp(q, y + 122, 0); }).join('') + X.map(function (q) { return b.box(q - 60, y + 143, 120, 34); }).join('')) + X.map(function (q, i) { return T.row(q - 60, y + 143, 34, IP[i], 21, { b: 1, w: 120, al: 'center' }); }).join(''))
      + tag('p0', 0) + tag('p1', 1) + tag('p2', 2)
      + T.g('cu', T.svg(b.line('M' + (x + w * .25) + ',' + (y + 84) + ' V' + (y + 116) + ' H' + (x + w * .75) + ' V' + (y + 84) + ' M' + C + ',' + (y + 116) + ' V' + (y + 136)) + b.box(C - 92, y + 134, 184, 46, OK, '#CFE8DF') + b.jack(C, JY, 150, OK)) + T.row(C - 92, y + 134, 46, 'prices', 32, { b: 2, c: '#1F5B3E', w: 184, al: 'center' }) + copy(0) + copy(1))
      + T.g('cb', T.svg(b.cord(X[0], JY, SX, SY, BLUE))) + T.g('cr', T.svg(b.cord(X[0], JY, SX, SY, RED))) + T.g('cg', T.svg(b.cord(C, JY, SX, SY, OK)))
      + T.svg(b.box(SX - 70, SY, 140, 64, 0, '#DCE6F6')) + T.row(SX - 70, SY, 64, 'shop', 30, { b: 2, w: 140, al: 'center' })
      + T.g('nb', T.svg(T.cross(x + 178, y + 372, 15)) + T.t(x + 204, y + 354, 'Nobody is at this<br>socket any more', 25, { b: 2, c: T.CLAY }), x + 280, y + 380);
  };
  var body = function (B, T) {
    var x = B.x, y = B.y + 2, w = B.w, cw = 126;
    return T.t(x, y, 'Cookbook', 26, { b: 2 }) + T.svg(k.cover(x + w / 2 - cw / 2, y + 44, cw, 150)) + T.line('he', x, y + 210, w, 'Here', '30 euros') + T.g('sc', T.svg(T.dash(x, y + 270, w, 58, 10)) + T.row(x, y + 270, 58, 'Bookshop price', 21, { c: T.MUT, w: w, al: 'center' })) + T.note('er', x, y + 270, w, ['No price'], 'bad');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu3-market', clean: 1, tag: 'Sarah, customer', app: 'Bookshop', field: false, sad: [3, '@no'], three: [4, '@price'], off: [7, '@service'], ray: [1, '@sarah'],
    cue: { want: ['Bookshop: 22 euros', [2, '@often']], got: ['No price', [3, '@no']] }, panel: panel, body: body });
  sc.play('he', {}, []); sc.play('sc', { o: 0 }, [[2, '@scans', { o: 1 }, 240], [3, '@no', { o: 0 }, 160, 120]]); sc.play('er', { o: 0 }, [[3, '@no', { o: 1 }, 220, -160]]);
  [[null, [5, '@night'], 'h0'], [[5, '@night'], [5, '@still'], 'h4'], [[5, '@still'], [6, '@alarm'], 'h1'], [[6, '@alarm'], [7, '@service'], 'h2'], [[7, '@fixed'], null, 'h3']].forEach(function (q) { sc.play(q[2], q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  sc.play('p0', {}, [[5, '@night', { o: 0 }, 300]]); sc.play('p1', { o: 0 }, [[5, '@new', { o: 1 }, 300], [7, '@service', { o: 0 }, 200]]); sc.play('p2', {}, [[7, '@service', { o: 0 }, 200]]);
  sc.play('cb', {}, [[5, '@still', { o: 0 }, 200, -120]]); sc.play('cr', { o: 0 }, [[5, '@still', { o: 1 }, 200], [7, '@service', { o: 0 }, 200]]); sc.play('nb', { o: 0 }, [[5, '@old', { o: 1 }, 260], [7, '@service', { o: 0 }, 200]]);
  sc.play('dc', {}, [[7, '@service', { o: 0 }, 200]]); sc.play('jk', {}, [[7, '@service', { o: 0 }, 200]]); sc.play('cu', { o: 0 }, [[7, '@service', { o: 1 }, 300, -260]]); sc.play('cg', { o: 0 }, [[7, '@service', { o: 1 }, 300, -260]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html.replace('>9:41<', '>9:20<') + t.name(84, 86, ['Service'], ['One fixed name', 'in front of all copies'], { on: 7, wait: '@service+800' }, '@fixed+500', 92) + t.promise(92, 400, [['Put a Service in front', '@put'], ['Call it by name', '@call'], ['Choose its callers', '@choose']], 8) };
  };
})();
