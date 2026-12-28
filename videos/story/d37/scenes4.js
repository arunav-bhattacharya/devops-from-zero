/* Steps 15 to 19: the plan, the run, Vault, the run with Vault, the lint. The output is from a real run (redo/brief/runs/d37/film.log). */
(function () {
  var k = KIT, S = k.S, F = k.fleet, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)', GOOD = '#3F8F5F', BAD = '#B4553F', AMB = '#A87B1E', mo = k.mo;
  var X = 96, W = 680, OLD = 'mail-old.parcelpost.example', NEW = 'mail-new.parcelpost.example', N = ['web1', 'web2', 'web3'];
  var amber = function (x, y, w, a, b, o, o2) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="16"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="12" fill="#FBE7B5" stroke="#A87B1E" stroke-width="2"/>' + text(x + 24, y + 39, a, { s: 'font-weight:650;fill:#5E430A' }), KP(o)) + t.txt(x + 24, y + 73, b, o2 || Object.assign({}, o, { now: [] }), { s: 'fill:#5E430A' }); };

  // step 15: the plan
  S[15] = function () {
    k.dir = 'emails'; k.shell = 'zsh';
    var s = '', y = function (n) { return 180 + n * 33; }, line = function (n, q, o, bad) { return t.cmd(X + 12, y(n), W - 24, q, Object.assign({ now: [] }, o), bad); }, i, P = L(2, '@line', 0);
    s += t.term(X, 112, W, 392, 'The laptop of Grace', { on: 0, now: [] }) + t.typ('c15', X + 12, y(0), W - 24, '$ ansible-playbook site.yml --check --diff', { on: 1, now: ['1@options'], wait: 0 }, L(1, '@plan', 0), 42);
    s += line(1, 'TASK [mail : The mail settings are correct] ***', { on: 2, wait: 0 }) + line(2, k.RD('-MAIL_HOST=' + OLD), { on: 2, now: ['2@minus'], wait: P }, 1) + line(3, k.GR('+MAIL_HOST=' + NEW), { on: 2, now: ['2@plus', '4@value'], wait: P });
    s += line(4, ' MAIL_PASSWORD=practice-mail-one', { on: 2, off: '5@password', wait: P }) + line(4, k.YE(' MAIL_PASSWORD=practice-mail-one'), { on: 5, now: ['5@password'], wait: '@password' }) + line(5, ' MAIL_PORT=25', { on: 2, wait: P }) + line(6, ' MAIL_TIMEOUT=5', { on: 2, wait: P }) + line(7, k.YE('changed: [web1]'), { on: 2, now: ['3@each'], wait: P }) + line(8, k.YE('changed: [web2]'), { on: 3, now: ['3@each'], wait: '@each' }) + line(9, k.YE('changed: [web3]'), { on: 3, now: ['3@each'], wait: '@each+250' });
    s += F.racks({ on: 0, now: ['3@servers'] });
    for (i = 0; i < 3; i++) s += k.envCell(i, 'mail.env: mail-old', '', { on: 0, now: ['1@server'] }) + k.mailCell(i, '1 email waits', '', { on: 0 }) + F.badge(i, 'plan: new', { on: 3, wait: L(3, '@each', 0) + i * 200 }, 'changed');
    s += k.duo(X, 530, 330, 'A plan', 'No server changes', { on: 1, off: 4, now: ['1@plan'], wait: '@plan' }, C.BLUE[1]) + k.duo(X, 530, 330, 'On Tuesday', 'This plan was empty', { on: 4, off: 5, now: ['4@tuesday'], wait: '@tuesday' }, BAD) + k.duo(X + 350, 530, 330, 'Now', 'mail-new is in the plan', { on: 4, off: 5, now: ['4@now'], wait: '@now' }, C.OK[1]);
    s += amber(X, 530, W, 'The password of the mail server', 'It stands there in open text', { on: 5, off: 6, now: [], wait: '@password' }, { on: 5, off: 6, wait: '@open' });
    s += k.duo(X, 530, 330, '1. The emails', 'The real run', { on: 6, now: ['6@emails'], wait: '@emails' }, C.OK[1]) + k.duo(X + 350, 530, 330, '2. The password', 'Lock it for Git', { on: 6, now: ['6@password'], wait: '@password' }, AMB);
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 16: the run, and the emails go
  S[16] = function () {
    k.dir = 'emails'; k.shell = 'zsh';
    var s = '', y = function (n) { return 180 + n * 33; }, line = function (n, q, o, bad) { return t.cmd(X + 12, y(n), W - 24, q, Object.assign({ now: [] }, o), bad); }, i, MB = [96, 516, 330, 124];
    s += t.term(X, 112, W, 376, 'The laptop of Grace', { on: 0, now: [] }) + line(0, '$ ansible-playbook site.yml', { on: 1, off: 5, now: ['1@run'], wait: '@run' }) + line(1, 'TASK [mail : The mail settings are correct] ***', { on: 1, off: 3, now: ['1@settings'], wait: '@settings' }) + line(5, 'RUNNING HANDLER [mail : Restart the mail service] ***', { on: 2, off: 3, now: ['2@handler'], wait: '@handler' });
    for (i = 0; i < 3; i++) s += line(2 + i, k.YE('changed: [' + N[i] + ']'), { on: 1, off: 3, now: ['1@change'], wait: L(1, '@change', 0) + i * 160 }) + line(6 + i, k.YE('changed: [' + N[i] + ']'), { on: 2, off: 3, wait: L(2, '@starts', 0) + i * 160 }) + line(2 + i, k.YE(N[i]) + ' : ' + k.GR('ok=4') + ' ' + k.YE('changed=2') + ' unreachable=0 failed=0', { on: 3, off: 5, now: ['3@two'], wait: '@each' });
    s += line(1, 'PLAY RECAP ***', { on: 3, off: 5, wait: '@each' });
    s += line(0, '$ ./inbox.sh', { on: 5, now: ['5@new'], wait: '@new' }) + [['ingrid', 'PP-4821'], ['oscar', 'PP-4822'], ['lena', 'PP-4823']].map(function (q, j) { return line(1 + j, q[0] + '@... Your tracking number is ' + q[1] + '  (' + N[j] + ')', { on: 5, now: ['5@' + q[0]], wait: '@three' }); }).join('');
    s += t.txt(X + 26, 380, 'Three emails, and nobody wrote them again', { on: 6, wait: '@nobody' }, { s: 'font-size:25px;fill:#C9D6EE;font-weight:600' });
    // the servers
    s += F.racks({ on: 0, now: ['4@queues'] });
    for (i = 0; i < 3; i++) s += k.envCell(i, 'mail.env: mail-old', '', { on: 0, off: '1@change' }) + F.cell(i, 0, 'changed', { on: 1, now: ['3@file'], wait: L(1, '@change', 0) + i * 160 }, { text: 'mail-new', icon: 'settings' }) + F.cell(i, 1, 'wait', { on: 1, off: '2@starts', wait: L(1, '@change', 0) + i * 160 }, { text: 'Restart' }) + F.cell(i, 1, 'changed', { on: 2, now: ['3@restart'], wait: L(2, '@starts', 0) + i * 160 }, { text: 'Restarted', icon: 'restart' }) + k.mailCell(i, '1 email waits', '', { on: 0, off: '4@queues' }) + k.mailCell(i, 'No email waits', 'ok', { on: 4, now: ['6@servers'], wait: L(4, '@queues', 0) + i * 160 }) + F.badge(i, 'changed=2', { on: 3, wait: '@two' }, 'changed');
    s += k.box1(MB[0], MB[1], MB[2], MB[3], 'mail-new', '', '', 0, { on: 0, now: ['5@server'] }) + t.txt(MB[0] + 30, 598, '0 emails', { on: 0, off: '4@empty' }, { s: 'font-size:23px;font-weight:650' }) + t.txt(MB[0] + 30, 598, '3 emails', { on: 4, wait: L(4, '@empty', 0) + 700 }, { s: 'font-size:23px;font-weight:700;fill:#1F5B3E' });
    s += [0, 1, 2].map(function (j) { return part('<g id="e16' + j + '">' + k.env(0, 0, 44, GOOD) + '</g>', { on: 4, cls: 'keep', wait: L(4, '@queues', 0) }); }).join('');
    s += k.duo(446, 530, 330, 'Two changes', 'The file and the restart', { on: 3, off: 6, now: ['3@two'], wait: '@two' }, AMB) + k.duo(446, 530, 330, 'Waited since Tuesday', 'On the three servers', { on: 6, now: ['6@waited'], wait: '@waited' }, C.BLUE[1]) + t.txt(446, 566, 'The handler: the service', { on: 2, off: 3, wait: '@handler' }, B) + t.txt(446, 598, 'reads its file at the start', { on: 2, off: 3, wait: '@reads' }, { c: 'k' });
    return { s: s, dy: 0, go: k.each(6, function (n, mv) { [0, 1, 2].forEach(function (j) { var A = [F.X + 44, F.at(j, 2)[1]], Z = [276 + j * 50, 592], u = L(4, '@queues', 0) + 150 + j * 220; if (n === 4 && mv) k.fly('e16' + j, mv, [[0, A, 0], [u - 220, A, 0], [u - 80, A, 1], [u, A, 1, E], [u + 900, Z, 1]]); else k.fly('e16' + j, false, [[0, Z, n >= 4 ? 1 : 0]]); }); }) };
  };

  // step 17: the password, and Vault
  var HEX = ['39303137313064323435613362333362...', '38393866393535303063376638623536...'];
  S[17] = function () {
    k.dir = 'emails'; k.shell = 'zsh';
    var s = '', WW = 640, RX = 764, RW = 420, y = function (n) { return 414 + n * 30.5; }, e = function (n) { return 184 + n * 30; }, i, line = function (n, q, o, bad) { return t.cmd(X + 12, y(n), WW - 24, q, Object.assign({ now: [] }, o), bad); };
    s += t.ide(X, 112, WW, 232, 'group_vars/web.yml', { on: 0, now: ['1@file'] }, 'in Git') + t.src(X + 12, e(0), WW - 24, 2, k.yam('mail_host', NEW), { on: 0 });
    s += t.src(X + 12, e(1), WW - 24, 3, k.yam('mail_password', 'practice-mail-one'), { on: 0, off: '3@new', now: ['1@password', '2@read'] }) + t.src(X + 12, e(1), WW - 24, 3, k.yam('mail_password', '················'), { on: 3, off: '6@result', now: ['3@new'], wait: '@new' });
    s += t.src(X + 12, e(1), WW - 24, 3, D.k('mail_password') + ': ' + D.f('!vault') + ' |', { on: 6, now: ['6@result', '7@name'], wait: '@result' }) + ['$ANSIBLE_VAULT;1.1;AES256'].concat(HEX).map(function (q, j) { return t.src(X + 12, e(2 + j), WW - 24, 4 + j, '          ' + (j ? D.c(q) : D.n(q)), { on: 6, now: ['6@result'], wait: '@result' }); }).join('');
    // who can read it: people and old versions
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="106" width="' + (RW + 12) + '" height="244" rx="18"/><rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="232" rx="14"/>' + k.known('git', RX + 40, 150, 44) + text(RX + 76, 158, 'The repository', B), KP({ on: 1, off: 4, now: ['1@git', '2@repository'], wait: '@git' }));
    ['cu3', 'cu15', 'cu22'].forEach(function (q, j) { s += t.who(q, RX + 84 + j * 126, 278, .96, { on: 2, off: 4, now: ['2@person'], wait: L(2, '@person', 0) + j * 160 }, {}, 0); });
    s += part(text(RX + RW / 2, 328, 'Each one can read the password', { a: 'middle', s: 'font-size:21px;font-weight:650;fill:#8E3A26' }), KP({ on: 2, off: 4, now: [], wait: '@read#2' }));
    s += t.txt(X, 382, 'The old versions in Git', { on: 2, off: 4, wait: '@keeps' }, B) + part('<path class="own" d="M216,440 H1064" stroke="#9FB2D3" stroke-width="4"/>', KP({ on: 2, off: 4, now: [], wait: '@keeps' }));
    ['Monday', 'Tuesday', 'Today'].forEach(function (q, j) { var x = X + j * 370; s += part('<rect class="hl" x="' + (x - 6) + '" y="404" width="360" height="136" rx="17"/><rect class="sheet" x="' + x + '" y="410" width="348" height="124" rx="13"/>' + k.known('commit', x + 32, 442, 38) + text(x + 60, 450, q, B) + k.sticky(x + 18, 474, 312, 44, 'practice-mail-one', 'bad', 22), KP({ on: 2, off: 4, now: ['2@versions'], wait: L(2, '@keeps', 0) + j * 200 })); });
    s += k.duo(X, 550, 532, '1. A new password', 'The old one stays in Git', { on: 3, off: 4, now: ['3@new'], wait: '@new' }, C.OK[1]) + k.duo(652, 550, 532, '2. Lock it with Ansible Vault', 'Then it goes into Git', { on: 3, off: 4, now: ['3@locks'], wait: '@locks' }, '#7A5FB4');
    // what Vault is
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="106" width="' + (RW + 12) + '" height="244" rx="18"/><rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="232" rx="14"/>' + k.sticky(RX + 24, 136, RW - 48, 48, 'a secret value', '', 22), KP({ on: 4, now: ['4@vault'], wait: 0 })) + part(k.lockPic(RX + 92, 252, 64) + text(RX + 144, 242, 'Ansible Vault', B) + text(RX + 144, 272, 'needs its own password', { c: 'k', s: 'font-size:21px' }), KP({ on: 4, now: [], wait: '@vault' })) + t.ar('M' + (RX + 46) + ',188 V288', [RX + 46, 296], { on: 4, wait: '@turns' }, '#7A5FB4', { a: 90, w: 3.4, k: 1.1 }) + part(k.sticky(RX + 24, 300, RW - 48, 36, '3930313731306432...', 'lose', 22), KP({ on: 4, now: [], wait: '@text' }));
    s += t.txt(X, 420, 'Vault: a text that nobody can read', { on: 4, off: 5, wait: '@text' }, { s: 'font-size:27px;font-weight:650' }) + t.txt(X, 456, 'without the password of the Vault', { on: 4, off: 5, wait: '@without' }, { s: 'font-size:24px;fill:#4A5670' });
    // the command
    s += t.term(X, 356, WW, 290, 'The laptop of Grace', { on: 5, now: [], wait: 260 }) + t.typ('c17', X + 12, y(0), WW - 24, '$ ansible-vault encrypt_string --prompt', { on: 5, now: ['5@command'], wait: 260 }, 320, 42);
    s += line(1, 'Variable name (enter for no name): mail_password', { on: 5, now: ['5@name'], wait: '@name' }) + line(2, 'String to encrypt (hidden):', { on: 5, now: ['5@secret'], wait: '@secret' }) + line(3, k.GR('Encryption successful'), { on: 6, wait: 0 }) + line(4, 'mail_password: !vault |', { on: 6, now: ['6@result'], wait: 0 }) + line(5, '          $ANSIBLE_VAULT;1.1;AES256', { on: 6, now: ['6@result'], wait: 0 }) + HEX.map(function (q, j) { return line(6 + j, '          ' + k.GY(q), { on: 6, now: ['6@result'], wait: 0 }); }).join('');
    s += k.duo(RX, 362, RW, 'Hidden', 'The secret is not on the screen', { on: 5, now: ['5@secret#2'], wait: '@secret#2' }, C.OK[1]) + k.duo(RX, 470, RW, 'This text can go into Git', 'Nobody can read the value', { on: 6, now: ['6@git'], wait: '@text' }, C.OK[1]) + t.txt(RX, 606, 'The name is still open:', { on: 7, wait: '@name' }, B) + t.txt(RX, 638, 'grep finds mail_password', { on: 7, wait: '@search' }, { c: 'k' });
    return k.typed({ s: s, dy: 0 }, 7);
  };

  // step 18: the key on the laptop, the open value on the server
  S[18] = function () {
    k.dir = 'emails'; k.shell = 'zsh';
    var s = '', i, y = function (n) { return 507 + n * 29; }, line = function (n, q, o, bad) { return t.cmd(X + 12, y(n), W - 24, q, Object.assign({ now: [] }, o), bad); }, e = function (n) { return 285 + n * 26; };
    s += k.duoI('key', X, 112, 330, '.vault_pass', 'Only on her laptop', { on: 0, now: ['1@password', '2@opens'] }, {}, { on: 1, wait: '@laptop' }) + k.duoI('git', X + 350, 112, 330, '.gitignore', 'Git ignores this file', { on: 1, now: ['1@git'], wait: '@git' }, {}, { on: 1, wait: '@ignores' });
    // locked, key, open
    s += part('<rect class="hl" x="90" y="220" width="692" height="214" rx="18"/><rect class="sheet" x="96" y="226" width="680" height="202" rx="14"/>' + text(120, 264, 'In Git', { c: 'k' }) + k.lockPic(166, 342, 74) + mo(120, 408, '!vault', 22), KP({ on: 1, off: 4, now: ['2@locked'], wait: '@git' }));
    s += part(k.known('key', 420, 336, 72) + text(420, 400, 'the run', { a: 'middle', c: 'k' }), KP({ on: 2, off: 4, now: [], wait: '@run' })) + t.ar('M232,336 H362', [374, 336], { on: 2, off: 4, wait: '@opens' }, '#7A5FB4', { w: 4, k: 1.3 }) + t.ar('M468,336 H574', [586, 336], { on: 2, off: 4, wait: '@writes' }, '#7A5FB4', { w: 4, k: 1.3 }) + part(k.lockPic(662, 342, 74, 1, '#A87B1E') + text(662, 264, 'On the server', { a: 'middle', c: 'k' }) + mo(662, 408, 'mail.env', 22, 0, 'middle'), KP({ on: 2, off: 4, now: [], wait: '@writes' }));
    s += F.racks({ on: 0, now: ['2@server', '5@server'] });
    for (i = 0; i < 3; i++) s += k.envCell(i, 'mail.env: mail-new', '', { on: 0, now: ['2@file'] }) + F.cell(i, 2, 'changed', { on: 2, off: '5@server', wait: L(2, '@server', 0) + i * 160 }, { wide: 1, text: 'The new password', icon: 'key' }) + F.cell(i, 2, 'plan', { on: 5, now: ['5@open'], wait: '@server' }, { wide: 1, text: 'Password: open text', icon: 'key' });
    // the screen: the old one is open, then only the word changed
    s += t.term(X, 446, W, 200, 'The laptop of Grace', { on: 3, now: [], wait: 0 }) + line(0, '$ ansible-playbook site.yml --check --diff', { on: 3, off: 4, now: ['3@version'], wait: '@version' }) + line(1, k.RD('-MAIL_PASSWORD=practice-mail-one'), { on: 3, off: 4, now: ['3@old'], wait: '@hides' }, 1) + line(2, k.GR('+MAIL_PASSWORD=$REDACTED$'), { on: 3, off: 4, now: ['3@new'], wait: '@hides' });
    s += t.ide(X, 218, W, 218, 'roles/mail/tasks/main.yml', { on: 4, off: 5, now: ['4@task'], wait: 0 }) + k.TASK.map(function (q, j) { return t.src(X + 12, e(j), W - 24, j + 1, q, { on: 4, off: 5, wait: 0 }); }).join('') + t.src(X + 12, e(5), W - 24, 6, '  ' + D.k('diff') + ': ' + D.n('false'), { on: 4, off: 5, now: ['4@diff'], wait: '@diff' });
    s += line(0, '$ ansible-playbook site.yml --diff', { on: 4, now: [], wait: '@now' }) + line(1, 'TASK [mail : The mail settings are correct] ***', { on: 4, wait: '@screen' }) + line(2, k.YE('changed: [web1]'), { on: 4, now: ['4@changed'], wait: '@changed' }) + line(3, k.YE('changed: [web2]'), { on: 4, now: ['4@changed'], wait: '@changed' }) + line(4, k.YE('changed: [web3]'), { on: 4, now: ['4@changed'], wait: '@changed' });
    s += k.duoI('lock', X, 226, W, 'In Git: locked', 'Vault protects the value here', { on: 5, now: ['5@vault'], wait: '@vault' }, {}, { on: 5, wait: '@protects' }) + amber(X, 336, W, 'On the server: open text', 'So the file needs its own protection', { on: 5, now: ['5@server'], wait: '@server' }, { on: 5, wait: '@open' });
    return { s: s, dy: 0 };
  };

  // step 19: the lint
  S[19] = function () {
    k.dir = 'emails'; k.shell = 'zsh';
    var s = '', TW = 756, RX = 872, RW = 312, y = function (n) { return 286 + n * 31; }, e = function (n) { return 468 + n * 26; }, i, line = function (n, q, o, bad) { return t.cmd(X + 12, y(n), TW - 24, q, Object.assign({ now: [] }, o), bad); };
    // the server and its users
    s += k.box1(RX, 112, RW, 150, 'web1', '', '', 0, { on: 0, off: 7, now: [] }) + part(k.known('settings', RX + 46, 200, 38) + text(RX + 74, 194, 'mail.env', B) + text(RX + 74, 224, 'the password', { c: 'k', s: 'font-size:21px' }), KP({ on: 0, off: 7, now: ['1@file'] })) + part(k.lockPic(RX + 268, 206, 42, 1, '#A87B1E'), KP({ on: 1, off: '5@root', now: [], wait: '@file' })) + part(k.lockPic(RX + 268, 206, 42, 0, GOOD), KP({ on: 5, off: 7, now: [], wait: '@root' }));
    ['cu4', 'cu9'].forEach(function (q, j) { var x = RX + 78 + j * 156; s += t.who(q, x, 372, 1.1, { on: 1, off: 7, now: ['1@who', '4@user'], wait: L(1, '@who', 0) + j * 160 }, {}, 0) + t.txt(x, 410, 'User', { on: 1, off: 7, wait: L(1, '@who', 0) + j * 160 }, { a: 'middle', s: 'font-weight:600' }) + t.no(x + 44, 332, { on: 5, off: 7, wait: '@only' }); });
    s += t.txt(RX, 458, 'Who can read it?', { on: 1, off: 4, wait: '@read' }, B) + t.txt(RX, 458, 'Each user can read', { on: 4, off: 5, wait: '@each' }, { s: 'font-weight:650;fill:#8E3A26' }) + t.txt(RX, 490, 'the password', { on: 4, off: 5, wait: '@password' }, { s: 'font-weight:650;fill:#8E3A26' }) + t.txt(RX, 458, 'Only root can read it', { on: 5, off: 7, wait: '@root' }, { s: 'font-weight:650;fill:#1F5B3E' });
    // what it is
    s += k.duoI('find', X, 112, TW, 'Lint: a program that reads your files', 'It looks for known mistakes, and needs no server', { on: 2, now: ['2@lint'], wait: '@lint' }, {}, { on: 2, wait: '@looks' });
    ['tasks/main.yml', 'vars/main.yml', 'site.yml'].forEach(function (q, j) { var x = X + j * 256; s += part('<rect class="sheet" x="' + x + '" y="236" width="244" height="250" rx="14"/>' + k.fileSign(x + 122, 338, 112) + mo(x + 122, 452, q, 21, 0, 'middle'), KP({ on: 2, off: 3, now: [], wait: L(2, '@files', 0) + j * 130 })); });
    s += part('<g id="ln19">' + k.lens(0, 0, 1.3) + '</g>', { on: 2, off: 3, cls: 'keep', wait: '@looks' });
    s += t.term(X, 222, TW, 162, 'The laptop of Grace', { on: 3, now: [], wait: 0 }) + line(0, '$ ansible-lint', { on: 3, now: ['3@starts'], wait: '@starts' }) + line(1, k.RD('risky-file-permissions: File permissions unset or incorrect.'), { on: 3, now: ['3@problem', '3@permissions'], wait: '@finds' }, 1) + line(2, 'roles/mail/tasks/main.yml:1', { on: 3, now: ['4@task'], wait: '@finds' });
    s += t.ide(X, 396, TW, 250, 'roles/mail/tasks/main.yml', { on: 4, off: 7, now: ['4@task'], wait: 0 }) + k.TASK.slice(0, 4).map(function (q, j) { return t.src(X + 12, e(j), TW - 24, j + 1, q, { on: 4, off: 7, wait: 0 }); }).join('') + t.src(X + 12, e(4), TW - 24, 5, '    ' + D.k('mode') + ': ' + D.s('"0600"'), { on: 5, off: 7, now: ['5@mode'], wait: '@mode' });
    [k.yam('notify', 'Restart the mail service'), D.k('diff') + ': ' + D.n('false')].forEach(function (q, j) { s += t.src(X + 12, e(4 + j), TW - 24, 5 + j, '  ' + q, { on: 4, off: '5@mode', wait: 0 }) + t.src(X + 12, e(5 + j), TW - 24, 6 + j, '  ' + q, { on: 5, off: 7, wait: '@mode' }); });
    s += t.who('Grace', 160, 210, 1.25, { on: 0, off: 2, now: ['1@grace'] }) + k.duo(254, 138, 500, 'Who can read this file?', 'Nobody thought about it', { on: 1, off: 2, now: ['1@who'], wait: '@who' }, C.BLUE[1], {}, { on: 1, off: 2, wait: '@think' }) + k.duo(X, 404, TW, 'One problem: no file permissions', 'The lint names the file and the line', { on: 3, off: 4, now: ['3@one'], wait: '@one' }, BAD);
    // the pull request
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="544" width="' + (RW + 12) + '" height="102" rx="15"/><rect class="sheet" x="' + RX + '" y="550" width="' + RW + '" height="90" rx="11"/>' + k.known('pull-request', RX + 40, 595, 46) + text(RX + 76, 588, 'Pull request', B) + text(RX + 76, 619, 'ansible-lint', { c: 'k' }), KP({ on: 6, now: ['6@pipeline'], wait: '@pipeline' })) + t.ok(RX + RW - 30, 595, { on: 6, wait: '@check' });
    // what it does not find
    s += part(k.door(RX + 34, 128, 1.0), KP({ on: 7, now: [], wait: 0 })) + part(k.sticky(RX + 54, 226, 210, 84, 'mail-new', 'blue', 30), KP({ on: 7, now: [], wait: 0 })) + part(k.sticky(RX + 54, 198, 210, 84, 'mail-old', 'bad', 30), KP({ on: 7, now: [], wait: 0 })) + part('<g id="ld19">' + k.lens(0, 0, 1.5) + '</g>', { on: 7, cls: 'keep', wait: 0 });
    s += k.duo(X, 420, TW, 'The lint says nothing about the two values', 'Two files, one name: this is allowed', { on: 7, now: ['7@lint'], wait: '@not' }, BAD, {}, { on: 7, wait: '@values' }) + k.duoI('shell', X, 540, 368, 'The search', 'grep -rn', { on: 7, now: ['7@search'], wait: '@search' }) + k.duoI('shell', X + 388, 540, 368, 'The plan', '--check --diff', { on: 7, now: ['7@plan'], wait: '@plan' });
    return { s: s, dy: 0, go: k.each(7, function (n, mv) { var A = [X + 122, 334], Z = [X + 634, 334], u; if (n === 2 && mv) { u = L(2, '@looks', 0); k.fly('ln19', mv, [[0, A, 1], [u, A, 1, E], [u + 2200, Z, 1]]); } else k.fly('ln19', false, [[0, Z, 1]]);
      var P = [RX + 70, 250], R = [RX + 236, 380]; if (n === 7 && mv) { u = L(7, '@not', 0); k.fly('ld19', mv, [[0, P, 1], [u, P, 1, E], [u + 1500, R, 1]]); } else k.fly('ld19', false, [[0, R, 1]]); }) };
  };
})();
