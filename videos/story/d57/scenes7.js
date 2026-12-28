/* Steps 21 to 24: sampling, when you need a trace, the dos and don'ts, and Ivo in his train. */
(function () {
  var k = KIT, S = k.S, LG = k.logs, TR = k.tr, SV = TR.SV, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, each = k.each, NAVY = k.NAVY, INK = '#1F2A44', MUT = '#52627F', OK = '#1F5B3E', BAD = '#8E3A26', E = 'cubic-bezier(.45,0,.2,1)', OT = '#4A5FB8';

  S[21] = function () {
    var s = '', GX = 118, GY = 182, P = 30, N = 102, SLOW = 41, ERR = 77, KEEP = [4, 15, 28, 37, 50, 63, 86, 95], all = [], sp = [SLOW, ERR], i, rest = [], H = 400;
    for (i = 0; i < N; i++) { all.push(i); if (sp.indexOf(i) < 0 && KEEP.indexOf(i) < 0) rest.push(i); }
    var keepAll = KEEP.concat(sp), JX = 878;
    s += TR.sheet(96, 104, 404, H, { on: 1, now: ['1@orders'], wait: '@shop' }, LG.tx(118, 150, 'Orders', 25, INK, 650)) + k.grid(GX, GY, 12, N, P, '#9CB9A8', { on: 1, now: [], wait: '@orders' });
    s += part(LG.tx(480, 150, '8 spans each', 22, MUT, 600, 'end'), KP({ on: 1, off: 6, now: [], wait: '@eight' })) + part(LG.tx(480, 150, '102 in the test', 22, MUT, 600, 'end'), KP({ on: 6, now: [], wait: '@hundred' }));
    s += part(LG.tx(118, 486, 'good: 100', 22, OK, 600), KP({ on: 2, now: [], wait: '@good' }));
    // Jaeger: full at first, ten of them later
    s += TR.panel('jaeger', 'Jaeger', JX, 104, 306, H, { on: 1, now: ['1@space'], wait: '@orders' }) + k.grid(JX + 20, GY - 8, 10, N, 27, '#9CB9A8', { on: 1, off: 4, now: [], wait: '@all' }) + k.pill(JX + 196, 134, 'Full', 'bad', { on: 1, off: 2, now: [], wait: '@cost' });
    s += t.ar('M508,304 H554', [566, 304], { on: 1, now: [], wait: '@orders' }, OT) + t.ar('M812,304 H858', [870, 304], { on: 1, now: [], wait: '@orders' }, OT);
    s += TR.panel('opentelemetry', 'Collector', 574, 104, 230, H, { on: 1, now: ['4@collector'], wait: '@orders' }, { fill: '#F3F5FC' });
    s += t.tag('Sampling', 689, 240, { on: 3, off: 4, now: ['3@sampling'], wait: '@sampling' }) + part(LG.tx(689, 296, 'keep only a part', 23, INK, 650, 'middle'), KP({ on: 3, off: 4, now: [], wait: '@keep' })) + LG.hole(JX + 24, 190, 258, 150, ['What stays?'], { on: 4, off: '6@ten', now: [], wait: 200 }, { c: 'grey' });
    s += part(LG.tx(689, 240, 'Now it sends', 22, INK, 600, 'middle') + LG.tx(689, 270, 'all of them on', 22, INK, 600, 'middle'), KP({ on: 1, off: 3, now: [], wait: '@all' }));
    s += TR.clock('k21', 689, 206, 40, 7, { on: 4, now: ['4@wait'], wait: '@wait' }, 1 / 12, OT) + part(LG.tx(689, 276, 'waits 30 s', 22, INK, 650, 'middle'), KP({ on: 4, now: [], wait: '@wait' }));
    [['Error', 'keep', '@error', '#B4553F'], ['Over 1 s', 'keep', '@slow', '#C98A2B'], ['Others', '10 of 100', '@others', '#5E8F73']].forEach(function (q, j) { var y = 298 + j * 66; s += part(LG.hl(588, y, 202, 58, 12) + '<rect class="sheet pile" x="588" y="' + y + '" width="202" height="58" rx="10"/><g class="own"><path d="M589,' + (y + 10) + ' v38" stroke="' + q[3] + '" stroke-width="6" stroke-linecap="round"/></g>' + LG.tx(604, y + 25, q[0], 21, INK, 650) + LG.tx(604, y + 49, q[1], 20, MUT, 560), KP({ on: 5, now: ['5' + q[2]], wait: q[2] })); });
    // the slow one and the one with an error
    s += k.grid(GX, GY, 12, N, P, '#C98A2B', { on: 5, now: [], wait: '@slow' }, { pick: [SLOW] }) + k.grid(GX, GY, 12, N, P, '#B4553F', { on: 5, now: [], wait: '@error' }, { pick: [ERR] }) + k.grid(GX, GY, 12, N, P, '#DFE5EE', { on: 6, now: [], wait: '@ten' }, { pick: rest });
    var big = function (j, c, o, n) { var x = JX + 24 + (j % 5) * 54, y = 250 + Math.floor(j / 5) * 54; return part('<rect class="hl" x="' + (x - 4) + '" y="' + (y - 4) + '" width="50" height="50" rx="12"/><g class="own"><rect x="' + x + '" y="' + y + '" width="42" height="42" rx="9" fill="' + c + '"/></g>', KP(o)); };
    for (i = 0; i < 10; i++) s += big(i, i === 0 ? '#C98A2B' : i === 1 ? '#B4553F' : '#7FB59B', { on: 6, now: i === 0 ? ['7@slow'] : i === 1 ? ['7@error'] : [], wait: L(6, '@ten', 0) + i * 70 });
    s += part(LG.tx(JX + 153, 218, '10 traces stay', 25, INK, 650, 'middle'), KP({ on: 6, now: [], wait: '@ten' }));
    s += part('<g class="own"><rect x="' + (JX + 24) + '" y="392" width="22" height="22" rx="6" fill="#C98A2B"/></g>' + LG.tx(JX + 58, 411, 'the slow order', 22, INK, 600), KP({ on: 7, now: [], wait: '@slow' })) + part('<g class="own"><rect x="' + (JX + 24) + '" y="430" width="22" height="22" rx="6" fill="#B4553F"/></g>' + LG.tx(JX + 58, 449, 'the one with an error', 22, INK, 600), KP({ on: 7, now: [], wait: '@error' }));
    s += k.pill(640, 566, 'You keep what you need', 'ok', { on: 7, now: [], wait: '@there' }) + part(LG.tx(640, 566, 'Which part?', 26, BAD, 650, 'middle'), KP({ on: 3, off: 4, now: [], wait: '@which' }));
    return { s: s, dy: 14, go: each(7, function (n, mv) { var a = L(4, '@wait', 0); k.rollTo('k21', 7, mv && n === 4, n < 4 || (n === 4 && mv) ? 0 : 6, n === 4 && mv ? [1, 2, 3, 4, 5, 6].map(function (j) { return [a + j * 200, j]; }) : []); }) };
  };

  S[22] = function () {
    var s = '', X = 640, W = 544, mini = function (y, o) { return [[0, 1, 'ticket'], [.03, .1, 'price'], [.14, .1, 'seat'], [.25, .66, 'payment'], [.93, .07, 'ticket']].map(function (q, i) { return part('<g class="own"><rect x="' + (X + 24 + q[0] * 490) + '" y="' + (y + i * 20) + '" width="' + q[1] * 490 + '" height="14" rx="4" fill="' + SV[q[2]][0] + '"/></g>', KP(Object.assign({}, o, { wait: o.wait + i * 100 }))); }).join(''); };
    s += part(k.known('trace', 640, 210, 110) + text(640, 320, 'A trace for each app?', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 2, now: [] })) + k.pill(640, 374, 'No', 'bad', { on: 1, off: 2, now: ['1@no'], wait: '@no' });
    // one program
    s += part(LG.hl(96, 108, 236, 108, 14) + k.crate(96, 108, 236, 108, 'program', { sign: 'python', fs: 23, c: '#2C86B8' }), KP({ on: 2, now: ['2@program'], wait: '@program' })) + t.ar('M340,162 H364', [376, 162], { on: 2, now: [], wait: '@database' }, NAVY) + part(LG.hl(382, 108, 210, 108, 14) + '<rect class="sheet" x="382" y="108" width="210" height="108" rx="12"/>' + k.known('database', 420, 162, 44) + LG.tx(450, 170, 'database', 24, INK, 650), KP({ on: 2, now: ['2@database'], wait: '@database' }));
    s += TR.sheet(X, 108, W, 108, { on: 2, now: ['2@line'], wait: '@log' }, k.known('log', X + 40, 140, 38) + LG.tx(X + 68, 148, 'A log line is enough', 24, INK, 650) + LG.mo(X + 24, 192, '{"event": "payment taken", "ms": 45.5}', 21, OK));
    s += part(k.tick(X + W, 108), KP({ on: 2, now: [], wait: '@enough' }));
    s += part('<path class="rule" d="M96,240 H1184"/>', KP({ on: 3, now: [], wait: 0 }));
    // some services and some teams
    TR.NAMES.forEach(function (n, i) { s += TR.svc(96 + (i % 2) * 262, 264 + Math.floor(i / 2) * 84, 234, 70, n, { on: 3, now: ['3@services'], wait: L(3, '@some', 0) + i * 110 }); });
    s += TR.sheet(X, 264, W, 154, { on: 3, now: ['4@picture'], wait: '@trace' }, k.known('trace', X + 40, 294, 38) + LG.tx(X + 68, 302, 'A trace', 24, INK, 650)) + mini(320, { on: 3, now: [], wait: L(3, '@request', 0) }) + part(LG.tx(X + W - 20, 302, '4 services, 4 teams', 22, MUT, 600, 'end'), KP({ on: 3, now: [], wait: '@teams' }));
    // the two questions
    s += k.duoI('trace', 96, 446, 532, 'Where is the time?', 'The trace shows the place', { on: 4, now: ['4@where', '5@trace'], wait: '@where' }, {}, { on: 4, wait: '@answers' }) + k.duoI('log', 652, 446, 532, 'Why is it so?', 'The log tells the reason', { on: 5, now: ['5@log'], wait: '@log' }, {}, { on: 5, wait: '@tells' });
    s += part('<g class="own"><path d="M362,546 V574 H424 M918,546 V574 H856" fill="none" stroke="#2F6FD8" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/></g>' + LG.hl(430, 550, 420, 50, 13) + '<g class="own"><rect x="430" y="550" width="420" height="50" rx="11" fill="#E4EDFD" stroke="#2F6FD8" stroke-width="2"/></g>' + LG.mo(640, 582, 'trace ID 5f62b22d...', 22, '#1D4FA3', 'middle'), KP({ on: 6, now: ['6@number'], wait: '@trace' }));
    return { s: '<g id="g22">' + s + '</g>', dy: 14, go: each(6, function (n, mv) { k.lift('g22', mv, n, 3, n < 2 ? [0, 60] : [0, 130]); }) };
  };

  S[23] = function () {
    var s = k.dos([
      ['Give each service its own name', 'A bar with no name helps nobody', 2, '@give', '@bar'],
      ['Look for a long bar, empty below', 'The bars above it only wait for it', 3, '@look', '@above'],
      ['Take personal data out', 'In one place, easy to check', 4, '@take', '@place']], [
      ['Blame the service at the other end', 'The bar belongs to the one that waits', 5, '@blame', '@belongs'],
      ['Trust an average', 'It hides one slow order in a thousand', 6, '@trust', '@slow'],
      ['Keep only a random part', 'The slow one is probably not in it', 7, '@keep', '@slow']]);
    return { s: s + k.duo(652, 120, 532, 'For each trace', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }, C.BLUE[1]), dy: 0 };
  };

  // step 24: the same evening with free connections, and the turn of the viewer
  S[24] = function () {
    var s = '', RY = 352, i;
    s += '<g id="g24">' + t.who('cu21', 150, 174, .96, { on: 0, now: ['1@ivo'] }, {}, 0) + part(LG.tx(222, 160, 'Ivo', 27, INK, 650) , KP({ on: 0, now: [] })) + part(LG.tx(222, 194, 'on the platform', 22, MUT), KP({ on: 0, off: '3@sits', now: [] })) + part(LG.tx(222, 194, 'in his train', 22, OK, 650), KP({ on: 3, now: ['3@train'], wait: '@sits' }));
    // the doors, as on the phone of the opening
    s += part(LG.hl(420, 108, 364, 132, 16) + '<clipPath id="d24c"><rect class="own" x="420" y="108" width="364" height="132" rx="14"/></clipPath><g class="own"><rect x="420" y="108" width="364" height="132" rx="14" fill="#C9D8F0" stroke="#5B7FB8" stroke-width="2"/><rect x="532" y="122" width="140" height="118" fill="#FBF3DD"/><rect x="440" y="136" width="62" height="42" rx="7" fill="#fff"/><rect x="702" y="136" width="62" height="42" rx="7" fill="#fff"/></g><g clip-path="url(#d24c)">' + [0, 1].map(function (j) { return '<g id="d24' + j + '" class="own"><rect x="' + (532 + j * 70) + '" y="122" width="70" height="118" rx="3" fill="#2F5FB3" stroke="#1F3A78" stroke-width="1.600"/><rect x="' + (546 + j * 70) + '" y="136" width="42" height="42" rx="6" fill="#DCE6F6"/></g>'; }).join('') + '</g>', KP({ on: 0, now: ['1@doors', '3@train'] }));
    s += k.duoI('tickets', 808, 126, 376, 'Seat 3C', 'Ready in 0.08 s', { on: 2, now: ['2@ticket', '3@seat'], wait: '@ticket' }) + part(k.tick(1184, 126), KP({ on: 2, now: [], wait: '@once' }));
    s += part('<g class="own"><path d="M194,' + RY + ' H1086" stroke="#3F8F5F" stroke-width="12" stroke-linecap="round"/><path d="M200,' + RY + ' H1080" stroke="#fff" stroke-width="2.400" stroke-dasharray="2 12" stroke-linecap="round"/>' + [0, 1, 2, 3, 4].map(function (j) { return '<circle cx="' + TR.X(j) + '" cy="' + RY + '" r="13" fill="#fff" stroke="#3F8F5F" stroke-width="4.500"/>'; }).join('') + '</g>' + TR.NAMES.concat('store').map(function (n, j) { return LG.tx(TR.X(j), RY + 52, n, 24, INK, 650, 'middle'); }).join(''), KP({ on: 1, now: ['4@programs'], wait: '@buys' })) + TR.req('r24', 'order 4902', { on: 1, wait: '@buys' }, '#2F7D55');
    s += k.pill(1010, 292, '3 connections are free', 'ok', { on: 2, now: ['2@free'], wait: '@three' }) + '</g>';
    s += part(LG.hl(96, 440, 1088, 196, 18) + '<g class="own"><rect x="96" y="440" width="1088" height="196" rx="14" fill="' + k.twoTone('#2E5FB4') + '"/></g>' + LG.tx(640, 530, 'A trace follows one request through all programs,', 29, '#fff', 650, 'middle'), KP({ on: 4, off: 5, now: [], wait: 0 })) + part(LG.tx(640, 574, 'and shows the wait that no team measures', 29, '#fff', 650, 'middle'), KP({ on: 4, off: 5, now: [], wait: '@shows' }));
    s += part('<rect x="96" y="440" width="1088" height="196" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 480, 'Your turn', B), KP({ on: 5, wait: 0 })) + k.num(286, 472, 1, { on: 5, wait: '@take' }) + t.txt(314, 480, 'Take one slow page, and add the times of all its parts', { on: 5, now: [], wait: '@take' }) + k.num(286, 512, 2, { on: 6, wait: '@compare' }) + t.txt(314, 520, 'Compare the sum with the wait of your customer', { on: 6, now: [], wait: '@compare' });
    s += part(LG.tx(122, 562, 'All parts', 22, INK, 600) + '<g class="own"><rect x="286" y="544" width="250" height="26" rx="6" fill="#3F8F5F"/></g>', KP({ on: 6, now: [], wait: '@sum' })) + part(LG.tx(122, 604, 'Customer', 22, INK, 600) + '<g class="own"><rect x="286" y="586" width="874" height="26" rx="6" fill="#8A97AE"/></g>', KP({ on: 6, now: [], wait: '@time' }));
    s += part('<g class="own"><rect x="544" y="542" width="616" height="30" rx="7" fill="#FBEEEA" stroke="#C4573F" stroke-width="2" stroke-dasharray="8 7"/></g>' + LG.tx(852, 565, 'The gap: a trace shows you where it is', 22, BAD, 650, 'middle'), KP({ on: 7, now: [], wait: '@gap' }));
    return { s: s, dy: 0, go: each(7, function (n, mv) {
      k.lift('g24', mv, n, 4, [0, 90]); var c = L(3, '@train', 0) + 200; [0, 1].forEach(function (j) { var o = [j ? 66 : -66, 0]; if (n === 3 && mv) k.fly('d24' + j, mv, [[0, o, 1], [c, o, 1, E], [c + 420, [0, 0], 1]]); else k.fly('d24' + j, false, [[0, n < 3 ? o : [0, 0], 1]]); });
      var a = L(2, '@ticket', 0) - 700; TR.ride('r24', RY, mv && n === 2, n < 2 || (n === 2 && mv) ? 0 : 4, n === 2 && mv ? [[Math.max(0, a), 4, 900]] : []); }) };
  };
})();
