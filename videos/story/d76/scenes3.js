/* Steps 10 to 15: the big picture comes (customers, nginx, shop-old and shop-new), the wheel, one customer in one group, the cookie, the line from 00 to 99, the lines of nginx. */
(function () {
  var k = KIT, S = k.S, M = k.mesh, C = k.cn, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, tx = M.tx, hl = M.hl, NAVY = k.NAVY, INK = '#1F2A44', each = k.each, BADT = 'font-weight:650;fill:#8E4636', OKT = 'font-weight:650;fill:#2F7D55', T21 = 'font-size:21px;font-weight:600', DIR = 'wheelhouse-canary';
  var NW = [7, 31, 52, 74, 88, 103, 121, 146, 163, 190];

  S[10] = function () {
    k.dir = DIR;
    var s = C.world(104, { old: { on: 1, now: ['1@old', '3@old'], wait: '@old' }, 'new': { on: 1, now: ['1@new', '3@new'], wait: '@new' }, oldT: 0, newT: 0, nginx: { on: 4, now: ['4@nginx', '5@nginx'], wait: '@nginx' }, crowd: { on: 4, now: ['5@customers'], wait: '@request' }, wOld: { on: 5, wait: '@decides' }, wNew: { on: 5, wait: '@decides' } });
    s += t.txt(992, 218, 'the old page', { on: 3, wait: '@page' }, { a: 'middle', c: 'k' }) + t.txt(992, 388, 'the new page', { on: 3, wait: '@new' }, { a: 'middle', s: 'font-weight:600;fill:' + C.NEW }) + t.tag('One address', 495, 152, { on: 5, now: ['5@address'], wait: '@address' });
    s = '<g id="u10">' + s + '</g>';
    s += t.who('Tom', 146, 556, 1.1, { on: 2, now: ['2@tom'], wait: '@tom' });
    s += C.term(222, 428, 962, 208, 'Laptop of Tom', { on: 2, wait: '@laptop' }, [0, [' Container wheelhouse-canary-nginx-1 ' + C.tg('Healthy'), { on: 3, wait: '@containers', now: ['4@nginx'] }], [' Container wheelhouse-canary-' + C.tn('shop-new') + '-1 ' + C.tg('Healthy'), { on: 3, wait: '@containers+160', now: ['3@new'] }], [' Container wheelhouse-canary-' + C.to('shop-old') + '-1 ' + C.tg('Healthy'), { on: 3, wait: '@containers+320', now: ['3@old'] }]]);
    s += t.typ('c10', 234, 502, 938, '$ docker compose up -d --wait', { on: 2, now: [], wait: '@laptop+200' }, Math.max(1200, L(2, '@release', 0)), 42);
    return k.typed({ s: s, dy: 0, go: each(5, function (n, mv) { C.up('u10', n, mv, 2, 120, -352); }) }, 5);
  };

  // step 11: the wheel stands in the place of nginx
  S[11] = function () {
    var Y = 130, W = C.W(Y), cy = W.cy, wx = 470, s, O = { on: 2, wait: '@other' }, N = { on: 2, wait: '@blue' }, i, rows, two = {};
    s = part('<rect class="hl" x="90" y="' + (cy - 74) + '" width="196" height="150" rx="16"/>' + C.men(112, cy - 46, 5, 15, 38, 44, 1.15, C.NONE), KP({ on: 0, now: ['2@customer', '5@customer'] })) + C.line('M292,' + cy + ' H314', '#9DB0D0', 4, { on: 0 }, [324, cy]);
    s += C.line(W.old.replace('592,', '614,'), C.OLD, 7, O, [790, W.oy]) + C.line(W['new'].replace('592,', '614,'), C.NEW, 4, N, [790, W.ny]);
    s += C.shop('old', 800, Y, 384, 84, { on: 2, now: ['2@old'], wait: '@each#2' }) + C.shop('new', 800, Y + 170, 384, 84, { on: 2, now: ['2@new', '4@shop'], wait: '@blue' });
    s += C.wheel('w11', wx, cy, 122, { on: 0, now: ['1@wheel', '5@wheel'] });
    s += part(k.known('nginx', wx, cy, 30), KP({ on: 0 }));
    s += part(hl(300, 412, 340, 48) + '<rect class="sheet" x="300" y="412" width="340" height="48" rx="13"/>' + text(470, 445, '1 of 20 = 5 of 100', { a: 'middle', s: 'font-size:26px;font-weight:700' }), KP({ on: 3, now: ['3@same'], wait: '@one' })) + t.tag('Weight', 992, 436, { on: 4, now: ['4@weight#2'], wait: '@weight' });
    s = '<g id="u11">' + s + ['a', 'b', 'c', 'd', 'e'].map(function (q, j) { return C.one('p11' + q, 1.3, C.NONE) + C.one('q11' + q, 1.3, j === 0 ? C.NEW : C.OLD); }).join('') + C.weight('old', Y, 95, { on: 4, now: ['4@weight'], wait: '@weight' }) + C.weight('new', Y, 5, { on: 4, now: ['4@five'], wait: '@weight+250' }) + '</g>';
    // a large number: 200 and 2,000 points
    var sd = 11, dice = function () { sd = sd * 16807 % 2147483647; return sd / 2147483647; }; while (Object.keys(two).length < 100) two[Math.floor(dice() * 2000)] = 1;
    s += part(hl(96, 480, 516, 158) + '<rect class="sheet" x="96" y="480" width="516" height="158" rx="14"/>' + text(120, 514, '200 customers', B) + C.dots(126, 540, 40, 200, 11.9, 4.4, '#B7C1D2', function (i) { return NW.indexOf(i) < 0; }), KP({ on: 6, now: ['6@ten'], wait: 0 })) + C.pic(C.dots(126, 540, 40, 200, 11.9, 5.2, C.NEW, function (i) { return NW.indexOf(i) > -1; }) + tx(588, 514, 'about 10', 24, C.NEW, 700, 'end'), C.pt({ on: 6, wait: '@ten' }));
    s += part(hl(632, 480, 552, 158) + '<rect class="sheet" x="632" y="480" width="552" height="158" rx="14"/>' + text(656, 514, '2,000 customers', B) + C.dots(658, 530, 100, 2000, 5.05, 2, '#B7C1D2', function (i) { return !two[i]; }), KP({ on: 6, now: ['6@thousand'], wait: '@two#2' })) + C.pic(C.dots(658, 530, 100, 2000, 5.05, 3, C.NEW, function (i) { return two[i]; }) + tx(1160, 514, 'about 100', 24, C.NEW, 700, 'end'), C.pt({ on: 6, wait: '@one' }));
    var IN = 'M264,' + cy + ' H330', send = function (q, mv, at, to) { C.walk('p11' + q, mv, [{ at: at, to: IN, ms: 300 }, { at: at + 320, off: 1 }]); C.walk('q11' + q, mv, [{ at: at + 1250, to: W[to].replace('592,', '614,'), ms: 700 }, { at: at + 1960, off: 1 }]); };
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      C.up('u11', n, mv, 6, 40); var u, v, all = ['a', 'b', 'c', 'd', 'e'], off = function (l) { l.forEach(function (q) { C.off(['p11' + q, 'q11' + q]); }); };
      if (mv && n === 2) { u = 100; v = Math.max(u + 2500, L(2, '@each#2', 0)); C.wheelTo('w11', mv, [[0, 0], [u + 200, 0], [u + 1250, 2], [v + 200, 2], [v + 1250, 4.3]]); send('a', mv, u, 'new'); send('b', mv, v, 'old'); off(['c', 'd', 'e']); }
      else if (mv && n === 5) { C.wheelTo('w11', mv, [[0, .3], [250, .3], [1300, 2.62], [1700, 2.62], [2700, 4.45]]); send('c', mv, 50, 'old'); send('d', mv, 1450, 'old'); off(['a', 'b', 'e']); }
      else { M.anim('w11', false, 'rotate', [[0, n < 2 ? 0 : n < 5 ? 108 : 162]]); off(all); } }) };
  };

  // step 12: two requests of one customer
  S[12] = function () {
    var Y = 104, W = C.W(Y), s, tok = function (id, n, c) { return part('<g id="' + id + '" opacity="0"><g class="own"><circle r="19" fill="#fff"/><circle r="16" fill="' + c + '"/><text y="7.500" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">' + n + '</text></g></g>', { on: 0, cls: 'keep' }); };
    s = C.phone(120, 112, 150, 262, tx(146, 178, 'Bicycle', 20, INK, 650) + tx(146, 204, 'lamp', 20, INK, 650) + C.lamp(186, 240, .62) + C.btn(144, 286, 102, 38, 'Pay now', '#2F7F8C', 20), { on: 0, now: ['4@customer', '5@customer'] }) + C.line('M280,' + W.cy + ' H380', '#9DB0D0', 4, { on: 0 }, [390, W.cy]);
    s += C.world(Y, { nginx: { on: 0, now: ['1@nginx', '6@nginx'] }, old: { on: 0, now: ['3@old'] }, 'new': { on: 0, now: [] }, wOld: { on: 0 }, wNew: { on: 0 } });
    s += C.wheel('w12a', 440, 340, 44, { on: 1, now: ['1@wheel', '5@wheel'], wait: '@wheel' }) + C.wheel('w12b', 554, 340, 44, { on: 2, off: '5@one', wait: '@each' });
    s += C.req(906, Y + 286, 1, 'open the page', C.NEW, { on: 2, now: ['2@open', '5@result'], wait: '@open+900' }) + C.req(860, Y + 114, 2, 'pay', C.BAD, { on: 2, off: '5@one', now: ['2@pay', '3@old'], wait: '@old' }) + t.txt(1184, Y + 123, 'Number? Not known', { on: 3, off: '5@one', wait: '@not' }, { a: 'end', s: 'font-size:23px;' + BADT }) + C.req(1090, Y + 286, 2, 'pay', C.NEW, { on: 5, now: ['5@result'], wait: '@result' });
    s += t.tag('New or old?', 196, 404, { on: 4, off: '5@one', now: ['4@group'], wait: '@group' });
    s += tok('t12a', 1, NAVY) + tok('t12b', 2, NAVY);
    s = '<g id="u12">' + s + '</g>';
    var row = function (y, n, a) { return part('<rect class="hl" x="112" y="' + (y - 26) + '" width="504" height="52" rx="10"/><g class="own"><circle cx="138" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="138" y="' + (y + 7) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + n + '</text></g><text class="mono" x="168" y="' + (y + 8) + '" style="font-size:23px;font-weight:600">' + a + '</text>', KP({ on: 1, now: ['1@requests#2', '6@request'], wait: '@requests' })) + part(tx(604, y + 8, 'from: ?', 23, '#8E4636', 650, 'end'), C.pt({ on: 6, wait: '@name' })); };
    s += part(hl(96, 440, 536, 190) + '<rect class="sheet" x="96" y="440" width="536" height="190" rx="14"/>' + k.known('nginx', 132, 476, 38) + text(162, 484, 'What nginx sees', B), KP({ on: 1, now: [], wait: '@sees' })) + row(536, 1, 'GET  /pay') + row(594, 2, 'POST /pay');
    s += part('<rect class="own" x="648" y="440" width="536" height="190" rx="14" fill="#FBF1ED" stroke="#C07F6E" stroke-width="2"/>' + text(916, 520, 'One wheel for each request:', { a: 'middle', s: B.s }) + text(916, 562, 'one customer, two versions', { a: 'middle', s: BADT }), C.pt({ on: 2, off: '5@one', wait: '@old' }));
    s += part('<rect class="own" x="648" y="440" width="536" height="190" rx="14" fill="#E9F3EC" stroke="#7FA487" stroke-width="2"/>' + text(916, 520, 'One wheel for each customer:', { a: 'middle', s: B.s }) + text(916, 562, 'one customer, one group', { a: 'middle', s: OKT }), C.pt({ on: 5, wait: '@customer' }));
    var IN = 'M262,' + W.cy + ' H372';
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      if (mv && n === 2) { var u = L(2, '@open', 0) - 700, v = Math.max(u + 2300, L(2, '@pay', 0)); u = Math.max(100, u); M.anim('w12a', mv, 'rotate', [[0, 0], [u + 400, 0, 'cubic-bezier(.12,.62,.2,1)'], [u + 1200, 720]]); M.anim('w12b', mv, 'rotate', [[0, 0], [v + 300, 0, 'cubic-bezier(.12,.62,.2,1)'], [v + 1000, 828]]); C.walk('t12a', mv, [{ at: u, to: IN, ms: 400 }, { at: u + 420, off: 1 }, { at: u + 1200, to: W['new'], ms: 600 }, { at: u + 1810, off: 1 }]); C.walk('t12b', mv, [{ at: v, to: IN, ms: 350 }, { at: v + 370, off: 1 }, { at: v + 1000, to: W.old, ms: 600 }, { at: v + 1610, off: 1 }]); }
      else { M.anim('w12a', false, 'rotate', [[0, 0]]); M.anim('w12b', false, 'rotate', [[0, n >= 2 ? 108 : 0]]); C.off(['t12a', 't12b']); } }) };
  };

  // step 13: the number that comes back
  S[13] = function () {
    var s, X = 830, A = 206, Bk = 300, N = 420;
    s = C.phone(110, 104, 230, 420, tx(138, 172, 'Wheelhouse', 23, INK, 650) + tx(138, 206, 'Bicycle lamp,', 21, INK, 560) + tx(138, 234, '24 euros', 21, INK, 560) + C.btn(136, 254, 178, 44, 'Pay now', '#2F7F8C', 21) + '<rect class="own" x="134" y="386" width="182" height="96" rx="12" fill="#F3F6FB" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="7 6"/>' + tx(225, 376, 'Kept in the browser', 20, '#4A5670', 560, 'middle').replace('Kept in the browser', 'Browser keeps:'), { on: 0, now: ['2@browser'] });
    s += C.nginx(X, 150, 354, 104, { on: 0, now: ['1@nginx'] });
    s += C.line('M352,' + A + ' H806', '#7F9BD0', 5, { on: 1, off: '2@next', wait: 0 }, [814, A]) + t.tag('First visit: no number', 583, 168, { on: 1, off: '2@next', now: ['1@first'], wait: '@first' });
    s += part('<g class="own"><path d="M814,' + Bk + ' H368" stroke="#A9B9D6" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12"/><path d="M380,' + (Bk - 9) + ' l-15,9 l15,9" fill="none" stroke="#A9B9D6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>', C.pt({ on: 1, wait: '@sends' })) + t.tag('the page + the number', 583, 338, { on: 1, now: ['1@page'], wait: '@sends' });
    s += C.line('M352,' + N + ' H1007 V276', '#7F9BD0', 5, { on: 2, wait: '@next' }) + C.pic('<path class="own" d="M998,284 l9,-15 l9,15" fill="none" stroke="#7F9BD0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>', C.pt({ on: 2, wait: '@next' })) + t.tag('Next request: with the number', 583, 462, { on: 2, now: ['2@next', '3@brings'], wait: '@next' });
    s += C.cookie('ck13', 1.05, { on: 1, now: [], wait: '@makes' }) + C.cookie('cn13', 1.05, { on: 2, now: ['2@shows'], wait: '@next' });
    s += part('<g class="own"><rect x="96" y="548" width="352" height="86" rx="16" fill="' + k.twoTone('#B98A2E') + '"/></g>' + tx(272, 602, 'Cookie', 34, '#fff', 700, 'middle'), C.pt({ on: 3, wait: '@cookie' }));
    s += part(hl(464, 548, 352, 86) + '<rect class="sheet" x="464" y="548" width="352" height="86" rx="14"/>' + text(640, 584, 'Not your name,', { a: 'middle', s: B.s }) + text(640, 616, 'only a number', { a: 'middle', c: 'k' }), KP({ on: 4, now: ['4@not'], wait: '@not' }));
    s += part(hl(832, 548, 352, 86) + '<rect class="sheet" x="832" y="548" width="352" height="86" rx="14"/>' + k.known('phone', 874, 591, 46) + text(910, 584, 'Another phone:', B) + text(910, 616, 'a new customer', { c: 'k' }), KP({ on: 5, now: ['5@another'], wait: '@another' }));
    var P0 = [1007, 300], P1 = [225, 434];
    return { s: s, dy: 0, go: each(5, function (n, mv) {
      if (n === 1) { var u = Math.max(L(1, '@makes', 0) + 900, L(1, '@sends', 0)); C.walk('ck13', mv, [{ at: 0, p: P0 }, { at: u, to: 'M' + P0 + ' H583 H400 L' + P1, ms: 1300 }]); } else C.walk('ck13', false, [{ at: 0, p: P1 }, { at: 10, to: 'M' + P1 + ' h.1', ms: 10 }]);
      if (n === 2) { var v = L(2, '@next', 0) + 250; C.walk('cn13', mv, [{ at: 0, p: P1 }, { at: v, to: 'M' + P1 + ' L352,420 H1007 V330', ms: 1500 }]); } else C.walk('cn13', false, [{ at: 0, p: [1007, 330] }, { at: 10, to: 'M1007,330 h.1', ms: 10 }]); }) };
  };

  // step 14: a rule from the number to the group
  S[14] = function () {
    var s = '', Y = 262, X = C.LX;
    s += part(hl(96, 104, 300, 74) + '<rect class="sheet" x="96" y="104" width="300" height="74" rx="14"/>' + text(246, 150, 'The same number', { a: 'middle', s: B.s }), KP({ on: 1, off: 2, now: ['1@number'], wait: '@number' })) + t.ar('M408,141 H468', [480, 141], { on: 1, off: 2, now: [], wait: '@same#2' }, NAVY) + part(hl(492, 104, 300, 74) + '<rect class="sheet" x="492" y="104" width="300" height="74" rx="14"/>' + text(642, 150, 'the same group', { a: 'middle', s: B.s }), KP({ on: 1, off: 2, now: ['1@group'], wait: '@same#2' })) + t.tag('each time', 890, 141, { on: 1, off: 2, now: ['1@each'], wait: '@each' });
    s += C.lineD(Y, { on: 2, now: ['2@last'], wait: '@last' }) + C.piece('p14', Y, { on: 3, wait: '@below' });
    s += C.pill(116, 366, 'New: 00 to 04', C.NEW, { on: 3, now: ['3@five', '6@five'], wait: '@below' }) + C.pill(560, 366, 'Old: 05 to 99', C.OLD, { on: 3, now: ['3@others'], wait: '@others' });
    // the two customers
    s += part('<rect class="sheet" x="540" y="104" width="200" height="70" rx="14"/><text class="mono" x="640" y="152" text-anchor="middle" style="font-size:40px;font-weight:700;fill:#1F2A44">47<tspan fill="#2F6FD8">03</tspan></text>', C.pt({ on: 2, off: 4, wait: '@short' })) + C.pic('<rect class="own" x="641" y="112" width="52" height="54" rx="9" fill="none" stroke="#4F8AEA" stroke-width="4"/>', C.pt({ on: 2, off: 4, wait: '@last' }));
    s += C.no('n14a', '47', '03', C.NEW, { on: 4, now: ['4@forty', '5@same'], wait: 0 }) + C.no('n14b', '47', '61', C.OLD, { on: 4, now: ['4@old'], wait: '@forty#2' });
    var pin = function (n, c, o) { return part('<g class="own"><path d="M' + X(n + .5) + ',' + (Y - 14) + ' V' + (Y + 34) + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/><circle cx="' + X(n + .5) + '" cy="' + (Y + 28) + '" r="9" fill="#fff" stroke="' + c + '" stroke-width="4"/></g>', C.pt(o)); };
    s += pin(3, '#12357A', { on: 4, wait: '@three+500' }) + pin(61, '#46536C', { on: 4, wait: '@old' });
    s += C.no('n14c', '47', '03', C.NEW, { on: 5, off: 6, now: ['5@tomorrow'], wait: 0 }) + t.tag('Tomorrow: the same place', 470, 141, { on: 5, off: 6, now: ['5@same'], wait: '@same' }) + t.tag('No list', 1100, 141, { on: 5, off: 6, now: ['5@list'], wait: '@nobody' });
    s = '<g id="u14">' + s + '</g>';
    // the wheel, and the mill
    s += part(hl(96, 440, 420, 196) + '<rect class="sheet" x="96" y="440" width="420" height="196" rx="14"/>' + text(290, 520, 'The rule does the', B) + text(290, 554, 'work of the wheel', B), KP({ on: 6, now: ['6@rule'], wait: '@five' })) + C.wheel('w14', 190, 544, 66, { on: 6, wait: '@five' });
    s += part(hl(536, 440, 648, 196) + '<rect class="sheet" x="536" y="440" width="648" height="196" rx="14"/><text class="mono" x="550" y="546" style="font-size:22px;font-weight:700">8c41...4703</text>', KP({ on: 7, now: [], wait: '@characters' })) + part('<rect class="hl" x="744" y="482" width="180" height="112" rx="22"/><g class="own"><rect x="750" y="488" width="168" height="100" rx="18" fill="' + k.twoTone(NAVY) + '"/></g>' + tx(834, 548, 'Hash', 33, '#fff', 700, 'middle'), KP({ on: 7, now: ['7@hash'], wait: '@mixes' })) + C.line('M719,538 H728', NAVY, 4, { on: 7, wait: '@mixes' }, [740, 538]) + C.line('M930,538 H952', NAVY, 4, { on: 7, wait: '@calculation' }, [964, 538]) + part(text(1072, 530, 'one place', { a: 'middle', s: B.s }) + text(1072, 562, 'on the line', { a: 'middle', s: B.s }), C.pt({ on: 7, wait: '@calculation' })) + part(text(834, 474, 'mixes all signs', { a: 'middle', s: T21 }), C.pt({ on: 7, wait: '@mixes' }));
    return { s: s, dy: 0, go: each(7, function (n, mv) {
      C.up('u14', n, mv, 6, 90); C.pieceTo('p14', mv && n === 3, n === 3 ? [[0, 0], [L(3, '@below', 0), 0], [L(3, '@below', 0) + 700, .05]] : [[0, n < 3 ? 0 : .05]]); M.anim('w14', false, 'rotate', [[0, 0]]);
      if (n === 4) { var u = L(4, '@three', 0) - 100, v = L(4, '@sixty', 0); C.walk('n14a', mv, [{ at: 0, p: [640, 141] }, { at: u, to: 'M640,141 L' + (X(3.5) + 44) + ',205', ms: 700 }]); C.walk('n14b', mv, [{ at: 0, p: [980, 141] }, { at: v, to: 'M980,141 L' + X(61.5) + ',205', ms: 700 }]); }
      else { C.walk('n14a', false, [{ at: 0, p: [X(3.5) + 44, 205] }, { at: 10, to: 'M' + (X(3.5) + 44) + ',205 h.1', ms: 10 }]); C.walk('n14b', false, [{ at: 0, p: [X(61.5), 205] }, { at: 10, to: 'M' + X(61.5) + ',205 h.1', ms: 10 }]); }
      if (n === 5) C.walk('n14c', mv, [{ at: 0, p: [205, 130] }, { at: L(5, '@answer', 0), to: 'M205,130 L' + (X(3.5) + 44) + ',205', ms: 700 }]); else C.walk('n14c', false, [{ at: 0, p: [205, 205] }, { at: 10, to: 'M205,205 h.1', ms: 10 }]); }) };
  };

  // step 15: the block in the settings of nginx
  S[15] = function () {
    var s = '', y = function (i) { return 189 + i * 44; }, W = 560, Q = C.CONF;
    s += t.ide(96, 104, W, 272, 'groups.conf', { on: 0, now: ['1@block'] }, 'settings of nginx');
    s += t.src(108, y(0), W - 24, 2, Q[2], { on: 0, now: ['1@split', '2@first'] }) + t.src(108, y(1), W - 24, 3, Q[3], { on: 0, now: ['3@five', '6@number'] }) + t.src(108, y(2), W - 24, 4, Q[4], { on: 0, now: ['4@star'] }) + t.src(108, y(3), W - 24, 5, Q[5], { on: 0, now: [] });
    s += t.ide(96, 400, W, 118, 'shop.conf', { on: 5, now: [], wait: 0 }) + t.src(108, 486, W - 24, 26, Q[26], { on: 5, now: ['5@line'], wait: '@line' });
    // the two shops at the right
    var o = { on: 0, now: [] }, NX = 700; s += C.line('M850,262 C900,262 880,156 936,156', C.OLD, 7, { on: 4, wait: '@star' }, [944, 156]) + C.line('M850,262 C900,262 880,372 936,372', C.NEW, 4, { on: 3, wait: '@new' }, [944, 372]) + C.nginx(NX, 220, 150, 84, { on: 0, now: ['1@nginx'] });
    s += C.shop('old', 952, 112, 232, 88, { on: 0, now: ['4@old', '5@shop'] }, { fs: 23 }) + C.shop('new', 952, 328, 232, 88, { on: 0, now: ['3@new', '5@shop'] }, { fs: 23 });
    s += t.tag('all others', 1068, 226, { on: 4, now: ['4@others'], wait: '@others' }) + t.tag('5 of 100', 1068, 442, { on: 3, now: ['3@five'], wait: '@five#2' });
    // in and out
    s += part(hl(96, 544, 536, 90) + '<rect class="sheet" x="96" y="544" width="536" height="90" rx="14"/>' + text(120, 598, 'In:', B) + '<text class="mono" x="170" y="598" style="font-size:22px;font-weight:600">$visitor</text>', KP({ on: 2, now: ['2@in'], wait: '@in' })) + C.pic('<g transform="translate(486 589)">' + C.cookieS(1.1) + '</g>', C.pt({ on: 2, wait: '@number' }));
    s += t.ar('M642,589 H652', [664, 589], { on: 2, now: [], wait: '@out' }, NAVY) + part(hl(672, 544, 512, 90) + '<rect class="sheet" x="672" y="544" width="512" height="90" rx="14"/>' + text(696, 598, 'Out:', B) + '<text class="mono" x="762" y="598" style="font-size:22px;font-weight:600">$group</text>', KP({ on: 2, now: ['2@out'], wait: '@out' })) + C.pill(890, 566, 'new', C.NEW, { on: 3, now: [], wait: '@new' }, 46, 24) + t.txt(984, 598, 'or', { on: 4, wait: '@old' }) + C.pill(1024, 566, 'old', C.OLD, { on: 4, now: [], wait: '@old' }, 46, 24);
    s += C.pic('<rect class="own" x="180" y="215" width="66" height="36" rx="9" fill="none" stroke="#6FA2F5" stroke-width="4"/>', C.pt({ on: 6, wait: '@one' }));
    return { s: s, dy: 0 };
  };
})();
