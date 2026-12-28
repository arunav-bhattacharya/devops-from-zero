/* Jobs of a workflow, for d25, d26 and d27 (copy this file, or ask the coordinator to put it into "shared"). All of it is k.J. It needs the engine, lib.js and pr.js, and nothing of this film.
   o = the options of part(): on, off, wait, now. (x, y) is the upper left corner. A state is one of
     'wait' (grey, a broken ring), 'run' (blue, a yellow ring), 'ok' (green, a tick), 'bad' (red, a cross), 'skip' (grey, a ring with a bar), 'stop' (grey, a square: GitHub stopped it), '' (no state yet)

   J.icon(x, y, state, z)                    the sign of a state as svg, 22 wide at z = 1. The rows of k.pr.checks know 'skip' and 'stop' too when this file is loaded
   J.sign(x, y, z, state, o)                 the same as a part
   J.card(x, y, w, name, state, o, f)        a job: a card, 64 high, with its state at the left, its name, and words at the right. f.h: height, f.right: words, f.id: for a movement, f.icon: a tile of k.known (or 'whale') before the name, f.sub: a second line (f.h 84 or more)
   J.life(x, y, w, name, list, f)            one job that changes: list = [[state, sentence, '@word' or 0, words at the right, now], ...]. Each state goes when the next one comes. The last entry can be ['end', sentence, '@word']: then the job goes away
   J.needs(from, to, o, f)                   the arrow "needs": from = [x, y] of the right edge of the job that is needed, to = [x, y] of the left edge of the job that waits. Two arrows to one job meet in one line. f.word: words on it ('needs'; 0 = none), f.at: where the line turns (x), f.c: its colour

   A line of time in minutes. One job is one bar on it: bars with the same y come one after the other, bars with another y run side by side
   var M = J.time(110, 1040, 25)             x, width, minutes at the right end
   M.X(14)                                   the x of minute 14
   M.axis(y, o, { step: 5, unit: 'minutes' })     the line with its numbers, 44 high
   M.bar(id, y, h, name, from, to, state, o, f)   a job from minute `from` to minute `to`. The name stands in the bar, or with f.out: 'up' above it, 'right' behind it, 0 = no name. f.c: [fill, line, text]
   M.grow(id, mv, at, ms)                    in EACH go: the bar grows from left to right. With mv false it is complete
   M.now(id, y1, y2, o, word)                the vertical line "now"
   M.nowTo(id, mv, start, [[ms, minute, ms of the way], ...])      where it stands before this sentence, and where it goes */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, J = k.J = {}, r1 = function (v) { return Math.round(v * 10) / 10; };
  J.C = { ok: ['#E3F1E7', '#7FB59B', '#1F5B3E'], bad: ['#F9E5DF', '#CF8F7C', '#8E3A26'], run: ['#E6EFFC', '#7FA3DB', '#1F3A78'], wait: ['#F6F8FB', '#B9C3D4', '#5A6680'], skip: ['#EDF0F5', '#AEB8CB', '#5A6680'], stop: ['#EDF0F5', '#AEB8CB', '#5A6680'], '': ['#FFFFFF', '#AEBBD2', '#1F2A44'] };
  J.icon = function (x, y, st, z) {
    var s = { ok: '<circle r="11" fill="#3F8F5F"/><path d="M-5,.4 l3.700,3.800 l6.500,-7.600" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',
      bad: '<circle r="11" fill="#B4553F"/><path d="M-4,-4 l8,8 m0,-8 l-8,8" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>',
      run: '<circle r="9.500" fill="none" stroke="#EBD6A4" stroke-width="3.600"/><path d="M0,-9.500 a9.500,9.500 0 0 1 9.500,9.500" fill="none" stroke="#A87B1E" stroke-width="3.600" stroke-linecap="round"/>',
      wait: '<circle r="9.500" fill="none" stroke="#97A2B5" stroke-width="2.300" stroke-dasharray="4 4"/>',
      skip: '<circle r="9.800" fill="none" stroke="#7E8AA0" stroke-width="2.400"/><path d="M-4.600,4.600 L4.600,-4.600" stroke="#7E8AA0" stroke-width="2.600" stroke-linecap="round"/>',
      stop: '<circle r="9.800" fill="none" stroke="#7E8AA0" stroke-width="2.400"/><rect x="-3.600" y="-3.600" width="7.200" height="7.200" rx="1.400" fill="#7E8AA0"/>' }[st] || '';
    return s ? '<g class="own" transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + (z || 1) + ')">' + s + '</g>' : '';
  };
  if (k.pr) ['skip', 'stop'].forEach(function (n) { if (!k.pr.icon[n]) k.pr.icon[n] = function (x, y) { return J.icon(x, y, n); }; });
  J.sign = function (x, y, z, st, o) { return part(J.icon(x, y, st, z), KP(Object.assign({ now: [] }, o))); };
  J.card = function (x, y, w, name, st, o, f) {
    f = f || {}; var h = f.h || 64, c = J.C[st || ''], m = y + h / 2, ix = x + 20, fs = f.fs || 25, tx, lim, s = '';
    if (st) { s += J.icon(ix + 13, m, st, 1.2); ix += 40; }
    if (f.icon) { s += f.icon === 'whale' ? k.whale(ix + 18, m, 38) : k.known(f.icon, ix + 18, m, 36); ix += 50; }
    tx = ix; lim = tx + k.tw2(name, fs, 650) + (f.right ? k.tw2(f.right, 21, 600) + 22 : 0) + 14; if (lim > x + w) throw new Error('job too narrow: ' + name + ' / ' + f.right + ', it needs ' + Math.ceil(lim - x));
    return part((f.id ? '<g id="' + f.id + '">' : '<g>') + '<rect class="hl' + (st === 'bad' ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="19"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.900"' + (st === 'wait' ? ' stroke-dasharray="8 6"' : '') + '/></g>' + s
      + '<text x="' + tx + '" y="' + r1(f.sub ? m - 5 : m + fs * .35) + '" style="font-size:' + fs + 'px;font-weight:650;fill:' + c[2] + '">' + name + '</text>' + (f.sub ? '<text x="' + tx + '" y="' + r1(m + 24) + '" style="font-size:21px;fill:' + c[2] + '">' + f.sub + '</text>' : '') + (f.right ? '<text x="' + (x + w - 18) + '" y="' + r1(m + 7.4) + '" text-anchor="end" style="font-size:21px;font-weight:600;fill:' + c[2] + '">' + f.right + '</text>' : '') + '</g>', KP(o));
  };
  J.life = function (x, y, w, name, list, f) { return list.map(function (q, i) { if (q[0] === 'end') return ''; var n = list[i + 1]; return J.card(x, y, w, name, q[0], { on: q[1], wait: q[2] || 0, now: q[4] || [], off: n ? (n[2] ? n[1] + n[2] : n[1]) : undefined }, Object.assign({}, f, { right: q[3] || '' })); }).join(''); };
  J.needs = function (a, b, o, f) {
    f = f || {}; var m = f.at || r1((a[0] + b[0]) / 2), dy = b[1] - a[1], q = Math.min(14, Math.abs(dy) / 2), g = dy > 0 ? 1 : -1, d = Math.abs(dy) < 2 ? 'M' + a[0] + ',' + a[1] + ' H' + (b[0] - 14) : 'M' + a[0] + ',' + a[1] + ' H' + (m - q) + ' q' + q + ',0 ' + q + ',' + g * q + ' V' + (b[1] - g * q) + ' q0,' + g * q + ' ' + q + ',' + g * q + ' H' + (b[0] - 14), w = f.word === undefined ? 'needs' : f.word, W = w ? k.tw2(w, 22, 650) + 26 : 0, wx = (m + b[0] - 8) / 2;
    return t.ar(d, [b[0], b[1]], Object.assign({ now: [] }, o), f.c || '#3F5C96', { w: 4, k: 1.4 }) + (w ? part('<rect class="own" x="' + r1(wx - W / 2) + '" y="' + (b[1] - 50) + '" width="' + r1(W) + '" height="36" rx="18" fill="#2F6FD8"/><text class="own" x="' + r1(wx) + '" y="' + (b[1] - 24.5) + '" text-anchor="middle" style="font-size:22px;font-weight:650;fill:#fff">' + w + '</text>', KP(Object.assign({}, o, { now: [] }))) : '');
  };
  J.time = function (x, w, max) {
    var M = { x: x, w: w, max: max }, X = M.X = function (m) { return r1(x + w * m / max); }, W = {};
    M.axis = function (y, o, f) { f = f || {}; var st = f.step || 5, s = '<path d="M' + x + ',' + y + ' H' + (x + w) + '" stroke="#8794AE" stroke-width="2.400" stroke-linecap="round"/>', tx = '', i; for (i = 0; i <= max; i += st) { s += '<path d="M' + X(i) + ',' + (y - 6) + ' v12" stroke="#8794AE" stroke-width="2.400" stroke-linecap="round"/>'; tx += text(X(i), y + 30, i || !f.unit ? i : '0 ' + f.unit, { a: i ? 'middle' : 'start', s: 'font-size:21px;font-weight:600;fill:#4A5670' }); } return part('<g class="own">' + s + '</g>' + tx, KP(Object.assign({ now: [] }, o))); };
    M.bar = function (id, y, h, name, a, b, st, o, f) {
      f = f || {}; var c = f.c || J.C[st || ''], x0 = X(a), bw = X(b) - x0 - 3, z = f.fs || 24, m = y + h / 2, out = f.out, s; W[id] = bw + 14; if (out === undefined && k.tw2(name, z, 650) + (st ? 48 : 20) > bw) throw new Error('bar too narrow: ' + name);
      s = '<rect class="hl' + (st === 'bad' ? ' hbad' : '') + '" x="' + (x0 - 5) + '" y="' + (y - 5) + '" width="' + r1(bw + 10) + '" height="' + (h + 10) + '" rx="15"/><g class="own"><rect x="' + x0 + '" y="' + y + '" width="' + r1(bw) + '" height="' + h + '" rx="' + Math.min(11, bw / 2) + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.900"/></g>' + (st && bw > 26 ? J.icon(out === undefined ? x0 + 25 : x0 + bw / 2, m, st, bw < 60 ? 1 : 1.15) : '') + (out === undefined ? text(x0 + (st ? 46 : 16), m + z * .35, name, { s: 'font-size:' + z + 'px;font-weight:650;fill:' + c[2] }) : '');
      if (id) s = '<clipPath id="' + id + 'c"><rect class="own" id="' + id + '" x="' + (x0 - 7) + '" y="' + (y - 7) + '" width="' + r1(bw + 14) + '" height="' + (h + 14) + '"/></clipPath><g clip-path="url(#' + id + 'c)">' + s + '</g>';
      return part(s, KP(o)) + (out ? part(text(out === 'up' ? x0 + bw / 2 : x0 + bw + 12, out === 'up' ? y - 12 : m + z * .35, name, { a: out === 'up' ? 'middle' : 'start', s: 'font-size:' + z + 'px;font-weight:650;fill:' + c[2] }), KP(Object.assign({}, o, { now: [] }))) : '');
    };
    M.grow = function (id, mv, at, ms) { if (!mv) { k.fly(id, false, [[0, [0, 0], 1]]); return; } k.fly(id, mv, [[0, [-W[id] - 4, 0], 1], [at, [-W[id], 0], 1, 'linear'], [at + ms, [0, 0], 1]]); };
    M.now = function (id, y1, y2, o, word) { var ww = word ? k.tw2(word, 21, 650) + 24 : 0; return part('<g id="' + id + '"><g class="own"><path d="M0,' + y1 + ' V' + y2 + '" stroke="#1F3A78" stroke-width="4" stroke-linecap="round"/>' + (word ? '<rect x="' + r1(-ww / 2) + '" y="' + (y1 - 34) + '" width="' + r1(ww) + '" height="34" rx="10" fill="#1F3A78"/><text x="0" y="' + (y1 - 9.500) + '" text-anchor="middle" style="font-size:21px;font-weight:650;fill:#fff">' + word + '</text>' : '<circle cx="0" cy="' + y1 + '" r="7" fill="#1F3A78"/>') + '</g></g>', KP(Object.assign({ now: [] }, o))); };
    M.nowTo = function (id, mv, start, keys) { var K = [[0, [X(start), 0], 1]], at = start; (keys || []).forEach(function (q) { K.push([q[0], [X(at), 0], 1, 'linear'], [q[0] + q[2], [X(q[1]), 0], 1]); at = q[1]; }); if (!mv) K = [[0, [X(at), 0], 1]]; k.fly(id, mv, K); };
    return M;
  };
})();
