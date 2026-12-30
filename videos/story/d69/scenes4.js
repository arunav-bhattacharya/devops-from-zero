/* Steps 14 to 18: the full night by time, the list of places, the same ten cards by time and place, the split alarm, and the full night again. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, W = k.watch, A = k.al, D = A.D, TT = k.d69term, small = k.d69small, BLUE = '#2F6FD8', BAD = '#B4553F', E = 'cubic-bezier(.45,0,.2,1)', CX = k.alarmsAt[0], CY = k.alarmsAt[1], D0 = k.tokd;

  S[14] = function () {
    k.dir = 'alarm-storm'; var s = '', X = 100, Y = 176, TX = 580, TW = 604, y = function (i) { return 172 + i * 34; };
    s += '<g>' + A.zone(X, Y, 'time', { on: 3, now: ['3@one'], wait: '@one' }) + '</g>' + A.night('p14n', X, Y, { on: 1, wait: '@counts' }, { show: { on: 4, wait: '@seven' } });
    s = part('<rect class="sheet" x="' + (X - 12) + '" y="' + (Y - 44) + '" width="351" height="494" rx="15"/>' + text(X + 4, Y - 17, 'alarms.csv', { s: 'font-size:21px;font-weight:650' }), KP({ on: 0, off: '3@one', now: [] })) + s;
    [97, 158, 163, 180, 193, 209, 225].forEach(function (n, i) { var c = A.cell(X, Y, n); s += part('<rect class="own" x="' + (c[0] - 4) + '" y="' + (c[1] - 4) + '" width="25" height="25" rx="7" fill="none" stroke="' + BAD + '" stroke-width="3.6"/>', KP({ on: 4, now: [], wait: L(4, '@hidden', 0) + i * 90 })); });
    s += t.term(TX, 98, TW, 288, 'Terminal', { on: 0, now: [] }) + t.cmd(TX + 12, y(0), TW - 24, '$ wc -l alarms.csv', { on: 1, now: ['1@wc'], wait: 0 }) + t.cmd(TX + 12, y(1), TW - 24, '     300 alarms.csv', { on: 1, now: ['1@hundred'], wait: '@three' });
    s += t.typ('c14a', TX + 12, y(2), TW - 24, '$ python3 group.py --by time', { on: 2, now: [], wait: 0 }, L(2, '@without', 0), 46) + t.cmd(TX + 12, y(3), TW - 24, ' 300  web-17 does not answer', { on: 3, now: ['3@three'], wait: 0 }) + t.cmd(TX + 12, y(4), TW - 24, '1 group', { on: 3, now: ['3@one'], wait: '@one' }) + t.cmd(TX + 12, y(5), TW - 24, 'hidden: 7, split: 0, right: 293', { on: 4, now: ['4@seven'], wait: 0 });
    s += D(TX, 408, TW, 'From 300 alarms to one line', 'It looks perfect', 3, '@from', '', { off: 4, w2: '@looks' }) + A.score(TX, 406, TW, [7, 0, 293], [{ on: 4, now: ['4@seven'], wait: '@seven' }, { on: 4, now: [], wait: '@seven' }, { on: 4, now: [], wait: '@seven' }]);
    s += part('<rect class="sheet" x="' + TX + '" y="520" width="' + TW + '" height="118" rx="15"/><g class="own">' + W.bellD(TX + 80, 564, 46, A.C.box) + W.bellD(TX + TW - 100, 564, 46, A.C.certificate) + '</g>' + text(TX + 80, 620, 'The box', { a: 'middle', s: 'font-size:22px;font-weight:600' }) + text(TX + TW - 100, 620, 'The certificate', { a: 'middle', s: 'font-size:22px;font-weight:600' }) + text(TX + TW / 2, 620, 'At the same time', { a: 'middle', c: 'k', s: 'font-size:22px' }), KP({ on: 5, now: [], wait: '@two' }));
    s += t.ar('M' + (TX + 124) + ',568 H' + (TX + TW - 154), [TX + TW - 142, 568], { on: 6, now: [], wait: '@caused' }, '#8794AE', { w: 3.4, k: 1.2 }) + part(text(TX + TW / 2 - 20, 554, 'no proof', { a: 'middle', s: 'font-size:23px;font-weight:650' }) + k.cross(TX + TW / 2 + 54, 546), KP({ on: 6, now: [], wait: '@caused' }));
    return k.typed({ s: s, dy: 0, go: A.ev(6, function (n) { A.nightTo('p14n', false, 'time', 'time'); }) }, 6);
  };

  S[15] = function () {
    var s = '', RX = 660, RW = 524, SV = [['web-17', 236], ['web-21', 342], ['web-30', 448]], R = [['', '...'], [5, 'mail-1,rack-2'], ['', '...'], [39, 'web-17,rack-7'], ['', '...'], [43, 'web-21,rack-7'], ['', '...'], [52, 'web-30,rack-7']], y = function (i) { return 250 + i * 35; };
    s += A.card('p15c', 0, 96, 112, { on: 0, now: ['3@text'] }, { edge: 0 });
    SV.forEach(function (q, i) { s += part(A.hl(330, q[1], 250, 90, 20) + '<g transform="translate(330 ' + q[1] + ')">' + k.rack(250, 90, '', q[0]) + '</g>', KP({ on: 0, now: i ? [] : ['3@seventeen'] })) + part('<path class="own" d="M266,387 C300,387 292,' + (q[1] + 45) + ' 324,' + (q[1] + 45) + '" fill="none" stroke="#8DA3C4" stroke-width="3.4"/>', KP({ on: 2, now: [], wait: L(2, '@front', 0) + i * 120 })); });
    s += part('<g class="own"><rect x="96" y="332" width="170" height="110" rx="16" fill="#fff" stroke="#4F7FCB" stroke-width="3" stroke-dasharray="9 7"/></g>' + text(181, 405, '?', { a: 'middle', s: 'font-size:58px;font-weight:700;fill:#1F4F9E' }), KP({ on: 2, off: '6@finds', now: [], wait: '@what' })) + A.nbox(96, 356, 170, 62, 'dead', { on: 6, now: ['6@finds'], wait: '@finds' }, '') + small(181, 470, 'network box', { on: 6, wait: '@finds' }, 'middle') + small(181, 498, 'of rack-7', { on: 6, wait: '@finds' }, 'middle');
    s += D(RX, 104, RW, 'The question of the caretaker', 'Which pipe goes to all of you?', 1, 0, '', { now: ['1@which'] }) + D(RX, 224, RW, 'The question of Max', 'What stands in front of all these servers?', 2, 0, 'blue', { off: 4, w2: '@what', now: ['2@what'] }) + D(RX, 344, RW, 'The alarm names web-17', 'But where does it stand?', 3, '@names', '', { off: 4, w2: '@but' });
    s += t.ide(RX, 176 + 40, RW, 352, 'places.csv', { on: 4, now: [], wait: 0 }, 'machine, rack'); 
    R.forEach(function (q, i) { s += t.src(RX + 12, y(i) + 40, RW - 24, q[0], q[1] === '...' ? '<tspan fill="#7A7E85">...</tspan>' : q[1].split(',').join('<tspan fill="#CF8E6D">,</tspan>'), { on: 4, now: i === 3 ? ['4@machine', '5@seventeen', '6@finds'] : i === 1 ? ['4@machine', '5@mail'] : i % 2 ? ['4@machine'] : [], wait: 200 + i * 60 }); });
    // the word goes to its line, and the place comes back
    var tag = function (id, x, yy, w, a, c) { return '<g id="' + id + '">' + part('<g class="own"><rect x="' + x + '" y="' + yy + '" width="' + w + '" height="34" rx="9" fill="' + c + '"/><text x="' + (x + w / 2) + '" y="' + (yy + 24) + '" text-anchor="middle" style="font-size:20px;font-weight:650;fill:#fff">' + a + '</text></g>', KP({ on: 6, now: [], wait: 0 })) + '</g>'; };
    s += part(A.hl(96, 560, 480, 78, 18) + '<rect class="sheet" x="96" y="560" width="480" height="78" rx="14"/>' + text(120, 608, 'The place of this alarm:', { s: 'font-size:24px;font-weight:600' }), KP({ on: 6, now: ['6@place'], wait: 0 })) + tag('p15w', 212, 115, 84, 'web-17', '#2F6FD8') + tag('p15p', 432, 582, 100, 'rack-7', '#1F4F9E');
    return { s: s, dy: 0, go: A.ev(6, function (n, mv) { k.see('p15c', 1); var u = [RX + 250 - 212, y(3) + 40 - 17 - 115], v = [RX + 250 - 432, y(3) + 40 - 17 - 582]; if (n === 6 && mv) { var a = L(6, '@word', 0), b = Math.max(a + 1300, L(6, '@finds', 0)); k.fly('p15w', mv, [[0, [0, 0], 1], [a, [0, 0], 1, E], [a + 1100, u, 1], [b, u, 1], [b + 160, u, 0]]); k.fly('p15p', mv, [[0, v, 0], [b, v, 0], [b + 100, v, 1, E], [Math.max(b + 600, L(6, '@place', 0)), [0, 0], 1]]); } else { k.see('p15w', 0); k.see('p15p', n === 6); } }) };
  };

  // the places of the ten cards after the rule time,place: the group rack-7, the group rack-2, three alone
  var HOME = [128, 172, 498, 216, 398, 542, 260, 586, 442, 304], TO = HOME.map(function (v, i) { return [0, v - CY - i * 44]; }); k.d69place = TO;
  var frames = function (o1, o2) { return A.frame(CX - 12, 92, 520, 262, 'rack-7', o1, '', '5') + A.frame(CX - 12, 362, 520, 128, 'rack-2', o2, '', '2'); }; k.d69frames = frames;

  S[16] = function () {
    k.dir = 'alarm-storm'; var s = '', R7 = [0, 1, 3, 6], out = ['   5  network box rack-7 does not answer', '   2  mail-1: certificate is too old', '   1  page check: /cart does not answer', '   1  page check: /search does not answer', '   1  payment check: bank does not answer', '5 groups', 'hidden: 0, split: 2, right: 8'];
    s += frames({ on: 2, now: ['2@rack', '6@group'], wait: '@rack' }, { on: 4, now: ['4@rack'], wait: '@two' });
    s += A.column('p16c', CX, CY, function (i) { return { on: 0, now: R7.indexOf(i) > -1 ? ['2@servers'] : i === 9 ? ['3@names'] : i === 7 ? ['5@bank'] : i === 4 || i === 8 ? ['4@certificates'] : ['6@other'] }; }, { edge: { on: 0 } });
    s += TT.box(9) + TT.line(0, '$ python3 group.py ten.csv \\', { on: 1, now: [], wait: 0 }) + TT.line(1, '    --by time,place', { on: 1, now: ['1@place'], wait: 0 });
    out.forEach(function (q, i) { var w = [[3, '@alarm'], [4, '@two'], [5, 0], [5, 100], [5, 200], [5, '@nothing'], [5, '@nothing']][i]; s += TT.line(i + 2, q, { on: w[0], now: [['3@itself', '6@five'], ['4@group'], [], [], ['5@alone'], [], ['5@hidden']][i], wait: w[1] }); });
    s += D(TT.X, 500, TT.W, 'Nothing is hidden', 'Each fault has its own line', 5, '@nothing', 'good', { off: 6 });
    [['5', 'in the group', '@five'], ['7', 'in the answers of Max', '@seven']].forEach(function (q, i) { var x = TT.X + i * 282, w = i ? 268 : 268; s += part(A.hl(x, 500, w, 138, 20) + '<rect class="sheet" x="' + x + '" y="500" width="' + w + '" height="138" rx="16"/>' + text(x + w / 2, 572, q[0], { a: 'middle', s: 'font-size:64px;font-weight:700' }) + text(x + w / 2, 614, q[1], { a: 'middle', c: 'k', s: 'font-size:23px' }), KP({ on: 6, now: ['6' + q[2]], wait: q[2] })); });
    s += part('<g class="own"><circle cx="' + (TT.X + 275) + '" cy="569" r="25" fill="#2F6FD8"/><text x="' + (TT.X + 275) + '" y="580" text-anchor="middle" style="font-size:31px;font-weight:700;fill:#fff">?</text></g>', KP({ on: 6, now: [], wait: '@where' }));
    // the cards go to their frames, each group at its sentence
    return { s: s, dy: 0, go: A.ev(6, function (n, mv) { var at = { 2: L(2, '@servers', 0), 3: L(3, '@joins', 0) - 300, 4: L(4, '@two', 0) }, st = function (i) { return R7.indexOf(i) > -1 ? 2 : i === 9 ? 3 : 4; };
      // while a card waits, it stands in a free place: first all leave their row at sentence 2, so nothing lies on another card
      var W1 = [0, 0, 498, 0, 410, 542, 0, 586, 454, 366]; A.TEN.forEach(function (_, i) { var h = CY + i * 44, a = [0, 0], w = st(i) === 2 ? TO[i] : [0, W1[i] - h], z = TO[i]; if (n < 2) k.fly('p16c' + i, false, [[0, a, 1]]);
        else if (n === 2) k.fly('p16c' + i, mv, mv ? [[0, a, 1], [at[2] - 500, a, 1, E], [at[2] + 400, w, 1]] : [[0, w, 1]]); else if (n === 3) { var to = i === 9 ? z : w; k.fly('p16c' + i, mv && i === 9, mv && i === 9 ? [[0, w, 1], [at[3], w, 1, E], [at[3] + 700, z, 1]] : [[0, to, 1]]); }
        else if (n === 4) { var fr = i === 9 ? z : w; k.fly('p16c' + i, mv, mv ? [[0, fr, 1], [at[4] - 200, fr, 1, E], [at[4] + 400, z, 1]] : [[0, z, 1]]); } else k.fly('p16c' + i, false, [[0, z, 1]]); }); }) };
  };

  S[17] = function () {
    var s = '', X = 704, w = 480;
    s += frames({ on: 0, now: ['4@group'] }, { on: 0, now: [] }) + A.column('p17c', CX, CY, function (i) { return { on: 0, now: i === 2 ? ['1@cart', '3@text'] : i === 5 ? ['1@search', '3@text'] : [] }; }, { edge: { on: 0 } });
    // a page of the shop
    s += part(A.hl(X, 98, w, 214, 22) + '<g class="own"><rect x="' + X + '" y="98" width="' + w + '" height="214" rx="15" fill="#fff" stroke="#A9B9D6" stroke-width="1.8"/><path d="M' + (X + 1) + ',148 V113 q0,-14 14,-14 h' + (w - 30) + ' q14,0 14,14 V148 z" fill="#E4ECF9"/><circle cx="' + (X + 24) + '" cy="123" r="6" fill="#DE6F62"/><circle cx="' + (X + 44) + '" cy="123" r="6" fill="#E3B65B"/><circle cx="' + (X + 64) + '" cy="123" r="6" fill="#6FAF7E"/><rect x="' + (X + 90) + '" y="108" width="' + (w - 110) + '" height="31" rx="15" fill="#fff"/></g>' + k.known('bookshop', X + 46, 196, 44) + text(X + 80, 204, 'Bookshop', { s: 'font-size:26px;font-weight:650' }), KP({ on: 1, off: 4, now: ['2@page'], wait: 0 }))
      + part(text(X + 112, 131, 'bookshop.example', { c: 'k', s: 'font-size:21px' }) + text(X + 112 + k.tw(' ') + k.tw2('bookshop.example', 21, 560) + 1, 131, '/cart', { s: 'font-size:22px;font-weight:700;fill:#1F4F9E' }), KP({ on: 1, off: 4, now: [], wait: 0 })) + part(text(X + 24, 264, 'Your cart: two books', { s: 'font-size:23px;font-weight:600' }), KP({ on: 1, off: '2@opens', now: [], wait: 0 })) + part(text(X + 24, 264, 'This page does not open', { s: 'font-size:24px;font-weight:650;fill:#8E3A26' }) + text(X + 24, 294, 'The check does as a customer does', { c: 'k', s: 'font-size:21px' }), KP({ on: 2, off: 4, now: [], wait: '@opens' }));
    s += part('<g class="own"><path d="M' + (X + w / 2) + ',318 v24" stroke="#8794AE" stroke-width="3" stroke-dasharray="5 6"/></g>', KP({ on: 3, off: 4, now: [], wait: '@finds' })) + k.duoI('find', X, 350, w, 'No server in the text', 'places.csv has no such word', { on: 3, off: 4, now: ['3@finds'], wait: '@names' }, {}, { on: 3, off: 4, wait: '@finds' });
    s += D(X, 466, w, 'Each one stays alone', 'The script finds no place', 3, '@stays', '', { off: 4 });
    [2, 5].forEach(function (i, j) { var y = [498, 542][j]; s += part('<rect class="own" x="' + (CX - 2) + '" y="' + (y - 1) + '" width="500" height="42" rx="11" fill="none" stroke="#D3A640" stroke-width="3.6"/>', KP({ on: 4, now: [], wait: L(4, '@split', 0) + j * 200 })) + A.pill(CX + 511, y + 3, 'split', 'split', { on: 4, wait: L(4, '@split', 0) + j * 200 }); });
    s += part('<path class="own" d="M' + (CX + 516) + ',498 C' + (CX + 560) + ',440 ' + (CX + 560) + ',300 ' + (CX + 504) + ',240" fill="none" stroke="#D3A640" stroke-width="3.6" stroke-dasharray="8 7"/>', KP({ on: 4, now: [], wait: '@cause' }));
    s += D(X, 98, w, 'A split alarm', 'Same cause, but outside of its group', 4, '@split', 'split', { w2: '@same' });
    var big = function (y, name, a, b, kind, o, o2) { var c = kind === 'bad' ? ['#F8E3DC', '#C98F80', '#8E3A26'] : ['#FAEFCF', '#D3A640', '#6B4E0E']; return part(A.hl(X, y, w, 190, 24) + '<g class="own"><rect x="' + X + '" y="' + y + '" width="' + w + '" height="190" rx="18" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.2"/><text x="' + (X + 28) + '" y="' + (y + 60) + '" style="font-size:36px;font-weight:700;fill:' + c[2] + '">' + name + '</text></g>' + text(X + 28, y + 110, a, { s: 'font-size:26px;font-weight:650' }), KP(o)) + part(text(X + 28, y + 150, b, { s: 'font-size:23px' }), KP(o2)); };
    s += big(216, 'split', 'One more line to read', 'It costs time, but it hides nothing', 'split', { on: 5, now: ['5@time'], wait: '@costs' }, { on: 5, wait: '@hides' }) + big(430, 'hidden', 'A fault that nobody sees', 'This is the worse mistake', 'bad', { on: 6, now: ['6@hidden'], wait: '@hidden' }, { on: 6, wait: '@worse' });
    return { s: s, dy: 0, go: A.ev(6, function () { A.move('p17c', false, TO, TO); }) };
  };

  // the full night beside its terminal: X, Y of the pieces
  k.d69night = [96, 152];
  S[18] = function () {
    k.dir = 'alarm-storm'; var s = '', X = 96, Y = 152, out = [' 272  network box rack-7 does not answer', '   6  mail-1: certificate is too old', '   1  page check: /login does not answer', '   1  page check: /order does not answer', '   1  page check: /cart does not answer', '   1  page check: /home does not answer', ' ...  and 18 more groups', '24 groups', 'hidden: 0, split: 21, right: 279'];
    s += A.zone(X, Y, 'place', { on: 1, now: [], wait: '@rules' }) + A.night('p18n', X, Y, { on: 0 }, { show: { on: 0 } });
    s += TT.box(11) + TT.line(0, '$ python3 group.py \\', { on: 1, now: [], wait: 0 }) + TT.line(1, '    --by time,place', { on: 1, now: ['1@rules'], wait: 0 });
    out.forEach(function (q, i) { var w = i < 7 ? [1, L(1, '@makes', 0) + i * 80] : i === 7 ? [1, '@twenty'] : [3, '@zero']; s += TT.line(i + 2, q, { on: w[0], now: i === 0 ? ['2@two'] : i === 1 ? ['3@six'] : i === 7 ? ['1@twenty', '5@twenty'] : i === 8 ? ['3@zero', '4@twenty'] : ['4@page'], wait: w[1] }); });
    s += D(TT.X, 546, TT.W, '24 lines, not 300', 'Can a third rule join the page checks?', 5, '@better', '', { w2: '@third' });
    return { s: s, dy: 0, go: A.ev(5, function (n, mv) { A.nightTo('p18n', n === 1 && mv, 'time', n ? 'place' : 'time', L(1, '@makes', 0) - 300); }) };
  };
})();
