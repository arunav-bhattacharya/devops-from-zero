/* The page of Grafana in its dark look, first made for d53 "A dashboard that you read in one minute", for d54 too (the same page of the campus). All of it is in k.graf (here G).
   Two forms of each thing: G.d.name(...) gives only the drawing (for a phone, a laptop, the opening), G.name(..., o) gives a finished part. o = the options of part(): on, off, wait, now.
   (x, y) is the upper left corner. id = a name that stands only one time in the film. mv = the second value that the engine gives to go[n]; times in ms, from k.when(n, '@word', 0).
   A line that grows needs its G.grow in EVERY go[n] of its step, also with mv false.

     G.page(x, y, w, h, o, f)                  the dark page with its upper bar. f: { crumb: ['Dashboards', 'Campus'], logo: 0 = no sign of Grafana, right: words at the right, bar: 0 = no bar, z: size of the words }
     G.panel(x, y, w, h, title, o)             an empty panel: the frame and its title
     G.dash(x, y, w, h, o)                     a free place for a panel (a broken line)
     G.stat(x, y, w, h, title, value, unit, o, f)      a panel with one large number. f: { bg: 'red' | 'green' | 'orange' = the full box, c: 'green' | 'red' = only the number, z: size of the number, sign: 1 = the small red sign of an error }
     G.graph(id, x, y, w, h, title, o, f)      a panel with lines. f: { max, yt: [[value, 'label'], ...], xt: [[value, 'label'], ...], to: the last value of the x axis, z: size of the labels, limit: { v, o },
                                               lines: [{ id, c, pts: [[x, y], ...], fill: 1, o }], legend: [['200', 'green'], ...] }
     G.X(id, v), G.Y(id, v)                    the place of a value in this graph, for a mark
     G.grow(id, line, mv, at, ms, from, to)    the line grows from the left to the right: from and to are values of the x axis
     G.list(x, y, name, value, o, f)           the list at the top of the page: Service | courses. f: { w: a fixed width, open: [names] = the open list, pick: the marked name }
     G.time(x, y, words, o)                    the field "Last 30 minutes"; (x, y) is its upper RIGHT corner
     G.row(x, y, w, title, o, open)            the line of a row that opens and closes
     G.table(x, y, w, title, heads, rows, o, f)      a panel with a table. rows: [[path, errors, requests, 'red' | 'green', options], ...]; f: { h: height of a line, z: size of the words }
     G.place(x, y, w, h)                       the places of the finished page: { list, time, st: [4 boxes], gr: [3 boxes], row }. A box is [x, y, w, h]
     G.board(id, x, y, w, h, o, f)             the finished page as one part. f: { bad: 1, share: '91.7', req, ms, service, xt, at: minute of the fault, end: minute of the repair, mini: 1 = no small words, first: 1 = then only the first panel has its title }
     G.old(id, x, y, w, h, o, f)               the old page: one graph with 44 lines and no unit. f: { n: how many lines, xt, at, names: 0 | 1 | 2 rows of the list below, blank: 1 = only their place, hot: options of the red line at 0.9, z }
     G.data.share(at, end), .good(at), .fail(at), .time(at)      the lines of the campus over 30 minutes; at = the minute of the fault, end = the minute of the repair */
