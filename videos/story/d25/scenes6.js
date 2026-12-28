/* Steps 20 to 22: when it is needed, dos and don'ts, the train again. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, J = k.J, t = k.work, part = k.part, text = k.text, KP = t.KP, NAVY = k.NAVY, L = k.when;

  S[20] = function () {
    var s = '', Y = [92, 240, 388], H = 134, RX = 620, RW = 564, q = [['person', 'You work alone', 'Your checks end in two minutes', '@alone', '@two', 2], ['merge', 'People merge early', 'Before the result comes', '@people', '@before', 4], ['python', 'One version of Python', 'Your code runs on no other one', '@runs', '@only', 5]];
    q.forEach(function (r, i) {
      s += part('<rect class="hl" x="90" y="' + (Y[i] - 6) + '" width="482" height="' + (H + 12) + '" rx="24"/><rect class="sheet" x="96" y="' + Y[i] + '" width="470" height="' + H + '" rx="18"/>' + k.known(r[0], 158, Y[i] + H / 2, 74) + text(216, Y[i] + 62, r[1], { s: 'font-size:29px;font-weight:700' }) + text(216, Y[i] + 100, r[2], { s: 'font-size:23px' }), KP(A(1, '@three+' + i * 200, [r[5] + r[3]])));
      s += part('<rect class="sheet" x="' + RX + '" y="' + Y[i] + '" width="' + RW + '" height="' + H + '" rx="18"/>', KP(A(r[5], 0))) + t.ar('M576,' + (Y[i] + H / 2) + ' H592', [608, Y[i] + H / 2], A(r[5], r[4]), NAVY, { w: 4, k: 1.3 });
    });
    s += D.t(RX + 28, Y[0] + 45, 'One job is enough', 27, A(2, '@one', ['2@job']), D.OKT, 0, 700) + J.card(RX + 24, Y[0] + 66, 250, '1. Style', 'ok', A(3, '@style', ['3@style']), { h: 56, fs: 24 }) + J.card(RX + 290, Y[0] + 66, 250, '2. Tests', 'ok', A(3, '@tests', ['3@tests']), { h: 56, fs: 24 });
    s += D.t(RX + 28, Y[1] + 45, 'Split the job, and set the rule', 27, A(4, '@split', ['4@rule']), D.OKT, 0, 700) + ['lint', 'test', 'build'].map(function (n, i) { return J.card(RX + 24 + i * 176, Y[1] + 66, 164, n, 'ok', A(4, '@split+' + i * 140, ['4@split']), { h: 56, fs: 24 }); }).join('');
    s += D.t(RX + 28, Y[2] + 45, 'You need no matrix', 27, A(5, '@no', ['5@matrix']), 0, 0, 700) + J.card(RX + 24, Y[2] + 66, 250, 'test', 'ok', A(5, '@no', []), { h: 56, fs: 24 }) + J.card(RX + 290, Y[2] + 66, 250, 'matrix', 'skip', A(5, '@matrix'), { h: 56, fs: 24 });
    s += k.duoI('github', 96, 548, 532, 'A public repository', 'Rulesets are free', A(6, '@public', ['6@free']), {}, A(6, '@rulesets')) + k.duoI('key', 652, 548, 532, 'A private repository', 'Rulesets need a paid plan', A(6, '@private', ['6@paid']), {}, A(6, '@need'));
    return { s: s, dy: 0, go: {} };
  };

  S[21] = function () {
    return { s: k.dos([['Put the quick check first', 'People read an early answer', 2, '@put', '@people'], ['Stop the old run after a new push', 'Nobody needs its result', 3, '@stop', '@nobody'], ['Set timeout-minutes: 10', 'A job that hangs blocks the merge', 4, '@set', '@because']],
      [['Start a required check only for some files', 'It does not start, and the merge waits', 5, '@start', '@not#2'], ['A password in a cache', 'Each pull request can read it', 6, '@password', '@each'], ['Require a test that is red by chance', 'It teaches people to ignore red', 7, '@require', '@teaches']]), dy: 8 };
  };

  S[22] = function () {
    var s = '', X = 96, W = 640, RX = 776, RW = 408, W6 = ['Gift wrap', 'Book of the month', 'Search by author', 'New logo', 'Dark page', 'Shorter mail'], P = ['Tom', 'Olivia', 'Victor', 'Zoe', 'Olivia', 'Tom'], TW = D.tower, d = k.pen, z = .46, H = TW.pitch;
    var stop = function (x, y, zz, o) { return part((zz > 1.5 ? k.under(x, y, 116, 52, zz) : '') + k.draw('TrainStop', x, y, zz, {}), KP(o)); };
    s += t.who('Zoe', 270, 370, 2.7, A(0, 0, ['1@zoe'], 2)) + stop(850, 330, 1.95, A(0, 0, ['1@train'], 2)) + D.t(270, 590, 'In the train again', 28, A(0, 0, [], 2), 0, 'middle', 650) + D.t(850, 590, 'The day of the next release', 28, A(1, '@release', [], 2), 0, 'middle', 650);
    // main: six changes, each with four ticks
    s += t.win(X, 92, W, 542, 'Commits on main', 'github', A(2, 0, ['2@main'], 5)) + W6.map(function (n, i) { var y = 186 + i * 76, one = i === 2, w = '@each+' + i * 120; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 35) + '" width="' + (W - 24) + '" height="70" rx="13"/><rect class="sheet" x="' + (X + 18) + '" y="' + (y - 30) + '" width="' + (W - 36) + '" height="60" rx="11"/>' + k.ink.portrait(X + 54, y + 25, .54, P[i], 1, {}) + text(X + 92, y + 9, n, { s: 'font-size:26px;font-weight:600' }), KP(A(2, 0, one ? ['3@one'] : [], 5))) + [0, 1, 2, 3].map(function (j) { return J.sign(X + W - 160 + j * 38, y, 1.3, 'ok', A(2, w, [], 5)); }).join(''); }).join('');
    s += t.who('Zoe', RX + 90, 206, 1.35, A(2, 0, ['4@zoe'], 5)) + D.flag(RX + 172, 160, 'Main is green', 'ok', A(2, '@green', ['2@green'], 5), 25);
    s += t.win(RX, 330, RW, 300, 'Search by author', 'pull-request', A(3, 0, ['3@one'], 4)) + J.card(RX + 24, 410, RW - 48, 'lint', 'bad', A(3, '@red', ['3@red'], 4), { h: 60 }) + t.ar('M' + (RX + RW / 2) + ',476 V494', [RX + RW / 2, 508], A(3, '@repaired', [], 4), NAVY, { a: 90, w: 4, k: 1.2 }) + J.card(RX + 24, 516, RW - 48, 'lint', 'ok', A(3, '@repaired', ['3@repaired'], 4), { h: 60, right: 'repaired' }) + D.t(RX + RW / 2, 612, 'Main never saw the fault', 23, A(3, '@never', [], 4), D.OKT, 'middle', 650);
    s += stop(RX + RW / 2, 440, 1.12, A(4, 0, ['4@station'], 5)) + D.flag(RX + 78, 604, 'The release goes out', 'ok', A(4, '@sends', ['4@sends'], 5), 24);
    // the claim, and the tower with the right order
    s += part('<rect class="hl" x="89" y="93" width="1102" height="294" rx="28"/><rect class="sheet" x="96" y="100" width="1088" height="280" rx="22"/>', KP(A(5, 0, []))) + [['Quick checks first, slow ones last,', '@quick', '#1F2A44'], ['and a rule that stops the merge', '@rule', '#1F2A44'], ['when a check is red.', '@one', '#8E3A26']].map(function (q, j) { return D.big(136, 186 + j * 70, q[0], 43, A(5, q[1]), q[2], 0); }).join('');
    var sv = function (i, gap, n) { var y = 84 + i * H; return TW.sieve(d, 0, y, gap) + '<text x="-24" y="' + (y + 36) + '" text-anchor="end" style="font-size:47px;font-weight:650;fill:#24345A">' + n + '</text>'; };
    s += part('<g class="own" transform="translate(1016 122) scale(' + z + ')">' + TW.frame(d, 0, 0) + sv(0, 27, 'style') + sv(1, 14, 'tests') + sv(2, 7, 'image') + TW.tray(d, 0, 456, 1) + d.disc(134, 69, 14, d.c.red, 1.4) + '<text x="-24" y="494" text-anchor="end" style="font-size:47px;font-weight:650;fill:#24345A">main</text></g>', KP(A(5, '@quick', [])));
    [[96, 1, 'Look at your last ten merges', 'How many came before the checks?', '@look', '@many', 6, '6@look'], [652, 2, 'Put the quick check first', 'Then set the rule', '@change', '@set', 7, '7@change']].forEach(function (q) { s += part('<rect class="hl" x="' + (q[0] - 7) + '" y="423" width="546" height="164" rx="24"/><rect class="sheet" x="' + q[0] + '" y="430" width="532" height="150" rx="18"/><circle class="own" cx="' + (q[0] + 54) + '" cy="505" r="28" fill="#2C4273"/><text class="own" x="' + (q[0] + 54) + '" y="517" text-anchor="middle" style="font-size:34px;font-weight:700;fill:#fff">' + q[1] + '</text>' + text(q[0] + 100, 496, q[2], { s: 'font-size:29px;font-weight:700' }), KP(A(q[6], q[4], [q[7]]))) + D.t(q[0] + 100, 540, q[3], 24, A(q[6], q[5]), 0, 0, 500); });
    return { s: s, dy: 0, go: {} };
  };
})();
