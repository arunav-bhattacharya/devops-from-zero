/* Steps 6 to 10: the terminal, the shell, the command, the argument, the option. One step for each word, with the same server and the same line. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, RED = { s: 'font-weight:650;fill:#8E3A26' }, GREEN = { s: 'font-weight:650;fill:#2F7D55' }, BLUE = '#2F6FD8', BAD = '#B4553F', GREY = '#7C879C';
  var ERR = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; };

  // step 6: the server has no screen; the window on the laptop; the way of a line; the prompt
  S[6] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 118, Y = 108, W = 548, tx = X + 12, ty = Y + 12, tw = W - 24, y = function (i) { return ty + 70 + i * 38; }, RX = 800, RW = 384;
    s += t.laptop(X, Y, W, { on: 0, now: [] }) + part('<rect class="hl" x="' + (RX - 7) + '" y="' + (Y + 47) + '" width="' + (RW + 14) + '" height="194" rx="22"/><g transform="translate(' + RX + ' ' + (Y + 54) + ')">' + k.rack(RW, 180, '', 'Server') + '</g>' + k.known('bookshop', RX + 66, Y + 156, 52) + text(RX + 106, Y + 165, 'Bookshop', B), KP({ on: 0, now: ['1@server', '4@runs'] }));
    s += t.who('Jack', X + W / 2, Y + 178, 1.7, { on: 0, off: '2@window', now: ['1@jack'] }, {}, 0) + t.txt(X + W / 2, Y + 288, 'The laptop of Jack', { on: 0, off: '2@window' }, { a: 'middle', s: 'font-weight:650' });
    s += t.tag('In another building', RX + RW / 2, Y + 268, { on: 1, off: 4, now: ['1@building'], wait: '@another' }) + t.tag('SSH', X + W + 80, Y + 98, { on: 5, now: ['5@ssh'], wait: '@ssh' });
    s += t.tag('No screen', RX + RW / 2, Y + 24, { on: 1, off: 4, now: ['1@screen'], wait: '@screen' });
    s += t.term(tx, ty, tw, W * .6 - 24, 'Terminal', { on: 2, now: ['2@terminal', '3@window'], wait: '@window' });
    s += part(k.promptOnly(tx + 12, y(0), 1), KP({ on: 2, off: '3@type', now: [], wait: '@terminal' })) + t.cmd(tx + 12, y(0), tw - 24, '$ ls', { on: 3, now: ['3@line'], wait: '@type' }) + t.cmd(tx + 12, y(1), tw - 24, 'app  config  logs  photos', { on: 3, now: ['3@answer'], wait: '@read' });
    s += part(k.promptOnly(tx + 12, y(2), 1), KP({ on: 3, now: [], wait: '@answer' })) + part('<rect class="own" x="' + (tx + 17) + '" y="' + (y(2) - 20) + '" width="136" height="40" rx="9" fill="none" stroke="#7FB0FF" stroke-width="3"/>', KP({ on: 6, now: [], wait: '@prompt' })) + t.txt(tx + 202, y(2) + 7, 'The prompt', { on: 6, wait: '@prompt' }, { s: 'font-size:22px;font-weight:650;fill:#A9C8FF' });
    s += k.pipe('M' + (X + W + 26) + ',' + (Y + 144) + ' H' + (RX - 4), '#3F74C4', { on: 4, now: [], wait: '@connected' }) + k.dot('p5a', '#2F74DA') + k.dot('p5b', '#2F74DA');
    s += k.duoI('shell', 96, 500, 348, 'A terminal', 'A window for text', { on: 3, now: ['3@terminal'], wait: '@terminal' }, {}, { on: 3, wait: '@window' });
    s += k.duo(464, 500, 350, 'The prompt says', 'I am ready', { on: 6, now: ['6@says'], wait: '@says' }, C.BLUE[1], {}, { on: 6, wait: '@ready' }) + k.duo(834, 500, 350, 'It only sends text', 'and shows text', { on: 7, now: ['7@sends'], wait: '@sends' }, C.GREY[1], {}, { on: 7, wait: '@shows' });
    return { s: s, dy: 6, go: k.each(7, function (n, mv) { var F = 'M' + (X + W + 30) + ',' + (Y + 144) + ' H' + (RX - 6), R = 'M' + (RX - 6) + ',' + (Y + 144) + ' H' + (X + W + 30); k.along('p5a', F, mv && (n === 4 || n === 7), L(n === 7 ? 7 : 4, n === 4 ? '@line' : n === 7 ? '@sends' : 0, 0), 800); k.along('p5b', R, mv && (n === 4 || n === 7), L(n === 7 ? 7 : 4, n === 4 ? '@runs' : n === 7 ? '@shows' : 0, 0) + 200, 800); }) };
  };

  // step 7: in the server a program reads the line: the shell. It starts ls, and ls ends
  S[7] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 452, y = function (i) { return 184 + i * 38; }, RX = 668, RW = 516, AY = 206, BY = 336;
    s += t.term(X, 112, W, 306, 'Terminal', { on: 0, now: [] }) + part(k.promptOnly(X + 12, y(0), 1), KP({ on: 0, off: '3@types', now: [] })) + t.cmd(X + 12, y(0), W - 24, '$ ls', { on: 3, now: ['3@types'], wait: '@types' }) + t.cmd(X + 12, y(1), W - 24, 'app  config  logs  photos', { on: 3, now: ['3@names'], wait: '@names' }) + part(k.promptOnly(X + 12, y(2), 1), KP({ on: 4, now: ['4@prompt'], wait: '@prompt' }));
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="105" width="' + (RW + 14) + '" height="342" rx="22"/><g transform="translate(' + RX + ' 112)">' + k.rack(RW, 328, '', 'Server') + '</g>', KP({ on: 0, now: ['1@server'] }));
    s += k.duoI('shell', RX + 34, AY - 32, 448, 'The shell', 'Reads it, starts a program', { on: 1, now: ['1@shell', '2@shell', '6@shell'], wait: '@program' }, {}, { on: 2, wait: '@reads' });
    s += k.duoI('d3prog', RX + 194, BY - 16, 288, 'ls', 'Lists a folder', { on: 3, off: '4@ends', now: ['3@ls'], wait: '@starts' }) + part('<rect class="own" x="' + (RX + 194) + '" y="' + (BY - 16) + '" width="288" height="94" rx="12" fill="none" stroke="#A9B9D6" stroke-width="2" stroke-dasharray="8 7"/>' + text(RX + 338, BY + 39, 'ls has ended', { a: 'middle', c: 'k' }), KP({ on: 4, now: [], wait: '@ends' }));
    s += t.ar('M' + (X + W + 8) + ',' + (AY + 14) + ' H' + (RX + 12), [RX + 24, AY + 14], { on: 1, now: ['1@line', '3@types'], wait: '@reads' }, NAVY, { w: 3, k: 1.2 }) + t.txt(608, AY - 2, 'Your line', { on: 1, wait: '@reads' }, { a: 'middle', s: 'font-size:22px;font-weight:600' });
    s += t.ar('M' + (RX + 114) + ',' + (AY + 70) + ' V' + (BY + 21) + ' q0,10 10,10 H' + (RX + 174), [RX + 186, BY + 31], { on: 3, off: '4@ends', now: ['3@starts'], wait: '@starts' }, NAVY, { w: 3, k: 1.2 });
    s += t.ar('M' + (RX + 188) + ',' + (BY + 60) + ' H' + (X + W + 22), [X + W + 10, BY + 60], { on: 3, off: '4@ends', now: ['3@names'], wait: '@four' }, BLUE, { a: 180, w: 3, k: 1.2 }) + part('<rect class="own" x="566" y="' + (BY + 28) + '" width="84" height="26" fill="#FAFBFE" fill-opacity="0"/>' + text(608, BY + 46, 'Names', { a: 'middle', s: 'font-size:22px;font-weight:600' }), KP({ on: 3, off: '4@ends', now: [], wait: '@four' }));
    s += k.duoI('shell', 96, 508, 350, 'bash', 'On this server', { on: 5, now: ['5@bash'], wait: '@bash' }) + k.duoI('laptop', 465, 508, 350, 'zsh', 'On a Mac, same job', { on: 5, now: ['5@zsh'], wait: '@zsh' }) + k.duo(834, 508, 350, 'Without a shell', 'No program starts', { on: 6, now: ['6@without'], wait: '@without' }, '#C07F6E', RED, { on: 6, wait: '@no' });
    return { s: s, dy: 0 };
  };

  // step 8: the first word; the program is a file; a wrong name costs nothing
  S[8] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 660, y = function (i) { return 338 + i * 37; }, a = k.anatomy(X + 26, 142, [['rm', 'command', { on: 0, now: ['1@first', '4@rm'] }, BLUE, { on: 1, wait: '@command' }], ['-rf logs/old *', 0, { on: 0 }, GREY]], { z: 34 });
    s += a.s + k.duo(800, 112, 384, 'rm = remove', 'Deletes files, no other job', { on: 4, now: ['4@remove'], wait: '@short' }, C.BLUE[1], {}, { on: 4, wait: '@deletes' });
    s += t.term(X, 262, W, 240, 'Terminal', { on: 0, now: [] }) + part(k.promptOnly(X + 12, y(0), 1), KP({ on: 0, off: '3@type', now: [] })) + t.cmd(X + 12, y(0), W - 24, '$ type rm', { on: 3, now: ['3@type'], wait: '@type' }) + t.cmd(X + 12, y(1), W - 24, 'rm is /usr/bin/rm', { on: 3, now: ['3@where'], wait: '@where' });
    s += t.cmd(X + 12, y(2), W - 24, '$ remove logs', { on: 5, now: ['5@remove'], wait: '@types' }) + t.cmd(X + 12, y(3), W - 24, 'bash: remove: ' + ERR('command not found'), { on: 5, now: ['5@not'], wait: '@not' }, 1);
    s += k.folder(800, 262, 384, 240, 'bin', { on: 2, now: ['2@disk', '3@bin'], wait: '@programs' });
    [['ls', '@small'], ['cat', '@small'], ['rm', '@file'], ['cd?', 0]].slice(0, 3).forEach(function (q, i) { s += k.file(i < 2 ? 826 + i * 172 : 826, i < 2 ? 324 : 408, q[0], { on: 2, now: q[0] === 'rm' ? ['2@file', '3@rm'] : [], wait: q[1] }, { icon: 'd3prog', w: i < 2 ? 160 : 332 }).s; });
    s += t.txt(960, 441, 'Program = file', { on: 2, wait: '@file' }, { c: 'k', s: 'font-size:22px' });
    s += part('<rect class="hl" x="90" y="528" width="542" height="98" rx="15"/><rect class="sheet" x="96" y="534" width="530" height="86" rx="12"/>' + k.tick(134, 577) + text(166, 569, 'A wrong name', B) + text(166, 601, 'It costs nothing', { c: 'k' }), KP({ on: 6, now: ['6@wrong'], wait: '@wrong' }));
    s += part('<rect class="hl hbad" x="648" y="528" width="542" height="98" rx="15"/><rect class="sheet" x="654" y="534" width="530" height="86" rx="12"/>' + k.xmark(692, 577) + text(724, 569, 'A line that the shell understands', B) + '<text class="mono" x="724" y="602" style="font-size:22px">rm -rf logs/old *</text>', KP({ on: 6, now: ['6@dangerous'], wait: '@dangerous' }));
    return { s: s, dy: 0 };
  };

  // step 9: one space more, and one argument more
  S[9] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 700, y = function (i) { return 340 + i * 38; }, R = 836, RW = 348;
    s += k.cut('c8a', X + 20, 146, ['ls', 'logs'], { z: 38, gap: 34, on: 0, off: '4@one', cut: [2, '@cuts'], c: { 0: BLUE, 1: '#7A5FB4' }, now: { 1: ['2@piece', '3@argument'] } }).s;
    s += k.cutName('c8a', 0, 'command', { on: 2, off: '4@one', wait: '@cuts+700' }) + k.cutName('c8a', 1, 'argument', { on: 2, off: '4@one', wait: '@argument' }, '#7A5FB4');
    s += k.cut('c8b', X + 20, 146, ['ls', 'log', 's'], { z: 38, gap: 62, on: 4, wait: '@one', cut: [4, '@cuts'], c: { 0: BLUE, 1: '#7A5FB4', 2: '#7A5FB4' }, now: { 1: ['5@two'], 2: ['5@two'] } }).s + k.cutGap('c8b', 1, { on: 4, off: '4@cuts', wait: '@space' }, 'one space more');
    s += k.cutName('c8b', 1, 'argument', { on: 4, wait: '@gets' }, '#7A5FB4') + k.cutName('c8b', 2, 'argument', { on: 4, wait: '@two' }, '#7A5FB4');
    s += t.txt(620, 142, 'The shell cuts', { on: 2, wait: '@shell' }, { c: 'k' }) + t.txt(620, 174, 'at each space', { on: 2, wait: '@space' }, { c: 'k' });
    // what the program gets
    s += t.paper(R, 112, RW, 226, 'The program ls gets', '#8DA3C4', { on: 3, now: ['3@program'], wait: 0 });
    s += k.duo(R, 112, RW, 'Arguments', 'What the program gets', { on: 1, off: 3, now: ['1@arguments', '2@argument'], wait: '@arguments' }, '#7A5FB4', {}, { on: 1, off: 3, wait: '@gets' }) + k.listRow(R, 212, RW, '1: logs', { on: 3, off: '4@one', now: ['3@one'], wait: '@gets' }, '') + k.listRow(R, 212, RW, '1: log', { on: 4, now: [], wait: '@gets' }, 'bad') + k.listRow(R, 272, RW, '2: s', { on: 4, now: [], wait: '@two' }, 'bad');
    s += t.term(X, 264, W, 232, 'Terminal', { on: 0, now: [] }) + part(k.promptOnly(X + 12, y(0), 1), KP({ on: 0, off: '3@logs', now: [] })) + t.cmd(X + 12, y(0), W - 24, '$ ls logs', { on: 3, off: 4, now: ['3@line'], wait: '@logs' }) + t.cmd(X + 12, y(1), W - 24, 'access.log  app.log  old-2026-09  old-2026-10', { on: 3, off: 4, now: ['3@lists'], wait: '@lists' });
    s += t.cmd(X + 12, y(0), W - 24, '$ ls log s', { on: 4, now: ['4@space'], wait: 200 }) + ['log', 's'].map(function (q, i) { return t.cmd(X + 12, y(1 + i), W - 24, "ls: cannot access '" + q + "': " + ERR('No such file or directory'), { on: 5, now: ['5@none'], wait: i ? '@none+300' : '@none' }, 1); }).join('');
    s += k.duo(R, 366, RW, 'Two folders to find', 'None of them is there', { on: 5, now: ['5@two'], wait: '@two' }, '#C07F6E', {}, { on: 5, wait: '@none' });
    s += part('<rect class="hl" x="90" y="522" width="542" height="100" rx="15"/><rect class="sheet" x="96" y="528" width="530" height="88" rx="12"/>' + k.tick(134, 572) + text(166, 563, 'With ls', B) + text(166, 596, 'Safe: it only looks', { c: 'k' }), KP({ on: 6, now: ['6@safe'], wait: '@ls' }));
    s += part('<rect class="hl hbad" x="648" y="522" width="542" height="100" rx="15"/><rect class="sheet" x="654" y="528" width="530" height="88" rx="12"/>' + k.xmark(692, 572) + text(724, 563, 'With rm', B) + text(724, 596, 'Not safe: it deletes', { c: 'k' }), KP({ on: 6, now: ['6@rm'], wait: '@rm' }));
    return { s: s, dy: 0, go: k.each(6, function (n, mv) { k.cutGo('c8a', n, mv); k.cutGo('c8b', n, mv); }) };
  };

  // step 10: rm refuses a folder; -r, -f, and the two together. The line is only shown, it does not run
  S[10] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, y = function (i) { return 184 + i * 38; }, GY = 316, O = '4@force';
    s += t.term(X, 112, 700, 136, 'Terminal', { on: 0, now: [] }) + t.cmd(X + 12, y(0), 676, '$ rm logs/old-2026-09', { on: 1, now: ['1@delete'], wait: '@delete' }) + t.cmd(X + 12, y(1), 676, "rm: cannot remove 'logs/old-2026-09': " + ERR('Is a directory'), { on: 1, now: ['1@refuses'], wait: '@refuses' }, 1) + part(k.promptOnly(X + 12, y(0), 1), KP({ on: 0, off: '1@delete', now: [] }));
    s += part('<rect class="hl" x="830" y="106" width="360" height="148" rx="16"/><rect class="sheet" x="836" y="112" width="348" height="136" rx="12"/>' + k.folderSign(896, 180, 72) + text(950, 172, 'old-2026-09', B) + text(950, 206, 'A folder, not a file', { c: 'k', s: 'font-size:22px' }), KP({ on: 1, now: ['1@folder'], wait: '@folder' }));
    // the line, only shown
    s += k.cut('c9a', X, GY, ['rm', '-r', 'logs/old-2026-09'], { z: 36, on: 2, off: 5, wait: '@needs', c: { 0: GREY, 1: BLUE, 2: GREY }, now: { 1: ['2@option', '3@option'] } }).s + k.cutName('c9a', 1, 'an option', { on: 2, off: 5, wait: '@option' });
    s += t.txt(700, GY + 4, 'Begins with a dash,', { on: 2, off: 5, wait: '@begins' }, { c: 'k' }) + t.txt(700, GY + 36, 'changes how rm works', { on: 2, off: 5, wait: '@changes' }, { c: 'k' });
    s += k.cut('c9b', X, GY, ['rm', '-rf', 'logs/old', '*'], { z: 36, on: 5, wait: 200, c: { 0: GREY, 1: BAD, 2: GREY, 3: GREY }, now: { 1: ['5@dash', '6@f'] } }).s + k.cutName('c9b', 1, 'two options, one dash', { on: 5, wait: '@share' }, BAD);
    s += t.txt(700, GY + 4, 'Many people type it', { on: 5, wait: '@people' }, { c: 'k' }) + t.txt(700, GY + 36, 'by habit', { on: 5, wait: '@habit' }, { s: 'font-weight:650;fill:#8E3A26' });
    // the two options
    var opt = function (x, name, c, a, b, o, o2, o3) { return part('<rect class="hl" x="' + (x - 6) + '" y="432" width="542" height="104" rx="16"/><rect class="sheet" x="' + x + '" y="438" width="530" height="92" rx="12"/><g class="own"><rect x="' + (x + 18) + '" y="455" width="74" height="58" rx="13" fill="' + k.twoTone(c) + '"/><text class="mono" x="' + (x + 55) + '" y="496" text-anchor="middle" style="font-size:32px;fill:#fff">' + name + '</text></g>', KP(o)) + t.txt(x + 116, 476, a, o2, B) + t.txt(x + 116, 510, b, o3, { c: 'k' }); };
    s += opt(96, '-r', BLUE, 'Takes a folder', 'and all that is in it', { on: 3, now: ['3@r'], wait: '@option' }, { on: 3, wait: '@folder' }, { on: 3, wait: '@all' }) + opt(654, '-f', BAD, 'Force: asks no question', 'silent when a name is missing', { on: 4, now: ['4@f'], wait: '@option' }, { on: 4, wait: '@force' }, { on: 4, wait: '@silent' });
    s += part('<rect class="hl hbad" x="90" y="552" width="1100" height="76" rx="16"/><rect class="sheet" x="96" y="558" width="1088" height="64" rx="12"/>' + k.xmark(130, 590) + text(160, 598, 'The f took away:', B) + '<text class="mono" x="372" y="598" style="font-size:21px">rm: cannot remove ' + "'logs/old'" + ': No such file or directory</text>', KP({ on: 6, now: ['6@message'], wait: '@took' }));
    return { s: s, dy: 0, go: k.each(6, function (n, mv) { k.cutGo('c9a', n, mv); k.cutGo('c9b', n, mv); }) };
  };
})();
