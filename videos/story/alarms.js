/* The world of the alarms, first made for d69 "300 alarms, one incident"; d71 and d70 use the same cards, frames and counters. All stand in k.al (here A).
   It needs lib.js and watch.js. (x, y) = the upper left corner. o = the options of part(): on, off, wait, now. mv = the second value that the engine gives to go[n]; at, ms = times in ms, from k.when(n, '@word', 0).
   A thing with an id moves, so it needs its line in EVERY go[n] of its step (A.ev makes them), also with mv false, or a still shows it at a wrong place.

     A.ev(n, f)                       the go of a step with n sentences: f(sentence, mv) runs for each one, from 0
     A.D(x, y, w, head, second, on, word, kind, more)      a card with two lines, 94 high. kind: '' blue, 'good', 'bad', 'split' (yellow), 'grey'. more: { off, w2: the word of the second line, now, icon: a name of k.known }
     A.TEN, A.C                       the ten alarms [time, text, cause] and the colour of each cause (box blue, certificate violet, bank teal). The colour is the TRUE cause: only the viewer sees it, never the script

   The cards
     A.card(id, i, x, y, o, f)        one alarm of A.TEN (i = 0 to 9) as a card, A.W x A.H = 496 x 40: its time and its text. f.edge: the options of its coloured edge (without it: no colour), f.w: another width, f.a: another alarm [time, text, cause]
     A.column(id, x, y, o, f)         all ten under each other, one each A.P = 44. o and f.edge can be a function of i. Their ids are id + 0 to id + 9
     A.move(id, mv, from, to, at, gap, ms)      the ten cards go from one set of places to another one: from, to = ten [dx, dy] against the place where they are drawn (A.zero = all at home). gap: ms between two cards
     A.cause(x, y, i, o, w)           the cause of alarm i as a small word on its colour, 40 high

   The groups
     A.frame(x, y, w, h, name, o, kind, right)   the frame of a group with its name on top (36 high); draw it BEFORE the cards. kind as in A.D. right: words at the right end of the head
     A.pill(x, y, word, kind, o, a)   a small round label, 34 high: kind 'bad' for hidden, 'split' for split. a = 'end': x is its right edge
     A.score(x, y, w, [hidden, split, right], [o, o, o])      the three numbers of the check as three tiles, 96 high: red, yellow, green. A number of 0 is grey (hidden 0 is green)

   The full night: the same picture with 300 small pieces, one for each alarm, in the order of the time (15 in a row, 20 rows, 330 x 440)
     A.night(id, x, y, o, f)          the pieces. f.show: the options of the colours of the true causes (without it all have the same blue)
     A.nightTo(id, mv, from, to, at)  the 28 alarms that the rule takes out of the large group go to their places at the right. States: 'time' (one group), 'place', 'half' (limit 0.5), 'six' (limit 0.6)
     A.cell(x, y, n)                  the upper left corner of the piece n (0 to 299); the network box is number 186, so the alarm 187
     A.zone(x, y, state, o)           the frames and names around the pieces for a state. Draw it before A.night

   Other things
     A.rack(x, y, w, h, o, f)         a tall cupboard with 24 servers and a place for the network box on top. f: { name, cables: options, names: options }.  A.nbox goes on it: A.boxAt(x, y, w) = [x, y, w] of its place
     A.nbox(x, y, w, h, state, o, name)          the network box: 'ok' | 'dead' | 'new'
     A.bells(x, y, cols, n, pitch, colour, o)    many small bells
     A.words(id, x, y, one, two, f)   two texts, word under word, with the equal ones joined; A.scale(id, x, y, w, o) the scale from 0 to 1 for the likeness, A.needle(x, y, w, value, name, c, o) a value on it, A.limit(id, x, y, w, value, o) the limit, A.limitTo(id, w, mv, from, to, at) */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, W = k.watch, A = k.al = {}, E = 'cubic-bezier(.45,0,.2,1)', r2 = function (v) { return Math.round(v * 100) / 100; };
  var KIND = { '': '#8DA3C4', blue: '#4F7FCB', good: '#7FA487', bad: '#C07F6E', split: '#D3A640', grey: '#AEB8CB' };
  A.C = { box: '#3F74C4', certificate: '#7A5FB4', bank: '#2F8487' }; A.W = 496; A.H = 40; A.P = 44;
  A.TEN = [['01:40:02', 'web-17 does not answer', 'box'], ['01:40:05', 'web-21 does not answer', 'box'], ['01:40:45', 'page check: /cart does not answer', 'box'], ['01:40:55', 'web-17: disk report is missing', 'box'], ['01:41:20', 'mail-1: certificate is too old', 'certificate'],
    ['01:41:30', 'page check: /search does not answer', 'box'], ['01:41:50', 'web-30: shop program does not answer', 'box'], ['01:42:05', 'payment check: bank does not answer', 'bank'], ['01:42:10', 'mail-2: certificate is too old', 'certificate'], ['01:42:32', 'network box rack-7 does not answer', 'box']];
  A.zero = A.TEN.map(function () { return [0, 0]; });
  var each = function (v, i) { return typeof v === 'function' ? v(i) : v; }, hl = function (x, y, w, h, r, bad) { return '<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r || 14) + '"/>'; };
  A.hl = hl;
  A.ev = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  A.D = function (x, y, w, a, b, on, word, kind, m) { m = m || {}; var o = { on: on, wait: word || 0, now: m.now || [word ? on + word : on] }, o2 = { on: on, wait: m.w2 || word || 0, now: [] }; if (m.off) o.off = o2.off = m.off; return m.icon ? k.duoI(m.icon, x, y, w, a, b, o, 0, o2) : k.duo(x, y, w, a, b, o, KIND[kind || ''], 0, o2); };

  // ---- the cards
  A.card = function (id, i, x, y, o, f) { f = f || {}; var q = f.a || A.TEN[i], w = f.w || A.W, h = A.H; if (k.tw2(q[1], 20, 600) + 128 > w) throw new Error('alarm card too narrow: ' + q[1]);
    return '<g id="' + id + '">' + part(hl(x, y, w, h, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9"/><text x="' + (x + 20) + '" y="' + (y + 27.4) + '" style="font-size:20px;fill:#52627F;font-variant-numeric:tabular-nums">' + q[0] + '</text><text x="' + (x + 117) + '" y="' + (y + 27.4) + '" style="font-size:20px;font-weight:600">' + q[1] + '</text>', KP(o))
      + (f.edge ? part('<rect class="own" x="' + (x + 6) + '" y="' + (y + 7) + '" width="8" height="' + (h - 14) + '" rx="4" fill="' + A.C[q[2]] + '"/>', KP(Object.assign({ now: [] }, f.edge))) : '') + '</g>'; };
  A.column = function (id, x, y, o, f) { f = f || {}; return A.TEN.map(function (_, i) { return A.card(id + i, i, x, y + i * A.P, each(o, i), { edge: each(f.edge, i), w: f.w }); }).join(''); };
  A.move = function (id, mv, from, to, at, gap, ms) { A.TEN.forEach(function (_, i) { var a = (at || 0) + i * (gap || 0); k.fly(id + i, mv, mv ? [[0, from[i], 1], [a, from[i], 1, E], [a + (ms || 700), to[i], 1]] : [[0, to[i], 1]]); }); };
  A.cause = function (x, y, i, o, w) { w = w || 150; var c = A.TEN[i][2]; return part(hl(x, y, w, A.H, 14) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + A.H + '" rx="10" fill="' + A.C[c] + '" fill-opacity=".14" stroke="' + A.C[c] + '" stroke-width="1.6"/></g>' + '<text x="' + (x + w / 2) + '" y="' + (y + 27.6) + '" text-anchor="middle" style="font-size:21px;font-weight:650">' + c + '</text>', KP(o)); };

  // ---- the groups
  var FR = { '': ['#F1F6FD', '#7F9FD3'], good: ['#EAF5EE', '#5F9E78'], bad: ['#FBEDE8', '#C07F6E'], split: ['#FCF6E5', '#D3A640'], grey: ['#F5F7FA', '#AEB8CB'] };
  A.frame = function (x, y, w, h, name, o, kind, right) { var q = FR[kind || '']; return part(hl(x, y, w, h, 20) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="15" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="2.4"/></g>' + (name ? text(x + 16, y + 26, name, { s: 'font-size:21px;font-weight:650' }) : '') + (right ? text(x + w - 16, y + 26, right, { a: 'end', s: 'font-size:20px;font-weight:500' }) : ''), KP(o)); };
  A.pill = function (x, y, s, kind, o, a) { var w = k.tw2(s, 20, 650) + 28, c = kind === 'bad' ? ['#B4553F', '#fff'] : kind === 'split' ? ['#EBC45E', '#4A3608'] : kind === 'good' ? ['#3F8F5F', '#fff'] : ['#DCE5F4', '#1F2A44']; if (a === 'end') x -= w; if (a === 'middle') x -= w / 2; return part('<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="34" rx="17" fill="' + c[0] + '"/><text x="' + (x + w / 2) + '" y="' + (y + 24) + '" text-anchor="middle" style="font-size:20px;font-weight:650;fill:' + c[1] + '">' + s + '</text></g>', KP(Object.assign({ now: [] }, o))); };
  A.score = function (x, y, w, v, os) { var g = 14, z = (w - 2 * g) / 3; return [['hidden', '#F8E3DC', '#C98F80', '#8E3A26'], ['split', '#FAEFCF', '#D3A640', '#6B4E0E'], ['right', '#E1F0E6', '#8CBF9F', '#1F5B3E']].map(function (q, i) { if (!os[i]) return ''; var X = x + i * (z + g), c = v[i] ? q : i ? [0, '#F3F5F9', '#B7C3D6', '#1F2A44'] : [0, '#E1F0E6', '#8CBF9F', '#1F5B3E'];
      return part(hl(X, y, z, 96, 18) + '<g class="own"><rect x="' + X + '" y="' + y + '" width="' + z + '" height="96" rx="14" fill="' + c[1] + '" stroke="' + c[2] + '" stroke-width="1.8"/><text x="' + (X + z / 2) + '" y="' + (y + 50) + '" text-anchor="middle" style="font-size:42px;font-weight:700;fill:' + c[3] + '">' + v[i] + '</text><text x="' + (X + z / 2) + '" y="' + (y + 81) + '" text-anchor="middle" style="font-size:22px;font-weight:600;fill:' + c[3] + '">' + q[0] + '</text></g>', KP(os[i])); }).join(''); };

  // ---- the full night. The numbers are the true places of the alarms in labs/alarm-storm/alarms.csv
  var CERT = [97, 163, 180, 193, 209, 225], PAGE = [39, 61, 62, 72, 89, 96, 107, 117, 130, 141, 152, 166, 175, 190, 207, 214, 232, 244, 257, 279], ORD = 202, BANK = 158, OUT = [], Z = 17, G = 22, ZX = 366;
  CERT.forEach(function (n, i) { OUT.push([n, 'c', i]); }); PAGE.forEach(function (n, i) { OUT.push([n, 'p', i]); }); OUT.push([BANK, 'b', 0], [ORD, 'o', 0]);
  A.OUT = OUT; A.cell = function (x, y, n) { return [x + n % 15 * G, y + Math.floor(n / 15) * G]; };
  var PL = function (q, st) { var i = q[2]; if (st === 'time') return A.cell(0, 0, q[0]);
    if (q[1] === 'c') return [ZX + i % 6 * G, 34];
    if (q[1] === 'b') return st === 'half' ? [ZX + 20 % 6 * G, 160 + 3 * G] : [ZX, st === 'place' ? 372 : 324];
    if (q[1] === 'o') return [ZX, st === 'place' ? 430 : 400];
    return st === 'place' ? [ZX + i % 5 * 31, 134 + Math.floor(i / 5) * 40 + 12] : [ZX + i % 6 * G, 160 + Math.floor(i / 6) * G]; };
  A.pc = function (x, y, c, a) { return '<rect x="' + r2(x) + '" y="' + r2(y) + '" width="' + Z + '" height="' + Z + '" rx="4" fill="' + c + '"' + (a ? ' fill-opacity="' + a + '"' : '') + '/>'; };
  A.night = function (id, x, y, o, f) { f = f || {}; var s = '', i, out = {}; OUT.forEach(function (q) { out[q[0]] = 1; }); for (i = 0; i < 300; i++) if (!out[i]) { var c = A.cell(x, y, i); s += A.pc(c[0], c[1], '#8FB0E2'); }
    s = part('<g class="own">' + s + '</g>', KP(Object.assign({ now: [] }, o)));
    return s + OUT.map(function (q, n) { var cc = q[1] === 'c' ? A.C.certificate : q[1] === 'b' ? A.C.bank : 0; return '<g id="' + id + n + '">' + part('<g class="own">' + A.pc(x, y, '#8FB0E2') + '</g>', KP(Object.assign({ now: [] }, o))) + (cc && f.show ? part('<g class="own">' + A.pc(x, y, cc) + '</g>', KP(Object.assign({ now: [] }, f.show))) : '') + '</g>'; }).join(''); };
  A.nightTo = function (id, mv, from, to, at) { OUT.forEach(function (q, n) { var a = PL(q, from), b = PL(q, to), u = (at || 0) + n * 24; k.fly(id + n, mv, mv ? [[0, a, 1], [u, a, 1, E], [u + 800, b, 1]] : [[0, b, 1]]); }); };
  A.zone = function (x, y, st, o) { var s = A.frame(x - 12, y - 44, 351, 494, st === 'time' ? 'web-17 does not answer' : 'network box rack-7', o, '', st === 'time' ? '300' : '272'), h = function (yy, w, a) { return part(text(x + ZX - 10, y + yy, a, { s: 'font-size:20px;font-weight:600' }), KP(Object.assign({ now: [] }, w))); }; if (st === 'time') return s; var F = function (yy, hh, name, kind) { return A.frame(x + ZX - 14, y + yy, 174, hh, name, Object.assign({}, o, { now: [] }), kind).replace('font-size:21px', 'font-size:20px'); };
    s += F(-10, 76, 'mail: 6');
    if (st === 'place') return s + h(116, o, '20 pages, alone') + h(362, o, 'bank: 1') + h(420, o, 'orders: 1');
    s += F(112, 148, st === 'half' ? 'pages: 21' : 'pages: 20'); return s + (st === 'half' ? '' : h(314, o, 'bank: 1')) + h(390, o, 'orders: 1'); };

  // ---- the machines
  var NB = { ok: ['#E8F0FB', '#4F7FCB', '#38B26A', '#1F2A44'], dead: ['#F3D6CD', '#B4553F', '#B4553F', '#8E3A26'], 'new': ['#DDF0E4', '#3F8F5F', '#38B26A', '#1F5B3E'] };
  A.nbox = function (x, y, w, h, st, o, name) { var c = NB[st], i, s = '', n = Math.max(2, Math.floor((w - 60) / 24)), tw = name ? k.tw2(name, 20, 650) + 22 : 0; n = Math.max(2, Math.floor((w - 50 - tw) / 22)); for (i = 0; i < n; i++) s += '<rect x="' + (x + 12 + tw + i * 22) + '" y="' + (y + h / 2 - 7) + '" width="15" height="14" rx="3" fill="#33415F"/>';
    return part(hl(x, y, w, h, 13, st === 'dead') + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.8"/>' + s + '<circle cx="' + (x + w - 18) + '" cy="' + (y + h / 2) + '" r="6" fill="' + c[2] + '"/>' + (name ? '<text x="' + (x + 12) + '" y="' + (y + h / 2 + 7) + '" style="font-size:20px;font-weight:650;fill:' + c[3] + '">' + name + '</text>' : '') + '</g>', KP(o)); };
  A.boxAt = function (x, y, w) { return [x + 14, y + 44, w - 28]; };
  A.rack = function (x, y, w, h, o, f) { f = f || {}; var n = 24, y0 = y + 92, p = (h - 92 - 14) / n, i, s = '', c = '', sx = x + 14, sw = w - 28 - 34, cx = x + w - 22;
    for (i = 0; i < n; i++) { var yy = y0 + i * p; s += '<rect x="' + sx + '" y="' + r2(yy) + '" width="' + sw + '" height="' + r2(p - 3) + '" rx="3" fill="#DCE4F0" stroke="#8896AE" stroke-width="1"/><path d="M' + (sx + 10) + ',' + r2(yy + p / 2 - 1.5) + ' h' + (sw * .5) + '" stroke="#8896AE" stroke-width="' + r2(p * .3) + '" stroke-dasharray="14 5"/><circle cx="' + (sx + sw - 12) + '" cy="' + r2(yy + p / 2 - 1.5) + '" r="' + r2(p * .2 + .6) + '" fill="#38B26A"/>'; c += 'M' + (sx + sw) + ',' + r2(yy + p / 2 - 1.5) + ' H' + (cx - 6) + ' q6,0 6,-6 V' + (y + 82) + ' '; }
    return part(hl(x, y, w, h, 20) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13" fill="#EEF2F8" stroke="#5F6F8C" stroke-width="3"/><path d="M' + (x + 2) + ',' + (y + 38) + ' V' + (y + 12) + ' q0,-10 10,-10 H' + (x + w - 12) + ' q10,0 10,10 V' + (y + 38) + ' Z" fill="#5F6F8C"/><text x="' + (x + w / 2) + '" y="' + (y + 28) + '" text-anchor="middle" style="font-size:22px;font-weight:650;fill:#fff">' + (f.name || 'rack-7') + '</text>' + s + '</g>', KP(o)) + (f.cables ? part('<path class="own" d="' + c + '" fill="none" stroke="#4F7FCB" stroke-width="1.5"/>', KP(Object.assign({ now: [] }, f.cables))) : ''); };
  A.bells = function (x, y, cols, n, p, c, o) { var s = '', i; for (i = 0; i < n; i++) s += W.bellD(x + (i % cols + .5) * p, y + (Math.floor(i / cols) + .5) * p, p * .8, c); return part('<g class="own">' + s + '</g>', KP(Object.assign({ now: [] }, o))); };

  // ---- the likeness of two texts. f: { one, two: options of the two rows, join: options, all: options of the row with all different words, same: [index, ...] }. It gives { s, w }
  A.words = function (id, x, y, one, two, f) { var s = '', X = x, z = 28, H = 62, gap = 16, all = [], ax = x; one.forEach(function (a, i) { var b = two[i], w = Math.max(k.tw2(a, z, 600), k.tw2(b, z, 600)) + 34, eq = a === b, chip = function (yy, q, o) { return part(hl(X, yy, w, H, 15) + '<g class="own"><rect x="' + X + '" y="' + yy + '" width="' + w + '" height="' + H + '" rx="11" fill="#fff" stroke="#A9B9D6" stroke-width="1.8"/></g><text x="' + (X + w / 2) + '" y="' + (yy + 41) + '" text-anchor="middle" style="font-size:' + z + 'px;font-weight:600">' + q + '</text>', KP(o)); };
      s += chip(y, a, f.one) + chip(y + 128, b, f.two); if (eq) { var j = f.same.indexOf(i), o = f.join(j); s += part('<g class="own"><rect x="' + X + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="11" fill="#4F7FCB" fill-opacity=".2" stroke="#3F74C4" stroke-width="2.6"/><rect x="' + X + '" y="' + (y + 128) + '" width="' + w + '" height="' + H + '" rx="11" fill="#4F7FCB" fill-opacity=".2" stroke="#3F74C4" stroke-width="2.6"/><path d="M' + (X + w / 2) + ',' + (y + H + 3) + ' V' + (y + 125) + '" stroke="#3F74C4" stroke-width="4" stroke-linecap="round"/></g>', KP(Object.assign({ now: [] }, o))); }
      all.push([a, eq]); if (!eq) all.push([b, 0]); X += w + gap; });
    z = 23; all.forEach(function (q, i) { var w = k.tw2(q[0], z, 600) + 26; s += part('<g class="own"><rect x="' + ax + '" y="' + (y + 246) + '" width="' + w + '" height="50" rx="11" fill="' + (q[1] ? '#D3E0F6' : '#fff') + '" stroke="' + (q[1] ? '#3F74C4' : '#A9B9D6') + '" stroke-width="1.8"/></g><text x="' + (ax + w / 2) + '" y="' + (y + 279) + '" text-anchor="middle" style="font-size:' + z + 'px;font-weight:600">' + q[0] + '</text>', KP(Object.assign({ now: [] }, f.all(i)))); ax += w + 10; });
    return { s: s, w: X - gap - x, aw: ax - 10 - x }; };
  A.scale = function (id, x, y, w, o) { var s = '', i; for (i = 0; i <= 10; i++) s += '<path d="M' + (x + w * i / 10) + ',' + (y + 14) + ' v' + (i % 5 ? 8 : 14) + '" stroke="#5F6F8C" stroke-width="2"/>'; return part(hl(x - 8, y - 6, w + 16, 34, 15) + '<g class="own"><rect x="' + x + '" y="' + (y - 6) + '" width="' + w + '" height="18" rx="9" fill="#D6E0F0"/>' + s + '</g>' + [[0, '0'], [.5, '0.5'], [1, '1']].map(function (q) { return text(x + w * q[0], y + 52, q[1], { a: 'middle', s: 'font-size:21px;font-weight:600' }); }).join(''), KP(o)); };
  A.needle = function (x, y, w, v, name, c, o) { var X = x + w * v; return part('<g class="own"><path d="M' + X + ',' + (y - 10) + ' l-10,-16 h20 z" fill="' + c + '"/><circle cx="' + X + '" cy="' + (y + 3) + '" r="8" fill="' + c + '" stroke="#fff" stroke-width="2.5"/></g>' + text(X, y - 36, name, { a: 'middle', s: 'font-size:23px;font-weight:650' }), KP(o)); };
  A.limit = function (id, x, y, w, v, o) { var X = x + w * v; return '<g id="' + id + '">' + part('<g class="own"><path d="M' + X + ',' + (y - 24) + ' V' + (y + 30) + ' M' + X + ',' + (y + 57) + ' v6" stroke="#1F3A78" stroke-width="5" stroke-linecap="round"/><rect x="' + (X - 42) + '" y="' + (y + 62) + '" width="84" height="34" rx="17" fill="#1F3A78"/><text x="' + X + '" y="' + (y + 86) + '" text-anchor="middle" style="font-size:21px;font-weight:650;fill:#fff">limit</text></g>', KP(o)) + '</g>'; };
  A.limitTo = function (id, w, mv, from, to, at) { var a = [w * from, 0], b = [w * to, 0]; k.fly(id, mv, mv ? [[0, a, 1], [at, a, 1, E], [at + 800, b, 1]] : [[0, b, 1]]); };
})();
