/* Steps 5 and 6: the hotel with three floors, its painters and its two night porters, and what each thing is in the cluster. */
(function () {
  var k = KIT, N = k.nodes, F = k.F78, S = k.S, t = k.work, part = k.part, KP = t.KP, C = F.C, L = k.when, tx = k.tx, E = 'cubic-bezier(.45,0,.2,1)';
  // a way of a person: stops = [[x, y] or 'lift' jumps]; keys for k.fly. 0 = the person is away for a moment (in the lift)
  var ride = function (H, id, mv, from, to, at, f1, f2, ms) { if (!mv) { k.fly(id, false, [[0, to, 1]]); return; } var a = H.lift(f1), b = H.lift(f2), d = ms || 700; k.fly(id, mv, [[0, from, 1], [at, from, 1, E], [at + d, a, 1], [at + d + 160, a, 0], [at + d + 161, b, 0], [at + d + 560, b, 0], [at + d + 700, b, 1, E], [at + 2 * d + 700, to, 1]]); };
  var put = function (id, p, on) { k.fly(id, false, [[0, p, on === 0 ? 0 : 1]]); }, walk = function (id, mv, from, to, at, ms, end) { if (!mv) { put(id, to, end); return; } k.fly(id, mv, [[0, from, 1], [at, from, 1, E], [at + ms, to, 1]].concat(end === 0 ? [[at + ms + 200, to, 0]] : [])); };

  S[5] = function () {
    var H = F.hotel('h5', { on: 0 }), W = F.WHO, s = H.s, RX = 728, RW = 456;
    s += H.man('p5b', W.p2, 0, { on: 0 }) + H.counter + H.sign(1, { on: 2, now: ['2@sign'], wait: '@sign' });
    s += H.man('g5a', W.a, 'Guest', { on: 0 }, { bag: 1 }) + H.man('g5b', W.b, 'Guest', { on: 0 }, { bag: 1 }) + H.man('w5a', { who: 'site', nr: 1 }, 'Painters', { on: 1, wait: '@paint' }, { paint: 1 }) + H.man('w5b', { who: 'work2', nr: 2 }, 0, { on: 1, wait: '@paint' }, { paint: 1 }) + H.man('p5a', W.p1, 'Porter', { on: 5, wait: '@porters' }, { bag: 1 });
    s += part('<g class="own"><rect x="' + (H.desk[0] - 40) + '" y="' + (H.desk[1] - 148) + '" width="80" height="28" rx="8" fill="#fff" stroke="#8DA3C4" stroke-width="1.600"/></g>' + tx(H.desk[0], H.desk[1] - 127, 'Porter', 20, 'middle', 650), KP({ on: 5, off: 6, now: [], wait: '@porters' }));
    s += k.duo(RX, 134, RW, 'New paint, floor by floor', 'The hotel stays open', { on: 1, off: 2, now: ['1@floor'], wait: '@floor' }, C.GR, 0, { on: 1, off: 2, wait: '@open' }) + k.duo(RX, 134, RW, '1. A sign at the lift', 'No new guests here', { on: 2, now: ['2@sign'], wait: '@first' }, C.GR, 0, { on: 2, wait: '@no' }) + k.duo(RX, 242, RW, '2. The guests move', 'To a different floor', { on: 3, off: 5, now: ['3@guests'], wait: '@guests' }, C.GR, 0, { on: 3, off: 5, wait: '@different' }) + k.duo(RX, 350, RW, '3. The painters come', 'Now the floor is empty', { on: 4, off: 5, now: ['4@painters'], wait: '@painters' }, C.GR, 0, { on: 4, off: 5, wait: '@empty' });
    s += F.sheet(RX, 246, RW, 164, { on: 5, now: ['5@rule'], wait: '@house' }) + F.tx(RX + 28, 290, 'The house rule', 26, { on: 5, wait: '@house' }, 'start', 700, C.BLUE) + F.tx(RX + 28, 336, 'One porter is always', 27, { on: 5, wait: '@one#2' }, 'start', 650) + F.tx(RX + 28, 374, 'at the desk', 27, { on: 5, wait: '@always' }, 'start', 650);
    var A1 = H.at(1, 1), B1 = H.at(1, 2), A2 = H.at(2, 1), B3 = H.at(3, 2), P2 = H.at(2, 0), P3 = H.at(3, 0), DK = H.desk, SIDE = [DK[0] - 118, DK[1] + 12];
    return { s: s, dy: 0, go: (function () { var go = {}, i; for (i = 0; i <= 6; i++) (function (n) { go[n] = function (mv) {
      if (n === 3 && mv) { var a = L(3, '@guests', 0); ride(H, 'g5a', mv, A1, A2, a, 1, 2); ride(H, 'g5b', mv, B1, B3, a + 350, 1, 3); } else { put('g5a', n < 3 ? A1 : A2); put('g5b', n < 3 ? B1 : B3); } k.see('g5ab', n >= 3); k.see('g5bb', n >= 3);
      if (n === 4) { var p = L(4, '@painters', 0); walk('w5a', mv, H.hall(1), A1, p - 500, 900); walk('w5b', mv, H.hall(0), B1, p - 700, 700); } else { put('w5a', n < 4 ? H.hall(1) : A1); put('w5b', n < 4 ? H.hall(0) : B1); }
      H.paint(mv && n === 4, n < 4 ? [] : n === 4 && mv ? [] : [1], n === 4 ? [[L(4, '@come', 0) + 500, [1], 900]] : []);
      // the first porter changes the room and comes to the desk; then the second one goes
      if (n === 6 && mv) { k.fly('p5a', mv, [[0, P2, 1, E], [500, H.lift(2), 1], [620, H.lift(2), 0], [640, H.lift(3), 0], [820, H.lift(3), 1, E], [1300, P3, 1], [1500, P3, 1, E], [1900, H.lift(3), 1], [2000, H.lift(3), 0], [2020, H.lift(1), 0], [2200, H.lift(1), 1, E], [3300, SIDE, 1]]); k.fly('p5b', mv, [[0, DK, 1], [3300, DK, 1], [3500, DK, 1, E], [4100, H.door, 1]]); k.fade('p5ab', mv, 1400, 0, 60); }
      else { put('p5a', n === 6 ? SIDE : P2); put('p5b', n === 6 ? H.door : DK); k.see('p5ab', n < 6); } }; })(i); return go; })() };
  };

  S[6] = function () {
    var H = F.hotel('h6', { on: 0 }), W = F.WHO, s = H.s, RX = 728, RW = 456, pair = function (i, a, b, icon, n, w1, w2) { var y = 108 + i * 80; return F.box(RX, y, RW, 70, { on: n, now: [n + w1], wait: w1 }) + F.tx(RX + 20, y + 43, a, 23, { on: n, wait: w1 }, 'start', 650) + F.tx(RX + 168, y + 43, '=', 27, { on: n, wait: w2 }, 'middle', 700, C.MUT) + part(k.known(icon, RX + 212, y + 35, 42) + tx(RX + 244, y + 43, b, 23, 'start', 700, C.BLUE), KP({ on: n, now: [], wait: w2 })); };
    s += pair(0, 'A floor', 'A machine', 'node', 1, '@floor', '@machine') + pair(1, 'A guest', 'A copy of an app', 'pod', 1, '@guests', '@copies') + pair(2, 'Two porters', 'Two order apps', 'orders', 2, '@porters', '@copies') + pair(3, 'House rule', 'One must answer', 'document', 2, '@one', '@must');
    s += H.man('p6b', W.p2, 'Porter 2', { on: 0 }, { bag: 1 }) + H.counter + H.man('p6a', W.p1, 'Porter 1', { on: 0 }, { bag: 1 }) + H.man('g6a', W.a, 'Guest', { on: 0 }, { bag: 1 }) + H.man('g6b', W.b, 'Guest', { on: 0 });
    s += part('<g class="own"><rect x="' + (H.X + 178) + '" y="' + (H.fy(1) + 58) + '" width="340" height="50" rx="12" fill="#fff" stroke="#8DA3C4" stroke-width="2"/></g>' + tx(H.X + 348, H.fy(1) + 92, 'Both rooms: on floor 1', 25, 'middle', 700), KP({ on: 3, off: 4, now: [], wait: '@rooms' })) + F.say(H.desk[0] - 40, H.desk[1] - 88, 'Nobody is at the desk', { on: 3, off: 4, now: [], wait: '@left' }, 1);
    var cb = function (id, f, p, nm) { var a = H.at(f, p); return part(N.copy(id, a[0] - 77, a[1] - 134, 154, 132, { name: nm, app: 'orders', icon: 'orders' }), { on: 5, cls: 'keep', wait: 0 }); }; s += cb('c6a', 2, 1, 'k4w2p') + cb('c6b', 3, 1, 't6b8n');
    s += F.tx(H.at(2, 2)[0] - 66, H.fy(2) + 86, 'It ends', 24, { on: 5, off: '5@new', wait: '@ends' }, 'start', 700, C.MUT);
    var A2 = H.at(2, 1), A3 = H.at(3, 0), B3 = H.at(3, 2), DK = H.desk, HL = [DK[0] - 128, DK[1] + 12], T1 = N.tell(5, [[function (mv, a, K) { N.copyTo('c6a', mv, a, K); }, '.', { 5: [[0, 0, 'R'], ['@ends', 0, 'E'], ['@new', 0, '.']] }], [function (mv, a, K) { N.copyTo('c6b', mv, a, K); }, '.', { 5: [['@starts', 0, 'S'], ['@machine', 500, 'R']] }]]), go = {}, i;
    for (i = 0; i <= 5; i++) (function (n) { go[n] = function (mv) { T1[n](mv); H.paint(false, []);
      if (n === 3 && mv) { var a = L(3, '@left', 0) - 300; k.fly('p6a', mv, [[0, HL, 1], [a, HL, 1, E], [a + 900, H.lift(1), 1], [a + 1050, H.lift(1), 0]]); k.fly('p6b', mv, [[0, DK, 1], [a, DK, 1, E], [a + 1200, H.lift(1), 1], [a + 1350, H.lift(1), 0]]); } else { put('p6a', HL, n < 3 ? 1 : 0); put('p6b', DK, n < 3 ? 1 : 0); }
      k.see('p6ab', n === 3); k.see('p6bb', n === 3); k.see('g6ab', n >= 4); put('g6b', B3); if (n === 4 && mv) ride(H, 'g6a', mv, A2, A3, L(4, '@guest', 0), 2, 3); else put('g6a', n < 4 ? A2 : A3); }; })(i);
    s += F.say(H.lift(3)[0] + 292, H.fy(3) + 92, 'Still the same guest', { on: 4, off: 5, now: [], wait: '@same' }, 0);
    return { s: s, dy: 0, go: go };
  };
})();
