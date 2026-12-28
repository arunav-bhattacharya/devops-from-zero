/* What only this film has (k.ask, here A): the query that grows part by part, a counter with digits, a small speedometer, the terminal in short form, payments as dots, a round step counter, the park.
   The charts, the page of Prometheus and the phone are in the shared watch.js. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, text = k.text, KP = t.KP, A = k.ask = {}, E = 'cubic-bezier(.45,0,.2,1)', f = function (v) { return Math.round(v * 100) / 100; };
  k.BRUNO = 'cu19';
  A.BLUE = '#2F6FD8'; A.RED = '#8E3A26'; A.GRN = '#1F5B3E'; A.CLAY = '#B4553F'; A.OK = '#3F8F5F';
  A.b = function (c) { return 'font-weight:650;fill:' + c; };
  A.each = function (n, fn) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { fn(j, mv); }; })(i); return go; };
  A.big = function (x, y, q, z, c, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" style="font-size:' + z + 'px;font-weight:700;fill:' + (c || '#1F2A44') + '">' + q + '</text>'; };
  A.sheet = function (x, y, w, h, r) { r = r || 14; return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r + 6) + '"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '"/>'; };
  A.mono = function (x, y, s, z, c, a, w) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + z + 'px;fill:' + (c || '#1F2A44') + ';font-weight:' + (w || 500) + '">' + s + '</text>'; };
  // a box in green, clay, blue or grey for a result, with words in the middle
  var TONE = { ok: ['#E1F0E6', '#8CBF9F', '#1F5B3E'], bad: ['#F8E3DC', '#D39C8B', '#7C2F1D'], blue: ['#E3ECFB', '#8FB0E6', '#1F4C9A'], grey: ['#F1F4F9', '#C3CDDD', '#1F2A44'] };
  A.tone = TONE;
  A.pill = function (x, y, w, h, s, kind, o, f0) { f0 = f0 || {}; var q = TONE[kind || 'grey'], z = f0.z || 24; if (k.tw2(s, z, 650) + 24 > w) throw new Error('pill too narrow: ' + s + ', it needs ' + Math.ceil(k.tw2(s, z, 650) + 24)); return part('<rect class="hl' + (kind === 'bad' ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (Math.min(14, h / 2) + 6) + '"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(14, h / 2) + '" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="1.8"/><text x="' + (x + w / 2) + '" y="' + (y + h / 2 + z * .35) + '" text-anchor="middle" style="font-size:' + z + 'px;font-weight:650;fill:' + q[2] + '">' + s + '</text>', KP(o)); };
  A.dash = function (x, y, w, h, o, r) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 12) + '" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2.2" stroke-dasharray="9 8"/>', KP(o)); };

  // ---- a query that grows: A.q(x, y, size, [[words, kind, options, stay], ...]). kind: name, label, time, fn, plain. stay = 1: the next piece begins at the same place (one of the two is seen). (x, y) = the left end of its base line. A.qw(words, size) = its width
  var COL = { name: '#1F2A44', label: '#2B7577', time: '#2F6FD8', fn: '#7A4FA8', plain: '#46536C', bad: '#B4553F' };
  A.COL = COL; A.esc = function (s) { return s.replace(/=~/g, k.apart('=~')); }; A.qw = function (s, z) { return s.length * z * .6; };
  A.q = function (x, y, z, list) { var s = '', at = x; list.forEach(function (p) { var w = A.qw(p[0], z), n = p[0].length - p[0].trimStart().length; s += part('<rect class="hl" x="' + f(at + n * z * .6 - 4) + '" y="' + f(y - z * 1.02) + '" width="' + f(w - n * z * .6 + 8) + '" height="' + f(z * 1.44) + '" rx="8"/>' + A.mono(f(at), y, A.esc(p[0]), z, COL[p[1]], 0, 650), KP(Object.assign({ now: [] }, p[2]))); if (!p[3]) at += w; }); return s; };
  A.strip = function (x, y, w, h, o) { return part(A.sheet(x, y, w, h, 14), KP(Object.assign({ now: [] }, o))); };

  // ---- the terminal in short form: T = A.term(x, y, w, h, o); T.s, T.l(row, words, o, bad), T.t(id, row, words, o, at, ms). A row is 34 high, the first one 72 below the top
  A.term = function (x, y, w, h, o) { var Y = function (i) { return y + 70 + i * 34; }; return { s: t.term(x, y, w, h, 'Terminal', o), y: Y, l: function (i, s, q, bad) { return t.cmd(x + 12, Y(i), w - 24, s, Object.assign({ now: [] }, q), bad); }, t: function (id, i, s, q, at, ms) { return t.typ(id, x + 12, Y(i), w - 24, s, Object.assign({ now: [] }, q), at, ms); } }; };

  // ---- a counter with digits, as in a program or a car. (x, y) = its upper left corner. kind 'bad': clay, 'grey', 'ok'
  A.count = function (x, y, w, h, s, o, kind) { var c = kind === 'bad' ? '#A4482F' : kind === 'ok' ? '#2F7D55' : kind === 'grey' ? '#8794AE' : '#22304F'; return part('<rect class="hl' + (kind === 'bad' ? ' hbad' : '') + '" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="13"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + c + '"/><rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (w - 8) + '" height="' + (h - 8) + '" rx="6" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.4"/></g><text class="mono" x="' + (x + w / 2) + '" y="' + f(y + h / 2 + h * .19) + '" text-anchor="middle" style="font-size:' + f(h * .54) + 'px;font-weight:700;fill:#fff">' + s + '</text>', KP(o)); };

  // ---- a small speedometer: half a circle, its needle from 0 (left) to 1 (right). In EVERY go: A.turn(id, mv, start, [[ms, value, how long], ...])
  var G = {}, pt = function (cx, cy, r, v) { var a = Math.PI * (1 - v); return f(cx + r * Math.cos(a)) + ',' + f(cy - r * Math.sin(a)); };
  A.speed = function (id, cx, cy, r, o, o2) {
    var q = r * .17, R = r - q / 2, arc = function (a, b, c) { return '<path d="M' + pt(cx, cy, R, a) + ' A' + R + ',' + R + ' 0 0 1 ' + pt(cx, cy, R, b) + '" fill="none" stroke="' + c + '" stroke-width="' + q + '"/>'; }, m = '', i; G[id] = [cx, cy];
    for (i = 0; i <= 10; i++) m += '<path d="M' + pt(cx, cy, r - q - r * .04, i / 10) + ' L' + pt(cx, cy, r - q - r * (i % 5 ? .11 : .17), i / 10) + '" stroke="#5B6785" stroke-width="' + f(Math.max(1.2, r * .022)) + '"/>';
    return part('<path class="hl" d="M' + (cx - r - 7) + ',' + (cy + r * .2 + 5) + ' V' + cy + ' A' + (r + 7) + ',' + (r + 7) + ' 0 0 1 ' + (cx + r + 7) + ',' + cy + ' V' + (cy + r * .2 + 5) + ' Z"/><g class="own"><path d="M' + (cx - r) + ',' + f(cy + r * .2) + ' V' + cy + ' A' + r + ',' + r + ' 0 0 1 ' + (cx + r) + ',' + cy + ' V' + f(cy + r * .2) + ' Z" fill="#fff" stroke="#8DA3C4" stroke-width="1.8"/>' + arc(0, .8, '#A9D3BA') + arc(.8, 1, '#E2A593') + m + '</g>', KP(o)) + part('<g class="own"><g id="' + id + '" style="transform-box:view-box;transform-origin:' + cx + 'px ' + cy + 'px"><path d="M' + f(cx - r * .74) + ',' + cy + ' L' + cx + ',' + f(cy - r * .055) + ' L' + cx + ',' + f(cy + r * .055) + ' Z" fill="#2F7D55" stroke="#2F7D55" stroke-width="' + f(r * .03) + '" stroke-linejoin="round"/></g><circle cx="' + cx + '" cy="' + cy + '" r="' + f(r * .1) + '" fill="#22304F"/><circle cx="' + cx + '" cy="' + cy + '" r="' + f(r * .04) + '" fill="#fff"/></g>', KP(Object.assign({}, o2 || o, { now: [] })));
  };
  var FLY = k.fly;
  A.turn = function (id, mv, start, keys) {
    var D = function (v) { return 'rotate(' + f(180 * v) + 'deg)'; }, N = [[0, start]], v = start; (keys || []).forEach(function (q) { N.push([q[0], v, E], [q[0] + (q[2] || 700), q[1]]); v = q[1]; });
    if (mv && k.fly !== FLY) { mv = false; v = start; } var T = 0; N = N.map(function (q) { T = Math.max(T, q[0] * k.RATE); return [T, q[1], q[2]]; });
    var F = mv && T ? N.map(function (q) { return { transform: D(q[1]), offset: q[0] / T, easing: q[2] || 'linear' }; }) : [{ transform: D(v) }, { transform: D(v) }]; k.el(id).animate(F, { duration: mv && T ? T : 1, fill: 'forwards' });
  };

  // ---- a small graph with no numbers: a sheet with a title, two axes and a line (pts in 0 to 1, or null = no line)
  A.graph = function (x, y, w, h, title, pts, o, c, o2, f0) {
    var X = x + 26, Y0 = y + h - 22, W = w - 46, top = y + (title ? 54 : 22), H = Y0 - top; if (title && k.tw2(title, 24, 650) + 36 > w) throw new Error('graph too narrow: ' + title);
    return part(A.sheet(x, y, w, h, 12) + (title ? text(x + 20, y + 35, title, t.B) : '') + '<path d="M' + X + ',' + top + ' V' + Y0 + ' H' + (X + W) + '" fill="none" stroke="#8794AE" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>', KP(o)) + (pts ? part('<path class="own" d="M' + pts.map(function (q) { return f(X + 3 + (W - 6) * q[0]) + ',' + f(Y0 - H * q[1]); }).join(' L') + '" fill="none" stroke="' + (c || A.BLUE) + '" stroke-width="' + (f0 && f0.sw || 4.6) + '" stroke-linejoin="round" stroke-linecap="round"/>', KP(Object.assign({ now: [] }, o2 || o))) : '');
  };

  // ---- payments: n dots that go along a line, one after the other. A.dots(id, n) draws them; in EVERY go: A.flow(id, n, path, mv && here, at, gap, ms)
  A.dots = function (id, n) { var s = '', i; for (i = 0; i < n; i++) s += k.dot(id + i, '#D98A3D'); return s; };
  A.flow = function (id, n, d, mv, at, gap, ms) { for (var i = 0; i < n; i++) k.along(id + i, Array.isArray(d) ? d[i % d.length] : d, mv, at + i * gap, ms); };
  A.shop = function (x, y, w, h, name, o, f0) { f0 = f0 || {}; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="16"/>' + k.crate(x, y, w, h, name, { sign: f0.sign || 'bookshop', fs: f0.fs || 24, state: f0.state, c: f0.c }), KP(o)); };
  A.clock = function (x, y, s, o) { var w = k.tw2(s, 22, 650) + 58; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="52" rx="17"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="42" rx="12"/>' + k.known('schedule', x + 24, y + 21, 28) + text(x + 46, y + 29, s, { s: 'font-size:22px;font-weight:650' }), KP(o)); };
  A.lock = function (x, y, z, c) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z / 24 + ')"><path d="M-5,-1 V-5 a5,5 0 0 1 10,0 V-1" fill="none" stroke="' + (c || '#46536C') + '" stroke-width="2.4"/><rect x="-8" y="-1.500" width="16" height="12" rx="2.600" fill="' + (c || '#46536C') + '"/><circle cx="0" cy="4" r="1.700" fill="#fff"/></g>'; };
  A.note = function (x, y, s, o, a) { return part(text(x, y, s, { a: a || 'start', s: 'font-size:20px;fill:#5B6785' }), KP(Object.assign({ now: [] }, o))); };
  // the answer that Leo expects, 94 high
  A.right = function (x, y, w, o) { return k.duo(x, y, w, 'Right answer', '300 orders for each minute', o, A.OK); };

  // ---- the step counter: a round display with a strap, (x, y) = its middle
  A.watch = function (x, y, r, s, o, f0) { f0 = f0 || {}; var w = r * .62, dark = f0.dark; return part('<rect class="hl" x="' + (x - r - 9) + '" y="' + (y - r - 9) + '" width="' + 2 * (r + 9) + '" height="' + 2 * (r + 9) + '" rx="' + (r + 9) + '"/><g class="own"><path d="M' + f(x - w) + ',' + f(y - r * .7) + ' L' + f(x - w * .8) + ',' + f(y - r * 1.42) + ' h' + f(w * 1.6) + ' L' + f(x + w) + ',' + f(y - r * .7) + ' Z M' + f(x - w) + ',' + f(y + r * .7) + ' L' + f(x - w * .8) + ',' + f(y + r * 1.42) + ' h' + f(w * 1.6) + ' L' + f(x + w) + ',' + f(y + r * .7) + ' Z" fill="#6E86AB" stroke="#4E668C" stroke-width="1.8" stroke-linejoin="round"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#DCE4F0" stroke="#5F78A6" stroke-width="2.2"/><circle cx="' + x + '" cy="' + y + '" r="' + f(r * .86) + '" fill="' + (dark ? '#5B6478' : '#1F2A44') + '"/></g>' + (dark ? '' : '<text x="' + x + '" y="' + f(y + r * .15) + '" text-anchor="middle" style="font-size:' + f(r * .5) + 'px;font-weight:700;fill:#fff">' + s + '</text><text x="' + x + '" y="' + f(y + r * .47) + '" text-anchor="middle" style="font-size:' + Math.max(20, f(r * .22)) + 'px;fill:#C9D5E8">steps</text>'), KP(o)); };
  A.battery = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><rect x="-22" y="-11" width="42" height="22" rx="4.500" fill="#46536E" stroke="#2F3B56" stroke-width="1.4"/><rect x="5" y="-11" width="15" height="22" rx="3.500" fill="#4FAE72"/><rect x="20" y="-5" width="5" height="10" rx="1.800" fill="#A9B4C8"/><path d="M-13,0 h8 M-9,-4 v8" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/></g>'; };

  // ---- the park: grass, a path along u, trees behind it, a bench. (x, y) = the middle of the floor
  A.park = { x: 330, y: 398, f: 1.42, U: 128, V: 62, at: function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [this.x + this.f * q[0], this.y + this.f * q[1]]; } };
  K.D51Park = function (x, y) {
    var U = 128, V = 62, GR = { t: '#D5E3CF', l: '#A9C0A3', r: '#8FAA8B' }, s = P.shadow(x, y + 8, -U, U, -V, V) + P.box(x, y, -U, U, -V, V, -9, 0, GR, { R: 14, f: 3 }) + P.box(x, y, -U + 1, U - 1, -34, 2, 0, .8, { t: '#EFE6D6', l: '#D3C8B4', r: '#C4B8A2' }, { R: 2 });
    [[-100, 14], [-64, 50], [-30, 16], [36, 14], [96, 12], [-90, -46], [-10, -50], [70, -48]].forEach(function (a) { var q = Q(x, y, a[0], a[1], 0); s += P.stroke('M' + (q[0] - 3) + ',' + q[1] + ' l-2,-5 M' + q[0] + ',' + q[1] + ' v-6.4 M' + (q[0] + 3) + ',' + q[1] + ' l2,-5', '#8FAA8B', 1.3); });
    [[-96, 40], [-30, 42], [98, 40]].forEach(function (a) { var q = Q(x, y, a[0], a[1], 0); s += K.FarmTree(q[0], q[1], { bare: 1 }); });
    var b = Q(x, y, 40, 24, 0); return s + K.BagBench(b[0], b[1], { bag: 0 });
  };
})();
