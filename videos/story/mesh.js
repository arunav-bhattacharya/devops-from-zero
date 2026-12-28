/* The proxy beside a service, and the calls between them: for d58, d59 (Istio) and d60 (Linkerd), the three films with the shop Wheelhouse. It needs known.js, brands.js, lib.js and camera.js. Copy it, or load it as a shared file.
   Nothing here knows a story: names, places and times come from the scene. (x, y) = the upper left corner if nothing else is said. o = the options of part(): on, off, wait, now. mv = the second value of go[n].
   Colours: a service is a container in its own colour (M.C), each proxy has the same blue. Red = no answer, green = an answer, slate = taken out on purpose.

   THINGS (each gives a finished part)
     M.app(x, y, w, h, 'Copy A', o, { sign: 'python', c: M.C.delivery, sub: 'delivery-a', fs })    a service as a container with its name on a plate. Signs of this course: 'wheelhouse' (the shop), 'python', 'java', 'nodejs', 'payments', 'stock', 'newsletter'
     M.proxy(x, y, w, h, o, { t: 'Envoy', sign: 'envoy', fs, badge: 'certificate' })               the proxy. t: 0 = only its sign (for a small one). badge: a small tile on its corner
     M.pair(x, y, w, h, 'Shop', o, { sign, c, gap, pw, o2, proxy: {...}, pod: 'shop', side: 'left' })    a service with its proxy beside it. o2 = when the proxy comes. pod: a name = the two stand in one Pod. pw: the width of the proxy. side: where the proxy stands ('right')
     M.badge(x, y, 'certificate', o)                a small tile with a white edge, for the corner of a proxy (lock, count, rule ...): any name of k.known
     M.light(x, y, 'health: ok', o)                 a small sign with a green light, 36 high; the fifth value 1 = red
     M.timetable(x, y, w, h, 'Thursday', o)         the timetable behind a copy         M.pause(x, y, z, o)   the blue pause sign, (x, y) = its middle
     M.closed(x, y, z, o, 'Out for 30 s')           the closed sign: the proxy took this copy out of its list. (x, y) = the middle of the sign, z = its size (1 = 54 wide). Words: at its right
     M.paper(x, y, z, o)                            a small sheet with settings, (x, y) = its middle
   A CLOCK
     M.clock(id, x, y, r, o, { c, dark })           a clock with a hand and a ring that fills. (x, y) = its middle
     M.clockTo(id, mv, [[ms, turns], ...])          in EACH go: the hand at these times. 1 = one full turn = the limit is reached. With mv false the last one stands there
   A CALL
     M.call(id, { z })                              one call as a round sign that travels; draw it last. In all sentences without it: M.callOff(id)
     M.callTo(id, mv, [{ at: ms, p: [x, y], s: 'go' }, { at: ms, to: 'M100,200 H400', ms: 600, s: 'go' }, { at: ms, s: 'wait' }, { at: ms, off: 1 }])
         p = it stands there (at: 0 = it was there in the sentence before, so it does not fade in), to = it goes along this path, s = its state from this moment, off = it is gone
         states: 'go' (blue, on its way), 'wait' (a small clock), 'ok' (green tick: the answer), 'bad' (red cross: no answer), 'retry' (blue with a round arrow: the second try)
     M.turn(['a', 'b'], mv, start, [[ms, 'b'], ...])        one of several drawings with these ids stands there; it changes at once
   ONE SERVICE CALLS ANOTHER THROUGH TWO PROXIES (the picture of a mesh)
     M.route([ax, ay], [px, py], [qx, qy], [bx, by])        gives { there, back }: the path app, proxy, proxy, app, and the way back; for M.callTo
   MORE
     M.anim(id, mv, 'scaleX', [[ms, value], ...])           an own movement: scaleX (around x = 0 of its group), rotate (degrees) or dash (0 to 1 of a line with pathLength 1) */
