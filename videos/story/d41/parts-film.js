/* What only this film has: the old telephone switchboard (steps 1 and 23), the taxi company in soft 3D (steps 5 and 6), the files, and small cards. The Service, its Pods, its list and its calls: parts-service.js. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, n = P.n, t = k.work, part = k.part, draw = k.draw, KP = t.KP, D = k.tokd, INK = '#24345A', tx = function () { return k.tx.apply(k, arguments); }, mo = function () { return k.mo.apply(k, arguments); };      // both are in parts-service.js, which is read after this file
  k.GRN = function (q) { return '<tspan fill="#8FE0AE">' + q + '</tspan>'; }; k.RED = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; };
  k.C = { RED: '#C07F6E', OK: '#7FA487', GR: '#8DA3C4' };

  // ---- the switchboard, straight from the front, only its drawing: the texts come from the scene
  var B = k.sb = {};
  B.board = function (x, y, w, h) { var i, s = '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#BFD0EE" stroke="' + INK + '" stroke-width="1.800"/><rect x="' + (x + 9) + '" y="' + (y + 9) + '" width="' + (w - 18) + '" height="' + (h - 18) + '" rx="5" fill="#F4F7FC" stroke="' + INK + '" stroke-width="1.200"/><rect x="' + (x - 6) + '" y="' + (y + h) + '" width="' + (w + 12) + '" height="20" rx="4" fill="#DCE6F6" stroke="' + INK + '" stroke-width="1.600"/>'; return s + '</g>'; };
  B.small = function (x, y, w, rows) { var s = '', i, j; for (j = 0; j < rows; j++) for (i = 0; i < 9; i++) { var X = x + 34 + i * (w - 68) / 8, Y = y + j * 27; s += '<circle cx="' + n(X) + '" cy="' + Y + '" r="7.500" fill="#fff" stroke="' + INK + '" stroke-width="1.200"/><circle cx="' + n(X) + '" cy="' + Y + '" r="2.800" fill="' + INK + '"/>'; } return '<g class="own">' + s + '</g>'; };
  B.lamp = function (x, y, on) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="11" fill="' + (on ? '#5DB98A' : '#E3E8F1') + '" stroke="' + (on ? '#2F7D55' : '#8794AE') + '" stroke-width="1.800"/>' + (on ? '<path d="M' + (x - 5) + ',' + (y - 3) + ' a6,6 0 0 1 4,-4" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>' : '') + '</g>'; };
  B.jack = function (x, y, w, c) { w = w || 0; return '<g class="own"><rect x="' + (x - 25 - w / 2) + '" y="' + (y - 25) + '" width="' + (50 + w) + '" height="50" rx="25" fill="' + (c ? '#CFE8DF' : '#fff') + '" stroke="' + (c || INK) + '" stroke-width="2"/><rect x="' + (x - 14 - w / 2) + '" y="' + (y - 14) + '" width="' + (28 + w) + '" height="28" rx="14" fill="' + INK + '"/></g>'; };
  // a cord from the plug at (x, y) down to (X, Y), and its plug
  B.cord = function (x, y, X, Y, c) { var m = (y + 40 + Y) / 2, d = 'M' + x + ',' + (y + 38) + ' C' + x + ',' + (m + 24) + ' ' + X + ',' + (m - 24) + ' ' + X + ',' + Y; return '<g class="own"><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/><rect x="' + (x - 13) + '" y="' + (y - 12) + '" width="26" height="42" rx="7" fill="' + c + '" stroke="' + INK + '" stroke-width="1.800"/><rect x="' + (x - 7) + '" y="' + (y + 30) + '" width="14" height="11" rx="2" fill="#DCE6F6" stroke="' + INK + '" stroke-width="1.500"/><path d="M' + (x - 5) + ',' + (y - 5) + ' v26" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/></g>'; };
  B.box = function (x, y, w, h, c, bg) { return '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (bg || '#fff') + '" stroke="' + (c || INK) + '" stroke-width="1.800"/>'; };
  B.line = function (d, c) { return '<path class="own" d="' + d + '" fill="none" stroke="' + (c || '#2F7D55') + '" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>'; };

  // ---- the taxi: the car of the store, in the colour of a taxi, with the sign of its company on the door and on the roof
  var gold = function (h) { var r = parseInt(h.slice(1, 3), 16), g = parseInt(h.slice(3, 5), 16), b = parseInt(h.slice(5, 7), 16); if (!(g > r && g > b && g - Math.min(r, b) > 14)) return h; var l = (g + Math.min(r, b)) / 340, c = [232, 198, 112], up = Math.max(0, l - 1) * .9; return '#' + c.map(function (q) { var v = l < 1 ? q * (.45 + .55 * l) : q + (255 - q) * up; return ('0' + Math.round(Math.min(255, v)).toString(16)).slice(-2); }).join(''); };      // each green of the car gets a tone of taxi yellow
  K.TaxiCar = function (x, y, o) {
    var s = K.Car(x, y, { c: 'sage' }).replace(/#[0-9A-F]{6}/gi, gold), i, a = '', on = P.onU(x, y, -15, 0);
    for (i = 0; i < 9; i++) a += '<rect x="' + (-33 + i * 7) + '" y="' + (i % 2 ? -14 : -17.5) + '" width="7" height="3.500" fill="#2B3650"/>';
    s += '<g transform="' + on + '">' + a + '</g>';
    s += P.box(x, y, -16, 2, -5, 5, 35, 43, { t: '#FFFFFF', l: '#FFFFFF', r: '#D9DFEA' }, { w: .8 }) + '<g transform="' + P.onU(x, y, -5, 43) + '"><path d="M-14.200,1.800 h3.800 M-12.300,1.800 v4.600 M-9.400,6.400 l1.700,-4.600 l1.700,4.600 M-8.800,4.900 h2.200 M-4.600,1.800 l3,4.600 M-1.600,1.800 l-3,4.600 M.2,1.800 v4.600" fill="none" stroke="#1F2A44" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/></g>'; return s;
  };
  // C = k.town(x, y, f): a street, (x, y) = its middle. C.at(u, v). C.street(o), C.taxi(id, u, o), C.man(id, who, u, v, o, z), C.by(u, v) = the way of a step along the street
  k.town = function (X, Y, f) {
    var C = { f: f, at: function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [X + f * q[0], Y + f * q[1]]; } };
    C.street = function (o) { return part(k.under(X, Y, 176, 52, f) + draw('StopStreet', X, Y, f), KP(o)); };
    C.taxi = function (id, u, o) { var p = C.at(u, 24); return part('<g id="' + id + '">' + k.halo(p[0], p[1], 52 * f, 26 * f) + draw('TaxiCar', p[0], p[1], f * .96) + '</g>', KP(o)); };
    C.man = function (id, who, u, v, o, z) { var p = C.at(u, v, 4); return part('<g id="' + id + '">' + k.halo(p[0], p[1], 22 * f, 11 * f) + draw('Figure', p[0], p[1], (z || .8) * f, who) + '</g>', KP(o)); };
    C.by = function (a, b) { var p = C.at(a[0], a[1]), q = C.at(b[0], b[1]); return [q[0] - p[0], q[1] - p[1]]; };
    return C;
  };

  // ---- the files, line 1 at place 0
  var y = function (a, b) { return D.k(a) + ':' + (b ? ' ' + b : ''); };
  k.SVC = function (f) { f = f || {}; return [y('apiVersion', D.s('v1')), y('kind', D.s('Service')), y('metadata'), '  ' + y('name', D.s('prices')), y('spec'), '  ' + y('selector'), '    ' + y('app', D.s(f.app || 'prices')), '  ' + y('ports'), '    - ' + y('port', D.n(80)), '      ' + y('targetPort', D.n(f.to || 8000))]; };
  k.NETP = [y('apiVersion', D.s('networking.k8s.io/v1')), y('kind', D.s('NetworkPolicy')), y('metadata'), '  ' + y('name', D.s('prices-callers')), y('spec'), '  ' + y('podSelector'), '    ' + y('matchLabels'), '      ' + y('app', D.s('prices')), '  ' + y('policyTypes') + ' [' + D.s('Ingress') + ']', '  ' + y('ingress'), '    - ' + y('from'), '        - ' + y('podSelector'), '            ' + y('matchLabels'), '              ' + y('app', D.s('bookshop')), '      ' + y('ports'), '        - ' + y('port', D.n(8000))];
  k.ENV = function (v) { return ['- ' + y('name', D.s('BASKET_HOST')), '  ' + y('value', D.s('basket')), '- ' + y('name', D.s('PRICES_URL')), '  ' + y('value', D.s(v))]; };      // lines 23 to 26 of bookshop.yaml, without the 12 spaces before them

  // ---- small cards
  k.one = function (x, y, w, icon, s, o, f) { f = f || {}; var h = f.h || 52, z = f.z || 23, p = icon ? h + 4 : 22; if (k.tw2(s, z, 650) + p + 14 > w) throw new Error('card too narrow: ' + s); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="17"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + (icon ? k.known(icon, x + h / 2 + 3, y + h / 2, h * .66, f.i) : '') + tx(x + p, y + h / 2 + z * .35, s, z, 'start', 650, f.c), KP(o)); };
  // a server with its programs: k.box3(x, y, w, h, 'web-1', o)
  k.server = function (x, y, w, h, name, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="22"/><g transform="translate(' + x + ' ' + y + ')">' + k.rack(w, h, '', name) + '</g>', KP(o)); };
  // a frame with a name in its head: a cluster, a namespace, a field
  k.zone = function (x, y, w, h, icon, name, o, c) { c = c || ['#EEF4FF', '#326CE5']; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="25"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="20" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.200"/>' + (icon ? k.known(icon, x + 32, y + 27, 30) : '') + tx(x + (icon ? 56 : 22), y + 35, name, 22, 'start', 650), KP(o)); };
  // the phone with the app of the bookshop, h high; inner = what stands in it, from y + 90
  k.app = function (x, y, w, h, time, o, inner) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="40"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="34" fill="#fff" stroke="#1F2A44" stroke-width="7"/><rect x="' + (x + w / 2 - 34) + '" y="' + (y + 14) + '" width="68" height="18" rx="9" fill="#1F2A44"/></g>' + tx(x + 24, y + 32, time, 20, 'start', 650) + (inner || ''), KP(o)); };
  k.cover = function (x, y, w, h) { return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#A8604F" stroke="#24345A" stroke-width="1.600"/><path d="M' + (x + w * .1) + ',' + y + ' v' + h + '" stroke="#fff" stroke-opacity=".8" stroke-width="1.600"/><g transform="translate(' + (x + w * .55) + ' ' + (y + h / 2) + ') scale(' + w / 100 + ')" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"><path d="M-22,2 H22 V14 a10,10 0 0 1 -10,10 H-12 a10,10 0 0 1 -10,-10 Z M-31,2 H31 M-10,-8 q-5,-6 0,-11 M4,-8 q-5,-6 0,-11"/></g></g>'; };
})();
