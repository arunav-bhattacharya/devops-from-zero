/* What only this film has: the builder with two houses (steps 4 and 5) and the building plan of the opening (steps 1 and 22). */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, draw = k.draw, KP = t.KP, T = P.T, box = P.box, r = P.r, g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; };
  // the prompt that waits, until its first command comes: the text for a line of a terminal
  k.idle = function () { return '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>'; };
  var WALL = { t: '#fff', l: '#F7F5F1', r: '#E6E3DD' }, RED = { t: '#E4B2A6', m: '#C2564B', d: '#A33E34' };
  // a small house. o.door: where its door begins (-6 = the middle), o.win: where its windows begin, o.bad: 1 = the door and the last window in clay. The front is 64 wide
  K.D31House = function (x, y, o) {
    var U = 34, V = 24, H = 36, c = T.blue, a = '', s = P.shadow(x, y, -U - 3, U + 3, -V - 3, V + 3) + box(x, y, -U - 3, U + 3, -V - 3, V + 3, 0, 2, { t: '#EFECE6', l: '#DAD6CE', r: '#C9C4BB' }) + box(x, y, -U, U, -V, V, 2, H, WALL) + P.roof(x, y, U, V, H, 21, c, WALL.r, { e: 3.5, rows: 5 });
    a = o.win.map(function (u) { return P.glass(u, 10, 12, 13, c.g); }).join('') + r(o.door, 10, 12, 24, RED.m, { s: 1 }) + '<circle cx="' + (o.door + 9.4) + '" cy="23" r="1.2" fill="#fff"/>';
    if (o.bad) a += '<rect x="' + (o.door - 1.6) + '" y="8.4" width="15.2" height="26" rx="1.6" fill="none" stroke="#B4553F" stroke-width="1.8"/><rect x="' + (o.win[2] - 1.6) + '" y="8.4" width="15.2" height="16.200" rx="1.6" fill="none" stroke="#B4553F" stroke-width="1.8"/>';
    return s + g(P.onU(x, y, -V, H), a) + g(P.onV(x, y, U, H), P.glass(-7, 10, 14, 13, c.g));
  };
  // the shed beside it, and its free place on the ground
  K.D31Shed = function (x, y, o) {
    if (o.ghost) { var C = function (u, v, z) { return Q(x, y, u, v, z).map(P.n).join(','); }; return '<g fill="#F3F6FB" fill-opacity=".7" stroke="' + (o.ghost === 2 ? '#B4553F' : '#6E86AB') + '" stroke-width="1.5" stroke-dasharray="4 3.2" stroke-linejoin="round"><path d="M' + C(-15, -12, 0) + ' L' + C(15, -12, 0) + ' L' + C(15, 12, 0) + ' L' + C(15, 12, 26) + ' L' + C(-15, 12, 26) + ' L' + C(-15, -12, 26) + ' Z"/><path fill="none" d="M' + C(-15, -12, 26) + ' L' + C(15, -12, 26) + ' L' + C(15, 12, 26) + ' M' + C(15, -12, 26) + ' L' + C(15, -12, 0) + '"/></g>'; }
    return P.shadow(x, y, -16, 16, -13, 13) + box(x, y, -15, 15, -12, 12, 0, 20, { t: '#CFE8D8', l: '#A9D3B8', r: '#7FB596' }) + P.roof(x, y, 15, 12, 20, 11, { t: '#D9EFE1', m: '#6FAE8A', d: '#4F9370' }, '#8FC3A5', { e: 2.6, rows: 3 }) + g(P.onU(x, y, -12, 20), r(-5, 5, 10, 14.4, '#3F8F5F', { s: 1 }));
  };
  // the ground: a lawn, U x V half
  K.D31Lawn = function (x, y, o) { return box(x, y, -o.U, o.U, -o.V, o.V, -5, 0, { t: '#E4EDDD', l: '#C5D3BB', r: '#AEBFA3' }, { R: 10 }); };
  // the builder: the worker 'site' 1 of the people of the engine
  k.builder = function (id, x, y, z, o, f) { f = f || {}; return part('<g id="' + id + '">' + k.halo(x, y, 30 * z, 14 * z) + draw('Figure', x, y, z, Object.assign({ who: 'site', nr: 1 }, f)) + '</g>', KP(o)); };

  // the front of the house as a drawing on a board, 300 x 250. shed: 1 = with the shed
  k.board31 = function (x, y, w, h, o) {
    var W = 34, L = function (d, c, sw) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#2E5FB4') + '" stroke-width="' + (sw || 2.4) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }, b = y + h - 52, hx = x + 34;
    return part('<rect class="hl" x="' + (x - 14) + '" y="' + (y - 14) + '" width="' + (w + 28) + '" height="' + (h + 28) + '" rx="16"/><g class="own"><path d="M' + (x + 46) + ',' + (y + h) + ' l-20,58 M' + (x + w - 46) + ',' + (y + h) + ' l20,58" stroke="#B08E68" stroke-width="9" stroke-linecap="round"/><rect x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="8" fill="#D6C5AF" stroke="#A98F70" stroke-width="1.6"/><rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="3" fill="#fff" stroke="#C9D3E6" stroke-width="1.4"/>'
      + L('M' + (x + 20) + ',' + b + ' H' + (x + w - 20), '#8DA3C4', 1.6) + L('M' + hx + ',' + b + ' v-82 h142 v82 M' + (hx - 10) + ',' + (b - 82) + ' l20,-40 h122 l20,40 Z') + L('M' + (hx + 57) + ',' + b + ' v-52 h28 v52', '#C2564B') + L('M' + (hx + 14) + ',' + (b - 30) + ' v-28 h28 v28 Z M' + (hx + 100) + ',' + (b - 30) + ' v-28 h28 v28 Z M' + (hx + 28) + ',' + (b - 58) + ' v28 M' + (hx + 114) + ',' + (b - 58) + ' v28')
      + L('M' + hx + ',' + (b + 14) + ' v14 M' + (hx + 142) + ',' + (b + 14) + ' v14 M' + hx + ',' + (b + 21) + ' h142', '#5A6884', 1.5) + '</g>', KP(o));
  };
  k.boardShed = function (x, y, w, h, o) { var b = y + h - 52, sx = x + w - 82; return part('<rect class="hl" x="' + (sx - 8) + '" y="' + (b - 74) + '" width="70" height="80" rx="9"/><g class="own"><path d="M' + sx + ',' + b + ' v-46 h54 v46 M' + (sx - 6) + ',' + (b - 46) + ' l10,-20 h46 l10,20 Z M' + (sx + 18) + ',' + b + ' v-32 h18 v32" fill="none" stroke="#2F7D55" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"/></g>', KP(o)); };

  // the building plan of the opening, 384 x 500, without words, for the panel and small for the last step. d = the drawing tools. what: 'base' | 'empty' | 'full'
  k.pen = k.pen || { c: { pale: '#F4F7FC', blue: '#DCE6F6', mid: '#BFD0EE', deep: '#2E5FB4', clay: '#F6D5CB', red: '#B24A31', green: '#CFE8DF', ok: '#2F7D55', ink: '#24345A' } };
  var bx = function (x, y, w, h, c, sw, st, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + c + '"' + (sw ? ' stroke="' + (st || '#24345A') + '" stroke-width="' + sw + '"' : '') + '/>'; };
  var ln = function (d, c, sw, dash) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="square"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; };
  var tick = function (x, y, v) { return ln('M' + (x - 4) + ' ' + (y + 4) + 'l8 -8', '#24345A', 1.5); };
  k.PLAN = { W: 384, H: 500, room: [[28, 40, 160, 96], [196, 40, 160, 96], [28, 340, 160, 88], [196, 340, 160, 88]], big: [28, 144, 328, 188] };
  k.plan31 = function (x, y, what) {
    var R = k.PLAN.room, b = k.PLAN.big, s = '', q;
    if (what === 'base') {
      s += ln('M' + (x + 60) + ' ' + (y + 470) + 'l-16 34', '#8FA3C6', 9) + ln('M' + (x + 324) + ' ' + (y + 470) + 'l16 34', '#8FA3C6', 9) + bx(x - 10, y - 10, 404, 482, '#BFD0EE', 1.8, 0, 8) + bx(x, y, 384, 462, '#fff', 1.4);
      [[x + 6, y + 6], [x + 378, y + 6], [x + 6, y + 456], [x + 378, y + 456]].forEach(function (c) { s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="4" fill="#2E5FB4"/>'; });
      s += bx(x + 20, y + 32, 344, 404, '#24345A') + bx(x + 28, y + 40, 328, 388, '#fff');      // the outer wall
      R.forEach(function (c) { s += bx(x + c[0], y + c[1], c[2], c[3], '#F4F7FC'); });
      s += ln('M' + (x + 28) + ' ' + (y + 140) + 'h328M' + (x + 28) + ' ' + (y + 336) + 'h328M' + (x + 192) + ' ' + (y + 40) + 'v98M' + (x + 192) + ' ' + (y + 338) + 'v90', 0, 7);
      // the doors: a gap in the wall and the arc of the door
      [[96, 140, 1], [260, 140, 1], [96, 336, -1], [260, 336, -1]].forEach(function (c) { var X = x + c[0], Y = y + c[1], z = c[2] > 0 ? -1 : 1; s += bx(X, Y - 5, 34, 10, '#fff') + ln('M' + X + ' ' + Y + 'v' + z * 34, '#2E5FB4', 2) + '<path d="M' + X + ' ' + (Y + z * 34) + 'A34 34 0 0 ' + (z < 0 ? 1 : 0) + ' ' + (X + 34) + ' ' + Y + '" fill="none" stroke="#8EB0DC" stroke-width="1.4"/>'; });
      // the measures at two edges
      s += ln('M' + (x + 28) + ' ' + (y + 18) + 'h328') + tick(x + 28, y + 18) + tick(x + 192, y + 18) + tick(x + 356, y + 18) + ln('M' + (x + 28) + ' ' + (y + 449) + 'h328') + tick(x + 28, y + 449) + tick(x + 192, y + 449) + tick(x + 356, y + 449);
      return s;
    }
    if (what === 'empty') return bx(x + b[0] + 8, y + b[1] + 8, b[2] - 16, b[3] - 16, '#FBE9E3') + '<rect x="' + (x + b[0] + 8) + '" y="' + (y + b[1] + 8) + '" width="' + (b[2] - 16) + '" height="' + (b[3] - 16) + '" fill="none" stroke="#B24A31" stroke-width="2.6" stroke-dasharray="11 9"/>';
    if (what === 'calm') return '<rect x="' + (x + b[0] + 8) + '" y="' + (y + b[1] + 8) + '" width="' + (b[2] - 16) + '" height="' + (b[3] - 16) + '" fill="#F4F7FC" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="11 9"/>';
    // full: a room with the racks of the server, its walls and its measures, in green
    q = [x + b[0] + 8, y + b[1] + 8, b[2] - 16, b[3] - 16]; s = bx(q[0], q[1], q[2], q[3], '#CFE8DF', 5, '#2F7D55');
    [0, 1, 2, 3, 4].forEach(function (i) { var X = q[0] + 20 + i * 56; s += bx(X, q[1] + 16, 46, 36, '#fff', 1.8, '#2F7D55', 2) + ln('M' + (X + 7) + ' ' + (q[1] + 28) + 'h20M' + (X + 7) + ' ' + (q[1] + 40) + 'h20', '#2F7D55', 2) + '<circle cx="' + (X + 37) + '" cy="' + (q[1] + 34) + '" r="3" fill="#2F7D55"/>'; });
    return s + ln('M' + (q[0] + 20) + ' ' + (q[1] + 154) + 'h270', '#2F7D55', 1.6) + [20, 155, 290].map(function (i) { return ln('M' + (q[0] + i - 4) + ' ' + (q[1] + 158) + 'l8 -8', '#2F7D55', 1.6); }).join('');
  };
})();
