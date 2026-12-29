/* Steps 5 to 8: what a layer is, docker history, the deleted file, the layers that two images share. The stack stands at the right, at the same place in steps 5 to 7. All lines of the terminals are from redo/brief/runs/d18. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, each = k.each, D = k.tokd, X = 764, SW = 420;

  S[5] = function () {
    k.dir = 'nailbox-price';
    var s = '', W = 636, T = k.tt(96, 452, W, 194, 'Terminal', { on: 2, wait: 0 }, 28, 62), a = X + 20, w = SW - 40, src = function (i, q, o) { return t.src(108, 278 + i * 33, W - 24, i + 1, q, Object.assign({ on: 2, wait: 0 }, o)); };
    s += t.who('Nina', 146, 182, .96, { on: 0, now: ['1@nina'] }, {}, 0) + k.duoI('source', 206, 96, 526, 'price.py: OFFER = 20', 'The rule of Monday, 79 euros', { on: 1, now: ['1@offer'], wait: '@offer' }, {}, { on: 1, wait: '@monday' });
    // the Dockerfile
    s += t.ide(96, 206, W, 232, 'Dockerfile', { on: 2, now: ['2@steps', '2@dockerfile'], wait: 0 }) + src(0, D.k('FROM') + ' python:3.13-slim', { now: ['3@first'] }) + src(1, D.k('WORKDIR') + ' /app', { now: ['4@folder'] }) + src(2, D.k('COPY') + ' app.py .', { now: ['4@file', '5@files'] }) + src(3, D.k('COPY') + ' price.py .', { now: ['4@top', '5@files'] }) + src(4, D.k('CMD') + ' [' + D.s('"python"') + ', ' + D.s('"app.py"') + ']', {});
    s += T.s + T.idle('2@command', 2) + T.l(0, '$ docker build -t nailbox:latest .', { on: 2, now: ['2@docker'], wait: '@command' }) + T.l(1, '[2/4] WORKDIR /app', { on: 4, wait: '@folder' }) + T.l(2, '[3/4] COPY app.py .', { on: 4, wait: '@file' }) + T.l(3, '[4/4] COPY price.py .', { on: 4, wait: '@top' }) + T.l(4, 'naming to docker.io/library/nailbox:latest', { on: 6, now: ['6@image'], wait: '@image' });
    // the image: first only its label
    s += k.hole18(X, 214, SW, 432, [], { on: 1, off: '6@image', wait: '@behind' }) + t.txt(X + SW / 2, 420, 'What is in it?', { on: 1, off: 3, wait: '@behind' }, { a: 'middle', s: 'font-size:28px;font-weight:650' });
    s += part('<rect class="hl" x="' + (X - 7) + '" y="207" width="' + (SW + 14) + '" height="446" rx="21"/><rect class="sheet" x="' + X + '" y="214" width="' + SW + '" height="432" rx="14"/>' + k.known('image', X + 38, 244, 36) + text(X + 66, 253, 'The image', B), KP({ on: 6, now: ['6@image', '7@build'], wait: '@image' }));
    s += k.label18(0, X, 92, 'nailbox:latest', { on: 0, now: ['1@label'] }, { fs: 26, h: 48 });
    s += k.stack(a, 276, w, [
      { k: 79, t: 'price.py', r: 'OFFER = 20', o: { on: 4, now: ['4@price', '6@price'], wait: '@top' } },
      { k: 'app', t: 'app.py', r: 'The shop', o: { on: 4, now: ['4@file'], wait: '@file' } },
      { k: 'app', t: '/app', r: 'A folder', o: { on: 4, now: ['4@folder'], wait: '@folder' } },
      { k: 'base', t: 'Python', n: 2, h: 72, o: { on: 3, now: ['3@python', '6@base'], wait: '@python' } },
      { k: 'base', t: 'A small Linux', n: 2, h: 72, o: { on: 3, now: ['3@linux', '6@base'], wait: '@linux' } }], { h: 56 }).s;
    s += k.ring(a, 338, w, 56, 8, { on: 5, off: 6, wait: '@step' }) + part('<g class="own"><rect x="' + (a + w - 150) + '" y="345" width="142" height="42" rx="9" fill="#fff"/><text x="' + (a + w - 79) + '" y="374" text-anchor="middle" style="font-size:24px;font-weight:700;fill:#1F2A44">One layer</text></g>', KP({ on: 5, off: 6, now: [], wait: '@layer' }));
    // the lock, and the layer that waits
    s += part('<g class="own" transform="translate(' + (X + SW - 26) + ' 246)"><path d="M-10,-4 v-7 a10,10 0 0 1 20,0 v7" fill="none" stroke="#1F2A44" stroke-width="4"/><rect x="-16" y="-5" width="32" height="25" rx="5" fill="#1F2A44"/><circle cy="7" r="3.400" fill="#fff"/></g>', KP({ on: 7, now: [], wait: '@change' })) + t.txt(X + SW - 68, 253, 'It stays as it is', { on: 7, wait: '@change' }, { a: 'end', s: 'font-size:21px;font-weight:600' });
    s += k.layer('n5', a, 153, w, 48, 89, 'price.py', 'OFFER = 10', { on: 7, now: ['7@layer#2'], wait: '@price' });
    return { s: s, dy: 0 };
  };

  // the stack of steps 6 and 7, with the size of each layer
  S[6] = function () {
    k.dir = 'nailbox-price';
    var s = '', W = 636, T = k.tt(96, 96, W, 382, 'Terminal', 0, 38, 74), pad = function (a, b) { return a + Array(34 - a.replace(/&\w+;/g, '.').length + 1).join(' ') + b; }, a = X + 20, w = SW - 40;
    s += T.s + T.idle('1@docker') + T.typ('t6', 0, '$ docker history nailbox:latest', { on: 1, now: ['1@docker'], wait: 0 }, L(1, '@docker', 0), 46);
    [['CREATED BY', 'SIZE', 1, '@last', []], ['CMD ["python" "app.py"]', '0B', 1, '@last', ['1@last', '6@top']], ['COPY price.py .', '109B', 1, '@last', ['4@price', '5@price']], ['COPY app.py .', '869B', 1, '@last', ['4@shop']], ['WORKDIR /app', '0B', 1, '@last', ['4@folder']], ['RUN ... (Python)', '39MB', 1, '@last', ['3@python']], ["# debian.sh ... 'trixie'", '101MB', 1, '@last', ['2@bottom']]].forEach(function (q, i) { s += T.l(i + 1, i ? pad(q[0], q[1]) : '<tspan fill="#AEB6C2">' + pad(q[0], q[1]) + '</tspan>', { on: 1, now: q[4], wait: L(1, '@last', 0) - 260 }); });
    s += part('<rect class="hl" x="' + (X - 7) + '" y="89" width="' + (SW + 14) + '" height="564" rx="21"/><rect class="sheet" x="' + X + '" y="96" width="' + SW + '" height="550" rx="14"/>' + k.known('image', X + 38, 128, 36) + text(X + 66, 137, 'nailbox:latest', B), KP({ on: 0, now: ['1@image'] }));
    s += k.hole18(a, 162, w, 54, ['Start command, no layer'], { on: 6, wait: '@sets' });
    s += k.stack(a, 230, w, [
      { k: 79, t: 'price.py', r: '', o: { on: 0, now: ['4@price', '5@price', '7@file'] } }, { k: 'app', t: 'app.py', r: '', o: { on: 0, now: ['4@shop'] } }, { k: 'app', t: '/app', r: '', o: { on: 0, now: ['4@folder'] } },
      { k: 'base', t: 'Python', n: 2, h: 88, o: { on: 0, now: ['3@python'] } }, { k: 'base', t: 'A small Linux', n: 2, h: 88, o: { on: 0, now: ['2@linux'] } }], { h: 64 }).s;
    var sz = function (y, q, n, wd) { return part('<text class="own" x="' + (a + w - 20) + '" y="' + y + '" text-anchor="end" style="font-size:26px;font-weight:700;fill:#fff">' + q + '</text>', KP({ on: n, now: [], wait: wd })); };
    s += sz(271, '109 bytes', 5, '@one') + sz(341, '869 bytes', 4, '@shop') + sz(411, '0 bytes', 4, '@folder') + sz(470, '39 MB', 3, '@thirty') + sz(564, '101 MB', 2, '@one');
    // below the terminal
    s += k.duos(96, 510, W, [['find', 'The last step is at the top', 'So read it from the bottom', 1, '@last', '@top', 0, 0], ['ubuntu', 'First the small Linux', 'One hundred and one megabytes', 2, '@linux', '@megabytes', 0, 0], ['python', 'Then Python', 'Linux and Python are the base', 3, '@python', '@base', 0, 0], ['nailbox', 'Three steps of Nina', 'The folder, the shop, the price rule', 4, '@nina', '@folder', 0, 0], ['source', 'The price rule', 'Only 109 bytes', 5, '@price', '@bytes', 0, 0], ['shell', 'The top line', 'It only sets the command for the start', 6, '@top', '@sets', 0, 0], ['source', 'One small file decides the price', 'The tag does not say this', 7, '@decides', '@tag', 0, 0]]);
    return k.typed({ s: s, dy: 0 }, 7);
  };

  S[7] = function () {
    k.dir = 'nailbox-price';
    var s = '', W = 648, T = k.tt(96, 96, W, 318, 'Terminal', { on: 3, wait: 0 }, 31, 66), pad = function (a, b) { return a + Array(33 - a.length + 1).join(' ') + b; }, a = X + 20, w = SW - 40, PY = 276;
    s += T.s + T.idle('3@container', 3) + T.l(0, '$ docker run --rm nailbox:photos ls', { on: 3, now: ['3@container'], wait: '@container' }) + T.l(1, 'app.py', { on: 3, now: ['3@shop'], wait: '@gone' }) + T.l(2, 'price.py', { on: 3, now: ['3@price'], wait: '@gone' });
    s += T.l(3, '$ docker history nailbox:photos', { on: 4, now: ['4@docker'], wait: '@docker' }) + T.l(4, pad('CMD ["python" "app.py"]', '0B'), { on: 4, wait: '@shows' }) + T.l(5, pad('RUN /bin/sh -c rm photos.zip', '0B'), { on: 4, now: ['5@step'], wait: '@shows' }) + T.l(6, pad('COPY photos.zip .', '20MB'), { on: 4, now: ['4@still'], wait: '@shows' }) + T.l(7, pad('COPY price.py .', '109B'), { on: 4, wait: '@shows' });
    s += t.ide(96, 96, W, 318, 'Dockerfile.photos', { on: 0, off: 3, now: [] }); [['FROM', 'python:3.13-slim'], ['WORKDIR', '/app'], ['COPY', 'app.py .'], ['COPY', 'price.py .'], ['COPY', 'photos.zip .', '1@photos', 1, '@copied'], ['RUN', 'rm photos.zip', '2@step', 2, '@step']].forEach(function (q, i) { s += t.src(108, 172 + i * 38, W - 24, i + 1, D.k(q[0]) + ' ' + q[1], { on: q[3] || 0, off: 3, now: q[2] ? [q[2]] : [], wait: q[4] || 0 }); });
    // the stack grows by two layers
    s += part('<rect class="hl" x="' + (X - 7) + '" y="89" width="' + (SW + 14) + '" height="564" rx="21"/><rect class="sheet" x="' + X + '" y="96" width="' + SW + '" height="550" rx="14"/>' + k.known('image', X + 38, 128, 36) + text(X + 66, 137, 'nailbox:photos', B), KP({ on: 0, now: ['1@image'] }));
    s += k.stack(a, 408, w, [{ k: 79, t: 'price.py', o: { on: 0 } }, { k: 'app', t: 'app.py', o: { on: 0 } }, { k: 'app', t: '/app', o: { on: 0 } }, { k: 'base', t: 'Linux and Python', n: 4, h: 76, o: { on: 0 } }], { h: 44, gap: 5 }).s;
    s += k.layer('ph7', a, PY, w, 126, 'photo', 'photos.zip', '20 MB', { on: 1, off: '7@password', now: ['1@photos', '4@layer', '5@file', '6@file'], wait: '@twenty' }, { fs: 26 }) + k.layer('pw7', a, PY, w, 126, 'key', 'password.txt', '', { on: 7, now: ['7@password'], wait: '@password' }, { fs: 26 }) + part(k.known('key', a + w - 52, PY + 63, 60, { c: '#8E3A26' }), KP({ on: 7, now: [], wait: '@password' }));
    s += k.layer('rm7', a, 218, w, 52, 'hide', 'rm photos.zip', '0 bytes', { on: 2, now: ['2@step', '5@step'], wait: '@step' });
    s += part('<clipPath id="cv7"><rect class="own" x="' + a + '" y="270" width="' + w + '" height="136"/></clipPath><g clip-path="url(#cv7)"><g id="hd7" class="own"><rect x="' + (a + 5) + '" y="268" width="' + (w - 10) + '" height="118" rx="8" fill="#46536C" fill-opacity=".26" stroke="#46536C" stroke-width="2" stroke-dasharray="7 6"/></g></g>', KP({ on: 5, now: [], wait: '@hides' })) + t.txt(X + SW / 2, 196, 'It only hides the file', { on: 5, wait: '@hides' }, { a: 'middle', s: 'font-size:23px;font-weight:650' });
    // below the terminal: what she sees, then who gets it
    s += k.duoI('source', 96, 440, W, 'Last month: photos in an image', '20 megabytes', { on: 1, off: 2, now: ['1@month'], wait: '@month' }, {}, { on: 1, off: 2, wait: '@twenty' }) + k.duoI('nailbox', 96, 440, W, 'She did not need the photos', 'So one more step deletes them', { on: 2, off: 3, now: ['2@need'], wait: '@need' }, {}, { on: 2, off: 3, wait: '@deletes' });
    s += k.nbBox(0, 96, 440, W, 200, 'Container', 'container', { on: 3, off: 6, now: ['3@container'], wait: '@container' }) + part(k.fileD(130, 530, 'app.py') + k.fileD(296, 530, 'price.py'), KP({ on: 3, off: 6, now: ['3@sees'], wait: '@sees' })) + t.txt(706, 559, 'No photos.zip', { on: 3, off: 6, wait: '@gone' }, { a: 'end', s: 'font-size:24px;font-weight:650' });
    [0, 1].forEach(function (i) { var x = 96 + i * 326; s += k.srv(0, x, 434, 310, 212, 'Server ' + (i + 1), { on: 6, off: 7, now: ['6@server'], wait: '@goes' }) + '<g id="fs' + i + '">' + part(k.layerD(x + 60, 496, 190, 20, 'hide') + k.layerD(x + 60, 519, 190, 52, 'photo', 'photos.zip', '', { fs: 21 }) + k.layerD(x + 60, 574, 190, 14, 79) + k.layerD(x + 60, 591, 190, 26, 'base', '', '', { n: 4 }), KP({ on: 6, off: 7, now: [], wait: '@goes' })) + '</g>'; });
    s += k.duoI('disk', 96, 440, W, 'Photos: only space', '20 megabytes more for each server', { on: 7, now: ['7@space'], wait: '@photos' }, {}, { on: 7, wait: '@space' }) + k.duoI('key', 96, 550, W, 'A password: a real danger', 'Each person with the image can take it', { on: 7, now: ['7@danger'], wait: '@password' }, {}, { on: 7, wait: '@danger' });
    return { s: s, dy: 0, go: each(7, function (n, mv) { k.fly('hd7', false, [[0, [0, 0], 1]]); k.go('fs0', false, [[0, [0, 0], 1]]); k.go('fs1', false, [[0, [0, 0], 1]]); if (!mv) return;
      if (n === 5) { var u = L(5, '@hides', 0); k.fly('hd7', mv, [[0, [0, -122], 1], [u, [0, -122], 1], [u + 800, [0, 0], 1]]); }
      if (n === 6) [0, 1].forEach(function (i) { var v = L(6, '@goes', 0) + 200, F = [600 - i * 326, -190]; k.go('fs' + i, mv, [[0, F, 0], [v + i * 200, F, 0], [v + 60 + i * 200, F, 1], [v + 1000 + i * 200, [0, 0], 1]]); }); }) };
  };

  S[8] = function () {
    var s = '', w = 340, A = 96, C = 500, M = 298, Y = 150, h = 58, g = 6, y1 = Y + h + g, RX = 880, low = function (o, o1) { return k.layerD(0, y1, w, h, 'app', 'app.py', '', { fs: 24 }) + k.layerD(0, y1 + h + g, w, h, 'app', '/app', '', { fs: 24 }) + k.layerD(0, y1 + 2 * (h + g), w, 150, 'base', 'Linux and Python', '', { n: 4, fs: 24 }); };
    [[A, '1@monday'], [C, '1@thursday']].forEach(function (q) { s += part('<g class="own"><rect x="' + q[0] + '" y="' + Y + '" width="' + w + '" height="' + (y1 + 2 * (h + g) + 150 - Y) + '" rx="12" fill="#F6F8FC" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/></g>' + text(q[0] + w / 2, 325, '?', { a: 'middle', s: 'font-size:44px;font-weight:700;fill:#8EA3C6' }), KP({ on: 0, off: q[1], now: [] })); });
    s += t.txt(A + w / 2, 128, 'Monday', { on: 1, wait: '@monday' }, { a: 'middle', s: 'font-size:26px;font-weight:650' }) + t.txt(C + w / 2, 128, 'Thursday', { on: 1, wait: '@thursday' }, { a: 'middle', s: 'font-size:26px;font-weight:650' });
    [[A, 79, 'OFFER = 20', '@monday', 'l8a'], [C, 89, 'OFFER = 10', '@thursday', 'l8b']].forEach(function (q) {
      s += part('<g id="' + q[4] + '"><g transform="translate(' + q[0] + ' 0)"><rect class="hl" x="-7" y="' + (y1 - 7) + '" width="' + (w + 14) + '" height="' + (2 * (h + g) + 164) + '" rx="15"/>' + low() + '</g></g>', KP({ on: 1, now: ['2@base', '3@same'], wait: q[3] }));
      s += k.layer(0, q[0], Y, w, h, q[1], 'price.py', q[2], { on: 1, now: ['3@only', '1' + q[3]], wait: q[3] }); });
    // the count
    s += t.txt(A + w / 2, 536, '4 + 3 = 7 layers', { on: 2, off: 3, wait: '@four' }, { a: 'middle', s: 'font-size:25px;font-weight:650' }) + t.txt(C + w / 2, 536, '4 + 3 = 7 layers', { on: 2, off: 3, wait: '@four' }, { a: 'middle', s: 'font-size:25px;font-weight:650' });
    s += t.txt(M + w / 2, 536, 'Six layers, only one time', { on: 4, off: 6, wait: '@one' }, { a: 'middle', s: 'font-size:25px;font-weight:650' });
    s += k.duos(872, 150, 312, [['image', 'Seven layers', 'In each image', 2, '@seven', '@seven', 0, 0], ['image', 'Six are the same', 'One is different', 3, '@same', '@different', 0, 0], ['disk', 'Docker keeps it', 'Only one time', 4, '@docker', '@one', 0, 0]], 5) + k.duos(872, 262, 312, [['ubuntu', 'Four layers', 'From the base', 2, '@four', '@base', 0, 0], ['source', 'The price rule', 'The different one', 3, '@price', '@different', 0, 0], ['image', 'Two images use it', 'Monday, Thursday', 4, '@two', '@two', 0, 0]], 5) + k.duos(872, 374, 312, [['nailbox', 'Three layers', 'From Nina', 2, '@three', '@nina', 0, 0]], 3);
    // a server that has six of them
    s += k.srv(0, RX, 96, 304, 416, 'A server', { on: 5, now: ['5@server'], wait: '@when' }) + part('<g transform="translate(' + (RX + 32) + ' 0)">' + k.layerD(0, 244, 240, 40, 'app', 'app.py') + k.layerD(0, 290, 240, 40, 'app', '/app') + k.layerD(0, 336, 240, 140, 'base', 'Linux, Python', '', { n: 4 }) + '</g>', KP({ on: 5, now: [], wait: '@when' })) + k.hole18(RX + 32, 176, 240, 60, ['Missing'], { on: 5, off: '5@missing', wait: '@when' });
    s += '<g id="tr8">' + k.layer(0, RX + 32, 176, 240, 60, 89, 'price.py', '', { on: 5, now: ['7@new'], wait: '@missing' }) + '</g>';
    // the two sizes
    s += part('<rect class="hl" x="89" y="545" width="1102" height="50" rx="13"/><rect class="own" x="96" y="552" width="1088" height="36" rx="8" fill="#66789A"/><text class="own" x="116" y="578" style="font-size:23px;font-weight:650;fill:#fff">Full image, compressed</text><text class="own" x="1164" y="578" text-anchor="end" style="font-size:25px;font-weight:700;fill:#fff">44.6 MB</text>', KP({ on: 6, now: ['6@full'], wait: '@full' }));
    s += part('<rect class="own" x="96" y="606" width="4" height="36" rx="1.500" fill="' + k.IMG[89] + '"/>' + text(116, 632, 'The layer with the new price rule', { s: 'font-size:23px;font-weight:650' }) + text(506, 632, '219 bytes', { s: 'font-size:25px;font-weight:700;fill:' + k.IMG[89] }), KP({ on: 7, now: [], wait: '@new' }));
    return { s: s, dy: 0, go: each(7, function (n, mv) {
      var a = [M - A, 0], b = [M - C, 0]; if (n < 3) { k.go('l8a', false, [[0, [0, 0]]]); k.go('l8b', false, [[0, [0, 0]]]); } else if (n === 3 && mv) { var u = L(3, '@same', 0); k.go('l8a', mv, [[0, [0, 0]], [u, [0, 0]], [u + 1100, a]]); k.go('l8b', mv, [[0, [0, 0]], [u, [0, 0]], [u + 1100, b]]); } else { k.go('l8a', false, [[0, a]]); k.go('l8b', false, [[0, b]]); }
      k.go('tr8', false, [[0, [0, 0]]]); if (n === 5 && mv) { var v = L(5, '@missing', 0), F = [C - RX + 30, Y - 176]; k.go('tr8', mv, [[0, F], [v, F], [v + 1100, [0, 0]]]); } }) };
  };
})();
