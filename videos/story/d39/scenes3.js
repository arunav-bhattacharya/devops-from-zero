/* Steps 8 to 11: labels, namespaces, the setting that Sam adds, and what Kubernetes checks. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, D = k.tokd, RED = '#C07F6E', OKC = '#7FA487', E = 'cubic-bezier(.45,0,.2,1)';
  var tx = function (x, y, s, z, a, w, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + z + 'px;font-weight:' + (w || 600) + ';fill:' + (c || '#1F2A44') + '">' + s + '</text>'; };
  // a Pod rests while the command looks at the others
  var rest = k.podRest = function (id, mv, at, on) { k.fly(id, mv && at !== undefined, mv && at !== undefined ? [[0, [0, 0], on ? .3 : 1], [at, [0, 0], on ? .3 : 1], [at + 260, [0, 0], on ? 1 : .3]] : [[0, [0, 0], on ? 1 : .3]]); };

  S[8] = function () {
    k.dir = 'bookshop-reader';
    var s = '', go = {}, W = 700, y = function (i) { return 188 + i * 34; }, OTHER = [['a', 'shop-1', 'app: shop'], ['b', 'shop-2', 'app: shop'], ['c', 'pay-1', 'app: payments'], ['d', 'pay-2', 'app: payments']], cm = function (i, q, o) { return t.cmd(108, y(i), W - 24, q, o); };
    // the two lines of the file, and the two halves of a label
    s += t.ide(96, 112, 440, 168, 'reader.yaml', { on: 0, off: 3, now: ['1@metadata'] }) + [D.k('metadata') + ':', '  ' + D.k('labels') + ':', '    ' + D.k('app') + ': ' + D.s('reader')].map(function (q, i) { return t.src(108, 184 + i * 33, 416, [3, 5, 6][i], q, { on: 0, off: 3, now: i === 2 ? ['1@label', '2@label'] : [] }); }).join('');
    var an = k.anatomy(640, 172, [['app', 'Key', { on: 2, off: 3, now: ['2@key'], wait: '@key' }, '#46536C'], ['reader', 'Value', { on: 2, off: 3, now: ['2@value'], wait: '@value' }, '#A4653F']], { z: 34, gap: 26 }); s += an.s;
    // the question
    s += t.term(96, 112, W, 180, 'Terminal of Sam', { on: 3, now: ['3@ask'], wait: 0 }) + cm(0, '$ kubectl get pods -l app=reader', { on: 3, now: ['3@ask', '3@label'], wait: '@ask' }) + cm(1, 'NAME     READY   STATUS    RESTARTS   AGE', { on: 3, now: [], wait: '@show' }) + cm(2, 'reader   1/1     Running   0          6s', { on: 3, now: ['3@reader'], wait: '@only' });
    s += k.duoI('service', 820, 106, 364, 'Other parts', 'Find Pods by their label', { on: 4, now: ['4@other'], wait: '@other' }, {}, { on: 4, wait: '@find' });
    s += part(k.cluster('w8', { y: 308, h: 330, nodes: ['Node'], ku: -1, pods: [[0, 0, 'w8p', { name: 'reader', label: 'app: reader', states: ['runs', 'gone'] }], [0, 0, 'w8n', { name: 'reader', label: 'app: reader' }]].concat(OTHER.map(function (q, i) { return [0, i + 1, 'w8' + q[0], { name: q[1], label: q[2], app: i < 2 ? 'bookshop' : 'package' }]; })) }), KP({ on: 0 }));
    var p = k.CL.w8.place(0, 0); s += k.ring(p[0], p[1], p[2], p[3], 14, { on: 3, wait: '@only', off: '5@new' }) + k.ring(p[0], p[1], p[2], p[3], 14, { on: 5, wait: '@found' }) + k.ring(p[0] + 12, p[1] + 117, k.label2(0, 0, 'app: reader').w, 30, 7, { on: 1, off: 3, wait: '@label' });
    s += k.duo(820, 207, 364, 'Same label, found at once', 'Nobody must know its name', { on: 5, now: ['5@same'], wait: '@same' }, OKC, 0, { on: 5, wait: '@nobody' });
    [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) {
      k.podTo('w8p', false, 'runs'); k.podPut('w8p', false, n < 5); k.podPut('w8n', false, n === 5); k.see('w8p-tag', n >= 1); if (mv && n === 1) k.fade('w8p-tag', mv, L(1, '@sign', 0), 1);
      OTHER.forEach(function (q, i) { if (n < 3) k.podPut('w8' + q[0], false, 0); else if (n === 3 && mv) { var u = L(3, '@many', 0) + i * 140, z = L(3, '@only', 0); k.fly('w8' + q[0], mv, [[0, [0, -26], 0], [u, [0, -26], 0], [u + 140, [0, -22], 1, E], [u + 560, [0, 0], 1], [Math.max(u + 600, z), [0, 0], 1], [Math.max(u + 600, z) + 260, [0, 0], .3]]); } else rest('w8' + q[0], false, undefined, 0); });
      if (mv && n === 5) { k.podPut('w8p', mv, 0, 60); k.podPut('w8n', mv, 1, L(5, '@pod', 0)); } }; });
    return { s: s, dy: 0, go: go };
  };

  S[9] = function () {
    k.dir = 'bookshop-reader';
    var s = '', go = {}, FY = 162, FH = 236, X = [116, 652], W = 512, TY = 436, y = function (i) { return TY + 74 + i * 32; }, cm = function (i, q, o) { return t.cmd(108, y(i), 676, q, Object.assign({ now: [] }, o)); };
    s += part('<rect x="96" y="108" width="1088" height="310" rx="24" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.600"/>' + k.known('cluster', 130, 134, 30) + tx(154, 141, 'Cluster', 21), KP({ on: 0 }));
    ['default', 'test'].forEach(function (q, i) { s += k.folder(X[i], FY, W, FH, q, i ? { on: 4, now: ['4@test', '6@all'], wait: '@second' } : { on: 2, now: ['2@folder', '3@default', '5@one', '6@all'], wait: '@namespace' }); });
    s += t.txt(X[0] + W - 12, 148, 'The normal one', { on: 3, wait: '@default' }, { a: 'end', s: 'font-size:20px' }) + t.txt(X[1] + W - 12, 148, 'A second one', { on: 4, wait: '@second' }, { a: 'end', s: 'font-size:20px' });
    s += part(k.pod('w9a', X[0] + 30, 222, { name: 'reader', label: 'app: reader' }) + k.pod('w9b', X[0] + 270, 222, { name: 'reader', label: 'app: reader', states: ['pending', 'runs'] }), KP({ on: 0 }));
    s += part('<circle cx="' + (X[0] + 243) + '" cy="300" r="20" fill="#fff" stroke="#8DA3C4" stroke-width="2.400"/>' + tx(X[0] + 243, 309, '?', 26, 'middle', 700), KP({ on: 1, off: '2@not', wait: '@can' })) + part(k.xmark(X[0] + 243, 300) + '<rect class="own" x="' + (X[0] + 266) + '" y="218" width="194" height="164" rx="16" fill="none" stroke="#B4553F" stroke-width="3.400"/>', KP({ on: 2, off: '4@same', now: [], wait: '@not' })) + t.ok(X[1] + 250, 300, { on: 4, wait: '@test' });
    s += k.duo(96, TY, 340, 'One folder', 'Each name only one time', { on: 2, off: 5, now: ['2@same'], wait: '@same' }, RED) + k.duo(456, TY, 340, 'You name no folder?', 'Then it is default', { on: 3, off: 5, now: ['3@name'], wait: '@name' }, '#8DA3C4', 0, { on: 3, off: 5, wait: '@default' }) + k.duo(96, TY + 110, 340, 'Another folder', 'The same name is good', { on: 4, off: 5, now: ['4@same'], wait: '@same' }, OKC);
    s += t.term(96, TY, 700, 204, 'Terminal of Sam', { on: 5, now: [], wait: 0 }) + cm(0, '$ kubectl get pods', { on: 5, off: 6, now: ['5@kubectl'], wait: '@kubectl' }) + cm(1, 'NAME     READY   STATUS    RESTARTS   AGE', { on: 5, off: 6, wait: '@shows' }) + cm(2, 'reader   1/1     Running   0          10s', { on: 5, off: 6, now: ['5@one'], wait: '@one' });
    s += cm(0, '$ kubectl get pods -A', { on: 6, now: ['6@add'], wait: '@add' }) + cm(1, 'NAMESPACE   NAME     READY   STATUS    RESTARTS   AGE', { on: 6, wait: '@see' }) + cm(2, 'default     reader   1/1     Running   0          10s', { on: 6, now: ['6@all'], wait: '@see+120' }) + cm(3, 'test        reader   1/1     Running   0          8s', { on: 6, now: ['6@all'], wait: '@see+240' });
    s += k.duoI('namespace', 820, TY, 364, 'Namespace', 'A folder for objects', { on: 2, now: ['2@namespace'], wait: '@namespace' }, {}, { on: 2, wait: '@folder' }) + k.duo(820, TY + 110, 364, 'Only one folder', 'The folder default', { on: 5, off: 6, now: ['5@one'], wait: '@only' }, '#8DA3C4') + k.duo(820, TY + 110, 364, 'All folders', 'With a large A', { on: 6, now: ['6@large'], wait: '@large' }, '#8DA3C4');
    var mvx = X[1] - X[0] - 240; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { k.see('w9a', 1); k.podTo('w9b', false, n < 4 ? 'pending' : 'runs'); if (mv && n === 4) k.podTo('w9b', mv, 'pending', [[L(4, '@stand', 0) + 1000, 'runs']]); k.fly('w9b', false, [[0, n >= 4 ? [mvx, 0] : [0, 0], n ? 1 : 0]]); if (!mv) return;
      if (n === 1) k.fly('w9b', mv, [[0, [0, -24], 0], [L(1, '@two', 0), [0, -24], 0], [L(1, '@two', 0) + 140, [0, -20], 1, E], [L(1, '@two', 0) + 620, [0, 0], 1]]);
      if (n === 4) { var u = L(4, '@stand', 0); k.fly('w9b', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 900, [mvx, 0], 1]]); } }; });
    return { s: s, dy: 0, go: go };
  };

  S[10] = function () {
    var s = '', X = 96, W = 592, y = function (i) { return 190 + i * 35; }, RX = 704, RW = 480;
    s += t.ide(X, 112, W, 524, 'reader.yaml', { on: 0, now: [] });
    k.FILE('LIBRARY_HOTS').forEach(function (q, i) { if (i === 9) s += t.src(X + 12, y(9), W - 24, 10, k.FILE('LIBRARY_HOTS', 'imgae')[9], { on: 4, now: [], wait: '@value' }); s += t.src(X + 12, y(i), W - 24, i + 1, q, i < 10 ? { on: 0, off: i === 9 ? '4@value' : undefined, now: [] } : { on: 4, now: [['4@env'], ['4@name'], ['4@value', '5@address']][i - 10], wait: ['@env', '@name', '@value'][i - 10] }); });
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="106" width="212" height="140" rx="18"/>' + k.crate(RX, 112, 200, 128, 'Reader', { sign: 'bookshop', fs: 22 }), KP({ on: 0, now: ['1@reader', '2@app'] })) + part('<rect class="hl" x="' + (RX + 274) + '" y="106" width="212" height="140" rx="18"/><rect class="sheet" x="' + (RX + 280) + '" y="112" width="200" height="128" rx="14"/>' + k.known('database', RX + 380, 158, 58) + tx(RX + 380, 220, 'Library', 22, 'middle'), KP({ on: 1, now: ['1@library', '2@library'], wait: '@service' }));
    s += t.ar('M' + (RX + 208) + ',176 H' + (RX + 260), [RX + 272, 176], { on: 1, now: ['1@gets'], wait: '@gets' }, NAVY) + part('<circle cx="' + (RX + 238) + '" cy="140" r="18" fill="#fff" stroke="#C07F6E" stroke-width="2.400"/>' + tx(RX + 238, 148, '?', 24, 'middle', 700, '#8E3A26'), KP({ on: 2, off: '4@value', now: [], wait: '@needs' }));
    s += k.duo(RX, 270, RW, 'Its address', 'library.bookshop.example', { on: 2, now: ['2@address', '5@address'], wait: '@address' }, '#8DA3C4');
    s += k.duoI('settings', RX, 380, RW, 'LIBRARY_HOST', 'The environment variable for it', { on: 3, now: ['3@setting', '3@name'], wait: '@setting' }, {}, { on: 3, wait: '@environment' });
    s += k.duo(RX, 490, RW, 'The value: read two times', 'It is correct', { on: 5, now: ['5@two'], wait: '@reads' }, OKC, 0, { on: 5, wait: '@correct' }) + t.ok(RX + RW - 36, 522, { on: 5, wait: '@correct' }) + t.txt(RX + 24, 620, 'The name: not read again', { on: 6, wait: '@name' }, { s: t.bold });
    return { s: s, dy: 0 };
  };

  S[11] = function () {
    k.dir = 'bookshop-reader';
    var s = '', W = 1088, X = 96, IW = 588, IY = 334, y = function (i) { return 188 + i * 34; }, ly = function (i) { return IY + 72 + i * 34; }, RX = 696, RW = 488, F1 = k.FILE('LIBRARY_HOTS', 'imgae').slice(6), F2 = k.FILE('LIBRARY_HOTS').slice(6);
    s += k.duo(X, 160, IW, 'Sam made two errors', 'One is in the word image', { on: 1, off: 2, now: ['1@two'], wait: '@two' }, RED, 0, { on: 1, off: 2, wait: '@first' }) + t.term(X, 112, W, 206, 'Terminal of Sam', { on: 2, now: ['2@sends'], wait: 0 }) + t.cmd(108, y(0), W - 24, '$ kubectl apply -f reader.yaml', { on: 2, now: ['2@apply'], wait: '@sends' });
    ['Error from server (BadRequest): error when creating "reader.yaml":', '... strict decoding error:', 'unknown field "spec.containers[0].imgae"'].forEach(function (q, i) { s += t.cmd(108, y(1 + i), W - 24, k.RED(k.apart(q)), { on: 2, now: i === 2 ? ['2@unknown', '3@stored'] : [], wait: L(2, '@says', 0) + i * 120 }, 1); });
    s += t.ide(X, IY, IW, 304, 'reader.yaml', { on: 0, now: [] });
    F1.forEach(function (q, i) { s += t.src(X + 12, ly(i), IW - 24, i + 7, q, i === 3 ? { on: 0, off: '3@corrects', now: ['1@first', '1@image', '2@field'] } : { on: 0, now: i === 5 ? ['4@name', '6@name'] : [] }); }); s += t.src(X + 12, ly(3), IW - 24, 10, F2[3], { on: 3, now: ['3@word'], wait: '@corrects' });
    // the list of the fields
    s += k.duo(RX, IY, RW, 'Nothing was stored', 'The error costs ten seconds', { on: 3, off: 5, now: ['3@nothing'], wait: '@nothing' }, '#8DA3C4', 0, { on: 3, off: 5, wait: '@costs' }) + k.duo(RX, IY + 110, RW, 'The second error', 'Kubernetes does not say a word', { on: 4, off: 5, now: ['4@second'], wait: '@second' }, RED, 0, { on: 4, off: 5, wait: '@kubernetes' });
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="' + (IY - 6) + '" width="' + (RW + 12) + '" height="138" rx="18"/><rect class="sheet" x="' + RX + '" y="' + IY + '" width="' + RW + '" height="126" rx="14"/>' + k.known('api', RX + 36, IY + 34, 38) + text(RX + 66, IY + 43, 'It knows these fields', B), KP({ on: 5, now: ['5@fields', '5@list'], wait: '@knows' }));
    var cx = RX + 20; ['name', 'image', 'env', 'value'].forEach(function (q, i) { var w = q.length * 13 + 38; s += part('<g class="own"><rect x="' + cx + '" y="' + (IY + 68) + '" width="' + w + '" height="42" rx="10" fill="#E9F0FB" stroke="#8DA3C4" stroke-width="1.600"/></g><text class="mono" x="' + (cx + w / 2) + '" y="' + (IY + 96) + '" text-anchor="middle" style="font-size:21px">' + q + '</text>', KP({ on: 5, now: [], wait: L(5, '@list', 0) + i * 140 })); cx += w + 14; });
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="' + (IY + 134) + '" width="' + (RW + 12) + '" height="56" rx="14"/><rect class="sheet" x="' + RX + '" y="' + (IY + 140) + '" width="' + RW + '" height="44" rx="11"/>' + tx(RX + 20, IY + 170, 'The name of a setting: any text', 22), KP({ on: 6, now: ['6@any'], wait: '@any' }));
    [['imgae', 'Refused', 0], ['LIBRARY_HOTS', 'Stored', 1]].forEach(function (q, i) { var w = i ? 270 : 204, x = i ? RX + 218 : RX; s += part('<rect class="hl' + '" x="' + (x - 6) + '" y="' + (IY + 194) + '" width="' + (w + 12) + '" height="110" rx="16"/><rect class="sheet" x="' + x + '" y="' + (IY + 200) + '" width="' + w + '" height="98" rx="12"/><text class="mono" x="' + (x + 20) + '" y="' + (IY + 238) + '" style="font-size:22px;font-weight:700">' + q[0] + '</text>' + tx(x + 20, IY + 276, q[1], 24, 'start', 650), KP({ on: 7, now: [i ? '7@setting' : '7@field'], wait: i ? '@setting' : '@field' })) + (i ? '' : t.ok(x + 146, IY + 268, { on: 7, wait: '@refused' })); });
    return { s: s, dy: 0 };
  };
})();
