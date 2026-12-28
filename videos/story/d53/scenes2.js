/* Steps 5 to 9: the weather map on television, the empty page beside it, Prometheus and Grafana, where the numbers are, and the address of Prometheus. */
(function () {
  var k = KIT, S = k.S, t = k.work, W = k.watch, A = k.DB, G = k.graf, D = G.d, K = k.tokd, p = A.p, text = k.text, L = k.when, each = A.each, big = A.big, mid = A.mid;

  // the living room: a wall, a floor, a low table, a coat on a hook. The television stands on the table
  var room = function (x, y, w, h, tx, tw, ty) {
    return '<g class="own"><defs><linearGradient id="rw' + x + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9D6EA"/><stop offset="1" stop-color="#E1E9F5"/></linearGradient><linearGradient id="rf' + x + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9C9AE"/><stop offset="1" stop-color="#C8B492"/></linearGradient><linearGradient id="rt' + x + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A98A64"/><stop offset="1" stop-color="#8C6F4D"/></linearGradient><clipPath id="rc' + x + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="20"/></clipPath></defs><g clip-path="url(#rc' + x + ')"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#rw' + x + ')"/><rect x="' + x + '" y="' + (ty + 26) + '" width="' + w + '" height="' + (y + h - ty - 26) + '" fill="url(#rf' + x + ')"/><rect x="' + x + '" y="' + (ty + 18) + '" width="' + w + '" height="10" fill="#F4F7FC"/>'
      + '<ellipse cx="' + (tx + tw / 2) + '" cy="' + (ty + 66) + '" rx="' + tw * .58 + '" ry="15" fill="#6D5637" fill-opacity=".28"/><path d="M' + (tx + 14) + ',' + (ty - 14) + ' H' + (tx + tw - 14) + ' L' + (tx + tw + 14) + ',' + (ty + 14) + ' H' + (tx - 14) + ' Z" fill="#C4A57E"/><rect x="' + (tx - 14) + '" y="' + (ty + 14) + '" width="' + (tw + 28) + '" height="40" rx="5" fill="url(#rt' + x + ')"/><path d="M' + (tx + tw / 3) + ',' + (ty + 18) + ' v32 M' + (tx + tw * 2 / 3) + ',' + (ty + 18) + ' v32" stroke="#6D5637" stroke-width="2"/></g></g>';
  };
  var coat = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><rect x="-34" y="-12" width="68" height="14" rx="6" fill="#A98A64"/><path d="M0,0 v10" stroke="#5A6884" stroke-width="6" stroke-linecap="round"/><path d="M-12,14 Q0,4 12,14 L38,30 Q46,80 44,132 L28,136 L27,176 Q0,184 -27,176 L-28,136 L-44,132 Q-46,80 -38,30 Z" fill="#4F6E9E" stroke="#36507C" stroke-width="2.500" stroke-linejoin="round"/><path d="M-12,14 L0,40 L12,14 M0,40 V178" fill="none" stroke="#36507C" stroke-width="2.500"/><path d="M-27,60 L-30,136 M27,60 L30,136" stroke="#36507C" stroke-width="2.500"/><circle cx="7" cy="72" r="3" fill="#E3EAF6"/><circle cx="7" cy="104" r="3" fill="#E3EAF6"/><circle cx="7" cy="136" r="3" fill="#E3EAF6"/></g>'; };
  // what lies on the map, in the units of the map
  var deg = function (i, s, dx, dy) { var c = A.REG[i][2]; return big(c[0] + (dx || 0), c[1] + (dy || 0), s, 40, '#1F2A44'); };
  var glow = function (x, y, w, h) { return '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="24" fill="#fff" fill-opacity=".6" stroke="#8FB0E6" stroke-width="4"/>'; };

  // step 5: the television, large
  S[5] = function () {
    var X = 176, Y = 118, WW = 740, tv = A.tv(X, Y, WW), s = '', on = function (h, o) { return p(A.on(tv, X, Y, h), o); };
    s += p(room(96, 98, 1088, 548, 176, 740, Y + tv.h + 34), { on: 0 }) + p(glow(972, 176, 176, 330), { on: 1, off: 2, wait: '@coat' }) + p(coat(1060, 216, 1.45), { on: 0 }) + p(tv.s, { on: 0 });
    s += on(A.map({}), { on: 0, off: 4 }) + on(A.map({}), { on: 4, off: '4@red', wait: 0 }) + on(A.map({ warn: 2 }), { on: 4, off: 5, wait: '@red' }) + on(A.map({ warn: 2, own: 3, pale: 1 }), { on: 5, wait: '@region' }) + on(A.map({ warn: 2 }), { on: 5, off: '5@region', wait: 0 });
    s += on(A.sun(214, 98, 50), { on: 0, off: '5@region' }) + on(A.storm(446, 226, 58), { on: 0, off: '5@region' }) + on('<circle cx="214" cy="98" r="60" fill="none" stroke="#2F6FD8" stroke-width="5"/>', { on: 2, off: 3, wait: '@sun' }) + on('<circle cx="446" cy="230" r="66" fill="none" stroke="#2F6FD8" stroke-width="5"/>', { on: 2, off: 3, wait: '@storm' });
    s += on(big(322, 116, '20°', 56), { on: 3, off: '5@region', wait: '@degrees' }) + on(big(536, 132, '14°', 56), { on: 3, off: '5@region', wait: '@degrees' });
    s += on('<rect x="392" y="282" width="126" height="40" rx="9" fill="#8E2F1E"/><text x="455" y="311" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#fff">Warning</text>', { on: 4, off: '5@region', wait: '@red' });
    s += on(A.sun(232, 246, 38) + big(318, 262, '20°', 50), { on: 5, wait: '@region' }) + p('<rect class="own" x="' + (X + 236) + '" y="' + (Y + 122) + '" width="270" height="56" rx="14" fill="#1F4C9A"/>' + mid(X + 371, Y + 160, 'your own region', 31, '#fff', 'middle'), { on: 5, wait: '@region' });
    return { s: s, dy: 0 };
  };

  // step 6: the same television, and an empty page that fills up. No technical names here
  S[6] = function () {
    var X = 112, Y = 214, WW = 408, tv = A.tv(X, Y, WW), s = '', on = function (h, o) { return p(A.on(tv, X, Y, h), o); }, PX = 580, PW = 604, half = 278, RED = { on: 3, now: ['3@red'], wait: '@red' };
    s += p(room(96, 98, 440, 548, X, WW, Y + tv.h + 34), { on: 0 }) + p(tv.s, { on: 0 }) + on(A.map({ warn: 2 }), { on: 0, off: '4@tomorrow' }) + on(A.sun(214, 98, 50) + big(322, 116, '20°', 56) + big(536, 132, '14°', 56), { on: 0, off: '4@tomorrow' }) + on(A.storm(446, 226, 58), { on: 0, off: '4@tomorrow' });
    s += on(A.map({ warn: 0 }), { on: 4, wait: '@tomorrow' }) + on(A.storm(214, 98, 56) + A.sun(446, 230, 46) + big(330, 116, '12°', 56, '#fff') + big(536, 132, '19°', 56), { on: 4, wait: '@tomorrow' }) + p('<rect class="own" x="' + (X + 104) + '" y="136" width="200" height="56" rx="14" fill="#1F4C9A"/>' + mid(X + 204, 174, 'Tomorrow', 32, '#fff', 'middle'), { on: 4, wait: '@tomorrow' });
    s += p('<rect class="own" x="' + (X + 104) + '" y="136" width="200" height="56" rx="14" fill="#fff" stroke="#8FB0E6" stroke-width="2"/>' + mid(X + 204, 174, 'Today', 32, 0, 'middle'), { on: 0, off: '4@tomorrow' });
    s += G.page(PX, 104, PW, 538, { on: 0, now: ['1@page'] }, { logo: 0, crumb: ['Campus'] });
    var b1 = [PX + 14, 216, half, 176], b2 = [PX + 28 + half + 6, 216, half, 176];
    [[b1, 'Errors', '91.7', '%', RED], [b2, 'Requests', '6.0', 'req/s', 0]].forEach(function (q) { var b = q[0], st = function (u, o, f) { return G.stat(b[0], b[1], b[2], b[3], q[1], q[2], u, o, Object.assign({ z: 64, tz: 24 }, f)); };
      s += st('', { on: 1, off: '2@word', now: ['1@numbers'], wait: '@few' }) + st(q[3], { on: 2, off: q[4] ? '3@red' : '3@list', now: ['2@word'], wait: '@word' }) + (q[4] ? st(q[3], q[4], { bg: 'red' }) : G.panel(b[0], b[1], b[2], b[3], '', { on: 3, off: 4, wait: '@list' }) + st(q[3], { on: 4, wait: 0 })); });
    s += G.list(PX + PW - 14 - 270, 160, 'Part', 'courses', { on: 3, now: ['3@list'], wait: '@region' }, { w: 270 }) + G.list(PX + PW - 14 - 270, 160, 'Part', 'courses', { on: 3, off: 4, wait: '@list' }, { w: 270, open: ['courses', 'library', 'homework'], pick: 'courses' });
    // a line that ends now
    s += G.graph('g6', PX + 14, 408, PW - 28, 220, 'Errors', { on: 5, now: ['5@measured'], wait: 0 }, { max: 100, to: 48, yt: [[0, '0%'], [100, '100%']], xt: [], lines: [{ id: 'l', c: 'red', fill: 1, pts: G.data.share(24) }] });
    var nx = G.X('g6', 30), q = G.box('g6'); s += p('<rect class="own" x="' + (nx + 10) + '" y="' + (q.y - 4) + '" width="' + (q.x + q.w - nx - 12) + '" height="' + q.h + '" rx="8" fill="none" stroke="#7C869C" stroke-width="2.4" stroke-dasharray="9 8"/>' + D.text((nx + 10 + q.x + q.w - 2) / 2, q.y + q.h / 2 + 6, 'no numbers yet', 21, '#B2B6C4', 600, 'middle') + '<path class="own" d="M' + nx + ',' + (q.y - 12) + ' V' + (q.y + q.h) + '" stroke="#fff" stroke-width="3.4"/>' + D.text(nx, q.y - 18, 'now', 24, '#fff', 700, 'middle'), { on: 5, wait: '@until' });
    return { s: s, dy: 0, go: each(5, function (n, mv) { G.grow('g6', 'l', mv && n === 5, n === 5 ? L(5, '@shows', 0) : 0, 1700, 0, 48); }) };
  };

  // step 7: Prometheus answers one question; another program keeps the questions
  S[7] = function () {
    var s = '', P1 = W.prom(96, 104, 1088, 400, 'up', { on: 1, off: '3@closes', now: ['2@page'], wait: '@prometheus' }), rows = ['courses:8000', 'library:8000', 'homework:8000'], i;
    s += p(A.sheet(96, 104, 1088, 538) + big(640, 230, 'Prometheus', 60) + mid(640, 290, 'collects the numbers of the campus', 32, '#46536C', 'middle'), { on: 0, off: '1@prometheus' });
    s += P1.s + rows.map(function (q, i) { return W.promRow(P1.x, 276 + i * 50, P1.w, 'up{instance="' + q + '", job="campus", ...}', '1', { on: 1, off: '3@closes', wait: L(1, '@prometheus', 0) + 200 + i * 160 }); }).join('');
    s += A.pill(96, 540, 530, 102, 'New numbers each 15 seconds', 'blue', { on: 1, off: 4, now: ['1@fifteen'], wait: '@every' }, { z: 30, icon: 'schedule' }) + A.pill(654, 540, 530, 102, 'One question, at this moment', 'grey', { on: 2, off: 4, now: ['2@one'], wait: '@one' }, { z: 32 });
    s += A.dash(96, 104, 1088, 400, { on: 3, off: 4, wait: '@gone' }, 14, '#C98F80') + p(big(640, 292, 'The page is closed', 44) + big(640, 352, 'The question is gone', 44, A.CLAY), { on: 3, off: 4, wait: '@gone' });
    // the page that asks alone
    s += G.page(96, 104, 1088, 538, { on: 4, off: 5, now: ['4@program'], wait: 0 }, { logo: 0, crumb: ['Another program'] });
    [['Errors', 'red', 100, G.data.share(20)], ['Requests', 'blue', 8, G.data.good()], ['Time', 'green', 600, G.data.time(20)]].forEach(function (q, i) { var x = 112 + i * 356; s += G.panel(x, 166, 344, 460, '', { on: 4, off: 5, wait: 0 }) + p(D.text(x + 172, 380, '?', 90, '#6C9DF5', 700, 'middle') + D.text(x + 172, 430, 'question ' + (i + 1), 27, '#ECEDF3', 600, 'middle'), { on: 4, off: '4@draw', wait: L(4, '@questions', 0) + i * 180 }) + G.graph('g7' + i, x, 166, 344, 460, q[0], { on: 4, off: 5, wait: L(4, '@draw', 0) + i * 160 }, { max: q[2], yt: [[0, ''], [q[2] / 2, ''], [q[2], '']], xt: [[10, ''], [20, '']], tz: 25, lines: [{ id: 'l', c: q[1], fill: 1, pts: q[3] }] }); });
    s += A.app('prometheus', 'Prometheus', 96, 104, 530, 538, { on: 5, now: ['5@prometheus'], wait: '@prometheus' }, 150) + p(big(361, 556, 'collects and keeps', 40, '#1F4C9A'), { on: 5, wait: '@collects' });
    s += A.app('grafana', 'Grafana', 654, 104, 530, 538, { on: 5, now: ['5@grafana'], wait: 0 }, 150) + p(big(919, 556, 'asks and draws', 40, '#1F4C9A'), { on: 5, wait: '@asks' });
    return { s: s, dy: 0, go: each(5, function (n, mv) { [0, 1, 2].forEach(function (i) { G.grow('g7' + i, 'l', mv && n === 4, n === 4 ? L(4, '@draw', 0) + 200 + i * 160 : 0, 1100, 0, 30); }); }) };
  };

  // step 8: browser, Grafana, Prometheus on one line
  S[8] = function () {
    var s = '', X = [96, 484, 872], WW = 312, Y = 104, H = 474, cy = 262, dead = '4@stops', gap = function (i) { return X[i] + WW; }, prog = function (icon, name, i, o) { return p(A.sheet(X[i], Y, WW, H, 16) + mid(X[i] + 156, 150, name, 30, 0, 'middle') + k.known(icon, X[i] + 156, Y + 200, 110), o); };
    s += A.web(X[0], Y, WW, H, 'campus', { on: 0, now: ['1@browser'] }) + p(D.page(X[0] + 14, Y + 60, WW - 28, H - 74, { logo: 0, crumb: ['Campus'] }), { on: 0 }) + A.face('cu14', 150, 610, .9, { on: 0, now: ['1@iris'] }) + p(mid(204, 620, 'Iris', 28), { on: 0 });
    s += prog('grafana', 'Grafana', 1, { on: 0, now: ['1@grafana', '3@grafana', '4@grafana'] }) + prog('prometheus', 'Prometheus', 2, { on: 0, off: dead, now: ['1@prometheus', '2@prometheus'] });
    // the panel of Iris
    var st = function (v, u, o, f) { return G.stat(X[0] + 28, 264, WW - 56, 290, 'Requests', v, u, o, Object.assign({ z: 92, tz: 24 }, f)); };
    s += st('', '', { on: 1, off: '2@back', wait: '@page' }) + st('6', '', { on: 2, off: dead, now: ['2@six'], wait: '@back+1500' }) + st('No data', '', { on: 4, off: 5, now: ['4@empty'], wait: '@pictures' }, { sign: 1, z: 50 }) + st('', '', { on: 5, off: '5@cannot', wait: 0 }) + st('No data', '', { on: 5, now: ['5@draw'], wait: '@cannot' }, { z: 50 });
    // the way there and back
    [0, 1].forEach(function (i) { s += A.ar('M' + (gap(i) + 6) + ',' + cy + ' H' + (X[i + 1] - 22), X[i + 1] - 8, cy, 0, A.LINE, { on: 1, wait: i ? '@prometheus' : '@asks' }) + A.ar('M' + (X[i + 1] - 6) + ',' + (cy + 84) + ' H' + (gap(i) + 22), gap(i) + 8, cy + 84, 180, A.OK, { on: 2, off: dead, wait: L(2, '@back', 0) + (i ? 0 : 900) }); });
    // the drawers
    s += p(mid(X[1] + 156, 516, 'asks and draws', 28, '#1F4C9A', 'middle'), { on: 0, off: '3@no' });
    s += p('<rect class="own" x="' + (X[1] + 24) + '" y="468" width="264" height="86" rx="12" fill="#F1F4F9" stroke="#AEB8CB" stroke-width="2" stroke-dasharray="8 7"/>' + mid(X[1] + 156, 520, 'no numbers here', 27, '#5B6785', 'middle'), { on: 3, wait: '@no' });
    var store = function (o, off) { return p('<rect class="hl" x="' + (X[2] + 18) + '" y="462" width="276" height="98" rx="16"/><rect class="own" x="' + (X[2] + 24) + '" y="468" width="264" height="86" rx="12" fill="' + (off ? '#E6E9EF' : '#DCE8FC') + '" stroke="' + (off ? '#AEB8CB' : '#8FB0E6') + '" stroke-width="2"/>' + ['6', '6', '6'].map(function (q, i) { return '<rect class="own" x="' + (X[2] + 42 + i * 80) + '" y="486" width="68" height="50" rx="9" fill="#fff" stroke="' + (off ? '#C3CDDD' : '#8FB0E6') + '" stroke-width="1.800"/>' + big(X[2] + 76 + i * 80, 522, q, 32, off ? '#9AA5B8' : '#1F4C9A'); }).join(''), o); };
    s += p('<g class="own"><rect x="' + X[2] + '" y="' + Y + '" width="' + WW + '" height="' + H + '" rx="20" fill="#D9DEE7" stroke="#AEB8CB" stroke-width="2"/></g>' + k.known('prometheus', X[2] + 156, Y + 200, 110, { c: '#9AA5B8' }), { on: 4, off: 5, wait: '@stops' }) + p(mid(X[2] + 156, 150, 'Prometheus', 30, '#5B6785', 'middle') + mid(X[2] + 156, 420, 'stopped', 30, A.RED, 'middle'), { on: 4, off: 5, wait: '@stops' }) + p(k.xmark(X[2] + WW - 22, Y + 22), { on: 4, off: 5, wait: '@stops' });
    s += store({ on: 0, off: dead, now: ['2@store', '3@numbers'] }) + store({ on: 4, off: 5, wait: '@stops' }, 1) + prog('prometheus', 'Prometheus', 2, { on: 5, wait: 0 }) + p('<rect class="own" x="' + (X[2] + 24) + '" y="468" width="264" height="86" rx="12" fill="#FBF0EC" stroke="#C98F80" stroke-width="2.4" stroke-dasharray="9 8"/>' + mid(X[2] + 156, 520, 'never collected', 27, A.RED, 'middle'), { on: 5, wait: '@never' });
    s += p('<g transform="translate(0 0)">' + k.tick(X[1] + WW - 24, Y + 24) + '</g>' + mid(X[1] + 156, 620, 'Grafana still works', 28, A.GRN, 'middle'), { on: 4, off: 5, wait: '@works' });
    s += k.dot('q8', '#2F74DA') + p('', { on: 0 }) + A.tok8;
    return { s: s, dy: 0, go: each(5, function (n, mv) { var C1 = 'M' + gap(0) + ',' + cy + ' H' + (X[1]), C2 = 'M' + gap(1) + ',' + cy + ' H' + X[2], B = 'M' + X[2] + ',' + (cy + 84) + ' H' + gap(0); if (n === 1) k.along('q8', C1 + ' H' + X[2], mv, L(1, '@asks', 0), Math.max(1200, L(1, '@prometheus', 0) - L(1, '@asks', 0) + 500)); else if (n === 3) k.along('q8', C1 + ' H' + X[2], mv, L(3, '@again', 0), 1000); else k.see('q8', 0); if (n === 2) k.along('n8', B, mv, L(2, '@back', 0), 1400); else k.see('n8', 0); }) };
  };
  A.tok8 = k.part('<g id="n8"><g class="own"><circle r="26" fill="#3F8F5F" stroke="#fff" stroke-width="4"/><text y="11" text-anchor="middle" style="font-size:32px;font-weight:700;fill:#fff">6</text></g></g>', { on: 0, cls: 'keep' });

  // step 9: the small file with the address
  S[9] = function () {
    var s = '', GX = 96, PX = 868, WW = 316, Y = 104, H = 168, e = A.ide(96, 292, 1088, 350, 'grafana/provisioning/datasources/prometheus.yaml', { on: 2, wait: 0 }, 27.5), v = K.s, y = K.k, F;
    s += A.app('grafana', 'Grafana', GX, Y, WW, H, { on: 0, now: ['1@grafana', '6@grafana'] }, 82) + A.app('prometheus', 'Prometheus', PX, Y, WW, H, { on: 0, now: ['1@prometheus'] }, 82);
    s += A.line('M430,188 H560', '#B7A29A', 5, { on: 0, off: '3@where' }, '4 13') + A.line('M720,188 H850', '#B7A29A', 5, { on: 0, off: '3@where' }, '4 13') + p(big(640, 214, '?', 84, A.CLAY), { on: 1, off: '3@where', wait: '@not' });
    s += p(A.sheet(96, 292, 1088, 350) + big(640, 440, 'Where is Prometheus?', 56) + mid(640, 508, 'Grafana needs its address', 34, '#46536C', 'middle'), { on: 1, off: 2, now: ['1@where'], wait: '@where' });
    F = [y('apiVersion') + ': ' + K.n('1'), '', y('datasources') + ':', '  - ' + y('name') + ': Prometheus', '    ' + y('type') + ': prometheus', '    ' + y('uid') + ': prometheus', '    ' + y('url') + ': http://prometheus:9090', '    ' + y('isDefault') + ': ' + K.k('true'), '    ' + y('jsonData') + ':', '      ' + y('timeInterval') + ': 15s'];
    var N = { 3: ['2@name'], 4: ['3@kind'], 6: ['3@where'], 9: ['5@fifteen'] }; s += e.s + F.map(function (q, i) { return e.l(i, i + 1, q, { on: 2, now: N[i] || [], wait: '@file' }); }).join('');
    var tg = function (i, q, o) { return p('<text x="1156" y="' + (e.y(i) + 8) + '" text-anchor="end" style="font-size:24px;font-weight:650;fill:#9CC4FF">' + q + '</text>', o); };
    s += tg(3, 'its name', { on: 2, wait: '@name' }) + tg(4, 'which program', { on: 3, wait: '@kind' }) + tg(6, 'where: name and port', { on: 3, wait: '@where' }) + tg(9, 'a new number every 15 seconds', { on: 5, wait: '@fifteen' });
    s += A.ar('M426,188 H846', 860, 188, 0, A.OK, { on: 3, wait: '@where' }) + p('<rect class="own" x="486" y="166" width="308" height="44" rx="10" fill="#fff"/>' + A.mono(640, 196, 'http://prometheus:9090', 22, '#1F5B3E', 'middle', 700), { on: 3, wait: '@port' }) + p(big(640, 142, 'data source', 38, '#1F4C9A'), { on: 4, now: [], wait: '@data' });
    s += A.clock(1066, 112, '15 s', { on: 5, now: ['5@fifteen'], wait: '@fifteen' }, 22) + p(k.tick(GX + WW - 22, Y + 22), { on: 6, wait: '@start' }) + p('<g id="f9">' + k.known('source', 0, 0, 60) + '</g>', { on: 6, wait: '@reads' });
    return { s: s, dy: 0, go: each(6, function (n, mv) { if (n === 6) A.go('f9', 'M254,360 V214', mv, L(6, '@reads', 0), 800, 0); else k.see('f9', 0); }) };
  };
})();
