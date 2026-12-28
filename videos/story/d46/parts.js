/* What only this film has. Two pictures stay in all steps: the way of a Pod with its six stations, and the list of the four questions at the side.
   THE WAY      Q.way(id, o, { y, big, pods: [[pod id, name]], now })      a road from x 96 to 1184 with six stations; y = the middle of the road (590 in each case, so it always stands at the same place). big: with a tile above each station
                Q.go(id, pod id, mv, { at, st, on, s }, [[ms, { to: 6, end: 'g' }], [ms, { s: 'grpppp', st: 'bad' }], [ms, { on: 0 }]])      in EACH go: the state before this sentence, and its changes
                    s = one letter for each station: p not yet, b here now, g good, r fault. at = the place of the Pod (5.5 = between 5 and 6). to = it goes along the road, and each station that it passes gets green; end = the letter of the last one
                    st = 'off' (no container yet), 'ok' (blue), 'run' (it runs), 'bad' (red)
                Q.X(at) = the x of a place.   Q.word(at, y, ['ImagePull', 'BackOff'], kind, o)      a status word below its station
   THE LIST     Q.list({ on }, [{ now, a: ['station 1', 3, '@word'], no: ['no log yet', 2, '@word'] }, ...])      state, events, log, way. a = the answer, green; b = the next answer in the same row; no = it cannot answer, grey
   THE LADDER   Q.ladder(...)      five steps, from the bottom to the top
   SMALL THINGS Q.term, Q.edit, Q.one, Q.time, Q.say, Q.diary, Q.field, Q.sheet, Q.ask
   Colours of the questions, in all steps: Q.C */
