/* Steps 15 to 19 in the big picture: the way of order 1042, the database container goes and a new one comes, the backup and its test. The places are those of steps 10 to 14 (k.W20).
   All lines of the terminal are from redo/brief/runs/d20/film.log. The order is one paper that moves: k.go('oNN', ...) in the coordinates of the page. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, NB = k.NB, W = k.W20, P = W.P, G = k.w20, each = k.each, T20 = 'font-size:20px;font-weight:600', BAD = '#C07F6E';
  var X = 96, RX = 776, RW = 408, R1 = 100, R2 = 206, all = { on: 0, now: [] };
  var RB = W.REDIS, RC = [RB[0] + RB[2] / 2, RB[1] + RB[3] / 2];
  var base = function (nail) { return G.net(all) + G.plug(446, all) + G.laptop(all) + G.nail(0, nail || all); };
  var paper = function (id, o, f) { return k.nbOrder(id, 0, 0, o || all, f); };

  S[15] = function () {
    k.dir = 'nailbox';
    var T = k.term20(), s = T.s, U = P.rail, RW4 = [['Laptop', 'Through port 8000', 2, '@sends', '@port'], ['Nailbox', 'Over the network, to redis', 3, '@sends', '@name'], ['Redis', 'Writes to /data', 4, '@takes', '@writes'], ['The volume', 'Here the order lands', 5, '@mount', '@lands']];
    s += T.l(0, '$ curl -d "1042 hammer" \\', { on: 1, now: ['1@order', '2@sends'], wait: '@comes' }) + T.l(1, '    localhost:8000/orders', { on: 1, now: ['1@order', '2@sends'], wait: '@comes' }) + T.l(2, k.gd('saved: 1042 hammer'), { on: 5, now: ['5@lands'], wait: '@lands' });
    s += G.net({ on: 0, now: ['3@network'] }) + G.plug(446, all) + G.plug(646, all) + G.laptop({ on: 0, now: ['2@laptop'] }) + G.nail(0, { on: 0, now: ['2@nailbox', '6@containers'] }) + G.pipe(all) + G.redis(0, { on: 0, now: ['4@redis', '6@containers'] }) + G.vol(0, { on: 0, now: ['5@volume'] });
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="89" width="' + (RW + 14) + '" height="274" rx="20"/><rect class="sheet" x="' + RX + '" y="96" width="' + RW + '" height="260" rx="14"/>' + [1, 2, 3].map(function (i) { return '<path d="M' + (RX + 20) + ',' + (96 + i * 65) + ' H' + (RX + RW - 20) + '" stroke="#E3E7EF" stroke-width="1.600"/>'; }).join(''), KP({ on: 1, now: ['1@follow'], wait: '@follow' }));
    RW4.forEach(function (r, i) { var y = 96 + i * 65; s += part('<rect class="hl" x="' + (RX + 8) + '" y="' + (y + 5) + '" width="' + (RW - 16) + '" height="55" rx="10"/>' + text(RX + 66, y + 27, r[0], { s: 'font-size:22px;font-weight:650' }), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })) + t.txt(RX + 66, y + 53, r[1], { on: r[2], wait: r[4] }, { s: 'font-size:21px;font-weight:500' }) + k.num(RX + 36, y + 32, i + 1, { on: 1, wait: '@follow' }); });
    s += t.txt(430, 540, 'Keeps nothing', { on: 6, wait: '@nothing' }, { a: 'middle', s: 'font-size:20px;font-weight:650;fill:#2B6B49' }) + part(text(P.data[0], 554, 'Only', { a: 'middle', s: T20 }) + text(P.data[0], 580, 'the way', { a: 'middle', s: T20 }), KP({ on: 6, now: [], wait: '@nothing' }));
    s += paper('o15');
    var DOOR = [770, 446], at = [P.laptop, P.laptop, P.nail, DOOR, P.data, P.vol, P.vol];
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      k.go('o15', false, [[0, at[n], n ? 1 : 0, 1]]); if (!mv) return; var a;
      if (n === 1) { a = L(1, '@order', 0); k.go('o15', mv, [[0, [P.laptop[0], P.laptop[1] - 40], 0], [a, [P.laptop[0], P.laptop[1] - 40], 0], [a + 500, P.laptop, 1]]); }
      if (n === 2) { a = L(2, '@nailbox', 0) - 200; k.go('o15', mv, [[0, P.laptop], [a, P.laptop], [a + 1500, P.nail]]); }
      if (n === 3) { a = L(3, '@sends', 0); k.go('o15', mv, [[0, P.nail], [a, P.nail], [a + 700, [446, U], 1, .62], [a + 1500, [646, U], 1, .62], [a + 2200, DOOR, 1, 1]]); }
      if (n === 4) { var h = L(4, '@takes', 0) - 100; a = Math.max(h + 1100, L(4, '@writes', 0) - 100); k.go('o15', mv, [[0, DOOR, 1, 1], [h, DOOR, 1, 1], [h + 700, P.redis, 1, 1], [a, P.redis, 1, 1], [a + 1000, P.data, 1, 1]]); }
      if (n === 5) { a = L(5, '@order', 0) - 100; k.go('o15', mv, [[0, P.data], [a, P.data], [a + 1300, P.vol]]); }
    }) };
  };

  S[16] = function () {
    k.dir = 'nailbox';
    var T = k.term20(), s = T.s + T.idle('1@removes'), BX = 1104, BY = 356, z = .36, OFF = [BX - RC[0], BY - 44 - RC[1]];
    s += T.l(0, '$ docker rm -f redis', { on: 1, now: ['1@removes'], wait: '@removes' }) + T.l(1, 'redis', { on: 1, wait: '@container' }) + T.l(2, '$ curl localhost:8000/orders', { on: 2, now: ['2@asks'], wait: '@asks' }) + T.l(3, k.rd('no database at redis'), { on: 2, now: ['2@no'], wait: '@no' }, 1);
    s += T.l(4, '$ docker volume ls', { on: 4, now: ['4@docker'], wait: '@docker' }) + T.l(5, 'DRIVER    VOLUME NAME', { on: 4, wait: '@shows' }) + T.l(6, 'local     nailbox-data', { on: 4, now: ['4@shows'], wait: '@shows' });
    s += base({ on: 0, now: [] }) + G.plug(646, { on: 0, off: '1@removes' }) + G.pipe({ on: 0, off: '1@removes', now: [] }) + G.hole(W.REDIS, 'No database', { on: 1, wait: L(1, '@removes', 0) + 900 }) + G.vol(0, { on: 0, now: ['4@volume', '5@data'] }) + k.nbOrder(0, P.vol[0], P.vol[1], all);
    s += part(k.nbBin(BX, BY, 150, 112, 'back'), all) + G.redis('c16', { on: 0, now: [] }) + k.nbOld('b16', BX, BY - 44, 106, 78, 'redis', '', { on: 1, wait: 0 }) + part(k.nbBin(BX, BY, 150, 112, 'front'), all);
    s += k.dot('d16', '#C15E4A');
    s += k.duo(RX, R1, RW, 'The hard test', 'The database container goes', { on: 1, off: 2, now: ['1@hard'], wait: '@hard' }, '#8DA3C4', {}, { on: 1, off: 2, wait: '@removes' }) + k.duo(RX, R1, RW, 'No database', 'Nailbox gets no answer', { on: 2, off: 3, now: ['2@no'], wait: '@no' }, BAD) + k.duo(RX, R1, RW, 'A real fault', 'No customer can order now', { on: 3, off: 4, now: ['3@fault'], wait: '@real' }, BAD, {}, { on: 3, off: 4, wait: '@no' }) + k.duoI('volume', RX, R1, RW, 'The volume is there', 'With order 1042 in it', { on: 4, off: 5, now: ['4@volume'], wait: '@volume' }) + k.duo(RX, R1, RW, 'The container is gone', 'The data is not', { on: 5, now: ['5@gone', '5@data'], wait: '@container' }, C.OK[1], {}, { on: 5, wait: '@data' });
    return { s: s, dy: 0, go: each(5, function (n, mv) { k.see('d16', 0); k.go('c16', false, [[0, [0, 0], n < 1 ? 1 : 0]]); k.see('b16', n > 0 ? 1 : 0); if (!mv) return;
      if (n === 1) { var a = L(1, '@removes', 0); k.go('c16', mv, [[0, [0, 0]], [a, [0, 0]], [a + 700, [OFF[0], OFF[1] - 110], 1, z], [a + 1100, OFF, 1, z], [a + 1300, OFF, 0, z]]); k.fly('b16', mv, [[0, [0, 0], 0], [a + 1020, [0, 0], 0], [a + 1160, [0, 0], 1]]); }
      if (n === 2) k.along('d16', 'M446,500 V397 H646 V412', mv, L(2, '@asks', 0) + 200, 1000); }) };
  };

  S[17] = function () {
    k.dir = 'nailbox';
    var T = k.term20(), s = T.s, a1 = L(1, '@redis', 0);
    s += T.typ('a17', 0, '$ docker run -d --name redis \\', { on: 1, now: ['1@starts'], wait: 0 }, L(1, '@starts', 0) - 100, 44) + T.l(1, '    --network nailbox-net \\', { on: 1, now: ['1@network'], wait: '@network' }) + T.l(2, '    -v nailbox-data:/data redis:8.10.3 \\', { on: 1, now: ['1@volume'], wait: '@volume' }) + T.l(3, '    redis-server --appendonly yes', { on: 1, wait: '@volume+200' }) + T.l(4, '1e330443c691...', { on: 1, wait: '@volume+600' });
    s += T.l(5, '$ curl localhost:8000/orders', { on: 2, now: ['2@list'], wait: '@asks' }) + T.l(6, k.gd('1042 hammer'), { on: 3, now: ['3@hammer'], wait: 0 });
    s += base({ on: 0, now: ['5@nailbox'] }) + G.pipe({ on: 1, now: [], wait: '@volume' }) + G.hole(W.REDIS, 'No database', { on: 0, off: '1@name' }) + G.redis('c17', { on: 1, now: ['1@name', '4@container'], wait: '@name' }) + G.plug(646, { on: 1, wait: '@network' }) + G.vol(0, { on: 0, now: ['1@volume', '4@volume'] }) + k.nbOrder(0, P.vol[0], P.vol[1], { on: 0, now: ['3@order'] });
    s += k.dot('d17a') + k.dot('d17b', '#3F8F5F');
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="93" width="' + (RW + 14) + '" height="196" rx="20"/><rect class="sheet" x="' + RX + '" y="100" width="' + RW + '" height="182" rx="14"/>' + text(RX + 24, 138, 'A new Redis', B), KP({ on: 1, off: 3, now: ['1@redis'], wait: '@new' }));
    [['The same name', '@name'], ['The same network', '@network'], ['The same volume', '@volume']].forEach(function (q, i) { s += part(k.tick(RX + 38, 172 + i * 40) + text(RX + 62, 180 + i * 40, q[0]), KP({ on: 1, off: 3, now: [], wait: q[1] })); });
    s += k.duo(RX, R1, RW, 'Order 1042 is there', 'One hammer', { on: 3, off: 4, now: ['3@there'], wait: '@there' }, C.OK[1], {}, { on: 3, off: 4, wait: '@hammer' }) + k.duoI('container', RX, R1, RW, 'The container is new', 'It is a few seconds old', { on: 4, now: ['4@new'], wait: '@container' }) + k.duoI('volume', RX, R2, RW, 'The volume is the old one', 'It kept the order', { on: 4, off: 5, now: ['4@old'], wait: '@volume' }) + k.duoI('nailbox', RX, R2, RW, 'Nailbox did not change', 'It asks for the name redis', { on: 5, now: ['5@nailbox'], wait: '@nailbox' }, {}, { on: 5, wait: '@asks' });
    var RAIL = 'M446,500 V397 H646 V500', BACK = 'M646,500 V397 H446 V500';
    return k.typed({ s: s, dy: 0, go: each(5, function (n, mv) { k.see('d17a', 0); k.see('d17b', 0); k.see('c17', 1); if (!mv) return;
      if (n === 1) { var a = L(1, '@name', 0); k.fly('c17', mv, [[0, [0, -30], 0], [a - 200, [0, -30], 0], [a + 300, [0, 0], 1]]); }
      if (n === 2) k.along('d17a', RAIL, mv, L(2, '@asks', 0) + 200, 1000); if (n === 3) k.along('d17b', BACK, mv, 0, 900); if (n === 5) k.along('d17a', RAIL, mv, L(5, '@asks', 0), 1000); }) }, 5);
  };

  // steps 18 and 19: the disk around the volume, the folder of Nina, the helper container above the volume
  var DISK = [902, 372, 292, 272], HB = [936, 244, 248, 108], FO = [690, 240, 200, 116];
  var disk = function (o, dead) { var d = DISK; return part('<g class="own"><rect x="' + d[0] + '" y="' + d[1] + '" width="' + d[2] + '" height="' + d[3] + '" rx="20" fill="' + (dead ? '#F9E9E4' : '#F2F4F8') + '" stroke="' + (dead ? '#B4553F' : '#8794AE') + '" stroke-width="2.200"/></g>' + k.known('disk', d[0] + 28, d[1] + 23, 28, dead ? { state: 'dead' } : 0) + text(d[0] + 50, d[1] + 31, dead ? 'The disk is dead' : 'Laptop disk', { s: 'font-size:20px;font-weight:600' + (dead ? ';fill:#8E3A26' : '') }), KP(o)); };
  var helper = function (o) { return part('<rect class="hl" x="' + (HB[0] - 7) + '" y="' + (HB[1] - 7) + '" width="' + (HB[2] + 14) + '" height="' + (HB[3] + 14) + '" rx="16"/>' + k.crate(HB[0], HB[1], HB[2], HB[3], 'Helper', { sign: 'container' }), KP(o)); };
  var folder = function (o) { return k.folder(FO[0], FO[1], FO[2], FO[3], 'nailbox', o); };
  var tgz = function (id, o) { return part('<g id="' + id + '"><rect class="hl" x="698" y="294" width="184" height="54" rx="12"/>' + k.known('package', 722, 321, 34) + '<text class="mono" x="745" y="328" style="font-size:20px;font-weight:600">orders.tgz</text></g>', KP(o)); };
  var pV = function (o) { return k.nbPipe('M1140,346 V426', o); }, pF = function (o) { return k.pipe('M884,300 H944', '#8794AE', o, { w: 26 }); };

  S[18] = function () {
    k.dir = 'nailbox';
    var T = k.term20({ on: 4, wait: 0 }, 570), s = '', V = P.vol, HP = [1060, 298];
    s += base() + G.plug(646, all) + disk({ on: 0, off: '2@dies', now: ['2@disk'] }) + disk({ on: 2, off: 3, now: [], wait: '@dies' }, 1) + disk({ on: 3, now: [], wait: 0 });
    s += G.pipe({ on: 0, now: [] }) + G.redis(0, { on: 0, off: '4@stops', now: [] }) + G.redis(0, { on: 4, now: ['4@redis'], wait: '@stops' }, { state: 'off', word: 'Stopped' });
    s += G.vol(0, { on: 0, off: '2@dies', now: ['1@orders', '2@volume'] }) + G.vol(0, { on: 2, off: 3, now: [], wait: '@dies' }, { state: 'dead' }) + G.vol(0, { on: 3, now: ['5@volume'], wait: 0 });
    s += paper('o18') + paper('p18') + part('<g transform="translate(' + V[0] + ' ' + V[1] + ')"><g id="b18">' + k.nbSlip({ bad: 1 }) + '</g></g>', all);
    s += k.duo(X, 100, 570, 'The orders live longer now', 'But they have only one place', { on: 1, now: ['1@longer'], wait: '@orders', off: 4 }, '#8DA3C4', {}, { on: 1, off: 4, wait: '@one' }) + k.duo(X, R2, 570, 'The disk dies', 'The orders die too', { on: 2, off: 3, now: ['2@dies'], wait: '@dies' }, BAD, {}, { on: 2, off: 3, wait: '@die' }) + k.duo(X, R2, 570, 'A wrong delete in the app', 'It empties the volume too', { on: 3, off: 4, now: ['3@wrong'], wait: '@wrong' }, BAD, {}, { on: 3, off: 4, wait: '@deletes' });
    s += k.duoI('disk', 690, 100, 494, 'One computer', 'One disk', { on: 1, off: 4, now: ['1@place', '2@disk'], wait: '@place' });
    s += part('<g class="own"><rect x="352" y="490" width="154" height="68" rx="12" fill="#FBEDE8" stroke="#B4553F" stroke-width="2"/></g>' + text(429, 532, 'Delete', { a: 'middle', s: 'font-weight:700;fill:#8E3A26' }), KP({ on: 3, off: 4, now: [], wait: '@wrong' })) + k.dot('d18', '#C15E4A');
    s += T.s + T.l(0, '$ docker stop redis', { on: 4, now: ['4@stops'], wait: '@stops' }) + T.l(1, 'redis', { on: 4, wait: '@first' }) + T.l(2, '$ docker run --rm \\', { on: 5, now: ['5@helper'], wait: '@small' }) + T.l(3, '    -v nailbox-data:/data:ro \\', { on: 5, now: ['5@volume'], wait: '@small' }) + T.l(4, '    -v "$PWD":/backup redis:8.10.3 \\', { on: 5, now: ['5@folder'], wait: '@small' }) + T.l(5, '    tar czf /backup/orders.tgz -C /data .', { on: 5, now: ['6@packs'], wait: '@small' });
    s += k.duo(690, 100, 494, 'First she stops Redis', 'So no file changes now', { on: 4, off: 5, now: ['4@stops'], wait: '@stops' }, '#8DA3C4', {}, { on: 4, off: 5, wait: '@file' }) + k.duo(690, 100, 494, 'The helper has two mounts', 'The volume, and the folder of Nina', { on: 5, off: 7, now: ['5@two'], wait: '@two' }, NB.vol, {}, { on: 5, off: 7, wait: '@volume' });
    s += folder({ on: 5, now: ['5@folder'], wait: '@folder' }) + pV({ on: 5, off: '6@goes', now: [], wait: '@volume' }) + pF({ on: 5, off: '6@goes', now: [], wait: '@folder' }) + helper({ on: 5, off: '6@goes', now: ['5@helper', '6@packs'], wait: '@helper' }) + tgz('t18', { on: 6, now: ['6@file', '7@file'], wait: 0 });
    s += k.duoI('laptop', 690, 96, 494, 'A different computer', 'orders.tgz lies there too', { on: 7, now: ['7@different'], wait: '@belongs' }, {}, { on: 7, wait: '@computer' }) + t.ar('M790,234 V212', [790, 200], { on: 7, now: [], wait: '@belongs' }, '#3F8F5F', { a: -90 });
    return { s: s, dy: 0, go: each(7, function (n, mv) {
      k.go('o18', false, [[0, V, n === 3 || n === 2 ? 0 : 1]]); k.go('p18', false, [[0, V, 0]]); k.see('b18', n === 2); k.see('d18', 0); k.see('t18', 1); if (!mv) return; var a, b;
      if (n === 2) { a = L(2, '@dies', 0); k.go('o18', mv, [[0, V, 1], [a, V, 1], [a + 120, V, 0]]); k.fly('b18', mv, [[0, [0, 0], 0], [a - 60, [0, 0], 0], [a + 120, [0, 0], 1]]); }
      if (n === 3) { a = L(3, '@app', 0); b = L(3, '@deletes', 0); k.along('d18', 'M446,490 V397 H646 V558 H1000', mv, a - 100, 1300); k.go('o18', mv, [[0, V, 1], [Math.max(b, a + 1300), V, 1], [Math.max(b, a + 1300) + 400, V, 0, .8]]); }
      if (n === 4) k.go('o18', mv, [[0, V, 0], [260, V, 1]]);
      if (n === 6) { a = L(6, '@packs', 0); b = Math.max(a + 1300, L(6, '@file', 0)); k.go('p18', mv, [[0, V, 0], [a - 60, V, 0], [a, V, 1], [a + 900, HP, 1, .7], [a + 1300, [980, 300], 0, .5]]); k.fly('t18', mv, [[0, [120, 0], 0], [b - 200, [120, 0], 0], [b + 400, [0, 0], 1]]); }
    }) };
  };

  S[19] = function () {
    k.dir = 'nailbox';
    var T = k.term20(0, 570), s = '', V = P.vol, HP = [1060, 298], Z = '4@helper';
    s += T.s + T.idle('2@removes') + base({ on: 0, now: [] }) + disk(all) + folder({ on: 0, now: [] }) + tgz('t19', { on: 0, now: ['1@backup', '4@file'] });
    s += T.l(0, '$ docker rm -f redis', { on: 2, off: Z, now: ['2@container'], wait: '@removes' }) + T.l(1, 'redis', { on: 2, off: Z, wait: '@container' }) + T.l(2, '$ docker volume rm nailbox-data', { on: 2, off: Z, now: ['2@volume'], wait: '@time' }) + T.l(3, 'nailbox-data', { on: 2, off: Z, wait: '@volume' }) + T.l(4, '$ docker volume create nailbox-data', { on: 4, off: Z, now: ['4@new'], wait: '@makes' }) + T.l(5, 'nailbox-data', { on: 4, off: Z, wait: '@volume' });
    [['$ docker run --rm \\', []], ['    -v nailbox-data:/data \\', []], ['    -v "$PWD":/backup:ro redis:8.10.3 \\', []], ['    tar xzf /backup/orders.tgz -C /data', ['4@unpacks']]].forEach(function (q, i) { s += T.l(i, q[0], { on: 4, off: 5, now: q[1], wait: '@helper' }); });
    [['$ docker run -d --name redis \\', ['5@starts']], ['    --network nailbox-net \\', ['5@command']], ['    -v nailbox-data:/data redis:8.10.3 \\', ['5@command']], ['    redis-server --appendonly yes', ['5@command']], ['c2003b0871a3...', []]].forEach(function (q, i) { s += T.l(i, q[0], { on: 5, now: q[1], wait: i > 3 ? '@redis+500' : 0 }); });
    s += T.l(5, '$ curl localhost:8000/orders', { on: 6, now: [], wait: 0 }) + T.l(6, k.gd('1042 hammer'), { on: 6, now: ['6@order'], wait: '@shows' });
    s += G.plug(646, { on: 0, off: '2@removes' }) + G.pipe({ on: 0, off: '2@removes', now: [] }) + G.redis('c19', { on: 0, off: 3, now: ['2@container'] }, { state: 'off', word: 'Stopped' }) + G.hole(W.REDIS, 'No database', { on: 2, off: '5@redis', wait: L(2, '@container', 0) + 500 });
    s += G.hole(W.VOL, 'No volume', { on: 2, off: '4@new', wait: L(2, '@volume', 0) + 600 }) + G.vol('v19', { on: 0, off: 3, now: ['2@volume'] }) + G.vol('w19', { on: 4, now: ['4@new'], wait: '@new' });
    s += G.pipe({ on: 5, now: [], wait: '@redis+500' }) + G.redis('d19', { on: 5, now: ['5@redis'], wait: '@redis' }) + G.plug(646, { on: 5, wait: '@redis+300' });
    s += pV({ on: 4, off: 5, now: [], wait: '@helper' }) + pF({ on: 4, off: 5, now: [], wait: '@helper' }) + helper({ on: 4, off: 5, now: ['4@helper'], wait: '@helper' }) + paper('o19');
    s += k.duo(690, 100, 494, 'Can she get the data back?', 'Only a test tells', { on: 1, off: 2, now: ['1@back'], wait: '@get' }, '#8DA3C4', {}, { on: 1, off: 2, wait: '@tries' }) + k.duo(690, 100, 494, 'This time the volume goes too', 'Not only the container', { on: 2, off: 3, now: ['2@volume'], wait: '@time' }, BAD) + k.duo(690, 100, 494, 'The order is really gone', 'Docker has no copy of it', { on: 3, off: 4, now: ['3@gone'], wait: '@really' }, BAD, {}, { on: 3, off: 4, wait: '@docker' });
    s += k.duo(690, 100, 494, 'A new, empty volume', 'The file goes into it', { on: 4, off: 5, now: ['4@new'], wait: '@new' }, NB.vol, {}, { on: 4, off: 5, wait: '@file' }) + k.duo(690, 100, 494, 'Redis starts again', 'With the same command', { on: 5, off: 6, now: ['5@starts'], wait: '@starts' }, '#8DA3C4', {}, { on: 5, off: 6, wait: '@same' }) + k.duo(690, 100, 494, 'The backup works', 'Order 1042 is back', { on: 6, now: ['6@backup'], wait: '@backup' }, C.OK[1]);
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      k.see('c19', n < 2); k.see('v19', n < 2); k.see('w19', 1); k.see('d19', 1); k.see('t19', 1); k.go('o19', false, [[0, V, n < 2 || n > 3 ? 1 : 0]]); if (!mv) return; var a, b;
      if (n === 2) { a = L(2, '@container', 0) - 200; b = L(2, '@volume', 0) - 200; k.fly('c19', mv, [[0, [0, 0], 1], [a, [0, 0], 1], [a + 500, [0, 40], 0]]); k.fly('v19', mv, [[0, [0, 0], 1], [b, [0, 0], 1], [b + 500, [0, 40], 0]]); k.go('o19', mv, [[0, V, 1], [b, V, 1], [b + 500, [V[0], V[1] + 40], 0]]); }
      if (n === 4) { a = L(4, '@unpacks', 0) - 100; k.go('o19', mv, [[0, [860, 300], 0, .5], [a, [900, 300], 0, .5], [a + 500, HP, 1, .7], [a + 1500, V, 1]]); }
    }) };
  };
})();
