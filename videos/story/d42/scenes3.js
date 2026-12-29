/* Steps 11 to 16: configured, the Deployment watches its template, one copy goes, the restart, the setting as a file. The lines of the terminals are from the real run (redo/brief/runs/d42/film.log). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mn = k.mn, C = k.C, NAVY = k.NAVY, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)';
  // the Pod template as a sheet: rows = [[name, value, options, colour], ...]
  k.tpl = function (x, y, w, h, title, rows, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="18"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + k.known('pod', x + 30, y + 30, 32) + tx(x + 54, y + 38, title, 23, 0, 650), KP(o)) + rows.map(function (r, i) { var cy = y + 84 + i * 46; return part('<rect class="hl" x="' + (x + 8) + '" y="' + (cy - 26) + '" width="' + (w - 16) + '" height="40" rx="9"/>' + mn(x + 20, cy + 2, r[0], 20, 0, 600, r[3]) + (r[1] ? mn(x + w - 20, cy + 2, r[1], 20, 'end', 600, r[3] || '#4A5670') : ''), KP(Object.assign({ now: [] }, r[2]))); }).join(''); };

  S[11] = function () {
    k.dir = 'bookshop-shop';
    var s = '', W = 432, F4 = k.FCFG(4), F6 = k.FCFG(6), y = function (i) { return 180 + i * 34; }, X = 544, TW = 640, ln = function (i, q, o) { return t.cmd(X + 12, y(i), TW - 24, q, Object.assign({ now: [] }, o)); }, CY = 398;
    s += t.ide(96, 112, W, 250, 'shop-config.yaml', { on: 0, now: ['1@opened'] });
    [3, 4, 5, 6, 7].forEach(function (i, j) { if (i !== 5) { s += t.src(108, y(j), W - 24, i + 1, F4[i], { on: 0, now: [] }); return; } s += t.src(108, y(j), W - 24, 6, F4[5], { on: 0, off: '1@six', now: [] }) + t.src(108, y(j), W - 24, 6, F6[5], { on: 1, now: ['1@six'], wait: '@six' }); });
    s += k.duoI('schedule', X, 112, TW, 'Two days ago', 'Sam changes the price from 4 to 6', { on: 1, off: 2, now: ['1@two'], wait: 0 }, {}, { on: 1, off: 2, wait: '@changed' });
    s += t.term(X, 112, TW, 250, 'Two days ago', { on: 2, now: ['2@sent'], wait: 0 }) + t.typ('t11', X + 12, y(0), TW - 24, '$ kubectl apply -f shop-config.yaml', { on: 2, now: ['2@kubectl'], wait: 0 }, 300, 44) + ln(1, 'configmap/shop-config <tspan font-weight="700" fill="#8DBBFF">configured</tspan>', { on: 3, now: ['3@configured'], wait: '@configured' });
    s += ln(2, '$ kubectl exec deployment/bookshop \\', { on: 4, now: ['4@page'], wait: '@page' }) + ln(3, '    -- python delivery.py', { on: 4, now: ['4@page'], wait: '@page' }) + ln(4, 'Delivery: 4 euros', { on: 4, now: ['4@four'], wait: '@four' });
    s += k.cfg('c11', 96, CY + 34, 340, { vals: [4, 6] }, { on: 0, now: ['3@kubernetes', '5@value'] }) + part(k.shop('p11', ['676qj', 'fjmjn', 'sdfj2'].map(function (q, i) { return { x: 500 + i * 232, y: CY, n: q }; }), { w: 220, h: 180, use: ['4'] }), KP({ on: 0, now: ['4@shop'] }));
    s += t.txt(266, 616, 'Configured: only stored', { on: 5, wait: '@means' }, { a: 'middle', s: 'font-size:24px;font-weight:650' }) + t.txt(842, 616, 'No copy started again', { on: 5, wait: '@no' }, { a: 'middle', s: 'font-size:24px;font-weight:650;fill:#8E3A26' });
    return k.typed({ s: s, dy: 0, go: k.each42(5, function (n, mv) { k.shopTo('p11', false, '444'); k.cfgTo('c11', mv && n === 3, n < 3 || (mv && n === 3) ? 4 : 6, n === 3 && mv ? [[L(3, '@configured', 0), 6]] : []); }) }, 5);
  };

  S[12] = function () {
    var s = '', X = 470, W = 714, TW = 342, X2 = X + W - TW, TY = 236, rows = function (n, o2) { return [['image', 'bookshop:1.4', { on: n, wait: '@pattern', now: [] }], ['envFrom', 'shop-config', { on: n, wait: '@pattern+250', now: o2 }]]; };
    s += k.cfg('c12', 96, 112, 340, { vals: [4, 6] }, { on: 0, now: ['4@value'] });
    s += k.duoI('image', X, 112, TW, 'A new version', 'New copies', { on: 1, off: 2, now: ['1@version'], wait: '@version' }, { s: 'fill:#2F7D55' }, { on: 1, off: 2, wait: '@copies' }) + k.duoI('configmap', X2, 112, TW, 'A new price', 'No new copies', { on: 1, off: 2, now: ['1@price'], wait: '@price' }, { s: 'fill:#8E3A26' }, { on: 1, off: 2, wait: '@not' });
    s += k.duoI('deployment', X, 112, W, 'Deployment', 'It watches only its Pod template', { on: 2, now: ['2@deployment', '5@deployment'], wait: 0 }, {}, { on: 2, off: '5@nothing', wait: '@watches' }) + t.txt(X + 94, 185, 'Nothing changed, so it does nothing', { on: 5, wait: '@nothing' }, { c: 'k' });
    s += t.ar('M' + (X + TW / 2) + ',208 V' + (TY - 18), [X + TW / 2, TY - 6], { on: 2, now: [], wait: '@watches' }, NAVY, { a: 90 });
    s += k.tpl(X, TY, TW, 160, 'Pod template', rows(2, ['3@name']), { on: 2, now: ['2@pod', '4@template'], wait: '@pod' });
    s += k.ring(X + 14, TY + 104, TW - 28, 40, 9, { on: 3, off: 4, wait: '@name' });
    s += k.tpl(X2, TY, TW, 160, 'Before the change', [['image', 'bookshop:1.4', { on: 4, wait: '@same' }], ['envFrom', 'shop-config', { on: 4, wait: '@same' }]], { on: 4, now: [], wait: '@same' }) + part(tx((X + TW + X2) / 2, TY + 96, '=', 44, 'middle', 750, '#2F7D55'), KP({ on: 4, wait: '@same' }));
    s += k.duo(X2, TY + 33, TW, 'Only the name', 'No 4 and no 6 stands here', { on: 3, off: '4@same', now: [], wait: '@name' }, C.GR, 0, { on: 3, off: '4@same', wait: '@not' });
    s += t.txt(266, 262, 'The value changed', { on: 4, wait: '@value' }, { a: 'middle', s: 'font-size:24px;font-weight:650' }) + t.txt(266, 298, 'Nobody watches it', { on: 4, wait: '@not' }, { a: 'middle', s: 'font-size:24px;font-weight:650;fill:#8E3A26' });
    s += part(k.shop('p12', ['676qj', 'fjmjn', 'sdfj2'].map(function (q, i) { return { x: X + i * 243, y: 424, n: q }; }), { w: 228, h: 214, use: ['4'] }), KP({ on: 0, now: ['1@copies', '5@it'] }));
    s += k.duoI('container', 96, 484, 340, 'Three copies', 'All from before', { on: 0, now: [] });
    return { s: s, dy: 0, go: k.each42(5, function (n, mv) { k.shopTo('p12', false, '444'); k.cfgTo('c12', mv && n === 4, n < 4 || (mv && n === 4) ? 4 : 6, n === 4 && mv ? [[L(4, '@changed', 0), 6]] : []); }) };
  };

  S[13] = function () {
    k.dir = 'bookshop-shop';
    var s = '', X = 460, W = 146, R = [[460, 478, 'web-1'], [952, 232, 'web-2']], px = function (i) { return i < 3 ? X + 12 + i * (W + 8) : 995; }, TY = 384, ln = function (i, q, o) { return t.cmd(108, TY + 68 + i * 32, 616, q, Object.assign({ now: [] }, o)); }, N = ['fjmjn', 'sdfj2', 'fmfc7', '676qj'];
    s += k.cfg('c13', 96, 150, 340, { vals: [6] }, { on: 0, now: ['2@settings'] });
    // the updated server is web-2, and the new copy starts on web-1: a new Pod does not wait for the old server (d41)
    s += R.map(function (q, i) { return part('<rect class="hl" x="' + (q[0] - 7) + '" y="105" width="' + (q[1] + 14) + '" height="264" rx="22"/><g transform="translate(' + q[0] + ' 112)">' + k.rack(q[1], 250, '', q[2]) + '</g>', KP({ on: 0, now: i ? ['1@server'] : [] })); }).join('') + k.hole42(px(2), 166, W, 174, { on: 1, now: [], wait: '@away' });
    s += part(k.known('restart', 1068, 232, 60) + tx(1068, 300, 'Update', 24, 'middle', 650), KP({ on: 1, off: 3, now: [], wait: L(1, '@away', 0) + 300 }));
    s += part(k.shop('p13', [0, 1, 2, 3].map(function (i) { return { x: px(i), y: 166, n: N[i] }; }), { w: W, h: 174, use: ['4', '6', 't'] }), KP({ on: 0, now: ['2@copy'] }));
    s += k.one(96, 280, 340, 'schedule', 'In the night', { on: 1, off: 3, now: ['1@night'], wait: 0 }, { h: 64 }) + k.one(96, 280, 340, 'schedule', 'In the morning', { on: 3, now: ['3@now'], wait: 0 }, { h: 64 });
    s += t.term(96, TY, 640, 180, 'Terminal of Sam', { on: 3, now: ['3@sam'], wait: 0 }) + ln(0, '$ kubectl exec deployment/bookshop \\', { on: 3, now: ['3@asks'], wait: '@asks' }) + ln(1, '    -- python delivery.py 20', { on: 3, now: ['3@asks'], wait: '@asks' }) + ln(2, ' 13 times  Delivery: <tspan fill="#F0C079" font-weight="700">4 euros</tspan>', { on: 3, now: ['3@thirteen'], wait: '@thirteen' }) + ln(3, '  7 times  Delivery: <tspan fill="#8DBBFF" font-weight="700">6 euros</tspan>', { on: 3, now: ['3@seven'], wait: '@seven' });
    var a = [], b = [], i; for (i = 0; i < 20; i++) (i < 13 ? a : b).push(i);
    s += k.field(760, TY, 424, 120, { on: 3, now: [], wait: '@twenty' }) + k.grid(774, TY + 18, 10, 20, 40, '#E3E9F3', { on: 3, wait: '@twenty' }) + k.grid(774, TY + 18, 10, 20, 40, k.PC[4], { on: 3, wait: '@thirteen' }, { pick: a }) + k.grid(774, TY + 18, 10, 20, 40, k.PC[6], { on: 3, wait: '@seven' }, { pick: b });
    s += k.one(96, 582, 640, 'restart', 'The new start only shows the fault', { on: 4, now: ['4@only'], wait: '@only' }, { h: 58 });
    s += k.field(760, 522, 424, 118, { on: 5, now: ['5@adam'], wait: '@shop' }) + part(k.known('phone', 804, 581, 54) + k.price(908, 581, 4, 50) + '<path class="own" d="M988,581 h30 m-10,-8 l10,8 l-10,8" fill="none" stroke="#5F6F8C" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>' + k.price(1098, 581, 6, 50), KP({ on: 5, wait: '@adam' }));
    return { s: s, dy: 0, go: k.each42(5, function (n, mv) {
      if (n === 1) k.shopTo('p13', mv, '44.4', [[L(1, '@away', 0) - 200, '44..']]); else if (n === 2) k.shopTo('p13', mv, '44..', [[L(2, '@new', 0), '44t.'], [L(2, '@six', 0), '446.']]); else k.shopTo('p13', false, n ? '446.' : '44.4'); }) };
  };

  S[14] = function () {
    k.dir = 'bookshop-shop';
    var s = '', W = 770, y = function (i) { return 180 + i * 33; }, ln = function (i, q, o) { return t.cmd(108, y(i), W - 24, q, Object.assign({ now: [] }, o)); }, TX = 890, X = 416, PW = 183, px = function (i) { return X + i * (PW + 12); }, PY = 360, PH = 172;
    s += t.term(96, 112, W, 228, 'Terminal of Sam', { on: 0, now: [] }) + t.typ('t14', 108, y(0), W - 24, '$ kubectl rollout restart deployment/bookshop', { on: 1, now: ['1@command'], wait: '@sam' }, L(1, '@uses', 0), 44) + ln(1, 'deployment.apps/bookshop restarted', { on: 2, now: [], wait: 0 });
    s += ln(2, '$ kubectl exec deployment/bookshop \\', { on: 5, now: ['5@asks'], wait: '@asks' }) + ln(3, '    -- python delivery.py 20', { on: 5, now: ['5@asks'], wait: '@asks' }) + ln(4, ' 20 times  Delivery: ' + k.GRN('6 euros'), { on: 5, now: ['5@answers'], wait: '@answers' });
    s += k.tpl(TX, 112, 294, 228, 'Pod template', [['bookshop:1.4', '', { on: 0 }], ['shop-config', '', { on: 0 }], ['+ restartedAt', '', { on: 2, wait: '@time', now: ['2@time', '3@different'] }, '#2F7D55']], { on: 0, now: ['2@pod', '3@template'] }) + t.txt(TX + 44, 322, 'the current time', { on: 2, wait: '@current' }, { s: 'font-size:21px;font-weight:600;fill:#2F7D55' });
    s += k.cfg('c14', 96, PY + 30, 296, { vals: [6] }, { on: 0, now: ['4@settings', '6@list'] }) + [0, 1, 2, 3].map(function (i) { return k.hole42(px(i), PY, PW, PH, { on: 0, now: [] }); }).join('');
    s += part(k.shop('p14', [['fjmjn', 0], ['sdfj2', 1], ['fmfc7', 2], ['25x9g', 3], ['v9bdx', 0], ['vk2dd', 1]].map(function (q) { return { x: px(q[1]), y: PY, n: q[0] }; }), { w: PW, h: PH, use: ['4', '6', 't'] }), KP({ on: 0, now: ['1@copies', '6@copies'] }));
    s += k.grid(100, 566, 20, 20, 36, k.PC[6], { on: 5, off: 6, wait: '@twenty#2' }) + t.txt(850, 592, 'Twenty answers, one price', { on: 5, off: 6, wait: '@one' }, { s: 'font-size:25px;font-weight:650;fill:#2F7D55' });
    s += k.duoI('configmap', 96, 546, 500, 'kubectl apply', 'For the list', { on: 6, now: ['6@apply'], wait: '@apply' }, {}, { on: 6, wait: '@list' }) + part('<path class="own" d="M604,593 H676" stroke="#3F8F5F" stroke-width="7" stroke-linecap="round"/><circle class="own" cx="640" cy="593" r="19" fill="#3F8F5F"/>' + tx(640, 602, '+', 28, 'middle', 750, '#fff'), KP({ on: 6, wait: '@restart' })) + k.duoI('restart', 684, 546, 500, 'kubectl rollout restart', 'For the copies', { on: 6, now: ['6@restart'], wait: '@restart' }, {}, { on: 6, wait: '@copies' });
    return k.typed({ s: s, dy: 0, go: k.each42(6, function (n, mv) { var u;
      if (n === 3) { u = L(3, '@new', 0); k.shopTo('p14', mv, '446...', [[u, '446t..'], [u + 900, '4466..'], [Math.max(u + 1300, L(3, '@other', 0) - 200), '.466..']]); }
      else if (n === 4) { u = L(4, '@new', 0); k.shopTo('p14', mv, '.466..', [[u, '.466t.'], [u + 800, '.4666.'], [u + 1100, '..666.'], [u + 1600, '..666t'], [u + 2400, '..6666'], [u + 2700, '...666']]); }
      else k.shopTo('p14', false, n < 3 ? '446...' : '...666'); }) }, 6);
  };

  // the test copy with its folder and its variable (steps 15 and 16). fv, ev: the values that can stand in them
  var test = function (id, fv, ev, w) {
    var X = 470, s = part('<rect class="hl" x="' + (X - 7) + '" y="105" width="728" height="294" rx="25"/>' + k.podOpen(X, 112, 714, 280, 'bookshop-file', {}), KP({ on: 0, now: w.pod }));
    s += k.folder(X + 18, 170, 392, 208, '/settings', w.folder);
    [['DELIVERY_PRICE', fv], ['BASKET_HOST', ['basket']], ['PRICES_URL', ['http://prices']]].forEach(function (q, i) { s += k.file42(id + 'f' + i, X + 28, 218 + i * 52, 372, q[0], q[1], w.files[i]); });
    return s + k.env(id + 'e', X + 430, 240, 'DELIVERY_PRICE', ev, w.env, { z: 21 });
  };

  S[15] = function () {
    var s = '', D1 = function (i, n) { return { on: 2, now: i ? [] : ['2@file', '3@file'], wait: i ? L(2, '@name', 0) + i * 300 : '@name' }; }, F, Y = k.Y;
    s += k.one(96, 112, 340, 'namespace', 'Namespace: test', { on: 1, now: ['1@namespace'], wait: '@second' }, { h: 58 }) + k.cfg('c15', 96, 190, 340, { vals: [4], rows: k.R3 }, { on: 0, now: ['2@configmap', '4@outside'] });
    s += test('t5', [4], [4], { pod: ['1@copy', '4@container'], folder: { on: 2, now: ['2@folder'], wait: '@folder' }, files: [0, 1, 2].map(function (i) { return D1(i); }), env: { on: 5, now: ['5@variable'], wait: '@variable' } });
    s += t.txt(827, 262, 'One copy, only for the test', { on: 1, off: '2@folder', wait: '@one' }, { a: 'middle', s: 'font-size:24px;font-weight:650' });
    s += t.ar('M442,250 H468', [480, 250], { on: 2, now: [], wait: '@comes' }, '#4F7DB8');
    s += k.duoI('restart', 96, 420, 570, 'Must it be a new start?', 'Sam tries the second way', { on: 1, off: 4, now: ['1@start'], wait: '@new' }, {}, { on: 1, off: 4, wait: '@sam' }) + k.duoI('document', 96, 538, 570, 'Each name is a file', 'Each value is the text in it', { on: 2, off: 4, now: ['2@name'], wait: '@name' }, {}, { on: 2, off: 4, wait: '@value' });
    s += k.duo(690, 538, 494, 'DELIVERY_PRICE', 'One character: 4', { on: 3, off: 4, now: [], wait: '@file' }, NAVY, 0, { on: 3, off: 4, wait: '@character' });
    F = ['          ' + Y('volumeMounts'), '            - ' + Y('name', D.s('settings')), '              ' + Y('mountPath', D.s('/settings')), '      ' + Y('volumes'), '        - ' + Y('name', D.s('settings')), '          ' + Y('configMap'), '            ' + Y('name', D.s('shop-config'))];
    s += t.ide(96, 408, 570, 232, 'bookshop-file.yaml', { on: 4, now: [], wait: 0 }) + F.map(function (q, i) { return t.src(108, 464 + i * 27, 546, 24 + i, q, { on: 4, now: i === 2 ? ['4@container'] : i > 4 ? ['4@outside'] : [], wait: 100 }); }).join('');
    s += k.duoI('volume', 690, 420, 494, 'Mounted file', 'In the container, from outside', { on: 4, now: ['4@mounted'], wait: '@mounted' }, {}, { on: 4, wait: '@outside' }) + k.duoI('test', 690, 538, 494, 'The price, two times', 'As a variable, and as a file', { on: 5, now: ['5@two'], wait: '@two' }, {}, { on: 5, wait: '@variable' });
    return { s: s, dy: 0, go: k.each42(5, function () {}) };
  };

  S[16] = function () {
    k.dir = 'bookshop-shop';
    var s = '', Z = { on: 0, now: [] }, ln = function (i, q, o, b) { return t.cmd(108, 478 + i * 29, 546, q, Object.assign({ now: [] }, o), b); };
    s += k.cfg('c16', 96, 112, 340, { vals: [4, 6] }, { on: 0, now: ['1@four'] });
    s += test('t6', [4, 6], [4], { pod: ['3@same'], folder: { on: 0, now: [] }, files: [{ on: 0, now: ['2@file'] }, Z, Z], env: { on: 0, now: ['3@variable'] } });
    s += part('<rect class="hl" x="90" y="242" width="352" height="156" rx="18"/><rect class="sheet" x="96" y="248" width="340" height="144" rx="13"/>' + k.known('kubelet', 142, 296, 62) + tx(188, 282, 'kubelet', 24, 0, 650) + tx(188, 311, 'Looks at the list', 22) + tx(188, 338, 'from time to time', 22), KP({ on: 2, now: ['2@kubelet'], wait: '@kubelet' })) + t.txt(116, 380, 'After about one minute', { on: 2, wait: '@minute' }, { s: 'font-size:22px;font-weight:700' });
    s += k.one(96, 248, 340, 'schedule', 'Sam only waits', { on: 1, off: 2, now: ['1@waits'], wait: '@waits' }, { h: 64 });
    s += t.ar('M442,234 H472', [484, 234], { on: 2, now: [], wait: '@after' }, '#4F7DB8') + t.txt(920, 306, 'The same container', { on: 3, wait: '@same' }, { s: 'font-size:23px;font-weight:650' }) + t.txt(920, 338, 'No new start', { on: 3, wait: '@no' }, { s: 'font-size:23px;font-weight:600' });
    s += t.term(96, 412, 570, 228, 'Terminal of Sam', { on: 3, now: [], wait: 0 }) + ln(0, '$ kubectl exec -n test \\', { on: 3, wait: 100 }) + ln(1, '    deployment/bookshop-file \\', { on: 3, wait: 100 }) + ln(2, '    -- python look.py', { on: 3, wait: 100 }) + ln(3, 'environment: <tspan fill="#F0C079" font-weight="700">4</tspan>', { on: 3, now: ['3@variable'], wait: '@variable' }) + ln(4, 'file:        <tspan fill="#8DBBFF" font-weight="700">6</tspan>', { on: 3, wait: '@variable' }) + ln(5, 'page:        Delivery: <tspan fill="#8DBBFF" font-weight="700">6 euros</tspan>', { on: 3, now: ['4@page'], wait: '@variable' });
    s += k.page42('g16', 690, 412, 494, [6], { on: 4, now: ['4@page'], wait: '@page' }, { h: 104, head: 'This app opens the file for each page' }) + k.page42('h16', 690, 536, 494, [4], { on: 5, now: ['5@app'], wait: '@app' }, { h: 104, head: 'Another app read its file one time' });
    return { s: s, dy: 0, go: k.each42(5, function (n, mv) { k.cfgTo('c16', mv && n === 1, n < 1 || (mv && n === 1) ? 4 : 6, n === 1 && mv ? [[L(1, '@six', 0), 6]] : []); k.fileTo('t6f0', mv && n === 2, n < 2 || (mv && n === 2) ? 4 : 6, n === 2 && mv ? [[L(2, '@minute', 0) + 300, 6]] : []); }) };
  };
})();
