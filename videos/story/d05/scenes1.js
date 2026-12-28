/* Steps 2 to 4: the question of Alice, and the juice factory (the comparison, one time). */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D5, o = D.o, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, fac = D.fac;
  var LOG = ['192.0.2.214 - - [30/Oct/2026:00:00:50 +0000] "GET /cart HTTP/1.1" 200 2026 ...', '192.0.2.39 - - [30/Oct/2026:00:02:34 +0000] "GET /books HTTP/1.1" 200 2747 ...', '198.51.100.234 - - [30/Oct/2026:00:02:45 +0000] "GET /books/history HTTP/1.1" 200 ...', '192.0.2.158 - - [30/Oct/2026:00:05:17 +0000] "GET /cart HTTP/1.1" 200 4875 ...', '198.51.100.117 - - [30/Oct/2026:00:05:20 +0000] "GET /books HTTP/1.1" 200 6472 ...', '192.0.2.179 - - [30/Oct/2026:00:05:36 +0000] "GET /books/history HTTP/1.1" 200 ...', '198.51.100.247 - - [30/Oct/2026:00:18:06 +0000] "GET /cart HTTP/1.1" 200 9365 ...'];
  D.LOG = LOG;

  // step 2: the mail of the teacher, the list of blocked addresses, the log, its first line, the question
  S[2] = function () {
    k.dir = 'error-count'; var s = '', X = 96, W = 1088, i;
    s += t.who('Alice', 146, 186, 1.0, { on: 0, now: ['1@alice'] }, {}, 0) + k.duoI('bookshop', 226, 112, 334, 'Alice, developer', 'Bookshop, for books', { on: 0, now: ['1@bookshop'] }, { c: 'k' }, { on: 0 });
    s += k.duoI('d5mail', 580, 112, 604, 'From: a teacher', 'Nobody in our school can order.', { on: 2, off: 4, now: ['2@teacher'], wait: '@teacher' }, { c: 'k' }, { on: 2, off: 4, wait: '@nobody' });
    s += D.sheet(X, 250, W, 370, 'Blocked addresses', o(1, '@developer', { off: 4 }), 'firewall') + part('<rect class="own" x="' + (X + 28) + '" y="332" width="' + (W - 56) + '" height="250" rx="14" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="9 8"/>', KP(o(1, '@developer', { off: 4 })));
    s += D.mv('b2', '<g>' + D.row('198.51.100.20', { z: 30, h: 66, w: 300 }) + '<text x="322" y="9" style="font-size:26px;font-weight:650;fill:#1F2A44">The school</text></g>', { on: 1, off: '3@blocked', wait: '@developer' }) + t.txt(X + W / 2, 468, 'Empty: the school can order again', { on: 3, off: 4, wait: '@blocked' }, { a: 'middle', s: 'font-size:28px;font-weight:650;fill:#2F7D55' });
    // the log: one line for each request
    s += k.duoI('log', 580, 112, 604, 'access.log', 'One day, one line for each request', { on: 4, now: ['4@log'], wait: '@log' }, { c: 'k' }, { on: 4, wait: '@one#2' });
    s += D.card(X, 236, W, 330, '', o(4, '@file', { off: 5 })); for (i = 0; i < 7; i++) s += part(D.mono(X + 26, 280 + i * 42, LOG[i], 20.5, '#3B4865'), KP(o(4, L(4, '@file', 0) + 200 + i * 190, { off: 5 }))); s += t.txt(X + 26, 552 + 60, 'And so on, until the evening', { on: 4, off: 5, wait: '@request' }, { c: 'k' });
    // one request: a question, and one line in the log
    s += D.card(X, 250, 400, 190, k.known('browser', X + 66, 320, 76) + text(X + 122, 314, 'A browser', { s: 'font-size:27px;font-weight:700' }) + text(X + 122, 348, 'of a reader', { c: 'k', s: 'font-size:23px' }) + text(X + 30, 414, 'Show me my cart', { s: 'font-size:27px;font-weight:700;fill:#1F4FA8' }), o(5, 0, { off: 6 })) + D.card(784, 250, 400, 190, k.known('bookshop', 850, 345, 84) + text(916, 356, 'The shop', { s: 'font-size:31px;font-weight:700' }), o(5, 0, { off: 6 }));
    s += t.ar('M508,345 H748', [768, 345], o(5, '@question', { off: 6 }), D.ATT, { w: 6, k: 1.8 }) + t.txt(638, 322, 'One request', o(5, '@question', { off: 6 }), { a: 'middle', s: 'font-size:27px;font-weight:700' }) + D.card(X, 484, W, 120, k.known('log', X + 50, 544, 56) + D.mono(X + 96, 552, LOG[0], 20.5, '#3B4865'), o(5, '@show', { off: 6 })) + t.txt(640, 636, 'One question, one line in the log', o(5, '@cart', { off: 6 }), { a: 'middle', s: 'font-size:26px;font-weight:650' });
    s += t.term(X, 236, W, 226, 'Terminal', o(6, 0)) + t.cmd(X + 12, 304, W - 24, '$ wc -l access.log', o(6, '@command', { now: ['6@command'] })) + t.cmd(X + 12, 338, W - 24, '   12400 access.log', o(6, '@twelve', { now: ['6@twelve'] }));
    s += D.big(X + W / 2, 566, '12,400 requests', 64, 0, o(6, '@twelve', { off: 8 })) + t.txt(X + W / 2, 622, 'in one day', { on: 6, off: 8, wait: '@four' }, { a: 'middle', c: 'k', s: 'font-size:26px' });
    s += t.cmd(X + 12, 372, W - 24, '$ head -n 1 access.log', o(7, '@head', { now: ['7@head'] })) + t.cmd(X + 12, 410, W - 24, LOG[0], o(7, '@first'));
    var mk = function (a, n, c, name, q) { var x = X + 24 + a * 12; return part('<g class="own"><rect x="' + (x - 5) + '" y="393" width="' + (n * 12 + 10) + '" height="34" rx="7" fill="none" stroke="' + c + '" stroke-width="3"/></g><text class="own" x="' + (x + n * 6) + '" y="450" text-anchor="middle" style="font-size:20px;font-weight:650;fill:' + c + '">' + name + '</text>', KP(q)); };
    s += mk(0, 11, '#8DB8FF', 'address', o(7, '@address')) + mk(LOG[0].indexOf('200 2026'), 3, '#F2BD62', 'status', o(8, '@status'));
    [['200', 'Fine', D.GOOD, '@number'], ['401', 'Wrong password', D.BAD, '@four'], ['404', 'Page not found', D.BAD, '@error']].forEach(function (q, j) { var x = X + j * 370; s += D.card(x, 496, 348, 124, '<g class="own"><rect x="' + (x + 22) + '" y="522" width="104" height="72" rx="17" fill="' + k.twoTone(q[2]) + '"/><text x="' + (x + 74) + '" y="571" text-anchor="middle" style="font-size:38px;font-weight:700;fill:#fff">' + q[0] + '</text></g>' + text(x + 146, 550, j ? 'Error' : 'Good', B) + text(x + 146, 584, q[1], { c: 'k', s: 'font-size:21px' }), o(8, q[3], { off: 9 })); });
    // the question
    s += t.txt(X + W / 2, 524, 'Which ten addresses send the most errors?', { on: 9, wait: '@question' }, { a: 'middle', s: 'font-size:32px;font-weight:700' });
    for (i = 0; i < 10; i++) s += part('<g class="own"><rect x="' + (X + i * 110.4) + '" y="554" width="94" height="66" rx="12" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="8 7"/><text x="' + (X + i * 110.4 + 47) + '" y="596" text-anchor="middle" style="font-size:25px;font-weight:650;fill:#8794AE">' + (i + 1) + '</text></g>', KP(o(9, L(9, '@ten', 0) + i * 70)));
    return { s: s, dy: 4, go: D.go(9, { b2: [[X + 60, 457, 1], [3, '@takes', { x: X + 480 }, 700], [3, '@off', { x: X + 700, o: 0 }, 300]] }) };
  };

  var A = fac.p(-165), M = [fac.p(-110), fac.p(0), fac.p(110)], G1 = fac.p(-55), G2 = fac.p(55), Z = fac.p(168), up = function (i, d) { var q = D.at3([-110, 0, 110][i], 0, i === 1 ? 104 : i ? 92 : 100); return [q[0], q[1] - 26]; };
  var FR = function (i) { return D.fac.front(i, {}); };
  // step 3: wash, press, fill, and the belt between them
  S[3] = function () {
    var s = '', R = 836, W = 348, n3 = [{ on: 0, now: ['1@three', '2@first'] }, { on: 0, now: ['1@three', '2@second'] }, { on: 0, now: ['1@three', '2@third'] }];
    s += fac.back({ on: 0, now: ['1@factory'] }) + part('<path class="own" d="M' + D.at3(-196, 0, 29).join(',') + ' L' + D.at3(196, 0, 29).join(',') + '" stroke="#2F6FD8" stroke-width="13" stroke-opacity=".75" stroke-linecap="round"/>', KP(o(4, '@belt', { off: 5 })));
    s += D.mv('a3', D.apple(1.5)) + D.mv('b3', D.apple(1.5)) + D.mv('c3', D.apple(1.5)) + D.mv('j3', D.juice(1.6)) + D.mv('i3', D.juice(1.6)) + D.mv('f3', D.bottle(1.75)) + D.mv('g3', D.bottle(1.75)) + fac.front(n3, {});
    ['Wash', 'Press', 'Fill'].forEach(function (q, i) { var p = up(i); s += t.tag(q, p[0], p[1], { on: 2, now: ['2@' + ['washes', 'presses', 'fills'][i]], wait: '@' + ['first', 'second', 'third'][i] }); });
    s += k.duo(R, 104, W, 'Three machines', 'In one line', { on: 1, now: ['1@three'], wait: '@three' }) + k.duo(R, 214, W, 'Each one has one job', 'And no idea of the others', { on: 3, now: ['3@one'], wait: '@each' }, 0, 0, { on: 3, wait: '@nothing' }) + k.duo(R, 324, W - 0, 'The belt', 'Carries the work on', { on: 4, now: ['4@belt'], wait: '@belt' }, 0, 0, { on: 4, wait: '@carries' });
    var c = D.at3(-186, 50, 26); s += t.tag('A box of fruit', c[0] - 96, c[1] - 52, { on: 5, now: ['5@fruit'], wait: '@box' }) + t.tag('A full bottle', Z[0] - 14, Z[1] + 60, { on: 5, now: ['5@bottle'], wait: '@bottle' });
    return { s: s, dy: 2, go: D.go(5, {
      a3: [A.concat(1), [2, '@washes', { x: G1[0], y: G1[1] }, 900], [2, '@presses', { x: M[1][0], y: M[1][1] }, 500], [2, '@presses', { o: 0 }, 60]],
      j3: [M[1].concat(0), [2, '@presses', { o: 1 }, 40, 520], [2, '@presses', { x: G2[0], y: G2[1] }, 500], [2, '@fills', { x: M[2][0], y: M[2][1] }, 500], [2, '@fills', { o: 0 }, 60]],
      f3: [M[2].concat(0), [2, '@fills', { o: 1 }, 40, 520], [2, '@fills', { x: Z[0], y: Z[1] }, 500], [5, '@out', { x: Z[0] + 46, y: Z[1] + 23, o: 0 }, 340]],
      b3: [A.concat(0), [2, '@presses', { o: 1 }, 200], [4, '@carries', { x: G1[0], y: G1[1] }, 900], [5, '@goes', { x: M[1][0], y: M[1][1] }, 500], [5, '@goes', { o: 0 }, 60]],
      i3: [M[1].concat(0), [5, '@goes', { o: 1 }, 40, 520], [5, '@goes', { x: M[2][0], y: M[2][1] }, 700], [5, '@goes', { o: 0 }, 60]],
      g3: [M[2].concat(0), [5, '@bottle', { o: 1 }, 40, -300], [5, '@bottle', { x: Z[0], y: Z[1] }, 500]],
      c3: [A.concat(0), [4, '@next', { o: 1 }, 200], [5, '@goes', { x: G1[0], y: G1[1] }, 900]] }) };
  };

  // step 4: the second belt for bad fruit, and the one point that is different
  S[4] = function () {
    var s = '', R = 836, W = 348, wp = D.at3(-168, -70, 0), bad = D.at3(-110, -44, 20.5), be = D.at3(-110, -84, 20.5), i, q;
    s += fac.back({ on: 0, now: [] }, { side: 1 }) + D.mv('a4', D.apple(1.5)) + D.mv('b4', D.apple(1.5)) + D.mv('c4', D.apple(1.5)) + D.mv('f4', D.bottle(1.75)) + fac.front([o(0), o(0), o(0)], { side: 1 });
    s += D.mv('e4', D.apple(1.5, 1)) + part(k.halo(wp[0], wp[1], 40, 18) + k.draw('Figure', wp[0], wp[1], 1.5, { who: 'work2', nr: 2 }), KP({ on: 0, now: ['2@worker'] })) + t.tag('Worker', wp[0] - 6, wp[1] - 158, { on: 2, now: ['2@worker'], wait: '@worker' });
    s += t.tag('The second belt', be[0] + 118, be[1] + 46, { on: 1, now: ['1@second'], wait: '@second' });
    s += k.duo(R, 104, W, 'Bad fruit', 'Goes out to the side', { on: 1, off: 3, now: ['1@bad'], wait: '@bad' }, D.BAD, 0, { on: 1, off: 3, wait: '@side' }) + k.duo(R, 214, W, 'The juice', 'It stays clean', { on: 2, off: 3, now: ['2@juice'], wait: '@juice' }, D.GOOD, 0, { on: 2, off: 3, wait: '@clean' });
    s += D.sign(Z[0] + 40, Z[1] - 60, 0, o(2, '@clean', { off: 3 }));
    // one point is different
    s += t.txt(R, 134, 'One difference', { on: 3, wait: '@different' }, { s: 'font-size:28px;font-weight:700' });
    s += k.duo(R, 156, W, 'A machine', 'One apple after the other', { on: 4, now: ['4@one'], wait: '@machine' }, 0, 0, { on: 4, wait: '@one' });
    s += D.card(R, 266, W, 146, '', o(5, '@tool')) + D.mach(R + 56, 339, 84, 112, 'sort', 'sort', o(5, '@sorts'), { z: 21 }) + part('<rect class="own" x="' + (R + 118) + '" y="292" width="216" height="58" rx="10" fill="#EEF2F8" stroke="#A9B9D6" stroke-width="1.500"/>', KP(o(5, '@sorts')));
    [1.35, 1.1, 1.45, 1.2].forEach(function (z, i) { s += D.mv('t4' + i, D.apple(z)); }); s += D.mv('t4s', D.apple(.85)) + t.txt(R + 118, 386, 'Waits for the last one', { on: 5, wait: '@wait' }, { s: 'font-size:20.5px;font-weight:650' });
    var T = { a4: [A.concat(1), [4, '@take', { x: G1[0], y: G1[1] }, 700], [4, '@other', { x: M[1][0], y: M[1][1] }, 600], [4, '@other', { o: 0 }, 60]], b4: [A.concat(0), [4, '@take', { o: 1 }, 160, 100], [4, '@one', { x: G1[0], y: G1[1] }, 700]], c4: [A.concat(0), [4, '@one', { o: 1 }, 160, 200], [4, '@other', { x: G1[0] - 40, y: G1[1] - 20 }, 10, 5000]],
      f4: [Z.concat(1)], e4: [[bad[0], bad[1], 0], [1, '@goes', { o: 1 }, 160], [1, '@goes', { x: be[0], y: be[1] }, 900], [4, '@machine', { o: 0 }, 200]], t4s: [[R + 326, 300, 0], [5, '@last', { x: R + 312, y: 340, o: 1 }, 400], [5, '@first', { x: R + 140 }, 500]] };
    T.b4.push([4, '@other', { x: G1[0], y: G1[1] }, 10]); T.c4 = [A.concat(0), [4, '@one', { o: 1 }, 160, 300]];
    for (i = 0; i < 4; i++) { q = R + 140 + i * 43; T['t4' + i] = [[q - 24, 340, 0], [5, '@sorts', { x: q, o: 1 }, 240, 160 + i * 170], [5, '@first', { x: q + 43 }, 420]]; }
    return { s: s, dy: 2, go: D.go(5, T) };
  };
})();
