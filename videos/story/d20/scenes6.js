/* Steps 20 to 23: three questions, dos and don'ts, the update of Adam with a volume (the big picture again), and the turn of the viewer. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, C = k.COL, NB = k.NB, W = k.W20, P = W.P, G = k.w20, each = k.each, all = { on: 0, now: [] };

  S[20] = function () {
    var s = '', X = 146, WD = 470, RX = 748, RW = 436, Y = [124, 306, 488], Q = [
      ['Nothing to keep?', 'A page, or a calculator', 2, '@nothing', '@page', 'container', 'No volume', 'Throw the container away', 3, '@no', '@throw'],
      ['Files or a database?', 'On one computer', 4, '@files', '@one', 'volume', 'A volume', 'One file in it can be enough', 5, '@volume', '@one'],
      ['A company lives from it?', 'All its work needs this data', 6, '@company', '@data', 'cloud', 'A database in a cloud', 'The cloud makes the backups', 7, '@database', '@backups']];
    Q.forEach(function (r, i) { var y = Y[i], g = { on: r[8], now: [r[8]], wait: r[9] };
      s += k.num(112, y + 47, i + 1, { on: 0, now: [] }) + part('<rect class="own" x="' + X + '" y="' + y + '" width="' + WD + '" height="94" rx="10" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + text(X + WD / 2, y + 58, '?', { a: 'middle', s: 'font-size:32px;font-weight:700;fill:#8EA3C6' }), KP({ on: 0, off: r[2] + r[3], now: [] }));
      s += k.duo(X, y, WD, r[0], r[1], { on: r[2], now: [r[2]], wait: r[3] }, '#8DA3C4', {}, { on: r[2], wait: r[4] });
      s += t.ar('M' + (X + WD + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, GREEN) + part(text((X + WD + RX) / 2, y + 34, 'Yes', { a: 'middle', s: t.bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duoI(r[5], RX, y, RW, r[6], r[7], g, {}, { on: r[8], wait: r[10] }); });
    return { s: s, dy: 6 };
  };

  S[21] = function () {
    return { s: k.dos([
      ['Give each volume a name', 'If not, it gets a long random one', 2, '@give', '@docker'],
      ['Remove a container early', 'You see what is lost, before a customer', 3, '@remove', '@see'],
      ['Copy the volume away', 'And test the way back', 4, '@copy', '@test']], [
      ['Trust a restart as a test', 'A restart keeps all files', 5, '@trust', '@keeps'],
      ['Type a name from memory', 'A wrong name: a new, empty volume', 6, '@type', '@wrong'],
      ['Write addresses into settings', 'Addresses change. Use the name', 7, '@write', '@addresses#2']]) + k.duo(652, 120, 532, 'Rules for your data', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }), dy: 0 };
  };

  S[22] = function () {
    k.dir = 'nailbox';
    var T = k.term20({ off: 6 }), s = T.s + T.idle('2@goes'), NC = [W.NAIL[0] + 145, W.NAIL[1] + 106], BX = 134, BY = 646, z = .27, OFF = [BX - NC[0], BY - 36 - NC[1]], V = P.vol;
    s += T.l(0, '$ docker rm -f nailbox', { on: 2, off: 6, now: ['2@old'], wait: '@goes' }) + T.l(1, '$ docker run -d --name nailbox \\', { on: 2, off: 6, now: ['2@new'], wait: '@new' }) + T.l(2, '    --network nailbox-net \\', { on: 2, off: 6, wait: '@new' }) + T.l(3, '    -p 8000:8000 \\', { on: 2, off: 6, wait: '@new' }) + T.l(4, '    -e REDIS_HOST=redis nailbox:1.1', { on: 2, off: 6, now: ['2@version'], wait: '@new' });
    s += T.l(5, '$ curl localhost:8000', { on: 4, off: 6, now: ['4@opens'], wait: '@opens' }) + T.l(6, k.gd('Nailbox 1.1, orders: 1042'), { on: 4, off: 6, now: ['4@orders'], wait: '@shows' });
    // the big picture. The bin stands in the place of the laptop
    s += G.net(all) + G.plug(446, { on: 0, off: '2@goes' }) + G.plug(446, { on: 2, wait: '@comes' }) + G.plug(646, all) + G.pipe(all) + G.redis(0, all) + G.vol(0, { on: 0, now: ['1@volume', '5@they'] });
    var ver = function (v) { return k.nbApp(300, 524, 'The app', 'nailbox', 64) + text(430, 520, 'Version', { a: 'middle', s: 'font-size:20px;font-weight:600' }) + text(430, 556, v, { a: 'middle', s: 'font-size:32px;font-weight:700' }); };
    s += part(k.nbBin(BX, BY, 104, 92, 'back'), all) + G.nail('c22', { on: 0, now: [] }, { inner: ver('1.0') }) + k.nbOld('b22', BX, BY - 36, 80, 62, 'nailbox', '', { on: 2, wait: 0 }) + part(k.nbBin(BX, BY, 104, 92, 'front'), all) + G.nail('n22', { on: 2, now: ['2@new', '3@page'], wait: '@comes' }, { inner: ver('1.1') });
    s += t.txt(BX, 536, 'No orders', { on: 5, wait: '@away' }, { a: 'middle', s: 'font-size:20px;font-weight:600' }).replace('No orders', 'Empty');
    s += part('<g transform="translate(' + V[0] + ' ' + V[1] + ')"><g class="own"><rect x="-72" y="-33" width="144" height="66" rx="9" fill="#E3F1EA" stroke="#3F8F5F" stroke-width="2"/></g>' + text(0, -4, '1,042', { a: 'middle', s: 'font-size:27px;font-weight:700' }) + text(0, 22, 'orders', { a: 'middle', s: 'font-size:20px;font-weight:600' }) + '</g>', all);
    // Adam and his phone: the update is in the evening, and he opens the app in the morning
    var clock = function (h) { var m = h.match(/<text[^>]*>9:41<\/text>/)[0]; return h.replace(m, '') + part(m.replace('9:41', '20:15'), KP({ on: 0, off: '4@morning', now: [] })) + part(m, KP({ on: 4, wait: '@morning', now: [] })); };
    s += t.who('cu6', 846, 222, 1.45, { on: 0, now: ['1@adam', '4@adam'] }, {}, 'Adam') + clock(k.nbPhone(934, 96, 250, 266, all, [['Version', '1.0', { on: 0, off: '3@page', now: [] }]]));
    s += k.nbPhoneRow(934, 96, 250, 0, 'New page', 'OK', { on: 3, now: [], wait: '@page' }) + k.nbPhoneRow(934, 96, 250, 1, 'Orders', '1,042', { on: 4, now: [], wait: '@orders' }, 'ok');
    s += part('<rect class="own" x="96" y="96" width="660" height="260" rx="14" fill="#fff" stroke="#C9D3E6" stroke-width="1.400"/>' + text(426, 196, 'A container is made', { a: 'middle', s: 'font-size:38px;font-weight:700' }) + text(426, 244, 'to be thrown away.', { a: 'middle', s: 'font-size:38px;font-weight:700' }), KP({ on: 6, wait: 0, now: [] })) + part(text(426, 306, 'Its data is not.', { a: 'middle', s: 'font-size:38px;font-weight:700;fill:#2B6B49' }), KP({ on: 6, wait: '@its', now: [] }));
    return { s: s, dy: 0, go: each(6, function (n, mv) { k.go('c22', false, [[0, [0, 0], n < 2 ? 1 : 0]]); k.see('b22', n > 1 ? 1 : 0); k.see('n22', 1); if (!mv) return;
      if (n === 2) { var a = L(2, '@goes', 0) - 100, b = Math.max(a + 1100, L(2, '@comes', 0)); k.go('c22', mv, [[0, [0, 0]], [a, [0, 0]], [a + 600, [OFF[0], OFF[1] - 110], 1, z], [a + 950, OFF, 1, z], [a + 1150, OFF, 0, z]]); k.fly('b22', mv, [[0, [0, 0], 0], [a + 870, [0, 0], 0], [a + 1010, [0, 0], 1]]); k.fly('n22', mv, [[0, [0, -30], 0], [b - 250, [0, -30], 0], [b + 250, [0, 0], 1]]); } }) };
  };

  S[23] = function () {
    k.dir = '~';
    var T = k.tt(96, 100, 680, 396, 0, 0, 36), s = T.s + T.idle('2@docker'), RX = 800, RW = 384;
    s += T.l(0, '$ docker volume ls', { on: 2, off: 5, now: ['2@docker'], wait: '@docker' }) + T.l(1, 'DRIVER    VOLUME NAME', { on: 2, off: 5, wait: '@shows' }) + T.l(2, 'local     nailbox-data', { on: 2, off: 5, now: ['2@volumes'], wait: '@shows' });
    [[3, 5, '3@inspect', '@look', 3], [0, 99, '', 0, 5]].forEach(function (q) { s += T.l(q[0], '$ docker inspect nailbox \\', { on: q[4], off: q[1], now: q[2] ? [q[2]] : [], wait: q[3] }) + T.l(q[0] + 1, "    --format '{{json .Mounts}}'", { on: q[4], off: q[1], now: q[2] ? [q[2]] : [], wait: q[3] }) + T.l(q[0] + 2, '[]', { on: q[4] < 5 ? 4 : 5, off: q[1], now: q[4] < 5 ? ['4@empty'] : [], wait: q[4] < 5 ? '@empty' : 0 }); });
    s += T.l(3, '$ docker inspect redis \\', { on: 5, now: ['5@redis'], wait: '@redis' }) + T.l(4, "    --format '{{json .Mounts}}'", { on: 5, now: ['5@redis'], wait: '@redis' }) + T.l(5, '[{"Type":"volume",' + k.gd('"Name":"nailbox-data"') + ',', { on: 5, now: ['5@volume'], wait: '@shows' }) + T.l(6, '  ..., ' + k.gd('"Destination":"/data"') + ', ...}]', { on: 5, now: ['5@folder'], wait: '@shows' });
    s += k.duoI('laptop', RX, 100, RW, 'Your computer', 'Which volumes?', { on: 1, now: ['1@computer', '2@volumes'], wait: '@computer' }, {}, { on: 2, wait: '@shows' }) + k.duoI('container', RX, 210, RW, 'One container', 'Does it write data?', { on: 3, now: ['3@container'], wait: '@container' }, {}, { on: 3, wait: '@writes' });
    s += k.duoI('nailbox', RX, 320, RW, 'nailbox: no mount', 'Correct: it keeps nothing', { on: 4, now: ['4@no'], wait: '@no' }, {}, { on: 4, wait: '@correct' }) + k.duoI('redis', RX, 430, RW, 'redis: one mount', 'nailbox-data at /data', { on: 5, now: ['5@redis'], wait: '@volume' }, {}, { on: 5, wait: '@folder' });
    s += k.duoI('volume', 96, 548, 1088, 'Your database has an empty list', 'Copy its data out, before you remove the container', { on: 6, now: ['6@copy'], wait: '@list' }, {}, { on: 6, wait: '@copy' });
    return { s: s, dy: 0 };
  };
})();
