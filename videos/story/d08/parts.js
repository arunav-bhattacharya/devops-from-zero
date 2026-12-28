/* What only this film has: the line with the photos of the opening, the building site, the album. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, draw = k.draw, text = k.text, KP = t.KP;
  // ---- one photo that hangs on a peg, 104 x 112, straight. (x, y) = its upper left corner. Its picture grows from photo to photo: i + 1 bars. d = the drawing tools of the panel. state: 0, 'bad', 'ok'
  k.photo = function (d, x, y, i, state, w, h) {
    w = w || 104; h = h || 112; var c = d.c, F = state === 'bad' ? [c.clay, c.red] : state === 'ok' ? [c.green, c.ok] : [c.blue, c.deep], iw = w - 18, ih = h - 48, b = (ih - 12) / 6, s = d.box(x, y, w, h, 4, '#fff', 1.6, state ? F[1] : 0) + d.box(x + 9, y + 9, iw, ih, 2, F[0], 1, F[1]);
    for (var q = 0; q <= i; q++) s += d.box(x + 17, y + 9 + ih - 6 - (q + 1) * b + 2, iw * [.55, .75, .5, .8, .62, .7][q], b - 3.4, 1.5, F[1], 0);
    return s;
  };
  k.peg = function (d, x, y) { return d.box(x - 6, y - 12, 12, 28, 3, '#D9B98A', 1.2) + d.line('M' + (x - 6) + ' ' + (y - 1) + 'h12', '#24345A', 1.4); };
  // the same drawing tools as in the panel (T.d), for the last step
  var bx = function (x, y, w, h, r, fill, sw, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || '#fff') + '"' + (sw === 0 ? '' : ' stroke="' + (st || '#24345A') + '" stroke-width="' + (sw || 1.5) + '"') + '/>'; };
  k.pen = { c: { pale: '#F4F7FC', blue: '#DCE6F6', mid: '#BFD0EE', deep: '#2E5FB4', clay: '#F6D5CB', red: '#B24A31', green: '#CFE8DF', ok: '#2F7D55', ink: '#24345A' }, box: bx,
    line: function (d, c, sw, dash) { return '<path d="' + d + '" fill="none" stroke="' + (c || '#24345A') + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'; } };

  // ---- the building site. stage: 1 the floor, 2 the walls, 3 the roof, 4 the windows and the door. (x, y) = the middle of the floor
  var WALL = { t: '#FFFFFF', l: '#F7F5F1', r: '#E6E3DD' }, BRICK = { t: '#E3B7A4', l: '#D39C86', r: '#BE856F' }, U = 50, V = 34, H = 58, g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; };
  K.D08House = function (x, y, o) {
    var n = o.stage, s = P.box(x, y, -U - 5, U + 5, -V - 5, V + 5, 0, 4, { t: '#E4E0D8', l: '#CFCAC0', r: '#BDB7AB' }), a = '', b = '', i, j;
    if (n === 1) return s;
    s += P.box(x, y, -U, U, -V, V, 4, H, n > 3 ? WALL : BRICK);
    if (n === 2) s += P.face([Q(x, y, -U + 6, -V + 6, H + .3), Q(x, y, U - 6, -V + 6, H + .3), Q(x, y, U - 6, V - 6, H + .3), Q(x, y, -U + 6, V - 6, H + .3)], '#9A6A58');
    if (n > 2) s += P.roof(x, y, U, V, H, 30, P.T.teal || P.T.blue, n > 3 ? WALL.r : BRICK.r, { e: 4, rows: 5 });
    var hole = function (q, w, h, p, f) { return P.r(q, w, h, p, f || '#7E5546', { s: 1, rx: 1 }); };
    a = n > 3 ? P.glass(-36, 12, 20, 18, '#D5E4F0') + P.r(-8, 12, 16, H - 16, '#47787B', { s: 1 }) + '<circle cx="4.500" cy="30" r="1.500" fill="#fff"/>' + P.glass(16, 12, 20, 18, '#D5E4F0') : hole(-36, 12, 20, 18) + hole(-8, 12, 16, H - 16) + hole(16, 12, 20, 18);
    b = n > 3 ? P.glass(-10, 12, 20, 18, '#D5E4F0') : hole(-10, 12, 20, 18);
    if (n < 4) for (i = 0; i < 4; i++) for (j = 0; j < 2; j++) { a += '<path d="M' + (-43 + j * 74 + (i % 2) * 4) + ',' + (8 + i * 11) + ' h8" stroke="#A9705F" stroke-width="1"/>'; }
    return s + g(P.onU(x, y, -V, H), a) + g(P.onV(x, y, U, H), b);
  };
  K.D08Ground = function (x, y) { return P.box(x, y, -78, 74, -62, 54, -7, 0, { t: '#DDE7D3', l: '#C2D0B6', r: '#AFBFA3' }, { R: 14 }); };
  // the tools that lie around: a box of tools and a pile of boards
  K.D08Tools = function (x, y) { var O = P.OAK, s = P.shadow(x, y, -13, 13, -7, 7) + P.box(x, y, -13, 13, -7, 7, 0, 12, { t: '#D88F78', l: '#C07F6E', r: '#A3685A' }) + P.box(x, y, -10, 10, -1.4, 1.4, 12, 18, { t: '#5A6884', l: '#46536E', r: '#36425C' }), i; for (i = 0; i < 3; i++) s += P.box(x + 24, y + 26, -20, 20, -8 + i * 1.5, 6, i * 3.4, 3.2 + i * 3.4, O); return s; };
  // a small garden wall, down: its bricks lie on the ground
  K.D08Wall = function (x, y, o) { var i, j, s = ''; if (o.down) { [[-20, 4], [-8, -6], [3, 5], [14, -4], [24, 6], [-14, 14], [10, 15]].forEach(function (q) { s += P.box(x, y, q[0] - 5, q[0] + 5, q[1] - 3, q[1] + 3, 0, 5, { t: '#E7C3B8', l: '#C98F80', r: '#A9705F' }); }); return s; } s = P.shadow(x, y, -28, 28, -4, 4); for (j = 0; j < 4; j++) for (i = 0; i < 4 + j % 2; i++) { var a = Math.max(-28, -28 + i * 14 - (j % 2) * 7), b = Math.min(28, -28 + (i + 1) * 14 - (j % 2) * 7); s += P.box(x, y, a, b, -4, 4, j * 6, j * 6 + 6, BRICK, { R: .8, f: .4 }); } return s; };
  // the person who takes the photos (the set of people has this one: site 2), and the camera on three legs. (x, y) = the ground below the middle of the camera
  k.worker = { who: 'site', nr: 2 };
  K.D08Camera = function (x, y) { var leg = function (dx, dy) { return '<path d="M' + x + ',' + (y - 40) + ' L' + (x + dx) + ',' + (y + dy) + '" stroke="#8A6F4C" stroke-width="4" stroke-linecap="round"/><path d="M' + x + ',' + (y - 40) + ' L' + (x + dx) + ',' + (y + dy) + '" stroke="#D9BE94" stroke-width="2.600" stroke-linecap="round"/>'; }, p = Q(x, y, 13, -1, 49);
    return leg(-11, -2) + leg(11, 0) + leg(1, 6) + P.box(x, y, -12, 9, -8, 8, 40, 58, { t: '#55648A', l: '#3F4D6E', r: '#303B56' }) + P.box(x, y, -7, 1, -4, 4, 58, 62, { t: '#7A88A8', l: '#5A6884', r: '#46536E' }) + '<ellipse cx="' + p[0] + '" cy="' + (p[1] + 1) + '" rx="6.200" ry="7.400" fill="#D9B26A" stroke="#8A6F4C" stroke-width="1"/><ellipse cx="' + (p[0] + 1) + '" cy="' + (p[1] + 1) + '" rx="4" ry="5" fill="#8FB0DA"/><circle cx="' + (p[0] + 2) + '" cy="' + (p[1] - 1) + '" r="1.200" fill="#fff"/>'; };
  // the site on the screen: at(u, v, z) gives a place of it
  var F = 2.06, RX = 372, RY = 436; k.site = { F: F, RX: RX, RY: RY, at: function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [RX + F * q[0], RY + F * q[1]]; },
    put: function (id, name, u, v, o, f, z) { var p = k.site.at(u, v); return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + draw(name, p[0], p[1], F * (z || 1), f || {}) + '</g>', KP(o)); } };
  // one page of the album, 250 x 146: a small picture of the house, its number, its date and one sentence. (x, y) = its corner
  k.PAGES = [['No. 1', '4 May', 'The floor is ready'], ['No. 2', '11 May', 'The walls stand'], ['No. 3', '18 May', 'The roof is on'], ['No. 4', '25 May', 'The windows are in']];
  k.albumPage = function (id, x, y, i, o) { var q = k.PAGES[i], s20 = 'font-size:21px;font-weight:600'; return part('<g' + (id ? ' id="' + id + '"' : '') + '><rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="260" height="154" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="250" height="144" rx="8"/><rect class="own" x="' + (x + 10) + '" y="' + (y + 10) + '" width="132" height="92" rx="4" fill="#E6EEF8"/>' + draw('D08House', x + 76, y + 70, .62, { stage: i + 1 }) + text(x + 156, y + 44, q[0], { s: 'font-size:23px;font-weight:700' }) + text(x + 156, y + 76, q[1], { s: s20 }) + text(x + 14, y + 129, q[2], { s: s20 }) + '</g>', KP(o)); };
  k.bookmark = function (id, o) { return part('<g id="' + id + '"><path class="own" d="M-13,-12 H13 V50 L0,38 L-13,50 Z" fill="' + k.grad(['#D8604B', '#B4432F']) + '" stroke="#8E3323" stroke-width="1.200"/></g>', KP(Object.assign({ now: [] }, o))); };
  // a laptop with words, a calendar, a clock: known signs of this film
  k.known.add('calendar', 'Calendar', '#B4553F', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.500" width="18" height="16.500" rx="2.500"/><path d="M8 2.500v4M16 2.500v4M3 10h18"/></g>');
  k.known.add('clock', 'Clock', '#5A6F96', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.500"/><path d="M12 6.500V12l3.800 2.300"/></g>');
  k.known.add('undo', 'Undo', '#2F6FD8', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.500a5.500 5.500 0 0 1 0 11H11"/></g>');
  k.known.add('list', 'List', '#7A5FB4', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/></g>');
  k.known.add('folder', 'Folder', '#5F82B4', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8L10 3.500H4a2 2 0 0 0-2 2V18a2 2 0 0 0 2 2z"/></g>');
})();
