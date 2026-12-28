/* Steps 2, 4 to 7, 9 and 10: one command, the milk shelf (one time), the loop, the cluster, its four programs, the kubelet. (Steps 3 and 8 are in scenes4.js, step 11 in scenes3.js.)
   The lines of the terminal in step 2 are from a real run (redo/brief/runs/d38b/docker-rule.log). A small web server, nginx, stands in for the shop. */
(function () {
  var k = KIT, S = k.S, t = k.work, m = k.milk, part = k.part, draw = k.draw, label = k.label, arrow = k.arrow, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, E = 'cubic-bezier(.45,0,.2,1)';
  var WORKER = { who: 'cu17' }, BOSS = { who: 'bank', nr: 3 }, BUYER = { who: 'cu25', flip: 1 };

  // step 2: the server, the container in it, the command with its rule, and the server that dies with the rule
  S[2] = function () {
    k.dir = '~';
    var s = '', X = 96, W = 600, y = function (i) { return 190 + i * 36; }, RX = 740, RW = 444;
    s += t.term(X, 112, W, 350, 'Terminal', { on: 0, now: [] });
    s += t.cmd(X + 12, y(0), W - 24, '$ docker run -d --name shop \\', { on: 0, now: ['4@command'] }) + t.cmd(X + 12, y(1), W - 24, '    --restart always nginx:1.28', { on: 0, now: ['4@rule', '6@rule'] });
    s += t.cmd(X + 12, y(2), W - 24, '$ docker ps', { on: 3, now: [], wait: '@runs' }) + t.cmd(X + 12, y(3), W - 24, 'shop   nginx:1.28   Up 3 seconds', { on: 3, now: ['3@program'], wait: '@container' });
    s += t.cmd(X + 12, y(4), W - 24, '$ docker exec shop nginx -s stop', { on: 5, now: [], wait: '@tests' }) + t.cmd(X + 12, y(5), W - 24, '$ docker ps', { on: 5, now: [], wait: '@seconds' }) + t.cmd(X + 12, y(6), W - 24, 'shop   nginx:1.28   Up 1 second', { on: 5, now: ['5@later'], wait: '@later' });
    s += part(k.note(X + W, 492, 'nginx, a small web server, stands in for the shop', 'end'), KP({ on: 3, wait: '@container' }));
    s += t.who('Sam', 146, 560, 1.0, { on: 0, now: ['1@sam'] }) + k.duo(236, 520, 460, 'Engineer', 'He looks after the bookshop', { on: 1, now: ['1@engineer'], wait: 0 }, '#8DA3C4', {}, { on: 1, wait: '@looks' });
    // the server with the container and its rule; it dies, and the rule with it
    var srv = function (dead) { return k.srv(RX, 112, RW, 350, 'web-1', dead); }, blk = function (yy, h, s1, icon, cc, o) { return t.block(RX + 34, yy, RW - 68, h, s1, cc[0], cc[1], o, icon); };
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="105" width="' + (RW + 14) + '" height="364" rx="22"/>' + srv(0), KP({ on: 2, off: '6@dies', now: ['2@server'], wait: '@server' })) + part(srv(1), KP({ on: 6, wait: '@dies' }));
    s += k.box(RX + 34, 176, RW - 68, 118, '', { on: 3, off: 4, now: ['3@container'], wait: '@container' }, {}) + k.box(RX + 34, 176, RW - 68, 118, 'Bookshop', { on: 4, off: '6@dies', now: ['5@stops'], wait: 0 }, { sign: 'whale', sub: 'Container' }) + blk(176, 118, 'The shop is gone', 0, ['#FFFFFF', '#C79C8C'], { on: 6, now: [], wait: '@dies' });
    // what is packed: the program, the files that it needs, its settings
    [['bookshop', 'Program', '@program', -110], ['package', 'Its files', '@packed', 0], ['settings', 'Settings', '@needs', 110]].forEach(function (q, i) { s += part('<g id="k2p' + i + '"><rect class="own" x="' + (RX + RW / 2 + q[3] - 50) + '" y="189" width="100" height="92" rx="12" fill="#fff"/>' + k.known(q[0], RX + RW / 2 + q[3], 222, 46) + text(RX + RW / 2 + q[3], 270, q[1], { a: 'middle', s: 'font-size:20px;font-weight:600' }) + '</g>', KP({ on: 3, off: 4, now: [], wait: q[2] })); });
    s += blk(314, 110, 'Rule: start it again', 'restart', C.OK, { on: 4, off: '6@dies#2', now: ['4@rule', '6@lives'], wait: '@rule' }) + blk(314, 110, 'The rule is gone', 0, ['#FFFFFF', '#C79C8C'], { on: 6, now: [], wait: '@dies#2' });
    // the two new words, each with one line
    s += k.duoI('node', RX, 520, RW, 'Server', 'A computer that is always on', { on: 2, off: '3@container-260', now: ['2@server'], wait: '@server' }, {}, { on: 2, off: '3@container-260', wait: '@computer' }) + k.duoI('container', RX, 520, RW, 'Container', 'A program with all it needs', { on: 3, now: ['3@container'], wait: '@container' }, {}, { on: 3, wait: '@program' });
    var go = {}; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { [0, 1, 2].forEach(function (q) { k.fly('k2p' + q, false, [[0, [0, 0], 1]]); if (mv && n === 3) { var u = L(3, ['@program', '@packed', '@needs'][q], 0); k.fly('k2p' + q, mv, [[0, [0, -24], 1], [u, [0, -24], 1, E], [u + 420, [0, 0], 1]]); } }); }; });
    return { s: s, dy: 4, go: go };
  };

  // the numbers beside the shelf: plan and shelf
  function count(id, y, name, n, o, bad) { var x = 812, w = 372; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="86" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="74" rx="12"/>' + text(x + 24, y + 46, name, B) + '<text x="' + (x + w - 66) + '" y="' + (y + 52) + '" text-anchor="end" style="font-size:42px;font-weight:700;fill:' + (bad ? '#A03E28' : '#1F2A44') + '">' + n + '</text>', KP(o)); }
  var name3 = function (s, u, v, o, dx, dy) { var p = m.at(u, v); return part(label(p[0] + (dx || 0), p[1] + (dy || 40), s), o); };

  // step 4: the order acts one time
  S[4] = function () {
    var s = '', i, a = [6, -32], b = [-45, 21], c = [-66, -8], w2 = L(3, '@does', 0), c1 = m.at(c[0], c[1]), BY = [724, 586];
    s += m.room({ on: 0, now: ['1@shelf'] }) + part(label(640, 170, 'Milk shelf', m.at(50, 18, 84)), { on: 1, off: 2, now: ['1@milk'], wait: '@milk' });
    for (i = 0; i < 6; i++) s += m.box('a3' + i, i, { on: 3, wait: 0, off: i === 1 || i === 4 ? 5 : undefined });
    s += m.person('w3', WORKER, a[0], a[1], { on: 2, now: ['2@worker', '3@worker'], wait: '@worker' }) + name3('Worker', a[0], a[1], { on: 2, off: 3, now: ['2@worker'], wait: '@worker' }, 22, 36);
    s += m.person('b3', BOSS, c[0], c[1], { on: 2, off: 4, now: ['2@manager'], wait: '@manager' }) + name3('Manager', c[0], c[1], { on: 2, off: 4, now: ['2@manager'], wait: '@manager' }, 0, 44);
    s += part(k.bubble(330, c1[1] - 260, 'Put six cartons on the shelf!', c1[0] + 20), { on: 2, off: 3, now: ['2@six'], wait: '@put' });
    s += k.duo(812, 220, 372, 'The order', 'Six cartons, one time', { on: 2, now: ['2@tells'], wait: '@tells' }, '#8DA3C4', {}, { on: 2, wait: '@six' }) + t.ok(1152, 252, { on: 3, wait: '@complete' }) + t.tag('The job is complete', 998, 350, { on: 3, off: 4, now: ['3@complete'], wait: '@complete' });
    // customers buy milk: two cartons go
    s += part('<g id="c3">' + k.halo(BY[0], BY[1], 50, 24) + draw('Figure', BY[0], BY[1], m.F * 1.06, BUYER) + '</g>' + label(BY[0], BY[1] + 32, 'Customer'), { on: 4, off: 5, now: ['4@customers'], wait: 0 });
    s += count('n3', 344, 'At noon', 4, { on: 4, now: ['4@four'], wait: '@noon' }, 1) + k.duo(812, 444, 372, 'Nobody brings new ones', 'No order, no new milk', { on: 4, now: ['4@nobody'], wait: '@nobody' }, '#C07F6E', { c: 'badt' });
    [1, 4].forEach(function (q) { s += m.free(q, { on: 4, now: [], wait: '@left' }); });
    // the plan on the shelf
    s += m.person('b4', BOSS, c[0], c[1], { on: 5, now: ['5@manager', '5@she'], wait: '@manager' }) + name3('Manager', c[0], c[1], { on: 5, now: ['5@manager'], wait: '@manager' }, 0, 44) + m.sign('p3', { on: 5, now: ['5@plan'], wait: 0 });
    s += k.duo(812, 552, 372, 'The plan', 'Always six cartons', { on: 5, now: ['5@plan'], wait: '@plan' }, '#7FA487', {}, { on: 5, wait: '@always' });
    var W0 = m.to(a[0], a[1], b[0], b[1]), hand = function (i) { var p = m.at.apply(null, m.SLOT[i]), q = m.at(b[0], b[1]); return [q[0] + 30 - p[0], q[1] - 84 - p[1]]; };
    var rest = function (n) { k.fly('w3', false, [[0, n >= 3 ? W0 : [0, 0], 1]]); for (var q = 0; q < 6; q++) k.fly('a3' + q, false, [[0, [0, 0], n >= 4 && (q === 1 || q === 4) ? 0 : n >= 3 ? 1 : 0]]); };
    var go = {}; [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { rest(n); if (!mv) return;
      if (n === 3) { k.fly('w3', mv, [[0, [0, 0], 1, E], [w2 + 200, W0, 1]]); for (var q = 0; q < 6; q++) k.flyIn('a3' + q, mv, w2 + 60 + q * 110, hand(q), 300); }
      if (n === 4) [1, 4].forEach(function (q, i) { var p = m.at.apply(null, m.SLOT[q]), z = [BY[0] - 34 - p[0], BY[1] - 74 - p[1]], u = L(4, '@buy', 0) + i * 420; k.fly('a3' + q, mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 700, z, 1], [u + 860, z, 0]]); });
      if (n === 5) { var u = L(5, '@puts', 0), f = [c1[0] + 40 - m.at(20, 16, 98)[0], c1[1] - 90 - m.at(20, 16, 98)[1]]; k.fly('p3', mv, [[0, f, 0], [u, f, 0], [u + 160, f, 1, E], [u + 860, [0, 0], 1]]); } }; });
    return { s: s, dy: 0, go: go };
  };

  // step 5: read, count, compare, bring the difference
  S[5] = function () {
    var s = '', i, a = [6, -32], b = [-45, 21], CX = 998, CY = 524, z = .96, w3 = L(3, '@two', 0), G = [CX + 10, CY - 34];
    s += m.room({ on: 0, now: ['5@shelf'] });
    for (i = 0; i < 6; i++) s += m.box('a4' + i, i, i === 1 || i === 4 ? { on: 3, wait: 0 } : { on: 0, now: ['2@cartons'] });
    [1, 4].forEach(function (q) { s += m.free(q, { on: 0, off: '3@cold', now: [] }); }); s += m.sign('p4', { on: 0, now: ['2@plan'] });
    s += m.person('w4', WORKER, a[0], a[1], { on: 0, now: ['1@worker', '2@worker', '4@worker'] }) + name3('Worker', a[0], a[1], { on: 0, off: '1@walks', now: ['1@worker'] }, 22, 36);
    s += count('n1', 112, 'The plan', 6, { on: 0, now: ['2@six'] }) + count('n2', 204, 'On the shelf', 4, { on: 2, off: '3@store', now: ['2@four'], wait: '@four' }, 1) + count('n3', 204, 'On the shelf', 6, { on: 3, now: ['4@number'], wait: '@store+300' }) + t.no(1156, 241, { on: 2, off: '3@store', wait: '@four' }) + t.ok(1156, 241, { on: 4, wait: '@right' });
    s += k.solid(draw('ColdStore', CX, CY, z), { on: 3, now: ['3@cold'], wait: 0 }, k.under(CX, CY, 104, 68, z)) + part(label(CX + 118, 622, 'Cold store', [CX + 40, CY + 14]), { on: 3, now: ['3@from'], wait: '@from' });
    s += part(label(0, 312, 'New cartons, not the old ones', null, { left: 812 }), { on: 4, off: 5, now: ['4@old'], wait: '@old' }) + part(label(0, 312, 'No new order, and always full', null, { left: 812 }), { on: 5, now: ['5@nobody', '5@full'], wait: '@order' });
    var W1 = m.to(a[0], a[1], b[0], b[1]), go = {}, rest = function (n) { k.fly('w4', false, [[0, n >= 1 && n < 5 ? W1 : n >= 5 ? W1 : [0, 0], 1]]); [1, 4].forEach(function (q) { k.fly('a4' + q, false, [[0, [0, 0], n >= 3 ? 1 : 0]]); }); };
    [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { rest(n); if (!mv) return;
      if (n === 1) { var u = L(1, '@walks', 0); k.fly('w4', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 700, W1, 1], [u + 900, W1, 1, E], [u + 1500, [0, 0], 1], [u + 1600, [0, 0], 1, E], [u + 2300, W1, 1]]); }
      // he goes to the edge of the room, takes the two cartons that come from the cold store, and carries them to the shelf
      if (n === 3) { var u = Math.max(0, w3 - 300), out = [62, -34], W2 = m.to(a[0], a[1], out[0], out[1]), by = function (h, p, i) { var q = m.at(h[0], h[1]); return [q[0] + 30 + i * 20 - p[0], q[1] - 84 + i * 6 - p[1]]; };
        k.fly('w4', mv, [[0, W1, 1], [u, W1, 1, E], [u + 650, W2, 1], [u + 750, W2, 1, E], [u + 1500, W1, 1]]);
        [1, 4].forEach(function (q, i) { var p = m.at.apply(null, m.SLOT[q]), f = [G[0] - p[0] + i * 26, G[1] - p[1]]; k.fly('a4' + q, mv, [[0, f, 0], [u, f, 0], [u + 150, f, 1, E], [u + 700, by(out, p, i), 1], [u + 750, by(out, p, i), 1, E], [u + 1500, by(b, p, i), 1], [u + 1500 + i * 220, by(b, p, i), 1, E], [u + 1950 + i * 220, [0, 0], 1]]); }); }
      if (n === 5) { var u5 = L(5, '@stays', 0); k.fly('w4', mv, [[0, W1, 1], [u5, W1, 1, E], [u5 + 600, [0, 0], 1, E], [u5 + 1300, W1, 1]]); } }; });
    return { s: s, dy: 0, go: go };
  };

  // step 6: the same loop in software. The file, the copies that run, the controller in the middle of its loop
  S[6] = function () {
    var s = '', v = k.studio, X = 96, W = 400, ln = function (i) { return 190 + i * 33; }, RX = 720, RW = 464, cx = 868, cy = 492, key = function (a, b) { return D.k(a) + ': ' + b; };
    s += t.ide(X, 112, W, 306, 'web.yaml', { on: 0, now: ['2@file'] });
    [key('kind', 'Deployment'), key('metadata', '').trim(), '  ' + key('name', D.s('web')), key('spec', '').trim(), '  ' + key('replicas', D.n('3')), '  ' + D.c('# ...'), '  ' + key('image', D.s('bookshop:1.0'))].forEach(function (q, i) { s += t.src(X + 12, ln(i), W - 24, i + 1, q, i === 4 ? { on: 2, wait: '@three', now: ['2@three', '3@desired', '6@three'] } : { on: 0, now: [] }); });
    s += t.src(X + 12, ln(4), W - 24, 5, '', { on: 0, off: '2@three', now: [] });
    s += k.duoPlan(X, 446, W, 'Desired state', 'What must be true', { on: 3, now: ['3@desired'], wait: '@desired' }, { on: 3, wait: '@true' });
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="105" width="' + (RW + 14) + '" height="194" rx="20"/><rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="180" rx="16"/>' + k.logo('kubernetes', RX + 90, 202, 104) + text(RX + 170, 192, 'Kubernetes', B) + text(RX + 170, 228, 'A plan, and a loop', { c: 'k' }), KP({ on: 1, off: 4, now: ['1@kubernetes'], wait: 0 }));
    // the copies that run
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="105" width="' + (RW + 14) + '" height="194" rx="20"/><rect x="' + RX + '" y="112" width="' + RW + '" height="180" rx="16" fill="#F4F7FC" stroke="#8DA3C4" stroke-width="1.6"/>' + text(RX + 24, 150, 'Actual state', B) + text(RX + RW - 24, 150, 'What runs now', { a: 'end', c: 'k' }), KP({ on: 4, now: ['4@actual'], wait: 320 }));
    var BP = function (i, more) { return Object.assign({ x: RX + 88 + i * 144, y: 226, z: 0, rx: -16 }, more); }, none = { x: 0, y: 0, o: 0 }, LOST = BP(2, { y: 226 });
    s += v.scene([0, 1, 2].map(function (i) { return v.crate3('l5b' + i, 'Bookshop', 134, 84, { d: 40, fs: 20 }); }).join('') + v.crate3('l5x', 'Gone', 134, 84, { d: 40, fs: 20, state: 'dead' }) + v.crate3('l5n', 'New', 134, 84, { d: 40, fs: 20, state: 'new' }), { on: 4, wait: 0 }, 'l5c', [2600, '70% 28%']);
    // the loop: four places on a ring, the controller in the middle
    var pill = function (x, y, q, o) { return t.tag(q, x, y, o); };
    s += part('<rect class="hl" x="' + (cx - 122) + '" y="' + (cy - 50) + '" width="244" height="92" rx="20"/><rect class="sheet" x="' + (cx - 116) + '" y="' + (cy - 44) + '" width="232" height="80" rx="16"/>' + k.known('controller', cx - 76, cy - 4, 56) + text(cx - 36, cy + 5, 'Controller', B), KP({ on: 5, now: ['5@controller', '7@compares'], wait: '@program' }));
    s += pill(cx - 232, cy, 'Read the plan', { on: 5, now: ['6@three'], wait: '@compares' }) + pill(cx, cy - 118, 'Count the copies', { on: 5, now: ['6@two'], wait: '@compares+200' }) + pill(cx + 222, cy, 'Compare', { on: 5, now: ['5@compares', '7@compares'], wait: '@compares+400' }) + pill(cx, cy + 118, 'Ask for one new copy', { on: 6, now: ['6@asks'], wait: '@asks' });
    var ar = function (d, tip, a, o) { return t.ar(d, tip, o, NAVY, { a: a }); };
    s += ar('M' + (cx - 232) + ',' + (cy - 30) + ' C' + (cx - 232) + ',' + (cy - 96) + ' ' + (cx - 190) + ',' + (cy - 118) + ' ' + (cx - 132) + ',' + (cy - 118), [cx - 120, cy - 118], 0, { on: 5, now: [], wait: '@compares+300' });
    s += ar('M' + (cx + 116) + ',' + (cy - 118) + ' C' + (cx + 190) + ',' + (cy - 118) + ' ' + (cx + 222) + ',' + (cy - 96) + ' ' + (cx + 222) + ',' + (cy - 42), [cx + 222, cy - 30], 90, { on: 5, now: [], wait: '@compares+500' });
    s += ar('M' + (cx + 222) + ',' + (cy + 30) + ' C' + (cx + 222) + ',' + (cy + 96) + ' ' + (cx + 214) + ',' + (cy + 118) + ' ' + (cx + 160) + ',' + (cy + 118), [cx + 148, cy + 118], 180, { on: 6, now: [], wait: '@asks' });
    s += ar('M' + (cx - 140) + ',' + (cy + 118) + ' C' + (cx - 200) + ',' + (cy + 118) + ' ' + (cx - 232) + ',' + (cy + 96) + ' ' + (cx - 232) + ',' + (cy + 42), [cx - 232, cy + 30], -90, { on: 7, now: ['7@loop'], wait: 0 });
    s += t.tag('Like the worker', cx, cy + 74, { on: 5, off: 6, now: ['5@worker'], wait: '@worker' });
    var rest = function (n) { [0, 1, 2].forEach(function (i) { v.move('l5b' + i, false, [[0, n >= 4 && !(i === 2 && n >= 6) ? BP(i) : none]]); }); v.move('l5x', false, [[0, none]]); v.move('l5n', false, [[0, n >= 6 ? BP(2) : none]]); }, go = {};
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { rest(n); if (!mv) return;
      if (n === 4) [0, 1, 2].forEach(function (i) { v.move('l5b' + i, mv, v.drop(BP(i), L(4, '@copies', 0) + i * 200, 560, 20)); });
      if (n === 6) { var a = L(6, '@and', 0), u = L(6, '@new', 0); v.move('l5b2', mv, [[0, BP(2)], [a + 150, BP(2)], [a + 152, BP(2, { o: 0 })]]); v.move('l5x', mv, [[0, BP(2, { o: 0, z: 1 })], [a, BP(2, { o: 0, z: 1 })], [a + 110, BP(2, { z: 1 })], [u - 320, BP(2, { z: 1 })], [u - 200, BP(2, { o: 0, z: 1 })]]); v.move('l5n', mv, v.drop(BP(2), u, 560, 20)); } }; });
    return { s: s, dy: 4, go: go };
  };

  // step 13: the control plane. Each card: the name, and its job
  S[13] = function () {
    var s = part('<g id="v10w">' + k.world('v10', { cp: 1, box: 'pod', fill: [[0, 0, 'a', 'web-9mpr6'], [0, 1, 'c', 'web-pkdvv'], [1, 0, 'b', 'web-tpjdm']] }) + '</g>', KP({ on: 0 })) + k.ring(k.WORLD.CP[0], k.WORLD.CP[1], k.WORLD.CP[2], k.WORLD.CP[3], 18, { on: 1, off: '1@control-650', now: [1], wait: '@part' }), AX = 336, AW = 394, RX = 794, RW = 374, YA = 254, YE = 438, YC = 172, YS = 356;
    s += part('<rect class="hl" x="299" y="105" width="900" height="462" rx="28"/><rect x="306" y="112" width="886" height="448" rx="22" fill="#F7F9FD" stroke="#5F82C4" stroke-width="2" stroke-dasharray="10 8"/>' + k.known('control-plane', 358, 148, 44) + text(392, 156, 'Control plane', B), KP({ on: 1, now: ['1@control'], wait: '@control+900' }));
    s += part(text(1164, 152, '4 programs', { a: 'end', c: 'k' }), KP({ on: 1, wait: '@four' }));
    s += t.chip(82, 300, 148, '$ kubectl', { on: 1, now: ['2@command'], wait: '@has' }) + t.txt(164, 352, 'Your command', { on: 1, wait: '@has' }, { a: 'middle' });
    [[AX, YA, AW, '2@api'], [AX, YE, AW, '3@etcd'], [RX, YC, RW, 4], [RX, YS, RW, 5]].forEach(function (q, i) { s += part('<rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="94" rx="10" fill="#fff" stroke="#A9B9D6" stroke-width="1.8" stroke-dasharray="8 7"/>' + text(q[0] + q[2] / 2, q[1] + 55, i + 1, { a: 'middle', c: 'k' }), KP({ on: 1, off: q[3], now: [], wait: L(1, '@four', 0) + i * 140 })); });
    s += k.duoI('api', AX, YA, AW, 'API server', 'The door for each request', { on: 2, now: ['2@api', '6@api'], wait: 0 }, {}, { on: 2, wait: '@door' }) + t.ar('M238,300 H314', [326, 300], { on: 2, now: ['2@goes'], wait: '@command' });
    s += k.duoI('etcd', AX, YE, AW, 'etcd', 'The database: the plan', { on: 3, now: ['3@etcd'], wait: '@etcd' }, {}, { on: 3, wait: '@database' }) + t.ar('M534,358 V416', [534, 428], { on: 3, now: ['3@keeps'], wait: '@etcd' }, NAVY, { a: 90 });
    s += k.duoI('controller', RX, YC, RW, 'Controllers', 'Compare plan and facts', { on: 4, now: ['4@controllers'], wait: 0 }, {}, { on: 4, wait: '@compare' }) + t.ar('M' + (RX - 6) + ',' + (YC + 50) + ' C764,' + (YC + 50) + ' 778,282 756,282', [744, 282], { on: 4, now: ['6@talk'], wait: '@compare' }, NAVY, { a: 180 });
    s += k.duoI('scheduler', RX, YS, RW, 'Scheduler', 'Picks a node for a Pod', { on: 5, now: ['5@scheduler'], wait: 0 }, {}, { on: 5, wait: '@picks' }) + t.ar('M' + (RX - 6) + ',' + (YS + 44) + ' C764,' + (YS + 44) + ' 778,322 756,322', [744, 322], { on: 5, now: ['6@talk'], wait: '@picks' }, NAVY, { a: 180 });
    s += part('<path class="wire dash" d="M992,274 V348" stroke="' + k.BAD + '" stroke-width="2.600"/>' + k.xmark(992, 311) + text(1018, 319, 'No direct call', { c: 'badt' }), KP({ on: 6, now: [], wait: '@not' }));
    s += t.tag('All of them talk only to the API server', 778, 604, { on: 6, now: ['6@only'], wait: '@only' });
    s += k.dot('v10d', 0, 'document') + k.dot('v10e', 0, 'document') + k.dot('v10f', '#2F8487') + k.dot('v10g', '#7A5FB4') + k.dot('v10h', '#2F8487') + k.dot('v10i', '#7A5FB4');
    var WC = 'M' + (RX - 6) + ',' + (YC + 50) + ' C764,' + (YC + 50) + ' 778,282 744,282', WS = 'M' + (RX - 6) + ',' + (YS + 44) + ' C764,' + (YS + 44) + ' 778,322 744,322', go = {};
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { k.see('v10w', !n); k.see('v10x', 0); k.cam('v10', false, [[0, 'all']]); ['d', 'e', 'f', 'g', 'h', 'i'].forEach(function (q) { k.see('v10' + q, 0); }); if (!mv) return; var u;
      if (n === 1) { u = L(1, '@control', 0) - 300; k.cam('v10', mv, [[0, 'all'], [u, 'all'], [u + 1200, 'plane']]); k.fade('v10w', mv, u + 750, 0, 500); }
      if (n === 2) k.along('v10d', 'M252,300 H312', mv, L(2, '@goes', 0) - 100, 700);
      if (n === 3) k.along('v10e', 'M534,372 V416', mv, L(3, '@keeps', 0) - 200, 800);
      if (n === 4) k.along('v10f', WC, mv, L(4, '@compare', 0) + 200, 900);
      if (n === 5) k.along('v10g', WS, mv, L(5, '@picks', 0) + 200, 900);
      if (n === 6) { k.along('v10h', WC, mv, L(6, '@only', 0), 900); k.along('v10i', WS, mv, L(6, '@only', 0) + 500, 900); } }; });
    return { s: s, dy: 2, go: go };
  };

  // step 14: one node, large. The kubelet asks, gets the image, starts the container, reports, and starts a program again
  S[14] = function () {
    var s = part('<g id="v11w">' + k.world('v11', { cp: 1, ku: 1, box: 'pod', fill: [[0, 0, 'a', 'web-9mpr6'], [0, 1, 'c', 'web-pkdvv'], [1, 0, 'b', 'web-tpjdm']] }) + '</g>', KP({ on: 0 })) + k.ring(k.WORLD.CP[0], k.WORLD.CP[1], k.WORLD.CP[2], k.WORLD.CP[3], 18, { on: 1, off: '1@who', now: ['1@control'], wait: '@control' }), v = k.studio, NX = 560, NW = 624, KY = 176, PY = 474, PX = [NX + 172, NX + 452], none = { x: 0, y: 0, o: 0 };
    s += part('<rect class="hl" x="' + (NX - 7) + '" y="105" width="' + (NW + 14) + '" height="522" rx="28"/><g transform="translate(' + NX + ' 112)">' + k.rack(NW, 508, '', 'Node web-2') + '</g>', KP({ on: 1, now: ['7@server'], wait: '@node+900' }));
    s += k.duoI('kubelet', NX + 42, KY, 410, 'kubelet', 'Does the work on this node', { on: 1, now: ['1@kubelet', '2@kubelet', '3@it', '6@kubelet'], wait: '@kubelet+350' }, {}, { on: 1, wait: '@kubelet+600' });
    s += k.duoI('api', 96, KY, 300, 'API server', 'Has the plan', { on: 1, now: ['2@control', '3@api', '5@api'], wait: '@node+900' });
    s += t.ar('M' + (NX + 32) + ',206 H418', [406, 206], { on: 3, off: '7@without', now: ['3@asks'], wait: '@asks' }, NAVY, { a: 180 }) + part(k.bubble(376, 116, 'Which Pods are for my node?', 524), { on: 3, off: 4, now: ['3@which'], wait: '@which' });
    // the image
    s += k.duoI('image', 96, 350, 300, 'Image', 'The app, packed', { on: 4, now: ['4@image'], wait: '@image' }, {}, { on: 4, wait: '@image+300' }) + t.ar('M408,397 H' + (NX - 10), [NX + 2, 397], { on: 4, off: '7@without', now: ['4@get'], wait: '@image' }) + t.txt(484, 368, 'Get', { on: 4, off: '7@without', wait: '@image' }, { a: 'middle' });
    [0, 1].forEach(function (i) { s += part('<rect x="' + (PX[i] - 128) + '" y="' + (PY - 112) + '" width="256" height="182" rx="18" fill="#EEF4FF" stroke="#326CE5" stroke-opacity=".6" stroke-width="2"/>' + k.known('pod', PX[i] - 98, PY - 84, 36) + text(PX[i] - 70, PY - 76, 'Pod ' + (i + 1), B), KP({ on: 4, now: i ? ['6@pod', '6@same'] : [], wait: L(4, '@starts', 0) + i * 260 - 200 })); });
    s += v.scene([0, 1].map(function (i) { return v.crate3('k8b' + i, 'Bookshop', 208, 92, { d: 40 }); }).join('') + v.crate3('k8x', 'Stopped', 208, 92, { d: 40, state: 'dead' }) + v.crate3('k8n', 'Started again', 208, 92, { d: 40, state: 'new' }), { on: 4, wait: 0 }, 'k8c', [2600, '68% 40%']);
    s += t.ar('M' + (NX + 172) + ',328 V342', [NX + 172, 354], { on: 4, now: ['4@starts'], wait: '@starts' }, NAVY, { a: 90 }) + part('<rect class="hl" x="' + (NX + 80) + '" y="277" width="184" height="52" rx="16"/><rect class="sheet" x="' + (NX + 85) + '" y="282" width="174" height="42" rx="12"/>' + '<path d="M' + (NX + 172) + ',271 V281" stroke="' + NAVY + '" stroke-width="2.400"/>' + k.known('containerd', NX + 104, 303, 34) + text(NX + 130, 311, 'containerd', { s: 'font-size:22px;font-weight:600' }), KP({ on: 4, now: ['4@containerd'], wait: '@containerd' }));
    s += t.ar('M' + (NX + 32) + ',246 H418', [406, 246], { on: 5, off: '7@without', now: ['5@reports'], wait: '@reports' }, '#5C8A67', { a: 180 }) + part(label(478, 300, '2 Pods run'), { on: 5, off: 6, now: ['5@reports'], wait: '@what' }) + k.duo(96, 508, 300, 'The facts', '2 Pods run on web-2', { on: 5, off: '7@without', now: ['5@facts'], wait: '@facts' }, '#7FA487');
    s += t.tag('The same Pod, the same node', NX + NW / 2, 575, { on: 6, off: 7, now: ['6@same'], wait: '@same' });
    s += part(label(NX + NW / 2, 330, 'One on each node, a small program'), { on: 2, off: 3, now: ['2@each'], wait: '@each' });
    // without it: the node is only a server
    s += part('<rect class="own" x="' + (NX + 17) + '" y="159" width="' + (NW - 34) + '" height="444" rx="12" fill="#F8F4F3"/>' + k.known('kubelet', NX + NW / 2, 300, 110, { state: 'off' }) + '<path d="M' + (NX + NW / 2 - 62) + ',362 L' + (NX + NW / 2 + 62) + ',238" stroke="#B4553F" stroke-width="9" stroke-linecap="round"/>', KP({ on: 7, now: [], wait: '@without' })) + t.tag('Only a server', NX + NW / 2, 420, { on: 7, now: [], wait: '@only' }) + part(text(NX + NW / 2, 480, 'The cluster cannot use it', { a: 'middle' }), KP({ on: 7, wait: '@cannot' }));
    s += k.dot('v11d') + k.dot('v11e', '#4C8F62') + k.dot('v11i', 0, 'image') + k.dot('v11j', 0, 'image');
    var BP = function (i) { return { x: PX[i], y: PY, z: 0, rx: -16 }; }, rest = function (n) { v.move('k8b0', false, [[0, n >= 4 ? BP(0) : none]]); v.move('k8b1', false, [[0, n >= 4 && n < 6 ? BP(1) : none]]); v.move('k8x', false, [[0, none]]); v.move('k8n', false, [[0, n >= 6 ? BP(1) : none]]); }, go = {}, off = function (p) { return Object.assign({}, p, { o: 0 }); };
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { rest(n); k.see('v11w', !n); k.see('v11x', 0); k.cam('v11', false, [[0, 'all']]); ['d', 'e', 'i', 'j'].forEach(function (q) { k.see('v11' + q, 0); }); if (!mv) return;
      if (n === 1) { var z = L(1, '@node', 0) - 300; k.cam('v11', mv, [[0, 'all'], [z, 'all'], [z + 1200, 'node2']]); k.fade('v11w', mv, z + 800, 0, 450); }
      if (n === 3) k.along('v11d', 'M' + (NX + 30) + ',206 H410', mv, L(3, '@asks', 0) + 300, 900);
      if (n === 4) k.along('v11i', 'M420,397 H' + (NX - 40) + ' C' + (NX + 40) + ',397 ' + NX + ',303 ' + (NX + 62) + ',303', mv, L(4, '@image', 0) + 300, 800);
      if (n === 5) k.along('v11e', 'M' + (NX + 30) + ',246 H410', mv, L(5, '@reports', 0) + 300, 900);
      if (n === 4) [0, 1].forEach(function (i) { v.move('k8b' + i, mv, v.drop(BP(i), L(4, '@starts', 0) + i * 260, 620, 10)); });
      if (n === 6) { var a = L(6, '@stops', 0), b = L(6, '@starts', 0), p = BP(1); var q = Object.assign({}, p, { z: 1 }), q2 = Object.assign({}, p, { z: 2 }); v.move('k8b1', mv, [[0, p], [a + 150, p], [a + 152, off(p)]]); v.move('k8x', mv, [[0, off(q)], [a, off(q)], [a + 110, q], [b + 150, q], [b + 152, off(q)]]); v.move('k8n', mv, [[0, off(q2)], [b, off(q2)], [b + 110, q2]]); } }; });
    return { s: s, dy: 0, go: go };
  };
})();
