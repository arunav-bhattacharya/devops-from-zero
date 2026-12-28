/* Steps 6 to 10: the compiler, the build tool, the wrapper, Nina makes it, and the same laptop gets green. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, label = k.label, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, G = k.gradle, E = 'cubic-bezier(.45,0,.2,1)', T20 = 'font-size:20px;font-weight:600', GOOD = '#3F8F5F', BAD = '#B4553F';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var mono = function (x, y, s, z, f) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '" style="font-size:' + (z || 20) + 'px;' + (f || '') + '">' + s + '</text>'; };

  // step 6: Fare.java, the compiler, Fare.class
  S[6] = function () {
    var s = '', Y = 130, H = 236, CX = 640, bytes = ['ca fe ba be 00', '00 41 00 15 0a', '00 02 00 03 07', '00 04 0c 00 05'];
    s += t.ide(96, Y, 420, H, 'Fare.java', { on: 0, now: ['1@files', '2@file', '4@file'] }, 'in short') + [[5, D.k('static final int') + ' BAG = ' + D.n('25') + ';', ['1@amount']], [8, D.k('return') + ' ticket + bags * BAG;', ['1@ticket']]].map(function (q, i) { return t.src(104, Y + 104 + i * 56, 404, q[0], q[1], { on: 0, now: q[2] }); }).join('');
    s += t.tag('People write it, people can read it', 306, 404, { on: 2, now: ['2@read'], wait: '@write' });
    // the machine
    s += part('<rect class="hl" x="547" y="' + (Y + 21) + '" width="186" height="190" rx="24"/><g class="own"><rect x="554" y="' + (Y + 28) + '" width="172" height="176" rx="18" fill="' + k.twoTone('#3F74C4') + '"/><rect x="572" y="' + (Y + 48) + '" width="136" height="84" rx="10" fill="#fff" fill-opacity=".16"/><path d="M600,' + (Y + 90) + ' h70 m-16,-14 l16,14 l-16,14" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><text x="640" y="' + (Y + 174) + '" text-anchor="middle" style="font-size:25px;font-weight:650;fill:#fff">Compiler</text></g>', KP({ on: 4, now: ['4@compiler', '5@compile'], wait: '@compiler' }));
    s += t.ar('M524,' + (Y + 116) + ' h14', [550, Y + 116], { on: 4, now: [], wait: '@compiler' }, NAVY, { w: 3 }) + t.ar('M732,' + (Y + 116) + ' h14', [760, Y + 116], { on: 4, now: [], wait: '@form' }, NAVY, { w: 3 });
    s += part('<rect class="hl" x="757" y="' + (Y - 7) + '" width="434" height="' + (H + 14) + '" rx="21"/><rect class="sheet" x="764" y="' + Y + '" width="420" height="' + H + '" rx="14"/>' + k.head(764, Y, 420, 'java', 'Fare.class', '#EDF1F8') + bytes.map(function (b, i) { return mono(850, Y + 92 + i * 38, b, 24, 'fill:#4A5670'); }).join(''), KP({ on: 4, now: ['4@form'], wait: '@form' }));
    s += part('<rect class="sheet" x="764" y="' + Y + '" width="420" height="' + H + '" rx="14"/>' + k.known('java', 974, Y + 88, 88) + text(974, Y + 172, 'Java runs only its own form', { a: 'middle', s: 'font-weight:650' }) + text(974, Y + 206, 'A form for machines', { a: 'middle', c: 'k' }), KP({ on: 3, off: 4, now: ['3@java'], wait: '@java' }));
    s += t.tag('Java runs it', 974, 404, { on: 4, now: [], wait: '@form' }) + t.ok(1068, 390, { on: 4, now: [], wait: '@form' }) ;
    s += t.tag('Compile', 640, 404, { on: 4, now: ['4@compile'], wait: '@name' });
    // what this file does, and the change that needs the compiler again
    s += part('<rect class="hl" x="90" y="454" width="1100" height="76" rx="17"/><rect class="sheet" x="96" y="460" width="1088" height="64" rx="12"/>' + k.known('cloudbird', 136, 492, 42) + text(174, 500, 'An example', { c: 'k' }) + text(320, 500, '120 dollars, and 25 dollars for each of 2 bags', B) + text(1160, 500, '170 dollars', { a: 'end', s: 'font-size:28px;font-weight:700' }), KP({ on: 1, now: ['1@price'], wait: '@price' }));
    s += k.duo(96, 550, 420, 'The code changes', 'A new Fare.java', { on: 5, now: ['5@change'], wait: '@change' }, C.BLUE[1]) + t.ar('M526,597 H' + (764 - 24), [752, 597], { on: 5, now: [], wait: '@somebody' }, NAVY, { w: 3 }) + t.txt(640, 582, 'Compile again', { on: 5, wait: '@somebody' }, { a: 'middle', s: 'font-weight:650' }) + k.duo(764, 550, 420, 'A new Fare.class', 'Each time', { on: 5, now: ['5@again'], wait: '@compile' }, C.BLUE[1]);
    s += k.dot('m6', '#2F74DA', 'source');
    return { s: s, dy: 0, go: each(5, function (n, mv) { k.along('m6', 'M500,' + (Y + 116) + ' H780', mv && (n === 4 || n === 5), n === 4 ? L(4, '@translates', 0) : n === 5 ? L(5, '@compile', 0) - 200 : 0, 1500); }) };
  };

  // step 7: four jobs by hand, or one command
  S[7] = function () {
    k.dir = 'cloudbird';
    var s = '', X = 146, W = 500, Y = function (i) { return 124 + i * 118; }, J = [['package', 'Get the library', 'Code from other people', '1@library', '1@somebody'], ['source', 'Compile the app', 'Fare.java to Fare.class', 0, 0], ['test', 'Compile and run the tests', 'Is the price correct?', '2@tests', '2@run'], ['package', 'Pack all files', 'One package: app.jar', '3@files', '3@package']], RX = 720, RW = 464, when = [[1, '@library'], [0, 0], [2, 0], [3, '@files']];
    J.forEach(function (q, i) { var o = { on: when[i][0], wait: when[i][1] };
      s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (Y(i) - 6) + '" width="' + (W + 12) + '" height="106" rx="17"/><rect class="sheet" x="' + X + '" y="' + Y(i) + '" width="' + W + '" height="94" rx="12"/>' + k.known(q[0], X + 48, Y(i) + 47, 56, i === 1 ? { c: '#3F74C4' } : 0) + text(X + 94, Y(i) + 40, q[1], B) + text(X + 94, Y(i) + 74, q[2], { c: 'k' }), KP(Object.assign({ now: q[3] ? [q[3]] : ['1@compile'] }, o)));
      s += part('<g class="own"><rect x="' + X + '" y="' + Y(i) + '" width="' + W + '" height="94" rx="12" fill="none" stroke="' + GOOD + '" stroke-width="3"/></g>' + k.tick(X + W - 32, Y(i) + 47), KP({ on: 5, now: [], wait: '@does+' + (300 + i * 330) }));
      s += k.num(112, Y(i) + 47, i + 1, { on: 4, wait: '@order' }); });
    s += part('<g class="own"><rect x="' + X + '" y="' + Y(2) + '" width="' + W + '" height="94" rx="12" fill="none" stroke="' + BAD + '" stroke-width="3" stroke-dasharray="10 8"/></g>' + k.xmark(X + W - 32, Y(2) + 47), KP({ on: 4, off: '5@build', now: [], wait: '@forgets' }));
    // at the right: the library, the package, the work by hand, the tool
    s += part('<rect class="sheet" x="' + RX + '" y="124" width="' + RW + '" height="212" rx="14"/>' + k.known('cloudbird', RX + 78, 204, 84) + text(RX + 150, 192, 'Cloudbird', { s: 'font-size:28px;font-weight:650' }) + text(RX + 150, 226, 'Compile is only one job', { c: 'k' }) + text(RX + RW / 2, 306, 'What else must a build do?', { a: 'middle', s: 'font-weight:650' }), KP({ on: 0, off: 3, now: ['1@one'] }));
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="117" width="' + (RW + 14) + '" height="226" rx="21"/><rect class="sheet" x="' + RX + '" y="124" width="' + RW + '" height="212" rx="14"/>' + k.known('package', RX + 110, 216, 104) + mono(RX + 58, 310, 'app.jar', 24, 'font-weight:700') + '<path d="M' + (RX + 188) + ',216 h64 m-13,-11 l13,11 l-13,11" fill="none" stroke="#2C4273" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(' + (RX + 280) + ' 158)">' + k.rack(156, 112, '', '') + '</g>' + text(RX + 358, 310, 'The server', { a: 'middle', s: 'font-weight:650' }), KP({ on: 3, off: '5@build', now: ['3@jar'], wait: '@package' }));
    s += t.who('Leo', RX + 52, 460, .95, { on: 4, off: '5@build', now: ['4@person'], wait: '@hand' }, {}, 0) + k.duo(RX + 118, 376, RW - 118, 'By hand', 'Four jobs, many commands', { on: 4, off: '5@build', now: ['4@hand'], wait: '@hand' }, '#C07F6E') + k.duo(RX, 494, RW, 'One job is forgotten', 'Nobody ran the tests', { on: 4, off: '5@build', now: ['4@forgets'], wait: '@forgets' }, '#C07F6E');
    s += part('<rect class="own" x="' + (X - 62) + '" y="104" width="' + (W + 84) + '" height="488" rx="22" fill="none" stroke="#02303A" stroke-width="4"/>', KP({ on: 5, now: [], wait: '@build' })) + part('<rect class="hl" x="' + (RX - 7) + '" y="117" width="' + (RW + 14) + '" height="134" rx="21"/><rect class="sheet" x="' + RX + '" y="124" width="' + RW + '" height="120" rx="14"/>' + k.known('gradle', RX + 70, 184, 84) + text(RX + 134, 176, 'Gradle', { s: 'font-size:32px;font-weight:700' }) + text(RX + 134, 212, 'A build tool', { c: 'k' }), KP({ on: 5, now: ['5@tool', '6@gradle'], wait: '@build' }));
    s += t.term(RX, 268, RW, 100, 'Terminal', { on: 5, now: [], wait: '@does' }) + t.cmd(RX + 12, 338, RW - 24, '$ gradle build', { on: 5, now: ['5@command'], wait: '@does' }) + t.txt(RX + RW / 2, 408, 'One command, all four jobs', { on: 5, wait: '@command' }, { a: 'middle', s: 'font-weight:650;fill:#3F7A54' });
    [['java', 'Java', '@java'], ['kotlin', 'Kotlin', '@kotlin'], ['phone', 'Android', '@android']].forEach(function (q, i) { var x = RX + i * 160; s += part('<rect class="hl" x="' + (x - 6) + '" y="434" width="156" height="160" rx="19"/><rect class="sheet" x="' + x + '" y="440" width="144" height="148" rx="13"/>' + k.known(q[0], x + 72, 498, 70) + text(x + 72, 568, q[1], { a: 'middle', s: 'font-weight:650' }), KP({ on: 6, now: ['6' + q[2]], wait: q[2] })); });
    return { s: s, dy: 6 };
  };

  // step 8: the four files, the address, and the way of one command
  S[8] = function () {
    var s = '', X = 96, W = 440, RX = 572, RW = 612, y = function (i) { return 172 + i * 57; };
    s += k.folder(X, 104, W, 482, 'cloudbird', { on: 0, now: ['1@project'] });
    var f = function (i, dx, name, o, ic, w) { return k.file(X + 20 + dx, y(i), name, Object.assign({ now: [] }, o), { icon: ic, w: w }).s; };
    var dir = function (i, dx, name, o) { return part(k.folderSign(X + 46 + dx, y(i) + 26, 42) + mono(X + 78 + dx, y(i) + 33, name, 21, 'font-weight:650'), KP(Object.assign({ now: [] }, o))); };
    s += dir(0, 0, 'app/', { on: 0 }) + f(1, 0, 'settings.gradle', { on: 0 }, 'settings');
    var n4 = ['4@script', '5@script'];
    s += f(2, 0, 'gradlew', { on: 2, wait: '@four', now: n4 }, 'shell') + f(3, 0, 'gradlew.bat', { on: 2, wait: '@four+250' }, 'shell') + dir(4, 0, 'gradle/wrapper/', { on: 2, wait: '@four+500' }) + f(5, 34, 'gradle-wrapper.properties', { on: 2, wait: '@four+650', now: ['3@one'] }, 'settings') + f(6, 34, 'gradle-wrapper.jar', { on: 2, wait: '@four+900' }, 'package');
    s += t.tag('The wrapper: four small files', X + W / 2, 618, { on: 2, off: 7, now: ['2@wrapper'], wait: '@four+900' });
    // why: the two versions; then the address
    s += t.who('Leo', RX + 52, 208, .92, { on: 0, off: 3, now: ['1@leo'] }, {}, 0) + t.who('Nina', RX + 52, 326, .92, { on: 0, off: 3, now: ['1@nina'] }, {}, 0) + k.duo(RX + 118, 120, RW - 118, 'Leo', 'Gradle 9.8.2', { on: 0, off: 3, now: [] }, C.BLUE[1]) + k.duo(RX + 118, 238, RW - 118, 'Nina', 'Gradle 8.14.3', { on: 0, off: 3, now: [] }, C.BLUE[1]) + t.tag('The project itself must name one version', RX + RW / 2, 390, { on: 1, off: 3, now: ['1@name'], wait: '@project' });
    s += t.ide(RX, 104, RW, 118, 'gradle-wrapper.properties', { on: 3, off: 7, now: ['3@important'], wait: 0 }, 'in short') + t.src(RX + 12, 190, RW - 24, 4, 'distributionUrl=.../gradle-<tspan style="fill:#FFD37A;font-weight:700">8.14.3</tspan>-bin.zip', { on: 3, off: 7, now: ['3@address', '5@address'], wait: '@line' }) + t.tag('One exact version', RX + 436, 246, { on: 3, off: 7, now: ['3@exact'], wait: '@exact' });
    // the way of the word build
    var CY = 370;
    s += part(k.known('shell', RX + 60, CY, 84) + mono(RX + 18, CY + 74, 'gradlew', 21, 'font-weight:700'), KP({ on: 4, off: 7, now: ['4@gradlew', '5@script'], wait: '@script' })) + t.txt(RX + 60, CY - 62, 'You start this', { on: 4, off: 7, wait: '@start' }, { a: 'middle', s: T20 });
    s += part(k.known('cloud', RX + 520, 320, 74, { c: '#6E86AB' }) + text(RX + 520, 382, 'Internet', { a: 'middle', s: T20 }), KP({ on: 5, off: 7, now: [], wait: '@gets' })) + part('<g class="own"><rect x="' + (RX + 216) + '" y="' + (CY - 45) + '" width="242" height="90" rx="16" fill="#F3F6FB" stroke="#A9B9D6" stroke-width="2" stroke-dasharray="8 6"/></g>' + text(RX + 337, CY + 74, 'On the laptop', { a: 'middle', s: T20 }), KP({ on: 5, off: 7, now: [], wait: '@reads' }));
    s += '<g id="v8">' + G.version(RX + 222, CY - 39, G.OLD, { on: 5, off: 7, now: ['6@gradle'], wait: 0 }) + '</g>';
    s += t.ar('M' + (RX + 112) + ',' + CY + ' H' + (RX + 192), [RX + 204, CY], { on: 6, off: 7, now: [], wait: '@gives' }, NAVY, { w: 3 }) + part('<g id="b8"><rect class="own" x="-42" y="-19" width="84" height="38" rx="10" fill="#1F5FC9"/><text class="mono own" x="0" y="7" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">build</text></g>', { on: 0, cls: 'keep' });
    s += k.duoI('gradle', RX + 30, 486, RW - 60, 'The correct Gradle gets the command', 'The same version on each laptop', { on: 6, off: 7, now: ['6@command'], wait: '@command' });
    // without the wrapper: the four files go, and each laptop has its own Gradle
    s += part('<g class="own"><rect x="' + (X + 8) + '" y="' + (y(2) - 6) + '" width="' + (W - 16) + '" height="290" rx="12" fill="#F3F6FB" stroke="' + BAD + '" stroke-width="2.600" stroke-dasharray="10 8"/></g>' + text(X + W / 2, y(4) + 36, 'No wrapper', { a: 'middle', s: 'font-size:28px;font-weight:650;fill:#8E3A26' }), KP({ on: 7, now: [], wait: 0 }));
    [['Leo', '9.8.2'], ['Nina', '8.14.3']].forEach(function (q, i) { var x = RX + i * 316; s += part('<g class="own"><rect x="' + (x + 6) + '" y="206" width="284" height="210" rx="16" fill="#fff" stroke="#7C88A0" stroke-width="7"/><path d="M' + (x - 8) + ',424 h312 q-3,14 -18,14 h-276 q-15,0 -18,-14 Z" fill="#A9B2C4" stroke="#7C88A0" stroke-width="1.4"/></g>', KP({ on: 7, now: [], wait: '@laptop' })) + G.version(x + 33, 272, q[1], { on: 7, now: ['7@gradle'], wait: '@uses' }) + t.txt(x + 148, 478, 'The laptop of ' + q[0], { on: 7, wait: '@laptop' }, { a: 'middle', s: 'font-weight:650' }); });
    s += part('<g class="own"><circle cx="' + (RX + 306) + '" cy="311" r="27" fill="' + BAD + '"/><path d="M' + (RX + 295) + ',305 h22 M' + (RX + 295) + ',317 h22 M' + (RX + 314) + ',295 l-16,32" stroke="#fff" stroke-width="4.400" stroke-linecap="round"/></g>', KP({ on: 7, now: [], wait: '@chance' })) + t.tag('Two versions, only by chance', RX + RW / 2, 540, { on: 7, now: ['7@chance'], wait: '@chance' });
    return { s: s, dy: 0, go: each(7, function (n, mv) {
      var g = L(5, '@gets', 0); if (mv && n === 5) k.morph('v8', mv, [[0, [430, 60], .5, 0], [g, [700, 130], .4, 0], [g + 150, [700, 130], .4, 1, E], [g + 1150, [0, 0], 1, 1]]); else k.morph('v8', false, [[0, [0, 0], 1, n > 4 ? 1 : 0]]);
      var a = [RX + 60, CY + 112], b = [RX + 60, CY - 0], c = [RX + 337, CY + 0], u; if (mv && n === 6) { u = L(6, '@gives', 0); k.fly('b8', mv, [[0, [RX + 60, CY - 62], 0], [u - 100, [RX + 118, CY - 26], 0], [u, [RX + 118, CY - 26], 1, E], [u + 900, [RX + 216, CY - 26], 1], [u + 1100, [RX + 216, CY - 26], 0]]); } else k.see('b8', 0); }) };
  };

  // step 9: Leo cannot make the wrapper, Nina can
  S[9] = function () {
    k.dir = 'cloudbird';
    var s = '', X = 96, W = 676, RX = 800, RW = 384, W1 = '$ gradle wrapper --gradle-version 8.14.3', y = function (i) { return 326 + i * 35; };
    s += t.term(X, 104, W, 152, 'Terminal of Leo', { on: 0, now: ['1@leo'] }) + t.cmd(X + 12, 166, W - 24, W1, { on: 1, now: ['1@make'], wait: 0 }) + G.out(X + 12, 199, W - 24, [[G.FAIL[0], { on: 1, wait: '@stops', now: ['1@line'] }, 1], [G.FAIL[2], { on: 1, wait: '@stops+200' }, 1]], 33);
    s += k.duo(RX, 104, RW, 'Before each command', 'Gradle reads build.gradle', { on: 2, off: 4, now: ['2@reads'], wait: '@reads' }, '#C07F6E') + G.line2(RX, 212, RW, 'old', { on: 2, off: 4, now: [], wait: '@file' }, 'bad');
    s += t.term(X, 270, W, 366, 'Terminal of Nina', { on: 3, now: ['3@nina'], wait: 0 }) + t.cmd(X + 12, y(0), W - 24, W1, { on: 3, now: ['3@wrapper'], wait: '@types' }) + G.out(X + 12, y(1), W - 24, G.RUN.wrapper.map(function (q, i) { return [q, { on: 3, wait: '@version', now: i ? [] : ['3@version'] }]; }), 35);
    s += t.cmd(X + 12, y(3), W - 24, '$ git add gradlew gradlew.bat gradle', { on: 4, now: ['4@adds'], wait: '@adds' }) + t.cmd(X + 12, y(4), W - 24, '$ git commit -m "Add the Gradle wrapper"', { on: 4, now: ['4@commit'], wait: '@makes' }) + G.out(X + 12, y(5), W - 24, [[G.RUN.commit, { on: 4, wait: '@commit' }], [G.RUN.files, { on: 4, wait: '@commit', now: ['5@four'] }]], 35) + t.cmd(X + 12, y(7), W - 24, '$ git push', { on: 4, now: ['4@pushes'], wait: '@pushes' });
    s += k.duo(RX, 326, RW, 'Gradle 8 accepts the file', 'So it can make the wrapper', { on: 3, off: 4, now: ['3@accepts'], wait: '@accepts' }, '#7FA487');
    // the repository with the four files, then the guide
    var F = [['gradlew', 'shell'], ['gradlew.bat', 'shell'], ['...-wrapper.properties', 'settings'], ['...-wrapper.jar', 'package']];
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="97" width="' + (RW + 14) + '" height="334" rx="21"/><rect class="sheet" x="' + RX + '" y="104" width="' + RW + '" height="320" rx="14"/>' + k.head(RX, 104, RW, 'github', 'The repository', '#EDF1F8'), KP({ on: 4, now: ['5@repository'], wait: 0 }));
    s += F.map(function (q, i) { return k.file(RX + 22, 168 + i * 62, q[0], { on: 4, now: ['5@four'], wait: 0 }, { icon: q[1], id: 'f9' + i, w: RW - 44 }).s; }).join('');
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="441" width="' + (RW + 14) + '" height="202" rx="21"/><rect class="sheet" x="' + RX + '" y="448" width="' + RW + '" height="188" rx="14"/>' + k.head(RX, 448, RW, 'document', 'README, the guide', '#EDF1F8') + text(RX + 28, 540, 'Install Gradle', { c: 'k' }), KP({ on: 6, now: ['6@guide'], wait: 0 }));
    s += part('<path class="own" d="M' + (RX + 24) + ',532 h' + (k.tw('Install Gradle') + 10) + '" stroke="' + BAD + '" stroke-width="3.4" stroke-linecap="round"/>', KP({ on: 6, now: [], wait: '@changes' })) + part('<g class="own"><rect x="' + (RX + 22) + '" y="566" width="' + (RW - 44) + '" height="50" rx="10" fill="#DFF0E5" stroke="' + GOOD + '" stroke-width="2"/></g>' + mono(RX + 40, 598, './gradlew build', 22, 'font-weight:700') + k.tick(RX + RW - 46, 591), KP({ on: 6, now: [], wait: '@type' }));
    return { s: s, dy: 0, go: each(6, function (n, mv) { [0, 1, 2, 3].forEach(function (i) { var u = L(4, '@pushes', 0) + i * 200; if (mv && n === 4) k.fly('f9' + i, mv, [[0, [-300, 160], 0], [u, [-300, 160], 0], [u + 100, [-270, 145], 1, E], [u + 700, [0, 0], 1]]); else k.see('f9' + i, n > 3); }); }) };
  };

  // step 10: green on the laptop of Leo, with the same line 2, and the note that nobody read
  S[10] = function () {
    k.dir = 'cloudbird';
    var s = '', X = 96, W = 700, RX = 824, RW = 360, y = function (i) { return 170 + i * 37; };
    s += t.term(X, 104, W, 356, 'Terminal of Leo', { on: 0, now: [] }) + t.cmd(X + 12, y(0), W - 24, '$ git pull', { on: 1, now: ['1@git'], wait: 0 }) + G.out(X + 12, y(1), W - 24, [[G.RUN.files, { on: 1, wait: '@pull', now: ['1@pull'] }]]);
    s += t.typ('c10', X + 12, y(2), W - 24, '$ ./gradlew build', { on: 2, now: ['2@gradlew'], wait: 0 }, L(2, '@types', 0), 46);
    s += G.out(X + 12, y(3), W - 24, [[G.RUN.get, { on: 3, wait: '@gets', now: ['3@gets'] }], [G.RUN.note[0], { on: 4, wait: '@green', now: ['5@note'] }], [G.RUN.note[1], { on: 4, wait: '@green', now: ['5@note'] }], [G.RUN.ok, { on: 4, wait: '@green', now: ['4@green'] }]], 37);
    s += t.who('Leo', RX + 48, 190, .92, { on: 0, off: '2@dot', now: ['1@leo'] }, {}, 0) + k.duo(RX + 108, 104, RW - 108, 'Leo', 'The same laptop', { on: 0, off: '2@dot', now: ['1@leo'] }, C.BLUE[1]);
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="98" width="' + (RW + 12) + '" height="152" rx="18"/><rect class="sheet" x="' + RX + '" y="104" width="' + RW + '" height="140" rx="13"/><rect class="own" x="' + (RX + 24) + '" y="122" width="62" height="48" rx="10" fill="#E8F0FC"/>' + mono(RX + 37, 156, './', 30, 'font-weight:700;fill:#1F4FA8') + text(RX + 104, 156, 'dot and slash', B) + text(RX + 24, 214, 'The file in this folder', {}), KP({ on: 2, off: 3, now: ['2@dot'], wait: '@dot' }));
    s += G.version(RX + 65, 120, G.OLD, { on: 3, now: ['3@gradle'], wait: '@gradle' }) + t.txt(RX + RW / 2, 238, 'Got one time, then started', { on: 3, wait: '@one' }, { a: 'middle', s: 'font-size:22px;font-weight:600' });
    s += t.txt(RX, 294, 'Still the old line', { on: 4, wait: '@same' }, { s: 'font-size:22px;font-weight:600' }) + G.line2(RX - 14, 310, RW + 14, 'old', { on: 4, now: ['4@line'], wait: '@same' }, 'ok') + part(label(RX + RW / 2, 400, 'Not with version 9'), KP({ on: 5, now: ['5@nine'], wait: '@nine' }));
    // the laptops of the team: the same note, each day
    ['Nina', 'Team', 'Team'].forEach(function (q, i) { var x = 110 + i * 372, w = 316; s += part('<rect class="hl" x="' + (x - 8) + '" y="470" width="' + (w + 16) + '" height="136" rx="18"/><g class="own"><rect x="' + x + '" y="476" width="' + w + '" height="104" rx="12" fill="#1B1D21" stroke="#7C88A0" stroke-width="6"/><path d="M' + (x - 16) + ',586 h' + (w + 32) + ' q-3,12 -16,12 h-' + w + ' q-13,0 -16,-12 Z" fill="#A9B2C4"/></g><text class="mono own" x="' + (x + 20) + '" y="516" style="font-size:20px;fill:#5FD38D">BUILD SUCCESSFUL</text><text class="mono own" x="' + (x + 20) + '" y="552" style="font-size:20px;fill:#E9CF5E">Deprecated Gradle ...</text>', KP({ on: 6, now: ['6@note'], wait: '@laptops+' + i * 200 })); });
    s += t.tag('At each build, and nobody read it', 640, 627, { on: 6, now: ['6@nobody'], wait: '@each' });
    return k.typed({ s: s, dy: -4 }, 6);
  };
})();
