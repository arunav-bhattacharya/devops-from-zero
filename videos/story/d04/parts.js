/* What only this film has: the beach with the metal detector (steps 3 and 4), and small helpers for its steps. The pictures of the log are in parts-log.js. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, text = k.text, draw = k.draw, KP = t.KP, B = t.B, E = 'cubic-bezier(.45,0,.2,1)';
  k.known.add('d4event', 'Event', '#5B6C93', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h4l2.500-6 4 12 2.500-6h3"/></g>');
  k.known.add('d4card', 'Card payment', '#3E7CC9', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.500"/><path d="M2 10h20M6 15h4"/></g>');
  k.known.add('d4bank', 'Bank', '#4A5D86', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M4 10h16L12 4zM6 10v8M10 10v8M14 10v8M18 10v8"/></g>');
  // one go for each sentence: k.each(8, function (n, mv) { ... })
  k.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // the prompt with nothing behind it, and the block of the cursor. (x, y) as in t.cmd
  k.promptOnly = function (x, y, cursor) { var n = 4 + k.dir.length; return '<text class="mono term" xml:space="preserve" x="' + (x + 12) + '" y="' + (y + 7) + '"><tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan></text>' + (cursor ? '<rect class="own" x="' + (x + 13 + 12 * n) + '" y="' + (y - 12) + '" width="10" height="24" fill="#E9EBEE"/>' : ''); };
  k.prompt = function (x, y, o) { return part(k.promptOnly(x, y, 1), KP(Object.assign({ now: [] }, o))); };
  // a piece of a command that comes at its own word. n = how many letters stand before it in the line
  k.piece = function (x, y, n, html, o) { return part('<text class="mono term" xml:space="preserve" x="' + (x + 12 + 12 * (4 + k.dir.length + n)) + '" y="' + (y + 7) + '">' + html + '</text>', Object.assign({ cls: 'code dark' }, o)); };
  // a white card with a free drawing in it; bad = its light is red
  k.card = function (x, y, w, h, inner, o, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="17"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + inner, KP(o)); };
  k.mono4 = function (x, y, s, z, c, a) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + (z || 22) + 'px;fill:' + (c || '#1F2A44') + '">' + s + '</text>'; };
  // a page of a log as a small sign, z high
  k.logSign = function (x, y, z) { var q = z / 100, i, s = ''; for (i = 0; i < 8; i++) s += '<path d="M-28,' + (-34 + i * 10) + ' h14 m5,0 h' + [36, 30, 37, 32][i % 4] + '" stroke="#A9BBD8" stroke-width="4" stroke-linecap="round"/>'; return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + q + ')"><rect x="-38" y="-48" width="76" height="96" rx="8" fill="#fff" stroke="#6E86AB" stroke-width="2.400"/>' + s + '</g>'; };
  // a clock with numbers that changes: k.clock4(id, x, y, ['22:10', '00:10'], o); (x, y) = the middle; then k.rollTo(id, n, ...)
  k.clock4 = function (id, x, y, list, o, z) { z = z || 1; return part('<g class="own"><rect x="' + (x - 76 * z) + '" y="' + (y - 33 * z) + '" width="' + 152 * z + '" height="' + 66 * z + '" rx="' + 15 * z + '" fill="#1F2A44"/></g>', KP(Object.assign({}, o, { now: [] }))) + k.roll(id, x, y + 14 * z, list, 40 * z, Object.assign({}, o, { now: [] }), { a: 'middle', c: '#fff' }); };
  // the message of the customer, as it came to Max
  k.asked = function (x, y, w, o) { return k.card(x, y, w, 94, k.known('bookshop', x + 47, y + 47, 58) + text(x + 94, y + 39, 'I cannot pay', B) + text(x + 94, y + 73, 'My order: 5521', { c: 'k' }) + text(x + w - 22, y + 39, '22:10', { a: 'end', c: 'k', s: 'font-size:22px' }), o); };

  // ---- the beach. F = its size, (BX, BY) = the middle of its floor. u goes right and down, v goes right and up
  var F = 1.86, BX = 440, BY = 420, U = 128, V = 78, n = P.n;
  var at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [BX + F * q[0], BY + F * q[1]]; };
  K.D04Beach = function (x, y) {
    var s = P.box(x, y, -U, U, -V, V, -20, 0, { t: '#EFE8DC', l: '#D9CDBB', r: '#C4B6A1' }), i, a = [], b = [], w = [], N = 40;
    // the sea: from the far edge to a soft line of waves
    for (i = 0; i <= N; i++) { var u = -U + 4 + (2 * U - 8) * i / N, d = V - 34 + 4 * Math.sin(i * .62) + 2.4 * Math.sin(i * 1.3); a.push(Q(x, y, u, d, .4)); w.push(Q(x, y, u, d - 5 + 1.2 * Math.sin(i * .9), .3)); b.push(Q(x, y, u, d + 15 + 2 * Math.sin(i * .5 + 1), .5)); }
    var L = function (p) { return p.map(function (q) { return n(q[0]) + ',' + n(q[1]); }).join(' L'); }, e = L([Q(x, y, U - 4, V - 4, .4), Q(x, y, -U + 4, V - 4, .4)]);
    s += '<path d="M' + L(w) + ' L' + e + ' Z" fill="#DCD2C2"/><path d="M' + L(a) + ' L' + e + ' Z" fill="#C6DDEC"/><path d="M' + L(b) + ' L' + e + ' Z" fill="#A6C8E2"/><path d="M' + L(a) + '" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    for (i = 0; i < 5; i++) { var q = Q(x, y, -U + 34 + i * 46, V - 11, .5); s += '<path d="M' + n(q[0]) + ',' + n(q[1]) + ' l7,3.500 m4,2 l5,2.500" stroke="#fff" stroke-opacity=".8" stroke-width="1.600" stroke-linecap="round"/>'; }
    // sand: many small grains, always at the same places
    var r = 7, R = function () { r = (r * 16807) % 2147483647; return r / 2147483647; }, g = ['', ''];
    for (i = 0; i < 420; i++) { var p = Q(x, y, (R() * 2 - 1) * (U - 6), -V + 5 + R() * (2 * V - 50), .2); g[i % 2] += 'M' + n(p[0]) + ',' + n(p[1]) + 'h.1'; }
    return s + '<path d="' + g[0] + '" stroke="#C9B99F" stroke-width="1.500" stroke-linecap="round"/><path d="' + g[1] + '" stroke="#B5A68E" stroke-width="1.100" stroke-linecap="round"/>';
  };
  // a parasol with its towel
  K.D04Parasol = function (x, y) {
    var s = '<path d="M' + [Q(x, y, -22, -34, .4), Q(x, y, 22, -34, .4), Q(x, y, 22, -14, .4), Q(x, y, -22, -14, .4)].map(function (q) { return n(q[0]) + ',' + n(q[1]); }).join(' L') + ' Z" fill="#8DA3C4" stroke="#6E86AB" stroke-width="1" stroke-linejoin="round"/>', i, d = '', X = [-31, -19, -6.5, 6.500, 19, 31];
    s += '<ellipse cx="' + (x + 4) + '" cy="' + (y + 2) + '" rx="26" ry="11" fill="#1B2B4D" fill-opacity=".12"/><path d="M' + x + ',' + y + ' V' + (y - 66) + '" stroke="#C0AD95" stroke-width="2.600" stroke-linecap="round"/>';
    for (i = 0; i < 5; i++) d += '<path d="M' + x + ',' + (y - 86) + ' Q' + (x + X[i] * .8) + ',' + (y - 82) + ' ' + (x + X[i]) + ',' + (y - 57 + 5 * (1 - Math.abs(X[i]) / 31)) + ' Q' + (x + (X[i] + X[i + 1]) / 2) + ',' + (y - 58 + 7 * (1 - Math.abs(X[i] + X[i + 1]) / 62)) + ' ' + (x + X[i + 1]) + ',' + (y - 57 + 5 * (1 - Math.abs(X[i + 1]) / 31)) + ' Q' + (x + X[i + 1] * .8) + ',' + (y - 82) + ' ' + x + ',' + (y - 86) + ' Z" fill="' + (i % 2 ? '#fff' : '#7F9BC6') + '" stroke="#6E86AB" stroke-width=".9" stroke-linejoin="round"/>';
    return s + d;
  };
  // the person and the detector: (0, 0) = the feet. The coil lies at COIL
  var COIL = [43, 21.500], man = function () {
    var c = COIL, s = draw('Figure', 0, 0, F, { who: 'cu15', nr: 4 });
    return s + '<g class="own" transform="scale(' + F + ')"><ellipse cx="' + (c[0] + 1) + '" cy="' + (c[1] + 2) + '" rx="14" ry="7" fill="#1B2B4D" fill-opacity=".16"/><path d="M3,-61 L' + c[0] + ',' + (c[1] - 2) + '" stroke="#36425C" stroke-width="3" stroke-linecap="round"/><path d="M4,-60 L15,-40" stroke="#5F74A0" stroke-width="4.600" stroke-linecap="round"/><rect x="14" y="-51" width="15" height="10.500" rx="2.600" fill="#2C4273" stroke="#fff" stroke-width=".8"/><rect x="16.300" y="-48.700" width="10.400" height="5.800" rx="1.200" fill="#C6DAF6"/><ellipse cx="' + c[0] + '" cy="' + (c[1] + 1.4) + '" rx="13" ry="6.500" fill="#2C4273"/><ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="13" ry="6.500" fill="#5F82BE" stroke="#2C4273" stroke-width="1"/><ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="7" ry="3.400" fill="#EFE8DC" stroke="#2C4273" stroke-width=".8"/></g>';
  };
  var ring = function (z) { return '<g class="own" transform="scale(' + z + ')"><ellipse cx="0" cy="0" rx="13" ry="11" fill="none" stroke="#A97B22" stroke-width="6.400"/><ellipse cx="0" cy="-.4" rx="13" ry="11" fill="none" stroke="#E2B64E" stroke-width="4.400"/><path d="M-9,-7.500 q4,-3.600 9,-3.600" fill="none" stroke="#FBEBC0" stroke-width="1.600" stroke-linecap="round"/><path d="M-5,-12.500 L0,-19 L5,-12.500 L0,-8.500 Z" fill="#DCEBFA" stroke="#6E86AB" stroke-width="1" stroke-linejoin="round"/></g>'; };
  k.beach = { at: at, F: F, ring: ring, coil: [COIL[0] * F, COIL[1] * F],
    // where the feet stand when the coil is over (u, v)
    feet: function (u, v) { var p = at(u, v); return [p[0] - COIL[0] * F, p[1] - COIL[1] * F]; },
    land: function (o) { return part(draw('D04Beach', BX, BY, F), KP(o)) + part(draw('D04Parasol', at(-92, 22)[0], at(-92, 22)[1], F), KP({ on: 0 })); },
    man: function (id, o) { return part('<g id="' + id + '">' + k.halo(0, 0, 46, 20) + man() + '</g>', KP(o)); },
    // the same person before the detector is there, at (u, v) of the coil
    alone: function (u, v, o) { var p = k.beach.feet(u, v); return part(k.halo(p[0], p[1], 46, 20) + draw('Figure', p[0], p[1], F, { who: 'cu15', nr: 1 }), KP(o)); },
    // the sound of the coil, at (u, v)
    wave: function (u, v, o, c) { var p = at(u, v), s = ''; [1, 1.75, 2.5, 3.25].forEach(function (q, i) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + 27 * q + '" ry="' + 13.5 * q + '" fill="none" stroke="' + (c || '#2F6FD8') + '" stroke-width="5" stroke-opacity="' + (1 - i * .2) + '"/>'; }); return part('<g class="own">' + s + '</g>', KP(Object.assign({ now: [] }, o))); },
    // the way that the person has walked: a dashed line in the sand
    track: function (u0, u1, v, o) { var a = at(u0, v), b = at(u1, v); return part('<path class="own" d="M' + a.join(',') + ' L' + b.join(',') + '" stroke="#9C8C72" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>', KP(Object.assign({ now: [] }, o))); },
    hole: function (u, v, o) { var p = at(u, v); return part('<g class="own"><ellipse cx="' + (p[0] + 44) + '" cy="' + (p[1] + 12) + '" rx="26" ry="12" fill="#D9C9AF" stroke="#B5A68E" stroke-width="1.400"/><ellipse cx="' + (p[0] + 42) + '" cy="' + (p[1] + 5) + '" rx="17" ry="9" fill="#E9DDCB"/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="27" ry="13" fill="#A8967A" stroke="#8C7B60" stroke-width="1.600"/><ellipse cx="' + p[0] + '" cy="' + (p[1] + 2.5) + '" rx="21" ry="9" fill="#8C7B60"/></g>', KP(Object.assign({ now: [] }, o))); },
    // the ring in the ground, seen through the sand
    under: function (u, v, o) { var p = at(u, v); return part('<g class="own"><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="35" ry="22" fill="#fff" fill-opacity=".75" stroke="#A97B22" stroke-width="2.600" stroke-dasharray="6 6"/><g transform="translate(' + p[0] + ' ' + (p[1] + 5) + ')">' + ring(1.05) + '</g></g>', KP(Object.assign({ now: [] }, o))); },
    shovel: function (id, o) { return part('<g id="' + id + '" class="own"><path d="M0,-8 V-62" stroke="#A67C52" stroke-width="6" stroke-linecap="round"/><path d="M-9,-64 H9" stroke="#5F74A0" stroke-width="7" stroke-linecap="round"/><path d="M-11,-24 H11 V-6 Q11,8 0,14 Q-11,8 -11,-6 Z" fill="#8DA3C4" stroke="#46598A" stroke-width="2" stroke-linejoin="round"/></g>', KP(Object.assign({ now: [] }, o))); }
  };

  // ---- the dial of the detector, 348 x 236: Iron, Silver, Gold. k.dialGo(id, mv, from, keys): keys = [[ms, 'gold'], ...]
  var ANG = { iron: -62, silver: 0, gold: 62 };
  k.dial4 = function (id, x, y, w, o, on) {      // on = [[name, state, options], ...]: the word that is chosen
    var cx = x + w / 2, cy = y + 186, R = 66, pos = function (q, r) { var a = ANG[q] * Math.PI / 180; return [cx + Math.sin(a) * r, cy - Math.cos(a) * r]; }, s = '';
    s += k.card(x, y, w, 268, text(x + 24, y + 38, 'The setting', B) + ['iron', 'silver', 'gold'].map(function (q) { var a = pos(q, R + 8), b = pos(q, R + 20), c = pos(q, R + 34); return '<path class="own" d="M' + a.join(',') + ' L' + b.join(',') + '" stroke="#8794AE" stroke-width="4" stroke-linecap="round"/>' + text(q === 'silver' ? cx : c[0] + (q === 'gold' ? 4 : -4), q === 'silver' ? c[1] - 4 : c[1] + 6, q === 'iron' ? 'Iron' : q === 'gold' ? 'Gold' : 'Silver', { a: q === 'iron' ? 'end' : q === 'gold' ? 'start' : 'middle', c: 'k' }); }).join(''), o);
    s += on.map(function (q) { var c = pos(q[0], R + 34), wd = q[0] === 'iron' ? 'Iron' : q[0] === 'gold' ? 'Gold' : 'Silver', bw = k.tw2(wd, 26, 700) + 26, tx = q[0] === 'silver' ? cx : c[0] + (q[0] === 'gold' ? 4 + bw / 2 - 13 : -4 - bw / 2 + 13), ty = q[0] === 'silver' ? c[1] - 12 : c[1] - 2; return part('<g class="own"><rect x="' + (tx - bw / 2) + '" y="' + (ty - 21) + '" width="' + bw + '" height="42" rx="12" fill="' + (q[1] === 'bad' ? '#B4553F' : q[1] === 'good' ? '#3F8F5F' : '#2F6FD8') + '"/><text x="' + tx + '" y="' + (ty + 9) + '" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#fff">' + wd + '</text></g>', KP(Object.assign({ now: [] }, q[2]))); }).join('');
    return s + part('<g class="own"><circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + k.twoTone('#3A4F7E') + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 12) + '" fill="' + k.twoTone('#5F74A0') + '"/><g transform="translate(' + cx + ' ' + cy + ')"><g id="' + id + '"><path d="M0,-14 V-46" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g></g></g>', KP(Object.assign({}, o, { now: [] })));
  };
  k.dialGo = function (id, mv, from, keys) { var a = ANG[from], K4 = [{ transform: 'rotate(' + a + 'deg)', offset: 0 }], D = keys && keys.length ? (keys[keys.length - 1][0] + 600) * k.RATE : 1, e = k.el(id); if (!mv) { a = keys && keys.length ? ANG[keys[keys.length - 1][1]] : a; e.animate([{ transform: 'rotate(' + a + 'deg)' }, { transform: 'rotate(' + a + 'deg)' }], { duration: 1, fill: 'forwards' }); return; } (keys || []).forEach(function (q) { K4.push({ transform: 'rotate(' + a + 'deg)', offset: q[0] * k.RATE / D, easing: E }); a = ANG[q[1]]; K4.push({ transform: 'rotate(' + a + 'deg)', offset: (q[0] + 600) * k.RATE / D }); }); if (K4.length === 1) K4.push(K4[0]); K4[K4.length - 1].offset = 1; e.animate(K4, { duration: D, fill: 'forwards' }); };
  // the sound: flat bars = quiet, high bars = a sound
  k.sound4 = function (x, y, w, o, loud, s1, bad) { var i, s = '', H = [16, 34, 52, 30, 58, 40, 22, 46, 28, 14]; for (i = 0; i < 10; i++) { var h = loud ? H[i] : 6; s += '<rect class="own" x="' + (x + w - 24 - (10 - i) * 13) + '" y="' + (y + 47 - h / 2) + '" width="8" height="' + h + '" rx="4" fill="' + (loud ? '#2F6FD8' : '#A9B5CD') + '"/>'; } return k.card(x, y, w, 94, text(x + 24, y + 56, s1, { s: 'font-size:28px;font-weight:650' + (loud ? ';fill:#1F4FA8' : '') }) + s, o, bad); };
})();
