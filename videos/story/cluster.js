/* The picture of the cluster for all Kubernetes films, first made for d39. It has the look of d38 (parts-world.js): the same node, Pod, API server and kubelet. Copy this file into the parts of a film, or load it as a shared file.
   It needs known.js, lib.js and camera.js. Nothing in it knows the story: names, labels and states come from the scene.

   ONE POD
     k.pod(id, x, y, { name, label, states, start, app, pause, restarts, z })      gives svg; put it into part(...). It is 186 wide and 156 high (z = its size, 1). label: 'app: reader' = the small sign below, labelC: its colour.
         states: the states that this Pod can have, for example ['starts', 'runs', 'error', 'waits']; start: the first one
           'starts'  the container is made        'runs'   it runs and is ready (green tick)       'busy'  it runs, but it is not ready (an open ring)
           'error'   it stopped, red              'waits'  the kubelet waits before the next start (pause: '20 s' = the words in it)
           'done'    a job that ended well        'pending' no node or no container yet            'gone'  only its empty place
         restarts: [0, 1, 2 ...] = the numbers of its counter of restarts, at the right of the label (one or two digits; a long label such as 'app: payments' has no room for it). app: the sign on the container ('bookshop')
     k.podTo(id, mv, start, [[ms, 'state'], ...])       in EACH go: the state before this sentence, and its changes in it. With mv false the last one stands there
     k.podCount(id, mv, start, [[ms, 3], ...])          the same for the counter of restarts
     k.podPut(id, mv, on, at)                           the full Pod comes (from above) or is there

     k.podOpen(x, y, w, h, name, { state, label, inner })      one Pod, large and open, for the things in it: draw the containers over it. state: 0 = blue, 'error', 'new' (green), 'gone' (only its place). The head is 52 high

   THE CLUSTER
     k.cluster(id, { x, y, w, h, nodes: ['node-1', 'node-2'], row, cp, ku, pods: [[node, place, 'pod id', { ...k.pod }]], title })      gives svg with a camera around it. Normal place: 84, 112, 1112 x 520, as in d38.
         A terminal above it: { y: 330, h: 302, row: 1 }. row: 1 = the nodes stand side by side. cp: 'all' (four programs), 'api' (only the API server), 0 (no control plane). ku: 1 = each node has its kubelet, 0 = a pale free place, -1 = nothing
     k.CL[id]        after k.cluster: node[n] = [x, y, w, h]; place(n, i) = the box of a Pod; ku(n), api = middle points; cp = the box of the control plane
     k.cam(id, mv, [[ms, view], ...])      the camera (camera.js). Ready views: k.into(id, n, i, [screen box]) = into one Pod, k.near(id, n) = to one node, null = all of it

   THE PAUSES
     k.pauses(id, x, y, w, [['at once', 0], ['10 s', 10], ...], max, o)     a line of time with the runs of an app (short blue bars) and its pauses, which grow. k.pausesTo(id, mv, shown before, [[ms, number of pauses that stand], ...])
   LABELS
     k.label2(x, y, 'app: reader', colour)      the small sign of a label, 30 high; it gives { s, w } */
