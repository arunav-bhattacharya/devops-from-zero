/* Steps 8, 9 and 12, 13: the map begins: the private network, the subnets, the routes, the way out */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.CLOUD, OK = '#3F8F5F', BAD = '#B4553F', T20 = 'font-size:20px;font-weight:600', E = 'cubic-bezier(.45,0,.2,1)';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var mono = function (x, y, s, z, a, c) { return '<text class="mono" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + (z || 20) + 'px' + (c ? ';fill:' + c : '') + '">' + s + '</text>'; };

  // step 8: her servers and the servers of strangers in two zones, then the frame of the network
  S[8] = function () {
    var s = '', Z = [[110, 142, 520, 494], [650, 142, 520, 494]], V = [96, 190, 1088, 262], RY = 252, i;
    s += part(k.cloudFrame([84, 100, 1112, 546], 22, '#F7F9FD', '#A9B9D6', 1.8) + text(108, 130, 'Region Frankfurt', { s: 'font-size:22px;font-weight:650' }), KP({ on: 0, now: ['5@region'] }));
    Z.forEach(function (r, i) { s += part(k.cloudFrame(r, 16, '#EEF3FB', '#8DA3C4', 1.6, '8 7') + k.known('power', r[0] + 26, r[1] + 24, 26) + text(r[0] + 46, r[1] + 31, 'Zone ' + 'ab'[i], { s: 'font-size:22px;font-weight:650' }), KP({ on: 0, now: ['5@zones'] })); });
    // two servers of Kate, each with a label for its address
    [[150, 'a', '10.0.11.5'], [760, 'b', '10.0.12.7']].forEach(function (q, i) { var x = q[0], o = { on: 1, now: ['1@servers', '2@server'], wait: L(1, '@servers', 0) + i * 200 };
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (RY - 6) + '" width="372" height="112" rx="22"/><g transform="translate(' + x + ' ' + RY + ')">' + k.rack(360, 100, '', 'Server of Kate') + '</g>', KP(o));
      s += part('<rect class="own" x="' + (x + 40) + '" y="' + (RY + 52) + '" width="280" height="34" rx="9" fill="#fff" stroke="#8EA3C6" stroke-width="1.800" stroke-dasharray="7 6"/>' + text(x + 180, RY + 76, 'Address: ?', { a: 'middle', s: T20 }), KP({ on: 2, off: '6@ten', now: ['2@address'], wait: '@address' }));
      s += part('<rect class="own" x="' + (x + 40) + '" y="' + (RY + 52) + '" width="280" height="34" rx="9" fill="#DDE8FB" stroke="#326CE5" stroke-width="1.800"/>' + mono(x + 180, RY + 76, q[2], 22, 'middle'), KP({ on: 6, now: ['6@addresses'], wait: '@ten' })); });
    s += t.ar('M752,304 H578', [566, 304], { on: 2, off: 3, now: [], wait: '@no' }, BAD, { a: 180, dash: 1 }) + t.no(640, 304, { on: 2, off: 3, wait: '@find' });
    // the servers of strangers
    [150, 402, 690, 942].forEach(function (x, i) { s += part('<g transform="translate(' + x + ' 494)" opacity=".62">' + k.rack(200, 74, 'x', '') + '</g>' + text(x + 100, 600, 'Another customer', { a: 'middle', c: 'k', s: T20 }), KP({ on: 3, wait: L(3, '@strangers', 0) - 500 + i * 130 })); });
    // the frame of her network
    s += part(k.cloudFrame(V, 18, 'none', '#326CE5', 3) + '<rect class="own" x="102" y="194" width="1076" height="44" rx="14" fill="#E3ECFC"/>' + k.known('network', 128, 216, 30) + text(152, 224, 'VPC', B), KP({ on: 4, now: ['4@network', '5@belongs'], wait: '@private' }));
    s += t.txt(212, 224, 'virtual private cloud', { on: 4, wait: '@virtual' }, { c: 'k' });
    s += part('<rect class="own" x="1090" y="200" width="54" height="32" rx="8" fill="#326CE5"/>', KP({ on: 7, now: [], wait: '@sixteen' })) + part(mono(960, 224, '10.0.0.0', 26), KP({ on: 6, now: ['6@block'], wait: '@block' })) + part(mono(1093, 224, '/16', 26), KP({ on: 6, off: '7@sixteen', wait: '@block' })) + part(mono(1093, 224, '/16', 26, 'start', '#fff'), KP({ on: 7, wait: '@sixteen' }));
    s += k.roll('r8', 640, 412, ['256', '4,096', '16,384', '32,768', '65,536'], 46, { on: 7, wait: '@more' }, { a: 'middle' }) + t.txt(640, 440, 'addresses', { on: 7, wait: '@addresses' }, { a: 'middle', s: T20 });
    s += t.tag('Her network, over all zones', 640, 412, { on: 5, off: 7, now: [], wait: '@over' });
    return { s: s, dy: 0, go: each(7, function (n, mv) { if (n === 7 && mv) { var u = L(7, '@more', 0); k.rollTo('r8', 5, mv, 0, [[u + 200, 1], [u + 420, 2], [u + 640, 3], [u + 860, 4]]); } else k.rollTo('r8', 5, false, n > 6 ? 4 : 0); }) };
  };

  // step 9: the long block, small pieces of it, and one piece in exactly one zone
  S[9] = function () {
    var s = '', m = '', i, N = 32, bw = 1112 / N;
    s += part('<rect class="hl" x="78" y="88" width="1124" height="56" rx="16"/><rect class="own" x="84" y="94" width="1112" height="44" rx="11" fill="#326CE5"/>' + mono(640, 124, '10.0.0.0/16', 24, 'middle', '#fff'), KP({ on: 0, now: ['2@large'] }));
    s += part(Array.from({ length: N - 1 }, function (_, i) { var x = 84 + (i + 1) * bw; return x > 550 && x < 730 ? '' : '<path class="own" d="M' + x + ',94 V138" stroke="#fff" stroke-width="2.600"/>'; }).join(''), KP({ on: 2, wait: '@cuts' }));
    // the question of the start
    m += [380, 920].map(function (x, i) { return t.tag('Which addresses?', x, 410, { on: 1, off: '2@small', now: [], wait: L(1, i ? '@ones' : '@belong', 0) }); }).join('');
    // the piece, first small, then as a frame in zone a
    m += '<g id="p9">' + part('<rect class="hl" x="-6" y="-6" width="508" height="140" rx="18"/><rect class="own" x="0" y="0" width="496" height="128" rx="12" fill="#D6E3FB" stroke="#326CE5" stroke-width="2"/>' + text(248, 58, 'Subnet', { a: 'middle', s: 'font-size:30px;font-weight:650' }), KP({ on: 2, off: '6@reach', now: ['2@subnet', '3@stands'], wait: '@small' })) + part(mono(248, 98, '/24', 30, 'middle'), KP({ on: 4, off: '6@reach', now: ['4@slash'], wait: '@slash' })) + '</g>';
    m += part('<rect class="own" x="430" y="470" width="420" height="110" rx="12" fill="#FBE9E3" stroke="' + BAD + '" stroke-width="2.200" stroke-dasharray="9 7"/>' + text(640, 520, 'Over two zones', { a: 'middle', s: 'font-weight:650' }) + k.xmark(640, 552), KP({ on: 3, off: 4, wait: '@cannot' }));
    // 256 squares, five of them kept
    m += k.grid(146, 442, 32, 256, 14, '#7FA6E8', { on: 4, off: '6@needs', wait: '@two' }) + k.grid(146, 442, 32, 256, 14, '#5B6780', { on: 5, off: '6@needs', wait: '@five' }, { pick: [0, 1, 2, 3, 255] });
    m += t.txt(370, 590, '256 addresses', { on: 4, off: '5@five', wait: '@addresses' }, { a: 'middle', s: 'font-size:26px;font-weight:650' }) + t.txt(370, 590, '5 for AWS, 251 free', { on: 5, off: '6@needs', wait: '@five' }, { a: 'middle', s: 'font-size:26px;font-weight:650' });
    // what the two kinds are, until the four names are there
    m += part(k.known('cloud', 170, 356, 40) + text(202, 364, 'The internet can reach it', { s: 'font-size:22px' }), KP({ on: 6, wait: '@reach' })) + part(k.known('firewall', 170, 530, 40) + text(202, 538, 'The internet cannot reach it', { s: 'font-size:22px' }), KP({ on: 6, wait: '@cannot' }));
    m += part(k.known('cloud', 710, 356, 40) + text(742, 364, 'The internet can reach it', { s: 'font-size:22px' }), KP({ on: 7, wait: '@zones' })) + part(k.known('firewall', 710, 530, 40) + text(742, 538, 'The internet cannot reach it', { s: 'font-size:22px' }), KP({ on: 7, wait: '@zones+250' }));
    s += k.cloudMap('v9', { region: 1, zones: 1, vpc: 1, puba: { on: 6, now: ['6@internet'], wait: '@reach' }, priva: { on: 6, now: ['6@cannot'], wait: '@cannot' }, pubb: { on: 7, now: ['7@four'], wait: '@zones' }, privb: { on: 7, now: ['7@four'], wait: '@zones+250' } }, { short: 1, more: m });
    return { s: s, dy: 0, go: each(7, function (n, mv) { var A = [84 + 7 * bw, 96], Q = [122, 276], u; k.cam('v9', false, [[0, null]]);
      if (n < 3) { if (n === 2 && mv) { u = L(2, '@small', 0); k.morph('p9', mv, [[0, A, .07, 1], [u, A, .07, 1], [u + 800, [196, 320], .7, 1]]); } else k.morph('p9', false, [[0, [196, 320], .7, 1]]); }
      else if (n === 3 && mv) { u = L(3, '@stands', 0); k.morph('p9', mv, [[0, [196, 320], .7, 1], [u, [196, 320], .7, 1], [u + 700, Q, 1, 1]]); } else k.morph('p9', false, [[0, Q, 1, 1]]); }) };
  };

  // step 12: the table of each subnet stands in the subnet. The camera goes into one table first
  S[12] = function () {
    var s = '', m = '', ALL = ['puba', 'pubb', 'priva', 'privb'];
    var row = function (n, i, a, b, o, bar) { var r = C[n], y = r[1] + 28 + 34 * (i + 1); return part('<rect class="own" x="' + (r[0] + 14) + '" y="' + (y - 23) + '" width="' + (r[2] - 28) + '" height="31" rx="7" fill="' + (bar ? '#CFE8D8' : '#fff') + '" stroke="' + (bar ? OK : '#C3D1E8') + '" stroke-width="1.200"/>' + a.replace(/@x/g, r[0] + 26).replace(/@y/g, y) + text(r[0] + 256, y, b, { s: T20 }), KP(o)); };
    var NET = '<text class="mono" x="@x" y="@y" style="font-size:20px">10.0.0.0/16</text>', ALLA = '<text x="@x" y="@y" style="font-size:20px">All other addresses</text>';
    ALL.forEach(function (n) { m += k.cloudFree(n, /^pub/.test(n) ? { on: 0, off: 2 } : { on: 0 }); });
    ALL.forEach(function (n) { var one = n === 'puba', r = C[n], pub = /^pub/.test(n);
      m += row(n, 0, NET, 'This network', { on: 4, wait: one ? 620 : 0 });
      if (pub) m += row(n, 1, ALLA, 'Internet gateway', { on: 6, off: '7@line', wait: L(6, '@second', 0) + (one ? 0 : 200) }) + row(n, 1, ALLA, 'Internet gateway', { on: 7, wait: '@line' }, 1); });
    // the first table, large: its head, and the line that is always there
    m += part(text(148, 338, 'For these addresses', { s: T20 }), KP({ on: 2, off: 4, wait: '@these' })) + part(text(378, 338, 'go this way', { s: T20 }), KP({ on: 2, off: 4, wait: '@go' })) + row('puba', 1, NET, 'This network', { on: 3, off: 4, wait: '@line' });
    m += t.tag('No way to the internet', 640, 417, { on: 1, off: 2, now: [], wait: '@no' });
    // the four subnets reach each other
    m += part('<g class="own" fill="none" stroke="#326CE5" stroke-width="3.400"><path d="M618,340 H662 M618,540 H662 M370,404 V430 M910,404 V430 M606,404 L674,430 M674,404 L606,430"/></g>', KP({ on: 4, off: 6, wait: '@reach' }));
    ['ina', 'inb'].forEach(function (n) { m += part('<path class="own" d="' + (n === 'ina' ? 'M626,222 V234 H370 V270' : 'M654,222 V234 H910 V270') + '" fill="none" stroke="' + OK + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>', KP({ on: 6, wait: '@go' })); });
    m += k.cloudWay('in0', { on: 6, wait: '@gateway' }, OK) + k.dot('d12a', OK) + k.dot('d12b', OK) + k.dot('d12c') + k.dot('d12d');
    s += k.cloudMap('v12', { internet: { on: 1, now: ['1@internet'], wait: '@internet' }, region: 1, zones: 1, vpc: 1, igw: { on: 5, now: ['5@gate', '6@gateway'], wait: '@gate' }, puba: 1, pubb: 1, priva: 1, privb: 1 }, { more: m });
    var IN = [[100, 250, 540, 270], [84, 92, 1112, 556]];
    return { s: s, dy: 0, go: each(7, function (n, mv) { ['a', 'b', 'c', 'd'].forEach(function (q) { k.see('d12' + q, 0); });
      if (n === 2 && mv) k.cam('v12', mv, [[0, null], [L(2, '@route', 0) - 200, null], [L(2, '@route', 0) + 1000, IN]]); else if (n === 4 && mv) k.cam('v12', mv, [[0, IN], [900, null]]); else k.cam('v12', false, [[0, n === 2 || n === 3 ? IN : null]]);
      if (mv && n === 4) { k.along('d12c', 'M560,340 H720', mv, L(4, '@reach', 0) + 300, 700); k.along('d12d', 'M370,380 V500', mv, L(4, '@each', 0) + 200, 700); }
      if (mv && n === 6) { k.along('d12a', 'M640,250 V234 H370 V300', mv, L(6, '@all', 0) + 100, 1000); k.along('d12b', 'M640,250 V234 H910 V300', mv, L(6, '@all', 0) + 100, 1000); } }) };
  };
})();
