/* Steps 19 to 21: the map and for_each, the way from count with a moved block, and Berlin goes out again. The files are labs/teashop/cities/named/; output: redo/brief/runs/d32/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, H = k.h32, o = H.o, each = H.each, mono = H.mono, CC = H.ID.c, V = function (s) { return D.s(s); };
  var RED = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }, IN = function (s) { return '<tspan fill="#CF8E6D">${</tspan>' + s + '<tspan fill="#CF8E6D">}</tspan>'; }, YES = '  Enter a value: <tspan font-weight="700" fill="#6FD38F">yes</tspan>', N = ['shop["berlin"]', 'shop["oslo"]', 'shop["rome"]'];

  // step 19: the list becomes a map, count becomes for_each
  S[19] = function () {
    var s = '', W = 600, y = function (i) { return 174 + i * 29; }, z = function (i) { return 482 + i * 27; }, K = function (i, n, q, op, kind) { return t.src(106, y(i), W - 20, n, q, op, kind); }, J = function (i, n, q, op, kind) { return t.src(106, z(i), W - 20, n, q, op, kind); };
    s += t.ide(96, 104, W, 288, 'main.tf', { on: 0, now: [] }) + K(0, 10, D.k('variable') + ' ' + V('"cities"') + ' {', { on: 0, now: [] });
    s += K(1, 11, '  type    = ' + D.k('list') + '(' + D.k('string') + ')', { on: 0, off: '1@map', now: ['1@list'] }) + K(2, 12, '  default = [' + V('"berlin"') + ', ' + V('"oslo"') + ', ' + V('"rome"') + ']', { on: 0, off: '1@map', now: ['1@list'] }) + K(3, 13, '}', { on: 0, off: '1@map', now: [] });
    s += K(1, 11, '  type = ' + D.k('map') + '(' + D.k('number') + ')', o(1, '@map', ['1@map'])) + K(2, 12, '  default = {', o(1, '@map+100')) + ['berlin = ', 'oslo   = ', 'rome   = '].map(function (q, i) { return K(3 + i, 13 + i, '    ' + q + D.n(String(H.PORT[i])), o(1, '@map+' + (200 + i * 120), ['2@pairs'].concat(i === 1 ? ['6@port'] : []))); }).join('') + K(6, 16, '  }', o(1, '@map+560')) + K(7, 22, '}', o(1, '@map+640'));
    // the map as a table
    s += H.box(728, 104, 456, 288, text(752, 146, 'A map', { s: 'font-size:26px;font-weight:650' }) + '<path class="rule" d="M728,164 H1184"/>', o(1, '@map', ['1@map'])) + t.txt(770, 200, 'Key: the city', o(2, '@key', ['2@city']), { s: 'font-weight:650;fill:#1D4FA3' }) + t.txt(980, 200, 'Value: the port', o(2, '@value', ['2@port']), { s: 'font-weight:650;fill:#2B6B49' });
    [0, 1, 2].forEach(function (i) { var yy = 218 + i * 56; s += H.item(752, yy, H.KEY[i], o(1, '@map+' + (300 + i * 120), ['2@key'].concat(i === 1 ? ['6@beside'] : [])), { w: 190, h: 46 }) + H.item(970, yy, String(H.PORT[i]), o(1, '@map+' + (300 + i * 120), ['2@value'].concat(i === 1 ? ['6@beside'] : [])), { w: 190, h: 46 }) + part('<path class="own" d="M946,' + (yy + 23) + ' H966" stroke="#8DA3C4" stroke-width="3.4" stroke-linecap="round"/>', KP(o(2, '@pairs'))); });
    // the block of the container
    var R19 = H.rise('r19', s, 3, 120, 6); s = R19.s + t.ide(96, 410, W, 230, 'main.tf', o(3, 0, ['3@block'])) + J(0, 33, D.k('resource') + ' ' + V('"docker_container"') + ' ' + V('"shop"') + ' {', o(3, 0)) + J(1, 34, '  count    = length(var.cities)', o(3, 0, [], '3@takes')) + J(1, 34, '  count    = length(var.cities)', o(3, '@takes', [], 4), 'del') + J(2, 34, '  for_each = var.cities', o(3, '@takes', ['3@takes'], 4), 'add') + J(1, 34, '  for_each = var.cities', o(4, 0, ['4@copy']));
    s += J(3, 36, '  name = ...', o(3, 0, [], 4)) + J(4, 38, '  env  = ...', o(3, 0, [], 4)) + J(5, 42, '    external = ...', o(3, 0, [], 4)) + J(2, 36, '  name = ' + V('"tea-shop-') + IN('each.value') + V('"'), o(4, '@copy', ['4@port'])) + J(3, 38, '  env  = [' + V('"CITY=') + IN('each.key') + V('"') + ']', o(4, '@copy+120', ['4@copy'])) + J(4, 42, '    external = each.value', o(4, '@copy+240', ['4@port'])) + J(5, 44, '}', o(4, '@copy+320'));
    // the three copies, each with its name and its port
    [0, 1, 2].forEach(function (i) { var yy = 410 + i * 79; s += H.ghost(728, yy, 456, 70, '', o(3, L(3, '@copy', 0) + i * 160)) + part(text(752, yy + 43, 'One copy for ' + H.KEY[i], { c: 'k' }), KP(o(3, L(3, '@key', 0) + i * 120, [], '5@address'))) + H.addr(0, yy + 9, N[i], o(5, '@' + H.KEY[i], ['5@' + H.KEY[i]].concat(i === 1 ? ['6@city'] : [])), '', { x: 752 + (N[i].length * 14.4 + 36) / 2, z: 24, h: 52 }) + part(mono(1162, yy + 44, String(H.PORT[i]), 28, { a: 'end', b: 700, c: '#2B6B49' }), KP(o(4, L(4, '@port', 0) + i * 120))); });
    return { s: s, dy: 0, go: R19.go };
  };

  // step 20: the state has numbers, the file has names; a moved block joins them
  S[20] = function () {
    k.dir = 'cities'; var s = '', TW = 536, TH = 246, RX = 648, RW = 536, c = function (i, q, op, bad) { return H.out(i, q, op, bad); };
    s += H.term(TH, 0, TW);
    s += c(0, '$ terraform plan', o(1, 0, ['1@plan'], '4@types')) + c(1, 'Plan: 3 to add, 0 to change, 3 to destroy.', o(1, '@three', ['1@add', '1@destroy'], '4@types'), 1);
    s += c(0, '$ terraform plan', o(4, '@types', ['4@plan'], 6)) + c(1, '# docker_container.shop[0] has moved to', o(5, 0, ['5@addresses'], 6)) + c(2, '    docker_container.shop["berlin"]', o(5, 0, ['5@addresses'], 6)) + c(3, '...', o(5, 0, [], 6)) + c(4, 'Plan: 0 to add, 0 to change, 0 to destroy.', o(5, '@zero', ['5@zero', '5@destroy'], 6));
    s += c(0, '$ terraform apply', o(6, 0, ['6@apply'])) + c(1, YES, o(6, '@yes', ['6@yes'])) + c(2, 'Apply complete!', o(6, '@state')) + c(3, 'Resources: 0 added, 0 changed, 0 destroyed.', o(6, '@state'));
    s += k.tfCount([3, 0, 3], o(1, '@three', [], 3), [['1@add'], [], ['1@destroy']], { x: RX, w: RW, h: TH });
    // moved.tf
    var ey = function (i) { return 164 + i * 29; }, e = function (i, n, q, op) { return t.src(RX + 10, ey(i), RW - 20, 0, q, op); };
    s += t.ide(RX, 92, RW, TH, 'moved.tf', o(3, 0, ['3@block'], '5@destroy')) + e(0, 1, D.k('moved') + ' {', o(3, '@moved', [], '5@destroy')) + e(1, 2, '  from = docker_container.shop[' + D.n('0') + ']', o(3, '@from', ['3@old'], '5@destroy')) + e(2, 3, '  to   = docker_container.shop[' + V('"berlin"') + ']', o(3, '@to', ['3@new'], '5@destroy')) + e(3, 4, '}', o(3, '@moved', [], '5@destroy')) + e(4, 6, D.k('moved') + ' { ... }  ' + D.c('# shop["oslo"]'), o(4, '@each', ['4@three'], '5@destroy')) + e(5, 11, D.k('moved') + ' { ... }  ' + D.c('# shop["rome"]'), o(4, '@copy', ['4@three'], '5@destroy'));
    s += k.tfCount([0, 0, 0], o(5, '@destroy'), [[], [], []], { x: RX, w: RW, h: TH });
    // the state and the file: numbers over names
    var band = function (y, name, op) { return part('<rect class="hl" x="78" y="' + (y - 6) + '" width="1124" height="66" rx="18"/><rect class="own" x="84" y="' + y + '" width="1112" height="54" rx="13" fill="#F4F7FC" stroke="#B9C7E0" stroke-width="1.6"/>' + text(100, y + 35, name, { s: 'font-size:22px;font-weight:650' }), KP(op)); };
    s += band(350, 'State', o(2, 0, ['2@state', '6@state'])) + band(430, 'File', o(2, '@file', ['2@file']));
    [0, 1, 2].forEach(function (i) { var x = H.X[i] + 174 + 24, on3 = i ? 4 : 3, at = i ? L(4, i === 1 ? '@each' : '@copy', 0) : L(3, '@same', 0);
      s += H.addr(0, 355, 'shop[' + i + ']', { on: 2, off: '6@names', wait: L(2, '@state', 0) + i * 120, now: ['2@zero'].concat(i ? [] : ['3@old']) }, '', { x: x }) + H.addr(0, 355, N[i], o(6, '@names', ['6@names']), 'ok', { x: x }) + H.addr(0, 435, N[i], o(2, L(2, '@berlin', 0) + i * 120, ['2@berlin'].concat(i ? [] : ['3@new'])), '', { x: x });
      s += part('<g class="own"><circle cx="' + x + '" cy="417" r="13" fill="#fff"/></g>' + k.xmark(x, 417), KP({ on: 2, wait: '@two', off: on3 + (i ? (i === 1 ? '@each' : '@copy') : '@same'), now: [] })) + H.link(x, 401, 433, o(on3, at), '#3F8F5F') + t.ok(x + 26, 417, o(on3, at + 150)); });
    // the containers never move
    [0, 1, 2].forEach(function (i) { s += H.shop(i, 502, H.CITY[i], H.PORT[i], CC[i], { on: 0, now: ['6@container'] }, { h: 138 }); });
    s += H.order(1, 502, { on: 0, now: [] }, { h: 138 });
    return { s: s, dy: 0 };
  };

  // step 21: Berlin goes out of the map
  S[21] = function () {
    k.dir = 'cities'; var s = '', G = 28, Z = '4@oslo', c = function (i, q, op, bad) { return H.out(i, q, op, bad, G); }, e = function (i, q, op, kind) { return t.src(926, 172 + i * 34, 248, kind === 'del' ? ' ' : 0, q, op, kind); };
    s += H.term(258) + c(0, k.idle(), o(0, 0, [], '1@goes'));
    s += c(0, '$ terraform plan', o(1, '@goes', [], Z)) + c(1, '# docker_container.shop["berlin"] will be destroyed', o(2, 0, ['2@destroy'], Z)) + c(2, '# (because key ["berlin"] is not in for_each map)', o(3, '@why', ['3@key'], Z)) + c(3, 'Plan: 0 to add, 0 to change, 1 to destroy.', o(2, '@zero', ['2@zero', '2@one'], Z)) + c(4, '$ terraform apply', o(4, '@types', ['4@apply'], Z)) + c(5, YES, o(4, '@yes', ['4@yes'], Z)) + c(6, 'Apply complete! Resources: 0 added, 0 changed, 1 destroyed.', o(4, '@one', [], Z));
    s += c(0, '$ docker ps', o(4, '@oslo')) + c(1, CC[1] + '   tea-shop-8102', o(4, '@oslo+200', ['4@same'])) + c(2, CC[2] + '   tea-shop-8103', o(4, '@rome', ['4@same'])) + c(4, '$ docker exec tea-shop-8102 cat /orders.txt', o(5, 0, ['5@file'])) + c(5, 'order 1042', o(5, '@order', ['5@forty'])) + t.ok(272, 292, o(5, '@there'));
    // the map in the file
    s += t.ide(916, 92, 268, 258, 'main.tf', { on: 0, now: [] }) + e(0, 'default = {', { on: 0, now: [] }) + part('<rect x="926" y="190" width="248" height="32" rx="5" fill="#3F2A2B"/><text class="mono ide" x="928" y="213" style="fill:#F75464">-</text>', Object.assign({ cls: 'code dark' }, o(1, '@line'))) + e(1, '  berlin = ' + D.n('8101'), { on: 0, now: [] }) + e(2, '  oslo   = ' + D.n('8102'), { on: 0, now: [] }) + e(3, '  rome   = ' + D.n('8103'), { on: 0, now: [] }) + e(4, '}', { on: 0, now: [] });
    var top = s; s = '';
    // the containers
    s += H.docker(364, 202, { on: 0, now: [] }, 0) + H.ghost(96, 424, 348, 132, 'Berlin is closed', o(4, '@goes'));
    [0, 1, 2].forEach(function (i) { s += part('<g>' + '</g>', { on: 0 }) + H.addr(i, 372, N[i], Object.assign({ on: 0, now: i ? [] : ['2@destroy', '3@berlin'] }, i ? {} : { off: '4@goes' })) + H.shop(i, 424, H.CITY[i], H.PORT[i], CC[i], { on: 0, now: i === 0 ? ['2@destroy'] : ['4@same'].concat(i === 1 ? ['5@oslo'] : []) }, { id: 'c21' + i }); if (i) s += t.ok(H.X[i] + 330, 394, o(4, i === 1 ? '@oslo' : '@rome')); });
    s += H.order(1, 424, { on: 0, now: ['5@order', '5@there'] });
    s = top + '<g id="g21">' + s + '</g>';
    // the same change, two results
    [['count', '3 to destroy', 'With numbers', '@numbers', 96, '#8E3A26', '#B4553F'], ['for_each', '1 to destroy', 'With names', '@names', 652, '#1F5B3E', '#3F8F5F']].forEach(function (q) { s += part('<rect class="hl" x="' + (q[4] - 5) + '" y="571" width="542" height="76" rx="16"/><rect class="own" x="' + q[4] + '" y="576" width="532" height="66" rx="12" fill="#fff" stroke="' + q[6] + '" stroke-width="2"/>' + text(q[4] + 20, 617, q[2], B) + mono(q[4] + 190, 617, q[0], 22, { b: 700 }) + text(q[4] + 512, 618, q[1], { a: 'end', s: 'font-size:28px;font-weight:700;fill:' + q[5] }), KP(o(6, q[3], ['6' + q[3]]))); });
    return { s: s, dy: 0, go: each(6, function (n, mv) { var u; if (n === 4 && mv) { u = L(4, '@goes', 0); k.fly('c210', mv, [[0, [0, 0], 1], [u, [0, 0], 1, 'ease-in'], [u + 480, [0, 60], 0]]); } else k.see('c210', n < 4); if (n === 6 && mv) k.fly('g21', mv, [[0, [0, 44], 1, 'cubic-bezier(.45,0,.2,1)'], [480, [0, 0], 1]]); else k.fly('g21', false, [[0, [0, n < 6 ? 44 : 0], 1]]); }) };
  };
})();
