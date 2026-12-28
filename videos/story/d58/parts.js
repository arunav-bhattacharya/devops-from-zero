/* What only this film has: the counter of the shop with its four workers (steps 3 and 18), the way shop, Envoy, copies from top to bottom (steps 12 and 14), the inside of Envoy (steps 9 to 11), the office with the two telephones (steps 6 and 7).
   The proxy, the calls, the clocks and the copies are in parts-mesh.js. */
(function () {
  var k = KIT, M = k.mesh, P = PRO, K = P.K, t = k.work, part = k.part, text = k.text, KP = t.KP, draw = k.draw, D = k.tokd, tx = M.tx, hl = M.hl, INK = '#1F2A44';
  k.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // the real lines of the files, by their number
  k.ENVOY = { 3: D.k('listeners') + ':', 4: '  - ' + D.k('name') + ': door', 6: '      ' + D.k('socket_address') + ': { ' + D.k('address') + ': ' + D.n('0.0.0.0') + ', ' + D.k('port_value') + ': ' + D.n('10000') + ' }',
    18: '- ' + D.k('match') + ': { ' + D.k('prefix') + ': ' + D.s('"/"') + ' }', 19: '  ' + D.k('route') + ':', 20: '    ' + D.k('cluster') + ': delivery', 21: D.k('timeout') + ': ' + D.n('3s'), 22: D.k('retry_policy') + ':', 24: '  ' + D.k('num_retries') + ': ' + D.n('2'), 25: '  ' + D.k('per_try_timeout') + ': ' + D.n('1s'),
    36: D.k('clusters') + ':', 37: '  - ' + D.k('name') + ': delivery', 44: '      ' + D.k('address') + ': delivery-a', 45: '      ' + D.k('address') + ': delivery-b', 49: D.k('outlier_detection') + ':', 50: '  ' + D.k('consecutive_5xx') + ': ' + D.n('3'), 52: '  ' + D.k('base_ejection_time') + ': ' + D.n('30s') };
  // an editor with some of these lines: rows = [[number, now]]. It is 66 + 34 for each line high
  k.lines = function (x, y, w, name, src, rows, o, note) { return t.ide(x, y, w, 66 + rows.length * 34, name, Object.assign({ now: [] }, o), note) + rows.map(function (r, i) { return t.src(x + 12, y + 77 + i * 34, w - 24, r[0], src[r[0]], Object.assign({}, o, r[2], { now: r[1] || [] }), r[3]); }).join(''); };

  // ---- the counter: a frame with four workers, one below the other. k.shop(id, x, y, o): 350 x 304. k.workerTo(id, i, mv, start, [[ms, 'free' | 'busy' | 'wait' | 'ok']])
  k.WK = function (x, y, i) { return [x + 175, y + 82 + i * 60]; };
  k.shop = function (id, x, y, o, o2, now) {
    var s = part(hl(x, y, 350, 304) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="350" height="304" rx="16"/><g class="own"><path d="M' + x + ',' + (y + 46) + ' V' + (y + 16) + ' a16,16 0 0 1 16,-16 H' + (x + 334) + ' a16,16 0 0 1 16,16 V' + (y + 46) + ' Z" fill="#DDECEE"/></g>' + k.known('wheelhouse', x + 30, y + 23, 32) + text(x + 56, y + 31, 'Wheelhouse, the shop', { s: 'font-size:22px;font-weight:650' }), KP(Object.assign({ now: now || [] }, o)));
    [0, 1, 2, 3].forEach(function (i) { var yy = y + 56 + i * 60, st = function (q, fill, edge, w, c, more) { return '<g id="' + id + i + q + '" opacity="' + (q === 'free' ? 1 : 0) + '"><rect x="' + (x + 12) + '" y="' + yy + '" width="326" height="52" rx="11" fill="' + fill + '" stroke="' + edge + '" stroke-width="1.800"/>' + k.known('person', x + 42, yy + 26, 34, q === 'wait' ? { c: '#8E9AAF' } : 0) + tx(x + 68, yy + 33, 'Worker ' + (i + 1), 22, q === 'wait' ? '#5B6780' : INK, 650) + tx(x + 326, yy + 33, w, 21, c, 600, 'end') + more + '</g>'; };
      s += part('<g class="own">' + st('free', '#F6F8FC', '#C6D1E4', 'free', '#52627F', '') + st('busy', '#E4EDFD', '#2F6FD8', 'works', '#2457B0', '') + st('ok', '#E6F4EA', '#3F8F5F', 'answers', '#1F5B3E', '') + st('wait', '#F1E9E7', '#B4553F', 'waits', '#A03E28', '<circle cx="' + (x + 250) + '" cy="' + (yy + 26) + '" r="13" fill="#fff" stroke="#B4553F" stroke-width="3"/><path d="M' + (x + 250) + ',' + (yy + 19) + ' v7 l5,3" fill="none" stroke="#B4553F" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>') + '</g>', KP(Object.assign({ now: [] }, o, { now: [] }, o2 && o2(i)))); });
    return s;
  };
  k.workerTo = function (id, i, mv, start, keys) { var p = id + i; M.turn(['free', 'busy', 'ok', 'wait'].map(function (q) { return p + q; }), mv, p + start, (keys || []).map(function (q) { return [q[0], p + q[1]]; })); };

  // ---- the way from top to bottom, 304 wide: a caller, Envoy, the two copies, their timetables. (x, y) = its corner; it ends at y + 500
  k.WAY = function (x, y) { return { top: [x + 152, y + 40], env: [x + 152, y + 172], a: [x + 70, y + 300], b: [x + 234, y + 300], ta: [x + 70, y + 432], tb: [x + 234, y + 432] }; };
  k.way = function (x, y, f) {
    var O = function (q) { return f[q] || { on: 0, now: [] }; }, ln = function (d) { return '<path d="' + d + '" fill="none" stroke="#9DB0D0" stroke-width="3.400" stroke-linecap="round"/>'; }, L = function (d, o) { return part('<g class="own">' + ln(d) + '</g>', KP(Object.assign({}, o, { now: [] }))); };
    var s = L('M' + (x + 152) + ',' + (y + 76) + ' V' + (y + 134), O('env')) + L('M' + (x + 122) + ',' + (y + 210) + ' L' + (x + 78) + ',' + (y + 256), O('env')) + L('M' + (x + 182) + ',' + (y + 210) + ' L' + (x + 226) + ',' + (y + 256), O('env')) + L('M' + (x + 70) + ',' + (y + 342) + ' v42', O('a')) + L('M' + (x + 234) + ',' + (y + 342) + ' v42', O('b'));
    s += f.caller ? part(hl(x + 40, y + 4, 224, 70) + '<rect class="sheet" x="' + (x + 40) + '" y="' + (y + 4) + '" width="224" height="70" rx="12"/>' + k.known('shell', x + 74, y + 39, 40) + text(x + 104, y + 47, f.caller, t.B), KP(O('top'))) : M.app(x + 20, y, 264, 76, 'Shop', O('top'), { sign: 'wheelhouse' });
    s += M.proxy(x + 40, y + 136, 224, 74, O('env')) + M.app(x, y + 258, 140, 84, 'Copy A', O('a'), { c: M.C.delivery, fs: 22 }) + M.app(x + 164, y + 258, 140, 84, 'Copy B', O('b'), { c: M.C.delivery, fs: 22 }) + M.timetable(x, y + 386, 140, 92, 'Thursday', O('ta')) + M.timetable(x + 164, y + 386, 140, 92, 'Thursday', O('tb'));
    return s;
  };

  // ---- the inside of Envoy: 'door', 'filter', 'route', 'cluster', 'copies': f[name] = the options of this part, no name = not there. y = 104 to 384
  k.INE = { door: [230, 256], filter: [380, 256], route: [590, 256], cl: [878, 256] };
  k.inside = function (f) {
    var s = '', X = 230, Y = 104, W = 770, H = 280, hole = function (x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" fill-opacity=".55" stroke="#A9B9D6" stroke-width="1.600" stroke-dasharray="7 7"/>'; };
    s += part(hl(X, Y, W, H, 28) + '<g class="own"><rect x="' + X + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="22" fill="#EAF1FF" stroke="' + M.C.proxy + '" stroke-width="3"/>' + (f.route ? '' : hole(482, 176, 216, 158)) + (f.cluster ? '' : hole(764, 160, 214, 196)) + (f.filter ? '' : hole(316, 206, 128, 100)) + '</g>' + k.known('envoy', X + 40, Y + 32, 38) + tx(X + 68, Y + 40, 'Envoy', 24, INK, 650), KP(f.frame || { on: 0, now: [] }));
    var LN = function (d, o) { return part('<g class="own"><path d="' + d + '" fill="none" stroke="#7F9BD0" stroke-width="3.400" stroke-linecap="round"/></g>', KP(Object.assign({}, o, { now: [] }))); };
    s += LN('M108,256 H212', { on: 0 });
    if (f.door) s += part('<rect class="hl" x="208" y="160" width="94" height="160" rx="16"/><g class="own"><rect x="214" y="204" width="32" height="110" rx="4" fill="#fff" stroke="' + M.C.proxy + '" stroke-width="3"/><rect x="220" y="210" width="20" height="98" rx="2" fill="#BFD3FB"/><circle cx="235" cy="260" r="3" fill="' + M.C.proxy + '"/><rect x="214" y="164" width="82" height="34" rx="8" fill="' + k.twoTone(M.C.proxy) + '"/><text class="mono" x="255" y="188" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">10000</text></g>', KP(f.door));
    if (f.filter) s += LN('M252,256 H314', f.filter) + part(hl(316, 206, 128, 100) + '<rect class="sheet" x="316" y="206" width="128" height="100" rx="12"/>' + k.known('find', 380, 236, 36) + text(380, 288, 'HTTP filter', { a: 'middle', s: 'font-size:21px;font-weight:650' }), KP(f.filter));
    if (f.route) { s += LN('M446,256 H574', f.route) + part('<g class="own"><rect x="584" y="170" width="12" height="190" rx="5" fill="#8FA4C8"/><path d="M566,362 h48" stroke="#8FA4C8" stroke-width="6" stroke-linecap="round"/></g>', KP(Object.assign({}, f.route, { now: [] })));
      (f.signs || [['/', 'delivery', f.route]]).forEach(function (q, i) { var y = [236, 176, 296][i], g = i > 0; s += part('<rect class="hl" x="484" y="' + (y - 6) + '" width="226" height="54" rx="14"/><g class="own"><path d="M490,' + y + ' H684 l20,21 l-20,21 H490 Z" fill="' + (g ? '#EEF1F6' : '#fff') + '" stroke="' + (g ? '#9AA5B8' : M.C.proxy) + '" stroke-width="2.200" stroke-linejoin="round"/><text class="mono" x="502" y="' + (y + 28) + '" style="font-size:20px;font-weight:700;fill:' + (g ? '#5B6780' : INK) + '">' + q[0] + '</text>' + tx(690, y + 28, q[1], 20, g ? '#5B6780' : INK, 600, 'end') + '</g>', KP(q[2])); }); }
    if (f.cluster) { s += LN('M708,256 H762', f.cluster) + part(hl(764, 160, 214, 196) + '<rect class="sheet" x="764" y="160" width="214" height="196" rx="14"/><g class="own"><path d="M764,204 V174 a14,14 0 0 1 14,-14 H964 a14,14 0 0 1 14,14 V204 Z" fill="#DCE8FC"/></g>' + text(782, 190, 'Cluster: delivery', { s: 'font-size:21px;font-weight:650' }), KP(f.cluster));
      ['a', 'b'].forEach(function (q, i) { s += part('<rect class="hl" x="772" y="' + (214 + i * 66) + '" width="198" height="56" rx="12"/><g class="own"><rect x="776" y="' + (218 + i * 66) + '" width="190" height="48" rx="9" fill="#F4F7FC" stroke="#A9B9D6" stroke-width="1.500"/></g><text class="mono" x="871" y="' + (249 + i * 66) + '" text-anchor="middle" style="font-size:20px">delivery-' + q + '</text>', KP(f['e' + q])); }); }
    if (f.copies) ['A', 'B'].forEach(function (q, i) { s += LN('M980,' + (242 + i * 66) + ' L1046,' + (188 + i * 160), f.copies) + M.app(1050, 146 + i * 160, 134, 84, 'Copy ' + q, Object.assign({}, f.copies, { now: f['now' + q] || [] }), { c: M.C.delivery, fs: 22 }); });
    return s;
  };

  // ---- the office of the comparison: at the left a worker and an assistant with a telephone, at the right two people of the transport company
  var F = 1.5; k.OFF = { L: [330, 372], R: [930, 416], F: F };
  k.offAt = function (side, u, v, z) { var q = P.Q(0, 0, u, v, z || 0), c = k.OFF[side]; return [c[0] + F * q[0], c[1] + F * q[1]]; };
  K.D58Room = function (x, y) { return P.room(x, y, 104, 62, 86, P.T.blue, P.r(-70, 16, 44, 30, '#fff', { s: 1, rx: 2 }) + P.r(-64, 22, 26, 3, '#C3D1E8') + P.r(-64, 29, 32, 3, '#C3D1E8') + P.r(-64, 36, 20, 3, '#C3D1E8'), P.view(-34, 16, 58, 36, 2), 0, { ground: 'tile' }); };
  K.D58Hall = function (x, y) { return P.room(x, y, 104, 56, 80, P.T.sage, P.r(-30, 14, 72, 34, '#fff', { s: 1, rx: 2 }) + P.r(-20, 30, 26, 11, '#7E9AA8', { s: 1, rx: 2 }) + P.r(8, 34, 10, 7, '#7E9AA8', { s: 1, rx: 1.5 }), P.view(-24, 16, 40, 28, 2), 0, { ground: 'tile' }); };
  // the desk of the worker, with papers and a pen
  K.D58Desk = function (x, y) { var O = P.OAK, s = P.shadow(x, y, -34, 34, -14, 14) + P.box(x, y, -31, 31, -10, 11, 0, 25, { t: O.t, l: '#F4F1EB', r: '#DDD8CF' }) + P.box(x, y, -35, 35, -13, 14, 25, 27.6, O), i;
    [[-20, 1], [-18, 0], [4, -1]].forEach(function (q, n) { s += P.box(x, y, q[0] - 8, q[0] + 8, q[1] - 8, q[1] + 8, 27.6 + (n < 2 ? n * 1.4 : 0), 28.4 + (n < 2 ? n * 1.4 : 0), { t: '#fff', l: '#E3E8F1', r: '#C9D2E2' }, { R: 1, w: .7 }); }); return s; };
  k.room = function (side, o) { var c = k.OFF[side]; return part(k.under(c[0], c[1], 104, side === 'L' ? 62 : 56, F) + draw(side === 'L' ? 'D58Room' : 'D58Hall', c[0], c[1], F), KP(Object.assign({ now: [] }, o))); };
  k.sits = function (side, u, v, look, o, f) { var p = k.offAt(side, u, v); return part(k.halo(p[0], p[1], 62, 28) + draw('D58Sits', p[0], p[1], F, Object.assign({ who: look }, f)), KP(o)); };
})();
/* a person who sits behind a desk: the chair, the upper part of the person, the desk. desk: 'D58Desk' (with papers) or 'PhoneDesk' (off: 1 the handset is in the hand) */
(function () {
  var P = PRO, K = P.K, N = 0;
  K.D58Sits = function (x, y, o) {
    var p = P.Q(x, y, 4, 20), id = 'd58sit' + (++N), px = P.n(p[0]), py = P.n(p[1]);
    return '<path d="M' + P.n(p[0] - 12) + ',' + (py - 8) + ' v-32 q0,-10 11,-10 q13,0 13,10 v32 Z" fill="#8792A8"/><clipPath id="' + id + '"><rect x="' + (px - 40) + '" y="' + (py - 90) + '" width="80" height="78"/></clipPath><g clip-path="url(#' + id + ')">' + K.Figure(p[0], p[1] + 28, Object.assign({ flip: 1, pose: o.off ? 'phone' : 'stand' }, o.who)) + '</g>' + K[o.desk || 'PhoneDesk'](x, y, { off: o.off, file: 0 });
  };
})();
/* the toll station of the opening, small, in its last state (step 24): the bad lane is closed, the others move. And a motorcycle with a sidecar (step 20) */
(function () {
  var k = KIT, INK = '#24345A', b = function (x, y, w, h, r, f, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (sw === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; }, tx = k.mesh.tx;
  var car = function (cx, cy, f) { var a = cx - 35; return b(a + 8, cy + 40, 12, 12, 3, INK, 0) + b(a + 50, cy + 40, 12, 12, 3, INK, 0) + '<path d="M' + (a + 12) + ' ' + (cy + 18) + 'l8 -16q1 -2 4 -2h22q3 0 4 2l8 16z" fill="#fff" stroke="' + INK + '" stroke-width="1.400"/>' + b(a, cy + 16, 70, 28, 8, f) + b(a + 5, cy + 23, 12, 8, 3, '#fff', 1) + b(a + 53, cy + 23, 12, 8, 3, '#fff', 1); };
  k.station = function (x, y, w, o) {
    var LW = w / 4, s = '<rect x="' + x + '" y="' + (y + 40) + '" width="' + w + '" height="236" fill="#F4F7FC"/>', i; for (i = 1; i < 4; i++) s += '<path d="M' + (x + i * LW) + ' ' + (y + 190) + 'v84" stroke="#A9BEE0" stroke-width="2" stroke-dasharray="14 12"/>';
    s += b(x - 5, y, w + 10, 42, 6, '#2E5FB4') + tx(x + w / 2, y + 29, 'The four workers', 23, '#fff', 650, 'middle'); for (i = 0; i < 5; i++) s += b(x + i * LW - 4, y + 42, 9, 134, 0, '#BFD0EE', 1.3);
    for (i = 0; i < 4; i++) { var cx = x + (i + .5) * LW + 2; s += i === 2 ? b(cx - 50, y + 74, 100, 48, 8, INK, 0) + tx(cx, y + 106, 'Closed', 22, '#fff', 650, 'middle') + b(cx - 58, y + 156, 116, 12, 4, '#BFD0EE') : b(x + i * LW + 6, y + 78, 10, 84, 4, '#2F7D55') + '<circle cx="' + cx + '" cy="' + (y + 98) + '" r="27" fill="#fff" stroke="#2F7D55" stroke-width="2.600"/>' + tx(cx, y + 106, '1 s', 22, '#2F7D55', 700, 'middle') + '<g id="' + (o && o.id || 'st') + i + '">' + car(cx, y + 196, '#CFE8DF') + '</g>'; }
    return '<g class="own">' + s + '</g>';
  };
  k.sidecar = function (x, y, z) {      // 250 x 130 at size 1; the seat at the side is blue
    var L = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }, W = function (cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="#3A4866" stroke-width="7"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r * .5 + '" fill="none" stroke="#A9B9D6" stroke-width="2"/><circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#3A4866"/>'; };
    return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')">' + W(44, 96, 27) + W(206, 96, 27) + L('M206,96 L178,34 L160,26', '#5F6F8C', 6) + L('M160,26 l-14,2', '#3A4866', 6) + L('M44,96 L96,92 L128,96 L176,46', '#5F6F8C', 6) + '<path d="M94,66 h48 l-6,30 h-36 z" fill="#8896AE" stroke="#3A4866" stroke-width="2"/><path d="M108,44 q30,-16 60,4 l-10,18 h-44 z" fill="#C3CDDF" stroke="#3A4866" stroke-width="2"/><path d="M46,56 q26,-10 62,-4 v12 h-56 z" fill="#3A4866"/><circle cx="186" cy="44" r="9" fill="#fff" stroke="#3A4866" stroke-width="2.400"/>'
      + '<path d="M56,74 q0,-10 12,-10 h30 q4,16 22,16 h24 q26,2 38,28 q-4,12 -18,12 h-88 q-20,0 -20,-20 z" fill="' + k.twoTone('#2F5FD0') + '" stroke="#1F3A78" stroke-width="2"/><path d="M74,64 q2,-16 18,-16 l6,16 z" fill="#CFDFFC" stroke="#1F3A78" stroke-width="2"/>' + W(116, 114, 17) + '</g>';
  };
})();
