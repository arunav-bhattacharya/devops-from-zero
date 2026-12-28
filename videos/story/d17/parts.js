/* What only this film has: small helpers for its steps, the plug and the socket, the badge of a Python version, the kitchens, the caravan and the camp site. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, draw = k.draw, text = k.text, KP = t.KP, B = t.B, T20 = 'font-size:20px;font-weight:600';
  // go for all sentences of a step: f(sentence, moving)
  k.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // a terminal with its lines by their number. T = k.tt(x, y, w, h, title, o, step, d); T.l(row, '$ ...', o, bad); T.idle(off) = the prompt that waits; T.typ(id, row, '$ ...', o, at, ms) = typed
  k.tt = function (x, y, w, h, title, o, step, d) { step = step || 31; d = d || 67; return { s: t.term(x, y, w, h, title || 'Terminal', Object.assign({ on: 0, now: [] }, o)), y: function (i) { return y + d + i * step; }, l: function (i, q, o, bad) { return t.cmd(x + 12, y + d + i * step, w - 24, q, Object.assign({ now: [] }, o), bad); }, idle: function (off, on, i) { return t.cmd(x + 12, y + d + (i || 0) * step, w - 24, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', { on: on || 0, off: off, now: [] }); }, typ: function (id, i, q, o, at, ms) { return t.typ(id, x + 12, y + d + i * step, w - 24, q, Object.assign({ now: [] }, o), at, ms); } }; };
  k.gd = function (s) { return '<tspan fill="#8FD6A6">' + s + '</tspan>'; }; k.rd = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; };
  // a thing that goes on straight lines: keys = [[ms, [x, y], opacity, scale], ...]; the last one is its place when nothing moves
  k.go = function (id, mv, keys) { var E = 'cubic-bezier(.45,0,.2,1)', L = keys.map(function (q) { return [q[0], q[1], q[3] === undefined ? 1 : q[3], q[2] === undefined ? 1 : q[2], E]; }); k.morph(id, mv, mv ? L : [L[L.length - 1]]); };
  // two cards at one place, one after the other: k.duos(x, y, w, [[icon or 0, head, line, on, '@head', '@line', kind], ...]). Each one goes when the next one comes. kind: 'ok' | 'bad' | colour
  k.duos = function (x, y, w, rows, last) {
    return rows.map(function (r, i) { var nx = rows[i + 1], off = nx ? (nx[3] === r[3] ? nx[3] + nx[4] : nx[3]) : last, o = { on: r[3], off: off, now: [r[3] + (String(r[4]).split('#')[0] || '')], wait: r[4] }, o2 = { on: r[3], off: off, wait: r[5] === undefined ? r[4] : r[5] }, c = r[6] === 'ok' ? '#7FA487' : r[6] === 'bad' ? '#C07F6E' : r[6] || '#8DA3C4';
      if (typeof r[3] === 'number' && r[7]) { o.on = r[7]; o2.on = r[8] || r[7]; }
      return r[0] ? k.duoI(r[0], x, y, w, r[1], r[2], o, {}, o2) : k.duo(x, y, w, r[1], r[2], o, c, {}, o2); }).join('');
  };
  // the badge of a Python version: its tile and the number, w wide and 64 high. state 'bad' | 'ok' | 'off'
  k.py = function (x, y, w, v, state, sub) { var c = state === 'bad' ? ['#FBEDE8', '#C98F80', '#8E3A26'] : state === 'ok' ? ['#E9F5EE', '#7FB59B', '#1F5B3E'] : state === 'off' ? ['#F1F3F7', '#C3CBD9', '#5A6884'] : ['#fff', '#A9BCDA', '#1F2A44']; return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="64" rx="12" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/></g>' + k.known('python', x + 34, y + 32, 42, state === 'off' ? { state: 'off' } : 0) + '<text class="own" x="' + (x + 66) + '" y="' + (y + (sub ? 29 : 41)) + '" style="font-size:' + (sub ? 20 : 26) + 'px;font-weight:' + (sub ? 600 : 700) + ';fill:' + c[2] + '">' + (sub || v) + '</text>' + (sub ? '<text class="own" x="' + (x + 66) + '" y="' + (y + 53) + '" style="font-size:24px;font-weight:700;fill:' + c[2] + '">' + v + '</text>' : ''); };
  // a file with its name, only the drawing, 44 high
  k.fileD = function (x, y, name, icon, state) { var w = name.length * 12.1 + 62; return '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="10"/>' + k.known(icon || 'source', x + 26, y + 22, 28, state ? { state: state } : 0) + '<text class="mono" x="' + (x + 47) + '" y="' + (y + 29) + '" style="font-size:20px">' + name + '</text>'; };
  // a shop sign that hangs: 'open' | 'closed'. (x, y) = the middle of its nail, w wide
  k.shopSign = function (x, y, w, state) { var op = state === 'open', c = op ? ['#3F8F5F', '#2B6B49'] : ['#B4553F', '#8E3A26'], h = w * .42; return '<g class="own"><path d="M' + (x - w * .34) + ',' + (y + w * .2) + ' L' + x + ',' + y + ' L' + (x + w * .34) + ',' + (y + w * .2) + '" fill="none" stroke="#5A6884" stroke-width="3" stroke-linejoin="round"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="#46536E"/><rect x="' + (x - w / 2) + '" y="' + (y + w * .2) + '" width="' + w + '" height="' + h + '" rx="12" fill="' + k.twoTone(c[0]) + '" stroke="' + c[1] + '" stroke-width="2"/><rect x="' + (x - w / 2 + 7) + '" y="' + (y + w * .2 + 7) + '" width="' + (w - 14) + '" height="' + (h - 14) + '" rx="7" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="1.800"/><text x="' + x + '" y="' + (y + w * .2 + h / 2 + w * .07) + '" text-anchor="middle" style="font-size:' + w * .2 + 'px;font-weight:700;fill:#fff">' + (op ? 'Open' : 'Closed') + '</text></g>'; };

  if (!k.SIGN.server) k.known.add('server', 'Server', '#4E6286', '<g transform="scale(.66) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01M12 7h5M12 17h5"/></g>');

  // ---- the plug and the socket of the opening, as a cut from the side. d = the drawing tools of the panel (T.d) or k.pen. Without words
  var bx = function (x, y, w, h, r, fill, sw, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; };
  k.pen = { c: { pale: '#F4F7FC', blue: '#DCE6F6', mid: '#BFD0EE', deep: '#2E5FB4', clay: '#F6D5CB', red: '#B24A31', green: '#CFE8DF', ok: '#2F7D55', ink: '#24345A' }, box: bx, many: function (n, f) { for (var o = '', q = 0; q < n; q++) o += f(q); return o; },
    line: function (d, c, sw, dash) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; },
    shape: function (d, fill, sw, st) { return '<path d="' + d + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linejoin="round"') + '/>'; } };
  // the plug: 190 wide, its body 96 high, three flat pins 40 long. (x, y) = the upper left corner of the body
  k.plugD = function (d, x, y, fill, dark) { return [30, 81, 132].map(function (q) { return d.box(x + q, y + 92, 28, 44, 2, '#C9D3E3', 1.6) + d.line('M' + (x + q + 9) + ' ' + (y + 100) + 'v28', '#fff', 3); }).join('') + d.box(x + 71, y - 16, 48, 18, 4, dark, 1.6) + d.box(x, y, 190, 96, 16, fill, 1.8) + d.box(x + 10, y + 84, 170, 6, 3, dark, 0); };
  // a socket: w wide, h high, with holes in its upper edge. holes = [[x, w], ...] from its left edge, each 44 deep. The outline goes down into each hole
  k.socketD = function (d, x, y, w, h, holes, fill, dark) { var p = 'M' + x + ' ' + (y + 12) + 'a12 12 0 0 1 12-12'; holes.forEach(function (q) { p += 'H' + (x + q[0]) + 'v44h' + q[1] + 'v-44'; }); return d.shape(p + 'H' + (x + w - 12) + 'a12 12 0 0 1 12 12V' + (y + h - 12) + 'a12 12 0 0 1-12 12H' + (x + 12) + 'a12 12 0 0 1-12-12Z', fill, 1.8) + holes.map(function (q) { return d.line('M' + (x + q[0] + 3) + ' ' + (y + 41) + 'h' + (q[1] - 6), dark, 3); }).join(''); };
  k.OWN = [[30, 28], [81, 28], [132, 28]];      // the holes that fit, from the left edge of the plug
  // the whole cure as one small picture for a later step: a box with the plug in its own socket, a green lamp. 250 x 262, (x, y) = its upper left corner. on: 1 = the lamp is green
  k.cureD = function (x, y, z) { var d = k.pen, c = d.c; return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')">' + d.box(0, 0, 250, 262, 9, '#2C86B8', 2) + d.many(15, function (q) { return d.line('M' + (16 + q * 15.6) + ' 9v24', '#1E6187', 2.4); }) + d.box(14, 42, 222, 206, 6, '#fff', 1.6) + [[0, 0], [236, 0], [0, 250], [236, 250]].map(function (q) { return d.box(q[0], q[1], 14, 12, 2, '#1E6187', 0); }).join('') + k.plugD(d, 30, 66, c.deep, '#1D3F7C') + k.socketD(d, 30, 164, 190, 74, k.OWN, '#3C9A6B', '#1F6343') + '<text x="125" y="122" text-anchor="middle" style="font-size:34px;font-weight:700;fill:#fff">3.14</text><text x="125" y="231" text-anchor="middle" style="font-size:25px;font-weight:700;fill:#fff">3.14</text></g>'; };

  // ---- the comparison: two rented kitchens, the caravan, the camp site
  var r = P.r, box = P.box, n = P.n, STEEL = { t: '#DDE2EB', l: '#C3CBD9', r: '#A3AEC2' }, CUP = { t: '#EDE6DA', l: '#F4F1EB', r: '#DDD5C8' }, RUST = { t: '#CDBCA6', l: '#B79F86', r: '#8F7860' }, OAK = P.OAK, ln = P.stroke;
  var gg = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; };
  var pot = function (x, y, u, v, z, R, h, c, soup) { return P.cyl(x, y, u, v, R, z, z + h, c, { in: soup || '#E3B76F' }) + (function () { var a = Q(x, y, u, v, z + h * .72); return ln('M' + n(a[0] - R * 1.414 - 4) + ',' + n(a[1]) + ' h4 M' + n(a[0] + R * 1.414) + ',' + n(a[1]) + ' h4', '#46536E', 2.4); })(); };
  // the kitchen that the cook rents: a counter, a stove, a hood. old: 1 = an old stove and small pots; over: 1 = the soup boils over
  K.D17Kitchen = function (x, y, o) {
    o = o || {}; var U = 104, V = 62, H = 98, old = o.old, g, s, S = old ? RUST : STEEL, i, q;
    g = P.glass(-92, 16, 44, 30, '#C9DCF0') + '<path d="M34,6 h20 v14 l13,15 h-46 l13,-15 Z" fill="' + (old ? '#C4B09A' : '#C3CBD9') + '" stroke="#46536E" stroke-opacity=".55" stroke-width="1.100" stroke-linejoin="round"/>' + r(-38, 32, 42, 2.8, '#C0AD95', { s: 1 }) + [0, 1, 2, 3].map(function (b) { return r(-34 + b * 10, 22, 7, 10, ['#C9D3E6', '#E3C6BD', '#C6DAD8', '#D9CDE4'][b], { s: 1, rx: 1.4 }); }).join('');
    s = P.room(x, y, U, V, H, old ? P.T.brick : P.T.sage, g, P.view(-30, 18, 50, 34, 2), null);
    s += box(x, y, -94, 12, 36, 58, 0, 31, CUP) + box(x, y, -96, 13, 34, 58, 31, 34, STEEL) + gg(P.onU(x, y, 36, 31), [-68, -41, -14].map(function (u) { return ln('M' + u + ',1 V29', '#C9C0B2', 1); }).join('') + [-80, -54, -27, 0].map(function (u) { return ln('M' + (u - 4) + ',6 h8', '#8792A8', 1.6); }).join(''));
    // the stove: large and new, or small and old, with rust and one door that hangs
    s += old ? box(x, y, 24, 62, 36, 58, 0, 32, S) + gg(P.onU(x, y, 36, 32), r(29, 11, 28, 15, '#5E4C3D', { s: 1, rx: 1.4 }) + ln('M31,7 h7 M44,7 h4', '#6B4A36', 1.8) + '<path d="M27,28 l5,-3 l3,3 Z M54,4 l5,3 l-1,4 l-5,-2 Z" fill="#9C5A3A" fill-opacity=".7"/>') : box(x, y, 14, 74, 34, 58, 0, 34, S) + gg(P.onU(x, y, 34, 34), r(20, 10, 48, 18, '#46536E', { s: 1, rx: 1.6 }) + ln('M24,6 h40', '#46536E', 1.8));
    (old ? [[34, 47], [52, 47]] : [[28, 41], [58, 41], [28, 52], [58, 52]]).forEach(function (p) { q = Q(x, y, p[0], p[1], (old ? 32.2 : 34.2)); s += '<ellipse cx="' + n(q[0]) + '" cy="' + n(q[1]) + '" rx="' + (old ? 6 : 8) + '" ry="' + (old ? 3 : 4) + '" fill="#3A4663"/>'; });
    if (old) { s += pot(x, y, 34, 47, 32.4, 5.4, 9, { t: '#B4867A', l: '#A5766A', r: '#7E564B' }) + pot(x, y, 52, 47, 32.4, 5.4, 9, { t: '#B4867A', l: '#A5766A', r: '#7E564B' });
      if (o.over) { [[34, 47], [52, 47]].forEach(function (p) { q = Q(x, y, p[0], p[1], 41); s += '<path d="M' + n(q[0] - 9) + ',' + n(q[1]) + ' q-2,-7 4,-7 q3,-6 8,-1 q7,-1 6,8 q1,9 -2,13 q-3,2 -4,-4 q-2,-5 -4,1 q0,10 -3,10 q-4,0 -3,-11 q-2,-3 -2,-9 Z" fill="#E9A94F" stroke="#A5662B" stroke-width="1"/>'; }); q = Q(x, y, 44, 47, 62); s += ln('M' + n(q[0] - 14) + ',' + n(q[1]) + ' q-5,-6 0,-12 q5,-6 0,-12 M' + n(q[0] + 8) + ',' + n(q[1] + 2) + ' q-5,-6 0,-12 q5,-6 0,-12', '#8D8F98', 2.6); } }
    else s += pot(x, y, 43, 45, 34.4, 11, 17, { t: '#8DA3C4', l: '#7F98BD', r: '#566D90' });
    return s;
  };
  // the caravan of the cook: a closed body, one wheel, a bar at its front, and a side that opens. open: 1 = the window is open and one sees the kitchen; cook: 1 = the cook stands in it; 150 long
  K.D17Caravan = function (x, y, o) {
    o = o || {}; var V = 22, u0 = -56, u1 = 56, z0 = 11, z1 = 88, WH = { t: '#FCFCFB', l: '#F3F1EC', r: '#D8D5CD' }, s = P.shadow(x, y, u0, u1 + 14, -V, V), q, c, w = '', a = -46, b = 34, h0 = 33, h1 = 78, id = P.newId ? P.newId() : 'cv' + Math.round(x);
    var at = function (u, v, z) { return Q(x, y, u, v, z).map(n).join(','); };
    s += box(x, y, u1 - 4, u1 + 24, -2.4, 2.4, 11, 15, { t: '#8792A8', l: '#6E7B94', r: '#56627C' }, { R: 1.6 }) + box(x, y, u1 + 19, u1 + 23, -2, 2, 0, 12, { t: '#8792A8', l: '#6E7B94', r: '#56627C' }, { R: 1.4 });
    s += box(x, y, u0, u1, -V, V, z0, z1, WH, { R: 12, f: 5 }) + '<path d="' + P.strip(x, y, u0, u1, -V, V, 12, 20, 28) + '" fill="#C07F6E"/>';
    s += gg(P.onV(x, y, u1, z1), P.glass(-11, 12, 22, 20, '#C9DCF0'));
    if (o.open) { var hole = 'M' + at(a, -V, h0) + ' L' + at(b, -V, h0) + ' L' + at(b, -V, h1) + ' L' + at(a, -V, h1) + ' Z';
      w = '<clipPath id="' + id + '"><path d="' + hole + '"/></clipPath><path d="' + hole + '" fill="#EFE5D6"/><g clip-path="url(#' + id + ')">' + gg(P.onU(x, y, -V, z1), r(a, 12, 80, 4, '#D9C9B2') + r(a + 5, 24, 11, 13, '#fff', { s: 1, rx: 1 }) + ln('M' + (a + 7) + ',27.500 h7 M' + (a + 7) + ',30.500 h7 M' + (a + 7) + ',33.500 h4', '#8792A8', 1) + r(10, 31, 20, 2, '#B99A78') + r(12, 24, 5, 7, '#C9D3E6', { s: 1 }) + r(19, 24, 5, 7, '#E3C6BD', { s: 1 }));
      if (o.cook) { c = Q(x, y, -12, -V + 4, 0); w += '<g transform="translate(' + n(c[0]) + ',' + n(c[1]) + ') scale(.72)">' + K.Cook(0, 0, k.D17COOK) + '</g>'; }
      w += '</g><path d="' + hole + '" fill="none" stroke="#6E7B94" stroke-width="1.300" stroke-linejoin="round"/>' + box(x, y, a - 3, b + 3, -V - 10, -V, 30, 33, OAK, { f: 0 }) + pot(x, y, 21, -V - 4.5, 33, 5.6, 9, { t: '#8DA3C4', l: '#7F98BD', r: '#566D90' }) + P.awning(x, y, a - 3, b + 3, -V - 13, -V, 82, 85, ['#C07F6E', '#F7F5F1'], 8);
    } else w = gg(P.onU(x, y, -V, z1), r(a, 12, 80, 32, '#E4E1D9', { s: 1, rx: 2 }) + ln('M' + a + ',21 h80 M' + a + ',31 h80', '#C3BDB0', 1.200));
    q = Q(x, y, -2, -V, 10); return s + w + P.wheel(q[0], q[1], 10.5, { arch: '#5A6884' });
  };
  k.D17COOK = { who: 'work', nr: 1, cap: 1, top: '#8792A8', topD: '#6E7B94', hair: '#4A3325' };
  // the camp site: grass, some trees, a post with a tap and a socket. c2: another place (sand and a tent of a neighbour)
  K.D17Site = function (x, y, o) {
    o = o || {}; var U = 112, V = 70, G = o.c2 ? { t: '#EFE6D2', l: '#D9CBAF', r: '#BBA883' } : { t: '#DCE6DA', l: '#B9C9B4', r: '#93AB90' }, b = 9, s = P.shadow(x, y + b, -U, U, -V, V) + box(x, y, -U, U, -V, V, -b, 0, G, { R: 18, f: 3 }), i, q;
    s += '<path d="' + P.ringD(x, y, -U + 13, U - 13, -V + 11, V - 11, 20, .1) + '" fill="' + (o.c2 ? '#F5EEDE' : '#E4ECE0') + '"/>';
    (o.c2 ? [[-86, 50, 1], [-56, 56, 1.2], [92, 52, 1.1]] : [[-90, 48, 1.1], [-62, 56, 1.25], [-34, 57, 1], [92, 54, 1.2]]).forEach(function (a) { q = Q(x, y, a[0], a[1], 0); s += '<ellipse cx="' + n(q[0] + 2) + '" cy="' + n(q[1] + 1) + '" rx="' + 12 * a[2] + '" ry="' + 5 * a[2] + '" fill="#17233F" fill-opacity=".13"/>' + ln('M' + n(q[0]) + ',' + n(q[1]) + ' v' + -14 * a[2], '#8A6F55', 3.2) + P.bush(q[0], q[1] - 18 * a[2], 2.1 * a[2]); });
    return s;
  };
  // the post of the site: water at the left (blue), power at the right (yellow). 40 high
  K.D17Post = function (x, y) { return P.shadow(x, y, -7, 7, -5, 5) + box(x, y, -6, 6, -4, 4, 0, 36, { t: '#F6F8FB', l: '#DDE4EE', r: '#B9C5D6' }) + gg(P.onU(x, y, -4, 36), r(-4, 5, 8, 8, '#4680DB', { s: 1, rx: 1.4 }) + r(-4, 18, 8, 8, '#E2B44C', { s: 1, rx: 1.4 })); };
  // the stove of the camp site, which nobody needs. old: 1 = with rust
  K.D17Stove = function (x, y, o) { var S = o && o.old ? RUST : STEEL, e = [[-7, -5], [7, -5], [-7, 6], [7, 6]].map(function (p) { var a = Q(x, y, p[0], p[1], 26.2); return '<ellipse cx="' + n(a[0]) + '" cy="' + n(a[1]) + '" rx="5" ry="2.500" fill="#3A4663"/>'; }).join(''); return P.shadow(x, y, -16, 16, -12, 12) + box(x, y, -16, 16, -12, 12, 0, 26, S) + gg(P.onU(x, y, -12, 26), r(-11, 9, 22, 13, '#46536E', { s: 1, rx: 1.4 }) + ln('M-10,5 h20', '#46536E', 1.6)) + e; };
  k.F = 1.5;
  k.at = function (q, u, v, z, F) { var p = Q(0, 0, u, v, z || 0); F = F || k.F; return [q[0] + F * p[0], q[1] + F * p[1]]; };
  k.room = function (name, q, o, f, F) { return part(k.under(q[0], q[1], 104, 62, F || k.F) + draw(name, q[0], q[1], F || k.F, f), KP(o)); };
  k.obj = function (id, name, p, o, f, z, more) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + draw(name, p[0], p[1], z || k.F, f) + (more || '') + '</g>', KP(Object.assign({ now: [] }, o))); };
  k.man = function (id, name, look, p, o, z) { return part('<g id="' + id + '">' + k.halo(p[0], p[1], 46, 21) + draw(name, p[0], p[1], z || k.F, look) + '</g>', KP(o)); };
})();
