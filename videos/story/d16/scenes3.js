/* Steps 9 to 14: the header, the token, the header Link, the loop, one hundred on one page, the full list. The lines of the terminals are from docs/stories/notes/d16.md. */
(function () {
  var k = KIT, S = k.S, A = AP, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, each = A.each, W65 = 'font-weight:650', REDT = 'font-weight:650;fill:#8E4636', OKT = 'font-weight:650;fill:#2B6B49', DOTS = '••••••••';
  // a request or an answer: a sheet with its headers. A header line: a name and a value
  var head = function (x, y, w, a, b, o, id) { return part('<rect class="hl" x="' + x + '" y="' + (y - 21) + '" width="' + w + '" height="34" rx="7"/><text class="mono" xml:space="preserve" x="' + (x + 12) + '" y="' + y + '" style="font-size:20px"><tspan fill="#2F6FD8" font-weight="700">' + a + ':</tspan> ' + b + '</text>', KP(o)); };
  var cover = function (x, y, w, o) { return part('<rect class="own" x="' + x + '" y="' + (y - 17) + '" width="' + w + '" height="24" rx="7" fill="#C7D3E8"/>', KP(o)); };

  // step 9
  S[9] = function () {
    var s = '', X = 400, W = 480, Y = 108;
    s += A.script(96, 226, 200, 140, { on: 0, now: ['5@scripts'] }) + A.hub(984, 226, 200, 140, { on: 0, now: [] }) + t.ar('M974,296 H902', [890, 296], { on: 0, now: [] }, NAVY, { a: 180 }) + t.ar('M390,296 H318', [306, 296], { on: 0, now: [] }, NAVY, { a: 180 });
    s += A.sheet(X, Y, W, 356, 'The answer', { on: 0, now: ['1@answer'] }, { icon: 'document' });
    s += part('<rect class="own" x="' + (X + 14) + '" y="' + (Y + 194) + '" width="' + (W - 28) + '" height="148" rx="11" fill="#DCE8FC" stroke="#7FA6E8" stroke-width="1.600"/>' + text(X + 34, Y + 228, 'Body', B) + text(X + 34, Y + 260, 'The JSON:', { c: 'k' }) + text(X + 34, Y + 290, '30 entries', { c: 'k' }), KP({ on: 1, now: ['1@body'], wait: '@body' })) + k.grid(X + 176, Y + 214, 10, 30, 28, A.BLUE, { on: 1, now: [], wait: '@json' });
    s += part('<rect class="own" x="' + (X + 14) + '" y="' + (Y + 62) + '" width="' + (W - 28) + '" height="122" rx="11" fill="#F3F6FB" stroke="#A9B9D6" stroke-width="1.600"/>', KP({ on: 2, now: [], wait: '@headers' })) + part(label(X + W - 72, Y + 25, 'Headers'), KP({ on: 2, off: 5, now: ['2@headers'], wait: '@headers' }));
    s += head(X + 20, Y + 90, W - 40, 'content-type', 'application/json', { on: 2, now: ['3@one'], wait: '@short' }) + head(X + 20, Y + 126, W - 40, 'x-ratelimit-remaining', '4999', { on: 2, now: ['3@another'], wait: L(2, '@short', 0) + 250 }) + head(X + 20, Y + 162, W - 40, 'link', '', { on: 2, now: [], wait: L(2, '@short', 0) + 500 }) + cover(X + 104, Y + 162, 340, { on: 2, now: [], wait: L(2, '@short', 0) + 500 });
    s += part(text(1084, 426, 'A name', { a: 'middle', s: W65 + ';fill:#2F6FD8' }) + text(1084, 458, 'and a value', { a: 'middle' }), KP({ on: 2, off: 3, wait: '@name' })) + t.txt(196, 426, 'The form: JSON', { on: 3, off: 4, wait: '@form' }, { a: 'middle', s: W65 }) + t.txt(1084, 426, '4,999 requests left', { on: 3, off: 4, wait: '@many' }, { a: 'middle', s: W65 });
    // the request goes the other way
    s += A.sheet(X, 498, W, 132, 'The request', { on: 4, now: ['4@request'], wait: '@request' }, { icon: 'document' }) + part('<rect class="own" x="' + (X + 20) + '" y="564" width="' + (W - 40) + '" height="44" rx="9" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="8 7"/>' + text(X + W / 2, 594, 'Who are you?', { a: 'middle', c: 'k' }), KP({ on: 4, now: ['4@who'], wait: '@who' }));
    s += t.ar('M196,376 V564 H376', [388, 564], { on: 4, now: [], wait: '@request' }, NAVY) + t.ar('M890,564 H1084 V390', [1084, 378], { on: 4, now: [], wait: '@program' }, NAVY, { a: -90 });
    // a script that reads only the body
    s += part('<rect class="own" x="' + (X + 13) + '" y="' + (Y + 61) + '" width="' + (W - 26) + '" height="124" rx="11" fill="#fff" fill-opacity=".62"/>', KP({ on: 5, now: [], wait: '@never' })) + k.ring(X + 14, Y + 194, W - 28, 148, 11, { on: 5, wait: '@body' }) + part(label(X + W - 96, Y + 25, 'Nobody reads'), KP({ on: 5, now: ['5@never'], wait: '@never' })) + t.txt(196, 210, 'Reads the body', { on: 5, wait: '@body' }, { a: 'middle', s: W65 });
    return { s: s, dy: 0 };
  };

  // step 10
  S[10] = function () {
    var s = '', X = 458, W = 440, key = function (x, y, z, c) { return k.known('key', x, y, z, c ? { c: c } : 0); };
    s += A.script(96, 118, 220, 140, { on: 0, now: ['3@script'] }) + part(key(292, 128, 54), KP({ on: 2, now: ['2@key'], wait: '@token' })) + k.duo(96, 284, 300, 'A token', 'A long secret text', { on: 2, off: 4, now: ['2@token'], wait: '@token' }, C.BLUE[1], {}, { on: 2, off: 4, wait: '@secret' });
    s += A.door(944, 134, 240, 108, 'Private', 'GitHub', { on: 0, off: '3@authorization', now: ['1@private'] }) + A.door(944, 134, 240, 108, 'Private', 'GitHub', { on: 3, now: ['3@authorization'], wait: '@authorization' }, { open: 1, ok: 1 }) + k.duo(884, 284, 300, 'Who asks?', '112 private repositories', { on: 1, off: 4, now: ['1@who'], wait: '@know' }, C.BLUE[1]);
    s += A.sheet(X, 118, W, 140, 'The request', { on: 0, now: ['3@request'] }) + part('<rect class="own" x="' + (X + 18) + '" y="188" width="' + (W - 36) + '" height="48" rx="9" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="8 7"/>' + text(X + W / 2, 220, 'Who are you?', { a: 'middle', c: 'k' }), KP({ on: 0, off: '3@header', now: ['1@asks'] })) + head(X + 14, 220, W - 28, 'Authorization', 'Bearer ' + DOTS, { on: 3, now: ['3@header'], wait: '@header' });
    s += t.ar('M326,188 H434', [446, 188], { on: 3, now: [], wait: '@sends' }, NAVY) + t.ar('M908,188 H920', [932, 188], { on: 3, now: [], wait: '@authorization' }, NAVY);
    // the same request without a token
    s += part(A.hl(96, 284, 1088, 112, 14) + '<rect class="sheet" x="96" y="284" width="1088" height="112" rx="14"/>' + text(124, 332, 'Without a token', { s: 'font-size:26px;font-weight:650' }) + text(124, 366, 'The same request', { c: 'k' }), KP({ on: 4, now: ['4@without'], wait: '@without' })) + A.code(488, 340, 200, { on: 4, now: [], wait: '@github' }, 60) + t.txt(566, 332, 'Only public repositories', { on: 4, wait: '@public' }, { s: W65 }) + t.txt(566, 366, 'Here: none', { on: 4, wait: '@public' }, { c: 'k' }) + part(label(1030, 340, 'Short list, no error'), KP({ on: 4, now: ['4@short'], wait: '@short' }));
    // where the token stands
    s += t.term(96, 424, 528, 148, 'The environment', { on: 5, now: ['5@environment'], wait: '@environment' }) + t.cmd(108, 494, 504, 'GITHUB_TOKEN=' + DOTS, { on: 5, now: ['5@values'], wait: '@environment' }) + t.txt(128, 616, 'Each program that she starts gets it', { on: 5, wait: '@each' }, { s: W65 }) + t.ok(108, 608, { on: 5, wait: '@each' }) + part(key(574, 498, 44), KP({ on: 5, now: [], wait: '@environment' }));
    s += t.ide(656, 424, 528, 148, 'gh_repos.py', { on: 6, now: ['6@code'], wait: '@never' }) + t.src(668, 498, 504, 12, 'token = ' + D.s('"' + DOTS + '"'), { on: 6, now: ['6@code'], wait: '@code' }, 'bad') + t.txt(688, 616, 'Each reader of the code has the key', { on: 6, wait: '@each' }, { s: REDT }) + t.no(668, 608, { on: 6, wait: '@each' });
    s += k.dot('m10a', 0, 'key');
    return { s: s, dy: 0, go: each(6, function (n, mv) { k.see('m10a', 0); if (mv && n === 3) A.go('m10a', 'M326,188 H446', mv, L(3, '@sends', 0), 700); }) };
  };

  // step 11
  S[11] = function () {
    k.dir = 'repo-list';
    var s = '', y = function (i) { return 172 + i * 35; }, W = 1088, X = 96, U = 'https://api.github.com/organizations/112/repos?sort=created&amp;page=';
    s += t.term(X, 104, W, 236, 'Terminal', { on: 0, now: [] }) + t.cmd(X + 12, y(0), W - 24, '$ ', { on: 0, off: 1, now: [] });
    s += t.typ('c11a', X + 12, y(0), W - 24, '$ curl -sI -H "Authorization: Bearer $GITHUB_TOKEN" \\', { on: 1, now: ['1@curl', '2@token'], wait: 0 }, L(1, '@headers', 0), 45) + t.typ('c11b', X + 12, y(1), W - 24, '    "https://api.github.com/orgs/fjord-shop/repos?sort=created" \\', { on: 2, now: [], wait: 0 }, 100, 42) + t.typ('c11c', X + 12, y(2), W - 24, '    | grep -i \'^link\'', { on: 3, now: ['3@grep'], wait: 0 }, 150, 46);
    s += t.cmd(X + 12, y(3), W - 24, 'link: &lt;' + U + '2&gt;; rel="next",', { on: 3, now: ['3@line', '4@line'], wait: '@keeps' }) + t.cmd(X + 12, y(4), W - 24, '&lt;' + U + '4&gt;; rel="last"', { on: 3, now: ['3@line', '5@second'], wait: '@keeps' });
    s += part(k.note(1166, 372, 'Example company', 'end'), KP({ on: 0 }));
    s += k.duoI('shell', X, 392, 520, 'curl', 'Sends one request', { on: 1, off: 4, now: ['1@curl'], wait: '@curl' }, {}, { on: 1, off: 4, wait: '@sends' }) + part(k.known('key', X + 40, 552, 44) + text(X + 76, 560, 'sends her token', { s: W65 }) + '<text class="mono" x="' + (X + 320) + '" y="559" style="font-size:22px;fill:#1F7F8C">-H</text>', KP({ on: 2, off: 4, now: [], wait: '@token' })) + part(k.known('document', X + 40, 610, 44) + text(X + 76, 618, 'shows only the headers', { s: W65 }) + '<text class="mono" x="' + (X + 390) + '" y="617" style="font-size:22px;fill:#1F7F8C">-sI</text>', KP({ on: 2, off: 4, now: [], wait: '@shows' })) + k.duoI('find', 664, 392, 520, 'grep', 'Keeps the line that begins with link', { on: 3, off: 4, now: ['3@grep'], wait: '@grep' }, {}, { on: 3, off: 4, wait: '@keeps' });
    var big = function (yy, n, word, nm, c, b, w1, w2, w3) { var cw = 13.8, a1 = '.../repos?sort=created&amp;', x1 = 116; return part(A.hl(X, yy, W, 104, 14) + '<rect class="sheet" x="' + X + '" y="' + yy + '" width="' + W + '" height="104" rx="14"/>', KP({ on: b, now: [], wait: w1 })) + part('<text class="mono" x="' + (x1 + 10) + '" y="' + (yy + 62) + '" style="font-size:24px">' + a1 + '</text>', KP({ on: b, now: [], wait: w1 })) + part('<g class="own"><rect x="478" y="' + (yy + 26) + '" width="126" height="54" rx="12" fill="' + k.twoTone(c) + '"/><text class="mono" x="541" y="' + (yy + 62) + '" text-anchor="middle" style="font-size:24px;fill:#fff">page=' + n + '</text></g>', KP({ on: b, now: [], wait: w2 })) + t.ar('M690,' + (yy + 53) + ' H624', [614, yy + 53], { on: b, now: [], wait: w3 }, NAVY, { a: 180 }) + part('<g class="own"><rect x="700" y="' + (yy + 26) + '" width="130" height="54" rx="12" fill="' + k.twoTone(c) + '"/><text x="765" y="' + (yy + 62) + '" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#fff">' + word + '</text></g>' + text(854, yy + 62, nm, { s: W65 }), KP({ on: b, now: [], wait: w3 })); };
    s += big(398, 2, 'next', 'The next page', '#3F8F5F', 4, '@address', '@page', '@next') + big(520, 4, 'last', 'The last page', '#46536C', 5, '@second', '@page', '@last');
    s += k.ring(96, 398, 1088, 104, 14, { on: 6, wait: '@address' }) + t.txt(110, 374, 'GitHub said it in its first answer', { on: 6, wait: '@first' }, { s: OKT });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 12: the loop, and the page that comes with each turn
  S[12] = function () {
    var s = '', X = 96, W = 654, y = function (i) { return 184 + i * 34; }, GX = 784, GW = 190, GH = 168, GG = 20, P = 27, SUMS = [0, 30, 60, 90, 112];
    s += t.ide(X, 108, W, 346, 'gh_repos.py', { on: 0, now: ['1@script'] });
    var now = [[], ['2@list'], ['2@address', '2@first'], ['3@while'], ['4@asks'], ['4@puts'], ['4@takes'], ['5@ends']];
    A.ALL.forEach(function (q, i) { s += t.src(X + 12, y(i), W - 24, q[0], q[1], { on: 0, now: now[i] }); });
    s += part('<path class="own" d="M' + (X + W + 6) + ',' + y(6) + ' h8 q8,0 8,-8 V' + (y(3) + 8) + ' q0,-8 -8,-8 h-2" fill="none" stroke="#4F8AEA" stroke-width="3.400" stroke-linecap="round"/><path class="own" d="M' + (X + W + 12) + ',' + (y(3) - 6) + ' l-7,6 l7,6" fill="none" stroke="#4F8AEA" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 3, now: [], wait: '@again' }));
    // when each page comes
    var T = [{ on: 4, wait: '@puts' }, { on: 4, wait: '@takes+400' }, { on: 4, wait: '@takes+850' }, { on: 5, wait: '@last' }];
    [30, 30, 30, 22].forEach(function (n, i) { var x = GX + (i % 2) * (GW + GG), yy = 108 + Math.floor(i / 2) * (GH + 18); s += part('<rect class="own" x="' + x + '" y="' + yy + '" width="' + GW + '" height="' + GH + '" rx="13" fill="#F3F6FB" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + text(x + GW / 2, yy + GH / 2 + 8, 'Page ' + (i + 1), { a: 'middle', c: 'k' }), KP({ on: 0, off: T[i].on + '@' + (i ? ['', 'takes', 'takes', 'last'][i] : 'puts'), now: [] }));
      s += part(A.hl(x, yy, GW, GH, 13) + '<rect class="sheet" x="' + x + '" y="' + yy + '" width="' + GW + '" height="' + GH + '" rx="13"/>' + text(x + 16, yy + 32, 'Page ' + (i + 1), { s: W65 }) + '<text x="' + (x + GW - 16) + '" y="' + (yy + 33) + '" text-anchor="end" style="font-size:25px;font-weight:700;fill:#1F2A44">' + n + '</text>' + '<g class="own">' + A.span(0, n).map(function (q) { return '<rect x="' + (x + 15 + (q % 6) * P) + '" y="' + (yy + 44 + Math.floor(q / 6) * 23.500) + '" width="22" height="19" rx="4" fill="#2F62C0"/>'; }).join('') + '</g>', KP(Object.assign({ now: [] }, T[i]))); });
    // the sum and the next address
    s += part(A.hl(GX, 484, 400, 146, 14) + '<rect class="sheet" x="' + GX + '" y="484" width="400" height="146" rx="14"/>' + text(GX + 26, 532, 'The list', B) + text(GX + 26, 568, 'names in it', { c: 'k' }), KP({ on: 2, now: ['2@list', '5@complete'], wait: '@list' })) + k.roll('r12', GX + 374, 588, SUMS, 84, { on: 2, wait: '@empty' });
    s += part(A.hl(X, 484, W, 146, 14) + '<rect class="sheet" x="' + X + '" y="484" width="' + W + '" height="146" rx="14"/>' + text(X + 26, 530, 'The next address', B), KP({ on: 2, now: ['2@address', '6@where'], wait: '@address' }));
    var ad = function (n, q, o) { return A.mono(X + 26, 588, '.../repos?sort=created' + (n > 1 ? '&amp;page=' + n : ''), Object.assign({ now: [] }, o), { z: 24, c: '#2F62C0' }); };
    s += ad(1, 0, { on: 2, off: '4@takes', wait: '@address' }) + ad(2, 0, { on: 4, off: '4@next', wait: '@takes' }).replace(/data-offwait="[^"]*"/, 'data-offwait="' + (L(4, '@takes', 0) + 360) + '"') + ad(3, 0, { on: 4, off: 5, wait: L(4, '@takes', 0) + 420 }).replace('data-off="5"', 'data-off="4" data-offwait="' + (L(4, '@takes', 0) + 810) + '"') + ad(4, 0, { on: 4, off: '5@no', wait: L(4, '@takes', 0) + 870 }) + t.txt(X + 26, 588, 'none: this was the last page', { on: 5, wait: '@no' }, { s: 'font-size:25px;font-weight:650;fill:#2B6B49' }) + t.ok(X + W - 40, 524, { on: 5, wait: '@ends' });
    s += part(k.known('github', X + W - 116, 524, 44) + text(X + W - 150, 532, 'from GitHub', { a: 'end', c: 'k' }), KP({ on: 6, now: ['6@github'], wait: '@github' }));
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      if (mv && n === 4) { var a = L(4, '@puts', 0), u = L(4, '@takes', 0); k.rollTo('r12', 5, mv, 0, [[a + 100, 1], [Math.max(a + 200, u + 450), 2], [Math.max(a + 300, u + 900), 3]]); } else if (mv && n === 5) k.rollTo('r12', 5, mv, 3, [[L(5, '@last', 0) + 100, 4]]); else k.rollTo('r12', 5, false, n < 4 ? 0 : n === 4 ? 3 : 4); }) };
  };

  // step 13: the edge moves
  S[13] = function () {
    var r = A.setup('q13', 112, 1088), s = '', BY = r.y + r.h, all = A.span(0, 112), P2 = A.at('q13', 'two', 103), b2 = A.box('q13', 'two', 1), b1 = A.box('q13', 'two', 0);
    s += [0, 1, 2, 3].map(function (i) { return A.frame('q13', 'four', i, 'Page ' + (i + 1), { on: 0, off: '3@now', now: ['1@four'] }) + A.count('q13', 'four', i, i < 3 ? 30 : 22, { on: 0, off: '3@now' }); }).join('');
    s += A.frame('q13', 'two', 0, 'Page 1', { on: 3, now: ['3@one'], wait: '@now+500' }) + A.frame('q13', 'two', 1, 'Page 2', { on: 3, now: ['3@twelve', '5@page'], wait: '@now+500' }) + A.count('q13', 'two', 0, 100, { on: 3, wait: '@one' }) + A.count('q13', 'two', 1, 12, { on: 3, wait: '@twelve' });
    s += A.squares('q13', [[all, A.GREY, { on: 0, now: [] }], [A.span(0, 100), A.BLUE, { on: 4, now: [], wait: '@one' }], [A.span(100, 112), A.BLUE, { on: 6, now: [], wait: '@reads' }], [[103], A.BAD, { on: 5, off: '6@reads', now: [], wait: '@number' }, '#7A2E1C'], [[103], A.GOOD, { on: 6, now: [], wait: '@reads' }, '#1F5B3E']]);
    s += A.edge('q13', 'two', 0, A.BLUE, { on: 4, wait: '@one' }) + A.edge('q13', 'two', 1, A.BLUE, { on: 6, wait: '@reads' });
    var a = k.anatomy(116, BY + 82, [['.../orgs/fjord-shop/repos', 'The same list', { on: 0, now: [] }, '#46536C'], ['?sort=created', 'The newest first', { on: 0, now: [] }, '#7A5FB4'], ['&per_page=100', '100 on each page', { on: 2, now: ['2@hundred'], wait: '@wish' }, '#2F6FD8', { on: 2, wait: '@hundred' }]], { z: 25, gap: 14 }); s += a.s;
    s += t.txt(116, BY + 230, 'Four requests for one list', { on: 0, off: 2, now: [] }, { s: 'font-size:26px;font-weight:650' }) + t.txt(116, BY + 230, 'GitHub gives 100 on a page, and no more', { on: 2, off: 4, wait: '@gives' }, { s: 'font-size:26px;font-weight:650' }) + t.txt(116, BY + 230, 'One large page, with no loop?', { on: 4, off: 5, wait: '@one' }, { s: 'font-size:26px;font-weight:650' }) + t.txt(116, BY + 230, 'No loop: photo-import is not read', { on: 5, off: 6, wait: '@page' }, { s: 'font-size:26px;' + REDT }) + t.txt(116, BY + 230, 'The loop reads past the edge: all 112', { on: 6, wait: '@loop' }, { s: 'font-size:26px;' + OKT });
    s += part('<path class="own" d="M' + P2[0] + ',' + (P2[1] + r.z / 2 + 4) + ' V' + (BY + 192) + '" stroke="#24345A" stroke-width="2.400" stroke-dasharray="4 5"/>', KP({ on: 5, now: [], wait: '@number' })) + t.txt(1184, BY + 224, '104: photo-import', { on: 5, wait: '@number' }, { a: 'end', s: 'font-size:25px;font-weight:650' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { if (n === 3 && mv) A.lay('q13', 'two', mv, L(3, '@now', 0) + 120, 'four', 800); else A.lay('q13', n < 3 ? 'four' : 'two'); }) };
  };

  // step 14: the terminal says 112
  S[14] = function () {
    k.dir = 'repo-list';
    var r = A.setup('q14', 378, 972, { top: 50, pad: 12 }), dx = 96 - r.box1[0]; r.box1[0] += dx; r.one = r.one.map(function (q) { return q + dx; }); var s = '', y = function (i) { return 178 + i * 37; }, W = 700, RX = 820, all = A.span(0, 112), P = A.at('q14', 'one', 103), b = A.box('q14', 'one');
    s += t.term(96, 108, W, 232, 'Terminal', { on: 0, now: [] }) + t.cmd(108, y(0), W - 24, '$ ', { on: 0, off: 1, now: [] }) + t.typ('c14', 108, y(0), W - 24, '$ uv run gh_repos.py fjord-shop &gt; repos.txt', { on: 1, now: ['1@command'], wait: 0 }, L(1, '@starts', 0), 45) + t.cmd(108, y(1), W - 24, 'gh_repos: <tspan fill="#8FD6A6">112 repositories</tspan>', { on: 2, now: ['2@line'], wait: '@line' });
    s += t.cmd(108, y(2), W - 24, '$ grep -n photo-import repos.txt', { on: 3, now: ['3@looks', '3@option'], wait: '@looks' }) + t.cmd(108, y(3), W - 24, '<tspan fill="#8FD6A6">104:photo-import</tspan>', { on: 4, now: ['4@grep'], wait: '@finds' });
    s += part(A.hl(RX, 108, 364, 232, 16) + '<rect class="sheet" x="' + RX + '" y="108" width="364" height="232" rx="16"/>' + text(RX + 28, 150, 'Repositories', B), KP({ on: 0, now: ['2@one'] })) + t.txt(RX + 28, 216, '30', { on: 0, off: '2@one' }, { s: 'font-size:64px;font-weight:700;fill:#8794AE' }) + t.txt(RX + 336, 150, 'before: 30', { on: 2, wait: '@one' }, { a: 'end', c: 'k' }) + part('<text x="' + (RX + 26) + '" y="256" style="font-size:104px;font-weight:700;fill:#2B6B49">112</text>', KP({ on: 2, now: [], wait: '@one' }));
    s += t.txt(RX + 28, 312, 'n: the number of the line', { on: 3, off: 5, wait: '@number' }, { s: W65 }) + t.txt(RX + 28, 312, 'Only the script read on', { on: 5, wait: '@only' }, { s: OKT });
    s += A.frame('q14', 'one', 0, '', { on: 2, now: ['2@one'], wait: '@one' }) + part(k.known('document', b.x + 32, 407, 32) + '<text class="mono" x="' + (b.x + 58) + '" y="414" style="font-size:22px">repos.txt</text>', KP({ on: 2, wait: '@one' })) + A.count('q14', 'one', 0, '112 lines', { on: 2, wait: '@one' });
    s += A.squares('q14', [[A.span(0, 30), A.BLUE, { on: 2, now: [], wait: '@one' }], [A.span(30, 112), A.BLUE, { on: 2, now: [], wait: '@twelve' }], [[103], A.GOOD, { on: 4, now: [], wait: '@finds' }, '#1F5B3E']]);
    s += part(label(1072, P[1], '104: photo-import', [P[0] + 16, P[1]]), KP({ on: 4, now: ['4@finds'], wait: '@finds' }));
    return k.typed({ s: s, dy: 0, go: each(5, function () { A.lay('q14', 'one'); }) }, 5);
  };
})();
