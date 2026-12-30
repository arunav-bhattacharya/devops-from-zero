/* Step 2: twenty copies wait in the live shop. Steps 3 and 4: the bus company, and what each thing is in the cluster. */
(function () {
  var k = KIT, N = k.nodes, F = k.F82, S = k.S, t = k.work, part = k.part, KP = t.KP, C = F.C, R = F.R, L = k.when, tx = k.tx, own = F.own, p = F.p;
  var o = function (n, w, now, off) { return { on: n, off: off, wait: w === undefined ? 0 : w, now: now || [] }; };

  S[2] = function () {
    var s = '', i, W20 = 'wwwwwwwwwwwwwwwwwwww', P5 = 'SSSS SSSS SSSS SSSS SSSS', nm = ['machine 1', 'machine 2', 'machine 3', 'machine 4', 'machine 5'];
    var b = F.big('f2', { y: 232, h: 290, cp: 0, meters: 0, names: nm, wait: 20, waitL: 0, waitX: 12, podW: 43.4, waitH: 66, sg: 5 }, '|11111', { 3: [['@copy', 0, 'S...|11111']], 4: [['@twenty', 0, P5 + '|11111']], 6: [['@new', 0, P5 + '|11111|' + W20]] });
    s += t.who('Sam', 196, 262, 1.55, o(0, 0, ['1@sam'], 2)) + k.duo(340, 122, 844, 'The next morning: why did the recipe not load?', 'Sam looks after the cluster of the shop', o(1, '@wants', ['1@why'], 2), C.GR, 0, o(1, '@looks', [], 2));
    s += k.duoI('cluster', 96, 112, 1088, 'Cluster', 'A group of machines that Kubernetes manages as one', o(2, '@cluster', ['2@cluster'], 3), {}, o(2, '@group', [], 3)) + k.duoI('pod', 96, 112, 1088, 'Pod', 'The small house around one copy of the app', o(3, '@pod', ['3@pod'], 4), {}, o(3, '@small', [], 4)) + k.duo(96, 112, 1088, 'A normal evening', '20 copies on 5 machines', o(4, '@normal', ['4@twenty'], 5), C.GRN, 0, o(4, '@twenty', [], 5));
    s += F.box(96, 112, 1088, 94, o(5, '@autoscaler', ['5@autoscaler'], 7)) + p(k.known('autoscaler', 144, 159, 58) + tx(190, 151, 'Autoscaler', 25, 'start', 700) + tx(190, 185, 'It sets the number of copies', 23, 'start', 600), o(5, '@autoscaler', [], 7)) + k.roll('n2', 1150, 176, [20, 40], 52, { on: 5, off: 7, cls: 'keep', wait: '@autoscaler' }) + F.tx(1064, 170, 'copies:', 24, o(5, '@autoscaler', [], 7), 'end', 650);
    s += part(b.s, { on: 2, cls: 'keep', wait: '@group' }) + F.look(b.G, [0, 0], o(3, '@pod', [], 4)) + p(own(R(340, 240, 844, 230, 16, '#EEF2F9', '#B4C2D8', 2, ' stroke-dasharray="9 7"')) + tx(762, 366, 'The cluster of the shop', 30, 'middle', 650, C.MUT), o(1, '@cluster', [], 2));
    // four minutes of waiting
    var X = function (m) { return 420 + m * 180; }; s += F.tx(96, 588, 'State: Pending', 28, o(6, '@pending', ['6@pending']), 'start', 750, C.BAD) + F.tx(96, 622, 'They wait', 24, o(6, '@wait'), 'start', 650) + p(own('<path d="M' + X(0) + ',584 H' + X(4) + '" stroke="#C9D5E8" stroke-width="12" stroke-linecap="round"/>'), o(6, '@four')) + part('<defs><clipPath id="k2"><rect x="' + (X(0) - 8) + '" y="570" width="736" height="28"/></clipPath></defs><g clip-path="url(#k2)"><g id="l2">' + own('<path d="M' + X(0) + ',584 H' + X(4) + '" stroke="#C4573F" stroke-width="12" stroke-linecap="round"/>') + '</g></g>', { on: 6, cls: 'keep', wait: '@four' }) + [0, 1, 2, 3, 4].map(function (m) { return F.tx(X(m), 628, '20:0' + m, 23, o(6, '@four'), m === 4 ? 'end' : 'middle', 650); }).join('');
    s += k.duoI('alarm', 96, 112, 1088, 'Alarms of last evening: none', 'For Kubernetes, a copy that waits is not an error', o(7, '@alarm', ['7@alarm']), {}, o(7, '@because'));
    return { s: s, dy: 0, go: N.tell(7, [b.act, [F.roll('n2', 2), 0, { 5: [['@forty', 0, 1]] }], [F.move('l2'), [-730, 0], { 6: [['@four', 100, [0, 0], 1500]] }]]) };
  };

  // ---- the bus company in soft 3D: the stop at the left, the depot at the right, and a place near the stop below
  var P = PRO, Q = P.Q, z = 1.4, SEAT = P.VAN.seat, LOOK = P.VAN.look, A = [370, 370], DP = [930, 300], CR = [800, 515], ZD = 1;
  var at = function (c, f, u, v) { var q = Q(0, 0, u, v, 0); return [c[0] + f * q[0], c[1] + f * q[1]]; };
  // a bus that can move: its back, its passengers, its front; drawn at 0, 0. st: which guests can come ([] = nobody)
  var bus = function (id, f, n, oo) { return part('<g id="' + id + '">' + k.draw('VanBack', 0, 0, f) + SEAT.slice(0, n).map(function (q, i) { var a = at([0, 0], f, q[0], q[1]); return '<g id="' + id + 'g' + i + '">' + k.draw('VanGuest', a[0], a[1], f, LOOK[i]) + '</g>'; }).join('') + k.draw('VanFront', 0, 0, f) + '</g>', Object.assign({ cls: 'keep' }, oo)); };
  var man = function (id, i, pt, f, oo) { return part('<g id="' + id + '">' + k.draw('Figure', pt[0], pt[1], f, Object.assign({ pose: i % 3 === 1 ? 'phone' : 'stand' }, LOOK[(i + 3) % 9])) + '</g>', Object.assign({ cls: 'keep' }, oo)); };
  var world = function (pre) {
    var s = part(k.draw('StopGround', A[0], A[1], z, { U0: -110, U1: 90 }) , { on: 0, cls: 'keep' }), d = part(k.draw('StopGround', DP[0], DP[1], ZD, { U0: -130, U1: 130 }) + k.draw('Building', 1124, 270, 1.15, { tone: 'blue' }), { on: 0, cls: 'keep' }), c = part(k.draw('StopGround', CR[0], CR[1], 1, { U0: -80, U1: 80 }), { on: 0, cls: 'keep' });
    return d + c + s;
  };
  F.busAt = { stop: at(A, z, -18, 4), near: at(CR, 1, 0, 2), d1: at(DP, ZD, -78, 2), d2: at(DP, ZD, 62, 2), away: at(DP, ZD, 190, 2) };
  var line = function (n) { return at(A, z, -86 + n * 26, -80); };

  S[3] = function () {
    var s = world('a'), B = F.busAt, i, act = []; 
    s += bus('b3a', z, 8, { on: 0 }); for (i = 0; i < 6; i++) s += man('q3' + i, i, line(i), z * .82, { on: 2, wait: L(2, '@many', 0) + i * 90 });
    s += bus('b3b', 1, 0, { on: 0 }) + bus('b3c', 1, 6, { on: 4, wait: '@one#2' }) + bus('b3d', 1, 0, { on: 3, wait: '@sends' });
    s += part(k.draw('Figure', 1184, 318, 1, { pose: 'phone', top: '#4F7DB8', topD: '#3E6699', hair: '#3A2F2B' }), KP(o(3, '@office')));
    s += part(k.draw('StopPole', at(A, z, 70, -48)[0], at(A, z, 70, -48)[1], z), { on: 0, cls: 'keep' });
    var lb = function (str, x, y, on, w, now, off) { return part(k.label(x, y, str), o(on, w, now || [], off)); };
    s += lb('Bus stop', 200, 560, 0, 0) + lb('Bus: full', 340, 168, 2, '@full', ['2@full'], '6@buses') + lb('Office', 1124, 142, 3, '@office', ['3@office']) + lb('Depot', 740, 176, 3, '@depot') + lb('Empty bus, near the stop', 1040, 560, 4, '@empty', ['4@empty'], '6@buses');
    s += part(F.clockD(1120, 500, 44, 1, '20'), KP(o(3, '@twenty', [], 4))) + F.tx(1120, 576, 'minutes', 24, o(3, '@minutes', [], 4), 'middle', 700);
    for (i = 0; i < 8; i++) act.push([F.show('b3ag' + i), 0, { 1: [['@each', i * 110, 1]], 6: [['@back', 0, 0]] }]); for (i = 0; i < 6; i++) { act.push([F.show('b3cg' + i), 0, { 5: [['@gets', i * 90, 1]], 6: [['@back', 0, 0]] }]); act.push([F.show('q3' + i), 1, { 5: [['@gets', i * 90, 0]] }]); }
    act.push([F.move('b3a'), B.stop, { 6: [['@buses', 0, B.stop.concat(0), 400]] }], [F.move('b3b'), B.d1, {}], [F.move('b3c'), B.near, { 6: [['@buses', 0, B.near.concat(0), 400]] }], [F.move('b3d'), B.d2, { 3: [['@way', 0, B.away, 1700], ['@minutes', 300, B.away.concat(0), 300]], 5: [['@sends', -20, B.d2.concat(0), 20], ['@sends', 60, B.d2, 200], ['@sends', 400, B.away, 1500], ['@depot', 500, B.away.concat(0), 300]], 6: [['@back', 0, B.d2, 400]] }]);
    return { s: s, dy: 0, go: N.tell(6, act) };
  };

  S[4] = function () {
    var s = '', B = F.busAt, i, act = [], w4 = part(world('b'), { on: 0, off: 4, cls: 'keep' }), pole = part(k.draw('StopPole', at(A, z, 70, -48)[0], at(A, z, 70, -48)[1], z), { on: 0, off: 4, cls: 'keep' });
    s += w4 + bus('b4a', z, 8, { on: 0, off: 4 }) + bus('b4b', 1, 0, { on: 0, off: 4 }) + bus('b4c', 1, 0, { on: 0, off: 4 }) + pole;
    act.push([F.move('b4a'), B.stop, {}], [F.move('b4b'), B.d1, {}], [F.move('b4c'), B.near, {}]);
    var pair = function (cx, y, a, b, n, w1, w2) { var w = Math.max(k.tw2(a, 23, 650), k.tw2(b, 24, 700)) + 40; return F.box(cx - w / 2, y, w, 84, o(n, w1, [n + w1], 4)) + F.tx(cx, y + 29, a, 23, o(n, w1, [], 4), 'middle', 650) + F.tx(cx, y + 66, '= ' + b, 24, o(n, w2, [], 4), 'middle', 700, C.BLUE); };
    s += pair(200, 540, 'A passenger', 'a copy of the app', 1, '@passenger', '@copy') + pair(340, 104, 'A bus', 'a machine', 1, '@bus', '@machine') + pair(1050, 432, 'The office', 'a program that orders', 2, '@office', '@program') + pair(690, 130, 'The depot', 'the cloud', 2, '@depot', '@cloud') + pair(1040, 522, 'The empty bus', 'the reserve', 3, '@empty', '@reserve') + F.say(500, 612, 'The shop did not have one', o(3, '@shop', [], 4), 1);
    // the difference: a person can stand, a copy cannot
    var f = 1.9, c = [360, 380], st = at([0, 0], f, 38, -6); s += F.box(96, 100, 532, 500, o(4, 0, ['4@bus'])) + F.tx(124, 146, 'A full bus', 27, o(4, 0), 'start', 700) + part('<g transform="translate(' + c[0] + ' ' + c[1] + ')">' + k.draw('VanBack', 0, 0, f) + SEAT.map(function (q, i) { var a = at([0, 0], f, q[0], q[1]); return k.draw('VanGuest', a[0], a[1], f, LOOK[i]); }).join('') + '<g id="st4">' + k.draw('Figure', st[0], st[1] - 10 * f, f * .92, { pose: 'stand', top: '#C9A24A', topD: '#A8842F', hair: '#4A3325' }) + '</g>' + k.draw('VanFront', 0, 0, f) + '</g>', { on: 4, cls: 'keep' }) + p(k.label(500, 186, 'This one stands', [c[0] + st[0] + 6, c[1] + st[1] - 74 * f]), o(4, '@stand')) + F.tx(362, 560, 'One person can stand', 28, o(4, '@stand', ['4@stand']), 'middle', 700, C.SAND); act.push([F.show('st4'), 0, { 4: [['@stand', 0, 1]] }]);
    s += F.box(652, 100, 532, 500, o(5, 0, ['5@machine'])) + F.tx(680, 146, 'A full machine', 27, o(5, 0), 'start', 700) + p('<g transform="translate(680 168)">' + k.rack(476, 210, '', 'machine') + '</g>' + [0, 1, 2, 3].map(function (i) { return '<g transform="translate(' + (706 + i * 107) + ' 222)">' + F.pod('S', 101, 132) + '</g>'; }).join(''), o(5, 0)) + p('<g transform="translate(706 414)">' + F.pod('w', 101, 110) + '</g>', o(5, '@never')) + F.tx(830, 462, 'It stays outside', 28, o(5, '@never', [], 99), 'start', 700, C.BAD) + F.tx(830, 500, 'It never gets in', 24, o(5, '@never'), 'start', 600);
    s += F.tx(918, 570, 'What is a seat on a computer?', 27, o(5, '@seat', ['5@seat']), 'middle', 750, C.BLUE);
    return { s: s, dy: 0, go: N.tell(5, act) };
  };
})();
