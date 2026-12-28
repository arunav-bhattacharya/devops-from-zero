/* Steps 13 to 19: the exit code, why the script said done, strict mode, the PATH in the script, the new file first, and the error output. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D7, o = D.o, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, X = 96, W = 1088, i, NAVY = k.NAVY, GREY = '#8794AE', ORD = ['sh', 'cd', 'rm', 'ex', 'ec'];

  // step 13: the exit code
  S[13] = function () {
    k.shell = 'bash'; k.dir = '~'; var s = '', tx = X + 12, w = W - 24, TY = 372, y = function (i) { return TY + 66 + i * 34; }, T = {}, O5 = { off: 5 };
    s += D.word(X, 156, 'Exit code', 'The number that a program gives back', o(1, '@exit'), o(1, '@exit+300'));
    s += D.card(X, 192, 300, 150, k.known('shell', X + 62, 267, 76) + text(X + 118, 260, 'A program', { s: 'font-size:27px;font-weight:700' }) + text(X + 118, 294, 'ends', { c: 'k' }), o(1, '@program', { now: ['1@program'] })) + t.ar('M412,267 H500', [512, 267], o(1, '@gives'), NAVY, { w: 4, k: 1.4 }) + k.exit(566, 267, '?', o(1, '@number', { off: 2 }), { z: 92, c: '#5B7BB0' });
    s += k.exit(566, 267, 0, o(2, '@zero', { now: ['2@zero'] }), { z: 92 }) + t.txt(626, 277, 'Good', o(2, '@good'), D.left(28, D.OK, 700));
    s += [1, 2, 127].map(function (n, i) { return k.exit([770, 868, 988][i], 267, n, o(2, L(2, '@other', 0) + i * 130, { now: i === 1 ? ['4@two'] : [] }), { z: 78 }); }).join('') + t.txt(1056, 277, 'Error', o(2, '@error'), D.left(28, D.CLAY, 700));
    s += D.blk(300, 500, 160, '$?', 0, '#2F6FD8', o(3, '@dollar', { off: 4, now: ['3@dollar'] }), 0, 40) + t.txt(420, 512, 'The code of the last command', o(3, '@code', { off: 4 }), D.left(36, 0, 700));
    s += t.term(X, TY, W, 268, 'Terminal', o(4, 0)) + D.prompt(tx, y(0), { on: 4, off: '4@asks' }) + t.cmd(tx, y(0), w, '$ ls /srv/backup/shop.dump', o(4, '@asks', { off: 5, now: ['4@asks'] })) + t.cmd(tx, y(1), w, D.red("ls: cannot access '/srv/backup/shop.dump': No such file or directory"), o(4, '@error', { off: 5, now: ['4@error'] }), 1) + t.cmd(tx, y(2), w, '$ echo $?', o(4, '@code', O5)) + t.cmd(tx, y(3), w, '2', o(4, '@two', { off: 5, now: ['4@two'] }));
    s += t.cmd(tx, y(0), w, D.NIGHT, o(5, 0, { now: ['5@night'] })) + t.cmd(tx, y(1), w, D.ERR(4), o(5, '@night+500'), 1) + t.cmd(tx, y(2), w, 'backup done', o(5, '@night+800')) + t.cmd(tx, y(3), w, '$ echo $?', o(5, '@asks')) + t.cmd(tx, y(4), 600, '0', o(5, '@zero', { now: ['5@zero'] }));
    s += k.exit(930, 540, 0, o(5, '@zero', { now: [] }), { z: 100, c: '#46536C' }) + D.sign(984, 494, 1, o(6, '@good'), 1.3) + t.txt(930, 628, 'A false zero', o(6, '@good'), { a: 'middle', s: 'font-size:25px;font-weight:700;fill:#F4A79A' });
    return { s: s, dy: 0 };
  };

  // step 14: a light goes down the lines
  S[14] = function () {
    var s = '', T = {}, f = { H: 58 }, EY = 92, EW = 660, ry = function (i) { return D.rowY(EY, i, f); }, CX = 832, F6 = {};
    s += D.script(X, EY, EW, ORD.map(function (q, i) { return [q, { now: [] }, i === 3 ? '' : '']; }), o(0, 0), f) + t.txt(CX, 124, 'Exit code', o(1, '@lines'), D.mid(23));
    s += part(D.box(X + 8, ry(3) - 25, EW - 16, 50, '#F75464', 0, 6).replace('<rect', '<rect fill-opacity=".20"'), KP(o(2, '@not')));
    s += D.mv('lt12', '<rect class="own" x="' + (X + 5) + '" y="-26" width="' + (EW - 10) + '" height="52" rx="8" fill="#4680DB" fill-opacity=".20" stroke="#6FA3F0" stroke-width="3"/><path class="own" d="M' + (X + EW + 12) + ',0 l20,-12 v24 z" fill="#2F6FD8"/>', o(0, 0));
    T.lt12 = [[0, ry(0), 0], [1, '@lines', { o: 1 }, 200], [1, '@one', { y: ry(1) }, 420], [1, '@other', { y: ry(2) }, 420], [2, 0, { y: ry(3) }, 420], [3, '@next', { y: ry(4) }, 600], [5, '@last', { o: 0 }, 240]];
    s += k.exit(CX, ry(1), 0, o(1, '@one+400'), { z: 46 }) + k.exit(CX, ry(2), 0, o(1, '@other+400'), { z: 46 }) + k.exit(CX, ry(3), 127, o(2, '@code', { now: ['2@hundred'], off: '5@lost' }), { z: 46 }) + k.exit(CX, ry(3), 127, o(5, '@lost'), { z: 46, c: '#A9B5CD' }) + k.exit(CX, ry(4), 0, o(4, '@code', { now: ['4@zero', '5@last'] }), { z: 46 });
    s += t.txt(904, ry(3) + 8, 'Not found', o(2, '@not', { off: '5@lost' }), D.left(26, D.CLAY, 700)) + t.txt(936, ry(3) + 8, 'Lost', o(5, '@lost'), D.left(26, D.CLAY, 700)) + t.txt(904, ry(4) + 8, 'The last line', o(5, '@last'), D.left(26, 0, 700));
    s += D.strip(X, 470, EW, [D.ERR(4), 'backup done'].slice(0, 1).concat(['']), o(3, '@message', { off: 5 })) + part('<text class="mono term" x="' + (X + 16) + '" y="533">backup done</text>', KP(o(4, '@writes', { off: 5 })));
    s += t.ar('M' + CX + ',' + (ry(4) + 32) + ' V460', [CX, 474], o(5, '@code', { off: 6 }), '#3F8F5F', { a: 90, w: 4, k: 1.4 }) + D.card(X, 486, W, 130, k.fileSign(X + 58, 551, 76) + text(X + 112, 562, 'The code of the script', { s: 'font-size:32px;font-weight:700' }), o(5, '@code', { off: 6, now: ['5@script'] })) + k.exit(CX, 551, 0, o(5, '@code#2', { off: 6 }), { z: 80 }) + t.txt(904, 562, 'No error?', o(5, '@error', { off: 6 }), D.left(28, D.CLAY, 700));
    s += D.card(X, 476, W, 150, D.mono(X + 40, 564, '"backup done"', 38, 0, 0, 700) + text(X + 364, 564, '=', { s: 'font-size:40px;font-weight:700' }) + text(X + 416, 563, 'The script came to its end', { s: 'font-size:38px;font-weight:700;fill:#1F4FA8' }), o(6, '@done', { now: ['6@done'] }));
    return { s: s, dy: 0, go: D.go(6, T) };
  };

  // step 15: strict mode
  S[15] = function () {
    k.dir = '~'; var s = '', T = {}, f = { H: 40, n: 6 }, EY = 92, EW = 620, RX = 740, RW = 444, tx = X + 12, w = W - 24, TY = 420, R = ['sh', 'cd', 'rm', 'ex', 'ec'], z = 33, u = z * .6;
    s += t.ide(X, EY, EW, 308, 'backup.sh', o(0, 0)) + t.src(X + 8, D.rowY(EY, 0, f), EW - 16, 1, D.C.sh, o(0, 0));
    for (i = 1; i < 5; i++) s += D.mv('r13' + i, t.src(X + 8, 0, EW - 16, 0, '', { on: 0, now: [] }) + '<text class="mono ide" xml:space="preserve" x="' + (X + 66) + '" y="7">' + D.C[R[i]] + '</text>');
    for (i = 1; i < 6; i++) { s += part('<text class="mono gut" x="' + (X + 36) + '" y="' + (D.rowY(EY, i, f) + 7) + '" text-anchor="end">' + (i + 1) + '</text>', KP(o(i === 5 ? 2 : 0, 0))); if (i < 5) T['r13' + i] = [[0, D.rowY(EY, i, f), 1], [2, 0, { y: D.rowY(EY, i + 1, f) }, 360]]; }
    s += t.typ('t13', X + 54, D.rowY(EY, 1, f), EW - 70, 'set -euo pipefail', o(2, 0), L(2, '@below', 0) + 100, 48);
    s += D.card(RX, EY, RW, 308, text(RX + 30, EY + 58, 'Strict mode', { s: 'font-size:42px;font-weight:700;fill:#1F4FA8' }), o(1, '@strict', { now: ['1@strict'] })) + t.txt(RX + 30, EY + 98, 'Stop at the first error', o(1, '@strict+500'), D.left(26));
    s += part(D.mono(RX + 30, EY + 172, k.apart('set -euo pipefail'), z, 0, 0, 700), KP(o(2, '@set'))) + part('<g class="own"><rect x="' + (RX + 30 + 5 * u - 4) + '" y="' + (EY + 138) + '" width="' + (u + 8) + '" height="46" rx="8" fill="#2F6FD8" fill-opacity=".16" stroke="#2F6FD8" stroke-width="3.400"/></g>', KP(o(3, '@letter'))) + part(D.mono(RX + 30, EY + 244, 'e', 40, '#2F6FD8', 0, 700) + text(RX + 70, EY + 242, 'Error: stop here', { s: 'font-size:28px;font-weight:700' }), KP(o(3, '@error', { now: ['3@stops'] })));
    [['Normal bash', 'Goes on after the error', '@bash', 5], ['Strict mode', 'Stops at the error', '@strict', 4]].forEach(function (q, j) { var y = TY + j * 114, i; s += D.card(X, y, W, 100, text(X + 28, y + 44, q[0], { s: 'font-size:27px;font-weight:700' }) + text(X + 28, y + 76, q[1], { c: 'k', s: 'font-size:22px' }), o(1, q[2], { off: 4, now: j ? ['3@stops'] : [] }));
      for (i = 1; i < 6; i++) s += part(i > q[3] ? D.box(X + 400 + (i - 1) * 132, y + 18, 112, 64, '#F6F8FC', '#B9C5D9', 12, 1) + text(X + 456 + (i - 1) * 132, y + 59, 'Not run', D.mid(20, '#5B6880')) : '<g class="own"><rect x="' + (X + 400 + (i - 1) * 132) + '" y="' + (y + 18) + '" width="112" height="64" rx="12" fill="' + k.twoTone(i === 4 ? '#B4553F' : '#3F8F5F') + '"/><text x="' + (X + 456 + (i - 1) * 132) + '" y="' + (y + 59) + '" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">' + (i === 4 ? 'Error' : 'Line ' + i) + '</text></g>', KP(o(1, L(1, q[2], 0) + 160 + i * 110, { off: 4 }))); });
    s += t.term(X, TY, 780, 222, 'Terminal', o(4, 0)) + t.cmd(tx, TY + 66, 756, D.NIGHT, o(4, 0, { now: ['4@night'] })) + t.cmd(tx, TY + 102, 756, D.ERR(5), o(4, '@error', { now: ['4@error'] }), 1) + t.cmd(tx, TY + 146, 756, '$ echo $?', o(5, 0)) + t.cmd(tx, TY + 182, 756, '127', o(5, '@hundred', { now: ['5@hundred'] }));
    s += D.card(900, TY, 284, 222, '', o(4, '@done', { off: 5, now: ['4@done'] })) + part(D.mono(1042, TY + 92, 'backup done', 24, '#A9B5CD', 'middle', 700) + '<path class="own" d="M954,' + (TY + 84) + ' H1130" stroke="#8794AE" stroke-width="3"/>' + text(1042, TY + 158, 'Not there', D.mid(30, D.OK, 700)), KP(o(4, '@done', { off: 5 })));
    s += D.card(900, TY, 284, 222, text(1042, TY + 156, 'Command', D.mid(27, 0, 700)) + text(1042, TY + 190, 'not found', D.mid(27, 0, 700)), o(5, '@hundred', { off: 6, now: [] })) + k.exit(1042, TY + 72, 127, o(5, '@hundred', { off: 6 }), { z: 84 });
    s += D.card(900, TY, 284, 222, '<rect class="own" x="900" y="' + (TY + 12) + '" width="5" height="198" rx="2.500" fill="#C9A66B"/>' + k.known('d7cook', 950, TY + 48, 48) + text(986, TY + 57, 'The recipe', { s: 'font-size:25px;font-weight:700' }) + text(928, TY + 128, 'A step fails?', { s: 'font-size:31px;font-weight:700' }) + text(928, TY + 176, 'Stop.', { s: 'font-size:38px;font-weight:700;fill:' + D.OK }), o(6, '@rule', { now: ['6@rule'] }));
    return k.typed({ s: s, dy: 0, go: D.go(6, T) }, 6);
  };

  // step 16: u and pipefail
  S[16] = function () {
    var s = '', z = 46, u = z * .6, x0 = 640 - 17 * u / 2, W2 = 532, R = 652, T = {}, O4 = { off: 4 }, fr = function (a, n, q) { return part('<g class="own"><rect x="' + (x0 + a * u - 6) + '" y="102" width="' + (n * u + 12) + '" height="64" rx="11" fill="#2F6FD8" fill-opacity=".14" stroke="#2F6FD8" stroke-width="3.600"/></g>', KP(q)); };
    s += part(D.mono(x0, 150, k.apart('set -euo pipefail'), z, 0, 0, 700), KP(o(0, 0))) + fr(6, 1, o(2, '@letter', O4)) + fr(9, 8, o(4, '@pipefail'));
    s += part(D.box(X, 200, W2, 420, '#F6F8FC', '#C3CEE2', 14, 1) + D.mono(X + W2 / 2, 440, 'u', 110, '#B9C5D9', 'middle', 700) + D.box(R, 200, W2, 420, '#F6F8FC', '#C3CEE2', 14, 1) + D.mono(R + W2 / 2, 430, 'pipefail', 64, '#B9C5D9', 'middle', 700), KP(o(1, 0, { off: 2 })));
    // u
    s += D.word(X, 256, 'u', 'Unset: a variable with no value', o(2, '@letter', O4), o(2, '@unset', O4)) + D.strip(X, 288, W, ['echo ' + D.grn('"folder: $FOLDR"')], o(2, '@here', O4), 24);
    s += part('<rect class="own" x="' + (X + 16 + 14 * 14.4 - 3) + '" y="295" width="' + (6 * 14.4 + 6) + '" height="36" rx="7" fill="none" stroke="#F4A79A" stroke-width="2.600"/>', KP(o(2, '@wrong', O4)));
    s += t.txt(X + 620, 320, 'The right name:', o(2, '@wrong', O4), { s: 'font-size:23px;font-weight:600;fill:#C8D2E4' }) + part('<text class="mono" x="' + (X + 806) + '" y="320" style="font-size:24px;font-weight:700;fill:#8FE0AE">$FOLDER</text>', KP(o(2, '@wrong', O4)));
    s += D.card(X, 366, W2, 264, text(X + 28, 412, 'Without u', { s: 'font-size:28px;font-weight:700' }), o(3, '@without', { off: 4, now: ['3@nothing'] }), 1) + D.strip(X + 24, 436, W2 - 48, ['folder: '], o(3, '@puts', O4), 24) + part('<rect class="own" x="' + (X + 162) + '" y="446" width="150" height="30" rx="6" fill="none" stroke="#F4A79A" stroke-width="2.400" stroke-dasharray="6 5"/>', KP(o(3, '@nothing', O4))) + D.sign(X + 52, 560, 1, o(3, '@goes', O4), 1.4) + t.txt(X + 92, 570, 'An empty place, and it goes on', o(3, '@goes', O4), D.left(26, D.CLAY));
    s += D.card(R, 366, W2, 264, text(R + 28, 412, 'With u', { s: 'font-size:28px;font-weight:700' }), o(3, '@with', { off: 4, now: ['3@stops'] })) + D.strip(R + 24, 436, W2 - 48, [D.red('FOLDR: unbound variable')], o(3, '@shows', O4), 24) + D.sign(R + 52, 560, 0, o(3, '@stops', O4), 1.4) + t.txt(R + 92, 570, 'It stops, and shows the name', o(3, '@stops', O4), D.left(26, D.OK));
    // pipefail: two tools and one pipe
    var tool = function (x, name, oo, bad) { return D.card(x, 226, 350, 130, k.known('shell', x + 56, 291, 66, bad ? { c: '#B4553F' } : {}) + D.mono(x + 104, 300, name, 27, bad ? D.CLAY : 0, 0, 700), oo, bad); };
    s += part(D.box(X, 200, W, 226, '#F6F8FC', '#C3CEE2', 14), KP(o(4, '@pipe'))) + k.pipe('M470,291 H810', '#3F74C4', o(4, '@pipe'), { w: 38 }) + tool(X + 24, 'shop-exprt', o(4, '@pipe', { off: '5@not' })) + tool(X + 24, 'shop-exprt', o(5, '@not', { now: ['5@found'] }), 1) + tool(810, 'sort', o(4, '@pipe', { now: ['4@tool', '5@sort'] }));
    s += t.txt(640, 256, 'A pipe', o(4, '@pipe'), D.mid(24)) + k.exit(X + 200, 391, 127, o(5, '@found', { now: ['6@error'] }), { z: 46 }) + t.txt(X + 252, 400, 'Not found', o(5, '@found'), D.left(24, D.CLAY)) + k.exit(930, 391, 0, o(5, '@works'), { z: 46 }) + t.txt(966, 400, 'No lines, no error', o(5, '@lines'), { s: 'font-size:20px;font-weight:650' });
    s += D.card(X, 442, W2, 200, text(X + 30, 490, 'Without pipefail', { s: 'font-size:28px;font-weight:700' }) + text(X + 30, 526, 'The last tool gives the code', { c: 'k' }), o(4, '@last', { now: ['4@last'] })) + k.exit(X + 80, 588, 0, o(5, '@zero', { now: ['5@zero'] }), { z: 74 }) + D.sign(X + 122, 556, 1, o(5, '@zero')) + t.txt(X + 160, 598, 'The error is hidden', o(5, '@zero'), D.left(27, D.CLAY));
    s += D.card(R, 442, W2, 200, text(R + 30, 490, 'With pipefail', { s: 'font-size:28px;font-weight:700' }) + text(R + 30, 526, 'One error counts for the full line', { c: 'k' }), o(6, '@pipefail', { now: ['6@pipefail'] })) + k.exit(R + 96, 588, 127, o(6, '@error'), { z: 74 }) + t.txt(R + 170, 598, 'The script stops', o(6, '@error#2'), D.left(27, D.OK));
    return { s: s, dy: 0 };
  };

  // step 17: the PATH stands in the script
  S[17] = function () {
    k.dir = '~'; var s = '', T = {}, f = { H: 40, n: 7 }, EY = 92, EW = 640, R = ['sh', 'set', 'cd', 'rm', 'ex', 'ec'], tx = X + 12, w = W - 24, TY = 462, RX = 760, RW = 424, i;
    s += t.ide(X, EY, EW, 348, 'backup.sh', o(0, 0)); for (i = 0; i < 2; i++) s += t.src(X + 8, D.rowY(EY, i, f), EW - 16, i + 1, D.C[R[i]], o(0, 0));
    for (i = 2; i < 6; i++) { s += D.mv('r15' + i, '<text class="mono ide" xml:space="preserve" x="' + (X + 66) + '" y="7">' + D.C[R[i]] + '</text>'); T['r15' + i] = [[0, D.rowY(EY, i, f), 1], [2, '@writes', { y: D.rowY(EY, i + 1, f) }, 420, 100]]; }
    for (i = 2; i < 7; i++) s += part('<text class="mono gut" x="' + (X + 36) + '" y="' + (D.rowY(EY, i, f) + 7) + '" text-anchor="end">' + (i + 1) + '</text>', KP(o(i === 6 ? 2 : 0, i === 6 ? '@writes' : 0)));
    s += t.src(X + 8, D.rowY(EY, 2, f), EW - 16, 3, D.C.path, o(2, '@drawers', { now: ['2@drawers', '4@export'] }), 'add');
    s += D.card(RX, EY, RW, 160, text(RX + 28, EY + 52, 'It stops now', { s: 'font-size:29px;font-weight:700' }) + text(RX + 28, EY + 92, 'But there is no backup', D.left(25, D.CLAY)), o(1, '@stops', { off: 3, now: ['1@stops'] })) + t.txt(RX + 28, EY + 132, 'Zoe wants the file', o(1, '@backup', { off: 3 }), D.left(25));
    s += D.card(RX, EY + 184, RW, 164, '<rect class="own" x="' + RX + '" y="' + (EY + 196) + '" width="5" height="140" rx="2.500" fill="#C9A66B"/>' + k.known('d7cook', RX + 54, EY + 230, 50) + text(RX + 92, EY + 239, 'The recipe', { s: 'font-size:25px;font-weight:700' }) + text(RX + 28, EY + 300, 'Now it names the drawers', { s: 'font-size:27px;font-weight:700' }), o(2, '@recipe', { off: 3, now: ['2@recipe'] }));
    [['/opt/bookshop/bin', 'The tools of the company', '@company', 'good'], ['/usr/bin', 'The system', '@two', ''], ['/bin', 'The system', '@system', '']].forEach(function (q, i) { var y = EY + i * 118; s += D.card(RX, y, RW, 104, D.keySvg(RX + 46, y + 32, 1.05, i ? '#8EA3C6' : '#3F8F5F') + D.mono(RX + 88, y + 47, q[0], 24, i ? 0 : D.OK, 0, 700) + text(RX + 88, y + 80, q[1], { c: 'k', s: 'font-size:23px' }), o(3, q[2], { off: '6', now: ['3' + q[2]] })); });
    s += k.folder(X, 462, W, 176, D.DIR, o(1, '@backup', { off: 4, now: [] })) + t.txt(640, 584, 'No file', o(1, '@backup', { off: 4 }), D.mid(36, D.CLAY, 700));
    // export: the list goes to each program that the script starts
    s += part(D.box(X, 462, W, 170, '#F6F8FC', '#C3CEE2', 14) + text(X + 30, 500, 'export', { s: 'font-size:28px;font-weight:700;fill:#1F4FA8' }), KP(o(4, '@export', { off: 5 }))) + D.fileCard(X + 150, 520, 270, 'backup.sh', o(4, '@export', { off: 5 })) + t.ar('M536,558 H812', [826, 558], o(4, '@gives', { off: 5 }), '#2F6FD8', { w: 4, k: 1.5 }) + part('<g class="own"><rect x="604" y="536" width="140" height="44" rx="11" fill="' + k.twoTone('#2F6FD8') + '"/></g><text class="mono own" x="674" y="566" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">PATH</text>', KP(o(4, '@list', { off: 5 }))) + D.card(842, 520, 300, 76, k.known('shell', 880, 558, 46) + D.mono(914, 565, 'shop-export', 23, 0, 0, 700), o(4, '@program', { off: 5, now: ['4@program'] }));
    // the night again
    s += t.term(X, TY, W, 180, 'Terminal', o(5, 0)) + t.cmd(tx, TY + 62, w, D.NIGHT, o(5, 0, { now: ['5@night'] })) + t.cmd(tx, TY + 92, w, 'backup done', o(5, '@again')) + t.cmd(tx, TY + 124, w, '$ ls -l /srv/backup', o(5, '@now')) + t.cmd(tx, TY + 154, w, D.LS('3 22:31'), o(5, '@file', { now: ['5@file'] }));
    [['person', 'Zoe'], ['schedule', 'cron'], ['d7coll', 'A colleague']].forEach(function (q, i) { var y = EY + i * 118; s += D.card(RX + 60, y, RW - 60, 104, k.known(q[0], RX + 112, y + 52, 62) + text(RX + 160, y + 62, q[1], { s: 'font-size:28px;font-weight:700' }) + D.signSvg(RX + RW - 38, y + 52, 0), o(6, ['@zoe', '@cron', '@colleague'][i], { now: ['6' + ['@zoe', '@cron', '@colleague'][i]] })) + t.ar('M' + (RX + 52) + ',' + (y + 52) + ' H' + (RX + 6), [RX - 6, y + 52], o(6, ['@zoe', '@cron', '@colleague'][i]), '#3F8F5F', { a: 180, w: 3.6, k: 1.2 }); });
    return { s: s, dy: 0, go: D.go(6, T) };
  };

  // step 18: first the new file. A folder with two places: the old file at the left, the new one at the right
  S[18] = function () {
    var s = '', T = {}, f = { H: 52, n: 9 }, EY = 92, EW = 600, FX = 728, FW = 456, a = FX + 122, b = FX + 334, fy = 262, U3 = { off: '3@changes' }, M5 = { off: 6 };
    s += t.ide(X, EY, EW, 542, 'backup.sh', o(0, 0)); ['sh', 'set', 'path', 'no', 'cd'].forEach(function (q, i) { s += t.src(X + 8, D.rowY(EY, i, f), EW - 16, i + 1, D.C[q], o(0, 0)); });
    ['rm', 'ex', 'ec'].forEach(function (q, i) { s += t.src(X + 8, D.rowY(EY, i + 5, f), EW - 16, i + 6, D.C[q], o(i ? 0 : 0, 0, Object.assign({ now: i === 0 ? ['1@deletes'] : i === 1 ? ['2@fails'] : [] }, U3)), i === 0 ? 'bad' : ''); });
    s += part(D.box(X + 12, D.rowY(EY, 5, f) - 17, EW - 24, 34, '#F75464', 0, 5).replace('<rect', '<rect fill-opacity=".22"'), KP(o(1, '@deletes', U3)));
    [['exn', 3, '@tool', ['3@tool', '5@script']], ['test', 4, '@test', ['4@test', '5@stops']], ['mv', 6, '@mv', ['6@mv']]].forEach(function (q, i) { s += t.src(X + 8, D.rowY(EY, i + 5, f), EW - 16, i + 6, D.C[q[0]], o(q[1], q[2], { now: q[3] }), 'add'); }); s += t.src(X + 8, D.rowY(EY, 8, f), EW - 16, 9, D.C.ec, o(3, '@changes+300'));
    s += k.folder(FX, EY, FW, 340, D.DIR, o(0, 0, { now: [] })) + part(D.box(b - 84, fy - 74, 168, 212, '#F8FAFD', '#8EA3C6', 12, 1), KP(o(0, 0)));
    s += D.mv('od16', D.dump('shop.dump', 'The old one', '', 124), { off: 6 }) + D.mv('nw16', D.dump('shop.new', '212434 bytes', '', 124), { on: 3, off: '5@not' }) + D.mv('nz16', D.dump('shop.new', '0 bytes', 'bad', 124), { on: 5, off: 6 }) + D.mv('oe16', D.dump('shop.dump', 'The old one', '', 124), { on: 6 }) + D.mv('ne16', D.dump('shop.new', '212434 bytes', 'good', 124), { on: 6, off: '6@name' }) + D.mv('nd16', D.dump('shop.dump', '212434 bytes', 'good', 124), { on: 6 });
    T.od16 = [[a, fy, 1], [1, '@deletes', { y: fy + 300, o: 0 }, 700], [3, '@changes', { y: fy }, 60], [3, '@changes', { o: 1 }, 260, 60]];
    T.nw16 = [[b, fy, 0], [3, '@writes', { o: 1 }, 260]]; T.nz16 = [[b, fy, 0], [5, '@not', { o: 1 }, 260]]; T.oe16 = [[a, fy, 1], [6, '@replaces', { o: 0 }, 260, -300]]; T.ne16 = [[b, fy, 1]]; T.nd16 = [[b, fy, 0], [6, '@name', { o: 1 }, 200, 100], [6, '@replaces', { x: a }, 620, 100]];
    s += t.txt(b, fy + 18, 'New file', o(0, 0, { off: '2@fails' }), D.mid(24, '#7C879C'));
    s += D.sign(b + 50, fy - 62, 0, o(4, '@there', { off: 5 }), 1.1) + D.sign(b + 50, fy - 62, 1, o(5, '@not', M5), 1.1) + D.sign(a + 50, fy - 62, 0, o(5, '@stays', M5), 1.1);
    s += D.card(FX, 456, FW, 178, text(FX + FW / 2, 555, 'The old one goes first', D.mid(29, D.CLAY, 700)), o(1, '@before', { off: 2 }), 1) + D.card(FX, 456, FW, 178, text(FX + FW / 2, 555, 'No backup at all', D.mid(34, D.CLAY, 700)), o(2, '@no', U3), 1) + t.txt(b, fy + 18, 'Fails', o(2, '@fails', U3), D.mid(28, D.CLAY, 700));
    s += D.card(FX, 456, FW, 178, D.mono(FX + 28, 556, 'test -s', 30, '#2F6FD8', 0, 700) + text(FX + 184, 536, 'Is it there?', B) + text(FX + 184, 574, 'Is it not empty?', B), o(4, '@test', { off: 5, now: ['4@test'] })) + D.card(FX, 456, FW, 178, text(FX + FW / 2, 555, 'The old backup stays', D.mid(31, D.OK, 700)), o(5, '@old', M5)) + D.card(FX, 456, FW, 178, text(FX + FW / 2, 555, 'The new one has the old name', D.mid(27, D.OK, 700)), o(6, '@replaces', { off: 7 })) + D.card(FX, 456, FW, 178, text(FX + FW / 2, 555, 'First the new, then the old', D.mid(29, D.BLUE, 700)), o(3, '@order', { off: 4 }));
    s += D.card(FX, 456, FW, 178, '<rect class="own" x="' + FX + '" y="468" width="5" height="154" rx="2.500" fill="#C9A66B"/>' + k.known('d7cook', FX + 54, 504, 50) + text(FX + 92, 513, 'The recipe', { s: 'font-size:25px;font-weight:700' }) + text(FX + 28, 590, 'Taste it before it goes out.', { s: 'font-size:27px;font-weight:700' }) + D.spoon(FX + 372, 530, 1.8), o(7, 0, { now: ['7@spoon'] }));
    return { s: s, dy: 0, go: D.go(7, T) };
  };

  // step 19: two ways out
  S[19] = function () {
    k.dir = '~'; var s = '', T = {}, tx = X + 12, w = W - 24, y1 = 176, y2 = 332, PX = 430, CL = '#B4553F', GR = '#3F8F5F', C5 = { off: '6@sends' }, TY = 432;
    s += D.card(X, 104, 250, 300, k.fileSign(X + 125, 196, 110) + D.mono(X + 125, 294, 'backup.sh', 25, 0, 'middle', 700), o(0, 0, { now: ['2@program'] }));
    s += k.pipe('M346,' + y1 + ' H' + 802, GR, o(2, '@output'), { w: 36 }) + t.txt(PX, y1 - 32, 'Output', o(2, '@output'), D.left(26, 0, 700));
    s += D.card(816, 104, 368, 144, k.known('log', 866, 176, 66) + D.mono(916, 164, 'backup.log', 24, 0, 0, 700), o(1, 0, { now: ['3@log'] })) + part(D.mono(916, 202, 'backup done', 21, D.OK, 0, 700), KP(o(3, '@done', { off: '8@reason' })));
    s += k.pipe('M346,' + y2 + ' H470', CL, o(2, '@error'), { w: 36 }) + t.txt(PX - 72, y2 - 32, 'Error output', o(2, '@error'), D.left(26, D.CLAY, 700));
    s += k.pipe('M466,' + y2 + ' H920', CL, o(4, '@cron', C5), { w: 36 }) + D.card(560, 276, 170, 112, k.known('schedule', 645, 318, 50) + text(645, 374, 'cron', D.mid(24)), o(4, '@cron', { off: '6@sends', now: ['4@cron'] })) + D.card(770, 276, 170, 112, k.known('d7mail', 855, 318, 50) + text(855, 374, 'Mail', D.mid(24)), o(4, '@mail', { off: '6@sends', now: ['4@mail'] })) + D.sign(930, 286, 1, o(4, '@no', C5)) + k.pipe('M940,' + y2 + ' H1006', CL, o(4, '@throws', C5), { w: 36 }) + D.card(1006, 276, 178, 112, k.known('d7bin', 1095, 318, 50) + text(1095, 374, 'Gone', D.mid(24, D.CLAY)), o(4, '@away', { off: '6@sends', now: ['4@away'] }), 1);
    s += t.txt(640, 540, 'Why did nobody see it?', o(1, '@why', { off: 3 }), D.mid(48, D.BLUE, 700));
    s += D.strip(X, TY + 40, W, [D.red('(CRON) info (No MTA installed, discarding output)')], o(4, '@program', { off: 5 }), 24) + t.txt(X, TY + 134, 'MTA: a mail program. The journal of the server says it.', o(4, '@program', { off: 5 }), D.left(24));
    // the repair: the lower pipe goes into the log too
    s += k.pipe('M466,' + y2 + ' H1000 V251', GR, o(6, '@sends'), { w: 36 }) + t.txt(560, y2 + 58, 'Also into the log', o(6, '@sends'), D.left(26, D.OK, 700));
    // the numbers of the two ways, and the four signs
    s += part('<g class="own"><circle cx="386" cy="' + y1 + '" r="25" fill="#24345F" stroke="#fff" stroke-width="3"/></g>' + text(386, y1 + 11, '1', { a: 'middle', s: 'font-size:32px;font-weight:700;fill:#fff' }), KP(o(5, '@one'))) + part('<g class="own"><circle cx="386" cy="' + y2 + '" r="25" fill="#24345F" stroke="#fff" stroke-width="3"/></g>' + text(386, y2 + 11, '2', { a: 'middle', s: 'font-size:32px;font-weight:700;fill:#fff' }), KP(o(5, '@two')));
    s += t.txt(640, 520, '1 = the output', o(5, '@one', { off: 6 }), D.mid(40, 0, 700)) + t.txt(640, 584, '2 = the error output', o(5, '@two', { off: 6 }), D.mid(40, 0, 700));
    [['2', 'The error output', 300, 140], ['&gt;', 'goes to', 520, 140], ['&amp;1', 'the place of number one', 760, 180]].forEach(function (q, i) { s += D.blk(q[2], 490, q[3], k.apart(q[0]), q[1], i === 2 ? '#2F6FD8' : '#46536C', o(7, 0, { off: 8, now: i === 2 ? ['7@and'] : [] }), 0, 42); });
    s += t.txt(640, 626, 'Without the sign &amp;, the text goes into a file with the name 1', o(7, '@not', { off: 8 }), D.mid(27));
    s += t.term(X, TY, W, 120, 'Terminal', o(3, 0, { off: 4 })) + t.cmd(tx, TY + 62, w, '$ crontab -l', o(3, 0, { off: 4 })) + t.cmd(tx, TY + 94, w, k.apart('0 2 * * * /home/zoe/backup.sh ') + '<tspan fill="#8FE0AE">' + k.apart('>> /home/zoe/backup.log') + '</tspan>', o(3, '@crontab', { off: 4, now: ['3@only'] }));
    s += t.term(X, TY, W, 120, 'Terminal', o(6, 0, { off: 7 })) + t.term(X, TY, W, 120, 'Terminal', o(8, 0)) + t.cmd(tx, TY + 62, w, '$ crontab -l', o(6, 0, { off: 7 })) + t.cmd(tx, TY + 62, w, '$ crontab -l', o(8, 0)) + t.cmd(tx, TY + 94, w, k.apart('0 2 * * * /home/zoe/backup.sh >> /home/zoe/backup.log ') + D.blu(k.apart('2>&amp;1')), o(6, '@two', { off: 7, now: ['6@two'] })) + t.cmd(tx, TY + 94, w, k.apart('0 2 * * * /home/zoe/backup.sh >> /home/zoe/backup.log ') + D.blu(k.apart('2>&amp;1')), o(8, 0));
    s += part(D.mono(916, 202, 'command not found', 20, D.CLAY, 0, 700), KP(o(8, '@reason'))) + D.strip(X, 566, 850, [D.ERR(6, '/home/zoe/backup.sh')], o(8, '@bad'));
    s += part(k.known('d7eye', 990, 590, 48) + text(990, 638, 'Read it', D.mid(22)), KP(o(8, '@read'))) + part(k.known('alarm', 1120, 590, 48) + text(1120, 638, 'Or an alarm', D.mid(22)), KP(o(8, '@alarm')));
    return { s: s, dy: 0 };
  };
})();
