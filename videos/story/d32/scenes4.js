/* Steps 14 to 18: three shops with count, their addresses, an order in Oslo, Berlin goes out of the list, and the order is gone.
   The three containers stand at the same places in all these steps, each one below its address. Output: redo/brief/runs/d32/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, H = k.h32, o = H.o, each = H.each, mono = H.mono, TF = k.TF, E = 'cubic-bezier(.45,0,.2,1)', A = H.ID.a, BB = H.ID.b, CC = H.ID.c;
  var RED = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }, OKK = function (s) { return '<tspan fill="#6FD38F">' + s + '</tspan>'; }, YES = '  Enter a value: <tspan font-weight="700" fill="#6FD38F">yes</tspan>';
  // the terminal above, and its line i. gap: the height of a line
  var out = H.out = function (i, s, op, bad, gap) { return t.cmd(108, 152 + i * (gap || 30), (H.TW || 800) - 24, s, op, bad); }, term = H.term = function (h, op, w) { H.TW = w || 800; return t.term(96, 92, H.TW, h, 'Terminal', op || { on: 0, now: [] }); };
  // the picture below: Docker, with three containers of 132 at y 508
  var Y = 508, AY = 456, shop = function (i, cy, id, op, f, port) { return H.shop(i, Y, H.CITY[cy], port || H.PORT[cy], id, op, f); }; H.Y = Y; H.AY = AY;

  // step 14: apply, and three containers at the same time
  S[14] = function () {
    k.dir = 'cities'; var s = '', Z = '4@docker';
    s += term(296) + out(0, k.idle(), o(0, 0, [], '1@terraform')) + out(0, '$ terraform apply', o(1, '@terraform', ['1@apply'], Z)) + out(1, 'Plan: 4 to add, 0 to change, 0 to destroy.', o(1, '@plan', ['1@four'], Z)) + out(2, YES, o(2, '@yes', ['2@yes'], Z));
    [0, 1, 2].forEach(function (i) { s += out(3 + i, 'docker_container.shop[' + i + ']: Creation complete after 0s', o(2, L(2, '@three', 0) + i * 160, ['2@containers'], Z)); });
    s += out(6, 'Apply complete! Resources: 4 added, 0 changed, 0 destroyed.', o(2, '@start', [], Z)) + out(7, 'ports = "8101 to 8103"', o(3, '@output', ['3@output'], Z));
    s += out(0, '$ docker ps', o(4, '@docker', ['4@docker'])) + [0, 1, 2].map(function (i) { return out(1 + i, A[i] + '   tea-shop-' + H.PORT[i], o(4, L(4, '@three', 0) + i * 150, ['4@containers', '4@port'])); }).join('');
    // at the right: the count, then the paper of the teammate
    s += k.tfCount([4, 0, 0], o(1, '@plan', [], '3@teammate'), [['1@four'], [], []], { h: 296 });
    s += H.box(916, 92, 268, 296, text(938, 130, 'For the teammate', B) + '<path class="rule" d="M916,146 H1184"/>' + k.known('firewall', 1050, 204, 74) + mono(1050, 296, '8101', 34, { a: 'middle', b: 700 }) + text(1050, 326, 'to', { a: 'middle', c: 'k' }) + mono(1050, 364, '8103', 34, { a: 'middle', b: 700 }), o(3, '@teammate', ['3@output', '3@eighty']));
    s += H.docker(408, 240, { on: 0, now: [] });
    s += H.box(836, 418, 348, 58, k.known('image', 866, 447, 40) + mono(896, 454, 'nginx:1.28', 21) + text(1168, 454, 'image', { a: 'end', c: 'k' }), o(1, '@image', ['1@image']), 11);
    [0, 1, 2].forEach(function (i) { s += H.ghost(H.X[i], 492, 348, 140, 'Shop ' + (i + 1), { on: 1, off: '2@containers', wait: L(1, '@three', 0) + i * 120, now: ['1@shops'] }) + H.shop(i, 492, H.CITY[i], H.PORT[i], A[i], o(2, '@containers', ['4@sees', '4@port', '5@three']), { h: 140 }); });
    s += t.tag('One block, one list', 640, 447, o(5, '@one', ['5@block']));
    return { s: s, dy: 0 };
  };

  // step 15: the state, and the address of each copy
  S[15] = function () {
    k.dir = 'cities'; var s = '', TW = 620, NX = 744, NW = 440;
    s += term(300, 0, TW) + t.typ('ty15', 108, 152, TW - 24, '$ terraform state list', { on: 1, wait: 0, now: ['1@types'] }, L(1, '@types', 0) - 100, 44);
    ['docker_container.shop[0]', 'docker_container.shop[1]', 'docker_container.shop[2]', 'docker_image.nginx'].forEach(function (q, i) { s += out(1 + i, q, o(1, L(1, '@list', 0) + 300 + i * 90, i < 3 ? ['3@' + ['zero', 'one', 'two'][i], '4@number'] : [])); });
    // the notebook
    s += k.tfState(o(2, '@state', ['2@memory']), { x: NX, y: 99, w: NW, h: 293 });
    [0, 1, 2].forEach(function (i) { var y = 176 + i * 74; s += part('<rect class="hl" x="' + (NX + 10) + '" y="' + (y - 14) + '" width="' + (NW - 20) + '" height="68" rx="9"/>' + mono(NX + 24, y + 12, 'docker_container.shop[' + i + ']', 20) + text(NX + 24, y + 42, 'id', { c: 'k', s: 'font-size:20px' }) + mono(NX + 54, y + 42, A[i], 20, { b: 500 }), KP(o(2, L(2, '@joins', 0) + i * 200, ['2@block', '3@' + ['zero', 'one', 'two'][i]]))); });
    s += H.docker(408, 240, { on: 0, now: [] }, 0) + [0, 1, 2].map(function (i) { return shop(i, i, A[i], { on: 0, now: ['2@real', '4@cities'].concat(i === 1 ? ['5@oslo'] : []) }) + H.addr(i, 440, 'shop[' + i + ']', o(3, '@' + ['zero', 'one', 'two'][i], ['3@' + ['zero', 'one', 'two'][i], '4@number'].concat(i === 1 ? ['5@one'] : [])), '', { z: 27, h: 52 }); }).join('');
    // the cities look for their place
    s += t.txt(150, 344, 'Berlin, Oslo, Rome: not in this list', o(4, '@there'), { s: 'font-size:24px;font-weight:650;fill:#F4A79A' }) + t.no(126, 336, o(4, '@there'));
    return k.typed({ s: s, dy: 0 }, 5);
  };

  // step 16: an order goes into Oslo
  S[16] = function () {
    k.dir = 'cities'; var s = '', was = { on: 0, off: '2@docker', now: [] };
    // the last command of step 15 stays until the next one comes
    s += term(230) + out(0, '$ terraform state list', was) + [0, 1, 2].map(function (i) { return out(1 + i, 'docker_container.shop[' + i + ']', was); }).join('') + out(4, 'docker_image.nginx', was) + out(0, '$ docker exec tea-shop-8102 sh -c \\', o(2, '@docker', ['2@exec', '2@command'])) + out(1, "    'echo order 1042 &gt; /orders.txt'", o(2, '@docker+150', ['2@writes'])) + out(3, '$ docker exec tea-shop-8102 cat /orders.txt', o(3, '@reads', ['3@second'])) + out(4, 'order 1042', o(3, '@order', ['3@order'])) + t.ok(272, 272, o(3, '@there'));
    // the order comes in
    s += H.box(916, 92, 268, 230, k.known('person', 966, 142, 58) + text(1008, 136, 'A customer', B) + text(1008, 168, 'in Oslo', { c: 'k' }), { on: 0, off: 4, now: ['1@order'] }) + part(mono(1050, 240, 'order', 28, { a: 'middle' }) + mono(1050, 290, '1042', 48, { a: 'middle', b: 700, c: '#1D4FA3' }), KP(o(1, '@forty', ['1@forty'], 4)));
    s += H.box(916, 92, 268, 230, text(1050, 130, 'In a real shop', { a: 'middle', s: 'font-weight:650' }) + k.known('database', 1050, 200, 96) + text(1050, 284, 'A database keeps', { a: 'middle' }) + text(1050, 312, 'the orders', { a: 'middle' }), o(4, 0, ['4@database'])) + t.ok(1108, 160, o(4, '@database'));
    s += H.docker(344, 304, { on: 0, now: [] });
    [0, 1, 2].forEach(function (i) { s += H.addr(i, 420, 'shop[' + i + ']', { on: 0, now: [] }) + H.shop(i, 482, H.CITY[i], H.PORT[i], A[i], { on: 0, now: i === 1 ? ['1@oslo', '2@container', '5@container', '5@id'] : [] }, { h: 146 }); });
    s += H.order(1, 482, o(2, '@writes', ['2@file', '3@there', '4@file']), { id: 'or16', h: 146 });
    s += H.box(466, 354, 348, 56, text(488, 390, 'The id of Oslo', { c: 'k' }) + mono(798, 389, A[1].slice(0, 8) + '...', 21, { a: 'end', b: 700 }), o(5, '@id', ['5@id']), 11);
    return { s: s, dy: 0, go: each(5, function (n, mv) { if (n === 2 && mv) { var u = L(2, '@writes', 0); k.fly('or16', mv, [[0, [300, -300], 0], [u, [300, -300], 1, E], [u + 900, [0, 0], 1]]); } else k.fly('or16', false, [[0, [0, 0], 1]]); }) };
  };

  // the list over the containers: a text stands at its place, and goes one place to the left
  var LX = function (i) { return H.X[i] + 74; };
  S[17] = function () {
    k.dir = 'cities'; var s = '', G = 26, LY = 394, c = function (i, q, op, bad) { return out(i, q, op, bad, G); }, P = k.tfPlan;
    s += term(284);
    s += t.typ('ty17a', 108, 152, 776, '$ terraform plan \\', { on: 1, now: [], wait: 0 }, L(1, '@option', 0) - 700, 42) + t.typ('ty17b', 108, 152 + G, 776, "    -var='cities=[\"oslo\",\"rome\"]'", { on: 1, now: [], wait: L(1, '@option', 0) + 40 }, L(1, '@option', 0) + 140, 42);
    s += c(2, '# docker_container.shop[0] must be replaced', o(2, '@zero', ['3@zero'])) + c(3, '    ' + P('~', ' env = ['), o(2, '@had', [], '3@forces')) + c(3, '    ' + P('~', ' env = [ ') + RED('# forces replacement'), o(3, '@forces', ['3@replacement'])) + t.no(560, 230, o(3, '@replacement', [], 5)) + c(4, '        ' + P('-', ' "CITY=berlin",'), o(2, '@berlin', ['2@berlin'])) + c(5, '        ' + P('+', ' "CITY=oslo",'), o(2, '@oslo', ['2@oslo', '3@city'])) + c(6, '# docker_container.shop[1] must be replaced', o(4, '@plan', ['4@replaces'])) + c(7, '# docker_container.shop[2] will be destroyed', o(5, '@destroys', ['5@destroys'])) + c(8, 'Plan: 2 to add, 0 to change, 3 to destroy.', o(6, '@line', ['6@two', '6@three']));
    s += part(text(1050, 128, 'A plan changes nothing', { a: 'middle', s: 'font-size:22px;font-weight:650' }) + text(1050, 158, 'All three still run', { a: 'middle', c: 'k', s: 'font-size:22px' }), KP(o(1, '@plan', [], 6))) + k.tfCount([2, 0, 3], o(6, 0), [['6@two'], [], ['6@three']], { h: 284 });
    s += H.box(916, 180, 268, 196, text(1050, 222, 'The list', { a: 'middle', s: 'font-weight:650' }) + mono(1050, 266, '3 cities', 26, { a: 'middle' }), { on: 0, off: '1@takes', now: [] }) + H.box(916, 180, 268, 196, text(1050, 222, 'The list', { a: 'middle', s: 'font-weight:650' }) + mono(1050, 266, '2 cities', 26, { a: 'middle', b: 700 }) + text(1050, 306, 'The first is oslo', { a: 'middle', c: 'k' }) + text(1050, 338, 'The second is rome', { a: 'middle', c: 'k' }), o(1, '@takes', [], 6));
    // the list
    s += part('<rect class="own" x="84" y="' + (LY - 8) + '" width="1112" height="58" rx="14" fill="#F4F7FC" stroke="#B9C7E0" stroke-width="1.6"/>', KP({ on: 0, now: [] })) + [0, 1, 2].map(function (i) { return t.txt(H.X[i] + 18, LY + 31, ['first', 'second', 'third'][i], { on: 0, now: [] }, { c: 'k', s: 'font-size:22px' }); }).join('');
    s += H.item(LX(0) + 40, LY - 1, '"berlin"', { on: 0, now: ['1@berlin'] }, { id: 'l170', h: 44, w: 160 }) + H.item(LX(1) + 40, LY - 1, '"oslo"', { on: 0, now: ['2@oslo'] }, { id: 'l171', h: 44, w: 160 }) + H.item(LX(2) + 40, LY - 1, '"rome"', { on: 0, now: ['4@rome'] }, { id: 'l172', h: 44, w: 160 });
    s += H.ghost(LX(2) + 40, LY - 1, 160, 44, 'nothing', o(5, '@no'), 1);
    // the containers do not move
    s += H.docker(462, 186, { on: 0, now: [] }, 0);
    var w = [['2@zero', '3@needs', '3@shop'], ['4@one', '4@needs', '4@shop'], ['5@two', '5@no', '5@shop']];
    [0, 1, 2].forEach(function (i) {
      var q = w[i], b = +q[1][0], bw = q[1].slice(2), hi = i === 0 ? ['2@shop', '3@container'] : i === 1 ? ['4@shop'] : ['5@shop', '5@destroys'];
      s += H.link(H.X[i] + 174, 438, 468, { on: 0, off: '1@takes', now: [] }, '#3F8F5F') + H.link(H.X[i] + 174, 438, 468, o(1, '@takes', [], b + '@' + bw), '#8EA3C6') + H.link(H.X[i] + 174, 438, 468, o(b, '@' + bw));
      s += H.addr(i, 468, 'shop[' + i + ']', { on: 0, off: b + '@' + bw, now: hi.slice(0, 1) }, '', { h: 38 }) + H.addr(i, 468, ['shop[0] wants oslo', 'shop[1] wants rome', 'shop[2] has no city'][i], o(b, '@' + bw, [q[1]]), 'bad', { h: 38 });
      s += H.shop(i, 514, H.CITY[i], H.PORT[i], A[i], { on: 0, now: hi }, { h: 124 });
    });
    s += H.order(1, 514, { on: 0, now: [] }, { h: 124 });
    return k.typed({ s: s, dy: 0, go: each(6, function (n, mv) {
      var d = -370, u = n === 1 && mv ? L(1, '@takes', 0) : 0;
      if (n === 0) { k.fly('l170', false, [[0, [0, 0], 1]]); k.fly('l171', false, [[0, [0, 0], 1]]); k.fly('l172', false, [[0, [0, 0], 1]]); }
      else if (n > 1 || !mv) { k.fly('l170', false, [[0, [0, -30], 0]]); k.fly('l171', false, [[0, [d, 0], 1]]); k.fly('l172', false, [[0, [d, 0], 1]]); }
      else { k.fly('l170', mv, [[0, [0, 0], 1], [u, [0, 0], 1, 'ease-in'], [u + 450, [0, -30], 0]]); ['l171', 'l172'].forEach(function (q, i) { k.fly(q, mv, [[0, [0, 0], 1], [u + 700 + i * 260, [0, 0], 1, E], [u + 1500 + i * 260, [d, 0], 1]]); }); } }) }, 6);
  };

  // step 18: apply. Three go, two come; the order is gone. Then all three again, new and empty
  S[18] = function () {
    k.dir = 'cities'; var s = '', c = function (i, q, op, bad) { return out(i, q, op, bad); }, V2 = "    -var='cities=[\"oslo\",\"rome\"]'", Z = '5@option';
    s += term(296) + c(0, k.idle(), o(0, 0, [], '1@types'));
    s += c(0, '$ terraform apply \\', o(1, '@types', ['1@apply'], 3)) + c(1, V2, o(1, '@types+150', ['1@apply'], 3)) + c(2, 'Plan: 2 to add, 0 to change, 3 to destroy.', o(1, '@apply', [], 3)) + c(3, YES, o(1, '@yes', ['1@yes'], 3)) + c(4, 'Apply complete! Resources: 2 added, 0 changed, 3 destroyed.', o(2, '@come', ['2@come'], 3));
    s += c(0, '$ docker exec tea-shop-8102 printenv CITY', o(3, 0, ['3@asks'], Z)) + c(1, RED('rome'), o(3, '@rome', ['3@rome'], Z), 1) + c(3, '$ docker exec tea-shop-8102 cat /orders.txt', o(4, 0, ['4@order'], Z)) + c(4, 'cat: /orders.txt: ' + RED('No such file or directory'), o(4, '@no', ['4@file'], Z), 1);
    s += c(0, k.idle(), o(5, '@option', [], '5@next')) + c(0, '$ terraform apply', o(5, '@next', ['5@apply'], 6)) + c(1, 'Plan: 3 to add, 0 to change, 2 to destroy.', o(5, '@brings', [], 6)) + c(2, YES, o(5, '@back', [], 6)) + c(3, 'Apply complete! Resources: 3 added, 0 changed, 2 destroyed.', o(5, '@three', ['5@three'], 6));
    s += c(0, '$ docker exec tea-shop-8102 sh -c \\', o(6, '@writes', ['6@order'])) + c(1, "    'echo order 1042 &gt; /orders.txt'", o(6, '@writes+150', ['6@order']));
    // at the right
    var card = function (a, b, q, op, col) { return H.box(916, 92, 268, 296, text(1050, 140, a, { a: 'middle', s: 'font-weight:650' }) + q + text(1050, 340, b, { a: 'middle', s: 'font-weight:650' + (col ? ';fill:' + col : '') }), op); };
    s += k.tfCount([2, 0, 3], o(1, 0, [], 3), [['2@two'], [], ['2@three']], { h: 296 }) + card('Port 8102', 'Which city?', '<text x="1050" y="250" text-anchor="middle" style="font-size:58px;font-weight:700;fill:#2F6FD8">?</text>', o(3, 0, ['3@asks'], '3@rome')) + card('Port 8102', 'Not oslo', '<text x="1050" y="250" text-anchor="middle" style="font-size:58px;font-weight:700;fill:#A03E28">rome</text>', o(3, '@rome', ['3@rome'], 4), '#8E3A26') + card('The order', 'Gone', mono(1050, 246, '1042', 60, { a: 'middle', b: 700, c: '#A03E28' }) + '<path d="M968,228 H1132" stroke="#B4553F" stroke-width="6" stroke-linecap="round"/>', o(4, '@order', ['4@went'], 5), '#8E3A26');
    s += card('-var', 'only for one run', k.known('restart', 1050, 236, 92), o(5, '@option', ['5@run'], 6)) + card('The next test', 'with names', k.known('test', 1050, 236, 92), o(6, '@test', ['6@names']), '#1D4FA3');
    // the containers
    s += H.docker(408, 240, { on: 0, now: [] }, 0); var Y1 = 492, f = function (id, st) { return { h: 140, id: id, state: st }; }, last = '5@brings';
    [0, 1, 2].forEach(function (i) { s += H.ghost(H.X[i], Y1, 348, 140, '', o(2, 0, [], i < 2 ? '2@new' : 6)); });
    [0, 1, 2].forEach(function (i) { s += H.addr(i, 430, 'shop[' + i + ']', { on: 0, off: '2@three', now: [] }) + H.shop(i, Y1, H.CITY[i], H.PORT[i], A[i], { on: 0, now: [] }, f('a18' + i)); });
    s += H.order(1, Y1, { on: 0, now: [] }, { h: 140, id: 'o18' });
    [0, 1].forEach(function (i) { s += H.addr(i, 430, 'shop[' + i + ']', o(2, '@new', [], last)) + H.shop(i, Y1, H.CITY[i + 1], H.PORT[i], BB[i], o(2, '@new', ['2@new'].concat(i ? ['3@container', '4@new'] : []).filter(function (q) { return q !== '4@new'; }), last), f('b18' + i, '')) + t.tag('Empty', H.X[i] + 290, 562, { on: 2, off: last, wait: '@come', now: i ? ['4@file'] : [] }); });
    [0, 1, 2].forEach(function (i) { s += H.addr(i, 430, 'shop[' + i + ']', o(5, L(5, '@shops', 0) + i * 160)) + H.shop(i, Y1, H.CITY[i], H.PORT[i], CC[i], o(5, L(5, '@shops', 0) + i * 160, i === 1 ? ['5@new', '6@oslo'] : ['5@new']), f('c18' + i)) + t.tag('Empty', H.X[i] + 290, 562, { on: 5, off: i === 1 ? '6@writes' : 99, wait: '@empty', now: [] }); });
    s += H.order(1, Y1, o(6, '@order', ['6@again']), { h: 140 });
    return { s: s, dy: 0, go: each(6, function (n, mv) { ['a180', 'a181', 'a182', 'o18'].forEach(function (id, i) { if (n < 2) k.fly(id, false, [[0, [0, 0], 1]]); else if (n > 2 || !mv) k.fly(id, false, [[0, [0, 60], 0]]); else { var u = L(2, '@go', 0) + (i === 3 ? 1 : i) * 120; k.fly(id, mv, [[0, [0, 0], 1], [u, [0, 0], 1, 'ease-in'], [u + 420, [0, 60], 0]]); } }); }) };
  };
})();
