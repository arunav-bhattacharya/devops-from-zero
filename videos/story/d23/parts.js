/* What only this film has: the safe with two keyholes, the orders of the weekend, the cockpit with its row of switches, points and links of a history with a branch above main, the path from a branch to the customers. All of it is k.D.
   The page of the pull request is in parts-pr.js. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, G = k.git, t = k.work, part = k.part, text = k.text, draw = k.draw, KP = t.KP, D = k.D = {}, f1 = function (v) { return Math.round(v * 10) / 10; };
  D.A = function (on, wait, now, off) { return { on: on, wait: wait, now: now || [], off: off }; };
  D.go = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { [].concat(f).forEach(function (q) { q(j, mv); }); }; })(i); return go; };
  D.CLAY = '#C07F6E'; D.OK = k.COL.OK[1];
  G.C.br = '#7A5FB4'; G.C.tom = '#2E8A8C'; G.K.ok = '#3F8F5F'; G.K.bad = '#B4553F'; G.K.tag = '#B07A1E';
  D.RD = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }; D.GR = function (s) { return '<tspan fill="#8FD6A6">' + s + '</tspan>'; };
  D.big = function (x, y, s, z, o, c, a) { return part('<text x="' + x + '" y="' + y + '"' + (a === 0 ? '' : ' text-anchor="' + (a || 'middle') + '"') + ' style="font-size:' + z + 'px;font-weight:700;fill:' + (c || '#1F2A44') + '">' + s + '</text>', KP(o)); };

  // ---- a terminal and its lines: D.term(x, y, w, rows, title, o), D.c(x, y, w, i, words, o). (x, y) = the corner of the window, i = the line
  D.term = function (x, y, w, n, title, o) { return t.term(x, y, w, 60 + n * 36, title, o); };
  // the prompt that waits, until its first command comes
  D.idle = function (x, y, w, o) { return D.c(x, y, w, 0, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', o); };
  D.c = function (x, y, w, i, s, o, bad) { return t.cmd(x + 12, y + 68 + i * 36, w - 24, s, o, bad); };
  D.typ = function (id, x, y, w, i, s, o, at, ms) { return t.typ(id, x + 12, y + 68 + i * 36, w - 24, s, o, at, ms); };
  // an editor: rows = [[number, html, options, kind]], 34 for each line
  D.ide = function (x, y, w, title, n, o, note) { return t.ide(x, y, w, 66 + n * 34, title, o, note); };
  D.src = function (x, y, w, i, n, s, o, kind) { return t.src(x + 10, y + 74 + i * 34, w - 20, n, s, o, kind); };
  var T = k.tokd; D.S = { doc: T.s('"""The prices of the Bookshop, in euros."""'), imp: T.k('import') + ' sys', disc: function (v) { return 'DISCOUNT = ' + T.n(v); }, def: T.k('def') + ' ' + T.f('to_pay') + '(price):', ret: '    ' + T.k('return') + ' round(price * (' + T.n('1') + ' - DISCOUNT), ' + T.n('2') + ')' };

  // ---- a history: a point and the link back to its parent (the forms of d09)
  D.point = function (x, y, c, o, f) {
    f = f || {}; var r = f.r || 17, w = Math.max(2 * r + 18, f.sha ? 100 : 0, f.msg ? k.tw2(f.msg, 21, 600) + 14 : 0), h = 2 * r + 18 + (f.sha ? 27 : 0) + (f.msg ? 27 : 0), yy = y + r + 29, col = G.C[c];
    return part((f.g ? '<g id="' + f.g + '">' : '<g>') + '<rect class="hl" x="' + f1(x - w / 2) + '" y="' + (y - r - 9) + '" width="' + f1(w) + '" height="' + h + '" rx="15"/><g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + (r + 4) + '" fill="#fff"/>' + (f.dash ? '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#F3F5F9" stroke="' + col + '" stroke-width="2.8" stroke-dasharray="6 5"/>' : '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + k.twoTone(col) + '"/><circle cx="' + x + '" cy="' + y + '" r="' + f1(r * .36) + '" fill="#fff"/>') + '</g>'
      + (f.sha ? '<text class="mono" x="' + x + '" y="' + yy + '" text-anchor="middle" style="font-size:20px">' + f.sha + '</text>' : '') + (f.msg ? '<text x="' + x + '" y="' + (yy + (f.sha ? 27 : 0)) + '" text-anchor="middle" style="font-size:21px;font-weight:600;fill:#1F2A44">' + f.msg + '</text>' : '') + '</g>', KP(o));
  };
  D.wire = function (x, y, px, py, o, f) {
    f = f || {}; var r = (f.r || 17) + 5, q = (f.pr || f.r || 17) + 5, c = G.C[f.c] || '#6F84A8', a = [x - r, y], b = [px + q, py], d;
    if (y === py) d = 'M' + a + ' H' + (b[0] + 9); else { var dx = a[0] - b[0], h = Math.max(18, dx * .5); d = 'M' + a[0] + ',' + a[1] + ' C' + f1(a[0] - h) + ',' + a[1] + ' ' + f1(b[0] + 9 + h) + ',' + b[1] + ' ' + (b[0] + 9) + ',' + b[1]; }
    return part((f.g ? '<g id="' + f.g + '">' : '<g>') + '<g class="own"><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="3.6" stroke-linecap="round"' + (f.dash ? ' stroke-dasharray="3 9"' : '') + '/><path d="M0,0 L14,-7 L11,0 L14,7 Z" transform="translate(' + b[0] + ' ' + b[1] + ')" fill="' + c + '"/></g></g>', KP(Object.assign({}, o, { now: [] })));
  };
  // a row of points on one height: list = [[x, state, sha, message, options], ...]; each one points back at the one before it
  D.row = function (y, list, f) { var s = '', i; for (i = 1; i < list.length; i++) s += D.wire(list[i][0], y, list[i - 1][0], y, list[i][4], f); return s + list.map(function (q) { return D.point(q[0], y, q[1], q[4], Object.assign({ sha: q[2], msg: q[3] }, f)); }).join(''); };
  // a pin for a tag: its tip is at 0, 0 (G.track moves it). It goes into the point, so it is not a flag
  D.pin = function (id, name, o, c) { var w = k.tw2(name, 22, 650) + 34; c = c || G.K.tag; return part('<g id="' + id + '"><rect class="hl" x="' + (-w / 2 - 6) + '" y="-78" width="' + (w + 12) + '" height="50" rx="12"/><g class="own"><path d="M0,0 V-34" stroke="#46536C" stroke-width="3.4" stroke-linecap="round"/><path d="M' + -w / 2 + ',-72 h' + (w - 12) + ' l12,19 l-12,19 h' + (12 - w) + ' Z" fill="' + k.twoTone(c) + '" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><circle cx="' + (w / 2 - 11) + '" cy="-53" r="4" fill="#fff"/></g><text class="own" x="-5" y="-45.400" text-anchor="middle" style="font-size:22px;font-weight:650;fill:#fff">' + name + '</text></g>', KP(o)); };

  // ---- the safe: a body, a door that is open or closed, a plate with two keyholes. 345 wide, 470 high. d = the drawing tools (T.d or k.pen)
  var bx = function (x, y, w, h, r, fill, sw, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; };
  k.pen = { c: { pale: '#F4F7FC', blue: '#DCE6F6', mid: '#BFD0EE', deep: '#2E5FB4', clay: '#F6D5CB', red: '#B24A31', green: '#CFE8DF', ok: '#2F7D55', ink: '#24345A' }, box: bx,
    line: function (d, c, sw, dash) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; },
    disc: function (x, y, r, fill, sw, st) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; } };
  D.safe = {
    // the body with its feet and hinges; the inside is 36 to 327, 40 to 262; the plate of the locks 24 to 321, 300 to 446
    body: function (d, x, y) { var c = d.c, s = d.box(x + 34, y + 456, 54, 18, 2, c.mid) + d.box(x + 257, y + 456, 54, 18, 2, c.mid) + d.box(x, y, 345, 460, 16, c.mid, 2) + d.box(x + 10, y + 10, 325, 440, 10, '#D3DFF3', 1.2); s += d.box(x + 24, y + 28, 297, 248, 6, '#FFFFFF', 1.8) + d.box(x + 36, y + 40, 273, 224, 3, '#E9F0FB', 1.2) + d.line('M' + (x + 24) + ' ' + (y + 28) + 'l12 12M' + (x + 321) + ' ' + (y + 28) + 'l-12 12M' + (x + 24) + ' ' + (y + 276) + 'l12 -12M' + (x + 321) + ' ' + (y + 276) + 'l-12 -12', 0, 1.2); return s + d.box(x + 24, y + 296, 297, 146, 10, c.pale, 1.6); },
    // the open door, seen from its edge, with its bolts
    open: function (d, x, y) { return d.box(x - 6, y + 24, 26, 256, 4, '#9DB6E0', 2) + [60, 150, 240].map(function (v) { return d.box(x + 20, y + v - 8, 13, 16, 3, '#F4F7FC', 1.4); }).join('') + [48, 232].map(function (v) { return d.box(x - 12, y + v, 12, 30, 3, d.c.mid, 1.4); }).join(''); },
    // the closed door with its wheel
    shut: function (d, x, y) { var i, s = d.box(x + 24, y + 28, 297, 248, 6, '#9DB6E0', 2) + d.box(x + 38, y + 42, 269, 220, 5, '#C6D6F1', 1.2), cx = x + 172, cy = y + 166; for (i = 0; i < 4; i++) { var a = i * Math.PI / 2 + Math.PI / 4; s += d.line('M' + f1(cx + Math.cos(a) * 14) + ' ' + f1(cy + Math.sin(a) * 14) + 'L' + f1(cx + Math.cos(a) * 58) + ' ' + f1(cy + Math.sin(a) * 58), 0, 7) + d.disc(f1(cx + Math.cos(a) * 60), f1(cy + Math.sin(a) * 60), 8, '#F4F7FC', 1.6); } return s + d.disc(cx, cy, 44, 'none', 6) + d.disc(cx, cy, 17, '#F4F7FC', 2); },
    // the paper in it
    paper: function (d, x, y, st) { var c = d.c, q = st === 'bad' ? ['#FBE7E0', c.red] : st === 'ok' ? ['#E1F2EA', c.ok] : ['#FFFFFF', c.ink]; return d.box(x + 60, y + 92, 236, 130, 4, q[0], 1.8, q[1]) + d.line('M' + (x + 80) + ' ' + (y + 190) + 'h150M' + (x + 80) + ' ' + (y + 206) + 'h110', '#C3D1E8', 4); },
    // one lock. st: 'none' (an empty keyhole), 'bad' (the same in red), 'key' (a turned key), 'ok' (a turned key in green), 'wait' (an empty keyhole in blue)
    lock: function (d, x, y, i, st) { var c = d.c, cx = x + 98 + i * 149, cy = y + 350, q = { none: ['#FFFFFF', c.ink, c.ink], bad: [c.clay, c.red, c.red], wait: ['#D6E4FB', c.deep, c.deep], key: ['#DCE6F6', c.deep, c.deep], ok: [c.green, c.ok, c.ok] }[st], s = d.disc(cx, cy, 38, q[0], 2.4, q[1]);
      if (st === 'key' || st === 'ok') return s + d.box(cx - 34, cy - 13, 68, 26, 13, q[2], 0) + d.box(cx - 9, cy - 5, 18, 10, 5, '#FFFFFF', 0) + d.disc(cx - 23, cy, 5, '#FFFFFF', 0) + d.disc(cx + 23, cy, 5, '#FFFFFF', 0);
      return s + d.disc(cx, cy - 7, 9.5, q[2], 0) + '<path d="M' + (cx - 5) + ' ' + (cy - 4) + 'h10l5 25h-20z" fill="' + q[2] + '"/>'; }
  };
  // the safe on a page, scaled: st = [author, reviewer, paper: 'bad' | 'ok' | '' | 0 (closed)], words = [name, name, line]
  D.safeAt = function (x, y, z, st, words, o, id) { var d = k.pen, F = D.safe; if (z < .85) d = Object.assign({}, d, { line: function (q, c, w, e) { return c === '#C3D1E8' ? '' : k.pen.line(q, c, w, e); } }); var s = F.body(d, 0, 0) + (st[2] === 0 ? F.shut(d, 0, 0) : F.open(d, 0, 0) + F.paper(d, 0, 0, st[2])) + F.lock(d, 0, 0, 0, st[0]) + F.lock(d, 0, 0, 1, st[1]), fz = f1(Math.max(21 / z, 23)), tx = function (X, Y, v, c, m) { return v ? '<text' + (m ? ' class="mono"' : '') + ' x="' + X + '" y="' + Y + '" text-anchor="middle" style="font-size:' + (m ? f1(Math.max(20 / z, 22)) : fz) + 'px;font-weight:650;fill:' + c + '">' + v + '</text>' : ''; };
    return part((id ? '<g id="' + id + '">' : '<g>') + '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><rect class="hl" x="-20" y="-10" width="378" height="494" rx="26"/><g class="own">' + s + '</g>' + (st[2] === 0 ? '' : (z < .85 && words[2] ? words[2].split(' = ').map(function (v, i) { return tx(178, 132 + i * 36, (i ? '= ' : '') + v, st[2] === 'bad' ? '#8E3A26' : st[2] === 'ok' ? '#1F5B3E' : '#24345A', 1); }).join('') : tx(178, 150, words[2], st[2] === 'bad' ? '#8E3A26' : st[2] === 'ok' ? '#1F5B3E' : '#24345A', 1))) + tx(98, 424, words[0], '#24345A') + tx(247, 424, words[1], st[1] === 'bad' ? '#8E3A26' : '#24345A') + '</g></g>', KP(o)); };

  // ---- the orders of the weekend: a page of the shop. paid: '10.00' or '19.00', bad: red or green. (x, y), w 400, h 330
  D.orders = function (x, y, w, paid, bad, o, oRows, oSum, n) {
    var c = bad ? ['#F9E5DF', '#CF8F7C', '#8E3A26'] : ['#E3F1E7', '#7FB59B', '#1F5B3E'], s = t.win(x, y, w, 330, 'Orders of the weekend', 'bookshop', o);
    s += [0, 1, 2].map(function (i) { var Y = y + 66 + i * 50; return part('<rect class="hl" x="' + (x + 12) + '" y="' + (Y - 3) + '" width="' + (w - 24) + '" height="46" rx="10"/>' + text(x + 24, Y + 28, 'Book €20.00') + text(x + w - 24, Y + 28, 'paid €' + paid, { a: 'end', s: 'font-weight:650;fill:' + c[2] }), KP(Object.assign({}, oRows, typeof oRows.wait === 'string' ? { wait: k.when(oRows.on, oRows.wait, 0) + i * 160 } : {}))); }).join('');
    return s + part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x + 14) + '" y="' + (y + 222) + '" width="' + (w - 28) + '" height="96" rx="16"/><g class="own"><rect x="' + (x + 20) + '" y="' + (y + 228) + '" width="' + (w - 40) + '" height="84" rx="12" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"/></g><text x="' + (x + 40) + '" y="' + (y + 287) + '" style="font-size:48px;font-weight:700;fill:' + c[2] + '">180</text>' + text(x + 140, y + 262, 'orders', { s: 'font-weight:650;fill:' + c[2] }) + text(x + 140, y + 293, n || (bad ? 'at half the price' : 'with 5 percent off'), { s: 'fill:' + c[2] }), KP(oSum));
  };
  // a price, large: a card with a small line and an amount
  D.price = function (x, y, w, head, amount, st, o, z) { var c = { bad: ['#F9E5DF', '#CF8F7C', '#8E3A26'], ok: ['#E3F1E7', '#7FB59B', '#1F5B3E'] }[st] || ['#FFFFFF', '#C9D5E8', '#1F2A44'], h = z ? 40 + z * 1.35 : 118; z = z || 58; return part('<rect class="hl' + (st === 'bad' ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="20"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"/></g>' + text(x + w / 2, y + 34, head, { a: 'middle', s: 'font-size:22px;font-weight:600;fill:' + c[2] }) + '<text x="' + (x + w / 2) + '" y="' + (y + 36 + z * .98) + '" text-anchor="middle" style="font-size:' + z + 'px;font-weight:700;fill:' + c[2] + '">' + amount + '</text>', KP(o)); };
  // one line of code on the page, dark, as a card. c: '' | 'bad' | 'ok'
  D.codeline = function (x, y, w, s, st, o, z) { z = z || 26; var c = { bad: ['#F9E5DF', '#CF8F7C', '#8E3A26'], ok: ['#E3F1E7', '#7FB59B', '#1F5B3E'] }[st] || ['#FFFFFF', '#AEBBD2', '#1F2A44']; if (s.length * z * .6 + 20 > w) throw new Error('line too wide: ' + s); return part('<rect class="hl' + (st === 'bad' ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (z * 2.1 + 12) + '" rx="17"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + z * 2.1 + '" rx="12" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"/></g><text class="mono" x="' + (x + w / 2) + '" y="' + (y + z * 1.4) + '" text-anchor="middle" style="font-size:' + z + 'px;fill:' + c[2] + '">' + s + '</text>', KP(o)); };
  // a laptop or GitHub as a box with a head
  D.place = function (x, y, w, h, icon, name, o, who) { var tw = k.tw2(name, 23, 650); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="24"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="#FFFFFF" stroke="#8D9AB3" stroke-width="1.800"/><path d="M' + (x + 1) + ',' + (y + 46) + ' V' + (y + 18) + ' a17,17 0 0 1 17,-17 H' + (x + w - 18) + ' a17,17 0 0 1 17,17 V' + (y + 46) + ' Z" fill="#EEF1F7"/>' + (who ? k.ink.portrait(x + 32, y + 42, .42, who, 1, {}) : icon === 'github' ? k.logo('github', x + 32, y + 24, 30) : k.known(icon, x + 32, y + 24, 32)) + '</g><text x="' + (x + 58) + '" y="' + (y + 32) + '" style="font-size:23px;font-weight:650;fill:#1F2A44">' + name + '</text>', KP(o)); };

  // ---- the cockpit: a floor with two walls. On the left wall the windscreen and the panel with its row of five switches; two seats. bad: the switch that stands the wrong way (0 to 4), on: how many are set
  var ln = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }, rc = function (x, y, w, h, f, r, s) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="1"' : '') + '/>'; };
  var DK = { t: '#6B7B9C', l: '#4C5C80', r: '#3A4867' }, SEAT = { t: '#7389B0', l: '#5B7199', r: '#465A80' };
  K.Cockpit = function (x, y) {
    var pane = function (a, w) { var id = P.newId(); return '<clipPath id="' + id + '"><rect x="' + a + '" y="12" width="' + w + '" height="34" rx="4"/></clipPath><g clip-path="url(#' + id + ')">' + rc(a, 12, w, 34, '#CFE1F4') + rc(a, 35, w, 12, '#B9C6B4') + '<path d="M-9,47 L-2.4,35 H2.4 L9,47 Z" fill="#8792A8"/><path d="M0,37 v2 M0,41 v4" stroke="#fff" stroke-width="1.4"/></g>' + rc(a, 12, w, 34, 'none', 4, '#F7F5F1').replace('stroke-width="1"', 'stroke-width="2.4"') + rc(a - 1.4, 10.6, w + 2.8, 36.8, 'none', 5, '#8F9CB4'); };
    var left = pane(-52, 32) + pane(-17, 34) + pane(20, 32), back = rc(-22, 26, 34, 40, '#E8EEF8', 4, '#8F9CB4') + ln('M-16,36 h22 M-16,44 h22 M-16,52 h14', '#A9B9D6', 2.4);
    return P.room(x, y, 44, 60, 92, P.T.blue, back, left, null);
  };
  // the panel under the windscreen: it stands in front of the wall. u from -52 to -34
  K.CockpitPanel = function (x, y, o) {
    o = o || {}; var s = P.box(x, y, -44, -27, -56, 56, 0, 40, DK, { R: 3 }), i, g = '';
    [[28], [44]].forEach(function (q) { g += '<circle cx="' + q[0] + '" cy="10" r="6" fill="#1F2A44" stroke="#A9B9D6" stroke-width="1"/>' + ln('M' + q[0] + ',10 l3,-3', '#fff', 1.2); });
    for (i = 0; i < 5; i++) { var bad = o.bad === i, set = i < (o.set === undefined ? 5 : o.set), c = bad ? '#E0745C' : set ? '#79C99A' : '#8E9BB3', X = -48 + i * 11; g += rc(X - 4.4, 4, 8.8, 17, '#1F2A44', 3) + rc(X - 3, (set && !bad) ? 5.4 : 12, 6, 7.4, c, 2); }
    return s + '<g transform="' + P.onV(x, y, -27, 40) + '">' + g + '</g>';
  };
  // the seat of a pilot, its back at the right (the pilot looks to the left wall)
  K.CockpitSeat = function (x, y) { return P.shadow(x, y, -12, 12, -11, 11) + P.box(x, y, -7, 7, -7, 7, 0, 13, DK) + P.box(x, y, -11, 11, -11, 11, 13, 18, SEAT, { R: 3 }) + P.box(x, y, 9, 13, -10, 10, 18, 52, SEAT, { R: 3 }); };
  var CX = 372, CY = 478, F = 2.6; D.cock = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  // the full scene: o0 = options of the room, f: { set, bad } of the panel
  D.cockpit = function (o) { return part(k.under(CX, CY, 44, 60, F) + draw('Cockpit', CX, CY, F), KP(o)); };
  D.panel3 = function (o, f) { return part(draw('CockpitPanel', CX, CY, F, f || {}), KP(o)); };
  D.pilot = function (i, who, o, id) { var p = D.cock(10, [-30, 28][i]); return part((id ? '<g id="' + id + '">' : '<g>') + k.halo(p[0], p[1], 60, 30) + draw('CockpitSeat', p[0], p[1], F) + (who ? draw('Figure', p[0] - 6, p[1] + 12, F * .94, Object.assign({ sit: 'legs', flip: 1 }, who)) : '') + '</g>', KP(o)); };
  D.P1 = { who: 'sit', nr: 2 }; D.P2 = { who: 'sit2', nr: 1 };
  // the row of switches, large and from the front. names, o for the panel, each switch: st 'off' | 'on' | 'bad' | 'ok' with its options. (x, y) = the corner, w 480
  D.SW = ['Fuel pumps', 'Lights', 'Window heat', 'Radio', 'Seat belt sign'];
  D.sw = function (x, y, st, o) { var on = st === 'on' || st === 'ok', c = { off: ['#E3E8F1', '#8E9BB3'], on: ['#BFD8CB', '#3F8F5F'], ok: ['#BFD8CB', '#3F8F5F'], bad: ['#F3CFC4', '#B4553F'] }[st]; return part('<g class="own"><rect x="' + x + '" y="' + (y - 19) + '" width="96" height="38" rx="19" fill="' + c[1] + '"/><circle cx="' + (x + (on ? 77 : 19)) + '" cy="' + y + '" r="15" fill="#fff"/><text x="' + (x + (on ? 34 : 58)) + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + (on ? 'ON' : 'OFF') + '</text></g>', KP(Object.assign({ now: [] }, o))); };
  // an airplane from the side, 200 long at z = 2
  D.plane = function (id, x, y, z, o) { return part('<g id="' + id + '"><g class="own" transform="translate(' + x + ' ' + y + ') scale(' + -z + ' ' + z + ')"><g transform="scale(-1 1)"><path d="M-46,-3 L-52,-24 H-43 L-31,-6 Z" fill="#8DA3C4" stroke="#6E86AB" stroke-width="1"/><path d="M-50,-4 Q-44,-9 -30,-9 H36 Q50,-8 52,1 Q50,8 36,8 H-22 Q-42,6 -50,-4 Z" fill="#fff" stroke="#8793AC" stroke-width="1.2"/><path d="M38,-7.4 Q46,-6 48.6,-2 H39 Z" fill="#5E7BA6"/><path d="M-26,-2 H30" stroke="#8DA3C4" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 6"/><path d="M-6,3 H12 L-8,17 H-17 Z" fill="#B9C6DA" stroke="#8793AC" stroke-width="1"/><circle cx="30" cy="13" r="4" fill="#46536E"/><circle cx="-8" cy="13" r="4" fill="#46536E"/></g></g></g>', KP(o)); };
})();
