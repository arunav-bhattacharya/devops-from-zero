/* What only this film has. One colour for each source of a value, in all steps: sand = the default of the chart, blue = your own list. Red = a wrong result, green = the cure.
     H.val(x, y, 'text', kind, z)      a value on its colour. (x, y) = the middle of its left edge. H.vw(text, z) = its width. kind: 's' sand, 'b' blue, 'g' green, 'r' red, 'n' grey
     H.list(id, x, y, w, name, rows, o, f)      a list of values: rows = [[key, value, o, kind], ...]. H.L[id][i] = the left middle of value i. value null = a line that is not there
     H.page(id, x, y, w, h, name, rows, o, f)   a page of text: rows = [[before, hole width in letters, after, o], ...]. H.P[id][i] = the left middle of hole i
     H.fly(id, value, kind, z)         a value that can move; in EACH go: H.go(id, mv, from, to, at, state) state 0 = not there, 1 = at its end
     H.box(id, x, y, w, h)             a copy of the shop as a container, version 2.0 or 2.1; H.ver(id, mv, '20', keys), H.put(id, mv, on, at)
     H.rev(id, x, y, w, n, rows, o, f) a note of Helm: a card with its number and its list
     H.mini(id, x, y, w, h, name, o, f)   a file from far: 25 lines as bars
     H.form(...), K.CatKitchen         the order form and the kitchen of steps 4 and 5 */
