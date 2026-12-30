/* Steps 11 to 13: the small cluster with its stand-in, the event, a machine comes. The lines of the terminals: redo/brief/runs/d82. */
(function () {
  var k = KIT, N = k.nodes, F = k.F82, S = k.S, t = k.work, part = k.part, KP = t.KP, C = F.C, L = k.when, tx = k.tx, TW = 852, SX = 962, SW = 222, FY = 96, DIR = 'bookshop-recipes';

  S[11] = function () {
    k.dir = DIR; var s = '', T = F.term(96, FY, TW, 5, 0, { on: 3, off: 6, wait: 0 }), n = ['recipes-control-plane   Ready    ...   v1.37.0', 'recipes-worker          Ready    ...   v1.37.0', 'recipes-worker2         Ready    ...   v1.37.0'], X = '', o3 = { on: 3, off: 6, wait: '@two' };
    var b = F.big('f11', { y: 326, h: 320, stand: 1 }, '|11xx||.', { 3: [['@switched', 0, '|1100||.']], 5: [['@script', 0, '|1100||-']] });
    s += F.box(96, 112, 1088, 92, { on: 0, off: '1@tool' }) + F.tx(640, 168, 'A test, but not in the live shop', 28, { on: 0, off: '1@tool' }, 'middle', 700) + k.duoI('laptop', 96, 112, 1088, 'A small cluster on Sam’s laptop', 'Not the live shop', { on: 1, off: 3, now: ['1@small'], wait: '@tool' }, {}, { on: 1, off: 3, wait: '@laptop' }) + k.duoI('container', 96, 220, 1088, 'In kind, each machine is only a container', 'So no cloud is here', { on: 2, off: 3, now: ['2@machine'], wait: '@machine' }, {}, { on: 2, off: 3, wait: '@cloud' });
    s += T.s + T.l(0, '$ kubectl get nodes', { on: 3, off: 6, wait: 0 }) + T.l(1, 'NAME                    STATUS   ...   VERSION', o3) + n.map(function (q, i) { return T.l(2 + i, q, { on: 3, off: 6, now: i ? ['3@two'] : ['4@control'], wait: '@two' }); }).join('');
    s += F.side(SX, FY, SW, T.h, 'node', ['On: two', 'Off: two'], { on: 3, off: 4, now: ['3@switched'], wait: '@switched' }) + F.side(SX, FY, SW, T.h, 'control-plane', ['It decides', 'Takes no copies'], { on: 4, off: 5, now: ['4@decides'], wait: '@part' }) + F.side(SX, FY, SW, T.h, 'settings', ['cloud.py', 'A stand-in'], { on: 5, off: 6, now: ['5@stand'], wait: '@script' }, C.SAND);
    s += part(b.s, { on: 1, cls: 'keep', wait: '@builds' }) + [0, 1].map(function (i) { return F.look(b.G, 'm' + i, { on: 3, off: 4, wait: '@two' }); }).join('') + F.look(b.G, 'cp', { on: 4, off: 5, wait: '@control' }) + F.look(b.G, 's', { on: 5, off: 6, wait: '@script' });
    s += F.box(96, 100, 1088, 204, { on: 6, now: [], wait: '@waits' }) + F.tx(124, 146, 'Until a new machine is there', 24, { on: 6, wait: '@waits' }, 'start', 700) + F.tx(124, 198, 'Our test', 24, { on: 6, wait: '@one' }, 'start', 650) + F.p(F.own(F.R(300, 176, 150, 32, 8, '#E3C98A', '#A87B1E', 2)), { on: 6, wait: '@one' }) + F.tx(468, 200, '1 minute, on purpose', 24, { on: 6, wait: '@purpose' }, 'start', 650, C.SAND) + F.tx(124, 258, 'A real cloud', 24, { on: 7, wait: '@real' }, 'start', 650) + F.p(F.own(F.R(300, 236, 600, 32, 8, '#6C9BE4', '#2F5FB4', 2)), { on: 7, wait: '@needs' }) + F.tx(918, 260, 'minutes', 24, { on: 7, wait: '@minutes' }, 'start', 700, C.BLUE);
    return { s: s, dy: 0, go: N.tell(7, [b.act]) };
  };

  S[12] = function () {
    k.dir = DIR; var s = '', T = F.term(96, FY, 1088, 6, 0, { on: 2, off: '4@command', wait: 0 }), U = F.term(96, FY, TW, 6, 0, { on: 4, wait: '@command' }), P = ['jg7fp', 'q2kvv', 'qzsl4', 'z2tcz'], A = 'SSSS SSSS|1100|';
    var b = F.big('f12', { y: 354, h: 292, stand: 1 }, A + '|-', { 2: [['@twelve', 0, A + 'wwww|-']] });
    s += k.duo(96, 118, 1088, 'First the problem, with no help', 'The stand-in is still off', { on: 1, off: 2, now: ['1@problem'], wait: '@problem' }, C.GR, 0, { on: 1, off: 2, wait: '@stand' });
    s += T.s + k.idle(108, T.Y(0), 1064, { on: 2, off: '2@asks', wait: 0 }) + T.l(0, '$ kubectl scale deployment/bookshop --replicas=12', { on: 2, off: 3, now: ['2@twelve'], wait: '@asks' }) + T.l(1, 'deployment.apps/bookshop scaled', { on: 2, off: 3, wait: '@twelve' });
    s += t.typ('y12', 108, T.Y(0), 1064, '$ kubectl get pods --field-selector status.phase=Pending', { on: 3, off: '4@command', now: ['3@option'], wait: 0 }, 250, 45) + T.l(1, 'NAME                       READY   STATUS', { on: 3, off: '4@command', wait: '@pending' }) + P.map(function (q, i) { return T.l(2 + i, 'bookshop-9cd464797-' + q + '   0/1     Pending', { on: 3, off: '4@command', now: ['4@four'], wait: '@pending' }); }).join('');
    var e = function (w, now) { return { on: 4, now: now || [], wait: w }; };
    s += U.s + U.l(0, '$ kubectl describe pod bookshop-9cd464797-jg7fp', e('@command+150', ['4@describe'])) + U.l(1, 'Events:', e('@reason')) + U.l(2, '  ...  FailedScheduling  ...  default-scheduler', e('@reason', ['4@event'])) + U.l(3, '... 0/3 nodes are available:', e('@event', ['5@zero'])) + U.l(4, '1 node(s) had untolerated taint(s),', e('@event', ['5@one'])) + U.l(5, F.RED('2 Insufficient cpu') + '. ...', e('@event', ['6@insufficient', '7@insufficient']));
    s += F.side(SX, FY, SW, U.h, 'find', ['Why?', 'See the event'], { on: 4, off: 5, now: ['4@event'], wait: '@event' }) + F.side(SX, FY, SW, U.h, 'control-plane', ['One of three:', 'takes no copies'], { on: 5, off: 6, now: ['5@one'], wait: '@one' }) + F.side(SX, FY, SW, U.h, 'cpu', ['Too few parts', 'are free'], { on: 6, off: 7, now: ['6@means'], wait: '@means' }, C.BAD) + F.side(SX, FY, SW, U.h, 'node', ['You need', 'a machine'], { on: 7, now: ['7@machine'], wait: '@machine' }, C.BLUE);
    s += part(b.s, { on: 0, cls: 'keep' }) + F.look(b.G, 's', { on: 1, off: 2, wait: '@stand' }) + F.look(b.G, 'w', { on: 4, off: '4@command', wait: '@four' }) + F.look(b.G, 'cp', { on: 5, off: 6, wait: '@control' }) + [0, 1].map(function (i) { return F.redRing(b.G.m[i], { on: 6, off: 7, wait: '@insufficient' }); }).join('');
    return k.typed({ s: s, dy: 0, go: N.tell(7, [b.act]) }, 7);
  };

  // two terminals side by side: the stand-in at the left, the crowd at the right
  F.two = function (rows, o, o2) { o = o || { on: 0 }; var a = F.term(96, FY, 548, rows, 'Stand-in, no real autoscaler', o), b = F.term(660, FY, 524, rows, 'Sam’s terminal', o2 || o); return { a: a, b: b, h: a.h, s: a.s.replace(/Stand-in, no real autoscaler/, '<tspan fill="#F0D08A">Stand-in, no real autoscaler</tspan>') + b.s }; };

  S[13] = function () {
    k.dir = DIR; var s = '', W = F.two(5, { on: 1, wait: '@starts' }, { on: 2, wait: 0 }), a = W.a, c = W.b, A = 'SSSS SSSS ', o = function (n, w, now) { return { on: n, wait: w, now: now || [] }; };
    var b = F.big('f13', { y: 326, h: 320, stand: 1 }, A + '|1100|wwww|-', { 1: [['@takes', 0, A + '|1100||-'], ['@starts', 0, A + '|1100||l']], 2: [['@orders', 0, A + '|1100|wwww|l']], 3: [['@sees', 300, A + '|11a0|wwww|o']], 4: F.boot('@nothing', 0, A + '|11?0|wwww|w', 850, 0, 5), 5: [['@switched', 0, A + '|11g0|wwww|w'], ['@reports', 0, A + '|1110|wwww|r']], 6: [['@four#2', 0, A + 'ssss|1110||l']], 7: [[200, 0, A + 'SSSS|1110||l']] });
    s += k.duo(96, 118, 1088, 'Again, but with the stand-in', 'First he takes the four copies back', { on: 1, off: '1@starts', now: ['1@takes'], wait: 0 }, C.GR) + W.s + a.l(0, '$ python3 cloud.py', o(1, '@starts')) + a.l(1, '15:15:05  I look every 10 seconds. ...', o(1, '@window')) + a.l(2, '15:15:26  4 Pods wait for a place.', o(3, '@sees', ['3@sees'])) + a.l(3, '          I order 1 new machine.', o(3, '@orders', ['3@orders'])) + a.l(4, '15:16:29  recipes-worker3 is ready.', o(5, '@ready', ['5@ready']));
    s += t.typ('y13', 672, c.Y(0), 500, '$ python3 crowd.py 12', { on: 2, now: [], wait: 0 }, L(2, '@plays', 0) + 200, 46) + c.l(1, '  0 s  ready:  8  without a place: 4', o(3, 0, ['3@eight'])) + c.l(2, ' 71 s  ready:  8  without a place: 0', o(6, '@start', ['6@start'])) + c.l(3, F.RED(' 76 s') + '  ready: 12  without a place: 0', o(7, 0, ['7@seventy']));
    s += part(b.s, { on: 0, cls: 'keep' }) + F.look(b.G, 'sched', { on: 6, off: 7, wait: '@scheduler' }) + F.look(b.G, 'm2', { on: 5, off: 6, wait: '@worker' });
    return k.typed({ s: s, dy: 0, go: N.tell(7, [b.act]) }, 7);
  };
})();
