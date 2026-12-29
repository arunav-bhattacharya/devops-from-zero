/* Steps 10 to 12: the sign-in from the terminal, "who am I?", the short keys on the disk */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, I = k.ident, d = k.d13, A = I.T, OK = '#3F8F5F', BAD = '#B4553F', E = 'cubic-bezier(.45,0,.2,1)', T26 = 'font-size:26px;font-weight:650', DIR = 'practice-desk-access';
  k.LINES['$ '] = '&#160;';

  S[10] = function () {
    k.dir = DIR; var s = '', X = 96, W = 700, y = function (i) { return 172 + i * 38; }, BX = 830, BW = 354;
    s += t.term(X, 104, W, 290, 'Terminal', { on: 0, now: ['1@terminal'] }) + t.cmd(X + 12, y(0), W - 24, '$ ', { on: 0, off: 3, now: [] });
    s += part('<g class="own">' + I.R(X, 424, 330, 92, 14, '#15171A') + '</g><text class="mono" x="' + (X + 28) + '" y="483" style="font-size:38px;fill:#3FD36B;font-weight:700">aws</text>' + text(X + 350, 466, 'The short name of the', {}) + text(X + 350, 498, 'command line of AWS', {}), KP({ on: 1, off: 2, now: [], wait: '@short' }));
    s += I.key(X, 424, W, 'In the past: an access key', 'It stays in the settings, and it has no end', { on: 2, off: 3, now: [], wait: '@past' }, 'bad') + t.no(X + W, 424, { on: 2, off: 3, wait: '@settings' });
    s += t.typ('c10', X + 12, y(0), W - 24, '$ aws login --profile learn', { on: 3, now: ['3@aws'], wait: 0 }, L(3, '@aws', 0) + 60, 46);
    s += t.who('Kate', BX + BW / 2, 330, 1.7, { on: 0, off: '6@browser', now: ['1@kate'] });
    // the profile
    s += d.card(X, 424, 420, 200, { on: 3, now: ['3@learn', '4@profile'], wait: '@profile#2' }, k.known('settings', X + 46, 468, 50) + text(X + 84, 477, 'Profile: learn', { s: T26 }) + '<path d="M' + (X + 22) + ',504 H' + (X + 398) + '" stroke="#C3D1E8" stroke-width="1.800"/>');
    [['User', 'kate', '@user'], ['Region', 'Frankfurt', '@region']].forEach(function (q, i) { s += part(text(X + 26, 546 + i * 46, q[0], { c: 'k' }) + text(X + 394, 546 + i * 46, q[1], { a: 'end', s: 'font-weight:650' }), KP({ on: 4, now: [], wait: q[2] })); });
    s += t.cmd(X + 12, y(1), W - 24, A.region, { on: 5, off: '5@writes', now: ['5@region'], wait: '@asks' }) + t.cmd(X + 12, y(1), W - 24, A.region + 'eu-central-1', { on: 5, now: ['5@code'], wait: '@writes' });
    s += t.cmd(X + 12, y(2), W - 24, d.GY(A.browser), { on: 6, now: [], wait: 0 });
    // the browser
    s += t.win(BX, 104, BW, 390, 'Sign in to AWS', 'browser', { on: 6, now: ['6@browser'], wait: '@browser' });
    [['User', 'kate', '@kate'], ['Password', '● ● ● ● ● ●', '@kate+300'], ['Second proof', 'Finger', '@second']].forEach(function (q, i) { var v = 186 + i * 82; s += part('<g class="own">' + I.R(BX + 20, v, BW - 40, 68, 11, '#F3F6FB', '#A9B9D6', 1.8) + '</g>' + text(BX + 36, v + 42, q[0], { c: 'k', s: 'font-size:21px' }) + text(BX + BW - 64, v + 42, q[1], { a: 'end', s: 'font-size:22px;font-weight:650' }) + k.tick(BX + BW - 42, v + 34), KP({ on: 6, now: [], wait: q[2] })); });
    s += t.txt(BX + BW / 2, 466, 'Signed in', { on: 6, wait: '@proof' }, { a: 'middle', s: 'font-weight:650;fill:#2B6B49' });
    s += I.pass('p10', 546, 504, 440, 'Card of kate', 'Temporary keys', { on: 7, now: ['7@keys'], wait: '@card' }, { time: 'an end' });
    s += A.updated.map(function (q, i) { return t.cmd(X + 12, y(3 + i), W - 24, i ? d.GR(q) : q, { on: 8, now: ['8@profile'], wait: '@says' }); }).join('');
    s += t.ar('M538,570 H530', [522, 570], { on: 8, now: [], wait: '@uses' }, OK, { a: 180 });
    var WB = 400 - k.tw2('an end', 20, 600) - 14;
    return k.typed({ s: s, dy: 0, go: d.each(8, function (n, mv) {
      if (n === 7 && mv) { var u = L(7, '@card', 0); k.fly('p10', mv, [[0, [240, -234], 1], [u + 200, [240, -234], 1, E], [u + 1100, [0, 0], 1]]); } else k.fly('p10', false, [[0, [0, 0], 1]]);
      I.passTime('p10', WB, n === 7 && mv, 1, n === 7 ? [[Math.max(1200, L(7, '@end', 0)), .7, 700]] : n > 7 ? [[0, .7, 10]] : []); }) }, 8);
  };

  S[11] = function () {
    k.dir = DIR; var s = '', X = 96, W = 704, y = function (i) { return 176 + i * 42; }, RX = 832, RW = 352;
    s += t.term(X, 104, W, 370, 'Terminal', { on: 0, now: [] }) + t.cmd(X + 12, y(0), W - 24, '$ ', { on: 0, off: '2@export', now: [] }) + t.cmd(X + 12, y(0), W - 24, '$ export AWS_PROFILE=learn', { on: 2, now: ['2@export'], wait: '@export' });
    s += t.typ('c11', X + 12, y(1), W - 24, '$ aws sts get-caller-identity', { on: 3, now: ['3@types'], wait: 0 }, L(3, '@aws', 0), 46);
    [['{'], ['    "UserId": "' + A.userId + '",'], ['    "Account": "' + d.BL(A.account) + '",', '5@account', '@number'], ['    "Arn": "' + A.arn[0] + d.GR(A.arn[1]) + '"', ['6@amazon', '7@arn']], ['}']].forEach(function (q, i) { s += t.cmd(X + 12, y(2 + i), W - 24, q[0], { on: 5, now: q[1] ? [].concat(q[1]) : [], wait: 0 }); });
    s += k.duo(RX, 110, RW, 'Which account?', 'The old one, or the new one?', { on: 1, off: '4@means', now: ['1@account'], wait: '@account' }, '#2F74DA') + t.who('Kate', RX + RW / 2, 380, 1.5, { on: 1, off: 5, now: ['1@kate'], wait: '@kate' });
    s += d.card(RX, 110, RW, 150, { on: 5, now: ['5@tests'], wait: '@account' }, k.known('cloud', RX + 50, 162, 60, { c: '#326CE5' }) + text(RX + 92, 156, 'practice-desk-test', { s: 'font-size:25px;font-weight:650' }) + text(RX + 92, 190, '1234 5678 9012', { c: 'k' }) + text(RX + 92, 234, 'Only for tests', { s: 'font-weight:650;fill:#2B6B49' }) + k.tick(RX + 50, 226));
    s += I.user(RX, 380, RW, 'kate', 'The user', { on: 7, now: ['7@kate'], wait: '@kate' }) + t.ok(RX + RW - 30, 427, { on: 7, wait: '@kate' });
    s += part('<g class="own">' + I.R(X, 500, 1088, 128, 16, '#FBEDE8', BAD, 2.2) + '</g>' + k.xmark(X + 42, 540) + '<text class="mono" x="' + (X + 72) + '" y="548" style="font-size:23px">' + A.root.replace('root', '<tspan style="font-weight:700;fill:#A03E28">root</tspan>') + '</text>', KP({ on: 8, now: [], wait: '@root' })) + t.txt(X + 72, 600, 'Stop', { on: 8, wait: '@stops' }, { s: T26 + ';fill:#8E4636' }) + t.txt(X + 150, 600, 'and sign in again as kate', { on: 8, wait: '@signs' }, { s: 'font-size:25px' });
    s += part('<g class="own">' + I.R(X, 508, 704, 100, 16, '#fff', '#8DA3C4', 2) + '</g>' + text(X + 352, 567, 'From now on, this terminal uses the profile learn', { a: 'middle', s: 'font-size:25px;font-weight:600' }), KP({ on: 2, off: '3@who', now: [], wait: '@terminal' })) + part('<g class="own">' + I.R(X, 508, 704, 100, 16, '#fff', '#8DA3C4', 2) + '</g>' + text(X + 352, 568, '“Who am I?”', { a: 'middle', s: 'font-size:34px;font-weight:700' }), KP({ on: 3, off: 8, now: [], wait: '@who' }));
    s += k.duo(RX, 110, RW, 'Security token service', 'It gives out temporary keys', { on: 4, off: 5, now: ['4@security'], wait: '@means' }, '#2F74DA', {}, { on: 4, off: 5, wait: '@gives' });
    s += k.duo(RX, 274, RW, 'Amazon resource name', 'The full name of one thing', { on: 6, now: ['6@amazon'], wait: '@amazon' }, '#7FA487', {}, { on: 6, wait: '@full' });
    return k.typed({ s: s, dy: 0 }, 8);
  };

  S[12] = function () {
    k.dir = DIR; var s = '', X = 96, W = 1088, y = function (i) { return 168 + i * 36; }, x0 = 250, PW = 17, x1 = x0 + 48 * PW, Y = 456, i, q48 = '';
    s += t.term(X, 104, W, 236, 'Terminal', { on: 0, now: [] }) + t.cmd(X + 12, y(0), W - 24, '$ ', { on: 0, off: '1@aws', now: [] }) + t.cmd(X + 12, y(0), W - 24, '$ aws configure list', { on: 1, off: 6, now: ['1@aws'], wait: '@aws' });
    var row = function (a, b, c) { return a + ' '.repeat(11 - a.length) + ': ' + b + ' '.repeat(25 - b.length) + ': ' + c; };
    [[row('profile', 'learn', 'env')], [row(A.list[0][0], A.list[0][1], d.GR(A.login)), 1], [row(A.list[1][0], A.list[1][1], d.GR(A.login)), 1], [row('region', 'eu-central-1', 'config-file')]].forEach(function (q, j) { s += t.cmd(X + 12, y(j + 1), W - 24, q[0], { on: 2, off: 6, now: q[1] ? ['2@letters', '2@login'] : [], wait: 0 }); });
    s += t.cmd(X + 12, y(0), W - 24, '$ aws logout', { on: 6, now: ['6@logout'], wait: 0 }) + t.cmd(X + 12, y(1), W - 24, A.logout, { on: 6, now: [], wait: '@deletes' });
    s += I.stranger(200, 460, 1.2, { on: 1, off: 2, now: [], wait: '@stranger' }) + t.txt(300, 470, 'What can I copy from this laptop?', { on: 1, off: 2, wait: '@copy' }, { s: T26 });
    s += k.duoI('key', 340, 410, 600, 'The keys come from the sign-in', 'Not from a file that Kate wrote', { on: 2, off: 3, now: [], wait: '@login' }, OK);
    // the line of the short keys
    for (i = 0; i < 48; i++) q48 += '<rect x="' + (x0 + i * PW + 1) + '" y="' + (Y - 24) + '" width="' + (PW - 3) + '" height="48" rx="4" fill="#7FA9E6" stroke="#2F74DA" stroke-width="1.400"/>';
    s += t.txt(X, Y - 2, 'Temporary', { on: 3, off: '6@deletes', wait: '@temporary' }, { s: 'font-weight:650' }) + t.txt(X, Y + 28, 'keys', { on: 3, off: '6@deletes', wait: '@temporary' }, { s: 'font-weight:650' }) + part('<g class="own"><clipPath id="t12c"><rect x="' + x0 + '" y="' + (Y - 30) + '" width="' + 48 * PW + '" height="60"/></clipPath><rect x="' + x0 + '" y="' + (Y - 28) + '" width="' + 48 * PW + '" height="56" rx="7" fill="#EEF2F9"/><g clip-path="url(#t12c)"><clipPath id="t12d"><rect class="own" id="t12" x="' + x0 + '" y="' + (Y - 30) + '" width="' + 48 * PW + '" height="60"/></clipPath><g clip-path="url(#t12d)">' + q48 + '</g></g></g>', KP({ on: 3, off: '6@deletes', now: [], wait: '@temporary' }));
    s += part('<path class="own" d="M' + (x0 + 8) + ',' + (Y - 30) + ' V' + (Y - 46) + '" stroke="#2F74DA" stroke-width="3"/>' + text(x0, Y - 56, '15 minutes for each one', { s: 'font-weight:650' }), KP({ on: 3, off: '6@deletes', wait: '@fifteen' }));
    s += part('<path class="own" d="M' + x1 + ',' + (Y - 40) + ' V' + (Y + 32) + '" stroke="#1F3A78" stroke-width="5" stroke-linecap="round"/>' + text(x1, Y - 56, '12 hours', { a: 'middle', s: 'font-weight:650' }), KP({ on: 4, off: '6@deletes', wait: '@twelve' })) + part(k.known('person', 1124, Y, 56, { c: '#2F6FB4' }) + text(1184, Y + 62, 'Sign in again', { a: 'end', s: 'font-weight:650' }), KP({ on: 4, off: '6@deletes', wait: '@sign' }));
    // copied
    s += part(I.strangerArt(x0 + 236, Y + 100, .76), KP({ on: 5, off: 6, wait: '@somebody' })) + part('<path class="own" d="M' + (x0 + 286) + ',' + (Y + 84) + ' H' + x1 + ' M' + x1 + ',' + (Y + 74) + ' v20" stroke="' + BAD + '" stroke-width="4" stroke-linecap="round"/>' + text(x0 + 300, Y + 118, 'A stranger can use it only to this end', { s: 'font-weight:650' }), KP({ on: 5, off: 6, wait: '@damage' }));
    s += part(text(X, 626, 'Old key', { s: 'font-weight:650' }) + '<path class="own" d="M' + x0 + ',618 H1160" stroke="' + BAD + '" stroke-width="22"/><path class="own" d="M1156,595 l40,23 l-40,23 z" fill="' + BAD + '"/>', KP({ on: 5, off: 6, now: [], wait: '@old' })) + t.txt(1184, 582, 'No end', { on: 5, off: 6, wait: '@no' }, { a: 'end', s: 'font-weight:700;fill:#8E4636' });
    s += part('<g class="own">' + I.R(x0, Y - 28, 48 * PW, 56, 9, '#F3F6FB', '#8EA3C6', 2, '9 8') + '</g>' + text(x0 + 24 * PW, Y + 8, 'No temporary key on the disk', { a: 'middle', s: 'font-weight:650' }) + k.tick(x1 + 30, Y), KP({ on: 6, now: [], wait: '@deletes+300' }));
    s += k.duoI('lock', 340, 520, 600, 'aws logout', 'For the end of the day, or before a trip', { on: 6, now: [], wait: '@earlier' }, OK);
    return { s: s, dy: 0, go: d.each(6, function (n, mv) { var F = 48 * PW, P = function (h) { return [h * PW - F, 0]; }; if (n === 3 && mv) { var u = L(3, '@temporary', 0), w = Math.max(u + 500, L(3, '@fifteen', 0)); k.fly('t12', mv, [[0, P(0), 1], [w, P(0), 1, 'steps(1,end)'], [w + 30, P(1), 1]]); } else if (n === 4 && mv) { var a = L(4, '@gets', 0), z = Math.max(a + 900, L(4, '@twelve', 0)); k.fly('t12', mv, [[0, P(1), 1], [a, P(1), 1, 'steps(47,end)'], [z, P(48), 1]]); } else k.fly('t12', false, [[0, P(n === 3 ? 1 : 48), 1]]); }) };
  };
})();
