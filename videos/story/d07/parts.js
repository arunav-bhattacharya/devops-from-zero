/* What only this film has: the key cabinet (one hook for each folder of PATH), the script with its lines, the folder of the backup, the two halves of an SSH key, the recipe and the kitchen of steps 4 and 5.
   Some small helpers and the clock of the night come from d06 (parts.js). The metal keys belong to the cabinet; an SSH key is two flat cards.
     D.DIRS                               the ten folders of PATH, in their order. By day ten keys, at night the first hook is empty
     D.cabinet(x, y, w, title, o, f)      the cabinet, two rows of five hooks. f.h: the height of a row (124), f.dirs, f.cols; D.cell(x, y, w, i, f) = the middle of a hook
     D.hook(x, y, w, i, state, o, f)      the key on hook i: '' | 'blue' | 'good' | 'none' (empty, red), and the name of the folder below it
     D.script(x, y, w, rows, o, f)        the editor with backup.sh. rows = [[key of D.C, options, kind], ...]; f.H: the height of a line; D.rowY(y, i, f) = the middle of line i
     D.dump(name, size, state, z)         a file with its name and size around 0, 0
     D.half(x, y, kind, o, w)             one half of the SSH key: 'private' or 'public'
     D.rack(x, y, w, h, name, o, state)   a server
     D.kitchen, D.drawer1, D.pot, D.cook  the kitchen; D.at(u, v, z) a place in it */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, text = k.text, draw = k.draw, KP = t.KP, B = t.B, E = 'cubic-bezier(.45,0,.2,1)', D = k.D7 = {};
  D.CLAY = '#8E3A26'; D.OK = '#2F7D55'; D.BLUE = '#1F4FA8';
  D.o = function (on, wait, more) { return Object.assign({ on: on, wait: wait, now: [] }, more); };
  D.mid = function (z, c, w) { return { a: 'middle', s: 'font-size:' + (z || 24) + 'px;font-weight:' + (w || 650) + (c ? ';fill:' + c : '') }; };
  D.left = function (z, c, w) { return { s: 'font-size:' + (z || 24) + 'px;font-weight:' + (w || 650) + (c ? ';fill:' + c : '') }; };

  // ---- small helpers, from d06
  D.card = function (x, y, w, h, inner, o, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="17"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + (inner || ''), KP(o)); };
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
  D.prompt = function (x, y, o) { var n = 4 + k.dir.length; return part('<text class="mono term" xml:space="preserve" x="' + (x + 12) + '" y="' + (y + 7) + '"><tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan></text><rect class="own" x="' + (x + 13 + 12 * n) + '" y="' + (y - 12) + '" width="10" height="24" fill="#E9EBEE"/>', KP(Object.assign({ now: [] }, o))); };
  D.red = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }; D.grn = function (s) { return '<tspan fill="#8FE0AE">' + s + '</tspan>'; }; D.blu = function (s) { return '<tspan fill="#8DB8FF" font-weight="700">' + s + '</tspan>'; };
  D.LS = function (d) { return D.grn(k.apart('-rw-rw-r--') + ' 1 zoe zoe 212434 Feb  ' + d + ' shop.dump'); };
  D.ERR = function (n, p) { return D.red((p || './backup.sh') + ': line ' + n + ': shop-export: command not found'); };
  D.NIGHT = '$ env -i PATH=/usr/bin:/bin ./backup.sh';
  // a round clock, dark in the night. hm = [2, 0]
  D.nightSvg = function (x, y, r, hm) { hm = hm || [2, 0]; var night = hm[0] > 20 || hm[0] < 6, a = function (d, l, w, c) { var q = d * Math.PI / 180; return '<path d="M' + x + ',' + y + ' L' + (x + Math.sin(q) * l) + ',' + (y - Math.cos(q) * l) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }, s = '', i, q; for (i = 0; i < 12; i++) { q = i * Math.PI / 6; s += '<path d="M' + (x + Math.sin(q) * r * .84) + ',' + (y - Math.cos(q) * r * .84) + ' L' + (x + Math.sin(q) * r * (i % 3 ? .76 : .68)) + ',' + (y - Math.cos(q) * r * (i % 3 ? .76 : .68)) + '" stroke="#AFC0E4" stroke-width="' + r * (i % 3 ? .04 : .065) + '" stroke-linecap="round"/>'; }
    return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (night ? '#24345F' : '#fff') + '" stroke="#8EA3C6" stroke-width="' + r * .07 + '"/>' + s + (night ? '<path d="M' + (x - r * .30) + ',' + (y + r * .12) + ' a' + r * .21 + ',' + r * .21 + ' 0 1 0 ' + r * .24 + ',' + r * .26 + ' a' + r * .17 + ',' + r * .17 + ' 0 0 1 ' + -r * .24 + ',' + -r * .26 + 'z" fill="#F3E3A8"/>' : '') + a((hm[0] % 12 + hm[1] / 60) * 30, r * .46, r * .1, night ? '#fff' : '#24345A') + a(hm[1] * 6, r * .64, r * .07, night ? '#fff' : '#24345A') + '<circle cx="' + x + '" cy="' + y + '" r="' + r * .08 + '" fill="' + (night ? '#fff' : '#24345A') + '"/></g>'; };
  D.night = function (x, y, r, o, hm) { return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + (r + 8) + '"/>' + D.nightSvg(x, y, r, hm), KP(o)); };

  // ---- the key cabinet. A key hangs from its hook: its ring is at 0, 0
  D.DIRS = ['/opt/bookshop/bin', '/usr/local/sbin', '/usr/local/bin', '/usr/sbin', '/usr/bin', '/sbin', '/bin', '/usr/games', '/usr/local/games', '/snap/bin'];
  D.keySvg = function (x, y, z, c) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')" stroke="#24345A" stroke-width="1.500" stroke-linejoin="round"><path d="M-4,9 V44 H4 V40 H11 V33 H4 V29 H9 V22 H4 V9" fill="' + c + '"/><circle r="13" fill="' + c + '"/><circle r="5.500" fill="#F4F7FC"/></g>'; };
  D.hookSvg = function (x, y, z, c) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><rect x="-13" y="-17" width="26" height="11" rx="4" fill="' + (c || '#7E93B6') + '" stroke="#24345A" stroke-width="1.200"/><path d="M0,-7 V1 a5,5 0 0 0 9,3" fill="none" stroke="#24345A" stroke-width="3.200" stroke-linecap="round"/></g>'; };
  var KC = { '': '#8EA3C6', blue: '#2F6FD8', good: '#3F8F5F' };
  D.cell = function (x, y, w, i, f) { f = f || {}; var c = f.cols || 5, h = f.h || 124, g = (w - 20) / c; return [x + 10 + g * (i % c + .5), y + 48 + Math.floor(i / c) * h + (h < 120 ? 30 : 34)]; };
  D.cabinet = function (x, y, w, title, o, f) {
    f = f || {}; var c = f.cols || 5, n = f.n || 10, h = f.h || 124, R = Math.ceil(n / c), H = 48 + R * h + 10, tw = k.tw2(title, 23, 650) + 40, i, s = '';
    for (i = 0; i < n; i++) { var q = D.cell(x, y, w, i, f); s += D.hookSvg(q[0], q[1], 1.05); }
    return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (H + 14) + '" rx="21"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="14" fill="#BFD0EE" stroke="#24345A" stroke-width="1.700"/><rect x="' + (x + 10) + '" y="' + (y + 48) + '" width="' + (w - 20) + '" height="' + (H - 58) + '" rx="8" fill="#F4F7FC" stroke="#24345A" stroke-width="1.200"/><rect x="' + (x + 14) + '" y="' + (y + 8) + '" width="' + tw + '" height="33" rx="7" fill="' + (f.c || '#24345F') + '"/></g><text class="own" x="' + (x + 14 + tw / 2) + '" y="' + (y + 32) + '" text-anchor="middle" style="font-size:23px;font-weight:650;fill:#fff">' + title + '</text>' + s, KP(o));
  };
  D.hook = function (x, y, w, i, state, o, f) {
    f = f || {}; var q = D.cell(x, y, w, i, f), n = (f.dirs || D.DIRS)[i], c = f.cols || 5, g = (w - 20) / c, bad = state === 'none', nc = bad ? D.CLAY : state === 'good' ? D.OK : state === 'blue' ? D.BLUE : '#1F2A44';
    return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (q[0] - g / 2 + 2) + '" y="' + (q[1] - 28) + '" width="' + (g - 4) + '" height="' + ((f.h || 124) - 6) + '" rx="10"/>' + (bad ? '<g class="own" transform="translate(' + q[0] + ' ' + q[1] + ')"><path d="M-4,13 V46 H4 V42 H11 V35 H4 V31 H9 V24 H4 V13 M13,2 a13,13 0 1 1 -26,0 a13,13 0 1 1 26,0" fill="#FBEAE4" stroke="#B4553F" stroke-width="2" stroke-dasharray="4 3.500"/></g>' + D.hookSvg(q[0], q[1], 1.05, '#C9705A') : D.keySvg(q[0], q[1] + 4, 1.05, KC[state || '']) + D.hookSvg(q[0], q[1], 1.05, state ? KC[state] : 0)) + D.mono(q[0], q[1] + ((f.h || 124) < 120 ? 74 : 78), n, 20, nc, 'middle', state ? 700 : 500), KP(o));
  };

  // ---- the script
  var T = k.tokd, C = D.C = { sh: T.c(k.apart('#!/bin/bash')), cd: T.f('cd') + ' /srv/backup', rm: T.f('rm') + ' -f shop.dump', ex: T.f('shop-export') + ' shop.dump', ec: T.f('echo') + ' ' + T.s('"backup done"'), set: T.f('set') + ' -euo pipefail', path: T.k('export') + ' ' + T.p('PATH') + '=/opt/bookshop/bin:/usr/bin:/bin', no: '',
    exn: T.f('shop-export') + ' shop.new', test: T.f('test') + ' -s shop.new', mv: T.f('mv') + ' shop.new shop.dump', scp: T.f('scp') + ' -i ~/.ssh/backup_key shop.dump copies@archive:' };
  k.LINES['set -euo pipefail'] = C.set;      // typed in the editor in step 13
  D.rowY = function (y, i, f) { var H = f && f.H || 40; return y + 58 + H * (i + .5); };
  D.script = function (x, y, w, rows, o, f) {
    f = f || {}; var H = f.H || 40, n = f.n || rows.length, s = t.ide(x, y, w, 68 + n * H, f.name || 'backup.sh', o);
    rows.forEach(function (r, i) { if (r) s += t.src(x + 8, D.rowY(y, r[3] === undefined ? i : r[3], f), w - 16, r[4] || i + 1, C[r[0]] === undefined ? r[0] : C[r[0]], Object.assign({ on: o.on, wait: o.wait, off: o.off }, r[1]), r[2]); });
    return s;
  };
  // the script as a small flat file, (x, y) = its middle
  D.fileCard = function (x, y, w, name, o, state) { return D.card(x, y, w, 76, k.fileSign(x + 36, y + 38, 48, state) + D.mono(x + 68, y + 45, name, 21, 0, 0, 650), o, state === 'bad'); };
  // a file with its name and size around 0, 0
  D.dump = function (name, size, state, z) { var c = state === 'bad' ? D.CLAY : state === 'good' ? D.OK : '#1F2A44'; return k.fileSign(0, 0, z || 96, state) + D.mono(0, (z || 96) * .42 + 30, name, 22, c, 'middle', 700) + (size ? '<text class="own" x="0" y="' + ((z || 96) * .42 + 57) + '" text-anchor="middle" style="font-size:20px;font-weight:600;fill:#4A5670">' + size + '</text>' : ''); };
  D.DIR = '/srv/backup';

  // ---- the SSH key: two flat cards that belong together. The private half has the notch at its right edge, the public half at its left edge
  D.halfSvg = function (kind, w) {
    var pr = kind === 'private', c = pr ? '#7C5468' : '#2F6FD8', h = 92, d = pr ? 'M12,0 H' + (w - 14) + ' V30 a14,14 0 0 1 0,32 V' + h + ' H12 a12,12 0 0 1 -12,-12 V12 a12,12 0 0 1 12,-12 Z' : 'M14,0 H' + (w - 12) + ' a12,12 0 0 1 12,12 V' + (h - 12) + ' a12,12 0 0 1 -12,12 H14 V62 a14,14 0 0 0 0,-32 Z';
    return '<g class="own"><path d="' + d + '" fill="' + k.twoTone(c) + '"/><g transform="translate(' + (pr ? 40 : 58) + ' 46)" fill="none" stroke="#fff" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round">' + (pr ? '<rect x="-14" y="-4" width="28" height="22" rx="4"/><path d="M-8,-4 V-10 a8,8 0 0 1 16,0 V-4"/>' : '<circle cx="-6" r="8"/><path d="M2,0 H17 V7 M10,0 V5"/>') + '</g><text x="' + (pr ? 70 : 90) + '" y="38" style="font-size:22px;font-weight:700;fill:#fff">' + (pr ? 'Private part' : 'Public part') + '</text><text class="mono" x="' + (pr ? 70 : 90) + '" y="68" style="font-size:20px;fill:#fff">' + (pr ? 'backup_key' : 'backup_key.pub') + '</text></g>';
  };
  D.half = function (x, y, kind, o, w) { w = w || (kind === 'private' ? 226 : 284); return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="106" rx="17"/><g transform="translate(' + x + ' ' + y + ')">' + D.halfSvg(kind, w) + '</g>', KP(o)); };
  D.rack = function (x, y, w, h, name, o, state) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="22"/><g transform="translate(' + x + ' ' + y + ')">' + k.rack(w, h, state || '', name) + '</g>', KP(o)); };
  // a dark strip with some lines of output, without a prompt
  D.strip = function (x, y, w, rows, o, z) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + (rows.length * 32 + 16) + '" rx="10" fill="#15171A"/>' + rows.map(function (r, i) { return '<text class="mono term" xml:space="preserve" x="' + (x + 16) + '" y="' + (y + 31 + i * 32) + '"' + (z ? ' style="font-size:' + z + 'px"' : '') + '>' + r + '</text>'; }).join(''), KP(o)); };
  // the recipe: a paper with rules. rows = [[words, o, bad], ...], 58 high each
  D.recipe = function (x, y, w, n, o, rows) {
    var s = D.card(x, y, w, 72 + n * 58, '<rect class="own" x="' + x + '" y="' + (y + 12) + '" width="5" height="' + (48 + n * 58) + '" rx="2.500" fill="#C9A66B"/>' + text(x + 28, y + 42, 'The recipe', { s: 'font-size:25px;font-weight:700' }) + '<path class="own" d="M' + (x + 24) + ',' + (y + 60) + ' H' + (x + w - 24) + '" stroke="#E3D8C2" stroke-width="1.800"/>', o);
    rows.forEach(function (r, i) { if (r) s += part('<rect class="hl' + (r[2] ? ' hbad' : '') + '" x="' + (x + 14) + '" y="' + (y + 68 + i * 58) + '" width="' + (w - 28) + '" height="50" rx="9"/>' + text(x + 28, y + 101 + i * 58, r[0], { s: 'font-size:23px;font-weight:600' }), KP(r[1])); });
    return s;
  };
  // the flat sign of a cook: a white cap
  k.known.add('d7cook', 'Cook', '#A9744F', '<path d="M-4.600,5.800 V1.400 a3.400,3.400 0 0 1 .4,-6.500 a4.300,4.300 0 0 1 8.400,0 a3.400,3.400 0 0 1 .4,6.500 V5.800 Z M-4.600,3.300 H4.600" fill="#fff" stroke="@" stroke-width=".9" stroke-linejoin="round"/>');
  k.known.add('d7mail', 'Mail', '#5B6C93', '<g fill="none" stroke="#fff" stroke-width="1.400" stroke-linejoin="round"><rect x="-7" y="-5" width="14" height="10" rx="1.600"/><path d="M-6.500,-4.200 L0,1 L6.500,-4.200"/></g>');
  k.known.add('d7bin', 'Thrown away', '#75829B', '<g fill="none" stroke="#fff" stroke-width="1.400" stroke-linecap="round" stroke-linejoin="round"><path d="M-6,-4 H6 M-2,-4 V-6 H2 V-4 M-4.600,-4 L-3.800,6 H3.800 L4.600,-4 M-1.500,-1 V3.500 M1.500,-1 V3.500"/></g>');

  k.known.add('d7bad', 'Attacker', '#46536C', '<g transform="scale(.7) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M2.500 12h19M6 12l1.500-7h9L18 12"/><circle cx="7.500" cy="17" r="3"/><circle cx="16.500" cy="17" r="3"/><path d="M10.500 17h3"/></g>');
  k.known.add('d7eye', 'Read', '#2F6FD8', '<path d="M-8,0 Q0,-8 8,0 Q0,8 -8,0z" fill="none" stroke="#fff" stroke-width="1.500" stroke-linejoin="round"/><circle r="2.600" fill="#fff"/>');
  k.known.add('d7coll', 'Colleague', '#5E9698', '<circle cy="-3" r="3.600" fill="#fff"/><path d="M-7,7.500 q0,-6.500 7,-6.500 q7,0 7,6.500z" fill="#fff"/>');

  // ---- the kitchen. F = its size, (RX, RY) = the middle of the floor
  var F = 1.74, RX = 424, RY = 436, U = 122, V = 54, H = 100, r = P.r, box = P.box, STEEL = { t: '#DDE2EB', l: '#C3CBD9', r: '#A3AEC2' }, CUP = { t: '#EDE6DA', l: '#F4F1EB', r: '#DDD5C8' }, DW = 28, U0 = -108, VF = 34;
  D.at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [RX + F * q[0], RY + F * q[1]]; };
  var front = function () { var s = '', i, j; for (j = 0; j < 2; j++) for (i = 0; i < 5; i++) s += r(U0 + i * DW + 1.6, 3 + j * 21.5, DW - 3.2, 19, '#FBFAF7', { s: 1, rx: 1.4 }) + '<path d="M' + (U0 + i * DW + 10) + ',' + (10 + j * 21.5) + ' h8" stroke="#7E8AA0" stroke-width="2.200" stroke-linecap="round"/>'; return s; };
  K.D07Kitchen = function (x, y) {
    var w = r(-98, 24, 84, 3, '#C0AD95', { s: 1 }) + [[-92, '#C9D3E6', 13], [-78, '#E3C6BD', 10], [-65, '#C6DAD8', 14], [-51, '#D9CDE4', 10], [-37, '#C9D3E6', 13]].map(function (b) { return r(b[0], 24 - b[2], 9, b[2], b[1], { s: 1, rx: 1.4 }); }).join('') + '<path d="M58,6 h20 v14 l12,14 h-44 l12,-14 Z" fill="#C3CBD9" stroke="#46536E" stroke-opacity=".5" stroke-width=".9" stroke-linejoin="round"/>';
    var s = P.room(x, y, U, V, H, P.T.blue, w, P.view(-26, 22, 46, 36, 3), null, { ground: 'tile' });
    s += box(x, y, U0, U0 + 5 * DW, VF, 52, 0, 46, CUP) + '<g transform="' + P.onU(x, y, VF, 46) + '">' + front() + '</g>' + box(x, y, U0 - 2, U0 + 5 * DW + 1, VF - 2, 53, 46, 49, P.OAK);
    s += box(x, y, 46, 92, 28, 52, 0, 46, STEEL) + '<g transform="' + P.onU(x, y, 28, 46) + '">' + r(51, 12, 36, 24, '#5A6884', { s: 1, rx: 1.4 }) + '<path d="M54,8 h30" stroke="#5A6884" stroke-width="1.800" stroke-linecap="round"/></g>';
    return s;
  };
  // the pot on the stove. o.soup: 0 = empty
  K.D07Pot = function (x, y, o) { var q = Q(x, y, 68, 40, 46), n = P.n, X = n(q[0]), Y = n(q[1]); return '<g class="own" transform="translate(' + X + ' ' + Y + ')"><path d="M-17,-15 V-2 a17,7.500 0 0 0 34,0 V-15 Z" fill="#8A97AE" stroke="#46536E" stroke-width="1.200"/><path d="M-17,-11 h-5 v4 h5 M17,-11 h5 v4 h-5" fill="none" stroke="#46536E" stroke-width="2"/><ellipse cy="-15" rx="17" ry="7.500" fill="#C3CBD9" stroke="#46536E" stroke-width="1.200"/><ellipse cy="-14.500" rx="14" ry="5.600" fill="' + (o && o.empty ? '#5A6884' : '#D9A24E') + '"/>' + (o && o.empty ? '' : '<path d="M-5,-15 l4,1 M3,-16 l3,1" stroke="#5C8A67" stroke-width="1.600" stroke-linecap="round"/><path d="M-5,-25 q-3,-4 0,-7 q3,-3 0,-7 M5,-25 q-3,-4 0,-7 q3,-3 0,-7" fill="none" stroke="#A9B5CD" stroke-width="1.600" stroke-linecap="round"/>') + '</g>'; };
  var SPOON = '<path d="M0,0 L14,-15" stroke="#5A6884" stroke-width="3" stroke-linecap="round"/><ellipse cx="17" cy="-18.500" rx="6" ry="4.300" transform="rotate(-46 17 -18.500)" fill="#A3AEC2" stroke="#5A6884" stroke-width="1.200"/>';
  // the first drawer, open, with the large spoon in it
  K.D07Open = function (x, y) { var a = U0 + 1.6, b = U0 + DW - 1.6, q = Q(x, y, (a + b) / 2, VF - 9, 40), c = function (u, v, z) { return Q(x, y, u, v, z).map(P.n).join(' '); };
    return box(x, y, a, b, VF - 17, VF, 24, 43, CUP) + '<path class="own" d="M' + c(a + 2, VF - 15, 43) + ' L' + c(b - 2, VF - 15, 43) + ' L' + c(b - 2, VF, 43) + ' L' + c(a + 2, VF, 43) + ' Z" fill="#6E5F4C"/><g class="own" transform="translate(' + P.n(q[0] - 4) + ' ' + P.n(q[1]) + ')">' + SPOON + '</g><g transform="' + P.onU(x, y, VF - 17, 43) + '">' + r(a, 0, b - a, 19, '#FBFAF7', { s: 1, rx: 1.4 }) + '<path d="M' + (a + 8.4) + ',7 h8" stroke="#7E8AA0" stroke-width="2.200" stroke-linecap="round"/></g>'; };
  // a mark on a drawer: i = 0 to 9
  D.drawerAt = function (i) { return D.at(U0 + DW * (i % 5 + .5), VF, 46 - 12.5 - Math.floor(i / 5) * 21.5); };
  D.kitchen = function (o) { return part(k.under(RX, RY, U, V, F) + draw('D07Kitchen', RX, RY, F), KP(o)); };
  D.pot = function (o, empty) { var p = D.at(68, 40, 58); return part('<ellipse class="halo" cx="' + p[0] + '" cy="' + p[1] + '" rx="52" ry="40"/>' + draw('D07Pot', RX, RY, F, { empty: empty }), KP(o)); };
  D.open1 = function (id, o) { return part('<g id="' + id + '">' + draw('D07Open', RX, RY, F) + '</g>', KP(Object.assign({ now: [] }, o))); };
  D.COOK = { who: 'work', nr: 1 }; D.SUB = { who: 'cu11' };
  // a person at 0, 0: its place comes from D.go. D.man(id, look, o, extra)
  D.man = function (id, look, o, extra) { return part('<g id="' + id + '">' + k.halo(0, 0, 46, 21) + draw('Figure', 0, 0, F, look) + (extra || '') + '</g>', KP(o)); };
  D.spoon = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + (z || 1.7) + ')">' + SPOON + '</g>'; };
  // three plates in a row, (x, y) = the middle of the first. soup: 1 = with soup
  D.plates = function (x, y, o, soup) { return part('<g class="own">' + [0, 1, 2].map(function (i) { var X = x + i * 104; return '<ellipse cx="' + X + '" cy="' + (y + 5) + '" rx="46" ry="17" fill="#C3CEE0"/><ellipse cx="' + X + '" cy="' + y + '" rx="46" ry="17" fill="#fff" stroke="#8EA3C6" stroke-width="1.800"/><ellipse cx="' + X + '" cy="' + (y + 1) + '" rx="31" ry="10.500" fill="' + (soup ? '#D9A24E' : '#F1F4FA') + '" stroke="#A9B9D6" stroke-width="1.400"/>'; }).join('') + '</g>', KP(o)); };
  D.head = function (u, v) { return D.at(u, v, 100); };
  // Zoe in her bed, eyes closed, under a blanket. The room is the Bedroom of the store
  K.D07Bed = function (x, y) { var h = Q(x, y, -25, 0, 33);
    return K.Mattress(x, y, { bed: 1 }) + '<g class="own" transform="translate(' + P.n(h[0]) + ' ' + P.n(h[1]) + ')"><circle cx="-2" cy="-3" r="10.500" fill="#1F1B1A"/><ellipse cx="1.500" cy="-.500" rx="6.600" ry="7.200" fill="#8A5A3C"/><path d="M-2.500,-1 q1.500,1.500 3,0 M3,-1 q1.500,1.500 3,0 M.200,3.600 q1.600,1 3,0" fill="none" stroke="#3A2418" stroke-width="1" stroke-linecap="round"/></g>' + box(x, y, -17, 37, -17.5, 17.5, 17, 29, { t: '#C3D2E8', l: '#8DA3C4', r: '#7C93B8' }); };
  D.asleep = function (x, y, f, o) { var q = Q(0, 0, -6, 34, 0); return part(k.under(x, y, 104, 66, f) + draw('Bedroom', x, y, f) + draw('D07Bed', x + f * q[0], y + f * q[1], f), KP(o)); };
})();
