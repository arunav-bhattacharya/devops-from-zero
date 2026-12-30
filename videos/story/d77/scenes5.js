/* Steps 17 to 20: the tests. At the left the picture of the ticket office, now as the shop; it is still shut, because nobody knows yet where the queue comes from */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, tx = k.tx, T = k.t7, C = T.C, O = T.O, W = k.watch, INK = '#1F2A44', DIR = 'ticketline-load', X = 96, RX = 514, RW = 670, MID = RX + RW / 2;
  var ids = function (p, n) { for (var a = [], i = 0; i < n; i++) a.push(p + i); return a; };
  // k6 below the shop, with its rate
  T.k6 = function (y, rate, o, f) { f = f || {}; return part(T.hl(X, y, 392, 50, 12) + '<rect class="own" x="' + X + '" y="' + y + '" width="392" height="50" rx="12" fill="#F3F1FC" stroke="' + C.K6 + '" stroke-width="2.400"/>' + k.known('k6', X + 30, y + 25, 36) + tx(X + 58, y + 33, f.text || rate + ' new guests in each second', 23, 'start', 700), O(o)); };
  // guests who go through without a wait: n of them, one after the other
  T.stream = function (pl, id, n, k0, R, word, gap, y0) { for (var i = 0; i < n; i++) { var c = R.cx[i % 4], b = '@' + word + '+', a = i * gap, p = pl[id + i] = pl[id + i] || { start: null }; p[k0] = (p[k0] || []).concat([[b + a, [c, y0]], [b + (a + 190), [c, R.fb + 26], 420], [b + (a + 640), null]]); } };
  var run = function (rate, n, w1, y) { return t.cmd(RX + 12, T.ty(y, 0), RW - 24, '$ docker compose run --rm k6 run \\', { on: n, now: [n + w1], wait: w1 }) + t.cmd(RX + 12, T.ty(y, 1), RW - 24, '    -e RATE=' + rate + ' /load/crowd.js', { on: n, now: [n + w1], wait: w1 }); }; T.runK6 = run;
  T.res = function (y, i, ok, s, o) { return t.cmd(RX + 12, T.ty(y, i), RW - 24, (ok ? T.G('✓') : T.R('✗')) + ' ' + s, Object.assign({ now: [] }, o), 0); };

  S[17] = function () {
    k.dir = DIR; var s = '', pl = {}, R = T.row('r17', X, 104, .7, 'shut', { on: 0 }); s += R.s + T.k6(590, '1', { on: 2, off: '2@ten', wait: '@one' }, { text: '1 new guest in each second' }) + T.k6(590, '10', { on: 2, wait: '@ten' }) + T.k6(590, '', { on: 1, off: '2@one', now: ['1@rate'], wait: '@rate' }, { text: 'New guests in each second' });
    s += T.men(ids('f17', 14), 46, C.G, { on: 1 }); T.stream(pl, 'f17', 2, 2, R, 'one', 700, 550); for (var i = 2; i < 14; i++) { var one = {}; T.stream(one, 'z', 1, 3, { cx: [R.cx[i % 4]], fb: R.fb }, 'thirty', 0, 550); pl['f17' + i] = { start: null, 3: one.z0[3].map(function (q) { return [q[0].replace(/\+(\d+)$/, function (_, v) { return '+' + (+v + (i - 2) * 230); }), q[1], q[2]]; }) }; }
    s += T.tx(X + 196, 470, 'No queue', 28, { on: 4, now: [], wait: '@ninety' }, 'middle', C.OKT, 750);
    s += T.term(RX, 104, RW, 4, { on: 1, now: [], wait: 0 }) + t.cmd(RX + 12, T.ty(104, 0), RW - 24, '$ docker compose run --rm k6 run \\', { on: 1, now: [], wait: '@test' }) + t.cmd(RX + 12, T.ty(104, 1), RW - 24, '    -e RATE=10 /load/crowd.js', { on: 2, now: ['2@ten'], wait: '@ten' }) + t.cmd(RX + 12, T.ty(104, 1), RW - 24, '    -e RATE=', { on: 1, off: '2@ten', now: ['1@rate'], wait: '@rate' });
    s += T.res(104, 2, 1, "'p(95)&lt;3000' p(95)=205.69ms", { on: 3, now: ['3@two', '4@less'], wait: '@two' }) + T.res(104, 3, 1, "'rate&lt;0.01' rate=0.00%", { on: 3, now: ['3@two'], wait: L(3, '@two', 0) + 260 });
    s += T.tab(RX, 322, RW, [['1', '0.2 s', 'ok', { on: 2, now: ['2@well'], wait: '@well' }], ['10', '0.2 s', 'ok', { on: 4, now: ['4@less'], wait: '@less' }]], { on: 2, wait: '@one' }, { n: 2, rh: 56 });
    s += T.one(RX, 516, RW, 'Her test works', { on: 5, off: 6, wait: '@works' }, 'ok', { h: 54, z: 25 }) + T.one(RX, 586, RW, 'A normal time: about 0.2 seconds', { on: 5, off: 6, wait: '@normal' }, 'look', { h: 54, z: 25 }) + T.one(RX, 516, RW, '30 seconds: a queue shows itself soon', { on: 6, wait: '@queue' }, 'look', { h: 54, z: 25 }) + T.one(RX, 586, RW, 'A short test is quick to repeat', { on: 6, wait: '@short' }, 'ok', { h: 54, z: 25 });
    return { s: s, dy: 0, go: T.play(6, pl) };
  };

  S[18] = function () {
    k.dir = DIR; var s = '', pl = {}, R = T.row('r18', X, 104, .7, 'shut', { on: 0 }); s += R.s + T.k6(590, '33', { on: 1, wait: '@thirty' });
    s += T.mob('m18', X, 330, 18, 11, 21.7, 198, { on: 1 }); T.mobTo(pl, 'm18', 11, 1, '@thirty', 900, 0, 4); T.mobTo(pl, 'm18', 11, 2, '@report', 3000, 4, 11);
    s += T.term(RX, 104, RW, 4, { on: 1, now: [], wait: 0 }) + t.typ('ty18', RX + 12, T.ty(104, 0), RW - 24, '$ docker compose run --rm k6 run \\', { on: 1, now: [], wait: 0 }, 150, 42) + t.typ('tz18', RX + 12, T.ty(104, 1), RW - 24, '    -e RATE=33 /load/crowd.js', { on: 1, now: [], wait: 1610 }, 1650, 42);
    s += T.res(104, 2, 0, "'p(95)&lt;3000' p(95)=" + T.R('19.97s'), { on: 2, now: ['2@cross'], wait: '@cross' }) + T.res(104, 3, 1, "'rate&lt;0.01' rate=0.00%", { on: 2, now: ['4@second'], wait: L(2, '@cross', 0) + 260 });
    s += T.tab(RX, 322, RW, [['1', '0.2 s', 'ok', { on: 0 }], ['10', '0.2 s', 'ok', { on: 0 }], ['33', '20.0 s', 'bad', { on: 2, now: ['2@twenty', '3@wait'], wait: '@twenty' }]], { on: 0 }, { n: 3, rh: 56 });
    s += T.one(RX, 566, 327, '3 times the crowd', { on: 3, off: 4, wait: '@three' }, 'look', { h: 74, z: 26 }) + T.one(RX + 343, 566, 327, '100 times the wait', { on: 3, off: 4, wait: '@hundred' }, 'bad', { h: 74, z: 26 });
    s += T.one(RX, 566, 327, 'No error', { on: 4, wait: '@no' }, 'ok', { h: 74, z: 26 }) + T.one(RX + 343, 566, 327, 'But far too late', { on: 4, off: 5, wait: '@far' }, 'bad', { h: 74, z: 26 }) + T.one(RX + 343, 566, 327, 'This page stays green', { on: 5, wait: '@green' }, 'bad', { h: 74, z: 26 });
    return k.typed({ s: s, dy: 0, go: T.play(5, pl) }, 5);
  };

  var PTS = [[0, 0.2], [5, 3.4], [10, 6.9], [15, 10.3], [20, 13.8], [25, 17.3], [30, 21.0]];
  S[19] = function () {
    var s = '', pl = {}, R = T.row('r19', 906, 338, .49, 'office', { on: 5, wait: '@picture' }), i;
    s += W.chart('h19', 186, 160, 640, 400, { on: 0 }, { max: 30, yt: [[0, '0 s'], [10, '10 s'], [20, '20 s'], [30, '30 s']], xt: [[0, '0'], [5, '5'], [10, '10'], [15, '15'], [20, '20'], [25, '25'], [30, '30']], xmax: 30, unit: 'How long the guest waits', xname: 'The second in which the guest comes', lines: [{ id: 'l', c: '#B4553F', pts: PTS, o: { on: 2, wait: '@first' } }] });
    s += W.point('h19', 0, .2, 'At once', { on: 2, wait: '@once' }, { dx: 56, dy: -8, a: 'start' }) + W.point('h19', 15, 10.3, '10 seconds', { on: 3, wait: '@ten' }, { dx: -16, dy: -14, a: 'end' }) + W.point('h19', 30, 21.0, '21 seconds', { on: 4, wait: '@twenty' }, { dx: -20, dy: -10, a: 'end' });
    s += T.field(880, 104, 304, 196, { on: 2, wait: '@nothing' }) + W.chart('q19', 940, 170, 220, 80, { on: 2, wait: '@nothing' }, { max: 25, yt: [[0, '0 s'], [25, '25 s']], xt: [], xmax: 30, lines: [{ id: 'l', c: C.OK, pts: [[0, .3], [30, .3]], o: { on: 2, wait: '@nothing' } }] }) + T.tx(1032, 140, '10 in each second', 24, { on: 2, wait: '@nothing' }, 'middle', INK, 700) + T.tx(1050, 284, 'Always at once', 23, { on: 2, wait: '@nothing' }, 'middle', C.OKT, 700);
    s += R.s; R.cx.forEach(function (c) { s += part('<g class="own">' + T.man(c, R.gy + 6, 34, C.G) + '</g>', O({ on: 5, wait: '@picture' })); }); for (i = 0; i < 20; i++) s += part('<g class="own">' + T.man(R.x + 14 + (i % 10) * 27.4, R.y + 180 + Math.floor(i / 10) * 40, 32, '#C06A54') + '</g>', O({ on: 5, wait: L(5, '@windows', 0) + i * 30 }));
    s += T.tx(1043, 606, 'More come in', 25, { on: 6, wait: '@more' }, 'middle', C.BADT, 750) + T.tx(1043, 636, 'than go out', 25, { on: 6, wait: '@go' }, 'middle', C.BADT, 750);
    return { s: s, dy: 0, go: T.play(6, pl, function (n, mv) { var F = [0, 0, 1.5, 15, 30][Math.min(n, 4)], w = { 2: '@first', 3: '@after', 4: '@comes' }[n], fr = { 2: 0, 3: 1.5, 4: 15 }[n]; W.grow('h19', 'l', mv && !!w, w ? L(n, w, 0) : 0, 1000, fr || 0, F); W.grow('q19', 'l', mv && n === 2, n === 2 ? L(2, '@nothing', 0) : 0, 700, 0, n < 2 ? 0 : 30); }) };
  };

  S[20] = function () {
    k.dir = DIR; var s = '', pl = {}, R = T.row('r20', X, 104, .7, 'shut', { on: 0 }), y0 = 104; s += R.s + T.k6(590, '33', { on: 0 }) + T.mob('m20', X, 330, 18, 11, 21.7, 198, { on: 0 }); for (var i = 0; i < 11; i++) pl['m20' + i] = { start: i < 5 ? [0, 0] : null }; for (var n = 1; n < 7; n++) T.mobTo(pl, 'm20', 11, n, { 1: '@where', 2: '@one', 3: '@shop', 4: '@memory', 5: '@k6', 6: '@all' }[n], 300, 4 + n, 5 + n);
    s += T.term(RX, y0, RW, 6, { on: 1, now: [], wait: 0 }) + t.cmd(RX + 12, T.ty(y0, 0), RW - 24, '$ docker stats --no-stream', { on: 1, now: ['1@docker'], wait: '@during' }) + t.cmd(RX + 12, T.ty(y0, 1), RW - 24, 'NAME   CPU %   MEM USAGE', { on: 1, now: [], wait: '@shows' });
    [['shop   8.22%   89.22MiB', ['3@eight']], ['db     2.97%   49MiB', ['3@about#2']], ['hall   0.93%   10.62MiB', []], ['k6     2.14%   315.1MiB', ['5@k6']]].forEach(function (q, i) { s += t.cmd(RX + 12, T.ty(y0, 2 + i), RW - 24, q[0], { on: 1, now: q[1], wait: L(1, '@busy', 0) + i * 120 }); });
    [['Shop', '8%', '50%', 3, '@eight', 8.22 / 50], ['Database', '3%', '100%', 3, '@three', 0.030], ['Hall', '1%', '100%', 3, '@almost', 0.009], ['k6', '2%', '100%', 5, '@time', 0.021]].forEach(function (q, i) { var cx = RX + 84 + i * 167.3; s += T.dial('d20' + i, cx, 470, 64, { on: 2, now: [q[3] + q[4]], wait: i ? '@one' : '@processor' }, { end: i ? 0 : '', name: q[0], dy: 58, fz: 25 }) + T.tx(cx, 566, q[1], 34, { on: q[3], wait: q[4] }, 'middle', C.OKT, 750); pl['d20' + i] = { turn: 1, start: 0 }; pl['d20' + i][q[3]] = [[q[4], q[5], 700]]; });
    s += T.tx(RX + 148, 494, '50%', 20, { on: 2, wait: '@fifty' }, 'middle', C.BLUE, 750) + T.tx(MID, 390, 'Processor: how busy is each part?', 24, { on: 2, off: 6, wait: '@processor' }, 'middle', INK, 700);
    s += T.one(RX, 588, RW, 'The usual page says: a quiet evening', { on: 4, off: 5, wait: '@usual' }, 'look', { h: 52, z: 25 }) + T.one(RX, 588, RW, 'The test itself is not the problem', { on: 5, off: 6, wait: '@not' }, 'ok', { h: 52, z: 25 });
    s += T.one(RX, 588, 327, 'All parts are free', { on: 6, wait: '@free' }, 'ok', { h: 52, z: 25 }) + T.one(RX + 343, 588, 327, 'All guests wait', { on: 6, wait: '@guests' }, 'bad', { h: 52, z: 25 }) + T.tx(MID, 390, 'The same as the clerks on the phone', 25, { on: 6, wait: '@clerks' }, 'middle', INK, 700);
    return { s: s, dy: 0, go: T.play(6, pl) };
  };
})();
