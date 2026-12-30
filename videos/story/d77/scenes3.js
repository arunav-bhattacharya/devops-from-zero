/* Steps 9 to 14: the copy on the laptop, the way of one guest, k6, polite guests and guests who come at a rate */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, tx = k.tx, T = k.t7, C = T.C, O = T.O, D = k.tokd, INK = '#1F2A44', DIR = 'ticketline-load';
  var ids = function (p, n) { for (var a = [], i = 0; i < n; i++) a.push(p + i); return a; };
  // the three containers: the database above the shop, the hall at the right of it
  var trio = function (o) { return T.crate(300, 108, 330, 88, 'Database', 'postgres', C.DB, o.db) + T.crate(300, 300, 330, 100, 'Shop', 'tl-ticket', C.SHOP, o.shop) + T.crate(850, 300, 334, 100, 'The hall', 'hall77', C.HALL, o.hall, { sub: 'A stand-in' }); };
  var L1 = [465, 200, 296], L2 = [634, 846, 350];

  S[9] = function () {
    k.dir = DIR; var s = '', i, w = 97, X = function (i) { return 96 + i * 110.2; }, ph = function (x, y) { return T.many(x, y, 3, 6, 26, 32, 31, C.G, { on: 2, off: 4, wait: '@guests' }); };
    s += T.crate(400, 230, 480, 200, 'The live shop', 'live77', '#7E8596', { on: 1, off: 2, now: ['1@live'], wait: '@shop' }, { fs: 32 }) + T.many(440, 470, 10, 20, 40, 52, 48, C.G, { on: 1, off: 2, wait: '@real' }) + T.tx(640, 612, 'Real guests buy here: no test', 27, { on: 1, off: 2, wait: '@guests' }, 'middle', C.BADT, 700);
    s += T.tx(640, 146, '333 guests in each second', 36, { on: 2, off: 4, wait: '@ten' }, 'middle', INK, 750);
    for (i = 0; i < 10; i++) { var o = { on: 2, off: 4, now: [], wait: L(2, '@ten', 0) + i * 70 }; s += t.ar('M640,164 L' + (X(i) + w / 2) + ',224', [X(i) + w / 2, 234], { on: 2, off: 4, now: [], wait: '@takes' }, '#A9B6CB', { a: 90 }) + part(k.crate(X(i), 240, w, 76, '', { c: i === 9 ? C.SHOP : '#7E8596' }) + k.known('tl-ticket', X(i) + w / 2, 278, 44), O(o)) + T.tx(X(i) + w / 2, 350, '33', 26, { on: 2, off: 4, wait: '@tenth' }, 'middle', INK, 700); }
    s += t.laptop(452, 398, 376, { on: 3, off: 4, now: [], wait: '@builds' }, '<g id="cp9">' + k.crate(502, 424, 276, 88, 'One copy', { c: C.SHOP, sign: 'tl-ticket', fs: 25 }) + '</g>' + '<g class="own">' + tx(640, 566, '33 in each second', 28, 'middle', 750, C.BLUE) + '</g>');
    s += trio({ db: { on: 5, now: ['5@database'], wait: '@database' }, shop: { on: 4, now: ['4@shop'], wait: '@first' }, hall: { on: 6, now: ['6@third'], wait: '@third' } });
    s += T.tx(650, 144, 'Keeps all tickets', 26, { on: 5, wait: '@keeps' }, 'start', INK, 700) + T.tx(650, 178, 'Postgres', 24, { on: 5, wait: '@postgres' }, 'start', C.MUT) + T.tx(1017, 280, 'Makes the codes for the door', 23, { on: 6, wait: '@makes' }, 'middle');
    s += T.tx(280, 344, 'A container:', 24, { on: 4, wait: '@packed' }, 'end', INK, 700) + T.tx(280, 376, 'a packed program', 21, { on: 4, wait: '@packed' }, 'end');
    s += T.term(96, 440, 1088, 4, { on: 4, now: [], wait: 0 }) + t.typ('ty9', 108, T.ty(440, 0), 1064, '$ docker compose up -d --build --wait', { on: 4, now: [], wait: 0 }, 200, 44);
    ['db', 'hall', 'shop'].forEach(function (q, i) { s += t.cmd(108, T.ty(440, i + 1), 1064, ' Container ticketline-load-' + q + '-1 ' + T.G('Healthy'), { on: 4, now: [], wait: L(4, '@packed', 0) + i * 200 }); });
    return k.typed({ s: s, dy: 0, go: T.play(6, {}) }, 6);
  };

  S[10] = function () {
    k.dir = DIR; var s = '', y0 = 446, bx = 126, bw = 1028, a = 26, p = { start: null }, pl = { sl10: p };
    s += trio({ db: { on: 0, now: ['3@database', '5@database'] }, shop: { on: 0, now: ['3@shop'] }, hall: { on: 0, now: ['4@hall'] } });
    s += part('<g class="own">' + T.man(146, 350, 92, C.G) + '</g>', O({ on: 1, wait: '@guest' })) + t.ar('M186,350 H284', [296, 350], { on: 1, now: [], wait: '@sends' }) + t.ar('M465,296 V212', [465, 200], { on: 3, now: [], wait: '@free' }, C.DB, { a: -90 }) + T.link('M634,350 H846', { on: 4, wait: '@asked' });
    s += T.term(96, y0, 1088, 2, { on: 1, off: 3, now: [], wait: 0 }) + t.cmd(108, T.ty(y0, 0), 1064, '$ curl -d 4711 localhost:8000/swap', { on: 1, off: 3, now: ['1@number'], wait: '@curl' }) + t.cmd(108, T.ty(y0, 1), 1064, 'ticket 4711: hall, seat 1, code H00001', { on: 2, off: 3, now: ['2@seat'], wait: '@answer' });
    // the row in the database
    s += part('<rect class="sheet" x="680" y="108" width="504" height="88" rx="12"/><path d="M700,152 H1164" stroke="#C3D1E8" stroke-width="2"/>' + ['Ticket', 'Place', 'Seat', 'Code'].map(function (q, i) { return tx([704, 824, 934, 1030][i], 140, q, 21, 'start', 600, C.MUT); }).join('') + tx(704, 183, '4711', 24, 'start', 700), O({ on: 3, wait: '@three' }));
    s += T.tx(824, 183, 'hall', 24, { on: 3, wait: '@seat' }, 'start', INK, 700) + T.tx(934, 183, '1', 24, { on: 3, wait: '@seat' }, 'start', INK, 700) + T.tx(1030, 183, 'H00001', 24, { on: 5, wait: '@code' }, 'start', C.OKT, 750) + T.tx(740, 334, '0.2 seconds', 25, { on: 4, wait: '@tenths' }, 'middle', C.HALL, 750);
    // the bar of one guest
    s += T.field(96, y0, 1088, 194, { on: 3, now: ['6@guest'], wait: '@three' }) + T.tx(bx, y0 + 40, 'The time of one guest', 25, { on: 3, wait: '@three' }, 'start', INK, 700) + part('<rect class="own" x="' + bx + '" y="' + (y0 + 60) + '" width="' + bw + '" height="54" rx="9" fill="#F1F4F9" stroke="#A9B6CB" stroke-width="2"/>', O({ on: 3, wait: '@three' }));
    [[0, a, C.BLUE, 3, '@wrote'], [a, bw - 2 * a, '#C9B7C6', 4, '@asked'], [bw - a, a, C.BLUE, 5, '@wrote']].forEach(function (q) { s += part('<rect class="own" x="' + (bx + q[0] + 1) + '" y="' + (y0 + 62) + '" width="' + (q[1] - 2) + '" height="50" rx="6" fill="' + q[2] + '"/>', O({ on: q[3], wait: q[4] })); });
    s += T.tx(bx, y0 + 148, 'The seat', 24, { on: 3, wait: '@wrote' }, 'start', C.BLUE, 700) + T.tx(640, y0 + 96, 'Waits for the hall', 25, { on: 4, wait: '@needs' }, 'middle', INK, 700) + T.tx(bx + bw, y0 + 148, 'The code', 24, { on: 5, wait: '@code' }, 'end', C.BLUE, 700) + T.tx(640, y0 + 158, 'A little more than 0.2 seconds', 30, { on: 6, wait: '@little' }, 'middle', INK, 750);
    s += T.slip('sl10', { on: 1 }, 1.25);
    p[1] = [['@sends', [170, 316]], ['@sends+100', [320, 316], 700], ['@sends+1000', null]]; p[3] = [['@took', [500, 290]], ['@took+80', [500, 206], 500], ['@wrote', null]]; p[4] = [['@asked', [640, 322]], ['@asked+60', [840, 322], 500], ['@needs+600', null]]; p[5] = [['@end', [840, 322]], ['@end+80', [640, 322], 400], ['@wrote', [500, 290], 300], ['@code', [500, 206], 400], ['@code+500', null]];
    return { s: s, dy: 0, go: T.play(6, pl) };
  };

  var K = D.k, ST = D.s, N = D.n;
  S[11] = function () {
    k.dir = DIR; var s = '', X = 96, w = 776, RX = 896, rw = 288, y0 = 466;
    s += T.crate(RX, 104, rw, 92, 'Shop', 'tl-ticket', C.SHOP, { on: 0 }) + t.ar('M1040,276 V210', [1040, 200], { on: 1, now: [], wait: '@plays' }, C.K6, { a: -90 }) + T.crate(RX, 280, rw, 92, 'k6', 'k6', C.K6, { on: 1, now: ['1@k6'], wait: '@k6' });
    s += part('<g transform="translate(300 270)">' + k.known('k6', 0, 0, 170) + '</g>', O({ on: 1, off: 3, wait: '@k6' })) + T.tx(420, 262, 'k6 plays guests', 40, { on: 1, off: 3, wait: '@plays' }, 'start', INK, 750) + T.tx(420, 306, 'A free tool', 27, { on: 1, off: 3, wait: '@free' });
    s += T.one(X, 420, w, 'Load test: a test with invented guests', { on: 2, off: 3, now: ['2@load'], wait: '@load' }, 'look', { h: 84, z: 32 });
    s += t.ide(X, 104, w, 72 + 8 * 36 - 4, 'guest.js', { on: 3, now: [], wait: '@file' }) + T.src(X, 104, w, [[1, K('import') + ' http ' + K('from') + ' ' + ST("'k6/http'") + ';', { on: 3, wait: '@writes' }], [2, K('import') + ' exec ' + K('from') + ' ' + ST("'k6/execution'") + ';', { on: 3, wait: '@writes' }], [3, '', { on: 3, wait: '@writes' }], [4, D.c('// one guest: change one ticket, from the park to the hall'), { on: 3, wait: '@guest' }], [5, K('export default function') + ' () {', { on: 3, wait: '@guest' }], [6, '  ' + K('const') + ' number = exec.scenario.iterationInTest % ' + N('20000') + ' + ' + N('1') + ';', { on: 4, now: ['4@first'], wait: '@first' }], [7, "  http.post(" + ST("'http://shop:8000/swap'") + ', String(number));', { on: 4, now: ['4@second'], wait: '@second' }], [8, '}', { on: 4, wait: '@second' }]]);
    s += T.tx(RX + rw / 2, 408, 'Next ticket number', 24, { on: 4, off: 7, wait: '@next' }, 'middle', INK, 700) + T.tx(RX + rw / 2, 440, 'and send it', 24, { on: 4, off: 7, wait: '@sends' }, 'middle', INK, 700);
    s += T.term(X, y0, 1088, 4, { on: 5, now: [], wait: 0 }) + t.cmd(108, T.ty(y0, 0), 1064, '$ docker compose run --rm k6 run /load/guest.js', { on: 5, now: ['5@starts'], wait: '@starts' }) + t.cmd(108, T.ty(y0, 1), 1064, '...', { on: 6, now: [], wait: '@report' }) + t.cmd(108, T.ty(y0, 2), 1064, 'http_req_duration..: avg=' + T.G('206ms'), { on: 6, now: ['6@two', '7@this'], wait: '@needed' }) + t.cmd(108, T.ty(y0, 3), 1064, 'iterations.........: 1', { on: 6, now: ['6@one'], wait: '@one' });
    s += T.tx(RX + rw / 2, 406, '1 s = 1,000 ms', 29, { on: 7, wait: '@one' }, 'middle', INK, 750) + T.tx(RX + rw / 2, 441, '206 ms = 0.2 s', 29, { on: 7, wait: '@again' }, 'middle', C.BLUE, 750);
    s += part('<g class="own">' + T.man(1144, 240, 58, C.G) + '</g>', O({ on: 5, wait: '@one' }));
    return { s: s, dy: 0 };
  };

  S[12] = function () {
    k.dir = DIR; var s = '', y0 = 450, i, pl = {}, G = ids('v12', 10), at = function (i) { return [200 + (i % 5) * 88, 222 + Math.floor(i / 5) * 108]; }, sl = ids('t12', 10);
    s += T.field(96, 104, 560, 322, { on: 0, now: ['1@k6'] }, { c: '#F3F1FC', s: C.K6, sw: 2.6 }) + part(k.known('k6', 138, 146, 50), O({ on: 0 })) + T.tx(174, 155, 'k6', 27, { on: 0, off: '3@virtual' }, 'start', INK, 700) + T.tx(174, 155, 'k6: 10 virtual users (VUs)', 27, { on: 3, wait: '@virtual' }, 'start', C.BLUE, 750) + T.crate(880, 200, 304, 128, 'Shop', 'tl-ticket', C.SHOP, { on: 0 }, { fs: 28 });
    s += T.men(G, 74, C.G, { on: 1 }) + sl.map(function (q) { return T.slip(q, { on: 2 }); }).join(''); G.forEach(function (q, i) { pl[q] = { start: null, 1: [['@ten+' + i * 60, at(i)]] }; });
    s += part(G.map(function (q, i) { var p = at(i); return tx(p[0], p[1] + 56, i + 1, 21, 'middle', 700); }).join(''), O({ on: 3, wait: '@invented' }));
    sl.forEach(function (q, i) { var y = 216 + (i % 5) * 24, A = [640, y], B = [860, y], r = pl[q] = { start: null, 2: [] }; [0, 1, 2].forEach(function (c) { var b = c * 1300 + (i % 5) * 60 + (i > 4 ? 320 : 0); r[2].push(['@each+' + b, A], ['@each+' + (b + 190), B, 420], ['@each+' + (b + 760), A, 420], ['@each+' + (b + 1190), null]); }); });
    ['sends', 'waits', 'sends'].forEach(function (q, i) { s += T.tx(1032, 172, ['Send', 'Wait', 'Send the next one'][i], 27, { on: 2, off: ['2@waits', '2@next', 3][i], wait: ['@sends', '@waits', '@next'][i] }, 'middle', INK, 700); });
    s += T.term(96, y0, 1088, 4, { on: 1, now: [], wait: 0 }) + t.cmd(108, T.ty(y0, 0), 1064, '$ docker compose run --rm k6 run --vus 10 --duration 30s /load/guest.js', { on: 1, now: ['1@ten', '3@command'], wait: '@tells' }) + t.cmd(108, T.ty(y0, 1), 1064, '...', { on: 4, now: [], wait: '@report' }) + t.cmd(108, T.ty(y0, 2), 1064, 'http_req_duration..: avg=' + T.G('0.51s') + ' ... p(95)=0.59s', { on: 4, now: ['4@half'], wait: '@answer' }) + t.cmd(108, T.ty(y0, 3), 1064, 'iterations.........: 596  ' + T.G('20/s'), { on: 4, now: ['4@twenty'], wait: '@twenty' });
    s += T.one(690, 356, 494, 'Ready for the evening?', { on: 5, now: ['5@evening'], wait: '@ready' }, 'look', { h: 66, z: 28 });
    return { s: s, dy: 0, go: T.play(5, pl) };
  };

  S[13] = function () {
    var s = '', i, G = '', pl = {}, y = 400;
    for (i = 0; i < 10; i++) G += T.man(196 + (i % 5) * 88, 204 + Math.floor(i / 5) * 78, 66, C.G);
    s += T.field(96, 104, 560, 268, { on: 0, off: 6, now: ['1@polite'] }, { c: '#F3F1FC', s: C.K6, sw: 2.6 }) + part(k.known('k6', 138, 142, 46) + tx(172, 151, '10 virtual users', 26, 'start', 700), O({ on: 0, off: 6 })) + part('<g class="own">' + G + '</g>', O({ on: 0, off: 6 })) + T.tx(376, 354, 'Each one waits for the answer first', 24, { on: 1, off: 6, wait: '@before' }, 'middle', INK, 700);
    s += T.field(680, 104, 504, 268, { on: 2, off: 6, now: ['5@takes'], wait: '@calculate' }) + T.dial('d13', 850, 300, 124, { on: 2, off: 6, wait: '@calculate' }, { end: '25', flat: 1 }) + T.tx(1000, 180, 'Requests', 25, { on: 2, off: 6, wait: '@calculate' }, 'start', INK, 700) + T.tx(1000, 212, 'in each second', 23, { on: 2, off: 6, wait: '@calculate' }) + T.tx(1000, 300, '20', 72, { on: 2, off: '4@two', wait: '@twenty' }, 'start', INK, 750) + T.tx(1000, 300, '2', 72, { on: 4, off: 6, wait: '@two' }, 'start', C.BADT, 750);
    [['An answer in 0.5 seconds', [['10 guests', { on: 2, wait: '@guest' }], ['× 2', { on: 2, wait: '@two' }], ['= 20', { on: 2, wait: '@twenty' }, C.OKT]], 2, '@needs'], ['An answer in 5 seconds', [['10 guests', { on: 4, wait: '@ten' }], [': 5', { on: 4, wait: '@five' }], ['= 2', { on: 4, wait: '@two' }, C.BADT]], 3, '@slow']].forEach(function (q, i) { var yy = y + i * 124; s += T.field(96, yy, 1088, 108, { on: q[2], off: 6, now: [q[2] + q[3]], wait: q[3] }) + T.tx(128, yy + 64, q[0], 28, { on: q[2], off: 6, wait: i ? '@five' : '@half' }, 'start', INK, 700); q[1].forEach(function (r) { r[1].off = 6; }); s += T.sum(850, yy + 70, q[1], 44); });
    // Felix and the others
    s += t.who('cu4', 250, 340, 2.4, { on: 6, now: ['6@felix'], wait: 0 }, { pose: 'phone' }, 0) + T.tx(250, 396, 'Felix taps now', 27, { on: 6, wait: '@taps' }, 'middle', INK, 700) + T.tx(250, 428, 'He sees nobody else', 23, { on: 7, wait: '@know' }, 'middle');
    s += T.crate(890, 190, 294, 130, 'Shop', 'tl-ticket', C.SHOP, { on: 6, wait: 0 }, { fs: 28 }) + T.mob('m13', 440, 170, 9, 4, 44, 36, { on: 6 }) + T.tx(638, 400, 'The others still wait', 25, { on: 7, wait: '@others' }, 'middle', C.BADT, 700);
    T.mobTo(pl, 'm13', 4, 6, '@taps', 1000, 0, 2); T.mobTo(pl, 'm13', 4, 7, '@others', 700, 2, 4);
    [['Polite guests: a slow shop gets fewer', '', 7, '@how'], ['Real guests: a slow shop gets the same crowd', 'look', 7, '@others']].forEach(function (q, i) { s += T.one(96, 466 + i * 88, 1088, q[0], { on: q[2], wait: q[3] }, q[1], { h: 72, z: 30 }); });
    pl.d13 = { turn: 25, start: 0, 2: [['@twenty', 20, 700]], 4: [['@two', 2, 1100]] };
    return { s: s, dy: 0, go: T.play(7, pl) };
  };

  S[14] = function () {
    var s = '', X = 96, w = 560, RX = 680, rw = 504, pl = {}, i, y0 = 456;
    s += t.ide(X, 104, w, 330, 'crowd.js', { on: 1, now: [], wait: '@file' }) + T.src(X, 104, w, [[5, '    guests: {', { on: 1, wait: '@file' }], [6, '      executor: ' + ST("'constant-arrival-rate'") + ',', { on: 1, now: ['1@clock', '4@arrival'], wait: '@clock' }], [7, '      rate: Number(__ENV.RATE),', { on: 2, now: ['2@rate', '3@rate'], wait: '@rate' }], [8, '      timeUnit: ' + ST("'1s'") + ',', { on: 2, now: ['2@time'], wait: '@time' }], [9, '      duration: ' + ST("'30s'") + ',', { on: 2, now: ['2@duration'], wait: '@duration' }], [10, '      preAllocatedVUs: ' + N('2000') + ',', { on: 5, now: ['5@two', '6@thousand'], wait: '@keep' }], [11, '    },', { on: 5, wait: '@keep' }]]);
    s += T.field(RX, 104, rw, 330, { on: 1, now: ['1@clock'], wait: '@clock' }) + T.clock('c14', RX + 52, 146, 27, { on: 1, wait: '@clock' }) + T.tx(RX + 92, 155, 'New guests in each second', 25, { on: 1, wait: '@comes' }, 'start', INK, 700);
    [0, 1, 2].forEach(function (j) { var x = RX + 24 + j * 158, o = { on: 3, wait: L(3, '@each', 0) - 500 + j * 480 }; s += T.many(x + 4, 214, 6, 33, 22.5, 29, 28, C.G, o) + T.tx(x + 71, 202, 'Second ' + (j + 1), 23, { on: 2, wait: '@time' }, 'middle', INK, 700) + T.tx(x + 71, 416, '33', 28, o, 'middle', C.BLUE, 750); });
    s += T.field(X, y0, 1088, 184, { on: 4, off: 5, now: ['4@arrival'], wait: '@first' }) + T.tx(640, y0 + 76, 'The first ones still wait, and the next ones come', 30, { on: 4, off: '4@arrival', wait: '@first' }, 'middle', INK, 700) + T.tx(640, y0 + 80, 'Arrival rate', 46, { on: 4, off: 5, wait: '@arrival' }, 'middle', C.BLUE, 750) + T.tx(640, y0 + 132, 'New guests in each second, also when the shop is slow', 27, { on: 4, off: 5, wait: '@real' }, 'middle');
    s += T.field(X, y0, 1088, 184, { on: 5, now: ['5@two', '6@thousand'], wait: 0 }, { c: '#F3F1FC', s: C.K6, sw: 2.6 }) + part(k.known('k6', 134, y0 + 32, 40), O({ on: 5, wait: 0 })) + T.tx(166, y0 + 41, 'One virtual user for each guest who waits', 24, { on: 5, off: '5@two', wait: '@virtual' }, 'start', INK, 700) + T.tx(166, y0 + 41, '2,000 virtual users, ready to play a guest', 24, { on: 5, wait: '@two' }, 'start', INK, 700) + T.tx(1160, y0 + 41, '33 guests × 30 s = 990', 26, { on: 6, wait: '@thirty' }, 'end', C.BLUE, 750) + T.many(108, y0 + 54, 143, 2000, 7.44, 8.8, 8.4, '#7A68CE', { on: 5, wait: '@two' });
    pl.c14 = { spin: 1, start: 0, 3: [['@each', 3, 1700]] };
    return { s: s, dy: 0, go: T.play(6, pl) };
  };
})();
