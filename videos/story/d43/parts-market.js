/* The supermarket of steps 3 and 4, in soft 3D: a hall with checkouts side by side. Each checkout has a belt, a cashier behind it and a lamp on a pole (green = open). The people are groups of their own, so they can walk.
     M = k.market(x, y, f)      M.hall(o), M.lane(id, i, o, { goods, shut }), M.at(u, v, z), M.queue(i, j) = place j of the queue of checkout i, M.man(id, who, o)
     k.laneTo(id, mv, start, [[ms, 'half'], ...])    the belt: 'half', 'full', 'over' (goods lie on the floor), 'none'.     k.lampTo(id, mv, start, [[ms, 'on' | 'off']]) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, KP = t.KP, U = 140, V = 96, H = 58, UI = [-106, -42, 22, 86];
  var tone = function (c) { return { t: P.mix(c, '#FFFFFF', .3), l: P.mix(c, '#FFFFFF', .08), r: P.mix(c, '#1F2A44', .16) }; }, G = ['#C07F6E', '#8DA3C4', '#93AB90', '#D8B46A', '#84749B', '#5E9698', '#E9E2D6'];
  K.CheckHall = function (x, y) { var g = '', i; for (i = 0; i < 4; i++) g += P.r(-128 + i * 66, 12, 52, 28, '#D6E2F0', { s: 1, rx: 2 }) + '<path d="M' + (-102 + i * 66) + ',12 v28" stroke="#fff" stroke-width="2"/>'; return P.room(x, y, U, V, H, P.T.sage, g, P.r(-70, 12, 120, 28, '#D6E2F0', { s: 1, rx: 2 }), null); };
  K.CheckDesk = function (x, y) { return P.shadow(x, y, -9, 11, -26, 62) + P.box(x, y, -9, 11, -26, 62, 0, 24, { t: '#EDF1F7', l: '#CFD8E6', r: '#A9B6CB' }) + P.box(x, y, -6, 8, -22, 34, 24, 25.6, { t: '#46536C', l: '#38445C', r: '#2C374D' }) + P.box(x, y, -5, 7, 42, 54, 24, 36, { t: '#E4EAF3', l: '#8DA3C4', r: '#6E86AB' }); };
  K.CheckLamp = function (x, y, o) { var a = Q(x, y, 14, -24, 24), on = o.on; return '<path d="M' + a[0] + ',' + a[1] + ' v-46" stroke="#6E7C98" stroke-width="3" stroke-linecap="round"/><circle cx="' + a[0] + '" cy="' + (a[1] - 52) + '" r="10.500" fill="' + (on ? '#46A871' : '#C9CFDA') + '" stroke="' + (on ? '#2F7D55' : '#7E8596') + '" stroke-width="2"/>' + (on ? '<path d="M' + (a[0] - 4.8) + ',' + (a[1] - 51.6) + ' l3.500,3.600 l6.200,-7.200" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M' + (a[0] - 4) + ',' + (a[1] - 56) + ' l8,8 m0,-8 l-8,8" stroke="#6B7386" stroke-width="2.400" stroke-linecap="round"/>'); };
  var pack = function (x, y, u, v, z, i, s) { s = s || 1; var h = [9, 13, 7, 11][i % 4] * s; return P.box(x, y, u - 3.4 * s, u + 3.4 * s, v - 3.6 * s, v + 3.6 * s, z, z + h, tone(G[i % 7])); };
  K.CheckGoods = function (x, y, o) { var s = '', i, n = o.n; for (i = n - 1; i >= 0; i--) s += pack(x, y, 1, -18 + i * 8.5, 25.6, i); if (o.over) { for (i = 4; i >= 0; i--) s += pack(x, y, 1, -14 + i * 10, 36, i + 3, .9); s += [[17, -30, 2], [22, -16, 5], [18, 0, 0]].map(function (q, j) { return pack(x, y, q[0], q[1], 0, q[2] + j, .95); }).join(''); } return s; };
  var LV = { half: { n: 3 }, full: { n: 7 }, over: { n: 7, over: 1 }, none: { n: 0 } };
  k.laneTo = function (id, mv, start, keys) { k.svTurn(id + 'g-', Object.keys(LV), mv, start, keys); };
  k.lampTo = function (id, mv, start, keys) { k.svTurn(id + 'l-', ['on', 'off'], mv, start, keys); };
  var CASH = [{ top: '#4F7DB8', topD: '#3E6699', hair: '#3A2F2B', long: 1 }, { top: '#4F7DB8', topD: '#3E6699', hair: '#8A5F3F' }, { top: '#4F7DB8', topD: '#3E6699', hair: '#20242F', skin: '#8A5F47', skinD: '#744D38' }, { top: '#4F7DB8', topD: '#3E6699', hair: '#6E6A6B', long: 1 }];
  k.PEOPLE43 = [{ top: '#A8604F', topD: '#8E4F41', hair: '#5A3A28', long: 1 }, { top: '#7F9158', topD: '#677843', hair: '#241D1B' }, { top: '#8E78A8', topD: '#745F8E', hair: '#C2A27E', long: 1 }, { top: '#5E9698', topD: '#47787B', hair: '#6B4A35', beard: 1 }, { top: '#B4705A', topD: '#965944', hair: '#6E6A6B' }, { top: '#6F87B0', topD: '#58709A', hair: '#2F2624', long: 1, skin: '#A97C5F', skinD: '#946A50' }];
  k.market = function (X, Y, f) {
    var M = { f: f, at: function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [X + f * q[0], Y + f * q[1]]; } };
    M.hall = function (o) { return part(k.under(X, Y, U, V, f) + k.draw('CheckHall', X, Y, f), KP(o)); };
    M.queue = function (i, j) { return M.at(UI[i] + 2 + (j > 3 ? 21 : 0), -40 - (j > 3 ? j - 4 : j) * 16); };
    M.lane = function (id, i, o, h) { h = h || {}; var c = M.at(UI[i] - 20, 26), d = M.at(UI[i], 0);
      return part(k.halo(c[0], c[1], 20 * f, 10 * f) + (h.empty ? '' : k.draw('Figure', c[0], c[1], f * .74, Object.assign({ pose: 'stand' }, CASH[i]))) + k.draw('CheckDesk', d[0], d[1], f) + Object.keys(LV).map(function (q, j) { return '<g id="' + id + 'g-' + q + '" opacity="' + (q === (h.goods || 'half') ? 1 : 0) + '">' + k.draw('CheckGoods', d[0], d[1], f, LV[q]) + '</g>'; }).join('') + ['on', 'off'].map(function (q) { return '<g id="' + id + 'l-' + q + '" opacity="' + ((h.shut ? 'off' : 'on') === q ? 1 : 0) + '">' + k.draw('CheckLamp', d[0], d[1], f, { on: q === 'on' }) + '</g>'; }).join(''), KP(o)); };
    M.lamp = function (i) { var a = M.at(UI[i] + 14, -24, 76); return a; }; M.cash = function (i) { return M.at(UI[i] - 20, 26, 60); };
    // a person that can walk: drawn at 0, 0
    M.man = function (id, who, o, z) { return part('<g id="' + id + '">' + k.draw('Figure', 0, 0, f * (z || .74), Object.assign({ pose: 'stand' }, who)) + '</g>', Object.assign({ cls: 'keep' }, o)); };
    return M;
  };
})();
