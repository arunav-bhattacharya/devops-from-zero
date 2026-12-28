/* Step 1, the opening in three parts: Rosa at a garden gate with her phone, a call from the office, and behind the scene a building plan on its board.
   The largest field of the plan is empty: nobody drew the server of the shop. At the title the field is drawn, in green, and has the name main.tf. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var P = k.PLAN, x = B.x + (B.w - P.W) / 2, y = B.y + 112, b = P.big, R = P.room, name = function (i, a) { var r = R[i]; return a.map(function (q, j) { return T.t(x + r[0], y + r[1] + (i < 2 ? 14 : 34) + j * 26, q, 22, { b: 1, w: r[2], al: 'center' }); }).join(''); };
    return T.top('h0', '', 'The plan of the shop') + T.top('h1', '', 'Nobody drew the server', T.CLAY) + T.top('h2', '', 'Now it is written down', OK)
      + T.svg(k.plan31(x, y, 'base')) + name(0, ['Shop page']) + name(1, ['Payments']) + name(2, ['Stock']) + name(3, ['Orders'])
      + T.g('p0', T.svg(k.plan31(x, y, 'calm')))
      + T.g('p1', T.svg(k.plan31(x, y, 'empty')) + T.t(x + b[0], y + b[1] + 40, 'Server of the shop', 28, { b: 2, c: T.CLAY, w: b[2], al: 'center' }) + T.t(x + b[0], y + b[1] + 82, 'No plan', 24, { c: T.CLAY, w: b[2], al: 'center' }) + T.svg(T.cross(x + b[0] + b[2] / 2, y + b[1] + 142, 16)))
      + T.g('p2', T.svg(k.plan31(x, y, 'full')) + T.row(x + b[0], y + b[1] + 72, 40, T.mono('main.tf'), 34, { b: 2, c: '#1F5B3E', w: b[2], al: 'center' }) + T.t(x + b[0], y + b[1] + 116, '40 settings', 22, { b: 1, c: '#1F5B3E', w: b[2], al: 'center' }), x + 192, y + 238)
      + T.g('tk', T.svg(T.tick(x + 356, y + 146, 20)), x + 356, y + 146);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w;
    return T.call(b, 'Office', '00:05') + T.wave(x, y - 2, w, [[1, '@office', 1200], [2, '@nobody', 1300], [3, '@clicked', 1100, 1], [4, '@try', 1200, 1]])
      + T.says('s1', x, y + 56, w, 'Office', ['The server', 'is dead.']) + T.says('s2', x, y + 162, w, 'Office', ['How was it', 'set up?']) + T.says('s3', x, y + 268, w, 'You', ['I clicked it', 'by hand.'], { me: 1 });
  };
  sc = k.scr({ id: 'o31', open: 1, pair: 'rosa-phone', clean: 1, field: false, tag: 'Rosa, engineer', body: body, sad: [2, '@nobody'], ray: [1, '@office'], three: [5, '@server'], off: [6, '@terraform'],
    cue: { want: ['Open in minutes', [2, '@new']], got: ['Closed all day', [4, '@closed']] }, panel: panel });
  sc.play('s1', { in: 1 }, [[1, '@server']]); sc.play('s2', { in: 1 }, [[2, '@how']]); sc.play('s3', { in: 1 }, [[3, '@clicked']]);
  sc.play('h0', {}, [[5, '@nobody', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[5, '@nobody', { o: 1 }, 260, -180], [6, '@terraform', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[6, '@file', { o: 1 }, 260]]);
  sc.play('p0', {}, [[5, '@nobody', { o: 0 }, 200]]); sc.play('p1', { o: 0 }, [[5, '@nobody', { o: 1 }, 300], [6, '@write', { o: 0 }, 200]]); sc.play('p2', { o: 0 }, [[6, '@write', { o: 1 }, 420, -160]]); sc.play('tk', { s: .4, o: 0 }, [[6, '@builds', { s: 1, o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Terraform'], ['You write the setup into a file,', 'and the tool builds it'], { on: 6, wait: '@terraform+800' }, '@file+500', 104) + t.promise(92, 400, [['Write the setup as a file', '@write'], ['Read the plan', '@read'], ['Let the tool build a shop', '@let']], 7) };
  };
})();
