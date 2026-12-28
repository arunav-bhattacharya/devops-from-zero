/* Step 1, the opening in three parts: Laura in the café with the page of Parcelpost, and behind the scene three clipboards on one nail strip, one for each server, with the same four lines.
   One box is empty: the certificate of web3. The payments go to the three servers in turn, so the third one fails. At the title the last box gets its tick: twelve green ticks. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, x = B.x, w = B.w, y = B.y + 118, bw = (w - 28) / 3, bh = 398, X = [0, 1, 2].map(function (i) { return x + i * (bw + 14); }), R = function (j) { return y + 92 + j * 82; };
    var box = function (i, j, m) { return T.svg(k.boxMark(X[i] + bw / 2, R(j), 42, m)); };
    var pay = function (n) { var i = (n - 1) % 3, q = Math.floor((n - 1) / 3), g = (bw - 12) / 3, px = X[i] + q * (g + 6), py = y + bh + 20, bad = i === 2; return T.g('p' + n, T.svg(T.box(px, py, g, 40, 7, bad ? d.c.clay : d.c.green, 1.5, bad ? d.c.red : d.c.ok)) + T.row(px, py, 40, n, 22, { b: 2, w: g, al: 'center', c: bad ? T.CLAY : '#1F5B3E' }), px + g / 2, py + 20) + (bad ? T.g('g' + n, T.svg(T.box(px, py, g, 40, 7, d.c.green, 1.5, d.c.ok)) + T.row(px, py, 40, n, 22, { b: 2, w: g, al: 'center', c: '#1F5B3E' }), px + g / 2, py + 20) : ''); };
    return T.top('h0', '', 'Three payment servers') + T.top('h1', '', 'One certificate is missing', T.CLAY) + T.top('h2', '', 'The start page is good') + T.top('h3', '', 'Four lines for each server') + T.top('h4', '', 'All twelve are right', OK)
      + T.svg(T.box(x - 4, y - 26, w + 8, 14, 3, d.c.deep, 1.4) + X.map(function (q) { return d.disc(q + bw / 2, y - 19, 3.4, '#fff', 1.2); }).join('') + X.map(function (q) { return k.board(q, y, bw, bh); }).join(''))
      + X.map(function (q, i) { return T.t(q, y + 27, 'web' + (i + 1), 26, { b: 2, w: bw, al: 'center' }) + k.FOUR.map(function (s, j) { return (i === 2 && j === 2 ? T.g('bx', box(2, 2, 'tick'), q + bw / 2, R(2)) + T.g('bn', box(2, 2, ''), q + bw / 2, R(2)) + T.g('bm', box(2, 2, 'miss'), q + bw / 2, R(2)) + T.g('wm', T.t(q, R(j) + 22, s, 21.5, { b: 2, w: bw, al: 'center', c: T.CLAY })) + T.g('wg', T.t(q, R(j) + 22, s, 21.5, { w: bw, al: 'center' })) : box(i, j, 'tick') + T.t(q, R(j) + 22, s, 21.5, { w: bw, al: 'center' })); }).join(''); }).join('')
      + T.g('rg', T.svg('<rect x="' + (X[0] + bw / 2 - 28) + '" y="' + (R(2) - 28) + '" width="56" height="56" rx="13" fill="none" stroke="#2F6FD8" stroke-width="4"/>')) + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(pay).join('')
      + X.map(function (q, i) { return T.g('l' + i, T.svg(d.disc(q + 34, y + bh + 86, 9, '#5DB974', 1.3)) + T.row(q + 52, y + bh + 70, 32, 'good', 22, { b: 1, c: OK })); }).join('');
  };
  // the page of Parcelpost: the label, a button, a failed payment, and the second try
  var body = function (b, T) {
    var x = b.x, y = b.y + 4, w = b.w;
    return T.sum('bs', x, y, w, 'Parcel label', '2 kg') + T.line('b1', x, y + 112, w, 'To', 'Berlin') + T.btn('bp', x, y + 176, w, 'Pay') + T.btn('bw', x, y + 176, w, 'One moment ...', { off: 1 }) + T.btn('bt', x, y + 176, w, 'Try again') + T.btn('bd', x, y + 176, w, 'Paid', { ok: 1 })
      + T.note('nf', x, y + 244, w, ['Payment failed'], 'bad') + T.note('ng', x, y + 244, w, ['Label paid'], 'ok') + T.tap('t1', x + w - 44, y + 202) + T.tap('t2', x + w - 44, y + 202);
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu1-cafe', clean: 1, tag: 'Laura, customer', app: 'Parcelpost', field: false, sad: [2, '@failed'], three: [4, '@servers'], off: [7, '@ansible'], ray: [1, '@every'],
    cue: { want: ['Label paid', [2, '@label']], got: ['Payment failed', [2, '@failed']] }, panel: panel, body: body });
  var tap = function (id, s, w) { sc.play(id, { s: 1.6, o: 0 }, [[s, w, { s: 1, o: 1 }, 220, 420], [s, w, { s: 1.5, o: 0 }, 260, 0]]); };
  tap('t1', 2, '@payment'); tap('t2', 3, '@again');
  sc.play('bp', {}, [[2, '@payment', { o: 0 }, 160, 100]]); sc.play('bw', { o: 0 }, [[2, '@payment', { o: 1 }, 160, 0], [2, '@failed', { o: 0 }, 140], [3, '@again', { o: 1 }, 160, 0], [3, '@works', { o: 0 }, 140]]);
  sc.play('bt', { o: 0 }, [[2, '@failed', { o: 1 }, 220, -160], [3, '@again', { o: 0 }, 140, 100]]); sc.play('bd', { o: 0 }, [[3, '@works', { o: 1 }, 220, -160]]);
  sc.play('nf', { in: 1 }, [[2, '@failed'], [3, '@again', { o: 0 }, 160]]); sc.play('ng', { o: 0 }, [[3, '@works', { o: 1 }, 240]]);
  [[null, [4, '@no']], [[4, '@no'], [6, '@start']], [[6, '@start'], [7, '@ansible']], [[7, '@ansible'], [7, '@checks']], [[7, '@checks'], null]].forEach(function (q, i) { sc.play('h' + i, q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  // the box of web3
  sc.play('bx', { s: .4, o: 0 }, [[7, '@checks', { s: 1, o: 1 }, 320, -120]]); sc.play('bn', {}, [[4, '@no', { o: 0 }, 200]]); sc.play('bm', { o: 0 }, [[4, '@no', { o: 1 }, 200, -60], [7, '@checks', { o: 0 }, 160]]); sc.play('wm', { o: 0 }, [[4, '@no', { o: 1 }, 200, -160], [7, '@checks', { o: 0 }, 160]]); sc.play('wg', {}, [[4, '@no', { o: 0 }, 160], [7, '@checks', { o: 1 }, 200, -160]]);
  // somebody copies the file by hand: web1, web2, and never web3
  sc.play('rg', { o: 0 }, [[5, '@file', { o: 1 }, 220], [5, '@server', { x: 156 }, 520], [5, '@forgot', { o: 0 }, 200]]);
  // the payments go to the servers in turn
  [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (n) { sc.play('p' + n, { y: -18, o: 0 }, [[4, '@payments', { y: 0, o: 1 }, 200, -(n - 1) * 150]].concat(n % 3 ? [] : [[7, '@checks', { o: 0 }, 160]])); if (!(n % 3)) sc.play('g' + n, { o: 0 }, [[7, '@checks', { o: 1 }, 260, -160]]); });
  [0, 1, 2].forEach(function (i) { sc.play('l' + i, { o: 0 }, [[6, '@good', { o: 1 }, 240, -i * 160]]); });
  // sentence 1: nine payments in a row, and each third one fails
  var row = function () { var x = 440, y = 530, i, q = '<rect class="sheet" x="' + x + '" y="' + y + '" width="404" height="112" rx="14"/>' + k.text(x + 20, y + 36, 'Nine payments, one after the other', { s: 'font-size:22px;font-weight:600' }); for (i = 0; i < 9; i++) q += '<g class="own"><rect x="' + (x + 20 + i * 41) + '" y="' + (y + 54) + '" width="36" height="40" rx="7" fill="' + (i % 3 === 2 ? '#F6D5CB' : '#CFE8DF') + '" stroke="' + (i % 3 === 2 ? '#B24A31' : '#2F7D55') + '" stroke-width="1.6"/><text x="' + (x + 38 + i * 41) + '" y="' + (y + 81.5) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:' + (i % 3 === 2 ? '#A03E28' : '#1F5B3E') + '">' + (i + 1) + '</text></g>'; return t.part(k.ink.svg(q), { on: 1, off: '4@servers', wait: '@third' }); };
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + row() + t.name(84, 86, ['Ansible'], ['You write how each server', 'must be, and it checks all'], { on: 7, wait: '@ansible+800' }, '@write', 104) + t.promise(92, 400, [['List your servers', '@list'], ['Ask them one question', '@ask'], ['Write a playbook', '@playbook']], 8) };
  };
})();
