/* Steps 5 to 10: what a log is, its levels, and the tools find, wc, less and grep. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = 'cubic-bezier(.45,0,.2,1)', BLUE = '#2F6FD8', AMB = '#C98A2B', GREY = '#7C879C', PUR = '#7A5FB4', D = '2026-11-27 ';

  // step 5: one line for each event; the parts of one line
  S[5] = function () {
    var s = '', X = 96, PX = 560, PW = 624, EV = [['d4card', 'A card payment', '22:00:01 order=5508 paid: 19.95 EUR', '@program'], ['d4event', 'A health check', '22:00:04 health check ok', '@health'], ['disk', 'The disk', '22:00:30 disk 41 percent used', '@run']], OFF = 4, N = [1, 2, 2];
    s += t.paper(PX, 112, PW, 346, 'payments.log', '#8DA3C4', { on: 0, off: OFF, now: ['1@log', '1@file'] });
    EV.forEach(function (q, i) { var y = 112 + i * 126, u = L(N[i], q[3], 0) + (i === 2 ? 300 : 0), ly = 216 + i * 62;
      s += k.duoI(q[0], X, y, 320, q[1], i === 1 ? 'Do you still run?' : 'An event', { on: N[i], off: OFF, now: [['2@payment'], ['2@health'], []][i], wait: u }, {}, i === 1 ? { on: 2, off: OFF, wait: '@question' } : undefined) + t.ar('M428,' + (y + 47) + ' H' + (PX - 26), [PX - 14, y + 47], { on: N[i], off: OFF, wait: u + 160 }, NAVY, { w: 3, k: 1.2 });
      s += part('<rect class="hl" x="' + (PX + 14) + '" y="' + (ly - 22) + '" width="' + (PW - 28) + '" height="44" rx="8"/>' + k.mono4(PX + 28, ly + 7, q[2], 21), KP({ on: N[i], off: OFF, now: i === 2 ? ['3@newest'] : [], wait: u + 380 })); });
    s += t.ar('M' + (PX + 20) + ',440 H' + (PX + 40), 0, { on: 99 }) + k.duo(X, 506, 520, 'A new line comes at the end', 'So the last line is the newest one', { on: 3, off: OFF, now: ['3@end'], wait: '@new' }, C.BLUE[1], {}, { on: 3, off: OFF, wait: '@last' }) + t.tag('The newest line', PX + 440, 553, { on: 3, off: OFF, now: ['3@newest'], wait: '@newest' }) + t.ar('M' + (PX + 440) + ',528 V482', [PX + 440, 470], { on: 3, off: OFF, wait: '@newest' }, BLUE, { a: -90, w: 3.4, k: 1.3 });
    // one line, large
    var a = k.anatomy(98, 226, [['2026-11-27 22:00:01', 'date and time', { on: 4, now: ['4@date', '7@time'], wait: 200 }, '#46536C', { on: 4, wait: '@date' }], ['INFO', 'level', { on: 4, now: ['5@level'], wait: 200 }, GREY, { on: 5, wait: '@level' }], ['payments', 'service', { on: 4, now: ['5@service'], wait: 200 }, PUR, { on: 5, wait: '@service' }], ['order=5508 paid: 19.95 EUR', 'text', { on: 4, now: ['6@text', '7@text'], wait: 200 }, BLUE, { on: 6, wait: '@text' }]], { z: 26, gap: 12 });
    s += a.s + t.txt(98, 160, 'One line of the payment service', { on: 4, wait: 200 }, { c: 'k' });
    s += k.card(a.x[3], 344, a.w[3], 88, text(a.x[3] + 24, 382, 'An order is paid', B) + text(a.x[3] + 24, 416, 'With its number and its price', { c: 'k' }), { on: 6, now: ['6@paid'], wait: '@order' });
    s += k.card(98, 344, 604, 88, text(122, 382, 'Each program has its own form', B) + text(122, 416, 'Almost each line has a time and a text', { c: 'k' }), { on: 7, now: ['7@form'], wait: '@program' });
    // where you meet logs
    s += t.txt(98, 482, 'You meet logs', { on: 8, wait: '@meet' }, B);
    s += part('<g transform="translate(98 502)">' + k.rack(344, 128, '', 'Server') + '</g>' + k.logSign(270, 588, 58), KP({ on: 8, now: ['8@server'], wait: '@server' })) + part(k.crate(468, 502, 344, 128, 'Container', { fs: 26 }), KP({ on: 8, now: ['8@container'], wait: '@container' }));
    s += k.card(838, 502, 346, 128, text(862, 536, 'Pipeline', B) + [0, 1, 2].map(function (i) { return (i ? '<path class="own" d="M' + (884 + i * 104 - 78) + ',584 h52" stroke="#A9B9D6" stroke-width="5" stroke-linecap="round"/>' : '') + k.tick(888 + i * 104, 584); }).join(''), { on: 8, now: ['8@pipeline'], wait: '@pipeline' });
    return { s: s, dy: 6 };
  };

  // step 6: three levels; the word in the code; a large problem with a small level
  S[6] = function () {
    var s = '', W = 348, H = 236;
    [['INFO', 'A normal event', 'order=5508', 'paid: 19.95 EUR', '@info', '@normal', 2], ['WARN', 'Not normal, but it runs', 'bank is slow:', '2140 ms', '@warn', '@something', 3], ['ERROR', 'A piece of work failed', 'cannot write', 'the order', '@error', '@program', 4]].forEach(function (q, i) { var x = 96 + i * 370;
      s += k.card(x, 112, W, H, '<rect class="own" x="' + (x + 20) + '" y="244" width="' + (W - 40) + '" height="86" rx="12" fill="#15171A"/>' + k.mono4(x + 38, 280, q[2], 22, k.LEVEL[q[0]][1]) + k.mono4(x + 38, 312, q[3], 22, '#F1F3F6'), { on: q[6], now: [q[6] + q[4]], wait: q[4] });
      s += k.level(x + 74, 154, q[0], { on: q[6], wait: q[4] }, 1.15) + (i ? t.txt(x + W - 22, 162, 'Example', { on: q[6], wait: q[4] }, { a: 'end', c: 'k', s: 'font-size:22px' }) : '') + t.txt(x + 22, 220, q[1], { on: q[6], wait: q[5] }, B); });
    s += k.card(96, 112, 1088, H, k.mono4(140, 246, '2026-11-27 22:00:01', 26, GREY) + k.mono4(576, 246, 'payments order=5508 paid: 19.95 EUR', 26, GREY), { on: 0, off: 2, now: [] }) + k.level(504, 237, 'INFO', { on: 0, off: 2 }, 1.35) + t.txt(504, 306, 'The level: how serious is it?', { on: 1, off: 2, wait: '@serious' }, { a: 'middle', s: 'font-weight:650' });
    // the developer writes the word
    s += t.ide(96, 378, 624, 180, 'payments.py', { on: 5, now: [], wait: '@developer' }) + part('<rect class="own" x="' + (130 + 12 * 4 + 20) + '" y="454" width="92" height="42" rx="8" fill="' + AMB + '" fill-opacity=".45" stroke="#F2BD62" stroke-width="2.600"/>', KP({ on: 5, now: [], wait: '@word' }));
    s += part('<text class="mono own" xml:space="preserve" x="126" y="483" style="font-size:20px;fill:#D5D9E2"><tspan fill="#6B7486">1 </tspan></text><text class="mono own" xml:space="preserve" x="154" y="483" style="font-size:20px;fill:#D5D9E2">log.<tspan fill="#56A8F5">warning</tspan>(<tspan fill="#6AAB73">"bank is slow"</tspan>)</text>', KP({ on: 5, now: [], wait: '@developer' })) + t.txt(126, 536, 'One word of the developer', { on: 5, wait: '@word' }, { s: 'font-size:22px;font-weight:600;fill:#F2BD62' });
    s += k.card(744, 378, 440, 180, k.known('bookshop', 806, 450, 72) + text(860, 440, 'Bookshop', { s: 'font-size:28px;font-weight:650' }) + text(860, 478, 'Nobody can pay', { s: 'font-weight:650;fill:#8E3A26' }) + text(772, 532, 'A large problem', { c: 'k' }), { on: 6, now: ['6@large'], wait: '@large' }) + k.level(1104, 524, 'WARN', { on: 6, wait: '@small' }, 1);
    s += t.txt(640, 614, 'The level is a choice', { on: 6, wait: '@choice' }, { a: 'middle', s: 'font-size:28px;font-weight:650' });
    return { s: s, dy: 6 };
  };

  // the question of each search: a round number and the question, above the terminal
  var ask = function (n, s, o, x) { x = x || 96; var w = k.tw2(s, 28, 650); return part('<g class="own"><circle cx="' + (x + 24) + '" cy="134" r="24" fill="' + k.twoTone(BLUE) + '"/><text x="' + (x + 24) + '" y="143.500" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#fff">?</text></g>' + text(x + 64, 144, s, { s: 'font-size:28px;font-weight:650' }), KP(o)); };
  k.askLine = ask;

  // step 7: find: the names, then the last three hours
  S[7] = function () {
    k.dir = '~'; k.shell = 'bash';
    var s = '', X = 96, W = 668, a = X + 12, w = W - 24, y = function (i) { return 252 + i * 40; }, R = 794, RW = 390, sp = function (c, q) { return '<tspan fill="' + c + '">' + q + '</tspan>'; };
    s += t.who('Max', 138, 164, .8, { on: 1, now: [], wait: 0 }, {}, 0) + ask(1, 'Which file?', { on: 1, wait: '@which' }, 206);
    s += t.term(X, 180, W, 262, 'Terminal', { on: 0, now: [] }) + part(k.promptOnly(a, y(0), 1), KP({ on: 0, off: '3@find', now: [] })) + part(k.promptOnly(a, y(0), 0), KP({ on: 3, now: [], wait: '@find' }));
    s += k.piece(a, y(0), 0, sp('#3FD36B', 'find') + ' /var/log', { on: 3, wait: '@find' }) + k.piece(a, y(0), 14, sp('#3CCFE0', '-name') + ' ' + sp('#E9CF5E', "'*.log'"), { on: 4, wait: '@names' }) + k.piece(a, y(0), 28, sp('#3CCFE0', '-mmin') + ' ' + sp('#3CCFE0', '-180'), { on: 5, wait: '@change' });
    s += t.cmd(a, y(1), w, '/var/log/bookshop/payments.log', { on: 6, now: ['6@payments'], wait: '@two' }) + t.cmd(a, y(2), w, '/var/log/bookshop/shop.log', { on: 6, now: ['6@shop'], wait: '@two+200' });
    s += t.cmd(a, y(3), w, '$ cd /var/log/bookshop', { on: 7, now: ['7@cd'], wait: '@cd' }); k.dir = 'bookshop'; s += k.prompt(a, y(4), { on: 7, now: ['7@folder'], wait: '@folder' }); k.dir = '~';
    // the folder with its five logs
    s += k.folder(R, 112, RW, 412, 'bookshop', { on: 2, now: [], wait: '@logs' });
    [['payments.log', 1, 'now'], ['shop.log', 1, 'now'], ['mail.log', 0, 'old'], ['stock.log', 0, 'old'], ['old/payments-1126.log', 0, 'old']].forEach(function (q, i) { var fy = 170 + i * 69;
      s += k.file(R + 18, fy, q[0], { on: 2, off: q[1] ? 99 : '5@three', now: q[1] ? ['4@names', '6@' + (i ? 'shop' : 'payments')] : ['4@names'], wait: L(2, '@many', 0) + i * 130 }, { w: RW - 36, icon: 'log' }).s;
      if (!q[1]) s += part('<rect class="own" x="' + (R + 18) + '" y="' + fy + '" width="' + (RW - 36) + '" height="52" rx="11" fill="#EEF1F6" stroke="#CBD5E4" stroke-width="1.400"/>' + k.known('log', R + 48, fy + 26, 34, { c: '#A9B5CD' }) + k.mono4(R + 74, fy + 33, q[0], 20, '#8794AE'), KP({ on: 5, now: [], wait: '@three' })); });
    s += t.txt(R + RW - 40, 203, 'Fits', { on: 6, wait: '@two' }, { a: 'end', s: 'font-weight:650;fill:#2F7D55' }) + t.txt(R + RW - 40, 272, 'Fits', { on: 6, wait: '@two+200' }, { a: 'end', s: 'font-weight:650;fill:#2F7D55' });
    // what the two options say
    s += k.card(X, 462, 326, 168, k.mono4(X + 24, 512, '*.log', 30, '#1F4FA8') + text(X + 24, 562, 'The star stands for', { c: 'k' }) + text(X + 24, 596, 'all other letters', { c: 'k' }), { on: 4, now: ['4@star'], wait: '@star' });
    s += k.card(X + 342, 462, 326, 168, k.mono4(X + 366, 512, '-mmin -180', 30, '#1F4FA8') + text(X + 366, 562, 'Changed in the last', { c: 'k' }) + text(X + 366, 596, '180 minutes', { c: 'k' }), { on: 5, now: ['5@minutes'], wait: '@last' });
    // three hours back
    s += k.card(R, 542, RW, 88, '<path class="own" d="M' + (R + 34) + ',596 H' + (R + RW - 34) + '" stroke="#CBD5E4" stroke-width="8" stroke-linecap="round"/><path class="own" d="M' + (R + 214) + ',596 H' + (R + RW - 34) + '" stroke="#3F8F5F" stroke-width="8" stroke-linecap="round"/><circle class="own" cx="' + (R + 214) + '" cy="596" r="10" fill="#3F8F5F"/><circle class="own" cx="' + (R + RW - 34) + '" cy="596" r="10" fill="#3F8F5F"/>' + text(R + 214, 574, '3 hours', { a: 'middle', s: 'font-size:22px;font-weight:650;fill:#2F7D55' }) + text(R + RW - 24, 574, 'Now', { a: 'end', s: 'font-size:22px;font-weight:650' }) + text(R + 34, 574, 'Older', { c: 'k', s: 'font-size:22px' }), { on: 5, now: [], wait: '@three' });
    return { s: s, dy: 4 };
  };

  // step 8: wc counts; a number and a pile of paper that grow; cat
  S[8] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 520, a = X + 12, w = W - 24, y = function (i) { return 252 + i * 40; }, R = 654, i, pile = '';
    s += t.who('Max', 138, 164, .8, { on: 0, now: [] }, {}, 0) + ask(2, 'How large is it?', { on: 0, now: ['1@large'] }, 206);
    s += t.term(X, 180, W, 182, 'Terminal', { on: 0, now: [] }) + part(k.promptOnly(a, y(0), 1), KP({ on: 0, off: '2@wc', now: [] })) + t.cmd(a, y(0), w, '$ wc -l payments.log', { on: 2, now: ['2@wc', '2@l'], wait: '@wc' }) + t.cmd(a, y(1), w, '48000 payments.log', { on: 3, now: ['3@answer'], wait: '@answer' }) + k.prompt(a, y(2), { on: 3, wait: '@forty' });
    // the paper runs while the number grows
    s += k.logPaper('p8', R, 112, 240, 518, { on: 1, now: ['1@log'], wait: '@log' }, { gap: 17 });
    s += part('<g class="own"><rect x="' + (R - 10) + '" y="190" width="260" height="150" rx="12" fill="' + BLUE + '" fill-opacity=".12" stroke="' + BLUE + '" stroke-width="5"/></g>', KP({ on: 6, now: [], wait: '@part' })) + t.tag('One part', R + 120, 372, { on: 6, wait: '@part', now: ['6@time'] });
    s += k.card(X, 386, W, 112, text(X + W - 28, 458, 'lines', { a: 'end', s: 'font-size:28px;font-weight:600' }), { on: 3, now: ['3@forty'], wait: '@forty' }) + k.count('c8', X + 374, 465, 48000, 76, { on: 3, now: [], wait: '@forty' });
    // 800 pages
    for (i = 0; i < 26; i++) pile += '<rect x="' + (932 + (i * 5) % 7) + '" y="' + (606 - i * 14) + '" width="236" height="13" rx="4" fill="' + (i % 2 ? '#fff' : '#E9EFF8') + '" stroke="#A9B9D6" stroke-width="1.300"/>';
    s += part(Array.from({ length: 13 }, function (_, j) { return '<g id="b8' + j + '" class="own">' + pile.split('/>').slice(j * 2, j * 2 + 2).join('/>') + '/></g>'; }).join(''), KP({ on: 4, now: [], wait: '@sixty' })) + part('<g class="own"><rect x="952" y="138" width="204" height="106" rx="16" fill="#fff" stroke="#A9B9D6" stroke-width="1.600"/></g>' + text(1054, 192, '800', { a: 'middle', s: 'font-size:50px;font-weight:700' }) + text(1054, 228, 'pages', { a: 'middle', c: 'k' }), KP({ on: 4, now: [], wait: '@eight' }));
    // cat: the lines fly past
    s += t.term(X, 520, W, 110, 'cat payments.log', { on: 5, now: ['5@cat'], wait: '@cat' }) + part('<defs><clipPath id="x8c"><rect x="' + X + '" y="562" width="' + W + '" height="60"/></clipPath></defs><g clip-path="url(#x8c)" class="own"><g id="x8">' + Array.from({ length: 90 }, function (_, j) { return '<path d="M' + (X + 24) + ',' + (572 + j * 13) + ' h92 m12,0 h44 m12,0 h' + [180, 210, 160, 196][j % 4] + '" stroke="#8E98A8" stroke-width="4" stroke-linecap="round"/>'; }).join('') + '</g></g>', KP({ on: 5, now: [], wait: '@cat' })) + t.tag('Too fast to read', X + 366, 592, { on: 5, wait: '@fly' });
    return { s: s, dy: 4, go: k.each(6, function (n, mv) {
      if (n === 3 && mv) { var u = L(3, '@forty', 0); k.countGo('c8', mv, u, 1000); k.logRun('p8', mv, [[u, 0], [u + 1300, 8]]); } else { k.countGo('c8', false); k.logRun('p8', false); }
      var j, v = L(4, n === 4 ? '@sixty' : 0, 0); for (j = 0; j < 13; j++) if (n === 4 && mv) k.fly('b8' + j, mv, [[0, [0, -30], 0], [v + j * 150, [0, -30], 0], [v + j * 150 + 240, [0, 0], 1]]); else k.fly('b8' + j, false, [[0, [0, 0], 1]]);
      if (n === 5 && mv) { var q = L(5, '@cat', 0); k.fly('x8', mv, [[0, [0, 0], 1], [q + 200, [0, 0], 1], [L(5, '@past', 0) + 300, [0, -1040], 1]]); } else k.fly('x8', false, [[0, [0, n > 4 ? -1040 : 0], 1]]); }) };
  };

  // step 9: less, one screen at a time
  S[9] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 1088, a = X + 12, w = W - 24, y = function (i) { return 180 + i * 34; }, N = 7, bar = function (q, o) { return part('<g class="own"><rect x="' + (a + 8) + '" y="' + (y(N) - 15) + '" width="' + (q.length * 12 + 16) + '" height="30" rx="4" fill="#E9EBEE"/><text class="mono" x="' + (a + 16) + '" y="' + (y(N) + 7) + '" style="font-size:20px;fill:#15171A">' + q + '</text></g>', KP(Object.assign({ now: [] }, o))); };
    var P1 = ['06:00:00 INFO payments health check ok', '06:00:00 INFO payments disk 42 percent used', '06:00:00 INFO payments queue: 0 waiting, 1300 done', '06:00:04 INFO payments health check ok', '06:00:08 INFO payments health check ok', '06:00:08 INFO payments order=1012 received: 60.95 EUR', '06:00:09 INFO payments order=1012 sent to the bank'], P2 = ['06:00:10 INFO payments order=1012 bank says yes in 569 ms', '06:00:10 INFO payments order=1012 paid: 60.95 EUR', '06:00:10 INFO payments queue: 0 waiting, 1301 done', '06:00:12 INFO payments health check ok', '06:00:12 INFO payments order=1012 receipt sent', '06:00:16 INFO payments health check ok', '06:00:20 INFO payments health check ok'], P3 = ['00:11:48 INFO payments health check ok', '00:11:50 INFO payments queue: 0 waiting, 5797 done', '00:11:52 INFO payments health check ok', '00:11:56 INFO payments health check ok', '00:12:00 INFO payments health check ok', '00:12:00 INFO payments disk 40 percent used', '00:12:00 INFO payments queue: 0 waiting, 5797 done'];
    s += t.term(X, 112, W, 336, 'Terminal', { on: 0, now: [] }) + t.cmd(a, y(0), w, '$ less payments.log', { on: 0, off: '1@shows', now: ['1@less'] });
    [[P1, D, { on: 1, off: '3@goes', wait: '@shows' }], [P2, D, { on: 3, off: '4@goes', wait: '@goes' }], [P3, '2026-11-28 ', { on: 4, off: '5@back', wait: '@goes' }]].forEach(function (q, j) { q[0].forEach(function (l, i) { s += k.logOut(a, y(i), w, q[1] + l, Object.assign({}, q[2], { now: j === 0 && i === 0 ? ['2@first'] : j === 2 && i === 6 ? ['4@last'] : [] })); }); });
    s += bar('payments.log', { on: 1, off: '3@goes', wait: '@shows' }) + bar(':', { on: 3, off: '4@goes', wait: '@goes' }) + bar('(END)', { on: 4, off: '5@back', wait: '@goes' });
    s += t.cmd(a, y(0), w, '$ less payments.log', { on: 5, now: [], wait: '@back' }) + k.prompt(a, y(1), { on: 5, wait: '@back' });
    // the keys
    [['Space', 'One screen down', 3, '@space', 132], ['G', 'To the end', 4, '@g', 64], ['q', 'Back to the prompt', 5, '@q', 64]].forEach(function (q, i) { var x = 96 + i * 370, kw = q[4];
      s += k.card(x, 476, 348, 150, '<g class="own"><rect x="' + (x + 24) + '" y="500" width="' + kw + '" height="58" rx="12" fill="#C3CDDD"/><rect x="' + (x + 24) + '" y="496" width="' + kw + '" height="56" rx="12" fill="#fff" stroke="#8794AE" stroke-width="1.800"/><text x="' + (x + 24 + kw / 2) + '" y="533" text-anchor="middle" style="font-size:27px;font-weight:650;fill:#1F2A44">' + q[0] + '</text></g>' + text(x + 24, 600, q[1], B), { on: q[2], off: 6, now: [q[2] + q[3]], wait: q[3] }); });
    s += k.duoI('log', 96, 494, 548, 'less', 'Shows a file, and changes nothing in it', { on: 1, off: 3, now: ['1@less', '1@nothing'], wait: '@less' }, {}, { on: 1, off: 3, wait: '@screen' });
    // the form of a line
    var A = k.anatomy(98, 512, [['2026-11-27 22:00:01', 'time', { on: 6, wait: '@knows' }, '#46536C', { on: 6, wait: '@form' }], ['INFO', 'level', { on: 6, wait: '@knows' }, GREY, { on: 6, wait: '@form+150' }], ['payments', 'service', { on: 6, wait: '@knows' }, PUR, { on: 6, wait: '@form+300' }], ['order=5508 paid: 19.95 EUR', 'text', { on: 6, wait: '@knows' }, BLUE, { on: 6, wait: '@form+450' }]], { z: 26, gap: 12 }); s += A.s;
    return { s: s, dy: 4 };
  };

  // step 10: grep: a frame that goes over the lines
  S[10] = function () {
    k.dir = 'bookshop'; k.shell = 'bash';
    var s = '', X = 96, W = 560, R = 708, RW = 476, ROWS = [['22:00:00 order=5508 sent to the bank', 0], ['22:00:01 order=5508 paid: 19.95 EUR', 1], ['22:00:04 health check ok', 0], ['06:00:10 order=1012 paid: 60.95 EUR', 1], ['06:00:30 disk 42 percent used', 0], ['06:00:31 order=1013 receipt sent', 0]];
    ROWS = [['06:00:10 order=1012 paid: 60.95 EUR', 1], ['06:00:12 health check ok', 0], ['06:00:12 order=1012 receipt sent', 0], ['06:00:28 order=1013 sent to the bank', 0], ['06:00:29 order=1013 paid: 24.00 EUR', 1], ['06:00:30 disk 42 percent used', 0]];
    s += t.paper(X, 112, W, 350, 'payments.log', '#8DA3C4', { on: 0, now: [] });
    s += t.term(R, 112, RW, 350, 'Your screen', { on: 0, now: ['2@prints'] });
    s += k.sieve('v10', X, 184, W, ROWS, { on: 0, to: [R + 8, 176], tag: "'paid'", frame: { on: 1, wait: '@tool' } });
    s += t.txt(R + RW / 2, 400, 'Four lines stay away', { on: 3, wait: '@stay' }, { a: 'middle', s: 'font-size:22px;font-weight:600;fill:#B9C4D6' });
    s += k.duoI('find', X, 494, 372, 'grep', 'The tool for the search', { on: 1, off: 4, now: ['1@grep'], wait: '@grep' });
    var A = k.anatomy(X + 4, 524, [['grep', 'tool', { on: 4, now: ['5@tool', '6@grep'], wait: 0 }, '#46536C', { on: 5, wait: '@tool' }], ["'paid'", 'pattern', { on: 4, now: ['4@pattern', '5@pattern', '6@pattern'], wait: 0 }, BLUE, { on: 4, wait: '@pattern' }], ['payments.log', 'file', { on: 4, now: ['5@file'], wait: 0 }, PUR, { on: 5, wait: '@file' }]], { z: 32, gap: 18 }); s += A.s;
    s += k.card(A.x[2] + A.w[2] + 34, 486, 1184 - A.x[2] - A.w[2] - 34, 136, '<g class="own" transform="translate(' + (A.x[2] + A.w[2] + 110) + ' 554)"><circle r="50" fill="' + k.twoTone('#3A4F7E') + '"/><circle r="40" fill="' + k.twoTone('#5F74A0') + '"/><path d="M0,-8 V-32" stroke="#fff" stroke-width="8" stroke-linecap="round" transform="rotate(62)"/></g>' + text(A.x[2] + A.w[2] + 182, 544, 'grep = the detector', B) + text(A.x[2] + A.w[2] + 182, 580, 'The pattern = its setting', { c: 'k' }), { on: 6, now: ['6@beach'], wait: '@beach' });
    return { s: s, dy: 4, go: k.each(6, function (n, mv) { k.sieveGo('v10', mv && n === 2, n < 2 ? 'before' : n === 2 && mv ? { at: L(2, '@line', 0), ms: 3000 } : 'after'); }) };
  };
})();
