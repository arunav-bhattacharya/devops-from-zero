/* Steps 2 to 4: Nina starts Nailbox and writes order 1042; a restart keeps it; a remove and a new container lose it. The terminal stands at the left, the container at the right, at the same place in the three steps.
   All lines of the terminal are from redo/brief/runs/d20/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, each = k.each, T20 = 'font-size:20px;font-weight:600';
  var X = 96, W = 640, RX = 772, RW = 412, CY = 100, CH = 262, IN = [RX + 290, CY + 158];      // IN = the place of the paper in the container
  // the container of the three steps: the app at the left, and in it the folder of the app with its file
  var box = function (id, o, f) { f = f || {}; return k.nbBox(id, RX, CY, RW, CH, 'nailbox', 'nailbox', o, Object.assign({ top: 48, inner: k.nbApp(RX + 78, CY + 134, 'The app', 'nailbox', 84, f.state === 'off' ? { state: 'off' } : 0) + k.nbDir(RX + 176, CY + 66, 212, 174, '/app') + (f.none ? '' : text(RX + 282, CY + 224, 'orders.txt', { a: 'middle', s: T20 })) }, f)); };
  k.BOX3 = box;

  S[2] = function () {
    k.dir = 'nailbox';
    var T = k.tt(X, 100, W, 318), s = T.s + T.idle('3@docker'), IY = 446;
    s += T.l(0, '$ docker build -t nailbox:1.0 .', { on: 3, now: ['3@docker'], wait: '@docker' }) + T.l(1, 'naming to docker.io/library/nailbox:1.0 done', { on: 3, wait: '@image' });
    s += T.typ('a2a', 2, '$ docker run -d --name nailbox \\', { on: 4, now: ['4@docker'], wait: 0 }, L(4, '@docker', 0), 44) + T.typ('a2b', 3, '    -p 8000:8000 nailbox:1.0', { on: 4, now: ['4@docker'], wait: L(4, '@docker', 0) + 1300 }, L(4, '@docker', 0) + 1370, 44) + T.l(4, 'cbc765404959...', { on: 4, wait: L(4, '@docker', 0) + 2700 });
    s += T.l(5, '$ curl -d "1042 hammer" \\', { on: 5, off: 7, now: ['5@curl'], wait: '@curl' }) + T.l(6, '    localhost:8000/orders', { on: 5, off: 7, now: ['5@curl'], wait: '@curl' }) + T.l(7, k.gd('saved: 1042 hammer'), { on: 6, off: 7, now: ['6@saved'], wait: '@saved' });
    s += T.l(5, '$ curl localhost:8000/orders', { on: 7, now: ['7@list'], wait: '@asks' }) + T.l(6, k.gd('1042 hammer'), { on: 7, now: ['7@hammer'], wait: '@hammer' });
    // Nina and her app
    s += t.who('Nina', 146, 540, 1.1, { on: 0, now: ['1@nina', '2@she'] }) + k.duoI('nailbox', 236, IY, 500, 'Nailbox', 'A small online shop for tools', { on: 1, now: ['1@nailbox'], wait: '@nailbox' }, {}, { on: 1, wait: '@small' });
    s += k.duo(236, IY + 106, 500, 'The same as the update did', 'On her laptop, to see the fault', { on: 2, now: ['2@same'], wait: '@fault' }, '#8DA3C4');
    s += k.nbPhone(RX + 70, 100, 272, 400, { on: 1, off: 3, now: ['1@shop'], wait: '@shop' }, [['Hammer', 'Order', { on: 1, off: 3, wait: '@tools' }], ['Saw', 'Order', { on: 1, off: 3, wait: '@tools+150' }], ['Nails', 'Order', { on: 1, off: 3, wait: '@tools+300' }]]);
    // the image, and the container that starts from it
    s += k.duoI('image', RX, 536, RW, 'Image nailbox:1.0', 'The app, and all it needs', { on: 3, now: ['3@image', '4@from'], wait: '@image' }, {}, { on: 3, wait: '@packed' });
    s += t.ar('M' + (RX + RW / 2) + ',526 V382', [RX + RW / 2, 372], { on: 4, now: [], wait: '@starts' }, NAVY, { a: -90 }) + t.tag('One running copy', RX + RW / 2, 450, { on: 4, now: ['4@copy'], wait: '@running' });
    s += box('c2', { on: 4, now: ['4@container'], wait: Math.max(L(4, '@container', 0), L(4, '@docker', 0) + 2700) }) + k.nbOrder('o2', IN[0], IN[1], { on: 0, now: [] });
    var FROM = [X + 280 - IN[0], T.y(5) - IN[1]];
    return k.typed({ s: s, dy: 0, go: each(7, function (n, mv) { if (n < 5) k.see('o2', 0); else if (n > 5 || !mv) k.go('o2', false, [[0, [0, 0]]]); else { var u = L(5, '@order', 0); k.go('o2', mv, [[0, FROM, 0], [u, FROM, 0], [u + 220, FROM, 1], [Math.max(u + 700, L(5, '@hammer', 0) - 400), FROM, 1], [Math.max(u + 1600, L(5, '@hammer', 0) + 500), [0, 0], 1]]); } }) }, 7);
  };

  S[3] = function () {
    k.dir = 'nailbox';
    var T = k.tt(X, 100, W, 262, 0, 0, 36), s = T.s + T.idle('1@stops'), ty = 536, x0 = 150, x1 = 1130, g = (x1 - x0) / 11, i;
    s += T.l(0, '$ docker restart nailbox', { on: 1, now: ['1@docker'], wait: '@stops' }) + T.l(1, 'nailbox', { on: 1, wait: '@restart' }) + T.l(2, '$ curl localhost:8000/orders', { on: 2, now: ['2@list'], wait: '@asks' }) + T.l(3, k.gd('1042 hammer'), { on: 2, now: ['2@order'], wait: '@order' });
    s += box('c3', { on: 0, now: ['3@same'] }) + part('<g id="c3o">' + k.nbCrate(RX, CY, RW, CH, 'nailbox', 'nailbox', { state: 'off', top: 48 }) + k.nbApp(RX + 78, CY + 134, 'It sleeps', 'nailbox', 84, { state: 'off' }) + k.nbDir(RX + 176, CY + 66, 212, 174, '/app') + text(RX + 282, CY + 224, 'orders.txt', { a: 'middle', s: T20 }) + '</g>', KP({ on: 0, now: [] })) + k.nbOrder(0, IN[0], IN[1], { on: 0, now: [] });
    s += k.duoI('restart', X, 386, W, 'docker restart', 'Stop, and start again', { on: 1, off: 3, now: ['1@restart'], wait: '@one' }, {}, { on: 1, off: 3, wait: '@restart' }) + k.duoI('document', RX, 386, RW, 'Order 1042', 'Still in the container', { on: 2, off: 4, now: ['2@order'], wait: '@order' }, {}, { on: 2, off: 4, wait: '@still' });
    s += k.duo(X, 386, 400, 'The same container', 'With the same files', { on: 3, now: ['3@same'], wait: '@same' }, C.OK[1], {}, { on: 3, wait: '@files' });
    // the year of the shop
    s += part('<rect class="sheet" x="' + X + '" y="500" width="1088" height="140" rx="14"/><path d="M' + x0 + ',' + ty + ' H' + x1 + '" stroke="#C9D3E6" stroke-width="8" stroke-linecap="round"/>' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(function (q, i) { return text(x0 + i * g, ty + 48, q, { a: 'middle', s: T20 }); }).join(''), KP({ on: 4, wait: '@life' }));
    [0, 1, 2, 3, 5, 6, 8, 9, 10].forEach(function (m, i) { s += part(k.known('restart', x0 + m * g, ty, 36, { c: '#3F8F5F' }), KP({ on: 4, now: [], wait: L(4, '@january', 0) + i * 170 })); });
    s += t.txt(640, 626, 'Many restarts, and no lost order', { on: 4, wait: '@many' }, { a: 'middle', s: 'font-weight:650' });
    s += t.who('cu6', 566, 462, .95, { on: 5, now: ['5@people'], wait: 0 }, {}, 0) + part(k.bubble(860, 398, '“Our orders are safe”', 640).replace(/<path class="card".*?\/>/, '<rect class="card" x="626" y="396" width="468" height="54" rx="14"/>').replace('y="426.2"', 'y="431"'), KP({ on: 5, now: ['5@safe'], wait: '@believed' }));
    return { s: s, dy: 0, go: each(5, function (n, mv) { if (!mv || n !== 1) k.see('c3o', 0); else { var u = L(1, '@stops', 0), v = Math.max(u + 900, L(1, '@restart', 0)); k.fly('c3o', mv, [[0, [0, 0], 0], [u, [0, 0], 0], [u + 220, [0, 0], 1], [v, [0, 0], 1], [v + 260, [0, 0], 0]]); } }) };
  };

  S[4] = function () {
    k.dir = 'nailbox';
    var T = k.tt(X, 100, W, 286), s = T.s + T.idle('3@docker'), BX = 1060, BY = 640, OFF = [BX - (RX + RW / 2), BY - 62 - (CY + CH / 2)];
    s += T.l(0, '$ docker rm -f nailbox', { on: 3, now: ['3@docker'], wait: '@docker' }) + T.l(1, 'nailbox', { on: 3, wait: '@removes' });
    s += T.l(2, '$ docker run -d --name nailbox \\', { on: 4, now: ['4@starts'], wait: '@starts' }) + T.l(3, '    -p 8000:8000 nailbox:1.0', { on: 4, now: ['4@starts'], wait: '@starts' }) + T.l(4, '4a20b50a3fbd...', { on: 4, wait: '@image' }) + T.l(5, '$ curl localhost:8000/orders', { on: 5, now: ['5@list'], wait: '@asks' }) + T.l(6, k.rd('no orders'), { on: 5, now: ['5@no'], wait: '@no' }, 1);
    // an update: a new image, so a new container
    s += k.duoI('image', X, 412, 296, 'A new version', 'A new image', { on: 1, off: 3, now: ['1@version'], wait: '@version' }, {}, { on: 1, off: 3, wait: '@image' }) + t.ar('M402,459 H438', [450, 459], { on: 2, off: 3, now: [], wait: '@update' }) + k.duoI('container', 460, 412, 276, 'Update', 'New container', { on: 2, off: 3, now: ['2@needs'], wait: '@update' }, {}, { on: 2, off: 3, wait: '@new' });
    s += k.duo(X, 528, W, 'The image of a container is fixed', 'No command puts a new image into it', { on: 2, off: 3, now: ['2@cannot'], wait: '@cannot' }, '#C07F6E');
    // the bin with the old container, and the new one from the image
    s += part(k.nbBin(BX, BY, 216, 156, 'back'), KP({ on: 3, now: [], wait: 0 }));
    s += box('c4', { on: 0, now: ['2@container', '3@old'] });
    s += k.nbOrder('o4', IN[0], IN[1], { on: 0, now: [] }) + k.nbOld('b4', BX, BY - 62, 154, 104, 'nailbox', '1042', { on: 3, wait: 0 });
    s += part(k.nbBin(BX, BY, 216, 156, 'front'), KP({ on: 3, now: [], wait: 0 }));
    s += box('c4n', { on: 4, now: ['4@new', '5@list'], wait: '@new' }, { none: 1 }) + t.txt(IN[0], IN[1] + 6, 'No orders.txt', { on: 5, wait: '@no' }, { a: 'middle', s: 'font-weight:650;fill:#8E4636' });
    s += k.duoI('image', X, 412, 310, 'nailbox:1.0', 'The same image', { on: 4, now: ['4@image'], wait: 0 });
    s += k.duo(426, 412, 310, 'No error', 'And 1042 is gone', { on: 6, now: ['6@gone'], wait: '@error' }, '#C07F6E', {}, { on: 6, wait: '@gone' });
    s += k.duoI('restart', X, 532, 310, 'Restart', 'Keeps the files', { on: 7, now: ['7@restart'], wait: '@restart' }, {}, { on: 7, wait: '@keeps' }) + k.duo(426, 532, 310, 'Remove', 'Deletes the files', { on: 7, now: ['7@remove'], wait: '@remove' }, '#C07F6E', {}, { on: 7, wait: '@deletes' });
    return { s: s, dy: 0, go: each(7, function (n, mv) {
      var z = .38, io = [IN[0] - (RX + RW / 2), IN[1] - (CY + CH / 2)], po = function (q) { return [q[0] + io[0] * z - io[0], q[1] + io[1] * z - io[1]]; }, up = [OFF[0], 200];
      k.go('c4', false, [[0, [0, 0], n < 3 ? 1 : 0]]); k.go('o4', false, [[0, [0, 0], n < 3 ? 1 : 0]]); k.see('b4', n > 2 ? 1 : 0); if (!mv || n !== 3) return;
      var u = L(3, '@removes', 0); [['c4', up, OFF], ['o4', po(up), po(OFF)]].forEach(function (q) { k.go(q[0], mv, [[0, [0, 0]], [u, [0, 0]], [u + 420, q[1], 1, z], [u + 900, q[2], 1, z], [u + 1100, q[2], 0, z]]); }); k.fly('b4', mv, [[0, [0, 0], 0], [u + 820, [0, 0], 0], [u + 960, [0, 0], 1]]);
    }) };
  };
})();
