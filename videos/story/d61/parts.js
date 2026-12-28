/* What only this film has: the spider web of the opening, the office of the detective with the wall of photos, the server with OneAgent, the box of Dynatrace. The map of the shop, its states and the problem card are in parts-watchmap.js. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, draw = k.draw, text = k.text, KP = t.KP, W = k.wm, INK = '#1F2A44';
  k.ev = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  k.hlr = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 18) + '"/>'; };

  // the drawing tools of the panel (T.d), for the same web in the last step
  k.dtool = (function () { var I0 = '#24345A', st = function (sw, c) { return sw === 0 ? '' : ' stroke="' + (c || I0) + '" stroke-width="' + (sw || 1.5) + '" stroke-linejoin="round"'; };
    return { c: { blue: '#DCE6F6', mid: '#BFD0EE', deep: '#2E5FB4', clay: '#F6D5CB', red: '#B24A31', green: '#CFE8DF', ok: '#2F7D55' }, box: function (x, y, w, h, r, f, sw, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + f + '"' + st(sw, c) + '/>'; },
      line: function (d, c, sw) { return '<path d="' + d + '" fill="none" stroke="' + (c || I0) + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }, shape: function (d, f, sw, c) { return '<path d="' + d + '" fill="' + f + '"' + st(sw, c) + '/>'; }, disc: function (x, y, r, f, sw, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + st(sw, c) + '/>'; } }; })();

  // ---- the web, straight from the front, in a window frame 400 x 512. d = T.d. It gives the parts as svg: base, drops, blue (the threads to the knot), torn, fixed, and the places
  k.web = function (d, x, y) {
    var w = 400, h = 512, cx = x + 196, cy = y + 236, N = 12, R = [34, 72, 112, 152, 174], c = d.c, f = function (v) { return Math.round(v * 10) / 10; }, KN = [6, 3];
    var pt = function (i, r) { var a = (i * 30 + 6) * Math.PI / 180, e = 1 + .16 * Math.abs(Math.cos(a)); return [f(cx + Math.sin(a) * r), f(cy - Math.cos(a) * r * e)]; };
    var edge = function (i) { var a = (i * 30 + 6) * Math.PI / 180, sx = Math.sin(a), sy = -Math.cos(a), m = 1e9; if (sx > 0) m = Math.min(m, (x + w - 14 - cx) / sx); if (sx < 0) m = Math.min(m, (x + 14 - cx) / sx); if (sy > 0) m = Math.min(m, (y + h - 14 - cy) / sy); if (sy < 0) m = Math.min(m, (y + 14 - cy) / sy); return [f(cx + sx * m), f(cy + sy * m)]; };
    var arc = function (i, r) { var a = pt(i, r), b = pt(i + 1, r), m = pt(i + .5, r * .86); return 'M' + a.join(' ') + 'Q' + m.join(' ') + ' ' + b.join(' '); }, i, j, base = '', blue = '', drops = [], P2 = [];
    var K0 = pt(KN[0], R[KN[1]]);
    base += d.box(x, y, w, h, 6, c.mid, 1.6) + d.box(x + 13, y + 13, w - 26, h - 26, 2, '#FBFCFF', 1.3);
    for (i = 0; i < N; i++) base += d.line('M' + cx + ' ' + cy + 'L' + edge(i).join(' '), '#7F92B8', 1.4); R.forEach(function (r, n) { for (i = 0; i < N; i++) { if (n === KN[1] && (i === KN[0] || i === KN[0] - 1)) continue; base += d.line(arc(i, r), '#7F92B8', 1.3); } });
    // 33 drops on crossings, and the knot is the last one
    for (j = 1; j < 5; j++) for (i = 0; i < N; i++) if (!(i === KN[0] && j >= 2) && !(Math.abs(i - KN[0]) === 1 && j === 3)) P2.push([i, j]); P2 = P2.filter(function (q, n) { return n % 4 !== 2 || n > 40; }).slice(0, 33);
    drops = P2.map(function (q) { return pt(q[0], R[q[1]]); });
    var seen = {}; P2.forEach(function (q) { seen[q[0]] = Math.max(seen[q[0]] || 0, R[q[1]]); }); Object.keys(seen).forEach(function (n) { blue += d.line('M' + pt(+n, seen[n]).join(' ') + 'L' + cx + ' ' + cy, c.deep, 2.6); }); blue += d.line('M' + cx + ' ' + cy + 'L' + K0.join(' '), c.deep, 5);
    var drop = function (p, fill, st) { return d.shape('M' + p[0] + ' ' + f(p[1] - 13) + 'q9 11 9 16a9 9 0 0 1 -18 0q0 -5 9 -16z', fill, 1.4, st); };
    var side = [arc(KN[0] - 1, R[KN[1]]), arc(KN[0], R[KN[1]])];
    return { n: drops.length, K: K0, x: x, y: y, w: w, h: h, base: base, calm: d.line(side.join(''), '#7F92B8', 1.3) + drop(K0, '#DCE6F6'), drops: drops.map(function (p) { return drop(p, '#DCE6F6'); }).join(''), blue: blue, dropsB: drops.map(function (p) { return drop(p, '#8FB0E6', c.deep); }).join(''),
      torn: d.disc(K0[0], K0[1], 27, '#FBFCFF', 0) + d.line('M' + pt(KN[0] - .72, R[KN[1]]).join(' ') + 'q-16 6 -20 20M' + pt(KN[0] + .72, R[KN[1]]).join(' ') + 'q16 6 20 20M' + pt(KN[0], R[2] + 6).join(' ') + 'q8 6 3 14', c.red, 3) + drop([K0[0], K0[1] + 2], '#D9674C', c.red),
      fixed: d.line(side.join(''), c.ok, 2.6) + d.disc(K0[0], K0[1], 17, c.ok, 0) + d.line('M' + (K0[0] - 7) + ' ' + (K0[1] + 1) + 'l5 5 9 -11', '#fff', 3) };
  };

  // ---- the office of the detective: a room with a cork wall. F = its size, (RX, RY) = the middle of the floor. A photo is [column 0 to 7, row 0 to 2]
  var F = 2, RX = 440, RY = 488, U = 130, V = 32, H = 118, NO = [4, 2];
  var at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [Math.round((RX + F * q[0]) * 10) / 10, Math.round((RY + F * q[1]) * 10) / 10]; };
  var PH = function (c, r) { return [-114 + c * 29.6, 14 + r * 27]; };      // the upper left corner on the wall, 24 x 21
  var man = function (x, y, z, c) { return '<circle cx="' + x + '" cy="' + (y - 7.6 * z) + '" r="' + 2 * z + '" fill="#E2BFA4"/><path d="M' + (x - 3 * z) + ',' + y + ' v' + -2.6 * z + ' a' + 3 * z + ',' + 3 * z + ' 0 0 1 ' + 6 * z + ',0 v' + 2.6 * z + ' z" fill="' + c + '"/>'; };
  var CL = ['#A8604F', '#5E9698', '#8E78A8', '#7F9158', '#C08A4E', '#6484B4', '#B0757C'];
  // the picture in a photo, on a field w x h: one evening street, a lamp, a shop or not, one or two people
  k.photo = function (x, y, w, h, n, o) {
    o = o || {}; var z = h / 17, g = y + h - 2.4 * z, s = P.r(x, y, w, h, '#B9C8E4') + P.r(x, g, w, 2.4 * z, '#8496B8'), shop = o.shop || n % 3 === 0; if (shop) s += P.r(x + w * .46, y + 3 * z, w * .48, g - y - 3 * z, '#DCE5F4') + P.r(x + w * .52, y + 6.4 * z, w * .36, 4.6 * z, '#F1D58E') + P.r(x + w * .44, y + 3 * z, w * .52, 2 * z, '#B4705A'); else s += '<path d="M' + (x + w * .82) + ',' + g + ' V' + (y + 4 * z) + '" stroke="#5E7199" stroke-width="' + .8 * z + '"/><circle cx="' + (x + w * .82) + '" cy="' + (y + 4 * z) + '" r="' + 1.7 * z + '" fill="#F1D58E"/>';
    s += man(x + w * (shop ? .26 : .34), g + z, z, o.c || CL[n % 7]); if (o.two || !shop && n % 4 === 1) s += man(x + w * (o.two ? .58 : .56), g + z, z, CL[(n + 3) % 7]); return s;
  };
  K.D61Room = function (x, y) {
    var b = P.r(-121, 6, 243, 90, '#C79A6B', { s: 1, rx: 2 }) + P.r(-118, 9, 237, 84, '#DDB98E', { rx: 1 }), c, r;
    for (r = 0; r < 3; r++) for (c = 0; c < 8; c++) { if (c === NO[0] && r === NO[1]) continue; var p = PH(c, r); b += P.r(p[0], p[1], 24, 21, '#fff', { s: 1, w: .5, rx: .8 }) + k.photo(p[0] + 1.6, p[1] + 1.6, 20.8, 15.6, r * 8 + c) + '<circle cx="' + (p[0] + 12) + '" cy="' + (p[1] + .6) + '" r="1.300" fill="#5F82B4"/>'; }
    return P.room(x, y, U, V, H, P.T.sand || P.T.blue, b, '', null);
  };
  k.wall = { at: at, F: F, RX: RX, RY: RY, NO: NO,
    room: function (o) { return part(k.under(RX, RY, U, V, F) + draw('D61Room', RX, RY, F), KP(o)); },
    pin: function (c, r) { var p = PH(c, r); return at(p[0] + 12, V, H - p[1] - .6); }, mid: function (c, r) { var p = PH(c, r); return at(p[0] + 12, V, H - p[1] - 10.5); },
    // a frame around one photo, as it lies on the wall. m: how far outside
    frame: function (c, r, col, o, dash, w) { var p = PH(c, r), m = 1.6, C = [[-m, -m], [24 + m, -m], [24 + m, 21 + m], [-m, 21 + m]].map(function (q) { return at(p[0] + q[0], V, H - p[1] - q[1]).join(','); }); return part('<path class="own" d="M' + C.join(' L') + ' Z" fill="' + (dash ? '#F6ECDD' : 'none') + '" stroke="' + col + '" stroke-width="' + (w || 5) + '" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="9 7"' : '') + '/>', KP(Object.assign({ now: [] }, o))); },
    way: function (list) { var a = k.wall; return 'M' + list.map(function (q) { return a.pin(q[0], q[1]).join(','); }).join(' L'); },
    thread: function (list, o, c, w) { return part('<path class="own" d="' + k.wall.way(list) + '" fill="none" stroke="#fff" stroke-width="' + ((w || 4) + 3.5) + '" stroke-linecap="round" stroke-linejoin="round"/><path class="own" d="' + k.wall.way(list) + '" fill="none" stroke="' + (c || '#2F6FD8') + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>', KP(Object.assign({ now: [], cls: 'draw keep' }, o))); },
    man: function (o, look) { var p = at(-52, -18); return part(k.halo(p[0], p[1], 48, 22) + draw('Figure', p[0], p[1], F * 1.02, Object.assign({ pose: 'raise', top: '#8A7458', topD: '#6F5C45', wears: 'coat', hair: '#4A3325', pants: '#3F4B66', pantsD: '#323D56' }, look)), KP(o)) + part(k.label(p[0] - 10, p[1] + 78, 'Detective'), KP({ on: 0 })); } };
  // one photo, large and from the front, with its words below: 384 x 268
  k.bigPhoto = function (x, y, words, o, f) { f = f || {}; return part(k.hlr(x, y, 384, 268, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="384" height="268" rx="8"/><g class="own">' + k.photo(x + 16, y + 16, 352, 192, f.n || 0, f) + '</g>' + text(x + 192, y + 245, words, { a: 'middle', s: 'font-weight:650' }), KP(o)); };

  // ---- the box of Dynatrace: a pale blue field with its sign and name
  k.dyna = function (x, y, w, h, o, name, sub) { return part(k.hlr(x, y, w, h, 25) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="#EEF4FF" stroke="#5C7FC4" stroke-width="2.400"/></g>' + k.known(name ? 'database' : 'dynatrace', x + 42, y + 38, 44, name ? { c: '#3558A8' } : 0) + text(x + 74, y + 47, name || 'Dynatrace', { s: 'font-size:26px;font-weight:700' }) + (sub ? text(x + w - 22, y + 46, sub, { a: 'end', c: 'k', s: 'font-size:21px' }) : ''), KP(o)); };
  // a program that runs on a server: w x 62, with its blue part of OneAgent when it has one (k.agentPart)
  k.prog = function (x, y, w, n, o, f) { f = f || {}; return part(k.hlr(x, y, w, 62, 16) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="62" rx="11"/>' + k.known(W.SIGN[n] || n, x + 36, y + 31, 40) + text(x + 66, y + 39, f.name || n, { s: 'font-size:24px;font-weight:650' }), KP(o)); };
  k.known.add('oneagent', 'OneAgent', '#2F5FD0', '<g transform="scale(.66) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3" fill="#fff"/></g>');
  k.known.add('activegate', 'ActiveGate', '#3B6E9E', '<g transform="scale(.66) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M2.500 21h19"/><path d="M15 12.500h.01"/><path d="M8 21V7.500l8-1.500"/></g>');
  k.known.add('smartscape', 'Smartscape', '#4B6FB8', '<g transform="scale(.66) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.500" r="2.500"/><circle cx="5" cy="18.500" r="2.500"/><circle cx="19" cy="18.500" r="2.500"/><path d="M10.900 6.800L6.200 16.200M13.100 6.800l4.700 9.400M7.500 18.500h9"/></g>');
  k.known.add('dt-engine', 'Dynatrace Intelligence', '#4A4FA8', '<g transform="scale(.66) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v11"/><path d="M7.500 10L12 14.500 16.500 10"/><circle cx="12" cy="19" r="2.500" fill="#fff"/><path d="M4 4.500h4M16 4.500h4"/></g>');
  k.agentBlock = function (x, y, w, o, h) { h = h || 58; return part(k.hlr(x, y, w, h, 16) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11" fill="#DCE8FC" stroke="#2F5FD0" stroke-width="2.200"/></g>' + k.known('oneagent', x + 34, y + h / 2, 38) + text(x + 62, y + h / 2 + 8.500, 'OneAgent', { s: 'font-size:24px;font-weight:650' }), KP(o)); };
})();
