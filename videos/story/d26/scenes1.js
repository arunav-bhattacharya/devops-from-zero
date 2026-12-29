/* Steps 2 and 3: the page of the run in the morning, and the line with the condition that looks right. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, J = k.J, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, L = k.when, T = k.tokd, W = k.watch;

  S[2] = function () {
    var s = '', X = 96, WW = 700, RX = 820, RW = 364, ry = function (i) { return 296 + i * 86; }, SX = 366, SW = 410;
    s += t.who('Sam', 300, 440, 3.3, A(0, 0, ['1@sam'], 2)) + D.sheet(550, 250, 620, 240, A(1, '@bookshop', ['1@bookshop'], 2)) + part(k.known('bookshop', 650, 370, 130) + text(744, 358, 'Bookshop', { s: 'font-size:46px;font-weight:700' }) + text(744, 408, 'An online shop for books', { s: 'font-size:28px' }), KP(A(1, '@bookshop', [], 2)));
    // what a deploy does
    s += D.place(96, 170, 380, 330, 'github', 'GitHub', A(2, 0, ['2@github'], 3)) + part(k.known('pipeline', 286, 330, 110) + text(286, 432, 'The workflow deploy', { a: 'middle', s: 'font-size:27px;font-weight:650' }), KP(A(2, '@workflow', [], 3)));
    s += D.rack(804, 170, 380, 330, 'The server', A(2, 0, ['2@server'], 3)) + part(k.known('bookshop', 1060, 330, 110) + text(1060, 432, 'Bookshop', { a: 'middle', s: 'font-size:27px;font-weight:650' }), KP(A(2, 0, [], 3))) + D.ar(490, 335, 790, 335, A(2, '@puts', [], 3)) + D.t(640, 300, 'deploy', 30, A(2, '@deploy', [], 3), D.BLUET, 'middle', 700);
    s += D.g('v2', k.known('package', 0, 0, 74) + '<g class="own"><rect x="-38" y="42" width="76" height="34" rx="17" fill="#2F6FD8"/></g><text class="own" x="0" y="66.500" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">new</text>', A(2, '@puts', [], 3));
    // the page of the run
    s += k.run(X, 92, WW, 554, 'bookshop / shop', 'deploy', A(3, 0, ['3@page'])) + D.t(X + 24, 178, 'The run of the night', 28, A(3, 0), 0, 0, 700) + part(D.moonD(X + 320, 168, 14), KP(A(3, 0)));
    s += J.card(X + 24, 210, 222, 'build', 'ok', A(3, 0, []), { h: 64 }) + J.card(X + 24, 290, 222, 'deploy', 'bad', A(3, 0, ['3@deploy']), { h: 64 }) + D.svg('<path d="M' + (X + 246) + ',322 H' + (SX - 10) + '" stroke="#CF8F7C" stroke-width="3"/>', A(3, '@four')) + D.t(SX, 270, 'The job deploy: four steps', 24, A(3, '@four'), 0, 0, 650);
    D.STEPS.forEach(function (n, i) { var y = ry(i) - 6, w = SW, st = ['ok', 'ok', 'bad', 'skip'][i], at = [[4, '@green'], [4, '@green+160'], [4, '@red'], [6, '@gray']][i], q = [3, '@four+' + (150 + i * 170)]; s += J.card(SX, y, w, n, '', { on: q[0], wait: q[1], off: at[0] + at[1], now: [] }, { h: 70 }) + J.card(SX, y, w, n, st, { on: at[0], wait: at[1], now: [[4, 4, 4, 6][i] + ['@green', '@green', '@red', '@gray'][i]].concat(i === 2 ? ['5@setting'] : []) }, { h: 70, right: i === 3 ? 'skipped' : '' }); });
    // at the right: who reads it, the log, skipped, the email
    s += t.who('Sam', RX + 182, 300, 2.300, A(3, 0, ['3@he'], 5)) + D.t(RX + 182, 420, 'In the morning', 27, A(3, '@morning', [], 5), 0, 'middle', 650);
    s += D.term(RX, 92, RW, 4, 'Deploy, the log', A(5, 0)).replace('>zsh<', '><') + [['The new version starts.', 0, '@new', []], ["KeyError: 'DISCOUNT'", 1, '@setting', ['5@setting']], ['The shop does not answer.', 0, '@stopped', ['5@stopped']]].map(function (q, i) { return D.c(RX, 92, RW, i, q[1] ? D.RD(q[0]) : q[0], A(5, q[2], q[3]), q[1]); }).join('');
    s += k.duo(RX, 326, RW, 'Skipped', 'GitHub did not run it', A(6, '@skipped', ['6@skipped']), '#9AA5B8', {}, A(6, '@not'));
    s += D.sheet(RX, 446, RW, 200, A(7, '@email', ['7@email'])) + part(D.envD(RX + 28, 484, 108) + text(RX + 82, 594, 'An email', { a: 'middle', s: 'font-size:24px;font-weight:650' }), KP(A(7, '@email'))) + part('<g class="own"><rect x="' + (RX + 154) + '" y="462" width="82" height="168" rx="15" fill="#24345A"/><rect x="' + (RX + 161) + '" y="470" width="68" height="152" rx="9" fill="#EDF1F8"/></g>' + D.moonD(RX + 193, 520, 18) + D.envD(RX + 175, 562, 40), KP(A(7, '@sent')))
      + D.t(RX + 252, 554, 'No sound', 22, A(7, '@wakes'), D.BADT, 0, 700);
    return { s: s, dy: 0, go: D.go(7, G.track('v2', [400, 335, 1], [[2, '@puts', [890, 318, 1], 1100]])) };
  };

  S[3] = function () {
    var s = '', X = 96, WW = 1088, lines = ['      - ' + T.k('name') + ': Ring the alarm', '        ' + T.k('if') + ': steps.deploy.outcome == ' + T.s("'failure'"), '        ' + T.k('run') + ': ./alarm.sh ' + T.s('"The deploy failed"')], CR = function (from, len, o) { return k.ring(X + 68 + from * 12 - 2, 92 + 74 + 34 - 14, len * 12 + 4, 27, 4, o); };
    // the shop is open again
    s += t.who('Sam', 270, 440, 3, A(0, 0, ['1@sam'], 2)) + D.server(520, 190, 640, 310, 'The server', A(0, 0, [], 2), { no: 1 }) + part(k.known('bookshop', 620, 330, 110) + text(700, 344, 'Bookshop', { s: 'font-size:38px;font-weight:700' }), KP(A(0, 0, [], 2)));
    s += D.cs(560, 418, 56, 'DISCOUNT: ' + T.n('"10"'), 'DISCOUNT: "10"', A(1, '@setting', ['1@setting'], 2), { z: 24 }) + D.t(800, 454, 'the setting', 25, A(1, '@setting', [], 2)) + D.shop(1040, 330, 1.35, 0, A(0, 0, [], '1@open')) + D.shop(1040, 330, 1.35, 1, A(1, '@open', ['1@open'], 2));
    // the file
    s += D.ide(X, 92, WW, 'deploy.yml', 3, A(2, 0, ['2@file']), '.github/workflows') + D.src(X, 92, WW, 0, 52, lines[0], A(2, '@step', ['2@alarm'])) + D.src(X, 92, WW, 1, 53, lines[1], A(3, 0, ['3@line', '4@says'])) + D.src(X, 92, WW, 2, 54, lines[2], A(2, '@step+200', []));
    s += CR(8, 2, A(3, '@if', [], 4)) + CR(12, 20, A(4, '@result', [], 5)) + CR(36, 9, A(4, '@failure', [], 5));
    s += t.who('Sam', 270, 520, 2.4, A(2, 0, ['2@he'], 4)) + J.card(480, 330, 704, 'Ring the alarm', '', A(2, '@alarm', ['2@alarm'], 4), { h: 110, fs: 34, icon: 'alarm' }) + part('<rect class="hl" x="474" y="474" width="716" height="142" rx="20"/><rect class="sheet" x="480" y="480" width="704" height="130" rx="15"/><text class="mono own" x="520" y="562" style="font-size:46px;font-weight:700;fill:#2F5FB0">if</text>' + text(610, 556, 'A special line: a condition', { s: 'font-size:32px;font-weight:650' }), KP(A(3, '@if', ['3@if'], 4)));
    s += k.duo(X, 340, 532, 'steps.deploy.outcome', 'The result of the step deploy', A(4, '@result', ['4@result'], 5), 0, {}, A(4, '@result', [], 5)) + k.duo(652, 340, 532, "== 'failure'", 'Is it a failure?', A(4, '@failure', ['4@failure'], 5), 0, {}, A(4, '@failure', [], 5));
    s += D.sheet(X, 480, WW, 130, A(4, '@run', ['4@run'], 5)) + D.t(640, 558, 'Run this step if the deploy failed', 38, A(4, '@run', [], 5), 0, 'middle', 700);
    // the question
    s += J.card(X, 306, 440, 'Deploy', 'bad', A(5, 0, ['5@failure'], 6), { h: 110, fs: 34, right: 'failure' }) + D.ar(552, 361, 700, 361, A(5, '@why', [], 6)) + J.card(716, 306, 468, 'Ring the alarm', 'skip', A(5, '@why', ['5@not'], 6), { h: 110, fs: 34, right: 'skipped' }) + D.big(640, 580, 'Why?', 92, A(5, '@why', [], 6), D.BLUET);
    // each good run, and the run that nobody made
    [0, 1, 2, 3, 4].forEach(function (i) { var x = X + i * 221.500; s += D.sheet(x, 300, 202, 176, A(6, '@each+' + i * 130, [])) + part(text(x + 101, 336, 'A good run', { a: 'middle', s: 'font-size:22px;font-weight:650' }) + J.icon(x + 34, 376, 'ok', 1.3) + text(x + 60, 384, 'Deploy', { s: 'font-size:23px;font-weight:600' }) + J.icon(x + 34, 434, 'skip', 1.3) + text(x + 60, 442, 'The alarm', { s: 'font-size:23px;font-weight:600;fill:#5A6680' }), KP(A(6, '@each+' + i * 130, i ? [] : []))); });
    s += D.t(640, 532, 'Skipped each time, and it looked right', 28, A(6, '@skipped', [], 7), D.GREYT, 'middle', 650);
    s += D.gap(X, 506, WW, A(7, 0), 0, 134) + J.sign(X + 74, 573, 2.400, 'bad', A(7, '@fail')) + D.t(X + 130, 564, 'A run that fails on purpose', 32, A(7, '@fail'), D.BADT, 0, 700) + D.t(X + 130, 606, 'Never tried', 27, A(7, '@nobody'), D.BADT, 0, 600);
    return { s: s, dy: 0, go: {} };
  };
})();
