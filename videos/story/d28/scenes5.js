/* Steps 15 to 19: what Gradle skips, the fingerprints, a new test, the three phases, and the big picture. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, label = k.label, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, G = k.gradle, R = G.RUN, E = 'cubic-bezier(.45,0,.2,1)', T20 = 'font-size:20px;font-weight:600', GOOD = '#3F8F5F', BAD = '#B4553F';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var mono = function (x, y, s, z, f) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '" style="font-size:' + (z || 20) + 'px;' + (f || '') + '">' + s + '</text>'; };
  var WORK = ['compileJava', 'jar', 'compileTestJava', 'test'], WAYS = [['compileJava', 'jar'], ['compileJava', 'compileTestJava'], ['compileTestJava', 'test'], ['jar', 'build'], ['test', 'build']];
  // the graph of the build at the right side, 484 wide
  var graph = function () { return G.graph(G.BUILD(942, 154, 134, 132)); }, ways = function (A) { return WAYS.map(function (q) { return A.arrow(q[0], q[1], { on: 0 }, '#7E8DA8'); }).join('') + A.card('build', '', { on: 0, now: [] }); };
  var task = function (n, word) { return '&gt; Task :app:' + n + (word ? ' <tspan style="fill:#9FB4D6">' + word + '</tspan>' : ''); };

  // step 15: the same build two times
  S[15] = function () {
    k.dir = 'cloudbird';
    var s = '', X = 96, W = 580, y = function (i) { return 170 + i * 37; }, A = graph(), run = L(1, '@four', 0);
    s += t.term(X, 104, W, 296, 'Leo’s terminal', { on: 0, now: [] });
    var one = { off: '5@with' }, o = function (n, w, now) { return Object.assign({ on: n, wait: w, now: now || [] }, one); };
    s += t.cmd(X + 12, y(0), W - 24, '$ ./gradlew build', o(1, 0, ['1@first'])) + G.out(X + 12, y(1), W - 24, [[R.ok, o(1, '@ended')], [R.first[1], o(1, '@ended', ['1@four'])]], 37);
    s += t.cmd(X + 12, y(3), W - 24, '$ ./gradlew build', o(2, '@starts', ['2@starts'])) + G.out(X + 12, y(4), W - 24, [[R.second[0], o(3, '@now')], [R.second[1], o(3, '@now', ['3@four', '4@date'])]], 37);
    s += t.cmd(X + 12, y(0), W - 24, '$ ./gradlew build --console=plain', { on: 5, now: ['5@option'], wait: '@with' }) + G.out(X + 12, y(1), W - 24, WORK.map(function (n) { return [task(n, 'UP-TO-DATE'), { on: 5, wait: '@sees', now: ['5@word'] }]; }), 37);
    s += t.txt(X, 432, 'The four tasks that do the work', { on: 5, wait: '@sees' }, { c: 'k', s: 'font-size:21px' });
    s += k.duo(X, 420, W, 'executed', 'The task did its work', { on: 1, off: 4, now: ['1@executed'], wait: '@executed' }, '#3F74C4') + k.duo(X, 420, W, 'up to date', 'The result is there, and it is correct', { on: 4, off: '5@with', now: ['4@date'], wait: 0 }, '#7FA487', {}, { on: 4, off: '5@with', wait: '@result' });
    s += k.duo(X, 536, W, 'So Gradle skips the task', 'The same work is not done again', { on: 4, off: '5@with', now: ['4@skips'], wait: '@skips' }, '#7FA487');
    s += part('<rect class="hl" x="' + (X - 6) + '" y="462" width="' + (W + 12) + '" height="172" rx="18"/><rect class="sheet" x="' + X + '" y="468" width="' + W + '" height="160" rx="13"/>' + text(X + 24, 510, 'A project with a thousand files', B) + k.grid(X + 24, 532, 37, 148, 14.4, '#B9C7DF', { on: 6, wait: '@thousand' }) + text(X + 24, 612, 'At each build, this saves minutes', {}), KP({ on: 6, now: ['6@saves'], wait: '@project' }));
    s += ways(A); WORK.forEach(function (n, i) { var w = '@four+' + i * 320; s += A.card(n, '', { on: 0, off: '1@four', now: [] }) + A.card(n, 'done', { on: 1, off: '3@four#2', wait: w, now: [] }) + A.card(n, 'uptodate', { on: 3, wait: '@four#2', now: i ? [] : [] }); });
    return { s: s, dy: 0 };
  };

  // step 16: a code for each file, the drawer, the comparison
  S[16] = function () {
    var s = '', F = [['Fare.java', 'source', 'a41f', 90], ['App.java', 'source', '7c02', 296], ['Fare.class', 'java', 'e95b', 794], ['App.class', 'java', '1d38', 1000]], W = 190, cx = function (i) { return F[i][3] + W / 2; }, CX = 640;
    var chip = function (x, y, q, o, c, id) { c = c || ['#E8F0FC', '#8DB0E4', '#1F2A44']; return part('<g' + (id ? ' id="' + id + '"' : '') + '><rect class="hl" x="' + (x - 66) + '" y="' + (y - 29) + '" width="132" height="58" rx="16"/><rect class="own" x="' + (x - 60) + '" y="' + (y - 23) + '" width="120" height="46" rx="11" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2"/><text class="mono own" x="' + x + '" y="' + (y + 8.500) + '" text-anchor="middle" style="font-size:24px;font-weight:700;fill:' + c[2] + '">' + q + '</text></g>', KP(o)); };
    var eq = function (x, y, ok, o) { return part('<g class="own"><circle cx="' + x + '" cy="' + y + '" r="18" fill="' + (ok ? '#8A97AF' : '#3F74C4') + '"/><path d="M' + (x - 7) + ',' + (y - 4.500) + ' h14 M' + (x - 7) + ',' + (y + 4.500) + ' h14' + (ok ? '' : ' M' + (x + 5) + ',' + (y - 10) + ' l-10,20') + '" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/></g>', KP(Object.assign({ now: [] }, o))); };
    s += t.txt(290, 122, 'Goes in', { on: 0 }, { a: 'middle', c: 'k' }) + t.txt(992, 122, 'Comes out', { on: 0 }, { a: 'middle', c: 'k' });
    F.forEach(function (q, i) { s += k.file(q[3], 140, q[0], { on: 0, now: ['1@' + (i < 2 ? 'in' : 'out')].concat(i ? [] : ['6@file']) }, { w: W, icon: q[1] }).s; });
    s += t.ar('M492,166 H514', [528, 166], { on: 0 }, NAVY, { w: 3 }) + t.ar('M752,166 H770', [784, 166], { on: 0 }, NAVY, { w: 3 });
    s += G.task('compileJava', CX, 166, '', { on: 0, off: '5@date', now: [] }) + G.task('compileJava', CX, 166, 'uptodate', { on: 5, off: '6@task', now: ['5@skips'], wait: '@date' }) + G.task('compileJava', CX, 166, 'run', { on: 6, now: ['6@runs'], wait: '@task' });
    // the codes: made, kept, made again
    F.forEach(function (q, i) { var w = '@fingerprint+' + i * 180;
      s += t.ar('M' + cx(i) + ',198 V214', [cx(i), 226], { on: 1, wait: w }, '#7E8DA8', { a: 90 }) + chip(cx(i), 254, q[2], { on: 1, off: 4, now: ['1@fingerprint', '2@code'], wait: w });
      s += chip(cx(i), 254, q[2], { on: 4, off: i ? 99 : '6@code', now: ['4@calculates', '5@codes'], wait: '@calculates+' + i * 120 }) + chip(cx(i), 418, q[2], { on: 3, now: ['3@codes'], wait: 0 }, ['#FFFFFF', '#A9B5CD', '#1F2A44'], 'k16' + i) + eq(cx(i), 330, 1, { on: 4, off: i ? 99 : '6@code', wait: '@compares' }); });
    s += chip(cx(0), 254, '3e6d', { on: 6, now: ['6@different'], wait: '@code' }, ['#3F74C4', '#2E5FA8', '#FFFFFF']) + eq(cx(0), 330, 0, { on: 6, wait: '@different' });
    var drawer = part('<rect class="hl" x="77" y="361" width="1126" height="112" rx="22"/><g class="own"><rect x="84" y="368" width="1112" height="98" rx="16" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="2"/><rect x="96" y="380" width="1088" height="74" rx="10" fill="#F4F7FC" stroke="#B4C3DD" stroke-width="1.4"/></g>' + mono(CX - 48, 412, '.gradle', 23, 'font-weight:700') + text(CX, 442, 'Codes of the last build', { a: 'middle', s: T20 }), KP({ on: 3, now: ['3@keeps'], wait: 0 }));
    s = s.replace(/(<g class="part[^>]*><g class="in"><g id="k160">)/, drawer.replace(/\$/g, '$$$$') + '$1');
    s += t.txt(CX, 262, 'Now', { on: 4, wait: '@calculates' }, { a: 'middle', s: 'font-weight:650' });
    // what a fingerprint is; then the letter that changes
    s += k.duoI('source', 300, 500, 680, 'A fingerprint', 'A short code from the content of the file', { on: 2, off: 5, now: ['2@fingerprint'], wait: 0 }, {}, { on: 2, off: 5, wait: '@content' });
    s += k.duo(300, 500, 680, 'All codes are the same', 'The task is up to date, and Gradle skips it', { on: 5, off: 6, now: ['5@same'], wait: 0 }, '#7FA487', {}, { on: 5, off: 6, wait: '@date' });
    var ed = function (w, o, kind) { return t.src(306, 578, 668, 3, '/** ' + w + ' price of one flight: the ticket ...', o, kind); };
    s += t.ide(300, 494, 680, 116, 'Fare.java', { on: 6, now: [], wait: 0 }).replace(/#7A7E85/g, '#9AA0A8') + ed('The', { on: 6, off: '6@changes', now: [], wait: 0 }) + ed('<tspan style="fill:#FFD37A;font-weight:700">t</tspan>he', { on: 6, now: ['6@changes'], wait: '@changes' });
    s += t.txt(CX, 634, 'Example codes', { on: 1, wait: '@fingerprint' }, { a: 'middle', c: 'k', s: 'font-size:20px' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { F.forEach(function (q, i) { if (mv && n === 3) { var u = L(3, '@keeps', 0) + i * 120; k.fly('k16' + i, mv, [[0, [0, -164], 0], [u, [0, -164], 0], [u + 60, [0, -164], 1, E], [u + 700, [0, 0], 1]]); } else k.see('k16' + i, n > 2); }); }) };
  };

  // step 17: a new test, and only two tasks run
  S[17] = function () {
    k.dir = 'cloudbird';
    var s = '', X = 96, W = 590, A = graph(), y = function (i) { return 170 + i * 33; }, z = function (i) { return 424 + i * 33; }, Q = '<tspan style="fill:#C77DBB">@Test</tspan>', V = D.k('void') + ' ';
    s += t.ide(X, 104, W, 254, 'FareTest.java', { on: 0, now: ['1@test'] }, 'in short');
    [[Q, 0], [V + D.f('twoBags') + '() { ... }', 0], [Q, 1], [V + D.f('noBag') + '() {', 1], ['    ' + D.f('assertEquals') + '(' + D.n('120') + ', Fare.total(' + D.n('120') + ', ' + D.n('0') + '));', 1], ['}', 1]].forEach(function (q, i) { s += t.src(X + 8, y(i) + 6, W - 16, [8, 9, 13, 14, 15, 16][i], q[0], q[1] ? { on: 1, wait: '@second', now: i === 4 ? ['1@costs', '2@tests'] : [] } : { on: 0, now: [] }, q[1] ? 'add' : ''); });
    s += k.duoI('cloudbird', X, 376, W, 'The app', 'It did not change', { on: 2, off: 3, now: ['2@app'], wait: '@app' }, {}, { on: 2, off: 3, wait: '@change' }) + k.duoI('test', X, 494, W, 'FareTest.java', 'Only this file changed', { on: 2, off: 3, now: ['2@file'], wait: '@file' }, {}, { on: 2, off: 3, wait: '@changed' });
    s += t.term(X, 372, W, 272, 'Leo’s terminal', { on: 3, now: [], wait: 0 }) + t.cmd(X + 12, z(0) + 8, W - 24, '$ ./gradlew build --console=plain', { on: 3, now: ['3@builds'], wait: 0 });
    s += G.out(X + 12, z(1) + 8, W - 24, [[task('compileJava', 'UP-TO-DATE'), { on: 3, wait: '@compile', now: ['3@compile'] }], [task('jar', 'UP-TO-DATE'), { on: 3, wait: '@jar', now: ['3@jar'] }], [task('compileTestJava'), { on: 4, wait: '@compiles', now: ['4@compiles'] }], [task('test'), { on: 4, wait: '@runs', now: ['4@runs'] }], [R.test[1], { on: 4, wait: '@runs+300', now: ['6@two'] }]], 33);
    s += ways(A); var at = { compileJava: '3@date', jar: '3@jar', compileTestJava: '4@compiles', test: '4@runs' };
    WORK.forEach(function (n, i) { var q = at[n].split('@'), up = i < 2; s += A.card(n, '', { on: 0, off: at[n], now: [] }) + A.card(n, up ? 'uptodate' : 'run', { on: +q[0], wait: '@' + q[1], off: up ? 99 : 5, now: [at[n]].concat(up ? ['6@out'] : []) }) + (up ? '' : A.card(n, 'done', { on: 5, now: ['5@tests'], wait: 0 })); });
    return { s: s, dy: 0 };
  };

  // step 18: settings, scripts, work
  S[18] = function () {
    k.dir = 'cloudbird';
    var s = '', X = [96, 468, 840], W = 344, T = ['Read the settings', 'Read the scripts', 'Do the work'], at = ['2@reads', '3@reads', '4@work'], y = function (i) { return 428 + i * 34; };
    T.forEach(function (q, i) { var w = [0, '@second', '@third'][i], n = i + 2 - (i ? 0 : 1);
      s += part('<rect class="sheet" x="' + X[i] + '" y="104" width="' + W + '" height="60" rx="15"/>' + text(X[i] + 62, 142, q, B), KP({ on: 1, wait: '@three+' + i * 220, off: [2, '3@second', '4@third'][i], now: [] }));
      s += part('<rect class="hl" x="' + (X[i] - 7) + '" y="97" width="' + (W + 14) + '" height="244" rx="22"/><rect class="sheet" x="' + X[i] + '" y="104" width="' + W + '" height="230" rx="15"/>' + text(X[i] + 62, 142, q, B), KP({ on: i + 2, wait: w, now: [at[i]].concat(i === 1 ? ['5@script', '6@reads', '7@line'] : []) })) + k.num(X[i] + 34, 134, i + 1, { on: 1, wait: '@three+' + i * 220 }); });
    s += k.duoI('shell', 300, 420, 680, 'One command: ./gradlew build', 'It goes through all three phases', { on: 0, off: 5, now: ['1@phases'] });
    s += [0, 1].map(function (i) { return t.ar('M' + (X[i] + W + 2) + ',134 h12', [X[i] + W + 26, 134], { on: 1, now: [], wait: '@order' }, NAVY, { w: 3 }); }).join('');
    s += k.file(X[0] + 24, 176, 'settings.gradle', { on: 2, now: [], wait: '@settings' }, { icon: 'settings', w: 296 }).s + part(k.folderSign(X[0] + 60, 274, 50) + mono(X[0] + 100, 282, 'app/', 23, 'font-weight:700'), KP({ on: 2, now: [], wait: '@folders' }));
    s += k.file(X[1] + 24, 176, 'app/build.gradle', { on: 3, now: [], wait: '@scripts' }, { icon: 'gradle', w: 296 }).s;
    // the small graph
    s += part('<g class="own" transform="translate(' + (X[1] + 172) + ' 280)"><path d="M-104,0 L-34,-22 H42 L104,0 M-104,0 L4,24 L104,0" fill="none" stroke="#7E8DA8" stroke-width="3"/>' + [[-104, 0], [-34, -22], [42, -22], [4, 24], [104, 0]].map(function (q) { return '<rect x="' + (q[0] - 21) + '" y="' + (q[1] - 12) + '" width="42" height="24" rx="7" fill="#fff" stroke="#3F74C4" stroke-width="2.600"/>'; }).join('') + '</g>', KP({ on: 3, now: [], wait: '@graph' }));
    WORK.forEach(function (n, i) { s += k.G18(n, X[2] + 16 + (i % 2) * 126 - 0, 168 + i * 40, i, at); });
    // the print line
    s += t.ide(X[2], 362, W, 152, 'app/build.gradle', { on: 5, off: 7, now: ['5@line'], wait: '@writes' }) + t.src(X[2] + 6, 446, W - 12, 16, D.f('println') + ' ' + D.s("'I read the"), { on: 5, off: 7, now: ['5@print'], wait: '@print' }, 'add') + t.src(X[2] + 6, 480, W - 12, ' ', D.s("        build script'"), { on: 5, off: 7, now: ['5@print'], wait: '@print' }, 'add');
    s += t.term(96, 362, 716, 250, 'Leo’s terminal', { on: 5, off: 7, now: [], wait: '@writes' }) + t.cmd(108, y(0), 692, k.idle(), { on: 5, off: '5@into', now: [], wait: '@writes' }) + t.cmd(108, y(0), 692, '$ ./gradlew build', { on: 5, off: 7, now: [], wait: '@into' }) + G.out(108, y(1), 692, [[R.print[0], { on: 5, off: 7, wait: '@text' }], [R.print[1], { on: 5, off: 7, wait: '@text', now: ['5@text', '6@before'] }], [R.print[2], { on: 5, off: 7, wait: '@tasks' }], [R.print[3], { on: 5, off: 7, wait: '@tasks', now: ['5@date'] }]], 34);
    s += t.tag('Before the first task', X[2] + W / 2, 560, { on: 6, off: 7, now: ['6@first'], wait: '@each' });
    // back to line 2
    s += G.line2(210, 372, 860, 'old', { on: 7, now: ['7@line'], wait: 0 }, 'bad') + part('<g></g>', { on: 7 });
    [['gradle build', '@stopped'], ['gradle wrapper', '@wrapper']].forEach(function (q, i) { var x = 210 + i * 440, w = 420; s += part('<rect class="hl hbad" x="' + (x - 6) + '" y="446" width="' + (w + 12) + '" height="82" rx="17"/><rect class="own" x="' + x + '" y="452" width="' + w + '" height="70" rx="12" fill="#15171A"/><text class="mono own" x="' + (x + 24) + '" y="495" style="font-size:24px;fill:#E9EBEE">' + q[0] + '</text>' + k.xmark(x + w - 34, 487), KP({ on: 7, now: ['7' + q[1]], wait: q[1] })); });
    s += t.tag('Phase 2 stops, so phase 3 never starts', 640, 574, { on: 7, now: ['7@stopped'], wait: '@each' });
    return { s: s, dy: 0 };
  };
  // one of the four tasks in the third field
  k.G18 = function (n, x, y, i) { var X = 840 + 172, Y = 184 + i * 39; return part('<g class="own"><rect x="' + (X - 148) + '" y="' + (Y - 17) + '" width="296" height="34" rx="9" fill="#FFFFFF" stroke="#8DA3C4" stroke-width="1.8"/>' + mono(X - 132, Y + 7, n, 20, 'font-weight:650') + '</g>', KP({ on: 4, now: [], wait: '@work' })) + part(k.tick(X + 124, Y), KP({ on: 5, off: 7, now: [], wait: '@tasks' })); };

  // step 19: the big picture, and the way of one command through it
  S[19] = function () {
    var s = '', H = [[96, 288, 'Describe'], [420, 408, 'Plan'], [864, 320, 'Work']];
    var field = function (i, now) { var q = H[i]; return part('<rect class="hl" x="' + (q[0] - 6) + '" y="94" width="' + (q[1] + 12) + '" height="532" rx="22"/><g class="own"><rect x="' + q[0] + '" y="100" width="' + q[1] + '" height="520" rx="17" fill="#F1F5FC" stroke="#9FB2D3" stroke-width="2"/></g>' + text(q[0] + q[1] / 2, 138, q[2], { a: 'middle', s: 'font-size:26px;font-weight:650' }), KP({ on: 0, now: now })); };
    var g = field(0, []) + field(1, []) + field(2, []), th = function (y, ic, a, b, o) { return part('<rect class="hl" x="106" y="' + (y - 6) + '" width="268" height="112" rx="17"/><rect class="sheet" x="112" y="' + y + '" width="256" height="100" rx="12"/>' + k.known(ic, 144, y + 50, 44) + (/\./.test(a) ? mono(174, y + 44, a, 20, 'font-weight:700') : text(174, y + 44, a, B)) + text(174, y + 74, b, { s: T20 }), KP(o)); };
    g += th(166, 'settings', 'settings.gradle', 'Which folders', { on: 0, now: ['2@settings'] }) + th(316, 'gradle', 'build.gradle', 'The project', { on: 0, now: ['2@script'] }) + th(466, 'java', 'Plugin java', 'The tasks', { on: 0, now: ['2@plugin'] });
    g += G.wrapper(438, 158, 372, G.OLD, { on: 0, now: ['3@wrapper'] });
    var A = G.graph({ compileJava: [624, 320], jar: [516, 430], compileTestJava: [716, 400], test: [716, 484], build: [624, 576] }, { h: 44, w: 192 }), c = function (n, w, now) { return G.task(n, A.pos[n][0], A.pos[n][1], '', { on: 0, now: now || [] }, { w: w, h: 44 }); };
    g += WAYS.map(function (q) { return A.arrow(q[0], q[1], { on: 0 }, '#7E8DA8'); }).join('') + c('compileJava', 164, ['3@graph']) + c('jar', 120, ['3@graph']) + c('compileTestJava', 192, ['3@graph']) + c('test', 120, ['3@graph']) + c('build', 120, ['3@graph']);
    [['compileJava', 'a41f', '4@compile'], ['compileTestJava', '58c0', '4@test'], ['test', '9b17', '4@test'], ['jar', 'c2e4', '4@pack']].forEach(function (q, i) { var y = 160 + i * 88;
      g += part('<rect class="hl" x="874" y="' + (y - 6) + '" width="300" height="86" rx="16"/><rect class="sheet" x="880" y="' + y + '" width="288" height="74" rx="11"/>' + mono(896, y + 45, q[0], 20, 'font-weight:700'), KP({ on: 0, now: [q[2]] })) + part('<rect class="own" x="' + 1090 + '" y="' + (y + 20) + '" width="66" height="34" rx="8" fill="#E8F0FC" stroke="#8DB0E4" stroke-width="1.6"/>' + mono(1099, y + 44, q[1], 20), KP({ on: 0, now: [] })) + part('<rect class="own" x="1086" y="' + (y + 16) + '" width="74" height="42" rx="11" fill="none" stroke="#4F8AEA" stroke-width="5"/>', KP({ on: 5, now: [], wait: '@fingerprints' })); });
    g += part('<rect class="hl" x="874" y="516" width="300" height="88" rx="16"/><g class="own"><rect x="880" y="522" width="288" height="76" rx="11" fill="#F1E9DF" stroke="#A8896A" stroke-width="2"/></g>' + k.known('package', 926, 560, 48) + mono(966, 568, 'app.jar', 24, 'font-weight:700'), KP({ on: 0, now: ['4@pack'] }));
    g += t.ar('M388,360 H402', [414, 360], { on: 0, now: [] }, NAVY, { w: 3.4 }) + t.ar('M832,360 H846', [858, 360], { on: 0, now: [] }, NAVY, { w: 3.4 });
    s += g + k.dot('m19', '#2F74DA');
    return { s: s, dy: 0, go: each(5, function (n, mv) { var u = n === 5 ? Math.max(1000, L(5, '@which', 0)) : L(1, '@one', 0); k.along('m19', n === 1 || n === 5 ? 'M240,216 V516 L624,212 V320 V576 L1024,200 V560' : 'M0,0 h1', mv && (n === 1 || n === 5), u, n === 1 ? 1500 : 2200); }) };
  };
})();
