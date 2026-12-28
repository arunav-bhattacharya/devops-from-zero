/* Step 1, the opening in three parts: Kate at home in the evening, the email and the page with the script on her laptop, and behind the scene a taxi meter that counts for forty servers.
   They all start from one key. At the title the meter stands at zero, the script has only a name in line four, and a card with an end time lies beside it. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55', AM = ['$0', '$900', '$2,100', '$3,400', '$4,300'];
  var panel = function (B, T) {
    var d = T.d, c = d.c, x = B.x + 4, w = 338, y = B.y + 150, gy = y + 296, mini = function (X, Y) { return d.box(X, Y, 34, 20, 3.5, c.clay, 1.3, c.red) + d.line('M' + (X + 6) + ' ' + (Y + 7) + 'h13M' + (X + 6) + ' ' + (Y + 13) + 'h13', c.red, 1.8) + d.disc(X + 27, Y + 10, 2.6, c.red, 0); };
    var disp = function (id, s, col) { return T.g(id, T.row(x + 24, y + 66, 92, s, 58, { b: 2, c: col, w: w - 48, al: 'center' })); };
    var head = function (id, s, col) { return T.g(id, T.row(x + 24, y + 14, 44, s, 24, { b: 2, c: col })); };
    return T.top('h1', '', 'One key, 40 servers', T.CLAY) + T.top('h2', '', 'Many hours late', T.CLAY) + T.top('h3', '', 'No password asked', T.CLAY) + T.top('h4', '', 'No key to steal', OK)
      + T.g('m0', T.svg(k.d13.meter(x, y, w, 'bad'))) + T.g('m1', T.svg(k.d13.meter(x, y, w, 'ok'))) + head('t0', 'The bill') + AM.map(function (a, i) { return disp('a' + i, a, i ? '#F4A79A' : '#E9EFF9'); }).join('') + disp('az', '$0', '#8FE0B4')
      + T.g('ky', T.svg(d.key(x + 118, y + 246, 2, c.red)) + T.row(x + 226, y + 232, 32, 'one key', 24, { b: 2, c: T.CLAY }), x + 150, y + 246)
      + [0, 1, 2, 3, 4].map(function (r) { return T.g('r' + r, T.svg(d.many(8, function (q) { return mini(x + 4 + q * 42.4, gy + r * 34); }))); }).join('')
      + T.g('sc', T.svg(d.sheet(x, y + 236, 200, 236, '#fff')) + T.row(x + 16, y + 246, 30, 'report.sh', 21, { b: 2 }) + [1, 2, 3, 5, 6].map(function (n) { return T.row(x + 14, y + 252 + n * 30, 28, n, 20.5, { c: T.MUT }) + T.svg(d.box(x + 40, y + 262 + n * 30, [0, 120, 140, 60, 0, 130, 96][n], 7, 3.5, '#C3D1E8', 0)); }).join('') + T.svg(d.box(x + 8, y + 370, 184, 32, 5, c.green, 0)) + T.row(x + 14, y + 372, 28, 4, 20.5, { b: 2, c: '#1F5B3E' }) + T.row(x + 38, y + 372, 28, 'report-reader', 21, { b: 2, c: '#1F5B3E' }))
      + T.g('cd', T.svg(d.box(x + 214, y + 292, 124, 124, 12, c.green, 2, c.ok) + d.disc(x + 276, y + 332, 24, '#fff', 3, c.ok) + d.line('M' + (x + 276) + ' ' + (y + 317) + 'v15l10 6', c.ok, 3.4)) + T.row(x + 214, y + 368, 34, 'It ends', 22, { b: 2, c: '#1F5B3E', w: 124, al: 'center' }), x + 276, y + 354) + T.g('tk', T.svg(T.tick(x + 338, y + 292, 17)), x + 338, y + 292);
  };
  // the email, and below it the public page with the script
  var body = function (b, T) {
    var x = b.x, y = b.y, w = b.w, L = ['#!/usr/bin/env bash', '# One day', 'set -eu', 'export ...=AKIA...', 'aws s3 cp ...'], ln = function (i, c) { return T.row(x + 12, y + 288 + i * 34, 32, T.mono('<span style="color:' + (c || '#8794AE') + '">' + (i + 1) + '</span>&nbsp;' + L[i]), 20.5, { c: c }); };
    return T.g('ml', T.mail({ x: x, y: y, w: w, h: b.h }, 'From', 'AWS Budgets', 'Your bill')) + T.sum('su', x, y + 122, w, 'Practice Desk, this month', '$4,300', { bad: 1 })
      + T.g('pg', T.file(x, y + 240, w, 226, 'Public page') + [0, 1, 2, 3, 4].map(function (i) { return ln(i); }).join('')) + T.g('l4', T.svg(T.box(x + 4, y + 390, w - 8, 34, 6, '#F6D5CB', 1.4, '#B24A31')) + ln(3, T.CLAY));
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'kate-home', clean: 1, tag: 'Kate, engineer', title: 'Browser', sad: [1, '@four'], three: [4, '@strangers'], off: [7, '@account'], ray: [1, '@email'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 560,
    cue: { want: ['One script', [2, '@script']], got: ['Forty servers', [4, '@forty']] }, panel: panel, body: body });
  sc.play('ml', { o: 0 }, [[1, '@email', { o: 1 }, 260]]); sc.play('su', { in: 1 }, [[1, '@four']]); sc.play('pg', { in: 1 }, [[2, '@public']]); sc.play('l4', { o: 0 }, [[3, '@line', { o: 1 }, 240]]);
  [[null, [5, '@email']], [[5, '@email'], [6, '@nobody']], [[6, '@nobody'], [7, '@account']], [[7, '@account'], null]].forEach(function (q, i) { sc.play('h' + (i + 1), q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  sc.play('m0', {}, [[7, '@account', { o: 0 }, 200]]); sc.play('m1', { o: 0 }, [[7, '@account', { o: 1 }, 200]]); sc.play('t0', {}, []);
  // the amount: it runs from sentence 4 to 5
  var AT = [null, [4, '@large'], [5, '@worked'], [5, '@day'], [5, '@email']];
  AM.forEach(function (_, i) { sc.play('a' + i, i ? { o: 0 } : {}, (i ? [[AT[i][0], AT[i][1], { o: 1 }, 60]] : []).concat([i < 4 ? [AT[i + 1][0], AT[i + 1][1], { o: 0 }, 60] : [7, '@account', { o: 0 }, 160]])); });
  sc.play('az', { o: 0 }, [[7, '@account', { o: 1 }, 220, -180]]);
  sc.play('ky', {}, [[7, '@account', { o: 0 }, 180]]); ['@forty', '@large', '@servers', '@regions', '@never'].forEach(function (w, r) { sc.play('r' + r, { o: 0, y: -40 }, [[4, w, { o: 1, y: 0 }, 300], [7, '@account', { o: 0 }, 180]]); });
  sc.play('sc', { in: 1 }, [[7, '@account', null, 0, -240]].map(function () { return [7, '@stored']; })); sc.play('cd', { in: 1 }, [[7, '@programs']]); sc.play('tk', { s: .4, o: 0 }, [[7, '@role', { s: 1, o: 1 }, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['An account with', 'no stored key'], ['People sign in,', 'and programs take a role'], { on: 7, wait: '@account+800' }, '@people', 72) + t.promise(92, 400, [['An account that is safe', '@safe'], ['A sign-in with no key', '@sign'], ['A private bucket', '@private']], 8) };
  };
})();
