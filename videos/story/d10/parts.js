/* What only this film has. One map in all steps: the phone of Laura at the left, above it the way of the question (resolver, name server), below it the way of the order (old server, new server).
   NA.M                          the small map (a terminal stands below it): PH phone, RS resolver, NS name server, OLD, NEW.   NA.way(M, name)  the line of one way: 'ask' | 'up' | 'old' | 'on' | 'new', and its way back
   NA.ph(o, b), NA.page(kind, o, b)      the phone with the Bookshop: 'book' | 'paid' | 'shelf' | 'msg'
   NA.res(o, b, who)             the resolver.   NA.mem(id, o, b, addr, left, frac, state)   its memory: the address, how long it still keeps it, a bar that runs down (NA.run)     NA.none(o, b)  the memory is empty
   NA.ns(o, b), NA.rec(o, b, addr, time, state)    the name server and its one true line
   NA.rack(o, b, name, addr, f)  a server with the shop. f.state 'dead', f.plain: nothing in it
   NA.wire(o, M, name, colour)   NA.thing, NA.go   as in d11: a thing that goes along a path
   NA.tt(...)                    a terminal by rows     NA.chip, NA.sheet, NA.list     cards     NA.door     a door with the number of a port
   NA.house, NA.sign, NA.man     the street of steps 3 and 4 */
