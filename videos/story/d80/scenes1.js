/* Steps 2 to 5: three jobs for one order, the mail program is down, the second click, what can wait */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, I = k.ident, R = I.R, d = k.d80, OK = d.OK, BAD = d.BAD, NAVY = k.NAVY;
  var JOB = [['cost', 'Payment', '€89.00 taken'], ['tea', 'Tea', 'one pack reserved'], ['mail', 'Email', 'thank you for your order']];
  // a card of a job, large: number, sign, name, a line
  var job = function (i, x, y, w, h, o, line) { return d.card(x, y, w, h, o, k.known(JOB[i][0], x + 58, y + h / 2, 68) + d.tx(x + 108, y + h / 2 - 6, (i + 1) + '  ' + JOB[i][1], 29, { w: 700 }) + d.tx(x + 108, y + h / 2 + 30, line || JOB[i][2], 22, { w: 500, c: d.MUT })); };
  // the same, small, for the side of a terminal. state: ok, bad
  var mini = d.mini = function (i, x, y, w, o, st, o2) { return d.card(x, y, w, 64, o, k.known(JOB[i][0], x + 36, y + 32, 42) + d.tx(x + 68, y + 41, JOB[i][1], 25)) + (st ? part(st === 'ok' ? k.tick(x + w - 34, y + 32) : k.xmark(x + w - 34, y + 32), d.q(o2)) : ''); };

  S[2] = function () {
    var s = '', Y = 112, H = 190;
    s += d.man(d.ING, 420, 420, 3.2, { on: 0, off: 2, now: ['1@ingrid'] }, { pose: 'phone' }, 'Ingrid, customer', 470) + d.man(k.CAST.Peter, 860, 420, 3.2, { on: 1, off: 2, now: ['1@peter'], wait: '@peter' }, { pose: 'stand' }, 'Peter, engineer of the Teashop', 470);
    s += part(R(546, 220, 190, 120, 14, '#F6F8FC', '#8DA3C4', 2) + d.tx(641, 264, 'Order 4711', 26, { a: 'middle', w: 700 }) + d.tx(641, 304, 'an error?', 25, { a: 'middle', c: '#8E4636' }), KP({ on: 1, off: 2, now: ['1@order'], wait: '@order' }));
    s += d.phone(96, Y, 196, H, { on: 2, now: [], wait: 0 }, d.tx(116, Y + 104, '1 tea', 25) + d.tx(116, Y + 136, '€89.00', 25)) + part('<g class="own">' + R(112, Y + 146, 164, 34, 9, '#E3F2E9', OK, 1.8) + '</g>' + d.tx(194, Y + 171, 'Thank you', 22, { a: 'middle' }), KP({ on: 7, now: ['7@answer'], wait: '@answer' }));
    s += d.srv(460, Y, 260, H, 'order page', 'browser', { on: 2, now: ['2@order', '6@order'], wait: 0 }) + d.srv(924, Y, 260, H, 'mail program', 'mail', { on: 5, now: ['5@program', '6@mail'], wait: '@different' });
    s += t.ar('M300,' + (Y + 70) + ' H438', [450, Y + 70], { on: 2, now: ['2@request'], wait: '@request' }) + d.mid(374, Y + 56, 'request', { on: 2, wait: '@request' }, 21);
    s += t.ar('M728,' + (Y + 70) + ' H902', [914, Y + 70], { on: 6, now: ['6@request'], wait: '@sends' }) + d.mid(816, Y + 56, 'request', { on: 6, wait: '@sends' }, 21) + d.glass(816, Y + 112, 1, { on: 6, off: '6@answer', wait: '@stands' }) + t.ar('M916,' + (Y + 112) + ' H742', [730, Y + 112], { on: 6, now: ['6@answer'], wait: '@answer' }, OK, { a: 180 }) + d.mid(822, Y + 146, 'answer', { on: 6, wait: '@answer' }, 21);
    s += t.ar('M452,' + (Y + 112) + ' H314', [302, Y + 112], { on: 7, now: ['7@answer'], wait: '@answer' }, OK, { a: 180 }) + d.mid(378, Y + 146, 'answer', { on: 7, wait: '@answer' }, 21);
    s += d.mid(640, 356, 'Three jobs, one after the other', { on: 3, wait: '@three' }, 26);
    [[3, '@first'], [4, 0], [5, 0]].forEach(function (q, i) { var x = 96 + i * 372, nw = i === 2 ? ['5@email'] : [q[0]]; s += job(i, x, 384, 344, 130, { on: q[0], now: nw, wait: q[1] }, i === 2 ? 'thank you' : 0); if (i) s += t.ar('M' + (x - 26) + ',449 H' + (x - 16), [x - 4, 449], { on: q[0], now: [], wait: q[1] }); });
    [[3, '@money', 96], [4, '@reserves', 468], [6, '@answer', 840]].forEach(function (q) { s += part(k.tick(q[2] + 316, 412), d.q({ on: q[0], wait: L(q[0], q[1], 0) + 500 })); });
    s += d.card(96, 546, 344, 84, { on: 3, now: [], wait: '@money' }, d.tx(120, 597, '€89.00', 30, { w: 700 }) + d.tx(246, 596, 'from Ingrid', 22, { w: 500, c: d.MUT }), d.PALE) + d.card(468, 546, 344, 84, { on: 4, now: [], wait: '@reserves' }, k.known('tea', 510, 588, 52) + d.tx(548, 597, 'this pack: Ingrid', 24), d.PALE) + d.card(840, 546, 344, 84, { on: 5, now: [], wait: '@thank' }, d.envArt(862, 566, 68) + d.tx(948, 597, 'to Ingrid', 24), d.PALE);
    return { s: s, dy: 0 };
  };

  S[3] = function () {
    k.dir = d.DIR; var s = '', X = 96, W = 720, y = function (i) { return 168 + i * 34; }, RX = 846, RW = 338;
    s += t.laptop(236, 118, 440, { on: 0, off: 2, now: ['1@laptop'] }, k.known('tea', 456, 222, 100) + d.tx(456, 328, 'practice shop', 32, { a: 'middle', w: 700 })) + t.term(X, 104, W, 336, d.TT, { on: 2, now: [], wait: 0 });
    s += t.cmd(X + 12, y(0), W - 24, '$ ./practice.sh', { on: 2, now: ['2@first'], wait: '@first' }) + t.cmd(X + 12, y(1), W - 24, 'practice shop: ready. Now type: source practice/env', { on: 2, now: [], wait: '@starts' }) + t.cmd(X + 12, y(2), W - 24, '$ source practice/env', { on: 2, now: ['2@second'], wait: '@second' });
    s += t.typ('c3', X + 12, y(3), W - 24, '$ python order_direct.py ingrid', { on: 3, now: ['3@sends'], wait: '@then' }, L(3, '@sends', 0), 44);
    s += d.lines(X + 12, y(4), W - 24, [['payment  4711  89.00 euros taken', { on: 4, now: ['4@number', '4@money'], wait: '@number' }], ['tea      4711  reserved', { on: 4, now: ['4@tea'], wait: '@tea' }], ['email    4711  ' + d.RD('ERROR: the mail program does not answer'), { on: 5, now: [5], wait: '@does' }, 1], ['answer   500   ' + d.RD('An error happened. Please try again.'), { on: 6, now: ['6@five', '7@try'], wait: '@five' }, 1]], 34);
    // what the shop is made of
    s += d.man(k.CAST.Peter, 930, 392, 3, { on: 0, off: 2, now: ['1@peter'] }, { pose: 'type' }, 'Peter', 430) + [['cost', 'payments', 'lines in a list', '@money'], ['mail', 'emails', 'lines in a list', '@emails']].map(function (q, i) { return d.card(96 + i * 556, 474, 532, 130, { on: 1, off: 3, now: [], wait: q[3] }, k.known(q[0], 166 + i * 556, 539, 76) + d.tx(226 + i * 556, 532, q[1], 30, { w: 700 }) + d.tx(226 + i * 556, 570, q[2], 24, { w: 500, c: d.MUT })); }).join('');
    // the three jobs, and the empty place of the mail program
    [[4, '@money', 'ok'], [4, '@tea', 'ok'], [5, '@answer', 'bad']].forEach(function (q, i) { s += mini(i, RX, 112 + i * 76, RW, { on: 3, now: [], wait: '@order' }, q[2], { on: q[0], wait: q[1] }); });
    s += d.srv(RX, 474, RW, 150, 'mail program', 'mail', { on: 3, now: ['5@mail'], wait: '@not' }, { state: 'dead' }) + d.say(RX + 24, 366, 'not started', { on: 3, wait: '@not' }, 23, { c: '#8E4636' }) + t.ar('M' + (RX + RW / 2) + ',384 V448', [RX + RW / 2, 460], { on: 3, now: [], wait: '@order' }, BAD, { a: 90, dash: '9 8' });
    s += k.exit(166, 548, 500, { on: 6, now: ['6@five'], wait: '@five' }, { z: 88 }) + d.say(250, 540, 'An error in the server', { on: 6, wait: '@means' }, 30) + d.say(250, 580, 'It is not the fault of the browser', { on: 6, wait: '@error' }, 23, { w: 500, c: d.MUT });
    s += part('<rect class="own" x="' + (RX - 12) + '" y="100" width="' + (RW + 24) + '" height="240" rx="20" fill="none" stroke="' + BAD + '" stroke-width="5"/>', d.q({ on: 7, wait: '@full' }));
    return k.typed({ s: s, dy: 0 }, 7);
  };

  S[4] = function () {
    k.dir = d.DIR; var s = '', X = 96, W = 640, y = function (i) { return 168 + i * 34; }, RX = 776, RW = 408, A = '4@list';
    s += t.term(X, 104, W, 300, d.TT, { on: 0, now: [] });
    s += d.lines(X + 12, y(0), W - 24, [['$ ./mailer.sh start', { on: 1, off: A, now: ['1@starts'], wait: '@starts' }], ['mail program: ' + d.GR('up'), { on: 1, off: A, now: [], wait: '@program' }], ['$ python order_direct.py ingrid', { on: 1, off: A, now: ['1@orders'], wait: '@orders' }], ['payment  4712  89.00 euros taken', { on: 2, off: A, now: ['3@number'], wait: 0 }], ['tea      4712  reserved', { on: 2, off: A, now: [], wait: '@three' }], ['email    4712  ' + d.GR('sent'), { on: 2, off: A, now: [], wait: '@jobs' }], ['answer   200   ' + d.GR('Thank you for your order.'), { on: 2, off: A, now: ['2@two'], wait: '@answer' }]], 34);
    s += d.box(X + 12 + 12 * 9 + 7, y(3) - 17, 58, 34, { on: 3, off: A, wait: '@forty' });
    s += d.lines(X + 12, y(0), W - 24, [['$ python look.py payments', { on: 4, now: ['4@list'], wait: '@list' }], ['payments: 2', { on: 4, now: [], wait: '@payments' }], ['  4711  ingrid  89.00 euros', { on: 4, now: ['4@two'], wait: '@payments' }, 1], ['  4712  ingrid  89.00 euros', { on: 4, now: ['4@two'], wait: '@payments' }, 1]], 34);
    // the three jobs are good; then the two numbers
    [0, 1, 2].forEach(function (i) { s += mini(i, RX, 112 + i * 76, RW, { on: 1, off: 3, now: [], wait: '@orders' }, 'ok', { on: 2, off: 3, wait: L(2, ['@three', '@jobs', '@good'][i], 0) }); });
    s += [['4711', 'first click', '3@look'], ['4712', 'second click', 0]].map(function (q, i) { return d.card(RX, 112 + i * 116, RW, 98, { on: 3, now: i ? ['3@forty', '3@new'] : [], wait: i ? '@forty' : 0 }, d.tx(RX + 28, 176 + i * 116, q[0], 42, { w: 700, c: '#1D4FA3' }) + d.tx(RX + 156, 171 + i * 116, q[1], 22, { w: 550 })) + part(d.tx(RX + RW - 24, 172 + i * 116, '€89.00', 25, { a: 'end', w: 700, c: '#8E4636' }), d.q({ on: 4, wait: '@two' })); }).join('');
    s += d.say(RX + RW - 24, 382, '2 × €89.00', { on: 4, wait: '@times' }, 40, { a: 'end', w: 700, c: '#8E4636' });
    var G = d.lift('l4', s, 5, 84); s = G.s;
    [['Why does a late email', 'break a paid order?', 5, '@why', []], ['Why is the second click', 'a new order?', 6, '@why', []]].forEach(function (q, i) { var x = 96 + i * 556; s += d.card(x, 444, 532, 170, { on: q[2], now: i ? ['6@second'] : ['5@why', '7@email'], wait: q[3] }, d.tx(x + 112, 520, q[0], 30, { w: 700 }) + d.tx(x + 112, 562, q[1], 30, { w: 700 })) + k.num(x + 60, 520, i + 1, { on: q[2], wait: q[3] }); });
    s += k.ring(96, 444, 532, 170, 16, { on: 7, wait: '@email' }) + d.pill(1120, 584, 'later', 'blue', { on: 7, wait: '@later' });
    return { s: s, dy: 0, go: d.run(7, [G.go]) };
  };

  S[5] = function () {
    var s = '', q = [['thank you, with no money?', 2, '@cannot', 'now', '@must'], ['the last pack is gone?', 3, '@different', 'now', '@must'], ['one minute later?', 4, '@later', 'later', '@wait']];
    s += d.mid(640, 134, 'What must be ready before the answer?', { on: 1, off: 5, wait: '@which' }, 34);
    q.forEach(function (r, i) { var x = 96 + i * 372, w = 344, m = x + w / 2; s += d.card(x, 176, w, 420, { on: 1, off: 5, now: [r[1]], wait: L(1, '@jobs', 0) + i * 160 }, k.known(['cost', 'tea', 'mail'][i], m, 262, 104) + d.tx(m, 360, ['Payment', 'Tea', 'Email'][i], 36, { a: 'middle', w: 700 })) + d.mid(m, 418, r[0], { on: r[1], off: 5, wait: r[2] }, 25, d.MUT) + d.pill(m, 516, r[3], i === 2 ? 'ok' : 'blue', { on: r[1], off: 5, now: [], wait: r[4] }, 38); });
    // the direct call
    var Y = 130, H = 210, s0 = s; s = '';
    s += d.srv(96, Y, 320, H, 'order page', 'browser', { on: 5, now: ['5@page', '6@both'], wait: 0 }) + d.srv(864, Y, 320, H, 'mail program', 'mail', { on: 5, off: '7@depends', now: ['5@mail', '6@both'], wait: '@mail' }) + d.srv(864, Y, 320, H, 'mail program', 'mail', { on: 7, now: [7], wait: '@depends' }, { state: 'dead' });
    s += t.ar('M428,' + (Y + 105) + ' H838', [852, Y + 105], { on: 5, now: ['5@asks', '5@direct'], wait: '@asks' }, NAVY, { w: 5, k: 1.4 }) + d.glass(640, Y + 105, 1.25, { on: 5, wait: '@waits' }) + d.pill(640, Y + 36, 'direct call', 'blue', { on: 5, now: ['5@direct'], wait: '@direct' }, 29);
    [[256, 0], [1024, 1]].forEach(function (q) { s += part('<circle class="own" cx="' + q[0] + '" cy="386" r="19" fill="#38B26A"/>', d.q({ on: 6, off: q[1] ? '7@depends' : 99, wait: '@both' })) + (q[1] ? part('<circle class="own" cx="' + q[0] + '" cy="386" r="19" fill="#fff" stroke="' + BAD + '" stroke-width="5"/>', d.q({ on: 7, wait: '@depends' })) : ''); });
    s += part('<path class="own" d="M284,386 H996" stroke="#8FC9A6" stroke-width="5" stroke-dasharray="3 14" stroke-linecap="round"/>', d.q({ on: 6, off: '7@depends', wait: '@same' })) + d.mid(640, 430, 'both at the same moment', { on: 6, off: '7@depends', wait: '@moment' }, 28);
    var G = d.lift('l5', s, 7, 76); s = s0 + G.s;
    s += d.card(190, 466, 900, 140, { on: 7, now: ['7@payment'], wait: '@payment' }, k.known('cost', 270, 536, 84) + d.tx(334, 528, 'The payment', 32, { w: 700 }) + d.tx(334, 570, 'fails, because a program is down that it does not need', 25, { w: 550 }), d.RED);
    return { s: s, dy: 0, go: d.run(7, [G.go]) };
  };
})();
