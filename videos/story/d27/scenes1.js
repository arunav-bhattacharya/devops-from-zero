/* Steps 2 to 4: the empty diff, the two runs and the new line in the log; the line decoded and the key; the true story of March 2025. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, J = k.J, I = k.ident, t = k.work, part = k.part, text = k.text, KP = t.KP, L = k.when, LONG = 'ZEdWaExXRnVaQzF3WVhCbGNpMHlOdz09Cg==';
  D.LONG = LONG;
  // a run in the list of GitHub: its state, its name, its commit
  var run = function (y, name, o, o2) { return part('<rect class="hl" x="90" y="' + (y - 6) + '" width="1100" height="112" rx="20"/><rect class="sheet" x="96" y="' + y + '" width="1088" height="100" rx="14"/>' + J.icon(146, y + 50, 'ok', 1.9) + text(190, y + 45, name, { s: 'font-size:29px;font-weight:700' }) + text(190, y + 78, 'nightly', { s: 'font-size:23px;fill:#59636E' }), KP(o)) + D.commit(900, y + 8, 260, '646bee9', 'Commit', o2); };

  S[2] = function () {
    k.dir = 'bookshop'; var s = '', TY = 430, c = function (y, i, v, o) { return D.c(96, y, 1088, i, v, o); };
    s += t.who('Mia', 260, 290, 2.05, A(0, 0, ['1@mia'], 3)) + t.win(440, 100, 744, 270, 'Bookshop', 'bookshop', A(1, '@bookshop', ['1@bookshop'], 2)) + D.t(476, 212, 'Harbour Lights', 30, A(1, '@bookshop', [], 2)) + D.t(1148, 212, '18.00 dollars', 30, A(1, '@bookshop', [], 2), 0, 'end') + D.t(476, 280, 'The Night Train', 30, A(1, '@bookshop', [], 2)) + D.t(1148, 280, '13.50 dollars', 30, A(1, '@bookshop', [], 2), 0, 'end');
    s += D.term(96, TY, 1088, 3.6, 'Mia', A(1, '@laptop', ['1@laptop'], 3)) + c(TY, 0, k.idle(), A(1, '@laptop', [], '2@git')) + c(TY, 0, '$ git log --oneline --since=yesterday', A(2, '@git', ['2@git'], 3)) + D.say(440, 100, 744, 120, 'commit', 'What is new since yesterday?', 'Mia asks Git', A(2, 0, ['2@change'], 3)) + D.say(440, 250, 744, 120, 'person', 'No commit', 'The team changed nothing', A(2, '@empty', ['2@empty'], 3));
    // the two runs
    s += D.say(96, 100, 1088, 120, 'schedule', 'The pipeline runs each night', 'It publishes an image', A(3, '@pipeline', ['3@night'], 5)) + run(252, 'The night before', A(3, '@two', ['3@green'], 5), A(4, '@same', ['4@commit'], 5)) + run(378, 'Last night', A(3, '@last', ['3@green'], 5), A(4, '@same', ['4@commit'], 5)) + D.t(640, 566, 'The same commit, so the same work', 32, A(4, '@must', [], 5), D.BLUET, 'middle', 700);
    // the two logs
    var lg = function (x, name, y) { return D.term(x, 214, 532, 4.2, name, A(5, 0, [])) + D.c(x, 214, 532, 0, '✓ Check the links', A(5, 0, ['6@links'])) + D.c(x, 214, 532, 1, '    link-check: no fault', A(5, 0, ['7@did'])); };
    s += D.term(96, 92, 1088, 1, 'Mia', A(5, 0)) + c(92, 0, '$ gh run view --log', A(5, 0, ['5@log'])) + lg(96, 'The night before') + lg(652, 'Last night') + D.c(652, 214, 532, 2, '    ' + D.RD(LONG.substr(0, 34) + '...').replace('...', ''), A(5, '@more', ['5@more', '6@long']), 1).replace('ZEdWaExXRnVaQzF3WVhCbGNpMHlOdz09Cg', LONG);
    s += D.say(96, 444, 1088, 92, 0, 'One more line in the log of last night', '', A(5, '@more', ['5@more'], 7), 'bad') + D.t(640, 594, 'A long line of letters: what is it?', 30, A(6, '@letters', [], 7), 0, 'middle', 650);
    s += D.say(96, 456, 532, 124, 'pipeline', 'The step did its work', 'So the run is green', A(7, 0, ['7@work'])) + D.say(652, 456, 532, 124, 'alarm:off', 'No message', 'Nobody looks at the log', A(7, '@nobody', ['7@message']));
    return { s: s, dy: 0, go: {} };
  };

  // the shelf of the registry: (x, y, w, h), two boards, images on them
  D.shelf = function (x, y, w, h, o, name) { return k.store('', x, y, w, h, name || 'ghcr.io', o, { shelves: [y + 50 + (h - 62) * .5 - 4, y + h - 21] }); };

  S[3] = function () {
    k.dir = 'bookshop'; var s = '', c = function (i, v, o, b) { return D.c(96, 92, 1088, i, v, o, b); };
    // the coded line, large; then the terminal
    s += part('<rect class="hl" x="90" y="176" width="1100" height="120" rx="22"/><rect class="own" x="96" y="182" width="1088" height="108" rx="16" fill="#15171A"/><text class="own mono" x="640" y="249" text-anchor="middle" style="font-size:42px;font-weight:600;fill:#F4A79A">' + LONG + '</text>', KP(A(0, 0, ['1@line'], 3))) + D.arrv(640, 314, 392, A(1, '@form', [], 3)) + D.say(280, 408, 720, 130, 'source', 'Coded: the text has another form', 'A person cannot read it', A(1, '@form', ['1@read'], 2), '', 34) + D.say(280, 408, 720, 130, 'key', 'Coded is not secret', 'It needs no key: each person can turn it back', A(2, 0, ['2@secret', '2@back'], 3), 'bad', 34);
    s += D.term(96, 92, 1088, 3.4, 'Mia', A(3, 0, [])) + D.c(96, 92, 1088, 0, k.idle(), A(3, 0, [], '3@decodes')) + c(0, '$ echo ' + LONG + ' \\', A(3, '@decodes', ['3@two'])) + c(1, '  | base64 -d | base64 -d', A(3, '@decodes', ['3@two'])) + c(2, D.RD('tea-and-paper-27'), A(3, '@tea', ['3@tea', '4@key']), 1);
    s += D.say(96, 322, 532, 110, 'find', 'Decoded two times', 'From coded to clear', A(3, '@two', ['3@clear'], 4)) + D.oldKey('', 900, 390, 1.9, A(3, '@tea', ['3@tea'], 4), '', 'tea-and-paper-27');
    // the registry, the key, the stranger
    var X = 704, Y = 306, W = 480, H = 336, off = 7;
    s += D.shelf(X, Y, W, H, A(4, 0, ['4@registry', '4@store'], off), 'The registry') + [['shop 1.4.0', X + 34, 0], ['shop 1.4.1', X + 252, 0]].map(function (q) { return D.crate('', q[1], Y + 74, 194, 104, q[0], A(4, '@images', ['4@images'], off), { fs: 22 }); }).join('') + D.lock(X + W - 36, Y + 28, 1.1, '', A(4, 0, [], off));
    s += I.key(96, 322, 440, 'tea-and-paper-27', 'The key of the registry', A(4, '@key', ['4@key', '5@key'], '6@invalid')) + D.arr(552, 370, 690, A(4, '@registry', [], '6@invalid')) + I.key(96, 322, 440, 'tea-and-paper-27', 'It opens nothing now', A(6, '@invalid', ['6@invalid'], off), 'dead') + D.svg('<path d="M552,370 H680" stroke="#A9B3C4" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round"/>', A(6, '@invalid', [], off));
    s += I.stranger(160, 520, 1, A(5, '@stranger', ['5@stranger'], off), 'A stranger') + D.crate('fs3', 0, 0, 210, 116, 'shop', A(5, '@false', ['5@false'], off), { c: '#B4553F', fs: 26 }) + D.t(X + 270, Y + 268, 'a false shop', 24, A(5, '@into', [], '6@invalid'), D.BADT, 0, 650) + D.flag(300, 560, 'Old key: invalid', 'ok', A(6, '@invalid', [], off), 26);
    // whose line is it
    s += k.folder(96, 322, 440, 150, 'Bookshop', A(7, 0, ['8@workflow'])) + D.file(130, 392, 'nightly.yml', A(7, 0), { w: 300 }) + k.folder(744, 322, 440, 150, 'octo-org / link-check', A(7, '@another', ['7@another'])) + D.t(964, 432, 'Another project', 28, A(7, '@another'), 0, 'middle', 650) + D.svg('<path d="M728,412 H572" stroke="#B4553F" stroke-width="6" stroke-linecap="round"/><path d="M552,412 l20,-11 v22 z" fill="#B4553F"/>', A(7, '@comes')) + D.t(640, 394, 'a step', 24, A(7, '@comes'), 0, 'middle', 650);
    s += D.ide(96, 510, 1088, 'nightly.yml', 2, A(8, 0), '.github/workflows') + D.src(96, 510, 1088, 0, 14, D.yaml('      - name: Check the links'), A(8, 0)) + D.src(96, 510, 1088, 1, 15, D.yaml('        uses: octo-org/link-check@v3'), A(8, 0, ['8@step'])) + k.ring(96 + 68 + 34 * 12, 510 + 74 + 34 - 11, 24, 22, 3, A(8, '@name')).replace('stroke-width="6"', 'stroke-width="4"');
    return { s: s, dy: 0, go: D.go(7, [G.track('fs3', [150, 480, 0], [[5, '@false', [250, 470, 1], 260], [5, '@into', [X + 34, Y + 202, 1], 800], [6, '@invalid', [250, 640, 0], 500]])]) };
  };

  S[4] = function () {
    var s = '', X = 96, W = 640, i, TX = function (j) { return X + 66 + j * 101.6; }, ty = 176, cy = 306, RX = X + W / 2, off = '5@machine', END = 7, NM = ['v1', 'v2', 'v3', 'v4', 'v5', 'v6'];
    var lab = function (j, st, o) { var c = st === 'bad' ? '#B4553F' : st === 'ok' ? '#3F8F5F' : '#2F6FD8', x = TX(j); return part('<g class="own"><rect x="' + (x - 36) + '" y="' + (ty - 22) + '" width="72" height="44" rx="12" fill="' + k.twoTone(c) + '"/></g><text class="own" x="' + x + '" y="' + (ty + 9) + '" text-anchor="middle" style="font-size:25px;font-weight:700;fill:#fff">' + NM[j] + '</text>', KP(Object.assign({ now: [] }, o))); };
    var line = function (j, x2, y2, c, o) { return D.svg('<path d="M' + TX(j) + ',' + (ty + 26) + ' L' + x2 + ',' + y2 + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/>', o); }, dot = function (x, y, r, c, o) { return D.svg('<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + c + '" stroke-width="' + r * .42 + '"/>', o); };
    s += D.say(X, 92, W, 130, 'find', 'Is this only a story?', 'Did it really happen?', A(1, 0, [], '1@step'), '', 38);
    s += t.win(X, 92, W, 312, 'A well-known step, and its versions', 'package', A(1, '@step', ['1@step', '3@names']));
    for (i = 0; i < 6; i++) { s += line(i, TX(i), 270, '#8794AE', A(1, '@step', [], '3@moved')) + line(i, RX + (i - 2.5) * 9, 338, '#B4553F', A(3, '@moved+' + i * 90, [], '7@right')) + line(i, TX(i), 270, '#3F8F5F', A(7, '@right')) + dot(TX(i), 286, 13, '#8794AE', A(1, '@step')) + lab(i, '', A(1, '@step', [], '3@moved')) + lab(i, 'bad', A(3, '@moved+' + i * 90, [], '7@right')) + lab(i, 'ok', A(7, '@right')); }
    s += dot(RX, 356, 17, '#B4553F', A(3, '@stranger')) + D.t(RX + 32, 365, 'one bad commit', 25, A(3, '@bad'), D.BADT, 0, 700);
    var R = 776, RW = 408;
    s += D.say(R, 92, RW, 128, 'schedule', 'March 2025', 'This really happened', A(1, '@march', ['1@march']), '', 34) + part('<rect class="hl" x="' + (R - 6) + '" y="242" width="' + (RW + 12) + '" height="168" rx="22"/><rect class="sheet" x="' + R + '" y="248" width="' + RW + '" height="156" rx="16"/>' + text(R + 32, 290, 'more than', { s: 'font-size:24px' }) + text(R + 32, 380, 'projects used it', { s: 'font-size:24px;font-weight:600' }), KP(A(2, 0, ['2@thousand']))) + k.roll('c4', R + 32, 348, ['1,000', '6,000', '12,000', '18,000', '23,000'], 58, A(2, 0), { a: 'start' });
    // what the bad code did
    s += D.say(X, 440, 1088, 124, 'pipeline', 'Each next run with such a name started the bad code', 'Nobody had to change a line', A(4, 0, ['4@bad'], 5), 'bad', 32);
    s += D.rack(X, 430, 430, 178, 'The machine', A(5, 0, ['5@machine'], 6)) + D.t(X + 40, 512, 'Memory', 24, A(5, '@secrets', [], 6)) + [0, 1, 2].map(function (j) { return D.oldKey('', X + 100 + j * 116, 552, .78, A(5, '@secrets+' + j * 120, ['5@memory'], 6)); }).join('') + D.arr(544, 528, 640, A(5, '@wrote', [], 6), '#B4553F') + part('<rect class="hl" x="654" y="424" width="536" height="190" rx="20"/><rect class="own" x="660" y="430" width="524" height="178" rx="14" fill="#15171A"/><text class="own" x="688" y="468" style="font-size:22px;font-weight:600;fill:#C9D3E6">The log</text>' + ['aW52ZW50ZWQgdGV4dCBv...', 'bmx5IGFuIGV4YW1wbGU...', 'bm8gcmVhbCBrZXkgaGVy...'].map(function (q, j) { return '<text class="own mono" x="688" y="' + (508 + j * 38) + '" style="font-size:24px;fill:#F4A79A">' + q + '</text>'; }).join(''), KP(A(5, '@wrote', ['5@log'], 6)));
    // who can read the log
    s += D.say(X, 436, 532, 150, 'browser', 'A public project', 'Everybody can read this log', A(6, '@public', ['6@everybody'], 7), 'bad', 32) + D.say(652, 436, 532, 150, 'person', 'A private project', 'Only its members can read it', A(6, '@private', ['6@members'], 7), '', 32);
    s += D.say(X, 436, 532, 150, 'schedule', 'The next day', 'The names were right again', A(7, 0, ['7@right']), 'ok', 32) + D.say(652, 436, 532, 150, 'key', 'The key stays public', 'It is still in the log', A(7, '@key', ['7@stays']), 'bad', 32) + D.t(96, 639, 'Source: GitHub Advisory Database, CVE-2025-30066', 20, A(1, 0), D.GREYT, 0, 500);
    return { s: s, dy: 0, go: D.go(7, [function (n, mv) { if (n < 2) k.rollTo('c4', 5, false, 0, []); else if (n === 2) { var a = L(2, '@more', 0); k.rollTo('c4', 5, mv, 0, [[a + 200, 1], [a + 360, 2], [a + 520, 3], [a + 700, 4]]); } else k.rollTo('c4', 5, false, 4, []); }]) };
  };
})();
