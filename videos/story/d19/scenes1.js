/* Steps 2 to 4: the small copy of the shop and its slow line, then the comparison: the suitcase with the shirts at the bottom, and the same suitcase with the shirts on top. The lines of the terminal are from redo/brief/runs/d19/film2.log. */
(function () {
  // a lone dot with a line under it looks like another sign, and the dot of docker build is important here
  Object.keys(KIT.LINES).forEach(function (q) { KIT.LINES[q] = KIT.LINES[q].replace(' text-decoration="underline">.</tspan>', '>.</tspan>'); });
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, each = k.each, Q = PRO.Q, F = 2.36, HT = k.HT19;

  S[2] = function () {
    k.dir = 'nailbox';
    var s = '', X = 452, W = 732, T = k.tt(X, 96, W, 246, 'Terminal', { on: 4, wait: 0 }, 35, 71), LW = 332, i;
    s += t.who('cu3', 156, 208, 1.3, { on: 0, now: ['1@ines', '2@she'] }, {}, 0) + part(text(232, 150, 'Ines', { s: 'font-size:28px;font-weight:700' }) + text(232, 184, 'A developer', { c: 'k' }), KP({ on: 0, now: ['1@works'] }));
    s += k.duoI('nailbox', 96, 246, LW, 'Nailbox', 'A shop for tools', { on: 1, now: ['1@nailbox'], wait: '@nailbox' }, {}, { on: 1, off: '2@small', wait: '@shop' }) + t.txt(190, 319, 'A small copy', { on: 2, wait: '@small' }, { c: 'k' });
    [['pillow', 'For photos', '@photos'], ['reportlab', 'For invoices', '@invoices'], ['stripe', 'For payments', '@payments']].forEach(function (q, i) { s += k.duoI('package', 96, 356 + i * 98, LW, q[0], q[2] ? q[1] : '', { on: 2, now: ['3' + q[2]], wait: L(2, '@libraries', 0) + i * 160 }, {}, { on: 3, wait: q[2] }); });
    // before the first build: her real shop with its many libraries, and the small copy with three
    s += k.card19(X, 96, W, 246, text(X + 30, 144, 'Her real shop', { s: 'font-size:28px;font-weight:700' }) + text(X + 30, 180, 'Many libraries', { c: 'k' }) + text(X + W - 30, 144, 'Example', { a: 'end', c: 'k' }), { on: 1, off: 4, now: ['1@shop'], wait: '@shop' }) + k.grid(X + 30, 212, 20, 60, 34, '#6A5BA6', { on: 1, off: 4, wait: '@shop' });
    s += k.card19(X, 366, W, 180, text(X + 30, 414, 'The small copy', { s: 'font-size:28px;font-weight:700' }) + text(X + 30, 450, 'Only three libraries', { c: 'k' }), { on: 2, off: 4, now: ['2@copy'], wait: '@small' }) + k.grid(X + 30, 484, 3, 3, 34, '#6A5BA6', { on: 2, off: 4, wait: '@three' });
    // the end of the first build
    s += T.s + T.idle('4@builds', 4) + T.l(0, '$ docker build -t nailbox:1.0 .', { on: 4, now: ['4@builds'], wait: '@builds' });
    [['1/4', 'FROM docker.io/library/python:3.13-slim', '0.0s', []], ['2/4', 'WORKDIR /app', '0.0s', []], ['3/4', 'COPY . .', '0.8s', ['5@copies']], ['4/4', 'RUN pip install -r requirements.txt', '10.8s', []]].forEach(function (q, i) { s += T.l(i + 1, k.bl(0, q[0], q[1], q[2], 57), { on: 4, off: i === 3 ? '6@install' : 0, now: q[3], wait: L(4, '@reads', 0) + i * 200 }); });
    s += T.l(4, k.bl(0, '4/4', 'RUN pip install -r requirements.txt', '10.8s', 57), { on: 6, now: ['6@install'], wait: '@install' }, 1);
    // the time of the two steps as bars, and the large shop
    s += k.hole(X, 356, W, 290, ['Where does the time go?'], { on: 4, off: '5@step', wait: '@time' }, 'font-size:27px;font-weight:650');
    s += part('<rect class="sheet" x="' + X + '" y="356" width="' + W + '" height="290" rx="14"/>', KP({ on: 5, now: [], wait: '@step' }));
    var bar = function (y, a, b, w, c, o, o2) { return part(k.hl19(X + 14, y - 26, W - 28, 52, 8) + text(X + 30, y + 8, a, B) + '<rect class="own" x="' + (X + 204) + '" y="' + (y - 17) + '" width="' + w + '" height="34" rx="6" fill="' + c + '"/>' + text(X + 204 + w + 14, y + 8, b, { s: 'font-size:24px;font-weight:700' }), KP(o)); };
    s += bar(398, 'Copy the files', '0.8 s', 29, '#3F6BA8', { on: 5, now: ['5@step'], wait: '@copies' }) + bar(454, 'pip install', '10.8 s', 390, '#B4553F', { on: 6, now: ['6@install'], wait: '@install' });
    s += part('<path d="M' + (X + 30) + ',490 H' + (X + W - 30) + '" stroke="#D5DDEA" stroke-width="1.800"/>' + text(X + 30, 530, 'Her real shop', B) + text(X + 30, 562, 'Example', { c: 'k' }), KP({ on: 7, now: [], wait: '@real' })) + k.grid(X + 204, 510, 20, 60, 25, '#6A5BA6', { on: 7, wait: '@many' }) + part(text(X + 204, 624, 'pip install: more than 10 minutes', { s: 'font-size:27px;font-weight:700;fill:#8E3A26' }), KP({ on: 7, now: [], wait: '@ten' }));
    return { s: s, dy: 0 };
  };

  // ---- the bed, the suitcase on it, and Ines behind it. All places are in the units of the drawing
  var C = [410, 478], at = function (u, v, z) { var p = Q(0, 0, u, v, z || 0); return [C[0] + F * p[0], C[1] + F * p[1]]; }, BED = 24, CU = 56, PLACE = { b1: [-62, 19], b2: [-14, 19], f1: [-38, -17] };
  var room = function (o) {
    var P = PRO, b = P.box, s = P.shadow(0, 0, -92, 92, -40, 40) + b(0, 0, -96, -91, -40, 40, 0, 52, P.OAK) + b(0, 0, -92, 92, -39, 39, 5, 14, P.OAK) + b(0, 0, -91, 91, -38, 38, 14, 24, { t: '#EEF2F8', l: '#D9E1EE', r: '#C3CEDF' }) + b(0, 0, -88, -70, -26, 26, 24, 31, { t: '#FFFFFF', l: '#EEF1F6', r: '#DCE3ED' });
    return part('<g transform="translate(' + C + ') scale(' + F + ')">' + s + '</g>', KP(o));
  };
  var ines = function (o, f) { var p = at(-60, 58, 0); return part(k.halo(p[0], p[1], 27 * F, 13 * F) + k.draw('Figure', p[0], p[1], F * 1.02, Object.assign({ pose: 'stand' }, k.INES, f)), KP(o)) + part(k.label(p[0] - 84, p[1] - 150, 'Ines'), KP(Object.assign({}, o, { now: [] }))); };
  var caseB = function (o) { var p = at(CU, 0, BED); return part('<g transform="translate(' + p + ') scale(' + F + ')">' + k.caseBack() + '</g>', KP(o)); }, caseF = function (o) { var p = at(CU, 0, BED); return part('<g transform="translate(' + p + ') scale(' + F + ')">' + k.caseFront() + '</g>', KP(Object.assign({}, o, { now: [] }))); };
  // a thing stands at its place on the bed; off(z) = the way to its place in the suitcase
  var thing = function (id, kind, pl, o, extra) { var p = at(pl[0], pl[1], BED); return part('<g id="' + id + '"><g transform="translate(' + p + ') scale(' + F + ')">' + (extra || k.thing19(kind)) + '</g></g>', KP(Object.assign({ on: 0, now: [], cls: 'keep' }, o))); };
  var way = function (pl, z) { var a = at(pl[0], pl[1], BED), b = at(CU, 0, BED + z); return [b[0] - a[0], b[1] - a[1]]; };
  // in: from the bed over the edge into the case; out: the way back
  var fly = function (id, mv, w, at0, ms, dir) { var up = [w[0] * .85, w[1] - 120 * F / 2], K = dir === 'in' ? [[0, 0], [w[0], w[1] - 150], w] : [w, [w[0], w[1] - 150], [0, 0]]; k.go(id, mv, [[0, K[0]], [at0, K[0]], [at0 + ms * .6, K[1]], [at0 + ms, K[2]]]); };
  var RX = 770, RW = 414;
  // the order in the suitcase as a list at the right: the same places as in the case, from the bottom
  var row = function (i, kind, a, b, o, c, o2) { var y = 428 - i * 116; return part(k.hl19(RX + 18, y, RW - 36, 102, 12) + '<rect class="own" x="' + (RX + 18) + '" y="' + y + '" width="' + (RW - 36) + '" height="102" rx="12" fill="' + (c || '#F3F6FB') + '" stroke="#A9B9D6" stroke-width="1.600"/><g transform="translate(' + (RX + 76) + ' ' + (y + (kind === 'shoes' ? 62 : 64)) + ') scale(1.22)">' + (kind === 'shirt' ? k.shirt19(0, k.SH19[0]) : k.thing19(kind)) + '</g>' + text(RX + 146, y + 45, a, { s: 'font-size:25px;font-weight:700' }), KP(o)) + part(text(RX + 146, y + 78, b, { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] }))); };
  var sheet = function (s, o) { return part('<rect class="sheet" x="' + RX + '" y="96" width="' + RW + '" height="550" rx="16"/>' + text(RX + RW / 2, 142, s, { a: 'middle', s: 'font-size:25px;font-weight:700' }) + '<path d="M' + (RX + 18) + ',544 H' + (RX + RW - 18) + '" stroke="#8DA3C4" stroke-width="5" stroke-linecap="round"/>', KP(Object.assign({ now: [] }, o))); };

  S[3] = function () {
    var s = room({ on: 0 }) + ines({ on: 0, now: ['2@ines', '3@she', '5@she'] }), z = k.stand19(['shirts', 'shoes', 'jacket']), PL = { shirts: PLACE.b1, shoes: PLACE.b2, jacket: PLACE.f1 }, W = {}, ks = ['shirts', 'shoes', 'jacket'];
    ks.forEach(function (q) { W[q] = way(PL[q], z[q]); });
    s += caseB({ on: 0, now: ['1@suitcase'] }) + ks.map(function (q) { return thing('s3' + q, q, PL[q]); }).join('') + caseF({ on: 0 });
    s += sheet('Her suitcase', { on: 0 });
    s += row(0, 'shirts', 'Shirts', 'At the bottom', { on: 2, now: ['2@shirts', '3@shirts', '4@shirt'], wait: '@shirts' }, 0, { on: 3, wait: '@bottom' }) + t.txt(RX + 146, 506, 'In first', { on: 2, off: '3@bottom', wait: '@first' }, { c: 'k' });
    s += row(1, 'shoes', 'Shoes', 'In the middle', { on: 2, off: '4@shoes', now: ['2@shoes'], wait: '@shoes' }) + row(2, 'jacket', 'Heavy jacket', 'On top', { on: 2, off: '4@jacket', now: ['2@jacket'], wait: '@jacket' });
    s += row(1, 'shoes', 'Shoes', 'Out, and in again', { on: 5, now: ['5@shoes'], wait: '@shoes' }) + row(2, 'jacket', 'Heavy jacket', 'Out, and in again', { on: 5, now: ['5@jacket'], wait: '@jacket' });
    s += t.txt(RX + RW / 2, 602, 'She needs a clean shirt', { on: 3, off: 5, wait: '@needs' }, { a: 'middle', s: 'font-size:25px;font-weight:650' }) + t.txt(RX + RW / 2, 602, 'All this, each morning', { on: 5, wait: '@each' }, { a: 'middle', s: 'font-size:25px;font-weight:650' });
    return { s: s, dy: 0, go: each(5, function (n, mv) {
      var end = n === 1 || n === 0 ? [0, 0, 0] : n === 2 || n === 3 ? [1, 1, 1] : n === 4 ? [0, 0, 0] : [0, 1, 1];
      ks.forEach(function (q, i) { k.go('s3' + q, false, [[0, end[i] ? W[q] : [0, 0]]]); }); if (!mv) return;
      if (n === 2) { var a = L(2, '@shirts', 0), b = Math.max(a + 1000, L(2, '@shoes', 0)), c = Math.max(b + 1000, L(2, '@jacket', 0) - 200); fly('s3shirts', mv, W.shirts, a, 900, 'in'); fly('s3shoes', mv, W.shoes, b, 900, 'in'); fly('s3jacket', mv, W.jacket, c, 900, 'in'); }
      if (n === 4) { var d = L(4, '@jacket', 0), e = Math.max(d + 850, L(4, '@shoes', 0)), f = Math.max(e + 850, L(4, '@gets', 0)); fly('s3jacket', mv, W.jacket, d, 800, 'out'); fly('s3shoes', mv, W.shoes, e, 800, 'out'); fly('s3shirts', mv, W.shirts, f, 800, 'out'); }
      if (n === 5) { var g = L(5, '@shoes', 0), h = Math.max(g + 850, L(5, '@jacket', 0)); fly('s3shoes', mv, W.shoes, g, 800, 'in'); fly('s3jacket', mv, W.jacket, h, 800, 'in'); } }) };
  };

  S[4] = function () {
    var ks = ['jacket', 'shoes', 'shirts'], z = k.stand19(ks), PL = { jacket: PLACE.b1, shoes: PLACE.b2, shirts: PLACE.f1 }, W = {}, off = { off: 5 }, s = '';
    ks.forEach(function (q) { W[q] = way(PL[q], z[q]); }); var two = k.shirt19(0, k.SH19[2]) + k.shirt19(4.7, k.SH19[1]); W.top = way(PL.shirts, z.shirts); 
    s += room({ on: 0, off: 5 }) + ines({ on: 0, off: 5, now: ['1@she', '4@she'] }) + caseB({ on: 0, off: 5, now: ['1@order'] }) + thing('s4jacket', 'jacket', PL.jacket, off) + thing('s4shoes', 'shoes', PL.shoes, off) + thing('s4shirts', 0, PL.shirts, off, two) + thing('s4top', 0, PL.shirts, off, k.shirt19(9.4, k.SH19[0])) + caseF({ on: 0, off: 5 });
    s += sheet('A new order', { on: 0, off: 5 });
    s += row(0, 'jacket', 'Heavy jacket', 'Not each day', { on: 2, off: 5, now: ['2@jacket'], wait: '@jacket' }, 0, { on: 2, off: 5, wait: '@need' }) + row(1, 'shoes', 'Shoes', 'Not each day', { on: 2, off: 5, now: ['2@shoes'], wait: '@shoes' }, 0, { on: 2, off: 5, wait: '@need' }) + row(2, 'shirts', 'Shirts', 'On top, for each day', { on: 3, off: 5, now: ['3@shirts', '4@shirt'], wait: '@shirts' }, 0, { on: 3, off: 5, wait: '@top' });
    s += t.txt(RX + RW / 2, 602, 'All things below stay', { on: 4, off: 5, wait: '@below' }, { a: 'middle', s: 'font-size:25px;font-weight:650' });
    // the two suitcases side by side
    [[360, ['shirts', 'shoes', 'jacket'], 'Shirts at the bottom', 'Take all out, each morning', 0], [920, ks, 'Shirts on top', 'Take one shirt', 1]].forEach(function (q) { s += part(k.hl19(q[0] - 264, 96, 528, 550, 18) + '<rect class="sheet" x="' + (q[0] - 264) + '" y="96" width="528" height="550" rx="18"/>' + k.case19(q[0], 444, 3.1, q[1]) + text(q[0], 580, q[2], { a: 'middle', s: 'font-size:29px;font-weight:700' }) + text(q[0], 618, q[3], { a: 'middle', c: 'k' }), KP({ on: 5, now: ['5@order'], wait: q[4] ? 200 : 0 })); });
    return { s: s, dy: 0, go: each(5, function (n, mv) {
      k.go('s4jacket', false, [[0, n > 1 ? W.jacket : [0, 0]]]); k.go('s4shoes', false, [[0, n > 1 ? W.shoes : [0, 0]]]); k.go('s4shirts', false, [[0, n > 2 ? W.shirts : [0, 0]]]); k.go('s4top', false, [[0, n === 3 ? W.shirts : [0, 0]]]); if (!mv) return;
      if (n === 2) { var a = L(2, '@jacket', 0), b = Math.max(a + 950, L(2, '@shoes', 0)); fly('s4jacket', mv, W.jacket, a, 900, 'in'); fly('s4shoes', mv, W.shoes, b, 900, 'in'); }
      if (n === 3) { var c = L(3, '@shirts', 0); fly('s4shirts', mv, W.shirts, c, 900, 'in'); fly('s4top', mv, W.shirts, c, 900, 'in'); }
      if (n === 4) fly('s4top', mv, W.shirts, L(4, '@takes', 0), 900, 'out'); }) };
  };
})();
