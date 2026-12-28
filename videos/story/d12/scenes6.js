/* Steps 18, 20 and 21: the map again: what costs money with no request, the full network in three parts, and zone a without power */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.CLOUD, V = k.cloudView, OK = '#3F8F5F', BAD = '#B4553F', T20 = 'font-size:20px;font-weight:600';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var GR = function (q) { return '<tspan fill="#7FD3A2">' + q + '</tspan>'; }, RD = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; };
  // a coin with the dollar sign
  var coin = function (x, y, o) { return part('<g class="own"><circle cx="' + x + '" cy="' + y + '" r="16" fill="' + k.twoTone('#B0832A') + '" stroke="#fff" stroke-width="2.400"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">$</text></g>', KP(o)); };

  // step 18: no request comes, and the coins still come
  S[18] = function () {
    k.dir = 'practice-desk-network';
    var s = '', m = '', y = function (i) { return 428 + i * 31; }, R = function (n, w, d, f) { return { on: n, now: [], wait: L(n, w, 0) + (d || 0) }; };
    m += part('<path class="own" d="M640,141 V166" stroke="#8794AE" stroke-width="3" stroke-dasharray="5 6"/>', KP({ on: 1, wait: '@request' })) + t.txt(560, 124, 'No request', { on: 1, wait: '@request' }, { a: 'end', s: 'font-size:22px;font-weight:650' });
    m += coin(208, 324, R(2, '@balancer')) + coin(1072, 324, R(2, '@balancer', 150)) + coin(608, 324, R(2, '@nat')) + coin(672, 324, R(2, '@nat', 150));
    // the four public addresses: one for each load balancer place, one for each NAT gateway
    [[178, 1], [1102, 1], [578, 1], [702, 1]].forEach(function (q, i) { var w = 116, x = Math.max(128, Math.min(1152 - w, q[0] - w / 2)); if (i === 2) x = 496; if (i === 3) x = 668; m += part('<rect class="hl" x="' + (x - 4) + '" y="376" width="' + (w + 8) + '" height="30" rx="9"/><rect class="own" x="' + x + '" y="378" width="' + w + '" height="25" rx="8" fill="#FFF6DF" stroke="#B0832A" stroke-width="1.500"/>' + text(x + w / 2, 397, 'Address $', { a: 'middle', s: T20 }), KP({ on: 3, now: ['3@address'], wait: L(3, '@public', 0) + i * 160 })); });
    m += part('<g transform="translate(140 472)">' + k.rack(270, 112, '', 'Server') + '</g>', KP({ on: 0, off: '4@server' })) + part('<g transform="translate(140 472)">' + k.rack(270, 112, 'dead', 'Server: off') + '</g>', KP({ on: 4, wait: '@server' })) + part('<g transform="translate(870 472)">' + k.rack(270, 112, '', 'Server') + '</g>', KP({ on: 0 })) + part('<path class="own" d="M414,528 H500 M866,528 H780" stroke="#8794AE" stroke-width="3"/>', KP({ on: 0 })) + part(k.cloudTile('disk', [540, 522], 76, 'Its disk', 0), KP({ on: 0, now: ['4@disk'] })) + part(k.cloudTile('disk', [740, 522], 76, 'Its disk', 0), KP({ on: 0 })) + coin(580, 484, { on: 4, wait: '@costs' });
    s += k.cloudMap('v18', { internet: 1, region: 1, zones: 1, vpc: 1, igw: 1, pub: 1, lb: { on: 0, now: ['2@balancer'] }, priv: 1, nat: { on: 0, now: ['2@nat'] } }, { more: m });
    // the script
    s += t.term(84, 422 - 66, 640, 246, 'Terminal', { on: 5, now: [], wait: 0 }) + t.cmd(96, y(0), 616, '$ python3 idle_cost.py', { on: 5, now: ['5@script'], wait: '@script' });
    [['1 x load balancer     16.20 dollars', '@first', 0], ['2 x NAT gateway       64.80 dollars', '@first', 220], ['4 x public address    14.40 dollars', '@first', 440]].forEach(function (q, i) { s += t.cmd(96, y(i + 1), 616, q[0], { on: 5, now: [], wait: L(5, q[1], 0) + q[2] }); });
    s += t.cmd(96, y(4), 616, 'together              <tspan fill="#F3C969">95.40 dollars</tspan>', { on: 6, now: ['6@cost'], wait: '@alone' });
    s += part('<rect class="sheet" x="748" y="356" width="448" height="246" rx="14"/>' + text(972, 402, '30 days, no request', { a: 'middle', s: 'font-weight:650' }), KP({ on: 5, wait: '@thirty' })) + t.txt(972, 490, '$?', { on: 5, off: '6@ninety', wait: '@thirty' }, { a: 'middle', s: 'font-size:60px;font-weight:700;fill:#8794AE' });
    s += k.roll('m18', 972, 490, ['$95.40', '$190.80', '$286.20', '$381.60'], 60, { on: 6, wait: '@ninety' }, { a: 'middle', c: '#8E4636' }) + t.txt(972, 534, 'one month', { on: 6, off: '7@month', wait: '@ninety' }, { a: 'middle', c: 'k' }) + t.txt(972, 534, 'after four months', { on: 7, wait: '@month' }, { a: 'middle', c: 'k' });
    s += t.txt(972, 580, 'Example prices, US East', { on: 6, wait: '@example' }, { a: 'middle', c: 'k', s: 'font-size:21px' });
    s += t.txt(640, 634, 'Not in this sum: servers, disks and the database', { on: 6, wait: '@these' }, { a: 'middle', c: 'k', s: 'font-size:21px' });
    return { s: s, dy: 0, go: each(7, function (n, mv) { k.fly('v18cut', false, [[0, [0, n > 4 ? -302 : 0], 1]]); k.cam('v18', false, [[0, n > 4 ? V.top : null]]); if (n === 5 && mv) k.cam('v18', mv, [[0, null], [700, V.top]]);
      if (n === 7 && mv) { var u = L(7, '@month', 0); k.rollTo('m18', 4, mv, 0, [[u, 1], [u + 420, 2], [u + 840, 3]]); } else k.rollTo('m18', 4, false, n > 6 ? 3 : 0); }) };
  };

  // step 20: three parts, each with its light. A pale sheet lies over the parts that the voice does not name
  S[20] = function () {
    var s = '', m = '', PALE = '#F7F9FD', veil = function (r, on, off, w) { return part('<rect class="own" x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="12" fill="' + PALE + '" fill-opacity=".74"/>', KP({ on: on, off: off, wait: w || 0 })); };
    // the three parts as steps of a legend, and control beside the network
    [['1', 'Come in', 100, '@come', ['1@come', '2@come']], ['2', 'Work', 268, '@work', ['1@work', '4@work']], ['3', 'Control', 402, '@control', ['1@control', '7@control']]].forEach(function (q) { var w = k.tw2(q[1], 24, 650) + 58; s += part('<rect class="hl" x="' + (q[2] - 10) + '" y="92" width="' + (w + 12) + '" height="48" rx="24"/>' + text(q[2] + 40, 124, q[1], B), KP({ on: 1, now: q[4], wait: q[3] })) + k.num(q[2] + 16, 116, q[0], { on: 1, wait: q[3] }); });
    [['firewall', 'Security groups', 784, '@security', '#3F8F5F'], ['document', 'Policy', 984, '@policies', 0], ['cost', 'Budget', 1094, '@budget', 0]].forEach(function (q) { s += part('<rect class="hl" x="' + (q[2] - 8) + '" y="92" width="' + (k.tw2(q[1], 20, 600) + 50) + '" height="48" rx="14"/>' + k.known(q[0], q[2] + 14, 116, 32, q[4] ? { c: q[4] } : 0) + text(q[2] + 36, 123, q[1], { s: T20 }), KP({ on: 1, now: ['7' + q[3]], wait: '@control' })); });
    var ALL = ['in0', 'ina', 'inb', 'appa', 'appb', 'dba', 'dbb'];
    [['in0', 2, '@goes'], ['ina', 2, '@load'], ['inb', 2, '@load'], ['appa', 4, '@app'], ['appb', 4, '@app'], ['dba', 5, '@database'], ['dbb', 5, '@database']].forEach(function (q) { m += k.cloudWay(q[0], { on: q[1], now: [], wait: q[2] }); });
    m += k.cloudWay('copy', { on: 5, now: [], wait: '@standby' }, OK) + k.cloudWay('outa', { on: 6, now: [], wait: '@out' }, OK) + k.cloudWay('outb', { on: 6, now: [], wait: '@out' }, OK);
    m += veil(C.priva, 2, '4@work') + veil(C.privb, 2, '4@work') + veil(C.puba, 4, '6@nat', '@work') + veil(C.pubb, 4, '6@nat', '@work');
    // the locks at the last sentence, without their rules
    [[142, 312, 214, 76], [924, 312, 214, 76], [126, 461, 196, 92], [958, 461, 196, 92], [509, 459, 102, 112], [669, 459, 102, 112]].forEach(function (r, i) { m += part('<g class="own"><rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="20" fill="none" stroke="#3F8F5F" stroke-width="3.400"/></g>' + k.known('firewall', r[0] + ([1, 0, 0, 1, 1, 0][i] ? r[2] - 5 : 5), r[1] + (i < 2 ? r[3] - 3 : 3), 28, { c: '#3F8F5F' }), KP({ on: 7, wait: L(7, '@security', 0) + i * 70 })); });
    m += k.dot('f20a') + k.dot('f20b', OK);
    s += k.cloudMap('v20', { internet: 1, region: 1, zones: 1, vpc: 1, igw: { on: 0, now: ['2@gateway'] }, pub: { on: 0, now: ['3@public'] }, priv: 1, lb: { on: 0, now: ['2@balancer', '3@load'] }, nat: { on: 0, now: ['6@nat'] }, app: { on: 0, now: ['4@app'] }, db: { on: 0, now: ['5@database'] }, sb: { on: 0, now: ['5@standby'] } }, { more: m });
    return { s: s, dy: 0, go: each(7, function (n, mv) { k.cam('v20', false, [[0, null]]); k.see('f20a', 0); k.see('f20b', 0); if (!mv) return;
      if (n === 2) k.along('f20a', 'M640,120 V231 H178 V330', mv, L(2, '@request', 0), 1500);
      if (n === 7) { var u = L(7, '@budget', 0) - 900; k.along('f20a', 'M640,120 V231 H178 V507 H530', mv, u, 1500); k.along('f20b', 'M530,507 H178 V231 H640 V120', mv, u + 1700, 1300); } }) };
  };

  // step 21: the old plan and the new plan on paper, then the real cloud, then Clara
  S[21] = function () {
    k.dir = 'practice-desk-network';
    var s = '', m = '', y = function (i) { return 526 + i * 31; }, W = 1112, OLD = '3@new';
    m += k.cloudWay('in0', { on: 4, now: [], wait: 0 }) + k.cloudWay('inb', { on: 4, now: [], wait: '@balancer' }, OK) + k.cloudWay('appb', { on: 5, now: [], wait: '@tests' }, OK) + k.cloudWay('sbb', { on: 6, now: [], wait: '@becomes' }, OK);
    m += t.ar('M1076,372 L1076,417 H156 V450', [156, 462], { on: 5, off: '6@sends', now: [], wait: '@tests' }, BAD, { a: 90 }) + t.no(640, 417, { on: 5, off: '6@sends', wait: '@again' }) + t.ok(1102, 417, { on: 5, off: '6@sends', wait: '@again' });
    m += k.dot('z21a', OK) + k.dot('z21b', OK);
    s += k.cloudMap('v21', { internet: 1, region: 1, zones: 1, vpc: 1, igw: 1, pub: 1, priv: 1, nat: 1, lb: { on: 0, now: ['4@load', '5@load'] }, app2: [{ on: 0, off: 0 }].slice(1).concat([{ on: 2, off: OLD, wait: '@old' }]), appa: 1, appb: [{ on: 1, off: '2@old', wait: 0 }, { on: 3, now: ['4@app'], wait: '@new' }], db: 1, sb: [{ on: 1, off: '2@old', wait: 0 }, { on: 3, off: '6@becomes', now: ['4@database'], wait: '@new' }], sb1: { on: 6, now: ['6@database'], wait: '@becomes' }, darka: [{ on: 1, off: '2@old', wait: '@off' }, { on: 2, off: OLD, wait: '@nothing' }, { on: 4, wait: 0 }] }, { more: m });
    // the terminal
    var T1 = { on: 2, off: 5, now: [], wait: 0 }; s += t.term(84, 456, W, 184, 'Terminal', T1);
    s += t.cmd(96, y(0), W - 24, '$ python3 subnet_plan.py steps/4-one-zone.json --lost a', { on: 2, off: OLD, now: ['2@asks'], wait: '@asks' });
    [['load balancer: public-b', '@app', 0], [RD('app: NOTHING LEFT'), '@nothing', 1], [RD('database: NOTHING LEFT'), '@nothing', 1]].forEach(function (q, i) { s += t.cmd(96, y(i + 1), W - 24, q[0], { on: 2, off: OLD, now: q[2] ? ['2@nothing'] : [], wait: '@says' }, q[2]); });
    s += t.typ('t21', 96, y(0), W - 24, '$ python3 subnet_plan.py --lost a', { on: 3, off: 5, now: ['3@asks'], wait: '@new' }, L(3, '@new', 0) + 60, 42);
    [['load balancer: ' + GR('public-b'), '@load'], ['app: ' + GR('private-b'), '@app'], ['database: ' + GR('private-b'), '@database']].forEach(function (q, i) { s += t.cmd(96, y(i + 1), W - 24, q[0], { on: 4, off: 5, now: ['4' + q[1]], wait: 0 }); });
    // which plan the picture shows
    [['The old plan', 2, OLD, '@old', 0], ['The new plan', 3, 5, '@new', 0]].forEach(function (q) { s += t.tag(q[0], 1050, 112, { on: q[1], off: q[2], now: [], wait: q[3] }); });
    s += t.tag('Only in the plan', 1000, 116, { on: 1, off: 2, now: [], wait: '@paper' });
    s += t.tag('After about one minute: all to zone b', 330, 116, { on: 6, off: '7@opens', now: [], wait: '@minute' });
    // Clara and her page
    s += t.who('cu13', 240, 380, 2.1, { on: 7, now: [], wait: '@clara' }, {}, 'Clara, a doctor');
    s += t.laptop(440, 130, 700, { on: 7, now: [], wait: '@clara' }, '<g class="own"><rect x="446" y="136" width="688" height="60" fill="#E3ECFC"/></g>' + k.known('practice-desk', 482, 166, 38) + text(512, 174, 'Practice Desk', B));
    s += part(text(790, 370, 'The file opens ...', { a: 'middle', c: 'k' }), KP({ on: 7, off: '7@opens', wait: '@waits' })) + part(k.known('person', 512, 256, 56) + text(556, 248, 'Patient file', B) + text(556, 280, 'Practice of Clara', { c: 'k' }), KP({ on: 7, wait: '@opens' }));
    s += part('<g class="own"><rect x="480" y="316" width="620" height="196" rx="14" fill="#E3F1E8" stroke="#7FB59B" stroke-width="1.800"/></g>' + text(508, 356, 'Medicines', B) + ['Ibuprofen', 'Metformin', 'Ramipril'].map(function (q, i) { return k.tick(520, 388 + i * 40) + text(548, 396 + i * 40, q); }).join(''), KP({ on: 7, wait: '@sees' }));
    var UP = [[84, 244, 1112, 372], [84, 88, 1112, 364]];
    return k.typed({ s: s, dy: 0, go: each(7, function (n, mv) { var low = n > 1 && n < 5; k.fly('v21cut', false, [[0, [0, low ? -204 : 0], 1]]); if (n === 2 && mv) k.cam('v21', mv, [[0, null], [800, UP]]); else if (n === 5 && mv) k.cam('v21', mv, [[0, UP], [800, null]]); else k.cam('v21', false, [[0, low ? UP : null]]);
      if (n === 7 && mv) k.fade('v21all', mv, Math.max(20, L(7, '@clara', 0) - 200), 0); else k.see('v21all', n < 7); k.see('z21a', 0); k.see('z21b', 0); if (!mv) return;
      if (n === 5) { var u = L(5, '@tests', 0); k.along('z21a', 'M1076,376 V417 H660', mv, u, 700); k.along('z21b', 'M1102,376 V456', mv, u, 700); }
      if (n === 6) { var w = L(6, '@sends', 0); k.along('z21a', 'M640,120 V231 H1102 V330', mv, w, 900); k.along('z21b', 'M640,120 V231 H1102 V480', mv, w + 700, 1100); } }) }, 7);
  };
})();
