/* Steps 2 and 3: the mail program finds the right address and the wrong order, and the two copied folders. Output: redo/brief/runs/d34/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, H = k.h34, o = H.o, each = H.each, mono = H.mono, out = H.out;

  S[2] = function () {
    k.dir = 'mailer'; var s = '', MX = 452, DX = 876, DW = 296;
    s += H.box(96, 92, 1088, 554, H.face(300, 440, 2.7, 'Peter') + H.big(470, 230, 'Peter', 54, 700) + text(470, 278, 'An engineer of the Teashop', { s: 'font-size:30px' }), { on: 0, now: ['1@peter'], off: 2 }) + H.mail(470, 370, 620, 190, 'prod', o(1, '@program', ['1@program'], 2), { z: 40 }) + t.txt(470, 604, 'New this morning: it writes the emails', o(1, '@emails', [], 2), { s: 'font-size:28px' });
    // one network around the mail program and the two databases
    s += part('<path class="own" d="M452,94 H1180 a16,16 0 0 1 16,16 V632 a16,16 0 0 1 -16,16 H872 a16,16 0 0 1 -16,-16 V318 a16,16 0 0 0 -16,-16 H452 a16,16 0 0 1 -16,-16 V110 a16,16 0 0 1 16,-16 Z" fill="#EFF5FF" stroke="#5B8BE0" stroke-width="3"/>' + k.known('network', 474, 278, 32) + H.big(500, 286, 'One network', 24, 700, H.INK), KP(o(6, '@same')));
    s += H.box(96, 104, 232, 132, k.known('teashop', 146, 170, 62) + H.big(190, 179, 'The shop', 26, 700), o(2, 0, ['2@shop'])) + H.mail(MX, 114, 290, 132, 'prod', o(2, 0, ['3@program', '6@program']), { z: 26 });
    s += t.ar('M338,170 H436', [450, 170], o(2, '@gives'), NAVY, { w: 5 });
    s += H.val(96, 252, 'order 1250', o(2, '@number', ['2@order', '3@number', '4@order']), '', { id: 'n2', w: 156, h: 44 }) + H.val(96, 306, 'frank@example.com', o(2, '@address', ['2@customer', '4@address']), '', { id: 'a2', w: 248, h: 44, z: 21 });
    // the email that the program writes; then the terminal
    s += H.box(96, 384, 740, 262, k.known('mail34', 186, 514, 110) + H.big(276, 502, 'An email', 40, 700) + text(276, 548, 'to this address, with this order', { s: 'font-size:27px' }), o(3, '@email', ['3@email'], 4)) + H.ghost(96, 384, 740, 262, 'The email', o(2, '@shop', [], '3@email'));
    s += H.term(96, 384, 740, 262, o(4, 0)) + out(0, '$ curl localhost:8202/mail/1250/frank@example.com', o(4, '@curl', ['4@curl'])) + out(1, 'To: frank@example.com', o(4, '@right', ['4@right'])) + out(2, 'Thank you, Test Testman, for your order 1250:', o(4, '@wrong', ['4@wrong', '6@answer'])) + out(3, 'one test product', o(4, '@wrong+200'));
    s += t.ok(420, 477, o(4, '@right+200'));
    // the databases
    s += H.db(DX, 106, DW, 250, 'x', o(3, '@database', ['3@database'], '5@test'), { name: 'A database', z: 28 }) + H.table(DX, 106, DW, 250, 'db-test', [['1249', 'Test Testman', o(5, '@practice')], ['1250', 'Test Testman', o(5, '@number', ['5@one']), H.BAD], ['1251', 'Test Testman', o(5, '@practice+300')]], o(5, '@test', ['5@test', '6@databases']));
    s += H.table(DX, 384, DW, 250, 'db-prod', [['1250', 'Frank Weber', o(5, '@also')], ['', 'Earl Grey tea', o(5, '@also')], ['', '40 euros', o(5, '@also')]], o(5, '@also', ['6@databases']), { off: 1 });
    s += t.ar('M750,170 H862', [876, 170], o(3, '@looks', [], '5@test'), NAVY, { w: 5 }) + t.ar('M750,170 H862', [876, 170], o(5, '@test'), '#B4553F', { w: 5 });
    return { s: s, dy: 0, go: each(6, function (n, mv) { [['n2', '@number', [40, -104]], ['a2', '@address', [40, -158]]].forEach(function (q) { if (n === 2 && mv) { var u = L(2, q[1], 0); k.fly(q[0], mv, [[0, q[2], 0], [u, q[2], 0], [u + 120, q[2], 1, 'cubic-bezier(.45,0,.2,1)'], [u + 700, [0, 0], 1]]); } else k.fly(q[0], false, [[0, [0, 0], n < 2 ? 0 : 1]]); }); }) };
  };

  S[3] = function () {
    k.dir = 'mailer'; var s = '', RX = 858, RW = 326, TY = 250, N0 = { on: 0, now: [] };
    var fold = function (x, name, op, lines, id) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>', { on: 0 }).slice(0, 0) + k.folder(x, 92, 470, 136, name, op) + k.file(x + 20, 154, 'main.tf', Object.assign({}, op, { now: ['2@file'] })).s + t.txt(x + 450, 188, '41 lines', o(2, '@lines', ['2@lines']), { a: 'end', s: 'font-size:26px;font-weight:650' }); };
    s += fold(96, 'envs/test', { on: 0, now: ['1@test'] }) + fold(714, 'envs/prod', o(1, '@copy', ['1@production'])) + t.ar('M578,168 H690', [704, 168], o(1, '@copy'), NAVY, { w: 5 }) + t.txt(640, 146, 'copy', o(1, '@copy', ['1@copy']), { a: 'middle', s: 'font-size:24px;font-weight:650' });
    s += H.box(96, TY, 1088, 396, H.face(250, 500, 1.9, 'Peter') + H.big(380, 430, 'Which lines are different?', 40, 700) + text(380, 484, 'Both folders make one mail program', { s: 'font-size:27px' }), o(1, '@folder', [], '2@compares'));
    s += H.term(96, TY, 740, 396, o(2, '@compares')) + out(0, '$ diff envs/test/main.tf envs/prod/main.tf', o(2, '@diff', ['2@diff'], 5));
    [['&lt;   name    = "mailer-test"', '&gt;   name    = "mailer-prod"', '@name'], ['&lt;     "SHOP_ENV=test",', '&gt;     "SHOP_ENV=prod",', '@kind'], ['&lt;     external = 8201', '&gt;     external = 8202', '@port']].forEach(function (q, i) { s += out(1 + i * 3 + .4, q[0], o(3, q[2], ['3' + q[2]], 5)) + out(2 + i * 3 + .4, q[1], o(3, q[2] , ['3' + q[2]], 5)); });
    s += H.box(RX, TY, RW, 396, text(RX + 24, TY + 44, 'Three lines are different', B), o(3, '@three', [], 6));
    [['The name', '@name'], ['The kind of shop', '@kind'], ['The port', '@port']].forEach(function (q, i) { var y = TY + 100 + i * 62; s += part('<rect class="hl" x="' + (RX + 12) + '" y="' + (y - 30) + '" width="' + (RW - 24) + '" height="46" rx="9"/>' + H.big(RX + 62, y, q[0], 26, 650), KP(o(3, q[1], ['3' + q[1]], 6))) + t.ok(RX + 38, y - 8, o(3, '@right', [], 6)); });
    s += H.ghost(RX + 20, TY + 268, RW - 40, 106, '', o(4, '@show', [], '5@database')) + t.txt(RX + RW / 2, TY + 324, '?', o(4, '@show', ['4@different'], '5@database'), { a: 'middle', s: 'font-size:46px;font-weight:700;fill:#2F6FD8' }) + t.txt(RX + RW / 2, TY + 366, 'A line that diff does not show', o(4, '@show', [], '5@database'), { a: 'middle', c: 'k', s: 'font-size:20px' });
    s += out(0, '$ grep DB_HOST envs/*/main.tf', o(5, 0, ['5@grep'])) + out(1, 'envs/prod/main.tf:    "DB_HOST=' + H.RED('db-test') + '",', o(5, '@production', ['5@production', '6@name'])) + out(2, 'envs/test/main.tf:    "DB_HOST=db-test",', o(5, '@production+250'));
    s += H.box(RX + 20, TY + 268, RW - 40, 106, H.big(RX + 40, TY + 312, 'The database', 25, 700) + H.big(RX + 40, TY + 350, 'db-test in both', 25, 650, H.BAD), o(5, '@database', ['5@line'], 6));
    s += H.box(RX, TY, RW, 396, k.known('terraform', RX + RW / 2, TY + 66, 78) + H.mid(RX + RW / 2, TY + 150, 'No changes.', 34, 700) + H.mid(RX + RW / 2, TY + 330, 'A database with', 24, 600) + H.mid(RX + RW / 2, TY + 362, 'this name is there', 24, 600), o(6, 0, ['6@terraform']));
    s += H.db(RX + 30, TY + 184, RW - 60, 104, 'test', o(6, '@database', ['6@there']), { z: 28 });
    return { s: s, dy: 0 };
  };
})();
