/* Steps 8 to 11, 14 and 15: the private network, a block of addresses, the slash, the subnets, the private address, the routes */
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
    [[150], [760]].forEach(function (q, i) { var x = q[0], o = { on: 1, now: ['1@servers', '2@server'], wait: L(1, '@servers', 0) + i * 200 };
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (RY - 6) + '" width="372" height="112" rx="22"/><g transform="translate(' + x + ' ' + RY + ')">' + k.rack(360, 100, '', 'Server of Kate') + '</g>', KP(o));
      s += part('<rect class="own" x="' + (x + 40) + '" y="' + (RY + 52) + '" width="280" height="34" rx="9" fill="#fff" stroke="#8EA3C6" stroke-width="1.800" stroke-dasharray="7 6"/>' + text(x + 180, RY + 76, 'Address: ?', { a: 'middle', s: T20 }), KP({ on: 2, now: ['2@address', '6@addresses'], wait: '@address' })); });
    s += t.ar('M752,304 H578', [566, 304], { on: 2, off: 3, now: [], wait: '@no' }, BAD, { a: 180, dash: 1 }) + t.no(640, 304, { on: 2, off: 3, wait: '@find' });
    // the servers of strangers
    [150, 402, 690, 942].forEach(function (x, i) { s += part('<g transform="translate(' + x + ' 494)" opacity=".62">' + k.rack(200, 74, 'x', '') + '</g>' + text(x + 100, 600, 'Another customer', { a: 'middle', c: 'k', s: T20 }), KP({ on: 3, wait: L(3, '@strangers', 0) - 500 + i * 130 })); });
    // the frame of her network
    s += part(k.cloudFrame(V, 18, 'none', '#326CE5', 3) + '<rect class="own" x="102" y="194" width="1076" height="44" rx="14" fill="#E3ECFC"/>' + k.known('network', 128, 216, 30) + text(152, 224, 'VPC', B), KP({ on: 4, now: ['4@network', '5@belongs'], wait: '@private' }));
    s += t.txt(212, 224, 'virtual private cloud', { on: 4, wait: '@virtual' }, { c: 'k' });
    s += t.tag('Which addresses, and how many?', 640, 412, { on: 6, now: ['6@which'], wait: '@which' }) + t.tag('Her network, over all zones', 640, 412, { on: 5, off: 6, now: [], wait: '@over' });
    return { s: s, dy: 0 };
  };

  // the four numbers of an address as fields: v = the numbers, x of the first one, y, width, height, gap
  var LOCK = function (x, y) { return '<g class="own" transform="translate(' + x + ' ' + y + ')"><circle r="17" fill="#326CE5" stroke="#fff" stroke-width="2.400"/><rect x="-7" y="-2" width="14" height="10" rx="2" fill="#fff"/><path d="M-4.500,-2 v-3 a4.500,4.500 0 0 1 9,0 v3" fill="none" stroke="#fff" stroke-width="2.200"/></g>'; };

  // step 9: 256 addresses, counted; one address in the block and one outside
  S[9] = function () {
    var s = '', W = 206, H = 104, g = 40, X = 168, Y = 112, x = function (i) { return X + i * (W + g); }, i;
    var fld = function (i, q, c, o, z) { return part('<rect class="hl" x="' + (x(i) - 6) + '" y="' + (Y - 6) + '" width="' + (W + 12) + '" height="' + (H + 12) + '" rx="20"/><rect class="own" x="' + x(i) + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="15" fill="' + (c ? '#326CE5' : '#EEF3FC') + '" stroke="' + (c ? '#326CE5' : '#8DA3C4') + '" stroke-width="2"/>' + mono(x(i) + W / 2, Y + 68, q, z || 54, 'middle', c ? '#fff' : '#1F2A44'), KP(o)); };
    for (i = 0; i < 4; i++) { s += fld(i, '0 – 255', 0, { on: 1, off: i < 3 ? 3 : '4@first', now: i < 3 ? [] : ['3@last'], wait: L(1, '@four', 0) + i * 220 }, 36); if (i < 3) s += part('<circle class="own" cx="' + (x(i) + W + g / 2) + '" cy="' + (Y + H - 10) + '" r="7" fill="#1F2A44"/>', KP({ on: 1, wait: L(1, '@four', 0) + i * 220 + 100 })); }
    s += t.txt(640, 400, 'Each number: from 0 to 255', { on: 1, off: 2, wait: '@each' }, { a: 'middle', s: 'font-size:44px;font-weight:700' }) + t.txt(640, 390, '0, 1, 2 ... 255', { on: 2, off: 3, wait: '@zero' }, { a: 'middle', s: 'font-size:44px;font-weight:700' }) + t.txt(640, 450, '256 values for each number', { on: 2, off: 3, wait: '@two' }, { a: 'middle', s: 'font-size:36px;font-weight:650' }) + part(mono(640, 410, '10.0.1.?', 60, 'middle'), KP({ on: 3, off: 4, now: [], wait: '@only' }));
    ['10', '0', '1'].forEach(function (q, i) { s += fld(i, q, 1, { on: 3, now: i === 2 ? ['7@third'] : [], wait: ['@ten', '@zero', '@one'][i] }) + part(LOCK(x(i) + W - 6, Y + 4), KP({ on: 3, wait: ['@ten', '@zero', '@one'][i] })); });
    s += part('<rect class="own" x="' + x(3) + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="15" fill="#E3F1E8" stroke="' + OK + '" stroke-width="2.600"/>', KP({ on: 4, wait: '@first' })) + k.roll('r9', x(3) + W / 2, Y + 70, ['0', '1', '2', '3', '...', '255'], 54, { on: 4, off: 6, wait: '@first' }, { a: 'middle' }) + part(mono(x(3) + W / 2, Y + 70, '7', 54, 'middle'), KP({ on: 6, wait: 0 })) + t.txt(x(3) + W / 2, 254, 'free', { on: 3, wait: '@last' }, { a: 'middle', s: 'font-size:26px;font-weight:650;fill:' + OK }) + t.txt(x(1) + W / 2, 254, 'fixed', { on: 3, wait: '@fixes' }, { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#326CE5' });
    // the block: one square for each address
    s += part('<rect class="hl" x="284" y="286" width="712" height="206" rx="22"/><rect class="own" x="290" y="292" width="700" height="194" rx="16" fill="#EEF3FC" stroke="#326CE5" stroke-width="3"/>' + mono(314, 326, '10.0.1.0', 22) + mono(966, 326, '10.0.1.255', 22, 'end'), KP({ on: 5, now: ['5@block'], wait: '@group' }));
    s += k.grid(352, 338, 32, 256, 18, '#7FA6E8', { on: 4, off: '5@addresses', wait: '@next' }) + k.grid(352, 338, 32, 256, 18, '#326CE5', { on: 5, wait: '@addresses' });
    s += t.txt(640, 540, 'A block of 256 addresses', { on: 5, off: 6, wait: '@block' }, { a: 'middle', s: 'font-size:36px;font-weight:700' });
    [['10.0.<tspan fill="' + OK + '">1</tspan>.7', 'In the block', 1, 6, '@is', '@yes', 96], ['10.0.<tspan fill="' + BAD + '">2</tspan>.7', 'Not in the block', 0, 7, '@is', '@no', 660]].forEach(function (q) { s += part('<rect class="hl" x="' + (q[6] - 6) + '" y="516" width="536" height="116" rx="20"/><rect class="sheet" x="' + q[6] + '" y="522" width="524" height="104" rx="15"/>' + mono(q[6] + 28, 586, q[0], 36), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })) + part((q[2] ? k.tick : k.xmark)(q[6] + 272, 574) + text(q[6] + 298, 583, q[1], { s: 'font-size:26px;font-weight:650' }), KP({ on: q[3], now: [], wait: q[5] })); });
    return { s: s, dy: 0, go: each(7, function (n, mv) { var u; if (n === 4 && mv) { u = L(4, '@next', 0); k.rollTo('r9', 6, mv, 0, [[u, 1], [u + 500, 2], [u + 900, 3], [u + 1300, 4], [L(4, '@two', 0), 5]]); } else k.rollTo('r9', 6, false, n > 4 ? 5 : 0); }) };
  };

  // step 10: each number is eight digits of 0 and 1; the slash counts the fixed ones
  S[10] = function () {
    var s = '', W = 254, g = 24, X = 96, Y = 212, x = function (i) { return X + i * (W + g); }, BIT = { 10: '00001010', 0: '00000000', 1: '00000001' };
    // one row: the block as text, and its four numbers. fix = how many numbers are fixed
    var row = function (v, slash, fix, on, off, w, now) { var o = { on: on, off: off, now: [], wait: w }, q = part('<rect class="hl" x="330" y="100" width="620" height="84" rx="22"/><text class="mono" x="640" y="160" text-anchor="middle" style="font-size:58px;font-weight:700;fill:#1F2A44">' + v.join('.') + '<tspan fill="#326CE5">/' + slash + '</tspan></text>', KP(Object.assign({}, o, { now: now || [] })));
      return q + v.map(function (d, i) { var f = i < fix, oo = Object.assign({}, o, on === 1 ? { on: 2, wait: '@computer' } : 0); return part('<rect class="own" x="' + x(i) + '" y="' + Y + '" width="' + W + '" height="126" rx="15" fill="#EEF3FC" stroke="#8DA3C4" stroke-width="2"/>' + mono(x(i) + W / 2, Y + 50, d, 42, 'middle') + mono(x(i) + W / 2, Y + 100, BIT[d], 38, 'middle', '#4A5670'), KP(oo)) + (f ? part('<rect class="own" x="' + x(i) + '" y="' + Y + '" width="' + W + '" height="126" rx="15" fill="#326CE5"/>' + mono(x(i) + W / 2, Y + 50, d, 42, 'middle', '#fff') + mono(x(i) + W / 2, Y + 100, BIT[d], 38, 'middle', '#fff') + LOCK(x(i) + W - 8, Y + 6), KP(Object.assign({}, o, on === 1 ? { on: 3, wait: L(3, '@three', 0) + i * 260 } : on === 4 ? { wait: L(4, '@fixes', 0) + i * 260 } : 0))) : ''); }).join(''); };
    s += row([10, 0, 1, 0], 24, 3, 1, 4, '@short', ['1@stands', '1@twenty']) + row([10, 0, 0, 0], 16, 2, 4, 8, 0, ['4@fixes']) + row([0, 0, 0, 0], 0, 0, 8, 9, 0, ['8@fixes', '8@block']) + row([10, 0, 0, 0], 16, 2, 9, 99, 0, ['9@block']);
    var line = function (q, o) { return t.txt(640, 500, q, o, { a: 'middle', s: 'font-size:46px;font-weight:700' }); };
    s += t.txt(640, 470, 'Why 24?', { on: 1, off: 2, wait: '@why' }, { a: 'middle', s: 'font-size:64px;font-weight:700' }) + line('Each number: 8 digits of 0 and 1', { on: 2, off: 3, wait: '@eight' }) + line('8 + 8 + 8 = 24 fixed digits', { on: 3, off: 4, wait: '@eight' }) + line('8 + 8 = 16 fixed digits', { on: 4, off: 5, wait: '@eight' });
    s += t.txt(x(3) + W / 2, 388, 'free: 256', { on: 3, off: 4, wait: '@fixed' }, { a: 'middle', s: 'font-size:26px;font-weight:650;fill:' + OK }) + t.txt((x(2) + x(3) + W) / 2, 388, 'free: 256 × 256', { on: 4, off: 8, wait: '@free' }, { a: 'middle', s: 'font-size:26px;font-weight:650;fill:' + OK });
    // the third number: one small block for each value
    s += part('<rect class="sheet" x="96" y="428" width="1088" height="210" rx="16"/>', KP({ on: 5, off: 7, wait: 0 })) + k.grid(124, 452, 32, 256, 20, '#7FA6E8', { on: 5, off: 7, wait: '@values' }) + k.grid(124, 452, 32, 1, 20, OK, { on: 5, off: 7, wait: '@each' });
    s += t.txt(800, 476, 'One square: one block', { on: 5, off: 7, wait: '@each' }, { s: 'font-size:25px;font-weight:650' }) + t.txt(800, 510, 'of 256 addresses', { on: 5, off: 7, wait: '@block' }, { s: 'font-size:25px;font-weight:650' }) + part('<rect class="hl" x="790" y="542" width="380" height="80" rx="16"/>' + text(800, 562, '256 × 256 =', { s: 'font-size:25px;font-weight:600' }) + text(800, 610, '65,536', { s: 'font-size:44px;font-weight:700;fill:#326CE5' }), KP({ on: 6, off: 7, now: ['6@addresses'], wait: '@more' })) + t.txt(124, 628, 'The third number: 0 to 255', { on: 5, off: 7, wait: '@values' }, { c: 'k', s: 'font-size:20px' });
    // small number, large block
    s += part('<rect class="hl" x="90" y="432" width="1100" height="86" rx="18"/><rect class="own" x="96" y="438" width="1088" height="74" rx="13" fill="#326CE5"/>' + mono(124, 485, '/16', 34, 'start', '#fff') + '<text class="onb" x="1156" y="484" text-anchor="end" style="font-size:27px;font-weight:650;fill:#fff">65,536 addresses</text>', KP({ on: 7, off: 8, now: ['7@smaller', '7@larger'], wait: '@smaller' })) + part('<rect class="own" x="96" y="540" width="100" height="74" rx="13" fill="' + OK + '"/>' + mono(146, 587, '/24', 34, 'middle', '#fff') + text(220, 586, '256 addresses', { s: 'font-size:27px;font-weight:650' }), KP({ on: 7, off: 8, now: [], wait: 200 }));
    s += t.txt(640, 420, 'Nothing is fixed', { on: 8, off: 9, wait: '@nothing' }, { a: 'middle', s: 'font-size:34px;font-weight:700' }) + part('<rect class="hl" x="334" y="454" width="612" height="136" rx="24"/><rect class="sheet" x="340" y="460" width="600" height="124" rx="18"/>' + k.known('cloud', 410, 522, 76) + text(470, 534, 'All addresses of the world', { s: 'font-size:32px;font-weight:700' }), KP({ on: 8, off: 9, now: ['8@addresses'], wait: '@means' }));
    s += part('<rect class="hl" x="334" y="434" width="612" height="156" rx="24"/><rect class="sheet" x="340" y="440" width="600" height="144" rx="18"/>' + k.known('network', 410, 512, 76) + text(470, 504, 'The network of Kate', { s: 'font-size:32px;font-weight:700' }) + text(470, 546, 'Room for 256 small blocks', { c: 'k', s: 'font-size:26px' }), KP({ on: 9, now: ['9@network'], wait: '@network' }));
    return { s: s, dy: 0 };
  };

  // step 11: the long block, small pieces of it, and one piece in exactly one zone
  S[11] = function () {
    var s = '', m = '', i, N = 32, bw = 1112 / N;
    s += part('<rect class="hl" x="78" y="88" width="1124" height="56" rx="16"/><rect class="own" x="84" y="94" width="1112" height="44" rx="11" fill="#326CE5"/>' + mono(640, 124, '10.0.0.0/16', 24, 'middle', '#fff'), KP({ on: 0, now: ['2@large'] }));
    s += part(Array.from({ length: N - 1 }, function (_, i) { var x = 84 + (i + 1) * bw; return x > 550 && x < 730 ? '' : '<path class="own" d="M' + x + ',94 V138" stroke="#fff" stroke-width="2.600"/>'; }).join(''), KP({ on: 2, wait: '@cuts' }));
    // the question of the start
    m += [380, 920].map(function (x, i) { return t.tag('Which addresses?', x, 410, { on: 1, off: '2@small', now: [], wait: L(1, i ? '@ones' : '@belong', 0) }); }).join('');
    // the piece, first small, then as a frame in zone a
    m += '<g id="p9">' + part('<rect class="hl" x="-6" y="-6" width="508" height="140" rx="18"/><rect class="own" x="0" y="0" width="496" height="128" rx="12" fill="#D6E3FB" stroke="#326CE5" stroke-width="2"/>' + text(248, 58, 'Subnet', { a: 'middle', s: 'font-size:30px;font-weight:650' }), KP({ on: 2, off: '6@reach', now: ['2@subnet', '3@stands'], wait: '@small' })) + part(mono(248, 98, '/24', 30, 'middle'), KP({ on: 4, off: '6@reach', now: ['4@with'], wait: '@with' })) + '</g>';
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

  // step 14: the same address in two networks, and the one that exists only one time
  S[14] = function () {
    var s = '', F = [[96, 236, 520, 270], [664, 236, 520, 270]], N = ['Network of Kate', 'A different company'], PUB = '198.51.100.20', PRI = '10.0.1.5', RY = 304;
    s += part('<rect class="hl" x="510" y="98" width="260" height="66" rx="22"/>' + k.known('cloud', 560, 131, 58) + text(602, 141, 'Internet', { s: 'font-size:26px;font-weight:700' }), KP({ on: 3, now: ['3@internet', '6@internet'], wait: 0 }));
    F.forEach(function (r, i) { var o = { on: 1, now: i ? ['1@different', '2@separate'] : ['1@kate', '2@separate'], wait: i ? '@different' : 0 };
      s += part(k.cloudFrame(r, 18, i ? '#F3F4F7' : '#EEF3FB', i ? '#8C99B0' : '#326CE5', 2.6) + k.known('network', r[0] + 34, r[1] + 32, 34, i ? { c: '#7A879E' } : 0) + text(r[0] + 60, r[1] + 41, N[i], { s: 'font-size:24px;font-weight:700' }), KP(o)) + part('<g transform="translate(' + (r[0] + 60) + ' ' + RY + ')">' + k.rack(400, 110, '', 'Server') + '</g>', KP({ on: 1, now: [], wait: o.wait }));
      s += part('<rect class="hl" x="' + (r[0] + 84) + '" y="' + (RY + 45) + '" width="352" height="58" rx="15"/><rect class="own" x="' + (r[0] + 90) + '" y="' + (RY + 51) + '" width="340" height="46" rx="10" fill="#ECEAF8" stroke="#7657B8" stroke-width="2"/>' + mono(r[0] + 260, RY + 84, PRI, 28, 'middle'), KP({ on: 1, now: i ? ['1@has#2'] : ['1@address', '3@address'], wait: i ? '@has#2' : '@address' }));
      s += t.tag('Private address', r[0] + 260, 460, { on: 5, off: i ? undefined : '6@needs', now: ['5@private'], wait: '@private' }); });
    s += part('<path class="own" d="M640,250 V494" stroke="#8C99B0" stroke-width="3" stroke-dasharray="8 8"/>', KP({ on: 2, off: 3, wait: '@never' })) + part(k.tick(394, 562) + text(420, 571, 'Two separate networks: they never meet', { s: 'font-size:26px;font-weight:650;fill:' + OK }), KP({ on: 2, off: 3, now: [], wait: '@fine' }));
    var env = function (q, c) { return '<g class="own"><rect x="-128" y="-24" width="256" height="48" rx="10" fill="#fff" stroke="' + c + '" stroke-width="2.600"/></g>' + mono(0, 7, 'to: ' + q, 21, 'middle'); };
    s += part('<g transform="translate(640 200)">' + env(PRI, '#2C4273') + '</g>', KP({ on: 3, off: '4@throw', now: ['3@message'], wait: '@message' })) + t.ar('M506,206 C420,206 356,210 356,222', [356, 232], { on: 3, off: 5, now: [], wait: '@which' }, '#8794AE', { a: 90, dash: 1 }) + t.ar('M774,206 C860,206 924,210 924,222', [924, 232], { on: 3, off: 5, now: [], wait: '@which' }, '#8794AE', { a: 90, dash: 1 }) + part('<g class="own"><circle cx="640" cy="560" r="34" fill="#2E5FB4"/></g><text x="640" y="576" text-anchor="middle" style="font-size:44px;font-weight:700;fill:#fff">?</text>' + text(690, 570, 'Which one?', { s: 'font-size:28px;font-weight:700' }), KP({ on: 3, off: '4@throw', now: ['3@mean'], wait: '@which' }));
    s += part('<g transform="translate(640 200)" opacity=".5">' + env(PRI, BAD) + '</g>' + k.xmark(768, 178), KP({ on: 4, off: 5, now: [], wait: '@throw' })) + t.tag('Routers throw it away', 640, 562, { on: 4, off: 5, now: ['4@away'], wait: '@throw' });
    s += part('<rect class="hl" x="314" y="528" width="652" height="76" rx="18"/><rect class="sheet" x="320" y="534" width="640" height="64" rx="14"/>' + mono(350, 576, '10. ...', 28, 'start', '#7657B8') + text(496, 575, 'always private: only in its own network', { s: 'font-size:23px;font-weight:600' }), KP({ on: 5, off: 6, now: ['5@begin'], wait: '@all' }));
    s += part('<rect class="hl" x="180" y="422" width="352" height="64" rx="16"/><rect class="own" x="186" y="428" width="340" height="52" rx="11" fill="#E3F1E8" stroke="' + OK + '" stroke-width="2.600"/>' + mono(356, 464, PUB, 28, 'middle'), KP({ on: 6, now: ['6@address', '7@public'], wait: '@needs' }));
    s += t.txt(356, 552, 'One time in the world', { on: 6, off: 7, wait: '@one' }, { a: 'middle', s: 'font-size:27px;font-weight:650' }) + t.tag('Public address', 356, 540, { on: 7, now: ['7@public'], wait: '@public' }) + t.txt(356, 600, 'Rented from AWS, only for parts that need it', { on: 7, wait: '@rents' }, { a: 'middle', c: 'k', s: 'font-size:23px' });
    s += '<g id="e14">' + part(env(PUB, OK), KP({ on: 0 })) + '</g>';
    return { s: s, dy: 0, go: each(7, function (n, mv) { if (n === 6 && mv) { var u = L(6, '@world', 0); k.fly('e14', mv, [[0, [640, 200], 0], [u, [640, 200], 0], [u + 150, [640, 200], 1], [u + 900, [356, 200], 1]]); } else k.fly('e14', false, [[0, [356, 200], n > 5 ? 1 : 0]]); }) };
  };

  // step 15: the table of each subnet stands in the subnet. The camera goes into one table first
  S[15] = function () {
    var s = '', m = '', ALL = ['puba', 'pubb', 'priva', 'privb'];
    var row = function (n, i, a, b, o, bar) { var r = C[n], y = r[1] + 28 + 34 * (i + 1); return part('<rect class="own" x="' + (r[0] + 14) + '" y="' + (y - 23) + '" width="' + (r[2] - 28) + '" height="31" rx="7" fill="' + (bar ? '#CFE8D8' : '#fff') + '" stroke="' + (bar ? OK : '#C3D1E8') + '" stroke-width="1.200"/>' + a.replace(/@x/g, r[0] + 26).replace(/@y/g, y) + text(r[0] + 256, y, b, { s: T20 }), KP(o)); };
    var ZERO = '<text class="mono" x="@x" y="@y" style="font-size:20px">0.0.0.0/0</text>';
    var NET = '<text class="mono" x="@x" y="@y" style="font-size:20px">10.0.0.0/16</text>', ALLA = '<text x="@x" y="@y" style="font-size:20px">All other addresses</text>';
    ALL.forEach(function (n) { m += k.cloudFree(n, /^pub/.test(n) ? { on: 0, off: 2 } : { on: 0 }); });
    ALL.forEach(function (n) { var one = n === 'puba', r = C[n], pub = /^pub/.test(n);
      m += row(n, 0, NET, 'This network', { on: 4, wait: one ? 620 : 0 });
      if (pub) m += row(n, 1, ALLA, 'Internet gateway', { on: 6, off: '7@begins', wait: L(6, '@second', 0) + (one ? 0 : 200) }) + row(n, 1, ZERO, 'Internet gateway', { on: 7, off: '8@line', wait: '@begins' }) + row(n, 1, ZERO, 'Internet gateway', { on: 8, wait: '@line' }, 1); });
    // the first table, large: its head, and the line that is always there
    m += part(text(148, 338, 'For these addresses', { s: T20 }), KP({ on: 2, off: 4, wait: '@these' })) + part(text(378, 338, 'go this way', { s: T20 }), KP({ on: 2, off: 4, wait: '@go' })) + row('puba', 1, NET, 'This network', { on: 3, off: 4, wait: '@line' });
    m += t.tag('No way to the internet', 640, 206, { on: 1, off: 2, now: [], wait: '@no' });
    // the four subnets reach each other
    m += part('<g class="own" fill="none" stroke="#326CE5" stroke-width="3.400"><path d="M618,340 H662 M618,540 H662 M370,404 V430 M910,404 V430 M606,404 L674,430 M674,404 L606,430"/></g>', KP({ on: 4, off: 6, wait: '@reach' }));
    ['ina', 'inb'].forEach(function (n) { m += part('<path class="own" d="' + (n === 'ina' ? 'M626,222 V234 H370 V270' : 'M654,222 V234 H910 V270') + '" fill="none" stroke="' + OK + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>', KP({ on: 6, wait: '@go' })); });
    m += k.cloudWay('in0', { on: 6, wait: '@gateway' }, OK) + k.dot('d12a', OK) + k.dot('d12b', OK) + k.dot('d12c') + k.dot('d12d');
    s += k.cloudMap('v12', { internet: { on: 1, now: ['1@internet'], wait: '@internet' }, region: 1, zones: 1, vpc: 1, igw: { on: 5, now: ['5@gate', '6@gateway'], wait: '@gate' }, puba: 1, pubb: 1, priva: 1, privb: 1 }, { more: m });
    var IN = [[100, 250, 540, 270], [84, 92, 1112, 556]];
    return { s: s, dy: 0, go: each(8, function (n, mv) { ['a', 'b', 'c', 'd'].forEach(function (q) { k.see('d12' + q, 0); });
      if (n === 2 && mv) k.cam('v12', mv, [[0, null], [L(2, '@route', 0) - 200, null], [L(2, '@route', 0) + 1000, IN]]); else if (n === 4 && mv) k.cam('v12', mv, [[0, IN], [900, null]]); else k.cam('v12', false, [[0, n === 2 || n === 3 ? IN : null]]);
      if (mv && n === 4) { k.along('d12c', 'M560,340 H720', mv, L(4, '@reach', 0) + 300, 700); k.along('d12d', 'M370,380 V500', mv, L(4, '@each', 0) + 200, 700); }
      if (mv && n === 6) { k.along('d12a', 'M640,250 V234 H370 V300', mv, L(6, '@all', 0) + 100, 1000); k.along('d12b', 'M640,250 V234 H910 V300', mv, L(6, '@all', 0) + 100, 1000); } }) };
  };
})();
