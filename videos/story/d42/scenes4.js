/* Steps 17 to 21: a new name for each change, a list that is not there, the Secret, base64, what protects a password. The lines of the terminals are from the real run (redo/brief/runs/d42/film.log). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mn = k.mn, C = k.C, NAVY = k.NAVY, D = k.tokd, Y = k.Y, GOOD = '#2F7D55', BAD = '#8E3A26', DOTS = '••••••';
  var B = function (c) { return { s: 'font-size:24px;font-weight:650' + (c ? ';fill:' + c : '') }; };

  // a rollout in the four places: a new copy starts, runs, and then an old one goes
  var ROLL5 = ['666s.....', '6665.....', '.665.....', '.665s....', '.6655....', '..655....', '..655s...', '..6555...', '...555...'], ROLL6 = ['...555t..', '...5556..', '....556..', '....556t.', '....5566.', '.....566.', '.....566t', '.....5666', '......666'], roll = function (u, A) { return A.map(function (q, i) { return [u + Math.floor(i / 3) * 760 + [0, 400, 520][i % 3], q]; }); };

  S[17] = function () {
    var s = '', X = 456, PW = 173, G = 12, px = function (i) { return X + i * (PW + G); }, PY = 330, PH = 170, y = function (i) { return 184 + i * 36; }, F = k.FSHOP(), F2 = k.FSHOP('shop-config-2'), RX = 966;
    s += k.cfg('a17', 96, 112, 340, { vals: [6] }, { on: 0, now: ['2@old', '5@old'] }) + k.cfg('b17', 96, 244, 340, { vals: [5], name: 'shop-config-2' }, { on: 2, now: ['2@second'], wait: '@second' }) + t.txt(266, 396, 'The old list stays', { on: 2, wait: '@old' }, Object.assign({ a: 'middle' }, B()));
    s += k.duoI('schedule', X, 112, 728, 'Next week', 'The plan: an offer with 5 euros', { on: 1, off: 3, now: ['1@week'], wait: 0 }, {}, { on: 1, off: 3, wait: '@five' });
    s += t.ide(X, 112, 494, 196, 'bookshop.yaml', { on: 3, now: ['3@deployment'], wait: 0 }) + [2, 3].map(function (i) { return t.src(X + 12, y(i - 2), 470, 20 + i, F[i], { on: 3, now: [], wait: 100 }); }).join('');
    s += t.src(X + 12, y(2), 470, 24, F[4], { on: 3, off: '3@name', now: [], wait: 100 }) + t.src(X + 12, y(2), 470, 24, F2[4], { on: 3, off: '5@undo', now: ['3@name'], wait: '@name' }, 'add') + t.src(X + 12, y(2), 470, 24, F[4], { on: 5, now: ['5@old'], wait: '@undo+200' });
    s += k.duo(RX, 112, 218, 'New name', 'New copies', { on: 4, off: '5@undo', now: ['4@template'], wait: '@template' }, C.OK, 0, { on: 4, off: '5@undo', wait: '@new' }) + k.duo(RX, 112, 218, 'Undo', 'The old name', { on: 5, now: ['5@undo'], wait: '@undo+200' }, NAVY, 0, { on: 5, wait: '@name' }) + t.txt(RX + 109, 250, 'No restart', { on: 4, off: '5@undo', wait: '@without' }, Object.assign({ a: 'middle' }, B(GOOD))) + t.txt(RX + 109, 250, 'The old price', { on: 5, wait: '@price' }, Object.assign({ a: 'middle' }, B(GOOD)));
    s += [0, 1, 2, 3].map(function (i) { return k.hole42(px(i), PY, PW, PH, { on: 0, now: [] }); }).join('') + part(k.shop('p17', [0, 1, 2, 3, 0, 1, 2, 3, 0].map(function (q, i) { return { x: px(q), y: PY, n: 'copy ' + (i % 3 + 1) }; }), { w: PW, h: PH, use: ['5', '6', 's', 't'] }), KP({ on: 0, now: ['4@copies'] }));
    s += k.one(X, 540, 728, 'configmap', 'A safer way: a new name for each change', { on: 1, off: 6, now: ['1@safer'], wait: '@safer' }, { h: 64, z: 24 });
    s += k.field(96, 520, 1088, 120, { on: 6, now: [], wait: 0 }, { c: '#FBF3EE', s: '#C98F80', dash: 1 }) + t.txt(124, 572, 'One list for all changes', { on: 6, wait: '@one' }, B()) + part(mn(124, 610, 'shop-config', 21, 0, 600), KP({ on: 6, wait: '@one' })) + part(k.val(530, 580, 6, 54) + '<path d="M440,604 L536,556" stroke="#B4553F" stroke-width="6" stroke-linecap="round"/>', KP({ on: 6, wait: '@all' })) + t.ar('M552,580 H600', [612, 580], { on: 6, now: [], wait: '@changes' }, '#5F6F8C') + part(k.val(706, 580, 5, 54), KP({ on: 6, wait: '@changes' }));
    s += part(tx(764, 572, 'Undo', 24, 0, 650) + tx(764, 604, 'finds only', 22), KP({ on: 6, wait: '@undo' })) + part(k.price(976, 580, 5, 56) + k.xmark(1090, 580), KP({ on: 6, wait: '@only' }));
    return { s: s, dy: 0, go: k.each42(6, function (n, mv) { var u;
      if (n === 4) { u = L(4, '@different', 0) + 200; k.shopTo('p17', mv, '666......', roll(u, ROLL5)); }
      else if (n === 5) { u = L(5, '@undo', 0) + 300; k.shopTo('p17', mv, '...555...', roll(u, ROLL6)); }
      else k.shopTo('p17', false, n < 4 ? '666......' : '......666'); }) };
  };

  S[18] = function () {
    k.dir = 'bookshop-shop';
    var s = '', W = 800, y = function (i) { return 180 + i * 32; }, ln = function (i, q, o, b) { return t.cmd(108, y(i), W - 24, q, Object.assign({ now: [] }, o), b); }, RX = 916, PW = 263, px = function (i) { return 96 + i * (PW + 12); }, PY = 392, PH = 176, OK = k.GRN('Running');
    s += t.term(96, 112, W, 258, 'Terminal of Sam', { on: 0, now: [] }) + ln(0, '$ kubectl apply -f bookshop.yaml', { on: 1, off: 2, now: ['1@sends'], wait: 0 }) + ln(1, 'deployment.apps/bookshop configured', { on: 1, off: 2, wait: '@file' });
    s += ln(0, '$ kubectl get pods -l app=bookshop', { on: 2, off: 4, wait: 100 }) + ln(1, 'NAME                        READY   STATUS', { on: 2, off: 4, wait: 200 }) + ln(2, 'bookshop-56f6f7b5b-hgsxm    0/1     ' + k.RED('CreateContainerConfigError'), { on: 2, off: 4, now: ['2@status'], wait: 200 }, 1) + ['25x9g', 'v9bdx', 'vk2dd'].map(function (q, i) { return ln(3 + i, 'bookshop-6d8f697cdf-' + q + '   1/1     ' + OK, { on: 2, off: 4, now: ['3@three'], wait: 200 }); }).join('');
    s += ln(0, '$ kubectl describe pod bookshop-56f6f7b5b-hgsxm', { on: 4, off: 5, now: ['4@kubectl'], wait: '@kubectl' }) + ln(1, '...', { on: 4, off: 5, wait: '@gives' }) + ln(2, 'Warning  Failed  kubelet', { on: 4, off: 5, wait: '@gives' }) + ln(3, k.RED('Error: configmap "shop-config-2" not found'), { on: 4, off: 5, now: ['4@reason'], wait: '@gives' }, 1);
    s += ln(0, '$ kubectl apply -f shop-config-2.yaml', { on: 5, now: ['5@sends'], wait: 100 }) + ln(1, 'configmap/shop-config-2 created', { on: 5, wait: '@list' }) + ln(2, '$ kubectl rollout undo deployment/bookshop', { on: 6, now: ['6@undo'], wait: '@uses' }) + ln(3, 'deployment.apps/bookshop rolled back', { on: 6, wait: '@undo+300' });
    s += k.cfg('a18', RX, 112, 268, { vals: [6] }, { on: 0, now: ['6@six'] }) + part('<rect class="own" x="' + RX + '" y="246" width="268" height="112" rx="13" fill="#fff" fill-opacity=".7" stroke="#B4553F" stroke-width="2.200" stroke-dasharray="9 7"/>' + mn(RX + 134, 294, 'shop-config-2', 22, 'middle', 700, BAD) + tx(RX + 134, 330, 'Not there', 23, 'middle', 600, BAD), KP({ on: 1, off: '5@list', now: [], wait: '@forgets' })) + k.cfg('b18', RX, 246, 268, { vals: [5], name: 'shop-config-2' }, { on: 5, now: ['5@list'], wait: '@list' });
    s += [0, 1, 2, 3].map(function (i) { return k.hole42(px(i), PY, PW, PH, { on: 0, now: [] }); }).join('') + part(k.shop('p18', [['25x9g', 0], ['v9bdx', 1], ['vk2dd', 2], ['hgsxm', 3], ['4sdbg', 0], ['hnvlr', 1], ['new copy', 2], ['new copy', 3], ['new copy', 0]].map(function (q) { return { x: px(q[1]), y: PY, n: q[0] }; }), { w: PW, h: PH, use: ['5', '6', 's', 't', 'w'] }), KP({ on: 0, now: ['3@copies', '2@copy'] }));
    s += k.one(96, 584, 1088, 'phone', 'Customers see 6 euros, as before', { on: 3, off: 5, now: ['3@customer'], wait: '@customer' }, { h: 56 }) + k.one(96, 584, 1088, 'phone', 'Customers see 5 euros', { on: 5, off: '6@offer', now: [], wait: '@five+600' }, { h: 56 }) + k.one(96, 584, 1088, 'schedule', 'Too early: the offer starts next week', { on: 6, off: '6@price', now: ['6@offer'], wait: '@offer' }, { h: 56 }) + k.one(96, 584, 1088, 'pod', 'Each new copy has 6 euros again', { on: 6, now: ['6@six'], wait: '@six' }, { h: 56 });
    return { s: s, dy: 0, go: k.each42(6, function (n, mv) { var u;
      if (n === 2) k.shopTo('p18', mv, '666......', [[L(2, '@new', 0), '666w.....']]);
      else if (n === 5) { u = L(5, '@starts', 0) - 200; k.shopTo('p18', mv, '666w.....', roll(u, ROLL5)); }
      else if (n === 6) { u = L(6, '@undo', 0) + 300; k.shopTo('p18', mv, '...555...', [[u, '...555t..'], [u + 450, '...5556..'], [u + 600, '....556..'], [u + 1050, '....556t.'], [u + 1450, '....5566.'], [u + 1600, '.....566.'], [u + 2050, '.....566t'], [u + 2450, '.....5666'], [u + 2600, '......666']]); }
      else k.shopTo('p18', false, n < 2 ? '666......' : '666w.....'); }) };
  };

  S[19] = function () {
    k.dir = 'bookshop-shop';
    var s = '', PX = 540, PW = 404, SX = 976, y = function (i) { return 452 + i * 34; }, ln = function (i, q, o) { return t.cmd(108, y(i), 776, q, Object.assign({ now: [] }, o)); }, F = k.FSHOP(), PWD = ['PAYMENT_PASSWORD', DOTS];
    s += k.cfg('a19', 96, 112, 408, { vals: [6], kind: 'ConfigMap' }, { on: 0, now: ['5@configmap'] }) + k.cfg('b19', 96, 244, 408, { rows: [PWD], name: 'shop-payment', secret: 1, kind: 'Secret' }, { on: 2, now: ['2@secret', '5@secret'], wait: '@secret' });
    s += part('<rect class="hl" x="' + (PX - 7) + '" y="105" width="' + (PW + 14) + '" height="258" rx="25"/>' + k.podOpen(PX, 112, PW, 244, 'bookshop', {}), KP({ on: 0, now: ['1@shop', '4@shop'] })) + k.env('e19', PX + 22, 200, 'DELIVERY_PRICE', [6], { on: 0, now: [] }, { z: 21 }) + part(k.podHole(PX + 22, 277, 350, 46), KP({ on: 1, off: '4@name', now: [], wait: '@one' })) + k.env('f19', PX + 22, 300, 'PAYMENT_PASSWORD', [DOTS], { on: 4, now: ['4@secret'], wait: '@name' }, { z: 21, c: function () { return '#A0587A'; } });
    s += part('<rect class="hl" x="' + (SX - 6) + '" y="106" width="220" height="256" rx="20"/><rect class="sheet" x="' + SX + '" y="112" width="208" height="244" rx="14"/>' + k.known('cost', SX + 104, 172, 66) + tx(SX + 104, 238, 'Payment', 24, 'middle', 650) + tx(SX + 104, 268, 'service', 24, 'middle', 650), KP({ on: 1, now: ['1@payment'], wait: '@password' })) + t.txt(SX + 104, 322, 'Password?', { on: 1, off: '4@name', wait: '@password' }, Object.assign({ a: 'middle' }, B('#A0587A')));
    s += t.ar('M506,190 H550', [560, 190], { on: 0, now: [] }, '#4F7DB8') + t.ar('M506,300 H550', [560, 300], { on: 4, now: [], wait: '@name' }, '#A0587A');
    s += t.term(96, 384, 800, 186, 'Terminal of Sam', { on: 3, off: 4, now: ['3@makes'], wait: 0 }) + ln(0, '$ kubectl create secret generic shop-payment \\', { on: 3, off: 4, now: ['3@makes'], wait: 100 }) + ln(1, '    --from-env-file=payment.env', { on: 3, off: 4, now: ['3@file'], wait: '@file' }) + ln(2, 'secret/shop-payment created', { on: 3, off: 4, wait: '@laptop' });
    s += k.field(916, 384, 268, 186, { on: 3, off: 4, now: ['3@file#2'], wait: '@file' }) + part(k.known('source', 954, 426, 42) + mn(984, 434, 'payment.env', 21, 0, 650) + tx(938, 486, 'On the laptop of Sam', 22), KP({ on: 3, off: 4, wait: '@file' })) + t.txt(938, 532, 'Not in Git', { on: 3, off: 4, wait: '@git' }, B(GOOD));
    s += t.ide(540, 384, 644, 252, 'bookshop.yaml', { on: 4, now: [], wait: 0 }) + [2, 3, 4, 5, 6].map(function (i, j) { return t.src(552, 454 + j * 36, 620, 20 + i, F[i], { on: 4, now: j > 2 ? ['4@secret'] : j ? [] : ['4@envfrom'], wait: j > 2 ? '@then' : 100 }, j > 2 ? 'add' : 0); }).join('');
    s += k.duo(96, 384, 408, 'The same way: envFrom', 'Then the name of the Secret', { on: 4, now: ['4@same'], wait: '@same' }, C.GR, 0, { on: 4, wait: '@name' }) + k.duoI('secret', 96, 504, 408, 'Secret, shop-payment', 'Is the password safe now?', { on: 5, now: ['5@how'], wait: '@but' }, {}, { on: 5, wait: '@how' });
    return { s: s, dy: 0, go: k.each42(5, function () {}) };
  };

  S[20] = function () {
    k.dir = 'bookshop-shop';
    var s = '', V = 'Ymx1ZS10ZWFwb3QtNw==', y = function (i) { return 180 + i * 33; }, ln = function (i, q, o, b) { return t.cmd(108, y(i), 1064, q, Object.assign({ now: [] }, o), b); }, BY = 366, box = function (x, w, head, v, c, o, o2) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (BY - 6) + '" width="' + (w + 12) + '" height="112" rx="18"/><rect class="sheet" x="' + x + '" y="' + BY + '" width="' + w + '" height="100" rx="12"/>' + tx(x + 24, BY + 34, head, 22, 0, 650, '#5B6B85'), KP(o)) + part(mn(x + 24, BY + 75, v, 29, 0, 700, c), KP(o2)); };
    s += t.term(96, 112, 1088, 234, 'Terminal of Sam', { on: 0, now: [] }) + ln(0, '$ kubectl get secret shop-payment -o yaml', { on: 1, now: ['1@reads'], wait: 100 }) + ln(1, 'data:', { on: 1, wait: '@cluster' }) + ln(2, '  PAYMENT_PASSWORD: <tspan fill="#E7A9C8" font-weight="700">' + V + '</tspan>', { on: 1, now: ['1@password'], wait: '@cluster' });
    s += t.typ('t20', 108, y(3), 1064, '$ echo Ymx1ZS10ZWFwb3QtNw== | base64 --decode', { on: 3, now: ['3@command'], wait: 0 }, 250, 44) + ln(4, k.RED('blue-teapot-7'), { on: 3, now: ['3@password'], wait: '@there' }, 1);
    s += box(724, 460, 'base64', V, '#A0587A', { on: 1, now: ['2@base64'], wait: '@looks' }, { on: 1, wait: '@looks' }) + box(96, 392, 'The password', 'blue-teapot-7', '#A03E28', { on: 3, now: [], wait: '@there' }, { on: 3, wait: '@there' });
    s += k.duo(96, 366, 560, 'Each text, in simple signs', 'A to Z, a to z, 0 to 9, and + / =', { on: 2, off: 3, now: ['2@writes'], wait: '@writes' }, NAVY, 0, { on: 2, off: 3, wait: '@letters' });
    s += t.ar('M712,' + (BY + 30) + ' H508', [496, BY + 30], { on: 3, now: [], wait: '@there' }, '#A0587A', { a: 180 }) + t.ar('M500,' + (BY + 72) + ' H704', [716, BY + 72], { on: 4, now: [], wait: '@way' }, '#A0587A');
    // no lock, no key
    s += part(k.known('key', 132, 522, 46, { state: 'off' }) + '<path d="M108,546 L156,498" stroke="#B4553F" stroke-width="5" stroke-linecap="round"/>' + tx(172, 531, 'No key needed', 25, 0, 650), KP({ on: 4, wait: '@key' })) + part(k.lock(748, 520, 1.250, '#9AA5B8') + '<path d="M724,546 L772,498" stroke="#B4553F" stroke-width="5" stroke-linecap="round"/>' + tx(790, 531, 'A way to write, not a lock', 25, 0, 650), KP({ on: 4, wait: '@lock' }));
    s += k.field(96, 566, 1088, 74, { on: 5, now: [], wait: 0 }, { c: '#FBF3EE', s: '#C98F80' }) + part(k.known('person', 138, 603, 46) + tx(174, 611, 'Can read the Secret', 25, 0, 650), KP({ on: 5, wait: '@secret' })) + t.ar('M450,603 H548', [560, 603], { on: 5, now: [], wait: '@can#2' }, '#B4553F') + part(tx(586, 611, 'Can read the password:', 25, 0, 650, BAD) + mn(880, 612, 'blue-teapot-7', 26, 0, 700, '#A03E28'), KP({ on: 5, wait: '@password' }));
    s = s.replace(/Nw==/g, 'Nw' + k.apart('=='));      // two signs, as they are typed
    return k.typed({ s: s, dy: 0 }, 5);
  };

  S[21] = function () {
    k.dir = 'bookshop-shop';
    var s = '', X = [96, 467, 838], W = 346, TY = 112, H = 338, BY = 470, HEAD = ['Few readers', 'A locked store', 'Not in Git'], ON = [2, 3, 5], WD = ['@first', '@second', '@third'];
    X.forEach(function (x, i) { s += k.field(x, TY, W, H, { on: 1, now: [ON[i] + WD[i]].concat(i === 1 ? ['4@encryption'] : []), wait: i ? L(1, '@three', 0) + i * 260 : '@three' }) + k.num(x + 32, TY + 34, i + 1, { on: 1, wait: i ? L(1, '@three', 0) + i * 260 : '@three' }) + t.txt(x + 58, TY + 43, HEAD[i], { on: ON[i], wait: WD[i] }, { s: 'font-size:26px;font-weight:700' }); });
    X.forEach(function (x, i) { s += part(k.lock(x + W / 2, TY + 186, 2.6, '#9AA5B8'), KP({ on: 1, off: ON[i] + WD[i], now: [], wait: L(1, '@protect', 0) + i * 260 })); });
    // the support team in front of two lists
    s += part(k.known('person', X[0] + 60, 226, 66) + tx(X[0] + 106, 234, 'Support team', 24, 0, 650), KP({ on: 2, wait: '@support' }));
    var it = function (y, icon, a, b, good, o, o2) { return part('<rect class="own" x="' + (X[0] + 20) + '" y="' + y + '" width="' + (W - 40) + '" height="68" rx="12" fill="' + (good ? '#E9F2EC' : '#F6EEF2') + '" stroke="' + (good ? '#7FA487' : '#A0587A') + '" stroke-width="1.800"/>' + k.known(icon, X[0] + 54, y + 34, 40) + tx(X[0] + 84, y + 42, a, 24, 0, 650), KP(o)) + part(good ? k.tick(X[0] + W - 50, y + 34) : k.lock(X[0] + W - 52, y + 30, 1.150, '#3F8F5F'), KP(o2)); };
    s += it(278, 'configmap', 'ConfigMaps', '', 1, { on: 2, wait: '@configmaps' }, { on: 2, wait: '@configmaps' }) + it(358, 'secret', 'Secrets', '', 0, { on: 2, wait: '@secrets' }, { on: 2, wait: '@secrets' });
    // etcd and its disk
    var DX = X[1] + W / 2, disk = function (c, st) { return '<g class="own"><path d="M' + (DX - 140) + ',306 V408 a140,22 0 0 0 280,0 V306" fill="' + c + '" stroke="' + st + '" stroke-width="2.200"/><ellipse cx="' + DX + '" cy="306" rx="140" ry="22" fill="#fff" stroke="' + st + '" stroke-width="2.200"/></g>'; };
    s += part(k.known('etcd', X[1] + 60, 226, 66) + tx(X[1] + 106, 222, 'etcd', 24, 0, 650) + tx(X[1] + 106, 252, 'The store', 22), KP({ on: 3, wait: '@store' }));
    s += part(disk('#F6E4DE', '#B4553F') + mn(DX, 378, 'blue-teapot-7', 26, 'middle', 700, '#A03E28'), KP({ on: 3, off: '4@mixes', now: [], wait: '@if' })) + part(disk('#DDEFE4', '#3F8F5F') + mn(DX, 364, 'k8s:enc:secretbox', 22, 'middle', 700, GOOD) + mn(DX, 394, '_eV.VX.u...a.Q', 22, 'middle', 600, '#5B6B85') + k.lock(X[1] + W - 46, 226, 1.300, '#3F8F5F'), KP({ on: 4, now: [], wait: '@mixes+200' }));
    // Git
    s += part(k.known('branch', X[2] + 60, 226, 66) + tx(X[2] + 106, 222, 'Git', 24, 0, 650) + tx(X[2] + 106, 252, 'Many readers', 22), KP({ on: 5, wait: '@git' }));
    [['payment.env', '@secret'], ['secret.yaml', '@file']].forEach(function (q, i) { var y = 278 + i * 80; s += part('<rect class="own" x="' + (X[2] + 20) + '" y="' + y + '" width="' + (W - 40) + '" height="68" rx="12" fill="#FBF0EC" stroke="#B4553F" stroke-width="2" stroke-dasharray="9 7"/>' + k.known('source', X[2] + 54, y + 34, 38, { state: 'off' }) + mn(X[2] + 84, y + 42, q[0], 22, 0, 650) + k.xmark(X[2] + W - 48, y + 34), KP({ on: 5, now: [], wait: q[1] })); });
    // below: what the commands and the disk say
    var ln = function (i, q, o) { return t.cmd(108, BY + 62 + i * 29, 1064, q, Object.assign({ now: [] }, o)); };
    s += t.term(96, BY, 1088, 170, 'Terminal of Sam', { on: 2, off: 3, now: [], wait: '@support' }) + ln(0, '$ kubectl auth can-i get configmaps --as=support', { on: 2, off: 3, wait: '@support' }) + ln(1, k.GRN('yes'), { on: 2, off: 3, now: ['2@configmaps'], wait: '@configmaps' }) + ln(2, '$ kubectl auth can-i get secrets --as=support', { on: 2, off: 3, wait: '@but' }) + ln(3, 'no', { on: 2, off: 3, now: ['2@secrets'], wait: '@secrets' });
    s += k.duoI('disk', 96, BY + 20, 532, 'With no lock', 'The password lies on the disk', { on: 3, off: 5, now: ['3@password'], wait: '@if' }, {}, { on: 3, off: 5, wait: '@readable' }) + k.duoI('etcd', 652, BY + 20, 532, 'Encryption at rest', 'Mix it with a key, then write it', { on: 4, off: 5, now: ['4@encryption'], wait: '@encryption' }, {}, { on: 4, off: 5, wait: '@before' });
    s += k.duoI('branch', 96, BY + 20, 1088, 'Each reader of the repository can decode it', 'base64 is not a lock', { on: 5, now: ['5@reader'], wait: '@each' }, {}, { on: 5, wait: '@decode' });
    return { s: s, dy: 0 };
  };
})();
