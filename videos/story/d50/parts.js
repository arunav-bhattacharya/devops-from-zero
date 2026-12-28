/* What only this film has (all in k.PR, here D): the page /metrics, a container with its name, a clock that counts the seconds until the next visit, a time series as one long row, a block of many rows, the chest of drawers, the hospital room.
   o = the options of part(). id = a name that stands only one time in the film.
     D.sheet(x, y, w, h, r)                       a white sheet with its blue rim (svg, for part)
     D.big(x, y, words, size, colour, anchor)     large words;  D.mono(x, y, words, size, colour, anchor, weight)  the same in the font of the code;  D.note(x, y, words, o, anchor)  small grey words
     D.page(x, y, w, h, address, o)               the small page of a program, with its address in the bar (44 high)
     D.lines(x, y, [widths], o)                   grey lines for "more text", 20 for each
     D.box(sign, name, x, y, w, h, o, state, fs)  a container of Docker with its name. state: 'dead', 'new'
     D.clock(id, x, y, r, o) and D.tick(id, mv, at, ms, from, to)     a clock; its hand goes from one second to another one
     D.series(x, y, w, name, labels, o, colour, bad)   one time series: a row, 88 high, with its name and its labels;  D.points(x, y, w, values, times, [o, ...], colour)   its points, each at its word
     D.rows(x, y, w, h, gap, n, from, colour, o)  thin rows below each other: each one is a time series
     D.block(x, y, w, h, cols, n, colour)         n very small rows in columns (svg)
     D.badge(x, y, 'ok' | 'bad' | 'wait', z)      a small round sign on a tile */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, text = k.text, KP = t.KP, D = k.PR = {}, FLY = k.fly;
  k.known.add('bin', 'bin', '#7A8499', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"><path d="M3.500 6h17M9 6V3.500h6V6M6 6l1 14.500h10L18 6M10 10.500v6M14 10.500v6"/></g>');
  D.RED = 'font-weight:650;fill:#8E3A26'; D.GRN = 'font-weight:650;fill:#2F7D55'; D.BLU = 'font-weight:650;fill:#2F5FAE'; D.SB = '#2F74DA'; D.S2 = '#7A5FB4'; D.CLAY = '#B4553F'; D.OK = '#3F8F5F';
  D.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  D.big = function (x, y, q, z, c, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" style="font-size:' + z + 'px;font-weight:700;fill:' + (c || '#1F2A44') + '">' + q + '</text>'; };
  D.mono = function (x, y, q, z, c, a, w) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + (z || 20) + 'px;font-weight:' + (w || 500) + ';fill:' + (c || '#1F2A44') + '">' + q + '</text>'; };
  D.note = function (x, y, q, o, a) { return part(text(x, y, q, { a: a || 'start', c: 'k', s: 'font-size:20px' }), KP(Object.assign({ now: [] }, o))); };
  D.sheet = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + ((r || 14) + 6) + '"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 14) + '"/>'; };
  D.page = function (x, y, w, h, addr, o, dead) { return part(D.sheet(x, y, w, h, 12) + '<path class="own" d="M' + x + ',' + (y + 44) + ' V' + (y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + w - 12) + ' a12,12 0 0 1 12,12 V' + (y + 44) + ' Z" fill="' + (dead ? '#E9EBF0' : '#E3ECF9') + '"/><g class="own"><path d="M' + (x + 17) + ',' + (y + 12) + ' h11 l6,6 v14 h-17 z" fill="#fff" stroke="#5F78A6" stroke-width="1.8" stroke-linejoin="round"/></g>' + D.mono(x + 46, y + 29.5, addr, 20, '#2C4273', 'start', 600), KP(o)); };
  D.lines = function (x, y, W, o, c) { return part('<g class="own">' + W.map(function (w, i) { return '<path d="M' + x + ',' + (y + i * 20) + ' h' + w + '" stroke="' + (c || '#D3DAE7') + '" stroke-width="6" stroke-linecap="round"/>'; }).join('') + '</g>', KP(Object.assign({ now: [] }, o))); };
  D.box = function (sign, name, x, y, w, h, o, state, fs, c) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="16"/>' + k.crate(x, y, w, h, name, { sign: sign, fs: fs || 24, state: state === 'off' ? '' : state, c: state === 'off' ? '#9AA5B8' : c }), KP(o)); };
  D.badge = function (x, y, kind, z) { z = z || 1; if (kind === 'wait') return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><circle r="17" fill="#fff"/><circle r="14.500" fill="#C08A2B"/><path d="M0,-8 V0 L6,4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>'; return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><circle r="17" fill="#fff"/><circle r="14.500" fill="' + (kind === 'ok' ? '#3F8F5F' : '#B4553F') + '"/><path d="' + (kind === 'ok' ? 'M-6.500,.5 l4.600,4.700 l8.400,-9.600' : 'M-5.400,-5.400 l10.800,10.800 m0,-10.800 l-10.800,10.800') + '" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>'; };

  // ---- the clock: a full turn is 60 seconds
  D.clock = function (id, x, y, r, o) { var i, s = ''; for (i = 0; i < 12; i++) { var a = i * Math.PI / 6, l = i % 3 ? r * .1 : r * .2; s += 'M' + (x + Math.sin(a) * (r - 5 - l)).toFixed(1) + ',' + (y - Math.cos(a) * (r - 5 - l)).toFixed(1) + ' L' + (x + Math.sin(a) * (r - 5)).toFixed(1) + ',' + (y - Math.cos(a) * (r - 5)).toFixed(1) + ' '; }
    return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + (r + 6) + '"/><g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="#5F78A6" stroke-width="' + Math.max(2.4, r * .06) + '"/><path d="' + s + '" stroke="#5F78A6" stroke-width="' + Math.max(1.8, r * .05) + '" stroke-linecap="round"/><g id="' + id + '" style="transform-box:view-box;transform-origin:' + x + 'px ' + y + 'px"><path d="M' + x + ',' + (y + r * .12) + ' V' + (y - r * .68) + '" stroke="#B4553F" stroke-width="' + Math.max(2.6, r * .07) + '" stroke-linecap="round"/></g><circle cx="' + x + '" cy="' + y + '" r="' + Math.max(3, r * .08) + '" fill="#1F2A44"/></g>', KP(o)); };
  D.tick = function (id, mv, at, ms, from, to) { var R = function (v) { return { transform: 'rotate(' + v * 6 + 'deg)' }; }; if (mv && k.fly !== FLY) { mv = false; to = from; } if (!mv) { k.el(id).animate([R(to), R(to)], { duration: 1, fill: 'forwards' }); return; }
    var a = at * k.RATE, T = (at + ms) * k.RATE; k.el(id).animate([Object.assign(R(from), { offset: 0 }), Object.assign(R(from), { offset: a / T, easing: 'cubic-bezier(.45,0,.2,1)' }), Object.assign(R(to), { offset: 1 })], { duration: T, fill: 'forwards' }); };

  // ---- one time series, 88 high. values: the numbers of its points, times: the words below them
  D.series = function (x, y, w, name, labels, o, c, bad) { c = c || D.SB; return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="100" rx="17"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="88" rx="12"/><path class="own" d="M' + x + ',' + (y + 11) + ' v66" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>' + D.mono(x + 24, y + 36, name, 21, '#1F2A44', 'start', 700) + D.mono(x + 24, y + 67, labels, 21, c, 'start', 600), KP(o)); };
  // its points, each one at its own word: O = the options of each point
  D.points = function (x, y, w, V, T, O, c) { c = c || D.SB; var px = x + w - 390, g = 108, mx = Math.max.apply(null, V.concat([1])), Y = function (v) { return y + 52 - 10 * v / mx; }; return V.map(function (v, i) { return part((i ? '<path class="own" d="M' + (px + (i - 1) * g + 9) + ',' + Y(V[i - 1]).toFixed(1) + ' L' + (px + i * g - 9) + ',' + Y(v).toFixed(1) + '" stroke="' + c + '" stroke-width="3.600"/>' : '') + '<circle class="own" cx="' + (px + i * g) + '" cy="' + Y(v).toFixed(1) + '" r="6.500" fill="' + c + '"/>' + text(px + i * g, Y(v) - 13, v, { a: 'middle', s: 'font-size:22px;font-weight:700' }) + (T ? D.mono(px + i * g, y + 78, T[i], 20, '#5B6785', 'middle') : ''), KP(Object.assign({ now: [] }, O[i] || O[0]))); }).join(''); };
  // thin rows below each other. from: the number of the first one
  D.rows = function (x, y, w, h, gap, n, from, c, o) { var s = '', i; for (i = 0; i < n; i++) s += '<rect x="' + x + '" y="' + (y + (from + i) * (h + gap)).toFixed(1) + '" width="' + w + '" height="' + h + '" rx="' + Math.min(3, h / 2) + '" fill="' + c + '"/>'; return part('<g class="own">' + s + '</g>', KP(Object.assign({ now: [] }, o))); };
  D.block = function (x, y, w, h, cols, n, c, skip) { var R = Math.ceil(n / cols), pw = w / cols, ph = h / R, d = '', i; for (i = skip || 0; i < n; i++) d += 'M' + (x + Math.floor(i / R) * pw).toFixed(1) + ',' + (y + (i % R + .5) * ph).toFixed(1) + ' h' + (pw * .8).toFixed(1) + ' '; return '<path class="own" d="' + d + '" stroke="' + c + '" stroke-width="' + (ph * .6).toFixed(2) + '"/>'; };

  // ---- the hospital: a night room with four beds in one row. at(u, v, z) = a place in it. Bed 1 stands at the left, near the viewer
  var F = 1.55, HX = 394, HY = 432, U = 74, V = 118, H = 84; D.ward = { f: F, at: function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [HX + F * q[0], HY + F * q[1]]; }, v: [-88, -30, 28, 86] };
  K.D50Ward = function (x, y) {
    var r = P.r, b, w = '', i; b = r(-40, 14, 80, 44, '#33456F', { s: 1, rx: 1 }) + '<path d="M22,24 A10,10 0 1 0 31,39 A9,9 0 0 1 22,24 Z" fill="#F3EADB"/><g fill="#C9D3E6"><circle cx="-26" cy="24" r="1.2"/><circle cx="-12" cy="42" r="1.2"/><circle cx="2" cy="22" r="1.2"/><circle cx="-30" cy="46" r="1.2"/></g><path d="M0,14 V58" stroke="#F7F5F1" stroke-width="2"/>' + r(-43, 58, 86, 2.6, '#fff', { s: 1 });
    for (i = 0; i < 4; i++) w += r(-104 + i * 58, 60, 34, 5, '#E4E9F2', { s: 1, rx: 1.6 });
    return P.room(x, y, U, V, H, P.T.blue, b, w, null);
  };
  D.ROOM = function (o) { return part(k.under(HX, HY, U, V, F) + k.draw('D50Ward', HX, HY, F), KP(o)); };
  D.WHO = ['cu2', 'cu14', 'cu12', 'cu16'];
  // the nurse: her tunic, and the chart on its board in her hands
  D.nurse = function (x, y, s, flip) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + k.draw('Figure', 0, 0, 1, { who: 'cu22', nr: 4 }) + '<g class="own"><path d="M8,-52.500 L25,-56.500 L28.500,-46 L11,-41.500 Z" fill="#C9B08F" stroke="#8F7446" stroke-width=".8" stroke-linejoin="round"/><path d="M10.200,-51.600 L24,-54.900 L26.800,-46.800 L12.400,-43.100 Z" fill="#fff"/><path d="M13,-50.200 l9.600,-2.300 M13.800,-47.800 l9.800,-2.400 M14.600,-45.500 l6.500,-1.600" stroke="#8DA3C4" stroke-width="1"/></g></g>'; };
  // a bed with a person who sits in it: the upper body, and the blanket over the legs
  K.D50Bed = function (x, y, o) {
    var box = P.box, c = { t: '#C3D3E8', l: '#8DA3C4', r: '#6E86AB' }, WH = { t: '#FFFFFF', l: '#F1F2F6', r: '#DDE1E9' }, ST = { t: '#D5DAE4', l: '#A9B2C4', r: '#8792A8' }, h = Q(x, y, -29, 1, 25), id = P.newId(), s = P.shadow(x, y, -50, 50, -17, 19);
    [[-42, -13], [42, -13], [42, 14]].forEach(function (q) { var p = Q(x, y, q[0], q[1], 3); s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.2" fill="#46536E"/>'; });
    s += box(x, y, -50, -47, -16, 18, 6, 50, ST) + box(x, y, -47, 47, -15, 17, 8, 15, ST) + box(x, y, -47, 47, -15, 17, 15, 24, WH) + box(x, y, -46, -38, -12, 14, 24, 46, WH);
    s += '<defs><clipPath id="' + id + '"><rect x="-30" y="-58" width="60" height="57"/></clipPath></defs><g transform="translate(' + h[0] + ' ' + (h[1] + 5) + ') scale(.94)"><g clip-path="url(#' + id + ')"><g transform="translate(0 41)">' + K.Figure(0, 0, { who: o.who }) + '</g></g></g>';
    return s + box(x, y, -31, 47, -16, 18, 13, 29, c) + box(x, y, -31, -22, -16.3, 18.3, 27, 30, WH) + box(x, y, 47, 50, -16, 18, 6, 40, ST);
  };
  D.bed = function (i, who, f) { var p = f || D.ward.at(-14, D.ward.v[i], 0); return who ? k.draw('D50Bed', p[0], p[1], D.ward.f * .86, { who: D.WHO[i] }) : k.draw('WardBed', p[0], p[1], f ? f[2] : 1.4, {}); };
  // the screen beside a bed: x, y = its middle, 92 x 58
  D.screen = function (x, y) { return '<g class="own"><rect x="' + (x - 46) + '" y="' + (y - 29) + '" width="92" height="58" rx="9" fill="#22304F" stroke="#fff" stroke-width="2.4"/><path d="M' + (x - 37) + ',' + (y - 9) + ' h20 l5,-9 l7,17 l6,-12 l3,4 h29" fill="none" stroke="#7FD3A2" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"/></g>'; };
  D.pulse = function (x, y, v, o) { return part('<text class="own" x="' + x + '" y="' + (y + 17) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + v + '</text>', KP(Object.assign({ now: [] }, o))); };
})();
