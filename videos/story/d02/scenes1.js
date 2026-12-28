/* Steps 2 to 4: the tool that is there and is not found; the flat with its five keys (the comparison, one time). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, E = 'cubic-bezier(.45,0,.2,1)', A = k.hall, R = k.kc, RED = '#B4553F', OK = '#3F8F5F';

  // step 2: five tools, gh is asked, its file, its full path
  S[2] = function () {
    var s = '', N = ['git', 'python', 'gh', 'kind', 'docker'], i, T = k.tt(96, 214, 640, 286, 'Terminal', { on: 0, now: ['4@terminal'] }, 72, 36), X = 764, W = 420;
    s += t.who('Mia', 146, 180, .95, { on: 0, now: ['1@mia'] }, {}, 0) + k.duoI('bookshop', 226, 102, 460, 'Mia, new developer', 'Her first morning at Bookshop', { on: 0, off: '2@five', now: ['1@mia', '1@bookshop'] });
    N.forEach(function (n, j) { var x = 226 + j * 194, w = 180, u = '@' + n; s += k.toolC(x, 114, w, n, { on: 2, off: n === 'gh' ? 99 : '3@needs', now: n === 'gh' ? ['2@gh', '3@gh'] : ['2' + u], wait: u }) + (n === 'gh' ? '' : k.toolC(x, 114, w, n, { on: 3, wait: '@needs', now: [] }, { pale: 1 })); });
    s += T.s + T.idle(0, { on: 0, off: '4@asks' }) + T.cmd(0, '$ gh --version', { on: 4, now: ['4@asks'], wait: '@asks' }) + T.out(1, k.NOTFOUND, { on: 4, now: ['4@command'], wait: '@command' }, 1);
    s += T.idle(2, { on: 4, off: '5@looks', wait: '@command' }) + T.cmd(2, '$ ls /opt/homebrew/bin/gh', { on: 5, now: ['5@looks'], wait: '@looks' }) + T.out(3, '/opt/homebrew/bin/gh', { on: 5, now: ['5@file'], wait: '@file' });
    s += T.idle(4, { on: 5, off: '6@types', wait: '@file' }) + T.cmd(4, '$ /opt/homebrew/bin/gh --version', { on: 6, now: ['6@types'], wait: '@types' }) + T.out(5, 'gh version 2.105.0 (2026-11-17)', { on: 6, now: ['6@answers'], wait: '@answers' });
    // what gh is, the folder with the file
    s += k.duoI('github', X, 214, W, 'gh', 'It talks to github.com', { on: 3, off: '5@folder', now: ['3@talks'], wait: '@talks' }) + k.duoI('browser', X, 330, W, 'GitHub, a website', 'Keeps the code of a team', { on: 3, off: '5@folder', now: ['3@website', '3@keeps'], wait: '@github' }, { c: 'k' }, { on: 3, off: '5@folder', wait: '@keeps' });
    s += k.folder(X, 214, W, 172, '/opt/homebrew/bin', { on: 5, now: ['5@folder'], wait: '@folder' }) + k.file(X + 28, 290, 'gh', { on: 5, now: ['5@file'], wait: '@file' }, { w: W - 56, icon: 'github' }).s + t.txt(X + W - 52, 324, 'It is there', { on: 5, wait: '@there' }, { a: 'end', s: 'font-weight:650;fill:#2F7D55' });
    s += k.duoI('github', X, 406, W, 'gh works', 'Version 2.105.0', { on: 6, now: ['6@answers'], wait: '@answers' }, { s: 'font-weight:650;fill:#2F7D55' });
    // the way that is missing
    s += k.card(96, 530, 1088, 110, k.known('shell', 160, 585, 58) + text(204, 594, 'The terminal', { s: 'font-size:27px;font-weight:650' }), { on: 7, now: [], wait: '@tool' });
    s += part(k.known('github', 1000, 585, 58) + text(1044, 594, 'gh', { s: 'font-size:27px;font-weight:650' }) + '<g transform="translate(1112 585) scale(1.3)">' + k.tick(0, 0) + '</g>', KP({ on: 7, now: [], wait: '@good' }));
    s += part('<g class="own"><path d="M384,585 H480 M868,585 H952" stroke="' + RED + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 11"/></g>' + text(674, 594, 'It does not know the folder', { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#8E3A26' }), KP({ on: 7, now: [], wait: '@not' }));
    return { s: s, dy: 4 };
  };

  // step 3: five keys, three on the ring, two in the drawer, the cellar door
  S[3] = function () {
    var s = '', KW = ['@front', '@flat', '@letter', '@cellar', '@bike'], i;
    s += A.room({ on: 0, now: ['1@flat'] }) + A.night({ on: 4, wait: 0 });
    for (i = 0; i < 5; i++) s += A.lab(i, { on: 2, now: ['2' + KW[i]].concat(i === 3 ? ['4@cellar'] : []), wait: KW[i] });
    s += A.mark(3, { on: 5, wait: '@not' }, 1) + A.mia('m3', { on: 0, now: ['1@your'] });
    s += R.card({ on: 2, now: ['3@ring', '4@ring'], wait: '@keys' }) + R.title('Five keys', { on: 2, off: '3@three', wait: '@keys' }) + R.title('Your key ring', { on: 3, wait: '@ring' });
    s += R.none(3, '', { on: 3, off: '5@cellar', wait: '@other+500' }) + R.none(4, '', { on: 3, wait: '@other+500' }) + R.none(3, 'No cellar key', { on: 5, wait: '@not' }, 1);
    s += R.body({ on: 3, wait: '@other', now: ['3@drawer'] });
    for (i = 0; i < 5; i++) s += R.key('k3' + i, i, { on: 2, now: ['2' + KW[i]], wait: KW[i] });
    s += R.ring(3, { on: 3, wait: '@ring' }) + R.front('d3', { on: 3, wait: '@other' }) + k.scan('c3', R.x + 22, R.row(0), R.w - 44, 44, { on: 4, off: 5, wait: '@look' }) + R.ghost({ on: 5, wait: '@have' });
    return { s: s, dy: 6, go: k.each(5, function (n, mv) {
      var a = A.at(-128, 4), b = A.spot(3), u, i;
      if (n === 4 && mv) { u = L(4, '@stand', 0) - 900; u = Math.max(200, u); k.fly('m3', mv, [[0, a, 1], [u, a, 1, E], [u + 1700, b, 1]]); } else k.fly('m3', false, [[0, n > 3 ? b : a, 1]]);
      for (i = 0; i < 5; i++) { var d = i > 2 ? R.toDrawer(i) : [0, 0]; u = L(3, n === 3 ? '@lie' : 0, 0) + (i - 3) * 250; if (n === 3 && mv && i > 2) k.fly('k3' + i, mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 900, d, 1]]); else k.fly('k3' + i, false, [[0, n > 2 ? d : [0, 0], 1]]); }
      if (n === 3 && mv) { u = L(3, '@kitchen', 0) + 300; k.fly('d3', mv, [[0, [0, R.OPEN], 1], [u, [0, R.OPEN], 1, E], [u + 600, [0, 0], 1]]); } else k.fly('d3', false, [[0, [0, 0], 1]]);
      u = L(4, n === 4 ? '@look' : 0, 0); if (n === 4 && mv) k.fly('c3', mv, [[0, [0, 0], 1], [u + 500, [0, 0], 1, E], [u + 800, [0, 46], 1], [u + 1200, [0, 46], 1, E], [u + 1500, [0, 92], 1]]); else k.fly('c3', false, [[0, [0, 92], 1]]);
    }) };
  };

  // step 4: the two keys go on the ring, each door one time; then the difference: two tools with one name
  S[4] = function () {
    var s = '', OFF = '5@laptop', i, X = 120, W = 660, H = W * .6;
    s += A.room({ on: 0, off: OFF, now: [] });
    for (i = 0; i < 5; i++) s += A.lab(i, { on: 0, off: OFF, now: [] }) + A.mark(i, { on: 3, off: OFF, wait: L(3, '@go', 0) + 350 + i * 620 });
    s += A.mia('m4', { on: 0, off: OFF, now: ['1@careful'] });
    s += R.card({ on: 0, off: OFF, now: ['2@ring'] }) + R.title('Your key ring', { on: 0, off: OFF }) + R.none(3, '', { on: 0, off: '2@ring' }) + R.none(4, '', { on: 0, off: '2@ring' });
    s += R.body({ on: 0, off: OFF, now: ['2@drawer'] });
    for (i = 0; i < 5; i++) s += R.key('k4' + i, i, { on: 0, off: OFF, now: [] }) + t.ok(R.x + R.w - 40, R.row(i), { on: 4, off: OFF, wait: L(4, '@opens', 0) + i * 130 });
    s += R.ring(3, { on: 0, off: '2@ring' }) + R.ring(5, { on: 2, off: OFF, wait: '@ring' }) + R.front('d4', { on: 0, off: OFF });
    // the laptop
    s += t.laptop(X, 124, W, { on: 5, now: ['5@laptop'], wait: '@laptop' }, '<rect class="own" x="' + (X + 4) + '" y="128" width="' + (W - 8) + '" height="' + (H - 8) + '" rx="8" fill="#F1F5FC"/>' + text(X + 34, 176, 'The list of folders', B));
    ['From Homebrew', 'From Apple'].forEach(function (q, j) { var y = 210 + j * 140; s += part('<g class="own"><circle cx="' + (X + 56) + '" cy="' + (y + 52) + '" r="22" fill="' + NAVY + '"/><text x="' + (X + 56) + '" y="' + (y + 62) + '" text-anchor="middle" style="font-size:28px;font-weight:700;fill:#fff">' + (j + 1) + '</text></g>', KP({ on: 5, wait: '@laptop' })) + k.card(X + 100, y, W - 140, 104, k.known('git', X + 152, y + 52, 62) + text(X + 202, y + 46, 'git', { s: 'font-size:30px;font-weight:700' }) + text(X + 202, y + 80, q, { c: 'k' }), { on: 5, now: ['5@same'], wait: L(5, '@two', 0) + j * 260 }); });
    s += k.duo(826, 215, 358, 'The same name', 'Two tools with the name git', { on: 5, now: [], wait: '@same' }, C.BLUE[1]);
    s += k.duo(826, 355, 358, 'The first one starts', 'The second one waits', { on: 6, now: ['6@first'], wait: '@first' }, OK);
    return { s: s, dy: 6, go: k.each(6, function (n, mv) {
      var i, u, a = A.spot(3), K = [[0, a, 1]], g = L(3, n === 3 ? '@go' : 0, 0);
      for (i = 0; i < 5; i++) { var d = i > 2 ? R.toDrawer(i) : [0, 0]; u = L(2, n === 2 ? '@go' : 0, 0) + (i - 3) * 250; if (n === 2 && mv && i > 2) k.fly('k4' + i, mv, [[0, d, 1], [u, d, 1, E], [u + 800, [0, 0], 1]]); else k.fly('k4' + i, false, [[0, n > 1 ? [0, 0] : d, 1]]); }
      if (n === 2 && mv) { u = L(2, '@drawer', 0) - 200; k.fly('d4', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 450, [0, R.OPEN], 1]]); } else if (n === 3 && mv) k.fly('d4', mv, [[0, [0, R.OPEN], 1, E], [500, [0, 0], 1]]); else k.fly('d4', false, [[0, [0, n === 2 ? R.OPEN : 0], 1]]);
      if (n === 3 && mv) { K.push([Math.max(100, g - 700), a, 1, E]); for (i = 0; i < 5; i++) { K.push([g + i * 620 + 60, A.spot(i), 1]); K.push([g + i * 620 + 250, A.spot(i), 1, E]); } k.fly('m4', mv, K); } else k.fly('m4', false, [[0, n > 2 ? A.spot(4) : a, 1]]);
    }) };
  };
})();
