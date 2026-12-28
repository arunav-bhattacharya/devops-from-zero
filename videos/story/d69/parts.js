/* What only this film has: the house of the comparison (open at the front, with 30 flats, the stairs and the cellar), the room of the caretaker, the row of dominoes, and the sign of the watch program. The alarms, the groups and the racks are in parts-alarms.js. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, text = k.text, draw = k.draw, KP = t.KP, n = P.n;
  k.known.add('watcher', 'Watch program', '#3B6E9E', '<g transform="scale(.7) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2.100 12.300a1 1 0 0 1 0-.7 10.750 10.750 0 0 1 19.800 0 1 1 0 0 1 0 .7 10.750 10.750 0 0 1-19.800 0"/><circle cx="12" cy="12" r="3"/></g>');
  k.known.add('lamp-off', 'Lamp', '#6E7686', '<g transform="scale(.7) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.700 1.500-2.500 1-.9 1.500-2.200 1.500-3.500A6 6 0 0 0 6 8c0 1 .2 2.200 1.500 3.500.7.700 1.300 1.500 1.500 2.500"/><path d="M9 18h6"/><path d="M10 22h4"/></g>');

  k.known.add('bank', 'Bank', '#2F8487', '<g transform="scale(.68) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M10 18v-7"/><path d="M11.100 2.200a2 2 0 0 1 1.800 0l7.900 3.800c.5.250.3 1-.2 1H3.400c-.5 0-.7-.750-.2-1z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/></g>');

  // ---- the house. It stands on (x, y) with the floor of its cellar. o.pipes: a colour = only the pipes, in this colour
  var U = 122, V = 24, H = 246, F = 1.3, HX = 286, HY = 520, FL = function (f) { return 84 + (f - 1) * 32; }, COLX = [-118, -83, -48, 15, 50, 85];
  var at = function (u, z) { var q = Q(0, 0, u, -V, z); return [HX + F * q[0], HY + F * q[1]]; };
  var pipes = function (c, d, w) { var s = 'M-122,' + (H - 20) + ' H-9 V' + (H - FL(5) - 5), f, j, b = ''; for (f = 1; f <= 5; f++) { b += 'M-9,' + (H - FL(f) - 3) + ' H-108 M-9,' + (H - FL(f) - 3) + ' H94 '; for (j = 0; j < 6; j++) b += 'M' + (COLX[j] + 10) + ',' + (H - FL(f) - 3) + ' v-9 '; }
    var L = function (p, z, col) { return '<path d="' + p + '" fill="none" stroke="' + col + '" stroke-width="' + z + '" stroke-linejoin="round" stroke-linecap="round"/>'; }; return L(b, w * .42 + 1, d) + L(b, w * .42, c) + L(s, w + 1.6, d) + L(s, w, c) + L(s, w * .3, '#fff').replace('/>', ' stroke-opacity=".55"/>'); };
  K.D69House = function (x, y, o) {
    o = o || {}; var g = function (s) { return '<g transform="' + P.onU(x, y, -V, H) + '">' + s + '</g>'; }; if (o.pipes) return g(pipes(o.pipes, o.dark || '#1F4F9E', 6));
    var s = P.shadow(x, y, -U - 12, U + 12, -V, V + 10), b = '', f, j, WALL = ['#DCE6F3', '#E8E1EF', '#DFE9DD', '#F1E4DC', '#D8E7E7', '#E9E6D8'];
    s += P.box(x, y, -U - 14, U + 14, -V, V + 12, 0, 40, { t: '#C9D8BD', l: '#B9A48C', r: '#9A866F' }, { R: 4 }) + P.box(x, y, -U, U, -V, V, 40, H, { t: '#EDEAE4', l: '#F4F1EB', r: '#CFC8BC' }, { R: 2 });
    b += P.r(-116, H - 37, 232, 34, '#6F6A66') + P.r(-112, H - 37, 228, 28, '#A79F97') + P.r(-112, H - 9, 228, 5, '#C7BFB5');
    b += P.r(-U, H - 42, 2 * U, 4, '#A8BD98') + P.r(-118, H - 80, 236, 37, '#D9D3C8') + P.r(-114, H - 80, 100, 32, '#EFEAE1') + P.r(-11, H - 78, 22, 35, '#7A5E48', { rx: 2 }) + P.r(-8, H - 75, 16, 14, '#C7D9EC', { rx: 1.5 }) + P.r(16, H - 80, 100, 32, '#DDE7F3') + P.r(60, H - 74, 26, 17, '#fff', { s: 1, rx: 1 });
    for (f = 1; f <= 5; f++) for (j = 0; j < 6; j++) { var X = COLX[j], Y = H - FL(f) - 29, c = WALL[(f * 2 + j) % 6]; b += P.r(X, Y, 33, 28, P.mix(c, '#53617F', .32)) + P.r(X + 4, Y, 29, 23, c) + P.r(X + 4, Y + 23, 29, 5, '#D9C6AC') + P.glass(X + 18, Y + 4, 11, 11, '#C3D3E8', { sill: 0 }) + P.r(X + 6, Y + 15, 9, 3, '#fff', { s: 1, w: .5 }) + P.r(X + 7, Y + 18, 7, 5, '#A3AEC2'); }
    for (f = 1; f <= 5; f++) { var y0 = H - FL(f) - 29; b += P.r(-13, y0, 26, 28, '#C9C2B6') + P.r(-9, y0, 22, 24, '#F3EEE3') + [0, 1, 2, 3].map(function (i) { return P.r(-4 + i * 4, y0 + 22 - i * 5, 12 - i * 2, 6, '#B8AE9F'); }).join('') + '<circle cx="5" cy="' + (y0 + 4) + '" r="2.4" fill="#F6D98A"/>'; }
    return s + g(b + pipes('#B9C4D6', '#7E8CA6', 6)) + P.box(x, y, -U - 4, U + 4, -V - 4, V + 4, H, H + 6, { t: '#D9A08C', l: '#C07F6E', r: '#A06353' }, { R: 3 });
  };
  k.house = { at: at, F: F, flat: function (no) { var f = Math.floor((no - 1) / 6) + 1; return at(COLX[(no - 1) % 6] + 17, FL(f) + 15); },
    draw: function (o) { return part(k.under(HX, HY, U, V, F) + draw('D69House', HX, HY, F), KP(o)); }, pipes: function (o, c, d) { return part(draw('D69House', HX, HY, F, { pipes: c || '#3F7BE0', dark: d || '#1F4F9E' }), KP(o)); },
    // the crack and the water in the cellar
    crack: function (o) { var a = at(-62, 20), b = at(-62, 4); return part('<g class="own"><path d="M' + a[0] + ',' + a[1] + ' q-3,14 -12,24 M' + (a[0] + 5) + ',' + (a[1] + 4) + ' q3,14 1,26 M' + (a[0] + 9) + ',' + a[1] + ' q12,8 15,30" fill="none" stroke="#6FA4E8" stroke-width="4" stroke-linecap="round"/><path d="M' + (b[0] - 48) + ',' + (b[1] - 18) + ' q46,10 108,54 q-60,-10 -108,-54 z" fill="#8DB8EE" stroke="#5E92D8" stroke-width="1.4"/><path d="M' + (a[0] - 9) + ',' + (a[1] - 13) + ' l8,8 -6,5 10,9" fill="none" stroke="#B4553F" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/></g>', KP(Object.assign({ now: [] }, o))); },
    lamp: function (o) { var a = at(5, FL(2) + 25); return part('<g class="own"><circle cx="' + a[0] + '" cy="' + a[1] + '" r="10" fill="#4B5160" stroke="#B4553F" stroke-width="3.4"/></g>', KP(Object.assign({ now: [] }, o))); } };

  // ---- the room of the caretaker: a small room, a counter with a telephone, a clock and keys on the wall
  var DX = 712, DY = 484, DF = 1.62;
  K.D69Den = function (x, y) { var keys = P.r(-36, 22, 40, 24, '#C9B08F', { s: 1, rx: 1.5 }) + [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M' + (-31 + i * 6) + ',28 v9" stroke="#5F6F8C" stroke-width="1.6" stroke-linecap="round"/><circle cx="' + (-31 + i * 6) + '" cy="28" r="1.8" fill="#8E9BB4"/>'; }).join(''), clock = '<circle cx="30" cy="32" r="11" fill="#fff" stroke="#46536E" stroke-width="2"/><path d="M30,32 V25 M30,32 l5,3" stroke="#1F2A44" stroke-width="1.6" stroke-linecap="round"/>'; return P.room(x, y, 62, 44, 88, P.T.sage, keys + clock, P.view(-22, 18, 40, 30, 2), null); };
  k.den = { x: DX, y: DY, room: function (o) { return part(k.under(DX, DY, 62, 44, DF) + draw('D69Den', DX, DY, DF), KP(o)); }, desk: function (o, off) { return part(draw('PhoneDesk', DX - 6, DY + 16, DF, { off: off, who: { top: '#6B7F5E', topD: '#55684A', hair: '#A9AAAE', skin: '#D9B090', skinD: '#BF9474', cut: 'short', beard: 1, wears: 'shirt', pants: '#4A5568', pantsD: '#3A4456' } }), KP(o)); } };

  // ---- the row of dominoes from the front. d = the drawing tools (T.d or the same). names: from the front to the back. It gives the svg of the pieces and the place of each name
  k.domino = function (d, x, y, w, names, f) { var s = '', T = [], yy = y, N = names.length, i, R = [], h, z; f = f || {}; for (i = 0; i < N; i++) { z = 1 - i * .082; h = 58 * z; yy -= h; R.push([x + w * (1 - z) / 2, yy, w * z, h, z]); }
    for (i = N - 1; i >= 0; i--) { var q = R[i]; s += d.box(q[0], q[1], q[2], q[3] - 3, 7 * q[4], i % 2 ? '#DCE6F6' : '#F4F7FC', 1.6) + d.line('M' + (q[0] + q[2] * .7) + ' ' + (q[1] + 6 * q[4]) + 'v' + (q[3] - 3 - 12 * q[4]), 0, 1.4) + [[.77, .3], [.85, .5], [.93, .7]].map(function (p) { return d.disc(q[0] + q[2] * p[0], q[1] + (q[3] - 3) * p[1], 3.6 * q[4], '#24345A', 0); }).join(''); T.push([names[i], q[0] + 16 * q[4], q[1], q[3] - 3, Math.max(20.5, 27 * q[4])]); }
    return { s: s, names: T, top: R[N - 1] }; };
})();
