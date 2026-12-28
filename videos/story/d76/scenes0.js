/* Step 1, the opening in three parts: Alice at the market, the page of Wheelhouse on her phone with a button that does nothing, and behind the scene the wall beside a theatre stage: 100 lamps on one large switch.
   At noon the switch goes to "all customers", and eight lamps are dead. At the title a slider stands beside it: only five lamps have the new light. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', DEAD = [7, 21, 34, 46, 58, 73, 85, 92], FEW = [3, 26, 49, 62, 97];
  var panel = function (B, T) {
    var d = T.d, c = d.c, x = B.x + 4, y = B.y + 96, W = 444, PY = y + 262, PH = 262, g = (W - 30) / 20, s = '', LX = function (i) { return x + 15 + g * (i % 20 + .5); }, LY = function (i) { return y + 20 + Math.floor(i / 20) * 44; };
    // a lamp on its rail: a short hook, a hood, the glass
    var glass = function (i, fill, st) { var a = LX(i), b = LY(i); return d.shape('M' + (a - 8.6) + ' ' + (b + 16) + 'h17.2a8.6 9.500 0 0 1-17.2 0z', fill, 1.2, st) + d.shape('M' + (a - 3.6) + ' ' + (b + 4) + 'h7.2l5 12h-17.2z', c.ink, 0); }, some = function (id, L, fill, st) { return T.g(id, T.svg(L.map(function (i) { return glass(i, fill, st); }).join(''))); }, ALL = d.many(100, function (i) { return i + ','; }).split(',').slice(0, 100).map(Number);
    s += T.top('h0', '', 'One switch for all') + T.top('h1', '8', 'of 100: a dead button', T.CLAY) + T.top('h4', '', 'The old browser stops', T.CLAY) + T.top('h2', '', 'And no error comes', T.CLAY) + T.top('h3', '5', 'of 100 get it first', OK);
    // rails and hooks, the cable down to the plate
    s += T.svg(d.many(5, function (r) { return d.box(x, y + 8 + r * 44, W, 8, 2, c.mid, 1.2); }) + d.many(100, function (i) { return d.line('M' + LX(i) + ' ' + (LY(i) - 4) + 'v9', 0, 1.3); }) + d.line('M' + (x + 5) + ' ' + (y + 12) + 'V' + (PY + 10), 0, 3) + d.line('M' + (x + W - 5) + ' ' + (y + 12) + 'V' + (PY + 10), 0, 3));
    s += some('la', ALL, '#fff') + some('lb', ALL, c.deep) + some('lr', DEAD, c.red, '#7C2F1D') + some('lc', ALL, '#fff') + some('lg', FEW, '#3C9A6B', '#1F5B3E');
    // the plate with its four screws
    s += T.svg(d.box(x, PY, W, PH, 10, c.blue, 1.8) + [[16, 16], [W - 16, 16], [16, PH - 16], [W - 16, PH - 16]].map(function (q) { return d.disc(x + q[0], PY + q[1], 5, '#fff', 1.2) + d.line('M' + (x + q[0] - 3) + ' ' + (PY + q[1]) + 'h6', 0, 1.2); }).join(''));
    // the large switch: a slot, two marks, a handle that goes up
    s += T.svg(d.box(x + 40, PY + 38, 62, 186, 12, '#fff', 1.6) + d.box(x + 64, PY + 56, 14, 150, 7, c.ink, 0) + d.line('M' + (x + 110) + ' ' + (PY + 66) + 'h16M' + (x + 110) + ' ' + (PY + 196) + 'h16', 0, 2));
    s += T.g('kn', T.svg(d.box(x + 30, PY + 174, 82, 44, 9, c.deep, 1.6) + d.line('M' + (x + 44) + ' ' + (PY + 189) + 'h54M' + (x + 44) + ' ' + (PY + 203) + 'h54', '#fff', 2.6))) + T.g('kr', T.svg(d.box(x + 30, PY + 44, 82, 44, 9, c.red, 1.6) + d.line('M' + (x + 44) + ' ' + (PY + 59) + 'h54M' + (x + 44) + ' ' + (PY + 73) + 'h54', '#fff', 2.6)));
    s += T.t(x + 134, PY + 38, 'All<br>customers', 23, { b: 1 }) + T.row(x + 134, PY + 178, 36, 'Nobody', 23, { b: 1 });
    // the right half of the plate: first the clock, then the counter of errors, then the slider
    var RX = x + 268, RW = 156; s += T.g('d0', T.svg(d.clock(RX + RW / 2, PY + 104, 54) + d.line('M' + (RX + RW / 2) + ' ' + (PY + 104) + 'v-34', c.deep, 5) + d.line('M' + (RX + RW / 2) + ' ' + (PY + 104) + 'v-22', c.ink, 7)) + T.row(RX, PY + 172, 36, 'Since noon', 23, { b: 1, w: RW, al: 'center' }));
    s += T.g('d1', T.svg(d.box(RX, PY + 48, RW, 166, 12, '#fff', 1.6)) + T.row(RX, PY + 62, 40, 'Errors', 25, { b: 1, w: RW, al: 'center' }) + T.row(RX, PY + 108, 92, '0', 78, { b: 2, w: RW, al: 'center' }));
    s += T.g('d2', T.svg(d.box(RX + 12, PY + 38, 40, 186, 12, '#fff', 1.6) + d.box(RX + 26, PY + 54, 12, 154, 6, c.ink, 0) + d.many(11, function (q) { return d.line('M' + (RX + 58) + ' ' + (PY + 54 + q * 15.4) + 'h' + (q % 5 ? 8 : 15), 0, 1.4); }) + d.box(RX + 2, PY + 183, 60, 26, 7, '#3C9A6B', 1.5)) + T.row(RX + 80, PY + 38, 34, '100', 22) + T.row(RX + 80, PY + 178, 38, '5 of 100', 23, { b: 2, c: OK }).replace('5 of 100', '5'));
    return s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, d = T.d, s;
    s = T.t(x, y, 'Bicycle lamp', 28, { b: 2 }) + T.svg(d.box(x, y + 44, w, 112, 12, '#F3F6FB', 1.2, '#A9B9D6') + k.cn.lamp(x + w / 2 - 10, y + 100, 1.15)) + T.t(x, y + 170, '24 euros', 27, { b: 2 }) + T.t(x, y + 206, 'sent tomorrow', 21, { c: T.MUT });
    s += T.btn('bt', x, y + 246, w, 'Pay now') + T.tap('tp', x + w - 46, y + 272);
    [0, 1, 2, 3].forEach(function (i) { s += T.g('f' + i, T.svg(d.disc(x + w / 2 - 78 + i * 52, y + 336, 17, '#E3E9F4', 1.4) + d.disc(x + w / 2 - 78 + i * 52, y + 336, 8, '#46536C', 0)), x + w / 2 - 78 + i * 52, y + 336); });
    return s + T.g('no', T.row(x, y + 318, 36, 'Nothing changes', 22, { c: T.CLAY, b: 1, w: w, al: 'center' })) + T.note('ow', x, y + 372, w, ['She buys a lamp', 'at the market'], 'bad');
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'alice-phone', clean: 1, tag: 'Alice, customer', app: 'Wheelhouse', icon: function (x, y) { return k.known.sign('wheelhouse', x, y, 18, '#24345A'); }, field: false, sad: [1, '@nothing'], three: [3, '@noon'], off: [7, '@canary'], ray: [1, '@alice'], cue: { want: ['Lamp is paid', [1, '@pays']], got: ['A dead button', [1, '@nothing']] }, panel: panel, body: body });
  sc.play('tp', { s: 1.6, o: 0 }, [[1, '@button', { s: 1, o: 1 }, 200], [1, '@button', { s: 1.5, o: 0 }, 240, -300]].concat([0, 1, 2, 3].reduce(function (a, i) { return a.concat([[2, '@presses', { s: 1, o: 1 }, 110, -330 * i], [2, '@presses', { s: 1.4, o: 0 }, 130, -330 * i - 120]]); }, [])));
  sc.play('bt', {}, []); sc.play('no', { o: 0 }, [[1, '@nothing', { o: 1 }, 220], [2, '@presses', { o: 0 }, 140]]);
  [0, 1, 2, 3].forEach(function (i) { sc.play('f' + i, { s: .4, o: 0 }, [[2, '@presses', { s: 1, o: 1 }, 160, -330 * i]]); }); sc.play('ow', { in: 1 }, [[2, '@buys']]);
  sc.play('h0', {}, [[4, '@eight', { o: 0 }, 160]]); sc.play('h1', { o: 0 }, [[4, '@eight', { o: 1 }, 260, -180], [5, '@stops', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[5, '@stops', { o: 1 }, 260, -180], [6, '@counts', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[6, '@counts', { o: 1 }, 260, -180], [7, '@canary', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[7, '@few', { o: 1 }, 260]]);
  sc.play('kn', {}, [[3, '@customers', { y: -130 }, 420], [4, '@dead', { o: 0 }, 160], [7, '@canary', { y: 0 }, 60, -200], [7, '@canary', { o: 1 }, 200, -280]]); sc.play('kr', { o: 0 }, [[4, '@dead', { o: 1 }, 160], [7, '@canary', { o: 0 }, 200]]);
  sc.play('la', {}, []); sc.play('lb', { o: 0 }, [[3, '@customers', { o: 1 }, 260, -380], [7, '@canary', { o: 0 }, 200]]); sc.play('lr', { o: 0 }, [[4, '@eight', { o: 1 }, 220], [7, '@canary', { o: 0 }, 200]]); sc.play('lc', { o: 0 }, []); sc.play('lg', { o: 0 }, [[7, '@few', { o: 1 }, 260]]);
  sc.play('d0', {}, [[6, '@counts', { o: 0 }, 160]]); sc.play('d1', { o: 0 }, [[6, '@counts', { o: 1 }, 240, -180], [7, '@canary', { o: 0 }, 160]]); sc.play('d2', { o: 0 }, [[7, '@canary', { o: 1 }, 260, -200]]);
  S[1] = function () {
    var s = t.light() + sc.html + t.name(84, 86, ['Canary', 'release'], ['A few customers get', 'the new version first'], { on: 7, wait: '@canary+800' }, '@compares', 84) + t.promise(92, 440, [['Choose the few', '@choose'], ['Compare two groups', '@compare'], ['Go back in seconds', '@back']], 8);
    return { bare: 1, go: sc.all(8), s: s.replace('>9:41<', '>16:20<') };
  };
})();