(function () {
  var k = KIT, t = k.work, part = k.part, KP = t.KP, POD = '#326CE5', BADC = '#B4553F', OKC = '#3F8F5F', INK = '#1F2A44', E = 'cubic-bezier(.45,0,.2,1)';
  var tx = function (x, y, s, z, c, w, a) { return '<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + z + 'px;font-weight:' + (w || 600) + ';fill:' + (c || INK) + '">' + s + '</text>'; };
  k.PW = 186; k.PH = 156; k.CL = {};
  k.LC = { reader: '#A4653F', shop: '#2F8487', payments: '#7A5FB4' };
  // the small sign of a label: a tag with a hole
  k.label2 = function (x, y, s, c) { var w = k.tw2(s, 20, 600) + 28; c = c || k.LC[s.split(': ')[1]] || '#2F6FD8';
    return { w: w, s: '<g class="own"><path d="M' + (x + 10) + ',' + y + ' H' + (x + w - 7) + ' a7,7 0 0 1 7,7 V' + (y + 23) + ' a7,7 0 0 1 -7,7 H' + (x + 10) + ' L' + x + ',' + (y + 20) + ' V' + (y + 10) + ' Z" fill="#fff" stroke="' + c + '" stroke-width="2" stroke-linejoin="round"/><circle cx="' + (x + 12) + '" cy="' + (y + 15) + '" r="3.600" fill="' + c + '"/>' + tx(x + 20, y + 22, s, 20, INK) + '</g>' }; };

  // ---- one Pod
  var LOOK = { starts: ['#EEF4FF', POD, 'Starts'], runs: ['#EEF4FF', POD, 'Runs'], busy: ['#EEF4FF', POD, 'Runs'], error: ['#F7E7E2', BADC, 'Error'], waits: ['#FBF3EE', BADC, 'Waits'], done: ['#EEF4EF', OKC, 'Done'], pending: ['#F6F8FC', '#8DA3C4', 'Pending'], gone: ['none', '#A9B9D6', ''] };
  var badge = function (q, x, y) {
    if (q === 'runs' || q === 'done') return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + OKC + '"/><path d="M' + (x - 5) + ',' + (y + .4) + ' l3.700,3.800 l6.500,-7.600" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>';
    if (q === 'error') return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + BADC + '"/><path d="M' + (x - 4) + ',' + (y - 4) + ' l8,8 m0,-8 l-8,8" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>';
    return '<circle cx="' + x + '" cy="' + y + '" r="9.500" fill="#fff" stroke="' + (q === 'waits' ? BADC : '#8DA3C4') + '" stroke-width="2.400" stroke-dasharray="4.500 3.500"/>';
  };
  k.pod = function (id, x, y, o) {
    o = o || {}; var z = o.z || 1, S = o.states || ['runs'], first = o.start || S[0], W = k.PW, H = k.PH, foot = o.label || o.restarts;
    var one = function (q) {
      var L = LOOK[q], hollow = q === 'waits' || q === 'pending', word = q === 'waits' && o.pause || L[2], ww = k.tw2(word, 20, 600), sw = o.app === 0 ? 0 : 34, pw = Math.min(140, ww + sw + 18), px = (W - pw) / 2, s;
      if (q === 'gone') return '<rect x="1.200" y="1.200" width="' + (W - 2.4) + '" height="' + (H - 2.4) + '" rx="14" fill="#fff" fill-opacity=".5" stroke="' + L[1] + '" stroke-width="2" stroke-dasharray="7 7"/>';
      s = '<rect x="1.100" y="1.100" width="' + (W - 2.2) + '" height="' + (H - 2.2) + '" rx="14" fill="' + L[0] + '" stroke="' + L[1] + '" stroke-width="2.200"/>' + badge(q, W - 20, 21);
      s += hollow ? '<rect x="13" y="43" width="' + (W - 26) + '" height="66" rx="9" fill="#fff" stroke="' + L[1] + '" stroke-width="2" stroke-dasharray="7 6"/>' : k.crate(12, 42, W - 24, 68, '', { state: q === 'error' ? 'dead' : 0, c: q === 'starts' ? '#93AECB' : q === 'done' ? '#7E9AA8' : undefined });
      s += '<rect x="' + px + '" y="53" width="' + pw + '" height="46" rx="8" fill="#fff"/>' + (sw ? (q === 'waits' ? '<circle cx="' + (px + 24) + '" cy="76" r="14" fill="' + BADC + '"/><path d="M' + (px + 20) + ',70 v12 M' + (px + 28) + ',70 v12" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/>' : k.known(o.app || 'bookshop', px + 24, 76, 30, q === 'error' ? { state: 'dead' } : q === 'pending' ? { state: 'off' } : 0)) : '');
      return s + tx(px + sw + 10, 83, word, 20, q === 'error' || q === 'waits' ? '#8E3A26' : INK);
    };
    var s = '<g id="' + id + '"><g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><g class="own">' + S.map(function (q) { return '<g id="' + id + '-' + q + '" opacity="' + (q === first ? 1 : 0) + '">' + one(q) + '</g>'; }).join('');
    s += '<g id="' + id + '-head">' + k.known('pod', 23, 21, 28) + tx(43, 28, o.name || 'reader', o.fs || 20) + '</g>';
    if (o.label) s += '<g id="' + id + '-tag">' + k.label2(o.restarts ? 8 : 12, 117, o.label, o.labelC).s + '</g>';
    if (o.restarts) s += '<g id="' + id + '-cnt"><path d="M' + (W - 28.5) + ',128 a7,7 0 1 0 1.200,5.500" fill="none" stroke="#6B7A94" stroke-width="2.600" stroke-linecap="round"/><path d="M' + (W - 27.5) + ',121 v7.500 h-7.500" fill="none" stroke="#6B7A94" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>' + o.restarts.map(function (n) { return '<g id="' + id + '-r' + n + '" opacity="' + (n === o.restarts[0] ? 1 : 0) + '">' + tx(W - 7, 139.500, n, 21, n ? '#8E3A26' : INK, 700, 'end') + '</g>'; }).join('') + '</g>';
    PODS[id] = { S: S, R: o.restarts || [] }; return s + '</g></g></g>';
  };
  var PODS = {};
  // one of several drawings stands there; it changes at once, so nothing shines through
  var turn = function (ids, all, mv, start, keys) { var end = keys && keys.length ? keys[keys.length - 1][1] : start; all.forEach(function (q) { var id = ids + q; if (!mv || !keys || !keys.length) { k.see(id, q === end); return; }
      var K = [[0, [0, 0], q === start ? 1 : 0, 'steps(1,end)']]; keys.forEach(function (w) { K.push([w[0], [0, 0], w[1] === q ? 1 : 0, 'steps(1,end)']); }); K.push([keys[keys.length - 1][0] + 20, [0, 0], q === end ? 1 : 0]); k.fly(id, mv, K); }); };
  k.podTo = function (id, mv, start, keys) { turn(id + '-', PODS[id].S, mv, start, keys); };
  k.podCount = function (id, mv, start, keys) { turn(id + '-r', PODS[id].R, mv, start, keys); };
  k.podPut = function (id, mv, on, at) { if (!mv || at === undefined) { k.see(id, on); return; } k.fly(id, mv, on ? [[0, [0, -26], 0], [at, [0, -26], 0], [at + 140, [0, -22], 1, E], [at + 620, [0, 0], 1]] : [[0, [0, 0], 1], [at, [0, 0], 1], [at + 240, [0, 0], 0]]); };

  k.podOpen = function (x, y, w, h, name, o) { o = o || {}; var c = { error: ['#F7E7E2', BADC], 'new': ['#E6F4EA', OKC], gone: ['#FFFFFF', '#A9B9D6'], '': ['#EEF4FF', POD] }[o.state || ''], gone = o.state === 'gone';
    return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="' + c[0] + '"' + (gone ? ' fill-opacity=".6" stroke-dasharray="9 8"' : '') + ' stroke="' + c[1] + '" stroke-width="2.400"/>' + (gone ? '' : k.known('pod', x + 32, y + 28, 34, o.state === 'new' ? { state: 'new' } : o.state === 'error' ? { state: 'dead' } : 0) + tx(x + 58, y + 36, name, 24, INK, 650)) + (o.label && !gone ? (function () { var q = k.label2(0, 0, o.label, o.labelC); return '<g transform="translate(' + (x + w - q.w - 16) + ' ' + (y + 13) + ')">' + q.s + '</g>'; })() : '') + '</g>' + (o.inner || ''); };

  // ---- the cluster
  k.cluster = function (id, o) {
    o = o || {}; var X = o.x || 84, Y = o.y || 112, W = o.w || 1112, H = o.h || 520, names = o.nodes || ['node-1', 'node-2'], N = names.length, cw = o.cp === 'all' ? 280 : o.cp ? 150 : 0, C = k.CL[id] = {}, s, nx = X + 20 + (cw ? cw + 20 : 0), nw = X + W - 20 - nx, ny = Y + 46, nh = H - 46 - 18;
    var hole = function (x, y, z) { return '<rect x="' + (x - z / 2) + '" y="' + (y - z / 2) + '" width="' + z + '" height="' + z + '" rx="' + z * .24 + '" fill="#fff" fill-opacity=".7" stroke="#A9B9D6" stroke-width="1.600" stroke-dasharray="6 6"/>'; };
    C.box = [X, Y, W, H]; C.cp = [X + 20, ny, cw, nh]; C.api = o.cp === 'all' ? [X + 20 + 74, ny + 134 * nh / 456] : [X + 20 + cw / 2, ny + nh / 2 - 14];
    C.node = names.map(function (_, n) { var g = 14, a = (o.row ? nw : nh) - g * (N - 1); return o.row ? [nx + n * (a / N + g), ny, a / N, nh] : [nx, ny + n * (a / N + g), nw, a / N]; });
    C.first = o.ku === -1 ? 28 : 152;
    C.ku = function (n) { var r = C.node[n]; return [r[0] + 80, r[1] + 46 + (r[3] - 62) / 2 - 14]; };
    C.place = function (n, i) { var r = C.node[n]; return [r[0] + C.first + i * (k.PW + 14), r[1] + 46 + (r[3] - 62 - k.PH) / 2, k.PW, k.PH]; };
    s = '<defs><clipPath id="' + id + 'clip"><rect x="' + (X - 4) + '" y="' + (Y - 4) + '" width="' + (W + 8) + '" height="' + (H + 8) + '" rx="28"/></clipPath></defs><g clip-path="url(#' + id + 'clip)"><g id="' + id + 'cam"><g class="own"><rect x="' + X + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="24" fill="#EEF4FF" stroke="' + POD + '" stroke-width="2.600"/>' + k.known('cluster', X + 36, Y + 24, 30) + tx(X + 60, Y + 31, o.title || 'Cluster', 21) + '</g>';
    if (cw) { s += '<g class="own" id="' + id + 'cp"><rect x="' + C.cp[0] + '" y="' + C.cp[1] + '" width="' + cw + '" height="' + nh + '" rx="18" fill="#F4F3FB" stroke="#8F8CC4" stroke-width="1.600"/>' + (o.cp === 'all' ? k.known('control-plane', C.cp[0] + 32, ny + 34, 34) + tx(C.cp[0] + 58, ny + 41, 'Control plane', 20) + [['api', 'API server', 0, 0], ['etcd', 'etcd', 1, 0], ['controller', 'Controllers', 0, 1], ['scheduler', 'Scheduler', 1, 1]].map(function (q) { var x = C.cp[0] + 74 + q[2] * 132, y = ny + (134 + q[3] * 172) * nh / 456; return k.known(q[0], x, y, 70) + tx(x, y + 61, q[1], 20, INK, 600, 'middle'); }).join('') : k.known('api', C.api[0], C.api[1], 70) + tx(C.api[0], C.api[1] + 62, 'API server', 20, INK, 600, 'middle')) + '</g>'; }
    names.forEach(function (nm, n) { var r = C.node[n], K = C.ku(n); s += '<g id="' + id + 'n' + n + '"><g transform="translate(' + r[0] + ' ' + r[1] + ')">' + k.rack(r[2], r[3], '', nm) + '</g><g class="own">' + (o.ku === -1 ? '' : o.ku ? '<g id="' + id + 'k' + n + '">' + k.known('kubelet', K[0], K[1], 70) + tx(K[0], K[1] + 62, 'kubelet', 20, INK, 600, 'middle') + '</g>' : hole(K[0], K[1], 70)) + '</g></g>'; });
    (o.pods || []).forEach(function (p) { var q = C.place(p[0], p[1]); s += k.pod(p[2], q[0], q[1], p[3]); });
    return s + '</g></g>';
  };
  k.into = function (id, n, i, box) { return [k.CL[id].place(n, i), box || [110, 134, 558, 470]]; };
  k.near = function (id, n, box) { return [k.CL[id].node[n], box || [96, 118, 1088, 508]]; };

  // ---- the pauses of an app that stops again and again: run, pause, run, pause ... Each pause is as long as its number says, up to max
  var PA = {};
  k.pauses = function (id, x, y, w, list, max, o) {
    var RUN = 26, G = 5, free = w - (list.length + 1) * (RUN + G) - list.length * G, sum = list.reduce(function (a, q) { return a + Math.min(q[1], max) + max * .035; }, 0), cx = x, s = '', run = function (n) { var q = '<g id="' + id + 'u' + n + '" class="own"><rect x="' + cx + '" y="' + (y - 34) + '" width="' + RUN + '" height="68" rx="7" fill="' + k.twoTone('#2C86B8') + '"/></g>'; cx += RUN + G; return q; }; PA[id] = { n: list.length, x: [] };
    s += run(0); list.forEach(function (q, i) { var pw = free * (Math.min(q[1], max) + max * .035) / sum; PA[id].x.push([cx, pw]);
      s += '<g id="' + id + 'p' + i + '" class="own"><rect x="' + cx + '" y="' + (y - 15) + '" width="' + pw + '" height="30" rx="' + Math.min(8, pw / 2) + '" fill="#F3D9CF" stroke="#C98F80" stroke-width="1.600"/></g><g id="' + id + 'w' + i + '" class="own">' + tx(cx + pw / 2, y + (q[2] || 62), q[0], 21, '#8E3A26', 650, 'middle') + '</g>'; cx += pw + G; s += run(i + 1); });
    return part(s, KP(o));
  };
  k.pausesTo = function (id, mv, start, keys) { var P = PA[id], end = keys && keys.length ? keys[keys.length - 1][1] : start, i, one = function (g, n) { var hit = (keys || []).filter(function (q) { return q[1] >= n; })[0]; if (!mv || n <= start || !hit) k.see(g, n <= (mv ? start : end)); else k.fade(g, mv, hit[0], 1, 240); };
    k.see(id + 'u0', 1); for (i = 0; i < P.n; i++) { one(id + 'p' + i, i + 1); one(id + 'w' + i, i + 1); one(id + 'u' + (i + 1), i + 1); } };
})();
