/* What only this film has. All of it is KIT.d64 (Z). (x, y) is the upper left corner if nothing else is said, o = the options of part().
   Z.O(2, '@word', { h: 1, off: 4 })      options: on, wait, now (h: 1 = it lights up at this word; n: ['3@else'] = more words)
   Z.term, Z.ide                          a terminal and an editor with numbered lines
   Z.pick, Z.each, Z.go                   one of several drawings stands there; a go for each sentence; a movement
   Z.sheet, Z.hole, Z.room                a white card, an empty place, a room (cluster or namespace)
   Z.pill(x, y, text, kind)               a password as a key with its text: 'old' red, 'new' green, 'ended' grey with a line through it, 'blue'. (x, y) = its middle
   Z.db, Z.list, Z.listTo                 the database as a cylinder, and the list with the four plants. One letter for each row: a normal, b 1 euro, g normal and green
   Z.box(x, y, w, h, o, f)                the Secret as an open box, with no lock
   Z.hist(x, y, gap, o, f)                the four commits of the shop
   Z.pod, Z.guard, Z.face                 one Pod with a value in it, Kyverno, a person with a name below
   Z.role(x, y, w, title, rows, o)        a role as a sheet
   Z.gate(x, y, w, h, n, question, o)     a gate on the way of an order
   Z.way(p, o)                            the line with four stations: the helper, the cluster with the box, the Pod look, the log */
