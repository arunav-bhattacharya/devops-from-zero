/* Steps 2 to 5: many small tests, two good parts that do not fit, the carpenter and his chair */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, O = k.gitops, F = k.f68, C = F.C, o = F.o, X0 = O.tx, M0 = O.mn, INK = '#1F2A44', P = PRO, Q = P.Q;

  S[2] = function () {
    var s = '', w = 344, X = [116, 472, 828], i, x = function (i) { return [394, 660, 926][i % 3]; };
    s += F.face('cu4', 202, 312, 2.1, { on: 0, now: ['1@felix'] }, 'Felix');
    s += F.hub(332, 104, 852, 536, { on: 1, now: ['1@github'], wait: '@opens' });
    var rw = 256, rx = function (i) { return 356 + (i % 3) * (rw + 18); }, ry = function (i) { return [174, 408, 492, 576][0]; };
    s += [[356, 176, 393, 262], [767, 176, 393, 262]].concat([0, 1, 2, 3, 4, 5].map(function (i) { return [rx(i), 462 + Math.floor(i / 3) * 84, rw, 62]; })).map(function (q) { return part('<rect class="own" x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="11" fill="#F7F9FD" stroke="#C3CEE2" stroke-width="2" stroke-dasharray="8 7"/>', o({ on: 1, off: 3, wait: '@keeps' })); }).join('');
    // two open folders above, the others below
    var two = function (j, name, icon, on, w1, now) { var x0 = 356 + j * 411; return part(F.hl(x0, 176, 393, 262, 12) + '<rect class="own" x="' + x0 + '" y="176" width="393" height="262" rx="12" fill="#fff" stroke="#C6D1E4" stroke-width="2"/>' + k.known(icon, x0 + 34, 210, 38) + X0(x0 + 64, 218, name, 23, 'start', 650, '#1F2328') + '<path d="M' + (x0 + 16) + ',240 h361" stroke="#DCE4F1" stroke-width="2"/>', o({ on: on, wait: w1, now: now })); };
    s += two(0, 'test-docker', 'docker', 2, '@docker', ['3@container', '5@container']) + two(1, 'try-prometheus', 'prometheus', 2, '@prometheus', ['3@graph']);
    s += F.tx(552, 344, 'Folder', 24, { on: 2, off: '3@container', wait: '@docker' }, 'middle', C.MUT) + F.tx(963, 344, 'Folder', 24, { on: 2, off: '3@graph', wait: '@prometheus' }, 'middle', C.MUT);
    s += F.crate(392, 264, 321, 104, 'hello', 'container', '#2C86B8', { on: 3, wait: '@container' }, { fs: 30 });
    s += part('<path class="own" d="M802,256 V376 H1130" fill="none" stroke="#8794AE" stroke-width="2.400"/><path class="own" d="M804,360 l44,-34 40,18 48,-52 44,30 52,-44 46,22 48,-32" fill="none" stroke="' + C.BLUE + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>', o({ on: 3, wait: '@graph' })) + F.tx(963, 416, 'Invented numbers', 23, { on: 3, wait: '@invented' }, 'middle', C.MUT);
    s += F.tx(552, 416, 'App: one line of text', 23, { on: 4, wait: '@own' }, 'middle', C.MUT);
    [['test-helm', 'helm'], ['first-cluster', 'cluster'], ['argo-demo', 'argo'], ['try-terraform', 'terraform'], ['log-search', 'log'], ['pipeline-test', 'pipeline']].forEach(function (q, i) { s += F.repo(rx(i), 462 + Math.floor(i / 3) * 84, rw, q[0], q[1], { on: 2, wait: i ? L(2, '@more', 0) + i * 80 : '@helm', now: i === 1 ? ['5@cluster'] : [] }); });
    s += part(k.tick(722, 210) + k.tick(1133, 210), o({ on: 4, wait: '@good' }));
    s += part('<path class="own" d="M716,316 H758 V354" fill="none" stroke="#fff" stroke-width="12"/><path class="own" d="M718,316 H758 V352" fill="none" stroke="#5F6F8C" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>', o({ on: 5, wait: '@ran' })) + F.ask(758, 382, 25, { on: 6, wait: '@no' }, '#B07C1E');
    s += part('<path class="own" d="M758,414 V456" stroke="#C3CEE2" stroke-width="5" stroke-dasharray="3 11" stroke-linecap="round"/>', o({ on: 5, wait: '@another' }));
    s += F.one(96, 384, 212, 'Good alone', { on: 4, now: ['4@good'], wait: '@good' }, 'ok') + F.one(96, 456, 212, 'Good together?', { on: 6, now: ['6@together'], wait: '@together' }, 'look');
    return { s: s, dy: 0 };
  };

  S[3] = function () {
    var s = '', w = 478, y = 104, h = 316;
    [[96, 'Part 1: the build', 'image', 2, '@first'], [706, 'Part 2: the file for the cluster', 'cluster', 3, '@second']].forEach(function (q, j) { s += F.box(q[0], y, w, h, { on: 0, now: [q[3] + q[4]] }) + part(k.known(q[2], q[0] + 42, y + 42, 46), o({ on: 0 })) + F.tx(q[0] + 78, y + 51, q[1], 25, { on: q[3], wait: q[4] }, 'start', INK, 750); });
    s += F.tx(335, 280, 'Two good parts', 30, { on: 1, off: 2, wait: '@good' }, 'middle', C.OKT, 700) + F.tx(945, 280, 'One system that does not run', 28, { on: 1, off: 2, wait: '@run' }, 'middle', C.BADT, 700);
    s += part(k.imgD(215, 182, 240, 104, 'app', { word: 'app', fs: 30 }), o({ on: 2, wait: '@image' })) + F.tx(335, 330, 'The package of the app', 23, { on: 2, wait: '@package' }, 'middle', C.MUT);
    s += t.ide(730, 176, 430, 124, 'web.yaml', o({ on: 3, now: ['3@file'], wait: '@file' })) + t.src(742, 254, 406, 14, k.tokd.k('image') + ': ' + k.tokd.s('bookshop:v1.0'), { on: 3, now: ['3@asks'], wait: '@asks' });
    s += part(M0(335, 392, 'bookshop:1.0', 32, 'middle', 700, '#1F3A78'), o({ on: 2, now: ['2@name'], wait: '@name' })) + part(M0(945, 392, 'bookshop:v1.0', 32, 'middle', 700, '#1F3A78'), o({ on: 3, now: ['3@bookshopv10'], wait: '@bookshopv10' }));
    s += F.one(96, 440, w, 'It starts on the laptop', { on: 4, off: 5, now: ['4@starts'], wait: '@starts' }, 'ok') + F.one(706, 440, w, 'No error in the file', { on: 4, off: 5, now: ['4@no'], wait: '@error' }, 'ok') + F.tick(536, 146, { on: 4, wait: '@starts' }, 1.5) + F.tick(1146, 146, { on: 4, wait: '@error' }, 1.5);
    // the names, letter below letter
    s += part('<g class="own"><rect x="366" y="438" width="548" height="138" rx="16" fill="#fff" stroke="#2C4273" stroke-width="3" filter="url(#lift)"/></g>', o({ on: 5, wait: 0 })) + F.g('n1', M0(0, 0, 'bookshop: 1.0', 46, 'start', 700, '#1F3A78'), { on: 5 }) + F.g('n2', M0(0, 0, 'bookshop:v1.0', 46, 'start', 700, '#1F3A78'), { on: 5 });
    s += part('<rect class="own" x="' + (450 + 9 * 27.6 - 1) + '" y="446" width="30" height="122" rx="7" fill="none" stroke="' + C.BAD + '" stroke-width="3.600"/>', o({ on: 5, wait: '@name' }));
    s += F.one(96, 588, 532, 'Together, nothing starts', { on: 5, now: ['5@nothing'], wait: '@nothing' }, 'bad', { z: 27, h: 52 });
    s += part(F.hl(606, 112, 68, 208, 14) + '<rect class="own" x="606" y="112" width="68" height="208" rx="14" fill="#F9E5DF" stroke="' + C.BAD + '" stroke-width="3" stroke-dasharray="9 7"/><g transform="translate(640 216) scale(1.7)">' + k.xmark(0, 0) + '</g>', o({ on: 6, now: ['6@place'], wait: '@place' }));
    s += F.one(652, 588, 532, 'Joint: the place where two parts meet', { on: 7, now: ['7@joint'], wait: '@joint' }, 'look', { z: 25, h: 52 }) + F.tx(1184, 632, 'Example', 21, { on: 1, off: 5, wait: '@small' }, 'end', C.MUT, 600);
    return { s: s, dy: 0, go: F.go(7, { n1: { start: [186, 394], 5: [['@together', [450, 498], 600]] }, n2: { start: [830, 394], 5: [['@together', [450, 556], 600]] } }) };
  };

  // ---- the carpenter. CH = the place of the large chair on the floor
  var CX = 740, CY = 548, CZ = 3.5, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CZ * q[0], CZ * q[1]]; };
  var CARP = { who: 'site', nr: 1 };
  S[4] = function () {
    var s = '', i, pl = {}, X = [470, 610, 760, 910, 1050], big = function (id, name, f, on) { return F.g(id, k.draw(name, CX, CY, CZ, f), on); }, off = { on: 3 };
    // the shelf with the practice
    s += part('<g class="own"><rect x="540" y="190" width="620" height="16" rx="4" fill="#D6C5AF" stroke="#A98A66" stroke-width="1.600"/><path d="M580,206 v18 M1120,206 v18" stroke="#A98A66" stroke-width="7"/></g>', o({ on: 1 }));
    [0, 1, 2, 3].forEach(function (i) { s += part(k.draw('Bit68', 620 + i * 153, 182, 3.9, { i: i }), o({ on: 2, wait: L(2, '@small', 0) + i * 220, now: i ? [] : ['2@small'] })); });
    ['saw', 'plane', 'glue'].forEach(function (q, i) { s += part(F.hl(588 + i * 190, 296, 154, 150, 14) + '<rect class="sheet" x="' + (588 + i * 190) + '" y="296" width="154" height="150" rx="14"/>' + F.toolD(q, 665 + i * 190, 356, 2.1) + X0(665 + i * 190, 432, ['The saw', 'The plane', 'The glue'][i], 25, 'middle', 650), o({ on: 1, off: 3, now: ['1@' + q], wait: '@' + q })); });
    s += F.tx(850, 512, 'One piece for each tool', 28, { on: 2, off: 3, wait: '@each' }, 'middle', INK, 700);
    s += part(k.halo(256, 578, 120, 46) + k.draw('Figure', 256, 584, 4.6, Object.assign({ pose: 'stand' }, CARP)), o({ on: 0, now: ['1@carpenter', '3@carpenter'] })) + F.one(166, 598, 180, 'Carpenter', { on: 0 }, '');
    // the chair: its parts lie on the floor, then they fit
    s += part(k.halo(CX, CY + 4, 120, 60), o({ on: 3, wait: '@one', now: ['3@chair', '6@holds'] }));
    for (i = 0; i < 4; i++) (function (i) { s += big('ch' + i, 'Leg68', { i: i }, off); pl['ch' + i] = { start: null, 3: [['@one+' + i * 60, [[-210, -20], [-150, 0], [-250, 10], [-190, 26]][i]]], 4: [['@each+' + i * 420, [0, 0], 520]] }; })(i);
    s += big('chs', 'Seat68', {}, off) + big('chb', 'Back68', {}, off);
    pl.chs = { start: null, 3: [['@one', [-30, 64]]], 4: [['@each', [0, -46], 380], ['@seat', [0, 0], 420]] }; pl.chb = { start: null, 3: [['@one+120', [92, 66]]], 4: [['@seat+250', [0, -60], 380], ['@seat+640', [0, 0], 320]] };
    s += F.one(972, 250, 212, 'One chair', { on: 3, now: ['3@chair'], wait: '@chair' }, '', { z: 23 }) + F.one(972, 316, 212, 'Final piece', { on: 3, now: ['3@final'], wait: '@final' }, 'look', { z: 23 });
    s += F.one(972, 316 + 66, 212, 'No new tool', { on: 4, now: ['4@no'], wait: '@no' }, '', { z: 23 });
    // the pull, then the heavy person
    var lg = at(13, -13, 8), LX = CX + lg[0], LY = CY + lg[1]; s += F.g('hd', '<g transform="rotate(-90) scale(1.25)">' + O.handD(0, 0) + '</g>', { on: 5, off: 6 });
    pl.hd = { start: null, 5: [['@pulls', [LX + 14, LY]], ['@pulls+260', [LX + 34, LY], 300], ['@pulls+700', [LX + 14, LY], 260], ['@see', [LX + 34, LY], 300], ['@hold', [LX + 14, LY], 260]] };
    s += F.one(972, 448, 212, 'It holds', { on: 5, now: ['5@hold'], wait: '@hold' }, 'ok', { z: 23 });
    var sp = [CX, CY]; s += part(k.draw('Figure', CX - 12, CY + 86, 4.4, { who: 'work', nr: 2, sit: 'legs' }), o({ on: 6, now: ['6@heavy'], wait: '@heavy' })) + F.one(972, 514, 212, 'Heavy person', { on: 6, wait: '@heavy' }, '', { z: 23 }) + F.one(972, 580, 212, 'It still holds', { on: 6, now: ['6@holds'], wait: '@holds' }, 'ok', { z: 23 });
    return { s: s, dy: 0, go: F.go(6, pl) };
  };

  S[5] = function () {
    var s = '', y = [104, 192, 280, 368], R = [['The tools of the carpenter', 'The tools of this course', 'tool', 'settings', 1, '@tools', '@tools#2'], ['The chair', 'Final project', 0, 'bookshop', 2, '@chair', '@final'], ['The pull at each leg', 'A check for each place', 0, 'test', 3, '@pull', '@check'], ['The heavy person', 'Break your own system', 'person', 'alarm', 4, '@heavy', '@break']];
    s += F.box(96, 104, 300, 340, { on: 0, now: ['2@chair'] }, { c: '#FBF8F3', s: '#D6C5AF' }) + part(k.halo(246, 370, 90, 44) + k.draw('Chair68', 246, 372, 3.2), o({ on: 0, now: ['2@chair'] }));
    R.forEach(function (q, i) { var now = [q[4] + q[5]]; s += F.one(416, y[i], 336, q[0], { on: q[4], now: now, wait: q[5] }, '', { h: 76, z: 22 }) + F.ar('M756,' + (y[i] + 38) + ' H784', [797, y[i] + 38], { on: q[4], wait: q[6] }) + F.one(806, y[i], 378, q[1], { on: q[4], now: [q[4] + q[6]], wait: q[6] }, 'look', { h: 76, z: 22, icon: q[3] }); });
    s += F.box(96, 466, 1088, 174, { on: 0, off: '5@different' }, { c: '#F7F9FD', s: '#C3CEE2', dash: 1 });
    // two lines of time
    s += F.box(96, 466, 1088, 174, { on: 5, wait: '@different' }) + F.tx(124, 512, 'The chair', 25, { on: 5, now: [], wait: '@chair' }, 'start', INK, 700) + part('<path class="own" d="M340,500 H1150" stroke="#C49F72" stroke-width="7" stroke-linecap="round"/>', o({ on: 5, wait: '@stays' })) + F.tick(340, 500, { on: 5, wait: '@ready' }, 1.5) + F.tx(372, 536, 'Ready one time', 22, { on: 5, wait: '@ready' }, 'start', C.OKT, 700);
    s += F.tx(124, 588, 'The system', 25, { on: 6, wait: '@system' }, 'start', INK, 700) + part('<path class="own" d="M340,580 H1150" stroke="#9DB2D3" stroke-width="7" stroke-linecap="round"/>', o({ on: 6, wait: '@changes' }));
    for (var i = 0; i < 7; i++) { var x = 340 + i * 132; s += part('<circle class="own" cx="' + x + '" cy="580" r="15" fill="#fff" stroke="' + C.BLUE + '" stroke-width="4"/>', o({ on: 6, wait: L(6, '@each', 0) + i * 110 })) + F.tick(x, 580, { on: 6, wait: L(6, '@checks', 0) + i * 150 }, 1.5); }
    s += F.tx(340, 624, 'A change each week, and the checks again', 22, { on: 6, wait: '@again' }, 'start', C.OKT, 700);
    return { s: s, dy: 0 };
  };
})();
