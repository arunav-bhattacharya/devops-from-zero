/* Steps 11 to 16: a step and a state, the playbook, one task, the handler, check mode, the real run. The file is labs/parcelpost/payments.yml, the output is from redo/brief/runs/d36/film.log. */
(function () {
  var k = KIT, S = k.S, F = k.fleet, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)', GOOD = '#3F8F5F', BAD = '#B4553F', AMB = '#A87B1E', N4 = ['', '', '', ''], M4 = ['', '', 'miss', ''], F22 = 'font-size:22px';
  var each = k.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var mono = k.monoText = function (x, y, s, z, c, a) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + (z || 21) + 'px' + (c ? ';fill:' + c : '') + '">' + s + '</text>'; };
  var GR = k.GR = function (q) { return '<tspan fill="#5FD787">' + q + '</tspan>'; }, YE = k.YE = function (q) { return '<tspan fill="#E9CF5E">' + q + '</tspan>'; };
  var FLAT = function (q) { return GR(k.apart(q)); };      // the signs stand apart, as they are typed
  var KEY = k.yam = function (a, b) { return D.k(a) + ':' + (b ? ' ' + D.s(b) : ''); };      // a line of YAML: a name and its value
  // a round arrow = a restart
  k.round = function (x, y, z, c) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M15,-9 a18,18 0 1 0 3,10" fill="none" stroke="' + c + '" stroke-width="5.400" stroke-linecap="round"/><path d="M18,-20 v13 h-13" fill="none" stroke="' + c + '" stroke-width="5.400" stroke-linecap="round" stroke-linejoin="round"/></g>'; };
  // a card with a sign and two lines, 218 x 78
  var small = function (x, y, icon, a, b, o, code) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="228" height="86" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="218" height="76" rx="12"/>' + k.known(icon, x + 32, y + 38, 42) + mono(x + 64, y + 32, a, 22) + text(x + 64, y + 61, b, { c: 'k', s: 'font-size:21px' }), KP(o)); };

  // step 11: the same line two times
  S[11] = function () {
    var s = '', X = [96, 656], W = 528, y = function (i) { return 306 + i * 40; }, i;
    var pill = function (x, yy, a, b, c, o) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (yy - 5) + '" width="264" height="68" rx="15"/><rect class="sheet" x="' + x + '" y="' + yy + '" width="254" height="58" rx="11"/>' + text(x + 20, yy + 37, a, { c: 'k' }) + '<text x="' + (x + 234) + '" y="' + (yy + 38) + '" text-anchor="end" style="font-size:25px;font-weight:700;fill:' + c + '">' + b + '</text>', KP(o)); };
    s += k.duo(X[0], 112, W, 'A step', 'Add this line to the file', { on: 1, now: ['1@step', '2@step', '4@step'], wait: '@step' }, '#C07F6E', {}, { on: 2, wait: '@add' }) + t.txt(X[0] + 24, 185, 'What to do', { on: 1, off: '2@add', wait: '@step' }, { c: 'k' }) + k.duo(X[1], 112, W, 'A state', 'This line is in the file', { on: 1, now: ['1@state', '3@state', '4@state'], wait: '@state' }, C.OK[1], {}, { on: 3, wait: '@line' }) + t.txt(X[1] + 24, 185, 'How it must be', { on: 1, off: '3@line', wait: '@state' }, { c: 'k' });
    s += t.ide(X[0], 226, W, 162, 'step.txt', { on: 1, now: [], wait: '@tries' }, 'on web1') + t.ide(X[1], 226, W, 162, 'state.txt', { on: 1, now: [], wait: '@tries' }, 'on web1');
    s += t.src(X[0] + 12, y(0), W - 24, 1, 'color=blue', { on: 2, now: ['2@line'], wait: '@line' }) + t.src(X[0] + 12, y(1), W - 24, 2, 'color=blue', { on: 2, now: ['2@two'], wait: '@two' }, 'bad') + t.src(X[1] + 12, y(0), W - 24, 1, 'color=blue', { on: 3, now: ['3@line', '3@one'], wait: '@line' });
    s += pill(X[0], 406, 'Run 1', '1 line', '#1F2A44', { on: 2, wait: '@line' }) + pill(X[0] + 274, 406, 'Run 2', '2 lines', '#A03E28', { on: 2, now: ['2@two', '4@work'], wait: '@two' }) + pill(X[1], 406, 'Run 1', 'changed', '#8A6212', { on: 3, wait: '@line' }) + pill(X[1] + 274, 406, 'Run 2', 'ok', '#2B6B49', { on: 3, now: ['3@two', '4@nothing'], wait: '@two' });
    s += t.txt(222, 570, 'The same line, two times', { on: 1, off: 5, wait: '@tries' }, B);
    s += part('<path class="rule" d="M96,488 H1184"/>', KP({ on: 0 })) + t.who('Grace', 146, 562, .92, { on: 0, now: ['1@grace', '5@grace', '6@she'] }) + t.txt(222, 540, 'On Monday, in her head', { on: 5, wait: '@monday' }, { c: 'k' }) + part(text(222, 580, 'Copy the certificate', B), KP({ on: 5, wait: '@steps' })) + part('<path class="own" d="M218,572 H' + (228 + k.tw2('Copy the certificate', 24, 650)) + '" stroke="#B4553F" stroke-width="3.400" stroke-linecap="round"/>', KP({ on: 6, now: [], wait: '@state' }));
    s += t.ar('M484,562 H626', [640, 562], { on: 6, wait: '@writes' }, NAVY) + k.duoI('certificate', 656, 515, W, 'The certificate is there', 'With this content', { on: 6, now: ['6@certificate'], wait: '@writes' }, {}, { on: 6, wait: '@content' });
    return { s: s, dy: 0 };
  };

  // step 12: the playbook, line by line
  var PB = [['- ' + KEY('name', 'Payment servers')], ['  ' + KEY('hosts', 'web')], ['  ' + KEY('become', 'true')], ['  ' + KEY('tasks')], ['    - ' + KEY('name', 'The package is installed')], ['    - ' + KEY('name', 'The setting is correct')], ['    - ' + KEY('name', 'The certificate of the bank is there')], ['    - ' + KEY('name', 'The service runs')]];
  S[12] = function () {
    var s = '', X = 96, W = 680, y = function (i) { return 190 + i * 37; }, i, NR = [1, 2, 3, 4, 5, 10, 17, 24], w = ['@names', '@hosts', '@become', '@tasks', '@package', '@setting', '@certificate', '@service'], n = [2, 3, 4, 5, 6, 6, 6, 6];
    s += t.ide(X, 112, W, 366, 'payments.yml', { on: 1, now: ['1@playbook', '2@file', '7@file'], wait: '@playbook' });
    s += part('<g class="own" opacity=".55">' + [[0,210],[28,130],[28,170],[28,90],[56,360],[56,330],[56,400],[56,250]].map(function (q, i) { return '<rect class="own" x="' + (X + 64 + q[0]) + '" y="' + (y(0) - 4 + i * 37) + '" width="' + q[1] + '" height="9" rx="4.5" fill="#4A5560"/>'; }).join('') + '</g>', KP({ on: 1, off: '2@names', now: [], wait: '@playbook' }));      // pale lines until the first real one
    PB.forEach(function (q, j) { s += t.src(X + 12, y(j), W - 24, NR[j], q[0], { on: n[j], now: [n[j] + w[j]], wait: w[j] }); });
    s += F.racks({ on: 0, now: [] });
    [0, 1, 2].forEach(function (q) { [0, 1, 2, 3].forEach(function (j) { s += F.cell(q, j, q === 2 && j === 2 ? 'miss' : '', { on: 0, now: ['6' + w[4 + j]] }); }); });
    s += F.group('web', { on: 3, wait: '@group' }, { low: 1 });
    s += t.who('Grace', 146, 184, 1, { on: 0, off: '1@playbook', now: ['1@grace'] }) + t.txt(222, 192, 'Where does she write her states?', { on: 1, off: '1@playbook', wait: '@write' }, B);
    s += k.duo(X, 504, 604, 'Playbook', 'A file with instructions for a group of servers', { on: 1, off: 2, now: [], wait: '@instructions' }) + k.duo(X, 504, 604, 'YAML', 'A text form with names and values', { on: 2, off: 3, now: ['2@yaml'], wait: '@yaml' }) + k.duo(X, 504, 604, 'hosts: for whom?', 'The group web: three servers', { on: 3, off: 4, now: ['3@group'], wait: '@says' }, '#2F6FD8', {}, { on: 3, off: 4, wait: '@group' }) + k.duoI('key', X, 504, 604, 'become: the rights of root', 'Only root can write these files', { on: 4, off: 5, now: ['4@rights'], wait: '@rights' }, {}, { on: 4, off: 5, wait: '@only' });
    s += k.duo(X, 504, 604, 'The four lines of Monday', 'Each one is a state now', { on: 5, off: 7, now: ['5@four'], wait: '@four' }, C.BLUE[1], {}, { on: 5, off: 7, wait: '@state' });
    s += k.duoI('document', X, 504, 284, 'In a file', 'Not in one head', { on: 7, now: ['7@list'], wait: '@file' }, {}, { on: 7, wait: '@head' }) + k.duoI('git', X + 296, 504, 304, 'In Git', 'All can see it', { on: 7, now: ['7@git'], wait: '@team' });
    return { s: s, dy: 0 };
  };

  // step 13: one task, large
  S[13] = function () {
    var s = '', X = 96, W = 680, y = function (i) { return 200 + i * 41; }, i;
    var T = ['- ' + KEY('name', 'The certificate of the bank is there'), '  ' + D.k('ansible.builtin.copy') + ':', '    ' + KEY('src', 'bank-ca.crt'), '    ' + KEY('dest', '/etc/parcelpost/bank-ca.crt'), '    ' + KEY('mode', '"0644"'), '  ' + KEY('notify', 'Restart payments')], N = ['2@name', '3@module', '4@source', '5@dest', '6@mode', '7@notify'];
    s += t.ide(X, 112, W, 320, 'payments.yml', { on: 0, now: ['1@one'] }, 'the third task');
    T.forEach(function (q, j) { var a = N[j].split('@'); s += part('<rect class="own" x="' + (X + 14) + '" y="' + (y(j) - 28) + '" width="' + (W - 28) + '" height="39" rx="7" fill="#2E4D89"/>', KP({ on: +a[0], off: +a[0] + 1, now: [], wait: '@' + a[1] })) + part(mono(X + 32, y(j), j + 17, 21, '#7A7E85') + mono(X + 74, y(j), q, 22, '#D5D8DE'), KP({ on: 0, now: [] })); });
    var cards = [['person', 'name', 'For people', '2@people'], ['tool', 'copy', 'The module', '3@module'], ['laptop', 'src', 'On the laptop', '4@source'], ['node', 'dest', 'On the server', '5@destination'], ['key', 'mode', 'Read and write', '6@read'], ['bell', 'notify', 'Rings a bell', '7@bell']];
    cards.forEach(function (q, j) { var a = q[3].split('@'); s += small(X + j % 3 * 231, 458 + Math.floor(j / 3) * 94, q[0], q[1], q[2], { on: +a[0], now: [q[3]], wait: '@' + a[1] }); });
    s += k.duo(X, 458, W, 'A task is one state', 'A name, a module and its values', { on: 1, off: 2, now: ['1@task'], wait: '@task' }, C.BLUE[1], {}, { on: 1, off: 2, wait: '@name' });
    s += F.racks({ on: 0, now: [] }) + [0, 1, 2].map(function (q) { return F.four(q, ['', '', null, ''], { on: 0 }) + F.cell(q, 2, q === 2 ? 'miss' : '', { on: 0, now: ['5@place'] }); }).join('');
    return { s: s, dy: 0 };
  };

  // step 14: the service reads the file at its start; the task that waits
  S[14] = function () {
    var s = '', X = 96, W = 520, RX = 640, RW = 544, y = function (i) { return 194 + i * 38; };
    var paper = function (x, c, w, o, yy) { return part(k.certPaper(x, yy || 188, 1.02, c) + '<rect class="own" x="' + (x - 2) + '" y="' + ((yy || 188) + 124) + '" width="102" height="32" rx="8" fill="' + (w === 'new' ? '#D6EFDF' : '#E9EDF4') + '"/>' + text(x + 49, (yy || 188) + 147, w, { a: 'middle', s: 'font-size:21px;font-weight:650;fill:' + (w === 'new' ? '#1F5B3E' : '#4A5670') }), KP(Object.assign({ now: [] }, o))); };
    s += part('<rect class="hl" x="90" y="106" width="532" height="318" rx="18"/><rect class="sheet" x="96" y="112" width="520" height="306" rx="14"/>' + k.known('certificate', 136, 148, 38) + text(166, 156, 'The file', B) + k.known('payments', 396, 148, 38) + text(426, 156, 'The service', B), KP({ on: 0, now: ['1@copy', '2@service'] }));
    s += part('<rect class="own" x="370" y="178" width="222" height="176" rx="14" fill="#EEF3FB" stroke="#8DA3C4" stroke-width="1.600"/>', KP({ on: 0, now: [] }));
    s += paper(150, '#9AA7BE', 'old', { on: 0, off: '1@new' }) + paper(150, '#2F7D55', 'new', { on: 1, wait: '@new' }) + paper(432, '#9AA7BE', 'old', { on: 0, off: '6@runs' }) + paper(432, '#2F7D55', 'new', { on: 6, wait: '@runs' });
    s += part(k.eye(310, 250, 1, 1.1), KP({ on: 2, off: '2@starts+500', wait: '@reads' })) + part(k.eye(310, 250, 0, 1.1), KP({ on: 2, off: '6@runs', now: [], wait: '@starts+500' })) + part(k.eye(310, 250, 1, 1.1), KP({ on: 6, now: [], wait: '@runs' }));
    s += k.duoI('payments', 96, 452, 1088, 'It reads the file only when it starts', 'So it needs a restart', { on: 2, off: 3, now: ['2@service'], wait: '@only' }, {}, { on: 2, off: 3, wait: '@needs' }) + k.duoI('restart', 96, 452, 1088, 'No restart in each run', 'A restart can break a payment', { on: 3, off: 4, now: ['3@restart'], wait: '@nobody' }, {}, { on: 3, off: 4, wait: '@break' });
    // the editor: the task, the handler
    s += t.ide(RX, 112, RW, 306, 'payments.yml', { on: 0, now: ['4@handler'] }, 'two places');
    s += t.src(RX + 12, y(0), RW - 24, 17, '- ' + KEY('name', 'The certificate of the ...'), { on: 0, now: ['5@task'] }) + t.src(RX + 12, y(1), RW - 24, 22, '  ' + KEY('notify', 'Restart payments'), { on: 0, now: ['5@notify'] }) + t.src(RX + 12, y(3), RW - 24, 30, KEY('handlers'), { on: 4, now: ['4@handler'], wait: '@handler' }) + t.src(RX + 12, y(4), RW - 24, 31, '- ' + KEY('name', 'Restart payments'), { on: 4, now: ['4@task', '5@name'], wait: '@handler' }) + t.src(RX + 12, y(5), RW - 24, 34, '    ' + KEY('state', 'restarted'), { on: 4, now: [], wait: '@handler' });
    s += part('<path class="own" d="M' + (RX + 430) + ',232 H' + (RX + 474) + ' q14,0 14,14 V332 q0,14 -14,14 H' + (RX + 446) + '" fill="none" stroke="#E3A93B" stroke-width="4" stroke-linecap="round"/><path class="own" d="M' + (RX + 454) + ',337 l-11,9 11,9" fill="none" stroke="#E3A93B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + k.known('bell', RX + 488, 289, 44), KP({ on: 5, now: [], wait: '@name' }));
    // the two ways
    var row = function (yy, a, c, bell, bw, end, ew, o, w1, w2, icon) { return part('<rect class="hl" x="90" y="' + (yy - 6) + '" width="1100" height="102" rx="18"/><rect class="sheet" x="96" y="' + yy + '" width="1088" height="90" rx="14"/>' + text(126, yy + 54, 'The file is', { c: 'k' }) + '<g class="own"><rect x="242" y="' + (yy + 19) + '" width="156" height="52" rx="13" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.200"/></g><text x="320" y="' + (yy + 54) + '" text-anchor="middle" style="font-size:27px;font-weight:700;fill:' + c[2] + '">' + a + '</text>', KP(o)) + t.ar('M414,' + (yy + 45) + ' H466', [478, yy + 45], { on: o.on, wait: w1 }, NAVY) + part(k.known('bell', 514, yy + 45, 48, bell ? 0 : { c: '#A9B4C8' }) + text(552, yy + 54, bw), KP({ on: o.on, now: [], wait: w1 })) + t.ar('M726,' + (yy + 45) + ' H778', [790, yy + 45], { on: o.on, wait: w2 }, NAVY) + part(k.known(icon, 828, yy + 45, 48, bell ? 0 : { c: '#A9B4C8' }) + text(866, yy + 54, ew, B), KP({ on: o.on, now: [], wait: w2 })); };
    s += row(444, 'changed', ['#FBE7B5', AMB, '#5E430A'], 1, 'The bell rings', 0, 'Restart, only on this server', { on: 6, now: ['6@changed'], wait: '@changed' }, '@handler', '@runs', 'restart') + row(546, 'ok', ['#D6EFDF', GOOD, '#1F5B3E'], 0, 'No bell', 0, 'The handler does nothing', { on: 7, now: ['7@ok'], wait: '@ok' }, '@handler', '@nothing', 'restart');
    s += k.duoI('bell', 96, 452, 1088, 'A handler is a task that waits', 'It runs only after a task that changed something', { on: 4, off: 6, now: ['4@handler'], wait: '@handler' }, {}, { on: 4, off: 6, wait: '@only' });
    return { s: s, dy: 0 };
  };

  // step 15: check mode
  S[15] = function () {
    k.dir = 'parcelpost'; k.shell = 'zsh';
    var s = '', X = 96, W = 680, y = function (i) { return 188 + i * 36; }, line = function (i, q, o, bad) { return t.cmd(X + 12, y(i), W - 24, q, Object.assign({ now: [] }, o), bad); }, u;
    s += t.term(X, 112, W, 376, 'The laptop of Grace', { on: 0, now: [] });
    u = L(2, '@runs', 0) - 900; s += t.cmd(X + 12, y(0), W - 24, '$ ', { on: 0, off: 2, now: [] }); s += t.typ('c14a', X + 12, y(0), W - 24, '$ ansible-playbook payments.yml \\', { on: 2, now: ['2@check'], wait: 0 }, Math.max(200, u), 44) + t.typ('c14b', X + 12, y(1), W - 24, '    --check --diff', { on: 2, now: ['2@check', '4@diff'], wait: Math.max(200, u) + 31 * 44 }, Math.max(200, u) + 31 * 44 + 40, 44);
    s += line(2, 'TASK [The certificate of the bank is there] ***', { on: 3, now: ['5@certificate'], wait: '@looks' }) + line(3, GR('ok: [web1]'), { on: 3, now: ['5@one'], wait: '@server' }) + line(4, GR('ok: [web2]'), { on: 3, now: ['5@two'], wait: '@server+260' });
    s += line(5, FLAT('+-----BEGIN CERTIFICATE-----'), { on: 4, now: ['4@lines'], wait: '@lines' }) + line(6, FLAT('+-----END CERTIFICATE-----'), { on: 4, now: ['4@lines'], wait: '@lines' }) + line(7, YE('changed: [web3]'), { on: 4, now: ['5@changed'], wait: '@different' });
    s += F.racks({ on: 0, now: ['1@each', '3@each'] }) + F.four(0, ['', '', null, ''], { on: 0 }) + F.four(1, ['', '', null, ''], { on: 0 }) + F.four(2, ['', '', null, ''], { on: 0 });
    [0, 1].forEach(function (i) { s += F.cell(i, 2, '', { on: 0, off: '3@server' }) + F.cell(i, 2, 'ok', { on: 3, now: ['5@ok'], wait: '@server' }) + F.badge(i, 'ok', { on: 3, wait: '@server' }); });
    s += F.cell(2, 2, 'miss', { on: 0, off: '3@wants' }) + F.cell(2, 2, 'plan', { on: 3, off: '6@still', now: ['3@wants', '5@changed'], wait: '@wants' }) + F.cell(2, 2, 'miss', { on: 6, now: ['6@still'], wait: '@still' }) + F.badge(2, 'to change', { on: 3, wait: '@change' }, 'changed');
    s += [0, 1, 2].map(function (i) { return F.badge(i, 'mistake?', { on: 1, off: 2, wait: '@each' }, 'bad'); }).join('');
    var D1 = function (a, b, o, c, o2) { return k.duo(X, 514, W, a, b, o, c, {}, o2); };
    s += D1('One mistake', 'It is on each server', { on: 1, off: 2, now: ['1@mistake'], wait: '@mistake' }, BAD, { on: 1, off: 2, wait: '@each' }) + D1('--check', 'Look, and say what you want to change', { on: 2, off: 4, now: ['3@check'], wait: '@option' }, NAVY, { on: 3, off: 4, wait: '@looks' }) + D1('--diff', 'Show the lines that are different', { on: 4, off: 5, now: ['4@diff'], wait: '@diff' }, NAVY, { on: 4, off: 5, wait: '@lines' }) + D1('The plan', 'web3 needs the certificate', { on: 5, off: 6, now: ['5@three'], wait: '@three' }, AMB) + D1('Check mode changes nothing', 'The file is still not on web3', { on: 6, off: 7, now: ['6@nothing'], wait: '@still' }, C.GREY[1]) + D1('Only web3, only the certificate', 'This is the plan that she wants', { on: 7, now: ['7@plan'], wait: '@plan' }, C.OK[1], { on: 7, wait: '@wants' });
    return k.typed({ s: s, dy: 0 }, 7);
  };

  // step 16: the real run. The old lines of the terminal go away when the next page comes
  S[16] = function () {
    k.dir = 'parcelpost'; k.shell = 'zsh';
    var s = '', X = 96, W = 680, y = function (i) { return 188 + i * 36; }, i, line = function (i, q, o, bad) { return t.cmd(X + 12, y(i), W - 24, q, Object.assign({ now: [] }, o), bad); }, ok = function (n) { return GR('ok: [web' + n + ']'); };
    s += t.term(X, 112, W, 376, 'The laptop of Grace', { on: 0, now: [] }) + t.typ('c15a', X + 12, y(0), W - 24, '$ ansible-playbook payments.yml', { on: 1, off: '3@tasks', now: ['1@command'], wait: 0 }, L(1, '@runs', 0), 46);
    s += line(1, 'PLAY [Payment servers] ***', { on: 2, off: '3@tasks', wait: 0 }) + line(2, 'TASK [Gathering Facts] ***', { on: 2, off: '3@tasks', now: ['2@facts'], wait: '@facts' }) + [2, 1, 3].map(function (n, j) { return line(3 + j, ok(n), { on: 2, off: '3@tasks', wait: L(2, '@asks', 0) + j * 200 }); }).join('');
    s += line(0, 'TASK [The package is installed] ***', { on: 3, off: 5, now: ['4@package'], wait: '@tasks' }) + [2, 3, 1].map(function (n, j) { return line(1 + j, ok(n), { on: 3, off: 5, wait: L(3, '@servers', 0) + j * 160 }); }).join('') + line(4, 'TASK [The setting is correct] ***', { on: 4, off: 5, now: ['4@setting'], wait: '@setting' }) + [3, 2, 1].map(function (n, j) { return line(5 + j, ok(n), { on: 4, off: 5, wait: L(4, '@setting', 0) + 200 + j * 160 }); }).join('');
    s += line(0, 'TASK [The certificate of the bank is there] ***', { on: 5, off: 6, now: ['5@certificate'], wait: 300 }) + line(1, ok(2), { on: 5, off: 6, now: ['5@two'], wait: '@ok' }) + line(2, ok(1), { on: 5, off: 6, now: ['5@two'], wait: '@two' }) + line(3, YE('changed: [web3]'), { on: 5, off: 6, now: ['5@changed'], wait: '@changed' });
    s += line(0, 'TASK [The service runs] ***', { on: 6, off: 7, wait: 300 }) + [1, 2, 3].map(function (n, j) { return line(1 + j, ok(n), { on: 6, off: 7, wait: 450 + j * 150 }); }).join('') + line(4, 'RUNNING HANDLER [Restart payments] ***', { on: 6, off: 7, now: ['6@handler'], wait: '@handler' }) + line(5, YE('changed: [web3]'), { on: 6, off: 7, now: ['6@three'], wait: '@restarts' });
    s += line(0, 'PLAY RECAP ***', { on: 7, now: ['7@recap'], wait: 300 }) + line(1, 'web1 : ' + GR('ok=5') + ' changed=0 unreachable=0 failed=0', { on: 7, now: ['8@zero'], wait: '@line' }) + line(2, 'web2 : ' + GR('ok=5') + ' changed=0 unreachable=0 failed=0', { on: 7, now: ['8@zero'], wait: '@line+160' }) + line(3, 'web3 : ' + GR('ok=6') + ' ' + YE('changed=2') + ' unreachable=0 failed=0', { on: 7, now: ['7@two'], wait: '@line+320' });
    // the servers: each task goes over all three
    s += F.racks({ on: 0, now: ['2@each'] });
    [0, 1, 2].forEach(function (q) { var d = '+' + q * 160;
      s += F.cell(q, 0, '', { on: 0, off: '4@package' + (q ? d : '') }) + F.cell(q, 0, 'ok', { on: 4, now: ['4@package'], wait: L(4, '@package', 0) + q * 160 }) + F.cell(q, 1, '', { on: 0, off: '4@setting' + (q ? d : '') }) + F.cell(q, 1, 'ok', { on: 4, now: ['4@setting'], wait: L(4, '@setting', 0) + q * 160 });
      s += q < 2 ? F.cell(q, 2, '', { on: 0, off: '5@ok' + (q ? d : '') }) + F.cell(q, 2, 'ok', { on: 5, now: ['5@ok'], wait: L(5, '@ok', 0) + q * 160 }) + F.cell(q, 3, '', { on: 0, off: '6@end' }) + F.cell(q, 3, 'ok', { on: 6, now: ['8@payment'], wait: '@end' }) : F.cell(2, 2, 'miss', { on: 0, off: '5@changed' }) + F.cell(2, 2, 'changed', { on: 5, now: ['5@changed', '7@file'], wait: '@changed' }) + F.cell(2, 3, '', { on: 0, off: '6@restarts' }) + F.cell(2, 3, 'changed', { on: 6, now: ['6@restarts', '7@restart'], wait: '@restarts' }, { text: 'Restarted', icon: 'restart' });
      s += F.badge(q, 'facts', { on: 2, off: 3, wait: '@asks' }, 'grey') + F.badge(q, q < 2 ? 'ok' : 'changed', { on: 5, off: '7@' + (q < 2 ? 'line' : 'two'), wait: q < 2 ? '@two' : '@changed' }) + F.badge(q, q < 2 ? 'changed=0' : 'changed=2', { on: 7, wait: q < 2 ? '@line' : '@two' }, q < 2 ? 'ok' : 'changed'); });
    var D1 = function (a, b, o, c, o2) { return k.duo(X, 514, W, a, b, o, c, {}, o2); };
    s += D1('The real run', 'The same command without --check and --diff', { on: 1, off: 2, now: ['1@real'], wait: '@without' }, NAVY) + D1('Facts', 'The system and the version of each server', { on: 2, off: 3, now: [], wait: '@facts' }, C.BLUE[1], { on: 2, off: 3, wait: '@system' }) + D1('One task after the other', 'Each one on all three servers', { on: 3, off: 5, now: ['3@order'], wait: '@order' }, C.BLUE[1], { on: 3, off: 5, wait: '@each' });
    s += D1('The laptop has the file', 'Only web3 needs it', { on: 5, off: 6, now: [], wait: 300 }, C.OK[1], { on: 5, off: 6, wait: '@three' }) + F.paper('p15', 'bank-ca.crt', { on: 5, off: '5@changed+200', wait: 300 });
    s += k.duoI('bell', X, 514, W, 'The handler', 'It restarts the service on web3', { on: 6, off: 7, now: ['6@handler'], wait: '@handler' }, {}, { on: 6, off: 7, wait: '@restarts' }) + D1('web3: two changes', 'The file and the restart', { on: 7, off: 8, now: ['7@changes'], wait: '@two' }, AMB, { on: 7, off: 8, wait: '@file' }) + D1('web1 and web2: zero changes', 'Nobody touched their service', { on: 8, now: ['8@zero'], wait: '@two' }, C.OK[1], { on: 8, wait: '@nobody' });
    return k.typed({ s: s, dy: 0, go: each(8, function (n, mv) { var a = [660, 561], b = F.at(2, 2), u; if (mv && n === 5) { u = L(5, '@changed', 0); k.fly('p15', mv, [[0, a, 1], [u - 800, a, 1, E], [u + 40, b, 1]]); } else k.fly('p15', false, [[0, n >= 5 ? b : a, 1]]); }) }, 8);
  };
})();
