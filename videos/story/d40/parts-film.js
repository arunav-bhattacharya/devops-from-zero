/* What only this film has: the lamps of the opening, the bridge with three lanes (steps 3 and 4), the file bookshop.yaml in its states, small signs and a line of time. The Deployment and its Pods: parts-deployment.js. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, draw = k.draw, KP = t.KP, D = k.tokd, INK = '#24345A', n = P.n;
  var tx = k.tx = function (x, y, s, z, a, w, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + z + 'px;font-weight:' + (w || 600) + ';fill:' + (c || '#1F2A44') + '">' + s + '</text>'; };
  k.GRN = function (q) { return '<tspan fill="#8FE0AE">' + q + '</tspan>'; }; k.RED = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; };
  k.C = { RED: '#C07F6E', OK: '#7FA487', GR: '#8DA3C4' };

  // ---- a lamp that hangs: (x, y) = the upper end of its socket, r = the size of the bulb. state: 'on' green light, 'off' no light, 'bad' red. v: the version, written on the bulb. T: the text tools of the panel, or 0 = normal text
  k.lampSocket = function (x, y, z) { z = z || 1; return '<g class="own"><rect x="' + (x - 17 * z) + '" y="' + y + '" width="' + 34 * z + '" height="' + 34 * z + '" rx="' + 5 * z + '" fill="#2E5FB4" stroke="' + INK + '" stroke-width="1.600"/><path d="M' + (x - 17 * z) + ',' + (y + 11 * z) + ' h' + 34 * z + ' M' + (x - 17 * z) + ',' + (y + 21 * z) + ' h' + 34 * z + '" stroke="#fff" stroke-opacity=".45" stroke-width="1.800"/></g>'; };
  k.lampBulb = function (x, y, z, state) {
    z = z || 1; var c = { on: ['#CFE8DF', '#2F7D55'], off: ['#EEF1F6', '#8794AE'], bad: ['#F6D5CB', '#B24A31'] }[state], r = 46 * z, cy = y + 34 * z + 14 * z + r, s = '', i;
    if (state === 'on') for (i = 0; i < 9; i++) { var a = (-20 + i * 27.5) * Math.PI / 180; s += '<path d="M' + n(x + Math.cos(a) * (r + 9 * z)) + ',' + n(cy + Math.sin(a) * (r + 9 * z)) + ' L' + n(x + Math.cos(a) * (r + 19 * z)) + ',' + n(cy + Math.sin(a) * (r + 19 * z)) + '" stroke="' + c[1] + '" stroke-width="' + 3.4 * z + '" stroke-linecap="round"/>'; }
    return '<g class="own">' + s + '<rect x="' + (x - 14 * z) + '" y="' + (y + 34 * z) + '" width="' + 28 * z + '" height="' + 18 * z + '" fill="#BFD0EE" stroke="' + INK + '" stroke-width="1.500"/><circle cx="' + x + '" cy="' + cy + '" r="' + r + '" fill="' + c[0] + '" stroke="' + (state === 'off' ? INK : c[1]) + '" stroke-width="1.900"/><path d="M' + (x - r * .62) + ',' + (cy - r * .2) + ' a' + r * .66 + ',' + r * .66 + ' 0 0 1 ' + r * .36 + ',-' + r * .4 + '" fill="none" stroke="#fff" stroke-width="' + 4 * z + '" stroke-linecap="round"/></g>';
  };
  // the cable from a to b, through the upper ends of the sockets
  k.lampCable = function (x, y, w, sag) { return '<path class="own" d="M' + x + ',' + y + ' Q' + (x + w / 2) + ',' + (y + 2 * sag) + ' ' + (x + w) + ',' + y + '" fill="none" stroke="' + INK + '" stroke-width="3"/>'; };
  k.lampAt = function (y, sag, f) { return y + 4 * sag * f * (1 - f); };      // the height of the cable at the part f of its width

  // ---- the bridge: three lanes along u. K.Bridge3 = deck, piers and the land at both ends; K.Lane3 {v, state: 'old' | 'closed' | 'new' | 'holes'} = the surface of one lane; K.Block3 {v} = the barrier at both ends of a lane
  var U = 176, LV = 36, V = LV * 1.5 + 6, EN = 44; P.BR = { U: U, LV: LV, V: V, EN: EN };
  var ST = { t: '#D9DFEA', l: '#B9C4D8', r: '#9AA8C2' }, LAND = { t: '#C9D5C6', l: '#A8B8A5', r: '#8A9C88' };
  K.Bridge3 = function (x, y) {
    var s = '', i, w = Q(x, y, 0, 0, 62);
    s += P.plate(x, y, -U + 4, U - 4, -V - 16, V + 16, -62, '#C5DAF0', { R: 6 });
    [[-1, -V + 20], [0, 0], [1, V - 20]].forEach(function (q) { var c = Q(x, y, q[0] * 90 - 20, q[1], -62); s += '<path d="M' + n(c[0]) + ',' + n(c[1]) + ' q7,-4 14,0 t14,0 t14,0" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/>'; });
    s += P.box(x, y, -U - EN, -U, -V - 18, V + 18, -62, -12, LAND) + P.box(x, y, -U - EN, -U, -V, V, -12, 0, ST, { R: 3 });
    [-62, 62].forEach(function (u) { s += P.box(x, y, u - 12, u + 12, -V + 6, V - 6, -62, -12, ST); });
    s += P.box(x, y, U, U + EN, -V - 18, V + 18, -62, -12, LAND) + P.box(x, y, U, U + EN, -V, V, -12, 0, ST, { R: 3 }) + P.box(x, y, -U, U, -V, V, -12, 0, ST);
    for (i = -1; i < 2; i++) s += P.plate(x, y, -U - EN + 2, U + EN - 2, i * LV - LV / 2 + 1.4, i * LV + LV / 2 - 1.4, .1, '#A3ACBB', { R: 1 });
    for (i = 0; i < 2; i++) for (var u = -U - EN + 10; u < U + EN - 14; u += 26) s += P.plate(x, y, u, u + 13, (i - .5) * LV - 1, (i - .5) * LV + 1, .3, '#fff', { R: .6 });
    return s;
  };
  K.Rail3 = function (x, y, o) { var v = (o.back ? 1 : -1) * (V - 1), s = '', u, a = Q(x, y, -U, v, 17), b = Q(x, y, U, v, 17); for (u = -U; u <= U; u += 32) { var p = Q(x, y, u, v, 0); s += '<path d="M' + n(p[0]) + ',' + n(p[1]) + ' v-17" stroke="#8792A8" stroke-width="2.200" stroke-linecap="round"/>'; } return s + '<path d="M' + n(a[0]) + ',' + n(a[1]) + ' L' + n(b[0]) + ',' + n(b[1]) + '" stroke="#6E7C97" stroke-width="3" stroke-linecap="round"/>'; };
  K.Lane3 = function (x, y, o) {
    var v = o.v * LV, a = v - LV / 2 + 1.4, b = v + LV / 2 - 1.4, st = o.state, s = P.plate(x, y, -U, U, a, b, .15, { old: '#9AA3B2', closed: '#C9B79C', 'new': '#46536E', holes: '#46536E' }[st], { R: 1 });
    var at = function (u, q) { return Q(x, y, u, v + q, .4); }, crack = function (u, q) { var p = at(u, q); return '<path d="M' + n(p[0] - 12) + ',' + n(p[1] - 3) + ' l7,4 l5,-3 l7,5 l6,-2" fill="none" stroke="#5F6A7E" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/>'; };
    if (st === 'old') s += [-150, -96, -40, 14, 66, 128].map(function (u, i) { return crack(u, i % 2 ? 7 : -6); }).join('') + [-122, 44, 100].map(function (u) { return P.plate(x, y, u, u + 15, v - 6, v + 7, .3, '#848E9F', { R: 2 }); }).join('');
    if (st === 'new') s += P.plate(x, y, -U + 3, U - 3, a + 2, a + 3.4, .3, '#DDE4EE', { R: .5 });
    if (st === 'holes') s += [-128, -62, 8, 74, 136].map(function (u, i) { var p = at(u, i % 2 ? 6 : -5); return '<ellipse cx="' + n(p[0]) + '" cy="' + n(p[1]) + '" rx="12" ry="5.400" fill="#1E2636" stroke="#B4553F" stroke-width="2"/>'; }).join('');
    return s;
  };
  K.Block3 = function (x, y, o) { var u = o.u, a = o.v * LV - LV / 2 + 4, b = o.v * LV + LV / 2 - 4, s = '', p, q, i; [a, b].forEach(function (v) { p = Q(x, y, u, v, 0); s += '<path d="M' + n(p[0]) + ',' + n(p[1]) + ' v-22" stroke="#6E7C97" stroke-width="2.800" stroke-linecap="round"/>'; });
    p = Q(x, y, u, a, 19); q = Q(x, y, u, b, 19); var m = function (f) { return n(p[0] + (q[0] - p[0]) * f) + ',' + n(p[1] + (q[1] - p[1]) * f); }; s += '<path d="M' + m(-.06) + ' L' + m(1.06) + '" stroke="#5F6A7E" stroke-width="10" stroke-linecap="round"/><path d="M' + m(-.06) + ' L' + m(1.06) + '" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'; for (i = 0; i < 3; i++) s += '<path d="M' + m(.08 + i * .33) + ' L' + m(.24 + i * .33) + '" stroke="#C0624B" stroke-width="8"/>'; return s; };
  K.TruckRoll = function (x, y) {      // a road roller, 60 long, its drum at the right
    var Y = { t: '#E2C58C', l: '#C9A661', r: '#A98746' }, p = Q(x, y, 22, -11, 9), s = P.shadow(x, y, -26, 32, -11, 11) + P.box(x, y, -26, 10, -10, 10, 7, 20, Y) + P.box(x, y, -20, 0, -9, 9, 20, 40, { t: '#F1E3C4', l: '#C9D9EA', r: '#A9BDDA' });
    return s + '<g transform="' + P.onU(x, y, -11, 0) + '"><circle cx="-16" cy="-8" r="8.500" fill="#2B3650"/><circle cx="-16" cy="-8" r="3.500" fill="#C9D1DF"/><circle cx="21" cy="-10.500" r="11" fill="#8792A8" stroke="#46536E" stroke-width="1.400"/><circle cx="21" cy="-10.500" r="3.600" fill="#46536E"/><path d="M6,-14 H21" stroke="#A98746" stroke-width="4" stroke-linecap="round"/></g>';
  };
  // B = k.bridge3(x, y, f): (x, y) = the middle of the road, f = its size. B.at(u, v, z) = a point. Each function gives a finished part
  k.bridge3 = function (X, Y, f) {
    var B = { f: f, at: function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [X + f * q[0], Y + f * q[1]]; }, way: function (u) { return [f * u, f * u / 2]; } };
    var put = function (id, name, p, z, look, o) { return part((id ? '<g id="' + id + '">' : '<g>') + draw(name, p[0], p[1], z, look || {}) + '</g>', KP(o)); };
    B.deck = function (o) { return part('<path class="halo" transform="translate(' + X + ' ' + Y + ') scale(' + f + ')" d="' + P.ringD(0, 64, -U - EN - 14, U + EN + 14, -V - 32, V + 32, 20, 0) + '"/>' + draw('Bridge3', X, Y, f) + draw('Rail3', X, Y, f, { back: 1 }), KP(o)); };
    B.rail = function (o) { return put('', 'Rail3', [X, Y], f, {}, o); };
    B.lane = function (id, v, st, o) { return put(id, 'Lane3', [X, Y], f, { v: v, state: st }, o); };
    B.block = function (id, v, o) { return part('<g id="' + id + '">' + draw('Block3', X, Y, f, { v: v, u: -U + 8 }) + draw('Block3', X, Y, f, { v: v, u: U - 8 }) + '</g>', KP(o)); };
    B.car = function (id, u, v, c, o) { return put(id, 'Car', B.at(u, v * LV), f * .82, { c: c }, o); };
    B.roll = function (id, u, v, o) { return put(id, 'TruckRoll', B.at(u, v * LV), f * .9, {}, o); };
    B.man = function (id, u, v, look, o, z) { return part('<g id="' + id + '">' + k.halo(B.at(u, v)[0], B.at(u, v)[1], 22 * f, 11 * f) + draw(look.builder ? 'Builder' : 'Figure', B.at(u, v)[0], B.at(u, v)[1], (z || .92) * f, look) + '</g>', KP(o)); };
    // the manager on the ground beside the bridge, z = the size of the man, and the plan with three lanes. B.mark(id, i, o) = the tick of lane i on the plan
    B.boss = function (x, y, z, o) { return part(k.halo(x, y, 26 * z, 12 * z) + draw('Figure', x, y, z, { who: 'cu19' }), KP(o)); };
    B.plan = function (x, y, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="146" height="124" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="134" height="112" rx="9"/>' + [0, 1, 2].map(function (i) { return tx(x + 16, y + 34 + i * 32, 'Lane ' + (i + 1), 21); }).join(''), KP(o)); };
    B.mark = function (x, y, i, o) { return part('<g transform="translate(' + (x + 108) + ' ' + (y + 27 + i * 32) + ') scale(.78)">' + k.tick(0, 0) + '</g>', KP(o)); };
    return B;
  };

  // ---- the file bookshop.yaml. f: { v: '1.1', basket: 'basket', check: 1, replicas: 3 }. It gives the lines with their colours, line 1 at place 0
  k.YAML = function (f) { var y = function (a, b) { return D.k(a) + ':' + (b ? ' ' + b : ''); }; f = f || {};
    return [y('apiVersion', D.s('apps/v1')), y('kind', D.s('Deployment')), y('metadata'), '  ' + y('name', D.s('bookshop')), y('spec'), '  ' + y('replicas', D.n(f.replicas || 3)), '  ' + y('strategy'), '    ' + y('rollingUpdate'), '      ' + y('maxSurge', D.n(1)), '      ' + y('maxUnavailable', D.n(0)), '  ' + y('selector'), '    ' + y('matchLabels'), '      ' + y('app', D.s('bookshop')), '  ' + y('template'), '    ' + y('metadata'), '      ' + y('labels'), '        ' + y('app', D.s('bookshop')), '    ' + y('spec'), '      ' + y('containers'), '        - ' + y('name', D.s('shop')), '          ' + y('image', D.s('bookshop:' + (f.v || '1.1'))), '          ' + y('env'), '            - ' + y('name', D.s('BASKET_HOST')), '              ' + y('value', D.s(f.basket || 'basket')), '          ' + y('readinessProbe'), '            ' + y('httpGet') + ' { ' + D.k('path') + ': ' + D.s('/readyz') + ', ' + D.k('port') + ': ' + D.n('8000') + ' }', '            ' + y('periodSeconds', D.n(3))]; };
  // a card with one line, h high (52): its sign, its words. k.one(x, y, w, 'image', 'Which image', o)
  k.one = function (x, y, w, icon, s, o, f) { f = f || {}; var h = f.h || 52, z = f.z || 23, p = icon ? h + 4 : 22; if (k.tw2(s, z, 650) + p + 14 > w) throw new Error('card too narrow: ' + s); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="17"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + (icon ? k.known(icon, x + h / 2 + 3, y + h / 2, h * .66, f.i) : '') + tx(x + p, y + h / 2 + z * .35, s, z, 'start', 650, f.c), KP(o)); };
  // the basket: a database with its name. (x, y) = the upper left corner. gone: only the place, with other words
  k.basket = function (x, y, w, h, name, o, gone) { return part((gone ? '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13" fill="#fff" fill-opacity=".6" stroke="#B4553F" stroke-width="2" stroke-dasharray="8 7"/>' + tx(x + w / 2, y + h / 2 + 8, name, 22, 'middle', 650, '#8E3A26') : '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="18"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13"/>' + k.known('database', x + 34, y + h / 2, 42) + '<text class="mono" x="' + (x + 66) + '" y="' + (y + h / 2 + 8) + '" style="font-size:22px;font-weight:650">' + name + '</text>'), KP(o)); };
  // a clock with its time: k.time(x, y, w, '9:00', o)
  k.time = function (x, y, w, s, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="82" rx="18"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="70" rx="13"/>' + k.known('schedule', x + 40, y + 35, 44) + tx(x + 78, y + 47, s, 34, 'start', 700, c), KP(o)); };
  // bars on a line of time, one for each copy: rows = [[from, to, '1.1'], ...] from 0 to 1
  k.span = function (x, y, w, rows, o, f) { f = f || {}; var g = f.g || 26, h = f.h || 18; return part('<g class="own">' + rows.map(function (r, i) { return '<rect x="' + (x + w * r[0]) + '" y="' + (y + i * g) + '" width="' + w * (r[1] - r[0]) + '" height="' + h + '" rx="6" fill="' + k.VER[r[2]] + '"/>'; }).join('') + '</g>', KP(o)); };
})();
