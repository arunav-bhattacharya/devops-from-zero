/* What only this film has. KIT.ist = X. The big picture: the namespace shop with three Pods (checkout and newsletter at the left, payments at the right) and the way of one call between them.
   It has the same places in each step; proxies, names, certificates, the closed pipe and the list come one after the other.
     X.geo({ x, y, w, pod, px })      the places: G.pod[name] = [x, y, w, h], G.app, G.px, G.out(name), G.in(name), G.way(name, 'door' | 'app'), G.back(name)
     X.frame(G, o, f)  X.pod(G, name, { box, wide, app, px, id, cert })  X.line(G, name, o, kind)  X.list(...)  X.status(...)
     X.row(y, x, w)                   the same three Pods side by side, for the steps with a long terminal
   Below them: the office of the comparison (steps 6 and 7) and the door with the letter slot (steps 1 and 29). */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, M = k.mesh, tx = M.tx, hl = M.hl, X = k.ist = {}, INK = '#1F2A44', OK = '#3F8F5F', BAD = '#B4553F', BLUE = '#2F6FD8';
  X.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // the picture stands lower while nothing is below it: until sentence m
  X.shift = function (id, n, mv, m) { if (mv && n === m) k.fly(id, mv, [[0, [0, 110], 1, 'cubic-bezier(.45,0,.2,1)'], [520, [0, 0], 1]]); else k.fly(id, false, [[0, [0, n < m ? 110 : 0], 1]]); };
  X.o = function (on, w, now, off) { var q = { on: on, wait: w || 0, now: now || [] }; if (off !== undefined) q.off = off; return q; };
  var o0 = X.o(0);
  X.APP = { checkout: ['tl-checkout', '#2F7F8C'], newsletter: ['newsletter', M.C.newsletter], payments: ['payments', M.C.payments], report: ['document', '#6B7486'] };
  k.APP.checkout = ['#2F7F8C', 'tl-checkout']; k.APP.newsletter = [M.C.newsletter, 'newsletter'];

  // ---- places
  X.PH = 108;
  X.geo = function (f) {
    f = f || {}; var x = f.x === undefined ? 96 : f.x, y = f.y === undefined ? 96 : f.y, w = f.w || 1088, pw = f.pod || 340, px = f.px || 112, h = X.PH, G = { x: x, y: y, w: w, h: 288, pw: pw, pxw: px, fs: f.fs || 22, small: pw < 300 };
    G.pod = { checkout: [x + 18, y + 42, pw, h], newsletter: [x + 18, y + 172, pw, h], payments: [x + w - 18 - pw, y + 112, pw, h] }; X.fill(G);
    G.out = function (n) { var p = G.pod[n]; return [p[0] + p[2], p[1] + 68]; }; G.in = function (n) { var p = G.pod.payments; return [p[0], p[1] + 68 + (n === 'checkout' ? -15 : n === 'newsletter' ? 15 : 0)]; };
    G.start = function (n) { var p = G.px[n]; return p[0] - 6; }; G.mid = (G.pod.checkout[0] + pw + G.pod.payments[0]) / 2;
    G.way = function (n, to) { var a = G.out(n), b = G.in(n), q = G.px.payments; return 'M' + a + ' L' + b + (to === 'door' ? ' H' + (b[0] - 2) : to === 'app' ? ' H' + (q[0] + q[2] + 4) : ''); };
    G.back = function (n) { var a = G.out(n), b = G.in(n); return 'M' + b + ' L' + a; }; return G;
  };
  X.fill = function (G) { G.app = {}; G.px = {}; G.wide = {}; Object.keys(G.pod).forEach(function (n) { var p = G.pod[n], aw = p[2] - 20 - 10 - G.pxw, L = n === 'payments' && !G.row; G.wide[n] = [p[0] + 10, p[1] + 36, p[2] - 20, p[3] - 46]; G.app[n] = [L ? p[0] + 20 + G.pxw : p[0] + 10, p[1] + 36, aw, p[3] - 46]; G.px[n] = [L ? p[0] + 10 : p[0] + 20 + aw, p[1] + 36, G.pxw, p[3] - 46]; }); return G; };
  // the three Pods side by side
  X.row = function (y, x, w, px) { x = x || 96; w = w || 1088; var pw = (w - 36 - 32) / 3, G = { x: x, y: y, w: w, h: 162, pw: pw, pxw: px || 112, fs: 22, row: 1, pod: {} }; ['checkout', 'newsletter', 'payments'].forEach(function (n, i) { G.pod[n] = [x + 18 + i * (pw + 16), y + 42, pw, X.PH]; }); return X.fill(G); };

  // ---- things
  X.frame = function (G, o, f) { f = f || {}; var c = f.c || '#7E93B8', s = f.t || 'shop', z = 22, h = f.h || G.h; return part(hl(G.x, G.y, G.w, h, 22) + '<g class="own"><rect x="' + G.x + '" y="' + G.y + '" width="' + G.w + '" height="' + h + '" rx="18" fill="' + (f.fill || '#F7F9FD') + '" stroke="' + c + '" stroke-width="2.200"' + (f.solid ? '' : ' stroke-dasharray="10 7"') + '/></g>' + k.known(f.icon || 'namespace', G.x + 32, G.y + 22, 30) + text(G.x + 54, G.y + 30, s, { s: 'font-size:' + z + 'px;font-weight:650' }), KP(o)); };
  // the name sign of a Pod, at the right of its head. kind: 'cert' = it is proven, 'bad'
  X.pill = function (xr, y, s, o, kind) { var c = kind === 'cert' ? OK : kind === 'bad' ? BAD : BLUE, w = k.tw2(s, 20, 650) + 46; return part('<rect class="hl" x="' + (xr - w - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="38" rx="17"/><g class="own"><rect x="' + (xr - w) + '" y="' + y + '" width="' + w + '" height="28" rx="14" fill="' + (kind === 'cert' ? '#E6F4EA' : kind === 'bad' ? '#FBE9E3' : '#fff') + '" stroke="' + c + '" stroke-width="2"/></g>' + k.known(kind === 'cert' ? 'certificate' : 'serviceaccount', xr - w + 18, y + 14, 23) + tx(xr - w + 34, y + 21, s, 20, INK, 650), KP(o)); };
  X.podBox = function (x, y, w, h, o, grey, name) { return part(hl(x, y, w, h, 18) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (grey ? '#F1F3F7' : '#EAF1FF') + '" stroke="' + (grey ? '#8A93A5' : '#326CE5') + '" stroke-width="2.200"/></g>' + k.known('pod', x + 23, y + 19, 26, grey ? { c: '#8A93A5' } : 0) + tx(x + 41, y + 26, name || 'Pod', 20, INK, 600), KP(o)); };
  X.app = function (q, n, o, fs) { var A = X.APP[n], z = q[2] < 175; return M.app(q[0], q[1], q[2], q[3], n, o, { sign: z ? undefined : A[0], c: A[1], fs: fs || (z ? 21 : 22) }); };
  X.pod = function (G, n, f) {
    var p = G.pod[n], s = ''; if (f.box) s += X.podBox(p[0], p[1], p[2], p[3], f.box); if (f.wide) s += X.app(G.wide[n], n, f.wide, G.fs); if (f.app) s += X.app(G.app[n], n, f.app);
    if (f.px) s += X.px(G, n, f.px); if (f.id) s += X.pill(p[0] + p[2] - 9, p[1] + 5, n, f.id); if (f.cert) s += X.pill(p[0] + p[2] - 9, p[1] + 5, n, f.cert, 'cert'); return s;
  };
  X.px = function (G, n, o) { var q = G.px[n]; return M.proxy(q[0], q[1], q[2], q[3], o, q[2] > 100 ? { t: 'proxy', fs: 21 } : { t: 0 }); };
  // the full picture at once. f.now = { 'newsletter': [...], 'payments.px': [...] }: when a part lights up. f.px, f.id, f.cert: 1 = there; f.list: options. o = the options of all of it
  X.shop = function (G, o, f) { f = f || {}; var N = f.now || {}, q = function (key) { return Object.assign({}, o, { now: N[key] || [] }); }, s = X.frame(G, q('frame'));
    (f.only || ['checkout', 'newsletter', 'payments']).forEach(function (n) { var z = { box: q(n + '.pod') }; z[f.px ? 'app' : 'wide'] = q(n); if (f.px) z.px = q(n + '.px'); if (f.id) z.id = q(n + '.id'); if (f.cert) z.cert = q(n + '.id'); s += X.pod(G, n, z); }); return s; };
  // the way: 'open' = a thin line, 'pipe' = closed (encrypted), 'red'
  X.line = function (G, n, o, kind) { var d = 'M' + (G.out(n)[0] + 3) + ',' + G.out(n)[1] + ' L' + (G.in(n)[0] - 3) + ',' + G.in(n)[1]; return X.wire(d, o, kind); };
  X.wire = function (d, o, kind) { return kind === 'pipe' ? k.pipe(d, OK, Object.assign({ now: [] }, o), { w: 22 }) : part('<g class="own"><path d="' + d + '" fill="none" stroke="' + (kind === 'red' ? BAD : '#8FA4C8') + '" stroke-width="' + (kind === 'red' ? 5 : 3.6) + '" stroke-linecap="round"' + (kind === 'dash' ? ' stroke-dasharray="3 9"' : '') + '/></g>', KP(Object.assign({ now: [] }, o))); };
  // a status, large: (x, y) = the middle. kind: 'bad', 'ok', '' ; z = the size of the number; sub = a small line
  X.status = function (x, y, s, kind, o, z, sub) { z = z || 40; var w = Math.max(k.tw2(s, z, 750) + z * .9, sub ? k.tw2(sub, 20, 600) + 32 : 0), h = z * 1.5 + (sub ? 26 : 0), c = kind === 'bad' ? BAD : kind === 'ok' ? OK : '#5F7BAA';
    return part('<rect class="hl" x="' + (x - w / 2 - 6) + '" y="' + (y - h / 2 - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="21"/><g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="16" fill="' + k.twoTone(c) + '"/></g>' + tx(x, y - h / 2 + z * 1.1, s, z, '#fff', 750, 'middle') + (sub ? tx(x, y + h / 2 - 13, sub, 20, '#fff', 600, 'middle') : ''), KP(o)); };
  // a list at the door: rows = [[name, options, 'ok' | 'bad' | '']]
  X.list = function (x, y, w, title, rows, o, f) { f = f || {}; var h = 46 + rows.length * 38; return part(hl(x, y, w, h, 14) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (f.dash ? '#FFF8F5' : '#fff') + '" stroke="' + (f.dash ? BAD : '#5F7BAA') + '" stroke-width="2.200"' + (f.dash ? ' stroke-dasharray="8 7"' : ' filter="url(#lift)"') + '/></g>' + (f.dash ? '' : k.known('role', x + 24, y + 23, 30)) + tx(x + (f.dash ? 16 : 46), y + 31, title, 21, f.dash ? '#8E3A26' : INK, 650), KP(o)) + rows.map(function (r, i) { var v = y + 44 + i * 38; return part('<rect class="hl" x="' + (x + 8) + '" y="' + v + '" width="' + (w - 16) + '" height="34" rx="8"/>' + (r[2] === 'ok' ? k.tick(x + 26, v + 17) : r[2] === 'bad' ? k.xmark(x + 26, v + 17) : '') + tx(x + (r[2] ? 46 : 18), v + 24, r[0], 21, INK, 600), KP(r[1])); }).join(''); };
  X.door = function (G, o, on2) { var p = G.pod.payments; return X.list(p[0] + 10, p[1] - 96, 236, 'May call', [['checkout', on2 || o, 'ok']], o); };
  X.istiod = function (x, y, w, o, sub, h) { h = h || 64; return part(hl(x, y, w, h, 16) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#EEF1FB" stroke="#3F63A8" stroke-width="2.400"/></g>' + k.known('istio', x + 36, y + h / 2, 42) + tx(x + 68, y + h / 2 + (sub ? -3 : 9), 'istiod', 26, INK, 700) + (sub ? tx(x + 68, y + h / 2 + 22, sub, 20, '#3A4866', 550) : ''), KP(o)); };
  X.kube = function (x, y, w, o, sub, h) { h = h || 64; return part(hl(x, y, w, h, 16) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#EAF1FF" stroke="#2B4FA6" stroke-width="2.400"/></g>' + k.known('cluster', x + 36, y + h / 2, 42) + tx(x + 68, y + h / 2 + (sub ? -3 : 9), 'Kubernetes', 25, INK, 700) + (sub ? tx(x + 68, y + h / 2 + 22, sub, 20, '#3A4866', 550) : ''), KP(o)); };
  X.sheet = function (x, y, w, h, o, inner, c) { return part(hl(x, y, w, h, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + (c ? '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.200"' + (c[2] ? ' stroke-dasharray="9 7"' : '') + '/></g>' : '') + (inner || ''), KP(o)); };
  X.RED = ['#FBEDE8', BAD]; X.GREEN = ['#E9F5EC', OK]; X.SKY = ['#EEF4FF', BLUE];
  X.seal = function (x, y, z) { var i, s = ''; for (i = 0; i < 12; i++) s += '<circle cx="' + (x + z * .86 * Math.cos(i * Math.PI / 6)).toFixed(1) + '" cy="' + (y + z * .86 * Math.sin(i * Math.PI / 6)).toFixed(1) + '" r="' + z * .26 + '" fill="' + OK + '"/>'; return '<g class="own"><path d="M' + (x - z * .5) + ',' + (y + z * .6) + ' l-' + z * .3 + ',' + z * 1.3 + ' l' + z * .5 + ',-' + z * .3 + ' l' + z * .3 + ',' + z * .4 + ' z M' + (x + z * .5) + ',' + (y + z * .6) + ' l' + z * .3 + ',' + z * 1.3 + ' l-' + z * .5 + ',-' + z * .3 + ' l-' + z * .3 + ',' + z * .4 + ' z" fill="#2B6B49"/>' + s + '<circle cx="' + x + '" cy="' + y + '" r="' + z * .84 + '" fill="' + OK + '"/><path d="M' + (x - z * .38) + ',' + (y + z * .04) + ' l' + z * .28 + ',' + z * .28 + ' l' + z * .5 + ',-' + z * .56 + '" fill="none" stroke="#fff" stroke-width="' + z * .18 + '" stroke-linecap="round" stroke-linejoin="round"/></g>'; };
  // the terminal below the picture, and its lines
  X.Y = function (i, y) { return (y || 398) + 64 + i * 31; };
  X.term = function (o, f) { f = f || {}; return t.term(f.x || 96, f.y || 398, f.w || 1088, f.h || 246, f.t || 'Terminal', o); };
  X.c = function (i, s, o, f) { f = f || {}; return t.cmd((f.x || 96) + 12, X.Y(i, f.y), (f.w || 1088) - 24, s, o, f.bad); };
  X.R = function (s) { return '<tspan fill="#F4A79A" font-weight="700">' + s + '</tspan>'; }; X.K = function (s) { return '<tspan fill="#7FD3A2" font-weight="700">' + s + '</tspan>'; }; X.H = function (s) { return '<tspan fill="#FFD479" font-weight="700">' + s + '</tspan>'; };
  // an editor with some lines of a file: rows = [[number, html, options]]
  X.file = function (x, y, w, name, rows, o) { var dx = rows.some(function (q) { return String(q[0]).length > 2; }) ? 12 : 0; return t.ide(x, y, w, 66 + rows.length * 34, name, Object.assign({}, o, { now: [] })) + rows.map(function (r, i) { return t.src(x + 12 + dx, y + 77 + i * 34, w - 24 - dx, r[0], r[1], Object.assign({}, o, { now: [] }, r[2])); }).join(''); };
  // a small sheet that goes from istiod to a proxy
  X.paper = function (id) { return part('<g id="' + id + '">' + M.paperS(0, 0, 1.05) + '</g>', { on: 0, cls: 'keep' }); };
  X.fly = function (id, mv, a, b, at, ms) { if (mv) k.fly(id, mv, [[0, a, 0], [at, a, 0], [at + 120, a, 1, 'cubic-bezier(.45,0,.2,1)'], [at + 120 + (ms || 900), b, 1]]); else k.fly(id, false, [[0, b, 1]]); };
  X.off = function (id) { k.fly(id, false, [[0, [0, 0], 0]]); };
  X.arrow = function (x1, y1, x2, y2, q, c) { var a = Math.atan2(y2 - y1, x2 - x1); return t.ar('M' + x1 + ',' + y1 + ' L' + (x2 - 12 * Math.cos(a)).toFixed(1) + ',' + (y2 - 12 * Math.sin(a)).toFixed(1), [x2, y2], q, c || k.NAVY, { a: a * 180 / Math.PI }); };
  X.stranger = function (x, y, z, o, name) { return k.ident.stranger(x, y, z, o, name === undefined ? 0 : name); };
})();

/* The office of the comparison: one corridor. At the left the badge office with a clerk, then the door of an office, then the door of the cash office with its reader. F = its size, (CX, CY) = the middle of its floor */
(function () {
  var k = KIT, P = PRO, K = P.K, part = k.part, KP = k.work.KP, draw = k.draw, X = k.ist, F = 1.5, CX = 640, CY = 420, N = 0;
  X.at = function (u, v, z) { var q = P.Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  var leaf = function (x, c) { return P.r(x - 3, 23, 48, 67, '#fff', { s: 1, rx: 1.5 }) + P.r(x, 26, 42, 64, c || '#8FA9CF', { s: 1, rx: 1 }) + P.r(x + 6, 32, 30, 20, '#A9BEDD', { rx: 1 }) + P.r(x + 6, 58, 30, 24, '#A9BEDD', { rx: 1 }) + P.r(x + 34, 54, 4, 4, '#2C3B5C', { rx: 2 }); };
  var hole = function (x) { return P.r(x - 3, 23, 48, 67, '#fff', { s: 1, rx: 1.5 }) + P.r(x, 26, 42, 64, '#33446B', { rx: 1 }) + '<path d="M' + x + ',26 l-20,7 V97 l20,-7 Z" fill="#8FA9CF" stroke="#24345A" stroke-width="1"/>'; };
  var reader = function (x, c) { return P.r(x, 44, 11, 17, '#2C3B5C', { rx: 2 }) + P.r(x + 2.5, 47, 6, 5, c || '#BFD0EE', { rx: 1 }); };
  // o.open: the cash office is open; o.r1, o.r2: the light of the two readers; o.list: the sheet at the cash office
  K.D59Hall = function (x, y, o) { o = o || {}; return P.room(x, y, 196, 54, 90, P.T.blue, P.r(-176, 14, 78, 30, '#fff', { s: 1, rx: 2 }) + P.r(-168, 22, 40, 3.4, '#8FA4C8') + P.r(-168, 30, 58, 3.4, '#C3D1E8') + leaf(-56) + reader(-4, o.r1) + (o.open ? hole(92) : leaf(92)) + reader(144, o.r2) + (o.list ? P.r(162, 36, 24, 32, '#fff', { s: 1, rx: 1 }) + P.r(166, 41, 14, 3, '#24345A') + P.r(166, 49, 16, 3, '#7FA487') : ''), P.view(-26, 16, 44, 30, 2), 0, { ground: 'tile' }); };
  K.D59Desk = function (x, y) { var O = P.OAK, s = P.shadow(x, y, -40, 40, -14, 14) + P.box(x, y, -36, 36, -10, 11, 0, 27, { t: O.t, l: '#F4F1EB', r: '#DDD8CF' }) + P.box(x, y, -40, 40, -13, 14, 27, 29.6, O); return s + P.box(x, y, -26, -6, -8, 8, 29.6, 32.4, { t: '#fff', l: '#E3E8F1', r: '#C9D2E2' }, { R: 1, w: .7 }) + P.box(x, y, 12, 26, -6, 6, 29.6, 35, { t: '#5F7BAA', l: '#46608C', r: '#3A5178' }, { R: 1, w: .7 }); };
  K.D59Clerk = function (x, y, o) { var p = P.Q(x, y, 2, 22), id = 'd59ck' + (++N), px = P.n(p[0]), py = P.n(p[1]); return '<clipPath id="' + id + '"><rect x="' + (px - 40) + '" y="' + (py - 90) + '" width="80" height="84"/></clipPath><g clip-path="url(#' + id + ')">' + K.Figure(p[0], p[1] + 14, Object.assign({ flip: 1 }, o.who)) + '</g>' + K.D59Desk(x, y); };
  X.hall = function (o, f) { return part(k.under(CX, CY, 196, 54, F) + draw('D59Hall', CX, CY, F, f || {}), KP(Object.assign({ now: [] }, o))); };
  X.clerk = function (o) { var c = X.at(-140, 6); return part(k.halo(c[0], c[1], 70, 32) + draw('D59Clerk', c[0], c[1], F, { who: { who: 'Helen' } }), KP(o)); };
  X.man = function (id, who, o, f) { return part('<g id="' + id + '">' + k.halo(0, 0, 34, 16) + draw('Figure', 0, 0, F, Object.assign({}, typeof who === 'string' ? { who: who } : who, f)) + '</g>', KP(o)); };
  // a badge, large: a card with a clip, a portrait, a name and "valid today" (o2)
  X.badge = function (x, y, name, who, o, o2) { var w = 320, h = 172, T = k.mesh.tx; return part(k.mesh.hl(x, y, w, h, 18) + '<g class="own"><rect x="' + (x + w / 2 - 34) + '" y="' + (y - 20) + '" width="68" height="34" rx="9" fill="#8FA2BF" stroke="#5F7393" stroke-width="1.800"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="#fff" stroke="#2F6FD8" stroke-width="2.600"/><rect x="' + (x + w / 2 - 18) + '" y="' + (y + 10) + '" width="36" height="9" rx="4.500" fill="#DCE5F4"/></g>' + k.known('person', x + 62, y + 92, 78) + T(x + 116, y + 66, 'Badge', 20, '#52627F', 600) + T(x + 116, y + 100, name, 27, '#1F2A44', 700), KP(o)) + part('<g class="own"><rect x="' + (x + 114) + '" y="' + (y + 116) + '" width="136" height="36" rx="18" fill="#E6F4EA" stroke="#3F8F5F" stroke-width="1.800"/></g>' + T(x + 182, y + 141, 'valid today', 20, '#1F5B3E', 650, 'middle'), KP(o2 || Object.assign({}, o, { now: [] }))); };
  // the reader, large: a dark device with a name on its display
  X.reader = function (x, y, o, name, o2) { var T = k.mesh.tx; return part(k.mesh.hl(x, y, 300, 128, 18) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="300" height="128" rx="18" fill="#2C3B5C"/><rect x="' + (x + 16) + '" y="' + (y + 46) + '" width="268" height="66" rx="10" fill="#EAF1FF"/></g>' + T(x + 20, y + 32, 'Reader', 21, '#fff', 650), KP(o)) + (name ? part(k.tick(x + 44, y + 79) + T(x + 68, y + 87, name, 25, '#1F5B3E', 700), KP(o2)) : ''); };
})();

/* The door with the letter slot, flat, for the last step: the state of the end of the opening. (x, y) = its corner, 400 x 300 */
(function () {
  var k = KIT, M = k.mesh, X = k.ist, INK = '#24345A', tx = M.tx, b = function (x, y, w, h, r, f, sw, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (sw === 0 ? '' : ' stroke="' + (st || INK) + '" stroke-width="' + (sw || 1.6) + '"') + '/>'; };
  X.letter = function (x, y, w, h, from, ok) { var c = ok ? ['#CFE8DF', '#2F7D55'] : ['#F6D5CB', '#A03E28']; return b(x, y, w, h, 5, c[0], 1.8) + '<path d="M' + x + ',' + (y + 4) + ' L' + (x + w / 2) + ',' + (y + h * .34) + ' L' + (x + w) + ',' + (y + 4) + '" fill="none" stroke="' + INK + '" stroke-width="1.400"/>' + b(x + w / 2 - 74, y + h - 44, 148, 34, 6, '#fff', 2.2, c[1]) + tx(x + w / 2, y + h - 20, from, 21, c[1], 700, 'middle'); };
  X.slotBack = function (x, y) { return b(x, y, 400, 226, 6, '#BFD0EE') + b(x - 22, y + 226, 444, 74, 3, '#F1F4F9', 1.2, '#A9B9D6'); };
  X.lamp = function (x, y, ok) { x += 347; y += 45; return '<circle cx="' + x + '" cy="' + y + '" r="17" fill="' + (ok ? '#3FAF72' : '#B4553F') + '"/><path d="' + (ok ? 'M' + (x - 8) + ',' + y + ' l6,6 l11,-12' : 'M' + (x - 6) + ',' + (y - 6) + ' l12,12 m0,-12 l-12,12') + '" fill="none" stroke="#fff" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/>'; };
  X.slotFront = function (x, y) { return b(x, y, 400, 112, 6, '#BFD0EE') + b(x + 100, y + 14, 200, 38, 5, '#fff') + tx(x + 200, y + 41, 'payments', 23, INK, 700, 'middle') + b(x + 316, y + 14, 62, 62, 8, '#2C3B5C') + '<circle cx="' + (x + 347) + '" cy="' + (y + 45) + '" r="17" fill="#8FA2BF"/>' + b(x + 70, y + 88, 260, 26, 5, '#2C3B5C') + b(x + 78, y + 95, 244, 10, 4, '#8FA2BF', 0); };
})();
