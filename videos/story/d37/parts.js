/* What only this film has: the ladder of strength (the big picture), the door with the notes, the paper notes, an envelope, the office with two papers on the wall, the two post companies, the task as code.
   The laptop and the three servers are k.fleet (fleet.js). o = the options of part(): on, off, wait, now. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, text = k.text, KP = t.KP, F = k.fleet, D = k.tokd, GOOD = '#3F8F5F', BAD = '#B4553F', INK = '#24345A';
  var sign = function (s) { return '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">' + s + '</g>'; };
  k.known.add('parcelpost', 'Parcelpost', '#A8703A', sign('<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8M7.500 5.500l9 5"/>'));
  k.known.add('mail', 'Email', '#3F74C4', sign('<rect x="2.500" y="5" width="19" height="14" rx="2.400"/><path d="M3.500 7l8.500 6.500L20.500 7"/>'));
  k.known.add('lock', 'Vault', '#7A5FB4', sign('<rect x="4.500" y="10.500" width="15" height="10.500" rx="2.400"/><path d="M8 10.500V7a4 4 0 0 1 8 0v3.500M12 14.700v2.200"/>'));

  // ---- small helpers
  k.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  k.mo = function (x, y, s, z, c, a) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + (z || 21) + 'px' + (c ? ';fill:' + c : '') + '">' + s + '</text>'; };
  k.GR = function (q) { return '<tspan fill="#5FD787">' + q + '</tspan>'; }; k.RD = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; }; k.YE = function (q) { return '<tspan fill="#E9CF5E">' + q + '</tspan>'; }; k.GY = function (q) { return '<tspan fill="#9AA0A8">' + q + '</tspan>'; };
  k.yam = function (a, b) { return D.k(a) + ':' + (b ? ' ' + D.s(b) : ''); };
  // a field of the template, with its brackets as they are typed
  k.field = function (s) { return D.n(k.apart('{{')) + ' ' + D.f(s) + ' ' + D.n(k.apart('}}')); };
  // the row with the file mail.env in server i, and the row with its emails
  k.envCell = function (i, s, st, o) { return F.cell(i, 0, st, o, { wide: 1, text: s, icon: 'settings' }); };
  k.mailCell = function (i, s, st, o) { return F.cell(i, 2, st, o, { wide: 1, text: s, icon: 'mail' }); };
  // an envelope, its middle at (x, y), z = its width
  k.env = function (x, y, z, c) { var w = z || 54, h = w * .66; return '<g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + w * .09 + '" fill="#fff" stroke="' + (c || '#3F74C4') + '" stroke-width="2.400"/><path d="M' + (x - w / 2 + 3) + ',' + (y - h / 2 + 4) + ' L' + x + ',' + (y + h * .1) + ' L' + (x + w / 2 - 3) + ',' + (y - h / 2 + 4) + '" fill="none" stroke="' + (c || '#3F74C4') + '" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round"/></g>'; };
  // a server that stands alone: its front, w x h, with a line of text in it
  k.box1 = function (x, y, w, h, name, state, line, icon, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="21"/><g transform="translate(' + x + ' ' + y + ')">' + k.rack(w, h, state, name) + '</g>' + (line ? (icon ? k.known(icon, x + 44, y + 46 + (h - 62) / 2, 30, state === 'dead' ? { c: '#A99C9A' } : 0) : '') + text(x + (icon ? 66 : 30), y + 53 + (h - 62) / 2, line, { s: 'font-size:21px;font-weight:600' + (state === 'dead' ? ';fill:#8E3A26' : '') }) : ''), KP(o)); };
  // an eye, open or closed, 60 wide, (x, y) = its middle (from d36)
  k.eye = function (x, y, open, z) { z = z || 1; return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')">' + (open ? '<path d="M-30,0 Q0,-30 30,0 Q0,30 -30,0 Z" fill="#fff" stroke="#24345A" stroke-width="2.600" stroke-linejoin="round"/><circle r="10.500" fill="#2F6FD8"/><circle r="4.500" fill="#13213F"/><circle cx="3.500" cy="-3.500" r="2.200" fill="#fff"/>' : '<path d="M-30,-3 Q0,24 30,-3 M-18,9 l-6,8 M0,12 v10 M18,9 l6,8" fill="none" stroke="#24345A" stroke-width="2.800" stroke-linecap="round"/>') + '</g>'; };
  // a padlock, (x, y) = the middle of its body, z = its width
  k.lockPic = function (x, y, z, open, c) { var h = z * .78, r = z * .29; c = c || '#7A5FB4'; return '<g class="own"><path d="M' + (x - r) + ',' + (y - h / 2 + 3) + ' v' + -z * .22 + ' a' + r + ',' + r + ' 0 0 1 ' + 2 * r + ',0 v' + (open ? -z * .06 : z * .22) + '" fill="none" stroke="' + INK + '" stroke-width="' + z * .11 + '" stroke-linecap="round"/><rect x="' + (x - z / 2) + '" y="' + (y - h / 2) + '" width="' + z + '" height="' + h + '" rx="' + z * .16 + '" fill="' + k.twoTone(c) + '"/><circle cx="' + x + '" cy="' + (y - h * .06) + '" r="' + z * .09 + '" fill="#fff"/><path d="M' + x + ',' + y + ' v' + h * .2 + '" stroke="#fff" stroke-width="' + z * .08 + '" stroke-linecap="round"/></g>'; };
  // a magnifying glass, its lens at (x, y)
  k.lens = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M15,15 L33,33" stroke="#24345A" stroke-width="9" stroke-linecap="round"/><circle r="20" fill="#DCE9FB" fill-opacity=".45" stroke="#2F6FD8" stroke-width="5"/></g>'; };

  // ---- a paper note with the value. state: '' white | 'blue' | 'win' green | 'bad' red | 'lose' grey
  var NOTE = { '': ['#FFFFFF', '#8EA3C6', '#1F2A44'], blue: ['#D9E6FB', '#2F6FD8', '#1D4A9C'], win: ['#D6EFDF', GOOD, '#1F5B3E'], bad: ['#F6D5CB', BAD, '#8E3A26'], lose: ['#EEF0F4', '#B9C2D1', '#7B8598'] };
  k.sticky = function (x, y, w, h, s, st, z) { var c = NOTE[st || '']; z = z || 22; return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2"/></g>' + k.mo(x + w / 2, y + h / 2 + z * .35, s, z, c[2], 'middle'); };

  // ---- the ladder of strength: six flat steps, from the weakest (0) to the strongest (5), always in this order
  //   A = k.ladder(x, y, w, { rh: 72, gap: 10, fs: 24, nw: 210 });  A.step(i, o), A.note(i, text, state, o, f), A.y(i), A.mid(i)
  k.RUNG = ['Role defaults', 'group_vars', 'host_vars', 'Vars in the playbook', 'Role vars', '-e in the command'];
  var TONE = ['#F0F4FB', '#E2EBF9', '#D3E0F6', '#C2D4F2', '#AFC7EE', '#9AB8EA'];
  k.ladder = function (x, y, w, f) {
    f = f || {}; var rh = f.rh || 72, gap = f.gap === undefined ? 12 : f.gap, fs = f.fs || 24, nw = f.nw || 210, names = f.names || k.RUNG, n = names.length, A = { x: x, w: w, rh: rh };
    A.y = function (i) { return y + (n - 1 - i) * (rh + gap); }; A.mid = function (i) { return A.y(i) + rh / 2; }; A.nx = x + w - nw - 14;
    A.step = function (i, o, g) { g = g || {}; var yy = A.y(i), c = g.dim ? '#D5D9E1' : TONE[n === 6 ? i : i + 1], d = Math.min(6, rh * .12); return part('<rect class="hl" x="' + (x - 5) + '" y="' + (yy - 5) + '" width="' + (w + 10) + '" height="' + (rh + 10) + '" rx="14"/><g class="own"><rect x="' + x + '" y="' + yy + '" width="' + w + '" height="' + rh + '" rx="10" fill="' + (g.dim ? '#A5ADBB' : '#7E97C4') + '"/><rect x="' + x + '" y="' + yy + '" width="' + w + '" height="' + (rh - d) + '" rx="10" fill="' + c + '" stroke="' + (g.dim ? '#A5ADBB' : '#7E97C4') + '" stroke-width="1.400"/></g><text x="' + (x + 20) + '" y="' + (yy + (rh - d) / 2 + fs * .35) + '" style="font-size:' + fs + 'px;font-weight:650;fill:' + (g.dim ? '#5D6677' : '#1F2A44') + '">' + names[i] + '</text>', KP(o)); };
    A.steps = function (o) { return names.map(function (_, i) { return A.step(i, o); }).join(''); };
    A.note = function (i, s, st, o, g) { g = g || {}; var ww = g.w || nw, d = Math.min(6, rh * .12), h = Math.min(46, rh - d - (rh < 40 ? 4 : 8)), ny = A.y(i) + (rh - d - h) / 2; return part((g.id ? '<g id="' + g.id + '">' : '') + '<rect class="hl" x="' + (x + w - ww - 18) + '" y="' + (ny - 4) + '" width="' + (ww + 8) + '" height="' + (h + 8) + '" rx="10"/>' + k.sticky(x + w - ww - 14, ny, ww, h, s, st, g.z || Math.max(20, Math.min(22, h * .6))) + (g.id ? '</g>' : ''), KP(Object.assign({ now: [] }, o))); };
    // the arrow at the side: weakest below, strongest above
    A.side = function (sx, o, o2) { var a = A.y(0) + rh - 4, b = A.y(n - 1) + 14; return t.ar('M' + sx + ',' + a + ' V' + (b + 12), [sx, b], o, '#2F6FD8', { a: -90, w: 4, k: 1.4 }); };
    return A;
  };

  // ---- the door with the notes, straight from the front. (x, y) = its upper left corner, z = its size (1 = 250 x 306)
  k.door = function (x, y, z, plate) { z = z || 1; return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-13,306 V-12 H263 V306 Z" fill="#DCE6F6" stroke="' + INK + '" stroke-width="1.600"/><rect x="0" y="0" width="250" height="306" fill="#BFD0EE" stroke="' + INK + '" stroke-width="1.600"/><rect x="20" y="66" width="210" height="150" rx="3" fill="#CCDAF2" stroke="' + INK + '" stroke-opacity=".5" stroke-width="1.200"/><rect x="20" y="232" width="210" height="56" rx="3" fill="#CCDAF2" stroke="' + INK + '" stroke-opacity=".5" stroke-width="1.200"/><circle cx="234" cy="224" r="8" fill="#F4F7FC" stroke="' + INK + '" stroke-width="1.600"/><path d="M-30,306 H280" stroke="' + INK + '" stroke-width="2.400" stroke-linecap="round"/><rect x="40" y="16" width="170" height="38" rx="5" fill="#2E5FB4"/></g>' + (plate === 0 ? '' : '<text class="mono" x="' + (x + 125 * z) + '" y="' + (y + 42 * z) + '" text-anchor="middle" style="font-size:' + Math.max(20, 23 * z) + 'px;fill:#fff">mail_host</text>'); };

  // ---- the office: a room with a desk and an empty wall, and two papers that hang there. G.F = its size, (G.RX, G.RY) = the middle of its floor
  var G = k.office = { F: 1.92, RX: 436, RY: 454, U: 108, V: 66, H: 96 };
  G.at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [G.RX + G.F * q[0], G.RY + G.F * q[1]]; };
  K.D37Office = function (x, y) { var r = P.r; return P.room(x, y, G.U, G.V, G.H, P.T.blue, '', P.view ? P.view(-26, 16, 52, 38, 2) : '', 0, { ground: 'tile' }); };
  // a paper on the wall: u from the left, y from the top of the wall
  K.D37Paper = function (x, y, o) { return '<g transform="' + P.onU(x, y, G.V, G.H) + '">' + P.r(o.u, o.y, 46, 30, '#fff', { s: 1 }) + P.r(o.u, o.y, 46, 6, o.c) + '<path d="M' + (o.u + 5) + ',' + (o.y + 13) + ' h34 M' + (o.u + 5) + ',' + (o.y + 19) + ' h28 M' + (o.u + 5) + ',' + (o.y + 25) + ' h18" stroke="#8E9BB3" stroke-width="2" stroke-linecap="round"/></g>'; };
  // the printed standard rules: a thin book that lies on the floor
  K.D37Book = function (x, y) { return P.shadow(x, y, -13, 13, -9, 9) + P.box(x, y, -13, 13, -9, 9, 0, 5, { t: '#8DA3C4', l: '#F4F7FC', r: '#DCE3EF' }) + P.box(x, y, -8, 8, -3, 3, 5, 5.4, { t: '#fff', l: '#fff', r: '#fff' }); };
  G.room = function (o) { return part(k.under(G.RX, G.RY, G.U, G.V, G.F) + k.draw('D37Office', G.RX, G.RY, G.F), KP(o)); };
  G.paper = function (u, y, c, o) { return part(k.draw('D37Paper', G.RX, G.RY, G.F, { u: u, y: y, c: c }), KP(o)); };
  G.person = function (id, look, u, v, o) { var p = G.at(u, v); return part('<g id="' + id + '">' + k.halo(p[0], p[1], 42, 18) + k.draw('Figure', p[0], p[1], G.F * .98, look) + '</g>', KP(o)); };
  G.name = function (s, u, v, o, dx, dy) { var p = G.at(u, v); return part(k.label(p[0] + (dx || 0), p[1] + (dy || 30), s), KP(o)); };
  // the house of a post company, 134 x 118, straight from the front. shut: 1 = dark, with a closed door
  k.postHouse = function (x, y, shut) { var c = INK, a = shut ? ['#6D7688', '#8790A1', '#59616F', '#4A515E'] : ['#BFD0EE', '#F4F7FC', '#FFE9AE', '#2E5FB4']; return '<g class="own" transform="translate(' + x + ' ' + y + ')"><path d="M-4,30 L14,4 H120 L138,30 Z" fill="' + a[0] + '" stroke="' + c + '" stroke-width="1.800" stroke-linejoin="round"/><rect x="4" y="30" width="126" height="86" fill="' + a[1] + '" stroke="' + c + '" stroke-width="1.800"/><rect x="16" y="50" width="36" height="32" rx="2" fill="' + a[2] + '" stroke="' + c + '" stroke-width="1.500"/><path d="M34,50 v32 M16,66 h36" stroke="' + c + '" stroke-width="1.200"/><rect x="74" y="50" width="40" height="66" fill="' + a[3] + '" stroke="' + c + '" stroke-width="1.600"/>' + (shut ? '<path d="M74,60 h40 M74,70 h40 M74,80 h40 M74,90 h40 M74,100 h40" stroke="#2F3540" stroke-width="2"/>' : '<circle cx="107" cy="85" r="3" fill="#fff"/>') + '<g transform="translate(67 17) scale(.44)"><rect x="-22" y="-15" width="44" height="30" rx="4" fill="#fff" stroke="' + c + '" stroke-width="3"/><path d="M-20,-13 L0,3 L20,-13" fill="none" stroke="' + c + '" stroke-width="3"/></g></g>'; };

  // ---- the task of the role as code. T = the lines; the last two come later in the film
  k.TASK = ['- ' + k.yam('name', 'The mail settings are correct'), '  ' + D.k('ansible.builtin.template') + ':', '    ' + k.yam('src', 'mail.env.j2'), '    ' + k.yam('dest', '/etc/parcelpost/mail.env'), '  ' + k.yam('notify', 'Restart the mail service')];
})();
