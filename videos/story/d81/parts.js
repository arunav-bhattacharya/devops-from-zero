/* What only this film has (k.d81): the bucket with its two folders, the badge of the role, the remote control, the script card, the lines of the policy files */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, I = k.ident, D = k.tokd, Rt = k.rights, J = Rt.J, d = k.d81 = {}, OK = '#3F8F5F', BAD = '#B4553F';
  d.DIR = 'invoice-counter'; d.TT = 'practice (moto)';
  d.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  d.GR = function (q) { return '<tspan fill="#7FD3A2">' + q + '</tspan>'; }; d.BL = function (q) { return '<tspan fill="#7CC4F2">' + q + '</tspan>'; };
  d.big = function (x, y, s, o, z, c) { return part(text(x, y, s, { a: 'middle', s: 'font-size:' + (z || 28) + 'px;font-weight:650' + (c ? ';fill:' + c : '') }), KP(o)); };
  // lines in a terminal: [[text, options, bad], ...], 33 apart
  d.lines = function (x, y, w, L, g) { return L.map(function (q, i) { return q ? t.cmd(x, y + i * (g || 33), w, q[0], q[1], q[2]) : ''; }).join(''); };
  // the bucket from the front, open, with the folders invoices and lists. f.files, f.list: when the twelve files and the paper names.txt are there: options, or a list of options. f.long: the names are 2025-01, or 01. f.inv, f.lists: the options of a folder. f.name 0: no name
  //   d.geo(x, y, w, h) = { a: [x, y, w, h] of invoices, b: of lists, file(i, long): [x, y, w, h], paper: [x, y, w, h] }
  d.geo = function (x, y, w, h) { var fw = w - 72 - 14, lw = Math.max(128, fw * .34), a = [x + 36, y + 46, fw - lw, h - 104], b = [x + 36 + fw - lw + 14, y + 46, lw, h - 104]; return { a: a, b: b, paper: [b[0] + b[2] / 2 - 60, b[1] + 42 + (b[3] - 42) / 2 - 24, 120, 48],
    file: function (i, long) { var c = long ? 3 : 4, r = 12 / c, gw = (a[2] - 20) / c, gh = (a[3] - 54) / r; return [a[0] + 10 + i % c * gw + 3, a[1] + 49 + Math.floor(i / c) * gh + 2, gw - 6, gh - 5]; } }; };
  d.sheet = function (x, y, w, h, s, c) { return '<g class="own">' + I.R(x, y, w, h, 5, c ? c[0] : '#fff', c ? c[1] : '#7F9CC4', 1.6) + '</g><text class="mono" x="' + (x + w / 2) + '" y="' + (y + h / 2 + 7) + '" text-anchor="middle" style="font-size:20px' + (c && c[2] ? ';fill:' + c[2] : '') + '">' + s + '</text>'; };
  d.files = function (g, long, o, c) { var s = '', i; for (i = 0; i < 12; i++) { var q = g.file(i, long), n = (i < 9 ? '0' : '') + (i + 1); s += d.sheet(q[0], q[1], q[2], q[3], (long ? '2025-' : '') + n, c); } return part(s, KP(Object.assign({ now: [] }, o))); };
  d.list = function (g, o, id) { var p = g.paper; return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + I.hl(p[0], p[1], p[2], p[3], 7) + d.sheet(p[0], p[1], p[2], p[3], 'names.txt', ['#E8F0FC', '#4F7FC4']) + '</g>', KP(o)); };
  d.bucket = function (x, y, w, h, o, f) {
    f = f || {}; var g = d.geo(x, y, w, h), e = 20, c = '#3F7F5A', all = function (v) { return v === undefined ? [o] : v ? [].concat(v) : []; }, s = '';
    s += part(I.hl(x, y - 6, w, h + 10, 22) + '<g class="own"><path d="M' + x + ',' + (y + 14) + ' L' + (x + e) + ',' + (y + h - 16) + ' q2,16 20,16 H' + (x + w - e - 20) + ' q18,0 20,-16 L' + (x + w) + ',' + (y + 14) + ' Z" fill="#DCEBE2" stroke="' + c + '" stroke-width="2.800" stroke-linejoin="round"/><path d="M' + (x + e - 3) + ',' + (y + h - 48) + ' L' + (x + e) + ',' + (y + h - 16) + ' q2,16 20,16 H' + (x + w - e - 20) + ' q18,0 20,-16 L' + (x + w - e + 3) + ',' + (y + h - 48) + ' Z" fill="' + k.twoTone('#5C9A78') + '"/>' + I.R(x - 10, y, w + 20, 26, 13, k.twoTone('#5C9A78'), c, 2.4) + '</g>' + (f.name === 0 ? '' : '<text class="onb mono" x="' + (x + w / 2) + '" y="' + (y + h - 16) + '" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">bookshop-invoices</text>'), KP(Object.assign({ now: [] }, o, f.o)));
    s += d.fold(g.a[0], g.a[1], g.a[2], g.a[3], 'invoices', Object.assign({ now: [] }, o, f.inv)) + d.fold(g.b[0], g.b[1], g.b[2], g.b[3], 'lists', Object.assign({ now: [] }, o, f.lists));
    all(f.files).forEach(function (q) { s += d.files(g, f.long, q); }); (f.list ? [].concat(f.list) : []).forEach(function (q) { s += d.list(g, q); });
    return s;
  };
  // a folder with a short tab, because the folders of the bucket can be narrow
  d.fold = function (x, y, w, h, name, o) { var c = ['#E9F0FB', '#8DA3C4', '#CBDAF1'], tw = k.tw2(name, 22, 650) + 30; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="20"/><g class="own"><path d="M' + x + ',' + (y + 60) + ' V' + (y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + tw - 12) + ' a12,12 0 0 1 12,12 V' + (y + 32) + ' H' + (x + w - 12) + ' a12,12 0 0 1 12,12 V' + (y + 60) + ' Z" fill="' + c[2] + '" stroke="' + c[1] + '" stroke-width="1.600"/><rect x="' + x + '" y="' + (y + 40) + '" width="' + w + '" height="' + (h - 40) + '" rx="12" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.600"/></g>' + text(x + 15, y + 28, name, { s: 'font-size:22px;font-weight:650' }), KP(o)); };
  // a mark in the middle of a folder: 'Empty' and so on
  d.mark = function (r, s, o, bad) { var w = k.tw2(s, 23, 650) + 32, x = r[0] + r[2] / 2, y = r[1] + 42 + (r[3] - 42) / 2; return part('<g class="own">' + I.R(x - w / 2, y - 23, w, 46, 11, bad ? '#FBE4DC' : '#E3F1E8', bad ? BAD : OK, 2) + '</g>' + text(x, y + 8, s, { a: 'middle', s: 'font-size:23px;font-weight:650' }), KP(Object.assign({ now: [] }, o))); };
  // the badge of the role: a holder with a clip, 104 high
  d.badge = function (x, y, w, o, f) { f = f || {}; var m = x + w / 2; return part((f.id ? '<g id="' + f.id + '">' : '<g>') + I.hl(x, y - 18, w, 122, 18) + '<g class="own">' + I.R(m - 26, y - 18, 52, 30, 8, '#8FA2BF', '#5F7393', 1.8) + I.R(m - 12, y - 10, 24, 8, 4, '#fff') + I.R(x, y, w, 104, 18, '#5B6FB0', '#46568C', 2.4) + '</g>' + k.known('role', x + 50, y + 54, 58, { c: '#46568C' }) + '<text class="onb" x="' + (x + 92) + '" y="' + (y + 46) + '" style="font-size:22px;font-weight:600;fill:#E1E7F8">The role</text><text class="onb" x="' + (x + 92) + '" y="' + (y + 80) + '" style="font-size:29px;font-weight:700;fill:#fff">counter</text></g>', KP(o)); };
  // an empty place for a policy on the badge
  d.empty = function (x, y, w, h, s, o) { return part('<g class="own">' + I.R(x, y, w, h, 12, '#F6F8FC', '#8EA3C6', 2.2, '9 8') + '</g>' + text(x + w / 2, y + h / 2 + 8, s, { a: 'middle', c: 'k', s: 'font-size:23px' }), KP(o)); };
  // a plain card with a sign, a head and a line; h = its height
  d.card = function (x, y, w, h, o, inner, c) { return part(I.hl(x, y, w, h, 16) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16"/>' + (c ? '<g class="own">' + I.R(x, y, w, h, 16, c[0], c[1], 2.2) + '</g>' : '') + (inner || ''), KP(o)); };
  d.GOOD = ['#EDF6F0', OK]; d.RED = ['#FBEDE8', BAD]; d.PALE = ['#F6F8FC', '#A9B9D6'];
  // the remote control, w x h: five groups with twenty buttons each and one wide button "delete all". It gives { s, group(i): [x, y, w, h], wide: [...], x0 } as svg with no words, so that the panel and a step can write them in their own font
  d.NAMES = ['list', 'write', 'delete', 'users', 'servers'];
  d.remote = function (x, y, w, h, f) {
    f = f || {}; var lw = f.lw || 86, bx = x + 16 + lw, cols = 10, bw = (w - 32 - lw) / cols, top = y + 92, gh = (h - 92 - 18) / 5, bh = Math.min(26, (gh - 14) / 2), s = '', i, j, INK = '#24345A';
    s += I.R(x, y, w, h, 30, '#DCE6F6', INK, 1.8) + I.R(x + w / 2 - 20, y - 9, 40, 9, 3, '#46536E');
    for (i = 0; i < 5; i++) for (j = 0; j < 20; j++) { var need = (i === 0 && j === 0) || (i === 1 && j === 0) || (i === 2 && j === 0); s += I.R(bx + j % 10 * bw + 2, top + i * gh + 5 + Math.floor(j / 10) * (bh + 4), bw - 4, bh, 4, need && f.need ? '#2E5FB4' : '#fff', INK, 1.1); }
    return { s: s, group: function (n) { return [x + 14, top + n * gh, w - 28, gh - 4]; }, wide: [x + 18, y + 20, w - 36, 54], bx: bx, bw: bw, bh: bh };
  };
  // the cover of the remote control with its three free buttons: { s, b: [[x, y, w, h], ...] }
  d.cover = function (x, y, w, h) { var g = (h - 92 - 34) / 3, b = [0, 1, 2].map(function (i) { return [x + 34, y + 98 + i * g, w - 68, g - 16]; }), s = I.R(x - 7, y + 76, w + 14, h - 80, 22, '#F4F7FC', '#24345A', 1.8) + [[x + 9, y + 92], [x + w - 9, y + 92], [x + 9, y + h - 20], [x + w - 9, y + h - 20]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4.500" fill="#BFD0EE" stroke="#24345A" stroke-width="1.200"/>'; }).join(''); return { s: s, b: b }; };
  d.THREE = ['list', 'write a list', 'delete a list'];
  // the lines of the files of the lab
  var B = 'arn:aws:s3:::bookshop-invoices', st = function (e, a, r, end) { return ['    {', J.pair(6, 'Effect', e, ','), J.pair(6, 'Action', a, ','), J.pair(6, 'Resource', r), '    }' + (end || '')]; }, file = function (a) { return ['{', J.pair(2, 'Version', '2012-10-17', ','), '  ' + J.k('Statement') + ': ['].concat(a, ['  ]', '}']); };
  d.ARN = B; d.ONE = file(st('Allow', 's3:DeleteObject', B + '/lists/*')); d.ALL = file(st('Allow', '*', '*')); d.COUNTER = file(st('Allow', 's3:ListBucket', B, ',').concat(st('Allow', ['s3:PutObject', 's3:DeleteObject'], B + '/lists/*')));
  // the script: line 2 is new after the repair, and the last line has its letter back
  var v = function (s) { return D.p(s); }, q = function (s) { return D.s(s); };
  d.SCRIPT = [D.c('#!/bin/bash'), D.k('export') + ' AWS_PROFILE=counter', 'BUCKET=s3://bookshop-invoices', 'LISTS=lists', '', 'aws s3 ls ' + q('"') + v('$BUCKET') + q('/invoices/"') + ' --recursive > names.txt', 'aws s3 cp names.txt ' + q('"') + v('$BUCKET') + q('/') + v('$LISTS') + q('/names.txt"') + ' --only-show-errors', D.k('echo') + ' invoices: $(wc -l < names.txt)', 'aws s3 rm ' + q('"') + v('$BUCKET') + q('/') + v('$LIST') + q('"') + ' --recursive --only-show-errors'];
  d.sc = function (x, y, w, o, f) { f = f || {}; return part((f.id ? '<g id="' + f.id + '">' : '<g>') + I.hl(x, y, w, f.h || 96, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + (f.h || 96) + '" rx="14"/>' + k.known('shell', x + 46, y + 48, 54) + text(x + 86, y + 42, f.a || 'The script', { s: 'font-size:24px;font-weight:650' }) + text(x + 86, y + 74, f.b || 'counts invoices', { c: 'k', s: 'font-size:21px' }) + '</g>', KP(o)); };
  // the remote control in a step, with its words. f.wide: the words on the wide button
  d.rem = function (x, y, w, h, o, f) { f = f || {}; var r = d.remote(x, y, w, h), q = r.wide; return { r: r, s: part(I.hl(x, y, w, h, 30) + '<g class="own">' + r.s + I.R(q[0], q[1], q[2], q[3], 12, '#fff', '#24345A', 1.5) + '</g>' + text(q[0] + q[2] / 2, q[1] + 35, f.wide || 'delete all', { a: 'middle', s: 'font-size:23px;font-weight:650' }) + d.NAMES.map(function (n, i) { var g = r.group(i); return text(g[0] + 6, g[1] + g[3] / 2 + 5, n, { s: 'font-size:21px;font-weight:600' }); }).join(''), KP(o)) }; };
  d.free = function (x, y, w, h, o, os) { var c = d.cover(x, y, w, h); return part('<g class="own">' + c.s + '</g>', KP(Object.assign({ now: [] }, o))) + c.b.map(function (b, i) { return part(I.hl(b[0], b[1], b[2], b[3], 14) + '<g class="own">' + I.R(b[0], b[1], b[2], b[3], 14, '#CFE8DF', OK, 2.2) + '</g>' + text(b[0] + b[2] / 2, b[1] + b[3] / 2 + 9, d.THREE[i], { a: 'middle', s: 'font-size:26px;font-weight:650' }), KP(os ? os[i] : o)); }).join(''); };
  // a switch, 64 x 34
  d.sw = function (x, y, on, o) { return part('<g class="own">' + I.R(x, y, 64, 34, 17, on ? OK : '#B7C1D2') + '<circle cx="' + (x + (on ? 47 : 17)) + '" cy="' + (y + 17) + '" r="13" fill="#fff"/></g>', KP(Object.assign({ now: [] }, o))); };
  // what an action does, 130 x 80, (x, y) = its middle: 'names' a paper with names, 'open' a file that opens, 'in' a file that goes in, 'out' a file that goes out
  d.act = function (kind, x, y) {
    var fl = function (a, b, l) { return I.R(a, b, 50, 62, 6, '#fff', '#5E86B0', 2.2) + (l ? [14, 26, 38, 50].map(function (q) { return '<path d="M' + (a + 10) + ',' + (b + q) + ' h' + (q === 50 ? 18 : 30) + '" stroke="#5E86B0" stroke-width="3.600" stroke-linecap="round"/>'; }).join('') : ''); }, ar = function (a, b, c) { return '<path d="M' + a + ',' + y + ' H' + b + ' m-10,-9 l10,9 l-10,9" fill="none" stroke="' + (c || '#1F3A78') + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'; }, bk = function (a) { return '<path d="M' + a + ',' + (y - 24) + ' l7,50 q1,6 7,6 h28 q6,0 7,-6 l7,-50 z" fill="#DCEBE2" stroke="#3F7F5A" stroke-width="2.400" stroke-linejoin="round"/>' + I.R(a - 4, y - 32, 64, 11, 5.5, '#5C9A78', '#3F7F5A', 1.8); };
    return '<g class="own">' + (kind === 'names' ? bk(x - 78) + ar(x - 10, x + 20) + '<text x="' + (x + 32) + '" y="' + (y - 14) + '" class="mono" style="font-size:20px">01</text><text x="' + (x + 32) + '" y="' + (y + 9) + '" class="mono" style="font-size:20px">02</text><text x="' + (x + 32) + '" y="' + (y + 32) + '" class="mono" style="font-size:20px">03</text>' : kind === 'open' ? bk(x - 78) + ar(x - 10, x + 20) + fl(x + 32, y - 31, 1) : kind === 'in' ? fl(x - 78, y - 31, 1) + ar(x - 16, x + 14) + bk(x + 28) : bk(x - 78) + ar(x - 10, x + 20, BAD) + '<rect x="' + (x + 32) + '" y="' + (y - 31) + '" width="50" height="62" rx="6" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2.200" stroke-dasharray="7 6"/>') + '</g>';
  };
  d.lock = function (x, y, z, c) { return k.known('lock', x, y, z, { c: c || OK }); };
  // the paper of the doctor, small: what it says, for a short look back
  d.TWO = [[1, 'may'], [2, 'do everything'], [3, 'with everything']]; d.GUARD = [[1, 'may not'], [2, 'delete a file'], [3, 'in the folder invoices']]; d.SHORT = [[2, 'list, write, delete'], [3, 'only lists']];
  k.known.add('lock', 'Lock', '#5B6B85', '<rect x="-6" y="-1.500" width="12" height="9" rx="2" fill="#fff"/><path d="M-3.600,-2 v-2 a3.600,3.600 0 0 1 7.200,0 v2" fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round"/><circle cy="3" r="1.400" fill="@"/>');
  k.known.add('mail', 'Mail', '#5C7FB8', '<rect x="-7.500" y="-5.500" width="15" height="11" rx="2" fill="none" stroke="#fff" stroke-width="1.800"/><path d="M-7,-4.500 L0,1.200 L7,-4.500" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/>');
  k.known.add('bin', 'Delete', '#9A5B45', '<path d="M-7,-4.500 h14 M-2.500,-4.500 v-2.500 h5 v2.500 M-5.500,-4.500 l1,12 h9 l1,-12 M-1.600,-1 v5 M1.600,-1 v5" fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/>');
  k.known.add('clock', 'Clock', '#7A6CA4', '<circle r="7.500" fill="none" stroke="#fff" stroke-width="1.900"/><path d="M0,-4 V0 L3,1.800" fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/>');
})();
/* The counter of the pharmacy, with a pack on it (5, 6) */
(function () {
  var P = PRO, box = P.box;
  P.K.DrugCounter = function (x, y, o) { return P.shadow(x, y, -26, 26, -9, 9) + box(x, y, -26, 26, -9, 9, 0, 29, { t: '#FFFFFF', l: '#DCE6E0', r: '#BCCFC4' }) + box(x, y, -28, 28, -10.5, 10.5, 29, 32, { t: '#F7F3EC', l: '#D8C9B4', r: '#C0AD95' }); };
})();
KIT.LINES['$ '] = '<tspan> </tspan>';      // an empty prompt
// the prompt of zsh that waits, so that a terminal never stands empty: k.idle(x, y, w, o), (x, y) as in t.cmd
KIT.idle = function (x, y, w, o) { return KIT.work.cmd(x, y, w, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + KIT.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', Object.assign({ now: [] }, o)); };