(function () {
  var k = KIT, t = k.work, part = k.part, KP = t.KP, D = k.tokd, INK = '#1F2A44', E = 'cubic-bezier(.45,0,.2,1)', tx = k.tx, mo = k.mo, Q = k.q46 = {}, POD = '#326CE5';
  Q.C = { state: '#46536C', events: '#2F6FD8', log: '#7A5FB4', way: '#2E8B8B', change: '#A2703C', OK: '#2F7D55', BAD: '#8E3A26', SAND: '#7D5F1F', MUT: '#5B6B85' }; Q.E = E;
  Q.KD = { n: ['#EEF1F6', '#A9B4C6', '#46536C'], b: ['#DCE8FB', '#5E8FDD', '#2457B0'], r: ['#F8E3DC', '#C0664F', '#8E3A26'], g: ['#E1F0E6', '#5E9E78', '#1F5B3E'], s: ['#F6ECD6', '#C9A456', '#7D5F1F'] };
  k.APP.catalog = ['#2F8487', 'document']; k.APP.checkout = ['#7A5FB4', 'cost']; k.APP.reports = ['#A2703C', 'metric']; k.APP.search = ['#3F6FA6', 'find']; k.APP.gift = ['#A05F8C', 'package']; k.APP.letters = ['#5E86B0', 'document']; k.APP.covers = ['#8C5E7E', 'bookshop']; k.APP.payment = ['#7A5FB4', 'cost'];
  var W1 = function (d) { return '<g fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">' + d + '</g>'; };
  k.known.add('play46', 'Start', '#2C86B8', '<path d="M-3.600,-5.600 L5.800,0 L-3.600,5.600 Z" fill="#fff" stroke="#fff" stroke-width="1.400" stroke-linejoin="round"/>');
  k.known.add('ready46', 'Ready', '#4F8A6A', W1('<path d="M-6,.4 l4,4.200 l8,-9.200" stroke-width="2.400"/>'));
  k.known.add('lungs46', 'Breath', '#4C7F8A', W1('<path d="M0,-7.500 V-1 M0,-1 L-2.600,1 M0,-1 L2.600,1 M-2.200,-4 C-4.500,-4 -7.400,1.500 -7.400,5 C-7.400,7.600 -2.200,6.800 -2.200,4 Z M2.200,-4 C4.500,-4 7.400,1.500 7.400,5 C7.400,7.600 2.200,6.800 2.200,4 Z"/>'));
  k.known.add('clock46', 'Time', '#2F6FD8', W1('<circle r="7.200"/><path d="M0,-4.200 V0 L3,2"/>'));
  k.known.add('hurt46', 'Pain', '#7A5FB4', W1('<circle cx="0" cy="-5.800" r="2.200"/><path d="M-5,7.500 V.8 C-5,-2 5,-2 5,.8 V7.500"/>') + '<path d="M.8,1 L-1.800,4.600 H.2 L-.8,7.600 L2.200,3.800 H.2 Z" fill="#fff"/>');
  k.known.add('pulse46', 'Pulse', '#2E8B8B', W1('<path d="M-8,1 H-4.200 L-2,-5 L1.400,6 L3.400,1 H8"/>'));
  k.known.add('pill46', 'Medicine', '#A2703C', W1('<rect x="-4.600" y="-3.600" width="9.200" height="11" rx="1.800"/><path d="M-3,-7.200 H3 V-3.600 H-3 Z M0,-.4 V4.400 M-2.400,2 H2.400"/>'));
  k.known.add('eye46', 'Look', '#3F8F5F', W1('<path d="M-8,0 C-5,-5.200 5,-5.200 8,0 C5,5.200 -5,5.200 -8,0 Z"/><circle r="2.400"/>'));
  k.known.add('door46', 'Door', '#9A5B45', W1('<path d="M-6.500,7.500 H6.500 M-4.500,7.500 V-7 H4.500 V7.500"/><path d="M2,0 v1.200" stroke-width="2.200"/>'));
  Q.QT = [['State', 'find', 'state'], ['Events', 'document', 'events'], ['Log', 'log', 'log'], ['Way', 'network', 'way'], ['Change', 'settings', 'change']];
  Q.G = function (q) { return '<tspan fill="#8FE0AE">' + q + '</tspan>'; }; Q.R = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; }; Q.B = function (q) { return '<tspan fill="#9CC4FF">' + q + '</tspan>'; }; Q.S = function (q) { return '<tspan fill="#F0CF86">' + q + '</tspan>'; };
  Q.Y = function (a, b) { return D.k(a) + ':' + (b === undefined ? '' : ' ' + b); };
  Q.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (i) { go[i] = function (mv) { f(i, mv); }; })(i); return go; };
  var hl = Q.hl = function (x, y, w, h, r, bad) { return '<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r + 6) + '"/>'; };
  var mix = function (o, m) { return KP(Object.assign({}, o, m)); }; Q.o = mix;

  // ---- small things
  Q.field = function (x, y, w, h, o, f) { f = f || {}; return part(hl(x, y, w, h, f.r || 17) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (f.r || 17) + '" fill="' + (f.c || '#fff') + '" stroke="' + (f.s || '#C3D1E8') + '" stroke-width="' + (f.sw || 2) + '"' + (f.dash ? ' stroke-dasharray="9 8"' : '') + '/>', KP(o)); };
  Q.say = function (x, y, s, z, o, c, a, w) { return part(tx(x, y, s, z, a || 'start', w || 650, c), KP(Object.assign({ now: [] }, o))); };
  Q.code = function (x, y, s, z, o, c, a) { return part(mo(x, y, s, z, a || 'start', 700, c), KP(Object.assign({ now: [] }, o))); };
  Q.one = function (x, y, w, icon, s, o, f) { f = f || {}; var h = f.h || 56, z = f.z || 24, p = icon ? h + 6 : 22, n = (f.mono ? String(s).length * z * .602 : k.tw2(s, z, 650)) + p + 14, K = Q.KD[f.kind]; if (n > w) throw new Error('card too narrow: ' + s + ', it needs ' + Math.ceil(n)); return part(hl(x, y, w, h, 13) + '<rect class="' + (K ? 'own' : 'sheet') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13"' + (K ? ' fill="' + K[0] + '" stroke="' + K[1] + '" stroke-width="2"' : '') + '/>' + (icon ? k.known(icon, x + h / 2 + 3, y + h / 2, h * .68, f.i) : '') + (f.mono ? mo : tx)(f.mid ? x + (w + (icon ? h - 8 : 0)) / 2 : x + p, y + h / 2 + z * .35, s, z, f.mid ? 'middle' : 'start', 650, f.c || K && K[2]), KP(o)); };
  Q.time = function (x, y, s, o, f) { var w = f && f.w || 150; return part(hl(x, y, w, 56, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="56" rx="13"/><g class="own"><circle cx="' + (x + 32) + '" cy="' + (y + 28) + '" r="16" fill="#fff" stroke="#46536E" stroke-width="3.400"/><path d="M' + (x + 32) + ',' + (y + 18) + ' v10 l7,5" fill="none" stroke="#46536E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>' + tx(x + 58, y + 38, s, 27, 'start', 700), KP(o)); };
  Q.ask = function (x, y, z, c) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + z + '" fill="' + (c || '#6E7FA3') + '"/></g>' + tx(x, y + z * .5, '?', z * 1.4, 'middle', 750, '#fff'); };
  Q.sign = function (x, y, r, kind) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (kind === 'g' ? '#3F8F5F' : kind === 'n' ? '#9AA5B8' : '#B4553F') + '"/><path d="' + (kind === 'g' ? 'M' + (x - r * .46) + ',' + (y + r * .04) + ' l' + r * .34 + ',' + r * .34 + ' l' + r * .6 + ',' + -r * .7 : kind === 'n' ? 'M' + (x - r * .42) + ',' + y + ' h' + r * .84 : 'M' + (x - r * .36) + ',' + (y - r * .36) + ' l' + r * .72 + ',' + r * .72 + ' m0,' + -r * .72 + ' l' + -r * .72 + ',' + r * .72) + '" fill="none" stroke="#fff" stroke-width="' + r * .24 + '" stroke-linecap="round" stroke-linejoin="round"/></g>'; };
  // a terminal: rows = [[text, o, bad], ...], in the lines of the window. A row can say its line: { line: 0 }
  Q.term = function (x, y, w, h, title, o, rows, g) { return t.term(x, y, w, h, title, Object.assign({ now: [] }, o)) + (rows || []).map(function (q, i) { var c = Object.assign({ now: [] }, q[1]), n = c.line === undefined ? i : c.line; delete c.line; return t.cmd(x + 12, y + 66 + n * (g || 31), w - 24, q[0], c, q[2]); }).join(''); };
  Q.ty = function (y, n, g) { return y + 66 + n * (g || 31); };
  Q.edit = function (x, y, w, h, title, o, rows, g) { return t.ide(x, y, w, h, title, Object.assign({ now: [] }, o)) + (rows || []).map(function (q, i) { var c = Object.assign({ now: [] }, q[2]), n = c.line === undefined ? i : c.line; delete c.line; return t.src(x + 12, y + 72 + n * (g || 34), w - 24, q[0], q[1], c, q[3]); }).join(''); };
  // the diary of a program: a page with rings at its left. rows = [[text, o], ...]
  Q.diary = function (x, y, w, h, name, o, rows, f) { f = f || {}; var n = Math.floor((h - 24) / 26), i, c = f.off ? '#9AA5B8' : Q.C.log, s = hl(x, y, w, h, 12) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (f.off ? '#EEF0F4' : '#FFFEFA') + '" stroke="' + c + '" stroke-width="2.200"/><path d="M' + (x + 32) + ',' + (y + 1) + ' V' + (y + h - 1) + '" stroke="' + c + '" stroke-opacity=".35" stroke-width="1.600"/>';
    for (i = 0; i < n; i++) s += '<circle cx="' + (x + 16) + '" cy="' + (y + 24 + i * (h - 48) / Math.max(1, n - 1)) + '" r="4.500" fill="#fff" stroke="' + c + '" stroke-width="2"/>'; s += '</g>';
    if (name) s += k.known('log', x + 56, y + 26, 30, f.off ? { state: 'off' } : 0) + tx(x + 78, y + 34, name, f.nz || 22, 'start', 700, f.off ? Q.C.MUT : 0);
    s = part(s, KP(o)); (rows || []).forEach(function (r, i) { var yy = y + 74 + i * (f.rh || 34); s += part('<rect class="hl" x="' + (x + 38) + '" y="' + (yy - 24) + '" width="' + (w - 46) + '" height="34" rx="7"/>' + mo(x + 46, yy, r[0], f.z || 20, 'start', 600, r[2]), mix(o, Object.assign({ now: [] }, r[1]))); });
    return s; };
  // a server with nothing in it; what stands in it comes over it
  Q.rack = function (x, y, w, h, name, o, dead) { return part(hl(x, y, w, h, 16) + '<g transform="translate(' + x + ' ' + y + ')">' + k.rack(w, h, dead ? 'dead' : '', name) + '</g>', KP(o)); };
  // a package of an image with its name
  Q.pack = function (x, y, w, s, o, f) { f = f || {}; var h = f.h || 54, z = f.z || 22; return part(hl(x, y, w, h, 11) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11" fill="' + (f.bad ? '#F8E3DC' : '#F3E9F2') + '" stroke="' + (f.bad ? '#C0664F' : '#8A5C86') + '" stroke-width="2"' + (f.dash ? ' stroke-dasharray="7 6"' : '') + '/></g>' + k.known('image', x + h / 2 + 2, y + h / 2, h * .66, f.dash ? { state: 'off' } : 0) + mo(x + h + 6, y + h / 2 + z * .35, s, z, 'start', 700, f.bad ? Q.C.BAD : 0), KP(o)); };
  // a list of settings: ConfigMap
  Q.cfg = function (x, y, w, name, rows, o, f) { f = f || {}; var h = 50 + rows.length * 34, c = f.bad ? '#C0664F' : f.ok ? '#5E9E78' : '#A2703C'; return part(hl(x, y, w, h, 12) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (f.dash ? '#FBF3EE' : '#fff') + '" stroke="' + c + '" stroke-width="2.200"' + (f.dash ? ' stroke-dasharray="8 7"' : '') + '/></g>' + k.known('configmap', x + 28, y + 27, 34, f.dash ? { state: 'dead' } : 0) + mo(x + 52, y + 34, name, f.z || 21, 'start', 700, f.bad ? Q.C.BAD : f.ok ? '#1F5B3E' : 0) + rows.map(function (r, i) { return mo(x + 20, y + 72 + i * 34, r, f.rz || 20, 'start', 600, '#46536C'); }).join(''), KP(o)); };

  // ---- one of several texts at one place; and a copy of an app as a small Pod, w x h, with the sign of its app
  Q.mini = function (x, y, w, app, name, o, st, f) { f = f || {}; var h = f.h || 74, bad = st === 'bad', gone = st === 'gone', old = st === 'old', A = k.APP[app]; if (gone) return part('<rect class="own" x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="13" fill="#fff" fill-opacity=".5" stroke="#A9B9D6" stroke-width="2" stroke-dasharray="8 7"/>', KP(Object.assign({ now: [] }, o)));
    return part((f.id ? '<g id="' + f.id + '">' : '') + hl(x, y, w, h, 13) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13" fill="' + (bad ? '#F7E7E2' : old ? '#F6ECD6' : '#EEF4FF') + '" stroke="' + (bad ? '#B4553F' : old ? '#C9A456' : POD) + '" stroke-width="2.200"/></g>' + k.known(A[1], x + h * .5, y + h / 2, h * .56, { c: bad ? '#B4553F' : A[0] }) + tx(x + h * .92, y + h / 2 + 8, name, f.z || 22, 'start', 700, bad ? Q.C.BAD : 0) + (f.nosign ? '' : bad ? Q.sign(x + w - 20, y + 20, 11, 'r') : old ? '' : Q.sign(x + w - 20, y + 20, 11, 'g')) + (f.id ? '</g>' : ''), KP(o)); };

  // ---- the way
  Q.ST = [['Server', 'node'], ['Image', 'image'], ['Settings', 'configmap'], ['Start', 'play46'], ['Ready', 'ready46'], ['Call', 'service']];
  var SW = 1088 / 6, WY = {}, PW = 170, PH = 72; Q.X = function (at) { return 96 + SW * (at - .5); }; Q.SW = SW;
  Q.way = function (id, o, f) {
    f = f || {}; var y = f.y || 590, s = '', c = f.big ? 50 : 44, disc = function (i, q) { var x = Q.X(i + 1), r = f.big ? 21 : 18, a = '<g id="' + id + 's' + i + '-' + q + '" opacity="' + (q === 'p' ? 1 : 0) + '">';
      if (q === 'p') a += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="#A9B9D6" stroke-width="2.600" stroke-dasharray="5 4"/>' + tx(x, y + 8, i + 1, 22, 'middle', 700, '#5B6B85');
      if (q === 'b') a += '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 6) + '" fill="#4F8AEA" fill-opacity=".28"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#2F6FD8"/>' + tx(x, y + 8, i + 1, 22, 'middle', 700, '#fff');
      if (q === 'g') a += Q.sign(x, y, r, 'g'); if (q === 'r') a += '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 6) + '" fill="#B4553F" fill-opacity=".22"/>' + Q.sign(x, y, r, 'r'); return a + '</g>'; };
    WY[id] = { y: y };
    s += '<rect class="hl" x="90" y="' + (y - 22) + '" width="1100" height="44" rx="22"/><g class="own"><rect x="96" y="' + (y - 9) + '" width="1088" height="18" rx="9" fill="#D5DFEF"/><path d="M110,' + y + ' H1170" stroke="#fff" stroke-width="2.400" stroke-dasharray="12 12"/>';
    Q.ST.forEach(function (q, i) { s += '<circle cx="' + Q.X(i + 1) + '" cy="' + y + '" r="' + (f.big ? 26 : 23) + '" fill="#F7FAFE"/>' + ['p', 'b', 'g', 'r'].map(function (z) { return disc(i, z); }).join(''); }); s += '</g>';
    s = part(s, KP(Object.assign({}, o, { now: f.now || [] })));
    Q.ST.forEach(function (q, i) { var x = Q.X(i + 1), z = f.big ? 25 : 23, tw = k.tw2(q[0], z, 700); s += part(f.big && f.tiles !== 0 ? k.known(q[1], x, y - (f.ty || 154), 70) + tx(x, y + c, q[0], z, 'middle', 700) : k.known(q[1], x - tw / 2 - 5, y + c - 8, 28) + tx(x + 15, y + c, q[0], z, 'middle', 700), KP(Object.assign({}, o, { now: [] }, f.st && f.st[i]))); });
    (f.pods || []).forEach(function (p) { s += Q.pod(p[0], p[1], { y: y - 26, app: p[2] }); });
    return s;
  };
  var PD = {};
  Q.pod = function (id, name, f) {
    f = f || {}; PD[id] = { y: f.y }; var A = k.APP[f.app || name], x0 = -PW / 2, y0 = -PH, one = function (q) { var bad = q === 'bad', off = q === 'off', s = '<g id="' + id + '-' + q + '" opacity="' + (q === 'ok' ? 1 : 0) + '"><rect x="' + x0 + '" y="' + y0 + '" width="' + PW + '" height="' + PH + '" rx="13" fill="' + (bad ? '#F7E7E2' : q === 'run' ? '#E9F5EE' : '#EEF4FF') + '" stroke="' + (bad ? '#B4553F' : q === 'run' ? '#3F8F5F' : POD) + '" stroke-width="2.400"/>';
      s += off ? '<rect x="' + (x0 + 10) + '" y="' + (y0 + 36) + '" width="' + (PW - 20) + '" height="26" rx="6" fill="#fff" stroke="#8DA3C4" stroke-width="2" stroke-dasharray="6 5"/>' : k.crate(x0 + 10, y0 + 35, PW - 20, 28, '', { c: bad ? '#8E8A95' : A[0] }) + '<rect x="-15" y="' + (y0 + 37) + '" width="30" height="24" rx="6" fill="#fff"/>' + k.known(A[1], 0, y0 + 49, 20, { c: bad ? '#8E8A95' : A[0] });
      return s + (bad ? Q.sign(PW / 2 - 17, y0 + 18, 10.5, 'r') : q === 'run' ? Q.sign(PW / 2 - 17, y0 + 18, 10.5, 'g') : '') + '</g>'; };
    return part('<g id="' + id + '"><g class="own">' + ['off', 'ok', 'run', 'bad'].map(one).join('') + '</g>' + k.known('pod', x0 + 19, y0 + 18, 24) + tx(x0 + 36, y0 + 26, name, 21, 'start', 700) + '</g>', { on: 0, cls: 'keep' });
  };
  Q.go = function (id, pid, mv, a, keys) {
    var y = pid ? PD[pid].y : 0, P = function (at, d) { return [Q.X(at), y + (d || 0)]; }, at = a.at, on = a.on === 0 ? 0 : 1, st = a.st || 'ok', s = a.s || 'pppppp', K = [[0, P(at), on]], T = 0, ST = [], SS = [[0, s]], put = function (i, c) { return s.slice(0, i) + c + s.slice(i + 1); };
    (keys || []).forEach(function (q) { var n = q[1], t0 = Math.max(T, q[0]), i;
      if (n.on === 1 && !on) { at = n.at || at; K.push([Math.max(0, t0 - 1), P(at, -30), 0], [t0 + 120, P(at, -26), 1, E], [t0 + 480, P(at), 1]); T = t0 + 480; on = 1; }
      else if (n.on === 0 && on) { K.push([t0, P(at), 1, E], [t0 + 320, P(at, 24), 0]); T = t0 + 320; on = 0; if (n.at) at = n.at; }
      else if (n.at && n.at !== at) { K.push([t0, P(at), 1, E], [t0 + (n.ms || 500), P(n.at), 1]); T = t0 + (n.ms || 500); at = n.at; }
      if (n.to) { var per = n.per || 420, d = Math.abs(n.to - at) * per; K.push([t0, P(at), 1], [t0 + d, P(n.to), 1]); for (i = Math.ceil(at); i <= n.to; i++) { if (i === at && s[i - 1] !== 'g') { s = put(i - 1, 'g'); SS.push([t0, s]); } else if (i > at) { s = put(i - 1, i === n.to ? n.end || 'g' : 'g'); SS.push([t0 + (i - at) * per, s]); } } at = n.to; T = t0 + d; if (n.st) ST.push([T, st = n.st]); }
      else { if (n.s) { s = n.s; SS.push([q[0], s]); } if (n.st) ST.push([t0, st = n.st]); } });
    if (pid) { if (!mv || K.length === 1) k.fly(pid, false, [[0, P(at), on]]); else k.fly(pid, mv, K); k.svTurn(pid + '-', ['off', 'ok', 'run', 'bad'], mv, a.st || 'ok', ST); }
    if (id) for (var j = 0; j < 6; j++) (function (j) { k.svTurn(id + 's' + j + '-', ['p', 'b', 'g', 'r'], mv, SS[0][1][j], SS.slice(1).map(function (q) { return [q[0], q[1][j]]; })); })(j);
  };
  // a status word below its station, in one or more lines; blue = { part: 'ImagePull' } the part that names the station
  Q.word = function (at, y, L, kind, o, f) { f = f || {}; var K = Q.KD[kind || 'n'], z = f.z || 20, w = Math.max.apply(null, L.map(function (q) { return q.replace(/<[^>]*>/g, '').length; })) * z * .602 + 24, h = L.length * z * 1.25 + 14, x = (at > 20 ? at : Q.X(at)) - w / 2; if (x < 90) x = 90; if (x + w > 1190) x = 1190 - w;
    return part((f.id ? '<g id="' + f.id + '">' : '') + hl(x, y, w, h, 10) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + K[0] + '" stroke="' + K[1] + '" stroke-width="2"/>' + L.map(function (q, i) { return mo(x + w / 2, y + z * 1.12 + 5 + i * z * 1.25, q, z, 'middle', 700, K[2]); }).join('') + (f.id ? '</g>' : ''), KP(o)); };

  // ---- the list of the questions, at the side
  Q.LX = 932; Q.LW = 252; Q.LQ = ['at which station?', 'what did it try?', 'what did it say?', 'does a call arrive?'];
  Q.list = function (o, rows, f) {
    f = f || {}; var x = f.x || Q.LX, y = f.y || 104, w = Q.LW, n = rows.length, h = f.h || 366, rh = (h - 16) / n, s = part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="15"/>', KP(Object.assign({}, o, { now: [] })));
    rows.forEach(function (r, i) { var q = Q.QT[i], yy = y + 8 + rh * i, cy = yy + rh / 2, c = Q.C[q[2]], A = r.a, N = r.no, ans = A || N, mk = function (z) { return { on: z[1], wait: z[2] }; }, bg = function (col) { return '<rect class="own" x="' + (x + 7) + '" y="' + (yy + 3) + '" width="' + (w - 14) + '" height="' + (rh - 6) + '" rx="11" fill="' + col + '"/>'; };
      if (A) s += part(bg('#E1F0E6'), mix(o, Object.assign(mk(A), { now: [] }))); if (N) s += part(bg('#EEF0F4'), mix(o, Object.assign(mk(N), { now: [] })));
      s += part('<rect class="hl" x="' + (x + 6) + '" y="' + (yy + 2) + '" width="' + (w - 12) + '" height="' + (rh - 4) + '" rx="12"/>' + k.known(q[1], x + 37, cy, 44, { c: c }) + tx(x + 68, cy - 7, (i + 1) + ' ' + q[0], 23, 'start', 700), mix(o, { now: r.now || [] }));
      var line = function (z, col, oo) { return part(tx(x + 68, cy + 22, z, 20, 'start', 600, col), mix(o, Object.assign({ now: [] }, oo))); };
      if (!ans || ans[1] > 0) s += line(r.q || Q.LQ[i], Q.C.MUT, ans ? { off: ans[1] + (ans[2] || '') } : {});
      if (A) s += line(A[0], Q.C.OK, Object.assign(mk(A), r.b ? { off: r.b[1] + (r.b[2] || '') } : {})) + (r.b ? line(r.b[0], Q.C.OK, mk(r.b)) : '') + part(Q.sign(x + w - 28, cy - 14, 11, 'g'), mix(o, Object.assign(mk(A), { now: [] }))); if (N) s += line(N[0], '#46536C', mk(N)) + part(Q.sign(x + w - 28, cy - 14, 11, 'n'), mix(o, Object.assign(mk(N), { now: [] }))); });
    return s;
  };

  // ---- the ladder: two rails and five steps. rows (from the bottom): [name, line, o, state]; state: '' white, 'dash' empty, 'g', 'r', 'n'
  Q.LD = function (y, H, i) { var ph = (H - 40) / 5; return [y + 20 + (4 - i) * ph + 6, ph - 12]; };
  Q.rails = function (x, y, w, H, o) { return part('<g class="own">' + [x, x + w - 16].map(function (X) { return '<rect x="' + X + '" y="' + y + '" width="16" height="' + H + '" rx="8" fill="#B9A58A" stroke="#8C7657" stroke-width="1.800"/>'; }).join('') + '</g>', KP(Object.assign({ now: [] }, o))); };
  Q.step = function (x, y, w, H, i, line, o, st, f) { f = f || {}; var p = Q.LD(y, H, i), q = Q.QT[i], X = x + 5, WW = w - 10, F = { '': ['#FFFFFF', '#8C7657'], dash: ['#FBFCFE', '#A9B9D6'], g: ['#E1F0E6', '#5E9E78'], r: ['#F8E3DC', '#C0664F'], n: ['#EEF0F4', '#A9B4C6'], b: ['#DCE8FB', '#5E8FDD'] }[st || ''], z = Math.min(44, p[1] - 12), two = line && p[1] > 60, cy = p[0] + p[1] / 2;
    return part(hl(X, p[0], WW, p[1], 11) + '<rect class="own" x="' + X + '" y="' + p[0] + '" width="' + WW + '" height="' + p[1] + '" rx="11" fill="' + F[0] + '" stroke="' + F[1] + '" stroke-width="2.200"' + (st === 'dash' ? ' stroke-dasharray="9 8"' : '') + '/>' + (f.blank ? '' : k.known(q[1], X + 16 + z / 2, cy, z, { c: st === 'dash' || st === 'n' ? '#9AA5B8' : Q.C[q[2]] }) + tx(X + z + 30, two ? cy - 6 : cy + 9, (i + 1) + ' ' + q[0], f.z || 27, 'start', 700, st === 'dash' || st === 'n' ? Q.C.MUT : 0) + (line ? two ? tx(X + z + 30, cy + 25, line, f.lz || 23, 'start', 600, st === 'r' ? Q.C.BAD : st === 'g' ? '#1F5B3E' : '#46536C') : tx(X + 200, cy + 8, line, f.lz || 23, 'start', 600, st === 'r' ? Q.C.BAD : st === 'g' ? '#1F5B3E' : '#46536C') : '') + (st === 'g' ? Q.sign(X + WW - 28, cy, 14, 'g') : st === 'r' ? Q.sign(X + WW - 28, cy, 14, 'r') : '')), KP(o)); };
})();
