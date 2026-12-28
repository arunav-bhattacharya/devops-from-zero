/* What only this film has. All of it is k.V75 (V in the scenes). The table, the question, the programs and the lock are in parts-table.js (k.db).
     V.o(on, wait, off, now)          the options of a part in one short call
     V.g(id, svg, o), V.go, V.each    a group that moves, its keys, and the go of a step (as in d84)
     V.con(x, y, w, h, o, f)          the console of psql with the prompt wheelaway=#. c.q(i, sql, o) a line that she types, c.m(i, sql, o) its second line, c.l(i, words, o, bad) output, c.typ(id, i, sql, o, at, ms) typed letter by letter
     V.tt(x, y, w, h, title, o, f)    the terminal. f.step, f.d: the height of a line and the place of the first one
     V.big(f)                         the big picture of the film: old copy and new copy above, the table booking below. It gives the places O, N, G
     V.four(at, o)                    the four words add, copy, change, remove between the two copies
     V.phone, V.clock, V.keyboxD, V.carD the phone of Frank, a clock that counts, the key box, a car. V.mini: a small phone in a line of customers
     V.boardD, V.coachD, V.railD      the platform of steps 1 and 29: a sign, a train with its door, the rail (they need the drawing tools of the panel, V.d)
     V.tall(f), V.copy(A, version, o) the big picture from step 18 on: each copy says what it reads and writes
     PRO.K: Street75, Pole75, Board75 (a street, a post, a sign on it), LetterBox75, Desk75 (the desk of the post office with the list) */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, db = k.db, V = k.V75 = {}, P = PRO, K = P.K, INK = '#1F2A44', f1 = function (v) { return Math.round(v * 10) / 10; };
  V.CLAY = '#8E3A26'; V.OK = '#1F5B3E'; V.MUT = '#4A5670';
  V.o = function (on, wait, off, now) { return { on: on, wait: wait || 0, off: off || undefined, now: now || [] }; };
  V.fz = function (z, c, w) { return { s: 'font-size:' + z + 'px;font-weight:' + (w || 650) + (c ? ';fill:' + c : '') }; };
  V.mid = function (z, c, w) { return Object.assign({ a: 'middle' }, V.fz(z, c, w)); };
  V.tx = function (x, y, s, o, z, c, w) { return part(text(x, y, s, V.fz(z || 24, c, w)), KP(Object.assign({ now: [] }, o))); };
  V.cx = function (x, y, s, o, z, c, w) { return part(text(x, y, s, V.mid(z || 24, c, w)), KP(Object.assign({ now: [] }, o))); };
  V.p = function (s, o) { return part(s, KP(Object.assign({ now: [] }, o))); };
  V.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // the life of moving things. T = { id: [[x, y, opacity, size], [sentence, '@word', { x, y, o, s }, ms, later], ...] }
  V.life = function (n, T, more) {
    var E = 'cubic-bezier(.45,0,.2,1)'; return V.each(n, function (j, mv) {
      Object.keys(T).forEach(function (id) { var L = T[id], s = { x: L[0][0], y: L[0][1], o: L[0][2] === undefined ? 1 : L[0][2], s: L[0][3] || 1 }, F = null, last = 0, key = function (at, q, e) { return [at, [q.x, q.y], q.s, q.o, e]; };
        L.slice(1).forEach(function (q) { var nx = Object.assign({}, s, q[2]); if (q[0] < j || (q[0] === j && !mv)) { s = nx; return; } if (q[0] > j) return; if (!F) F = [key(0, s, E)]; var b = Math.max(last + 1, (q[1] ? k.when(q[0], q[1], 0) : 0) + (q[4] || 0)), ms = q[3] || 600; F.push(key(b, s, E), key(b + ms, nx)); last = b + ms; s = nx; });
        if (F) k.morph(id, mv, F); else k.morph(id, false, [key(0, s)]); });
      if (more) more(j, mv); });
  };
  V.g = function (id, s, o) { return part('<g id="' + id + '">' + s + '</g>', KP(Object.assign({ on: 0, now: [] }, o))); };
  // a word on a plate, (x, y) = its middle. kind: a name of db.C, or 0 = white
  V.pw = function (s, z) { return k.tw2(s, z || 22, 650) + 34; };
  V.pillD = function (x, y, s, kind, z) { z = z || 22; var w = V.pw(s, z), h = z + 20, c = kind ? db.C[kind] : ['#FFFFFF', '#8DA3C4', INK]; return '<rect class="own" x="' + f1(x - w / 2) + '" y="' + f1(y - h / 2) + '" width="' + f1(w) + '" height="' + h + '" rx="' + h / 2 + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/><text class="own" x="' + f1(x) + '" y="' + f1(y + z * .35) + '" text-anchor="middle" style="font-size:' + z + 'px;font-weight:650;fill:' + c[2] + '">' + s + '</text>'; };
  V.pill = function (x, y, s, kind, o, z) { var w = V.pw(s, z), h = (z || 22) + 20; return part(db.hl(x - w / 2, y - h / 2, w, h, h / 2, kind === 'bad') + V.pillD(x, y, s, kind, z), KP(Object.assign({ now: [] }, o))); };
  V.sheet = function (x, y, w, h, inner, o, kind) { var c = kind && db.C[kind]; return part(db.hl(x, y, w, h, 14, kind === 'bad') + '<rect class="' + (c ? 'own' : 'sheet') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"' + (c ? ' fill="' + { bad: '#FBEEEA', ok: '#EFF8F2' }[kind] + '" stroke="' + c[1] + '" stroke-width="2"' : '') + '/>' + (inner || ''), KP(Object.assign({ now: [] }, o))); };
  V.signD = function (x, y, bad, z) { return '<g class="own" transform="translate(' + f1(x) + ' ' + f1(y) + ') scale(' + (z || 1) + ')"><circle r="17" fill="#fff"/><circle r="14.500" fill="' + (bad ? '#B4553F' : '#3F8F5F') + '"/><path d="' + (bad ? 'M-5,-5 l10,10 m0,-10 l-10,10' : 'M-6.500,.5 l4.500,4.500 l8.500,-9.500') + '" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/></g>'; };
  V.sign = function (x, y, bad, o, z) { return part(V.signD(x, y, bad, z), KP(Object.assign({ now: [] }, o))); };
  V.ask = function (x, y, o, z) { z = z || 17; return part('<g class="own"><circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + z + '" fill="#2F6FD8" stroke="#fff" stroke-width="2.600"/><text x="' + f1(x) + '" y="' + f1(y + z * .47) + '" text-anchor="middle" style="font-size:' + z * 1.35 + 'px;font-weight:700;fill:#fff">?</text></g>', KP(Object.assign({ now: [] }, o))); };
  V.frank = { who: 'cu10' };

  // the sign of the app: a car
  k.known.add('wheelaway', 'Wheelaway', '#2F7480', '<g fill="#fff"><path d="M-8,3.800 V.6 q0,-1.800 1.900,-2.100 l1.700,-3.500 q.6,-1.200 2,-1.200 h4.800 q1.400,0 2,1.200 l1.700,3.500 q1.900,.3 1.900,2.100 V3.800 q0,1 -1,1 H-7 q-1,0 -1,-1 Z"/><rect x="-6.700" y="4" width="3" height="3" rx="1"/><rect x="3.700" y="4" width="3" height="3" rx="1"/></g><path d="M-4.200,-1.700 l1.100,-2.500 q.2,-.5 .8,-.5 h4.600 q.6,0 .8,.5 l1.100,2.500 Z" fill="#2F7480"/><circle cx="-5" cy="1.300" r="1.200" fill="#2F7480"/><circle cx="5" cy="1.300" r="1.200" fill="#2F7480"/>');
  k.known.add('w75report', 'Report', '#5B7A4C', '<g fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round"><path d="M-6,6 V1 M-2,6 V-3 M2,6 V-1 M6,6 V-6"/></g>');
  k.known.add('w75moon', 'Night', '#33406B', '<path d="M3.500,-7 a7.300,7.300 0 1 0 3.700,10.600 a6,6 0 0 1 -3.700,-10.600 z" fill="#fff"/>');
  k.known.add('w75plus', 'New', '#2F7D85', '<path d="M0,-6 V6 M-6,0 H6" stroke="#fff" stroke-width="2.400" stroke-linecap="round"/>');

  // ---- the terminal and the console
  var plain = function (s) { return s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>'); };
  V.tt = function (x, y, w, h, title, o, f) { f = f || {}; var st = f.step || 31, d = f.d || 64; return { y: function (i) { return y + d + i * st; }, s: t.term(x, y, w, h, title || 'Terminal', Object.assign({ on: 0, now: [] }, o)), l: function (i, q, o, bad) { if (plain(q).length * 12 + (/^\$ /.test(q) ? 24 + k.dir.length * 12 : 0) + 24 > w - 12) throw new Error('terminal too narrow: ' + plain(q)); return t.cmd(x + 12, y + d + i * st, w - 24, q, Object.assign({ now: [] }, o), bad); }, idle: function (i, o) { return t.cmd(x + 12, y + d + i * st, w - 24, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', Object.assign({ now: [] }, o)); } }; };
  V.PR = '<tspan fill="#9FB6D9">wheelaway' + k.apart('=#') + '</tspan> '; V.P2 = '<tspan fill="#9FB6D9">wheelaway' + k.apart('-#') + '</tspan> ';
  V.con = function (x, y, w, h, o, f) {
    f = f || {}; var T, st = f.step || 31, d = f.d || 64, chk = function (n, q) { if (n * 12 + 24 > w - 12) throw new Error('console too narrow: ' + q); }; k.shell = 'psql'; T = t.term(x, y, w, h, f.title || 'Console of the database', Object.assign({ on: 0, now: [] }, o)); k.shell = 'zsh';
    var at = function (i) { return y + d + i * st; }, L = function (i, q, o, bad) { return t.cmd(x + 12, at(i), w - 24, q, Object.assign({ now: [] }, o), bad); };
    return { s: T, y: at, q: function (i, q, o) { chk(plain(q).length + 12, q); return L(i, V.PR + q, o); }, m: function (i, q, o) { chk(plain(q).length + 12, q); return L(i, V.P2 + q, o); }, l: function (i, q, o, bad) { chk(plain(q).length, q); return L(i, q, o, bad); }, idle: function (i, o) { return L(i, V.PR + '<tspan fill="#E9EBEE">█</tspan>', o); }, cur: function (i, o) { return L(i, '<tspan fill="#E9EBEE">█</tspan>', o); },
      typ: function (id, i, q, o, a, ms) { chk(q.length + 12, q); k.LINES[q] = q; return L(i, V.PR, o) + t.typ(id, x + 156, at(i), w - 168, q, Object.assign({}, o), a, ms); } };
  };
  V.gd = function (s) { return '<tspan fill="#8FD6A6" font-weight="700">' + s + '</tspan>'; }; V.rd = function (s) { return '<tspan fill="#F4A79A" font-weight="700">' + s + '</tspan>'; };
  // a line of look.py: V.look('old', 1, '5 of 5', '4417') or with an error
  V.look = function (c, v, n, rest, bad) { return c + ' copy, version ' + v + ': ' + (bad ? V.rd(n + ' good') : V.gd(n + ' good')) + ', ' + rest; };
  V.NOCOL = function (c) { return V.rd('error: column "' + c + '" does not exist'); };

  // ---- the big picture
  V.R = [['1', '2093'], ['2', '4417'], ['3', '8850'], ['4', '7230'], ['5', '']];
  V.big = function (f) { f = f || {}; var ws = f.ws || [130, 160, 190], W = ws.reduce(function (a, b) { return a + b; }, 0), x = f.x === undefined ? 640 - W / 2 : f.x, B = { O: db.place(96, 102, 400, 92), N: db.place(784, 102, 400, 92), G: db.grid(x, 270, ws, f.n || 3, { rh: f.rh || 36, hh: 42, z: 21 }) }; return B; };
  // from step 18 on: the cards say what a version reads and writes, so they are higher, and the table has 3 to 5 rows
  V.tall = function (f) { f = f || {}; var ws = f.ws || [130, 160, 190], W = ws.reduce(function (a, b) { return a + b; }, 0); return { O: db.place(96, 96, 400, 122), N: db.place(784, 96, 400, 122), G: db.grid(f.x === undefined ? 640 - W / 2 : f.x, 290, ws, f.n || 3, { rh: f.rh || 33, hh: 40, z: 21 }), w: { dy: .28 } }; };
  V.USES = { 1: ['code', 'code'], 2: ['code', 'code + key_code'], 3: ['key_code', 'code + key_code'], 4: ['key_code', 'key_code'] };
  // one version of a copy: its plate, and what it reads and writes. now: when the plate lights up
  V.copy = function (A, v, on, now) { return db.ver(A, v, Object.assign({}, on, { now: now || [] })) + db.uses(A, V.USES[v][0], V.USES[v][1], on); };
  V.nums = function (G, o, n) { return db.vals(G, 0, ['1', '2', '3', '4', '5'].slice(0, n || 3), o); };
  // the four words. at = the one that is on (1 to 4), the ones before it have a tick. f.row: all four in one row, f.x, f.y: another place
  V.four = function (at, o, f) { f = f || {}; var W = 124, H = 40, X = f.x || 512, Y = f.y || 104; return ['add', 'copy', 'change', 'remove'].map(function (s, i) { var x = X + (f.row ? i : i % 2) * (W + 8), y = Y + (f.row ? 0 : Math.floor(i / 2) * (H + 8)), on = i + 1 === at, ok = i + 1 < at; return V.p('<g class="own"><rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + H + '" rx="12" fill="' + (on ? '#2F6FD8' : ok ? '#DDF0E4' : '#EEF1F6') + '" stroke="' + (on ? '#1F4FA8' : ok ? '#3F8F5F' : '#C3CCDB') + '" stroke-width="1.600"/><text x="' + (x + 12) + '" y="' + (y + 28) + '" style="font-size:21px;font-weight:700;fill:' + (on ? '#fff' : ok ? '#1F5B3E' : '#5B6B85') + '">' + (i + 1) + '&#160; ' + s + '</text></g>', o); }).join(''); };

  // ---- small things
  // the phone of a customer. (x, y) = its upper left corner, 118 x 176. big: the word on it; kind: 'ok' | 'bad' | 'wait'
  V.phoneD = function (x, y, big, kind, f) { f = f || {}; var w = f.w || 118, h = f.h || 172, c = { ok: db.C.ok, bad: db.C.bad, wait: ['#FFF4DC', '#C9963A', '#7A5614'] }[kind] || ['#EEF3FB', '#8DA3C4', INK], z = f.z || 25; return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="20" fill="#24304C"/><rect x="' + (x + 6) + '" y="' + (y + 6) + '" width="' + (w - 12) + '" height="' + (h - 12) + '" rx="15" fill="#fff"/><rect x="' + (x + w / 2 - 15) + '" y="' + (y + 11) + '" width="30" height="7" rx="3.500" fill="#24304C"/></g>' + k.known('wheelaway', x + w / 2, y + 45, 34) + '<text class="own" x="' + (x + w / 2) + '" y="' + (y + 88) + '" text-anchor="middle" style="font-size:20px;font-weight:600;fill:#4A5670">' + (f.head || 'Code') + '</text><g class="own"><rect x="' + (x + 13) + '" y="' + (y + 100) + '" width="' + (w - 26) + '" height="46" rx="10" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/><text x="' + (x + w / 2) + '" y="' + (y + 131) + '" text-anchor="middle" style="font-size:' + z + 'px;font-weight:700;fill:' + c[2] + '">' + big + '</text></g>'; };
  V.phone = function (x, y, big, kind, o, f) { return part(db.hl(x, y, f && f.w || 118, f && f.h || 172, 20, kind === 'bad') + V.phoneD(x, y, big, kind, f), KP(Object.assign({ now: [] }, o))); };
  // a small phone in a line of waiting customers, 40 x 66, with its middle at 0, 0
  V.mini = function (kind, z) { z = z || 1; var c = { ok: '#3F8F5F', bad: '#B4553F', wait: '#C9963A' }[kind] || '#8DA3C4'; return '<g class="own" transform="scale(' + z + ')"><rect x="-20" y="-33" width="40" height="66" rx="9" fill="#24304C"/><rect x="-16.500" y="-29" width="33" height="58" rx="6" fill="#fff"/><circle r="9.500" fill="' + c + '"/>' + (kind === 'ok' ? '<path d="M-4.400,.4 l3.200,3.200 l5.600,-6.400" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M0,-5 V.5 L3.800,3" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>') + '</g>'; };
  // a clock with a number that counts: V.clock(id, x, y, ['0 s', '1 s', ...], o) draws it, k.rollTo(id, n, mv, start, keys) turns it. x, y = its upper left corner
  V.clock = function (id, x, y, w, list, o, z) { z = z || 38; return part(db.hl(x, y, w, 74, 16) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="74" rx="16"/>' + k.known('schedule', x + 42, y + 37, 46), KP(Object.assign({ now: [] }, o))) + k.roll(id, x + w - 20, y + 50, list, z, Object.assign({ now: [] }, o)); };
  // a car from the side, 0, 0 = the middle of its wheels
  V.carD = function (c, z) { return '<g class="own" transform="scale(' + (z || 1) + ')"><path d="M-30,-4 V-13 q0,-4 4,-5 l8,-2 l8,-10 q2,-3 6,-3 h14 q4,0 7,3 l8,10 q7,1 7,7 V-4 Z" fill="' + c + '" stroke="#24345A" stroke-width="1.600" stroke-linejoin="round"/><path d="M-13,-20 l6,-8 h7 v8 Z M4,-20 v-8 h6 q2,0 3,1.500 l6,6.500 Z" fill="#DCE8F6" stroke="#24345A" stroke-width="1.200" stroke-linejoin="round"/><circle cx="-16" cy="-3" r="6.500" fill="#24345A"/><circle cx="-16" cy="-3" r="2.600" fill="#DCE1EA"/><circle cx="18" cy="-3" r="6.500" fill="#24345A"/><circle cx="18" cy="-3" r="2.600" fill="#DCE1EA"/></g>'; };
  // the box with the key of the car: a steel box with a keypad and a small window. open: its door is open, and the key hangs there
  V.keyboxD = function (x, y, open) {
    var s = '<g class="own"><rect x="' + x + '" y="' + y + '" width="210" height="176" rx="16" fill="' + k.twoTone('#6E7F9C') + '" stroke="#24345A" stroke-width="2"/><rect x="' + (x + 16) + '" y="' + (y + 16) + '" width="104" height="34" rx="7" fill="#EAF3EC" stroke="#24345A" stroke-width="1.400"/>', i; for (i = 0; i < 9; i++) s += '<rect x="' + (x + 16 + i % 3 * 36) + '" y="' + (y + 60 + Math.floor(i / 3) * 34) + '" width="32" height="28" rx="6" fill="#fff" stroke="#24345A" stroke-width="1.200"/><text x="' + (x + 32 + i % 3 * 36) + '" y="' + (y + 81 + Math.floor(i / 3) * 34) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#24345A">' + (i + 1) + '</text>';
    s += '<rect x="' + (x + 136) + '" y="' + (y + 16) + '" width="58" height="140" rx="9" fill="' + (open ? '#F4F7FC' : '#8D9CB6') + '" stroke="#24345A" stroke-width="1.600"/>' + (open ? '<path d="M' + (x + 165) + ',' + (y + 26) + ' v16" stroke="#24345A" stroke-width="3"/><circle cx="' + (x + 165) + '" cy="' + (y + 56) + '" r="14" fill="none" stroke="#B98A2F" stroke-width="7"/><path d="M' + (x + 165) + ',' + (y + 70) + ' v48 M' + (x + 165) + ',' + (y + 116) + ' h13 M' + (x + 165) + ',' + (y + 100) + ' h10" stroke="#B98A2F" stroke-width="7" stroke-linecap="round"/>' : '<circle cx="' + (x + 182) + '" cy="' + (y + 86) + '" r="4.500" fill="#24345A"/>'); return s + '</g>'; };

  // ---- the platform of the opening, straight from the front. d = the drawing tools of the panel
  V.boardD = function (d, x, y, w, c) { return d.line('M' + (x + 26) + ' ' + (y - 26) + 'v28M' + (x + w - 26) + ' ' + (y - 26) + 'v28', 0, 3) + d.box(x, y, w, 58, 6, c || '#24345F', 1.8); };
  // one coach, w wide, 216 high, with a door in its middle. open: 1
  V.coachD = function (d, x, y, w, open, c) {
    var m = x + w / 2, dw = 118, h = 212, win = (w - dw) / 2 - 34, s = d.box(x, y, w, h, 20, c || '#BFD0EE', 1.8) + d.box(x + 1, y + 150, w - 2, 16, 0, '#2E5FB4', 0) + d.line('M' + (x + 22) + ' ' + (y + 14) + 'H' + (x + w - 22), '#fff', 3);
    if (win > 24) [x + 18, x + w - 18 - win].forEach(function (q) { s += d.box(q, y + 40, win, 74, 8, '#F4F9FF', 1.5) + d.line('M' + (q + 10) + ' ' + (y + 66) + 'l14 -16', '#BFD0EE', 3); });
    s += d.box(m - dw / 2 - 5, y + 28, dw + 10, h - 28, 7, '#8794AE', 1.4);
    if (open) s += d.box(m - dw / 2, y + 33, dw, h - 33, 3, '#FFF8E6', 0) + d.box(m - dw / 2, y + 33, 15, h - 33, 3, '#CFE8DF', 1.4) + d.box(m + dw / 2 - 15, y + 33, 15, h - 33, 3, '#CFE8DF', 1.4) + d.line('M' + (m - 26) + ' ' + (y + 60) + 'h52', '#D9C79A', 3) + d.box(m - 28, y + 146, 56, 14, 4, '#7FA9DB', 1.2) + d.box(m - 28, y + 160, 56, 20, 3, '#A9C4E8', 1.2);
    else s += d.box(m - dw / 2, y + 33, dw / 2, h - 33, 3, '#F4F7FC', 1.5) + d.box(m, y + 33, dw / 2, h - 33, 3, '#F4F7FC', 1.5) + d.box(m - dw / 2 + 10, y + 46, dw / 2 - 20, 40, 5, '#DCE6F6', 1.2) + d.box(m + 10, y + 46, dw / 2 - 20, 40, 5, '#DCE6F6', 1.2);
    return s + d.disc(x + 40, y + h + 10, 13, '#46536E', 1.4) + d.disc(x + w - 40, y + h + 10, 13, '#46536E', 1.4); };
  // ---- the street of steps 8 and 9 in soft 3D. u right and down, v right and up
  var box = P.box, Q = P.Q, g = function (m, q) { return '<g transform="' + m + '">' + q + '</g>'; }, WALK = { t: '#F0ECE5', l: '#D8D2C7', r: '#C6BFB2' };
  // a piece of a street: a road at the front, a pavement, a lawn at the back
  K.Street75 = function (x, y) { var s = P.shadow(x, y + 8, -132, 132, -54, 54) + box(x, y, -132, 132, -54, 54, -10, 0, { t: '#CBDCC6', l: '#A9BDA4', r: '#93A88F' }, { R: 6 }), i, d = ''; s += P.plate(x, y, -132, 132, -54, -14, .2, '#BFC7D5', { R: 4 }) + box(x, y, -132, 132, -14, 6, 0, 3, WALK, { R: 2 }) + P.plate(x, y, 44, 58, 6, 14, .4, '#E4DDD1', { R: 1 }); for (i = -120; i < 118; i += 32) { var a = Q(x, y, i, -34), b = Q(x, y, i + 16, -34); d += 'M' + P.n(a[0]) + ',' + P.n(a[1]) + ' L' + P.n(b[0]) + ',' + P.n(b[1]) + ' '; } return s + '<path d="' + d + '" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>'; };
  // the post of the street signs, and one sign on it. side: -1 left, 1 right
  K.Pole75 = function (x, y) { return '<ellipse cx="' + (x + 2) + '" cy="' + (y + 1) + '" rx="9" ry="4" fill="#17233F" fill-opacity=".16"/>' + box(x, y, -1.8, 1.8, -1.8, 1.8, 0, 88, { t: '#DDE3EC', l: '#A9B5C9', r: '#8896AE' }); };
  K.Board75 = function (x, y, o) { var a = o.side < 0 ? -61 : 3, b = a + 58; return box(x, y, a, b, -2, 2, 64, 82, { t: '#8FA9D6', l: o.c || '#2C4273', r: '#22345C' }, { R: 1 }) + g(P.onU(x, y, -2.1, 82), '<rect x="' + (a + 1.6) + '" y="1.600" width="54.800" height="14.800" rx="1.600" fill="none" stroke="#fff" stroke-width=".9"/><text x="' + (a + 29) + '" y="12.300" text-anchor="middle" style="font-size:9.200px;font-weight:700;fill:#fff">' + o.text + '</text>'); };
  K.LetterBox75 = function (x, y) { return '<ellipse cx="' + (x + 1) + '" cy="' + (y + 1) + '" rx="7" ry="3" fill="#17233F" fill-opacity=".16"/>' + box(x, y, -1.4, 1.4, -1.4, 1.4, 0, 26, { t: '#B9C3D3', l: '#8A97AE', r: '#6E7B94' }) + box(x, y, -8, 8, -6, 6, 26, 42, { t: '#7FA6A8', l: '#4F8488', r: '#3C6B6F' }, { R: 2 }) + g(P.onU(x, y, -6, 42), '<rect x="-5" y="4" width="10" height="2.200" rx="1" fill="#17343A"/>'); };
  // the desk of the post office with an open list; the clerk is drawn before it
  K.Desk75 = function (x, y) { return P.shadow(x, y, -34, 34, -13, 13) + box(x, y, -32, 32, -11, 11, 0, 30, { t: '#EADFCF', l: '#E3D7C5', r: '#CDBFA9' }, { R: 3 }) + box(x, y, -35, 35, -13, 13, 30, 33.5, P.OAK, { R: 3 }) + P.plate(x, y, -18, 14, -9, 8, 33.8, '#FFFFFF', { R: 1 }) + [-5, -1, 3].map(function (v) { var a = Q(x, y, -14, v, 34), b = Q(x, y, 9, v, 34); return '<path d="M' + a.map(P.n).join(',') + ' L' + b.map(P.n).join(',') + '" stroke="#8DA3C4" stroke-width="1.200" stroke-linecap="round"/>'; }).join(''); };
  V.railD = function (d, x, y, w) { return d.box(x, y, w, 24, 2, '#DCE6F6', 1.6) + d.many(Math.floor(w / 24), function (q) { return d.disc(x + 14 + q * 24, y + 8, 2.6, '#8794AE', 0); }) + d.line('M' + x + ' ' + (y + 15) + 'H' + (x + w), '#D9B55A', 4); };
})();
