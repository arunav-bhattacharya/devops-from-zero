/* A Service of Kubernetes, the Pods behind it, its list and the calls through it, first made for d41. For each film that shows a call through a Service (d42, d43, d44, d59): copy this file, or load it as a shared file. It needs known.js, lib.js and cluster.js (k.label2).
   Nothing in it knows the story: names, addresses and states come from the scene.
   How it is true: no program and no box stands in the way of a call. So the Service is a SIGN beside or above the way, and the line of the call goes past it to a Pod.

   COLOURS OF THE APPS   k.APP.prices = [colour of the container, sign of known.js]. A film can add one: k.APP.coupons = ['#7C6A3C', 'tag']

   A POD WITH ITS ADDRESS
     k.svPod(id, x, y, 'prices', { w, ip, label, ch, name, state, grey })      gives svg; put it into part(...). w = 224. ch = the height of the container (48; 0 = none). ip: '10.244.3.6' = its address on a plate; label: 'app: prices' = its label below; name: another name in the head. grey: a Pod that does not belong here
     k.svPodH({ ip, label, ch })        its height for these options
     k.svLab(x, y, o)                   [x, y] of its label, for a label that comes at its own word: part(k.label2(...))
     k.svPodTo(id, mv, 'R', [[ms, 'N'], [ms, '.']])      in EACH go: its state before this sentence, and its changes. R ready (green tick), N not ready (sand, a ring), '.' not there. It comes from above and goes down. With mv false the last one stands there
     k.svHole(x, y, w, h, bad)          the dashed place of a Pod that is gone

   THE SERVICE
     k.svSign(x, y, w, 'prices', o, { ip: ['10.96.192.174', o2], sel: ['app: prices', o3], port: ['80', o4], z, last, gone })      finished parts: the sign with the fixed name; below it one row for each thing that you give, in this order: ip, port, sel. Each row has its own options, so it comes at its own word. last: 'ip' = this row stands below the others.
                                        The sign is 84 high, each row 44 more (k.svSignH(rows)). gone: only its empty place, red. o.now lights up the head
   ITS LIST
     k.slice(id, x, y, w, [{ ip: '10.244.3.6', slot: 0 }, ...], o, { slots: 2, title, note })      the sheet EndpointSlice with its rows; two rows can share one slot, one after the other. Height: k.sliceH(slots)
     k.sliceTo(id, mv, 'RR.', [[ms, 'NR.'], ...])        in EACH go: one letter for each row: R ready, N not ready, '.' not in the list
     k.sliceAt(id, i)                   [x, y, w, h] of row i
   A CALL
     k.way([x, y], [x, y], [x, y])      the path of a call: straight from the caller to a middle point, then in a soft curve to the Pod. Draw it with t.ar(k.way(...), tip, o, colour), and let a call go along it: k.dot('id') and k.along('id', path, mv, ms, 900) of lib.js
     k.back(path points)                the same way back, for the answer
     k.bubbleCall(x, y, 'http://prices', o, bad)      the words of a call: a small white plate in the font of the code. (x, y) = its middle
   WHO MAY CALL (NetworkPolicy)
     k.door(x, y, h, gap, o, { open })  a wall in front of the Pods, 20 wide, with a door at the height gap (60 high). open: 1 = no door leaf in it
     k.callers(x, y, w, ['app: bookshop'], o, o2)      the list at the door; o2 = the options of its rows */
