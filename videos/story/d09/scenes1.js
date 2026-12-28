/* Step 2: the Monday. Step 5: a branch. Step 6: the three copies. The lines of the terminals are from docs/stories/notes/d09.md. */
(function () {
  var k = KIT, S = k.S, G = k.git, U = k.U, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, H = U.H, RD = U.RD, GR = U.GR, o0 = U.o0;
  // the large fork: Tom above, Nina below. [x, y]
  var F = U.F = { base: [200, 474], tom: [560, 392], n1: [470, 548], n2: [790, 548], r: 18 };
  U.fork = function (o, f) {      // o: { base, tom, nina, n2 } = the options of each part
    f = f || {}; var s = '', r = F.r, w = function (a, b, q, c) { return U.wire(F[a][0], F[a][1], F[b][0], F[b][1], q, { r: r, c: c }); }, p = function (a, c, q, sha, msg, g) { return U.point(F[a][0], F[a][1], c, q, { r: r, sha: sha, msg: msg, g: g }); };
    if (o.tom) s += w('tom', 'base', o.tom) + p('tom', 'tom', o.tom, '4086691', 'The price is never below zero');
    if (o.nina) s += '<g id="' + (f.g || 'nn' + k.step) + '">' + w('n1', 'base', o.nina) + w('n2', 'n1', o.n2 || o.nina) + p('n1', 'nina', o.nina, 'ca5e1be', 'One card, one payment') + p('n2', 'nina', o.n2 || o.nina, 'df68047', 'Test: a card pays one time') + '</g>';
    return s + p('base', 'ok', o.base, '0790545', 'Add the gift cards');
  };
  // a name beside a point, at its right
  U.side = function (id, x, y, name, kind, o, f) { f = f || {}; var w = k.tw2(name, 22, 650) + 30, c = G.K[kind] || kind; return part((id ? '<g id="' + id + '">' : '<g>') + '<rect class="hl" x="' + (x + 5) + '" y="' + (y - 25) + '" width="' + (w + 12) + '" height="50" rx="17"/><g class="own"><path d="M' + x + ',' + y + ' l13,-9 v18 z" fill="' + c + '"/><rect x="' + (x + 11) + '" y="' + (y - 19) + '" width="' + w + '" height="38" rx="11" fill="' + (f.dash ? '#fff' : k.twoTone(c)) + '"' + (f.dash ? ' stroke="' + c + '" stroke-width="2.4" stroke-dasharray="7 5"' : '') + '/><text x="' + (x + 11 + w / 2) + '" y="' + (y + 7.6) + '" text-anchor="middle" style="font-size:22px;font-weight:650;fill:' + (f.dash ? c : '#fff') + '">' + name + '</text></g></g>', KP(o)); };

  S[2] = function () {
    k.dir = 'tom'; var s = '', c = function (i, x, o) { return U.cmd('t', i, x, o); };
    // who they are
    s += t.who('Tom', 170, 196, 1.2, { on: 0, off: 5, now: ['1@tom'] }) + part(text(236, 158, 'Developer', B) + text(236, 192, 'at Bookshop', { c: 'k' }), KP({ on: 1, off: 5, wait: '@developer' }));
    s += part('<rect class="hl" x="89" y="299" width="1102" height="312" rx="24"/><rect class="sheet" x="96" y="306" width="1088" height="298" rx="18"/>' + k.known('bookshop', 286, 455, 170) + text(410, 440, 'Bookshop', { s: 'font-size:52px;font-weight:700' }) + text(410, 500, 'An online shop for books', { s: 'font-size:32px' }), KP({ on: 1, off: 2, now: ['1@bookshop'], wait: '@bookshop' }));
    s += t.who('Nina', 1090, 196, 1.2, { on: 2, off: 5, now: ['2@nina', '3@nina'], wait: '@nina' });
    s += k.duoI('branch', 470, 122, 420, 'gift-cards', 'One shared branch', { on: 2, off: 5, now: ['2@shared'], wait: '@both' }, {}, { on: 2, off: 5, wait: '@shared' });
    s += t.ar('M400,169 H444', [458, 169], { on: 2, off: 5, now: [], wait: '@push' }, G.C.tom, { w: 4, k: 1.3 }) + t.ar('M1010,169 H916', [902, 169], { on: 2, off: 5, now: [], wait: '@push' }, G.C.nina, { a: 180, w: 4, k: 1.3 });
    // the two lines
    s += U.fork({ base: { on: 2, now: ['2@together'], wait: '@together' }, tom: { on: 4, now: ['4@one'], wait: '@one' }, nina: { on: 3, now: ['3@rule', '4@two'], wait: '@thursday' }, n2: { on: 3, now: ['3@test', '4@two'], wait: '@friday' } }, { g: 'n2g' });
    s += U.side('', F.tom[0] + 26, F.tom[1], 'Laptop of Tom', 'tom', { on: 4, now: ['4@laptop', '7@laptop'], wait: '@laptop' }) + U.side('l2o', 0, 0, 'origin: the shared branch', 'shared', { on: 3, now: ['7@shared'], wait: '@pushed' });
    s += t.txt(F.n1[0], 509, 'Thursday', { on: 3, off: '7@shared', wait: '@thursday' }, { a: 'middle', c: 'k', s: 'font-size:22px' }) + t.txt(F.n2[0], 509, 'Friday', { on: 3, off: '7@shared', wait: '@friday' }, { a: 'middle', c: 'k', s: 'font-size:22px' });
    // the refused push, and the force
    s += U.term('t', { on: 5, now: [], wait: 0 });
    s += c(0, '$ git push', { on: 5, off: 8, now: ['5@push'], wait: 0 }) + c(1, ' ! ' + RD('[rejected]') + ' gift-cards -> gift-cards (fetch first)', { on: 5, off: 8, now: ['5@refused'], wait: '@refused' }) + k.ring(120 + 12 * 39, 162 + 36 - 13, 13 * 12, 26, 5, { on: 5, off: 7, wait: '@fetch' });
    s += c(2, '$ git push --force', { on: 6, off: 8, now: ['6@force'], wait: '@pushed' }) + c(3, ' + df68047...4086691 gift-cards -> gift-cards (forced update)', { on: 7, off: 8, now: ['7@forced'], wait: '@answer' });
    s += c(0, '$ python3 -m unittest', { on: 8, now: ['8@test'], wait: 0 }) + c(1, 'Ran 2 tests in 0.000s', { on: 8, now: ['8@two'], wait: '@says' }) + c(2, GR('OK'), { on: 8, now: ['8@good'], wait: '@good' });
    s += U.card('t', 0, 'Refused', 'Fetch first', { on: 5, off: 6, now: ['5@reason'], wait: '@refused' }, U.CLAY, { on: 5, off: 6, wait: '@fetch' }) + U.card('t', 0, 'Not read', 'Fetch first', { on: 6, off: 7, now: ['6@not'], wait: '@not' }, U.CLAY) + U.card('t', 0, 'forced update', 'A normal line', { on: 7, off: 8, now: ['7@normal'], wait: '@normal' }, U.CLAY);
    [[978, '2', 'Now', '@two', '#1F2A44'], [1118, '3', 'With hers', '@three', '#8E9BB3']].forEach(function (q, i) { s += part('<rect class="hl" x="' + (q[0] - 66) + '" y="91" width="132" height="204" rx="20"/><rect class="' + (i ? 'own' : 'sheet') + '" x="' + (q[0] - 60) + '" y="97" width="120" height="192" rx="14"' + (i ? ' fill="#F7F9FC" stroke="#A9B9D6" stroke-width="2.200" stroke-dasharray="9 8"' : '') + '/>' + text(q[0], 210, q[1], { a: 'middle', s: 'font-size:88px;font-weight:700;fill:' + q[4] }) + text(q[0], 262, q[2], { a: 'middle', s: 'font-size:21px;font-weight:600' }), KP({ on: 8, now: ['8' + q[3]], wait: q[3] })); });
    // what falls away
    s += t.no(F.n1[0] + 34, F.n1[1] - 30, { on: 7, wait: '@same' }) + t.no(F.n2[0] + 34, F.n2[1] - 30, { on: 7, wait: '@same' });
    var A = [F.n2[0] + 26, F.n2[1]], Z = [F.tom[0] + 214, F.tom[1]];
    return { s: s, dy: 0, go: G.go(8, [G.track('n2g', [0, 0, 1], [[7, '@shared', [0, 0, .32], 700]]), G.track('l2o', A, [[7, '@shared-400', Z, 900]])]) };
  };

  // step 5: a branch is a name for one commit
  S[5] = function () {
    k.dir = 'tom'; var s = '', c = function (i, x, o) { return U.cmd('t', i, x, o); }, NX = 900, band = function (x, y, h, c, st, o) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + (1184 - x) + '" height="' + h + '" rx="22" fill="' + c + '" stroke="' + st + '" stroke-width="1.6"/>', KP(Object.assign({ now: [] }, o))); };
    s += band(380, 350, 128, '#EDF6F6', '#B9D8D8', { on: 3, off: 7, wait: '@line' }) + band(330, 506, 128, '#F5F0FA', '#D3C1E6', { on: 3, off: 7, wait: '@line' });
    s += U.fork({ base: { on: 1, now: ['1@same', '2@from'], wait: '@wednesday' }, tom: { on: 2, off: 7, now: ['2@each', '4@points', '6@commit'], wait: '@each' }, nina: { on: 2, off: 7, now: ['2@each'], wait: '@added' }, n2: { on: 2, off: 7, now: ['2@each'], wait: '@added+500' } });
    s += t.who('Tom', 170, 176, 1, { on: 1, off: 6, now: ['1@tom'], wait: 0 }) + t.who('Nina', 1110, 176, 1, { on: 1, off: 6, now: ['1@nina'], wait: '@nina' });
    var top = function (a, b, o, col, o2) { return k.duo(400, 126, 480, a, b, o, col, {}, o2); };
    s += top('Wednesday', 'Both have the same last commit', { on: 1, off: 2, now: ['1@last'], wait: '@same' }) + top('Two lines', 'Tom above, Nina below', { on: 2, off: 3, now: ['2@two'], wait: '@two' }) + k.duoI('branch', 400, 126, 480, 'A branch', 'One line of work', { on: 3, off: 4, now: ['3@branch'], wait: '@branch' }) + k.duoI('branch', 400, 126, 480, 'Only a name', 'It points at one commit', { on: 4, off: 5, now: ['4@name'], wait: '@small' }, {}, { on: 4, off: 5, wait: '@points' }) + top('A new commit', 'The name moves one step', { on: 5, off: 6, now: ['5@moves'], wait: '@new' });
    s += U.wire(NX, 392, F.tom[0], 392, { on: 5, off: 6, wait: '@commit' }, { r: 18 }) + U.point(NX, 392, 'tom', { on: 5, off: 6, now: ['5@commit'], wait: '@commit' }, { r: 18, msg: 'The next commit' });
    s += U.side('fl5', 0, 0, 'gift-cards', 'shared', { on: 4, off: 7, now: ['4@name', '5@name', '6@name'], wait: '@name' });
    s += U.term('t', { on: 6, off: 7, now: [], wait: 0 }) + c(0, '$ git branch -v', { on: 6, off: 7, now: ['6@git'], wait: '@git' }) + c(1, '* ' + GR('gift-cards') + ' 4086691 The price is never below zero', { on: 6, off: 7, now: ['6@name'], wait: '@shows' }) + c(2, '  main       cf60dbb Start the checkout', { on: 6, off: 7, now: [], wait: '@shows+300' });
    s += U.card('t', 0, 'The name', 'And its commit', { on: 6, off: 7, now: ['6@name'], wait: '@name' }, 0, { on: 6, off: 7, wait: '@commit' });
    // one line for all
    var y = 500, o7 = { on: 7, now: [], wait: '@without' };
    s += k.duo(400, 126, 480, 'Only one line for all', 'Half of the work is in it', o7, U.CLAY, {}, { on: 7, wait: '@unfinished' });
    s += U.wire(560, y, F.base[0], F.base[1], { on: 7, wait: '@unfinished' }, { r: 18 }) + U.point(560, y, 'bad', { on: 7, now: ['7@unfinished'], wait: '@unfinished' }, { r: 18, msg: 'Not finished' }) + t.who('Tom', 560, 340, 1.3, { on: 7, now: [], wait: '@person' });
    s += U.wire(900, y, 560, y, { on: 7, wait: '@others' }, { r: 18, dash: 1 }) + U.point(900, y, 'lost', { on: 7, now: [], wait: '@others' }, { r: 18, dash: 1, msg: 'She must wait' }) + t.who('Nina', 900, 340, 1.3, { on: 7, now: ['7@others'], wait: '@others' });
    var P = [F.tom[0] + 26, 392], Z = [NX + 26, 392];
    return { s: s, dy: 0, go: G.go(7, [G.track('nn5', [0, 0, 1], []), G.track('fl5', P, [[5, '@moves', Z, 700], [6, '@the', P, 300]])]) };
  };

  // step 6: three copies, three names
  S[6] = function () {
    var s = '', AT = function (on, w, now, off) { return { on: on, off: off, now: now || [], wait: w }; }, two = function (i, icon, a, b, o, o2) { return k.duoI(icon, [96, 652][i], 146, 532, a, b, o, {}, o2); };
    s += U.box('t', { on: 0, now: ['1@laptop'] }) + U.box('n', { on: 0, now: ['1@other', '7@laptop'] }) + U.box('o', { on: 2, now: ['2@shared', '3@origin'], wait: '@team' });
    s += U.base('t', o0) + U.tomLine('t', { on: 0, now: ['1@commit', '6@different'] }) + U.base('n', o0) + U.ninaLine('n', { on: 0, now: ['7@change'] }, { on: 0, now: ['6@different', '7@change'] });
    s += U.base('o', AT(2, '@copy')) + '<g id="on6">' + U.ninaLine('o', AT(2, '@copy'), { on: 2, now: ['6@different'], wait: '@copy' }) + '</g><g id="ot6">' + U.tomLine('o', AT(7, 0)) + '</g>';
    s += U.ask(640, 474, { on: 1, off: 2, now: [], wait: '@how' }, 2) + t.txt(640, 210, 'From one laptop to the other one?', { on: 1, off: 2, wait: '@commit' }, { a: 'middle', s: 'font-size:40px;font-weight:700' });
    s += k.duoI('github', 374, 146, 532, 'The shared copy', 'For example at GitHub', AT(2, '@shared', ['2@shared'], 3), {}, AT(2, '@github', [], 3));
    s += two(0, 'github', 'A remote', 'A copy in another place', AT(3, '@copy', ['3@remote'], 4), AT(3, '@copy', [], 4)) + two(1, 'branch', 'origin', 'The usual name of this remote', AT(3, '@origin', ['3@origin'], 4), AT(3, '@origin', [], 4));
    s += two(0, 'laptop', 'git push', 'From a laptop to origin', AT(4, '@push', ['4@push'], 5), AT(4, '@origin', [], 5)) + two(1, 'laptop', 'git fetch', 'From origin to a laptop', AT(4, '@fetch', ['4@fetch'], 5), AT(4, '@origin#2', [], 5)) + U.way('push', 't', AT(4, '@push', ['4@push'], 5)) + U.way('fetch', 'n', AT(4, '@fetch', ['4@fetch'], 5));
    s += k.duoI('branch', 374, 146, 532, 'gift-cards', 'In three places', AT(5, '@branch', ['5@three'], 6), {}, AT(5, '@three', [], 6)) + k.duoI('branch', 374, 146, 532, 'Each name moves alone', 'So they can point at different commits', AT(6, '@each', ['6@alone'], 7), {}, AT(6, '@different', [], 7));
    s += U.tag('a6', 'gift-cards', 'shared', AT(5, '@two', ['5@two', '6@names'])) + U.tag('b6', 'gift-cards', 'shared', AT(5, '@origin', ['5@origin', '6@names'], '7@moved'), { side: 'down' }) + U.tag('c6', 'gift-cards', 'shared', AT(5, '@laptops', ['5@laptops', '6@names']), { side: 'down' }) + U.tag('d6', 'gift-cards', 'shared', AT(7, '@moved', ['7@name']));
    s += two(0, 'github', 'origin after the force', 'Without the commits of Nina', AT(7, '@force', ['7@force']), AT(7, '@moved')) + two(1, 'laptop', 'The laptop of Nina', 'Both commits are still here', AT(7, '@nina', ['7@nina']), AT(7, '@not'));
    s += U.way('push', 't', AT(7, '@force'), { c: '#B4553F' });
    return { s: s, dy: 0, go: G.go(7, [G.track('on6', [0, 0, 1], [[7, '@moved', [0, 60, 0], 700]]), U.send('ot6', -U.STEP, 7, '@force', 900), U.put('a6', 't', 'tom'), U.put('b6', 'o', 'n2'), U.put('c6', 'n', 'n2'), U.put('d6', 'o', 'tom')]) };
  };
})();
