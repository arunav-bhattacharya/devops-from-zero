/* What only this film has: two laptops, each with a notebook (the state), and Docker with two real databases between them (H.strip); the shop with its orders; the clerk of the library with the shelf (steps 4 and 5);
   the stock books of the opening (k.book33). H = k.h33 has the small helpers that each scenes file uses. */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, P = PRO, K = P.K, L = k.when, H = k.h33 = {}, g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; };
  k.known.add('teashop', 'Teashop', '#5E8A5A', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17 9h1.500a3 3 0 0 1 0 6H17"/><path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M8 2.500c-1 1.200 1 1.800 0 3M12.500 2.500c-1 1.200 1 1.800 0 3"/></g>');
  k.known.add('lock33', 'Lock', '#1F5FA8', '<g fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><rect x="-5.500" y="-1" width="11" height="7.500" rx="1.600" fill="#fff"/><path d="M-3.600,-1 V-3.400 a3.600,3.600 0 0 1 7.200,0 V-1"/></g>');
  k.known.add('unlock33', 'Open lock', '#5F6F8C', '<g fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><rect x="-5.500" y="-1" width="11" height="7.500" rx="1.600"/><path d="M-3.600,-1 V-4.400 a3.600,3.600 0 0 1 6.900,-1.300"/></g>');

  // the options of part(): sentence, word, highlights, end
  var o = H.o = function (on, w, now, off) { return { on: on, wait: w, now: now || [], off: off }; };
  H.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // a thing with an id goes away (or comes) in sentence b at a word, by the way d; before it the thing is there, after it not. For a coming thing: come = 1
  H.move = function (id, n, mv, b, at, d, ms, come) { var a = [come ? d : [0, 0], come ? 0 : 1], z = [come ? [0, 0] : d, come ? 1 : 0]; if (n < b) k.fly(id, false, [[0, a[0], a[1]]]); else if (n > b || !mv) k.fly(id, false, [[0, z[0], z[1]]]); else k.fly(id, mv, [[0, a[0], a[1]], [at, a[0], come ? 1 : a[1], 'cubic-bezier(.45,0,.2,1)'], [at + (ms || 700), z[0], z[1]]]); };
  // a group stands d lower until sentence b, when the next things come below it
  H.down = function (id, b, d, max) { return H.each(max, function (n, mv) { if (n === b && mv) k.fly(id, mv, [[0, [0, d], 1, 'cubic-bezier(.45,0,.2,1)'], [480, [0, 0], 1]]); else k.fly(id, false, [[0, [0, n < b ? d : 0], 1]]); }); };
  H.both = function (a, b) { var g = {}; Object.keys(a).forEach(function (n) { g[n] = function (mv) { a[n](mv); b[n](mv); }; }); return g; };
  H.mono = function (x, y, s, z, f) { f = f || {}; return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (f.a ? ' text-anchor="' + f.a + '"' : '') + ' style="font-size:' + (z || 20) + 'px;font-weight:' + (f.b || 600) + ';fill:' + (f.c || '#1F2A44') + '">' + s + '</text>'; };
  H.box = function (x, y, w, h, s, op, r) { r = r || 14; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r + 6) + '"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '"/>' + s, KP(op)); };
  H.ghost = function (x, y, w, h, s, op, bad) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" fill-opacity=".6" stroke="' + (bad ? '#B4553F' : '#8EA3C6') + '" stroke-width="2.4" stroke-dasharray="9 8"/>' + (s ? text(x + w / 2, y + h / 2 + 9, s, { a: 'middle', c: bad ? 'badt' : 'k' }) : ''), KP(op)); };
  H.face = function (x, y, z, who) { return '<g class="obj">' + k.ink.portrait(x, y, z, who, 1, {}) + '</g>'; };
  H.mid = function (x, y, s, z, w, c) { return text(x, y, s, { a: 'middle', s: 'font-size:' + (z || 24) + 'px;font-weight:' + (w || 650) + (c ? ';fill:' + c : '') }); };
  H.GOOD = '#2B6B49'; H.BAD = '#8E3A26';
  H.RED = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }; H.OK = function (s) { return '<tspan fill="#6FD38F">' + s + '</tspan>'; }; H.YES = '  Enter a value: <tspan font-weight="700" fill="#6FD38F">yes</tspan>';

  // the terminal of a person: H.term('Zoe', x, y, w, h, op); its lines: H.out(i, text, op, bad, gap) go into the last one that was drawn
  k.idle = function () { return '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>'; };
  var PEND = null; H.idle = function (op, c, s) { if (PEND && /^\$ /.test(s) && typeof op.wait === 'string' && op.on >= PEND.on) { var p = PEND; PEND = null; return c(k.idle(), Object.assign({}, p, { now: [], off: op.on + op.wait })); } PEND = null; return ''; };      // the prompt waits until the first command
  var TM = [96, 92, 800];
  H.term = function (who, x, y, w, h, op) { TM = [x, y, w]; PEND = op; return t.term(x, y, w, h, who ? 'Terminal of ' + who : 'Terminal', op); };
  H.at = function (x, y, w) { TM = [x, y, w]; };
  H.out = function (i, s, op, bad, gap) { return (i === 0 ? H.idle(op, function (q, u) { return t.cmd(TM[0] + 10, TM[1] + 64, TM[2] - 20, q, u); }, s) : '') + t.cmd(TM[0] + 10, TM[1] + 64 + i * (gap || 30), TM[2] - 20, s, op, bad); };
  H.type = function (id, i, s, op, at, ms) { return t.typ(id, TM[0] + 10, TM[1] + 64 + i * 30, TM[2] - 20, s, op, at, ms || 44); };

  // the three numbers of a plan in one row, w x 112: H.three(x, y, w, [1, 0, 1], op, [now, now, now], f). f.imp: a fourth number before them, "to import"
  H.three = function (x, y, w, n, op, now, f) {
    f = f || {}; var C = [['add', '#3F8F5F'], ['change', '#B07A1E'], ['destroy', '#B4553F']], q = C.map(function (c, i) { return [n[i], c[0], c[1], now && now[i]]; }), s = part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="124" rx="18"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="112" rx="14"/>', KP(Object.assign({}, op, { now: [] })));
    if (f.imp !== undefined) q.unshift([f.imp, 'import', '#2F6FD8', f.now]); var W = (w - 16) / q.length;
    q.forEach(function (c, i) { var cx = x + 8 + W * (i + .5), z = c[0] === 0; s += part('<rect class="hl" x="' + (cx - W / 2 + 3) + '" y="' + (y + 6) + '" width="' + (W - 6) + '" height="100" rx="12"/><g class="own"><rect x="' + (cx - 28) + '" y="' + (y + 13) + '" width="56" height="56" rx="15" fill="' + (z ? '#E4E9F1' : k.twoTone(c[2])) + '"/><text x="' + cx + '" y="' + (y + 52.5) + '" text-anchor="middle" style="font-size:32px;font-weight:700;fill:' + (z ? '#5A6884' : '#fff') + '">' + c[0] + '</text></g>' + H.mid(cx, y + 96, 'to ' + c[1], 21, 650), KP(Object.assign({}, op, { now: c[3] || [] }))); });
    return s;
  };

  // ---- the orders
  H.MORN = [1038, 1039, 1040, 1041]; H.NOON = [1042, 1043, 1044];
  // one order: a small paper, w x 30. c: 'bad' red, 'ok' green
  H.chip = function (x, y, n, op, c, f) { f = f || {}; var w = f.w || 54, h = f.h || 30, z = f.z || 21, q = { bad: ['#FBEEEA', '#B4553F', '#8E3A26'], ok: ['#E6F4EA', '#3F8F5F', '#1F5B3E'] }[c] || ['#FFFDF6', '#B9A77C', '#1F2A44']; return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 3) + '" y="' + (y - 3) + '" width="' + (w + 6) + '" height="' + (h + 6) + '" rx="8"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="1.6"/><text x="' + (x + w / 2) + '" y="' + (y + h / 2 + z * .35) + '" text-anchor="middle" style="font-size:' + z + 'px;font-weight:650;fill:' + q[2] + '">' + n + '</text></g></g>', KP(op)); };

  // ---- the two databases. H.db(x, y, w, h, 'calm' | 'brave', op, f): a container with a plate. f.id: for a movement, f.state, f.noid
  H.DB = { calm: ['tea-db-calm-owl', '4b8d1bc0ec35'], brave: ['tea-db-brave-fox', 'fe8419f9b6c4'] };
  H.db = function (x, y, w, h, who, op, f) {
    f = f || {}; var d = H.DB[who], nm = f.name || d[0], z = f.z || (w < 200 ? 20.5 : 22), id = f.noid ? '' : d[1], ph = id ? 60 : 40; if (k.tw2(nm, z, 650) + 8 > w - 12) throw new Error('db too narrow: ' + nm + ' ' + w);
    return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="15"/>' + k.crate(x, y, w, h, '', { state: f.state, c: f.c }) + '<g class="own"><rect x="' + (x + 7) + '" y="' + (y + 13) + '" width="' + (w - 14) + '" height="' + ph + '" rx="8" fill="#fff"/><text x="' + (x + w / 2) + '" y="' + (y + 40) + '" text-anchor="middle" style="font-size:' + z + 'px;font-weight:700;fill:' + (f.state === 'dead' ? H.BAD : '#1F2A44') + '">' + nm + '</text>' + (id ? H.mono(x + w / 2, y + 65, id, 20, { a: 'middle', b: 500 }) : '') + '</g></g>', KP(op));
  };

  // ---- the state: a page of a notebook with rings. rows: [[text, 'mono' | 'big' | 'k', op, colour], ...]
  H.nb = function (x, y, w, h, title, op, f) {
    f = f || {}; var i, s = '', n = Math.floor((w - 40) / 28), c = f.c === 'bad' ? ['#FDF1ED', '#B4553F', '#EBC8BD'] : f.c === 'ok' ? ['#F2FAF4', '#3F8F5F', '#BFDDC9'] : ['#FFFDF6', '#B9A77C', '#D9CBA4']; for (i = 0; i < n; i++) s += '<path d="M' + (x + 20 + i * (w - 40) / (n - 1)) + ',' + (y - 6) + ' v13" stroke="#7D8CA8" stroke-width="4" stroke-linecap="round"/>';
    return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="15"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8" filter="url(#lift)"/><g class="own">' + s + '</g>' + text(x + 16, y + 36, title, { s: 'font-size:22px;font-weight:700' }) + (f.right ? text(x + w - 14, y + 36, f.right, { a: 'end', c: 'k', s: 'font-size:20px' }) : '') + '<path class="own" d="M' + (x + 14) + ',' + (y + 48) + ' H' + (x + w - 14) + '" stroke="' + c[2] + '" stroke-width="1.6"/>' + (f.inner || '') + '</g>', KP(op));
  };
  // a row in it, with its highlight
  H.row = function (x, y, w, s, op, f) { f = f || {}; return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x + 6) + '" y="' + (y - 21) + '" width="' + (w - 12) + '" height="30" rx="7"/>' + (f.big ? text(x + 16, y + 2, s, { s: 'font-size:26px;font-weight:700' + (f.c ? ';fill:' + f.c : '') }) : f.sans ? text(x + 16, y, s, { s: 'font-size:22px' + (f.c ? ';fill:' + f.c : ''), c: f.c ? '' : 'k' }) : H.mono(x + 16, y, s, 20, { b: f.b || 600, c: f.c })) + '</g>', KP(op)); };

  // ---- a laptop, w x h with its foot; at its top the face and the name of its owner. The notebook stands in it at H.IN(x, y)
  H.lap = function (x, y, w, h, who, op, f) {
    f = f || {}; return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 8) + '" y="' + (y - 7) + '" width="' + (w + 16) + '" height="' + (h + 13) + '" rx="20"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (h - 10) + '" rx="14" fill="#46536E"/><rect x="' + (x + 6) + '" y="' + (y + 6) + '" width="' + (w - 12) + '" height="' + (h - 22) + '" rx="9" fill="#EDF2FA"/><path d="M' + (x - 8) + ',' + (y + h - 11) + ' h' + (w + 16) + ' l-7,11 h-' + (w + 2) + ' Z" fill="#A9B2C4" stroke="#8792A8" stroke-width="1.2" stroke-linejoin="round"/></g>' + H.face(x + 32, y + 45, .4, who) + text(x + 56, y + 36, f.title || (who === 'Tom' ? 'Laptop of Tom' : 'Laptop of Zoe'), { s: 'font-size:22px;font-weight:650' }) + (f.inner || '') + '</g>', KP(op));
  };

  // ---- the picture that comes back: the laptop of Tom, Docker with the real things, the laptop of Zoe. 246 high, from y 400
  var Y = H.Y = 400; H.LX = [96, 874]; H.LW = 310; H.DX = [444, 649]; H.DW = 187; H.DY = Y + 46; H.DH = 188; H.NY = Y + 60;
  H.docker = function (op, note, f) { f = f || {}; var x = f.x || 430, y = f.y || Y, w = f.w || 420, h = f.h || 246; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="22"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="#EFF5FF" stroke="#5B8BE0" stroke-width="2"/>' + k.whale(x + 30, y + 22, 32) + text(x + 54, y + 31, 'Docker', { s: 'font-size:22px;font-weight:650' }) + (note === 0 ? '' : text(x + w - 16, y + 31, note || 'The server of the team', { a: 'end', c: 'k', s: 'font-size:20px' })), KP(op)); };
  H.lap2 = function (i, op, f) { return H.lap(H.LX[i], Y, H.LW, 246, i ? 'Zoe' : 'Tom', op, f); };
  H.nb2 = function (i, op, f) { return H.nb(H.LX[i] + 14, H.NY, H.LW - 28, 158, (f && f.title) || 'State', op, f); };
  // line j (0 to 2) in the notebook of laptop i
  H.row2 = function (i, j, s, op, f) { return H.row(H.LX[i] + 14, H.NY + 76 + j * 33, H.LW - 28, s, op, f); };
  // what stands in the state of the container: its address, the name, the real id
  H.known = function (i, who, op, now, addr) { now = now || {}; var c = who === 'brave' ? H.BAD : H.GOOD, q = function (a) { return Object.assign({}, op, { now: a || [] }); }; return H.row2(i, 0, addr || 'docker_container.main', q(now.addr)) + H.row2(i, 1, who === 'calm' ? 'calm-owl' : 'brave-fox', q(now.name), { big: 1, c: c }) + H.row2(i, 2, 'id ' + H.DB[who][1], q(now.id), { b: 500 }); };
  H.db2 = function (who, op, f) { return H.db(H.DX[who === 'calm' ? 0 : 1], H.DY, H.DW, H.DH, who, op, f); };
  // the orders in the two databases: list = the numbers, three in a row
  H.ords = function (who, list, op, c, f) { f = f || {}; var x = f.x === undefined ? H.DX[who === 'calm' ? 0 : 1] : f.x, y = f.y === undefined ? H.DY : f.y, a = f.at || 0; return list.map(function (n, i) { i += a; return H.chip(x + 7 + (i % 3) * 59.5, y + 80 + Math.floor(i / 3) * 34, n, op, c); }).join(''); };
  // the line between a notebook and the real thing that it knows
  H.link = function (i, op, c, y) { y = y || H.NY + 135; var a = i ? 836 : 393, b = i ? 888 : 444; c = c || (i ? '#B4553F' : '#3F8F5F'); return part('<g class="own"><path d="M' + a + ',' + y + ' H' + b + '" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M' + a + ',' + y + ' H' + b + '" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/><circle cx="' + a + '" cy="' + y + '" r="6.500" fill="' + c + '" stroke="#fff" stroke-width="2"/><circle cx="' + b + '" cy="' + y + '" r="6.500" fill="' + c + '" stroke="#fff" stroke-width="2"/></g>', KP(op)); };

  // ---- the library: a shelf with three levels, two places on each, seen from the front left; a desk; a large open book
  var OAK = P.OAK, WOOD = { t: '#EBD9BB', l: '#DDC59C', r: '#C6A878' }, BACK = { t: '#E3CFAB', l: '#F0E4CD', r: '#C6A878' }, LV = [10, 58, 106], SL = [-44, 2], BC = { Tea: ['#5E8A5A', '#486E45'], Maps: ['#3F74C4', '#2E5A9E'], Birds: ['#8E6AAE', '#70508E'] };
  K.D33Shelf = function (x, y) { var i, s = P.shadow(x, y, -52, 52, -12, 12) + P.box(x, y, -50, 50, 8, 10, 0, 154, BACK) + P.box(x, y, -50, -47, -10, 8, 0, 154, WOOD); LV.forEach(function (z) { s += P.box(x, y, -47, 47, -10, 8, z - 4, z, WOOD); }); return s + P.box(x, y, 47, 50, -10, 8, 0, 154, WOOD) + P.box(x, y, -51, 51, -11, 11, 154, 158, WOOD); };
  K.D33Book = function (x, y, f) { var u = SL[f.slot], z = LV[f.lev], c = BC[f.name]; return P.box(x, y, u, u + 32, -8, -3, z, z + 38, { t: '#FBF7EC', l: c[0], r: c[1] }) + g(P.onU(x, y, -8, z + 38), '<rect x="' + (u + 3) + '" y="8" width="26" height="15" rx="1.500" fill="#fff"/><text x="' + (u + 16) + '" y="19" text-anchor="middle" style="font-size:10px;font-weight:700;fill:#1F2A44">' + f.name + '</text>'); };
  K.D33Desk = function (x, y) { return P.shadow(x, y, -42, 42, -16, 16) + P.box(x, y, -39, 39, -13, 13, 0, 26, { t: '#F4EFE6', l: '#EFE7DA', r: '#D9CDBA' }) + P.box(x, y, -42, 42, -16, 16, 26, 29.5, OAK); };
  H.SX = 985; H.SY = 566; H.SZ = 2.45;
  H.shelf = function (op) { return part(k.draw('D33Shelf', H.SX, H.SY, H.SZ, {}), KP(op)); };
  H.title = function (lev, slot, name, op, id) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + k.draw('D33Book', H.SX, H.SY, H.SZ, { lev: lev, slot: slot, name: name }) + '</g>', KP(op)); };
  // the place of a book on the page: its middle
  H.spot = function (lev, slot) { var u = SL[slot] + 16, z = LV[lev] + 19; return [H.SX + H.SZ * (u - 8), H.SY + H.SZ * ((u + 8) / 2 - z)]; };
  H.clerk = function (x, y, z, who, name, op, id) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + k.halo(x, y, 60 * z, 34 * z) + k.draw('Figure', x + 6 * z, y + 2 * z, z * 1.12, who) + k.draw('D33Desk', x, y, z, {}) + k.draw('CashBook', x, y - 30 * z, z * .62, {}) + '</g>' + k.label(x, y + 42 * z, name), KP(op)); };
  H.WHO = [{ who: 'work2', nr: 4 }, { who: 'cu22', nr: 1 }];
  // a large open book from the front, w x h: the left page has the titles, the right page the places
  H.open = function (x, y, w, h, a, b, op, c) { var m = x + w / 2; c = c || '#8A6A44'; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="16"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + c + '" filter="url(#lift)"/><path d="M' + (x + 9) + ',' + (y + 9) + ' H' + (m - 12) + ' q12,0 12,9 V' + (y + h - 7) + ' q0,-6 -12,-6 H' + (x + 9) + ' Z M' + (x + w - 9) + ',' + (y + 9) + ' H' + (m + 12) + ' q-12,0 -12,9 V' + (y + h - 7) + ' q0,-6 12,-6 H' + (x + w - 9) + ' Z" fill="#FFFDF6" stroke="#D9CBA4" stroke-width="1.4"/></g>' + text(x + 24, y + 42, a, { s: 'font-size:22px;font-weight:700' }) + text(m + 18, y + 42, b, { c: 'k', s: 'font-size:22px' }), KP(op)); };

  // ---- the stock book of the opening, straight from the front: a cover with its spine at the left, one page with lines. d = T.d; kind: calm | bad | ok | none
  k.book33 = function (d, x, y, w, h, kind) {
    var c = { calm: ['#2E5FB4', '#1D3F7C', '#fff', '#C3D1E8'], bad: ['#C4603F', '#8A3A22', '#FBEEEA', '#EBC8BD'], ok: ['#2F7D55', '#1F5B3E', '#F2FAF4', '#BFDDC9'], none: ['#8794AE', '#5A6884', '#fff', '#D9E0EC'] }[kind], s = d.box(x, y, w, h, 7, c[0], 1.6, c[1]) + d.box(x + 5, y + 5, 11, h - 10, 3, c[1], 0) + d.box(x + 22, y + 8, w - 30, h - 16, 3, c[2], 1.2, c[1]), i;
    for (i = 0; i < 4; i++) s += d.line('M' + (x + 3) + ' ' + (y + 22 + i * (h - 44) / 3) + 'h15', '#fff', 2.2);
    return s + d.line('M' + (x + 30) + ' ' + (y + 46) + 'H' + (x + w - 16), c[3], 1.6);
  };
  // a desk from the front, w wide: its top, two legs, a drawer
  k.desk33 = function (d, x, y, w, h) { return d.box(x + 12, y + 12, 14, h - 12, 2, '#BFD0EE', 1.4) + d.box(x + w - 26, y + 12, 14, h - 12, 2, '#BFD0EE', 1.4) + d.box(x + 26, y + 12, w - 52, 44, 2, '#DCE6F6', 1.4) + d.box(x, y, w, 14, 3, '#24345A', 0); };
  // the stand between the desks
  k.stand33 = function (d, x, y, h) { return d.box(x - 7, y, 14, h, 2, '#BFD0EE', 1.4) + d.box(x - 58, y + h - 10, 116, 12, 4, '#24345A', 0) + d.box(x - 74, y - 6, 148, 12, 4, '#24345A', 0); };
})();
