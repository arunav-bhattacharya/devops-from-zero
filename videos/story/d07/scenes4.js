/* Steps 18 to 21: the SSH key in two halves, the list on the archive, the limit of the key, the copy, and the restore. The two servers have the same places in all steps. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D7, o = D.o, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, X = 96, W = 1088, NAVY = k.NAVY, RW = 432, R2 = 752, i;
  var KEY = ' ~/.ssh/backup_key';

  // step 18: the second server, and a key with two halves
  S[18] = function () {
    k.shell = 'bash'; k.dir = '~'; var s = '', T = {}, H = 222, Y = 92, tx = X + 12, w = W - 24, TY = 340, y = function (i) { return TY + 64 + i * 32; }, y5 = function (j) { return L(5, '@keygen', 0) + 500 + j * 160; }, O6 = { off: 6 };
    var inside = function (dead) { return k.known('bookshop', X + 88, Y + 118, 74, dead ? { state: 'dead' } : 0) + text(X + 88, Y + 190, 'The shop', D.mid(23, dead ? D.CLAY : 0)) + '<g transform="translate(' + (X + 300) + ' ' + (Y + 112) + ')">' + D.dump('shop.dump', '', dead ? 'bad' : '', 84) + '</g>'; };
    s += D.rack(X, Y, RW, H, 'bookshop', o(0, 0, { now: ['1@server'] })) + part(inside(), KP(o(0, 0, { off: '1@gone' }))) + part('<g transform="translate(' + X + ' ' + Y + ')">' + k.rack(RW, H, 'dead', 'bookshop') + '</g>' + inside(1), KP(o(1, '@lost', { off: 2 }))) + part(inside(), KP(o(2, 0)));
    s += D.sign(X + 194, Y + 112, 1, o(1, '@both', { off: 2 }), 1.6) + t.txt(640, 480, 'One server lost, both are gone', o(1, '@gone', { off: 2 }), D.mid(44, D.CLAY, 700));
    s += D.rack(R2, Y, RW, H, 'archive', o(2, '@second', { now: ['2@archive'] })) + D.mv('cp18', D.dump('shop.dump', 'The copy', 'good', 84), { on: 2, off: 3 }); T.cp18 = [[X + 300, Y + 112, 0], [2, '@copy', { o: 1 }, 160, 200], [2, '@second', { x: R2 + 216, y: Y + 98 }, 760]];
    s += t.txt(640, 480, 'A copy on a second server', o(2, '@second', { off: 3 }), D.mid(44, D.OK, 700));
    s += k.pipe('M536,204 H744', '#3F74C4', o(3, '@ssh'), { w: 44 }) + t.txt(640, 168, 'SSH', o(3, '@ssh'), D.mid(30, D.BLUE, 700)) + D.card(X, 420, W, 120, text(640, 492, 'A shell on a different server', D.mid(38, 0, 700)), o(3, '@shell', { off: 4, now: ['3@shell'] })) + part('<g class="own"><rect x="618" y="198" width="44" height="32" rx="7" fill="#24345F"/><path d="M628,198 v-6 a12,12 0 0 1 24,0 v6" fill="none" stroke="#24345F" stroke-width="5"/></g>', KP(o(3, '@line'))) + t.txt(640, 588, 'Nobody else can read the line', o(3, '@nobody', { off: 4 }), D.mid(28, D.OK));
    // a password at two in the morning
    s += D.card(X + 200, 370, 520, 220, text(X + 236, 424, 'Password', { s: 'font-size:28px;font-weight:700' }) + D.box(X + 236, 450, 448, 62, '#fff', '#8EA3C6', 10) + '<path class="own" d="M' + (X + 258) + ',466 v30" stroke="#1F2A44" stroke-width="3"/>', o(4, '@password', { off: 5, now: ['4@password'] })) + D.night(910, 450, 70, o(4, '@two', { off: 5 })) + part(D.mono(910, 562, '02:00', 30, 0, 'middle', 700), KP(o(4, '@two', { off: 5 }))) + t.txt(X + 236, 558, 'Nobody is there to type it', o(4, '@nobody', { off: 5 }), D.left(27, D.CLAY));
    // the key
    s += t.term(X, TY, W, 294, 'Terminal', o(5, 0, O6)) + t.typ('t18', tx, y(0), w, '$ ssh-keygen -t ed25519 -f' + KEY, o(5, 0, O6), 60, 42);
    ['Generating public/private ed25519 key pair.', 'Enter passphrase (empty for no passphrase): ', 'Enter same passphrase again: ', 'Your identification has been saved in /home/zoe/.ssh/backup_key', 'Your public key has been saved in /home/zoe/.ssh/backup_key.pub'].forEach(function (q, j) { s += t.cmd(tx, y(j + 1.15), w, q, o(5, y5(j), { off: 6, now: j > 2 ? ['5@files'] : [] })); });
    s += D.half(X + 103, 360, 'private', o(6, '@private', { now: ['6@private', '7@key'] })) + D.half(R2 + 74, 360, 'public', o(6, '@public', { now: ['6@public'] })) + t.txt(X + 216, 496, 'Stays here', o(6, '@here'), D.mid(30, 0, 700)) + t.txt(R2 + 216, 496, 'May go to other servers', o(6, '@may'), D.mid(30, 0, 700)) + t.txt(640, 414, 'One key, two parts', o(6, '@private'), D.mid(24));
    s += D.card(X, 530, W, 104, k.known('schedule', X + 60, 582, 62) + text(X + 112, 593, 'No passphrase', { s: 'font-size:32px;font-weight:700' }), o(7, '@passphrase', { now: ['7@passphrase'] })) + t.txt(X + 400, 592, 'cron cannot type one at night', o(7, '@cron'), D.left(28));
    return k.typed({ s: s, dy: 0, go: D.go(7, T) }, 7);
  };

  // step 19: the list of permitted keys
  S[19] = function () {
    k.dir = '~'; var s = '', T = {}, Y = 92, H = 262, tx = X + 12, w = W - 24, TY = 380, y = function (i) { return TY + 66 + i * 38; }, O5 = { off: 5 }, ph = R2 + 74, py = Y + 128;
    s += D.rack(X, Y, RW, H, 'bookshop', o(0, 0)) + D.half(X + 28, Y + 54, 'private', o(0, 0, { now: ['3@private', '4@private'] })) + D.rack(R2, Y, RW, H, 'archive', o(0, 0, { now: ['1@archive'] })) + k.pipe('M536,232 H744', '#3F74C4', o(0, 0), { w: 40 });
    s += t.txt(R2 + 216, Y + 82, 'The list of permitted keys', o(1, '@list'), D.mid(25, 0, 700)) + part(D.box(ph, py, 284, 92, '#F6F8FC', '#8EA3C6', 12, 1) + D.mono(ph + 142, py + 52, 'authorized_keys', 21, '#5B6880', 'middle'), KP(o(1, '@list', { off: '2@last' })));
    s += D.mv('pb19', D.halfSvg('public', 284), { on: 2 }); T.pb19 = [[X + 28, Y + 152, 0], [2, '@public', { o: 1 }, 160, -200], [2, '@last', { x: ph, y: py }, 900, -250]];
    s += t.term(X, TY, W, 266, 'Terminal', o(2, 0)) + t.cmd(tx, y(0), w, '$ ssh-copy-id -i' + KEY + '.pub \\', o(2, '@ssh', { off: 5, now: ['2@ssh'] })) + t.cmd(tx, y(1) - 6, w, '    copies@archive', o(2, '@ssh', O5)) + t.cmd(tx, y(2), w, "copies@archive's password: ", o(2, '@types', { off: 5, now: ['2@password'] })) + t.cmd(tx, y(3), w, D.grn('Number of key(s) added: 1'), o(2, '@last+500', O5));
    s += t.txt(640, 480, 'Which keys may come in?', o(1, '@know', { off: 2 }), D.mid(40, D.BLUE, 700));
    s += D.mv('ms19', '<rect class="own" x="-68" y="-26" width="116" height="52" rx="11" fill="#fff" stroke="#2F6FD8" stroke-width="2.600"/><text class="own" x="-14" y="7" text-anchor="middle" style="font-size:20px;font-weight:650;fill:#1F2A44">Message</text>'.replace('width="116"', 'width="152"') + '<g class="own" transform="translate(56 0)"><circle r="14" fill="#7C5468"/><path d="M-6,1 l4,4 l8,-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>', { on: 3, off: 4 }); T.ms19 = [[X + 342, 232, 0], [3, '@signs', { o: 1 }, 200], [3, '@message', { x: 640, y: 232 }, 700, 0], [3, '@checks', { x: 700, o: 0 }, 400, -100]];
    s += D.sign(R2 + 366, Y + 134, 0, o(3, '@public', { now: [] }), 1.4) + t.txt(X + 28, Y + 200, 'Signs a message', o(3, '@signs', { off: 4 }), D.left(24)) + t.txt(X + 28, Y + 200, 'Never leaves this server', o(4, '@never'), D.left(24, D.OK)) + D.sign(X + 258, Y + 56, 0, o(4, '@never'), 1.2);
    s += t.cmd(tx, y(0), w, '$ ssh -i' + KEY + ' \\', o(5, '@tests', { now: ['5@tests'] })) + t.cmd(tx, y(1) - 6, w, '    copies@archive hostname', o(5, '@tests', { now: ['5@hostname'] })) + t.cmd(tx, y(2), w, D.grn('archive'), o(5, '@archive', { now: ['5@archive'] })) + D.prompt(tx, y(0), { on: 5, off: '5@tests' });
    s += t.txt(1120, y(2) + 8, 'No password', o(5, '@no'), { a: 'end', s: 'font-size:26px;font-weight:700;fill:#8FE0AE' });
    return { s: s, dy: 0, go: D.go(5, T) };
  };

  // step 20: one key for one job, and the copy
  S[20] = function () {
    k.dir = '~'; var s = '', T = {}, tx = X + 12, w = W - 24, O5 = { off: 5 }, TY = 410, y = function (i) { return TY + 68 + i * 38; }, f = { H: 35, n: 10 }, A = 800, AW = 384, tn = 20.4;
    s += D.half(X, 100, 'private', o(0, 0, { off: 5, now: ['1@key'] })) + t.txt(X + 250, 156, 'No passphrase', o(1, '@passphrase', O5), D.left(26, D.CLAY)) + D.mv('st20', D.halfSvg('private', 226), { on: 1, off: 5 }) + part(k.known('d7bad', 1138, 146, 84), KP(o(1, '@person', O5))) + t.txt(700, 222, 'A copy opens the same door', o(1, '@use', O5), D.left(25, D.CLAY)); T.st20 = [[X, 100, 0], [1, '@copies', { o: 1 }, 160], [1, '@copies', { x: 846 }, 900]];
    s += D.rack(424, 270, 432, 230, 'archive', o(1, '@person', { off: 2 })) + t.txt(640, 420, 'Open for the copy', o(1, '@use', { off: 2 }), D.mid(34, D.CLAY, 700)) + t.ar('M1138,196 V385 H880', [866, 385], o(1, '@use', { off: 2 }), '#B4553F', { a: 180, w: 4, k: 1.5 });
    s += D.card(X, 250, W, 144, k.known('node', X + 40, 286, 44) + text(X + 74, 295, 'archive: the list', { s: 'font-size:25px;font-weight:700' }), o(2, '@archive', { off: 5, now: ['2@list'] })) + D.strip(X + 20, 324, W - 40, [' '], o(2, '@archive', O5));
    s += '<g id="ky20">' + part('<text class="mono term" xml:space="preserve" x="' + (X + 36) + '" y="355">ssh-ed25519 AAAAC3Nz... zoe@bookshop</text>', KP(o(2, '@archive', O5))) + '</g>'; T.ky20 = [[0, 0, 1], [2, '@front', { x: 33 * 12 }, 500, -200]];
    s += part('<g class="own"><rect x="' + (X + 30) + '" y="329" width="' + (32 * 12 + 12) + '" height="38" rx="7" fill="#2F6FD8" fill-opacity=".34" stroke="#8DB8FF" stroke-width="2"/></g><text class="mono term" xml:space="preserve" x="' + (X + 36) + '" y="355">restrict,command="internal-sftp"</text>', KP(o(2, '@front+200', O5)));
    [['restrict', 'No extra rights', '@restrict', 372], ['command', 'Only the transfer of files', '@command', 700]].forEach(function (q, i) { var x = i ? 652 : X; s += D.card(x, 420, 532, 130, D.mono(x + 30, 472, q[0], 30, '#2F6FD8', 0, 700) + text(x + 30, 518, q[1], { s: 'font-size:27px;font-weight:700' }), o(3, q[2], { off: 4, now: ['3' + q[2]] })); });
    s += t.term(X, TY, W, 228, 'Terminal', o(4, 0, O5)) + t.cmd(tx, y(0), w, '$ ssh -i' + KEY + ' \\', o(4, 0, { off: 5, now: ['4@test'] })) + t.cmd(tx, y(1) - 4, w, '    copies@archive hostname', o(4, 0, { off: 5, now: ['4@test'] })) + t.cmd(tx, y(2) + 6, w, D.grn('This service allows sftp connections only.'), o(4, '@service', { off: 5, now: ['4@service'] })) + t.txt(tx + 12, y(3) + 18, 'No shell for this key', o(4, '@refusal', O5), { s: 'font-size:24px;font-weight:700;fill:#8FE0AE' });
    // the complete script, and the two servers
    s += D.script(X, 92, 684, [['sh'], ['set'], ['path'], ['no'], ['cd'], ['exn'], ['test'], ['mv'], ['scp', { on: 5, wait: '@step', now: ['5@step', '5@copies'] }, 'add'], ['ec']].map(function (q) { return [q[0], q[1] || { now: [] }, q[2]]; }), o(5, 0), f);
    s += D.rack(A, 92, AW, 200, 'bookshop', o(5, 0)) + D.rack(A, 312, AW, 200, 'archive', o(5, 0, { now: ['5@archive'] })) + part('<g transform="translate(' + (A + 192) + ' 184)">' + D.dump('shop.dump', '', '', 80) + '</g>', KP(o(5, 0)));
    s += t.txt(A + 192, 420, 'Waits for the copy', o(5, 0, { off: '6@file' }), D.mid(24, '#5B6880'));
    s += D.mv('cp20', D.dump('shop.dump', '', 'good', 80), { on: 6 }); T.cp20 = [[A + 192, 184, 0], [6, '@file', { o: 1 }, 160, -200], [6, '@file', { y: 404 }, 700]];
    s += t.term(X, 526, W, 116, 'Terminal', o(6, 0)) + t.cmd(tx, 590, w, D.NIGHT, o(6, 0, { now: ['6@night'] })) + t.cmd(tx, 622, w, 'backup done', o(6, '@time')) + t.txt(1120, 630, 'On two servers', o(6, '@two'), { a: 'end', s: 'font-size:26px;font-weight:700;fill:#8FE0AE' });
    return { s: s, dy: 0, go: D.go(6, T) };
  };

  // step 21: the restore
  S[21] = function () {
    k.dir = '~'; var s = '', T = {}, tx = X + 12, w = W - 24, TY = 92, y = function (i) { return TY + 64 + i * 32; }, O4 = { off: 4 }, O6 = { off: 6 }, CY = 352, CH = 288, CNT = "    'SELECT count(*) FROM orders'", M = D.mid;
    var db = function (cx, name, word, c, oo) { return D.card(cx - 160, CY, 320, CH, k.known('database', cx, CY + 70, 88, c ? { c: c } : 0) + D.mono(cx, CY + 146, name, 25, 0, 'middle', 700) + text(cx, CY + 178, word, { a: 'middle', c: 'k', s: 'font-size:22px' }), oo); };
    s += t.txt(640, 300, 'Is this file a backup?', o(1, 0, { off: 2 }), M(46, D.BLUE, 700)) + part('<g transform="translate(640 420)">' + D.dump('shop.dump', '', '', 130) + '</g>', KP(o(1, 0, { off: 2 }))) + t.txt(640, 560, 'Only if you can read it', o(1, '@only', { off: 2 }), M(32, 0, 700));
    s += t.term(X, TY, W, 240, 'Terminal', o(2, 0, O6)) + t.cmd(tx, y(0), w, '$ scp -i' + KEY + ' \\', o(2, '@takes', { off: 4, now: ['2@takes'] })) + t.cmd(tx, y(1), w, '    copies@archive:shop.dump copy.dump', o(2, '@takes', { off: 4, now: ['2@copy'] })) + t.cmd(tx, y(2) + 10, w, '$ sqlite3 test.db &lt; copy.dump', o(3, '@makes', { off: 4, now: ['3@makes'] }));
    s += t.cmd(tx, y(0) - 2, w, '$ sqlite3 test.db \\', o(4, 0, O6)) + t.cmd(tx, y(1) - 5, w, CNT, o(4, 0, O6)) + t.cmd(tx, y(2) - 8, w, D.grn('4120'), o(4, '@four', { off: 6, now: ['4@four'] })) + t.cmd(tx, y(3), w, '$ sqlite3 /srv/shop/shop.db \\', o(4, '@shop', O6)) + t.cmd(tx, y(4) - 3, w, CNT, o(4, '@shop', O6)) + t.cmd(tx, y(5) - 6, w, D.grn('4120'), o(4, '@same', { off: 6, now: ['4@same'] }));
    s += D.card(X, CY, 320, CH, '<g transform="translate(' + (X + 160) + ' ' + (CY + 92) + ')">' + D.dump('copy.dump', 'From the archive', '', 118) + '</g>', o(2, '@copy', { off: 6, now: ['2@copy'] })) + db(640, 'test.db', 'A new test database', '#7A5FB4', o(3, '@test', { off: 6, now: ['3@test'] })) + db(1024, 'shop.db', 'The real one', 0, o(3, '@real', { off: 6, now: [] })) + t.ar('M428,496 H456', [468, 496], o(3, '@test', O6), NAVY, { w: 4, k: 1.4 });
    s += t.txt(640, CY + 246, '4,120 orders', o(4, '@four', O6), M(34, D.OK, 700)) + t.txt(1024, CY + 246, '4,120 orders', o(4, '@same', O6), M(34, D.OK, 700)) + D.sign(832, CY + 144, 0, o(5, 0, O6), 1.5) + t.txt(X + 160, CY + 246, 'Can bring it back', o(5, '@bring', O6), M(27, D.OK, 700));
    // a file with a size and no orders
    s += D.card(X, 112, W, 200, '<g transform="translate(' + (X + 120) + ' 186)">' + D.dump('wrong.dump', '52 bytes', '', 104) + '</g>' + D.mono(X + 280, 224, 'test -s', 38, '#2F6FD8', 0, 700) + text(X + 480, 222, 'It is there, and it has a size', { s: 'font-size:31px;font-weight:700' }) + D.signSvg(X + 1036, 212, 0, 1.5), o(6, 0, { now: ['6@size'] }));
    s += D.card(X, 336, W, 150, k.known('database', X + 120, 411, 88, { c: '#B4553F' }) + text(X + 280, 422, '0 orders', { s: 'font-size:42px;font-weight:700;fill:' + D.CLAY }) + D.mono(X + 520, 421, 'no such table: orders', 27, D.CLAY, 0, 700) + D.signSvg(X + 1036, 411, 1, 1.5), o(6, '@no', { now: [] }), 1) + D.card(X, 510, W, 116, text(640, 582, 'Restore it one time: then you know', M(38, D.OK, 700)), o(6, '@restore', { now: [] }));
    return { s: s, dy: 0 };
  };
})();
