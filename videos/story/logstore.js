/* The logs of the company Train Tickets, for d55, d56 and d57: a container with its log, the way of a line (container, collector, store), the store as a row of drawers by day, and the page of Kibana.
   It needs known.js, brands.js and lib.js. (x, y) = the upper left corner. o = the options of part(): on, off, wait, now. mv = the second value that the engine gives to go[n].
   All is in k.logs, here called LG:

     LG.VER                               the colour of each version: 1.4 blue, 1.5 violet
     LG.hl, LG.tx, LG.mo                  the blue frame of a highlight, a text with its size and colour, a text in the code font
     LG.app(x, y, w, h, '1.4', o, f)      the container of the shop, a crate with its sign and its version. f.c: another colour, f.fs: the size of the name, f.dead: grey, it is stopped
     LG.ver(x, y, '1.4')                  the version as a small plate, 54 x 32, (x, y) = its middle (only a drawing, for a part of yours)
     LG.log(x, y, w, n, rows, o, f)       the log as a paper with room for n lines (34 each). rows = [[text, options], ...]. It is LG.logH(n) high. f.head: other words on its head, f.c: the colour of the lines
     LG.unit(id, x, y, w, '1.4', n, rows, o, f)   the container with its log below it, tied together, in ONE group with the id: what happens to the container happens to the log. LG.unitH(n) high. f.dead: options of the grey container (stopped)
     LG.gone(id, mv, at)                  the group goes away: up and out. Without mv it is gone. LG.here(id): it stands there
     LG.hole(x, y, w, h, [lines], o, f)   the red empty place where something was. f.c = 'grey': only an empty place
     LG.line(id, text, colour)            one line of the log that is on its way: draw it last. Move it with k.along(id, path, mv, at, ms), hide it in all other sentences with k.see(id, 0)
     LG.doc(x, y, w, rows, o, f)          a line with its fields, as a card (a document). rows = [[name, value, options], ...], 34 each; LG.docH(n, head) high. f.head: its title, f.c: the colour of its edge
     LG.json(x, y, fields, o, f)          one line of JSON, large, with braces. fields = [[name, value, colour, options], ...]. It gives { s, x, w, W }. f.z: size of the letters (20), f.h: height (56)
     LG.panel(sign, name, x, y, w, h, o, f)   a program with its known sign and its name, as a frame that other things stand in. LG.bit(...) and LG.store(...) are Fluent Bit and Elasticsearch
     LG.way(id, x, y, w, stops, o)        the way of a line as a track, 84 high: stops = [[sign, name], ...]. LG.wayTo(id, mv, from, [[ms, stop], ...]) moves the line on it; stop 0, 1, 2
     LG.drawer(id, x, y, w, h, day, cards, o, f)   one drawer of the store, for one day, with its name on the plate. cards = [options, ...]: the documents that look out of it. All in one group with the id
     LG.kibana(x, y, w, h, o, f)          the page of Kibana: the dark line at the top, the data view, the search field, the time. f.view: the name of the data view (0 = not yet), f.time: 0 = no field for the time (a narrow page), f.free: 1 = no search row (ES|QL).
     LG.field(x, y, w, f)                 the place of the search field of this page: [x, y, w]. LG.kql(text) = a question with its colours
     LG.type(id, x, y, html, n, o)        a question that is typed, n = its letters, 12 units each. In EACH go[n]: LG.typeGo(id, mv, n, at, ms), without at = all is there
     LG.hits(x, y, n, o)                  "Documents (n)"            LG.heads(x, y, w, xs, names, o)     the names of the columns
     LG.row(x, y, w, xs, cells, o, bad)   one row of the answer, 44 high. A cell is a text or [text, colour] */
