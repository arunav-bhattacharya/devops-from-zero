/* Steps 7 to 11: a line that a program can read, what never goes into it, Fluent Bit, Elasticsearch with its list of words, and the drawers of the days. */
(function () {
  var k = KIT, S = k.S, LG = k.logs, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, each = k.each, E = 'cubic-bezier(.45,0,.2,1)', NAVY = k.NAVY, INK = '#1F2A44', MUT = '#52627F';
  var sheet = function (x, y, w, h, o, more) { return part(LG.hl(x, y, w, h, 16) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + (more || ''), KP(o)); };
  var ask = function (x, y, o) { return part('<g class="own"><circle cx="' + x + '" cy="' + y + '" r="16" fill="' + k.twoTone('#C98A2B') + '"/><text x="' + x + '" y="' + (y + 8) + '" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">?</text></g>', KP(Object.assign({ now: [] }, o))); };
  var EVT = '"payment taken"', TINT = ['#E4EDFD', '#E3F2E9', '#FBF1DD', '#EEE8F8'];

  S[7] = function () {
    var s = '', X = 116, Y = 424, P = 'Payment for order 4711 is done, 48 euros', w = function (q) { return k.tw2(q, 28, 600); }, sx = 444;
    s += LG.app(96, 112, 280, 100, '1.4', { on: 0, now: ['1@container', '3@shop'] }) + t.ar('M384,162 H410', [420, 162], { on: 1, now: [], wait: '@line' }, NAVY);
    s += sheet(424, 112, 760, 100, { on: 1, now: ['1@line#2', '2@sentence'], wait: '@line' }, '<g class="own"><circle cx="0" cy="0" r="0"/></g>' + LG.tx(sx, 172, P, 28, INK, 600));
    s += ask(sx + w('Payment for order ') + w('4711') / 2, 128, { on: 2, off: 3, wait: '@guess' }) + ask(sx + w('Payment for order 4711 is done, ') + w('48') / 2, 128, { on: 2, off: 3, wait: '@guess' });
    s += k.duoI('person', 424, 246, 368, 'A person', 'Reads the sentence', { on: 2, now: ['2@person'], wait: '@good' }) + k.duoI('source', 816, 246, 368, 'A program', 'Must guess the number', { on: 2, now: ['2@program'], wait: '@program' }, { s: 'font-weight:600;fill:#8E3A26' }, { on: 2, wait: '@guess' }) + part(k.xmark(1180, 250), KP({ on: 2, now: [], wait: '@guess' }));
    var o = function (a, w0) { return { on: 3, now: a, wait: w0 }; }, u = L(3, '@json', 0), J = LG.json(X, Y, [['event', EVT, TINT[0], o(['4@event'], u)], ['order', '"4711"', TINT[1], o(['4@order'], u + 140)], ['amount', '48.0', TINT[2], o(['4@amount'], u + 280)], ['version', '"1.4"', TINT[3], o(['5@version'], u + 420)]], { on: 3, now: [], wait: '@json' }, { brace: ['6@one'] });
    s += k.ring(X - 4, Y - 38, J.W + 8, 76, 14, { on: 6, wait: '@one' }) + J.s;
    // the name and the value of the first part
    var br = function (a, b, q, o) { return part('<g class="own"><path d="M' + a + ',' + (Y + 40) + ' v7 H' + b + ' v-7" fill="none" stroke="#5B7FB8" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></g>' + LG.tx((a + b) / 2, Y + 78, q, 24, INK, 650, 'middle'), KP(o)); }, x0 = J.x[0] + 12;
    s += br(x0, x0 + 84, 'Name', { on: 3, off: 6, now: [], wait: '@name' }) + br(x0 + 108, x0 + 288, 'Value', { on: 3, off: 6, now: [], wait: '@value' });
    s += part(LG.tx(J.x[3] + J.w[3] / 2, Y + 78, 'Who wrote it', 24, INK, 650, 'middle'), KP({ on: 5, off: 6, now: [], wait: '@which' }));
    s += t.tag('One event is one line', 640, Y + 74, { on: 6, now: ['6@one'], wait: '@event' });
    [['find', 'Search', 'Order 4711', '@search'], ['metric', 'Count', 'All payments', '@count'], ['document', 'Compare', '1.4 and 1.5', '@compare']].forEach(function (q, i) { s += k.duoI(q[0], 96 + i * 370, 540, 348, q[1], q[2], { on: 6, now: ['6' + q[3]], wait: q[3] }); });
    return { s: '<g id="g7">' + s + '</g>', dy: 0, go: each(6, function (n, mv) { k.lift('g7', mv, n, 3, [0, 110]); }) };
  };

  S[8] = function () {
    var s = '', Y = 312, X = 116, BAD = [['Password', '@password', 'key'], ['Secret key', '@secret', 'secret'], ['Card number', '@card', 'cost'], ['Name', '@name', 'person'], ['Address', '@address', 'document']], W = 204, bx = function (i) { return 96 + i * 221; };
    s += part('<g class="own"><path d="M96,206 H1184" stroke="#B4553F" stroke-width="8" stroke-linecap="round"/></g>', KP({ on: 1, now: [], wait: '@never' }));
    s += '<g>' + BAD.map(function (q, i) { return '<g id="b8' + i + '">' + part(LG.hl(bx(i), 116, W, 74, 14) + '<g class="own"><rect x="' + bx(i) + '" y="116" width="' + W + '" height="74" rx="12" fill="#FBEEEA" stroke="#C4573F" stroke-width="2"/></g>' + k.known(q[2], bx(i) + 32, 153, 38, { c: '#B4553F' }) + LG.tx(bx(i) + 60, 161, q[0], 23, '#8E3A26', 650) + k.xmark(bx(i) + W - 8, 122), KP({ on: 2, now: i ? [] : ['4@password'], wait: q[1] })) + '</g>'; }).join('') + '</g>';
    var o = function (a) { return { on: 0, now: a || [] }; }, J = LG.json(X, Y, [['event', EVT, TINT[0], o()], ['order', '"4711"', TINT[1], { on: 5, now: ['5@order'], wait: '@order' }], ['amount', '48.0', TINT[2], o()], ['version', '"1.4"', TINT[3], o()]], { on: 0, now: [] }, { brace: ['1@line'] });
    s += part(LG.hl(X - 8, Y - 48, J.W + 16, 96, 20) + '<rect class="sheet" x="' + (X - 8) + '" y="' + (Y - 48) + '" width="' + (J.W + 16) + '" height="96" rx="16"/>', KP({ on: 0, now: ['1@line'] })) + LG.hole(J.x[1], Y - 28, J.w[1], 56, ['?'], { on: 0, off: '5@order', now: [] }, { c: 'grey' }) + '<g id="j8">' + J.s + '</g>' + part(k.tick(J.x[1] + J.w[1] - 4, Y - 28), KP({ on: 5, now: [], wait: '@enough' }));
    // the copies
    var CP = [['person', 'Many people', 'Can read it', '@people'], ['database', 'The store', 'One copy', '@copies'], ['backup', 'The backup', 'One more', '@copies+300'], ['laptop', 'A laptop', 'One more', '@copies+600']];
    CP.forEach(function (q, i) { s += k.duoI(q[0], 96 + i * 275, 420, 263, q[1], q[2], { on: 3, now: ['3' + q[3]], wait: q[3] }); if (i) s += k.pill(96 + i * 275 + 131, 548, 'password', 'bad', { on: 4, off: 5, now: [], wait: L(4, '@secret', 0) + i * 160 - 160 }); });
    s += t.tag('Change it on the same day', 640, 612, { on: 4, off: 5, now: ['4@change'], wait: '@change' });
    s += k.duo(96, 540, 330, 'Order 4711', 'Stands in the log', { on: 5, now: ['5@with'], wait: '@with' }, '#3F8F5F') + t.ar('M434,587 H484', [496, 587], { on: 5, now: [], wait: '@finds' }, NAVY) + k.duoI('database', 508, 540, 676, 'Database of the shop', 'Order 4711 is of Carl, with his name and address', { on: 5, now: ['5@database'], wait: '@finds' });
    return { s: '<g id="g8">' + s + '</g>', dy: 0, go: each(5, function (n, mv) { k.lift('g8', mv, n, 3, [0, 110]); BAD.forEach(function (q, i) { if (n === 2 && mv) { var u = L(2, q[1], 0) + 200; k.fly('b8' + i, mv, [[0, [0, -14], 1], [u, [0, -14], 1, E], [u + 260, [0, 12], 1, E], [u + 520, [0, 0], 1]]); } else k.fly('b8' + i, false, [[0, [0, 0], 1]]); }); }) };
  };

  // step 9: the container, the three parts of Fluent Bit, the store. The raw line gets fields in the filter
  S[9] = function () {
    var s = '', FX = 396, FW = 456, SX = 884, H = 424, RAW = '{"event": ...}', ROWS = [['event', 'payment taken'], ['order', '4711'], ['amount', '48.0'], ['version', '1.4']], IY = 160, FY = 246, OY = 438;
    s += part('<g class="own"><rect x="96" y="104" width="264" height="' + H + '" rx="16" fill="#F1F7FC" stroke="#2C86B8" stroke-width="2.400"/></g>' + k.whale(130, 134, 42) + LG.tx(160, 142, 'Docker', 24, INK, 650), KP({ on: 0, now: [] })) + LG.hole(110, 180, 236, LG.unitH(2), ['No container'], { on: 5, now: [], wait: L(5, '@deletes', 0) + 560 });
    s += LG.unit('u9', 110, 180, 236, '1.4', 2, [['order received', {}], ['payment taken', { now: ['2@line'] }]], { on: 0, now: [] }, { fs: 22 });
    s += LG.hole(SX, 104, 300, H, ['A store'], { on: 0, off: '4@output', now: [] }, { c: 'grey' }) + LG.hole(FX, 104, FW, H, ['The radio operator'], { on: 0, off: '1@fluent', now: ['1@radio'] }, { c: 'grey' });
    s += LG.bit(FX, 104, FW, H, { on: 1, now: ['1@fluent'], wait: '@fluent' }) + part(k.known('fluent-bit', FX + FW / 2, 270, 110) + text(FX + FW / 2, 376, 'A small collector for logs', { a: 'middle', s: 'font-weight:650' }), KP({ on: 1, off: '2@three', now: [], wait: '@fluent' }));
    var st = function (y, h, n, a, b, w) { return part(LG.hl(FX + 14, y, FW - 28, h, 14) + '<rect class="sheet" x="' + (FX + 14) + '" y="' + y + '" width="' + (FW - 28) + '" height="' + h + '" rx="11"/>' + LG.tx(FX + 30, y + 34, n + ' ' + a, 23, INK, 650) + LG.tx(FX + 30, y + 62, b, 20, MUT), KP({ on: 2, now: [w], wait: L(2, '@three', 0) + n * 160 - 160 })); };
    s += st(IY, 74, 1, 'Input', 'takes a line', '2@input') + st(FY, 180, 2, 'Filter', 'makes fields', '3@filter') + st(OY, 78, 3, 'Output', 'sends it on', '4@output');
    s += part(LG.hl(FX + 238, IY + 17, 190, 40, 10) + '<g class="own"><rect x="' + (FX + 238) + '" y="' + (IY + 17) + '" width="190" height="40" rx="9" fill="#EAF2FB" stroke="#2C86B8" stroke-width="1.800"/></g>' + LG.mo(FX + 333, IY + 44, RAW, 20, INK, 'middle'), KP({ on: 2, now: ['3@json'], wait: L(2, '@takes', 0) + 760 }));
    s += LG.doc(FX + 160, FY + 9, 276, ROWS.map(function (r, i) { return [r[0], r[1], { on: 3, wait: L(3, '@field', 0) + i * 200 }]; }), { on: 3, now: [], wait: '@makes' }, { nx: 112 });
    s += LG.panel('database', 'The store', SX, 104, 300, H, { on: 4, now: ['4@store'], wait: '@output' }) + LG.doc(SX + 12, 220, 276, ROWS, { on: 4, now: ['5@store'], wait: L(4, '@sends', 0) + 900 }, { nx: 112 }) + k.pill(SX + 150, 440, 'Already here', 'ok', { on: 5, now: ['5@already'], wait: '@already' });
    s += LG.way('w9', 96, 552, 1088, ['Container', 'Fluent Bit', 'The store'], { on: 0, now: [] }) + part(LG.tx(116, 584, 'The line', 21, '#2457B0', 650), KP({ on: 2, now: [], wait: 0 }));
    s += LG.line('l9a', RAW) + LG.line('l9b', 'event, order ...', '#2F7F8F');
    return { s: s, dy: 0, go: each(5, function (n, mv) {
      if (n < 5) LG.here('u9'); else if (mv) LG.gone('u9', mv, L(5, '@deletes', 0)); else LG.gone('u9'); k.see('l9a', 0); k.see('l9b', 0);
      LG.wayTo('w9', mv && n > 1 && n < 5, n < 3 ? (n === 2 && !mv ? 1 : 0) : n < 4 ? 1 : (n === 4 && mv ? 1 : 2), mv && n === 2 ? [[L(2, '@takes', 0), 1, 800]] : mv && n === 4 ? [[L(4, '@sends', 0), 2, 900]] : []);
      if (mv && n === 2) k.along('l9a', 'M228,380 C360,380 380,197 ' + (FX + 300) + ',197', mv, L(2, '@takes', 0), 800); if (mv && n === 4) k.along('l9b', 'M' + (FX + 320) + ',477 C' + (SX - 10) + ',477 ' + (SX + 60) + ',420 ' + (SX + 140) + ',310', mv, L(4, '@sends', 0), 900); }) };
  };

  // step 10: the list of words
  S[10] = function () {
    var s = '', SX = 700, H = 336, LN = ['Order 4710 is new', 'Payment for order 4710 is done', 'Order 4710 has its ticket'], ly = function (i) { return 166 + i * 88; };
    s += '<g id="g10">' + LG.store(SX, 104, 484, H, { on: 0, now: ['1@elasticsearch', '4@elasticsearch'] });
    LN.forEach(function (q, i) { s += sheet(SX + 16, ly(i), 452, 72, { on: 1, now: i === 1 ? ['5@answer'] : i ? [] : [], wait: L(1, '@keeps', 0) + i * 260 }, '<g class="own"><circle cx="' + (SX + 48) + '" cy="' + (ly(i) + 36) + '" r="18" fill="' + k.twoTone('#1B6F86') + '"/><text x="' + (SX + 48) + '" y="' + (ly(i) + 44) + '" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">' + (i + 1) + '</text></g>' + LG.mo(SX + 80, ly(i) + 43, q)); }); s += '</g>';
    // the book, open at its last pages
    var bk = '<g class="own"><rect x="96" y="112" width="560" height="328" rx="14" fill="#3E5E93"/><path d="M108,122 H370 q6,0 6,6 V432 q0,-4 -6,-4 H108 Z" fill="#fff" stroke="#B9C6DC" stroke-width="1.6"/><path d="M644,122 H382 q-6,0 -6,6 V432 q0,-4 6,-4 H644 Z" fill="#fff" stroke="#B9C6DC" stroke-width="1.6"/>';
    [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach(function (i) { bk += '<path d="M130,' + (154 + i * 30) + ' h' + [220, 206, 220, 180, 214, 220, 150, 218, 196][i] + '" stroke="#D3DDEC" stroke-width="7" stroke-linecap="round"/>'; });
    s += part('<rect class="hl" x="89" y="105" width="574" height="342" rx="20"/>' + bk + '</g>', KP({ on: 2, off: 4, now: ['2@book'], wait: '@look' }));
    s += part(LG.tx(400, 166, 'Index', 28, INK, 700), KP({ on: 2, off: 4, now: [], wait: '@index' }));
    [['anchor', '12, 48'], ['boat', '7, 31'], ['harbour', '5, 48'], ['radio', '12, 31']].forEach(function (q, i) { s += part('<rect class="hl" x="388" y="' + (188 + i * 56) + '" width="250" height="46" rx="8"/>' + LG.tx(400, 219 + i * 56, q[0], 24, INK, 560) + LG.tx(626, 219 + i * 56, q[1], 24, '#2457B0', 650, 'end'), KP({ on: 2, off: 4, now: i === 2 ? ['3@word'] : [], wait: L(2, '@index', 0) + 200 + i * 180 })); });
    s += t.tag('page 5', 236, 482, { on: 3, off: 4, now: ['3@numbers'], wait: '@numbers' }) + t.tag('page 48', 366, 482, { on: 3, off: 4, now: ['3@numbers'], wait: '@numbers' }) + part(k.label(550, 482, 'not the full book'), KP({ on: 3, off: 4, now: ['3@full'], wait: '@full' }));
    // the same list for the log
    s += sheet(96, 104, 560, H, { on: 4, now: ['4@list'], wait: 0 }, LG.tx(124, 146, 'Word', 24, INK, 650) + LG.tx(400, 146, 'Lines', 24, INK, 650) + '<path class="rule" d="M96,164 H656"/>');
    [['order', [1, 2, 3], '@order'], ['payment', [2], ''], ['ticket', [3], '']].forEach(function (q, i) { var y = 206 + i * 84; s += part('<rect class="hl" x="108" y="' + (y - 34) + '" width="536" height="72" rx="10"/>' + LG.mo(124, y + 9, q[0], 26), KP({ on: 4, now: i === 1 ? ['5@payment'] : [], wait: L(4, '@each', 0) + i * 420 })) + q[1].map(function (n, j) { return part('<g class="own"><rect x="' + (400 + j * 66) + '" y="' + (y - 24) + '" width="52" height="48" rx="11" fill="' + k.twoTone('#1B6F86') + '"/><text x="' + (426 + j * 66) + '" y="' + (y + 9) + '" text-anchor="middle" style="font-size:25px;font-weight:700;fill:#fff">' + n + '</text></g>', KP({ on: 4, now: [], wait: L(4, '@lines', 0) + i * 420 + j * 120 })); }).join(''); });
    s += sheet(96, 492, 560, 82, { on: 5, now: ['5@ask'], wait: 0 }, k.known('find', 138, 533, 46) + LG.mo(178, 542, 'payment', 26)) + t.ar('M664,533 H738', [750, 533], { on: 5, now: [], wait: '@list' }, NAVY) + k.duo(764, 486, 420, 'Line 2', 'The list knows it', { on: 5, now: ['5@answer'], wait: '@answer' }, '#3F8F5F');
    s += t.ar('M460,290 H704', [716, 290], { on: 5, now: [], wait: '@already' }, '#3F8F5F', { w: 3.4, k: 1.2 });
    return { s: s, dy: 22, go: each(5, function (n, mv) { k.lift('g10', mv, n, 2, [-302, 40]); }) };
  };

  // step 11: a document, and one drawer for each day
  S[11] = function () {
    var s = '', DY = 420, DX = [96, 470, 844], W = 340, D = ['27', '28', '29'].map(function (d) { return 'tickets-logs-2026.12.' + d; }), RW = [['event', 'payment taken'], ['order', '4711'], ['amount', '48.0'], ['version', '1.4']];
    s += LG.doc(96, 104, 400, RW, { on: 0, now: ['1@line'] }) + k.duoI('document', 540, 104, 644, 'Document', 'One line with all its fields', { on: 1, now: ['1@document'], wait: L(1, '@document', 0) }) + k.duoI('elasticsearch', 540, 216, 644, 'Index', 'A drawer of documents, not the list of words', { on: 2, now: ['2@index'], wait: '@index' }, {}, { on: 2, wait: '@drawer' });
    s += LG.hole(DX[0], DY, W, 140, ['The oldest day', 'is deleted in one piece'], { on: 4, now: [], wait: L(4, '@delete', 0) + 620 }, { c: 'grey' });
    var card = function (b, w, d) { return { on: b, wait: L(b, w, 0) + (d || 0) }; };
    s += LG.drawer('d11a', DX[0], DY, W, 140, D[0], [0, 1, 2].map(function (i) { return card(3, '@each', i * 130); }), { on: 3, now: ['3@each'], wait: '@one' }, { name: { on: 3, wait: '@tickets' } });
    s += LG.drawer('d11b', DX[1], DY, W, 140, D[1], [card(2, '@many', 700), card(2, '@many', 900), card(2, '@many', 1100), card(2, '@many', 1300)], { on: 2, now: ['2@drawer'], wait: '@many' }, { name: { on: 3, wait: '@tickets', now: ['3@date'] } });
    s += LG.drawer('d11c', DX[2], DY, W, 140, D[2], [0, 1].map(function (i) { return card(3, '@day', 300 + i * 130); }), { on: 3, now: ['3@each'], wait: '@day' }, { name: { on: 3, wait: '@tickets' } });
    s += part('<g class="own"><path d="M' + DX[1] + ',' + (DY + 152) + ' v8 q0,8 8,8 H' + (DX[2] + W - 8) + ' q8,0 8,-8 v-8" fill="none" stroke="#2F6FD8" stroke-width="4" stroke-linecap="round"/><rect x="696" y="' + (DY + 178) + '" width="262" height="46" rx="12" fill="' + k.twoTone('#2F6FD8') + '"/></g>' + LG.mo(827, DY + 208, 'tickets-logs-*', 24, '#fff', 'middle'), KP({ on: 5, now: ['5@star'], wait: '@star' }));
    s += part(k.label(266, 334, 'Fluent Bit', null, { icon: 'fluent-bit' }), KP({ on: 3, now: ['3@fluent'], wait: 0 }));
    s += LG.line('l11', 'document');
    return { s: '<g id="g11">' + s + '</g>', dy: 0, go: each(5, function (n, mv) { k.lift('g11', mv, n, 2, [0, 130]); if (n < 4) LG.here('d11a'); else if (n === 4 && mv) LG.gone('d11a', mv, L(4, '@delete', 0), [0, 60]); else LG.gone('d11a'); LG.here('d11b'); LG.here('d11c'); if (n === 2 && mv) k.along('l11', 'M296,300 C296,360 540,300 560,380', mv, L(2, '@many', 0) - 100, 800); else k.see('l11', 0); }) };
  };
})();
