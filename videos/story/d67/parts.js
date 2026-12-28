/* What only this film has. All of it is KIT.d67 (Z). (x, y) is the upper left corner if nothing else is said, o = the options of part(). The general helpers are the ones of d64.
   Z.O(2, '@word', { h: 1, off: 4 })      options: on, wait, now (h: 1 = it lights up at this word; n: ['3@else'] = more words)
   Z.term, Z.ide, Z.code                  a terminal, an editor with numbered lines, an editor with a list of lines
   Z.pick, Z.each, Z.go, Z.trip           one of several drawings stands there; a go for each sentence; a movement
   Z.sheet, Z.hole, Z.room, Z.word        a white card, an empty place, a room (cluster), a word on a colour
   Z.COL                                  one colour for each team
   Z.tag(x, y, text, kind, o, z)          a label of Kubernetes: a small note with a hole. (x, y) = its middle. kind: '' blue, 'ok', 'bad', 'none' = the empty place, red
   Z.app(x, y, w, name, team, o, o2)      one app with its label or its empty place, 92 high. o2: when the label comes
   Z.four(x, y, w, st, o)                 the four things of a service, one letter for each: '.' empty, 'y' there, 'n' missing
   Z.srv(id, x, y, w, h, o)               the server as a bar with ten fields; Z.fx(x, w, n) = the place of field n
   Z.fridge, Z.box, Z.coin, Z.bill        the fridge at work, a box, a coin, the long bill of the opening */
