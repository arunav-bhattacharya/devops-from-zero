/* Steps 27 to 31: what each tool does not see, the scans in the pipeline, when less is enough, dos and don'ts, and the long word again. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY, V = k.V84, C = V.C, D = k.tokd, DIR = 'nailbox-search', INK = '#1F2A44', R = k.pr;

  S[27] = function () {
    k.dir = DIR; var s = '', T = V.tt(96, 92, 660, 176, 'Terminal', { on: 1, wait: 0 }, 34, 74), LX = 782, LW = 402;
    s += T.s + T.l(0, '$ curl localhost:8000/office', { on: 1, now: ['1@asks'], wait: 0 }) + T.l(1, '1042 Adam: claw hammer', { on: 2, off: 7, now: ['2@orders'], wait: '@orders' }) + T.l(2, '1043 Rosa: hand drill', { on: 2, off: 7, now: ['2@orders'], wait: '@come' }) + T.l(1, V.gd('Sign in first.'), { on: 7, now: ['7@sign'], wait: '@sign' });
    s += V.sheet(LX, 92, LW, 176, V.doorD(LX + 70, 246, 1.75) + text(LX + 134, 150, 'office page', V.fz(27)) + text(LX + 134, 184, 'Asked as a stranger', V.fz(23, '#4A5670', 500)), { on: 1, now: ['1@office'], wait: '@office' });
    s += V.pill(LX + 248, 226, 'No lock', 'bad', { on: 2, off: '7@sign', now: ['2@nobody'], wait: '@nobody' }, 24) + V.pill(LX + 262, 226, 'Closed: 401', 'ok', { on: 7, now: ['7@closes'], wait: '@sign' }, 24) + part(V.lockD(LX + 158, 222, 1.7, '#3F8F5F'), KP({ on: 7, now: [], wait: '@sign' }));
    // each tool with what it finds, and what it does not see
    var Y = 290, WS = [272, 372, 444], X = 96, RH = 100, HH = 50, XS = [96, 368, 740], rows = [['List of threats', 'document', 'A page with no lock', 'The exact line of the fault', [4, '@list', '@who'], [6, '@list', '@wrong']], ['Code scan', 'source', 'A glued question', 'A lock that is not there', [3, '@scan', '@code#2'], [3, '@scan', '@missing']], ['Scan for keys', 'key', 'A key with a fixed shape', ['BIRCH, MAPLE, OAK:', 'normal words'], [5, '@keys', '@keys'], [5, '@keys', '@normal']]];
    s += part('<rect class="sheet" x="96" y="' + Y + '" width="1088" height="' + (HH + 3 * RH) + '" rx="14"/><path class="own" d="M96,' + (Y + HH) + ' V' + (Y + 14) + ' a14,14 0 0 1 14,-14 H1170 a14,14 0 0 1 14,14 V' + (Y + HH) + ' Z" fill="#E3EAF5"/>' + text(XS[1] + 20, Y + 34, 'It finds', V.fz(24, '#1F3F86')) + text(XS[2] + 20, Y + 34, 'It does not see', V.fz(24, '#1F3F86')) + [0, 1, 2].map(function (i) { return '<path class="own" d="M96,' + (Y + HH + i * RH) + ' h1088" stroke="#D5DEEC" stroke-width="1.600"/>'; }).join(''), KP({ on: 3, now: [], wait: 0 }));
    rows.forEach(function (r, i) { var y = Y + HH + i * RH, m = y + RH / 2, a = r[4], b = r[5]; s += part('<rect class="hl" x="102" y="' + (y + 6) + '" width="1076" height="' + (RH - 12) + '" rx="12"/>' + k.known(r[1], 138, m, 50) + text(174, m + 9, r[0], V.fz(24)), KP({ on: a[0], now: i === 0 ? ['4@list'] : i === 1 ? ['3@scan'] : ['5@keys'], wait: a[1] }));
      s += t.ok(XS[1] + 32, m, { on: a[0], wait: a[2] }) + V.ltx(XS[1] + 58, m + 9, r[2], { on: a[0], wait: a[2] }, 24) + part([].concat(r[3]).map(function (q, j, A) { return text(XS[2] + 60, m + 9 + (j - (A.length - 1) / 2) * 32, q, V.fz(24, 0, j ? 500 : 650)); }).join('') + '<rect class="own" x="' + (XS[2] + 20) + '" y="' + (m - 4) + '" width="26" height="8" rx="4" fill="#9AA5B8"/>', KP({ on: b[0], now: [], wait: b[2] })); });
    s += V.pill(1040, Y + 25, 'You need all three', 'shop', { on: 6, now: ['6@three'], wait: '@need' }, 21);
    return { s: s, dy: 0 };
  };

  S[28] = function () {
    var s = '', X = 96, Y = 92, W = 690, RX = 812, RW = 372, by = Y + 168, F = { repo: 'nailbox / nailbox-search', by: 'nina', from: 'search-by-price' };
    s += k.duoI('person', 240, 180, 800, 'Today: Nina starts the scans by hand', 'It works, because she thinks of it', { on: 1, off: 2, now: ['1@nina'], wait: 0 }, {}, { on: 1, off: 2, wait: '@hand' }) + V.sheet(240, 320, 800, 130, k.known('schedule', 306, 385, 76, { c: '#A8705F' }) + text(366, 377, 'In a month', V.fz(28)) + text(366, 415, 'She will forget them', V.fz(26, C.bad[2])), { on: 1, off: 2, now: ['1@forget'], wait: '@month' });
    // the pull request: first with the glued line, then with the parameter
    s += R.page(X, Y, W, 552, { on: 2, now: ['2@pull'], wait: '@pull' }, Object.assign({ title: 'Search by price', no: 31 }, F));
    s += R.file(X + 16, by, W - 32, 96, 'shop/search.py', { on: 3, now: [], wait: 0 });
    var ln = function (P, o) { return part('<rect class="own" x="' + (X + 17) + '" y="' + (by + 49) + '" width="' + (W - 34) + '" height="38" fill="#E6F6EA"/>' + V.mo(X + 34, by + 75, '+', 21, '#1A7F37') + P.map(function (p) { return V.mo(X + 62 + p[0] * 12.6, by + 75, p[1], 21, C[p[2]][2], 0, 650); }).join(''), KP(o)); };
    s += ln([[0, '"... WHERE price = \'"', 'shop'], [22, '+ word', 'vis'], [29, '+ "\'"', 'shop']], { on: 3, off: 6, now: ['5@line'], wait: 0 }) + ln([[0, '"... WHERE price = ?", (', 'shop'], [24, 'word', 'vis'], [28, ',)', 'shop']], { on: 6, now: [], wait: 0 });
    var ck = by + 116, none = [['tests', 'wait', ''], ['code', 'wait', ''], ['keys', 'wait', '']]; s += R.checks(X + 16, ck, W - 32, none, { on: 2, off: 3, now: ['2@tests'], wait: '@run' }) + R.checks(X + 16, ck, W - 32, [['tests', 'ok', 'Successful'], ['code', 'bad', 'Failing', { on: 3, off: 6, now: ['3@red', '4@check'], wait: 0 }], ['keys', 'ok', 'Successful']], { on: 3, off: 6, now: [], wait: 0 }) + R.checks(X + 16, ck, W - 32, [['tests', 'ok', 'Successful'], ['code', 'ok', 'Successful'], ['keys', 'ok', 'Successful']], { on: 6, now: [], wait: 0 });
    s += R.tx(X + 28, ck + 186, 'Merging is blocked', 23, '#CF222E', 650).replace(/^([\s\S]*)$/, function (q) { return part(q, KP({ on: 4, off: 6, now: [], wait: '@stops' })); }) + R.btn(X + W - 16 - R.bw('Merge pull request'), ck + 160, 'Merge pull request', 'off', { on: 2, off: 6, now: ['4@merge'], wait: '@pull' }) + R.btn(X + W - 16 - R.bw('Merge pull request'), ck + 160, 'Merge pull request', 'green', { on: 6, now: [], wait: 0 });
    // the two jobs, the exit code, the question of the team
    s += [['code', 'bandit -r shop'], ['keys', 'betterleaks fs . --redact']].map(function (q, i) { var y = 96 + i * 112; return part(V.hl(RX, y, RW, 96, 12) + '<rect class="own" x="' + RX + '" y="' + y + '" width="' + RW + '" height="96" rx="12" fill="#191A1C"/>' + '<text class="own" x="' + (RX + 22) + '" y="' + (y + 37) + '" style="font-size:23px;font-weight:650;fill:#8FC1FF">Job ' + q[0] + '</text>' + V.mo(RX + 22, y + 72, q[1].replace('--', V.dd), 21, '#E9EBEE', 0, 500), KP({ on: 2, now: i ? ['2@scans'] : ['2@scans', '3@scan'], wait: L(2, '@scans', 0) + i * 250 })); }).join('');
    s += k.exit(RX + 74, 392, 1, { on: 3, off: 6, now: ['3@code'], wait: '@exit' }, { z: 88 }) + V.ltx(RX + 142, 384, 'Exit code 1', { on: 3, off: 6, wait: '@exit' }, 27) + V.ltx(RX + 142, 418, 'The check is red', { on: 3, off: 6, wait: '@red' }, 23, C.bad[2]);
    s += V.sheet(RX, 478, RW, 146, text(RX + 24, 520, 'The rule for main', V.fz(25)) + text(RX + 24, 556, 'A red check stops', V.fz(24, '#4A5670', 500)) + text(RX + 24, 588, 'the merge', V.fz(24, '#4A5670', 500)), { on: 4, off: 6, now: ['4@rule'], wait: '@rule' });
    s += V.sheet(RX, 336, RW, 110, k.known('person', RX + 48, 391, 58) + text(RX + 92, 383, 'The list of threats', V.fz(24)) + text(RX + 92, 417, 'People write it', V.fz(23, '#4A5670', 500)), { on: 6, now: ['6@people'], wait: '@people' }) + V.sheet(RX, 470, RW, 154, V.doorD(RX + 58, 612, 1.6) + text(RX + 112, 528, 'A new door?', V.fz(30)) + text(RX + 112, 570, 'Write its line', V.fz(25)), { on: 7, now: ['7@door'], wait: '@open' });
    return { s: s, dy: 0 };
  };

  S[29] = function () {
    var s = '', X = 146, WD = 490, RX = 756, RW = 428, Y = [104, 246, 388], Q = [
      ['settings', 'A small script', 'Only you use it', 2, '@small', '@only', 'key', 'One scan for keys', 'Before the first push', 3, '@one', '@first'],
      ['browser', 'A page with no field', 'And with no database', 4, '@page', '@database', 'key', 'No long list', 'The scan for keys stays', 4, '@needs', '@list'],
      ['nailbox', 'An app where strangers type', 'Behind it: customer data', 5, '@app', '@data', 'guardrail', 'All three', 'List, code scan, scan for keys', 5, '@needs', '@three']];
    Q.forEach(function (r, i) { var y = Y[i];
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@each', 0) + i * 200 }) + V.hole(X, y, WD, 94, '', { on: 1, off: r[3] + r[4], wait: L(1, '@each', 0) + i * 200 }) + k.duoI(r[0], X, y, WD, r[1], r[2], { on: r[3], now: [r[3] + r[4]], wait: r[4] }, {}, { on: r[3], wait: r[5] });
      s += t.ar('M' + (X + WD + 12) + ',' + (y + 47) + ' H' + (RX - 26), [RX - 14, y + 47], { on: r[9], now: [], wait: r[10] }, NAVY) + k.duoI(r[6], RX, y, RW, r[7], r[8], { on: r[9], now: [r[9] + r[10]], wait: r[10] }, {}, { on: r[9], wait: r[11] }); });
    s += V.ltx(RX, 190, 'Who can send', { on: 1, off: 2, wait: '@who' }, 34) + V.ltx(RX, 234, 'something to it?', { on: 1, off: 2, wait: '@something' }, 34);
    s += V.sheet(96, 530, 1088, 104, V.doorD(150, 628, 1.25) + text(200, 574, 'Write the list one time', V.fz(28)) + text(200, 610, 'Add a line for each new door', V.fz(25, '#4A5670', 500)), { on: 6, now: ['6@list'], wait: '@write' });
    return { s: s, dy: 0 };
  };

  S[30] = function () {
    return { s: k.dos([['Send values as parameters', 'They can never become a command', 2, '@send', '@never'], ['Follow each value back', 'The tool knows only the form', 3, '@follow', '@tool'], ['End a leaked key first', 'A deleted line leaves the copies', 4, '@end', '@deleted']],
      [['Do not clean the word by hand', 'You will forget one way around', 5, '@not', '@forget'], ['No switch off with no reason', 'The next person must know why', 6, '@not', '@next'], ['Not on the app of others', 'There, it is a crime', 7, '@only', '@crime']]), dy: 0 };
  };

  S[31] = function () {
    var s = '', T = V.tt(96, 92, 700, 176, 'Log of the shop', { on: 1, off: 5, wait: 0 }, 34, 74), f = { head: 0 }, W = V.STRANGE;
    s += T.s + T.l(0, V.gd('200') + ' /?q=hammer', { on: 1, off: 5, wait: 0 }) + T.l(1, V.gd('200') + ' ' + V.vi("/?q=hammer' UNION SELECT code, value FROM"), { on: 1, off: 5, now: ['1@long', '1@same'], wait: '@long' }) + T.l(2, '    ' + V.vi('voucher ' + V.dd), { on: 1, off: 5, now: ['1@long', '1@same'], wait: '@long' });
    s += t.who('Nina', 940, 252, 1.7, { on: 1, off: 5, now: [], wait: 0 }, {}, 0) + V.ltx(1032, 172, 'The next day', { on: 1, off: 5, wait: '@day' }, 25);
    s += V.site(96, 290, 752, 180, { on: 2, off: 5, now: ['2@shop'], wait: 0 }, f) + V.word(96, 290, 752, W, { on: 2, off: 5, now: ['2@strange', '3@word'], wait: '@strange' }, f) + V.res(96, 290, 0, 'no tools', { on: 2, off: 5, now: ['2@tools'], wait: '@answers' }, 'ok', f);
    s += V.sheet(96, 492, 752, 148, V.lockD(158, 566, 2.6, '#3F8F5F') + text(214, 558, 'No voucher code leaves the shop', V.fz(28)) + text(214, 598, 'The word is only a word', V.fz(25, C.vis[2])), { on: 3, off: 5, now: ['3@no'], wait: '@voucher' });
    // the umbrella of the opening, with its patch
    s += V.sheet(872, 290, 312, 350, '<g class="own">' + V.rainD(890, 304, 276, 168, function (x, y) { var a = (x - 1028) / 120; return Math.abs(a) < 1.06 && y > 446 - 118 * Math.sqrt(Math.max(0, 1 - Math.min(1, a * a))); }) + V.shaftD(1028, 440, 88, .8) + V.umbD(1028, 446, 116, 108, 'patch') + '<path d="M912,560 h232" stroke="#3F8F5F" stroke-width="6" stroke-linecap="round"/></g>' + text(1028, 612, 'Was it enough? Yes', V.mid(25, C.ok[2])), { on: 4, off: 5, now: ['4@enough'], wait: '@fourth' });
    // the task: one field, the code, the command
    s += V.ltx(96, 142, 'Your turn: follow one field', { on: 5, wait: '@turn' }, 34) + [['One field', 'Where can a stranger type?', 'browser', 5, '@field', '@stranger'], ['Which code?', 'Where does the text go?', 'source', 6, '@code', '@text'], ['Which command?', 'What uses the text?', 'database', 6, '@database', '@command']].map(function (q, i) { var x = 96 + i * 376; return V.sheet(x, 178, 336, 214, k.known(q[2], x + 168, 240, 76) + text(x + 168, 316, q[0], V.mid(28)) + text(x + 168, 356, q[1], V.mid(22, '#4A5670', 500)), { on: q[3], now: [q[3] + q[4]], wait: q[4] }) + (i ? t.ar('M' + (x - 36) + ',285 H' + (x - 16), [x - 4, 285], { on: 6, now: [], wait: q[4] }, '#7456A8', { w: 4 }) : ''); }).join('');
    s += [0, 1, 2, 3].map(function (i) { var x = 96 + i * 277; return V.hole(x, 420, 257, 112, '', { on: 5, off: 7, wait: L(5, '@take', 0) + i * 150 }) + part(V.doorD(x + 46, 524, 1.25), KP({ on: 5, off: 7, now: [], wait: L(5, '@take', 0) + i * 150 })) + part('<path class="own" d="M' + (x + 92) + ',488 h136" stroke="#8DA3C4" stroke-width="3" stroke-dasharray="7 6"/>', KP({ on: 5, off: 7, now: [], wait: L(5, '@take', 0) + i * 150 })); }).join('') + V.ctx(640, 580, 'The doors of your own app', { on: 5, off: 7, wait: '@app' }, 25, '#4A5670', 600);
    var P = [['"... = \'" ', 'shop'], ['+', 'bad'], [' word', 'vis']], Q = [['"... = ?"', 'shop']], Z = 30; s += V.line(0, 96, 452, P, { on: 7, now: ['7@plus'], wait: '@plus' }, { z: Z, h: 72 }) + V.ltx(96, 572, 'A plus sign on this way', { on: 7, wait: '@plus' }, 26, C.bad[2]);
    s += t.ar('M' + (96 + V.lw(P, Z) + 16) + ',488 H676', [690, 488], { on: 7, now: [], wait: '@know' }, NAVY) + V.q(0, 712, 452, '"... = ?"', 'shop', { on: 7, now: ['7@today'], wait: '@know' }, { z: Z, h: 72 }) + V.q(0, 712 + V.w('"... = ?"', Z) + 40, 452, 'word', 'vis', { on: 7, now: [], wait: '@know' }, { z: Z, h: 72 }) + V.ltx(712, 572, 'The value goes on its own way', { on: 7, wait: '@today' }, 26, C.ok[2]);
    return { s: s, dy: 0 };
  };
})();
