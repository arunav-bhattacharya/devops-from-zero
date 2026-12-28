/* What only this film has: Frida, the house of the comparison (a floor with a kitchen and a door, and a cellar), the wall of bells, the shop with its store, small pictures (coins, a flame, a mast, a gate). The things of monitoring are in parts-watch.js. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, draw = k.draw, text = k.text, KP = t.KP, r = P.r, W = k.watch, box = P.box, onU = P.onU, ln = P.stroke;
  k.FRIDA = 'cu25';
  k.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var tk = function (name, c, s) { k.known.add(name, name, c, '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round">' + s + '</g>'); };
  tk('ticket', '#3F74C4', '<path d="M8.500 5.500h12M8.500 12h12M8.500 18.500h12"/><path d="M3 5l1.200 1.200L6.300 4M3 11.500l1.200 1.200 2.100-2.200M3 18l1.200 1.200L6.300 17"/>');
  tk('bin', '#7A8499', '<path d="M3.500 6h17M9 6V3.500h6V6M6 6l1 14.500h10L18 6M10 10.500v6M14 10.500v6"/>');
  tk('bellgrey', '#8794AE', '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.300 21a1.940 1.940 0 0 0 3.400 0"/>');

  // ---- the house: (x, y) = the middle of the floor. u right and down, v right and up
  var U = 108, V = 60, H = 92, ROOF = { t: '#DDB1A3', l: '#C07F6E', r: '#A06353' }, OAK = P.OAK;
  k.home = { x: 398, y: 396, f: 1.6, at: function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [398 + 1.6 * q[0], 396 + 1.6 * q[1]]; } };
  K.D49House = function (x, y) {
    var b = '', w = P.view(-34, 20, 52, 38, 2, { green: 1 }), i, s;
    for (i = 0; i < 18; i++) b += r(-104 + (i % 9) * 8, 42 + (i > 8 ? 9 : 0), 8, 9, i % 3 === 1 ? '#D9E6D6' : '#EAF1E8', { s: 1, w: .5 });
    b += r(-102, 12, 44, 20, '#EDE6DA', { s: 1 }) + ln('M-80,12 V32', '#B9AFA0', .8);
    b += r(38, 26, 44, H - 26, '#C9B08F', { s: 1 }) + r(42, 30, 36, H - 30, '#7FA0A3', { s: 1, w: .8 }) + r(47, 36, 26, 18, '#93B1B3', { rx: 1 }) + r(47, 70, 26, 18, '#93B1B3', { rx: 1 }) + r(50, 59, 20, 5.6, '#F4F1EB', { s: 1, rx: 1 }) + '<circle cx="74" cy="67" r="1.9" fill="#F1E8DC"/>';
    s = P.room(x, y, U, V, H, P.T.sage, b, w, null) + P.plate(x, y, 40, 80, V - 26, V - 6, .4, '#C3CBDA', { R: 2 });
    s += box(x, y, -104, -28, 34, V - 1, 0, 28, { t: '#F4F1EB', l: '#EDE6DA', r: '#D3CABB' }, { R: 1.6 }) + box(x, y, -105, -27, 32, V - 1, 28, 31, OAK, { R: 1.6 }) + '<g transform="' + onU(x, y, 34, 28) + '">' + ln('M-80,2 V27 M-54,2 V27', '#C9C0B2', .9) + ln('M-96,6 h7 M-71,6 h7 M-45,6 h7', '#8792A8', 1.4) + '</g>';
    return s + box(x, y, -U - 13, -U + 3, -V - 6, V + 13, H, H + 7, ROOF, { R: 3 }) + box(x, y, -U - 13, U + 6, V - 3, V + 13, H, H + 7, ROOF, { R: 3 });
  };
  K.D49Table = function (x, y) { return P.shadow(x, y, -20, 20, -13, 13) + [[-17, 10], [15, 10], [-17, -12], [15, -12]].map(function (q) { return box(x, y, q[0], q[0] + 3, q[1], q[1] + 3, 0, 27, OAK, { R: .6 }); }).join('') + box(x, y, -20, 20, -14, 14, 27, 30, OAK, { R: 3 }); };
  K.D49Stool = function (x, y) { return P.shadow(x, y, -9, 9, -9, 9) + box(x, y, -8, 8, -8, 8, 0, 18, { t: '#C9D5E8', l: '#8DA3C4', r: '#6E86AB' }, { R: 2.4 }); };
  K.D49Cup = function (x, y) { return P.cyl(x, y, 0, 0, 3.4, 0, 6, { t: '#FFFFFF', l: '#F4F6FA', r: '#C9D2E2' }) + '<ellipse cx="' + x + '" cy="' + (y - 6) + '" rx="2.6" ry="1.3" fill="#7A5B45"/>' + ln('M' + (x - 1) + ',' + (y - 10) + ' q-2,-3 0,-5 M' + (x + 2) + ',' + (y - 10) + ' q-2,-3 0,-5', '#A9B4C8', .9); };
  K.D49Toaster = function (x, y, o) { o = o || {}; var C = { t: '#E3E9F2', l: '#B9C5D8', r: '#93A3BE' }; return P.shade(x, y, -11, 11, -6, 6, 0, .2) + box(x, y, -10, 10, -5, 5, 0, 13, C, { R: 2.4 }) + (o.toast === 0 ? '' : box(x, y, -7, 7, -2.6, -.6, 11, 19, { t: '#D9A868', l: '#C08B4B', r: '#A06F36' }, { R: 1, w: .5 }) + box(x, y, -7, 7, 1.2, 3, 11, 19, { t: '#D9A868', l: '#C08B4B', r: '#A06F36' }, { R: 1, w: .5 })) + '<g transform="' + onU(x, y, -5, 13) + '">' + r(6, 4, 2, 5, '#46536E', { rx: .6 }) + '</g>'; };
  // the round fire alarm on the wall: on = its lamp is green, dead = grey, with no battery
  K.D49Alarm = function (x, y, o) { o = o || {}; var d = o.dead, c = d ? ['#D3D8E1', '#A3ABB9'] : ['#FFFFFF', '#7E8CA6']; return '<g transform="' + onU(x, y, 0, 0) + '"><circle r="13" cx="1.5" cy="2.500" fill="#1B2B4D" fill-opacity=".18"/><circle r="13" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"/><circle r="8" fill="none" stroke="' + c[1] + '" stroke-width="1" stroke-opacity=".6"/>' + ln('M-4,-2.500 h8 M-4,.5 h8 M-4,3.500 h8', c[1], 1.2) + '<circle cx="9.200" cy="-5.600" r="2.200" fill="' + (d ? '#8C93A1' : o.red ? '#C4513A' : '#4FAE72') + '"/></g>'; };
  K.D49Battery = function (x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-10" y="-5" width="19" height="10" rx="2" fill="#46536E" stroke="#2F3B56" stroke-width=".8"/><rect x="2" y="-5" width="7" height="10" rx="1.600" fill="#C89A4A"/><rect x="9" y="-2.200" width="2.600" height="4.400" rx=".8" fill="#A9B4C8"/></g>'; };
  // the cellar: a small room of stone with a pipe and the meter
  K.D49Cellar = function (x, y) { var b = '', i; for (i = 0; i < 15; i++) b += r(-56 + (i % 5) * 23 + (Math.floor(i / 5) % 2 ? 8 : 0), 4 + Math.floor(i / 5) * 19, 18, 13, '#D9DEE8', { s: 1, w: .5 }); b += '<rect x="-58" y="35" width="116" height="7" rx="3" fill="#A9B4C8" stroke="#7E8CA6" stroke-width=".8"/>'; return P.room(x, y, 60, 42, 66, P.T.blue, b, '', null); };

  // ---- small pictures
  k.flame = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M0,0 C-16,0 -20,-14 -13,-25 C-11,-20 -8,-19 -7,-21 C-9,-34 0,-42 4,-50 C5,-40 18,-32 17,-16 C16,-5 9,0 0,0 Z" fill="#D9683F" stroke="#A8452A" stroke-width="1.4"/><path d="M1,-2 C-8,-2 -9,-11 -4,-17 C-2,-13 1,-15 2,-24 C9,-18 11,-12 9,-7 C7,-3 5,-2 1,-2 Z" fill="#F0B45E"/></g>'; };
  k.puff = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-16,0 a9,9 0 0 1 2,-17 a12,12 0 0 1 22,-4 a10,10 0 0 1 8,21 Z" fill="#E4E8EF" stroke="#A3ABB9" stroke-width="1.4"/></g>'; };
  k.coins = function (x, y, n) { var s = '', i; for (i = 0; i < n; i++) s += '<g class="own"><path d="M' + (x - 26) + ',' + (y - i * 9) + ' v-8 a26,7 0 0 1 52,0 v8 a26,7 0 0 1 -52,0 Z" fill="#C9A24C" stroke="#8F6D22" stroke-width="1.2"/><ellipse cx="' + x + '" cy="' + (y - 8 - i * 9) + '" rx="26" ry="7" fill="#EBCF8A" stroke="#8F6D22" stroke-width="1.2"/></g>'; return s; };
  k.mast = function (x, y, bad) { var c = bad ? '#B4553F' : '#46536E'; return '<g class="own" fill="none" stroke="' + c + '" stroke-linecap="round" stroke-linejoin="round"><path d="M' + (x - 26) + ',' + y + ' L' + x + ',' + (y - 92) + ' L' + (x + 26) + ',' + y + ' M' + (x - 18) + ',' + (y - 28) + ' H' + (x + 18) + ' M' + (x - 10) + ',' + (y - 56) + ' H' + (x + 10) + ' M' + (x - 18) + ',' + (y - 28) + ' L' + (x + 10) + ',' + (y - 56) + ' M' + (x + 26) + ',' + y + ' L' + (x - 18) + ',' + (y - 28) + '" stroke-width="4"/><circle cx="' + x + '" cy="' + (y - 98) + '" r="6" fill="' + c + '"/><path d="M' + (x - 16) + ',' + (y - 86) + ' q-10,-12 0,-24 M' + (x + 16) + ',' + (y - 86) + ' q10,-12 0,-24 M' + (x - 28) + ',' + (y - 78) + ' q-18,-20 0,-40 M' + (x + 28) + ',' + (y - 78) + ' q18,-20 0,-40" stroke-width="3.600"/></g>'; };
  // an old pager: 230 x 132, (x, y) = its upper left corner
  k.pager = function (x, y) { return '<g class="own"><rect x="' + x + '" y="' + y + '" width="230" height="132" rx="20" fill="#3A4457" stroke="#222B3B" stroke-width="2"/><rect x="' + (x + 18) + '" y="' + (y + 18) + '" width="194" height="58" rx="8" fill="#C9D8B6" stroke="#222B3B" stroke-width="2"/><text class="mono" x="' + (x + 32) + '" y="' + (y + 55) + '" style="font-size:22px;font-weight:700;fill:#2B3A20">CALL SHOP</text>' + [0, 1, 2].map(function (i) { return '<rect x="' + (x + 28 + i * 62) + '" y="' + (y + 92) + '" width="48" height="22" rx="8" fill="#6B7893" stroke="#222B3B" stroke-width="1.4"/>'; }).join('') + '</g>'; };
  // the shop and its store as two containers of Docker
  k.shopBox = function (x, y, w, h, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="16"/>' + k.crate(x, y, w, h, 'Bookshop', { sign: 'bookshop', fs: 26, state: f.state }), KP(o)); };
  k.redisBox = function (x, y, w, h, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="16"/>' + k.crate(x, y, w, h, f.t || 'Redis', { sign: 'redis', fs: 26, state: f.state, c: '#5F7FA8' }), KP(o)); };
  // the file with the target: slo.txt. y of its line = y + 76
  k.slo = function (x, y, w, h, o) { return t.ide(x, y, w, h, 'slo.txt', o); };
  k.sloLine = function (x, y, w, n, s, o, kind) { return t.src(x + 12, y + 78 + (n - 1) * 36, w - 24, n, s, o, kind); };
  var D = k.tokd; k.TARGET = 'payments: ' + D.n('99.9%') + ' good in ' + D.n('30') + ' days';
  // a scale from 90 to 100 percent with the needle (SLI) and the line (SLO)
  k.pct = function (x, w, v) { return x + w * (v - 90) / 10; };
  // two bars of time under each other
  k.timebar = function (x, y, w, h, c, name, right, o, o2) { return part(text(x - 16, y + h / 2 + 8, name, { a: 'end' }), KP(o)) + part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(8, w / 2) + '" fill="' + c + '"/>' + text(x + w + 16, y + h / 2 + 8.5, right, t.B), KP(o2 || o)); };
})();
