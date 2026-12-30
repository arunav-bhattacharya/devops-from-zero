/* What only this film has (k.d80): programs on servers, the rail of the queue with its slips, the cover of a hidden slip and its clock, the worker, the inbox, the list of numbers, and the restaurant.
   (x, y) = the upper left corner. o = the options of part(). mv = the second value of go[n]. */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, I = k.ident, R = I.R, hl = I.hl, d = k.d80 = {}, OK = d.OK = '#3F8F5F', BAD = d.BAD = '#B4553F', E = d.E = 'cubic-bezier(.45,0,.2,1)', INK = '#1F2A44', MUT = d.MUT = '#5B6B85';
  d.DIR = 'tea-orders'; d.TT = 'practice shop';
  d.GR = function (q) { return '<tspan fill="#7FD3A2">' + q + '</tspan>'; }; d.BL = function (q) { return '<tspan fill="#7CC4F2">' + q + '</tspan>'; }; d.RD = function (q) { return '<tspan fill="#F4A79A">' + q + '</tspan>'; };
  var q0 = function (o) { return KP(Object.assign({ now: [] }, o)); }; d.q = q0;
  // text of a size; d.say = the same as a part of its own. f: a (anchor), c (colour), w (weight)
  d.tx = function (x, y, s, z, f) { f = f || {}; return text(x, y, s, { a: f.a, s: 'font-size:' + (z || 24) + 'px;font-weight:' + (f.w || 650) + ';fill:' + (f.c || INK) }); };
  d.say = function (x, y, s, o, z, f) { return part(d.tx(x, y, s, z, f), q0(o)); };
  d.mid = function (x, y, s, o, z, c) { return d.say(x, y, s, o, z, { a: 'middle', c: c }); };
  d.mono = function (x, y, s, z, a, c) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + (z || 21) + 'px;font-weight:650;fill:' + (c || INK) + '">' + s + '</text>'; };
  // a card with free content
  d.card = function (x, y, w, h, o, inner, c) { return part(hl(x, y, w, h, 16) + (c ? '<g class="own">' + R(x, y, w, h, 16, c[0], c[1], 2.2) + '</g>' : '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16"/>') + (inner || ''), KP(o)); };
  d.GOOD = ['#EDF6F0', OK]; d.RED = ['#FBEDE8', BAD]; d.PALE = ['#F6F8FC', '#A9B9D6']; d.YEL = ['#FBF4E2', '#C39A3F'];
  d.dash = function (x, y, w, h, o, c) { return part('<g class="own">' + R(x, y, w, h, 10, '#F6F8FC', c || '#8EA3C6', 2.2, '9 8') + '</g>', q0(o)); };
  d.box = function (x, y, w, h, o, c) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="none" stroke="' + (c || '#5B9BFF') + '" stroke-width="3"/>', q0(o)); };
  d.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // the way of a thing through a step: st = [x, y, opacity] at the start, ev = { sentence: [[word or ms, x, y, opacity, how long], ...] }. It gives f(n, mv) for go
  d.track = function (id, st, ev) {
    return function (n, mv) { var s = st, i, K, T = 0; for (i = 0; i < n; i++) if (ev[i]) s = ev[i][ev[i].length - 1].slice(1, 4);
      var a = ev[n]; if (!mv || !a) { if (a) s = a[a.length - 1].slice(1, 4); k.fly(id, false, [[0, [s[0], s[1]], s[2]]]); return; }
      K = [[0, [s[0], s[1]], s[2]]]; a.forEach(function (q) { var u = Math.max(T, typeof q[0] === 'string' ? k.when(n, q[0], 0) : q[0]), m = q[4] === undefined ? 700 : q[4]; K.push([u, [s[0], s[1]], s[2], E], [u + m, [q[1], q[2]], q[3]]); T = u + m + 10; s = q.slice(1, 4); }); k.fly(id, mv, K); };
  };
  d.run = function (n, L, more) { return d.each(n, function (j, mv) { L.forEach(function (f) { f(j, mv); }); if (more) more(j, mv); }); };

  // a group that stands dy lower until sentence N: a step with few things at its start is in the middle. s += L.s; L.go goes into d.run
  d.lift = function (id, html, N, dy) { return { s: '<g id="' + id + '">' + html + '</g>', go: function (n, mv) { if (mv && n === N) k.fly(id, mv, [[0, [0, dy], 1, E], [520, [0, 0], 1]]); else k.fly(id, false, [[0, n < N ? [0, dy] : [0, 0], 1]]); } }; };

  // new signs
  k.known.add('mail', 'Mail', '#5C7FB8', '<rect x="-7.500" y="-5.500" width="15" height="11" rx="2" fill="none" stroke="#fff" stroke-width="1.800"/><path d="M-7,-4.500 L0,1.200 L7,-4.500" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/>');
  k.known.add('clock', 'Clock', '#7A6CA4', '<circle r="7.500" fill="none" stroke="#fff" stroke-width="1.900"/><path d="M0,-4 V0 L3,1.800" fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/>');
  k.known.add('sqs', 'Amazon SQS', '#B8447A', '<path d="M-8,-4 V-6 H-5 M5,-6 H8 V-4 M-8,4 V6 H-5 M5,6 H8 V4" fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/><rect x="-6.400" y="-2.600" width="3.600" height="5.200" rx="1" fill="#fff"/><rect x="-1.800" y="-2.600" width="3.600" height="5.200" rx="1" fill="#fff"/><rect x="2.800" y="-2.600" width="3.600" height="5.200" rx="1" fill="#fff"/>');
  k.known.add('lambda', 'AWS Lambda', '#D9722F', '<path d="M-3.600,-7 h2.600 l5.600,13.400 h2.200 M.2,-1 L-4.800,6.800" fill="none" stroke="#fff" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round"/>');
  k.known.add('worker', 'Worker', '#3F7F86', '<path d="M6.300,-3 A7,7 0 0 0 -6.600,-2 M-6.300,3 A7,7 0 0 0 6.600,2" fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round"/><path d="M7.600,-6.600 V-2.600 H3.600 M-7.600,6.600 V2.600 H-3.600" fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/><rect x="-2.800" y="-2.200" width="5.600" height="4.400" rx="1" fill="#fff"/>');
  k.known.add('tea', 'Tea', '#6E8B4E', '<path d="M-5.500,-1 h9 v3.500 a4.500,4.500 0 0 1 -9,0 Z" fill="#fff"/><path d="M3.500,0 h1.500 a2.200,2.200 0 0 1 0,4.400 h-1.800 M-3,-4 q-1.200,-1.400 0,-3 M.6,-4 q-1.200,-1.400 0,-3" fill="none" stroke="#fff" stroke-width="1.500" stroke-linecap="round"/>');
  k.known.add('bell', 'Alarm', '#B0832A', '<path d="M-5.600,4 q1.600,-1.600 1.600,-5 a4,4 0 0 1 8,0 q0,3.400 1.600,5 Z" fill="#fff"/><path d="M-1.600,6.200 a1.800,1.600 0 0 0 3.200,0" fill="none" stroke="#fff" stroke-width="1.600" stroke-linecap="round"/>');

  // a program on its server: the front of a rack, a tile and a name below it. f.state 'dead' = it is down; f.sub: a small line; f.id
  d.srv = function (x, y, w, h, name, icon, o, f) {
    f = f || {}; var m = x + w / 2, ih = h - 62, z = Math.min(58, ih - 46), dead = f.state === 'dead';
    if (k.tw2(name, 23, 650) + 40 > w) throw new Error('server too narrow: ' + name);
    return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '>' + hl(x, y, w, h, 16) + '<g transform="translate(' + x + ' ' + y + ')">' + k.rack(w, h, f.state) + '</g>' + k.known(icon, m, y + 46 + (ih - 34) / 2, z, dead ? { c: '#A9A2A2' } : 0) + d.tx(m, y + h - 27, name, 23, { a: 'middle', c: dead ? '#8E4636' : INK }) + '</g>', KP(o));
  };
  // a sheet of paper on a clip: the message. The number stands in its upper half, so that a cover can hide the lower half. f: w, h, sub (words in place of the grey lines), c: [fill, line], id
  d.slipArt = function (x, y, num, f) {
    f = f || {}; var w = f.w || 104, h = f.h || 84, c = f.c || ['#fff', '#5B7FBE'], m = x + w / 2, z = f.z || 27, L = function (yy, a) { return '<path d="M' + (x + 16) + ',' + yy + ' h' + (w - 32) * a + '" stroke="#B9C7DF" stroke-width="4.400" stroke-linecap="round"/>'; };
    return '<g class="own">' + R(x, y, w, h, 7, c[0], c[1], 2.2) + R(m - 14, y - 10, 28, 18, 5, '#8FA2BF', '#5F7393', 1.6) + (f.sub ? '' : L(y + h * .66, 1) + L(y + h * .83, .6)) + '</g>' + d.tx(m, y + h * .3 + z * .38, num, z, { a: 'middle', w: 700, c: f.nc }) + (f.sub ? d.tx(m, y + h * .76 + (f.sz || 20) * .3, f.sub, f.sz || 20, { a: 'middle', w: 600 }) : '');
  };
  d.slip = function (id, x, y, num, o, f) { f = f || {}; return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + hl(x, y, f.w || 104, f.h || 84, 7) + d.slipArt(x, y, num, f) + '</g>', KP(Object.assign({ now: [] }, o))); };
  // the cover: the lower half of a slip is behind it
  d.cover = function (x, y, o, f) { f = f || {}; var w = f.w || 104, h = f.h || 84; return part('<g class="own">' + R(x - 7, y + h * .5, w + 14, h * .5 + 8, 8, '#66758F', '#46546E', 2) + '</g><text class="onb" x="' + (x + w / 2) + '" y="' + (y + h * .5 + (h * .5 + 8) / 2 + 7) + '" text-anchor="middle" style="font-size:' + (f.z || 21) + 'px;font-weight:650;fill:#fff">hidden</text>', q0(o)); };
  // a clock that counts down from max to 0: (x, y) = its middle. In EACH go: d.down(id, max, n, mv, N, word, ms): it runs in sentence N
  d.clock = function (id, x, y, r, max, o, c) { var L = [], i; for (i = max; i >= 0; i--) L.push(i); return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + (r + 9) + '"/><g class="own"><rect x="' + (x - 6) + '" y="' + (y - r - 11) + '" width="12" height="12" rx="3" fill="#7A6CA4"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + (c || '#7A6CA4') + '" stroke-width="' + r * .15 + '"/></g>', KP(o)) + k.roll(id, x, y + r * .33, L, r * .92, Object.assign({}, o, { now: [] }), { a: 'middle' }); };
  d.down = function (id, max, n, mv, N, w, ms) { if (n !== N || !mv) { k.rollTo(id, max + 1, false, n < N ? 0 : max); return; } var u = typeof w === 'string' ? k.when(N, w, 0) : w, K = [], i; for (i = 1; i <= max; i++) K.push([u + i * ms / max, i]); k.rollTo(id, max + 1, mv, 0, K); };
  // the queue: a rail with room for slips and its name below. d.at(q, i) = the place of slip i
  d.rail = function (x, y, w, h, name, o, f) {
    f = f || {}; var c = f.bad ? ['#FAF1EE', '#C79C8C', '#A8705F'] : ['#EDF3FC', '#8DA3C4', '#5F7393'], m = x + w / 2, tw = name ? k.tw2(name, 23, 700) : 0;
    return part(hl(x, y, w, h, 16) + '<g class="own">' + R(x, y, w, h, 16, c[0], c[1], 2.2) + R(x + 14, y + 22, w - 28, 13, 6.5, c[2]) + '</g>' + (name ? (f.sqs ? k.known('sqs', m - tw / 2 - 8, y + h - 24, 34) : '') + d.tx(m + (f.sqs ? 18 : 0), y + h - 16, name, 23, { a: 'middle', w: 700 }) : ''), KP(o));
  };
  // the worker (or the function): a card with its sign and a free place below. f: state 'dead', name, icon, id
  d.worker = function (x, y, w, h, o, f) {
    f = f || {}; var dead = f.state === 'dead', nm = f.name || 'worker';
    return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '>' + hl(x, y, w, h, 14) + '<g class="own">' + R(x, y, w, h, 14, dead ? '#D9D5D6' : '#E9F4F3', dead ? '#8E8587' : '#3F7F86', 2.4) + '</g>' + k.known(f.icon || 'worker', x + 34, y + 32, 40, dead ? { c: '#8E8587' } : 0) + d.tx(x + 62, y + 40, nm, 24, { w: 700, c: dead ? '#6A5F62' : INK }) + '</g>', KP(o));
  };
  // an envelope, w wide
  d.envArt = function (x, y, w, c) { var h = w * .64; c = c || ['#fff', '#5C7FB8']; return '<g class="own">' + R(x, y, w, h, 6, c[0], c[1], 2.2) + '<path d="M' + (x + 3) + ',' + (y + 4) + ' L' + (x + w / 2) + ',' + (y + h * .56) + ' L' + (x + w - 3) + ',' + (y + 4) + '" fill="none" stroke="' + c[1] + '" stroke-width="2.200" stroke-linejoin="round"/></g>'; };
  d.env = function (id, x, y, w, o, c) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + hl(x, y, w, w * .64, 6) + d.envArt(x, y, w, c) + '</g>', q0(o)); };
  d.EOK = ['#EDF6F0', OK]; d.EBAD = ['#FBE4DC', BAD]; d.ENO = ['#F1F3F7', '#A9B4C8'];
  // the inbox of a customer
  d.inbox = function (x, y, w, h, name, o) { return part(hl(x, y, w, h, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>' + k.known('person', x + 34, y + 32, 40) + d.tx(x + 62, y + 40, name, 24, { w: 700 }), KP(o)); };
  // the list of finished orders, in a database outside the worker. rows: [[text, o], ...]
  d.list = function (x, y, w, h, o, rows, f) { f = f || {}; return part(hl(x, y, w, h, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>' + k.known('database', x + 34, y + 32, 40) + d.tx(x + 62, y + 40, f.name || 'sent', 24, { w: 700 }), KP(o)) + (rows || []).map(function (r, i) { return part(hl(x + 16, y + 62 + i * 52, w - 32, 44, 8) + '<g class="own">' + R(x + 16, y + 62 + i * 52, w - 32, 44, 8, r[2] ? r[2][0] : '#EEF3FC', r[2] ? r[2][1] : '#8DA3C4', 1.8) + '</g>' + d.tx(x + w / 2, y + 92 + i * 52, r[0], 25, { a: 'middle', w: 700 }), KP(Object.assign({ now: [] }, r[1]))); }).join(''); };
  // lines of a terminal: [[text, o, bad], ...], g apart
  d.lines = function (x, y, w, L, g) { return L.map(function (q, i) { return q ? t.cmd(x, y + i * (g || 33), w, q[0], q[1], q[2]) : ''; }).join(''); };
  // a phone with the page of the shop, plain. w x h; inner = its content
  d.phone = function (x, y, w, h, o, inner) { return part(hl(x, y, w, h, 28) + '<g class="own">' + R(x, y, w, h, 28, '#1B2333', '#A3AFC5', 2.4) + R(x + 8, y + 8, w - 16, h - 16, 21, '#FBFCFF') + R(x + w / 2 - 26, y + 15, 52, 13, 6.5, '#1B2333') + '</g>' + k.known('tea', x + 36, y + 52, 32) + d.tx(x + 59, y + 60, 'Teashop', 22, { w: 700 }) + (inner || ''), KP(o)); };
  d.man = function (look, x, y, z, o, f, tag, ty) { return part('<g' + (f && f.id ? ' id="' + f.id + '"' : '') + '>' + k.halo(x, y, 31 * z, 15 * z) + k.draw('Figure', x, y, z, Object.assign({}, look, f)) + '</g>', KP(o)) + (tag ? part(k.label(x, ty || y + 34, tag), q0(o)) : ''); };
  d.ING = { who: 'cu11' };
  d.parcel = function (x, y, w, c) { var h = w * .72; c = c || ['#E6D3B8', '#A98A62']; return '<g class="own">' + R(x, y, w, h, 6, c[0], c[1], 2.2) + '<path d="M' + (x + w * .42) + ',' + y + ' v' + h + ' M' + (x + w * .58) + ',' + y + ' v' + h + '" stroke="' + c[1] + '" stroke-width="1.800" stroke-opacity=".7"/></g>' + k.known('tea', x + w * .5, y + h * .5, w * .34); };
  // a badge of a state: a number or a word on a coloured tile
  d.pill = function (x, y, s, kind, o, z) { z = z || 23; var w = k.tw2(s, z, 650) + 36, c = kind === 'bad' ? d.RED : kind === 'ok' ? d.GOOD : kind === 'yel' ? d.YEL : ['#E6EEFB', '#4F7DC4']; return part(hl(x - w / 2, y - 22, w, 44, 22) + '<g class="own">' + R(x - w / 2, y - 22, w, 44, 22, c[0], c[1], 2) + '</g>' + d.tx(x, y + z * .35, s, z, { a: 'middle' }), KP(Object.assign({ now: [] }, o))); };
  d.glass = function (x, y, z, o) { return part('<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><circle r="25" fill="#FBF4E2" stroke="#C39A3F" stroke-width="2.200"/><path d="M-10,-14 H10 M-10,14 H10 M-8,-13 q0,8 7,13 q-7,5 -7,13 M8,-13 q0,8 -7,13 q7,5 7,13" fill="none" stroke="#7C5A17" stroke-width="2.600" stroke-linecap="round"/><path d="M-5,12 h10 l-5,-6 Z M-5,-7 h10 l-5,6 Z" fill="#C39A3F"/></g>', q0(o)); };

  // the way of the work in one row, below a terminal: order page, queue, worker, inbox. d.X = the places [x, w]
  d.X = { page: [96, 190], rail: [330, 300], work: [686, 200], box: [940, 244] };
  // the place of a slip on the rail, in the hand of the worker, of envelope i in the inbox, for a row at Y
  d.P = function (Y) { return { rail: [428, Y + 38], work: [734, Y + 74], env: function (i) { return [964 + i * 102, Y + 74]; } }; };
  d.go = function (Y, a, b, o, c, yy) { var x = { page: [286, 330], rail: [630, 686], work: [886, 940] }[a]; return t.ar('M' + (x[0] + 6) + ',' + (Y + (yy || 90)) + ' H' + (x[1] - 18), [x[1] - 6, Y + (yy || 90)], d.q(o), c || k.NAVY, { w: 4 }); };

  // ---- the restaurant (6, 7): the kitchen along the back wall, the counter with the rail, the tables in front
  var P = PRO, K = P.K, Q = P.Q, box = P.box, F = 1.95, RX = 806, RY = 440, STEEL = { t: '#DDE2EB', l: '#C3CBD9', r: '#A3AEC2' }, WH = { t: '#F6F3EE', l: '#F4F1EB', r: '#DDD8CF' };
  K.D80Room = function (x, y) {
    var g = P.view ? '' : '', s; g = P.door(-112, 14, 30, 86, '#748D72', { k: 2 }) + P.r(-64, 20, 58, 3, '#C0AD95', { s: 1 }) + [-60, -48, -36, -24, -14].map(function (u, j) { return P.r(u, 10, 7, 10, ['#C9D3E6', '#E3C6BD', '#C6DAD8', '#D9CDE4', '#EFE3CF'][j], { s: 1, w: .6, rx: 1.4 }); }).join('') + '<path d="M44,4 h22 v14 l12,14 h-46 l12,-14 Z" fill="#C3CBD9" stroke="#8792A8" stroke-width=".8"/>';
    s = P.room(x, y, 130, 84, 86, P.T.teal, g, P.r(-52, 18, 60, 36, '#D6E2F0', { s: 1, rx: 1 }) + '<path d="M-22,18 v36" stroke="#F7F5F1" stroke-width="2.200"/>', null);
    s += box(x, y, -70, 28, 62, 82, 0, 30, WH) + box(x, y, -71, 29, 60, 82, 30, 32.6, STEEL) + box(x, y, 32, 80, 58, 82, 0, 33, STEEL) + '<g transform="' + P.onU(x, y, 58, 33) + '">' + P.r(38, 9, 36, 17, '#5A6884', { s: 1, rx: 1.4 }) + '</g>';
    var p = Q(x, y, 56, 69, 33.4); s += '<path d="M' + (p[0] - 11) + ',' + (p[1] - 13) + ' v11 q11,7 22,0 v-11 Z" fill="#C48C7D"/><ellipse cx="' + p[0] + '" cy="' + (p[1] - 13) + '" rx="11" ry="4.400" fill="#E3C6BD"/>';
    return s;
  };
  K.D80Pass = function (x, y) { var s = P.shadow(x, y, -72, 62, 8, 26) + box(x, y, -72, 62, 10, 24, 0, 29, WH) + box(x, y, -74, 64, 8, 26, 29, 32, P.OAK); s += box(x, y, -71, -69, 16, 18, 32, 66, STEEL, { f: 0 }) + box(x, y, 59, 61, 16, 18, 32, 66, STEEL, { f: 0 }) + box(x, y, -73, 63, 15.4, 18.6, 65, 69, { t: '#8DA3C4', l: '#6E86AB', r: '#566D90' }, { f: 0 }); return s; };
  var at = function (u, v, z) { var p = Q(0, 0, u, v, z || 0); return [RX + F * p[0], RY + F * p[1]]; };
  var G = [{ who: 0, top: '#5E86B0', topD: '#46698F', hair: '#8C9099', cut: 'short', glasses: 1 }, { who: 1, top: '#8E78A8', topD: '#745F8E', hair: '#8A4B2E', long: 1 }, { who: 2, top: '#A9744F', topD: '#8C5D3D', hair: '#3B2A20', cut: 'crop' }], TB = [[-64, -44], [16, -44], [96, -44]];
  d.rest = { at: at, F: F, TB: TB,
    room: function (o) { return part(k.draw('D80Room', RX, RY, F), q0(o)); }, pass: function (o) { return part(k.draw('D80Pass', RX, RY, F), q0(o)); },
    guest: function (i, o) { var g = at(TB[i][0] - 40, TB[i][1] + 4), b = at(TB[i][0], TB[i][1]); return part(k.draw('Seated', g[0], g[1], F * .92, { who: G[i] }) + k.draw('CafeTable', b[0], b[1], F * .95, { r: 15 }), q0(o)); },
    num: function (i, n, o) { var b = at(TB[i][0], TB[i][1], 26); return part('<g class="own"><circle cx="' + (b[0] + 12) + '" cy="' + (b[1] + 34) + '" r="17" fill="#1F3A78"/></g><text class="onb" x="' + (b[0] + 12) + '" y="' + (b[1] + 42) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">' + n + '</text>', q0(o)); },
    dish: function (i, what, o) { var b = at(TB[i][0], TB[i][1], 27); return part(k.draw('Dish', b[0] - 6, b[1] - 4, F * .95, { dish: what, steam: 1 }), q0(o)); },
    // a place on the rail for a slip of 50 x 56
    hook: function (u) { var p = at(u, 17, 65); return [p[0] - 25, p[1] + 4]; },
    note: function (id, x, y, n, o, c) { return part('<g id="' + id + '">' + hl(x, y, 50, 56, 5) + '<g class="own">' + R(x, y, 50, 56, 5, c ? c[0] : '#fff', c ? c[1] : '#5B7FBE', 2.2) + R(x + 17, y - 8, 16, 14, 4, '#8FA2BF', '#5F7393', 1.4) + '</g>' + d.tx(x + 25, y + 40, n, 30, { a: 'middle', w: 750 }) + '</g>', q0(o)); },
    face: function (x, y, r, c, o) { return part(I.clock(x, y, r, c), q0(o)); }
  };
})();
// the prompt of zsh that waits, so that a terminal never stands empty: k.idle(x, y, w, o), (x, y) as in t.cmd
KIT.idle = function (x, y, w, o) { return KIT.work.cmd(x, y, w, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + KIT.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', Object.assign({ now: [] }, o)); };
