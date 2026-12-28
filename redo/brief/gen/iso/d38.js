// The isometric scene of d38. site/isofig.cjs runs this file and writes d38.json.

// Part 3: the control plane. Each part talks only to the API server.
// The API server is the desk with a clerk in the centre: the one place that takes a request. The scheduler (a board with
// slips that wait for a place) and the controllers (a board with the plan) are a mirror pair at the back. You and a node
// are a mirror pair at the front. etcd is the store in front of the desk, on the centre line. No link joins two outer parts.
// The name starts with a digit because site/validate.py wants a digit after the lesson id in each id of a drawing.
figures['3parts'] = function (phone) {
  var kids = [], T = O.things, el = O.el, INK = O.INK, SW = O.SW, W, H, ox, oy, n, s, K, down;
  if (phone) { W = 340; H = 330; ox = 170; oy = 156; n = 7.3; s = 0.72; K = 0.8; down = 104; } else { W = 700; H = 408; ox = 350; oy = 208; n = 12.5; s = 1; K = 1.05; down = 132; }
  var api = [ox, oy], sch = O.node(ox, oy, -n, 0), ctl = O.node(ox, oy, 0, n), you = O.node(ox, oy, 0, -n), nod = O.node(ox, oy, n, 0), db = [ox, oy + down];
  kids.push(O.floor(W, H, ox, oy));

  function poly(pts, fill) { return el('polygon', { points: pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '), fill: fill, stroke: INK, 'stroke-width': SW, 'stroke-linejoin': 'round' }); }
  function pen(c, k) { return function (u, v, z) { return [c[0] + 14 * k * (u + v), c[1] + 7 * k * (u - v) - (z || 0) * k]; }; }
  function line(a, b, w) { return el('path', { d: 'M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ' L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1), fill: 'none', stroke: INK, 'stroke-width': w || 1.2, 'stroke-linecap': 'round' }); }
  function block(p, u, v, a, z0, z1, m) {   // a square block with its centre at (u, v)
    return [poly([p(u - a, v - a, z1), p(u + a, v - a, z1), p(u + a, v - a, z0), p(u - a, v - a, z0)], O.mat(m, 2)),
      poly([p(u + a, v - a, z1), p(u + a, v + a, z1), p(u + a, v + a, z0), p(u + a, v - a, z0)], O.mat(m, 3)),
      poly([p(u - a, v - a, z1), p(u - a, v + a, z1), p(u + a, v + a, z1), p(u + a, v - a, z1)], O.mat(m, 1))];
  }
  // A node: one machine with slots at the front, and two copies that run on it.
  function machine(c, k) {
    var p = pen(c, k), a = 1.7, out = [el('ellipse', { cx: c[0], cy: c[1] + 3, rx: 27 * k, ry: 13 * k, fill: 'var(--d-contact)' })].concat(block(p, 0, 0, a, 0, 34, 'stone'));
    [9, 17, 25].forEach(function (z) {
      out.push(line(p(-1.25, -a, z), p(0.55, -a, z)), line(p(a, -1.25, z), p(a, 1.25, z)));
      var q = p(1.15, -a, z); out.push(el('circle', { cx: q[0], cy: q[1], r: 1.7 * k, fill: 'var(--m-mint-3)', stroke: INK, 'stroke-width': 0.8 }));
    });
    return O.g({ class: 'o-obj' }, out.concat(block(p, -0.62, -0.62, 0.5, 34, 47, 'mint'), block(p, 0.62, 0.62, 0.5, 34, 47, 'mint')));
  }
  // A laptop on the table: the keys lie flat, and the screen looks to its user.
  function laptop(c, k) {
    var p = pen(c, k);
    return O.g({ class: 'o-obj' }, [poly([p(-0.8, -0.6, 1), p(-0.8, 0.6, 1), p(0.5, 0.6, 1), p(0.5, -0.6, 1)], O.mat('stone', 1)),
      poly([p(0.5, -0.6, 1), p(0.5, 0.6, 1), p(0.8, 0.6, 15), p(0.8, -0.6, 15)], O.mat('sky', 2))]);
  }

  var dk = { len: 2.6, dep: 2.6, m: 'mint', s: s }, tb = { len: 2.4, dep: 2.4, s: s }, b1 = { s: s, kind: 'slips', m: 'peach', flip: true }, b2 = { s: s, kind: 'lines', m: 'butter' };
  var STEP = 15.65, zd = T.size('counter', dk), body = Math.max(zd.u, zd.v), front = body * STEP + 9, back = (body + zd.h / 14) * STEP + 9;
  var zb = T.size('board', b2), foot = Math.max(zb.u, zb.v) * STEP * 0.55 + 16, zt = T.size('table', tb), tcut = (Math.max(zt.u, zt.v)) * STEP + 12;
  [[sch, foot, back], [ctl, foot, back], [you, tcut + zt.h * 0.6, front], [nod, (1.7 + 34 / 14) * 0.92 * s * STEP + 6, front]].forEach(function (q) { kids.push(O.link(O.trim(q[0], api, q[1], q[2]), 'call')); });
  var r = 23 * s, h = 34 * s;
  kids.push(O.link([[ox, oy + body * 14 + 10], [ox, db[1] - h - r / 2 - 9]], 'call'));

  // Objects, back to front.
  var up = 15.4 * s;
  kids.push(T.board(sch[0], sch[1], b1), T.board(ctl[0], ctl[1], b2));
  kids.push(T.person(api[0], api[1] - up * 1.15, 'person', K, { m: 'mint' }), T.counter(api[0], api[1], dk), T.bell(api[0], api[1] - zd.h, { s: s * 0.5 }));
  kids.push(T.person(you[0], you[1] - up, 'person', K, { m: 'sky' }), T.table(you[0], you[1], tb), laptop([you[0], you[1] - zt.h], s));
  kids.push(machine(nod, s * 0.92));
  kids.push(O.cyl(db[0], db[1], r, h, 'lilac'));

  // Tags: the upper objects have a tag above, the lower ones have a tag below.
  function pair(y, at, l, t) {
    var w = Math.max(+O.tag(0, 0, l).firstChild.getAttribute('width'), +O.tag(0, 0, t).firstChild.getAttribute('width')) * 1.16, x = Math.max(at, 8 + w / 2);
    kids.push(O.tag(x, y, l), O.tag(W - x, y, t));
  }
  var high = zb.h + 7 * (zb.u + zb.v) + 16, low = 7 * (zt.u + zt.v) + 24;
  pair(sch[1] - high, sch[0], phone ? 'Scheduler' : 'Scheduler: picks a node', phone ? 'Controllers' : 'Controllers: run the loops');
  pair(you[1] + low, you[0], phone ? 'You: kubectl' : 'You, with kubectl', phone ? 'Node: kubelet' : 'Node, with its kubelet');
  kids.push(O.tag(ox, oy - up * 1.15 - 64 * K - 17, phone ? 'API server' : 'API server: the only door', { tone: 'accent' }));
  kids.push(O.tag(ox, db[1] + r / 2 + 20, phone ? 'etcd: database' : 'etcd: the stored objects'));
  var story = 'The parts of a cluster. The API server is a desk with a clerk in the centre. Four arrows go to it: from the scheduler, from the controller manager, ' +
    'from you with kubectl, and from the kubelet on a node. One arrow goes from the API server to etcd, the database. No arrow joins two of the outer parts.';
  return { svg: O.svg(W, H, story, kids), legend: null };
};
