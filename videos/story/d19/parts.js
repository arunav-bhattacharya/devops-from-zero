/* What only this film has: the big picture of the build (the stack of layers at the right, always at the same place), the stopwatch, the lines of a build, and the suitcase of the comparison.
   k.L19.frame(o)                       the sheet "The image" with an empty stack
   k.L19.lay(id, order, key, o, state, f)      one layer. order: 'slow' (files below the libraries) or 'good' (list, libraries, files). key: base, dir, list, files, libs. state: '' | 'cached' (green) | 'new' (blue) | 'bad' (clay). f.r: other words at the right, f.q: the fourth library, f.name: another name
   k.L19.y(order, key)                  its upper edge
   k.clock19(id, x, y, w, h, words, list, o)   a stopwatch with a number that counts; in each go: k.rollTo(id, list.length, mv, start, keys)
   k.bl(cached, no, step, time)         a line of the output of docker build, 57 letters
   k.case19(x, y, F, list)              an open suitcase with things in it, from the bottom to the top. k.thing19(kind) = one of them at 0, 0 */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, n = P.n;
  k.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  k.tt = function (x, y, w, h, title, o, step, d) { step = step || 31; d = d || 67; return { s: t.term(x, y, w, h, title || 'Terminal', Object.assign({ on: 0, now: [] }, o)), y: function (i) { return y + d + i * step; }, l: function (i, q, o, bad) { return t.cmd(x + 12, y + d + i * step, w - 24, q, Object.assign({ now: [] }, o), bad); }, idle: function (off, on, i) { return t.cmd(x + 12, y + d + (i || 0) * step, w - 24, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', { on: on || 0, off: off, now: [] }); }, typ: function (id, i, q, o, at, ms) { return t.typ(id, x + 12, y + d + i * step, w - 24, q, Object.assign({ now: [] }, o), at, ms); } }; };
  k.gd = function (s) { return '<tspan fill="#8FD6A6">' + s + '</tspan>'; }; k.rd = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; };
  k.go = function (id, mv, keys) { var E = 'cubic-bezier(.45,0,.2,1)', L = keys.map(function (q) { return [q[0], q[1], q[3] === undefined ? 1 : q[3], q[2] === undefined ? 1 : q[2], E]; }); k.morph(id, mv, mv ? L : [L[L.length - 1]]); };
  k.hole = function (x, y, w, h, s, o, f) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + (s || []).map(function (q, i) { return text(x + w / 2, y + h / 2 + 8 + (i - (s.length - 1) / 2) * 32, q, { a: 'middle', s: f || 'font-size:23px;font-weight:600' }); }).join(''), KP(Object.assign({ now: [] }, o))); };
  k.hl19 = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r + 7) + '"/>'; };
  k.card19 = function (x, y, w, h, inner, o) { return part(k.hl19(x, y, w, h, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>' + inner, KP(o)); };
  // two cards at one place, one after the other: [icon, head, line, sentence, '@head', '@line', the end]
  k.next = function (x, y, w, rows) { return rows.map(function (r) { return k.duoI(r[0], x, y, w, r[1], r[2], { on: r[3], off: r[6], now: [r[3]], wait: r[4] }, {}, { on: r[3], off: r[6], wait: r[5] || r[4] }); }).join(''); };

  // ---- the stack
  var G = { base: ['Linux, Python', 100, '#66789A'], dir: ['/app', 48, '#4A6590'], list: ['The list', 48, '#7A6A45'], libs: ['Libraries', 150, '#6A5BA6'], files: ['The shop files', 76, '#3F6BA8'] }, ORD = { slow: ['base', 'dir', 'files', 'libs'], good: ['base', 'dir', 'list', 'libs', 'files'] }, ST = { cached: ['#3F8F5F', 'Cached'], 'new': ['#2F6FD8', 'New'], bad: ['#B4553F', 'Again'] };
  var X = 852, W = 332, IX = 868, IW = 300, BOT = 630;
  var L = k.L19 = { X: X, W: W, IX: IX, IW: IW, G: G, h: function (q) { return G[q][1]; }, y: function (ord, key) { var y = BOT, i, a = ORD[ord]; for (i = 0; i < a.length; i++) { y -= G[a[i]][1]; if (a[i] === key) return y; y -= 6; } } };
  L.frame = function (o, name) { return part(k.hl19(X, 96, W, 550, 14) + '<rect class="sheet" x="' + X + '" y="96" width="' + W + '" height="550" rx="14"/>' + k.known('image', X + 38, 130, 38) + text(X + 68, 139, name || 'The image', B), KP(Object.assign({ on: 0, now: [] }, o))); };
  L.layD = function (y, key, state, f, w) {
    f = f || {}; w = w || IW; var g = G[key], h = f.h || g[1], c = state ? ST[state][0] : g[2], r = f.r === undefined ? (state ? ST[state][1] : '') : f.r, ty = key === 'libs' && h > 100 ? y + 34 : y + h / 2 + 8, s, x = f.x === undefined ? IX : f.x, FS = 'font-weight:650;fill:#fff;font-size:';
    s = '<g class="own">' + k.layerD(x, y, w, h, c, '', '', { c: c, n: key === 'base' ? 2 : 1 });
    if (key === 'base') { s += '<text x="' + (x + 18) + '" y="' + (y + h / 4 + 7) + '" style="' + FS + '23px">Python 3.13</text><text x="' + (x + 18) + '" y="' + (y + h * .75 + 9) + '" style="' + FS + '23px">A small Linux</text>'; ty = y + h / 4 + 7; }
    else s += '<text' + (key === 'dir' ? ' class="mono"' : '') + ' x="' + (x + 18) + '" y="' + ty + '" style="' + FS + '23px">' + (f.name || g[0]) + '</text>';
    if (r) s += '<text x="' + (x + w - 16) + '" y="' + ty + '" text-anchor="end" style="' + FS + '22px;font-weight:700">' + r + '</text>';
    if (key === 'libs' && h > 100) ['pillow', 'reportlab', 'stripe'].concat(f.q ? ['qrcode'] : []).forEach(function (p, i) { var a = x + 16 + (i % 2) * (w - 32 + 8) / 2, b = (w - 40) / 2, u = y + 50 + Math.floor(i / 2) * 46; s += '<rect x="' + a + '" y="' + u + '" width="' + b + '" height="38" rx="8" fill="#fff" fill-opacity="' + (i === 3 ? 1 : .92) + '"/><text x="' + (a + b / 2) + '" y="' + (u + 27) + '" text-anchor="middle" style="font-size:21px;font-weight:650;fill:#1F2A44">' + p + '</text>'; });
    return s + '</g>';
  };
  L.lay = function (id, ord, key, o, state, f) { var y = L.y(ord, key); return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + k.hl19(IX, y, IW, G[key][1], 8) + L.layD(y, key, state, f) + '</g>', KP(Object.assign({ on: 0, now: [] }, o))); };
  L.lays = function (ord, keys, o, state, f) { return keys.map(function (q) { return L.lay(0, ord, q, o, state, f); }).join(''); };

  // one layer that changes its state: rows = [[state, sentence, '@word' or 0, [now], more], ...]; each one goes when the next one comes. last = the sentence where it is gone
  L.chain = function (ord, key, rows, last) { return rows.map(function (r, i) { var x = rows[i + 1]; return L.lay(0, ord, key, { on: r[1], off: x ? (x[2] ? x[1] + x[2] : x[1]) : last, wait: r[2], now: r[3] || [] }, r[0], r[4]); }).join(''); };
  // the store of the build cache: a cabinet with shelves, f.n boards
  k.cache19 = function (x, y, w, h, o, f) { f = f || {}; return part(k.hl19(x, y, w, h, 14) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + k.grad(['#E4EBF6', '#C6D3E8']) + '" stroke="#7F95BB" stroke-width="1.800"/><rect x="' + (x + 12) + '" y="' + (y + 50) + '" width="' + (w - 24) + '" height="' + (h - 62) + '" rx="8" fill="#F7FAFE" stroke="#7F95BB" stroke-width="1.400"/>' + (f.boards || []).map(function (q) { return '<rect x="' + (x + 12) + '" y="' + q + '" width="' + (w - 24) + '" height="8" fill="#AFC0DC"/>'; }).join('') + '</g>' + k.known('disk', x + 32, y + 26, 34) + (f.name === 0 ? '' : text(x + 58, y + 34, 'Build cache', B)), KP(o)); };
  // ---- a stopwatch and its number
  k.watchD = function (x, y, r, c) { c = c || '#2C4273'; var i, s = ''; for (i = 0; i < 12; i++) { var a = i * Math.PI / 6; s += '<path d="M' + n(x + Math.sin(a) * (r - 13)) + ',' + n(y - Math.cos(a) * (r - 13)) + ' L' + n(x + Math.sin(a) * (r - 8)) + ',' + n(y - Math.cos(a) * (r - 8)) + '" stroke="' + c + '" stroke-width="2.400" stroke-linecap="round"/>'; } return '<g class="own"><rect x="' + (x - 7) + '" y="' + (y - r - 15) + '" width="14" height="14" rx="3" fill="' + c + '"/><rect x="' + (x - 14) + '" y="' + (y - r - 21) + '" width="28" height="10" rx="5" fill="' + c + '"/><circle cx="' + x + '" cy="' + y + '" r="' + (r - 2) + '" fill="#fff" stroke="' + c + '" stroke-width="5"/>' + s + '<path d="M' + x + ',' + y + ' L' + n(x + r * .38) + ',' + n(y - r * .4) + '" stroke="#B4553F" stroke-width="4" stroke-linecap="round"/><circle cx="' + x + '" cy="' + y + '" r="4.500" fill="' + c + '"/></g>'; };
  k.clock19 = function (id, x, y, w, h, words, list, o, f) { f = f || {}; var r = f.z || 46, wide = f.wide; return k.card19(x, y, w, h, wide ? k.watchD(x + 24 + r, y + h / 2 + 8, r) + text(x + 2 * r + 46, y + h / 2 + 34, words, { c: 'k' }) : k.watchD(x + w / 2, y + 38 + r, r) + text(x + w / 2, y + h - 20, words, { a: 'middle', c: 'k' }), o) + k.roll(id, wide ? x + 2 * r + 46 : x + w / 2, wide ? y + h / 2 + 2 : y + h - 54, list, f.fs || 46, Object.assign({}, o, { now: [] }), { a: wide ? 'start' : 'middle', c: f.c }); };
  // the numbers of a clock from 0 to the end, and its keys: k.run19(13.8) = ['0.0 s', ...], k.keys19(list, from, ms)
  k.run19 = function (end, m) { var i, a = []; m = m || 9; for (i = 0; i < m; i++) a.push((end * i / m).toFixed(1) + ' s'); a.push(end.toFixed(1) + ' s'); return a; };
  k.keys19 = function (list, from, ms) { return list.map(function (_, i) { return [from + ms * i / (list.length - 1), i]; }).slice(1); };

  k.bl = function (cached, no, step, time, w) { w = w || 57; var a = '=> ' + (cached ? 'CACHED ' : '') + '[' + no + '] ' + step, pad = Array(Math.max(1, w - a.length - time.length) + 1).join(' '); return a.replace('=>', '=&gt;').replace('CACHED', k.gd('CACHED')) + pad + time; };

  // ---- the suitcase
  var U = 27, V = 20, H = 42, CC = { t: '#7D97BF', l: '#6C87B2', r: '#56709B' }, face = P.face, box = P.box, HT = { shirts: 14, shoes: 12, jacket: 16 };
  k.INES = { top: '#7C93B0', topD: '#62789A', hair: '#1F1B1A', who: 'cu3', cut: 'bob', wears: 'jumper', pants: '#3A4153', pantsD: '#2C3242' };
  k.HT19 = HT;
  k.shirt19 = function (z, c) { var a = function (u, v) { return Q(0, 0, u, v, z + 4.700); }; return box(0, 0, -20, 20, -14, 14, z, z + 4.5, c) + face([a(-20, -5), a(-13, 0), a(-20, 5)], '#F7F9FC', { o: .4 }) + face([a(-19.5, -9), a(-12, -2), a(-15, 0), a(-19.8, -4)], '#fff', { o: .5 }) + face([a(-19.5, 9), a(-12, 2), a(-15, 0), a(-19.8, 4)], '#fff', { o: .5 }) + [-7, 0, 7, 14].map(function (u) { var q = a(u, 0); return '<circle cx="' + n(q[0]) + '" cy="' + n(q[1]) + '" r="1" fill="#46536E"/>'; }).join(''); };
  k.SH19 = [{ t: '#E3ECF8', l: '#C5D5EC', r: '#A9BFDD' }, { t: '#D9EBDD', l: '#B9D5C0', r: '#9CBFA5' }, { t: '#F1DDD4', l: '#DDBFB2', r: '#C7A394' }];
  k.thing19 = function (kind) {
    if (kind === 'shirts') return k.shirt19(0, k.SH19[2]) + k.shirt19(4.7, k.SH19[1]) + k.shirt19(9.4, k.SH19[0]);
    if (kind === 'shoes') { var p = Q(0, 0, 2, 8, 0), q = Q(0, 0, -2, -7, 0); return '<g>' + K.Shoe(p[0], p[1], { s: 1.75, c: '#8A5A3C' }) + K.Shoe(q[0], q[1], { s: 1.75, c: '#8A5A3C' }) + '</g>'; }
    var c = { t: '#46588A', l: '#3A4A78', r: '#2C3A62' }, a = function (u, v) { return Q(0, 0, u, v, 16.2); }, L1 = function (d, w, col) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }, P2 = function (u, v) { return n(a(u, v)[0]) + ',' + n(a(u, v)[1]); };
    // a padded jacket, folded: seams across, a zip, the collar at one end, the two sleeves at the sides
    var seam = [-9, -1, 7, 15].map(function (u) { return L1('M' + P2(u, -15.5) + ' L' + P2(u, 15.5), 1.3, '#33447A'); }).join(''), sl = function (v0, v1) { return box(0, 0, -12, 17, v0, v1, 16, 18.4, { t: '#6C82BC', l: '#4A5D98', r: '#3B4C80' }); };
    return box(0, 0, -22, 22, -16, 16, 0, 16, { t: '#5670AC', l: '#40528A', r: '#32426E' }) + seam + sl(8, 14.5) + L1('M' + P2(-13, 0) + ' L' + P2(21, 0), 2, '#E3EAF6') + sl(-14.5, -8) + box(0, 0, -22, -14, -9, 9, 16, 21, { t: '#8FA3D4', l: '#6C82BC', r: '#566BA6' });
  };
  // the case in two parts: its back with the open lid, and its front of clear plastic
  k.caseBack = function () {
    var a = function (u, v, z) { return Q(0, 0, u, v, z); }, s = P.shadow(0, 0, -U, U, -V, V);
    s += face([a(-U, V, H), a(U, V, H), a(U, V + 5, H + 40), a(-U, V + 5, H + 40)], '#8FA6CB', { o: .9 }) + face([a(-U + 4, V, H + 4), a(U - 4, V, H + 4), a(U - 4, V + 4.4, H + 36), a(-U + 4, V + 4.4, H + 36)], '#DCE6F5', { o: .5 });
    s += face([a(-U, -V, 0), a(U, -V, 0), a(U, V, 0), a(-U, V, 0)], '#C9D6EA', { o: .5 }) + face([a(-U, V, 0), a(U, V, 0), a(U, V, H), a(-U, V, H)], '#E7EEF8', { o: .7 }) + face([a(-U, -V, 0), a(-U, V, 0), a(-U, V, H), a(-U, -V, H)], '#D5E0F0', { o: .7 });
    return s;
  };
  k.caseFront = function () {
    var a = function (u, v, z) { return n(Q(0, 0, u, v, z)[0]) + ',' + n(Q(0, 0, u, v, z)[1]); }, W = function (p) { return 'M' + p.join(' L') + ' Z'; }, c = '#46608F', s = '';
    s += '<path d="' + W([a(-U, -V, 0), a(U, -V, 0), a(U, -V, H), a(-U, -V, H)]) + '" fill="#A9C1E6" fill-opacity=".2"/><path d="' + W([a(U, -V, 0), a(U, V, 0), a(U, V, H), a(U, -V, H)]) + '" fill="#7F9BCB" fill-opacity=".26"/>';
    s += '<path d="M' + a(-U, V, H) + ' L' + a(-U, -V, H) + ' L' + a(U, -V, H) + ' L' + a(U, V, H) + '" fill="none" stroke="' + c + '" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"/><path d="M' + a(-U, -V, H) + ' L' + a(-U, -V, 0) + ' L' + a(U, -V, 0) + ' L' + a(U, V, 0) + ' L' + a(U, V, H) + ' M' + a(U, -V, 0) + ' L' + a(U, -V, H) + '" fill="none" stroke="' + c + '" stroke-width="1.900" stroke-linejoin="round"/>';
    // the handle and two locks
    return s + '<path d="M' + a(-8, -V, H - 9) + ' L' + a(-8, -V - 5, H - 9) + ' L' + a(8, -V - 5, H - 9) + ' L' + a(8, -V, H - 9) + '" fill="none" stroke="' + c + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' + [-18, 18].map(function (u) { return '<path d="M' + a(u, -V, H + 1) + ' L' + a(u, -V, H - 7) + '" stroke="#C9A24A" stroke-width="3.600" stroke-linecap="round"/>'; }).join('');
  };
  k.stand19 = function (list) { var z = 1, o = {}; list.forEach(function (q) { o[q] = z; z += HT[q]; }); return o; };
  k.case19 = function (x, y, F, list) { var z = k.stand19(list); return '<g transform="translate(' + x + ' ' + y + ') scale(' + F + ')">' + k.caseBack() + list.map(function (q) { return '<g transform="translate(0 ' + -z[q] + ')">' + k.thing19(q) + '</g>'; }).join('') + k.caseFront() + '</g>'; };
})();
