/* Steps 5 to 9: what a Dockerfile is, and its lines one by one. The editor stands at the left, the stack of layers at the right, at the same place until step 17. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, each = k.each, D = k.tokd, G = k.L19, W = 736, DIM = function (s) { return '<tspan fill="#7E8AA3">' + s + '</tspan>'; };
  var LN = [['FROM', 'python:3.13-slim'], ['WORKDIR', '/app'], ['COPY', '. .'], ['RUN', 'pip install -r requirements.txt'], ['CMD', '[' + D.s('"python"') + ', ' + D.s('"app.py"') + ']']];
  var STEP = 37; k.LN19 = LN;

  S[5] = function () {
    var s = '', i, Y = 96;
    // the suitcase, and the steps in the same way
    s += part(k.hl19(96, 96, 532, 550, 16) + '<rect class="sheet" x="96" y="96" width="532" height="550" rx="16"/>' + k.case19(362, 450, 3.1, ['shirts', 'shoes', 'jacket']) + text(362, 612, 'A suitcase', { a: 'middle', s: 'font-size:28px;font-weight:700' }), KP({ on: 0, off: 2, now: ['1@suitcase'] }));
    s += part('<rect class="sheet" x="652" y="96" width="532" height="550" rx="16"/>' + text(918, 612, 'A build', { a: 'middle', s: 'font-size:28px;font-weight:700' }) + '<path d="M690,560 H1146" stroke="#8DA3C4" stroke-width="5" stroke-linecap="round"/>', KP({ on: 1, off: 2, now: [], wait: 0 }));
    [1, 2, 3, 4].forEach(function (n) { s += part('<rect class="own" x="718" y="' + (552 - n * 102) + '" width="400" height="94" rx="10" fill="' + ['#66789A', '#4A6590', '#3F6BA8', '#6A5BA6'][n - 1] + '"/><text class="own" x="918" y="' + (610 - n * 102) + '" text-anchor="middle" style="font-size:30px;font-weight:700;fill:#fff">Step ' + n + '</text>', KP({ on: 1, off: 2, now: [], wait: L(1, '@step', 0) + (n - 1) * 260 })); });
    // the file
    s += t.ide(96, 96, W, 330, 'Dockerfile', { on: 2, now: ['2@file', '2@name'], wait: '@file' });
    for (i = 1; i <= 5; i++) s += t.src(108, 176 + (i - 1) * 46, W - 24, i, D.k(LN[i - 1][0]), { on: 3, now: ['3@word'], wait: L(3, '@line', 0) + i * 150 }) + part('<text class="mono" xml:space="preserve" x="' + (166 + 12 * (LN[i - 1][0].length + 1)) + '" y="' + (183 + (i - 1) * 46) + '" style="fill:#7E8AA3;font-size:20px">' + LN[i - 1][1].replace(/<[^>]*>/g, '') + '</text>', KP({ on: 3, now: [], wait: L(3, '@line', 0) + i * 150 }));
    s += k.scan('m5', 104, 176, W - 16, 42, { on: 4, off: 5, wait: '@reads' });
    s += k.next(96, 450, W, [['source', 'Dockerfile', 'A text file, with nothing after its name', 2, '@name', '@nothing', '3@job'], ['source', 'The first word names the job', 'In capital letters', 3, '@job', '@job', '4@reads'], ['docker', 'Docker reads from top to bottom', 'One step after the other', 4, '@reads', '@one', '5@image'], ['image', 'An image', 'The app, and all that it needs', 5, '@image', '@app', '6@layer'], ['source', 'A layer', 'Only the files that are new or different', 6, '@layer', '@only', '7@image'], ['image', 'An image is a stack of layers', 'Each layer stands on the ones below', 7, '@stack', '@stands', 0]]);
    s += t.txt(464, 604, 'FROM comes first, CMD comes last', { on: 4, off: 5, wait: '@bottom' }, { a: 'middle', s: 'font-size:24px;font-weight:650' });
    // the result
    s += k.hole(G.X, 96, G.W, 550, ['What comes out?'], { on: 2, off: '5@image', wait: 0 }, 'font-size:26px;font-weight:650');
    s += part(k.hl19(G.X, 96, G.W, 550, 14) + '<rect class="sheet" x="' + G.X + '" y="96" width="' + G.W + '" height="550" rx="14"/>' + k.known('image', G.X + G.W / 2, 330, 150) + text(G.X + G.W / 2, 470, 'An image', { a: 'middle', s: 'font-size:32px;font-weight:700' }), KP({ on: 5, off: '6@layer', now: ['5@image'], wait: '@image' }));
    s += G.frame({ on: 6, now: ['7@image'], wait: '@layer' });
    ['base', 'dir', 'files', 'libs'].forEach(function (q, i) { s += G.lay(0, 'slow', q, { on: 6, now: ['7@layer'], wait: L(6, '@layer', 0) + 400 + i * 420 }); });
    return { s: s, dy: 0, go: each(7, function (n, mv) { if (n !== 4) return k.go('m5', false, [[0, [0, n > 4 ? 184 : 0]]]); var a = L(4, '@lines', 0), K = [[0, [0, 0]]]; for (var j = 1; j < 5; j++) K.push([a + (j - 1) * 620, [0, (j - 1) * 46]], [a + (j - 1) * 620 + 300, [0, j * 46]]); k.go('m5', mv, K); }) };
  };

  S[6] = function () {
    var s = G.frame({ now: [] });
    s += t.ide(96, 96, W, 262, 'Dockerfile', { on: 0, now: ['1@dockerfile'] }) + t.src(108, 168, W - 24, 1, D.k('FROM') + ' python:3.13-slim', { on: 1, now: ['1@from', '2@from'], wait: '@from' }) + t.src(108, 205, W - 24, 2, D.k('WORKDIR') + ' /app', { on: 4, now: ['4@workdir', '5@it'], wait: '@workdir' });
    s += k.hole(G.IX, G.y('slow', 'base'), G.IW, 100, ['Empty'], { on: 0, off: '2@finished' });
    s += G.lay(0, 'slow', 'base', { on: 2, now: ['2@base', '3@base'], wait: '@finished' }) + G.lay(0, 'slow', 'dir', { on: 4, now: ['4@folder', '5@folder'], wait: '@folder' });
    s += k.duoI('image', 96, 384, W, 'A finished image is the base', 'She does not start from zero', { on: 2, now: ['2@image'], wait: '@finished' }, {}, { on: 2, wait: '@zero' });
    s += k.duoI('ubuntu', 96, 494, 356, 'A small Linux', 'The system', { on: 3, now: ['3@linux'], wait: '@linux' }) + k.duoI('python', 476, 494, 356, 'Python 3.13', 'The language', { on: 3, now: ['3@python'], wait: '@python' });
    s += t.txt(96 + W / 2, 632, 'All lines after WORKDIR use the folder /app', { on: 5, wait: '@lines' }, { a: 'middle', s: 'font-size:25px;font-weight:650' });
    return { s: s, dy: 0 };
  };

  S[7] = function () {
    var s, y = G.y('slow', 'files');
    s = t.ide(96, 96, W, 262, 'Dockerfile', { on: 0, now: [] }) + [1, 2].map(function (i) { return t.src(108, 168 + (i - 1) * STEP, W - 24, i, D.k(LN[i - 1][0]) + ' ' + LN[i - 1][1], { on: 0, now: [] }); }).join('') + t.src(108, 242, W - 24, 3, D.k('COPY') + ' . .', { on: 2, now: ['2@copy', '5@line'], wait: '@copy' });
    s += G.frame({ now: ['1@image'] }) + G.lay(0, 'slow', 'base', { now: ['1@base'] }) + G.lay(0, 'slow', 'dir', { now: ['4@folder#2'] });
    s += k.hole(G.IX, y, G.IW, 76, ['No shop'], { on: 1, off: '2@brings', wait: '@nothing' }) + '<g id="n7">' + G.lay(0, 'slow', 'files', { on: 2, off: 5, now: ['2@files'], wait: '@brings' }) + '</g>' + k.hole(G.IX, y, G.IW, 76, ['No shop'], { on: 5, wait: '@no' });
    // her folder with its files
    s += k.folder(96, 392, W, 254, 'nailbox: her folder', { on: 0, now: ['1@files', '2@folder', '4@folder'] });
    ['app.py', 'page.html', 'Dockerfile', 'requirements.txt'].forEach(function (q, i) { s += k.file(122 + [0, 162, 360, 0][i], i === 3 ? 526 : 456, q, { on: 0, now: ['1@files', '2@files'] }, { icon: i === 0 ? 'python' : 'source' }).s; });
    s += [['What to take', 304, '3@take', '@take', 'Her full folder', '@full'], ['Where to put it', 536, '3@put', '@put', 'The folder /app', '@folder#2']].map(function (q) { return part(k.hl19(q[1], 230, 216, 74, 10) + '<rect class="own" x="' + q[1] + '" y="230" width="216" height="74" rx="10" fill="#26334D"/><text class="own" x="' + (q[1] + 108) + '" y="260" text-anchor="middle" style="font-size:21px;font-weight:600;fill:#C9D6EE">' + q[0] + '</text>', KP({ on: 3, off: 5, now: [q[2]], wait: q[3] })) + part('<text class="own" x="' + (q[1] + 108) + '" y="290" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">' + q[4] + '</text>', KP({ on: 4, off: 5, now: [], wait: q[5] })); }).join('');
    s += t.ar('M412,304 V414', [412, 426], { on: 4, off: 5, now: [], wait: '@full' }, '#4680DB', { a: 90 }) + t.ar('M752,267 H842 V' + (G.y('slow', 'dir') + 24) + ' H856', [866, G.y('slow', 'dir') + 24], { on: 4, off: 5, now: [], wait: '@folder#2' }, '#4680DB');
    s += t.txt(600, 561, 'Python alone is not a shop', { on: 5, wait: '@shop' }, { a: 'middle', s: 'font-size:25px;font-weight:650' });
    return { s: s, dy: 0, go: each(5, function (n, mv) { k.go('n7', false, [[0, [0, 0]]]); if (n === 2 && mv) { var a = L(2, '@brings', 0), F0 = [-560, 498 - y]; k.go('n7', mv, [[0, F0], [a + 200, F0], [a + 1300, [0, 0]]]); } }) };
  };

  S[8] = function () {
    var s = t.ide(96, 96, W, 262, 'Dockerfile', { on: 0, now: [] }) + [1, 2, 3].map(function (i) { return t.src(108, 168 + (i - 1) * STEP, W - 24, i, D.k(LN[i - 1][0]) + ' ' + LN[i - 1][1], { on: 0, now: [] }); }).join('') + t.src(108, 279, W - 24, 4, D.k('RUN') + ' ' + LN[3][1], { on: 2, now: ['2@run', '3@pip', '6@run'], wait: '@run' }), y = G.y('slow', 'libs');
    s += G.frame({ now: [] }) + G.lays('slow', ['base', 'dir', 'files']) + k.hole(G.IX, y, G.IW, 150, [], { on: 0, off: '5@layer' }) + G.lay(0, 'slow', 'libs', { on: 5, now: ['5@layer', '6@work'], wait: '@layer' }, '', { r: '83 MB' });
    // the list, and the store of Python
    s += t.ide(96, 384, 340, 262, 'requirements.txt', { on: 1, now: ['1@file', '4@list'], wait: '@file' }) + ['pillow==13.0.0', 'reportlab==5.2.0', 'stripe==17.2.0'].map(function (q, i) { return t.src(108, 462 + i * 42, 316, i + 1, q, { on: 1, now: ['1@names'], wait: '@names' }); }).join('');
    s += k.hole(460, 384, 372, 262, ['Where do they', 'come from?'], { on: 1, off: '3@pip', wait: '@names' }, 'font-size:25px;font-weight:650');
    s += k.card19(460, 384, 372, 262, k.known('python', 498, 420, 40) + text(528, 429, 'PyPI', B) + text(808, 429, 'libraries for Python', { a: 'end', c: 'k' }), { on: 3, off: 6, now: ['3@libraries', '4@downloads'], wait: '@pip' });
    ['pillow', 'reportlab', 'stripe'].forEach(function (q, i) { var Y = 454 + i * 62, one = function (o) { return part('<rect class="sheet" x="484" y="' + Y + '" width="300" height="48" rx="10"/>' + k.known('package', 512, Y + 24, 34) + text(540, Y + 32, q, B), KP(o)); }; s += one({ on: 3, off: 6, now: [], wait: '@libraries' }) + '<g id="p8' + i + '">' + one({ on: 4, off: '5@layer', now: [], wait: 0 }) + '</g>'; });
    [['At the build', 'RUN works', 1, '@build', 0], ['At each start', 'RUN does nothing', 0, '@start', 1]].forEach(function (q, i) { var Y = 384 + i * 136; s += part(k.hl19(460, Y, 372, 126, 14) + '<rect class="sheet" x="460" y="' + Y + '" width="372" height="126" rx="14"/>' + k.watchD(520, Y + 70, 36, q[2] ? '#2C4273' : '#A9B4C6') + text(584, Y + 58, q[0], { s: 'font-size:25px;font-weight:700' }) + text(584, Y + 92, q[1], { c: 'k' }), KP({ on: 6, now: ['6' + q[3]], wait: q[3] })); });
    return { s: s, dy: 0, go: each(6, function (n, mv) { [0, 1, 2].forEach(function (i) { var T = [G.IX - 484, y - 454 - i * 11], id = 'p8' + i; if (n < 4) return k.go(id, false, [[0, [0, 0]]]); if (n === 4 && mv) { var a = L(4, '@downloads', 0) + i * 350; k.go(id, mv, [[0, [0, 0]], [a, [0, 0]], [a + 1000, T]]); } else k.go(id, false, [[0, T, n > 5 ? 0 : 1]]); }); }) };
  };

  S[9] = function () {
    var s = t.ide(96, 96, W, 262, 'Dockerfile', { on: 0, now: [] }) + [1, 2, 3, 4].map(function (i) { return t.src(108, 168 + (i - 1) * STEP, W - 24, i, D.k(LN[i - 1][0]) + ' ' + LN[i - 1][1], { on: 0, now: i === 4 ? ['5@run'] : [] }); }).join('') + t.src(108, 316, W - 24, 5, D.k('CMD') + ' ' + LN[4][1], { on: 1, now: ['1@cmd', '2@command', '5@cmd'], wait: '@cmd' });
    s += G.frame({ now: ['4@image'] }) + G.lays('slow', ['base', 'dir', 'files', 'libs']);
    s += part(k.hl19(G.IX, 160, G.IW, 62, 10) + '<rect class="own" x="' + G.IX + '" y="160" width="' + G.IW + '" height="62" rx="10" fill="#fff" stroke="#46536C" stroke-width="2" stroke-dasharray="7 6"/><text class="mono" x="' + (G.IX + G.IW / 2) + '" y="198" text-anchor="middle" style="font-size:23px;font-weight:650">python app.py</text>', KP({ on: 2, now: ['2@writes'], wait: '@writes' }));
    s += k.next(96, 384, W, [['source', 'At the build, CMD starts nothing', 'It makes no layer with files', 1, '@build', '@nothing', '2@writes'], ['source', 'It is only a note for later', 'python app.py', 2, '@writes', '@python', '3@command']]);
    // the containers that start from the image
    [0, 1].forEach(function (i) { var x = 96 + i * 380, on = i ? 4 : 3, w = i ? '@each' : '@container'; s += k.nbBox('c9' + i, x, 384, 356, 262, 'nailbox', 'nailbox', { on: on, off: 5, now: [i ? '4@each' : '3@container'], wait: w }, { inner: k.nbApp(x + 78, 506, '', 'nailbox', 84) + '<g class="own"><rect x="' + (x + 136) + '" y="478" width="196" height="54" rx="9" fill="#1F2A44"/></g><text class="mono own" x="' + (x + 234) + '" y="512" text-anchor="middle" style="font-size:21px;font-weight:650;fill:#8FD6A6">python app.py</text>' + text(x + 178, 594, i ? 'Starts in the same way' : 'The shop runs', { a: 'middle', s: 'font-size:23px;font-weight:650' }) }); });
    [['RUN', 'For the build', 'It fills a layer', '@run', '@build', '#6A5BA6'], ['CMD', 'For the start', 'It starts the shop', '@cmd', '@start', '#2F6FD8']].forEach(function (q, i) { var x = 96 + i * 380; s += part(k.hl19(x, 384, 356, 262, 16) + '<rect class="sheet" x="' + x + '" y="384" width="356" height="262" rx="16"/><rect class="own" x="' + (x + 98) + '" y="418" width="160" height="70" rx="12" fill="' + q[5] + '"/><text class="mono own" x="' + (x + 178) + '" y="465" text-anchor="middle" style="font-size:34px;font-weight:700;fill:#fff">' + q[0] + '</text>', KP({ on: 5, now: ['5' + q[3]], wait: q[3] })) + part(text(x + 178, 548, q[1], { a: 'middle', s: 'font-size:29px;font-weight:700' }) + text(x + 178, 594, q[2], { a: 'middle', c: 'k' }), KP({ on: 5, wait: q[4] })); });
    return { s: s, dy: 0, go: each(5, function (n, mv) { [0, 1].forEach(function (i) { var id = 'c9' + i; k.go(id, false, [[0, [0, 0]]]); if (mv && n === 3 + i) { var a = L(n, i ? '@each' : '@container', 0), F0 = [560 - i * 380, -40]; k.go(id, mv, [[0, F0, 1, .7], [a + 150, F0, 1, .7], [a + 1100, [0, 0]]]); } }); }) };
  };
})();
