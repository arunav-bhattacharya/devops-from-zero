/* Steps 7 to 13: the library with its signs, and Loki: shelves, streams, what it finds, what this saves and costs, and the bad label. */
(function () {
  var k = KIT, S = k.S, t = k.work, A = k.LO, p = A.p, L = k.when, each = A.each, big = A.big, mid = A.mid, mono = A.mono, SV = A.SV;
  var READER = { top: '#A98B5C', topD: '#8D7248', hair: '#3A2B23', cut: 'short', pants: '#4A5568', pantsD: '#3A4456', wears: 'jumper' }, HELPER = { top: '#5F8287', topD: '#4B6A6F', hair: '#8C9099', cut: 'bun', bun: 1, wears: 'cardigan', pants: '#465069', pantsD: '#394259' };
  var SUB = ['Animals', 'My city', 'Music', 'Ships'];
  var shelf = function (i, x, y, z, o, lit) { return p(k.draw('BookShelf54', x, y, z, { seed: i * 2 + 1, lit: lit }), o); };
  var sign = function (x, y, s, o, z, c) { z = z || 28; var w = k.tw2(s, z, 650) + z * 1.3, h = z * 1.75; return p('<rect class="hl" x="' + (x - w / 2 - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/><g class="own"><path d="M' + (x - w * .3) + ',' + (y + h) + ' v' + z * .6 + ' M' + (x + w * .3) + ',' + (y + h) + ' v' + z * .6 + '" stroke="#7E8CA6" stroke-width="4"/><rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + (c || '#46536C') + '"/></g>' + big(x, y + h / 2 + z * .35, s, z, '#fff'), o); };

  // step 7: the library
  S[7] = function () {
    var s = '', X = [232, 504, 776, 1048], Y = 408, Z = 2.5, i;
    s += p('<g class="own"><path d="M96,470 H1184" stroke="#D5DDEA" stroke-width="3" stroke-linecap="round"/></g>', { on: 0 });
    for (i = 0; i < 4; i++) { s += shelf(i, X[i], Y, Z, { on: 0 }); s += shelf(i, X[i], Y, Z, { on: 2, off: 3, wait: '@thousands' }, 1); }
    s += shelf(1, X[1], Y, Z, { on: 3, wait: '@walk' }, 1);
    for (i = 0; i < 4; i++) s += sign(X[i], 98, SUB[i], { on: 3, now: i === 1 ? ['3@city'] : [], wait: L(3, '@sign', 0) + i * 160 }, 28, i === 1 ? '#1F4C9A' : 0);
    s += p('<g id="w7">' + k.halo(1010, 618, 60, 26) + k.draw('Figure', 1010, 618, 2.1, Object.assign({ flip: 1, pose: 'stand' }, READER)) + '<g class="own"><rect x="750" y="494" width="216" height="60" rx="14" fill="#fff" stroke="#8FB0E6" stroke-width="2.4"/></g>' + mid(858, 533, 'the old bridge?', 27, '#1F4C9A', 'middle') + '</g>', { on: 1, wait: '@library' });
    // the books of this shelf
    [0, 1, 2].forEach(function (i) { var x = 690 + i * 168, hit = i === 2; s += p('<g class="own"><path d="M' + x + ',516 q36,-14 72,0 q36,-14 72,0 V620 q-36,-14 -72,0 q-36,-14 -72,0 Z" fill="#FFFEFA" stroke="#8E7B5C" stroke-width="2.4" stroke-linejoin="round"/><path d="M' + (x + 72) + ',516 V620" stroke="#8E7B5C" stroke-width="2"/>' + [0, 1, 2, 3].map(function (j) { return '<path d="M' + (x + 14) + ',' + (538 + j * 17) + ' h44 M' + (x + 86) + ',' + (538 + j * 17) + ' h44" stroke="#C9C1AE" stroke-width="4" stroke-linecap="round"/>'; }).join('') + '</g>', { on: 4, off: 5, wait: L(4, '@one', 0) + i * 620 });
      if (hit) s += p('<rect class="own" x="' + (x + 18) + '" y="542" width="110" height="48" rx="9" fill="#CFE8DF" stroke="#3F8F5F" stroke-width="2.6"/>' + big(x + 73, 576, 'bridge', 30, A.GRN) + A.yes(x + 134, 520), { on: 4, off: 5, wait: '@bridge' }); });
    s += p('<g class="own"><rect x="700" y="490" width="112" height="146" rx="6" fill="#FFFEFA" stroke="#8E7B5C" stroke-width="2.4"/>' + [0, 1, 2, 3, 4, 5].map(function (j) { return '<path d="M718,' + (512 + j * 20) + ' h' + [76, 70, 76, 64, 76, 46][j] + '" stroke="#C9C1AE" stroke-width="5" stroke-linecap="round"/>'; }).join('') + '</g>' + mid(840, 548, 'a page: no sign', 30) + big(840, 602, '4 signs are enough', 34, A.GRN, 'start'), { on: 5, wait: '@page' });
    return { s: s, dy: 0, go: each(5, function (n, mv) { var a = [0, 0], b = [-470, 0]; if (n === 3) k.fly('w7', mv, [[0, a, 1], [L(3, '@walk', 0), a, 1, 'cubic-bezier(.45,0,.2,1)'], [L(3, '@walk', 0) + 1500, b, 1]]); else k.fly('w7', false, [[0, n > 3 ? b : a, 1]]); }) };
  };

  // step 8: the same for log lines, and where the comparison ends
  S[8] = function () {
    var s = '', X = [206, 440], Y = 352, Z = 1.95, i, R = 620, pale = { on: 7, now: [], wait: 0 };
    s += p(A.sheet(96, 104, 470, 390, 18), { on: 0 });
    [0, 1].forEach(function (i) { s += shelf(i, X[i], Y, Z, { on: 0 }) + sign(X[i], 116, SUB[i], { on: 0, off: '5@know', now: i ? ['2@label'] : [] }, 23, i ? '#1F4C9A' : 0) + sign(X[i], 116, '?', { on: 5, off: 7, wait: '@know' }, 25, '#5F7FA8'); });
    s += shelf(0, X[0], Y, Z, { on: 6, off: 7, wait: '@read' }, 1) + shelf(1, X[1], Y, Z, { on: 6, off: 7, wait: '@full' }, 1) + shelf(1, X[1], Y, Z, { on: 8, wait: '@reads' }, 1);
    s += p('<g id="c8">' + k.halo(330, 462, 60, 20) + k.draw('BookCart54', 300, 454, 2.1) + k.draw('Figure', 362, 470, 1.45, Object.assign({ flip: 1, pose: 'carry' }, HELPER)) + '</g>', { on: 3, off: 7, now: ['3@somebody'], wait: '@somebody' });
    [['a page', 'a log line', '@lines', 2, 'log'], ['a sign on the shelf', 'a label', '@label', 2, 'tag'], ['brings the new books', 'a small helper program', '@helper', 4, 'agent']].forEach(function (q, i) { var y = 104 + i * 134; s += p(A.sheet(R, y, 564, 116) + mid(R + 28, y + 48, q[0], 27, '#46536C'), { on: i < 2 ? 1 : 3, now: i < 2 ? ['2' + q[2]] : [], wait: i < 2 ? '@place' : '@brings' }) + p('<path class="own" d="M' + (R + 32) + ',' + (y + 82) + ' h44 m-11,-10 l11,10 l-11,10" fill="none" stroke="#2F6FD8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + big(R + 96, y + 94, q[1], 36, '#1F4C9A', 'start'), { on: q[3], now: [], wait: q[2] }); });
    s += A.pill(96, 526, 1088, 116, 'Our place for the log lines works in the same way', 'grey', { on: 1, off: 5, wait: '@place' }, { z: 38 });
    s += A.pill(96, 526, 1088, 116, 'No shelf? Then read everything', 'amb', { on: 6, off: 7, wait: '@read' }, { z: 42 }) + p('<rect class="own" x="96" y="526" width="1088" height="116" rx="14" fill="#F1F4F9" stroke="#C3CDDD" stroke-width="2"/>' + big(640, 599, 'And if you do not know the shelf?', 42), { on: 5, off: '6@read', wait: 0 });
    s += A.pill(96, 526, 532, 116, ['10 new lines', 'each second'], 'blue', { on: 7, wait: '@ten' }, { z: 40 }) + A.pill(652, 526, 532, 116, ['a computer reads', 'a full shelf in a second'], 'ok', { on: 8, wait: '@computer' }, { z: 38 });
    return { s: s, dy: 0, go: each(8, function (n, mv) { if (n === 3) k.fly('c8', mv, [[0, [-150, 0], 0], [L(3, '@somebody', 0), [-150, 0], 0], [L(3, '@somebody', 0) + 200, [-150, 0], 1, 'cubic-bezier(.45,0,.2,1)'], [L(3, '@somebody', 0) + 1500, [0, 0], 1]]); else k.fly('c8', false, [[0, [0, 0], 1]]); }) };
  };

  // the three shelves at the right, and the ten lines of one second
  var N3 = [6, 3, 1], flyTo = function (id, mv, at, from) { k.fly(id, mv, mv ? [[0, from, 1], [at, from, 1, 'cubic-bezier(.45,0,.2,1)'], [at + 800, [0, 0], 1]] : [[0, [0, 0], 1]]); };
  S[9] = function () {
    var s = '', SX = 500, SW = 684, y = function (i) { return 192 + i * 152; }, H = 128, ids = [], i, j;
    s += A.clock(96, 108, '1 second', { on: 1, off: 5, now: ['1@second'], wait: '@second' }, 27);
    s += p('<rect class="own" x="486" y="102" width="712" height="546" rx="22" fill="#FFF6E8" stroke="#E08A1E" stroke-width="3"/>', { on: 6, now: [], wait: '@container' });
    for (i = 0; i < 3; i++) s += A.box(SV[i][1], SV[i][0], 96, y(i) + 6, 232, 116, { on: 0, now: ['2@' + ['courses', 'library', 'homework'][i]] }, { fs: 27, c: SV[i][2] }) + A.shelf(SX, y(i), SW, H, i, { on: 3, wait: '@program' }, { z: 27, tw: 192 });
    for (i = 0; i < 3; i++) for (j = 0; j < N3[i]; j++) (function (i, j) { var x = SX + 226 + j * 52, Y = y(i) + 24, id = 'b9' + i + j, from = [346 + (j % 3) * 46 - x, (i ? 0 : -30 + Math.floor(j / 3) * 62) + 6 - 0]; ids.push([id, from, i * 380 + j * 90]); s += p('<g id="' + id + '">' + A.book(x, Y, 42, i ? 68 : 56, SV[i][2]) + '</g>', { on: 2, wait: L(2, '@' + ['six', 'three', 'one'][i], 0) + j * 60 }); })(i, j);
    for (i = 0; i < 3; i++) s += p('<g id="n9' + i + '">' + A.book(SX + 226 + N3[i] * 52, y(i) + 24, 42, i ? 68 : 56, SV[i][2]) + '</g>', { on: 4, now: [], wait: L(4, '@new', 0) + i * 260 });
    s += p(mid(842, 148, 'the older lines at the left, the newest at the right', 24, '#46536C', 'middle'), { on: 4, off: 5, now: [], wait: '@order' });
    s += p('<rect class="hl" x="502" y="98" width="230" height="78" rx="18"/>' + k.known('loki', 546, 137, 60) + big(590, 152, 'Loki', 46, '#1F4C9A', 'start'), { on: 5, now: ['5@loki'], wait: '@loki' }) + p(mid(746, 149, 'keeps log lines, sorted by label', 25), { on: 5, wait: '@keeps' });
    s += p(big(96, 140, 'other programs', 32, 0, 'start') + mid(96, 176, 'send lines', 27, '#46536C'), { on: 6, wait: '@another' }) + A.ar('M352,132 H464', 478, 132, 0, A.BLUE, { on: 6, wait: '@sends' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { ids.forEach(function (q) { if (n < 3) k.fly(q[0], false, [[0, q[1], 1]]); else flyTo(q[0], mv && n === 3, L(3, '@puts', 0) + q[2], q[1]); }); for (var i = 0; i < 3; i++) flyTo('n9' + i, mv && n === 4, n === 4 ? L(4, '@new', 0) + i * 260 + 200 : 0, [346 - (SX + 226 + N3[i] * 52), 6]); }) };
  };

  // step 10: one label, two labels, what a stream is
  S[10] = function () {
    var s = '', X = 96, W = 800, i, j, bk = function (x, y, h, n, c, w) { var q = '', m; for (m = 0; m < n; m++) q += A.book(x + m * (w + 9), y, w, h, c); return q; };
    var three = function (o, now, tag) { return [0, 1, 2].map(function (i) { var y = 104 + i * 182; return A.shelf(X, y, W, 160, i, Object.assign({}, o, { now: now[i] || [] }), { z: 26, mono: 1, tag: tag ? '{service="' + SV[i][0] + '"}' : SV[i][0], tw: tag ? 390 : 210 }) + p(bk(X + 430, y + 32, 86, N3[i], SV[i][2], 48), Object.assign({}, o, { now: [] })); }).join(''); };
    s += three({ on: 0, off: '1@label' }, []) + three({ on: 1, off: '5@must', wait: '@label' }, [['1@label'], ['1@label'], ['1@label']], 1);
    for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) s += A.shelf(X, 104 + (i * 2 + j) * 91, W, 80, i, { on: 5, off: 8, now: i === 2 && j === 1 ? ['6@stream'] : [], wait: L(5, '@must', 0) + (i * 2 + j) * 60 }, { z: 21, mono: 1, tag: '{service="' + SV[i][0] + '", system="' + ['live', 'test'][j] + '"}', tw: 490 }) + p(bk(X + 526, 104 + (i * 2 + j) * 91 + 10, 48, Math.max(1, N3[i] - j * 2), SV[i][2], 34), { on: 5, off: 8, wait: L(5, '@must', 0) + (i * 2 + j) * 60 });
    s += three({ on: 8, wait: 0 }, [], 1);
    var R = 924, RW = 260, card = function (y, h, a, b, o, kind) { return A.pill(R, y, RW, h, b ? [a, b] : a, kind || 'grey', o, { z: a.length < 6 ? 60 : 38 }); };
    s += card(104, 160, '1', 'label: service', { on: 1, off: 3, wait: '@label' }) + card(286, 160, '3', 'shelves', { on: 2, off: 3, wait: '@three' }, 'blue');
    s += p(A.sheet(R, 104, RW, 342) + mid(R + RW / 2, 146, 'Example', 25, '#46536C', 'middle') + big(R + RW / 2, 192, 'system', 38, '#1F4C9A'), { on: 3, off: '5@so', now: ['3@label'], wait: '@second' }) + A.pill(R + 20, 220, RW - 40, 92, ['live', 'the students'], 'blue', { on: 4, off: '5@so', wait: '@live' }, { z: 32 }) + A.pill(R + 20, 330, RW - 40, 92, ['test', 'a trial'], 'grey', { on: 4, off: '5@so', wait: '@test' }, { z: 32 });
    s += p(A.sheet(R, 104, RW, 160) + big(R + RW / 2, 184, '3 × 2 = 6', 48) + mid(R + RW / 2, 230, 'shelves', 27, '#46536C', 'middle'), { on: 5, off: 8, now: ['7@multiply'], wait: '@so' }) + p(A.sheet(R, 286, RW, 160) + big(R + RW / 2, 364, 'stream', 50, '#1F4C9A') + mid(R + RW / 2, 408, 'the same labels', 26, '#46536C', 'middle'), { on: 6, now: ['6@stream'], wait: '@stream' });
    s += p(A.sheet(R, 468, RW, 174) + k.known('prometheus', R + RW / 2, 528, 72) + mid(R + RW / 2, 612, 'the same rule', 27, 0, 'middle'), { on: 7, wait: '@prometheus' });
    s += p(A.sheet(R, 104, RW, 160) + big(R + RW / 2, 194, '3', 74, A.GRN) + mid(R + RW / 2, 240, 'streams', 29, 0, 'middle'), { on: 8, wait: '@three' });
    return { s: s, dy: 0 };
  };

  // step 11: the label finds, the text is read
  S[11] = function () {
    var s = '', SX = 440, SW = 744, y = function (i) { return 196 + i * 104; }, H = 90, i, j;
    s += p(A.sheet(96, 104, 1088, 72) + k.known.sign('find', 134, 140, 32, '#1F4C9A'), { on: 0 }) + p(big(172, 152, 'homework', 34, SV[2][2], 'start'), { on: 1, now: ['1@homework'], wait: '@homework' }) + p(mid(346, 151, 'and the word', 28, '#46536C') + big(526, 152, 'error', 34, A.CLAY, 'start'), { on: 1, wait: '@error' });
    for (i = 0; i < 3; i++) { s += A.shelf(SX, y(i), SW, H, i, { on: 0, off: i < 2 ? '3@finds' : 99, now: i === 2 ? ['3@homework'] : [] }, { z: 25, tw: 184 }); for (j = 0; j < N3[i]; j++) s += p(A.book(SX + 222 + j * 58, y(i) + 12, 46, 54, SV[i][2]), { on: 0, off: i < 2 ? '3@finds' : 99 }); }
    for (i = 0; i < 2; i++) { s += A.shelf(SX, y(i), SW, H, i, { on: 3, now: [], wait: '@finds' }, { z: 25, tw: 184, c: '#B4BECE' }); for (j = 0; j < N3[i]; j++) s += p(A.book(SX + 222 + j * 58, y(i) + 12, 46, 54, '#C3CCDA'), { on: 3, now: [], wait: '@finds' }); }
    s += p(A.sheet(96, 196, 320, 194) + mid(116, 232, 'list of the streams', 25, '#46536C'), { on: 2, now: ['2@list'], wait: '@list' });
    for (i = 0; i < 3; i++) s += p((i === 2 ? '<rect class="hl" x="106" y="339" width="300" height="42" rx="8"/>' : '') + '<circle class="own" cx="130" cy="' + (262 + i * 49) + '" r="8" fill="' + SV[i][2] + '"/>' + mid(152, 271 + i * 49, SV[i][0], 28), { on: 2, now: i === 2 ? ['3@homework'] : [], wait: L(2, '@three', 0) + i * 160 });
    s += p('<rect class="own" x="96" y="408" width="320" height="86" rx="12" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2.4" stroke-dasharray="9 8"/>' + mid(256, 444, 'no list of the words', 26, '#46536C', 'middle') + mid(256, 477, '“error” is where?', 24, '#5B6785', 'middle'), { on: 4, wait: '@no' });
    s += p('<g id="l11"><rect class="own" x="' + (SX + 212) + '" y="' + (y(2) - 4) + '" width="66" height="86" rx="12" fill="#4F8AEA" fill-opacity=".22" stroke="#4F8AEA" stroke-width="4"/></g>', { on: 5, off: 6, wait: '@reads' }) + A.row(SX + 300, y(2) + 16, 424, 48, '/hand-in 503 error: ...', { on: 5, wait: '@keeps' }, 'ok', 22);
    s += A.pill(96, 518, 532, 124, ['read: 1', 'the stream homework'], 'blue', { on: 6, off: 7, wait: '@one' }, { z: 46 }) + A.pill(652, 518, 532, 124, ['not read: 9', 'they stay on their shelves'], 'ok', { on: 6, off: 7, wait: '@nine' }, { z: 46 });
    s += A.pill(96, 518, 532, 124, ['label: find', 'Loki has a list'], 'blue', { on: 7, wait: '@finds' }, { z: 50 }) + A.pill(652, 518, 532, 124, ['text: read', 'line by line'], 'amb', { on: 7, wait: '@reads' }, { z: 50 });
    return { s: s, dy: 0 };
  };

  // step 12: the price of a list, and the price of reading. One drawer = one hour of one service
  S[12] = function () {
    var s = '', X = 96, W = 532, R = 652, i, cw = 16, gx = R + 26, v = ['17:15', '/hand-in', '503', '40 ms'], vx = [112, 220, 384, 478], vw = [96, 152, 82, 134];
    s += p(A.sheet(X, 104, W, 538), { on: 0 }) + p(big(X + 24, 146, 'When a line comes', 30, '#1F4C9A', 'start'), { on: 0 });
    v.forEach(function (q, i) { s += p('<rect class="hl" x="' + (vx[i] - 4) + '" y="162" width="' + (vw[i] + 8) + '" height="58" rx="12"/><rect class="own" x="' + vx[i] + '" y="166" width="' + vw[i] + '" height="50" rx="9" fill="#F3F6FB" stroke="#8DA3C4" stroke-width="1.8"/>' + mono(vx[i] + vw[i] / 2, 199, q, 24, 0, 'middle'), { on: 0, now: ['4@' + ['time', 'page', 'result', 'long'][i]] }); });
    s += p(A.sheet(112, 238, 500, 262) + mid(130, 274, 'another kind of program: a list', 25, '#46536C'), { on: 1, now: ['1@list'], wait: '@list' });
    v.forEach(function (q, i) { s += p(mono(134, 316 + i * 34, q, 23) + mono(330, 316 + i * 34, '→ line 1', 23, '#5B6785'), { on: 1, now: [], wait: L(1, '@value', 0) + i * 180 }); });
    s += p(A.sheet(R, 104, W, 250) + k.known.sign('find', R + 60, 164, 44, '#1F4C9A') + mono(R + 104, 178, '503', 44, 0, 0, 700) + '<path class="own" d="M' + (R + 204) + ',164 h64 m-13,-12 l13,12 l-13,12" fill="none" stroke="#2F6FD8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' + mono(R + 292, 178, 'line 1', 44, '#1F4C9A', 0, 700), { on: 2, off: 7, wait: '@finds' }) + A.pill(R + 24, 234, W - 48, 96, 'found at once', 'ok', { on: 2, off: 7, wait: '@once' }, { z: 40 });
    s += p(A.sheet(R, 378, W, 264), { on: 3, off: 7, wait: '@list' }) + p(big(R + W / 2, 470, 'But the list is work', 44) + mid(R + W / 2, 530, 'for each line, all the time', 30, '#46536C', 'middle'), { on: 3, off: 5, wait: '@work' }) + p(mid(R + W / 2, 432, '10 lines × 4 values', 30, '#46536C', 'middle') + big(R + W / 2, 520, '40 new rows', 62, '#6E4F0E') + mid(R + W / 2, 574, 'each second, all day', 32, 0, 'middle'), { on: 5, off: 7, wait: '@forty' });
    s += A.lines(134, 446, [440, 410, 440], { on: 5, wait: '@ten' }, '#C3CFE2', 18);
    s += A.shelf(112, 520, 500, 106, 2, { on: 6, now: ['6@loki'], wait: '@loki' }, { z: 25, tag: 'Loki', tw: 110, c: '#B8691A' }) + p(big(250, 566, 'no such list', 30, 0, 'start') + mid(250, 600, 'less memory, less disk', 25, A.GRN), { on: 6, wait: '@less' });
    // the question
    s += p(A.sheet(R, 104, W, 538) + big(R + 24, 146, 'When a question comes', 30, '#1F4C9A', 'start'), { on: 7, now: ['7@asks'], wait: '@later' });
    s += p(mid(R + 26, 184, 'one drawer = one hour of one service', 23, '#46536C'), { on: 8, wait: 0 }) + A.day(gx, 200, cw, 32, function (i, j) { return i === 2 && j === 17; }, { on: 8, wait: 0 }) + p(big(R + 26, 344, '3,600 lines', 42, 0, 'start') + mid(R + 26, 392, '3,600 seconds × 1 line', 24, '#46536C'), { on: 8, wait: '@three' }) + A.pill(R + 344, 316, 164, 76, ['1 drawer', 'cheap'], 'ok', { on: 10, wait: '@cheap' }, { z: 28 });
    s += A.day(gx, 424, cw, 32, function () { return 0; }, { on: 9, wait: 0 }) + A.dayAll('d12', gx, 424, cw, 32, { on: 9, wait: 0 }) + p(big(R + 26, 572, '864,000 lines', 42, 0, 'start') + mid(R + 26, 622, '86,400 seconds × 10 lines', 24, '#46536C'), { on: 9, wait: '@eight' }) + A.pill(R + 344, 544, 164, 76, ['72 drawers', 'everything'], 'amb', { on: 10, wait: '@without' }, { z: 26 });
    return { s: s, dy: 0, go: each(10, function (n, mv) { A.dayGo('d12', 482, mv && n === 9, n === 9 ? L(9, '@full', 0) : 0, 1900, n >= 9); }) };
  };

  // step 13: the number of a student as a label
  S[13] = function () {
    var s = '', X = 96, R = 652, W = 532, i, half = function (x, a, o) { return p(A.sheet(x, 104, W, 384) + big(x + 24, 150, a, 31, '#1F4C9A', 'start'), o); };
    s += A.face('Alice', 280, 330, 2.6, { on: 0, off: 2, now: ['1@alice'] }, 'Alice') + A.tag(520, 236, 'student = 1042', A.BLUE, { on: 1, off: 2, now: ['1@label'], wait: '@number' }, { z: 46 }) + p(big(1040, 300, '?', 110, '#5F7FA8'), { on: 1, off: 2, wait: '@label' }) + p(mid(520, 390, 'a shelf for each student', 36), { on: 1, off: 2, wait: '@shelf' });
    s += half(X, 'The number in the line', { on: 2, now: ['3@line'], wait: '@tries' }) + half(R, 'The number as a label', { on: 2, now: ['4@label'], wait: '@tries' }) + p(mono(X + 266, 300, '... "student": 1042}', 30, 0, 'middle', 700), { on: 2, off: '3@stream', wait: '@tries' }) + A.tag(R + 124, 268, 'student = 1042', SV[2][2], { on: 2, off: 4, wait: '@tries' }, { z: 32 }) + p(mid(640, 578, '1,000 invented students, one line for each', 34, 0, 'middle'), { on: 2, off: 3, wait: '@thousand' });
    s += A.shelf(X + 20, 184, W - 40, 170, 2, { on: 3, wait: '@stream' }, { z: 25, tw: 176 }) + p('<g class="own">' + Array.from({ length: 25 }, function (_, i) { return '<path d="M' + (X + 222) + ',' + (198 + i * 5.5) + ' h278" stroke="' + SV[2][2] + '" stroke-width="3.4" stroke-dasharray="4.6 2.4"/>'; }).join('') + '</g>', { on: 3, wait: '@thousand' }) + p(big(X + 24, 402, '1,000 lines', 36, 0, 'start') + big(X + 24, 464, '1 stream', 42, A.GRN, 'start') + A.yes(X + 226, 451), { on: 3, wait: '@thousand' });
    for (i = 0; i < 6; i++) s += A.shelf(R + 20 + (i % 2) * 250, 176 + Math.floor(i / 2) * 64, 240, 56, 2, { on: 4, off: 5, wait: L(4, '@thousand', 0) + i * 150 }, { z: 20, tag: 'student=' + (i + 1), tw: 146 }) + p(A.book(R + 194 + (i % 2) * 250, 183 + Math.floor(i / 2) * 64, 30, 34, SV[2][2]), { on: 4, off: 5, wait: L(4, '@thousand', 0) + i * 150 });
    s += k.grid(R + 16, 170, 50, 1000, 10, SV[2][2], { on: 5, wait: '@library' }) + p(big(R + 24, 402, '1,000 lines', 36, 0, 'start') + big(R + 24, 464, '1,000 streams', 42, A.CLAY, 'start'), { on: 4, wait: '@thousand' });
    s += A.pill(X, 516, 1088, 126, 'a library with a shelf for each page', 'bad', { on: 5, off: 6, wait: '@shelf' }, { z: 42 }) + A.pill(X, 516, W, 126, ['a list as long', 'as the text'], 'bad', { on: 6, off: 8, wait: '@list' }, { z: 38 }) + A.pill(R, 516, W, 126, ['a place in the memory', 'for each stream'], 'bad', { on: 7, off: 8, wait: '@memory' }, { z: 38, icon: 'memory' });
    s += t.term(X, 508, 1088, 134, '6,000 students, and the limit is 5,000 streams', { on: 8, off: 9, wait: 0 }) + t.cmd(X + 12, 586, 1064, 'error 429: maximum active stream limit exceeded ...', { on: 8, off: 9, now: ['8@no'], wait: '@says' }, 1);
    s += p(A.sheet(X, 516, 1088, 126) + mono(X + 30, 592, '{"path": "/hand-in", "status": 503, "student":', 28), { on: 9, wait: 0 }) + p('<g id="t13"><rect class="own" x="' + (X + 836) + '" y="556" width="110" height="54" rx="10" fill="#CFE8DF" stroke="#3F8F5F" stroke-width="2.6"/>' + mono(X + 891, 593, '1042', 30, A.GRN, 'middle', 700) + '</g>', { on: 9, wait: '@number' }) + p(mono(X + 958, 592, '}', 28), { on: 9, wait: 0 });
    return { s: s, dy: 0, go: each(9, function (n, mv) { flyTo('t13', mv && n === 9, n === 9 ? L(9, '@stays', 0) : 0, [90, -190]); }) };
  };
})();
