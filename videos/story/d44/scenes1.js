/* Steps 2 to 5: the private address, the way in from outside, the fourteen doors with their bill, the fourteen last days. Lines of the terminals: redo/brief/runs/d44/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, D = k.d44, tx = k.tx, mo = k.mo, Y = D.Y, PUB = '203.0.113.24', SVC = '10.96.204.42';

  // the cluster with its two servers. Between them stands the Service, which belongs to no server
  var CL = { x: 400, y: 104, w: 784, h: 304 };
  var frame = function (o) { return part(D.hl(CL.x, CL.y, CL.w, CL.h, 20) + '<rect class="own" x="' + CL.x + '" y="' + CL.y + '" width="' + CL.w + '" height="' + CL.h + '" rx="20" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.600"/>' + k.known('cluster', CL.x + 34, CL.y + 26, 32) + tx(CL.x + 60, CL.y + 34, 'Cluster', 23, 'start', 700), KP(o)); };
  // web-1 stands at the right: the invoice app runs there in steps 2, 3, 23 and 25 and in the diagram
  var RK = [[416, 232], [944, 224]], rack = function (i, o, ip, o2) { var q = RK[i], y = CL.y + 48; return part('<g transform="translate(' + q[0] + ' ' + y + ')">' + k.rack(q[1], 240, '', 'web-' + (2 - i)) + '</g>', KP(o)) + (ip ? part(D.hl(q[0] + 24, y + 186, q[1] - 48, 36, 8) + '<rect class="own" x="' + (q[0] + 24) + '" y="' + (y + 186) + '" width="' + (q[1] - 48) + '" height="36" rx="8" fill="#fff" stroke="#8794AE" stroke-width="1.800"/>' + mo(q[0] + q[1] / 2, y + 211, ip, 21, 'middle', 700), KP(o2)) : ''); };
  var LANE = 250;

  S[2] = function () {
    k.dir = 'bookshop-shop';
    var s = '', ln = D.ln(400, 784);
    s += t.who('Sam', 216, 290, 1.9, { on: 0, off: 7, now: ['1@sam', '4@sam'] });
    s += frame({ on: 1, now: ['1@cluster'], wait: '@cluster' }) + rack(0, { on: 1, now: [], wait: '@servers' }) + rack(1, { on: 1, now: [], wait: '@servers+200' });
    s += D.app('p2b', 964, 206, 184, 'invoices', 'invoices', { on: 2, now: ['2@pod'], wait: '@pod' }, { ch: 74 });
    s += k.svSign(664, 186, 264, 'invoices', { on: 3, now: ['3@service'], wait: '@service' }, { z: 28, ip: [SVC, { on: 3, now: ['3@address', '6@address'], wait: '@address' }, 'IP'] });
    s += D.app('p2a', 440, 206, 184, 'bookshop', 'shop', { on: 2, now: ['4@pod'], wait: '@copy' }, { ch: 74 });
    s += part('<path class="own" d="M628,340 H960" stroke="#5F7FB4" stroke-width="3" stroke-dasharray="8 7"/>', KP({ on: 4, off: 5, now: [], wait: '@calls' })) + D.slip('a2', 'Invoice 1042: 40 euros', 'ok') + k.dot('d2') + k.dot('d2b', '#B4553F');
    [['cluster', 'Cluster', 'A group of servers that work together', 1, '@cluster'], ['pod', 'Pod', 'A thin box around one copy of an app', 2, '@pod'], ['service', 'Service', 'A fixed name and a fixed address', 3, '@service'], ['shell', 'The call from another Pod', 'The answer comes: forty euros', 4, '@calls']].forEach(function (q, i) { s += k.duoI(q[0], 96 + (i % 2) * 550, 440 + Math.floor(i / 2) * 108, 538, q[1], q[2], { on: q[3], off: 5, now: [q[3] + q[4]], wait: q[4] }); });
    // from the laptop
    s += part('<path class="own" d="M306,300 H384" stroke="#B4553F" stroke-width="4" stroke-linecap="round"/><circle cx="400" cy="300" r="17" fill="#B4553F"/><path d="M393,293 l14,14 m0,-14 l-14,14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>', KP({ on: 5, off: 7, now: [], wait: '@nobody' }));
    s += t.term(400, 432, 784, 170, 'Terminal of Sam', { on: 5, off: 6, now: [], wait: 0 }) + ln(502, '$ curl http://10.96.204.42/1042', { on: 5, off: 6, now: ['5@calls'], wait: 150 }) + ln(538, D.REDT('curl: (28) Connection timed out after 5008 milliseconds'), { on: 5, off: 6, now: ['5@nobody'], wait: '@nobody' });
    // the hotel room
    s += D.box(400, 432, 384, 208, { on: 6, now: ['6@private'], wait: 0 }) + part(tx(592, 474, 'Private address', 26, 'middle', 700) + mo(592, 526, SVC, 34, 'middle', 750) + tx(592, 574, 'Works only', 24, 'middle') + tx(592, 606, 'in its own network', 24, 'middle'), KP({ on: 6, now: [], wait: 0 }));
    s += D.box(800, 432, 384, 208, { on: 6, now: ['6@hotel'], wait: '@number' }, { c: '#FBF7F0', s: '#CDB899' }) + part('<g class="own"><rect x="830" y="452" width="112" height="180" rx="5" fill="#A4754F" stroke="#5D4129" stroke-width="2.400"/><rect x="842" y="520" width="88" height="96" rx="3" fill="none" stroke="#5D4129" stroke-opacity=".6" stroke-width="2"/><rect x="856" y="466" width="60" height="40" rx="6" fill="#F3E3C4" stroke="#5D4129" stroke-width="1.600"/><circle cx="930" cy="545" r="5" fill="#F3E3C4"/></g>' + tx(886, 497, '12', 31, 'middle', 750) + tx(966, 510, 'Room 12', 27, 'start', 700) + tx(966, 550, 'Many hotels', 23) + tx(966, 580, 'have this number', 23), KP({ on: 6, now: [], wait: '@number' }));
    s += t.who({ who: 'cu7' }, 216, 320, 1.9, { on: 7, now: ['7@nora'], wait: 0 }, {}, 'Nora, at home') + part('<path class="own" d="M306,250 H384" stroke="#B4553F" stroke-width="4" stroke-dasharray="9 8"/><circle cx="400" cy="250" r="17" fill="#B4553F"/><path d="M393,243 l14,14 m0,-14 l-14,14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>', KP({ on: 7, now: [], wait: '@outside' })) + D.t(216, 410, 'Outside of this network', 23, { on: 7, wait: '@outside' }, 'middle', D.BAD, 700);
    return { s: s, dy: 0, go: D.each(7, function (n, mv) { var a = n === 4 ? L(4, '@calls', 0) : 0;
      k.along('d2', 'M628,340 H956', mv && n === 4, a + 200, 1100); k.along('d2b', 'M306,300 H380', mv && n === 5, L(5, '@calls', 0) + 300, 700);
      D.go('a2', mv && n === 4, n === 4 && !mv ? [672, 342] : null, n === 4 && mv ? [[L(4, '@comes', 0) - 200, [730, 342], 100], [L(4, '@comes', 0) + 100, [672, 342], 500]] : []); }) };
  };

  S[3] = function () {
    var s = '', WX = 297;
    s += t.who({ who: 'cu7' }, 160, 330, 1.7, { on: 0, now: ['1@noras'] }, {}, 'Nora');
    s += frame({ on: 0, now: [] }) + rack(0, { on: 0, now: ['2@servers'] }, '10.0.1.6', { on: 2, now: ['2@servers'], wait: '@servers' }) + rack(1, { on: 0, now: ['2@servers'] }, '10.0.1.5', { on: 2, now: ['2@servers'], wait: '@servers+150' });
    s += D.app('p3a', 440, 200, 184, 'bookshop', 'shop', { on: 0, now: [] }, { ch: 74 }) + D.app('p3b', 964, 200, 184, 'invoices', 'invoices', { on: 0, now: [] }, { ch: 74 }) + k.svSign(664, 206, 264, 'invoices', { on: 0, now: ['4@service'] }, { z: 28, ip: [SVC, { on: 0 }, 'IP'] });
    s += part('<g class="own"><rect x="' + WX + '" y="104" width="28" height="304" rx="5" fill="' + k.twoTone('#8C99AF') + '"/>' + Array.from({ length: 13 }, function (_, i) { return '<path d="M' + (WX + 1) + ',' + (126 + i * 22) + ' h26" stroke="#5F6F8C" stroke-opacity=".5" stroke-width="1.600"/>'; }).join('') + '</g>', KP({ on: 2, now: [], wait: '@none' }));
    s += k.dot('d3x', '#B4553F') + part(k.xmark(WX - 4, 300), KP({ on: 2, off: 3, now: [], wait: '@nobody' }));
    // the load balancer stands in the wall
    s += part(D.hl(236, 176, 150, 150, 18) + '<rect class="own" x="236" y="176" width="150" height="150" rx="18" fill="#E7F2EE" stroke="#4A8A7C" stroke-width="3" filter="url(#lift)"/>' + k.known('load-balancer', 311, 228, 72) + tx(311, 287, 'Load', 22, 'middle', 700) + tx(311, 313, 'balancer', 22, 'middle', 700), KP({ on: 5, now: ['5@load', '6@takes'], wait: '@starts' }));
    s += part(D.hl(224, 118, 168, 42, 10) + '<rect class="own" x="224" y="118" width="168" height="42" rx="10" fill="#E6EFFD" stroke="#2F74DA" stroke-width="2.400"/>' + mo(308, 147, PUB, 20.5, 'middle', 750, D.BLUE), KP({ on: 5, now: ['5@public'], wait: '@public' }));
    s += k.dot('d3', '#2F74DA') + D.slip('a3', '40 euros', 'ok');
    // below: what the words mean
    s += k.duoI('network', 96, 440, 532, 'Public address: ' + PUB, 'Exists only one time in the world', { on: 1, off: 4, now: ['1@public'], wait: '@public' }, {}, { on: 1, off: 4, wait: '@one' }) + k.duoI('node', 652, 440, 532, '10.0.1.5 and 10.0.1.6', 'Private: nobody outside can call them', { on: 2, off: 4, now: ['2@none'], wait: '@servers' }, {}, { on: 2, off: 4, wait: '@nobody' });
    s += k.duoI('cloud', 96, 550, 1088, 'The cloud: Sam rents these servers there', 'So he asks the cloud for a way in', { on: 3, off: 4, now: ['3@cloud'], wait: '@rents' }, {}, { on: 3, off: 4, wait: '@asks' });
    s += t.ide(96, 440, 1088, 176, 'invoices.yaml: the Service', { on: 4, off: 7, now: ['4@file'], wait: 0 }) + [[1, Y('kind', D.str('Service')), '@service'], [2, '  ' + Y('name', D.str('invoices')), '@service'], [3, '  ' + Y('type', D.str('LoadBalancer')), '@type']].map(function (q, i) { return part('<text class="mono cc" xml:space="preserve" x="126" y="' + (521 + i * 38) + '" style="font-size:24px">' + q[1] + '</text>', { on: 4, off: 7, cls: 'code dark', now: i === 2 ? ['4@type'] : [], wait: q[2] }); }).join('');
    [['service', 'One Service', '@service'], ['load-balancer', 'One load balancer', '@load'], ['network', 'One public address', '@public']].forEach(function (q, i) { s += D.one(96 + i * 368, 460, 352, q[0], q[1], { on: 7, now: ['7' + q[2]], wait: q[2] }, { h: 92, z: 26 }); });
    s += D.t(640, 612, 'A good way for one app', 27, { on: 7, wait: '@good' }, 'middle', D.OK, 700);
    return { s: s, dy: 0, go: D.each(7, function (n, mv) { var a;
      k.along('d3x', 'M206,300 H282', mv && n === 2, n === 2 ? L(2, '@nobody', 0) - 300 : 0, 700);
      a = 100; k.along('d3', 'M206,350 H960', mv && n === 6, a, 1300);
      D.go('a3', mv && n === 6, n === 6 && !mv ? [92, 110] : null, n === 6 && mv ? [[1500, [850, 344], 100], [1700, [92, 110], 800]] : []); }) };
  };

  S[4] = function () {
    k.dir = 'bookshop-shop';
    var s = '', ln = D.ln(96, 640), y = function (i) { return 420 + i * 29; }, ap = [['shop', '@bookshop', 1, 'bookshop'], ['search', '@search', 2, 'search'], ['payments', '@payments', 2, 'payments'], ['help', '@help', 2, 'help']];
    ap.forEach(function (q, i) { var x = 96 + i * 277, o = { on: q[2], off: 3, now: [q[2] + q[1]], wait: q[1] }; s += D.fdoor(x, 116, 257, 262, q[0], '', o, { z: 28 }) + part('<path class="own" d="M' + (x + 128) + ',392 v40 m-9,-10 l9,10 l9,-10" fill="none" stroke="#5F7FB4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', KP(Object.assign({}, o, { now: [] }))) + D.app('p4' + i, x + 28, 452, 200, q[3], q[0], Object.assign({}, o, { now: [] }), { ch: 80 }); });
    s += D.t(420, 250, 'One app, one door', 34, { on: 1, off: 2, wait: '@one' }, 'start', 0, 700) + D.t(420, 294, 'This was fine', 27, { on: 1, off: 2, wait: '@fine' }, 'start', D.OK, 700);
    // the full wall
    D.APPS.forEach(function (q, i) { s += D.fdoor(96 + (i % 7) * 156.3, 104 + Math.floor(i / 7) * 122, 150, 114, q, '203.0.113.' + (11 + i), { on: 3, now: [], wait: L(3, '@fourteen', 0) + 100 + i * 50 }, { z: 21 }); });
    s += t.term(96, 352, 640, 290, 'Terminal of Sam', { on: 3, now: [], wait: '@kubectl' }) + ln(y(0), '$ kubectl get services', { on: 3, now: ['3@kubectl'], wait: '@kubectl' }) + ln(y(1), 'NAME            TYPE           EXTERNAL-IP', { on: 3, wait: '@fourteen' });
    [['shop-door      ', 11], ['search-door    ', 12], ['payments-door  ', 14], ['help-door      ', 18], 0, ['invoices-door  ', 24]].forEach(function (q, i) { s += ln(y(2 + i), q ? q[0] + ' LoadBalancer   ' + D.BLUT('203.0.113.' + q[1]) : '...', { on: 3, now: q ? ['3@addresses'] : [], wait: '@fourteen+300' }); });
    var X = 760, W = 424, bill = function (yy, a, b, o, o2) { return D.box(X, yy, W, 92, o, { r: 12 }) + part(k.known('cost', X + 46, yy + 46, 56) + tx(X + 88, yy + 37, a, 22), KP(Object.assign({}, o, { now: [] }))) + part(tx(X + 88, yy + 72, b, 29, 'start', 750), KP(o2)); };
    s += bill(352, 'Each hour', '2.25 cents', { on: 4, off: 6, now: ['4@door'], wait: '@costs' }, { on: 4, off: 6, wait: '@two' }) + bill(456, 'One door, each month', '16 dollars', { on: 5, off: 6, now: ['5@month'], wait: '@sixteen' }, { on: 5, off: 6, wait: '@sixteen' }) + bill(550, 'Fourteen doors, each month', '230 dollars', { on: 5, off: 6, now: ['5@fourteen'], wait: '@fourteen' }, { on: 5, off: 6, wait: '@two' });
    s += D.t(X + W - 18, 390, 'one large cloud,', 20, { on: 4, off: 6, wait: '@cloud' }, 'end', D.MUT, 600) + D.t(X + W - 18, 424, 'December 2026', 20, { on: 4, off: 6, wait: '@cloud' }, 'end', D.MUT, 600);
    s += t.who('Sam', 872, 552, 2.1, { on: 6, now: ['6@somebody'], wait: '@somebody' }) + part(Array.from({ length: 14 }, function (_, i) { return k.ident.keyArt(1036 + (i % 2) * 88, 374 + Math.floor(i / 2) * 36, .62); }).join(''), KP({ on: 6, now: [], wait: '@look' })) + D.t(1080, 636, '14 doors', 26, { on: 6, wait: '@fourteen' }, 'middle', 0, 700);
    return { s: s, dy: 0 };
  };

  S[5] = function () {
    k.dir = 'bookshop-shop';
    var s = '', CW = 476, RX = 596, RW = 588, ln = D.ln(96, 1088), N = 'invoices<tspan dx="0">.bookshop.example</tspan>', cert = function (st, o, o1, o2) { return D.bigCert(96, 104, CW, 222, 'invoices.bookshop.example', '30 November', st, o, { z: 20, o1: o1, o2: o2 }); };
    s += cert('old', { on: 1, off: '7@yesterday', now: ['1@certificate', '3@certificate'], wait: '@certificate' }, { on: 3, off: '7@yesterday', now: ['3@name'], wait: '@name' }, { on: 3, off: '7@yesterday', now: ['3@last'], wait: '@last' });
    s += part('<text x="254" y="212" style="font-size:24px;font-weight:650;fill:#1F2A44">The identity card</text><text x="254" y="246" style="font-size:24px;font-weight:650;fill:#1F2A44">of this door</text>', KP({ on: 1, off: 3, now: [], wait: '@certificate' }));
    s += cert('bad', { on: 7, now: [], wait: '@yesterday' }, { on: 7, now: [], wait: '@yesterday' }, { on: 7, now: [], wait: '@yesterday' });
    // who shows what: first the certificate, then the messages
    s += D.box(96, 404, 1088, 236, { on: 1, off: 5, now: ['1@door'], wait: '@door' }) + part(k.halo(190, 588, 40, 18) + k.draw('Figure', 190, 588, 1.75, { who: 'cu7' }) + tx(190, 626, 'Nora', 22, 'middle', 650), KP({ on: 1, off: 5, now: [], wait: '@door' })) + D.fdoor(966, 424, 190, 196, 'invoices', '', { on: 1, off: 5, now: [], wait: '@door' }, { z: 25 });
    s += k.num(300, 474, 1, { on: 1, off: 5, wait: '@first' }) + D.t(610, 460, 'The door shows its certificate', 25, { on: 1, off: 5, wait: '@first' }, 'middle') + t.ar('M940,482 H340', [328, 482], { on: 1, off: 5, now: [], wait: '@first' }, '#5F7FB4', { a: 180, w: 4 });
    s += k.num(300, 566, 2, { on: 1, off: 5, wait: '@then' }) + D.t(610, 552, 'Then all messages are encrypted', 25, { on: 1, off: 5, wait: '@then' }, 'middle') + t.ar('M340,574 H928', [940, 574], { on: 1, off: 5, now: [], wait: '@then' }, '#5F7FB4', { w: 4 });
    // clear words go in, signs come out
    s += D.box(RX, 104, RW, 92, { on: 1, off: 4, now: [], wait: '@encrypts' }) + D.t(RX + 24, 138, 'Everybody can read this', 21, { on: 1, off: 4, wait: '@encrypts' }, 'start', D.MUT, 600) + D.t(RX + 24, 176, 'Invoice 1042: 40 euros', 30, { on: 1, off: 4, wait: '@messages' }, 'start', 0, 700);
    s += part(k.ident.keyArt(RX + 312, 242, 1.1) + '<path class="own" d="M' + (RX + 230) + ',208 v66 m-10,-11 l10,11 l10,-11" fill="none" stroke="#5F7FB4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + tx(RX + 396, 250, 'A secret', 24), KP({ on: 2, off: 4, now: ['2@secret'], wait: '@secret' }));
    s += D.box(RX, 288, RW, 92, { on: 2, off: 4, now: ['2@nobody'], wait: '@nobody' }, { c: '#F1F4F9', s: '#8794AE' }) + D.t(RX + 24, 322, 'Nobody on the way can read this', 21, { on: 2, off: 4, wait: '@nobody' }, 'start', D.MUT, 600) + D.m(RX + 24, 361, '9f3b e07c 51ad 8826 c4', 28, { on: 2, off: 4, wait: '@nobody' });
    // the year with its fourteen marks
    var M = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'], cw = RW / 12, day = [.96, 1.6, 2.3, 2.8, 3.5, 4.2, 5.7, 6.1, 6.9, 7.5, 8.4, 9.2, 10.1, 11.5];
    s += D.box(RX, 104, RW, 104, { on: 4, now: ['4@fourteen'], wait: 0 }) + part(M.map(function (q, i) { return tx(RX + cw * (i + .5), 134, q, 20, 'middle', 600, D.MUT) + (i ? '<path class="own" d="M' + (RX + cw * i) + ',148 v48" stroke="#DDE3EE" stroke-width="1.800"/>' : ''); }).join(''), KP({ on: 4, now: [], wait: 0 }));
    day.forEach(function (q, i) { s += part('<circle class="own" cx="' + (RX + cw * q - (i ? 0 : 6)) + '" cy="' + (172) + '" r="11" fill="' + '#4680DB' + '" stroke="#fff" stroke-width="2"/>', KP({ on: 4, now: [], wait: L(4, '@fourteen', 0) + i * 110 })); });
    s += part(k.xmark(RX + cw * day[0] - 6, 172), KP({ on: 7, now: [], wait: '@yesterday' }));
    // the list of the team
    s += D.box(RX, 224, RW, 236, { on: 5, now: ['5@list'], wait: '@list' }) + D.t(RX + 20, 256, 'The list of the team', 23, { on: 5, wait: '@list' }, 'start', 0, 700);
    D.APPS.forEach(function (q, i) { var c = Math.floor(i / 5), x = RX + 10 + c * 190, yy = 268 + (i % 5) * 37; s += i < 13 ? part(tx(x + 26, yy + 26, i + 1, 20, 'end', 600, D.MUT) + tx(x + 36, yy + 26, q, 21) + k.tick(x + 158, yy + 19), KP({ on: 5, now: [], wait: L(5, '@thirteen', 0) + i * 60 })) : part('<rect class="own" x="' + (x - 4) + '" y="' + (yy + 2) + '" width="184" height="34" rx="8" fill="#FBF3DC" stroke="#C99A2E" stroke-width="2.600" stroke-dasharray="7 5"/>' + tx(x + 26, yy + 26, '14', 20, 'end', 600, D.MUT) + tx(x + 38, yy + 26, 'nobody', 21, 'start', 650, D.SAND), KP({ on: 5, now: ['5@nobody'], wait: '@nobody' })); });
    s += k.duoI('document', 96, 356, CW, 'The invoice app came later', 'Nobody added it to the list', { on: 5, off: 7, now: ['5@invoice'], wait: '@invoice' }, {}, { on: 5, off: 7, wait: '@nobody' });
    s += t.term(96, 484, 1088, 156, 'Terminal of Sam', { on: 6, now: [], wait: 0 }) + ln(556, '$ curl https://invoices.bookshop.example/1042', { on: 6, now: ['6@curl'], wait: '@opens' }) + ln(594, 'curl: (60) SSL certificate problem: ' + D.REDT('certificate has expired'), { on: 6, now: ['6@expired'], wait: '@certificate' });
    s += D.one(96, 400, CW, 'document', 'The app itself is healthy', { on: 7, now: ['7@healthy'], wait: '@healthy' }, { i: { c: D.V0 } });
    return { s: s, dy: 0 };
  };
})();
