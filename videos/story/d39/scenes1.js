/* Steps 2, 5, 6 and 7: Sam looks again, the first version of the file, its four parts, spec and status. The lines of the terminals are from the real run (redo/brief/runs/d39/film.log). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, D = k.tokd, RED = '#C07F6E', OKC = '#7FA487', GR9 = '#8DA3C4';
  k.RED = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; }; k.GRN = function (q) { return '<tspan fill="#8FE0AE">' + q + '</tspan>'; };
  // the file reader.yaml, line by line. o(i) gives the options of line i + 1; name = the name of the setting, image = the name of the field
  k.FILE = function (name, image) { var y = function (a, b) { return D.k(a) + ':' + (b ? ' ' + b : ''); }; return [y('apiVersion', D.s('v1')), y('kind', D.s('Pod')), y('metadata'), '  ' + y('name', D.s('reader')), '  ' + y('labels'), '    ' + y('app', D.s('reader')), y('spec'), '  ' + y('containers'), '    - ' + y('name', D.s('reader')), '      ' + y(image || 'image', D.s('reader:1.0')), '      ' + y('env'), '        - ' + y('name', D.s(name || 'LIBRARY_HOTS')), '          ' + y('value', D.s('library.bookshop.example'))]; };

  S[2] = function () {
    k.dir = 'bookshop-reader';
    var s = '', X = 430, W = 754, tx = X + 24, Y2 = 296, line = function (y, q, o, bad) { return t.cmd(X + 12, y, W - 24, q, Object.assign({ now: [] }, o), bad); };
    s += t.who('Sam', 240, 372, 2.2, { on: 0, now: ['1@sam'] });
    s += k.duoI('bookshop', 96, 498, 310, 'The reader', 'A new, small app', { on: 1, now: ['1@reader', '2@first'], wait: '@app' }) + part(k.known('phone', 118, 136, 40) + text(146, 144, 'Felix has the link', { s: 'font-size:22px;font-weight:600' }), KP({ on: 2, wait: '@felix' }));
    s += t.term(X, 112, W, 168, 'Eight minutes ago', { on: 1, now: ['3@looked'], wait: '@eight' }) + line(188, '$ kubectl apply -f reader.yaml', { on: 1, off: 3, now: ['1@started'], wait: '@started' }) + line(222, 'pod/reader created', { on: 1, off: 3, wait: '@started+300' }) + line(188, '$ kubectl get pods', { on: 3, wait: '@looked' }) + line(222, 'NAME     READY   STATUS    RESTARTS   AGE', { on: 3, wait: '@looked+200' }) + line(256, 'reader   1/1     ' + k.GRN('Running') + '   0          4s', { on: 3, now: ['3@running'], wait: '@state' });
    s += k.duo(X, 330, 366, 'Only a first test', 'One small app, one Pod', { on: 2, off: 4, now: ['2@first'], wait: '@first' }, '#8DA3C4') + k.duo(X + 388, 330, 366, 'Some customers', 'They have the link', { on: 2, off: 4, now: ['2@customers'], wait: '@customers' }, '#8DA3C4', 0, { on: 2, off: 4, wait: '@link' });
    s += t.term(X, Y2, W, 168, 'Now', { on: 4, now: ['4@asks'], wait: '@now' }) + line(Y2 + 76, '$ kubectl get pods', { on: 4, now: ['4@kubectl'], wait: '@asks' }) + line(Y2 + 110, 'NAME     READY   STATUS             RESTARTS       AGE', { on: 5, wait: 0 }) + line(Y2 + 144, 'reader   0/1     ' + k.RED('CrashLoopBackOff') + '   6 (101s ago)   8m1s', { on: 5, now: ['5@one'], wait: 0 });
    var col = function (c, n, o) { return k.ring(tx + c * 12 - 3, Y2 + 96, n * 12 + 6, 64, 6, o); };
    s += col(9, 5, { on: 5, off: 6, wait: '@ready' }) + col(36, 12, { on: 6, off: 7, wait: '@restarts' }) + col(17, 16, { on: 7, off: 8, wait: '@state' });
    s += k.duo(X, 498, 236, 'READY', 'Zero of one', { on: 5, now: ['5@ready'], wait: '@ready' }, RED, 0, { on: 5, wait: '@zero' }) + k.duo(X + 259, 498, 236, 'RESTARTS', 'Six new starts', { on: 6, now: ['6@restarts'], wait: '@restarts' }, RED, 0, { on: 6, wait: '@six' }) + k.duo(X + 518, 498, 236, 'STATUS', 'A strange word', { on: 7, now: ['7@state'], wait: '@state' }, RED, 0, { on: 7, wait: '@strange' });
    s += t.tag('From the first line of its file', X + W / 2, 624, { on: 8, now: ['8@first'], wait: '@first' });
    return { s: s, dy: 0 };
  };

  S[5] = function () {
    k.dir = 'bookshop-reader';
    var s = '', X = 96, W = 536, y = function (i) { return 188 + i * 34; }, RX = 660, RW = 524, C2 = 384, C3 = 500, cm = function (i, q, o) { return t.cmd(X + 12, y(i), W - 24, q, o); };
    s += t.who('Sam', X + W / 2, 330, 2.1, { on: 0, off: '2@kubectl', now: ['1@sam'] }) + k.duo(X, 412, W, 'Sam describes his Pod', 'In a file', { on: 1, off: '2@kubectl', now: ['1@describes'], wait: '@describes' }, GR9, 0, { on: 1, off: '2@kubectl', wait: '@file' }) + t.term(X, 112, W, 238, 'Terminal of Sam', { on: 2, now: ['2@kubectl'], wait: '@kubectl' });
    s += cm(0, '$ kubectl run reader \\', { on: 3, now: ['3@run'], wait: '@command' }) + cm(1, '    --image=reader:1.0 \\', { on: 3, now: ['3@image', '5@image'], wait: '@image' }) + cm(2, '    --labels=app=reader \\', { on: 4, now: ['4@label'], wait: '@sign' }) + cm(3, '    --dry-run=client -o yaml \\', { on: 6, now: ['6@dry'], wait: '@words' }) + cm(4, '    &gt; reader.yaml', { on: 7, now: ['7@last'], wait: '@last' });
    s += t.ide(RX, 112, RW, 524, 'reader.yaml', { on: 1, now: ['1@file', '7@file', '8@file'], wait: '@file' });
    [D.k('apiVersion') + ': v1', D.k('kind') + ': Pod', D.k('metadata') + ':', '  ' + D.k('labels') + ':', '    ' + D.k('app') + ': reader', '  ' + D.k('name') + ': reader', D.k('spec') + ':', '  ' + D.k('containers') + ':', '  - ' + D.k('image') + ': reader:1.0', '    ' + D.k('name') + ': reader', '    ' + D.k('resources') + ': {}', '  ' + D.k('dnsPolicy') + ': ClusterFirst', '  ' + D.k('restartPolicy') + ': Always', D.k('status') + ': {}'].forEach(function (q, i) { s += t.src(RX + 12, 184 + i * 33, RW - 24, i + 1, q, { on: 7, now: [], wait: L(7, '@into', 0) + i * 90 }); });
    s += t.tag('Manifest', RX + RW / 2, 330, { on: 1, off: '7@puts', now: ['1@manifest'], wait: '@manifest' }) + t.txt(RX + RW / 2, 380, 'A file that describes a thing', { on: 1, off: '7@puts', wait: '@manifest' }, { a: 'middle', s: 'fill:#C9D3E6' });
    s += k.duoI('shell', X, C2, W, 'kubectl', 'Writes the first version for him', { on: 2, off: 5, now: ['2@kubectl'], wait: '@kubectl' }, {}, { on: 2, off: 5, wait: '@writes' });
    s += k.duoI('image', X, C2, W, 'reader:1.0', 'Made with Docker, ready to use', { on: 5, now: ['5@image'], wait: '@image' }, {}, { on: 5, wait: '@docker' });
    s += k.duoI('source', X, C3, W, 'Dry run', 'Make no Pod, show only its text', { on: 6, off: 8, now: ['6@dry'], wait: '@dry' }, {}, { on: 6, off: 8, wait: '@show' });
    s += k.duoI('cluster', X, C3, W, 'Pods in the cluster: 0', 'Sam has only a file', { on: 8, now: ['8@no'], wait: 0 }, {}, { on: 8, wait: '@file' });
    return { s: s, dy: 0 };
  };

  S[6] = function () {
    var s = '', X = 96, W = 560, P = 44, y = function (i) { return 196 + i * P; }, RX = 704, RW = 480, F = k.FILE().slice(0, 10), part4 = [[0, 1, 'apiVersion', 'The version of the rules', 2, '@apiversion', '@version'], [1, 1, 'kind', 'What is this thing? A Pod', 3, '@kind', '@what'], [2, 4, 'metadata', 'Its name, and signs on it', 4, '@metadata', '@name'], [6, 4, 'spec', 'What must run', 5, '@spec', '@what']];
    s += t.ide(X, 112, W, 524, 'reader.yaml', { on: 0, now: ['1@manifest'] });
    F.forEach(function (q, i) { var n = i < 1 ? 2 : i < 2 ? 3 : i < 6 ? 4 : 5; s += t.src(X + 12, y(i), W - 24, i + 1, q, { on: 0, now: i === 8 ? ['6@name'] : i === 9 ? ['6@image'] : i === 7 ? ['6@one'] : [] }); });
    part4.forEach(function (q, i) { var cy = 112 + i * 143, o = { on: q[4], now: [q[4] + q[5]], wait: q[5] }, h = q[1] * P - 14, ry = y(q[0]) - 15;
      s += k.ring(X + 66, ry, W - 90, h, 6, { on: q[4], wait: q[5] }) + k.num(X + W - 44, ry + 15, i + 1, { on: q[4], wait: q[5] });
      s += part('<rect x="' + RX + '" y="' + cy + '" width="' + RW + '" height="94" rx="10" fill="#fff" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + text(RX + RW / 2, cy + 56, i + 1, { a: 'middle', c: 'k' }), KP({ on: 1, off: q[4] + q[5], now: [], wait: L(1, '@four', 0) + i * 140 }));
      s += k.duo(RX + 44, cy, RW - 44, q[2], q[3], o, NAVY, 0, { on: q[4], wait: q[6] }) + k.num(RX + 15, cy + 47, i + 1, { on: q[4], wait: q[5] }); });
    return { s: s, dy: 0 };
  };

  S[7] = function () {
    var s = '', X = [96, 656], W = 528, H = 326, YY = 112, go = {};
    s += part('<g id="w7w">' + k.cluster('w7', { cp: 'all', ku: 1, nodes: ['web-1', 'web-2'], pods: [[0, 0, 'w7p', { name: 'reader', label: 'app: reader' }]] }) + '</g>', KP({ on: 0, off: 2 }));
    var half = function (i, name, who, o, rows) { return part('<rect class="hl" x="' + (X[i] - 7) + '" y="' + (YY - 7) + '" width="' + (W + 14) + '" height="' + (H + 14) + '" rx="22"/><rect class="sheet" x="' + X[i] + '" y="' + YY + '" width="' + W + '" height="' + H + '" rx="16"/><path d="M' + X[i] + ',' + (YY + 64) + ' V' + (YY + 16) + ' a16,16 0 0 1 16,-16 H' + (X[i] + W - 16) + ' a16,16 0 0 1 16,16 V' + (YY + 64) + ' Z" fill="' + (i ? '#E3EFE9' : '#DCE5F4') + '"/><text class="mono" x="' + (X[i] + 28) + '" y="' + (YY + 42) + '" style="font-size:28px;font-weight:700">' + name + '</text>', KP(o)); };
    var row = function (i, n, a, b, o, o2, c) { var y = YY + 112 + n * 72; return part('<rect class="hl" x="' + (X[i] + 14) + '" y="' + (y - 34) + '" width="' + (W - 28) + '" height="52" rx="9"/>' + text(X[i] + 28, y, a), KP(o)) + (b ? part(text(X[i] + W - 28, y, b, { a: 'end', s: 'font-weight:650' + (c ? ';fill:#2F7D55' : '') }), KP(o2)) : ''); };
    s += half(0, 'spec', 0, { on: 1, now: ['2@spec'], wait: '@status+100' }) + half(1, 'status', 1, { on: 1, now: ['1@status', '3@status', '6@half'], wait: '@status+160' });
    var o0 = { on: 1, wait: '@status+160', now: [] }; s += row(0, 0, 'Pod', 'reader', o0, o0) + row(0, 1, 'Container', '1', o0, o0) + row(0, 2, 'Image', 'reader:1.0', o0, o0);
    s += row(1, 0, 'State', 'Running', { on: 1, now: ['4@run'], wait: '@status+220' }, { on: 4, wait: '@run' }, 1) + row(1, 1, 'Restarts', '0', { on: 1, now: ['4@restarts'], wait: '@status+220' }, { on: 4, wait: '@restarts' }) + row(1, 2, 'Address', '10.244.0.6', { on: 1, now: ['4@address'], wait: '@status+220' }, { on: 4, wait: '@address' });
    s += part(text(X[0] + W - 28, YY + 42, 'You write', { a: 'end', s: t.bold }), KP({ on: 2, wait: '@write' })) + part(text(X[1] + W - 28, YY + 42, 'Kubernetes writes', { a: 'end', s: t.bold }), KP({ on: 3, wait: '@writes' }));
    s += t.who('Sam', X[0] + 86, 570, 1.35, { on: 2, now: ['2@you'], wait: '@writers' }) + k.duo(X[0] + 188, 504, 340, 'What you want', 'You write it in the file', { on: 2, now: ['2@want'], wait: '@want' });
    s += k.duoI('kubelet', X[1] + 168, 504, 360, 'What is there now', 'The kubelet reports it', { on: 3, now: ['3@now'], wait: '@kubernetes' }, {}, { on: 3, wait: '@there' });
    s += t.ar('M' + (X[0] + 256) + ',498 V464', [X[0] + 256, 452], { on: 2, now: ['2@write'], wait: '@write' }, NAVY, { a: -90 }) + t.ar('M' + (X[1] + 358) + ',498 V464', [X[1] + 358, 452], { on: 3, now: ['3@writes'], wait: '@writes' }, NAVY, { a: -90 });
    // Sam and the right half: he reads it, he never writes it
    s += part('<path d="M236,626 H608 Q640,626 640,596 V446" fill="none" stroke="#B4553F" stroke-width="3.400" stroke-dasharray="9 7" stroke-linecap="round"/>' + k.xmark(640, 430), KP({ on: 5, now: [], wait: '@never' })) + t.tag('You only read it', X[1] + 348, 620, { on: 5, off: 6, now: ['5@read'], wait: '@only' });
    s += t.tag('The answer to a problem', X[1] + 348, 620, { on: 6, now: ['6@answer'], wait: '@answer' });
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { k.podTo('w7p', false, 'runs'); k.cam('w7', false, [[0, n ? k.into('w7', 0, 0) : null]]); k.see('w7w', !n); if (mv && n === 1) { var u = L(1, '@pod', 0) - 300, z = L(1, '@status', 0) - 420; k.cam('w7', mv, [[0, null], [u, null], [u + 1100, k.into('w7', 0, 0, [360, 134, 560, 470])]]); k.fade('w7w', mv, Math.max(z, u + 1100), 0, 200); } }; });
    return { s: s, dy: 0, go: go };
  };
})();
