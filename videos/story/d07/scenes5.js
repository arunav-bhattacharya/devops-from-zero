/* Steps 22 to 24: when something simpler is enough, the rules, and the twelfth night. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D7, o = D.o, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, X = 96, W = 1088, NAVY = k.NAVY, i;

  // step 22: four cases
  S[22] = function () {
    var s = '', H = 124, R = 640, BIG = { s: 'font-size:28px;font-weight:700' };
    [['cloud', 'In a cloud', '@cloud', 'Your database', '@database'], ['node', 'On a Linux server', '@linux', 'For other people', '@people'], ['shell', 'A short list', '@short', 'Some commands', '@commands'], ['source', 'Hundreds of lines', '@hundreds', 'The script grows', '@grows']].forEach(function (r, i) { var y = 96 + i * 137, n = i + 2;
      s += part(D.box(X, y, W, H, '#F6F8FC', '#C3CEE2', 14, 1) + text(X + 50, y + 77, i + 1, D.mid(42, '#A9B9D6', 700)), KP(o(0, 0, { off: n }))) + D.card(X, y, W, H, text(X + 50, y + 77, i + 1, D.mid(42, '#2F6FD8', 700)), o(n, 0, { now: [n] })) + part(k.known(r[0], X + 118, y + 62, 58) + text(X + 166, y + 56, r[1], BIG), KP(o(n, r[2]))) + t.txt(X + 166, y + 90, r[3], o(n, r[4]), { c: 'k', s: 'font-size:23px' }); });
    s += t.ar('M560,158 H594', [606, 158], o(2, '@own'), NAVY, { w: 3.6, k: 1.3 }) + t.ar('M560,295 H594', [606, 295], o(3, '@systemd'), NAVY, { w: 3.6, k: 1.3 }) + t.ar('M560,432 H594', [606, 432], o(4, '@script'), NAVY, { w: 3.6, k: 1.3 }) + t.ar('M560,569 H594', [606, 569], o(5, '@language'), NAVY, { w: 3.6, k: 1.3 });
    var row = function (y, sign, a, b, o1, o2, bc) { return part(k.known(sign, R + 32, y + 62, 58) + text(R + 78, y + 56, a, BIG), KP(o1)) + t.txt(R + 78, y + 90, b, o2, { s: 'font-size:23px;font-weight:650;fill:' + (bc || D.OK) }); };
    s += row(96, 'backup', 'Its own backup is enough', 'Restore it one time too', o(2, '@own'), o(2, '@restore')) + row(233, 'schedule', 'A systemd timer', 'It also keeps its log', o(3, '@systemd'), o(3, '@log')) + row(370, 'shell', 'A script with strict mode', 'This is right', o(4, '@script'), o(4, '@right')) + row(507, 'python', 'A language such as Python', 'And write tests', o(5, '@language'), o(5, '@tests'));
    return { s: s, dy: 0 };
  };

  // step 23: the rules
  S[23] = function () {
    return { s: k.dos([['Test with an empty list', 'env -i: cron does not have yours', 2, '@test', '@cron'], ['Put strict mode at the top', 'Bash goes on after an error', 3, '@put', '@bash'], ['Check the result', 'The code does not know the file', 4, '@check', '@code']], [['Delete the old backup first', 'The new one can fail', 5, '@delete', '@fail'], ['Lose the error output', 'It has the reason', 6, '@lose', '@reason'], ['Use one key for all jobs', 'A stolen key opens all of them', 7, '@use', '@stolen']]), dy: 10 };
  };

  // step 24: the twelfth night, and your turn
  S[24] = function () {
    k.shell = 'bash'; k.dir = '~'; var s = '', T = {}, tx = X + 12, w = W - 24, O5 = { off: 5 }, CX = 400, CW = 784, f = { cols: 3, n: 3, dirs: ['/opt/bookshop/bin', '/usr/bin', '/bin'] }, FY = 296, c0;
    s += D.card(X, 92, 280, 184, '', o(1, 0, O5)) + D.night(X + 82, 184, 60, o(1, 0, O5)) + part(D.mono(X + 164, 160, '02:00', 27, 0, 0, 700) + text(X + 164, 200, 'Night 12', D.left(23)), KP(o(1, '@twelfth', O5))) + t.txt(X + 164, 236, 'cron', o(2, '@cron', O5), D.left(23, D.BLUE));
    s += t.who('Zoe', 640, 500, 2.3, { on: 1, off: 2, wait: '@zoe' }, {}, 0) + t.txt(640, 610, 'Zoe is asleep', o(1, '@zoe', { off: 2 }), D.mid(42, 0, 700)) + k.duoI('schedule', X, 350, 480, 'cron', 'Gives its nine folders', { on: 2, off: 3, wait: '@cron', now: ['2@cron'] }, { c: 'k' }, { on: 2, off: 3, wait: '@nine' }) + t.ar('M592,397 H684', [698, 397], o(2, '@starts', { off: 3 }), NAVY, { w: 4, k: 1.5 }) + k.duoI('source', 716, 350, 468, 'backup.sh', 'Brings its own list', { on: 2, off: 3, wait: '@script', now: ['2@list'] }, { s: 'font-weight:650;fill:' + D.OK }, { on: 2, off: 3, wait: '@brings' });
    s += D.cabinet(CX, 92, CW, 'The list of the script', o(2, '@script', { off: 5, now: [] }), f); for (i = 0; i < 3; i++) s += D.hook(CX, 92, CW, i, i ? '' : 'good', o(2, L(2, '@brings', 0) + (2 - i) * 240, { off: 5, now: i ? [] : ['2@list'] }), f);
    // new file, test, name, copy
    s += D.card(X, FY, 700, 156, '', o(3, 0, O5)) + D.rack(824, FY, 360, 156, 'archive', o(3, 0, O5)) + part('<g transform="translate(' + (X + 104) + ' ' + (FY + 64) + ')">' + D.dump('shop.new', '', '', 80) + '</g>', KP(o(3, '@new', O5))) + t.ar('M' + (X + 180) + ',' + (FY + 70) + ' H' + (X + 236), [X + 248, FY + 70], o(3, '@test', O5), NAVY, { w: 3.6, k: 1.3 }) + D.sign(X + 350, FY + 62, 0, o(3, '@yes', O5), 1.9) + part(D.mono(X + 350, FY + 128, 'test -s', 22, 0, 'middle', 700), KP(o(3, '@test', O5))) + t.ar('M' + (X + 452) + ',' + (FY + 70) + ' H' + (X + 508), [X + 520, FY + 70], o(3, '@yes', O5), NAVY, { w: 3.6, k: 1.3 }) + part('<g transform="translate(' + (X + 604) + ' ' + (FY + 64) + ')">' + D.dump('shop.dump', '', 'good', 80) + '</g>', KP(o(3, '@yes+200', O5)));
    s += D.mv('cp24', k.fileSign(0, 0, 66, 'good') + D.mono(44, 8, 'shop.dump', 22, D.OK, 0, 700), { on: 3, off: 5 }); T.cp24 = [[X + 604, FY + 64, 0], [3, '@copy', { o: 1 }, 140], [3, '@goes', { x: 932, y: FY + 96 }, 760]];
    // the morning
    s += t.term(X, 468, W, 176, 'Terminal', o(4, 0, O5)) + t.cmd(tx, 530, w, '$ cat backup.log', o(4, 0, O5)) + t.cmd(tx, 560, w, 'backup done', o(4, '@backup', { off: 5, now: ['4@done'] })) + t.cmd(tx, 594, w, '$ ls -l /srv/backup', o(4, '@this', O5)) + t.cmd(tx, 624, w, D.LS('4 02:00'), o(4, '@true', { off: 5, now: ['4@true'] })) + t.txt(tx + 180, 568, 'Line 12, in the morning', o(4, '@twelfth', O5), { s: 'font-size:22px;font-weight:600;fill:#8FE0AE' });
    // the claim: three words
    [['settings', 'Its settings', 'export PATH=...', '@settings'], ['guardrail', 'A stop', 'set -euo pipefail', '@stop'], ['test', 'A proof', 'test -s', '@prove']].forEach(function (q, i) { var x = X + i * 372; s += D.card(x, 100, 344, 236, k.known(q[0], x + 172, 172, 84) + text(x + 172, 260, q[1], D.mid(34, 0, 700)) + D.mono(x + 172, 304, q[2], 23, '#2F6FD8', 'middle', 700), o(5, q[3], { now: ['5' + q[3]] })); });
    s += t.txt(640, 480, 'A script that runs alone', o(5, 0, { off: 6 }), D.mid(48, D.BLUE, 700));
    s += D.card(X, 364, W, 270, text(640, 414, 'Your turn: one of your own scripts', D.mid(31, 0, 700)), o(6, 0, { now: [] })) + part('<g class="own"><rect x="' + (X + 40) + '" y="442" width="1008" height="84" rx="16" fill="#15171A"/></g><text class="mono own" xml:space="preserve" x="640" y="495" text-anchor="middle" style="font-size:31px;font-weight:700;fill:#E9EBEE"><tspan fill="#8DB8FF">env -i</tspan> PATH=/usr/bin:/bin ./your-script.sh</text>', KP(o(6, '@start'))) + t.txt(640, 594, 'Does it still work?', o(7, 0), D.mid(42, D.BLUE, 700));
    return { s: s, dy: 0, go: D.go(7, T) };
  };
})();
