/* The image as a stack of layers, its label (the tag) and its fingerprint (the digest), and where images stand: a registry and a server. First made for d18; d19 and d22 can copy this file as it is (it needs only the shared files).
   o = the options of part() (on, off, wait, now). (x, y) = the upper left corner if nothing else is said. kind = the colour of a layer or of an image, always the same: k.IMG
   Names that end with D are only a drawing (for an inner group); the same name without D is a finished part with an id, so that it can move.

   k.IMG                                  the colours: base (the Linux and Python below), app (the steps of Nina), 79 and 89 (the two price rules), 12 (the version after them), photo (a large file that is not needed), hide (a step that only hides), key (a password)
   k.layerD(x, y, w, h, kind, text, right, f)   one layer: a flat plate with its name, and at the right its size. f.mono: the font of the code, f.fs: size of the text (22), f.n: so many plates in place of one (the base has 4: its name then stands at the left; with 2, the name is on the upper one)
   k.layer(id, x, y, w, h, kind, text, right, o, f)
   Known tiles that come with this file: registry, server, tag, digest (k.known, k.duoI)
   k.stack(x, y, w, rows, f)              a large stack with names. rows from the TOP to the bottom: [{ k: kind, t: text, r: right, o: options, id: id, n: thin plates, h: height, f: more for layerD }]. f.h: the height of a layer (52), f.gap (6). It gives { s, y: [upper edges], h }
   k.imgD(x, y, w, h, kind, f)            an image, small: a package with its seven layers. The upper one is the price rule, with 79 or 89 in it. f.word: another word, f.state 'off': grey, f.fs: size of the number, f.open: 1 = the price rule is missing
   k.img(id, x, y, w, h, kind, o, f)
   k.tagD(x, y, text, f)                  a paper label on a string: the tag. Its point and its hole are at the left. f.state: 'bad' | 'ok' | 'off', f.h: height (38), f.to: [x, y] = where its string ends. k.tagW(text, f) = its width
   k.label18(id, x, y, text, o, f)        the label as a part, so it can move to another image
   k.printD(x, y, z, which, c)            a fingerprint, z high, (x, y) = its middle. which: 1 or 2, two different persons
   k.digestD(x, y, w, text, f)            the digest: a metal plate with screws and the sign of a fingerprint (from 90 high: the full print of k.printD). It is fixed to its image and never moves. f.kind: the colour of its image, f.h (38)
   k.digest(id, x, y, w, text, o, f)
   k.storeD(x, y, w, h, name, f)          a registry: a cabinet with a name and shelves. f.shelves: [y, ...] the upper edge of each board, f.sub: small words at the right of the head
   k.store(id, x, y, w, h, name, o, f)
   k.srv(id, x, y, w, h, name, o, f)      a server as a rack, as a part. f.inner: more drawing in it
   k.runD(x, y, w, h, kind, f)            the container of the shop that runs from an image: its name, and the price as the shop says it. f.state: 'off'
   k.run18(id, x, y, w, h, kind, o, f) */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, f1 = function (v) { return Math.round(v * 10) / 10; };
  var C = k.IMG = { base: '#66789A', app: '#3F6BA8', 79: '#2B857E', 89: '#94467A', 12: '#2F6FD8', photo: '#7D86A8', hide: '#46536C', key: '#B4553F', off: '#9AA5B8' };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r + 7) + '"/>'; };
  if (k.known.names.indexOf('registry') < 0 && !k.SIGN.registry) k.known.add('registry', 'Registry', '#3C5A8C', '<g transform="scale(.66) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2.500v19M21 2.500v19M3 11h18M3 20.500h18"/><rect x="6.500" y="5.500" width="4.600" height="5.500"/><rect x="13.200" y="4" width="4.600" height="7"/><rect x="9.500" y="14.500" width="6" height="6"/></g>');
  if (!k.SIGN.server) k.known.add('server', 'Server', '#4E6286', '<g transform="scale(.66) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01M12 7h5M12 17h5"/></g>');

  if (!k.SIGN.tag) k.known.add('tag', 'Tag', '#2F6FD8', '<g transform="scale(.66) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.420 0l6.580-6.580a2.426 2.426 0 0 0 0-3.420z"/><circle cx="7.500" cy="7.500" r="1" fill="#fff"/></g>');
  if (!k.SIGN.digest) k.known.add('digest', 'Digest', '#46536C', '<g transform="scale(.64) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10a2 2 0 0 0-2 2c0 1.020-.1 2.510-.26 4M14 13.120c0 2.380 0 6.380-1 8.880M17.290 21.020c.12-.6.43-2.300.5-3.020M2 12a10 10 0 0 1 18-6M2 16h.01M21.800 16c.2-2 .131-5.354 0-6M5 19.500C5.500 18 6 15 6 12a6 6 0 0 1 .34-2M8.650 22c.21-.66.45-1.320.57-2M9 6.800a6 6 0 0 1 9 5.200v2"/></g>');
  var plate = function (x, y, w, h, c) { var r = Math.min(8, h / 3); return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + f1(r) + '" fill="' + k.twoTone(c) + '"/>' + (h > 14 ? '<path d="M' + f1(x + r + 2) + ',' + f1(y + 2.2) + ' H' + f1(x + w - r - 2) + '" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>' : ''); };
  k.layerD = function (x, y, w, h, kind, a, b, f) {
    f = f || {}; var c = f.c || C[kind] || kind, n = f.n || 1, g = 4, hh = (h - (n - 1) * g) / n, i, s = '<g class="own">', fs = f.fs || 22, ty = f1(y + h / 2 + fs * .35);
    if (n > 2) { var bw = Math.max(a ? k.tw2(a, fs, 650) + 40 : 0, 0), rw = b ? k.tw2(b, fs, 700) + 40 : 0; if (a) s += plate(x, y, bw, h, c); for (i = 0; i < n; i++) s += plate(x + (a ? bw + g : 0), y + i * (hh + g), w - (a ? bw + g : 0) - (b ? rw + g : 0), hh, c); if (b) s += plate(x + w - rw, y, rw, h, c); }
    else { for (i = 0; i < n; i++) s += plate(x, y + i * (hh + g), w, hh, c); if (n === 2) ty = f1(y + hh / 2 + fs * .35); }
    if (a) s += '<text' + (f.mono ? ' class="mono"' : '') + ' x="' + (x + 20) + '" y="' + ty + '" style="font-size:' + fs + 'px;font-weight:650;fill:#fff">' + a + '</text>';
    if (b) s += '<text x="' + (x + w - 20) + '" y="' + ty + '" text-anchor="end" style="font-size:' + fs + 'px;font-weight:700;fill:#fff">' + b + '</text>';
    return s + '</g>';
  };
  k.layer = function (id, x, y, w, h, kind, a, b, o, f) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + hl(x, y, w, h, 8) + k.layerD(x, y, w, h, kind, a, b, f) + '</g>', KP(o)); };
  k.stack = function (x, y, w, rows, f) {
    f = f || {}; var s = [], Y = [], c = y; rows.forEach(function (r) { var h = r.h || f.h || 52; Y.push(c); s.push(k.layer(r.id, x, c, w, h, r.k, r.t, r.r, r.o, Object.assign({ n: r.n, mono: f.mono }, r.f))); c += h + (f.gap || 6); });
    return { s: s.reverse().join(''), y: Y, h: c - y - (f.gap || 6) };
  };
  k.imgD = function (x, y, w, h, kind, f) {
    f = f || {}; var off = f.state === 'off', c = off ? C.off : C[kind], p = 7, top = f1(h * .44), n = 6, g = h < 100 ? 2.5 : 3.5, y1 = y + p + top + g, hh = (y + h - p - y1 - (n - 1) * g) / n, i, s = '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" stroke="' + c + '" stroke-width="2.200"/>' + (f.open ? '<rect x="' + (x + p + 1) + '" y="' + (y + p + 1) + '" width="' + (w - 2 * p - 2) + '" height="' + (top - 2) + '" rx="7" fill="#fff" stroke="#8794AE" stroke-width="2" stroke-dasharray="7 6"/>' : plate(x + p, y + p, w - 2 * p, top, c));
    for (i = 0; i < n; i++) s += '<rect x="' + (x + p) + '" y="' + f1(y1 + i * (hh + g)) + '" width="' + (w - 2 * p) + '" height="' + f1(hh) + '" rx="' + f1(Math.min(3, hh / 2)) + '" fill="' + (off ? '#C3CBD9' : i < 2 ? C.app : C.base) + '"/>';
    var fs = f.fs || Math.min(top * .74, 40); return s + '<text x="' + f1(x + w / 2) + '" y="' + f1(y + p + top / 2 + fs * .355) + '" text-anchor="middle" style="font-size:' + f1(fs) + 'px;font-weight:700;fill:#fff">' + (f.open ? '' : f.word || kind) + '</text></g>';
  };
  k.img = function (id, x, y, w, h, kind, o, f) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + hl(x, y, w, h, 12) + k.imgD(x, y, w, h, kind, f) + '</g>', KP(o)); };

  var TAG = { '': ['#FFFFFF', '#2F6FD8', '#1F2A44'], bad: ['#FBE9E3', '#B4553F', '#8E3A26'], ok: ['#E3F1EA', '#3F8F5F', '#1F5B3E'], off: ['#EEF1F6', '#9AA5B8', '#5A6884'] };
  k.tagW = function (s, f) { var z = f && f.fs || 21; return f1(s.length * z * .6 + 50); };
  k.tagD = function (x, y, s, f) {
    f = f || {}; var h = f.h || 38, w = k.tagW(s, f), c = TAG[f.state || ''], z = f.fs || 21, m = y + h / 2, a = h * .36;
    return '<g class="own">' + (f.to ? '<path d="M' + f1(x + 19) + ',' + f1(m) + ' Q' + f1((x + 19 + f.to[0]) / 2) + ',' + f1(Math.max(m, f.to[1]) + 10) + ' ' + f.to[0] + ',' + f.to[1] + '" fill="none" stroke="' + c[1] + '" stroke-width="2.600" stroke-linecap="round"/><circle cx="' + f.to[0] + '" cy="' + f.to[1] + '" r="4" fill="' + c[1] + '"/>' : '') + '<path d="M' + f1(x + a + 3) + ',' + y + ' H' + f1(x + w - 7) + ' a7,7 0 0 1 7,7 V' + f1(y + h - 7) + ' a7,7 0 0 1 -7,7 H' + f1(x + a + 3) + ' q-3,0 -5,-2.500 L' + f1(x + 1.5) + ',' + f1(m + 4) + ' q-2.500,-4 0,-8 L' + f1(x + a - 2) + ',' + f1(y + 2.5) + ' q2,-2.500 5,-2.500 Z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.400" stroke-linejoin="round"/><circle cx="' + f1(x + 19) + '" cy="' + f1(m) + '" r="5" fill="#fff" stroke="' + c[1] + '" stroke-width="2.200"/><text class="mono" x="' + (x + 34) + '" y="' + f1(m + z * .35) + '" style="font-size:' + z + 'px;font-weight:650;fill:' + c[2] + '">' + s + '</text></g>';
  };
  k.label18 = function (id, x, y, s, o, f) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + hl(x, y, k.tagW(s, f), f && f.h || 38, 9) + k.tagD(x, y, s, f) + '</g>', KP(o)); };

  // a finger from the front, cut by its outline: rings around one point (1), or waves that rise and fall (2)
  k.printD = function (x, y, z, which, c) {
    var i, s = '', q = z / 100, id = 'fp' + (k.FPN = (k.FPN || 0) + 1);
    if (which === 2) for (i = 0; i < 11; i++) { var Y = -44 + i * 10.5, b = 26 - i * 1.2; s += '<path d="M-42,' + f1(Y + b * .6) + ' C-18,' + f1(Y + b * .6) + ' -14,' + f1(Y - b * .55) + ' 2,' + f1(Y - b * .55) + ' S20,' + f1(Y + b * .5) + ' 42,' + f1(Y + b * .3) + '"/>'; }
    else { for (i = 0; i < 6; i++) s += '<ellipse cx="0" cy="' + (-4 + i * .6) + '" rx="' + (4 + i * 6.4) + '" ry="' + (6 + i * 8) + '"' + (i % 2 ? ' stroke-dasharray="' + (44 + i * 22) + ' 9"' : '') + '/>'; s += '<path d="M-40,50 q40,-26 80,0"/>'; }
    return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + f1(q * 100) / 100 + ')"><clipPath id="' + id + '"><rect x="-36" y="-50" width="72" height="100" rx="36"/></clipPath><g clip-path="url(#' + id + ')" fill="none" stroke="' + (c || '#1F2A44') + '" stroke-width="' + (z < 40 ? 6.5 : 4.4) + '" stroke-linecap="round">' + s + '</g></g>';
  };
  k.digestD = function (x, y, w, s, f) {
    f = f || {}; var h = f.h || 38, c = C[f.kind] || '#46536C', z = f.fs || 20; if (f.state === 'off') c = '#5A6884';
    return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + k.grad(['#F7F9FC', '#DDE4EE']) + '" stroke="' + c + '" stroke-width="2"/>' + (f.screws === 0 ? '' : [[8, 8], [w - 8, 8], [8, h - 8], [w - 8, h - 8]].map(function (q) { return '<circle cx="' + (x + q[0]) + '" cy="' + (y + q[1]) + '" r="2.200" fill="#8794AE"/>'; }).join('')) + '</g>' + (h > 90 ? k.printD(x + 70, y + h / 2, h * .7, f.which || kindNo(f.kind), c) : k.known.sign('digest', x + 12 + h * .29, y + h / 2, h * .62, c)) + '<text class="mono own" x="' + f1(x + (h > 90 ? 128 : 22 + h * .6)) + '" y="' + f1(y + h / 2 + z * .35) + '" style="font-size:' + z + 'px;font-weight:650;fill:#1F2A44">' + s + '</text>';
  };
  function kindNo(q) { return String(q) === '89' ? 2 : 1; }
  k.digest = function (id, x, y, w, s, o, f) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + hl(x, y, w, f && f.h || 38, 6) + k.digestD(x, y, w, s, f) + '</g>', KP(o)); };

  k.storeD = function (x, y, w, h, name, f) {
    f = f || {}; var c = '#3C5A8C';
    return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + k.grad(['#E4EBF6', '#C6D3E8']) + '" stroke="#7F95BB" stroke-width="1.800"/><rect x="' + (x + 12) + '" y="' + (y + 50) + '" width="' + (w - 24) + '" height="' + (h - 62) + '" rx="8" fill="#F7FAFE" stroke="#7F95BB" stroke-width="1.400"/>'
      + (f.shelves || []).map(function (q) { return '<rect x="' + (x + 12) + '" y="' + q + '" width="' + (w - 24) + '" height="9" fill="#AFC0DC"/><path d="M' + (x + 12) + ',' + (q + 9) + ' h' + (w - 24) + '" stroke="#7F95BB" stroke-width="1.400"/>'; }).join('') + '</g>' + k.known('registry', x + 30, y + 26, 34) + text(x + 56, y + 34, name, { s: 'font-size:' + (f.fs || 23) + 'px;font-weight:650' }) + (f.sub ? '<text class="' + (f.mono === 0 ? '' : 'mono') + '" x="' + (x + w - 18) + '" y="' + (y + 33) + '" text-anchor="end" style="font-size:20px">' + f.sub + '</text>' : '');
  };
  k.store = function (id, x, y, w, h, name, o, f) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + hl(x, y, w, h, 14) + k.storeD(x, y, w, h, name, f) + '</g>', KP(o)); };
  k.srv = function (id, x, y, w, h, name, o, f) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + hl(x, y, w, h, 16) + '<g transform="translate(' + x + ' ' + y + ')">' + k.rack(w, h, f && f.state || '', name) + '</g>' + (f && f.inner || '') + '</g>', KP(o)); };
  k.runD = function (x, y, w, h, kind, f) {
    f = f || {}; var m = y + 46 + (h - 60) / 2, z = f.fs || Math.min(44, h * .26);
    return k.nbCrate(x, y, w, h, 'nailbox', 'nailbox', { state: f.state }) + '<text class="own" x="' + (x + w / 2) + '" y="' + f1(m + z * .12) + '" text-anchor="middle" style="font-size:' + f1(z) + 'px;font-weight:700;fill:' + C[kind] + '">' + (f.word || kind) + '</text><text class="own" x="' + (x + w / 2) + '" y="' + f1(m + z * .12 + 27) + '" text-anchor="middle" style="font-size:22px;font-weight:600;fill:#34456B">euros</text>';
  };
  k.run18 = function (id, x, y, w, h, kind, o, f) { return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + hl(x, y, w, h, 9) + k.runD(x, y, w, h, kind, f) + '</g>', KP(o)); };
})();
