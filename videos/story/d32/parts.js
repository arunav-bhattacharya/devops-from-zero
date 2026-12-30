/* What only this film has: the shops of the three cities (a container beside its address), the cards of the list, the order, and the long table of the wedding (steps 4 and 5).
   k.h32 has the small helpers that each scenes file uses. */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, P = PRO, K = P.K, Q = P.Q, H = k.h32 = {};
  // the prompt that waits, until its first command comes: the text for a line of a terminal
  k.idle = function () { return '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>'; };
  // the options of part(): sentence, word, highlights, end
  H.o = function (on, w, now, off) { return { on: on, wait: w, now: now || [], off: off }; };
  H.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  H.mono = function (x, y, s, z, f) { f = f || {}; return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (f.a ? ' text-anchor="' + f.a + '"' : '') + ' style="font-size:' + (z || 20) + 'px;font-weight:' + (f.b || 600) + ';fill:' + (f.c || '#1F2A44') + '">' + s + '</text>'; };
  // a white box with its highlight and something in it
  H.box = function (x, y, w, h, s, o, r) { r = r || 14; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r + 6) + '"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '"/>' + s, KP(o)); };
  // a free place with a broken line
  H.ghost = function (x, y, w, h, s, o, bad) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" fill-opacity=".6" stroke="' + (bad ? '#B4553F' : '#8EA3C6') + '" stroke-width="2.4" stroke-dasharray="9 8"/>' + (s ? text(x + w / 2, y + h / 2 + 9, s, { a: 'middle', c: bad ? 'badt' : 'k' }) : ''), KP(o)); };

  // the three places of the shops, the same in all steps
  H.X = [96, 466, 836]; H.W = 348; H.KEY = ['berlin', 'oslo', 'rome']; H.CITY = ['Berlin', 'Oslo', 'Rome']; H.PORT = [8101, 8102, 8103];
  H.ID = { a: ['4844fe6915fa', 'ca0b9cf78062', '2da18a307488'], b: ['58b02469d4be', '903c8b956c04'], c: ['d55f4f4d34e8', '0f1f3080f97d', '1eb75c6c97c1'] };
  // the container of a shop: city and port on its plate, the id below, and at the right a place for the order. f: { state, id (for a movement), h, x, w }
  H.shop = function (i, y, city, port, id, o, f) {
    f = f || {}; var x = f.x === undefined ? H.X[i] : f.x, w = f.w || H.W, h = f.h || 132, pw = f.pw || 212, py = y + (h - 84) / 2, bad = f.state === 'dead';
    return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/>' + k.crate(x, y, w, h, '', { state: f.state }) + '<g class="own"><rect x="' + (x + 18) + '" y="' + py + '" width="' + pw + '" height="84" rx="8" fill="#fff"/><text x="' + (x + 32) + '" y="' + (py + 34) + '" style="font-size:26px;font-weight:700;fill:' + (bad ? '#8E3A26' : '#1F2A44') + '">' + city + '</text>' + (port ? H.mono(x + 18 + pw - 14, py + 33, port, 22, { a: 'end' }) : '') + H.mono(x + 32, py + 68, id || '', 20, { b: 500 }) + '</g></g>', KP(o));
  };
  // the order: a small paper on the container
  H.order = function (i, y, o, f) {
    f = f || {}; var h = f.h || 132, x = (f.x === undefined ? H.X[i] : f.x) + 244, py = y + (h - 84) / 2, c = f.bad ? ['#FBEEEA', '#B4553F', '#8E3A26'] : ['#FFFDF6', '#B9A77C', '#1F2A44'];
    return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 5) + '" y="' + (py - 5) + '" width="98" height="94" rx="12"/><g class="own"><path d="M' + x + ',' + (py + 6) + ' a6,6 0 0 1 6,-6 H' + (x + 68) + ' l20,20 V' + (py + 78) + ' a6,6 0 0 1 -6,6 H' + (x + 6) + ' a6,6 0 0 1 -6,-6 Z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8" stroke-linejoin="round"/><path d="M' + (x + 68) + ',' + py + ' v14 a6,6 0 0 0 6,6 h14" fill="none" stroke="' + c[1] + '" stroke-width="1.8"/><text x="' + (x + 44) + '" y="' + (py + 41) + '" text-anchor="middle" style="font-size:21px;font-weight:600;fill:' + c[2] + '">order</text><text x="' + (x + 44) + '" y="' + (py + 69) + '" text-anchor="middle" style="font-size:25px;font-weight:700;fill:' + c[2] + '">1042</text></g></g>', KP(o));
  };
  // the address of a copy: a plate over its container. c: 'bad' | 'ok' | ''
  H.addr = function (i, y, s, o, c, f) {
    f = f || {}; var z = f.z || 22, w = s.replace(/&quot;/g, '"').length * z * .6 + 36, h = f.h || 44, x = (f.x === undefined ? H.X[i] + H.W / 2 : f.x) - w / 2, q = { bad: ['#F8E6E0', '#B4553F', '#8E3A26'], ok: ['#E6F4EA', '#3F8F5F', '#1F5B3E'] }[c] || ['#E6EEFB', '#3767B8', '#1D3F80'];
    return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="15"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="1.8"/>' + H.mono(x + w / 2, y + h / 2 + z * .35, s, z, { a: 'middle', b: 700, c: q[2] }) + '</g>', KP(o));
  };
  // one text of the list: a card
  H.item = function (x, y, s, o, f) {
    f = f || {}; var w = f.w || 190, h = f.h || 48, z = f.z || 24, c = { bad: ['#F8E6E0', '#B4553F', '#8E3A26'], ok: ['#E6F4EA', '#3F8F5F', '#1F5B3E'], off: ['#EEF0F4', '#AEB8CB', '#5A6884'] }[f.c] || ['#fff', '#9DB0CF', '#1F2A44'];
    return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="15"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"/>' + H.mono(x + w / 2, y + h / 2 + z * .35, s, z, { a: 'middle', c: c[2] }) + '</g>', KP(o));
  };
  // Docker: the field behind the three shops
  H.docker = function (y, h, o, note) { return part('<rect class="hl" x="78" y="' + (y - 7) + '" width="1124" height="' + (h + 14) + '" rx="22"/><rect class="own" x="84" y="' + y + '" width="1112" height="' + h + '" rx="16" fill="#EFF5FF" stroke="#5B8BE0" stroke-width="2"/>' + (note === 0 ? '' : k.whale(116, y + 26, 36) + text(142, y + 34, 'Docker', t.B)), KP(o)); };
  // a red or green line between two things that stand one over the other
  H.link = function (x, y0, y1, o, c) { return part('<path class="own" d="M' + x + ',' + y0 + ' V' + y1 + '" stroke="' + (c || '#B4553F') + '" stroke-width="4" stroke-linecap="round"/>', KP(o)); };

  // ---- the wedding. (X, Y) is the middle of the table on the floor, Z the size. u goes along the table, the guests sit behind it
  var Z = 2.7, CX = 752, CY = 408, U = [-72, 0, 72], w = { X: CX, Y: CY, Z: Z, U: U }; H.wed = w;
  w.at = function (u, v, z) { return [CX + Z * (u + v), CY + Z * ((u - v) / 2 - (z || 0))]; };
  w.step = function (n) { return [Z * 72 * n, Z * 36 * n]; };      // the way of a guest who goes n places to the right
  var OAK = P.OAK, CL = { t: '#FFFFFF', l: '#F1EEE8', r: '#DFDAD0' };
  K.D32Chair = function (x, y) { return P.box(x, y, -12, 12, 0, 4, 10, 52, { t: '#E9D3AE', l: '#D9BE93', r: '#C6A878' }); };
  K.D32Table = function (x, y) {
    var q = function (u, v, z) { return Q(x, y, u, v, z); }, s = P.shadow(x, y, -104, 146, -26, 26) + P.box(x, y, -100, 142, -22, 22, 0, 28, CL), i;
    for (i = 0; i < 3; i++) { var p = q(U[i] + 6, 8, 28.4); s += '<ellipse cx="' + p[0] + '" cy="' + (p[1] + 1) + '" rx="12.5" ry="6" fill="#C5D0E2"/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="12.5" ry="6" fill="#F6F9FE" stroke="#9DABC4" stroke-width=".7"/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="7.4" ry="3.4" fill="#fff" stroke="#C3D0E2" stroke-width=".5"/>'; }
    [-26, 46, 118].forEach(function (u) { var p = q(u, 13, 28); s += P.cyl ? '<g transform="translate(' + p[0] + ' ' + p[1] + ')"><path d="M-4.500,0 L-3.400,-11 H3.400 L4.500,0 Q0,2.600 -4.500,0 Z" fill="#8FB3D9" stroke="#5C82AE" stroke-width=".6"/><g stroke="#5E8A5A" stroke-width="1.100" fill="none"><path d="M0,-11 V-18 M-1,-11 Q-4,-15 -6,-17 M1,-11 Q4,-15 6,-17"/></g><circle cx="0" cy="-20" r="4" fill="#E9B4C3"/><circle cx="-6.500" cy="-17.500" r="3.500" fill="#F3D9A0"/><circle cx="6.500" cy="-17.500" r="3.500" fill="#D796AA"/><circle cx="0" cy="-20" r="1.300" fill="#fff"/><circle cx="-6.500" cy="-17.500" r="1.100" fill="#fff"/><circle cx="6.500" cy="-17.500" r="1.100" fill="#fff"/></g>' : ''; });
    return s;
  };
  w.WHO = [{ who: 'cu20' }, { who: 'cu23' }, { who: 'cu22' }];      // Anna, Ben, Clara: three guests of the fixed set
  w.chair = function (i, o, id) { var p = w.at(U[i] - 6, 42); return part('<g id="' + id + '">' + k.draw('D32Chair', p[0], p[1], Z, {}) + '</g>', KP(o)); };
  // name: a small badge, for the cards that have only a number
  w.guest = function (i, o, id, name) { var p = w.at(U[i], 34); return part('<g id="' + id + '">' + k.draw('Figure', p[0], p[1] + 31 * Z, Z, w.WHO[i]) + (name ? '<g class="own"><rect x="' + (p[0] - 40) + '" y="' + (p[1] - 98) + '" width="80" height="34" rx="8" fill="#fff" stroke="#8DA3C4" stroke-width="1.6"/><text x="' + p[0] + '" y="' + (p[1] - 73) + '" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#1F2A44">' + name + '</text></g>' : '') + '</g>', KP(o)); };
  w.table = function (o) { return part(k.draw('D32Table', CX, CY, Z, {}), KP(o)); };
  // a card on the table: a number or a name. c: 'ok' green, 'off' grey
  w.card = function (i, s, o, id, c) {
    var p = w.at(U[i] + 33, -9, 28), W = Math.max(62, k.tw2(s, 30, 700) + 28), h = 52, q = { ok: ['#E6F4EA', '#3F8F5F', '#1F5B3E'], off: ['#EEF0F4', '#AEB8CB', '#5A6884'], bad: ['#F8E6E0', '#B4553F', '#8E3A26'] }[c] || ['#fff', '#8DA3C4', '#1F2A44'];
    return part('<g id="' + id + '"><rect class="hl" x="' + (p[0] - W / 2 - 6) + '" y="' + (p[1] - h - 6) + '" width="' + (W + 12) + '" height="' + (h + 12) + '" rx="13"/><g class="own"><ellipse cx="' + p[0] + '" cy="' + (p[1] + 1) + '" rx="' + (W / 2 + 5) + '" ry="6" fill="#0B1B3A" fill-opacity=".14"/><rect x="' + (p[0] - W / 2) + '" y="' + (p[1] - h) + '" width="' + W + '" height="' + h + '" rx="7" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="2"/><text x="' + p[0] + '" y="' + (p[1] - h / 2 + 10.5) + '" text-anchor="middle" style="font-size:30px;font-weight:700;fill:' + q[2] + '">' + s + '</text></g></g>', KP(o));
  };

  // ---- the cinema seats of the opening, straight from the front, 132 wide and 232 high. d = the drawing tools T.d
  k.seat32 = function (d, x, y, ok) {
    var c = ok ? ['#CFE8DF', '#A9D3BF', '#2F7D55'] : ['#DCE6F6', '#BFD0EE', '#24345A'], b = function (X, Y, W, H, r, f) { return d.box(x + X, y + Y, W, H, r, f, 1.6, c[2]); };
    return b(12, 0, 108, 168, 20, c[1]) + b(22, 10, 88, 148, 13, c[0]) + b(16, 142, 100, 42, 11, c[0]) + b(0, 96, 20, 92, 9, c[1]) + b(112, 96, 20, 92, 9, c[1]) + b(56, 184, 20, 36, 0, c[1]) + b(34, 218, 64, 10, 4, c[1]);
  };
  // the server that sits there, and its bag with the orders
  k.sit32 = function (d, x, y, kind) { var c = { bad: ['#FBEEEA', '#B24A31'], ok: ['#fff', '#2F7D55'], calm: ['#fff', '#2E5FB4'] }[kind]; return d.box(x + 22, y + 46, 88, 96, 9, c[0], 2.2, c[1]) + [56, 72].map(function (q) { return d.box(x + 30, y + q, 72, 11, 3, kind === 'bad' ? '#F6D5CB' : '#DCE6F6', 1.1, c[1]) + d.disc(x + 95, y + q + 5.5, 2.2, c[1], 0); }).join(''); };
  k.bag32 = function (d, x, y, kind) { var c = { bad: ['#F6D5CB', '#B24A31'], ok: ['#CFE8DF', '#2F7D55'], calm: ['#DCE6F6', '#2E5FB4'] }[kind]; return d.line('M' + (x + 48) + ' ' + (y + 14) + 'v-6a8 8 0 0 1 8-8h20a8 8 0 0 1 8 8v6', c[1], 3.4) + d.box(x + 20, y + 14, 92, 48, 9, c[0], 2, c[1]); };
})();
