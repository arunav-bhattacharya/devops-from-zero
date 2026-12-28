/* The map of a shop that somebody watches: for d61 "one problem, one cause" and d62 (the same company, Ticketline). Copy it, or load it as a shared file. It needs known.js, brands.js, lib.js. All of it is k.wm (here W).
   Our own drawing of the idea, and never a screen of Dynatrace: write k.note(..., 'Example') beside a card or a list.
   id = a name that stands one time in the film. o = the options of part(): on, off, wait, now. mv = the second value of go[n]; times in ms, from k.when(n, '@word', 0).

   THE MAP. Four parts one below the other (web, checkout, payments, orders-db) and mail beside the payments. An arrow is a call.
     G = W.geo(x, y, f)                      the places: G.web = [x, y, w, h], also G.checkout, G.payments, G['orders-db'], G.mail; G.W, G.H = the full size. f: { w: 236, h: 74, g: 50 (height of an arrow), dx: 56 (space to mail), fs: 24 }
     W.map(id, G, f)                         draws it. f.o = the options of all parts; f.at = { web: o, ... } own options of one part; f.lines = the options of all arrows, or { 'web>checkout': o, ... }; 0 = no arrow; f.skip = ['orders-db']: this part is not there
     W.state(id, part, mv, start, [[ms, state], ...])     in EVERY go[n]: the state of one part. With mv false the last one stands there. The states:
                                             'good' white | 'slow' pale clay with a clock (it waits) | 'sick' clay with a cross | 'cause' the full strong clay: the part where the fault begins | 'fine' green with a tick | 'grey' dashed: nobody watches it
     W.states(id, mv, start, changes)        the same for all five: start = 'good' or { web: 'slow', ... } (the others are good); changes = { web: [[ms, 'slow']], ... }
     W.path(G, 'mail', 'orders-db')          the line of this call as a path: for k.along (a request that goes there)
     W.count(G, part, 12, o)                 the number of its alarms, as a bell and a number at the upper right corner        W.time(G, part, '19:52', o)    a clock time beside the part (left; for mail at the right)
   THE WAY TO THE CAUSE
     W.ring(id, G, o, c)                     a blue ring around one part     W.walk(id, G, mv, start, [[ms, part], ...])     it goes from part to part, in EVERY go[n]. start = a part, or 0: it is not there yet
     W.cause(G, part, o, words)              the label "Probable cause" below the part, or at its left with side = 1
     W.frame(x, y, w, h, words, o)           a blue frame around the parts of one problem, with its name on the upper edge
   MANY ALARMS, ONE PROBLEM
     W.alarms(id, x, y, cols, o)             the 34 alarms as small cards, 62 x 46 with 8 between. W.gather(id, mv, at, [X, Y], done)    in EVERY go[n]: they slide into the point X, Y; done = they are gone already
     W.bars(x, y, w, rows, o)                one row for each part with one small square for each alarm: rows = [['web', 12, o], ...], 58 for each row
     W.card(x, y, w, head, rows, o)          the problem card: head = its number and title; rows = [['Probable cause', 'orders-db', o, 'bad' | 'ok' | ''], ...], 62 for each and 70 for the head. It gives { s, h } */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, W = k.wm = {}, INK = '#1F2A44', BAD = '#B4553F', OK = '#3F8F5F', BLUE = '#2F74DA', E = 'cubic-bezier(.45,0,.2,1)';
  var sign = function (s) { return '<g transform="scale(.64) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' + s + '</g>'; };
  k.known.add('tl-checkout', 'Checkout', '#5C7FA8', sign('<circle cx="8.500" cy="20.500" r="1.300" fill="#fff"/><circle cx="18" cy="20.500" r="1.300" fill="#fff"/><path d="M2 3h2.600l2.700 12.200a1.800 1.800 0 0 0 1.800 1.400h8.700a1.800 1.800 0 0 0 1.800-1.400L21.200 7H5.600"/>'));
  k.known.add('tl-payments', 'Payments', '#7A5FB4', sign('<rect x="2" y="5" width="20" height="14" rx="2.500"/><path d="M2 10h20M6 15h4"/>'));
  k.known.add('tl-mail', 'Mail', '#8C5F78', sign('<rect x="2.500" y="4.500" width="19" height="15" rx="2.500"/><path d="M3 7l9 6 9-6"/>'));
  k.known.add('tl-ticket', 'Ticketline', '#2F7F8C', sign('<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><path d="M13 5v2M13 17v2M13 11v2"/>'));
  W.SIGN = { web: 'browser', checkout: 'tl-checkout', payments: 'tl-payments', mail: 'tl-mail', 'orders-db': 'postgres' }; W.ALL = ['web', 'checkout', 'payments', 'mail', 'orders-db']; W.N = { web: 12, checkout: 9, payments: 8, mail: 4, 'orders-db': 1 };
  W.CALLS = [['web', 'checkout'], ['checkout', 'payments'], ['payments', 'orders-db'], ['mail', 'orders-db']];
  var ST = { good: ['#FFFFFF', '#8DA3C4', INK, 1.6], slow: ['#FBF1EC', '#D09A88', '#8E4636', 2.2], sick: ['#F8E3DC', BAD, '#8E3A26', 2.6], cause: [BAD, '#7E2F1D', '#FFFFFF', 2.6], fine: ['#E6F4EA', OK, '#1F5B3E', 2.4], grey: ['#F3F5F9', '#9AA7BE', '#5B6780', 2] };
  W.STATES = Object.keys(ST);

  W.geo = function (x, y, f) {
    f = Object.assign({ w: 236, h: 74, g: 50, dx: 56, fs: 24 }, f); var r = { w: f.w, h: f.h, g: f.g, fs: f.fs, x: x, y: y }, p = f.h + f.g;
    ['web', 'checkout', 'payments', 'orders-db'].forEach(function (n, i) { r[n] = [x, y + i * p, f.w, f.h]; }); r.mail = [x + f.w + f.dx, y + 2 * p, f.mw || f.w, f.h]; r.W = f.w + f.dx + (f.mw || f.w); r.H = 3 * p + f.h; return r;
  };
  var box = function (q, n, st, fs) {
    var s = ST[st], x = q[0], y = q[1], w = q[2], h = q[3], z = h * .58, cx = x + w - h * .36, cy = y + h / 2, m = '', r = h * .17;
    if (st === 'slow') m = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + BAD + '" stroke-width="2.600"/><path d="M' + cx + ',' + (cy - r * .58) + ' V' + cy + ' l' + r * .42 + ',' + r * .26 + '" fill="none" stroke="' + BAD + '" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>';
    if (st === 'sick') m = k.xmark(cx, cy); if (st === 'fine') m = k.tick(cx, cy);
    if (st === 'cause') m = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff"/><path d="M' + (cx - r * .42) + ',' + (cy - r * .42) + ' l' + r * .84 + ',' + r * .84 + ' m0,' + -r * .84 + ' l' + -r * .84 + ',' + r * .84 + '" stroke="' + BAD + '" stroke-width="2.800" stroke-linecap="round"/>';
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + h * .2 + '" fill="' + s[0] + '" stroke="' + s[1] + '" stroke-width="' + s[3] + '"' + (st === 'grey' ? ' stroke-dasharray="8 6"' : '') + '/>' + k.known(W.SIGN[n] || n, x + h * .5, cy, z, st === 'grey' ? { state: 'off' } : 0)
      + '<text x="' + (x + h * .92) + '" y="' + (cy + fs * .35) + '" style="font-size:' + fs + 'px;font-weight:650;fill:' + s[2] + '">' + n + '</text>' + m;
  };
  W.node = function (id, q, n, o, fs, first) { return part('<rect class="hl" x="' + (q[0] - 7) + '" y="' + (q[1] - 7) + '" width="' + (q[2] + 14) + '" height="' + (q[3] + 14) + '" rx="' + (q[3] * .2 + 7) + '"/><g class="own">' + W.STATES.map(function (st) { return '<g id="' + id + n + '-' + st + '" opacity="' + (st === (first || 'good') ? 1 : 0) + '">' + box(q, n, st, fs || 24) + '</g>'; }).join('') + '</g>', KP(o)); };
  W.state = function (id, n, mv, start, keys) {
    var end = keys && keys.length ? keys[keys.length - 1][1] : start; W.STATES.forEach(function (st) { var e = id + n + '-' + st; if (!mv || !keys || !keys.length) { k.see(e, st === end); return; }
      var K = [[0, [0, 0], st === start ? 1 : 0, 'steps(1,end)']]; keys.forEach(function (q) { K.push([q[0], [0, 0], st === q[1] ? 1 : 0, 'steps(1,end)']); }); K.push([keys[keys.length - 1][0] + 20, [0, 0], st === end ? 1 : 0]); k.fly(e, mv, K); });
  };
  W.states = function (id, mv, start, ch, skip) { W.ALL.forEach(function (n) { if (skip && skip.indexOf(n) > -1) return; W.state(id, n, mv, typeof start === 'string' ? start : start && start[n] || 'good', ch && ch[n]); }); };
  // the line of a call; tip = its arrow head
  var way = function (G, a, b) { var p = G[a], q = G[b], cx = p[0] + p[2] / 2, y1 = p[1] + p[3] + 3; if (a === 'mail') { var yy = q[1] + q[3] / 2; return { d: 'M' + cx + ',' + y1 + ' V' + (yy - 16) + ' q0,16 -16,16 H' + (q[0] + q[2] + 16), tip: [q[0] + q[2] + 4, yy], a: 180 }; } return { d: 'M' + cx + ',' + y1 + ' V' + (q[1] - 16), tip: [cx, q[1] - 4], a: 90 }; };
  W.path = function (G, a, b) { return way(G, a, b).d; };
  W.line = function (G, a, b, o, c) { var w = way(G, a, b); return t.ar(w.d, w.tip, Object.assign({ now: [] }, o), c || '#4F6FA5', { a: w.a, w: 3.4, k: 1.15 }); };
  W.map = function (id, G, f) {
    var s = '', L = f.lines; W.CALLS.forEach(function (c) { if (L === 0 || f.skip && (f.skip.indexOf(c[0]) > -1 || f.skip.indexOf(c[1]) > -1)) return; var o = L && (L[c.join('>')] || (L.on !== undefined ? L : 0)) || (L ? 0 : f.o); if (o) s += W.line(G, c[0], c[1], o); });
    W.ALL.forEach(function (n) { if (f.skip && f.skip.indexOf(n) > -1) return; s += W.node(id, G[n], n, f.at && f.at[n] || f.o, G.fs, f.first && f.first[n]); }); return s;
  };
  W.count = function (G, n, v, o, c) { var q = G[n], w = v > 9 ? 78 : 66, x = q[0] + q[2] - w + 14, y = q[1] - 19; return part('<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="38" rx="19" fill="' + (c || '#fff') + '" stroke="' + BAD + '" stroke-width="2"/>' + W.bell(x + 22, y + 19, 20, BAD) + '<text x="' + (x + w - 14) + '" y="' + (y + 27) + '" text-anchor="end" style="font-size:23px;font-weight:700;fill:#8E3A26">' + v + '</text></g>', KP(Object.assign({ now: [] }, o))); };
  W.bell = function (x, y, z, c) { z = z / 24; return '<g transform="translate(' + (x - 12 * z) + ' ' + (y - 12 * z) + ') scale(' + z + ')"><path d="M12 2.500a6.500 6.500 0 0 0-6.500 6.500c0 6-2.500 7.500-2.500 7.500h18s-2.500-1.500-2.500-7.500A6.500 6.500 0 0 0 12 2.500z" fill="' + c + '"/><path d="M10 20a2.300 2.300 0 0 0 4 0" fill="none" stroke="' + c + '" stroke-width="2.400" stroke-linecap="round"/></g>'; };
  W.time = function (G, n, v, o) { var q = G[n], r = n === 'mail', x = r ? q[0] + q[2] + 14 : q[0] - 98, y = q[1] + q[3] / 2; return part('<g class="own"><rect x="' + x + '" y="' + (y - 21) + '" width="84" height="42" rx="12" fill="#EAF0FA" stroke="#A9B9D6" stroke-width="1.500"/></g>' + text(x + 42, y + 8, v, { a: 'middle', s: 'font-size:23px;font-weight:650' }), KP(o)); };
  W.ring = function (id, G, o, c) { var q = G.web; return part('<g id="' + id + '" class="own"><rect x="' + (q[0] - 9) + '" y="' + (q[1] - 9) + '" width="' + (q[2] + 18) + '" height="' + (q[3] + 18) + '" rx="' + (q[3] * .2 + 9) + '" fill="none" stroke="' + (c || BLUE) + '" stroke-width="6"/></g>', KP(Object.assign({ now: [] }, o))); };
  W.walk = function (id, G, mv, start, keys) {
    var P = function (n) { return n ? [G[n][0] - G.web[0], G[n][1] - G.web[1]] : [0, 0]; }, at = start; keys = keys || []; if (!mv || !keys.length) { var z = keys.length ? keys[keys.length - 1][1] : start; k.fly(id, false, [[0, P(z), z ? 1 : 0]]); return; }
    var K = [[0, P(at || keys[0][1]), at ? 1 : 0]]; keys.forEach(function (q) { if (!at) K.push([q[0], P(q[1]), 0], [q[0] + 200, P(q[1]), 1]); else K.push([q[0], P(at), 1, E], [q[0] + 620, P(q[1]), 1]); at = q[1]; }); k.fly(id, mv, K);
  };
  W.cause = function (G, n, o, words, c) { var q = G[n], s = words || 'Probable cause', w = k.tw2(s, 24, 650) + 40, cx = q[0] + q[2] / 2, y = q[1] + q[3] + 14; return part('<g class="own"><path d="M' + (cx - 10) + ',' + (y + 1) + ' l10,-10 l10,10 z" fill="' + (c || '#1F3A78') + '"/><rect x="' + (cx - w / 2) + '" y="' + y + '" width="' + w + '" height="44" rx="12" fill="' + (c || '#1F3A78') + '"/><text x="' + cx + '" y="' + (y + 30.5) + '" text-anchor="middle" style="font-size:24px;font-weight:650;fill:#fff">' + s + '</text></g>', KP(Object.assign({ now: [] }, o))); };
  W.frame = function (x, y, w, h, words, o, c) { c = c || BLUE; var q = words ? k.tw2(words, 23, 650) + 34 : 0; return part('<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="22" fill="' + c + '" fill-opacity=".05" stroke="' + c + '" stroke-width="4"/>' + (words ? '<rect x="' + (x + 24) + '" y="' + (y - 20) + '" width="' + q + '" height="40" rx="12" fill="' + c + '"/><text x="' + (x + 24 + q / 2) + '" y="' + (y + 8) + '" text-anchor="middle" style="font-size:23px;font-weight:650;fill:#fff">' + words + '</text>' : '') + '</g>', KP(Object.assign({ now: [] }, o))); };

  // ---- many alarms, one problem
  var AW = 62, AH = 46, AG = 8, POS = {};
  W.alarms = function (id, x, y, cols, o) { var s = '', i; POS[id] = []; for (i = 0; i < 34; i++) { var ax = x + i % cols * (AW + AG), ay = y + Math.floor(i / cols) * (AH + AG); POS[id].push([ax + AW / 2, ay + AH / 2]); s += '<g id="' + id + i + '"><rect x="' + ax + '" y="' + ay + '" width="' + AW + '" height="' + AH + '" rx="10" fill="#FBF1EC" stroke="#D09A88" stroke-width="1.700"/>' + W.bell(ax + AW / 2, ay + AH / 2, 25, BAD) + '</g>'; } return part('<g class="own">' + s + '</g>', KP(Object.assign({ now: [] }, o))); };
  W.gather = function (id, mv, at, to, done) { POS[id].forEach(function (p, i) { var d = [to[0] - p[0], to[1] - p[1]], a = at + i * 26; if (!mv) { k.fly(id + i, false, [[0, done ? d : [0, 0], done ? 0 : 1]]); return; } k.fly(id + i, mv, [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 640, d, 1], [a + 760, d, 0]]); }); };
  W.bars = function (x, y, w, rows, o) { var max = 0; rows.forEach(function (r) { max = Math.max(max, r[1]); }); var x0 = x + 172, g = Math.min(30, (w - 172 - 48) / max); return rows.map(function (r, i) { var yy = y + i * 58, s = ''; for (var j = 0; j < r[1]; j++) s += '<rect x="' + (x0 + j * g) + '" y="' + (yy + 12) + '" width="' + (g - 5) + '" height="30" rx="5" fill="' + (r[3] || '#C98F80') + '"/>'; return part('<rect class="hl" x="' + (x - 6) + '" y="' + yy + '" width="' + (w + 12) + '" height="54" rx="12"/>' + k.known(W.SIGN[r[0]], x + 24, yy + 27, 36) + text(x + 50, yy + 35, r[0], { s: 'font-size:23px;font-weight:650' }) + '<g class="own">' + s + '</g>' + text(x0 + r[1] * g + 8, yy + 36, r[1], { s: 'font-size:25px;font-weight:700' }), KP(Object.assign({}, o, r[2]))); }).join(''); };
  W.card = function (x, y, w, head, rows, o) {
    var h = 82 + rows.length * 62, C = { bad: ['#F8E3DC', '#8E3A26'], ok: ['#E3F1EA', '#1F5B3E'], '': ['#F3F6FB', INK] };
    var s = part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="21"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="15"/><g class="own"><path d="M' + x + ',' + (y + 62) + ' V' + (y + 15) + ' a15,15 0 0 1 15,-15 H' + (x + w - 15) + ' a15,15 0 0 1 15,15 V' + (y + 62) + ' Z" fill="#1F3A78"/><text x="' + (x + 24) + '" y="' + (y + 41) + '" style="font-size:27px;font-weight:700;fill:#fff">' + head + '</text></g>', KP(o));
    rows.forEach(function (r, i) { var yy = y + 74 + i * 62, c = C[r[3] || '']; if (k.tw2(r[1], 23, 650) + 200 > w - 24) throw new Error('card too narrow: ' + r[1]); s += part('<rect class="hl" x="' + (x + 8) + '" y="' + (yy - 3) + '" width="' + (w - 16) + '" height="60" rx="13"/><g class="own"><rect x="' + (x + 12) + '" y="' + yy + '" width="' + (w - 24) + '" height="54" rx="10" fill="' + c[0] + '"/></g>' + text(x + 28, yy + 35, r[0], { c: 'k', s: 'font-size:22px' }) + '<text x="' + (x + 198) + '" y="' + (yy + 35) + '" style="font-size:23px;font-weight:650;fill:' + c[1] + '">' + r[1] + '</text>', KP(Object.assign({}, o, { now: [] }, r[2]))); });
    return { s: s, h: h };
  };
})();
