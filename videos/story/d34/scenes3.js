/* Steps 7 to 10: the environment, the module, its inputs and its outputs. The module stands as a box with sockets in its wall. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, D = k.tokd, H = k.h34, o = H.o, each = H.each, mono = H.mono, ln = H.ln, IV = H.IV, E = 'cubic-bezier(.45,0,.2,1)', N0 = { on: 0, now: [] };
  var Q = function (s) { return D.s('"' + s + '"'); }, RES = function (a, b) { return D.k('resource') + ' ' + Q(a) + ' ' + Q(b) + ' {'; }; H.Q = Q; H.RES = RES;
  // a thing flies to its place in sentence b
  var fly = H.come = function (id, n, mv, b, at, from, ms, keep) { if (n === b && mv) k.fly(id, mv, [[0, from, keep ? 1 : 0], [at, from, keep ? 1 : 0], [at + 120, from, 1, E], [at + (ms || 800), [0, 0], 1]]); else k.fly(id, false, [[0, n < b ? from : [0, 0], n < b && !keep ? 0 : 1]]); };

  S[7] = function () {
    var s = '', X = [96, 664], W = 520, WHO = ['test', 'prod'], CH = [[['mailer-test', 158], ['8201', 104], ['db-test', 130]], [['mailer-prod', 158], ['8202', 104], ['db-prod', 130]]];
    WHO.forEach(function (q, i) { var x = X[i], c = i ? 'prod' : 'test', first = i ? '4@production' : '3@test';
      s += H.env(x, 92, W, 554, q, o(1, i ? '@copy' : '@environment', [first]), { sub: i ? 'for the customers' : 'for the engineers' });
      s += H.mail(x + 30, 146, 210, 150, q, o(1, '@system', i ? ['5@shape', '7@line'] : ['5@shape']), { z: 22 }) + H.db(x + 280, 146, 210, 150, q, o(1, '@system', ['5@shape']), { z: 24 }) + t.ar('M' + (x + 246) + ',221 H' + (x + 262), [x + 274, 221], o(1, '@system'), '#3F8F5F', { w: 5, k: .9 });
      s += part(H.face(x + 92, 432, 1.35, i ? 'cu10' : 'Peter'), KP(o(i ? 4 : 3, i ? '@customers' : '@engineers', [i ? '4@customers' : '3@engineers']))) + t.txt(x + 180, 356, i ? 'Frank, a customer' : 'Peter, an engineer', o(i ? 4 : 3, i ? '@customers' : '@engineers'), { s: 'font-size:26px;font-weight:700' });
      s += part('<rect class="hl" x="' + (x + 174) + '" y="372" width="332" height="64" rx="16"/><rect class="sheet" x="' + (x + 180) + '" y="378" width="320" height="52" rx="11"/>' + k.known('mail34', x + 208, 404, 34) + text(x + 234, 411, i ? 'frank@example.com' : 'test-inbox@example.com', { s: 'font-size:22px;font-weight:600' }), KP(o(i ? 4 : 3, i ? '@emails' : '@change', [i ? '4@emails' : '3@change', i ? '4@real' : '3@mistake'])));
      s += H.box(x + 20, 498, W - 40, 132, '', o(6, '@values', [])); ['name', 'port', 'database'].forEach(function (nm, j) { var cx = [x + 116, x + 266, x + 402][j], w = CH[i][j][1]; s += t.txt(cx, 534, ['the name', 'the port', 'the database'][j], o(6, ['@names', '@port', '@database'][j]), { a: 'middle', s: 'font-size:22px' }) + H.val(cx - w / 2, 554, CH[i][j][0], o(6, ['@names', '@port', '@database'][j], ['6' + ['@names', '@port', '@database'][j]]), c, { w: w, h: 50, z: 21 }); }); });
    s += H.box(196, 400, 430, 150, k.known('guardrail', 256, 475, 70) + text(312, 464, 'On GitHub', { s: 'font-size:28px;font-weight:700' }) + text(312, 502, 'A gate before a job', { s: 'font-size:25px' }), o(2, '@github', ['2@gate'], 3)) + H.box(654, 400, 430, 150, k.known('package', 714, 475, 70) + text(770, 464, 'Here', { s: 'font-size:28px;font-weight:700' }) + text(770, 502, 'One full copy', { s: 'font-size:25px' }), o(2, '@here', ['2@full'], 3));
    s += t.tag('The same shape', 640, 556, o(5, '@same', ['5@shape'], '6@values')) + part('<g class="own"><rect x="612" y="193" width="56" height="56" rx="28" fill="#3F8F5F" stroke="#fff" stroke-width="4"/><path d="M627,213 h26 M627,229 h26" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>', KP(o(5, '@same', [], '7@line')));
    s += H.link('M720,296 V322 H481 V296', [720, 296], [481, 296], o(7, '@one', []), '#B4553F') + t.no(600, 322, o(7, '@here'));
    return { s: s, dy: 0 };
  };

  S[8] = function () {
    k.dir = 'mailer'; var s = '', T, N = function (w, a, off) { return { on: 0, wait: w, now: a || [], off: off }; };
    T = k.tree([['m', 318, 122, N0, { name: 'mailer' }], ['m/envs', 206, 262, N0], ['m/envs/test', 146, 406, N0], ['m/envs/prod', 262, 406, N0], ['m/envs/test/main.tf', 146, 552, { on: 0, now: ['3@container'] }, { file: 1 }], ['m/envs/prod/main.tf', 262, 552, N0, { file: 1 }],
      ['m/modules', 452, 262, o(2, '@folder', ['2@folder', '1@module']), { state: 'good' }], ['m/modules/mailer', 452, 406, o(2, '@mailer', ['2@mailer', '4@folder']), { state: 'good' }], ['m/modules/mailer/main.tf', 384, 552, o(3, '@moves', ['3@blocks']), { file: 1, state: 'good' }], ['m/modules/mailer/mailer.pl', 502, 552, o(4, '@file', ['4@program']), { file: 1, state: 'good', id: 'pl8' }]], { z: 58, fs: 21 });
    s += T.s;
    s += H.box(596, 92, 588, 554, k.known('folder34', 890, 250, 170, { c: '#B08A3E' }) + H.mid(890, 420, 'A module', 46, 700) + H.mid(890, 474, 'A folder with Terraform files', 28, 500) + H.mid(890, 512, 'that another folder can use', 28, 500), o(1, '@module', ['1@folder'], '3@moves'));
    s += H.ed(596, 92, 588, 554, 'modules/mailer/main.tf', o(3, '@moves')) + [[10, RES('docker_image', 'mail'), 'i'], [11, '  name         = ' + Q('postgres:18'), 'i'], [12, '  keep_locally = ' + D.k('true'), 'i'], [13, '}', 'i'], [15, RES('docker_container', 'mail'), 'c'], [16, '  name    = ' + Q('mailer-test'), 'c', 1], [19, '  restart = ' + Q('unless-stopped'), 'c'], [21, '  env = [', 'c'], [22, '    ' + Q('SHOP_ENV=test') + ',', 'c', 1], [23, '    ' + Q('DB_HOST=db-test') + ',', 'c', 1], [24, '  ]', 'c'], [26, '  ports {', 'c'], [28, '    external = ' + D.n('8201'), 'c', 1], [29, '  }', 'c']].map(function (q, i) { return ln(i, q[0], q[1], o(3, q[2] === 'i' ? '@image' : '@container', (q[3] ? ['5@values', '6@values'] : []).concat(['3@' + (q[2] === 'i' ? 'image' : 'container')]))); }).join('');
    // two blocks move from one file into the other one
    [['image', '@image'], ['container', '@container']].forEach(function (q, i) { s += part('<g id="bl8' + i + '" class="own"><rect x="-62" y="-20" width="124" height="40" rx="10" fill="' + k.twoTone('#2F6FD8') + '" stroke="#fff" stroke-width="2"/><text x="0" y="7" text-anchor="middle" style="font-size:21px;font-weight:650;fill:#fff">' + q[0] + '</text></g>', { on: 3, cls: 'keep' }); });
    return { s: s, dy: 0, go: each(6, function (n, mv) { ['@image', '@container'].forEach(function (w, i) { if (n === 3 && mv) { var u = L(3, w, 0) - 350; k.fly('bl8' + i, mv, [[0, [146, 530], 0], [u, [146, 530], 0], [u + 140, [146, 530], 1, E], [u + 500, [268, 478], 1, 'linear'], [u + 860, [390, 530], 1], [u + 1060, [390, 530], 0]]); } else k.see('bl8' + i, 0); }); fly('pl8', n, mv, 4, L(4, '@file', 0), [0, 70], 700); }) };
  };

  S[9] = function () {
    var s = '', MX = 356, MY = 408, MW = 560, MH = 232, SX = MX, dash = function (y, id) { return y; };
    s += H.ed(96, 92, 440, 296, 'modules/mailer/variables.tf', { on: 0, now: ['1@inputs'] }) + [[D.k('variable') + ' ' + Q('env') + ' {', '1@variable'], ['  type = ' + D.f('string'), '2@word'], ['}', '1@variable'], ['', '1@variable'], [D.k('variable') + ' ' + Q('port') + ' {', '2@port'], ['  type = ' + D.f('number'), '2@port'], ['}', '2@port']].map(function (q, i) { return q[0] ? ln(i, 0, q[0], o(+q[1][0], q[1].slice(1), q[1] === '1@variable' ? [q[1], '2@env'] : [q[1]])) : ''; }).join('');
    s += H.ed(556, 92, 628, 296, 'modules/mailer/main.tf', N0) + ln(0, 15, RES('docker_container', 'mail'), N0) + ln(2, 21, '  env = [', N0) + ln(5, 24, '  ]', N0);
    [[1, 16, '  name    = ' + Q('mailer-test'), '  name    = ' + D.s('"mailer-') + IV + D.s('"'), 3, '@name'], [3, 22, '    ' + Q('SHOP_ENV=test') + ',', '    ' + D.s('"SHOP_ENV=') + IV + D.s('"') + ',', 3, '@values'], [4, 23, '    ' + Q('DB_HOST=db-test') + ',', '    ' + D.s('"DB_HOST=db-') + IV + D.s('"') + ',', 4, '@database'], [6, 28, '    external = ' + D.n('8201'), '    external = var.port', 2, '@port']].forEach(function (q) { s += ln(q[0], q[1], q[2], { on: 0, now: [], off: q[4] + q[5] }) + ln(q[0], q[1], q[3], o(q[4], q[5], [q[4] + q[5]].concat(q[1] === 23 ? ['6@name'] : [])), 'add'); });
    // the module as a box: two sockets in its left wall, and what it makes from them
    s += H.mod(MX, MY, MW, MH, { on: 0, now: ['3@module'] }, { in: 96 }) + H.sock(SX, MY + 104, 'env', o(1, '@inputs', ['1@inputs', '2@env'])) + H.sock(SX, MY + 180, 'port', o(1, '@inputs', ['1@inputs', '2@port']));
    s += t.txt(96, MY + 40, 'Values from outside', { on: 0, now: ['1@values'] , off: '5@give' }, { s: 'font-size:22px;font-weight:600' });
    var made = function (y, a, w, op, op2) { return part('<g class="own"><path d="M430,' + (MY + 104) + ' H476 V' + y + ' H506" fill="none" stroke="#C2A56B" stroke-width="4" stroke-linejoin="round"/></g>', KP(op)) + H.val(518, y - 26, a + '...', Object.assign({}, op, { off: '5@prod' }), '', { w: 226, h: 52, z: 24 }) + H.val(518, y - 26, a + 'prod', op2, 'ok', { w: 226, h: 52, z: 24 }); };
    s += made(MY + 104, 'mailer-', 0, o(3, '@mailer', ['3@mailer']), o(5, '@prod', ['5@prod'])) + made(MY + 180, 'db-', 0, o(4, '@d', ['4@name']), o(5, '@prod', ['5@database']));
    s += t.txt(760, MY + 112, 'its name', o(3, '@mailer'), { c: 'k' }) + t.txt(760, MY + 188, 'its database', o(4, '@d'), { c: 'k' });
    s += H.val(150, MY + 78, 'prod', o(5, '@give', ['5@word']), 'prod', { id: 'pr9', w: 104, h: 52, z: 26 }) + t.ar('M262,' + (MY + 104) + ' H276', [288, MY + 104], o(5, '@word'), '#2F6FD8', { w: 4 });
    s += H.db(960, MY + 60, 224, 118, 'prod', o(5, '@reads', ['5@production']), { z: 26 }) + t.ar('M926,' + (MY + 120) + ' H940', [954, MY + 120], o(5, '@reads'), '#3F8F5F', { w: 5, k: .9 });
    s += t.txt(1072, MY + 212, 'Nobody types it', o(6, '@nobody', ['6@nobody']), { a: 'middle', s: 'font-size:25px;font-weight:700;fill:#2B6B49' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { fly('pr9', n, mv, 5, L(5, '@give', 0), [-60, 0], 700); }) };
  };

  S[10] = function () {
    var s = '', MX = 400, MY = 96, MW = 430, MH = 268;
    s += H.mod(MX, MY, MW, MH, { on: 0, now: ['1@module', '5@inside'] }, { in: 88 }) + H.sock(MX, MY + 116, 'env', N0) + H.sock(MX, MY + 196, 'port', N0) + H.val(222, MY + 93, 'prod', N0, 'prod', { w: 104, h: 46 }) + H.val(222, MY + 173, '8202', N0, 'prod', { w: 104, h: 46 });
    s += part('<g opacity=".5">' + k.crate(496, MY + 78, 222, 72, 'image', { c: '#8A5C86', fs: 24 }) + k.crate(496, MY + 172, 222, 72, 'container', { fs: 24 }) + '</g>', KP({ on: 0, now: ['5@things'] }));
    // another folder looks, and stops at the wall
    s += H.box(884, MY, 300, MH, k.known('folder34', 946, MY + 66, 66) + H.big(990, MY + 60, 'Another', 26, 650) + H.big(990, MY + 92, 'folder', 26, 650) + H.big(910, MY + 172, 'What is', 27, 650) + H.big(910, MY + 206, 'in there?', 27, 650), o(1, '@another', ['1@another'], '2@outputs')) + t.ar('M874,' + (MY + 190) + ' H850', [838, MY + 190], o(1, '@see', [], '2@outputs'), '#B4553F', { a: 180, w: 5, k: .9 }) + t.no(1130, MY + 190, o(1, '@inside', [], '2@outputs'));
    s += H.sock(MX + MW, MY + 116, 'address', o(3, '@address', ['2@outputs', '3@address']), 1, 146) + H.sock(MX + MW, MY + 196, 'container', o(4, '@container', ['4@container']), 1, 162);
    s += H.box(934, MY + 6, 250, MH - 12, k.known('teashop', 1059, MY + 180, 80) + H.mid(1059, MY + 242, 'The shop', 25, 700), o(2, '@outputs', ['2@sees'])) + H.ghost(944, MY + 24, 230, 48, 'where?', o(2, '@outputs', [], '3@program'));
    s += H.val(944, MY + 24, 'localhost:8202', o(3, '@program', ['3@program']), 'ok', { id: 'ad10', w: 230, h: 48, z: 21 });
    s += H.ed(96, 386, 700, 260, 'modules/mailer/outputs.tf', o(2, '@gives', ['2@outputs'])) + [[1, D.k('output') + ' ' + Q('address') + ' {', 3, '@address'], [3, '  value = ' + D.s('"http://localhost:') + D.k('${') + 'var.port' + D.k('}') + D.s('"'), 3, '@port'], [4, '}', 3, '@address'], [6, D.k('output') + ' ' + Q('container') + ' {', 4, '@other'], [8, '  value = docker_container.mail.name', 4, '@name'], [9, '}', 4, '@other']].map(function (q, i) { return ln(i, q[0], q[1], o(q[2], q[3], [q[2] + q[3]])); }).join('').replace(/^/, '');
    s += H.box(816, 386, 368, 260, k.known('log', 1000, 470, 88) + H.mid(1000, 558, 'An output', 34, 700) + H.mid(1000, 600, 'what the module gives back', 24, 500), o(2, '@outputs', ['2@values'], '5@all')) + H.box(816, 386, 368, 260, k.known('lock34', 1000, 470, 88) + H.mid(1000, 558, 'The rest stays inside', 30, 700) + H.mid(1000, 600, 'Peter can change it later', 24, 500), o(5, '@all', ['5@inside', '5@change']));
    s += H.box(96, 386, 1088, 260, H.big(140, 500, 'The shop asks: where is the mail program?', 36, 700) + text(140, 554, 'The module knows it, but its walls are closed', { s: 'font-size:27px' }), o(1, '@shop', ['1@shop'], '2@outputs'));
    return { s: s, dy: 0, go: each(5, function (n, mv) { fly('ad10', n, mv, 3, L(3, '@program', 0), [-150, 60], 700); }) };
  };
})();
