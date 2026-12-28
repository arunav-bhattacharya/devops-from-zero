/* Step 1, the opening in three parts: Zoe at her desk, the coding agent on her laptop with the words "This is safe.", then the log of the database, and behind the scene a garden fence.
   The report goes in through the small gate. A bush moves away, and a second gate stands open to the street. At the title it is closed, and the first gate has one address. */
(function () {
  var k = KIT, S = k.S, t = k.studio, H = k.h65, sc, OK = '#1F5B3E';
  var panel = function (B, T) {
    var d = T.d, x = B.x, y = B.y + 100, F = function (id, what) { return T.g(id, T.svg(H.fence(d, x, y, what))); }, cy = y + H.FY + 260;
    var man = function (id, px, fill, sign) { return T.g(id, T.svg(H.man(d, x + px, cy, fill) + (sign ? d.box(x + px - 36, cy - 62, 72, 32, 5, '#fff', 1.6) : '')) + (sign ? T.row(x + px - 36, cy - 62, 32, sign, 22, { b: 2, w: 72, al: 'center' }) : ''), x + px, cy - 40); };
    var plate = function (id, px, w, s, fill, c) { return T.g(id, T.svg(d.box(px, y + 172, w, 38, 6, fill, 1.8, c)) + T.row(px, y + 172, 38, s, 23, { b: 2, c: c, w: w, al: 'center' }), px + w / 2, y + 191); };
    return T.top('h0', '', 'One gate for the report') + T.top('h1', '', 'A second open gate', T.CLAY) + T.top('h2', '', 'Nobody asked', T.CLAY) + T.top('h3', '', 'Who can come in?') + T.top('h4', '', 'One address can', '#2F7D55')
      + T.svg(H.fence(d, x, y, 'back')) + T.row(x + 96, y + 72, 34, 'Database', 23, { b: 2, w: 153, al: 'center' })
      + F('a0', 'g1open') + F('a1', 'g1ok') + F('b1', 'g2bad') + F('b2', 'g2closed') + plate('p1', x - 6, 146, '203.0.113.25', '#CFE8DF', OK) + plate('p2', x + 215, 130, '0.0.0.0/0', '#F6D5CB', T.CLAY)
      + man('m0', H.G1 + 47, d.c.blue, 'report') + [H.G2 + 23, H.G2 + 48, H.G2 + 73].map(function (px, i) { return man('s' + i, px, d.c.clay); }).join('') + F('bu', 'bush') + F('bs', 'small') + T.g('tk', T.svg(T.tick(x + H.G1 + 90, y + H.FY + 16, 18)), x + H.G1 + 90, y + H.FY + 16);
  };
  // the laptop: first the coding agent, then the log of the database
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, W = { c: '#fff' }, i, log = '';
    for (i = 0; i < 6; i++) log += T.cmd('f' + i, x, y + i * 32, 'FATAL: password auth...', { z: 20.5, c: '#F4B3A3' });
    return T.g('pa', T.ttl('ta', b, 'Coding agent', { dark: 1 })
      + T.you('yo', x, y, w, ['The report tool cannot', 'reach the database on', 'port 5432. Write a firewall', 'rule in Terraform for AWS.']) + T.did('d1', x, y + 138, 'Writes report.tf') + T.did('d2', x, y + 174, '“This is safe.”')
      + T.card2('c1', x, y + 218, w, 'Sales report', 'Full', 'ok') + T.did('d3', x, y + 312, 'Check of the form', { ok: 1 }) + T.did('d4', x, y + 348, 'Live on the same day', { ok: 1 }))
      + T.g('pb', T.ttl('tb', b, 'Log of the database', { dark: 1 }) + log) + T.sum('su', x, y + 206, w, 'Failed sign-ins', '40,000', { bad: 1 }) + T.g('no', T.t(x + 2, y + 310, 'Example number', 20.5, { c: T.dark.dim }))
      + T.g('sa', T.t(x, y + 356, 'The assistant said:', 20.5, { c: T.dark.dim }) + T.t(x, y + 384, '“This is safe.”', 25, { b: 2, c: '#fff' })) + T.g('ci', T.svg(T.box(x - 4, y + 426, w + 8, 44, 8, '#4A2B2B', 0)) + T.row(x + 5, y + 426, 44, T.mono('cidr_ipv4 = "0.0.0.0/0"'), 20.5, { c: T.dark.bad }));
  };
  sc = k.scr({ id: 'o65', open: 1, pair: 'zoe-office', clean: 1, screen: 'window', dark: 1, title: ' ', tag: 'Zoe, engineer', sad: [3, '@forty'], three: [4, '@rule'], off: [7, '@answer'], ray: [1, '@writes'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 560,
    cue: { want: ['One tool gets in', [4, '@let']], got: ['Everybody gets in', [4, '@internet']] }, panel: panel, body: body });
  var P = function (id, a, L) { sc.play(id, a, L); }, IN = { in: 1 };
  P('yo', {}, []); P('d1', IN, [[1, '@writes']]); P('d2', IN, [[1, '@rule']]); P('c1', IN, [[1, '@works']]); P('d3', IN, [[2, '@green']]); P('d4', IN, [[2, '@live']]);
  P('pa', {}, [[3, '@later', { o: 0 }, 200]]); P('pb', { o: 0 }, [[3, '@later', { o: 1 }, 240, -180]]);
  [0, 1, 2, 3, 4, 5].forEach(function (i) { P('f' + i, { o: 0 }, [[3, '@log', { o: 1 }, 120, -i * 170]]); });
  P('su', IN, [[3, '@forty']]); P('no', { o: 0 }, [[3, '@forty', { o: 1 }, 240, -300]]); P('sa', { o: 0 }, [[4, '@rule', { o: 1 }, 260]]); P('ci', { o: 0 }, [[4, '@other', { o: 1 }, 260]]);
  // the head line
  [[null, [4, '@other']], [[4, '@other'], [6, '@nobody']], [[6, '@nobody'], [7, '@answer']], [[7, '@answer'], [7, '@proves']], [[7, '@proves'], null]].forEach(function (q, i) { P('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  // the report goes in, the bush moves away, the strangers go in, and at the title the second gate closes
  var Z = [7, '@proves'];
  P('m0', {}, [[4, '@tool', { y: -120 }, 700], [4, '@also', { y: -120, o: 0 }, 200], [7, '@question', { y: 0, o: 0 }, 20], [7, '@question', { y: 0, o: 1 }, 300, -60]]);
  P('bu', {}, [[4, '@other', { x: -118 }, 620], [7, '@answer', { x: -118, o: 0 }, 260]]); P('bs', { o: 0 }, [[7, '@answer', { o: 1 }, 260, -200]]);
  P('b1', { o: 0 }, [[4, '@other', { o: 1 }, 200], [Z[0], Z[1], { o: 0 }, 200]]); P('b2', { o: 0 }, [[Z[0], Z[1], { o: 1 }, 260]]); P('p2', { o: 0 }, [[4, '@other', { o: 1 }, 260, -420], [7, '@answer', { o: 0 }, 220]]);
  [0, 1, 2].forEach(function (i) { P('s' + i, { y: 30, o: 0 }, [[4, '@computers', { y: 0, o: 1 }, 300, -i * 160], [6, '@asked', { y: -104 }, 700, -i * 160], [7, '@answer', { y: -104, o: 0 }, 220]]); });
  P('a0', {}, [[Z[0], Z[1], { o: 0 }, 160]]); P('a1', { o: 0 }, [[Z[0], Z[1], { o: 1 }, 260]]); P('p1', { o: 0 }, [[Z[0], Z[1], { o: 1 }, 300, -160]]); P('tk', { s: .4, o: 0 }, [[7, '@question', { s: 1, o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Check the', 'AI assistant'], ['Each check proves only', 'the question that it asks'], { on: 7, wait: '@answer+800' }, '@proves+300', 84) + t.promise(92, 400, [['Which check finds which fault', '@which'], ['How to stop an open rule', '@stop']], 8) };
  };
})();
