/* Steps 5 to 10: the shell, the PATH, the search through the list, one list for each window, the repair, and the first tool that wins. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = 'cubic-bezier(.45,0,.2,1)', RED = '#B4553F', OK = '#3F8F5F', BLUE = '#2F6FD8', SAND = '#C98A2B', P5 = k.PATH5, BREW = k.BREW;
  var badS = { s: 'font-weight:650;fill:#8E3A26' }, okS = { s: 'font-weight:650;fill:#2F7D55' };

  // step 5: the window, the shell in it, one line and its words, the file that starts
  S[5] = function () {
    var s = '', T = k.tt(96, 112, 620, 268, 'Terminal', { on: 0, now: ['1@program'] }, 84, 44);
    s += T.s + T.idle(0, { on: 0, off: '4@line' }) + T.cmd(0, '$ gh --version', { on: 4, now: ['4@line'], wait: '@line' }) + T.out(1, k.NOTFOUND, { on: 6, now: ['6@words'], wait: '@words' }, 1);
    s += k.ring(96, 112, 620, 268, 14, { on: 2, off: '3@second', wait: '@terminal' }) + k.ring(108, 168, 596, 200, 8, { on: 3, off: '4@line', wait: '@second' });
    s += part('<rect class="own" x="116" y="' + (T.y(1) - 19) + '" width="44" height="36" rx="7" fill="none" stroke="#F2BD62" stroke-width="3.400"/>', KP({ on: 6, now: [], wait: '@shell' }));
    s += k.card(752, 112, 432, 100, '<g class="own"><circle cx="806" cy="162" r="30" fill="' + k.twoTone(BLUE) + '"/><text x="806" y="174" text-anchor="middle" style="font-size:34px;font-weight:700;fill:#fff">?</text></g>' + text(856, 171, 'Who looks for the tool?', { s: 'font-size:26px;font-weight:650' }), { on: 1, off: '2@terminal', now: ['1@looks'], wait: '@program' });
    s += k.duoI('laptop', 752, 112, 432, 'The terminal', 'You type, it shows text', { on: 2, now: ['2@terminal'], wait: '@terminal' }, {}, { on: 2, wait: '@type' });
    s += k.duoI('shell', 752, 230, 432, 'The shell', 'The program in the window', { on: 3, now: ['3@shell', '4@shell', '6@shell'], wait: '@shell' }) + t.txt(790, 366, 'On a Mac: zsh, the Z shell', { on: 3, wait: '@mac' }, B);
    // the line, large, and the file
    var a = k.anatomy(100, 520, [['gh', 'The tool', { on: 4, now: ['4@first'], wait: '@line' }, '#24292F', { on: 4, wait: '@name' }], ['--version', 'For the tool', { on: 4, now: ['5@other'], wait: '@line' }, BLUE, { on: 5, wait: '@other' }]], { z: 40, gap: 20 }); s += a.s;
    s += part('<g class="own"><path d="M141,480 V452 q0,-10 10,-10 H724" fill="none" stroke="' + NAVY + '" stroke-width="3.400" stroke-linecap="round"/><path d="M740,442 l-17,-9 l4,9 l-4,9 z" fill="' + NAVY + '"/></g>' + text(440, 426, 'The shell finds the file with this name', { a: 'middle', s: 'font-weight:600' }), KP({ on: 5, off: '6@tool', now: [], wait: '@finds' })) + k.dot('p5', 0, 'github');
    s += k.card(752, 416, 432, 100, k.known('github', 804, 466, 60) + text(850, 458, 'The file gh', B) + text(850, 492, 'In a folder on the disk', { c: 'k' }), { on: 5, now: ['5@file'], wait: '@file' });
    s += t.duoS('It starts', 752, 540, 432, { on: 5, off: '6@tool', now: ['5@starts'], wait: '@starts' }, 'ok') + t.duoS('It did not start at all', 752, 540, 432, { on: 6, now: ['6@start'], wait: '@not' }, 'bad');
    return { s: s, dy: 6, go: k.each(6, function (n, mv) { k.along('p5', 'M141,480 V442 H724', mv && n === 5, L(5, n === 5 ? '@finds' : 0, 0), 900); }) };
  };
  // a strip with a tick or a cross and a few words, 62 high
  t.duoS = function (s1, x, y, w, o, st, h) { h = h || 62; var bad = st === 'bad', c = bad ? ['#FBEAE4', '#C9705A', '#8E3A26'] : ['#E9F6EE', '#7FB59B', '#1F5B3E']; if (k.tw2(s1, 25, 650) + 84 > w) throw new Error('strip too narrow: ' + s1 + ', it needs ' + Math.ceil(k.tw2(s1, 25, 650) + 84)); return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="17"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/><g transform="translate(' + (x + 34) + ' ' + (y + h / 2) + ') scale(1.25)">' + (bad ? k.xmark(0, 0) : k.tick(0, 0)) + '</g>' + text(x + 64, y + h / 2 + 8.5, s1, { s: 'font-size:25px;font-weight:650;fill:' + c[2] }), KP(o)); };

  // step 6: too many files; the short list; the folder that is missing
  S[6] = function () {
    var s = '', OFF = '2@only', T = k.tt(596, 112, 588, 158, 'Terminal', { on: 2, wait: '@only' }, 72, 40), X = 96, W = 468, y = function (i) { return 206 + i * 54; }, i;
    s += k.card(96, 112, 1088, 524, k.known('disk', 156, 166, 60) + text(204, 176, 'The disk of the laptop', { s: 'font-size:28px;font-weight:650' }), { on: 0, off: OFF, now: ['1@disk'] }) + k.grid(130, 220, 47, 47 * 18, 22, '#C9D5E8', { on: 0, off: OFF });
    s += k.scan('c6', 124, 230, 1040, 26, { on: 1, off: OFF, wait: '@files' }) + part('<g class="own"><rect x="430" y="362" width="420" height="88" rx="20" fill="#fff" stroke="#A9B9D6" stroke-width="1.800"/></g>' + text(640, 417, 'Far too many files', { a: 'middle', s: 'font-size:32px;font-weight:700' }), KP({ on: 1, off: OFF, wait: '@not' }));
    s += t.paper(X, 112, W, 384, 'PATH: a short list of folders', '#8DA3C4', { on: 2, now: ['2@list', '2@path', '5@list'], wait: '@only' });
    for (i = 0; i < 5; i++) s += part(k.folderSign(X + 82, y(i) + 1, 34, 'pale') + '<rect class="own" x="' + (X + 110) + '" y="' + (y(i) - 6) + '" width="' + [170, 100, 70, 110, 80][i] + '" height="12" rx="6" fill="#D6DEEA"/>', KP({ on: 2, off: '4@five', now: [], wait: '@folders' })) + k.prow(X + 18, y(i), W - 36, i + 1, P5[i], { on: 4, wait: L(4, '@five', 0) + i * 280, now: [] });
    s += T.s + T.idle(0, { on: 2, off: 3, wait: '@only' }) + T.typ('y6', 0, '$ echo $PATH', { on: 3, now: ['3@shows'] }, 350, 46) + T.out(1, P5.join(':'), { on: 4, now: ['4@list'], wait: 0 });
    [14, 23, 28, 38].forEach(function (c) { s += part('<rect class="own" x="' + (620 + 12 * c - .5) + '" y="' + (T.y(1) - 15) + '" width="13" height="30" rx="4" fill="#F2BD62" fill-opacity=".45" stroke="#F2BD62" stroke-width="1.600"/>', KP({ on: 4, now: [], wait: '@colon' })); });
    // the ring of the flat, one time
    s += k.card(596, 292, 588, 104, '<g class="own"><circle cx="652" cy="344" r="30" fill="none" stroke="#5F6F8C" stroke-width="6"/></g><g transform="translate(684 326) scale(.72)">' + k.keyD(0, 0, k.KEYS[0][1]) + '</g><g transform="translate(688 350) scale(.72)">' + k.keyD(0, 0, k.KEYS[1][1]) + '</g><g transform="translate(678 374) scale(.72)">' + k.keyD(0, 0, k.KEYS[2][1]) + '</g>' + text(766, 336, 'Like your key ring', B) + text(766, 370, 'The shell looks nowhere else', { c: 'k' }), { on: 5, now: ['5@key'], wait: '@key' });
    // the sixth folder
    s += k.gap(X + 18, 510, W - 36, 50, { on: 6, wait: '@missing' }, RED) + t.txt(X + 48, 543, 'Missing: one folder', { on: 6, wait: '@missing' }, badS);
    s += k.folder(596, 424, 588, 212, BREW, { on: 6, now: ['6@folder'], wait: '@missing' }, 'bad') + k.toolC(626, 500, 250, 'gh', { on: 6, now: ['6@tools'], wait: '@new' }) + k.toolC(904, 500, 250, 'kind', { on: 6, now: ['6@tools'], wait: '@new+150' }) + t.txt(626, 612, 'Not on the list', { on: 6, wait: '@tools' }, badS);
    return { s: s, dy: 6, go: k.each(6, function (n, mv) { if (n === 1 && mv) { var u = L(1, '@files', 0), K = [[0, [0, 0], 1], [u + 200, [0, 0], 1]], j; for (j = 1; j < 6; j++) K.push([u + 200 + j * 330, [0, 22 * j], 1]); k.fly('c6', mv, K); } else k.fly('c6', false, [[0, [0, 110], 1]]); }) };
  };
  var T6 = S[6]; S[6] = function () { return k.typed(T6(), 6); };

  // step 7: the word gh goes from folder to folder; then the word git
  S[7] = function () {
    var s = '', X = [194, 360, 522, 684, 846, 1074], FY = 262, i, T = k.tt(96, 470, 640, 166, 'Terminal', { on: 0 }, 76, 42), at7 = function (b) { return b < 3 ? L(2, '@first', 0) : 0; };
    s += part('<g class="own"><rect x="96" y="176" width="834" height="250" rx="16" fill="#fff" fill-opacity=".75" stroke="#A9B9D6" stroke-width="1.800"/></g>' + text(120, 214, 'The PATH of this window', B), KP({ on: 0, now: ['1@list'] }));
    for (i = 0; i < 6; i++) { var bad = i === 5, big = function (st) { return k.folderSign(X[i], FY + 26, 108, st) + k.mono2(X[i], FY + 88, bad ? BREW : P5[i], 20, st === 'pale' ? '#6E7A92' : '#1F2A44', 'middle') + (bad ? '' : '<g class="own"><circle cx="' + X[i] + '" cy="' + (FY + 34) + '" r="16" fill="#fff"/><text x="' + X[i] + '" y="' + (FY + 42) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:' + NAVY + '">' + (i + 1) + '</text></g>'); };
      s += part('<rect class="hl" x="' + (X[i] - 78) + '" y="' + (FY - 30) + '" width="' + (bad ? 0 : 156) + '" height="132" rx="14"/>' + big(bad ? 'pale' : ''), KP({ on: 0, now: i === 0 ? ['2@first'] : i === 1 ? ['3@second', '6@second'] : i === 5 ? [] : ['3@' + ['third', 'fourth', 'fifth'][i - 2]] })); }
    var W = [[2, '@not'], [3, '@second+250'], [3, '@third+250'], [3, '@fourth+250'], [3, '@fifth+250']];
    W.forEach(function (q, j) { s += part('<g transform="translate(' + (X[j] - 22) + ' 392)">' + k.xmark(0, 0) + '</g>' + text(X[j] - 4, 400, 'No', { s: 'font-weight:650;fill:#8E3A26' }), KP({ on: q[0], off: 6, now: [], wait: q[1] })); });
    s += part(k.known('github', 1052, 210, 44) + text(1084, 218, 'gh', { s: 'font-size:26px;font-weight:650' }), KP({ on: 0, now: [] }));
    s += T.s + T.cmd(0, '$ gh --version', { on: 0, off: 6, now: ['1@gh'] }) + T.out(1, k.NOTFOUND, { on: 4, off: 6, now: ['4@command'], wait: '@command' }, 1) + T.cmd(0, '$ git --version', { on: 6, now: [], wait: '@git' }) + T.out(1, 'git version 2.54.0 (Apple Git-157)', { on: 6, now: [], wait: '@apple' });
    s += k.card(772, 470, 412, 166, text(800, 520, 'The sixth folder', { s: 'font-size:27px;font-weight:650' }) + text(800, 562, 'It is not on the list, so', { c: 'k' }) + text(800, 596, 'the shell does not know it', { c: 'k' }), { on: 5, off: 6, now: ['5@sixth'], wait: '@sixth' }) + k.gap(960, 176, 224, 250, { on: 5, wait: '@sixth' }, RED, 16);
    s += part('<g transform="translate(' + (X[0] - 22) + ' 392)">' + k.xmark(0, 0) + '</g>' + text(X[0] - 4, 400, 'No', { s: 'font-weight:650;fill:#8E3A26' }), KP({ on: 6, now: [], wait: '@git+700' })) + part('<g transform="translate(' + (X[1] - 28) + ' 392)">' + k.tick(0, 0) + '</g>' + text(X[1] - 8, 400, 'Yes', okS), KP({ on: 6, now: [], wait: '@second+200' }));
    s += k.card(772, 470, 412, 166, k.known('git', 836, 553, 76) + text(894, 544, 'git from Apple', { s: 'font-size:27px;font-weight:650' }) + text(894, 582, 'The shell stops here', { c: 'k' }), { on: 6, now: ['6@apple'], wait: '@apple' });
    // the word that walks
    var word = function (id, q, o) { return part('<g id="' + id + '"><g class="own"><rect x="-42" y="-24" width="84" height="48" rx="14" fill="' + k.twoTone(BLUE) + '"/><path d="M-9,23 l9,12 l9,-12 z" fill="' + BLUE + '"/><text class="mono" x="0" y="8" text-anchor="middle" style="font-size:25px;fill:#fff">' + q + '</text></g></g>', KP(Object.assign({ now: [] }, o))); };
    s += word('w7', 'gh', { on: 1, off: 6, wait: '@gh' }) + word('v7', 'git', { on: 6, wait: '@git' });
    return { s: s, dy: 0, go: k.each(6, function (n, mv) {
      var p = function (j) { return [X[j], 140]; }, K, j;
      if (n === 3 && mv) { K = [[0, p(0), 1, E]]; ['second', 'third', 'fourth', 'fifth'].forEach(function (q, z) { var u = L(3, '@' + q, 0); K.push([Math.max(u - 260, K[K.length - 1][0] + 10), p(z), 1, E]); K.push([u + 160, p(z + 1), 1]); }); k.fly('w7', mv, K); } else k.fly('w7', false, [[0, p(n < 3 ? 0 : 4), 1]]);
      if (n === 6 && mv) { j = L(6, '@second', 0); k.fly('v7', mv, [[0, p(0), 1], [j - 300, p(0), 1, E], [j + 150, p(1), 1]]); } else k.fly('v7', false, [[0, p(1), 1]]); }) };
  };

  // step 8: the list of the window, and the copy of the script
  S[8] = function () {
    var s = '', X = 96, W = 500, X2 = 684, y = function (i) { return 194 + i * 48; }, i;
    var win = function (x, name, o, o2) { return t.win(x, 104, W, 384, name, 'shell', o); };
    s += win(X, 'The window of Mia', { on: 0, now: ['1@mia', '5@window'] }) + part('<g class="own"><rect x="' + (X + W - 90) + '" y="113" width="74" height="32" rx="9" fill="#1F2A44"/></g><text x="' + (X + W - 53) + '" y="136.500" text-anchor="middle" style="font-size:21px;font-weight:650;fill:#fff">9:00</text>', KP({ on: 0, now: [] }));
    for (i = 0; i < 5; i++) s += k.prow(X + 16, y(i), W - 32, i + 1, P5[i], { on: 0, now: i ? [] : [] }, { h: 42 });
    s += k.gap(X + 16, y(5) - 21, W - 32, 42, { on: 5, wait: '@old' }, RED) + t.txt(X + 46, y(5) + 8, 'Missing: ' + '/opt/homebrew/bin', { on: 5, wait: '@old' }, { s: 'font-weight:650;fill:#8E3A26' });
    // the shell of the script, two times
    [[2, '@shell', '4@gone', '3'], [6, '@second', 99, '6']].forEach(function (q, j) { var off = q[2], o = function (w, on) { return { on: on || q[0], off: off, now: [], wait: w }; };
      s += win(X2, j ? 'The script, one more time' : 'The shell of the script', { on: q[0], off: off, now: j ? ['6@second'] : ['2@list', '3@shell'], wait: q[1] });
      for (i = 0; i < 5; i++) s += k.prow(X2 + 16, y(i), W - 32, i + 1, P5[i], o(j ? '@second' : L(2, '@own', 0) + i * 90), { h: 42 });
      s += k.prow(X2 + 16, y(5), W - 32, 6, BREW, j ? o('@second+300') : { on: 3, off: off, now: ['3@new'], wait: '@new' }, { h: 42, state: 'good', right: 'new' });
      s += t.ar('M604,296 H664', [678, 296], { on: q[0], off: off, wait: q[1] }, NAVY, { w: 3.4, k: 1.3 }); });
    s += k.gap(X2, 104, W, 384, { on: 4, off: '6@second', wait: '@gone' }) + t.txt(X2 + W / 2, 306, 'This list is gone', { on: 4, off: '6@second', wait: '@gone' }, { a: 'middle', c: 'k', s: 'font-size:28px;font-weight:650' });
    // what each one says
    s += t.duoS('gh: command not found', X, 514, W, { on: 1, now: ['1@not'], wait: '@why' }, 'bad', 66) + t.duoS('The script: done', X2, 514, W, { on: 1, now: ['1@done'], wait: '@found' }, 'ok', 66);
    s += t.txt(X + W / 2, 622, 'One window, one list of its own', { on: 2, off: 5, wait: '@own' }, { a: 'middle', s: 'font-size:26px;font-weight:650' }) + t.txt(X + W / 2, 622, 'Still the list from 9:00', { on: 5, off: '6@changes', wait: '@still' }, { a: 'middle', s: 'font-size:26px;font-weight:650' }) + t.txt(X + W / 2, 622, 'Nothing changes here', { on: 6, wait: '@changes' }, { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#8E3A26' });
    return { s: s, dy: 6 };
  };

  // step 9: a new window, or one line in the open one
  S[9] = function () {
    var s = '', X = 812, W = 372, y = function (i) { return 262 + i * 52; }, i, EV = '$ eval "$(/opt/homebrew/bin/brew shellenv zsh)"', T = k.tt(96, 226, 690, 268, 'The open window', { on: 3, now: [], wait: '@second' }, 78, 38), N = k.tt(96, 226, 690, 150, 'A new window', { on: 1, off: '3@second', now: ['1@window'], wait: '@open' }, 84, 40), OF = '3@second';
    s += part(k.duoI('laptop', 96, 104, 530, '1. A new window', 'It reads a new list', {}), KP({ on: 1, now: [], wait: '@first' })) + part(k.duoI('shell', 654, 104, 530, '2. One line in the open window', 'It repairs the list here', {}), KP({ on: 3, now: [], wait: '@second' }));
    s += N.s + N.idle(0, { on: 1, off: OF, wait: '@open' });
    s += t.paper(96, 404, 690, 204, 'A file: /etc/paths.d/homebrew', '#7FA487', { on: 2, off: OF, now: ['2@file'], wait: '@wrote' }) + k.prow(120, 512, 640, 0, BREW, { on: 2, off: OF, now: ['2@folder'], wait: '@folder' }) + t.txt(122, 576, 'Each new window reads this file', { on: 2, off: OF, wait: '@each' }, { c: 'k' });
    s += t.paper(X, 226, W, 410, 'PATH', '#8DA3C4', { on: 1, now: ['1@new', '6@list'], wait: '@open' });
    var y1 = function (j) { return 316 + j * 44; };
    P5.concat([BREW]).forEach(function (q, j) { s += k.prow(X + 14, y1(j), W - 28, j + 1, q, { on: j === 5 ? 2 : 1, off: OF, now: j === 5 ? ['2@reads'] : [], wait: j === 5 ? '@reads' : '@open' }, { h: 40, state: j === 5 ? 'good' : '' }); });
    P5.forEach(function (q, j) { s += k.prow(X + 14, y1(j), W - 28, j + 1, q, { on: 3, off: '6@start', wait: '@second' }, { h: 40 }) + k.prow(X + 14, y1(j + 2), W - 28, j + 3, q, { on: 6, wait: '@start' }, { h: 40 }); });
    s += k.prow(X + 14, y1(0), W - 28, 1, BREW, { on: 6, now: ['6@folder'], wait: '@start' }, { h: 40, state: 'good' }) + k.prow(X + 14, y1(1), W - 28, 2, '/opt/homebrew/sbin', { on: 6, wait: '@start' }, { h: 40, state: 'good' });
    s += T.s + T.idle(0, { on: 3, off: '3@line', wait: '@second' }) + T.cmd(0, EV, { on: 3, now: ['3@line', '4@line'], wait: '@line' }) + T.idle(1, { on: 3, off: '6@looks', wait: '@line' }) + T.cmd(1, '$ echo $PATH', { on: 6, now: ['6@looks'], wait: '@looks' }) + T.out(2, BREW + ':/opt/homebrew/sbin:/usr/local/bin:...', { on: 6, now: ['6@again'], wait: '@again' });
    s += T.idle(3, { on: 6, off: 7, wait: '@again' }) + T.typ('y9', 3, '$ gh --version', { on: 7, now: ['7@asks'] }, 450, 46) + T.out(4, 'gh version 2.105.0 (2026-11-17)', { on: 7, now: ['7@answers'], wait: '@answers' });
    s += k.duoI('homebrew', 96, 522, 690, 'Homebrew knows the line', 'The part in the brackets asks for it', { on: 4, off: '5@eval', now: ['4@homebrew', '4@brackets'], wait: '@homebrew' }, {}, { on: 4, off: '5@eval', wait: '@part' }) + k.duoI('shell', 96, 522, 690, 'eval runs the answer', 'In this window, as if Mia typed it', { on: 5, off: 7, now: ['5@eval'], wait: '@eval' }, {}, { on: 5, off: 7, wait: '@open' });
    [[10, 40, 4, '@brackets', 5], [5, 4, 5, '@eval', 6]].forEach(function (q) { s += part('<rect class="own" x="' + (96 + 24 + 12 * q[0] - 4) + '" y="' + (T.y(0) - 18) + '" width="' + (12 * q[1] + 8) + '" height="36" rx="7" fill="none" stroke="#F2BD62" stroke-width="3.400"/>', KP({ on: q[2], off: q[4], now: [], wait: q[3] })); });
    ['git', 'python', 'docker', 'gh', 'kind'].forEach(function (q, j) { s += k.toolC(96 + j * 140, 530, 130, q, { on: 7, now: j > 2 ? ['7@answers'] : [], wait: 0 }, { fs: 21 }); }); s += part('<circle class="own" cx="640" cy="536" r="16" fill="#fff"/>' + k.tick(640, 536), KP({ on: 7, now: [], wait: '@answers' }));
    return { s: s, dy: 6 };
  };
  var T9 = S[9]; S[9] = function () { return k.typed(T9(), 6); };

  // step 10: two tools with the name git; the first folder wins
  S[10] = function () {
    var s = '', X = 96, W = 520, LI = [BREW, '/opt/homebrew/sbin'].concat(P5), y = function (i) { return 210 + i * 60; }, i, T = k.tt(648, 112, 536, 202, 'Terminal', { on: 0 }, 76, 40);
    s += t.paper(X, 112, W, 524, 'PATH: the order counts', '#8DA3C4', { on: 0, now: ['1@list', '5@list'] });
    LI.forEach(function (q, j) { if (j === 0 || j === 3) s += k.prow(X + 16, y(j), W - 32, j + 1, q, { on: 0, off: '5@strange', now: j ? ['2@apple'] : ['2@homebrew', '4@first'] }, { h: 52 }) + k.prow(X + 16, y(j), W - 32, j + 1, j ? BREW : '/usr/bin', { on: 5, wait: '@strange' }, { h: 52, state: j ? '' : 'sand' }); else s += k.prow(X + 16, y(j), W - 32, j + 1, q, { on: 0 }, { h: 52 }); });
    var chip = function (id, j, v, o) { return part((id ? '<g id="' + id + '">' : '') + '<rect class="hl" x="' + (X + W - 192) + '" y="' + (y(j) - 25) + '" width="168" height="50" rx="13"/><rect class="own" x="' + (X + W - 188) + '" y="' + (y(j) - 21) + '" width="160" height="42" rx="11" fill="#fff" stroke="#A9B9D6" stroke-width="1.600"/>' + k.known('git', X + W - 165, y(j), 30) + text(X + W - 142, y(j) + 8.5, 'git ' + v, { s: 'font-size:22px;font-weight:650' }) + (id ? '</g>' : ''), KP(o)); };
    s += chip('a10', 0, '2.56', { on: 2, now: ['2@homebrew', '3@both', '4@first'], wait: '@homebrew' }) + chip('b10', 3, '2.54', { on: 2, now: ['2@apple', '3@both', '6@older'], wait: '@apple' });
    s += T.s + T.idle(0, { on: 0, off: '3@which' }) + T.cmd(0, '$ which -a git', { on: 3, now: ['3@which'], wait: '@which' }) + T.out(1, '/opt/homebrew/bin/git', { on: 3, now: ['3@both'], wait: '@both' }) + T.out(2, '/usr/bin/git', { on: 3, now: ['3@both'], wait: '@both+150' });
    var ans = function (a, b, c, o, st) { return k.card(648, 346, 536, 130, '<g transform="translate(712 411)">' + (st ? '<g class="own"><circle r="26" fill="' + SAND + '"/><text y="12" text-anchor="middle" style="font-size:34px;font-weight:700;fill:#fff">?</text></g>' : '<g transform="scale(2.200)">' + k.tick(0, 0) + '</g>') + '</g>' + text(764, 402, a, { s: 'font-size:28px;font-weight:650' }) + k.mono2(764, 440, b, 22, c), o); };
    s += ans('The first one answers', 'git version 2.56.0', '#1F5B3E', { on: 4, off: '5@strange', now: ['4@first'], wait: '@first' }) + ans('A strange version', 'git version 2.54.0', '#7A5312', { on: 5, now: ['5@version'], wait: '@strange' }, 1);
    s += k.card(648, 508, 536, 128, text(676, 560, 'The second one waits', { s: 'font-size:28px;font-weight:650' }) + text(676, 600, 'The shell does not look at it', { c: 'k' }), { on: 4, off: '5@strange', now: ['4@second'], wait: '@not' });
    s += k.card(648, 508, 536, 128, text(676, 560, 'Look at the list', { s: 'font-size:28px;font-weight:650' }) + text(676, 600, 'An older git stands in front', { c: 'k' }), { on: 5, now: ['5@look', '6@front'], wait: '@look' }) + k.scan('c10', X + 10, y(0), W - 20, 58, { on: 3, off: '5@strange', wait: '@order' });
    return { s: s, dy: 6, go: k.each(6, function (n, mv) {
      var u, d = 3 * 60; if (n === 5 && mv) { u = L(5, '@strange', 0); k.fly('a10', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 500, [0, d], 1]]); k.fly('b10', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 500, [0, -d], 1]]); } else { k.fly('a10', false, [[0, [0, n > 4 ? d : 0], 1]]); k.fly('b10', false, [[0, [0, n > 4 ? -d : 0], 1]]); }
      if (n === 3 && mv) { u = L(3, '@order', 0); k.fly('c10', mv, [[0, [0, 0], 1], [u + 200, [0, 0], 1, E], [u + 900, [0, d], 1]]); } else if (n === 4 && mv) k.fly('c10', mv, [[0, [0, d], 1, E], [500, [0, 0], 1]]); else k.fly('c10', false, [[0, [0, n === 3 ? d : 0], 1]]); }) };
  };
})();
