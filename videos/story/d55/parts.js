/* What only this film has: small helpers of the scenes, the sea with the ship and the harbour (steps 5 and 6), the diary of the opening for the last step. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, KP = t.KP;
  k.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // a group that stands dx, dy away until sentence N and then moves to its place: a step with few things at its start is in the middle
  k.lift = function (id, mv, n, N, d) { if (mv && n === N) k.fly(id, mv, [[0, d, 1, 'cubic-bezier(.45,0,.2,1)'], [520, [0, 0], 1]]); else k.fly(id, false, [[0, n < N ? d : [0, 0], 1]]); };
  // the short form of a line of the log, as it stands in a terminal
  k.jl = function (a) { return '{... ' + a.map(function (q) { return '"' + q[0] + '": "' + q[1] + '"'; }).join(', ') + '}'; };
  // a small label in green or red
  k.pill = function (x, y, s, kind, o) { var w = k.tw2(s, 22, 650) + 62, c = kind === 'bad' ? ['#F8E4DE', '#C4573F', '#8E3A26'] : ['#E3F2E9', '#3F8F5F', '#1F5B3E']; return part('<rect class="hl" x="' + (x - w / 2 - 5) + '" y="' + (y - 26) + '" width="' + (w + 10) + '" height="52" rx="26"/><g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="21" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/><text x="' + (x - w / 2 + 44) + '" y="' + (y + 7.6) + '" style="font-size:22px;font-weight:650;fill:' + c[2] + '">' + s + '</text></g>' + (kind === 'bad' ? k.xmark(x - w / 2 + 24, y) : k.tick(x - w / 2 + 24, y)), KP(o)); };

  // the diary of the opening, small: the page of 1.4 is a copy with a green edge. marks: the options of the two marked payments, second: of the lines of 1.5
  k.diary = function (x, y, w, h, o, copy, marks, second) {
    var LG = k.logs, pw = (w - 36) / 2, PX = [x + 12, x + 24 + pw], page = function (i, st, rows) { return '<g class="own"><rect x="' + PX[i] + '" y="' + (y + 48) + '" width="' + pw + '" height="' + (h - 60) + '" rx="5" fill="' + (st ? '#F4FBF7' : '#fff') + '" stroke="' + (st || '#8DA3C4') + '" stroke-width="' + (st ? 3 : 1.4) + '"/></g>' + rows.map(function (q, j) { return LG.tx(PX[i] + 16, y + 84 + j * 42, q[0], 20, '#52627F') + LG.tx(PX[i] + 76, y + 84 + j * 42, q[1], 22, '#1F2A44', 600); }).join(''); }, A = [['20:14', 'order 4711'], ['20:14', 'payment taken']], Z = [['20:15', 'version 1.5 starts'], ['20:15', 'payment taken']];
    var s = part(LG.hl(x, y, w, h, 18) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13" fill="' + k.twoTone('#2E5FB4') + '"/></g>' + LG.tx(x + 18, y + 33, 'Log of Train Tickets', 23, '#fff', 650) + page(1, 0, []), KP(o)) + part(page(1, 0, Z), KP(second)) + part(page(0, '#2F7D55', A), KP(copy));
    s += [0, 1].map(function (i) { return part('<g class="own"><rect x="' + (PX[i] + 66) + '" y="' + (y + 104) + '" width="' + (pw - 76) + '" height="34" rx="8" fill="#CFE8DF" stroke="#2F7D55" stroke-width="2"/></g>' + LG.tx(PX[i] + 76, y + 126, 'payment taken', 22, '#1F5B3E', 650), KP(Object.assign({ now: [] }, marks))); }).join('');
    var r = ''; for (var j = 0; j < 4; j++) r += '<rect x="' + (x + w / 2 - 12) + '" y="' + (y + 62 + j * (h - 84) / 4) + '" width="24" height="9" rx="4.500" fill="#fff" stroke="#24345A" stroke-width="1.400"/>'; return s + part('<g class="own">' + r + '</g>', KP(Object.assign({}, o, { now: [] })));
  };

  // ---- steps 5 and 6: the sea with a quay, the ship, the archive. F = the scale, (SX, SY) = the middle of the water
  var F = 1.75, SX = 640, SY = 425, U = 150, V = 86, STONE = { t: '#F0ECE5', l: '#D8D2C7', r: '#C6BFB2' }, STEEL = { t: '#DDE4EE', l: '#BAC5D6', r: '#98A4B9' }, HULL = { t: '#E4EAF3', l: '#D3DCE9', r: '#AEBCD2' };
  var g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; }, pt = function (q) { return P.n(q[0]) + ',' + P.n(q[1]); };
  var W = 19, plan = function (m, len) { var o = [[-56 + (1 - m) * 4, -W * m]], j, q; for (j = 0; j <= 14; j++) { q = j / 14 * Math.PI / 2; o.push([14 + (len - 14) * Math.sin(q), -W * m * Math.pow(Math.cos(q), .8)]); } return o; }, TOP = plan(1, 66), LOW = plan(.86, 58);
  K.D55Sea = function (x, y) {
    var s = P.shadow(x, y + 12, -U, U, -V, V), d; s += P.box(x, y, -U, U, -V, V, -12, 0, { t: '#C4DBE8', l: '#93B7CC', r: '#7BA1B9' }, { R: 12, f: 2.6 });
    d = [[-120, -66, 22], [-58, -74, 26], [18, -60, 24], [72, -40, 26], [112, -66, 20], [58, -8, 22], [104, 6, 20], [-128, -8, 20], [26, 6, 18]].map(function (q) { var a = Q(x, y, q[0], q[1], 0), w = q[2]; return 'M' + pt(a) + ' q' + P.n(w / 4) + ',' + P.n(w / 8 - 3) + ' ' + P.n(w / 2) + ',' + P.n(w / 4) + ' t' + P.n(w / 2) + ',' + P.n(w / 4); }).join(' ');
    s += P.stroke(d, '#fff', 1.8, .9) + P.shade(x, y, -U + 4, U - 4, 20, 34, 0, .2) + P.box(x, y, -U + 2, U - 2, 28, V - 2, -5, 9, STONE, { R: 9, f: 2 });
    [-90, -40, 10].forEach(function (u) { s += P.cyl(x, y, u, 34, 2.6, 9, 16, { t: '#5A6884', l: '#3F5380', r: '#2C4273' }); }); return s;
  };
  // the archive: a house with a wide window and an antenna
  K.D55Archive = function (x, y) {
    var s = P.shadow(x, y, -34, 34, -18, 18) + P.box(x, y, -34, 34, -18, 18, 0, 46, { t: '#F3E9DA', l: '#F5EBDC', r: '#D6C5AA' }, { R: 3, f: 0 }), f = '', i, j;
    f += P.r(-29, 12, 38, 26, '#5B7394', { s: 1, rx: 1.5 }); for (j = 0; j < 2; j++) for (i = 0; i < 9; i++) f += P.r(-27 + i * 3.9, 14 + j * 12 + (i * 5 + j) % 3, 3, 10 - (i * 5 + j) % 3, ['#C3D1C0', '#B9C9E0', '#E0B9AE', '#EFE3CF', '#CDC3DA'][(i * 3 + j) % 5]); f += P.r(-28, 24.4, 36, 1.4, '#E9DDCD') + P.door(15, 16, 13, 46, '#748D72', { k: 1.6 });
    s += g(P.onU(x, y, -18, 46), f) + P.box(x, y, -37, 37, -21, 21, 46, 50, { t: '#8DA3C4', l: '#6E86AB', r: '#566D90' }, { R: 4, f: .8 });
    s += P.box(x, y, 17, 19, 7, 9, 50, 84, STEEL, { f: 0 }); var a = Q(x, y, 18, 8, 84); return s + P.stroke('M' + (a[0] - 9) + ',' + (a[1] + 5) + ' q9,9 18,0', '#5A6884', 2) + '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="3" fill="#C07F6E"/>';
  };
  // the ship: a hull with a pointed bow, the bridge at the back with a mast, containers on the deck
  K.D55Ship = function (x, y) {
    var full = TOP.concat(TOP.slice(1, -1).reverse().map(function (q) { return [q[0], -q[1]]; }), [[-56, W]]), at = function (l, z) { return P.at(x, y, l, z); }, path = function (l) { return 'M' + l.map(pt).join(' L') + ' Z'; }, G = P.across([[0, '#3F5380'], [.62, '#4D659A'], [1, '#2C4273']]), s, f = '';
    s = '<defs>' + G.d + '</defs><path d="' + path(at(LOW, 0).concat(at(TOP, 20).reverse())) + '" fill="url(#' + G.id + ')" stroke="#24365E" stroke-width="1.6" stroke-linejoin="round"/>';
    s += '<path d="' + path(at(full, 20)) + '" fill="#DCC9AF" stroke="#C3CEDF" stroke-width="2.4" stroke-linejoin="round"/>';
    s += P.shade(x, y, -50, -18, -15, 14, 20, .2) + P.box(x, y, -50, -22, -14, 14, 20, 52, HULL, { R: 3 }); [0, 1].forEach(function (j) { [0, 1].forEach(function (i) { f += P.glass(-47 + i * 12, 4 + j * 14, 9, 8, j ? '#A9C1DE' : '#5E7BA6', { bar: 0, sill: 0 }); }); });
    s += g(P.onU(x, y, -14, 52), f) + g(P.onV(x, y, -22, 52), P.glass(-10, 4, 20, 8, '#5E7BA6', { bar: 0, sill: 0 })) + P.box(x, y, -53, -19, -16, 16, 52, 55, { t: '#8DA3C4', l: '#6E86AB', r: '#566D90' }, { R: 3.4, f: .6 });
    s += P.box(x, y, -37, -35, -1, 1, 55, 88, STEEL, { f: 0 }); var a = Q(x, y, -36, 0, 88); s += P.stroke('M' + (a[0] - 8) + ',' + (a[1] + 8) + ' h16', '#5A6884', 2) + '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="3" fill="#C07F6E"/>';
    s += P.box(x, y, -14, 12, 1, 13, 20, 33, { t: '#A9CBCB', l: '#7FAFAF', r: '#5E9698' }, { R: 1.4 }) + P.box(x, y, -14, 12, -13, -1, 20, 33, { t: '#E0B9AE', l: '#D2A093', r: '#C07F6E' }, { R: 1.4 }) + P.box(x, y, -14, 12, -13, -1, 33, 46, { t: '#B9C9E0', l: '#A3B7D4', r: '#8DA3C4' }, { R: 1.4 });
    return s;
  };
  var at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [SX + F * q[0], SY + F * q[1]]; }, SH = at(-62, -32), MAST = at(-98, -32, 90), ANT = at(98, 64, 94);
  k.sea = { at: at, F: F, SHIP: SH, MAST: MAST, ANT: ANT,
    water: function (o) { return part(k.draw('D55Sea', SX, SY, F), KP(o)); },
    house: function (o) { var p = at(80, 56, 9); return part(k.halo(p[0], p[1], 96, 44) + k.draw('D55Archive', p[0], p[1], F), KP(o)); },
    // the ship (look: the captain on its deck; none = nobody is on it), cut at the water line, so that it can go down. id: move it with k.fly
    ship: function (id, o, look) {
      var q = LOW.map(function (a) { var b = Q(0, 0, a[0], a[1], 0); return [SH[0] + F * b[0], SH[1] + F * b[1]]; }), l = q[0], r = q[q.length - 1], c = Q(0, 0, 38, 2, 20), cx = SH[0] + F * c[0], cy = SH[1] + F * c[1];
      return '<clipPath id="' + id + 'w"><path class="own" d="M' + (l[0] - 60) + ',90 V' + l[1] + ' L' + q.map(pt).join(' L') + ' L' + (r[0] + 70) + ',' + (r[1] - 30) + ' V90 Z"/></clipPath><g clip-path="url(#' + id + 'w)"><g id="' + id + '">' + part(k.draw('D55Ship', SH[0], SH[1], F), KP(Object.assign({}, o, { now: [] }))) + (look ? part(k.draw('Figure', cx, cy, F * .66, look), KP(Object.assign({}, o, { now: [] }))) : '') + '</g></g>' + part('<path class="own" d="M' + q.slice(0, -1).map(pt).join(' L') + '" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".9"/>', KP(Object.assign({}, o, { now: [] })));
    },
    person: function (u, v, look, o) { var p = at(u, v, 9); return part(k.halo(p[0], p[1], 40, 18) + k.draw('Figure', p[0], p[1], F * .66, look), KP(o)); },
    desk: function (u, v, o) { var p = at(u, v, 9); return part(k.draw('ArchiveDesk', p[0], p[1], F * .7, {}), KP(o)); } };
})();
