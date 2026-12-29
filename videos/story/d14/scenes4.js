/* Steps 9 to 11: the agent calls out, the role of the server, the script of the first start */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, I = k.ident, d = k.d14, X = d.TX, OK = d.OK, BAD = d.BAD, T26 = d.T26, E = 'cubic-bezier(.45,0,.2,1)', D = k.tokd;

  // step 9: the big picture of this film. The two calls go to Session Manager
  S[9] = function () {
    var s = '', cy = 330, MX = 580, WX = 780;
    s += d.srv(822, 190, 322, 290, 'New server', { on: 0, now: ['2@server'] }) + d.wall(WX, 148, 404, 374, { on: 0, now: ['1@closed'] }) + d.pill(982, 118, 'practice-desk-web', '', { on: 0, now: [] });
    s += d.lap(106, 254, 220, { on: 0, now: ['1@emma', '4@emma'] }, k.known('shell', 216, 318, 74));
    s += d.stop(346, WX, 330, { on: 1, off: '2@calls', now: [], wait: '@closed' }) + t.txt(560, 300, 'No way in, also for Emma', { on: 1, off: '2@calls', wait: '@too' }, { a: 'middle', s: 'font-size:24px;font-weight:650' });
    s += d.agent(846, 305, 150, { on: 2, now: ['2@agent', '7@agent'], wait: '@agent' }) + t.txt(1012, 338, 'It runs here', { on: 2, off: 3, wait: '@runs' }, { c: 'k', s: 'font-size:20px' });
    s += part(I.hl(490, 214, 180, 232, 20) + '<g class="own">' + I.R(490, 214, 180, 232, 20, '#E8EEF8', '#8DA3C4', 2.2) + '</g>' + k.known('cloud', 520, 244, 34) + text(544, 252, 'AWS', { s: 'font-size:22px;font-weight:650' }), KP({ on: 2, now: [], wait: '@calls' })) + d.sm(MX, cy, 84, { on: 3, now: ['3@session', '7@session'], wait: '@service' }, { fs: 20 });
    s += t.ar('M840,330 H684', [672, 330], { on: 2, off: '6@connects', now: [], wait: '@calls' }, OK, { a: 180, w: 6 }) + d.pill(726, 560, 'The call begins inside', 'ok', { on: 2, off: 3, now: [], wait: '@inside' }) + d.pill(726, 560, 'The line stays open', 'ok', { on: 3, off: 4, now: [], wait: '@stays' });
    s += t.ar('M340,330 H474', [486, 330], { on: 4, off: '6@connects', now: [], wait: '@calls' }, '#2F74DA', { w: 6 });
    s += '<g id="c9">' + part('<g class="own">' + I.R(350, 252, 122, 58, 10, '#fff', '#2F74DA', 2.4) + '</g>' + k.known('person', 376, 281, 30) + text(400, 289, 'emma', { s: 'font-size:20px;font-weight:650' }), KP({ on: 4, off: 6, now: [], wait: '@signs' })) + '</g>';
    s += t.txt(580, 556, 'May emma open a session', { on: 5, off: 6, wait: '@checks' }, { a: 'middle', s: 'font-size:24px;font-weight:650' }) + t.txt(580, 590, 'on this server?', { on: 5, off: 6, wait: '@session' }, { a: 'middle', s: 'font-size:24px;font-weight:650' }) + I.lamp(MX, 184, 1, { on: 5, off: 7, wait: '@allowed' });
    s += d.join('M340,330 H532 M628,330 H840', { on: 6, wait: '@connects' }) + d.list(822, 540, 322, 'Way in: empty', 0, [], { on: 6, now: ['6@list'], wait: '@list' }) + d.pill(410, 560, 'Emma works on the server', 'ok', { on: 6, off: 7, now: [], wait: '@open' });
    s += t.txt(850, 392, 'the caretaker', { on: 7, wait: '@caretaker' }, { s: 'font-size:24px;font-weight:650;fill:#2B6B49' }) + t.txt(MX, 484, 'the office', { on: 7, wait: '@office' }, { a: 'middle', s: 'font-size:24px;font-weight:650;fill:#2B6B49' });
    return { s: s, dy: 0, go: d.each(7, function (n, mv) { if (n === 4 && mv) { var u = L(4, '@signs', 0); k.fly('c9', mv, [[0, [-60, 0], 0], [u, [-60, 0], 0], [u + 100, [-60, 0], 1, E], [u + 900, [0, 0], 1]]); } else k.fly('c9', false, [[0, [0, 0], 1]]); }) };
  };

  // step 10: the role
  S[10] = function () {
    var s = '', SX = 720, SW = 464, a = { on: 0, now: [] };
    s += d.srv(SX, 110, SW, 520, 'practice-desk-server', { on: 0, now: ['1@server'] }) + d.agent(SX + 40, 176, 150, { on: 0, now: ['7@agent'] });
    s += part(I.hl(96, 430, 350, 200, 18) + '<rect class="sheet" x="96" y="430" width="350" height="200" rx="18"/>' + k.known('bucket', 136, 468, 50) + text(170, 477, 'The bucket', { s: T26 }) + k.known('lock', 414, 466, 34) + ['app.py', 'practice-desk.service'].map(function (q, i) { return '<g class="own">' + I.R(116, 506 + i * 58, 310, 48, 9, '#F3F6FB', '#A9B9D6', 1.6) + '</g>' + k.known('source', 142, 530 + i * 58, 30) + '<text class="mono" x="166" y="' + (537 + i * 58) + '" style="font-size:20px' + '' + '">' + q + '</text>'; }).join(''), KP({ on: 1, off: 6, now: ['1@files', '5@programs'], wait: '@files' }));
    // a key on the disk
    s += '<g id="k10">' + I.key(SX + 40, 260, 384, 'Key of Emma', 'stored on the disk', { on: 2, off: 3, wait: '@copy' }, 'bad') + '</g>' + I.stranger(SX + 100, 456, 1.15, { on: 2, off: 3, now: [], wait: '@stranger' }, 0) + t.txt(SX + 170, 450, 'has the key too', { on: 2, off: 3, wait: '@has' }, { s: 'font-size:25px;font-weight:650;fill:#8E4636' }) + t.ar('M' + (SX + 100) + ',398 V376', [SX + 100, 366], { on: 2, off: 3, now: [], wait: '@has' }, BAD, { a: -90 });
    s += t.who('Emma', 250, 250, 1.6, { on: 2, off: 3, now: ['2@emma'], wait: 0 });
    // the role hangs on the server
    s += I.role(SX + 40, 270, 384, 'practice-desk-server', { on: 3, now: ['3@role', '4@one'], wait: '@role' }, { small: 1 });
    s += I.policy(96, 110, 470, 'What the role may do', [['Talk to Session Manager', { on: 4, off: 7, now: ['4@talk'], wait: '@talk' }, 'ok'], ['Read the app files', { on: 4, now: ['4@read'], wait: '@read' }, 'ok']], { on: 4, now: [], wait: '@two' }, { H: 54, c: '#6D7F52' });
    s += part('<g class="own">' + I.R(106, 176, 450, 46, 8, '#FBE4DC', BAD, 2) + '</g>' + k.xmark(130, 199) + text(154, 207, 'Talk to Session Manager', { s: 'text-decoration:line-through' }), KP({ on: 7, wait: '@without' }));
    // short keys
    s += I.pass('p10', SX + 40, 440, 384, 'A temporary key', 'It ends. A new one comes', { on: 5, now: ['5@ones'], wait: '@ask' }, { icon: 'key' }) + t.ar('M' + (SX + 30) + ',530 H472', [460, 530], { on: 5, off: 6, now: [], wait: '@gives' }, OK, { a: 180, w: 5 }) + t.txt(588, 512, 'reads the files', { on: 5, off: 6, wait: '@short' }, { a: 'middle', s: 'font-size:21px;font-weight:650' });
    // what it may not do
    [['Delete a file', '@delete'], ['Start a server', '@start']].forEach(function (q, i) { var y = 440 + i * 100; s += I.req('q10' + i, 330, y, 270, q[0], { on: 6, off: 7, now: [], wait: q[1] }, { sign: 0, icon: 'document', ic: '#8794AE' }) + t.ar('M' + (SX - 4) + ',' + (y + 33) + ' H628', [616, y + 33], { on: 6, off: 7, now: [], wait: q[1] }, '#8794AE', { a: 180 }) + I.lamp(214, y + 33, 0, { on: 6, off: 7, wait: q[1] + '+300' }, 'No'); });
    s += d.pill(331, 380, 'It can do nothing else', 'ok', { on: 6, off: 7, now: [], wait: '@nothing' });
    // without the first right
    s += d.sm(214, 440, 84, { on: 7, now: [], wait: '@calls' }) + t.ar('M' + (SX + 32) + ',201 H640 V440 H292', [280, 440], { on: 7, now: [], wait: '@calls' }, '#8794AE', { a: 180, dash: '10 8' }) + d.pill(470, 440, 'AWS refuses', 'bad', { on: 7, now: [], wait: '@refuses' }) + d.pill(331, 594, 'Emma has no way in', 'bad', { on: 7, now: [], wait: '@emma' });
    var WB = 384 - 40; return { s: s, dy: 0, go: d.each(7, function (n, mv) { if (n === 2 && mv) { var u = L(2, '@copy', 0); k.fly('k10', mv, [[0, [-500, 0], 0], [u, [-500, 0], 0], [u + 100, [-500, 0], 1, E], [u + 1000, [0, 0], 1]]); } else k.fly('k10', false, [[0, [0, 0], 1]]);
      I.passTime('p10', WB, n === 5 && mv, 1, n === 5 ? [[L(5, '@gives', 0) + 300, .1, 900], [L(5, '@short', 0) + 500, 1, 200]] : []); k.see('q100', 1); k.see('q101', 1); }) };
  };

  // step 11: the file first-start.sh, as it stands; it moves up
  var q = D.s, F = ['#!/bin/bash', D.c('# The server runs this script one time, as root, on its first start.'), 'set -euo pipefail', 'BUCKET=__BUCKET__', D.k('export') + ' DEBIAN_FRONTEND=noninteractive', '', 'echo ' + q('"1. packages"'), 'apt-get -q -o DPkg::Lock::Timeout=300 update', 'apt-get -q -o DPkg::Lock::Timeout=300 install -y \\', '  gunicorn python3-flask unzip curl', '', 'echo ' + q('"2. the command line of AWS"'), 'cd /tmp', 'curl -fsS -o aws.zip \\', '  ' + q('"https://awscli.amazonaws.com/awscli-exe-linux-$(uname -m).zip"'), 'unzip -q aws.zip', './aws/install', 'rm -rf aws aws.zip', '', 'echo ' + q('"3. a user for the app"'), 'useradd --system --shell /usr/sbin/nologin desk', '', 'echo ' + q('"4. the app files, read with the role of the server"'), 'mkdir -p /opt/practice-desk', 'aws s3 cp ' + q('"s3://$BUCKET/app/"') + ' /opt/practice-desk/ \\', '  --recursive --no-progress', '', 'echo ' + q('"5. the service"'), 'cp /opt/practice-desk/practice-desk.service /etc/systemd/system/', 'systemctl daemon-reload', 'systemctl enable --quiet --now practice-desk', 'echo ' + q('"first start: done"')].map(I.arn);
  d.FILE = F;
  S[11] = function () {
    var s = '', XX = 96, W = 896, H = 33, Y0 = 186, y = function (i) { return Y0 + i * H; }, R = 1006, RW = 178, NOW = { 0: [], 1: [], 2: ['7@line', '7@stops'], 6: ['3@installs'], 7: ['3@packages'], 8: ['3@packages'], 9: ['3@packages'], 11: ['3@aws'], 14: ['3@aws'], 16: ['3@aws'], 19: ['4@makes'], 20: ['4@user', '4@name'], 22: ['5@gets'], 24: ['5@files', '5@bucket'], 25: ['5@files'], 27: ['6@end'], 30: ['6@service'], 28: ['6@service'] };
    s += t.ide(XX, 104, W, 536, 'first-start.sh', { on: 0, now: ['1@script'] }) + '<clipPath id="f11c"><rect x="' + XX + '" y="164" width="' + W + '" height="470"/></clipPath><g clip-path="url(#f11c)"><g id="f11">' + F.map(function (l, i) { return t.src(XX + 12, y(i), W - 24, i + 1, l, { on: 0, now: NOW[i] || [] }); }).join('') + '</g></g>';
    s += part(k.known('document', R + RW / 2, 158, 84) + text(R + RW / 2, 236, 'The note', { a: 'middle', s: 'font-size:24px;font-weight:650' }), KP({ on: 1, now: ['1@note'], wait: '@note' })) + t.txt(R + RW / 2, 284, 'user data', { on: 2, wait: '@user' }, { a: 'middle', s: 'font-size:34px;font-weight:700;fill:#2F6FB4' });
    [['First start', 'as root', '@first', OK], ['Later starts', 'not again', '@one', '#8794AE']].forEach(function (p, i) { var Y = 320 + i * 92; s += part(I.hl(R, Y, RW, 78, 12) + '<rect class="sheet" x="' + R + '" y="' + Y + '" width="' + RW + '" height="78" rx="12"/>' + (i ? '' : k.tick(R + RW - 20, Y + 20)) + text(R + 16, Y + 34, p[0], { s: 'font-size:22px;font-weight:650' }) + text(R + 16, Y + 62, p[1], { c: 'k', s: 'font-size:21px' }), KP({ on: 2, now: i ? [] : ['2@root'], wait: i ? '@start' : p[2] })); });
    s += part(k.known('role', R + 34, 556, 48) + text(R + 66, 552, 'The role', { s: 'font-size:22px;font-weight:650' }) + text(R + 66, 580, 'no key here', { c: 'k', s: 'font-size:20px' }), KP({ on: 5, now: ['5@key'], wait: '@role' }));
    var P = [0, 0, 0, 4, 14, 17, 18, 0]; return { s: s, dy: 0, go: d.each(7, function (n, mv) { var p = [0, -P[n] * H], o = [0, -(P[n - 1] || 0) * H]; if (mv && n && P[n] !== P[n - 1]) k.fly('f11', mv, [[0, o, 1, E], [700, p, 1]]); else k.fly('f11', false, [[0, p, 1]]); }) };
  };
})();
