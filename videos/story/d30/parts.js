/* What only this film has.
   k.box30: the container as a room with a hard ceiling, its memory limit, and the memory of Java that grows in it. The same picture in steps 6 to 12 and 18 to 20.
     R = k.box30(x, floor, w, h, f)      x, w: the inside of the room; floor: the y of its ground; h: the height of 512 MB. f.cols: pictures in one row
     R.y(mb)                              the y of an amount of memory, counted from the ground
     R.wall(o, f)                         walls, ground and ceiling. f.name, f.limit: words on the plate over it; f.mb: another limit (512); f.state 'ok' | 'bad': the colour of the ceiling
     R.hit(o)                             the red ceiling with the contact
     R.heap(id, from, to, o, f)           the heap, blue: from and to in MB. f.word, f.sub, f.c; R.grow(id, moving, [[ms, MB], ...]) moves its upper edge (it is drawn with its largest size)
     R.rest(o, f)                         the memory that is not the heap, sand, on the ground. f.mb (100), f.word
     R.pics(base, from, to, state, o)     the pictures number from to to, 8 MB each. base: MB below them. state: 'use' blue, 'old' grey
     R.top(mb, word, o, bad)              a broken line at an amount, with words at its right end
   k.road30: the truck and the low bridge, steps 4 and 5. k.pass30: the boarding pass. k.cage30: the balloon in its cage (opening, last step). k.broom30: the clean-up */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, draw = k.draw, text = k.text, KP = t.KP, B = t.B, N = 0, r1 = function (v) { return Math.round(v * 10) / 10; };
  // the prompt that waits, until its first command comes: the text for a line of a terminal
  k.idle = function () { return '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>'; };
  var BLUE = '#2F6FD8', SAND = '#C9A36A', BAD = '#B4553F', GOOD = '#3F8F5F', WALL = '#2C86B8';
  k.known.add('linux', 'Linux', '#3D4660', '<path d="M0,-8.200 c-2.700,0 -3.700,2 -3.600,4.300 c.1,2 -.5,2.900 -1.700,4.700 c-1.200,1.900 -1.500,3.700 -.8,5.300 c-1.200,.4 -1.300,2 -.1,2.200 c1.600,.3 2.800,.3 3.800,-.4 h4.800 c1,.7 2.200,.7 3.800,.4 c1.200,-.2 1.100,-1.800 -.1,-2.200 c.7,-1.600 .4,-3.400 -.8,-5.300 c-1.200,-1.800 -1.800,-2.700 -1.700,-4.700 c.1,-2.300 -.9,-4.300 -3.600,-4.300 Z" fill="#fff"/><ellipse cx="0" cy="3.200" rx="2.900" ry="3.900" fill="@"/><circle cx="-1.300" cy="-5" r=".75" fill="@"/><circle cx="1.300" cy="-5" r=".75" fill="@"/><path d="M-1.500,-3.200 h3 l-1.500,1.500 Z" fill="@"/>');

  // ---- one boarding pass. w wide, 1.5 w high (or f.h). f.words: 1 = the real words of the lab
  k.pass30 = function (x, y, w, f) {
    f = f || {}; var h = f.h || w * 1.5, old = f.state === 'old', c = old ? '#8E99AD' : BLUE, i, j, s, z = Math.min(w, h * .62) * .6, n = f.words ? 13 : w > 60 ? 9 : 5, g = z / n, X = x + (w - z) / 2, Y = y + h - z - (h * .08), seed = 7, d = '';
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) { seed = seed * 16807 % 2147483647; if (seed % 5 > 1) d += 'M' + r1(X + i * g) + ',' + r1(Y + j * g) + 'h' + r1(g) + 'v' + r1(g) + 'h-' + r1(g) + 'z'; }
    s = '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + r1(Math.min(12, w * .1)) + '" fill="' + (old ? '#E4E8EF' : '#FFFFFF') + '" stroke="' + c + '" stroke-width="' + (w > 90 ? 2.4 : 1.8) + '"/>';
    if (f.words) s += '<text x="' + (x + w * .1) + '" y="' + (y + h * .11) + '" style="font-size:' + r1(w * .125) + 'px;font-weight:700;fill:#1F2A44">Frank</text><text x="' + (x + w * .1) + '" y="' + (y + h * .195) + '" style="font-size:' + r1(w * .109) + 'px;font-weight:600;fill:#1F2A44">Flight CB 204</text><text x="' + (x + w * .1) + '" y="' + (y + h * .27) + '" style="font-size:' + r1(w * .109) + 'px;font-weight:600;fill:#1F2A44">Seat 12A</text>';
    else s += '<path d="M' + r1(x + w * .14) + ',' + r1(y + h * .13) + 'h' + r1(w * .42) + 'M' + r1(x + w * .14) + ',' + r1(y + h * .24) + 'h' + r1(w * .64) + '" stroke="' + c + '" stroke-width="' + r1(Math.max(1.8, h * .055)) + '" stroke-linecap="round"/>';
    return '<g class="own">' + s + '<path d="' + d + '" fill="' + (old ? '#8E99AD' : '#1F2A44') + '"/></g>';
  };

  // ---- the room
  k.box30 = function (x, floor, w, h, f) {
    f = f || {}; var R = { x: x, w: w, floor: floor, px: h / 512, cols: f.cols || 8 }, T = 11;
    R.y = function (mb) { return r1(floor - mb * R.px); };
    var c1 = function (y0, H) { var id = 'bx' + (++N); return ['<clipPath id="' + id + '"><rect class="own" x="' + x + '" y="' + r1(y0) + '" width="' + w + '" height="' + r1(H) + '"/></clipPath>', id]; };
    R.wall = function (o, q) {
      q = q || {}; var y = R.y(q.mb || 512), H = floor - y, c = q.state === 'bad' ? BAD : q.state === 'ok' ? GOOD : WALL, a = q.name || '', b = q.limit === undefined ? 'limit: 512 MB' : q.limit, aw = a ? k.tw2(a, 23, 700) + 62 : 0, bw = b ? k.tw2(b, 23, 700) : 0, pw = aw + bw + 36, px = q.px === undefined ? x + (w - pw) / 2 : q.px, py = y - T - 52;
      return part('<rect class="hl" x="' + (x - T - 7) + '" y="' + r1(y - T - 7) + '" width="' + (w + 2 * T + 14) + '" height="' + r1(H + 2 * T + 14) + '" rx="16"/><g class="own"><rect x="' + (x - T) + '" y="' + r1(y - T) + '" width="' + (w + 2 * T) + '" height="' + r1(H + 2 * T) + '" rx="9" fill="' + k.twoTone(WALL) + '"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + r1(H) + '" fill="#F5F9FE"/>'
        + '<rect x="' + (x - T - 7) + '" y="' + r1(y - T - 5) + '" width="' + (w + 2 * T + 14) + '" height="' + (T + 5) + '" rx="5" fill="' + (q.state ? k.twoTone(c) : k.twoTone('#1F3A78')) + '"/></g>'
        + (pw > 40 ? '<g class="own"><rect x="' + r1(px) + '" y="' + r1(py) + '" width="' + r1(pw) + '" height="42" rx="9" fill="#fff" stroke="' + (q.state ? c : '#8DA3C4') + '" stroke-width="1.8"/>' + (a ? k.known('cloudbird', px + 26, py + 21, 30) + '<text x="' + r1(px + 48) + '" y="' + r1(py + 29) + '" style="font-size:23px;font-weight:650;fill:#1F2A44">' + a + '</text>' : '') + '<text x="' + r1(px + pw - 18) + '" y="' + r1(py + 29) + '" text-anchor="end" style="font-size:23px;font-weight:700;fill:' + (q.state ? c : '#1F3A78') + '">' + b + '</text></g>' : ''), KP(o));
    };
    R.hit = function (o, mb) { var y = R.y(mb || 512), i, s = ''; for (i = 0; i < 7; i++) { var X = x + w * (.08 + i * .14); s += 'M' + r1(X) + ',' + r1(y + 3) + 'l5,9l-9,7l7,10'; }
      return part('<g class="own"><rect x="' + (x - T - 7) + '" y="' + r1(y - T - 5) + '" width="' + (w + 2 * T + 14) + '" height="' + (T + 5) + '" rx="5" fill="' + BAD + '"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="26" fill="#F0B7A8" fill-opacity=".75"/><path d="' + s + '" fill="none" stroke="' + BAD + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>', KP(Object.assign({ now: [] }, o))); };
    R.heap = function (id, from, to, o, q) {
      q = q || {}; var y = R.y(to), H = r1((to - from) * R.px), c = c1(y, H), g = q.c || BLUE, my = y + H / 2;
      return part(c[0] + '<g clip-path="url(#' + c[1] + ')"><g' + (id ? ' id="' + id + '"' : '') + '><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + (H + 4) + '" fill="' + k.twoTone(g) + '"/><path class="own" d="M' + x + ',' + (y + 1.5) + 'h' + w + '" stroke="#fff" stroke-opacity=".6" stroke-width="3"/></g></g>'
        + (q.word ? '<text x="' + (x + w / 2) + '" y="' + r1(my + (q.sub ? -2 : 9)) + '" text-anchor="middle" style="font-size:' + (q.z || 26) + 'px;font-weight:700;fill:#fff">' + q.word + '</text>' : '') + (q.sub ? '<text x="' + (x + w / 2) + '" y="' + r1(my + 28) + '" text-anchor="middle" style="font-size:22px;font-weight:600;fill:#fff">' + q.sub + '</text>' : ''), KP(o));
    };
    R.grow = function (id, from, to, mv, keys) { var Y = function (mb) { return [0, r1((to - mb) * R.px)]; }, K = [[0, Y(keys[0][1]), 1]]; keys.forEach(function (q, i) { K.push([q[0], Y(q[1]), 1, i < keys.length - 1 && q[2] ? q[2] : 'cubic-bezier(.45,0,.2,1)']); }); k.fly(id, mv, mv ? K : [[0, Y(keys[keys.length - 1][1]), 1]]); };
    R.rest = function (o, q) { q = q || {}; var mb = q.mb || 100, y = R.y((q.at || 0) + mb), H = r1(mb * R.px); return part('<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" fill="' + k.twoTone(SAND) + '"/><path d="M' + x + ',' + (y + 1.5) + 'h' + w + '" stroke="#fff" stroke-opacity=".6" stroke-width="3"/></g>' + (q.word ? '<text x="' + (x + w / 2) + '" y="' + r1(y + H / 2 + 8) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#3F2E12">' + q.word + '</text>' : ''), KP(o)); };
    var cw = w / R.cols, rh = 8 * R.cols * R.px;
    R.pic = function (base, i, state) { var X = x + (i % R.cols) * cw, Y = R.y(base) - (Math.floor(i / R.cols) + 1) * rh, pw = Math.min(cw - 6, (rh - 5) * .72); return k.pass30(X + (cw - pw) / 2, Y + 2, pw, { h: rh - 5, state: state }); };
    R.pics = function (base, from, to, state, o) { var s = '', i; for (i = from; i <= to; i++) s += R.pic(base, i, state); return part('<rect class="hl" x="' + (x + 1) + '" y="' + r1(R.y(base) - (Math.floor(to / R.cols) + 1) * rh) + '" width="' + (Math.min(R.cols, to - from + 1) * cw - 2) + '" height="' + r1(rh * (Math.floor(to / R.cols) - Math.floor(from / R.cols) + 1)) + '" rx="6"/>' + s, KP(Object.assign({ now: [] }, o))); };
    R.top = function (mb, s, o, bad) { var y = R.y(mb), c = bad ? BAD : BLUE, ww = k.tw2(s, 22, 650) + 30; return part('<g class="own"><path d="M' + (x - 4) + ',' + floor + ' V' + y + ' H' + (x + w + 4) + ' V' + floor + '" fill="' + (bad ? '#F6DDD5' : '#DCE8FB') + '" fill-opacity=".35" stroke="' + c + '" stroke-width="3" stroke-dasharray="11 8"/><rect x="' + r1(x + w / 2 - ww / 2) + '" y="' + (y - 20) + '" width="' + r1(ww) + '" height="40" rx="9" fill="#fff" stroke="' + c + '" stroke-width="2"/></g><text x="' + (x + w / 2) + '" y="' + (y + 7.5) + '" text-anchor="middle" style="font-size:22px;font-weight:650;fill:' + (bad ? '#8E3A26' : '#1F4FA8') + '">' + s + '</text>', KP(o)); };
    return R;
  };

  // ---- so many small phones in rows: number a to z of n, cols in a row, pitch px and py
  k.phones30 = function (x, y, cols, n, px, py, fill, line, o, a, z) { var s = '', i, w = px - 5.5, h = py - 5; for (i = a || 0; i < (z || n); i++) { var X = r1(x + i % cols * px), Y = r1(y + Math.floor(i / cols) * py); s += '<rect x="' + X + '" y="' + Y + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="3.200" fill="' + fill + '" stroke="' + line + '" stroke-width="1.500"/>'; } return part('<g class="own">' + s + '</g>', KP(Object.assign({ now: [] }, o))); };

  // ---- a broom, its lower end on (x, y)
  k.broom30 = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M0,-30 V-96" stroke="#9A6B3C" stroke-width="7" stroke-linecap="round"/><path d="M-10,-34 h20 l6,8 h-32 z" fill="#2C4273"/><path d="M-16,-26 h32 l7,26 h-46 z" fill="#E3BC6B" stroke="#A87B2E" stroke-width="1.600" stroke-linejoin="round"/><path d="M-9,-22 l-3,20 M0,-22 v20 M9,-22 l3,20" stroke="#A87B2E" stroke-width="1.600"/></g>'; };

  // ---- the balloon in its cage, 300 wide and 346 high from (x, y). d = the drawing tools (T.d or k.pen30)
  //   what: 'back' the bars behind | 'front' the bars before it, the ring and the ground | 'hot' the two red contacts; k.balloon30(d, x, y, r, fill, line): the balloon, r = its half width, its foot stays at the ground
  k.cage30 = function (d, x, y, what) {
    var W = 300, H = 330, top = y + 26, bars = function (n, c, w) { return d.many(n, function (q) { return d.line('M' + r1(x + 14 + q * (W - 28) / (n - 1)) + ' ' + (top + 12) + 'V' + (y + H - 12), c, w); }); };
    if (what === 'back') return d.box(x, top, W, H - 26, 6, '#F4F7FC', 0) + bars(8, '#D3DDED', 2);
    if (what === 'hot') return d.box(x - 4, top + 96, 20, 112, 5, '#B24A31', 0) + d.box(x + W - 16, top + 96, 20, 112, 5, '#B24A31', 0) + d.box(x + 88, top - 4, 124, 20, 5, '#B24A31', 0);
    return bars(6, '#5C6F96', 3.4) + d.disc(x + W / 2, y + 8, 11, 'none', 3.4, '#33446B') + d.box(x - 6, top, W + 12, 14, 4, '#33446B', 0) + d.box(x - 6, y + H - 16, W + 12, 18, 4, '#33446B', 0);
  };
  k.balloon30 = function (d, x, y, r, fill, line) { var cx = x + 150, by = y + 300, H = r * 2.04, ty = by - 14 - H; return d.line('M' + cx + ' ' + (by - 12) + 'q8 8 0 24', '#33446B', 1.8) + d.shape('M' + (cx - 8) + ' ' + (by - 5) + 'l8 -11 8 11z', fill, 1.8, line) + d.shape('M' + cx + ' ' + ty + 'C' + r1(cx + r * 1.32) + ' ' + ty + ' ' + r1(cx + r * 1.26) + ' ' + r1(ty + H * .62) + ' ' + cx + ' ' + (by - 13) + 'C' + r1(cx - r * 1.26) + ' ' + r1(ty + H * .62) + ' ' + r1(cx - r * 1.32) + ' ' + ty + ' ' + cx + ' ' + ty + 'z', fill, 2.2, line) + d.line('M' + r1(cx - r * .55) + ' ' + r1(ty + H * .36) + 'q' + r1(r * .06) + ' ' + r1(-H * .16) + ' ' + r1(r * .34) + ' ' + r1(-H * .23), '#fff', 5); };
  k.pen30 = { box: function (x, y, w, h, r, f, sw, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (f || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; }, many: function (n, f) { for (var o = '', q = 0; q < n; q++) o += f(q); return o; },
    line: function (d, c, sw) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }, shape: function (d, f, sw, st) { return '<path d="' + d + '" fill="' + f + '" stroke="' + (st || '#24345A') + '" stroke-width="' + sw + '" stroke-linejoin="round"/>'; },
    disc: function (x, y, r, f, sw, st) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" stroke="' + st + '" stroke-width="' + sw + '"/>'; } };

  // ---- the truck and the low bridge. The road goes along v, up to the right. All sizes in floor units: the opening is 46 high, the bed of the truck 16, a layer of boxes 11
  var F = 2.1, RX = 588, RY = 402, STEEL = { t: '#DDE4EE', l: '#BAC5D6', r: '#98A4B9' }, STONE = { t: '#E9E3D8', l: '#CFC6B6', r: '#B5AA97' }, CAB = { t: '#A9C4EA', l: '#7FA3DB', r: '#5F86C4' }, WOOD = [{ t: '#EBD2A8', l: '#D6B47F', r: '#BC965F' }, { t: '#E3C697', l: '#CDA96F', r: '#B18A52' }], TV0 = -78, TV1 = 54;
  var at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [r1(RX + F * q[0]), r1(RY + F * q[1])]; };
  var wh = function (x, y, v) { var w = Q(x, y, 14.8, v, 7); return P.wheel(w[0], w[1], 7, { ax: 'v' }); };
  K.D30Ground = function (x, y) {
    var s = P.shadow(x, y, -58, 58, -132, 112) + P.box(x, y, -58, 58, -132, 112, -8, 0, { t: '#CBDCC2', l: '#A9C09F', r: '#8DA783' }, { R: 9 }) + P.plate(x, y, -26, 26, -42, 111, .2, '#8E98AB', { R: 0 }) + P.plate(x, y, -57, 57, -124, -40, .3, '#D9DEE7', { R: 5 }), i;
    for (i = 0; i < 6; i++) s += P.plate(x, y, -1.4, 1.4, -30 + i * 24, -18 + i * 24, .5, '#FFFFFF', { R: 0 });
    // the hall of the yard, behind the truck
    return s + P.box(x, y, -54, -30, -118, -52, 0, 34, { t: '#8E9CB6', l: '#E7EBF2', r: '#CED6E3' }) + '<g transform="' + P.onV(x, y, -30, 34) + '">' + P.r(-108, 9, 20, 25, '#7F90AE', { rx: 1 }) + P.r(-80, 9, 20, 25, '#7F90AE', { rx: 1 }) + '</g>';
  };
  K.D30BridgeA = function (x, y) { return P.box(x, y, -58, -26, 66, 96, 0, 46, STONE, { R: 1 }) + P.plate(x, y, -26, 26, 66, 96, .6, '#5F6A80', { R: 0 }); };
  K.D30BridgeB = function (x, y) {
    var s = P.box(x, y, 26, 58, 66, 96, 0, 46, STONE, { R: 1 }) + P.box(x, y, -60, 60, 64, 98, 46, 60, { t: '#F1ECE3', l: '#D8CFBF', r: '#BDB29F' }, { R: 1 }), i, d = [];
    for (i = -56; i <= 56; i += 16) d.push([i, 66, 60, i, 66, 69]); d.push([-58, 66, 69, 58, 66, 69]);
    return s + P.stroke(P.seg(x, y, d), '#7E8AA2', 1.6);
  };
  K.D30TruckA = function (x, y) { return P.box(x, y, -10, 10, 8, 38, 5, 10, STEEL) + P.box(x, y, -13, 13, 17, 39, 5, 41, CAB, { R: 3 }) + '<g transform="' + P.onV(x, y, 13, 41) + '">' + P.glass2(22, 5, 13, 12, '#D5E6F6', { bar: 0, sill: 0 }) + '</g>' + wh(x, y, 28); };
  K.D30TruckB = function (x, y) { return P.shadow(x, y, -13, 13, -42, 14) + P.box(x, y, -10, 10, -40, 14, 6, 10, STEEL) + P.box(x, y, -14, 14, -43, 14, 10, 16, { t: '#EEF1F6', l: '#C3CBD8', r: '#A6B1C4' }, { R: 2 }) + wh(x, y, -31) + wh(x, y, -14); };
  // the layers of boxes from a to b, 0 is the lowest one
  K.D30Boxes = function (x, y, o) { var s = '', i; for (i = o.a; i <= o.b; i++) s += [[-13, 12], [-40, -14]].map(function (v, j) { var z = 16 + i * 11, c = WOOD[(i + j) % 2]; return P.box(x, y, -12, 12, v[0], v[1], z, z + 10.6, c, { R: 1.5 }) + '<g transform="' + P.onV(x, y, 12, z + 10.6) + '">' + P.r((v[0] + v[1]) / 2 - 2, 0, 4, 10, '#F4E6CB', {}) + '</g>'; }).reverse().reverse().join(''); return s; };
  k.road30 = { at: at, F: F, TV0: TV0, TV1: TV1, way: [r1(F * (TV1 - TV0)), r1(-F * (TV1 - TV0) / 2)],
    ground: function (o) { return part(draw('D30Ground', RX, RY, F) + draw('D30BridgeA', RX, RY, F), KP(o)); },
    bridge: function (o) { return part(draw('D30BridgeB', RX, RY, F), KP(o)); },
    truck: function (id, which, o) { var p = at(0, TV0); return part('<g id="' + id + '">' + draw(which === 'a' ? 'D30TruckA' : 'D30TruckB', p[0], p[1], F) + '</g>', KP(o)); },
    boxes: function (id, a, b, o) { var p = at(0, TV0); return part('<g id="' + id + '">' + draw('D30Boxes', p[0], p[1], F, { a: a, b: b }) + '</g>', KP(Object.assign({ now: [] }, o))); },
    // a measuring line from z0 to z1 at (u, v): c = its colour
    tape: function (u, v, z0, z1, c, o, id) { var a = at(u, v, z0), b = at(u, v, z1); return part('<g class="own"' + (id ? ' id="' + id + '"' : '') + '><path d="M' + a[0] + ',' + a[1] + ' V' + b[1] + ' M' + (a[0] - 9) + ',' + a[1] + ' h18 M' + (b[0] - 9) + ',' + b[1] + ' h18" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M' + a[0] + ',' + a[1] + ' V' + b[1] + ' M' + (a[0] - 9) + ',' + a[1] + ' h18 M' + (b[0] - 9) + ',' + b[1] + ' h18" stroke="' + c + '" stroke-width="5.500" stroke-linecap="round"/></g>', KP(Object.assign({ now: [] }, o))); },
    // the two heights side by side, flat: the truck with its boxes, and the opening of the bridge. (x, y) = the ground line, z = the height of one unit
    small: function (x, y, z, n, truck) { var s = '', i; if (truck) s += '<rect x="' + x + '" y="' + (y - 16 * z) + '" width="96" height="' + 16 * z + '" rx="4" fill="' + k.twoTone(SAND) + '"/>'; for (i = 0; i < n; i++) s += '<rect x="' + (x + 4) + '" y="' + r1(y - ((truck ? 16 : 0) + (i + 1) * 11) * z) + '" width="88" height="' + r1(11 * z - 2) + '" rx="4" fill="' + k.twoTone(BLUE) + '"/>'; return '<g class="own">' + s + '</g>'; } };
})();
