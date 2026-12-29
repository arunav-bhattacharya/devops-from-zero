/* Steps 2 to 4: the job runs as its own user and shows its error; behind the stage of a theatre (the comparison, one time): a list at each door, and the stage manager. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D6, o = D.o, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, i;

  // step 2: Victor, the report of today, the job with its own account, its error, and the log that nobody reads
  S[2] = function () {
    k.shell = 'bash'; k.dir = '~'; var s = '', X = 96, W = 712, R = 836, RW = 348, tx = X + 12, w = W - 24, C5 = { off: '5@starts' };
    s += t.who('Victor', 146, 186, 1, { on: 0, now: ['1@victor'] }, {}, 0) + k.duoI('ubuntu', 226, 112, 400, 'The server of Bookshop', 'An online shop for books', { on: 1, now: ['1@server'], wait: '@server' }, { c: 'k' }, { on: 1, wait: '@online' });
    s += D.cal(692, 104, 'Dec', 10, o(2, '@tenth', { now: ['2@tenth'] })) + part('<rect class="hl" x="' + (R - 6) + '" y="106" width="' + (RW + 12) + '" height="276" rx="22"/><g transform="translate(' + R + ' 112)">' + k.rack(RW, 264, '', 'Server') + '</g>' + k.known('bookshop', R + 90, 244, 84) + text(R + 152, 253, 'Bookshop', { s: 'font-size:28px;font-weight:700' }), KP({ on: 1, off: '3@small', now: ['1@bookshop'], wait: '@server' }));
    // the terminal: high for the report, and low when the log comes
    s += t.term(X, 238, W, 392, 'Terminal', { on: 0, off: '5@starts', now: [] }) + D.prompt(tx, 306, { on: 0, off: '2@cat' });
    s += t.cmd(tx, 306, w, '$ cat /srv/reports/sales-2026-12.csv', o(2, '@cat', Object.assign({ now: ['2@cat'] }, C5)));
    D.BOOKS.forEach(function (q, i) { s += t.cmd(tx, 362 + i * 54, w, q + ',' + D.OLD[i], o(2, L(2, '@reads', 0) + i * 110, { off: '5@starts', now: i > 3 ? ['2@three'] : [] })); });
    s += t.term(X, 226, W, 150, 'Terminal', o(5, '@starts+200')) + t.cmd(tx, 290, w, '$ sudo -u report sales-report', o(5, '@sudo', { now: ['5@sudo'] })) + t.cmd(tx, 324, w, '/usr/local/bin/sales-report: line 12:', o(6, '@sees')) + t.cmd(tx, 356, w, '/srv/reports/sales-2026-12.csv: ' + D.red('Permission denied'), o(6, '@sees', { now: ['6@permission'] }), 1);
    s += D.card(X, 398, 1088, 240, '', o(5, '@way', { off: '7@each' })) + '<g id="g2w">' + D.tag(X + 150, 470, 'victor', o(5, '@way', { off: '7@each' }), 1.25) + t.ar('M' + (X + 268) + ',470 H' + (X + 376), [X + 388, 470], o(5, '@report', { off: '7@each' }), k.NAVY, { w: 3.4, k: 1.3 }) + D.tag(X + 510, 470, 'report', o(5, '@report', { off: '7@each' }), 1.25) + t.txt(X + 640, 479, 'The same user as in the night', { on: 5, off: '7@each', wait: '@report' }, { s: 'font-size:26px;font-weight:600' }) + '</g>';
    s += D.big(X + 544, 594, 'Permission denied', 58, '#B24A31', o(6, '@permission', { off: '7@each' }));
    // the job
    s += D.card(R, 112, RW, 264, '<g class="own">' + D.gear(R + 62, 176, 42, D.USER.report) + '</g>' + text(R + 124, 164, 'The job', { s: 'font-size:28px;font-weight:700' }), o(3, '@program', { now: ['3@program'] })) + part(D.mono(R + 124, 200, 'sales-report', 22, 0, 0, 650), KP(o(3, '@job')));
    s += D.night(R + 62, 280, 38, o(3, '@night')) + t.txt(R + 124, 272, 'Each night', { on: 3, wait: '@night' }, B) + t.txt(R + 124, 304, 'at 23:30', { on: 3, wait: '@eleven' }, { c: 'k' });
    s += t.txt(R + 24, 352, 'Its account', { on: 4, wait: '@account#2' }, { c: 'k', s: 'font-size:22px' }) + D.tag(R + 240, 346, 'report', o(4, '@name', { now: ['4@name', '5@report'] }), 1);
    // the log file: one line for each night
    s += D.card(X, 398, 1088, 240, k.known('log', X + 40, 434, 40) + D.mono(X + 74, 442, '/var/log/sales-report.log', 22, 0, 0, 650) + '<path class="own" d="M' + (X + 1) + ',466 H1183" stroke="#D5DCE8" stroke-width="1.600"/>', o(7, '@log', { now: ['7@log'] }), 0);
    for (i = 0; i < 9; i++) s += part(text(X + 28 + (i % 3) * 356, 506 + Math.floor(i / 3) * 48, 'Night ' + (i + 1), { c: 'k', s: 'font-size:20px' }) + D.mono(X + 112 + (i % 3) * 356, 506 + Math.floor(i / 3) * 48, 'Permission denied', 20, '#8E3A26'), KP(o(7, L(7, '@line', 0) + i * 90)));
    s += t.txt(1156, 442, 'Nobody looks here', { on: 7, wait: '@nobody' }, { a: 'end', s: 'font-size:24px;font-weight:650;fill:#8E3A26' });
    return { s: s, dy: 2, go: D.go(7, { g2w: [[0, 48, 1], [6, 0, { y: 0 }, 400]] }) };
  };

  // the list of one door, large
  var list = function (y, o0, now, f) {
    var X = 818, W = 366, s = D.card(X, y, W, 322, '<rect class="own" x="' + X + '" y="' + (y + 12) + '" width="5" height="298" rx="2.500" fill="#8DA3C4"/>' + text(X + 28, y + 42, 'The list at this door', { s: 'font-size:25px;font-weight:700' }) + '<path class="own" d="M' + (X + 24) + ',' + (y + 62) + ' H' + (X + W - 24) + '" stroke="#D5DCE8" stroke-width="1.800"/>', Object.assign({}, o0, { now: ['1@list'] }));
    [['The owner', 'Clara', 1, 1], ['One group', 'The actors', 1, 1], ['All others', 'Everyone', 1, 0]].forEach(function (q, i) { var v = y + 74 + i * 80;
      s += part('<rect class="hl" x="' + (X + 14) + '" y="' + v + '" width="' + (W - 28) + '" height="72" rx="10"/>' + text(X + 28, v + 31, q[0], { c: 'k', s: 'font-size:21px' }) + text(X + 28, v + 60, q[1], B), KP(f[i])); });
    return s;
  };
  // step 3
  S[3] = function () {
    var s = '', X = 818, y = 112, hd, T = {}, g = D.at(-72, 18), i, v;
    s += D.hall({ on: 0, now: ['1@theater', '1@door'] }); for (i = 0; i < 3; i++) s += D.open('h3o' + i, i, o(0, 0));
    s += list(y, o(1, '@list'), 0, [o(2, '@owner', { now: ['2@owner'] }), o(2, '@group', { now: ['2@group'] }), o(2, '@others', { now: ['2@others', '4@counts'] })]);
    [0, 1, 2].forEach(function (i) { v = y + 74 + i * 80 + 36; s += part(D.eye(X + W3 - 88, v, 1), KP(o(3, '@look', { cls: 'keep' }))) + part(D.pencil(X + W3 - 40, v, i < 2 ? 1 : 0), KP(o(3, '@change'))); });
    s += t.txt(X + 26, y + 356, 'Eye: look', { on: 3, wait: '@look' }, { c: 'k', s: 'font-size:22px' }) + t.txt(X + 156, y + 356, 'Pencil: also change', { on: 3, wait: '@change' }, { c: 'k', s: 'font-size:22px' });
    s += D.man('p3m', D.MASTER, { on: 0, now: ['5@master'] }, D.ring) + D.man('p3t', D.TECH, { on: 0, now: ['4@guard'] }) + D.stand(-72, 18, D.GUARD, { on: 4, now: ['4@guard'], wait: '@guard' });
    hd = D.head(-72, 18); s += t.tag('Guard', hd[0] - 6, hd[1] - 8, { on: 4, now: ['4@guard'], wait: '@guard' });
    s += D.mv('f3', '<rect class="own" x="' + (X + 12) + '" y="' + (y + 72) + '" width="' + (W3 - 24) + '" height="76" rx="13" fill="none" stroke="#2F6FD8" stroke-width="5"/>', o(4, '@down'));
    s += k.duo(X, 510, 366, 'A technician', 'May look, and not change', { on: 4, off: 5, now: ['4@counts'], wait: '@guard' }, 0, 0, { on: 4, off: 5, wait: '@counts' });
    s += k.duo(X, 510, 366, 'The house master', 'The key for all doors', { on: 5, now: ['5@master'], wait: '@master' }, D.USER.root, 0, { on: 5, wait: '@key' });
    var A = D.at(60, -34), M0 = D.at(-104, 6), t0 = D.at(-18, 2);
    T.p3t = [[t0[0] + 60, t0[1] + 30, 0], [4, 0, { o: 1 }, 260], [4, '@down', { x: t0[0], y: t0[1] }, 700], [5, 0, { o: 0 }, 260]];
    T.f3 = [[0, 0, 0], [4, '@down', { o: 1 }, 200], [4, '@down', { y: 80 }, 420, 620], [4, '@first', { y: 160 }, 420, 300], [5, 0, { o: 0 }, 200]];
    var a = D.at(D.doorU(0) + 6, 34), b = D.at(D.doorU(1), 34), c = D.at(D.doorU(2), 34), z = D.at(108, 20);
    T.p3m = [[z[0], z[1], 0], [5, '@person', { o: 1 }, 260], [5, '@master', { x: c[0], y: c[1] }, 520, -300], [5, '@key', { x: b[0], y: b[1] }, 620, -200], [5, '@key', { x: D.at(-26, 14)[0], y: D.at(-26, 14)[1] }, 620, 200]];
    T.h3o0 = [[0, 0, 0], [5, '@all', { o: 1 }, 200]]; T.h3o1 = [[0, 0, 0], [5, '@key', { o: 1 }, 200, 200]]; T.h3o2 = [[0, 0, 0], [5, '@master', { o: 1 }, 200]];
    return { s: s, dy: 2, go: D.go(5, T) };
  };
  var W3 = 366;

  // step 4: the stage manager, and the one point that is different
  S[4] = function () {
    var s = '', X = 818, W = W3, T = {}, off = { off: 5 }, m = [-66, -6], hd = D.head(m[0], m[1] + 6), a = D.at(104, -34, 0), b = D.at(46, 8, 12), i;
    s += D.stage({ on: 0, off: 5, now: ['1@show'] }) + D.light('l4', o(0, 0, off));
    s += D.man('p4a', D.ACTOR, { on: 3, off: 5, now: ['3@person'], wait: '@sign' }) + D.stand(m[0], m[1] + 8, D.MANAGER, { on: 0, off: 5, now: ['1@manager', '2@manager', '4@manager'] }) + D.pic('D06Desk', m[0] + 4, m[1] - 18, { on: 0, off: 5, now: [] });
    s += t.tag('Stage manager', hd[0] - 4, hd[1] - 2, { on: 1, off: 5, now: ['1@manager'], wait: '@manager' });
    var hc = D.at(46, 8, 112); s += t.tag('Clara', hc[0] + 66, hc[1] + 30, { on: 3, off: 5, now: ['3@person'], wait: '@goes+900' });
    // the plan
    s += D.card(X, 112, W, 246, '<rect class="own" x="' + X + '" y="124" width="5" height="222" rx="2.500" fill="#8DA3C4"/>' + text(X + 28, 152, 'The plan', { s: 'font-size:25px;font-weight:700' }), o(2, '@plan', { off: 5, now: ['2@plan'] }));
    [['What', 'The show', '@what', []], ['When', '19:30', '@when', ['3@minute']], ['Who', 'Clara', '@who', ['3@person']]].forEach(function (q, i) { var v = 170 + i * 60; s += part('<rect class="hl" x="' + (X + 14) + '" y="' + v + '" width="' + (W - 28) + '" height="52" rx="9"/>' + text(X + 28, v + 34, q[0], { c: 'k' }) + text(X + W - 28, v + 34, q[1], { a: 'end', s: 'font-size:26px;font-weight:700' }), KP(o(2, q[2], { off: 5, now: ['2' + q[2]].concat(q[3]) }))); });
    // the book
    s += D.card(X, 382, W, 222, '<rect class="own" x="' + X + '" y="394" width="5" height="198" rx="2.500" fill="#8DA3C4"/>' + text(X + 28, 422, 'The book', { s: 'font-size:25px;font-weight:700' }), o(4, '@manager', { off: 5, now: ['4@book'] }));
    s += part(text(X + 28, 482, 'Saturday', { c: 'k' }) + text(X + 140, 482, 'A good show', B), KP(o(4, '@writes', off))) + part(text(X + 28, 546, 'Sunday', { c: 'k' }) + text(X + 140, 546, 'The light failed', B), KP(o(4, '@bad', off)));
    s += D.sign(X + W - 36, 474, 0, o(4, '@evening', off), .9) + D.sign(X + W - 36, 538, 1, o(4, '@bad', off), .9);
    // the guard and a friend; Linux
    s += D.hall({ on: 5, now: ['5@guard'] }) + D.open('h4o', 0, o(5, 0)) + D.stand(-72, 18, D.GUARD, { on: 5, now: ['5@guard'] }) + D.man('p4f', D.FRIEND, { on: 5, now: ['5@friend'] });
    var h2 = D.head(-72, 18); s += t.tag('Guard', h2[0] - 6, h2[1] - 8, { on: 5, now: ['5@guard'], wait: '@guard' });
    s += k.duo(X, 112, W, 'A guard', 'Makes an exception', { on: 5, now: ['5@guard'], wait: '@guard' }, 0, 0, { on: 5, wait: '@exception' });
    var h3 = D.head(D.doorU(0) + 22, 38); s += t.tag('A friend', h3[0] + 78, h3[1] + 38, { on: 5, now: ['5@friend'], wait: '@friend' });
    s += D.card(X, 236, W, 330, k.known('linux', X + 52, 288, 60) + text(X + 98, 298, 'Linux', { s: 'font-size:30px;font-weight:700' }) + D.padlock(X + W / 2, 392, 2.5, '#3F66A9'), o(6, '@linux', { now: ['6@linux'] }));
    s += t.txt(X + W / 2, 502, 'No exception for a friend', { on: 6, wait: '@no' }, { a: 'middle', s: 'font-weight:650' }) + t.txt(X + W / 2, 540, 'Only for root', { on: 6, wait: '@root' }, { a: 'middle', s: 'font-weight:650;fill:#8E3A26' });
    T.l4 = [[0, 0, 0], [3, '@sign', { o: 1 }, 260]]; T.p4a = [[a[0], a[1], 0], [3, '@sign', { o: 1 }, 200], [3, '@goes', { x: b[0], y: b[1] }, 900]];
    var f0 = D.at(-20, -10), f1 = D.at(D.doorU(0) + 22, 38); T.p4f = [[f0[0], f0[1], 1], [5, '@exception', { x: f1[0], y: f1[1] }, 900, 100]]; T.h4o = [[0, 0, 0], [5, '@exception', { o: 1 }, 200, -100]];
    return { s: s, dy: 2, go: D.go(6, T) };
  };
})();
