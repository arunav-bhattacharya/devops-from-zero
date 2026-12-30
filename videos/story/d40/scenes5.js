/* Steps 18 to 22: two versions at the same time, Recreate, when this is too much, dos and don'ts, the turn of the viewer. The gap of Recreate: 4 to 7 seconds in five runs (redo/brief/runs/d40/count.txt). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, C = k.C, NAVY = k.NAVY;
  // a sheet with a line of time in it: k.axis(x, y, w) = the arrow with the word Time
  var axis = function (x, y, w, o) { return part('<path d="M' + x + ',' + y + ' H' + (x + w) + ' m-9,-6 l9,6 l-9,6" fill="none" stroke="#8794AE" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>', KP(o)); };
  var sheet = function (x, y, w, h, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="22"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="15"/>', KP(o)); };

  S[18] = function () {
    var s = '', X = 240, W = 900, y0 = 128, O = { on: 0, now: [] };
    s += sheet(96, 112, 1088, 234, { on: 0, now: [] }) + part(k.verPill(170, y0 + 32, '1.1', 40) + k.verPill(170, y0 + 116, '1.2', 40), KP(O));
    s += k.span(X, y0 + 4, W, [[0, .42, '1.1'], [0, .58, '1.1'], [0, .74, '1.1']], { on: 1, now: [], wait: '@old' }, { g: 27, h: 20 }) + k.span(X, y0 + 88, W, [[.32, 1, '1.2'], [.48, 1, '1.2'], [.64, 1, '1.2']], { on: 1, now: [], wait: '@new' }, { g: 27, h: 20 }) + axis(X, y0 + 188, W + 12, O) + t.txt(116, y0 + 196, 'Time', O, { s: 'font-size:22px;font-weight:600' });
    s += part('<rect class="own" x="' + (X + W * .32) + '" y="' + (y0 - 4) + '" width="' + W * .42 + '" height="178" rx="10" fill="#4680DB" fill-opacity=".1" stroke="#4680DB" stroke-width="2.400" stroke-dasharray="9 7"/>', KP({ on: 1, now: [], wait: '@same' })) + t.tag('About half a minute', X + W * .53, y0 + 191, { on: 1, now: ['1@minute'], wait: '@half' });
    // two customers, one database
    [['First customer', '1.1', '@one', '@old'], ['Next customer', '1.2', '@next', '@new']].forEach(function (q, i) { var y = 362 + i * 84; s += part('<rect class="hl" x="90" y="' + (y - 6) + '" width="412" height="80" rx="18"/><rect class="sheet" x="96" y="' + y + '" width="400" height="68" rx="13"/>' + k.known('phone', 132, y + 34, 42) + tx(164, y + 42, q[0], 24), KP({ on: 2, now: ['2' + q[2]], wait: q[2] })) + part(k.verPill(448, y + 34, q[1], 40), KP({ on: 2, wait: q[3] })) + t.ar('M502,' + (y + 34) + ' H' + (680), [692, y + 34], { on: 3, wait: '@both' }, k.VER[q[1]]); });
    s += part('<rect class="hl" x="' + (698 - 6) + '" y="356" width="498" height="164" rx="20"/><rect class="sheet" x="698" y="362" width="486" height="152" rx="14"/>' + k.known('database', 740, 398, 44) + tx(774, 406, 'One database', 24, 'start', 650), KP({ on: 3, now: ['3@database'], wait: '@database' }));
    var col = function (n, c) { return '<rect x="720" y="440" width="180" height="54" rx="9" fill="#EEF4FF" stroke="' + c + '" stroke-width="2"/><text class="mono" x="810" y="475" text-anchor="middle" style="font-size:23px;font-weight:700">' + n + '</text>'; };
    s += part(col('price', '#8DA3C4'), KP({ on: 3, off: '4@gives', wait: '@database' })) + part(col('amount', k.VER['1.2']), KP({ on: 4, wait: '@gives' })) + t.txt(918, 475, 'A new name', { on: 4, wait: '@name' }, { s: 'font-size:23px;font-weight:600' });
    s += part(k.xmark(596, 396), KP({ on: 4, wait: '@fails' })) + t.txt(1138, 406, 'Version 1.1 fails', { on: 4, wait: '@fails' }, { a: 'end', s: 'font-size:23px;font-weight:650;fill:#8E3A26' });
    [['Add the new column', 'Keep the old one', '@add', '@column'], ['Roll out', 'Both versions work', '@first', '@first+300'], ['Remove the old one', 'In a later version', '@remove', '@later']].forEach(function (q, i) { var x = 134 + i * 364; s += k.num(x - 22, 591, i + 1, { on: 5, wait: q[2] }) + k.duo(x, 544, 322, q[0], q[1], { on: 5, now: ['5' + q[2]], wait: q[2] }, C.OK, 0, { on: 5, wait: q[3] }); });
    return { s: s, dy: 0 };
  };

  S[19] = function () {
    var s = '', X = 250, W = 900, A = 112, B = 300, H = 170, O = { on: 0, now: [] };
    s += sheet(96, A, 1088, H, { on: 0, now: [] }) + t.txt(120, A + 36, 'Rolling update', O, { s: 'font-size:23px;font-weight:650' }) + k.span(X, A + 50, W, [[0, .42, '1.1'], [0, .55, '1.1'], [0, .68, '1.1']], O, { g: 17, h: 13 }) + k.span(X, A + 104, W, [[.32, 1, '1.2'], [.45, 1, '1.2'], [.58, 1, '1.2']], O, { g: 17, h: 13 }) + part(k.verPill(170, A + 70, '1.1', 34) + k.verPill(170, A + 124, '1.2', 34), KP(O));
    s += part('<rect class="own" x="' + (X + W * .32) + '" y="' + (A + 42) + '" width="' + W * .36 + '" height="118" rx="10" fill="#B4553F" fill-opacity=".09" stroke="#B4553F" stroke-width="2.400" stroke-dasharray="9 7"/>', KP({ on: 1, now: [], wait: '@two' })) + t.txt(X + W * .5, A + 32, 'Both at the same time', { on: 1, wait: '@same' }, { a: 'middle', s: 'font-size:22px;font-weight:650;fill:#8E3A26' });
    s += sheet(96, B, 1088, H, { on: 2, now: ['2@recreate'], wait: '@second' }) + t.txt(120, B + 36, 'Recreate', { on: 2, wait: '@recreate' }, { s: 'font-size:23px;font-weight:650' }) + part(k.verPill(170, B + 70, '1.1', 34) + k.verPill(170, B + 124, '1.2', 34), KP({ on: 2, wait: '@recreate' }));
    s += k.span(X, B + 50, W, [[0, .36, '1.1'], [0, .36, '1.1'], [0, .36, '1.1']], { on: 3, now: [], wait: '@old' }, { g: 17, h: 13 }) + k.span(X, B + 104, W, [[.6, 1, '1.2'], [.6, 1, '1.2'], [.6, 1, '1.2']], { on: 3, now: [], wait: '@new' }, { g: 17, h: 13 });
    s += part('<rect class="own" x="' + (X + W * .36 + 6) + '" y="' + (B + 42) + '" width="' + (W * .24 - 12) + '" height="118" rx="10" fill="#F7E7E2" stroke="#B4553F" stroke-width="2.200" stroke-dasharray="9 7"/>' + tx(X + W * .48, B + 94, 'Nobody', 24, 'middle', 650, '#8E3A26') + tx(X + W * .48, B + 126, 'gets an answer', 22, 'middle', 600, '#8E3A26'), KP({ on: 5, now: [], wait: '@gap' })) + t.txt(X + W * .48, B + 32, 'Up to 7 seconds', { on: 5, wait: '@seven' }, { a: 'middle', s: 'font-size:23px;font-weight:700;fill:#8E3A26' });
    // for which app it is right
    s += k.duoI('source', 96, 488, 532, 'A file with a lock', 'Only one version can hold it', { on: 4, now: ['4@file'], wait: '@locks' }, {}, { on: 4, wait: '@file' }) + k.duoI('disk', 652, 488, 532, 'A disk for one Pod', 'A second Pod cannot use it', { on: 4, now: ['4@disk'], wait: '@disk' }, {}, { on: 4, wait: '@only' });
    s += part('<g transform="translate(588 535)"><g class="own"><path d="M-11,-4 v-9 a11,11 0 0 1 22,0 v9" fill="none" stroke="#46536C" stroke-width="4.200" stroke-linecap="round"/><rect x="-18" y="-5" width="36" height="28" rx="6" fill="' + k.VER['1.1'] + '"/><circle cy="7" r="3.600" fill="#fff"/><path d="M0,8 v7" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></g>', KP({ on: 4, wait: '@locks' }));
    s += k.one(96, 602, 1088, 'schedule', 'The price: a gap', { on: 5, now: ['5@price'], wait: '@price' }, { h: 44 });
    return { s: s, dy: 0 };
  };

  S[20] = function () {
    var s = '', X = 146, W = 440, RX = 716, RW = 468;
    [['A short break is fine?', 'For example, in the night', 'Docker Compose', 'One copy, a new image', 'whale', 1, '@break', '@night', 2, '@docker', '@image'], ['Customers all day?', 'The app must be there', 'A Deployment', 'Two copies or more', 'deployment', 3, '@customers', '@need', 3, '@deployment', '@copies']].forEach(function (r, i) { var y = 112 + i * 112;
      s += k.num(112, y + 47, i + 1, { on: r[5], wait: 0 }) + k.duo(X, y, W, r[0], r[1], { on: r[5], now: [r[5] + r[6]], wait: 0 }, C.GR, 0, { on: r[5], wait: r[7] });
      s += t.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], { on: r[8], now: [], wait: r[9] }, NAVY) + k.duoI(r[4], RX, y, RW, r[2], r[3], { on: r[8], now: [r[8] + r[9]], wait: r[9] }, {}, { on: r[8], wait: r[10] }); });
    s += t.txt(X, 366, 'A check finds only what it asks', { on: 4, now: [], wait: '@finds' }, { s: 'font-size:26px;font-weight:700' }) + k.num(112, 357, 3, { on: 4, wait: '@readiness' });
    // two checks: one asks the basket, one asks only the start page
    var box = function (x, head, path, on, w0, wp, pod, bad) { var y = 392, w = 532; return sheet(x, y, w, 246, { on: on, now: [on + w0], wait: w0 }) + t.txt(x + 24, y + 40, head, { on: on, wait: w0 }, { s: 'font-size:24px;font-weight:650' }) + part('<text class="mono" x="' + (x + 24) + '" y="' + (y + 74) + '" style="font-size:21px">path: ' + path + '</text>', KP({ on: on, wait: wp }))
      + part(k.podHole(x + 24, y + 92, 160, 140) + k.pods(pod, [{ x: x + 24, y: y + 92, v: '1.2', name: 'shop' }], { w: 160, h: 140 }), KP({ on: on, wait: wp })) + part((bad ? k.tick(x + 226, y + 134) : k.xmark(x + 226, y + 134)) + tx(x + 252, y + 142, bad ? 'The check is green' : 'The check says no', 23, 'start', 650, bad ? '#2F7D55' : 0), KP({ on: on, wait: bad ? '@green' : '@asks' })) + part((bad ? k.xmark(x + 226, y + 190) : k.tick(x + 226, y + 190)) + tx(x + 252, y + 198, bad ? 'Nobody can pay' : 'The rollout waits', 23, 'start', 650, bad ? '#8E3A26' : '#2F7D55'), KP({ on: on, wait: bad ? '@bad' : '@asks+500' })); };
    s += box(96, 'It asks the basket', '/readyz', 4, '@check#2', '@check#2', 'p20a', 0) + box(652, 'It opens the start page', '/', 5, '@opens', '@start', 'p20b', 1);
    var go = {}; [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function () { k.podsTo('p20a', false, 'U'); k.podsTo('p20b', false, 'B'); }; });
    return { s: s, dy: 0, go: go };
  };

  S[21] = function () {
    k.dir = '';
    var s = k.dos([
      ['Write the readiness check first', 'With no check, started means ready', 2, '@readiness', '@started'],
      ['Give each version a new image name', 'Or the template does not change', 3, '@new', '@template'],
      ['Put the status into your pipeline', 'With a time limit: apply does not wait', 4, '@status', '@apply']], [
      ['Search while customers wait', 'Go back first', 5, '@search', '@back'],
      ['Change the image only in the cluster', 'The next apply brings the old one back', 6, '@image', '@apply'],
      ['Trust the word success', 'First, one real payment must be good', 7, '@trust', '@payment']], { H: 152 });
    s += k.duoI('deployment', 652, 116, 532, 'For each new version', 'Three things to do, three to avoid', { on: 1, off: 5, now: ['1@rules'], wait: '@rules' }, {}, { on: 1, off: 5, wait: '@each' });
    return { s: s, dy: 0 };
  };

  S[22] = function () {
    var s = '', PX = 292, PY = 112, PW = 216, PH = 266, LX = 548, LW = 636, LY = 128, sag = 10, F = [.13, .38, .63], xs = F.map(function (f) { return LX + 20 + f * (LW - 40); }), Z = .8;
    s += t.who({ who: 'cu23' }, 182, 306, 2.2, { on: 0, now: ['1@robert'] }, {}, 'Robert');
    s += part('<rect class="hl" x="' + (PX - 7) + '" y="' + (PY - 7) + '" width="' + (PW + 14) + '" height="' + (PH + 14) + '" rx="38"/><g class="own"><rect x="' + PX + '" y="' + PY + '" width="' + PW + '" height="' + PH + '" rx="32" fill="#fff" stroke="#1F2A44" stroke-width="7"/><rect x="' + (PX + 74) + '" y="' + (PY + 14) + '" width="68" height="18" rx="9" fill="#1F2A44"/></g>' + tx(PX + 24, PY + 32, '9:20', 20, 'start', 650) + k.known('bookshop', PX + 42, PY + 66, 34) + tx(PX + 68, PY + 74, 'Bookshop', 22) + tx(PX + 24, PY + 124, 'Travel guide', 24, 'start', 700), KP({ on: 0, now: ['1@pays'] }));
    s += part('<g class="own"><rect x="' + (PX + 20) + '" y="' + (PY + 148) + '" width="176" height="48" rx="24" fill="#2E5FB4"/></g>' + tx(PX + PW / 2, PY + 180, 'Pay', 23, 'middle', 650, '#fff'), KP({ on: 0, off: '1@pays', now: [] })) + part('<g class="own"><rect x="' + (PX + 20) + '" y="' + (PY + 148) + '" width="176" height="84" rx="14" fill="#CFE8DF" stroke="#2F7D55" stroke-width="1.800"/></g>' + tx(PX + PW / 2, PY + 182, 'Travel guide', 23, 'middle', 650, '#1F5B3E') + tx(PX + PW / 2, PY + 214, 'paid', 23, 'middle', 650, '#1F5B3E'), KP({ on: 1, now: [], wait: '@pays' }));
    // the chain of the opening: the new lamp waits, the three old ones are on
    var lamp = function (x, y, st, v, c) { return k.lampSocket(x, y, Z) + k.lampBulb(x, y, Z, st) + tx(x, y + 94 * Z + 8, v, 23, 'middle', 750, c); };
    s += part('<rect class="own" x="' + (LX + 8) + '" y="' + (LY - 8) + '" width="12" height="16" rx="2" fill="#BFD0EE" stroke="#24345A" stroke-width="1.500"/><rect class="own" x="' + (LX + 20 + .78 * (LW - 40)) + '" y="' + (LY - 8) + '" width="12" height="16" rx="2" fill="#BFD0EE" stroke="#24345A" stroke-width="1.500"/>' + k.lampCable(LX + 16, LY, .78 * (LW - 40) + 8, sag), KP({ on: 0, now: [] }));
    s += part(xs.map(function (x, i) { return lamp(x, LY + 4 + (i === 1 ? 5 : 0), 'on', '1.1', '#1F5B3E'); }).join(''), KP({ on: 0, off: '3@broken', now: [] })) + part(xs.map(function (x, i) { return lamp(x, LY + 4 + (i === 1 ? 5 : 0), 'bad', '1.2', '#A03E28'); }).join(''), KP({ on: 3, off: 4, now: [], wait: '@broken' })) + part(xs.map(function (x, i) { return lamp(x, LY + 4 + (i === 1 ? 5 : 0), 'on', '1.1', '#1F5B3E'); }).join(''), KP({ on: 4, now: [], wait: 0 }));
    var nx = LX + LW - 56; s += part('<rect class="own" x="' + (nx - 38) + '" y="' + (LY - 4) + '" width="76" height="10" rx="3" fill="#BFD0EE" stroke="#24345A" stroke-width="1.500"/>' + lamp(nx, LY + 6, 'off', '1.2') + tx(nx, LY + 166, 'It waits', 22, 'middle', 650), KP({ on: 4, now: [], wait: '@waited' }));
    // the two times
    var row = function (y, a, b, on, w1, w2, bad) { var c = bad ? '#8E3A26' : '#2F7D55'; return part('<rect class="hl" x="' + (LX - 6) + '" y="' + (y - 6) + '" width="' + (LW + 12) + '" height="72" rx="17"/><rect class="sheet" x="' + LX + '" y="' + y + '" width="' + LW + '" height="60" rx="12"/><path d="M' + LX + ',' + (y + 11) + ' v38" stroke="' + (bad ? C.RED : C.OK) + '" stroke-width="4" stroke-linecap="round"/>' + tx(LX + 22, y + 39, a, 24, 'start', 650), KP({ on: on, now: [on + w1], wait: w1 })) + part(tx(LX + LW - 48, y + 39, b, 24, 'end', 650, c), KP({ on: on, wait: w2 })); };
    s += part('<rect x="' + LX + '" y="312" width="' + LW + '" height="60" rx="12" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + tx(LX + 22, 351, 'First time', 24), KP({ on: 2, off: '3@ready', now: [], wait: '@two' })) + part('<rect x="' + LX + '" y="384" width="' + LW + '" height="60" rx="12" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + tx(LX + 22, 423, 'Second time', 24), KP({ on: 2, off: '4@ready', now: [], wait: L(2, '@two', 0) + 300 }));
    s += row(312, 'Ready = started', 'The shop was broken', 3, '@ready', '@broken', 1) + row(384, 'Ready = the basket answers', 'The shop was open', 4, '@ready', '@open', 0);
    s += k.duoI('deployment', 96, 396, 436, 'It waits until ready', 'You say what ready means', { on: 5, now: ['5@deployment'], wait: '@deployment' }, {}, { on: 5, wait: '@you' });
    // your turn
    var TY = 508, D = k.tokd;
    s += t.ide(96, TY, 640, 130, 'Your Deployment', { on: 6, now: ['6@open'], wait: '@open' }) + t.src(108, TY + 86, 616, 0, '          ' + D.k('readinessProbe') + ':', { on: 6, now: ['6@readinessprobe'], wait: '@look' });
    s += k.duo(756, TY, 428, 'Is it not there?', 'Then write a short list', { on: 7, now: ['7@not'], wait: 0 }, NAVY, 0, { on: 7, wait: '@write' }) + t.txt(780, TY + 124, 'What does your app need?', { on: 7, now: [], wait: '@app' }, { s: 'font-size:23px;font-weight:650' });
    return { s: s, dy: 0 };
  };
})();