(function () {
  var k = KIT, P = PRO, K = P.K, t = k.work, part = k.part, text = k.text, draw = k.draw, KP = t.KP, B = t.B, NAVY = k.NAVY, T20 = 'font-size:20px;font-weight:600', E = 'cubic-bezier(.45,0,.2,1)';
  var NA = window.NA = { T20: T20, E: E, OK: '#1F5B3E', BAD: '#A03E28', GREEN: '#3F8F5F', RED: '#B4553F' };
  var ST = NA.ST = { n: ['#DCE6F6', '#5F7FB4', '#1F2A44'], bad: ['#F6D5CB', '#B4553F', '#A03E28'], ok: ['#CFE8DF', '#3F8F5F', '#1F5B3E'], grey: ['#E4E8EF', '#8C99B0', '#4A5670'] };
  NA.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  NA.gd = function (s) { return '<tspan fill="#8FD6A6">' + s + '</tspan>'; }; NA.bd = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; };
  var hl = NA.hl = function (b, r, bad) { return '<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (b[0] - 7) + '" y="' + (b[1] - 7) + '" width="' + (b[2] + 14) + '" height="' + (b[3] + 14) + '" rx="' + (r + 6) + '"/>'; };
  var mono = NA.mono = function (x, y, s, z, c, a, w) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + (z || 20) + 'px' + (c ? ';fill:' + c : '') + (w ? ';font-weight:' + w : '') + '">' + s + '</text>'; };
  NA.mtxt = function (x, y, s, o, z, c, a, w) { return part(mono(x, y, s, z, c, a, w), KP(Object.assign({ now: [] }, o))); };
  NA.M = { PH: [96, 104, 166, 284], RS: [330, 104, 370, 130], NS: [800, 104, 384, 130], OLD: [330, 262, 370, 126], NEW: [800, 262, 384, 126] };
  NA.O1 = '203.0.113.20'; NA.N8 = '203.0.113.80'; NA.URL = 'www.bookshop.example';

  // ---- the ways of the map, from its boxes
  NA.way = function (M, name) {
    var R = function (b) { return b[0] + b[2]; }, C = function (b) { return b[1] + b[3] / 2; }, H = function (x, y, x2) { return { d: 'M' + (x + 4) + ',' + y + ' H' + (x2 - 14), tip: [x2 - 2, y], go: 'M' + x + ',' + y + ' H' + x2, back: 'M' + x2 + ',' + y + ' H' + x }; };
    if (name === 'ask') return H(R(M.PH), C(M.RS), M.RS[0]); if (name === 'up') return H(R(M.RS), C(M.RS), M.NS[0]); if (name === 'old') return H(R(M.PH), C(M.OLD), M.OLD[0]); if (name === 'on') return H(R(M.OLD), C(M.OLD), M.NEW[0]);
    var x = R(M.PH), y = M.PH[1] + M.PH[3] - 26, low = M.OLD[1] + M.OLD[3] + 15, x1 = x + 32, x2 = M.NEW[0] - 40, y2 = C(M.NEW) + 24, d = 'M' + (x + 4) + ',' + y + ' H' + (x1 - 10) + ' Q' + x1 + ',' + y + ' ' + x1 + ',' + (y + 10) + ' V' + (low - 10) + ' Q' + x1 + ',' + low + ' ' + (x1 + 10) + ',' + low + ' H' + (x2 - 10) + ' Q' + x2 + ',' + low + ' ' + x2 + ',' + (low - 10) + ' V' + (y2 + 10) + ' Q' + x2 + ',' + y2 + ' ' + (x2 + 10) + ',' + y2 + ' H';
    return { d: d + (M.NEW[0] - 14), tip: [M.NEW[0] - 2, y2], go: d + M.NEW[0] };
  };
  NA.wire = function (o, M, name, c, f) { var q = NA.way(M, name); return t.ar(q.d, q.tip, Object.assign({ now: [] }, o), c || NAVY, f || {}); };
  NA.thing = function (id, s, o) { return part('<g id="' + id + '">' + s + '</g>', KP(Object.assign({ on: 0, now: [] }, o))); };
  // moves a thing along paths. list: [[ms, 'M...', duration], ...], hidden before and after; keep = 1: it stays at the end
  NA.go = function (id, mv, list, keep) {
    var N = 'http://www.w3.org/2000/svg', KEY = [], M = 16; if (!mv || !list || !list.length) { if (keep && list && list.length) { var p0 = document.createElementNS(N, 'path'); p0.setAttribute('d', list[list.length - 1][1]); var q0 = p0.getPointAtLength(p0.getTotalLength()); k.fly(id, false, [[0, [q0.x, q0.y], 1]]); } else k.see(id, 0); return; }
    list.forEach(function (l, n) { var p = document.createElementNS(N, 'path'), i; p.setAttribute('d', l[1]); var T = p.getTotalLength(), at = function (f) { var q = p.getPointAtLength(T * f); return [q.x, q.y]; }, u = Math.max(0, l[0]); KEY.push([n ? u - 90 : 0, at(0), 0], [u, at(0), 0]); for (i = 0; i <= M; i++) { var f = i / M; KEY.push([u + 80 + l[2] * f, at(f < .5 ? 2 * f * f : 1 - 2 * (1 - f) * (1 - f)), 1]); } if (!(keep && n === list.length - 1)) KEY.push([u + l[2] + 220, at(1), 0]); });
    k.fly(id, mv, KEY);
  };
  NA.env = function (z, c) { return '<g class="own" transform="scale(' + (z || 1) + ')"><rect x="-32" y="-22" width="64" height="44" rx="6" fill="#fff" stroke="' + (c || '#2C4273') + '" stroke-width="2.200"/><path d="M-30,-19 L0,5 L30,-19" fill="#DCE6F6" stroke="' + (c || '#2C4273') + '" stroke-width="2.200" stroke-linejoin="round"/></g>'; };
  // a question (a disc with ?) and an answer or an order (a small sheet)
  NA.ask = function (z, c) { z = z || 1; return '<g class="own" transform="scale(' + z + ')"><circle r="19" fill="' + (c || '#2E5FB4') + '" stroke="#fff" stroke-width="3"/><text y="9" text-anchor="middle" style="font-size:25px;font-weight:700;fill:#fff">?</text></g>'; };
  NA.slip = function (z, c) { return '<g class="own" transform="scale(' + (z || 1) + ')"><path d="M-20,-25 H10 l10,10 V25 H-20 Z" fill="#fff" stroke="' + (c || '#2C4273') + '" stroke-width="2.200" stroke-linejoin="round"/><path d="M10,-25 v10 h10" fill="none" stroke="' + (c || '#2C4273') + '" stroke-width="2"/><path d="M-12,-9 h14 M-12,0 h24 M-12,9 h24 M-12,17 h14" stroke="' + (c || '#7F95BD') + '" stroke-width="2.600" stroke-linecap="round"/></g>'; };

  // ---- the phone with the pages of the Bookshop
  NA.ph = function (o, b) { b = b || NA.M.PH; var x = b[0], y = b[1], w = b[2], h = b[3]; return part(hl(b, 28) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="30" fill="#151B2A" stroke="#A3AFC5" stroke-width="2.600"/><rect x="' + (x + 7) + '" y="' + (y + 7) + '" width="' + (w - 14) + '" height="' + (h - 14) + '" rx="24" fill="#fff"/><rect x="' + (x + w / 2 - 26) + '" y="' + (y + 15) + '" width="52" height="16" rx="8" fill="#0D121E"/><rect x="' + (x + w / 2 - 30) + '" y="' + (y + h - 18) + '" width="60" height="4.500" rx="2.200" fill="#111A2E"/><path d="M' + (x + 7) + ',' + (y + 76) + ' H' + (x + w - 7) + '" stroke="#DCE4F1" stroke-width="1.400"/></g>' + k.known('bookshop', x + 34, y + 55, 28) + text(x + 54, y + 62, 'Bookshop', { s: 'font-size:20px;font-weight:650' }), KP(o)); };
  NA.cover = function (x, y, w, h) { return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + k.twoTone('#3E6FB4') + '"/><path d="M' + (x + w * .12) + ',' + y + ' v' + h + '" stroke="#fff" stroke-opacity=".45" stroke-width="2"/><path d="M' + (x + w * .24) + ',' + (y + h * .66) + ' q' + w * .1 + ',-' + h * .08 + ' ' + w * .2 + ',0 t' + w * .2 + ',0 t' + w * .2 + ',0" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/><circle cx="' + (x + w * .62) + '" cy="' + (y + h * .32) + '" r="' + w * .11 + '" fill="#F4F7FC"/></g>'; };
  NA.page = function (kind, o, b) {
    b = b || NA.M.PH; var cx = b[0] + b[2] / 2, big = b[3] > 380, y = b[1] + 76 + (big ? (b[3] - 380) * .32 : 0), s = '', a = function (yy, q, z, c, wt) { return text(cx, yy, q, { a: 'middle', s: 'font-size:' + z + 'px;font-weight:' + (wt || 600) + (c ? ';fill:' + c : '') }); };
    if (kind === 'book' || kind === 'paid') { if (big) { s = NA.cover(cx - 45, y, 90, 124); y += 126; } s += a(y + 34, 'The Blue', 21) + a(y + 59, 'Harbour', 21) + a(y + 105, '18.00', 34, 0, 700) + '<g class="own"><rect x="' + (cx - 60) + '" y="' + (y + 128) + '" width="120" height="44" rx="22" fill="' + (kind === 'paid' ? '#CFE8DF' : '#2E5FB4') + '"/></g>' + text(cx + (kind === 'paid' ? 13 : 0), y + 158, kind === 'paid' ? 'Paid' : 'Buy', { a: 'middle', s: 'font-size:22px;font-weight:650;fill:' + (kind === 'paid' ? '#1F5B3E' : '#fff') }) + (kind === 'paid' ? '<g class="own"><path d="M' + (cx - 38) + ',' + (y + 151) + ' l5,5 l9,-11" fill="none" stroke="#2F7D55" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/></g>' : ''); }
    if (kind === 'shelf') s = [0, 1, 2, 3].map(function (i) { return NA.cover(cx - 62 + i % 2 * 66, b[1] + (big ? 150 : 92) + Math.floor(i / 2) * 92, 56, 78); }).join('');
    return part(s, KP(o));
  };

  // ---- the resolver with its memory
  NA.res = function (o, b, who) { b = b || NA.M.RS; return part(hl(b, 14) + '<rect class="sheet" x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="14"/>' + k.known('find', b[0] + 30, b[1] + 26, 34) + text(b[0] + 56, b[1] + 34, 'Resolver', { s: 'font-size:22px;font-weight:700' }) + (who === 0 ? '' : text(b[0] + b[2] - 16, b[1] + 33, who || 'mobile network', { a: 'end', c: 'k', s: T20 })), KP(o)); };
  var cell = NA.cell = function (b) { return [b[0] + 14, b[1] + 50, b[2] - 28, b[3] - 64]; };
  NA.mem = function (id, o, b, addr, left, frac, state, f) {
    b = cell(b || NA.M.RS); var c = ST[state || 'n'], x = b[0], y = b[1], w = b[2], h = b[3], X = x + 14, W = w - 28, tall = h > 84, y1 = y + (tall ? 34 : 27), yb = y + h - (tall ? 24 : 21), two = f && f.two;
    return part(hl(b, 9, state === 'bad') + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#fff" stroke="' + c[1] + '" stroke-width="2"/><rect x="' + X + '" y="' + yb + '" width="' + W + '" height="12" rx="6" fill="#E4E9F2"/><clipPath id="' + id + 'c"><rect x="' + X + '" y="' + yb + '" width="' + W + '" height="12" rx="6"/></clipPath><g clip-path="url(#' + id + 'c)"><g id="' + id + 'b"><rect x="' + X + '" y="' + yb + '" width="' + W * frac + '" height="12" rx="6" fill="' + c[1] + '"/></g></g></g>' + mono(X, y1, addr, two ? 22 : 20, c[2], 0, 600) + (two ? text(X, y1 + 32, left, { s: T20 }) : left ? text(X + W, y1, left, { a: 'end', s: T20 }) : ''), KP(o));
  };
  // the bar runs from one part of its time to another one: NA.run('m9', mv, at, ms, from, to, width of the box, the drawn part)
  NA.run = function (id, mv, at, ms, from, to, w, drawn) { var W = w - 56, P2 = function (q) { return [W * (q - drawn), 0]; }; k.fly(id + 'b', mv, mv ? [[0, P2(from), 1], [at, P2(from), 1, 'linear'], [at + ms, P2(to), 1]] : [[0, P2(to), 1]]); };
  NA.none = function (o, b, s) { b = cell(b || NA.M.RS); return part('<g class="own"><rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="10" fill="#F6F8FC" stroke="#8EA3C6" stroke-width="1.800" stroke-dasharray="8 7"/></g>' + text(b[0] + b[2] / 2, b[1] + b[3] / 2 + 7, s || 'empty', { a: 'middle', c: 'k', s: T20 }), KP(Object.assign({ now: [] }, o))); };

  // ---- the name server with the one true line
  NA.ns = function (o, b, name) { b = b || NA.M.NS; return part(hl(b, 14) + '<rect class="sheet" x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="14"/>' + k.known('dns', b[0] + 30, b[1] + 26, 34) + text(b[0] + 56, b[1] + 34, name || 'Name server of the shop', { s: 'font-size:22px;font-weight:700' }), KP(o)); };
  NA.rec = function (o, b, addr, time, state, f) { b = cell(b || NA.M.NS); var c = ST[state || 'n'], m = b[1] + b[3] / 2 + 7; return part(hl(b, 8) + '<g class="own"><rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="8" fill="' + (state ? c[0] : '#F4F7FC') + '" stroke="' + c[1] + '" stroke-width="1.800"/></g>' + (f && f.two ? mono(b[0] + 14, m - 14, addr, 22, c[2], 0, 600) + text(b[0] + 14, m + 20, time, { s: T20 }) : mono(b[0] + 14, m, addr, 20, c[2], 0, 600) + (f && f.cut ? '' : text(b[0] + b[2] - 14, m, time, { a: 'end', s: T20 }))), KP(o)); };

  // ---- a server with the shop
  NA.rack = function (o, b, name, addr, f) { f = f || {}; var big = b[3] > 150, m = b[1] + 46 + (b[3] - 62) / 2, z = big ? 62 : 42, X = b[0] + 32 + z / 2; return part(hl(b, 16, f.bad) + '<g transform="translate(' + b[0] + ' ' + b[1] + ')">' + k.rack(b[2], b[3], f.state || '', name) + '</g>' + (f.plain ? '' : k.known('bookshop', X, m, z, f.state === 'dead' ? { state: 'off', c: '#A9B2C2' } : 0)) + (addr ? mono(X + z / 2 + 14, m + 8, addr, big ? 24 : 22, f.c || (f.state === 'dead' ? '#6B7690' : '#1F2A44'), 0, 600) : ''), KP(o)); };
  NA.door = function (x, y, n, o, c) { return part('<rect class="hl" x="' + (x - 42) + '" y="' + (y - 31) + '" width="84" height="62" rx="18"/><g class="own"><rect x="' + (x - 35) + '" y="' + (y - 24) + '" width="70" height="48" rx="12" fill="' + k.twoTone(c || '#2C4273') + '" stroke="#fff" stroke-width="2.400"/><text x="' + x + '" y="' + (y + 7.8) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">' + n + '</text></g>', KP(o)); };

  // ---- cards
  NA.sheet = function (x, y, w, h, s, o, bad) { return part(hl([x, y, w, h], 12, bad) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + (s || ''), KP(o)); };
  NA.chip = function (x, y, w, sign, s, o, f) { f = f || {}; var need = (f.mono ? s.length * 12.1 : k.tw2(s, 22, 600)) + (sign ? 72 : 32); if (need > w) throw new Error('chip too narrow: ' + s + ', it needs ' + Math.ceil(need)); return part(hl([x, y, w, 56], 11, f.bad) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="56" rx="11"/>' + (sign === 'ok' ? k.tick(x + 30, y + 28) : sign === 'no' ? k.xmark(x + 30, y + 28) : sign ? k.known(sign, x + 30, y + 28, 36) : '') + (f.mono ? mono(x + (sign ? 56 : 16), y + 35, s, 20, f.c) : text(x + (sign ? 56 : 16), y + 35.5, s, { s: 'font-size:22px;font-weight:600' + (f.c ? ';fill:' + f.c : '') })), KP(o)); };
  // the list of orders of one server. rows: [[number, time, name, amount, options, colour], ...], 40 high each
  NA.list = function (x, y, w, h, head, rows, o) {
    return NA.sheet(x, y, w, h, k.known('document', x + 30, y + 28, 34) + text(x + 56, y + 36, head, { s: 'font-size:22px;font-weight:700' }), o) + rows.map(function (r, i) { return r ? NA.item(x, y + 72 + i * 40, w, r) : ''; }).join('');
  };
  NA.item = function (x, y, w, r) { var c = r[5]; return part('<rect class="hl" x="' + (x + 10) + '" y="' + (y - 20) + '" width="' + (w - 20) + '" height="38" rx="8"/>' + mono(x + 22, y + 7, r[0], 20, c, 0, 650) + mono(x + 90, y + 7, r[1], 20, c || '#4A5670') + text(x + 172, y + 7, r[2], { s: 'font-size:21px;font-weight:600' + (c ? ';fill:' + c : '') }) + mono(x + w - 22, y + 7, r[3], 20, c, 'end'), KP(Object.assign({ now: [] }, r[4]))); };

  // a terminal by rows. where: 'office' | 'mobile network' | 'old server' | 'new server' | 'laptop'
  NA.tt = function (x, y, w, h, where, o, step) {
    step = step || 36; k.dir = 'shop'; k.shell = /server/.test(where) ? 'bash' : 'zsh'; var Y = function (r) { return y + (step < 34 ? 66 : 72) + r * step; }, T = { s: t.term(x, y, w, h, 'Terminal: ' + where, o) };
    T.l = function (r, s, q, bad) { return t.cmd(x + 12, Y(r), w - 24, s, Object.assign({ now: [] }, q), bad); };
    T.typ = function (id, r, s, q, at, ms) { return t.typ(id, x + 12, Y(r), w - 24, s, Object.assign({ now: [] }, q), at, ms || 45); }; T.y = Y;
    T.idle = function (r, q) { return part(k.cmd(x + 12, Y(r), w - 24, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">shop</tspan>') + '<rect class="own" x="' + (x + 25 + 12 * 8) + '" y="' + (Y(r) - 12) + '" width="10" height="24" fill="#E9EBEE"/>', Object.assign({ cls: 'code dark', now: [] }, q)); }; return T;
  };
  NA.dig = function (n, addr, bad) { return 'www.bookshop.example. ' + n + ' IN A ' + (bad ? NA.bd(addr) : NA.gd(addr)); };
  NA.ide = function (x, y, w, h, name, lines, o) { return t.ide(x, y, w, h, name, o) + lines.map(function (q, i) { return t.src(x + 12, y + 72 + i * 33, w - 24, q[3] || i + 1, q[0], Object.assign({ on: o.on, off: o.off, wait: o.wait }, q[1], { now: q[1] && q[1].now || [] }), q[2] || ''); }).join(''); };
  NA.big = function (x, y, s, o, z, c, a) { return part(text(x, y, s, { a: a, s: 'font-size:' + z + 'px;font-weight:700' + (c ? ';fill:' + c : '') }), KP(Object.assign({ now: [] }, o))); };

  // ---- the street: a house on its piece of pavement, the sign with its number, a person that can walk
  NA.house = function (x, y, tone, o) { return part(k.halo(x, y, 120, 60) + '<g transform="translate(' + x + ' ' + y + ') scale(2)">' + P.box(0, 0, -50, 50, -40, 40, -5, 0, { t: '#EFECE6', l: '#D3CDC2', r: '#B9B1A4' }) + '</g>' + draw('HomeHouse', x, y - 8, 1.95, { tone: tone, flats: 1 }), KP(o)); };
  NA.sign = function (x, y, no, o, c) { return part('<rect class="hl" x="' + (x - 42) + '" y="' + (y - 100) + '" width="84" height="64" rx="16"/><g class="own"><path d="M' + x + ',' + (y - 44) + ' V' + y + '" stroke="#8792A8" stroke-width="7" stroke-linecap="round"/><rect x="' + (x - 35) + '" y="' + (y - 93) + '" width="70" height="50" rx="10" fill="' + k.twoTone(c || '#2C4273') + '" stroke="#fff" stroke-width="2.600"/><text x="' + x + '" y="' + (y - 58) + '" text-anchor="middle" style="font-size:30px;font-weight:700;fill:#fff">' + no + '</text></g>', KP(o)); };
  NA.man = function (id, look, x, y, o, name, z, extra) { z = z || 1.65; return part('<g id="' + id + '">' + k.halo(x, y, 44, 20) + draw('Figure', x, y, z, look) + (extra || '') + (name ? k.label(x, y + 38, name) : '') + '</g>', KP(o)); };
  // a letter box on a post, its slot to the front
  NA.box = function (x, y, o) { return part('<ellipse cx="' + x + '" cy="' + (y + 2) + '" rx="26" ry="8" fill="#17233F" fill-opacity=".14"/><g class="own"><path d="M' + x + ',' + y + ' V' + (y - 46) + '" stroke="#8792A8" stroke-width="9" stroke-linecap="round"/><rect x="' + (x - 38) + '" y="' + (y - 100) + '" width="76" height="56" rx="10" fill="' + k.twoTone('#5F7FB4') + '" stroke="#3F5A8A" stroke-width="1.600"/><rect x="' + (x - 25) + '" y="' + (y - 88) + '" width="50" height="8" rx="4" fill="#22304F"/></g>', KP(o)); };
  k.known.add('clock10', 'Time', '#5F6F8C', '<circle r="7" fill="none" stroke="#fff" stroke-width="1.900"/><path d="M0,-4 V0 l3,2" fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/>');
})();
