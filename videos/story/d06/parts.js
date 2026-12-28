/* What only this film has: the drawer with three locks (the picture of one file: owner, group, others), the users with their colours, the nine letters, the clock of the night, a calendar, the page of the shop, and the theatre of steps 3 and 4.
   Colours in the full film: root = clay, report = green, victor = plum, www-data = blue. The user report is a gear, not a person.
     D.tag(x, y, name, o, z)            the name tag of a user, (x, y) = its middle. D.tagSvg(name, z) = the same around 0, 0, for a movement
     D.drawer(x, y, w, file, users, o)  the drawer: the file stands in it, three locks on its front, each with the key of a user. users = [owner, group, others]; null = no key. 262 high. D.lockKey(...) one key alone
     D.nine(id, x, y, z, text, o)       the letters of the permissions, each one alone, so no two join
     D.night(x, y, r, o)                a round clock with 23:30 and the moon, for the nightly job (d07 can use it)
     D.cal(x, y, month, day, o, z)      a leaf of a calendar
     D.shop(x, y, w, h, o)              the page "Sales in December" of the shop; D.NEW, D.OLD = its numbers
     D.mv(id, svg, o), D.go(n, T)       a part that moves, and its life: T = { id: [[x, y, opacity], [sentence, '@word', { x, y, o }, ms, delay], ...] }
     D.hall(id, on, f)                  the corridor behind the stage with three doors; D.at(u, v, z) a place in it */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, text = k.text, draw = k.draw, KP = t.KP, B = t.B, E = 'cubic-bezier(.45,0,.2,1)', D = k.D6 = {};
  D.BAD = '#B4553F'; D.GOOD = '#3F8F5F'; D.BLUE = '#2F6FD8'; D.USER = { root: '#B24A31', report: '#2F7D55', victor: '#7C5468', 'www-data': '#3767B0', all: '#5B6880' };
  D.o = function (on, wait, more) { return Object.assign({ on: on, wait: wait, now: [] }, more); };
  var LU = function (z, s) { return '<g transform="scale(' + z + ') translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">' + s + '</g>'; };
  // a gear with eight teeth around (x, y)
  D.gear = function (x, y, r, fill, hole, line) { var d = '', i, a, p = function (q, w) { return (x + w * Math.cos(q)).toFixed(2) + ' ' + (y + w * Math.sin(q)).toFixed(2); }; for (i = 0; i < 8; i++) { a = i * Math.PI / 4; d += (i ? 'L' : 'M') + p(a - .27, r * .76) + 'L' + p(a - .18, r) + 'L' + p(a + .18, r) + 'L' + p(a + .27, r * .76); } return '<path d="' + d + 'Z" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="1.500"' : '') + ' stroke-linejoin="round"/><circle cx="' + x + '" cy="' + y + '" r="' + r * .34 + '" fill="' + (hole || '#fff') + '"' + (line ? ' stroke="' + line + '" stroke-width="1.500"' : '') + '/>'; };
  k.known.add('d6job', 'The job', '#2F7D55', '<path d="' + (function () { var d = '', i, a, p = function (q, w) { return (w * Math.cos(q)).toFixed(2) + ' ' + (w * Math.sin(q)).toFixed(2); }; for (i = 0; i < 8; i++) { a = i * Math.PI / 4; d += (i ? 'L' : 'M') + p(a - .27, 5.6) + 'L' + p(a - .18, 7.4) + 'L' + p(a + .18, 7.4) + 'L' + p(a + .27, 5.6); } return d + 'Z M2.600 0 A2.600 2.600 0 1 0 -2.600 0 A2.600 2.600 0 1 0 2.600 0Z'; })() + '" fill="#fff" fill-rule="evenodd"/>');
  k.known.add('d6prog', 'Program', '#5B6C93', LU(.62, '<rect x="3" y="4" width="18" height="16" rx="2.500"/><path d="M3 9h18"/><path d="M10 12.200v5l4.200-2.500z" fill="#fff"/>'));
  k.known.add('d6add', 'New user', '#5B6C93', LU(.62, '<circle cx="9.500" cy="8" r="4"/><path d="M2.500 21v-1.500a5.500 5.500 0 0 1 5.500-5.500h3a5.500 5.500 0 0 1 5.500 5.500V21M19 8v6M16 11h6"/>'));
  k.known.add('d6group', 'Group', '#5B6C93', LU(.62, '<circle cx="9" cy="8" r="3.600"/><path d="M2.500 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1M16 4.600a3.600 3.600 0 0 1 0 6.800M18 14.400a5 5 0 0 1 3.500 4.600v1"/>'));
  k.known.add('d6bad', 'Attacker', '#46536C', LU(.7, '<path d="M2.500 12h19M6 12l1.500-7h9L18 12"/><circle cx="7.500" cy="17" r="3"/><circle cx="16.500" cy="17" r="3"/><path d="M10.500 17h3"/>'));
  k.known.add('d6hand', 'By hand', '#7C5468', LU(.62, '<path d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.500V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.860-5.990-2.340l-3.600-3.600a2 2 0 0 1 2.830-2.820L7 15"/>'));
  var ICON = { root: 'key', report: 'd6job', victor: 'person', 'www-data': 'browser' };

  // ---- small helpers
  D.card = function (x, y, w, h, inner, o, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="17"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + inner, KP(o)); };
  D.mono = function (x, y, s, z, c, a, b) { return '<text class="mono own" xml:space="preserve" x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + (z || 20) + 'px;fill:' + (c || '#1F2A44') + (b ? ';font-weight:' + b : '') + '">' + s + '</text>'; };
  D.big = function (x, y, s, z, c, o, a) { return part('<text class="own" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" style="font-size:' + z + 'px;font-weight:700;fill:' + (c || '#1F2A44') + '">' + s + '</text>', KP(o)); };
  D.signSvg = function (x, y, bad, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')"><circle r="18" fill="#fff"/><circle r="15" fill="' + (bad ? '#B24A31' : '#2F7D55') + '"/>' + (bad ? '<path d="M-5.500,-5.500 l11,11 m0,-11 l-11,11"' : '<path d="M-7,.5 l4.800,4.800 l9,-10"') + ' fill="none" stroke="#fff" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/></g>'; };
  D.sign = function (x, y, bad, o, z) { return part(D.signSvg(x, y, bad, z), KP(o)); };
  D.box = function (x, y, w, h, fill, line, r, dash) { return '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r === undefined ? 12 : r) + '" fill="' + fill + '"' + (line ? ' stroke="' + line + '" stroke-width="2"' : '') + (dash ? ' stroke-dasharray="9 8"' : '') + '/>'; };
  D.word = function (x, y, a, b, o, o2) { return D.big(x, y, a, 58, '#1F4FA8', o, 'start') + t.txt(x + k.tw2(a, 58, 700) + 30, y - 4, b, o2 || o, { s: 'font-size:27px;font-weight:600' }); };
  D.mv = function (id, svg, o) { return part('<g id="' + id + '">' + svg + '</g>', KP(Object.assign({ on: 0, now: [] }, o))); };
  D.go = function (n, T, more) {
    var go = {}, j; for (j = 0; j <= n; j++) (function (j) { go[j] = function (mv) {
      Object.keys(T).forEach(function (id) { var L = T[id], s = L[0].slice(), F = null, last = 0; L.slice(1).forEach(function (q) { var a = q[2], nx = [a.x === undefined ? s[0] : a.x, a.y === undefined ? s[1] : a.y, a.o === undefined ? s[2] : a.o]; if (q[0] < j || (q[0] === j && !mv)) { s = nx; return; } if (q[0] > j) return;
          if (!F) F = [[0, [s[0], s[1]], s[2]]]; var b = Math.max(last, k.when(q[0], q[1], 0) + (q[4] || 0)), ms = q[3] || 600; F.push([b, [s[0], s[1]], s[2], E], [b + ms, [nx[0], nx[1]], nx[2]]); last = b + ms; s = nx; });
        if (F) k.fly(id, mv, F); else k.fly(id, false, [[0, [s[0], s[1]], s[2]]]); });
      if (more) more(j, mv); }; })(j); return go;
  };
  // the prompt with nothing behind it, and the block of the cursor. (x, y) as in t.cmd
  D.prompt = function (x, y, o) { var n = 4 + k.dir.length; return part('<text class="mono term" xml:space="preserve" x="' + (x + 12) + '" y="' + (y + 7) + '"><tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan></text><rect class="own" x="' + (x + 13 + 12 * n) + '" y="' + (y - 12) + '" width="10" height="24" fill="#E9EBEE"/>', KP(Object.assign({ now: [] }, o))); };
  D.red = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }; D.grn = function (s) { return '<tspan fill="#8FE0AE">' + s + '</tspan>'; };
  // a line of ls -l: D.ls('report', 'report', '94', 'Nov 30 23:30', 'sales-2026-11.csv'). One letter is 12 wide: the owner begins at letter 13
  D.ls = function (own, grp, size, date, file, c) { var f = c || function (s) { return s; }, p = function (s) { while (s.length < 6) s += ' '; return s; }; return k.apart('-rw-r--r--') + ' 1 ' + f(p(own)) + ' ' + f(p(grp)) + ' ' + size + ' ' + date + ' ' + file; };

  // ---- the users
  D.tagW = function (name, z) { return (name.length * 13.2 + 66) * (z || 1); };
  D.tagSvg = function (name, z) { z = z || 1; var c = D.USER[name] || '#5B6880', w = D.tagW(name), dark = k.twoTone(c); return '<g transform="scale(' + z + ')"><g class="own"><rect x="' + -w / 2 + '" y="-22" width="' + w + '" height="44" rx="13" fill="' + dark + '"/><rect x="' + (-w / 2 + 1.5) + '" y="-20.500" width="' + (w - 3) + '" height="41" rx="11.500" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width="1.500"/><g transform="translate(' + (-w / 2 + 25) + ' 0)">' + D.glyph(name) + '</g><text class="mono" x="' + (-w / 2 + 48) + '" y="7.600" style="font-size:22px;font-weight:700;fill:#fff">' + name + '</text></g></g>'; };
  D.glyph = function (name) { return name === 'root' ? '<g transform="translate(0 9)">' + D.keyShape('#fff', .5, 1) + '</g>' : name === 'report' ? D.gear(0, 0, 12.5, '#fff', D.USER.report) : name === 'www-data' ? LU(.95, '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.500 3.500 3.500 14.500 0 18M12 3c-3.500 3.500-3.500 14.500 0 18"/>') : '<circle cy="-5" r="5.400" fill="#fff"/><path d="M-10,11 q0,-10 10,-10 q10,0 10,10z" fill="#fff"/>'; };
  D.tag = function (x, y, name, o, z) { z = z || 1; var w = D.tagW(name, z); return part('<rect class="hl" x="' + (x - w / 2 - 6) + '" y="' + (y - 22 * z - 6) + '" width="' + (w + 12) + '" height="' + (44 * z + 12) + '" rx="' + (13 * z + 6) + '"/><g transform="translate(' + x + ' ' + y + ')">' + D.tagSvg(name, z) + '</g>', KP(o)); };

  // ---- the locks. A key stands upright: its ring is at 0, 0 and its teeth look up
  D.keyShape = function (c, z, flat) { return '<g transform="scale(' + z + ')"><path d="M-4,-9 V-44 H4 V-40 H11 V-33 H4 V-29 H9 V-22 H4 V-9" fill="' + c + '"' + (flat ? '' : ' stroke="#24345A" stroke-width="1.500"') + ' stroke-linejoin="round"/><circle r="13" fill="' + c + '"' + (flat ? '' : ' stroke="#24345A" stroke-width="1.500"') + '/><circle r="5" fill="' + (flat ? '#0B1B3A' : '#fff') + '" fill-opacity="' + (flat ? .45 : 1) + '"' + (flat ? '' : ' stroke="#24345A" stroke-width="1.200"') + '/></g>'; };
  D.key = function (x, y, z, c) { return '<g class="own" transform="translate(' + x + ' ' + y + ')">' + D.keyShape(c, z) + '</g>'; };
  D.padlock = function (x, y, z, c, open) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-12,-3 V-13 a12,12 0 0 1 24,0 V' + (open ? '-11' : '-3') + '" fill="none" stroke="#24345A" stroke-width="5" stroke-linecap="round"/><rect x="-20" y="-5" width="40" height="32" rx="7" fill="' + c + '" stroke="#24345A" stroke-width="1.500"/><circle cy="8" r="4.200" fill="#fff"/><path d="M0,9 V18" stroke="#fff" stroke-width="3.600" stroke-linecap="round"/></g>'; };
  // one key in its lock with the name of its user. (cx, y) = the middle of the lock
  D.lockKeySvg = function (cx, y, name, w, c) { c = c || D.USER[name]; var nw = name.length * 12 + 18, z = Math.min(1, (w - 4) / nw); return D.padlock(cx, y, 1.1, c) + D.key(cx, y + 72, .92, c) + '<g class="own"><rect x="' + (cx - nw * z / 2) + '" y="' + (y + 88) + '" width="' + nw * z + '" height="30" rx="8" fill="' + c + '"/><text class="mono" x="' + cx + '" y="' + (y + 110) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + name + '</text></g>'; };
  D.L3 = ['Owner', 'Group', 'Others'];
  D.drawerSvg = function (x, y, w, file, o) {
    o = o || {}; var g = w / 3, s = '<g class="own"><path d="M' + (x + 24) + ',' + (y + 80) + ' V' + (y + 8) + ' a8,8 0 0 1 8,-8 H' + (x + w - 52) + ' l28,26 V' + (y + 80) + ' Z" fill="' + (o.paper || '#fff') + '" stroke="#24345A" stroke-width="1.600" stroke-linejoin="round"/><path d="M' + (x + w - 52) + ',' + y + ' v26 h28" fill="#DCE6F6" stroke="#24345A" stroke-width="1.400" stroke-linejoin="round"/><rect x="' + x + '" y="' + (y + 56) + '" width="' + w + '" height="206" rx="14" fill="#BFD0EE" stroke="#24345A" stroke-width="1.700"/>', i;
    for (i = 0; i < 3; i++) s += '<rect x="' + (x + 9 + i * (w - 9) / 3) + '" y="' + (y + 66) + '" width="' + ((w - 9) / 3 - 9) + '" height="186" rx="9" fill="#F4F7FC" stroke="#24345A" stroke-width="1.200"/>';
    s += '</g>' + (file ? D.mono(x + (w < 320 ? 33 : 40), y + 38, file, 20, 0, 0, 700) : ''); for (i = 0; i < 3; i++) s += '<text class="own" x="' + (x + 4.5 + (i + .5) * (w - 9) / 3) + '" y="' + (y + 92) + '" text-anchor="middle" style="font-size:20px;font-weight:650;fill:#1F2A44">' + D.L3[i] + '</text>';
    return s;
  };
  D.lockX = function (x, w, i) { return x + 4.5 + (i + .5) * (w - 9) / 3; };
  D.lockKey = function (x, y, w, i, name, o, c) { return part(D.lockKeySvg(D.lockX(x, w, i), y + 126, name, (w - 9) / 3 - 9, c), KP(o)); };
  D.drawer = function (x, y, w, file, users, o, f) { var s = part('<rect class="hl" x="' + (x - 7) + '" y="' + (y + 49) + '" width="' + (w + 14) + '" height="220" rx="19"/>' + D.drawerSvg(x, y, w, file, f), KP(o)), q = Object.assign({}, o, { now: [] }); (users || []).forEach(function (u, i) { if (u) s += D.lockKey(x, y, w, i, u, q, u === 'all' ? '#5B6880' : 0); }); return s; };

  // ---- the nine letters: each one is its own text. z = the size, u = the width of a letter
  D.nine = function (id, x, y, z, s, o, c) { var u = z * .62; return part(s.split('').map(function (q, i) { return '<g id="' + id + i + '"><text class="mono own" x="' + (x + (i + .5) * u) + '" y="' + (y + z * .33) + '" text-anchor="middle" style="font-size:' + z + 'px;font-weight:700;fill:' + (q === '-' ? '#97A2B6' : c || '#1F2A44') + '">' + q + '</text></g>'; }).join(''), KP(o)); };
  // three letters as three small keys of a board: D.rwx(x, y, 'rw-', o). x = the left edge, 58 wide each
  D.rwx = function (x, y, s, o, z, c) { z = z || 1; return part(s.split('').map(function (q, i) { var on = q !== '-', X = x + i * 58 * z; return '<g class="own"><rect x="' + X + '" y="' + (y - 25 * z) + '" width="' + 50 * z + '" height="' + 50 * z + '" rx="' + 11 * z + '" fill="' + (on ? k.twoTone(c || '#2F6FD8') : '#EEF2F8') + '" stroke="' + (on ? 'none' : '#B9C5D9') + '" stroke-width="1.600"/><text class="mono" x="' + (X + 25 * z) + '" y="' + (y + 10 * z) + '" text-anchor="middle" style="font-size:' + 30 * z + 'px;font-weight:700;fill:' + (on ? '#fff' : '#8794AE') + '">' + q + '</text></g>'; }).join(''), KP(o)); };

  // ---- the time
  D.nightSvg = function (x, y, r, hm) { hm = hm || [23, 30]; var a = function (d, l, w, c) { var q = d * Math.PI / 180; return '<path d="M' + x + ',' + y + ' L' + (x + Math.sin(q) * l) + ',' + (y - Math.cos(q) * l) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }, s = '', i, q; for (i = 0; i < 12; i++) { q = i * Math.PI / 6; s += '<path d="M' + (x + Math.sin(q) * r * .84) + ',' + (y - Math.cos(q) * r * .84) + ' L' + (x + Math.sin(q) * r * (i % 3 ? .76 : .68)) + ',' + (y - Math.cos(q) * r * (i % 3 ? .76 : .68)) + '" stroke="#AFC0E4" stroke-width="' + r * (i % 3 ? .04 : .065) + '" stroke-linecap="round"/>'; }
    var night = hm[0] > 20 || hm[0] < 6; return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (night ? '#24345F' : '#fff') + '" stroke="#8EA3C6" stroke-width="' + r * .07 + '"/>' + s + (night ? '<path d="M' + (x + r * .30) + ',' + (y - r * .52) + ' a' + r * .21 + ',' + r * .21 + ' 0 1 0 ' + r * .24 + ',' + r * .26 + ' a' + r * .17 + ',' + r * .17 + ' 0 0 1 ' + -r * .24 + ',' + -r * .26 + 'z" fill="#F3E3A8"/>' : '') + a((hm[0] % 12 + hm[1] / 60) * 30, r * .46, r * .1, night ? '#fff' : '#24345A') + a(hm[1] * 6, r * .64, r * .07, night ? '#fff' : '#24345A') + '<circle cx="' + x + '" cy="' + y + '" r="' + r * .08 + '" fill="' + (night ? '#fff' : '#24345A') + '"/></g>'; };
  D.night = function (x, y, r, o, hm) { return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + (r + 8) + '"/>' + D.nightSvg(x, y, r, hm), KP(o)); };
  D.calSvg = function (x, y, mon, day, z, red) { z = z || 1; var w = 116 * z, h = 112 * z; return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + 14 * z + '" fill="#fff" stroke="#8EA3C6" stroke-width="1.800"/><path d="M' + x + ',' + (y + 36 * z) + ' V' + (y + 14 * z) + ' a' + 14 * z + ',' + 14 * z + ' 0 0 1 ' + 14 * z + ',' + -14 * z + ' H' + (x + w - 14 * z) + ' a' + 14 * z + ',' + 14 * z + ' 0 0 1 ' + 14 * z + ',' + 14 * z + ' V' + (y + 36 * z) + ' Z" fill="' + (red ? '#B4553F' : '#3F66A9') + '"/><text x="' + (x + w / 2) + '" y="' + (y + 26 * z) + '" text-anchor="middle" style="font-size:' + Math.max(20, 21 * z) + 'px;font-weight:650;fill:#fff">' + mon + '</text>' + (day ? '<text x="' + (x + w / 2) + '" y="' + (y + 91 * z) + '" text-anchor="middle" style="font-size:' + 54 * z + 'px;font-weight:700;fill:#1F2A44">' + day + '</text>' : '') + '</g>'; };
  D.cal = function (x, y, mon, day, o, z, red) { z = z || 1; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (116 * z + 12) + '" height="' + (112 * z + 12) + '" rx="' + (14 * z + 6) + '"/>' + D.calSvg(x, y, mon, day, z, red), KP(o)); };

  // ---- the report and the page of the shop
  D.BOOKS = ['A Map of Rain', 'Bread and Salt', 'Small Boats', 'The Last Tram', 'The Winter Harbour']; D.OLD = [9, 14, 6, 9, 3]; D.NEW = [99, 111, 100, 107, 411];
  D.F12 = 'sales-2026-12.csv'; D.F11 = 'sales-2026-11.csv';
  // a file as a row: its sign, its name and the tag of its owner. state: '' | 'bad' | 'good'
  D.fileRow = function (x, y, w, name, own, o, state) { return D.card(x, y, w, 84, k.fileSign(x + 40, y + 42, 50, state) + D.mono(x + 78, y + 50, name, 22, 0, 0, 650), o, state === 'bad') + D.tag(x + w - D.tagW(own) / 2 - 18, y + 42, own, Object.assign({}, o, { now: [] })); };

  // ---- the theatre. F = its size, (RX, RY) = the middle of the floor
  var F = 1.74, RX = 424, RY = 436, U = 122, V = 54, H = 100, r = P.r, DX = [-104, -30, 44], DW = 44, DH = 74;
  D.at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [RX + F * q[0], RY + F * q[1]]; };
  var OPEN = function (x) { return P.r(x, H - DH, DW, DH, '#7E93B6', { s: 1, rx: 2 }) + P.r(x + 4, H - DH + 4, DW - 8, DH - 4, '#2C3F66') + '<path d="M' + (x + 4) + ',' + (H - DH + 4) + ' l11,9 V' + H + ' H' + (x + 4) + 'z" fill="#A9BCD9" stroke="#6E86AB" stroke-width="1"/>'; };
  var SHUT = function (x) { return P.r(x, H - DH, DW, DH, '#7E93B6', { s: 1, rx: 2 }) + P.r(x + 4, H - DH + 4, DW - 8, DH - 4, '#A9BCD9') + P.r(x + 10, H - DH + 11, DW - 20, 22, '#C6D4E9', { s: 1, w: .6 }) + P.r(x + 10, H - DH + 39, DW - 20, 24, '#C6D4E9', { s: 1, w: .6 }) + '<circle cx="' + (x + DW - 9) + '" cy="' + (H - 34) + '" r="2" fill="#46536E"/>'; };
  var LIST = function (x) { return P.r(x, H - 66, 17, 25, '#fff', { s: 1, rx: 1.4 }) + '<path d="M' + (x + 3.5) + ',' + (H - 60) + ' h10 M' + (x + 3.5) + ',' + (H - 53.5) + ' h10 M' + (x + 3.5) + ',' + (H - 47) + ' h7" stroke="#6E86AB" stroke-width="2" stroke-linecap="round"/>'; };
  K.D06Hall = function (x, y) { return P.room(x, y, U, V, H, P.T.blue, DX.map(function (d) { return SHUT(d) + LIST(d + DW + 6); }).join(''), P.view(-26, 22, 46, 36, 3), null, { ground: 'tile' }); };
  K.D06Open = function (x, y, o) { return '<g transform="' + P.onU(x, y, V, H) + '">' + OPEN(DX[o.i]) + '</g>'; };
  D.doorU = function (i) { return DX[i] + DW / 2; };
  D.hall = function (o) { return part(k.under(RX, RY, U, V, F) + draw('D06Hall', RX, RY, F), KP(o)); };
  D.open = function (id, i, o) { return part('<g id="' + id + '">' + draw('D06Open', RX, RY, F, { i: i }) + '</g>', KP(Object.assign({ now: [] }, o))); };
  // a person at 0, 0; the place comes from D.go or D.stand
  D.man = function (id, look, o, extra) { return part('<g id="' + id + '">' + k.halo(0, 0, 46, 21) + draw('Figure', 0, 0, F, look) + (extra || '') + '</g>', KP(o)); };
  D.stand = function (u, v, look, o, extra) { var p = D.at(u, v); return part('<g transform="translate(' + p[0] + ' ' + p[1] + ')">' + k.halo(0, 0, 46, 21) + draw('Figure', 0, 0, F, look) + (extra || '') + '</g>', KP(o)); };
  D.head = function (u, v) { return D.at(u, v, 100); };
  D.GUARD = { who: 'work', nr: 4 }; D.TECH = { who: 'work2', nr: 2 }; D.MASTER = { who: 'cu24' }; D.MANAGER = { who: 'work2', nr: 4 }; D.ACTOR = { who: 'cu20' }; D.FRIEND = { who: 'cu8' };
  D.ring = '<g class="own" transform="translate(27 -62)"><circle r="12" fill="none" stroke="#8D7455" stroke-width="3.500"/>' + [-8, 0, 8].map(function (q) { return '<path d="M' + q + ',' + (Math.abs(q) > 4 ? 9 : 12) + ' v17 h5 m-5,-6 h4" fill="none" stroke="#B0894E" stroke-width="3" stroke-linecap="round"/>'; }).join('') + '</g>';
  // look (an eye) and change (a pencil), around (x, y)
  D.eye = function (x, y, on) { var c = on === 0 ? '#A9B5CD' : '#2F6FD8'; return '<g class="own" transform="translate(' + x + ' ' + y + ')"><path d="M-17,0 Q0,-17 17,0 Q0,17 -17,0z" fill="#fff" stroke="' + c + '" stroke-width="3" stroke-linejoin="round"/><circle r="5.500" fill="' + c + '"/></g>'; };
  D.pencil = function (x, y, on) { var c = on === 0 ? '#A9B5CD' : '#2F6FD8'; return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(1.45) translate(-12 -12)" fill="none" stroke="' + c + '" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.850 2.830 0 1 1 4 4L7.500 20.500 2 22l1.500-5.500Z M15 5l4 4"/></g>'; };

  // the side of the stage: a platform with a curtain at the back wall, and the desk of the stage manager
  K.D06Stage = function (x, y) {
    var c = '', i; for (i = 0; i < 12; i++) c += '<path d="M' + (-20 + i * 11) + ',8 h11 V84 q-5.500,4 -11,0 Z" fill="' + (i % 2 ? '#A85A4C' : '#944B3F') + '"/>';
    c += P.r(-22, 5, 136, 6, '#7E3D33', { s: 1, rx: 1.4 });
    var s = P.room(x, y, U, V, H, P.T.blue, c, '', null); return s + P.box(x, y, -24, 116, -30, 48, 0, 12, { t: '#DDC4A2', l: '#C6A880', r: '#A98A63' });
  };
  K.D06Light = function (x, y) { var a = Q(x, y, 46, 8, 118), b = Q(x, y, 46, 8, 12), n = P.n; return '<g class="own"><path d="M' + n(a[0] - 7) + ',' + n(a[1]) + ' L' + n(b[0] - 40) + ',' + n(b[1]) + ' A40,20 0 0 0 ' + n(b[0] + 40) + ',' + n(b[1]) + ' L' + n(a[0] + 7) + ',' + n(a[1]) + 'Z" fill="#FFF3C4" fill-opacity=".5"/><ellipse cx="' + n(b[0]) + '" cy="' + n(b[1]) + '" rx="40" ry="20" fill="#FFF6D6" fill-opacity=".85"/><rect x="' + n(a[0] - 9) + '" y="' + n(a[1] - 12) + '" width="18" height="14" rx="3" fill="#46536E"/></g>'; };
  K.D06Desk = function (x, y) {      // a desk with a clock and an open book
    var O = P.OAK, C = function (u, v, z) { return Q(x, y, u, v, z).map(P.n).join(','); }, s = P.shadow(x, y, -30, 30, -12, 12) + P.box(x, y, -27, 27, -9, 9, 0, 31, { t: O.t, l: '#F4F1EB', r: '#DDD8CF' }) + P.box(x, y, -30, 30, -12, 12, 31, 35, O);
    s += P.box(x, y, -14, 14, -9, 8, 35, 37, { t: '#5F82B4', l: '#46679A', r: '#38557F' }, { R: 1.5 }) + '<path d="M' + C(-12, -7, 38) + ' L' + C(-1, -7, 38) + ' L' + C(-1, 6, 38) + ' L' + C(-12, 6, 38) + 'Z M' + C(1, -7, 38) + ' L' + C(12, -7, 38) + ' L' + C(12, 6, 38) + ' L' + C(1, 6, 38) + 'Z" fill="#fff" stroke="#A9B5CD" stroke-width=".8"/><path d="M' + C(-10, 3, 38) + ' L' + C(-3, 3, 38) + ' M' + C(-10, -1, 38) + ' L' + C(-3, -1, 38) + ' M' + C(3, 3, 38) + ' L' + C(10, 3, 38) + '" stroke="#6E86AB" stroke-width="1.400" stroke-linecap="round"/>';
    var q = Q(x, y, 23, 2, 35); return s + '<g transform="translate(' + P.n(q[0]) + ' ' + P.n(q[1] - 10) + ')"><rect x="-6" y="7" width="12" height="4" rx="1.500" fill="#46536E"/><circle r="9.500" fill="#fff" stroke="#46536E" stroke-width="2.400"/><path d="M0,0 L-3.700,3.700 M0,0 V6.200" stroke="#24345A" stroke-width="1.700" stroke-linecap="round"/></g>';
  };
  D.stage = function (o) { return part(k.under(RX, RY, U, V, F) + draw('D06Stage', RX, RY, F), KP(o)); };
  D.pic = function (name, u, v, o, f) { var p = D.at(u, v); return part(k.halo(p[0], p[1], 60, 28) + draw(name, p[0], p[1], F, f || {}), KP(o)); };
  D.light = function (id, o) { return part('<g id="' + id + '">' + draw('D06Light', RX, RY, F) + '</g>', KP(Object.assign({ now: [] }, o))); };
})();
// a small server as a sign, (x, y) = its middle
KIT.rackMini = function (x, y, z) { z = z || 1; return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')">' + [-20, 2].map(function (v) { return '<rect x="-32" y="' + v + '" width="64" height="19" rx="5" fill="#E3E9F3" stroke="#6B7C99" stroke-width="2"/><circle cx="-21" cy="' + (v + 9.5) + '" r="3.200" fill="#38B26A"/><path d="M-8,' + (v + 9.5) + ' H22" stroke="#6B7C99" stroke-width="2.600" stroke-linecap="round"/>'; }).join('') + '</g>'; };
