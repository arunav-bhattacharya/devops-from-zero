/* What only this film has: the two groups with their two colours, small customers, the wheel with twenty fields, the big picture (customers, nginx, the two shops with their customers below), the line from 00 to 99, the scale from 80 to 100.
   (x, y) = the upper left corner if nothing else is said. o = the options of part(). mv = the second value of go[n]. The colours stay in the full film: the new group is blue, the old group is slate. */
(function () {
  var k = KIT, M = k.mesh, t = k.work, part = k.part, text = k.text, KP = t.KP, tx = M.tx, hl = M.hl, INK = '#1F2A44', C = k.cn = {}, NEW = C.NEW = '#2F6FD8', OLD = C.OLD = '#74839F', BAD = C.BAD = '#B4553F', OK = C.OK = '#3F8F5F', NONE = C.NONE = '#A9B6CC';
  k.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  C.B22 = { s: 'font-size:22px;font-weight:650' }; C.pt = function (o) { return KP(Object.assign({ now: [] }, o)); };
  // words of the two groups in a dark screen
  C.tn = function (s) { return '<tspan fill="#8DB8FF" font-weight="700">' + s + '</tspan>'; }; C.to = function (s) { return '<tspan fill="#C9D2E3" font-weight="700">' + s + '</tspan>'; }; C.tr = function (s) { return '<tspan fill="#F4A79A" font-weight="700">' + s + '</tspan>'; }; C.tg = function (s) { return '<tspan fill="#7FD3A2">' + s + '</tspan>'; };

  // ---- a customer, 22 wide and 30 high at z = 1. (x, y) = the middle
  C.man = function (x, y, z, c) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')"><circle cy="-8" r="6.600" fill="' + c + '"/><path d="M-10.500,14 v-3.500 a10.500,10 0 0 1 21,0 V14 a1.500,1.500 0 0 1 -1.500,1.500 h-18 a1.500,1.500 0 0 1 -1.500,-1.500 Z" fill="' + c + '"/></g>'; };
  // many customers in rows: f(i) = the colour, or 0 = not there
  C.men = function (x, y, cols, n, dx, dy, z, f) { var s = '', i, c; for (i = 0; i < n; i++) if (c = typeof f === 'function' ? f(i) : f) s += C.man(x + i % cols * dx, y + Math.floor(i / cols) * dy, z, c); return s; };
  // one that walks: k.fly or C.walk moves it
  C.one = function (id, z, c) { return part('<g id="' + id + '" opacity="0">' + C.man(0, 0, z, c) + '</g>', { on: 0, cls: 'keep' }); };
  // many points, one path for each colour: list = [[colour, function (i) -> is it here], ...]
  C.dots = function (x, y, cols, n, pitch, r, c, pick) { var d = '', i; for (i = 0; i < n; i++) if (!pick || pick(i)) d += 'M' + (x + i % cols * pitch - r).toFixed(1) + ',' + (y + Math.floor(i / cols) * pitch).toFixed(1) + ' a' + r + ',' + r + ' 0 1 0 ' + 2 * r + ',0 a' + r + ',' + r + ' 0 1 0 ' + -2 * r + ',0'; return '<path class="own" d="' + d + '" fill="' + c + '"/>'; };
  // a way of one thing: [{ at, p: [x, y] }, { at, to: path, ms }, { at, off: 1 }]. at: 0 with p = it stood there before
  C.walk = function (id, mv, list) {
    var P = [], xy = null, on = 0; list.forEach(function (q) {
      if (q.p) { xy = q.p; on = 1; if (q.at) P.push([q.at, xy, 0], [q.at + 120, xy, 1]); else P.push([0, xy, 1]); }
      if (q.to) { var a = M.pts(q.to, 16), m = q.ms || 600; if (!on) P.push([q.at, a[0], 0]); on = 1; a.forEach(function (z, i) { P.push([q.at + (i ? 0 : 1) + m * i / 16, z, 1]); }); xy = a[16]; }
      if (q.off) { P.push([q.at, xy, 1], [q.at + 160, xy, 0]); on = 0; } });
    if (!mv) { var z = P[P.length - 1]; k.fly(id, false, [[0, z[1], z[2]]]); return; }
    if (P[0][0] > 0) P.unshift([0, P[0][1], P[0][2]]); P.push([P[P.length - 1][0] + 30, P[P.length - 1][1], P[P.length - 1][2]]); for (var i = 1; i < P.length; i++) P[i][0] = Math.max(P[i][0], P[i - 1][0]); k.fly(id, mv, P);
  };
  C.off = function (ids) { ids.forEach(function (q) { k.see(q, 0); }); };

  // ---- the wheel: twenty equal fields, one is blue. (x, y) = its middle. It turns under the pointer at its top. In EACH go: C.wheelTo(id, mv, [[ms, turns], ...]); a full number of turns = blue, for example 3.3 = grey
  C.wheel = function (id, x, y, r, o, f) {
    var s = '', i, A = function (a, q) { a = a * Math.PI / 180; return (q * Math.sin(a)).toFixed(2) + ',' + (-q * Math.cos(a)).toFixed(2); }; f = f || {};
    for (i = 0; i < 20; i++) s += '<path d="M0,0 L' + A(i * 18 - 9, r) + ' A' + r + ',' + r + ' 0 0 1 ' + A(i * 18 + 9, r) + ' Z" fill="' + (i ? i % 2 ? '#D5DCE8' : '#C2CCDC' : NEW) + '" stroke="#fff" stroke-width="' + Math.max(1.2, r * .014) + '"/>';
    return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + (r + 12) + '"/><g class="own" transform="translate(' + x + ' ' + y + ')"><circle r="' + (r + r * .06 + 2) + '" fill="#fff" stroke="#8794AE" stroke-width="2"/><g id="' + id + '">' + s + '</g><circle r="' + r * .15 + '" fill="#fff" stroke="#8794AE" stroke-width="2"/><path d="M' + -r * .1 + ',' + -(r * 1.17 + 2) + ' h' + r * .2 + ' L0,' + -r * .86 + ' Z" fill="' + INK + '" stroke="#fff" stroke-width="1.500"/></g>', KP(o));
  };
  var SPIN = 'cubic-bezier(.12,.62,.2,1)'; C.wheelTo = function (id, mv, keys) { M.anim(id, mv, 'rotate', keys.map(function (q) { return [q[0], q[1] * 360, SPIN]; })); };

  // ---- the big picture. y = its upper edge; it is 300 high. W.old, W.new, W.in = the ways
  C.W = function (y) { var c = y + 127; return { y: y, cy: c, oy: y + 42, ny: y + 212, nx: 400, nw: 190, sx: 800, sw: 384, 'in': 'M300,' + c + ' H388', old: 'M592,' + c + ' C700,' + c + ' 680,' + (y + 42) + ' 786,' + (y + 42), 'new': 'M592,' + c + ' C700,' + c + ' 680,' + (y + 212) + ' 786,' + (y + 212) }; };
  C.nginx = function (x, y, w, h, o, sub) { var z = Math.min(46, h * .56), tw = k.tw2('nginx', 26, 700), x0 = x + (w - z - 12 - tw) / 2, yy = y + h / 2 - (sub ? 12 : 0); return part(hl(x, y, w, h, 18) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>' + k.known('nginx', x0 + z / 2, yy, z) + tx(x0 + z + 12, yy + 9, 'nginx', 26, INK, 700) + (sub ? tx(x + w / 2, y + h - 14, sub, 20, '#4A5670', 550, 'middle') : ''), KP(o)); };
  C.shop = function (which, x, y, w, h, o, f) { return M.app(x, y, w, h, which === 'new' ? 'shop-new' : 'shop-old', o, Object.assign({ sign: 'python', c: which === 'new' ? NEW : OLD }, f)); };
  C.line = function (d, c, w, o, tip, a) { return part('<g class="own"><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>' + (tip ? '<path d="M' + (tip[0] - 15) + ',' + (tip[1] - 9) + ' L' + tip[0] + ',' + tip[1] + ' L' + (tip[0] - 15) + ',' + (tip[1] + 9) + '" fill="none" stroke="' + c + '" stroke-width="' + Math.min(5, w + 1) + '" stroke-linecap="round" stroke-linejoin="round"/>' : '') + '</g>', C.pt(o)); };
  // f: { crowd, nginx, old, new, wOld, wNew: options; oldT, newT: the words beside the name } what is not in f is not there
  C.world = function (y, f) {
    var W = C.W(y), s = '';
    if (f.crowd) s += part('<rect class="hl" x="90" y="' + (W.cy - 74) + '" width="196" height="150" rx="16"/>' + C.men(112, W.cy - 46, 5, 15, 38, 44, 1.15, NONE), KP(f.crowd)) + C.line(W.in, '#9DB0D0', 4, f.crowd, [390, W.cy]);
    if (f.wOld) s += C.line(W.old, f.wOld.c || OLD, 7, f.wOld, [790, W.oy]); if (f.wNew) s += C.line(W.new, f.wNew.c || NEW, 4, f.wNew, [790, W.ny]);
    if (f.nginx) s += C.nginx(W.nx, W.cy - 44, W.nw, 88, f.nginx, f.sub);
    if (f.old) s += C.shop('old', W.sx, y, W.sw, 84, f.old, { sub: f.oldT }); if (f['new']) s += C.shop('new', W.sx, y + 170, W.sw, 84, f['new'], { sub: f.newT });
    return s;
  };
  // the customers below a shop: twelve in a row; bad = these had a dead button, a red cross on them
  C.tray = function (which, y, n, o, bad) { var y0 = y + (which === 'new' ? 170 : 0) + 110, i, s = C.men(822, y0, 12, n, 31, 0, 1, function (i) { return bad && bad.indexOf(i) > -1 ? BAD : which === 'new' ? NEW : OLD; }); return part(s, KP(o)); };
  // a weight as a round number on a way
  C.weight = function (which, y, n, o) { var W = C.W(y), yy = which === 'new' ? W.ny - 26 : W.oy + 26, c = which === 'new' ? NEW : OLD; return part('<rect class="hl" x="653" y="' + (yy - 25) + '" width="74" height="50" rx="20"/><g class="own"><rect x="659" y="' + (yy - 19) + '" width="62" height="38" rx="14" fill="#fff" stroke="' + c + '" stroke-width="2.600"/><text x="690" y="' + (yy + 9) + '" text-anchor="middle" style="font-size:25px;font-weight:700;fill:' + c + '">' + n + '</text></g>', KP(o)); };
  // a stream: N customers go from the crowd to nginx, and there each one gets its colour. pick(i) = 'old' or 'new'. Draw C.streamD first; in EACH go: C.stream(id, N, y, mv && time, gap)
  C.streamD = function (id, N, pick, z) { var s = '', i; for (i = 0; i < N; i++) s += C.one(id + 'a' + i, z || 1.15, NONE) + C.one(id + 'b' + i, z || 1.15, pick(i) === 'new' ? NEW : OLD); return s; };
  C.stream = function (id, N, y, mv, at, gap, pick, ms) { var W = C.W(y), i; ms = ms || 520; for (i = 0; i < N; i++) { if (!mv) { C.off([id + 'a' + i, id + 'b' + i]); continue; } var u = at + i * gap; C.walk(id + 'a' + i, mv, [{ at: u, to: 'M264,' + W.cy + ' H396', ms: ms * .7 }, { at: u + ms * .7, off: 1 }]); C.walk(id + 'b' + i, mv, [{ at: u + ms * .7 + 120, to: W[pick(i)].replace('592,', '596,'), ms: ms }, { at: u + ms * 1.7 + 130, off: 1 }]); } };

  // ---- a group in words: a pill in its colour, h high. (x, y) = its upper left corner. It gives { s, w }
  C.pillS = function (x, y, s, c, h, fs) { h = h || 40; fs = fs || 22; var w = k.tw2(s, fs, 650) + 32; return { w: w, s: '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + h * .36 + '" fill="' + k.twoTone(c) + '"/><text x="' + (x + w / 2) + '" y="' + (y + h / 2 + fs * .35) + '" text-anchor="middle" style="font-size:' + fs + 'px;font-weight:650;fill:#fff">' + s + '</text></g>' }; };
  C.pill = function (x, y, s, c, o, h, fs) { var q = C.pillS(x, y, s, c, h, fs); h = h || 40; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (q.w + 12) + '" height="' + (h + 12) + '" rx="' + (h * .36 + 6) + '"/>' + q.s, KP(o)); };
  // a card in the middle of its words, 1 or 2 lines: C.box(x, y, w, h, ['line', 'line'], o, colour of the edge)
  C.box = function (x, y, w, h, L, o, c, fill) { L.forEach(function (q, i) { if (k.tw2(q, i ? 22 : 24, i ? 560 : 650) + 24 > w) throw new Error('card too narrow: ' + q); }); var y0 = y + h / 2 + 8 - (L.length - 1) * 16; return part(hl(x, y, w, h, 16) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"' + (fill ? ' style="fill:' + fill + '"' : '') + '/>' + (c ? '<path class="own" d="M' + x + ',' + (y + 12) + ' v' + (h - 24) + '" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>' : '') + L.map(function (q, i) { return tx(x + w / 2, y0 + i * 32, q, i ? 22 : 24, INK, i ? 560 : 650, 'middle'); }).join(''), KP(o)); };
  C.pic = function (svg, o) { return part(svg, KP(o)); };

  // ---- the line from 00 to 99, 1088 wide. C.lineD = the empty line; the blue piece is C.piece(id, ...) and C.pieceTo(id, mv, start, [[ms, share]])
  var LX = 116, LW = 1048; C.LX = function (n) { return LX + LW * n / 100; };
  C.lineD = function (y, o) { var s = '<g class="own"><rect x="' + LX + '" y="' + y + '" width="' + LW + '" height="54" rx="9" fill="#C9D2E1"/>', i; for (i = 1; i < 100; i++) s += '<path d="M' + C.LX(i).toFixed(1) + ',' + (y + (i % 10 ? 40 : 28)) + ' V' + (y + 54) + '" stroke="#fff" stroke-width="' + (i % 10 ? 1.2 : 2) + '"/>'; s += '</g>'; [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 99].forEach(function (n) { s += tx(C.LX(n + .5), y + 82, (n < 10 ? '0' : '') + n, 20, '#4A5670', 600, 'middle'); }); return part('<rect class="hl" x="' + (LX - 7) + '" y="' + (y - 7) + '" width="' + (LW + 14) + '" height="68" rx="14"/>' + s, KP(o)); };
  C.piece = function (id, y, o) { return part('<g class="own" transform="translate(' + LX + ' 0)"><g id="' + id + '"><rect x="0" y="' + y + '" width="' + LW + '" height="54" rx="0" fill="' + NEW + '"/></g></g>', KP(Object.assign({ now: [] }, o))); };
  C.pieceTo = function (id, mv, keys) { M.anim(id, mv, 'scaleX', keys); };
  // a customer with a short number, 176 x 52; its last two digits are blue or slate
  C.no = function (id, a, b, c, o) { return part('<g id="' + id + '"><rect class="sheet" x="-92" y="-26" width="184" height="52" rx="13"/>' + C.man(-66, 2, 1.1, c) + '<text class="mono" x="-42" y="9" style="font-size:27px;font-weight:700;fill:#1F2A44">' + a + '<tspan fill="' + c + '">' + b + '</tspan></text></g>', KP(o)); };

  // ---- the scale from 80 to 100 of 100, for the groups of chance. (x, y, w) = its line
  C.SC = function (x, y, w) { var X = function (v) { return x + w * (v - 80) / 20; }; return { X: X, axis: function (o) { return part('<g class="own"><path d="M' + x + ',' + y + ' H' + (x + w) + '" stroke="#8794AE" stroke-width="2.400" stroke-linecap="round"/>' + [80, 85, 90, 95, 100].map(function (v) { return '<path d="M' + X(v) + ',' + (y - 7) + ' v14" stroke="#8794AE" stroke-width="2.400" stroke-linecap="round"/>'; }).join('') + '</g>' + [80, 85, 90, 95, 100].map(function (v) { return text(X(v), y + 34, v, { a: 'middle', s: 'font-size:21px;font-weight:600' }); }).join(''), KP(o)); },
    // the groups as points; the same value stands in a pile
    pts: function (vals, c, r, o, at) { var n = {}; return vals.map(function (v, i) { n[v] = (n[v] || 0) + 1; var cy = y - 16 - r - (n[v] - 1) * (2 * r + 3); return part('<g class="own"><circle cx="' + X(v) + '" cy="' + cy + '" r="' + r + '" fill="' + c + '" stroke="#fff" stroke-width="1.500"/></g>', C.pt(Object.assign({}, o, at ? { wait: at(i) } : {}))); }).join(''); } }; };

  // ---- the page of the shop, on a phone with no status bar: C.phone(x, y, w, h) and in it C.page
  C.phone = function (x, y, w, h, inner, o) { return part(hl(x, y, w, h, 34) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="28" fill="#1B2233" stroke="#A3AFC5" stroke-width="2.600"/><rect x="' + (x + 9) + '" y="' + (y + 9) + '" width="' + (w - 18) + '" height="' + (h - 18) + '" rx="21" fill="#fff"/><rect x="' + (x + w / 2 - 28) + '" y="' + (y + 17) + '" width="56" height="13" rx="6.500" fill="#1B2233"/></g>' + (inner || ''), KP(o)); };
  C.btn = function (x, y, w, h, s, c, fs) { return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + h * .26 + '" fill="' + k.twoTone(c || '#2F7F8C') + '"/><text x="' + (x + w / 2) + '" y="' + (y + h / 2 + (fs || 22) * .35) + '" text-anchor="middle" style="font-size:' + (fs || 22) + 'px;font-weight:650;fill:#fff">' + s + '</text></g>'; };
  // a bicycle lamp, 92 wide. (x, y) = its middle
  C.lamp = function (x, y, z, on) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')">' + (on === 0 ? '' : '<path d="M26,-13 L62,-30 V30 L26,13 Z" fill="#F5E6B8"/>') + '<rect x="-34" y="-14" width="46" height="28" rx="8" fill="#46536C"/><path d="M10,-20 h12 a6,6 0 0 1 6,6 v28 a6,6 0 0 1 -6,6 h-12 Z" fill="#8FA4C8" stroke="#46536C" stroke-width="2"/><path d="M-20,14 v12 h20 v-12" fill="none" stroke="#46536C" stroke-width="5" stroke-linejoin="round"/><circle cx="-22" cy="0" r="4" fill="#7FD3A2"/></g>'; };
  // a finger that presses: (x, y) = the point
  C.tap = function (id, x, y, o) { return part('<g id="' + id + '"><g class="own"><circle cx="' + x + '" cy="' + y + '" r="19" fill="#1F2A44" fill-opacity=".16"/><circle cx="' + x + '" cy="' + y + '" r="11" fill="#1F2A44" fill-opacity=".5" stroke="#fff" stroke-width="2.500"/></g></g>', C.pt(o)); };
  // a server with the shop in it
  C.server = function (x, y, w, h, o, more) { return part(hl(x, y, w, h, 20) + '<g transform="translate(' + x + ' ' + y + ')">' + k.rack(w, h, '', 'Server') + '</g>' + k.known('wheelhouse', x + 52, y + (h < 140 ? 76 : 84), h < 140 ? 44 : 46) + tx(x + 84, y + (h < 140 ? 84 : 93), 'Wheelhouse', 24, INK, 650) + (more || ''), KP(o)); };
  // a request with its number, on a way: a pill with a round number
  C.req = function (x, y, n, s, c, o) { var w = k.tw2(s, 22, 650) + 66; return part('<rect class="hl" x="' + (x - w / 2 - 6) + '" y="' + (y - 27) + '" width="' + (w + 12) + '" height="54" rx="20"/><g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="15" fill="#fff" stroke="' + c + '" stroke-width="2.200"/><circle cx="' + (x - w / 2 + 23) + '" cy="' + y + '" r="14" fill="' + c + '"/><text x="' + (x - w / 2 + 23) + '" y="' + (y + 7) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + n + '</text></g>' + tx(x - w / 2 + 46, y + 8, s, 22, INK, 650), KP(o)); };
  // a cookie: a small paper with a number. (x, y) = its middle
  C.cookieS = function (z, s) { return '<g class="own" transform="scale(' + (z || 1) + ')"><path d="M-74,-24 H62 L74,-12 V24 H-74 Z" fill="#FFF7E3" stroke="#B98A2E" stroke-width="2.200" stroke-linejoin="round"/><text class="mono" x="0" y="8" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#5E4410">' + (s || '8c41...4703') + '</text></g>'; };
  C.cookie = function (id, z, o, s) { return part('<g id="' + id + '">' + C.cookieS(z, s) + '</g>', KP(Object.assign({ on: 0 }, o))); };
  // the real lines of the files
  var D = k.tokd; C.PAGE = { 8: 'pay.onclick = ' + D.k('async') + ' () =&gt; {', 9: '  ' + D.k('const') + ' number = crypto.' + D.f('randomUUID') + '();', 10: '  ' + D.k('const') + ' reply = ' + D.k('await') + ' ' + D.f('fetch') + '(' + D.s('"/pay"') + ', ...', '9b': '  ' + D.k('const') + ' number = ' + D.s('"{{number}}"') + ';', 13: '};' };
  C.CONF = { 2: D.k('split_clients') + ' ' + D.f('$visitor') + ' ' + D.f('$group') + ' {', 3: '    ' + D.n('5%') + '    ' + '<tspan fill="#8DB8FF" font-weight="700">new</tspan>;', 4: '    *     <tspan fill="#C9D2E3" font-weight="700">old</tspan>;', 5: '}', 26: '        ' + D.k('proxy_pass') + ' http://' + D.f('$group') + ';' };
  // a terminal with lines: rows = [[text, o, bad], ...], 34 for each line. T(x, y, w, h, title, o, rows, first line)
  C.term = function (x, y, w, h, title, o, rows) { var s = t.term(x, y, w, h, title, Object.assign({ now: [] }, o)); rows.forEach(function (r, i) { if (r) s += t.cmd(x + 12, y + 74 + (r[3] === undefined ? i : r[3]) * 34, w - 24, r[0], Object.assign({ now: [] }, r[1]), r[2]); }); return s; };
  // a group stands lower in the first sentences, and goes up when the lower half of the page gets its things: C.up('g2', n, mv, 5, 120)
  C.up = function (id, n, mv, at, dy, dx) { dx = dx || 0; if (mv && n === at) k.fly(id, mv, [[0, [dx, dy], 1, 'cubic-bezier(.45,0,.2,1)'], [520, [0, 0], 1]]); else k.fly(id, false, [[0, n < at ? [dx, dy] : [0, 0], 1]]); };
  // the two groups as 100 customers each: a pill, two rows of 50, the number. 78 high. paid = so many of 100
  C.group = function (which, y, paid, num, o, o2, f) { f = f || {}; var c = which === 'new' ? NEW : OLD, lost = which === 'new' ? BAD : '#CBD3E0', q = C.pillS(112, y + 19, which === 'new' ? 'New group' : 'Old group', c, 40, 21), O = function (i) { return i < paid; }; return part(hl(96, y, 1088, 78) + '<rect class="sheet" x="96" y="' + y + '" width="1088" height="78" rx="14"/>' + q.s, KP(o)) + part([0, 1].map(function (r) { var s = '', i; for (i = r * 50; i < r * 50 + 50; i++) s += C.man(286 + i % 50 * 14.2, y + 23 + r * 33, .62, O(i) ? c : lost); return s; }).join('') + tx(1164, y + 50, num, 31, which === 'new' && !f.ok ? BAD : INK, 700, 'end'), C.pt(o2 || o)); };
  C.yes = function (x, y, z) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + z + '" fill="' + OK + '"/><path d="M' + (x - z * .45) + ',' + (y + z * .05) + ' l' + z * .32 + ',' + z * .32 + ' l' + z * .58 + ',' + -z * .66 + '" fill="none" stroke="#fff" stroke-width="' + z * .22 + '" stroke-linecap="round" stroke-linejoin="round"/></g>'; };
  C.noS = function (x, y, z) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + z + '" fill="' + BAD + '"/><path d="M' + (x - z * .36) + ',' + (y - z * .36) + ' l' + z * .72 + ',' + z * .72 + ' m0,' + -z * .72 + ' l' + -z * .72 + ',' + z * .72 + '" stroke="#fff" stroke-width="' + z * .22 + '" stroke-linecap="round"/></g>'; };
})();
