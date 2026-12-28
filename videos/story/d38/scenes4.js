/* Step 3: the company grows, from one server to twenty. Steps 7, 8 and 9: what is a cluster, a node, a Pod?
   They are for a viewer who hears these words for the first time: each thing stands alone and large when it gets its name, and then it does its work. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY, E = 'cubic-bezier(.45,0,.2,1)', none = [0, 0];

  // ---- step 3
  var W = 350, H = 244, SX = [93, 465, 837], SY = 178, Z = .423, PAY = '#7A5FB4', GX = 96, GY = 116, PX = 157, PY = 112, slot = function (n, i) { return [SX[n] + 29, SY + 57 + (2 - i) * 58]; };
  var COL = ['#2C86B8', PAY, '#3F8A7A', '#B0703A', '#5B6BC4', '#A05F8C', '#6C7F3E', '#8A6B45', '#3E7F9E'];
  // which app stands where: 40 apps, three copies of each, 20 servers with six places. The first two apps are the bookshop and the payments, on the first three servers
  var CELLS = (function () { var c = [], a, i; for (i = 0; i < 20; i++) c.push([]); for (a = 0; a < 40; a++) { var pick = a < 2 ? [0, 1, 2] : c.map(function (q, n) { return [q.length, (n * 7 + a * 3) % 20, n]; }).sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; }).slice(0, 3).map(function (q) { return q[2]; }); pick.forEach(function (n) { c[n].push(a); }); } return c; })();
  if (!CELLS.every(function (c) { return c.length === 6 && c.every(function (a, i) { return c.indexOf(a) === i; }); })) throw new Error('step 3: a server has not six different apps');
  var box = function (x, y, c) { return '<g class="own"><rect x="' + x + '" y="' + y + '" width="61" height="22" rx="3" fill="' + c + '"/><path d="' + [10, 20, 30, 40, 50].map(function (q) { return 'M' + (x + q) + ',' + (y + 4) + ' v14'; }).join(' ') + '" stroke="#fff" stroke-opacity=".42" stroke-width="1.800"/></g>'; };
  var mini = function (n) { var x = GX + (n % 5) * PX, y = GY + Math.floor(n / 5) * PY; return '<g class="own"><rect x="' + x + '" y="' + y + '" width="148" height="103" rx="9" fill="#E3E9F3" stroke="#8896AE" stroke-width="1.500"/><circle cx="' + (x + 135) + '" cy="' + (y + 10) + '" r="3.500" fill="#38B26A"/><path d="M' + (x + 11) + ',' + (y + 10) + ' h58" stroke="#46536C" stroke-width="6" stroke-dasharray="15 5"/></g>' + CELLS[n].map(function (a, i) { return box(x + 9 + (i % 2) * 68, y + 21 + Math.floor(i / 2) * 26, COL[a % COL.length]); }).join(''); };
  S[3] = function () {
    var s = '', i, n, g = '', BAD = [[1, 3], [8, 0], [14, 5]];
    // the names of the two things, while there is one server
    s += k.duoI('node', 520, 190, 500, 'Server', 'A computer that is always on', { on: 1, off: 5, now: ['1@server'], wait: '@server' }) + t.ar('M512,237 H470', [458, 237], { on: 1, off: 5, now: ['1@server'], wait: '@server' }, NAVY, { a: 180 });
    s += k.duoI('container', 520, 330, 500, 'Container', 'One running copy of one app', { on: 2, off: 5, now: ['2@container'], wait: '@container' });
    s += part('<rect class="hl" x="' + (SX[0] - 8) + '" y="' + (SY - 8) + '" width="' + (W + 16) + '" height="' + (H + 16) + '" rx="22"/>', KP({ on: 1, off: 4, now: ['1@metal'] }));
    // the three servers and their containers: one group, so that the picture can go back
    [0, 1, 2].forEach(function (q) { g += '<g id="v3s' + q + '"><g transform="translate(' + SX[q] + ' ' + SY + ')">' + k.rack(W, H, '', 'Server ' + (q + 1)) + '</g></g>'; });
    g += '<g id="v3x"><g transform="translate(' + SX[0] + ' ' + SY + ')">' + k.rack(W, H, 'dead', 'Server 1') + '</g></g>';
    [0, 1, 2].forEach(function (q) { var p = slot(0, q); g += '<g id="v3c' + q + '">' + k.crate(p[0], p[1], 292, 53, 'Bookshop', { sign: 'bookshop', fs: 22 }) + '</g><g id="v3d' + q + '">' + k.crate(p[0], p[1], 292, 53, 'Bookshop', { state: 'dead', fs: 22 }) + '</g>'; });
    [0, 1, 2].forEach(function (q) { var p = slot(q, 1); g += '<g id="v3p' + q + '">' + k.crate(p[0], p[1], 292, 53, 'Payments', { sign: 'cost', fs: 22, c: PAY }) + '</g>'; });
    s += part('<g id="v3w">' + g + '</g>', KP({ on: 0 }));
    s += t.ar('M512,377 H432', [420, 377], { on: 2, off: 5, now: ['2@container'], wait: '@container' }, NAVY, { a: 180 });
    s += t.tag('All three are gone', 268, 462, { on: 4, off: 5, now: [], wait: '@die' }) + part(label(640, 462, 'One server for each copy'), { on: 5, off: 6, now: ['5@server'], wait: '@server' });
    // twenty servers, each with six containers. One colour is one app
    for (n = 0; n < 20; n++) s += part(mini(n), KP({ on: 7, now: [], wait: n < 3 ? '@goes+900' : L(7, '@goes', 0) + 1000 + (n - 3) * 150 }));
    BAD.forEach(function (q, j) { var x = GX + (q[0] % 5) * PX + 9 + (q[1] % 2) * 68, y = GY + Math.floor(q[0] / 5) * PY + 21 + Math.floor(q[1] / 2) * 26; s += part(box(x, y, '#B4553F') + k.xmark(x + 30, y + 11), KP({ on: 9, now: [], wait: L(9, '@stop', 0) + j * 260 })); });
    // the three numbers count with the picture
    var at = L(7, '@goes', 0) + 1000, ms = 17 * 150, V = [2, 8, 16, 24, 32, 40];
    [['Apps', V, '7@forty', '#2C86B8'], ['Containers', V.map(function (q) { return q * 3; }), '8@hundred', '#2C86B8'], ['Servers', [3, 6, 10, 13, 17, 20], '8@twenty', '#5F6F8C']].forEach(function (q, j) { var y = 116 + j * 100, x = 892, w = 304;
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="98" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="86" rx="12"/>' + text(x + 24, y + 52, q[0], t.B), KP({ on: 7, now: [q[2]], wait: '@goes+500' }));
      q[1].forEach(function (v, i) { s += part('<g id="v3n' + j + i + '"><text x="' + (x + w - 26) + '" y="' + (y + 58) + '" text-anchor="end" style="font-size:42px;font-weight:700;fill:#1F2A44">' + v + '</text></g>', KP({ on: 7, now: [], wait: '@goes+500' })); }); });
    s += part(k.note(872, 592, 'Example numbers. One colour is one app', 'end'), KP({ on: 7, wait: '@three' })) + k.duo(892, 430, 304, 'At 3 in the morning', 'Who looks after them?', { on: 9, now: ['9@who'], wait: '@three' }, '#C07F6E', { c: 'badt' }, { on: 9, wait: '@who' });
    var way = function (q) { return [SX[q] - SX[0], q * 58]; }, far = [GX - SX[0] * Z, GY - SY * Z];
    var rest = function (n) {
      k.morph('v3w', false, [[0, n >= 7 ? far : none, n >= 7 ? Z : 1, n >= 7 ? 0 : 1]]); k.fly('v3s0', false, [[0, none, 1]]); [1, 2].forEach(function (q) { k.fly('v3s' + q, false, [[0, none, n >= 5 ? 1 : 0]]); }); k.fly('v3x', false, [[0, none, n === 4 ? 1 : 0]]);
      [0, 1, 2].forEach(function (q) { k.fly('v3c' + q, false, [[0, n >= 5 ? way(q) : none, n === 4 ? 0 : n >= (q ? 3 : 2) ? 1 : 0]]); k.fly('v3d' + q, false, [[0, none, n === 4 ? 1 : 0]]); k.fly('v3p' + q, false, [[0, none, n >= 6 ? 1 : 0]]); [0, 1, 2, 3, 4, 5].forEach(function (i) { k.fly('v3n' + q + i, false, [[0, none, i === 5 ? 1 : 0]]); }); }); };
    var drop = function (id, mv, u, d) { var to = none; d = d || 52; k.fly(id, mv, [[0, [to[0], to[1] - d], 0], [u, [to[0], to[1] - d], 0], [u + 120, [to[0], to[1] - d], 1, E], [u + 640, to, 1]]); }, go = {};
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (n) { go[n] = function (mv) { rest(n); if (!mv) return; var u;
      if (n === 2) drop('v3c0', mv, Math.max(0, L(2, '@blue', 0) - 300));
      if (n === 3) { u = L(3, '@two', 0); drop('v3c1', mv, u); drop('v3c2', mv, u + 600, 8); }
      if (n === 4) { u = L(4, '@die', 0); k.fly('v3x', mv, [[0, none, 0], [u, none, 0], [u + 220, none, 1]]); [0, 1, 2].forEach(function (q) { k.fly('v3d' + q, mv, [[0, none, 0], [u + 120 * q, none, 0], [u + 120 * q + 220, none, 1]]); k.fly('v3c' + q, mv, [[0, none, 1], [u + 600, none, 1], [u + 602, none, 0]]); }); }
      if (n === 5) { u = L(5, '@each', 0); [1, 2].forEach(function (q) { var z = u + (q - 1) * 250; k.fly('v3s' + q, mv, [[0, [240, 0], 0], [z, [240, 0], 0], [z + 160, [200, 0], 1, E], [z + 800, none, 1]]); }); [1, 2].forEach(function (q) { var w = way(q), z = u + 900 + (q - 1) * 700; k.fly('v3c' + q, mv, [[0, none, 1], [z, none, 1, E], [z + 620, [w[0], 0], 1, E], [z + 980, w, 1]]); }); }
      if (n === 6) { u = L(6, '@payments', 0); [0, 1, 2].forEach(function (q) { drop('v3p' + q, mv, u + q * 450); }); }
      if (n === 7) { u = L(7, '@goes', 0); [0, 1, 2].forEach(function (q) { [0, 1, 2, 3, 4, 5].forEach(function (i) { var a = i ? at + ms * i / 5 : 1, b = at + ms * (i + 1) / 5, K = [[0, none, i ? 0 : 1], [a, none, i ? 0 : 1], [a + 1, none, 1]]; if (i < 5) K.push([b, none, 1], [b + 1, none, 0]); k.fly('v3n' + q + i, mv, K); }); }); k.morph('v3w', mv, [[0, none, 1, 1], [Math.max(0, u - 400), none, 1, 1, E], [u + 850, far, Z, 1], [u + 1150, far, Z, 1], [u + 1300, far, Z, 0]]); } }; });
    return { s: s, dy: 0, go: go };
  };

  var rack = function (x, y, w, h, st, name) { return '<g transform="translate(' + x + ' ' + y + ')">' + k.rack(w, h, st, name) + '</g>'; }, fall = function (id, mv, u, d) { d = d || 26; k.fly(id, mv, [[0, [0, -d], 0], [u, [0, -d], 0], [u + 120, [0, -d], 1, E], [u + 640, none, 1]]); };
  var show = function (id, on) { k.fly(id, false, [[0, none, on ? 1 : 0]]); }, fade = function (id, mv, u, ms) { k.fly(id, mv, [[0, none, 0], [u, none, 0], [u + (ms || 220), none, 1]]); };

  // ---- step 10: what is a cluster? Servers alone, then servers in one group
  S[10] = function () {
    var s = '', X = [132, 490, 848], Y = 166, RW = 300, RH = 186, i, D = ['M352,470 C340,420 290,430 282,372', 'M366,470 C420,410 620,450 640,372', 'M380,470 C520,410 960,470 998,372'], TIP = [[281, 360], [640, 360], [998, 360]];
    s += part('<rect class="hl" x="89" y="105" width="1102" height="292" rx="32"/><rect class="own" x="96" y="112" width="1088" height="278" rx="26" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.600"/>', KP({ on: 3, now: ['3@group', '4@cluster', '5@large'], wait: '@group' })) + part(label(640, 114, 'Cluster', null, { icon: 'cluster' }), KP({ on: 3, now: ['3@cluster'], wait: '@cluster' }));
    for (i = 0; i < 3; i++) s += part('<rect class="hl" x="' + (X[i] - 7) + '" y="' + (Y - 7) + '" width="' + (RW + 14) + '" height="' + (RH + 14) + '" rx="22"/>' + rack(X[i], Y, RW, RH, '', 'web-' + (i + 1)), KP({ on: 0, now: ['1@alone', '3@joins'] }));
    // by hand: which server?
    s += t.who('Sam', 160, 506, 1, { on: 0, now: ['2@sam', '4@sam'] }) + k.box(250, 474, 230, 66, 'Bookshop', { on: 2, off: 3, now: ['2@copy'], wait: 0 }, { sign: 'bookshop', fs: 22 });
    D.forEach(function (d, j) { var o = { on: 2, off: 3, now: ['2@choose'], wait: L(2, '@choose', 0) + j * 300 }; s += t.ar(d, TIP[j], o, '#B4553F', { a: -90 }) + part('<circle cx="' + TIP[j][0] + '" cy="' + (Y + 116) + '" r="26" fill="#F6E9E3" stroke="#C15E4A" stroke-width="2"/><text x="' + TIP[j][0] + '" y="' + (Y + 127) + '" text-anchor="middle" style="font-size:32px;font-weight:700;fill:#A03E28">?</text>', KP(o)); });
    s += t.tag('Sam must choose, each time', 760, 510, { on: 2, off: 3, now: [], wait: '@hand' });
    // with a cluster: one plan, and the copies find their servers
    s += k.duoPlan(250, 460, 330, 'The plan', '3 copies of the shop', { on: 4, now: ['4@plan'], wait: '@plan' }, { on: 4, wait: '@plan' }) + t.ar('M415,452 V412', [415, 402], { on: 4, now: ['4@plan'], wait: '@plan+300' }, NAVY, { a: -90 });
    for (i = 0; i < 3; i++) s += part('<g id="v7c' + i + '">' + k.crate(X[i] + 26, Y + 84, RW - 52, 56, 'Bookshop', { sign: 'bookshop', fs: 22 }) + '</g>', KP({ on: 0, now: [] }));
    s += k.duoI('cluster', 640, 460, 544, 'Cluster', 'A group of servers', { on: 3, now: ['3@cluster', '5@cluster'], wait: '@cluster' }, {}, { on: 3, off: '5@one', wait: '@cluster+150' }) + t.txt(734, 533, 'Works like one large computer', { on: 5, off: '6@big', wait: '@one' });
    s = '<g id="v7a">' + s + '</g>' + part('<g id="v7w">' + k.world('v7', {}) + '</g>', KP({ on: 0 }));
    var go = {}; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { k.see('v7a', n < 6); k.see('v7w', n >= 6); k.see('v7x', 0); k.cam('v7', false, [[0, 'all']]); if (mv && n === 6) { var b = L(6, '@big', 0) - 200; k.fade('v7a', mv, b, 0, 500); k.fade('v7w', mv, b + 420, 1, 600); } [0, 1, 2].forEach(function (q) { show('v7c' + q, n >= 4); if (mv && n === 4) fall('v7c' + q, mv, L(4, '@chooses', 0) + q * 420); }); }; });
    return { s: s, dy: 0, go: go };
  };

  // ---- step 11: what is a node? The camera goes near, the copies fill it, and the camera goes back out for the next copy
  S[11] = function () {
    var s = '', w = k.WORLD, C = [[0, 0, 'a', 'Bookshop'], [0, 1, 'b', 'Payments', 0, 'cost', PAY], [0, 2, 'c', 'Search', 0, 'find', '#3F8A7A'], [0, 0, 'ax', 'Bookshop', 'dead'], [0, 1, 'bx', 'Payments', 'dead'], [0, 2, 'cx', 'Search', 'dead'], [1, 0, 'd', 'Bookshop'], [1, 0, 'dk', 'Bookshop', 'new']];
    s += part(k.world('v8', { box: 'copy', fill: C }), KP({ on: 0 }));
    s += k.ring(w.N[0][0], w.N[0][1], w.N[0][2], w.N[0][3], 16, { on: 1, off: '1@one', wait: 0 }) + k.ring(96, 118, 1088, 313, 22, { on: 1, off: 2, wait: '@node' });
    var Y = 462, card = function (id, x, a, b, o, o2) { return k.duoI(id, x, Y, 530, a, b, o, {}, o2); };
    s += card('node', 96, 'Server', 'A computer that is always on', { on: 1, off: 2, now: ['1@server'], wait: '@servers+900' }) + card('node', 654, 'Node', 'A server in a cluster', { on: 1, off: 2, now: ['1@node'], wait: '@node' });
    s += card('laptop', 96, 'Your own machine', 'In your office, for example', { on: 2, off: 3, now: ['2@machine'], wait: '@machine' }) + card('cloud', 654, 'A rented machine', 'In a cloud', { on: 2, off: 3, now: ['2@rented'], wait: '@rented' });
    // what the node gives, and how much of it is taken
    [['cpu', 'Processor', '@processor', '#5F7FBF'], ['memory', 'Memory', '@memory', '#4E8F7F'], ['network', 'Network', '@network', '']].forEach(function (q, i) { var x = 96 + i * 372, j; s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (Y - 6) + '" width="356" height="106" rx="20"/><rect class="sheet" x="' + x + '" y="' + Y + '" width="344" height="94" rx="10"/>' + k.known(q[0], x + 47, Y + 47, 58) + text(x + 94, Y + (q[3] ? 40 : 56), q[1], t.B) + (q[3] ? '<rect class="own" x="' + (x + 94) + '" y="' + (Y + 56) + '" width="226" height="18" rx="9" fill="#E3E9F3"/>' : ''), KP({ on: 3, off: 5, now: ['3' + q[2]], wait: q[2] }));
      if (q[3]) for (j = 0; j < 3; j++) s += part('<rect class="own" x="' + (x + 97 + j * 74) + '" y="' + (Y + 59) + '" width="70" height="12" rx="6" fill="' + q[3] + '"/>', KP({ on: 4, off: 5, now: [], wait: L(4, '@copy', 0) + j * 700 + 420 })); });
    s += t.tag('Full', 850, 151, { on: 4, off: 5, now: ['4@full'], wait: '@full' });
    s += t.tag('This node is dead', 896, 182, { on: 6, now: [], wait: '@dies' }) + part(label(896, 416, 'This node continues'), { on: 6, now: ['6@continue'], wait: '@other' });
    var go = {}, A = ['a', 'b', 'c'], rest = function (n) { k.cam('v8', false, [[0, n && n < 5 ? 'node' : 'all']]); ['fr', 'cp', 'n1'].forEach(function (q) { k.see('v8' + q, !n || n >= 5); }); k.see('v8x', n >= 6); A.forEach(function (q) { k.see('v8' + q, n >= 4 && n < 6); k.see('v8' + q + 'x', n >= 6); }); k.see('v8d', n === 5); k.see('v8dk', n >= 6); };
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { rest(n); if (!mv) return; var u;
      if (n === 1) { u = L(1, '@one', 0) + 250; k.cam('v8', mv, [[0, 'all'], [u, 'all'], [u + 1500, 'node']]); ['fr', 'cp', 'n1'].forEach(function (q) { k.fade('v8' + q, mv, u + 350, 0, 600); }); }
      if (n === 4) A.forEach(function (q, i) { fall('v8' + q, mv, L(4, '@copy', 0) + i * 700); });
      if (n === 5) { u = L(5, '@back', 0); k.cam('v8', mv, [[0, 'node'], [u, 'node'], [u + 1300, 'all']]); ['fr', 'cp', 'n1'].forEach(function (q) { k.fade('v8' + q, mv, u + 450, 1, 600); }); fall('v8d', mv, L(5, '@next', 0)); }
      if (n === 6) { u = L(6, '@dies', 0); k.fade('v8x', mv, u, 1); A.forEach(function (q, i) { k.fade('v8' + q + 'x', mv, u + 100 + i * 90, 1); k.fly('v8' + q, mv, [[0, none, 1], [u + 560, none, 1], [u + 562, none, 0]]); }); var e = L(6, '@other', 0); k.fade('v8dk', mv, e, 1); k.fly('v8d', mv, [[0, none, 1], [e + 300, none, 1], [e + 302, none, 0]]); } }; });
    return { s: s, dy: 0, go: go };
  };

  // ---- step 12: what is a Pod? All the way in: cluster, node, Pod, container, app. Then all the way back out
  S[12] = function () {
    var s = '', w = k.WORLD, X = 764, C = [[0, 0, 'a', 'web-9mpr6'], [0, 1, 'c', 'web-pkdvv'], [0, 0, 'ax', 'web-9mpr6', 'dead'], [0, 1, 'cx', 'web-pkdvv', 'dead'], [1, 0, 'b', 'web-tpjdm'], [1, 0, 'bk', 'web-tpjdm', 'new'], [1, 1, 'd', 'web-5zfhn', 'new'], [1, 2, 'e', 'web-hcjjj', 'new']], P = w.spot(0, 0), ring = function (v, r, o) { var z = k.pose(v); return k.ring(z[0][0] + r[0] * z[1], z[0][1] + r[1] * z[1], r[2] * z[1], r[3] * z[1], 14 * z[1] * .8, o); };
    s += part(k.world('v9', { box: 'pod', fill: C }), KP({ on: 0 }));
    s += ring('node', P, { on: 1, off: 2, now: ['1@pod'], wait: '@small' }) + t.tag('One Pod', 674, 298, { on: 1, off: 2, now: ['1@pod'], wait: '@pod' });
    // the head of the Pod, when the camera is near
    var z = k.pose('pod'), hx = z[0][0] + P[0] * z[1], hy = z[0][1] + P[1] * z[1];
    s += ring('pod', P, { on: 2, off: '2@name', wait: '@box+1100' }) + part(k.known('pod', hx + 62, hy + 76, 76), KP({ on: 2, off: 3, wait: '@box+1000' })) + t.txt(hx + 118, hy + 66, 'web-9mpr6', { on: 2, off: 3, now: ['2@name'], wait: '@name' }, { s: 'font-size:28px;font-weight:650' }) + t.txt(hx + 118, hy + 102, 'Address 10.244.2.3', { on: 2, off: 3, now: ['2@address'], wait: '@address' }, { s: 'font-size:24px' });
    var app = [P[0] + 63, P[1] + 62, 60, 56]; s += ring('app', app, { on: 3, off: 4, now: ['3@app'], wait: '@app' });
    // the way in, as a list: each name with one line
    [['node', 'Node', 'A computer in the cluster', '2@pod', 0], ['pod', 'Pod', 'Has a name and an address', '2@box', 0], ['container', 'Container', 'Your app, with all it needs', '3@container', 0], ['bookshop', 'App', 'The bookshop', '3@app', 0]].forEach(function (q, i) { s += k.duoI(q[0], X, 130 + i * 118, 420, q[1], q[2], { on: +q[3][0], off: 4, now: [q[3]], wait: q[3].slice(1) + (i < 2 ? '+1100' : '') }); });
    s += t.tag('This node is dead', 896, 182, { on: 5, off: 6, now: [], wait: '@dead' }) + part(label(896, 416, 'The shop still answers'), { on: 5, off: 6, now: ['5@all'], wait: '@not' }) + part(label(896, 416, 'New Pods, new names'), { on: 6, now: ['6@new'], wait: '@new' });
    var go = {}, AT = { 1: 'node', 2: 'pod', 3: 'app' }, O = ['fr', 'cp', 'n1'], rest = function (n) { k.cam('v9', false, [[0, AT[n] || 'all']]); O.forEach(function (q) { k.see('v9' + q, !AT[n]); }); k.see('v9ah', n < 2 || n > 3); k.see('v9x', n >= 5); k.see('v9a', n < 5); k.see('v9ax', n >= 5); k.see('v9axh', 1); k.see('v9c', n === 4); k.see('v9cx', n >= 5); k.see('v9b', n === 4); k.see('v9bk', n >= 5); k.see('v9d', n >= 6); k.see('v9e', n >= 6); };
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { rest(n); if (!mv) return; var u;
      if (n === 1) { u = L(1, '@into', 0); k.cam('v9', mv, [[0, 'all'], [u, 'all'], [u + 1400, 'node']]); O.forEach(function (q) { k.fade('v9' + q, mv, u + 300, 0, 600); }); }
      if (n === 2) { u = Math.max(0, L(2, '@pod', 0) - 200); k.cam('v9', mv, [[0, 'node'], [u, 'node'], [u + 1300, 'pod']]); k.fade('v9ah', mv, u + 100, 0, 500); }
      if (n === 3) { u = L(3, '@in', 0); k.cam('v9', mv, [[0, 'pod'], [u, 'pod'], [u + 1200, 'app']]); }
      if (n === 4) { u = L(4, '@back', 0) - 200; k.cam('v9', mv, [[0, 'app'], [u, 'app'], [u + 2000, 'all']]); k.fade('v9ah', mv, u + 1500, 1, 400); O.forEach(function (q) { k.fade('v9' + q, mv, u + 1100, 1, 700); }); u = L(4, '@three', 0); fall('v9c', mv, u, 8); fall('v9b', mv, u + 500, 8); }
      if (n === 5) { u = L(5, '@dead', 0); k.fade('v9x', mv, u, 1); [['a', 0], ['c', 120]].forEach(function (q) { k.fade('v9' + q[0] + 'x', mv, u + 80 + q[1], 1); k.fly('v9' + q[0], mv, [[0, none, 1], [u + 500, none, 1], [u + 502, none, 0]]); }); u = L(5, '@not', 0); k.fade('v9bk', mv, u, 1); k.fly('v9b', mv, [[0, none, 1], [u + 300, none, 1], [u + 302, none, 0]]); }
      if (n === 6) { u = L(6, '@new', 0); fall('v9d', mv, u, 8); fall('v9e', mv, u + 500, 8); } }; });
    return { s: s, dy: 0, go: go };
  };
})();
