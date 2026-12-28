/* What only this film has (all of it is k.n70, here H): the shelf with three logs and a lamp over each one, the small program that opens a log (never the model), the 20 and 40 places of the database, small cards that one can count,
   the thread from a quote to its real line, the switch with the hand of a person, and the rally car. The app and the model come from llm.js and ai.js, the drum from table.js.
   Colours: the shop blue, the report script sand, the model violet, the program assistant.py teal. */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, P = PRO, K = P.K, Q = P.Q, M = k.llm, H = k.n70 = {}, r1 = function (v) { return Math.round(v * 10) / 10; };
  H.SAND = '#B98A4C'; H.SHOP = '#3F74C4'; H.FREE = '#D5E0F0'; H.KEEP = '#5F6F8C'; H.TEAL = '#2A8280'; H.BAD = '#B4553F'; H.GOOD = '#3F8F5F'; H.WARN = '#A87B1E';
  var W = 'fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"';
  k.known.add('report-py', 'report.py', '#A8783C', '<g ' + W + '><path d="M-7,6.500 h14 M-6,6 v-10 h3 v10 M-3,6 v-12 h3 v12 M2,5.600 l2.600,-9.600 2.800,.8 -2.600,9.400"/></g>');
  k.known.add('fetch-py', 'assistant.py', '#2A8280', '<g ' + W + '><path d="M-7,1.500 v5 h14 v-5 M0,-7 v8.500 M-3.600,-2 l3.600,3.600 3.600,-3.600"/></g>');
  k.known.add('eye70', 'Looks', '#3F74C4', '<g ' + W + '><path d="M-8,0 q8,-9.600 16,0 q-8,9.600 -16,0 z"/><circle r="2.600"/></g>');
  var HAND = 'M6,14 V4 a2,2 0 0 1 4,0 V9 a2,2 0 0 1 4,0 V10 a2,2 0 0 1 4,0 V11 a2,2 0 0 1 4,0 v3 a8,8 0 0 1 -8,8 h-2 c-2.800,0 -4.500,-.860 -5.990,-2.340 l-3.600,-3.600 a2,2 0 0 1 2.830,-2.820 L6,14 z';
  k.known.add('hand70', 'Changes', '#B4553F', '<g transform="scale(.76) translate(-12 -12)"><path d="' + HAND + '" fill="none" stroke="#fff" stroke-width="2.200" stroke-linejoin="round"/></g>');

  // lines of a terminal: rows = [[text, options, bad], ...]
  H.term = function (x, y, w, rows, op, f) { f = f || {}; var p = f.p || 32, h = f.h || 56 + rows.length * p, s = t.term(x, y, w, h, f.title || 'Terminal', op); rows.forEach(function (r, i) { if (r) s += t.cmd(x + 12, y + 66 + i * p, w - 24, r[0], r[1], r[2]); }); return s; };
  // a file or a log in the dark window: no word of a shell at the right
  H.file = function (x, y, w, h, title, op) { k.shell = ''; var r = t.term(x, y, w, h, title, op); k.shell = 'zsh'; return r; };
  // the word of the program about a quote: 'ok' green, 'warn' yellow, 'bad' red. (x, y) = its upper left corner, 48 high
  H.stamp = function (x, y, w, s, kind, op) { var c = { ok: ['#E3F1E8', '#3F8F5F', M.GOOD], warn: ['#FBF1D2', '#A87B1E', '#6E4E12'], bad: ['#F8E5DF', '#B4553F', M.BAD] }[kind]; return part(hl(x, y, w, 48, 12) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="48" rx="12" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.600"/>' + M.mid(x + w / 2, y + 32, s, 22, 750, c[2]), KP(op)); };
  H.R = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }; H.G = function (s) { return '<tspan fill="#6FD38F">' + s + '</tspan>'; }; H.Y = function (s) { return '<tspan fill="#EBCB74">' + s + '</tspan>'; }; H.D = function (s) { return '<tspan fill="#9FA9B8">' + s + '</tspan>'; };
  var hl = H.hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r + 6) + '"/>'; };
  // a frame of a colour around some words: 'ok' | 'bad' | 'warn' | 'look'
  H.mark = function (x, y, w, h, kind, op) { var c = { ok: H.GOOD, bad: H.BAD, warn: H.WARN, look: '#2F6FD8' }[kind]; return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="' + c + '" fill-opacity=".14" stroke="' + c + '" stroke-width="2.800"/>', KP(Object.assign({ now: [] }, op))); };

  // ---- small cards for 20 or 60 runs. list = the indexes that are drawn (from 0), kind: '' | ok | bad | sand | grey | blue | warn
  var CK = { '': ['#fff', '#B9C6DE'], ok: ['#5FA37C', '#3F8F5F'], bad: ['#D58B76', '#B4553F'], sand: ['#E9CFA3', '#B98A4C'], grey: ['#DDE3EC', '#AAB6C9'], blue: ['#8FB0E4', '#3F74C4'], warn: ['#EBCB74', '#A87B1E'] };
  H.seq = function (a, b) { var r = [], i; for (i = a; i <= b; i++) r.push(i); return r; };
  H.at = function (x, y, cols, cw, ch, g, i) { return [x + i % cols * (cw + g), y + Math.floor(i / cols) * (ch + g)]; };
  H.cards = function (x, y, cols, cw, ch, g, list, kind, op, f) {
    var c = CK[kind || ''], s = ''; f = f || {}; list.forEach(function (i) { var q = H.at(x, y, cols, cw, ch, g, i), a = q[0] + cw / 2, b = q[1] + ch / 2, z = Math.min(cw, ch) * .2;
      s += '<rect x="' + r1(q[0]) + '" y="' + r1(q[1]) + '" width="' + cw + '" height="' + ch + '" rx="6" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.600"/>' + (kind === 'ok' && !f.plain ? '<path d="M' + r1(a - z) + ',' + r1(b) + ' l' + r1(z * .8) + ',' + r1(z * .8) + ' l' + r1(z * 1.3) + ',' + r1(-z * 1.6) + '" fill="none" stroke="#fff" stroke-width="' + r1(Math.max(2.2, z * .36)) + '" stroke-linecap="round" stroke-linejoin="round"/>' : kind === 'bad' && !f.plain ? '<path d="M' + r1(a - z * .8) + ',' + r1(b - z * .8) + ' l' + r1(z * 1.6) + ',' + r1(z * 1.6) + ' m0,' + r1(-z * 1.6) + ' l' + r1(-z * 1.6) + ',' + r1(z * 1.6) + '" stroke="#fff" stroke-width="' + r1(Math.max(2.2, z * .36)) + '" stroke-linecap="round"/>' : ''); });
    return part('<g class="own">' + s + '</g>', KP(Object.assign({ now: [] }, op)));
  };
  // three small sheets in each card: open (white with lines) or closed (dark). open = [1, 0, 0]
  H.minis = function (x, y, cols, cw, ch, g, list, open, op) { var s = ''; list.forEach(function (i) { var q = H.at(x, y, cols, cw, ch, g, i), n = open.length, w = (cw - 10 - (n - 1) * 4) / n; s += '<rect x="' + r1(q[0]) + '" y="' + r1(q[1]) + '" width="' + cw + '" height="' + ch + '" rx="6" fill="#fff" stroke="#B9C6DE" stroke-width="1.600"/>' + open.map(function (v, j) { return '<rect x="' + r1(q[0] + 5 + j * (w + 4)) + '" y="' + r1(q[1] + 7) + '" width="' + r1(w) + '" height="' + (ch - 14) + '" rx="3" fill="' + (v ? '#F3C94F' : '#47546E') + '"/>'; }).join(''); }); return part('<g class="own">' + s + '</g>', KP(Object.assign({ now: [] }, op))); };

  // ---- the shelf: one place for each log, a lamp over it. Dark = nobody opened this log, light = the program opened it
  H.LOGS = ['shop.log', 'database.log', 'report.log'];
  var lamp = H.lamp = function (x, y, on, z) { z = z || 1; return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + z + ')"><path d="M0,-14 V-2" stroke="' + (on ? '#46536E' : '#9AA7BF') + '" stroke-width="3"/><path d="M-19,12 q2,-14 19,-14 q17,0 19,14 z" fill="' + (on ? '#46536E' : '#7F8CA6') + '"/><path d="M-9,12 a9,9 0 0 0 18,0 z" fill="' + (on ? '#F3C94F' : '#5B6780') + '" stroke="' + (on ? '#B98A1E' : '#46536E') + '" stroke-width="1.400"/></g>'; };
  var sheet = H.sheet = function (x, y, w, h, on, c) { var s = '', i, n = Math.floor((h - 14) / 12); for (i = 0; i < n; i++) s += '<path d="M' + r1(x + 9) + ',' + r1(y + 13 + i * 12) + ' h' + r1((w - 18) * [.9, .6, .8, .5][i % 4]) + '" stroke="' + (on ? c || '#8FA6CB' : '#6B7892') + '" stroke-width="4" stroke-linecap="round"/>'; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + (on ? '#fff' : '#58657F') + '" stroke="' + (on ? '#8DA3C4' : '#6B7892') + '" stroke-width="1.600"/>' + s; };
  // one place: 'h' = the name below the sheet (170 x 200), 'v' = the name at the right (360 x 104)
  H.cell = function (x, y, w, h, name, on, dir, op, f) {
    f = f || {}; var v = dir === 'v', lx = v ? x + (w < 300 ? 48 : 62) : x + w / 2, sw = v ? 62 : Math.min(84, w * .5), sh = v ? h - 46 : h - 100, sy = v ? y + 38 : y + 50, z = f.z || 20, s = hl(x, y, w, h, 10) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (on ? '#FFFFFF' : '#47546E') + '" stroke="' + (on ? '#8DA3C4' : '#36425C') + '" stroke-width="1.800"/>';
    if (on) s += '<path d="M' + (lx - 12) + ',' + (y + 26) + ' L' + (lx - sw / 2 - 14) + ',' + (sy + sh) + ' h' + (sw + 28) + ' L' + (lx + 12) + ',' + (y + 26) + ' z" fill="#FBF1D2"/>';
    s += sheet(lx - sw / 2, sy, sw, sh, on, f.c) + lamp(lx, y + 14, on, .95) + '</g>';
    s += v ? '<text class="mono" x="' + (x + (w < 300 ? 96 : 122)) + '" y="' + (y + h / 2 + 7) + '" style="font-size:' + z + 'px;fill:' + (on ? '#1F2A44' : '#E4EAF5') + '">' + name + '</text>' : '<text class="mono" x="' + (x + w / 2) + '" y="' + (y + h - 18) + '" text-anchor="middle" style="font-size:' + z + 'px;fill:' + (on ? '#1F2A44' : '#E4EAF5') + '">' + name + '</text>';
    return part(s, KP(op));
  };
  // the full shelf. H.shelf(x, y, w, h, 'h' | 'v', op, f): all dark. G.on(i, op): the lamp of log i goes on. f.logs: other names
  H.shelf = function (x, y, w, h, dir, op, f) {
    f = f || {}; var L = f.logs || H.LOGS, n = L.length, v = dir === 'v', g = 10, G = { x: x, y: y, w: w, h: h, at: [] }, cw = v ? w - 24 : (w - 24 - g * (n - 1)) / n, ch = v ? (h - 24 - g * (n - 1)) / n : h - 24, i;
    G.s = part(hl(x, y, w, h, 14) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#D9C3A2" stroke="#A98C62" stroke-width="1.800"/>', KP(op));
    for (i = 0; i < n; i++) { G.at.push([r1(x + 12 + (v ? 0 : i * (cw + g))), r1(y + 12 + (v ? i * (ch + g) : 0)), r1(cw), r1(ch)]); }
    G.at.forEach(function (q, j) { G.s += H.cell(q[0], q[1], q[2], q[3], L[j], 0, dir, f.ops ? f.ops[j] : Object.assign({}, op, { now: f.now && f.now[j] || [] })); });
    G.on = function (j, o2) { var q = G.at[j]; return H.cell(q[0], q[1], q[2], q[3], L[j], 1, dir, o2, { c: L[j] === 'report.log' ? '#C9A46C' : 0 }); };
    G.mid = function (j) { var q = G.at[j]; return [q[0] + q[2] / 2, q[1] + q[3] / 2]; };
    return G;
  };
  // the small program around the model: a machine with a dark head and its file name. The model is a violet box with no arms (k.ai.model)
  H.prog = function (x, y, w, h, op, f) { f = f || {}; return part(hl(x, y, w, h, 14) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#EDF6F5" stroke="#2A8280" stroke-width="2.400"/><path d="M' + x + ',' + (y + 48) + ' V' + (y + 14) + ' a14,14 0 0 1 14,-14 H' + (x + w - 14) + ' a14,14 0 0 1 14,14 V' + (y + 48) + ' Z" fill="#1F6665"/></g>' + k.known('fetch-py', x + 28, y + 24, 32) + '<text class="mono own" x="' + (x + 52) + '" y="' + (y + 31) + '" style="font-size:20px;fill:#fff">' + (f.name || 'assistant.py') + '</text>', KP(op)); };
  // a tool of the model as a small card: an eye (it looks) or a hand (it changes)
  H.tool = function (x, y, w, name, op, bad) { return part(hl(x, y, w, 50, 11) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="50" rx="11" fill="' + (bad ? '#FBEBE6' : '#fff') + '" stroke="' + (bad ? '#B4553F' : '#8FB0E4') + '" stroke-width="1.800"/>' + k.known(bad ? 'hand70' : 'eye70', x + 28, y + 25, 34) + M.mono(x + 54, y + 32, name), KP(op)); };
  // a file name on a card, 46 high
  H.name = function (id, x, y, w, s, op, kind) { var c = { ok: ['#E3F1E8', '#7FB08F'], dark: ['#47546E', '#36425C'], warn: ['#FBF1D2', '#C99A2E'] }[kind] || ['#fff', '#8DA3C4']; return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + hl(x, y, w, 46, 10) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="10" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/>' + H.mm(x + w / 2, y + 30, s, 20, 600, kind === 'dark' ? '#E4EAF5' : 0) + '</g>', KP(op)); };
  // a slip with code text that goes between them. (x, y) = its left middle
  H.slip = function (id, x, y, s, op, c) { var w = s.length * 12 + 24; return part('<g id="' + id + '"><rect class="own" x="' + x + '" y="' + (y - 20) + '" width="' + w + '" height="40" rx="9" fill="' + (c || '#F1EEFA') + '" stroke="' + (c ? '#8DA3C4' : '#9C8CC8') + '" stroke-width="2"/>' + M.mono(x + 12, y + 7, s) + '</g>', KP(Object.assign({ now: [] }, op))); };
  H.mm = function (x, y, s, z, w, c) { return '<text class="mono" xml:space="preserve" text-anchor="middle" x="' + x + '" y="' + y + '" style="font-size:' + (z || 20) + 'px;font-weight:' + (w || 500) + ';fill:' + (c || '#1F2A44') + '">' + s + '</text>'; };

  // ---- the places of the database: n squares, the last five with a lock. H.places(x, y, cols, pitch, n, op), H.fill(..., from, to, colour, op)
  H.places = function (x, y, cols, p, n, op) { return k.grid(x, y, cols, n, p, H.FREE, op); };
  H.taken = function (x, y, cols, p, n, list, op, c) { return k.grid(x, y, cols, n, p, c || H.SAND, op, { pick: list }); };
  H.locks = function (x, y, cols, p, list, op, c) { return part('<g class="own">' + list.map(function (i) { var cx = x + i % cols * p + (p - 5) / 2, cy = y + Math.floor(i / cols) * p + (p - 5) / 2, z = p / 46; return '<rect x="' + (cx - (p - 5) / 2) + '" y="' + (cy - (p - 5) / 2) + '" width="' + (p - 5) + '" height="' + (p - 5) + '" rx="4" fill="' + (c || H.KEEP) + '"/><path d="M' + r1(cx - 6 * z) + ',' + r1(cy - 1) + ' v' + r1(-4 * z) + ' a' + r1(6 * z) + ',' + r1(6 * z) + ' 0 0 1 ' + r1(12 * z) + ',0 v' + r1(4 * z) + '" fill="none" stroke="#fff" stroke-width="' + r1(2.6 * z) + '"/><rect x="' + r1(cx - 9 * z) + '" y="' + r1(cy - 2 * z) + '" width="' + r1(18 * z) + '" height="' + r1(13 * z) + '" rx="3" fill="#fff"/>'; }).join('') + '</g>', KP(Object.assign({ now: [] }, op))); };

  // ---- the thread from a quote to its line. kind 'ok' | 'warn' | 'air' (it hangs in the air and ends at nothing)
  H.thread = function (x1, y1, x2, y2, kind, op) { var c = { ok: H.GOOD, warn: H.WARN, air: H.BAD }[kind] || '#2F6FD8', d = 'M' + x1 + ',' + y1 + ' C' + (x1 + x2) / 2 + ',' + y1 + ' ' + (x1 + x2) / 2 + ',' + y2 + ' ' + x2 + ',' + y2; return part('<g class="own"><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="4" stroke-linecap="round"' + (kind === 'air' ? ' stroke-dasharray="3 11"' : '') + '/><circle cx="' + x1 + '" cy="' + y1 + '" r="6.500" fill="' + c + '"/>' + (kind === 'air' ? '' : '<circle cx="' + x2 + '" cy="' + y2 + '" r="6.500" fill="' + c + '"/>') + '</g>', KP(Object.assign({ now: [] }, op))); };

  // ---- the decision: a switch, and the hand of a person on it. (x, y) = the middle of its button, z = 1: 110 wide
  H.sw = function (x, y, z, on, op, c) { c = c || H.BAD; return part('<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><rect x="-55" y="-55" width="110" height="110" rx="18" fill="#F4F7FC" stroke="#8DA3C4" stroke-width="2.400"/><circle r="38" fill="#fff" stroke="#B9C6DE" stroke-width="2"/><circle r="' + (on ? 28 : 31) + '" fill="' + c + '"/><rect x="-10" y="-10" width="20" height="20" rx="3" fill="#fff"/></g>', KP(op)); };
  H.hand = function (id, x, y, z, op) { return part('<g id="' + id + '"><g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ') translate(-8 -3)"><path d="M9,20 h11 v9 h-11 z" fill="#6F8F6B" stroke="#24345A" stroke-width=".8"/><path d="' + HAND + '" fill="#F0CDB2" stroke="#24345A" stroke-width=".9" stroke-linejoin="round"/><path d="M10,9.500 v3 M14,10.500 v2.500 M18,11.500 v2" stroke="#24345A" stroke-width=".8" stroke-linecap="round"/></g></g>', KP(Object.assign({ now: [] }, op))); };
  H.sam = function (x, y, z, op, f) { return part('<g class="obj">' + k.ink.portrait(x, y, z, 'Sam', 1, f || {}) + '</g>', KP(op)); };

  // ---- the rally car: open at the top, so that one sees the driver (far side) and the reader of the map (near side). u goes right and down, v right and up
  var ln = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }, pq = function (x, y, a) { return 'M' + a.map(function (q) { var p = Q(x, y, q[0], q[1], q[2] || 0); return r1(p[0]) + ',' + r1(p[1]); }).join(' L'); };
  var BL = { t: '#8FAFDC', l: '#5F87C2', r: '#476CA6' }, IN = { t: '#5A6884', l: '#46536E', r: '#36425C' }, SEAT = { t: '#C9D2E0', l: '#A9B2C4', r: '#8792A8' };
  K.RallyCar = function (x, y, o) {
    o = o || {}; var s = P.shadow(x, y, -66, 72, -27, 27), seat = function (v) { return P.box(x, y, -22, -2, v - 9, v + 9, 13, 19, SEAT) + P.box(x, y, -26, -21, v - 9, v + 9, 15, 46, SEAT); };
    var who = function (u, v, f) { var p = Q(x, y, u, v); return '<g transform="translate(' + r1(p[0]) + ' ' + r1(p[1] + 8) + ') scale(.84)">' + K.Figure(0, 0, Object.assign({ sit: 2 }, f)) + '</g>'; }, p, w = function (u) { var q = Q(x, y, u, -27, 10); return P.wheel(q[0], q[1], 12.5, { arch: 1 }); };
    s += P.box(x, y, -64, 70, -25, 25, 8, 14, IN) + P.box(x, y, -64, 70, 21, 26, 12, 30, BL) + P.box(x, y, -64, -34, -25, 25, 12, 32, BL);
    s += ln(pq(x, y, [[-31, 22, 30], [-31, 22, 62], [-31, -22, 62]]), '#46536E', 3.4);
    s += seat(12) + who(-11, 12, o.driver || k.CAST.Sam);
    p = Q(x, y, 8, 12, 33); s += '<ellipse cx="' + r1(p[0]) + '" cy="' + r1(p[1]) + '" rx="5.500" ry="9" fill="none" stroke="#24345A" stroke-width="2.600"/>';
    s += seat(-12) + who(-11, -12, o.reader || k.CAST.Zoe);
    // the open book with the map on the knees of the reader
    s += '<path d="' + pq(x, y, [[2, -21, 27], [2, -4, 27], [14, -4, 34], [14, -21, 34]]) + ' Z" fill="#F1F5E2" stroke="#7E8C5C" stroke-width="1.200"/>' + ln(pq(x, y, [[4, -16, 28], [8, -12, 30.5], [12, -7, 33]]), '#D0785F', 1.800) + ln(pq(x, y, [[2, -12.5, 27], [14, -12.5, 34]]), '#A9B48A', 1);
    // windscreen, hood, the side near us
    s += '<path d="' + pq(x, y, [[26, -23, 30], [26, 23, 30], [17, 21, 53], [17, -21, 53]]) + ' Z" fill="#CFE0F4" fill-opacity=".45" stroke="#476CA6" stroke-width="2.200" stroke-linejoin="round"/>';
    s += P.box(x, y, 26, 70, -25, 25, 12, 30, BL) + P.box(x, y, -64, 27, -27, -23, 12, 27, BL) + ln(pq(x, y, [[-34, -23, 30], [-31, -22, 62], [-31, 22, 62]]), '#46536E', 3.4) + ln(pq(x, y, [[-31, -22, 62], [17, -21, 53]]), '#46536E', 3);
    s += '<g transform="' + P.onU(x, y, -27, 27) + '"><rect x="-22" y="2" width="22" height="11" rx="2" fill="#fff"/><text x="-11" y="11" text-anchor="middle" style="font-size:10px;font-weight:800;fill:#24345A">24</text></g><g transform="' + P.onV(x, y, 70, 30) + '"><rect x="-22" y="4" width="9" height="6" rx="2.500" fill="#FFF7DF"/><rect x="13" y="4" width="9" height="6" rx="2.500" fill="#FFF7DF"/><rect x="-9" y="5" width="18" height="5" rx="2" fill="#36425C"/></g>';
    s += '<path d="' + pq(x, y, [[34, 5, 30.4], [66, 5, 30.4], [66, -5, 30.4], [34, -5, 30.4]]) + ' Z" fill="#fff" fill-opacity=".85"/>' + w(-45) + w(48);
    return s;
  };
  // the road of the rally, with a sharp turn to the left (left = up and to the right). (x, y) = the zero point of the plate: u from -112 to 136, v from -62 to 78
  K.RallyRoad = function (x, y) {
    var G = { t: '#CBDAC2', l: '#A9BDA0', r: '#93AB90' }, s = P.shadow(x, y, -112, 136, -62, 78) + P.box(x, y, -112, 136, -62, 78, -9, 0, G);
    s += '<path d="' + pq(x, y, [[-112, -34], [104, -34], [118, -30], [124, -18], [124, 78], [66, 78], [66, 30], [60, 24], [-112, 24]]) + ' Z" fill="#97A3B8" stroke="#7F8CA6" stroke-width="1"/>' + '<path d="' + pq(x, y, [[-110, -5], [84, -5], [93, -1], [95, 8], [95, 76]]) + '" fill="none" stroke="#fff" stroke-width="2.200" stroke-dasharray="12 10"/>'; return s;
  };
  K.RallyTree = function (x, y) { return '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="17" ry="8" fill="#6E8568" fill-opacity=".35"/><rect x="' + (x - 2.6) + '" y="' + (y - 14) + '" width="5.200" height="15" rx="2" fill="#A07A56"/>' + [[0, 20, 34], [-14, 17, 28], [-27, 13, 22]].map(function (q) { return '<path d="M' + x + ',' + (y + q[0] - 8 - q[2]) + ' L' + (x + q[1]) + ',' + (y + q[0] - 9) + ' Q' + x + ',' + (y + q[0] - 1) + ' ' + (x - q[1]) + ',' + (y + q[0] - 9) + ' Z" fill="' + k.grad(['#93B08B', '#6B8A66']) + '" stroke="#5B7657" stroke-width="1"/>'; }).join(''); };

  // the book with the map, open, straight from the front: two pages, each 1/2 of w. f.gone: the right page is torn out
  H.book = function (x, y, w, h, op, f) {
    f = f || {}; var m = x + w / 2, c = '#D0785F', s = hl(x, y, w, h, 12) + '<g class="own"><rect x="' + (x - 5) + '" y="' + (y - 4) + '" width="' + (w + 10) + '" height="' + (h + 9) + '" rx="12" fill="#7A5A3C"/><rect x="' + x + '" y="' + y + '" width="' + (w / 2) + '" height="' + h + '" rx="6" fill="#F3F7E6" stroke="#C5CFA8" stroke-width="1.400"/>', i;
    for (i = 1; i < 4; i++) s += '<path d="M' + x + ',' + (y + h * i / 4) + ' h' + w / 2 + ' M' + (x + w * i / 8) + ',' + y + ' v' + h + '" stroke="#DCE4C6" stroke-width="1.400"/>';
    s += '<path d="M' + (x + w * .1) + ',' + (y + h * .16) + ' q' + w * .08 + ',' + -h * .06 + ' ' + w * .12 + ',' + h * .05 + ' t' + -w * .05 + ',' + h * .1 + ' t' + -w * .07 + ',' + -h * .15 + '" fill="#D3E2C2"/>';
    if (!f.gone) { s += '<rect x="' + m + '" y="' + y + '" width="' + w / 2 + '" height="' + h + '" rx="6" fill="#F3F7E6" stroke="#C5CFA8" stroke-width="1.400"/>'; for (i = 1; i < 4; i++) s += '<path d="M' + m + ',' + (y + h * i / 4) + ' h' + w / 2 + ' M' + (m + w * i / 8) + ',' + y + ' v' + h + '" stroke="#DCE4C6" stroke-width="1.400"/>'; s += '<path d="M' + (m + 2) + ',' + (y + h * .4) + ' h' + w * .16 + ' q14,0 14,14 V' + (y + h * .7) + ' q0,14 14,14 H' + (x + w - 8) + '" fill="none" stroke="' + c + '" stroke-width="8" stroke-linecap="round"/>'; }
    else s += '<rect x="' + (m + 4) + '" y="' + (y + 6) + '" width="' + (w / 2 - 12) + '" height="' + (h - 12) + '" rx="6" fill="#EFE7DC"/>' + ' <path d="M' + m + ',' + y + ' l9,' + h * .1 + ' l-6,' + h * .1 + ' l8,' + h * .15 + ' l-7,' + h * .15 + ' l8,' + h * .2 + ' l-7,' + h * .15 + ' l5,' + h * .15 + ' h-10 z" fill="#F3F7E6" stroke="#C5CFA8" stroke-width="1.400"/>';
    s += '<path d="M' + (x + w * .36) + ',' + (y + h - 8) + ' V' + (y + h * .46) + ' q0,-14 -14,-14 H' + (x + w * .12) + ' q-14,0 -14,-14 V' + (y + 8) + '" fill="none" stroke="' + c + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M' + m + ',' + y + ' v' + h + '" stroke="#B9A98F" stroke-width="2"/></g>';
    return part(s, KP(op));
  };
  H.bookTurn = function (x, y, w, h) { return [x + w * .36, y + h * .43]; };

  // a water tap on the wall, straight from the front: open = red water runs out. (x, y) = the end of its mouth
  H.tap = function (x, y, z, open) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-52,-46 h34 q18,0 18,18 v18 h-14 v-14 q0,-6 -6,-6 h-32 z" fill="#C9D2E0" stroke="#24345A" stroke-width="2" stroke-linejoin="round"/><rect x="-60" y="-54" width="10" height="32" rx="2" fill="#8FA0BC" stroke="#24345A" stroke-width="2"/><path d="M-32,-46 v-12" stroke="#24345A" stroke-width="5"/><rect x="-50" y="-68" width="36" height="11" rx="5" fill="' + (open ? '#B24A31' : '#2F7D55') + '" stroke="#24345A" stroke-width="2"/>' + (open ? '<path d="M-12,-8 h10 l2,48 h-14 z" fill="#E58E78"/><path d="M-34,40 q26,-10 56,0 q10,9 -4,14 h-46 q-16,-5 -6,-14 z" fill="#E58E78"/>' : '') + '</g>'; };

  // twenty evenings as columns, three answers in each: 60 cells, for steps 26 and 28. i = the number of the answer from 0
  H.G60 = [47, 40, 7.7]; H.sixty = function (y, list, kind, op, f) { return H.cards(96, y, 20, H.G60[0], H.G60[1], H.G60[2], list, kind, op, f); };
  H.OK4 = [1, 2, 4, 5, 6, 7, 10, 14, 15, 16, 21, 23, 26, 27, 29, 30, 31, 34, 36, 44, 48, 49, 50, 51, 53, 54].map(function (q) { return q - 1; });      // the word test of qwen3.5:4b; 2 and 49 are wrong, and 5 and 23 only half right, when a person reads them
  H.OK9 = [1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 19, 22, 24, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56].map(function (q) { return q - 1; });
  H.not = function (list) { return H.seq(0, 59).filter(function (q) { return list.indexOf(q) < 0; }); };
})();
