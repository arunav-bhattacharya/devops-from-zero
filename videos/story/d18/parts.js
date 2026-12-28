/* What only this film has: small helpers for its steps, the places of the big picture (k.W18), and the office with one door. The image, its label, its fingerprint, the registry and the server: parts-image.js. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, draw = k.draw, text = k.text, KP = t.KP, B = t.B, r = P.r, ln = P.stroke, n = P.n;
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
  // a file with its name, only the drawing, 44 high
  k.fileD = function (x, y, name, icon, state) { var w = name.length * 12.1 + 62; return '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="10"/>' + k.known(icon || 'source', x + 26, y + 22, 28, state ? { state: state } : 0) + '<text class="mono" x="' + (x + 47) + '" y="' + (y + 29) + '" style="font-size:20px">' + name + '</text>'; };

  // ---- the big picture: the laptop at the left, the registry in the middle, server 1 above server 2 at the right. The same places in each step that shows them
  k.W18 = { LAP: [96, 96, 300, 550], REG: [452, 96, 326, 300], S1: [852, 96, 332, 268], S2: [852, 378, 332, 268] };
  // in a server: the image at the left with its label below it, the container that runs at the right
  k.W18.in = function (i) { var q = k.W18['S' + i]; return { img: [q[0] + 24, q[1] + 60, 112, 138], tag: [q[0] + 20, q[1] + 208], run: [q[0] + 145, q[1] + 60, 166, 182] }; };
  k.server18 = function (i, o, f) { var q = k.W18['S' + i]; return k.srv(f && f.id, q[0], q[1], q[2], q[3], 'Server ' + i, o, f); };
  k.simg = function (id, i, kind, o, f) { var q = k.W18.in(i).img; return k.img(id, q[0], q[1], q[2], q[3], kind, o, f); };
  k.stag = function (id, i, s, o, f) { var q = k.W18.in(i).tag; return k.label18(id, q[0], q[1], s, o, Object.assign({ h: 36, fs: 20 }, f)); };
  k.srun = function (id, i, kind, o, f) { var q = k.W18.in(i).run; return k.run18(id, q[0], q[1], q[2], q[3], kind, o, f); };
  // a dashed empty place with words
  k.hole18 = function (x, y, w, h, s, o, f) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + (s || []).map(function (q, i) { return text(x + w / 2, y + h / 2 + 8 + (i - (s.length - 1) / 2) * 30, q, { a: 'middle', s: f || 'font-size:23px;font-weight:600' }); }).join(''), KP(Object.assign({ now: [] }, o))); };
  // a drill from the side, about 100 x 80, (x, y) = its middle
  k.drillD = function (x, y, z, flat) { var a = flat ? '#DCE6F6' : '#4F79B8', b = flat ? '#24345A' : '#2C4273'; return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')" stroke="' + b + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M34,-19 h28 l5,3 l-5,3 h-28 z" fill="#C3CBD9"/><path d="M20,-27 l14,4 v14 l-14,4 z" fill="#8794AE"/><path d="M-6,-2 h-22 l-8,34 h22 l5,-16 q9,-2 9,-12 z" fill="' + a + '"/><rect x="-42" y="-33" width="62" height="34" rx="9" fill="' + a + '"/><path d="M-34,-24 v16 M-27,-24 v16 M-20,-24 v16" fill="none"/><path d="M-6,4 q7,2 4,11" fill="none"/><rect x="-46" y="30" width="42" height="15" rx="4" fill="#46536C"/></g>'; };

  // the jar of the opening for a later step: a server with a paper (the price) and a label. (x, y) = its upper left corner
  k.jarD = function (x, y, w, h, price, lab, f) {
    f = f || {}; var G = y + h, e = 28, m = x + w / 2, ny = w * .15, tx = function (Y, s, z, c, wt, mono) { return '<text' + (mono ? ' class="mono"' : '') + ' x="' + m + '" y="' + n(Y) + '" text-anchor="middle" style="font-size:' + z + 'px;font-weight:' + (wt || 700) + ';fill:' + c + '">' + s + '</text>'; }, bx = function (X, Y, W, H, R, c, st, sw) { return '<rect x="' + n(X) + '" y="' + n(Y) + '" width="' + n(W) + '" height="' + n(H) + '" rx="' + R + '" fill="' + c + '" stroke="' + st + '" stroke-width="' + (sw || 2) + '"/>'; };
    var cap = '', i; for (i = 0; i < 11; i++) cap += '<path d="M' + n(x + ny + 14 + i * (w - 2 * ny - 28) / 10) + ',' + (y + 8) + ' v18" stroke="#7F9BCB" stroke-width="2.200" stroke-linecap="round"/>';
    return '<g class="own"><path d="M' + n(x + ny + 8) + ',' + (y + 32) + ' V' + (y + 48) + ' C' + n(x + ny + 8) + ',' + (y + 66) + ' ' + x + ',' + (y + 64) + ' ' + x + ',' + (y + 94) + ' V' + (G - e) + ' a' + e + ',' + e + ' 0 0 0 ' + e + ',' + e + ' H' + (x + w - e) + ' a' + e + ',' + e + ' 0 0 0 ' + e + ',-' + e + ' V' + (y + 94) + ' C' + (x + w) + ',' + (y + 64) + ' ' + n(x + w - ny - 8) + ',' + (y + 66) + ' ' + n(x + w - ny - 8) + ',' + (y + 48) + ' V' + (y + 32) + ' Z" fill="#F4F7FC" stroke="#24345A" stroke-width="2.200" stroke-linejoin="round"/>' + bx(x + ny, y, w - 2 * ny, 34, 7, '#BFD0EE', '#24345A') + cap
      + bx(x + 26, y + 92, w - 52, h * .3, 4, '#CFE8DF', '#2F7D55') + tx(y + 92 + h * .17, price, h * .14, '#1F5B3E') + tx(y + 92 + h * .17 + 28, 'euros', 22, '#1F5B3E', 600) + bx(x - 1, G - h * .36, w + 2, h * .2, 4, '#CFE8DF', '#2F7D55') + tx(G - h * .26 + 9, lab, 25, '#1F5B3E', 700, 1) + tx(G - 20, f.name || '', 23, '#1F2A44', 650) + '</g>';
  };

  // ---- the comparison: a corridor with one office door. o.open: the door is open; o.who: the person behind the desk; o.mark: the sign is marked
  K.D18Office = function (x, y, o) {
    o = o || {}; var U = 92, V = 38, H = 138, X = -24, W = 66, h = 92, Y = H - h, id = 'o18' + (k.O18 = (k.O18 || 0) + 1), at = function (u, z) { return Q(x, y, u, V, z).map(n).join(','); }, g, s, c, hole = 'M' + at(X, 0) + ' L' + at(X + W, 0) + ' L' + at(X + W, h) + ' L' + at(X, h) + ' Z';
    g = r(X - 5, Y - 5, W + 10, h + 5, '#C0AD95', { s: 1, rx: 1.6 }) + (o.open ? r(X, Y, W, h, '#EFE9DD') : r(X, Y, W, h, '#8DA3C4') + r(X + 7, Y + 8, W - 14, 34, '#9DB2D0', { s: 1, rx: 2 }) + r(X + 7, Y + 50, W - 14, 34, '#9DB2D0', { s: 1, rx: 2 }) + '<circle cx="' + (X + W - 8) + '" cy="' + (Y + 47) + '" r="2.800" fill="#F4F1EA" stroke="#46536E" stroke-width=".8"/>');
    // the sign, beside the door at the right, as in each office
    g += r(-84, 44, 42, 32, '#D6E2F0', { s: 1, rx: 1.4 }) + '<path d="M-63,44 v32 M-84,60 h42" stroke="#F7F5F1" stroke-width="2"/>';
    s = P.room(x, y, U, V, H, P.T.blue, g, '', null);
    if (o.open) {
      s += '<clipPath id="' + id + '"><path d="' + hole + '"/></clipPath><g clip-path="url(#' + id + ')"><g transform="' + P.onU(x, y, V, H) + '">' + r(X, Y + 60, W, 40, '#DCCDB6') + r(X + 6, Y + 12, 22, 24, '#D6E2F0', { s: 1, rx: 1 }) + r(X + 40, Y + 14, 22, 2.4, '#B99A78') + r(X + 42, Y + 5, 4, 9, '#C9D3E6', { s: 1 }) + r(X + 47, Y + 5, 4, 9, '#E3C6BD', { s: 1 }) + r(X + 52, Y + 5, 4, 9, '#C6DAD8', { s: 1 }) + '</g>';
      if (o.who) { c = Q(x, y, X + W / 2 - 14, V + 13, 0); s += '<g transform="translate(' + n(c[0]) + ',' + n(c[1] + 6) + ') scale(.9)">' + P.K.Figure(0, 0, o.who) + '</g>'; }
      s += P.box(x, y, X + 6, X + W - 6, V + 1, V + 9, 0, 30, P.OAK, { f: 0 }) + '</g><path d="' + hole + '" fill="none" stroke="#6E7B94" stroke-width="1.200" stroke-linejoin="round"/>';
      // the door itself, turned into the corridor
      c = [Q(x, y, X + W, V, 0), Q(x, y, X + W + 10, V - 24, 0), Q(x, y, X + W + 10, V - 24, h), Q(x, y, X + W, V, h)]; s += '<path d="M' + c.map(function (p) { return n(p[0]) + ',' + n(p[1]); }).join(' L') + ' Z" fill="#7C94BA" stroke="#46536E" stroke-width="1" stroke-linejoin="round"/>';
    }
    return s;
  };
  k.F = 1.95;
  k.at = function (q, u, v, z, F) { var p = Q(0, 0, u, v, z || 0); F = F || k.F; return [q[0] + F * p[0], q[1] + F * p[1]]; };
  k.obj = function (id, name, p, o, f, z) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + draw(name, p[0], p[1], z || k.F, f) + '</g>', KP(Object.assign({ now: [] }, o))); };
  k.man = function (id, look, p, o, z) { return part('<g id="' + id + '">' + k.halo(p[0], p[1], 27 * z, 13 * z) + draw('Figure', p[0], p[1], z, look) + '</g>', KP(o)); };
  // the two managers (green jumper, orange jacket) and the visitor
  k.M1 = { top: '#6F8F6B', topD: '#587455', pants: '#465069', pantsD: '#394259', hair: '#5A3A28', cut: 'bob', wears: 'jumper' };
  k.M2 = { top: '#C9793F', topD: '#A65F2D', pants: '#36425C', pantsD: '#2A3550', hair: '#2B2523', cut: 'short', wears: 'blazer', skin: '#B98A68', skinD: '#A07253' };
  k.YOU = { top: '#6484B4', topD: '#4D6C9A', pants: '#8A8F9C', pantsD: '#737886', hair: '#8C6A45', cut: 'crop', wears: 'hoodie' };
})();