(function () {
  var k = KIT, t = k.work, part = k.part, KP = t.KP, INK = '#1F2A44', POD = '#326CE5', OKC = '#3F8F5F', BADC = '#B4553F', SVC = '#2E8B8B', SAND = '#B08A3E', E = 'cubic-bezier(.45,0,.2,1)';
  var tx = k.tx = function (x, y, s, z, a, w, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + z + 'px;font-weight:' + (w || 600) + ';fill:' + (c || INK) + '">' + s + '</text>'; };
  var mo = k.mo = function (x, y, s, z, a, w, c) { return '<text class="mono" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + z + 'px;font-weight:' + (w || 600) + ';fill:' + (c || INK) + '">' + s + '</text>'; };
  k.APP = { prices: ['#2F8487', 'cost'], bookshop: ['#A4653F', 'bookshop'], basket: ['#3F6FA6', 'database'], stranger: ['#8A93A5', 'test'], newsletter: ['#8C5E7E', 'document'], payments: ['#5B5FB8', 'cost'] };
  // one of several drawings with one place stands there; and the life of a thing that comes and goes
  var turn = function (ids, all, mv, start, keys) { var end = keys && keys.length ? keys[keys.length - 1][1] : start; all.forEach(function (q) { var id = ids + q; if (!mv || !keys || !keys.length) { k.see(id, q === end); return; }
      var K = [[0, [0, 0], q === start ? 1 : 0, 'steps(1,end)']]; keys.forEach(function (w) { K.push([w[0], [0, 0], w[1] === q ? 1 : 0, 'steps(1,end)']); }); K.push([keys[keys.length - 1][0] + 20, [0, 0], q === end ? 1 : 0]); k.fly(id, mv, K); }); };
  k.svTurn = turn;
  var life = function (id, mv, start, keys, U, D) {
    keys = keys || []; var last = start, end = keys.length ? keys[keys.length - 1][1] : start, O = [0, 0], on = start !== '.', K = [[0, on ? O : U, on ? 1 : 0]], T = 0, IN = [], first = on ? start : 'R';
    if (!mv || !keys.length) { k.see(id, end !== '.'); turn(id + '-', ['R', 'N'], false, end === 'N' ? 'N' : 'R'); return; }
    keys.forEach(function (w) { var q = w[1], a = Math.max(w[0], T); if (q === last) return; if (last === '.') { K.push([a, U, 0], [a + 120, [U[0] * .8, U[1] * .8], 1, E], [a + 520, O, 1]); T = a + 520; } else if (q === '.') { K.push([a, O, 1, E], [a + 400, D, 0], [a + 401, U, 0]); T = a + 401; }
      if (q !== '.') { if (last === '.' && !IN.length) first = q; IN.push([a, q]); } last = q; });
    if (K.length > 1) k.fly(id, mv, K); else k.see(id, on); turn(id + '-', ['R', 'N'], mv, first, IN);
  };

  // ---- a Pod
  k.svPodH = function (o) { o = o || {}; var ch = o.ch === undefined ? 48 : o.ch; return 40 + (ch ? ch + 8 : 0) + (o.ip ? 40 : 0) + (o.label ? 40 : 0) + 2; };
  k.svLab = function (x, y, o) { return [x + 12, y + k.svPodH(o) - 40]; };
  k.svPod = function (id, x, y, app, o) {
    o = o || {}; var A = k.APP[app] || k.APP.prices, W = o.w || 224, H = k.svPodH(o), ch = o.ch === undefined ? 48 : o.ch, yy = 40, s = '<g id="' + id + '"><rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="' + (H + 12) + '" rx="19"/><g class="own" transform="translate(' + x + ' ' + y + ')">';
    s += '<rect x="1.100" y="1.100" width="' + (W - 2.2) + '" height="' + (H - 2.2) + '" rx="14" fill="' + (o.grey ? '#F3F4F7' : '#EEF4FF') + '" stroke="' + (o.grey ? '#8A93A5' : POD) + '" stroke-width="2.200"/>' + k.known('pod', 23, 21, 28, o.grey ? { c: '#8A93A5' } : 0) + tx(43, 28, o.name || app, 21);
    s += '<g id="' + id + '-R"><circle cx="' + (W - 21) + '" cy="21" r="11" fill="' + OKC + '"/><path d="M' + (W - 26) + ',21.400 l3.700,3.800 l6.500,-7.600" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></g><g id="' + id + '-N" opacity="0"><circle cx="' + (W - 21) + '" cy="21" r="9.500" fill="#fff" stroke="' + SAND + '" stroke-width="2.600" stroke-dasharray="4.500 3.500"/></g>';
    if (ch) { s += k.crate(12, yy, W - 24, ch, '', { c: A[0] }) + '<rect x="' + (W / 2 - 23) + '" y="' + (yy + ch / 2 - Math.min(38, ch - 6) / 2) + '" width="46" height="' + Math.min(38, ch - 6) + '" rx="8" fill="#fff"/>' + k.known(A[1], W / 2, yy + ch / 2, Math.min(30, ch - 11), { c: A[0] }); yy += ch + 8; }
    if (o.ip) { s += '<g id="' + id + '-ip"><rect x="12" y="' + yy + '" width="' + (W - 24) + '" height="32" rx="8" fill="#fff" stroke="#8DA3C4" stroke-width="1.600"/>' + mo(W / 2, yy + 23, o.ip, 21, 'middle', 700) + '</g>'; yy += 40; }
    if (o.label) s += '<g id="' + id + '-lab">' + k.label2(12, yy, o.label, A[0]).s + '</g>';
    return s + '</g></g>';
  };
  k.svPodTo = function (id, mv, start, keys) { life(id, mv, start, keys, [0, -20], [0, 26]); };
  k.svHole = function (x, y, w, h, bad) { return '<rect class="own" x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="14" fill="#fff" fill-opacity=".5" stroke="' + (bad ? BADC : '#A9B9D6') + '" stroke-width="2" stroke-dasharray="8 7"/>'; };

  // ---- the Service
  k.svSignH = function (n) { return 84 + n * 44; };
  k.svSign = function (x, y, w, name, o, f) {
    f = f || {}; var R = [['ip', 'Address'], ['port', 'Port'], ['sel', 'Asks for']].filter(function (q) { return f[q[0]]; }); if (f.last) R.sort(function (a, b) { return (a[0] === f.last) - (b[0] === f.last); }); var H = k.svSignH(R.length), z = f.z || 34, s, i;
    if (f.gone) return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="16" fill="#fff" fill-opacity=".6" stroke="' + BADC + '" stroke-width="2.400" stroke-dasharray="10 8"/>' + tx(x + w / 2, y + H / 2 + 8, f.gone, 24, 'middle', 650, '#8E3A26'), KP(o));
    s = part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (H + 14) + '" rx="22"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="16" fill="#fff" stroke="' + SVC + '" stroke-width="3" filter="url(#lift)"/><path d="M' + (x + 1.5) + ',' + (y + 84) + ' V' + (y + 16) + ' a14.500,14.500 0 0 1 14.500,-14.500 H' + (x + w - 16) + ' a14.500,14.500 0 0 1 14.500,14.500 V' + (y + 84) + ' Z" fill="#E3F1F0"/></g>' + k.known('service', x + 44, y + 42, 54) + tx(x + 82, y + 32, 'Service', 20, 'start', 600, '#3F6466') + mo(x + 82, y + 67, name, z, 'start', 750), KP(o));
    for (i = 0; i < R.length; i++) { var q = f[R[i][0]], yy = y + 84 + i * 44; s += part('<rect class="hl" x="' + (x + 8) + '" y="' + (yy + 4) + '" width="' + (w - 16) + '" height="36" rx="8"/>' + tx(x + 20, yy + 30, q[2] || R[i][1], 20, 'start', 500) + mo(x + w - 18, yy + 30, q[0], 21, 'end', 700), KP(Object.assign({}, o, { now: [] }, q[1]))); }
    return s;
  };

  // ---- the list
  var SL = {};
  k.sliceH = function (n) { return 60 + n * 46; };
  k.slice = function (id, x, y, w, rows, o, f) {
    f = f || {}; var n = f.slots || rows.length, s; SL[id] = rows.map(function (r, i) { return [x + 12, y + 54 + (r.slot === undefined ? i : r.slot) * 46, w - 24, 40]; });
    s = part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (k.sliceH(n) + 14) + '" rx="20"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + k.sliceH(n) + '" rx="13"/>' + k.known('endpoints', x + 30, y + 28, 34) + tx(x + 56, y + 36, f.title || 'EndpointSlice', 23, 'start', 650) + '<path d="M' + (x + 14) + ',' + (y + 50) + ' H' + (x + w - 14) + '" stroke="#DDE3EE" stroke-width="1.600"/>', KP(o));
    return s + part(rows.map(function (r, i) { var q = SL[id][i], b = q[1] + 27, st = function (c, bg, word, g) { return '<g id="' + id + i + '-' + g + '" opacity="' + (g === 'R' ? 1 : 0) + '"><rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="9" fill="' + bg + '"/>' + tx(q[0] + q[2] - 12, b, word, 20, 'end', 650, c) + '</g>'; };
      return '<g id="' + id + i + '" class="own">' + st('#2F7D55', '#E3EFE3', 'ready', 'R') + st('#7D5F1F', '#F6ECD6', 'not ready', 'N') + mo(q[0] + 12, b, r.ip, 21, 'start', 700) + '</g>'; }).join(''), KP(Object.assign({}, o, { now: [] }, f.rows)));
  };
  k.sliceAt = function (id, i) { return SL[id][i]; };
  k.sliceTo = function (id, mv, start, keys) { SL[id].forEach(function (_, i) { life(id + i, mv, start[i], (keys || []).map(function (q) { return [q[0], q[1][i]]; }), [22, 0], [0, 10]); }); };

  // ---- a call
  k.way = function (a, j, b) { if (!b) return 'M' + a[0] + ',' + a[1] + ' L' + j[0] + ',' + j[1]; var d = (b[0] - j[0]) * .55; return 'M' + a[0] + ',' + a[1] + ' L' + j[0] + ',' + j[1] + ' C' + (j[0] + d) + ',' + j[1] + ' ' + (b[0] - d) + ',' + b[1] + ' ' + b[0] + ',' + b[1]; };
  k.back = function (a, j, b) { if (!b) return k.way(j, a); var d = (b[0] - j[0]) * .55; return 'M' + b[0] + ',' + b[1] + ' C' + (b[0] - d) + ',' + b[1] + ' ' + (j[0] + d) + ',' + j[1] + ' ' + j[0] + ',' + j[1] + ' L' + a[0] + ',' + a[1]; };
  k.bubbleCall = function (x, y, s, o, bad) { var w = s.length * 12.6 + 28; return part('<rect class="hl" x="' + (x - w / 2 - 5) + '" y="' + (y - 23) + '" width="' + (w + 10) + '" height="46" rx="15"/><g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - 18) + '" width="' + w + '" height="36" rx="10" fill="#fff" stroke="' + (bad === undefined ? '#8DA3C4' : bad ? BADC : OKC) + '" stroke-width="2"/></g>' + mo(x, y + 7, s, 21, 'middle', 700, bad ? '#8E3A26' : bad === 0 ? '#1F5B3E' : INK), KP(o)); };

  // ---- who may call
  k.door = function (x, y, h, gap, o, f) { f = f || {}; var W = '#5F7D70', leaf = f.open ? '' : '<rect x="' + (x + 5) + '" y="' + (gap - 30) + '" width="10" height="60" rx="3" fill="#C9DDD3" stroke="' + W + '" stroke-width="1.800"/>';
    return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="34" height="' + (h + 14) + '" rx="12"/><g class="own"><rect x="' + x + '" y="' + y + '" width="20" height="' + (gap - 30 - y) + '" rx="5" fill="' + k.twoTone(W) + '"/><rect x="' + x + '" y="' + (gap + 30) + '" width="20" height="' + (y + h - gap - 30) + '" rx="5" fill="' + k.twoTone(W) + '"/>' + leaf + '</g>', KP(o)); };
  k.callers = function (x, y, w, rows, o, o2, title) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (62 + Math.max(1, rows.length) * 38) + '" rx="17"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + (50 + Math.max(1, rows.length) * 38) + '" rx="11"/>' + k.known('networkpolicy', x + 26, y + 26, 32) + tx(x + 50, y + 33, title || 'May call', 21, 'start', 650), KP(o)) + (o2 ? part(rows.map(function (r, i) { return k.label2(x + 14, y + 50 + i * 38, r, k.APP.bookshop[0]).s; }).join(''), KP(o2)) : ''); };
})();
