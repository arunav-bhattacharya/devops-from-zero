/* A right as one sentence with four fields: who | may, or may not | do what | with which thing. Each field has its own quiet colour, in English, in JSON and in the answer of AWS. Made for d81; d79, d80 and d83 can use it (KIT.rights).
   It needs lib.js, identity.js and known.js. (x, y) is the upper left corner. o = the options of part(): on, off, wait, now. i = the field, 0 to 3; 4 is the condition.

   R.C[i], R.N[i]                        the colour of a field, and its name
   R.arn(s)                              an ARN with its colons as they are typed
   R.field(i, x, y, w, words, o, f)      one field as a card: words = 'delete' or two lines. f.h: height (92), f.z: size of the letters (26), f.id: for a movement
   R.name(i, cx, y, o, words)            the small name below a field (its own words, if given)
   R.row(x, y, w, [words, ...], [o, ...], f)      the four cards in one row, w wide in all. It gives { s, X, W }: the drawing, and the place of each card. f as in R.field, f.gap (14)
   R.names(row, y, [o, ...])             the four small names below such a row
   R.frame(x, y, w, h, o, c)             one frame around the sentence, when it is complete
   R.line(i, x, y, w, n, html, o)        a line of code in an editor with the colour of its field at the left
   R.J                                   the pieces of JSON: J.k('Effect'), J.v('Allow'), J.pair(indent, 'Effect', 'Allow', ',')
   R.tie(row, i, x, y, o)                a thin line from card i of a row down to a place (x, y) of its code line
   R.paper(id, x, y, w, title, [[i, words], ...], o, f)      a policy as a small paper, one row for each field. a third value in a row = its own options, for a row that comes at its word (then the paper does not move), f.bar: the colour of its head. 58 + 42 for each row
   R.pill(i, x, y, w, words, o)          the English words beside a line of code, 34 high, y = its middle
   R.find(i, x, y, w, question, answer, o)        a field that the viewer finds in an answer of AWS: its question and its value, 88 high */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, I = k.ident, D = k.tokd, R = k.rights = {};
  R.C = ['#5B6FB0', '#3B8583', '#A5742B', '#8A5C9E', '#6E7686']; R.BG = ['#EEF1FA', '#E9F4F3', '#FAF3E6', '#F5EEF8', '#F1F3F7'];
  R.N = ['who', 'may, or may not', 'do what', 'with which thing', 'until when'];
  R.arn = I.arn;
  var A = function (v) { return Array.isArray(v) ? v : [v]; };
  R.field = function (i, x, y, w, s, o, f) {
    f = f || {}; var h = f.h || 92, z = f.z || 26, L = A(s), g = z * 1.24, y0 = y + h / 2 + 4 + z * .35 - (L.length - 1) * g / 2;
    L.forEach(function (q) { if (k.tw2(q, z, 650) + 20 > w) throw new Error('field too narrow: ' + q + ', it needs ' + Math.ceil(k.tw2(q, z, 650) + 20)); });
    return part((f.id ? '<g id="' + f.id + '">' : '<g>') + I.hl(x, y, w, h, 14) + '<g class="own">' + I.R(x, y, w, h, 14, R.BG[i], R.C[i], 2.2) + '<path d="M' + (x + 1) + ',' + (y + 13) + ' a12,12 0 0 1 12,-12 H' + (x + w - 13) + ' a12,12 0 0 1 12,12 Z" fill="' + R.C[i] + '"/></g>' + L.map(function (q, j) { return text(x + w / 2, y0 + j * g, q, { a: 'middle', s: 'font-size:' + z + 'px;font-weight:650' }); }).join('') + '</g>', KP(o));
  };
  R.name = function (i, cx, y, o, s) { return part('<text x="' + cx + '" y="' + y + '" text-anchor="middle" style="font-size:22px;font-weight:650;fill:' + R.C[i] + '">' + (s || R.N[i]) + '</text>', KP(Object.assign({ now: [] }, o))); };
  R.row = function (x, y, w, S, O, f) {
    f = f || {}; var g = f.gap === undefined ? 14 : f.gap, z = f.z || 26, need = S.map(function (s, i) { return Math.max(k.tw2(R.N[i], f.bare ? 1 : 22, 650), Math.max.apply(null, A(s).map(function (q) { return k.tw2(q, z, 650); })) + 30); }), sum = need.reduce(function (a, b) { return a + b; }, 0), rest = (w - 3 * g - sum) / 4, X = [], W = [], s = '';
    if (rest < 0) throw new Error('row too narrow, it needs ' + Math.ceil(sum + 3 * g));
    S.forEach(function (q, i) { X.push(x); W.push(need[i] + rest); s += R.field(i, x, y, W[i], q, O[i], Object.assign({}, f, { id: f.id ? f.id + i : 0 })); x += W[i] + g; });
    return { s: s, X: X, W: W, y: y, h: f.h || 92 };
  };
  R.names = function (r, y, O) { return O.map(function (o, i) { return R.name(i, r.X[i] + r.W[i] / 2, y, o); }).join(''); };
  R.frame = function (x, y, w, h, o, c) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="20" fill="none" stroke="' + (c || '#4F8AEA') + '" stroke-width="4"/>', KP(Object.assign({ now: [] }, o))); };
  R.J = { k: function (s) { return D.f('"' + s + '"'); }, v: function (s) { return D.s('"' + I.arn(s) + '"'); }, pair: function (n, a, b, end) { return ' '.repeat(n) + R.J.k(a) + ': ' + (Array.isArray(b) ? '[' + b.map(R.J.v).join(', ') + ']' : R.J.v(b)) + (end || ''); } };
  R.line = function (i, x, y, w, n, s, o) { return t.src(x, y, w, n, s, o) + part('<rect class="own" x="' + (x + 38) + '" y="' + (y - 13) + '" width="6" height="26" rx="3" fill="' + ['#8FA3E6', '#5FC2BE', '#E0A84E', '#C292DA'][i] + '"/>', KP(Object.assign({}, o, { now: [] }))); };
  R.tie = function (r, i, x, y, o) { var cx = r.X[i] + r.W[i] / 2, y0 = r.y + r.h + 4, m = (y0 + y) / 2; return part('<path class="own" d="M' + cx + ',' + y0 + ' C' + cx + ',' + m + ' ' + x + ',' + m + ' ' + x + ',' + y + '" fill="none" stroke="' + R.C[i] + '" stroke-width="3.400" stroke-linecap="round"/>', Object.assign({ cls: 'draw keep', now: [] }, o)); };
  R.paper = function (id, x, y, w, title, rows, o, f) {
    f = f || {}; var h = 58 + rows.length * 42 + 6, c = f.bar || '#5F7393';
    var row = function (r, j) { var v = y + 52 + j * 42; if (k.tw2(r[1], 22, 600) + 46 > w) throw new Error('paper too narrow: ' + r[1]); return '<rect class="hl" x="' + (x + 6) + '" y="' + v + '" width="' + (w - 12) + '" height="40" rx="8"/><g class="own"><rect x="' + (x + 14) + '" y="' + (v + 6) + '" width="7" height="28" rx="3.500" fill="' + R.C[r[0]] + '"/></g>' + text(x + 32, v + 28, r[1], { s: 'font-size:22px;font-weight:600' }); };
    return part('<g id="' + id + '">' + I.hl(x, y, w, h, 12) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/><g class="own">' + I.R(x, y, w, h, 12, '#fff', c, 2) + '<path d="M' + x + ',' + (y + 44) + ' V' + (y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + w - 12) + ' a12,12 0 0 1 12,12 V' + (y + 44) + ' Z" fill="' + c + '"/></g><text class="onb" x="' + (x + 16) + '" y="' + (y + 30) + '" style="font-size:22px;font-weight:650;fill:#fff">' + title + '</text>'
      + rows.map(function (r, j) { return r[2] ? '' : row(r, j).replace(/<rect class="hl"[^>]*>/, ''); }).join('') + '</g>', KP(o)) + rows.map(function (r, j) { return r[2] ? part(row(r, j), KP(r[2])) : ''; }).join('');
  };
  R.pill = function (i, x, y, w, s, o) { return part('<g class="own">' + I.R(x, y - 18, w, 36, 10, R.BG[i], R.C[i], 2) + '</g>' + text(x + w / 2, y + 7.5, s, { a: 'middle', s: 'font-size:21px;font-weight:650' }), KP(Object.assign({ now: [] }, o))); };
  R.find = function (i, x, y, w, q, a, o) { return part(I.hl(x, y, w, 88, 12) + '<g class="own">' + I.R(x, y, w, 88, 12, R.BG[i], R.C[i], 2.2) + '</g><text x="' + (x + 18) + '" y="' + (y + 34) + '" style="font-size:22px;font-weight:650;fill:' + R.C[i] + '">' + q + '</text><text class="mono" x="' + (x + 18) + '" y="' + (y + 67) + '" style="font-size:21px;font-weight:600">' + a + '</text>', KP(o)); };
})();
