/* Steps 6 to 10: a dependency and its three names, the transitive dependency, the highest version, and the two reports.
   Steps 7 and 8 have the same picture: the app at the top, two ways down, and one library that both want in a different version. Step 9 shows the same tree as the output of Gradle. */
(function () {
  var k = KIT, S = k.S, V = k.v29, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, L = k.when, D = k.tokd, G = k.gradle, C = k.COL, NAVY = k.NAVY, mono = V.mono, GOOD = '#3F8F5F', BAD = '#B4553F', E = 'cubic-bezier(.45,0,.2,1)';
  var big = function (x, y, s, o, c, z) { return t.txt(x, y, s, o, { a: 'middle', s: 'font-size:' + (z || 28) + 'px;font-weight:650' + (c ? ';fill:' + c : '') }); };

  S[6] = function () {
    var s = '', N = [['org.apache.pdfbox', 'The group', 'Who makes it', '#46536C', '@group'], ['pdfbox', 'The name', 'Which library', '#3F74C4', '@own'], ['2.0.35', 'The version', 'Which edition', '#2F7F80', '@version']];
    // the job: an empty form, and the library that fills it
    s += k.duoI('cloudbird', 96, 104, 330, 'Cloudbird', 'It makes a PDF', { on: 1, now: ['1@app'], wait: 0 }, {}, { on: 1, wait: '@pdf' });
    s += k.duoI('package', 475, 104, 330, 'PDFBox', 'A library', { on: 2, now: ['2@library', '3@library'], wait: '@library' });
    s += V.pdf(854, 104, 330, { on: 1, off: 2, now: [], wait: '@pdf' }) + V.pdf(854, 104, 330, { on: 2, now: ['2@form', '2@fills'], wait: 0 }, { full: 1, fill: { wait: '@fills' } });
    s += t.ar('M432,151 H455', [469, 151], { on: 2, now: [], wait: '@uses' }, NAVY, { w: 3.4 }) + t.ar('M811,151 H834', [848, 151], { on: 2, now: [], wait: '@opens' }, NAVY, { w: 3.4 });
    s += V.hole(96, 226, 709, 88, 'Nobody writes this code again', { on: 1, off: 3, now: ['1@nobody'], wait: '@nobody' }) + V.sheet(96, 226, 709, 88, text(450, 280, 'A library that your app needs is a dependency', { a: 'middle', s: 'font-size:27px;font-weight:650' }), { on: 3, now: ['3@dependency'], wait: 0 });
    s += V.hole(96, 350, 1088, 282, 'How does your app name the library that it needs?', { on: 0, off: 4, now: [] });
    // the three names, large, with the marks between them
    var x = [96, 616, 906], w = [482, 252, 278];
    N.forEach(function (q, i) { s += part('<rect class="hl" x="' + (x[i] - 6) + '" y="344" width="' + (w[i] + 12) + '" height="90" rx="20"/><g class="own"><rect x="' + x[i] + '" y="350" width="' + w[i] + '" height="78" rx="14" fill="' + k.twoTone(q[3]) + '"/><text class="mono" x="' + (x[i] + w[i] / 2) + '" y="401" text-anchor="middle" style="font-size:36px;font-weight:650;fill:#fff">' + q[0] + '</text></g>', KP({ on: 4, wait: q[4], now: ['4' + q[4]].concat(i === 2 ? ['5@version'] : []) })) + big(x[i] + w[i] / 2, 466, q[1], { on: 4, wait: q[4] }, 0, 25) + t.txt(x[i] + w[i] / 2, 496, q[2], { on: 4, wait: q[4] + '+200' }, { a: 'middle', c: 'k' });
      if (i) s += part(mono(x[i] - 19, 402, ':', 40, 'font-weight:700', 'middle'), KP({ on: 4, wait: q[4], now: [] })); });
    // the line in the build file, then the jar from the internet
    s += t.ide(96, 520, 700, 112, 'app/build.gradle.kts', { on: 5, now: [], wait: 0 }) + t.src(106, 600, 680, 7, V.line(V.PDF, '2.0.35'), { on: 5, now: ['5@asks', '6@reads'], wait: '@asks' });
    s += k.duoI('cloud', 816, 520, 368, 'Maven Central', 'Public libraries', { on: 6, off: '6@jar', now: ['6@internet'], wait: '@library' }) + part('<g id="j6"><rect class="hl" x="810" y="514" width="380" height="106" rx="17"/><rect class="own" x="816" y="520" width="368" height="94" rx="12" fill="#F1E9DF" stroke="#A8896A" stroke-width="2"/>' + k.known('package', 860, 567, 56) + mono(900, 560, 'pdfbox-2.0.35.jar', 22, 'font-weight:700') + text(900, 592, 'From Maven Central', { c: 'k' }) + '</g>', KP({ on: 6, now: ['6@jar'], wait: '@jar' }));
    return { s: s, dy: 0 };
  };

  // ---- the big picture. o: when each part comes, 0 = from the start
  var A = V.APP, two = V.TWO, bag = V.BAG, three = V.THREE;
  var app = function (o) { return k.duoI('cloudbird', A[0], A[1], A[2], 'Cloudbird, your app', 'Its build file has two lines', o); };
  var ways = function (o1, o2, o3) { return t.ar('M' + (A[0] - 6) + ',147 H336 q-16,0 -16,16 V' + (two[1] - 18), [320, two[1] - 5], Object.assign({ now: [] }, o1), NAVY, { a: 90, w: 3.4 }) + t.ar('M' + (A[0] + A[2] + 6) + ',147 H944 q16,0 16,16 V' + (bag[1] - 18), [960, bag[1] - 5], Object.assign({ now: [] }, o2), NAVY, { a: 90, w: 3.4 }) + t.ar('M960,' + (bag[1] + 104) + ' V' + (three[1] - 18), [960, three[1] - 5], Object.assign({ now: [] }, o3), '#3F74C4', { a: 90, w: 5, k: 1.3 }); };
  var list = function (o, o2) { return part('<rect class="hl" x="' + (bag[0] + 14) + '" y="' + (bag[1] + 58) + '" width="' + (bag[2] - 28) + '" height="50" rx="12"/><rect class="own" x="' + (bag[0] + 20) + '" y="' + (bag[1] + 62) + '" width="' + (bag[2] - 40) + '" height="40" rx="8" fill="#EDF3FC" stroke="#8DB0E4" stroke-width="1.6"/>' + text(bag[0] + 36, bag[1] + 90, 'It needs:', { s: 'font-size:22px;font-weight:600' }), KP(o)) + t.txt(bag[0] + bag[2] - 38, bag[1] + 90, 'PDFBox 3.0.5', o2, { a: 'end', s: 'font-size:22px;font-weight:700;fill:#1F4FA8' }); };

  S[7] = function () {
    var s = app({ on: 0, now: [] }) + ways({ on: 0 }, { on: 0 }, { on: 4, wait: '@brings' });
    s += V.big(two[0], two[1], two[2], 'PDFBox', '2.0.35', { on: 0, now: ['1@pdfbox', '7@two'] }) + V.big(bag[0], bag[1], bag[2], 'bag-labels', '1.4.0', { on: 0, now: ['1@label', '3@label'] });
    s += list({ on: 2, wait: '@own', now: ['2@list', '4@list'] }, { on: 3, wait: '@pdfbox' });
    s += V.big(three[0], three[1], three[2], 'PDFBox', '3.0.5', { on: 4, now: ['4@three', '7@versions'], wait: '@three' }, 'hot');
    s += t.tag('Transitive', 1070, 366, { on: 5, now: ['5@transitive'], wait: '@transitive' });
    s += V.hole(130, 510, 1020, 116, 'What does the label library bring with it?', { on: 0, off: 2, now: ['1@uses'] }) + V.hole(130, 510, 1020, 116, 'Each library has a list of its own', { on: 2, off: 5, now: [], wait: 0 });
    s += V.sheet(130, 510, 1020, 116, text(640, 558, 'A transitive dependency', { a: 'middle', s: 'font-size:28px;font-weight:650' }), { on: 5, off: 6, now: ['5@dependency'], wait: 0 }) + t.txt(640, 596, 'It comes because a different library needs it', { on: 5, off: 6, wait: '@because' }, { a: 'middle', c: 'k' });
    s += t.ide(96, 490, 720, 146, 'app/build.gradle.kts', { on: 6, off: 7, now: [], wait: 0 }) + t.src(106, 566, 700, 7, V.line(V.PDF, '2.0.35'), { on: 6, off: 7, now: [], wait: 0 }) + t.src(106, 606, 700, 8, V.line(V.LAB, '1.4.0'), { on: 6, off: 7, now: [], wait: 0 });
    s += V.sheet(836, 490, 348, 146, text(860, 532, 'Search in this file', { c: 'k' }) + '<rect class="own" x="860" y="546" width="140" height="42" rx="9" fill="#EDF1F8"/>' + mono(876, 574, '3.0.5', 24, 'font-weight:700') + text(1022, 575, '0 results', { s: 'font-size:26px;font-weight:700' }) + text(860, 618, 'Nobody wrote it', { c: 'k', s: 'font-size:21px' }), { on: 6, off: 7, now: ['6@nobody'], wait: '@nobody' });
    s += part('<g class="own"><circle cx="640" cy="432" r="34" fill="#E9A23B" fill-opacity=".18"/><circle cx="640" cy="432" r="26" fill="#B98532"/></g><text class="own" x="640" y="443" text-anchor="middle" style="font-size:32px;font-weight:700;fill:#fff">?</text>', KP({ on: 7, now: [], wait: 0 }));
    s += V.sheet(130, 510, 1020, 116, text(640, 558, 'One library, two versions', { a: 'middle', s: 'font-size:28px;font-weight:650' }) + text(640, 596, 'The two want to come into the app', { a: 'middle', c: 'k' }), { on: 7, now: ['7@want'], wait: '@want' });
    return { s: s, dy: 0 };
  };

  S[8] = function () {
    var s = '', f = { off: 4 }, z = function (o) { return Object.assign({ on: 0, off: 4, now: [] }, o); };
    s += app(z({ now: ['1@app'] })) + ways(z(), z(), z()) + V.big(two[0], two[1], two[2], 'PDFBox', '2.0.35', z({ off: '3@all', now: ['3@app'] })) + V.big(bag[0], bag[1], bag[2], 'bag-labels', '1.4.0', z()) + list(z({ now: ['3@label'] }), z());
    s += V.big(two[0], two[1], two[2], 'PDFBox', '2.0.35', { on: 3, off: 4, now: [], wait: '@all' }, 'pale');
    // the jar with one place
    s += part('<rect class="own" x="380" y="494" width="520" height="146" rx="18" fill="#F1E9DF" stroke="#A8896A" stroke-width="2.4"/>' + k.known('package', 420, 528, 40) + text(452, 537, 'The app runs with', B) + '<rect class="own" x="450" y="556" width="380" height="68" rx="13" fill="#FBF7F1" stroke="#A8896A" stroke-width="2.2" stroke-dasharray="9 7"/>', KP({ on: 1, off: 4, now: [], wait: '@only' })) + t.txt(640, 599, 'One place', { on: 1, off: '2@wins', wait: '@one' }, { a: 'middle', c: 'k' });
    s += V.big(three[0], three[1], three[2], 'PDFBox', '3.0.5', z({ now: ['2@highest'] }), 'hot') + part('<g id="v8">' + V.big(three[0], three[1], three[2], 'PDFBox', '3.0.5', { on: 0 }, 'hot').replace(/^<g[^>]*><g class="in">/, '').replace(/<\/g><\/g>$/, '') + '</g>', KP(z()));
    s += t.txt(640, 330, 'Gradle must choose', { on: 1, off: 2, wait: '@choose' }, { a: 'middle', s: 'font-size:27px;font-weight:650' }) + t.txt(640, 330, 'The highest', { on: 2, off: 4, wait: '@highest' }, { a: 'middle', s: 'font-size:27px;font-weight:650;fill:#1F4FA8' }) + t.txt(640, 364, 'version wins', { on: 2, off: 4, wait: '@wins' }, { a: 'middle', s: 'font-size:27px;font-weight:650;fill:#1F4FA8' });
    s += t.txt(320, 498, '2.0.35 → 3.0.5', { on: 3, off: 4, wait: '@all' }, { a: 'end', s: 'font-size:26px;font-weight:700;fill:#1F4FA8' });
    // usually good, and the sign
    s += k.duoI('gradle', 96, 104, 1088, 'The highest version wins', 'Usually good: a new version can do most things of the old one', { on: 4, now: ['4@rule'], wait: 0 }, {}, { on: 4, wait: '@usually' });
    [['1.2', '1.3'], ['4.0.1', '4.0.2'], ['2.0.34', '2.0.35']].forEach(function (q, i) { var x = 96 + i * 372; s += V.sheet(x, 260, 344, 190, text(x + 172, 366, q[0] + ' → ' + q[1], { a: 'middle', s: 'font-size:36px;font-weight:650' }), { on: 4, off: 5, now: [], wait: '@new+' + i * 200 }) + t.ok(x + 314, 290, { on: 4, off: 5, wait: '@most+' + i * 150 }); });
    s += t.txt(640, 510, 'Examples of small steps', { on: 4, off: 5, wait: '@new' }, { a: 'middle', c: 'k' });
    var num = function (x, a, b, now) { return V.sheet(x, 250, 500, 150, '', { on: 5, off: 6, now: [], wait: 0 }) + part('<rect class="hl" x="' + (x + 118) + '" y="283" width="54" height="84" rx="12"/><text class="own" x="' + (x + 145) + '" y="345" text-anchor="middle" style="font-size:58px;font-weight:700;fill:#B4553F">' + a + '</text>', KP({ on: 5, off: 6, now: [now], wait: 0 })) + part('<text class="own" x="' + (x + 176) + '" y="345" style="font-size:58px;font-weight:600;fill:#1F2A44">' + b + '</text>', KP({ on: 5, off: 6, now: [], wait: 0 })); };
    s += num(96, '2', '.0.35', '5@first') + num(684, '3', '.0.5', '5@number') + t.ar('M608,325 H656', [670, 325], { on: 5, off: 6, now: [], wait: 0 }, NAVY, { w: 4 }) + V.sheet(96, 450, 1088, 150, text(640, 534, 'A new first number: the makers took something out', { a: 'middle', s: 'font-size:28px;font-weight:650' }), { on: 5, off: 6, now: ['5@makers'], wait: '@makers' });
    var li = function (x, v, hot) { return part('<rect class="own" x="' + x + '" y="220" width="532" height="298" rx="16" fill="#fff" stroke="' + (hot ? '#3F74C4' : '#8DA3C4') + '" stroke-width="2" filter="url(#lift)"/>' + k.known('package', x + 42, 262, 44) + text(x + 76, 271, 'PDFBox ' + v, { s: 'font-size:27px;font-weight:650' }), KP({ on: 6, now: [], wait: 0 })); };
    var fn = function (x, y, a, o, c) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="494" height="68" rx="16"/><rect class="own" x="' + x + '" y="' + y + '" width="484" height="58" rx="11" fill="' + (c === 'ok' ? '#E9F6EE' : '#F3F6FB') + '" stroke="' + (c === 'ok' ? GOOD : '#A9B9D6') + '" stroke-width="1.8"/>' + mono(x + 22, y + 37, a, 24, 'font-weight:650'), KP(o)); };
    s += li(96, '2.0.35') + li(652, '3.0.5', 1) + fn(120, 304, 'PDDocument.load', { on: 6, now: ['6@function'], wait: 0 }) + fn(120, 372, 'save', { on: 6, now: [], wait: 0 }) + fn(676, 372, 'save', { on: 6, now: [], wait: 0 }) + V.hole(676, 304, 484, 58, 'load is gone', { on: 6, now: ['6@load'], wait: '@not' }, 1) + fn(676, 440, 'Loader.loadPDF', { on: 6, now: [], wait: '@more' }) + t.txt(120, 480, 'Some functions of the two lists', { on: 6, wait: 0 }, { c: 'k', s: 'font-size:21px' });
    s += V.sheet(96, 534, 1088, 96, k.known('gradle', 146, 582, 54) + text(190, 573, 'Gradle does not know this', B) + text(190, 607, 'It compares only the numbers', { c: 'k' }), { on: 7, now: ['7@know'], wait: 0 }) + part('<rect class="own" x="752" y="556" width="400" height="52" rx="10" fill="#15171A"/><text class="mono own" x="776" y="589" style="font-size:22px;fill:#5FD38D;font-weight:700">BUILD SUCCESSFUL</text>' + '<text class="own" x="1130" y="589" text-anchor="end" style="font-size:21px;fill:#C9D3E6">no warning</text>', KP({ on: 7, now: [], wait: '@gives' }));
    return { s: s, dy: 0, go: V.each(7, function (n, mv) { var d = [450 - three[0], 558 - three[1]], u; if (n === 2 && mv) { u = L(2, '@wins', 0); k.fly('v8', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 900, d, 1]]); } else k.fly('v8', false, [[0, n > 1 ? d : [0, 0], n > 1 ? 1 : 0]]); }) };
  };

  // ---- the reports
  var TREE = ["runtimeClasspath - Runtime classpath of source set 'main'.", '+--- org.apache.pdfbox:pdfbox:2.0.35 -> 3.0.5', '|    +--- org.apache.pdfbox:pdfbox-io:3.0.5', '|    +--- org.apache.pdfbox:fontbox:3.0.5', '\\--- com.example:bag-labels:1.4.0', '     \\--- org.apache.pdfbox:pdfbox:3.0.5 (*)'];
  S[9] = function () {
    k.dir = 'cloudbird';
    var s = '', X = 96, W = 744, y = function (i) { return 168 + i * 35; }, RX = 862, RW = 322, esc = function (q) { return q.replace('->', '-&gt;'); };
    s += t.term(X, 100, W, 354, 'Terminal of Emma', { on: 0, now: [] }) + t.typ('c9a', X + 12, y(0), W - 24, '$ ./gradlew :app:dependencies \\', { on: 1, now: ['2@task', '2@dependencies'], wait: 0 }, L(1, '@asks', 0), 44) + t.typ('c9b', X + 12, y(1), W - 24, '    --configuration runtimeClasspath', { on: 2, now: ['2@option'], wait: '@option-200' }, L(2, '@option', 0), 44);
    s += G.out(X + 12, y(2), W - 24, TREE.map(function (q, i) { return [esc(q), { on: 3, wait: '@tree+' + i * 90, now: [[], ['3@each', '4@line'], ['3@stand'], ['3@stand'], [], []][i] }]; }), 35);
    // the parts of the command, then the tree as a picture
    s += t.who('Emma', RX + 46, 176, .92, { on: 0, off: 2, now: ['1@emma'] }, {}, 0) + k.duo(RX + 104, 100, RW - 104, 'Emma', 'No guess', { on: 0, off: 2, now: ['1@guess'] }, C.BLUE[1]);
    s += k.duo(RX, 100, RW, 'dependencies', 'The report', { on: 2, off: 3, now: ['2@dependencies'], wait: '@dependencies' }, C.BLUE[1]) + k.duo(RX, 220, RW, 'runtimeClasspath', 'The list for the run', { on: 2, off: 3, now: ['2@list'], wait: '@option' }, C.BLUE[1], {}, { on: 2, off: 3, wait: '@run' });
    var nd = function (x, yy, w, a, b, o, hot) { return part('<rect class="hl" x="' + (x - 4) + '" y="' + (yy - 4) + '" width="' + (w + 8) + '" height="54" rx="13"/><rect class="own" x="' + x + '" y="' + yy + '" width="' + w + '" height="46" rx="10" fill="' + (hot ? '#DCE8FA' : '#fff') + '" stroke="' + (hot ? '#3F74C4' : '#8DA3C4') + '" stroke-width="1.8"/>' + text(x + 14, yy + 31, a, { s: 'font-size:21px;font-weight:650' }) + (b ? text(x + w - 14, yy + 31, b, { a: 'end', s: 'font-size:21px;font-weight:700' }) : ''), KP(o)); }, zt = function (w, now) { return { on: 3, wait: w, now: now || [] }; };
    var ln = function (d, w) { return part('<path class="own" d="' + d + '" fill="none" stroke="#8DA3C4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 3, now: [], wait: w })); };
    s += ln('M' + (RX + 18) + ',146 V365 H' + (RX + 32) + ' M' + (RX + 18) + ',181 H' + (RX + 32), '@tree') + ln('M' + (RX + 52) + ',204 V307 H' + (RX + 66) + ' M' + (RX + 52) + ',249 H' + (RX + 66), '@under') + ln('M' + (RX + 52) + ',388 V423 H' + (RX + 66), '@under');
    s += nd(RX, 100, RW, 'Your app', '', zt('@tree')) + nd(RX + 34, 158, RW - 34, 'PDFBox', '3.0.5', zt('@tree', ['3@each']), 1) + nd(RX + 68, 226, RW - 68, 'pdfbox-io', '3.0.5', zt('@under', ['3@libraries'])) + nd(RX + 68, 284, RW - 68, 'fontbox', '3.0.5', zt('@under', ['3@libraries'])) + nd(RX + 34, 342, RW - 34, 'bag-labels', '1.4.0', zt('@tree')) + nd(RX + 68, 400, RW - 68, 'PDFBox', '3.0.5', zt('@under'), 1);
    // the line of PDFBox, large
    s += V.hole(X, 480, 1088, 156, 'Which PDFBox does the app get?', { on: 0, off: 4, now: [] }) + V.sheet(X, 480, 1088, 156, '', { on: 4, now: [], wait: 0 });
    var ch = function (x, a, c, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="498" width="222" height="76" rx="18"/><rect class="own" x="' + x + '" y="504" width="210" height="64" rx="13" fill="' + c + '"/><text class="mono own" x="' + (x + 105) + '" y="547" text-anchor="middle" style="font-size:34px;font-weight:700;fill:#fff">' + a + '</text>', KP(o)); };
    s += part(mono(130, 547, 'pdfbox:', 34, 'font-weight:700'), KP({ on: 4, now: [], wait: 0 })) + ch(290, '2.0.35', '#5F6F8C', { on: 4, now: ['5@asked'], wait: 0 }) + t.ar('M520,536 H584', [598, 536], { on: 4, now: ['4@arrow'], wait: '@arrow' }, '#2F6FD8', { w: 7, k: 1.6 }) + ch(620, '3.0.5', '#2F6FD8', { on: 4, now: ['5@gets'], wait: 0 });
    s += t.txt(395, 608, 'The app asked for it', { on: 5, wait: '@asked' }, { a: 'middle', s: B.s }) + t.txt(725, 608, 'The app gets it', { on: 5, wait: '@gets' }, { a: 'middle', s: B.s }) + V.sheet(880, 500, 280, 116, text(1020, 548, 'load is gone', { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#8E3A26' }) + text(1020, 588, 'This is the cause', { a: 'middle', s: 'fill:#8E3A26' }), { on: 6, now: ['6@cause'], wait: '@cause' }, 'bad');
    return k.typed({ s: s, dy: 0 }, 6);
  };

  S[10] = function () {
    k.dir = 'cloudbird';
    var s = '', X = 96, W = 826, y = function (i) { return 166 + i * 32; }, RX = 944, RW = 240, i, rows = '';
    // a long report: hundreds of lines
    for (i = 0; i < 36; i++) rows += '<rect x="' + (X + 60 + (i * 7 % 4) * 34) + '" y="' + (182 + i % 12 * 36) + '" width="' + (120 + i * 53 % 130) + '" height="12" rx="6" fill="#B9C7DF" transform="translate(' + Math.floor(i / 12) * 340 + ' 0)"/>';
    s += V.sheet(X, 100, 1088, 536, text(X + 40, 148, 'The tree of a large project', { s: 'font-size:28px;font-weight:650' }) + text(X + 1048, 148, 'Hundreds of lines', { a: 'end', s: 'font-size:28px;font-weight:650;fill:#8E3A26' }) + '<g class="own">' + rows + '</g>', { on: 0, off: 2, now: ['1@hundreds'] });
    s += t.term(X, 100, W, 366, 'Terminal of Emma', { on: 2, now: [], wait: 0 }) + t.typ('ca1', X + 12, y(0), W - 24, '$ ./gradlew :app:dependencyInsight \\', { on: 2, now: ['2@insight'], wait: 0 }, L(2, '@asks', 0) - 300, 42) + t.cmd(X + 12, y(1), W - 24, '    --dependency pdfbox \\', { on: 2, now: ['2@name'], wait: '@name' }) + t.cmd(X + 12, y(2), W - 24, '    --configuration runtimeClasspath', { on: 2, now: [], wait: '@name+300' });
    s += G.out(X + 12, y(3), W - 24, [['org.apache.pdfbox:pdfbox:3.0.5', { on: 3, wait: 0 }], ['   Selection reasons:', { on: 3, wait: '@reason', now: ['3@reason'] }], ['      - By conflict resolution: between versions 3.0.5 and 2.0.35', { on: 3, wait: '@reason', now: ['3@conflict'] }], ['org.apache.pdfbox:pdfbox:3.0.5', { on: 4, wait: '@under', now: ['4@three'] }], ['\\--- com.example:bag-labels:1.4.0', { on: 4, wait: '@under', now: ['4@labels', '5@line'] }], ['     \\--- runtimeClasspath', { on: 4, wait: '@under' }]], 32);
    s += t.who('Emma', RX + RW / 2, 192, 1.15, { on: 2, off: 4, now: ['2@emma'], wait: 0 }, {}, 0) + k.duo(RX, 258, RW, 'One library', 'pdfbox', { on: 2, off: 4, now: ['2@one'], wait: '@one' }, C.BLUE[1]);
    s += k.duo(RX, 100, RW, 'PDFBox', '3.0.5', { on: 4, now: ['4@three'], wait: '@three' }, '#3F74C4') + t.ar('M1064,200 V222', [1064, 236], { on: 4, now: [], wait: '@comes' }, NAVY, { a: 90, w: 3.4 }) + k.duo(RX, 240, RW, 'bag-labels', 'Asked for it', { on: 4, now: ['4@labels'], wait: '@library' }, '#3F74C4') + t.ar('M1064,340 V362', [1064, 376], { on: 5, now: [], wait: 0 }, NAVY, { a: 90, w: 3.4 }) + k.duo(RX, 380, RW, 'Your build file', 'This morning', { on: 5, now: ['5@morning'], wait: 0 }, '#3F74C4');
    // below: the reason, the line, and the two reports side by side
    s += V.sheet(X, 494, 826, 140, text(X + 28, 546, 'The reason: two versions of one library', { s: 'font-size:27px;font-weight:650' }) + text(X + 28, 592, 'Gradle calls this a conflict, and takes the highest', { c: 'k' }), { on: 3, off: 5, now: ['3@report'], wait: '@conflict' });
    s += t.ide(X, 494, 826, 140, 'app/build.gradle.kts', { on: 5, off: 6, now: [], wait: 0 }) + t.src(X + 10, 584, 806, 8, V.line(V.LAB, '1.4.0'), { on: 5, off: 6, now: ['5@line'], wait: 0 }, 'add');
    s += k.duoI('document', X, 512, 532, 'The first report: dependencies', 'What you get', { on: 6, now: ['6@first'], wait: 0 }, {}, { on: 6, wait: '@get' }) + k.duoI('find', 652, 512, 532, 'The second: dependencyInsight', 'Who asked for it', { on: 6, now: ['6@second'], wait: '@second' }, {}, { on: 6, wait: '@who' });
    return k.typed({ s: s, dy: 0 }, 6);
  };
})();
