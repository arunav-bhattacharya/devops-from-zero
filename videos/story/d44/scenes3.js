/* Steps 8 to 12: what a request says, the list with one line for each app, the program that reads it, a new kind for the cluster, the controller. The street stands at the left, the door in the middle, the apps at the right. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, D = k.d44, tx = k.tx, mo = k.mo, Y = D.Y, PUB = '203.0.113.24', HI = '#2F74DA';
  // a request, large: rows = [[text before, marked word, options of the row, now of the word], ...]
  var sheet = function (x, y, w, o, a, b, oa, ob, f) { f = f || {}; var row = function (yy, pre, word, q, now) { return part(D.hl(x + 20 + pre.length * 15, yy - 30, word.length * 15 + 6, 40, 6), KP({ on: q.on, now: now, wait: q.wait })) + part(mo(x + 24, yy, pre, 25, 'start', 600) + mo(x + 24 + pre.length * 15, yy, word, 25, 'start', 750, HI), KP({ on: q.on, now: [], wait: q.wait })); };
    return part(D.hl(x, y, w, 190, 14) + '<g class="own"><path d="M' + x + ',' + (y + 14) + ' a14,14 0 0 1 14,-14 H' + (x + w - 34) + ' l34,34 V' + (y + 176) + ' a14,14 0 0 1 -14,14 H' + (x + 14) + ' a14,14 0 0 1 -14,-14 Z" fill="#fff" stroke="#5F7FB4" stroke-width="2.400" filter="url(#lift)"/><path d="M' + (x + w - 34) + ',' + y + ' v24 a10,10 0 0 0 10,10 h24" fill="#DCE6F6" stroke="#5F7FB4" stroke-width="2"/></g>' + tx(x + 24, y + 38, f.head || 'A request', 23, 'start', 700) + mo(x + 24, y + 166, '...', 25, 'start', 600, D.MUT), KP(o)) + row(y + 86, 'GET ', a, oa, f.na || []) + row(y + 128, 'Host: ', b, ob, f.nb || []); };
  var bar = function (x, y, w, host, path, o, now) { return part(D.hl(x, y, w, 60, 30) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="60" rx="30" fill="#EEF2F9" stroke="#8794AE" stroke-width="2"/></g>' + mo(x + 26, y + 38, 'https://<tspan fill="' + HI + '">' + host + '</tspan><tspan fill="' + HI + '">' + path + '</tspan>', 20.5, 'start', 700), KP(Object.assign({ now: now }, o))); };

  S[8] = function () {
    var s = '', H1 = 'invoices.bookshop.example', H2 = 'shop.bookshop.example', w = 532;
    s += sheet(96, 104, w, { on: 1, now: ['1@request'], wait: '@text' }, '/1042', H1, { on: 1, wait: '@request' }, { on: 1, wait: '@request' }, { na: ['3@path'], nb: ['4@host'], head: 'The request of Nora' });
    s += part(D.hl(118, 166, 48, 28, 6) + mo(120, 190, 'GET', 25, 'start', 600), KP({ on: 3, off: 4, now: ['3@get'], wait: '@get' }));
    s += part(k.halo(850, 284, 50, 22) + k.draw('Figure', 850, 284, 2.05, { who: 'cu7', pose: 'phone' }), KP({ on: 1, off: '6@now', now: ['1@noras'], wait: '@noras' })) + k.duoI('browser', 652, 312, 532, 'A request', 'A question to a web server', { on: 1, off: 5, now: ['1@question'], wait: '@request' });
    s += D.t(96, 336, 'Two lines are important', 25, { on: 2, off: 5, wait: '@two' }, 'start', 0, 700);
    s += k.duoI('document', 96, 432, w, 'Path: /1042', 'The invoice that she wants', { on: 3, off: 5, now: ['3@path'], wait: '@path' }, {}, { on: 3, off: 5, wait: '@invoice' }) + k.duoI('dns', 652, 432, 532, 'Host: the name', H1, { on: 4, off: 5, now: ['4@host'], wait: '@host' }, {}, { on: 4, off: 5, wait: '@name' });
    s += D.t(96, 344, 'The address of the page', 23, { on: 5, wait: '@address' }, 'start', D.MUT, 650) + bar(96, 360, w, H1, '/1042', { on: 5, wait: '@address' }, ['5@address']);
    s += part('<g id="f8p">' + mo(0, 0, '/1042', 25, 'start', 750, HI) + '</g><g id="f8h">' + mo(0, 0, H1, 22, 'start', 750, HI) + '</g>', { on: 0, cls: 'keep' });
    s += sheet(652, 104, w, { on: 6, now: ['6@customer'], wait: '@customer' }, '/', H2, { on: 6, wait: '@path' }, { on: 6, wait: '@host' }, { na: ['6@path'], nb: ['6@host'], head: 'The request of a customer' }) + bar(652, 360, w, H2, '/', { on: 6, wait: '@start' }, ['6@start']);
    // both go to one address
    s += part(D.hl(440, 520, 400, 96, 18) + '<rect class="own" x="440" y="520" width="400" height="96" rx="18" fill="#E6EFFD" stroke="' + HI + '" stroke-width="3"/>' + tx(640, 554, 'The same address', 23, 'middle', 650) + mo(640, 595, PUB, 33, 'middle', 750, D.BLUE), KP({ on: 7, now: ['7@same'], wait: '@same' }));
    s += t.ar('M362,428 V468 Q362,496 390,496 H560 Q584,496 584,503', [584, 512], { on: 7, now: [], wait: '@go' }, '#5F7FB4', { a: 90, w: 5 }) + t.ar('M918,428 V468 Q918,496 890,496 H720 Q696,496 696,503', [696, 512], { on: 7, now: [], wait: '@go' }, '#5F7FB4', { a: 90, w: 5 });
    s += D.t(268, 574, 'Host: invoices...', 24, { on: 7, wait: '@says' }, 'middle', HI, 700) + D.t(1012, 574, 'Host: shop...', 24, { on: 7, wait: '@says' }, 'middle', HI, 700);
    return { s: s, dy: 0, go: D.each(7, function (n, mv) { var m = mv && n === 5, a = m ? L(5, '@takes', 0) : 0;
      D.go('f8p', m, null, m ? [[a, [486, 398], 100], [a + 250, [180, 190], 800], [a + 1100, null]] : []); D.go('f8h', m, null, m ? [[a + 300, [219, 398], 100], [a + 700, [212, 232], 800], [a + 1700, null]] : []); }) };
  };

  // ---- the shop as one house. The street is at the left, the wall with the one door at WX, the list above the lane, the apps at the right
  var H = D.H = { WX: 352, LANE: 456, LX: 420, LW: 524, AX: 960, AW: 224, AY: function (i) { return 330 + i * 106; } };
  D.wallH = function (o, f) { return D.wall(H.WX, 104, 536, 400, 112, o, f); };
  D.appH = function (id, i, app, name, o, f) { return D.app(id, H.AX, H.AY(i), H.AW, app, name, o, Object.assign({ ch: 46 }, f)); };
  D.STREET = [100, 418]; D.toApp = function (i) { return [H.AX - 246, H.AY(i) + 12]; };
  // the way of a letter: from the street through the door to app i
  D.trip = function (a, i, d) { d = d || 700; return [[a, D.STREET, 100], [a + 250, [430, 418], d], [a + 250 + d, D.toApp(i), d], [a + 750 + 2 * d, null]]; };
  var HOST = ['invoices.bookshop.example', 'shop.bookshop.example', 'help.bookshop.example'];

  S[9] = function () {
    var s = '', scan = function (i) { return [0, 46 * i]; };
    s += D.wallH({ on: 0, now: ['1@door'] }) + D.appH('p9a', 0, 'invoices', 'invoices', { on: 1, now: ['2@service', '3@goes'], wait: '@service' }) + D.appH('p9b', 1, 'bookshop', 'bookshop', { on: 1, now: ['2@service#2', '4@two'], wait: '@service+200' }) + D.appH('p9c', 2, 'help', 'help', { on: 5, now: ['7@app'], wait: '@help' });
    s += D.list(H.LX, 104, H.LW, [[HOST[0], 'invoices', { on: 2, now: ['2@one'], wait: '@one' }], [HOST[1], 'bookshop', { on: 2, now: ['2@two'], wait: '@two' }], [HOST[2], 'help', { on: 7, now: ['7@line'], wait: '@line' }]], { on: 1, now: ['1@list'], wait: '@list' }, { n: 3 });
    s += k.scan('m9', H.LX + 8, 104 + 54 + 23, H.LW - 16, 40, { on: 0, cls: 'keep' });
    s += D.letter('l9a', 'GET /1042', 'Host: invoices...') + D.letter('l9b', 'GET /', 'Host: shop...') + D.letter('l9c', 'GET /', 'Host: help...');
    s += k.tick && part(k.tick(H.LX + H.LW + 24, 181), KP({ on: 3, off: 4, now: [], wait: '@fits' })) + part(k.tick(H.LX + H.LW + 24, 227), KP({ on: 4, off: 5, now: [], wait: '@fits' }));
    s += D.box(430, 540, 480, 100, { on: 5, off: 6, now: ['5@four'], wait: '@door' }, { c: '#F8EFD8', s: '#B08A3E' }) + part(mo(454, 604, '404', 42, 'start', 750, '#6B5115') + tx(552, 602, 'Not Found: no line fits', 27, 'start', 700, '#6B5115'), KP({ on: 5, off: 6, now: [], wait: '@door' }));
    // the address book of the internet
    s += D.box(96, 104, 236, 288, { on: 6, now: ['6@dns'], wait: '@dns' }, { c: '#EFF7F8', s: '#3E8C98' }) + part(k.known('dns', 126, 134, 38) + tx(154, 142, 'DNS', 25, 'start', 700), KP({ on: 6, now: [], wait: '@dns' }));
    ['invoices', 'shop', 'help'].forEach(function (q, i) { var y = 162 + i * 76; s += part('<rect class="own" x="108" y="' + y + '" width="212" height="68" rx="9" fill="#fff" stroke="#A9CDD3" stroke-width="1.800"/>' + mo(120, y + 28, q + '...', 20.500, 'start', 700), KP({ on: 6, now: [], wait: L(6, '@names', 0) + i * 160 })) + part(mo(120, y + 57, PUB, 21, 'start', 750, D.BLUE), KP({ on: 6, now: [], wait: L(6, '@same', 0) + i * 160 })); });
    return { s: s, dy: 0, go: D.each(7, function (n, mv) { var a, b, m;
      if (n === 3) { a = L(3, '@request', 0); b = L(3, '@goes', 0); D.go('l9a', mv, null, mv ? [[a, D.STREET, 100], [b, [430, 418], 600], [b + 650, D.toApp(0), 600]] : [[0, D.toApp(0)]]); if (!mv) k.fly('l9a', false, [[0, D.toApp(0), 1]]); } else k.see('l9a', 0);
      if (n === 4) { a = 0; b = L(4, '@shop', 0) - 200; D.go('l9b', mv, null, mv ? [[a, D.STREET, 100], [b, [430, 418], 400], [Math.max(b + 420, L(4, '@fits', 0) - 200), D.toApp(1), 400]] : []); if (!mv) k.fly('l9b', false, [[0, D.toApp(1), 1]]); } else k.see('l9b', 0);
      if (n === 5) { a = L(5, '@comes', 0) - 200; if (mv) D.go('l9c', mv, null, [[a, D.STREET, 100]]); else k.fly('l9c', false, [[0, D.STREET, 1]]); } else k.see('l9c', 0);
      m = n === 3 ? L(3, '@line', 0) : n === 4 ? L(4, '@host', 0) : n === 5 ? L(5, '@line', 0) - 500 : 0;
      if (n < 3 || n > 5) k.fly('m9', false, [[0, [0, 0], 0]]); else if (!mv) k.fly('m9', false, [[0, scan(n === 3 ? 0 : 1), n === 5 ? 0 : 1]]); else { var K = [[0, scan(0), 0], [m, scan(0), 0], [m + 160, scan(0), 1]]; if (n > 3) K.push([m + 500, scan(0), 1], [m + 760, scan(1), 1]); if (n === 5) K.push([m + 1100, scan(1), 1], [m + 1260, scan(1), 0]); k.fly('m9', mv, K); } }) };
  };

  // small people in rows: the teams
  var team = function (x, y, n, cols, p, c) { var s = '', i, z = p * .74; for (i = 0; i < n; i++) { var X = x + (i % cols) * p + p / 2, V = y + Math.floor(i / cols) * p + p / 2; s += '<circle cx="' + X + '" cy="' + (V - z * .24) + '" r="' + z * .2 + '" fill="' + c + '"/><path d="M' + (X - z * .33) + ',' + (V + z * .42) + ' v' + -z * .1 + ' a' + z * .33 + ',' + z * .3 + ' 0 0 1 ' + z * .66 + ',0 v' + z * .1 + ' z" fill="' + c + '"/>'; } return '<g class="own">' + s + '</g>'; };

  S[10] = function () {
    var s = '', E2 = { off: 3 }, o = function (q) { return Object.assign({ off: 3, now: [] }, q); };
    s += D.wallH(o({ on: 0 })) + D.appH('p10', 1, 'invoices', 'invoices', o({ on: 0, now: ['2@app'] })) + D.list(H.LX, 104, H.LW, [[HOST[0], 'invoices', o({ on: 0 })], [HOST[1], 'bookshop', o({ on: 0 })], [HOST[2], 'help', o({ on: 0 })]], o({ on: 0, now: ['1@list'] }));
    s += part(D.hl(476, 392, 216, 130, 16) + '<rect class="own" x="476" y="392" width="216" height="130" rx="16" fill="#F5EFF8" stroke="#8A5AA0" stroke-width="2.600"/>', KP(o({ on: 1, now: ['1@program', '2@proxy'], wait: '@program' }))) + part(k.known('proxy', 528, 457, 66), KP(o({ on: 1, wait: '@program' }))) + D.t(572, 466, 'Program', 24, { on: 1, off: '2@proxy', wait: '@program' }, 'start', 0, 700) + D.t(572, 466, 'Proxy', 28, o({ on: 2, wait: '@proxy' }), 'start', D.BLUE, 750);
    s += D.letter('l10', 'GET /1042', 'Host: invoices...', { off: 3 }) + D.slip('a10', 'Invoice 1042: 40 euros', 'ok', { off: 3 });
    [['1  Takes the request', '@takes', 420], ['2  Asks the app', '@asks', 700], ['3  Brings the answer', '@brings', 440]].forEach(function (q, i) { s += D.t([100, 440, 720][i], 610, q[0], 23, { on: 2, off: 3, wait: q[1] }, 'start', 0, 700); });
    // one file for all teams
    s += D.box(96, 104, 532, 536, { on: 3, now: ['3@teams', '4@one'], wait: '@fourteen' }) + part(tx(120, 146, 'One list, fourteen teams', 25, 'start', 700) + team(120, 176, 14, 7, 68, '#3A5C94'), KP({ on: 3, now: [], wait: '@fourteen' }));
    s += part('<g class="own"><path d="M262,364 h170 l30,30 v226 h-200 z" fill="#F8EFD8" stroke="#B08A3E" stroke-width="2.600" stroke-linejoin="round"/><path d="M432,364 v30 h30" fill="none" stroke="#B08A3E" stroke-width="2.200"/>' + Array.from({ length: 14 }, function (_, i) { return '<path d="M284,' + (418 + i * 13.6) + ' h' + (100 + (i * 37) % 52) + '" stroke="#B08A3E" stroke-width="5" stroke-linecap="round" stroke-opacity=".7"/>'; }).join('') + '</g>', KP({ on: 4, now: [], wait: '@list' })) + D.t(146, 346, 'All wait here', 24, { on: 4, wait: '@wait' }, 'start', D.SAND, 700) + part('<path class="own" d="M278,486 h190" stroke="#B4553F" stroke-width="9" stroke-linecap="round"/>', KP({ on: 4, now: [], wait: '@mistake' })) + D.t(480, 482, 'One mistake', 23, { on: 4, wait: '@mistake' }, 'start', D.BAD, 700) + D.t(480, 512, 'hits all', 23, { on: 4, wait: '@everybody' }, 'start', D.BAD, 700);
    // a file for each thing
    s += D.box(652, 104, 532, 536, { on: 5, now: ['5@better', '5@file'], wait: '@better' }) + part(tx(676, 146, 'One file for each thing', 25, 'start', 700) + team(676, 176, 14, 7, 68, '#3F8F5F'), KP({ on: 5, now: [], wait: '@better' }));
    s += part('<g class="own">' + Array.from({ length: 14 }, function (_, i) { return '<g transform="translate(' + (710 + (i % 7) * 68) + ' ' + (350 + Math.floor(i / 7) * 54) + ')">' + D.leafArt(1.02, '#3F8F5F', '#EDF6F0') + '</g>'; }).join('') + '</g>', KP({ on: 5, now: [], wait: '@file' }));
    s += D.m(918, 470, 'kubectl apply', 25, { on: 5, wait: '@kubectl' }, 'middle') + part('<rect class="own" x="668" y="486" width="504" height="134" rx="14" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.200"/>' + k.known('cluster', 692, 508, 26) + tx(712, 515, 'Cluster', 21, 'start', 700), KP({ on: 5, now: [], wait: '@sent' }));
    s += D.one(680, 540, 154, 'service', 'Service', { on: 6, now: ['6@service'], wait: '@service' }, { h: 60, z: 20 }) + [['gateway', 'The door', '@door', 844, 164], ['httproute', 'One line', '@line', 1014, 154]].map(function (q) { return D.one(q[3], 540, q[4], q[0], q[1], { on: 6, now: ['6' + q[2]], wait: q[2] }, { h: 60, z: 20, bg: '#fff', s: '#5F7FB4' }); }).join('');
    return { s: s, dy: 0, go: D.each(6, function (n, mv) { var a = n === 2 ? L(2, '@takes', 0) : 0, b = n === 2 ? L(2, '@asks', 0) : 0, c = n === 2 ? L(2, '@brings', 0) : 0, ST = [100, 418], IN = [462, 418], OUT = [714, H.AY(1) + 12];
      if (n === 1) { if (mv) D.go('l10', mv, null, [[100, ST, 100]]); else k.fly('l10', false, [[0, ST, 1]]); } else if (n === 2 && mv) D.go('l10', mv, ST, [[a, IN, 600], [b, OUT, 600], [Math.max(b + 700, c - 100), null]]); else k.see('l10', 0);
      if (n === 2) { if (mv) D.go('a10', mv, null, [[c, [700, H.AY(1) + 26], 100], [c + 250, [96, 434], 1300]]); else k.fly('a10', false, [[0, [96, 434], 1]]); } else k.see('a10', 0); }) };
  };

  // the cards of the words that the cluster knows
  var known = [['pod', 'Pod'], ['service', 'Service'], ['deployment', 'Deployment']];
  S[11] = function () {
    k.dir = 'bookshop-shop';
    var s = '', ln = D.ln(96, 1088);
    s += D.one(96, 104, 440, 'service', 'kind: Service', { on: 1, off: '2@file', now: ['1@kind'], wait: '@kind' }, { h: 72, m: 1, z: 25 }) + part('<rect class="own" x="96" y="190" width="440" height="190" rx="13" fill="#F6F8FC" stroke="#C3D1E8" stroke-width="2"/>' + tx(120, 228, 'Its fields', 23, 'start', 650, D.MUT) + mo(120, 276, 'selector: ...', 25) + mo(120, 322, 'ports: ...', 25), KP({ on: 1, off: '2@file', now: ['1@fields'], wait: '@fields' }));
    s += t.ide(96, 104, 440, 276, 'gateway.yaml', { on: 2, now: ['2@file'], wait: '@file' }) + D.src(96, 182, 440, 2, D.GW[1], { on: 2, now: ['2@gateway', '3@gateway'], wait: '@kind' }) + D.src(96, 218, 440, 3, D.GW[2], { on: 2, wait: '@kind' }) + D.src(96, 254, 440, 4, D.GW[3], { on: 2, wait: '@kind' }) + D.src(96, 290, 440, 5, '...', { on: 2, wait: '@kind' });
    s += D.box(560, 104, 624, 276, { on: 1, now: ['3@cluster', '4@cluster'], wait: '@cluster' }, { c: '#EEF4FF', s: '#326CE5' }) + part(k.known('cluster', 592, 132, 32) + tx(618, 141, 'Cluster', 23, 'start', 700) + tx(1164, 141, 'Kinds that it knows', 21, 'end', 600, D.MUT), KP({ on: 1, now: [], wait: '@cluster' }));
    known.forEach(function (q, i) { s += D.one([576, 736, 938][i], 162, [152, 190, 230][i], q[0], q[1], { on: 1, now: [], wait: L(1, '@cluster', 0) + 200 + i * 150 }, { h: 80, z: 23 }); });
    s += part('<rect class="own" x="580" y="272" width="586" height="90" rx="13" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="2" stroke-dasharray="9 8"/>', KP({ on: 3, now: [], wait: '@not' })) + part(k.known('gateway', 636, 317, 58, { state: 'off' }) + tx(680, 326, 'Gateway? It does not know this', 25, 'start', 700, D.BAD), KP({ on: 3, off: '4@learn', now: [], wait: '@not' }));
    s += D.one(588, 279, 244, 'gateway', 'Gateway', { on: 4, now: ['4@kind', '7@gateway'], wait: '@learn' }, { h: 76, z: 26 }) + D.t(852, 326, 'name, fields', 24, { on: 4, off: '5@gateway', wait: '@name' }, 'start', D.MUT, 650) + D.one(844, 279, 314, 'httproute', 'HTTPRoute', { on: 5, now: ['7@httproute'], wait: '@gateway' }, { h: 76, z: 26 });
    s += t.term(96, 404, 1088, 236, 'Terminal of Sam, test cluster', { on: 2, off: 4, now: [], wait: '@sends' }) + ln(476, '$ kubectl apply -f gateway.yaml', { on: 2, off: 4, now: ['2@sends'], wait: '@sends' }) + ln(512, 'error: resource mapping not found for name: "bookshop" ...', { on: 3, off: 4, wait: '@refuses' }) + ln(544, D.REDT('no matches for kind "Gateway"') + ' in version', { on: 3, off: 4, now: ['3@matches'], wait: '@refuses' }) + ln(576, '"gateway.networking.k8s.io/v1"', { on: 3, off: 4, wait: '@refuses' });
    s += k.duoI('crd', 96, 404, 1088, 'A cluster can learn a new kind', 'It needs a description: the name and the fields', { on: 4, off: 6, now: ['4@description'], wait: 0 }, {}, { on: 4, off: 6, wait: '@description' });
    s += k.duoI('api', 96, 520, 1088, 'Gateway API: a set of kinds for doors', 'Written by the Kubernetes project', { on: 5, off: 6, now: ['5@gateway'], wait: '@gateway' }, {}, { on: 5, off: 6, wait: '@kubernetes' });
    s += k.duoI('api', 96, 404, 1088, 'API: a list of things that you can ask a program for', 'Gateway API: here, you ask for a door', { on: 6, now: ['6@api'], wait: 0 }, {}, { on: 6, wait: '@door' });
    [['gateway', 'Gateway', 'The door', '@gateway', 96], ['httproute', 'HTTPRoute', 'One line of the list', '@httproute', 652]].forEach(function (q) { s += D.box(q[4], 520, 532, 120, { on: 7, now: ['7' + q[3]], wait: q[3] }) + part(k.known(q[0], q[4] + 62, 580, 80) + tx(q[4] + 122, 570, q[1], 30, 'start', 750, D.BLUE) + tx(q[4] + 122, 608, q[2], 26, 'start', 650), KP({ on: 7, now: [], wait: q[3] })); });
    return { s: s, dy: 0 };
  };

  S[12] = function () {
    k.dir = 'bookshop-shop';
    var s = '', ln = D.ln(96, 1088), y = function (i) { return 424 + i * 30; };
    s += D.box(376, 104, 808, 230, { on: 0, now: ['1@cluster'] }, { c: '#EEF4FF', s: '#326CE5' }) + part(k.known('cluster', 408, 132, 32) + tx(434, 141, 'Cluster', 23, 'start', 700), KP({ on: 0 }));
    s += D.wall(340, 104, 230, 178, 96, { on: 0, now: ['6@wall'] }, { shut: 1, c: '#B08A3E' }) + D.letter('l12', 'GET /1042', 'Host: invoices...', { off: 3 }, 0, 160 + 72);
    [['gateway', 'Gateway'], ['httproute', 'HTTPRoute']].forEach(function (q, i) { var yy = 160 + i * 82; s += part('<rect class="own" x="392" y="' + yy + '" width="232" height="72" rx="13" fill="#fff" fill-opacity=".6" stroke="#8DA3C4" stroke-width="2" stroke-dasharray="8 7"/>' + tx(466, yy + 45, q[1], 24, 'start', 650, D.MUT) + k.known(q[0], 430, yy + 36, 46, { state: 'off' }), KP({ on: 1, off: '5@kinds', now: [], wait: '@kinds' })) + D.one(392, yy, 232, q[0], q[1], { on: 5, now: ['5@kinds'], wait: '@kinds' }, { h: 72, z: 24 }); });
    s += D.t(900, 230, 'No program works with them', 26, { on: 1, off: '2@controller', wait: '@no' }, 'middle', D.SAND, 700);
    // the controller: plan, facts, act
    var bx = 640, dash = function (o, st) { return part(D.hl(bx, 156, 526, 160, 16) + '<rect class="own" x="' + bx + '" y="156" width="526" height="160" rx="16" fill="' + (st ? '#E3F0F0' : '#fff') + '" stroke="#2F8487" stroke-width="2.600"' + (st ? '' : ' stroke-dasharray="9 8"') + '/>', KP(o)); };
    s += dash({ on: 2, off: '5@controller', now: ['2@controller'], wait: '@controller' }) + dash({ on: 5, now: ['5@controller', '6@controller'], wait: '@controller' }, 1) + part(k.known('controller', bx + 62, 236, 84), KP({ on: 2, now: [], wait: '@controller' })) + D.t(bx + 122, 196, 'Controller', 26, { on: 2, off: '3@envoy', wait: '@controller' }, 'start', 0, 700) + D.t(bx + 122, 196, 'Controller: Envoy Gateway', 26, { on: 3, wait: '@envoy' }, 'start', D.BLUE, 700) + part('<circle class="own" cx="' + (bx + 500) + '" cy="188" r="11" fill="#38B26A"/>', KP({ on: 5, now: [], wait: '@deployed' }));
    [['Plan', '@plan', bx + 122, 90], ['Facts', '@facts', bx + 256, 98], ['Act', '@acts', bx + 398, 82]].forEach(function (q, i) { s += part('<rect class="own" x="' + q[2] + '" y="226" width="' + (q[3] + 12) + '" height="62" rx="11" fill="#fff" stroke="#8DA3C4" stroke-width="2"/>' + tx(q[2] + (q[3] + 12) / 2, 266, q[0], 25, 'middle', 700), KP({ on: 2, now: [], wait: q[1] })) + (i ? part('<path class="own" d="M' + (q[2] - 27) + ',257 h16 m-7,-7 l7,7 l-7,7" fill="none" stroke="#2F8487" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 2, now: [], wait: q[1] })) : ''); });
    // below: what it is, then the command
    s += k.duoI('controller', 96, 366, 1088, 'A controller compares the plan with the facts', 'Then it acts, again and again', { on: 2, off: 4, now: ['2@program'], wait: '@program' }, {}, { on: 2, off: 4, wait: '@acts' }) + k.duoI('gateway', 96, 484, 1088, 'Envoy Gateway: a controller for doors', 'It is free, and other companies make such controllers too', { on: 3, off: 4, now: ['3@envoy'], wait: '@envoy' }, {}, { on: 3, off: 4, wait: '@free' });
    s += t.term(96, 354, 1088, 286, 'Terminal of Sam, test cluster', { on: 4, now: [], wait: 0 }) + t.typ('t12', 108, y(0), 1064, '$ helm install envoy-gateway \\', { on: 4, now: ['4@helm'], wait: 0 }, L(4, '@helm', 0), 46);
    ['    oci://docker.io/envoyproxy/gateway-helm \\', '    --version v1.10.1 \\', '    -n envoy-gateway-system --create-namespace'].forEach(function (q, i) { s += ln(y(1 + i), q, { on: 4, wait: L(4, '@installs', 0) + 900 + i * 250 }); });
    s += ln(y(4) + 6, 'NAME: envoy-gateway', { on: 5, wait: '@answer' }) + ln(y(5) + 6, 'NAMESPACE: envoy-gateway-system', { on: 5, wait: '@answer' }) + ln(y(6) + 6, 'STATUS: ' + D.GRNT('deployed'), { on: 5, now: ['5@deployed'], wait: '@answer' });
    s += part(tx(214, 300, 'Closed: no file', 21, 'middle', 700, D.SAND) + tx(214, 326, 'asks for a door', 21, 'middle', 700, D.SAND), KP({ on: 6, now: [], wait: '@closed' }));
    return k.typed({ s: s, dy: 0, go: D.each(6, function (n, mv) { if (n === 1) { if (mv) D.go('l12', mv, null, [[L(1, '@but', 0), [84, 188], 100], [L(1, '@but', 0) + 300, [96, 188], 400]]); else k.fly('l12', false, [[0, [96, 188], 1]]); } else k.fly('l12', false, [[0, [96, 188], n > 1 ? 1 : 0]]); }) }, 6);
  };
})();
