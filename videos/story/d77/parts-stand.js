/* The new grandstand of steps 3 and 4, in soft 3D: five rows with nine seats, a sack or a visitor on each seat. V = k.stand77(x, y, f):
     V.stand(o), V.sacks(row, o), V.guests(o), V.at(u, v, z).   T.beams(id, x, y, w, o): the beams below it, flat, each with a ruler and the mark for the bend that is allowed */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, T = k.t7, O = T.O, tx = k.tx, R = 5, N = 9, U = 112;
  var V0 = function (r) { return -46 + r * 21; }, Z = function (r) { return 12 + r * 15; }, SU = function (j) { return -96 + j * 24; };
  K.Stand77 = function (x, y) {
    var s = P.shadow(x, y, -U, U, V0(0), V0(R)), r, j; for (r = R - 1; r >= 0; r--) { s += P.box(x, y, -U, U, V0(r), r === R - 1 ? V0(R) : V0(r + 1), 0, Z(r), { t: '#EEF2F8', l: '#C9D4E5', r: '#A9B6CB' });
      for (j = 0; j < N; j++) s += P.box(x, y, SU(j) - 8, SU(j) + 8, V0(r) + 16, V0(r) + 19, Z(r), Z(r) + 13, { t: '#7FA0D6', l: '#5B82C4', r: '#46699F' }) + P.box(x, y, SU(j) - 8, SU(j) + 8, V0(r) + 6, V0(r) + 16, Z(r) + 3, Z(r) + 5.5, { t: '#8FB0E6', l: '#5B82C4', r: '#46699F' }); }
    return s;
  };
  K.Sacks77 = function (x, y, o) { var s = '', j; for (j = 0; j < N; j++) { var p = Q(x, y, SU(j), V0(o.r) + 10, Z(o.r) + 5); s += '<path d="M' + (p[0] - 8.5) + ',' + (p[1] + 1) + ' q-2.500,-9 2,-14 q2,-2.500 4,-3 l-2.500,-4.500 h10 l-2.500,4.500 q3,.5 5,3.500 q4,5 1.500,13.500 q-8.500,4 -17.500,0 z" fill="#D9BE93" stroke="#8A6A42" stroke-width="1.100" stroke-linejoin="round"/><path d="M' + (p[0] - 3.600) + ',' + (p[1] - 16) + ' h7.400" stroke="#8A6A42" stroke-width="1.800" stroke-linecap="round"/><path d="M' + (p[0] - 6) + ',' + (p[1] - 3) + ' q-1,-6 2,-9" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.600" stroke-linecap="round"/>'; } return s; };
  var CO = ['#A8604F', '#5E9698', '#8E78A8', '#7F9158', '#6484B4', '#B4705A', '#B0757C'], SK = ['#E2BFA4', '#E2BFA4', '#A97C5F', '#E2BFA4', '#8A5F47'], HA = ['#5A3A28', '#241D1B', '#C2A27E', '#6E6A6B', '#3A2F2B', '#8A4B2E'];
  K.Seated77 = function (x, y, o) { var s = '', j; for (j = 0; j < N; j++) { var q = o.r * N + j, p = Q(x, y, SU(j), V0(o.r) + 10, Z(o.r) + 5), c = CO[(q * 5 + o.r) % 7]; s += '<path d="M' + (p[0] - 7.5) + ',' + (p[1] + 1) + ' v-8 q0,-7 7.500,-7 q7.500,0 7.500,7 v8 q-7.500,3.500 -15,0 z" fill="' + c + '"/><path d="M' + (p[0] - 7) + ',' + p[1] + ' l-4,5 v6 h5 l3,-6 M' + (p[0] + 3) + ',' + (p[1] + 1) + ' l-4,5 v6 h5 l3,-6" fill="#46536C"/><circle cx="' + p[0] + '" cy="' + (p[1] - 19) + '" r="5.800" fill="' + SK[(q * 3) % 5] + '"/><path d="M' + (p[0] - 6) + ',' + (p[1] - 19) + ' a6,6.400 0 0 1 12,0 q-3,-3.500 -6,-3.200 q-4,0 -6,3.200 z" fill="' + HA[(q * 7) % 6] + '"/>'; } return s; };
  k.stand77 = function (X, Y, f) {
    var at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [X + f * q[0], Y + f * q[1]]; };
    return { at: at, seat: function (r, j) { return at(SU(j), V0(r) + 10, Z(r) + 5); }, rows: R, stand: function (o) { return part(k.under(X, Y, U, 60, f) + k.draw('Stand77', X, Y, f), O(o)); }, sacks: function (r, o) { return part(k.draw('Sacks77', X, Y, f, { r: r }), O(o)); }, guests: function (r, o) { return part(k.draw('Seated77', X, Y, f, { r: r }), O(o)); },
      man: function (id, who, o, z) { return T.g(id, k.draw('Figure', 0, 0, z || f * .62, Object.assign({ pose: 'carry' }, who)), o); } };
  };
  // the three beams below the stand. The states of beam 2 are id-g (straight), id-m (over the mark, nobody said it yet), id-b (the same, red), id-o (with a second beam below it). (x, y) = the upper left corner, 180 for each beam
  T.beams = function (id, x, y, w, o, om, H) {
    var s = '', i; H = H || 150;
    var beam = function (yy, b, c, e) { var A = x + 26, B = x + w - 26, m = (A + B) / 2; return '<path d="M' + A + ',' + yy + ' Q' + m + ',' + (yy + 2 * b) + ' ' + B + ',' + yy + ' v20 Q' + m + ',' + (yy + 2 * b + 20) + ' ' + A + ',' + (yy + 20) + ' z" fill="' + c + '" stroke="' + e + '" stroke-width="2"/>'; };
    for (i = 0; i < 3; i++) { var yy = y + i * H, m = x + w / 2, post = [x + 8, x + w - 34].map(function (q) { return '<rect x="' + q + '" y="' + (yy - 8) + '" width="26" height="' + (H - 26) + '" rx="3" fill="#A9B6CB" stroke="#6E7C98" stroke-width="1.600"/>'; }).join(''), rule = '<rect x="' + (m + 34) + '" y="' + (yy + 24) + '" width="26" height="' + (H - 58) + '" rx="3" fill="#fff" stroke="#46536E" stroke-width="1.600"/>', j;
      for (j = 1; j < 9; j++) rule += '<path d="M' + (m + 34) + ',' + (yy + 24 + j * (H - 58) / 9) + ' h' + (j % 3 ? 9 : 15) + '" stroke="#46536E" stroke-width="1.600"/>';
      s += part('<g class="own">' + post + rule + '</g>', O(o)); var G = function (b, c, e) { return beam(yy, b, c, e); };
      if (i !== 1) s += part('<g class="own"><g id="' + id + i + '-g">' + G(0, '#C9D4E5', '#6E7C98') + '</g><g id="' + id + i + '-l" opacity="0">' + G(8, '#C9D4E5', '#6E7C98') + '</g></g>', O(o));
      else s += part('<g class="own"><g id="' + id + '1-g">' + G(0, '#C9D4E5', '#6E7C98') + '</g><g id="' + id + '1-m" opacity="0">' + G(39, '#C9D4E5', '#6E7C98') + '</g><g id="' + id + '1-b" opacity="0">' + G(39, '#E2A593', '#B4553F') + '</g><g id="' + id + '1-o" opacity="0">' + beam(yy + 28, 8, '#9CCBB0', '#3F8F5F') + G(8, '#C9D4E5', '#6E7C98') + '</g></g>', O(o));
      s += part('<path class="own" d="M' + (m - 74) + ',' + (yy + 48) + ' h140" stroke="' + T.C.OK + '" stroke-width="4" stroke-dasharray="10 6"/>' + (i ? '' : tx(m - 70, yy + 78, 'The mark', 21, 'start', 700, T.C.OKT)), O(om)); }
    return s;
  };
})();
(function () { var k = KIT, T = k.t7; T.ok7 = function (x, y, o) { return k.part('<g transform="translate(' + x + ' ' + y + ') scale(1.300)">' + k.tick(0, 0) + '</g>', T.O(o)); }; })();
