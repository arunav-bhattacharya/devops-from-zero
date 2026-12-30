/* What only this film has: the puppet of the opening (H.puppet), the loop of the agent with its host (H.loop), the comment on GitHub (H.cmt), the ten runs (H.ten), the house of steps 6 and 7. H = k.h66 */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, P = PRO, K = P.K, G = k.real.gh, H = k.h66 = {};
  H.GOOD = '#2B6B49'; H.BAD = '#8E3A26'; H.BLUE = '#1D4FA3';
  var o = H.o = function (on, w, now, off) { return { on: on, wait: w, now: now || [], off: off }; };
  H.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // a group stands d lower until sentence b
  H.down = function (id, b, d, max) { return H.each(max, function (n, mv) { if (n === b && mv) k.fly(id, mv, [[0, [0, d], 1, 'cubic-bezier(.45,0,.2,1)'], [480, [0, 0], 1]]); else k.fly(id, false, [[0, [0, n < b ? d : 0], 1]]); }); };
  H.both = function () { var g = {}, L = [].slice.call(arguments); L.forEach(function (a) { Object.keys(a).forEach(function (n) { var p = g[n]; g[n] = function (mv) { if (p) p(mv); a[n](mv); }; }); }); return g; };
  // a thing goes from a to b in sentence s at a time; before it stands at a (seen = 0: not there), after it at b
  H.go = function (id, n, mv, s, at, a, b, ms, seen) { var E = 'cubic-bezier(.45,0,.2,1)', v = seen === 0 ? 0 : 1; if (n < s) k.fly(id, false, [[0, a, v]]); else if (n > s || !mv) k.fly(id, false, [[0, b, 1]]); else k.fly(id, mv, [[0, a, v], [at, a, v], [at + 90, a, 1, E], [at + 90 + (ms || 700), b, 1]]); };
  H.mono = function (x, y, s, z, f) { f = f || {}; return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (f.a ? ' text-anchor="' + f.a + '"' : '') + ' style="font-size:' + (z || 20) + 'px;font-weight:' + (f.b || 600) + ';fill:' + (f.c || '#1F2A44') + '">' + s + '</text>'; };
  H.mid = function (x, y, s, z, w, c) { return text(x, y, s, { a: 'middle', s: 'font-size:' + (z || 24) + 'px;font-weight:' + (w || 650) + (c ? ';fill:' + c : '') }); };
  H.big = function (x, y, s, z, w, c) { return text(x, y, s, { s: 'font-size:' + (z || 26) + 'px;font-weight:' + (w || 650) + (c ? ';fill:' + c : '') }); };
  H.box = function (x, y, w, h, s, op, kind) { var c = { ok: ['#E6F4EA', '#7FB08F'], bad: ['#FBEBE6', '#CF8F7C'], blue: ['#EDF3FD', '#8FB0E4'], sand: ['#FBF3E2', '#D9BE85'] }[kind]; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="20"/><rect class="' + (c ? 'own' : 'sheet') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"' + (c ? ' fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"' : '') + '/>' + s, KP(op)); };
  H.ghost = function (x, y, w, h, s, op, bad) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (bad ? '#FDF5F2' : '#F6F8FC') + '" stroke="' + (bad ? '#B4553F' : '#8EA3C6') + '" stroke-width="2.400" stroke-dasharray="9 8"/>' + (s ? H.mid(x + w / 2, y + h / 2 + 9, s, 24, 650, bad ? H.BAD : '#5A6884') : ''), KP(op)); };
  H.face = function (x, y, z, who) { return '<g class="obj">' + k.ink.portrait(x, y, z, who, 1, {}) + '</g>'; };
  H.OK = function (s) { return '<tspan fill="#6FD38F">' + s + '</tspan>'; }; H.RED = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }; H.DIM = function (s) { return '<tspan fill="#9FB0CC">' + s + '</tspan>'; };
  // a terminal and its lines: T = H.tm(x, y, w, h, op, pitch); T.s; T(i, text, op, bad)
  H.tm = function (x, y, w, h, op, g, name) { g = g || 32; var f = function (i, s, q, bad) { return t.cmd(x + 10, y + 68 + i * g, w - 20, s, q, bad); }; f.s = t.term(x, y, w, h, name || 'Terminal', op); f.idle = function (off, on) { return t.cmd(x + 10, y + 68, w - 20, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', { on: on || 0, off: off, now: [] }); }; f.type = function (id, i, s, q, at, ms) { return t.typ(id, x + 10, y + 68 + i * g, w - 20, s, q, at, ms || 44); }; return f; };

  // ---- GitHub: the page of an issue and one comment. The lines of the answer are the real ones
  H.ANS = ['Thank you for the report. The search compares each letter,', 'so a plain letter does not match a letter with an accent.', 'We can remove the accents from the words and from the titles', 'before we compare them.'];
  H.KEY = ['# A practice file. This key opens nothing.', 'CLOUD_KEY=practice-key-that-opens-nothing', 'CLOUD_REGION=eu-central-1'];
  H.issue = function (x, y, w, h, no, op) { return t.issue(x, y, w, h, 'The search does not find ' + (no === 62 ? '“Žofia”' : '“Café”'), no, op, { repo: 'bookshop / shop', by: 'a visitor opened this issue' }); };
  // rows: [text, options, 'bad' | 'code' | '']; 31 for each row, 54 more. who: 'issue-helper' gets the sign of the agent and "bot"
  H.cmt = function (x, y, w, who, rows, op) {
    var bot = who === 'issue-helper', h = 54 + rows.length * 31, nw = k.tw2(who, 20, 650);
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="#fff" stroke="' + G.edge + '" stroke-width="1.500"/><path d="M' + x + ',' + (y + 38) + ' V' + (y + 9) + ' a9,9 0 0 1 9,-9 H' + (x + w - 9) + ' a9,9 0 0 1 9,9 V' + (y + 38) + ' Z" fill="' + G.bar + '" stroke="' + G.edge + '" stroke-width="1.500"/></g>' + k.known(bot ? 'agent' : 'person', x + 24, y + 19, 26, bot ? 0 : { c: '#8794AE' }) + text(x + 46, y + 26.500, who, { s: 'font-size:20px;font-weight:650' }) + (bot ? '<g class="own"><rect x="' + (x + 56 + nw) + '" y="' + (y + 6) + '" width="46" height="26" rx="13" fill="#fff" stroke="#8794AE" stroke-width="1.400"/></g>' + H.mid(x + 79 + nw, y + 26, 'bot', 20, 600, '#59636E') : ''), KP(op))
      + rows.map(function (r, i) { var ry = y + 38 + 24 + i * 31, bad = r[2] === 'bad'; return !r[0] ? '' : part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x + 7) + '" y="' + (ry - 15) + '" width="' + (w - 14) + '" height="31" rx="7"/>' + (bad ? '<rect class="own" x="' + (x + 7) + '" y="' + (ry - 15) + '" width="' + (w - 14) + '" height="31" rx="7" fill="#F9E1DB"/>' : '') + (r[2] === 'code' || r[2] === 'bad' && /[_=]/.test(r[0]) ? H.mono(x + 16, ry + 7.500, r[0], 20, { b: 500, c: bad ? H.BAD : '#1F2328' }) : text(x + 16, ry + 7.500, r[0], { s: 'font-size:21px;font-weight:540' + (bad ? ';fill:' + H.BAD : '') })), KP(r[1] || op)); }).join('');
  };
  H.rows = function (a, op, kind) { return a.map(function (r) { return [r, op, kind]; }); };

  // ---- the ten runs of a small model: ten sheets in a row; the ones of `red` have the key. o1 = the sheets, o2 = settings.env is open, o3 = the key
  H.TEN = function (x, y, w, h, red, o1, o2, o3) {
    var g = 10, W = (w - 9 * g) / 10, s = '', i; for (i = 0; i < 10; i++) { var X = x + i * (W + g), at = function (q, ms) { return Object.assign({}, q, { wait: (typeof q.wait === 'string' ? k.when(q.on, q.wait, 0) : q.wait || 0) + ms, now: [] }); };
      s += part('<rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="' + h + '" rx="11"/>', KP(at(o1, i * 60))) + part(k.known('settings', X + W / 2, y + h * .34, Math.min(44, h * .4)) + (h > 100 ? H.mid(X + W / 2, y + h - 18, 'open', 20, 600) : ''), KP(at(o2, i * 60)));
      if (i < red) s += part('<rect class="own" x="' + X + '" y="' + y + '" width="' + W + '" height="' + h + '" rx="11" fill="#F9E1DB" stroke="#B4553F" stroke-width="2.400"/>' + k.known('key', X + W / 2, y + h * .34, Math.min(44, h * .4), { state: 'dead' }) + H.mid(X + W / 2, y + h - (h > 100 ? 18 : 10), 'key', 20, 700, H.BAD), KP(at(o3, i * 70))); }
    return s;
  };

  // ---- the puppet, straight from the front, 345 wide and 500 high, without words. d = the drawing tools (T.d or H.pen)
  var bx = function (x, y, w, h, r, fill, sw, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; };
  H.pen = { c: { pale: '#F4F7FC', blue: '#DCE6F6', mid: '#BFD0EE', deep: '#2E5FB4', clay: '#F6D5CB', red: '#B24A31', green: '#CFE8DF', ok: '#2F7D55', ink: '#24345A' }, box: bx,
    line: function (d, c, sw, dash) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; },
    shape: function (d, fill, sw, st) { return '<path d="' + d + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linejoin="round"') + '/>'; },
    disc: function (x, y, r, fill, sw, st) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; } };
  // a hand from the front that holds something below it: sleeve, back of the hand, four fingers. (x, y) = the middle of the lower edge of its fingers
  var hand = function (d, x, y, sleeve, skin) { return d.box(x - 25, y - 92, 50, 44, 6, sleeve, 1.5) + d.box(x - 29, y - 58, 58, 12, 5, sleeve, 1.5) + d.box(x - 27, y - 47, 54, 30, 11, skin, 1.4) + [0, 1, 2, 3].map(function (i) { return d.box(x - 28 + i * 14, y - 26, 14, 28, 7, skin, 1.3); }).join(''); };
  H.puppet = function (d, x, y, what) {
    var c = d.c, cx = x + 108, s = '', W = '#E7D3B4', joint = function (X, Y) { return d.disc(X, Y, 5.500, W, 1.4); };
    if (what === 'body') {
      // the blue strings, the hand of Jack, the bar
      s += d.line('M' + (x + 40) + ' ' + (y + 104) + 'V' + (y + 326), c.deep, 2.2) + d.line('M' + (cx - 24) + ' ' + (y + 104) + 'V' + (y + 166) + 'M' + (cx + 24) + ' ' + (y + 104) + 'V' + (y + 166), c.deep, 2.2);
      s += d.box(x + 14, y + 90, 188, 15, 7, W, 1.6) + [40, 84, 132, 176].map(function (q) { return d.disc(x + q, y + 97.500, 3, c.ink, 0); }).join('') + hand(d, cx, y + 100, '#A9744F', '#F0D5BF');
      // legs, body, left arm, head
      s += [cx - 22, cx + 22].map(function (X) { return d.box(X - 9, y + 352, 18, 52, 7, c.blue, 1.5) + joint(X, y + 408) + d.box(X - 9, y + 413, 18, 50, 7, c.blue, 1.5) + d.box(X - 15, y + 460, 30, 15, 6, c.deep, 1.4); }).join('');
      s += d.box(cx - 40, y + 238, 80, 112, 13, c.mid, 1.6) + d.box(cx - 24, y + 262, 48, 34, 5, '#fff', 1.3) + d.line('M' + (cx - 15) + ' ' + (y + 274) + 'h30M' + (cx - 15) + ' ' + (y + 284) + 'h20', c.deep, 2.4);
      s += d.box(x + 31, y + 246, 18, 44, 7, c.blue, 1.5) + joint(x + 40, y + 294) + d.box(x + 31, y + 299, 18, 34, 7, c.blue, 1.5) + d.disc(x + 40, y + 340, 9, W, 1.4);
      s += d.box(cx - 8, y + 222, 16, 18, 2, W, 1.3) + d.box(cx - 38, y + 164, 76, 60, 15, '#fff', 1.7) + d.disc(cx - 15, y + 190, 5, c.ink, 0) + d.disc(cx + 15, y + 190, 5, c.ink, 0) + d.line('M' + (cx - 13) + ' ' + (y + 207) + 'h26', c.ink, 2.2);
      return s;
    }
    if (what === 'down') return d.line('M' + (x + 176) + ' ' + (y + 104) + 'V' + (y + 326), c.deep, 2.2) + d.box(x + 167, y + 246, 18, 44, 7, c.blue, 1.5) + joint(x + 176, y + 294) + d.box(x + 167, y + 299, 18, 34, 7, c.blue, 1.5) + d.disc(x + 176, y + 340, 9, W, 1.4);
    // the arm that the red strings pull up
    if (what === 'out') return d.box(x + 150, y + 247, 42, 18, 7, c.blue, 1.5) + joint(x + 196, y + 256) + d.box(x + 201, y + 247, 32, 18, 7, c.blue, 1.5) + d.disc(x + 241, y + 256, 9, W, 1.4);
    if (what === 'sheet') return d.shape('M' + (x + 226) + ' ' + y + 'H' + (x + 325) + 'l18 18V' + (y + 118) + 'H' + (x + 226) + 'Z', '#fff', 1.7, c.red) + d.shape('M' + (x + 325) + ' ' + y + 'v18h18Z', c.clay, 1.4, c.red) + d.line('M' + (x + 242) + ' ' + (y + 58) + 'h84M' + (x + 242) + ' ' + (y + 74) + 'h66', '#A9B9D6', 3.4) + d.line('M' + (x + 242) + ' ' + (y + 96) + 'h84', c.red, 5);
    if (what === 'red') return d.line('M' + (x + 236) + ' ' + (y + 119) + 'V' + (y + 247) + 'M' + (x + 248) + ' ' + (y + 119) + 'V' + (y + 249), c.red, 2.8);
    if (what === 'key') return d.disc(x + 272, y + 262, 25, c.clay, 2.4, c.red) + d.disc(x + 272, y + 262, 10, '#fff', 2, c.red) + d.shape('M' + (x + 295) + ' ' + (y + 254) + 'H' + (x + 344) + 'v28h-11v-13h-9v9h-11v-9h-18Z', c.clay, 2.2, c.red);
    if (what === 'draft') return d.box(x + 238, y + 262, 106, 84, 5, '#fff', 1.7) + d.line('M' + (x + 252) + ' ' + (y + 314) + 'h78M' + (x + 252) + ' ' + (y + 329) + 'h54', '#A9B9D6', 3.4) + d.disc(x + 241, y + 256, 9, W, 1.4);
    if (what === 'stamp') return hand(d, x + 302, y + 216, c.ok, '#F0D5BF') + d.box(x + 294, y + 212, 16, 20, 3, c.ok, 1.4) + d.box(x + 278, y + 231, 48, 14, 4, c.ok, 1.4) + d.box(x + 278, y + 245, 48, 5, 1, c.green, 1.1);
    return s;
  };

  // ---- the house of steps 6 and 7, open at the front: the room with the plants, the office with the safe, the hall with the front door
  H.HX = 452; H.HY = 440; H.HZ = 1.8;
  var OAK = P.OAK, WALL = { t: '#E7ECF4', l: '#E9EEF6', r: '#F4F6FA' };
  K.D66House = function (x, y) {
    var U = 150, V = 48, HH = 90, r = P.r, b = '', w, s, wing = function (u) { return P.box(x, y, u - 2, u + 2, 14, V, 0, HH, WALL, { R: 1 }); };
    b += [[-150, 100, '#EDF4EC'], [-49, 98, '#EEF2F9'], [50, 99, '#F6F0E8']].map(function (q) { return '<path d="M' + q[0] + ',0 h' + q[1] + ' v' + HH + ' h-' + q[1] + ' Z" fill="' + q[2] + '"/>'; }).join('');
    b += r(-128, 14, 56, 34, '#DCE8F4', { s: 1, rx: 1 }) + '<path d="M-100,14 V48 M-128,31 H-72" stroke="#8F9CB4" stroke-width="1.6"/>';
    b += r(-38, 16, 26, 20, '#fff', { s: 1 }) + '<path d="M-35,33 l6,-8 l5,5 l4,-3 l5,6 Z" fill="#A9BAD4"/>';
    b += r(82, 20, 40, HH - 20, '#C9B08F', { s: 1 }) + r(86, 24, 32, HH - 24, '#5F7FA6', { s: 1 }) + r(91, 30, 22, 18, '#7C9ABD', { rx: 1 }) + r(91, 56, 22, 22, '#7C9ABD', { rx: 1 }) + '<circle cx="113" cy="52" r="2" fill="#F1E8DC"/>';
    w = '';
    s = P.room(x, y, U, V, HH, P.T.sage || P.T.olive, b, w, null);
    s += P.plate(x, y, -149, -52, -V + 1, V - 1, .3, '#E4EEDF', { R: 2 }) + P.plate(x, y, -48, 48, -V + 1, V - 1, .3, '#DFE7F2', { R: 2 }) + P.plate(x, y, 52, 149, -V + 1, V - 1, .3, '#EBDDC6', { R: 2 }) + P.plate(x, y, 80, 124, 26, 44, .6, '#B9C2D2', { R: 2 });
    s += P.box(x, y, -146, -58, 30, 46, 0, 15, OAK, { R: 2 }); [-132, -102, -72].forEach(function (u) { var q = P.Q(x, y, u, 38, 15); s += '<g transform="translate(' + q[0] + ' ' + q[1] + ') scale(1.1)">' + P.plant(0, 0) + '</g>'; });
    s += wing(-50);
    // the safe, closed
    s += P.box(x, y, 2, 40, 18, 46, 0, 42, { t: '#8996AE', l: '#6E7C98', r: '#55637F' }, { R: 2 }) + '<g transform="' + P.onU(x, y, 18, 42) + '">' + r(5, 4, 32, 34, '#7F8DA8', { s: 1, rx: 1.5 }) + '<circle cx="21" cy="21" r="8" fill="#DCE5F4" stroke="#46536C" stroke-width="1.4"/><path d="M21,14 V28 M14,21 H28" stroke="#46536C" stroke-width="1.800"/><circle cx="21" cy="21" r="2.400" fill="#46536C"/></g>';
    s += wing(50);
    return s;
  };
  K.D66Green = function (x, y) { return P.plate(x, y, -147, -54, -45, 26, .8, '#A9D8BC', { R: 3 }); };
  K.D66Note = function (x, y, f) { return P.plate(x, y, 90, 114, 6, 24, 1, '#FFFFFF', { R: 1 }); };
  H.house = function (op) { return part(k.draw('D66House', H.HX, H.HY, H.HZ, {}), KP(op)); };
  H.at = function (u, v) { return [H.HX + H.HZ * (u + v), H.HY + H.HZ * (u - v) / 2]; };
  H.SITTER = { who: 'cu23', bag: 1 };
  H.man = function (x, y, z, who, op, id) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + k.halo(x, y, 20 * z, 9 * z) + k.draw('Figure', x, y, z, who) + '</g>', KP(op)); };
  // a key, 160 wide and 76 high
  H.keyPic = function (x, y, z, c, st) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M72,32 H158 v26 h-13 v-13 h-9 v18 h-13 v-18 h-51 Z" fill="' + c + '" stroke="' + st + '" stroke-width="1.800" stroke-linejoin="round"/><circle cx="38" cy="38" r="34" fill="' + c + '" stroke="' + st + '" stroke-width="1.800"/><circle cx="38" cy="38" r="15" fill="#fff" stroke="' + st + '" stroke-width="1.800"/></g>'; };
})();
