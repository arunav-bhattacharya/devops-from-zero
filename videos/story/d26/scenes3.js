/* Steps 6 to 8: the condition as a door in front of a step, the hidden success(), the four status functions. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, J = k.J, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, L = k.when, T = k.tokd, GX = D.GX, GW = D.GW;

  S[6] = function () {
    var s = '', DH = 250, DY = 150;
    // one step, and its question
    s += D.plate(96, 176, 330, 'if:', A(1, '@if', ['1@if'], 2), { mono: 1, z: 28 }) + D.gate(96, 176, 330, 300, 'The question', '', A(1, '@question', ['1@question'], 2), { fs: 30 }) + D.ar(446, 378, 556, 378, A(1, '@step', [], 2)) + J.card(576, 312, 608, 'Ring the alarm', '', A(1, 0, ['1@step'], 2), { h: 132, fs: 44, icon: 'alarm' }) + D.t(880, 490, 'A step', 28, A(1, 0, [], 2), D.GREYT, 'middle');
    // yes and no
    [['Yes', 'ok', '@yes', 'The step runs', D.OKT], ['No', 'skip', '@no#2', 'GitHub skips it', D.GREYT]].forEach(function (q, i) { var y = 92 + i * 282, on = A(2, q[2], ['2' + q[2]], 3); s += D.sheet(96, y, 1088, 262, on) + D.gate(126, y - 26, 250, 206, '', q[1], A(2, q[2], [], 3), { no: 1 }) + D.big(474, y + 152, q[0], 60, A(2, q[2], [], 3), q[4]) + D.ar(560, y + 131, 660, y + 131, A(2, q[2], [], 3)) + J.card(680, y + 52, 476, 'Ring the alarm', q[1], A(2, i ? '@skips' : '@runs', [], 3), { h: 92, fs: 32 }) + D.t(918, y + 200, q[3], 28, A(2, i ? '@skips' : '@runs', [], 3), q[4], 'middle', 650); });
    // the row of doors
    D.STEPS.forEach(function (n, i) {
      var red = i === 1, late = i > 1;
      s += D.gates(GX[i], DY, GW, DH, n, [['', 3, 0, i < 3 ? ['3@steps'] : []], [late ? 'skip' : red ? 'bad' : 'ok', 6, late ? '@next+' + (i - 2) * 260 : red ? '@red' : 0, i ? ['6' + (late ? '@next' : '@red')] : []]], { fs: 28 });
      if (i < 3) s += D.plate(GX[i], DY, GW, 'no line', A(3, '@no', [], '4@too'), { st: 'pale', z: 22 }) + D.plate(GX[i], DY, GW, 'all good until now?', A(4, '@too+' + i * 160, ['4@good'], '5@success'), { z: 24 }) + D.plate(GX[i], DY, GW, 'success()', A(5, '@success+' + i * 120, ['5@success']), { mono: 1, st: 'blue', z: 26 });
      else s += D.plate(GX[3], DY, GW, 'if: ...', A(3, 0, []), { mono: 1, z: 24 });
    });
    s += D.t(640, 566, 'Do they run without a question?', 36, A(3, '@without', [], 4), D.BLUET, 'middle', 700) + D.t(640, 566, 'No: GitHub asks this one for them', 36, A(4, '@them', [], 5), D.BLUET, 'middle', 700) + k.duo(320, 520, 640, 'success()', 'A question with a name, and two brackets', A(5, '@name', ['5@name'], 6), D.SK, {}, A(5, '@brackets', [], 6)) + k.duo(320, 520, 640, 'One red step', 'The job stops here', A(6, '@why', ['6@stops']), D.CLAY, {}, A(6, '@stops'));
    return { s: s, dy: 0, go: {} };
  };

  S[7] = function () {
    var s = '', Z = 32, cw = Z * .6, H1 = 'success() &amp;&amp; ', own = 33 * cw + 44, X2 = 1184 - own, X1 = 96, W1 = X2 - X1 - 16, Y = 116, HH = 78;
    s += D.cs(X2, Y, HH, 'steps.deploy.outcome == ' + T.s("'failure'"), "steps.deploy.outcome == 'failure'", A(0, 0, ['1@condition', '3@deploy']), { z: Z, w: own }) + D.t(X2 + 6, Y + 114, 'The condition of Sam', 25, A(0, 0), 0, 0, 650);
    s += D.gap(X1, Y, W1, A(1, '@two', [], '2@success'), '#4F8AEA', HH) + D.cs(X1, Y, HH, 'success() &amp;&amp;', 'success() &&', A(2, '@success', ['2@success', '3@good', '7@hidden']), { z: Z, w: W1, c: ['#2F6FD8', '#FFFFFF'], b: 1 }) + D.t(X1 + 6, Y + 114, 'GitHub adds this', 25, A(2, '@puts'), D.BLUET, 0, 650);
    s += D.big(640, 330, '1 question, and GitHub asks 2', 50, A(1, '@one', [], 2)) + k.duo(X1, 270, 532, '&amp;&amp;', 'Two signs for: and', A(2, '@signs', ['2@signs'], 3), D.SK, {}, A(2, '@and', [], 3)) + k.duo(652, 270, 532, 'In front of his text', 'It is not in the file', A(2, '@front', [], 3), 0);
    // the two questions, and two nights as two rows
    var cx = [470, 760, 1056], ry = [388, 492], o = function (n, w, now) { return A(n, w, now, 6); };
    s += D.sheet(96, 262, 1088, 306, o(3, 0, []));
    s += part('<rect class="hl" x="350" y="276" width="240" height="54" rx="12"/>' + text(cx[0], 311, 'All good until now?', { a: 'middle', s: 'font-size:25px;font-weight:700' }), KP(o(3, '@good', ['3@good']))) + D.t(615, 311, 'and', 25, o(3, '@and'), D.BLUET, 'middle', 700) + part('<rect class="hl" x="641" y="276" width="238" height="54" rx="12"/>' + text(cx[1], 311, 'Did the deploy fail?', { a: 'middle', s: 'font-size:25px;font-weight:700' }), KP(o(3, '@did', ['3@did']))) + D.t(cx[2], 311, 'The alarm', 25, o(3, '@did'), 0, 'middle', 700);
    [['A good night', 1, 0, 0], ['A bad night', 0, 1, 0]].forEach(function (r, i) { var y = ry[i], w = i ? '@bad' : '@good', at = o(4, i ? '@never' : '@true'); s += D.svg('<path d="M120,' + (y - 46) + ' H1160" stroke="#E3E7EF" stroke-width="2"/>', o(3, 0)) + D.t(124, y + 10, r[0], 28, o(4, i ? '@never' : '@two'), 0, 0, 700) + D.t(cx[0], y + 10, r[1] ? 'yes' : 'no', 32, at, r[1] ? D.OKT : D.GREYT, 'middle', 700) + D.t(cx[1], y + 10, r[2] ? 'yes' : 'no', 32, at, r[2] ? D.OKT : D.GREYT, 'middle', 700) + J.card(cx[2] - 108, y - 34, 216, 'no', 'skip', o(5, i ? '@no#2' : '@no', ['5' + w]), { h: 68, fs: 30, right: 'skipped' }); });
    s += D.t(640, 616, 'Never yes and yes together', 30, o(4, '@together'), D.BADT, 'middle', 700);
    // the wrong wire again, small and flat
    s += D.sheet(96, 262, 1088, 220, A(6, 0, ['6@lamp'], 7)) + D.lamp('normal', 330, 356, 1.9, 0, A(6, 0, [], 7)) + D.svg('<path d="M400,360 H860" stroke="#B4553F" stroke-width="8"/>', A(6, '@behind', [], 7)) + D.lamp('em', 940, 360, 1.9, 0, A(6, 0, [], 7)) + D.t(330, 452, 'The normal lamp: success()', 25, A(6, 0, [], 7), 0, 'middle', 650) + D.t(940, 452, 'The emergency lamp: the alarm', 25, A(6, 0, [], 7), 0, 'middle', 650) + D.t(630, 340, 'behind it', 25, A(6, '@behind', [], 7), D.BADT, 'middle', 650) + D.flag(640 - D.flagW('This alarm can never ring', 30) / 2, 560, 'This alarm can never ring', 'bad', A(6, '@never', ['6@never'], 7), 30);
    s += k.duo(96, 280, 532, 'In the text of Sam', 'No status function', A(7, '@no', ['7@function']), D.CLAY, {}, A(7, '@status')) + k.duo(652, 280, 532, 'So GitHub adds', 'success() in front of it', A(7, '@adds', ['7@hidden']), D.SK);
    s += D.gate(430, 392, 420, 150, 'Ring the alarm', 'skip', A(7, 0, []), { fs: 26 }) + D.gate(430, 362, 420, 180, 'Ring the alarm', '', A(0, 0, [], 3), { fs: 26 });
    return { s: s, dy: 0, go: {} };
  };

  S[8] = function () {
    var s = '', X = 96, W = 1088, HY = 92, ry = function (i) { return 152 + i * 92; }, cx = [812, 958, 1104], F = [['success()', 'All good until now?', 2, '@success', 'normal', [1, 0, 0]], ['failure()', 'Did a step before fail?', 3, '@failure', 'em', [0, 1, 0]], ['cancelled()', 'Did somebody stop it?', 4, '@cancelled', 0, [0, 0, 1]], ['always()', 'Yes, in each case', 5, '@always', 'exit', [1, 1, 1]]];
    s += D.sheet(X, HY, W, 436, A(0, 0, [])) + D.t(X + 28, 132, 'A status function', 26, A(1, 0), 0, 0, 700) + D.t(X + 296, 132, 'Its question', 26, A(1, '@question'), 0, 0, 700) + ['Good run', 'A fault', 'Stopped'].map(function (n, i) { return D.t(cx[i], 132, n, 24, A(1, '@steps+' + i * 120), D.GREYT, 'middle', 650); }).join('');
    F.forEach(function (f, i) {
      var y = ry(i), m = y + 46; s += D.svg('<path d="M' + (X + 20) + ',' + y + ' H' + (X + W - 20) + '" stroke="#E3E7EF" stroke-width="2"/>', A(1, 0));
      s += D.gap(X + 28, y + 20, 200, A(1, '@four+' + i * 120, [], f[2] + f[3]), '#AEBBD2', 52);
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 6) + '" width="' + (W - 24) + '" height="80" rx="14"/><text class="mono own" x="' + (X + 28) + '" y="' + (m + 9) + '" style="font-size:27px;font-weight:700;fill:#1F3A78">' + f[0] + '</text>' + text(X + 296, m + 9, f[1], { s: 'font-size:26px;font-weight:600' }), KP(A(f[2], f[3], [f[2] + f[3]].concat(i === 1 ? ['7@failure'] : []))));
      f[5].forEach(function (v, j) { s += part(J.icon(cx[j], m, v ? 'ok' : 'skip', 1.6), KP(A(f[2], f[3] + '+' + (260 + j * 160), []))); }); if (f[4]) s += D.lamp(f[4], X + 602, m + (f[4] === 'exit' ? 0 : 4), f[4] === 'exit' ? .95 : .9, 1, A(f[2], f[3]));
    });
    s += D.t(X + 28, 574, 'Nobody writes it: the default', 28, A(2, '@default', [], 3), D.BLUET, 0, 650);
    s += D.t(X + 28, 574, 'Also after somebody stopped the run', 28, A(5, '@also', [], 6), D.BLUET, 0, 650);
    s += D.gap(X, 556, 250, A(6, 0, []), '#AEBBD2', 66) + D.t(X + 125, 597, 'nothing added', 24, A(6, '@nothing'), D.GREYT, 'middle', 650) + D.cs(X + 266, 556, 66, T.f('failure()') + ' &amp;&amp; steps.deploy.outcome == ' + T.s("'failure'"), "failure() && steps.deploy.outcome == 'failure'", A(6, '@one', ['6@condition']), { z: 26, w: W - 266 }) + k.ring(X + 266 + (W - 266 - 46 * 15.6) / 2 - 3, 572, 9 * 15.6 + 6, 34, 5, A(7, '@failure'));
    return { s: s, dy: 0, go: {} };
  };
})();
