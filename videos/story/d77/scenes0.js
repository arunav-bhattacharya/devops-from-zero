/* Step 1, the opening in three parts: Felix at the bus stop in the rain with the page of Ticketline; behind the scene a frozen lake: one person tested the ice, then the crowd comes.
   At the title the ice has a thicker place, the team puts weights on it first, and the crowd stays below the mark. */
(function () {
  var k = KIT, S = k.S, t = k.studio, X = k.t7, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var ox = B.x + (B.w - 420) / 2, R = X.ice(T.d, ox, B.y + 104), G = function (id, s) { return T.g(id, T.svg(s), ox + 170, B.y + 330); };
    return T.top('h0', '', '20,000 in one minute') + T.top('h1', '', 'Too many at once', T.CLAY) + T.top('h2', '', 'The test: one person') + T.top('h3', '', 'First weights, then guests', OK)
      + T.svg(R.water) + G('pt', R.patch) + T.svg(R.ice + R.tube) + G('cr', R.crowd) + G('ck', R.crack) + G('on', R.one) + G('kg', R.kg) + G('fw', R.few) + G('f1', R.f1) + G('f0', R.f0) + G('f2', R.f2) + G('f3', R.f3) + T.svg(R.ticks) + G('mk', R.mark)
      + T.g('ml', T.row(R.gx - 186, R.my - 19, 38, 'It holds this', 24, { b: 2, c: '#1F5B3E', w: 154, al: 'right' }), R.gx - 100, R.my) + T.row(ox, R.bot - 66, 40, 'The lake', 23, { b: 1, w: R.S, al: 'center' });
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w, cx = x + w / 2;
    return T.g('pg', T.t(x, y, 'Tonight: the hall,', 25, { b: 2 }) + T.t(x, y + 33, 'not the park', 25, { b: 2 }) + T.svg(k.known('tl-ticket', cx, y + 128, 84))) + T.line('l1', x, y + 196, w, 'Ticket', '4711') + T.line('l2', x, y + 250, w, 'Place', 'Park') + T.btn('bt', x, y + 326, w, 'Change')
      + T.g('wh', T.svg(T.box(x - 4, y - 6, w + 8, 400, 0, '#fff', 0) + '<circle cx="' + cx + '" cy="' + (y + 176) + '" r="28" fill="none" stroke="#DDE4F0" stroke-width="8"/><path d="M' + cx + ' ' + (y + 148) + 'a28 28 0 0 1 28 28" fill="none" stroke="#8794AE" stroke-width="8" stroke-linecap="round"/>') + T.row(x, y + 226, 34, 'Loading', 23, { w: w, al: 'center' }), cx, y + 180);
  };
  sc = k.scr({ id: 'o77', open: 1, pair: 'cu4-bus', clean: 1, tag: 'Felix, a guest', app: 'Ticketline', field: false, sad: [4, '@loads'], three: [3, '@twenty'], off: [7, '@load'], ray: [1, '@concert'],
    cue: { want: ['A ticket for the hall', [2, '@ticket']], got: ['A page that only loads', [4, '@loads']] }, panel: panel, body: body });
  ['pg', 'l1', 'l2', 'bt'].forEach(function (q) { sc.play(q, {}, []); }); sc.play('wh', { o: 0 }, [[4, '@loads', { o: 1 }, 220]]);
  sc.play('h0', {}, [[4, '@loads', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[4, '@loads', { o: 1 }, 260, -180], [6, '@one', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[6, '@one', { o: 1 }, 260, -180], [7, '@load', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[7, '@crowd', { o: 1 }, 260]]);
  sc.play('cr', {}, [[6, '@one', { o: 0 }, 180]]); sc.play('ck', { o: 0 }, [[4, '@loads', { o: 1 }, 220], [6, '@one', { o: 0 }, 180]]); sc.play('on', { o: 0 }, [[6, '@one', { o: 1 }, 260, -160], [7, '@load', { o: 0 }, 160]]);
  sc.play('f1', { o: 0 }, [[6, '@one', { o: 1 }, 260, -160], [7, '@load', { o: 0 }, 160]]); sc.play('f0', {}, [[4, '@loads', { o: 0 }, 200]]); sc.play('f2', { o: 0 }, [[4, '@loads', { o: 1 }, 200], [6, '@one', { o: 0 }, 180]]); sc.play('pt', { o: 0 }, [[7, '@crowd', { o: 1 }, 260]]); sc.play('kg', { o: 0 }, [[7, '@crowd', { o: 1 }, 300]]); sc.play('mk', { o: 0 }, [[7, '@crowd', { o: 1 }, 300, -200]]); sc.play('ml', { o: 0 }, [[7, '@crowd', { o: 1 }, 300, -200]]);
  sc.play('fw', { o: 0 }, [[7, '@real', { o: 1 }, 320]]); sc.play('f3', { o: 0 }, [[7, '@real', { o: 1 }, 320]]);
  S[1] = function () {
    var go = sc.all(8), n; for (n = 0; n <= 8; n++) (function (n, old) { go[n] = function (mv) { if (old) old(mv); if (n === 5 && mv) { k.fade('o77t0', mv, k.when(5, '@first', 0), 0, 160); k.fade('o77t1', mv, k.when(5, '@first', 0) + 180, 1, 160); } else { k.see('o77t0', n < 5); k.see('o77t1', n >= 5); } }; })(n, go[n]);
    return { bare: 1, go: go, s: t.light() + sc.html.replace('>9:41<', '><span id="o77t0" style="position:absolute">18:00</span><span id="o77t1" style="position:absolute">19:00</span><') + t.name(84, 86, ['Load test'], ['Send a crowd before', 'the real crowd comes'], { on: 7, wait: '@load+800' }, '@sends+700', 104) + t.promise(92, 400, [['Make this crowd', '@make'], ['Find the part that breaks first', '@find'], ['Repair it', '@repair']], 8) };
  };
})();
