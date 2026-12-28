/* What only this film has: three copies of one history (the laptop of Tom, origin, the laptop of Nina) at the same three places in all steps; the large picture of a fork, with links that go up and down and a merge with two parents.
   Teal = a commit of Tom, purple = a commit of Nina, blue = both have it. The upper row is the work of Tom, the lower row the work of Nina, so a commit stands at the same place in each copy.
     U.box('t' | 'o' | 'n', o)            the box of one copy                    U.at(p, key)     the place of a commit in it (U.K)
     U.dot(p, key, name, colour, o, f)    a commit with its name                 U.link(p, key, parent, o, f)
     U.tag(id, name, kind, o, f)          the name of a branch. f.side: 'up' (above the point) or 'down' (below its name), f.stem: a longer line, f.dash: the note of the last fetch (origin/...)
     U.put(id, p, key, moves)             where it stands and where it goes: [[sentence, '@word', key, ms], ...]     U.send(id, from, sentence, word, ms)   a group that comes from another box
     U.term(who, o, lines), U.cmd(who, i, s, o)      the terminal above the boxes: Tom at the left, Nina at the right                U.card(who, slot, ...)   the card beside it */
(function () {
  var k = KIT, P = PRO, G = k.git, t = k.work, part = k.part, text = k.text, KP = t.KP, U = k.U = {}, f1 = function (v) { return Math.round(v * 10) / 10; }, L = k.when;
  G.C.tom = '#2E8A8C'; G.C.nina = '#8659B5'; G.K.shared = '#2F6FD8'; G.K.tom = '#23787A'; G.K.nina = '#7A4FAA';
  U.H = function (s) { return '<tspan fill="#E9CF5E">' + s + '</tspan>'; }; U.RD = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }; U.GR = function (s) { return '<tspan fill="#8FD6A6">' + s + '</tspan>'; };
  U.o0 = { on: 0, now: [] }; U.AT = function (on, w, now, off) { return { on: on, off: off, now: now || [], wait: w }; };
  // the marks of a conflict stand as they are typed
U.MK = function (q) { return '<tspan style="font-feature-settings:\'calt\' 0" fill="#E9CF5E">' + (/^=+$/.test(q) ? q.split('').map(function (c, i) { return i % 2 ? '<tspan style="font-size:20.05px">' + c + '</tspan>' : c; }).join('') : q) + '</tspan>'; };
  U.X = { t: 96, o: 468, n: 840 }; U.W = 344; U.Y = 306; U.HH = 336;
  var R1 = 410, R2 = 470, R3 = 532;
  U.K = { m0: [48, R2], base: [48, R2], tom: [184, R1], n1: [142, R3], n2: [235, R3], m: [296, R2], o1: [128, R1], o2: [190, R1], o3: [250, R1], o4: [310, R1], g1: [134, R3], g2: [226, R3], g3: [306, R3] };
  U.at = function (p, key) { var q = U.K[key]; return [U.X[p] + q[0], q[1]]; };

  // ---- points, links, names; also for the large pictures
  var disc = function (x, y, r, c, ring) { return (ring ? '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 5) + '" fill="#fff" stroke="' + c + '" stroke-width="3"/>' : '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 3) + '" fill="#fff"/>') + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + k.twoTone(c) + '"/><circle cx="' + x + '" cy="' + y + '" r="' + f1(r * .36) + '" fill="#fff"/>'; };
  // a commit at (x, y): f.r radius, f.id: the short id in the code font, f.msg: its message, f.ring: a merge, f.dash: only a broken ring, f.g: the id of its group
  U.point = function (x, y, c, o, f) {
    f = f || {}; var r = f.r || 13, w = Math.max(2 * r + 18, f.sha ? 92 : 0, f.msg ? k.tw2(f.msg, 20, 600) + 14 : 0), h = 2 * r + 18 + (f.sha ? 26 : 0) + (f.msg ? 26 : 0), yy = y + r + 28;
    return part((f.g ? '<g id="' + f.g + '">' : '<g>') + '<rect class="hl" x="' + f1(x - w / 2) + '" y="' + (y - r - 9) + '" width="' + f1(w) + '" height="' + h + '" rx="15"/><g class="own">' + (f.dash ? '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 4) + '" fill="#fff"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#F3F5F9" stroke="' + G.C[c] + '" stroke-width="2.6" stroke-dasharray="5 5"/>' : disc(x, y, r, G.C[c], f.ring)) + '</g>'
      + (f.sha ? '<text class="mono" x="' + x + '" y="' + yy + '" text-anchor="middle" style="font-size:20px">' + f.sha + '</text>' : '') + (f.msg ? '<text x="' + x + '" y="' + (yy + (f.sha ? 26 : 0)) + '" text-anchor="middle" style="font-size:20px;font-weight:600;fill:' + (f.mc || '#1F2A44') + '">' + f.msg + '</text>' : '') + '</g>', KP(o));
  };
  // the arrow from a commit back to its parent. On another height it is a soft S that starts and ends level
  U.wire = function (x, y, px, py, o, f) {
    f = f || {}; var r = (f.r || 13) + 5 + (f.ring || 0), q = (f.pr || f.r || 13) + 5, c = G.C[f.c] || '#6F84A8', a = [x - r, y], b = [px + q, py], d, dy = y - py;
    if (!dy) d = 'M' + a + ' H' + (b[0] + 9);
    else { var dx = a[0] - b[0], h = Math.max(18, dx * .5); d = 'M' + a[0] + ',' + a[1] + ' C' + f1(a[0] - h) + ',' + a[1] + ' ' + f1(b[0] + 9 + h) + ',' + b[1] + ' ' + (b[0] + 9) + ',' + b[1]; }
    return part((f.g ? '<g id="' + f.g + '">' : '<g>') + '<g class="own"><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="3.2" stroke-linecap="round"' + (f.dash ? ' stroke-dasharray="3 8"' : '') + '/><path d="M0,0 L13,-6.500 L10.500,0 L13,6.500 Z" transform="translate(' + b[0] + ' ' + b[1] + ')" fill="' + c + '"/></g></g>', KP(Object.assign({}, o, { now: [] })));
  };
  U.dot = function (p, key, name, c, o, f) { var q = U.at(p, key), sha = /^[0-9a-f]{7}$/.test(name); return U.point(q[0], q[1], c, o, Object.assign({}, f, sha ? { sha: name } : { msg: name })); };
  U.link = function (p, key, parent, o, f) { if (key === 'm' && parent === 'n2') { var x = U.X[p], y = R2; return part('<g class="own"><path d="M' + (x + 278) + ',' + (y + 2) + ' C' + (x + 256) + ',' + (y + 4) + ' ' + (x + 247) + ',' + (y + 14) + ' ' + (x + 244) + ',' + (y + 34) + '" fill="none" stroke="#6F84A8" stroke-width="3.2" stroke-linecap="round"/><path d="M0,0 L13,-6.500 L10.500,0 L13,6.500 Z" transform="translate(' + (x + 242) + ' ' + (y + 45) + ') rotate(-80)" fill="#6F84A8"/></g>', KP(Object.assign({}, o, { now: [] }))); } var a = U.at(p, key), b = U.at(p, parent); return U.wire(a[0], a[1], b[0], b[1], o, Object.assign({ ring: key === 'm' ? 2 : 0 }, f)); };

  // ---- one copy: a box with its name in the middle of its head
  var HEAD = { t: ['Laptop of Tom', 'Tom', '#EAF4F4', '#7FB3B4'], o: ['origin', 0, '#EEF1F7', '#8D9AB3'], n: ['Laptop of Nina', 'Nina', '#F3EEF9', '#A98CC9'] };
  U.box = function (p, o, f) {
    f = f || {}; var h = HEAD[p], x = U.X[p], y = U.Y, w = U.W, H = U.HH, tw = k.tw2(h[0], 22, 650), x0 = x + (w - tw - 40) / 2;
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (H + 12) + '" rx="24"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="18" fill="#FFFFFF" stroke="' + h[3] + '" stroke-width="1.800"/><path d="M' + (x + 1) + ',' + (y + 38) + ' V' + (y + 18) + ' a17,17 0 0 1 17,-17 H' + (x + w - 18) + ' a17,17 0 0 1 17,17 V' + (y + 38) + ' Z" fill="' + h[2] + '"/>' + (h[1] ? k.ink.portrait(x0 + 14, y + 37, .4, h[1], 1, {}) : k.logo('github', x0 + 14, y + 20, 28)) + '</g><text x="' + f1(x0 + 40) + '" y="' + (y + 28) + '" style="font-size:22px;font-weight:650;fill:#1F2A44">' + h[0] + '</text>', KP(o));
  };
  // the arrow over the gap between two boxes, with its word: U.way('push', 't', { on: 4 })   p: the laptop; push goes to origin, fetch comes from it
  U.way = function (word, p, o, f) {
    f = f || {}; var left = p === 't', cx = left ? 454 : 826, right = (word === 'push') === left, w = 106, h = 36, y = f.y || U.Y + 19, c = f.c || (word === 'push' ? '#2F6FD8' : '#3F8F5F'), a = cx - w / 2, b = cx + w / 2, m = h / 2;
    var d = right ? 'M' + (a + 9) + ',' + (y - m) + ' H' + (b - 16) + ' L' + b + ',' + y + ' L' + (b - 16) + ',' + (y + m) + ' H' + (a + 9) + ' a9,9 0 0 1 -9,-9 v-18 a9,9 0 0 1 9,-9 Z' : 'M' + (b - 9) + ',' + (y - m) + ' H' + (a + 16) + ' L' + a + ',' + y + ' L' + (a + 16) + ',' + (y + m) + ' H' + (b - 9) + ' a9,9 0 0 0 9,-9 v-18 a9,9 0 0 0 -9,-9 Z';
    return part('<rect class="hl" x="' + (a - 6) + '" y="' + (y - m - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><g class="own"><path d="' + d + '" fill="' + c + '" stroke="#fff" stroke-width="3"/><text x="' + (cx + (right ? -5 : 5)) + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:650;fill:#fff">' + word + '</text></g>', KP(o));
  };

  // ---- the names of the branches
  var TAG = {};
  U.tag = function (id, name, kind, o, f) {
    f = f || {}; var w = k.tw2(name, 20, 650) + 26, c = G.K[kind] || G.C.lost, down = f.side === 'down', st = f.stem || 0, h = 34; TAG[id] = { w: w, down: down, free: f.free };
    var tip = (down ? '<path d="M0,0 l8,10 h-16 z" fill="' + c + '"/>' : (st ? '<path d="M0,-4 V' + (-10 - st) + '" stroke="' + c + '" stroke-width="3"/>' : '') + '<path d="M0,0 l8,-10 h-16 z" fill="' + c + '"/>'), y0 = down ? 9 : -9 - st - h;
    return part('<g id="' + id + 'p"><g class="own">' + tip + '</g></g><g id="' + id + 'b"><rect class="hl" x="' + f1(-w / 2 - 6) + '" y="' + (y0 - 6) + '" width="' + f1(w + 12) + '" height="' + (h + 12) + '" rx="16"/><g class="own"><rect x="' + f1(-w / 2) + '" y="' + y0 + '" width="' + f1(w) + '" height="' + h + '" rx="10" fill="' + (f.dash ? '#FFFFFF' : k.twoTone(c)) + '"' + (f.dash ? ' stroke="' + c + '" stroke-width="2.4" stroke-dasharray="7 5"' : '') + '/><text x="0" y="' + (y0 + 24) + '" text-anchor="middle" style="font-size:20px;font-weight:650;fill:' + (f.dash ? c : '#fff') + '">' + name + '</text></g></g>', KP(o));
  };
  U.put = function (id, p, key, moves) {
    var T = TAG[id], tip = function (q) { var a = U.at(p, q); return [a[0], T.down ? a[1] + 50 : a[1] - 20]; }, mid = function (q) { var a = tip(q), x = U.X[p]; return [Math.max(x + 8 + T.w / 2, Math.min(x + U.W - 8 - T.w / 2, a[0])), a[1]]; }, M = function (f) { return (moves || []).map(function (m) { return [m[0], m[1], f(m[2]), m[3]]; }); };
    var a = G.track(id + 'p', tip(key), M(tip)), b = G.track(id + 'b', mid(key), M(mid)); return function (n, mv) { a(n, mv); b(n, mv); };
  };
  // a name in a large picture, beside or above the point: [x, y, opacity]
  U.free = function (id, at, moves) { var a = G.track(id + 'p', at, moves), b = G.track(id + 'b', at, moves); return function (n, mv) { a(n, mv); b(n, mv); }; };
  U.send = function (id, from, n, word, ms) { return G.track(id, [from, 0, 0], [[n, word, [from, 0, 1], 160], [n, word, [0, 0, 1], ms || 1000]]); };
  U.STEP = 372;
  // a group that goes away: it falls a little and fades. n, word: when. f: [dx, dy, opacity]
  U.drop = function (id, n, word, to, ms, back) { return G.track(id, [0, 0, 1], [[n, word, to || [0, 60, 0], ms || 700]].concat(back || [])); };

  // ---- the terminal above the boxes, and the card beside it
  U.TX = { t: 96, n: 384 }; U.TW = 800; U.CX = { t: 912, n: 96 }; U.CW = 272;
  U.term = function (who, o, h) { return t.term(U.TX[who], 96, U.TW, h || 194, who === 't' ? 'Tom' : 'Nina', o); };
  U.cmd = function (who, i, s, o) { return t.cmd(U.TX[who] + 12, 162 + i * 36, U.TW - 24, s, o); };
  U.typ = function (id, who, i, s, o, at, ms) { return t.typ(id, U.TX[who] + 12, 162 + i * 36, U.TW - 24, s, o, at, ms); };
  // slot 0: in the middle of the terminal; 1 and 2: two cards, one below the other
  U.card = function (who, slot, a, b, o, c, o2) { return k.duo(U.CX[who], [146, 94, 200][slot], U.CW, a, b, o, c || k.COL.BLUE[1], {}, o2); };
  U.CLAY = '#C07F6E'; U.OK = k.COL.OK[1];
  // a question in front of the picture
  U.ask = function (x, y, o, z) { z = z || 1; return part('<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + 22 * z + '" fill="#fff" stroke="#2F6FD8" stroke-width="3"/><text x="' + x + '" y="' + (y + 10.5 * z) + '" text-anchor="middle" style="font-size:' + 30 * z + 'px;font-weight:700;fill:#2F6FD8">?</text></g>', KP(o)); };
  // a padlock, z = 1: 40 high. open: 1
  U.lock = function (x, y, z, c, open) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-10,-2 v-8 a10,10 0 0 1 20,0 v' + (open ? -3 : 8) + '" fill="none" stroke="#2A3550" stroke-width="4" stroke-linecap="round"/><rect x="-17" y="-3" width="34" height="27" rx="6" fill="' + k.twoTone(c) + '"/><circle cx="0" cy="8" r="3.400" fill="#fff"/><path d="M0,9 v7" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>'; };
  // the state of the three copies on Monday, before and after the force
  U.tomLine = function (p, o, f) { return U.link(p, 'tom', 'base', o, f) + U.dot(p, 'tom', '4086691', f && f.c || 'tom', o); };
  U.ninaLine = function (p, o, o2, f) { return U.link(p, 'n1', 'base', o, f) + U.link(p, 'n2', 'n1', o2 || o, f) + U.dot(p, 'n1', 'ca5e1be', f && f.c || 'nina', o) + U.dot(p, 'n2', 'df68047', f && f.c || 'nina', o2 || o); };
  U.base = function (p, o) { return U.dot(p, 'base', '0790545', 'ok', o); };
  // the second part of the story. Upper row: the three commits of Tom before the rebase (and the test of Nina); lower row: the new card of Nina, and the new commits on top of it
  U.N = { o1: ['Show', 'tom', 'm0'], o2: ['wip', 'tom', 'o1'], o3: ['Typo', 'tom', 'o2'], o4: ['Test', 'nina', 'o3'], g1: ['50 euros', 'nina', 'm0'], g2: ['Show', 'tom', 'g1'], g3: ['Test', 'nina', 'g2'] };
  U.cs = function (p, keys, o, f) { f = f || {}; return keys.split(' ').map(function (q) { return U.link(p, q, U.N[q][2], o, f); }).join('') + keys.split(' ').map(function (q) { return U.dot(p, q, U.N[q][0], f.c || U.N[q][1], o); }).join(''); };
  U.m0 = function (o) { return ['t', 'o', 'n'].map(function (p) { return U.dot(p, 'm0', '1946066', 'ok', o || U.o0, { ring: 1, r: 11 }); }).join(''); };
  // the page of the shop on a phone, and its rows. kind: 'ok', 'bad', 'big'
  U.shop = function (x, y, w, o) { return t.phone(x, y, w, o, { name: 'Bookshop', input: 0 }).replace('9:41', '12:05'); };
  U.shopRow = function (x, y, w, i, a, b, o, kind) { var c = { ok: ['#E3F1E7', '#7FB59B', '#1F5B3E'], bad: ['#F9E5DF', '#CF8F7C', '#8E3A26'] }[kind] || ['#FFFFFF', '#C9D5E8', '#1F2A44'], X = x + 22, W = w - 44, Y = y + 116 + i * 62; return part('<rect class="hl" x="' + (X - 5) + '" y="' + (Y - 5) + '" width="' + (W + 10) + '" height="62" rx="15"/><g class="own"><rect x="' + X + '" y="' + Y + '" width="' + W + '" height="52" rx="11" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"/></g>' + (b === undefined ? '' : text(X + W - 14, Y + 34, b, { a: 'end', s: 'font-size:22px;font-weight:700;fill:' + c[2] })) + (b === undefined ? text(X + W / 2, Y + 34, a, { a: 'middle', s: 'font-size:21px;font-weight:650;fill:' + c[2] }) : text(X + 14, Y + 34, a, { s: 'font-size:21px;font-weight:560;fill:' + c[2] })), KP(o)); };
  // a sheet in the place of the terminal
  U.wide = function (i, a, b, o, col, o2) { return k.duo([96, 652][i], 146, 532, a, b, o, col || k.COL.BLUE[1], {}, o2); };

  // ---- the railway of the opening, straight from above: a main track to the station, and a track from the side that joins it at a switch. d = the drawing tools (T.d or k.pen)
  var bx = function (x, y, w, h, r, fill, sw, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; };
  k.pen = { c: { pale: '#F4F7FC', blue: '#DCE6F6', mid: '#BFD0EE', deep: '#2E5FB4', clay: '#F6D5CB', red: '#B24A31', green: '#CFE8DF', ok: '#2F7D55', ink: '#24345A' }, box: bx,
    line: function (d, c, sw, dash) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; } };
  // xm: the middle of the main track, xs: of the side track, y0 to y1, ja and jb: where the switch ends (above) and begins (below)
  k.rails = function (d, xm, xs, y0, y1, ja, jb) {
    var s = '', y, i, G2 = 17, P = function (q) { var m = 1 - q, h = (jb - ja) * .55, X = [xs, xs, xm, xm], Y = [jb, jb - h, ja + h, ja], b = [m * m * m, 3 * m * m * q, 3 * m * q * q, q * q * q], D = [3 * m * m, 6 * m * q, 3 * q * q]; return [b[0] * X[0] + b[1] * X[1] + b[2] * X[2] + b[3] * X[3], b[0] * Y[0] + b[1] * Y[1] + b[2] * Y[2] + b[3] * Y[3], D[0] * (X[1] - X[0]) + D[1] * (X[2] - X[1]) + D[2] * (X[3] - X[2]), D[0] * (Y[1] - Y[0]) + D[1] * (Y[2] - Y[1]) + D[2] * (Y[3] - Y[2])]; };
    var tie = function (x, y) { return d.box(x - 29, y - 3.5, 58, 7, 1.5, d.c.mid, 1); };
    for (y = y0 + 12; y < y1 - 4; y += 24) s += tie(xm, y); for (y = jb + 12; y < y1 - 4; y += 24) s += tie(xs, y);
    for (i = 1; i < 7; i++) { var q = P(i / 7 * .82), a = Math.atan2(q[3], q[2]) * 180 / Math.PI + 90; s += '<g transform="translate(' + f1(q[0]) + ' ' + f1(q[1]) + ') rotate(' + f1(a) + ')">' + d.box(-29, -3.5, 58, 7, 1.5, d.c.mid, 1) + '</g>'; }
    [-G2, G2].forEach(function (o) { var L1 = []; for (i = 0; i <= 24; i++) { var q = P(i / 24), n = Math.hypot(q[2], q[3]); L1.push(f1(q[0] - o * q[3] / n) + ' ' + f1(q[1] + o * q[2] / n)); } s += d.line('M' + (xs + o) + ' ' + y1 + 'V' + jb + 'L' + L1.join('L'), 0, 2.6) + d.line('M' + (xm + o) + ' ' + y0 + 'V' + y1, 0, 2.6); });
    return s;
  };
  // a wagon from above. state: 0 blue, 'bad', 'ok'
  k.wagon = function (d, x, y, w, h, state) { var c = d.c, F = state === 'bad' ? [c.clay, c.red] : state === 'ok' ? [c.green, c.ok] : [c.blue, c.deep], s = d.box(x + w / 2 - 7, y - 8, 14, 12, 2, c.mid, 1.2) + d.box(x + w / 2 - 7, y + h - 4, 14, 12, 2, c.mid, 1.2) + d.box(x, y, w, h, 8, F[0], 2, F[1]); [0, 1, 2, 3, 4].forEach(function (i) { var g = x + 12 + i * (w - 24) / 4; s += d.line('M' + f1(g) + ' ' + (y + 7) + 'v9M' + f1(g) + ' ' + (y + h - 16) + 'v9', F[1], 1.3); }); return s; };
})();
