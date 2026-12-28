/* What only this film has: the archive (steps 3 and 4), the mark on a space in the terminal, the empty prompt, the slip and the list, the strip with the names of a folder. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, text = k.text, draw = k.draw, KP = t.KP;
  k.known.add('d3prog', 'Program', '#5B6C93', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.500"/><path d="M3 9h18"/><path d="M10 12.200v5l4.200-2.500z" fill="#fff"/></g>');
  k.known.add('d3trash', 'Trash', '#7C879C', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/></g>');
  k.known.add('d3photo', 'Photos', '#2F8C8C', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2.500"/><circle cx="9" cy="9" r="1.800"/><path d="m21 15-3.100-3.100a2 2 0 0 0-2.800 0L6 21"/></g>');
  // one go for each sentence: k.each(8, function (n, mv) { ... })
  k.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  // the prompt with nothing behind it, and the block of the cursor. (x, y) as in t.cmd
  k.promptOnly = function (x, y, cursor) { var n = 4 + k.dir.length; return '<text class="mono term" xml:space="preserve" x="' + (x + 12) + '" y="' + (y + 7) + '"><tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan></text>' + (cursor ? '<rect class="own" x="' + (x + 13 + 12 * n) + '" y="' + (y - 12) + '" width="10" height="24" fill="#E9EBEE"/>' : ''); };
  // the red mark on one letter of the terminal. x = its left edge: the text of a line begins at x + 12 of t.cmd, the prompt has 4 letters more than the name of the folder, and one letter is 12 wide
  k.spaceMark = function (x, y, o) { return part('<g class="own"><rect x="' + (x + .5) + '" y="' + (y - 16) + '" width="11" height="32" rx="3" fill="#E0573C"/><path d="M' + (x + 6) + ',' + (y + 17) + ' l8,11 h-16 z" fill="#E0573C"/></g>', KP(o)); };

  // ---- the archive. F = its size, (RX, RY) = the middle of the floor
  var F = 1.88, RX = 428, RY = 452, U = 108, V = 64, BU = -26, BV = 50, C4 = ['blue', 'teal', 'sand', 'sand'];
  var at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [RX + F * q[0], RY + F * q[1]]; };
  var STEEL = { t: '#D5DBE6', l: '#A9B5CD', r: '#8D9AB5' };
  K.D03Archive = function (x, y) {
    var door = P.r(-44, 30, 36, 74, '#8D9AB5', { s: 1 }) + P.r(-41, 33, 30, 71, '#C9D3E6', { s: 1, w: .8 }) + '<circle cx="-15" cy="72" r="2" fill="#46536E"/>' + P.r(6, 26, 38, 26, '#fff', { s: 1, rx: 2 }) + '<path d="M12,34 H38 M12,41 H30" stroke="#8DA3C4" stroke-width="2.4" stroke-linecap="round"/>';
    return P.room(x, y, U, V, 104, P.T.blue, P.view(58, 20, 40, 34, 3), door, null);
  };
  // the desk of the clerk (long along u), with a pen tray; and the shredder: a bin, its head with a slot, paper strips in the window
  K.D03Desk = function (x, y) { var O = P.OAK; return P.shadow(x, y, -26, 26, -11, 11) + P.box(x, y, -23, 23, -9, 9, 0, 31, { t: O.t, l: '#F4F1EB', r: '#DDD8CF' }) + P.box(x, y, -26, 26, -11, 11, 31, 35, O) + P.box(x, y, 12, 22, -6, 2, 35, 37, { t: '#8DA3C4', l: '#7F95B8', r: '#6E86AB' }, { w: .6 }); };
  K.D03Shredder = function (x, y) {
    var s = P.shadow(x, y, -19, 19, -14, 14) + P.box(x, y, -16, 16, -11, 11, 0, 32, { t: '#E6EBF3', l: '#CBD5E4', r: '#A9B5CD' }), w = P.r(-11, 6, 22, 20, '#fff', { s: 1, w: .6 }), i;
    for (i = 0; i < 9; i++) w += '<path d="M' + (-9 + i * 2.2) + ',25 V' + (13 + i * 5 % 6) + '" stroke="' + (i % 3 ? '#B9C6DC' : '#D29A8B') + '" stroke-width="1.3" stroke-linecap="round"/>';
    var c = [Q(x, y, -13, 0, 44.4), Q(x, y, 13, 0, 44.4)];
    return s + '<g transform="' + P.onU(x, y, -11, 32) + '">' + w + '</g>' + P.box(x, y, -19, 19, -14, 14, 32, 44, { t: '#5F74A0', l: '#46598A', r: '#2C4273' }) + '<path d="M' + c[0].join(',') + ' L' + c[1].join(',') + '" stroke="#1B2A4D" stroke-width="4" stroke-linecap="round"/>';
  };
  var fig = function (id, look, u, v, o) { var p = at(u, v); return part('<g id="' + id + '">' + k.halo(p[0], p[1], 50, 23) + draw('Figure', p[0], p[1], F, look) + '</g>', KP(o)); };
  var thing = function (name, u, v, o, f, id, z) { var p = at(u, v, z); return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + k.halo(p[0], p[1], 60, 28) + draw(name, p[0], p[1], F, f) + '</g>', KP(Object.assign({ now: [] }, o))); };
  var place = function (i) { return [BU - 32.4 + i * 21.6, BV, 32]; }, SH = [66, -22], head = function (u, v) { return at(u, v, 84); };
  k.arch = { F: F, xy: at, NAMES: ['Bills', 'Photos', 'Old 1', 'Old 2'],
    room: function (o) { return part(k.under(RX, RY, U, V, F) + draw('D03Archive', RX, RY, F), KP(o)); },
    rack: function (on) { return thing('ArchiveRack', BU, BV, { on: on }, {}); },
    box: function (i, id, o) { var p = place(i), a = at(p[0], p[1], p[2]), f = at(p[0], p[1] - 7.4, p[2] + 5); return part('<g id="' + id + '">' + k.halo(a[0], a[1], 26, 12) + draw('ArchiveBox', a[0], a[1], F, { c: C4[i] }) + '</g>', KP(o)); },
    // the way of box i to the slot of the shredder
    toSlot: function (i) { var p = place(i), a = at(p[0], p[1], p[2]), b = at(SH[0], SH[1], 46); return [b[0] - a[0], b[1] - a[1]]; },
    shredder: function (id, o) { return thing('D03Shredder', SH[0], SH[1], o, {}, id); },
    desk: function (o) { return thing('D03Desk', -50, -16, o); },
    clerk: function (id, o) { return fig(id, { pose: 'stand', top: '#6B7C99', topD: '#566681', hair: '#6B5A4C', cut: 'short', wears: 'cardigan', glasses: 1 }, -50, 4, o); },
    worker: function (id, o) { return fig(id, { pose: 'carry', top: '#93AB90', topD: '#748D72', hair: '#2B2523', skin: '#A97C5F', skinD: '#946A50', wears: 'tee' }, 66, 20, o); },
    you: function (id, o) { return fig(id, Object.assign({ pose: 'stand' }, k.CAST.Jack), -62, -50, o); },
    tag: function (s, who, o) { var p = head.apply(null, { clerk: [-50, 4], worker: [66, 20], you: [-62, -50] }[who]); return part(k.label(p[0], p[1] - 30, s), o); },
    at: { slipYou: at(-56, -44, 44), slipClerk: at(-56, -15, 40), listClerk: at(-40, -15, 42), listWorker: at(72, 12, 46), shelf: [at(BU, BV, 0)[0] + 66, at(BU, BV, 88)[1]] } };

  // ---- the slip and the list, large
  k.slipCard = function (x, y, w, h, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8"/>' + text(x + 24, y + 34, 'The slip', { c: 'k', s: 'font-size:22px' }), KP(o)); };
  k.slipPart = function (x, y, s, o) { var w = k.tw2(s, 26, 650); return part('<rect class="hl" x="' + (x - 9) + '" y="' + (y - 12) + '" width="' + (w + 18) + '" height="46" rx="9"/>' + text(x, y + 20, s, { s: 'font-size:26px;font-weight:650' }), KP(o)); };
  k.slipGap = function (x, y, w, o, c, s) { return part('<g class="own"><rect x="' + x + '" y="' + (y - 14) + '" width="' + w + '" height="50" rx="7" fill="' + c + '" fill-opacity=".22" stroke="' + c + '" stroke-width="2.600"/><path d="M' + (x + w / 2) + ',' + (y + 40) + ' l8,11 h-16 z" fill="' + c + '"/></g>' + text(x + w / 2, y + 78, s, { a: 'middle', s: 'font-weight:650;fill:' + (c === '#D0573C' ? '#8E3A26' : '#1F4FA8') }), KP(o)); };
  // a row of the list. kind: 'none' = grey, no such box; 'bad' = red with a cross; 'old' = what you wanted
  k.listRow = function (x, y, w, s, o, kind) { return part('<rect class="hl' + (kind === 'bad' ? ' hbad' : '') + '" x="' + (x + 14) + '" y="' + (y - 21) + '" width="' + (w - 28) + '" height="42" rx="8"/>' + (kind === 'bad' ? '<rect class="own" x="' + (x + 14) + '" y="' + (y - 21) + '" width="' + (w - 28) + '" height="42" rx="8" fill="#FBE4DC"/>' + k.xmark(x + w - 44, y) : '') + text(x + 30, y + 8, s, { s: 'font-weight:650' + (kind === 'none' ? ';fill:#7C879C' : kind === 'bad' ? ';fill:#8E3A26' : '') }) + (kind === 'none' ? text(x + w - 30, y + 8, 'No such box', { a: 'end', c: 'k', s: 'font-size:22px' }) : kind === 'old' ? text(x + w - 30, y + 8, 'Wanted', { a: 'end', c: 'k', s: 'font-size:22px' }) : ''), KP(o)); };
})();
