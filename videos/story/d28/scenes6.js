/* Steps 20 to 23: the way to version 9, when to use Gradle, dos and don'ts, and the same day again. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, label = k.label, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, G = k.gradle, R = G.RUN, P = k.pr, T20 = 'font-size:20px;font-weight:600', GOOD = '#3F8F5F', BAD = '#B4553F';
  var mono = function (x, y, s, z, f) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '" style="font-size:' + (z || 20) + 'px;' + (f || '') + '">' + s + '</text>'; };

  // step 20: line 2, the wrapper, the build, the pull request
  S[20] = function () {
    k.dir = 'cloudbird';
    var s = '', X = 96, W = 520, RX = 640, RW = 544, off = '6@opens', y = function (i) { return 170 + i * 36; }, z = function (n, w, now, o) { return Object.assign({ on: n, wait: w, now: now || [], off: off }, o); };
    s += t.ide(RX, 104, RW, 146, 'app/build.gradle', z(0, 0, [])) + t.src(RX + 8, 178, RW - 16, 1, G.code('old')[0], z(0, 0)) + t.src(RX + 8, 214, RW - 16, 2, G.code('old')[1], { on: 0, off: '2@block', now: ['2@line'] }) + t.src(RX + 8, 214, RW - 16, 2, G.code('new')[1], z(2, '@block', ['2@block', '3@form']), 'add');
    // the terminal: the branch, the wrapper, the build; then the commit
    s += t.term(X, 104, W, 312, 'Leo’s terminal', z(2, 0)) + t.cmd(X + 12, y(0), W - 24, k.idle(), z(2, 0, [], { off: '2@makes' })) + G.version(X, 214, G.OLD, { on: 0, off: 2, now: ['1@eight'] }) + t.ar('M' + (X + 240) + ',253 h32', [X + 284, 253], { on: 1, off: 2, now: [], wait: '@version' }, NAVY, { w: 3.4 }) + G.version(X + 290, 214, G.NEW, { on: 1, off: 2, now: ['1@nine'], wait: '@version' }, 'ok');
    s += t.cmd(X + 12, y(0), W - 24, '$ git switch -c gradle-9', z(2, '@makes', ['2@branch'])) + t.cmd(X + 12, y(1), W - 24, '$ ./gradlew wrapper \\', z(3, '@wrapper', ['3@wrapper', '4@command'])) + t.cmd(X + 12, y(2), W - 24, '    --gradle-version 9.8.2', z(3, '@wrapper', ['3@wrapper', '4@version'])) + G.out(X + 12, y(3), W - 24, [[R.to9, z(3, '@runs')]]);
    s += t.cmd(X + 12, y(4), W - 24, '$ ./gradlew build', z(5, '@builds', ['5@builds'])) + G.out(X + 12, y(5), W - 24, [[R.get9, z(5, '@builds+250')], [R.ok9, z(5, '@green', ['5@green'])]], 36);
    // what the team wants, and why
    s += k.duoI('gradle', RX, 280, RW, 'The team wants version 9', 'Version 8 gets only critical repairs now', { on: 1, off: 3, now: ['1@nine'], wait: '@team' }, {}, { on: 1, off: 3, wait: '@because' });
    s += t.who('Leo', X + 48, 512, .92, z(2, 0, ['2@leo']), {}, 0) + k.duo(X + 110, 436, W - 110, 'The test and the print line', 'Leo takes them out again', { on: 2, off: '2@makes', now: ['2@changes'], wait: '@removes' }, C.BLUE[1]) + k.duo(X + 110, 436, W - 110, 'Leo makes a branch', 'main does not change yet', z(2, '@makes', ['2@branch'], { off: 6 }), C.BLUE[1]);
    s += k.duo(RX, 280, RW, 'Version 8 accepts this form too', 'So the command wrapper can run', { on: 3, off: 6, now: ['3@accepts'], wait: '@accepts' }, '#7FA487') + t.ok(RX + RW - 32, 308, { on: 3, off: 6, wait: '@accepts' });
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="398" width="' + (RW + 12) + '" height="132" rx="18"/><rect class="sheet" x="' + RX + '" y="404" width="' + RW + '" height="120" rx="13"/>' + text(RX + 24, 442, 'The address in the wrapper', B) + '<rect class="own" x="' + (RX + 24) + '" y="462" width="' + (RW - 48) + '" height="42" rx="9" fill="#E8F0FC"/>' + mono(RX + 40, 490, '.../gradle-', 21) + mono(RX + 40 + 11 * 12.6 + 76, 490, '-bin.zip', 21), KP({ on: 4, off: 6, now: ['4@address'], wait: 0 }));
    s += [['8.14.3', { on: 4, off: '4@address', wait: 0 }, '#8E3A26'], ['9.8.2', z(4, '@address', [], { off: 6 }), '#1F6B40']].map(function (q, i) { return part(mono(RX + 40 + 11 * 12.6 + (i ? 7 : 0), 490, q[0], 21, 'font-weight:700;fill:' + q[2]), KP(Object.assign({ now: [] }, q[1]))); }).join('');
    // the commit
    s += t.term(X, 436, 640, 186, 'Leo’s terminal', { on: 6, off: off, now: [], wait: 0 }) + t.cmd(X + 12, 502, 616, '$ git commit -am "Move to Gradle 9"', { on: 6, off: off, now: ['6@commit'], wait: 0 }) + G.out(X + 12, 538, 616, [[' 2 files changed', { on: 6, off: off, wait: '@commit' }]]) + t.cmd(X + 12, 574, 616, '$ git push -u origin gradle-9', { on: 6, off: off, now: ['6@pushes'], wait: '@pushes' });
    // the pull request, large
    var q = { on: 6, wait: '@opens' }, f = { title: 'Move to Gradle 9', no: 48, repo: 'cloudbird / cloudbird', by: 'leo', commits: 1, from: 'gradle-9' }, LX = 120, LW = 716;
    s += P.page(96, 104, 1088, 394, Object.assign({ now: ['6@pull'] }, q), f) + P.state(96, 104, 'Merged', { on: 7, wait: '@merges', now: [] });
    s += P.file(LX, 254, LW, 110, 'app/build.gradle', Object.assign({ now: [] }, q), { plus: 1, minus: 1 }) + P.line(LX, 312, LW, 2, '', "sourceCompatibility = '21'", 'del', Object.assign({ now: ['6@two'] }, q)) + P.line(LX, 344, LW, '', 2, "java { sourceCompatibility = '21' }", 'add', Object.assign({ now: ['6@two'] }, q));
    s += P.file(LX, 376, LW, 110, 'gradle-wrapper.properties', Object.assign({ now: [] }, q), { plus: 1, minus: 1 }) + P.line(LX, 434, LW, 4, '', 'distributionUrl=.../gradle-8.14.3-bin.zip', 'del', Object.assign({ now: ['6@two'] }, q)) + P.line(LX, 466, LW, '', 4, 'distributionUrl=.../gradle-9.8.2-bin.zip', 'add', Object.assign({ now: ['6@two'] }, q));
    s += P.side(866, 262, 292, 'Reviewers', 'Nina', '', Object.assign({}, q), { on: 7, now: ['7@nina'], wait: '@nina' }) + P.event(852, 392, 320, 'Nina', 'approved', 'ok', { on: 7, now: ['7@reads'], wait: '@reads' }) + P.event(852, 446, 320, 'Nina', 'merged it', 'merge', { on: 7, now: ['7@merges'], wait: '@merges' });
    ['Leo', 'Nina', 'The team'].forEach(function (n, i) { var x = 96 + i * 372; s += part('<rect class="hl" x="' + (x - 6) + '" y="512" width="356" height="106" rx="18"/><rect class="sheet" x="' + x + '" y="518" width="344" height="94" rx="13"/>' + k.known('laptop', x + 50, 565, 56) + text(x + 94, 557, n, B) + text(x + 94, 591, 'Gradle 9.8.2', { c: 'k' }) + k.tick(x + 312, 565), KP({ on: 7, now: ['7@laptop'], wait: '@laptop+' + i * 160 })); });
    return { s: s, dy: 0 };
  };

  // step 21: three questions
  S[21] = function () {
    var s = '', X = 146, W = 470, RX = 700, RW = 484, Y = [112, 272, 432], Q = [['One file, and no library?', 'For example Fare.java', '2@one'], ['Libraries, tests, more people?', 'For example Cloudbird', '3@libraries'], ['Does it use Maven already?', 'Look for the file pom.xml', '4@maven']];
    Q.forEach(function (q, i) { s += k.num(112, Y[i] + 47, i + 1, { on: 0 }) + k.duo(X, Y[i], W, q[0], q[1], { on: 0, now: [q[2]] }, C.BLUE[1]); if (i) s += part('<path class="rule" d="M96,' + (Y[i] - 33) + ' H1184"/>', KP({ on: 0 })); });
    var go = function (i, o) { return t.ar('M' + (X + W + 8) + ',' + (Y[i] + 47) + ' H' + (RX - 22), [RX - 10, Y[i] + 47], Object.assign({ now: [] }, o), NAVY, { w: 3 }); };
    s += go(0, { on: 2, wait: '@compiler' }) + k.duoI('java', RX, Y[0], RW, 'The compiler alone is enough', '', { on: 2, now: ['2@compiler'], wait: '@compiler' }) + part('<rect class="own" x="' + (RX + 94) + '" y="' + (Y[0] + 50) + '" width="190" height="34" rx="8" fill="#15171A"/>' + '<text class="mono own" x="' + (RX + 106) + '" y="' + (Y[0] + 74) + '" style="font-size:20px;fill:#E9EBEE"><tspan fill="#3FD36B">javac</tspan> Fare.java</text>', KP({ on: 2, now: [], wait: '@alone' }));
    s += go(1, { on: 3, wait: '@use' }) + k.duoI('gradle', RX, Y[1], RW, 'Use a build tool', 'Gradle, with ./gradlew', { on: 3, now: ['3@tool'], wait: '@use' });
    s += go(2, { on: 4, wait: '@similar' }) + k.duoI('package', RX, Y[2], RW, 'Stay with Maven', 'It does a similar job', { on: 4, now: ['4@job'], wait: '@similar' }, {}, { on: 4, wait: '@job' });
    s += k.duoI('phone', 330, 558, 620, 'Android apps', 'Gradle is the usual tool', { on: 5, now: ['5@android'], wait: '@android' }, {}, { on: 5, wait: '@usual' });
    return { s: s, dy: -8 };
  };

  S[22] = function () {
    var s = k.dos([
      ['Type ./gradlew', 'The project chooses the version', 2, '@type', '@project'],
      ['Commit all four files', 'Without one, some laptop cannot start it', 3, '@commit', '@without'],
      ['Write the checksum of Gradle', 'A fingerprint: a changed file is refused', 4, '@write', '@fingerprint']], [
      ['Build with the Gradle of your laptop', 'It can have the wrong version', 5, '@build', '@wrong'],
      ['Type clean before each build', 'It deletes results that Gradle can use', 6, '@type', '@deletes'],
      ['Skip the note at the end', 'It tells what the next version refuses', 7, '@skip', '@tells']]);
    s += k.duoI('gradle', 652, 120, 532, 'For each project with Gradle', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' });
    return { s: s, dy: 0 };
  };

  // step 23: the same day with the wrapper, and the turn of the viewer
  S[23] = function () {
    k.dir = '~';
    var s = '', X = 96, W = 580, RX = 700, RW = 484, y = function (i) { return 170 + i * 35; }, d = k.pen28;
    s += t.term(X, 104, W, 268, 'Leo’s terminal', { on: 2, now: [], wait: 0 }) + part('<rect class="hl" x="' + (X - 7) + '" y="97" width="' + (W + 14) + '" height="282" rx="21"/><rect class="sheet" x="' + X + '" y="104" width="' + W + '" height="268" rx="15"/><g class="own">' + d.disc(X + 150, 238, 92, '#F4F7FC', 5, '#2C4273') + d.many(12, function (q) { var a = q * Math.PI / 6; return d.line('M' + (X + 150 + 78 * Math.sin(a)) + ' ' + (238 - 78 * Math.cos(a)) + 'L' + (X + 150 + 68 * Math.sin(a)) + ' ' + (238 - 68 * Math.cos(a)), '#2C4273', 4); }) + d.line('M' + (X + 150) + ' 238v-60', '#2C4273', 6) + d.line('M' + (X + 150) + ' 238h-42', '#2C4273', 8) + d.disc(X + 150, 238, 7, '#2C4273', 0) + '</g>' + text(X + 280, 228, 'The same day', { s: 'font-size:28px;font-weight:650' }) + text(X + 280, 266, 'It starts one more time', { c: 'k' }), KP({ on: 0, off: 2, now: ['1@time'] }));
    s += t.cmd(X + 12, y(0), W - 24, '$ git clone \\', { on: 2, now: ['2@clones'], wait: 0 }) + t.cmd(X + 12, y(1), W - 24, '    https://github.com/example/cloudbird', { on: 2, now: ['2@clones'], wait: 0 }) + t.cmd(X + 12, y(2), W - 24, '$ cd cloudbird', { on: 2, now: [], wait: '@project' });
    k.dir = 'cloudbird'; s += t.cmd(X + 12, y(3), W - 24, '$ ./gradlew build', { on: 2, now: ['2@gradlew'], wait: '@types' }) + G.out(X + 12, y(4), W - 24, [[R.get9, { on: 3, wait: '@gets', now: ['3@gets'] }], [R.ok9, { on: 3, wait: '@green', now: ['3@green'] }]], 35);
    s += t.who('Leo', RX + 50, 186, .95, { on: 0, now: ['1@leo', '4@leo'] }, {}, 0) + k.duo(RX + 114, 104, RW - 114, 'Leo', 'Now with the wrapper', { on: 0, off: '4@leo', now: ['1@day'] }, C.BLUE[1]) + k.duo(RX + 114, 104, RW - 114, 'In the morning', 'Leo helps the team', { on: 4, now: ['4@morning'], wait: '@leo' }, '#7FA487');
    var guide = function (o) { return part('<rect class="hl" x="' + (RX - 6) + '" y="220" width="' + (RW + 12) + '" height="158" rx="18"/><rect class="sheet" x="' + RX + '" y="226" width="' + RW + '" height="146" rx="14"/>' + k.head(RX, 226, RW, 'document', 'README, the guide', '#EDF1F8') + '<rect class="own" x="' + (RX + 24) + '" y="296" width="' + (RW - 48) + '" height="52" rx="10" fill="#EDF1F8"/>' + mono(RX + 42, 330, './gradlew build', 24, 'font-weight:700'), KP(o)); };
    s += guide({ on: 1, off: 5, now: ['1@wrapper'], wait: '@wrapper' }) + guide({ on: 6, now: ['7@guide'], wait: 0 });
    // the cure of the opening, small, and the two halves of the idea
    s += part('<g class="own" transform="translate(' + (RX + 8) + ' 234) scale(.62)">' + '<g transform="translate(0 -20)">' + k.screw(d, 0, 0, 'wood') + k.screw(d, 0, 0, 'cross') + k.screw(d, 0, 0, 'tipC') + k.screw(d, 0, 0, 'headG') + '</g></g>', KP({ on: 5, off: 6, now: [], wait: 0 })) + k.duo(RX + 244, 250, 240, 'One Gradle', 'For each person', { on: 5, off: 6, now: ['5@same'], wait: '@wrapper' }, '#7FA487') + k.duo(RX + 244, 380, 240, 'Fewer tasks', 'Only necessary', { on: 5, off: 6, now: ['5@necessary'], wait: '@tasks' }, '#7FA487');
    s += part('<rect x="96" y="396" width="1088" height="226" rx="14" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(126, 442, 'Your turn', { s: 'font-size:28px;font-weight:650' }), KP({ on: 6, wait: 0 }));
    s += k.num(142, 492, 1, { on: 6, wait: '@open' }) + t.txt(174, 500, 'Open one of your projects, and look for the file', { on: 6, now: ['6@look'], wait: '@open' }) + part('<g class="own"><rect x="712" y="470" width="116" height="42" rx="9" fill="#15171A"/><text class="mono" x="728" y="498" style="font-size:20px;fill:#E9EBEE">gradlew</text></g>', KP({ on: 6, now: [], wait: '@file' }));
    s += k.num(142, 562, 2, { on: 7, wait: '@not' }) + t.txt(174, 570, 'It is not there? Make the wrapper, and change the guide to', { on: 7, now: ['7@make'], wait: '@not' }) + part('<g class="own"><rect x="826" y="540" width="214" height="42" rx="9" fill="#15171A"/><text class="mono" x="842" y="568" style="font-size:20px;fill:#E9EBEE">./gradlew build</text></g>', KP({ on: 7, now: [], wait: '@guide' }));
    return { s: s, dy: 0 };
  };
})();
