/* Steps 2 to 4: the green page on Monday, the same question on the laptop of Leo, and the longer name on the page of the node exporter. */
(function () {
  var k = KIT, S = k.S, t = k.work, W = k.watch, A = k.AL, p = A.p, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.COL, D = k.tokd, each = A.each, big = A.big, M = { a: 'middle' }, E = 'cubic-bezier(.45,0,.2,1)';

  // step 2: the disk, and the page that is green
  S[2] = function () {
    var s = '', DX = 118, DY = 254, DW = 190, DH = 312, X = 424, PW = 760, i, rr = function (y, name, o, hot) { return p('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 4) + '" width="' + (PW - 20) + '" height="66" rx="12"/><rect class="own" x="' + (X + 16) + '" y="' + y + '" width="' + (PW - 32) + '" height="58" rx="8" fill="#F7F9FC" stroke="#DCE4F0" stroke-width="1.5"/><path class="own" d="M' + (X + 19) + ',' + (y + 4) + ' v50" stroke="#3F8F5F" stroke-width="7" stroke-linecap="round"/>' + text(X + 44, y + 38, name, { s: 'font-size:26px;font-weight:650' }), o); };
    s += t.who('Leo', 146, 170, .84, { on: 0, now: ['1@leo'] }) + A.clock(212, 126, 'Mon 08:30', { on: 0, now: ['1@monday'] });
    s += A.disk('d2', DX, DY, DW, DH, { on: 0, now: ['1@disk', '1@files'] }, { on: 0, off: '1@files' }) + A.p(A.disk('d2b', DX, DY, DW, DH, { on: 0 }, { on: 0 }), { on: 6, wait: '@saturday' });
    s += p(text(DX + DW / 2, DY + DH + 38, 'order disk', { a: 'middle', s: 'font-size:26px;font-weight:650' }), { on: 0 }) + p(text(DX + DW / 2, DY + DH + 72, 'full since Saturday', { a: 'middle', s: A.b(A.RED, 22) }), { on: 0, off: '1@removes' }) + p(text(DX + DW / 2, DY + DH + 72, 'has room again', { a: 'middle', s: A.b(A.GRN, 22) }), { on: 1, off: '6@saturday', wait: '@saves' }) + p(text(DX + DW / 2, DY + DH + 72, 'Saturday, 12:00', { a: 'middle', s: A.b(A.RED, 22) }), { on: 6, wait: '@saturday' });
    s += A.mark(DX, DY, DW, DH, '', { on: 5, wait: '@ten' }) + p(text(DX + DW / 2, DY + 86, '10% free', { a: 'middle', s: A.b(A.RED, 24) }), { on: 5, off: '6@saturday', wait: '@ten' });
    // before the page: the question
    s += p(A.sheet(X, 104, PW, 250) + k.known('phone', X + 126, 229, 120) + big(X + 236, 216, 'Nobody got a call', 44, 0, 'start') + text(X + 236, 264, 'since Saturday noon', { s: 'font-size:28px' }), { on: 1, off: 3, now: ['2@nobody'], wait: '@orders' }) + p(big(X + PW - 60, 250, '?', 96, A.CLAY), { on: 2, off: 3, wait: '@why' });
    s += p(A.sheet(X, 384, PW, 236) + k.known('bookshop', X + 126, 502, 100), { on: 1, off: 3, now: ['1@shop'], wait: '@shop' }) + A.pill(X + 236, 452, 440, 100, 'The shop saves orders', 'ok', { on: 1, off: 3, wait: '@saves' }, { z: 30 });
    // who asks, and what an alarm is
    s += p(A.sheet(X, 104, PW, 250) + k.known('prometheus', X + 126, 229, 120) + big(X + 236, 216, 'Prometheus', 44, 0, 'start') + text(X + 236, 264, 'collects the numbers of each server', { s: 'font-size:28px' }), { on: 3, off: 4, now: ['3@prometheus'], wait: 0 }) + p(A.sheet(X, 384, PW, 236) + k.known('alarm', X + 126, 502, 120) + big(X + 236, 490, 'An alarm', 44, 0, 'start') + text(X + 236, 538, 'is a rule for one of these numbers', { s: 'font-size:28px' }), { on: 3, off: 4, now: ['3@rule'], wait: '@alarm' });
    // the page Alerts
    var P1 = W.prom(X, 104, PW, 322, '', { on: 4, now: ['4@page'], wait: 0 }, { menu: 'Alerts' }), gy = 172;
    s += P1.s + p(text(X + 24, gy + 38, 'bookshop', { s: 'font-size:28px;font-weight:650' }), { on: 4, wait: 0 }) + A.pill(X + 552, gy + 4, 184, 48, 'inactive (2)', 'ok', { on: 4, now: ['4@green', '6@green'], wait: '@there' }) + rr(gy + 72, 'DiskAlmostFull', { on: 4, now: ['4@rule', '5@diskalmostfull', '6@rule'], wait: '@rule' }) + rr(gy + 146, 'CopyDown', { on: 4, wait: '@rule' });
    s += k.duoI('alarm', X, 452, PW, 'The rule DiskAlmostFull', 'Ring when less than 10% of the disk is free', { on: 5, now: ['5@ring'], wait: '@must' }, C.BLUE[1]);
    s += A.pill(X, 568, 320, 74, 'Free space: 0%', 'bad', { on: 6, wait: '@nothing' }, { z: 28 }) + A.pill(X + 440, 568, 320, 74, 'Rule: green', 'ok', { on: 6, wait: '@green' }, { z: 28 }) + p(big(X + 380, 626, '?', 64, A.CLAY), { on: 6, wait: '@why' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { A.fill('d2', mv && n === 1, 1, n < 1 ? [] : [[L(1, '@removes', 0), .34, 1300]]); A.fill('d2b', false, 1, []); }) };
  };

  // step 3: four files, and the question with no limit
  k.LINES['$ export COMPOSE_FILE=compose.yaml:compose.watch.yaml:'] = '<tspan fill="#E9CF5E">export</tspan> COMPOSE_FILE=compose.yaml:compose.watch.yaml:';
  S[3] = function () {
    k.dir = 'bookshop-watch';
    var s = '', T = A.term(96, 104, 1088, 216, { on: 0 }), DX = 992, DY = 352, i;
    s += T.s + T.l(0, '$ export COMPOSE_FILE=compose.yaml:compose.watch.yaml:', { on: 1, off: 4, now: ['1@files'], wait: 0 }) + T.l(1, 'compose.query.yaml:compose.alarm.yaml', { on: 1, off: 4, now: ['1@files'], wait: 0 }) + T.l(2, '$ docker compose up -d --wait', { on: 1, off: 4, now: ['1@start'], wait: '@start' }) + T.l(3, ' Container bookshop-watch-prometheus-1 Healthy', { on: 1, off: 4, wait: '@alarms' });
    s += T.t('c3', 0, "$ python3 ask.py 'node_filesystem_avail{mountpoint=\"/orders\"}'", { on: 4, now: ['4@sends'], wait: 0 }, 200, 44) + T.l(1, 'no rows', { on: 5, now: ['5@no'], wait: '@no' }, 1);
    [['bookshop', 'Shop', '@shop', 0], ['prometheus', 'Prometheus', '@prometheus', '#5F7FA8'], ['alertmanager', 'Alertmanager', '@alarms', '#7A8FB0']].forEach(function (q, i) { s += A.box(q[0], q[1], 96 + i * 284, 346, 268, 88, { on: 1, now: ['1' + q[2]].concat(i === 1 ? ['4@prometheus'] : []), wait: q[2] }, { fs: 23, c: q[3] || undefined }); });
    s += A.disk('d3', DX, DY, 150, 214, { on: 2, now: ['2@disk'], wait: '@database' }) + p(text(DX + 75, DY + 90, '100 MB', { a: 'middle', s: 'font-size:28px;font-weight:700' }), { on: 2, wait: '@hundred' }) + p(A.mono(DX + 75, DY + 252, '/orders', 28, '#1F4C9A', 'middle', 700), { on: 2, now: ['3@disk'], wait: '@slash' });
    s += p(A.sheet(96, 460, 836, 182) + k.known('redis', 160, 550, 72) + big(222, 540, 'The order database', 36, 0, 'start') + text(222, 584, 'on a very small disk, in this practice setup', { s: 'font-size:26px' }), { on: 2, off: 3, now: ['2@database'], wait: '@database' });
    s += p(A.sheet(96, 460, 836, 88, 14) + text(120, 513, 'The rule asks for', { c: 'k' }), { on: 3, now: ['3@rule', '4@name'], wait: 0 }) + p(A.mono(330, 515, 'node_filesystem_avail', 34, '#1F2A44', 0, 700), { on: 3, now: ['3@name'], wait: '@name' }) + p(text(120, 598, 'the free bytes of the disk', { s: 'font-size:28px;font-weight:600' }), { on: 3, off: 5, wait: '@bytes' });
    s += p('<rect class="own" x="782" y="478" width="130" height="52" rx="26" fill="#F1F4F9" stroke="#AEB8CB" stroke-width="2"/>' + text(847, 513, 'error', { a: 'middle', s: 'font-size:26px;font-weight:650;fill:#5B6785' }) + '<path class="own" d="M792,524 L902,484" stroke="#5B6785" stroke-width="4" stroke-linecap="round"/>', { on: 6, wait: '@not' });
    s += [['No number', '@number', 'grey', 220], ['Nothing is under the limit', '@under', 'grey', 330], ['The rule stays green', '@stays', 'ok', 268]].map(function (q, i) { var x = [96, 342, 698][i]; return A.pill(x, 578, q[3], 64, q[0], q[2], { on: 6, now: ['6' + q[1]], wait: q[1] }) + (i ? A.ar('M' + (x - 22) + ',610 H' + (x - 15), x - 4, 610, 0, A.LINE, { on: 6, wait: q[1] }) : ''); }).join('');
    return k.typed({ s: s, dy: 0, go: each(6, function (n, mv) { A.fill('d3', mv && n === 2, 0, n < 2 ? [] : [[L(2, '@disk', 0), .04, 400]]); }) }, 6);
  };

  // step 4: where the number comes from, and why the name is longer
  k.LINES["$ curl -s localhost:9100/metrics | grep 'filesystem_avail.*orders'"] = k.LINES["$ curl -s localhost:9100/metrics | grep 'filesystem_avail.*orders'"];
  S[4] = function () {
    k.dir = 'bookshop-watch';
    var s = '', T = A.term(96, 456, 1088, 186, { on: 0 }), OLD = 'node_filesystem_avail', nx = 392, Z = 40, cw = Z * .6, PX = 560, PW = 624;
    s += T.s + T.l(0, "$ python3 ask.py 'node_filesystem_avail{mountpoint=\"/orders\"}'", { on: 0, off: 2 }) + T.l(1, 'no rows', { on: 0, off: 2 }) + T.l(0, "$ curl -s localhost:9100/metrics | grep 'filesystem_avail.*orders'", { on: 2, off: 7, now: ['2@looks'], wait: '@page' }) + T.l(1, 'node_filesystem_avail_bytes{..., mountpoint="/orders"} 1.0481664e+08', { on: 3, off: 7, now: ['3@line'], wait: '@finds' });
    s += T.l(0, "$ python3 ask.py 'node_filesystem_avail_bytes{mountpoint=\"/orders\"}'", { on: 7, now: ['7@asks'], wait: 0 }) + T.l(1, 'node_filesystem_avail_bytes{..., mountpoint="/orders"}  104820736', { on: 7, now: ['7@number'], wait: '@gets' });
    s += p(big(840, 236, 'Where does', 46) + big(840, 296, 'this number come from?', 46), { on: 0, off: '2@page', now: [] });
    // the server and its page
    s += p('<g transform="translate(96 104)"><rect class="hl" x="-7" y="-7" width="414" height="340" rx="22"/>' + k.rack(400, 326, '', 'Server') + '</g>', { on: 0, off: 5, now: ['1@server'] }) + A.box('metric', 'node exporter', 128, 170, 336, 92, { on: 1, off: 5, now: ['1@node'], wait: '@node' }, { fs: 25 });
    s += p('<g transform="translate(0 0)">' + k.known('disk', 184, 350, 88) + A.mono(250, 362, '/orders', 32, '#1F4C9A', 0, 700) + '</g>', { on: 1, off: 5, now: ['2@disk'], wait: 0 });
    s += A.ar('M478,216 H540', 552, 216, 0, A.BLUE, { on: 2, off: 5, wait: '@page' }) + p(A.sheet(PX, 104, PW, 326) + '<path class="own" d="M' + PX + ',152 V118 a14,14 0 0 1 14,-14 H' + (PX + PW - 14) + ' a14,14 0 0 1 14,14 V152 Z" fill="#E3ECF9"/>' + A.mono(PX + 24, 136, 'localhost:9100/metrics', 24, '#2C4273'), { on: 2, off: 5, now: ['2@page'], wait: '@page' }) + A.lines(PX + 28, 186, [470, 540, 390, 510], { on: 2, off: 5, wait: '@page' }) + A.lines(PX + 28, 358, [520, 440, 480], { on: 2, off: '3@move', wait: '@page' }) + p('<rect class="hl" x="' + (PX + 14) + '" y="344" width="' + (PW - 28) + '" height="74" rx="12"/>' + A.mono(PX + 34, 390, '1.0481664e+08 = 104,816,640', 32, '#1F4C9A', 0, 700), { on: 3, off: 5, now: ['4@million'], wait: '@move' });
    s += p('<rect class="own" x="' + (PX + 16) + '" y="272" width="' + (PW - 32) + '" height="60" rx="10" fill="#E3ECFB" stroke="#8FB0E6" stroke-width="2"/>' + A.mono(PX + 34, 312, OLD + '<tspan fill="#2F6FD8">_bytes</tspan>', 30, '#1F2A44', 0, 700), { on: 3, off: 5, now: [], wait: '@line' });
    // the two names, letter below letter
    s += p(A.sheet(96, 104, 1088, 196) + text(128, 168, 'Before 0.16', { s: 'font-size:28px;font-weight:650' }) + A.mono(nx, 170, OLD, Z, '#B4553F', 0, 700), { on: 5, now: ['6@old#2'], wait: 0 }) + p('<path d="M120,202 H1160" stroke="#E3E7EF" stroke-width="1.6"/>' + text(128, 250, 'Since 0.16', { s: 'font-size:28px;font-weight:650' }) + A.mono(nx, 252, OLD, Z, '#2F7D55', 0, 700), { on: 5, now: ['7@new'], wait: '@since' });
    s += p('<rect class="own" x="' + (nx + 21 * cw - 5) + '" y="214" width="' + (6 * cw + 10) + '" height="54" rx="9" fill="#CFE0FA" stroke="#4F8AEA" stroke-width="2.4"/>' + A.mono(nx + 21 * cw, 252, '_bytes', Z, '#1F4C9A', 0, 700) + text(nx + 24 * cw, 292, 'the unit', { a: 'middle', s: A.b('#1F4C9A', 22) }), { on: 5, wait: '@unit' });
    s += p(A.sheet(96, 322, 480, 110) + k.known('browser', 152, 377, 62) + text(200, 362, 'An old article, 2017', { s: 'font-size:26px;font-weight:650' }) + A.mono(200, 402, OLD, 24, '#B4553F', 0, 650), { on: 6, now: ['6@article'], wait: '@copied' }) + A.ar('M592,377 H668', 684, 377, 0, A.CLAY, { on: 6, wait: '@copied' }) + p(A.sheet(704, 322, 480, 110) + k.known('source', 760, 377, 62) + text(808, 362, 'The rule of Leo', { s: 'font-size:26px;font-weight:650' }) + A.mono(808, 402, OLD, 24, '#B4553F', 0, 650), { on: 6, now: ['6@rule'], wait: '@copied' });
    s += A.pill(850, 596, 310, 40, 'about 105 million bytes', 'ok', { on: 7, wait: '@hundred' }, { z: 23 });
    return { s: s, dy: 0 };
  };
})();
