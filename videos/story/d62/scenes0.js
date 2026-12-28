/* Step 1, the opening in three parts: Paula in the canteen; the email with the report of the week; and behind the scene a door with a keyhole. Through the keyhole you see three marks, and the room behind the door has 412.
   At the title it is the same room, and the door is open. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, V = k.door(d, B.x + 16, B.y + 98), cx = V.cx, tag = function (id, s, w, y, fill, c) { return T.g(id, T.svg(d.box(cx - w / 2, y, w, 42, 8, fill, 1.4)) + T.row(cx - w / 2, y, 42, s, 24, { b: 2, c: c, w: w, al: 'center' }), cx, y + 21); };
    return T.top('h0', '', 'Through the keyhole: 3') + T.top('h1', '', 'In the room: 412', T.CLAY) + T.top('h2', '', 'The door is open: 412', OK)
      + T.svg(V.base) + T.g('hid', T.svg(V.hid)) + T.g('all', T.svg(V.all)) + T.g('three', T.svg(V.three)) + T.g('leaf', T.svg(V.leaf)) + T.g('hole', T.svg(V.hole)) + T.g('open', T.svg(V.open))
      + tag('l2', 'last 2 hours', 160, V.cy + 222, '#DCE6F6', '#17233F') + tag('l7', 'seven days', 152, B.y + 116, '#F6D5CB', T.CLAY) + tag('g7', 'seven days', 152, B.y + 116, '#CFE8DF', '#1F5B3E') + T.g('tk', T.svg(T.tick(cx + 2, V.cy + 64, 40)), cx, V.cy + 64);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y - 8, w = b.w;
    return T.t(x, y, 'From', 20.5, { c: T.MUT }) + T.t(x, y + 25, 'Ticketline reports', 23, { b: 1 }) + T.t(x, y + 64, 'Subject', 20.5, { c: T.MUT }) + T.t(x, y + 89, 'Failed payments', 23, { b: 1 }) + T.t(x, y + 116, 'of the week', 23, { b: 1 })
      + T.sum('n', x, y + 158, w, 'This week', '3 errors', {}) + T.bub('re', b, y + 274, ['Yes to the sale', 'on Friday'], 1) + T.note('fr', x, y + 372, w, ['Friday: the payments', 'fail again'], 'bad');
  };
  sc = k.scr({ id: 'o62', open: 1, pair: 'cu9-break', clean: 1, field: false, app: 'Mail', tag: 'Paula, head of the shop', body: body, sad: [3, '@failed'], ray: [1, '@report'], three: [3, '@four'], off: [6, '@dql'],
    cue: { want: ['412 errors', [3, '@four']], got: ['3 errors', [3, '@failed']] }, panel: panel });
  sc.play('n', {}, []); sc.play('nv', { o: 0 }, [[1, '@three', { o: 1 }, 240]]); sc.play('re', { in: 1 }, [[2, '@yes']]); sc.play('fr', { in: 1 }, [[4, '@fault']]);
  sc.play('h0', {}, [[5, '@time', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[5, '@time', { o: 1 }, 260, -180], [6, '@dql', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[6, '@answers', { o: 1 }, 260]]);
  sc.play('three', {}, [[6, '@answers', { o: 0 }, 260]]); sc.play('hid', {}, [[6, '@dql', { o: 0 }, 160]]); sc.play('all', { o: 0 }, [[6, '@answers', { o: 1 }, 200]]);
  sc.play('leaf', {}, [[5, '@time', { o: .16 }, 600], [6, '@dql', { o: 1 }, 160], [6, '@answers', { o: 0 }, 420]]); sc.play('hole', {}, [[6, '@answers', { o: 0 }, 300]]); sc.play('open', { o: 0 }, [[6, '@answers', { o: 1 }, 420]]);
  sc.play('l2', { o: 0, s: .7 }, [[5, '@two', { o: 1, s: 1 }, 300], [6, '@answers', { o: 0 }, 180]]); sc.play('l7', { o: 0, s: .7 }, [[5, '@range', { o: 1, s: 1 }, 300], [6, '@dql', { o: 0 }, 160]]); sc.play('g7', { o: 0, s: .7 }, [[6, '@answers', { o: 1, s: 1 }, 320, -300]]); sc.play('tk', { o: 0, s: .4 }, [[6, '@ask', { o: 1, s: 1 }, 320]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html.replace('>9:41<', '>12:02<') + t.name(84, 86, ['DQL'], ['The language that asks', 'the data store of Dynatrace'], { on: 6, wait: '@dql+800' }, '@queries', 124) + t.promise(92, 400, [['How data come in', '@data'], ['How a query grows', '@grows'], ['How it stops a release', '@stops']], 7) };
  };
})();
