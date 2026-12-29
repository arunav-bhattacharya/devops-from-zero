/* Steps 10 to 14, the big picture of the film: Nailbox, Redis and the volume, always at the same places (k.W20, parts-nailbox.js). Above it the terminal at the left and the words at the right.
   All lines of the terminal are from redo/brief/runs/d20/film.log. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, NB = k.NB, W = k.W20, P = W.P, G = k.w20, each = k.each, T20 = 'font-size:20px;font-weight:600';
  var X = 96, TW = 660, RX = 776, RW = 408, R1 = 100, R2 = 206;
  k.term20 = function (o, w, title) { return k.tt(X, 96, w || TW, 260, title, o, 29.5, 62); };
  var file = function (o) { return part(k.nbDir(376, 482, 130, 124, '/app') + text(441, 566, 'orders.txt', { a: 'middle', s: T20 }), KP(Object.assign({ now: [] }, o))); };

  S[10] = function () {
    k.dir = 'nailbox';
    var T = k.term20({ on: 5, wait: 0 }), s = '', u5 = L(5, '@makes', 0);
    s += '<defs><clipPath id="w10clip"><rect x="0" y="92" width="1280" height="620"/></clipPath></defs><g clip-path="url(#w10clip)"><g id="w10cam">';
    s += G.nail(0, { on: 0, now: [] }) + file({ on: 0, now: ['1@file'] }) + G.hole(W.REDIS, 'A database', { on: 0, off: '6@container' }) + G.hole(W.VOL, 'A volume', { on: 0, off: '5@makes+1650' });
    s += G.vol(0, { on: 5, now: ['5@volume', '7@volume'], wait: u5 + 1650 }, { note: 'Empty' }) + G.pipe({ on: 7, wait: '@mounts' }) + G.redis(0, { on: 6, now: ['6@redis'], wait: '@container' }, { data: 0 }) + part(k.nbDir(W.DIR[0], W.DIR[1], W.DIR[2], W.DIR[3], '/data', 1), KP({ on: 7, now: [], wait: '@mounts' })) + part(text(P.data[0], 554, 'Redis', { a: 'middle', s: T20 }) + text(P.data[0], 578, 'writes here', { a: 'middle', s: T20 }), KP({ on: 7, now: [], wait: '@writes' }));
    s += '</g></g>';
    s += k.duo(X, 120, 520, 'From the file into a database', 'The orders move', { on: 1, off: 5, now: ['1@orders'], wait: L(1, '@orders', 0) + 600 }, '#8DA3C4') + k.duoI('redis', X, 238, 520, 'Redis', 'A small and fast database', { on: 4, off: 5, now: ['4@redis'], wait: '@redis' }, {}, { on: 4, off: 5, wait: '@small' }) + k.duoI('postgres', 664, 238, 520, 'Postgres', 'For many real shops', { on: 4, off: 5, now: ['4@postgres'], wait: '@postgres' }, {}, { on: 4, off: 5, wait: '@postgres' });
    s += T.s + T.typ('a10', 0, '$ docker volume create nailbox-data', { on: 5, now: ['5@volume'], wait: 0 }, u5, 46) + T.l(1, 'nailbox-data', { on: 5, now: ['5@name'], wait: '@name' });
    s += T.l(2, '$ docker run -d --name redis \\', { on: 6, now: ['6@redis'], wait: '@starts' }) + T.l(3, '    -v nailbox-data:/data redis:8.10.3 \\', { on: 6, now: ['7@option'], wait: '@starts' }) + T.l(4, '    redis-server --appendonly yes', { on: 6, now: ['8@last'], wait: '@starts' }) + T.l(5, 'b817f06affd6...', { on: 6, wait: '@container' });
    s += k.duoI('volume', RX, R1, RW, 'First the volume', 'Its name: nailbox-data', { on: 5, off: 7, now: ['5@first'], wait: '@first' }, {}, { on: 5, off: 7, wait: '@name' }) + k.duoI('container', RX, R2, RW, 'A container of its own', 'Redis runs in it', { on: 6, off: 7, now: ['6@container'], wait: '@container' });
    s += k.duo(RX, R1, RW, '-v: the mount', 'The volume, at /data', { on: 7, now: ['7@option'], wait: '@option' }, NB.vol, {}, { on: 7, wait: '@volume' }) + k.duo(RX, R2, RW, '--appendonly yes', 'Each change goes to the file', { on: 8, off: 9, now: ['8@last'], wait: '@last' }, C.OK[1], {}, { on: 8, off: 9, wait: '@change' }) + k.duo(RX, R2, RW, 'Without these words', 'A sudden stop loses orders', { on: 9, now: ['9@without'], wait: 0 }, '#C07F6E', {}, { on: 9, wait: '@sudden' });
    // why a database: two orders in the same second
    [['A saw', 0], ['A lamp', 1]].forEach(function (q) { s += k.duo(X + q[1] * 270, 238, 250, '10:00:05', q[0], { on: 2, off: 4, now: ['2@orders'], wait: L(2, '@two', 0) + q[1] * 200 }, '#8DA3C4'); });
    [['document', 'A file', 664, '2@file', 2, '@file'], ['redis', 'A database', 934, '3@database', 3, '@database']].forEach(function (q) { s += part('<rect class="hl" x="' + (q[2] - 6) + '" y="114" width="262" height="230" rx="18"/><rect class="sheet" x="' + q[2] + '" y="120" width="250" height="218" rx="14"/>' + (q[0] === 'redis' ? '<g class="own"><ellipse cx="' + (q[2] + 32) + '" cy="142" rx="14" ry="6" fill="#7456A8"/><path d="M' + (q[2] + 18) + ',142 v22 a14,6 0 0 0 28,0 v-22 a14,6 0 0 1 -28,0" fill="#8E72BE"/></g>' : k.known('document', q[2] + 32, 154, 34)) + text(q[2] + 60, 162, q[1], B), KP({ on: q[4], off: 4, now: [q[3]], wait: q[5] })); });
    var row20 = function (x, y, a, c, o) { return part('<rect class="own" x="' + (x + 16) + '" y="' + y + '" width="218" height="44" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.800"/>' + text(x + 34, y + 30, a, { s: 'font-size:23px;font-weight:650' }), KP(Object.assign({ now: [] }, o))); }, PL = ['#EDF2FA', '#8DA3C4'], GN = ['#E3F1EA', '#3F8F5F'];
    s += row20(664, 188, 'A saw', PL, { on: 3, off: '3@over', wait: '@file' }) + row20(664, 188, 'A lamp', PL, { on: 3, off: 4, wait: '@over' }) + t.txt(680, 282, 'The saw is lost', { on: 3, off: 4, wait: '@over+300' }, { s: 'font-size:23px;font-weight:650;fill:#8E3A26' }) + row20(934, 188, 'A saw', GN, { on: 3, off: 4, wait: '@takes' }) + row20(934, 240, 'A lamp', GN, { on: 3, off: 4, wait: '@after' }) + t.txt(950, 320, 'One after the other', { on: 3, off: 4, wait: '@other' }, { s: 'font-size:22px;font-weight:650;fill:#1F5B3E' });
    return k.typed({ s: s, dy: 0, go: each(9, function (n, mv) { if (n === 0) k.cam('w10', false, [[0, k.NEAR]]); else if (n === 1) k.cam('w10', mv, [[0, k.NEAR], [300, k.NEAR], [2100, null]]); else k.cam('w10', false, [[0, null]]); }) }, 9);
  };

  S[11] = function () {
    k.dir = 'nailbox';
    var T = k.term20(), s = T.s + T.idle('3@removes'), LP = 'M340,512 H474 q24,0 24,24 q0,24 -24,24 H352';
    s += T.l(0, '$ docker rm -f nailbox', { on: 3, now: ['3@removes'], wait: '@removes' }) + T.l(1, '$ docker run -d --name nailbox \\', { on: 3, now: ['3@starts'], wait: '@starts' }) + T.l(2, '    -p 8000:8000 \\', { on: 3, wait: '@starts' }) + T.l(3, '    -e REDIS_HOST=localhost nailbox:1.0', { on: 3, now: ['3@localhost', '4@word'], wait: '@starts' });
    s += T.l(4, '$ curl localhost:8000/orders', { on: 5, now: ['5@asks'], wait: '@asks' }) + T.l(5, k.rd('no database at localhost'), { on: 5, now: ['5@no'], wait: '@no' }, 1);
    s += G.laptop({ on: 0, now: ['4@laptop'] }) + G.nail('c11', { on: 0, now: ['1@nailbox', '6@container'] }) + G.pipe({ on: 0 }) + G.redis(0, { on: 0, now: ['1@redis', '1@database'] }) + G.vol(0, { on: 0 }, { note: 'Empty' });
    s += t.ar('M534,526 H556', [570, 526], { on: 1, off: 3, now: [], wait: '@find' }, NAVY) + part('<g class="own"><circle cx="551" cy="488" r="17" fill="#2F6FD8"/></g><text x="551" y="497" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#fff">?</text>', KP({ on: 1, off: 3, now: [], wait: '@find' }));
    s += part('<text class="mono" x="424" y="500" text-anchor="middle" style="font-size:20px;font-weight:600;fill:#8E3A26">localhost</text>', KP({ on: 5, wait: '@no' })) + t.ar(LP, [340, 560], { on: 5, now: [], wait: '@no' }, '#B4553F', { a: 180, w: 3.4 }) + t.txt(430, 600, 'No Redis here', { on: 7, wait: '@no' }, { a: 'middle', s: 'font-size:20px;font-weight:650;fill:#8E3A26' });
    s += k.duo(RX, R1, RW, 'Two containers', 'The app must find the database', { on: 1, off: 2, now: ['1@two'], wait: '@two' }, '#8DA3C4', {}, { on: 1, off: 2, wait: '@find' }) + k.duoI('settings', RX, R1, RW, 'REDIS_HOST', 'Where is the database?', { on: 2, now: ['2@setting'], wait: '@setting' }, {}, { on: 2, wait: '@address' });
    s += k.duoI('laptop', RX, R2, RW, 'localhost, on a laptop', 'This computer', { on: 4, off: 6, now: ['4@this'], wait: '@laptop' }, {}, { on: 4, off: 6, wait: '@computer' }) + k.duoI('container', RX, R2, RW, 'localhost, in a container', 'Only this container', { on: 6, now: ['6@only'], wait: '@container' }, {}, { on: 6, wait: '@only' });
    return { s: s, dy: 0, go: each(7, function (n, mv) { k.see('c11', 1); if (mv && n === 3) { var a = L(3, '@removes', 0), b = Math.max(a + 800, L(3, '@starts', 0)); k.fly('c11', mv, [[0, [0, 0], 1], [a, [0, 0], 1], [a + 420, [-30, 0], 0], [b, [-30, 0], 0], [b + 420, [0, 0], 1]]); } }) };
  };

  S[12] = function () {
    k.dir = 'nailbox';
    var T = k.term20({ on: 4, wait: 0 }), s = '', RAIL = 'M446,500 V397 H646 V500', BACK = 'M646,500 V397 H446 V500';
    s += G.net({ on: 2, off: '4@network', now: ['2@network'], wait: '@private' }, { ghost: 1 }) + G.net({ on: 4, now: ['4@network'], wait: '@network' }, { half: 1 });
    s += G.plug(446, { on: 3, off: '4@network', wait: 0 }) + G.plug(646, { on: 3, off: '4@network', wait: 0 }) + G.plug(646, { on: 5, wait: '@puts' });
    s += G.laptop({ on: 0, now: ['6@laptop'] }) + G.nail(0, { on: 0, now: ['1@two'] }) + G.pipe({ on: 0 }) + G.redis(0, { on: 0, now: ['1@two', '5@redis', '6@redis'] }) + G.vol(0, { on: 0 }, { note: 'Empty' });
    s += part('<g class="own"><path d="M530,526 H572" stroke="#4F74B8" stroke-width="5" stroke-dasharray="3 9" stroke-linecap="round"/><circle cx="551" cy="484" r="17" fill="#2F6FD8"/></g><text x="551" y="493" text-anchor="middle" style="font-size:26px;font-weight:700;fill:#fff">?</text>', KP({ on: 1, off: '2@private', now: [], wait: '@line' }));
    s += k.dot('d12a') + k.dot('d12b', '#3F8F5F');
    // before the command: what it is, large
    s += k.duoI('network', X, 100, 520, 'A container network', 'A line between containers', { on: 1, off: 4, now: ['1@network'], wait: '@network' }, {}, { on: 1, off: 4, wait: '@network+300' }) + k.duoI('whale', X, R2, 520, 'Private, on your computer', 'Docker makes it', { on: 2, off: 4, now: ['2@private'], wait: '@private' }, {}, { on: 2, off: 4, wait: '@docker' });
    s += part(k.crate(800, 214, 330, 84, 'Another app', { sign: 'package' }), KP({ on: 3, off: 5, now: [], wait: '@other' })) + part(text(800, 196, 'In a different network', { s: 'font-size:22px;font-weight:600' }), KP({ on: 3, off: 5, wait: '@other' })) + t.ar('M850,304 V344', [850, 356], { on: 3, off: 5, now: [], wait: '@come' }, '#B4553F', { a: 90, w: 3.4 }) + t.no(886, 336, { on: 3, off: 5, wait: '@cannot' });
    // the commands
    s += T.s + T.typ('a12', 0, '$ docker network create nailbox-net', { on: 4, now: ['4@network'], wait: 0 }, L(4, '@one', 0), 46) + T.l(1, '0443d22365b1...', { on: 4, wait: '@net' }) + T.l(2, '$ docker network connect nailbox-net redis', { on: 5, now: ['5@docker'], wait: '@docker' });
    s += k.duo(RX, R1, RW, 'A second command', 'Redis is in the network now', { on: 5, off: 6, now: ['5@redis'], wait: '@puts' }, C.OK[1], {}, { on: 5, off: 6, wait: '@redis' }) + k.duo(RX, R1, RW, 'No open port for Redis', 'Only Nailbox talks to it', { on: 6, now: ['6@no'], wait: '@no' }, C.OK[1], {}, { on: 6, wait: '@only' });
    return k.typed({ s: s, dy: 0, go: each(6, function (n, mv) { k.see('d12a', 0); k.see('d12b', 0); if (mv && n === 3) { var a = L(3, '@talk', 0) - 300; k.along('d12a', RAIL, mv, a, 1000); k.along('d12b', BACK, mv, a + 1300, 1000); } }) }, 6);
  };

  S[13] = function () {
    var s = '', TX = 440, TWD = 420, bad = '#C07F6E';
    s += G.net({ on: 0, now: ['1@network'] }, { half: 1 }) + G.plug(646, { on: 0 }) + G.laptop({ on: 0 }) + G.nail(0, { on: 0, now: ['5@nailbox'] }) + G.pipe({ on: 0 }) + G.vol(0, { on: 0 }, { note: 'Empty' });
    s += '<g id="r13a">' + G.redis(0, { on: 0, now: [] }) + G.addr('172.24.0.2', { on: 1, wait: '@address' }) + '</g><g id="r13b">' + G.redis(0, { on: 0, now: ['4@name'] }) + G.addr('172.24.0.4', { on: 0 }) + '</g>';
    s += k.duoI('network', X, 100, 520, 'An address', 'A row of numbers: 172.24.0.2', { on: 1, off: '3@network', now: ['1@address'], wait: '@address' }, {}, { on: 1, off: '3@network', wait: '@row' }) + k.duo(X, R2, 520, 'A new container, a new address', 'So an address in a setting gets old', { on: 2, off: '3@network', now: ['2@new'], wait: '@new' }, bad, {}, { on: 2, off: '3@network', wait: '@so' });
    // the list of Docker
    s += part('<rect class="hl" x="' + (TX - 7) + '" y="93" width="' + (TWD + 14) + '" height="244" rx="20"/><rect class="sheet" x="' + TX + '" y="100" width="' + TWD + '" height="230" rx="14"/>' + k.whale(TX + 38, 130, 38) + text(TX + 70, 138, 'The list of Docker', B) + '<path class="rule" d="M' + (TX + 20) + ',164 H' + (TX + TWD - 20) + '"/>' + text(TX + 28, 198, 'Name', { c: 'k' }) + text(TX + 190, 198, 'Address', { c: 'k' }), KP({ on: 3, now: ['3@docker'], wait: '@docker' }));
    s += part('<rect class="hl" x="' + (TX + 14) + '" y="218" width="150" height="58" rx="9"/><text class="mono" x="' + (TX + 28) + '" y="256" style="font-size:28px;font-weight:700">redis</text>', KP({ on: 3, now: ['4@name', '5@redis'], wait: '@names' })) + part('<rect class="hl" x="' + (TX + 176) + '" y="218" width="226" height="58" rx="9"/><text class="mono" x="' + (TX + 190) + '" y="256" style="font-size:28px;font-weight:600">172.24.0.4</text>', KP({ on: 3, now: ['5@address'], wait: '@names+300' })) + t.txt(TX + 28, 308, 'The name of the container', { on: 4, wait: '@container' }, { s: 'font-size:22px;font-weight:600;fill:#1F4FA0' });
    // the question and the answer
    s += part('<g class="own"><rect x="' + X + '" y="112" width="300" height="82" rx="16" fill="#FFF7E8" stroke="' + NB.app + '" stroke-width="1.800"/></g>' + k.known('nailbox', X + 42, 153, 50) + text(X + 80, 162, 'Where is redis?', B), KP({ on: 5, off: 6, now: [], wait: '@asks' })) + t.ar('M402,142 H424', [436, 142], { on: 5, off: 6, now: [], wait: '@redis' }, NAVY) + part('<g class="own"><rect x="' + X + '" y="236" width="300" height="82" rx="16" fill="#EAF6EF" stroke="#3F8F5F" stroke-width="1.800"/></g>' + k.whale(X + 42, 277, 46) + '<text class="mono" x="' + (X + 80) + '" y="286" style="font-size:24px;font-weight:650">172.24.0.4</text>', KP({ on: 5, off: 6, now: [], wait: '@docker' })) + t.ar('M432,277 H414', [402, 277], { on: 5, off: 6, now: [], wait: '@answers' }, '#3F8F5F', { a: 180 });
    s += k.duo(880, 100, 304, 'The name', 'Always the same', { on: 4, now: ['4@name'], wait: '@name' }, C.OK[1]) + k.duo(880, R2, 304, 'The address', 'Of today', { on: 5, now: ['5@address'], wait: '@address' }, '#8DA3C4', {}, { on: 5, wait: '@today' });
    s += k.duo(X, 112, 320, 'The default network', 'It has no such list', { on: 6, now: ['6@default'], wait: '@default' }, bad, {}, { on: 6, wait: '@no' }) + k.duo(X, 224, 320, 'Make a network', 'One for each app', { on: 6, now: ['6@make'], wait: '@make' }, C.OK[1], {}, { on: 6, wait: '@each' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { k.see('r13a', n < 2); k.see('r13b', n >= 2); if (mv && n === 2) { var a = L(2, '@new', 0), b = Math.max(a + 900, L(2, '@different', 0) - 200); k.fly('r13a', mv, [[0, [0, 0], 1], [a, [0, 0], 1], [a + 420, [0, 30], 0]]); k.fly('r13b', mv, [[0, [0, -20], 0], [b, [0, -20], 0], [b + 420, [0, 0], 1]]); } }) };
  };

  S[14] = function () {
    k.dir = 'nailbox';
    var T = k.term20(), s = T.s + T.idle('1@removes'), RAIL = 'M446,500 V397 H646 V500';
    s += T.l(0, '$ docker rm -f nailbox', { on: 1, now: ['1@removes'], wait: '@removes' }) + T.l(1, '$ docker run -d --name nailbox \\', { on: 2, now: ['2@starts'], wait: '@starts' }) + T.l(2, '    --network nailbox-net \\', { on: 2, now: ['2@two', '3@network'], wait: '@starts' }) + T.l(3, '    -p 8000:8000 \\', { on: 2, wait: '@starts' }) + T.l(4, '    -e REDIS_HOST=redis nailbox:1.0', { on: 2, now: ['2@two', '4@name'], wait: '@starts' });
    s += T.l(5, '$ curl localhost:8000/orders', { on: 5, now: ['5@asks'], wait: '@asks' }) + T.l(6, k.gd('no orders'), { on: 5, now: ['5@no', '6@answer'], wait: '@no' });
    s += G.net({ on: 0, off: '3@network', now: [] }, { half: 1 }) + G.net({ on: 3, now: ['3@network'], wait: '@network' }) + G.plug(646, { on: 0 }) + G.plug(446, { on: 3, wait: '@network' }) + G.laptop({ on: 0 }) + G.nail('c14', { on: 0, now: ['1@nailbox', '3@nailbox'] }) + G.pipe({ on: 0 }) + G.redis(0, { on: 0, now: ['4@redis', '6@database'] }) + G.vol(0, { on: 0 }, { note: 'Empty' });
    s += part('<text class="mono" x="430" y="534" text-anchor="middle" style="font-size:20px;font-weight:600;fill:#2B6B49">host: redis</text>', KP({ on: 4, now: [], wait: '@redis' }));
    s += k.dot('d14a') + k.dot('d14b', '#3F8F5F');
    s += k.duoI('nailbox', RX, R1, RW, 'No loss now', 'It keeps no orders', { on: 1, off: 3, now: ['1@no'], wait: '@no' }, {}, { on: 1, off: 3, wait: '@keeps' }) + k.duoI('network', RX, R1, RW, '1: the network', 'Nailbox and Redis are in it', { on: 3, off: 5, now: ['3@first'], wait: '@first' }, {}, { on: 3, off: 5, wait: '@network' }) + k.duoI('dns', RX, R2, RW, '2: the name', 'redis, not a number', { on: 4, off: 5, now: ['4@second'], wait: '@second' }, {}, { on: 4, off: 5, wait: '@name' });
    s += k.duo(RX, R1, RW, 'This answer is good news', 'It comes from the database', { on: 6, now: ['6@good'], wait: '@good' }, C.OK[1], {}, { on: 6, wait: '@database' }) + k.duo(RX, R2, RW, 'The database is new', 'So it has no orders yet', { on: 6, now: ['6@new'], wait: '@new' }, '#8DA3C4');
    return { s: s, dy: 0, go: each(6, function (n, mv) { k.see('d14a', 0); k.see('d14b', 0); k.see('c14', n !== 1 ? 1 : 0); if (!mv) return;
      if (n === 1) { var a = L(1, '@removes', 0); k.fly('c14', mv, [[0, [0, 0], 1], [a, [0, 0], 1], [a + 500, [-30, 0], 0]]); }
      if (n === 2) { var b = L(2, '@starts', 0); k.fly('c14', mv, [[0, [-30, 0], 0], [b, [-30, 0], 0], [b + 500, [0, 0], 1]]); }
      if (n === 5) { var c = L(5, '@asks', 0); k.along('d14a', RAIL, mv, c + 200, 900); k.along('d14b', 'M646,500 V397 H446 V500', mv, c + 1300, 900); } }) };
  };
})();
