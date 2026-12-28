/* Steps 2 to 5: Sam asks each copy, the line of time, the restaurant, the restaurant beside the settings. The lines of the terminals are from the real run (redo/brief/runs/d42/film.log). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, C = k.C, NAVY = k.NAVY, P = PRO, Q = P.Q, E = 'cubic-bezier(.45,0,.2,1)';

  S[2] = function () {
    k.dir = 'bookshop-shop';
    var s = '', X = 400, W = 784, y = function (i) { return 178 + i * 32; }, cm = function (i, q, o) { return t.cmd(X + 12, y(i), W - 24, q, Object.assign({ now: [] }, o)); }, PY = 494;
    s += t.who('Sam', 236, 330, 2.2, { on: 0, now: ['1@sam'] });
    s += k.duoI('person', X, 112, W, 'Support team', 'Two prices for one delivery: 4 and 6 euros', { on: 1, off: 2, now: ['1@support'], wait: '@support' }, {}, { on: 1, off: 2, wait: '@two' });
    s += part(k.price(X + 200, 330, 4, 96) + k.price(X + 580, 330, 6, 96), KP({ on: 1, off: 2, now: [], wait: '@prices' }));
    s += part('<rect class="sheet" x="96" y="424" width="284" height="148" rx="12"/>' + k.known('person', 126, 456, 34) + tx(152, 464, 'Support team', 22, 0, 650) + tx(116, 506, 'Two prices for one', 22) + tx(116, 536, 'delivery: 4 and 6 euros', 22), KP({ on: 2, wait: 0 }));
    s += t.term(X, 112, W, 366, 'Terminal of Sam', { on: 2, now: ['2@three', '3@sam'], wait: 0 });
    ['$ kubectl get pods -l app=bookshop', 'NAME                        READY   STATUS', 'bookshop-7857677849-fjmjn   1/1     ' + k.GRN('Running'), 'bookshop-7857677849-fmfc7   1/1     ' + k.GRN('Running'), 'bookshop-7857677849-sdfj2   1/1     ' + k.GRN('Running')].forEach(function (q, i) { s += cm(i, q, { on: 2, off: '3@each', now: i > 1 ? ['2@healthy'] : i ? [] : ['2@three'], wait: i ? '@copies' : 200 }); });
    [['fjmjn', 4, 3, '@exec', 4, '@four'], ['fmfc7', 6, 4, '@second', 4, '@six'], ['sdfj2', 4, 4, '@third', 4, '@four#2']].forEach(function (q, i) { var c = i ? L(4, q[3], 0) - 300 : '@exec'; s += cm(i * 3, '$ kubectl exec bookshop-7857677849-' + q[0] + ' \\', { on: q[2], now: [q[2] + q[3]], wait: c }) + cm(i * 3 + 1, '    -- printenv DELIVERY_PRICE', { on: q[2], now: i ? [] : ['3@printenv'], wait: i ? c : '@printenv' }) + cm(i * 3 + 2, '<tspan fill="' + (q[1] === 4 ? '#F0C079' : '#8DBBFF') + '" font-weight="700">' + q[1] + '</tspan>', { on: 4, now: ['4' + q[5]], wait: q[5] }); });
    s += part(k.shop('sh2', [0, 1, 2].map(function (i) { return { x: X + i * 268, y: PY, n: ['fjmjn', 'fmfc7', 'sdfj2'][i] }; }), { w: 248, h: 148, use: ['4', '6'] }), KP({ on: 5, now: ['5@each'], wait: '@same' }));
    s += t.txt(236, 612, 'One image, three copies', { on: 5, wait: '@image' }, { a: 'middle', s: 'font-size:23px;font-weight:650' });
    return { s: s, dy: 0, go: k.each42(5, function () { k.shopTo('sh2', false, '464'); }) };
  };

  S[3] = function () {
    var s = '', AY = 306, X1 = 96, X2 = 1184, A = 330, B = 640, N = 1010, W = 150, G = 8, PY = 376, px = function (i) { return X1 + i * (W + G); }, NX = N - W / 2, o0 = { on: 0, now: [] };
    s += part('<path d="M' + X1 + ',' + AY + ' H' + X2 + ' m-12,-8 l12,8 l-12,8" fill="none" stroke="#8794AE" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>', KP(o0));
    var mark = function (x, a, o) { return part('<circle class="own" cx="' + x + '" cy="' + AY + '" r="11" fill="#fff" stroke="#46536E" stroke-width="4"/>' + tx(x, AY + 44, a, 24, 'middle', 700), KP(o)); };
    s += k.duoI('schedule', 96, 130, 620, 'Why are they different?', 'When did each copy start?', { on: 1, off: 2, now: ['1@why'], wait: 0 }, {}, { on: 1, off: 2, wait: '@looks' });
    s += mark(A, 'Last week', { on: 1, now: [], wait: '@time' }) + mark(B, 'Two days ago', { on: 2, now: [], wait: '@two' }) + mark(N, 'Last night', { on: 3, now: [], wait: '@last' });
    // the change
    s += part('<path d="M' + B + ',222 V' + (AY - 14) + '" stroke="#4F7DB8" stroke-width="2.600"/>', KP({ on: 2, now: [], wait: '@changed' })) + k.cfg('c3', B - 175, 112, 350, { vals: [4, 6] }, { on: 2, now: ['2@changed', '6@cluster'], wait: '@changed' });
    // the copies stand under the time of their start
    s += [0, 1, 2].map(function (i) { return k.hole42(px(i), PY, W, 160, { on: 1, now: [], wait: '@started' }); }).join('') + k.hole42(NX, PY, W, 160, { on: 3, now: [], wait: '@last' });
    s += part(k.shop('p3', [0, 1, 2].map(function (i) { return { x: px(i), y: PY, n: ['fjmjn', 'sdfj2', '676qj'][i] }; }).concat([{ x: NX, y: PY, n: 'fmfc7' }]), { w: W, h: 160, use: ['4', '6', 't'] }), KP({ on: 1, now: ['2@older', '3@third'], wait: '@copy' }));
    s += t.txt(N, 572, 'The new price', { on: 3, off: '5@depends', wait: '@price' }, { a: 'middle', s: 'font-size:23px;font-weight:650;fill:' + k.PC[6] });
    // what the customers saw
    s += part('<g class="own"><rect x="' + (B + 16) + '" y="' + (AY - 44) + '" width="' + (N - B - 32) + '" height="34" rx="9" fill="' + k.PC[4] + '"/></g>' + tx((B + N) / 2, AY - 20, 'All customers: 4 euros', 22, 'middle', 700, '#fff'), KP({ on: 4, now: [], wait: '@saw' }));
    s += part('<g class="own"><rect x="' + (N + 4) + '" y="' + (AY - 44) + '" width="84" height="34" rx="9" fill="' + k.PC[4] + '"/><rect x="' + (N + 90) + '" y="' + (AY - 44) + '" width="84" height="34" rx="9" fill="' + k.PC[6] + '"/></g>' + tx(N + 46, AY - 20, '4', 24, 'middle', 700, '#fff') + tx(N + 132, AY - 20, '6', 24, 'middle', 700, '#fff'), KP({ on: 5, now: [], wait: '@night' }));
    // three customers, one after the other
    [[px(0) + W / 2, 4, 0], [N, 6, 1], [px(1) + W / 2, 4, 2]].forEach(function (q) { s += part('<path d="M' + q[0] + ',566 v-20 m-7,8 l7,-8 l7,8" fill="none" stroke="#5F6F8C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' + k.known('phone', q[0] - 54, 598, 34) + k.price(q[0] + 20, 598, q[1], 36), KP({ on: 5, now: [], wait: L(5, '@depends', 0) + q[2] * 480 })); });
    s += part('<path d="M' + (B - 184) + ',170 H' + (A - 40) + ' V' + (AY - 26) + '" fill="none" stroke="#B4553F" stroke-width="3.400" stroke-dasharray="9 8"/><g class="own"><circle cx="' + (A - 40) + '" cy="170" r="30" fill="#B4553F"/></g>' + tx(A - 40, 184, '?', 40, 'middle', 750, '#fff') + tx(A - 84, 178, 'Why not here?', 23, 'end', 650, '#8E3A26'), KP({ on: 6, now: [], wait: '@why' }));
    return { s: s, dy: 0, go: k.each42(6, function (n, mv) {
      k.cfgTo('c3', mv && n === 2, n < 2 ? 4 : n > 2 ? 6 : 4, n === 2 ? [[L(2, '@price', 0) + 300, 6]] : []);
      if (n === 3) k.shopTo('p3', mv, '444.', [[L(3, '@went', 0), '44..'], [L(3, '@new', 0), '44.t'], [L(3, '@price', 0) - 200, '44.6']]); else k.shopTo('p3', false, n < 3 ? '444.' : '44.6');
    }) };
  };

  // the restaurant at the left, the office with the book and the printer at the right of it
  var place = function (id, X, Y, f, o) {
    var at = function (x, y, z, u, v, h) { var q = Q(0, 0, u, v, h || 0); return [x + z * q[0], y + z * q[1]]; }, R = { a: function (u, v, h) { return at(X, Y, f, u, v, h); }, OX: X + 254 * f, OY: Y + 60 * f }, d = k.draw, tb, bk, pr, gs, wt;
    R.o = function (u, v, h) { return at(R.OX, R.OY, f, u, v, h); }; tb = R.a(20, -34); gs = R.a(-24, -30); wt = R.a(-26, 40); bk = R.o(-20, 6, 30); pr = R.o(22, 6, 30);
    R.s = part(d('SoupRoom', X, Y, f) + '<g id="' + id + 'b-4">' + d('SoupBoard', X, Y, f, { v: 4 }) + '</g><g id="' + id + 'b-6" opacity="0">' + d('SoupBoard', X, Y, f, { v: 6 }) + '</g>', KP({ on: 0, now: [] }))
      + part('<g id="' + id + 'w">' + d('Figure', wt[0], wt[1], f * .92, { pose: 'stand', who: 'work2', nr: 1 }) + '</g>', KP({ on: 0, now: [] }))
      + part(d('Seated', gs[0], gs[1], f * .95, { who: k.CAST.Alice }) + d('CafeTable', tb[0], tb[1], f, {}) + d('Dish', tb[0] - 8 * f, tb[1] - 29 * f, f * .7, { dish: 'soup' }), KP({ on: 0, now: [] }))
      + part(d('SoupOffice', R.OX, R.OY, f) + d('SoupDesk', R.OX, R.OY, f) + d('CashBook', bk[0], bk[1], f, { s: 1.15 }) + d('OldPrinter', pr[0], pr[1], f * .72, {}), KP({ on: 0, now: [] }));
    R.menu = [tb[0] + 13 * f, tb[1] - 28 * f]; R.book = bk; R.print = pr; R.board = R.a(-50, 70, 60); R.wt = wt; R.gs = gs; R.f = f; return R;
  };
  // a large sheet with one line of prices. y: its upper edge; vals as in k.cfg
  var IDS = {}, slip = function (id, x, y, w, name, icon, vals, o, dark) { IDS[id] = vals; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="18"/><rect ' + (dark ? 'class="own" fill="#33415F" stroke="#B99A78" stroke-width="6"' : 'class="sheet"') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="12"/>' + tx(x + 20, y + 34, name, 22, 0, 650, dark ? '#D9E1F0' : '#5B6B85') + tx(x + 20, y + 74, 'Soup', 30, 0, 700, dark ? '#fff' : 0) + vals.map(function (v, i) { return '<g id="' + id + '-' + v + '" opacity="' + (i ? 0 : 1) + '"><g class="own"><rect x="' + (x + w - 68) + '" y="' + (y + 40) + '" width="52" height="46" rx="12" fill="' + k.PC[v] + '"/></g>' + tx(x + w - 42, y + 75, v, 33, 'middle', 750, '#fff') + '</g>'; }).join(''), KP(o)); };
  var slipTo = function (id, mv, st, keys) { k.pick(id + '-', IDS[id], mv, st, keys); };

  S[4] = function () {
    var s = '', R = place('r4', 362, 378, 1.4), CX = 948, CW = 236;
    s += R.s;
    // the names of the places
    s += t.tag('Restaurant', 210, 566, { on: 1, now: ['1@restaurant'], wait: '@restaurant' }) + t.tag('Office', R.OX, 600, { on: 1, now: ['1@office'], wait: '@office' });
    s += part(k.label(462, 332, 'Waiter', [R.wt[0] - 26, R.wt[1] - 50]), KP({ on: 3, now: ['3@waiter'], wait: '@waiter' })) + part(k.label(250, 432, 'Guest', [R.gs[0] - 4, R.gs[1] - 4]), KP({ on: 4, now: [], wait: '@table' }));
    s += part('<g id="r4p">' + '<g class="own"><rect x="' + (R.print[0] - 24) + '" y="' + (R.print[1] - 78) + '" width="48" height="60" rx="5" fill="#fff" stroke="#46536E" stroke-width="2"/><path d="M' + (R.print[0] - 14) + ',' + (R.print[1] - 62) + ' h28 M' + (R.print[0] - 14) + ',' + (R.print[1] - 50) + ' h20 M' + (R.print[0] - 14) + ',' + (R.print[1] - 38) + ' h24" stroke="#6E86AB" stroke-width="3" stroke-linecap="round"/></g></g>', { on: 0, cls: 'keep' });
    s += part('<g class="own"><path d="M' + (R.menu[0] - 15) + ',' + (R.menu[1] + 4) + ' l11,-34 h26 l-9,36 z" fill="#fff" stroke="#46536E" stroke-width="2" stroke-linejoin="round"/><path d="M' + (R.menu[0]) + ',' + (R.menu[1] - 21) + ' h12 M' + (R.menu[0] - 3) + ',' + (R.menu[1] - 12) + ' h12" stroke="#6E86AB" stroke-width="2.600" stroke-linecap="round"/></g>', KP({ on: 2, now: [], wait: L(2, '@printed', 0) + 1000 }));
    s += slip('b4', CX, 112, CW, 'Book of prices', '', [4, 6], { on: 1, now: ['1@book', '2@book'], wait: '@book' }) + slip('m4', CX, 238, CW, 'Menu', '', [4, 6], { on: 2, now: ['2@menus', '4@menu', '5@again'], wait: '@menus' }) + slip('w4', CX, 364, CW, 'Chalk board', '', [4, 6], { on: 3, now: ['3@waiter'], wait: '@noon' }, 1);
    s += k.one(CX, 488, CW, 'schedule', 'Morning', { on: 2, off: 3, now: ['2@morning'], wait: '@morning' }, { h: 60 }) + k.one(CX, 488, CW, 'schedule', 'Noon', { on: 3, now: ['3@noon'], wait: '@noon' }, { h: 60 });
    s += t.txt(CX + CW / 2, 590, 'Printed again', { on: 5, wait: '@again' }, { a: 'middle', s: 'font-size:24px;font-weight:650;fill:#2F7D55' }) + t.txt(CX + CW / 2, 590, 'The menu is old', { on: 4, off: '5@only', wait: '@still' }, { a: 'middle', s: 'font-size:24px;font-weight:650;fill:#8E3A26' });
    var end = [R.menu[0] - R.print[0], R.menu[1] - R.print[1] + 34], fly = function (mv, at) { k.fly('r4p', mv, [[0, [0, 30], 0], [at, [0, 30], 0], [at + 160, [0, 10], 1, E], [at + 420, [0, 0], 1, E], [at + 1150, end, 1], [at + 1300, end, 0]]); };
    return { s: s, dy: 0, go: k.each42(5, function (n, mv) { var u;
      k.see('r4p', 0); if (mv && n === 2) fly(mv, L(2, '@printed', 0) - 100); if (mv && n === 5) fly(mv, Math.max(0, L(5, '@prints', 0) - 500));
      if (n === 3) { u = L(3, '@writes', 0); slipTo('b4', mv, 4, [[L(3, '@expensive', 0), 6]]); slipTo('w4', mv, 4, [[L(3, '@price', 0) + 100, 6]]); k.pick('r4b-', [4, 6], mv, 4, [[L(3, '@price', 0) + 100, 6]]); if (mv) k.fly('r4w', mv, [[0, [0, 0], 1, E], [Math.max(100, L(3, '@waiter', 0)), [0, 0], 1, E], [L(3, '@waiter', 0) + 700, [-42, -22], 1]]); else k.fly('r4w', false, [[0, [-42, -22], 1]]); }
      else { slipTo('b4', false, n < 3 ? 4 : 6); slipTo('w4', false, n < 3 ? 4 : 6); k.pick('r4b-', [4, 6], false, n < 3 ? 4 : 6); k.fly('r4w', false, [[0, n < 3 ? [0, 0] : [-42, -22], 1]]); }
      slipTo('m4', mv && n === 5, n < 5 ? 4 : mv ? 4 : 6, n === 5 && mv ? [[L(5, '@again', 0), 6]] : []);
    }) };
  };

  S[5] = function () {
    var s = '', R = place('r5', 280, 266, .74), X = 96, W = 500, RX = 664, RW = 520, H = 66, Y = 392;
    s += part('<rect class="own" x="96" y="112" width="500" height="262" rx="18" fill="#fff" stroke="#C3D1E8" stroke-width="2"/>', KP({ on: 0, now: [] })) + R.s;
    [['Book of prices', 'configmap', 'ConfigMap', 1, '@book', '@configmap'], ['Printed menu', 'settings', 'Variable', 2, '@menu', '@variable'], ['Chalk board', 'document', 'File', 3, '@board', '@file'], ['New menu', 'pod', 'New copy of the app', 4, '@menu', '@copy']].forEach(function (q, i) { var y = Y + i * 63;
      s += k.one(X, y, 206, '', q[0], { on: q[3], now: [q[3] + q[4]], wait: q[4] }, { h: 54 }) + t.ar('M' + (X + 212) + ',' + (y + 27) + ' H' + (X + 236), [X + 248, y + 27], { on: q[3], now: [], wait: q[5] }, NAVY) + k.one(X + 256, y, 288, q[1], q[2], { on: q[3], now: [q[3] + q[5]], wait: q[5] }, { h: 54 }); });
    // the same things in the cluster
    s += k.cfg('c5', RX, 112, RW, { vals: [4, 6], kind: 'ConfigMap' }, { on: 1, off: 5, now: ['1@configmap'], wait: '@configmap' }) + '<g id="p5g">' + k.open42(RX, 250, RW, 390, 'bookshop', { on: 2, off: 5, now: ['4@copy'], wait: '@app' });
    s += k.env('e5', RX + 40, 384, 'DELIVERY_PRICE', [4, 6], { on: 2, off: 5, now: ['2@one'], wait: '@gets' }) + t.txt(RX + 40, 440, 'Read one time, at the start', { on: 2, off: 5, wait: '@starts' }, { s: 'font-size:23px;font-weight:600' }) + k.file42('f5', RX + 40, 476, 330, 'DELIVERY_PRICE', [4, 6], { on: 3, off: 5, now: ['3@file'], wait: '@file' }) + t.txt(RX + 40, 558, 'It can change while the app runs', { on: 3, off: 5, wait: '@change' }, { s: 'font-size:23px;font-weight:600' });
    s += t.txt(RX + 40, 604, 'New copy, new values', { on: 4, off: 5, wait: '@copy' }, { s: 'font-size:23px;font-weight:650;fill:#2F7D55' }) + '</g>';
    // the difference: a guest looks again and again, an app does not
    var bx = function (y, h, o) { return k.field(RX, y, RW, h, o); };
    s += bx(112, 246, { on: 5, now: ['5@guest'], wait: 0 }) + part(k.halo(RX + 96, 318, 56, 24) + k.draw('Figure', RX + 96, 318, 2.1, Object.assign({ pose: 'stand' }, k.CAST.Alice)) + tx(RX + 96, 348, 'Guest', 22, 'middle', 650) + '<g class="own"><rect x="' + (RX + 230) + '" y="142" width="250" height="122" rx="8" fill="#33415F" stroke="#B99A78" stroke-width="8"/></g>' + tx(RX + 256, 216, 'Soup', 34, 0, 700, '#fff') + tx(RX + 456, 217, '6', 44, 'end', 750, '#A9D8FF') + '<path class="own" d="M' + (RX + 122) + ',178 H' + (RX + 212) + ' m-10,-8 l10,8 l-10,8" fill="none" stroke="#3F8F5F" stroke-width="4" stroke-dasharray="9 7" stroke-linecap="round"/>' + tx(RX + 355, 312, 'Looks again and again', 24, 'middle', 650, '#2F7D55'), KP({ on: 5, wait: '@guest' }));
    s += bx(376, 264, { on: 5, now: ['5@apps', '6@app'], wait: '@but' }) + part(k.crate(RX + 18, 410, 176, 150, 'App', { sign: 'bookshop' }) + tx(RX + 106, 600, 'Many apps', 24, 'middle', 650), KP({ on: 5, wait: '@but' })) + k.file42('g5', RX + 230, 430, 276, 'DELIVERY_PRICE', [6], { on: 5, now: ['6@file'], wait: '@apps' });
    s += part(k.xmark(RX + 250, 512) + tx(RX + 274, 520, 'Not opened again', 24, 0, 650, '#8E3A26'), KP({ on: 5, off: '6@opens', wait: '@not' })) + part('<path class="own" d="M' + (RX + 199) + ',452 h24 m-9,-7 l9,7 l-9,7" fill="none" stroke="#3F8F5F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + k.tick(RX + 250, 512) + tx(RX + 274, 520, 'Opens it again', 24, 0, 650, '#2F7D55') + tx(RX + 274, 556, 'and sees 6', 24, 0, 650, '#2F7D55'), KP({ on: 6, wait: '@opens' }));
    return { s: s, dy: 0, go: k.each42(6, function (n, mv) { k.pick('r5b-', [4, 6], false, 6);
      // the list changes, then the file; the variable changes only with a new copy
      k.cfgTo('c5', mv && n === 3, n < 3 || (mv && n === 3) ? 4 : 6, n === 3 && mv ? [[L(3, '@change', 0) - 200, 6]] : []); var z = mv && n === 4, u = z ? L(4, '@new#2', 0) : 0; k.envTo('e5', z, n < 4 || z ? 4 : 6, z ? [[u + 60, 6]] : []);
      k.fly('p5g', z, z ? [[0, [0, 0], 1], [u - 260, [0, 0], 1, E], [u, [0, 34], 0], [u + 1, [0, -20], 0], [u + 120, [0, -16], 1, E], [u + 520, [0, 0], 1]] : [[0, [0, 0], 1]]); k.fileTo('f5', mv && n === 3, n < 3 || (mv && n === 3) ? 4 : 6, n === 3 && mv ? [[L(3, '@change', 0) + 400, 6]] : []); }) };
  };
})();
