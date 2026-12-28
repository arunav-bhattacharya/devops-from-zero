/* What only this film has: small helpers for its steps, the lockers of the pool, the room at home with the safe, and the layers of a container. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, draw = k.draw, text = k.text, KP = t.KP, B = t.B;
  // go for all sentences of a step: f(sentence, moving)
  k.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // the terminal of the upper left part, and its lines by their number. T = k.tt(x, y, w, h); T.l(row, '$ ...', o, bad); T.idle(off) = the prompt that waits, until the first command
  k.tt = function (x, y, w, h, title, o, step, d) { step = step || 31; d = d || 67; return { s: t.term(x, y, w, h, title || 'Terminal', Object.assign({ on: 0, now: [] }, o)), y: function (i) { return y + d + i * step; }, x: x + 12, w: w - 24, l: function (i, q, o, bad) { return t.cmd(x + 12, y + d + i * step, w - 24, q, Object.assign({ now: [] }, o), bad); }, idle: function (off) { return t.cmd(x + 12, y + d, w - 24, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', { on: 0, off: off, now: [] }); }, typ: function (id, i, q, o, at, ms) { return t.typ(id, x + 12, y + d + i * step, w - 24, q, Object.assign({ now: [] }, o), at, ms); } }; };
  k.gd = function (s) { return '<tspan fill="#8FD6A6">' + s + '</tspan>'; }; k.rd = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; };
  // a thing that goes from place to place on straight lines: keys = [[ms, [x, y], opacity, scale], ...]; the last one is its place when nothing moves
  k.go = function (id, mv, keys) { var E = 'cubic-bezier(.45,0,.2,1)', L = keys.map(function (q) { return [q[0], q[1], q[3] === undefined ? 1 : q[3], q[2] === undefined ? 1 : q[2], E]; }); k.morph(id, mv, mv ? L : [L[L.length - 1]]); };
  // a file in the style of k.file, but only its drawing
  k.fileD = function (x, y, name, icon) { var w = name.length * 12.1 + 62; return '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="10"/>' + k.known(icon || 'document', x + 26, y + 22, 28) + '<text class="mono" x="' + (x + 47) + '" y="' + (y + 29) + '" style="font-size:20px">' + name + '</text>'; };

  // ---- the pool and the home
  var CASE = { t: '#E3E9F1', l: '#B9C5D6', r: '#93A2BB' }, r = P.r;
  // six lockers, 92 wide and 78 high. open: [numbers of the open doors] (0 to 2 above, 3 to 5 below)
  K.D20Lockers = function (x, y, o) {
    o = o || {}; var U = 47, V = 13, H = 80, s = P.shadow(x, y, -U, U, -V, V) + P.box(x, y, -U, U, -V, V, 0, H, CASE, { R: 2 }), f = '', d = '', i;
    for (i = 0; i < 6; i++) { var X = -44.500 + (i % 3) * 30, Y = 3.500 + Math.floor(i / 3) * 38, op = (o.open || []).indexOf(i) > -1;
      if (op) { f += r(X, Y, 28.500, 35.500, '#4E5B73', { s: 1, rx: 1 }) + '<path d="M' + X + ',' + (Y + 35.5) + ' l3.500,-4.500 h21.500 l3.500,4.500 Z" fill="#8996A8"/>'; d += '<path d="M' + X + ',' + Y + ' l-7,5 v35.500 l7,-5 Z" fill="#F6F8FB" stroke="#7E8CA6" stroke-width=".9" stroke-linejoin="round"/>'; }
      else f += r(X, Y, 28.500, 35.500, (i + Math.floor(i / 3)) % 2 ? '#DCE4EE' : '#EEF2F7', { s: 1, rx: 1 }) + '<path d="M' + (X + 7) + ',' + (Y + 6) + ' h14.500 M' + (X + 7) + ',' + (Y + 9.4) + ' h14.500" stroke="#A9B5CD" stroke-width="1.100" stroke-linecap="round"/><circle cx="' + (X + 23.5) + '" cy="' + (Y + 19) + '" r="1.700" fill="#5A6884"/>'; }
    return s + '<g transform="' + P.onU(x, y, -V, H) + '">' + f + d + '</g>';
  };
  // the bag, from the front, 24 high, with a towel that looks out (towel: 0 = without)
  K.D20Bag = function (x, y, o) { o = o || {}; return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-5,-15 q0,-8 5,-8 t5,8" fill="none" stroke="#7A3E30" stroke-width="2"/>' + (o.towel === 0 ? '' : '<path d="M-7,-14 q1,-6 7,-5 q6,-1 7,5 Z" fill="#F7F5F1" stroke="#9DB0CC" stroke-width=".9"/>') + '<path d="M-10,-14 H10 q2,0 2.300,2 L13.500,-2 q0,2.600 -2.600,2.600 H-10.900 q-2.600,0 -2.600,-2.600 L-12.300,-12 q.300,-2 2.300,-2 Z" fill="#B4705A" stroke="#7A3E30" stroke-width="1"/><path d="M-11,-8 H11" stroke="#7A3E30" stroke-width="1"/><rect x="-4" y="-10" width="8" height="4.600" rx="1" fill="#E8CDB9" stroke="#7A3E30" stroke-width=".7"/></g>'; };
  // a towel over the arm
  K.D20Towel = function (x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-9,-9 q9,-5 18,0 V11 q-9,4 -18,0 Z" fill="#F7F5F1" stroke="#7E92B5" stroke-width="1" stroke-linejoin="round"/><path d="M-9,4 q9,4 18,0 M-9,7.500 q9,4 18,0" fill="none" stroke="#4680DB" stroke-width="1.400"/></g>'; };
  K.D20Ring = function (x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><circle r="5.600" fill="none" stroke="#9A6E1C" stroke-width="3.600"/><circle r="5.600" fill="none" stroke="#E2B44C" stroke-width="2.200"/><path d="M-3.400,-9.600 h6.800 l-3.400,4.800 Z M-3.400,-9.600 l1.600,-2.200 h3.600 l1.600,2.200" fill="#CFE3F7" stroke="#5E7FA8" stroke-width=".8" stroke-linejoin="round"/></g>'; };
  // the room with the lockers: a floor, a back wall with a clock, a door to the pool
  K.D20Change = function (x, y) {
    var g = r(-98, 14, 40, 24, '#2C4273', { s: 1, rx: 2 }) + '<path d="M-92,24 q4,-5 8,0 t8,0 t8,0 M-92,30 q4,-5 8,0 t8,0 t8,0" fill="none" stroke="#fff" stroke-width="2"/>';
    return P.room(x, y, 108, 62, 98, P.T.blue, g, P.view(-44, 18, 60, 36, 3), null);
  };
  // the room at home: a picture, a window, and in the back wall a safe. door: 'open' | 'shut'
  K.D20Home = function (x, y, o) {
    o = o || {}; var X = 6, Y = 22, g = r(-92, 18, 52, 38, '#D6E2F0', { s: 1, rx: 1 }) + '<path d="M-66,18 V56 M-92,37 h52" stroke="#F7F5F1" stroke-width="2.200"/>';
    g += r(X, Y, 48, 46, '#6E7F9E', { s: 1, rx: 3 }) + (o.door === 'shut' ? r(X + 4, Y + 4, 40, 38, '#9DB0CC', { s: 1, rx: 2 }) + '<circle cx="' + (X + 24) + '" cy="' + (Y + 23) + '" r="8" fill="#F6F8FB" stroke="#46536E" stroke-width="1.600"/><path d="M' + (X + 24) + ',' + (Y + 17.5) + ' v11 M' + (X + 18.5) + ',' + (Y + 23) + ' h11" stroke="#46536E" stroke-width="1.800" stroke-linecap="round"/>'
      : r(X + 4, Y + 4, 40, 38, '#33405C', { s: 1, rx: 2 }) + r(X + 4, Y + 32, 40, 3, '#8996A8') + '<path d="M' + (X + 44) + ',' + (Y + 4) + ' l13,6 v38 l-13,-6 Z" fill="#C5D2E6" stroke="#46536E" stroke-width="1.100" stroke-linejoin="round"/><circle cx="' + (X + 51) + '" cy="' + (Y + 27) + '" r="4" fill="#F6F8FB" stroke="#46536E" stroke-width="1.200"/>');
    return P.room(x, y, 108, 62, 98, P.T.sage, g, P.view(-36, 18, 50, 36, 2), [-60, 60, -44, 20]);
  };
  // a room as a part with its light. at(room, u, v, z) = a point in it on the page
  k.ROOMS = { F: 1.5, L: [356, 414], R: [926, 414] };
  k.at = function (q, u, v, z) { var p = Q(0, 0, u, v, z || 0), F = k.ROOMS.F; return [q[0] + F * p[0], q[1] + F * p[1]]; };
  k.room = function (name, q, o, f) { return part(k.under(q[0], q[1], 108, 62, k.ROOMS.F) + draw(name, q[0], q[1], k.ROOMS.F, f), KP(o)); };
  k.obj = function (id, name, p, o, f, z) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + draw(name, p[0], p[1], z || k.ROOMS.F, f) + '</g>', KP(Object.assign({ now: [] }, o))); };
  k.man = function (id, look, p, o, z) { return part('<g id="' + id + '">' + k.halo(p[0], p[1], 48, 22) + draw('Figure', p[0], p[1], z || k.ROOMS.F * .98, look) + '</g>', KP(o)); };
  k.GUEST = { top: '#5E9698', topD: '#47787B', pants: '#465069', pantsD: '#394259', hair: '#4A3325', cut: 'short', wears: 'tee' };
  k.STAFF = { top: '#36425C', topD: '#2A3550', pants: '#8A8F9C', pantsD: '#737886', hair: '#A8733F', cut: 'bun', wears: 'shirt', badge: 1 };
})();
