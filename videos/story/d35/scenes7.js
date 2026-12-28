/* Steps 22 to 24: do you need all this, dos and don'ts, the shop window again and one thing to do today. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, D = k.tokd, H = k.h35, o = H.o, mono = H.mono, mid = H.mid, big = H.big, T = H.T, E = H.E;

  S[22] = function () {
    var s = '', Q = [['person', 'You alone', 'A small project', '@alone', 'laptop', 'Your laptop is enough', 'and a private bucket for the state', '@laptop', '2@enough'], ['merge', 'Two or more people', 'Each sees the plan of the other', '@second', 'pipeline', 'The pipeline', 'with the plan in the pull request', '@pipeline', '3@plan'], ['browser', 'Files for everybody', 'Pictures of a website', '@files', 's3', 'A bucket of their own', 'public on purpose', '@bucket', '4@own'], ['tool', 'Things made by hand', 'They stand in no file', '@hand', 'source', 'import', 'brings them into the code', '@import', '5@import']];
    Q.forEach(function (q, i) { var y = 92 + i * 141, n = i + 2; s += H.card(96, y, 470, 126, q[0], q[1], q[2], o(1, L(1, '@ask', 0) + i * 160, [n + q[3]]), { z: 28, t: 72, bz: 22 }) + t.ar('M578,' + (y + 63) + ' H640', [654, y + 63], o(n, q[7]), NAVY, { w: 5 }) + H.card(668, y, 516, 126, q[4], q[5], q[6], o(n, q[7], [q[8]]), { z: 29, t: 72, bz: 23, box: 'ok', st: 'new' }) + t.ok(1152, y + 30, o(n, q[7] + '+300')); });
    return { s: s, dy: 0 };
  };

  S[23] = function () {
    var s = k.dos([['Write the four switches into the code', 'A plan checks only what stands there', 2, '@write', '@checks'], ['Give the plan a role that only reads', 'It runs before a person looks', 3, '@give', '@before'], ['Start a plan each night', 'Terraform never looks alone', 4, '@start', '@never']],
      [['Store a key of the cloud in GitHub', 'It works for a thief too', 5, '@store', '@thief'], ['Trust each repository', 'Strangers get real passes too', 6, '@trust', '@strangers'], ['Silence the scan with no reason', 'Later nobody can check it', 7, '@silence', '@later']], { H: 148 });
    // until the second column comes, the thing of each rule stands at the right
    s += H.box(652, 116, 532, 510, k.known('lock35', 918, 300, 170, { state: 'new' }) + mid(918, 460, 'Your cloud stays closed', 34, 700, H.GOOD), o(1, 0, ['1@closed'], 2)) + H.box(652, 116, 532, 510, H.SW.map(function (n, i) { return H.tog(716, 220 + i * 100, 1, 1.2) + mono(774, 228 + i * 100, n, 25, { b: 700 }); }).join(''), o(2, '@switches', ['2@code'], 3));
    s += H.box(652, 116, 532, 510, k.known('role', 918, 290, 160) + mono(918, 432, 'teashop-plan', 36, { a: 'middle', b: 700 }) + mid(918, 486, 'It only reads', 28, 650, H.GOOD), o(3, '@role', ['3@reads'], 4)) + H.box(652, 116, 532, 510, k.known('night', 918, 290, 160) + mid(918, 440, 'One round each night', 34, 700) + mono(918, 492, 'cron: "17 2 * * *"', 26, { a: 'middle' }), o(4, '@night', ['4@night'], 5));
    return { s: s, dy: 0 };
  };

  S[24] = function () {
    var s = '', d = k.pen35, WX = 700, WY = 104, WW = 484, WH = 360, tx = function (x, y, q, z, c, w) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font-size:' + z + 'px;font-weight:' + (w || 700) + ';fill:' + c + '">' + q + '</text>'; };
    var win = function (inner, op) { return part('<rect class="hl" x="' + (WX - 16) + '" y="' + (WY - 8) + '" width="' + (WW + 32) + '" height="' + (WH + 24) + '" rx="16"/><g class="own">' + k.win35(d, WX, WY, WW, WH) + '</g>' + tx(WX + WW / 2, WY + 33, 'Invoices', 27, '#17233F') + inner, KP(op)); };
    var closed = '<g class="own">' + k.blind35(d, WX, WY, WW, WH, 'ok') + d.box(WX + 92, WY + 122, WW - 184, 150, 14, '#fff', 2.200, '#2F7D55') + d.lock(WX + WW / 2, WY + 164, 1.300, '#2F7D55') + '</g>' + tx(WX + WW / 2, WY + 220, 'private', 30, '#1F5B3E') + tx(WX + WW / 2, WY + 252, 'written in the code', 24, '#1F5B3E', 600);
    s += win(closed, { on: 0, now: ['1@window', '1@blind'], off: '2@open' }) + win('<g class="own">' + k.blind35(d, WX, WY, WW, 100, 'bad') + d.box(WX + WW / 2 - 76, WY + 56, 152, 46, 8, '#fff', 2, '#B24A31') + '</g>' + tx(WX + WW / 2, WY + 88, 'public', 28, '#8E3A26'), o(2, '@open', ['2@open'], 3)) + win(closed, o(3, 0));
    s += H.box(96, 96, 580, 184, H.face(186, 250, 1.5, 'cu9') + big(286, 180, 'Paula', 36) + text(286, 222, 'Only she reads her invoices', { s: 'font-size:24px' }), { on: 0, now: ['1@nobody'] });
    s += H.box(96, 300, 580, 176, big(124, 398, 'Nobody in the street can read', 30, 700, H.GOOD) + k.tick(632, 388), o(1, '@nobody', [], 2), 'ok') + H.box(96, 300, 580, 176, big(124, 376, 'Open for three months', 32, 700, H.BAD) + text(124, 422, 'Its lock stood in no file', { s: 'font-size:27px' }), o(2, '@three', ['2@file'], 3), 'bad');
    s += H.card(96, 300, 280, 176, 'guardrail', 'The scan', 'the file', o(3, '@scan', ['3@scan']), { z: 27, t: 82, bz: 24, st: 'new' }) + H.card(396, 300, 280, 176, 'find', 'The plan', 'the bucket', o(3, '@plan', ['3@plan']), { z: 27, t: 82, bz: 24, st: 'new' });
    s += part('<g class="own">' + d.line('M96 646H1184', '#8794AE', 3) + [150, 330, 560, 720, 930, 1110].map(function (x, i) { return k.folk35(d, x, 645, i % 2 ? 1.150 : 1.250); }).join('') + '</g>', KP(o(1, '@street', [], 4)));
    s += H.box(96, 500, 1088, 146, mid(640, 560, 'Write the lock into the code, and let the pipeline', 34, 700, H.BLUE) + mid(640, 608, 'close what somebody opened by hand', 34, 700, H.BLUE), o(4, 0, ['4@lock'], 5)) + H.box(96, 500, 1088, 146, '', o(5, 0), 'soft') + t.txt(122, 548, 'Your turn', o(5, 0), B) + k.num(270, 540, 1, o(5, '@open')) + t.txt(298, 549, 'Open the settings of one bucket: Block public access', o(5, '@open', ['5@block']), { s: 'font-size:27px;font-weight:650' }) + k.num(270, 606, 2, o(6, '@four')) + t.txt(298, 615, 'All four switches must be on. Then write them into the code', o(6, '@four', ['6@on', '6@write']), { s: 'font-size:27px;font-weight:650' });
    return { s: s, dy: 0 };
  };
})();
