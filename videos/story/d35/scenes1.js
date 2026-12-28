/* Steps 2 to 5: Peter closes the old bucket and finds no line in Git; the guard with his list, the key for one round, and the pairs. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, H = k.h35, o = H.o, each = H.each, mono = H.mono, out = H.out, mid = H.mid, big = H.big, I = k.ident, T = H.T, E = H.E;

  S[2] = function () {
    k.dir = 'invoices'; var s = '', a;
    a = H.box(96, 92, 470, 250, H.face(190, 236, 1.55, 'Peter') + big(284, 190, 'Peter', 40) + text(284, 232, 'An engineer', { s: 'font-size:25px' }) + text(284, 264, 'of the Teashop', { s: 'font-size:25px' }), { on: 0, now: ['1@peter', '3@asks'] });
    a += H.mail(590, 92, 594, 250, 'From a stranger', '“I can read your invoices.”', o(1, '@stranger', ['1@wrote'], '2@website'), 'bad') + H.ghost(590, 92, 594, 250, 'A new email', { on: 0, now: [], off: '1@stranger' });
    a += H.console(590, 92, 594, 250, T.old, o(2, '@website', []), [[0, o(2, '@website', [], '2@turns')], [1, o(2, '@turns', ['2@block'])]]);
    a += part(big(618, 316, 'Closed again', 26, 700, H.GOOD) + k.tick(800, 307), KP(o(2, '@again')));
    s += '<g id="t2">' + a + '</g>';
    s += H.term(96, 362, 1088, 132, o(3, 0)) + (H.at(96, 362, 694), '') + out(0, '$ git log --oneline -S teashop-invoices-old', o(3, '@git', ['3@git', '3@name'])) + out(1, '$ '.slice(2) + '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">invoices</tspan>', o(4, '@no', [])) + part('<rect class="own" x="800" y="412" width="360" height="60" rx="12" fill="#4A2B2B" stroke="#F4A79A" stroke-width="2"/><text class="onb" x="980" y="451" text-anchor="middle" style="font-size:26px;font-weight:650;fill:#F9D5CC">Nothing comes back</text>', KP(o(4, '@back', [])));
    // the folder at the left, the bucket at the right, and no line between them
    s += H.box(96, 514, 330, 132, k.known('git', 152, 580, 66) + big(202, 572, 'The project', 27) + text(202, 606, 'All its files', { c: 'k', s: 'font-size:23px' }), o(4, '@people', ['4@file']));
    s += H.box(784, 514, 400, 132, k.known('s3', 840, 580, 66) + mono(890, 572, T.old, 20, { b: 700 }) + text(890, 606, 'Made by hand', { s: 'font-size:23px;font-weight:650;fill:#8E3A26' }), o(4, '@storage', ['4@name'], '6@storage'));
    s += H.line('M440,580 H770', o(4, '@hand', [], '5@pull'), '#B4553F', 1) + t.no(605, 580, o(4, '@stands', [], '5@pull'));
    s += H.ghost(450, 514, 310, 132, '', o(5, '@pull', [], '6@storage'), 1) + part(k.known('pull-request', 498, 556, 44, { state: 'dead' }) + big(530, 564, 'No pull request', 25, 700, H.BAD), KP(o(5, '@pull', ['5@change'], '6@storage'))) + part(k.known('person', 498, 614, 36, { state: 'dead' }) + text(530, 622, 'No second person', { s: 'font-size:23px;font-weight:650;fill:#8E3A26' }), KP(o(5, '@second', [], '6@storage')));
    s += t.ar('M440,580 H500', [514, 580], o(6, '@storage'), '#3F8F5F', { w: 5 }) + H.box(530, 514, 654, 132, k.known('source', 588, 580, 66) + big(640, 570, 'In the code', 28, 700, H.GOOD) + text(640, 606, 'The storage', { s: 'font-size:24px;font-weight:650' }), o(6, '@storage', ['6@stand']), 'ok') + part(k.known('s3', 890, 580, 62) + k.known('lock35', 970, 580, 62, { state: 'new' }) + text(1014, 589, 'and its lock', { s: 'font-size:24px;font-weight:650' }), KP(o(6, '@lock', ['6@lock'])));
    return { s: s, dy: 0, go: each(6, function (n, mv) { H.down('t2', 3, 90, n, mv); }) };
  };

  // ---- the night guard
  var RW = function (i) { return 196 + i * 52; }, list = function (op) { return t.paper(96, 100, 340, 306, 'The list of the guard', '#46536E', op); };
  var lrow = function (i, op) { return part('<rect class="hl" x="108" y="' + (RW(i) - 32) + '" width="316" height="46" rx="9"/>' + text(124, RW(i), 'Door ' + (i + 1), { s: 'font-size:27px;font-weight:650' }) + text(232, RW(i), 'closed', { s: 'font-size:27px' }), KP(op)); };
  S[3] = function () {
    var s = '', q = function (i) { return H.hp(H.DU[i] + 6, 2); }, A = H.hp(-134, -14), i, D3 = H.hp(H.DU[2] + 19, 32, 100), wy = function (p) { return [p[0] - A[0], p[1] - A[1]]; };
    s += H.hall({ on: 0, now: [] }); for (i = 0; i < 4; i++) s += i === 2 ? H.door(2, 0, { on: 0, off: '4@open', now: [] }) + H.door(2, 1, o(4, '@open', [], '5@closes')) + H.door(2, 0, o(5, '@closes')) : H.door(i, 0, { on: 0, now: [] });
    // at the entrance he sits behind a small desk; then he walks
    var F = H.hp(-116, 2), K2 = H.hp(-112, -16); s += part(k.halo(K2[0], K2[1], 60, 28) + k.draw('Figure', F[0], F[1] + 6, H.HZ, Object.assign({ sit: 1 }, H.GUARD)) + k.draw('D35Desk', K2[0], K2[1], H.HZ * .62, {}), KP({ on: 0, off: '3@walks', now: ['1@guard'] })) + t.tag('The guard', K2[0] - 24, K2[1] + 106, { on: 1, off: '3@walks', wait: '@guard', now: ['1@guard'] });
    s += H.man('g3', H.GUARD, A[0], A[1], H.HZ, o(3, '@walks'));
    s += list(o(1, '@list', ['1@list', '2@list', '5@list'])) + [0, 1, 2, 3].map(function (i) { return lrow(i, o(1, L(1, '@list', 0) + 300 + i * 120, i === 2 ? ['2@closed', '5@closed'] : ['2@closed'])); }).join('');
    s += t.ok(400, RW(0) - 9, o(3, '@house')) + t.ok(400, RW(1) - 9, o(3, '@list'));
    s += t.no(400, RW(2) - 9, o(4, '@open', [], '5@closes')) + t.ok(400, RW(2) - 9, o(5, '@closes+300'));
    s += H.box(96, 430, 340, 116, big(122, 480, 'Door 3 is open', 27, 700, H.BAD) + text(122, 520, 'since the afternoon', { s: 'font-size:24px' }), o(4, '@open', ['4@afternoon'], 5), 'bad') + H.box(96, 430, 340, 116, big(122, 480, 'Who was it?', 27) + text(122, 520, 'Not important here', { c: 'k', s: 'font-size:24px' }), o(5, '@know', ['5@who'], '5@closes')) + H.box(96, 430, 340, 116, big(122, 480, 'Closed again', 27, 700, H.GOOD) + text(122, 520, 'As the list says', { s: 'font-size:24px' }), o(5, '@closes+200'), 'ok');
    s += H.box(96, 570, 340, 70, k.known('night', 136, 605, 46) + big(172, 614, 'Each night, one round', 24), o(3, 0, ['3@night']));
    return { s: s, dy: 0, go: each(5, function (n, mv) {
      var w = [[0, 0], wy(q(0)), wy(q(1)), wy(q(2))], at = n < 3 ? 0 : n === 3 ? 2 : 3; if (!mv || n < 3 || n > 4) return k.fly('g3', false, [[0, w[at], 1]]);
      if (n === 3) { var u = L(3, '@walks', 0), h = Math.max(u + 800, L(3, '@house', 0) - 100), z = Math.max(h + 750, L(3, '@list', 0) - 100); k.fly('g3', mv, [[0, w[0], 1], [u, w[0], 1, E], [h, w[1], 1], [z - 700, w[1], 1, E], [z, w[2], 1]]); } else k.fly('g3', mv, [[0, w[2], 1, E], [800, w[3], 1]]); }) };
  };

  S[4] = function () {
    var s = '', X = 748, W = 436, z = H.LZ, G = H.lp(-84, -16), C = H.lp(-4, 22), D = H.lp(0, -6), desk = H.lp(-20, -10, 40), cab = H.lp(-52, 40, 74), hand = [G[0] + 26, G[1] - 74];
    s += part(k.draw('D35Lobby', H.LX, H.LY, z, {}), KP({ on: 0, now: [] })) + part(k.draw('D35Window', H.LX, H.LY, z, {}), KP({ on: 0, off: '5@morning', now: [] })) + part(k.draw('D35Window', H.LX, H.LY, z, { day: 1 }), KP(o(5, '@morning')));
    s += part(k.draw('Figure', C[0], C[1], z, H.CLERK), KP({ on: 0, now: ['4@clerk'] })) + part(k.draw('D35Desk', D[0], D[1], z, {}), KP({ on: 0, now: [] })) + part(k.draw('CashBook', desk[0] + 30, desk[1] + 6, z * .62, {}), KP(o(4, 0)));
    s += H.man('g4', H.GUARD, G[0], G[1], z, { on: 0, now: [] }) + t.tag('The guard', G[0] + 10, G[1] + 34, { on: 1, wait: '@round', now: ['1@guard'].slice(1) }) + t.tag('The clerk', D[0] + 60, D[1] + 66, o(3, '@desk', ['4@clerk']));
    s += part('<g id="k4s">' + I.keyArt(0, 0, .8) + '</g>', KP(o(4, '@gives', [])));
    // where does he get it?
    s += H.box(X, 130, W, 420, I.keyArt(X + W / 2, 300, 3, '') + mid(X + W / 2, 440, 'A key for his round', 30, 700), o(1, '@key', ['1@key'], 2)) + t.txt(X + W / 2, 486, 'Where does he get it?', o(1, '@where', [], 2), { a: 'middle', c: 'k', s: 'font-size:25px' });
    // at home
    s += H.box(X, 100, W, 250, mid(X + W / 2, 144, 'At home, on a hook', 26, 650) + '<g class="own"><rect x="' + (X + 100) + '" y="168" width="236" height="20" rx="6" fill="#C9B08F" stroke="#8D7455" stroke-width="2"/><path d="M' + (X + 218) + ',188 v14 q0,14 14,8" fill="none" stroke="#5F6D88" stroke-width="5" stroke-linecap="round"/></g>', { on: 2, off: 3, now: ['2@home'], wait: '@takes' });
    s += H.box(X, 372, W, 234, I.strangerArt(X + 100, 486, 1.35) + big(X + 188, 440, 'A thief', 28, 700, H.BAD), o(2, '@steals', ['2@thief'], 3), 'bad') + t.txt(X + 188, 476, 'can come each night', o(2, '@come', [], 3), { s: 'font-size:23px;font-weight:650;fill:#8E3A26' }) + '<g id="k4h">' + part(I.keyArt(X + 218, 250, 1.8, ''), KP(o(2, '@takes', [], 3))) + '</g>';
    // the pass, the book
    s += H.box(X, 100, W, 226, '<g class="own"><path d="M' + X + ',160 V114 a14,14 0 0 1 14,-14 H' + (X + W - 14) + ' a14,14 0 0 1 14,14 V160 Z" fill="#DFEAF9"/></g>' + big(X + 26, 141, 'His pass', 27) + k.known('guard35', X + 78, 244, 96), o(3, '@pass', ['3@pass'], 5)) + t.txt(X + 150, 230, 'The night guard', o(3, '@name', ['3@name'], 5), { s: 'font-size:27px;font-weight:700' }) + t.txt(X + 150, 276, 'of the office house', o(3, '@house', ['3@house'], 5), { s: 'font-size:25px' });
    s += part('<rect class="hl" x="' + (X - 7) + '" y="343" width="' + (W + 14) + '" height="264" rx="16"/><g class="own"><rect x="' + X + '" y="350" width="' + W + '" height="250" rx="10" fill="#5B7195" filter="url(#lift)"/><path d="M' + (X + 9) + ',359 H' + (X + W - 9) + ' V591 H' + (X + 9) + ' Z" fill="#FFFDF6" stroke="#D9CBA4" stroke-width="1.400"/></g>' + big(X + 32, 402, 'The book of the clerk', 26), KP(o(4, '@book', ['4@book'], 5))) + t.txt(X + 32, 446, 'Who may borrow this key?', o(4, '@who', [], 5), { s: 'font-size:25px' }) + part('<rect class="own" x="' + (X + 22) + '" y="478" width="' + (W - 44) + '" height="88" rx="10" fill="#E6F4EA" stroke="#3F8F5F" stroke-width="2"/>' + big(X + 40, 516, 'The night guard', 26, 700, H.GOOD) + text(X + 40, 550, 'of the office house', { s: 'font-size:24px;fill:#2B6B49' }) + k.tick(X + W - 52, 522), KP(o(4, '@borrow+200', [], 5)));
    // one round
    s += H.box(X, 130, W, 420, mid(X + W / 2, 200, 'One round', 34, 700), o(5, 0, ['5@round'])) + part(I.keyArt(X + W / 2, 310, 2.8, ''), KP(o(5, 0, [], '5@morning'))) + part(I.keyArt(X + W / 2, 310, 2.8, 'grey') + mid(X + W / 2, 440, 'In the morning', 28, 650), KP(o(5, '@morning'))) + t.txt(X + W / 2, 490, 'it opens nothing', o(5, '@opens'), { a: 'middle', s: 'font-size:28px;font-weight:700;fill:#2B6B49' });
    return { s: s, dy: 0, go: each(5, function (n, mv) {
      if (n === 4 && mv) { var u = L(4, '@gives', 0); k.fly('k4s', mv, [[0, cab, 0], [u, cab, 0], [u + 100, cab, 1, E], [u + 700, [desk[0] + 40, desk[1] - 40], 1, E], [u + 1300, hand, 1]]); } else k.fly('k4s', false, [[0, n > 3 ? hand : cab, n > 3 ? 1 : 0]]);
      if (n === 2 && mv) { var v = L(2, '@steals', 0); k.fly('k4h', mv, [[0, [0, 0], 1], [v, [0, 0], 1, E], [v + 800, [84, 290], 1]]); } else k.fly('k4h', false, [[0, n === 2 ? [84, 290] : [0, 0], 1]]); }) };
  };

  S[5] = function () {
    var s = '', G = 5, w = function (q) { return o(+q[0], q.slice(1), [q], G); }, R = [
      ['document', '#A9772A', 'The list', '1@list', 'terraform', '', 'The Terraform files', '1@terraform'], ['unlock35', '#B4553F', 'The open door', '1@door', 's3', '', 'The open storage', '1@storage'],
      ['night', '', 'The round', '2@round', 'find', '', 'terraform plan', '2@terraform'], ['lock35', '#3F8F5F', 'The guard closes the door', '3@door', 'tool', '#3F8F5F', 'terraform apply', '3@terraform'],
      ['key', '', 'The key for one round', '4@key', 'role', '', 'A role in the cloud', '4@role'], ['guard35', '', 'The pass', '4@pass', 'github', '', 'The pass from GitHub', '4@github']];
    R.forEach(function (q, i) { var y = 94 + i * 93, code = /^terraform /.test(q[6]);
      s += H.box(96, y, 470, 80, k.known(q[0], 144, y + 40, 54, q[1] ? { c: q[1] } : 0) + big(190, y + 50, q[2], 27, 650), w(q[3])) + t.ar('M578,' + (y + 40) + ' H672', [686, y + 40], w(q[7]), NAVY, { w: 4 });
      s += H.box(700, y, 484, 80, (q[4] === 'github' ? k.logo('github', 748, y + 40, 46) : k.known(q[4], 748, y + 40, 54, q[5] ? { c: q[5] } : 0)) + (code ? mono(794, y + 49, q[6], 27, { b: 700, c: H.BLUE }) : big(794, y + 50, q[6], 27, 700)), w(q[7])); });
    // where the picture stops
    s += H.box(96, 110, 532, 520, mid(362, 166, 'The guard', 32, 700), o(5, 0, ['5@guard'])) + '<g id="g5">' + part(k.known('guard35', 362, 330, 190), KP(o(5, 0))) + '</g>' + part(k.known('night', 540, 220, 84) + mid(362, 530, 'walks each night', 30, 650), KP(o(5, '@walks')));
    s += H.box(652, 110, 532, 520, mid(918, 166, 'Terraform', 32, 700) + k.known('terraform', 918, 330, 190), o(5, '@terraform', ['5@terraform'])) + t.txt(918, 530, 'walks only when you start it', o(5, '@only', [], 6), { a: 'middle', s: 'font-size:30px;font-weight:650;fill:#8E3A26' });
    s += part(k.known('schedule', 1096, 220, 84, { state: 'new' }), KP(o(6, '@night'))) + part(k.known('pipeline', 740, 330, 110) + mid(918, 530, 'A pipeline starts it', 30, 650, H.GOOD), KP(o(6, '@pipeline'))) + t.txt(918, 574, 'each night', o(6, '@night'), { a: 'middle', s: 'font-size:28px;font-weight:650;fill:#2B6B49' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { if (n === 5 && mv) { var u = L(5, '@walks', 0); k.fly('g5', mv, [[0, [-130, 0], 1], [u, [-130, 0], 1, E], [u + 1400, [60, 0], 1], [u + 1500, [60, 0], 1, E], [u + 2200, [0, 0], 1]]); } else k.fly('g5', false, [[0, [n < 5 ? -130 : 0, 0], 1]]); }) };
  };
})();
