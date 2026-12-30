/* Steps 20 to 22: when it is needed, dos and don'ts, the night again with the right condition. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, J = k.J, t = k.work, part = k.part, text = k.text, KP = t.KP, L = k.when, T = k.tokd, W = k.watch, X = 96, GX = D.GX, GW = D.GW;

  S[20] = function () {
    var s = '', H = 112, y = function (i) { return 92 + i * 128; }, Q = [['Only know that a run failed', '@only', '@email', 'The email of GitHub', '@enough'], ['Somebody must get up at night', '@somebody', '@alarm', 'An alarm with failure()', '@failure'], ['Two jobs need one value', '@two', '@give', 'An output', '@output'], ['The same lines, the third time', '@same', '@make', 'A shared file', '@shared']];
    s += Q.map(function (q, i) { var n = i + 2; return D.sheet(X, y(i), 1088, H, A(n, q[1], [])) + D.t(X + 32, y(i) + 67, q[0], 28, A(n, q[1]), 0, 0, 650) + D.ar(600, y(i) + 56, 676, y(i) + 56, A(n, q[2])) + part('<rect class="hl" x="690" y="' + (y(i) + 10) + '" width="480" height="92" rx="20"/><g class="own"><rect x="696" y="' + (y(i) + 16) + '" width="468" height="80" rx="15" fill="#E3F1E7" stroke="#7FB59B" stroke-width="1.8"/>' + (i ? k.known(['', 'alarm', 'package', 'document'][i], 744, y(i) + 56, 52) : D.envD(716, y(i) + 38, 56, '#2F7D55')) + '</g>' + text(790, y(i) + 66, q[3], { s: 'font-size:28px;font-weight:700;fill:#1F5B3E' }), KP(A(n, q[2], [n + q[4]]))); }).join('');
    s += D.big(640, 330, 'All this?', 84, A(0, 0, [], 2)) + D.t(640, 420, 'Often, you need less', 42, A(1, '@often', [], 2), D.BLUET, 'middle', 650) + D.t(640, 634, 'Two times: leave the lines as they are', 28, A(6, '@two'), D.GREYT, 'middle', 650);
    return { s: s, dy: 0, go: {} };
  };

  S[21] = function () {
    return { s: k.dos([['Break a deploy on purpose', 'A quiet alarm proves nothing', 2, '@break', '@quiet'], ['failure() for an alarm', 'It rings only after a fault', 3, '@use', '@rings'], ['!cancelled() for a report', 'After a good run and after a bad one', 4, '@use', '@want']],
      [['always() on a deploy', 'It also runs after a red test', 5, '@always', '@also'], ['A password in an output', 'GitHub does not pass it on', 6, '@password', '@github'], ['The text of a stranger in a command', 'With env, it stays a text', 7, '@text', '@env']]), dy: 8 };
  };

  S[22] = function () {
    var s = '', RX = 884, DY = 108, DH = 240, ON = function (n, w, now) { return A(n, w, now, 6); };
    // the evening
    s += t.who('Sam', 330, 460, 3.4, A(0, 0, ['1@look'], 3)) + D.sheet(620, 180, 540, 300, A(0, 0, ['1@condition'], 3)) + part(D.moonD(700, 268, 32) + text(760, 278, 'The same night', { s: 'font-size:34px;font-weight:700' }), KP(A(0, 0, [], 3))) + D.plate(660, 350, 460, 'if: failure() &amp;&amp; ...', A(1, '@condition', ['1@condition'], '2@starts'), { mono: 1, st: 'new', z: 26 }) + D.t(660, 372, 'He starts the deploy', 28, A(2, '@starts', [], 3), 0, 0, 650) + D.t(660, 420, 'and goes home', 28, A(2, '@home', [], 3), 0, 0, 650);
    // the row of doors at night
    var ST = [[['', 3, 0], ['ok', 3, '@night']], [['', 3, 0], ['ok', 3, '@new']], [['', 3, 0], ['bad', 3, '@red', ['3@red']]], [['', 3, 0], ['ok', 4, '@runs', ['4@runs']]]], w4 = 185, gx = function (i) { return X + i * (w4 + 9.4); };
    D.STEPS.forEach(function (n, i) { s += D.plate(gx(i), DY, w4, i < 3 ? 'success()' : 'failure() ...', ON(3, 0, i === 3 ? ['4@question'] : []), { mono: 1, st: i < 3 ? 'blue' : 'new' }) + D.gates(gx(i), DY, w4, DH, n, ST[i], { fs: 23, off: 6 }); });
    s += k.duo(X, 470, 372, 'Did the deploy fail?', 'Yes, so the alarm runs', ON(4, '@did', ['4@question']), D.OK, {}, ON(4, '@yes')) + D.sheet(484, 470, 384, 160, ON(3, 0)) + part(k.known('bookshop', 544, 550, 68), KP(ON(3, 0))) + D.shop(724, 566, 1.4, 0, A(3, '@start', ['3@start'], '5@open')) + D.shop(724, 566, 1.4, 1, A(5, '@open', ['5@open'], 6));
    s += D.phone(RX + 14, 92, 272, 554, ON(3, 0, []), '02:10') + part(D.moonD(RX + 150, 540, 34, '#B9C7E2'), KP(ON(3, 0))) + D.sheet(RX + 32, 218, 236, 176, ON(5, '@rings', ['5@rings'])) + part(W.bellD(RX + 64, 254, 32, '#B4553F') + text(RX + 92, 262, 'Alarm', { s: 'font-size:23px;font-weight:700' }) + text(RX + 48, 304, 'Version', { s: 'font-size:23px;font-weight:600' }) + '<text class="own mono" x="' + (RX + 48) + '" y="338" style="font-size:20px;font-weight:700;fill:#1F3A78">' + D.VER + '</text>' + text(RX + 48, 372, 'did not start', { s: 'font-size:23px;font-weight:600' }), KP(ON(5, '@rings')));
    // the claim
    s += D.sheet(X, 100, 1088, 280, A(6, 0, [])) + [['A step runs only if all steps before it', '@step', '#1F2A44'], ['were good, unless you write', '@good', '#1F2A44'], ['a different condition.', '@different', '#1F5B3E']].map(function (q, j) { return D.big(640, 184 + j * 76, q[0], 50, A(6, q[1]), q[2]); }).join('');
    s += D.plate(X + 56, 432, 420, 'success()', A(6, '@good', [], 7), { mono: 1, st: 'blue', z: 28 }) + D.t(X + 266, 520, 'The default', 27, A(6, '@good', [], 7), 0, 'middle', 650) + D.ar(596, 454, 684, 454, A(6, '@unless', [], 7)) + D.plate(708, 432, 420, 'failure() &amp;&amp; ...', A(6, '@write', ['6@write'], 7), { mono: 1, st: 'new', z: 28 }) + D.t(918, 520, 'Your own condition', 27, A(6, '@write', [], 7), D.OKT, 'middle', 650);
    // today
    [[X, 1, 'Find each condition', 'with the word failure', 7, '@find', '@failure'], [652, 2, 'Make one run fail', 'on purpose', 8, '@make', '@purpose']].forEach(function (q) { s += part('<rect class="hl" x="' + (q[0] - 7) + '" y="403" width="546" height="144" rx="22"/><rect class="sheet" x="' + q[0] + '" y="410" width="532" height="130" rx="16"/><circle class="own" cx="' + (q[0] + 60) + '" cy="475" r="28" fill="#2C4273"/><text class="own" x="' + (q[0] + 60) + '" y="487" text-anchor="middle" style="font-size:34px;font-weight:700;fill:#fff">' + q[1] + '</text>' + text(q[0] + 112, 468, q[2], { s: 'font-size:33px;font-weight:700' }), KP(A(q[4], q[5], [q[4] + q[5]]))) + D.t(q[0] + 112, 510, q[3], 26, A(q[4], q[6]), 0, 0, 500); });
    s += D.cs(X + 150, 564, 60, T.f('failure()'), 'failure()', A(7, '@brackets', ['7@brackets']), { z: 30, w: 232 }) + D.flag(918 - D.flagW('The alarm comes', 27) / 2, 594, 'The alarm comes', 'ok', A(8, '@alarm', ['8@alarm']), 27);
    return { s: s, dy: 0, go: {} };
  };
})();
