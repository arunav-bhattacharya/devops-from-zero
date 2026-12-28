/* Steps 2 to 4: the part with a second job, the 99 parts of the image and the software supply chain, the tree of the dependencies. All output is from redo/brief/runs/d63/film1.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, each = k.each, OK = '#1F5B3E', RED = '#8E3A26', BAD = '#B4553F';

  S[2] = function () {
    k.dir = 'greenleaf'; var s = '', a = { on: 3, off: 4 }, T = k.tt(96, 96, 1088, 236, 'Terminal', { on: 4, wait: 0 }), Y = 356, sp = function (q) { return q.replace(/ {2}/g, '<tspan fill="#2F6FD8">␣␣</tspan>'); };
    // Helen, and the warning that she read
    s += '<g id="w2">' + t.who('Helen', 200, 275, 1.9, { on: 1, off: 4, now: ['1@helen'], wait: 0 }, {}, 0) + t.txt(200, 310, 'Helen builds the shop', { on: 1, off: 4, wait: '@builds' }, k.mid(22));
    s += t.win(330, 96, 854, 210, 'Public warning', 'alarm', { on: 1, off: 4, now: ['1@warning'], wait: '@read' }) + t.txt(362, 186, 'A library copies each text that it gets', { on: 1, off: 4, wait: '@warning' }, k.fz(28)) + t.txt(1160, 124, 'Example', { on: 1, off: 4, wait: '@read' }, { a: 'end', s: 'font-size:20px;font-weight:600' });
    s += k.hole63(362, 218, 420, 62, [], { on: 1, off: '2@textfix', wait: '@warning' }) + k.pkg63(0, 362, 218, 420, 'textfix', '3.2.0', 'bad', { on: 2, off: 4, now: ['2@textfix'], wait: '@textfix' }, { h: 62, fs: 26 }) + t.txt(808, 258, 'The shop uses it', { on: 2, off: 4, wait: '@uses' }, k.fz(24)) + '</g>';
    // the job of textfix
    s += k.sheet63(96, 356, 340, 250, text(124, 402, 'The customer types', B), { on: 3, off: 4, now: ['3@customer'], wait: '@customer' }) + part(k.mo(124, 470, sp('simon  stone'), 27) + k.mo(124, 520, sp('12 mill  road'), 27), KP({ on: 3, off: 4, now: [], wait: '@address' })) + t.txt(124, 572, 'Too many spaces', { on: 3, off: 4, wait: '@spaces' }, k.fz(22, '#2C5CB0'));
    s += t.ar('M446,481 H498', [510, 481], { on: 3, off: 4, now: [], wait: '@textfix' }, NAVY, { w: 3.4, k: 1.3 }) + k.pkg63(0, 520, 444, 236, 'textfix', '', '', { on: 3, off: 4, now: ['3@textfix'], wait: '@textfix' }, { h: 74, fs: 27 }) + t.ar('M766,481 H822', [834, 481], { on: 3, off: 4, now: [], wait: '@makes' }, NAVY, { w: 3.4, k: 1.3 });
    s += k.sheet63(844, 356, 340, 250, text(872, 402, 'The shop gets', B) + k.mo(872, 470, 'Simon Stone,', 27) + k.mo(872, 520, '12 Mill Road', 27) + text(872, 572, 'Tidy', k.fz(22, OK)), { on: 3, off: 4, now: ['3@tidy'], wait: '@tidy' });
    // the closed test
    s += T.s + T.idle('4@asks', 4) + T.l(0, '$ curl "localhost:8000/label?name=simon++stone&amp;street=12+mill++road"', { on: 4, off: 7, now: ['4@asks'], wait: '@asks' }) + T.l(1, 'Simon Stone, 12 Mill Road', { on: 4, off: 7, now: ['4@correct'], wait: '@label' });
    s += T.l(2, '$ docker exec shop cat /tmp/copy.txt', { on: 5, off: 7, now: ['5@looks'], wait: '@looks' }) + T.l(3, 'simon  stone', { on: 5, off: 7, now: ['5@name'], wait: '@second' }, 1) + T.l(4, '12 mill  road', { on: 5, off: 7, now: ['5@address'], wait: '@second' }, 1);
    s += T.l(0, '$ docker run --rm greenleaf:1.4.0 python -m unittest', { on: 7, now: ['7@test'], wait: '@test' }) + T.l(1, 'Ran 1 test in 0.020s', { on: 7, wait: '@looks' }) + T.l(2, k.gd('OK'), { on: 7, now: ['7@well'], wait: '@said' });
    s += k.nbBox(0, 96, Y, 566, 290, 'shop', 'greenleaf', { on: 4, now: ['4@shop', '5@container'], wait: '@shop' });
    s += k.pkg63(0, 126, 424, 226, 'textfix', '', '', { on: 4, off: '5@second', now: [], wait: '@shop' }, { h: 64, fs: 25 }) + k.pkg63(0, 126, 424, 226, 'textfix', '', 'bad', { on: 5, now: [], wait: '@second' }, { h: 64, fs: 25 }) + t.txt(238, 530, 'It makes the label tidy', { on: 4, wait: '@label' }, k.mid(20)) + t.txt(238, 562, 'and keeps a copy', { on: 5, wait: '@copy' }, k.mid(20, RED));
    s += part(k.hl63(390, 414, 242, 200, 12) + '<rect class="own" x="390" y="414" width="242" height="200" rx="12" fill="#FBE9E3" stroke="#B4553F" stroke-width="2.200"/>' + k.known('document', 422, 446, 38, { c: BAD }) + k.mo(450, 453, 'copy.txt', 22, RED, 0, 700) + k.mo(412, 512, 'simon  stone', 22, RED) + k.mo(412, 550, '12 mill  road', 22, RED), KP({ on: 5, now: ['5@file'], wait: '@second' }));
    s += t.ar('M352,440 H716', [728, 440], { on: 4, off: '5@second', now: [], wait: '@label' }, NAVY);
    s += k.sheet63(738, Y, 446, 128, k.known('document', 776, 392, 40) + text(808, 400, 'Parcel label', B) + k.mo(762, 455, 'Simon Stone, 12 Mill Road', 22), { on: 4, now: ['4@label', '7@label'], wait: '@label' }) + part(k.tick(1160, 380), KP({ on: 4, now: [], wait: '@correct' }));
    s += t.ar('M642,560 H1000', [1012, 560], { on: 6, now: [], wait: '@went' }, BAD, { w: 3.6, k: 1.3 }) + k.anon63(1070, 554, 84, { on: 6, now: ['6@stranger'], wait: '@stranger' }) + t.txt(1070, 628, 'A stranger', { on: 6, wait: '@stranger' }, k.mid(22)) + k.pill63(826, 598, 'For three days', 'bad', { on: 6, now: ['6@three'], wait: '@three' });
    s += part('<path class="own" d="M727,420 H740" stroke="#2F6FD8" stroke-width="3.400" stroke-linecap="round"/>' + k.known('test', 700, 420, 52), KP({ on: 7, now: [], wait: '@looks' })) + t.txt(740, 524, 'The test sees only this', { on: 7, wait: '@only' }, { s: 'font-size:22px;font-weight:650' });
    return { s: s, dy: 0, go: each(7, function (n, mv) { k.low63('w2', n, mv, 3, '@customer', 130); }) };
  };
  S[3] = function () {
    var s = '', X = 316, P = 29.6, Y = 232, C = { linux: '#7C8DAA', pack: '#5E83C4', py: '#3570A3', none: '#C3CDDD' }, sq = function (x, y, c) { return '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="25" height="25" rx="5" fill="' + c + '"/>'; };
    var mass = function (c, i0, i1, id, o, dy) { var i, q = '<g class="own">'; for (i = i0; i < i1; i++) q += sq(X + (i % 29) * P, Y + Math.floor(i / 29) * P, c); return part(q + '</g>', KP(o)); };
    s += '<g id="b3">' + k.sheet63(96, 96, 1088, 336, k.known('image', 136, 134, 44) + k.mo(170, 142, 'greenleaf:1.4.0', 25, 0, 0, 700), { on: 1, now: ['1@shop'], wait: 0 }) + t.txt(640, 270, 'How much of it is her own code?', { on: 1, off: 2, wait: '@much' }, k.mid(32));
    s += part(k.hl63(X, 164, 262, 52, 10) + k.pkgD63(X, 164, 262, 'app.py', '', 'app', { icon: 'greenleaf', fs: 24 }), KP({ on: 2, now: ['2@code', '6@code'], wait: '@code' })) + t.txt(120, 198, 'Her own: 1 file', { on: 2, wait: '@one' }, k.fz(23));
    // 99 squares: they come in five groups, then each kind gets its colour
    [[0, 20], [20, 40], [40, 60], [60, 80], [80, 87]].forEach(function (q, i) { s += mass(C.none, q[0], q[1], 0, { on: 3, off: '4@eighty', now: [], wait: L(3, '@other', 0) + i * 220 }); }); s += mass(C.linux, 0, 87, 0, { on: 4, now: [], wait: '@eighty' });
    s += k.g63('p3', mass(C.none, 87, 98, 0, { on: 3, off: '4@eleven', now: [], wait: L(3, '@other', 0) + 1100 }) + mass(C.pack, 87, 98, 0, { on: 4, now: [], wait: '@eleven' })) + k.g63('y3', mass(C.none, 98, 99, 0, { on: 3, off: '4@one', now: [], wait: L(3, '@other', 0) + 1200 }) + mass(C.py, 98, 99, 0, { on: 4, now: [], wait: '@one' }));
    s += k.roll('c3', 1150, 208, [20, 40, 60, 80, 99], 62, { on: 3, wait: '@other' }) + t.txt(1064, 184, 'Parts from', { on: 3, wait: '@people' }, { a: 'end', s: 'font-size:22px;font-weight:600' }) + t.txt(1064, 210, 'other people', { on: 3, wait: '@people' }, { a: 'end', s: 'font-size:22px;font-weight:600' });
    s += part(text(120, 262, 'Linux', k.fz(23)) + text(120, 306, '87', { s: 'font-size:42px;font-weight:700' }), KP({ on: 4, now: [], wait: '@eighty' })) + part(text(120, 366, 'Python packages', k.fz(23)) + text(120, 408, '11', { s: 'font-size:40px;font-weight:700' }), KP({ on: 4, now: [], wait: '@eleven' })) + part(text(X + 494, 394, 'Python', k.fz(23)) + text(X + 584, 398, '1', { s: 'font-size:40px;font-weight:700' }), KP({ on: 4, now: [], wait: '@python#2' }));
    s += '</g>';
    // the way to the customer
    var W = [['person', 'Other people', '@parts'], ['pipeline', 'Build', '@tools'], ['registry', 'Registry', '@tools'], ['server', 'Server', '@tools'], ['phone', 'Customer', '@customer']], w = 190, g = 34.5;
    W.forEach(function (q, i) { var x = 96 + i * (w + g), o = { on: 5, now: ['5@chain'], wait: L(5, q[2], 0) + (i > 0 && i < 4 ? (i - 1) * 260 : 0) }; s += part(k.hl63(x, 516, w, 124, 14) + '<rect class="sheet" x="' + x + '" y="516" width="' + w + '" height="124" rx="14"/>' + k.known(q[0], x + w / 2, 562, 56) + text(x + w / 2, 622, q[1], k.mid(23)), KP(o)); if (i) s += t.ar('M' + (x - g + 3) + ',578 H' + (x - 14), [x - 4, 578], { on: 5, now: [], wait: o.wait }, NAVY, { k: .9 }); });
    s += t.txt(640, 490, 'The software supply chain', { on: 5, wait: '@software' }, k.mid(30));
    s += part('<rect class="own" x="92" y="512" width="198" height="132" rx="17" fill="none" stroke="#B4553F" stroke-width="5"/>' + k.xmark(284, 520), KP({ on: 6, now: [], wait: '@weak' })) + t.txt(598, 198, 'The attacker does not touch it', { on: 6, wait: '@never' }, k.fz(23, '#2C5CB0'));
    return { s: s, dy: 0, go: each(6, function (n, mv) { var b = [0, 48], y = [128, 48]; k.low63('b3', n, mv, 5, '@parts', 110);
      if (n === 3 && mv) { var u = L(3, '@other', 0); k.rollTo('c3', 5, mv, 0, [[u + 220, 1], [u + 440, 2], [u + 660, 3], [u + 1000, 4]]); } else k.rollTo('c3', 5, false, n < 3 ? 0 : 4);
      if (n === 4 && mv) { var v = L(4, '@eleven', 0); k.go('p3', mv, [[0, [0, 0]], [v, [0, 0]], [v + 500, b]]); v = L(4, '@one', 0); k.go('y3', mv, [[0, [0, 0]], [v - 400, [0, 0]], [v + 100, y]]); } else { k.go('p3', false, [[0, n < 4 ? [0, 0] : b]]); k.go('y3', false, [[0, n < 4 ? [0, 0] : y]]); } }) };
  };

  // the tree: [name, x, y]
  var W4 = 224, X4 = [96, 356, 656, 960], TR = k.TREE63 = { flask: [1, 246], gunicorn: [1, 478], textfix: [1, 570], jinja2: [2, 96], werkzeug: [2, 171], click: [2, 246], blinker: [2, 321], itsdangerous: [2, 396], packaging: [2, 478], markupsafe: [3, 133] };
  S[4] = function () {
    var s = '', H = 56, line = function (a, b, o) { var p = [X4[a[0]] + W4, a[1] + H / 2], q = [X4[b[0]] + (a[0] < 0 ? 0 : 0), b[1] + H / 2], m = (p[0] + q[0]) / 2; return part('<path class="own" d="M' + p + ' C' + m + ',' + p[1] + ' ' + m + ',' + q[1] + ' ' + (q[0] - 4) + ',' + q[1] + '" fill="none" stroke="#7F95BB" stroke-width="3" stroke-linecap="round"/>', KP(Object.assign({}, o, { now: [] }))); }, app = [0, 340];
    var nm = { flask: 'Flask', jinja2: 'Jinja2', werkzeug: 'Werkzeug', markupsafe: 'MarkupSafe' }, put = function (q, o, now) { var p = TR[q]; return k.pkg63(0, X4[p[0]], p[1], W4, nm[q] || q, '', '', Object.assign({}, o, { now: now }), { h: H, fs: 22 }); };
    s += line(app, TR.flask, { on: 2, wait: '@flask' }) + line(app, TR.gunicorn, { on: 2, wait: '@gunicorn' }) + line(app, TR.textfix, { on: 2, wait: '@textfix' });
    var two = [['jinja2', '@jinja'], ['werkzeug', '@werkzeug'], ['click', L(3, '@werkzeug', 0) + 500], ['blinker', L(3, '@werkzeug', 0) + 650], ['itsdangerous', L(3, '@werkzeug', 0) + 800]];
    two.forEach(function (q) { s += line(TR.flask, TR[q[0]], { on: 3, wait: q[1] }); }); s += line(TR.jinja2, TR.markupsafe, { on: 3, wait: '@one' }) + line(TR.werkzeug, TR.markupsafe, { on: 3, wait: '@one' }) + line(TR.gunicorn, TR.packaging, { on: 3, wait: '@need' });
    s += part(k.hl63(96, 340, W4, H, 10) + k.pkgD63(96, 340, W4, 'app.py', '', 'app', { icon: 'greenleaf', fs: 23, h: H }), KP({ on: 1, now: ['1@app', '5@own'], wait: 0 })) + part(k.hl63(356, 340, W4, H, 10) + k.pkgD63(356, 340, W4, 'A part', '', '', { h: H, fs: 22 }) + '<path class="own" d="M324,368 H350" stroke="#7F95BB" stroke-width="3" stroke-linecap="round"/>', KP({ on: 1, off: 2, now: ['1@part'], wait: '@part' })) + k.duoI('package', 656, 321, 528, 'A dependency: a part of other people', 'Your app needs it', { on: 1, off: 2, now: ['1@dependency'], wait: '@dependency' });
    s += put('flask', { on: 2, wait: '@flask' }, ['2@flask', '3@flask']) + put('gunicorn', { on: 2, wait: '@gunicorn' }, ['2@gunicorn']) + put('textfix', { on: 2, wait: '@textfix' }, ['2@textfix']);
    [['Flask', 'The web page', 'flask', '@web'], ['g', 'The server', 'gunicorn', '@server'], ['t', 'Tidy addresses', 'textfix', '@textfix']].forEach(function (q) { s += t.txt(X4[2] + 4, TR[q[2]][1] + 36, q[1], { on: 2, off: 3, wait: q[3] }, k.fz(23)); });
    two.forEach(function (q) { s += put(q[0], { on: 3, wait: q[1] }, typeof q[1] === 'string' ? ['3' + q[1]] : []); }); s += put('packaging', { on: 3, wait: '@need' }, []) + put('markupsafe', { on: 3, wait: '@one' }, ['3@one']);
    // the count
    s += k.sheet63(960, 246, 224, 206, '', { on: 4, now: ['4@ten'], wait: '@three' }) + k.roll('n4', 1072, 330, [3, 10, 11], 64, { on: 4, wait: '@three' }, { a: 'middle' });
    s += t.txt(1072, 378, 'names in her file', { on: 4, off: '4@ten', wait: '@three' }, k.mid(22)) + t.txt(1072, 378, 'packages', { on: 4, wait: '@packages' }, k.mid(24)) + t.txt(1072, 418, 'with pip itself', { on: 4, wait: '@eleven' }, k.mid(22));
    // the seven that she did not choose
    var seven = ['jinja2', 'werkzeug', 'click', 'blinker', 'itsdangerous', 'packaging', 'markupsafe']; seven.forEach(function (q, i) { var p = TR[q], x = X4[p[0]], w = L(5, '@seven', 0) + i * 110; s += k.pkg63(0, x, p[1], W4, nm[q] || q, '', 'sand', { on: 5, now: [], wait: w }, { h: H, fs: 22 }); });
    s += k.duoI('key', 656, 550, 528, 'The same rights as her own code', 'Also the seven that she never chose', { on: 5, now: ['5@rights'], wait: '@same' }, {}, { on: 5, wait: '@rights' });
    return { s: s, dy: 0, go: each(5, function (n, mv) { if (n === 4 && mv) k.rollTo('n4', 3, mv, 0, [[L(4, '@ten', 0), 1], [L(4, '@eleven', 0), 2]]); else k.rollTo('n4', 3, false, n < 4 ? 0 : 2); }) };
  };
})();