(function () {
  var k = KIT, t = k.work, part = k.part, KP = t.KP, D = k.tokd, INK = '#1F2A44', E = 'cubic-bezier(.45,0,.2,1)', tx = k.tx, mo = k.mo, H = k.hk = { L: {}, P: {} };
  H.C = { OK: '#2F7D55', BAD: '#8E3A26', SAND: '#7D5F1F', BLUE: '#2457B0', RED: '#C07F6E', GRN: '#7FA487', GR: '#8DA3C4', MUT: '#5B6B85' }; H.E = E;
  var KD = H.KD = { s: ['#F6ECD6', '#C9A456', '#7D5F1F'], b: ['#DCE8FB', '#5E8FDD', '#2457B0'], g: ['#E1F0E6', '#5E9E78', '#1F5B3E'], r: ['#F8E3DC', '#C0664F', '#8E3A26'], n: ['#EEF1F6', '#A9B4C6', '#46536C'] };
  k.VER['2.0'] = '#2F8487'; k.VER['2.1'] = '#7A5FB4';
  H.G = function (q) { return '<tspan fill="#8FE0AE">' + q + '</tspan>'; }; H.R = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; }; H.B = function (q) { return '<tspan fill="#9CC4FF">' + q + '</tspan>'; }; H.S = function (q) { return '<tspan fill="#F0CF86">' + q + '</tspan>'; };
  H.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (i) { go[i] = function (mv) { f(i, mv); }; })(i); return go; };
  var hl = H.hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r + 6) + '"/>'; };
  H.o = function (o, more) { return KP(Object.assign({}, o, more)); };
  // small things from d43
  H.field = function (x, y, w, h, o, f) { f = f || {}; return part(hl(x, y, w, h, 17) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="17" fill="' + (f.c || '#fff') + '" stroke="' + (f.s || '#C3D1E8') + '" stroke-width="2"' + (f.dash ? ' stroke-dasharray="9 8"' : '') + '/>', KP(o)); };
  H.hole = function (x, y, w, h, o, c) { return part('<rect class="own" x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="13" fill="#fff" fill-opacity=".5" stroke="' + (c || '#A9B9D6') + '" stroke-width="2" stroke-dasharray="8 7"/>', KP(Object.assign({ now: [] }, o))); };
  H.one = function (x, y, w, icon, s, o, f) { f = f || {}; var h = f.h || 52, z = f.z || 23, p = icon ? h + 4 : 22; if (k.tw2(s, z, 650) + p + 14 > w) throw new Error('card too narrow: ' + s + ', it needs ' + Math.ceil(k.tw2(s, z, 650) + p + 14)); return part(hl(x, y, w, h, 12) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + (icon ? k.known(icon, x + h / 2 + 3, y + h / 2, h * .66, f.i) : '') + tx(x + p, y + h / 2 + z * .35, s, z, 'start', 650, f.c), KP(o)); };
  H.time = function (x, y, s, o, f) { var w = f && f.w || 150; return part(hl(x, y, w, 56, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="56" rx="13"/><g class="own"><circle cx="' + (x + 32) + '" cy="' + (y + 28) + '" r="16" fill="#fff" stroke="#46536E" stroke-width="3.400"/><path d="M' + (x + 32) + ',' + (y + 18) + ' v10 l7,5" fill="none" stroke="#46536E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>' + tx(x + 58, y + 38, s, 27, 'start', 700), KP(o)); };
  H.say = function (x, y, s, z, o, c, a, w) { return t.txt(x, y, s, o, { a: a || 'start', s: 'font-size:' + z + 'px;font-weight:' + (w || 650) + (c ? ';fill:' + c : '') }); };
  H.sum = function (x, y, list, z) { var s = ''; list.forEach(function (q) { s += part(tx(x, y, q[0], z, 'start', 700, q[2]), KP(q[1])); x += k.tw2(q[0], z, 700) + z * .36; }); return s; };
  H.cmds = function (x, y, w, rows, g) { return rows.map(function (q, i) { return t.cmd(x + 12, y + 68 + i * (g || 34), w - 24, q[0], Object.assign({ now: [] }, q[1]), q[2]); }).join(''); };
  H.src = function (x, y, w, rows, g) { return rows.map(function (q, i) { return t.src(x + 12, y + 74 + i * (g || 36), w - 24, q[0], q[1], Object.assign({ now: [] }, q[2]), q[3]); }).join(''); };
  H.Y = function (a, b) { return D.k(a) + ':' + (b === undefined ? '' : ' ' + b); };
  H.V = function (s) { return k.apart('{{ .Values.' + s + ' }}'); };

  H.duo2 = function (x, y, w, a, b, o) { return part(H.hl(x, y, w, 110, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="110" rx="13"/>' + tx(x + 22, y + 46, a, 26, 'start', 700) + tx(x + 22, y + 84, b, 24), KP(o)); };
  // ---- a value on its colour
  H.vw = function (s, z) { return String(s).length * z * .602 + z * .8; };
  H.val = function (x, y, s, q, z) { var c = KD[q || 'b'], w = H.vw(s, z), h = z * 1.42; return '<g class="own"><rect x="' + x + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + z * .36 + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="' + Math.max(1.8, z * .07) + '"/>' + mo(x + z * .4, y + z * .345, s, z, 'start', 700, c[2]) + '</g>'; };
  H.slot = function (x, y, w, z, c) { var h = z * 1.42; return '<rect class="own" x="' + x + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + z * .36 + '" fill="#F7F9FD" stroke="' + (c || '#7F93B6') + '" stroke-width="' + Math.max(2, z * .07) + '" stroke-dasharray="' + z * .32 + ' ' + z * .26 + '"/>'; };
  H.fly = function (id, s, q, z, o) { return part('<g id="' + id + '">' + H.val(0, 0, s, q, z) + '</g>', Object.assign({ on: 0, cls: 'keep' }, o)); };
  H.go = function (id, mv, from, to, at, st, ms) { if (!mv || at === undefined) { k.fly(id, false, [[0, st ? to : from, st ? 1 : 0]]); return; } k.fly(id, mv, [[0, from, 0], [at, from, 0], [at + 140, from, 1, E], [at + 140 + (ms || 800), to, 1]]); };

  // ---- the head of a card: a coloured band with a sign and a name
  var band = function (x, y, w, c, h) { return '<path d="M' + (x + 1) + ',' + (y + h) + ' V' + (y + 13) + ' a12,12 0 0 1 12,-12 H' + (x + w - 13) + ' a12,12 0 0 1 12,12 V' + (y + h) + ' Z" fill="' + c + '"/>'; };
  H.listH = function (n, f) { f = f || {}; return (f.hd || 46) + n * (f.rh || 38) + 10; };
  H.list = function (id, x, y, w, name, rows, o, f) {
    f = f || {}; var z = f.z || 21, rh = f.rh || 38, hd = f.hd || 46, q0 = f.kind || 'b', h = f.h || H.listH(rows.length, f), c = KD[q0], s, A = H.L[id] = [];
    s = part(hl(x, y, w, h, 13) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13" fill="#fff" stroke="' + c[1] + '" stroke-width="2.200"/>' + band(x, y, w, c[0], hd - 2) + '</g>' + (f.icon === 0 ? '' : k.known(f.icon || 'document', x + 28, y + hd / 2, 32, { c: q0 === 's' ? '#B08A3E' : 0 })) + (f.mono === 0 ? tx : mo)(x + (f.icon === 0 ? 18 : 52), y + hd / 2 + 7.5, name, f.nz || 21, 'start', 700) + (f.tag ? tx(x + w - 16, y + hd / 2 + 7.5, f.tag, 20, 'end', 650, c[2]) : ''), KP(o));
    rows.forEach(function (r, i) { var cy = y + hd + 4 + rh * (i + .5), kx = x + 18, vx = kx + (r[0].length + 2) * z * .602; A.push([vx, cy]); if (r[1] === null) { s += part('<path class="own" d="M' + kx + ',' + cy + ' H' + (x + w - 24) + '" stroke="' + (r[3] || '#C3CDDD') + '" stroke-width="2.600" stroke-dasharray="9 8" stroke-linecap="round"/>', KP(Object.assign({}, o, { now: [] }, r[2]))); return; }
      s += part('<rect class="hl" x="' + (x + 7) + '" y="' + (cy - rh / 2 + 1) + '" width="' + (w - 14) + '" height="' + (rh - 2) + '" rx="8"/>' + mo(kx, cy + z * .345, r[0] + ':', z, 'start', 600) + H.val(vx, cy, r[1], r[3] || q0, z), KP(Object.assign({}, o, { now: [] }, r[2]))); });
    return s;
  };
  // the four values of the bookshop
  H.PROD = [['copies', '6'], ['memory', '256Mi'], ['text', 'Free delivery for books'], ['version', '"2.0"']]; H.DEF = [['copies', '1'], ['memory', '128Mi'], ['text', 'Welcome'], ['version', '"2.0"']];
  H.rows = function (L, f) { return L.map(function (r, i) { var q = f ? f(r, i) : 0; return [r[0], r[1], q || {}]; }); };

  // ---- a page of text, with or without holes. row: [before, letters of the hole (0 = none), after, o]
  H.page = function (id, x, y, w, h, name, rows, o, f) {
    f = f || {}; var z = f.z || 24, hd = f.hd || 50, rh = f.rh || (h - hd - 16) / rows.length, s, A = H.P[id] = [], g = z * .602;
    s = part(hl(x, y, w, h, 12) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/><g class="own">' + band(x, y, w, f.c || '#E9EEF7', hd - 2) + '</g>' + k.known(f.icon || 'source', x + 28, y + hd / 2, 34) + (f.names ? '' : (f.mono === 0 ? tx : mo)(x + 54, y + hd / 2 + 8, name, 22, 'start', 700)), KP(o));
    rows.forEach(function (r, i) { var cy = y + hd + 8 + rh * (i + .5), hx = x + 24 + r[0].length * g, hw = r[1] ? r[1] * g + z * .8 : 0; A.push([hx, cy]);
      s += part('<rect class="hl" x="' + (x + 8) + '" y="' + (cy - Math.min(rh, z * 2) / 2 + 1) + '" width="' + (w - 16) + '" height="' + (Math.min(rh, z * 2) - 2) + '" rx="8"/>' + mo(x + 24, cy + z * .345, r[0], z, 'start', 600) + (r[1] ? H.slot(hx + 3, cy, hw, z) : '') + (r[2] ? mo(hx + (r[1] ? hw + 8 : 0), cy + z * .345, r[2], z, 'start', 600) : ''), KP(Object.assign({}, o, { now: [] }, r[3]))); });
    return s;
  };
  H.HOLES = [['replicas: ', 1], ['image: bookshop:', 3], ['value: "', 23, '"'], ['memory: ', 5]];

  // ---- a file from far: its 25 lines as bars. f.mark: { line: [colour, width share] }, f.text: { line: 'words' }
  H.IND = [0, 0, 0, 1, 0, 1, 1, 2, 3, 1, 2, 3, 4, 2, 3, 4, 5, 5, 6, 7, 5, 6, 5, 6, 6]; H.LEN = [18, 16, 9, 14, 5, 11, 9, 12, 13, 9, 9, 7, 13, 5, 11, 12, 19, 4, 12, 26, 10, 22, 15, 34, 16];
  H.bar = function (x, y, w, i, g, c, ln) { var u = (w - 36) / 48; return '<rect x="' + (x + 18 + H.IND[i] * 2 * u) + '" y="' + (y - g * .24) + '" width="' + (ln || H.LEN[i]) * u + '" height="' + g * .48 + '" rx="' + g * .2 + '" fill="' + (c || '#C6D1E4') + '"/>'; };
  H.miniY = function (y, h, i, hd) { hd = hd === undefined ? 44 : hd; return y + hd + 8 + (h - hd - 16) / 25 * (i - .5); };
  H.mini = function (x, y, w, h, name, o, f) {
    f = f || {}; var hd = f.hd === undefined ? 44 : f.hd, g = (h - hd - 16) / 25, s = '', i, m = f.mark || {}, skip = f.skip || [];
    for (i = 0; i < 25; i++) if (skip.indexOf(i + 1) < 0) s += H.bar(x, y + hd + 8 + g * (i + .5), w, i, g, m[i + 1]);
    return part(hl(x, y, w, h, 12) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/><g class="own">' + (hd ? band(x, y, w, '#E9EEF7', hd - 2) : '') + s + '</g>' + (hd ? (f.icon === 0 ? '' : k.known('source', x + 26, y + hd / 2, 30)) + mo(x + (f.icon === 0 ? 14 : 48), y + hd / 2 + 7, name, f.nz || 20, 'start', 700) : ''), KP(o));
  };

  // ---- a copy of the shop
  H.box = function (id, x, y, w, h, o, f) { f = f || {}; var ph = Math.min(44, h - 22), pw = Math.min(w - 26, f.pw || 112);
    return part('<g id="' + id + '">' + ['20', '21'].map(function (v, i) { var n = v === '20' ? '2.0' : '2.1'; return '<g id="' + id + '-' + v + '" opacity="' + (i ? 0 : 1) + '">' + k.crate(x, y, w, h, '', { c: '#6F93B8' }) + '<g class="own"><rect x="' + (x + w / 2 - pw / 2) + '" y="' + (y + h / 2 - ph / 2) + '" width="' + pw + '" height="' + ph + '" rx="8" fill="#fff"/></g>' + k.known('bookshop', x + w / 2 - pw / 2 + ph * .55, y + h / 2, ph * .72) + tx(x + w / 2 + pw / 2 - 10, y + h / 2 + 8, n, 23, 'end', 750, k.VER[n]) + '</g>'; }).join('') + '<g class="own"><circle cx="' + (x + w - 15) + '" cy="' + (y + 17) + '" r="9" fill="#fff"/><circle cx="' + (x + w - 15) + '" cy="' + (y + 17) + '" r="6.500" fill="#38B26A"/></g></g>', Object.assign({ on: 0, cls: 'keep' }, o)); };
  H.ver = function (id, mv, start, keys) { k.svTurn(id + '-', ['20', '21'], mv, start, keys); };
  H.put = function (id, mv, on, at) { if (!mv || at === undefined) { k.see(id, on); return; } k.fly(id, mv, on ? [[0, [0, -26], 0], [at, [0, -26], 0], [at + 160, [0, -20], 1, E], [at + 600, [0, 0], 1]] : [[0, [0, 0], 1, E], [at, [0, 0], 1, E], [at + 420, [0, 30], 0]]); };
  // six places in a row, or a block; n0 copies stand there
  H.six = function (id, x, y, w, h, g, o, f) { var s = '', i, cols = f && f.cols || 6, cw = (w - g * (cols - 1)) / cols; for (i = 0; i < 6; i++) { var X = x + i % cols * (cw + g), Y = y + Math.floor(i / cols) * (h + g); s += H.hole(X, Y, cw, h, o) + H.box(id + i, X, Y, cw, h, o, f); } return s; };
  // so many copies stand there; keys: [[ms, number], ...]
  H.sixTo = function (id, mv, n, keys, ver, vk) { for (var i = 0; i < 6; i++) { var q = (keys || []).filter(function (w) { return (i < n) !== (i < w[1]); })[0], end = keys && keys.length ? keys[keys.length - 1][1] : n; if (mv && q) H.put(id + i, mv, i < q[1], q[0] + 110 * (i < q[1] ? i : 5 - i)); else H.put(id + i, false, i < end); H.ver(id + i, mv, ver || '20', (vk || []).map(function (z) { return [z[0] + i * 90, z[1]]; })); } };

  // ---- a note of Helm: a card with its number
  H.revH = function (n, f) { return 52 + n * (f && f.rh || 32) + 10; };
  H.rev = function (id, x, y, w, n, rows, o, f) { f = f || {}; var z = f.z || 20, rh = f.rh || 32, h = f.h || H.revH(rows.length, f), pale = f.pale, s, A = H.L[id] = [], c = pale ? '#9AA5B8' : '#5C6BA8';
    s = hl(x, y, w, h, 13) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13" fill="' + (pale ? '#F5F6F9' : '#fff') + '" stroke="' + c + '" stroke-width="2.400"/>' + band(x, y, w, pale ? '#E9ECF2' : '#E4E7F6', 46) + '<circle cx="' + (x + 28) + '" cy="' + (y + 24) + '" r="17" fill="' + c + '"/></g>' + tx(x + 28, y + 32, n, 23, 'middle', 750, '#fff') + tx(x + 54, y + 32, f.name || 'Revision ' + n, 22, 'start', 700);
    s = part(s, KP(o)); if (!f.hide) s += part(rows.map(function (r, i) { var cy = y + 54 + rh * (i + .5), vx = x + 16 + (r[0].length + 2) * z * .602; A.push([vx, cy]); return r[1] === null ? '<path class="own" d="M' + (x + 16) + ',' + cy + ' H' + (x + w - 24) + '" stroke="#C3CDDD" stroke-width="2.600" stroke-dasharray="9 8" stroke-linecap="round"/>' : mo(x + 16, cy + z * .345, r[0] + ':', z, 'start', 600) + H.val(vx, cy, r[1], r[2] || 'b', z); }).join(''), KP(Object.assign({}, o, { now: [] }, f.ro)));
    return s;
  };

  // ---- small pictures
  H.eq = function (x, y, z, c) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + z + '" fill="' + (c || '#3F8F5F') + '"/><path d="M' + (x - z * .45) + ',' + (y - z * .2) + ' h' + z * .9 + ' M' + (x - z * .45) + ',' + (y + z * .22) + ' h' + z * .9 + '" stroke="#fff" stroke-width="' + z * .19 + '" stroke-linecap="round"/></g>'; };
  H.ask = function (x, y, z, c) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + z + '" fill="' + (c || '#6E7FA3') + '"/></g>' + tx(x, y + z * .5, '?', z * 1.4, 'middle', 750, '#fff'); };
  // a phone that rings
  H.call = function (x, y, z, c) { var a = function (r) { return 'M' + (x + z * .72 + r) + ',' + (y - r * .9) + ' q' + r * .7 + ',' + r * .9 + ' 0,' + r * 1.8 + ' M' + (x - z * .72 - r) + ',' + (y - r * .9) + ' q' + -r * .7 + ',' + r * .9 + ' 0,' + r * 1.8; }; return k.known('phone', x, y, z, c ? { c: c } : 0) + '<path class="own" d="' + a(z * .14) + ' ' + a(z * .32) + '" fill="none" stroke="' + (c || '#46536C') + '" stroke-width="' + z * .065 + '" stroke-linecap="round"/>'; };
  H.cut = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><g fill="none" stroke="#2F6FD8" stroke-width="5"><circle cx="-13" cy="30" r="9"/><circle cx="13" cy="30" r="9"/></g><path d="M-8,23 L10,-30 M8,23 L-10,-30" stroke="#5F6F8C" stroke-width="6" stroke-linecap="round"/><circle r="3" cy="-1" fill="#fff"/></g>'; };
  H.man = function (x, y, z, c) { return '<circle cx="' + x + '" cy="' + (y - z * .24) + '" r="' + z * .2 + '" fill="' + c + '"/><path d="M' + (x - z * .33) + ',' + (y + z * .42) + ' v' + -z * .1 + ' a' + z * .33 + ',' + z * .3 + ' 0 0 1 ' + z * .66 + ',0 v' + z * .1 + ' z" fill="' + c + '"/>'; };
  H.crowd = function (x, y, cols, n, z, c) { var s = '', i; for (i = 0; i < n; i++) s += H.man(x + z * (i % cols + .5), y + z * (Math.floor(i / cols) + .5), z, c || '#3A5C94'); return '<g class="own">' + s + '</g>'; };
  // an order: a small slip of paper
  H.slip = function (x, y, z, c) { return '<g class="own"><rect x="' + (x - z * .42) + '" y="' + (y - z * .5) + '" width="' + z * .84 + '" height="' + z + '" rx="' + z * .12 + '" fill="' + (c || '#fff') + '" stroke="#4F74B8" stroke-width="' + Math.max(1.4, z * .06) + '"/><path d="M' + (x - z * .22) + ',' + (y - z * .18) + ' h' + z * .44 + ' M' + (x - z * .22) + ',' + (y + z * .08) + ' h' + z * .3 + '" stroke="#4F74B8" stroke-width="' + Math.max(1.4, z * .08) + '" stroke-linecap="round"/></g>'; };
  // the mark of a chart on a folder: name and number
  H.tag = function (x, y, s, z, c) { var w = k.tw2(s, z, 700) + z; return '<g class="own"><rect x="' + x + '" y="' + (y - z * .78) + '" width="' + w + '" height="' + z * 1.56 + '" rx="' + z * .42 + '" fill="' + (c || '#2F6FD8') + '"/></g>' + tx(x + z * .5, y + z * .35, s, z, 'start', 700, '#fff'); };

  // ---- the form: a paper with lines, the wishes in blue. rows: [[name, value or '', o of the value], ...]
  H.form = function (x, y, w, title, rows, o, f) { f = f || {}; var rh = f.rh || 62, z = f.z || 26, hd = f.hd || 58, h = hd + rows.length * rh + 14, s = hl(x, y, w, h, 8) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#FFFDF8" stroke="#C9B89A" stroke-width="2"/><path d="M' + (x + 20) + ',' + (y + hd - 6) + ' H' + (x + w - 20) + '" stroke="#C9B89A" stroke-width="2.400"/></g>' + tx(x + 22, y + hd - 20, title, z, 'start', 700), v = '';
    rows.forEach(function (r, i) { var cy = y + hd + rh * (i + 1) - 12, x0 = x + w * (f.at || .42); s += tx(x + 22, cy - 3, r[0], z, 'start', 600) + '<path class="own" d="M' + x0 + ',' + cy + ' H' + (x + w - 22) + '" stroke="#A9B4C6" stroke-width="2"/>'; if (r[1]) v += part(tx(x0 + 12, cy - 8, r[1], z * 1.15, 'start', 700, '#2457B0'), KP(Object.assign({}, o, { now: [] }, r[2]))); });
    return part(s, KP(o)) + v; };
  H.formH = function (n, f) { return (f && f.hd || 58) + n * (f && f.rh || 62) + 14; };
})();
/* The kitchen of the catalogue. (x, y) = the middle of its floor. door: 'white' | 'blue', drawers: 1 | 6, oven: 'small' | 'large' */
(function () {
  var P = PRO, K = P.K, Q = P.Q, r = P.r, box = P.box, onU = P.onU, BODY = { t: '#F4F1EB', l: '#EDE8DF', r: '#D5CCBE' }, O = ' stroke="#3A4866" stroke-opacity=".5" stroke-width="1.1"';
  var R = function (a, b, w, h, f, q) { return '<rect x="' + a + '" y="' + b + '" width="' + w + '" height="' + h + '" rx="' + (q || 1.4) + '" fill="' + f + '"' + O + '/>'; }, L = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#5F6F8C') + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>'; };
  K.CatKitchen = function (x, y, o) {
    o = o || {}; var U = 104, V = 44, H = 104, c = o.door === 'blue' ? '#6C97DA' : '#FFFFFF', dr = '#F3E7D3', g = '', s, u, i, Z = 40;
    g = r(-14, 12, 34, 30, '#D6E2F0', { s: 1, rx: 1 }) + '<path d="M3,12 V42" stroke="#F7F5F1" stroke-width="2"/>';
    s = P.room(x, y, U, V, H, P.T.sage, g, r(-26, 22, 34, 34, '#D6E2F0', { s: 1, rx: 1 }), null);
    // the cupboards on the wall
    [[-98, -26], [28, 98]].forEach(function (q) { s += box(x, y, q[0], q[1], 26, 42, 62, 92, BODY) + '<g transform="' + onU(x, y, 26, 92) + '">'; for (i = 0; i < 2; i++) { var w = (q[1] - q[0]) / 2; s += R(q[0] + 2 + i * w, 2, w - 4, 26, c) + L('M' + (q[0] + (i ? w + 7 : w - 7)) + ',17 v7'); } s += '</g>'; });
    // the counter
    s += box(x, y, -98, 98, 14, 42, 0, Z, BODY) + box(x, y, -100, 100, 12, 42, Z, Z + 3, P.OAK) + '<g transform="' + onU(x, y, 14, Z) + '">';
    if (o.drawers === 6) for (i = 0; i < 6; i++) { u = -95 + i % 2 * 34; s += R(u, 2 + Math.floor(i / 2) * 12, 32, 10.6, dr) + L('M' + (u + 10) + ',' + (7.3 + Math.floor(i / 2) * 12) + ' h12', '#8A6A3C', 2.4); }
    else s += R(-95, 2, 66, 10.6, dr) + L('M-70,7.300 h16', '#8A6A3C', 2.4) + R(-95, 14, 32, 23, c) + R(-61, 14, 32, 23, c) + L('M-68,18 v7 M-56,18 v7');
    if (o.oven === 'large') s += R(-25, 1.500, 48, 36.500, '#46536C') + R(-20, 11, 38, 22, '#E9A778') + L('M-18,6.500 h34', '#DCE3EE', 2.6); else s += R(-25, 2, 48, 36, '#EDE8DF') + R(-13, 4, 24, 18, '#46536C') + R(-10, 10, 18, 9, '#E9A778') + L('M-8,7 h14', '#DCE3EE', 1.8);
    s += R(27, 2, 33, 35, c) + R(62, 2, 33, 35, c) + L('M54,7 v8 M68,7 v8') + '</g>';
    var a = Q(x, y, 62, 34, Z + 3), b = Q(x, y, 0, 28, Z + 3); s += '<path d="M' + a[0] + ',' + a[1] + ' v-14 q0,-5 -5,-3 l-5,3" fill="none" stroke="#8792A8" stroke-width="4" stroke-linecap="round"/><ellipse cx="' + b[0] + '" cy="' + b[1] + '" rx="15" ry="7" fill="#46536C"/><path d="M' + (b[0] - 11) + ',' + (b[1] - 13) + ' v11 q11,7 22,0 v-11 Z" fill="#C07F6E" stroke="#3A4866" stroke-opacity=".5"/><ellipse cx="' + b[0] + '" cy="' + (b[1] - 13) + '" rx="11" ry="4" fill="#E3C6BD" stroke="#3A4866" stroke-opacity=".5"/>';
    return s;
  };
  // places in it, for a label: k.kitAt(X, Y, f, 'drawer' | 'oven' | 'door')
  KIT.kitAt = function (X, Y, f, w) { var q = { drawer: [-62, 14, 33], oven: [-1, 14, 27], door: [80, 26, 78], low: [78, 14, 18] }[w], p = Q(0, 0, q[0], q[1], q[2]); return [X + f * p[0], Y + f * p[1]]; };
})();
