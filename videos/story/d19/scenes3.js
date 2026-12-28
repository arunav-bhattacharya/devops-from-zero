/* Steps 10 to 13: the dot of the build context, the first build, the build cache, and one word that costs all libraries. The lines of the terminals are from redo/brief/runs/d19/film2.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, each = k.each, G = k.L19, W = 736, D = k.tokd, PIP = 'RUN pip install -r requirements.txt', BLD = '$ docker build -t nailbox:1.0 .';
  var big = function (x, y, s, o, z, f) { return t.txt(x, y, s, o, Object.assign({ a: 'middle', s: 'font-size:' + (z || 26) + 'px;font-weight:700' }, f)); };

  S[10] = function () {
    k.dir = 'nailbox';
    var T = k.tt(96, 96, 1088, 116, 'Terminal', 0, 31, 68), s = T.s + T.idle('1@command') + T.typ('t10', 0, BLD, { on: 1, now: ['1@docker'], wait: 0 }, L(1, '@command', 0), 44), X = 220, Y = 260;
    s += k.anatomy(X, Y, [['docker build', 'The command', { on: 1, now: ['1@docker'], wait: L(1, '@command', 0) + 1500 }, '#46536C'], ['-t nailbox:1.0', 'Name and version', { on: 2, now: ['2@option'], wait: '@option' }, '#2F6FD8', { on: 2, wait: '@name' }], ['.', '', { on: 3, now: ['3@dot', '4@dot'], wait: '@dot' }, '#7A4FA8']], { z: 32, gap: 24 }).s;
    s += t.txt(904, Y + 9, 'Small, but necessary', { on: 3, off: '4@dot', wait: '@necessary' }, { s: 'font-size:26px;font-weight:650' });
    // the folder and its frame
    s += part('<rect class="hl" x="89" y="391" width="750" height="262" rx="22"/><rect class="own" x="96" y="398" width="736" height="248" rx="16" fill="#F4EFFB" stroke="#7A4FA8" stroke-width="3.500"/>' + text(120, 432, 'Build context', { s: 'font-size:25px;font-weight:700;fill:#5B3787' }), KP({ on: 4, now: ['4@context', '4@folder'], wait: '@build' })) + t.ar('M861,291 V372 H464 V384', [464, 396], { on: 4, now: [], wait: '@names' }, '#7A4FA8', { a: 90 });
    s += k.folder(116, 446, 516, 186, 'nailbox', { on: 0, now: ['4@folder'] });
    [['app.py', 134, 502], ['page.html', 292, 502], ['Dockerfile', 134, 566], ['requirements.txt', 340, 566]].forEach(function (q, i) { s += k.file(q[1], q[2], q[0], { on: 0, now: ['4@files'] }, { icon: i ? 'source' : 'python' }).s; });
    s += k.folder(888, 446, 296, 186, 'Photos', { on: 5, now: ['5@file'], wait: '@file' }) + k.file(932, 520, 'logo.png', { on: 5, now: ['5@file'], wait: '@file' }).s;
    s += part(k.hl19(660, 514, 130, 64, 12) + '<rect class="own" x="660" y="514" width="130" height="64" rx="12" fill="#3F6BA8"/><text class="mono own" x="725" y="555" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#fff">COPY</text>', KP({ on: 4, now: ['5@copy'], wait: '@take' })) + t.ar('M790,546 H814', [826, 546], { on: 5, now: [], wait: '@copy' }, '#B4553F') + part(k.xmark(860, 546), KP({ on: 5, now: [], wait: '@cannot' }));
    return k.typed({ s: s, dy: 0 }, 5);
  };

  S[11] = function () {
    k.dir = 'nailbox';
    var T = k.tt(96, 96, W, 270, 'Terminal', 0, 34, 72), C = k.run19(16.2), s = T.s, x = 96, i;
    s += T.l(0, BLD, { on: 0, off: 3, now: ['1@docker'] });
    [['1/4', 'FROM docker.io/library/python:3.13-slim', '0.0s'], ['2/4', 'WORKDIR /app', '0.0s'], ['3/4', 'COPY . .', '0.8s'], ['4/4', PIP, '10.8s']].forEach(function (q, i) { s += T.l(i + 2, k.bl(0, q[0], q[1], q[2]), { on: 1, off: 3, now: ['1@steps'], wait: L(1, '@steps', 0) + [0, 250, 500, 1000][i] }); });
    s += T.l(1, '[+] Building 16.2s', { on: 2, off: 3, now: ['2@twenty'], wait: '@twenty' });
    s += T.l(0, '$ docker run -d --name nailbox \\', { on: 3, now: ['3@container'], wait: '@starts' }) + T.l(1, '    -p 8000:8000 nailbox:1.0', { on: 3, now: ['3@container'], wait: '@starts' }) + T.l(2, '1825ebe47185...', { on: 3, wait: '@container' }) + T.l(3, '$ curl localhost:8000', { on: 3, now: ['3@asks'], wait: '@asks' }) + T.l(4, '&lt;h1&gt;Tools for yuor home&lt;/h1&gt;', { on: 4, off: '4@wrong', now: ['4@answers'], wait: '@answers' }) + T.l(4, '&lt;h1&gt;Tools for ' + k.rd('yuor') + ' home&lt;/h1&gt;', { on: 4, now: ['4@wrong', '5@word'], wait: '@wrong' }, 1);
    s += k.clock19('c11', 96, 390, 356, 256, 'First build', C, { on: 1, off: 3, now: ['2@twenty'], wait: '@docker' }, { fs: 50, z: 56 }) + k.card19(476, 390, 356, 256, k.known('image', 654, 488, 110) + text(654, 592, 'The image is ready', { a: 'middle', s: 'font-size:25px;font-weight:700' }), { on: 2, off: 3, now: ['2@image'], wait: '@image' });
    // the stack grows with the lines
    s += G.frame({ off: '2@image' }) + G.frame({ on: 2, wait: '@image' }, 'nailbox:1.0');
    ['base', 'dir', 'files', 'libs'].forEach(function (q, i) { s += G.lay(0, 'slow', q, { on: 1, now: ['1@bottom'], wait: L(1, '@steps', 0) + [0, 250, 500, 1000][i] }); });
    // the container and the page
    s += k.nbBox(0, 96, 390, 280, 256, 'nailbox', 'nailbox', { on: 3, now: ['3@container', '4@shop'], wait: '@container' }, { inner: k.nbApp(236, 516, 'The shop runs', 'nailbox', 92) });
    s += t.win(400, 390, 432, 256, 'localhost:8000', 'browser', { on: 3, now: ['4@answers'], wait: '@asks' }) + k.hole(424, 460, 384, 160, ['The start page'], { on: 3, off: '4@answers', wait: '@asks' });
    s += big(616, 526, 'Tools for', { on: 4, wait: '@answers' }, 42) + big(616, 582, 'yuor home', { on: 4, off: '4@wrong', wait: '@answers' }, 42) + t.txt(616, 582, '<tspan fill="#B4553F">yuor</tspan> home', { on: 4, wait: '@wrong' }, { a: 'middle', s: 'font-size:42px;font-weight:700' });
    s += part('<path d="M509,598 h92" stroke="#B4553F" stroke-width="5" stroke-linecap="round"/>', KP({ on: 4, now: [], wait: '@two' })) + big(616, 626, 'yuor: must be your', { on: 5, wait: '@correct' }, 23);
    return { s: s, dy: 0, go: each(5, function (n, mv) { k.rollTo('c11', C.length, mv && n < 3, n > 1 ? C.length - 1 : 0, n === 1 ? (mv ? k.keys19(C, L(1, '@docker', 0) + 100, 2600) : [[0, C.length - 1]]) : null); }) };
  };

  S[12] = function () {
    k.dir = 'nailbox';
    var s = '', CX = 96, CY = 96, ks = ['base', 'dir', 'files', 'libs'], P = [[116, 160], [346, 160], [116, 246], [346, 246]], nm = { base: 'Base', dir: '/app', files: 'Shop files', libs: 'Libraries' }, C = ['0.0 s', '0.1 s', '0.2 s', '0.3 s'];
    s += k.cache19(96, 96, W, 246, { on: 1, now: ['2@store', '5@stored'], wait: '@kept' }, { name: 0, boards: [218, 306] }) + t.txt(154, 130, 'Build cache', { on: 2, wait: '@build' }, B);
    ks.forEach(function (q, i) { var x = [120, 296, 456, 646][i], w = [160, 144, 174, 162][i]; s += '<g id="p12' + i + '">' + part(k.hl19(x, 244 - 74 + 0, w, 48, 8) + k.layerD(x, 170, w, 48, G.G[q][2], '', '', { c: G.G[q][2] }) + '<text class="own" x="' + (x + w / 2) + '" y="202" text-anchor="middle" style="font-size:22px;font-weight:650;fill:#fff">' + nm[q] + '</text>', KP({ on: 1, now: ['5@stored'], wait: '@kept' })) + '</g>'; });
    s += t.txt(464, 286, 'The result of each step', { on: 1, off: '6@less', wait: '@result' }, { a: 'middle', s: 'font-size:24px;font-weight:650' });
    // how Docker compares
    s += t.who('cu3', 164, 480, 1.35, { on: 0, off: '3@each', now: ['1@she'] }, {}, 0) + k.duo(260, 420, 572, 'One more build', 'Nothing is changed', { on: 0, off: '3@each', now: ['1@builds'] }, '#8DA3C4', {}, { on: 1, off: '3@each', wait: '@change' });
    s += k.card19(96, 366, W, 100, text(464, 426, 'Is something new here?', { a: 'middle', s: 'font-size:32px;font-weight:700' }), { on: 3, off: 5, now: ['3@asks'], wait: '@asks' });
    [['COPY', 'The content of the files', '@copy', '@content', '#3F6BA8', 96], ['RUN', 'The text of the line', '@run', '@text', '#6A5BA6', 476]].forEach(function (q) { s += part(k.hl19(q[5], 486, 356, 160, 14) + '<rect class="sheet" x="' + q[5] + '" y="486" width="356" height="160" rx="14"/><rect class="own" x="' + (q[5] + 113) + '" y="508" width="130" height="52" rx="10" fill="' + q[4] + '"/><text class="mono own" x="' + (q[5] + 178) + '" y="543" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#fff">' + q[0] + '</text>', KP({ on: 4, off: 5, now: ['4' + q[2]], wait: q[2] })) + part(text(q[5] + 178, 608, q[1], { a: 'middle', s: 'font-size:26px;font-weight:650' }), KP({ on: 4, off: 5, wait: q[3] })); });
    // the build with no change
    var T = k.tt(96, 366, W, 280, 'Terminal', { on: 5, off: 7, wait: 0 }, 36, 74); s += T.s + T.l(0, BLD, { on: 5, off: 7, wait: 0 }) + T.l(1, '[+] Building 0.3s', { on: 6, off: 7, now: ['6@second'], wait: '@less' });
    [['2/4', 'WORKDIR /app'], ['3/4', 'COPY . .'], ['4/4', PIP]].forEach(function (q, i) { s += T.l(i + 2, k.bl(1, q[0], q[1], '0.0s'), { on: 5, off: 7, now: ['5@cached'], wait: L(5, '@output', 0) + i * 180 }); });
    s += part(k.hl19(354, 236, 220, 60, 12) + '<rect class="own" x="354" y="236" width="220" height="60" rx="12" fill="#fff" stroke="#3F8F5F" stroke-width="2"/>' + text(464, 276, '0.3 seconds', { a: 'middle', s: 'font-size:28px;font-weight:700;fill:#1F5B3E' }), KP({ on: 6, off: 7, now: ['6@second'], wait: '@less' }));
    // sentence 7 is a rule and not this build, so the terminal goes away
    s += k.duo(96, 376, W, 'One step is new', 'Docker does this step again', { on: 7, now: ['7@one'], wait: 0 }, '#B4553F', {}, { on: 7, wait: '@again' }) + k.duo(96, 500, W, 'All steps after it', 'Docker does them again too', { on: 7, now: ['7@after'], wait: '@all' }, '#B4553F') + t.txt(464, 286, 'The result of each step', { on: 7, wait: 0 }, { a: 'middle', s: 'font-size:24px;font-weight:650' });
    // the stack
    s += G.frame({ now: [] }, 'nailbox:1.0');
    s += ['base', 'dir'].map(function (q) { return G.chain('slow', q, [['', 0, 0, []], ['cached', 5, '@nothing', ['5@nothing']]]); }).join('') + G.chain('slow', 'files', [['', 0, 0], ['cached', 5, '@nothing', ['5@nothing']], ['bad', 7, '@one', ['7@step'], { r: 'New' }]]) + G.chain('slow', 'libs', [['', 0, 0], ['cached', 5, '@nothing', ['5@nothing']], ['bad', 7, '@all', ['7@all']]]);
    s += '<g id="q12">' + part('<g class="own"><rect x="' + (G.IX + G.IW - 98) + '" y="' + (G.y('slow', 'base') + 6) + '" width="92" height="36" rx="18" fill="#fff" stroke="#2F6FD8" stroke-width="2.600"/></g><text class="own" x="' + (G.IX + G.IW - 52) + '" y="' + (G.y('slow', 'base') + 31) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#1D3F7C">New?</text>', KP({ on: 3, off: 5, now: [], wait: '@bottom' })) + '</g>';
    var Y0 = G.y('slow', 'base'), QY = [0, G.y('slow', 'dir') - Y0, G.y('slow', 'files') + 14 - Y0, G.y('slow', 'libs') + 1 - Y0];
    return { s: s, dy: 0, go: each(7, function (n, mv) {
      ks.forEach(function (q, i) { var x = [120, 296, 456, 646][i], F0 = [G.IX - x, G.y('slow', q) - 170]; if (n === 1 && mv) { var a = L(1, '@kept', 0) + i * 260; k.go('p12' + i, mv, [[0, F0, 0], [a, F0, 0], [a + 60, F0, 1], [a + 1000, [0, 0], 1]]); } else k.go('p12' + i, false, [[0, [0, 0], n ? 1 : 0]]); });
      if (n === 3 && mv) { var b = L(3, '@bottom', 0) + 300; k.go('q12', mv, [[0, [0, 0]], [b, [0, 0]], [b + 350, [0, QY[1]]], [b + 800, [0, QY[1]]], [b + 1150, [0, QY[2]]], [b + 1600, [0, QY[2]]], [b + 1950, [0, QY[3]]]]); } else k.go('q12', false, [[0, [0, n === 4 || n === 3 ? QY[3] : 0]]]); }) };
  };

  S[13] = function () {
    k.dir = 'nailbox';
    var T = k.tt(96, 96, W, 270, 'Terminal', 0, 34, 72), C = k.run19(13.8), s = T.s + T.idle('1@builds'), ed = function (w) { return D.k('&lt;h1&gt;') + 'Tools for ' + w + ' home' + D.k('&lt;/h1&gt;'); };
    s += T.l(0, BLD, { on: 1, now: ['1@builds'], wait: '@builds' }) + T.l(2, k.bl(1, '2/4', 'WORKDIR /app', '0.0s'), { on: 2, now: ['2@not'], wait: '@folder' }) + T.l(3, k.bl(0, '3/4', 'COPY . .', '0.3s'), { on: 3, now: ['3@step'], wait: '@new' }, 1) + T.l(4, k.bl(0, '4/4', PIP, '12.1s'), { on: 4, now: ['4@install', '5@install'], wait: '@install' }, 1) + T.l(1, '[+] Building 13.8s', { on: 4, now: ['4@seconds'], wait: '@seconds' });
    s += t.ide(96, 390, 496, 132, 'page.html', { on: 0, now: ['1@file', '3@one'] }) + t.src(108, 478, 472, 1, ed(k.rd('yuor')), { on: 0, off: '1@corrects', now: [] }) + t.src(108, 478, 472, 1, ed(k.gd('your')), { on: 1, now: ['1@word', '3@one'], wait: '@corrects' });
    s += k.next(96, 548, 496, [['find', 'Base and folder', 'Not new', 2, '@base', '@not', 3], ['source', 'COPY takes all her files', 'One of them is new', 3, '@copy', '@one', 4], ['package', 'pip gets all three again', 'More than ten seconds', 4, '@pip', '@more', 5], ['source', 'The list is the same', 'But a step below it is new', 5, '@list', '@below', 6], ['image', 'The page lies below', 'As the shirts below the jacket', 6, '@page', '@shirts', 0]]);
    s += k.clock19('c13', 616, 390, 216, 256, 'This build', C, { on: 1, now: ['4@seconds'], wait: '@builds' }, { fs: 44, z: 50, c: '#8E3A26' });
    s += G.frame({ now: [] }, 'nailbox:1.0') + G.chain('slow', 'base', [['', 0, 0], ['cached', 2, '@base', ['2@base']]]) + G.chain('slow', 'dir', [['', 0, 0], ['cached', 2, '@folder', ['2@folder']]]) + G.chain('slow', 'files', [['', 0, 0], ['bad', 3, '@new', ['3@step', '5@step', '6@page'], { r: 'New' }]]) + G.chain('slow', 'libs', [['', 0, 0], ['bad', 4, '@install', ['4@libraries', '5@install', '6@libraries']]]);
    return { s: s, dy: 0, go: each(6, function (n, mv) { var e = C.length - 1, m = 1; if (n < 3) k.rollTo('c13', e + 1, false, 0); else if (n === 3) k.rollTo('c13', e + 1, mv, 0, mv ? [[L(3, '@new', 0), m]] : [[0, m]]); else if (n === 4) k.rollTo('c13', e + 1, mv, m, mv ? C.map(function (_, i) { return [L(4, '@install', 0) + (i - 1) * 330, i]; }).slice(2) : [[0, e]]); else k.rollTo('c13', e + 1, false, e); }) };
  };
})();
