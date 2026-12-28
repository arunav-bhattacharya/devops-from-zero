/* Step 1, the opening in three parts: David in his room at night with the page of the signed novel on his phone, and behind the scene three lifts, one for each copy of the shop. The crowd fills the first cabin, its cable goes, then the two others.
   At the title there are six lifts, each one with room. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc, OK = '#2F7D55';
  var panel = function (B, T) {
    var x = B.x + 4, w = B.w - 8, y = B.y + 92, LW = 138, G = (w - 3 * LW) / 2, H = 470, X = [0, 1, 2].map(function (i) { return x + i * (LW + G); }), F = function (m) { return Object.assign({ r: 44, plate: 64, ch: 150 }, m); }, H6 = 232;
    var one = function (i) { var X0 = X[i], c = X0 + LW / 2, m = y + 300, L = function (id, f) { return T.g(id + i, T.svg(k.lift43(X0, y, LW, H, F(f))), c, m); };
      return T.svg(k.lift43(X0, y, LW, H, F({ only: ['shaft'] })) + T.box(X0 + 4, y + 55, LW - 8, 58, 6, '#fff', 1.6)) + T.row(X0 + 4, y + 57, 28, 'At most', 21, { w: LW - 8, al: 'center' }) + T.row(X0 + 4, y + 82, 28, '256 Mi', 24, { b: 2, w: LW - 8, al: 'center' })
        + L('ca', { only: ['cabin', 'folk'], p: 3 }) + L('nn', { only: ['needle'], needle: 'n' }) + L('cf', { only: ['cabin', 'folk'], p: 12, z: 33 }) + L('nr', { only: ['needle'], needle: 'r' }) + L('cd', { only: ['cabin'], state: 'dead' }) + T.g('pr' + i, T.svg(T.box(X0 + 4, y + 55, LW - 8, 58, 6, 'none', 3.4, '#B24A31')), c, m); };
    var six = ''; for (var j = 0; j < 6; j++) six += k.lift43(X[j % 3], y + Math.floor(j / 3) * (H6 + 14), LW, H6, { r: 36, ch: 112, up: 26, p: 2, cols: 2, z: 36, needle: 'l', c: '#2F7D55' });
    return T.top('h0', '', 'Three copies of the shop') + T.top('h1', '', 'More than its part', T.CLAY) + T.top('h2', '', 'One after the other', T.CLAY) + T.top('h3', '', 'Nobody saw the danger') + T.top('h4', '', 'Room for the crowd', OK)
      + T.g('all', one(0) + one(1) + one(2), x + w / 2, y + 240)
      + T.g('ev', T.svg(T.box(x + 40, y + 484, w - 80, 50, 10, '#DCE6F6', 1.4)) + T.row(x + 40, y + 484, 50, 'Normal evening: less than half', 23, { b: 1, w: w - 80, al: 'center' }), x + w / 2, y + 508)
      + T.g('six', T.svg(six) + T.row(x, y + 490, 40, 'Six copies, each with room', 25, { b: 2, c: '#1F5B3E', w: w, al: 'center' }), x + w / 2, y + 240);
  };
  var body = function (b, T) {
    var x = b.x, y = b.y + 2, w = b.w, d = T.d, cw = 134;
    return T.g('pg', T.t(x, y, 'Signed novel', 26, { b: 2 }) + T.svg(d.box(x + w / 2 - cw / 2, y + 48, cw, 158, 6, '#6A5A8C', 1.6) + d.line('M' + (x + w / 2 - cw / 2 + 12) + ' ' + (y + 48) + 'v158', '#fff', 1.6) + k.known.sign('bookshop', x + w / 2 + 6, y + 122, 64, '#fff')) + T.line('pr', x, y + 226, w, 'Price', '40 euros') + T.row(x, y + 284, 34, 'Sale starts at 22:00', 21, { b: 1, w: w, al: 'center' }) + T.btn('bt', x, y + 330, w, 'Buy'))
      + T.g('wh', T.svg(T.box(x - 4, y - 6, w + 8, 400, 0, '#fff', 0) + '<circle cx="' + (x + w / 2) + '" cy="' + (y + 176) + '" r="26" fill="none" stroke="#DDE4F0" stroke-width="7"/><path d="M' + (x + w / 2) + ' ' + (y + 150) + 'a26 26 0 0 1 26 26" fill="none" stroke="#8794AE" stroke-width="7" stroke-linecap="round"/>'), x + w / 2, y + 180);
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu8-room', clean: 1, tag: 'David, customer', app: 'Bookshop', field: false, sad: [2, '@white'], three: [3, '@three'], off: [7, '@cure'], ray: [1, '@bookshop'],
    cue: { want: ['Book in the basket', [2, '@ready']], got: ['White page', [2, '@white']] }, panel: panel, body: body });
  sc.play('pg', {}, []); sc.play('pr', {}, []); sc.play('bt', {}, []); sc.play('wh', { o: 0 }, [[2, '@white', { o: 1 }, 220]]);
  [[null, [4, '@needs'], 'h0'], [[4, '@needs'], [5, '@now'], 'h1'], [[5, '@now'], [6, '@normal'], 'h2'], [[6, '@normal'], [7, '@cure'], 'h3'], [[7, '@cure'], null, 'h4']].forEach(function (q) { sc.play(q[2], q[0] ? { o: 0 } : {}, (q[0] ? [[q[0][0], q[0][1], { o: 1 }, 260, -180]] : []).concat(q[1] ? [[q[1][0], q[1][1], { o: 0 }, 180]] : [])); });
  var FULL = [[4, '@crowd'], [5, '@go'], [5, '@go']], END = [[4, '@stops'], [5, '@these'], [5, '@die']];
  [0, 1, 2].forEach(function (i) { var f = FULL[i], e = END[i], off = [7, '@cure', { o: 0 }, 160];
    sc.play('ca' + i, {}, [[f[0], f[1], { o: 0 }, 160, -120]]); sc.play('nn' + i, {}, [[f[0], f[1], { o: 0 }, 160, -120]]); sc.play('cf' + i, { o: 0 }, [[f[0], f[1], { o: 1 }, 260], [e[0], e[1], { o: 0 }, 120]]); sc.play('cd' + i, { o: 0 }, [[e[0], e[1], { o: 1 }, 160]]);
    sc.play('nr' + i, { o: 0 }, [[f[0], f[1], { o: 1 }, 220, -260]]); sc.play('pr' + i, { o: 0 }, [[f[0], f[1], { o: 1 }, 220, -260]]); });
  sc.play('all', {}, [[7, '@cure', { o: 0 }, 180]]); sc.play('ev', { o: 0 }, [[6, '@normal', { o: 1 }, 260], [7, '@cure', { o: 0 }, 180]]); sc.play('six', { o: 0 }, [[7, '@cure', { o: 1 }, 300, -240]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html.replace('>9:41<', '>22:00<') + t.name(84, 86, ['Health, limits', 'and more copies'], ['A shop that lives', 'through its crowd'], { on: 7, wait: '@cure+800' }, '@parts+600', 74) + t.promise(92, 440, [['Ask each copy how it is', '@build'], ['Set the right limits', '@three'], ['Let the copies grow', '@grow']], 8) };
  };
})();
