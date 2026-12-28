/* Steps 2 and 3: how full is the disk, and the store says no. The terminals are real (redo/brief/runs/d56/film2.log). */
(function () {
  var k = KIT, S = k.S, LG = k.logs, t = k.work, part = k.part, D = k.d56, L = k.when, KP = t.KP, C = k.COL, tx = LG.tx, mo = LG.mo, INK = D.INK, MUT = D.MUT, NAVY = k.NAVY;
  var SX = 858, SW = 326, GX = SX + 32, GY = 176, GW = 116, GH = 196;      // the store with its disk
  // the number of the disk beside the glass
  var pct = function (n, c, o, w) { return part(tx(GX + GW + 26, GY + 92, n, 50, c, 700) + tx(GX + GW + 28, GY + 130, w || 'full', 23, MUT), KP(o)); };

  S[2] = function () {
    k.dir = 'cluster-logs';
    var s = '', P = [['Sale', '#2C86B8'], ['Payment', '#2F8487'], ['Mail', '#5F7FB4']], px = 560, py = function (i) { return 104 + i * 100; }, y = function (i) { return 500 + i * 42; };
    s += t.who('Max', 150, 206, 1.05, { on: 0, now: ['1@max', '4@max'] }) + k.duo(222, 140, 300, 'Max, developer', 'Works on this shop', { on: 0, now: ['1@works'] }, C.BLUE[1]);
    s += part(k.known('tickets', 124, 344, 48) + tx(160, 353, 'Train Tickets', 27, INK, 700), KP({ on: 1, now: ['1@train'], wait: '@train' }));
    P.forEach(function (q, i) { s += part(LG.hl(px, py(i), 214, 82, 13) + k.crate(px, py(i), 214, 82, q[0], { c: q[1], fs: 24 }), KP({ on: 1, now: ['1@programs'], wait: L(1, '@programs', 0) + i * 160 })); });
    s += LG.panel('database', 'One place', SX, 104, SW, 288, { on: 2, off: '3@elasticsearch', now: ['2@place'], wait: '@go' }) + LG.store(SX, 104, SW, 288, { on: 3, now: ['3@elasticsearch'], wait: '@elasticsearch' });
    s += D.glass('g2', GX, GY, GW, GH, { on: 3, now: ['3@disk', '4@disk'], wait: '@disk' }) + D.t(GX + GW + 28, GY + 24, 'Its disk', 24, INK, { on: 3, wait: '@disk' });
    s += pct('95 %', D.RED, { on: 5, now: ['5@ninety'], wait: '@percent' }) + D.t(GX + GW + 28, GY + 176, '5 % free', 23, MUT, { on: 5, wait: '@five' }) + part('<rect class="hl hbad" x="' + (GX + 4) + '" y="' + (GY + 1) + '" width="' + (GW - 8) + '" height="10" rx="4"/>', KP({ on: 5, now: ['5@five'], wait: '@five' }));
    [0, 1, 2].forEach(function (i) { [0, 1].forEach(function (j) { s += D.fbar('b2' + i + j, 92, P[i][1]); }); });
    s += part('<g class="own">' + [0, 1, 2].map(function (i) { return '<path d="M782,' + (py(i) + 41) + ' H' + (SX - 24) + '" stroke="#C6D3E8" stroke-width="5" stroke-linecap="round"/>'; }).join('') + '</g>', KP({ on: 2, now: [], wait: '@go' }));
    s += t.term(96, 424, 1088, 222, 'Terminal: the store of the shop', { on: 4, now: [], wait: 0 }) + t.typ('c2', 108, y(0), 1064, "$ curl -s 'localhost:9200/_cat/allocation?h=node,disk.percent' \\", { on: 4, now: ['4@curl'], wait: 0 }, L(4, '@curl', 0), 42) + t.cmd(108, y(1), 1064, '    | grep store', { on: 4, now: ['4@full'], wait: '@full' }) + t.cmd(108, y(2), 1064, 'store 95', { on: 5, now: ['5@answer'], wait: '@answer' }, 1);
    return k.typed({ s: '<g id="g2a">' + s + '</g>', dy: 0, go: D.each(5, function (n, mv) {
      D.lift('g2a', mv, n, 4, [0, 100]); D.lev('g2', mv, n < 5 ? .3 : .3, n === 5 ? [[L(5, '@answer', 0), .95, 1100]] : []); if (n < 5) D.lev('g2', false, .3);
      [0, 1, 2].forEach(function (i) { [0, 1].forEach(function (j) { var id = 'b2' + i + j, a = [828, py(i) + 41]; if (n === 1 && !j) { if (mv) { var u = L(1, '@write', 0) + i * 150; k.fly(id, mv, [[0, [700, a[1]], 0], [u, [700, a[1]], 0, 'cubic-bezier(.45,0,.2,1)'], [u + 420, [838, a[1]], 1]]); } else k.fly(id, false, [[0, [838, a[1]], 1]]); }
        else if (n === 2 && mv) { var v = L(2, '@go', 0) + 300 + j * 700 + i * 130; k.fly(id, mv, [[0, [838, a[1]], j ? 0 : 1], [v, [j ? 700 : 838, a[1]], j ? 0 : 1, 'cubic-bezier(.45,0,.2,1)'], [v + 620, [SX + 90, 256], 1], [v + 760, [SX + 90, 256], 0]]); } else k.see(id, 0); }); }); }) }, 5);
  };

  S[3] = function () {
    k.dir = 'cluster-logs';
    var s = '', y = function (i) { return 480 + i * 34; }, LX = 96, DY = 176;
    s += LG.store(SX, 104, SW, 288, { on: 0, now: [] }) + D.glass('g3', GX, GY, GW, GH, { on: 0, now: ['3@disk'] }) + pct('95 %', D.RED, { on: 0, now: [] });
    // the way in: a card with the line, the door of the store
    s += D.sheet(LX, 112, 330, 74, { on: 1, off: '4@old', now: ['1@one'], wait: '@sends' }, mo(LX + 22, 157, '{"event": "test"}', 24)) + D.lid('l3', GX, GY - 4, GW, { on: 0 });
    s += t.ar('M436,149 H800', [812, 149], { on: 1, off: '4@old', now: [], wait: '@sends' }, NAVY) + part(k.xmark(832, 149), KP({ on: 3, off: '4@old', now: [], wait: '@not' }));
    // the number of the answer
    s += D.sheet(LX, 222, 340, 74, { on: 2, off: 6, now: ['2@number'], wait: '@number' }, tx(LX + 22, 268, 'Status code', 25, INK, 650)) + k.exit(LX + 270, 259, '?', { on: 2, off: '2@two', now: [], wait: '@number' }, { z: 56, c: '#8794AE' });
    s += D.box(466, 222, 166, 74, '200  good', 'good', { on: 2, off: 6, now: ['2@two', '2@good'], wait: '@two' }, { z: 25 }) + D.box(650, 222, 176, 74, '429  refused', 'bad', { on: 3, off: 6, now: ['3@four'], wait: '@four' }, { z: 25 }) + k.exit(LX + 270, 259, '429', { on: 3, off: '4@old', now: ['3@four'], wait: '@four' }, { z: 56 });
    s += D.pill(LX + 170, 340, 'Reason: the disk', 'bad', { on: 3, off: '4@old', now: ['3@disk'], wait: '@reason' });
    // an old line still comes
    s += D.sheet(LX, 112, 330, 74, { on: 4, off: 6, now: ['4@old'], wait: '@old' }, tx(LX + 22, 157, 'A line of 3 May?', 25, INK, 650)) + t.ar('M436,136 H800', [812, 136], { on: 4, off: 6, now: [], wait: '@old' }, NAVY) + t.ar('M822,164 H452', [440, 164], { on: 4, off: 6, now: [], wait: '@comes' }, '#3F8F5F', { a: 180 }) + part(k.tick(832, 164), KP({ on: 4, off: 6, now: [], wait: '@comes' }));
    s += k.exit(LX + 270, 259, '200', { on: 4, off: 6, now: [], wait: '@comes' }, { z: 56, c: '#3F8F5F' }) + D.pill(646, 340, 'The search works', 'good', { on: 5, off: 6, now: ['5@searched', '5@no'], wait: '@searched' });
    s += k.duo(96, 130, 700, 'Question 1', 'How do the lines come here?', { on: 6, now: ['6@how'], wait: '@two' }, C.BLUE[1]) + k.duo(96, 254, 700, 'Question 2', 'Why did nobody make space?', { on: 6, now: ['6@why'], wait: '@why' }, C.BLUE[1]);
    s += t.term(96, 412, 1088, 234, 'Terminal: the store of the shop', { on: 0, now: [] });
    ["$ curl -s -H 'Content-Type: application/json' \\", '    localhost:9200/k8s-logs-2026.05.09/_doc \\', "    -d '{\"event\": \"test\"}' | jq '.status, .error.reason'"].forEach(function (q, i) { s += t.cmd(108, y(i), 1064, q, { on: 1, now: ['1@sends'], wait: 0 }); });
    s += t.cmd(108, y(3), 1064, '429', { on: 3, now: ['3@four'], wait: '@four' }, 1) + t.cmd(108, y(4), 1064, '"... blocked by: [TOO_MANY_REQUESTS/12/disk usage exceeded flood-stage watermark ..."', { on: 3, now: ['3@text'], wait: '@text' }, 1);
    s += LG.line('n3', 'test') + LG.line('q3', 'line of 3 May', '#3F8F5F');
    return { s: s, dy: 0, go: D.each(6, function (n, mv) { D.lev('g3', false, .95); D.lidTo('l3', mv, n < 3 ? 0 : 1, n === 2 ? [[L(2, '@good', 0), 0]] : []); if (n < 3) k.fly('l3', false, [[0, [0, 0], 1]]);
      if (n === 1 && mv) k.along('n3', 'M300,149 H790', mv, L(1, '@sends', 0) + 200, 900); else k.see('n3', 0);
      if (n === 4 && mv) k.along('q3', 'M' + (GX + 58) + ',300 C820,300 800,164 480,164', mv, L(4, '@comes', 0) - 100, 900); else k.see('q3', 0); }) };
  };
})();
