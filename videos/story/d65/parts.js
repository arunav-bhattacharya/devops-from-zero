/* What only this film has: the picture of the network that comes back (H.net: report tool, firewall with four doors, cloud with the database), the garden fence of the opening (H.fence), the hotel of steps 6 and 7. H = k.h65 */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, P = PRO, K = P.K, H = k.h65 = {};
  H.GOOD = '#2B6B49'; H.BAD = '#8E3A26';
  k.known.add('lock65', 'Password', '#8A6A2A', '<g fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><rect x="-5.500" y="-1" width="11" height="7.500" rx="1.600" fill="#fff"/><path d="M-3.600,-1 V-3.400 a3.600,3.600 0 0 1 7.200,0 V-1"/></g>');
  var o = H.o = function (on, w, now, off) { return { on: on, wait: w, now: now || [], off: off }; };
  H.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // a group stands d lower until sentence b
  H.down = function (id, b, d, max) { return H.each(max, function (n, mv) { if (n === b && mv) k.fly(id, mv, [[0, [0, d], 1, 'cubic-bezier(.45,0,.2,1)'], [480, [0, 0], 1]]); else k.fly(id, false, [[0, [0, n < b ? d : 0], 1]]); }); };
  H.both = function () { var g = {}, L = [].slice.call(arguments); L.forEach(function (a) { Object.keys(a).forEach(function (n) { var p = g[n]; g[n] = function (mv) { if (p) p(mv); a[n](mv); }; }); }); return g; };
  // a thing comes from d to its place in sentence b at a word
  H.come = function (id, n, mv, b, at, d, ms) { if (n < b) k.fly(id, false, [[0, d, 0]]); else if (n > b || !mv) k.fly(id, false, [[0, [0, 0], 1]]); else k.fly(id, mv, [[0, d, 0], [at, d, 0], [at + 100, d, 1, 'cubic-bezier(.45,0,.2,1)'], [at + (ms || 700), [0, 0], 1]]); };
  H.mono = function (x, y, s, z, f) { f = f || {}; return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (f.a ? ' text-anchor="' + f.a + '"' : '') + ' style="font-size:' + (z || 20) + 'px;font-weight:' + (f.b || 600) + ';fill:' + (f.c || '#1F2A44') + '">' + s + '</text>'; };
  H.mid = function (x, y, s, z, w, c) { return text(x, y, s, { a: 'middle', s: 'font-size:' + (z || 24) + 'px;font-weight:' + (w || 650) + (c ? ';fill:' + c : '') }); };
  H.big = function (x, y, s, z, w, c) { return text(x, y, s, { s: 'font-size:' + (z || 26) + 'px;font-weight:' + (w || 650) + (c ? ';fill:' + c : '') }); };
  H.box = function (x, y, w, h, s, op, kind) { var c = { ok: ['#E6F4EA', '#7FB08F'], bad: ['#FBEBE6', '#CF8F7C'] }[kind]; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="20"/><rect class="' + (c ? 'own' : 'sheet') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"' + (c ? ' fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"' : '') + '/>' + s, KP(op)); };
  H.ghost = function (x, y, w, h, s, op, bad) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (bad ? '#FDF5F2' : '#F6F8FC') + '" stroke="' + (bad ? '#B4553F' : '#8EA3C6') + '" stroke-width="2.400" stroke-dasharray="9 8"/>' + (s ? H.mid(x + w / 2, y + h / 2 + 9, s, 24, 650, bad ? H.BAD : '#5A6884') : ''), KP(op)); };
  H.face = function (x, y, z, who) { return '<g class="obj">' + k.ink.portrait(x, y, z, who, 1, {}) + '</g>'; };
  H.OK = function (s) { return '<tspan fill="#6FD38F">' + s + '</tspan>'; }; H.RED = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; };

  // ---- report.tf in the editor: H.file(x, y, w, rows, op, opsOfTheRows)
  var D = k.tokd, KEYS = ['security_group_id', 'description', 'ip_protocol', 'protocol', 'from_port', 'to_port', 'cidr_ipv4'];
  H.kv = function (key, v) { return '  ' + key + ' '.repeat(18 - key.length) + '= ' + (/^\d+$/.test(v) ? D.n(v) : D.s('"' + v + '"')); };
  H.RES = function (n) { return D.k('resource') + ' ' + D.s('"aws_vpc_security_group_ingress_rule"') + ' ' + D.s('"' + n + '"') + ' {'; };
  H.TF = function (src, bad) { return [H.RES('report'), H.kv('security_group_id', 'sg-0a1b2c3d4e5f67890'), H.kv('description', 'Report tool to the bookshop database'), H.kv(bad ? 'protocol' : 'ip_protocol', 'tcp'), H.kv('from_port', '5432'), H.kv('to_port', '5432'), H.kv('cidr_ipv4', src), '}']; };

  // ---- the network: x, y, w, h. The door of port 5432 is the lowest one. All of its parts are functions, so each step says when they come
  H.net = function (x, y, w, h, f) {
    f = f || {}; var N = { x: x, y: y, w: w, h: h }, WW = 118, WX = N.wx = x + Math.round(w * (f.at || .46)), HD = 44, dh = (h - HD - 8) / 4, PT = ['22', '80', '443', '5432'], Y = N.dy = function (i) { return y + HD + dh * (i + .5); }, DY = N.py = Y(3), TW = f.tw || 288, TH = 112, TX = x, TY = N.ty = Math.min(DY - TH / 2, y + h - TH), BW = f.bw || 290, BX = N.bx = x + w - BW - 22, BY = Math.min(DY - 47, y + h - 94 - 14);
    N.cloud = function (op, name) { var q = WX + WW / 2; return part('<rect class="hl" x="' + (q - 6) + '" y="' + (y - 6) + '" width="' + (x + w - q + 12) + '" height="' + (h + 12) + '" rx="26"/><rect class="own" x="' + q + '" y="' + y + '" width="' + (x + w - q) + '" height="' + h + '" rx="20" fill="#EFF5FF" stroke="#8FB0E4" stroke-width="2"/>' + k.known('cloud', x + w - 40, y + 34, 40) + text(x + w - 68, y + 42, name || 'The cloud', { a: 'end', s: 'font-size:24px;font-weight:650' }), KP(op)); };
    N.wall = function (op) { var s = '', i, j; for (j = 0; j < h / 22 - 1; j++) for (i = 0; i < 3; i++) s += '<path d="M' + (WX + 20 + i * 39 + (j % 2) * 19) + ',' + (y + 4 + j * 22) + ' v18" stroke="#6E7F9E" stroke-width="1.600"/>'; for (j = 1; j < h / 22; j++) s += '<path d="M' + WX + ',' + (y + j * 22) + ' h' + WW + '" stroke="#6E7F9E" stroke-width="1.600"/>';
      return part('<rect class="hl" x="' + (WX - 7) + '" y="' + (y - 7) + '" width="' + (WW + 14) + '" height="' + (h + 14) + '" rx="16"/><g class="own"><rect x="' + WX + '" y="' + y + '" width="' + WW + '" height="' + h + '" rx="9" fill="#93A3BE"/>' + s + '<rect x="' + WX + '" y="' + y + '" width="' + WW + '" height="' + h + '" rx="9" fill="none" stroke="#5A6A88" stroke-width="2"/><rect x="' + (WX + 6) + '" y="' + (y + 6) + '" width="' + (WW - 12) + '" height="32" rx="7" fill="#fff"/></g>' + H.mid(WX + WW / 2, y + 29.5, 'Firewall', 22, 700), KP(op)); };
    // a door: st 'closed', 'open' (blue), 'ok' (green), 'bad' (red)
    N.door = function (i, st, op) { var c = { closed: ['#46536C', '#2F3A52', '#fff'], open: ['#fff', '#2F6FD8', '#1D4FA3'], ok: ['#E6F4EA', '#3F8F5F', H.GOOD], bad: ['#FBE6E0', '#B4553F', H.BAD] }[st], dy = Y(i) - dh / 2 + 4, dd = dh - 8, X = WX + (st === 'closed' ? 8 : 0), W = st === 'closed' ? WW - 16 : WW, cy = Y(i);
      return part('<rect class="hl" x="' + (X - 6) + '" y="' + (dy - 6) + '" width="' + (W + 12) + '" height="' + (dd + 12) + '" rx="13"/><g class="own"><rect x="' + X + '" y="' + dy + '" width="' + W + '" height="' + dd + '" rx="' + (st === 'closed' ? 7 : 2) + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="' + (st === 'closed' ? 1.6 : 3) + '"/>' + (st === 'closed' ? '<path d="M' + (X + W - 21) + ',' + (cy - 1) + ' v-4 a5,5 0 0 1 10,0 v4" fill="none" stroke="#fff" stroke-width="2"/><rect x="' + (X + W - 24) + '" y="' + (cy - 1) + '" width="16" height="11" rx="2.500" fill="#fff"/>' : '') + '<text x="' + (st === 'closed' ? X + 38 : X + W / 2) + '" y="' + (cy + 8) + '" text-anchor="middle" style="font-size:23px;font-weight:700;fill:' + c[2] + '">' + PT[i] + '</text></g>', KP(op)); };
    N.doors = function (op, list) { return (list || [0, 1, 2, 3]).map(function (i) { return N.door(i, 'closed', op); }).join(''); };
    N.tool = function (op, chart) { var i, b = [22, 32, 27, 40, 36], s = ''; for (i = 0; i < 5; i++) s += '<rect x="' + (TX + 34 + i * 29) + '" y="' + (TY + 92 - b[i] * .86) + '" width="20" height="' + b[i] * .86 + '" rx="3" fill="#4F87DE"/>';
      return part('<rect class="hl" x="' + (TX - 7) + '" y="' + (TY - 7) + '" width="' + (TW + 14) + '" height="' + (TH + 14) + '" rx="22"/><g transform="translate(' + TX + ' ' + TY + ')">' + k.rack(TW, TH, '', 'Report tool') + '</g>', KP(op)) + (chart === 0 ? '' : part('<g class="own">' + s + '</g>' + text(TX + 196, TY + 82, 'Sales', { s: 'font-size:22px;font-weight:600' }), KP(chart || op))); };
    N.db = function (op, op2) { return k.duoI('postgres', BX, BY, BW, 'The database', 'Public address', op, { c: 'k' }, op2); };
    // the way of the report tool: 'stop' ends at the closed door, 'ok' goes through to the database
    N.way = function (kind, op) { return kind === 'stop' ? t.ar('M' + (TX + TW + 10) + ',' + DY + ' H' + (WX - 24), [WX - 12, DY], op, '#B4553F', { w: 5, dash: 1 }) + t.no((TX + TW + WX) / 2 - 4, DY, op) : t.ar('M' + (TX + TW + 10) + ',' + DY + ' H' + (WX - 16), [WX - 4, DY], op, '#3F8F5F', { w: 5 }) + t.ar('M' + (WX + WW + 10) + ',' + DY + ' H' + (BX - 18), [BX - 6, DY], op, '#3F8F5F', { w: 5 }); };
    // unknown computers and their ways to the same door. n of them, one after the other from its word on; st 'bad' (they get in) or 'stop' (a closed door)
    var SP = f.sp || [[.10, .12], [.24, .22], [.38, .10], [.08, .42], [.24, .52]];
    N.strange = function (op, st, from, ms) { return SP.map(function (q, i) { var a = x + q[0] * (WX - x) / .46, b = y + q[1] * h * .9 + 14, X = WX - 14, YY = DY - dh * .28 + i * dh * .11, r = Math.hypot(X - a, YY - b), ux = (X - a) / r, uy = (YY - b) / r, e = st === 'stop' ? 26 : 12, w0 = from === undefined ? op.wait : from + i * (ms || 260), oo = Object.assign({}, op, { wait: w0 }); return part('<path class="own" d="M' + (a + ux * 32) + ',' + (b + uy * 32) + ' L' + (X - ux * e) + ',' + (YY - uy * e) + '" stroke="#C98F80" stroke-width="3" fill="none" stroke-dasharray="' + (st === 'stop' ? '7 7' : 'none') + '" stroke-linecap="round"/><circle class="own" cx="' + (X - ux * e) + '" cy="' + (YY - uy * e) + '" r="5" fill="#B4553F"/><rect class="hl hbad" x="' + (a - 28) + '" y="' + (b - 28) + '" width="56" height="56" rx="17"/>' + k.known('laptop', a, b, 46, { c: '#A9604E' }), KP(oo)); }).join(''); };
    N.lock = function (op, words) { return part('<rect class="hl" x="' + (BX - 6) + '" y="' + (BY - 84) + '" width="' + (BW + 12) + '" height="72" rx="17"/><rect class="sheet" x="' + BX + '" y="' + (BY - 78) + '" width="' + BW + '" height="60" rx="12"/>' + k.known('lock65', BX + 34, BY - 48, 40) + text(BX + 64, BY - 40, words || 'The password holds', { s: 'font-size:23px;font-weight:650' }), KP(op)); };
    N.by = BY; N.bw = BW; N.dh = dh;
    return N;
  };

  // ---- the garden fence of the opening, straight from the front, 345 wide and 500 high, without words. d = the drawing tools (T.d or H.pen)
  var bx = function (x, y, w, h, r, fill, sw, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; };
  H.pen = { c: { pale: '#F4F7FC', blue: '#DCE6F6', mid: '#BFD0EE', deep: '#2E5FB4', clay: '#F6D5CB', red: '#B24A31', green: '#CFE8DF', ok: '#2F7D55', ink: '#24345A' }, box: bx, many: function (n, f) { for (var s = '', q = 0; q < n; q++) s += f(q); return s; },
    line: function (d, c, sw, dash) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; },
    shape: function (d, fill, sw, st) { return '<path d="' + d + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linejoin="round"') + '/>'; },
    disc: function (x, y, r, fill, sw, st) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; } };
  var G1 = H.G1 = 30, G2 = H.G2 = 225, GW = 90, FY = H.FY = 224, FH = 140, FE = FY + FH;
  var picket = function (d, x, y, w, h, fill, st) { return d.shape('M' + x + ' ' + (y + h) + 'V' + (y + 11) + 'L' + (x + w / 2) + ' ' + y + 'L' + (x + w) + ' ' + (y + 11) + 'V' + (y + h) + 'Z', fill, 1.3, st); };
  H.fence = function (d, x, y, what) {
    var c = d.c, s = '', i, g, f = y + FY, e = y + FE;
    if (what === 'back') {
      // the house, the ways, the fence, the street
      s += d.box(x + 212, y + 6, 20, 34, 0, c.mid, 1.3) + d.shape('M' + (x + 82) + ' ' + (y + 62) + 'L' + (x + 172.5) + ' ' + y + 'L' + (x + 263) + ' ' + (y + 62) + 'Z', c.mid, 1.6) + d.box(x + 96, y + 62, 153, 100, 0, '#fff', 1.6) + d.box(x + 156, y + 112, 33, 50, 0, c.blue, 1.3) + d.disc(x + 182, y + 138, 2, c.ink, 0) + d.box(x + 110, y + 116, 32, 28, 0, c.blue, 1.2) + d.box(x + 203, y + 116, 32, 28, 0, c.blue, 1.2) + d.line('M' + (x + 126) + ' ' + (y + 116) + 'v28M' + (x + 219) + ' ' + (y + 116) + 'v28', 0, 1.1);
      s += d.shape('M' + (x + 158) + ' ' + (y + 163) + 'H' + (x + 187) + 'L' + (x + G2 + GW - 14) + ' ' + e + 'H' + (x + G2 + 14) + 'L' + (x + 172.5) + ' ' + (y + 206) + 'L' + (x + G1 + GW - 14) + ' ' + e + 'H' + (x + G1 + 14) + 'Z', c.pale, 1.1, '#A9B9D6');
      [[0, G1 - 8], [G1 + GW + 8, G2 - 8], [G2 + GW + 8, 345]].forEach(function (q) { var w = q[1] - q[0], n = Math.round(w / 21), p = w / n; s += d.box(x + q[0], f + 34, w, 12, 0, c.mid, 1.2) + d.box(x + q[0], f + 98, w, 12, 0, c.mid, 1.2) + d.many(n, function (j) { return picket(d, x + q[0] + j * p + 2, f + 8, p - 4, FH - 8, '#fff'); }); });
      [G1 - 8, G1 + GW, G2 - 8, G2 + GW].forEach(function (q) { s += d.box(x + q, f, 8, FH, 0, c.deep, 1.2); });
      s += d.box(x, e, 345, 9, 0, c.mid, 1.3) + d.box(x, e + 9, 345, 126, 0, c.pale, 0) + d.line('M' + x + ' ' + (e + 135) + 'h345', '#A9B9D6', 1.4);
      return s;
    }
    // a gate: g1open, g2open (red), g1ok (open, green), g2closed
    g = /^g1/.test(what) ? G1 : G2; if (/^g\d/.test(what)) { var bad = /bad/.test(what), ok = /ok/.test(what), q = bad ? c.red : ok ? c.ok : c.ink;
      if (/closed/.test(what)) return d.box(x + g + 2, f + 32, GW - 4, 12, 0, c.mid, 1.3) + d.box(x + g + 2, f + 98, GW - 4, 12, 0, c.mid, 1.3) + d.many(4, function (j) { return picket(d, x + g + 4 + j * 21, f + 10, 19, FH - 14, '#fff'); }) + d.box(x + g + 8, f + 62, 26, 18, 3, c.deep, 0) + d.disc(x + g + 21, f + 71, 3.4, '#fff', 0);
      return (bad || ok ? d.box(x + g, f + 2, GW, FH - 2, 0, bad ? c.clay : c.green, 0).replace('/>', ' fill-opacity=".62"/>') : '') + d.shape('M' + (x + g) + ' ' + (f + 6) + 'l20 12V' + (e + 4) + 'l-20 -6Z', '#fff', 1.6, q) + d.line('M' + (x + g + 7) + ' ' + (f + 13) + 'V' + (e - 2) + 'M' + (x + g + 14) + ' ' + (f + 17) + 'V' + (e) + 'M' + (x + g) + ' ' + (f + 42) + 'l20 5M' + (x + g) + ' ' + (f + 104) + 'l20 5', q, 1.3) + (bad || ok ? d.line('M' + (x + g) + ' ' + (f + 2) + 'V' + e + 'M' + (x + g + GW) + ' ' + (f + 2) + 'V' + e, q, 4) : ''); }
    if (what === 'bush' || what === 'small') { var z = what === 'bush' ? 1 : .5, X = what === 'bush' ? x + G2 + GW / 2 : x + 172, L = [[0, -64, 40], [-40, -38, 36], [40, -40, 36], [-20, -96, 32], [24, -98, 31], [0, -28, 38], [-52, -14, 26], [52, -14, 26]], Z = L.map(function (v) { return [X + v[0] * z, e - 6 + v[1] * z, v[2] * z]; }); s = Z.map(function (v) { return d.disc(v[0], v[1], v[2], '#7FB59B', 2.6, '#24345A'); }).join('') + Z.map(function (v) { return d.disc(v[0], v[1], v[2] - 1.2, '#9CC9B1', 0); }).join(''); return s + [[-24, -88], [20, -70], [-34, -34], [30, -28], [2, -48], [6, -104]].map(function (v) { return d.line('M' + (X + v[0] * z - 6 * z) + ' ' + (e - 6 + v[1] * z) + 'q' + 6 * z + ' ' + -8 * z + ' ' + 12 * z + ' 0', '#5E9A7C', 1.8); }).join(''); }
    return s;
  };
  // a person from the front, 40 wide and 92 high; (x, y) = the middle of the feet
  H.man = function (d, x, y, fill) { return d.box(x - 12, y - 32, 10, 32, 3, fill, 1.4) + d.box(x + 2, y - 32, 10, 32, 3, fill, 1.4) + d.box(x - 19, y - 68, 38, 42, 12, fill, 1.4) + d.disc(x, y - 81, 12, '#fff', 1.6); };

  // ---- the hotel: a corridor with four rooms and the room with the safe; the wall goes along u, 270 long and 84 high. H.HX, H.HY, H.HZ = its place
  var W0 = { t: '#EDF2FA', l: '#DDE6F4', r: '#BDCBE2' }, FL = { t: '#F4EFE6', l: '#DCD0BC', r: '#C9BBA3' }, DU = [-104, -52, 0, 52, 104], NM = ['1', '2', '3', '4', 'Safe'];
  H.HX = 940; H.HY = 474; H.HZ = 1.8;
  K.D65Hall = function (x, y) { return P.shadow(x, y, -140, 140, -46, 14) + P.box(x, y, -138, 138, -44, 12, -4, 0, FL) + P.box(x, y, -138, 138, 0, 10, 0, 88, W0) + '<g transform="' + P.onU(x, y, 0, 88) + '">' + P.r(-138, 82, 276, 6, '#8DA3C4') + '</g>'; };
  // one door. st: closed | ok | bad
  K.D65Door = function (x, y, f) {
    var u = DU[f.i], c = { closed: ['#8A6A4F', '#6E523C', '#fff', '#1F2A44'], ok: ['#CFE8DF', '#2F7D55', '#2F7D55', '#fff'], bad: ['#F6D5CB', '#B24A31', '#B24A31', '#fff'] }[f.st], s = P.r(u - 17, 6, 34, 15, c[2], { s: 1, rx: 1.5 }) + '<text x="' + u + '" y="18" text-anchor="middle" style="font-size:13px;font-weight:700;fill:' + c[3] + '">' + NM[f.i] + '</text>';
    s += P.r(u - 17, 26, 34, 62, c[1], { rx: 1 }) + P.r(u - 14, 29, 28, 59, c[0], { rx: 1 });
    if (f.st === 'closed') s += P.r(u - 10, 34, 20, 20, '#9B7A5E') + P.r(u - 10, 60, 20, 22, '#9B7A5E') + '<circle cx="' + (u + 10) + '" cy="58" r="2" fill="#F1D9A8"/>'; else s += '<path d="M' + (u - 14) + ',29 l10,7 v52 h-10 Z" fill="#9B7A5E"/>';
    if (f.i === 4 && f.st !== 'closed') s += P.r(u - 1, 56, 14, 22, '#5F6F8C', { rx: 1.5 }) + '<circle cx="' + (u + 6) + '" cy="67" r="4" fill="#DCE5F4"/><path d="M' + (u + 6) + ',63 v8 M' + (u + 2) + ',67 h8" stroke="#46536C" stroke-width="1.300"/>';
    return '<g transform="' + P.onU(x, y, 0, 88) + '">' + s + '</g>';
  };
  H.hall = function (op) { return part(k.draw('D65Hall', H.HX, H.HY, H.HZ, {}), KP(op)); };
  H.door = function (i, st, op) { return part(k.draw('D65Door', H.HX, H.HY, H.HZ, { i: i, st: st }), KP(op)); };
  H.at = function (u, v) { return [H.HX + H.HZ * (u + v), H.HY + H.HZ * (u - v) / 2]; };
  H.man3 = function (x, y, z, who, name, op, id, dx) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + k.halo(x, y, 22 * z, 10 * z) + k.draw('Figure', x, y, z, who) + (name ? k.label(x + (dx || 0), y + 30, name) : '') + '</g>', KP(op)); };
  H.WHO = { trainee: { who: 'cu23' }, boss: { who: 'bank', nr: 4 }, cleaner: { who: 'work2', nr: 2 }, colleague: { who: 'bank', nr: 3 } };
  // the key with its label, 250 wide and 76 high. c: the colour of the metal
  H.key = function (x, y, name, op, id, c) { c = c || '#C39A4A'; return part('<g' + (id ? ' id="' + id + '"' : '') + '><g class="own"><path d="M' + (x + 72) + ',' + (y + 32) + ' H' + (x + 158) + ' v26 h-13 v-13 h-9 v18 h-13 v-18 h-51 Z" fill="' + c + '" stroke="#7D6230" stroke-width="1.600" stroke-linejoin="round"/><circle cx="' + (x + 38) + '" cy="' + (y + 38) + '" r="34" fill="' + c + '" stroke="#7D6230" stroke-width="1.600"/><circle cx="' + (x + 38) + '" cy="' + (y + 38) + '" r="16" fill="#fff" stroke="#7D6230" stroke-width="1.600"/><path d="M' + (x + 38) + ',' + (y + 38) + ' q-4,40 30,52" fill="none" stroke="#8794AE" stroke-width="2.400"/></g><rect class="hl" x="' + (x + 60) + '" y="' + (y + 68) + '" width="' + (k.tw2(name, 22, 650) + 46) + '" height="56" rx="15"/><rect class="sheet" x="' + (x + 66) + '" y="' + (y + 74) + '" width="' + (k.tw2(name, 22, 650) + 34) + '" height="44" rx="9"/><circle class="own" cx="' + (x + 77) + '" cy="' + (y + 96) + '" r="4" fill="#DCE5F4" stroke="#8794AE" stroke-width="1.400"/>' + text(x + 88, y + 104, name, { s: 'font-size:22px;font-weight:650' }) + '</g>', KP(op)); };
  // the typed words for the assistant, as A.type in ai.js, but the cursor of a line comes only when the line before it is complete
  H.ask = function (id, x, y, w, rows, op, at, ms) {
    var dk = function (q) { return Object.assign({ cls: 'code dark' }, q); }, dir = k.dir, s = part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (rows.length * 30 + 12) + '" rx="8" fill="#33383F"/><path d="M' + (x + 13) + ',' + (y + 15) + ' l6,6 l-6,6" fill="none" stroke="#9A9A96" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>', dk(Object.assign({}, op, { now: [] })));
    rows.forEach(function (r, i) { k.LINES[r] = r; s += t.typ(id + i, x + 20, y + 21 + i * 30, w - 28, r, i ? Object.assign({}, op, { wait: at - 20 }) : op, at, ms); at += r.length * ms + 300; }); k.dir = dir; return s;
  };
})();
