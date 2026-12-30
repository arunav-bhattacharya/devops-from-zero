/* Steps 17 to 23: the second run, drift, a task that goes away, one run in one picture, when to use it, dos and don'ts, the payments again. Output: redo/brief/runs/d36/film.log and absent.log. */
(function () {
  var k = KIT, S = k.S, F = k.fleet, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)', GOOD = '#3F8F5F', BAD = '#B4553F', AMB = '#A87B1E', N4 = ['', '', '', ''], each = k.each, mono = k.monoText, GR = k.GR, YE = k.YE, KEY = k.yam;
  var RD = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; }, X = 96, W = 680;
  var line = function (y, q, o, bad) { return t.cmd(X + 12, y, W - 24, q, Object.assign({ now: [] }, o), bad); };
  var D1 = function (y, a, b, o, c, o2) { return k.duo(X, y, W, a, b, o, c, {}, o2); };

  // step 17: the same playbook again
  S[17] = function () {
    k.dir = 'parcelpost'; k.shell = 'zsh';
    var s = '', y = function (i) { return 188 + i * 36; }, i, j;
    s += t.term(X, 112, W, 262, 'The laptop of Grace', { on: 0, now: [] }) + t.cmd(X + 12, y(0), W - 24, '$ ', { on: 0, off: '1@same', now: [] }) + line(y(0), '$ ansible-playbook payments.yml', { on: 1, now: ['1@playbook'], wait: '@same' });
    s += line(y(1), 'PLAY RECAP ***', { on: 2, wait: '@changed' }) + [1, 2, 3].map(function (n) { return line(y(1 + n), 'web' + n + ' : ' + GR('ok=5') + ' ' + GR('changed=0') + ' unreachable=0 failed=0', { on: 2, now: ['2@zero'], wait: L(2, '@zero', 0) + (n - 1) * 160 }); }).join('');
    s += F.racks({ on: 0, now: ['3@looked'] });
    for (i = 0; i < 3; i++) { for (j = 0; j < 4; j++) s += F.cell(i, j, '', { on: 0, off: '2@task+' + (j * 200) }) + F.cell(i, j, 'ok', { on: 2, now: ['3@everything'], wait: L(2, '@task', 0) + j * 200 }); s += F.badge(i, 'changed=0', { on: 2, wait: '@zero' }, 'ok'); }
    s += D1(396, 'One more time', 'What happens now?', { on: 1, off: 2, now: [], wait: '@time' }, C.BLUE[1]) + D1(396, 'Nothing to repair', 'No change, so no restart', { on: 3, off: 4, now: ['3@nothing'], wait: '@found' }, C.OK[1]);
    s += part('<rect class="hl" x="90" y="390" width="692" height="136" rx="18"/><rect class="sheet" x="96" y="396" width="680" height="124" rx="14"/><text x="436" y="458" text-anchor="middle" style="font-size:52px;font-weight:700;fill:#1F3A78">idempotent</text>', KP({ on: 4, now: ['4@idempotent'], wait: '@idempotent' })) + t.txt(436, 500, 'The second run changes nothing', { on: 4, wait: '@second' }, { a: 'middle' });
    var card = function (x, a, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="536" width="342" height="106" rx="17"/><rect class="sheet" x="' + x + '" y="542" width="330" height="94" rx="13"/>' + text(x + 312, 597, a, { a: 'end', s: 'font-size:23px;font-weight:650' }), KP(o)); };
    s += card(96, 'Lost connection', { on: 5, off: 6, now: ['5@connection'], wait: '@lost' }) + part(k.known('laptop', 124, 589, 32) + k.known('node', 220, 589, 32), KP({ on: 5, off: 6, now: [], wait: '@lost' })) + part('<path class="own" d="M142,589 h18 M202,589 h-14" fill="none" stroke="#B4553F" stroke-width="6" stroke-linecap="round"/><path class="own" d="M171,577 l6,8 -8,6 7,9" fill="none" stroke="#B4553F" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 5, off: '5@connection+500', now: [], wait: '@lost' })) + part('<path class="own" d="M142,589 h60" fill="none" stroke="#3F8F5F" stroke-width="6" stroke-linecap="round"/>', KP({ on: 5, off: 6, now: [], wait: '@connection+500' }));
    s += card(446, 'New server', { on: 5, off: 6, now: ['5@server'], wait: '@new' }) + part('<g transform="translate(460 558)">' + k.rack(150, 62, '') + '</g>', KP({ on: 5, off: 6, now: [], wait: '@new' }));
    s += D1(542, 'Twelve steps by hand', 'First find where she stopped', { on: 6, now: ['6@twelve'], wait: '@twelve' }, BAD, { on: 6, wait: '@where' });
    return { s: s, dy: 0 };
  };

  // step 18: somebody changes a server by hand
  S[18] = function () {
    k.dir = 'parcelpost';
    var s = '', y = function (i) { return 188 + i * 36; }, i, P2 = '<tspan fill="#5FD787" font-weight="700">ubuntu@web2</tspan>:<tspan fill="#6FA8FF" font-weight="700">~</tspan>$ ', Z = function (q) { return D.p(q); }, set = function (q, st, o) { return F.cell(q, 1, st, o, { text: st === 'wrong' ? 'Limit 50 s' : 'Limit 5 s' }); };
    // the terminal of the colleague, on web2, and the file
    k.shell = 'bash'; s += t.term(X, 112, W, 140, 'A colleague on web2', { on: 0, off: 4, now: [] }) + line(y(0), P2, { on: 0, off: '1@changes' }) + line(y(0), P2 + k.LINES['$ sudo sed -i s/5/50/ \\'], { on: 1, off: 4, now: ['1@changes'], wait: '@changes' }) + line(y(1), k.LINES['    /etc/parcelpost/payments.conf'], { on: 1, off: 4, now: ['1@changes'], wait: '@changes' });
    s += t.ide(X, 268, W, 194, 'payments.conf', { on: 0, off: 4, now: [] }, 'on web2') + t.src(X + 12, 346, W - 24, 1, '[bank]', { on: 0, off: 4, now: [] }) + t.src(X + 12, 383, W - 24, 2, D.k('url') + ' = https://pay.bank.example/pay', { on: 0, off: 4, now: [] }) + t.src(X + 12, 420, W - 24, 3, D.k('timeout_seconds') + ' = ' + D.n('5'), { on: 0, off: '2@fifty', now: ['2@limit'] }) + t.src(X + 12, 420, W - 24, 3, D.k('timeout_seconds') + ' = ' + D.n('50'), { on: 2, off: 4, now: ['2@fifty'], wait: '@fifty' }, 'bad');
    // the terminal of Grace
    k.shell = 'zsh'; s += t.term(X, 112, W, 350, 'The laptop of Grace', { on: 4, now: [], wait: 0 }) + line(y(0), '$ ansible-playbook payments.yml --diff', { on: 4, now: ['4@runs'], wait: '@runs' });
    s += line(y(1), 'TASK [The setting is correct] ***', { on: 5, wait: 0 }) + line(y(2), GR('ok: [web3]'), { on: 5, wait: 0 }) + line(y(3), GR('ok: [web1]'), { on: 5, wait: 100 }) + line(y(4), RD('-timeout_seconds = 50'), { on: 5, now: ['5@fifty'], wait: '@fifty' }, 1) + line(y(5), GR('+timeout_seconds = 5'), { on: 5, now: ['5@five'], wait: '@five' }) + line(y(6), YE('changed: [web2]'), { on: 5, now: ['5@changed'], wait: '@five+300' });
    s += F.racks({ on: 0, now: ['3@other'] }) + [0, 1, 2].map(function (q) { return F.four(q, ['', null, '', ''], { on: 0 }); }).join('') + set(0, '', { on: 0, off: '5@changed' }) + set(0, 'ok', { on: 5, wait: '@changed' }) + set(2, '', { on: 0, off: '5@changed' }) + set(2, 'ok', { on: 5, wait: '@changed' }) + set(1, '', { on: 0, off: '2@fifty', now: ['1@setting'] }) + set(1, 'wrong', { on: 2, off: '5@back', now: ['2@fifty', '3@different'], wait: '@fifty' }) + set(1, 'changed', { on: 5, now: ['5@back'], wait: '@back' });
    s += F.badge(1, 'drift', { on: 3, off: '5@changed', wait: '@drift' }, 'bad') + F.badge(0, 'ok', { on: 5, wait: '@changed' }) + F.badge(2, 'ok', { on: 5, wait: '@changed' }) + F.badge(1, 'changed', { on: 5, wait: '@changed' });
    s += t.who('cu23', 150, 556, .92, { on: 0, off: 3, now: ['1@colleague'] }, { pose: 'stand' }, 'Colleague') + t.txt(226, 548, 'A setting, directly on web2', { on: 1, off: 3, wait: '@setting' }, B) + t.txt(226, 584, 'Nobody tells Grace', { on: 2, off: 3, wait: '@nobody' }, { s: 'font-weight:650;fill:#8E4636' });
    s += D1(490, 'Drift', 'A silent difference between servers', { on: 3, off: 5, now: ['3@drift'], wait: '@drift' }, BAD) + D1(490, 'The setting is right again', '50 goes out, 5 comes back', { on: 5, off: 6, now: [], wait: '@back' }, C.OK[1]);
    s += part('<rect class="hl" x="90" y="484" width="692" height="128" rx="18"/><rect class="sheet" x="96" y="490" width="680" height="116" rx="14"/><path class="own" d="M130,526 H742" stroke="#8DA3C4" stroke-width="4" stroke-linecap="round"/>', KP({ on: 6, now: ['6@found'], wait: 0 })) + part('<circle class="own" cx="210" cy="526" r="13" fill="#B4553F" stroke="#fff" stroke-width="3"/>' + '', KP({ on: 6, now: [], wait: '@day' })) + t.txt(216, 580, 'The change: not seen', { on: 6, off: 7, wait: '@day' }, { a: 'middle', s: 'font-size:22px;font-weight:600' }) + part('<circle class="own" cx="630" cy="526" r="13" fill="#3F8F5F" stroke="#fff" stroke-width="3"/>', KP({ on: 6, now: [], wait: '@found' })) + t.txt(630, 580, 'The next run: found', { on: 6, off: 7, wait: '@found' }, { a: 'middle', s: 'font-size:22px;font-weight:600' });
    s += [1, 2, 3, 4, 5].map(function (n) { return part('<g class="own"><path d="M' + (156 + n * 88) + ',512 v28" stroke="#3F8F5F" stroke-width="5" stroke-linecap="round"/></g>', KP({ on: 7, now: [], wait: L(7, '@timer', 0) + n * 120 })); }).join('') + part(k.known('schedule', 330, 573, 42) + text(362, 581, 'A timer: one run each night', { s: 'font-size:22px;font-weight:650' }), KP({ on: 7, now: [], wait: '@timer' }));
    return { s: s, dy: 6 };
  };

  // step 19: a task goes out, and the file stays; then the state "absent"
  S[19] = function () {
    k.dir = 'parcelpost'; k.shell = 'zsh';
    var s = '', y = function (i) { return 184 + i * 33; }, i, src = function (i, n, q, o, kind) { return t.src(X + 12, y(i), W - 24, n, q, Object.assign({ now: [] }, o), kind); }, CE = '- ' + KEY('name', 'The certificate of the bank is there'), SV = '- ' + KEY('name', 'The service runs');
    s += t.ide(X, 112, W, 360, 'payments.yml', { on: 0, now: ['1@playbook'] }, 'the names') + src(0, 4, KEY('tasks'), { on: 0 }) + src(1, 5, '- ' + KEY('name', 'The package is installed'), { on: 0 }) + src(2, 10, '- ' + KEY('name', 'The setting is correct'), { on: 0 });
    s += src(3, 17, CE, { on: 0, off: '2@takes', now: ['1@certificate'] }) + src(3, 17, CE, { on: 2, off: '4@back', now: ['2@task'], wait: '@takes' }, 'del') + src(3, 17, CE, { on: 4, now: ['4@task'], wait: '@back' });
    s += src(4, 24, SV, { on: 0, off: '6@state' }) + src(8, 29, SV, { on: 6, wait: '@state' });
    ['- ' + KEY('name', 'The old certificate is gone'), '  ' + D.k('ansible.builtin.file') + ':', '    ' + KEY('path', '/etc/parcelpost/old-bank-ca.crt'), '    ' + KEY('state', 'absent')].forEach(function (q, j) { s += src(4 + j, 24 + j, q, { on: 6, now: j === 3 ? ['6@absent'] : [], wait: '@state' }, 'add'); });
    // the run, as one strip
    s += t.chip(X, 612, 450, '$ ansible-playbook payments.yml', { on: 2, off: 3, now: [], wait: '@runs' }) + t.txt(570, 620, 'ok, changed=0', { on: 2, off: 3, wait: '@file' }, { s: 'font-size:23px;font-weight:650;fill:#2B6B49' }) + t.chip(X, 612, 450, '$ ansible-playbook payments.yml', { on: 7, now: [], wait: 0 }) + t.txt(570, 620, 'changed=1', { on: 7, wait: '@old' }, { s: 'font-size:23px;font-weight:650;fill:#8A6212' });
    s += F.racks({ on: 0, now: [] });
    for (i = 0; i < 3; i++) { var W2 = { wide: 1, text: 'bank-ca.crt', icon: 'certificate' }, O2 = { wide: 1, text: 'old-bank-ca.crt', icon: 'document' };
      s += F.cell(i, 0, '', { on: 0, now: ['2@still', '3@nothing'] }, W2) + F.badge(i, 'still there', { on: 2, off: 4, wait: '@still' }, 'changed');
      s += F.cell(i, 2, '', { on: 5, off: '7@gone', now: ['5@old', '6@file'], wait: '@old' }, O2) + F.cell(i, 2, 'wait', { on: 7, now: [], wait: '@gone' }, { wide: 1, text: 'old-bank-ca.crt: gone' }) + F.badge(i, 'changed', { on: 7, wait: '@old' }); }
    s += D1(490, 'What if the task goes away?', 'Does the file go too?', { on: 1, off: 2, now: [], wait: '@happens' }, C.BLUE[1]) + D1(490, 'The task is out', 'The file is still on all three', { on: 2, off: 3, now: ['2@still'], wait: '@takes' }, AMB, { on: 2, off: 3, wait: '@still' }) + D1(490, 'You deleted only a task', 'Nothing is removed from a server', { on: 3, off: 4, now: ['3@removes'], wait: '@deletes' }, BAD, { on: 3, off: 4, wait: '@removes' }) + D1(490, 'Ansible looks only at its list', 'The things that the playbook names', { on: 4, off: 5, now: ['4@ansible'], wait: 300 }, C.BLUE[1], { on: 4, off: 5, wait: '@things' });
    s += D1(490, 'The certificate of the old bank', 'Nobody needs it', { on: 5, off: 6, now: ['5@certificate'], wait: '@certificate' }, C.GREY[1], { on: 5, off: 6, wait: '@nobody' }) + D1(490, 'state: absent', 'The file must not be there', { on: 6, off: 7, now: ['6@absent'], wait: '@absent' }, C.OK[1], { on: 6, off: 7, wait: '@must' }) + D1(490, 'The old file is gone', 'From all three servers', { on: 7, now: ['7@gone'], wait: '@gone' }, C.OK[1]);
    return { s: s, dy: 0 };
  };

  // step 20: one run in one picture
  S[20] = function () {
    var s = '', i, W0 = { y: 200 }, files = [['inventory.ini', '@inventory', 'Which servers', 'source'], ['payments.yml', '@playbook', 'Which states', 'source'], ['bank-ca.crt', '@files', 'What they get', 'certificate']];
    s += F.laptop({ on: 0, now: ['2@laptop'] }, { y: 116 });
    files.forEach(function (q, j) { var y = 386 + j * 64; s += k.file(118, y, q[0], { on: 2, now: j ? [] : ['3@list'], wait: q[1] }, { w: 236, icon: q[3] }).s + t.txt(372, y + 34, q[2], { on: 2, wait: q[1] }, { c: 'k', s: 'font-size:23px' }); });
    s += F.racks({ on: 0, now: ['3@server', '6@servers'] }) + F.group('web', { on: 3, wait: '@list' }, { tab: 0 });
    for (i = 0; i < 3; i++) { var yy = F.Y[i] + 82; s += part(F.ssh(i, { on: 0 }, { y: 200, word: 0 }).replace(/<g class="part[^>]*>/, '<g>'), KP({ on: 3, off: 6, now: [], wait: L(3, '@opens', 0) + i * 200 })) + part('<rect class="hl" x="650" y="' + (yy - 25) + '" width="108" height="50" rx="14"/><rect class="sheet" x="655" y="' + (yy - 20) + '" width="98" height="40" rx="10"/>' + text(704, yy + 8, 'SSH', { a: 'middle', s: 'font-size:22px;font-weight:650' }), KP({ on: 3, off: '4@module', now: ['3@ssh'], wait: L(3, '@ssh', 0) + i * 160 })) + part('<rect class="hl" x="634" y="' + (yy - 41) + '" width="140" height="84" rx="17"/>' + k.machine(640, yy - 36, 'copy', .592), KP({ on: 4, off: 6, now: ['4@module'], wait: L(4, '@module', 0) + i * 160 }));
      s += F.four(i, ['', '', null, null], { on: 0 }) + (i < 2 ? F.cell(i, 3, '', { on: 0 }) + F.cell(i, 2, '', { on: 0, off: '4@compares' }) + F.cell(i, 2, 'ok', { on: 4, wait: '@compares' }) : F.cell(2, 2, 'miss', { on: 0, off: '4@repairs' }) + F.cell(2, 2, 'changed', { on: 4, now: ['4@repairs'], wait: '@repairs' }) + F.cell(2, 3, '', { on: 0, off: '5@handler' }) + F.cell(2, 3, 'changed', { on: 5, now: ['5@handler'], wait: '@handler' }, { text: 'Restarted', icon: 'restart' })); 
      s += F.badge(i, i < 2 ? 'ok' : 'changed', { on: 5, wait: i < 2 ? '@ok' : '@changed' }); }
    s += part(k.known('bell', 704, 616, 46), KP({ on: 5, off: 6, now: [], wait: '@handler' })) + [0, 1, 2].map(function (q) { return k.dot('m19' + q, q === 2 ? AMB : GOOD); }).join('');
    s += t.tag('After the run, nothing of Ansible stays active there', 380, 620, { on: 6, now: ['6@no'], wait: '@run' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { [0, 1, 2].forEach(function (q) { k.along('m19' + q, F.way(q, { y: 200, back: 1 }), mv && n === 5, L(5, '@answer', 0) + q * 160, 900); }); }) };
  };

  // step 21: four kinds of servers
  S[21] = function () {
    var s = '', Y = function (i) { return 110 + i * 133; }, H = 120, Q = [['Servers that live long', 'You have some of them', '@servers', 'node'], ['No server yet', 'You must make it first', '@servers+250', 'cloud'], ['The app runs in containers', 'The files are in the image', '@servers+500', 'container'], ['One server, new in minutes', 'You can build it again', '@servers+750', 'restart']], RX = 520, RW = 664;
    Q.forEach(function (q, i) { s += part('<rect class="hl" x="90" y="' + (Y(i) - 6) + '" width="376" height="' + (H + 12) + '" rx="17"/><rect class="sheet" x="96" y="' + Y(i) + '" width="364" height="' + H + '" rx="13"/>' + k.known(q[3], 136, Y(i) + 60, 50) + text(174, Y(i) + 54, q[0], { s: 'font-size:22px;font-weight:650' }) + text(174, Y(i) + 86, q[1], { c: 'k', s: 'font-size:21px' }), KP({ on: 1, now: [['2@some'], ['3@no'], ['4@app'], ['5@one']][i], wait: q[2] })) + t.ar('M466,' + (Y(i) + 60) + ' H500', [512, Y(i) + 60], { on: i + 2, wait: ['@ansible', '@terraform', '@image', '@script'][i] }, NAVY); });
    var box = function (i, now, w) { return part('<rect class="hl" x="' + (RX - 6) + '" y="' + (Y(i) - 6) + '" width="' + (RW + 12) + '" height="' + (H + 12) + '" rx="17"/><rect class="sheet" x="' + RX + '" y="' + Y(i) + '" width="' + RW + '" height="' + H + '" rx="13"/>', KP({ on: i + 2, now: now, wait: w })); };
    var two = function (x, i, icon, a, b, on, w, c, w2) { return part(k.known(icon, x + 32, Y(i) + 60, 60, c ? { c: c } : 0) + text(x + 74, Y(i) + 54, a, B) + (b ? '' : ''), KP({ on: on, now: [], wait: w })) + t.txt(x + 74, Y(i) + 86, b, { on: on, wait: w2 || w }, { c: 'k', s: 'font-size:22px' }); };
    s += box(0, ['2@ansible'], '@ansible') + two(RX + 20, 0, 'ansible', 'Ansible', 'Keeps them all in one state', 2, '@ansible', 0, '@keeps') + t.ok(RX + RW - 36, Y(0) + 60, { on: 2, wait: '@state' });
    s += box(1, ['3@terraform'], '@terraform') + two(RX + 20, 1, 'terraform', 'Terraform', 'Makes the server', 3, '@terraform', 0, '@makes') + part(k.known('node', RX + 332, Y(1) + 60, 60), KP({ on: 3, now: [], wait: '@server#2' })) + two(RX + 402, 1, 'ansible', 'Ansible', 'Sets up its inside', 3, '@ansible', 0, '@sets');
    s += box(2, ['4@files'], '@files') + part(k.crate(RX + 20, Y(2) + 18, 220, 84, '', {}) + '<rect class="own" x="' + (RX + 62) + '" y="' + (Y(2) + 36) + '" width="136" height="48" rx="9" fill="#fff"/>' + k.known('image', RX + 86, Y(2) + 60, 34) + text(RX + 110, Y(2) + 68, 'Image', { s: 'font-size:23px;font-weight:650' }), KP({ on: 4, now: [], wait: '@files' })) + two(RX + 402, 2, 'ansible', 'Ansible', 'Has less to do', 4, '@ansible', '#9AA7BE', '@less') + t.txt(RX + 258, Y(2) + 68, 'All files', { on: 4, wait: '@image' }, { c: 'k', s: 'font-size:22px' });
    s += box(3, ['5@script'], '@script') + k.file(RX + 20, Y(3) + 34, 'start.sh', { on: 5, wait: '@script' }, { icon: 'shell' }).s + t.txt(RX + 210, Y(3) + 68, 'It is enough', { on: 5, wait: '@enough' }, B) + t.ok(RX + 366, Y(3) + 60, { on: 5, wait: '@enough' }) + two(RX + 402, 3, 'ansible', 'Ansible', 'Not needed', 5, '@enough', '#9AA7BE');
    return { s: s, dy: 0 };
  };

  // step 22
  S[22] = function () {
    return { s: k.dos([
      ['Write states', 'You can start it again after a failure', 2, '@write', '@start'],
      ['Look with --check --diff first', 'One wrong line goes to all servers', 3, '@look', '@wrong'],
      ['Use a module before the shell', 'The shell does its step in each run', 4, '@use', '@step'],
      ['Keep the playbook in Git', 'The team sees each change and why', 5, '@keep', '@team']], [
      ['Change a server by hand', 'The next run takes your change away', 6, '@change', '@next'],
      ['Write a password into a playbook', 'Each person with the file can read it', 7, '@write', '@person'],
      ['Only delete a task', 'The thing itself stays on the server', 8, '@delete', '@thing']], { H: 114 }) + k.duo(652, 120, 532, 'For each playbook', 'Four things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }, C.BLUE[1]), dy: 0 };
  };

  // step 23: twelve green ticks, nine labels, and the turn of the viewer
  S[23] = function () {
    k.dir = '';
    var s = '', BX = function (i) { return 96 + i * 176; }, i, sq = function (n) { var x = 122 + (n - 1) * 116.5; return part('<g class="own"><rect x="' + x + '" y="484" width="104" height="80" rx="15" fill="#CFE8DF" stroke="#2F7D55" stroke-width="2"/><path d="M' + (x + 62) + ',524 l9,9 17,-20" fill="none" stroke="#2F7D55" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g><text x="' + (x + 34) + '" y="537" text-anchor="middle" style="font-size:36px;font-weight:700;fill:#1F5B3E">' + n + '</text>' + text(x + 52, 600, 'web' + ((n - 1) % 3 + 1), { a: 'middle', s: 'font-weight:600' }), KP({ on: 3, off: 5, now: [], wait: L(3, '@nine', 0) + n * 170 })); };
    s += part('<rect class="own" x="90" y="106" width="526" height="12" rx="4" fill="#2E5FB4"/>', KP({ on: 0, now: [] }));
    for (i = 0; i < 3; i++) { s += part('<rect class="hl" x="' + (BX(i) - 7) + '" y="119" width="174" height="288" rx="17"/>' + k.board(BX(i), 126, 160, 274) + '<text x="' + (BX(i) + 80) + '" y="180" text-anchor="middle" style="font-size:25px;font-weight:700;fill:#17233F">web' + (i + 1) + '</text>' + k.FOUR.map(function (q, j) { return k.boxMark(BX(i) + 32, 212 + j * 48, 28, 'tick') + '<text x="' + (BX(i) + 54) + '" y="' + (219 + j * 48) + '" style="font-size:20px;font-weight:600;fill:#17233F">' + q + '</text>'; }).join(''), KP({ on: 0, now: ['4@how', '4@checks'].concat(i === 2 ? ['1@three'] : []) })); }
    s += t.who('cu1', 716, 196, 1.25, { on: 0, now: ['1@laura'] }, { pose: 'phone' }, 'Laura') + k.duoI('parcelpost', 816, 134, 368, 'Parcel label', 'It goes to web3', { on: 1, off: 2, now: ['1@parcel'], wait: '@parcel' }, {}, { on: 1, off: 2, wait: '@payment' }) + part('<rect class="hl" x="810" y="128" width="380" height="106" rx="15"/><rect class="own" x="816" y="134" width="368" height="94" rx="12" fill="#CFE8DF" stroke="#2F7D55" stroke-width="2"/>' + text(842, 174, 'Label paid', { s: 'font-size:27px;font-weight:700;fill:#1F5B3E' }) + text(842, 208, 'At the first try', { s: 'fill:#1F5B3E' }), KP({ on: 2, now: ['2@paid'], wait: '@label' })) + t.ok(1146, 181, { on: 2, wait: '@paid' });
    s += part('<rect class="hl" x="90" y="418" width="1100" height="224" rx="20"/><rect class="sheet" x="96" y="424" width="1088" height="212" rx="15"/>' + text(122, 464, 'Nine payments, nine labels', B), KP({ on: 3, off: 5, now: ['3@nine'], wait: '@nine' })) + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(sq).join('');
    s += k.duo(652, 290, 532, 'You write how each server must be', 'Ansible changes only what differs', { on: 4, now: ['4@write'], wait: '@write' }, C.OK[1], {}, { on: 4, wait: '@changes' });
    s += part('<rect x="96" y="424" width="1088" height="212" rx="14" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 466, 'Your turn', B), KP({ on: 5, wait: 0 })) + k.num(286, 458, 1, { on: 5, wait: '@write' }) + t.txt(314, 466, 'Write two of your servers into an inventory', { on: 5, now: [], wait: '@write' }) + k.num(286, 514, 2, { on: 5, wait: '@ask' }) + t.chip(314, 514, 800, "$ ansible all -i inventory.ini -a 'ls -l /path/of/a/file'", { on: 5, now: [], wait: '@ask' });
    s += t.txt(314, 570, 'The same file, with the same size?', { on: 6, wait: '@same' }) + t.txt(314, 614, 'Different answers? This is your first task', { on: 7, wait: '@different' }, B);
    return { s: s, dy: 0 };
  };
})();