(function () {
  var k = KIT, t = k.work, part = k.part, KP = t.KP, INK = '#1F2A44', MUT = '#52627F', E = 'cubic-bezier(.45,0,.2,1)', LG = k.logs = {};
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var no = function (o) { return Object.assign({}, o, { now: [] }); };
  k.known.add('tickets', 'Train Tickets', '#28618F', '<g transform="scale(.64) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6z"/><path d="M14.500 5v2.500M14.500 11v2M14.500 16.500V19"/></g>');
  LG.VER = { '1.4': '#2C86B8', '1.5': '#7A5AB8' };
  LG.hl = function (x, y, w, h, r, c) { return '<rect class="hl' + (c ? ' ' + c : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r || 16) + '"/>'; };
  LG.tx = function (x, y, s, z, c, w, a) { return '<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + (z || 22) + 'px;font-weight:' + (w || 560) + ';fill:' + (c || INK) + '">' + s + '</text>'; };
  LG.mo = function (x, y, s, z, c, a) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + (z || 20) + 'px;fill:' + (c || INK) + '">' + s + '</text>'; };
  var hl = LG.hl, tx = LG.tx, mo = LG.mo;

  LG.app = function (x, y, w, h, v, o, f) { f = f || {}; return part(hl(x, y, w, h, 14) + k.crate(x, y, w, h, f.name || 'Train Tickets', { sign: 'tickets', sub: h > 84 ? 'version ' + v : 0, fs: f.fs || 24, c: f.dead ? '#8A95A8' : f.c || LG.VER[v] }), KP(o)); };

  LG.ver = function (x, y, v) { return '<g class="own"><rect x="' + (x - 27) + '" y="' + (y - 16) + '" width="54" height="32" rx="9" fill="' + k.twoTone(LG.VER[v]) + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + v + '</text></g>'; };

  LG.logH = function (n) { return 44 + n * 34 + 16; };
  LG.log = function (x, y, w, n, rows, o, f) {
    f = f || {}; var h = LG.logH(n), i, m = Math.round(w / 16), g = w / m, z = ''; for (i = 0; i < m; i++) z += 'l' + -g / 2 + ',6 l' + -g / 2 + ',-6 ';
    var s = part(hl(x, y, w, h + 4, 12) + '<g class="own"><path d="M' + x + ',' + (y + 8) + ' a8,8 0 0 1 8,-8 H' + (x + w - 8) + ' a8,8 0 0 1 8,8 V' + (y + h) + ' ' + z + 'Z" fill="#fff" stroke="#B9C6DC" stroke-width="1.6" stroke-linejoin="round" filter="url(#lift)"/><path d="M' + x + ',' + (y + 38) + ' V' + (y + 8) + ' a8,8 0 0 1 8,-8 H' + (x + w - 8) + ' a8,8 0 0 1 8,8 V' + (y + 38) + ' Z" fill="#E4EBF6"/></g>' + k.known('log', x + 22, y + 19, 26) + tx(x + 42, y + 26.5, f.head || 'Its log', 21, INK, 650) + rows.map(function (_, i) { return '<path d="M' + (x + 14) + ',' + (y + 72 + i * 34) + ' H' + (x + w - 14) + '" stroke="#E8EDF5" stroke-width="1.4"/>'; }).join(''), KP(o));
    rows.forEach(function (r, i) { s += part('<rect class="hl" x="' + (x + 6) + '" y="' + (y + 43 + i * 34) + '" width="' + (w - 12) + '" height="30" rx="7"/><g class="own"><circle cx="' + (x + 20) + '" cy="' + (y + 58 + i * 34) + '" r="4.500" fill="' + (f.c || '#2C86B8') + '"/></g>' + mo(x + 34, y + 65 + i * 34, r[0]), KP(Object.assign({}, no(o), r[1]))); });
    return s;
  };
  LG.unitH = function (n) { return 96 + 14 + LG.logH(n) + 6; };
  LG.unit = function (id, x, y, w, v, n, rows, o, f) {
    f = f || {}; var tie = part('<g class="own"><path d="M' + (x + 34) + ',' + (y + 92) + ' v26 M' + (x + w - 34) + ',' + (y + 92) + ' v26" stroke="#7E8CA6" stroke-width="7" stroke-linecap="round"/></g>', KP(no(f.lo || o)));
    return '<g id="' + id + '">' + tie + LG.app(x, y, w, 96, v, f.dead ? Object.assign({}, o, { off: (f.dead.on + (f.dead.wait || '')) }) : o, f) + (f.dead ? LG.app(x, y, w, 96, v, f.dead, { dead: 1, fs: f.fs }) : '') + LG.log(x, y + 110, w, n, rows, f.lo || o, { c: LG.VER[v], head: f.head }) + '</g>';
  };
  LG.here = function (id) { k.fly(id, false, [[0, [0, 0], 1]]); };
  LG.gone = function (id, mv, at, d) { d = d || [0, -40]; if (!mv) { k.fly(id, false, [[0, d, 0]]); return; } k.fly(id, mv, [[0, [0, 0], 1], [at, [0, 0], 1, E], [at + 620, d, 0]]); };
  LG.hole = function (x, y, w, h, lines, o, f) { var g = f && f.c === 'grey', m = y + h / 2 - (lines.length - 1) * 16 + 8; return part(hl(x, y, w, h, 16) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (g ? '#F6F8FC' : '#FBEEEA') + '" stroke="' + (g ? '#A9B9D6' : '#C4573F') + '" stroke-width="2.200" stroke-dasharray="9 8"/>' + lines.map(function (q, i) { return tx(x + w / 2, m + i * 32, q, 22, g ? MUT : '#8E3A26', i ? 560 : 650, 'middle'); }).join('') + '</g>', KP(o)); };

  LG.line = function (id, s, c) { var w = s.length * 12 + 44; return part('<g id="' + id + '" opacity="0"><g class="own"><rect x="' + -w / 2 + '" y="-19" width="' + w + '" height="38" rx="10" fill="#fff" stroke="' + (c || LG.VER['1.4']) + '" stroke-width="2.800"/><circle cx="' + (-w / 2 + 18) + '" cy="0" r="5.500" fill="' + (c || LG.VER['1.4']) + '"/></g>' + mo(-w / 2 + 32, 7, s) + '</g>', { on: 0, cls: 'keep' }); };

  LG.docH = function (n, head) { return (head ? 46 : 12) + n * 34 + 12; };
  LG.doc = function (x, y, w, rows, o, f) {
    f = f || {}; var h = LG.docH(rows.length, f.head), y0 = y + (f.head ? 46 : 12), nx = f.nx || Math.max.apply(null, rows.map(function (r) { return r[0].length; })) * 12 + 38;
    var s = part(hl(x, y, w, h, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11"/><g class="own"><path d="M' + (x + 1) + ',' + (y + 12) + ' v' + (h - 24) + '" stroke="' + (f.c || LG.VER['1.4']) + '" stroke-width="5" stroke-linecap="round"/></g>' + (f.head ? tx(x + 20, y + 32, f.head, 22, INK, 650) : ''), KP(o));
    rows.forEach(function (r, i) { s += part('<rect class="hl" x="' + (x + 9) + '" y="' + (y0 + 2 + i * 34) + '" width="' + (w - 16) + '" height="32" rx="7"/>' + mo(x + 20, y0 + 25 + i * 34, r[0], 20, '#35609F') + mo(x + nx, y0 + 25 + i * 34, r[1]), KP(Object.assign({}, no(o), r[2]))); });
    return s;
  };

  LG.json = function (x, y, F, o, f) {
    f = f || {}; var z = f.z || 20, h = f.h || 56, u = z * .6, X = [], W = [], cx = x + 34, s = '', brace = function (bx, c) { return part('<rect class="hl" x="' + (bx - 13) + '" y="' + (y - h / 2 - 2) + '" width="26" height="' + (h + 4) + '" rx="8"/>' + mo(bx, y + z * .55, c, z * 1.6, INK, 'middle'), KP(Object.assign({}, no(o), { now: f.brace || [] }))); };
    F.forEach(function (q) { var a = '"' + q[0] + '": ', b = String(q[1]), w = (a.length + b.length) * u + 24; X.push(cx); W.push(w);
      s += part(hl(cx, y - h / 2, w, h, 16) + '<g class="own"><rect x="' + cx + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (q[2] || '#E9F0FB') + '" stroke="#8DA3C4" stroke-width="1.600"/></g>' + mo(cx + 12, y + z * .35, a, z, '#35609F') + mo(cx + 12 + a.length * u, y + z * .35, esc(b), z), KP(Object.assign({}, no(o), q[3]))); cx += w + 14; });
    s = brace(x + 12, '{') + s + brace(cx + 6, '}'); return { s: s, x: X, w: W, W: cx + 20 - x };
  };

  LG.panel = function (sign, name, x, y, w, h, o, f) { f = f || {}; var c = k.known.colour(sign); return part(hl(x, y, w, h, 22) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="17" fill="' + (f.fill || '#F1F7F9') + '" stroke="' + c + '" stroke-width="2.600"/></g>' + k.known(sign, x + 32, y + 30, 38) + tx(x + 60, y + 38, name, 24, INK, 650) + (f.note ? tx(x + w - 18, y + 37, f.note, 21, MUT, 560, 'end') : ''), KP(o)); };
  LG.bit = function (x, y, w, h, o, f) { return LG.panel('fluent-bit', 'Fluent Bit', x, y, w, h, o, f); };
  LG.store = function (x, y, w, h, o, f) { return LG.panel('elasticsearch', 'Elasticsearch', x, y, w, h, o, f); };

  var WY = {};
  LG.way = function (id, x, y, w, stops, o) {
    var n = stops.length, g = w / n, X = stops.map(function (_, i) { return x + g * (i + .5); }); WY[id] = X;
    return part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="84" rx="14"/><g class="own"><path d="M' + X[0] + ',' + (y + 26) + ' H' + X[n - 1] + '" stroke="#C6D3E8" stroke-width="7" stroke-linecap="round"/>' + X.map(function (q) { return '<circle cx="' + q + '" cy="' + (y + 26) + '" r="10" fill="#fff" stroke="#8DA3C4" stroke-width="3"/>'; }).join('') + '</g>' + stops.map(function (q, i) { return tx(X[i], y + 68, q, 21, INK, 600, 'middle'); }).join(''), KP(o)) + part('<g id="' + id + '" class="own"><circle cx="0" cy="' + (y + 26) + '" r="14" fill="#fff"/><circle cx="0" cy="' + (y + 26) + '" r="10.500" fill="#2F6FD8"/></g>', KP(no(o)));
  };
  LG.wayTo = function (id, mv, from, keys) { var X = WY[id], at = from, K = [[0, [X[from], 0], 1]]; (keys || []).forEach(function (q) { K.push([q[0], [X[at], 0], 1, E], [q[0] + (q[2] || 700), [X[q[1]], 0], 1]); at = q[1]; }); if (!mv) K = [[0, [X[at], 0], 1]]; k.fly(id, mv, K); };

  LG.drawer = function (id, x, y, w, h, day, cards, o, f) {
    f = f || {}; var n = cards.length, g = (w - 60) / Math.max(1, n), s = '<g id="' + id + '">', c = '#1B6F86';
    s += part('<g class="own"><rect x="' + (x + 8) + '" y="' + (y - 10) + '" width="' + (w - 16) + '" height="24" rx="6" fill="#53707D"/></g>', KP(no(o)));
    cards.forEach(function (q, i) { var cw = Math.min(74, g - 10), cx = x + 30 + g * (i + .5) - cw / 2; s += part(hl(cx, y - 52, cw, 60, 8) + '<g class="own"><rect x="' + cx + '" y="' + (y - 52) + '" width="' + cw + '" height="70" rx="6" fill="#fff" stroke="#8DA3C4" stroke-width="1.800"/><path d="M' + (cx + 10) + ',' + (y - 38) + ' h' + (cw - 20) + ' m' + (20 - cw) + ',12 h' + (cw - 32) + ' m' + (32 - cw) + ',12 h' + (cw - 24) + '" stroke="#A9BEE0" stroke-width="4" stroke-linecap="round"/></g>', KP(Object.assign({}, no(o), q))); });
    s += part(hl(x, y, w, h, 16) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11" fill="' + k.grad(['#E3EFF3', '#BFD8E0']) + '" stroke="' + c + '" stroke-width="2.200"/><rect x="' + (x + w / 2 - 44) + '" y="' + (y + h - 34) + '" width="88" height="14" rx="7" fill="#7FA3AF" stroke="' + c + '" stroke-width="1.600"/></g>', KP(o));
    if (day) { var pw = day.length * 12 + 28; s += part('<g class="own"><rect x="' + (x + w / 2 - pw / 2) + '" y="' + (y + 20) + '" width="' + pw + '" height="42" rx="7" fill="#fff" stroke="#8FB2BD" stroke-width="1.600"/></g>' + mo(x + w / 2, y + 48, day, 20, INK, 'middle'), KP(Object.assign({}, no(o), f.name))); }
    return s + '</g>';
  };

  // ---- Kibana
  var D = { fr: '#D3DAE6', bar: '#0B1628', f: '#35609F', s: '#A6336B' };
  LG.kql = function (s) { return esc(s).replace(/("[^"]*")/g, '<tspan fill="' + D.s + '">$1</tspan>').replace(/\b(order|event)(:)/g, '<tspan fill="' + D.f + '">$1</tspan>$2'); };
  LG.field = function (x, y, w, f) { var a = x + 16 + 292, b = x + w - 16 - (f && f.time === 0 ? 0 : 196); return [a, y + 60, b - a]; };
  LG.kibana = function (x, y, w, h, o, f) {
    f = f || {}; var q = LG.field(x, y, w, f), box = function (a, b, c, d) { return '<rect x="' + a + '" y="' + b + '" width="' + c + '" height="' + d + '" rx="8" fill="#fff" stroke="#C3CDDD" stroke-width="1.600"/>'; };
    var s = part(hl(x, y, w, h, 20) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="' + D.fr + '" stroke-width="1.600" filter="url(#lift)"/><path d="M' + x + ',' + (y + 46) + ' V' + (y + 14) + ' a14,14 0 0 1 14,-14 H' + (x + w - 14) + ' a14,14 0 0 1 14,14 V' + (y + 46) + ' Z" fill="' + D.bar + '"/>' + tx(x + 56, y + 31, 'Kibana', 23, '#fff', 650) + '<rect x="' + (x + 146) + '" y="' + (y + 8) + '" width="112" height="30" rx="7" fill="#24344F"/>' + tx(x + 202, y + 30, 'Discover', 21, '#fff', 560, 'middle') + '</g>' + k.known('kibana', x + 30, y + 23, 30), KP(o));
    if (f.free) return s;
    s += part('<g class="own">' + box(x + 16, y + 60, 280, 42) + box(q[0], q[1], q[2], 42) + '<circle cx="' + (q[0] + 20) + '" cy="' + (q[1] + 19) + '" r="7" fill="none" stroke="#5B6B87" stroke-width="2.400"/><path d="M' + (q[0] + 25) + ',' + (q[1] + 24) + ' l6,6" stroke="#5B6B87" stroke-width="2.600" stroke-linecap="round"/>' + tx(x + 28, y + 88, 'Data view', 20, MUT) + '</g>' + (f.time === 0 ? '' : '<g class="own">' + box(x + w - 204, y + 60, 188, 42) + tx(x + w - 110, y + 88, 'Last 15 minutes', 21, INK, 560, 'middle') + '</g>'), KP(no(f.search || o)));
    if (f.view !== 0) s += part('<rect class="hl" x="' + (x + 120) + '" y="' + (y + 64) + '" width="172" height="34" rx="6"/>' + mo(x + 124, y + 88, f.view || 'tickets-logs-*', 20), KP(Object.assign({}, no(f.search || o), f.vo)));
    return s;
  };
  LG.type = function (id, x, y, html, n, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 17) + '" width="' + (n * 12 + 14) + '" height="34" rx="6"/><clipPath id="' + id + 'c"><rect class="own" id="' + id + '" x="' + x + '" y="' + (y - 18) + '" width="' + (12 * n + 4) + '" height="36"/></clipPath><g clip-path="url(#' + id + 'c)">' + mo(x, y + 7, html, 20) + '</g><rect class="own" id="' + id + 'k" x="' + (x + 1) + '" y="' + (y - 13) + '" width="3" height="26" fill="#2F6FD8" opacity="0"/>', KP(o)); };
  LG.typeGo = function (id, mv, n, at, ms) { var W = 12 * n, st = 'steps(' + n + ',end)', end = at + n * ms; if (!mv || at === undefined) { k.fly(id, false, [[0, [0, 0], 1]]); k.fly(id + 'k', false, [[0, [W, 0], 0]]); return; } k.fly(id, mv, [[0, [-W - 4, 0], 1], [at, [-W, 0], 1, st], [end, [0, 0], 1]]); k.fly(id + 'k', mv, [[0, [0, 0], 1], [at, [0, 0], 1, st], [end, [W, 0], 1], [end + 400, [W, 0], 1], [end + 430, [W, 0], 0]]); };
  LG.hits = function (x, y, n, o) { return part('<g class="own">' + tx(x, y, 'Documents (' + n + ')', 22, '#1D5BBF', 650) + '<path d="M' + x + ',' + (y + 11) + ' h' + k.tw2('Documents (' + n + ')', 22, 650) + '" stroke="#1D5BBF" stroke-width="3"/></g>', KP(o)); };
  LG.heads = function (x, y, w, xs, names, o) { return part(names.map(function (q, i) { return tx(xs[i], y, q, 21, INK, 650); }).join('') + '<g class="own"><path d="M' + x + ',' + (y + 13) + ' h' + w + '" stroke="' + D.fr + '" stroke-width="1.600"/></g>', KP(o)); };
  LG.row = function (x, y, w, xs, cells, o, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + x + '" y="' + (y + 2) + '" width="' + w + '" height="40" rx="8"/>' + cells.map(function (q, i) { return mo(xs[i], y + 29, [].concat(q)[0], 20, [].concat(q)[1]); }).join('') + '<g class="own"><path d="M' + x + ',' + (y + 44) + ' h' + w + '" stroke="#E6EBF3" stroke-width="1.400"/></g>', KP(o)); };
})();
