/* Steps 4 and 5: the comparison, one time. A cupboard in a box: the maker builds it at home with a screw from the pocket; a stranger in an empty room has only the box and the paper. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, t = k.work, part = k.part, text = k.text, KP = t.KP, L = k.when, F = 1.9;
  var CU = [-52, 38], BU = [26, -34], MU = [38, 14], X = D.PX, W = D.PW, d = function (a, b) { var p = D.at(a[0], a[1], a[2]), q = D.at(b[0], b[1], b[2]); return [q[0] - p[0], q[1] - p[1]]; };
  var cup = function (n, o, hole) { return D.obj('', 'D24Cup', CU[0], CU[1], 0, o, { n: n, hole: hole }, 0, [84, 40]); };
  var box = function (open, o, id) { return D.obj(id || '', 'MoveBox', BU[0], BU[1], 0, o, { open: open, w: 27, d: 15, h: 22, label: 'Cupboard' }, 0, [84, 40]); };
  // a board that goes from the box to the cupboard: three times in one sentence. at = the words
  var boards = function (id, n, list) { var a = [BU[0], BU[1], 12], b = [CU[0] + 4, CU[1] - 16, 14], v = d(a, b); return function (j, mv) {
    if (!mv || j !== n) { k.fly(id, false, [[0, [0, 0], 0]]); return; } var K = [[0, [0, 0], 0]]; list.forEach(function (w) { var u = Math.max(K[K.length - 1][0] + 30, L(n, w, 0) - 620); K.push([u, [0, 0], 0], [u + 90, [0, -30], 1, 'cubic-bezier(.45,0,.2,1)'], [u + 560, v, 1], [u + 650, v, 0], [u + 660, [0, 0], 0]); }); k.fly(id, mv, K); }; };

  S[4] = function () {
    var s = D.room('D24Home', A(0, 0, ['2@home'])), i;
    // the cupboard, from its parts to the end
    s += cup(1, A(2, '@parts+300', ['2@box'], '2@builds+420')) + cup(2, A(2, '@builds', ['2@builds'], '2@wants+420')) + cup(3, A(2, '@wants', ['2@test'], '3@one+420')) + cup(4, A(3, '@one', [], '4@stands+420')) + cup(5, A(4, '@stands', ['4@cupboard']));
    s += D.obj('b4', 'D24Board', BU[0], BU[1], 12, A(2, 0, []));
    s += box(0, A(0, 0, ['1@box'], 2)) + box(1, A(2, 0, ['2@box', '3@box'], 4)) + part('<g id="x4">' + '</g>', KP(A(4, 0))) + box(0, A(4, 0, ['4@box']), 'bx4');
    s += D.guy('m4', D.man, MU[0], MU[1], A(0, 0, ['1@man', '2@he', '3@his'])) + D.tagAt('The maker', MU[0], MU[1], 98, A(0, 0, [], 3), 6, -4);
    // the screw from the pocket
    var p = D.at(MU[0], MU[1], 38); s += part('<g id="sc4"><g class="own"><circle r="21" fill="#FFFFFF" stroke="#2F6FD8" stroke-width="3"/></g>' + D.screw(1.7) + '</g>', KP(A(3, '@takes', []))) ;
    // right: what he sells
    s += t.win(X, 96, W, 420, 'For sale', 'package', A(1, '@sells', ['1@box'], 2)) + part('<g>' + k.draw('D24Cup', X + W / 2, 440, 2.7, { n: 5 }) + '</g>', KP(A(1, '@sells', ['1@cupboard'], 2))) + t.txt(X + W / 2, 566, 'A cupboard, in a box', A(1, '@box', [], 2), { a: 'middle', s: 'font-size:30px;font-weight:700' });
    s += D.paper(A(2, 0, []), [['2@parts'], ['2@builds'], ['2@test'], ['3@screw']]) + D.ptick(0, A(2, '@parts+500')) + D.ptick(1, A(2, '@builds+200')) + D.ptick(2, A(2, '@wants+200')) + D.ptick(3, A(4, '@stands'));
    s += D.screws(434, 'In the box: 7 screws, not 8', A(3, '@screw', ['3@not'], '3@takes'), 0) + D.screws(434, 'One screw comes from the pocket', A(3, '@takes', ['3@pocket'], 4), 'ok') + part('<g transform="translate(' + (X + 48 + 385) + ' 522)"><g class="own"><rect x="-21" y="-30" width="42" height="60" rx="10" fill="#DCE8FC" stroke="#2F6FD8" stroke-width="2.6"/></g>' + D.screw(2.7) + '</g>', KP(A(3, '@pocket', [], 4))) + t.txt(X + 24, 612, 'He does not think about it', A(3, '@think', [], 4), { s: 'font-size:27px;font-weight:650;fill:#8E3A26' });
    // the box goes away on a van
    s += D.svg('<path d="M' + X + ',640 h' + W + '" stroke="#A9B2C4" stroke-width="3" stroke-linecap="round"/>', A(4, '@sends-500'));
    s += part('<g id="v4">' + k.draw('PostVan', 0, 0, 1.55, {}) + '</g>', KP(A(4, '@sends-500', ['4@away'])));
    s += D.flag(246, 176, 'It stands', 'ok', A(4, '@stands', []), 24);
    var a = [p[0] + 4, p[1]], q = D.at(CU[0] + 24, CU[1] - 14, 62), out = d([BU[0], BU[1], 0], [BU[0] + 40, BU[1] - 14, 0]);
    return { s: s.replace('<g id="x4"></g>', ''), dy: 0, go: D.go(4, [boards('b4', 2, ['@parts+500', '@builds', '@wants']), G.track('sc4', [a[0], a[1] + 14, 0], [[3, '@takes', [a[0], a[1] + 14, 1], 160], [3, '@pocket-200', [a[0] + 34, a[1] - 62, 1], 600], [3, '@think', [q[0], q[1], 1], 800], [4, '@stands', [q[0], q[1], 0], 160]]), G.track('bx4', [0, 0, 1], [[4, '@sends', [out[0], out[1], 0], 700]]), G.track('v4', [X + 110, 596, 0], [[4, '@sends', [X + 110, 596, 1], 120], [4, '@sends+350', [X + W - 110, 596, 1], 1300]])]) };
  };

  S[5] = function () {
    var s = D.room('D24Empty', A(0, 0, ['1@room', '4@room']));
    s += cup(1, A(3, '@follows+500', [], '3@line+420')) + cup(2, A(3, '@line', [], '3@line#2+420')) + cup(3, A(3, '@line#2', ['3@line#2'], '3@screw+420')) + cup(4, A(3, '@screw', ['3@missing', '5@stops']), 1);
    s += D.obj('b5', 'D24Board', BU[0], BU[1], 12, A(3, 0, [])) + D.obj('', 'D24Door', 72, 54, 0, A(3, '@screw'), {}, 0) ;
    s += box(0, A(0, 0, ['1@box'], '1@opens')) + box(1, A(1, '@opens', ['1@box', '2@box']));
    s += D.guy('m5', D.stranger, MU[0], MU[1], A(0, 0, ['1@stranger', '2@stranger', '3@stranger', '5@person'], '5@machine')) + D.tagAt('The stranger', MU[0], MU[1], 98, A(0, 0, [], 3), 6, -4);
    s += D.obj('', 'D24Machine', MU[0], MU[1], 0, A(5, '@machine', ['5@machine'], '5@stops'), {}, 1.95, [60, 28]) + D.obj('', 'D24Machine', MU[0], MU[1], 0, A(5, '@stops', ['5@stops']), { red: 1 }, 1.95, [60, 28]);
    // right: the box and the paper, line after line
    s += k.duoI('package', X, 180, W, 'A box', 'It comes from the maker', A(1, '@box', ['1@box'], 2), {}, A(1, '@box+500', [], 2)) + k.duo(X, 304, W, 'An empty room', 'No tools, no other parts', A(1, '@empty', ['1@empty'], 2), 0, {}, A(1, '@room', [], 2));
    s += D.paper(A(2, '@paper', ['2@paper']), [['3@follows'], ['3@line'], ['3@line#2'], ['3@screw']]) + k.duoI('package', X, 434, W, 'The box', 'All that came with it', A(2, '@box', ['2@box'], '3@screw')) ;
    s += D.eye('e5', A(3, 0, [], 4)) + D.ptick(0, A(3, '@line')) + D.ptick(1, A(3, '@line#2')) + D.ptick(2, A(3, '@until')) + D.ptick(3, A(3, '@missing'), 1);
    s += D.screws(434, 'In the box: 7 screws, not 8', A(3, '@screw', ['3@missing'], 4), 0);
    s += k.duo(X, 434, W, 'A good test', 'Nothing in the room can help', A(4, 0, ['4@test'], 5), D.OK, {}, A(4, '@nothing', [], 5));
    s += k.duoI('person', X, 434, W, 'A person', 'Looks for another screw', A(5, 0, ['5@person']), {}, A(5, '@looks')) + k.duoI('settings', X, 546, W, 'A machine', 'Stops at once', A(5, '@machine', ['5@machine']), {}, A(5, '@stops'));
    return { s: s, dy: 0, go: D.go(5, [boards('b5', 3, ['@follows+500', '@line', '@line#2']), G.track('e5', [0, D.py(0), 1], [[3, '@line', [0, D.py(1), 1], 300], [3, '@line#2', [0, D.py(2), 1], 300], [3, '@until+200', [0, D.py(3), 1], 300]])]) };
  };
})();
