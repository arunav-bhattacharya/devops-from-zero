/* Steps 2 to 4: the four services and the store, the times that each one writes, and the line in front of a door. The terminal is real (redo/brief/runs/d57/film.log). */
(function () {
  var k = KIT, S = k.S, LG = k.logs, TR = k.tr, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, each = k.each, NAVY = k.NAVY, INK = '#1F2A44', MUT = '#52627F', OK = '#1F5B3E', BAD = '#8E3A26';

  // step 2: one large program opens into four small ones and a store; one click goes along them
  S[2] = function () {
    var s = '', Y = 300, H = 112, RY = 508, JOB = ['Takes the order', '€19.50', 'Seat 3C', 'Takes the money', 'Keeps each order'], AT = [[4, '@ticket', '@takes'], [4, '@price', '@knows'], [5, '@seat', '@finds'], [5, '@payment', '@takes'], [6, '@store', '@keeps']];
    s += t.who('Max', 150, 186, 1.0, { on: 0, now: ['1@max'] }) + k.duo(222, 124, 296, 'Max, developer', 'Works on this shop', { on: 0, now: ['1@works'] }, C.BLUE[1]);
    s += k.duo(560, 124, 624, 'Service', 'A small program with one job, behind the network', { on: 3, now: ['3@service'], wait: '@service' }, '#3F8F5F');
    s += k.duo(280, 444, 720, 'The same word on Kubernetes', 'A Service: one fixed name for some Pods', { on: 3, off: 4, now: ['3@kubernetes'], wait: '@kubernetes' }, C.GREY ? C.GREY[1] : '#8794AE');
    s += part(LG.hl(96, Y, 1088, H, 16) + k.crate(96, Y, 1088, H, 'Train Tickets', { sign: 'tickets', fs: 34, c: '#5E6E8C' }), KP({ on: 1, off: '2@small', now: ['1@train'], wait: '@train' }));
    s += TR.row(Y, H, function (i) { return i < 4 ? { on: 2, now: [AT[i][0] + AT[i][1], '7@asks'].slice(0, i === 0 ? 2 : 2), wait: L(2, '@small', 0) + 240 + i * 130 } : { on: 6, now: ['6@store', '7@store'], wait: '@store' }; });
    AT.forEach(function (a, i) { s += part(LG.tx(TR.X(i), Y + H + 42, JOB[i], 24, INK, 650, 'middle'), KP({ on: a[0], now: [], wait: a[2] })); });
    [['container', 'Runs alone', '@alone'], ['role', 'Has one job', '@job'], ['network', 'Answers over the network', '@network']].forEach(function (q, i) { s += TR.fact(q[0], [96, 424, 752][i], 566, [306, 306, 432][i], q[1], { on: 2, off: 7, now: ['2' + q[2]], wait: q[2] }); });
    s += TR.rail(RY + 30, Y + H + 62, { on: 7, now: [], wait: 0 }) + t.tag('One click = one request', 640, 612, { on: 7, now: ['7@request'], wait: '@request' }) + TR.req('r2', 'order 4902', { on: 7, wait: '@click' });
    return { s: '<g id="g2">' + s + '</g>', dy: 0, go: each(7, function (n, mv) { var a = L(7, '@asks', 0), z = L(7, '@writes', 0); TR.ride('r2', RY + 30, mv && n === 7, 0, [[a, 1], [a + 420, 0], [a + 840, 2], [a + 1260, 0], [a + 1680, 3], [a + 2100, 0], [Math.max(z, a + 2520), 4, 600]]); }) };
  };

  // step 3: the log of each service, and the store's own count
  S[3] = function () {
    k.dir = 'tracing';
    var s = '', y = function (i) { return 172 + i * 34; }, RED = '#F4A79A', GRN = '#8FE0B0', J = function (e, ms, c) { return '{"level": "INFO", "event": "' + e + '", "order": "4902", "ms": <tspan fill="' + c + '" font-weight="700">' + ms + '</tspan>}'; };
    s += t.term(96, 104, 1088, 338, 'Terminal', { on: 0, now: [] }) + t.cmd(108, y(0), 1064, '$ docker compose logs --no-log-prefix | grep \'"4902"\'', { on: 1, now: ['1@looks'], wait: '@log' });
    [['ticket sold', '7887.6', RED, 2, '@ticket', '@eight'], ['price found', '0.3', GRN, 3, '@price', '@price'], ['seat found', '0.3', GRN, 3, '@seat', '@seat'], ['payment taken', '45.5', GRN, 4, '@payment', '@forty']].forEach(function (q, i) { s += t.cmd(108, y(1 + i), 1064, J(q[0], q[1], q[2]), { on: 1, now: [q[3] + q[5]], wait: L(1, '@forty', 0) + i * 130 }, 0); });
    s += t.cmd(108, y(5), 1064, '$ docker compose exec store redis-cli info commandstats \\', { on: 5, now: ['5@counts'], wait: '@store' }) + t.cmd(108, y(6), 1064, '    | grep cmdstat_set:', { on: 5, now: ['5@counts'], wait: '@store' });
    s += t.cmd(108, y(7), 1064, 'cmdstat_set:calls=460012,usec=194288,<tspan fill="' + GRN + '" font-weight="700">usec_per_call=0.42</tspan>,...', { on: 5, now: ['5@write'], wait: '@write' });
    // the sum
    s += TR.sheet(96, 458, 1088, 188, { on: 2, now: [], wait: 0 });
    var X = [116, 330, 526, 760], W = [198, 180, 218, 220], cell = function (i, n, v, o) { return part(LG.hl(X[i], 472, W[i], 52, 13) + '<g class="own"><rect x="' + X[i] + '" y="472" width="' + W[i] + '" height="52" rx="11" fill="#E3F2E9" stroke="#3F8F5F" stroke-width="1.800"/></g>' + LG.tx(X[i] + 14, 505, n, 22, INK, 560) + LG.tx(X[i] + W[i] - 14, 505, v, 22, OK, 700, 'end'), KP(o)); };
    s += cell(0, 'price', '0.3 ms', { on: 3, now: [], wait: '@price' }) + cell(1, 'seat', '0.3 ms', { on: 3, now: [], wait: '@seat' }) + cell(2, 'payment', '45.5 ms', { on: 4, now: [], wait: '@payment' }) + cell(3, 'store', '0.0004 ms', { on: 5, now: [], wait: '@millionth' });
    s += part(LG.tx(1074, 506, '= 46 ms', 28, OK, 700, 'middle'), KP({ on: 6, now: ['6@forty'], wait: '@forty' }));
    s += part(LG.tx(116, 560, 'Ivo waits', 23, INK, 650) + '<g class="own"><rect x="116" y="572" width="1048" height="54" rx="10" fill="#EBC3B7" stroke="#C4573F" stroke-width="1.800"/></g>', KP({ on: 2, now: ['6@ivo'], wait: '@eight' })) + part(LG.tx(1150, 607, '7,888 ms', 24, BAD, 700, 'end'), KP({ on: 2, now: [], wait: '@eight' }));
    s += part('<g class="own"><path d="M116,582 a10,10 0 0 1 10,-10 h1 v54 h-1 a10,10 0 0 1 -10,-10 Z" fill="#2F7D55"/></g>', KP({ on: 6, now: [], wait: '@four' }));
    s += part(LG.tx(232, 560, 'the four parts: 46 ms, the small green piece', 22, OK, 650), KP({ on: 6, now: [], wait: '@four' }));
    s += part(LG.tx(600, 607, 'In no log', 26, BAD, 700, 'middle'), KP({ on: 7, now: [], wait: '@missing' })) + TR.ask(516, 599, { on: 7, wait: '@missing' });
    return { s: s, dy: 0 };
  };

  // step 4: a service with a line in front of its door. The clock inside does not run while the request waits
  S[4] = function () {
    var s = '', SX = 760, SY = 112, SH = 252, CY = 262, i;
    s += part(LG.hl(SX, SY, 424, SH, 18) + '<g class="own"><rect x="' + SX + '" y="' + SY + '" width="424" height="' + SH + '" rx="14" fill="#EAF1FB" stroke="#2F6FD8" stroke-width="3"/><rect x="' + (SX - 9) + '" y="' + (CY - 46) + '" width="20" height="100" rx="6" fill="#fff" stroke="#2F6FD8" stroke-width="3"/><path d="M' + (SX + 20) + ',' + (SY + SH - 16) + ' H1168" stroke="#A9BEE0" stroke-width="5" stroke-linecap="round"/></g>' + k.known('container', SX + 42, SY + 34, 40) + LG.tx(SX + 72, SY + 43, 'One service', 25, INK, 650), KP({ on: 1, now: ['1@service', '3@service', '4@service'], wait: '@service' }));
    s += part(LG.tx(SX - 26, CY - 62, 'Door', 22, MUT, 600, 'end'), KP({ on: 1, now: [], wait: '@door' }));
    // the line: the floor, two cards that work and wait
    s += part('<g class="own"><path d="M110,' + (CY + 66) + ' H740" stroke="#C6D3E8" stroke-width="7" stroke-linecap="round"/></g>', KP({ on: 1, now: [], wait: '@line' }));
    [0, 1].forEach(function (j) { s += part('<g class="own"><rect x="' + (580 - j * 170) + '" y="' + (CY - 26) + '" width="150" height="60" rx="13" fill="#E4E9F2" stroke="#A9B6CC" stroke-width="2"/></g>' + LG.tx(655 - j * 170, CY + 12, 'request', 22, MUT, 600, 'middle'), KP({ on: 1, off: 3, now: [], wait: '@line' })); });
    s += part('<g class="own"><rect x="850" y="' + (CY - 26) + '" width="150" height="60" rx="13" fill="#E4E9F2" stroke="#A9B6CC" stroke-width="2"/></g>' + LG.tx(925, CY + 12, 'busy', 22, MUT, 600, 'middle'), KP({ on: 2, off: 3, now: ['2@busy'], wait: '@busy' }));
    s += part('<g id="c4"><g class="own"><rect x="-82" y="-32" width="164" height="64" rx="14" fill="' + k.twoTone('#1F3A78') + '" stroke="#fff" stroke-width="2.600"/><text x="0" y="8" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#fff">request</text></g></g>', { cls: 'keep', on: 2, wait: '@arrives' });
    // the two clocks
    s += TR.clock('ka', 160, 168, 44, 6, { on: 2, now: ['2@waits'], wait: '@waits' }, 1 / 12, '#B4553F') + part(LG.tx(222, 158, 'Time in the line', 22, MUT, 600), KP({ on: 2, now: [], wait: '@waits' })) + k.roll('kr', 222, 200, ['0 s', '1 s', '2 s', '3 s', '4 s', '5 s'], 34, { on: 2, now: [], wait: '@waits' }, { a: 'start', c: '#A03E28' });
    s += TR.clock('kb', 1096, 188, 44, 2, { on: 1, now: ['3@clock'], wait: '@service' }, 1 / 12, '#2F7D55') + k.roll('ks', 1096, 268, ['0 s', '1 s'], 34, { on: 1, now: [], wait: '@service' }, { a: 'middle', c: OK });
    // the two answers
    var bx = 360, u = 118;
    s += TR.sheet(96, 388, 1088, 134, { on: 4, now: [], wait: 0 }) + part(LG.tx(116, 428, 'The service says', 23, INK, 600), KP({ on: 4, now: [], wait: 0 })) + TR.bar('b4a', bx + 5 * u, 404, u, 36, '#3F8F5F', { on: 4, now: ['4@one'], wait: '@one' }, { 'in': '1 s', z: 23 });
    s += part(LG.tx(116, 490, 'The customer waits', 23, INK, 600), KP({ on: 4, now: [], wait: '@customer' })) + TR.bar('b4b', bx, 466, 5 * u - 3, 36, '#B4553F', { on: 4, now: ['4@six', '5@wait'], wait: '@customer' }, { 'in': '5 s in the line', z: 23 }) + TR.bar('b4c', bx + 5 * u, 466, u, 36, '#3F8F5F', { on: 4, now: ['4@six'], wait: '@customer' }, { 'in': '1 s', z: 23, out: '' });
    s += part(LG.tx(1168, 490, '6 s', 27, BAD, 700, 'end'), KP({ on: 4, now: [], wait: '@six' })) + part(LG.tx(1168, 428, 'Example', 21, MUT, 560, 'end'), KP({ on: 4, now: [], wait: 0 }));
    // the five programs with a place for a line between them
    s += '<g>' + TR.row(552, 80, function (i) { return { on: 6, now: ['6@five'], wait: L(6, '@five', 0) + i * 90 }; }) + '</g>';
    for (i = 0; i < 4; i++) s += TR.ask(TR.X(i) + 111.5, 592, { on: 6, wait: L(6, '@places', 0) + i * 120 });
    return { s: '<g id="g4">' + s + '</g>', dy: 0, go: each(6, function (n, mv) {
      k.lift('g4', mv, n, 4, [0, 100]);
      var IN = [190, CY + 4], ST = [310, CY + 4], INS = [925, CY + 4], w = L(2, '@waits', 0), a = L(3, '@starts', 0), z = L(3, '@later', 0);
      if (n < 2) k.fly('c4', false, [[0, IN, 1]]); else if (n === 2) { var q = L(2, '@arrives', 0); k.fly('c4', mv, mv ? [[0, IN, 1], [q, IN, 1, 'cubic-bezier(.45,0,.2,1)'], [q + 700, ST, 1]] : [[0, ST, 1]]); } else if (n === 3) k.fly('c4', mv, mv ? [[0, ST, 1], [a - 300, ST, 1, 'cubic-bezier(.45,0,.2,1)'], [a + 300, INS, 1]] : [[0, INS, 1]]); else k.fly('c4', false, [[0, INS, 1]]);
      var K = [1, 2, 3, 4, 5].map(function (j) { return [w + j * 330, j]; }); ['ka', 'kr'].forEach(function (id) { k.rollTo(id, 6, mv && n === 2, n < 2 ? 0 : n === 2 && mv ? 0 : 5, n === 2 && mv ? K : []); });
      ['kb', 'ks'].forEach(function (id) { k.rollTo(id, 2, mv && n === 3, n < 3 ? 0 : n === 3 && mv ? 0 : 1, n === 3 && mv ? [[z, 1]] : []); });
      TR.grow('b4b', 5 * u, mv && n === 4, L(4, '@customer', 0) + 100, 600); TR.grow('b4a', u, false); TR.grow('b4c', u, false); }) };
  };
})();
