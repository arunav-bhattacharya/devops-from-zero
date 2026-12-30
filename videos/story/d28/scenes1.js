/* Steps 2 and 3: the build stops at line 2, and the two laptops with the same file. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, G = k.gradle, GOOD = '#3F8F5F';

  S[2] = function () {
    k.dir = 'cloudbird';
    var s = '', X = 96, W = 700, y = function (i) { return 278 + i * 35; }, RX = 820, RW = 364;
    s += t.who('Leo', 140, 188, .92, { on: 0, now: ['1@leo'] }, {}, 0) + k.duo(204, 104, 316, 'Leo, a developer', 'He helps for one day', { on: 0, now: ['1@developer'] }, C.BLUE[1]);
    s += k.duoI('cloudbird', 542, 104, 392, 'Cloudbird', 'The app of a small airline', { on: 1, now: ['1@cloudbird', '2@cloudbird'], wait: '@cloudbird' }, {}, { on: 2, wait: '@booking' });
    s += k.duoI('java', 956, 104, 228, 'Java', 'Its code', { on: 2, now: ['2@java'], wait: '@code' });
    s += t.term(X, 216, W, 222, 'Terminal', { on: 3, now: [], wait: 0 }) + t.typ('c2a', X + 12, y(0), W - 24, '$ gradle build', { on: 3, now: ['3@gradle'], wait: 0 }, k.when(3, '@types', 0), 46);
    s += G.out(X + 12, y(1), W - 24, [[G.FAIL[0], { on: 4, now: ['4@line'], wait: '@says' }, 1], [G.FAIL[1], { on: 5, now: ['5@property'], wait: '@says' }, 1], [G.FAIL[2], { on: 4, now: ['4@fails'], wait: '@fails' }, 1]], 35);
    s += k.duo(RX, 216, RW, 'Where?', 'build.gradle, line 2', { on: 4, now: ['4@where'], wait: '@where' }, '#C07F6E', {}, { on: 4, wait: '@line' }) + k.duo(RX, 344, RW, 'What?', 'A property it does not know', { on: 5, now: ['5@what'], wait: '@what' }, '#C07F6E', {}, { on: 5, wait: '@property' });
    s += G.script(X, 468, 500, 'old', { on: 6, now: ['6@file'], wait: '@opens' }, { lines: [1, 2], now: { 2: ['6@line', '7@line'] }, H: 38 });
    s += k.duoI('java', 624, 480, 560, 'Java 21', 'The version that the app needs', { on: 6, now: ['6@java'], wait: '@java' }) + t.tag('Nobody touched this line. Why does it fail now?', 904, 610, { on: 7, now: ['7@why'], wait: '@touched' });
    return k.typed({ s: s, dy: 0 }, 7);
  };

  S[3] = function () {
    k.dir = 'cloudbird';
    var s = '', X = [130, 676], W = 474, who = ['Leo', 'Nina'], V = ['Gradle 9.8.2', G.RUN.version], at = ['@nine', '@fourteen'];
    [0, 1].forEach(function (i) { var x = X[i];
      s += G.laptop(x, 116, W, 160, 'Terminal of ' + who[i], { on: 0, now: [i ? '1@nina' : '1@leo', '2@laptops'] });
      s += t.cmd(x + 12, 184, W - 24, '$ gradle --version', { on: 2, now: ['2@ask'], wait: '@ask' }) + part('<rect class="hl hterm" x="' + (x + 12) + '" y="206" width="' + (W - 24) + '" height="46" rx="6"/><text class="mono term" x="' + (x + 24) + '" y="238" style="font-size:28px;font-weight:700">' + V[i] + '</text>', { cls: 'code dark', on: 3, wait: i ? '@nina' : '@leo', now: ['3@' + (i ? 'eight' : 'nine')] });
      s += t.who(who[i], x + 428, 262, .62, { on: 1, now: [i ? '1@nina' : '1@leo'], wait: i ? '@nina' : 0 }, {}, 0);
      s += G.script(x, 330, W, 'old', { on: 4, now: ['4@file'], wait: '@build' }, { lines: [1, 2], now: { 2: ['5@line'] }, H: 34 });
    });
    s += t.cmd(X[1] + 12, 184, W - 24, k.idle(), { on: 0, off: '1@green', now: [] }) + [0, 1].map(function (i) { return t.cmd(X[i] + 12, 184, W - 24, k.idle(), { on: 2, off: '2@ask', now: [], wait: 0 }); }).join('');
    s += G.out(X[0] + 12, 184, W - 24, [['BUILD FAILED in 1s', { on: 0, off: 2 }]]) + G.out(X[1] + 12, 184, W - 24, [['BUILD SUCCESSFUL in 1s', { on: 1, off: 2, now: ['1@green'], wait: '@green' }]]);
    s += part('<g class="own"><circle cx="640" cy="395" r="27" fill="#3F74C4"/><path d="M629,389 h22 M629,401 h22" stroke="#fff" stroke-width="4.600" stroke-linecap="round"/></g>', KP({ on: 4, now: [], wait: '@same' }));
    var v = function (i, a, b, ok, o, o2) { return k.duo(X[i], 484, W, a, b, o, ok ? '#7FA487' : '#C07F6E', {}, o2) + (ok ? t.ok : t.no)(X[i] + W - 32, 512, Object.assign({}, o, { now: [] })); };
    s += v(1, 'Gradle 8 accepts line 2', 'The build is green', 1, { on: 5, now: ['5@accepts'], wait: '@accepts' }) + v(0, 'Gradle 9 removed this form', 'The build fails', 0, { on: 5, now: ['5@removed'], wait: '@nine' }, { on: 5, wait: '@removed' });
    s += t.tag('The file: good', 330, 616, { on: 6, off: 7, now: [], wait: '@file' }) + t.tag('The laptop: good', 570, 616, { on: 6, off: 7, now: [], wait: '@laptop' }) + t.tag('The pair: wrong', 820, 616, { on: 6, off: 7, now: ['6@pair'], wait: '@pair' });
    s += part('<rect class="hl" x="124" y="594" width="1032" height="62" rx="16"/><rect class="sheet" x="130" y="600" width="1020" height="50" rx="11"/>' + k.known('document', 162, 625, 34) + text(192, 633.5, 'README', B) + '<path d="M300,610 V640" stroke="#C6D1E4" stroke-width="1.6"/>' + text(322, 633.5, 'Install Gradle', B), KP({ on: 7, now: ['7@guide'], wait: 0 }));
    s += part('<g class="own"><rect x="500" y="606" width="216" height="38" rx="9" fill="#F8E9E4" stroke="#B4553F" stroke-width="2" stroke-dasharray="8 6"/></g>' + text(608, 633, 'Which version?', { a: 'middle', s: 'font-size:22px;font-weight:600;fill:#8E3A26' }), KP({ on: 7, now: [], wait: '@no' })) + t.txt(740, 633.5, 'Each new person gets a different one', { on: 7, wait: '@each' }, { s: 'font-size:22px' });
    return { s: s, dy: -5 };
  };
})();
