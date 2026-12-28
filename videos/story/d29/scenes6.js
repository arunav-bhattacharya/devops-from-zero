/* Steps 19 to 21: when to use it, dos and don'ts, the invoice of Hanna, and the turn of the viewer. */
(function () {
  var k = KIT, S = k.S, V = k.v29, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, L = k.when, D = k.tokd, C = k.COL, NAVY = k.NAVY, P = k.pr, mono = V.mono;

  S[19] = function () {
    var s = '', X = 146, W = 490, RX = 720, RW = 464, Y = [120, 290, 460], Q = [['One project, few libraries?', 'For example Cloudbird this morning', '2@one'], ['More than one project?', 'app and documents', '3@more'], ['A family of libraries?', 'JUnit', '4@family']], R = [['document', 'Read the report', 'After each new library', '@read', '2@report'], ['settings', 'Use a catalog', 'gradle/libs.versions.toml', '@use', '3@catalog'], ['package', 'Use its platform', 'One version for all parts', '@use#2', '4@platform']];
    Q.forEach(function (q, i) { var o = { on: 0, off: 5 }, w = R[i][3], n = i + 2;
      s += k.num(112, Y[i] + 47, i + 1, o) + k.duo(X, Y[i], W, q[0], q[1], Object.assign({ now: [q[2]] }, o), C.BLUE[1]) + (i ? part('<path class="rule" d="M96,' + (Y[i] - 38) + ' H1184"/>', KP(o)) : '');
      s += t.ar('M' + (X + W + 8) + ',' + (Y[i] + 47) + ' H' + (RX - 22), [RX - 10, Y[i] + 47], { on: n, off: 5, now: [], wait: w }, NAVY, { w: 3 }) + k.duoI(R[i][0], RX, Y[i], RW, R[i][1], R[i][2], { on: n, off: 5, now: [R[i][4]], wait: w }); });
    // the review
    var q = { on: 5, wait: 0 };
    s += P.page(96, 100, 1088, 536, Object.assign({ now: ['5@pull'] }, q), { title: 'Add a library', no: 52, repo: 'cloudbird / cloudbird', by: 'nina', commits: 1, from: 'bag-labels' });
    s += P.file(120, 252, 700, 110, 'app/build.gradle.kts', Object.assign({ now: [] }, q), { plus: 1, minus: 0 }) + P.line(120, 326, 700, '', 8, 'implementation("com.example:bag-labels:1.4.0")', 'add', Object.assign({ now: ['5@library', '6@one'] }, q));
    s += P.comment(120, 384, 700, 'Emma', ['The report of this line:', '2.0.35 -> 3.0.5'], { on: 5, now: ['5@best', '6@report'], wait: '@review' });
    s += P.side(866, 262, 292, 'Reviewers', 'Emma', 'reads the report', { on: 5, off: 6, wait: 0 }, { on: 5, off: 6, wait: '@review' });
    s += V.sheet(846, 252, 312, 360, text(870, 294, 'One new line', B), { on: 6, now: [], wait: 0 }) + part([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return k.known('package', 892 + i % 4 * 72, 346 + Math.floor(i / 4) * 72, 54); }).join('') + text(1002, 572, 'Ten libraries', { a: 'middle', s: 'font-size:26px;font-weight:650' }), KP({ on: 6, now: ['6@ten'], wait: '@bring' }));
    return { s: s, dy: 0 };
  };

  S[20] = function () {
    var s = k.dos([
      ['Read the report', 'An arrow: nobody chose this version', 2, '@read', '@because'],
      ['Test each important function', 'Only the call shows the fault', 3, '@test', '@because'],
      ['Write the version that you run', 'Then the compiler checks it', 4, '@write', '@because']], [
      ['Write a range, such as 3.+', 'The next build can get a different one', 5, '@range', '@next'],
      ['Force the old version', 'Then the bag labels fail', 6, '@force', '@then'],
      ['Trust a green build alone', 'The compiler knows only the first list', 7, '@trust', '@knows']]);
    s += k.duoI('package', 652, 120, 532, 'For each new library', 'Three things to do, three to avoid', { on: 1, off: 5, wait: 0 });
    return { s: s, dy: 0 };
  };

  S[21] = function () {
    var s = '', RX = 800, RW = 384, g = k.GEARS, OK = '#2F7D55', gone = { off: 5 };
    s += t.phone(96, 96, 300, { on: 0, now: [] }, { h: 290, name: 'Cloudbird' }).replace('>9:41<', '>21:30<');
    s += part('<rect class="hl" x="116" y="210" width="260" height="66" rx="33"/><g class="own"><rect x="122" y="216" width="248" height="54" rx="27" fill="#2E5FB4"/><text x="246" y="251" text-anchor="middle" style="font-size:24px;font-weight:650;fill:#fff">Invoice</text></g>', KP({ on: 0, now: ['2@button'] })) + t.txt(246, 310, 'Flight CB 204', { on: 0 }, { a: 'middle', c: 'k' });
    s += V.hole(430, 100, 336, 210, 'The repaired app', { on: 0, off: '2@pdf', now: ['1@repaired'] }) + V.pdf(430, 100, 336, { on: 2, now: ['2@invoice'], wait: '@pdf' }, { full: 1, ok: 1, title: 'Cloudbird: invoice' }) + t.ok(752, 114, { on: 2, wait: '@opens' });
    s += V.hole(RX, 100, RW, 210, 'The last day is not over', { on: 0, off: '3@sends', now: [] }) + k.duoI('newsletter', RX, 100, RW, 'Sent', 'Before midnight', { on: 3, now: ['3@sends'], wait: '@sends' }) + k.duoI('payments', RX, 216, RW, 'The employer pays', '170 dollars', { on: 3, now: ['3@pays'], wait: '@pays' }) + t.ok(RX + RW - 24, 120, { on: 3, wait: '@sends' }) + t.ok(RX + RW - 24, 236, { on: 3, wait: '@pays' });
    s += V.sheet(96, 396, 1088, 236, '', { on: 0, off: 4, now: [] }) + t.pic('Figure', 200, 608, 2.35, { on: 0, off: 4, now: ['1@hanna'] }, { who: 'cu20' }) + t.txt(320, 500, 'Hanna, in the evening', { on: 0, off: 4 }, { s: 'font-size:32px;font-weight:650' }) + t.txt(320, 552, 'She needs the invoice today', { on: 0, off: 4 }, { c: 'k', s: 'font-size:27px' }) + t.txt(1140, 536, '21:30', { on: 0, off: 4 }, { a: 'end', s: 'font-size:66px;font-weight:700;fill:#1F3A78' });
    // the four gears of the opening, all green, with the idea
    var gear = [['bo', 0, 0, 8, '#DCE6F6', 'Booking'], ['la', 180, 1, 8, '#BFD0EE', 'Labels'], ['p3', -90, 1, 8, '#2E5FB4', 'PDF 3'], ['ni', -25, 0, 8, '#CFE8DF', 'Invoice']];
    s += V.sheet(96, 396, 1088, 236, '', { on: 4, off: 5, now: [], wait: 0 }) + part('<g class="own" transform="translate(116 364) scale(.46)">' + gear.map(function (q) { var p = g[q[0]]; return k.gear29(p[0], p[1], p[2], p[3], q[1], q[2], q[3], q[4], q[0] === 'ni' ? OK : 0) + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="59" fill="#fff" stroke="#24345A" stroke-width="1.6"/>'; }).join('') + '</g>', KP({ on: 4, off: 5, now: [], wait: 0 }));
    s += t.txt(420, 494, 'Gradle takes the highest version', { on: 4, off: 5, wait: '@gradle' }, { s: 'font-size:32px;font-weight:650' }) + t.txt(420, 550, 'Only a test shows if it fits', { on: 4, off: 5, wait: '@only' }, { s: 'font-size:32px;font-weight:650;fill:#2B6B49' });
    // the turn of the viewer
    s += part('<rect x="96" y="396" width="1088" height="236" rx="14" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(126, 442, 'Your turn', { s: 'font-size:28px;font-weight:650' }), KP({ on: 5, now: [], wait: 0 }));
    s += k.num(142, 498, 1, { on: 5, wait: '@open' }) + t.txt(174, 506, 'Run the report', { on: 5, wait: '@open' }, B) + part('<rect class="hl" x="404" y="470" width="764" height="56" rx="14"/><g class="own"><rect x="410" y="476" width="752" height="44" rx="9" fill="#15171A"/><text class="mono" xml:space="preserve" x="426" y="505" style="font-size:20px;fill:#E9EBEE"><tspan fill="#3FD36B">./gradlew</tspan> :app:dependencies <tspan fill="#3CCFE0">--configuration</tspan> runtimeClasspath</text></g>', KP({ on: 5, now: ['5@report'], wait: '@run' }));
    s += k.num(142, 580, 2, { on: 6, wait: '@look' }) + t.txt(174, 588, 'Look for an arrow', { on: 6, wait: '@look' }, B) + part('<rect class="hl" x="404" y="552" width="236" height="56" rx="14"/><g class="own"><rect x="410" y="558" width="224" height="44" rx="9" fill="#15171A"/><text class="mono" xml:space="preserve" x="426" y="587" style="font-size:20px;fill:#E9EBEE">2.0.35 -&gt; 3.0.5</text></g>', KP({ on: 6, now: ['6@arrow'], wait: '@arrow' })) + t.txt(666, 588, 'Who asked for the higher version?', { on: 6, wait: '@asked' }, B);
    return { s: s, dy: 0 };
  };
})();
