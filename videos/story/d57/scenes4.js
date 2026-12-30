/* Steps 11 to 14: OpenTelemetry on the three libraries, one more word at the start, the Collector, and the full picture with its three fields. The files are those of labs/train-tickets/tracing. */
(function () {
  var k = KIT, S = k.S, LG = k.logs, TR = k.tr, SV = TR.SV, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, each = k.each, NAVY = k.NAVY, INK = '#1F2A44', MUT = '#52627F', OK = '#1F5B3E', BAD = '#8E3A26', E = 'cubic-bezier(.45,0,.2,1)', OT = '#4A5FB8';
  var K1 = function (s) { return '<tspan fill="#E08855">' + s + '</tspan>'; }, G1 = function (s) { return '<tspan fill="#7FC58F">' + s + '</tspan>'; };
  var sensor = function (x, y, o, z) { return part(k.known('opentelemetry', x, y, z || 40), KP(Object.assign({ now: [] }, o))); };

  S[11] = function () {
    var s = '', PY = 222, LB = [['python', 'Flask', 'Takes a request', '@take'], ['network', 'requests', 'Sends a request', '@send'], ['redis', 'redis', 'Writes to the store', '@write']], X = function (i) { return 118 + i * 236; };
    s += part('<rect class="own" x="96" y="106" width="420" height="92" rx="14" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2.4" stroke-dasharray="9 8"/>' + LG.tx(306, 162, 'All this by hand?', 26, INK, 650, 'middle'), KP({ on: 0, off: '1@opentelemetry', now: [] })) + t.who('Max', 6, 140, 1.0, { on: 0, off: 2, now: [] });
    s += k.duoI('opentelemetry', 96, 106, 420, 'OpenTelemetry', 'An open standard', { on: 1, now: ['1@opentelemetry'], wait: '@opentelemetry' }, {}, { on: 2, wait: '@open' });
    [['trace', 'Traces', '@traces', 0], ['metric', 'Metrics', '@metrics', 1], ['log', 'Logs', '@logs', 2]].forEach(function (q) { s += TR.fact(q[0], 552 + q[3] * 214, 122, 204, q[1], { on: 2, now: ['2' + q[2]], wait: q[2] }); });
    s += TR.panel('tickets', 'The ticket service', 96, PY, 740, 318, { on: 3, now: ['3@ticket', '5@code'], wait: 0 }, { fill: '#F1F6FE' });
    LB.forEach(function (q, i) { s += part(LG.hl(X(i), PY + 150, 222, 144, 16) + '<rect class="sheet" x="' + X(i) + '" y="' + (PY + 150) + '" width="222" height="144" rx="13"/>' + k.known(q[0], X(i) + 111, PY + 200, 46) + LG.tx(X(i) + 111, PY + 252, q[1], 24, INK, 650, 'middle') + LG.tx(X(i) + 111, PY + 279, q[2], 21, MUT, 560, 'middle'), KP({ on: 3, now: ['3' + q[3]], wait: q[3] }));
      s += part('<g class="own"><rect x="' + (X(i) - 4) + '" y="' + (PY + 146) + '" width="230" height="152" rx="16" fill="none" stroke="' + OT + '" stroke-width="3.400" stroke-dasharray="10 7"/></g>' + k.known('opentelemetry', X(i) + 111, PY + 144, 44), KP({ on: 4, now: ['4@measures'], wait: L(4, '@measures', 0) + i * 160 }));
      s += part('<g class="own"><path d="M' + (X(i) + 111) + ',' + (PY + 118) + ' V' + (PY + 104) + '" stroke="' + OT + '" stroke-width="3" stroke-linecap="round"/></g>' + LG.hl(X(i) + 51, PY + 62, 120, 40, 12) + '<g class="own"><rect x="' + (X(i) + 51) + '" y="' + (PY + 62) + '" width="120" height="40" rx="10" fill="#E8ECFA" stroke="' + OT + '" stroke-width="1.800"/></g>' + LG.tx(X(i) + 111, PY + 89, i === 1 ? 'span + ID' : 'span', 22, '#2F3F8A', 650, 'middle'), KP({ on: 5, now: ['5@spans', '5@header'].slice(0, i === 1 ? 2 : 1), wait: L(5, '@spans', 0) + i * 160 })); });
    s += k.pill(466, 584, 'The code of the shop stays the same', 'ok', { on: 5, now: ['5@same'], wait: '@code' });
    s += TR.sheet(864, PY, 320, 318, { on: 6, now: ['6@standard'], wait: '@standard' }, LG.tx(888, PY + 40, 'Tools for traces', 24, INK, 650)) + [['jaeger', 'Jaeger', '@tool'], ['trace', 'A different tool', '@change'], ['trace', 'Your next tool', '@later']].map(function (q, i) { return TR.fact(q[0], 884, PY + 62 + i * 82, 280, q[1], { on: 6, now: ['6' + q[2]], wait: q[2] }); }).join('');
    return { s: '<g id="g11">' + s + '</g>', dy: 0, go: each(6, function (n, mv) { k.lift('g11', mv, n, 3, n < 2 && !mv ? [334, 180] : n < 2 ? [334, 180] : [0, 180]); if (n === 2 && mv) k.fly('g11', mv, [[0, [334, 180], 1, E], [500, [0, 180], 1]]); }) };
  };

  // step 12: the two files
  S[12] = function () {
    var s = '', y = function (i) { return 178 + i * 31; }, X = 96, W = 1088, ln = function (i, n, h, o, kind) { return t.src(X + 10, y(i), W - 20, n, h, o, kind); }, z = { on: 0, now: [] };
    s += t.ide(X, 104, W, 346, 'compose.yaml', { on: 0, now: [] }, 'in short');
    s += ln(0, 6, K1('x-service') + ': &amp;service', z) + ln(1, 8, '  ' + K1('environment') + ': &amp;settings', z) + ln(2, 9, '    ' + K1('OTEL_EXPORTER_OTLP_ENDPOINT') + ': http://collector:4318', { on: 4, now: ['4@address', '4@where'], wait: '@address' }) + ln(3, 15, K1('services') + ':', z) + ln(4, 16, '  ' + K1('ticket') + ':', { on: 0, now: ['1@ticket'] });
    s += ln(5, 19, '    ' + K1('command') + ': python ticket.py', { on: 0, off: '2@word', now: ['1@command'] }) + ln(5, 19, '    ' + K1('command') + ': <tspan fill="#8FE0B0" font-weight="700">opentelemetry-instrument</tspan> python ticket.py', { on: 2, now: ['2@opentelemetry', '3@program'], wait: '@word' }, 'add') + ln(6, 20, '    ' + K1('environment') + ':', z) + ln(7, 22, '      ' + K1('OTEL_SERVICE_NAME') + ': ticket', { on: 4, now: ['4@name'], wait: '@name' });
    // what the word does
    s += k.duoI('opentelemetry', 96, 474, 532, '1  Measures the libraries', 'opentelemetry-instrument', { on: 3, off: 5, now: ['3@measurement'], wait: '@adds' }) + t.ar('M634,521 H640', [650, 521], { on: 3, off: 5, now: [], wait: '@then' }, NAVY) + k.duoI('tickets', 656, 474, 528, '2  Starts the shop', 'python ticket.py', { on: 3, off: 5, now: ['3@starts'], wait: '@starts' });
    s += t.ide(96, 460, 640, 190, 'requirements.txt', { on: 5, now: ['5@packages'], wait: 0 });
    ['distro==0.67b2', 'exporter-otlp-proto-http==1.46.2', 'instrumentation-flask==0.67b2', 'instrumentation-requests==0.67b2', 'instrumentation-redis==0.67b2'].forEach(function (q, i) { s += t.src(106, 527 + i * 26, 620, 4 + i, 'opentelemetry-' + q, { on: 5, now: [], wait: L(5, '@five', 0) + i * 110 }); });
    TR.NAMES.forEach(function (n, i) { var x = 760 + (i % 2) * 216, yy = 476 + Math.floor(i / 2) * 88; s += TR.svc(x, yy, 204, 76, n, { on: i ? 6 : 5, now: i ? ['6@three'] : [], wait: i ? L(6, '@three', 0) + i * 130 : 0 }) + sensor(x + 194, yy + 6, { on: i ? 6 : 5, wait: i ? L(6, '@three', 0) + 260 + i * 130 : 0 }, 36); });
    return { s: '<g id="g12">' + s + '</g>', dy: 0, go: each(6, function (n, mv) { k.lift('g12', mv, n, 3, [0, 84]); }) };
  };

  // step 13: the spans of four services go through one place
  S[13] = function () {
    var s = '', cy = function (i) { return 154 + i * 98; }, CX = 392, CW = 500, H = 400, R = [['url.path', '/orders/4902', 0], ['status', '200', 0], ['client.address', '172.24.0.1', 1, '@network'], ['user_agent.original', 'iPhone', 1, '@browser']];
    TR.NAMES.forEach(function (n, i) { s += TR.svc(96, cy(i) - 38, 206, 76, n, { on: 0, now: ['2@services'] }) + sensor(292, cy(i) - 32, { on: 0 }, 36) + t.ar('M312,' + cy(i) + ' H372', [384, cy(i)], { on: 1, now: [], wait: '@collector' }, OT, { dash: 1 }); });
    s += TR.panel('opentelemetry', 'Collector', CX, 104, CW, H, { on: 1, now: ['1@collector', '2@collector'], wait: '@collector' }, { fill: '#F3F5FC' });
    s += TR.panel('jaeger', 'Jaeger', 984, 104, 200, H, { on: 0, now: ['1@page'] }) + part(LG.tx(1084, 196, 'The page', 22, MUT, 560, 'middle'), KP({ on: 0, now: [] })) + t.ar('M898,' + 304 + ' H964', [976, 304], { on: 2, now: [], wait: '@sends' }, OT, { dash: 1 });
    s += part(k.known('opentelemetry', CX + CW / 2, 250, 96) + LG.tx(CX + CW / 2, 344, 'Takes all spans, sends them on', 24, INK, 650, 'middle'), KP({ on: 2, off: 3, now: [], wait: '@one' }));
    s += part(LG.hl(996, 262, 176, 88, 13) + '<rect class="sheet" x="996" y="262" width="176" height="88" rx="11"/>' + LG.mo(1010, 298, '/orders/4902', 20) + LG.mo(1010, 330, '200', 20) + k.tick(1172, 262), KP({ on: 5, now: ['5@services'], wait: '@services' }));
    // one span, opened
    s += TR.sheet(CX + 20, 168, CW - 40, 214, { on: 3, now: ['3@span'], wait: '@span' }, LG.tx(CX + 40, 202, 'One span of the ticket service', 23, INK, 650));
    R.forEach(function (q, i) { var y = 236 + i * 38, o = { on: 3, off: q[2] ? (i === 2 ? '5@take' : '5@out') : 99, now: q[2] ? ['4' + q[3]] : [], wait: L(3, '@personal', 0) + (i - 2) * 160 - 200 }; s += part('<rect class="hl' + (q[2] ? ' hbad' : '') + '" x="' + (CX + 32) + '" y="' + (y - 18) + '" width="' + (CW - 64) + '" height="36" rx="8"/>' + LG.mo(CX + 44, y + 7, q[0], 21, '#35609F') + LG.mo(CX + 306, y + 7, q[1], 21), KP(o)); if (q[2]) s += part('<g class="own"><rect x="' + (CX + 34) + '" y="' + (y - 14) + '" width="' + (CW - 68) + '" height="28" rx="7" fill="#E9EDF4"/></g>' + LG.tx(CX + CW / 2, y + 7, 'taken out', 20, MUT, 560, 'middle'), KP({ on: 5, now: [], wait: i === 2 ? '@take' : '@out' })); });
    s += TR.mark(CX + 34, 294, CW - 68, 36, 'bad', { on: 4, off: '5@take', wait: '@network' }) + TR.mark(CX + 34, 332, CW - 68, 36, 'bad', { on: 4, off: '5@out', wait: '@browser' });
    s += part(LG.mo(CX + 24, 422, '{key: client.address, ...delete}', 20, '#2F3F8A') + LG.mo(CX + 24, 454, '{key: user_agent.original, ...delete}', 20, '#2F3F8A'), KP({ on: 5, now: [], wait: '@two' })) + part(k.tick(CX + CW - 24, 176), KP({ on: 5, now: [], wait: L(5, '@out', 0) + 300 }));
    // without it
    s += TR.sheet(96, 524, 1088, 118, { on: 6, now: [], wait: '@without' }, LG.tx(120, 562, 'Without the Collector: each team alone', 24, INK, 650));
    TR.NAMES.forEach(function (n, i) { var x = 120 + i * 264, bad = i === 2, w = '@must'; s += part('<g class="own"><rect x="' + x + '" y="578" width="248" height="48" rx="11" fill="' + (bad ? '#F8E4DE' : '#E3F2E9') + '" stroke="' + (bad ? '#C4573F' : '#3F8F5F') + '" stroke-width="1.800"/></g>' + (bad ? k.xmark(x + 26, 602) : k.tick(x + 26, 602)) + LG.tx(x + 48, 610, n + ': ' + (bad ? 'forgets it' : 'done'), 22, bad ? BAD : OK, 650), KP({ on: 6, now: [], wait: bad ? '@forgets' : L(6, w, 0) + i * 120 })); });
    s += [0, 1, 2, 3].map(function (i) { return k.dot('d13' + i, OT); }).join('') + k.dot('d13o', OT);
    return { s: '<g id="g13">' + s + '</g>', dy: 0, go: each(6, function (n, mv) { k.lift('g13', mv, n, 6, [0, 56]); [0, 1, 2, 3].forEach(function (i) { k.along('d13' + i, 'M312,' + cy(i) + ' H' + (CX + 60) + ' L' + (CX + CW / 2) + ',134', mv && n === 2, L(2, '@takes', 0) + i * 120, 800); }); k.along('d13o', 'M' + (CX + CW / 2) + ',134 L870,304 H1040', mv && n === 2, L(2, '@sends', 0) + 200, 900); }) };
  };

  // step 14: the full picture
  S[14] = function () {
    k.dir = 'tracing';
    var s = '', Y = 104, H = 330, fr = function (x, w, n, wd, b) { return part(LG.hl(x, Y, w, H, 20) + '<g class="own"><rect x="' + x + '" y="' + Y + '" width="' + w + '" height="' + H + '" rx="17" fill="#fff" stroke="#B9C9E4" stroke-width="2"/></g>' + LG.tx(x + 20, Y + 36, n, 25, '#2457B0', 700), KP({ on: 3, now: ['3' + wd, b], wait: wd })); };
    s += fr(96, 580, '1  Make', '@make', '4@left') + fr(700, 220, '2  Collect', '@collect', '4@middle') + fr(944, 240, '3  Show', '@show', '5@right');
    s += part(LG.hl(964, 190, 200, 190, 18) + '<g class="own"><rect x="964" y="190" width="200" height="190" rx="15" fill="#F1F8FA" stroke="#3D8CA6" stroke-width="2.200"/></g>' + k.known('jaeger', 1064, 246, 76) + LG.tx(1064, 318, 'Jaeger', 26, INK, 650, 'middle') + LG.tx(1064, 350, 'Keeps the spans', 21, MUT, 560, 'middle'), KP({ on: 1, now: ['1@jaeger', '5@jaeger'], wait: '@jaeger' }));
    s += part(LG.hl(716, 190, 188, 190, 18) + '<g class="own"><rect x="716" y="190" width="188" height="190" rx="15" fill="#F3F5FC" stroke="' + OT + '" stroke-width="2.200"/></g>' + k.known('opentelemetry', 810, 246, 76) + LG.tx(810, 318, 'Collector', 26, INK, 650, 'middle') + LG.tx(810, 350, 'Takes data out', 21, MUT, 560, 'middle'), KP({ on: 3, now: ['4@collector'], wait: '@collect' }));
    s += TR.sheet(96, 104, 824, 330, { on: 2, off: 3, now: ['2@file'], wait: '@parts' }, k.known('docker', 134, 144, 44) + LG.tx(168, 152, 'One file for all parts: compose.yaml', 25, INK, 650) + '<path class="rule" d="M96,182 H920"/>') + [['tickets', 'ticket'], ['price', 'price'], ['seat', 'seat'], ['payment', 'payment'], ['redis', 'store'], ['opentelemetry', 'collector'], ['jaeger', 'jaeger']].map(function (q, i) { return TR.fact(q[0], 122 + (i % 3) * 264, 206 + Math.floor(i / 3) * 74, 246, q[1], { on: 2, off: 3, now: [], wait: L(2, '@parts', 0) + 100 + i * 90 }); }).join('');
    var mk = { on: 3, now: ['4@services'], wait: '@make' }, ry = [156, 246, 336];
    s += TR.svc(114, 156, 200, 80, 'ticket', Object.assign({}, mk, { now: ['4@services', '6@ticket'] })) + ['price', 'seat', 'payment'].map(function (n, i) { return TR.svc(446, ry[i], 206, 72, n, mk) + t.ar('M' + 322 + ',196 ' + (i ? 'H380 V' + (ry[i] + 36) + ' H424' : 'H424'), [436, ry[i] + 36], { on: 3, now: [], wait: L(3, '@make', 0) + 200 }, NAVY) + sensor(642, ry[i] + 2, { on: 4, wait: '@spans' }, 36); }).join('') + sensor(304, 160, { on: 4, wait: '@spans' }, 36);
    s += TR.store(114, 328, 200, 80, { on: 3, now: ['6@store'], wait: '@make' }) + t.ar('M214,244 V308', [214, 320], { on: 3, now: ['6@call'], wait: L(3, '@make', 0) + 200 }, NAVY, { a: 90 });
    s += t.ar('M662,285 H694', [708, 285], { on: 4, now: [], wait: '@spans' }, OT, { dash: 1 }) + t.ar('M910,285 H944', [958, 285], { on: 5, now: [], wait: '@jaeger' }, OT, { dash: 1 });
    s += t.term(96, 450, 690, 196, 'Terminal', { on: 2, now: [], wait: 0 }) + t.typ('c14', 108, 516, 666, '$ docker compose up -d --build', { on: 2, now: ['2@command'], wait: 0 }, L(2, '@starts', 0) - 300, 44);
    [['collector-1', 'Started', 0], ['ticket-1', 'Starting', 160], ['ticket-1', 'Started', 520]].forEach(function (q, i) { s += t.cmd(108, 549 + i * 32, 666, ' Container train-tickets-tracing-' + q[0] + ' ' + q[1], { on: 3, now: [], wait: q[2] }); });
    s += k.duoI('browser', 814, 450, 370, 'The page of Jaeger', 'localhost:16686', { on: 1, now: ['1@page', '5@page'], wait: '@web' }) + part(LG.hl(814, 562, 370, 84, 16) + '<rect class="sheet" x="814" y="562" width="370" height="84" rx="12"/>' + LG.tx(834, 596, 'No spans from the store:', 22, INK, 650) + LG.tx(834, 626, 'the ticket service measures it', 22, MUT, 560), KP({ on: 6, now: ['6@measures'], wait: '@no' }));
    return k.typed({ s: s, dy: 0 }, 6);
  };
})();
