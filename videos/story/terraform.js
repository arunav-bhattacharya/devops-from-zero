/* The big picture of Terraform: three things that stand at the same places in all steps. Made for d31, and ready for d32 to d35 (copy this file into the folder of the film, or put it into "shared" in cv.json).
     left    the file main.tf, what you want            k.tfFile, k.tfLine
     middle  the state, the notebook of Terraform       k.tfState, k.tfNote
     right   the real thing, here Docker                k.tfReal, k.tfBox, k.tfTag, k.tfImage, k.tfGhost
   Between two of them stands a mark: they agree or not   k.tfSame
   Above them is the place of the terminal (x 96, y 92, 800 wide, 298 high) and of the count at the right (x 916, 268 wide).
   A plan compares the three, line by line: k.tfPlan colours its signs, k.tfCount is its last line, k.tfSign is one sign, large.
   o = the options of part(): on, off, wait, now. Each function gives a finished part, and each changed value is two parts: the old one with `off`, the new one with `on`. */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, T20 = 'font-size:20px;font-weight:600';
  // the places: k.TF.X[0..2] the left edges of the three cards, W their width, Y and H their height; TY(i) = the middle of line i of the terminal above them
  var TF = k.TF = { X: [96, 466, 836], W: 348, Y: 408, H: 238, TX: 96, TW: 800, TOP: 92, TH: 298, CX: 916, CW: 268, TY: function (i) { return 157 + i * 30; }, C: { add: '#3F8F5F', change: '#B07A1E', destroy: '#B4553F' } };
  var mono = function (x, y, s, f) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '" style="font-size:20px;' + (f || '') + '">' + s + '</text>'; };

  // the signs of a plan in the terminal: k.tfPlan('+', ' name = "tea-shop"') gives the line with a coloured sign. '-/+' has two colours. A comment at its end is red: the third value
  var INK = { '+': '#6FD38F', '~': '#F0C75E', '-': '#F4937F' }, one = function (c) { return '<tspan fill="' + INK[c] + '" font-weight="700">' + c + '</tspan>'; };
  k.tfPlan = function (sign, s, red) { return (sign === '-/+' ? one('-') + '/' + one('+') : one(sign)) + s + (red ? '<tspan fill="#F4A79A">' + red + '</tspan>' : ''); };
  // one sign, large, in a round square: k.tfSign(960, 200, '~', { on: 3 }, 84). (x, y) = its middle, f = the size
  k.tfSign = function (x, y, sign, o, z, cap) {
    z = z || 84; var c = { '+': TF.C.add, '~': TF.C.change, '-': TF.C.destroy }[sign], q = z * .24, d = sign === '~' ? 'M' + (x - q * 1.15) + ',' + (y + q * .2) + ' q' + q * .58 + ',' + -q * 1.1 + ' ' + q * 1.15 + ',0 t' + q * 1.15 + ',0' : 'M' + (x - q) + ',' + y + ' h' + 2 * q + (sign === '+' ? ' M' + x + ',' + (y - q) + ' v' + 2 * q : '');
    return part('<rect class="hl" x="' + (x - z / 2 - 6) + '" y="' + (y - z / 2 - 6) + '" width="' + (z + 12) + '" height="' + (z + 12) + '" rx="' + (z * .26 + 6) + '"/><g class="own"><rect x="' + (x - z / 2) + '" y="' + (y - z / 2) + '" width="' + z + '" height="' + z + '" rx="' + z * .26 + '" fill="' + k.twoTone(c) + '"/><path d="' + d + '" fill="none" stroke="#fff" stroke-width="' + z * .1 + '" stroke-linecap="round" stroke-linejoin="round"/></g>' + (cap ? text(x, y + z / 2 + 30, cap, { a: 'middle', s: 'font-size:22px;font-weight:650' }) : ''), KP(o));
  };

  // 1. the file: a small editor. f.x, f.y, f.w, f.h: another place; f.title: another name
  k.tfFile = function (o, f) { f = f || {}; return t.ide(f.x || TF.X[0], f.y || TF.Y, f.w || TF.W, f.h || TF.H, f.title || 'main.tf', o, f.note === undefined ? 'What you want' : f.note); };
  // a line in it, i = 0 to 4 from the top. kind: 'add' (green, with its plus), 'bad' (red) or nothing
  k.tfLine = function (i, s, o, kind, f) {
    f = f || {}; var x = (f.x || TF.X[0]) + 6, y = (f.y || TF.Y) + 74 + i * (f.gap || 38), w = (f.w || TF.W) - 12, c = { add: ['#22382B', 'hadd', '+', '#6AAB73'], bad: ['#3F2A2B', 'hdel', '', ''] }[kind] || ['', 'hide', '', ''];
    return part((c[0] ? '<rect x="' + x + '" y="' + (y - 16) + '" width="' + w + '" height="32" rx="5" fill="' + c[0] + '"/>' : '') + '<rect class="hl ' + c[1] + '" x="' + x + '" y="' + (y - 16) + '" width="' + w + '" height="32" rx="5"/>' + (c[2] ? '<text class="mono ide" x="' + (x + 4) + '" y="' + (y + 7) + '" style="fill:' + c[3] + '">' + c[2] + '</text>' : '') + '<text class="mono ide" xml:space="preserve" x="' + (x + 20) + '" y="' + (y + 7) + '">' + s + '</text>', Object.assign({ cls: 'code dark' }, o));
  };

  // 2. the state: a page of a notebook with rings at its upper edge
  k.tfState = function (o, f) {
    f = f || {}; var x = f.x || TF.X[1], y = f.y || TF.Y, w = f.w || TF.W, h = f.h || TF.H, i, s = '', n = Math.floor((w - 40) / 28);
    for (i = 0; i < n; i++) s += '<path d="M' + (x + 26 + i * (w - 52) / (n - 1)) + ',' + (y - 7) + ' v15" stroke="#7D8CA8" stroke-width="4" stroke-linecap="round"/>';
    return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#FFFDF6" stroke="#B9A77C" stroke-width="1.6" filter="url(#lift)"/><g class="own">' + s + '</g>' + mono(x + 20, y + 38, 'terraform.tfstate', 'font-weight:700') + (f.note === 0 ? '' : text(x + w - 18, y + 38, f.note || 'State', { a: 'end', c: 'k', s: T20 })) + '<path class="own" d="M' + (x + 16) + ',' + (y + 52) + ' H' + (x + w - 16) + '" stroke="#D9CBA4" stroke-width="1.6"/>', KP(o));
  };
  // a row in it, i = 0 or 1: the name in the file, and below it the real id. c: 'bad' (red) or 'ok' (green) for the id
  k.tfNote = function (i, name, id, o, c, f) {
    f = f || {}; var x = f.x || TF.X[1], w = f.w || TF.W, y = (f.y || TF.Y) + 64 + i * 84;
    return part('<rect class="hl" x="' + (x + 8) + '" y="' + y + '" width="' + (w - 16) + '" height="74" rx="9"/>' + mono(x + 20, y + 29, name) + text(x + 20, y + 61, 'id', { c: 'k', s: 'font-size:20px' }) + mono(x + 50, y + 61, id, 'font-weight:700;' + (c === 'bad' ? 'fill:#A03E28' : c === 'ok' ? 'fill:#2B6B49' : '')), KP(o));
  };

  // 3. the real thing: Docker, as a place in which containers stand
  k.tfReal = function (o, f) { f = f || {}; var x = f.x || TF.X[2], y = f.y || TF.Y, w = f.w || TF.W, h = f.h || TF.H; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="22"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="#EFF5FF" stroke="#5B8BE0" stroke-width="2"/>' + k.whale(x + 32, y + 28, 36) + text(x + 58, y + 36, 'Docker', B), KP(o)); };
  // the image in its head, at the right
  k.tfImage = function (o, f) { f = f || {}; var x = (f.x || TF.X[2]) + (f.w || TF.W) - 16, y = f.y || TF.Y, w = k.tw2('nginx:1.28', 20, 600) + 44; return part('<rect class="hl" x="' + (x - w - 4) + '" y="' + (y + 6) + '" width="' + (w + 8) + '" height="42" rx="12"/>' + k.known('image', x - w + 18, y + 27, 30) + text(x, y + 34, 'nginx:1.28', { a: 'end', s: T20 }), KP(o)); };
  // the container: its name and its id. state: 'new' (green), 'dead' (red); with no id the plate has only the name. f.id: for a movement, f.pad: the free place at its sides, f.top: how far it stands below the head
  var PLACE = function (f) { f = f || {}; var p = f.pad || 20, w = (f.w || TF.W) - 2 * p; return [(f.x || TF.X[2]) + p, (f.y || TF.Y) + (f.top || 58), w, f.boxH || 106]; };
  var plate = function (q, name, id, state) { var w = Math.max(k.tw2(name, 24, 650), id ? id.length * 12 : 0) + 32, h = id ? 68 : 42, x = q[0] + (q[2] - w) / 2, y = q[1] + (q[3] - h) / 2, m = q[0] + q[2] / 2; return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#fff"/><text x="' + m + '" y="' + (y + 29) + '" text-anchor="middle" style="font-size:24px;font-weight:650;fill:' + (state === 'dead' ? '#8E3A26' : '#1F2A44') + '">' + name + '</text>' + (id ? '<text class="mono" x="' + m + '" y="' + (y + 56) + '" text-anchor="middle" style="font-size:20px">' + id + '</text>' : '') + '</g>'; };
  k.tfBox = function (name, id, o, state, f) { var q = PLACE(f), s = part('<g' + (f && f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (q[0] - 6) + '" y="' + (q[1] - 6) + '" width="' + (q[2] + 12) + '" height="' + (q[3] + 12) + '" rx="14"/>' + k.crate(q[0], q[1], q[2], q[3], '', { state: state, c: f && f.c }) + plate(q, name, id, state) + '</g>', KP(o)); return s; };
  // the free place where it will stand, with a broken line. s: a word in it
  k.tfGhost = function (o, s, bad, f) { var q = PLACE(f); return part('<rect class="own" x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="10" fill="#fff" fill-opacity=".6" stroke="' + (bad ? '#B4553F' : '#8EA3C6') + '" stroke-width="2.4" stroke-dasharray="9 8"/>' + (s ? text(q[0] + q[2] / 2, q[1] + q[3] / 2 + 8, s, { a: 'middle', c: bad ? 'badt' : 'k' }) : ''), KP(o)); };
  // a setting of the container, below it: i = 0 the port, 1 the restart rule. state: 'new' green, 'bad' red
  k.tfTag = function (i, s, o, state, f) {
    var q = PLACE(f), g = 10, w0 = 124, x = q[0] + (i ? w0 + g : 0), w = i ? q[2] - w0 - g : w0, y = q[1] + q[3] + 14, c = { 'new': ['#E6F4EA', '#3F8F5F'], bad: ['#F8E6E0', '#B4553F'] }[state] || ['#fff', '#9DB0CF'];
    if (k.tw2(s, 20, 600) + 12 > w) throw new Error('tag too narrow: ' + s);
    return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="50" rx="14"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="10" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"/>' + text(x + w / 2, y + 27, s, { a: 'middle', s: T20 }), KP(o));
  };

  // the mark between two of the three: i = 0 (file and state) or 1 (state and real thing). kind: 'ok' = they agree, 'bad' = they do not, 'look' = Terraform looks at both
  k.tfSame = function (i, kind, o, y) { var x = TF.X[i] + TF.W + 11; y = y || TF.Y + 26; var c = { ok: '#3F8F5F', bad: '#B4553F', look: '#2F6FD8' }[kind];
    return part('<g class="own"><circle cx="' + x + '" cy="' + y + '" r="24" fill="#fff"/><circle cx="' + x + '" cy="' + y + '" r="20" fill="' + k.twoTone(c) + '"/><path d="' + (kind === 'ok' ? 'M' + (x - 9) + ',' + (y + 1) + ' l6,6.500 l12,-14' : kind === 'bad' ? 'M' + (x - 7) + ',' + (y - 7) + ' l14,14 m0,-14 l-14,14' : 'M' + (x - 11) + ',' + y + ' h22 M' + (x - 6) + ',' + (y - 5) + ' l-5,5 l5,5 M' + (x + 6) + ',' + (y - 5) + ' l5,5 l-5,5') + '" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>', KP(o)); };

  // the last line of a plan as three numbers, one below the other: n = [add, change, destroy]. now: three lists, when each number lights up. f.x, f.y, f.w; f.h = 298 high; f.waits: three words at which the numbers come
  k.tfCount = function (n, o, now, f) {
    f = f || {}; var x = f.x || TF.CX, y = f.y || TF.TOP, w = f.w || TF.CW, h = f.h || TF.TH, H = (h - 54) / 3, s = part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>' + text(x + 22, y + 36, f.title || 'The plan', B) + '<path class="rule" d="M' + x + ',' + (y + 52) + ' H' + (x + w) + '"/>', KP(o));
    [['to add', TF.C.add], ['to change', TF.C.change], ['to destroy', TF.C.destroy]].forEach(function (q, i) { var cy = y + 54 + H * (i + .5), z = n[i] === 0;
      s += part('<rect class="hl" x="' + (x + 8) + '" y="' + (cy - H / 2 + 4) + '" width="' + (w - 16) + '" height="' + (H - 8) + '" rx="10"/><g class="own"><rect x="' + (x + 20) + '" y="' + (cy - 28) + '" width="56" height="56" rx="15" fill="' + (z ? '#E4E9F1' : k.twoTone(q[1])) + '"/><text x="' + (x + 48) + '" y="' + (cy + 11.5) + '" text-anchor="middle" style="font-size:32px;font-weight:700;fill:' + (z ? '#5A6884' : '#fff') + '">' + n[i] + '</text></g>' + text(x + 94, cy + 8, q[0], { s: 'font-weight:650' }), KP(Object.assign({}, o, { now: now && now[i] || [] }, f.waits ? { wait: f.waits[i] } : {}))); });
    return s;
  };
  // the terminal above the three (h: another height; 150 has place for three lines, and then for a row of cards below it at y 270). rows of it: t.cmd(k.TF.TX + 12, k.TF.TY(i), k.TF.TW - 24, ...)
  k.tfTerm = function (o, h) { return t.term(TF.TX, TF.TOP, TF.TW, h || TF.TH, 'Terminal', o); };
  k.tfOut = function (i, s, o, bad) { return t.cmd(TF.TX + 12, TF.TY(i), TF.TW - 24, s, o, bad); };
  k.tfType = function (id, i, s, o, at, ms) { return t.typ(id, TF.TX + 12, TF.TY(i), TF.TW - 24, s, o, at, ms); };
})();
