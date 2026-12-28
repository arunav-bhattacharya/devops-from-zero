/* Steps 5 to 7: the restaurant and its laundry, one time, and what a managed database is. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, V = k.V79, db = k.db, o = V.o, P = PRO, Q = P.Q;
  var F = 1.62, RX = 436, RY = 414, at = function (u, v, z) { var p = Q(0, 0, u, v, z || 0); return [RX + F * p[0], RY + F * p[1]]; };
  var man = function (look, u, v, q) { var p = at(u, v); return V.p(k.halo(p[0], p[1], 44, 18) + k.draw('Figure', p[0], p[1], F * .98, look), q); };
  var COOK = { who: 'work', nr: 1 }, COOK2 = { who: 'cu17', nr: 1 }, WAIT = { who: 'work2', nr: 1 };
  var SP = function (u, v) { var p = at(u, v, 52); return '<g class="own"><circle cx="' + (p[0] - 5) + '" cy="' + p[1] + '" r="5.500" fill="#77757C"/><circle cx="' + (p[0] + 6) + '" cy="' + (p[1] + 11) + '" r="4" fill="#8A8680"/><circle cx="' + (p[0] + 2) + '" cy="' + (p[1] + 24) + '" r="4.500" fill="#77757C"/></g>'; };
  var lab = function (u, v, s, q) { var p = at(u, v, 100); return V.p(k.label(p[0], p[1], s), q); };

  S[5] = function () {
    var s = '', T = {}, W = at(74, -34), RXX = 1000, U = [[-56, 36], [4, 36], [-60, -30]];
    s += V.p(k.draw('Room79', RX, RY, F), o(0));
    s += man(COOK, U[0][0], U[0][1], o(1, '@cooks')) + man(COOK2, U[1][0], U[1][1], o(1, '@cooks')) + man(WAIT, U[2][0], U[2][1], o(1, '@waiters')) + lab(U[0][0], U[0][1], 'Cook', o(1, '@cooks')) + lab(U[1][0], U[1][1], 'Cook', o(1, '@cooks')) + lab(U[2][0], U[2][1], 'Waiter', o(1, '@waiters'));
    s += V.p(V.railD(RXX, 380, 1.9, { n: 6 }), o(1, '@clean', '3@nobody')) + V.cx(RXX, 430, 'Clean uniforms, each day', o(1, '@clean', 2), 26);
    // the machine of the restaurant, with its soap and its tools
    s += V.p(k.draw('Washer', W[0], W[1], F * 1.12, {}), o(2, '@machine', '3@stops')) + V.p(k.draw('Washer', W[0], W[1], F * 1.12, { leak: 1 }), o(3, '@stops', '4@pays'));
    [['Soap', '@soap'], ['A repair', '@repair'], ['Somebody who knows it', '@somebody']].forEach(function (q, i) { s += V.pill(RXX, 446 + i * 56, q[0], 0, o(2, q[1], 3), 25); });
    s += V.p(U.map(function (q) { return SP(q[0], q[1]); }).join(''), o(3, '@nobody', '4@washes')) + V.p(V.railD(RXX, 380, 1.9, { n: 6, spot: true }), o(3, '@nobody', '4@washes')) + V.p(V.clockD(RXX - 140, 476, 42, 19, 0) + text(RXX - 78, 470, 'Saturday evening', V.fz(25, 0, 700)), o(3, '@saturday', 4)) + V.pill(RXX, 566, 'No clean uniform', 'bad', o(3, '@nobody', 4), 28);
    // the van brings the first set, the second one waits
    s += V.g('v5', k.draw('PostVan', 0, 0, 1.75, { tone: 'navy' })); T.v5 = [[1180, 610, 0], [4, '@laundry', { o: 1 }, 80], [4, '@laundry', { x: 990, y: 530 }, 700], [5, 0, { o: 0 }, 160]];
    s += V.cx(1000, 632, 'The laundry', o(4, '@laundry', 5), 25) + V.p(V.railD(905, 300, 1.1, { n: 5 }), o(4, '@washes', 5)) + V.cx(905, 336, 'In use', o(4, '@washes', 5), 23) + V.p(V.railD(1095, 300, 1.1, { n: 5 }), o(4, '@second', 5)) + V.pill(1095, 336, 'Second set', 'ok', o(4, '@second', 5), 22);
    // one hundred restaurants
    var i, g = ''; for (i = 0; i < 100; i++) { var x = 822 + i % 10 * 36, y = 180 + Math.floor(i / 10) * 36; g += '<path d="M' + x + ',' + (y + 12) + ' l13,-12 13,12 v14 h-26 z" fill="' + (i ? '#A9BFE0' : '#2F6FD8') + '"/><path d="M' + (x + 10) + ',' + (y + 26) + ' v-9 h6 v9 z" fill="#fff"/>'; }
    s += V.p('<g class="own">' + g + '</g>', o(5, '@hundred')) + V.cx(1000, 142, 'One laundry', o(5, '@laundry'), 30, V.BLUE, 700) + V.cx(1000, 586, '100 restaurants', o(5, '@hundred'), 30, 0, 700);
    return { s: s, dy: 0, go: V.life(5, T) };
  };

  S[6] = function () {
    var s = '', T = {}, Z = 3, Y = 380, X1 = 400, w3 = V.railW(3, Z), tag = function (i, w, q, kind) { var x = X1 - w3 / 2 + (21.5 + i * 29) * Z; return V.pill(x, Y + 36 + (i % 2) * 48, w, kind, q, 24); };
    // three uniforms large, their labels empty, then written
    s += V.p(V.railD(X1, Y, Z, { n: 3 }), o(1, 0, 3)) + [0, 1, 2].map(function (i) { return tag(i, '?', o(1, '@who', '2@who'), 0); }).join('');
    s += V.p(k.known('w79shirt', 900, 210, 110) + text(900, 310, 'The laundry sees', V.mid(28, 0, 700)) + text(900, 348, 'only white uniforms', V.mid(28, 0, 700)), o(1, '@laundry', 2));
    s += V.who('cu22', 900, 330, 2.3, 'Owner of the restaurant', o(2, '@restaurant', 3)) + ['cook', 'cook', 'waiter'].map(function (q, i) { return tag(i, q, o(2, L(2, '@who', 0) + i * 260, 3), 'look'); }).join('') + V.sheet(760, 430, 280, 96, k.known('document', 808, 478, 46) + text(844, 487, '6 uniforms', V.fz(29, 0, 700)), o(2, '@many', 3, ['2@many']));
    // the bill with two lines
    var rail = function (x, q, f) { return V.p(V.railD(x, 330, 2, Object.assign({ n: 6 }, f)), q); };
    s += rail(320, o(3, 0, '4')) + V.cx(320, 376, 'First set, in use', o(3, 0, 4), 25) + rail(320 + 640, o(3, '@waits', 4)) + V.cx(960, 376, 'Second set, it waits', o(3, '@waits', 4), 25);
    s += V.sheet(390, 430, 500, 170, text(420, 476, 'The bill', V.fz(24, V.MUT, 700)) + text(420, 524, 'First set', V.fz(28, 0, 700)) + V.signD(840, 514, 0, 1.1), o(3, '@pays', 4, ['3@pays'])) + V.p(text(420, 572, 'Second set', V.fz(28, 0, 700)) + V.signD(840, 562, 0, 1.1), o(3, '@both', 4));
    // two halves of one card
    var half = function (x, icon, h, L1, q, kind) { return V.sheet(x, 130, 520, 420, k.known(icon, x + 66, 200, 72) + text(x + 118, 211, h, V.fz(36, 0, 700)) + L1.map(function (a, i) { return '<circle class="own" cx="' + (x + 48) + '" cy="' + (300 + i * 72) + '" r="6" fill="#33529C"/>' + text(x + 72, 310 + i * 72, a, V.fz(31, 0, 650)); }).join(''), q, kind); };
    s += half(104, 'cloud', 'Equal for all', ['Wash and repair', 'New machines', 'The second set'], o(4, '@equal', 5)) + half(656, 'person', 'Only yours', ['Who gets it', 'What it is', 'How many'], o(4, '@yours', 5));
    s += V.p(k.known('database', 640, 300, 170) + text(640, 450, 'A database', V.mid(40, 0, 700)), o(4, 0, '4@equal'));
    // a mistake with one uniform
    var c = [170, 560]; s += V.p(k.halo(c[0], c[1], 60, 24) + k.draw('Figure', c[0], c[1], 3, COOK), o(5)) + V.cx(170, 604, 'Cook', o(5), 24);
    s += rail(560, o(5, 0, '5@mistake')) + rail(560, o(5, '@mistake'), { spot: 2 }) + rail(990, o(5)) + V.cx(560, 376, 'First set', o(5), 26) + V.cx(990, 376, 'Second set', o(5), 26) + V.sign(566, 298, 1, o(5, '@mistake'), 1.3) + V.pill(990, 424, 'still clean', 'ok', o(5, '@second'), 25);
    s += V.g('u6', '<g class="own"><path d="M-16,-12 h26 v13 a13,13 0 0 1 -26,0 Z" fill="#fff" stroke="#4F5F7E" stroke-width="2.600"/><path d="M10,-8 h4 a6,6 0 0 1 0,12 h-4" fill="none" stroke="#4F5F7E" stroke-width="2.600"/><path d="M-12,-12 h18 v5 h-18 z" fill="#8A6A4A"/></g>'); T.u6 = [[250, 350, 0], [5, 0, { o: 1 }, 60], [5, '@mistake', { x: 470, y: 240 }, 420, -420], [5, '@mistake', { x: 480, y: 350, o: 0 }, 300]];
    s += db.cyl(520, 470, 130, 150, 'One', o(6, '@database')) + db.cyl(900, 470, 130, 150, 'Two', o(6, '@database')) + V.arr('M664,545 H872', [888, 545], o(6, '@database'), '#B4553F', { w: 5 }) + V.p('<g class="own"><circle cx="775" cy="545" r="27" fill="#B4553F" stroke="#fff" stroke-width="3"/><text x="775" y="557" text-anchor="middle" style="font-size:35px;font-weight:700;fill:#fff">?</text></g>', o(6, '@does'));
    return { s: s, dy: 0, go: V.life(6, T) };
  };

  S[7] = function () {
    var s = '', T = {}, X1 = 96, X2 = 684, W = 500, Y = 144, H = 296, R = [['settings', 'System'], ['postgres', 'Postgres'], ['restart', 'Updates'], ['backup', 'Copies']], ry = function (i) { return Y + 84 + i * 56; };
    s += V.src('doc', o(1));
    s += V.cx(X1 + 250, 122, 'You rent a server', o(1, '@rent'), 28, 0, 700) + V.box(X1, Y, W, H, 'The machine', o(1, '@server'), { kind: 'server' });
    R.forEach(function (q, i) { s += V.p(k.known(q[0], X1 + 48, ry(i), 40) + text(X1 + 84, ry(i) + 9, q[1], V.fz(26, 0, 700)), o(1, L(1, '@postgres', 0) + i * 160)) + t.who('Kate', X1 + 440, ry(i) + 24, .56, o(1, L(1, '@list', 0) + i * 160), {}, 0); });
    s += V.cx(X2 + 250, 122, 'You rent the database', o(2, '@database', '3@managed'), 28, 0, 700) + V.wall(X2, Y, W, H, o(2, '@database', 0, ['6@way']), { name: 'The cloud of AWS' });
    R.forEach(function (q, i) { s += V.p('<rect class="own" x="' + (X2 + 22) + '" y="' + (ry(i) - 25) + '" width="' + (W - 44) + '" height="50" rx="12" fill="#fff" stroke="#C9CEE8" stroke-width="1.600"/>' + k.known(q[0], X2 + 52, ry(i), 38) + text(X2 + 86, ry(i) + 9, q[1], V.fz(26, 0, 700)) + k.known('cloud', X2 + W - 52, ry(i), 36), o(2, L(2, '@machine', 0) + i * 200)); });
    s += V.pill(X2 + 250, 114, 'A managed database', 'look', o(3, '@managed', 0, ['3@managed']), 28);
    s += V.sheet(X2, 466, W, 82, '<text class="own" x="' + (X2 + 26) + '" y="518" style="font-size:36px;font-weight:700;fill:#5B55B0">RDS</text>' + text(X2 + 114, 517, 'Relational Database Service', V.fz(27, 0, 650)), o(3, '@name', 5, ['3@name']));
    var A = V.tab(X1 + 130, 466, V.R3, o(4, '@tables', 5), { rh: 38, hh: 38, z: 22 }); s += A.s + V.pill(X2 + 250, 590, 'Inside: a real Postgres', 'look', o(4, '@real', 5), 26) + V.arr('M' + (X1 + 380) + ',507 H' + (X2 - 18), [X2 - 4, 507], o(4, '@tables', 5), NAVY, { w: 4 }) + V.cx(588, 492, 'relational', o(4, '@relational', 5), 24);
    // the shop sends the same command
    s += V.prog(X1, 500, 250, 92, 'browser', 'The shop', '', o(5)) + V.p('<rect class="own" x="372" y="466" width="270" height="44" rx="9" fill="#15171A"/><text class="mono own" x="387" y="495" style="font-size:20px;fill:#E9EBEE">SELECT * FROM orders;</text>', o(5, '@commands')) + V.arr('M352,528 H' + (X2 - 18), [X2 - 4, 528], o(5, '@commands'), NAVY, { w: 4 }) + V.arr('M' + (X2 - 6) + ',566 H368', [352, 566], o(5, '@same'), '#3F8F5F', { a: 180, w: 4 }) + V.cx(516, 598, 'three rows', o(5, '@same'), 24, V.OK);
    s += V.sheet(X2, 480, W, 134, '<rect class="own" x="' + X2 + '" y="516" width="16" height="62" rx="4" fill="#5B55B0"/>' + k.known('dns', X2 + 62, 524, 42) + k.known('person', X2 + 62, 578, 42) + text(X2 + 98, 533, 'An address', V.fz(28, 0, 700)) + text(X2 + 98, 587, 'A user for it', V.fz(28, 0, 700)), o(5, '@address'));
    s += V.p('<g class="own"><rect x="' + (X2 + 350) + '" y="496" width="92" height="118" rx="5" fill="#8896AE" stroke="#4F5F7E" stroke-width="3"/><circle cx="' + (X2 + 426) + '" cy="556" r="5" fill="#fff"/></g>' + db.lockD(X2 + 392, 552, 1.25, '#24345F'), o(6, '@way')) + V.pill(1040, 628, 'No way into the machine', 0, o(6, '@way'), 22).replace(/x="-/g, 'x="');
    return { s: s, dy: 0, go: V.life(6, T) };
  };
})();
