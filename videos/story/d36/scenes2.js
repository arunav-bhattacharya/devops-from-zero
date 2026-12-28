/* Steps 6 to 10: Ansible on the laptop, the inventory, the first contact, one question to all, the module. The picture is the fleet (parts-fleet.js). The lines of the terminals are from a real run (redo/brief/runs/d36/film.log). */
(function () {
  var k = KIT, S = k.S, F = k.fleet, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)', GOOD = '#3F8F5F', BAD = '#B4553F', N4 = ['', '', '', ''], M4 = ['', '', 'miss', ''];
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var mono = function (x, y, s, z, c, a) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + (z || 21) + 'px' + (c ? ';fill:' + c : '') + '">' + s + '</text>'; };
  var GR = function (q) { return '<tspan fill="#5FD787">' + q + '</tspan>'; }, RD = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; };

  // step 6: the laptop, the three servers, SSH, a small program that goes there and comes back
  S[6] = function () {
    var s = '', i;
    s += t.who('Grace', 146, 174, .9, { on: 0, now: ['1@grace'] }, {}, 0) + t.txt(206, 164, 'The laptop of Grace', { on: 0, off: '2@called' }, B) + k.duo(206, 112, 400, 'Control node', 'The computer that runs Ansible', { on: 2, now: ['2@control'], wait: '@called' });
    s += F.laptop({ on: 0, off: '1@program', now: [] }, { word: 0 }) + F.laptop({ on: 1, now: ['1@ansible', '2@computer'], wait: '@program' });
    s += [0, 1, 2].map(function (q) { return F.ssh(q, { on: 3, now: ['3@ssh'], wait: L(3, '@reaches', 0) + q * 220 }); }).join('');
    s += F.racks({ on: 0, now: ['3@server', '6@server'] }) + F.all([N4, N4, M4], { on: 0 });
    s += t.tag('The same safe login as on Monday', 304, 560, { on: 3, off: 4, now: ['3@login'], wait: '@same' });
    s += F.badge(0, 'it runs', { on: 4, off: '4@answer', wait: '@runs' }, 'grey') + k.dot('m5a', 0, 'source') + k.dot('m5b', GOOD) + t.txt(304, 566, 'A small program goes to the server,', { on: 4, off: 5, wait: '@sends+300' }, { a: 'middle', s: 'font-size:23px' }) + t.txt(304, 598, 'and an answer comes back', { on: 4, off: 5, wait: '@answer' }, { a: 'middle', s: 'font-size:23px' });
    for (i = 0; i < 3; i++) s += F.badge(i, 'no Ansible', { on: 5, off: '5@needs', wait: L(5, '@servers', 0) }, 'grey') + F.badge(i, 'SSH + Python', { on: 5, wait: '@ssh' }, 'ok');
    s += k.duo(96, 530, 416, 'A server needs only two things', 'SSH and Python', { on: 5, off: 6, now: ['5@needs'], wait: '@needs' }, C.OK[1], {}, { on: 5, off: 6, wait: '@ssh' }) + k.duo(96, 530, 416, 'You can log in to it?', 'It is almost ready for Ansible', { on: 6, now: ['6@ready'], wait: '@log' }, C.OK[1], {}, { on: 6, wait: '@almost' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { k.along('m5a', F.way(0), mv && n === 4, L(4, '@sends', 0) - 100, 1300); k.along('m5b', F.way(0, { back: 1 }), mv && n === 4, L(4, '@answer', 0) - 100, 1200); }) };
  };

  // step 7: the inventory
  S[7] = function () {
    var s = '', X = 96, W = 470, y = function (i) { return 206 + i * 48; }, T = ['[web]', 'web1', 'web2', 'web3'], at = ['@brackets', '@three', '@three+260', '@three+520'];
    s += t.ide(X, 112, W, 312, 'inventory.ini', { on: 0, now: ['1@inventory', '2@file'] }, 'the list');
    s += part('<rect class="own" x="' + (X + 16) + '" y="' + (y(0) - 34) + '" width="' + (W - 32) + '" height="45" rx="8" fill="#2E4D89"/>', KP({ on: 2, off: 3, now: [], wait: '@brackets' })) + [1, 2, 3].map(function (i) { return part('<rect class="own" x="' + (X + 16) + '" y="' + (y(i) - 34) + '" width="' + (W - 32) + '" height="45" rx="8" fill="#2E4D89"/>', KP({ on: 3, off: 4, now: [], wait: at[i] })); }).join('');
    T.forEach(function (q, i) { s += part(mono(X + 34, y(i), i + 1, 26, '#7A7E85') + mono(X + 84, y(i), q, 32, i ? '#E4E6EA' : '#56A8F5'), Object.assign({ cls: 'keep' }, i ? { on: 1, wait: '@list' } : { on: 1, wait: '@list' })); });
    s += t.txt(X + W - 26, y(0), 'the group', { on: 2, wait: '@name' }, { a: 'end', s: 'font-size:23px;fill:#C9D6EE' }) + t.txt(X + W - 26, y(2), 'its servers', { on: 3, wait: '@servers' }, { a: 'end', s: 'font-size:23px;fill:#C9D6EE' });
    s += [0, 1, 2].map(function (i) { return F.ssh(i, { on: 3, now: [], wait: at[i + 1] }, { word: 0, x: X + W + 10, y: y(2) - 10, m: 660 }); }).join('');
    s += F.racks({ on: 0, now: ['3@servers', '4@three'] }) + F.all([N4, N4, M4], { on: 0 }) + F.group('web', { on: 3, wait: '@group' });
    s += part('<rect class="own" x="' + (X - 8) + '" y="104" width="' + (W + 16) + '" height="328" rx="24" fill="none" stroke="#7A5FB4" stroke-width="4"/>', KP({ on: 4, now: [], wait: '@all#2' }));
    s += k.duo(X, 454, W, 'Inventory', 'The list of the servers, a small text file', { on: 1, off: 4, now: ['1@inventory'], wait: '@called' }) + k.duo(X, 454, 226, 'web', 'Three servers', { on: 4, off: 6, now: ['4@web'], wait: '@web' }, '#2F6FD8') + k.duo(X + 244, 454, 226, 'all', 'The full file', { on: 4, off: 6, now: ['4@all'], wait: '@all#2' }, '#7A5FB4');
    // a fourth server, for one moment
    s += part(mono(X + 34, y(4), 5, 26, '#7A7E85') + mono(X + 84, y(4), 'web4', 32, '#9FB6DA'), KP({ on: 5, off: 6, now: [], wait: '@line' }));
    s += part('<g transform="translate(' + X + ' 562)">' + k.rack(226, 84, '', 'web4') + '</g>', KP({ on: 5, off: 6, now: [], wait: '@fourth' })) + t.txt(X + 250, 598, 'One line here,', { on: 5, off: 6, wait: '@line' }, { s: 'font-size:23px;font-weight:650' }) + t.txt(X + 250, 630, 'and each playbook knows it', { on: 5, off: 6, wait: '@each' }, { s: 'font-size:23px' });
    s += k.duo(X, 454, W, 'Without this list', 'A person must remember each server', { on: 6, now: ['6@without'], wait: '@without' }, '#C07F6E', {}, { on: 6, wait: '@person' });
    return { s: s, dy: 0 };
  };

  // step 8: ping and pong
  S[8] = function () {
    k.dir = 'parcelpost'; k.shell = 'zsh';
    var s = '', X = 96, W = 680, y = function (i) { return 184 + i * 33; }, line = function (i, q, o, bad) { return t.cmd(X + 12, y(i), W - 24, q, Object.assign({ now: [] }, o), bad); }, P = L(4, '@pong', 0), i;
    s += t.term(X, 112, W, 376, 'The laptop of Grace', { on: 0, now: [] }) + t.typ('c7a', X + 12, y(0), W - 24, '$ ansible all -m ansible.builtin.ping', { on: 1, now: ['1@command', '2@all'], wait: 0 }, L(1, '@asks', 0) - 500, 46);
    s += line(1, 'web1 | ' + GR('SUCCESS') + ' => {', { on: 4, wait: '@answers' }) + line(2, '    "changed": false,', { on: 4, wait: '@answers' }) + line(3, '    "ping": "' + GR('pong') + '"', { on: 4, now: ['4@pong'], wait: '@answers' }) + line(4, '}', { on: 4, wait: '@answers' });
    s += line(5, 'web3 | ' + GR('SUCCESS') + ' => {', { on: 4, now: ['5@order'], wait: '@answers+300' }) + line(6, '    "ping": "' + GR('pong') + '"', { on: 4, now: ['4@pong'], wait: '@answers+300' }) + line(7, 'web2 | ' + GR('SUCCESS') + ' => {', { on: 4, now: ['5@order'], wait: '@answers+600' }) + line(8, '    "ping": "' + GR('pong') + '"', { on: 4, now: ['4@pong'], wait: '@answers+600' });
    s += F.racks({ on: 0, now: ['2@each', '5@same'] }) + F.all([N4, N4, M4], { on: 0 });
    for (i = 0; i < 3; i++) s += F.badge(i, 'ping?', { on: 2, off: '3@login', wait: '@question' }, 'grey') + F.badge(i, 'login', { on: 3, off: '3@starts', wait: '@login' }, 'grey') + F.badge(i, 'login, Python', { on: 3, off: '4@answers' + (i ? '+' + [0, 600, 300][i] : ''), wait: '@starts' }, 'grey') + F.badge(i, 'pong', { on: 4, wait: L(4, '@answers', 0) + [0, 600, 300][i] }, 'ok');
    s += k.duo(X, 512, 330, 'all', 'Each server in the list', { on: 2, now: ['2@all'], wait: '@all' }, '#7A5FB4') + k.duo(X + 350, 512, 330, 'ping', 'The question', { on: 2, off: 3, now: ['2@ping'], wait: '@ping' }) + k.duo(X + 350, 512, 330, 'ping', 'A login, then Python starts', { on: 3, off: 4, now: ['3@ping'], wait: 300 }) + k.duo(X + 350, 512, 330, 'pong', 'SSH and Python work', { on: 4, off: 6, now: ['4@pong'], wait: '@pong' }, C.OK[1], {}, { on: 4, off: 6, wait: '@ssh' });
    s += k.duo(X + 350, 512, 330, 'web4: UNREACHABLE!', 'The others still answer', { on: 6, now: ['6@unreachable'], wait: '@off' }, BAD, {}, { on: 6, wait: '@other' });
    s += t.txt(X, 638, 'Ansible asks all servers at the same time', { on: 5, off: 6, wait: '@asks' }, { s: 'font-size:23px' });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 9: the question of Monday, for all servers
  S[9] = function () {
    k.dir = 'parcelpost'; k.shell = 'zsh';
    var s = '', X = 96, W = 680, y = function (i) { return 184 + i * 33; }, line = function (i, q, o, bad) { return t.cmd(X + 12, y(i), W - 24, q, Object.assign({ now: [] }, o), bad); }, FP = '/etc/parcelpost/bank-ca.crt';
    s += t.term(X, 112, W, 376, 'The laptop of Grace', { on: 0, now: [] }) + line(0, '$ ansible web \\', { on: 2, now: ['2@web'], wait: '@writes' }) + line(1, "    -a 'ls /etc/parcelpost/bank-ca.crt'", { on: 2, now: ['2@ls'], wait: '@linux' });
    s += line(2, 'web1 | CHANGED | rc=0 >>', { on: 4, now: ['4@one'], wait: '@one' }) + line(3, FP, { on: 4, now: ['4@file'], wait: '@one' }) + line(4, 'web2 | CHANGED | rc=0 >>', { on: 4, now: ['4@two'], wait: '@two' }) + line(5, FP, { on: 4, now: ['4@file#2'], wait: '@two' });
    s += line(6, RD('web3 | FAILED | rc=2 >>'), { on: 5, now: ['5@three'], wait: '@three' }, 1) + line(7, RD("ls: cannot access '" + FP + "':"), { on: 5, now: [], wait: '@answers' }, 1) + line(8, RD('No such file or directory'), { on: 5, now: ['5@no', '6@why'], wait: '@answers' }, 1);
    s += t.txt(X + 34, 204, 'The certificate: on each server?', { on: 1, off: '2@writes', wait: '@does' }, { s: 'font-size:28px;fill:#C9D6EE' });
    s += F.racks({ on: 0, now: ['1@server'] }) + F.four(0, ['', '', null, ''], { on: 0 }) + F.four(1, ['', '', null, ''], { on: 0 }) + F.four(2, ['', '', null, ''], { on: 0 });
    s += F.cell(0, 2, '', { on: 0, off: '4@one', now: ['1@certificate'] }) + F.cell(0, 2, 'ok', { on: 4, now: ['4@one'], wait: '@one' }) + F.cell(1, 2, '', { on: 0, off: '4@two', now: ['1@certificate'] }) + F.cell(1, 2, 'ok', { on: 4, now: ['4@two'], wait: '@two' }) + F.cell(2, 2, 'miss', { on: 0, now: ['1@certificate', '5@no', '6@problem'] });
    s += [0, 1, 2].map(function (i) { return F.badge(i, '?', { on: 1, off: ['4@one', '4@two', '5@three'][i], wait: '@does' }, 'grey'); }).join('') + F.badge(2, 'not there', { on: 5, wait: '@no' }, 'bad') + F.badge(0, 'has it', { on: 4, wait: '@one' }, 'ok') + F.badge(1, 'has it', { on: 4, wait: '@two' }, 'ok');
    s += k.duo(X, 512, 160, 'web', 'The group', { on: 2, off: 7, now: ['2@group'], wait: '@group' }, '#2F6FD8') + k.duo(X + 172, 512, 246, '-a', 'A Linux command', { on: 2, off: 7, now: ['2@linux'], wait: '@linux' }) + k.duo(X + 430, 512, 250, 'Ad-hoc command', 'You do not save it', { on: 3, off: 7, now: ['3@ad'], wait: '@ad' }, C.BLUE[1], {}, { on: 3, off: 7, wait: '@not' });
    s += k.duo(X, 512, W, 'A question repairs nothing', 'The certificate is still not on web3', { on: 7, now: ['7@nothing'], wait: '@question' }, '#C07F6E');
    return { s: s, dy: 0 };
  };

  // step 10: the module copy looks first
  S[10] = function () {
    var s = '', X = 96, W = 680, i, MX = [96, 332, 568], cap = ['a file', 'a service', 'a package'], nm = ['copy', 'service', 'apt'];
    s += t.who('Grace', 146, 184, 1.0, { on: 0, off: 2, now: ['1@grace'] }) + k.duo(236, 124, 400, 'By hand again?', 'Better: a helper that looks first', { on: 1, off: 2, now: ['1@helper'], wait: '@hand' }, C.BLUE[1], {}, { on: 1, off: 2, wait: '@helper' });
    nm.forEach(function (q, j) { var w = j ? { on: 4, wait: j === 1 ? '@service' : '@apt' } : { on: 2, wait: '@module' }; s += part('<rect class="hl" x="' + (MX[j] - 7) + '" y="105" width="222" height="122" rx="21"/>' + k.machine(MX[j], 112, q, .965), KP(Object.assign({ now: j ? [j === 1 ? '4@service' : '4@apt'] : ['2@module', '4@copy', '5@copy'] }, w))) + t.txt(MX[j] + 104, 254, 'for ' + cap[j], { on: 4, wait: ['@file', '@service#2', '@package'][j] }, { a: 'middle', s: 'font-size:22px' }); });
    s += t.txt(332, 158, 'A module: a small program', { on: 2, off: 4, wait: '@module' }, B) + t.txt(332, 192, 'for one job', { on: 2, off: 4, wait: '@one' }, { c: 'k' });
    s += k.duo(96, 290, 332, 'In Terraform', 'A folder with files', { on: 3, off: 4, now: ['3@terraform'], wait: '@terraform' }, C.GREY[1]) + k.duo(444, 290, 332, 'Here, in Ansible', 'A small program', { on: 3, off: 4, now: ['3@program'], wait: '@here' }, C.BLUE[1]);
    // what copy gets
    s += part('<rect class="hl" x="90" y="274" width="692" height="66" rx="16"/><rect class="sheet" x="96" y="280" width="680" height="54" rx="12"/>' + k.known('certificate', 124, 307, 34) + mono(150, 314, 'bank-ca.crt', 21), KP({ on: 5, now: ['5@gets'], wait: '@file' })) + t.ar('M298,307 H338', [350, 307], { on: 5, wait: '@place' }, NAVY) + part(mono(364, 314, '/etc/parcelpost/bank-ca.crt', 21), KP({ on: 5, now: [], wait: '@place' }));
    // two rows: the same file, no file
    var row = function (yy, server, same, o, w2) { var c = same ? GOOD : '#A87B1E', q = part('<rect class="hl" x="90" y="' + (yy - 6) + '" width="692" height="148" rx="17"/><rect class="sheet" x="96" y="' + yy + '" width="680" height="136" rx="13"/>' + text(122, yy + 38, server, B) + k.certPaper(200, yy + 14, .92) + text(256, yy + 0, '', {}) + '', KP(Object.assign({}, o, same ? { on: 5, wait: '@compares' } : { on: 6, wait: '@reports' }))) + (same ? part(k.certPaper(372, yy + 14, .92), KP(Object.assign({}, o, { now: [] }))) : '');
      q += part('<g class="own">' + (same ? '<path d="M314,' + (yy + 60) + ' h30 M314,' + (yy + 74) + ' h30" stroke="' + GOOD + '" stroke-width="6" stroke-linecap="round"/>' : '<path d="M314,' + (yy + 60) + ' h30 M314,' + (yy + 74) + ' h30 M338,' + (yy + 48) + ' l-18,38" stroke="' + BAD + '" stroke-width="5" stroke-linecap="round"/>') + '</g>', KP(Object.assign({}, o, { now: [] }, same ? {} : { off: '7@copies' })));
      if (!same) q += t.ar('M312,' + (yy + 67) + ' H344', [356, yy + 67], { on: 7, wait: '@copies' }, GOOD);
      return q + part('<g class="own"><rect x="500" y="' + (yy + 24) + '" width="246" height="54" rx="14" fill="' + (same ? '#D6EFDF' : '#FBE7B5') + '" stroke="' + c + '" stroke-width="2.200"/></g><text x="623" y="' + (yy + 63) + '" text-anchor="middle" style="font-size:34px;font-weight:700;fill:' + (same ? '#1F5B3E' : '#5E430A') + '">' + (same ? 'ok' : 'changed') + '</text>', KP({ on: o.on, now: [], wait: w2 })) + text0(623, yy + 112, same ? 'It changes nothing' : 'It copies the file', { on: o.on, wait: same ? '@changes' : '@copies' }); };
    var text0 = function (x, yy, q, o) { return t.txt(x, yy, q, o, { a: 'middle', s: 'font-size:22px' }); };
    s += row(352, 'web1', 1, { on: 6, now: ['6@same', '8@ok'], wait: '@same' }, '@ok') + row(504, 'web3', 0, { on: 7, now: ['7@different', '8@changed'], wait: '@file' }, '@changed');
    s += part('<rect class="own" x="372" y="518" width="88" height="106" rx="8" fill="#FBEAE4" stroke="#B4553F" stroke-width="2.200" stroke-dasharray="7 6"/>', KP({ on: 7, off: '7@copies', now: [], wait: '@there' })) + part('<g id="p9">' + k.certPaper(372, 518, .92) + '</g>', KP({ on: 7, now: [], wait: '@copies' }));
    s += F.racks({ on: 0, now: ['6@same'] }) + F.four(0, ['', '', null, ''], { on: 0 }) + F.four(1, ['', '', null, ''], { on: 0 }) + F.four(2, ['', '', null, ''], { on: 0 });
    for (i = 0; i < 2; i++) s += F.cell(i, 2, '', { on: 0, off: '6@ok' }) + F.cell(i, 2, 'ok', { on: 6, wait: '@ok' }) + F.badge(i, 'ok', { on: 6, wait: '@ok' });
    s += F.cell(2, 2, 'miss', { on: 0, now: ['7@there'] }) + F.badge(2, 'not yet', { on: 7, wait: '@changed' }, 'grey');   // the real copy comes in step 16
    return { s: s, dy: 0, go: each(8, function (n, mv) { if (mv && n === 7) { var u = L(7, '@copies', 0); k.fly('p9', mv, [[0, [-172, 0], 0], [u, [-172, 0], 0], [u + 60, [-172, 0], 1, E], [u + 760, [0, 0], 1]]); } else k.fly('p9', false, [[0, [0, 0], 1]]); }) };
  };
})();
