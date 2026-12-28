/* The row of steps 12, 13 and 16: three copies behind the Service, each one with a lamp, and the helper (kubelet) that asks it.
     k.cop(id, x, y, w, h, name)      one copy: 'r' ready, 'c' closed (the container is on, the lamp is off), 's' stuck, 'n' a new container
     R = k.rowp(id, o)      the Service, its ways and the three copies; R.s = the drawing. R.to(n, mv, { cop: [start, keys], folk: [start, keys], way: [start, keys] }) in EACH go */
(function () {
  var k = KIT, t = k.work, part = k.part, KP = t.KP, OKC = '#3F8F5F', BADC = '#B4553F', SAND = '#B08A3E', INK = '#1F2A44', ST = { r: ['#EEF4FF', '#326CE5', 'Ready 1/1', '#6F93B8'], c: ['#FBF6EA', SAND, 'Ready 0/1', '#6F93B8'], s: ['#FBF0EC', BADC, 'Answers nobody', '#6F93B8'], n: ['#EAF6EE', OKC, 'New container', '#4E9A72'] };
  k.cop = function (id, x, y, w, h, name) {
    return '<g transform="translate(' + x + ' ' + y + ')">' + k.hlr43(0, 0, w, h, 14) + Object.keys(ST).map(function (q, i) { var S = ST[q], tw = k.tw2(S[2], 21, 650), x0 = (w - tw - 34) / 2, cy = h - 21, ch = h - 36 - 42;
      var lamp = q === 'r' || q === 'n' ? '<circle cx="' + (x0 + 12) + '" cy="' + cy + '" r="11" fill="' + OKC + '"/><path d="M' + (x0 + 7) + ',' + (cy + .4) + ' l3.700,3.800 l6.500,-7.600" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>' : q === 'c' ? '<circle cx="' + (x0 + 12) + '" cy="' + cy + '" r="10" fill="#fff" stroke="' + SAND + '" stroke-width="3"/>' : '<circle cx="' + (x0 + 12) + '" cy="' + cy + '" r="11" fill="' + BADC + '"/><path d="M' + (x0 + 8) + ',' + (cy - 4) + ' l8,8 m0,-8 l-8,8" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>';
      return '<g class="own" id="' + id + '-' + q + '" opacity="' + (i ? 0 : 1) + '"><rect x="1.100" y="1.100" width="' + (w - 2.2) + '" height="' + (h - 2.2) + '" rx="14" fill="' + S[0] + '" stroke="' + S[1] + '" stroke-width="2.400"/>' + k.crate(12, 36, w - 24, ch, '', { c: S[3] }) + '<rect x="' + (w / 2 - 62) + '" y="' + (36 + ch / 2 - 18) + '" width="124" height="36" rx="8" fill="#fff"/>' + k.known('bookshop', w / 2 - 40, 36 + ch / 2, 27) + k.tx(w / 2 - 18, 36 + ch / 2 + 8, q === 's' ? 'Runs' : 'Shop', 22, 'start', 650) + lamp + k.tx(x0 + 32, cy + 7.500, S[2], 21, 'start', 650, q === 's' ? '#8E3A26' : q === 'c' ? '#7D5F1F' : INK) + '</g>'; }).join('') + '<g class="own">' + k.known('pod', 22, 19, 25) + k.tx(41, 26.500, name, 21) + '</g></g>';
  };
  k.copTo = function (id, mv, start, keys) { k.svTurn(id + '-', Object.keys(ST), mv, start, keys); };
  k.rowp = function (id, o, names, f) {
    f = f || {}; var X = [352, 636, 920], W = 264, Y = 404, H = 152, TY = 580, s = '', i, R = { X: X, W: W, Y: Y, H: H, cx: function (i) { return X[i] + W / 2; } }, at = function (i, j, n) { return [R.cx(i) + (j - (n - 1) / 2) * 82, 616]; };
    s += part('<path class="own" d="M298,' + TY + ' H' + R.cx(2) + ' M' + R.cx(1) + ',' + TY + ' V' + (Y + H + 6) + ' M' + R.cx(2) + ',' + TY + ' V' + (Y + H + 6) + '" fill="none" stroke="#2E8B8B" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><g id="' + id + 'w" class="own"><path d="M' + R.cx(0) + ',' + TY + ' V' + (Y + H + 6) + '" stroke="#2E8B8B" stroke-width="5" stroke-linecap="round"/></g>', KP(o));
    s += part(k.hlr43(96, Y, 202, 236, 16) + '<g class="own"><rect x="96" y="' + Y + '" width="202" height="236" rx="16" fill="#fff" stroke="#2E8B8B" stroke-width="3"/></g>' + k.known('service', 197, Y + 66, 78) + k.tx(197, Y + 142, 'Service', 27, 'middle', 700) + k.tx(197, Y + 174, 'the door of', 22, 'middle', 500) + k.tx(197, Y + 202, 'the shop', 22, 'middle', 500), KP(Object.assign({}, o, { now: f.service || [] })));
    [0, 1, 2].forEach(function (i) { s += part(k.cop(id + i, X[i], Y, W, H, names[i]), KP(Object.assign({}, o, { now: (f.now || [])[i] || [] }))); });
    s += part(k.folk(id + 'f', 6, 5, 5, { z: 15 }), Object.assign({ cls: 'keep' }, o)); R.s = s;
    R.folk = function (g) { var P = []; g.forEach(function (l, i) { l.forEach(function (j, m) { P[j] = at(i, m, l.length); }); }); return P; };
    R.to = function (mv, cop, copK, folk, folkK, way, wayAt) { [0, 1, 2].forEach(function (i) { k.copTo(id + i, mv, cop[i], (copK || []).map(function (q) { return [q[0], q[1][i]]; })); }); k.folkTo(id + 'f', mv, R.folk(folk), (folkK || []).map(function (q) { return [q[0], R.folk(q[1]), 800]; })); if (mv && wayAt !== undefined) k.fade(id + 'w', mv, wayAt, way, 260); else k.see(id + 'w', way); };
    // the helper above copy i, and its question or an answer
    R.ask = function (i, q, o, bad) { return k.ask43(R.cx(i) + 22, 366, q, o, bad, 22); }; R.help = function (i, o) { return part(k.known('kubelet', X[i] + 26, 366, 44), KP(o)); };
    return R;
  };
})();
