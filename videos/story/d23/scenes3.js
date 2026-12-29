/* Steps 7 and 8: the branch, and the page of the pull request. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, R = k.pr, t = k.work, part = k.part, text = k.text, KP = t.KP, NAVY = k.NAVY, L = k.when;

  S[7] = function () {
    k.dir = 'olivia'; var s = '', TW = 690, c = function (i, v, o, b) { return D.c(96, 92, TW, i, v, o, b); }, M = 560, U = 424, P = [170, 380, 600], BX = 790, RX = 820, RW = 364;
    s += t.who('Olivia', 240, 270, 1.9, A(1, 0, ['2@olivia'], 5)) + t.who('Tom', 480, 270, 1.9, A(1, '@second', ['1@person'], 5));
    s += D.row(M, [[P[0], 'ok', 'd223b05', 'Start the prices', A(0, 0)], [P[1], 'bad', 'eda6352', '5 percent off', A(0, 0)], [P[2], 'new', '139dbb2', 'Revert', A(0, 0)]]) + G.label('m7', 'main', 'main', A(0, 0, ['3@main', '6@main']));
    s += D.price(RX, 96, RW, 'The team wants', '5% off', '', A(1, '@discount', ['1@discount'], 2)) + D.codeline(RX, 100, RW, 'DISCOUNT = 0.5', 'bad', A(2, '@old', ['2@wrong'], 3), 34) + k.duo(RX, 196, RW, 'A trial', 'Does the new way stop it?', A(2, '@tries', ['2@stop'], 3), 0, {}, A(2, '@does', [], 3));
    // the free place, then the branch
    s += part('<rect class="own" x="640" y="' + (U - 78) + '" width="544" height="136" rx="22" fill="#F4F1FB" stroke="#A998D6" stroke-width="2.200" stroke-dasharray="9 8"/>', KP(A(3, '@place')));
    s += k.duoI('branch', RX, 96, RW, 'A branch', 'A place that is not main', A(3, '@branch', ['3@branch'], 4), {}, A(3, '@branch+300', [], 4)) + k.duoI('branch', RX, 96, RW, 'A line of work', 'With a name of its own', A(4, 0, ['4@line'], 7), {}, A(4, '@name', [], 7));
    s += D.wire(BX, U, P[2], M, A(3, '@branch', [], '6@commit'), { c: 'br', dash: 1 }) + D.point(BX, U, 'br', A(3, '@branch', ['4@commits'], '6@commit'), { dash: 1 });
    s += D.wire(BX, U, P[2], M, A(6, '@commit'), { c: 'br' }) + D.point(BX, U, 'br', A(6, '@commit', ['6@commit']), { sha: 'e148977' });
    s += G.label('b7', 'five-percent-off', 'branch', A(5, '@five', ['5@name']));
    s += D.term(96, 92, TW, 4, 'Olivia', A(5, 0)) + D.typ('t7', 96, 92, TW, 0, '$ git switch -c five-percent-off', A(5, 0, ['5@create']), L(5, '@git', 0), 48) + c(1, "Switched to a new branch 'five-percent-off'", A(5, '@off', ['5@off'])) + c(2, '$ git commit -am "5 percent off"', A(6, '@makes', ['6@makes'])) + c(3, '[five-percent-off e148977] 5 percent off', A(6, '@commit', []));
    s += D.codeline(900, U - 27, 270, 'DISCOUNT = 0.5', '', A(6, '@five', ['6@five']), 26) + D.codeline(900, M - 27, 270, 'DISCOUNT = 0', 'ok', A(6, '@main', ['6@zero']), 26) + t.ar('M640,560 H880', [892, 560], A(6, '@main'), '#8E9BB3', { w: 3, dash: 1 });
    s += k.duoI('document', RX, 96, RW, 'Branches in full', 'A lesson of its own', A(7, '@lesson', ['7@branches']), {}, A(7, '@explains'));
    var on = function (x, y) { return G.on(x, y - 3); };
    return k.typed({ s: s, dy: 0, go: D.go(7, [G.track('m7', on(P[2], M), []), G.track('b7', on(P[2], M - 42), [[6, '@commit+100', on(BX, U), 800]])]) }, 7);
  };

  S[8] = function () {
    k.dir = 'olivia'; var s = '', TW = 716, c = function (i, v, o, b) { return D.c(96, 92, TW, i, v, o, b); }, RX = 824, RW = 364, PY = 276, PH = 370, M = 560, U = 442, TT = k.tw2('5 percent off', 27, 650);
    var hist = function (x, o, ob, g) { return D.row(M, [[x + 80, 'bad', 'eda6352', '', o], [x + 230, 'new', '139dbb2', '', o]]) + (g ? '<g id="' + g + '">' : '<g>') + D.wire(x + 400, U, x + 230, M, ob, { c: 'br' }) + D.point(x + 400, U, 'br', ob, { sha: 'e148977', msg: '5 percent off' }) + '</g>'; };
    s += D.term(96, 92, TW, 3, 'Olivia', A(0, 0)) + D.idle(96, 92, TW, A(0, 0, [], '2@pushes')) + c(0, '$ git push -u origin five-percent-off', A(2, '@pushes', ['2@pushes'], 3)) + c(1, ' * [new branch]   five-percent-off -> five-percent-off', A(2, '@shared', ['2@copy'], 3)) + c(1, 'Creating pull request for five-percent-off into main ...', A(4, '@title')) + c(2, 'https://github.com/.../shop/pull/12', A(5, '@page')) + D.typ('t8', 96, 92, TW, 0, '$ gh pr create --fill', A(3, 0, ['3@create', '4@fill']), L(3, '@types', 0) + 200, 48);
    s += D.place(96, 290, 520, 350, 'laptop', 'Laptop of Olivia', A(0, 0, ['1@laptop'], 5), 'Olivia') + D.place(664, 290, 520, 350, 'github', 'GitHub', A(0, 0, ['2@github'], 5));
    s += hist(96, A(0, 0, [], 5), A(0, 0, ['1@branch', '4@commit'], 5)) + G.label('m8', 'main', 'main', A(0, 0, [], 5)) + G.label('b8', 'five-percent-off', 'branch', A(0, 0, ['1@branch'], 5));
    s += hist(664, A(0, 0, [], 5), A(2, '@pushes', ['2@shared'], 5), 'g8') + G.label('m8g', 'main', 'main', A(0, 0, [], 5)) + G.label('b8g', 'five-percent-off', 'branch', A(2, '@github', ['2@copy'], 5));
    s += t.who('Tom', RX + 70, 220, 1.5, A(1, '@another', ['1@person'], 2), {}, 0) + part(text(RX + 160, 148, 'Tom', { s: 'font-size:28px;font-weight:700' }) + text(RX + 160, 186, 'sees nothing'), KP(A(1, '@person', [], 2)));
    s += k.duoI('github', RX, 130, RW, 'GitHub', 'The shared copy', A(2, '@github', ['2@github'], 3), {}, A(2, '@shared', [], 3)) + k.duoI('github', RX, 130, RW, 'gh', 'GitHub for the terminal', A(3, '@tool', ['3@tool'], 4), {}, A(3, '@terminal', [], 4)) + k.duoI('commit', RX, 130, RW, '5 percent off', 'The title', A(4, '@title', ['4@title'], 5), {}, A(4, '@title+200', [], 5));
    // the page
    s += R.page(96, PY, 1088, PH, A(5, 0, ['5@page', '6@page'])) + R.tabs(96, PY, 1088, 0, A(5, 0)) + k.ring(114, PY + 57, TT + 3, 34, 8, A(5, '@title', [], 6)) + k.ring(125 + TT, PY + 57, 46, 34, 8, A(6, '@twelve', [], 7));
    s += k.duoI('pull-request', RX, 130, RW, 'The question', 'Can it go into main?', A(5, '@question', ['5@question'], 6), {}, A(5, '@go', [], 6)) + k.ring(172 + k.tw2('Merged', 20, 600), PY + 101, 688, 35, 8, A(5, '@question', [], 6)) + R.commit(116, PY + 236, 700, 'e148977', '5 percent off', A(5, '@question', []));
    s += k.duoI('pull-request', RX, 130, RW, 'A pull request', 'Number 12', A(6, '@pull', ['6@pull'], 7), {}, A(6, '@number', [], 7)) + k.duoI('bookshop', RX, 130, RW, 'The shop', 'Still €20.00', A(7, '@nothing', ['7@shop'], 8), {}, A(7, '@shop', [], 8)) + k.duoI('person', RX, 130, RW, 'Tom', 'The reviewer', A(8, '@reviewer', ['8@tom']), {}, A(8, '@person'));
    s += R.side(864, PY + 214, 296, 'Reviewers', 'Tom', '', A(8, '@page'), A(8, '@reviewer', ['8@tom']));
    var on = function (x, y) { return G.on(x, y - 3); }, a = on(96 + 230, M), b = on(96 + 400, U), a2 = on(664 + 230, M), b2 = on(664 + 400, U);
    return k.typed({ s: s, dy: 0, go: D.go(8, [G.track('m8', a, []), G.track('b8', b, []), G.track('m8g', a2, []), G.track('b8g', b2, []), G.track('g8', [-568, 0, 0], [[2, '@pushes', [-568, 0, 1], 100], [2, '@pushes', [0, 0, 1], 1000]])]) }, 8);
  };
})();
