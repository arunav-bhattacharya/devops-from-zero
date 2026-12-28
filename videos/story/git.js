/* The history of Git as one big picture. Made for d08; for d09 (branches), d23 (pull requests) and d24 (the forgotten file): copy this file into the folder of the film, or ask the coordinator to put it into "shared".
   A commit is a round point on a line, with its short id and its message under it. The line goes from left (old) to right (new), and each arrow points BACK, to the parent.
   Labels stand on the points: a branch points at a commit, HEAD points at the label of the branch. Below 1.0 of size no text is smaller than 20.
   Everything is a finished part (o = the options of part: on, off, wait, now), and everything that moves has an id.

     G = k.git
     G.track(id, [x, y, opacity], [[sentence, '@word+300', [x, y, opacity], ms], ...])   the whole life of a thing that moves: where it stands at the start, and at which word it goes where. It gives a function (n, mv)
     G.camera(id, view, [[sentence, '@word', view, ms], ...])                             the same for the camera of the group id + 'cam'. A view: null (all), or [part of the picture, part of the screen] (camera.js)
     G.go(number of sentences, [the functions])                                           the finished `go` of a step

     G.commit(x, y, 'd24e5f5', '20 euros', o, f)      a commit. f.c: its state (G.C: 'ok' blue, 'lost' grey, 'new' green, 'bad' clay), f.r: its radius (15), f.id: for a movement, f.two: the message has a second line
     G.mark(x, y, state, o, f)                        the same point in another state, laid over it: a lost commit in grey (on: 2, wait: '@gone', off: '5@back'). f.dash: the point is only a broken ring
     G.link(x, y, px, py, o, f)                       the arrow from a commit (x, y) back to its parent (px, py). On another height it is a curve: the beginning of a branch. f.c: the state. f.d, f.tip: [x, y, angle]: another path, when words stand in the way
     G.row(list, o, f)                                a row of commits with their arrows. list: [[id, message, o, state], ...]; f: { x, y, gap, two }
     G.branch(x, y, list, o, f)                       a second branch: it leaves the commit (x, y) and goes on in another row. f: { y: the height of the row, x: its first point, gap, c }
     G.merge(x, y, [ax, ay], [bx, by], sha, msg, o)   a merge commit: a double ring with two parents
     G.label(id, name, kind, o, f)                    a label. kind: 'main' blue, 'branch' violet, 'rescue' green, 'head' orange, 'pale'. Its tip is at 0, 0: G.track puts it on a point, with G.on(x, y) or, below the text, with G.under(x, y) and f.up: 1.
                                                      f.pad: the free place beside its words (28). 'head' stands above the label of the branch: use the same places as for the branch
     G.to(id, 'main', points, start, moves)           short for a label that jumps from commit to commit: points = [[x, y], ...], start = an index, moves = [[sentence, '@word', index, ms], ...]

   The three places, always at the same position: working folder left, staging area in the middle, repository right (y 304 to 640; the terminal stands above them, y 96 to 286):
     G.place('w' | 's' | 'r', o, { dash: 1, name: 0 }) the box. dash: only a free place, no name. name: 0: the name comes later, with G.name('w', o)
     G.X[i], G.Y                                      the six points of the history in the repository
     G.file(id, 'w' | 's', slot, name, o, state)      a file in a place, slot 0 to 4 from the top. state: 'ok', 'new', 'bad', 'none' (a broken frame: it is not there)
     G.slot('w', 3)                                   the upper left corner of this file, for a movement
     G.HIST                                           the six commits of Bookshop, [id, short message] */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, E = 'cubic-bezier(.45,0,.2,1)', G = k.git = {};
  var f1 = function (v) { return Math.round(v * 10) / 10; }, words = 'font-size:20px;font-weight:600;fill:#1F2A44';
  G.C = { ok: '#3F74C4', lost: '#A9B3C4', 'new': '#3F8F5F', bad: '#B4553F' };
  G.K = { main: '#2F6FD8', branch: '#7A5FB4', rescue: '#2F8A5B', head: '#B5652A', pale: '#8E9BB3' };
  G.HIST = [['a1362a3', 'Start'], ['3bf726a', 'Delivery'], ['d24e5f5', '20 euros'], ['0b50436', 'Cart'], ['f66b595', 'Number'], ['9d8d7c6', 'Remove']];
  G.X = [604, 709, 814, 919, 1024, 1129]; G.Y = 470;

  // ---- movements
  G.track = function (id, start, moves) {
    return function (n, mv) {
      var p = start, now = [], K, at = 0; (moves || []).forEach(function (m) { if (m[0] < n) p = m[2]; else if (m[0] === n) now.push(m); });
      if (!mv || !now.length) { if (now.length) p = now[now.length - 1][2]; k.fly(id, false, [[0, [p[0], p[1]], p[2] === undefined ? 1 : p[2]]]); return; }
      K = [[0, [p[0], p[1]], p[2] === undefined ? 1 : p[2]]];
      now.forEach(function (m) { var a = Math.max(at, k.when(n, m[1], 0)), z = m[2], ms = m[3] || 700; K.push([a, [p[0], p[1]], p[2] === undefined ? 1 : p[2], E], [a + ms, [z[0], z[1]], z[2] === undefined ? 1 : z[2]]); at = a + ms; p = z; });
      k.fly(id, mv, K);
    };
  };
  G.camera = function (id, start, moves) {
    return function (n, mv) {
      var p = start, now = [], K, at = 0; (moves || []).forEach(function (m) { if (m[0] < n) p = m[2]; else if (m[0] === n) now.push(m); });
      if (!mv || !now.length) { if (now.length) p = now[now.length - 1][2]; k.cam(id, false, [[0, p]]); return; }
      K = [[0, p]]; now.forEach(function (m) { var a = Math.max(at + 1, k.when(n, m[1], 0)); K.push([a, p], [a + (m[3] || 1400), m[2]]); at = a + (m[3] || 1400); p = m[2]; }); k.cam(id, mv, K);
    };
  };
  G.go = function (n, list) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { list.forEach(function (f) { f(j, mv); }); }; })(i); return go; };

  // ---- commits
  var dot = function (x, y, r, c, more) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 3) + '" fill="#fff"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + k.twoTone(c) + '"' + (more || '') + '/><circle cx="' + x + '" cy="' + y + '" r="' + r * .36 + '" fill="#fff"/>'; };
  var names = function (x, y, r, sha, msg, two) { var a = 'text-anchor="middle"'; return (sha ? '<text class="mono" x="' + x + '" y="' + (y + r + 31) + '" ' + a + ' style="font-size:20px">' + sha + '</text>' : '') + (msg ? '<text x="' + x + '" y="' + (y + r + 57) + '" ' + a + ' style="' + words + '">' + msg + '</text>' : '') + (two ? '<text x="' + x + '" y="' + (y + r + 82) + '" ' + a + ' style="' + words + '">' + two + '</text>' : ''); };
  G.commit = function (x, y, sha, msg, o, f) {
    f = f || {}; var r = f.r || 15, w = sha || msg ? Math.max(92, msg ? k.tw2(msg, 20, 600) + 14 : 0) : 2 * r + 18;
    return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - w / 2) + '" y="' + (y - r - 9) + '" width="' + w + '" height="' + (r * 2 + (msg ? 56 : sha ? 30 : 0) + 18 + (f.two ? 25 : 0)) + '" rx="16"/><g class="own">' + dot(x, y, r, G.C[f.c || 'ok']) + '</g>' + names(x, y, r, sha, msg, f.two) + '</g>', KP(o));
  };
  G.mark = function (x, y, state, o, f) { f = f || {}; var r = f.r || 15; return part('<g class="own">' + (f.dash ? '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 4) + '" fill="#fff"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#F3F5F9" stroke="' + G.C[state] + '" stroke-width="2.6" stroke-dasharray="5 5"/>' : dot(x, y, r, G.C[state])) + '</g>', KP(Object.assign({ now: [] }, o))); };
  G.link = function (x, y, px, py, o, f) {
    f = f || {}; var r = f.r || 15, c = G.C[f.c] || '#6F84A8', a = r + 5, d, tip;
    if (y === py) { tip = [px + a, py]; d = 'M' + (x - a) + ',' + y + ' H' + (px + a + 10); }
    else { var s = y > py ? 1 : -1; tip = [px + a * .74, py + s * a * .74]; d = 'M' + (x - a) + ',' + y + ' C' + f1(x - (x - px) * .55) + ',' + y + ' ' + f1(px + (x - px) * .42) + ',' + f1(py + s * (a + 22)) + ' ' + f1(px + a * .74 + 7) + ',' + f1(py + s * (a * .74 + 8)); }
    if (y > py) { var gx = px + Math.min(60, (x - px) * .55); tip = [px + a * .95, py + 9, 26]; d = 'M' + (x - a) + ',' + y + ' H' + f1(gx + 26) + ' Q' + f1(gx) + ',' + y + ' ' + f1(gx) + ',' + (y - 26) + ' V' + (py + 46) + ' Q' + f1(gx) + ',' + (py + 22) + ' ' + f1(tip[0] + 9) + ',' + (tip[1] + 5); }      // the parent is higher: the line goes up between the words of the two commits
    if (f.d) { d = f.d; tip = f.tip; }
    return part('<g class="own"><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="3.4" stroke-linecap="round"' + (f.dash ? ' stroke-dasharray="3 8"' : '') + '/><path d="M0,0 L14,-7 L11,0 L14,7 Z" transform="translate(' + f1(tip[0]) + ' ' + f1(tip[1]) + ') rotate(' + (tip[2] !== undefined ? tip[2] : y === py ? 0 : y > py ? 48 : -48) + ')" fill="' + c + '"/></g>', KP(Object.assign({}, o, { now: [] })));
  };
  G.row = function (list, o, f) { f = f || {}; var X = f.x || G.X[0], Y = f.y || G.Y, g = f.gap || 105, s = ''; list.forEach(function (c, i) { if (i) s += G.link(X + i * g, Y, X + (i - 1) * g, Y, c[2] || o, { c: c[3] === 'lost' ? 'lost' : 0 }); }); list.forEach(function (c, i) { s += G.commit(X + i * g, Y, c[0], c[1], c[2] || o, { c: c[3], two: c[4] }); }); return s; };
  G.branch = function (x, y, list, o, f) { var g = f.gap || 105, s = ''; list.forEach(function (c, i) { s += G.link(f.x + i * g, f.y, i ? f.x + (i - 1) * g : x, i ? f.y : y, c[2] || o, { c: f.c }); }); list.forEach(function (c, i) { s += G.commit(f.x + i * g, f.y, c[0], c[1], c[2] || o, { c: c[3] || f.c }); }); return s; };
  G.merge = function (x, y, a, b, sha, msg, o, f) { f = f || {}; var r = f.r || 15; return G.link(x, y, a[0], a[1], o) + G.link(x, y, b[0], b[1], o) + part('<rect class="hl" x="' + (x - 50) + '" y="' + (y - r - 12) + '" width="100" height="' + (r * 2 + 76) + '" rx="16"/><g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + (r + 6) + '" fill="#fff" stroke="' + G.C[f.c || 'ok'] + '" stroke-width="3"/>' + dot(x, y, r - 2, G.C[f.c || 'ok']) + '</g>' + names(x, y, r + 3, sha, msg), KP(o)); };

  // ---- labels
  G.on = function (x, y) { return [x, y - 21]; }; G.under = function (x, y) { return [x, y + 80]; };
  G.label = function (id, name, kind, o, f) {
    f = f || {}; var w = k.tw2(name, 21, 650) + (f.pad || 28), c = G.K[kind] || G.K.branch, up = f.up, s0 = kind === 'head' && !up ? -47 : 0, y0 = up ? 9 : s0 - 45, side = f.side;
    var tip = side ? '<path d="M0,0 l-11,-8 v16 z" fill="' + c + '"/>' : up ? '<path d="M0,0 l9,11 h-18 z" fill="' + c + '"/>' : '<path d="M0,' + s0 + ' l9,-11 h-18 z" fill="' + c + '"/>'; if (side) y0 = -18;
    var x0 = side ? -w - 10 : -w / 2;
    return part('<g id="' + id + '"><rect class="hl" x="' + (x0 - 6) + '" y="' + (y0 - 6) + '" width="' + (w + 12) + '" height="48" rx="17"/><g class="own">' + tip + '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="36" rx="11" fill="' + k.twoTone(c) + '"/><text x="' + (x0 + w / 2) + '" y="' + (y0 + 25.4) + '" text-anchor="middle" style="font-size:21px;font-weight:650;fill:#fff">' + name + '</text></g></g>', KP(o));
  };
  G.to = function (id, points, start, moves) { var P = function (i) { return G.on(points[i][0], points[i][1]); }; return G.track(id, P(start), moves.map(function (m) { return [m[0], m[1], P(m[2]), m[3]]; })); };
  G.PTS = G.X.map(function (x) { return [x, G.Y]; });

  // ---- the three places
  var ST = { ok: ['#FFFFFF', '#AEBBD2', '#1F2A44'], 'new': ['#E3F1E7', '#6FAF86', '#1F5B3E'], bad: ['#F9E5DF', '#CF8F7C', '#8E3A26'], none: ['#F6F8FC', '#9FB0CC', '#7685A0'] };
  G.P = { w: [96, 304, 222, 336, 'Working folder', '#EFF4FC', '#8DA3C4'], s: [338, 304, 190, 336, 'Staging area', '#FBF4E8', '#CDB07B'], r: [548, 304, 636, 336, 'Repository', '#F1EFFA', '#A29BCB'] };
  var ICON = { w: '<path d="M-11,-8 h7 l3,3.4 h12 v13 h-22 z" fill="#5F82B4"/>', s: '<path d="M-11,-2 v9 h22 v-9" fill="none" stroke="#A8843F" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-6" y="-9" width="12" height="11" rx="2.4" fill="#A8843F"/>', r: '<path d="M-9,0 h18" stroke="#6E64A8" stroke-width="2.8"/><circle cx="-9" cy="0" r="4.4" fill="#6E64A8"/><circle cx="1" cy="0" r="4.4" fill="#6E64A8"/><circle cx="10" cy="0" r="4.4" fill="#6E64A8"/>' };
  G.place = function (p, o, f) {
    f = f || {}; var q = G.P[p], x = q[0], y = q[1], w = q[2], h = q[3], id = f.id ? '<g id="' + f.id + '">' : '<g>';
    if (f.dash) return part(id + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="#FFFFFF" fill-opacity=".6" stroke="#A9B9D6" stroke-width="2.200" stroke-dasharray="9 8"/></g>', KP(Object.assign({ now: [] }, o)));
    return part(id + '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="24"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="' + q[5] + '" stroke="' + q[6] + '" stroke-width="1.800"/>' + (f.name === 0 ? '' : '<g class="own" transform="translate(' + (x + 25) + ' ' + (y + 25) + ')">' + ICON[p] + '</g><text x="' + (x + 44) + '" y="' + (y + 33) + '" style="font-size:22px;font-weight:650;fill:#1F2A44">' + q[4] + '</text>') + '</g>', KP(o));
  };
  G.name = function (p, o) { var q = G.P[p]; return part('<g class="own" transform="translate(' + (q[0] + 25) + ' ' + (q[1] + 25) + ')">' + ICON[p] + '</g><text x="' + (q[0] + 44) + '" y="' + (q[1] + 33) + '" style="font-size:22px;font-weight:650;fill:#1F2A44">' + q[4] + '</text>', KP(Object.assign({ now: [] }, o))); };
  G.slot = function (p, i) { return [G.P[p][0] + 12, G.P[p][1] + 50 + i * 57]; };
  G.fileW = { w: 198, s: 166 };
  // a file, drawn at x, y. G.file puts it into a place
  G.chip = function (id, x, y, w, name, o, state, icon) {
    var c = ST[state || 'ok']; return part('<g' + (id ? ' id="' + id + '"' : '') + '><rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="58" rx="15"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="10" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="' + (state === 'none' ? 2 : 1.6) + '"' + (state === 'none' ? ' stroke-dasharray="7 6"' : '') + '/></g>' + (icon === 0 ? '' : k.known(icon || 'source', x + 24, y + 23, 28, state === 'none' ? { c: '#B4BFD2' } : 0)) + '<text class="mono" x="' + (x + (icon === 0 ? 14 : 45)) + '" y="' + (y + 30) + '" style="font-size:20px;fill:' + c[2] + '">' + name + '</text></g>', KP(o));
  };
  G.file = function (id, p, i, name, o, state, icon) { var q = G.slot(p, i); return G.chip(id, q[0], q[1], G.fileW[p], name, o, state, icon); };
})();
