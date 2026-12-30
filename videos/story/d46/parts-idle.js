/* A terminal that stands there before its first command shows the waiting prompt until the command comes. */
(function () {
  var k = KIT, t = k.work, P = null, term = t.term, cmd = t.cmd, typ = t.typ;
  var idle = function () { return '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>'; };
  t.idle = function (x, y, w, o) { return cmd.call(t, x, y, w, idle(), Object.assign({ now: [] }, o)); };      // the prompt alone, where the program above finds no place for it
  t.term = function (x, y, w, h, title, o) { P = o || null; return term.apply(t, arguments); };
  t.typ = function () { P = null; return typ.apply(t, arguments); };
  t.cmd = function (x, y, w, s, o) {
    var p = P, r = cmd.apply(t, arguments); P = null;
    if (!p || !o || !/^\$ ./.test(s) || typeof o.wait !== 'string' || !(o.on >= (p.on || 0)) || (o.on === p.on && o.wait === p.wait)) return r;
    return cmd.call(t, x, y, w, idle(), Object.assign({}, p, { now: [], off: o.on + o.wait })) + r;
  };
})();
