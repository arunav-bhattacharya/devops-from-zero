/* What only this film has: the vending machine of the opening and of the last step (H.mach), the call centre of steps 3 and 4 (H.call), the shop Shoehouse, the lines of measure.py. H = k.h72. The parts for all films with an AI app are in parts-llm.js (k.llm). */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, P = PRO, K = P.K, M = k.llm, H = k.h72 = {};
  k.known.add('shoehouse', 'Shoehouse', '#7A5AA0', '<g fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="M-8,4.600 V-4 c1.800,1.300 3.600,1.300 5,-.4 c1.900,3.600 4.700,5 8.800,5.500 c1.700,.300 2.200,1.500 2.200,3.500 Z"/><path d="M-8,1.800 H7.600 M-1.200,-1.400 l1.700,-1.400 M1.300,.3 l1.500,-1.500"/></g>');
  H.Q = 'How long can I send back a bag?'; H.NO = 'I do not know, please call us'; H.NOL = 'I do not know, please call us at 555-0142.';
  H.RULES = ['Shoes can come back within 14 days after the delivery.', 'Shoes that somebody wore outside cannot come back.', 'Shoes from the sale cannot come back.', 'The money goes back to the customer within 5 days ...', 'A change to another size is free.', 'Delivery takes 3 days.', 'Delivery costs 4 dollars. From 60 dollars, delivery is free.', 'We deliver only inside the country.', 'Customers can pay by card or by bank transfer.', 'One order can use one discount code.', 'The phone number is 555-0142, Monday to Friday, 9 to 17.'];
  H.R = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }; H.G = function (s) { return '<tspan fill="#6FD38F">' + s + '</tspan>'; };
  H.face = function (x, y, z, who) { return '<g class="obj">' + k.ink.portrait(x, y, z, who, 1, {}) + '</g>'; };
  // lines of a terminal: rows = [[text, options, bad], ...]
  // the prompt that waits, until the first command comes
  H.idle = function (x, y, w, op, a) { return t.cmd(x, y, w, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', { on: op.on || 0, wait: op.wait, off: typeof a.wait === 'string' ? a.on + a.wait : a.on, now: [] }); };
  H.term = function (x, y, w, rows, op, f) { f = f || {}; var p = f.p || 32, h = f.h || 56 + rows.length * p, s = t.term(x, y, w, h, f.title || 'Terminal', op), a = rows[0][1], z = (op && op.on || 0) + '|' + (op && op.wait || 0); if (z !== a.on + '|' + (a.wait || 0)) s += H.idle(x + 12, y + 66, w - 24, op, a); rows.forEach(function (r, i) { if (!r) return; s += t.cmd(x + 12, y + 66 + i * p, w - 24, r[0], r[1], r[2]); }); return s; };
  // small cards with a number, in one row: the test cases. st(i) = '' | 'ok' | 'bad'
  // how many answers the numbers of a table come from: 20 (one run) or 60 (three runs)
  H.many = function (T, n, op) { return t.txt(T.x + 116, T.y + 29, n + ' answers', op, { s: 'font-size:21px;font-weight:650;fill:#1D4FA3' }); };
  H.card = function (x, y, w, h, s, st, op) { var c = { ok: ['#E3F1E8', '#7FB08F', M.GOOD], bad: ['#F8E5DF', '#CF8F7C', M.BAD], blue: ['#E3ECFB', '#8FB0E4', '#1D4FA3'], sand: ['#F8EFE0', '#D8BC8C', '#6E4E22'], '': ['#fff', '#B9C6DE', '#1F2A44'] }[st || '']; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="14"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/>' + (s ? M.mid(x + w / 2, y + h / 2 + 8, s, 22, 650, c[2]) : ''), KP(op)); };
  H.pay = function (x, y, z, n) { var s = '', i; for (i = 0; i < n; i++) s += '<g transform="translate(' + x + ' ' + (y - i * z * .34) + ')"><path d="M' + -z + ',0 v' + z * .3 + ' a' + z + ',' + z * .4 + ' 0 0 0 ' + 2 * z + ',0 v' + -z * .3 + '" fill="#B98F45" stroke="#7D6230" stroke-width="1.200"/><ellipse rx="' + z + '" ry="' + z * .4 + '" fill="#E6CB8C" stroke="#7D6230" stroke-width="1.200"/></g>'; return '<g class="own">' + s + '</g>'; };

  // ---- the vending machine, straight from the front, 345 wide and 520 high. d = the drawing tools (T.d or H.pen). It gives answers: each product is a small speech bubble
  var bx = function (x, y, w, h, r, fill, sw, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; };
  H.pen = { c: { pale: '#F4F7FC', blue: '#DCE6F6', mid: '#BFD0EE', deep: '#2E5FB4', clay: '#F6D5CB', red: '#B24A31', green: '#CFE8DF', ok: '#2F7D55', ink: '#24345A' }, box: bx, many: function (n, f) { for (var s = '', q = 0; q < n; q++) s += f(q); return s; },
    line: function (d, c, sw) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"/>'; },
    shape: function (d, fill, sw, st) { return '<path d="' + d + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linejoin="round"') + '/>'; },
    disc: function (x, y, r, fill, sw, st) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; },
    wedge: function (x, y, r, a, z, fill) { var p = function (q) { var u = q * 2 * Math.PI; return (x + r * Math.sin(u)).toFixed(1) + ' ' + (y - r * Math.cos(u)).toFixed(1); }; return '<path d="M' + x + ' ' + y + 'L' + p(a) + 'A' + r + ' ' + r + ' 0 ' + (z - a > .5 ? 1 : 0) + ' 1 ' + p(z) + 'Z" fill="' + fill + '"/>'; } };
  H.CX = 236;      // the column at the right: its left edge, 92 wide
  H.mach = function (d, x, y, what) {
    var c = d.c, s = '', X = x + H.CX, i, j, bub = function (a, b) { return d.shape('M' + (a + 5) + ' ' + b + 'h36q5 0 5 5v18q0 5-5 5h-24l-8 8v-8h-4q-5 0-5-5v-18q0-5 5-5z', '#fff', 1.3) + d.line('M' + (a + 9) + ' ' + (b + 10) + 'h27M' + (a + 9) + ' ' + (b + 18) + 'h18', '#8EB0DC', 2); };
    if (what === 'body') {
      s += d.box(x + 26, y + 508, 54, 14, 2, c.ink, 0) + d.box(x + 265, y + 508, 54, 14, 2, c.ink, 0) + d.box(x, y, 345, 510, 16, c.mid, 2) + d.box(x + 12, y + 12, 321, 54, 9, '#fff', 1.4);
      s += d.box(x + 16, y + 80, 206, 270, 8, c.pale, 1.8);
      for (j = 0; j < 4; j++) { for (i = 0; i < 3; i++) s += bub(x + 32 + i * 64, y + 94 + j * 66); s += d.line('M' + (x + 16) + ' ' + (y + 138 + j * 66) + 'h206', 0, 2.2); }
      return s + d.line('M' + (x + 30) + ' ' + (y + 128) + 'v-32M' + (x + 206) + ' ' + (y + 330) + 'v-40', '#fff', 5) + d.box(x + 16, y + 366, 313, 128, 8, '#8FA9D2', 1.8) + d.box(x + 28, y + 378, 289, 104, 5, '#EEF3FB', 1.3);
    }
    if (what === 'lamp') return d.disc(x + 44, y + 39, 21, '#8FD0AC', 0).replace('/>', ' fill-opacity=".45"/>') + d.disc(x + 44, y + 39, 13, '#3C9A6B', 1.5, '#1F5B3E');
    if (what === 'slot') return d.box(X, y + 290, 92, 60, 7, '#fff', 1.4) + d.box(X + 41, y + 302, 10, 36, 4, c.ink, 0);
    if (what === 'clock') { s = d.box(X, y + 80, 92, 104, 8, '#fff', 1.4) + d.wedge(X + 46, y + 132, 36, 0, .8, c.clay); return s + d.disc(X + 46, y + 132, 37, 'none', 2.4, c.red) + d.many(12, function (q) { var a = q * Math.PI / 6; return d.line('M' + (X + 46 + 31 * Math.sin(a)).toFixed(1) + ' ' + (y + 132 - 31 * Math.cos(a)).toFixed(1) + 'L' + (X + 46 + 35 * Math.sin(a)).toFixed(1) + ' ' + (y + 132 - 35 * Math.cos(a)).toFixed(1), 0, 1.4); }) + d.line('M' + (X + 46) + ' ' + (y + 132) + 'L' + (X + 21) + ' ' + (y + 124), c.red, 3.6) + d.disc(X + 46, y + 132, 3.6, c.red, 0); }
    if (what === 'clock0') { s = d.box(X, y + 80, 92, 104, 8, '#fff', 1.4); return s + d.disc(X + 46, y + 132, 37, '#fff', 2) + d.many(12, function (q) { var a = q * Math.PI / 6; return d.line('M' + (X + 46 + 31 * Math.sin(a)).toFixed(1) + ' ' + (y + 132 - 31 * Math.cos(a)).toFixed(1) + 'L' + (X + 46 + 35 * Math.sin(a)).toFixed(1) + ' ' + (y + 132 - 35 * Math.cos(a)).toFixed(1), 0, 1.4); }) + d.line('M' + (X + 46) + ' ' + (y + 132) + 'v-25', c.ink, 3.6) + d.disc(X + 46, y + 132, 3.6, c.ink, 0); }
    if (what === 'price0') return d.box(X, y + 196, 92, 82, 8, '#fff', 1.4);
    if (what === 'price') return d.box(X, y + 196, 92, 82, 8, c.clay, 2.4, c.red);
    if (what === 'bad' || what === 'good') { var ok = what === 'good', w = ok ? 262 : 210, a = x + 172.5 - w / 2; return d.box(a, y + 392, w, 78, 6, ok ? c.green : c.clay, 2.4, ok ? c.ok : c.red) + d.box(a - 5, y + 386, w + 10, 16, 4, ok ? '#A9D3BF' : '#E9B3A4', 1.8, ok ? c.ok : c.red); }
    // the three gauges of the cure: g0, g1, g2, each 92 x 82; 'g0ok' is the green state
    i = +what.charAt(1); var gy = y + 80 + i * 92, on = /ok/.test(what), cx = X + 46, cy = gy + 46;
    return d.box(X, gy, 92, 84, 8, on ? c.green : '#fff', on ? 2.4 : 1.4, on ? c.ok : c.ink) + d.shape('M' + (cx - 34) + ' ' + cy + 'a34 34 0 0 1 68 0z', '#fff', 1.6) + d.line('M' + (cx - 27) + ' ' + cy + 'a27 27 0 0 1 27 -27', on ? c.ok : '#A9B9D6', 7).replace('round', 'butt') + d.line('M' + cx + ' ' + cy + (on ? 'l-17 -15' : 'v-24'), on ? c.ok : c.ink, 3) + d.disc(cx, cy, 3.4, on ? c.ok : c.ink, 0);
  };
  // its words: [id of the part, x, y of the row, height, width, words, size, colour name]
  H.machT = { lamp: [[70, 14, 50, 250, 'Healthy', 25, 'ok']], price: [[H.CX, 203, 38, 92, 'Price', 21, 'red'], [H.CX, 235, 38, 92, '$$$', 28, 'red']], price0: [[H.CX, 203, 38, 92, 'Price', 21, 'ink'], [H.CX, 235, 38, 92, '$', 28, 'ink']], bad: [[67, 406, 60, 210, '30 days', 32, 'red']], good: [[41, 403, 34, 262, 'I do not know,', 23, 'ok'], [41, 433, 34, 262, 'please call us', 23, 'ok']],
    g0: [[H.CX, 130, 32, 92, 'Time', 21, 'ink']], g1: [[H.CX, 222, 32, 92, 'Cost', 21, 'ink']], g2: [[H.CX, 314, 32, 92, 'Quality', 21, 'ink']], g0ok: [[H.CX, 130, 32, 92, 'Time', 21, 'ok']], g1ok: [[H.CX, 222, 32, 92, 'Cost', 21, 'ok']], g2ok: [[H.CX, 314, 32, 92, 'Quality', 21, 'ok']] };
  // one part of the machine with its words, as svg for a normal step
  H.machS = function (x, y, what) { return '<g class="own">' + H.mach(H.pen, x, y, what) + '</g>' + (H.machT[what] || []).map(function (q) { var L = what === 'lamp'; return text(x + q[0] + (L ? 0 : q[3] / 2), y + q[1] + q[2] / 2 + q[5] * .35, q[4], { a: L ? 'start' : 'middle', s: 'font-size:' + q[5] + 'px;font-weight:700;fill:' + H.pen.c[q[6]] }); }).join(''); };

  // ---- the call centre: a room with three desks, each with a telephone. H.call.at(u, v) = a place on its floor
  var F = 1.62, RX = 420, RY = 412, U = 128, V = 66, DU = [-82, 0, 82], DV = 12;
  K.D72Room = function (x, y) {
    var b = P.r(26, 14, 84, 40, '#FFFFFF', { s: 1, rx: 2 }) + '<text x="68" y="32" text-anchor="middle" style="font-size:13px;font-weight:700;fill:#24345A">Call center</text>' + P.r(38, 40, 60, 4, '#BFD0EE', { rx: 2 });
    return P.room(x, y, U, V, 92, P.T.blue, b, P.view(-40, 18, 60, 36, 2), null, { ground: 'tile' });
  };
  var at = function (u, v) { var q = P.Q(0, 0, u, v, 0); return [RX + F * q[0], RY + F * q[1]]; };
  H.call = { at: at, F: F, X: RX, Y: RY,
    room: function (op) { return part(k.under(RX, RY, U, V, F) + k.draw('D72Room', RX, RY, F), KP(op)); },
    desk: function (i, who, op, off) { var p = at(DU[i], DV); return part(k.halo(p[0], p[1], 70, 34) + k.draw('PhoneDesk', p[0], p[1], F, { who: who, off: off, file: 0 }), KP(op)); },
    top: function (i) { var p = at(DU[i], DV); return [p[0], p[1] - 100]; },
    man: function (id, u, v, who, op, z) { var p = at(u, v); return part('<g id="' + id + '">' + k.halo(p[0], p[1], 40, 19) + k.draw('Figure', p[0], p[1], F * 1.05, who) + '</g>', KP(op)); } };
})();
