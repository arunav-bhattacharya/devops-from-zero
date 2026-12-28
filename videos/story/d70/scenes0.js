/* Step 1, the opening: Sam in the office in the evening, the assistant in the terminal of his laptop, and behind the scene a dark store room with three shelves. A lamp is on over the first log only; on the lowest shelf a tap is open and water runs out.
   At the title the same room: both dark shelves have a green label "not read yet", the lowest lamp goes on, and the tap is closed. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = k.n70, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var x = B.x, w = B.w, y0 = B.y + 92, h = 172, N = H.LOGS, Y = function (i) { return y0 + 10 + i * (h + 6); };
    var cell = function (i, on) { var y = Y(i); return T.svg(T.box(x + 10, y, w - 20, h, 7, on ? '#FFFFFF' : '#47546E', 1.5) + (on ? '<path d="M' + (x + 74) + ' ' + (y + 34) + 'L' + (x + 26) + ' ' + (y + h - 12) + 'h132L' + (x + 110) + ' ' + (y + 34) + 'z" fill="#FBF1D2"/>' : '') + H.sheet(x + 50, y + 54, 84, 104, on, i === 2 ? '#C9A46C' : 0) + H.lamp(x + 92, y + 16, on, 1.25)); }, nm = function (id, i, on) { return T.cmd(id, x + 172, y0 + 22 + i * (h + 6), N[i], { z: 20.5, c: on ? '#17233F' : '#FFFFFF', b: 1 }); };
    var lab = function (id, i, q) { return T.g(id, T.svg(T.box(x + 170, Y(i) + 118, 150, 38, 9, '#CFE8DF', 2, OK)) + T.row(x + 170, Y(i) + 118, 38, q || 'not read yet', 21.5, { b: 2, c: '#1F5B3E', w: 150, al: 'center' })); };
    var tp = [x + 262, Y(2) + 128];
    return T.top('h0', '', 'Three logs, one lamp') + T.top('h1', '', 'Nobody looked here', T.CLAY) + T.top('h2', '', 'You see what is dark', OK)
      + T.svg(T.box(x, y0, w, 3 * h + 32, 12, '#D9C3A2', 2)) + cell(0, 1) + nm('f0', 0, 1) + cell(1, 0) + nm('f1', 1, 0) + cell(2, 0) + T.g('on', cell(2, 1)) + nm('f2', 2, 0) + nm('f3', 2, 1)
      + T.g('to', T.svg(H.tap(tp[0], tp[1] - 8, .86, 1))) + T.g('tc', T.svg(H.tap(tp[0], tp[1] - 14, .86, 0))) + lab('n1', 1) + lab('n2', 2) + lab('n3', 2, 'now read');
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, D = '#E9E9E7', A = ['The PostgreSQL database', 'has reached its', 'connection limit ...', 'Grant more connections', '...'];
    return T.g('lg', T.row(x, y - 4, 31, 'shop.log', 20, { c: '#A9B0BD' }) + [['20:02:18  saved', D], ['20:02:23  saved', D], ['20:02:28  not saved', '#F4B3A3'], ['20:02:33  not saved', '#F4B3A3'], ['20:02:38  not saved', '#F4B3A3']].map(function (q, i) { return T.g('l' + i, T.row(x, y + 40 + i * 36, 31, q[0], 20.5, { c: q[1] })); }).join('')) + T.you('q', x, y, b.w, ['The shop saves', 'no orders. Why?']) + T.g('a', A.map(function (q, i) { return T.row(x, y + 94 + i * 31, 31, q, 20, { c: D }); }).join(''))
      + T.card2('w', x, y + 272, b.w, '20:08, limit 40', 'Orders saved', 'ok') + T.card2('s', x, y + 366, b.w, '20:13, limit 40', 'No orders', 'bad');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'sam-office', clean: 1, screen: 'window', dark: 1, tag: 'Sam, on call', title: 'Terminal', sad: [3, '@stops'], three: [4, '@report'], off: [6, '@cure'], ray: [1, '@evening'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 560,
    cue: { want: ['The real cause', [4, '@true']], got: ['Half the cause', [3, '@stops']] }, panel: panel, body: body });
  var P = function (id, a, L) { sc.play(id, a, L); }, IN = { in: 1 };
  P('lg', {}, [[2, '@ask', { o: 0 }, 160]]); [2, 3, 4].forEach(function (i) { P('l' + i, IN, [[1, '@suddenly', {}, 220, -(i - 2) * 420]]); }); P('q', IN, [[2, '@ask', {}, 260, -180]]); P('a', IN, [[2, '@sounds']]); P('w', IN, [[3, '@works']]); P('s', IN, [[3, '@stops']]);
  P('h0', {}, [[5, '@open', { o: 0 }, 180]]); P('h1', { o: 0 }, [[5, '@open', { o: 1 }, 260, -180], [6, '@cure', { o: 0 }, 180]]); P('h2', { o: 0 }, [[6, '@cure', { o: 1 }, 260, -180]]);
  P('to', {}, [[6, '@what', { o: 0 }, 200]]); P('tc', { o: 0 }, [[6, '@what', { o: 1 }, 200]]); P('f2', {}, [[6, '@what', { o: 0 }, 120]]); P('f3', { o: 0 }, [[6, '@what', { o: 1 }, 200, -120]]); P('n3', { o: 0 }, [[6, '@what', { o: 1 }, 200, -160]]);
  P('n1', { o: 0 }, [[6, '@program', { o: 1 }, 260]]); P('n2', { o: 0 }, [[6, '@program', { o: 1 }, 260], [6, '@what', { o: 0 }, 140]]); P('on', { o: 0 }, [[6, '@what', { o: 1 }, 300]]);
  S[1] = function () { return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['An AI assistant for', 'the night alarm'], ['It reads, a program checks,', 'and you decide'], { on: 6, wait: '@cure+800' }, '@reads+600', 70) + t.promise(92, 400, [['Build an assistant that only reads', '@build'], ['Count how often it is right', '@count']], 7) }; };
})();
