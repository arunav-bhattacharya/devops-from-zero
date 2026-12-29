/* What only this film has. The script stands at the left and the API at the right in all steps, and the 112 repositories are 112 small squares, five in a column, the newest at the left.
   AP.each(n, f)                 a go for the sentences 0 to n
   AP.script(x, y, w, h, o, f)   the file gh_repos.py as a tile          AP.hub(x, y, w, h, o, name)   GitHub as a tile
   AP.code(x, y, n, o, z)        a status code: green for 200, red for all others
   AP.row(id, y, P, o)           the frames of the pages and the squares in five groups that move: id + 0 to 4. AP.lay(id, how, mv, at) sets them: 'one' (one row), 'four' (30, 30, 30, 22), 'two' (100, 12)
   AP.paint(id, pick, colour, o) squares in another colour, for AP.row. They move with their group
   AP.sheet(x, y, w, h, title, o, f)     a white sheet with a head line
   AP.zoom(x, y, z, s)           a drawing z times as large, its corner at x, y
   AP.binder(d, x, y, what)      the ring binder of the opening: 'board' | 'first' | 'stuck' | 'open' (four pages) | 'two' (the two pages of 100 and 12)
   AP.door(x, y, w, h, name, sub, o, open)     a door, for people or for programs */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, draw = k.draw, text = k.text, KP = t.KP, B = t.B, E = 'cubic-bezier(.45,0,.2,1)', GOOD = '#3F8F5F', BAD = '#B4553F', T20 = 'font-size:20px;font-weight:600';
  var AP = window.AP = { E: E, GOOD: GOOD, BAD: BAD, BLUE: '#4680DB', GREY: '#C5D2E8', T20: T20 };
  var ln = function (s) { return '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round">' + s + '</g>'; };
  k.known.add('bucket', 'Bucket', '#4F8A3C', ln('<path d="M4 6h16l-2.200 14.500a1.500 1.500 0 0 1-1.500 1.300H7.700a1.500 1.500 0 0 1-1.500-1.300z"/><ellipse cx="12" cy="6" rx="8" ry="2.800"/>'));
  k.known.add('aws', 'AWS', '#242F3E', '<text x="0" y="1.500" text-anchor="middle" style="font-size:9px;font-weight:750;fill:#fff;letter-spacing:-.3px">aws</text><path d="M-6.500,4 q6.500,4.300 12.500,.6 m-2.300,-.9 l2.600,.5 l-.7,2.500" fill="none" stroke="#FF9900" stroke-width="1.300" stroke-linecap="round" stroke-linejoin="round"/>');
  k.known.add('pay', 'Payment service', '#6B5AA0', ln('<rect x="2.500" y="5" width="19" height="14" rx="2.500"/><path d="M2.500 10h19M6 15h4"/>'));
  k.known.add('chat16', 'Chat', '#2F7F8C', ln('<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 8.500h8M8 12h5"/>'));
  k.known.add('clock16', 'Time limit', '#A8683C', ln('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>'));
  k.known.add('again', 'Retry', '#3F74C4', ln('<path d="M20 11a8 8 0 1 0-2.300 6.200M20 4v7h-7"/>'));
  k.known.add('standin', 'Stand-in', '#7A5FB4', ln('<rect x="4" y="4" width="16" height="16" rx="3" stroke-dasharray="3.500 3.200"/><path d="M9 12h6M12 9v6"/>'));
  k.known.add('shop', 'Fjord Shop', '#2F7F8C', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.500" cy="20.500" r="1.300" fill="#fff"/><circle cx="18" cy="20.500" r="1.300" fill="#fff"/><path d="M2 3h2.600l2.700 12.200a1.800 1.800 0 0 0 1.800 1.400h8.700a1.800 1.800 0 0 0 1.800-1.400L21.200 7H5.600"/></g>');
  k.known.add('json', 'JSON', '#8A6A2A', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/></g>');
  var bx = function (x, y, w, h, r, fill, sw, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; };
  k.pen = { c: { pale: '#F4F7FC', blue: '#DCE6F6', mid: '#BFD0EE', deep: '#2E5FB4', clay: '#F6D5CB', red: '#B24A31', green: '#CFE8DF', ok: '#2F7D55', ink: '#24345A' }, box: bx, many: function (n, f) { for (var o = '', q = 0; q < n; q++) o += f(q); return o; },
    line: function (d, c, sw, dash) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; },
    shape: function (d, fill, sw, st) { return '<path d="' + d + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linejoin="round"') + '/>'; },
    disc: function (x, y, r, fill, sw, st) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; } };

  AP.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  AP.zoom = function (x, y, z, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')">' + s + '</g>'; };
  var hl = AP.hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r + 6) + '"/>'; };
  AP.script = function (x, y, w, h, o, sub) { var c = x + w / 2, z = Math.min(64, h * .46), m = y + h / 2 - (sub ? 14 : 0); return part(hl(x, y, w, h, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>' + k.known('source', c, m - 16, z) + '<text class="mono" x="' + c + '" y="' + (m + z / 2 + 14) + '" text-anchor="middle" style="font-size:20px">gh_repos.py</text>' + (sub ? text(c, m + z / 2 + 42, sub, { a: 'middle', c: 'k', s: 'font-size:20px' }) : ''), KP(o)); };
  AP.hub = function (x, y, w, h, o, sub) { var c = x + w / 2, z = Math.min(64, h * .46), m = y + h / 2 - (sub ? 14 : 0); return part(hl(x, y, w, h, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>' + k.known('github', c, m - 16, z) + text(c, m + z / 2 + 15, 'GitHub', { a: 'middle', s: 'font-weight:650' }) + (sub ? text(c, m + z / 2 + 42, sub, { a: 'middle', c: 'k', s: 'font-size:20px' }) : ''), KP(o)); };
  AP.code = function (x, y, n, o, z, id) { return k.exit(x, y, n, o, { z: z || 60, c: n === 200 ? GOOD : BAD, id: id }); };
  AP.sheet = function (x, y, w, h, title, o, f) { f = f || {}; return part(hl(x, y, w, h, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>' + (title ? k.head(x, y, w, f.icon || 'document', title, f.c || '#EDF1F8') : ''), KP(o)); };
  AP.mono = function (x, y, s, o, f) { f = f || {}; return part('<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (f.a ? ' text-anchor="' + f.a + '"' : '') + ' style="font-size:' + (f.z || 20) + 'px' + (f.c ? ';fill:' + f.c : '') + '">' + s + '</text>', KP(o)); };
  // a request or an answer that goes along a line, and stays away in each other sentence
  AP.go = function (id, d, mv, at, ms) { k.along(id, d, mv, at, ms || 800); };

  // ---- the 112 squares, five in a column. Groups: page 1, page 2, page 3, the first two columns of page 4, its last three columns
  var G = [[0, 6], [6, 6], [12, 6], [18, 2], [20, 3]], R = {};
  AP.of = function (i) { var c = Math.floor(i / 5), g = 0; while (g < 4 && c >= G[g + 1][0]) g++; return g; };
  AP.span = function (a, b) { var l = [], i; for (i = a; i < b; i++) l.push(i); return l; };
  AP.setup = function (id, y, W, f) { f = f || {}; var x0 = f.x || 96, gap = f.gap || 26, pad = f.pad || 12, pt = (W - 3 * gap - 8 * pad + 7) / 23.0, z = pt - Math.max(4, pt * .17); pt = (W - 3 * gap - 8 * pad + 4 * (pt - z)) / 23; z = pt - Math.max(4, pt * .17);
    var r = R[id] = { y: y, W: W, x0: x0, gap: gap, pad: pad, pt: pt, z: z, top: f.top === undefined ? 46 : f.top }, x = x0, box = function (c) { return c * pt - (pt - z) + 2 * pad; };
    r.h = r.top + 5 * pt - (pt - z) + 2 * pad; r.four = []; r.boxes4 = [6, 6, 6, 5].map(function (c) { var b = [x, box(c)]; x += box(c) + gap; return b; });
    r.boxes4.forEach(function (b) { r.four.push(b[0] + pad); }); r.four.push(r.four[3] + 2 * pt);
    var w1 = 23 * pt - (pt - z) + 2 * pad, a = x0 + (W - w1) / 2; r.box1 = [a, w1]; r.one = G.map(function (g) { return a + pad + g[0] * pt; });
    var w2 = box(20) + gap * 2 + box(3), e = x0 + (W - w2) / 2; r.boxes2 = [[e, box(20)], [e + box(20) + gap * 2, box(3)]]; r.two = G.map(function (g, i) { return i < 4 ? e + pad + g[0] * pt : e + box(20) + gap * 2 + pad; });
    return r; };
  AP.frame = function (id, how, n, title, o, f) { var r = R[id], b = how === 'one' ? r.box1 : r[how === 'two' ? 'boxes2' : 'boxes4'][n]; f = f || {}; return part(hl(b[0], r.y, b[1], r.h, 14) + '<rect class="sheet" x="' + b[0] + '" y="' + r.y + '" width="' + b[1] + '" height="' + r.h + '" rx="14"/>' + (title ? text(b[0] + r.pad + 4, r.y + 34, title, { s: 'font-weight:650' }) : ''), KP(o)); };
  AP.count = function (id, how, n, s, o, c) { var r = R[id], b = how === 'one' ? r.box1 : r[how === 'two' ? 'boxes2' : 'boxes4'][n]; return part('<text x="' + (b[0] + b[1] - r.pad - 2) + '" y="' + (r.y + 36) + '" text-anchor="end" style="font-size:28px;font-weight:700;fill:' + (c || '#1F2A44') + '">' + s + '</text>', KP(o)); };
  AP.edge = function (id, how, n, c, o) { var r = R[id], b = r[how === 'two' ? 'boxes2' : 'boxes4'][n]; return part('<rect class="own" x="' + b[0] + '" y="' + r.y + '" width="' + b[1] + '" height="' + r.h + '" rx="14" fill="none" stroke="' + c + '" stroke-width="3.400"/>', KP(Object.assign({ now: [] }, o))); };
  AP.box = function (id, how, n) { var r = R[id], b = how === 'one' ? r.box1 : r[how === 'two' ? 'boxes2' : 'boxes4'][n]; return { x: b[0], y: r.y, w: b[1], h: r.h, c: b[0] + b[1] / 2 }; };
  // the squares: list = [[pick, colour, options, ring], ...], one over the other. Each group is drawn at x = 0 and moved
  AP.squares = function (id, list) { var r = R[id], s = ''; G.forEach(function (g, q) { s += '<g id="' + id + q + '">' + list.map(function (l) { var p = l[0].filter(function (i) { return AP.of(i) === q; }); return p.length ? part('<g class="own">' + p.map(function (i) { var c = Math.floor(i / 5) - g[0]; return '<rect x="' + (c * r.pt).toFixed(2) + '" y="' + (r.y + r.top + r.pad - (r.top ? 2 : 0) + (i % 5) * r.pt).toFixed(2) + '" width="' + r.z.toFixed(2) + '" height="' + r.z.toFixed(2) + '" rx="' + (r.z * .2).toFixed(1) + '" fill="' + l[1] + '"' + (l[3] ? ' stroke="' + l[3] + '" stroke-width="3"' : '') + '/>'; }).join('') + '</g>', KP(l[2])) : ''; }).join('') + '</g>'; }); return s; };
  AP.lay = function (id, how, mv, at, from, ms) { var r = R[id]; G.forEach(function (g, q) { if (!mv || !from) k.fly(id + q, false, [[0, [r[how][q], 0], 1]]); else k.fly(id + q, mv, [[0, [r[from][q], 0], 1], [at, [r[from][q], 0], 1, E], [at + (ms || 900), [r[how][q], 0], 1]]); }); };
  AP.at = function (id, how, i) { var r = R[id], q = AP.of(i); return [r[how][q] + (Math.floor(i / 5) - G[q][0]) * r.pt + r.z / 2, r.y + r.top + r.pad - (r.top ? 2 : 0) + (i % 5) * r.pt + r.z / 2]; };

  // ---- a door in the wall of a house of software
  AP.door = function (x, y, w, h, name, sub, o, f) { f = f || {}; var c = f.bad ? ['#F6E4DE', '#C98F80'] : f.ok ? ['#E1F0E6', '#6FA684'] : ['#DCE6F6', '#7F95BD'], dw = f.dw || 74; return part(hl(x, y, w, h, 14) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/><rect x="' + (x + 14) + '" y="' + (y + 12) + '" width="' + dw + '" height="' + (h - 12) + '" rx="5" fill="' + (f.open ? '#24345A' : '#fff') + '" stroke="' + c[1] + '" stroke-width="2"/>' + (f.open ? '<path d="M' + (x + 14) + ',' + (y + 12) + ' l' + dw * .36 + ',10 V' + (y + h - 8) + ' L' + (x + 14) + ',' + (y + h) + ' Z" fill="#fff" stroke="' + c[1] + '" stroke-width="1.600"/>' : '<circle cx="' + (x + dw) + '" cy="' + (y + h / 2 + 6) + '" r="4.500" fill="' + c[1] + '"/>') + '</g>' + text(x + dw + 32, y + h / 2 + (sub ? -4 : 8), name, B) + (sub ? text(x + dw + 32, y + h / 2 + 28, sub, { c: 'k' }) : ''), KP(o)); };

  // ---- the ring binder, 345 wide and 312 high, from the front
  AP.binder = function (d, x, y, what) {
    var c = d.c, i, s = '', ring = function (yy) { return d.line('M' + (x + 148) + ' ' + yy + 'c4 -15 45 -15 49 0', c.ink, 5) + d.line('M' + (x + 148) + ' ' + yy + 'c4 -15 45 -15 49 0', '#A9B6CD', 2.4); };
    if (what === 'board') return d.box(x, y, 345, 312, 12, c.deep) + d.box(x + 9, y + 9, 146, 294, 6, c.pale, 1) + d.box(x + 190, y + 9, 146, 294, 6, c.pale, 1) + d.box(x + 159, y + 1, 27, 310, 0, c.mid, 1.2);
    if (what === 'first') return d.box(x + 184, y + 16, 146, 180, 4, '#fff', 1.6) + d.many(4, function (q) { return d.box(x + 204, y + 128 + q * 15, [104, 86, 98, 60][q], 5, 2.5, '#BFD0EE', 0); }) + ring(y + 50) + ring(y + 152);
    if (what === 'stuck') { for (i = 2; i >= 0; i--) s += d.box(x + 184, y + 160 + i * 33, 146, 67, 4, c.clay, 1.6, c.red); return s; }
    if (what === 'two') return d.box(x + 17, y + 16, 146, 276, 4, '#fff', 1.6) + d.box(x + 184, y + 16, 146, 276, 4, '#fff', 1.6) + ring(y + 50) + ring(y + 262);
    [[17, 16], [184, 16], [17, 160], [184, 160]].forEach(function (q) { s += d.box(x + q[0], y + q[1], 146, 132, 4, '#fff', 1.6); }); return s + ring(y + 50) + ring(y + 262);
  };

  // ---- the telephone: a shop at the left, a storeroom at the right
  K.D16Shop = function (x, y) { var j = function (u, h, c) { return P.r(u, h - 13, 9, 13, c, { s: 1, w: .7, rx: 2 }); }, b = P.r(-8, 30, 60, 2.6, '#C0AD95', { s: 1 }) + P.r(-8, 52, 60, 2.6, '#C0AD95', { s: 1 }) + j(-4, 30, '#8DA3C4') + j(9, 30, '#C9D3E6') + j(22, 30, '#A9CAC6') + j(36, 30, '#8DA3C4') + j(-2, 52, '#A9CAC6') + j(14, 52, '#8DA3C4') + j(30, 52, '#C9D3E6'); return P.room(x, y, 66, 44, 82, P.T.blue, b, P.view(-22, 18, 40, 32, 2), null); };
  K.D16Store = function (x, y) { var s = P.room(x, y, 66, 44, 82, P.T.navy, '', '', null), S = { t: '#D5DFEE', l: '#8DA3C4', r: '#6E86AB' }, C = [{ t: '#E9DDCD', l: '#D6C5AF', r: '#C0AD95' }, { t: '#D5DFEE', l: '#A9BAD4', r: '#8DA3C4' }], z, i; [-14, 58].forEach(function (u) { s += P.box(x, y, u, u + 2.4, 38, 40, 0, 72, S); });
    [8, 30, 52].forEach(function (h, j) { s += P.box(x, y, -14, 60, 24, 40, h - 2, h, S); for (i = 0; i < 4; i++) if ((i + j) % 4 !== 3) s += P.box(x, y, -10 + i * 17.5, 3 + i * 17.5, 27, 38, h, h + 12, C[(i + j) % 2]); }); [-14, 58].forEach(function (u) { s += P.box(x, y, u, u + 2.4, 24, 26, 0, 72, S); }); return s; };
  K.D16Table = function (x, y) { var O = P.OAK; return P.shadow(x, y, -26, 26, -11, 11) + P.box(x, y, -23, 23, -8, 8, 0, 27, { t: O.t, l: '#F4F1EB', r: '#DDD8CF' }) + P.box(x, y, -26, 26, -11, 11, 27, 30.500, O) + P.box(x, y, -19, -7, -6, 6, 30.500, 31.300, { t: '#FFFFFF', l: '#E3E8F1', r: '#C9D2E2' }, { R: 1, w: .8 }) + P.box(x, y, 7, 18, -5, 5, 30.500, 34, { t: '#46536E', l: '#36425C', r: '#2A3550' }, { R: 1.5, w: .8 }); };
  var RM = AP.RM = { shop: [296, 326], store: [984, 326], F: 1.56 };
  AP.pos = function (room, u, v, z) { var q = Q(0, 0, u, v, z || 0), r = RM[room]; return [r[0] + RM.F * q[0], r[1] + RM.F * q[1]]; };
  AP.room = function (room, o) { var r = RM[room]; return part(k.under(r[0], r[1], 66, 44, RM.F) + draw(room === 'shop' ? 'D16Shop' : 'D16Store', r[0], r[1], RM.F), KP(o)); };
  AP.man = function (id, room, u, v, look, o) { var p = AP.pos(room, u, v); return part('<g id="' + id + '">' + k.halo(p[0], p[1], 40, 18) + draw('Figure', p[0], p[1], RM.F * 1.04, look) + '</g>', KP(o)); };
  AP.table = function (room, u, v, o) { var p = AP.pos(room, u, v); return part(draw('D16Table', p[0], p[1], RM.F), KP(o)); };
  // the telephone line between the two rooms
  AP.WIRE = 'M470,248 C560,292 720,292 810,248';
  AP.wire = function (o, c) { return part('<g class="own"><path d="' + AP.WIRE + '" fill="none" stroke="' + (c || '#5F7FB4') + '" stroke-width="5" stroke-linecap="round"/><circle cx="470" cy="248" r="8" fill="' + (c || '#5F7FB4') + '"/><circle cx="810" cy="248" r="8" fill="' + (c || '#5F7FB4') + '"/></g>', KP(o)); };

  // ---- the code of gh_repos.py, line by line (labs/repo-list/steps)
  var D = k.tokd;
  AP.ONE = [[20, D.k('def') + ' ' + D.f('all_repos') + '(org):'], [21, '    repos, link = ask(f' + D.s('"{API}/orgs/{org}/repos?sort=created"') + ')'], [22, '    ' + D.k('return') + ' repos']];
  AP.ALL = [[27, D.k('def') + ' ' + D.f('all_repos') + '(org):'], [28, '    repos = []'], [29, '    url = f' + D.s('"{API}/orgs/{org}/repos?sort=created"')], [30, '    ' + D.k('while') + ' url:'], [31, '        page, link = ask(url)'], [32, '        repos += page'], [33, '        url = next_page(link)'], [34, '    ' + D.k('return') + ' repos']];
})();
KIT.LINES['$ '] = ' ';      // a prompt that waits
