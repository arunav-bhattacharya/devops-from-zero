/* Steps 22 to 24: when you need a service, the rules, and the first of the next month. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D6, o = D.o, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, X = 96, W = 1088, BIG = { s: 'font-size:28px;font-weight:700' }, GRN = '#2F7D55', NAVY = k.NAVY;
  var midW = function (z, c) { return { a: 'middle', s: 'font-size:' + (z || 24) + 'px;font-weight:650' + (c ? ';fill:' + c : '') }; }, leftW = function (z, c) { return { s: 'font-size:' + (z || 24) + 'px;font-weight:650' + (c ? ';fill:' + c : '') }; };

  // step 22: three cases
  S[22] = function () {
    k.dir = '~'; var s = '', H = 162, Y = [112, 292, 472], R = 640, i, q;
    [['One time', 'd6job', 2, '@one', 'Now', '@time'], ['Only for you', 'laptop', 3, '@only', 'On your own laptop', '@laptop'], ['On a server', 'node', 4, '@server', 'For other people', '@other']].forEach(function (r, i) { var y = Y[i];
      s += part(D.box(X, y, W, H, '#F6F8FC', '#C3CEE2', 14, 1) + text(X + 56, y + 96, i + 1, { a: 'middle', s: 'font-size:46px;font-weight:700;fill:#A9B9D6' }), KP(o(0, 0, { off: r[2] })));
      s += D.card(X, y, W, H, text(X + 56, y + 96, i + 1, { a: 'middle', s: 'font-size:46px;font-weight:700;fill:#2F6FD8' }) + k.known(r[1], X + 130, y + 81, 66), o(r[2], 0, { now: i === 2 ? ['4', '5'].map(Number) : [r[2]] })) + t.txt(X + 184, y + 74, r[0], { on: r[2], wait: r[3] }, { s: 'font-size:29px;font-weight:700' }) + t.txt(X + 184, y + 110, r[4], { on: r[2], wait: r[5] }, { c: 'k', s: 'font-size:25px' }); });
    s += t.ar('M582,193 H610', [622, 193], o(2, '@start'), NAVY, { w: 3.6, k: 1.3 }) + t.ar('M582,373 H610', [622, 373], o(3, '@cron'), NAVY, { w: 3.6, k: 1.3 }) + t.ar('M582,553 H610', [622, 553], o(5, 0), NAVY, { w: 3.6, k: 1.3 });
    s += t.txt(R, 172, 'Start it by hand', { on: 2, wait: '@start' }, BIG) + t.chip(R, 218, 400, '$ sudo -u report sales-report', o(2, '@correct'));
    s += part('<g class="own"><rect x="' + R + '" y="318" width="86" height="110" rx="6" fill="#FBF8EE" stroke="#C9BE9C" stroke-width="1.800"/>' + [340, 360, 380, 400].map(function (v) { return '<path d="M' + (R + 14) + ',' + v + ' h16 M' + (R + 38) + ',' + v + ' h34" stroke="#A99A6C" stroke-width="4" stroke-linecap="round"/>'; }).join('') + '</g>' + text(R + 112, 366, 'A line in cron', BIG), KP(o(3, '@cron'))) + t.txt(R + 112, 402, 'This is enough', { on: 3, wait: '@enough' }, leftW(24, GRN));
    s += D.tag(R + 80, 516, 'report', o(5, '@user'), 1.1) + t.txt(R + 184, 524, 'A user of its own', { on: 5, wait: '@user' }, leftW(25)) + k.file(R, 562, 'sales-report.service', o(5, '@service'), { icon: 'd6job', w: 292 }).s + k.file(R + 306, 562, '.timer', o(5, '@timer'), { icon: 'schedule', w: 150 }).s;
    return { s: s, dy: 2 };
  };

  // step 23: the rules
  S[23] = function () {
    return { s: k.dos([['Look at the owner first', 'The letters alone do not help', 2, '@look', '@letters'], ['Give each job its own user', 'A fault then stays small', 3, '@give', '@fault'], ['Start a job through systemd', 'The user is always the same', 4, '@start', '@user']], [['Put sudo in front at once', 'First find the missing right', 5, '@put', '@find'], ['Use 777', 'Each user can change the file', 6, '@use', '@each'], ['Send errors where nobody looks', 'A fault can stay for days', 7, '@send', '@fault']]), dy: 10 };
  };

  // step 24: January, and your turn
  S[24] = function () {
    k.dir = '~'; var s = '', T = {}, TX = 372, TW = 812, tx = TX + 12, w = TW - 24, FY = 322, FW = 588, fx = function (i) { return X + 104 + i * 190; }, F3 = 'sales-2027-01.csv';
    s += t.who('Victor', 146, 206, 1.25, { on: 0, now: ['2@victor'] }, {}, 0) + D.cal(224, 118, 'Jan', 1, o(0, 0, { now: ['1@january'] }), 1.12);
    s += t.term(TX, 112, TW, 184, 'Terminal', o(0, 0)) + D.prompt(tx, 176, { on: 0, off: '2@starts' }) + t.cmd(tx, 176, w, '$ sudo systemctl start sales-report', o(2, '@starts', { now: ['2@systemd'] })) + t.cmd(tx, 208, w, '$ ls -l /srv/reports', o(3, 0)) + t.cmd(tx, 240, w, '...', o(3, 0)) + t.cmd(tx, 272, w, D.ls('report', 'report', 87, 'Jan  1 15:12', F3, D.grn), o(3, '@file', { now: ['3@belongs'] }));
    s += k.folder(X, FY, FW, 236, '/srv/reports', o(0, 0, { now: [] })); [['2026-11', 0], ['2026-12', 1]].forEach(function (q) { s += part(k.fileSign(fx(q[1]), FY + 116, 92) + D.mono(fx(q[1]), FY + 194, q[0], 22, 0, 'middle', 650), KP(o(0, 0))); });
    s += part(D.box(fx(2) - 40, FY + 72, 80, 98, '#F8FAFD', '#8EA3C6', 9, 1) + D.mono(fx(2), FY + 194, '2027-01', 22, '#7C879C', 'middle', 650), KP(o(1, '@file', { off: '3@new' }))) + part(k.fileSign(fx(2), FY + 116, 92, 'good') + D.mono(fx(2), FY + 194, '2027-01', 22, GRN, 'middle', 650), KP(o(3, '@new', { now: [] })));
    s += D.mv('j24', '<g class="own">' + D.gear(0, 0, 25, D.USER.report) + '</g>', { on: 3 }); T.j24 = [[fx(2) + 40, FY - 30, 0], [3, '@night', { o: 1 }, 160], [3, '@writes', { x: fx(2) + 36, y: FY + 148 }, 620]];
    s += D.night(752, 410, 48, o(3, '@night')) + part(D.mono(752, 492, '23:30', 24, 0, 'middle', 700), KP(o(3, '@night'))) + t.txt(752, 530, 'New numbers', { on: 3, wait: '@numbers' }, midW(20, GRN));
    // the drawer, as in the opening
    s += D.drawer(828, 312, 356, F3, [], o(3, '@belongs')) + D.lockKey(828, 312, 356, 0, 'report', o(3, '@belongs', { now: ['4@user'] })) + D.lockKey(828, 312, 356, 1, 'report', o(3, '@belongs'), '#75829B') + D.lockKey(828, 312, 356, 2, 'all', o(3, '@belongs'), '#75829B');
    s += t.txt(640, 624, 'Each job runs as its own user, not as root', { on: 4, off: 5, wait: '@let' }, midW(32, GRN));
    // your turn
    s += D.card(X, 584, 400, 58, D.mono(X + 66, 621, 'ls -l', 26, 0, 0, 700) + text(X + 160, 621, 'on your own files', { s: 'font-size:22px;font-weight:600' }), o(5, '@look', { now: ['5@look'] })) + k.num(X + 34, 613, 1, o(5, '@look')) + D.card(X + 420, 584, 668, 58, text(X + 486, 621, 'Is the owner the user of the job?', { s: 'font-size:26px;font-weight:700' }), o(6, 0, { now: ['6@owner'] })) + k.num(X + 454, 613, 2, o(6, 0));
    return { s: s, dy: 0, go: D.go(6, T) };
  };
})();
