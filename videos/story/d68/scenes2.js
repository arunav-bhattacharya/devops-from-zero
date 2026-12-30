/* Steps 6 to 10: one app and one way, the way cut into stages, what a check is, fourteen checks that all fail, the big picture */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, O = k.gitops, F = k.f68, C = F.C, o = F.o, X0 = O.tx, M0 = O.mn, INK = '#1F2A44', DIR = 'bookshop-final';

  S[6] = function () {
    var s = '', px = 500, pw = 280;
    s += part('<g class="own"><path d="M330,300 H950" stroke="#D3DEF1" stroke-width="16" stroke-linecap="round"/></g>', o({ on: 4, wait: '@visitors' }));
    s += part('<rect class="own" x="' + px + '" y="104" width="' + pw + '" height="330" rx="24" fill="#F7F9FD" stroke="#C3CEE2" stroke-width="2" stroke-dasharray="8 7"/>' + k.text(px + pw / 2, 278, 'One app', { a: 'middle', s: 'font-size:27px;font-weight:650;fill:#5A6884' }), o({ on: 0, off: '1@app' }));
    s += F.page(px, 104, pw, 330, { on: 1, now: ['1@bookshop'], wait: '@app' }) + F.box(px + 20, 186, pw - 40, 100, { on: 2, now: ['2@greeting'], wait: '@greeting' }, { c: '#F4F7FC' });
    s += F.tx(640, 228, 'Welcome to', 27, { on: 2, wait: '@greeting' }, 'middle', INK, 700) + F.tx(640, 262, 'the Bookshop.', 27, { on: 2, wait: '@greeting' }, 'middle', INK, 700);
    s += F.btn(px + 40, 322, pw - 80, 'Order a book', { on: 2, now: ['2@orders'], wait: '@orders' });
    s += F.one(812, 200, 220, 'The greeting', { on: 2, off: 4, wait: '@first' }, 'look') + F.one(812, 317, 220, 'The orders', { on: 2, off: 4, wait: '@orders' }, 'look');
    // Redis and its number
    s += F.ar('M640,436 V480', [640, 492], { on: 3, wait: '@counts' }, null, { a: 90 }) + F.crate(500, 494, 280, 98, 'Redis', 'redis', '#9C5148', { on: 3, now: ['3@redis'], wait: '@redis' }, { fs: 27 });
    s += F.box(792, 494, 138, 98, { on: 3, now: ['3@forty'], wait: '@counts' }) + F.tx(861, 524, 'Orders', 22, { on: 3, wait: '@counts' }, 'middle', C.MUT) + F.roll('c6', 861, 576, [41, 42], 50, { on: 3, wait: '@counts' }, { a: 'middle' });
    s += F.g('od6', k.known('package', 0, 0, 38), { on: 3, off: 4 });
    // the two ends of the way
    s += t.laptop(108, 240, 200, o({ on: 4, now: ['4@laptop'], wait: '@changes' }), '') + F.tx(208, 214, 'Felix', 26, { on: 4, wait: '@he' }, 'middle', INK, 700) + F.g('t6', F.tokD(1.7), { on: 4 }) + F.tx(208, 422, 'A new greeting', 24, { on: 4, wait: '@greeting' }, 'middle', C.NEW, 700);
    s += part(F.hl(950, 226, 234, 146, 18) + '<rect class="own" x="950" y="226" width="234" height="146" rx="18" fill="#fff"/>' + F.man(1000, 306, 100, '#6C8FC9') + F.man(1134, 306, 100, '#6C8FC9') + F.man(1067, 296, 126, '#3F6DB5'), o({ on: 4, now: ['4@visitors'], wait: '@visitors' })) + F.tx(1067, 214, 'Visitors', 26, { on: 4, wait: '@visitors' }, 'middle', INK, 700) + F.tx(1067, 422, 'They read it', 24, { on: 4, wait: '@read' }, 'middle', C.NEW, 700);
    s += part('<rect class="own" x="346" y="98" width="592" height="506" rx="24" fill="none" stroke="#8DA3C4" stroke-width="4" stroke-dasharray="11 9"/>', o({ on: 5, off: '6@final', wait: '@everything' })) + F.tx(640, 634, 'All of this is his system', 26, { on: 5, off: 6, wait: '@system' }, 'middle', INK, 700);
    s += part('<rect class="own" x="86" y="96" width="1108" height="508" rx="24" fill="none" stroke="' + C.BLUE + '" stroke-width="5"/>', o({ on: 6, wait: '@final' })) + F.tx(640, 636, 'Final project: one app, one change, the full way', 29, { on: 6, wait: '@final' }, 'middle', '#1F3A78', 750);
    return { s: s, dy: 0, go: F.go(6, { od6: { start: null, 3: [['@counts', [572, 345]], ['@counts+200', [572, 480], 500], ['@order', null]] }, t6: { start: null, 4: [['@greeting', [208, 298]]] } }, [F.rollGo('c6', 2, 0, [[3, '@forty', 1]])]) };
  };

  S[7] = function () {
    var s = '', X = [96, 374, 652, 930], w = 254, y = 104, h = 292, N = [['Laptop', 'laptop', 2, '@line'], ['Git server', 'git', 3, '@server'], ['Image', 'image', 4, '@image'], ['Cluster', 'cluster', 5, '@cluster']], i, V = C.NEW;
    s += part('<g class="own"><path d="M120,452 H1160" stroke="#BFD0EC" stroke-width="12" stroke-linecap="round"/></g>', o({ on: 0, now: ['1@way'] }));
    N.forEach(function (q, i) { s += part('<rect class="own" x="' + X[i] + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="#F7F9FD" stroke="#C3CEE2" stroke-width="2" stroke-dasharray="8 7"/>' + k.known(q[1], X[i] + w / 2, y + h / 2, 64, { c: '#C6CFDF' }), o({ on: 0, off: q[2] + q[3] })) + F.box(X[i], y, w, h, { on: q[2], now: [q[2] + q[3]], wait: q[3] }) + part(k.known(q[1], X[i] + 36, y + 36, 40) + X0(X[i] + 66, y + 44, q[0], 25, 'start', 750), o({ on: q[2], wait: q[3] })); });
    // scissors in the first sentence: the way is cut
    [361, 639, 917].forEach(function (x, i) { s += part('<path class="own" d="M' + x + ',418 V486" stroke="#fff" stroke-width="20"/><path class="own" d="M' + (x - 7) + ',424 V480 M' + (x + 7) + ',424 V480" stroke="#8794AE" stroke-width="3" stroke-dasharray="7 6"/>', o({ on: 1, wait: L(1, '@cuts', 0) + i * 160 })); });
    var line = function (x, yy, on, w0) { return part('<rect class="own" x="' + x + '" y="' + yy + '" width="' + (w - 32) + '" height="92" rx="9" fill="#191A1C"/><text class="mono" x="' + (x + 14) + '" y="' + (yy + 38) + '" style="font-size:20px;fill:#D5D9E2">GREETING =</text><text class="mono" x="' + (x + 14) + '" y="' + (yy + 70) + '" style="font-size:20px;fill:#C9AEFF">"Welcome..."</text>', o({ on: on, wait: w0 })); };
    s += line(X[0] + 16, 178, 2, '@line') + F.tx(X[0] + w / 2, 312, 'A line in a file', 24, { on: 2, wait: '@file' }, 'middle', INK, 700) + F.mn(X[0] + w / 2, 346, 'app.py', 21, { on: 2, wait: '@file' }, 'middle', C.MUT);
    s += line(X[1] + 16, 178, 3, '@line') + F.tx(X[1] + w / 2, 312, 'The same line', 24, { on: 3, wait: '@second' }, 'middle', INK, 700) + F.tx(X[1] + w / 2, 346, 'on a second computer', 22, { on: 3, wait: '@computer' }, 'middle', C.MUT);
    s += part(k.imgD(X[2] + 32, 174, w - 64, 100, 'app', { word: 'app', fs: 28 }) + '<g transform="translate(' + (X[2] + w - 34) + ' 262)">' + F.tokD(.8) + '</g>', o({ on: 4, wait: '@packs' })) + F.tx(X[2] + w / 2, 318, 'Inside a package', 24, { on: 4, wait: '@packs' }, 'middle', INK, 700) + F.tx(X[2] + w / 2, 352, 'each server can start it', 22, { on: 4, wait: '@each' }, 'middle', C.MUT);
    s += F.crate(X[3] + 16, 168, w - 32, 70, 'Shop runs', 'bookshop', C.SHOP, { on: 5, wait: '@starts' }) + part('<rect class="own" x="' + (X[3] + 16) + '" y="256" width="' + (w - 32) + '" height="78" rx="14" fill="#EEE7FB" stroke="' + V + '" stroke-width="2.400"/>' + X0(X[3] + w / 2, 288, 'Welcome to', 23, 'middle', 700, '#4B2A96') + X0(X[3] + w / 2, 317, 'the Bookshop.', 23, 'middle', 700, '#4B2A96'), o({ on: 5, now: ['5@greeting'], wait: '@visitor' })) + F.tx(X[3] + w / 2, 370, 'A visitor reads it', 23, { on: 5, wait: '@read' }, 'middle', INK, 700);
    s += F.tok('t7', { on: 2 }, 1.15);
    ['A file', 'A line in Git', 'An image', 'A page'].forEach(function (q, i) { s += part('<path class="own" d="M' + (X[i] + 6) + ',502 v10 q0,8 8,8 h' + (w - 28) + ' q8,0 8,-8 v-10" fill="none" stroke="' + C.BLUE + '" stroke-width="3"/>', o({ on: 6, wait: '@piece' })) + F.tx(X[i] + w / 2, 550, q, 24, { on: 6, wait: L(6, '@result', 0) + i * 120 }, 'middle', INK, 700); });
    s += F.one(96, 578, 1088, 'Stage: a piece of the way that leaves a result', { on: 6, off: 7, now: ['6@stage'], wait: '@stage' }, 'look', { h: 62, z: 28 });
    [361, 639, 917].forEach(function (x, i) { s += part('<circle class="own" cx="' + x + '" cy="452" r="33" fill="#fff"/>' + k.known('find', x, 452, 52), o({ on: 7, now: ['7@look'], wait: L(7, '@there', 0) + i * 140 })); });
    s += F.one(96, 578, 1088, 'Cut where a result goes from one part to the next: there you can look', { on: 7, off: 8, now: ['7@look'], wait: '@cut' }, 'look', { h: 62, z: 27 });
    s += F.one(96, 578, 1088, 'In his full system: 14 such places, so 14 stages', { on: 8, now: ['8@fourteen', '8@stages'], wait: 0 }, 'look', { h: 62, z: 28 });
    return { s: s, dy: 0, go: F.go(8, { t7: { start: null, 2: [['@line', [223, 446]]], 3: [['@brings', [501, 446], 800]], 4: [['@packs', [779, 446], 800]], 5: [['@starts', [1057, 446], 800]] } }) };
  };

  S[8] = function () {
    k.dir = DIR; var s = '', w = 532, X = [96, 652], y = 104, h = 380, off = 4;
    [['cu4', '10:00', 'It looks good', 1, '@ten', '@looks', 'Felix'], ['cu20', '11:00', 'I see nothing', 2, '@eleven', '@nothing', 'A friend']].forEach(function (q, i) { var x = X[i], n = q[3];
      s += F.box(x, y, w, h, { on: n, off: off, now: [n + q[4]], wait: q[4] }) + F.face(q[0], x + 120, y + 250, 1.9, { on: n, off: off, wait: q[4] }, q[6]) + F.tx(x + 120, y + 60, q[1], 38, { on: n, off: off, wait: q[4] }, 'middle', '#1F3A78', 750);
      s += part('<g class="own"><rect x="' + (x + 252) + '" y="' + (y + 32) + '" width="250" height="196" rx="14" fill="#fff" stroke="#8794AE" stroke-width="2.400"/><path d="M' + (x + 252) + ',' + (y + 66) + ' h250" stroke="#C3CEE2" stroke-width="2"/><g fill="#C3CEE2"><circle cx="' + (x + 272) + '" cy="' + (y + 50) + '" r="5"/><circle cx="' + (x + 290) + '" cy="' + (y + 50) + '" r="5"/></g></g>' + (i ? X0(x + 377, y + 156, 'An empty page', 23, 'middle', 600, C.MUT) : k.known('bookshop', x + 377, y + 108, 48) + X0(x + 377, y + 166, 'Welcome to', 24, 'middle', 700) + X0(x + 377, y + 198, 'the Bookshop.', 24, 'middle', 700)), o({ on: n, off: off, wait: i ? '@page' : '@opens' }));
      s += F.one(x + 252, y + 258, 250, q[2], { on: n, off: off, now: [n + q[5]], wait: q[5] }, i ? 'bad' : 'ok') + F.tx(x + 377, y + 350, 'True at ' + q[1], 23, { on: 2, off: off, wait: '@right' }, 'middle', INK, 650); });
    s += F.one(96, 508, 1088, 'A look is no proof', { on: 3, off: off, now: ['3@look'], wait: '@look' }, 'bad', { h: 58, z: 27 }) + F.one(96, 582, 1088, 'A command asks the same question each time', { on: 3, off: off, now: ['3@command'], wait: '@command' }, 'ok', { h: 58, z: 27 });
    // the command, with a shop and without one
    [['The shop runs', 4, '@curl', 'Welcome to the Bookshop.', '@comes', 0, '@zero', '@pass', 'PASS', '0'], ['No shop', 5, 0, 'curl: (7) Failed to connect', '@no', 1, '@another', '@fail', 'FAIL', '7']].forEach(function (q, i) { var x = X[i], n = q[1];
      s += F.term(x, 104, w, 4, { on: n, wait: q[2], now: [] }, q[0]) + F.cmd(x, 104, w, 0, '$ curl -f localhost:8068', { on: n, now: [n + '@page'], wait: q[2] }) + F.cmd(x, 104, w, 1, q[3], { on: n, wait: q[4] }, i) + F.cmd(x, 104, w, 2, '$ echo $?', { on: n, wait: i ? '@ends' : '@ends', now: [n + '@ends'] }) + F.cmd(x, 104, w, 3, i ? F.R('7') : F.G('0'), { on: n, now: [n + q[6]], wait: q[6] }, i);
      s += F.box(x, 312, w, 134, { on: n, now: [n + q[7]], wait: q[6] }, { c: i ? '#F9E5DF' : '#E3F1E7', s: i ? C.BAD : C.OK }) + k.exit(x + 96, 378, q[9], o({ on: n, wait: q[6] }), { z: 86 }) + F.tx(x + 330, 396, q[8], 56, { on: n, wait: q[7] }, 'middle', i ? C.BADT : C.OKT, 750); });
    s += F.one(96, 466, 1088, 'Acceptance check', { on: 6, now: ['6@acceptance'], wait: '@acceptance' }, 'look', { h: 84, z: 38 });
    s += F.one(96, 566, 532, 'One command for one stage', { on: 6, off: 7, now: ['6@one'], wait: '@one' }, '', { h: 74, z: 28 }) + F.one(652, 566, 532, 'Only pass or fail', { on: 6, off: 7, now: ['6@only'], wait: '@only' }, '', { h: 74, z: 28 });
    s += F.one(96, 566, 532, 'It passes: you accept the stage', { on: 7, now: ['7@accept'], wait: '@passes' }, 'ok', { h: 74, z: 28 }) + F.one(652, 566, 532, 'No opinion needed', { on: 7, now: ['7@opinion'], wait: '@need' }, '', { h: 74, z: 28 });
    return { s: s, dy: 0 };
  };

  S[9] = function () {
    k.dir = DIR; var s = '', w = 650, lx = 768, lw = 416, i, R = 34, T = function (n, w1) { return { on: n, wait: w1 }; };
    s += F.box(lx, 104, lw, 536, { on: 0, now: ['1@checks', '5@list'] }) + F.tx(lx + 24, 142, '14 checks', 26, { on: 1, off: '5@list', wait: '@checks' }, 'start', INK, 750) + F.tx(lx + 24, 142, 'To do: 14', 26, { on: 5, wait: '@list' }, 'start', C.BLUE, 750) + F.tx(lx + lw - 20, 142, 'in checks/', 21, { on: 1, off: 5, wait: '@file' }, 'end', C.MUT);
    s += part('<path class="own" d="M' + (lx + 18) + ',154 h' + (lw - 36) + '" stroke="#DCE4F1" stroke-width="2"/>', o({ on: 1, wait: '@checks' }));
    F.GR.forEach(function (g) { var a = 157 + g[2][0] * R, H = g[2].length * R; s += part('<rect class="own" x="' + (lx + 12) + '" y="' + (a + 2) + '" width="' + (lw - 24) + '" height="' + (H - 4) + '" rx="10" fill="' + g[1] + '" fill-opacity=".09"/>' + X0(lx + lw - 26, a + H / 2 + 8, g[0], 22, 'end', 700, g[1]), o({ on: 1, wait: '@stage' })); });
    s += part(F.N14.slice(0, 14).map(function (i) { return F.lamp('l9', i, lx + 40, 157 + (i + .5) * R, 13.5) + X0(lx + 70, 157 + (i + .5) * R + 7.5, F.NAMES[i], 22, 'start', 600); }).join(''), o({ on: 1, wait: '@one' }));
    s += F.ide(96, 104, w, 1, 'checks/05-run-cluster.sh', { on: 1, off: 2, wait: '@small' }, [[1, 'curl -f localhost:8068', { on: 1, off: 2, now: ['1@file'], wait: '@file' }]]) + F.tx(421, 260, 'One small file for one stage', 27, { on: 1, off: 2, wait: '@each' }, 'middle', INK, 700);
    s += F.term(96, 104, w, 6, { on: 2, now: [], wait: 0 }) + F.typ('ty9', 96, 104, w, 0, '$ ./check.sh', { on: 2, now: ['2@checksh'], wait: 0 }, L(2, '@checksh', 0), 48);
    s += F.box(96, 380, w, 150, { on: 3, off: 4, now: ['3@guess'], wait: '@what' }, { c: '#F4F7FC' }) + F.tx(421, 474, '? of 14 pass', 52, { on: 3, off: 4, wait: '@what' }, 'middle', INK, 750);
    [['FAIL  01 code       the Git server does not answer', 0], ['FAIL  02 image      deploy/ names no image yet', 90], ['FAIL  03 pipeline   the pipeline never ran', 180], ['...', 270], ['0 pass, 14 fail', 360]].forEach(function (q, i) { s += F.cmd(96, 104, w, i + 1, i === 3 ? q[0] : i === 4 ? F.R(q[0]) : q[0].replace('FAIL', F.R('FAIL')), { on: 4, now: i === 4 ? ['4@zero'] : [], wait: L(4, '@zero', 0) + q[1] - 100 }, i !== 3); });
    s += F.one(96, 380, w, 'First: he has his list of work', { on: 5, now: ['5@first'], wait: '@first' }, 'ok', { h: 58, z: 26 }) + F.one(96, 452, w, 'Second: each check can say fail', { on: 6, now: ['6@second'], wait: '@second' }, 'ok', { h: 58, z: 26 });
    s += F.box(96, 528, w, 112, { on: 7, now: ['7@green'], wait: 0 }, { c: '#FBF6EA', s: '#CDB07B' }) + part(F.lampD(156, 586, 26, 5, 'ask'), o({ on: 7, wait: '@green' })) + F.tx(204, 574, 'Green, and nothing runs?', 25, { on: 7, wait: '@nothing' }, 'start', INK, 700) + F.tx(204, 610, 'Then the check looks at the wrong thing', 23, { on: 7, wait: '@looks' }, 'start', C.BADT, 700);
    return k.typed({ s: s, dy: 0, go: F.go(7, {}, [F.lamps('l9', F.OFF, [[4, '@fourteen', 'bbbbbbbbbbbbbb', 40]])]) }, 7);
  };

  S[10] = function () {
    var W = { build: [2, '@build', '@three'], run: [3, '@run', '@three'], watch: [4, '@watch', '@five'], protect: [5, '@protect', '@last'] }, s, q = [[2, '@how', 'How does a change become a package?'], [3, '@where', 'Where does it run, and who brings it there?'], [4, '@how', 'How do you see from outside that all is well?'], [5, '@what', 'What if something is lost, or somebody makes a mistake?']];
    s = F.map('m10', { on: 0 }, { field: function (g) { var a = W[g]; return o({ on: a[0], wait: a[1], now: [a[0] + a[1]] }); }, stage: function (g) { var a = W[g]; return o({ on: a[0], wait: a[2] }); } });
    s += F.tx(640, 636, 'Fourteen stages, four questions', 27, { on: 1, off: 2, wait: '@four' }, 'middle', INK, 700) + q.map(function (a) { return F.tx(640, 636, a[2], 27, { on: a[0], off: a[0] + 1, wait: a[1] }, 'middle', C[['build', 'run', 'watch', 'protect'][a[0] - 2]], 750); }).join('') + F.tx(640, 636, 'You know each stage from this course', 27, { on: 6, wait: '@each' }, 'middle', INK, 700);
    return { s: s, dy: 0, go: F.go(6, {}, [F.lamps('m10', F.OFF, []), F.count('m10n', 0, [])]) };
  };
})();
