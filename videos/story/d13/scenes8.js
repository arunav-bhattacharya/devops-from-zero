/* Steps 21 to 23: who needs a stored key, dos and don'ts, the opening again and the turn of the viewer */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, I = k.ident, d = k.d13, A = I.T, OK = '#3F8F5F', BAD = '#B4553F', E = 'cubic-bezier(.45,0,.2,1)', T26 = 'font-size:26px;font-weight:650', DIR = 'practice-desk-access';

  S[21] = function () {
    var s = '', Y = function (i) { return 106 + i * 135; }, H = 121;
    s += part(I.keyArt(640, 250, 3.4, '') + text(640, 400, 'Do you need a stored key?', { a: 'middle', s: 'font-size:38px;font-weight:700' }), KP({ on: 1, off: 2, now: [], wait: '@stored' })) + t.txt(640, 456, 'Who needs the way in?', { on: 1, off: 2, wait: '@who' }, { a: 'middle', c: 'k', s: 'font-size:30px' });
    [['person', 'A person', '', 2, '@person', 'Sign in', 'aws login, or your company', '@sign', 'lock', OK], ['node', 'A program', 'on a server in AWS', 3, '@program', 'A role', 'The server takes it', '@role', 'role', OK], ['github', 'A program outside', 'for example on GitHub', 4, '@outside', 'A role too', 'GitHub says who it is', '@role', 'role', OK], ['settings', 'An old tool', 'knows only a stored key', 5, '@old', 'A stored key', 'One user, few rights', '@user', 'key', '#B0832A']].forEach(function (q, i) { var y = Y(i), o = { on: q[3], off: 7, now: [q[3] + q[4]], wait: q[4] }, o2 = { on: q[3], off: 7, now: [], wait: q[7] };
      s += d.card(96, y, 460, H, o, (q[0] === 'github' ? k.logo('github', 154, y + 60, 62) : k.known(q[0], 154, y + 60, 66)) + text(206, y + (q[2] ? 54 : 70), q[1], { s: T26 }) + (q[2] ? text(206, y + 88, q[2], { c: 'k' }) : '')) + t.ar('M568,' + (y + 60) + ' H626', [638, y + 60], o2) + d.card(650, y, 534, H, o2, k.known(q[8], 708, y + 60, 62, { c: q[9] }) + text(758, y + 54, q[5], { s: T26 }) + text(758, y + 88, q[6], { c: 'k' })); });
    s += part('<g class="own">' + I.R(1026, Y(3) + 34, 138, 54, 10, '#FBF4E3', '#B0832A', 2) + '</g>' + text(1095, Y(3) + 69, 'New: 1 June', { a: 'middle', s: 'font-size:21px;font-weight:650' }), KP({ on: 6, off: 7, now: [], wait: '@date' }));
    s += t.laptop(400, 130, 480, { on: 7, now: ['7@laptop'], wait: 0 }) + part(k.known('cloud', 640, 230, 110, { c: '#46536C' }) + '<text class="mono" x="640" y="342" text-anchor="middle" style="font-size:44px;font-weight:700">moto</text>' + text(640, 386, 'plays AWS', { a: 'middle', c: 'k' }), KP({ on: 7, now: [], wait: '@moto' })) + k.duoI('person', 96, 510, 340, 'No account', 'no sign-in', { on: 7, now: [], wait: '@account' }, OK) + k.duoI('cost', 844, 510, 340, 'No bill', 'nothing runs in AWS', { on: 7, now: [], wait: '@plays' }, OK);
    return { s: s, dy: 0 };
  };

  S[22] = function () {
    var s = k.dos([
      ['Give root a second proof', 'This one user can do all things', 2, '@second', '@one'],
      ['Ask who you are', 'The terminal can use another account', 3, '@ask', '@terminal'],
      ['Test what a role may not do', 'A long list shows no error', 4, '@test', '@list']], [
      ['Put a key into a script', 'People share scripts', 5, '@put', '@people'],
      ['Remove only the page', 'The copies still work', 6, '@remove', '@copies'],
      ['Look at one region only', 'Strangers take the others', 7, '@look', '@strangers']], { H: 144 });
    return { s: s + k.duo(652, 120, 532, 'A safe account', 'Three things to do, three to avoid', { on: 1, off: 5, wait: '@rules' }, k.COL.BLUE[1]), dy: 0 };
  };

  S[23] = function () {
    k.dir = DIR; var s = '', X = 96, a = { on: 0, off: 2, now: [] }, y = function (i) { return 460 + i * 44; };
    s += d.page(X, 110, 560, 300, 'Public page for code', { on: 0, off: 3, now: ['1@public'] }) + ['#!/usr/bin/env bash', '# Print the appointments', 'set -eu', 'export AWS_PROFILE=report-reader', 'aws s3 cp "s3://$BUCKET/...'].map(function (q, i) { return d.code(X + 12, 188 + i * 44, 536, i + 1, q, { on: 0, off: 3, now: [] }, i === 3 ? 'good' : ''); }).join('');
    s += t.who('Kate', 376, 560, 1.4, { on: 1, off: 2, now: ['1@kate'], wait: 0 });
    s += part('<g class="own">' + d.meter(740, 190, 400, 'ok') + '</g><text class="onb" x="940" y="323" text-anchor="middle" style="font-size:64px;font-weight:700;fill:#8FE0B4">$0</text>' + text(766, 236, 'The bill', { s: 'font-size:27px;font-weight:650' }), KP({ on: 0, off: 3, now: [] })) + t.txt(940, 470, 'No strange server starts', { on: 1, off: 2, wait: '@no' }, { a: 'middle', s: T26 + ';fill:#2B6B49' }) + t.ok(940, 510, { on: 1, off: 2, wait: '@server' });
    s += k.duoI('person', X, 470, 530, 'People sign in', 'with a card that ends', { on: 2, off: 3, now: ['2@people'], wait: '@people' }, OK) + k.duoI('role', 654, 470, 530, 'Programs take a role', 'with a card that ends', { on: 2, off: 3, now: ['2@programs'], wait: '@programs' }, OK);
    // the search
    s += 'AKIA'.split('').map(function (c, i) { return part('<rect class="hl" x="' + (345 + i * 150) + '" y="127" width="140" height="156" rx="24"/><rect class="sheet" x="' + (352 + i * 150) + '" y="134" width="126" height="142" rx="18"/><text class="mono" x="' + (415 + i * 150) + '" y="236" text-anchor="middle" style="font-size:88px;font-weight:700;fill:#A03E28">' + c + '</text>', KP({ on: 3, now: [], wait: ['@a', '@k', '@i', '@a#2'][i] })); }).join('') + t.txt(640, 330, 'The first four letters of a stored key', { on: 3, off: 6, wait: '@letters' }, { a: 'middle', s: T26 });
    s += t.term(X, 390, 1088, 150, 'Terminal', { on: 4, now: [], wait: 0 }) + t.cmd(X + 12, y(0), 1064, "$ grep -rnE 'AKIA[A-Z0-9]{16}' .", { on: 4, now: ['4@grep'], wait: '@grep' }) + t.cmd(X + 12, y(1), 1064, d.BL('./report-with-key.sh') + ':<tspan fill="#FF8F80" style="font-weight:700">4</tspan>:export AWS_ACCESS_KEY_ID=' + d.RD(A.id), { on: 5, now: ['5@file', '5@line'], wait: 0 });
    s += part(text(X + 24, 592, 'The file', { s: 'font-weight:650' }), KP({ on: 5, off: 6, wait: '@file' })) + part(text(X + 270, 592, 'Line 4', { s: 'font-weight:650;fill:#8E4636' }), KP({ on: 5, off: 6, wait: '@line' }));
    s += part(I.keyArt(230, 592, 1.5, ''), KP({ on: 6, off: '6@delete', wait: 0 })) + part(I.keyArt(230, 592, 1.5, 'dead') + k.xmark(338, 560), KP({ on: 6, wait: '@delete' })) + part(text(390, 602, 'Delete the key today', { s: 'font-size:30px;font-weight:700' }), KP({ on: 6, wait: '@delete' })) + t.txt(740, 602, 'Not only the line', { on: 6, wait: '@not' }, { c: 'k', s: 'font-size:27px' });
    return { s: s, dy: 0 };
  };
})();
