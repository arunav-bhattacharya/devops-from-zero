/* Steps 22 to 24: when you need a module, dos and don'ts, the right email and the twelve stamps of the opening. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, H = k.h34, o = H.o, mono = H.mono, N0 = { on: 0, now: [] };
  var fold = function (x, y, z, c) { return k.known('folder34', x, y, z, c ? { c: c } : 0); }, V = '#9A86C4', P = '#5B8BE0', M = '#B08A3E';

  S[22] = function () {
    var s = '', Y = [100, 286, 472], HH = 170, R = [
      ['One environment,', 'one small file?', '2@one', 'A plain folder', 'is enough', '2@plain'],
      ['The same shape', 'two times?', '3@test', 'A module', 'before you copy the folder', '3@module'],
      ['A second copy', 'for one day?', '4@second', 'A workspace', 'a second state', '4@workspace']];
    R.forEach(function (q, i) { var y = Y[i], w = L(1, '@ask', 0) + i * 200;
      s += H.box(96, y, 360, HH, H.big(162, y + 78, q[0], 27, 650) + H.big(162, y + 114, q[1], 27, 650), { on: 1, wait: w, now: [q[2]] }) + k.num(130, y + 69, i + 1, { on: 1, wait: w, now: [] });
      s += t.ar('M466,' + (y + 85) + ' H526', [540, y + 85], o(+q[5][0], q[5].slice(1)), NAVY, { w: 5 }) + H.box(554, y, 630, HH, H.big(582, y + 78, q[3], 32, 700, H.GOOD) + (i < 2 ? text(582, y + 116, q[4], { s: 'font-size:23px' }) : ''), o(+q[5][0], q[5].slice(1), [q[5]].concat(i === 2 ? ['5@workspace'] : []))); });
    s += H.box(554, 100, 630, 542, H.mid(869, 210, 'The same shape', 40, 700) + H.mid(869, 264, 'how many times?', 40, 700, H.INK) + fold(700, 440, 130, V) + fold(869, 440, 130, P) + H.mid(1038, 482, '?', 120, 700, H.INK), o(1, '@how', ['1@times'], 2));
    s += H.p(fold(1064, Y[0] + 85, 100), o(2, '@folder')) + H.p(fold(930, Y[1] + 85, 62, V) + fold(1128, Y[1] + 85, 62, P) + fold(1029, Y[1] + 85, 84, M) + '<path class="own" d="M963,' + (Y[1] + 85) + ' H983 M1075,' + (Y[1] + 85) + ' H1095" stroke="#3F8F5F" stroke-width="5" stroke-linecap="round"/>', o(3, '@module'));
    s += t.txt(582, Y[2] + 116, 'a second state', o(5, '@second', ['5@second']), { s: 'font-size:23px' }) + H.p(fold(916, Y[2] + 85, 76), o(4, '@workspace')) + H.p(H.note(998, Y[2] + 58, .92), o(5, '@state')) + H.p(H.note(998, Y[2] + 126, .92), o(5, '@state+150'));
    s += t.txt(1032, Y[2] + 66, 'mailer-default', o(5, '@names', ['5@names']), { s: 'font-size:20px;font-weight:650' }) + t.txt(1032, Y[2] + 134, 'mailer-tryout', o(5, '@names', ['5@differ']), { s: 'font-size:20px;font-weight:650' });
    return { s: s, dy: 0 };
  };

  S[23] = function () {
    var s = k.dos([
      ['Ask for few inputs', 'Each input can be set wrong', 2, '@ask', '@because'],
      ['One folder and one state for each', 'A mistake in test stays in test', 3, '@give', '@because'],
      ['Test the values that must differ', 'diff does not show them', 4, '@write', '@because']], [
      ['Copy a folder for production', 'One old line sends wrong emails', 5, '@copy', '@because'],
      ['A module around one resource', 'It is only one more file to read', 6, '@write', '@because'],
      ['A password in the module', 'Each user of the module can read it', 7, '@write', '@because']], { H: 148 });
    s += k.duo(652, 120, 532, 'For each module', 'Three things to do, three to avoid', { on: 1, off: 5, wait: '@rules' }, C.BLUE[1]);
    var X = 652, Y = 236, W = 532, HH = 390, bx = function (on, z) { return o(on, 0, z, on + 1); };
    s += H.box(X, Y, W, HH, fold(918, 420, 200, M), o(1, '@module', [], 2));
    s += H.mod(X + 110, Y + 60, W - 170, 270, bx(2, []), { in: 90, name: 'the module' }) + H.sock(X + 110, Y + 160, 'env', bx(2, ['2@inputs']), 0, 140) + H.sock(X + 110, Y + 240, 'port', bx(2, ['2@inputs']), 0, 140) + t.txt(X + 210, Y + 210, 'Two are enough', bx(2, ['2@few']), { s: 'font-size:28px;font-weight:700;fill:#2B6B49' });
    ['test', 'prod'].forEach(function (q, i) { var x = X + i * 276; s += H.env(x, Y, 256, HH, q, bx(3, [i ? '3@environment' : '3@test'])) + H.p(fold(x + 128, Y + 136, 116, i ? P : V) + H.note(x + 128, Y + 290, 1.7), bx(3, [])); });
    s += H.box(X, Y, W, HH, k.known('test', 918, Y + 100, 110, { state: 'new' }) + mono(918, Y + 236, 'DB_HOST=db-prod', 38, { a: 'middle', b: 700, c: H.GOOD }) + H.mid(918, Y + 312, 'Production must read db-prod', 27, 650), bx(4, ['4@test', '4@values']));
    return { s: s, dy: 0 };
  };

  S[24] = function () {
    var s = '', d = k.pen34, sw = 92, sh = 80, X = function (i) { return 596 + (i % 6) * 100; }, Y = function (i) { return 156 + Math.floor(i / 6) * 90; }, i, BAD = 8;
    s += t.win(96, 92, 450, 384, 'Mail', 'mail34', { on: 0, now: ['1@email'] });
    [['To', 'frank@example.com', 180], ['Subject', 'Your order 1250', 216]].forEach(function (q) { s += t.txt(122, q[2], q[0], N0, { c: 'k', s: 'font-size:22px' }) + t.txt(214, q[2], q[1], N0, { s: 'font-size:23px;font-weight:600' }); });
    s += part('<path class="own" d="M116,232 H526" stroke="#C6D1E4" stroke-width="1.6"/>', KP(N0)) + t.txt(122, 278, 'Thank you,', o(1, '@thank'), { s: 'font-size:27px;font-weight:600' }) + t.txt(122, 322, 'Frank Weber,', o(1, '@frank', ['1@frank']), { s: 'font-size:36px;font-weight:700;fill:#2B6B49' }) + t.txt(122, 364, 'for your order 1250:', o(1, '@order'), { s: 'font-size:25px;font-weight:600' }) + t.txt(122, 406, 'Earl Grey tea', o(1, '@earl', ['1@earl']), { s: 'font-size:30px;font-weight:700;fill:#2B6B49' }) + t.txt(122, 446, '40 euros', o(1, '@forty', ['1@forty']), { s: 'font-size:27px;font-weight:600' });
    s += part(H.face(474, 330, 1.05, 'cu10') + H.mid(474, 376, 'Frank', 22, 650), KP(N0));
    // the sheet of the opening
    var st = function (i, kind, w, c, op) { return part('<rect class="hl" x="' + (X(i) - 5) + '" y="' + (Y(i) - 5) + '" width="' + (sw + 10) + '" height="' + (sh + 10) + '" rx="9"/><g class="own">' + k.stamp34(d, X(i), Y(i), sw, sh, kind) + '</g>' + H.mid(X(i) + sw / 2, Y(i) + sh - 13, w, 20, 700, c), KP(op)); };
    for (i = 0; i < 12; i++) if (i !== BAD) s += st(i, 'ok', 'prod', '#1F5B3E', N0); s += st(BAD, 'ok', 'prod', '#1F5B3E', { on: 0, off: '2@old', now: [] }) + st(BAD, 'bad', 'test', H.BAD, o(2, '@old', ['2@line'], 3)) + st(BAD, 'ok', 'prod', '#1F5B3E', o(3, 0));
    s += t.txt(596, 132, 'The twelve settings of production', { on: 0, now: [], off: '2@old' }, { s: 'font-size:26px;font-weight:700' }) + t.txt(596, 132, 'One old line, and no error', o(2, '@old', ['2@error'], 3), { s: 'font-size:26px;font-weight:700;fill:#8E3A26' }) + t.txt(596, 132, 'Written one time', o(3, 0, ['3@one']), { s: 'font-size:26px;font-weight:700;fill:#2B6B49' });
    s += part('<rect class="hl" x="606" y="350" width="572" height="86" rx="14"/><g class="own">' + k.plate34(d, 612, 356, 560, 74) + '</g>' + H.mid(892, 466, 'One module', 25, 700), KP(o(3, '@module', ['3@module', '4@shape'])));
    s += H.box(596, 356, 588, 92, k.known('database', 644, 402, 54, { state: 'dead' }) + H.big(688, 411, 'The wrong database: db-test', 27, 700, H.BAD), o(2, '@wrong', ['2@wrong'], 3)) + H.ghost(596, 356, 588, 92, 'The printing plate: the module', { on: 0, now: [], off: '2@wrong' });
    // the task
    var bar = function (q, c, op) { return H.box(96, 498, 1088, 146, H.mid(640, 582, q, 33, 700, c), op); };
    s += bar('Right address, right order', H.GOOD, o(1, '@earl', [], 2)) + bar('One old line, the wrong database, and no error', H.BAD, o(2, 0, [], 3)) + H.box(96, 498, 1088, 146, '', o(3, 0, [], 4)) + ['test', 'prod'].map(function (q, i) { var x = 150 + i * 520; return H.p(H.big(x, 580, i ? 'Production' : 'Test', 29, 700, H.C[q][2]), o(3, '@environment', [], 4)) + H.val(x + 170, 545, q, o(3, '@two', ['3@values'], 4), q, { w: 112, h: 52, z: 25 }) + H.val(x + 296, 545, i ? '8202' : '8201', o(3, '@two', ['3@values'], 4), q, { w: 112, h: 52, z: 25 }); }).join('') + bar('One shape. Only what differs goes to each environment.', H.INK, o(4, 0, ['4@differs'], 5));
    s += part('<rect class="own" x="96" y="498" width="1088" height="146" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 548, 'Your turn', B), KP(o(5, 0))) + k.num(286, 540, 1, o(5, '@compare')) + t.txt(314, 549, 'Compare the test folder and the production folder with diff', o(5, '@compare', ['5@compare']), { s: 'font-size:27px;font-weight:650' }) + k.num(286, 602, 2, o(6, '@look')) + t.txt(314, 611, 'Look for a line that must differ, and does not', o(6, '@look', ['6@differ']), { s: 'font-size:27px;font-weight:650' });
    return { s: s, dy: 0 };
  };
})();
