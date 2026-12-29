/* Steps 8 to 12: cron, the environment variable, PATH by day and by night (the key cabinet), and the night at the desk. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D7, o = D.o, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, X = 96, W = 1088, i, NAVY = k.NAVY;
  // a block with a name below it, cx = its middle
  var blk = function (cx, y, w, s, name, c, o1, o2, z) { return part('<rect class="hl" x="' + (cx - w / 2 - 6) + '" y="' + (y - 37) + '" width="' + (w + 12) + '" height="74" rx="18"/><g class="own"><rect x="' + (cx - w / 2) + '" y="' + (y - 31) + '" width="' + w + '" height="62" rx="13" fill="' + k.twoTone(c) + '"/><text class="mono" x="' + cx + '" y="' + (y + 10) + '" text-anchor="middle" style="font-size:' + (z || 28) + 'px;font-weight:700;fill:#fff">' + s + '</text></g>', KP(o1)) + (name ? t.txt(cx, y + 64, name, o2 || Object.assign({}, o1, { now: [] }), D.mid(23)) : ''); };
  D.blk = blk;

  // step 8: cron
  S[8] = function () {
    k.shell = 'bash'; k.dir = '~'; var s = '', T = {}, tx = X + 12, w = W - 24, G = '#46536C', cx = function (i) { return X + 58 + i * 128; };
    s += D.word(X, 156, 'cron', 'Starts jobs at fixed times', o(1, '@cron'), o(1, '@starts#2'));
    s += t.txt(640, 420, 'Who starts the script at night?', { on: 1, off: '1@cron', wait: 0 }, D.mid(44, 0, 700));
    s += t.term(X, 188, W, 134, 'Terminal', o(1, '@program')) + D.prompt(tx, 254, { on: 1, off: '2@crontab#2', wait: '@program' }) + t.cmd(tx, 254, w, '$ crontab -l', o(2, '@crontab#2', { now: ['2@crontab#2'] })) + t.cmd(tx, 292, w, k.apart('0 2 * * * /home/zoe/backup.sh >> /home/zoe/backup.log'), o(2, '@shows', { now: ['3@one'] }));
    s += D.night(640, 480, 110, o(1, '@starts#2', { off: 2 })) + k.duoI('schedule', 374, 430, 532, 'The crontab', 'The timetable of one user', { on: 2, off: 3, now: ['2@timetable'], wait: '@timetable' }, { c: 'k' });
    [['0', 'Minute', '@minute'], ['2', 'Hour', '@hour'], ['*', 'Day', '@day'], ['*', 'Month', '@month'], ['*', 'Weekday', '@week']].forEach(function (q, i) { s += blk(cx(i), 384, 112, q[0], q[1], i < 2 ? '#2F6FD8' : '#5B7BB0', o(3, '@five', { now: i < 2 ? ['3' + q[2], '4@zero'] : ['3' + q[2], '4@stars'] }), o(3, q[2]), 34); });
    s += blk(X + 182, 526, 364, '/home/zoe/backup.sh', 'The command', G, o(5, '@command', { now: ['5@command'] }), 0, 24) + blk(X + 594, 526, 428, k.apart('&gt;&gt;') + ' /home/zoe/backup.log', 'The output goes into the log', '#3F8F5F', o(5, '@output', { now: ['5@output'] }), 0, 24);
    // the clock, and the substitute
    s += D.night(1004, 414, 62, o(4, '@two', { off: 6, now: ['4@two'] })) + part(D.mono(1004, 512, '02:00', 30, 0, 'middle', 700) + text(1004, 546, 'each day', D.mid(24)), KP(o(4, '@morning', { off: 6 })));
    s += D.card(938, 346, 246, 290, k.known('d7cook', 1061, 410, 84) + text(1061, 492, 'cron', D.mid(30, 0, 700)) + text(1061, 526, 'The substitute', D.mid(24)), o(6, '@substitute', { now: ['6@substitute'] })) + t.txt(1061, 584, 'Nobody sits', { on: 6, wait: '@nobody' }, D.mid(24, D.CLAY)) + t.txt(1061, 614, 'at the screen', { on: 6, wait: '@nobody' }, D.mid(24, D.CLAY));
    return { s: s, dy: 0 };
  };

  // a list of settings as a paper; rows = [[name, value, o, state], ...]
  var list = function (x, y, w, rows, title) { return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (rows.length * 40 + 16) + '" rx="10" fill="#F3F6FB" stroke="#A9B9D6" stroke-width="1.600"/></g>' + rows.map(function (r, i) { return D.mono(x + 18, y + 36 + i * 40, r, 21); }).join(''); };
  // step 9: the environment variable
  S[9] = function () {
    k.dir = '~'; var s = '', T = {}, LW = 420, RX = 764, y0 = 190, ly = y0 + 84, U = { off: 6 }, R = ['SHELL=/bin/bash', 'LOGNAME=zoe', 'HOME=/home/zoe'];
    s += D.word(X, 156, 'Environment variable', 'A name and a value', o(3, '@environment'), o(3, '@environment+500')) + t.txt(X, 150, 'What does a program know when it starts?', { on: 1, off: '3@environment', wait: '@what' }, D.left(38, 0, 700));
    s += D.card(X, y0, LW, 240, k.known('shell', X + 46, y0 + 42, 52) + text(X + 86, y0 + 50, 'The shell of Zoe', { s: 'font-size:26px;font-weight:700' }), o(2, '@program', { off: 6, now: ['2@program'] })) + D.card(RX, y0, LW, 240, k.known('source', RX + 46, y0 + 42, 52) + text(RX + 86, y0 + 50, 'backup.sh', { s: 'font-size:26px;font-weight:700' }), o(1, '@program', { off: 6, now: ['1@program', '5@program'] }));
    s += part(D.box(RX + 20, ly, LW - 40, 136, '#F8FAFD', '#8EA3C6', 10, 1) + text(RX + LW / 2, ly + 78, 'What does it know?', D.mid(24, '#5B6880')), KP(o(1, '@know', { off: '2@settings' })));
    s += part(list(X + 20, ly, LW - 40, R), KP(o(2, '@list', U))) + t.ar('M' + (X + LW + 16) + ',' + (y0 + 120) + ' H' + (RX - 28), [RX - 14, y0 + 120], o(2, '@starts', U), NAVY, { w: 4, k: 1.4 }) + t.txt(640, y0 + 98, 'starts it', o(2, '@starts', U), D.mid(24));
    s += D.mv('ls7', list(-190, 0, LW - 40, R.slice(0, 2).concat([''])), { on: 2, off: 6 }) + '<g id="hm7">' + part(D.mono(RX + 38, ly + 116, R[2], 21), KP(o(2, '@starts', { off: '5@own' }))) + '</g>' + part(D.mono(RX + 38, ly + 116, 'HOME=/tmp', 21, D.BLUE, 0, 700), KP(o(5, '@own', U)));
    T.ls7 = [[X + LW / 2, ly, 0], [2, '@gets', { o: 0 }, 60], [2, '@starts', { o: 1 }, 160, -700], [2, '@starts', { x: RX + LW / 2 }, 760]]; T.hm7 = [[X - RX, 0, 0], [2, '@starts', { o: 1 }, 160, -700], [2, '@starts', { x: 0 }, 760]];
    // name, value, and env
    s += blk(X + 108, 516, 216, 'HOME', 'The name', '#2F6FD8', o(3, '@name', { off: 6, now: ['4@home'] }), 0, 32) + t.txt(X + 238, 528, '=', o(3, '@name', U), D.mid(38, 0, 700)) + blk(X + 384, 516, 256, '/home/zoe', 'The value', '#46536C', o(3, '@value', { off: 6, now: ['4@folder'] }), 0, 32);
    s += t.term(660, 440, 524, 206, 'Terminal', o(3, '@name', U)) + D.prompt(672, 502, { on: 3, off: '3@env', wait: '@name' }) + t.cmd(672, 502, 500, '$ env', o(3, '@env', { off: 6, now: ['3@env'] })); ['SHELL=/bin/bash', 'PWD=/home/zoe', 'LOGNAME=zoe', 'HOME=/home/zoe', '...'].forEach(function (q, i) { s += t.cmd(672, 528 + i * 25, 500, q, o(3, L(3, '@shows', 0) + i * 120, { off: 6, now: i === 3 ? ['4@home'] : [] })); });
    // two starts
    [['person', 'By hand', 'The list of Zoe', '@hand', '@zoe', 7], ['schedule', 'At night', 'The list of cron', '@night', '@cron', 3]].forEach(function (q, i) { var x = X + i * 556, y = 190;
      s += D.card(x, y, 532, 420, (i ? D.nightSvg(x + 58, y + 58, 36, [2, 0]) : k.known('person', x + 58, y + 58, 68)) + text(x + 112, y + 68, q[1], { s: 'font-size:31px;font-weight:700' }), o(6, q[3], { now: ['6' + q[4]] })) + part('<g class="own"><rect x="' + (x + 32) + '" y="' + (y + 116) + '" width="468" height="220" rx="12" fill="#F3F6FB" stroke="#A9B9D6" stroke-width="1.600"/>' + Array.from({ length: q[5] }, function (_, j) { return '<path d="M' + (x + 56) + ',' + (y + 144 + j * 27) + ' h110" stroke="#2F6FD8" stroke-width="9" stroke-linecap="round"/><path d="M' + (x + 186) + ',' + (y + 144 + j * 27) + ' h' + [240, 150, 200, 270, 130, 220, 180][j] + '" stroke="#A9B9D6" stroke-width="9" stroke-linecap="round"/>'; }).join('') + '</g>' + (i ? text(x + 266, y + 304, '?', D.mid(84, D.BLUE, 700)) : '') + text(x + 266, y + 386, q[2], D.mid(28)), KP(o(6, q[4]))); });
    return { s: s, dy: 0, go: D.go(6, T) };
  };

  var PT = ['/opt/bookshop/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:', '/usr/games:/usr/local/games:/snap/bin'];
  // step 10: the cabinet by day
  S[10] = function () {
    k.dir = '~'; var s = '', T = {}, tx = X + 12, w = W - 24, CY = 336, q0 = D.cell(X, CY, W, 0), O6 = { off: 6 };
    s += t.term(X, 92, W, 226, 'Terminal', o(0, 0, O6)) + D.prompt(tx, 158, { on: 0, off: '2@echo' }) + t.cmd(tx, 158, w, '$ echo $PATH', o(2, '@echo', { off: 6, now: ['2@echo'] })) + t.cmd(tx, 190, w, PT[0], o(2, '@shows', { off: 6, now: ['2@value'] })) + t.cmd(tx, 220, w, PT[1], o(2, '@shows', { off: 6, now: ['2@value'] })) + t.cmd(tx, 258, w, '$ which shop-export', o(5, '@which', { off: 6, now: ['5@which'] })) + t.cmd(tx, 290, w, D.grn('/opt/bookshop/bin/shop-export'), o(5, '@tool', { off: 6, now: ['5@tool'] }));
    s += D.big(640, 430, 'PATH', 92, '#1F4FA8', o(1, '@path', { off: '3@has' })) + t.txt(640, 490, 'The folders in which the shell looks for a program', { on: 1, off: '3@has', wait: '@folders' }, D.mid(31));
    s += D.cabinet(X, CY, W, 'Day shift: ten folders', o(3, '@has', { now: [] })); for (i = 0; i < 10; i++) s += D.hook(X, CY, W, i, '', o(3, L(3, '@ten', 0) + i * 130, i ? {} : { off: '4@first' }));
    s += D.hook(X, CY, W, 0, 'blue', o(4, '@first', { now: ['4@first', '5@folder'] }));
    // who hangs the key there
    s += k.duoI('person', X, 108, 330, 'Zoe signs in', 'By day', { on: 6, now: ['6@signs'], wait: '@zoe' }, { c: 'k' }) + D.fileCard(500, 117, 330, 'bookshop.sh', o(6, '@file', { now: ['6@file'] })) + t.ar('M438,155 H476', [488, 155], o(6, '@file'), NAVY, { w: 3.6, k: 1.3 }) + t.ar('M560,205 V246 q0,14 -14,14 H' + (q0[0] + 14) + ' q-14,0 -14,14 V312', [q0[0], 326], o(6, '@adds'), '#3F8F5F', { a: 90, w: 4, k: 1.4 }) + t.txt(586, 244, 'Hangs the key there', o(6, '@adds'), D.left(24, D.OK));
    s += k.duoI('schedule', 854, 108, 330, 'cron', 'Does not read it', { on: 6, now: ['6@cron'], wait: '@cron' }, { s: 'font-weight:650;fill:' + D.CLAY }, { on: 6, wait: '@not' });
    return { s: s, dy: 0 };
  };

  // step 11: the cabinet by night
  S[11] = function () {
    k.dir = '~'; var s = '', T = {}, tx = X + 12, w = W - 24, f = { h: 114 }, CY = 246, CT = k.apart('0 2 * * * /home/zoe/backup.sh >> /home/zoe/backup.log'), f2 = { h: 84, cols: 2, n: 2, dirs: ['/usr/bin', '/bin'] };
    s += t.ide(X, 92, W, 136, 'crontab', o(1, 0)) + t.src(X + 8, 166, W - 16, 1, CT, o(1, 0)) + t.src(X + 8, 202, W - 16, 2, k.apart('* * * * * env > /home/zoe/night.txt'), o(2, '@five', { off: '6@deletes', now: ['2@test', '2@env', '6@zoe'] }), 'add');
    s += t.txt(640, 430, 'cron, which folders do you give?', { on: 1, off: 2, wait: '@asks' }, D.mid(42, D.BLUE, 700));
    s += D.night(420, 420, 96, o(2, '@one', { off: 3 }), [22, 20]) + part(text(560, 400, 'One minute', { s: 'font-size:46px;font-weight:700' }) + text(560, 448, 'Then cron runs the test line', { s: 'font-size:27px;font-weight:600' }), KP(o(2, '@minute', { off: 3 })));
    s += t.term(X, 246, W, 344, 'Terminal', o(3, 0, { off: '4@path' })) + t.cmd(tx, 314, w, '$ cat night.txt', o(3, '@reads', { off: '4@path', now: ['3@reads'] }));
    ['HOME=/home/zoe', 'LOGNAME=zoe', 'PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:', '/usr/local/games:/snap/bin', 'LANG=C.UTF-8', 'SHELL=/bin/sh', 'PWD=/home/zoe'].forEach(function (q, i) { s += t.cmd(tx, 350 + i * 34, w, q, o(3, L(3, '@only', 0) + i * 90, { off: '4@path', now: [] })); });
    s += t.txt(1160, 322, '6 settings', o(3, '@six', { off: '4@path' }), { a: 'end', s: 'font-size:28px;font-weight:700;fill:#E9EBEE' });
    s += D.cabinet(X, CY, W, 'Night shift: nine folders', o(4, '@path', { now: [] }), f); for (i = 1; i < 10; i++) s += D.hook(X, CY, W, i, '', o(4, L(4, '@nine', 0) + (i - 1) * 90), f); s += D.hook(X, CY, W, 0, 'none', o(4, '@company', { now: ['4@not', '6@missing'] }), f);
    s += part('<g class="own"><rect x="' + X + '" y="546" width="' + W + '" height="98" rx="14" fill="#BFD0EE" stroke="#24345A" stroke-width="1.700"/><rect x="' + (X + 330) + '" y="556" width="' + (W - 340) + '" height="78" rx="8" fill="#F4F7FC" stroke="#24345A" stroke-width="1.200"/></g>' + text(X + 28, 588, 'cron on Debian', { s: 'font-size:27px;font-weight:700' }) + text(X + 28, 620, 'Only two folders', { s: 'font-size:23px;font-weight:600' }), KP(o(5, '@debian'))) + [0, 1].map(function (i) { return part(D.keySvg(X + 430 + i * 360, 578, 1, '#8EA3C6') + D.hookSvg(X + 430 + i * 360, 574, 1) + D.mono(X + 466 + i * 360, 603, f2.dirs[i], 23, 0, 0, 700), KP(o(5, L(5, '@two', 0) + i * 260))); }).join('');
    return { s: s, dy: 0 };
  };

  // step 12: the night at the desk
  S[12] = function () {
    k.dir = '~'; var s = '', T = {}, tx = X + 12, w = W - 24, FX = 640, FY = 372, O6 = { off: 6 }, a;
    s += t.term(X, 92, W, 254, 'Terminal', o(0, 0)) + D.prompt(tx, 158, { on: 0, off: 2 });
    s += D.night(X + 130, 484, 74, o(1, '@night', { off: 2 })) + t.ar('M330,484 H470', [484, 484], o(1, '@desk', { off: 2 }), NAVY, { w: 4, k: 1.5 }) + t.who('Zoe', 590, 530, 1.5, { on: 1, off: 2, wait: '@desk', now: ['1@desk'] }, {}, 0) + t.txt(710, 494, 'The night, but now', o(1, '@desk', { off: 2 }), D.left(36, 0, 700));
    s += t.typ('t10', tx, 158, w, D.NIGHT, o(2, 0), L(2, '@starts', 0) - 500, 46);
    a = k.anatomy(239, 456, [['env -i', 'An empty list', { on: 2, off: 6, now: ['2@empty'], wait: '@empty' }, '#46536C'], ['PATH=/usr/bin:/bin', 'Only two folders', { on: 3, off: 6, now: ['3@path'], wait: '@path' }, '#2F6FD8', { on: 3, off: 6, wait: '@two' }], ['./backup.sh', 'The script', { on: 3, off: 6, now: ['3@name'], wait: '@name' }, '#46536C']], { z: 32, gap: 24 }); s += a.s;
    s += t.cmd(tx, 194, w, D.ERR(4), o(4, '@error', { now: ['4@command'] }), 1) + t.cmd(tx, 230, w, 'backup done', o(5, '@says', { now: ['5@done'] })) + t.cmd(tx, 272, w, '$ ls -l /srv/backup', o(6, 0)) + t.cmd(tx, 306, w, D.red('total 0'), o(6, '@empty', { now: ['6@empty'] }));
    s += t.txt(640, 614, 'The error of the night is here', o(4, '@screen', { off: 5 }), D.mid(32, D.CLAY)) + t.txt(640, 614, 'An error, and then “done”', o(5, '@done', { off: 6 }), D.mid(32, D.CLAY));
    s += k.folder(X, 372, 640, 268, D.DIR, o(6, 0, { now: ['6@folder'] })) + D.mv('od10', D.dump('shop.dump', 'The old file', '', 104), { on: 6 }); T.od10 = [[X + 320, 500, 1], [6, '@deleted', { x: 960, y: 500 }, 800]];
    s += D.sign(1024, 456, 1, o(6, '@old'), 1.3) + t.txt(960, 632, 'Deleted by the script', o(6, '@old'), D.mid(24, D.CLAY)) + t.txt(X + 320, 516, 'No new file', o(6, '@no'), D.mid(34, D.CLAY));
    return k.typed({ s: s, dy: 0, go: D.go(6, T) }, 6);
  };
})();
