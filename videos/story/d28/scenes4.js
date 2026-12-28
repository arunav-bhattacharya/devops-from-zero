/* Steps 11 to 14: the build script, the plugin, a task, the task graph. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, label = k.label, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, G = k.gradle, E = 'cubic-bezier(.45,0,.2,1)', T20 = 'font-size:20px;font-weight:600', GOOD = '#3F8F5F', BAD = '#B4553F';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var mono = function (x, y, s, z, f) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '" style="font-size:' + (z || 20) + 'px;' + (f || '') + '">' + s + '</text>'; };

  // step 11: the file, part by part, and the settings beside it
  S[11] = function () {
    var s = '', X = 96, W = 640, RX = 760, RW = 424;
    s += G.script(X, 104, W, 'old', { on: 0, now: ['1@opens', '2@build'] }, { H: 31, note: 'in short', now: { 2: ['3@line'], 9: ['4@line'], 10: ['4@line'], 5: ['4@gets'] } });
    s += t.who('Leo', RX + 46, 188, .92, { on: 0, off: '3@line', now: ['1@leo'] }, {}, 0) + k.duo(RX + 106, 104, RW - 106, 'Leo', 'What does Gradle do?', { on: 0, off: '3@line', now: ['1@wants'] }, C.BLUE[1]) + k.duoI('gradle', RX, 226, RW, 'The build script', 'Describes one project', { on: 2, off: '3@line', now: ['2@script'], wait: '@script' }, {}, { on: 2, off: '3@line', wait: '@describes' });
    s += k.duoI('java', RX, 104, RW, 'Line 2', 'The app needs Java 21', { on: 3, off: 5, now: ['3@java'], wait: '@line' }) + k.duoI('package', RX, 226, RW, 'Lines 9 and 10', 'The library for the tests', { on: 4, off: 5, now: ['4@library'], wait: '@line' }, {}, { on: 4, off: 5, wait: '@library' }) + k.duoI('cloud', RX, 348, RW, 'From the internet', 'Gradle gets it itself', { on: 4, off: 5, now: ['4@internet'], wait: '@gets' });
    s += t.ide(RX, 104, RW, 152, 'settings.gradle', { on: 5, now: ['5@settings'], wait: 0 }) + t.src(RX + 6, 188, RW - 12, 1, 'rootProject.name = ' + D.s("'cloudbird'"), { on: 5, now: ['5@names'], wait: '@names' }) + t.src(RX + 6, 226, RW - 12, 2, 'include ' + D.s("'app'"), { on: 5, now: ['5@folders'], wait: '@says' });
    s += t.ar('M' + (RX + 182) + ',262 V298', [RX + 182, 311], { on: 5, now: [], wait: '@folders' }, NAVY, { a: 90, w: 3 }) + part('<rect class="hl" x="' + (RX + 80) + '" y="310" width="264" height="86" rx="17"/><rect class="sheet" x="' + (RX + 86) + '" y="316" width="252" height="74" rx="13"/>' + k.folderSign(RX + 130, 353, 54) + mono(RX + 172, 361, 'app/', 24, 'font-weight:700'), KP({ on: 5, now: ['5@folders'], wait: '@folders' }));
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="430" width="' + (RW + 12) + '" height="152" rx="18"/><g class="own"><rect x="' + RX + '" y="436" width="' + RW + '" height="140" rx="13" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2.4" stroke-dasharray="10 8"/></g>' + k.known('java', RX + 54, 492, 60) + text(RX + 102, 484, 'How to compile?', { s: 'font-size:26px;font-weight:650' }) + text(RX + 102, 518, 'No line says it', { c: 'k' }), KP({ on: 6, now: ['6@compile'], wait: '@no' })) + t.txt(RX + RW / 2, 556, 'Where does Gradle know it from?', { on: 6, wait: '@where' }, { a: 'middle', s: 'font-size:22px;font-weight:600;fill:#1F4FA8' });
    return { s: s, dy: 0 };
  };

  // step 12: the plugin brings fifteen tasks
  S[12] = function () {
    var s = '', X = 96, W = 440, RX = 580, RW = 604, cw = 92, gx = function (i) { return RX + 24 + (i % 6) * (cw + 1); }, id;
    s += G.script(X, 104, W, 'old', { on: 0, now: ['1@line'] }, { lines: [1, 2], H: 44, now: { 1: ['1@one'] } });
    s += part('<g id="p12"><rect class="hl" x="' + (X + 74) + '" y="284" width="292" height="152" rx="22"/><rect class="sheet" x="' + (X + 80) + '" y="290" width="280" height="140" rx="16"/>' + k.known('java', X + 146, 360, 84) + text(X + 204, 350, 'Plugin', { c: 'k' }) + mono(X + 204, 386, 'java', 30, 'font-weight:700') + '</g>', KP({ on: 1, now: ['1@plugin', '2@plugin', '4@plugin'], wait: '@plugin' }));
    s += t.ar('M' + (X + 220) + ',282 V268', [X + 220, 256], { on: 1, off: 3, now: [], wait: '@brings' }, NAVY, { a: -90, w: 3 }) + t.ar('M' + (X + 372) + ',360 H' + (RX - 26), [RX - 12, 360], { on: 4, now: [], wait: '@fifteen' }, NAVY, { w: 3 });
    s += t.txt(X + W / 2, 470, 'A new kind of work for Gradle', { on: 2, off: 3, wait: '@teaches' }, { a: 'middle', s: 'font-weight:650' }) + t.txt(X + W / 2, 500, 'Taken out, only to look', { on: 3, off: 4, wait: '@without' }, { a: 'middle', s: 'font-weight:650;fill:#8E4636' });
    // the list of the tasks
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="97" width="' + (RW + 14) + '" height="444" rx="21"/><rect class="sheet" x="' + RX + '" y="104" width="' + RW + '" height="430" rx="14"/>' + k.head(RX, 104, RW, 'gradle', 'The tasks of this project', '#EDF1F8'), KP({ on: 0, now: ['3@knows'] }));
    s += k.roll('n12', RX + RW - 30, 214, ['?', 11, 26], 54, { on: 0 }) + t.txt(RX + 24, 202, 'Gradle alone: only information', { on: 3, wait: '@show' }, { s: 'font-weight:600' }) + t.txt(RX + 24, 202, 'How many, and from where?', { on: 0, off: '3@show' }, { c: 'k' });
    var small = function (i, y0, c, st, o) { return part('<g class="own"><rect x="' + gx(i) + '" y="' + (y0 + Math.floor(i / 6) * 38) + '" width="' + (cw - 7) + '" height="28" rx="8" fill="' + c + '" stroke="' + st + '" stroke-width="1.4"/></g>', KP(o)); };
    s += part('<g class="own">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map(function (i) { return '<rect x="' + gx(i) + '" y="' + (240 + Math.floor(i / 6) * 92) + '" width="' + (cw - 7) + '" height="70" rx="10" fill="#F6F8FC" stroke="#C3CDDF" stroke-width="1.6" stroke-dasharray="7 6"/>'; }).join('') + '</g>', KP({ on: 0, off: '3@show', now: [] }));
    for (id = 0; id < 11; id++) s += small(id, 228, '#E3E8F0', '#A9B5CD', { on: 3, now: [], wait: '@eleven+' + id * 40 });
    s += t.txt(RX + 24, 344, 'From the plugin: 15 more', { on: 4, wait: '@fifteen' }, { s: 'font-weight:600' });
    ['compileJava', 'test', 'jar'].forEach(function (n, i) { s += G.task(n, RX + [126, 318, 492][i], 396, '', { on: 4, now: ['4@' + ['compile', 'test', 'jar'][i]], wait: '@fifteen+' + i * 100 }, { w: [204, 150, 168][i], h: 56 }); });
    for (id = 0; id < 12; id++) s += small(id, 440, '#8DB0E4', '#5C86C6', { on: 4, now: [], wait: '@fifteen+' + (300 + id * 40) });
    s += k.duoI('source', X, 552, 520, 'The script describes', 'Short: 15 lines', { on: 5, now: ['5@script'], wait: '@script' }) + k.duoI('java', 640, 552, 544, 'The plugin brings the work', 'Compile, test, pack', { on: 5, now: ['5@plugin'], wait: '@plugin' });
    return { s: s, dy: 0, go: each(5, function (n, mv) {
      var OUT = [-20, 150], u; if (mv && n === 3) { u = L(3, '@without', 0); k.fly('p12', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 600, [0, 34], .3]]); } else if (mv && n === 4) { u = L(4, '@plugin', 0) - 200; k.fly('p12', mv, [[0, [0, 34], .3], [u, [0, 34], .3, E], [u + 500, [0, 0], 1]]); } else k.fly('p12', false, [[0, n === 3 ? [0, 34] : [0, 0], n === 3 ? .3 : 1]]);
      if (mv && n === 3) k.rollTo('n12', 3, mv, 0, [[L(3, '@eleven', 0), 1]]); else if (mv && n === 4) k.rollTo('n12', 3, mv, 1, [[L(4, '@fifteen', 0) + 300, 2]]); else k.rollTo('n12', 3, false, n < 3 ? 0 : n === 3 ? 1 : 2); }) };
  };

  // step 13: a task takes files and makes files
  S[13] = function () {
    var s = '', Y = [212, 372, 512], CX = 640, IX = 130, OX = 880, W = 270;
    s += t.txt(IX + W / 2, 128, 'Inputs', { on: 3, wait: '@inputs' }, { a: 'middle', s: 'font-size:28px;font-weight:650;fill:#1F4FA8' }) + t.txt(OX + W / 2, 128, 'Outputs', { on: 3, wait: '@outputs' }, { a: 'middle', s: 'font-size:28px;font-weight:650;fill:#1F4FA8' }) + t.txt(CX, 128, 'A task', { on: 0 }, { a: 'middle', s: 'font-size:28px;font-weight:650' });
    var row = function (i, name, a, b, n, wa, wb) {
      a.forEach(function (q, j) { s += k.file(IX, Y[i] - 26 + (a.length > 1 ? (j ? 32 : -32) : 0), q, { on: n, wait: '@' + wa, now: [n + '@' + wa].concat(i ? [] : ['3@inputs']) }, { w: W, icon: i ? 'java' : 'source' }).s; });
      b.forEach(function (q, j) { s += k.file(OX, Y[i] - 26 + (b.length > 1 ? (j ? 32 : -32) : 0), q[0], { on: n, wait: '@' + wb, now: [n + '@' + wb].concat(i ? [] : ['3@outputs']) }, { w: W, icon: q[1] }).s; });
      s += t.ar('M' + (IX + W + 8) + ',' + Y[i] + ' H' + (CX - 130), [CX - 117, Y[i]], { on: n, now: [], wait: '@' + wa }, NAVY, { w: 3 }) + t.ar('M' + (CX + 117) + ',' + Y[i] + ' H' + (OX - 20), [OX - 7, Y[i]], { on: n, now: [], wait: '@' + wb }, NAVY, { w: 3 }); };
    s += G.task('compileJava', CX, Y[0], '', { on: 0, now: ['1@task', '2@compile'] }, { w: 222, h: 84 }) + G.task('test', CX, Y[1], '', { on: 4, now: ['4@test'], wait: '@test' }, { w: 222, h: 72 }) + G.task('jar', CX, Y[2], '', { on: 5, now: ['5@jar'], wait: '@jar' }, { w: 222, h: 72 });
    row(0, '', ['Fare.java', 'App.java'], [['Fare.class', 'java'], ['App.class', 'java']], 2, 'source', 'class'); row(1, '', ['Class files'], [['1 test, green', 'test']], 4, 'class', 'report'); row(2, '', ['Class files'], [['app.jar', 'package']], 5, 'class', 'package');
    s += k.duo(190, 360, 900, 'Like one line on the plan of the carpenter', 'It has a name, something goes in, and something comes out', { on: 1, off: 4, now: ['1@line'], wait: '@line' }, C.BLUE[1]);
    s += part('<rect class="own" x="500" y="152" width="280" height="446" rx="24" fill="none" stroke="#5C86C6" stroke-width="4" stroke-dasharray="12 9"/>', KP({ on: 6, now: [], wait: '@bring' })) + G.task('build', CX, 606, '', { on: 6, now: ['6@build'], wait: '@some' }, { w: 222, h: 62 }) + t.txt(OX, 614, 'No files, no work of its own', { on: 6, wait: '@no' }, { s: 'font-size:22px;font-weight:600' }) + t.txt(IX + W, 614, 'Brings the others together', { on: 6, wait: '@bring' }, { a: 'end', s: 'font-size:22px;font-weight:600' });
    return { s: s, dy: 0 };
  };

  // step 14: the dry run, and the same names as a drawing with arrows
  S[14] = function () {
    k.dir = 'cloudbird';
    var s = '', X = 96, W = 520, y = function (i) { return 170 + i * 37; }, A = G.graph(G.BUILD(910, 158, 152, 128)), P = G.RUN.dry, now = { build: ['5@build'], jar: ['5@jar', '6@jar'], test: ['5@tests', '6@tests'], compileJava: ['6@java'] };
    s += t.term(X, 104, W, 358, 'Terminal of Leo', { on: 0, now: [] }) + t.typ('c14', X + 12, y(0), W - 24, '$ ./gradlew build --dry-run', { on: 2, now: ['2@dry'], wait: 0 }, L(2, '@types', 0), 46) + t.cmd(X + 12, y(0), W - 24, '$ ./gradlew build', { on: 1, off: 2, now: ['1@build'], wait: 0 });
    P.forEach(function (n, i) { s += part('<rect class="hl hterm" x="' + (X + 12) + '" y="' + (y(i + 1) - 16) + '" width="' + (W - 24) + '" height="32" rx="5"/><text class="mono term" xml:space="preserve" x="' + (X + 24) + '" y="' + (y(i + 1) + 7) + '">:app:' + n + '</text>', { cls: 'code dark', on: 2, wait: '@shows+' + i * 90, now: [] }) + part('<text class="mono term" xml:space="preserve" x="' + (X + 24 + 12 * (n.length + 6)) + '" y="' + (y(i + 1) + 7) + '" style="fill:#E9CF5E">SKIPPED</text>', { cls: 'code dark', on: 2, wait: '@shows+' + i * 90, now: [] }); });
    s += part('<rect class="own" x="' + (X + 21) + '" y="' + (y(1) - 17) + '" width="62" height="' + (6 * 37 + 34) + '" rx="8" fill="none" stroke="#5C9DFF" stroke-width="3"/>', KP({ on: 4, off: 5, now: [], wait: '@app' }));
    s += t.txt(X, 500, '7 of the 11 lines', { on: 2, wait: '@shows' }, { c: 'k', s: 'font-size:21px' });
    s += k.duo(X, 522, W, 'SKIPPED', 'Only the plan, nothing runs', { on: 3, off: 4, now: ['3@skipped'], wait: '@skipped' }, C.BLUE[1], {}, { on: 3, off: 4, wait: '@nothing' });
    s += part('<rect class="hl" x="' + (X - 6) + '" y="516" width="' + (W + 12) + '" height="106" rx="16"/><rect class="sheet" x="' + X + '" y="522" width="' + W + '" height="94" rx="12"/>' + k.folderSign(X + 50, 569, 58) + mono(X + 96, 561, 'app/', 24, 'font-weight:700') + text(X + 96, 595, 'The folder from settings.gradle', { c: 'k' }), KP({ on: 4, now: ['4@folder'], wait: '@folder' }));
    // the question first, then the graph
    s += part(label(910, 250, 'He asks only for build') + label(910, 316, 'Which others, in which order?'), KP({ on: 1, off: '5@build', now: ['1@others'], wait: '@build' }));
    s += A.card('build', '', { on: 1, wait: '@build', now: ['1@build'].concat(now.build) });
    s += A.card('jar', '', { on: 5, wait: '@jar', now: now.jar }) + A.card('test', '', { on: 5, wait: '@tests', now: now.test }) + A.arrow('jar', 'build', { on: 5, wait: '@jar' }) + A.arrow('test', 'build', { on: 5, wait: '@tests' });
    s += A.card('compileJava', '', { on: 6, wait: '@class', now: now.compileJava }) + A.card('compileTestJava', '', { on: 6, wait: '@tests', now: [] }) + A.arrow('compileTestJava', 'test', { on: 6, wait: '@tests' }) + A.arrow('compileJava', 'jar', { on: 6, wait: '@class' }) + A.arrow('compileJava', 'compileTestJava', { on: 6, wait: '@class' });
    s += t.tag('First', 1076, 134, { on: 6, now: ['6@first'], wait: '@first' }) + part('<rect class="own" x="634" y="106" width="550" height="490" rx="24" fill="none" stroke="#5C86C6" stroke-width="3.400" stroke-dasharray="12 9"/>', KP({ on: 7, now: [], wait: '@plan' })) + t.tag('The task graph', 910, 622, { on: 7, now: ['7@graph'], wait: '@task' });
    return k.typed({ s: s, dy: 0 }, 7);
  };
})();
