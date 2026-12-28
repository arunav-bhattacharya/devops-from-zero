/* What only this film has: the letter of a request with its two lines, the certificate as the card of d11, the wall with its one door, the list of the door, the opened container with its folder, the disk and the order for it, the museum.
   All in k.d44. (x, y) = the upper left corner. o = the options of part().
     D.t(x, y, text, size, o, anchor, colour, weight)      a line of text
     D.letter(id, path, host, o, f)     a request, 232 x 76, drawn at 0, 0. D.go(id, mv, start, [[ms, [x, y] or null, how long], ...]) in EACH go moves it
     D.mini(x, y, w, name, date, state, o)      the certificate: 'old' (blue) | 'ok' | 'bad' | 'grey', 92 high, or 120 with a name
     D.wall(x, y, h, gy, gh, o, f)      the wall of the shop with its door. f.shut: a closed door; f.c: the colour of the frame
     D.list(x, y, w, rows, o, f)        the list of the door, rows = [[host, app, options], ...]
     D.fdoor(x, y, w, h, name, ip, o, f)        a public door from the front with its name and its number. f.state 'ok' | 'bad' | 'pale'
     D.open(x, y, w, h, version, o, f)  an opened container of the invoice app: its head, and white room inside
     D.file(id, x, y, z, o, c)          the invoice 1042 as a sheet, 60 x 74 at z = 1
     D.disk(x, y, w, h, name, o)        a disk; D.claim(x, y, w, o, f) = the order for it
     D.museum(X, Y, f, pre)             the museum of steps 6 and 7 */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, KP = t.KP, D = k.d44 = {}, T = k.tokd, INK = '#1F2A44', E = 'cubic-bezier(.45,0,.2,1)', OKC = '#3F8F5F', BADC = '#B4553F';
  var tx = function () { return k.tx.apply(k, arguments); }, mo = function () { return k.mo.apply(k, arguments); };
  D.OK = '#1F6B45'; D.BAD = '#8E3A26'; D.SAND = '#8A6A1F'; D.BLUE = '#2457B0'; D.MUT = '#5B6B85'; D.V0 = '#C27A2C'; D.V1 = '#7A5FB4'; D.RED = '#C07F6E'; D.GRN = '#7FA487'; D.GR = '#8DA3C4';
  k.VER['1.0'] = D.V0; k.VER['1.1'] = D.V1;
  Object.assign(k.APP, { invoices: [D.V0, 'document'], invoicesnew: [D.V1, 'document'], bookshop: ['#2F6FA8', 'bookshop'], help: ['#2F8487', 'prompt'], search: ['#5878A0', 'find'] });
  k.known.add('gateway', 'Gateway', '#2F6F9E', '<g fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M-5,5.800 V-.6 a5,5 0 0 1 10,0 V5.800 M-7.200,5.800 H7.200"/><path d="M-2.400,1.800 H2.400 M.4,-.2 L2.400,1.800 L.4,3.800"/></g>');
  k.known.add('httproute', 'HTTPRoute', '#5B6FB8', '<g fill="none" stroke="#fff" stroke-width="1.400" stroke-linecap="round" stroke-linejoin="round"><path d="M0,-7 V7 M-3,7 H3"/><path d="M-5.500,-5.400 H4 l2,1.900 l-2,1.900 H-5.500 Z" fill="#5B6FB8"/><path d="M5.500,0 H-4 l-2,1.900 l2,1.900 H5.500 Z" fill="#5B6FB8"/></g>');
  k.known.add('proxy', 'Proxy', '#8A5AA0', '<g fill="none" stroke="#fff" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="0" r="2.600"/><path d="M-7,0 H-3 M3,0 H7 M5,-2 L7,0 L5,2"/><path d="M0,-6.500 V-3 M0,3 V6.500"/></g>');
  D.GRNT = function (q) { return '<tspan fill="#8FE0AE">' + q + '</tspan>'; }; D.REDT = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; }; D.BLUT = function (q) { return '<tspan fill="#9CC4FF">' + q + '</tspan>'; };
  D.Y = function (a, b) { return T.k(a) + ':' + (b ? ' ' + b : ''); }; D.str = T.s; D.nr = T.n;
  D.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (i) { go[i] = function (mv) { f(i, mv); }; })(i); return go; };
  D.hl = function (x, y, w, h, r, bad) { return '<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + ((r || 10) + 6) + '"/>'; };
  D.t = function (x, y, s, z, o, a, c, w) { return part(tx(x, y, s, z, a, w || 650, c), KP(o)); };
  D.m = function (x, y, s, z, o, a, c, w) { return part(mo(x, y, s, z, a, w || 700, c), KP(o)); };
  D.go = function (id, mv, start, keys) {
    var at = start, K = [[0, at || [0, 0], at ? 1 : 0]], T0 = 0; (keys || []).forEach(function (q) { var to = q[1], d = q[2] || 700, a = Math.max(T0, q[0]); if (!to && !at) return; if (!at) { K.push([a, to, 0], [a + 200, to, 1]); T0 = a + 200; } else if (!to) { K.push([a, at, 1], [a + 200, at, 0]); T0 = a + 200; } else { K.push([a, at, 1, E], [a + d, to, 1]); T0 = a + d; } at = to; });
    if (!mv || K.length === 1) k.fly(id, false, [[0, at || [0, 0], at ? 1 : 0]]); else k.fly(id, mv, K);
  };
  D.box = function (x, y, w, h, o, f) { f = f || {}; return part(D.hl(x, y, w, h, f.r || 16) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (f.r || 16) + '" fill="' + (f.c || '#fff') + '" stroke="' + (f.s || '#C3D1E8') + '" stroke-width="' + (f.sw || 2) + '"' + (f.dash ? ' stroke-dasharray="9 8"' : '') + '/>', KP(o)); };
  // a small card with one line, f.h high. It is as wide as w
  D.one = function (x, y, w, icon, s, o, f) { f = f || {}; var h = f.h || 56, z = f.z || 23, p = icon ? h + 6 : 20, need = (f.m ? s.length * z * .6 : k.tw2(s, z, 650)) + p + 12; if (need > w) throw new Error('card too narrow: ' + s + ', it needs ' + Math.ceil(need)); return part(D.hl(x, y, w, h, 12) + '<rect class="' + (f.bg ? 'own' : 'sheet') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"' + (f.bg ? ' fill="' + f.bg + '" stroke="' + f.s + '" stroke-width="2"' : '') + '/>' + (icon ? k.known(icon, x + h / 2 + 3, y + h / 2, h * .68, f.i) : '') + (f.m ? mo(x + p, y + h / 2 + z * .35, s, z, 'start', 700, f.c) : tx(x + p, y + h / 2 + z * .35, s, z, 'start', 650, f.c)), KP(o)); };

  // ---- a request: a sheet with the two lines that the door reads
  D.letterArt = function (path, host, c, w) { w = w || 232; return '<g class="own"><path d="M0,8 a8,8 0 0 1 8,-8 H' + (w - 20) + ' L' + w + ',20 V68 a8,8 0 0 1 -8,8 H8 a8,8 0 0 1 -8,-8 Z" fill="#fff" stroke="' + (c || '#5F7FB4') + '" stroke-width="2.400" filter="url(#lift)"/><path d="M' + (w - 20) + ',0 V14 a6,6 0 0 0 6,6 H' + w + '" fill="#DCE6F6" stroke="' + (c || '#5F7FB4') + '" stroke-width="2"/>' + mo(14, 31, path, 20, 'start', 700) + mo(14, 60, host, 20, 'start', 700) + '</g>'; };
  D.letter = function (id, path, host, o, c, w) { return part('<g id="' + id + '">' + D.letterArt(path, host, c, w) + '</g>', Object.assign({ on: 0, cls: 'keep' }, o)); };
  // the answer: a green or a sand slip, drawn at 0, 0
  D.slip = function (id, s, c, o) { var w = k.tw2(s, 21, 700) + 30, q = { ok: ['#DDF0E3', OKC, D.OK], bad: ['#FBE4DC', BADC, D.BAD], sand: ['#F8EFD8', '#B08A3E', '#6B5115'] }[c]; return part('<g id="' + id + '"><rect class="own" width="' + w + '" height="46" rx="11" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="2.200"/>' + tx(w / 2, 31, s, 21, 'middle', 700, q[2]) + '</g>', Object.assign({ on: 0, cls: 'keep' }, o)); };
  // a small sheet for a crowd of requests, drawn at 0, 0 = its middle
  D.leafArt = function (z, c, f) { return '<g class="own" transform="scale(' + z + ')"><path d="M-17,-21 H8 l9,9 V21 H-17 Z" fill="' + (f || '#fff') + '" stroke="' + (c || '#2C4273') + '" stroke-width="2.400" stroke-linejoin="round"/><path d="M-10,-6 h13 M-10,3 h20 M-10,12 h20" stroke="' + (c || '#7F95BD') + '" stroke-width="2.600" stroke-linecap="round"/></g>'; };

  // ---- the certificate, as in d11: the identity card of a door
  var ST = D.ST = { old: ['#DCE6F6', '#5F7FB4', INK], bad: ['#F6D5CB', BADC, '#A03E28'], ok: ['#CFE8DF', OKC, '#1F5B3E'], grey: ['#E4E8EF', '#8C99B0', '#4A5670'] };
  D.photo = function (x, y, w, h, c) { return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(10, w * .12) + '" fill="#F4F7FC" stroke="' + c + '" stroke-width="1.600"/><path d="M' + (x + w * .26) + ',' + (y + h * .86) + ' V' + (y + h * .42) + ' a' + w * .24 + ',' + w * .24 + ' 0 0 1 ' + w * .48 + ',0 V' + (y + h * .86) + ' Z" fill="#BFD0EE" stroke="#2C4273" stroke-width="' + Math.max(1.4, w * .03) + '"/><circle cx="' + (x + w * .64) + '" cy="' + (y + h * .62) + '" r="' + w * .035 + '" fill="#2C4273"/><path d="M' + (x + w * .14) + ',' + (y + h * .86) + ' H' + (x + w * .86) + '" stroke="#2C4273" stroke-width="' + Math.max(1.6, w * .035) + '" stroke-linecap="round"/></g>'; };
  D.miniArt = function (x, y, w, name, date, state, f) { f = f || {}; var c = ST[state || 'old'], h = name ? 124 : 92, z = f.z || 24; return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11" fill="#fff" stroke="' + c[1] + '" stroke-width="2.200"/><path d="M' + (x + 1) + ',' + (y + 14) + ' V' + (y + 11) + ' a10,10 0 0 1 10,-10 H' + (x + w - 11) + ' a10,10 0 0 1 10,10 V' + (y + 14) + ' Z" fill="' + c[1] + '"/></g>' + D.photo(x + 11, y + 23, name ? 66 : 50, h - 34, c[1]) + (name ? mo(x + 90, y + 45, name, 20, 'start', 700, c[2]) : '') + tx(x + (name ? 90 : 72), y + (name ? 76 : 43), f.l1 || 'last day', 20, 'start', 500, c[2]) + tx(x + (name ? 90 : 72), y + (name ? 106 : 74), date, z, 'start', 700, c[2]); };
  D.mini = function (x, y, w, name, date, state, o, f) { return part(D.hl(x, y, w, name ? 124 : 92, 11, state === 'bad') + D.miniArt(x, y, w, name, date, state, f), KP(o)); };
  D.bigCert = function (x, y, w, h, name, date, state, o, f) {
    f = f || {}; var c = ST[state], on = Object.assign({}, o, { now: [] }), X = x + 158, z = f.z || 22;
    return part(D.hl(x, y, w, h, 16, state === 'bad') + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="#fff" stroke="' + c[1] + '" stroke-width="2.400" filter="url(#lift)"/><path d="M' + (x + 1) + ',' + (y + 50) + ' V' + (y + 16) + ' a15,15 0 0 1 15,-15 H' + (x + w - 16) + ' a15,15 0 0 1 15,15 V' + (y + 50) + ' Z" fill="' + c[0] + '"/></g>' + k.known('certificate', x + 32, y + 26, 34, { c: c[1] }) + tx(x + 58, y + 34, 'Certificate', 24, 'start', 700, c[2]) + D.photo(x + 20, y + 72, 120, h - 96, c[1]), KP(o))
      + part(D.hl(X - 4, y + 66, w - 166, 58, 6) + tx(X, y + 86, 'Name of the door', 20, 'start', 500) + mo(X, y + 116, name, z, 'start', 700), KP(f.o1 || on)) + part(D.hl(X - 4, y + 140, w - 166, 58, 6, state === 'bad') + tx(X, y + 160, 'Last day', 20, 'start', 500) + tx(X, y + 191, date, 26, 'start', 700, c[2]), KP(f.o2 || on));
  };

  // ---- the wall of the shop with its one door
  D.wall = function (x, y, h, gy, gh, o, f) { f = f || {}; var c = '#8C99AF', b = function (y0, y1) { var s = '<rect x="' + x + '" y="' + y0 + '" width="28" height="' + (y1 - y0) + '" rx="5" fill="' + k.twoTone(c) + '"/>', q; for (q = y0 + 22; q < y1 - 8; q += 22) s += '<path d="M' + (x + 1) + ',' + q + ' h26" stroke="#5F6F8C" stroke-opacity=".5" stroke-width="1.600"/>'; return s; };
    return part(D.hl(x, y, 28, h, 6) + '<g class="own">' + b(y, gy) + b(gy + gh, y + h) + (f.shut ? '<rect x="' + (x + 6) + '" y="' + gy + '" width="16" height="' + gh + '" fill="#E9D9B6" stroke="#B08A3E" stroke-width="2"/><circle cx="' + (x + 14) + '" cy="' + (gy + gh * .6) + '" r="4" fill="#7D5F1F"/>' : '') + '<path d="M' + (x - 5) + ',' + gy + ' h38 M' + (x - 5) + ',' + (gy + gh) + ' h38" stroke="' + (f.c || '#2F6F9E') + '" stroke-width="7" stroke-linecap="round"/></g>', KP(o)); };
  // a public door from the front
  D.fdoor = function (x, y, w, h, name, ip, o, f) { f = f || {}; var st = f.state, c = st === 'bad' ? BADC : st === 'ok' ? OKC : st === 'pale' ? '#B6C1D3' : '#4A8A7C', z = f.z || 21, dw = Math.min(h - 62, w * .5), dh = h - (h > 150 ? 66 : 58), y0 = y + (h > 150 ? 12 : 0), dx = x + (w - dw) / 2;
    return part(D.hl(x, y, w, h, 11, st === 'bad') + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11" fill="' + (st === 'pale' ? '#F3F5F9' : '#fff') + '" stroke="' + c + '" stroke-width="2.200"/><path d="M' + dx + ',' + (y0 + 32 + dh) + ' V' + (y0 + 42) + ' a8,8 0 0 1 8,-8 h' + (dw - 16) + ' a8,8 0 0 1 8,8 V' + (y0 + 32 + dh) + ' Z" fill="' + (st === 'pale' ? '#E3E8F0' : k.twoTone(c)) + '"/><circle cx="' + (dx + dw * .8) + '" cy="' + (y0 + 34 + dh * .55) + '" r="' + Math.max(2.6, dh * .045) + '" fill="#fff"/></g>' + tx(x + w / 2, y + (h > 150 ? 32 : 25), name, z, 'middle', 700, st === 'pale' ? '#5B6B85' : INK) + (ip ? tx(x + w / 2, y + h - 7, ip, f.iz || 20, 'middle', 600, st === 'pale' ? '#5B6B85' : D.BLUE) : ''), KP(o)); };
  D.APPS = ['shop', 'search', 'account', 'payments', 'delivery', 'reviews', 'gifts', 'help', 'newsletter', 'authors', 'returns', 'jobs', 'press', 'invoices'];

  // ---- the list of the door
  D.listH = function (n) { return 60 + n * 46; };
  D.list = function (x, y, w, rows, o, f) { f = f || {}; var s = part(D.hl(x, y, w, D.listH(f.n || rows.length), 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + D.listH(f.n || rows.length) + '" rx="13"/>' + k.known(f.icon || 'document', x + 30, y + 28, 34) + tx(x + 56, y + 36, f.title || 'The list of the door', 23, 'start', 700) + '<path d="M' + (x + 14) + ',' + (y + 51) + ' H' + (x + w - 14) + '" stroke="#DDE3EE" stroke-width="1.600"/>', KP(o));
    rows.forEach(function (q, i) { var yy = y + 54 + i * 46; s += part('<rect class="hl" x="' + (x + 8) + '" y="' + (yy + 3) + '" width="' + (w - 16) + '" height="40" rx="8"/>' + (f.nr === 0 ? '' : tx(x + 20, yy + 31, i + 1, 22, 'start', 700, D.MUT)) + mo(x + (f.nr === 0 ? 20 : 44), yy + 30, q[0], 20, 'start', 700) + '<path d="M' + (x + w - 26 - q[1].length * 12 - 40) + ',' + (yy + 23) + ' h24 m-7,-6 l7,6 l-7,6" fill="none" stroke="#5F7FB4" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>' + mo(x + w - 20, yy + 30, q[1], 20, 'end', 700, q[3]), KP(q[2])); }); return s; };

  // ---- an app: one Pod. id for its states (k.svPodTo)
  D.app = function (id, x, y, w, app, name, o, f) { return part(k.svPod(id, x, y, app, Object.assign({ w: w, ch: 48, name: name }, f)), KP(o)); };

  // ---- an opened container of the invoice app
  D.open = function (x, y, w, h, v, o, f) { f = f || {}; var s = f.name || 'invoices ' + v, c = f.c || k.VER[v], pw = k.tw2(s, 23, 700) + 66; return part(D.hl(x, y, w, h, 14) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + k.twoTone(c) + '"/><rect x="' + (x + 11) + '" y="' + (y + 52) + '" width="' + (w - 22) + '" height="' + (h - 63) + '" rx="8" fill="#FFFFFF"/><rect x="' + (x + 11) + '" y="' + (y + 8) + '" width="' + pw + '" height="37" rx="8" fill="#fff"/></g>' + k.known('document', x + 33, y + 26.5, 28, { c: c }) + tx(x + 54, y + 35, s, 23, 'start', 700), KP(o)); };
  D.fileArt = function (x, y, z, c, dead) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M0,5 a5,5 0 0 1 5,-5 H44 L60,16 V69 a5,5 0 0 1 -5,5 H5 a5,5 0 0 1 -5,-5 Z" fill="' + (dead ? '#F6E4DE' : '#fff') + '" stroke="' + (c || '#5E86B0') + '" stroke-width="2.200"/><path d="M44,0 V11 a5,5 0 0 0 5,5 H60" fill="#DCE6F6" stroke="' + (c || '#5E86B0') + '" stroke-width="1.800"/>' + tx(30, 44, '1042', 21, 'middle', 750) + '<path d="M10,56 h40" stroke="#A9B9D6" stroke-width="3" stroke-linecap="round"/></g>'; };
  D.file = function (id, x, y, z, o, c) { return part('<g id="' + id + '">' + D.fileArt(x, y, z || 1, c) + '</g>', Object.assign({ on: 0, cls: 'keep' }, o)); };

  // ---- the disk, and the order for it
  D.diskArt = function (x, y, w, h, name, f) { f = f || {}; var c = f.bad ? BADC : '#8A5F96', r = Math.min(h * .3, 46), cx = x + 24 + r, cy = y + h / 2; return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="' + (f.bad ? '#F6E4DE' : '#F1EBF5') + '" stroke="' + c + '" stroke-width="2.600"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + c + '" stroke-width="2.200"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r * .62 + '" fill="none" stroke="' + c + '" stroke-opacity=".5" stroke-width="1.800"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r * .2 + '" fill="' + c + '"/><path d="M' + (cx + r * .95) + ',' + (cy + r * .95) + ' L' + (cx + r * .35) + ',' + (cy + r * .3) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/></g>' + (name ? tx(cx + r + 18, y + (f.ny || h / 2 + 8), name, f.z || 24, 'start', 700) : ''); };
  D.disk = function (x, y, w, h, name, o, f) { return part(D.hl(x, y, w, h, 16, f && f.bad) + D.diskArt(x, y, w, h, name, f), KP(o)); };
  D.claim = function (x, y, w, o, f) { f = f || {}; return part(D.hl(x, y, w, f.h || 124, 13) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (f.h || 124) + '" rx="13" fill="#fff" stroke="#94689C" stroke-width="2.400" filter="url(#lift)"/></g>' + k.known('volumeclaim', x + 36, y + 36, 46) + tx(x + 68, y + 31, f.head || 'Order for a disk', 20, 'start', 600, D.MUT) + (f.name === 0 ? '' : mo(x + 68, y + 57, f.name || 'invoice-files', 22, 'start', 700)) + (f.rows || ['1 gigabyte', 'for one server at a time']).map(function (q, i) { return tx(x + 20, y + 87 + i * 28, q, 22, 'start', 600); }).join(''), KP(o)); };
  // a line of an editor, a line of a terminal
  D.src = function (x, y, w, n, q, o, kind) { return t.src(x + 12, y, w - 24, n, q, Object.assign({ now: [] }, o), kind); };
  D.ln = function (x, w) { return function (y, q, o, b) { return t.cmd(x + 12, y, w - 24, q, Object.assign({ now: [] }, o), b); }; };

  // the files, line 1 at place 0
  var y = D.Y, S = T.s, N = T.n;
  D.GW = [y('apiVersion', S('gateway.networking.k8s.io/v1')), y('kind', S('Gateway')), y('metadata'), '  ' + y('name', S('bookshop')), y('spec'), '  ' + y('gatewayClassName', S('envoy')), '  ' + y('listeners'), '    - ' + y('name', S('https')), '      ' + y('port', N(443)), '      ' + y('protocol', S('HTTPS')), '      ' + y('hostname', S('"*.bookshop.example"')), '      ' + y('tls'), '        ' + y('certificateRefs'), '          - ' + y('name', S('bookshop-cert'))];
  D.RT = function (name, app) { return [y('apiVersion', S('gateway.networking.k8s.io/v1')), y('kind', S('HTTPRoute')), y('metadata'), '  ' + y('name', S(name)), y('spec'), '  ' + y('parentRefs'), '    - ' + y('name', S('bookshop')), '  ' + y('hostnames') + ' [' + S('"' + name + '.bookshop.example"') + ']', '  ' + y('rules'), '    - ' + y('backendRefs'), '        - ' + y('name', S(app)), '          ' + y('port', N(80))]; };
  D.WT = function (a, b) { return D.RT('invoices', 'invoices').concat(['          ' + y('weight', N(a)), '        - ' + y('name', S('invoices-new')), '          ' + y('port', N(80)), '          ' + y('weight', N(b))]); };
  D.PVC = [y('apiVersion', S('v1')), y('kind', S('PersistentVolumeClaim')), y('metadata'), '  ' + y('name', S('invoice-files')), y('spec'), '  ' + y('accessModes') + ' [' + S('ReadWriteOnce') + ']', '  ' + y('resources'), '    ' + y('requests'), '      ' + y('storage', S('1Gi'))];

  // ---- the museum: a hall along the street with the only entrance, and three rooms behind it. Left = the paintings, right = the coins, straight on = the maps (built later)
  var U = 150, V = 92, H = 62, WL = { t: '#FFFFFF', l: '#EDF0F6', r: '#CBD5E4' }, GL = { t: '#E3E8F0', l: '#C9D2E0', r: '#B4C0D2' };
  var frame = function (u, h, w, hh, a, b, c) { return P.hang(u, h, w, hh, 2) + P.r(u, h, w, hh, '#D8C6A4', { s: 1, w: .9, rx: 1 }) + P.r(u + 3, h + 3, w - 6, hh - 6, a) + '<path d="M' + (u + 3) + ',' + (h + hh - 3) + ' v-' + hh * .3 + ' q' + w * .22 + ',-' + hh * .3 + ' ' + w * .45 + ',-3 q' + w * .2 + ',-' + hh * .16 + ' ' + (w * .55 - 6) + ',2 v' + (hh * .3 + 1) + ' Z" fill="' + b + '"/><circle cx="' + (u + w * .7) + '" cy="' + (h + hh * .3) + '" r="' + hh * .1 + '" fill="' + c + '"/>'; };
  K.MuseumOpen = function (x, y) { var back = frame(-142, 12, 40, 32, '#DCE6F0', '#8FAE94', '#E8D9B4') + frame(-94, 14, 34, 28, '#EFE0DA', '#B98F8C', '#FFFFFF');
    var left = P.hang(-2, 12, 44, 32, 2) + P.r(-2, 12, 44, 32, '#D8C6A4', { s: 1, w: .9, rx: 1 }) + P.r(1, 15, 38, 26, '#E6E0EE') + '<circle cx="20" cy="28" r="8" fill="#84749B"/>'; return P.room(x, y, U, V, H, P.T.blue, back, left, null); };
  K.MuseumMaps = function (x, y) { return '<g transform="' + P.onU(x, y, V, H) + '">' + P.r(-32, 10, 64, 38, '#fff', { s: 1, w: 1, rx: 1 }) + P.r(-29, 13, 58, 32, '#DDE9E4') + '<path d="M-29,30 q14,-10 26,0 t32,-4 M-8,13 v32" fill="none" stroke="#5E9698" stroke-width="2.200"/><path d="M-20,40 l12,-14 l14,8 l14,-14" fill="none" stroke="#C07F6E" stroke-width="2.200" stroke-dasharray="4 3"/></g>'; };
  // the inner walls: parts that stand behind the visitors, from the back to the front
  K.MuseumWalls = function (x, y, o) { o = o || {}; var s = '', h = 46, m = o.maps; s += P.box(x, y, -52, -48, -6, V, 0, h, WL) + P.box(x, y, 48, 52, -6, V, 0, h, WL); return s; };
  K.MuseumFront = function (x, y, o) { o = o || {}; var h = 46, s = P.box(x, y, -U, -118, -8, -4, 0, h, WL) + P.box(x, y, -84, -48, -8, -4, 0, h, WL); s += o.maps ? P.box(x, y, -48, -20, -8, -4, 0, h, WL) + P.box(x, y, 16, 48, -8, -4, 0, h, WL) : P.box(x, y, -48, 48, -8, V, 0, h, GL); return s + P.box(x, y, 48, 82, -8, -4, 0, h, WL) + P.box(x, y, 116, U, -8, -4, 0, h, WL); };
  K.MuseumCoins = function (x, y) { var s = P.shadow(x, y, -26, 26, -13, 13) + P.box(x, y, -26, 26, -13, 13, 0, 20, { t: '#F6F8FB', l: '#D6C5AF', r: '#C0AD95' }), i; for (i = 0; i < 6; i++) { var c = Q(x, y, -17 + (i % 3) * 17, i > 2 ? 6 : -5, 21); s += '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="7" ry="3.800" fill="' + (i % 2 ? '#D8B46A' : '#C9CFDA') + '" stroke="#8A6A2A" stroke-width=".9"/>'; } return s; };
  // the low wall to the street, with the only gap in the middle
  K.MuseumStreet = function (x, y) { return P.box(x, y, -U, -22, -V, -V + 5, 0, 22, WL) + P.box(x, y, 22, U, -V, -V + 5, 0, 22, WL) + P.box(x, y, -26, -20, -V - 1, -V + 6, 0, 52, WL) + P.box(x, y, 20, 26, -V - 1, -V + 6, 0, 52, WL); };
  D.museum = function (X, Y, f, pre) {
    var M = { f: f, at: function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [X + f * q[0], Y + f * q[1]]; } };
    M.room = function (o) { return part(k.under(X, Y, U, V, f) + k.draw('MuseumOpen', X, Y, f) + k.draw('MuseumWalls', X, Y, f), KP(o)); };
    M.things = function (o) { var c = M.at(100, 44); return part(k.draw('MuseumCoins', c[0], c[1], f), KP(o)); };
    M.front = function (o) { return part(k.draw('MuseumFront', X, Y, f), KP(o)); };
    M.maps = function (o) { return part(k.draw('MuseumMaps', X, Y, f) + k.draw('MuseumFront', X, Y, f, { maps: 1 }), KP(o)); };
    M.street = function (o) { return part(k.draw('MuseumStreet', X, Y, f), KP(o)); };
    M.man = function (id, who, o, z) { return part('<g id="' + id + '">' + k.draw('Figure', 0, 0, f * (z || .62), Object.assign({ pose: 'stand' }, who)) + '</g>', Object.assign({ cls: 'keep' }, o)); };
    M.stand = function (who, u, v, o, z) { var p = M.at(u, v); return part(k.halo(p[0], p[1], 18 * f, 9 * f) + k.draw('Figure', p[0], p[1], f * (z || .62), Object.assign({ pose: 'stand' }, who)), KP(o)); };
    // a dark cloth over all rooms: the floor of the museum
    M.dark = function (o) { var p = [[-U, V, H], [U, V, H], [U, V, 0], [U, -V, 0], [-U, -V, 0], [-U, -V, H]].map(function (q) { var a = M.at(q[0], q[1], q[2]); return a[0].toFixed(1) + ',' + a[1].toFixed(1); }).join(' '); return part('<polygon class="own" points="' + p + '" fill="#2B3550" fill-opacity=".5"/>', KP(o)); };
    return M;
  };
  D.GUARD = { who: 'work', nr: 4 }; D.GUARD2 = { who: 'bank', nr: 2 }; D.V1W = { who: 'cu12' }; D.V2W = { who: 'cu15' };
})();
