/* The town of steps 4 and 5: three streets, a letter box in each one, a post worker with a bag, people with letters, and one sorting centre at the back. KIT.d56town: at(u, v, z) = a place on the page. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, KP = t.KP, F = 2, SX = 704, SY = 375, U = 142, V = 104, M = k.d56town = { F: F }, C = M.C = [-72, 20, 112], g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; };
  var at = M.at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [SX + F * q[0], SY + F * q[1]]; };
  // the ground with three roads and the cross road in front of the sorting centre
  K.D56Ground = function (x, y) {
    var s = P.shadow(x, y + 10, -U, U, -V, V) + P.box(x, y, -U, U, -V, V, -10, 0, { t: '#E4EDE0', l: '#C3D1BC', r: '#AEBEA7' }, { R: 10, f: 2.4 }), W = { t: '#F1EDE5' };
    C.forEach(function (c) { s += P.plate(x, y, c - 14, c + 27, -V + 3, 62, 0.4, '#F1EDE5', { R: 3, e: 1 }); }); s += P.plate(x, y, C[0] - 14, C[2] + 27, 36, 66, .4, '#F1EDE5', { R: 3, e: 1 });
    C.forEach(function (c) { s += P.plate(x, y, c - 11, c + 10, -V + 3, 60, .6, '#C6CFDE', { R: 2 }); }); s += P.plate(x, y, C[0] - 11, C[2] + 10, 39, 60, .6, '#C6CFDE', { R: 3 });
    C.forEach(function (c) { var d = ''; for (var v = -V + 12; v < 34; v += 16) { var a = Q(x, y, c, v, .8), b = Q(x, y, c, v + 7, .8); d += 'M' + P.n(a[0]) + ',' + P.n(a[1]) + ' L' + P.n(b[0]) + ',' + P.n(b[1]); } s += P.stroke(d, '#fff', 1.6); });
    return s;
  };
  // the sorting centre: a wide house with a gate, windows, and the sign of an envelope
  K.D56Centre = function (x, y) {
    var A = 62, B = 17, H = 40, s = P.shadow(x, y, -A, A, -B, B) + P.box(x, y, -A, A, -B, B, 0, H, { t: '#F4F1EB', l: '#EEF1F6', r: '#CDD5E2' }, { R: 3, f: 0 }), f = '', i;
    for (i = 0; i < 2; i++) f += P.r(-54 + i * 26, 16, 20, 24, '#8DA3C4', { s: 1, rx: 1.5 }) + [20, 25, 30, 35].map(function (q) { return P.r(-54 + i * 26, q, 20, 1, '#6E86AB'); }).join('');
    for (i = 0; i < 3; i++) f += P.glass(6 + i * 18, 18, 13, 12, '#5E7BA6'); f += P.r(-2.5, 3, 44, 11, '#2E5FB4', { rx: 2 }) + '<path d="M4,5.500 h9 v6 h-9 z m0,0 l4.500,3.500 l4.500,-3.500" fill="#fff" stroke="#24345A" stroke-width=".7"/><path d="M18,8.500 h19" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>';
    return s + g(P.onU(x, y, -B, H), f) + g(P.onV(x, y, A, H), P.glass(-10, 16, 20, 11, '#5E7BA6')) + P.box(x, y, -A - 3, A + 3, -B - 3, B + 3, H, H + 5, { t: '#6E93C4', l: '#4F78B4', r: '#3E639B' }, { R: 4, f: 1 });
  };
  // the letter box of the store of objects (PostBox), with its envelope on the front
  K.D56Box = function (x, y) {
    var O = { t: '#F4D3B4', l: '#E0A878', r: '#C78B5D' }, s = P.shadow(x, y, -11, 11, -10, 10) + P.box(x, y, -11, 11, -10, 10, 0, 4, { t: '#5A6884', l: '#46536E', r: '#3A4560' }, { R: 3 }) + P.box(x, y, -9.5, 9.5, -8.5, 8.5, 4, 36, O, { R: 3 }) + P.box(x, y, -11.5, 11.5, -10.5, 10.5, 36, 41, O, { R: 3.500 });
    return s + g(P.onU(x, y, -8.5, 36), '<rect x="-6" y="5" width="12" height="3" rx="1.4" fill="#3F4D6B"/><path d="M-6,12 h12 v8.500 h-12 z m0,0 l6,4.800 l6,-4.800" fill="#fff" stroke="#46536E" stroke-width=".9" stroke-linejoin="round"/>');
  };
  // an envelope from the front, its middle at 0, 0
  M.env = function (z, c) { return '<g class="own" transform="scale(' + (z || 1) + ')"><rect x="-19" y="-13" width="38" height="26" rx="3.500" fill="#fff" stroke="' + (c || '#46536E') + '" stroke-width="2"/><path d="M-18,-11 L0,4 L18,-11" fill="none" stroke="' + (c || '#46536E') + '" stroke-width="2" stroke-linejoin="round"/></g>'; };
  M.fly = function (id, z) { return part('<g id="' + id + '" opacity="0">' + M.env(z || .9) + '</g>', { on: 0, cls: 'keep' }); };
  var place = function (name, u, v, z, o, f) { var p = at(u, v); return part(k.halo(p[0], p[1], 32, 15) + k.draw(name, p[0], p[1], F * z, f || {}), KP(o)); };
  M.ground = function (o) { return part(k.draw('D56Ground', SX, SY, F), KP(o)); };
  M.centre = function (o) { var p = at(20, 82); return part(k.halo(p[0], p[1], 150, 60) + k.draw('D56Centre', p[0], p[1], F), KP(o)); };
  M.house = function (i, o) { var p = at(C[i] - 42, -6); return part(k.draw('HomeHouse', p[0], p[1], F * .66, { tone: ['brick', 'sage', 'blue'][i] }), KP(o)); };
  // the places in the street: the box, the worker behind it, a person in front of it
  M.B = function (i) { return [C[i] + 19, -52]; }; M.WP = function (i) { return [C[i] + 19, -26]; }; M.MP = function (i) { return [C[i] + 17, -84]; };
  M.box = function (i, o) { var q = M.B(i); return place('D56Box', q[0], q[1], .82, o); };
  var bag = '<g class="own"><path d="M-9,-60 L10,-34" stroke="#6B4E35" stroke-width="2.200" stroke-linecap="round"/><rect x="2" y="-38" width="17" height="15" rx="2.500" fill="#9A7350" stroke="#6B4E35" stroke-width="1"/><path d="M2,-36 h17 v5 q-8.500,5 -17,0 z" fill="#B58A62" stroke="#6B4E35" stroke-width="1"/></g>';
  M.worker = function (i, o, id) { var q = M.WP(i), p = at(q[0], q[1]), z = F * .56; return part((id ? '<g id="' + id + '">' : '') + k.halo(p[0], p[1], 34, 16) + k.draw('Figure', p[0], p[1], z, { who: ['cu15', 'cu23', 'cu6'][i], nr: 1 }) + '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + z + ')">' + bag + '</g>' + (id ? '</g>' : ''), KP(o)); };
  M.person = function (i, o) { var q = M.MP(i); return place('Figure', q[0], q[1], .54, o, { who: ['cu25', 'cu9', 'cu8'][i], nr: 4 }); };
  // a path of the page through places [u, v, z]
  M.path = function (l) { return 'M' + l.map(function (q) { return at(q[0], q[1], q[2] || 0).map(function (a) { return a.toFixed(1); }).join(','); }).join(' L'); };
  M.lead = function (a, b, o) { return part('<path class="own" d="M' + a.join(',') + ' L' + b.join(',') + '" stroke="#8DA3C4" stroke-width="2.200" fill="none"/><circle class="own" cx="' + b[0] + '" cy="' + b[1] + '" r="4.500" fill="#2F6FD8"/>', KP(Object.assign({}, o, { now: [] }))); };
})();
