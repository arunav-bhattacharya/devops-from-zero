/* Steps 6 to 9: the slip on the rail, the cook is away, what a queue is, a queue on the laptop */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, I = k.ident, R = I.R, d = k.d80, OK = d.OK, BAD = d.BAD, NAVY = k.NAVY, rs = d.rest, at = rs.at, F = rs.F, COOK = { who: 'work', nr: 1 }, WAIT = { who: 'work2', nr: 1 }, D = k.tokd;
  var fig = function (id, look, u, v, o, f) { var p = at(u, v); return part('<g id="' + id + '">' + k.halo(p[0], p[1], 50, 22) + k.draw('Figure', p[0], p[1], F * .92, Object.assign({ pose: 'stand' }, look, f)) + '</g>', KP(o)); };
  var rel = function (a, b) { return [b[0] - a[0], b[1] - a[1]]; };
  // a fish on a plate
  var fish = function (i, o) { var b = at(rs.TB[i][0], rs.TB[i][1], 27); return rs.dish(i, 'plate', o) + part('<path class="own" d="M' + (b[0] - 20) + ',' + (b[1] - 6) + ' q12,-10 24,0 l8,-5 v10 l-8,-5 q-12,10 -24,0 Z" fill="#8FA9C4" stroke="#5B7394" stroke-width="1.400" stroke-linejoin="round"/>', d.q(o)); };

  S[6] = function () {
    var s = '', C0 = [-14, 46], W0 = [-62, -10], W1 = [-104, -8], H = rs.hook(-40), pc = at(C0[0], C0[1]), pw = at(W0[0], W0[1]), hand = [pw[0] + 14, pw[1] - 116], pk = at(-52, 46), hk = [pk[0] - 62, pk[1] - 112], ch = [pc[0] + 18, pc[1] - 104];
    s += rs.room({ on: 0 }) + fig('c6', COOK, C0[0], C0[1], { on: 0, now: ['2@cook', '4@cook'] });
    s += fig('k6', WAIT, -52, 46, { on: 2, off: 3, now: ['2@waiter'], wait: '@waiter' }) + rs.pass({ on: 0 });
    s += rs.note('n6', H[0], H[1], '4', { on: 1, wait: '@writes' }) + rs.note('m6', H[0], H[1], '7', { on: 5, wait: '@only' }, ['#DCE8FC', '#2F6FD8']);
    s += fig('w6', WAIT, W0[0], W0[1], { on: 0, off: '2@waiter', now: ['1@waiter'] }) + fig('v6', WAIT, W0[0], W0[1], { on: 3, now: ['3@waiter'], wait: 0 });
    [0, 1, 2].forEach(function (i) { s += rs.guest(i, { on: 0 }) + rs.num(i, [4, 7, 2][i], { on: 1, wait: '@table' }); var g = at(rs.TB[i][0] - 40, rs.TB[i][1] + 4); s += rs.face(g[0] - 34, g[1] - 116, 19, BAD, { on: 2, off: 3, wait: L(2, '@all', 0) + i * 200 }); });
    var q = at(-52, 46); s += rs.face(q[0], q[1] - 176, 22, BAD, { on: 2, off: 3, wait: '@until' });
    s += t.tag('Cook', pc[0] + 74, pc[1] - 128, { on: 0, now: [] }) + t.tag('Waiter', 634, 168, { on: 0, off: 2, now: [] });
    // the slip, large
    s += d.slip('', 110, 150, 'table 4', { on: 1, now: ['1@slip', '3@slip', '5@slip'], wait: '@writes' }, { w: 230, h: 160, z: 40, sub: 'soup', sz: 32 });
    s += d.say(100, 480, 'The waiter waits', { on: 2, off: '2@all', wait: '@until' }, 27, { c: '#8E4636' }) + d.say(100, 480, 'All guests wait too', { on: 2, off: 3, wait: '@all' }, 27, { c: '#8E4636' }) + d.say(100, 480, 'The slip waits on the rail', { on: 3, off: 4, wait: '@rail' }, 25, { c: '#2B6B49' }) + d.say(100, 480, 'Only the slip waits', { on: 5, wait: '@only' }, 29, { c: '#1D4FA3' });
    return { s: s, dy: 0, go: d.run(5, [
      d.track('n6', rel(H, hand).concat(1), { 2: [['@waiter'].concat(rel(H, hk), 1, 1)], 3: [[0].concat(rel(H, hand), 1, 1), ['@hangs', 0, 0, 1, 700]], 4: [['@takes', ch[0] - H[0], ch[1] - H[1], 1, 700]] }),
      d.track('v6', [0, 0, 1], { 3: [['@goes'].concat(rel(pw, at(W1[0], W1[1])), 1, 900)] }), d.track('c6', [0, 0, 1], {}), d.track('k6', [0, 0, 1], {}), d.track('w6', [0, 0, 1], {}), d.track('m6', [0, 0, 1], {})]) };
  };

  S[7] = function () {
    var s = '', C0 = [-14, 46], DO = [-100, 66], pc = at(C0[0], C0[1]), U = [-50, -4, 42], Hk = U.map(rs.hook), N = [['4', 'table 4: soup', '@four'], ['7', 'table 7: fish', '@seven'], ['2', 'table 2: soup', '@two']], go = [], off = { off: 6 }, O = function (o) { return Object.assign({ off: 6 }, o); };
    s += rs.room(O({ on: 0 })) + fig('c7', COOK, C0[0], C0[1], O({ on: 0, now: ['1@cook', '3@cook'] })) + rs.pass(O({ on: 0 }));
    N.forEach(function (q, i) { s += rs.note('n7' + i, Hk[i][0], Hk[i][1], q[0], O({ on: 2, wait: q[2] })); var u = L(3, '@takes', 0) + i * 480; go.push(d.track('n7' + i, [0, 0, 1], { 3: [[u, pc[0] + 18 - Hk[i][0], pc[1] - 104 - Hk[i][1], 1, 300], [u + 320, pc[0] + 18 - Hk[i][0], pc[1] - 104 - Hk[i][1], 0, 120]] })); });
    s += fig('w7', WAIT, -92, -8, O({ on: 0, now: ['2@waiter'] }));
    [0, 1, 2].forEach(function (i) { s += rs.guest(i, O({ on: 0 })) + rs.num(i, N[i][0], O({ on: 0 })); var o = O({ on: 3, wait: L(3, '@takes', 0) + 500 + i * 480 }); s += i === 1 ? fish(1, o) : rs.dish(i, 'soup', o); });
    s += t.tag('The cook is away', pc[0] + 60, pc[1] - 96, { on: 1, off: 3, now: ['1@minutes'], wait: '@minutes' });
    // the slips as a list
    N.forEach(function (q, i) { s += d.card(96, 116 + i * 78, 306, 64, { on: 2, off: 6, now: [], wait: q[2] }, d.tx(120, 157 + i * 78, q[1], 26)) + t.ok(372, 148 + i * 78, { on: 3, off: 6, wait: L(3, '@takes', 0) + 500 + i * 480 }); });
    s += d.say(100, 390, 'Nobody orders again', { on: 4, off: 5, wait: '@nobody' }, 27, { c: '#2B6B49' });
    // the other way: a small picture beside the room
    s += d.card(96, 366, 306, 268, { on: 5, off: 6, now: ['5@direct'], wait: '@direct' }, d.tx(120, 404, 'With a direct call', 25, { w: 700 }), d.RED) + d.man(WAIT, 170, 602, 2, { on: 5, off: 6, now: [], wait: '@stands' }, { pose: 'stand' }) + part('<g class="own"><path d="M320,462 a20,20 0 1 1 .1,0 M290,580 V508 q0,-28 30,-28 q30,0 30,28 V580" fill="none" stroke="#A9B4C8" stroke-width="3" stroke-dasharray="8 7"/></g>' + d.tx(320, 614, 'no cook', 22, { a: 'middle', c: d.MUT }), d.q({ on: 5, off: 6, wait: '@empty' })) + part(k.bubble(236, 422, 'Error', 184), d.q({ on: 5, off: 6, wait: '@error' }));
    // the difference
    s += d.slip('', 160, 210, 'table 4', { on: 6, now: ['6@slip'], wait: 0 }, { w: 380, h: 270, z: 60, sub: 'soup', sz: 48 }) + d.say(350, 560, 'a paper slip: 1 ×', { on: 6, wait: '@one#2' }, 38, { a: 'middle', w: 700 });
    s += part('<g class="own">' + R(740, 210, 380, 270, 12, '#F6F8FC', '#8EA3C6', 3, '12 10') + '</g>' + d.tx(930, 392, '?', 130, { a: 'middle', c: '#1D4FA3', w: 700 }) + d.tx(930, 560, 'in a computer: ? ×', 38, { a: 'middle', w: 700 }), d.q({ on: 6, wait: '@computer' }));
    var out = rel(pc, at(DO[0], DO[1])); go.push(d.track('c7', [0, 0, 1], { 1: [['@out', out[0], out[1], 1, 800], [L(1, '@out', 0) + 820, out[0], out[1], 0, 200]], 3: [[0, out[0], out[1], 1, 160], ['@comes', 0, 0, 1, 700]] }), d.track('w7', [0, 0, 1], {}));
    return { s: s, dy: 0, go: d.run(6, go) };
  };

  S[8] = function () {
    var s = '', Y = 124, QX = 410, QW = 460, SY = Y + 52, X = [QX + 34, QX + 178, QX + 322], go = [];
    s += d.srv(96, Y, 240, 260, 'order page', 'browser', { on: 0, off: '2@memory', now: ['1@order'] }) + d.srv(944, Y, 240, 260, 'mail program', 'mail', { on: 0, now: ['1@mail', '4@takes'] });
    s += d.dash(QX, Y + 20, QW, 180, { on: 1, off: '3@own', wait: '@rail' }) + d.mid(640, Y + 122, 'a rail?', { on: 1, off: '3@own', wait: '@rail' }, 38, d.MUT);
    // the memory of the order page
    var mem = function (o, dead) { return part('<g transform="translate(96 ' + Y + ')">' + k.rack(240, 260, dead ? 'dead' : '') + '</g>' + d.tx(216, Y + 233, dead ? 'restart' : 'order page', 23, { a: 'middle', c: dead ? '#8E4636' : 0 }), d.q(o)); };
    s += mem({ on: 2, off: '2@restarts', wait: '@memory' }) + mem({ on: 2, off: 3, wait: '@restarts' }, 1) + part(d.tx(216, Y + 82, 'its memory', 22, { a: 'middle' }), d.q({ on: 2, off: 3, wait: '@memory' })) + d.srv(96, Y, 240, 260, 'order page', 'browser', { on: 3, now: ['4@one'], wait: 0 });
    [0, 1, 2].forEach(function (i) { s += part(d.slipArt(122 + i * 66, Y + 112, String(4711 + i).slice(2), { w: 56, h: 72, z: 25 }), d.q({ on: 2, off: '2@gone', wait: L(2, '@memory', 0) + 200 + i * 130 })); });
    s += d.mid(216, Y + 160, 'empty', { on: 2, off: 3, wait: '@gone' }, 27, '#8E4636');
    // the queue
    s += d.rail(QX, Y, QW, 200, '', { on: 3, off: '5@queue', now: ['3@program'], wait: '@own' }) + d.rail(QX, Y, QW, 200, 'queue', { on: 5, now: ['5@queue'], wait: '@queue' }) + d.mid(640, 372, 'a program of its own', { on: 3, off: '6@sqs', wait: '@own' }, 24, d.MUT);
    s += t.ar('M344,' + (Y + 98) + ' H388', [402, Y + 98], { on: 4, now: ['4@puts'], wait: '@puts' }, NAVY, { w: 4 }) + t.ar('M878,' + (Y + 98) + ' H920', [936, Y + 98], { on: 4, now: ['4@takes'], wait: '@takes' }, NAVY, { w: 4 });
    s += d.slip('a8', X[1], SY, '4711', { on: 4, now: ['4@work'], wait: '@puts' }); go.push(d.track('a8', [216 - 52 - X[1], 40, 1], { 4: [['@puts', 0, 0, 1, 900], ['@takes', 1064 - 52 - X[1], 40, 1, 900], [L(4, '@takes', 0) + 950, 1064 - 52 - X[1], 40, 0, 200]], 5: [[0, 0, 0, 0, 10], ['@place', 0, 0, 1, 200]] }));
    var G = d.lift('l8', s, 6, 100); s = G.s; go.push(G.go);
    s += part(k.known('sqs', 446, 426, 78) + d.tx(502, 418, 'Amazon SQS', 32, { w: 700 }) + d.tx(502, 454, 'Simple Queue Service', 25, { w: 550, c: d.MUT }), d.q({ on: 6, wait: '@sqs' }));
    // three data centres with a copy each
    [0, 1, 2].forEach(function (i) { var x = 150 + i * 340, o = { on: 7, now: [], wait: L(7, '@more', 0) + i * 160 }, a = i === 1 ? Object.assign({ off: '7@dead' }, o) : o, r = function (o, st) { return part(I.hl(x, 494, 300, 146, 16) + '<g transform="translate(' + x + ' 494)">' + k.rack(300, 146, st) + '</g>' + d.tx(x + 128, 576, 'data', 24) + d.tx(x + 128, 606, 'centre ' + (i + 1), 24), KP(o)); };
      s += r(a) + (i === 1 ? r({ on: 7, now: [], wait: '@dead' }, 'dead') : '') + part(d.slipArt(x + 28, 552, '4711', { w: 80, h: 66, z: 24 }), d.q(i === 1 ? a : o)); if (i === 1) s += t.no(x + 68, 588, { on: 7, wait: '@dead' }); });
    return { s: s, dy: 0, go: d.run(7, go) };
  };

  S[9] = function () {
    k.dir = d.DIR; var s = '', X = 96, W = 700, y = function (i) { return 168 + i * 34; }, cx = X + 12 + 12, TX = 830, TW = 354;
    s += t.laptop(130, 130, 480, { on: 1, off: 3, now: ['1@shop', '2@laptop'], wait: '@practice' }, d.tx(370, 190, 'practice shop', 28, { a: 'middle', w: 700 })) + part(k.known('sqs', 222, 290, 90, { c: '#6E7686' }) + d.tx(284, 282, 'moto', 40, { w: 700 }) + d.tx(284, 322, 'answers like AWS', 25, { w: 550, c: d.MUT }), d.q({ on: 2, off: 3, wait: '@moto' })) + d.mid(370, 382, 'a queue service', { on: 1, off: 3, wait: '@queue' }, 25);
    s += part(k.known('cloud', 960, 240, 150, { c: '#A9B9D6' }) + d.tx(960, 366, 'AWS', 40, { a: 'middle', w: 700, c: d.MUT }), d.q({ on: 1, off: 3, wait: '@account' })) + part('<path class="own" d="M664,240 H852" stroke="#A9B4C8" stroke-width="5" stroke-dasharray="12 10"/>' + k.xmark(758, 240), d.q({ on: 1, off: 3, wait: '@account' })) + d.mid(640, 560, 'No account', { on: 1, off: 3, wait: '@account' }, 42);
    var s1 = s; s = t.term(X, 104, W, 300, d.TT, { on: 3, now: [], wait: 0 }) + d.lines(X + 12, y(0), W - 24, [['$ echo $AWS_ENDPOINT_URL', { on: 3, off: 4, now: ['3@address'], wait: '@look' }], [d.BL('http://localhost:5070'), { on: 3, off: 4, now: [], wait: '@commands' }]], 34) + d.box(cx + 12 * 7 - 4, y(1) - 17, 12 * 9 + 8, 34, { on: 3, off: 4, wait: '@localhost' });
    s += d.card(X, 440, W, 130, { on: 3, off: 4, now: [], wait: '@localhost' }, k.known('laptop', 166, 505, 78) + d.tx(226, 498, 'localhost', 32, { w: 700 }) + d.tx(226, 538, 'this same computer, not the cloud', 25, { w: 550, c: d.MUT }));
    s += d.lines(X + 12, y(0), W - 24, [['$ EMAILS=$(aws sqs create-queue \\', { on: 4, now: ['4@asks'], wait: '@asks' }], ['    --queue-name emails \\', { on: 4, now: ['4@name'], wait: '@asks' }], ['    --attributes VisibilityTimeout=10 \\', { on: 4, now: ['5@setting'], wait: '@asks' }], ['    --query QueueUrl --output text)', { on: 4, now: ['6@answer'], wait: '@asks' }], ['$ echo $EMAILS', { on: 6, now: ['6@variable'], wait: '@address' }], [d.BL('http://localhost:5070/123456789012/emails'), { on: 6, now: ['6@address'], wait: '@address' }]], 34);
    s += d.box(cx + 12 * 17 - 4, y(2) - 17, 12 * 20 + 8, 34, { on: 5, off: 6, wait: '@ten' }, '#E0B04E');
    s += d.rail(TX, 104, TW, 200, 'emails', { on: 4, now: ['4@queue', '7@queue'], wait: '@queue' }, { sqs: 1 }) + d.mid(TX + TW / 2, 220, 'empty', { on: 4, wait: '@emails' }, 25, d.MUT);
    s += d.card(TX, 330, TW, 74, { on: 5, now: [], wait: '@ten' }, d.mono(TX + 24, 375, '10', 30) + d.tx(TX + 76, 376, 'explained later', 23, { w: 550, c: d.MUT }), d.YEL);
    var G = d.lift('l9', s, 6, 66); s = s1 + G.s;
    s += d.card(X, 440, 532, 180, { on: 6, now: ['6@variable'], wait: '@keeps' }, d.mono(124, 504, '$EMAILS', 34) + d.tx(124, 548, 'a name for the long address', 25, { w: 550 }) + d.tx(124, 584, 'of the queue', 25, { w: 550 }));
    s += d.card(652, 440, 532, 180, { on: 7, now: ['7@role'], wait: '@real' }, k.known('role', 722, 530, 84) + d.tx(782, 502, 'On the real AWS', 25, { w: 550, c: d.MUT }) + d.tx(782, 542, 'a role: may use', 29, { w: 700 }) + d.tx(782, 578, 'the queue emails', 29, { w: 700 }));
    return { s: s, dy: 0, go: d.run(7, [G.go]) };
  };
})();
