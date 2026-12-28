/* ---- Objects of this site for the diagrams about a cluster. Each one is only objects of the shared store iso-objects, put together ----
   A node is a Server with Containers and a Tool on it. The post is a Slab with a Device, a Form or an App on it. */
(function () {
  'use strict';
  var D = window.IsoDiagram, G = D.geo, put = D.place;
  function wrap(name, s, o) { return '<g class="ido-ent ido-' + name + (o.enter ? ' ido-enter' : '') + '"' + (o.id ? ' id="' + o.id + '"' : '') + (o.dim ? ' opacity=".35"' : '') + '>' + s + '</g>'; }
  function at(x, y, s, o) { return '<g transform="translate(' + x + ' ' + y + ')"' + (o || '') + '>' + s + '</g>'; }

  // ClusterNode: one server with its copies. o: pods (up to 3 of: on, new, plan, lost, or a material), kubelet (true: a tool box in front), off (true: the
  // server has stopped), highlight, enter, dim. (x, y) is the top of the server; floor at y + 13. Outline G.clusterNode(x, y).
  D.materialStops.stopped = D.materialStops.stopped || ['#C3C9D6', '#B9C0CF', '#98A2B7', '#7B869E'];   // the grey of a server that has stopped
  var POD = { on: 'orange', 'new': 'green', plan: 'slab', lost: 'slab' };
  function ClusterNode(o) {
    o = o || {}; var s = D.Server({ x: o.x, y: o.y, units: 1, a: 64, mat: o.off ? 'stopped' : 'blue', leds: [o.off ? '#D56157' : '#7DBB6E'], highlight: o.highlight });
    (o.pods || []).forEach(function (p, i) {
      if (!p) return;
      s += at(o.x, o.y, '<g' + (p === 'plan' ? ' opacity=".5"' : '') + (p === 'new' ? ' class="ido-enter"' : '') + '>' + put('Container', -18 + i * 18, 8, { scale: .54, mat: POD[p] || p }) + '</g>');
    });
    if (o.kubelet) s += at(o.x, o.y, put('Tool', 2, -21, { scale: .42 }));
    return wrap('clusternode', s, o);
  }
  G.clusterNode = function (x, y) { return { x: x, y: y, a: 64, t: 13 }; };

  // CommandPost: the place that gets the commands. o: on ('laptop' | 'plan' | 'store' | 'api'), rows (the lines of the plan, as in Form), highlight, enter, dim.
  // (x, y) is the top of the stand; floor at y + 12. Outline G.commandPost(x, y).
  function CommandPost(o) {
    o = o || {}; var s;
    if (o.on === 'laptop') s = D.Device({ x: o.x, y: o.y, screen: 'green', highlight: o.highlight });
    else {
      s = D.Slab({ x: o.x, y: o.y, a: 80, t: 12, highlight: o.highlight });
      s += at(o.x, o.y, o.on === 'plan' ? put('Form', 0, 0, { scale: 1.5, rows: o.rows || [{}, {}] }) : o.on === 'store' ? put('Server', 0, 0, { units: 3, a: 50, mat: 'purple' }) : put('App', 0, 0, { scale: 1 }));
    }
    return wrap('commandpost', s, o);
  }
  G.commandPost = function (x, y) { return { x: x, y: y, a: 80, t: 14 }; };

  // LinkPoint: no drawing. The point under a large object where a link ends, so that the link stays on its axis. Outline G.linkPoint(x, y).
  function LinkPoint(o) { return wrap('linkpoint', '', o || {}); }
  G.linkPoint = function (x, y) { return { x: x, y: y, a: 4, t: 4 }; };

  var CATALOG = [
    { name: 'ClusterNode', geo: 'clusterNode', what: 'a server with up to three containers and a tool box on it: a node of a cluster with its Pods and its kubelet (pods, kubelet, off)' },
    { name: 'CommandPost', geo: 'commandPost', what: 'a stand with a laptop, a plan on a clipboard or an app: the place that gets the commands, the API server (on, rows)' },
    { name: 'LinkPoint', geo: 'linkPoint', what: 'no drawing: the point where a link ends at a large object' }
  ];
  Object.assign(D, { ClusterNode: ClusterNode, CommandPost: CommandPost, LinkPoint: LinkPoint });
  CATALOG.forEach(function (c) { D.library.push(c); });
})();
