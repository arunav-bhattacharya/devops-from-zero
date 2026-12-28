/* Steps 7 to 9: what the state is, the address and the real id, and why the second build gave no error. In steps 8 and 9 the picture of the film stands below: the laptop of Tom, Docker, the laptop of Zoe.
   Output: redo/brief/runs/d33/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, H = k.h33, o = H.o, each = H.each, mono = H.mono, out = H.out, V = function (q) { return D.s(q); };
  var IN = H.IN = function (q) { return '<tspan fill="#CF8E6D">${</tspan>' + q + '<tspan fill="#CF8E6D">}</tspan>'; }, RES = H.RES = function (a, b, e) { return D.k('resource') + ' ' + V('"' + a + '"') + ' ' + V('"' + b + '"') + ' ' + (e || '{'); };

  S[7] = function () {
    k.dir = 'orders-db'; var s = '', Y = 352, FH = 294, F = ['main.tf', 'shop.env', 'shop.sh'];
    var folder = function (x, who, op, op2) { return k.folder(x, Y, 480, FH, 'orders-db', op) + part(H.face(x + 268, Y + 40, .42, who) + text(x + 294, Y + 31, 'Laptop of ' + who, { s: 'font-size:22px;font-weight:650' }), KP(op2)) + F.map(function (q, i) { return k.file(x + 12, Y + 60 + i * 74, q, Object.assign({}, op, { now: who === 'Zoe' ? ['6@files'] : [] }), { w: 169 }).s; }).join(''); };
    s += folder(96, 'Tom', { on: 0, now: ['1@folder'] }, o(2, '@goes', ['2@tom'])) + k.file(284, Y + 134, 'terraform.tfstate', o(1, '@file', ['1@file', '1@terraform#2', '2@file']), { icon: 'document' }).s;
    // at the top: what it is, and who has it
    s += H.box(96, 92, 480, 236, text(124, 144, 'The state', { s: 'font-size:34px;font-weight:700' }) + text(124, 186, 'Terraform writes it into a file', { c: 'k' }) + mono(124, 268, 'terraform.tfstate', 32, { b: 700, c: '#1D4FA3' }), o(1, '@state', ['1@state'], 3));
    s = '<g id="c7">' + s + '</g>';
    s += H.box(600, 92, 584, 236, H.face(690, 230, 1.1, 'Tom') + H.face(1094, 230, 1.1, 'Zoe') + H.mid(690, 272, 'Tom', 26) + H.mid(1094, 272, 'Zoe', 26) + H.mid(892, 176, 'Tom built', 26) + H.mid(892, 212, 'the database', 26) + text(892, 252, 'some months ago', { a: 'middle', c: 'k' }), o(2, '@zoe', ['2@tom', '2@built'], 4));
    // the list, and the block of the first line
    s += H.term('Tom', 96, 92, 480, 236, o(3, 0)) + H.type('ty7', 0, '$ terraform state list', o(3, 0, ['3@terraform']), L(3, '@types', 0) - 80, 44);
    ['docker_container.main', 'docker_image.postgres', 'docker_volume.data', 'random_pet.name'].forEach(function (q, i) { s += out(1 + i, q, o(3, L(3, '@four', 0) + i * 110, ['3@lines'].concat(i === 0 ? ['4@address', '5@container', '5@main'] : i === 2 ? ['5@volume'] : []))); });
    s += t.tag('The database', 482, 191, o(5, '@database', ['5@database'])) + t.tag('Its disk', 440, 251, o(5, '@disk', ['5@disk']));
    s += t.ide(600, 92, 584, 236, 'main.tf', o(4, 0)) + t.src(610, 238, 564, 31, RES('docker_container', 'main'), o(4, 0, ['4@files', '5@main'])) + t.src(610, 270, 564, 32, '  name = ...', o(4, 0)) + t.src(610, 166, 564, 27, RES('docker_volume', 'data'), o(4, 0, ['5@data'])) + t.src(610, 198, 564, 28, '  name = ...', o(4, 0));
    // the four things, then the two parts of an address, large
    s += H.box(600, Y, 584, FH, text(628, Y + 48, 'Four lines, four things', { s: 'font-size:28px;font-weight:700' }) + [['docker', 'container'], ['image', 'image'], ['volume', 'disk'], ['source', 'two words']].map(function (q, i) { var x = 692 + i * 134; return k.known(q[0], x, Y + 146, 88) + H.mid(x, Y + 230, q[1], 24); }).join(''), o(3, '@four', ['3@four'], 4));
    s += H.box(600, Y, 584, FH, text(628, Y + 48, 'An address', { s: 'font-size:28px;font-weight:700' }), o(4, '@address', [], 6)) + k.anatomy(634, Y + 140, [['docker_container', 'The kind', o(4, '@kind', ['4@kind'], 6), '#2F6FD8'], ['main', 'The name', o(4, '@name', ['4@name'], 6), '#3F8F5F']], { gap: 30, z: 28 }).s + part(mono(952, Y + 154, '.', 44, { a: 'middle', b: 700 }), KP(o(4, '@name', [], 6)));
    // Git and the folder of Zoe
    s += part(k.known('git', 640, Y + 104, 74) + mono(640, Y + 174, '*.tfstate', 21, { a: 'middle', b: 700, c: H.BAD }) + H.mid(640, Y + 206, 'stays out', 22), KP(o(6, '@git', ['6@git']))) + folder(704, 'Zoe', o(6, '@zoe', ['6@zoe']), o(6, '@zoe')) + H.ghost(892, Y + 134, 280, 52, 'No state', o(6, '@no'), 1);
    return k.typed({ s: s, dy: 0, go: each(6, function (n, mv) { if (n === 2 && mv) { var u = L(2, '@zoe', 0) - 200; k.fly('c7', mv, [[0, [304, 0], 1, 'cubic-bezier(.45,0,.2,1)'], [Math.max(300, u), [0, 0], 1]]); } else k.fly('c7', false, [[0, [n < 2 ? 304 : 0, 0], 1]]); }) }, 6);
  };

  S[8] = function () {
    k.dir = 'orders-db'; var s = '';
    s += H.term('Tom', 96, 92, 712, 284, { on: 0, now: [] }) + out(0, '$ terraform state show docker_container.main', o(1, '@terraform', ['1@terraform', '1@address'])) + out(1, '# docker_container.main:', o(2, 0)) + out(2, '    id    = "4b8d1bc0ec35..."', o(2, 0, ['2@long'])) + out(3, '    name  = "tea-db-calm-owl"', o(2, 0, ['2@calm']));
    s += out(4, '$ docker ps', o(2, '@docker', ['2@docker'])) + out(5, 'fe8419f9b6c4  tea-db-brave-fox', o(2, '@docker+200')) + out(6, '4b8d1bc0ec35  tea-db-calm-owl', o(2, '@docker+300', ['2@same']));
    // what the state joins
    s += H.box(828, 92, 356, 284, text(852, 134, 'The state joins', B) + '<path class="rule" d="M828,152 H1184"/>', o(3, 0, [], 5));
    s += part('<rect class="hl" x="846" y="166" width="320" height="76" rx="12"/>' + text(864, 192, 'The address', { c: 'k', s: 'font-size:21px' }) + mono(864, 226, 'docker_container.main', 22, { b: 700, c: '#1D4FA3' }), KP(o(3, '@address', ['3@address'], 5))) + part('<g class="own"><path d="M1006,250 v34" stroke="#3F8F5F" stroke-width="5" stroke-linecap="round"/><circle cx="1006" cy="250" r="6.500" fill="#3F8F5F"/><circle cx="1006" cy="284" r="6.500" fill="#3F8F5F"/></g>', KP(o(3, '@id', [], 5))) + part('<rect class="hl" x="846" y="292" width="320" height="76" rx="12"/>' + text(864, 318, 'The id of the real thing', { c: 'k', s: 'font-size:21px' }) + mono(864, 352, '4b8d1bc0ec35', 22, { b: 700, c: H.GOOD }), KP(o(3, '@id', ['3@id'], '4@another'))) + part(text(864, 318, 'On the laptop of Zoe', { c: 'k', s: 'font-size:21px' }) + mono(864, 352, 'fe8419f9b6c4', 22, { b: 700, c: H.BAD }), KP(o(4, '@another', [], 5)));
    s += H.box(828, 92, 356, 284, [['The same files', 158, '@same', H.GOOD], ['Two states', 242, '@two', H.BAD], ['Two databases', 326, '@databases', H.BAD]].map(function (q) { return ''; }).join(''), o(5, 0));
    [['The same files', 158, '@same', H.GOOD], ['Two states', 242, '@two', H.BAD], ['Two databases', 326, '@databases', H.BAD]].forEach(function (q, i) { s += part('<rect class="hl" x="842" y="' + (q[1] - 42) + '" width="328" height="70" rx="12"/>' + H.mid(1006, q[1] + 6, q[0], 32, 700, q[3]), KP(o(5, q[2], ['5' + q[2]]))); });
    // the picture
    s += H.docker({ on: 0, now: ['2@docker'] }) + H.db2('calm', { on: 0, now: ['2@real', '3@real'] }) + H.ords('calm', H.MORN, { on: 0, now: [] }) + H.db2('brave', { on: 0, now: ['4@brave'] }) + H.ords('brave', H.NOON, { on: 0, now: [] });
    s += H.lap2(0, { on: 0, now: [] }) + H.nb2(0, { on: 0, now: ['2@state', '3@state'] }) + H.row2(0, 0, 'docker_container.main', o(1, '@address', ['1@container', '3@address'])) + H.row2(0, 1, 'calm-owl', o(2, '@calm', ['2@calm']), { big: 1, c: H.GOOD }) + H.row2(0, 2, 'id 4b8d1bc0ec35', o(2, '@long', ['2@same', '3@id']), { b: 500 }) + H.link(0, o(2, '@same'));
    s += H.lap2(1, o(4, 0, ['4@laptop'])) + H.nb2(1, o(4, 0)) + H.row2(1, 0, 'docker_container.main', o(4, '@same', ['4@address'])) + H.row2(1, 2, 'id fe8419f9b6c4', o(4, '@another', ['4@id']), { b: 500 }) + H.row2(1, 1, 'brave-fox', o(4, '@brave', ['4@brave']), { big: 1, c: H.BAD }) + H.link(1, o(4, '@brave'));
    return { s: s, dy: 0 };
  };

  S[9] = function () {
    var s = '', LW = 640, RX = 756, RW = 428, chip = function (x, y, a, op, c, w) { var q = c === 'ok' ? ['#E6F4EA', '#3F8F5F', '#1F5B3E'] : c === 'bad' ? ['#F8E6E0', '#B4553F', '#8E3A26'] : ['#fff', '#9DB0CF', '#1F2A44']; return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="56" rx="12" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="2"/>' + H.mid(x + w / 2, y + 38, a, 30, 700, q[2]), KP(op)); };
    // the question
    s += H.box(96, 92, 1088, 288, k.whale(180, 226, 96) + text(270, 190, 'Docker permits a name only one time', { s: 'font-size:32px;font-weight:700' }) + text(270, 240, 'Two containers with the same name: an error', { s: 'font-size:26px' }), o(1, 0, ['1@docker'], 2)) + t.txt(270, 310, 'So why was there no error for Zoe?', o(1, '@why', [], 2), { s: 'font-size:32px;font-weight:700;fill:#1D4FA3' });
    // the file, and the two words
    s += t.ide(96, 92, LW, 144, 'main.tf', o(2, 0)) + t.src(106, 168, LW - 20, 20, RES('random_pet', 'name', '{}'), o(2, 0, ['2@resource', '2@random#2'])) + t.src(106, 206, LW - 20, 32, '  name = ' + V('"tea-db-') + IN('random_pet.name.id') + V('"'), o(2, 0, ['2@name', '2@end']));
    s += H.box(96, 252, LW, 128, mono(122, 304, 'random_pet', 26, { b: 700 }) + text(122, 342, 'makes two words', { c: 'k' }), o(2, '@makes', ['2@makes', '4@makes']));
    [0, 1].forEach(function (i) { s += H.ghost(400 + i * 162, 288, 150, 56, 'word ' + (i + 1), o(2, '@two', [], '3@calm')) + chip(400 + i * 162, 288, ['calm', 'owl'][i], o(3, i ? '@owl' : '@calm', [], '4@two'), 'ok', 150) + chip(400 + i * 162, 288, ['brave', 'fox'][i], o(4, i ? '@fox' : '@brave'), 'bad', 150); });
    s += H.box(RX, 92, RW, 288, text(RX + 24, 134, 'The name of the database', B) + '<path class="rule" d="M' + RX + ',152 H' + (RX + RW) + '"/>', o(2, 0, ['2@name', '5@name'], 0));
    s += t.txt(RX + 24, 196, 'Built by Tom', o(3, '@tom'), { c: 'k' }) + part(mono(RX + 24, 236, 'tea-db-', 28, { b: 600 }) + mono(RX + 24 + 7 * 16.8, 236, 'calm-owl', 28, { b: 700, c: H.GOOD }), KP(o(3, '@calm', ['3@calm']))) + t.txt(RX + 24, 300, 'Built by Zoe', o(4, 0), { c: 'k' }) + part(mono(RX + 24, 340, 'tea-db-', 28, { b: 600 }) + mono(RX + 24 + 7 * 16.8, 340, 'brave-fox', 28, { b: 700, c: H.BAD }), KP(o(4, '@brave', ['4@brave', '5@another'])));
    s += part(mono(RX + 24, 236, 'tea-db-', 28, { b: 600 }) + '<rect class="own" x="' + (RX + 146) + '" y="210" width="180" height="38" rx="9" fill="#fff" stroke="#8EA3C6" stroke-width="2.4" stroke-dasharray="8 7"/>', KP(o(2, '@end', ['2@end'], '3@calm')));
    // the picture: first the test with one name, then the two real databases
    s += H.docker({ on: 0, now: ['1@docker'] });
    s += H.db2('calm', o(1, '@two', ['1@two'], 2), { name: 'tea-db', noid: 1 }) + H.db2('brave', o(1, '@containers', ['1@containers'], 2), { name: 'tea-db', noid: 1, state: 'dead' }) + part(k.xmark(742, 566).replace('<g', '<g'), KP(o(1, '@same', [], 2)));
    s += H.db2('calm', o(2, 0, ['3@calm'])) + H.db2('brave', o(4, '@brave', ['5@second']));
    [0, 1].forEach(function (i) { s += H.lap2(i, { on: 0, now: i ? ['4@empty'] : ['3@laptop'] }) + H.nb2(i, o(i ? 4 : 3, 0, [i ? '4@state' : '3@state'])) + part(k.known('source', H.LX[i] + 60, H.NY + 62, 50) + text(H.LX[i] + 96, H.NY + 70, 'main.tf', { s: 'font-weight:650' }) + text(H.LX[i] + 34, H.NY + 124, 'The same files', { c: 'k', s: 'font-size:22px' }), KP({ on: 0, now: [], off: i ? 4 : 3 })); });
    s += H.row2(0, 0, 'random_pet.name', o(3, '@terraform', ['3@keeps'])) + H.row2(0, 1, 'calm-owl', o(3, '@keeps', ['3@keeps']), { big: 1, c: H.GOOD }) + H.link(0, o(3, '@state'));
    s += t.txt(1029, H.NY + 108, 'Empty', o(4, 0, [], '4@makes'), { a: 'middle', s: 'font-size:28px;font-weight:650;fill:#8E3A26' }) + H.row2(1, 0, 'random_pet.name', o(4, '@makes')) + H.row2(1, 1, 'brave-fox', o(4, '@brave'), { big: 1, c: H.BAD }) + H.link(1, o(4, '@fox'));
    s += t.tag('Two names: no error', 640, 592, o(5, '@meet', ['5@meet']));
    return { s: s, dy: 0 };
  };
})();