(function () {
  var k = KIT, part = k.part, KP = k.work.KP, G = k.graf = {}, D = G.d = {}, GG = {}, f1 = function (v) { return Math.round(v * 10) / 10; };
  var C = G.C = { page: '#111318', panel: '#1B1E25', bar: '#181B21', edge: '#343945', ink: '#ECEDF3', soft: '#B2B6C4', grid: '#2D323C', red: '#F2616D', green: '#79C872', orange: '#F6A043', blue: '#6C9DF5', field: '#23272F' };
  var BG = { red: ['#D9534F', '#BC345B'], green: ['#4F9F57', '#3C8148'], orange: ['#DF8A2E', '#C06F1D'] }, n = 0;
  var tx = D.text = function (x, y, s, z, c, w, a) { return '<text xml:space="preserve" x="' + f1(x) + '" y="' + f1(y) + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + z + 'px;fill:' + (c || C.ink) + ';font-weight:' + (w || 550) + '">' + s + '</text>'; };
  var rect = function (x, y, w, h, r, fill, st, sw, x1) { return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + r + '" fill="' + fill + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.6) + '"' : '') + (x1 || '') + '/>'; };
  var own = function (s) { return '<g class="own">' + s + '</g>'; };
  // the blue edge of a panel when the voice names it
  var hl = function (x, y, w, h, r) { return '<rect class="hl hgraf" x="' + f1(x - 5) + '" y="' + f1(y - 5) + '" width="' + f1(w + 10) + '" height="' + f1(h + 10) + '" rx="' + (r + 5) + '"/>'; };
  var P = function (s, o) { return part(s, KP(Object.assign({ now: [] }, o))); };

  // ---- the page, a panel, a free place
  D.page = function (x, y, w, h, f) {
    f = f || {}; var s = rect(x, y, w, h, 14, C.page, '#3A404D', 1.8), c = f.crumb || ['Dashboards', 'Campus'], lx = x + 18, cz = f && f.z || 21;
    if (f.bar === 0) return own(s);
    s += '<path d="M' + x + ',' + (y + 44) + ' V' + (y + 14) + ' a14,14 0 0 1 14,-14 H' + (x + w - 14) + ' a14,14 0 0 1 14,14 V' + (y + 44) + ' Z" fill="' + C.bar + '"/><path d="M' + x + ',' + (y + 44) + ' h' + w + '" stroke="' + C.edge + '" stroke-width="1.6"/>';
    if (f.logo !== 0) { s += k.known('grafana', x + 26, y + 22, 28); lx = x + 52; }
    c.forEach(function (q, i) { var last = i === c.length - 1; if (i) { s += '<path d="M' + (lx + 4) + ',' + (y + 17) + ' l5,5 l-5,5" fill="none" stroke="' + C.soft + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'; lx += 20; } s += tx(lx, y + 29.4, q, cz, last ? C.ink : C.soft, last ? 650 : 550); lx += k.tw2(q, cz, 650) + 6; });
    if (f.right) s += tx(x + w - 18, y + 29.4, f.right, 21, C.soft, 550, 'end');
    return own(s);
  };
  G.page = function (x, y, w, h, o, f) { return P('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="20"/>' + D.page(x, y, w, h, f), o); };
  D.panel = function (x, y, w, h, title, tz) { return own(rect(x, y, w, h, 9, C.panel, C.edge) + (title ? tx(x + 14, y + 27, title, tz || 21, C.ink, 600) : '')); };
  G.panel = function (x, y, w, h, title, o) { return P(hl(x, y, w, h, 9) + D.panel(x, y, w, h, title), o); };
  D.dash = function (x, y, w, h) { return own(rect(x, y, w, h, 9, 'none', '#5A6274', 2, ' stroke-dasharray="9 8"')); };
  G.dash = function (x, y, w, h, o) { return P(D.dash(x, y, w, h), o); };

  // ---- one large number
  D.stat = function (x, y, w, h, title, value, unit, f) {
    f = f || {}; var id = 'gf' + (++n), hd = title ? 38 : 0, bh = h - hd, uz = function (z) { return z * .56; }, wide = function (z) { return k.tw2(value || '', z, 650) + (unit ? k.tw2(unit, uz(z), 600) + z * (unit === '%' ? .06 : .2) : ''); }, z = f.z || bh * .6; while (z > 20 && wide(z) > w - 24) z -= 1;
    var c = f.bg ? '#fff' : f.c === 'green' ? C.green : f.c === 'red' ? C.red : C.ink, by = y + hd + bh / 2 + z * .355 - (hd && !f.bg ? 5 : 0), s = rect(x, y, w, h, 9, C.panel, C.edge);
    if (f.bg) s += '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2=".5"><stop offset="0" stop-color="' + BG[f.bg][0] + '"/><stop offset="1" stop-color="' + BG[f.bg][1] + '"/></linearGradient></defs><path d="M' + x + ',' + (y + hd) + ' h' + w + ' v' + (bh - 9) + ' a9,9 0 0 1 -9,9 h' + (18 - w) + ' a9,9 0 0 1 -9,-9 Z" fill="url(#' + id + ')"/>';
    if (title) s += (f.sign ? rect(x + 10, y + 8, 24, 23, 5, '#D8345F') + '<path d="M' + (x + 22) + ',' + (y + 13) + ' v7 m0,4.500 v.1" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>' : '') + tx(x + (f.sign ? 42 : 14), y + 26, title, f.tz || 21, C.ink, 600);
    if (value) s += '<text xml:space="preserve" x="' + f1(x + w / 2) + '" y="' + f1(by) + '" text-anchor="middle" style="font-size:' + f1(z) + 'px;fill:' + c + ';font-weight:650">' + value + (unit ? '<tspan style="font-size:' + f1(uz(z)) + 'px;font-weight:600">' + (unit === '%' ? '' : ' ') + unit + '</tspan>' : '') + '</text>';
    return own(s);
  };
  G.stat = function (x, y, w, h, title, value, unit, o, f) { return P(hl(x, y, w, h, 9) + D.stat(x, y, w, h, title, value, unit, f), o); };

  // ---- a panel with lines
  D.frame = function (id, x, y, w, h, title, f) {
    var z = f.z || 20, lw = Math.max.apply(null, f.yt.map(function (q) { return k.tw2(q[1], z, 550); }).concat([0])), px = x + 14 + (lw ? lw + 10 : 0), py = y + (title ? 48 : 16), pw = x + w - 16 - px, ph = y + h - (f.xt.length ? z + 18 : 14) - (f.legend ? 32 : 0) - py, s = rect(x, y, w, h, 9, C.panel, C.edge) + (title ? tx(x + 14, y + 27, title, f.tz || 21, C.ink, 600) : '');
    var g = GG[id] = { x: px, y: py, w: pw, h: ph, to: f.to || 30, max: f.max }, X = function (v) { return px + pw * v / g.to; }, Y = function (v) { return py + ph * (1 - v / f.max); };
    f.yt.forEach(function (q) { s += '<path d="M' + f1(px) + ',' + f1(Y(q[0])) + ' h' + f1(pw) + '" stroke="' + (q[0] ? C.grid : '#5A6274') + '" stroke-width="1.6"/>' + (q[1] ? tx(px - 9, Y(q[0]) + z * .35, q[1], z, C.soft, 550, 'end') : ''); });
    f.xt.forEach(function (q) { s += '<path d="M' + f1(X(q[0])) + ',' + py + ' v' + ph + '" stroke="' + C.grid + '" stroke-width="1.6"/>' + (q[1] ? tx(X(q[0]), py + ph + z + 5, q[1], z, C.soft, 550, 'middle') : ''); });
    if (f.legend) { var lx = x + 16; f.legend.forEach(function (q) { s += '<path d="M' + lx + ',' + (y + h - 20) + ' h18" stroke="' + C[q[1]] + '" stroke-width="5" stroke-linecap="round"/>' + tx(lx + 27, y + h - 13, q[0], z, C.ink, 550); lx += 46 + k.tw2(q[0], z, 550); }); }
    return own(s);
  };
  var path = function (id, pts) { return 'M' + pts.map(function (q) { return f1(G.X(id, q[0])) + ',' + f1(G.Y(id, q[1])); }).join(' L'); };
  D.line = function (id, l) { var g = GG[id], d = path(id, l.pts), c = C[l.c] || l.c, a = l.pts[0], z = l.pts[l.pts.length - 1]; return (l.fill ? '<path d="' + d + ' L' + f1(G.X(id, z[0])) + ',' + f1(g.y + g.h) + ' L' + f1(G.X(id, a[0])) + ',' + f1(g.y + g.h) + ' Z" fill="' + c + '" fill-opacity=".14"/>' : '') + '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (l.w || 3.4) + '" stroke-linejoin="round" stroke-linecap="round"/>'; };
  var clip = function (id, l) { var g = GG[id], c = id + l.id; return own('<defs><clipPath id="' + c + 'c"><rect id="' + c + '" x="' + f1(g.x - 5) + '" y="' + f1(g.y - 12) + '" width="' + f1(g.w + 10) + '" height="' + f1(g.h + 20) + '"/></clipPath></defs><g clip-path="url(#' + c + 'c)">' + D.line(id, l) + '</g>'); };
  D.limit = function (id, v) { var g = GG[id]; return own('<path d="M' + f1(g.x) + ',' + f1(G.Y(id, v)) + ' h' + f1(g.w) + '" stroke="' + C.red + '" stroke-width="2.4" stroke-dasharray="9 7"/>'); };
  G.X = function (id, v) { var g = GG[id]; return g.x + g.w * v / g.to; }; G.Y = function (id, v) { var g = GG[id]; return g.y + g.h * (1 - v / g.max); }; G.box = function (id) { return GG[id]; };
  G.graph = function (id, x, y, w, h, title, o, f) { var s = P(hl(x, y, w, h, 9) + D.frame(id, x, y, w, h, title, f), o); (f.lines || []).forEach(function (l) { s += P(clip(id, l), l.o || Object.assign({}, o, { now: [] })); }); if (f.limit) s += P(D.limit(id, f.limit.v), f.limit.o || Object.assign({}, o, { now: [] })); return s; };
  G.grow = function (id, line, mv, at, ms, from, to) { var g = GG[id], q = function (v) { return [(g.w + 6) * (v / g.to - 1), 0]; }; k.fly(id + line, mv, mv ? [[0, q(from), 1], [at, q(from), 1, 'linear'], [at + ms, q(to), 1]] : [[0, q(to), 1]]); };

  // ---- the list, the time, the row, the table
  D.list = function (x, y, name, value, f) {
    f = f || {}; var a = k.tw2(name, 21, 600) + 26, b = f.w ? f.w - a : k.tw2(value || '', 21, 600) + 60, w = a + b, s = rect(x, y, w, 40, 7, C.field, '#4A5162') + '<path d="M' + (x + a) + ',' + y + ' v40" stroke="#4A5162" stroke-width="1.6"/>' + tx(x + 13, y + 27, name, 21, C.soft, 600) + (value ? tx(x + a + 14, y + 27, value, 21, C.ink, 600) : '') + '<path d="M' + (x + w - 29) + ',' + (y + 17) + ' l6,6 l6,-6" fill="none" stroke="' + C.soft + '" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>';
    if (f.open) s += rect(x + a, y + 46, b, 12 + f.open.length * 40, 8, '#262B35', '#5A6274') + f.open.map(function (q, i) { return (q === f.pick ? rect(x + a + 6, y + 52 + i * 40, b - 12, 40, 6, '#33518C') : '') + tx(x + a + 18, y + 79 + i * 40, q, 21, C.ink, 600); }).join('');
    return own(s);
  };
  G.list = function (x, y, name, value, o, f) { var w = f && f.w || k.tw2(name, 21, 600) + k.tw2(value || '', 21, 600) + 86; return P(hl(x, y, w, 40, 7) + D.list(x, y, name, value, f), o); };
  D.time = function (x, y, s) { var w = k.tw2(s, 21, 600) + 58, X = x - w; return own(rect(X, y, w, 40, 7, C.field, '#4A5162') + '<circle cx="' + f1(X + 22) + '" cy="' + (y + 20) + '" r="9" fill="none" stroke="' + C.soft + '" stroke-width="2"/><path d="M' + f1(X + 22) + ',' + (y + 14.5) + ' v5.500 h4.500" fill="none" stroke="' + C.soft + '" stroke-width="2" stroke-linecap="round"/>' + tx(X + 41, y + 27, s, 21, C.ink, 600)); };
  G.time = function (x, y, s, o) { return P(D.time(x, y, s), o); };
  D.row = function (x, y, w, title, open, z) { z = z || 21; return own('<path d="M' + (x + 4) + ',' + (y + (open ? 15 : 12)) + (open ? ' l7,7 l7,-7' : ' l7,7 l-7,7') + '" fill="none" stroke="' + C.ink + '" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>' + tx(x + 30, y + 19 + z * .35, title, z, C.ink, 650) + (open ? '' : '<path d="M' + x + ',' + (y + 41) + ' h' + w + '" stroke="' + C.edge + '" stroke-width="1.6"/>')); };
  G.row = function (x, y, w, title, o, open) { return P('<rect class="hl hgrow" x="' + (x - 4) + '" y="' + (y - 1) + '" width="' + (w + 8) + '" height="40" rx="9"/>' + D.row(x, y, w, title, open), o); };
  G.table = function (x, y, w, title, heads, rows, o, f) {
    f = f || {}; var h = f.h || 58, z = f.z || 24, W = [w * .4, w * .3, w * .3], y0 = y + (title ? 44 : 8), s = P(hl(x, y, w, y0 - y + 44 + rows.length * h + 10, 9) + D.panel(x, y, w, y0 - y + 44 + rows.length * h + 10, title) + own(tx(x + 18, y0 + 30, heads[0], 21, C.soft, 600) + tx(x + W[0] + W[1] - 18, y0 + 30, heads[1], 21, C.soft, 600, 'end') + tx(x + w - 18, y0 + 30, heads[2], 21, C.soft, 600, 'end') + '<path d="M' + (x + 8) + ',' + (y0 + 44) + ' h' + (w - 16) + '" stroke="' + C.edge + '" stroke-width="1.6"/>'), o);
    rows.forEach(function (r, i) { var Y = y0 + 44 + i * h, t = Y + h / 2 + z * .35; s += P('<rect class="hl hgrow" x="' + (x + 4) + '" y="' + (Y + 1) + '" width="' + (w - 8) + '" height="' + (h - 2) + '" rx="7"/>' + own(tx(x + 18, t, r[0], z, C.ink, 600) + rect(x + W[0], Y + 2, W[1], h - 4, 4, BG[r[3]][0]) + tx(x + W[0] + W[1] - 18, t, r[1], z, '#fff', 650, 'end') + tx(x + w - 18, t, r[2], z, C.ink, 600, 'end') + '<path d="M' + (x + 8) + ',' + (Y + h) + ' h' + (w - 16) + '" stroke="' + C.edge + '" stroke-width="1.6"/>'), r[4] || o); });
    return s;
  };

  // ---- the lines of the campus: 30 minutes, one point each 15 seconds or fewer. They move a little, as real ones do
  var rnd = function (seed) { var a = seed; return function () { a = (a * 16807) % 2147483647; return a / 2147483647 - .5; }; };
  var curve = function (seed, amp, fn) { var r = rnd(seed), p = [], i; for (i = 0; i <= 60; i++) p.push([i / 2, Math.max(0, fn(i / 2) + r() * amp)]); return p; };
  // from a to b in one minute, at the minute `at`; and back at `end`
  var step = function (at, end, a, b) { return function (t) { var u = Math.max(0, Math.min(1, t - at)); if (end !== undefined) u = Math.min(u, Math.max(0, Math.min(1, end + 1 - t))); return a + (b - a) * u; }; };
  G.data = { share: function (at, end) { return curve(5, 0, step(at === undefined ? 99 : at, end, 0, 91.7)); }, good: function (at, end) { return curve(9, .16, step(at === undefined ? 99 : at, end, 6, .5)); }, fail: function (at, end) { return curve(13, 0, step(at === undefined ? 99 : at, end, 0, 5.5)); }, time: function (at, end) { return curve(21, 16, step(at === undefined ? 99 : at, end, 99, 414)); } };

  // ---- the places of the finished page, and the page itself
  G.place = function (x, y, w, h) { var m = 14, g = 12, W = w - 2 * m, a = (W - 3 * g) / 4, b = (W - 2 * g) / 3, y1 = y + 102, h1 = f1((h - 166) * .36), y2 = y1 + h1 + g, h2 = y + h - 52 - y2, X = x + m; return { list: [X, y + 53], time: [x + w - m, y + 53], st: [0, 1, 2, 3].map(function (i) { return [f1(X + i * (a + g)), y1, f1(a), h1]; }), gr: [0, 1, 2].map(function (i) { return [f1(X + i * (b + g)), y2, f1(b), h2]; }), row: [X, y + h - 46, W] }; };
  // what the three graphs of the second row show. xt: the times below them
  G.three = function (xt, at, end, lib) { var pts = G.data; return [
    ['Errors since when?', { max: 100, yt: [[0, '0%'], [50, '50%'], [100, '100%']], xt: xt, lines: [{ id: 'e', c: 'red', fill: 1, pts: pts.share(at, end) }], limit: { v: 5 } }],
    ['Requests, by code', { max: 8, yt: [[0, '0 req/s'], [4, '4 req/s'], [8, '8 req/s']], xt: xt, lines: [{ id: 'g', c: 'green', fill: 1, pts: lib ? curve(31, .1, function () { return 3; }) : pts.good(at, end) }].concat(at === undefined ? [] : [{ id: 'b', c: 'red', fill: 1, pts: pts.fail(at, end) }]) }],
    ['Time (95 of 100)', { max: 600, yt: [[0, '0 ms'], [300, '300 ms'], [600, '600 ms']], xt: xt, lines: [{ id: 't', c: 'green', fill: 1, pts: lib ? curve(33, 20, function () { return 169; }) : pts.time(at, end) }] }]]; };
  D.board = function (id, x, y, w, h, f) {
    f = f || {}; var p = G.place(x, y, w, h), bad = f.bad, no = f.mini, s = D.page(x, y, w, h, { crumb: f.crumb, right: f.right, logo: f.logo }), ti = function (q) { return no ? '' : q; };
    if (!no) s += D.list(p.list[0], p.list[1], 'Service', f.service || 'courses') + D.time(p.time[0], p.time[1], 'Last 30 minutes'); else s += own(rect(p.list[0], p.list[1], w * .2, 26, 6, C.field) + rect(p.time[0] - w * .24, p.time[1], w * .24, 26, 6, C.field));
    [['Errors', f.share || (bad ? '91.7' : '0.0'), '%', { bg: bad ? 'red' : 'green' }], ['Requests', f.req || '6.0', 'req/s', {}], ['Time (95 of 100)', f.ms || (bad ? '414' : '99'), 'ms', {}], ['Does it answer?', 'yes', '', { c: 'green' }]].forEach(function (q, i) { var b = p.st[i]; s += D.stat(b[0], b[1], b[2], b[3], f.first && !i ? q[0] : ti(q[0]), q[1], no && i ? '' : q[2], Object.assign(q[3], { tz: f.tz })); });
    G.three(no ? [[5, ''], [15, ''], [25, '']] : f.xt || [], f.at, f.end, f.lib).forEach(function (q, i) { var b = p.gr[i], g = id + i, F = q[1]; if (no) F.yt = F.yt.map(function (u) { return [u[0], '']; }); s += D.frame(g, b[0], b[1], b[2], b[3], ti(q[0]), F) + own(F.lines.map(function (l) { return D.line(g, l); }).join('')) + (F.limit ? D.limit(g, 5) : ''); });
    return s + (no ? own(rect(p.row[0], p.row[1] + 12, w * .4, 10, 5, '#5A6274')) : D.row(p.row[0], p.row[1], p.row[2], 'Where? One line for each path'));
  };
  G.board = function (id, x, y, w, h, o, f) { return P('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="20"/>' + D.board(id, x, y, w, h, f), o); };

  // ---- the old page: 44 lines in one graph. The first one is the requests of the campus, then three more, then ten more, then the other thirty
  var OLD = [[6, 'c'], [5, 'f'], [2.5, 'c'], [.917, 'hot'], [3, 'c'], [1.5, 'c'], [1.25, 'c'], [1, 'c'], [.5, 'c'], [.25, 'c'], [5.5, 'r'], [.5, 'r'], [.12, 'n'], [.2, 'n']]; (function () { var i; for (i = 0; i < 30; i++) OLD.push([.02 + .27 * ((i * 7) % 30) / 30, i % 3 ? 'n' : 'c']); })();
  G.oldLine = function (i, at) { var q = OLD[i], v = q[0], r = rnd(101 + i * 37), t = q[1], p = [], j; for (j = 0; j <= 60; j++) { var m = j / 2, late = m > at, u = Math.max(0, Math.min(1, m - at)), y = v + r() * v * .035; if (t === 'c' && late && v > 1.1) y = v + r() * v * .3; if (t === 'f') y = late ? Math.max(.02, v * (1 - u)) : y; if (t === 'r') y = late ? v * u + r() * v * .3 * u : 0; if (t === 'hot') y = v * u; if (t === 'n') y = v + r() * .06 + (late ? Math.abs(r()) * (i % 4 ? .7 : 3) : r() > .47 ? .15 : 0); p.push([m, Math.max(.01, Math.min(7.7, y))]); } return p; };
  G.oldList = [['/ 200', '/ 200', '/ 200', '/books 200', '/books/&lt;id&gt; 200', '/courses 200', '/courses/&lt;id&gt; 200', '/homework 200'], ['value', 'value', 'p95 /', 'p95 /', 'p95 /', 'p95 /books', 'p95 /books/&lt;id&gt;', 'p95 /courses', 'p95 /courses/&lt;id&gt;'], ['p50 /', 'p50 /', 'p50 /', 'p50 /books', 'p50 /courses', 'up courses:8000', 'up library:8000', 'cpu courses:8000']];
  D.oldNames = function (x, y, w, rows, z) { var s = ''; for (var r = 0; r < rows; r++) { var lx = x; G.oldList[r].forEach(function (q) { var plain = q.replace(/&[lg]t;/g, '<'), qw = k.tw2(plain, z, 550) + 34; if (lx + qw - 8 > x + w) { lx = 1e9; return; } s += '<path d="M' + f1(lx) + ',' + (y + r * (z + 12) - z * .35) + ' h14" stroke="' + C.blue + '" stroke-width="4.500" stroke-linecap="round"/>' + tx(lx + 21, y + r * (z + 12), q, z, C.ink, 550); lx += qw + 10; }); } return own(s); };
  D.oldFrame = function (id, x, y, w, h, f) { var z = f.z || 20, no = f.names === undefined ? 2 : f.names, below = no * (z + 12) + (no ? 8 : 0); return own(rect(x, y, w, h, 9, C.panel, C.edge)) + D.frame(id, x, y, w, h - below, 'Campus', F(f, z)).replace('stroke="' + C.edge + '"', 'stroke="none"') + (no && !f.blank ? D.oldNames(x + 16, y + h - below + z + 4, w - 28, no, z) : ''); };
  function F(f, z) { return { max: 8, yt: f.mini ? [0, 2, 4, 6, 8].map(function (v) { return [v, '']; }) : [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(function (v) { return !f.few || v % 2 === 0; }).map(function (v) { return [v, String(v)]; }), xt: f.xt || [], z: z }; }
  D.oldLines = function (id, from, to, at, skip) { var s = '', i; for (i = from; i < to; i++) if (i !== skip) s += D.line(id, { c: 'blue', w: i < 14 ? 1.8 : 1.1, pts: G.oldLine(i, at) }); return own(s); };
  D.old = function (id, x, y, w, h, f) { f = f || {}; return D.oldFrame(id, x, y, w, h, f) + D.oldLines(id, 0, f.n || 44, f.at || 24); };
  G.old = function (id, x, y, w, h, o, f) { f = f || {}; return P(hl(x, y, w, h, 9) + D.old(id, x, y, w, h, f), o) + (f.hot ? P(own(D.line(id, { c: 'red', w: 4.6, pts: G.oldLine(3, f.at || 24) })), f.hot) : ''); };

  // a small field of the settings at the right of a panel: its name, and what stands in it
  G.field = function (x, y, w, name, value, o, f) { f = f || {}; return P(hl(x - 6, y - 26, w + 12, 78, 9) + own(rect(x - 6, y - 26, w + 12, 78, 9, C.panel) + tx(x, y - 4, name, 21, C.soft, 600) + rect(x, y + 8, w, 40, 7, C.field, '#4A5162') + (f.dot ? '<circle cx="' + (x + 21) + '" cy="' + (y + 28) + '" r="9" fill="' + C[f.dot] + '"/>' : '') + tx(x + (f.dot ? 40 : 14), y + 35, value, 21, C.ink, 600)), o); };
  var st = document.createElement('style'); st.textContent = '.hl.hgraf{fill:#4F8AEA}.hl.hgrow{fill:#2E4571}'; document.head.appendChild(st);
})();
