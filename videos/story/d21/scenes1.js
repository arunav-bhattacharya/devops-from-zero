/* Steps 2 and 3: the list of the containers and the log. The terminal stands above, the two containers and the volume below, at the places of the big picture (layout A).
   All lines of the terminal are from redo/brief/runs/d21/film.log. Of docker compose ps, only NAME, SERVICE and STATUS stand here; the row of the network is left out in step 2, because the network comes in step 6. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, each = k.each, T20 = 'font-size:20px;font-weight:600', all = { on: 0, now: [] }, RX = 840, RW = 344;
  var bookD = function (W, s) { return W.num(s); };

  S[2] = function () {
    var T = k.T21(), s = T.s, W = k.world('A'), a = L(5, '@docker', 0);
    s += T.l(0, '$ docker compose up -d', { on: 0, now: ['8@docker'] }) + T.l(1, k.up('Container', 'nailbox-redis-1', 'Started', '0.7s'), { on: 0, now: ['8@start'] }) + T.l(2, k.up('Container', 'nailbox-web-1', 'Started', '0.9s'), { on: 0, now: ['8@start'] });
    s += T.idle(5, 1, 3) + T.typ('a2', 3, '$ docker compose ps -a', { on: 5, now: ['5@docker'], wait: 0 }, a, 46);
    s += T.l(4, 'NAME            SERVICE STATUS', { on: 5, wait: '@lists' }) + T.l(5, 'nailbox-redis-1 redis   ' + k.gd('Up 1 second'), { on: 5, now: ['6@redis'], wait: '@lists' }) + T.l(6, 'nailbox-web-1   web     Exited (1) Less than a second ago', { on: 5, off: '6@exited', wait: '@lists' }) + T.l(6, 'nailbox-web-1   web     ' + k.rd('Exited (1) Less than a second ago'), { on: 6, now: ['6@exited', '7@code'], wait: '@exited' }, 1);
    s += t.who('Kate', RX + 76, 206, 1.24, { on: 0, off: '2@app', now: ['1@kate'] }) + t.who('cu10', RX + 264, 206, 1.24, { on: 1, off: '2@app', now: ['1@customer'], wait: '@customer' }, {}, 'Customer') + k.pill(RX + 172, 322, '5 minutes', 'blue', { on: 1, off: '2@app', now: ['1@five'], wait: '@five' });
    s += k.duos(RX, 100, RW, [['nailbox', 'The app', 'It shows the shop', 2, '@app', '@app', 0], ['container', 'A container', 'One running copy', 3, '@container', '@copy'], ['redis', 'Redis', 'The database', 4, '@redis', '@redis'], [0, 'docker compose ps -a', 'All containers of the shop', 5, '@docker', '@lists'], ['nailbox', 'web has exited', 'With code 1', 6, '@web', '@code']], 7);
    s += k.duos(RX, 212, RW, [['redis', 'The database', 'It has the orders', 2, '@database', '@orders'], [0, 'A box of its own', 'For one program', 3, '@box', '@box'], ['volume', 'A volume', 'On the disk, outside', 4, '@volume', '@disk'], ['redis', 'Redis runs', 'Up 1 second', 6, '@redis', '@runs']], 7);
    s += k.exit(RX + 60, 160, 1, { on: 7, now: ['7@one'], wait: 0 }, { z: 88 }) + t.txt(RX + 124, 152, 'The exit code', { on: 7, wait: 0 }, B) + t.txt(RX + 124, 186, 'An error, not 0', { on: 7, wait: '@error' }, { c: 'k' });
    s += k.duo(RX, 248, RW, 'Started, and closed', 'Nobody sees the shop', { on: 8, now: ['8@closed'], wait: '@start' }, '#C07F6E', {}, { on: 8, wait: '@closed' });
    s += W.pipe({ on: 4, now: [], wait: '@volume' }) + W.web(0, { on: 2, off: '6@exited', now: ['2@app', '3@container'], wait: '@app' }) + W.web(0, { on: 6, now: ['6@exited', '7@app'], wait: '@exited' }, { state: 'dead', word: 'Ended' }) + W.redis(0, { on: 2, off: '4@volume', now: ['2@database', '3@container', '4@redis'], wait: '@database' }, { data: 0 }) + W.redis(0, { on: 4, now: ['6@redis'], wait: '@volume' }) + W.vol(0, { on: 4, now: ['4@orders'], wait: '@volume' }, { n: '2,000,000' }) + W.lap({ on: 2, now: [], wait: '@app' }, { line: 0 });
    s += k.mark21(490, 420, 'bad', { on: 6, wait: '@exited' }) + k.shop21(340, 414, 600, 214, 'bad', { on: 0, off: '2@app', now: ['1@customer'] }, { z: 36 });
    return k.typed({ s: s, dy: 0 }, 8);
  };

  S[3] = function () {
    var T = k.T21(), s = T.s, W = k.world('A'), BW = 222, X7 = '7@types';
    s += T.typ('a3', 0, '$ docker compose logs web', { on: 1, off: X7, now: ['1@docker'], wait: 0 }, L(1, '@docker', 0), 46);
    s += T.l(1, 'web-1  | Nailbox reads the catalogue', { on: 1, off: X7, now: ['2@reads'], wait: '@shows' }) + T.l(2, 'web-1  | Nailbox ends, no catalogue:', { on: 1, off: X7, now: ['5@ended'], wait: '@last' }) + T.l(3, '         Redis is loading the dataset in memory', { on: 1, off: '3@answer', wait: '@last' }) + T.l(3, '         ' + k.rd('Redis is loading the dataset in memory'), { on: 3, off: X7, now: ['3@answer', '4@read'], wait: '@answer' }, 1);
    s += T.l(0, '$ docker compose up -d', { on: 7, now: ['7@docker'], wait: '@docker' }) + T.l(1, k.up('Container', 'nailbox-redis-1', 'Running', '0.0s'), { on: 7, wait: '@only' }) + T.l(2, k.up('Container', 'nailbox-web-1', 'Started', '0.1s'), { on: 7, now: ['7@starts'], wait: '@starts' });
    s += k.duos(RX, 100, RW, [['nailbox', 'Why did it end?', 'Read its last words', 1, 0, '@last'], ['document', 'The catalogue', 'Hammer, saw, drill', 2, '@catalogue', '@tools'], ['redis', 'The answer', '“I still read my data”', 3, '@answer', '@loading'], ['redis', '“I am here,', 'but I still read.”', 4, '@here', '@read'], [0, 'One question', 'One bad answer, the end', 5, '@one', '@ended', 'bad'], [0, 'Stop all, start all', 'Redis reads from zero', 6, '@stopped', '@read', 'bad'], [0, 'Redis is ready now', 'So the app starts well', 7, '@ready', '@starts', 'ok']], 8);
    s += k.shop21(RX, 212, RW, 146, 'bad', { on: 5, off: '7@app', now: ['5@ended'], wait: '@ended' }) + k.shop21(RX, 212, RW, 146, 'ok', { on: 7, now: ['7@starts', '8@demo'], wait: '@starts+500' });
    s += k.duo(RX, 100, RW, 'Five minutes late', 'The fault is still there', { on: 8, now: ['8@late', '8@fault'], wait: '@late' }, '#C07F6E', {}, { on: 8, wait: '@fault' });
    // only a line between the two containers: the network and its name come in step 6
    s += part('<path class="own" d="M' + W.cx[0] + ',426 V' + W.q.RAIL + ' H' + W.cx[1] + ' V426" fill="none" stroke="#8DA3C4" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>', KP(all)) + W.pipe(all) + W.lap(all);
    s += W.web(0, { on: 0, off: '2@app', now: ['1@app'] }, { state: 'dead', word: 'Ended' }) + W.web(0, { on: 2, off: '5@ended', now: ['2@app', '5@app'], wait: '@app' }) + W.web(0, { on: 5, off: '7@starts', now: ['5@ended'], wait: '@ended' }, { state: 'dead', word: 'Ended' }) + W.web(0, { on: 7, now: ['7@starts'], wait: '@starts' }) + k.mark21(490, 420, 'bad', { on: 5, off: '7@starts', wait: '@ended' });
    s += W.redis(0, { on: 0, now: ['3@database', '4@here', '6@redis', '7@redis'] }, { bar: 1 }) + W.bar('b3', all) + W.vol(0, { on: 0, now: ['4@disk'] }, { n: '2,000,000' });
    s += k.pill(551, 500, 'Loading', 'blue', { on: 3, off: '7@ready', now: ['4@read'], wait: '@loading' }, 21) + k.pill(551, 500, 'Ready', 'ok', { on: 7, now: ['7@ready'], wait: '@ready' }, 21) + k.dot('d3a') + k.dot('d3b', '#C15E4A');
    return k.typed({ s: s, dy: 0, go: each(8, function (n, mv) {
      var V = [.1, .1, .1, .22, .34, .4, .75, 1, 1], u; k.fill21('b3', BW, false, [[0, V[n]]]); k.see('d3a', 0); k.see('d3b', 0); if (!mv) return;
      if (n > 2 && n < 6) k.fill21('b3', BW, mv, [[0, V[n - 1]], [300, V[n - 1]], [2600, V[n]]]);
      if (n === 5) { u = L(5, '@asked', 0) - 300; k.along('d3a', W.ways.ask, mv, u, 800); k.along('d3b', W.ways.back, mv, Math.max(u + 1000, L(5, '@got', 0)), 700); }
      if (n === 6) { u = L(6, '@stopped', 0); k.fill21('b3', BW, mv, [[0, .4], [u, .4], [u + 300, 0], [L(6, '@read', 0), 0], [L(6, '@read', 0) + 1500, .75]]); }
      if (n === 7) k.fill21('b3', BW, mv, [[0, .75], [L(7, '@redis', 0), 1]]);
    }) }, 8);
  };
})();
