/* What only this film has: the four services and the store in one row, the request that goes along them, a bar that grows, the page of Jaeger, a clock, the four connections, and the depots of the comparison. All is in KIT.tr (TR). */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, KP = t.KP, LG = k.logs, INK = '#1F2A44', MUT = '#52627F', TR = k.tr = {}, E = 'cubic-bezier(.45,0,.2,1)';
  var no = function (o) { return Object.assign({}, o, { now: [] }); }, esc = function (s) { return String(s).replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  TR.esc = esc;
  k.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // a group that stands d away until sentence N and then moves to its place: a step with few things at its start is in the middle
  k.lift = function (id, mv, n, N, d) { if (mv && n === N) k.fly(id, mv, [[0, d, 1, E], [520, [0, 0], 1]]); else k.fly(id, false, [[0, n < N ? d : [0, 0], 1]]); };
  k.pill = function (x, y, s, kind, o) { var w = k.tw2(s, 22, 650) + 62, c = kind === 'bad' ? ['#F8E4DE', '#C4573F', '#8E3A26'] : ['#E3F2E9', '#3F8F5F', '#1F5B3E']; return part('<rect class="hl" x="' + (x - w / 2 - 5) + '" y="' + (y - 26) + '" width="' + (w + 10) + '" height="52" rx="26"/><g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="21" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/><text x="' + (x - w / 2 + 44) + '" y="' + (y + 7.6) + '" style="font-size:22px;font-weight:650;fill:' + c[2] + '">' + s + '</text></g>' + (kind === 'bad' ? k.xmark(x - w / 2 + 24, y) : k.tick(x - w / 2 + 24, y)), KP(o)); };
  k.known.add('seat', 'Seat', '#7A5AB8', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.500a.5.5 0 0 1-.5.500h-9a.5.5 0 0 1-.5-.500V11a2 2 0 0 0-4 0z"/><path d="M5 18v2M19 18v2"/></g>');
  k.known.add('payment', 'Payment', '#A8801C', '<g transform="scale(.64) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></g>');
  k.known.add('price', 'Price', '#2A8C9A', '<g transform="scale(.64) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M12.600 2.600A2 2 0 0 0 11.200 2H4a2 2 0 0 0-2 2v7.200a2 2 0 0 0 .6 1.400l8.700 8.700a2.400 2.400 0 0 0 3.400 0l6.600-6.600a2.400 2.400 0 0 0 0-3.400z"/><path d="M7.500 7.500h.01"/></g>');

  // the colour and the sign of each service. The bars of a service have its colour
  var SV = TR.SV = { ticket: ['#2F6FD8', 'tickets'], price: ['#2A8C9A', 'price'], seat: ['#7A5AB8', 'seat'], payment: ['#A8801C', 'payment'] };
  TR.svc = function (x, y, w, h, n, o, f) { f = f || {}; return part(LG.hl(x, y, w, h, 14) + k.crate(x, y, w, h, n, { sign: SV[n][1], fs: f.fs || 23, c: SV[n][0], sub: f.sub }), KP(o)); };
  TR.store = function (x, y, w, h, o, f) { f = f || {}; var tw = k.tw2('store', 24, 650), a = x + (w - tw - 54) / 2; return part(LG.hl(x, y, w, h, 16) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" stroke="#7F8FAE" stroke-width="2.200"/></g>' + k.known('redis', a + 20, y + h / 2 + (f.dy || 0), 42) + LG.tx(a + 54, y + h / 2 + 8 + (f.dy || 0), 'store', 24, INK, 650), KP(o)); };
  // the row of the big picture: four services and the store. TR.X(i) = the middle of the box i
  TR.X = function (i) { return 194 + i * 223; };
  var NAMES = TR.NAMES = ['ticket', 'price', 'seat', 'payment'];
  TR.row = function (y, h, o) { return NAMES.map(function (n, i) { return TR.svc(TR.X(i) - 98, y, 196, h, n, o(i, n)); }).join('') + TR.store(TR.X(4) - 98, y, 196, h, o(4, 'store')); };
  TR.rail = function (y, top, o) { return part('<g class="own"><path d="M194,' + y + ' H1086" stroke="#C6D3E8" stroke-width="7" stroke-linecap="round"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<path d="M' + TR.X(i) + ',' + top + ' V' + y + '" stroke="#C6D3E8" stroke-width="7" stroke-linecap="round"/><circle cx="' + TR.X(i) + '" cy="' + y + '" r="8" fill="#fff" stroke="#8DA3C4" stroke-width="3"/>'; }).join('') + '</g>', KP(o)); };
  // the request: a small card with its number, its middle at 0, 0. Move it with k.fly
  TR.req = function (id, s, o, c) { var w = k.tw2(s, 22, 700) + 34; return part('<g id="' + id + '"><g class="own"><rect x="' + -w / 2 + '" y="-20" width="' + w + '" height="40" rx="11" fill="' + k.twoTone(c || '#1F3A78') + '" stroke="#fff" stroke-width="2.600"/><text x="0" y="7.800" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">' + s + '</text></g></g>', Object.assign({ cls: 'keep' }, o)); };
  // the way of the request: from = the box where it stands, keys = [[ms, box, ms of the way], ...]
  TR.ride = function (id, y, mv, from, keys) { var at = from, K = [[0, [TR.X(from), y], 1]]; (keys || []).forEach(function (q) { K.push([q[0], [TR.X(at), y], 1, E], [q[0] + (q[2] || 380), [TR.X(q[1]), y], 1]); at = q[1]; }); if (!mv) K = [[0, [TR.X(at), y], 1]]; k.fly(id, mv, K); };

  // a bar that grows from its left end: TR.grow(id, w, mv, at, ms) in each go. in: words in the bar, out: words beside it
  TR.bar = function (id, x, y, w, h, c, o, f) { f = f || {}; var r = Math.min(6, w / 2, h / 2); return part('<rect class="hl' + (f.bad ? ' hbad' : '') + '" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="9"/><clipPath id="' + id + 'c"><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '"/></clipPath><g clip-path="url(#' + id + 'c)"><g id="' + id + '" class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>' + (f['in'] ? '<text x="' + (f.left ? x + 12 : x + w - 12) + '" y="' + (y + h / 2 + 7.2) + '"' + (f.left ? '' : ' text-anchor="end"') + ' style="font-size:' + (f.z || 20) + 'px;font-weight:650;fill:#fff">' + f['in'] + '</text>' : '') + '</g></g>' + (f.out ? LG.tx(x + w + 10, y + h / 2 + 7.2, f.out, f.z || 20, MUT, 600) : ''), KP(o)); };
  TR.grow = function (id, w, mv, at, ms) { if (!mv || at === undefined) k.fly(id, false, [[0, [0, 0], 1]]); else k.fly(id, mv, [[0, [-w - 2, 0], 1], [at, [-w - 2, 0], 1, 'cubic-bezier(.3,0,.5,1)'], [at + ms, [0, 0], 1]]); };

  // ---- the page of Jaeger. rows of the real runs: start, length in ms, the words of the length
  TR.ROWS = [['ticket', 'POST /orders/<order>', 0], ['ticket', 'GET', 1], ['price', 'GET /price/<order>', 2], ['ticket', 'GET', 1], ['seat', 'GET /seat/<order>', 2], ['ticket', 'POST', 1], ['payment', 'POST /payment/<order>', 2], ['ticket', 'SET', 1]];
  TR.GOOD = { id: '95bc4b1', dur: '36.8 ms', total: 36.8, ticks: ['0', '9.2 ms', '18.4 ms', '27.6 ms', '36.8 ms'], t: [[0, 36.8, '36.8 ms'], [.6, 1.9, '1.9 ms'], [1.6, .45, '450 µs'], [2.7, 1.7, '1.7 ms'], [3.5, .47, '465 µs'], [4.7, 31.5, '31.5 ms'], [5.4, 30.1, '30.1 ms'], [36.3, .27, '267 µs']] };
  TR.SLOW = { id: '5f62b22', dur: '7.9 s', total: 7861.1, ticks: ['0', '2.0 s', '3.9 s', '5.9 s', '7.9 s'], t: [[0, 7861.1, '7.9 s'], [1.4, 7.7, '7.7 ms'], [5.5, 1.6, '1.6 ms'], [9.4, 7.1, '7.1 ms'], [13.5, 1.2, '1.2 ms'], [17.4, 50.5, '50.5 ms'], [21.2, 45.2, '45.2 ms'], [68.2, 7792.5, '7.8 s']] };
  TR.HEAD = 128; TR.RH = 34;
  TR.jaegerH = 128 + 8 * 34 + 8;
  // f.ro(i) = the options of the row i, f.bo(i) = of its bar. It gives { s, X(ms), y(i), bx, bw }
  TR.jaeger = function (p, x, y, w, D, o, f) {
    f = f || {}; var H = TR.jaegerH, nx = 446, bx = x + nx, bw = w - nx - 20, X = function (v) { return bx + bw * v / D.total; }, ry = function (i) { return y + 128 + i * 34; }, tk = '', s;
    D.ticks.forEach(function (q, i) { var a = bx + bw * i / 4; tk += '<path d="M' + a + ',' + (y + 98) + ' V' + (y + H - 6) + '" stroke="#DCE3EE" stroke-width="1.500"/>' + LG.tx(i === 4 ? a : i ? a + 6 : a + 4, y + 118, q, 20, MUT, 560, i === 4 ? 'end' : ''); });
    s = part(LG.hl(x, y, w, H, 20) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="14" fill="#fff" stroke="#C9D3E3" stroke-width="1.600" filter="url(#lift)"/><path d="M' + x + ',' + (y + 46) + ' V' + (y + 14) + ' a14,14 0 0 1 14,-14 H' + (x + w - 14) + ' a14,14 0 0 1 14,14 V' + (y + 46) + ' Z" fill="#1F4B6E"/>' + LG.tx(x + 56, y + 31, 'Jaeger', 23, '#fff', 650) + LG.tx(x + w - 20, y + 31, 'localhost:16686', 20, '#CFE0EC', 560, 'end') + '</g>' + k.known('jaeger', x + 30, y + 23, 30)
      + LG.tx(x + 20, y + 80, 'ticket: POST /orders/' + esc('<order>'), 24, INK, 650) + LG.mo(x + 20 + k.tw2('ticket: POST /orders/<order>', 24, 650) + 16, y + 80, D.id, 20, MUT) + LG.tx(x + w - 20, y + 80, 'Duration ' + D.dur + ' · Services 4 · Total Spans 8', 21, MUT, 600, 'end') + '<g class="own">' + tk + '<path d="M' + (x + 1) + ',' + (y + 98) + ' H' + (x + w - 1) + '" stroke="#DCE3EE" stroke-width="1.500"/></g>', KP(o));
    TR.ROWS.forEach(function (r, i) {
      var q = D.t[i], cy = ry(i) + 17, a = x + 26 + r[2] * 26, c = SV[r[0]][0], W = Math.max(7, bw * q[1] / D.total), x0 = Math.min(X(q[0]), bx + bw - W), op = f.ro ? f.ro(i) : no(o), sw = k.tw2(r[0], 21, 650), up = i && r[2] === 2 ? 34 : r[2] === 1 && i > 1 && TR.ROWS[i - 1][2] === 2 ? 68 : 34, long = W > 150;
      s += part('<rect class="hl" x="' + (x + 6) + '" y="' + (cy - 16) + '" width="' + (nx - 14) + '" height="32" rx="7"/><g class="own">' + (r[2] ? '<path d="M' + (a - 26) + ',' + (cy - up + 7) + ' V' + cy + ' H' + (a - 8) + '" fill="none" stroke="#9DB2D3" stroke-width="2"/>' : '') + '<circle cx="' + a + '" cy="' + cy + '" r="6.500" fill="' + c + '"/></g>' + LG.tx(a + 15, cy + 7, r[0], 21, INK, 650) + LG.mo(a + 15 + sw + 10, cy + 7, esc(r[1]), 20, MUT), KP(op));
      s += TR.bar(p + i, x0, cy - 12, W, 24, c, f.bo ? f.bo(i) : no(op), long ? { 'in': q[2] } : i === 7 ? {} : { out: q[2] });
      if (i === 7 && !long) s += part(LG.tx(x0 - 10, cy + 7, q[2], 20, MUT, 600, 'end'), KP(no(f.bo ? f.bo(i) : op)));
    });
    return { s: s, X: X, y: ry, bx: bx, bw: bw, H: H, W: function (i) { return Math.max(7, bw * D.t[i][1] / D.total); } };
  };

  // ---- a clock with n pictures: move it with k.rollTo(id, n, mv, start, keys). per = the part of a turn for one picture
  TR.clock = function (id, x, y, r, n, o, per, c, from) { var i, m = ''; for (i = 0; i < 12; i++) { var a = i * Math.PI / 6; m += '<path d="M' + (x + Math.sin(a) * (r - 8)).toFixed(1) + ',' + (y - Math.cos(a) * (r - 8)).toFixed(1) + ' L' + (x + Math.sin(a) * (r - (i % 3 ? 11 : 15))).toFixed(1) + ',' + (y - Math.cos(a) * (r - (i % 3 ? 11 : 15))).toFixed(1) + '" stroke="#5A6884" stroke-width="2.400" stroke-linecap="round"/>'; }
    var h = ''; for (i = 0; i < n; i++) { var b = (i + (from || 0)) * 2 * Math.PI * (per || 1 / 12), X = x + Math.sin(b) * (r - 18), Y = y - Math.cos(b) * (r - 18); h += '<g id="' + id + i + '"><path d="M' + x + ',' + y + ' L' + X.toFixed(1) + ',' + Y.toFixed(1) + '" stroke="' + (c || '#1F3A78') + '" stroke-width="5" stroke-linecap="round"/></g>'; }
    return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + (r + 6) + '"/><g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + (c || '#1F3A78') + '" stroke-width="4"/>' + m + h + '<circle cx="' + x + '" cy="' + y + '" r="4.500" fill="' + (c || '#1F3A78') + '"/></g>', KP(o)); };
  // a red or green frame with its sign, for a group that moves (the signs of signs.txt do not follow it)
  TR.mark = function (x, y, w, h, kind, o) { var c = kind === 'bad' ? '#C4573F' : '#3F8F5F'; return part('<rect class="own" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="10" fill="none" stroke="' + c + '" stroke-width="3.600"/>' + (kind === 'bad' ? k.xmark(x + w + 5, y - 5) : k.tick(x + w + 5, y - 5)), KP(no(o))); };
  // a white sheet, and a question sign
  TR.sheet = function (x, y, w, h, o, more) { return part(LG.hl(x, y, w, h, 18) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13"/>' + (more || ''), KP(o)); };
  TR.ask = function (x, y, o) { return part('<g class="own"><circle cx="' + x + '" cy="' + y + '" r="17" fill="' + k.twoTone('#B4553F') + '"/><text x="' + x + '" y="' + (y + 8.4) + '" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#fff">?</text></g>', KP(no(o))); };
  // one line with a sign, 62 high
  TR.fact = function (sign, x, y, w, s, o) { if (k.tw2(s, 23, 650) + 78 > w) throw new Error('fact too narrow: ' + s); return part(LG.hl(x, y, w, 62, 15) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="62" rx="12"/>' + k.known(sign, x + 34, y + 31, 40) + LG.tx(x + 64, y + 39, s, 23, INK, 650), KP(o)); };
  TR.panel = function (sign, name, x, y, w, h, o, f) { return LG.panel(sign, name, x, y, w, h, o, f); };

  // ---- steps 18 and 19: the ticket service, the store, and the four connections between them. A pipe is green when it is free, clay when a worker holds it
  TR.PY = function (i) { return 160 + i * 62; };
  TR.wires = function (o, taken) {
    var s = '', i, x1 = 370, x2 = 910; for (i = 0; i < 4; i++) { s += k.pipe('M' + x1 + ',' + TR.PY(i) + ' H' + x2, '#3F8F5F', no(o), { w: 26 }); if (taken[i]) s += k.pipe('M' + x1 + ',' + TR.PY(i) + ' H' + x2, '#B4553F', taken[i], { w: 26 }); }
    return s + part(LG.hl(96, 118, 270, 268, 18) + k.crate(96, 118, 270, 268, 'ticket', { sign: 'tickets', fs: 26, c: SV.ticket[0] }), KP(Object.assign({}, o, { now: o.tn || [] }))) + TR.store(914, 118, 270, 268, Object.assign({}, o, { now: o.sn || [] }));
  };
  TR.worker = function (id, i, o) { var x = 640, y = TR.PY(i); return '<g id="' + id + i + '">' + part('<g class="own"><rect x="' + (x - 118) + '" y="' + (y - 22) + '" width="236" height="44" rx="11" fill="' + k.twoTone('#8C5A4A') + '" stroke="#fff" stroke-width="2.600"/><text x="' + x + '" y="' + (y + 7.6) + '" text-anchor="middle" style="font-size:22px;font-weight:650;fill:#fff">clean-up, worker ' + (i + 1) + '</text></g>', Object.assign({ cls: 'keep' }, no(o))) + '</g>'; };

  // ---- steps 5 and 6: a depot of the parcel service: a floor, a belt with a gate at each end, a shelf at the back
  var F = 1.32, STEEL = { t: '#DDE4EE', l: '#BAC5D6', r: '#98A4B9' }, FL = { t: '#E9EEF6', l: '#C9D4E5', r: '#AFBDD4' }, GATE = { t: '#C9D3E6', l: '#8DA3C4', r: '#6E86AB' }, U = 74, V = 46;
  var pcl = K.ParcelBox;
  K.D57Depot = function (x, y, o) {
    var i, s = P.shadow(x, y, -U, U, -V, V) + P.box(x, y, -U, U, -V, V, 0, 6, FL, { R: 7, f: 2 }), p;
    // the shelf stands at the back
    s += P.box(x, y, -26, 40, 26, 40, 6, 9, STEEL) + P.box(x, y, -26, -23, 26, 40, 9, 62, STEEL) + P.box(x, y, 37, 40, 26, 40, 9, 62, STEEL);
    [[24, 1], [44, 0]].forEach(function (q) { s += P.box(x, y, -26, 40, 26, 40, q[0], q[0] + 3, STEEL); if (o && o.full) for (i = 0; i < 2; i++) { p = Q(x, y, 20 - i * 34, 33, q[0] + 3); if (q[1] || i) s += '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(.62) translate(' + -p[0] + ' ' + -p[1] + ')">' + pcl(p[0], p[1], { flat: 1 }) + '</g>'; } });
    s += P.box(x, y, -26, 40, 26, 40, 62, 65, STEEL);
    s += P.box(x, y, -U + 4, U - 4, -15, 9, 6, 15, STEEL, { R: 2 }) + P.face([Q(x, y, -U + 6, -12, 15.3), Q(x, y, U - 6, -12, 15.3), Q(x, y, U - 6, 6, 15.3), Q(x, y, -U + 6, 6, 15.3)], '#5B6785', { w: .8 });
    return s;
  };
  // a gate over the belt, in two halves: the back post stands behind the parcel, the front one before it. lit: the light of the scan
  K.D57Gate = function (x, y, o) { var u = o.u, c = o.lit ? { t: '#BFE5CF', l: '#5FB383', r: '#3F8F5F' } : GATE; return o.back ? P.box(x, y, u - 4, u + 4, 10, 14, 6, 52, c) : P.box(x, y, u - 4, u + 4, -21, -17, 6, 52, c) + P.box(x, y, u - 4, u + 4, -21, 14, 52, 59, c); };
  var DX = [274, 640, 1006], DY = 284, at = function (i, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [DX[i] + F * q[0], DY + F * q[1]]; };
  TR.dep = { X: DX, Y: DY, F: F, at: at, G: [-54, 54],
    base: function (i, o, full) { return part(k.halo(DX[i], DY + 10, 150, 72) + k.draw('D57Depot', DX[i], DY, F, { full: full }), KP(o)); },
    gate: function (i, j, back, o, lit) { return part(k.draw('D57Gate', DX[i], DY, F, { u: [-54, 54][j], back: back, lit: lit }), KP(no(o))); },
    // the parcel, its middle at 0, 0. (move it to at(i, u, -3, 16))
    parcel: function (id, o) { return part('<g id="' + id + '">' + k.halo(0, -8, 34, 20) + k.draw('ParcelBox', 0, 0, F * .92, { flat: 1 }) + '</g>', Object.assign({ cls: 'keep' }, o)); } };
})();
