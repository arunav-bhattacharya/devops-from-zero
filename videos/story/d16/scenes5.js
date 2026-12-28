/* Steps 19 to 24: the test finds the old fault, three green tests, the same trap at AWS, when one request is enough, dos and don'ts, the list again. */
(function () {
  var k = KIT, S = k.S, A = AP, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, each = A.each, W65 = 'font-weight:650', REDT = 'font-weight:650;fill:#8E4636', OKT = 'font-weight:650;fill:#2B6B49', CC = k.apart('::'), OKC = '#8FD6A6', NOC = '#F4A79A';
  // an answer of the stand-in as a small card
  var mini = function (x, y, s, c, o) { return part('<g class="own"><rect x="' + x + '" y="' + y + '" width="' + (s.length > 2 ? 76 : 48) + '" height="42" rx="11" fill="' + k.twoTone(c) + '"/><text x="' + (x + (s.length > 2 ? 38 : 24)) + '" y="' + (y + 29) + '" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">' + s + '</text></g>', KP(o)); };

  // step 19: the old script fails in the test
  S[19] = function () {
    k.dir = 'repo-list';
    var s = '', y = function (i) { return 178 + i * 37; }, W = 716, RX = 836, RW = 348, N = ['shop-api', 'checkout-api', 'photo-import'];
    s += t.ide(96, 108, W, 176, 'test_gh_repos.py', { on: 0, off: 2, now: ['1@test'] }) + [D.k('def') + ' ' + D.f('test_next_page') + '(github):', '    github(PAGE_1, PAGE_2)', '    ' + D.k('assert') + ' names() == NAMES'].map(function (q, i) { return t.src(108, 184 + i * 34, W - 24, 40 + i, q, { on: 0, off: 2, now: [] }); }).join('');
    s += t.term(96, 108, W, 226, 'Terminal', { on: 2, now: [], wait: 0 }) + t.typ('c19', 108, y(0), W - 24, '$ uvx pytest -k next_page -v', { on: 2, now: ['2@option'], wait: 0 }, 200, 46) + t.cmd(108, y(1), W - 24, 'test_gh_repos.py' + CC + 'test_next_page <tspan fill="' + NOC + '">FAILED</tspan>', { on: 3, now: ['5@red'], wait: '@gives' }) + t.cmd(108, y(2), W - 24, "E    Right contains one more item: 'photo-import'", { on: 4, now: ['4@missing'], wait: '@says' }, 1) + t.cmd(108, y(3), W - 24, '1 failed', { on: 4, now: [], wait: '@photo' }, 1);
    s += k.duoI('source', RX, 108, RW, 'The old script', 'Sends one request', { on: 1, now: ['1@old', '3@old'], wait: '@old' }) + k.duoI('pytest', RX, 224, RW, 'pytest', 'Starts the test', { on: 2, now: ['2@pytest'], wait: '@pytest' });
    // what the stand-in has, what the test expects, what the script gives
    var col = function (x, name, o) { return A.sheet(x, 364, 344, 200, name, o); };
    s += col(96, 'The stand-in', { on: 1, now: [], wait: '@test' }) + part('<rect class="own" x="116" y="426" width="304" height="58" rx="11" fill="#DCE8FC" stroke="#7FA6E8" stroke-width="1.600"/>' + text(134, 463, 'Answer 1: two names', { s: W65 }), KP({ on: 1, now: [], wait: '@test' })) + part('<rect class="own" x="116" y="494" width="304" height="58" rx="11" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="1.800" stroke-dasharray="8 7"/>' + text(134, 531, 'Answer 2: one name', { s: W65 }), KP({ on: 1, now: [], wait: L(1, '@test', 0) + 200 }));
    s += col(468, 'Expected: 3 names', { on: 3, now: ['3@expects'], wait: '@expects' }) + col(840, 'The old script: 2 names', { on: 3, now: ['3@two'], wait: '@old' });
    N.forEach(function (n, i) { var yy = 450 + i * 40; s += A.mono(518, yy, n, { on: 3, wait: '@three' }) + t.ok(496, yy - 7, { on: 3, wait: '@three' }); if (i < 2) s += A.mono(890, yy, n, { on: 3, wait: '@two' }) + t.ok(868, yy - 7, { on: 3, wait: '@two' }); else s += A.mono(890, yy, n, { on: 4, wait: '@photo' }, { c: '#A03E28' }) + t.no(868, yy - 7, { on: 4, wait: '@photo' }); });
    s += part(label(640, 606, 'Good news: one second finds the fault of three weeks'), KP({ on: 5, now: ['5@finds'], wait: '@good' }));
    return k.typed({ s: s, dy: 0 }, 5);
  };

  // step 20: three tests, and the answers that each one takes
  S[20] = function () {
    k.dir = 'repo-list';
    var s = '', W = 760, y = function (i) { return 180 + i * 56; }, RX = 884, R = [['test_next_page', 2, '@first', '@green'], ['test_bad_gateway', 3, '@second', '@again'], ['test_not_found_is_final', 4, '@third', '@not']];
    s += t.term(96, 108, W, 342, 'Terminal', { on: 0, now: [] }) + t.cmd(108, y(0), W - 24, '$ uvx pytest -v', { on: 1, now: ['1@starts'], wait: '@starts' });
    s += part('<rect class="sheet" x="' + RX + '" y="108" width="300" height="342" rx="16"/>' + text(RX + 22, 150, 'What the stand-in', B) + text(RX + 22, 180, 'answers', B), KP({ on: 1, now: [], wait: '@three' }));
    R.forEach(function (r, i) { s += t.cmd(108, y(i + 1), W - 24, 'test_gh_repos.py' + CC + r[0] + ' <tspan fill="' + OKC + '">PASSED</tspan>', { on: r[1], now: [r[1], '5@green'], wait: r[3] }); });
    s += t.cmd(108, y(4), W - 24, '<tspan fill="' + OKC + '">3 passed</tspan>', { on: 5, now: ['5@green'], wait: '@green' });
    var Y = function (i) { return y(i) - 21; }, G = '#9AA5B8', BL = '#2F62C0';
    s += mini(RX + 22, Y(1), '1', BL, { on: 2, now: [], wait: '@first' }) + mini(RX + 80, Y(1), '2', BL, { on: 2, now: [], wait: '@two' }) + t.txt(RX + 144, y(1) + 8, '3 names', { on: 2, wait: '@three' }, { s: W65 });
    s += mini(RX + 22, Y(2), '502', A.BAD, { on: 3, now: [], wait: '@five' }) + mini(RX + 108, Y(2), '1', BL, { on: 3, now: [], wait: '@asks' }) + mini(RX + 166, Y(2), '2', BL, { on: 3, now: [], wait: '@again' });
    s += mini(RX + 22, Y(3), '404', A.BAD, { on: 4, now: [], wait: '@four' }) + mini(RX + 108, Y(3), '1', G, { on: 4, now: [], wait: '@must' }) + mini(RX + 166, Y(3), '2', G, { on: 4, now: [], wait: '@must' }) + t.txt(RX + 22, y(3) + 58, '1 and 2: nobody asks', { on: 4, wait: '@not' }, { c: 'k' });
    s += k.duoI('source', 96, 480, 350, 'The new script', 'In the place of the old', { on: 1, now: ['1@new'], wait: '@new' }) + k.duo(464, 480, 294, 'No network', 'And no real wait', { on: 5, now: ['5@no'], wait: '@network' }, C.OK[1], {}, { on: 5, wait: '@wait' });
    s += k.run(776, 480, 408, 144, 'fjord-shop / repo-list', '', { on: 6, now: ['6@pipeline'], wait: '@beside' }) + k.runStep(790, 572, 380, 'Tests', 'busy', { on: 6, off: '6@change', now: [], wait: '@beside' }) + k.runStep(790, 572, 380, 'Tests', 'ok', { on: 6, now: ['6@run'], wait: '@change' }, 'after each change');
    return { s: s, dy: 0 };
  };

  // step 21: the bucket. One square stands for ten photos, five in a column: 24 columns
  S[21] = function () {
    k.dir = 'repo-list';
    var s = '', GX = 330, GY = 172, P = 34.6, sq = function (a, b, c, o) { return part('<g class="own">' + A.span(a, b).map(function (i) { return '<rect x="' + (GX + Math.floor(i / 5) * P).toFixed(1) + '" y="' + (GY + (i % 5) * 26).toFixed(1) + '" width="29" height="21" rx="5" fill="' + c + '"/>'; }).join('') + '</g>', KP(Object.assign({ now: [] }, o))); }, y = function (i) { return 534 + i * 34; };
    s += part(A.hl(96, 108, 1088, 236, 18) + '<rect class="sheet" x="96" y="108" width="1088" height="236" rx="18"/>' + k.known('aws', 172, 176, 88) + text(172, 250, 'AWS', { a: 'middle', s: 'font-size:27px;font-weight:700' }), KP({ on: 0, now: ['1@aws'] })) + part(k.known('bucket', 134, 292, 40) + text(162, 300, 'fjord-photos', { s: 'font-size:22px;font-weight:650' }), KP({ on: 1, now: [], wait: '@bucket' }));
    s += t.txt(GX, 148, 'The bucket: 1,200 photos', { on: 2, wait: '@photos' }, B) + part(k.note(1160, 148, 'One square is 10 photos', 'end'), KP({ on: 2, wait: '@photos' }));
    s += sq(0, 120, A.GREY, { on: 2, wait: '@photos' }) + sq(0, 100, A.BLUE, { on: 3, wait: '@gives' }) + sq(100, 120, '#DB9785', { on: 4, off: '6@now', wait: '@cut' }) + sq(100, 120, A.GOOD, { on: 6, wait: '@now' });
    s += t.txt(1160, 328, '200 not in the answer', { on: 4, off: '6@now', wait: '@cut' }, { a: 'end', s: REDT }) + t.txt(1160, 328, 'all 1,200', { on: 6, wait: '@now' }, { a: 'end', s: OKT }) + t.txt(GX, 328, 'First call: 1,000', { on: 3, wait: '@thousand' }, { s: W65 });
    // the hint in the body, and the ready loop
    s += A.sheet(96, 366, 440, 112, 'The answer', { on: 3, now: ['3@code'], wait: '@code' }) + A.code(150, 446, 200, { on: 3, now: [], wait: '@two' }, 46) + part('<rect class="hl" x="204" y="426" width="320" height="38" rx="8"/><text class="mono" x="216" y="452" style="font-size:22px"><tspan fill="#2F6FD8" font-weight="700">IsTruncated:</tspan> True</text>', KP({ on: 4, now: ['4@truncated'], wait: '@field' }));
    s += t.ide(558, 366, 626, 112, 'aws_pages.py', { on: 5, now: ['5@python'], wait: '@boto3' }, 'boto3') + t.src(570, 442, 602, 20, 's3.' + D.f('get_paginator') + '(' + D.s('"list_objects_v2"') + ')', { on: 5, now: ['5@paginator'], wait: '@ready' });
    s += t.term(96, 498, 700, 146, 'Terminal', { on: 2, now: [], wait: 0 }).replace('data-on="2"', 'data-on="3"') + t.cmd(108, y(0) + 26, 676, '$ uv run aws_pages.py', { on: 3, now: [], wait: 0 }) + t.cmd(108, y(1) + 24, 676, 'one call:  1000 photos, more: True', { on: 3, now: ['3@call'], wait: '@thousand' }) + t.cmd(108, y(2) + 22, 676, 'all pages: <tspan fill="' + OKC + '">1200 photos</tspan>', { on: 6, now: ['6@all'], wait: '@all' });
    s += k.duo(820, 524, 364, 'Page after page', 'The library asks for each one', { on: 6, now: ['6@page'], wait: '@asks' }, C.OK[1]);
    return { s: s, dy: -4 };
  };

  // step 22: can the answer grow?
  S[22] = function () {
    var s = '', LX = 96, W = 532, RX = 652, bar = function (x, y, n, from, c, o) { return part('<g class="own">' + A.span(from, n).map(function (i) { return '<rect x="' + (x + Math.floor(i / 5) * 24) + '" y="' + (y + (i % 5) * 20) + '" width="19" height="15" rx="4" fill="' + c + '"/>'; }).join('') + '</g>', KP(Object.assign({ now: [] }, o))); };
    s += part(A.hl(330, 104, 620, 72, 18) + '<rect class="sheet" x="330" y="104" width="620" height="72" rx="18"/>' + text(640, 151, 'Can the answer grow?', { a: 'middle', s: 'font-size:32px;font-weight:700' }), KP({ on: 1, now: ['1@question'], wait: '@question' })) + t.who('Zoe', 200, 186, .84, { on: 0, now: ['1@call'] }, {}, 0);
    var path = function (x, y, a, b, o) { return part('<g class="own"><rect x="' + x + '" y="' + (y - 20) + '" width="' + (W - 48) + '" height="40" rx="9" fill="#15171A"/></g><text class="mono" x="' + (x + 14) + '" y="' + (y + 7) + '" style="font-size:21px;fill:#E9EBEE">' + a + '<tspan fill="#7FC4F0">' + b + '</tspan></text>', KP(o)); };
    [[LX, 'No: one entry', '#E3EFE3', 2], [RX, 'Yes: a list', '#DCE5F4', 4]].forEach(function (q) { s += part(A.hl(q[0], 200, W, 330, 16) + '<rect class="sheet" x="' + q[0] + '" y="200" width="' + W + '" height="330" rx="16"/><path d="M' + q[0] + ',252 V216 a16,16 0 0 1 16,-16 H' + (q[0] + W - 16) + ' a16,16 0 0 1 16,16 V252 Z" fill="' + q[2] + '"/>' + text(q[0] + 24, 235, q[1], B), KP({ on: q[3], now: [q[3]], wait: 0 })); });
    s += path(LX + 24, 286, '/repos/fjord-shop/', 'photo-import', { on: 2, wait: '@repository' }) + part('<g class="own"><rect x="' + (LX + 24) + '" y="334" width="60" height="60" rx="13" fill="#2F62C0"/></g>' + text(LX + 104, 360, 'One entry', B) + text(LX + 104, 390, 'now and later', { c: 'k' }), KP({ on: 2, now: [], wait: '@entry' }));
    s += part(k.known('clock16', LX + 54, 462, 56) + text(LX + 104, 455, 'One request', B) + text(LX + 104, 485, 'with a time limit', { c: 'k' }), KP({ on: 3, now: [], wait: '@request' })) + t.ok(LX + W - 40, 462, { on: 3, wait: '@enough' });
    s += path(RX + 24, 286, '/orgs/fjord-shop/', 'repos', { on: 4, wait: '@list' }) + part(k.known('again', RX + W - 54, 226, 40), KP({ on: 4, now: [], wait: '@loop' })) + t.txt(RX + 24, 344, 'Repositories, users, orders, photos', { on: 4, off: 5, wait: '@repositories' }, { s: W65 }) + t.txt(RX + 24, 384, 'A list grows: it needs the loop', { on: 4, off: 5, wait: '@grows' }, { c: 'k' });
    s += t.txt(RX + 24, 338, 'Today: 20', { on: 5, wait: '@today' }, B) + bar(RX + 24, 356, 20, 0, '#2F62C0', { on: 5, wait: '@twenty' }) + t.txt(RX + 236, 338, 'Next year: 40', { on: 5, wait: '@next' }, B) + bar(RX + 236, 356, 30, 0, '#2F62C0', { on: 5, wait: '@next' }) + bar(RX + 252, 356, 40, 30, A.BAD, { on: 5, wait: '@forty' }) + part('<path class="own" d="M' + (RX + 385.5) + ',348 V462" stroke="#24345A" stroke-width="2.600" stroke-dasharray="6 5"/>' + text(RX + 385, 490, 'page 1 ends', { a: 'middle', s: 'font-size:20px;font-weight:600' }), KP({ on: 5, now: [], wait: '@next' })) + t.txt(RX + 24, 512, '10 lost, no error', { on: 5, wait: '@no' }, { s: REDT });
    s += t.term(96, 550, 1088, 94, 'Terminal', { on: 6, now: [], wait: 0 }); k.dir = 'repo-list'; s += t.cmd(108, 619, 1064, '$ gh api --paginate "/orgs/fjord-shop/repos?sort=created"', { on: 6, now: ['6@paginate'], wait: '@gh' });
    return { s: s, dy: 0 };
  };

  S[23] = function () {
    var s = k.dos([
      ['Follow the next address to the end', 'Page 1 looks like a complete list', 2, '@follow', '@because'],
      ['Set a time limit for each request', 'A silent server gives no error', 3, '@set', '@silent'],
      ['Test page two with a stand-in', 'A small company has only one page', 4, '@test', '@small']], [
      ['Put a token into the code', 'More people get the code than the key', 5, '@put', '@goes'],
      ['Call again after a 404', 'The answer stays the same', 6, '@call', '@answer'],
      ['Trust a round number: 30, 100', 'It is often the size of a page', 7, '@trust', '@size']], { H: 120 });
    s += k.duo(652, 120, 532, 'For each API that you call', 'What to do, and what to avoid', { on: 1, off: 2, wait: '@rules' }, C.BLUE[1]);
    return { s: s + part('<rect class="hl" x="90" y="560" width="1100" height="72" rx="17"/><rect class="sheet" x="96" y="566" width="1088" height="60" rx="12"/>' + k.known('metric', 134, 596, 38) + text(168, 604.5, 'Write the number of entries at the end, so a person can compare it', B), KP({ on: 8, now: ['8@number'], wait: '@write' })), dy: 0 };
  };

  // step 24: the opening again, with the new script
  S[24] = function () {
    k.dir = 'repo-list';
    var s = '', d = k.pen, z = .62, BX = 960, BY = 118;
    s += t.term(96, 108, 700, 130, 'Terminal', { on: 0, now: ['2@script'] }) + t.cmd(108, 174, 676, '$ uv run gh_repos.py fjord-shop &gt; repos.txt', { on: 1, now: ['1@script'], wait: '@new' }) + t.cmd(108, 212, 676, 'gh_repos: <tspan fill="' + OKC + '">112 repositories</tspan>', { on: 2, now: ['2@names'], wait: '@twelve' });
    s += t.who('Zoe', 150, 356, 1.04, { on: 0, now: ['1@zoe', '3@zoe'] }, {}, 0);
    s += k.duoI('source', 226, 262, 270, 'The script', '112', { on: 2, now: ['3@number'], wait: '@list' }, { s: 'font-weight:700' }) + part(text(515, 318, '=', { a: 'middle', s: 'font-size:32px;font-weight:700' }), KP({ on: 3, now: [], wait: '@same' })) + k.duoI('github', 534, 262, 262, 'The website', '112', { on: 3, now: ['3@website'], wait: '@website' }, { s: 'font-weight:700' });
    s += part(A.hl(226, 376, 570, 80, 13) + '<rect class="sheet" x="226" y="376" width="570" height="80" rx="13"/>' + k.known('package', 268, 416, 46) + text(306, 425, '104: photo-import', B), KP({ on: 4, now: ['4@photo'], wait: '@line' })) + part('<g class="own"><rect x="690" y="396" width="76" height="40" rx="11" fill="' + A.GOOD + '"/><text x="728" y="424" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">2.4</text></g>' + text(676, 425, 'new version', { a: 'end', c: 'k' }), KP({ on: 4, now: [], wait: '@gets' }));
    // the task, and the binder of the opening, now with the two pages of the new script
    s += part(A.hl(826, 376, 358, 80, 13) + '<rect class="own" x="826" y="376" width="358" height="80" rx="13" fill="#CFE8DF" stroke="#7FB59B" stroke-width="1.800"/>' + k.tick(858, 416) + text(884, 408, 'Repair the library', { s: 'font-size:21px' }) + text(884, 440, '112 of 112', { s: 'font-size:26px;font-weight:700;fill:#1F5B3E' }), KP({ on: 4, now: [], wait: '@version' }));
    s += part('<g class="own" transform="translate(' + (1005 - 345 * z / 2 - 0) + ' ' + (BY + 26) + ') scale(' + z + ')">' + A.binder(d, 0, 0, 'board') + A.binder(d, 0, 0, 'two') + [[17, 16, 100], [184, 16, 12]].map(function (q, i) { return '<text x="' + (q[0] + 73) + '" y="' + (q[1] + 86) + '" text-anchor="middle" style="font-size:35px;font-weight:600;fill:#5A6880">Page ' + (i + 1) + '</text><text x="' + (q[0] + 73) + '" y="' + (q[1] + 170) + '" text-anchor="middle" style="font-size:66px;font-weight:700;fill:#1F2A44">' + q[2] + '</text>'; }).join('') + '</g>', KP({ on: 5, now: [], wait: '@page' })) + t.txt(1005, 128, 'Page by page, to the end', { on: 5, wait: '@next' }, { a: 'middle', s: OKT });
    s += part('<rect x="96" y="494" width="1088" height="132" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 536, 'Your turn', B), KP({ on: 6, wait: 0 })) + k.num(286, 528, 1, { on: 6, wait: '@search' }) + t.txt(314, 536, 'Find a request in your scripts that gets a list', { on: 6, now: [], wait: '@search' }, { s: W65 }) + k.num(286, 588, 2, { on: 7, wait: '@look' }) + t.txt(314, 596, 'Look for the line that asks for page two', { on: 7, wait: '@look' }, { s: W65 }) + t.txt(1160, 596, 'No such line? Add the loop', { on: 7, wait: '@no' }, { a: 'end', c: 'k' });
    return { s: s, dy: 0 };
  };
})();
