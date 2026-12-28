/* Steps 12 to 16: the life of the Pod in the terminal, its phases, CrashLoopBackOff, the events, the log of the last run. All lines: redo/brief/runs/d39/film.log and the page, part 5. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, D = k.tokd, RED = '#C07F6E', OKC = '#7FA487', GR = '#8DA3C4', E = 'cubic-bezier(.45,0,.2,1)';
  var tx = k.tx9 = function (x, y, s, z, a, w, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + z + 'px;font-weight:' + (w || 600) + ';fill:' + (c || '#1F2A44') + '">' + s + '</text>'; };

  S[12] = function () {
    k.dir = 'bookshop-reader';
    var s = '', go = {}, X = 96, W = 736, y = function (i) { return 188 + i * 34; }, RX = 856, RW = 328, Z = RW / 186, CY = 476, cm = function (i, q, o, bad) { return t.cmd(X + 12, y(i), W - 24, q, Object.assign({ now: [] }, o), bad); };
    s += t.term(X, 112, W, 340, 'Terminal of Sam', { on: 0, now: [] });
    s += t.typ('t12', X + 12, y(0), W - 24, '$ kubectl apply -f reader.yaml', { on: 1, off: 3, now: ['1@sends'], wait: 0 }, L(1, '@sends', 0) - 100, 45) + cm(1, 'pod/reader created', { on: 2, off: 3, now: ['2@created'], wait: '@created' });
    s += cm(0, '$ kubectl get pods -w', { on: 3, now: ['3@watch'], wait: '@one' }) + cm(1, 'NAME     READY   STATUS              RESTARTS      AGE', { on: 3, wait: '@kubectl' });
    s += cm(2, 'reader   0/1     ContainerCreating   0             1s', { on: 4, now: ['4@prepares'], wait: '@node' }) + cm(3, 'reader   1/1     ' + k.GRN('Running') + '             0             3s', { on: 4, now: ['4@running', '5@moment'], wait: '@then' }) + cm(4, 'reader   0/1     ' + k.RED('Error') + '               0             10s', { on: 6, now: ['6@stops'], wait: '@stops' }, 1);
    s += cm(5, 'reader   1/1     Running             1 (1s ago)    10s', { on: 7, now: ['7@starts'], wait: '@starts' }) + cm(6, 'reader   0/1     ' + k.RED('Error') + '               1 (8s ago)    17s', { on: 7, now: ['7@stops'], wait: '@stops' }, 1) + cm(7, 'reader   0/1     ' + k.RED('CrashLoopBackOff') + '    1 (15s ago)   31s', { on: 8, now: ['8@strange'], wait: '@strange' }, 1);
    // the Pod and its clock
    s += part(k.pod('w12', RX, 112, { z: Z, name: 'reader', label: 'app: reader', states: ['starts', 'runs', 'error', 'waits'], start: 'starts', restarts: [0, 1] }), KP({ on: 0 })) + part('<rect class="own" x="' + RX + '" y="112" width="' + RW + '" height="275" rx="24" fill="none" stroke="#A9B9D6" stroke-width="2" stroke-dasharray="9 8"/>' + tx(RX + RW / 2, 258, 'No Pod yet', 24, 'middle'), KP({ on: 0, off: '4@node' }));
    s += part('<rect class="sheet" x="' + RX + '" y="404" width="' + RW + '" height="84" rx="14"/>' + '<circle cx="' + (RX + 46) + '" cy="446" r="20" fill="#fff" stroke="' + NAVY + '" stroke-width="3.400"/><path d="M' + (RX + 46) + ',433 V446 l9,6" fill="none" stroke="' + NAVY + '" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>' + tx(RX + 84, 454, 'Time', 24) + tx(RX + RW - 24, 459, 's', 30, 'end', 700), KP({ on: 3, wait: '@watch' })) + k.roll('r12', RX + RW - 50, 460, [0, 1, 3, 10, 17, 31], 40, { on: 3, wait: '@watch' });
    // what it means
    s += k.duo(X, CY, 356, 'Created', 'The plan is stored, no more', { on: 2, off: 6, now: ['2@created', '2@stored'], wait: '@created' }, GR, 0, { on: 2, off: 6, wait: '@plan' }) + k.duo(X, CY, 356, 'Error', 'The app stopped by itself', { on: 6, off: 7, now: ['6@error'], wait: '@error' }, RED) + k.duoI('kubelet', X, CY, 356, 'The kubelet', 'Starts it again at once', { on: 7, now: ['7@kubelet'], wait: '@kubelet' }, {}, { on: 7, wait: '@again' });
    s += k.duo(X + 380, CY, 356, 'Sam looked here', 'He saw a good Pod', { on: 5, off: 8, now: ['5@sam', '5@good'], wait: '@looked' }, OKC, 0, { on: 5, off: 8, wait: '@saw' }) + k.duo(X + 380, CY, 356, 'CrashLoopBackOff', 'After the second stop', { on: 8, now: ['8@strange'], wait: '@strange' }, RED);
    s += t.who('Sam', RX + 76, 586, .84, { on: 5, now: ['5@sam'], wait: 0 }) + t.txt(RX + 146, 584, 'He goes away', { on: 6, wait: 0 }, { s: 'font-size:22px;font-weight:600' }) + t.txt(X, 616, 'All looks good for five seconds', { on: 5, off: 6, wait: '@good' }, { s: t.bold }) + t.txt(X, 616, 'Start, stop, start, stop', { on: 7, wait: '@stops' }, { s: t.bold });
    var ST = ['starts', 'starts', 'starts', 'starts', 'runs', 'runs', 'error', 'error', 'waits'], TI = [0, 0, 0, 0, 2, 2, 3, 4, 5], CN = [0, 0, 0, 0, 0, 0, 0, 1, 1];
    [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach(function (n) { go[n] = function (mv) { var q = [], r = [], c = [], a, b; k.podPut('w12', false, n >= 4);
      if (mv && n === 4) { a = L(4, '@node', 0); b = L(4, '@then', 0); k.podPut('w12', mv, 1, a); q = [[b, 'runs']]; r = [[a, 1], [b, 2]]; }
      if (mv && n === 6) { a = L(6, '@stops', 0); q = [[a, 'error']]; r = [[a, 3]]; }
      if (mv && n === 7) { a = L(7, '@starts', 0); b = L(7, '@stops', 0); q = [[a, 'runs'], [b, 'error']]; r = [[b, 4]]; c = [[a, 1]]; }
      if (mv && n === 8) { a = L(8, '@comes', 0); q = [[a, 'waits']]; r = [[a, 5]]; }
      k.podTo('w12', mv && q.length, mv && n ? ST[n - 1] : ST[n], q); if (!(mv && q.length)) k.podTo('w12', false, ST[n]);
      if (mv && r.length) k.rollTo('r12', 6, mv, TI[n - 1], r); else k.rollTo('r12', 6, false, TI[n]);
      if (mv && c.length) k.podCount('w12', mv, 0, c); else k.podCount('w12', false, CN[n]); }; });
    return k.typed({ s: s, dy: 0, go: go }, 8);
  };

  S[13] = function () {
    k.dir = 'bookshop-reader';
    var s = '', go = {}, Y = 112, H = 238, zone = function (x, y, w, h, name, c, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="22"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2"/>' + tx(x + 22, y + 36, name, 24, 'start', 650), KP(o)); };
    s += zone(96, Y, 250, H, 'Pending', ['#F6F8FC', '#8DA3C4'], { on: 1, now: ['1@pending'], wait: '@pending' }) + zone(412, Y, 330, H, 'Running', ['#EEF4FF', '#326CE5'], { on: 2, now: ['2@running', '4@running', '5@reader'], wait: '@running' });
    s += zone(812, Y, 372, 112, 'Succeeded', ['#EEF6F0', '#5C9A70'], { on: 3, now: ['3@succeeded'], wait: '@succeeded' }) + zone(812, Y + 126, 372, 112, 'Failed', ['#FAEFEB', '#C07F6E'], { on: 3, now: ['3@failed'], wait: '@failed' });
    s += t.txt(834, Y + 80, 'The job ended well', { on: 3, wait: '@succeeded' }) + t.txt(834, Y + 206, 'The job ended with an error', { on: 3, wait: '@failed' }) + t.ok(1152, Y + 28, { on: 3, wait: '@succeeded' }) + t.no(1152, Y + 154, { on: 3, wait: '@failed' });
    s += t.ar('M352,231 H392', [404, 231], { on: 2, now: [], wait: '@running' }, NAVY) + t.ar('M748,214 C780,214 772,168 794,168', [806, 168], { on: 3, now: [], wait: '@succeeded' }, NAVY) + t.ar('M748,248 C780,248 772,294 794,294', [806, 294], { on: 3, now: [], wait: '@failed' }, NAVY);
    var A = [128, Y + 58], M = [484 - 128, 0];
    s += part(k.pod('w13', A[0], A[1], { name: 'reader', label: 'app: reader', states: ['pending', 'runs', 'error'], start: 'pending', restarts: [0, 6] }), KP({ on: 0 }));
    s += k.dot('j13a', 0, 'job') + k.dot('j13b', 0, 'job');
    s += k.duo(96, 392, 352, 'Pending', 'No container runs yet', { on: 1, now: ['1@container'], wait: '@no' }, GR) + k.duo(464, 392, 352, 'Running', 'On its node, and started', { on: 2, now: ['2@node'], wait: '@node' }, GR) + k.duo(832, 392, 352, 'Succeeded or Failed', 'Only for a job that ends', { on: 3, now: ['3@job'], wait: '@last' }, GR);
    s += k.duo(464, 510, 720, 'The reader must always run', 'So its phase stays Running', { on: 4, off: 6, now: ['4@always'], wait: '@always' }, GR, 0, { on: 4, off: 6, wait: '@stays' }) + k.duo(96, 510, 352, 'The container stops', 'The Pod is still there', { on: 5, off: 6, now: ['5@container'], wait: '@container' }, RED, 0, { on: 5, off: 6, wait: '@stopped' });
    // the word in the list belongs to the container
    s += t.term(96, 502, 744, 136, 'The list', { on: 6, now: ['6@list'], wait: 0 }) + t.cmd(108, 572, 720, 'NAME     READY   STATUS             RESTARTS       AGE', { on: 6, now: [], wait: 0 }) + t.cmd(108, 606, 720, 'reader   0/1     ' + k.RED('CrashLoopBackOff') + '   6 (101s ago)   8m1s', { on: 6, now: ['6@word'], wait: 0 });
    s += k.duo(864, 502, 320, 'STATUS', 'It sees the container too', { on: 6, now: ['6@status'], wait: '@status' }, NAVY, 0, { on: 6, wait: '@container' }) + k.ring(A[0] + M[0] + 12, A[1] + 42, 162, 68, 9, { on: 6, wait: '@container' });
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { ['a', 'b'].forEach(function (q) { k.see('j13' + q, 0); }); k.fly('w13', false, [[0, n >= 2 ? M : [0, 0], n ? 1 : 0]]); k.podTo('w13', false, n < 2 ? 'pending' : n < 5 ? 'runs' : 'error'); k.podCount('w13', false, n < 5 ? 0 : 6); if (!mv) return; var u;
      if (n === 1) k.podPut('w13', mv, 1, L(1, '@pending', 0) + 300);
      if (n === 2) { u = L(2, '@running', 0); k.fly('w13', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 900, M, 1]]); k.podTo('w13', mv, 'pending', [[Math.max(u + 900, L(2, '@started', 0)), 'runs']]); }
      if (n === 3) { k.along('j13a', 'M748,214 C780,214 772,168 800,168', mv, L(3, '@succeeded', 0) + 200, 900); k.along('j13b', 'M748,248 C780,248 772,294 800,294', mv, L(3, '@failed', 0) + 200, 900); }
      if (n === 5) { u = L(5, '@container', 0); k.podTo('w13', mv, 'runs', [[u, 'error']]); } }; });
    return { s: s, dy: 0, go: go };
  };

  S[14] = function () {
    var s = '', go = {}, an = k.anatomy(106, 156, [['Crash', 'The app stopped', { on: 1, now: ['1@crash'], wait: 0 }, '#B4553F', { on: 1, wait: '@stopped' }], ['Loop', 'Again and again', { on: 1, now: ['1@loop'], wait: 0 }, '#46536C', { on: 1, wait: '@again' }], ['BackOff', 'The kubelet waits', { on: 1, now: ['2@back'], wait: 0 }, '#2F6FD8', { on: 2, wait: '@waits' }]], { z: 46, gap: 44 });
    s += an.s;
    s += k.duo(800, 108, 384, 'No new fault', 'It is only a pause', { on: 3, now: ['3@pause'], wait: '@not' }, GR, 0, { on: 3, wait: '@pause' });
    s += k.duoI('node', 800, 214, 384, 'The server is protected', 'It gets a rest each time', { on: 6, now: ['6@server'], wait: '@protects' }, {}, { on: 6, wait: '@app' });
    s += part(k.pod('w14', 454, 300, { z: 2, name: 'reader', label: 'app: reader', states: ['runs', 'error', 'waits'], restarts: [5, 6] }), KP({ on: 1, off: 4, now: [], wait: 0 }));
    s += t.txt(96, 318, 'The reader, start after start', { on: 4, wait: 0 }, { s: t.bold });
    s += k.pauses('p14', 96, 380, 1088, [['at once', 0, 90], ['10 s', 10], ['20 s', 20], ['40 s', 40], ['80 s', 80], ['160 s', 160], ['5 minutes', 300]], 300, { on: 4, now: [], wait: 0 });
    s += part('<g class="own"><rect x="700" y="472" width="22" height="26" rx="6" fill="#2C86B8"/><rect x="920" y="476" width="40" height="18" rx="6" fill="#F3D9CF" stroke="#C98F80" stroke-width="1.600"/></g>' + tx(732, 492, 'A run of 5 s', 21) + tx(970, 492, 'A pause', 21), KP({ on: 4, wait: 0 }));
    s += t.tag('Each pause is double', 350, 486, { on: 5, off: 6, now: ['5@double'], wait: '@each' });
    // a good run: the count begins again
    s += t.txt(96, 544, 'After ten good minutes', { on: 7, wait: 0 }, { s: t.bold }) + part('<g id="g14"><rect class="own" x="96" y="562" width="800" height="68" rx="9" fill="' + k.twoTone('#3F8F5F') + '"/></g>', KP({ on: 7, now: [], wait: 0 })) + part(tx(496, 605, 'The app runs for 10 minutes', 24, 'middle', 650, '#fff'), KP({ on: 7, now: [], wait: '@good' }));
    s += part('<rect class="own" x="903" y="581" width="34" height="30" rx="8" fill="#F3D9CF" stroke="#C98F80" stroke-width="1.600"/><rect class="own" x="944" y="562" width="26" height="68" rx="7" fill="#2C86B8"/>' + tx(986, 604, '10 s again', 24, 'start', 650, '#2F7D55'), KP({ on: 7, now: [], wait: '@count' }));
    var AT = [0, 0, 0, 0, 2, 7, 7, 7]; [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { var K = [];
      if (mv && n === 4) K = [[L(4, '@once', 0), 1], [L(4, '@waits', 0), 2]]; if (mv && n === 5) K = [[L(5, '@twenty', 0), 3], [L(5, '@forty', 0), 4], [L(5, '@eighty', 0), 5], [L(5, '@double', 0), 6], [L(5, '@five', 0), 7]];
      if (mv && K.length) k.pausesTo('p14', mv, AT[n - 1], K); else k.pausesTo('p14', false, AT[n]);
      k.podTo('w14', false, !n ? 'runs' : n < 2 ? 'error' : 'waits'); k.podCount('w14', false, n ? 6 : 5);
      if (mv && n === 1) { var c = L(1, '@crash', 0), l = L(1, '@happens', 0); k.podTo('w14', mv, 'runs', [[c, 'error'], [l, 'runs'], [Math.max(l + 500, L(1, '@again', 0) + 300), 'error']]); k.podCount('w14', mv, 5, [[l, 6]]); }
      if (mv && n === 2) k.podTo('w14', mv, 'error', [[L(2, '@waits', 0), 'waits']]);
      }; });
    return { s: s, dy: 0, go: go };
  };

  S[15] = function () {
    k.dir = 'bookshop-reader';
    var s = '', X = 96, W = 744, y = function (i) { return 184 + i * 34; }, RX = 864, RW = 320, cm = function (i, q, o, bad) { return t.cmd(X + 12, y(i), W - 24, q, Object.assign({ now: [] }, o), bad); };
    s += t.term(X, 112, W, 336, 'Terminal of Sam', { on: 0, now: [] }) + cm(0, '$ kubectl describe pod reader', { on: 1, now: ['1@describe'], wait: '@kubectl' });
    ['Name:             reader', 'Namespace:        default', 'Status:           Running', 'IP:               10.244.0.6', 'Containers:', '  reader:', '    Image:          reader:1.0'].forEach(function (q, i) { s += cm(1 + i, q, { on: 1, off: '2@end', wait: L(1, '@describe', 0) + 400 + i * 70 }); });
    s += cm(1, 'Events:', { on: 2, now: ['2@events'], wait: '@end' }) + cm(2, 'Type     Reason     Age                  From', { on: 2, wait: '@end' });
    [['Normal   Scheduled  8m2s                 default-scheduler', ['4@scheduler'], 0], ['Normal   Pulled     108s (x7 over 8m)    kubelet', ['6@image'], 0], ['Normal   Created    108s (x7 over 8m)    kubelet', ['4@created'], 0], ['Normal   Started    108s (x7 over 7m59s) kubelet', ['4@started'], 0], [k.RED('Warning  BackOff    16s (x9 over 7m45s)  kubelet'), ['5@warning'], 1]].forEach(function (q, i) { s += cm(3 + i, q[0], { on: 2, now: q[1], wait: L(2, '@end', 0) + 80 + i * 60 }, q[2]); });
    // who says it
    s += k.duo(RX, 112, RW, 'An event', 'What, when, and who', { on: 3, now: ['3@event'], wait: '@event' }, GR, 0, { on: 3, wait: '@what' }) + k.duoI('scheduler', RX, 230, RW, 'Scheduler', 'Chose a node', { on: 4, now: ['4@scheduler'], wait: '@scheduler' }, {}, { on: 4, wait: '@chose' }) + k.duoI('kubelet', RX, 348, RW, 'kubelet', 'Created, started', { on: 4, now: ['4@kubelet'], wait: '@kubelet' }, {}, { on: 4, wait: '@created' });
    s += t.txt(X, 484, 'x7: seven starts', { on: 5, wait: '@again' }, { s: t.bold }) + t.txt(RX, 484, 'Back off, again and again', { on: 5, wait: '@back' }, { s: 'font-weight:650;fill:#8E3A26' });
    s += k.duoI('node', X, 508, 332, 'The node', 'It is good', { on: 6, now: ['6@node'], wait: '@node' }) + t.ok(X + 298, 542, { on: 6, wait: '@good' }) + k.duoI('image', X + 352, 508, 332, 'The image', 'It is there', { on: 6, now: ['6@image'], wait: '@image' }) + t.ok(X + 654, 542, { on: 6, wait: '@there' });
    s += k.duoI('bookshop', X + 704, 508, 384, 'The app', 'It stops by itself', { on: 6, off: '7@why', now: ['6@stops'], wait: '@app' }, {}, { on: 6, off: '7@why', wait: '@stops' }) + k.duoI('bookshop', X + 704, 508, 384, 'Why does it stop?', 'Only the app can say it', { on: 7, now: ['7@why', '7@app'], wait: '@why' }, {}, { on: 7, wait: '@only' });
    return { s: s, dy: 0 };
  };

  S[16] = function () {
    k.dir = 'bookshop-reader';
    var s = '', X = 96, W = 652, RX = 772, RW = 412, y = function (i) { return 188 + i * 34; }, PY = 484;
    s += t.term(X, 112, W, 170, 'Terminal of Sam', { on: 3, now: [], wait: 0 }) + t.typ('t16', X + 12, y(0), W - 24, '$ kubectl logs reader --previous', { on: 3, now: ['3@previous'], wait: 0 }, L(3, '@asks', 0) - 300, 45) + t.cmd(X + 12, y(1), W - 24, 'reader 1.0 starts', { on: 4, now: [], wait: 0 }) + t.cmd(X + 12, y(2), W - 24, k.RED('reader stops: LIBRARY_HOST is not set'), { on: 4, now: ['4@last', '4@not'], wait: '@last' }, 1);
    s += part(k.crate(X, 260, 230, 150, 'Reader', { sign: 'bookshop', fs: 22 }), KP({ on: 1, off: 3, now: ['1@app'], wait: 0 })) + t.ar('M' + (X + 238) + ',335 H' + (X + 296), [X + 308, 335], { on: 1, off: 3, now: ['1@goes'], wait: '@goes' }, NAVY) + part('<rect class="hl" x="' + (X + 316) + '" y="254" width="342" height="162" rx="18"/><rect class="sheet" x="' + (X + 322) + '" y="260" width="330" height="150" rx="12"/>' + tx(X + 346, 298, 'Its log', 24, 'start', 650) + '<text class="mono" x="' + (X + 346) + '" y="340" style="font-size:21px">reader 1.0 starts</text><text class="mono" x="' + (X + 346) + '" y="376" style="font-size:21px">...</text>', KP({ on: 1, off: 3, now: ['1@log'], wait: '@log' })) + k.duoI('source', X, 112, W, 'The log', 'All that the app prints', { on: 1, off: 3, now: ['1@log'], wait: '@prints' }, {}, { on: 1, off: 3, wait: '@prints' }) + t.txt(X + W - 28, 168, 'kubectl logs', { on: 1, off: 3, wait: '@kubectl' }, { a: 'end', c: 'mono', s: 'font-size:22px' }) + k.duoI('source', X, 306, W, 'The log', 'All that the app prints', { on: 3, off: '5@opens', wait: 0 }) + t.txt(X + W - 28, 362, 'kubectl logs', { on: 3, off: '5@opens', wait: 0 }, { a: 'end', c: 'mono', s: 'font-size:22px' });
    // two runs, two logs
    [['The run before', 'It stopped. The reason is here', '@old', 1], ['The run of now', 'A new log, almost empty', '@new', 0]].forEach(function (q, i) { var yy = 112 + i * 172; s += part('<rect class="hl" x="' + (RX - 6) + '" y="' + (yy - 6) + '" width="' + (RW + 12) + '" height="170" rx="18"/><rect class="sheet" x="' + RX + '" y="' + yy + '" width="' + RW + '" height="158" rx="14"/>' + k.crate(RX + 18, yy + 20, 128, 72, '', { state: i ? 0 : 'off', c: i ? undefined : '#9AA5B5' }) + '<g class="own"><rect x="' + (RX + 60) + '" y="' + (yy + 34) + '" width="44" height="44" rx="8" fill="#fff"/></g>' + k.known('bookshop', RX + 82, yy + 56, 34, i ? 0 : { state: 'off' }) + tx(RX + 166, yy + 46, q[0], 24, 'start', 650) + tx(RX + 166, yy + 80, i ? 'It runs' : 'It stopped', 22, 'start', 500) + tx(RX + 20, yy + 134, i ? 'Its log is almost empty' : 'The reason stands in this log', 22), KP({ on: 2, now: i ? ['2@new'] : ['2@old', '3@previous'], wait: i ? '@new' : '@old' })); });
    // the file
    s += t.ide(X, 306, W, 146, 'reader.yaml', { on: 5, now: ['5@file'], wait: '@opens' }) + t.src(X + 12, 380, W - 24, 11, k.FILE()[10], { on: 5, now: [], wait: '@opens' }) + t.src(X + 12, 414, W - 24, 12, k.FILE()[11], { on: 5, now: ['5@setting', '6@file'], wait: '@opens' });
    // the two names, one above the other
    s += part('<rect class="sheet" x="' + X + '" y="' + PY + '" width="1088" height="152" rx="14"/>', KP({ on: 6, wait: 0 }));
    var nm = function (yy, a, b, c, o) { var i, q = ''; (a + b).split('').forEach(function (l, i) { q += '<text class="mono" x="' + (430 + i * 28) + '" y="' + yy + '" text-anchor="middle" style="font-size:42px;font-weight:700;fill:' + (i > 9 ? c : '#1F2A44') + '">' + l + '</text>'; }); return part(q, KP(o)); };
    s += part(tx(X + 28, PY + 54, 'The app wants', 24), KP({ on: 6, wait: '@app' })) + nm(PY + 56, 'LIBRARY_HO', 'ST', '#2F7D55', { on: 6, wait: '@library' }) + part(tx(X + 28, PY + 124, 'The file says', 24), KP({ on: 6, wait: '@file' })) + nm(PY + 126, 'LIBRARY_HO', 'TS', '#B4553F', { on: 6, wait: '@library#2' });
    s += part('<g class="own"><path d="M' + (430 + 280) + ',' + (PY + 65) + ' L' + (430 + 308) + ',' + (PY + 89) + ' M' + (430 + 308) + ',' + (PY + 65) + ' L' + (430 + 280) + ',' + (PY + 89) + '" stroke="#B4553F" stroke-width="4" stroke-linecap="round"/></g>', KP({ on: 6, now: [], wait: '@two' })) + part(tx(780, PY + 54, 'Two letters changed places', 24, 'start', 650), KP({ on: 6, wait: '@two' })) + part(tx(780, PY + 124, 'Name not there: it stops', 24, 'start', 650, '#8E3A26') + k.xmark(1146, PY + 116), KP({ on: 7, now: [], wait: '@not' }));
    return k.typed({ s: s, dy: 0 }, 7);
  };
})();
