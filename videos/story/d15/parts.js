/* What only this film has: the sign of the Fjord Shop, the open bridge of the opening, the office with the clerk, and the code of logsum.py in its states. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, draw = k.draw, text = k.text, KP = t.KP, D = k.tokd;
  k.known.add('shop', 'Fjord Shop', '#2F7F8C', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.500" cy="20.500" r="1.300" fill="#fff"/><circle cx="18" cy="20.500" r="1.300" fill="#fff"/><path d="M2 3h2.600l2.700 12.200a1.800 1.800 0 0 0 1.800 1.400h8.700a1.800 1.800 0 0 0 1.800-1.400L21.200 7H5.600"/></g>');
  k.known.add('json', 'JSON', '#8A6A2A', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/></g>');
  k.known.add('message', 'Message', '#C0702E', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 7v4M12 13.800h.01"/></g>');
  k.OUT = '#3F74C4'; k.ERR = '#C0702E';      // the colours of the two ways out, in all steps

  // the same drawing tools as in the panel of the opening (T.d), for the small bridge of the last step
  var bx = function (x, y, w, h, r, fill, sw, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; };
  k.pen = { c: { pale: '#F4F7FC', blue: '#DCE6F6', mid: '#BFD0EE', deep: '#2E5FB4', clay: '#F6D5CB', red: '#B24A31', green: '#CFE8DF', ok: '#2F7D55', ink: '#24345A' }, box: bx, many: function (n, f) { for (var o = '', q = 0; q < n; q++) o += f(q); return o; },
    line: function (d, c, sw, dash) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; },
    shape: function (d, fill, sw, st) { return '<path d="' + d + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linejoin="round"') + '/>'; },
    disc: function (x, y, r, fill, sw, st) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; } };

  // the bridge from the side, 345 wide and 420 high, without words. d = the drawing tools of the panel (T.d). part 'land' the two sides, 'mid' the piece in the middle, 'gap' the red hole
  k.bridge = function (d, x, y, what) {
    var c = d.c, dk = y + 196, i, s = '';      // dk = the upper edge of the road
    if (what === 'mid') return d.box(x + 104, dk, 137, 20, 0, c.mid) + d.line('M' + (x + 104) + ' ' + (dk - 30) + 'h137') + d.many(4, function (q) { return d.line('M' + (x + 121 + q * 34) + ' ' + (dk - 30) + 'v30', 0, 1.3); });
    if (what === 'gap') return d.shape('M' + (x + 110) + ' ' + (dk - 2) + 'h125v24h-125z', c.clay, 0) + d.line('M' + (x + 110) + ' ' + (dk - 2) + 'h125M' + (x + 110) + ' ' + (dk + 22) + 'h125', c.red, 2.4, '7 7') + d.shape('M' + (x + 104) + ' ' + dk + 'l-7 5 5 5-6 6 8 4z', c.red, 0) + d.shape('M' + (x + 241) + ' ' + dk + 'l7 5-5 5 6 6-8 4z', c.red, 0);
    s += d.many(3, function (q) { var yy = y + 356 + q * 22; return d.line('M' + (x + 92) + ' ' + yy + d.many(7, function (n) { return 'q5.750 ' + (n % 2 ? 6 : -6) + ' 11.500 0t11.500 0'; }), '#8EB0DC', 2); });
    [[x, 1], [x + 241, -1]].forEach(function (q, n) { var a = q[0], w = 104, in0 = n ? a : a + w;
      s += d.box(n ? a + 16 : a, dk + 20, w - 16, y + 420 - dk - 20, 0, c.blue) + d.many(9, function (r) { return d.line('M' + (n ? a + 26 : a + 10) + ' ' + (dk + 40 + r * 20) + 'h68', '#A9BEE0', 1.1); });
      s += d.box(a, dk, w, 20, 0, c.mid) + d.line('M' + a + ' ' + (dk - 30) + 'h' + w) + d.many(3, function (r) { return d.line('M' + (a + (n ? 17 : 19) + r * 34) + ' ' + (dk - 30) + 'v30', 0, 1.3); }); });
    return s;
  };
  // the light in front of it: a mast and three lamps. on: 'none' | 'green' | 'red'. (x, y) = the upper left corner of the box, 62 x 150; the mast goes down to y2
  k.light = function (d, x, y, y2, on) { var c = d.c, L = [on === 'red' ? '#C4513A' : '#E8D5D0', '#EFE6D2', on === 'green' ? '#3C9A6B' : '#D3E3DA']; return d.box(x + 25, y + 150, 12, y2 - y - 150, 0, c.mid) + d.box(x + 13, y2 - 8, 36, 8, 2, c.ink, 0) + d.box(x, y, 62, 150, 14, '#2B3A5E') + L.map(function (q, i) { var hot = i === 0 && on === 'red' || i === 2 && on === 'green'; return (hot ? d.disc(x + 31, y + 29 + i * 46, 24, q, 0).replace('/>', ' fill-opacity=".3"/>') : '') + d.disc(x + 31, y + 29 + i * 46, 18, q, 1.2, '#1A2440'); }).join(''); };

  // ---- the code of logsum.py, line by line (labs/log-report/steps)
  var q1 = D.s('"logs/access.log"'), S5 = D.s('"5"');
  k.SILENT = ['errors = ' + D.n('0'), D.k('try') + ':', '    ' + D.k('with') + ' ' + D.f('open') + '(' + q1 + ') ' + D.k('as') + ' log:', '        ' + D.k('for') + ' line ' + D.k('in') + ' log:', '            ' + D.k('if') + ' line.split()[' + D.n('8') + '].startswith(' + S5 + '):', '                errors += ' + D.n('1'), D.k('except') + ' Exception:', '    ' + D.k('pass'), D.f('print') + '(f' + D.s('"server errors: {errors}"') + ')'];
  k.CRASH = ['errors = ' + D.n('0'), D.k('with') + ' ' + D.f('open') + '(' + q1 + ') ' + D.k('as') + ' log:', '    ' + D.k('for') + ' line ' + D.k('in') + ' log:', '        ' + D.k('if') + ' line.split()[' + D.n('8') + '].startswith(' + S5 + '):', '            errors += ' + D.n('1'), D.f('print') + '(f' + D.s('"server errors: {errors}"') + ')'];

  // ---- the office: a room with a cabinet at the back wall and a counter in front. F = its size, (RX, RY) = the middle of the floor
  var F = 1.88, RX = 420, RY = 450, U = 104, V = 62, STEEL = { t: '#D5DFEE', l: '#8DA3C4', r: '#6E86AB' }, CU = -64, CV0 = 26, CV1 = 52;
  var at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [RX + F * q[0], RY + F * q[1]]; };
  K.D15Room = function (x, y) {
    var b = P.r(10, 20, 66, 40, '#DCE4F0', { s: 1, rx: 2 }) + P.r(15, 25, 17, 22, '#fff', { s: 1, w: .6 }) + P.r(36, 25, 15, 14, '#fff', { s: 1, w: .6 }) + P.r(55, 29, 16, 22, '#fff', { s: 1, w: .6 });
    return P.room(x, y, U, V, 96, P.T.blue, b, P.view(-38, 18, 58, 38, 3), null) ;
  };
  // the cabinet, 56 wide, three drawers. open: the middle drawer is out; full: papers in it, 0 = it is empty
  K.D15Cabinet = function (x, y, o) {
    o = o || {}; var s = P.shadow(x, y, CU - 28, CU + 28, CV0, CV1) + P.box(x, y, CU - 28, CU + 28, CV0, CV1, 0, 76, STEEL), f = '', i;
    for (i = 0; i < 3; i++) f += P.r(CU - 25, 4 + i * 24, 50, 21, '#A9BAD4', { s: 1, w: .7, rx: 1.4 }) + P.r(CU - 8, 8 + i * 24, 16, 6, '#fff', { s: 1, w: .5, rx: 1 }) + P.r(CU - 7, 17 + i * 24, 14, 2.6, '#F4F5F3', { rx: 1 });
    s += '<g transform="' + P.onU(x, y, CV0, 76) + '">' + f + '</g>';
    if (o.open) { var z1 = 48, z0 = 27, v0 = CV0 - 22, C = function (u, v, z) { return Q(x, y, u, v, z); };
      s += P.box(x, y, CU - 25, CU + 25, v0, CV0, z0, z1, o.full ? STEEL : { t: '#E7C3B8', l: '#C98F80', r: '#A9705F' }) + P.face([C(CU - 22, v0 + 3, z1 + .3), C(CU + 22, v0 + 3, z1 + .3), C(CU + 22, CV0, z1 + .3), C(CU - 22, CV0, z1 + .3)], o.full ? '#46536E' : '#6B4038', { w: .8 });
      if (o.full) for (i = 0; i < 4; i++) s += P.box(x, y, CU - 19, CU + 19, CV0 - 4 - i * 4.4, CV0 - 3 - i * 4.4, z1 - 4, z1 + 7, { t: '#fff', l: '#FFFFFF', r: '#D6DCE8' }, { R: .4, w: .6 });
      s += '<g transform="' + P.onU(x, y, v0, z1) + '">' + P.r(CU - 8, 4, 16, 6, '#fff', { s: 1, w: .5, rx: 1 }) + P.r(CU - 7, 13, 14, 2.6, '#F4F5F3', { rx: 1 }) + '</g>'; }
    return s;
  };
  // the counter, long along u, with the pad of the stamp
  K.D15Counter = function (x, y) { var OAK = P.OAK, u0 = -20, u1 = 84, v0 = -22, v1 = 0; return P.shadow(x, y, u0, u1, v0, v1) + P.box(x, y, u0 + 3, u1 - 3, v0 + 3, v1 - 3, 0, 33, { t: OAK.t, l: '#F4F1EB', r: '#DDD8CF' }) + '<g transform="' + P.onU(x, y, v0 + 3, 33) + '">' + P.r(u0 + 3, 0, u1 - u0 - 6, 5, '#5F82B4') + '</g>' + P.box(x, y, u0, u1, v0, v1, 33, 37, OAK) + P.box(x, y, 60, 76, -17, -6, 37, 39.4, { t: '#3F5E8E', l: '#33507C', r: '#28406A' }, { w: .7 }); };
  // the stamp itself, (x, y) = its foot
  K.D15Stamp = function (x, y) { return P.box(x, y, -5, 5, -4, 4, 0, 4, { t: '#C99A7B', l: '#A9785A', r: '#8B5B4C' }, { R: 1.5, w: .7 }) + '<path d="M' + (x - 3.4) + ',' + (y - 5) + ' h6.800 l-1.800,-7 q3.600,-7 -1.600,-9 q-5.200,2 -1.600,9 Z" fill="#8B5B4C" stroke="#6D4539" stroke-width=".8"/>'; };
  // a sheet of paper that lies on the counter. kind: 'form' | 'answer' | 'zero', stamp: 1 the mark "done"
  K.D15Sheet = function (x, y, o) { var C = function (u, v) { return Q(x, y, u, v, .4).map(P.n).join(','); }, L = function (a, b, v, c, w) { return '<path d="M' + C(a, v) + ' L' + C(b, v) + '" stroke="' + (c || '#8DA3C4') + '" stroke-width="' + (w || 1.3) + '" stroke-linecap="round"/>'; };
    return P.box(x, y, -10, 10, -8, 8, 0, .8, { t: '#FFFFFF', l: '#E3E8F1', r: '#C9D2E2' }, { R: 1, w: .8 }) + (o.kind === 'form' ? '<path d="M' + C(-10, 8) + ' L' + C(10, 8) + ' L' + C(10, 4) + ' L' + C(-10, 4) + ' Z" fill="#5F82B4"/>' + L(-7, 7, 1) + L(-7, 7, -2) + L(-7, 2, -5) : L(-7, 7, 4) + L(-7, 7, 1) + L(-7, 0, -2)) + (o.stamp ? '<path d="M' + C(1, -6) + ' L' + C(8, -6) + ' L' + C(8, -1) + ' L' + C(1, -1) + ' Z" fill="none" stroke="#2F7D55" stroke-width="1.500"/>' : ''); };
  // the second office: a small room, a counter with a worker, a queue of three
  K.D15Next = function (x, y) { return P.room(x, y, 78, 46, 78, P.T.sage, P.r(-34, 20, 44, 24, '#fff', { s: 1, rx: 2 }), P.view(-24, 16, 40, 26, 2), null); };
  K.D15Desk = function (x, y) { var O = P.OAK; return P.shadow(x, y, -34, 34, -10, 10) + P.box(x, y, -31, 31, -8, 8, 0, 31, { t: O.t, l: '#F4F1EB', r: '#DDD8CF' }) + P.box(x, y, -34, 34, -10, 10, 31, 35, O); };
  k.office = { at: at, F: F, RX: RX, RY: RY,
    room: function (o) { return part(k.under(RX, RY, U, V, F) + draw('D15Room', RX, RY, F), KP(o)); },
    cabinet: function (o, f) { return part(draw('D15Cabinet', RX, RY, F, f), KP(o)); },
    counter: function (o) { return part(draw('D15Counter', RX, RY, F), KP(o)); },
    person: function (id, look, u, v, o) { var p = at(u, v); return part('<g id="' + id + '">' + k.halo(p[0], p[1], 48, 22) + draw('Figure', p[0], p[1], F * 1.02, look) + '</g>', KP(o)); },
    thing: function (id, name, u, v, z, o, f, s) { var p = at(u, v, z); return part('<g id="' + id + '">' + draw(name, p[0], p[1], s || F, f) + '</g>', KP(Object.assign({ now: [] }, o))); },
    to: function (u, v, u2, v2, z, z2) { var a = at(u, v, z), b = at(u2, v2, z2); return [b[0] - a[0], b[1] - a[1]]; } };
  // the paper, large, from the front: 330 x 196, its rows, and the stamp
  k.bigPaper = function (x, y, w, h, head, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + text(x + 24, y + 38, head, t.B) + '<path class="rule" d="M' + (x + 24) + ',' + (y + 54) + ' H' + (x + w - 24) + '"/>', KP(o)); };
  k.stampMark = function (x, y, s, c, o, z) { z = z || 1; var w = (k.tw2(s, 26, 700) + 34) * z, h = 50 * z; return part('<g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="8" fill="' + c + '" fill-opacity=".10" stroke="' + c + '" stroke-width="3.600"/><text x="' + x + '" y="' + (y + 9 * z) + '" text-anchor="middle" style="font-size:' + 26 * z + 'px;font-weight:700;fill:' + c + '">' + s + '</text></g>', KP(Object.assign({ now: [] }, o))); };
})();
