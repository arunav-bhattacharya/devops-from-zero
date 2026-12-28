/* The class room of the comparison (8, 9): three small desks, a blackboard, a door and a window. What changes in it (the list, the rule, the open window) is an overlay on a wall: d.wallU, d.wallV */
(function () {
  var P = PRO, K = P.K, T = P.T, r = P.r, k = KIT, d = k.d83, part = k.part, KP = k.work.KP, U = 106, V = 72, H = 96;
  K.D83Class = function (x, y, o) {
    var g = r(-66, 14, 96, 50, '#B08C66', { s: 1, rx: 1 }) + r(-63, 17, 90, 44, '#4C6A63') + r(-58, 64, 80, 2.8, '#D9C3A6', { s: 1 }) + r(-38, 62.4, 9, 1.8, '#fff');
    var w = r(-60, 24, 40, H - 24, '#C9B08F', { s: 1 }) + r(-57, 27, 34, H - 27, '#8FA6C9') + '<circle cx="-29" cy="62" r="2" fill="#2F3A52"/>' + r(10, 22, 48, 38, '#fff', { s: 1 }) + r(13, 25, 42, 32, '#C9DCF0') + '<path d="M34,25 V57" stroke="#fff" stroke-width="3"/>';
    return P.room(x, y, U, V, H, (o || {}).tone || T.blue, g, w, 0) ;
  };
  K.D83Desks = function (x, y) { return [[-30, -12], [20, -12], [70, -12]].map(function (q) { var p = P.Q(x, y, q[0], q[1]); return K.PupilDesk(p[0], p[1]); }).join(''); };
  var G = function (x, y, z, m, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><g transform="' + m + '">' + s + '</g></g>'; };
  d.wallU = function (x, y, z, s, o, id) { return part((id ? '<g id="' + id + '">' : '<g>') + '<g class="own">' + G(x, y, z, P.onU(0, 0, V, H), s) + '</g></g>', KP(Object.assign({ now: [] }, o))); };
  d.wallV = function (x, y, z, s, o) { return part('<g class="own">' + G(x, y, z, P.onV(0, 0, -U, H), s) + '</g>', KP(Object.assign({ now: [] }, o))); };
  var ln = function (y, w) { return '<path d="M-36,' + y + ' h' + w + '" stroke="#5B7195" stroke-width="3" stroke-linecap="round"/>'; };
  d.LISTW = '<rect x="-46" y="20" width="54" height="38" fill="#fff"/><rect x="-46" y="20" width="54" height="9" fill="#3F6FA6"/>' + ln(36, 30) + ln(44, 24) + ln(52, 32);
  d.RULEW = '<rect x="50" y="16" width="42" height="50" fill="#fff" stroke="#3F8F5F" stroke-width="2"/><path d="M57,26 h28 M57,34 h24 M57,42 h28" stroke="#5B7195" stroke-width="2.600" stroke-linecap="round"/><circle cx="71" cy="55" r="6" fill="#3F8F5F"/>';
  d.WINOPEN = '<rect x="13" y="25" width="42" height="32" fill="#4F6485"/><path d="M13,25 l-13,7 v32 l13,-7 Z M55,25 l13,-7 v32 l-13,7 Z" fill="#DCE9F6" stroke="#fff" stroke-width="2.500"/><path d="M20,34 h20 M26,41 h22 M20,48 h18" stroke="#DCE9F6" stroke-width="2.200" stroke-linecap="round"/>';
  d.man = function (look, x, y, z, o, f, tag, ty) { return part('<g' + (f && f.id ? ' id="' + f.id + '"' : '') + '>' + k.halo(x, y, 31 * z, 15 * z) + k.draw('Figure', x, y, z, Object.assign({}, look, f)) + '</g>', KP(o)) + (tag ? part(k.label(x, ty || y + 30, tag), KP(Object.assign({}, o, { now: [] }))) : ''); };
})();
