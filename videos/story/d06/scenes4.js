/* Steps 17 to 21: systemd, the timer, a start by hand with the correct user, the journal, and a bad night on purpose. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D6, o = D.o, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.tokd, X = 96, W = 1088, BIG = { s: 'font-size:28px;font-weight:700' }, RED = '#8E3A26', GRN = '#2F7D55', NAVY = k.NAVY;
  var midW = function (z, c) { return { a: 'middle', s: 'font-size:' + (z || 24) + 'px;font-weight:650' + (c ? ';fill:' + c : '') }; }, leftW = function (z, c) { return { s: 'font-size:' + (z || 24) + 'px;font-weight:650' + (c ? ';fill:' + c : '') }; };
  var F1 = 'sales-report.service', F2 = 'sales-report.timer', gearBig = function (x, y, r) { return '<g class="own">' + D.gear(x, y, r, D.USER.report) + '</g>'; };
  var book = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M0,-22 q-20,-12 -40,-4 v44 q20,-8 40,4 q20,-12 40,-4 v-44 q-20,-8 -40,4z" fill="#fff" stroke="#3F66A9" stroke-width="3" stroke-linejoin="round"/><path d="M0,-22 V22 M-32,-12 q12,-4 24,1 M-32,0 q12,-4 24,1 M8,-11 q12,-5 24,-1 M8,1 q12,-5 24,-1" fill="none" stroke="#3F66A9" stroke-width="2.600" stroke-linecap="round"/></g>'; };

  // step 17: systemd starts the services; it changes the user before the job runs
  S[17] = function () {
    k.shell = 'bash'; k.dir = '~'; var s = '', T = {}, off = { off: 3 }, tx = X + 12, TW = 640, fx = 768, fw = 416, i;
    s += t.txt(X, 156, 'Who reads this file?', { on: 0, off: '1@systemd' }, { s: 'font-size:44px;font-weight:700' }) + D.word(X, 156, 'systemd', 'The first process on most Linux servers', o(1, '@systemd'), o(1, '@first'));
    s += D.card(X, 186, W, 120, k.known('d6prog', X + 66, 246, 76) + D.mono(X + 126, 256, 'systemd', 32, 0, 0, 700) + text(X + 440, 256, 'Process', { c: 'k', s: 'font-size:25px' }) + D.mono(X + 548, 260, '1', 44, '#1F4FA8', 0, 700), o(1, '@systemd', { now: ['1@process', '5@systemd'] })) + D.tag(X + W - 100, 246, 'root', o(1, '@process', { now: ['5@root'] }), 1.25);
    s += D.card(X + 294, 420, 500, 190, k.fileSign(X + 374, 515, 110) + D.mono(X + 450, 510, F1, 26, 0, 0, 700) + text(X + 450, 548, 'The file of Victor', { c: 'k' }), o(0, 0, { off: 2, now: ['1@file'] })) + t.ar('M640,408 V340', [640, 326], o(1, '@systemd', { off: 2 }), D.BLUE, { a: -90, w: 4.4, k: 1.5 }) + t.txt(664, 372, 'systemd reads it', { on: 1, off: 2, wait: '@systemd' }, leftW(25, '#1F4FA8'));
    [['nginx', 'The web server', 'nginx'], ['log', 'The system log', 0], ['d6job', 'The sales report', 0]].forEach(function (q, i) { var x = X + i * 371, cx = x + 173, w = L(2, '@starts', 0) + i * 240; s += t.ar('M' + cx + ',318 V360', [cx, 372], o(2, w, off), NAVY, { a: 90, w: 4, k: 1.4 }) + D.card(x, 386, 346, 210, k.known(q[0], cx, 456, 84) + text(cx, 536, q[1], midW(27)), o(2, w, off)) + (i < 2 ? part(D.signSvg(cx - 44, 566, 0, .9) + text(cx - 18, 575, 'Runs', leftW(23, GRN)), KP(o(2, '@services', off))) : part(D.signSvg(cx - 44, 566, 1, .9) + text(cx - 18, 575, 'Failed', leftW(23, RED)), KP(o(2, '@fails', off)))); });
    // the two files go into the folder of systemd
    s += t.term(X, 336, TW, 150, 'Terminal', o(3, 0, { off: 5 })) + t.cmd(tx, 402, TW - 24, '$ sudo cp sales-report.* /etc/systemd/system/', o(3, '@copies', { off: 5, now: ['3@copies'] })) + t.cmd(tx, 440, TW - 24, '$ sudo systemctl daemon-reload', o(4, '@command', { off: 5, now: ['4@command'] }));
    s += k.folder(fx, 356, fw, 280, '/etc/systemd/system', o(3, '@copies', { off: 5 }));
    [F1, F2].forEach(function (q, i) { s += D.mv('s17' + i, k.fileSign(26, 0, 46) + D.mono(60, 8, q, 22, 0, 0, 650), { on: 3, off: 5 }); T['s17' + i] = [[X + 40, 536 + i * 66, 1], [3, '@into', { x: fx + 34 }, 640, i * 140], [3, '@into', { y: 450 + i * 84 }, 300]]; });
    s += t.ar('M' + (fx + 330) + ',382 V330', [fx + 330, 318], o(4, '@tells', { off: 5 }), D.BLUE, { a: -90, w: 4, k: 1.4 }) + t.txt(X, 596, 'It reads its files again', { on: 4, off: 5, wait: '@read' }, leftW(32, '#1F4FA8'));
    // the user changes before the program runs
    s += D.card(X, 336, W, 286, '', o(5, 0, { off: 6 })) + part(k.known('d6prog', X + 170, 430, 100) + text(X + 170, 512, 'A new process', midW(25)), KP(o(5, 0, { off: 6 }))) + D.mv('r17', D.tagSvg('root', 1.4), { on: 5, off: 6 }) + D.mv('p17', D.tagSvg('report', 1.4), { on: 5, off: 6 }) + t.ar('M' + (X + 340) + ',430 H' + (X + 690), [X + 704, 430], o(5, '@starts', { off: 6 }), NAVY, { w: 4.4, k: 1.6 }) + t.txt(X + 516, 408, 'Then the job starts', { on: 5, off: 6, wait: '@starts' }, midW(26)) + part(gearBig(X + 860, 430, 66), KP(o(5, '@starts', { off: 6 }))) + t.txt(X + 860, 584, 'Runs as report', { on: 5, off: 6, wait: '@starts' }, midW(26, GRN));
    T.r17 = [[X + 170, 566, 1], [5, '@changes', { o: 0 }, 200]]; T.p17 = [[X + 170, 566, 0], [5, '@changes', { o: 1 }, 220, 200]];
    // the stage manager, one small sign
    s += t.txt(X, 368, 'The stage manager of the server', { on: 6, wait: '@stage' }, { s: 'font-size:32px;font-weight:700' });
    [['What runs', '@what', function (x) { return gearBig(x, 478, 46); }], ['When', '@when', function (x) { return D.nightSvg(x, 478, 48); }], ['Who does it', '@who', function (x) { return '<g transform="translate(' + x + ' 478)">' + D.tagSvg('report', 1.4) + '</g>'; }]].forEach(function (q, i) { var x = X + i * 371; s += D.card(x, 396, 346, 220, q[2](x + 173) + text(x + 173, 588, q[0], midW(28)), o(6, q[1], { now: ['6' + q[1]] })); });
    return { s: s, dy: 0, go: D.go(6, T) };
  };

  // step 18: the timer
  D.TIMER = [C.k('[Unit]'), 'Description=Sales report each night', '', C.k('[Timer]'), 'OnCalendar=' + C.s('*-*-* 23:30:00'), 'Persistent=' + C.s('true'), '', C.k('[Install]'), 'WantedBy=' + C.s('timers.target')].map(function (q) { return q.replace(/\[(\w+)\]/, k.apart('[$1]')).replace('*-*-*', k.apart('*-*-*')); });
  S[18] = function () {
    k.dir = '~'; var s = '', EW = 560, R = 680, RW = 504, y = function (i) { return 184 + i * 31; }, tx = X + 12, w = W - 24, a3 = { off: 4 }, q4 = { off: 6 }, T = {};
    s += k.duoI('d6job', R, 112, RW, F1, 'What runs', o(0, 0, { now: ['1@service'] }), { c: 'k' }) + k.duoI('schedule', R, 222, RW, F2, 'When', o(1, '@timer', { now: ['1@timer', '2@timer'] }), { c: 'k' }, { on: 1, wait: '@when' });
    s += t.ide(X, 112, EW, 344, F2, o(2, '@timer', { now: [] })); D.TIMER.forEach(function (q, i) { s += t.src(X + 8, y(i), EW - 16, i + 1, q, o(2, L(2, '@timer', 0) + 100 + i * 50, { now: i === 4 ? ['2@time'] : i === 5 ? ['3@persistent'] : i > 6 && q ? ['4@last'] : [] }), 0); });
    s += part(k.known('schedule', X + 280, 260, 150) + text(X + 280, 384, 'A timer', { a: 'middle', s: 'font-size:38px;font-weight:700' }), KP(o(1, '@timer', { off: '2@timer' })));
    s += D.card(R, 332, RW, 124, '', o(2, '@time', { now: ['2@night'] })) + D.night(R + 72, 394, 46, o(2, '@time')) + part(D.mono(R + 146, 388, '23:30', 40, '#1F4FA8', 0, 700) + text(R + 146, 426, 'Each night', { c: 'k', s: 'font-size:25px' }), KP(o(2, '@night')));
    // the server was off at the time
    s += D.card(X, 476, W, 160, text(X + 24, 518, 'Server', { c: 'k', s: 'font-size:22px' }) + D.box(X + 130, 496, 330, 34, '#CFE8DF', '#7FB59B', 8) + text(X + 295, 521, 'On', midW(22)) + text(X + 24, 588, 'Job', { c: 'k', s: 'font-size:22px' }), o(3, '@server', a3));
    s += part(D.box(X + 460, 496, 220, 34, '#F6D5CB', '#C98F80', 8) + text(X + 570, 521, 'Off', midW(22, RED)), KP(o(3, '@off', a3))) + part('<path class="own" d="M' + (X + 560) + ',538 V604" stroke="#B4553F" stroke-width="3" stroke-dasharray="7 6"/>' + text(X + 548, 594, '23:30: missed', { a: 'end', s: 'font-size:23px;font-weight:650;fill:' + RED }), KP(o(3, '@time', a3))) + part(D.box(X + 680, 496, 380, 34, '#CFE8DF', '#7FB59B', 8) + text(X + 870, 521, 'The next start', midW(22)), KP(o(3, '@next', a3))) + part(gearBig(X + 716, 584, 26) + text(X + 754, 593, 'The job runs now', leftW(24, GRN)), KP(o(3, '@runs', a3)));
    // the last two lines: this timer starts with all the others
    s += D.card(X, 476, W, 160, k.known('node', X + 62, 556, 64) + text(X + 108, 566, 'The server starts', leftW(26)), o(4, 0, { off: 5, now: [] })) + t.ar('M' + (X + 336) + ',556 H' + (X + 396), [X + 410, 556], o(4, '@start', { off: 5 }), NAVY, { w: 4, k: 1.3 });
    [0, 1, 2, 3].forEach(function (i) { var x = X + 456 + i * 74; s += part(k.known('schedule', x, 536, 58, i ? { c: '#A9B4C6' } : {}), KP(o(4, i ? '@all' : '@timer', { off: 5 }))); }); s += t.txt(X + 426, 606, 'All the timers start together', o(4, '@all', { off: 5 }), leftW(24));
    s += t.txt(X + 790, 545, 'This one is with them', o(4, '@together', { off: 5 }), leftW(25, GRN));
    s += t.term(X, 474, W, 162, 'Terminal', o(5, 0, q4)) + t.cmd(tx, 536, w, '$ sudo systemctl enable --now sales-report.timer', o(5, '@enable', Object.assign({ now: ['5@enable'] }, q4))) + t.cmd(tx, 566, w, '$ systemctl list-timers sales-report.timer', o(5, '@switches', q4)) + t.cmd(tx, 592, w, '<tspan fill="#A9B4C6">NEXT                         UNIT                ACTIVATES</tspan>', o(5, '@later', q4)) + t.cmd(tx, 618, w, 'Thu 2026-12-10 23:30:00 UTC  sales-report.timer  sales-report.service', o(5, '@later', q4));
    // the line of cron
    s += D.mv('c18', '<g class="own"><rect x="0" y="0" width="500" height="150" rx="6" fill="#FBF8EE" stroke="#C9BE9C" stroke-width="1.800"/><path d="M20,52 H480" stroke="#DDD3B4" stroke-width="1.800"/></g>' + text(24, 36, 'cron, the older timetable', leftW(24)) + D.mono(24, 88, '23:30  sales-report', 24, 0, 0, 650) + text(24, 126, 'The old start of the job', { c: 'k', s: 'font-size:22px' }), { on: 6 });
    s += t.txt(640, 520, 'Timer and cron:', { on: 7, wait: '@two' }, leftW(26)) + t.txt(640, 556, 'two times each night', { on: 7, wait: '@two' }, leftW(26, RED)) + t.chip(620, 604, 564, '$ sudo rm /etc/cron.d/sales-report', o(7, '@deletes', { now: ['7@deletes'] }));
    T.c18 = [[X, 520, 0], [6, '@line', { y: 484, o: 1 }, 400], [7, '@deletes', { x: X - 30, o: 0 }, 420, 500]];
    s += part(D.box(X, 484, 500, 150, '#F3F6FB', '#A9B9D6', 12, 1) + text(X + 250, 568, 'No line in cron', midW(26, GRN)), KP(o(7, L(7, '@deletes', 0) + 1000)));
    return { s: s, dy: 2, go: D.go(7, T) };
  };

  // step 19: Victor gives the order, systemd starts the job
  S[19] = function () {
    k.dir = '~'; var s = '', tx = X + 12, w = W - 24, q5 = { off: 6 }, n = function (i) { return X + i * 390; }, NW = 308, T = {};
    s += t.term(X, 112, W, 204, 'Terminal', o(0, 0)) + D.prompt(tx, 178, { on: 0, off: 2 }) + t.typ('t19', tx, 178, w, '$ sudo systemctl start sales-report', o(2, 0, { now: ['2@start'] }), L(2, '@sudo', 0) - 100, 46);
    s += t.cmd(tx, 214, w, '$ ls -l /srv/reports', o(5, '@looks', { now: ['5@looks'] })) + t.cmd(tx, 248, w, D.ls('report', 'report', 94, 'Nov 30 23:30', D.F11, D.grn), o(5, '@owner')) + t.cmd(tx, 282, w, D.ls('report', 'report', 93, 'Dec 10 10:05', D.F12, D.grn), o(5, '@owner', { now: ['5@report'] }));
    // the chain
    s += D.card(n(0), 350, NW, 280, k.known('person', n(0) + NW / 2, 430, 96) + text(n(0) + NW / 2, 516, 'Victor', midW(29)), o(1, '@hand', { off: 6, now: ['1@hand', '3@sudo'] })) + t.txt(n(0) + NW / 2, 554, 'Gives the order', { on: 1, off: 6, wait: '@asks' }, { a: 'middle', c: 'k' }) + part(D.mono(n(0) + 56, 602, 'sudo', 24, '#8E3A26', 0, 700) + text(n(0) + 134, 602, 'for the order', leftW(23)), KP(o(3, '@order', q5)));
    s += t.ar('M' + (n(0) + NW + 12) + ',480 H' + (n(1) - 26), [n(1) - 12, 480], o(1, '@asks', q5), NAVY, { w: 4, k: 1.4 }) + D.card(n(1), 350, NW, 280, k.known('d6prog', n(1) + NW / 2, 430, 96) + D.mono(n(1) + NW / 2, 516, 'systemd', 29, 0, 'middle', 700), o(1, '@systemd', { off: 6, now: ['1@systemd', '4@systemd'] })) + t.txt(n(1) + NW / 2, 554, 'Reads the file', { on: 4, off: 6, wait: '@reads' }, { a: 'middle', c: 'k' }) + part(D.mono(n(1) + NW / 2, 602, 'User=report', 26, GRN, 'middle', 700), KP(o(4, '@file', q5)));
    s += t.ar('M' + (n(1) + NW + 12) + ',480 H' + (n(2) - 26), [n(2) - 12, 480], o(4, '@starts', q5), NAVY, { w: 4, k: 1.4 }) + D.card(n(2), 350, NW, 280, gearBig(n(2) + NW / 2, 430, 52) + text(n(2) + NW / 2, 516, 'The job', midW(29)), o(4, '@starts', { off: 6, now: ['4@job'] })) + D.tag(n(2) + NW / 2, 580, 'report', o(4, '@report', { off: 6, now: ['5@report'] }), 1.3);
    // two ways, one user
    s += D.card(X, 344, 390, 134, k.known('d6hand', X + 70, 411, 84) + text(X + 136, 421, 'By hand', BIG), o(6, '@hand', { now: ['6@hand'] })) + D.card(X, 500, 390, 134, D.nightSvg(X + 70, 567, 42) + text(X + 136, 577, 'By timer', BIG), o(6, '@timer', { now: ['6@timer'] }));
    s += t.ar('M' + (X + 402) + ',411 H' + (X + 450) + ' q14,0 14,14 V450 q0,14 14,14 H' + (X + 492), [X + 504, 464], o(6, '@hand'), NAVY, { w: 4, k: 1.4 }) + t.ar('M' + (X + 402) + ',567 H' + (X + 450) + ' q14,0 14,-14 V528 q0,-14 14,-14 H' + (X + 492), [X + 504, 514], o(6, '@timer'), NAVY, { w: 4, k: 1.4 });
    s += D.card(X + 518, 400, 260, 178, gearBig(X + 648, 470, 42) + D.mono(X + 648, 552, 'sales-report', 24, 0, 'middle', 650), o(6, '@job')) + t.ar('M' + (X + 790) + ',489 H' + (X + 836), [X + 850, 489], o(6, '@same'), NAVY, { w: 4, k: 1.4 }) + D.tag(X + 970, 489, 'report', o(6, '@same', { now: ['6@same'] }), 1.45) + t.txt(X + 970, 562, 'Each time', { on: 6, wait: '@each' }, midW(27, GRN));
    return k.typed({ s: s, dy: 2 }, 6);
  };

  // step 20: the journal
  var TM = '<tspan fill="#8E98A8">Dec 10 10:05:12</tspan> ', ST = '<tspan fill="#A9B4C6">systemd[1]:</tspan> ';
  S[20] = function () {
    k.dir = '~'; var s = '', tx = X + 12, w = W - 24, y = function (i) { return 180 + i * 36; }, q3 = { off: 3 }, T = {};
    s += t.term(X, 112, W, 236, 'Terminal', o(0, 0)) + D.prompt(tx, y(0), { on: 0, off: '2@journalctl' }) + t.typ('t20', tx, y(0), w, '$ journalctl -u sales-report -n 20', o(2, 0, { now: ['2@reads'] }), L(2, '@command', 0) + 100, 44);
    [[TM + ST + 'Starting sales-report.service - Sales report of the ...', 4, '@start'], [TM + '<tspan fill="#A9B4C6">sales-report[196]:</tspan> /srv/reports/sales-2026-12.csv: 828 books', 5, '@message'], [TM + ST + 'sales-report.service: Deactivated successfully.', 0, ''], [TM + ST + 'Finished sales-report.service - Sales report of the ...', 6, '@finished']].forEach(function (q, i) { s += t.cmd(tx, y(i + 1), w, q[0].replace(/\[(\w+)\]/, k.apart('[$1]')), o(3, L(3, '@lines', 0) - 300 + i * 90, { now: q[1] ? [q[1] + q[2]] : [] })); });
    // the messages go into the journal
    s += D.card(X, 380, 320, 116, k.known('d6prog', X + 62, 438, 62) + text(X + 110, 447, 'Other services', leftW(24)), o(1, '@messages', q3)) + D.card(X, 516, 320, 116, k.known('d6job', X + 62, 574, 62) + text(X + 110, 583, 'The sales report', leftW(24)), o(1, 0, q3));
    s += t.ar('M430,438 H500 q14,0 14,14 V470 q0,14 14,14 H596', [610, 484], o(1, '@keeps', q3), NAVY, { w: 4, k: 1.4 }) + t.ar('M430,574 H500 q14,0 14,-14 V542 q0,-14 14,-14 H596', [610, 528], o(1, '@keeps', q3), NAVY, { w: 4, k: 1.4 });
    s += D.card(628, 380, 556, 252, book(760, 506, 2.1) + text(876, 494, 'The journal', { s: 'font-size:36px;font-weight:700' }), o(1, '@systemd', { off: 3, now: ['1@journal', '2@journalctl'] })) + t.txt(876, 536, 'The log of systemd', { on: 1, off: 3, wait: '@log' }, { c: 'k', s: 'font-size:25px' });
    // its two options
    s += k.anatomy(190, 466, [['journalctl', '', o(3, 0, { off: 4 }), '#46536C'], ['-u sales-report', 'One service', o(3, 0, { off: 4 }), D.USER.report, o(3, '@one', { off: 4 })], ['-n 20', 'The last twenty lines', o(3, 0, { off: 4 }), '#2F6FD8', o(3, '@last', { off: 4 })]], { z: 36, gap: 24 }).s;
    // what the lines say
    [['The start', 'With day and time', 4, '@start', '@day', 0], ['The message', '828 books', 5, '@message', '@eight', 0], ['The end', 'The service finished', 6, '@last', '@finished', 1]].forEach(function (q, i) { var x = X + i * 371; s += D.card(x, 390, 346, 220, k.known(['schedule', 'd6job', 'log'][i], x + 62, 458, 70) + text(x + 112, 469, q[0], BIG), o(q[2], q[3], { now: [q[2] + q[3]] })) + t.txt(x + 28, 560, q[1], { on: q[2], wait: q[4] }, { s: 'font-size:' + (i === 1 ? 40 : 28) + 'px;font-weight:650;fill:' + (i ? GRN : '#1F4FA8') }); });
    return k.typed({ s: s, dy: 2 }, 6);
  };

  // step 21: a bad night on purpose
  S[21] = function () {
    k.dir = '~'; var s = '', tx = X + 12, w = W - 24, y = function (i) { return 178 + i * 35; }, DX = X, DY = 372, DW = 372, RX = 500, RW = 684, on = function (a, b, off, m) { return o(a, b, Object.assign({ off: off }, m)); };
    s += t.term(X, 112, W, 238, 'Terminal', o(0, 0)) + D.prompt(tx, y(0), { on: 0, off: '2@makes' });
    s += t.cmd(tx, y(0), w, '$ sudo chown root:root \\', on(2, '@makes', 3, { now: ['2@makes'] })) + t.cmd(tx, y(1), w, '    /srv/reports/sales-2026-12.csv', on(2, '@makes', 3, { now: ['2@makes'] })) + t.cmd(tx, y(2), w, '$ sudo systemctl start sales-report', on(2, '@starts', 3, { now: ['2@starts'] }));
    s += t.cmd(tx, y(0), w, '$ sudo systemctl start sales-report', on(3, 0, 4)) + t.cmd(tx, y(1), w, D.red('Job for sales-report.service failed because the control process exited with error code.'), on(3, '@says', 4, { now: ['3@failed'] }), 1);
    s += t.cmd(tx, y(0), w, '$ journalctl -u sales-report -n 4', on(4, 0, 5, { now: ['4@journal'] })) + [['... sales-report[214]: ... /srv/reports/sales-2026-12.csv: ' + D.red('Permission denied'), 1, '4@denied'], ['... systemd[1]: ... Main process exited, code=exited, status=1/FAILURE', 0], ["... systemd[1]: ... Failed with result 'exit-code'.", 0], ['... systemd[1]: ' + D.red('Failed to start') + ' sales-report.service - Sales report of the Bookshop.', 1, '4@failed']].map(function (q, i) { return t.cmd(tx, y(i + 1), w, q[0].replace(/\[(\w+)\]/, k.apart('[$1]')), on(4, L(4, '@has', 0) + i * 90, 5, { now: q[2] ? [q[2]] : [] }), q[1]); }).join('');
    s += t.cmd(tx, y(0), w, '$ systemctl --failed', on(5, 0, 6, { now: ['5@failed'] })) + t.cmd(tx, y(1), w, D.red('●') + ' sales-report.service loaded failed failed Sales report of the Bookshop', on(5, '@lists', 6, { now: ['5@fault'] }), 1);
    s += t.cmd(tx, y(0), w, '$ sudo chown report:report \\', o(6, '@gives', { now: ['6@gives'] })) + t.cmd(tx, y(1), w, '    /srv/reports/sales-2026-12.csv', o(6, '@gives', { now: ['6@gives'] })) + t.cmd(tx, y(2), w, '$ sudo systemctl start sales-report', o(6, '@starts', { now: ['6@starts'] })) + t.cmd(tx, y(3), w, '$ systemctl --failed', o(6, '@list')) + t.cmd(tx, y(4), w, D.grn('0 loaded units listed.'), o(6, '@empty', { now: ['6@empty'] }));
    // the drawer: report, root, report
    s += D.drawer(DX, DY, DW, D.F12, [], o(0, 0)) + D.lockKey(DX, DY, DW, 2, 'all', o(0, 0), '#75829B'); [['report', 0, 0, '2@makes'], ['root', 2, '@makes', '6@gives'], ['report', 6, '@gives', 0]].forEach(function (q) { var e = q[3] ? { off: q[3] } : {}; s += D.lockKey(DX, DY, DW, 0, q[0], o(q[1], q[2], Object.assign({ now: q[1] ? [q[1] + q[2]] : [] }, e))) + D.lockKey(DX, DY, DW, 1, q[0], o(q[1], q[2], e), '#75829B'); });
    // the right side
    s += D.card(RX, 380, RW, 250, D.nightSvg(RX + 120, 505, 74) + text(RX + 230, 494, 'A bad night,', { s: 'font-size:38px;font-weight:700' }) + text(RX + 230, 542, 'on purpose', { s: 'font-size:38px;font-weight:700' }), o(1, '@bad', { off: 3, now: [] }));
    s += part(D.box(RX, 400, RW, 200, '#FBEAE4', '#C98F80', 18) + D.signSvg(RX + 110, 500, 1, 2.6) + text(RX + 190, 492, 'The job failed', { s: 'font-size:46px;font-weight:700;fill:' + RED }) + text(RX + 190, 540, 'systemctl says it directly', { s: 'font-size:26px;font-weight:600' }), KP(o(3, '@failed', { off: 4 })));
    s += D.card(RX, 380, RW, 114, text(RX + 28, 424, 'The reason', { c: 'k', s: 'font-size:22px' }) + text(RX + 28, 466, 'Permission denied', { s: 'font-size:34px;font-weight:700;fill:' + RED }), o(4, '@reason', { off: 5, now: [] })) + D.card(RX, 514, RW, 114, text(RX + 28, 558, 'The clear line', { c: 'k', s: 'font-size:22px' }) + text(RX + 28, 600, 'Failed to start', { s: 'font-size:34px;font-weight:700;fill:' + RED }), o(4, '@clear', { off: 5, now: [] }));
    s += D.card(RX, 380, RW, 250, text(RX + 28, 424, 'Services with a fault', { s: 'font-size:28px;font-weight:700' }) + '<path class="own" d="M' + (RX + 24) + ',446 H' + (RX + RW - 24) + '" stroke="#D5DCE8" stroke-width="1.800"/>', o(5, '@lists', { now: ['5@lists'] })) + part(D.box(RX + 24, 474, RW - 48, 76, '#FBEAE4', '#C98F80', 12) + D.mono(RX + 48, 521, F1, 25, RED, 0, 700) + D.signSvg(RX + RW - 66, 512, 1, 1.2), KP(o(5, '@service', { off: '6@empty' }))) + part(D.box(RX + 24, 474, RW - 48, 76, '#F3FAF6', '#7FB59B', 12, 1) + text(RX + 48, 521, 'The list is empty', leftW(26, GRN)) + D.signSvg(RX + RW - 66, 512, 0, 1.2), KP(o(6, '@empty')));
    s += part(k.known('phone', RX + 58, 590, 50) + text(RX + 98, 599, 'It does not call you', leftW(25, RED)), KP(o(7, '@call'))) + part(k.known('alarm', RX + 412, 590, 50) + text(RX + 452, 599, 'Add an alarm', leftW(25, GRN)), KP(o(7, '@alarm')));
    return { s: s, dy: 2 };
  };
})();