(function () {
  var k = KIT, t = k.work, part = k.part, KP = t.KP, Z = k.d67 = {}, INK = '#1F2A44', E = 'cubic-bezier(.45,0,.2,1)', D = k.tokd;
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

  // ---- movements
  Z.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  Z.pick = function (ids, all, mv, start, keys) { var end = keys && keys.length ? keys[keys.length - 1][1] : start; all.forEach(function (q) { var id = ids + q; if (!mv || !keys || !keys.length) { k.see(id, q === end); return; }
      var K = [[0, [0, 0], q === start ? 1 : 0, 'steps(1,end)']]; keys.forEach(function (w) { K.push([w[0], [0, 0], w[1] === q ? 1 : 0, 'steps(1,end)']); }); K.push([keys[keys.length - 1][0] + 20, [0, 0], q === end ? 1 : 0]); k.fly(id, mv, K); }); };
  // keys = [[ms, [x, y], opacity], ...]: the last one is its place when nothing moves
  Z.go = function (id, mv, keys) { var L = keys.map(function (q) { return [q[0], q[1], q[2] === undefined ? 1 : q[2], E]; }); k.fly(id, mv, mv ? L : [[0, L[L.length - 1][1], L[L.length - 1][2]]]); };
  // a thing that is only seen on its way: it goes from place to place, [x, y] each, `ms` for each part, and then it is gone
  Z.trip = function (id, mv, at, P, ms, stay) { if (!mv) { k.see(id, 0); return; } var K = [[0, P[0], 0], [at, P[0], 0], [at + 120, P[0], 1]], u = at + 200; P.slice(1).forEach(function (q, i) { K.push([u, P[i], 1]); u += ms; K.push([u, q, 1]); u += 60; }); K.push([u + (stay || 200), P[P.length - 1], 1]); K.push([u + (stay || 200) + 180, P[P.length - 1], 0]); Z.go(id, mv, K); };

  // ---- screens
  Z.term = function (x, y, w, h, title, o) { var Y = function (i) { return y + 66 + i * 32; }; return { s: t.term(x, y, w, h, title || 'Terminal', Object.assign({ on: 0, now: [] }, o)), y: Y, l: function (i, q, o, bad) { return t.cmd(x + 12, Y(i), w - 24, q, Object.assign({ now: [] }, o), bad); }, typ: function (id, i, q, o, at, ms) { return t.typ(id, x + 12, Y(i), w - 24, q, Object.assign({ now: [] }, o), at, ms); } }; };
  Z.ide = function (x, y, w, h, title, o) { var Y = function (i) { return y + 66 + i * 33; }; return { s: t.ide(x, y, w, h, title, Object.assign({ on: 0, now: [] }, o)), y: Y, l: function (i, n, q, o, kind) { return t.src(x + 12, Y(i), w - 24, n, q, Object.assign({ now: [] }, o), kind); } }; };
  Z.gd = function (s) { return '<tspan fill="#8FE0AE" font-weight="700">' + s + '</tspan>'; }; Z.rd = function (s) { return '<tspan fill="#FFA79C" font-weight="700">' + s + '</tspan>'; }; Z.gy = function (s) { return '<tspan fill="#9AA3B2">' + s + '</tspan>'; };
  Z.y = function (a, b) { return D.k(a) + ':' + (b ? ' ' + b : ''); }; Z.a = function (q) { return D.s(q); };
  // ---- cards and places
  Z.sheet = function (x, y, w, h, inner, o, f) { f = f || {}; return part(hl(x, y, w, h, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>' + (f.c || f.s ? R(x, y, w, h, 14, f.c || '#fff', f.s || C.GR, 2.2, f.d) : '') + (inner || ''), KP(Object.assign({ now: [] }, o))); };
  Z.hole = function (x, y, w, h, s, o, c) { return Z.p(R(x, y, w, h, 13, '#fff', '#A9B9D6', 2, '8 7') + (s ? tx(x + w / 2, y + h / 2 + 8, s, 22, 'middle', 600, c || C.MUT) : ''), o); };
  Z.room = function (x, y, w, h, icon, title, o, f) { f = f || {}; return part(hl(x, y, w, h, 20) + R(x, y, w, h, 20, f.c || '#EEF4FF', f.s || C.POD, 2.4, f.d) + (icon ? k.known(icon, x + 32, y + 29, 34) + tx(x + 58, y + 37, title, 23, 0, 650) : ''), KP(Object.assign({ now: [] }, o))); };
  Z.word = function (x, y, s, kind, o, z) { z = z || 24; var c = { ok: ['#DDF0E3', C.OK, C.OKT], bad: ['#FBE4DC', C.BAD, C.BADT], sand: ['#FBF0DC', C.SAND, '#7A5215'], '': ['#E9F0FB', C.GR, INK] }[kind || ''], w = k.tw2(s, z, 650) + 34; return Z.p(R(x - w / 2, y - z * .85, w, z * 1.7, z * .5, c[0], c[1], 2) + tx(x, y + z * .35, s, z, 'middle', 650, c[2]), o); };
  Z.whatif = function (x, y, o, s) { return Z.word(x, y, s || 'What if', 'sand', o, 22); };

  // ---- people, Pods, Kyverno
  Z.WHO = { olivia: ['Olivia', k.CAST.Olivia], nina: ['Nina', k.CAST.Nina], tom: ['Tom', k.CAST.Tom], max: ['A colleague', k.CAST.Max], grace: ['A colleague', k.CAST.Grace], victor: ['A colleague', k.CAST.Victor], alice: ['A colleague', k.CAST.Alice], jack: ['A colleague', k.CAST.Jack], zoe: ['A colleague', k.CAST.Zoe] };
  Z.face = function (who, x, y, z, o, f, name) { var q = Z.WHO[who]; return part(k.halo(x, y, 31 * z, 15 * z) + k.draw('Figure', x, y, z, Object.assign({ pose: 'stand' }, q[1], f)) + (name === 0 ? '' : k.label(x, y + 20 + 12 * z, name || q[0])), KP(Object.assign({ now: [] }, o))); };
  Z.pod = function (x, y, w, h, name, o, inner, state) { return part(hl(x, y, w, h, 18) + k.podOpen(x, y, w, h, name, { state: state }) + (inner || ''), KP(Object.assign({ now: [] }, o))); };
  Z.guard = function (x, y, z, o, name) { return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + z * .66 + '"/>' + k.known('guardrail', x, y, z), KP(Object.assign({ now: [] }, o))) + (name === 0 ? '' : Z.t(x, y + z * .66 + 26, name || 'Kyverno', Object.assign({}, o, { now: [] }), 23, 'middle', 650)); };

  // ---- a gate: two posts and a beam with its question. The way goes through the middle
  Z.gate = function (x, y, w, h, n, a, o, f) { f = f || {}; return part(hl(x, y, w, h, 16) + R(x, y, w, h, 16, '#F4F7FC', C.GR, 2) + R(x, y, w, 62, 16, '#33456B') + R(x, y + 40, w, 22, 0, '#33456B') + '<circle class="own" cx="' + (x + 32) + '" cy="' + (y + 31) + '" r="17" fill="#fff"/>' + tx(x + 32, y + 39, n, 23, 'middle', 700, '#33456B') + '<text class="onb" x="' + (x + 60) + '" y="' + (y + 39.5) + '" style="font-size:23px;font-weight:650;fill:#fff">' + a + '</text>', KP(Object.assign({ now: [] }, o))); };
  Z.eye = function (x, y, z, c) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-20,0 q20,-22 40,0 q-20,22 -40,0 z" fill="#fff" stroke="' + (c || INK) + '" stroke-width="3.400" stroke-linejoin="round"/><circle r="7" fill="' + (c || INK) + '"/></g>'; };
  Z.ask = function (x, y, z, o, c) { return Z.p('<circle class="own" cx="' + x + '" cy="' + y + '" r="' + z + '" fill="' + (c || '#4F7DB8') + '"/>' + tx(x, y + z * .45, '?', z * 1.3, 'middle', 750, '#fff'), o); };


  Z.dotAt = function (x, y, c, r) { return '<circle class="own" cx="' + x + '" cy="' + y + '" r="' + (r || 9) + '" fill="' + c + '" stroke="#fff" stroke-width="2.400"/>'; };

  // ---- the signs of this film
  k.known.add('cargobird', 'Cargobird', '#2F6F8F', '<g fill="none" stroke="#fff" stroke-width="1.250" stroke-linecap="round" stroke-linejoin="round"><path d="M-6,-1.500 L0,-4 L6,-1.500 V4.500 L0,7 L-6,4.500 Z M-6,-1.500 L0,1 L6,-1.500 M0,1 V7"/><path d="M-1,-4.500 C-3,-8 -6.500,-7.600 -8,-6.600 C-6.600,-6.200 -6,-5 -4,-3.500 M1,-4.500 C3,-8 6.500,-7.600 8,-6.600 C6.600,-6.200 6,-5 4,-3.500"/></g>');
  Z.COL = { routes: '#5B7FC7', addresses: '#8A6FB8', tracking: '#3E8C98', pickup: '#B07C3A', drivers: '#6C7A92', print: '#B8628A', prices: '#94683F' };
  Z.LST = [['routes', 1, 40], ['addresses', .5, 20], ['tracking', .4, 16], ['pickup', .3, 12], ['drivers', .25, 10], ['print', .2, 8], ['prices', .15, 6]];
  Z.APPS = [['address-check', 'addresses', 0], ['driver-app', 'drivers', 1], ['parcel-track', 'tracking', 1], ['pickup-time', 'pickup', 0], ['price-list', 'prices', 0], ['route-plan', 'routes', 0]];
  // a label: a small note with a hole
  Z.tagW = function (s, z) { z = z || 21; return s.replace(/<[^>]+>/g, '').length * z * .602 + z * 2.1; };
  Z.tagArt = function (x, y, s, kind, z, w) { z = z || 21; var c = { '': ['#E6EFFC', '#4F7DB8', INK], ok: ['#DDF0E3', C.OK, C.OKT], bad: ['#FBE4DC', C.BAD, C.BADT], none: ['#FFF6F3', C.BAD, C.BADT], grey: ['#EEF0F4', '#9AA5B8', C.MUT] }[kind || ''], h = z * 1.75, a; w = w || Z.tagW(s, z); a = x - w / 2;
    return '<g>' + R(a, y - h / 2, w, h, z * .42, c[0], c[1], 2, kind === 'none' ? '7 6' : 0) + '<circle class="own" cx="' + (a + z * .75) + '" cy="' + y + '" r="' + z * .22 + '" fill="#fff" stroke="' + c[1] + '" stroke-width="2"/>' + mn(a + z * 1.45, y + z * .35, s, z, 0, 700, c[2]) + '</g>'; };
  Z.tag = function (x, y, s, kind, o, z, w) { var W = w || Z.tagW(s, z), h = (z || 21) * 1.75; return part(hl(x - W / 2, y - h / 2, W, h, 9) + Z.tagArt(x, y, s, kind, z, w), KP(Object.assign({ now: [] }, o))); };
  // a word in a file, on a colour, with no hole (a label has a hole)
  Z.pill = function (x, y, s, kind, o, z) { z = z || 22; var c = kind === 'bad' ? ['#FBE4DC', C.BAD, C.BADT] : kind === 'ok' ? ['#DDF0E3', C.OK, C.OKT] : ['#E6EFFC', '#4F7DB8', INK], w = s.length * z * .602 + 30, h = z * 1.8; return part(hl(x - w / 2, y - h / 2, w, h, 8) + R(x - w / 2, y - h / 2, w, h, 8, c[0], c[1], 2) + mn(x, y + z * .35, s, z, 'middle', 700, c[2]), KP(Object.assign({ now: [] }, o))); };
  // the way of an app into the cluster: the entrance with Kyverno, and the cluster. y = its upper edge, 190 high. of = options of each: gate, guard, room
  Z.way = function (y, of) { return Z.sheet(470, y, 230, 190, k.known('api', of.guard ? 530 : 585, y + 76, 72) + tx(585, y + 164, 'Entrance', 25, 'middle', 700), of.gate) + (of.guard ? Z.p(k.known('guardrail', 638, y + 76, 72), of.guard) : '') + Z.room(830, y, 354, 190, 'cluster', 'Cluster', of.room); };
  Z.wayAr = function (y, a, b, o, c, dash) { c = c || C.NAVY; return Z.p(Z.ln('M' + a + ',' + y + ' H' + (b - 14), c, 4.5, dash) + '<path class="own" d="M' + b + ',' + y + ' l-17,-10 v20 z" fill="' + c + '"/>', o); };
  // one app: its name, and below it the place of its label
  Z.app = function (x, y, w, name, team, o, o2, kind) { var none = function (q) { return Z.p(Z.tagArt(x + w / 2, y + 66, ' ', 'none', 20, w - 28), q); };
    return part(hl(x, y, w, 92, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="92" rx="13"/>' + k.known('pod', x + 26, y + 26, 30) + mn(x + 48, y + 33, name, 20, 0, 700), KP(Object.assign({ now: [] }, o))) + (team ? Z.p(Z.tagArt(x + w / 2, y + 66, team, kind === undefined ? 'ok' : kind, 20, w - 28), o2 || Object.assign({}, o, { now: [] })) : none(o2 || Object.assign({}, o, { now: [] }))); };
  Z.F4 = [['image', 'Image'], ['test', 'Checks'], ['cluster', 'Cluster files'], ['person', 'Team name']];
  // one row for each of the four things. o[i]: when row i comes; st: '.', 'y' or 'n'
  Z.four = function (x, y, w, st, o, f) { f = f || {}; var H = f.H || 62; return Z.F4.map(function (q, i) { var cy = y + H * i + H / 2 - 4, p = o[i] || o, s = st[i]; return part(hl(x, cy - H / 2 + 5, w, H - 10, 10) + '<rect class="sheet" x="' + x + '" y="' + (cy - H / 2 + 5) + '" width="' + w + '" height="' + (H - 10) + '" rx="10"/>' + (s === 'n' ? R(x, cy - H / 2 + 5, w, H - 10, 10, '#FFF3EF', C.BAD, 2, '8 7') : '') + k.known(q[0], x + 30, cy, H * .6, s === 'n' ? { state: 'off' } : 0) + tx(x + 46 + H * .3, cy + 8, q[1], 23, 0, 650, s === 'n' ? C.BADT : INK) + (s === 'y' ? k.tick(x + w - 28, cy) : s === 'n' ? k.xmark(x + w - 28, cy) : R(x + w - 42, cy - 13, 26, 26, 6, '#fff', '#A9B9D6', 2)), KP(Object.assign({ now: [] }, p))); }).join(''); };
  // an editor with a list of lines: [number, code, options, kind]
  Z.code = function (x, y, w, title, rows, o, h) { var I = Z.ide(x, y, w, h || 62 + rows.length * 33 + 14, title, o); I.s += rows.map(function (r, i) { return I.l(i, r[0], r[1], Object.assign({}, o, r[2]), r[3]); }).join(''); return I; };
  // the look of a person from the store of the cast, in the hands nothing
  Z.coinArt = function (x, y, r, s, c) { c = c || '#B08A3E'; return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + k.twoTone(c) + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r * .8 + '" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.800"/><text x="' + x + '" y="' + (y + r * .3) + '" text-anchor="middle" style="font-size:' + r * .82 + 'px;font-weight:750;fill:#fff">' + s + '</text></g>'; };
  // a server with nothing but its name
  Z.rackAt = function (x, y, w, h, state, name) { return '<g transform="translate(' + x + ' ' + y + ')">' + k.rack(w, h, state, name) + '</g>'; };
  // the bar of a server with ten processors
  Z.fx = function (x, w, n) { return x + w * n / 10; };
  Z.srv = function (x, y, w, h, o) { var i, s = R(x, y, w, h, 12, '#fff', '#5F6F8C', 2.6); for (i = 1; i < 10; i++) s += Z.ln('M' + Z.fx(x, w, i) + ',' + (y + 2) + ' V' + (y + h - 2), '#A9B9D6', 2); return Z.p(s, o); };
  Z.fill = function (x, y, w, h, a, b, c, o, inner) { return Z.p(R(Z.fx(x, w, a) + 2.4, y + 3, w * (b - a) / 10 - 4.8, h - 6, 5, k.twoTone(c)) + (inner || ''), o); };

  // ---- the fridge at work, from the front, with its lower door open. (x, y): its corner; 540 high at w = 300
  Z.box = function (x, y, w, h, name, c, f) { f = f || {}; return '<g class="own"><ellipse cx="' + (x + w / 2) + '" cy="' + (y + h + 1) + '" rx="' + w * .54 + '" ry="5" fill="#5F7393" fill-opacity=".22"/>' + R(x, y, w, h, 10, k.twoTone(c || '#7FA0BE')) + R(x - 4, y - 7, w + 8, 16, 7, k.grad(['#FFFFFF', '#D5DEEA']), '#8A9BB6', 1.4) + '</g>' + (f.bare ? '' : R(x + 10, y + h / 2 - 9, w - 20, 34, 6, '#fff', name ? '#8A9BB6' : f.c || '#A9B9D6', 1.8, name ? 0 : '6 5')) + (name ? tx(x + w / 2, y + h / 2 + 16, name, 22, 'middle', 700, f.t || INK) : ''); };
  Z.fridge = function (x, y, w, h) { var g = k.grad, a = y + 142, i, s = '<ellipse class="own" cx="' + (x + w / 2 + 16) + '" cy="' + (y + h + 6) + '" rx="' + w * .62 + '" ry="13" fill="#5F7393" fill-opacity=".2"/>';
    s += R(x, y, w, h, 24, g(['#FFFFFF', '#CFDAE9']), '#8A9BB6', 2) + R(x + 8, y + 8, w - 16, 122, 16, g(['#FFFFFF', '#E3EAF4']), '#B4C1D6', 1.6) + R(x + w - 34, y + 40, 9, 60, 4, '#8A9BB6');
    s += R(x + 14, a, w - 28, h - 158, 12, g(['#EAF3FC', '#CFE0F2']), '#9FB2CE', 1.8);
    for (i = 1; i < 4; i++) s += R(x + 16, a + (h - 158) * i / 3 - 9, w - 32, 8, 3, '#fff', '#9FB2CE', 1.4);
    s += '<path class="own" d="M' + (x + w - 2) + ',' + (a - 6) + ' l78,24 v' + (h - 158) + ' l-78,-8 z" fill="' + g(['#F6F9FD', '#C3D0E3']) + '" stroke="#8A9BB6" stroke-width="2" stroke-linejoin="round"/>' + [.34, .66].map(function (q) { return Z.ln('M' + (x + w + 8) + ',' + (a + (h - 158) * q) + ' l60,16', '#8A9BB6', 3); }).join('');
    return s; };
  Z.shelf = function (y, h, n) { return y + 142 + (h - 158) * n / 3 - 9; };
  // the two forms of a window: day and night
  Z.win = function (id, x, y, w, h) { var fr = R(x, y, w, h, 8, 'none', '#fff', 9) + R(x - 5, y - 5, w + 10, h + 10, 11, 'none', '#8A9BB6', 2) + Z.ln('M' + (x + w / 2) + ',' + y + ' V' + (y + h) + ' M' + x + ',' + (y + h / 2) + ' H' + (x + w), '#fff', 7);
    return '<g id="' + id + '-d">' + R(x, y, w, h, 8, k.grad(['#BFDDF4', '#EAF5FC'])) + '<circle class="own" cx="' + (x + w * .27) + '" cy="' + (y + h * .27) + '" r="15" fill="#F2D58C"/></g><g id="' + id + '-n">' + R(x, y, w, h, 8, k.grad(['#223257', '#4C5F8C'])) + '<circle class="own" cx="' + (x + w * .74) + '" cy="' + (y + h * .26) + '" r="13" fill="#E9EDF6"/>' + [[.2, .3], [.4, .72], [.15, .8], [.85, .7]].map(function (q) { return '<circle class="own" cx="' + (x + w * q[0]) + '" cy="' + (y + h * q[1]) + '" r="2.400" fill="#E9EDF6"/>'; }).join('') + '</g>' + fr; };

  // ---- the bill of the opening: twelve teams, and one large row
  Z.TEAMS = [['tracking', '3,600'], ['routes', '3,200'], ['addresses', '2,700'], ['pickup', '2,300'], ['drivers', '2,100'], ['prices', '1,900'], ['delivery', '1,700'], ['customs', '1,400'], ['returns', '1,200'], ['depots', '900'], ['print', '600'], ['vans', '400']];
  // a paper that goes on like a receipt: straight sides, small teeth at the lower end
  Z.paper = function (x, y, w, h) { var n = Math.round(w / 18), g = w / n, i, d = 'M' + x + ',' + y + ' H' + (x + w) + ' V' + (y + h); for (i = 0; i < n; i++) d += ' l' + -g / 2 + ',9 l' + -g / 2 + ',-9'; return '<path class="own" d="' + d + ' Z" fill="#fff" stroke="#24345A" stroke-width="1.800" stroke-linejoin="round"/>'; };
  Z.power = function (x, y, z, on) { var c = on ? C.OK : '#8794AE'; return '<g class="own"><rect x="' + (x - z) + '" y="' + (y - z * .5) + '" width="' + z * 2 + '" height="' + z + '" rx="' + z * .5 + '" fill="' + c + '"/><circle cx="' + (x + (on ? 1 : -1) * z * .5) + '" cy="' + y + '" r="' + z * .38 + '" fill="#fff"/></g>'; };
  Z.lock = function (x, y, z, c) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-6,-2 v-5 a6,6 0 0 1 12,0 v5" fill="none" stroke="' + (c || INK) + '" stroke-width="2.800"/><rect x="-10" y="-3" width="20" height="15" rx="3.500" fill="' + (c || INK) + '"/><circle cy="4" r="2.200" fill="#fff"/></g>'; };
  // a parcel with a sticker on it
  Z.parcel = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-60,-30 L0,-56 L60,-30 L0,-4 Z" fill="#E3C9A2" stroke="#8C6A40" stroke-width="1.600" stroke-linejoin="round"/><path d="M-60,-30 L0,-4 V58 L-60,30 Z" fill="#CFAE80" stroke="#8C6A40" stroke-width="1.600" stroke-linejoin="round"/><path d="M60,-30 L0,-4 V58 L60,30 Z" fill="#B9945F" stroke="#8C6A40" stroke-width="1.600" stroke-linejoin="round"/><path d="M-30,-43 L30,-17 L38,-20 L-22,-46 Z" fill="#F1E3CC"/><path d="M10,0 L50,-17 V15 L10,33 Z" fill="#fff" stroke="#4F7DB8" stroke-width="1.800" stroke-linejoin="round"/><path d="M16,5 L44,-7 M16,12 L36,3.500" stroke="#5F6F8C" stroke-width="2.400"/><path d="M17,26 v-6 M21,24.300 v-6 M24,23 v-6 M29,21 v-6 M32,19.700 v-6 M37,17.500 v-6 M41,15.800 v-6" stroke="#1F2A44" stroke-width="1.800"/></g>'; };
})();
