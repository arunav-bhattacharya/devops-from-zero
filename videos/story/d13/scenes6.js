/* Steps 16 to 18: the policy, the role, and the test: read yes, delete no */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, I = k.ident, d = k.d13, A = I.T, D = k.tokd, OK = '#3F8F5F', BAD = '#B4553F', E = 'cubic-bezier(.45,0,.2,1)', T26 = 'font-size:26px;font-weight:650', DIR = 'practice-desk-access', FILE = '2026-11-06.csv';
  var q = function (s) { return D.s('"' + I.arn(s) + '"'); }, f = function (s) { return D.f('"' + s + '"'); }, box = function (x, y, w, h, o, c) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="none" stroke="' + (c || '#5B9BFF') + '" stroke-width="3"/>', KP(o)); };

  S[16] = function () {
    var s = '', X = 96, W = 800, y = function (i) { return 172 + i * 31; }, RX = 920, RW = 264;
    s += part(k.known('schedule', 250, 260, 120) + text(250, 370, 'Each night', { a: 'middle', s: T26 }), KP({ on: 1, off: '2@policy', wait: '@night' })) + part(k.known('source', 640, 260, 120, {}) + text(640, 370, 'The report script', { a: 'middle', s: T26 }), KP({ on: 1, off: '2@policy', wait: '@report' })) + t.ar('M326,260 H550', [562, 260], { on: 1, off: '2@policy', now: [], wait: '@runs' }) + part(k.known('person', 1030, 260, 120, { c: '#A9B4C8' }) + k.xmark(1090, 206) + text(1030, 370, 'Nobody signs in', { a: 'middle', s: T26 }), KP({ on: 1, off: '2@policy', wait: '@no' })) + t.txt(640, 510, 'What may this script do?', { on: 1, off: '2@policy', wait: '@what' }, { a: 'middle', s: 'font-size:40px;font-weight:700' });
    s += t.ide(X, 104, W, 536, 'reader-policy.json', { on: 2, now: ['2@policy'], wait: '@policy' });
    var ARN = 'arn:aws:s3:::practice-desk-...';
    ['{', '  ' + f('Version') + ': ' + q('2012-10-17') + ',', '  ' + f('Statement') + ': [', '    {', '      ' + f('Effect') + ': ' + q('Allow') + ',', '      ' + f('Action') + ': ' + q('s3:ListBucket') + ',', '      ' + f('Resource') + ': ' + q(ARN), '    },', '    {', '      ' + f('Effect') + ': ' + q('Allow') + ',', '      ' + f('Action') + ': ' + q('s3:GetObject') + ',', '      ' + f('Resource') + ': ' + q(ARN + '/*'), '    }', '  ]', '}'].forEach(function (z, i) { s += t.src(X + 12, y(i), W - 24, i + 1, z, { on: 2, now: { 4: ['3@allow'], 5: ['3@action', '4@list'], 6: ['3@thing', '4@bucket#2'], 9: ['3@allow'], 10: ['3@action', '5@get'], 11: ['3@thing', '5@files'] }[i] || [], wait: '@policy' }); });
    [3, 8].forEach(function (i, j) { s += box(X + 58, y(i) - 17, W - 84, 156, { on: 3, off: j ? 5 : 4, now: [], wait: L(3, '@blocks', 0) + j * 260 }) + box(X + 58, y(i) - 17, W - 84, 156, { on: j ? 5 : 4, off: 6, now: [], wait: 0 }, '#4FBF84'); });
    s += d.hotel(RX, 130, 'The list of doors', { on: 2, off: 4, wait: '@list' });
    s += I.policy(RX, 170, RW, 'It may do this', [['See the list', { on: 4, now: ['4@list'], wait: '@list' }, 'ok'], ['Read a file', { on: 5, now: ['5@read'], wait: '@read' }, 'ok'], ['Delete a file', { on: 6, now: ['6@delete'], wait: '@delete' }, 'bad'], ['Start a server', { on: 6, now: ['6@server'], wait: '@server' }, 'bad']], { on: 4, now: [], wait: 0 }, { H: 54 });
    s += part('<g class="own">' + I.R(RX, 476, RW, 72, 14, '#FBE4DC', BAD, 2.2) + '</g>' + text(RX + RW / 2, 521, 'AWS refuses', { a: 'middle', s: T26 }), KP({ on: 7, now: [], wait: '@refuses' })) + part(I.strangerArt(RX + 40, 600, .8) + text(RX + 90, 594, 'No server', B) + text(RX + 90, 624, 'starts', B), KP({ on: 7, wait: '@strangers' }));
    return { s: s, dy: 0 };
  };

  S[17] = function () {
    k.dir = DIR; var s = '', RX = 96, W = 560, y = function (i) { return 466 + i * 36; }, TW = 1088, a = I.roleSlot(RX, 136, W, 0), b = I.roleSlot(RX, 136, W, 1), PX = 740;
    s += I.user(RX, 290, 430, 'kate', 'She already has all rights', { on: 1, off: 2, now: ['1@kate'], wait: '@kate' }) + t.no(RX + 430, 290, { on: 1, off: 2, wait: '@already' }) + I.policy(664, 220, 520, 'reader-policy.json', [['See the list', { on: 0, off: 2, now: [] }, 'ok'], ['Read a file', { on: 0, off: 2, now: [] }, 'ok']], { on: 0, off: 2, now: ['1@policy'] }, { H: 56 }) + t.txt(924, 480, 'For whom is this list?', { on: 1, off: 2, wait: '@who' }, { a: 'middle', s: 'font-size:30px;font-weight:700' });
    s += I.role(RX, 136, W, 'report-reader', { on: 2, now: ['2@role', '3@name'], wait: '@role' });
    s += k.duoI('role', PX, 130, 444, 'A role', 'A name with rights', { on: 2, off: 4, now: [], wait: '@name' }) + k.duoI('key', PX, 246, 444, 'No password', 'and no stored key', { on: 2, off: 4, now: [], wait: '@password' }, OK);
    // its two files
    s += I.file(a[0], a[1], a[2], 'reader-trust.json', 'Who: user/kate', { on: 4, now: [], wait: '@first' }, { id: 'f17a' }) + I.file(b[0], b[1], b[2], 'reader-policy.json', 'The list of doors', { on: 5, now: [], wait: '@second' }, { id: 'f17b' });
    s += d.card(PX, 130, 444, 210, { on: 4, off: 5, now: [], wait: '@trust' }, text(PX + 28, 178, 'The trust policy', { s: 'font-size:28px;font-weight:700' }) + text(PX + 28, 222, 'Who may take this role?', {}) ) + I.user(PX + 20, 238, 404, 'kate', 'user/kate', { on: 4, off: 5, now: ['4@kate'], wait: '@kate' });
    s += I.policy(PX, 130, 444, 'The list of doors', [['See the list', { on: 5, off: 6, now: [], wait: '@list' }, 'ok'], ['Read a file', { on: 5, off: 6, now: [], wait: '@list' }, 'ok']], { on: 5, off: 6, now: [], wait: '@list' }, { H: 60 });
    // the two commands
    var C1 = ['$ aws iam create-role --role-name report-reader \\', '  --assume-role-policy-document file://reader-trust.json \\', '  --query Role.Arn --output text'], C2 = ['$ aws iam put-role-policy --role-name report-reader \\', '  --policy-name read-reports \\', '  --policy-document file://reader-policy.json'];
    s += t.term(RX, 404, TW, 230, 'Terminal', { on: 2, now: [], wait: 0 }) + t.cmd(RX + 12, y(0), TW - 24, '$ ', { on: 2, off: '3@name', now: [], wait: 0 }) + C1.map(function (z, i) { return t.cmd(RX + 12, y(i), TW - 24, z, { on: 3, off: '5@adds', now: [i ? i === 1 ? '4@file' : '' : '3@name'].filter(Boolean), wait: '@name' }); }).join('') + t.cmd(RX + 12, y(3), TW - 24, d.GR(I.arn('arn:aws:iam::' + A.account + ':role/report-reader')), { on: 3, off: '5@adds', now: [], wait: '@needs' }) + C2.map(function (z, i) { return t.cmd(RX + 12, y(i), TW - 24, z, { on: 5, now: i ? [] : ['5@adds'], wait: '@adds' }); }).join('');
    // a program takes the role
    s += part(k.known('source', PX + 44, 160, 60) + text(PX + 86, 169, 'A program', { s: T26 }), KP({ on: 6, now: [], wait: '@program' })) + t.ar('M' + (PX - 6) + ',160 H676', [664, 160], { on: 6, now: [], wait: '@takes' }, OK, { a: 180 }) + I.pass('p17', PX, 212, 444, 'Card of report-reader', 'Temporary keys', { on: 6, now: ['6@keys'], wait: '@gives' }, { icon: 'role', c: '#6D7F52', time: '1 hour' }) + d.hotel(PX, 373, 'The card of the worker, for one job', { on: 7, wait: '@card' });
    var WB = 404 - k.tw2('1 hour', 20, 600) - 14, FA = [PX - a[0], -90], FB = [PX - b[0], -90];
    return { s: s, dy: 0, go: d.each(7, function (n, mv) {
      if (n === 4 && mv) { var u = L(4, '@first', 0); k.fly('f17a', mv, [[0, FA, 0], [u, FA, 0], [u + 120, FA, 1, E], [u + 900, [0, 0], 1]]); } else k.fly('f17a', false, [[0, [0, 0], 1]]);
      if (n === 5 && mv) { var v = L(5, '@second', 0); k.fly('f17b', mv, [[0, FB, 0], [v, FB, 0], [v + 120, FB, 1, E], [v + 900, [0, 0], 1]]); } else k.fly('f17b', false, [[0, [0, 0], 1]]);
      I.passTime('p17', WB, n === 6 && mv, 1, n === 6 ? [[L(6, '@end', 0), .25, 900]] : n > 6 ? [[0, .25, 10]] : []); }) };
  };

  S[18] = function () {
    k.dir = DIR; var s = '', X = 96, W = 800, y = function (i) { return 176 + i * 38; }, Y = function (i) { return 166 + i * 33; }, TW = 1088, CX = 640, BY = 470, W2 = 262;
    // the settings
    s += t.ide(X, 104, W, 372, '~/.aws/config', { on: 1, off: 4, now: [], wait: '@settings' });
    [[D.k('[profile learn]')], [D.f('login_session') + ' = ' + I.arn('arn:aws:iam::' + A.account + ':user/kate')], [D.f('region') + ' = eu-central-1'], ['']].forEach(function (z, i) { s += t.src(X + 12, y(i), W - 24, i + 1, z[0], { on: 1, off: 4, now: [], wait: '@settings' }); });
    s += t.src(X + 12, y(4), W - 24, 5, D.k('[profile report-reader]'), { on: 1, off: 4, now: ['1@profile'], wait: '@profile' }, 'new');
    [[D.f('role_arn') + ' = ' + I.arn('arn:aws:iam::' + A.account + ':role/report-reader'), '@role', []], [D.f('source_profile') + ' = ' + D.s('learn'), '@source', ['3@source']], [D.f('region') + ' = eu-central-1', '@region', []]].forEach(function (z, i) { s += t.src(X + 12, y(5 + i), W - 24, 6 + i, z[0], { on: 2, off: 4, now: ['2' + z[1]].concat(z[2]), wait: z[1] }); });
    s += t.who('Kate', 1050, 250, 1.4, { on: 1, off: '3@card', now: ['1@kate'], wait: 0 }) + k.duo(916, 334, 268, 'Three lines', 'No key in them', { on: 2, off: '3@card', now: [], wait: '@three' }, OK);
    s += I.pass('p18a', X, 494, 330, 'Card of kate', 'The source', { on: 3, off: 4, now: [], wait: '@card' }, { time: '' }) + t.ar('M440,560 H502', [514, 560], { on: 3, off: 4, now: [], wait: '@asks' }) + I.gate(528, 494, 224, 132, { on: 3, off: 4, now: [], wait: '@asks' }, { sub: 'May kate take it?' }) + t.ar('M766,560 H806', [818, 560], { on: 3, off: 4, now: [], wait: '@card#2' }, OK) + I.pass('p18b', 832, 494, 352, 'report-reader', 'Card of the role', { on: 3, off: 4, now: ['3@role'], wait: '@card#2' }, { icon: 'role', c: '#6D7F52' });
    // the test
    s += t.term(X, 104, TW, 314, 'Terminal', { on: 4, now: [], wait: 0 }) + t.cmd(X + 12, Y(0), TW - 24, '$ ', { on: 4, off: '4@profile', now: [], wait: 0 }) + ['$ aws s3 ls s3://$BUCKET/reports/ \\', '  --profile report-reader'].map(function (z, i) { return t.cmd(X + 12, Y(i), TW - 24, z, { on: 4, now: ['4@lists'], wait: i ? '@profile' : '@profile' }); }).join('') + t.cmd(X + 12, Y(2), TW - 24, d.GR(A.listed), { on: 4, now: ['4@file'], wait: '@reports' });
    s += t.typ('c18a', X + 12, Y(3), TW - 24, '$ aws s3 rm s3://$BUCKET/reports/' + FILE + ' \\', { on: 5, now: [], wait: 0 }, 100, 42) + t.typ('c18b', X + 12, Y(4), TW - 24, '  --profile report-reader', { on: 5, now: ['5@profile'], wait: Math.max(2360, L(5, '@same', 0)) - 60 }, Math.max(2360, L(5, '@same', 0)), 42);
    A.denied.forEach(function (z, i) { s += t.cmd(X + 12, Y(5 + i), TW - 24, z.replace('AccessDenied', '<tspan style="font-weight:700">AccessDenied</tspan>'), { on: 6, now: ['6@denied'], wait: 0 }, 1); });
    var P = d.pail(CX, BY); s += part(P.back, KP({ on: 4, now: [], wait: 0 })) + d.report('v18', CX - W2 / 2, BY - 34, W2, FILE, { on: 4, now: ['6@file'], wait: 0 }) + part(P.front, KP({ on: 4, now: [], wait: 0 }));
    s += d.card(X, 440, 300, 190, { on: 4, now: [], wait: '@lists' }, text(X + 150, 492, 'Read the list', { a: 'middle', s: T26 })) + I.lamp(X + 150, 562, 1, { on: 4, wait: '@file' }) + d.card(884, 440, 300, 190, { on: 5, now: [], wait: '@delete' }, text(1034, 492, 'Delete the report', { a: 'middle', s: T26 })) + I.lamp(1034, 562, 0, { on: 6, wait: 0 });
    s += t.txt(1034, 614, 'Tested', { on: 7, wait: '@test' }, { a: 'middle', s: 'font-weight:650;fill:#2B6B49' }) + t.txt(X + 150, 614, 'Tested', { on: 7, wait: '@too' }, { a: 'middle', s: 'font-weight:650;fill:#2B6B49' });
    return k.typed({ s: s, dy: 0, go: d.each(7, function (n, mv) { I.passTime('p18a', 290, false, .7); I.passTime('p18b', 312, false, 1); }) }, 7);
  };
})();