(function () {
  var k = KIT, t = k.work, part = k.part, KP = t.KP, FLY = k.fly, INK = '#1F2A44', M = k.mesh = {}, BLUE = '#2F6FD8', OKC = '#3F8F5F', BADC = '#B4553F', SLATE = '#5F6F8C';
  M.C = { shop: '#2F7F8C', delivery: '#5C7FA8', payments: '#7A5FB4', stock: '#8A6A3A', newsletter: '#8C5F78', proxy: '#2F5FD0' };
  var line = function (s) { return '<g transform="scale(.66) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + s + '</g>'; };
  k.known.add('wheelhouse', 'Wheelhouse', M.C.shop, line('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2.200" fill="#fff"/><path d="M12 2v7.800M12 14.200V22M2 12h7.800M14.200 12H22M4.930 4.930l5.500 5.500M13.570 13.570l5.500 5.500M19.070 4.930l-5.500 5.500M10.430 13.570l-5.500 5.500" stroke-width="1.400"/>'));
  k.known.add('nodejs', 'Node.js', '#4C8A45', line('<path d="M12 1.800l8.900 5.100v10.200L12 22.200l-8.900-5.100V6.900z"/><path d="M10 8.500v6.300a2 2 0 0 1-3.300 1.500M17 10.200c-.4-1-1.300-1.500-2.500-1.500-1.500 0-2.500.7-2.500 1.800 0 2.600 5.200 1.200 5.200 3.900 0 1.200-1.100 2-2.700 2-1.500 0-2.600-.6-2.900-1.800" stroke-width="1.700"/>'));
  k.known.add('payments', 'Payments', M.C.payments, line('<rect x="2" y="5" width="20" height="14" rx="2.500"/><path d="M2 10h20M6 15h4"/>'));
  k.known.add('stock', 'Stock', M.C.stock, line('<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>'));
  k.known.add('newsletter', 'Newsletter', M.C.newsletter, line('<rect x="2.500" y="4.500" width="19" height="15" rx="2.500"/><path d="M3 7l9 6 9-6"/>'));
  k.known.add('library', 'Library', '#7A6CA4', line('<path d="M4 19.500A2.500 2.500 0 0 1 6.500 17H20V3H6.500A2.500 2.500 0 0 0 4 5.500zM4 19.500A2.500 2.500 0 0 0 6.500 22H20v-5"/>'));
  var tx = function (x, y, s, z, c, w, a) { return '<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + z + 'px;font-weight:' + (w || 600) + ';fill:' + (c || INK) + '">' + s + '</text>'; };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 16) + '"/>'; };
  M.tx = tx; M.hl = hl;

  // ---- movements
  M.anim = function (id, mv, kind, keys) {
    if (mv && k.fly !== FLY) { keys = [keys[0]]; mv = false; }      // before the first word of a step the engine asks for its first picture only
    if (!mv) keys = [keys[keys.length - 1]]; if (keys.length === 1) keys = [keys[0], [10].concat(keys[0].slice(1))];
    var T = 0; keys = keys.map(function (q) { T = Math.max(T, q[0] * k.RATE); return [T, q[1], q[2]]; }); var D = T || 1;
    if (keys[0][0] > 0 && mv) keys.unshift([0, keys[0][1]]);
    k.el(id).animate(keys.map(function (q, i) { var f = { offset: mv ? q[0] / D : i / (keys.length - 1), easing: q[2] || 'linear' }; if (kind === 'dash') f.strokeDashoffset = String(1 - q[1]); else f.transform = kind === 'rotate' ? 'rotate(' + q[1] + 'deg)' : 'scaleX(' + q[1] + ')'; return f; }), { duration: mv ? D : 1, fill: 'forwards' });
  };
  M.turn = function (ids, mv, start, keys) { var end = keys && keys.length ? keys[keys.length - 1][1] : start; ids.forEach(function (id) { if (!mv || !keys || !keys.length) { k.see(id, id === end); return; }
    var K = [[0, [0, 0], id === start ? 1 : 0, 'steps(1,end)']]; keys.forEach(function (w) { K.push([w[0], [0, 0], w[1] === id ? 1 : 0, 'steps(1,end)']); }); K.push([keys[keys.length - 1][0] + 20, [0, 0], id === end ? 1 : 0]); k.fly(id, mv, K); }); };

  // ---- things
  M.app = function (x, y, w, h, name, o, f) { f = f || {}; return part(hl(x, y, w, h) + k.crate(x, y, w, h, name, { sign: f.sign, c: f.c || M.C.shop, fs: f.fs || 24, sub: f.sub }) , KP(o)); };
  M.badgeS = function (x, y, name, z) { z = z || 38; return '<g class="own"><rect x="' + (x - z / 2 - 4) + '" y="' + (y - z / 2 - 4) + '" width="' + (z + 8) + '" height="' + (z + 8) + '" rx="' + (z * .3 + 3) + '" fill="#fff"/></g>' + k.known(name, x, y, z); };
  M.badge = function (x, y, name, o, z) { return part(M.badgeS(x, y, name, z), KP(Object.assign({ now: [] }, o))); };
  M.proxyS = function (x, y, w, h, f) {
    f = f || {}; var name = f.t === undefined ? 'Envoy' : f.t, fs = f.fs || 24, z = name ? fs * 1.6 : Math.min(w, h) * .62, tw = name ? k.tw2(name, fs, 650) + 10 : 0, x0 = x + (w - z - tw) / 2;
    return '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + k.grad(['#EAF1FF', '#CFDFFC']) + '" stroke="' + M.C.proxy + '" stroke-width="3"/></g>' + k.known(f.sign || 'envoy', x0 + z / 2, y + h / 2 - (f.sub ? 13 : 0), z) + (name ? tx(x0 + z + 10, y + h / 2 + fs * .35 - (f.sub ? 13 : 0), name, fs, INK, 650) : '') + (f.sub ? tx(x + w / 2, y + h / 2 + 34, f.sub, 20, '#3A4866', 550, 'middle') : '') + (f.badge ? M.badgeS(x + w - 6, y + 6, f.badge) : '');
  };
  M.proxy = function (x, y, w, h, o, f) { return part(hl(x, y, w, h, 20) + M.proxyS(x, y, w, h, f), KP(o)); };
  M.pair = function (x, y, w, h, name, o, f) {
    f = f || {}; var g = f.gap === undefined ? 14 : f.gap, pw = f.pw || h, L = f.side === 'left', aw = w - pw - g, s = '';
    if (f.pod) s += part('<g class="own"><rect x="' + (x - 14) + '" y="' + (y - 46) + '" width="' + (w + 28) + '" height="' + (h + 60) + '" rx="16" fill="#EEF4FF" stroke="#326CE5" stroke-width="2.200"/></g>' + k.known('pod', x + 10, y - 23, 28) + tx(x + 31, y - 16, f.pod, 20), KP(Object.assign({}, o, { now: [] })));
    return s + M.app(L ? x + pw + g : x, y, aw, h, name, o, f) + M.proxy(L ? x : x + aw + g, y, pw, h, f.o2 || o, Object.assign({ t: 0 }, f.proxy));
  };
  M.light = function (x, y, s, o, bad) { var w = k.tw2(s, 20, 600) + 50; return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="48" rx="22"/><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="36" rx="18" fill="' + (bad ? '#F9E6E0' : '#E6F4EA') + '" stroke="' + (bad ? BADC : OKC) + '" stroke-width="1.800"/><circle cx="' + (x + 20) + '" cy="' + (y + 18) + '" r="10" fill="' + (bad ? BADC : '#38B26A') + '" fill-opacity=".25"/><circle cx="' + (x + 20) + '" cy="' + (y + 18) + '" r="6.500" fill="' + (bad ? BADC : '#2FA35E') + '"/></g>' + tx(x + 36, y + 25, s, 20, bad ? '#8E3A26' : '#1F5B3E'), KP(o)); };
  M.timetable = function (x, y, w, h, day, o) { return part(hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="11"/><g class="own"><path d="M' + x + ',' + (y + 34) + ' V' + (y + 11) + ' a11,11 0 0 1 11,-11 H' + (x + w - 11) + ' a11,11 0 0 1 11,11 V' + (y + 34) + ' Z" fill="#E3EAF6"/></g>' + tx(x + 14, y + 24, 'Timetable', 20, '#3A4866', 600) + tx(x + 14, y + 34 + (h - 34) / 2 + 8, day, 23, INK, 650), KP(o)); };
  M.pauseS = function (x, y, z) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + z + '" fill="#fff"/><circle cx="' + x + '" cy="' + y + '" r="' + (z - 3) + '" fill="' + k.twoTone(BLUE) + '"/><path d="M' + (x - z * .25) + ',' + (y - z * .36) + ' v' + z * .72 + ' M' + (x + z * .25) + ',' + (y - z * .36) + ' v' + z * .72 + '" stroke="#fff" stroke-width="' + z * .24 + '" stroke-linecap="round"/></g>'; };
  M.pause = function (x, y, z, o) { return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + (z + 6) + '"/>' + M.pauseS(x, y, z), KP(o)); };
  M.closedS = function (x, y, z) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + 27 * z + '" fill="#fff" stroke="#C6D1E4" stroke-width="1.200"/><circle cx="' + x + '" cy="' + y + '" r="' + 23.5 * z + '" fill="' + k.twoTone(SLATE) + '"/><rect x="' + (x - 14 * z) + '" y="' + (y - 4.2 * z) + '" width="' + 28 * z + '" height="' + 8.4 * z + '" rx="' + 2 * z + '" fill="#fff"/></g>'; };
  M.closed = function (x, y, z, o, words) { var w = words ? k.tw2(words, 21, 600) + 27 * z + 18 : 0; return part((words ? '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 28) + '" width="' + (w + 12) + '" height="56" rx="20"/><rect class="sheet" x="' + x + '" y="' + (y - 22) + '" width="' + w + '" height="44" rx="14"/>' + tx(x + 27 * z + 7, y + 7.5, words, 21) : '') + M.closedS(x, y, z), KP(o)); };
  M.paperS = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')"><path d="M-14,-18 H7 L14,-11 V18 H-14 Z" fill="#fff" stroke="' + M.C.proxy + '" stroke-width="2.200" stroke-linejoin="round"/><path d="M-8,-7 H5 M-8,0 H8 M-8,7 H4" stroke="#7F9FE0" stroke-width="2.600" stroke-linecap="round"/></g>'; };
  M.paper = function (x, y, z, o) { return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + 26 * (z || 1) + '"/>' + M.paperS(x, y, z), KP(o)); };

  // ---- a clock
  M.clock = function (id, x, y, r, o, f) {
    f = f || {}; var c = f.c || BLUE, i, s = '<g class="own" transform="translate(' + x + ' ' + y + ')"><circle r="' + r + '" fill="#fff" stroke="' + (f.dark ? '#5A6478' : '#C6D1E4') + '" stroke-width="1.600"/>';
    for (i = 0; i < 12; i++) s += '<path d="M0,' + -(r * .68) + ' V' + -(r * .58) + '" stroke="#8794AE" stroke-width="' + Math.max(1.4, r * .05) + '" stroke-linecap="round" transform="rotate(' + i * 30 + ')"/>';
    s += '<g transform="rotate(-90)"><circle id="' + id + 'r" r="' + r * .84 + '" fill="none" stroke="' + c + '" stroke-width="' + r * .2 + '" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/></g><g id="' + id + 'h"><path d="M0,0 V' + -r * .56 + '" stroke="' + INK + '" stroke-width="' + Math.max(2.4, r * .09) + '" stroke-linecap="round"/></g><circle r="' + Math.max(2.6, r * .09) + '" fill="' + INK + '"/></g>';
    return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + (r + 6) + '"/>' + s, KP(Object.assign({ now: [] }, o)));
  };
  M.clockTo = function (id, mv, keys) { M.anim(id + 'h', mv, 'rotate', keys.map(function (q) { return [q[0], q[1] * 360]; })); M.anim(id + 'r', mv, 'dash', keys.map(function (q) { return [q[0], Math.min(1, q[1])]; })); };

  // ---- a call
  var LOOK = {
    go: '<circle r="13" fill="#fff"/><circle r="10" fill="' + BLUE + '"/>',
    wait: '<circle r="17" fill="#fff"/><circle r="14" fill="#fff" stroke="' + BADC + '" stroke-width="3.400"/><path d="M0,-7.500 V0 L5,3.200" fill="none" stroke="' + BADC + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    ok: '<circle r="17" fill="#fff"/><circle r="14" fill="' + OKC + '"/><path d="M-6,.5 l4.300,4.400 l7.700,-9" fill="none" stroke="#fff" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/>',
    bad: '<circle r="17" fill="#fff"/><circle r="14" fill="' + BADC + '"/><path d="M-5,-5 l10,10 m0,-10 l-10,10" stroke="#fff" stroke-width="3.200" stroke-linecap="round"/>',
    retry: '<circle r="17" fill="#fff"/><circle r="14" fill="' + BLUE + '"/><path d="M6.500,-3.500 A7.400,7.400 0 1 0 7.400,1.500" fill="none" stroke="#fff" stroke-width="2.800" stroke-linecap="round"/><path d="M7.800,-8.600 V-2.800 H2" fill="none" stroke="#fff" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>' };
  var ST = Object.keys(LOOK); M.look = LOOK;
  M.callS = function (x, y, s, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')">' + LOOK[s] + '</g>'; };      // a call that stands still, as a plain drawing
  M.call = function (id, o) { return part('<g id="' + id + '" opacity="0"><g class="own" transform="scale(' + (o && o.z || 1.15) + ')">' + ST.map(function (s) { return '<g id="' + id + '-' + s + '">' + LOOK[s] + '</g>'; }).join('') + '</g></g>', { on: 0, cls: 'keep' }); };
  M.callOff = function (id) { k.see(id, 0); };
  M.pts = function (d, n) { var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'), a = [], i, L; p.setAttribute('d', d); L = p.getTotalLength(); for (i = 0; i <= n; i++) { var f = i / n, e = f < .5 ? 2 * f * f : 1 - 2 * (1 - f) * (1 - f), q = p.getPointAtLength(L * e); a.push([q.x, q.y]); } return a; };
  M.callTo = function (id, mv, list) {
    var P = [], S = [], xy = null, on = 0, first = list[0]; list.forEach(function (q) {
      if (q.p) { if (xy) P.push([q.at, xy, on]); xy = q.p; on = 1; if (q.at) P.push([q.at, xy, 0], [q.at + 120, xy, 1]); else P.push([0, xy, 1]); }
      if (q.to) { var a = M.pts(q.to, 16), m = q.ms || 600; if (!on) { P.push([q.at, a[0], 0]); } on = 1; a.forEach(function (z, i) { P.push([q.at + (i ? 0 : 1) + m * i / 16, z, 1]); }); xy = a[16]; }
      if (q.s) S.push([q.at, id + '-' + q.s]);
      if (q.off) { P.push([q.at, xy, 1], [q.at + 160, xy, 0]); on = 0; } });
    if (!mv) { var z = P[P.length - 1]; k.fly(id, false, [[0, z[1], z[2]]]); M.turn(ST.map(function (s) { return id + '-' + s; }), false, S.length ? S[S.length - 1][1] : id + '-go'); return; }
    if (P[0][0] > 0 || !P[0][2]) P.unshift([0, P[0][1], 0]); P.push([P[P.length - 1][0] + 30, P[P.length - 1][1], P[P.length - 1][2]]); k.fly(id, mv, P); M.turn(ST.map(function (s) { return id + '-' + s; }), mv, S[0] ? S[0][1] : id + '-go', S.slice(1));
  };
  M.route = function (a, p, q, b) { var L = function (l) { return 'M' + l.map(function (z) { return z.join(','); }).join(' L'); }; return { there: L([a, p, q, b]), back: L([b, q, p, a]) }; };
})();
