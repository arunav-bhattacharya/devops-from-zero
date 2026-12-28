/* Steps 3 and 4: the order on the telephone, the only comparison of the film. The shopkeeper at the left, the supplier at the right, the telephone line between them, and below them the two papers. */
(function () {
  var k = KIT, S = k.S, A = AP, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, each = A.each, W65 = 'font-weight:650';
  var SHOP = { who: 'cu17', nr: 2 }, SUPP = { who: 'cu16', nr: 2, flip: 1 }, N1 = ['Cups', 'Lamps', 'Chairs'], N2 = ['Plates', 'Towels', 'Vases'], MU = 16, MV = 14, SU = -34, SV = 0;
  var PX = 96, PW = 400, PY = 474, PH = 160, SX = 784, SW = 124, SG = 14, RY = function (i) { return PY + 82 + i * 30; };
  var rooms = function (a, b) { return A.room('shop', { on: 0, now: [] }) + A.man(a, 'shop', MU, MV, SHOP, { on: 0, now: [] }) + A.table('shop', 14, -14, { on: 0 }) + A.room('store', { on: 0, now: [] }) + (b ? A.man(b, 'store', SU, SV, SUPP, { on: 0, now: [] }) : ''); };
  var tagAt = function (room, u, v, dy, s, o, dx) { var p = A.pos(room, u, v); return part(label(p[0] + (dx || 0), p[1] + dy, s), KP(o)); };
  var item = function (x, y, s, o, id) { return part((id ? '<g id="' + id + '">' : '') + '<circle cx="' + x + '" cy="' + (y - 7) + '" r="4.500" fill="#5F7FB4"/>' + text(x + 14, y, s) + (id ? '</g>' : ''), KP(Object.assign({ now: [] }, o))); };
  var paper = function (o) { return A.sheet(PX, PY, PW, PH, 'My open orders', Object.assign({ on: 0 }, o), { icon: 'document' }); };
  var sheet = function (i, o) { var x = SX + i * (SW + SG); return part(A.hl(x, PY, SW, PH, 10) + '<rect class="sheet" x="' + x + '" y="' + PY + '" width="' + SW + '" height="' + PH + '" rx="10"/><path d="M' + x + ',' + (PY + 42) + ' V' + (PY + 10) + ' a10,10 0 0 1 10,-10 H' + (x + SW - 10) + ' a10,10 0 0 1 10,10 V' + (PY + 42) + ' Z" fill="#D5DFEE"/>' + text(x + SW / 2, PY + 30, 'Sheet ' + (i + 1), { a: 'middle', s: W65 }), KP(o)); };
  var bub = function (room, u, v, s, o, dx) { var p = A.pos(room, u, v); return part(k.bubble(p[0] + (dx || 0), p[1] - 186, s, p[0]), Object.assign({ cls: 'keep' }, o)); };

  S[3] = function () {
    var s = rooms('m3a', 'm3b') + A.wire({ on: 1, wait: '@calls' });
    s += tagAt('shop', MU, MV, 106, 'Shopkeeper', { on: 1, now: ['1@shopkeeper'], wait: '@shopkeeper' }, -146) + tagAt('store', SU, SV, 44, 'Supplier', { on: 1, now: ['1@supplier'], wait: '@supplier' });
    s += bub('shop', MU, MV, 'Which orders are open?', { on: 1, off: 2, now: ['1@orders'], wait: '@which' }, 60) + bub('store', SU, SV, 'Cups, lamps, chairs ...', { on: 2, off: 3, now: ['2@reads'], wait: '@reads' }, 30) + bub('shop', MU, MV, 'Are there more?', { on: 3, off: 4, now: ['3@more'], wait: '@are' }, 60) + bub('store', SU, SV, 'Plates, towels, vases ...', { on: 3, off: 4, now: ['3@reads'], wait: '@supplier' }, 30) + bub('store', SU, SV, 'That is all!', { on: 4, off: 5, now: ['4@all'], wait: '@that' }, 30);
    s += paper({ on: 1, now: ['5@paper'], wait: '@orders' }) + [0, 1, 2].map(function (i) { return sheet(i, { on: i ? 2 : 2, now: [['2@lines'], ['3@next'], ['4@all']][i], wait: L(2, '@long', 0) + i * 140 }); }).join('');
    N1.forEach(function (n, i) { s += item(SX + 18, RY(i), n, { on: 2, wait: '@long' }) + item(PX + 28, RY(i), n, { on: 2, wait: 0 }, 'i3a' + i); }); N2.forEach(function (n, i) { s += item(SX + SW + SG + 18, RY(i), n, { on: 2, wait: L(2, '@long', 0) + 140 }) + item(PX + 214, RY(i), n, { on: 3, wait: 0 }, 'i3b' + i); });
    s += t.txt(SX + 2 * (SW + SG) + SW / 2, RY(1), 'Empty', { on: 4, wait: '@that' }, { a: 'middle', c: 'k' }) + t.ok(PX + PW - 30, PY + 25, { on: 5, wait: '@complete' }) + t.txt(640, 556, 'The supplier stops', { on: 2, off: 3, now: [], wait: '@stops' }, { a: 'middle', s: W65 }) + t.txt(640, 556, 'The list is complete', { on: 5, wait: '@complete' }, { a: 'middle', s: W65 + ';fill:#2B6B49' });
    var fly = function (id, i, mv, at, dx) { k.fly(id + i, mv, [[0, [dx, 0], 0], [at, [dx, 0], 0], [at + 100, [dx, 0], 1, A.E], [at + 800, [0, 0], 1]]); };
    return { s: s, dy: 0, go: each(5, function (n, mv) { [0, 1, 2].forEach(function (i) { var a = n === 2 && mv, b = n === 3 && mv; if (a) fly('i3a', i, mv, L(2, '@reads', 0) + i * 260, SX - PX - 130); else k.see('i3a' + i, n >= 2); if (b) fly('i3b', i, mv, L(3, '@reads', 0) + i * 260, SX - PX - 320); else k.see('i3b' + i, n >= 3); }); }) };
  };

  S[4] = function () {
    var s = rooms('m4a', 0), cx = 640, cy = 352;
    s += part('<g id="m4b">' + A.man('m4c', 'store', SU, SV, SUPP, { on: 0, now: [] }) + '</g>', KP({ on: 0, now: [] }));
    s += A.wire({ on: 0, off: '1@hangs' }) + A.wire({ on: 2, off: '2@calls', wait: 0 }, k.BAD) + A.wire({ on: 2, off: 4, wait: '@calls' }, '#3F8F5F');
    s += tagAt('shop', MU, MV, 106, 'Shopkeeper', { on: 0, now: ['1@shopkeeper'] }, -146) + tagAt('store', SU, SV, 44, 'Supplier', { on: 0, off: '1@speaks', now: [] }) + tagAt('store', SU, SV, 44, 'Supplier', { on: 2, off: '4@api', now: [], wait: '@calls' });
    // the clock between them: silence, or a short wait
    s += part('<g class="own"><circle cx="' + cx + '" cy="' + cy + '" r="52" fill="#fff" stroke="#24345A" stroke-width="4"/>' + [0, 1, 2, 3].map(function (i) { return '<path d="M' + cx + ',' + (cy - 44) + ' v9" transform="rotate(' + i * 90 + ' ' + cx + ' ' + cy + ')" stroke="#24345A" stroke-width="3.400" stroke-linecap="round"/>'; }).join('') + '</g>', KP({ on: 1, off: 3, now: [], wait: '@nobody' }));
    s += [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return part('<path class="own" d="M' + cx + ',' + cy + ' v-32" transform="rotate(' + i * 45 + ' ' + cx + ' ' + cy + ')" stroke="#B4553F" stroke-width="5" stroke-linecap="round"/>', KP({ on: 1, off: i < 7 ? '1@time' : 3, now: [], wait: '@nobody' })).replace('class="own"', 'class="own" id="h4' + i + '"'); }).join('');
    s = s.replace(/<g class="part keep"[^>]*><g class="in"><path class="own" id="h4[1-6]"[^>]*><\/g><\/g>/g, '');
    s += t.txt(cx, cy + 86, 'Nobody speaks', { on: 1, off: '1@hangs', wait: '@nobody' }, { a: 'middle', s: W65 }) + t.txt(cx, cy + 86, 'Hangs up', { on: 1, off: 2, wait: '@hangs' }, { a: 'middle', s: W65 + ';fill:#8E4636' }) + t.txt(cx, cy + 86, 'Wait a little', { on: 2, off: '2@calls', wait: '@waits' }, { a: 'middle', s: W65 }) + t.txt(cx, cy + 86, 'Call again', { on: 2, off: 3, wait: '@calls' }, { a: 'middle', s: W65 + ';fill:#2B6B49' });
    s += part('<g class="own"><rect x="538" y="202" width="204" height="42" rx="21" fill="#B4553F"/><text x="640" y="231" text-anchor="middle" style="font-size:23px;font-weight:650;fill:#fff">The line is busy</text></g>', KP({ on: 2, off: '2@calls', now: [], wait: '@busy' })) + bub('store', SU, SV, 'There are more!', { on: 3, off: '4@api', now: ['3@more'], wait: '@more' }, 30);
    // the papers: what the shopkeeper has, and the answer of a program
    s += paper({ off: '4@api', now: [] }) + N1.map(function (n, i) { return item(PX + 28, RY(i), n, { on: 0, off: '4@api' }); }).join('') + [0, 1, 2].map(function (i) { return sheet(i, { on: 0, off: '4@api', now: [] }); }).join('') + [N1, N2].map(function (l, j) { return l.map(function (n, i) { return item(SX + j * (SW + SG) + 18, RY(i), n, { on: 0, off: '4@api' }); }).join(''); }).join('') + t.txt(SX + 2 * (SW + SG) + SW / 2, RY(1), 'Empty', { on: 0, off: '4@api' }, { a: 'middle', c: 'k' });
    s += k.duoI('source', PX, 512, PW, 'A script', 'Gets the list as a letter', { on: 4, now: ['5@script'], wait: '@api' });
    var X = 784, Y = 474; s += part(A.hl(X, Y, PW, PH, 10) + '<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + PW + '" height="' + PH + '" rx="10"/><path class="rule" d="M' + (X + 1) + ',' + (Y + 40) + ' H' + (X + PW - 1) + '"/>' + N1.map(function (n, i) { return text(X + 28, RY(i), n, { s: 'font-size:26px;font-weight:650' }); }).join(''), KP({ on: 4, now: [], wait: '@api' }));
    s += part('<rect class="hl" x="' + (X + PW - 176) + '" y="' + (Y + 4) + '" width="168" height="32" rx="8"/>' + text(X + PW - 18, Y + 28, 'page 2 follows', { a: 'end', s: 'font-size:20px;fill:#5B6A86' }), KP({ on: 4, now: ['4@small', '5@place'], wait: '@small' })) + k.ring(X + PW - 178, Y + 6, 164, 26, 6, { on: 5, wait: '@look' });
    s += t.ar('M' + (X - 10) + ',559 H' + (PX + PW + 24), [PX + PW + 12, 559], { on: 4, now: [], wait: '@api' }, k.NAVY, { a: 180 });
    s += t.tag('No other sign', 640, 520, { on: 4, off: 5, now: ['4@other'], wait: '@other' }) + t.tag('Look at this place', 640, 520, { on: 5, now: ['5@look'], wait: '@look' });
    return { s: s, dy: 0, go: each(5, function (n, mv) {
      k.see('m4c', 1); var here = n === 0 || n === 2 || n === 3; if (mv && n === 1) k.fade('m4b', mv, L(1, '@nobody', 0), 0, 400); else if (mv && n === 2) k.fade('m4b', mv, L(2, '@calls', 0), 1, 300); else if (mv && n === 4) k.fade('m4b', mv, L(4, '@api', 0), 0, 300); else k.see('m4b', here);
    }) };
  };
})();
