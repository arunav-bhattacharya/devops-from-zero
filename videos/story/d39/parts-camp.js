/* The camping site of steps 3 and 4 (the comparison, one time): a meadow, a tent with the number of its place, its lamp, and people. PRO.K.PlaceSign is new: a post with a number.
   C = k.camp(x, y, f): (x, y) = the middle of the meadow, f = its size. C.at(u, v, z) = a point on it. C.field(o), C.tent(id, u, v, z, o), C.sign(id, u, v, z, 'number', o), C.lamp(id, u, v, z, o), C.person(id, who, u, v, z, o) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, part = k.part, draw = k.draw, KP = k.work.KP;
  K.PlaceSign = function (x, y, o) { var W = { t: '#DDC3A0', l: '#C7A67F', r: '#A98862' }; return P.box(x, y, -2, 2, -2, 2, 0, 26, W) + P.box(x, y, -15, 15, -3, 0, 24, 48, { t: '#FFFFFF', l: '#FFFFFF', r: '#CBD3E0' }) + '<g transform="' + P.onU(x, y, -3, 48) + '"><text x="0" y="18.500" text-anchor="middle" style="font-size:19px;font-weight:700;fill:#1F2A44">' + (o && o.n || 12) + '</text></g>'; };
  K.TentLamp = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="17" fill="#FFE9A8" fill-opacity=".5"/><circle cx="' + x + '" cy="' + y + '" r="10.500" fill="#FFE08A" fill-opacity=".75"/><path d="M' + x + ',' + (y - 13) + ' v5" stroke="#46536C" stroke-width="1.400"/><rect x="' + (x - 4.6) + '" y="' + (y - 8.5) + '" width="9.200" height="3" rx="1.300" fill="#46536C"/><rect x="' + (x - 3.8) + '" y="' + (y - 5.5) + '" width="7.600" height="9.500" rx="1.600" fill="#FFF6D6" stroke="#46536C" stroke-width="1"/><rect x="' + (x - 4.6) + '" y="' + (y + 4) + '" width="9.200" height="2.800" rx="1.300" fill="#46536C"/>'; };
  k.camp = function (X, Y, f) {
    var C = { at: function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [X + f * q[0], Y + f * q[1]]; } };
    var put = function (id, name, p, z, o, look, halo) { return part('<g id="' + id + '">' + (halo ? k.halo(p[0], p[1], halo[0] * z, halo[1] * z) : '') + draw(name, p[0], p[1], z, look || {}) + '</g>', KP(o)); };
    C.field = function (o) { return part(k.under(X, Y, P.CAMP.U, P.CAMP.V, f) + draw('CampMeadow', X, Y, f, { store: 0 }), KP(o)); };
    C.tent = function (id, u, v, z, o, c) { return put(id, 'CampTent', C.at(u, v), z, o, c, [78, 44]); };
    C.sign = function (id, u, v, z, n, o) { return put(id, 'PlaceSign', C.at(u, v), z, o, { n: n }, [20, 11]); };
    C.lamp = function (id, u, v, h, z, o) { return put(id, 'TentLamp', C.at(u, v, h), z, o); };
    C.person = function (id, who, u, v, z, o) { return put(id, 'Figure', C.at(u, v), z, o, who, [22, 11]); };
    C.to = function (a, b) { var p = C.at(a[0], a[1]), q = C.at(b[0], b[1]); return [q[0] - p[0], q[1] - p[1]]; };
    return C;
  };
})();
