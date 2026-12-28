/* Steps 6 to 8: the ticket office, the picture that the shop has later */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, tx = k.tx, T = k.t7, C = T.C, O = T.O, INK = '#1F2A44', RX = 700, RW = 484, MID = RX + RW / 2;
  var ids = function (p, n) { for (var a = [], i = 0; i < n; i++) a.push(p + i); return a; };
  var q20 = function (R, j) { return [R.x + 28 + (j % 10) * 56, R.qy + 66 + Math.floor(j / 10) * 66]; };

  S[6] = function () {
    var s = '', pl = {}, R = T.row('r6', 96, 104, 1, 'office', { on: 1, wait: '@ticket' }, { win: { on: 1, now: ['2@windows', '5@windows'], wait: '@ticket' } }); s += R.s; T.clerks(pl, 'r6', 'w');
    var G = ids('a6', 4), H = ids('b6', 4), J = ids('d6', 8), dn = function (i) { return [R.cx[i], 520]; };
    s += T.men(G.concat(H, J), 72, C.G, { on: 1 });
    G.forEach(function (id, i) { pl[id] = { start: null, 2: [['@guest+' + i * 90, [R.cx[i], 470]], ['@guest+' + (i * 90 + 200), [R.cx[i], R.gy], 420]], 3: [['@one+1300', dn(i), 500]], 4: [['@change', null]] }; });
    H.forEach(function (id, i) { pl[id] = { start: null, 3: [['@ten', [R.cx[i], R.gy]]], 4: [['@change', null]], 5: [['@two', [R.cx[i], R.gy]]] }; });
    J.forEach(function (id, i) { var c = R.cx[i % 4]; pl[id] = { start: null, 4: [['@guest+' + (i > 3 ? 1000 : 0), [c, R.gy]], ['@eight+' + (i > 3 ? 700 : 0), [c - 32 + (i > 3 ? 64 : 0), 520], 400]], 5: [['@two', null]] }; });
    s += part('<path class="own" d="M96,450 H656" stroke="#C3D1E8" stroke-width="2.400" stroke-dasharray="3 9" stroke-linecap="round"/>' + tx(96, 616, 'They have a ticket', 25, 'start', 700, C.OKT), O({ on: 3, off: 5, wait: '@ticket' })) + T.tx(656, 618, '4', 40, { on: 3, off: 4, wait: '@ticket' }, 'end', C.OKT, 750) + T.tx(656, 618, '8', 40, { on: 4, off: 5, wait: '@eight' }, 'end', C.OKT, 750);
    s += T.field(RX, 104, RW, 196, { on: 2, now: ['2@minute', '4@half', '5@long'], wait: '@needs' }) + T.clock('c6', RX + 106, 202, 76, { on: 2, wait: '@needs' }) + T.tx(RX + 214, 176, 'Each guest needs', 25, { on: 2, wait: '@needs' }) + T.tx(RX + 214, 226, '1 minute', 40, { on: 2, off: '4@half', wait: '@one' }, 'start', INK, 750) + T.tx(RX + 214, 226, '30 seconds', 40, { on: 4, off: 5, wait: '@half' }, 'start', C.BLUE, 750) + T.tx(RX + 214, 226, '1 minute', 40, { on: 5, wait: 0 }, 'start', INK, 750);
    s += T.field(RX, 322, RW, 148, { on: 3, now: ['3@four', '4@eight'], wait: '@one' }) + T.tx(MID, 366, 'In one minute', 25, { on: 3, wait: '@one' }, 'middle') + T.tx(MID, 434, '4 guests', 52, { on: 3, off: '4@change', wait: '@four' }, 'middle', INK, 750) + T.tx(MID, 434, '8 guests', 52, { on: 4, off: 5, wait: '@eight' }, 'middle', C.BLUE, 750) + T.tx(MID, 434, '4 guests', 52, { on: 5, wait: 0 }, 'middle', INK, 750);
    s += T.field(RX, 492, RW, 148, { on: 3, off: '4@change', now: ['3@forty'], wait: '@ten' }) + T.tx(MID, 536, 'In ten minutes', 25, { on: 3, off: '4@change', wait: '@ten' }, 'middle') + T.tx(MID, 604, '40 guests', 52, { on: 3, off: '4@change', wait: '@forty' }, 'middle', INK, 750);
    s += T.field(RX, 492, RW, 148, { on: 4, off: 5, wait: '@change' }, { c: '#E3ECFA', s: C.BLUE }) + T.tx(MID, 550, 'One number is different:', 26, { on: 4, off: 5, wait: '@change' }, 'middle') + T.tx(MID, 594, 'half the time', 32, { on: 4, off: 5, wait: '@half' }, 'middle', C.BLUE, 750);
    s += k.num(120, 508, 1, { on: 5, wait: '@many' }) + T.tx(148, 518, 'How many windows', 29, { on: 5, wait: '@many' }, 'start', INK, 700) + k.num(120, 578, 2, { on: 5, wait: '@long' }) + T.tx(148, 588, 'How long each guest keeps one', 29, { on: 5, wait: '@long' }, 'start', INK, 700);
    s += T.tx(MID, 560, 'Two numbers', 34, { on: 5, wait: '@two' }, 'middle', INK, 750) + T.tx(MID, 602, 'tell you all of this', 26, { on: 5, wait: '@two' }, 'middle');
    pl.c6 = { spin: 1, start: 0, 3: [['@one', 1, 1300]], 4: [['@half', 1.5, 800]], 5: [['@two', 2, 300]] };
    return { s: s, dy: 0, go: T.play(5, pl) };
  };

  S[7] = function () {
    var s = '', pl = {}, R = T.row('r7', 96, 104, 1, 'office', { on: 0, now: ['5@clerks'] }), i, A = ids('a7', 3), B = ids('b7', 6), D = ids('q7', 18); s += R.s; T.clerks(pl, 'r7', 'w');
    var lab = R.qy + 26;
    s += T.men(A.concat(B), 72, C.G, { on: 1 }) + T.men(['b74x', 'b75x'].concat(D), 54, '#C06A54', { on: 1 });
    A.forEach(function (id, i) { pl[id] = { start: null, 1: [['@three', [R.cx[i], 500]], ['@find', [R.cx[i], R.gy], 600]], 2: [['@then', null]] }; });
    B.forEach(function (id, i) { pl[id] = { start: null, 2: [['@six', [R.x + 47 + i * 93, 500]]].concat(i < 4 ? [['@four', [R.cx[i], R.gy], 600]] : [['@two', null]]) }; });
    pl.b74x = { start: null, 2: [['@two+60', q20(R, 0)]] }; pl.b75x = { start: null, 2: [['@two+60', q20(R, 1)]] };
    D.forEach(function (id, i) { pl[id] = { start: null, 3: [[i < 2 ? '@two+' + i * 120 : '@ten+' + (i - 2) * 70, q20(R, i + 2)]] }; });
    s += T.tx(96, lab, 'The queue', 25, { on: 2, wait: '@queue' }, 'start', INK, 700) + k.ring(q20(R, 19)[0] - 20, q20(R, 19)[1] - 26, 40, 54, 9, { on: 4, wait: '@last' }) + T.tx(q20(R, 19)[0] + 24, 626, 'The last one', 24, { on: 4, off: 6, wait: '@last' }, 'end', C.BLUE, 700);
    s += T.tx(656, lab, 'Nobody waits', 25, { on: 1, off: '2@six', wait: '@nobody' }, 'end', C.OKT, 700);
    // the table
    s += T.field(RX, 104, RW, 244, { on: 2, now: ['2@left', '3@twenty'], wait: '@left' }) + part(tx(RX + 34, 146, '6 come, 4 go', 25, 'start', 700) + tx(RX + RW - 34, 146, 'In the queue', 25, 'end', 700) + '<path d="M' + (RX + 20) + ',164 H' + (RX + RW - 20) + '" stroke="#C3D1E8" stroke-width="2"/>', O({ on: 2, wait: '@left' }));
    [['After 1 minute', '2', 2, '@left'], ['After 2 minutes', '4', 3, '@two'], ['After 10 minutes', '20', 3, '@twenty']].forEach(function (q, i) { var y = 210 + i * 56; s += T.tx(RX + 34, y, q[0], 26, { on: q[2], wait: i === 2 ? '@ten' : q[3] }) + T.tx(RX + RW - 34, y + 3, q[1], 36, { on: q[2], wait: q[3] }, 'end', C.BADT, 750); });
    s += T.field(RX, 104, RW, 244, { on: 1, off: '2@left', now: ['1@three'], wait: '@three' }) + T.tx(MID, 200, '3 come', 48, { on: 1, off: '2@six', wait: '@three' }, 'middle', INK, 750) + T.tx(MID, 200, '6 come', 48, { on: 2, off: '2@left', wait: '@six' }, 'middle', INK, 750) + T.tx(MID, 268, '4 can go', 48, { on: 1, off: '2@left', wait: '@free' }, 'middle', INK, 750) + T.tx(MID, 312, 'in each minute', 25, { on: 1, off: '2@left', wait: '@minute' }, 'middle');
    s += T.field(RX, 368, RW, 100, { on: 4, now: ['4@five'], wait: '@twenty' }) + T.sum(MID, 434, [['20', { on: 4, wait: '@twenty' }], [':', { on: 4, wait: '@four' }], ['4', { on: 4, wait: '@four' }], ['=', { on: 4, wait: '@five' }], ['5 minutes', { on: 4, wait: '@five' }, C.BADT]], 44);
    s += T.field(RX, 488, RW, 152, { on: 5, now: ['5@only'], wait: '@clerks' }); [['At the window', '1 min', 60, '@one', C.OK], ['In the queue', '5 min', 300, '@queue', C.BAD]].forEach(function (q, i) { var y = 508 + i * 64; s += T.tx(RX + 24, y + 18, q[0], 22, { on: 5, wait: q[3] }) + part('<rect class="own" x="' + (RX + 24) + '" y="' + (y + 28) + '" width="' + q[2] + '" height="22" rx="6" fill="' + q[4] + '"/>' + tx(RX + 36 + q[2], y + 48, q[1], 25, 'start', 700), O({ on: 5, wait: q[3] })); });
    s += T.one(96, 606, 268, 'Up to 4: no wait', { on: 6, wait: '@nobody' }, 'ok', { h: 42, z: 23 }) + T.one(380, 606, 276, 'Above 4: it grows', { on: 6, wait: '@grows' }, 'bad', { h: 42, z: 23 });
    return { s: s, dy: 0, go: T.play(6, pl) };
  };

  S[8] = function () {
    var s = '', pl = {}, R = T.row('r8', 96, 104, 1, 'office', { on: 0, now: ['1@clerk', '4@nobody'] }), i, bx = RX + 24, bw = RW - 48, p = function (v) { return bw * v / 60; }; s += R.s;
    T.clerks(pl, 'r8', 'w', { 2: [['@phone', 'p']], 3: [['@writes', 'w']], 4: [['@most', 'p']] });
    s += R.cx.map(function (c, i) { return part('<g class="own">' + T.man(c, R.gy, 72, C.G) + '</g>', O({ on: 0, now: [] })); }).join(''); for (i = 0; i < 20; i++) { var q = q20(R, i); s += part('<g class="own">' + T.man(q[0], q[1], 54, '#C06A54') + '</g>', O({ on: 0 })); }
    s += T.tx(96, R.qy + 26, 'The queue: 20', 25, { on: 0 }, 'start', INK, 700);
    R.cx.forEach(function (c, i) { s += part('<rect class="own" x="' + (c - 62) + '" y="150" width="124" height="' + (R.gy + 42 - 150) + '" rx="12" fill="none" stroke="' + C.BAD + '" stroke-width="5"/>', O({ on: 5, wait: L(5, '@keeps', 0) + i * 120 })); });
    s += T.hall(RX, 104, RW, { on: 2, now: ['2@hall'], wait: '@hall' }, { name: 'The hall', sub: 'It makes the code for the door', h: 76 }) + T.link('M664,142 H' + (RX - 8), { on: 2, wait: '@phone' });
    s += T.field(RX, 200, RW, 236, { on: 1, now: ['4@most'], wait: '@one' }) + T.tx(bx, 240, 'One of these minutes', 25, { on: 1, wait: '@minutes' }, 'start', INK, 700);
    s += part('<rect class="own" x="' + bx + '" y="258" width="' + bw + '" height="50" rx="8" fill="#F1F4F9" stroke="#A9B6CB" stroke-width="2"/>', O({ on: 1, wait: '@minutes' }));
    [[0, 5, C.BLUE, 1, '@seat', 'Writes the seat', '5 s'], [5, 50, '#C9B7C6', 2, '@waits', 'Waits on the phone', '50 s'], [55, 5, C.BLUE, 3, '@code', 'Writes the code', '5 s']].forEach(function (q, i) { var y = 342 + i * 34; s += part('<rect class="own" x="' + (bx + p(q[0]) + 1) + '" y="260" width="' + (p(q[1]) - 2) + '" height="46" rx="6" fill="' + q[2] + '"/><rect class="own" x="' + bx + '" y="' + (y - 18) + '" width="22" height="22" rx="6" fill="' + q[2] + '"/>' + tx(bx + 36, y, q[5], 24, 'start', 650), O({ on: q[3], wait: q[4] })) + T.tx(bx + bw, y, q[6], 25, { on: q[3], wait: i === 1 ? '@fifty' : '@five' }, 'end', INK, 750); });
    s += T.field(RX, 456, RW, 184, { on: 4, now: ['4@waits', '6@busy'], wait: '@most' }) + T.dial('d8', RX + 120, 580, 88, { on: 4, wait: '@most' }) + T.tx(RX + 120, 622, 'Work', 25, { on: 4, wait: '@most' }, 'middle', INK, 700);
    s += T.tx(RX + 236, 530, 'She works for', 25, { on: 4, off: 6, wait: '@waits' }) + T.tx(RX + 236, 568, '10 of 60 seconds', 28, { on: 4, off: 6, wait: '@waits' }, 'start', INK, 750) + T.tx(RX + 236, 530, 'All windows full,', 28, { on: 6, wait: '@full' }, 'start', C.BADT, 750) + T.tx(RX + 236, 570, 'nobody busy', 28, { on: 6, wait: '@no' }, 'start', C.OKT, 750);
    pl.d8 = { turn: 1, start: .9, 4: [['@waits', 10 / 60, 900]] };
    return { s: s, dy: 0, go: T.play(6, pl) };
  };
})();
