/* Steps 5 to 8: the three places, and the three commits of the morning. The places stand at the same position in all steps (parts-git.js). */
(function () {
  var k = KIT, S = k.S, G = k.git, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, D = k.tokd, NAVY = k.NAVY;
  var H = function (s) { return '<tspan fill="#E9CF5E">' + s + '</tspan>'; }, RD = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }, GR = function (s) { return '<tspan fill="#8FD6A6">' + s + '</tspan>'; };
  var TX = 96, TW = 724, ty = function (i) { return 162 + i * 36; }, RX = 844, RW = 340; k.gitTerm = { x: TX, w: TW, y: ty, rx: RX, rw: RW, H: H, RD: RD, GR: GR };
  var cmd = function (i, s, o) { return t.cmd(TX + 12, ty(i), TW - 24, s, o); }, term = function (o, h) { return t.term(TX, 96, TW, h || 194, 'Terminal', o); }; k.gitTerm.cmd = cmd; k.gitTerm.term = term;

  // step 5: the working folder, the hidden folder, the repository
  S[5] = function () {
    k.dir = '~'; var s = '', X = G.X;
    s += t.who('Grace', 146, 196, 1.05, { on: 0, off: 4, now: ['2@grace'] }) + k.duo(236, 142, 440, 'The project has an album too', 'A memory of each commit', { on: 1, off: '1@but', now: ['1@album'], wait: '@each' }, C.BLUE[1]) + k.duo(236, 142, 440, 'The folder of Bookshop', 'Grace works in it', { on: 1, off: 4, now: ['1@folder'], wait: '@but' }, C.BLUE[1]);
    s += G.place('w', { on: 1, now: ['1@bookshop', '2@working'], wait: '@folder' }, { name: 0 }) + G.name('w', { on: 2, wait: '@working' });
    s += G.file('', 'w', 0, 'README.md', { on: 1, now: [], wait: '@folder' }) + G.file('', 'w', 1, 'delivery.py', { on: 1, now: ['2@changes'], wait: '@folder' });
    s += t.ide(400, 304, 784, 264, 'delivery.py', { on: 2, off: 3, now: ['2@opens'], wait: '@opens' }) + [D.s('"""The delivery cost of Bookshop, in euros."""'), '', 'COST = ' + D.n('4')].map(function (q, i) { return t.src(412, 384 + i * 38, 760, i + 1, q, { on: 2, off: 3, now: [], wait: '@opens' }); }).join('') + t.src(412, 498, 760, 4, 'FREE_FROM = ' + D.n('30'), { on: 2, off: '2@changes', now: [], wait: '@opens' }) + t.src(412, 498, 760, 4, 'FREE_FROM = ' + D.n('20'), { on: 2, off: 3, now: ['2@changes'], wait: '@changes' });
    // today, and no yesterday
    s += part('<rect class="hl" x="393" y="353" width="390" height="236" rx="22"/><rect class="sheet" x="400" y="360" width="376" height="222" rx="16"/>' + k.known('clock', 462, 424, 76) + text(520, 438, 'Today', { s: 'font-size:36px;font-weight:700' }) + '<text class="mono" x="426" y="506" style="font-size:22px">delivery.py</text><text class="mono" x="426" y="544" style="font-size:24px">FREE_FROM = 20</text>', KP({ on: 3, off: 4, now: ['3@today'], wait: '@today' })) + part('<rect class="own" x="808" y="360" width="376" height="222" rx="16" fill="#F7F9FC" stroke="#A9B9D6" stroke-width="2.200" stroke-dasharray="9 8"/>' + text(840, 438, 'Yesterday', { s: 'font-size:36px;font-weight:700;fill:#7685A0' }) + '<text class="mono" x="840" y="506" style="font-size:22px">delivery.py</text><text class="mono" x="840" y="544" style="font-size:24px">FREE_FROM = ?</text>', KP({ on: 3, off: 4, now: [], wait: '@cannot' }));
    // git init, in the folder test
    s += t.txt(640, 210, 'The project needs a memory', { on: 4, off: '4@command', wait: '@project' }, { a: 'middle', s: 'font-size:38px;font-weight:700' }) + term({ on: 4, now: [], wait: '@command' }) + cmd(0, '$ git init test', { on: 4, now: ['4@git'], wait: '@command' }) + cmd(1, 'Initialized empty Git repository in ~/test/.git/', { on: 4, now: ['5@empty'], wait: '@test' }) + cmd(2, '$ ls -a test', { on: 5, now: ['5@ls'], wait: '@command' }) + cmd(3, '.       ..      <tspan fill="#3CCFE0">.git</tspan>', { on: 5, now: ['5@git#2'], wait: '@shows' });
    s += k.duoI('git', RX, 146, RW, 'git init', 'Makes the memory', { on: 4, off: '5@empty', now: ['4@init'], wait: '@init' }, {}, { on: 4, off: '5@empty', wait: '@makes' }) + k.duoI('folder', RX, 146, RW, 'The folder .git', 'The repository', { on: 5, now: ['5@folder', '6@repository'], wait: '@folder' });
    s += k.folder(548, 340, 636, 230, 'test', { on: 4, off: 6, now: ['4@test'], wait: '@folder' }) + t.txt(866, 484, 'Empty', { on: 4, off: '5@shows', wait: '@test' }, { a: 'middle', c: 'k' }) + G.chip('', 730, 454, 272, '.git', { on: 5, off: 6, now: ['5@git'], wait: '@shows' }, 0, 'folder');
    // the repository of Bookshop
    s += G.place('r', { on: 6, now: ['6@repository'], wait: 0 }) + part(text(1168, 337, 'bookshop/.git', { a: 'end', c: 'k', s: 'font-size:21px' }), KP({ on: 6, wait: '@memory' }));
    s += G.HIST.slice(0, 3).map(function (q, i) { var o = { on: 6, now: ['6@commit'], wait: L(6, '@puts', 0) + i * 330 }; return (i ? G.link(X[i], G.Y, X[i - 1], G.Y, o) : '') + G.commit(X[i], G.Y, q[0], q[1], o); }).join('');
    return { s: s, dy: 0 };
  };

  // the state of the repository in the morning: three commits
  var three = function () { return G.row(G.HIST.slice(0, 3), { on: 0, now: [] }); };

  // step 6: the staging area
  S[6] = function () {
    k.dir = 'bookshop'; var s = '', c = G.slot('w', 3), d = G.slot('s', 3), id = [c[0] - d[0], 0, 0];
    s += term({ on: 3, now: [], wait: 0 }) + G.place('w', { on: 0, now: [] }) + G.place('r', { on: 0, now: [] }) + three();
    s += G.file('', 'w', 0, 'README.md', { on: 0, now: [] }) + G.file('', 'w', 1, 'delivery.py', { on: 0, now: [] }) + G.file('', 'w', 2, 'ideas.txt', { on: 2, now: ['2@ideas', '3@know'], wait: '@ideas' }, 0, 'document') + G.file('', 'w', 3, 'cart.py', { on: 2, now: ['2@cart', '4@cart'], wait: '@cart' });
    s += G.place('s', { on: 1, off: '4@add', now: [], wait: '@third' }, { dash: 1 }) + part(text(433, 480, 'A third', { a: 'middle', s: 'font-weight:650' }) + text(433, 512, 'place', { a: 'middle', s: 'font-weight:650' }), KP({ on: 1, off: '4@add', wait: '@third' }));
    s += G.place('s', { on: 4, now: ['6@staging'], wait: '@add' }, { name: 0 }) + G.name('s', { on: 6, wait: '@staging' });
    s += G.file('f6', 's', 3, 'cart.py', { on: 4, now: ['6@cart'], wait: 0 }, 'new');
    // the terminal
    s += cmd(0, '$ git status --short', { on: 3, off: 5, now: ['3@git'], wait: '@asks' }) + cmd(1, RD('??') + ' cart.py', { on: 3, off: 5, now: ['3@two'], wait: '@form' }) + cmd(2, RD('??') + ' ideas.txt', { on: 3, off: 5, now: ['3@two'], wait: '@form' }) + cmd(3, '$ git add cart.py', { on: 4, off: 5, now: ['4@types'], wait: '@types' });
    s += cmd(0, '$ git status --short', { on: 5, now: [], wait: 200 }) + cmd(1, GR('A') + '  cart.py', { on: 5, now: ['5@a'], wait: '@cart' }) + cmd(2, RD('??') + ' ideas.txt', { on: 5, now: ['5@ideas'], wait: '@cart' });
    // at the right
    s += t.who('Grace', 150, 190, 1.05, { on: 0, off: 3, now: ['2@grace'] }) + k.duo(240, 142, 440, 'Not each change belongs together', 'So Git has a place between', { on: 1, off: 3, now: ['1@because'], wait: '@because' }, C.BLUE[1]) + part('<rect class="hl" x="713" y="135" width="478" height="108" rx="16"/><rect class="sheet" x="720" y="142" width="464" height="94" rx="10"/>' + k.known('clock', 770, 189, 58) + text(816, 181, 'Tuesday morning', B) + text(816, 215, 'Ten o’clock', { c: 'k' }), KP({ on: 2, off: 3, now: ['2@ten'], wait: '@ten' }));
    s += k.duo(RX, 146, RW, '??', 'Git does not know it', { on: 3, off: 4, now: ['3@question'], wait: '@question' }, '#C07F6E', {}, { on: 3, off: 4, wait: '@know' }) + k.duo(RX, 146, RW, 'git add', 'Only the cart goes in', { on: 4, off: 5, now: ['4@add'], wait: '@add' }, C.OK[1]) + k.duo(RX, 146, RW, 'A = added', 'The ideas stay outside', { on: 5, off: 6, now: ['5@added'], wait: '@added' }, C.OK[1], {}, { on: 5, off: 6, wait: '@ideas' }) + k.duo(RX, 146, RW, 'Staging area', 'Prepares the next commit', { on: 6, off: 7, now: ['6@place'], wait: '@place' }, '#CDB07B', {}, { on: 6, off: 7, wait: '@prepare' }) + k.duo(RX, 146, RW, 'Without this place', 'The ideas go in too', { on: 7, now: ['7@without'], wait: '@without' }, '#C07F6E', {}, { on: 7, wait: '@takes' });
    s += part('<path d="M' + (G.X[3] - 20) + ',' + G.Y + ' H' + (G.X[2] + 30) + '" class="own" stroke="#A9B3C4" stroke-width="3.400" stroke-dasharray="3 8" stroke-linecap="round"/>', KP({ on: 7, now: [], wait: '@commit' })) + G.mark(G.X[3], G.Y, 'bad', { on: 7, wait: '@commit' }, { dash: 1 }) + t.txt(G.X[3], G.Y - 34, 'One commit', { on: 7, wait: '@commit' }, { a: 'middle', s: 'font-size:21px;font-weight:600' });
    var F = [[760, 566], [946, 566]]; s += G.chip('x6a', F[0][0], F[0][1], 170, 'cart.py', { on: 7, now: [], wait: 0 }) + G.chip('x6b', F[1][0], F[1][1], 190, 'ideas.txt', { on: 7, now: [], wait: 0 }, 'bad', 'document');
    return { s: s, dy: 0, go: G.go(7, [G.track('f6', id, [[4, '@add', [0, 0, 1], 900]]), G.track('x6a', [c[0] - F[0][0], c[1] - F[0][1], 0], [[7, '@takes', [0, 0, 1], 1100]]), G.track('x6b', [G.slot('w', 2)[0] - F[1][0], G.slot('w', 2)[1] - F[1][1], 0], [[7, '@takes', [0, 0, 1], 1100]])]) };
  };

  // step 7: one commit, large
  S[7] = function () {
    k.dir = 'bookshop'; var s = '', o0 = { on: 0, off: 3, now: [] }, bk = { on: 7, now: [], wait: 0 }, T = [['Who', 'Grace', '@name'], ['When', '10:00', '@time'], ['Why', 'Add the cart', '@message'], ['Parent', 'd24e5f5', '@before']];
    s += term({ on: 0, now: [] }) + cmd(0, '$ git commit -m "Add the cart"', { on: 1, now: ['1@git'], wait: '@git' }) + cmd(1, '[main ' + H('0b50436') + '] Add the cart', { on: 2, now: ['2@id'], wait: 0 }) + cmd(2, ' 1 file changed, 7 insertions(+)', { on: 2, now: [], wait: 0 }) + cmd(3, ' create mode 100644 cart.py', { on: 2, now: [], wait: 0 });
    s += k.ring(TX + 12 + 12 + 6 * 12, ty(1) - 13, 84, 26, 4, { on: 2, off: 3, wait: '@id' });
    s += k.duo(RX, 146, RW, 'git commit', 'Saves the staging area', { on: 1, off: 2, now: ['1@saves'], wait: '@saves' }, C.BLUE[1]) + k.duo(RX, 146, RW, '0b50436', 'The name of this commit', { on: 2, off: 3, now: ['2@short'], wait: '@short' }, C.BLUE[1], {}, { on: 2, off: 3, wait: '@name' }) + k.duo(RX, 146, RW, 'The full project', 'At one moment', { on: 3, off: 5, now: ['3@full'], wait: '@full' }, C.BLUE[1], {}, { on: 3, off: 5, wait: '@moment' }) + k.duo(RX, 146, RW, 'The history', 'From commit to parent', { on: 5, off: 6, now: ['5@history'], wait: '@parent' }, C.BLUE[1]) + k.duo(RX, 146, RW, 'Stored one time', 'If a file did not change', { on: 6, off: 7, now: ['6@stores'], wait: '@stores' }, C.OK[1]) + k.duo(RX, 146, RW, 'cart.py', 'The same in all three', { on: 7, now: ['7@same'], wait: '@same' }, C.OK[1]);
    // the three places: at the start, and again at the end
    [[o0, 1], [bk, 0]].forEach(function (q) { var o = q[0], n = q[1], cart = n ? [] : ['7@cart'];
      s += G.place('w', o) + G.place('s', o) + G.place('r', o) + G.row(G.HIST.slice(0, 3), o) + G.file('', 'w', 0, 'README.md', o) + G.file('', 'w', 1, 'delivery.py', o) + G.file('', 'w', 2, 'ideas.txt', o, 0, 'document') + G.file('', 'w', 3, 'cart.py', Object.assign({}, o, { now: cart }), n ? 0 : 'new') + G.file('', 's', 3, 'cart.py', Object.assign({}, o, { now: cart }), 'new');
      var c = n ? { on: 2, off: 3, now: ['2@id', '2@commit'], wait: 0 } : bk; s += G.link(G.X[3], G.Y, G.X[2], G.Y, c) + G.commit(G.X[3], G.Y, '0b50436', 'Cart', c); });
    s += part('<path class="own" d="M919,548 V570" stroke="#6FAF86" stroke-width="3" stroke-linecap="round"/>', KP({ on: 7, now: [], wait: '@cart' })) + G.chip('', 836, 574, 166, 'cart.py', { on: 7, now: ['7@cart'], wait: '@cart' }, 'new');
    // the commit as a card: all files at the left, the facts at the right
    s += part('<rect class="hl" x="89" y="297" width="738" height="350" rx="24"/><rect class="sheet" x="96" y="304" width="724" height="336" rx="18"/>' + text(170, 351, 'Commit 0b50436', { s: 'font-size:28px;font-weight:700' }) + '<path class="rule" d="M120,374 H796"/>', KP({ on: 3, off: 7, now: ['3@commit', '4@keeps'], wait: 0 })) + G.commit(134, 341, '', '', { on: 3, off: 7, now: [], wait: 0 }, { r: 17 });
    s += t.txt(126, 410, 'All files', { on: 3, off: 7, wait: '@all' }, { c: 'k' }) + ['README.md', '.gitignore', 'delivery.py', 'cart.py'].map(function (q, i) { return G.chip('', 124, 424 + i * 52, 214, q, { on: 3, off: 7, now: q === 'README.md' ? ['6@file'] : [], wait: L(3, '@files', 0) + i * 130 }, i === 3 ? 'new' : 0); }).join('');
    s += T.map(function (q, i) { return part('<rect class="hl" x="372" y="' + (392 + i * 58) + '" width="428" height="50" rx="10"/>' + text(388, 425 + i * 58, q[0], { c: 'k' }) + (i === 3 ? '<text class="mono" x="500" y="' + (425 + i * 58) + '" style="font-size:22px">' + q[1] + '</text>' : text(500, 425 + i * 58, q[1], B)), KP({ on: 4, off: 7, now: ['4' + q[2]], wait: q[2] })); }).join('');
    // the chain, newest at the top, each arrow down to the parent
    s += G.HIST.slice(0, 4).map(function (q, i) { var y = 610 - i * 88, o = { on: 5, off: 7, now: ['5@chain'], wait: L(5, '@points', 0) + (3 - i) * 380 }; return (i ? part('<g class="own"><path d="M880,' + (y + 20) + ' V' + (y + 58) + '" stroke="#6F84A8" stroke-width="3.400" stroke-linecap="round"/><path d="M880,' + (y + 68) + ' l-8,-14 l8,3 l8,-3 z" fill="#6F84A8"/></g>', KP(Object.assign({}, o, { now: [], wait: o.wait + 200 }))) : '') + G.commit(880, y, '', '', o) + part('<text class="mono" x="908" y="' + (y + 7) + '" style="font-size:20px">' + q[0] + '</text>', KP({ on: 5, off: 7, wait: o.wait })) + part(text(1008, y + 7, q[1], { s: 'font-size:21px;font-weight:600' }), KP({ on: 5, off: 7, wait: o.wait })); }).join('');
    s += G.chip('', 1012, 365, 172, 'README.md', { on: 6, off: 7, now: ['6@file'], wait: '@stores' }, 'new', 0);
    s += part('<g class="own" fill="none" stroke="#3F8F5F" stroke-width="3" stroke-linecap="round"><path d="M1096,346 q40,0 40,14"/><path d="M1108,434 q28,0 28,-16"/></g>', KP({ on: 6, off: 7, now: [], wait: '@file' }));
    return { s: s, dy: 0 };
  };

  // step 8: three small commits
  S[8] = function () {
    k.dir = 'bookshop'; var s = '', CX = [96, 468, 840], W = 344, M = ['Add the cart', 'Change the number', 'Remove a book'], TM = ['10:00', '11:00', '12:00'], ID = ['0b50436', 'f66b595', '9d8d7c6'], at = [{ on: 0 }, { on: 2, wait: '@commit' }, { on: 3, wait: '@commit' }], FN = [['add', 'book'], ['change', 'book, number'], ['remove', 'book']];
    s += term({ on: 0, now: [] }) + ['$ git commit -m "Add the cart"', '[main ' + H('0b50436') + '] Add the cart', ' 1 file changed, 7 insertions(+)', ' create mode 100644 cart.py'].map(function (q, i) { return cmd(i, q, { on: 0, off: 2, now: [] }); }).join('');
    s += cmd(0, '$ git add cart.py', { on: 2, now: ['2@git'], wait: '@first' }) + cmd(1, '$ git commit -m "Change the number of a book"', { on: 2, now: ['2@git#2'], wait: '@git#2' }) + cmd(2, '[main ' + H('f66b595') + '] Change the number of a book', { on: 2, now: [], wait: '@commit+500' }) + cmd(3, ' 1 file changed, 4 insertions(+)', { on: 2, now: [], wait: '@commit+500' });
    [1, 2].forEach(function (i) { s += G.link(CX[i] + 18, 334, CX[i - 1] + 212, 334, at[i]); });
    ID.forEach(function (q, i) { var x = CX[i], o = at[i], n = i ? [(i + 1) + '@commit'] : [];
      s += G.commit(x + 18, 334, '', '', Object.assign({}, o, { now: n.concat(['5@each']) }));
      s += part('<g class="own"><rect x="' + (x + 48) + '" y="312" width="104" height="42" rx="10" fill="#EDF3FD"/></g><text class="mono" x="' + (x + 58) + '" y="340" style="font-size:20px">' + q + '</text>' + text(x + 166, 341, TM[i], { c: 'k', s: 'font-size:21px' }) + text(x + 2, 390, M[i], B), KP(Object.assign({ now: [] }, o)));
      s += part('<rect class="hl" x="' + (x - 6) + '" y="406" width="' + (W + 12) + '" height="224" rx="18"/><rect class="sheet" x="' + x + '" y="412" width="' + W + '" height="212" rx="12"/>' + k.head(x, 412, W, 'source', 'cart.py', '#EDF1F8'), KP(Object.assign({ now: i === 2 ? ['3@three'] : [] }, o)));
      for (var j = 0; j <= i; j++) s += part('<rect class="hl" x="' + (x + 10) + '" y="' + (470 + j * 50) + '" width="' + (W - 20) + '" height="42" rx="8"/>' + (j === i ? '<rect class="own" x="' + (x + 12) + '" y="' + (472 + j * 50) + '" width="' + (W - 24) + '" height="38" rx="7" fill="#E3F1E7"/>' : '') + '<text class="mono" x="' + (x + 24) + '" y="' + (498 + j * 50) + '" style="font-size:20px">def ' + FN[j][0] + '(' + FN[j][1] + ')</text>', KP(Object.assign({}, o, { now: j === i ? ['5@read', (i === 2 ? '3@functions' : '1@number')].slice(0, 1) : [] }))); });
    s += part('<rect class="own" x="468" y="312" width="344" height="312" rx="16" fill="#FFFFFF" fill-opacity=".7" stroke="#A9B9D6" stroke-width="2.200" stroke-dasharray="9 8"/><g>' + k.known('clock', 520, 420, 56) + text(562, 412, 'Eleven', B) + text(562, 444, 'Change the number', { c: 'k' }) + '</g>', KP({ on: 1, off: 2, now: [], wait: '@eleven' }));
    s += k.duo(RX, 146, RW, 'The same two commands', 'git add, then git commit', { on: 1, off: 3, now: ['1@two'], wait: '@two' }, C.BLUE[1]) + k.duo(RX, 146, RW, 'Three functions', 'add, change, remove', { on: 3, off: 4, now: ['3@three'], wait: '@three' }, C.BLUE[1]);
    // why small ones
    s += k.duo(RX, 96, RW, 'One large commit', 'Three reasons in one', { on: 4, now: [], wait: '@large' }, '#C07F6E') + k.duo(RX, 196, RW, 'Three small commits', 'One reason for each', { on: 4, off: 6, now: ['4@small', '5@undo'], wait: '@small' }, C.OK[1], {}, { on: 4, off: 6, wait: '@reason' }) + k.duo(RX, 196, RW, 'Message: “changes”', 'Helps nobody', { on: 6, now: ['6@changes'], wait: '@changes' }, '#C07F6E', {}, { on: 6, wait: '@helps' });
    s += G.mark(CX[2] + 18, 334, 'lost', { on: 5, off: 6, wait: '@undo' }, { dash: 1 }) + t.ok(CX[0] + 326, 382, { on: 5, off: 6, wait: '@without' }) + t.ok(CX[1] + 326, 382, { on: 5, off: 6, wait: '@without' }) + part(k.known('undo', CX[2] + 324, 378, 40), KP({ on: 5, off: 6, wait: '@undo' }));
    return { s: s, dy: 0 };
  };
})();
