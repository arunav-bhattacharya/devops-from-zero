/* Steps 2 to 4: the line from the web page; the building site with its album. The lines of the terminals are from docs/stories/notes/d08.md. */
(function () {
  var k = KIT, S = k.S, G = k.git, t = k.work, part = k.part, draw = k.draw, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, D = k.tokd;
  var DEF = D.k('def') + ' ' + D.f('remove') + '(book):', H = function (s) { return '<tspan fill="#E9CF5E">' + s + '</tspan>'; };

  // step 2: the log, the fault, the reset, and what is not there any more
  S[2] = function () {
    k.dir = 'bookshop';
    var s = '', X = 96, W = 724, y = function (i) { return 180 + i * 36; }, RX = 852, RW = 332, o1 = function (on, w, now, off) { return { on: on, off: off || '5@pastes', now: now || [], wait: w }; };
    s += t.term(X, 112, W, 270, 'Terminal', { on: 2, now: [], wait: 0 });
    s += t.typ('c2a', X + 12, y(0), W - 24, '$ git log --oneline -4', { on: 2, off: '5@pastes', now: ['2@git'], wait: 0 }, L(2, '@command', 0), 46);
    [H('9d8d7c6') + ' (<tspan fill="#3CCFE0">HEAD</tspan> -> <tspan fill="#3FD36B">main</tspan>) Remove a book from the cart', H('f66b595') + ' Change the number of a book', H('0b50436') + ' Add the cart', H('d24e5f5') + ' Free delivery from 20 euros'].forEach(function (q, i) { s += t.cmd(X + 12, y(i + 1), W - 24, q, o1(2, L(2, '@history', 0) + i * 260, i < 3 ? ['3@three'].concat(i ? [] : ['4@newest']) : ['3@older'])); });
    s += t.typ('c2b', X + 12, y(0), W - 24, '$ git reset --hard HEAD~3', { on: 5, off: 8, now: [], wait: '@pastes+300' }, L(5, '@git', 0), 46) + t.cmd(X + 12, y(1), W - 24, 'HEAD is now at ' + H('d24e5f5') + ' Free delivery from 20 euros', { on: 6, off: 8, now: ['6@now'], wait: '@says' });
    s += t.cmd(X + 12, y(0), W - 24, '$ git log --oneline -4', { on: 8, now: [], wait: 200 });
    [H('d24e5f5') + ' (<tspan fill="#3CCFE0">HEAD</tspan> -> <tspan fill="#3FD36B">main</tspan>) Free delivery from 20 euros', H('3bf726a') + ' Add the delivery cost', H('a1362a3') + ' Start the Bookshop project'].forEach(function (q, i) { s += t.cmd(X + 12, y(i + 1), W - 24, q, { on: 8, now: [], wait: L(8, '@log', 0) + i * 120 }); });
    s += t.cmd(X + 12, y(4), W - 24, '$ ls', { on: 8, now: ['8@ls'], wait: '@lists' }) + t.cmd(X + 12, y(5) - 3, W - 24, 'delivery.py     ideas.txt       README.md', { on: 8, now: [], wait: '@ls' });
    // Grace
    s += t.who('Grace', RX + 60, 214, 1.15, { on: 0, now: ['1@grace'] }) + part(text(RX + 122, 176, 'Developer', B) + text(RX + 122, 210, 'at Bookshop', { c: 'k' }), KP({ on: 1, wait: '@developer' }));
    s += k.duo(RX, 288, RW, 'Her morning', 'Three commits', { on: 3, off: 6, now: ['3@three'], wait: '@three' }, C.BLUE[1]);
    s += k.duo(RX, 288, RW, 'No word about it', 'Three commits left', { on: 7, now: ['7@nothing'], wait: '@nothing' }, '#C07F6E', {}, { on: 7, wait: '@three' });
    // Bookshop, and the same four commits as points
    s += part('<rect class="hl" x="89" y="105" width="738" height="514" rx="22"/><rect class="sheet" x="96" y="112" width="724" height="500" rx="16"/>' + k.known('bookshop', 458, 290, 200) + text(458, 470, 'Bookshop', { a: 'middle', s: 'font-size:48px;font-weight:700' }) + text(458, 524, 'An online shop for books', { a: 'middle', s: 'font-size:30px' }), KP({ on: 1, off: 2, now: ['1@bookshop'], wait: '@bookshop' }));
    s += part('<rect class="own" x="452" y="430" width="732" height="194" rx="20" fill="#E7EFFC" stroke="#8DB0EA" stroke-width="2"/>' + text(818, 462, 'Her morning', { a: 'middle', s: 'font-weight:650' }), KP({ on: 3, off: 4, now: [], wait: '@three' }));
    s += [['d24e5f5', '20 euros'], ['0b50436', 'Cart'], ['f66b595', 'Number'], ['9d8d7c6', 'Remove']].map(function (q, i) { var on = { on: 2, off: 4, now: i ? ['3@three'] : ['3@older'], wait: L(2, '@each', 0) + i * 260 }; return (i ? G.link(300 + i * 250, 520, 50 + i * 250, 520, on, { r: 20 }) : '') + G.commit(300 + i * 250, 520, q[0], q[1], on, { r: 20 }); }).join('');
    s += t.txt(156, 528, 'Older', { on: 3, off: 4, wait: '@older' }, { c: 'k' });
    // the fault
    s += t.ide(X, 414, 520, 156, 'cart.py', { on: 4, off: '5@pastes', now: [], wait: '@newest' }) + t.src(X + 12, 494, 496, 14, DEF, o1(4, '@newest', ['4@remove'])) + t.src(X + 12, 532, 496, 15, '    cart.' + D.f('clear') + '()', o1(4, '@newest', ['4@empties']), 'bad');
    s += k.duo(652, 414, 532, 'Remove one book', 'It empties the full cart', { on: 4, off: '5@pastes', now: ['4@remove'], wait: '@remove' }, '#C07F6E', {}, { on: 4, off: '5@pastes', wait: '@empties' });
    // the line, large, in its parts
    var a = k.anatomy(228, 462, [['git reset', 'The command', { on: 5, off: 8, now: ['5@reset'], wait: '@reset' }, '#46536C'], ['--hard', 'The option', { on: 5, off: 8, now: ['5@option'], wait: '@option' }, '#7A5FB4'], ['HEAD~3', '3 commits back', { on: 5, off: 8, now: ['5@three'], wait: '@three' }, '#B4553F', { on: 5, off: 8, wait: '@three' }]], { z: 34, gap: 58 });
    s += a.s + t.tag('Grace does not see the three', a.x[2] + a.w[2] / 2, 602, { on: 5, off: 6, now: ['5@see'], wait: '@see' });
    s += t.tag('Now she is at the older commit', 640, 602, { on: 6, off: 7, now: ['6@commit'], wait: '@commit' });
    // the files that are left
    s += k.folder(X, 408, 1088, 210, 'bookshop', { on: 8, now: [], wait: '@lists' }) + ['README.md', 'delivery.py', 'ideas.txt'].map(function (q, i) { return G.chip('', X + 34 + i * 260, 506, 226, q, { on: 8, now: [], wait: '@lists' }); }).join('') + G.chip('', X + 34 + 780, 506, 226, 'cart.py', { on: 8, now: ['8@none'], wait: '@cart' }, 'none') ;
    return k.typed({ s: s, dy: 0 }, 8);
  };

  // ---- the building site
  var A = k.site, HU = 16, HV = 12, AX = 650, AW = 534;
  var house = function (n, o) { return A.put('', 'D08House', HU, HV, o, { stage: n }); };
  var worker = function (id, o) { var p = A.at(-64, -22), c = A.at(-42, -40); return part('<g id="' + id + '">' + k.halo(p[0], p[1], 40, 18) + draw('Figure', p[0], p[1], A.F * .98, k.worker) + '</g>', KP(o)) + part(draw('D08Camera', c[0], c[1], A.F), KP({ on: 0, now: [] })); };
  var slotA = function (i) { return [AX + 12 + (i % 2) * 262, 168 + Math.floor(i / 2) * 158]; };
  var album = function (o, h) { return part('<rect class="hl" x="' + (AX - 7) + '" y="101" width="' + (AW + 14) + '" height="' + (h + 14) + '" rx="20"/><rect class="own" x="' + AX + '" y="108" width="' + AW + '" height="' + h + '" rx="14" fill="#EFE7DA" stroke="#B79F7B" stroke-width="2"/>' + text(AX + 20, 146, 'The photo album', { s: 'font-size:24px;font-weight:650' }), KP(o)); };
  var mark = function (i) { var q = slotA(i); return [q[0] + 228, q[1] + 2]; };
  var flash = function (id) { var p = A.at(-42, -40); return part('<g id="' + id + '" class="own"><path d="M0,-34 L7,-9 L30,-18 L12,1 L32,16 L8,10 L1,34 L-6,10 L-30,17 L-12,1 L-30,-17 L-7,-9 Z" fill="#FFE9A8" stroke="#E0B04C" stroke-width="2" transform="translate(' + (p[0] + 34) + ' ' + (p[1] - 112) + ')"/></g>', KP({ on: 0, now: [] })); };
  var blink = function (id, list) { return function (n, mv) { var K = [[0, [0, 0], 0]]; if (mv) list.forEach(function (q) { if (q[0] === n) { var a = L(n, q[1], 0); K.push([a, [0, 0], 0], [a + 80, [0, 0], 1], [a + 300, [0, 0], 1], [a + 480, [0, 0], 0]); } }); k.fly(id, mv && K.length > 1, K); }; };

  // step 3: one photo each evening
  S[3] = function () {
    var s = '', T0 = A.at(44, -44), q3 = slotA(2), q4 = slotA(3), from = A.at(-20, -20, 40), fl = function (q) { return [from[0] - q[0] - 125, from[1] - q[1] - 72, 0]; };
    s += part(k.under(A.RX, A.RY, 76, 58, A.F) + draw('D08Ground', A.RX, A.RY, A.F), KP({ on: 0, now: ['1@site'] }));
    s += house(2, { on: 0, off: '2@chooses', now: ['1@house'] }) + house(3, { on: 2, off: '4@new', now: ['3@roof'], wait: '@chooses' }) + house(4, { on: 4, now: ['5@house'], wait: '@new' });
    s += part('<g id="t3">' + draw('D08Tools', T0[0], T0[1], A.F * .9) + '</g>', KP({ on: 0, now: [] })) + worker('w3', { on: 0, now: ['1@somebody', '2@person'] }) + flash('f3a');
    s += t.txt(A.RX, 634, 'One photo of the full house, each evening', { on: 1, wait: '@evening' }, { a: 'middle', s: 'font-weight:650' });
    s += part('<rect class="hl" x="713" y="133" width="408" height="424" rx="16"/><rect class="sheet" x="720" y="140" width="394" height="410" rx="8"/><rect class="own" x="738" y="158" width="358" height="296" rx="4" fill="#E6EEF8"/>' + draw('D08House', 917, 372, 1.7, { stage: 2 }) + text(917, 510, 'This evening', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 1, off: 2, now: ['1@photo'], wait: '@photo' }));
    s += [['Tidy the place', 'The tools go away', '@tidies', 1], ['Choose what belongs in it', 'Today: the new roof', '@chooses', 2]].map(function (q) { var y = 80 + q[3] * 130; return k.duo(736, y, 448, q[0], q[1], { on: 2, off: 3, now: ['2' + q[2]], wait: q[2] }, C.BLUE[1]) + k.num(690, y + 47, q[3], { on: 2, off: 3, wait: q[2] }); }).join('');
    s += album({ on: 3, now: ['3@album', '5@album'], wait: 0 }, 392) + k.albumPage('', slotA(0)[0], slotA(0)[1], 0, { on: 3, now: ['5@grew'], wait: 0 }) + k.albumPage('', slotA(1)[0], slotA(1)[1], 1, { on: 3, now: ['5@grew'], wait: 0 }) + k.albumPage('a3', q3[0], q3[1], 2, { on: 3, now: ['3@roof', '5@grew'], wait: 0 }) + k.albumPage('a4', q4[0], q4[1], 3, { on: 4, now: ['5@grew'], wait: 0 });
    s += k.bookmark('b3', { on: 4, now: [], wait: '@bookmark' }) + t.tag('The bookmark: always at the newest photo', AX + AW / 2, 540, { on: 4, off: 5, now: ['4@bookmark'], wait: '@bookmark' });
    s += part([1, 2, 3, 4].map(function (n) { return draw('D08House', AX + 74 + (n - 1) * 128, 590, .62, { stage: n }); }).join('') + [0, 1, 2].map(function (n) { return k.arrow('M' + (AX + 122 + n * 128) + ',578 h20', [AX + 154 + n * 128, 578], k.NAVY); }).join(''), KP({ on: 5, now: ['5@grew'], wait: '@grew' }));
    return { s: s, dy: 0, go: G.go(5, [G.track('t3', [0, 0, 1], [[2, '@tidies', [150, 70, 0], 900]]), G.track('w3', [0, 0], []), blink('f3a', [[1, '@photo'], [3, '@photo'], [4, '@new+500']]),
      G.track('a3', fl(q3), [[3, '@goes-400', [0, 0, 1], 900]]), G.track('a4', fl(q4), [[4, '@new+600', [0, 0, 1], 900]]), G.track('b3', mark(2), [[4, '@moves', mark(3), 800]])]) };
  };

  // step 4: the bookmark goes back, the list, the wall with no photo, and where a commit is better than a photo
  S[4] = function () {
    var s = '', LY = 516, wl = [-48, 26];
    s += part(k.under(A.RX, A.RY, 76, 58, A.F) + draw('D08Ground', A.RX, A.RY, A.F), KP({ on: 0, now: [] }));
    s += house(4, { on: 0, now: ['5@house'] });
    s += A.put('', 'D08Wall', 26, -46, { on: 4, off: '4@fell', now: ['4@wall'], wait: '@wall' }, {}, 1.15) + A.put('', 'D08Wall', 26, -46, { on: 4, off: 6, now: [], wait: '@fell' }, { down: 1 }, 1.15) + worker('w4', { on: 0, now: ['1@somebody'] });
    s += album({ on: 0, off: 6, now: ['1@album'] }, 392) + [0, 1, 2, 3].map(function (i) { var q = slotA(i); return k.albumPage('', q[0], q[1], i, { on: 0, off: 6, now: i ? ['2@photos'] : [] }); }).join('');
    s += [1, 2, 3].map(function (i) { var q = slotA(i); return part('<rect class="own" x="' + (q[0] - 1) + '" y="' + (q[1] - 1) + '" width="252" height="146" rx="9" fill="#EEF0F4" fill-opacity=".72"/>', KP({ on: 1, off: '3@page', now: [], wait: L(1, '@end', 0) + i * 120 })); }).join('');
    s += k.bookmark('b4', { on: 0, off: 6, now: [] });
    s += t.tag('The album seems to end here', slotA(0)[0] + 125, 540, { on: 1, off: 2, now: ['1@end'], wait: '@end' });
    // the last page
    s += part('<rect class="hl" x="' + (AX - 6) + '" y="' + (LY - 6) + '" width="' + (AW + 12) + '" height="136" rx="16"/><rect class="sheet" x="' + AX + '" y="' + LY + '" width="' + AW + '" height="124" rx="10"/>' + text(AX + 22, LY + 33, 'Last page: where the bookmark was', { s: 'font-size:23px;font-weight:650' }), KP({ on: 2, off: 4, now: ['2@list'], wait: '@last' }));
    [['Now', 'Photo No. 1', '2@place', ['2@place']], ['Before', 'Photo No. 4', '2@bookmark', ['3@list']]].forEach(function (q, i) { s += part('<rect class="hl" x="' + (AX + 12) + '" y="' + (LY + 45 + i * 37) + '" width="' + (AW - 24) + '" height="35" rx="8"/>' + text(AX + 26, LY + 70 + i * 37, q[0], { c: 'k' }) + text(AX + 150, LY + 70 + i * 37, q[1], B), KP({ on: 2, off: 4, now: q[3], wait: L(2, '@place', 0) + i * 350 })); });
    // the wall that nobody photographed
    s += part('<rect class="own" x="' + AX + '" y="' + LY + '" width="' + AW + '" height="110" rx="10" fill="#FBF1EE" stroke="#C98F80" stroke-width="2.2" stroke-dasharray="9 8"/>' + k.xmark(AX + 44, LY + 55) + text(AX + 80, LY + 48, 'The garden wall', B) + text(AX + 80, LY + 82, 'No photo of it', { c: 'badt' }), KP({ on: 4, off: 5, now: [], wait: '@nobody' }));
    // no way from the photo to the house
    s += t.ar('M' + (AX - 10) + ',250 C' + (AX - 60) + ',150 520,130 456,196', [446, 206], { on: 5, off: 6, now: [], wait: '@build' }, '#B4553F', { a: 135, w: 4, k: 1.4 }) + part('<g transform="translate(548 158) scale(2)">' + k.xmark(0, 0) + '</g>', KP({ on: 5, off: 6, now: [], wait: '@cannot' })) + t.tag('A photo does not build the house', AX + AW / 2, 560, { on: 5, off: 6, now: ['5@cannot'], wait: '@cannot' });
    // from a commit, the files come back
    s += part('<rect class="hl" x="643" y="105" width="548" height="150" rx="20"/><rect class="sheet" x="650" y="112" width="534" height="136" rx="14"/>' + text(770, 170, 'One commit in Git', { s: 'font-size:28px;font-weight:700' }) + text(770, 208, 'Not a photo, but the files', { c: 'k' }), KP({ on: 6, now: ['6@commit'], wait: 0 })) + G.commit(712, 180, '', '', { on: 6, now: [], wait: 0 }, { r: 26 });
    ['README.md', 'delivery.py', 'cart.py'].forEach(function (q, i) { var y = 330 + i * 84; s += t.ar('M712,' + (i ? y - 60 : 258) + ' V' + (y + 23) + ' H760', [772, y + 23], { on: 6, now: [], wait: L(6, '@brings', 0) + i * 300 }, k.NAVY) + G.chip('', 784, y, 300, q, { on: 6, now: ['6@file'], wait: L(6, '@brings', 0) + 150 + i * 300 }) + t.ok(1130, y + 23, { on: 6, wait: L(6, '@exactly', 0) + i * 160 }); });
    s += t.txt(784, 610, 'Each file comes back exactly', { on: 6, wait: '@exactly' }, { s: 'font-weight:650;fill:#2F7D55' });
    return { s: s, dy: 0, go: G.go(6, [G.track('w4', [0, 0], []), G.track('b4', mark(3), [[1, '@bookmark', mark(0), 1100], [3, '@find', mark(3), 1000]])]) };
  };
})();
