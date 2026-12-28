/* Steps 10 to 16: one request from the command to three copies, Sam's cluster on a laptop, one copy is deleted, one server stops, when to use it, dos and don'ts, the night again.
   All lines of the terminals and all times are from real runs on a laptop with kind (redo/brief/runs/d38b: night.log, serverloss.log). */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, draw = k.draw, label = k.label, arrow = k.arrow, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, C = k.COL, D = k.tokd, none = { x: 0, y: 0, o: 0 }, off = function (p) { return Object.assign({}, p, { o: 0 }); };
  var RED = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; };

  // step 16: the list of the Pods in the API server fills, one column after the other. Under it the three who write in it
  var PODS = [['9mpr6', 'worker2'], ['pkdvv', 'worker2'], ['tpjdm', 'worker']];
  S[16] = function () {
    k.dir = 'bookshop';
    var s = '', X = 96, W = 470, RX = 610, RW = 574, y = function (i) { return 184 + i * 32; }, TX = [RX + 28, RX + 190, RX + 392], TY = 280, H = 48, AY = 506;
    s += t.term(X, 112, W, 190, 'Terminal', { on: 0, now: [] }) + t.cmd(X + 12, y(0), W - 24, '$ kubectl create \\', { on: 0, now: ['1@asks'] }) + t.cmd(X + 12, y(1), W - 24, '  deployment web \\', { on: 0, now: ['1@asks'] }) + t.cmd(X + 12, y(2), W - 24, '  --image=bookshop:1.1 --replicas=3', { on: 0, now: ['1@three'] }) + t.cmd(X + 12, y(3), W - 24, 'deployment.apps/web created', { on: 2, now: ['2@created'], wait: '@created' });
    s += t.who('Sam', 148, 410, 1, { on: 0, now: ['1@sam'] }) + k.duo(236, 356, 330, 'Created', 'The plan is stored', { on: 3, now: ['3@moment'], wait: 0 }, '#8DA3C4');
    // the API server and its table
    s += t.win(RX, 112, RW, 332, 'API server', 'api', { on: 0, now: ['2@server'] }) + t.ar('M' + (X + W + 6) + ',200 H590', [602, 200], { on: 1, now: ['1@request', '2@stores'], wait: '@asks' });
    s += part(text(RX + 28, 209, 'No plan yet', { c: 'k' }), KP({ on: 0, off: '2@stores' })) + part('<rect class="hl" x="' + (RX + 14) + '" y="178" width="' + (RW - 28) + '" height="46" rx="8"/>' + text(RX + 28, 209, 'Plan: 3 copies of web', B), KP({ on: 2, now: ['2@plan', '3@only', '4@three'], wait: '@stores' })) + part(text(RX + RW - 28, 209, '0 run', { a: 'end', c: 'badt' }), KP({ on: 3, off: '7@three', wait: '@no' })) + part(text(RX + RW - 28, 209, '3 run', { a: 'end', s: 'font-weight:650;fill:#4C7A57' }), KP({ on: 7, wait: '@three' }));
    s += part('<path d="M' + (RX + 20) + ',232 H' + (RX + RW - 20) + '" stroke="#C9D3E6" stroke-width="1.8"/>' + ['Pod', 'Node', 'State'].map(function (q, i) { return (i < 2 ? k.known(q.toLowerCase(), TX[i] + 13, 256, 26) : '') + text(TX[i] + (i < 2 ? 34 : 0), 264, q, { c: 'k' }); }).join(''), KP({ on: 4, wait: '@adds' }));
    PODS.forEach(function (q, i) { var yy = TY + 26 + i * H, w5 = L(5, '@writes', 0) + i * 220, w6 = L(6, '@start', 0) + i * 160, w7 = L(7, '@report', 0) + i * 160;
      s += part('<rect class="hl" x="' + (RX + 14) + '" y="' + (yy - 22) + '" width="' + (RW - 28) + '" height="44" rx="8"/>' + text(TX[0], yy + 8, 'web-' + q[0], B), KP({ on: 4, now: ['4@pods'], wait: L(4, '@adds', 0) + i * 220 }));
      s += part(text(TX[1], yy + 8, 'no node', { c: 'badt' }), KP({ on: 4, off: '5@writes' + (i ? '+' + i * 220 : ''), wait: '@no' })) + part(text(TX[1], yy + 8, 'devops-' + q[1]), KP({ on: 5, now: [], wait: w5 + 260 }));
      s += part(text(TX[2], yy + 8, 'Pending'), KP({ on: 4, off: '6@start' + (i ? '+' + i * 160 : ''), wait: '@no' })) + part(text(TX[2], yy + 8, 'Creating'), KP({ on: 6, off: '7@report' + (i ? '+' + i * 160 : ''), wait: w6 + 260 })) + part(text(TX[2] + 30, yy + 8, 'Running', { s: 'font-weight:650;fill:#4C7A57' }) + k.tick(TX[2] + 12, yy), KP({ on: 7, wait: w7 + 260 })); });
    // the three who work, each one with an arrow to the table
    [['Controller', 'Adds 3 Pods', 4, '@controller', '@adds', X], ['Scheduler', 'Gives each Pod a node', 5, '@scheduler', '@picks', X + 366], ['Kubelets', 'Start the containers', 6, '@kubelets', '@start', X + 732]].forEach(function (q, i) { var w = 356, tip = [RX + 70, RX + 262, RX + 470][i], from = q[5] + w / 2;
      s += k.duoI(['controller', 'scheduler', 'kubelet'][i], q[5], AY + 26, w, q[0], q[1], { on: 0, now: [q[2] + q[3]].concat(i === 2 ? ['7@they'] : []) }, {}, { on: q[2], wait: q[4] }) + part(text(q[5] + 94, AY + 99, i === 2 ? 'Wait' : 'Waits', { c: 'k' }), KP({ on: 0, off: q[2] + q[4] }));
      s += t.ar('M' + from + ',' + (AY + 18) + ' C' + from + ',' + (AY - 18) + ' ' + tip + ',' + (AY - 6) + ' ' + tip + ',' + (AY - 44), [tip, AY - 56], { on: q[2], now: [q[2] + q[4]].concat(i === 2 ? ['7@report'] : []), wait: q[4] }, NAVY, { a: -90 }); });
    // what moves: the plan to the API server, then what each of the three writes there
    s += k.dot('v13a', 0, 'document') + [0, 1, 2].map(function (q) { return k.dot('v13b' + q, ['#2F8487', '#7A5FB4', '#4A6FA5'][q]); }).join('') + k.dot('v13c', '#4C8F62');
    var UP = function (i) { var from = [X, X + 366, X + 732][i] + 178, tip = [RX + 70, RX + 262, RX + 470][i]; return 'M' + from + ',' + (AY + 18) + ' C' + from + ',' + (AY - 18) + ' ' + tip + ',' + (AY - 6) + ' ' + tip + ',' + (AY - 52); }, go = {};
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { ['a', 'b0', 'b1', 'b2', 'c'].forEach(function (q) { k.see('v13' + q, 0); }); if (!mv) return;
      if (n === 1) k.along('v13a', 'M540,200 H604', mv, L(1, '@asks', 0) + 300, 800);
      if (n === 4) k.along('v13b0', UP(0), mv, L(4, '@adds', 0) - 200, 900);
      if (n === 5) k.along('v13b1', UP(1), mv, L(5, '@picks', 0), 900);
      if (n === 6) k.along('v13b2', UP(2), mv, L(6, '@see', 0), 900);
      if (n === 7) k.along('v13c', UP(2), mv, L(7, '@report', 0) - 200, 900); }; });
    return { s: s, dy: 0, go: go };
  };

  // step 17: the real run on the laptop
  S[17] = function () {
    k.dir = 'bookshop';
    var s = '', X = 96, W = 716, y = function (i) { return 188 + i * 34; }, RX = 850, RW = 334, i, line = function (i, q, o, bad) { return t.cmd(X + 12, y(i), W - 24, q, Object.assign({ now: [] }, o), bad); }, P = PODS.map(function (q) { return 'web-6f9bd45d68-' + q[0]; });
    s += t.term(X, 112, W, 486, 'Sam’s laptop', { on: 0, now: ['1@laptop'] });
    s += line(0, '$ kind create cluster --name devops', { on: 0, now: ['2@kind'] }) + line(1, 'Creating cluster "devops" ...', { on: 2, wait: '@makes' }) + t.typ('tyl', X + 12, y(2), W - 24, '$ kind load docker-image bookshop:1.1 \\', { on: 5, now: ['5@load'], wait: 0 }, L(5, '@command', 0) - 40, 42) + t.typ('tyn', X + 12, y(3), W - 24, '    --name devops', { on: 5, now: ['5@load'], wait: L(5, '@command', 0) + 1500 }, L(5, '@command', 0) + 1540, 42);
    s += line(4, '$ kubectl create deployment web \\', { on: 6, now: ['6@kubectl'], wait: '@kubectl' }) + line(5, '    --image=bookshop:1.1 --replicas=3', { on: 6, now: ['6@three'], wait: '@plan' }) + line(6, 'deployment.apps/web created', { on: 7, now: ['7@created'], wait: '@created' });
    s += line(7, '$ kubectl get pods', { on: 7, off: 8, now: ['7@looks'], wait: '@looks' }) + line(7, '$ kubectl get pods', { on: 8, now: ['8@looks'], wait: '@looks' }) + line(8, 'NAME                   READY   STATUS', { on: 7, wait: '@looks+200' });
    P.forEach(function (q, i) { s += line(9 + i, RED(q + '   0/1     ContainerCreating'), { on: 7, off: '8@looks', now: ['7@ready'], wait: L(7, '@looks', 0) + 300 + i * 120 }, 1) + line(9 + i, q + '   1/1     Running', { on: 8, now: ['8@ready'], wait: L(8, '@looks', 0) + 500 + i * 120 }); });
    // the three containers that play servers
    s += t.who('Sam', RX + RW / 2, 330, 1.7, { on: 0, off: '2@makes', now: ['1@sam'] });
    s += part('<rect class="hl" x="' + (RX - 7) + '" y="105" width="' + (RW + 14) + '" height="372" rx="22"/><rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="358" rx="16"/>' + k.whale(RX + 42, 146, 40) + text(RX + 74, 157, 'Docker', B), KP({ on: 2, now: ['2@docker'], wait: '@makes' }));
    [['Control plane', '2@control', 'control-plane'], ['Node 1', '2@two', 'node'], ['Node 2', '2@two', 'node']].forEach(function (q, i) { var yy = 180 + i * 96; s += part('<rect class="hl" x="' + (RX + 15) + '" y="' + (yy - 5) + '" width="' + (RW - 30) + '" height="92" rx="14"/>' + k.crate(RX + 20, yy, RW - 40, 82, '', {}) + '<rect class="own" x="' + (RX + 34) + '" y="' + (yy + 18) + '" width="192" height="46" rx="9" fill="#fff"/>' + k.known(q[2], RX + 58, yy + 41, 32) + text(RX + 82, yy + 49, q[0], { s: 'font-size:22px;font-weight:600' }), KP({ on: 2, now: [q[1], '3@container', '4@nodes'], wait: i ? L(2, '@two', 0) + (i - 1) * 260 : '@cluster' })); });
    s += part(text(RX + RW / 2, 510, 'Each one is a container', { a: 'middle' }), KP({ on: 3, wait: '@container' })) + t.tag('It plays a server', RX + RW / 2, 552, { on: 3, off: 4, now: ['3@plays'], wait: '@plays' });
    s += k.duo(RX, 526, RW, 'Created, not ready', 'The plan comes first', { on: 7, off: 8, now: ['7@ready'], wait: '@copy' }, '#C07F6E') + k.duo(RX, 526, RW, 'Three are ready', 'After one second', { on: 8, now: ['8@ready'], wait: '@three' }, '#7FA487');
    // the image of Sam: first only in Docker, then a copy in each node
    var IX = RX + RW - 62, IY = function (q) { return 221 + q * 96; };
    s += part(k.halo(IX, 146, 24, 24) + k.known('image', IX, 146, 40) + text(IX - 30, 153, 'Image', { a: 'end', s: 'font-size:20px' }), KP({ on: 4, now: ['4@image', '5@copies'], wait: '@image' }));
    [0, 1, 2].forEach(function (q) { s += part('<rect class="own" x="' + (IX - 22) + '" y="' + (IY(q) - 22) + '" width="44" height="44" rx="11" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="2.200" stroke-dasharray="6 5"/>', KP({ on: 4, off: '5@copies+' + (1600 + (2 - q) * 200), now: [], wait: '@nodes' })) + part(k.known('image', IX, IY(q), 42), KP({ on: 5, now: [], wait: L(5, '@copies', 0) + 1600 + (2 - q) * 200 })); });
    s += [0, 1, 2].map(function (q) { return k.dot('kdl' + q, 0, 'image'); }).join('');
    s += k.duo(RX, 526, RW, 'No image yet', 'It is outside the nodes', { on: 4, off: 5, now: ['4@not'], wait: '@not' }, '#C07F6E') + k.duo(RX, 526, RW, 'No registry needed', 'Each node has the image', { on: 5, off: 6, now: ['5@registry'], wait: '@needs' }, '#7FA487');
    s += t.tag('It costs nothing', RX + RW / 2, 552, { on: 1, off: 2, now: ['1@costs'], wait: '@costs' });
    var go = {}; [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach(function (n) { go[n] = function (mv) { [0, 1, 2].forEach(function (q) { k.see('kdl' + q, 0); if (mv && n === 5) k.along('kdl' + q, 'M' + IX + ',146 V' + IY(q), mv, L(5, '@copies', 0) + 960 + (2 - q) * 200, 800); }); }; });
    return k.typed({ s: s, dy: 0, go: go }, 8);
  };

  // step 18: one Pod is deleted. At the right plan and ready
  S[18] = function () {
    k.dir = 'bookshop';
    var s = '', X = 96, W = 716, y = function (i) { return 188 + i * 34; }, RX = 850, RW = 334, line = function (i, q, o, bad) { return t.cmd(X + 12, y(i), W - 24, q, Object.assign({ now: [] }, o), bad); }, N = 'web-6f9bd45d68-';
    s += t.term(X, 112, W, 414, 'Sam’s laptop', { on: 0, now: [] });
    s += line(0, '$ kubectl get pods', { on: 0 }) + PODS.map(function (q, i) { return line(1 + i, N + q[0] + '   1/1   Running', { on: 0, now: i ? [] : ['1@one'] }); }).join('');
    s += t.typ('tyd', X + 12, y(4), W - 24, '$ kubectl delete pod ' + N + '9mpr6', { on: 1, now: ['1@deletes'], wait: '@tests' }, L(1, '@promise', 0) - 100, 45) + line(5, 'pod "' + N + '9mpr6" deleted', { on: 1, now: ['2@only'], wait: '@hand' });
    s += line(6, '$ kubectl get pods', { on: 3, wait: '@three' }) + [['b9&#8204;x&#8204;9f', 1], ['pkdvv', 0], ['tpjdm', 0]].map(function (q, i) { return line(7 + i, N + q[0] + '   1/1   Running', { on: 3, now: q[1] ? ['4@name', '4@new'] : [], wait: L(3, '@three', 0) + 200 + i * 120 }); }).join('');
    var row = function (yy, a, n, o, c) { return part('<rect class="hl" x="' + (RX - 6) + '" y="' + (yy - 6) + '" width="' + (RW + 12) + '" height="92" rx="14"/><rect class="sheet" x="' + RX + '" y="' + yy + '" width="' + RW + '" height="80" rx="12"/>' + text(RX + 24, yy + 49, a, B) + '<text x="' + (RX + RW - 70) + '" y="' + (yy + 55) + '" text-anchor="end" style="font-size:42px;font-weight:700;fill:' + (c || '#1F2A44') + '">' + n + '</text>', KP(o)); };
    s += row(112, 'Plan', 3, { on: 0, now: ['2@plan'] }) + row(208, 'Ready', 3, { on: 0, off: '2@two', now: [] }) + row(208, 'Ready', 2, { on: 2, off: '3@three', now: ['2@two', '3@difference'], wait: '@two' }, '#A03E28') + row(208, 'Ready', 3, { on: 3, now: ['3@three'], wait: '@three' }, '#4C7A57') + t.no(RX + RW - 32, 248, { on: 2, off: '3@three', wait: '@two' }) + t.ok(RX + RW - 32, 248, { on: 3, wait: '@three' });
    s += k.duoI('controller', RX, 316, RW, 'Controller', 'It sees 3 and 2', { on: 3, now: ['3@controller'], wait: '@controller' }, {}, { on: 3, wait: '@difference' }) + t.txt(RX + RW, 446, 'After 0.8 seconds', { on: 3, wait: '@second' }, { a: 'end' });
    s += k.duoI('pod', RX, 466, RW, 'A new Pod', 'Not the old one', { on: 4, now: ['4@made'], wait: '@did' });
    s += k.duo(X, 544, 340, 'Delete a Pod?', 'The loop brings a new one', { on: 5, now: ['5@replaces'], wait: 0 }, '#8DA3C4') + k.duo(X + 366, 544, 350, 'Want two copies?', 'Change the plan: replicas 2', { on: 5, now: ['5@change'], wait: '@two' }, '#7FA487', {}, { on: 5, wait: '@change' });
    return k.typed({ s: s, dy: 0 }, 5);
  };

  // step 19: one of the two servers stops. Below, the line of time with the measured moments
  S[19] = function () {
    var s = '', v = k.studio, T = k.trays('n12', { y: 226, names: ['devops-worker', 'devops-worker2'], stopped: 'devops-worker: stopped' }), BL = [['a', 'Bookshop'], ['b', 'Bookshop'], ['c', 'Bookshop'], ['ax', 'Bookshop', 'dead'], ['bx', 'Bookshop', 'dead'], ['ck', 'Bookshop', 'new'], ['d', 'New', 'new'], ['e', 'New', 'new']], AT = { a: [0, 0], b: [0, 1], c: [1, 0], ax: [0, 0], bx: [0, 1], ck: [1, 0], d: [1, 1], e: [1, 2] };
    var X0 = 130, X1 = 1150, TY = 452, PX = function (sec) { return X0 + (X1 - X0) * sec / 372; };
    s += T.scene(BL);
    // the customers between the two servers. Each dot is one request: blue on a good day, red when it goes to a dead copy, green when the third copy answers
    s += part(k.known('phone', 640, 206, 54) + text(640, 256, 'Customers', { a: 'middle', s: 'font-size:20px;font-weight:600' }), KP({ on: 0 })) + [0, 1, 2].map(function (q) { return k.dot('v16a' + q); }).join('') + [0, 1, 2, 3, 4, 5].map(function (q) { return k.dot('v16b' + q, q === 1 || q === 4 ? '#3F8F5F' : '#C15E4A'); }).join('') + [0, 1, 2, 3].map(function (q) { return k.dot('v16c' + q, '#3F8F5F'); }).join('');
    // the line of time: red as long as requests fail
    s += part('<path d="M' + X0 + ',' + TY + ' H' + X1 + '" stroke="#C9D3E6" stroke-width="10" stroke-linecap="round"/>' , KP({ on: 0 })) + part(text(X0 - 8, TY - 34, 'Time after the stop', { c: 'k' }), KP({ on: 0, off: '4@waits' }));
    s += part('<path d="M' + X0 + ',' + TY + ' H' + PX(53) + '" stroke="#C15E4A" stroke-width="10" stroke-linecap="round"/>', KP({ on: 2, now: [], wait: '@requests' })) + part('<path d="M' + (PX(53) + 8) + ',' + TY + ' H' + X1 + '" stroke="#6FAF7E" stroke-width="10" stroke-linecap="round"/>', KP({ on: 3, now: [], wait: '@all' }));
    var mark = function (sec, a, b, o, x, w) { var px = PX(sec); return part('<circle cx="' + px + '" cy="' + TY + '" r="11" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/>', KP(Object.assign({}, o, { now: [] }))) + k.duo(x, TY + 36, w, a, b, o, '#8DA3C4'); };
    s += mark(0, '0 s', 'Stop', { on: 1, now: ['1@stops'], wait: '@stops' }, 96, 130) + mark(53, '53 s', 'NotReady', { on: 3, now: ['3@marked'], wait: '@marked' }, 242, 190);
    s += part('<path d="M' + (PX(53) + 26) + ',' + (TY - 24) + ' v-10 H' + (PX(353) - 26) + ' v10" fill="none" stroke="' + NAVY + '" stroke-width="2.200" stroke-linejoin="round"/>', KP({ on: 4, now: [], wait: '@waits' })) + t.tag('Kubernetes waits 5 minutes', (PX(53) + PX(353)) / 2, TY - 61, { on: 4, now: ['4@waits'], wait: '@waits' });
    s += k.duo(450, TY + 36, 440, 'Perhaps it comes back', 'A silent server is not always dead', { on: 4, now: ['4@silent'], wait: '@because' }, '#8DA3C4') + mark(353, '5 min 53 s', 'Three copies ready', { on: 5, now: ['5@three'], wait: '@three' }, 906, 278);
    s += part(label(0, TY - 90, 'Most requests get no answer', null, { left: 96 }), { on: 2, off: 3, now: ['2@most'], wait: '@most' }) + part(label(T.X[1], TY - 90, 'All requests go to the third copy'), { on: 3, off: 4, now: ['3@all'], wait: '@all' });
    s += t.tag('Closed for less than 1 minute, not 40', 640, 618, { on: 6, now: ['6@less'], wait: '@lost' });
    var pose = function (q) { return T.at(AT[q][0], AT[q][1]); }, rest = function (n) { T.glass(n >= 1); T.put('a', n < 1 ? pose('a') : null); T.put('b', n < 1 ? pose('b') : null); T.put('c', n < 3 ? pose('c') : null); T.put('ax', n >= 1 && n < 5 ? pose('a') : null); T.put('bx', n >= 1 && n < 5 ? pose('b') : null); T.put('ck', n >= 3 ? pose('c') : null); T.put('d', n >= 5 ? pose('d') : null); T.put('e', n >= 5 ? pose('e') : null); }, go = {};
    var swap = function (mv, a, b, at) { k.swap('n12' + a, 'n12' + b, mv, pose(a), at); };
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { rest(n); ['a0', 'a1', 'a2', 'b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'c0', 'c1', 'c2', 'c3'].forEach(function (q) { k.see('v16' + q, 0); }); if (!mv) return; var TO = ['M606,206 H400', 'M606,206 H250', 'M674,206 H756'];
      if (n === 1) [2, 0, 1].forEach(function (q, i) { k.along('v16a' + q, TO[q], mv, 250 + i * 420, 700); });
      if (n === 2) [0, 1, 2, 3, 4, 5].forEach(function (q) { k.along('v16b' + q, TO[[0, 2, 1, 0, 2, 1][q]], mv, L(2, '@most', 0) - 300 + q * 430, 700); });
      if (n === 3) [0, 1, 2, 3].forEach(function (q) { k.along('v16c' + q, TO[2], mv, L(3, '@all', 0) + 300 + q * 430, 700); });
      if (n === 1) { var a = L(1, '@stops', 0); v.glow('n12g0r', mv, L(1, '@two', 0), 1000); T.off(a); swap(mv, 'a', 'ax', a + 200); swap(mv, 'b', 'bx', a + 320); }
      if (n === 3) swap(mv, 'c', 'ck', L(3, '@third', 0));
      if (n === 5) { var u = L(5, '@three', 0); ['ax', 'bx'].forEach(function (q) { var p = pose(q); v.move('n12' + q, mv, [[0, p], [u, p], [u + 100, off(p)]]); }); v.move('n12d', mv, v.drop(pose('d'), u + 100, 600, 18)); v.move('n12e', mv, v.drop(pose('e'), u + 300, 600, 18)); } }; });
    return { s: s, dy: 0, go: go };
  };

  // step 20: three questions, and what to use
  S[20] = function () {
    var s = '', X = 146, W = 470, RX = 748, RW = 436, Y = [122, 288, 454], P = [
      ['One small app?', 'It can be closed for an hour', 'One server, with Docker', 'And its restart rule', 2, '@small', '@closed', 3, '@server', '@rule', '#7FA487'],
      ['Copies on more servers?', 'Nobody can look after a cluster', 'A container service of a cloud', 'It hides the servers from you', 4, '@copies', '@nobody', 5, '@container', '@hides', '#7FA487'],
      ['Many apps, many servers?', 'And a team for them', 'Kubernetes', 'A cloud runs the control plane', 6, '@many', '@team', 7, '@kubernetes', '@cloud', NAVY]];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[7], now: [r[7]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@ask', 0) + i * 160 }) + k.duo(X, y, W, r[0], r[1], { on: 1, now: [r[4]], wait: L(1, '@three', 0) + i * 240 }, '#8DA3C4');
      s += t.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, i === 2 ? NAVY : GREEN) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: t.bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duoI(['whale', 'cloud', 'cluster'][i], RX, y, RW, r[2], r[3], g, {}, { on: r[7], wait: r[9] }); });
    s += k.duo(RX, Y[0], RW, 'A cluster is work', 'Learn it, and update it', { on: 0, off: 3, now: ['1@work'] }, '#C07F6E', {}, { on: 1, off: 3, wait: '@learn' });
    var small = function (y, list, o) { return part(k.note(RX + 24, y, list), KP(o)); };
    s += small(414, 'Such as Cloud Run or Azure Container Apps', { on: 5, wait: '@service' }) + small(580, 'Such as Amazon EKS, Azure AKS, Google GKE', { on: 7, wait: '@cloud' });
    return { s: s, dy: 6 };
  };

  S[21] = function () {
    return { s: k.dos([
      ['Keep the plan in a file in Git', 'You see who changed it, and when', 2, '@keep', '@see'],
      ['Run two copies on different nodes', 'A replacement needs minutes', 3, '@run', '@replacement'],
      ['Look at the nodes too', 'A Pod on a dead node shows Running', 4, '@look', '@pod']], [
      ['Repair a Pod by hand', 'Its replacement has no repair', 5, '@repair', '@replacement'],
      ['Delete a Pod to remove an app', 'Delete the plan. The loop makes Pods', 6, '@delete', '@loop'],
      ['Start with a large cluster', 'Start with one app on a laptop', 7, '@start', '@start#2']]) + k.duo(652, 120, 532, 'From the first cluster on', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }, null, {}, { on: 1, off: 2, wait: '@first' }), dy: 0 };
  };

  // step 22: the night again, and the turn of the viewer
  S[22] = function () {
    var s = '', v = k.studio, T = k.trays('n15', { y: 376, names: ['web-1', 'web-2'], stopped: 'web-1 is dead' }), BL = [['a', 'Bookshop'], ['b', 'Bookshop'], ['c', 'Bookshop'], ['ax', 'Bookshop', 'dead'], ['bx', 'Bookshop', 'dead'], ['ck', 'Bookshop', 'new'], ['d', 'New', 'new'], ['e', 'New', 'new']], AT = { a: [0, 0], b: [0, 1], c: [1, 0], d: [1, 1], e: [1, 2] };
    s += part('<rect class="hl" x="89" y="105" width="284" height="106" rx="16"/><rect class="sheet" x="96" y="112" width="270" height="92" rx="12"/>' + text(120, 146, 'Plan') + text(120, 184, 'Ready', B) + '<text x="340" y="147" text-anchor="end" style="font-size:26px;font-weight:700;fill:#1F2A44">3</text>', KP({ on: 0, now: ['5@true'] })) + cnt2(3, { on: 0, off: '2@dies' }, '#1F2A44') + cnt2(1, { on: 2, off: '4@starts', wait: '@dies' }, '#A03E28') + cnt2(3, { on: 4, wait: '@starts' }, '#4C7A57');
    function cnt2(n, o, c) { return part('<text x="340" y="186" text-anchor="end" style="font-size:30px;font-weight:700;fill:' + c + '">' + n + '</text>', KP(o)); }
    [['Controller', 'Sees 3 and 1', 392, 250, 3, '@controller'], ['Scheduler', 'Picks web-2', 656, 250, 3, '@scheduler'], ['Kubelet', 'Starts 2 Pods', 920, 264, 4, '@kubelet']].forEach(function (q, i) { s += k.duoI(['controller', 'scheduler', 'kubelet'][i], q[2], 111, q[3], q[0], q[1], { on: q[4], now: [q[4] + q[5]], wait: q[5] }); });
    s += T.scene(BL);
    s += part(label(T.X[1], T.Y - 139, 'The shop is open'), { on: 2, off: 5, now: ['2@keeps'], wait: '@keeps' }) + part(label(T.X[1], T.Y - 139, 'The plan is true again'), { on: 5, now: ['5@it'], wait: '@it' }) + t.tag('Sam sleeps', 640, T.Y - 139, { on: 4, now: ['4@sleeps'], wait: '@sleeps' });
    s += part('<rect x="96" y="496" width="1088" height="132" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 538, 'Your turn', B), KP({ on: 6, wait: 0 })) + k.num(286, 530, 1, { on: 6, wait: '@take' }) + t.txt(314, 538, 'Write the plan of one app: what must run, and how many copies', { on: 6, now: [], wait: '@write' }) + k.num(286, 590, 2, { on: 7, wait: '@make' }) + t.txt(314, 598, 'Make a cluster with kind, delete one Pod, and watch the loop', { on: 7, wait: '@kind' });
    var pose = function (q) { return T.at(AT[q][0], AT[q][1]); }, rest = function (n) { T.glass(n >= 2); T.put('a', n < 2 ? pose('a') : null); T.put('b', n < 2 ? pose('b') : null); T.put('c', n < 2 ? pose('c') : null); T.put('ax', n >= 2 && n < 4 ? pose('a') : null); T.put('bx', n >= 2 && n < 4 ? pose('b') : null); T.put('ck', n >= 2 ? pose('c') : null); T.put('d', n >= 4 ? pose('d') : null); T.put('e', n >= 4 ? pose('e') : null); }, go = {};
    var swap = function (mv, a, b, at) { k.swap('n15' + a, 'n15' + b, mv, pose(a), at); };
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { rest(n); if (!mv) return;
      if (n === 2) { var a = L(2, '@dies', 0); T.off(a - 60); swap(mv, 'a', 'ax', a); swap(mv, 'b', 'bx', a + 120); swap(mv, 'c', 'ck', L(2, '@keeps', 0)); }
      if (n === 4) { var u = L(4, '@starts', 0); ['ax', 'bx'].forEach(function (q, i) { var p = pose(['a', 'b'][i]); v.move('n15' + q, mv, [[0, p], [u, p], [u + 100, off(p)]]); }); v.move('n15d', mv, v.drop(pose('d'), u + 100, 600, 18)); v.move('n15e', mv, v.drop(pose('e'), u + 320, 600, 18)); } }; });
    return { s: s, dy: 0, go: go };
  };
})();
