/* The big picture of d79 for steps 11, 13, 16 to 18, 24: two containers below a terminal, each one with its table and its notebook. V.two gives the places and the parts.
     B = V.two(y, h)       B.A, B.B the two frames [x, y, w, h]; B.i[0], B.i[1] the places inside; B.x[j] the middle of a table
     B.tab(j, rows, o)     the table of copy j. B.row(j, r, q, o, kind) one more row; B.jour(j, o) its notebook; B.line(j, i, 'words', o, kind) one line; B.fr(j, name, o, f) the frame
     B.from, B.to          the ends of the way of a line: from the notebook of db1 to the one of db2
     V.edit(x, y, w, last, o, f)   the end of cloud/main.tf with one new line: the lines from `first` to `last` */
(function () {
  var k = KIT, t = k.work, text = k.text, V = k.V79, db = k.db, o = V.o, D = k.tokd;
  V.two = function (y, h) {
    var X = [96, 704], W = 480, I = [V.IN(X[0], y), V.IN(X[1], y)], G = I.map(function (q) { return V.grid(q.tx, q.ty, 5); });
    return { X: X, W: W, y: y, h: h, i: I, G: G, fr: function (j, name, q, f) { return V.box(X[j], y, W, h, name, q, f); },
      tab: function (j, rows, q) { return V.tab(I[j].tx, I[j].ty, rows, q, { n: 5 }).s; }, row: function (j, r, q, op, kind) { return V.row(G[j], r, q, op, kind); },
      jour: function (j, q) { return V.jour(I[j].jx, I[j].ty, I[j].jw, 216, q); }, line: function (j, i, s, q, kind) { return V.bl(I[j].jx, I[j].yl(i), I[j].jw, 0, s, q, kind, 20); },
      lx: function (j) { return I[j].jx + 112; }, ly: function (i) { return I[0].yl(i); }, rx: function (j) { return I[j].tx + 106; }, ry: function (r) { return I[0].yr(r); } };
  };
  // everything of a copy with three orders at one moment: f.off: dark, f.rows, f.lines
  V.full = function (B, j, name, q, f) { f = f || {}; var rows = f.rows || V.R3, s = B.fr(j, name, q, f) + B.tab(j, rows, q) + B.jour(j, q); (f.lines || rows).forEach(function (r, i) { s += B.line(j, i, r[0] + '|' + r[1], q); }); return s; };
  V.LN = { 25: ['  multi_az                = ', D.k('true')], 26: ['  backup_retention_period = ', D.n('7')], 27: ['  deletion_protection     = ', D.k('true')], 28: ['  maintenance_window      = ', D.s('"mon:03:00-mon:03:30"')] };
  V.edit = function (x, y, w, h, first, last, q, q2, now) { var E = V.ide(x, y, w, h, 'cloud/main.tf', q, 32), s = E.s + E.l(0, '', '      ...', q), i, n = 1; for (i = first; i < last; i++) s += E.l(n++, i, V.LN[i].join(''), q); s += E.l(n++, last, V.LN[last].join(''), Object.assign({}, q2, { now: now || [] }), 'add'); return s + E.l(n, last + 1, '}', q); };
  // one zone: a frame with its name and its own power
  V.zone = function (x, y, w, h, name, q, f) { f = f || {}; return V.p(k.cloudFrame([x, y, w, h], 16, f.dark ? '#3B4560' : '#EEF3FB', f.dark ? '#232C40' : '#8DA3C4', 2, f.dark ? 0 : '8 7') + k.known('power', x + 30, y + 28, 34, f.dark ? { c: '#8D97A8' } : 0) + text(x + 56, y + 37, name + (f.dark ? ': no power' : ''), V.fz(25, f.dark ? '#fff' : 0, 700)), q); };
})();
