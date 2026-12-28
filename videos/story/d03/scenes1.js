/* Steps 2 to 4: the line that Jack typed on the server; the archive with its clerk (the comparison, one time). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = 'cubic-bezier(.45,0,.2,1)', A = k.arch;

  // step 2: his laptop, the server, the line with its space, and the two shells
  S[2] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 640, y = function (i) { return 326 + i * 38; }, RX = 768, RW = 416;
    s += t.who('Jack', 146, 186, 1.0, { on: 0, now: ['1@jack'] }, {}, 0) + k.duoI('laptop', 226, 112, 316, 'Jack, engineer', 'At his laptop', { on: 0, now: ['1@engineer', '3@laptop'] }, { c: 'k' }, { on: 3, wait: '@laptop' }) + t.txt(320, 185, 'Bookshop servers', { on: 1, off: '3@laptop', wait: '@looks' }, { c: 'k' });
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="93" width="' + (RW + 14) + '" height="136" rx="22"/><g transform="translate(' + RX + ' 100)">' + k.rack(RW, 122, '', 'Server') + '</g>' + k.known('bookshop', RX + 58, 184, 42) + text(RX + 92, 192, 'Bookshop', B), KP({ on: 1, now: ['1@bookshop', '2@computer', '3@server'], wait: '@servers' }));
    s += t.txt(RX + 226, 191, 'Always on', { on: 2, wait: '@always' }, { c: 'k', s: 'font-size:22px' });
    s += t.ar('M552,159 H' + (RX - 22), [RX - 10, 159], { on: 3, now: ['3@command'], wait: '@command' }, NAVY, { w: 3.2, k: 1.2 }) + t.txt(655, 143, 'His command', { on: 3, wait: '@command' }, { a: 'middle', s: 'font-size:22px;font-weight:600' }) + k.dot('p2d');
    s += t.term(X, 254, W, 232, 'Terminal', { on: 0, now: [] });
    s += t.cmd(X + 12, y(0), W - 24, '$ rm -rf logs/old *', { on: 0, now: ['4@rm', '5@space'] }) + t.cmd(X + 12, y(1) , W - 24, '$ ls', { on: 6, now: ['6@ls'], wait: '@ls' });
    s += part(k.promptOnly(X + 12, y(1), 1), KP({ on: 0, off: '6@ls', now: [] })) + part(k.promptOnly(X + 12, y(2), 1), KP({ on: 6, now: ['6@prints'], wait: '@prints' }));
    s += k.spaceMark(X + 24 + 12 * 27, y(0), { on: 5, now: [], wait: '@space' });
    // what he wants, and what stands there
    s += k.duo(RX, 254, RW, 'What he wants', 'logs/old-2026-09, -10', { on: 4, now: ['4@folders'], wait: '@wants' }, C.BLUE[1]);
    s += k.duo(RX, 372, RW, 'What stands there', 'old, a space, and a star', { on: 5, now: ['5@space'], wait: '@space' }, '#C07F6E');
    s += t.txt(X + W - 200, y(2) + 8, 'No name: it is empty', { on: 6, wait: '@empty' }, { a: 'middle', s: 'font-size:22px;font-weight:600;fill:#F4A79A' });
    // the two shells
    s += k.duoI('laptop', X, 520, 530, 'zsh on his Mac', 'sure you want to delete all 4 files?', { on: 7, now: ['7@asks'], wait: '@mac' }, {}, { on: 7, wait: '@asks' });
    s += k.duoI('shell', X + 558, 520, 530, 'bash on the server', 'Asks nothing', { on: 8, now: ['8@bash'], wait: '@server' }, { s: 'font-weight:650;fill:#8E3A26' }, { on: 8, wait: '@not' });
    return { s: s, dy: 6, go: k.each(8, function (n, mv) { k.along('p2d', 'M556,159 H' + (RX - 14), mv && n === 3, L(3, n === 3 ? '@runs' : 0, 0), 800); }) };
  };

  // step 3: the slip, the gap, all in this room, and the worker who shreds
  S[3] = function () {
    var s = '', X = 836, W = 348;
    s += A.room({ on: 0, now: ['1@archive', '1@room'] }) + A.rack(0) + [0, 1, 2, 3].map(function (i) { return A.box(i, 'b3' + i, { on: 0, now: ['4@each'] }); }).join('');
    s += A.clerk('p3c', { on: 0, now: ['1@clerk', '2@clerk'] }) + A.desk({ on: 0 }) + A.worker('p3w', { on: 5, now: ['5@worker'], wait: 0 });
    s += A.shredder('s3s', { on: 5, now: ['5@shreds'], wait: 0 }) + A.you('p3y', { on: 2, now: ['2@write'], wait: 0 });
    s += part('<g id="p3sl">' + k.slip(0, 0, 1.05) + '</g>', KP({ on: 2, now: [], wait: '@slip' }));
    s += part('<g id="p3li">' + k.page(0, 0, .8) + '</g>', KP({ on: 4, now: [], wait: '@writes' }));
    s += A.tag('Clerk', 'clerk', { on: 0, now: ['1@clerk'] }) + A.tag('You', 'you', { on: 2, wait: 0 }) + A.tag('Worker', 'worker', { on: 5, wait: '@worker' }) ;
    // the slip, large
    s += k.slipCard(X, 112, W, 168, { on: 2, now: ['2@slip'], wait: '@slip' });
    s += k.slipPart(X + 24, 176, 'old', { on: 2, wait: '@says', now: ['3@one'] }) + k.slipGap(X + 24 + 64, 176, 44, { on: 3, wait: '@gap', now: [] }, '#5C8FDD', 'A gap') + k.slipPart(X + 24 + 130, 176, '...', { on: 3, off: '4@words', wait: '@next', now: ['3@next'] }) + k.slipPart(X + 24 + 130, 176, 'all in this room', { on: 4, wait: '@words', now: ['4@words'] });
    // the list of the clerk
    s += t.paper(X, 306, W, 300, 'The list of the clerk', '#8DA3C4', { on: 4, now: ['4@writes', '5@list'], wait: '@writes' });
    A.NAMES.forEach(function (q, i) { s += k.listRow(X, 400 + i * 52, W, q, { on: 4, wait: L(4, '@writes', 0) + 500 + i * 330, now: [] }, ''); });
    return { s: s, dy: 6, go: k.each(5, function (n, mv) {
      var a = L(2, '@slip', 0), P = A.at;
      if (n === 2 && mv) k.fly('p3sl', mv, [[0, P.slipYou, 0], [a, P.slipYou, 0], [a + 200, P.slipYou, 1], [L(2, '@clerk', 0), P.slipYou, 1, E], [L(2, '@clerk', 0) + 900, P.slipClerk, 1]]); else k.fly('p3sl', false, [[0, P.slipClerk, n > 1 && n < 5 ? 1 : 0]]);
      if (n === 5 && mv) { var g = L(5, '@gets', 0); k.fly('p3li', mv, [[0, P.listClerk, 1], [g, P.listClerk, 1, E], [g + 1000, P.listWorker, 1]]); } else k.fly('p3li', false, [[0, n === 5 ? P.listWorker : P.listClerk, n > 3 ? 1 : 0]]);
      for (var i = 0; i < 4; i++) { var d = A.toSlot(i), u = L(5, '@shreds', 0) + i * 420; if (n === 5 && mv) k.fly('b3' + i, mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 800, d, 1], [u + 960, [d[0], d[1] + 26], 0]]); else k.fly('b3' + i, false, [[0, n === 5 ? d : [0, 0], n === 5 ? 0 : 1]]); }
    }) };
  };

  // step 4: one gap too much, the list with five names, the empty shelf, and who is who
  S[4] = function () {
    var s = '', X = 836, W = 348;
    s += A.room({ on: 0, now: [] }) + A.rack(0) + [0, 1, 2, 3].map(function (i) { return A.box(i, 'b4' + i, { on: 0, now: i > 1 ? ['1@old'] : [] }); }).join('');
    s += A.clerk('p4c', { on: 0, now: ['4@clerk', '5@clerk'] }) + A.desk({ on: 0 }) + A.worker('p4w', { on: 0, now: ['4@worker', '5@worker'] }) + A.shredder('s4s', { on: 0, now: ['4@shreds'] }) + A.you('p4y', { on: 0 });
    s += part('<g id="p4li">' + k.page(0, 0, .8) + '</g>', KP({ on: 3, now: [], wait: '@list' }));
    s += A.tag('Clerk', 'clerk', { on: 0 }) + A.tag('You', 'you', { on: 0 }) + A.tag('Worker', 'worker', { on: 0 });
    s += k.slipCard(X, 112, W, 168, { on: 0, off: '5@server', now: ['1@slip'] }) + k.slipPart(X + 24, 176, 'old', { on: 0, off: '5@server', now: ['2@box'] }) + k.slipGap(X + 88, 176, 44, { on: 1, off: '5@server', wait: '@gap', now: [] }, '#D0573C', 'One gap too much') + k.slipPart(X + 154, 176, 'all in this room', { on: 0, off: '5@server', now: ['2@all', '3@second'] });
    s += k.duo(X, 316, W, 'What you want', 'Only Old 1 and Old 2', { on: 1, off: 3, now: ['1@old'], wait: '@old' }, C.BLUE[1]) + t.paper(X, 306, W, 320, 'The list of the clerk', '#8DA3C4', { on: 3, off: '5@server', now: ['3@list'], wait: 0 });
    s += k.listRow(X, 392, W, 'old', { on: 3, off: '5@server', now: ['3@name'], wait: '@old' }, 'none');
    A.NAMES.forEach(function (q, i) { s += k.listRow(X, 440 + i * 48, W, q, { on: 3, off: '5@server', wait: L(3, '@all', 0) + i * 240, now: [] }, i < 2 ? 'bad' : 'old'); });
    s += part(k.label(A.at.shelf[0], A.at.shelf[1], 'Nothing is left'), { on: 4, wait: L(4, '@shreds', 0) + 2300, now: ['4@good'] });
    [['The slip', 'Your line', '@slip', 'source'], ['The clerk', 'The shell', '@clerk', 'shell'], ['The worker', 'A program, rm', '@worker', 'd3prog']].forEach(function (q, i) { s += k.duoI(q[3], X, 140 + i * 156, W, q[0], q[1], { on: 5, now: ['5' + q[2]], wait: i === 1 ? '@clerk' : q[2] }, { s: 'font-weight:650;fill:#1F4FA8' }); });
    return { s: s, dy: 6, go: k.each(5, function (n, mv) {
      var P = A.at, a = L(4, n === 4 ? '@worker' : 0, 0);
      if (n === 4 && mv) k.fly('p4li', mv, [[0, P.listClerk, 1], [a, P.listClerk, 1, E], [a + 800, P.listWorker, 1]]); else k.fly('p4li', false, [[0, n > 3 ? P.listWorker : P.listClerk, n > 2 ? 1 : 0]]);
      for (var i = 0; i < 4; i++) { var d = A.toSlot(i), u = L(4, n === 4 ? '@shreds' : 0, 0) + 300 + i * 420; if (n === 4 && mv) k.fly('b4' + i, mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 800, d, 1], [u + 960, [d[0], d[1] + 26], 0]]); else k.fly('b4' + i, false, [[0, n > 3 ? d : [0, 0], n > 3 ? 0 : 1]]); }
    }) };
  };
})();
