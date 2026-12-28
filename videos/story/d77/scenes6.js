/* Steps 21 to 25: the shop is open now: four lines in place of the four windows */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, tx = k.tx, T = k.t7, C = T.C, O = T.O, W = k.watch, INK = '#1F2A44', DIR = 'ticketline-load', X = 96, BX = 700, BW = 484, BM = BX + BW / 2;
  var ids = function (p, n) { for (var a = [], i = 0; i < n; i++) a.push(p + i); return a; };

  S[21] = function () {
    var s = '', pl = {}, TK = L(4, '@opens', 0), R = T.row('r21', X, 104, 1, 'shop', { on: 0 }, { dbO: { on: 0, now: ['1@database'] }, shO: { on: 0, now: ['1@shop'] }, lines: function (i) { return i === 1 ? { on: 2, now: ['2@line'], wait: '@open' } : { on: 4, wait: TK + (i > 1 ? i - 1 : 0) * 260 }; } }); s += R.s;
    T.lines(pl, 'r21', 'f', function (i) { return i === 1 ? { 4: [['@takes', 'b'], ['@back', 'f']], 6: [['@taken', 'b']] } : { 6: [['@taken', 'b']] }; });
    s += T.men(['g21a'].concat(ids('g21', 5)), R.z, C.G, { on: 4 }); pl.g21a = { start: null, 4: [['@request', [R.cx[1], 470]], ['@takes', [R.cx[1], R.gy + 4], 500], ['@back+200', null]] };
    ids('g21', 4).forEach(function (q, i) { pl[q] = { start: null, 6: [['@all+' + i * 90, [R.cx[i], R.gy + 4]]] }; }); pl.g214 = { start: null, 6: [['@next', [X + 280, 500]]] };
    s += T.tx(X + 280, 576, 'The next guest waits', 28, { on: 6, wait: '@waits' }, 'middle', C.BADT, 750) + T.tx(X + 280, 612, 'until a line comes back', 25, { on: 6, wait: '@until' }, 'middle');
    // a new line for each guest
    var c = R.cx[3]; s += part('<path class="own" d="M' + c + ',160 V236" stroke="' + C.BLUE + '" stroke-width="8" stroke-dasharray="10 8"/><rect class="own" x="' + (c - 26) + '" y="222" width="52" height="38" rx="9" fill="#fff" stroke="' + C.BLUE + '" stroke-width="3" stroke-dasharray="7 5"/>', O({ on: 3, off: 4, wait: '@new' })) + T.clock('c21', c - 66, 200, 24, { on: 3, off: 4, wait: '@time' }); pl.c21 = { spin: 1, start: 0, 3: [['@time', 1, 1000]] };
    s += part('<rect class="own" x="' + (c - 40) + '" y="112" width="96" height="36" rx="9" fill="' + C.DB + '"/>' + tx(c + 8, 137, 'A place', 21, 'middle', 700, '#fff'), O({ on: 3, off: 4, wait: '@place' }));
    s += k.duo(BX, 104, BW, 'Connection', 'An open line between two programs', { on: 2, now: ['2@connection'], wait: '@connection' }, C.BLUE);
    s += k.duo(BX, 218, BW, 'A new line for each guest?', 'It costs time each time', { on: 3, off: 4, now: ['3@costs'], wait: '@new' }, C.BAD) + k.duo(BX, 332, BW, 'In the database', 'Each open line needs a place', { on: 3, off: 4, now: ['3@place'], wait: '@place' }, C.BAD);
    s += k.duo(BX, 218, BW, 'Open at the start, and keep', 'A request takes one and gives it back', { on: 4, now: ['4@keeps'], wait: '@keeps' }, C.OK);
    s += T.one(X, 440, 560, 'No line: the shop cannot ask', { on: 2, off: 3, wait: '@without' }, 'bad', { h: 84, z: 30 }) + T.one(X, 440, 560, 'Time, and a place, for each line', { on: 3, off: 4, wait: '@each#2' }, 'bad', { h: 84, z: 30 }) + T.one(X, 440, 560, 'In this shop: 4 lines', { on: 5, off: 6, wait: '@four' }, 'look', { h: 84, z: 30 });
    s += T.field(BX, 332, BW, 150, { on: 5, now: ['5@pool'], wait: '@store' }, { c: '#E3ECFA', s: C.BLUE }) + T.tx(BM, 394, 'Connection pool', 40, { on: 5, wait: '@connection' }, 'middle', C.BLUE, 750) + T.tx(BM, 446, 'A store of open lines: here 4', 27, { on: 5, wait: '@four' }, 'middle') + part('<rect class="own" x="' + (X + 14) + '" y="166" width="532" height="112" rx="16" fill="none" stroke="' + C.BLUE + '" stroke-width="5" stroke-opacity=".75"/>', O({ on: 5, off: 6, wait: '@store' }));
    s += T.one(BX, 508, BW, 'All 4 are taken: no free line', { on: 6, wait: '@taken' }, 'bad', { h: 72, z: 28 });
    return { s: s, dy: 0, go: T.play(6, pl) };
  };

  S[22] = function () {
    k.dir = DIR; var s = '', pl = {}, RX = 514, RW = 670, y0 = 104, R = T.row('r22', X, 104, .7, 'shop', { on: 0 }, { lines: function () { return { on: 0, now: ['1@lines', '3@idle', '6@lines'] }; } }); s += R.s; T.lines(pl, 'r22', 'b', function () { return { 3: [['@idle', 'i']] }; });
    s += R.cx.map(function (c) { return part('<g class="own">' + T.man(c, R.gy + 14, 46, C.G) + '</g>', O({ on: 0 })); }).join('') + T.many(X, 345, 20, 243, 19.6, 19.8, 19.2, '#C06A54', { on: 1, wait: '@two' }) + T.tx(X + 196, 626, '243 guests wait', 27, { on: 1, wait: '@two' }, 'middle', C.BADT, 750);
    s += T.term(RX, y0, RW, 6, { on: 0, now: [], wait: 0 }) + t.cmd(RX + 12, T.ty(y0, 0), RW - 24, '$ curl localhost:8000/line', { on: 0, now: [], wait: 0 }) + t.cmd(RX + 12, T.ty(y0, 1), RW - 24, 'lines 4, free 0, guests who wait 243', { on: 1, now: ['1@four', '1@two'], wait: '@says' });
    s += t.typ('ty22', RX + 12, T.ty(y0, 2), RW - 24, '$ docker compose exec db \\', { on: 2, now: [], wait: 0 }, 200, 44) + t.typ('tz22', RX + 12, T.ty(y0, 3), RW - 24, '    psql -f /lines.sql', { on: 2, now: [], wait: 0 }, 1500, 44) + t.cmd(RX + 12, T.ty(y0, 4), RW - 24, '        state        | count', { on: 3, now: [], wait: '@answer' }) + t.cmd(RX + 12, T.ty(y0, 5), RW - 24, ' idle in transaction |     4', { on: 3, now: ['3@idle', '3@nothing'], wait: '@idle' });
    s += T.hall(RX, 376, RW, { on: 5, now: ['5@hall'], wait: '@hall' }, { h: 64 }) + T.link('M491,274 H501 V408 H508', { on: 5, wait: '@waits#2' });
    // the transaction
    var ty = 460, seg = [['BEGIN', 92, '#46536C', 4, '@began', 1], ['seat', 74, C.BLUE, 4, '@group'], ['wait for the hall', 284, '#C9B7C6', 4, '@end'], ['code', 74, '#fff', 4, '@end'], ['COMMIT', 104, '#fff', 4, '@end', 1]], x = RX + 11;
    s += T.field(RX, ty, RW, 104, { on: 4, now: ['4@transaction'], wait: '@transaction' }) + T.tx(RX + 20, ty + 32, 'Transaction: commands that belong together', 23, { on: 4, wait: '@transaction' }, 'start', INK, 700);
    seg.forEach(function (q, i) { var dash = i > 2; s += part('<rect class="own" x="' + x + '" y="' + (ty + 46) + '" width="' + (q[1] - 5) + '" height="46" rx="8" fill="' + q[2] + '"' + (dash ? ' stroke="#8794AE" stroke-width="2" stroke-dasharray="6 5"' : '') + '/>' + (q[5] ? k.mo(x + (q[1] - 5) / 2, ty + 76, q[0], 20, 'middle', 650, dash ? INK : '#fff') : tx(x + (q[1] - 5) / 2, ty + 77, q[0], 23, 'middle', 700, i === 1 ? '#fff' : INK)), O({ on: q[3], wait: q[4] })); x += q[1] + (i < 4 ? 5 : 0); });
    s += part('<path class="own" d="M' + (RX + 330) + ',' + (ty + 100) + ' v12" stroke="' + C.BAD + '" stroke-width="5" stroke-linecap="round"/>' , O({ on: 4, wait: '@end' })) + T.one(RX, 584, RW, 'Here now: it did not end yet', { on: 4, off: 5, wait: '@end' }, 'look', { h: 56, z: 25 });
    s += T.one(RX, 584, RW, 'Database waits for shop, shop waits for hall', { on: 5, off: 6, wait: '@shop' }, 'bad', { h: 56, z: 25 }) + T.one(RX, 584, RW, '4 lines = 4 windows: all taken, nobody works', { on: 6, wait: '@windows' }, 'bad', { h: 56, z: 25 });
    return k.typed({ s: s, dy: 0, go: T.play(6, pl) }, 6);
  };

  S[23] = function () {
    var s = '', pl = {}, R = T.row('r23', X, 104, .86, 'shop', { on: 0 }, { lines: function () { return { on: 0, now: ['2@line', '3@lines'] }; } }), w = R.w; s += R.s; T.lines(pl, 'r23', 'i');
    var bx = X + w + 24, bw = 1184 - bx, bm = bx + bw / 2; s += R.cx.map(function (c) { return part('<g class="own">' + T.man(c, R.gy + 4, 58, C.G) + '</g>', O({ on: 0 })); }).join('');
    s += T.field(bx, 104, bw, 170, { on: 1, now: ['1@line', '3@twenty'], wait: '@calculate' }) + T.clock('c23', bx + 66, 152, 32, { on: 1, wait: '@two' }) + T.tx(bx + 116, 162, 'One guest: 0.2 seconds on a line', 26, { on: 1, wait: '@two' }, 'start', INK, 700); pl.c23 = { spin: 1, start: 0, 1: [['@two', .2, 700]], 2: [['@after', 1, 900]] };
    s += T.sum(bm, 244, [['1 s : 0.2 s = 5', { on: 2, wait: '@five' }], ['on each line', { on: 2, wait: '@five' }]], 38).replace(/$/, '');
    s += T.field(bx, 292, bw, 96, { on: 3, now: ['3@twenty'], wait: '@four' }, { c: '#E3ECFA', s: C.BLUE }) + T.sum(bm, 356, [['4 lines', { on: 3, wait: '@four' }], ['× 5', { on: 3, wait: '@serve' }], ['= 20', { on: 3, wait: '@twenty' }, C.BLUE], ['in each second', { on: 3, wait: '@one' }]], 34);
    s += T.field(bx, 406, bw, 96, { on: 4, now: ['4@thirteen'], wait: '@thirty' }) + T.sum(bm, 468, [['33 come', { on: 4, wait: '@thirty' }], ['− 20 go', { on: 4, wait: '@twenty' }], ['= 13 left', { on: 4, wait: '@thirteen' }, C.BADT]], 36);
    s += T.field(bx, 520, bw, 120, { on: 6, now: ['6@twenty#2', '7@explains'], wait: '@last' }) + T.sum(bm, 570, [['390', { on: 6, wait: '@last' }], [': 20', { on: 6, wait: '@twenty' }], ['= 19.5 seconds', { on: 6, wait: '@almost' }, C.BADT]], 36) + T.tx(bm, 618, 'The test says 24: the sum explains it', 25, { on: 7, wait: '@twenty' }, 'middle', C.OKT, 700);
    // the crowd that is left
    var y = R.fb + 26; [['After 1 second', '13', 4, '@each'], ['After 2 seconds', '26', 4, '@more'], ['After 30 seconds', '390', 5, '@three']].forEach(function (q, i) { s += T.tx(X + (i > 1 ? 0 : 0), y + 30 + i * 32, q[0], 24, { on: q[2], wait: q[3] }) + T.tx(X + 290, y + 30 + i * 32, q[1], 27, { on: q[2], wait: q[3] }, 'end', C.BADT, 750); });
    s += T.mob('m23', X, y + 106, 39, 10, 12.3, 390, { on: 4 }); T.mobTo(pl, 'm23', 10, 5, '@thirty', 1300, 0, 10);
    return { s: s, dy: 0, go: T.play(7, pl) };
  };

  // a bottle that is turned over, straight from the side. w: how wide its body is, n: how wide the neck
  var bottle = function (cx, y, w, n, h) { var b = y + h, sh = b + 70, e = sh + 58; return { body: 'M' + (cx - w / 2) + ',' + (y + 16) + ' q0,-16 16,-16 H' + (cx + w / 2 - 16) + ' q16,0 16,16 V' + b + ' q0,34 ' + -(w - n) / 4 + ',46 Q' + (cx + n / 2) + ',' + (sh - 10) + ' ' + (cx + n / 2) + ',' + sh + ' V' + e + ' H' + (cx - n / 2) + ' V' + sh + ' Q' + (cx - n / 2) + ',' + (sh - 10) + ' ' + (cx - w / 2 + (w - n) / 4) + ',' + (b + 46) + ' q' + -(w - n) / 4 + ',-12 ' + -(w - n) / 4 + ',-46 z', e: e, sh: sh }; };
  S[24] = function () {
    var s = '', pl = {}, cx = 270, A = bottle(cx, 112, 160, 40, 200), B = bottle(cx, 112, 300, 40, 200), dr = function (q) { return '<g class="own"><path d="' + q.body + '" fill="#BFD6F6" stroke="#46638F" stroke-width="4" stroke-linejoin="round"/><path d="M' + (cx - 50) + ',150 v120" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-opacity=".8"/></g>'; };
    s += part('<g class="own"><rect x="' + (cx - 15) + '" y="' + (A.e + 2) + '" width="30" height="128" fill="#8FB0E6"/><path d="M' + (cx - 100) + ',' + (A.e + 128) + ' h200 l-16,62 h-168 z" fill="#DCE8FC" stroke="#46638F" stroke-width="3.400" stroke-linejoin="round"/><path d="M' + (cx - 92) + ',' + (A.e + 152) + ' h184" stroke="#8FB0E6" stroke-width="5"/></g>', O({ on: 1, wait: '@water' }));
    s += '<g id="b24-a">' + part(dr(A), O({ on: 0 })) + '</g><g id="b24-b" opacity="0">' + part(dr(B), O({ on: 0 })) + '</g>'; pl.b24 = { pick: ['a', 'b'], start: 'a', 2: [['@wider', 'b']] };
    s += k.ring(cx - 26, A.sh - 2, 52, 62, 8, { on: 1, wait: '@neck' }) + T.tx(cx + 46, A.sh + 38, 'The neck', 26, { on: 1, wait: '@neck' }, 'start', C.BLUE, 750) + T.tx(cx + 46, A.e + 78, 'The same', 23, { on: 2, wait: '@help' }, 'start', C.MUT);
    s += T.tx(842, 300, 'How fast does the water come out?', 32, { on: 1, off: 3, wait: '@fast' }, 'middle', INK, 700) + T.tx(842, 360, 'Only the neck decides', 40, { on: 1, off: 3, wait: '@only' }, 'middle', C.BLUE, 750) + T.tx(842, 420, 'A wider bottle: the same stream', 30, { on: 2, off: 3, wait: '@help' }, 'middle', C.BADT, 700);
    // the shop as a pipe: guests, processor, lines, database
    var y = 330, P = [['Guests', 516, 150, 78], ['Processor', 672, 170, 78], ['4 lines', 848, 150, 22], ['Database', 1004, 180, 78]], seg = function (q, h, o, c) { return part('<rect class="own" x="' + q[1] + '" y="' + (y - h) + '" width="' + q[2] + '" height="' + 2 * h + '" rx="10" fill="' + (c || '#E4EDF8') + '" stroke="#46638F" stroke-width="3"/>', O(o)); };
    s += T.one(500, 112, 684, 'Bottleneck: the first full part', { on: 3, now: ['3@bottleneck'], wait: '@bottleneck' }, 'look', { h: 74, z: 32 });
    P.forEach(function (q, i) { var o = { on: 3, wait: L(3, '@system', 0) + i * 160 }; if (i === 1) s += '<g id="p24-a">' + seg(q, q[3], o) + '</g><g id="p24-b" opacity="0">' + seg(q, 112, o, '#DCE8FC') + '</g>'; else if (i === 2) s += '<g id="n24-a">' + seg(q, q[3], o, '#F8E3DC') + '</g><g id="n24-b" opacity="0">' + seg(q, 78, o, '#CFE8DF') + '</g>'; else s += seg(q, q[3], o); s += T.tx(q[1] + q[2] / 2, 484, q[0], 26, Object.assign({}, o, i === 2 ? { now: ['4@lines'] } : 0), 'middle', i === 2 ? C.BADT : INK, 750); });
    pl.p24 = { pick: ['a', 'b'], start: 'a', 4: [['@faster', 'b']] }; pl.n24 = { pick: ['a', 'b'], start: 'a', 5: [['@repair#2', 'b']] };
    s += '<g id="s24-a">' + part('<path class="own" d="M524,' + y + ' H1176" stroke="#5B86D0" stroke-width="26" stroke-linecap="round" stroke-dasharray="0 38"/>', O({ on: 3, wait: '@same' })) + '</g><g id="s24-b" opacity="0">' + part('<path class="own" d="M524,' + (y - 42) + ' H1176 M524,' + y + ' H1176 M524,' + (y + 42) + ' H1176" stroke="#5B86D0" stroke-width="26" stroke-linecap="round" stroke-dasharray="0 38"/>', O({ on: 3 })) + '</g>'; pl.s24 = { pick: ['a', 'b'], start: 'a', 5: [['@repair#2', 'b']] };
    s += T.one(500, 520, 684, 'A faster processor: still 20 in each second', { on: 4, off: '5@find', wait: '@nothing' }, 'bad', { h: 74, z: 28 }) + T.one(500, 520, 684, 'Find the first full part, and repair this one', { on: 5, wait: '@find' }, 'ok', { h: 74, z: 28 });
    return { s: s, dy: 0, go: T.play(5, pl) };
  };

  S[25] = function () {
    var s = '', pl = {}, A = 96, w = 532, B = 652, R = T.row('r25', A + 24, 172, .85, 'shop', { on: 2, wait: '@eight' }, { n: 8, lines: function (i) { return { on: 2, wait: L(2, '@eight', 0) + (i > 3 ? 300 + i * 90 : 0) }; } }), i;
    s += T.field(A, 104, w, 536, { on: 1, now: ['1@more'], wait: '@more' }) + T.field(B, 104, w, 536, { on: 1, now: ['1@less', '6@second'], wait: '@less' }) + T.tx(A + w / 2, 148, '1. More lines', 30, { on: 1, wait: '@more' }, 'middle', INK, 750) + T.tx(B + w / 2, 148, '2. Less time on each line', 30, { on: 1, wait: '@less' }, 'middle', INK, 750);
    s = s + R.s; T.lines(pl, 'r25', 'f', function () { return { 5: [['@clerks', 'i']] }; }, 8);
    s += T.sum(A + w / 2 - 20, R.fb + 46, [['8 × 5 = 40', { on: 2, wait: '@forty' }], ['in each second', { on: 2, wait: '@forty' }]], 30) + T.ok7(A + w - 46, R.fb + 36, { on: 2, wait: '@works' });
    var gy = R.fb + 78, G = function (n0, n1, c, o) { var a = [], j; for (j = n0; j < n1; j++) a.push(j); return k.grid(A + 24, gy, 25, 100, 19.4, c, o, { pick: a }); };
    s += G(0, 100, '#D5E0F0', { on: 3, now: [], wait: '@place' }) + G(0, 40, '#8FB0E6', { on: 4, now: [], wait: '@ten' }) + G(40, 80, '#C27A66', { on: 4, now: [], wait: '@eighty' }) + T.tx(A + 24, gy + 108, '100 places in the database', 24, { on: 3, off: 4, wait: '@hundred' }, 'start', INK, 700) + T.tx(A + 24, gy + 108, '10 copies × 8 lines = 80 of 100 places', 24, { on: 4, wait: '@ten' }, 'start', C.BADT, 700);
    // the bar of one guest, as in the step before with one guest
    var bx = B + 28, bw = w - 56, y = 220; s += T.tx(B + w / 2, 200, 'One guest on a line: 0.2 seconds', 25, { on: 1, wait: '@time' }, 'middle', INK, 700) + part('<g class="own"><rect x="' + bx + '" y="' + y + '" width="' + bw + '" height="64" rx="9" fill="#C9B7C6"/><rect x="' + bx + '" y="' + y + '" width="20" height="64" rx="6" fill="' + C.BLUE + '"/><rect x="' + (bx + bw - 20) + '" y="' + y + '" width="20" height="64" rx="6" fill="' + C.BLUE + '"/></g>' + tx(B + w / 2, y + 41, 'Waits for the hall', 26, 'middle', 700), O({ on: 1, wait: '@time' })) + T.tx(bx, y + 96, 'Seat', 24, { on: 1, wait: '@time' }, 'start', C.BLUE, 700) + T.tx(bx + bw, y + 96, 'Code', 24, { on: 1, wait: '@time' }, 'end', C.BLUE, 700);
    var M = T.row('o25', B + 82, 346, .66, 'office', { on: 5, off: 6, now: [], wait: '@windows' }); s += M.s; T.clerks(pl, 'o25', 'p'); s += T.tx(B + w / 2, 540, 'More windows, and the clerks', 26, { on: 5, off: 6, wait: '@windows' }, 'middle', INK, 700) + T.tx(B + w / 2, 576, 'still wait on the phone?', 26, { on: 5, off: 6, wait: '@phone' }, 'middle', INK, 700);
    s += k.ring(bx + 24, y, bw - 48, 64, 9, { on: 6, wait: '@need' }) + T.tx(B + w / 2, 416, 'Does the guest need the line', 30, { on: 6, wait: '@need' }, 'middle', INK, 750) + T.tx(B + w / 2, 460, 'all this time?', 30, { on: 6, wait: '@all' }, 'middle', INK, 750) + part('<path class="own" d="M' + (B + w / 2) + ',368 V312" stroke="' + C.BLUE + '" stroke-width="5" stroke-linecap="round"/><path class="own" d="M' + (B + w / 2 - 11) + ',324 l11,-13 l11,13" fill="none" stroke="' + C.BLUE + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>', O({ on: 6, wait: '@need' }));
    return { s: s, dy: 0, go: T.play(6, pl) };
  };
})();
