/* Steps 5 to 10: user, root, sudo, owner, group, and the nine letters. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D6, o = D.o, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, X = 96, W = 1088, MID = { a: 'middle' }, BIG = { s: 'font-size:28px;font-weight:700' };
  var midW = function (z, c) { return { a: 'middle', s: 'font-size:' + (z || 24) + 'px;font-weight:650' + (c ? ';fill:' + c : '') }; };

  // step 5: a user is a name and a number
  S[5] = function () {
    k.shell = 'bash'; k.dir = '~'; var s = '', tx = X + 12, w = W - 24, Q = { off: '4@not' }, O6 = { off: 6 };
    s += D.word(X, 156, 'User', 'A name and a number that Linux knows', o(0, 0), o(1, '@name'));
    s += t.term(X, 188, W, 200, 'Terminal', o(1, 0)) + t.cmd(tx, 254, w, '$ whoami', o(2, '@whoami', { now: ['2@whoami'] })) + t.cmd(tx, 288, w, 'victor', o(2, '@name', { now: ['2@name'] })) + t.cmd(tx, 322, w, '$ id', o(2, '@id', { now: ['2@id'] })) + t.cmd(tx, 356, w, '<tspan fill="#8FE0AE">uid=1001(victor)</tspan> gid=1001(victor) groups=1001(victor),4(adm),27(sudo)', o(2, '@number', { now: ['2@number'] }));
    s += D.prompt(tx, 254, { on: 1, off: '2@whoami' });
    s += D.card(X, 414, W, 214, k.known('person', X + 110, 520, 104), o(1, '@user', { off: 3 })) + part(text(X + 210, 476, 'Name', { c: 'k', s: 'font-size:26px' }) + D.mono(X + 210, 540, 'victor', 54, D.USER.victor, 0, 700), KP(o(1, '@name', { off: 3 }))) + part(text(X + 560, 476, 'Number', { c: 'k', s: 'font-size:26px' }), KP(o(1, '@number', { off: 3 }))) + part(D.mono(X + 560, 540, '1001', 54, '#1F4FA8', 0, 700), KP(o(2, '@number', { off: 3 }))) + part(D.mono(X + 560, 540, '...', 54, '#A9B5CD', 0, 700), KP(o(1, '@number', { off: '2@number' })));
    s += D.card(X, 414, W, 214, k.known('linux', X + 110, 520, 104) + text(X + 200, 504, 'With each action', { c: 'k', s: 'font-size:26px' }) + text(X + 200, 548, 'Which user wants to do this?', { s: 'font-size:36px;font-weight:700' }), o(3, 0, Object.assign({ now: ['3@question'] }, Q)));
    // a person and a job
    s += D.card(X, 414, 532, 214, '', o(4, '@not', Object.assign({ now: ['4@victor'] }, O6))) + D.tag(X + 130, 470, 'victor', o(4, '@person', O6), 1.25) + part(k.known('person', X + 90, 560, 84) + text(X + 152, 554, 'A person', BIG), KP(o(4, '@person', O6))) + t.txt(X + 152, 588, 'Signs in', { on: 4, off: 6, wait: '@signs' }, { c: 'k', s: 'font-size:25px' });
    s += D.card(X + 556, 414, 532, 214, '', o(4, '@nobody', Object.assign({ now: ['4@report', '5@report'] }, O6))) + D.tag(X + 672, 470, 'report', o(4, '@report', O6), 1.25) + part(k.known('d6job', X + 646, 560, 84), KP(o(4, '@report', O6))) + t.txt(X + 708, 554, 'Only for the job', { on: 5, off: 6, wait: '@job' }, BIG) + t.txt(X + 708, 588, 'Nobody signs in', { on: 4, off: 6, wait: '@signs#2' }, { c: 'k', s: 'font-size:25px' });
    s += t.txt(X + 786, 478, 'Only the rights that it needs', { on: 5, off: 6, wait: '@rights' }, { s: 'font-size:20px;font-weight:650;fill:#2F7D55' });
    // a file and a program each have a user
    s += D.card(X, 414, 532, 214, k.fileSign(X + 92, 510, 118) + text(X + 190, 482, 'A file', BIG) + D.mono(X + 190, 518, D.F11, 21), o(6, '@file', { now: ['6@file'] })) + D.tag(X + 190 + D.tagW('report', 1.15) / 2, 572, 'report', o(6, '@user'), 1.15);
    s += D.card(X + 556, 414, 532, 214, k.known('d6prog', X + 648, 512, 110) + text(X + 746, 482, 'A program that runs', BIG) + D.mono(X + 746, 518, 'bash', 21), o(6, '@program', { now: ['6@program'] })) + D.tag(X + 746 + D.tagW('victor', 1.15) / 2, 572, 'victor', o(6, '@user#2'), 1.15);
    return { s: s, dy: 0 };
  };

  // step 6: root, and its four files
  S[6] = function () {
    k.dir = '~'; var s = '', CX = 640, F = [['Report', 'document'], ['Passwords', 'key'], ['Log', 'log'], ['Program', 'd6prog']], n5 = '5@mistake';
    s += D.card(CX - 150, 112, 300, 290, D.key(CX, 246, 1.9, D.USER.root) + text(CX, 316, 'root', { a: 'middle', s: 'font-size:34px;font-weight:700' }), o(1, '@root', { now: ['1@root'] })) + t.txt(CX, 366, 'Number 0', { on: 1, wait: '@zero' }, midW(25));
    s += t.txt(CX, 446, 'Almost no check', { on: 2, off: 5, wait: '@almost' }, midW(28, '#8E3A26'));
    F.forEach(function (q, i) { var x = i % 2 ? 836 : X, y = i < 2 ? 112 : 266, lx = x + 296, c = function (h) { return '<rect class="own" x="' + x + '" y="' + y + '" width="348" height="136" rx="12" fill="none"/>' + h; };
      s += D.card(x, y, 348, 136, k.known(q[1], x + 56, y + 68, 64) + text(x + 104, y + 77, q[0], BIG), o(1, '@different', { off: n5, now: ['2@checks'] })) + part(D.padlock(lx, y + 62, 1.35, '#8EA3C6'), KP(o(1, '@different', { off: '3@root' }))) + part(D.padlock(lx, y + 62, 1.35, D.USER.root, 1), KP(o(3, L(3, '@root', 0) + 180 + i * 130, { off: n5 })));
      s += part(c(D.box(x, y, 348, 136, '#FBEAE4', '#C98F80', 12, 1)) + text(x + 34, y + 77, q[0], { s: 'font-size:28px;font-weight:700;fill:#B98474' }) + D.signSvg(x + 296, y + 68, 1, 1.3), KP(o(5, L(5, '@mistake', 0) + 120 + i * 130, { off: 6 }))) + D.card(x, y, 348, 136, k.known(q[1], x + 56, y + 68, 64) + text(x + 104, y + 77, q[0], BIG) + D.padlock(lx, y + 62, 1.35, '#8EA3C6'), o(6, 0)); });
    // what root may do, and what somebody needs root for
    [['Read', '@read'], ['Change', '@change'], ['Delete', '@delete']].forEach(function (q, i) { s += part('<rect class="own" x="' + (X + 214 + i * 226) + '" y="490" width="208" height="84" rx="16" fill="' + k.twoTone(D.USER.root) + '"/><text class="own" x="' + (X + 318 + i * 226) + '" y="543" text-anchor="middle" style="font-size:29px;font-weight:700;fill:#fff">' + q[0] + '</text>', KP(o(3, q[1], { off: '4@somebody' }))); });
    s += k.duoI('package', X + 140, 484, 392, 'Install a program', 'Needs these rights', { on: 4, off: 6, now: ['4@install'], wait: '@install' }, { c: 'k' }) + k.duoI('d6add', X + 556, 484, 392, 'Add a user', 'Needs these rights', { on: 4, off: 6, now: ['4@add'], wait: '@add' }, { c: 'k' });
    s += t.txt(CX, 454, 'One mistake: no limit', { on: 5, off: 6, wait: '@limit' }, midW(34, '#8E3A26')) ;
    s += t.who('Victor', 226, 552, 1.15, { on: 6, wait: 0, now: ['6@victor'] }, {}, 0) + t.term(330, 456, 854, 150, 'Terminal', o(6, 0)) + D.prompt(342, 550, o(6, 0)) + D.tag(1060, 550, 'victor', o(6, '@name', { now: ['6@victor#2'] }), 1.2) + t.txt(706, 558, 'Works as a normal user:', { on: 6, wait: '@normal' }, { s: 'font-size:22px;fill:#E9EBEE' });
    return { s: s, dy: 2 };
  };

  // step 7: sudo changes the user for one command
  S[7] = function () {
    k.dir = '~'; var s = '', T = {}, TW = 560, tx = X + 12, w = TW - 24, R = 688, RW = 496, y = function (i) { return 176 + i * 34; };
    s += t.term(X, 112, TW, 266, 'Terminal', o(0, 0)) + D.prompt(tx, y(0), { on: 0, off: '3@whoami' });
    [['$ whoami', 3, '@whoami'], ['victor', 3, '@victor'], ['$ sudo whoami', 3, '@sudo'], ['root', 3, '@root'], ['$ whoami', 4, '@next'], ['victor', 4, '@victor']].forEach(function (q, i) { s += t.cmd(tx, y(i), w, i === 3 ? D.red('root') : q[0], o(q[1], q[2], { now: [q[1] + q[2]] })); });
    // the user of this command
    s += D.card(R, 112, RW, 266, text(R + RW / 2, 162, 'The user of the command', midW(26)), o(0, 0, { now: ['3@says'] })) + D.mv('v7', D.tagSvg('victor', 2)) + D.mv('r7', D.tagSvg('root', 2));
    s += t.txt(R + RW / 2, 316, 'All the time', { on: 1, off: '2@runs', wait: '@victor' }, midW(24)) + t.txt(R + RW / 2, 316, 'For one command', { on: 2, off: 4, wait: '@runs' }, midW(24, '#8E3A26')) + t.txt(R + RW / 2, 316, 'Back again', { on: 4, off: 5, wait: '@again' }, midW(24));
    // the command, large
    var a = k.anatomy(468, 486, [['sudo', 'In front', { on: 1, off: 5, wait: '@sudo' }, D.USER.root, { on: 2, off: 5, wait: '@front' }], ['whoami', 'One command', { on: 2, off: 5, wait: '@command' }, '#46536C']], { z: 42, gap: 24 }); s += a.s;
    a = k.anatomy(X + 150, 442, [['sudo', '', o(5, 0), '#46536C'], ['-u report', 'As this user', { on: 5, wait: '@minus' }, D.USER.report, { on: 5, wait: '@user' }], ['sales-report', 'The job', { on: 5, wait: '@name' }, '#46536C']], { z: 34, gap: 20 }); s += a.s;
    var y2 = 586, x1 = a.x[1], w1 = a.w[1]; s += D.cal(X, 530, 'Dec', 1, o(6, '@first', { now: ['6@first'] }), .98);
    s += k.anatomy(X + 150, y2, [['sudo', '', o(6, '@wrote'), '#46536C']], { z: 34 }).s + part(D.box(x1, y2 - 29, w1, 58, '#FBEAE4', '#C9705A', 13, 1) + text(x1 + w1 / 2, y2 + 9, 'No name', midW(24, '#8E3A26')), KP(o(6, '@no'))) + k.anatomy(a.x[2], y2, [['sales-report', '', o(6, '@job'), '#46536C']], { z: 34 }).s;
    s += D.tag(1112, 442, 'report', o(5, '@takes'), 1) + D.tag(1112, y2, 'root', o(6, '@root', { now: ['6@root'] }), 1.1);
    var P = [R + RW / 2, 236]; T.v7 = [P.concat(1), [2, '@runs', { o: 0 }, 180], [3, '@whoami', { o: 1 }, 180], [3, '@sudo', { o: 0 }, 180], [4, '@runs', { o: 1 }, 180, 160], [5, '@takes', { o: 0 }, 180]];
    T.r7 = [P.concat(0), [2, '@root', { o: 1 }, 180], [3, '@whoami', { o: 0 }, 140, -160], [3, '@sudo', { o: 1 }, 180, 180], [4, '@runs', { o: 0 }, 160], [6, '@root', { o: 1 }, 180]]; T.p7 = [P.concat(0), [5, '@takes', { o: 1 }, 180, 180], [6, '@root', { o: 0 }, 160, -200]];
    s += D.mv('p7', D.tagSvg('report', 2)) + t.txt(R + RW / 2, 316, 'Not root', { on: 5, off: 6, wait: '@not' }, midW(24, '#2F7D55')) + t.txt(R + RW / 2, 316, 'No name, so root', { on: 6, wait: '@root' }, midW(24, '#8E3A26'));
    return { s: s, dy: 2, go: D.go(6, T) };
  };

  // step 8: the long line, the owner and the group
  S[8] = function () {
    k.dir = '~'; var s = '', tx = X + 12, w = W - 24, u = function (n) { return tx + 12 + n * 12; }, y1 = 262, y2 = 302;
    s += t.term(X, 112, W, 222, 'Terminal', o(0, 0)) + t.typ('t8', tx, 182, w, '$ ls -l /srv/reports', o(1, 0, { now: ['1@ls'] }), L(1, '@files', 0) - 250, 45);
    var grn = D.grn, red = D.red; s += t.cmd(tx, y1, w, D.ls('report', 'report', 94, 'Nov 30 23:30', D.F11), o(1, '@line', { now: ['4@november'] })) + t.cmd(tx, y2, w, D.ls('root', 'root', 85, 'Dec  1 15:12', D.F12), o(1, '@line+200', { now: ['5@december'] }));
    var mk = function (n, c, name, q) { return part('<g class="own"><rect x="' + (u(n) - 3) + '" y="' + (y1 - 19) + '" width="78" height="' + (y2 - y1 + 38) + '" rx="8" fill="none" stroke="' + c + '" stroke-width="3"/></g><text class="own" x="' + (u(n) + 36) + '" y="' + (y1 - 28) + '" text-anchor="middle" style="font-size:21px;font-weight:650;fill:' + c + '">' + name + '</text>', KP(q)); };
    s += mk(13, '#8DB8FF', 'owner', o(2, '@owner')) + mk(20, '#C8D2E4', 'group', o(2, '@group'));
    s += part('<g class="own"><rect x="' + (u(30) - 5) + '" y="' + (y2 - 18) + '" width="154" height="36" rx="8" fill="none" stroke="#F4A79A" stroke-width="2.600"/></g>', KP(o(5, '@three')));
    s += k.folder(X, 356, W, 276, '/srv/reports', o(1, '@files', { off: 3 })) + [D.F11, D.F12].map(function (q, i) { return part(k.fileSign(X + 290 + i * 508, 500, 130) + D.mono(X + 290 + i * 508, 604, q, 22, 0, 'middle', 650), KP(o(1, L(1, '@one', 0) + i * 260, { off: 3 }))); }).join('');
    // the owner: to whom the file belongs
    s += D.card(X, 362, W, 270, k.fileSign(X + 310, 478, 150) + text(X + 310, 590, 'The file', midW(24)), o(3, 0, { off: 4, now: ['3@file'] })) + t.ar('M' + (X + 420) + ',478 H' + (X + 640), [X + 652, 478], o(3, '@belongs', { off: 4 }), k.NAVY, { w: 3.6, k: 1.4 }) + part(k.known('person', X + 770, 478, 130) + text(X + 770, 590, 'Its owner: a user', midW(25)), KP(o(3, '@user', { off: 4 })));
    s += D.fileRow(X, 388, 540, D.F11, 'report', o(4, 0, { now: ['4@report'] }), 'good') + t.txt(X + 78, 500, 'As it must be', { on: 4, wait: '@must' }, { s: 'font-weight:650;fill:#2F7D55' });
    s += D.fileRow(X, 530, 540, D.F12, 'root', o(5, 0, { now: ['5@root'] }), 'bad') + t.txt(X + 78, 642, 'Not the job', { on: 5, wait: '@root' }, { s: 'font-weight:650;fill:#8E3A26' });
    s += D.drawer(700, 366, 484, D.F12, ['root', 'root', 'all'].map(function (q, i) { return i ? 0 : 0; }), o(6, 0)) + D.lockKey(700, 366, 484, 1, 'root', o(6, 0), '#75829B') + D.lockKey(700, 366, 484, 2, 'all', o(6, 0), '#75829B') + D.lockKey(700, 366, 484, 0, 'root', o(6, '@wrong', { now: ['6@owner'] }));
    return k.typed({ s: s, dy: -4 }, 6);
  };

  // step 9: a group is one name for some users
  S[9] = function () {
    k.dir = '~'; var s = '', T = {}, gx = X, gy = 196, gw = 560, U = function (x, y, name, me) { return '<g transform="translate(' + x + ' ' + y + ')">' + '<rect class="own" x="0" y="0" width="240" height="88" rx="14" fill="' + (me ? k.twoTone(D.USER.victor) : '#fff') + '" stroke="' + (me ? 'none' : '#A9B9D6') + '" stroke-width="1.600"/><g transform="translate(40 44)">' + (me ? D.glyph('victor') : '<circle class="own" cy="-5" r="5.400" fill="#6C7A92"/><path class="own" d="M-10,11 q0,-10 10,-10 q10,0 10,10z" fill="#6C7A92"/>') + '</g><text class="own" x="66" y="52" style="font-size:23px;font-weight:650;fill:' + (me ? '#fff' : '#1F2A44') + '">' + name + '</text></g>'; };
    s += D.word(X, 156, 'Group', 'One name for some users together', o(0, 0), o(1, '@name#2'));
    s += D.card(gx, gy, gw, 300, '<rect class="own" x="' + (gx + 16) + '" y="' + (gy + 62) + '" width="' + (gw - 32) + '" height="222" rx="14" fill="#EAF0FA" stroke="#8DA3C4" stroke-width="2"/>' + k.known('d6group', gx + 42, gy + 33, 40), o(1, '@group#2', { off: 5, now: ['2@group'] })) + t.txt(gx + 76, gy + 42, 'Users together', { on: 1, off: '2@adm', wait: '@users' }, BIG) + part(D.mono(gx + 76, gy + 42, 'adm', 30, '#1F4FA8', 0, 700), KP(o(2, '@adm', { off: 5 })));
    var a = [gx + 30, gy + 78], b = [gx + 290, gy + 78], c = [gx + 30, gy + 180], d = [gx + 290, gy + 180];
    s += D.mv('u9a', U(0, 0, 'victor', 1), { off: 5, on: 1 }) + D.mv('u9b', U(0, 0, 'A colleague'), { on: 1, off: 5 }) + D.mv('u9c', U(0, 0, 'A colleague'), { on: 1, off: 5 }) + D.mv('u9d', '<g>' + U(0, 0, 'A new person') + '</g>', { on: 4, off: 5 });
    T.u9a = [[a[0], a[1] + 40, 0], [1, '@users', { y: a[1], o: 1 }, 420]]; T.u9b = [[b[0], b[1] + 40, 0], [1, '@users', { y: b[1], o: 1 }, 420, 140]]; T.u9c = [[c[0], c[1] + 40, 0], [1, '@users', { y: c[1], o: 1 }, 420, 280]]; T.u9d = [[d[0], 540, 0], [4, '@new', { o: 1 }, 220], [4, '@add', { y: d[1] }, 700]];
    s += D.card(836, gy, 348, 300, k.known('log', 1010, gy + 86, 104) + text(1010, gy + 184, 'The system logs', midW(26)), o(2, '@system', { off: 5, now: ['2@logs', '4@file'] })) + part('<g class="own"><rect x="864" y="' + (gy + 216) + '" width="292" height="54" rx="12" fill="' + k.twoTone('#2F6FD8') + '"/><text class="mono" x="1010" y="' + (gy + 251) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">adm: read</text></g>', KP(o(2, '@read', { off: 5 })));
    s += t.ar('M' + (gx + gw + 14) + ',' + (gy + 243) + ' H812', [824, gy + 243], o(2, '@read', { off: 5 }), '#2F6FD8', { w: 4, k: 1.4 }) + t.txt(746, gy + 224, 'May read', { on: 2, off: 5, wait: '@may' }, midW(22, '#1F4FA8'));
    s += D.big(640, 570, 'One permission for a full team', 40, '#1F2A44', o(3, '@one', { off: 5 })) + t.txt(640, 626, 'The file does not change', { on: 4, off: 5, wait: '@change' }, midW(30, '#2F7D55'));
    // report has a group of its own
    s += D.card(X, 190, W, 440, k.known('d6job', X + 60, 250, 64) + text(X + 108, 260, 'The user report', { s: 'font-size:29px;font-weight:700' }), o(5, 0, { now: [] })) + part(D.mono(640, 386, k.apart('-rw-r--r--') + ' 1 <tspan style="fill:#2F6FD8;font-weight:700">report</tspan> <tspan style="fill:#7A5FB4;font-weight:700">report</tspan> 94 Nov 30 ...', 34, '#7C879C', 'middle'), KP(o(5, '@group')));
    var z = 20.4, x0 = 640 - 40 * z / 2, bx = function (n, c, a, b, q) { var x = x0 + n * z - 6, w = 6 * z + 12; return part('<g class="own"><rect x="' + x + '" y="346" width="' + w + '" height="58" rx="11" fill="none" stroke="' + c + '" stroke-width="3.600"/><path d="M' + (x + w / 2) + ',408 V446" stroke="' + c + '" stroke-width="3.600"/></g>' + text(x + w / 2 + (c === '#2F6FD8' ? -70 : 70), 486, a, { a: 'middle', s: 'font-size:30px;font-weight:700;fill:' + c }) + text(x + w / 2 + (c === '#2F6FD8' ? -70 : 70), 522, b, midW(23)), KP(q)); };
    s += bx(13, '#2F6FD8', 'Owner', 'The user report', o(5, '@see')) + bx(20, '#7A5FB4', 'Group', 'The group report', o(5, '@two')) + t.txt(640, 596, 'The same name, two times', { on: 5, wait: '@times' }, midW(25));
    return { s: s, dy: 0, go: D.go(5, T) };
  };

  // step 10: the nine letters, cut into three blocks
  S[10] = function () {
    var s = '', T = {}, z = 112, u = z * .62, st = 640 - 5 * u, y = 226, ch = '-rw-r--r--', i, g, bw = 3 * u, X3 = [367, 698, 1029], NAME = [['Owner', '@owner'], ['Group', '@group'], ['Others', '@others']];
    s += part(D.mono(640, 420, k.apart('<tspan style="fill:#1F4FA8;font-weight:700">-rw-r--r--</tspan>') + ' 1 root root 85 Dec  1 15:12 sales-2026-12.csv', 28, '#7C879C', 'middle'), KP(o(0, 0, { off: 2 }))) + part('<g class="own"><rect x="' + (640 - 56 * 8.4 - 10) + '" y="390" width="188" height="44" rx="9" fill="none" stroke="#2F6FD8" stroke-width="3.500"/></g>' + text(640 - 56 * 8.4 + 84, 476, 'The permissions', midW(26, '#1F4FA8')), KP(o(1, '@permissions', { off: 2 })));
    for (i = 0; i < 3; i++) s += part('<rect class="hl" x="' + (X3[i] - 162) + '" y="' + (y - 85) + '" width="324" height="270" rx="22"/><rect class="own" x="' + (X3[i] - 155) + '" y="' + (y - 78) + '" width="310" height="256" rx="17" fill="#fff" stroke="#8DA3C4" stroke-width="2"/>', KP(o(2, L(2, '@blocks', 0) + 380, { now: ['2' + NAME[i][1]].concat(i ? ['6@' + ['', 'group', 'others'][i]] : ['5@owner']) }))) + t.txt(X3[i], y + 102, NAME[i][0], { on: 2, wait: NAME[i][1] }, midW(29));
    s += t.txt(X3[0], y + 148, 'Read and write', { on: 5, wait: '@read' }, midW(24, '#1F4FA8')) + t.txt(X3[1], y + 148, 'Only read', { on: 6, wait: '@read' }, midW(24, '#1F4FA8')) + t.txt(X3[2], y + 148, 'Only read', { on: 6, wait: '@read#2' }, midW(24, '#1F4FA8'));
    s += D.nine('n10', 0, y, z, ch, o(0, 0));
    s += t.txt(142, y + 102, 'A file', { on: 1, wait: '@file' }, midW(26));
    T.n100 = [[st, 0, 1], [1, '@first', { x: 142 - u / 2 }, 700]]; for (i = 1; i < 10; i++) { g = Math.floor((i - 1) / 3); T['n10' + i] = [[st, 0, 1], [2, '@cut', { x: X3[g] - bw / 2 - (g * 3 + 1) * u }, 900]]; }
    [['r', 'Read', '@read', 1], ['w', 'Write', '@write', 1], ['x', 'Run', '@run', 1], ['-', 'Missing', '@missing', 0]].forEach(function (q, i) { var x = X + i * 276, b = i > 2 ? 4 : 3; s += D.card(x, 450, 260, 170, '<g class="own"><rect x="' + (x + 22) + '" y="494" width="82" height="82" rx="18" fill="' + (q[3] ? k.twoTone('#2F6FD8') : '#EEF2F8') + '" stroke="' + (q[3] ? 'none' : '#A9B5CD') + '" stroke-width="2"/><text class="mono" x="' + (x + 63) + '" y="551" text-anchor="middle" style="font-size:48px;font-weight:700;fill:' + (q[3] ? '#fff' : '#7C879C') + '">' + q[0] + '</text></g>' + text(x + 124, 546, q[1], { s: 'font-size:30px;font-weight:700' }), o(b, i > 2 ? '@minus' : q[2], { now: [b + (i > 2 ? '@minus' : q[2])] })); });
    return { s: s, dy: 4, go: D.go(6, T) };
  };
})();
