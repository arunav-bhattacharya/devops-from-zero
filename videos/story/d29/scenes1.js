/* Steps 2 and 3: the log names a function, and the one new line of this morning. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, C = k.COL, D = k.tokd, G = k.gradle, V = k.v29, mono = V.mono;

  S[2] = function () {
    k.dir = 'cloudbird';
    var s = '', X = 96, W = 752, y = function (i) { return 254 + i * 37; }, RX = 872, RW = 312;
    s += k.duoI('phone', X, 100, 338, 'Hanna', 'A customer', { on: 0, now: ['1@hanna'] }, {}, 0) + k.duoI('cloudbird', 454, 100, 394, 'Cloudbird', 'The app of a small airline', { on: 1, now: ['1@cloudbird'], wait: '@app' }, {}, { on: 1, wait: '@airline' });
    s += part('<rect class="own" x="' + (X + 238) + '" y="118" width="84" height="34" rx="9" fill="#F6D5CB"/>' + text(X + 280, 143, 'Error', { a: 'middle', s: 'font-size:21px;font-weight:650;fill:#8E3A26' }), KP({ on: 0, now: [] }));
    s += t.who('Emma', RX + 46, 180, .92, { on: 2, now: ['2@emma'], wait: '@emma' }, {}, 0) + k.duo(RX + 104, 100, RW - 104, 'Emma', 'A developer', { on: 2, now: ['2@developer'], wait: '@emma' }, C.BLUE[1]);
    s += V.sheet(X, 216, 1088, 416, '', { on: 1, off: 2, now: [], wait: 0 }) + t.phone(200, 232, 300, { on: 1, off: 2, now: [], wait: 0 }, { h: 392, name: 'Cloudbird' }).replace('>9:41<', '>15:20<') + part('<g class="own"><rect x="226" y="348" width="248" height="52" rx="26" fill="#2E5FB4"/></g><text class="own" x="350" y="382" text-anchor="middle" style="font-size:24px;font-weight:650;fill:#fff">Invoice</text><rect class="own" x="226" y="418" width="248" height="96" rx="12" fill="#FBEEEA" stroke="#CF8F7C" stroke-width="1.6"/>' + text(350, 460, 'Sorry, something', { a: 'middle', s: 'font-size:23px;font-weight:650;fill:#8E3A26' }) + text(350, 492, 'went wrong.', { a: 'middle', s: 'font-size:23px;font-weight:650;fill:#8E3A26' }), KP({ on: 1, off: 2, now: [], wait: 0 })) + k.duo(600, 290, 480, 'Hanna needs her invoice', 'Flight CB 204, 170 dollars', { on: 1, off: 2, now: ['1@customer'], wait: 0 }, C.BLUE[1]) + k.duo(600, 420, 480, 'She gets an error page', 'Your job: find the cause', { on: 1, off: 2, now: ['1@airline'], wait: '@app' }, '#C07F6E')
    + t.term(X, 216, W, 244, 'Terminal of Emma', { on: 2, now: [], wait: 0 }) + t.typ('c2', X + 12, y(0) + 30, W - 24, '$ ./gradlew :app:run', { on: 2, now: ['2@gradlew'], wait: 0 }, k.when(2, '@starts', 0), 46);
    s += G.out(X + 12, y(1) + 30, W - 24, [['Cloudbird listens on port 8080', { on: 2, wait: '@run', now: ['2@run'] }], ['GET /invoice 500', { on: 4, wait: 0, now: ['4@five'] }, 1], ["java.lang.NoSuchMethodError: '... PDDocument.load(byte[])'", { on: 5, wait: 0, now: ['5@method', '6@load'] }, 1], ['    at cloudbird.Invoice.make(Invoice.java:13)', { on: 6, wait: '@line', now: ['6@thirteen'] }, 1]], 37);
    s += V.site(RX, 216, RW, 244, 'localhost:8080/invoice', { on: 3, now: ['3@browser'], wait: '@browser' }) + part('<rect class="own" x="' + (RX + 20) + '" y="300" width="' + (RW - 40) + '" height="116" rx="12" fill="#FBEEEA" stroke="#CF8F7C" stroke-width="1.6"/>' + k.xmark(RX + 50, 336) + text(RX + 76, 344, 'Sorry, something', { s: 'font-weight:650;fill:#8E3A26' }) + text(RX + 76, 380, 'went wrong.', { s: 'font-weight:650;fill:#8E3A26' }), KP({ on: 3, now: ['3@error'], wait: '@gets' }));
    s += V.hole(X, 484, 1088, 148, '', { on: 4, off: '6@line', now: [], wait: '@itself' }) + t.txt(640, 548, '500: the app itself failed', { on: 4, off: 5, wait: '@itself' }, { a: 'middle', s: 'font-size:30px;font-weight:650' }) + t.txt(640, 586, 'The address and the network are good', { on: 4, off: 5, wait: '@failed' }, { a: 'middle', c: 'k' });
    s += t.txt(640, 548, 'No such method', { on: 5, off: '6@line', wait: 0 }, { a: 'middle', s: 'font-size:30px;font-weight:650;fill:#8E3A26' }) + t.txt(640, 586, 'A method is a function in Java', { on: 5, off: '6@line', wait: '@function' }, { a: 'middle', c: 'k' });
    s += t.ide(X, 484, 860, 148, 'Invoice.java', { on: 6, now: [], wait: '@line' }) + t.src(X + 10, 562, 840, 13, D.k('try') + ' (PDDocument page = PDDocument.' + D.f('load') + '(file.readAllBytes())) {', { on: 6, now: ['6@calls', '7@line'], wait: '@line' }, 'bad') + t.txt(X + 68, 608, 'Line 13 calls load', { on: 6, wait: '@calls' }, { s: 'fill:#C9D3E6;font-size:22px' });
    s += V.sheet(980, 484, 204, 148, text(1082, 532, 'Not changed', { a: 'middle', s: B.s }) + mono(1082, 572, 'load', 26, 'font-weight:700;fill:#1F4FA8', 'middle') + text(1082, 610, 'Where is it?', { a: 'middle', c: 'k' }), { on: 7, now: ['7@where'], wait: '@changed' });
    return k.typed({ s: s, dy: 0 }, 7);
  };

  S[3] = function () {
    k.dir = 'cloudbird';
    var s = '', X = 96, W = 1088, y = function (i) { return 174 + i * 40; }, R = function (i, a, o, kind) { return t.src(X + 14, y(i), W - 28, '', a, o, kind); };
    s += t.term(X, 104, W, 268, 'Terminal of Emma', { on: 0, now: [] }) + t.cmd(X + 12, y(0), W - 24, '$ git show HEAD -- app/build.gradle.kts', { on: 0, now: ['1@git', '1@file'] });
    var ln = function (i, a, o, c) { return part('<rect class="hl hterm" x="' + (X + 12) + '" y="' + (y(i) - 18) + '" width="' + (W - 24) + '" height="36" rx="6"/><text class="mono term" xml:space="preserve" x="' + (X + 24) + '" y="' + (y(i) + 7) + '"' + (c ? ' style="fill:' + c + '"' : '') + '>' + a + '</text>', Object.assign({ cls: 'code dark' }, o)); };
    s += ln(1, '    Print a label for each bag', { on: 1, wait: '@change', now: ['1@change'] }) + ln(2, ' dependencies {', { on: 2, wait: '@build', now: ['2@libraries'] }) + ln(3, '     implementation("org.apache.pdfbox:pdfbox:2.0.35")', { on: 2, wait: '@libraries', now: ['6@before'] });
    s += ln(4, '+    implementation("com.example:bag-labels:1.4.0")', { on: 3, wait: '@one', now: ['3@one', '5@line'] }, '#7FE0A2');
    s += t.who('Emma', 146, 484, 1.1, { on: 0, off: 4, now: ['1@emma'] }, {}, 0) + k.duo(220, 420, 470, 'Emma', 'What did the last change do?', { on: 0, off: 4, now: ['1@last'] }, C.BLUE[1]) + k.duoI('gradle', 714, 420, 470, 'The build file', 'It names the libraries of the app', { on: 2, off: 4, now: ['2@build'], wait: '@build' }, {}, { on: 2, off: 4, wait: '@tells' });
    s += t.txt(640, 584, 'One new line, this morning', { on: 3, off: 4, wait: '@one' }, { a: 'middle', s: 'font-size:28px;font-weight:650;fill:#1F6B40' });
    // the two pages of the app
    s += V.site(X, 400, 520, 232, 'localhost:8080/label', { on: 4, now: ['4@labels'], wait: 0 }) + V.label(X + 128, 478, 1.15, { on: 4, now: ['4@bag'], wait: '@each' }) + t.ok(X + 494, 424, { on: 4, wait: '@work' });
    s += V.site(664, 400, 520, 232, 'localhost:8080/invoice', { on: 5, now: ['5@invoices'], wait: '@invoices' }) + V.hole(704, 474, 440, 132, 'Not one word about PDF or invoices', { on: 5, off: '6@invoice', now: ['5@pdf'], wait: '@invoices' }, 0, ';font-size:23px') + V.hole(704, 474, 440, 132, '', { on: 6, now: [], wait: '@invoice' }) + t.txt(924, 530, 'Yesterday: good', { on: 6, wait: '@invoice' }, { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#2B6B49' }) + t.txt(924, 572, 'With the new line: an error', { on: 6, wait: '@invoice' }, { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#8E3A26' });
    return { s: s, dy: 0 };
  };
})();
