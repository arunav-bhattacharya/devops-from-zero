/* Step 1, the opening in three parts: Clara in her practice room, the page of Practice Desk with the same medicine for all patients, and behind the scene a parachute in its closed bag.
   One green tick stands beside it for each night, and nobody ever opened it. At the title the same parachute is open, round and even, and its label is green. */
(function () {
  var k = KIT, S = k.S, t = k.studio, V = k.V74, sc, OK = '#1F5B3E', GR = '#2F7D55';
  var panel = function (B, T) {
    var d = T.d, c = d.c, x = B.x + 4, y = B.y + 128, s = '', i, r, cx = B.x + B.w / 2;
    s += T.g('bag', T.svg(V.packD(x + 14, y, 186, 262)) + T.row(x + 14, y + 26, 34, 'Parachute', 24, { b: 2, w: 186, al: 'center' }), x + 107, y + 130);
    // one tick for each night: seven rows of three
    for (r = 0; r < 7; r++) s += T.g('t' + r, T.svg(d.many(3, function (q) { return T.tick(x + 250 + q * 36, y - 10 + r * 40, 13); })));
    s += T.g('nt', T.t(x + 232, y + 268, 'Each night', 22, { b: 1, c: OK }));
    s += T.g('lab', T.svg(d.line('M' + (x + 107) + ' ' + (y + 252) + 'V' + (y + 316), 0, 1.8) + d.sheet(x + 4, y + 316, 250, 104, '#fff', 20) + d.disc(x + 107, y + 326, 4.5, c.mid, 1.4)) + T.row(x + 22, y + 334, 38, 'Packed two years ago', 22, { b: 1 }), x + 107, y + 316);
    s += T.g('nev', T.row(x + 22, y + 374, 38, 'Opened', 22, { b: 1 }) + T.row(x + 112, y + 374, 38, 'never', 25, { b: 2, c: T.CLAY }) + T.svg(T.cross(x + 204, y + 393, 11)));
    s += T.g('fil', T.svg(T.box(x + 4, y + 436, 330, 50, 10, '#F3F6FB', 1.4)) + T.row(x + 22, y + 436, 50, 'Green = a file is there', 23, { b: 1 }));
    // the cure: open, with its label and one tick for each week
    s += T.g('can', T.svg(V.canopy(cx, y + 176, 166, 178, 170) + d.sheet(cx - 124, y + 344, 248, 104, '#fff', 20) + T.tick(cx + 90, y + 420, 13)) + T.row(cx - 106, y + 360, 38, 'Opened this week', 23, { b: 1, c: OK }) + T.row(cx - 106, y + 401, 38, '40 minutes', 27, { b: 2, c: OK }), cx, y + 200);
    return T.top('h0', '', 'A backup each night') + T.top('h1', '', 'Nobody opened it', T.CLAY) + T.top('h2', '', 'It opens', GR) + s;
  };
  var body = function (b, T) {
    var x = b.x, y = b.y - 4, w = b.w, pat = function (id, i, name) { var Y = y + 100 + i * 122; return T.g(id, T.svg(T.box(x, Y, w, 108, 12, '#FFFFFF', 1.4, '#A9B9D6') + k.known('person', x + 28, Y + 28, 32)) + T.row(x + 54, Y + 9, 38, name, 24, { b: 2 })) + T.g(id + 'm', T.svg(T.box(x + 10, Y + 54, w - 20, 44, 8, '#F6D5CB', 1.2, '#CF8F7C')) + T.row(x + 22, Y + 54, 44, 'Medicine', 21, { c: T.CLAY }) + T.row(x + 10, Y + 54, 44, 'Vitamin D', 23, { b: 2, c: T.CLAY, w: w - 34, al: 'right' })); };
    return T.svg(k.known('practice-desk', x + 20, y + 24, 40)) + T.row(x + 50, y + 4, 40, 'Patients', 27, { b: 2 }) + T.row(x, y + 4, 40, '15:00', 23, { b: 1, c: T.MUT, w: w, al: 'right' }) + T.svg('<path d="M' + x + ' ' + (y + 62) + 'h' + w + '" stroke="#C6D1E4" stroke-width="1.4"/>') + pat('a', 0, 'Ines Holm') + pat('b', 1, 'Otto Lind') + pat('c', 2, 'Mila Berg')
      + T.g('old', T.svg(T.box(x, y + 470, w, 48, 10, '#F3F6FB', 1.3, '#A9B9D6')) + T.row(x + 14, y + 470, 48, 'The old lists', 22) + T.row(x, y + 470, 48, 'lost', 23, { b: 2, c: T.CLAY, w: w - 14, al: 'right' }));
  };
  sc = k.scr({ id: 'a74', open: 1, pair: 'cu13-practice', clean: 1, tag: 'Clara, a doctor', title: 'Practice Desk', sad: [2, '@same'], three: [4, '@script'], off: [7, '@way'], ray: [1, '@three'], x: 420, wide: 330, panelWidth: 345, shift: { x: 96 }, fade: 560,
    cue: { want: ['Back in minutes', [4, '@backup']], got: ['Eleven hours', [5, '@eleven']] }, panel: panel, body: body });
  sc.play('a', {}, []); sc.play('am', { in: 1 }, [[1, '@wrong']]); sc.play('b', { in: 1 }, [[2, '@next']]); sc.play('bm', { in: 1 }, [[2, '@next', , , -350]]); sc.play('c', { in: 1 }, [[2, '@patients']]); sc.play('cm', { in: 1 }, [[2, '@same']]); sc.play('old', { in: 1 }, [[3, '@nobody']]);
  var Z = '@way', i;
  sc.play('h0', {}, [[5, '@nobody', { o: 0 }, 180]]); sc.play('h1', { o: 0 }, [[5, '@nobody', { o: 1 }, 260, -180], [7, Z, { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[7, '@works', { o: 1 }, 260]]);
  for (i = 0; i < 7; i++) sc.play('t' + i, { o: 0 }, [[4, '@green', { o: 1 }, 160, i * -110], [7, Z, { o: 0 }, 160]]);
  sc.play('nt', { o: 0 }, [[4, '@green', { o: 1 }, 260], [7, Z, { o: 0 }, 160]]); sc.play('bag', {}, [[7, Z, { o: 0 }, 260]]);
  sc.play('lab', { o: 0 }, [[5, '@nobody', { o: 1 }, 260], [7, Z, { o: 0 }, 160]]); sc.play('nev', { o: 0 }, [[5, '@ever', { o: 1 }, 260], [7, Z, { o: 0 }, 160]]); sc.play('fil', { o: 0 }, [[6, '@file', { o: 1 }, 260], [7, Z, { o: 0 }, 160]]);
  sc.play('can', { s: .5, o: 0 }, [[7, Z, { s: 1, o: 1 }, 600, -240]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Backup, and', 'the way back'], ['A restore: from a backup', 'to a database that works'], { on: 7, wait: Z + '+800' }, '@restore', 78) + t.promise(92, 420, [['Bring a database back', '@bring'], ['To a second of your choice', '@second'], ['Test it each week', '@test']], 8) };
  };
})();
