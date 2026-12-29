/* Step 2 and steps 5 to 8: the job of Zoe, the two doors of GitHub, the status code, the four pages, the code that asks one time. */
(function () {
  var k = KIT, S = k.S, A = AP, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, each = A.each, W65 = 'font-weight:650', REDT = 'font-weight:650;fill:#8E4636', OKT = 'font-weight:650;fill:#2B6B49';

  // step 2
  S[2] = function () {
    k.dir = 'repo-list';
    var s = '', y = function (i) { return 428 + i * 38; }, TW = 700, RX = 820, RW = 364;
    s += t.who('Zoe', 146, 200, 1.02, { on: 0, now: ['1@zoe'] }, {}, 0) + k.duo(222, 108, 340, 'Zoe, engineer', 'Fjord Shop, an online shop', { on: 0, now: ['1@engineer'] }, C.BLUE[1], {}, { on: 1, wait: '@fjord' });
    s += k.duoI('package', 600, 108, 584, 'A library', 'Other people wrote it', { on: 2, now: ['2@library'], wait: '@library' }, {}, { on: 2, wait: '@other' });
    var pill = function (x, yy, s1, c, o) { return part('<g class="own"><rect x="' + x + '" y="' + yy + '" width="76" height="40" rx="11" fill="' + c + '"/><text x="' + (x + 38) + '" y="' + (yy + 28) + '" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">' + s1 + '</text></g>', KP(Object.assign({ now: [] }, o))); };
    s += pill(1086, 118, '2.3', A.BAD, { on: 2, off: '2@newer', wait: '@library' }) + pill(1086, 118, '2.4', A.GOOD, { on: 2, wait: '@newer' }) + part(k.note(1168, 190, 'Example versions', 'end'), KP({ on: 2, wait: '@library' }));
    ['accounts-tools', 'shop-api', 'checkout-api', 'photo-import'].forEach(function (n, i) { var x = 96 + i * 278, at = L(3, '@service', 0) + i * 160; s += k.folder(x, 232, 254, 104, n, { on: 3, now: ['3@repository#2'], wait: at }); s += t.txt(x + 22, 314, 'Library 2.3', { on: 3, off: '3@needs', wait: at }, { c: 'k' }) + t.txt(x + 22, 314, 'Needs 2.4', { on: 3, wait: '@needs' }, { s: W65 }); });
    s += t.term(96, 358, TW, 218, 'Terminal', { on: 4, now: [], wait: 0 }) + t.cmd(108, y(0), TW - 24, '$ uv run gh_repos.py fjord-shop &gt; repos.txt', { on: 4, now: ['4@starts', '5@names'], wait: '@starts' }) + t.cmd(108, y(1), TW - 24, 'gh_repos: 30 repositories', { on: 5, now: ['5@thirty'], wait: '@line' });
    s += t.cmd(108, y(2), TW - 24, '$ grep photo-import repos.txt', { on: 6, now: ['6@looks'], wait: '@looks' }) + t.cmd(108, y(3), TW - 24, '<tspan fill="#9FA2A8">(no line)</tspan>', { on: 6, now: ['6@no'], wait: '@no' }, 1);
    s += k.duoI('uv', RX, 358, RW, 'uv', 'Starts the script', { on: 4, off: 5, now: ['4@uv'], wait: '@uv' }) + k.duoI('github', RX, 474, RW, 'fjord-shop', 'On GitHub', { on: 4, off: 5, now: ['4@company'], wait: '@name' });
    s += A.sheet(RX, 358, RW, 218, 'repos.txt', { on: 5, now: ['5@file', '6@file', '7@list'], wait: '@file' }) + k.grid(RX + 26, 428, 10, 30, 32, A.BLUE, { on: 5, now: [], wait: '@file' }) + t.txt(RX + 26, 556, '30 names', { on: 5, off: '7@never', wait: '@thirty' }, B) + t.txt(RX + 26, 556, 'No photo-import', { on: 7, wait: '@never' }, { s: REDT });
    s += t.tag('The old service was never on the list of the team', 640, 616, { on: 7, now: ['7@never'], wait: '@never' });
    return { s: s, dy: 0 };
  };

  // step 5: two doors
  S[5] = function () {
    var s = '', GX = 700, GW = 484, d1 = 'M306,318 H728';
    s += A.script(96, 252, 200, 132, { on: 0, now: ['1@script', '2@programs'] });
    s += t.win(GX, 108, GW, 306, 'GitHub', 'github', { on: 0, now: ['1@github'] });
    s += A.door(GX + 28, 172, GW - 56, 92, 'Website', 'For people', { on: 2, now: ['2@website'], wait: '@website' }) + A.door(GX + 28, 286, GW - 56, 92, 'API', 'For programs', { on: 2, off: '2@door#2', now: [], wait: '@api' }) + A.door(GX + 28, 286, GW - 56, 92, 'API', 'For programs', { on: 2, now: ['2@door#2', '4@request'], wait: '@door#2' }, { open: 1 });
    s += t.txt(GX + 30, 208, 'The supplier of Zoe', { on: 1, off: 2, wait: '@supplier' }, { c: 'k' }) + t.who('Zoe', 480, 252, .96, { on: 2, now: ['2@people'], wait: '@people' }, {}, 0) + t.ar('M536,211 H704', [716, 211], { on: 2, now: [], wait: '@people' }, NAVY);
    s += t.ar('M306,332 H704', [716, 332], { on: 2, now: [], wait: '@programs' }, NAVY) + t.txt(400, 316, 'request', { on: 4, wait: '@request' }, { a: 'middle', s: W65 }) + t.ar('M716,362 H318', [306, 362], { on: 6, now: [], wait: '@answer' }, NAVY, { a: 180 }) + t.txt(400, 392, 'answer', { on: 6, wait: '@answer' }, { a: 'middle', s: W65 });
    var a = k.anatomy(152, 480, [['api.github.com', 'The API', { on: 4, off: 6, now: ['4@address'], wait: '@address' }, '#46536C'], ['/orgs/fjord-shop/repos', 'These repositories', { on: 4, off: 6, now: ['4@repositories'], wait: '@means' }, '#2F6FD8', { on: 4, off: 6, wait: '@repositories' }], ['?sort=created', 'The newest first', { on: 5, off: 6, now: ['5@wish'], wait: '@wish' }, '#7A5FB4', { on: 5, off: 6, wait: '@newest' }]], { z: 26 });
    s += a.s;
    var J = ['[', '  {', '    ' + D.p('"name"') + ': ' + D.s('"accounts-tools"') + ',', '    ' + D.p('"created_at"') + ': ' + D.s('"2026-10-20..."') + ',', '    ' + D.c('... and more')], jy = function (i) { return 500 + i * 31; };
    s += t.ide(96, 428, 560, 216, 'JSON', { on: 6, now: ['6@json'], wait: '@json' }, 'the answer'); J.forEach(function (q, i) { s += t.src(108, jy(i), 536, i + 1, q, { on: 6, now: [[], [], ['6@name'], ['6@day'], ['6@more']][i], wait: '@json' }); });
    s += k.duo(GX, 440, GW, 'One entry for each repository', 'Its name, its day, and more', { on: 6, off: 7, now: ['6@entry'], wait: '@entry' }, C.BLUE[1], {}, { on: 6, off: 7, wait: '@name' });
    [['aws', 'The cloud', '@cloud'], ['pay', 'A payment service', '@payment'], ['chat16', 'A chat', '@chat']].forEach(function (q, i) { var yy = 430 + i * 74; s += part(A.hl(GX, yy, GW, 64, 12) + '<rect class="sheet" x="' + GX + '" y="' + yy + '" width="' + GW + '" height="64" rx="12"/>' + k.known(q[0], GX + 42, yy + 32, q[0] === 'aws' ? 52 : 44) + text(GX + 80, yy + 40, q[1], B) + text(GX + GW - 22, yy + 40, 'has an API too', { a: 'end', c: 'k' }), KP({ on: 7, now: ['7' + q[2]], wait: q[2] })); });
    s += k.dot('m5a') + k.dot('m5b', 0, 'json');
    s += k.anatomy(120, 480, [['A', 'Application', { on: 3, off: 4, now: ['3@application'], wait: '@application' }, '#46536C'], ['P', 'Programming', { on: 3, off: 4, now: ['3@programming'], wait: '@programming' }, '#2F6FD8'], ['I', 'Interface', { on: 3, off: 4, now: ['3@interface'], wait: '@interface' }, '#7A5FB4']], { z: 46, gap: 108 }).s;
    s += k.duo(GX, 470, GW, 'An interface', 'A place where two sides meet', { on: 3, off: 4, now: ['3@interface#2'], wait: '@interface#2' }, C.BLUE[1], {}, { on: 3, off: 4, wait: '@place' });
    return { s: s, dy: 0, go: each(7, function (n, mv) { k.see('m5a', 0); k.see('m5b', 0); if (!mv) return; if (n === 4) A.go('m5a', 'M306,332 H704', mv, L(4, '@sends', 0), 1000); if (n === 6) A.go('m5b', 'M704,362 H312', mv, L(6, '@answer', 0) - 100, 1000); }) };
  };

  // step 6: the number on the answer
  S[6] = function () {
    var s = '', X = [96, 468, 840], W = 344, R = [[200, 'A good answer', 'The request was good', 2, '@two', '@answer'], [404, 'Nothing here', 'Nothing at this address', 3, '@four', '@nothing'], [502, 'A problem now', 'A server on the way has it', 4, '@five', '@problem']];
    s += A.script(96, 108, 220, 132, { on: 0, now: ['5@script'] }) + A.hub(964, 108, 220, 132, { on: 0, now: [] }) + t.ar('M954,174 H338', [326, 174], { on: 1, now: [], wait: '@answer' }, NAVY, { a: 180 });
    s += part(A.hl(540, 116, 200, 116, 14) + '<rect class="sheet" x="540" y="116" width="200" height="116" rx="14"/><path d="M542,122 L640,166 L738,122" fill="none" stroke="#A9B9D6" stroke-width="2" stroke-linejoin="round"/>', KP({ on: 1, now: ['1@status', '5@got'], wait: '@answer' })) + part('<rect class="own" x="592" y="152" width="96" height="62" rx="15" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="7 6"/>' + text(640, 192, 'code', { a: 'middle', c: 'k' }), KP({ on: 1, off: '5@two', now: [], wait: '@status' })) + A.code(640, 183, 200, { on: 5, now: [], wait: '@two' }, 62);
    R.forEach(function (r, i) { var x = X[i], b = r[3]; s += part('<rect class="own" x="' + x + '" y="274" width="' + W + '" height="188" rx="16" fill="none" stroke="#B4C3DD" stroke-width="1.800" stroke-dasharray="9 8"/>', KP({ on: 1, off: b + r[4], now: [], wait: L(1, '@number', 0) + i * 150 }));
      s += part(A.hl(x, 274, W, 188, 16) + '<rect class="sheet" x="' + x + '" y="274" width="' + W + '" height="188" rx="16"/>', KP({ on: b, now: [b], wait: r[4] })) + A.code(x + W / 2, 332, r[0], { on: b, now: [], wait: r[4] }, 84) + t.txt(x + W / 2, 404, r[1], { on: b, wait: r[5] }, { a: 'middle', s: 'font-size:26px;font-weight:650' }) + t.txt(x + W / 2, 443, r[2], { on: b, wait: r[5] }, { a: 'middle', c: 'k' }); });
    s += A.sheet(96, 492, 1088, 148, '', { on: 5, now: ['6@list'], wait: '@script' }) + k.grid(126, 520, 10, 30, 32, A.BLUE, { on: 5, now: [], wait: '@two' }) + t.txt(466, 546, 'The list of Zoe: 30 entries', { on: 5, wait: '@two' }, { s: 'font-size:26px;font-weight:650' }) + t.txt(466, 586, 'Code 200, so nobody asked', { on: 5, wait: '@nobody' }, { c: 'k' });
    s += part('<rect class="own" x="850" y="514" width="310" height="104" rx="13" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="9 8"/>' + text(1005, 558, 'Is this the full list?', { a: 'middle', s: 'font-size:25px;font-weight:650' }) + text(1005, 594, 'The code does not say it', { a: 'middle', c: 'k' }), KP({ on: 6, now: ['6@complete'], wait: '@not' }));
    s += k.dot('m6a', A.GOOD);
    return { s: s, dy: 0, go: each(6, function (n, mv) { k.see('m6a', 0); if (mv && n === 1) A.go('m6a', 'M954,174 H336', mv, L(1, '@answer', 0) - 200, 1000); }) };
  };

  // step 7: the 112 squares and their four pages
  S[7] = function () {
    var r = A.setup('q7', 112, 1088), s = '', b = [0, 1, 2, 3].map(function (i) { return A.box('q7', 'four', i); }), BY = r.y + r.h, all = A.span(0, 112), P4 = A.at('q7', 'four', 103);
    s += A.frame('q7', 'one', 0, '112 repositories', { on: 0, off: '1@pieces', now: [] });
    s += [0, 1, 2, 3].map(function (i) { return A.frame('q7', 'four', i, 'Page ' + (i + 1), { on: 1, now: i ? [] : ['1@page', '2@page'], wait: '@pieces' }) + A.count('q7', 'four', i, i < 3 ? 30 : 22, i ? { on: 3, wait: ['', '@thirty#2', '@thirty#3', '@twenty'][i] } : { on: 2, wait: '@thirty' }); }).join('');
    s += A.squares('q7', [[all, A.GREY, { on: 0, now: [] }], [A.span(0, 30), A.BLUE, { on: 4, now: [], wait: '@read' }], [A.span(30, 112), '#E3B0A1', { on: 7, now: [], wait: '@eighty' }], [[103], A.BLUE, { on: 5, off: '6@red', now: [], wait: '@number' }, '#1F3A78'], [[103], A.BAD, { on: 6, now: [], wait: '@red' }, '#7A2E1C']]);
    s += A.edge('q7', 'four', 0, A.BLUE, { on: 4, wait: '@read' }) + [1, 2, 3].map(function (i) { return A.edge('q7', 'four', i, A.BAD, { on: 7, wait: L(7, '@eighty', 0) + i * 130 }); }).join('');
    s += t.txt(640, BY + 44, 'The newest repository is at the left, the oldest one at the right', { on: 0, off: 2, now: [] }, { a: 'middle', c: 'k' }) + k.duo(420, BY + 74, 440, 'One piece is a page', 'It costs the server less work', { on: 1, off: 4, now: ['1@page'], wait: '@page' }, C.BLUE[1]);
    s += A.script(b[0].c - 110, BY + 104, 220, 134, { on: 4, now: ['4@script'], wait: 0 }) + t.ar('M' + b[0].c + ',' + (BY + 96) + ' V' + (BY + 26), [b[0].c, BY + 14], { on: 4, now: [], wait: '@one' }, NAVY, { a: -90 }) + t.txt(b[0].c + 18, BY + 64, 'One request', { on: 4, wait: '@one' }, { s: W65 });
    s += part('<path class="own" d="M' + P4[0] + ',' + (P4[1] + r.z / 2 + 4) + ' V' + (BY + 34) + '" stroke="#1F3A78" stroke-width="2.400" stroke-dasharray="4 5"/>', KP({ on: 5, now: [], wait: '@number' })) + t.txt(P4[0] + 60, BY + 64, 'Number 104: photo-import', { on: 5, wait: '@number' }, { a: 'end', s: 'font-size:25px;font-weight:650' });
    s += part(A.hl(b[1].x, BY + 104, b[3].x + b[3].w - b[1].x, 134, 16) + '<rect class="own" x="' + b[1].x + '" y="' + (BY + 104) + '" width="' + (b[3].x + b[3].w - b[1].x) + '" height="134" rx="16" fill="#F6E4DE" stroke="#C98F80" stroke-width="1.800"/><text x="' + (b[1].x + 40) + '" y="' + (BY + 196) + '" style="font-size:72px;font-weight:700;fill:#A03E28">82</text>' + text(b[1].x + 146, BY + 164, 'names not read', { s: 'font-size:28px;font-weight:650;fill:#8E4636' }), KP({ on: 7, now: [], wait: '@eighty' })) + t.txt(b[1].x + 146, BY + 202, 'And no error said it', { on: 7, wait: '@no' }, { c: 'k' });
    s += k.dot('m7a');
    return { s: s, dy: 0, go: each(7, function (n, mv) { k.see('m7a', 0); if (n === 1 && mv) A.lay('q7', 'four', mv, L(1, '@pieces', 0) - 100, 'one'); else A.lay('q7', n ? 'four' : 'one'); if (mv && n === 4) A.go('m7a', 'M' + b[0].c + ',' + (BY + 96) + ' V' + (BY + 20), mv, L(4, '@sent', 0) - 200, 700); }) };
  };

  // step 8: the function that asks one time
  S[8] = function () {
    var s = '', y = function (i) { return 74 + i * 34; }, i0 = t.ide(0, 0, 800, 164, 'gh_repos.py', { on: 0, now: ['1@code'] });
    A.ONE.forEach(function (q, i) { i0 += t.src(12, y(i), 776, q[0], q[1], { on: 0, now: [['2@function', '2@name#2'], ['3@line'], ['4@line']][i] }); });
    s += A.zoom(96, 108, 1.12, i0) + t.who('Zoe', 1088, 214, 1.1, { on: 0, now: ['1@zoe'] });
    s += k.duo(96, 326, 420, 'all_repos', 'The name says: all', { on: 2, off: 3, now: ['2@name'], wait: '@name' }, C.BLUE[1]) + k.duo(546, 326, 420, 'It reads one page', 'Not what its name says', { on: 2, off: 3, now: ['2@not'], wait: '@not' }, '#C07F6E');
    s += A.hub(96, 384, 200, 140, { on: 3, now: ['3@request'], wait: '@sends' }) + t.ar('M306,454 H376', [388, 454], { on: 3, now: [], wait: '@answer' }, NAVY);
    s += A.sheet(400, 326, 420, 170, 'repos: the entries', { on: 3, now: ['3@entries', '4@entries'], wait: '@entries' }, { icon: 'json' }) + k.grid(424, 392, 10, 30, 32, A.BLUE, { on: 3, now: [], wait: '@entries' });
    s += A.sheet(400, 522, 420, 118, 'link: the small place', { on: 3, now: ['3@link', '5@link'], wait: '@link' }, { icon: 'log' }) + A.mono(424, 614, '&lt;https://api.github.com/...', { on: 3, wait: '@link' });
    s += t.ar('M830,411 H900', [912, 411], { on: 4, now: [], wait: '@gives' }, NAVY) + k.duo(924, 364, 260, 'return repos', '30 names', { on: 4, now: ['4@ends'], wait: '@gives' }, C.BLUE[1]);
    s += t.ar('M830,581 H900', [912, 581], { on: 5, now: [], wait: '@nobody' }, k.BAD, { dash: 1 }) + k.duo(924, 534, 260, 'Nobody uses it', 'No page two', { on: 5, now: ['5@nobody'], wait: '@nobody' }, '#C07F6E', {}, { on: 5, wait: '@not' });
    s += k.dot('m8a', 0, 'json');
    return { s: s, dy: 0, go: each(5, function (n, mv) { k.see('m8a', 0); if (mv && n === 3) A.go('m8a', 'M306,454 H380', mv, L(3, '@takes', 0), 600); }) };
  };
})();
