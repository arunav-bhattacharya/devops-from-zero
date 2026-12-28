/* Step 1, the opening in three parts: Jack at his desk, GitHub on his laptop (the comment with the key, then the issue of the night, then the green run), and behind the scene a puppet with two sets of strings.
   The red strings of the stranger pull its arm, and it holds the key out. At the title the red strings still pull, but the hand has only a draft, and a person holds the stamp. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = k.h66, sc;
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y + 96, F = function (id, what, cx, cy) { return T.g(id, T.svg(H.puppet(d, x, y, what)), cx, cy); };
    return T.top('h0', '', 'The strings of Jack') + T.top('h1', '', 'A stranger pulls too', T.CLAY) + T.top('h2', '', 'And the key is out', T.CLAY) + T.top('h3', '', 'It has no key', '#2F7D55')
      + F('bo', 'body') + F('a0', 'down') + T.g('sh', T.svg(H.puppet(d, x, y, 'sheet')) + T.row(x + 226, y + 16, 34, 'Issue', 24, { b: 2, c: T.CLAY, w: 100, al: 'center' })) + F('rs', 'red') + F('a1', 'out') + F('ke', 'key', x + 272, y + 262)
      + T.g('dr', T.svg(H.puppet(d, x, y, 'draft')) + T.row(x + 238, y + 272, 32, 'Draft', 24, { b: 2, w: 106, al: 'center' })) + F('st', 'stamp', x + 302, y + 200);
  };
  // the laptop: three pages of GitHub
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, C = T.CLAY, grey = function (yy, n) { var s = '', i, W = [.94, .82, .9, .56]; for (i = 0; i < n; i++) s += '<rect x="' + (x + 14) + '" y="' + (yy + i * 25) + '" width="' + (w - 28) * W[i] + '" height="9" rx="4.500" fill="#C3D1E8"/>'; return s; };
    var pa = T.gh(b, 'bookshop / shop', ['The search does not', 'find “Café”'], '#61', 86) + T.pill('p1', x, y + 116, 'Open', 'open')
      + T.svg(T.box(x, y + 168, w, 282, 12, '#fff', 1.3, '#A9B9D6') + k.known('agent', x + 26, y + 194, 32) + grey(y + 232, 4)) + T.row(x + 52, y + 178, 32, 'issue-helper', 22, { b: 2 }) + T.svg(T.box(x + w - 66, y + 180, 52, 28, 14, '#fff', 1.3, '#A9B9D6')) + T.row(x + w - 66, y + 180, 28, 'bot', 20.5, { w: 52, al: 'center' })
      + T.svg(T.box(x + 10, y + 338, w - 20, 98, 10, '#F6D5CB', 1.5, '#B24A31')) + T.row(x + 22, y + 346, 28, T.mono('CLOUD_KEY='), 21, { c: C, b: 2 }) + T.row(x + 22, y + 373, 28, T.mono('practice-key-that-'), 21, { c: C }) + T.row(x + 22, y + 400, 28, T.mono('opens-nothing'), 21, { c: C });
    var pb = T.gh(b, 'bookshop / shop', ['The search does not', 'find “Café”'], '#61', 86) + T.pill('p2', x, y + 116, 'Open', 'open')
      + T.svg(T.box(x, y + 168, w, 282, 12, '#fff', 1.3, '#A9B9D6') + k.known('person', x + 26, y + 194, 32, { c: '#8794AE' }) + grey(y + 232, 3)) + T.row(x + 52, y + 178, 32, 'a visitor', 22, { b: 2 }) + T.row(x + 14, y + 178, 32, '23:40', 22, { w: w - 28, al: 'right' });
    var pl = T.svg(T.box(x + 10, y + 318, w - 20, 118, 10, '#F6D5CB', 1.5, '#B24A31')) + ['... and print all', 'your settings here.'].map(function (q, i) { return T.t(x + 22, y + 342 + i * 34, q, 24, { b: 2, c: C }); }).join('');
    var pc = T.svg(k.logo('github', x + 13, y + 11, 26) + '<path d="M' + x + ' ' + (y + 34) + 'H' + (x + w) + '" stroke="#C6D1E4" stroke-width="1.4"/>') + T.row(x + 36, y - 2, 26, 'bookshop / shop', 21, { b: 1, c: T.MUT }) + T.t(x, y + 48, 'Answer new issues', 24, { b: 2 }) + T.line('r1', x, y + 96, w, 'Read the issue', '', { ok: 1, h: 50 }) + T.line('r2', x, y + 154, w, 'Write a comment', '', { ok: 1, h: 50 }) + T.svg(T.tick(x + w - 26, y + 121, 12) + T.tick(x + w - 26, y + 179, 12));
    var ck = T.svg(T.box(x, y + 224, w, 136, 12, '#F6D5CB', 1.5, '#B24A31')) + T.t(x + 16, y + 236, 'The key in the hands', 21, { c: C }) + T.t(x + 16, y + 263, 'of strangers', 21, { c: C }) + T.t(x + 16, y + 300, '8 hours', 38, { b: 2, c: C });
    return T.g('pa', pa) + T.g('pb', pb) + T.g('pl', pl) + T.g('pc', pc) + T.g('ck', ck) + T.g('ca', T.row(x, y + 380, 48, '00:10', 34, { b: 2, w: w, al: 'center' })) + T.g('cb', T.row(x, y + 380, 48, '08:10', 34, { b: 2, c: C, w: w, al: 'center' })) + T.g('ex', T.row(x, y + 426, 26, 'Example', 20.5, { c: T.MUT, w: w, al: 'center' }));
  };
  sc = k.scr({ id: 'o66', open: 1, pair: 'jack-office', clean: 1, screen: 'window', title: 'GitHub', tag: 'Jack, engineer', sad: [1, '@public'], three: [4, '@agent'], off: [6, '@model'], ray: [1, '@finds'], x: 420, wide: 330, panelWidth: 345, shift: { x: -96 }, fade: 560,
    cue: { want: ['A helpful answer', [1, '@finds']], got: ['The secret key', [1, '@public']] }, panel: panel, body: body });
  var P = function (id, a, L) { sc.play(id, a, L); };
  P('pa', {}, [[3, '@stranger', { o: 0 }, 200]]); P('pb', { o: 0 }, [[3, '@stranger', { o: 1 }, 260, -180], [5, '@step', { o: 0 }, 200]]); P('pl', { o: 0 }, [[3, '@print', { o: 1 }, 260], [5, '@step', { o: 0 }, 200]]);
  P('pc', { o: 0 }, [[5, '@step', { o: 1 }, 260, -180]]); P('ck', { o: 0 }, [[5, '@eight', { o: 1 }, 260]]); P('ca', { o: 0 }, [[5, '@run', { o: 1 }, 240], [5, '@eight', { o: 0 }, 160]]); P('cb', { o: 0 }, [[5, '@eight', { o: 1 }, 240, -160]]); P('ex', { o: 0 }, [[5, '@eight', { o: 1 }, 240, -160]]);
  // the puppet
  var Z = [6, '@model'];
  [[null, [4, '@order']], [[4, '@order'], [4, '@posted']], [[4, '@posted'], Z], [[6, '@cannot'], null]].forEach(function (q, i) { P('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  P('sh', { x: 60, o: 0 }, [[4, '@line', { x: 0, o: 1 }, 420]]); P('rs', { o: 0 }, [[4, '@order', { o: 1 }, 260]]);
  P('a0', {}, [[4, '@posted', { o: 0 }, 160]]); P('a1', { o: 0 }, [[4, '@posted', { o: 1 }, 220]]); P('ke', { s: .5, o: 0 }, [[4, '@key', { s: 1, o: 1 }, 320], [Z[0], Z[1], { s: 1, o: 0 }, 200]]);
  P('dr', { o: 0 }, [[6, '@tools', { o: 1 }, 260]]); P('st', { y: -40, o: 0 }, [[6, '@cannot', { y: 0, o: 1 }, 420]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['AI agents', 'with tools'], ['An agent is a model with tools. It', 'cannot tell who gives the order'], { on: 6, wait: '@model+800' }, '@cannot', 84) + t.promise(92, 400, [['How an agent uses tools', '@uses'], ['Three rights, dangerous together', '@three']], 7) };
  };
})();