(function () {
  var k = KIT, t = k.work, part = k.part, KP = t.KP, Z = k.d64 = {}, INK = '#1F2A44', E = 'cubic-bezier(.45,0,.2,1)', D = k.tokd;
  var C = Z.C = { OK: '#3F8F5F', OKT: '#2B6B49', BAD: '#B4553F', BADT: '#8E3A26', MUT: '#5B6B85', POD: '#326CE5', SEC: '#A0587A', GR: '#8DA3C4', SAND: '#B07C3A', NAVY: k.NAVY };
  Z.O = function (n, w, f) { f = f || {}; var o = { on: n, wait: w || 0, now: (f.h ? [n + w] : []).concat(f.n || []) }; if (f.off) o.off = f.off; return o; };
  var tx = Z.tx = function (x, y, s, z, a, w, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + (z || 23) + 'px;font-weight:' + (w || 600) + ';fill:' + (c || INK) + '">' + s + '</text>'; };
  var mn = Z.mn = function (x, y, s, z, a, w, c) { return '<text class="mono own" xml:space="preserve" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + (z || 21) + 'px;font-weight:' + (w || 600) + ';fill:' + (c || INK) + '">' + s + '</text>'; };
  Z.t = function (x, y, s, o, z, a, w, c) { return part(tx(x, y, s, z, a, w, c), KP(Object.assign({ now: [] }, o))); };
  Z.p = function (s, o) { return part(s, KP(Object.assign({ now: [] }, o))); };
  Z.g = function (id, s) { return '<g id="' + id + '">' + s + '</g>'; };
  var hl = Z.hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r + 7) + '"/>'; };
  var R = Z.R = function (x, y, w, h, r, f, s, sw, d) { return '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 2) + '"' : '') + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; };
  Z.ln = function (d, c, w, dash) { return '<path class="own" d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; };

  k.known.add('greenleaf', 'Greenleaf', '#4F7A3E', '<g transform="scale(.66) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.800 6.100C15.500 5 17 4.480 19 2c1 2 2 4.180 2 8 0 5.500-4.780 10-10 10Z"/><path d="M2 21c0-3 1.850-5.360 5.080-6C9.500 14.520 12 13 13 12"/></g>');      // the same sign as in d63
  // ---- movements
  Z.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  Z.pick = function (ids, all, mv, start, keys) { var end = keys && keys.length ? keys[keys.length - 1][1] : start; all.forEach(function (q) { var id = ids + q; if (!mv || !keys || !keys.length) { k.see(id, q === end); return; }
      var K = [[0, [0, 0], q === start ? 1 : 0, 'steps(1,end)']]; keys.forEach(function (w) { K.push([w[0], [0, 0], w[1] === q ? 1 : 0, 'steps(1,end)']); }); K.push([keys[keys.length - 1][0] + 20, [0, 0], q === end ? 1 : 0]); k.fly(id, mv, K); }); };
  // keys = [[ms, [x, y], opacity], ...]: the last one is its place when nothing moves
  Z.go = function (id, mv, keys) { var L = keys.map(function (q) { return [q[0], q[1], q[2] === undefined ? 1 : q[2], E]; }); k.fly(id, mv, mv ? L : [[0, L[L.length - 1][1], L[L.length - 1][2]]]); };
  // a thing that is only seen on its way: it goes from place to place, [x, y] each, `ms` for each part, and then it is gone
  Z.trip = function (id, mv, at, P, ms, stay) { if (!mv) { k.see(id, 0); return; } var K = [[0, P[0], 0], [at, P[0], 0], [at + 120, P[0], 1]], u = at + 200; P.slice(1).forEach(function (q, i) { K.push([u, P[i], 1]); u += ms; K.push([u, q, 1]); u += 60; }); K.push([u + (stay || 200), P[P.length - 1], 1]); K.push([u + (stay || 200) + 180, P[P.length - 1], 0]); Z.go(id, mv, K); };

  // ---- screens
  Z.term = function (x, y, w, h, title, o) { var Y = function (i) { return y + 66 + i * 32; }; return { s: t.term(x, y, w, h, title || 'Terminal', Object.assign({ on: 0, now: [] }, o)), y: Y, idle: function (off, on, i) { return t.cmd(x + 12, Y(i || 0), w - 24, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', { on: on || 0, off: off, now: [] }); }, l: function (i, q, o, bad) { return t.cmd(x + 12, Y(i), w - 24, q, Object.assign({ now: [] }, o), bad); }, typ: function (id, i, q, o, at, ms) { return t.typ(id, x + 12, Y(i), w - 24, q, Object.assign({ now: [] }, o), at, ms); } }; };
  Z.ide = function (x, y, w, h, title, o) { var Y = function (i) { return y + 66 + i * 33; }; return { s: t.ide(x, y, w, h, title, Object.assign({ on: 0, now: [] }, o)), y: Y, l: function (i, n, q, o, kind) { return t.src(x + 12, Y(i), w - 24, n, q, Object.assign({ now: [] }, o), kind); } }; };
  Z.gd = function (s) { return '<tspan fill="#8FE0AE" font-weight="700">' + s + '</tspan>'; }; Z.rd = function (s) { return '<tspan fill="#FFA79C" font-weight="700">' + s + '</tspan>'; }; Z.gy = function (s) { return '<tspan fill="#9AA3B2">' + s + '</tspan>'; };
  Z.y = function (a, b) { return D.k(a) + ':' + (b ? ' ' + b : ''); }; Z.a = function (q) { return D.s(q); };
  // the first six signs of the random password, and dots. No complete one stands in a picture
  Z.NEW = 'ae38d2'; Z.DOTS = function (n) { return '<tspan>' + new Array(n + 1).join('•') + '</tspan>'; };

  // ---- cards and places
  Z.sheet = function (x, y, w, h, inner, o, f) { f = f || {}; return part(hl(x, y, w, h, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>' + (f.c || f.s ? R(x, y, w, h, 14, f.c || '#fff', f.s || C.GR, 2.2, f.d) : '') + (inner || ''), KP(Object.assign({ now: [] }, o))); };
  Z.hole = function (x, y, w, h, s, o, c) { return Z.p(R(x, y, w, h, 13, '#fff', '#A9B9D6', 2, '8 7') + (s ? tx(x + w / 2, y + h / 2 + 8, s, 22, 'middle', 600, c || C.MUT) : ''), o); };
  Z.room = function (x, y, w, h, icon, title, o, f) { f = f || {}; return part(hl(x, y, w, h, 20) + R(x, y, w, h, 20, f.c || '#EEF4FF', f.s || C.POD, 2.4, f.d) + (icon ? k.known(icon, x + 32, y + 29, 34) + tx(x + 58, y + 37, title, 23, 0, 650) : ''), KP(Object.assign({ now: [] }, o))); };
  Z.word = function (x, y, s, kind, o, z) { z = z || 24; var c = { ok: ['#DDF0E3', C.OK, C.OKT], bad: ['#FBE4DC', C.BAD, C.BADT], sand: ['#FBF0DC', C.SAND, '#7A5215'], '': ['#E9F0FB', C.GR, INK] }[kind || ''], w = k.tw2(s, z, 650) + 34; return Z.p(R(x - w / 2, y - z * .85, w, z * 1.7, z * .5, c[0], c[1], 2) + tx(x, y + z * .35, s, z, 'middle', 650, c[2]), o); };
  Z.whatif = function (x, y, o, s) { return Z.word(x, y, s || 'What if', 'sand', o, 22); };

  // ---- a password
  Z.pillW = function (s, z) { z = z || 22; return s.replace(/<[^>]+>/g, '').length * z * .602 + z * 2.6; };
  Z.pillArt = function (x, y, s, kind, z) { z = z || 22; var c = { old: ['#FBE4DC', C.BAD, C.BADT], 'new': ['#DDF0E3', C.OK, C.OKT], ended: ['#EEF0F4', '#8794AE', '#66718A'], blue: ['#E6EFFC', '#4F7DB8', INK] }[kind], w = Z.pillW(s, z), h = z * 1.85, a = x - w / 2;
    return '<g>' + R(a, y - h / 2, w, h, z * .5, c[0], c[1], 2.2) + k.known('key', a + z * 1.02, y, z * 1.3, { c: c[1] }) + mn(a + z * 2.05, y + z * .35, s, z, 0, 700, c[2]) + (kind === 'ended' ? Z.ln('M' + (a + z * 1.9) + ',' + y + ' H' + (a + w - z * .4), '#46536C', 3) : '') + '</g>'; };
  Z.pill = function (x, y, s, kind, o, z) { var w = Z.pillW(s, z), h = (z || 22) * 1.85; return part(hl(x - w / 2, y - h / 2, w, h, 11) + Z.pillArt(x, y, s, kind, z), KP(Object.assign({ now: [] }, o))); };
  // the same place with one of several passwords; Z.pick(id + '-', kinds, ...) changes it
  Z.pills = function (id, x, y, list, z) { return list.map(function (q, i) { return '<g id="' + id + '-' + q[0] + '" opacity="' + (i ? 0 : 1) + '">' + Z.pillArt(x, y, q[1], q[2], z) + '</g>'; }).join(''); };

  // ---- the database and its list
  Z.dbArt = function (x, y, w, h, f) { f = f || {}; var r = f.r || Math.min(34, w * .1), c = f.c || ['#E3ECF9', '#C9DAF2', '#4F7DB8']; return '<g class="own"><path d="M' + x + ',' + (y + r) + ' V' + (y + h - r) + ' a' + w / 2 + ',' + r + ' 0 0 0 ' + w + ',0 V' + (y + r) + '" fill="' + c[0] + '" stroke="' + c[2] + '" stroke-width="2.600"/><ellipse cx="' + (x + w / 2) + '" cy="' + (y + r) + '" rx="' + w / 2 + '" ry="' + r + '" fill="' + c[1] + '" stroke="' + c[2] + '" stroke-width="2.600"/></g>'; };
  Z.db = function (x, y, w, h, name, o, f) { f = f || {}; var r = f.r || Math.min(34, w * .1); return part('<rect class="hl" x="' + (x - 8) + '" y="' + (y - 8) + '" width="' + (w + 16) + '" height="' + (h + 16) + '" rx="30"/>' + Z.dbArt(x, y, w, h, f) + (name ? k.known('database', x + w / 2 - k.tw2(name, 25, 650) / 2 - 22, y + r * 2 + 28, 34) + tx(x + w / 2 + 2 - k.tw2(name, 25, 650) / 2, y + r * 2 + 37, name, 25, 0, 650) : ''), KP(Object.assign({ now: [] }, o))); };
  Z.PLANTS = [['olive tree', 89], ['lemon tree', 64], ['lavender', 6], ['rosemary', 4]];
  Z.listArt = function (id, x, y, w, f) { f = f || {}; var H = f.H || 48, st = f.start || 'aaaa', s = '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + (H * 4 + 12) + '" rx="12"/>';
    Z.PLANTS.forEach(function (p, i) { var cy = y + 6 + H * (i + .5); s += (i ? '<path d="M' + (x + 16) + ',' + (cy - H / 2) + ' H' + (x + w - 16) + '" stroke="#E3E7EF" stroke-width="1.600"/>' : '') + tx(x + 20, cy + 8, p[0], 24, 0, 600);
      [['a', p[1], INK], ['b', 1, C.BAD], ['g', p[1], C.OK]].forEach(function (q) { var tw = k.tw2(String(q[1]), 25, 700) + 26; s += '<g id="' + id + i + '-' + q[0] + '" opacity="' + (st[i] === q[0] ? 1 : 0) + '">' + (q[0] === 'a' ? '' : R(x + w - 10 - tw, cy - 19, tw, 38, 10, q[2])) + tx(x + w - 23, cy + 9, q[1], 25, 'end', 700, q[0] === 'a' ? INK : '#fff') + '</g>'; }); });
    return s; };
  Z.list = function (id, x, y, w, o, f) { return part(hl(x, y, w, ((f || {}).H || 48) * 4 + 12, 12) + Z.listArt(id, x, y, w, f), KP(Object.assign({ now: [] }, o))); };
  Z.listTo = function (id, mv, start, keys) { [0, 1, 2, 3].forEach(function (i) { Z.pick(id + i + '-', ['a', 'b', 'g'], mv, start[i], (keys || []).map(function (q) { return [q[0], q[1][i]]; })); }); };

  // ---- the box Secret: open at the top, no lock. inner is drawn in it
  Z.boxArt = function (x, y, w, h, name) { var c = C.SEC; return '<g class="own"><path d="M' + (x + 6) + ',' + (y + 4) + ' l-16,-24 h' + w * .4 + ' l14,24 z M' + (x + w - 6) + ',' + (y + 4) + ' l16,-24 h-' + w * .4 + ' l-14,24 z" fill="#EBCBDA" stroke="' + c + '" stroke-width="2.200" stroke-linejoin="round"/>' + R(x, y, w, h, 9, '#FBF3F7', c, 2.4) + '<path d="M' + (x + 1.2) + ',' + (y + 48) + ' V' + (y + 9) + ' a8,8 0 0 1 8,-8 H' + (x + w - 9) + ' a8,8 0 0 1 8,8 V' + (y + 48) + ' Z" fill="#F3DCE7"/></g>' + k.known('key', x + 27, y + 25, 32, { c: C.SEC }) + tx(x + 50, y + 33, name || 'Secret shop-db', 22, 0, 650); };
  Z.box = function (x, y, w, h, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 16) + '" y="' + (y - 27) + '" width="' + (w + 32) + '" height="' + (h + 36) + '" rx="16"/>' + Z.boxArt(x, y, w, h, f.name) + (f.inner || ''), KP(Object.assign({ now: [] }, o))); };

  // ---- the history
  Z.COM = [['Oct 2025', 'First version'], ['Oct 2025', 'Add a README'], ['Dec 2025', 'Remove password'], ['Apr 2026', 'What the shop does']];
  // f.r: radius, f.bare: only the points, f.dot: a red (or green) point in the first one
  Z.histArt = function (x, y, gap, f) { f = f || {}; var r = f.r || 17, s = '', i; for (i = 1; i < 4; i++) s += Z.ln('M' + (x + i * gap - r - 5) + ',' + y + ' H' + (x + (i - 1) * gap + r + 14), '#6F84A8', 3.4) + '<path class="own" d="M' + (x + (i - 1) * gap + r + 5) + ',' + y + ' l13,-7 l-3,7 l3,7 z" fill="#6F84A8"/>';
    Z.COM.forEach(function (c, i) { var cx = x + i * gap; s += '<g class="own"><circle cx="' + cx + '" cy="' + y + '" r="' + r + '" fill="' + k.twoTone(f.grey && f.grey.indexOf(i) > -1 ? '#A9B3C4' : '#3F74C4') + '"/><circle cx="' + cx + '" cy="' + y + '" r="' + r * .38 + '" fill="#fff"/></g>' + (f.bare ? '' : tx(cx, y + r + 30, c[0], 21, 'middle', 700) + tx(cx, y + r + 57, c[1], 20, 'middle', 600, C.MUT)); }); return s; };
  Z.hist = function (x, y, gap, o, f) { return Z.p(Z.histArt(x, y, gap, f), o); };
  Z.dotAt = function (x, y, c, r) { return '<circle class="own" cx="' + x + '" cy="' + y + '" r="' + (r || 9) + '" fill="' + c + '" stroke="#fff" stroke-width="2.400"/>'; };

  // ---- people, Pods, Kyverno
  Z.HELP = { top: '#8A7A4E', topD: '#6F623D', hair: '#3A2B22', cut: 'short', wears: 'tee', pants: '#46506A', pantsD: '#39425A' };
  Z.WHO = { daniel: ['Daniel', k.CAST.Daniel], helper: ['The helper', Z.HELP], two: ['A second person', { top: '#7C5E8C', topD: '#644A72', hair: '#241D1B', cut: 'bob', wears: 'jumper', skin: '#8A5F47', skinD: '#744D38' }] };
  Z.face = function (who, x, y, z, o, f, name) { var q = Z.WHO[who]; return part(k.halo(x, y, 31 * z, 15 * z) + k.draw('Figure', x, y, z, Object.assign({ pose: 'stand' }, q[1], f)) + (name === 0 ? '' : k.label(x, y + 20 + 12 * z, name || q[0])), KP(Object.assign({ now: [] }, o))); };
  Z.pod = function (x, y, w, h, name, o, inner, state) { return part(hl(x, y, w, h, 18) + k.podOpen(x, y, w, h, name, { state: state }) + (inner || ''), KP(Object.assign({ now: [] }, o))); };
  Z.guard = function (x, y, z, o, name) { return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + z * .66 + '"/>' + k.known('guardrail', x, y, z), KP(Object.assign({ now: [] }, o))) + (name === 0 ? '' : Z.t(x, y + z * .66 + 26, name || 'Kyverno', Object.assign({}, o, { now: [] }), 23, 'middle', 650)); };

  // ---- a role: a sheet with a green head. rows: [text, options]
  Z.role = function (x, y, w, icon, title, rows, o, f) { f = f || {}; var H = f.H || 44, h = f.h || 64 + rows.length * H + 8, c = f.c || '#6D7F52', s = part(hl(x, y, w, h, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13"/><g class="own">' + '<path d="M' + x + ',' + (y + 54) + ' V' + (y + 13) + ' a13,13 0 0 1 13,-13 H' + (x + w - 13) + ' a13,13 0 0 1 13,13 V' + (y + 54) + ' Z" fill="' + (f.t || '#E8EEDD') + '"/>' + R(x, y, w, h, 13, 'none', c, 2.2) + '</g>', KP(Object.assign({ now: [] }, o)));
    s += Z.p((icon ? k.known(icon, x + 31, y + 27, 34) : '') + tx(x + (icon ? 58 : 20), y + 35, title, 23, 0, 650), f.head || o);
    rows.forEach(function (r, i) { var cy = y + 60 + H * (i + .5); s += part('<rect class="hl' + (r[2] === 'bad' ? ' hbad' : '') + '" x="' + (x + 8) + '" y="' + (cy - H / 2 + 2) + '" width="' + (w - 16) + '" height="' + (H - 4) + '" rx="8"/>' + (r[2] ? (r[2] === 'ok' ? k.tick : k.xmark)(x + 32, cy) : '') + tx(x + (r[2] ? 56 : 20), cy + 8, r[0], 23, 0, 600), KP(Object.assign({ now: [] }, o, { now: [] }, r[1]))); }); return s; };

  // ---- a gate: two posts and a beam with its question. The way goes through the middle
  Z.gate = function (x, y, w, h, n, a, o, f) { f = f || {}; return part(hl(x, y, w, h, 16) + R(x, y, w, h, 16, '#F4F7FC', C.GR, 2) + R(x, y, w, 62, 16, '#33456B') + R(x, y + 40, w, 22, 0, '#33456B') + '<circle class="own" cx="' + (x + 32) + '" cy="' + (y + 31) + '" r="17" fill="#fff"/>' + tx(x + 32, y + 39, n, 23, 'middle', 700, '#33456B') + '<text class="onb" x="' + (x + 60) + '" y="' + (y + 39.5) + '" style="font-size:23px;font-weight:650;fill:#fff">' + a + '</text>', KP(Object.assign({ now: [] }, o))); };
  Z.eye = function (x, y, z, c) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-20,0 q20,-22 40,0 q-20,22 -40,0 z" fill="#fff" stroke="' + (c || INK) + '" stroke-width="3.400" stroke-linejoin="round"/><circle r="7" fill="' + (c || INK) + '"/></g>'; };
  Z.ask = function (x, y, z, o, c) { return Z.p('<circle class="own" cx="' + x + '" cy="' + y + '" r="' + z + '" fill="' + (c || '#4F7DB8') + '"/>' + tx(x, y + z * .45, '?', z * 1.3, 'middle', 750, '#fff'), o); };

  // ---- the way around the role: four stations in one line, y = 112 to 330. The arrows have their own words. o: options of each part
  Z.WX = [96, 380, 700, 960]; Z.WW = [196, 236, 200, 224]; Z.WY = 128; Z.WH = 176;
  Z.way = function (p, o) {
    var X = Z.WX, W = Z.WW, Y = Z.WY, H = Z.WH, s = '', name = function (i, q, op) { return Z.t(X[i] + W[i] / 2, Y + H + 32, q, op, 22, 'middle', 650); };
    s += Z.sheet(X[0], Y, W[0], H, k.draw('Figure', X[0] + 98, Y + 158, 1.7, Object.assign({ pose: 'stand' }, Z.HELP)), o.a) + name(0, 'The helper', Object.assign({}, o.a, { now: [] }));
    s += Z.room(X[1], Y, W[1], H, 'cluster', 'Cluster', o.b) + Z.box(X[1] + 22, Y + 84, W[1] - 44, 82, o.b, { name: 'shop-db' }) + name(1, 'The box', Object.assign({}, o.b, { now: [] }));
    s += Z.hole(X[2], Y, W[2], H, o.c ? 'A Pod' : '', o.h2 || o.b) + Z.hole(X[3], Y, W[3], H, o.c ? 'What it prints' : '', o.h3 || o.b);
    if (o.c) s += Z.pod(X[2], Y, W[2], H, 'look', o.c) + name(2, 'The Pod', Object.assign({}, o.c, { now: [] }));
    if (o.d) s += Z.p(R(X[3], Y, W[3], H, 13, '#15171A') + k.known('log', X[3] + 30, Y + 28, 32) + '<text class="onb" x="' + (X[3] + 54) + '" y="' + (Y + 36) + '" style="font-size:22px;font-weight:650;fill:#fff">Log of look</text>', o.d) + name(3, 'The log', o.d);
    return s;
  };
  Z.wayAr = function (i, o, c, f) { var a = Z.WX[i] + Z.WW[i] + 8, b = Z.WX[i + 1] - 6, y = Z.WY + Z.WH / 2; return t.ar('M' + a + ',' + y + ' H' + (b - 12), [b, y], Object.assign({ now: [] }, o), c || C.NAVY, f); };
})();
