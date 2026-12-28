/* Steps 10 to 14: the command that looks good, the search, the role, defaults and vars, one home for the value. The output is from a real run (redo/brief/runs/d37/film.log). */
(function () {
  var k = KIT, S = k.S, F = k.fleet, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)', GOOD = '#3F8F5F', BAD = '#B4553F', AMB = '#A87B1E', mo = k.mo;
  var OLD = 'mail-old.parcelpost.example', NEW = 'mail-new.parcelpost.example', FB = k.apart('{{') + ' mail_host ' + k.apart('}}');

  // step 10: the file says old, the question says new
  S[10] = function () {
    k.dir = 'emails'; k.shell = 'zsh';
    var s = '', X = 96, W = 1088, y = function (n) { return 173 + n * 29.5; }, line = function (n, q, o, bad) { return t.cmd(X + 12, y(n), W - 24, q, Object.assign({ now: [] }, o), bad); }, i;
    s += t.term(X, 112, W, 292, 'The laptop of Grace', { on: 0, now: [] }) + line(0, "$ ansible web -a 'grep MAIL_HOST /etc/parcelpost/mail.env'", { on: 1, off: 3, now: ['1@asks'], wait: '@asks' });
    for (i = 0; i < 3; i++) s += line(1 + i * 2, k.YE('web' + (i + 1) + ' | CHANGED | rc=0 &gt;&gt;'), { on: 2, off: 3, wait: L(2, '@three', 0) + i * 160 }) + line(2 + i * 2, 'MAIL_HOST=' + k.RD('mail-old') + '.parcelpost.example', { on: 2, off: 3, now: ['2@old'], wait: L(2, '@three', 0) + i * 160 }, 1);
    s += line(0, '$ ansible web -m ansible.builtin.debug -a var=mail_host', { on: 3, now: ['3@module', '5@command'], wait: '@asks' });
    [k.GR('web1 | SUCCESS =&gt; {'), '    "mail_host": "' + k.GR('mail-new') + '.parcelpost.example"', '}', k.GR('web2 | SUCCESS =&gt; {'), '    "mail_host": "' + k.GR('mail-new') + '.parcelpost.example"', k.GR('web3 | SUCCESS =&gt; {'), '    "mail_host": "' + k.GR('mail-new') + '.parcelpost.example"'].forEach(function (q, j) { s += line(1 + j, q, { on: 4, now: j % 2 && j < 3 || j === 4 || j === 6 ? ['4@new'] : [], wait: '@answer' }); });
    // the file on each server
    for (i = 0; i < 3; i++) s += k.box1(X + i * 370, 424, 348, 112, 'web' + (i + 1), '', 'mail.env', 'settings', { on: 0, off: 5, now: ['1@server'] }) + t.txt(X + i * 370 + 320, 424 + 78, 'mail-old', { on: 2, off: 5, wait: L(2, '@three', 0) + i * 160 }, { a: 'end', s: 'font-size:22px;font-weight:700;fill:#8E3A26' });
    s += k.duo(X, 552, 1088, 'The file on each server: mail-old', 'So the old address is still there', { on: 2, off: 4, now: ['2@old#2'], wait: '@so' }, BAD);
    s += part('<rect class="hl" x="90" y="546" width="1100" height="106" rx="17"/><rect class="own" x="96" y="552" width="1088" height="94" rx="13" fill="#FBE7B5" stroke="#A87B1E" stroke-width="2.200"/><g class="own"><path d="M144,576 l26,46 h-52 z" fill="#A87B1E" stroke="#A87B1E" stroke-width="6" stroke-linejoin="round"/><path d="M144,590 v14 M144,612 v.5" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>' + text(194, 592, 'It looks good, and it is a trap', { s: 'font-weight:650;fill:#5E430A' }) + text(194, 625, 'The answer says mail-new, the files say mail-old', { s: 'fill:#5E430A' }), KP({ on: 4, off: 5, now: ['4@trap'], wait: '@trap' }));
    // what this command reads: the ladder
    var A = k.ladder(X, 420, 560, { rh: 34, gap: 4, fs: 21, nw: 180 }), RD = [1, 2];
    [0, 1, 2, 3, 4, 5].forEach(function (j) { s += A.step(j, { on: 5, off: j === 0 || j === 4 ? '5@not' : undefined, now: j === 1 ? ['5@group'] : j === 2 ? ['5@server'] : [], wait: 0 }); if (j === 0 || j === 4) s += A.step(j, { on: 5, now: j === 4 ? ['5@role', '6@role'] : [], wait: '@not' }, { dim: 1 }); });
    s += part(k.eye(690, A.mid(1) - 16, 1, .8), KP({ on: 5, now: [], wait: '@group' })) + t.txt(730, A.mid(1) - 8, 'It reads these two', { on: 5, wait: '@group' }, B) + part(k.eye(690, A.mid(4), 0, .8), KP({ on: 5, now: [], wait: '@not' })) + t.txt(730, A.mid(4) + 8, 'It does not read the role', { on: 5, wait: '@not' }, { s: 'font-weight:650;fill:#8E3A26' });
    s += A.note(1, 'mail-new', '', { on: 5, wait: '@group' }) + A.note(4, 'mail-old', 'bad', { on: 6, now: ['6@stronger'], wait: '@stronger' }) + t.txt(730, A.mid(4) + 42, 'The playbook uses it', { on: 6, wait: '@playbook' }, { c: 'k' });
    return { s: s, dy: 0 };
  };

  // step 11: grep finds two values for one name
  S[11] = function () {
    k.dir = 'emails'; k.shell = 'zsh';
    var s = '', X = 96, W = 1088, y = function (n) { return 184 + n * 36; }, line = function (n, q, o, bad) { return t.cmd(X + 12, y(n), W - 24, q, Object.assign({ now: [] }, o), bad); }, P = L(3, '@lines', 0);
    s += t.term(X, 112, W, 212, 'The laptop of Grace', { on: 0, now: [] }) + t.typ('c11', X + 12, y(0), W - 24, '$ grep -rn mail_host .', { on: 1, now: ['1@name', '2@grep'], wait: 0 }, L(1, '@looks', 0) - 200, 46);
    s += line(1, './group_vars/web.yml:2:mail_host: ' + k.GR(NEW), { on: 3, now: ['4@file', '4@mail'], wait: '@three' }) + line(2, './roles/mail/vars/main.yml:3:mail_host: ' + OLD, { on: 3, off: '5@old', now: ['5@role'], wait: P }) + line(2, './roles/mail/vars/main.yml:3:mail_host: ' + k.RD(OLD), { on: 5, now: ['5@old'], wait: '@old' }, 1) + line(3, './roles/mail/templates/mail.env.j2:1:MAIL_HOST=' + FB, { on: 3, now: ['3@template'], wait: P + 150 });
    s += k.duo(X, 346, 330, '-r', 'All folders', { on: 2, off: 3, now: ['2@r'], wait: '@r' }) + k.duo(X + 354, 346, 330, '-n', 'With the line numbers', { on: 2, off: 3, now: ['2@n'], wait: '@n' }) + t.txt(X + 716, 386, 'grep: search for', { on: 2, off: 3, wait: '@search' }, { s: 'font-size:27px;font-weight:650' }) + t.txt(X + 716, 420, 'a word in files', { on: 2, off: 3, wait: '@search' }, { s: 'font-size:27px;font-weight:650' });
    // three rows: who gives, who uses
    var row = function (yy, file, a, c, o) { return part('<rect class="hl" x="90" y="' + (yy - 6) + '" width="712" height="100" rx="17"/><rect class="sheet" x="96" y="' + yy + '" width="700" height="88" rx="13"/>' + k.known('source', 134, yy + 44, 42) + mo(170, yy + 51, file, 21) + '<text x="772" y="' + (yy + 52) + '" text-anchor="end" style="font-size:23px;font-weight:650;fill:' + c + '">' + a + '</text>', KP(o)); };
    s += row(346, 'group_vars/web.yml', '', '', { on: 3, now: ['4@file'], wait: '@three' }) + row(448, 'roles/mail/vars/main.yml', '', '', { on: 3, now: ['5@file'], wait: P }) + row(550, 'templates/mail.env.j2', '', '', { on: 3, now: ['3@template'], wait: P + 150 });
    [['gives: mail-new', '#1D4A9C', 4, '@gives'], ['gives: mail-old', '#8E3A26', 5, '@gives'], ['only uses the name', '#4A5670', 3, '@uses']].forEach(function (q, j) { s += t.txt(772, 398 + j * 102, q[0], { on: q[2], wait: q[3] }, { a: 'end', s: 'font-size:23px;font-weight:650;fill:' + q[1] }); });
    // before the output: a magnifying glass goes over the files
    ['group_vars/', 'host_vars/', 'roles/mail/', 'site.yml'].forEach(function (q, j) { var x = X + j * 276; s += part('<rect class="sheet" x="' + x + '" y="474" width="260" height="150" rx="14"/>' + (j < 3 ? k.folderSign : k.fileSign)(x + 130, 534, 76) + mo(x + 130, 602, q, 22, 0, 'middle'), KP({ on: 1, off: 3, now: [], wait: L(1, '@search', 0) + j * 120 })); });
    s += part('<g id="ln11">' + k.lens(0, 0, 1.25) + '</g>', { on: 1, off: 3, cls: 'keep', wait: '@looks' }) + t.txt(X, 446, 'A value that you cannot see', { on: 1, off: 2, wait: '@value' }, { s: 'font-size:27px;font-weight:650' });
    // the door of the opening, with the names of its two notes
    s += part(k.door(966, 358, .84), KP({ on: 6, now: [], wait: 0 })) + part(k.sticky(980, 446, 182, 70, 'mail-new', 'blue', 28), KP({ on: 6, now: [], wait: '@one' })) + part(k.sticky(980, 422, 182, 70, 'mail-old', 'bad', 28), KP({ on: 6, now: [], wait: '@two' }));
    s += t.txt(942, 460, 'Role vars', { on: 6, wait: '@second' }, { a: 'end', s: 'font-size:22px;font-weight:700;fill:#8E3A26' }) + t.txt(942, 512, 'group_vars', { on: 6, wait: '@values' }, { a: 'end', s: 'font-size:22px;font-weight:700;fill:#1D4A9C' });
    return k.typed({ s: s, dy: 0, go: k.each(6, function (n, mv) { var A = [226, 526], Z = [1054, 526], u; if (n === 1 && mv) { u = L(1, '@looks', 0); k.fly('ln11', mv, [[0, A, 1], [u, A, 1, E], [u + 2200, Z, 1]]); } else k.fly('ln11', false, [[0, Z, 1]]); }) }, 6);
  };

  // step 12: the folder of a role
  S[12] = function () {
    var s = '', X = 96, W = 660, Y = function (i) { return 168 + i * 93; }, RX = 780, RW = 404;
    var FO = [['tasks', 'The mail settings are correct', 'The mail service runs', 2, '@tasks'], ['templates', 'mail.env.j2', 'The file with the empty fields', 3, '@templates'], ['handlers', 'Restart the mail service', 'Only after a change', 4, '@handler'], ['defaults', 'mail_port: 25', 'mail_timeout: 5', 5, '@defaults'], ['vars', 'mail_service: mailer', 'mail_host: mail-old...', 5, '@vars']];
    s += k.folder(X, 104, W, 540, 'roles/mail', { on: 0, now: ['1@folder', '7@folder'] });
    FO.forEach(function (q, i) { var y = Y(i), code = i > 2, now = [q[3] + q[4]];
      s += part(k.folderSign(X + 52, y + 36, 58, 'pale') + '<text class="mono" x="' + (X + 92) + '" y="' + (y + 44) + '" style="font-size:22px;font-weight:600;fill:#4A5670">' + q[0] + '</text>', KP({ on: 1, off: q[3] + q[4], now: [], wait: L(1, '@role', 0) + i * 100 }));
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 5) + '" width="' + (W - 20) + '" height="91" rx="16"/><rect class="sheet" x="' + (X + 16) + '" y="' + y + '" width="' + (W - 32) + '" height="80" rx="12"/>' + k.folderSign(X + 52, y + 40, 52) + '<text class="mono" x="' + (X + 92) + '" y="' + (y + 47) + '" style="font-size:22px;font-weight:700">' + q[0] + '</text>', KP({ on: q[3], now: now, wait: q[4] }));
      var w2 = [['@settings', '@service'], ['@file', '@empty'], ['@starts', '@change'], ['@defaults', '@defaults+250'], ['@vars', '@vars+250']][i];
      s += [1, 2].map(function (j) { return code ? part(mo(X + 270, y + 5 + j * 30, q[j], 21, i === 4 && j === 2 ? '#8E3A26' : '#1F2A44'), KP({ on: q[3], now: [], wait: w2[j - 1] })) : t.txt(X + 270, y + 5 + j * 30, q[j], { on: q[3], wait: w2[j - 1] }, j === 1 || i === 0 ? { s: 'font-size:22px;font-weight:600' } : { c: 'k', s: 'font-size:21px' }); }).join(''); });
    s += k.duo(RX, 112, RW, 'Role', 'A folder for one job: the emails', { on: 1, off: 6, now: ['1@role'], wait: '@role' }, C.BLUE[1]);
    var Y2 = function (i) { return 190 + i * 33; }; s += t.ide(RX, 112, RW, 230, 'site.yml', { on: 6, now: ['6@playbook'], wait: '@playbook' }, 'short');
    ['- ' + k.yam('name', 'Mail on all servers'), '  ' + k.yam('hosts', 'web'), '  ' + k.yam('become', 'true'), '  ' + k.yam('roles'), '    - ' + D.s('mail')].forEach(function (q, i) { s += t.src(RX + 6, Y2(i), RW - 12, i + 1, q, { on: 6, now: i === 1 ? ['6@web'] : i === 4 ? ['6@name'] : [], wait: '@short' }); });
    // another team takes the same folder
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="354" width="' + (RW + 12) + '" height="292" rx="18"/><rect class="sheet" x="' + RX + '" y="360" width="' + RW + '" height="280" rx="14"/>' + k.known('laptop', RX + 40, 398, 44) + text(RX + 76, 406, 'Another team', B), KP({ on: 7, off: 8, now: ['7@team'], wait: '@another' })) + part('<g id="f12">' + k.folderSign(0, -8, 84) + '<text class="mono" x="0" y="48" text-anchor="middle" style="font-size:22px;font-weight:650">roles/mail</text></g>', KP({ on: 7, off: 8, now: [], wait: '@take' }));
    s += t.txt(RX + RW / 2, 566, 'its own group_vars', { on: 7, off: 8, wait: '@other' }, { a: 'middle', c: 'k', s: 'font-size:21px' }) + part(k.sticky(RX + 40, 580, RW - 80, 46, 'mail_host: mail-b...', 'blue', 22), KP({ on: 7, off: 8, now: [], wait: '@other' }));
    // without a role: the same block three times
    [0, 1, 2].forEach(function (i) { var x = RX + i * 138, w = 128; s += part('<rect class="sheet" x="' + x + '" y="360" width="' + w + '" height="206" rx="10"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (j) { return '<path class="own" d="M' + (x + 14) + ',' + (384 + j * 14) + ' h' + [70, 90, 60, 84, 96, 66, 80][(j + i * 2) % 7] + '" stroke="#C6CFDD" stroke-width="5" stroke-linecap="round"/>'; }).join('') + '<rect class="own" x="' + (x + 10) + '" y="486" width="' + (w - 20) + '" height="66" rx="7" fill="#F6D5CB" stroke="#B4553F" stroke-width="1.800"/>' + text(x + w / 2, 526, 'tasks', { a: 'middle', s: 'font-size:21px;font-weight:650;fill:#8E3A26' }), KP({ on: 8, now: [], wait: L(8, '@each', 0) + i * 180 })); });
    s += t.txt(RX, 604, 'Without a role: three copies', { on: 8, now: ['8@copy'], wait: '@copy' }, B);
    return { s: s, dy: 0, go: k.each(8, function (n, mv) { var Z = [RX + RW / 2, 474], u = L(7, '@take', 0); k.fly('f12', mv && n === 7, mv && n === 7 ? [[0, [560, 126], 0], [u - 140, [560, 126], 0], [u, [560, 126], 1, E], [u + 900, Z, 1]] : [[0, Z, 1]]); }) };
  };

  // step 13: the weakest place and one of the strongest
  S[13] = function () {
    var A = k.ladder(410, 112, 410, { rh: 78, gap: 11, fs: 23, nw: 158 }), s = A.steps({ on: 0 }), LX = 96, LW = 290, RX = 844, RW = 340, dy = A.y(0) - 60, i;
    s = [0, 1, 2, 3, 4, 5].map(function (j) { return A.step(j, { on: 0, now: [['2@defaults'], ['3@group', '5@group'], ['5@server'], ['3@place'], ['4@vars', '6@vars'], []][j] }); }).join('');
    s += k.duo(LX, 112, LW, 'Two folders', 'They have two jobs', { on: 1, now: ['1@two'], wait: '@two' }, C.BLUE[1], {}, { on: 1, wait: '@jobs' });
    s += t.ide(LX, dy, LW, 138, 'defaults/main.yml', { on: 2, now: ['2@defaults'], wait: 0 }) + t.src(LX + 6, dy + 78, LW - 12, 3, k.yam('mail_port', '25'), { on: 2, now: ['2@port'], wait: '@values' }) + t.src(LX + 6, dy + 112, LW - 12, 4, k.yam('mail_timeout', '5'), { on: 2, wait: '@values' }) + t.ar('M' + (LX + LW) + ',' + A.mid(0) + ' H398', [408, A.mid(0)], { on: 2, wait: '@defaults' }, NAVY, { w: 3, k: 1 });
    s += t.txt(LX, dy - 58, 'The normal values', { on: 2, wait: '@normal' }, B) + t.txt(LX, dy - 26, 'Everybody can replace them', { on: 3, wait: '@another' }, { c: 'k', s: 'font-size:21px' });
    s += A.note(0, 'port 25', '', { on: 2, off: '3@another', wait: '@port' }) + A.note(0, 'port 25', 'lose', { on: 3, off: 6, wait: '@another' }) + A.note(1, 'port 587', 'win', { on: 3, off: 6, wait: '@another' });
    s += t.ide(RX, 128, RW, 138, 'vars/main.yml', { on: 4, now: ['4@vars'], wait: 0 }) + t.src(RX + 6, 206, RW - 12, 2, k.yam('mail_service', 'mailer'), { on: 4, now: ['4@name'], wait: '@values' }) + t.src(RX + 6, 240, RW - 12, 3, k.yam('mail_host', 'mail-old...'), { on: 4, off: '6@wrote', wait: '@values' }) + t.src(RX + 6, 240, RW - 12, 3, k.yam('mail_host', 'mail-old...'), { on: 6, now: ['6@wrote'], wait: '@wrote' }, 'bad') + t.ar('M844,' + A.mid(4) + ' H834', [822, A.mid(4)], { on: 4, wait: '@vars' }, NAVY, { a: 180, w: 3, k: 1 });
    s += t.ok(RX + RW - 26, 153, { on: 4, wait: '@service' }) + A.note(4, 'mailer', '', { on: 4, off: 6, wait: '@name' });
    s += t.txt(RX, 306, 'The values of the role itself', { on: 4, wait: '@belong' }, { s: 'font-size:23px;font-weight:650' }) + t.txt(RX, 338, 'Nobody replaces them here', { on: 5, wait: '@nobody' }, { c: 'k', s: 'font-size:21px' });
    s += t.ar('M832,' + (A.mid(4) + 32) + ' V' + (A.mid(1) - 12), [832, A.mid(1)], { on: 5, off: 6, wait: '@beat' }, NAVY, { a: 90, w: 5, k: 1.5 }) + t.txt(852, A.mid(2) + 8, 'stronger than both', { on: 5, off: 6, wait: '@single' }, { s: 'font-size:22px;font-weight:650' });
    s += A.note(4, 'mail-old', 'bad', { on: 6, off: '7@both', wait: '@wrote' }) + A.note(4, 'mail-old', '', { on: 7, off: '7@problem+300', wait: '@both' }) + A.note(1, 'mail-old', '', { on: 7, off: '7@problem', wait: '@both' }) + A.note(1, 'mail-new', 'blue', { on: 7, wait: '@problem' }) + A.note(4, 'mail-old', 'bad', { on: 7, wait: '@problem+300' });
    s += k.duo(RX, 412, RW, 'An address changes', 'So vars is a bad place for it', { on: 6, now: ['6@address'], wait: '@address' }, BAD, {}, { on: 6, wait: '@strongest' }) + k.duo(RX, 530, RW, 'Both said: mail-old', 'So nobody saw a problem', { on: 7, now: ['7@nobody'], wait: '@both' }, '#9AA7BE', {}, { on: 7, wait: '@nobody' });
    return { s: s, dy: 0 };
  };

  // step 14: the line goes out
  S[14] = function () {
    k.dir = 'emails'; k.shell = 'zsh';
    var A = k.ladder(764, 112, 420, { rh: 52, gap: 7, fs: 21, nw: 146 }), X = 96, W = 644, s = '', y = function (i) { return 190 + i * 34; }, y2 = function (i) { return 366 + i * 34; }, i;
    [0, 1, 2, 3, 4, 5].forEach(function (j) { s += A.step(j, { on: 0, now: j === 1 ? ['1@group'] : j === 0 ? ['2@normal'] : [] }); });
    s += t.ide(X, 112, W, 164, 'roles/mail/vars/main.yml', { on: 0, now: ['1@vars'] }) + t.src(X + 12, y(0), W - 24, 1, D.c('# The fixed values of this role.'), { on: 0 }) + t.src(X + 12, y(1), W - 24, 2, k.yam('mail_service', 'mailer'), { on: 0 }) + t.src(X + 12, y(2), W - 24, 3, k.yam('mail_host', OLD), { on: 0, off: '1@deletes' }) + t.src(X + 12, y(2), W - 24, 3, k.yam('mail_host', OLD), { on: 1, off: 2, now: ['1@deletes'], wait: '@deletes' }, 'del');
    s += A.note(4, 'mail-old', 'bad', { on: 0 }, { id: 'n14' }) + A.note(1, 'mail-new', 'lose', { on: 0, off: '1@one' }) + A.note(1, 'mail-new', 'win', { on: 1, now: ['6@gives'], wait: '@one' }) + k.duo(X, 496, W, 'mail_host has one home', 'The file of the group: group_vars/web.yml', { on: 1, off: 4, now: ['1@home'], wait: '@home' }, C.OK[1], {}, { on: 1, off: 4, wait: '@group' }) + k.duo(764, 496, 420, 'An address: no normal value', 'So she writes none', { on: 3, off: 4, now: ['3@address'], wait: '@address' }, C.BLUE[1], {}, { on: 3, off: 4, wait: '@none' }) ;
    s += t.ide(X, 292, W, 164, 'roles/mail/defaults/main.yml', { on: 2, now: ['2@role'], wait: '@role' }, 'normal values') + t.src(X + 12, y2(0), W - 24, 1, k.yam('mail_port', '25'), { on: 2, now: ['2@port'], wait: '@role' }) + t.src(X + 12, y2(1), W - 24, 2, k.yam('mail_timeout', '5'), { on: 2, wait: '@role' }) + t.ok(X + W - 34, y2(0), { on: 2, wait: '@right' }) + A.note(0, 'port 25', '', { on: 2, wait: '@port' });
    s += part('<rect class="own" x="' + (X + 70) + '" y="' + (y2(2) - 14) + '" width="' + (W - 180) + '" height="28" rx="7" fill="none" stroke="#7A8AA8" stroke-width="2" stroke-dasharray="7 6"/>', KP({ on: 3, now: [], wait: '@address' })) + t.txt(X + W - 26, y2(2) + 7, 'empty', { on: 3, wait: '@none' }, { a: 'end', s: 'font-size:21px;fill:#C9D6EE' });
    // the loud error and the silent run
    s += t.term(X, 476, W, 118, 'No address', { on: 4, off: 6, now: ['4@stops'], wait: '@somebody' }) + t.cmd(X + 12, 552, W - 24, k.RD(k.apart('[ERROR]') + ": Task failed: 'mail_host' is un<tspan>defined</tspan>"), { on: 4, off: 6, now: ['4@undefined'], wait: '@error' }) + t.txt(X, 628, 'Loud: the run stops', { on: 5, off: 6, wait: '@loud' }, { s: 'font-weight:650;fill:#1F5B3E' });
    s += t.term(764, 476, 420, 118, 'On Tuesday', { on: 5, off: 6, now: [], wait: '@silent' }) + t.cmd(776, 552, 396, k.GY('changed=0 failed=0'), { on: 5, off: 6, wait: '@silent' }) + t.txt(764, 628, 'Silent: the old value stays', { on: 5, off: 6, wait: '@silent' }, { s: 'font-weight:650;fill:#8E3A26' });
    s += t.term(X, 476, 1088, 168, 'The laptop of Grace', { on: 6, now: [], wait: 0 }) + t.cmd(X + 12, 546, 1064, '$ grep -rn mail_host .', { on: 6, now: [], wait: '@searches' }) + t.cmd(X + 12, 582, 1064, './group_vars/web.yml:2:mail_host: ' + k.GR(NEW), { on: 6, now: ['6@gives'], wait: '@one' }) + t.cmd(X + 12, 618, 1064, './roles/mail/templates/mail.env.j2:1:MAIL_HOST=' + FB, { on: 6, now: ['6@uses'], wait: '@one' }) + t.txt(1158, 589, 'gives', { on: 6, wait: '@gives' }, { a: 'end', s: 'font-size:23px;font-weight:650;fill:#8FDDAE' }) + t.txt(1158, 625, 'uses', { on: 6, wait: '@uses' }, { a: 'end', s: 'font-size:23px;font-weight:650;fill:#C9D6EE' });
    return { s: s, dy: 0, go: k.each(6, function (n, mv) { var u = L(1, '@deletes', 0) + 200; if (n === 0) k.fly('n14', false, [[0, [0, 0], 1]]); else if (n === 1 && mv) k.fly('n14', mv, [[0, [0, 0], 1], [u, [0, 0], 1, 'cubic-bezier(.5,0,.8,.6)'], [u + 700, [0, 360], 0]]); else k.fly('n14', false, [[0, [0, 360], 0]]); }) };
  };
})();
