/* Steps 5 to 9: the variable, the template, the fact, the places of a value, and the big picture: the ladder of strength. */
(function () {
  var k = KIT, S = k.S, F = k.fleet, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)', GOOD = '#3F8F5F', BAD = '#B4553F', BLUE = '#2F6FD8', mo = k.mo;
  var box = function (x, y, w, h, o, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="17"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13"/>', KP(o)); };

  // step 5: a name and a value
  S[5] = function () {
    var s = '', NEW = 'mail-new.parcelpost.example', OLD = 'mail-old.parcelpost.example', i, X = 96, z = 32, u = z * .6, nx = 246, vx = nx + 11 * u + 62, y = 306;
    s += t.who('Grace', 146, 164, .84, { on: 0, now: ['1@grace'] });
    [['dns', 'Address', '', '@address'], ['network', 'Port', '25', '@port'], ['key', 'Password', '········', '@password']].forEach(function (q, j) { s += k.duoI(q[0], 236 + j * 320, 118, 308, q[1], q[2], { on: 1, now: ['1' + q[3]], wait: q[3] }); });
    s += t.txt(326, 118 + 73, 'mail-old...', { on: 1, off: '4@new', wait: '@address' }, { c: 'k' }) + t.txt(326, 118 + 73, 'mail-new...', { on: 4, now: ['4@new'], wait: '@new' }, { c: 'k' });
    // one line, large
    s += part('<rect class="own" x="' + X + '" y="240" width="1088" height="' + 164 + '" rx="18" fill="#191A1C" stroke="#3A3D42" stroke-width="1.4"/>', KP({ on: 2, now: [], wait: 0 })) + part('<rect class="hl" x="' + (nx - 22) + '" y="' + (y - 42) + '" width="' + (9 * u + 44) + '" height="68" rx="17"/><rect class="own" x="' + (nx - 16) + '" y="' + (y - 36) + '" width="' + (9 * u + 32) + '" height="56" rx="12" fill="#2F6FD8"/>' + mo(nx, y + 3, 'mail_host', z, '#fff'), KP({ on: 2, now: ['2@name', '3@name', '4@name'], wait: '@name' })) + part(mo(nx + 9 * u + 26, y + 3, ':', z, '#E4E6EA'), KP({ on: 2, now: ['3@colon'], wait: '@host' }));
    var val = function (v, o) { return part('<rect class="hl" x="' + (vx - 22) + '" y="' + (y - 42) + '" width="' + (27 * u + 44) + '" height="68" rx="17"/><rect class="own" x="' + (vx - 16) + '" y="' + (y - 36) + '" width="' + (27 * u + 32) + '" height="56" rx="12" fill="#2F7D55"/>' + mo(vx, y + 3, v, z, '#fff'), KP(o)); };
    s += val(OLD, { on: 2, off: '4@new', now: ['2@address', '3@value'], wait: '@address' }) + val(NEW, { on: 4, now: ['4@new'], wait: '@new' });
    s += t.txt(nx + 4.5 * u, y + 66, 'The name', { on: 2, wait: '@name' }, { a: 'middle', s: 'fill:#C9D6EE;font-weight:600' }) + t.txt(vx + 13.5 * u, y + 66, 'The value', { on: 2, wait: '@value' }, { a: 'middle', s: 'fill:#C9D6EE;font-weight:600' });
    s += t.txt(X, 446, 'Variable: a name for a value', { on: 2, off: 4, wait: '@variable' }, { s: 'font-size:27px;font-weight:650' }) + t.txt(X, 482, 'One line in a file is enough', { on: 3, off: 4, wait: '@one' }, { c: 'k' });
    // two instructions that use the name
    [['The settings are correct', 0], ['The mail service runs', 1]].forEach(function (q, j) { var x = X + j * 556, w = 532; if (j) return;
      s += box(X, 440, 1088, 190, { on: 4, off: 5, now: [], wait: '@instructions' }) + t.txt(X + 28, 482, 'The settings are correct', { on: 4, off: 5, wait: '@instructions' }, B) + part(k.sticky(X + 28, 512, 220, 72, 'mail_host', 'blue', 28), KP({ on: 4, off: 5, now: [], wait: '@name' })) + t.txt(X + 138, 614, 'only the name', { on: 4, off: 5, wait: '@name' }, { a: 'middle', c: 'k', s: 'font-size:21px' }) + t.ar('M' + (X + 262) + ',548 H' + (X + 356), [X + 368, 548], { on: 4, off: 5, wait: '@name' }, NAVY, { w: 3.4, k: 1.2 }); });
    s += part(k.sticky(X + 384, 512, 560, 72, OLD, '', 28), KP({ on: 4, off: '4@new', now: [], wait: '@name' })) + part(k.sticky(X + 384, 512, 560, 72, NEW, 'win', 28), KP({ on: 4, off: 5, now: [], wait: '@new' })) + t.txt(X + 664, 614, 'one change, in one place', { on: 4, off: 5, wait: '@change' }, { a: 'middle', c: 'k', s: 'font-size:21px' });
    // without a variable: the address in many files
    ['web1', 'web2', 'web3'].forEach(function (q, j) { var x = X + j * 370, bad = j === 2, w = 348; s += box(x, 440, w, 150, { on: 5, now: bad ? ['5@forgets'] : [], wait: L(5, '@same', 0) + j * 200 }) + part(k.known('source', x + 34, 474, 34) + text(x + 60, 482, 'File for ' + q, B), KP({ on: 5, now: [], wait: L(5, '@same', 0) + j * 200 })) + (bad ? part(k.sticky(x + 18, 508, w - 36, 60, 'mail-old...', '', 26), KP({ on: 5, off: '5@forgets', now: [], wait: L(5, '@same', 0) + j * 200 })) + part(k.sticky(x + 18, 508, w - 36, 60, 'mail-old...', 'bad', 26), KP({ on: 5, now: [], wait: '@forgets' })) : part(k.sticky(x + 18, 508, w - 36, 60, 'mail-new...', '', 26), KP({ on: 5, now: [], wait: L(5, '@same', 0) + j * 200 }))); });
    s += t.txt(X + 740, 626, 'One file is forgotten', { on: 5, wait: '@forgets' }, { s: 'font-weight:650;fill:#8E3A26' });
    return { s: s, dy: 0 };
  };

  // step 6: one template, three finished files
  var TX = 96, TW = 680, FIELD = ['mail_host', 'mail_password', 'mail_port', 'mail_timeout', "ansible_facts['hostname']"], VAR = ['MAIL_HOST', 'MAIL_PASSWORD', 'MAIL_PORT', 'MAIL_TIMEOUT', 'MAIL_SENDER'];
  S[6] = function () {
    var s = '', y = function (i) { return 190 + i * 36; }, i, V = function (w) { return ['mail-old...', '········', '25', w === 3 ? '20' : '5', 'web' + w]; }, PW = 330;
    s += t.who('Grace', 146, 184, .95, { on: 0, off: '2@template', now: ['2@grace'] }) + t.txt(222, 176, 'One file for each server?', { on: 1, off: '2@template', wait: '@each' }, { s: 'font-size:27px;font-weight:650' }) + t.txt(222, 212, 'mail.env: the settings of the mail service', { on: 1, off: '2@template', wait: '@server' }, { c: 'k' });
    s += F.racks({ on: 0, now: ['1@each'] });
    for (i = 0; i < 3; i++) s += k.mailCell(i, 'Mail service', '', { on: 1, now: ['1@mail'], wait: '@mail' }) + k.envCell(i, 'mail.env', 'wait', { on: 1, off: '4@writes', now: ['1@file'], wait: '@file' }) + k.envCell(i, 'mail.env: finished', 'changed', { on: 4, off: i === 0 ? '5@five' : i === 2 ? '6@twenty' : undefined, wait: L(4, '@writes', 0) + 700 + i * 200 });
    s += k.envCell(0, 'mail.env: 5 seconds', 'changed', { on: 5, now: ['5@five'], wait: '@five' });
    s += k.envCell(2, 'mail.env: 20 seconds', 'changed', { on: 6, now: ['6@twenty'], wait: '@twenty' });
    s += t.ide(TX, 112, TW, 250, 'mail.env.j2', { on: 2, now: ['2@template', '3@template'], wait: '@template' }, 'one template');
    VAR.forEach(function (q, j) { s += t.src(TX + 12, y(j), TW - 24, j + 1, q + '=' + k.field(FIELD[j]), { on: 2, now: j === 3 ? ['5@time', '6@longer'] : [], wait: '@template' }); s += part('<rect class="own" x="' + (TX + 70 + 12 * (q.length + 1) - 1) + '" y="' + (y(j) - 15) + '" width="' + (12 * (FIELD[j].length + 6) + 3) + '" height="30" rx="7" fill="none" stroke="#E9CF5E" stroke-width="2.200"/>', KP({ on: 3, off: 5, now: [], wait: L(3, '@fields', 0) + j * 90 })); });
    // the finished files of web1 and web3
    var paper = function (x, w, o, step) { var a = V(w), q = part('<rect class="hl" x="' + (x - 6) + '" y="378" width="' + (PW + 12) + '" height="266" rx="15"/><rect class="sheet" x="' + x + '" y="384" width="' + PW + '" height="254" rx="11"/>' + k.known('settings', x + 32, 414, 36) + text(x + 60, 422, 'mail.env on web' + w, B) + '<path class="rule" d="M' + (x + 18) + ',440 H' + (x + PW - 18) + '"/>', KP(o));
      a.forEach(function (v, j) { q += part((j === 3 ? '<rect class="hl" x="' + (x + 12) + '" y="' + (470 + j * 36 - 23) + '" width="' + (PW - 24) + '" height="34" rx="7"/>' : '') + mo(x + 24, 470 + j * 36, VAR[j] + '=', 21, '#4A5670') + mo(x + 24 + (VAR[j].length + 1) * 12.6, 470 + j * 36, v, 21, j ? '#1D4A9C' : '#6B7893'), KP({ on: o.on, now: j === 3 ? [w === 1 ? '5@five' : '6@twenty'] : [], wait: step + j * 150 })); }); return q; };
    s += paper(TX, 1, { on: 4, now: ['4@finished'], wait: '@values' }, L(4, '@values', 0) + 200) + paper(TX + 350, 3, { on: 6, now: [], wait: '@web' }, L(6, '@web', 0) + 100);
    s += t.txt(TX + 374, 440, 'The names go out,', { on: 4, off: 6, wait: '@fields' }, B) + t.txt(TX + 374, 474, 'the values come in', { on: 4, off: 6, wait: '@fields+400' }, B);
    for (i = 0; i < 3; i++) s += F.paper('p6' + i, 'mail.env', { on: 4, off: 5, wait: '@writes' }, { icon: 'settings' });
    return { s: s, dy: 0, go: k.each(6, function (n, mv) { for (var i = 0; i < 3; i++) { var A = [TX + PW / 2, 420], Z = [F.at(i, 0)[0] + 70, F.at(i, 0)[1]], u = L(4, '@writes', 0) + i * 200; k.fly('p6' + i, mv && n === 4, mv && n === 4 ? [[0, A, 0], [u - 140, A, 0], [u, A, 1, E], [u + 700, Z, 1], [u + 900, Z, 0]] : [[0, Z, 0]]); } }) };
  };

  // step 7: Ansible asks the server
  S[7] = function () {
    var s = '', X = 96, W = 650, i, FY = 112;
    s += t.ide(X, 404, W, 108, 'mail.env.j2', { on: 0, now: ['1@line', '5@template'] }, 'the last line') + t.src(X + 12, 482, W - 24, 5, 'MAIL_SENDER=' + k.field("ansible_facts['hostname']"), { on: 0, now: ['1@name', '5@fact'] });
    s += F.laptop({ on: 1, now: ['2@ansible'], wait: '@who' }, { y: FY }) + F.racks({ on: 0, now: ['4@server'] });
    for (i = 0; i < 3; i++) s += k.envCell(i, 'mail.env', '', { on: 0, off: '3@name' }) + k.mailCell(i, 'Mail service', '', { on: 0, off: '3@memory' });
    s += t.txt(X, 580, 'Who knows the name?', { on: 1, off: 2, wait: '@who' }, { s: 'font-size:27px;font-weight:650' }) + t.txt(X, 580, 'Grace did not write it down', { on: 2, off: 3, wait: '@grace' }, B) + t.txt(X, 614, 'Ansible asked the server', { on: 2, off: 3, wait: '@asked' }, { c: 'k' });
    for (i = 0; i < 3; i++) s += F.ssh(i, { on: 2, wait: '@asked' }, { y: FY + 112, m: 768, word: 0 });
    s += F.badge(0, 'your name?', { on: 2, off: 3, wait: '@asked' }, 'grey') + k.dot('q7') + k.dot('a7', GOOD);
    var FC = [['node', 'web', '@name'], ['settings', 'Ubuntu 24.04', '@system'], ['memory', 'Memory', '@memory'], ['network', 'Addresses', '@addresses']];
    for (i = 0; i < 3; i++) FC.forEach(function (q, j) { s += F.cell(i, j, '', { on: 3, off: 5, now: ['3' + q[2]], wait: q[2] }, { icon: q[0], text: j ? q[1] : 'web' + (i + 1) }); });
    s += part(text(96, 580, 'At the start of each run', B) + text(96, 614, 'Ansible collects the facts', { c: 'k' }), KP({ on: 3, off: 4, now: [], wait: '@start' }));
    s += k.duo(X, 540, 480, 'Fact', 'A value that comes from the server', { on: 4, now: ['4@fact', '5@fact'], wait: '@fact' }, C.BLUE[1], {}, { on: 4, wait: '@comes' });
    for (i = 0; i < 3; i++) s += F.cell(i, 0, 'ok', { on: 5, now: ['5@name'], wait: L(5, '@server', 0) + i * 200 }, { wide: 1, icon: 'settings', text: 'MAIL_SENDER=web' + (i + 1) }) + k.mailCell(i, 'Its own name', '', { on: 5, wait: '@own' });
    return { s: s, dy: 0, go: k.each(5, function (n, mv) { var u = L(2, '@asked', 0); k.along('q7', F.way(0, { y: FY + 112, m: 768 }), mv && n === 2, u - 100, 700); k.along('a7', F.way(0, { y: FY + 112, m: 768, back: 1 }), mv && n === 2, u + 850, 700); }) };
  };

  // step 8: the tree of the folder
  S[8] = function () {
    var s = '', X = 96, W = 680, i, R8 = [['/emails/group_vars', 186], ['/emails/host_vars', 356], ['/emails/roles', 526], ['/emails/site.yml', 690]], P0 = { on: 1, wait: '@places' };
    var T = k.tree([['/emails', 438, 128, { on: 0 }]].concat(R8.map(function (q, j) { return [q[0], q[1], 236, { on: 1, now: [['2@group'], ['3@host'], ['4@role'], []][j], wait: L(1, '@places', 0) + j * 120 }, { file: j === 3 }]; }), [
      ['/emails/group_vars/web.yml', 186, 344, { on: 2, now: ['2@web'], wait: '@file' }, { file: 1 }], ['/emails/host_vars/web3.yml', 356, 344, { on: 3, now: ['3@file'], wait: '@file' }, { file: 1 }], ['/emails/roles/mail', 526, 344, { on: 4, now: ['4@folder'], wait: '@role' }]]), { z: 52, fs: 21 });
    s += T.s;
    s += t.ide(X, 440, 560, 92, 'group_vars/web.yml', { on: 2, now: ['2@file'], wait: '@file' }) + t.src(X + 8, 510, 544, 2, k.yam('mail_host', 'mail-new.parcelpost.example'), { on: 2, now: ['6@name'], wait: '@file' });
    s += t.ide(X, 548, 330, 92, 'host_vars/web3.yml', { on: 3, now: ['3@file'], wait: '@file' }) + t.src(X + 8, 618, 314, 2, k.yam('mail_timeout', '20'), { on: 3, now: ['3@longer'], wait: '@time' });
    s += t.txt(X + 356, 588, 'A role: a folder for one job', { on: 4, off: 5, wait: '@folder' }, { s: 'font-size:23px;font-weight:650' }) + t.txt(X + 356, 620, 'It has values too', { on: 4, off: 5, wait: '@values' }, { c: 'k', s: 'font-size:22px' });
    s += part('<rect class="hl" x="' + (X + 342) + '" y="542" width="344" height="104" rx="18"/><rect class="own" x="' + (X + 348) + '" y="548" width="332" height="92" rx="14" fill="#15171A"/>' + text(X + 368, 582, 'In the command', { s: 'font-size:21px;font-weight:600;fill:#C9D6EE' }) + mo(X + 368, 618, '-e mail_host=...', 24, '#3CCFE0'), KP({ on: 5, now: ['5@command', '5@option'], wait: '@command' }));
    s += F.racks({ on: 0, now: [] });
    for (i = 0; i < 3; i++) s += k.envCell(i, 'mail.env', '', { on: 0, off: '2@all' }) + k.mailCell(i, 'Mail service', '', { on: 0, off: i === 2 ? '3@web' : undefined });
    for (i = 0; i < 3; i++) s += k.envCell(i, 'Gets the values of web', '', { on: 2, wait: '@all' });
    s += F.group('web', { on: 2, wait: '@group' }, {}) + F.cell(2, 2, '', { on: 3, now: ['3@web'], wait: '@web' }, { wide: 1, text: 'And its own: 20 seconds', icon: 'settings' });
    // one name in two places
    s += part(k.sticky(100, 398, 172, 34, 'mail_host', 'bad', 21), KP({ on: 6, now: [], wait: '@name' })) + part(k.sticky(454, 398, 172, 34, 'mail_host', 'bad', 21), KP({ on: 6, now: [], wait: '@two' })) + t.txt(350, 424, 'Which one?', { on: 6, wait: '@two' }, { a: 'middle', s: 'font-size:22px;font-weight:700;fill:#8E3A26' });
    return { s: s, dy: 0 };
  };

  // step 9: the ladder of strength
  S[9] = function () {
    var A = k.ladder(150, 142, 560, { rh: 70, gap: 10, fs: 25, nw: 236 }), s = '', i, LV = [2, 6, 10, 12, 15, 22], EX = 432;
    // twenty-two levels, and the six of this film
    for (i = 1; i <= 22; i++) { var y = 112 + (22 - i) * 24; s += part('<rect class="own" x="150" y="' + y + '" width="560" height="18" rx="5" fill="#E3E9F3"/>', KP({ on: 1, off: 2, now: [], wait: L(1, '@documentation', 0) + i * 40 })) + (LV.indexOf(i) > -1 ? part('<rect class="own" x="150" y="' + y + '" width="560" height="18" rx="5" fill="#2F6FD8"/>', KP({ on: 1, off: 2, now: [], wait: '@six' })) : ''); }
    s += part('<text x="800" y="250" style="font-size:92px;font-weight:700;fill:#8E9BB3">22</text>' + text(920, 246, 'levels in the', { c: 'k' }) + text(920, 278, 'documentation', { c: 'k' }), KP({ on: 1, off: 2, now: [], wait: '@twenty' })) + part('<text x="800" y="400" style="font-size:92px;font-weight:700;fill:#2F6FD8">6</text>' + text(870, 396, 'are enough for you', B), KP({ on: 1, off: 2, now: [], wait: '@six' }));
    var on = [[2, '@defaults'], [3, '@group'], [3, '@server'], [5, '@variables'], [5, '@vars'], [6, '@option']];
    on.forEach(function (q, j) { s += A.step(j, { on: q[0], now: [q[0] + q[1]].concat(j === 2 ? ['4@own'] : []), wait: q[1] }); });
    s += A.side(118, { on: 2, off: 3, wait: '@bottom' }) + A.side(118, { on: 3, wait: 0 }) + t.txt(96, 637, 'weakest', { on: 2, wait: '@weakest' }, { s: 'font-size:23px;font-weight:650;fill:#4A5670' }) + t.txt(96, 128, 'strongest', { on: 6, wait: '@top' }, { s: 'font-size:23px;font-weight:650;fill:#1D4A9C' });
    // the time limit of web3
    s += A.note(0, 'timeout: 5', '', { on: 4, off: '4@beats', wait: '@web' }) + A.note(0, 'timeout: 5', 'lose', { on: 4, off: 7, wait: '@beats' }) + A.note(2, 'timeout: 20', 'win', { on: 4, off: 7, wait: '@own' });
    s += A.note(1, 'mail-new', '', { on: 7, off: '7@says', wait: 0 }) + A.note(1, 'mail-new', 'lose', { on: 7, wait: '@says' }) + A.note(4, 'mail-old', '', { on: 7, off: '7@highest', wait: 0 }) + A.note(4, 'mail-old', 'blue', { on: 7, wait: '@highest' });
    s += part('<g id="eye9">' + k.eye(0, 0, 1, .9) + '</g>', { on: 4, cls: 'keep', off: 5, wait: 0 }) + part('<g id="eyf9">' + k.eye(0, 0, 1, .9) + '</g>', { on: 7, cls: 'keep', wait: 0 });
    // what comes out to the servers
    s += F.racks({ on: 2, now: [], wait: 0 }) + [0, 1, 2].map(function (q) { return k.envCell(q, 'mail.env', '', { on: 2, off: q === 2 ? '4@gets' : undefined, wait: 0 }) + k.mailCell(q, 'Mail service', '', { on: 2, off: '7@finds', wait: 0 }); }).join('');
    s += t.ar('M722,' + (A.mid(2) + 28) + ' H746 V558 H778', [790, 558], { on: 4, off: 5, wait: '@gets' }, GOOD, { w: 4, k: 1.3 }) + k.envCell(2, 'Time limit: 20 seconds', 'changed', { on: 4, now: ['4@twenty'], wait: '@gets' });
    [0, 1, 2].forEach(function (q) { s += t.ar('M722,' + (A.mid(4) + 28) + ' H746 V' + (F.Y[q] + 82) + ' H778', [790, F.Y[q] + 82], { on: 7, wait: '@finds' }, NAVY, { w: 4, k: 1.3 }) + k.mailCell(q, 'mail_host: mail-old', 'wrong', { on: 7, wait: L(7, '@finds', 0) + 300 }); });
    return { s: s, dy: 0, go: k.each(7, function (n, mv) { var a = [EX, A.mid(5) - 4], h = [EX, A.mid(2) - 4], r = [EX, A.mid(4) - 4]; if (mv && n === 4) { var u = L(4, '@own', 0) - 900; k.fly('eye9', mv, [[0, a, 1], [Math.max(100, u), a, 1, E], [Math.max(900, u + 900), h, 1]]); } else k.fly('eye9', false, [[0, h, 1]]);
      if (mv && n === 7) { var v = L(7, '@highest', 0) - 700; k.fly('eyf9', mv, [[0, a, 1], [Math.max(100, v), a, 1, E], [Math.max(700, v + 700), r, 1]]); } else k.fly('eyf9', false, [[0, r, 1]]); }) };
  };
})();
