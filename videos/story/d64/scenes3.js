/* Steps 9 to 14: rotate, the session, the proof, the shop with no prices, the new value in the Secret, the secret store. */
(function () {
  var k = KIT, S = k.S, t = k.work, L = k.when, Z = k.d64, O = Z.O, C = Z.C, tx = Z.tx, mn = Z.mn, D = k.tokd, NEW6 = 'ae38d2••••', OLD = 'olive-pot-7703';

  S[9] = function () {
    k.dir = 'access'; var s = '';
    // the list of the database
    s += Z.db(96, 112, 440, 318, 'Database', O(0, 0, { off: 4, n: ['1@database'] }), { r: 32 });
    s += Z.sheet(116, 236, 400, 132, tx(136, 272, 'Name', 21, 0, 650, C.MUT) + tx(240, 272, 'Password', 21, 0, 650, C.MUT) + '<path d="M132,286 H500" stroke="#E3E7EF" stroke-width="1.600"/>' + mn(136, 333, 'shop', 23), O(1, '@list', { off: 4, h: 1 })) + Z.p('<g id="l9-o">' + Z.pillArt(374, 326, OLD, 'old', 20) + '</g><g id="l9-n" opacity="0">' + Z.pillArt(374, 326, '••••••••••••••', 'new', 20) + '</g>', O(1, '@password', { off: 4 }));
    s += Z.whatif(316, 462, O(2, '@change', { off: 4 }), 'The plan');
    s += Z.t(620, 156, 'Only this list opens the door', O(1, '@only', { off: 3 }), 27, 0, 650) + Z.p([0, 1, 2, 3].map(function (i) { return Z.pillArt(760 + (i % 2) * 280, 240 + Math.floor(i / 2) * 70, OLD, 'old'); }).join(''), O(2, '@copies', { off: '2@worth' })) + Z.p([0, 1, 2, 3].map(function (i) { return Z.pillArt(760 + (i % 2) * 280, 240 + Math.floor(i / 2) * 70, OLD, 'ended'); }).join('') + tx(900, 388, 'All copies: worth nothing', 25, 'middle', 650, C.OKT), O(2, '@worth', { off: 3 }));
    // rotate
    s += Z.p(Z.R(620, 232, 282, 60, 12, '#FBE4DC', C.BAD, 2.2) + tx(761, 270, 'Old password', 24, 'middle', 650, C.BADT), O(3, '@old', { off: 4 })) + Z.p(Z.ln('M902,206 V318', '#1F2A44', 4) + tx(902, 346, 'The old one ends', 22, 'middle', 650), O(3, '@end', { off: 4 })) + Z.p(Z.R(902, 232, 282, 60, 12, '#DDF0E3', C.OK, 2.2) + tx(1043, 270, 'New password', 24, 'middle', 650, C.OKT), O(3, '@new', { off: 4 })) + Z.p('<path class="own" d="M620,376 H1180 m-12,-8 l12,8 l-12,8" fill="none" stroke="#8794AE" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>' + tx(1184, 408, 'Time', 21, 'end', 600, C.MUT), O(3, '@old', { off: 4 }));
    s += Z.p(k.known('restart', 832, 156, 50) + tx(868, 168, 'Rotate', 36, 0, 700), O(3, '@rotate', { off: 4 }));
    // a program that tries words
    var W = ['apple', 'garden', 'lemon', 'window', 'olive', 'pot'];
    s += Z.sheet(96, 112, 1088, 150, tx(124, 150, 'A program tries all words', 25, 0, 700), O(4, '@word', { h: 1, off: 5 }));
    W.forEach(function (q, i) { var x = 124 + i * 176; s += Z.p(Z.R(x, 176, 156, 58, 12, i > 3 ? '#FBE4DC' : '#F4F7FC', i > 3 ? C.BAD : C.GR, 2) + tx(x + 78, 213, q, 25, 'middle', 650, i > 3 ? C.BADT : 0), O(4, L(4, '@program', 0) + i * 260, { off: 5 })); });
    s += Z.word(1010, 144, 'Found', 'bad', O(4, L(4, '@program', 0) + 1600, { off: 5 }), 23);
    s += Z.sheet(96, 292, 1088, 138, tx(124, 330, 'No word: characters with no order', 25, 0, 700, C.OKT) + mn(124, 394, 'ae38d2' + '•'.repeat(18), 38, 0, 700, C.OKT), O(4, '@fast', { off: 5 }));
    s = '<g transform="translate(0 62)">' + s + '</g>';      // these sentences have the page alone
    // the folders
    s += Z.sheet(96, 112, 1088, 300, k.known('key', 176, 206, 88) + tx(246, 198, 'openssl', 32, 0, 700) + tx(246, 236, 'makes a random password', 25, 0, 600), O(5, '@openssl', { h: 1, off: 6 })) + Z.p(mn(136, 326, 'ae38d2' + '•'.repeat(18), 50, 0, 700, C.OKT), O(5, '@random', { off: 6 })) + Z.p(tx(136, 378, '24 characters', 25, 0, 650) + tx(366, 378, 'The film shows only the first six', 22, 0, 600, C.MUT), O(5, '@twenty', { off: 6 }));
    s += k.folder(96, 112, 420, 230, 'keys', O(7, 0, {})) + Z.p(Z.pillArt(306, 262, NEW6, 'new', 24) + tx(306, 208, 'shop-db.env', 23, 'middle', 650), O(7, 0));
    s += k.folder(664, 112, 520, 230, 'keys', O(6, '@file', { h: 1, off: 7 })) + Z.p(tx(924, 208, 'shop-db.env', 23, 'middle', 650) + Z.pillArt(924, 262, NEW6, 'new', 24), O(6, '@file', { off: 7 }));
    s += k.folder(96, 112, 520, 230, 'access', O(6, '@project', { off: 7 })) + Z.p(k.known('git', 180, 236, 64) + tx(230, 232, 'The project folder', 24, 0, 650) + tx(230, 264, 'Git keeps all of it', 23, 0, 600, C.MUT), O(6, '@project', { off: 7 }));
    s += Z.word(924, 380, 'Never in Git', 'ok', O(6, '@never', { off: 7 }), 25);
    s += t.ar('M534,240 H780', [794, 240], O(7, '@gives'), C.NAVY) + Z.word(664, 192, 'set-password.sh', '', O(7, '@script'), 25) + Z.db(812, 112, 372, 230, 'Database', O(7, '@database', { h: 1 }), { r: 28 });
    var T = Z.term(96, 470, 1088, 164, 'Daniel’s terminal', O(5, 0)); s += T.s + T.idle('5@random', 5) + T.l(0, '$ echo "DB_PASSWORD=$(openssl rand -hex 12)" &gt; ~/keys/shop-db.env', O(5, '@random', { h: 1, n: ['6@file'] })) + T.typ('c9', 1, '$ ./set-password.sh ~/keys/shop-db.env', O(7, 0), L(7, '@small', 0) - 200, 44);
    return k.typed({ s: s, dy: 0, go: Z.each(7, function (n, mv) { Z.pick('l9-', ['o', 'n'], mv && n === 2, n < 2 || (mv && n === 2) ? 'o' : 'n', mv && n === 2 ? [[L(2, '@password', 0), 'n']] : []); }) }, 7);
  };

  S[10] = function () {
    k.dir = 'access'; var s = '', DX = 470, Y = 112, H = 316;
    s += Z.room(DX, Y, 714, H, 0, '', O(0, 0)) + Z.p(k.known('database', DX + 50, Y + 32, 36) + tx(DX + 78, Y + 41, 'Database', 25, 0, 650), O(0, 0));
    s += Z.p(Z.R(DX - 12, Y, 24, 96, 6, '#8896AE', '#5F6F8C', 2) + Z.R(DX - 12, Y + 220, 24, H - 220, 6, '#8896AE', '#5F6F8C', 2) + tx(DX - 30, Y + 60, 'The door', 23, 'end', 650), O(0, 0, { n: ['2@door'] }));
    s += Z.p('<g id="p10-o">' + Z.pillArt(262, Y + 158, OLD, 'old', 24) + '</g><g id="p10-n" opacity="0">' + Z.pillArt(262, Y + 158, '••••••••••••••', 'new', 24) + '</g>', O(0, 0)) + Z.t(262, Y + 218, 'It opens the door', O(0, 0), 22, 'middle', 600, C.MUT);
    s += Z.p('<g id="l10-l">' + Z.listArt('l10', 900, Y + 74, 260, { H: 50, start: 'bbbb' }) + '</g>', O(0, 0));
    s += Z.whatif(172, Y + 24, O(1, '@what', { off: '6@this' }));
    s += Z.p('<g id="x10">' + k.ident.strangerArt(610, Y + 158, 1.35) + tx(610, Y + 252, 'Already inside', 23, 'middle', 650) + '</g>', O(1, '@inside', { off: '6@this' })) + Z.p(Z.ln('M684,' + (Y + 158) + ' H888', C.BAD, 5), O(1, '@inside', { off: '5@ends' }));
    s += Z.word(788, Y + 112, 'One more order', 'bad', O(3, '@send', { off: '5@ends' }), 23) + Z.word(788, Y + 204, 'Answer', 'bad', O(3, '@order', { off: '5@ends' }), 23);
    s += Z.t(262, Y + 280, 'Asked only here', O(2, '@asks', { off: 5 }), 25, 'middle', 700);
    s += Z.p(Z.ln('M700,' + (Y + 158) + ' H750 M826,' + (Y + 158) + ' H880', '#A9B3C4', 5, '10 10') + k.tick(788, Y + 158), O(5, '@ends', { off: '6@this' }));
    [['The stranger is already inside', 1, '@already'], ['The password is asked only at the door', 2, '@door'], ['A person inside can send the next order', 3, '@send']].forEach(function (q, i) { s += Z.sheet(96, 462, 1088, 110, k.known(['person', 'key', 'database'][i], 160, 517, 60) + tx(214, 528, q[0], 31, 0, 700), O(q[1], q[2], { off: q[1] + 1 })); });
    // the session on a line of time
    s += Z.sheet(96, 452, 1088, 92, tx(124, 507, 'Session', 30, 0, 700), O(4, '@time', { off: 6 })) + Z.p(Z.R(420, 478, 560, 40, 10, '#4F7DB8') + '<circle class="own" cx="420" cy="498" r="13" fill="#fff" stroke="#1F3A78" stroke-width="5"/>' + tx(396, 506, 'Sign-in', 23, 'end', 650), O(4, '@sign', { off: 6 })) + Z.p('<circle class="own" cx="980" cy="498" r="13" fill="#fff" stroke="#1F3A78" stroke-width="5"/>' + tx(1006, 506, 'End', 23, 0, 650), O(4, '@end', { off: 6 }));
    s += Z.sheet(96, 562, 1088, 78, k.tick(130, 601) + tx(160, 610, 'The script also ends each open session of the name shop', 26, 0, 650), O(5, '@script', { off: 6 }));
    var T = Z.term(96, 470, 1088, 164, 'Daniel’s terminal', O(6, 0)); s += T.s + T.l(0, '$ ./set-password.sh ~/keys/shop-db.env', O(6, 0)) + T.l(1, Z.gd('0') + ' open sessions ended', O(6, '@many', { n: ['6@nobody'] })) + T.l(2, 'The user shop has a new password.', O(6, '@many'));
    s += Z.word(610, Y + 158, 'Nobody inside', 'ok', O(6, '@nobody'), 26);
    return { s: s, dy: 0, go: Z.each(6, function (n, mv) { var a = L(2, '@password', 0), u = L(5, '@ends', 0) + 300; Z.pick('p10-', ['o', 'n'], mv && n === 2, n < 2 || (mv && n === 2) ? 'o' : 'n', mv && n === 2 ? [[a + 200, 'n']] : []);
      if (mv && n === 5) Z.go('x10', mv, [[0, [0, 0], 1], [u, [0, 0], 1], [u + 500, [0, 60], 0]]); else k.see('x10', n < 5); }) };
  };

  S[11] = function () {
    k.dir = 'access'; var s = '', T = Z.term(96, 112, 780, 348, 'Daniel’s terminal', O(0, 0)), P = [['olive tree', 1, 89], ['lemon tree', 1, 64], ['lavender  ', 1, 6], ['rosemary  ', 1, 4]];
    s += T.s + T.l(0, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">access</tspan>', O(0, 0, { off: 2 }));
    s += T.l(0, '$ ./sign-in.sh ~/keys/shop-db-old.env', O(2, '@signs', { off: 4, h: 1 })) + T.l(1, 'psql: error: connection to server at', O(3, '@database', { off: 4 })) + T.l(2, '"db.greenleaf.example" ...', O(3, '@database', { off: 4 })) + T.l(3, Z.rd('FATAL:  password authentication failed for user "shop"'), O(3, '@authentication', { off: 4, h: 1 }));
    s += T.l(0, '$ ./sign-in.sh ~/keys/shop-db.env', O(4, '@new', { h: 1 }));
    ['   plant    | euros', '------------+-------'].concat(P.map(function (q) { return ' ' + q[0] + ' |     ' + q[1]; })).forEach(function (q, i) { s += T.l(i + 1, q.replace('------------+-------', k.apart('------------+-------')), O(4, i < 2 ? '@sees' : '@four')); });
    s += T.l(7, '$ ./admin.sh &lt; prices.sql', O(5, '@loads', { h: 1 }));
    s += Z.face('daniel', 1032, 400, 2.3, O(1, 0, { off: 4 }), {}, 'Daniel') + Z.word(1032, 142, 'He plays the stranger', 'sand', O(1, '@plays', { off: 4 }), 23);
    s += Z.sheet(96, 496, 1088, 110, k.tick(150, 551) + tx(186, 562, 'This is the answer that he wants', 31, 0, 700, C.OKT), O(3, '@answer', { off: 4 }), { c: '#EAF5EE', s: C.OK });
    s += Z.sheet(908, 112, 276, 348, k.known('database', 944, 148, 38) + tx(972, 157, 'In the database', 23, 0, 650), O(4, '@sees')) + Z.list('l11', 926, 190, 240, O(4, '@sees', { n: ['5@costs'] }), { H: 60, start: 'bbbb' });
    // the history stays, its power ends
    s += Z.sheet(96, 484, 1088, 150, tx(124, 530, 'The history', 26, 0, 700), O(6, '@old')) + Z.p(Z.histArt(420, 560, 130, { bare: 1, r: 19 }) + Z.dotAt(420, 560, C.BAD, 12), O(6, '@old')) + Z.t(124, 562, 'It is still in there', O(6, '@stands'), 23, 0, 600) + Z.pill(1024, 560, OLD, 'ended', O(6, '@history'), 23) + Z.p(k.tick(944, 606) + tx(968, 614, 'It opens nothing', 23, 0, 700, C.OKT), O(6, '@nothing'));
    return { s: s, dy: 0, go: Z.each(6, function (n, mv) { var a = L(5, '@list', 0) + 200; Z.listTo('l11', mv && n === 5, n < 5 || (mv && n === 5) ? 'bbbb' : 'gggg', mv && n === 5 ? [[a, 'gbbb'], [a + 260, 'ggbb'], [a + 520, 'gggb'], [a + 780, 'gggg']] : []); }) };
  };

  // the page of the shop
  var shopPage = function (x, y, w, h, body, o) { return Z.sheet(x, y, w, h, Z.R(x, y, w, 46, 14, '#EAF1E6') + Z.R(x, y + 30, w, 16, 0, '#EAF1E6') + k.known('greenleaf', x + 26, y + 23, 30) + tx(x + 48, y + 31, 'Greenleaf', 22, 0, 700) + body, o); };

  S[12] = function () {
    var s = '', CX = 96, CY = 262, CW = 706, CH = 378, BX = 124, PX = 460, DX = 900;
    s += shopPage(96, 112, 520, 128, tx(120, 206, 'No price now. Please come back later.', 24, 0, 650, C.BADT), O(2, 0)) + shopPage(200, 210, 880, 270, k.known('alarm', 290, 366, 86) + tx(366, 360, 'No price now.', 42, 0, 700, C.BADT) + tx(366, 414, 'Please come back later.', 36, 0, 650, C.BADT), O(1, 0, { off: 2, n: ['1@prices'] }));
    s += Z.room(CX, CY, CW, CH, 'cluster', 'Cluster', O(2, '@cluster', { h: 1 }));
    s += Z.db(DX, CY + 30, 284, 230, 'Database', O(2, 0), { r: 26 });
    [0, 1].forEach(function (i) { var y = CY + 74 + i * 146; s += Z.pod(PX, y, 310, 130, 'shop', O(2, L(2, '@computers', 0) + i * 300, { n: ['3@there'] }), '') + Z.p(Z.pillArt(PX + 155, y + 88, OLD, 'old', 21), O(3, '@old')); });
    s += t.ar('M' + (PX + 320) + ',' + (CY + 138) + ' H' + (DX - 34), [DX - 22, CY + 138], O(3, '@signs'), C.BAD) + Z.p(k.xmark(DX - 6, CY + 138), O(3, '@closes')) + Z.p(Z.R(DX - 16, CY + 92, 14, 32, 4, '#8896AE') + Z.R(DX - 16, CY + 152, 14, 32, 4, '#8896AE') + tx(DX + 142, CY + 180, 'The door is closed', 23, 'middle', 650, C.BADT), O(3, '@closes'));
    s += Z.box(BX + 14, CY + 126, 250, 130, O(4, '@box', { h: 1, n: ['4@secret', '5@text', '6@box'] })) + Z.p(Z.pillArt(BX + 139, CY + 218, OLD, 'old', 20), O(4, '@password'));
    [0, 1].forEach(function (i) { var y = CY + 139 + i * 146; s += t.ar('M' + (BX + 272) + ',' + (CY + 190) + ' C' + (BX + 306) + ',' + (CY + 190) + ' ' + (PX - 50) + ',' + y + ' ' + (PX - 20) + ',' + y, [PX - 8, y], O(4, '@starts'), C.SEC); });
    s += Z.t(BX + 139, CY + 292, 'Read when it starts', O(4, '@starts'), 22, 'middle', 600);
    // base64
    s += Z.sheet(640, 112, 544, 128, tx(664, 146, 'base64: other characters', 23, 0, 700) + tx(1160, 146, 'Example', 20, 'end', 600, C.MUT), O(5, '@written', { h: 1, off: 6 })) + Z.p(Z.R(664, 164, 150, 52, 10, '#F4F7FC', C.GR, 2) + mn(739, 198, 'hello', 24, 'middle') + Z.R(930, 164, 230, 52, 10, '#F4F7FC', C.GR, 2) + mn(1045, 198, 'aGVsbG8=', 24, 'middle') + Z.ln('M836,190 H908 M846,182 l-10,8 l10,8 M898,182 l10,8 l-10,8', C.NAVY, 3.4), O(5, '@base', { off: 6 }));
    s += Z.word(BX + 139, CY + 336, 'No lock', 'bad', O(5, '@lock'), 23);
    s += Z.sheet(640, 112, 544, 128, tx(664, 150, 'Who can open the box?', 25, 0, 700), O(6, '@safe', { h: 1 })) + Z.p([0, 1, 2].map(function (i) { return k.known('person', 690 + i * 66, 198, 48); }).join('') + tx(888, 210, '...', 30, 0, 700), O(6, '@people')) + Z.ask(1130, 188, 30, O(6, '@open'), C.SAND);
    return { s: s, dy: 0 };
  };

  S[13] = function () {
    k.dir = 'access'; var s = '', TW = 730, T = Z.term(96, 112, TW, 408, 'Daniel’s terminal', O(0, 0)), RX = 858, RW = 314, py = function (i) { return 262 + i * 126; };
    s += T.s + T.idle('1@puts'); ['$ kubectl create secret generic shop-db -n shop \\', '    --from-env-file="$HOME/keys/shop-db.env" \\', '    --dry-run=client -o yaml | kubectl apply -f -'].forEach(function (q, i) { s += T.l(i, q, O(1, '@puts', { h: 1 })); });
    s += T.l(3, 'secret/shop-db configured', O(1, '@secret', { h: 1 }));
    s += T.l(5, '$ kubectl rollout restart deployment/shop -n shop', O(4, '@tells', { h: 1 })) + T.l(6, 'deployment.apps/shop restarted', O(4, '@restart')) + T.l(8, '$ curl localhost:8000/price/olive-tree', O(5, '@reads')) + T.l(9, Z.gd('olive tree: 89 euros'), O(5, '@olive', { h: 1 }));
    s += Z.room(RX - 12, 112, RW + 24, 408, 0, '', O(0, 0)) + Z.box(RX + 8, 146, RW - 16, 96, O(0, 0, { n: ['1@secret'] }), { inner: '<g id="b13-o">' + Z.pillArt(RX + RW / 2, 218, OLD, 'old', 20) + '</g><g id="b13-n" opacity="0">' + Z.pillArt(RX + RW / 2, 218, NEW6, 'new', 20) + '</g>' });
    [0, 1].forEach(function (i) { ['o', 'n'].forEach(function (q) { s += Z.p(Z.g('p13' + i + q, k.podOpen(RX, py(i), RW, 116, 'shop', { state: q === 'n' ? 'new' : '' }) + Z.pillArt(RX + RW / 2, py(i) + 80, q === 'n' ? NEW6 : OLD, q === 'n' ? 'new' : 'old', 20)), O(0, 0)); }); });
    // the order of the Deployment stands under the terminal
    s += shopPage(96, 536, 730, 104, tx(120, 618, 'No price now. Please come back later.', 24, 0, 650, C.BADT), O(2, '@still', { off: 3 })) + k.duoI('deployment', 96, 540, 730, 'Deployment shop, a written order', 'Run two copies of the shop', O(3, '@order', { h: 1, off: 5 }), {}, O(3, '@two', { off: 5 }));
    s += Z.word(1023, 580, 'They keep the old value', 'bad', O(2, '@running', { off: 3 }), 23) + Z.word(1023, 580, '2 copies', '', O(3, '@two', { off: '4@start' }), 25);
    s += shopPage(96, 536, 730, 104, tx(120, 618, 'olive tree: 89 euros', 25, 0, 700, C.OKT), O(5, '@olive', { off: 6 }));
    s += Z.sheet(96, 540, 1088, 100, '', O(6, 0)) + Z.p(Z.R(120, 566, 440, 48, 10, '#DDF0E3', C.OK, 2) + tx(340, 598, 'Prices', 23, 'middle', 650, C.OKT) + Z.R(560, 566, 160, 48, 0, '#EDF0F5', '#8794AE', 2) + tx(640, 598, 'No prices', 23, 'middle', 650) + Z.R(720, 566, 440, 48, 10, '#DDF0E3', C.OK, 2) + tx(940, 598, 'Prices', 23, 'middle', 650, C.OKT), O(6, '@leak'));
    return { s: s, dy: 0, go: Z.each(6, function (n, mv) { var a = L(1, '@secret', 0), u = L(5, '@start', 0); Z.pick('b13-', ['o', 'n'], mv && n === 1, n < 1 || (mv && n === 1) ? 'o' : 'n', mv && n === 1 ? [[a, 'n']] : []);
      [0, 1].forEach(function (i) { var b = u + i * 900; if (mv && n === 5) { Z.go('p13' + i + 'o', mv, [[0, [0, 0], 1], [b, [0, 0], 1], [b + 300, [0, 20], 0]]); Z.go('p13' + i + 'n', mv, [[0, [0, -18], 0], [b + 300, [0, -18], 0], [b + 750, [0, 0], 1]]); } else { k.see('p13' + i + 'o', n < 5); k.see('p13' + i + 'n', n >= 5); } }); }) };
  };

  S[14] = function () {
    var s = '', i, SX = 96, SW = 330, CX = 560, CW = 624;
    for (i = 0; i < 10; i++) s += Z.p(k.known('key', 140 + (i % 5) * 92, 200 + Math.floor(i / 5) * 92, 62), O(1, i ? L(1, '@ten', 0) + i * 70 : 0, { off: 2 }));
    s += Z.t(324, 380, 'One password', O(1, 0, { off: '1@ten' }), 26, 'middle', 650) + Z.t(324, 380, 'Ten passwords', O(1, '@ten', { off: 2 }), 28, 'middle', 700);
    for (i = 0; i < 5; i++) s += t.laptop(740 + (i % 3) * 156, i < 3 ? 160 : 300, 116, O(1, i ? L(1, '@five', 0) + i * 90 : '@laptop', { off: 2 }), i ? tx(740 + (i % 3) * 156 + 58, (i < 3 ? 160 : 300) + 48, '?', 32, 'middle', 700, C.SAND) : k.known('key', 798, 195, 42));
    s += Z.t(934, 446, 'Five laptops', O(1, '@five', { off: 2 }), 28, 'middle', 700) + Z.word(640, 540, 'Who has which one?', 'sand', O(1, '@which', { off: 2 }), 34);
    // the store
    s += k.ident.safe(SX, 112, SW, 232, O(2, '@store', { h: 1, n: ['6@place'] })) + Z.t(SX + SW / 2, 386, 'Secret store', O(2, '@secret'), 27, 'middle', 700) + Z.p('<g id="b14-o">' + Z.pillArt(SX + 132, 228, '••••••••', 'blue', 20) + '</g><g id="b14-n" opacity="0">' + Z.pillArt(SX + 132, 228, '••••••••', 'new', 20) + '</g>', O(2, '@safe'));
    s += Z.sheet(CX, 112, CW, 232, k.known('log', CX + 34, 146, 38) + tx(CX + 62, 155, 'Who read which one?', 25, 0, 700), O(2, '@writes', { off: 4, h: 1 })) + Z.p([['Daniel', 'shop-db', '10:02'], ['The shop', 'shop-db', '10:05'], ['A pipeline', 'registry', '11:40']].map(function (q, i) { var y = 212 + i * 46; return tx(CX + 34, y, q[0], 24) + mn(CX + 260, y, q[1], 23) + tx(CX + CW - 30, y, q[2], 24, 'end'); }).join('') + tx(CX + CW - 30, 153, 'Example', 20, 'end', 600, C.MUT), O(2, '@who', { off: 4 }));
    ['Vault', 'OpenBao', 'Large clouds'].forEach(function (q, i) { s += Z.sheet(96, 412 + i * 76, SW, 62, k.known(i < 2 ? 'key' : 'cloud', 134, 443 + i * 76, 40, i ? 0 : { c: '#4B4F6E' }) + tx(170, 452 + i * 76, q, 25, 0, 650), O(3, ['@vault', '@openbao', '@clouds'][i], { h: 1 })); });
    // the small program in the cluster
    s += Z.room(CX, 112, CW, 232, 'cluster', 'Cluster', O(4, '@cluster')) + Z.sheet(CX + 28, 190, 210, 112, k.known('restart', CX + 70, 246, 50) + tx(CX + 104, 240, 'Small', 23, 0, 650) + tx(CX + 104, 268, 'program', 23, 0, 650), O(4, '@program', { h: 1 })) + Z.box(CX + 356, 196, 240, 112, O(4, '@secret', { h: 1 })) + Z.p('<g id="c14-o">' + Z.pillArt(CX + 476, 276, '••••••••', 'blue', 20) + '</g><g id="c14-n" opacity="0">' + Z.pillArt(CX + 476, 276, '••••••••', 'new', 20) + '</g>', O(4, '@value'));
    s += t.ar('M' + (CX + 20) + ',246 H' + (SX + SW + 26), [SX + SW + 14, 246], O(4, '@asks'), C.NAVY, { a: 180 }) + t.ar('M' + (CX + 246) + ',246 H' + (CX + 336), [CX + 350, 246], O(4, '@copies'), C.SEC);
    s += Z.sheet(CX, 372, CW, 192, k.known('git', CX + 34, 406, 38) + tx(CX + 62, 415, 'In Git', 25, 0, 700), O(5, '@git', { h: 1 })) + Z.p(tx(CX + 34, 474, 'Name', 23, 0, 600, C.MUT) + mn(CX + 150, 474, 'shop-db', 25, 0, 700) + k.tick(CX + 300, 466), O(5, '@name')) + Z.p(tx(CX + 34, 526, 'Value', 23, 0, 600, C.MUT) + Z.R(CX + 150, 494, 240, 48, 10, '#fff', '#A9B9D6', 2, '8 7') + tx(CX + 412, 526, 'Never here', 23, 0, 650, C.OKT), O(5, '@never'));
    s += Z.word(CX + CW / 2, 606, 'The next rotation begins at one place', 'ok', O(6, '@one'), 25);
    return { s: s, dy: 0, go: Z.each(6, function (n, mv) { var a = L(6, '@rotation', 0), z = mv && n === 6; Z.pick('b14-', ['o', 'n'], z, n < 6 || z ? 'o' : 'n', z ? [[a, 'n']] : []); Z.pick('c14-', ['o', 'n'], z, n < 6 || z ? 'o' : 'n', z ? [[a + 1000, 'n']] : []); }) };
  };
})();
