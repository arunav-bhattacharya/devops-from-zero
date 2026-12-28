/* Steps 2 and 3: Zoe changes one number, and Terraform builds a second database; then its address goes into the shop. Output: redo/brief/runs/d33/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, H = k.h33, o = H.o, each = H.each, mono = H.mono, out = H.out;

  S[2] = function () {
    k.dir = 'orders-db'; var s = '', RX = 660, RW = 524, TY = 384;
    s += t.who('Zoe', 142, 180, 1, { on: 0, now: ['1@zoe'] }, {}, 0) + k.duo(214, 100, 422, 'Zoe, engineer of the Teashop', 'This morning', { on: 0, now: ['1@engineer'] }, C.BLUE[1], {}, o(1, '@morning', ['1@morning'])) + k.duoI('database', RX, 100, RW, 'The database', 'It needs more memory', o(1, '@database', ['1@database']), {}, o(1, '@memory'));
    s = '<g id="r2">' + s + '</g>';
    // the folder from Git
    s += k.folder(RX, 214, RW, 154, 'orders-db', o(2, '@files', ['2@files'], '3@expected')) + part(k.logo('github', RX + RW - 128, 230, 26) + text(RX + RW - 108, 238, 'from Git', { c: 'k', s: 'font-size:22px' }), KP(o(2, '@git', ['2@git'], '3@expected')));
    s += k.file(RX + 10, 284, 'main.tf', o(2, '@files+150', ['2@number'], '3@expected'), { w: 157 }).s + k.file(RX + 177, 284, 'shop.env', o(2, '@files+300', [], '3@expected'), { w: 169 }).s + k.file(RX + 356, 284, 'shop.sh', o(2, '@files+450', [], '3@expected'), { w: 157 }).s;
    // the change
    s += t.ide(96, 214, 540, 154, 'main.tf', o(2, '@files', ['2@changed'])) + t.src(106, 286, 520, 35, '  memory      = ' + D.n('256'), o(2, '@files', [], '2@changed')) + t.src(106, 286, 520, 35, '  memory      = ' + D.n('256'), o(2, '@changed'), 'del') + t.src(106, 322, 520, 35, '  memory      = ' + D.n('512'), o(2, '@number', ['2@number']), 'add');
    // the terminal
    s += H.term('Zoe', 96, TY, 784, 262, o(3, 0)) + out(0, '$ terraform init', o(3, '@terraform', ['3@init'])) + out(1, H.OK('Terraform has been successfully initialized!'), o(3, '@init+300')) + out(2, '$ terraform apply', o(3, '@terraform#2', ['3@apply']));
    s += out(3, 'Plan: ' + '<tspan font-weight="700">4 to add</tspan>, 0 to change, 0 to destroy.', o(4, '@plan', ['4@four', '5@line'])) + out(4, H.YES, o(5, '@typed', ['5@yes'])) + out(5, 'Apply complete! Resources: 4 added, 0 changed, 0 destroyed.', o(5, '@no', ['5@no'])) + out(6, 'database = "tea-db-brave-fox"', o(6, '@printed', ['6@name', '6@brave']));
    // what she expected, what came
    s += H.box(RX, 214, RW, 154, k.known('terraform', RX + 62, 291, 72) + text(RX + 118, 276, 'She expected', { c: 'k' }) + text(RX + 118, 318, '1 to change', { s: 'font-size:34px;font-weight:700' }), o(3, '@expected', ['3@expected']));
    s += H.box(900, TY, 284, 262, text(922, TY + 42, 'The plan', B) + '<path class="rule" d="M900,' + (TY + 58) + ' H1184"/><g class="own"><text x="960" y="' + (TY + 164) + '" text-anchor="middle" style="font-size:96px;font-weight:700;fill:#A03E28">4</text></g>' + text(1004, TY + 150, 'to add', { s: 'font-size:32px;font-weight:700;fill:#8E3A26' }) + text(922, TY + 222, '0 to change', { s: 'font-size:28px;font-weight:650' }), o(4, '@four', ['4@add', '4@zero'], '5@read')) + H.box(900, TY, 284, 262, text(922, TY + 42, 'The plan', B) + '<path class="rule" d="M900,' + (TY + 58) + ' H1184"/>' + k.known('find', 1042, TY + 128, 84, { state: 'off' }) + H.mid(1042, TY + 218, 'Nobody read it', 28, 700, H.BAD), o(5, '@read', ['5@read'], 6));
    s += H.box(900, TY, 284, 262, H.mid(1042, TY + 42, 'The database', 24) + k.crate(918, TY + 66, 248, 100, 'tea-db-brave-fox', { fs: 22 }) + H.mid(1042, TY + 218, 'Its name', 26), o(6, '@name', ['6@brave']));
    return { s: s, dy: 0, go: H.down('r2', 2, 180, 6) };
  };

  // ---- steps 3 and 13 have the same places: the file of settings, the shop and the terminal at the left; Docker with the two databases at the right, one above the other
  var LW = 664, DX = 804, DW = 380, W = DW - 32, H1 = 238, Y1 = 142, Y2 = 396; H.TWO = { LW: LW, DX: DX, DW: DW, Y1: Y1, Y2: Y2, H1: H1 };
  // a large database: its plate at the left, its table of orders at the right
  H.big = function (who, op, f) {
    f = f || {}; var x = DX + 16, y = who === 'calm' ? Y1 : Y2, d = H.DB[who];
    return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="' + (H1 + 12) + '" rx="15"/>' + k.crate(x, y, W, H1, '', { state: f.state }) + '<g class="own"><rect x="' + (x + 14) + '" y="' + (y + 16) + '" width="' + (W - 28) + '" height="50" rx="8" fill="#fff"/></g>' + k.known('database', x + 40, y + 41, 34) + text(x + 66, y + 49, d[0], { s: 'font-size:23px;font-weight:700' }) + (f.id2 === 0 ? '' : '') + '</g>', KP(op));
  };
  // its table, and the orders in it
  H.table = function (who, op) { var x = DX + 30, y = (who === 'calm' ? Y1 : Y2) + 76; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (W - 18) + '" height="158" rx="12"/><rect class="own" x="' + x + '" y="' + y + '" width="' + (W - 28) + '" height="148" rx="8" fill="#fff"/>' + text(x + 14, y + 26, 'Table: orders', { c: 'k', s: 'font-size:20px' }), KP(op)); };
  H.cell = function (who, i) { return [DX + 42 + (i % 4) * 75, (who === 'calm' ? Y1 : Y2) + 112 + Math.floor(i / 4) * 52]; };
  H.list = function (who, list, op, c, at, id) { return list.map(function (n, i) { var p = H.cell(who, i + (at || 0)); return H.chip(p[0], p[1], n, op, c, { w: 70, h: 42, z: 25, id: id ? id + i : 0 }); }).join(''); };
  H.shop = function (y, op) { return part('<rect class="hl" x="90" y="' + (y - 6) + '" width="' + (LW + 12) + '" height="122" rx="20"/><rect class="sheet" x="96" y="' + y + '" width="' + LW + '" height="110" rx="14"/>' + k.known('teashop', 154, y + 55, 72) + text(206, y + 48, 'The shop', { s: 'font-size:28px;font-weight:700' }), KP(op)); };
  H.road = function (who, op, c, f) { var y = 326, d = who === 'calm' ? 'M764,' + y + ' H798' : 'M764,' + y + ' H780 V' + (Y2 + 80) + ' H798', tip = who === 'calm' ? [812, y] : [812, Y2 + 80]; return t.ar(d, tip, op, c || NAVY, Object.assign({ w: 5 }, f)); };

  S[3] = function () {
    k.dir = 'orders-db'; var s = '', TY = 398, Y = [170, 206], T4 = '6@calm';
    s += H.docker({ on: 0, now: [] }, 'The server', { x: DX, y: 92, w: DW, h: 554 });
    // the file of settings
    s += t.ide(96, 92, LW, 150, 'shop.env', { on: 0, now: ['1@file', '3@reads'], off: '6@store' }, 'settings of the shop') + t.src(106, 172, LW - 20, 1, 'DB_HOST=' + D.s('tea-db-calm-owl'), { on: 0, now: ['1@address'], off: '2@writes' }) + t.src(106, 172, LW - 20, 1, 'DB_HOST=' + D.s('tea-db-calm-owl'), o(2, '@writes', [], 3), 'del') + t.src(106, 208, LW - 20, 1, 'DB_HOST=' + D.s('tea-db-brave-fox'), o(2, '@brave', ['2@brave'], 3), 'add') + t.src(106, 172, LW - 20, 1, 'DB_HOST=' + D.s('tea-db-brave-fox'), o(3, 0, ['3@line'], '6@store'));
    s += H.shop(258, { on: 0, now: ['1@shop', '3@shop'] }) + t.txt(206, 340, 'It reads this file for each order', o(3, '@reads', [], 5), { c: 'k' }) + t.txt(206, 340, 'It works, with no error', o(5, '@no', ['5@error']), { s: 'font-weight:650;fill:#2B6B49' }) + t.txt(206, 340, 'Its database: calm-owl', o(1, '@database', [], '2@brave'), { c: 'k' }) + t.txt(206, 340, 'Its database: brave-fox', o(2, '@brave', [], '3@reads'), { c: 'k' });
    // the databases
    s += H.big('calm', o(1, '@database', ['1@calm', '5@two', '6@calm'])) + H.table('calm', o(1, '@calm')) + H.list('calm', H.MORN, o(1, '@calm+150', ['6@four']));
    s += H.big('brave', o(2, '@brave', ['5@two', '7@brave'])) + H.ghost(DX + 30, Y2 + 76, W - 28, 148, 'No table', o(3, '@missing', [], '3@makes')) + H.table('brave', o(3, '@makes', ['3@makes', '4@table']));
    s += H.list('brave', [1042], o(3, '@makes+500', ['7@three'])) + H.list('brave', [1043, 1044], o(5, 0, ['7@three']), '', 1);
    s += H.road('calm', o(1, '@address', ['1@address'], '2@brave')) + H.road('brave', o(2, '@brave+200', []), '#B4553F');
    s += H.chip(660, 292, 1042, { on: 3, wait: '@new', off: '3@if', now: ['3@order'] }, '', { w: 70, h: 42, z: 25 });
    s += H.box(96, 384, LW, 262, text(128, 458, 'One line: the address of the database', { s: 'font-size:28px;font-weight:650' }) + k.known('database', 172, 552, 88) + mono(240, 564, 'tea-db-calm-owl', 34, { b: 700, c: '#1D4FA3' }), o(1, '@address', ['1@address'], 2));
    // what Zoe thinks; then the first order of the afternoon
    s += H.box(96, 384, LW, 262, H.face(190, 566, 1.5, 'Zoe') + text(290, 478, 'Zoe thinks:', { c: 'k', s: 'font-size:24px' }) + text(290, 522, '“The database has', { s: 'font-size:30px;font-weight:650' }) + text(290, 562, 'a new address”', { s: 'font-size:30px;font-weight:650' }), o(2, '@thinks', ['2@thinks'], 3));
    s += H.box(96, 384, LW, 262, text(128, 446, 'A new order', { c: 'k', s: 'font-size:26px' }) + text(128, 536, '1042', { s: 'font-size:76px;font-weight:700' }) + text(128, 598, 'Darjeeling', { s: 'font-size:28px;font-weight:650' }) + k.known('person', 624, 516, 130), o(3, '@order', ['3@order'], 4));
    s += H.box(96, 384, LW, 262, text(128, 430, 'The table “orders”', { s: 'font-size:26px;font-weight:700' }), o(4, 0, ['4@table'], 5)) + [['number', 'tea', '@column'], ['1042', 'Darjeeling', '@row']].map(function (q, i) { var y = 456 + i * 84; return part('<rect class="hl" x="122" y="' + (y - 6) + '" width="' + (LW - 52) + '" height="80" rx="12"/><rect class="own" x="128" y="' + y + '" width="' + (LW - 64) + '" height="68" rx="8" fill="' + (i ? '#FFFFFF' : '#E3ECFB') + '" stroke="#B9C8E2" stroke-width="1.800"/><path class="own" d="M' + (128 + (LW - 64) * .4) + ',' + y + ' v68" stroke="#B9C8E2" stroke-width="1.800"/>' + text(152, y + 44, q[0], { s: 'font-size:29px;font-weight:' + (i ? 700 : 600) }) + text(152 + (LW - 64) * .4, y + 44, q[1], { s: 'font-size:29px;font-weight:' + (i ? 700 : 600) }), KP(o(4, i ? '@row' : '@list', ['4' + q[2]], 5))); }).join('');
    // the terminal
    s += H.term('Zoe', 96, TY - 14, LW, 262, o(5, 0)) + out(0, '$ docker ps', o(5, '@docker', ['5@docker'], T4)) + out(1, 'fe8419f9b6c4  tea-db-brave-fox', o(5, '@sees', ['5@two'], T4)) + out(2, '4b8d1bc0ec35  tea-db-calm-owl', o(5, '@sees+150', ['5@two'], T4));
    s += out(0, '$ ./shop.sh list tea-db-calm-owl', o(6, '@calm', ['6@calm'], 7)) + ['1038 | Assam', '1039 | Sencha', '1040 | Earl Grey', '1041 | Rooibos'].map(function (q, i) { return out(1 + i, '   ' + q, o(6, L(6, '@four', 0) + i * 110, ['6@orders'], 7)); }).join('');
    s += out(0, '$ ./shop.sh list', o(7, 0, ['7@brave'])) + ['1042 | Darjeeling', '1043 | Green tea', '1044 | Chai'].map(function (q, i) { return out(1 + i, '   ' + q, o(7, L(7, '@three', 0) + i * 110, ['7@orders'])); }).join('');
    // the store looks at the first one
    s += H.box(96, 92, LW, 150, k.known('package', 154, 167, 72) + text(206, 152, 'The store', { s: 'font-size:28px;font-weight:700' }) + text(206, 192, 'It packs the orders of calm-owl', { c: 'k' }), o(6, '@store', ['6@store'])) + t.ar('M764,190 H798', [812, 190], o(6, '@looks'), '#3F8F5F', { w: 5 }) + t.txt(206, 226, 'Nobody looks into brave-fox', o(7, '@nobody'), { s: 'font-weight:650;fill:#8E3A26' });
    s += part('<g id="p33"><g class="own"><rect x="0" y="0" width="70" height="42" rx="6" fill="#FFFDF6" stroke="#B9A77C" stroke-width="1.6"/><text x="35" y="29.700" text-anchor="middle" style="font-size:25px;font-weight:650;fill:#1F2A44">1042</text></g></g>', { on: 0, cls: 'keep' });
    return { s: s, dy: 0, go: each(7, function (n, mv) { if (n === 3 && mv) { var u = L(3, '@order', 0) + 250, z = H.cell('brave', 0), e = L(3, '@makes', 0); k.fly('p33', mv, [[0, [660, 292], 0], [u, [660, 292], 0], [u + 60, [660, 292], 1], [u + 360, [745, 305], 1], [u + 800, [752, 484], 1], [Math.max(u + 1150, e), [752, 484], 1], [Math.max(u + 1150, e) + 520, z, 1], [Math.max(u + 1150, e) + 700, z, 0]]); } else k.fly('p33', false, [[0, [660, 292], 0]]); }) };
  };
})();
