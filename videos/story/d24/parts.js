/* What only this film has. All of it is k.D: short names for lines of a terminal and of an editor, files and empty places, the box of a commit, the file ci.yml with its 17 lines at fixed places,
   the big picture (laptop, repository, runner), the table of the opening, and the things of the comparison: a cupboard in its states, two rooms, a screw, a small machine.
   The texts of GitHub are in parts-github.js. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, text = k.text, draw = k.draw, KP = t.KP, D = k.D = {}, GH = k.real.gh, T = k.tokd, L = k.when;
  D.A = function (on, wait, now, off) { return { on: on, wait: wait, now: now || [], off: off }; };
  D.go = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { [].concat(f).forEach(function (q) { q(j, mv); }); }; })(i); return go; };
  D.CLAY = '#C07F6E'; D.OK = k.COL.OK[1]; D.SK = '#2F6FD8';
  D.RD = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }; D.GR = function (s) { return '<tspan fill="#8FD6A6">' + s + '</tspan>'; }; D.DIM = function (s) { return '<tspan fill="#9AA2B1">' + s + '</tspan>'; };
  D.big = function (x, y, s, z, o, c, a) { return part('<text x="' + x + '" y="' + y + '"' + (a === 0 ? '' : ' text-anchor="' + (a || 'middle') + '"') + ' style="font-size:' + z + 'px;font-weight:700;fill:' + (c || '#1F2A44') + '">' + s + '</text>', KP(o)); };
  D.svg = function (s, o) { return part('<g class="own">' + s + '</g>', KP(Object.assign({ now: [] }, o))); };
  D.g = function (id, s, o) { return part('<g id="' + id + '">' + s + '</g>', KP(o)); };

  // ---- a terminal and its lines: (x, y) = the corner of the window, i = the line
  D.term = function (x, y, w, n, title, o) { return t.term(x, y, w, 60 + n * 36, title, o); };
  D.c = function (x, y, w, i, s, o, bad) { return t.cmd(x + 12, y + 68 + i * 36, w - 24, s, o, bad); };
  // the prompt that waits, until its first command comes
  D.idle = function (x, y, w, o) { return D.c(x, y, w, 0, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', o); };
  D.typ = function (id, x, y, w, i, s, o, at, ms) { return t.typ(id, x + 12, y + 68 + i * 36, w - 24, s, o, at, ms); };
  // a frame around some letters of a line of the terminal
  D.cr = function (x, y, i, from, len, o, c) { return k.ring(x + 24 + from * 12 + 2, y + 68 + i * 36 - 11, len * 12 - 4, 22, 3, o).replace(/#4F8AEA/g, c || '#4F8AEA').replace('stroke-width="6"', 'stroke-width="4"'); };
  D.ide = function (x, y, w, title, n, o, note) { return t.ide(x, y, w, 66 + n * 34, title, o, note); };
  D.src = function (x, y, w, i, n, s, o, kind) { return t.src(x + 10, y + 74 + i * 34, w - 20, n, s, o, kind); };

  // ---- ci.yml. Each line has its fixed place from step 7 to step 12, and its number is the number in the final file (labs/first-workflow/ci.yml)
  var KY = T.k, ST = T.s, Y = D.Y = { x: 96, y: 92, w: 660, p: 29 };
  D.CI = ['', KY('name') + ': ci', KY('on') + ': push', KY('jobs') + ':', '  ' + KY('test') + ':', '    ' + KY('runs-on') + ': ubuntu-latest', '    ' + KY('timeout-minutes') + ': ' + T.n('5'), '    ' + KY('steps') + ':', '      - ' + KY('name') + ': ' + k.GHT.steps[0], '        ' + KY('uses') + ': actions/checkout@v7', '      - ' + KY('name') + ': ' + k.GHT.steps[1], '        ' + KY('uses') + ': actions/setup-python@v7', '        ' + KY('with') + ':', '          ' + KY('python-version') + ': ' + ST('"3.14"'), '      - ' + KY('name') + ': ' + k.GHT.steps[2], '        ' + KY('run') + ': pip install -r requirements-dev.txt', '      - ' + KY('name') + ': ' + k.GHT.steps[3], '        ' + KY('run') + ': pytest'];
  D.yy = function (n, y) { return (y === undefined ? Y.y : y) + 74 + (n - 1) * Y.p; };
  D.yed = function (rows, o, y) { return t.ide(Y.x, y === undefined ? Y.y : y, Y.w, 61 + rows * Y.p, 'ci.yml', o, '.github/workflows'); };
  D.y29 = function (s) { return s.replace(/y="([\d.]+)"( width="[\d.]+") height="32"/g, function (_, a, b) { return 'y="' + (+a + 1.5) + '"' + b + ' height="29"'; }); };      // the lines are 29 apart, so the band of a line is 29 high
  D.yl = function (n, o, s, y, kind) { return D.y29(t.src(Y.x + 10, D.yy(n, y), Y.w - 20, n, s === undefined ? D.CI[n] : s, o, kind)); };      // a line
  D.yn = function (n, o, y) { return t.src(Y.x + 10, D.yy(n, y), Y.w - 20, n, '', Object.assign({ now: [] }, o)); };                 // only its number
  D.yr = function (n, from, len, o, c, y) { return k.ring(Y.x + 68 + from * 12 - 1, D.yy(n, y) - 10, len * 12 + 2, 21, 3, o).replace(/#4F8AEA/g, c || '#4F8AEA').replace('stroke-width="6"', 'stroke-width="4"'); };

  // ---- files. A file with its name, 46 high; st: '' | 'bad' | 'ok' | 'dim'. D.gap: a red, dashed place with no name, because there is no file
  var FC = { '': ['#FFFFFF', '#AEBBD2', '#1F2A44'], bad: ['#F9E5DF', '#CF8F7C', '#8E3A26'], ok: ['#E3F1E7', '#7FB59B', '#1F5B3E'], dim: ['#F6F8FB', '#D5DCE8', '#8A95AA'] };
  D.fw = function (name) { return name.length * 12.05 + 58; };
  D.file = function (x, y, name, o, f) { f = f || {}; var w = f.w || D.fw(name), c = FC[f.st || '']; return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl' + (f.st === 'bad' ? ' hbad' : '') + '" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="56" rx="15"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="10" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"/></g>' + (f.icon ? k.known(f.icon, x + 25, y + 23, 30) : k.fileSign(x + 24, y + 23, 34, f.st === 'dim' ? 'pale' : f.st === 'ok' ? 'good' : f.st)) + '<text class="mono" x="' + (x + 46) + '" y="' + (y + 30) + '" style="font-size:20px;fill:' + c[2] + '">' + name + '</text></g>', KP(o)); };
  D.gap = function (x, y, w, o, c, h) { return D.svg('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (h || 46) + '" rx="10" fill="' + (c ? '#F3F6FB' : '#FBEFEB') + '" stroke="' + (c || '#C4694F') + '" stroke-width="2.4" stroke-dasharray="8 7"/>', o); };
  D.FILES = ['app.py', 'test_app.py', 'requirements-dev.txt']; D.LOST = 'discount.py';

  // a place as a box with a head: the laptop, GitHub, a folder
  D.place = function (x, y, w, h, icon, name, o, who) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="24"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="#FFFFFF" stroke="#8D9AB3" stroke-width="1.8"/><path d="M' + (x + 1) + ',' + (y + 46) + ' V' + (y + 18) + ' a17,17 0 0 1 17,-17 H' + (x + w - 18) + ' a17,17 0 0 1 17,17 V' + (y + 46) + ' Z" fill="#EEF1F7"/>' + (who ? k.ink.portrait(x + 32, y + 42, .42, who, 1, {}) : icon === 'github' ? k.logo('github', x + 32, y + 24, 30) : icon === 'folder' ? k.folderSign(x + 32, y + 24, 38) : k.known(icon, x + 32, y + 24, 32)) + '</g><text x="' + (x + 58) + '" y="' + (y + 32) + '" style="font-size:23px;font-weight:650;fill:#1F2A44">' + name + '</text>', KP(o)); };
  // a server with a place for its things. id: for a movement
  D.rack = function (x, y, w, h, name, o, id, state) { return part((id ? '<g id="' + id + '">' : '<g>') + '<g transform="translate(' + x + ' ' + y + ')"><rect class="hl" x="-7" y="-7" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="22"/>' + k.rack(w, h, state || '', name) + '</g></g>', KP(o)); };
  // a tile with a name below it
  D.tile = function (x, y, icon, name, z, o, f) { f = f || {}; return part((f.id ? '<g id="' + f.id + '">' : '<g>') + '<rect class="hl" x="' + (x - z * .5 - 8) + '" y="' + (y - z * .5 - 8) + '" width="' + (z + 16) + '" height="' + (z + 16) + '" rx="' + z * .33 + '"/>' + (icon === 'ubuntu' ? D.ubuntu(x, y, z) : k.known(icon, x, y, z, f)) + (name ? '<text x="' + x + '" y="' + (y + z / 2 + (f.fs || 22) + 6) + '" text-anchor="middle" style="font-size:' + (f.fs || 22) + 'px;font-weight:650;fill:#1F2A44">' + name + '</text>' : '') + '</g>', KP(o)); };
  // the sign of Ubuntu: a ring of three persons
  D.ubuntu = function (x, y, z) { var s = '', i; for (i = 0; i < 3; i++) { var a = i * 120 - 180; s += '<g transform="rotate(' + a + ')"><path d="M5.200,-3 A6,6 0 0 1 5.200,3" fill="none" stroke="#fff" stroke-width="2.300"/><circle cx="7.300" cy="0" r="0" fill="#fff"/></g><g transform="rotate(' + (a + 60) + ')"><circle cx="7.200" cy="0" r="1.750" fill="#fff"/></g>'; } return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z / 24 + ')">' + k.squircle(24, k.twoTone('#D9532C')) + s + '</g>'; };

  // the box of a commit, 156 high: its name, and three places for files. It lies at (x, y), w wide
  D.commit = function (x, y, w, msg, o, f) { f = f || {}; return part((f.id ? '<g id="' + f.id + '">' : '<g>') + '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + ((f.h || 156) + 12) + '" rx="22"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (f.h || 156) + '" rx="16" fill="#F2F6FD" stroke="#8DA3C4" stroke-width="1.8"/>' + k.known('commit', x + 34, y + 33, 34) + '</g><text x="' + (x + 62) + '" y="' + (y + 41) + '" style="font-size:24px;font-weight:650;fill:#1F2A44">' + msg + '</text></g>', KP(o)); };
  // words with a sign, as a flag: st 'ok' | 'bad'
  D.flag = function (x, y, s, st, o, z) { z = z || 24; var c = FC[st], w = k.tw2(s, z, 650) + z * 2.6, h = z * 1.9; return part('<rect class="hl' + (st === 'bad' ? ' hbad' : '') + '" x="' + (x - 5) + '" y="' + (y - h / 2 - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="' + (h / 2 + 5) + '"/><g class="own"><rect x="' + x + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + h / 2 + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.8"/><g transform="translate(' + (x + z * 1.05) + ' ' + y + ') scale(' + z / 20 + ')">' + (st === 'bad' ? k.pr.icon.bad(0, 0).replace(k.pr.C.red, '#B4553F') : k.pr.icon.ok(0, 0, '#3F8F5F')) + '</g></g><text x="' + (x + z * 1.95) + '" y="' + (y + z * .35) + '" style="font-size:' + z + 'px;font-weight:650;fill:' + c[2] + '">' + s + '</text>', KP(o)); };
  // one line of the file ci.yml as a dark strip, 46 high
  D.codeStrip = function (x, y, w, s, o) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="56" rx="14"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="10" fill="#191A1C"/></g><text class="mono own" x="' + (x + w / 2) + '" y="' + (y + 31) + '" text-anchor="middle" style="font-size:22px;fill:#E9EBEE">' + s + '</text>', KP(o)); };
  D.flagW = function (s, z) { return k.tw2(s, z || 24, 650) + (z || 24) * 2.6; };
  D.cross = function (x, y, r, o) { return D.svg('<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#B4553F"/><path d="M' + (x - r * .36) + ',' + (y - r * .36) + ' l' + r * .72 + ',' + r * .72 + ' m0,' + -r * .72 + ' l' + -r * .72 + ',' + r * .72 + '" stroke="#fff" stroke-width="' + r * .23 + '" stroke-linecap="round"/>', o); };
  // a thing with a tile and a name in normal letters, as high as a file
  D.item = function (x, y, w, icon, name, o) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="62" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="52" rx="11"/>' + k.known(icon, x + 30, y + 26, 34) + text(x + 58, y + 34, name, { s: 'font-size:23px;font-weight:600' }), KP(o)); };
  // a cross that stands on a way that ends, and the short, dashed way to it
  D.stop = function (x1, x2, y, o, oX) { return part('<path class="own" d="M' + x1 + ',' + y + ' H' + (x2 - 14) + '" fill="none" stroke="#C4694F" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 10"/>', KP(Object.assign({ now: [] }, o))) + D.svg('<circle cx="' + x2 + '" cy="' + y + '" r="14" fill="#B4553F"/><path d="M' + (x2 - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>', oX || o); };

  // ---- the table of the opening, straight from the front. 345 wide. d = the drawing tools (T.d or k.pen). fl = the floor, h = the height of the table
  k.pen = { c: { pale: '#F4F7FC', blue: '#DCE6F6', mid: '#BFD0EE', deep: '#2E5FB4', clay: '#F6D5CB', red: '#B24A31', green: '#CFE8DF', ok: '#2F7D55', ink: '#24345A' },
    box: function (x, y, w, h, r, fill, sw, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; },
    line: function (d, c, sw, dash) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; } };
  D.table = { h: 236, book: 42, lx: 34, rx: 254,      // the two legs: their left edges, each 26 wide
    // the app on the table (a window), the top, the long leg and the short leg
    top: function (d, x, fl) { var y = fl - 236, c = d.c; return d.box(x + 62, y - 176, 222, 158, 10, '#FFFFFF', 2) + '<path d="M' + (x + 63) + ' ' + (y - 144) + 'v-22a9 9 0 0 1 9-9h202a9 9 0 0 1 9 9v22z" fill="' + c.mid + '"/>' + d.line('M' + (x + 62) + ' ' + (y - 144) + 'h222') + [0, 1, 2].map(function (i) { return '<circle cx="' + (x + 80 + i * 16) + '" cy="' + (y - 160) + '" r="4.500" fill="#fff"/>'; }).join('') + d.box(x + 150, y - 18, 46, 18, 0, c.mid) + d.box(x + 122, y - 6, 102, 6, 2, c.mid) + d.box(x, y, 345, 22, 4, c.mid, 2) + d.box(x + 18, y + 22, 309, 18, 0, c.blue); },
    leg: function (d, x, fl, i, cut, fill, st) { var T0 = D.table, y = fl - 196; return d.box(x + (i ? T0.rx : T0.lx), y, 26, 196 - (cut || 0), 0, fill || d.c.blue, st ? 2.2 : 1.5, st); },
    floor: function (d, x, fl) { return d.line('M' + (x - 2) + ' ' + fl + 'h349', 0, 2.4) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return d.line('M' + (x + 22 + i * 39) + ' ' + (fl + 4) + 'l-14 13', '#9DB1D3', 1.4); }).join(''); },
    // the book under the short leg: 150 x 42, its left edge at x + 192
    bookAt: function (d, x, fl) { return d.box(x + 187, fl - 42, 158, 42, 4, '#9DB6E0', 2) + d.box(x + 187, fl - 34, 150, 26, 2, '#FFFFFF', 1.1); }
  };

  // ---- the comparison: two rooms, the cupboard, the screw, a small machine
  var F = 1.9, RX = 392, RY = 452, U = 92, V = 62, WD = { t: '#EAD9BF', l: '#D9C29D', r: '#B99C72' }, WD2 = { t: '#F3E6D1', l: '#E8D6B8', r: '#CDB48D' };
  D.at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [RX + F * q[0], RY + F * q[1]]; };
  K.D24Home = function (x, y) {
    var tools = P.r(16, 18, 66, 34, '#DCE4F0', { s: 1, rx: 2 }) + '<path d="M25,24 V44 M22,24 h6" stroke="#46536E" stroke-width="2.6" stroke-linecap="round"/><path d="M39,24 v9" stroke="#C07F6E" stroke-width="4.4" stroke-linecap="round"/><path d="M39,34 v11" stroke="#7E8CA6" stroke-width="1.8" stroke-linecap="round"/><path d="M52,45 V29 m-3.4,-5 v3.4 q0,2.200 3.400,2.200 q3.400,0 3.400,-2.200 V24" fill="none" stroke="#6E86AB" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/><path d="M66,24 h10 l-4,20 h-2 Z" fill="#C9D3E6" stroke="#6E86AB" stroke-width="1"/>';
    return P.room(x, y, U, V, 96, P.T.sage, tools, P.view(-36, 18, 58, 38, 3), null, { ground: 'wood' });
  };
  K.D24Empty = function (x, y) { return P.room(x, y, U, V, 96, { t: '#F6F8FB', m: '#E4E9F1', d: '#C5CFDF' }, '', '', null); };
  // n: 0 nothing, 1 the sides, 2 the shelves, 3 the top, 4 one door, 5 both doors. hole: a red hole where the last screw is missing. 50 wide, 74 high; its front looks to the left
  K.D24Cup = function (x, y, o) {
    var n = o.n, H = 74, s = '', B = function (a, b, c, d, e, f, col, q) { return P.box(x, y, a, b, c, d, e, f, col, Object.assign({ R: .8, f: .5 }, q)); }; if (!n) return s;
    s += P.shadow(x, y, -25, 25, -12, 12) + B(-25, 25, 9, 11, 0, H, WD2) + B(-25, -22, -11, 9, 0, H, WD) + B(-22, 22, -11, 9, 0, 4, WD);
    if (n > 1) s += B(-22, 22, -10, 9, 25, 27.4, WD2) + B(-22, 22, -10, 9, 48, 50.4, WD2);
    s += B(22, 25, -11, 11, 0, H, WD);
    if (n > 2) s += B(-26.5, 26.5, -12.5, 12, H, H + 4, WD);
    var knob = function (u) { return '<g transform="' + P.onU(x, y, -13.4, 40) + '"><circle cx="' + u + '" cy="0" r="1.900" fill="#5F6F8C"/></g>'; };
    if (n > 3) s += B(-25, -.6, -13.4, -11, 2, H - 1.4, WD2) + knob(-4);
    if (n > 4) s += B(.6, 25, -13.4, -11, 2, H - 1.4, WD2) + knob(4);
    if (o.hole) s += '<g transform="' + P.onU(x, y, -11, H) + '"><circle cx="23.500" cy="13" r="6.500" fill="#fff" stroke="#B4553F" stroke-width="2.600"/><circle cx="23.500" cy="13" r="2.400" fill="#B4553F"/></g>';
    return s;
  };
  // one board on its way from the box to the cupboard
  K.D24Board = function (x, y) { return P.box(x, y, -15, 15, -1.4, 1.4, 0, 26, WD2, { R: .8, f: .5 }); };
  // the door that nobody can fix: it stands on the floor beside the cupboard
  K.D24Door = function (x, y) { return P.shadow(x, y, -12, 12, -2, 2) + P.box(x, y, -12.2, 12.2, -1.2, 1.2, 0, 70, WD2, { R: .8, f: .5 }) + '<g transform="' + P.onU(x, y, -1.2, 40) + '"><circle cx="-8" cy="0" r="1.900" fill="#5F6F8C"/></g>'; };
  // a small machine that follows a list: a body on wheels, a screen, an arm, a lamp. red: it stops
  K.D24Machine = function (x, y, o) {
    var C = { t: '#E6ECF5', l: '#B9C6DB', r: '#8DA0BF' }, DK = { t: '#5A6884', l: '#46536E', r: '#36425C' }, s = P.shadow(x, y, -16, 16, -13, 13), c = o.red ? '#D8513A' : '#38B26A', q;
    s += P.box(x, y, -14, 14, -11, 11, 0, 7, DK, { R: 3 }) + P.box(x, y, -16, 16, -13, 13, 7, 52, C, { R: 5 }) + P.box(x, y, -9, 9, -7, 7, 52, 58, DK, { R: 3 });
    s += '<g transform="' + P.onU(x, y, -13, 52) + '"><rect x="-12" y="6" width="24" height="17" rx="2.600" fill="#1F2A44"/><path d="M-8,11.500 h12 M-8,15 h15 M-8,18.500 h8" stroke="#8FB0DA" stroke-width="1.700" stroke-linecap="round"/><path d="M-11,30 h22 M-11,34.500 h22 M-11,39 h22" stroke="#8DA0BF" stroke-width="1.500" stroke-linecap="round"/></g>';
    q = Q(x, y, 0, 0, 58); return s + '<circle cx="' + q[0] + '" cy="' + (q[1] - 5) + '" r="15" fill="' + c + '" fill-opacity=".20"/><path d="M' + (q[0] - 6.5) + ',' + q[1] + ' v-4 a6.500,6.500 0 0 1 13,0 v4 q-6.500,3.600 -13,0 Z" fill="' + c + '" stroke="#36425C" stroke-width=".9"/>';
  };
  D.room = function (name, o) { return part(k.under(RX, RY, U, V, F) + draw(name, RX, RY, F), KP(o)); };
  D.obj = function (id, name, u, v, z, o, f, s, halo) { var p = D.at(u, v, z); return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + (halo ? k.halo(p[0], p[1], halo[0], halo[1]) : '') + draw(name, p[0], p[1], s || F, f || {}) + '</g>', KP(o)); };
  D.man = { who: 'cu6' }; D.stranger = { who: 'cu3' };
  D.guy = function (id, look, u, v, o, f) { var p = D.at(u, v); return part('<g id="' + id + '">' + k.halo(p[0], p[1], 46, 21) + draw('Figure', p[0], p[1], F * .98, Object.assign({}, look, f)) + '</g>', KP(o)); };
  D.tagAt = function (s, u, v, z, o, dx, dy) { var p = D.at(u, v, z); return part(k.label(p[0] + (dx || 0), p[1] + (dy || 0), s), KP(o)); };
  // a screw, straight, its middle at 0, 0, about 17 z high
  D.screw = function (z, c) { c = c || '#7E8CA6'; return '<g class="own" transform="scale(' + z + ')"><path d="M0,-6 V7.500" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/><path d="M-2,-2 L2,-.6 M-2,1 L2,2.4 M-1.8,4 L1.8,5.4" stroke="#46536E" stroke-width=".8" stroke-linecap="round"/><path d="M-4.4,-7.4 q4.400,-3.400 8.800,0 l-2.400,2.600 h-4 Z" fill="#C9D1DF" stroke="#5A6884" stroke-width=".8" stroke-linejoin="round"/></g>'; };
  // the paper with its four steps, in steps 4 and 5
  var PX = 706, PW = 478, PY = 96, PH = 62; D.PAPER = ['Put up the sides', 'Set in the shelves', 'Put on the top', 'Fix the doors: 8 screws'];
  D.py = function (i) { return PY + 58 + PH * (i + .5); }; D.PX = PX; D.PW = PW;
  D.paper = function (o, now) { return t.win(PX, PY, PW, 318, 'The paper with the steps', 'document', o) + D.PAPER.map(function (s, i) { return part('<rect class="hl" x="' + (PX + 10) + '" y="' + (D.py(i) - 26) + '" width="' + (PW - 20) + '" height="52" rx="11"/>' + (i ? '<path d="M' + (PX + 20) + ',' + (D.py(i) - PH / 2) + ' h' + (PW - 40) + '" stroke="#E3E7EF" stroke-width="1.6"/>' : '') + '<circle class="own" cx="' + (PX + 42) + '" cy="' + D.py(i) + '" r="16" fill="#2C4273"/><text class="own" x="' + (PX + 42) + '" y="' + (D.py(i) + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(PX + 72, D.py(i) + 9, s, { s: 'font-size:25px;font-weight:600' }), KP(Object.assign({}, o, { now: now && now[i] || [] }))); }).join(''); };
  D.ptick = function (i, o, bad) { var x = PX + PW - 40, y = D.py(i); return D.svg('<circle cx="' + x + '" cy="' + y + '" r="18" fill="' + (bad ? '#B4553F' : '#3F8F5F') + '"/>' + (bad ? '<path d="M' + (x - 6.5) + ',' + (y - 6.5) + ' l13,13 m0,-13 l-13,13" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' : '<path d="M' + (x - 8) + ',' + (y + 1) + ' l5.800,6 l10.400,-12.200" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'), o); };
  D.eye = function (id, o) { return part('<g id="' + id + '"><rect class="own" x="' + (PX + 8) + '" y="-28" width="' + (PW - 16) + '" height="56" rx="13" fill="none" stroke="#4F8AEA" stroke-width="5"/></g>', KP(o)); };
  // eight screws in a row, on a card: have = how many are there, last: 0 (an empty red place) | 'ok' (it comes from the pocket)
  D.screws = function (y, head, o, last) { var s = '', i, x; for (i = 0; i < 8; i++) { x = PX + 48 + i * 55; s += i < 7 ? '<g transform="translate(' + x + ' ' + (y + 88) + ')">' + D.screw(2.7) + '</g>' : last === 'ok' ? '' : '<rect x="' + (x - 19) + '" y="' + (y + 60) + '" width="38" height="56" rx="9" fill="#FBEFEB" stroke="#C4694F" stroke-width="2.400" stroke-dasharray="6 6"/>'; } return part('<rect class="hl" x="' + (PX - 6) + '" y="' + (y - 6) + '" width="' + (PW + 12) + '" height="144" rx="20"/><rect class="sheet" x="' + PX + '" y="' + y + '" width="' + PW + '" height="132" rx="14"/>' + text(PX + 24, y + 38, head, t.B) + '<g class="own">' + s + '</g>', KP(o)); };
})();
