/* What only this film has: the screw and the screwdrivers of the opening (k.screw), and the wood workshop of steps 4 and 5 (k.wood). */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, draw = k.draw, text = k.text, KP = t.KP, OAK = P.OAK;
  // the prompt that waits, until its first command comes: the text for a line of a terminal
  k.idle = function () { return '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>'; };

  // ---- the screw from the side, 345 wide. d = the drawing tools of the panel (T.d or k.pen28). x, y = the corner. The upper edge of the screw head is y + 232
  //   what: 'wood' the block with the screw in it | 'flat' the driver with a flat end | 'cross' the driver that fits, on its cord | 'headR' 'headG' the round picture of the screw head | 'tipF' 'tipC' the end of the driver, seen from its front | 'gap' the red place between them | 'turn' the green arrow that turns
  k.screw = function (d, x, y, what) {
    var c = d.c, cx = x + 92, hy = y + 232, s = '', many = d.many;
    if (what === 'wood') {
      s = d.box(x, hy + 74, 345, 154, 4, '#F1E4D3', 1.8) + many(4, function (q) { return d.line('M' + (x + 14) + ' ' + (hy + 98 + q * 32) + 'q80 ' + (q % 2 ? 9 : -9) + ' 160 0t157 0', '#D9C3A6', 1.6); });
      return s + d.shape('M' + (cx - 15) + ' ' + (hy + 32) + 'h30v116l-15 30-15-30z', c.mid, 1.8) + many(9, function (q) { return d.line('M' + (cx - 20) + ' ' + (hy + 48 + q * 12) + 'l40-7', c.ink, 2.2); }) + d.shape('M' + (cx - 52) + ' ' + hy + 'h104l-32 34h-40z', c.blue, 1.8);
    }
    if (what === 'flat' || what === 'cross') {
      var ok = what === 'cross', f = ok ? '#3C9A6B' : c.deep, ty = ok ? hy + 12 : hy - 30;      // ty: the lower end of the driver
      s = ok ? d.line('M' + cx + ' ' + (ty - 236) + 'V' + (ty - 252) + 'H' + (x + 330) + 'V' + (hy + 82), '#2F7D55', 4) + d.disc(x + 330, hy + 86, 8, '#CFE8DF', 2.4, '#2F7D55') : '';
      s += d.box(cx - 32, ty - 236, 64, 118, 14, f, 1.8) + many(4, function (q) { return d.line('M' + (cx - 21 + q * 14) + ' ' + (ty - 220) + 'v84', ok ? '#8ED0AE' : '#8EB0E6', 3.4); }) + d.box(cx - 20, ty - 118, 40, 14, 3, c.ink, 0) + d.box(cx - 8, ty - 104, 16, 74, 0, '#E3EAF5', 1.8);
      return s + (ok ? d.shape('M' + (cx - 8) + ' ' + (ty - 30) + 'h16l-4 16-4 14-4-14z', '#E3EAF5', 1.8) : d.shape('M' + (cx - 8) + ' ' + (ty - 30) + 'l-22 16v14h60v-14l-22-16z', '#E3EAF5', 1.8));
    }
    if (what === 'headR' || what === 'headG' || what === 'head') { var hx = x + 268, q = what === 'headR' ? c.clay : what === 'headG' ? c.green : '#fff', st = what === 'headR' ? c.red : what === 'headG' ? c.ok : c.ink, Y = hy + 16; return d.disc(hx, Y, 47, q, 2.4, st) + d.shape('M' + (hx - 7) + ' ' + (Y - 29) + 'h14v22h22v14h-22v22h-14v-22h-22v-14h22z', st, 0); }
    if (what === 'tipF' || what === 'tipR' || what === 'tipC') { var tx = x + 268, v = hy - 96, r = what === 'tipC' ? c.ok : what === 'tipR' ? c.red : c.deep, fl = what === 'tipC' ? c.green : what === 'tipR' ? c.clay : '#fff'; return d.disc(tx, v, 47, fl, 2.4, r) + (what === 'tipC' ? d.shape('M' + (tx - 7) + ' ' + (v - 29) + 'h14v22h22v14h-22v22h-14v-22h-22v-14h22z', r, 0) : d.box(tx - 32, v - 7, 64, 14, 2, r, 0)); }
    if (what === 'gap') return d.line('M' + (cx - 58) + ' ' + (hy - 15) + 'h116', c.red, 4, '10 9') + d.line('M' + (x + 268) + ' ' + (hy - 44) + 'v8', c.red, 4);
    if (what === 'turn') return d.line('M' + (cx - 62) + ' ' + (hy + 16) + 'c-8 34 26 48 62 48s70-14 62-48', '#2F7D55', 4) + d.line('M' + (cx + 52) + ' ' + (hy + 28) + 'l10 -13 12 12', '#2F7D55', 4);
    return s;
  };
  var bx = function (x, y, w, h, r, fill, sw, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; };
  k.pen28 = { c: { pale: '#F4F7FC', blue: '#DCE6F6', mid: '#BFD0EE', deep: '#2E5FB4', clay: '#F6D5CB', red: '#B24A31', green: '#CFE8DF', ok: '#2F7D55', ink: '#24345A' }, box: bx, many: function (n, f) { for (var o = '', q = 0; q < n; q++) o += f(q); return o; },
    line: function (d, c, sw, dash) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; },
    shape: function (d, fill, sw, st) { return '<path d="' + d + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linejoin="round"') + '/>'; },
    disc: function (x, y, r, fill, sw, st) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; } };

  // ---- the workshop: a room with a bench, a plan on the wall, a carpenter. F = its size, (RX, RY) = the middle of the floor
  var F = 1.86, RX = 400, RY = 452, U = 100, V = 58, H = 96, BZ = 31, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [RX + F * q[0], RY + F * q[1]]; };
  var TONE = { oak: OAK, blue: { t: '#8FB0DC', l: '#5F86BD', r: '#46699C' }, green: { t: '#9CC79F', l: '#6E9F73', r: '#527F58' } };
  var STEEL = { t: '#E3E8F0', l: '#C3CBD9', r: '#A3AEC2' };
  K.D28Room = function (x, y) {      // the back wall: two tools at the left
    var b = P.r(-88, 13, 62, 3, '#C0AD95', { rx: 1 }) + '<path d="M-78,16 v20" stroke="#B98A5E" stroke-width="3.4" stroke-linecap="round"/>' + P.r(-85, 33, 14, 7, '#6E7C97', { rx: 1.4 });
    return P.room(x, y, U, V, H, P.T.sage, b, P.view(-36, 18, 54, 36, 3), null);
  };
  // the saw on the wall
  K.D28WallSaw = function (x, y) { return '<g transform="' + P.onU(x, y, V, H) + '"><path d="M-60,20 L-55,18 L-34,40 L-40,44 Z" fill="#C9D1DF" stroke="#6E7C97" stroke-width="1"/><path d="M-66,15 h11 l3,7 l-9,4 z" fill="#A8683C" stroke="#7A4A28" stroke-width="1"/></g>'; };
  // the empty plan on the wall, and one line of it
  K.D28Plan = function (x, y) { return '<g transform="' + P.onU(x, y, V, H) + '">' + P.r(8, 13, 84, 62, '#FFFFFF', { s: 1, rx: 2 }) + P.r(8, 13, 84, 6, '#5F82B4', { rx: 1 }) + '</g>'; };
  K.D28Line = function (x, y, o) { return '<g transform="' + P.onU(x, y, V, H) + '"><text x="30" y="' + (34 + o.i * 17) + '" style="font-size:14px;font-weight:700;fill:' + (o.c || '#1F2A44') + '">' + o.s + '</text>' + (o.done ? '<path d="M14,' + (30 + o.i * 17) + ' l3.4,3.600 l6,-7.400" fill="none" stroke="#7E8AA2" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>' : '<circle cx="18" cy="' + (29.6 + o.i * 17) + '" r="3" fill="' + (o.c || '#5F82B4') + '"/>') + '</g>'; };
  K.D28Bench = function (x, y) { var u0 = -44, u1 = 56, v0 = -34, v1 = -4; return P.shadow(x, y, u0, u1, v0, v1) + [[u0 + 3, v1 - 7], [u1 - 8, v1 - 7], [u0 + 3, v0 + 3], [u1 - 8, v0 + 3]].map(function (p) { return P.box(x, y, p[0], p[0] + 5, p[1], p[1] + 5, 0, 27, { t: OAK.t, l: '#D9C9B2', r: '#BFAE95' }); }).join('') + P.box(x, y, u0 + 4, u1 - 4, v0 + 5, v1 - 5, 8, 10.5, { t: '#EDE3D5', l: '#D9C9B2', r: '#BFAE95' }) + P.box(x, y, u0, u1, v0, v1, 27, BZ, { t: '#E3D3BC', l: '#CDB899', r: '#B29C7D' }); };
  // the wood. kind: 'raw' one long board | 'parts' the cut parts | 'table'; c: oak, blue, green. (x, y) = the middle of the thing
  K.D28Wood = function (x, y, o) {
    var c = TONE[o.c || 'oak'], w = { t: '#F0D9B5', l: '#D9B988', r: '#BE9A68' }, m = o.c ? c : w;
    if (o.kind === 'raw') return P.box(x, y, -40, 40, -9, 9, 0, 3, w) + [-4, 3].map(function (v) { return P.stroke(P.seg(x, y, [[-36, v, 3.1, 36, v, 3.1]]), '#D3AF7B', .8); }).join('');
    if (o.kind === 'parts') return P.box(x, y, -40, -4, -11, 11, 0, 3, w) + [9, 3, -3, -9].map(function (v) { return P.box(x, y, 6, 36, v - 1.6, v + 1.6, 0, 3, w); }).join('');
    return [[-17, 7], [14, 7], [-17, -10], [14, -10]].map(function (p) { return P.box(x, y, p[0], p[0] + 3.4, p[1], p[1] + 3.4, 0, 21, m); }).join('') + P.box(x, y, -20, 20, -12, 12, 21, 24.5, m);
  };
  // the saw that stands in the board, along v
  K.D28Saw = function (x, y) { var p = function (v, z) { return Q(x, y, 0, v, z).map(P.n).join(','); }; return '<path d="M' + p(19, 3) + ' L' + p(-20, 1) + ' L' + p(-20, 6) + ' L' + p(19, 13) + ' Z" fill="#D5DBE6" stroke="#6E7C97" stroke-width="1"/><path d="M' + p(18, 2) + ' L' + p(18, 15) + ' L' + p(29, 16) + ' L' + p(29, 4) + ' Z" fill="#A8683C" stroke="#7A4A28" stroke-width="1" stroke-linejoin="round"/>'; };
  // a brush with green paint, its end on (x, y)
  K.D28Brush = function (x, y) { return '<path d="M' + (x - 5) + ',' + y + ' h10 l1,-9 h-12 Z" fill="#6E9F73" stroke="#4B7551" stroke-width=".8" stroke-linejoin="round"/><rect x="' + (x - 6) + '" y="' + (y - 13) + '" width="12" height="4.500" rx="1" fill="#C9D1DF" stroke="#6E7C97" stroke-width=".7"/><path d="M' + (x - 2.4) + ',' + (y - 13) + ' l.6,-15 q1.800,-2 3.600,0 l.6,15 Z" fill="#B98A5E" stroke="#7A4A28" stroke-width=".7"/>'; };
  var MAN = { who: 'cu17' };      // a man with an apron; he has no name
  k.wood = { at: at, F: F,
    room: function (o) { return part(k.under(RX, RY, U, V, F) + draw('D28Room', RX, RY, F), KP(o)); },
    line: function (i, s, o, f) { return part(draw('D28Line', RX, RY, F, Object.assign({ i: i, s: s }, f)), KP(o)); },
    plan: function (o) { return part(draw('D28Plan', RX, RY, F), KP(o)); },
    wallSaw: function (o) { return part(draw('D28WallSaw', RX, RY, F), KP(o)); },
    bench: function (o) { return part(draw('D28Bench', RX, RY, F), KP(o)); },
    man: function (o, f) { var p = at(4, 14); return part(k.halo(p[0], p[1], 48, 22) + draw('Figure', p[0], p[1], F * 1.04, Object.assign({}, MAN, f)), KP(o)); },
    on: function (id, kind, o, c) { var p = at(6, -19, BZ + .3); return part('<g id="' + id + '">' + draw('D28Wood', p[0], p[1], F, { kind: kind, c: c }) + '</g>', KP(Object.assign({ now: [] }, o))); },
    saw: function (id, o) { var p = at(8, -19, BZ + .3); return part('<g id="' + id + '">' + draw('D28Saw', p[0], p[1], F, {}) + '</g>', KP(Object.assign({ now: [] }, o))); },
    brush: function (id, o) { var p = at(6, -19, BZ + 25); return part('<g id="' + id + '">' + draw('D28Brush', p[0], p[1], F, {}) + '</g>', KP(Object.assign({ now: [] }, o))); },
    small: function (x, y, z, kind, c) { return draw('D28Wood', x, y, z, { kind: kind, c: c }); } };
})();
