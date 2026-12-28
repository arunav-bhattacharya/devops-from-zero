/* Steps 29 to 32: what the usual products add, when a simpler thing is enough, the rules, and the Monday again. */
(function () {
  var k = KIT, S = k.S, t = k.work, W = k.watch, D = k.NM, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, P = D.P, E = D.E, big = D.big, mid = D.mid;
  // a wavy line in its band, our own drawing: two days. up: the band climbs slowly
  var wave = function (x, y, w, h, up) { var i, N = 48, a = [], b = [], c = [], v; for (i = 0; i <= N; i++) { v = .5 - .32 * Math.cos(i / N * 4 * Math.PI) - .05; if (up) v = v * .62 + i / N * .3; var X = (x + w * i / N).toFixed(1); a.push(X + ',' + (y + h * (1 - v - .17)).toFixed(1)); b.unshift(X + ',' + (y + h * (1 - v + .15)).toFixed(1)); c.push(X + ',' + (y + h * (1 - v - .02 * Math.sin(i * 2.3) * 2)).toFixed(1)); } return '<g class="own"><path d="M' + a.concat(b).join(' L') + ' Z" fill="#CBD5E4"/><path d="M' + c.join(' L') + '" fill="none" stroke="#2F6FD8" stroke-width="3.6" stroke-linejoin="round"/></g>'; };

  S[29] = function () {
    var s = '', X = [96, 466, 836], w = 348, N = ['Datadog', 'Dynatrace', 'Amazon CloudWatch'];
    N.forEach(function (q, i) { s += part(D.sheet(X[i], 92, w, 210) + k.known(i === 1 ? 'dynatrace' : 'metric', X[i] + 34, 126, 38) + text(X[i] + 62, 135, q, { s: 'font-size:25px;font-weight:700' }) + wave(X[i] + 18, 160, w - 36, 128), KP({ on: 0, now: ['1' + ['@datadog', '@dynatrace', '@amazon'][i]] })); });
    s += D.words(96, 322, 532, 74, ['They learn the hour of the day'], { on: 2, wait: '@hours' }, 'good', 27) + D.words(652, 322, 532, 74, ['They learn the day of the week'], { on: 2, wait: '@days' }, 'good', 27);
    s += part(D.sheet(X[2], 416, w, 228) + text(X[2] + 20, 454, 'CloudWatch: a trend', { s: 'font-size:24px;font-weight:700' }) + wave(X[2] + 18, 470, w - 36, 118, 1) + mid(X[2] + w / 2, 626, 'slowly up or down', 'font-size:23px;font-weight:600'), KP({ on: 3, off: 6, now: ['3@trend'], wait: '@cloudwatch' }));
    s += part(D.sheet(X[1], 416, w, 228) + k.known('grafana', X[1] + 34, 448, 36) + text(X[1] + 60, 456, 'Grafana Cloud', { s: 'font-size:24px;font-weight:700' }) + D.cal(X[1] + w / 2, 538, 106, 'Holidays', 'red') + mid(X[1] + w / 2, 626, 'your own calendar', 'font-size:23px;font-weight:600'), KP({ on: 4, off: 6, now: ['4@grafana'], wait: '@grafana' }));
    s += part(D.sheet(X[0], 416, w, 228) + text(X[0] + 20, 454, 'Datadog: the history', { s: 'font-size:24px;font-weight:700' }) + [0, 1, 2].map(function (i) { return D.cal(X[0] + 70 + i * 104, 538, 90, String(i + 1)); }).join('') + mid(X[0] + w / 2, 626, 'at least three weeks', 'font-size:23px;font-weight:600'), KP({ on: 5, off: 6, now: ['5@datadog'], wait: '@history' }));
    s += P(mid(640, 446, 'Ask each product', 'font-size:28px;font-weight:700'), { on: 6, wait: '@ask' }) + [['No history?', '@history'], ['A holiday?', '@holiday'], ['A slow change?', '@slow']].map(function (q, i) { return P(D.panel(X[i], 470, w, 174, 'blue') + '<g class="own"><circle cx="' + (X[i] + w / 2) + '" cy="526" r="26" fill="#2F74DA"/></g><text x="' + (X[i] + w / 2) + '" y="536" text-anchor="middle" style="font-size:28px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + mid(X[i] + w / 2, 606, q[0], 'font-size:29px;font-weight:700;fill:#24478A'), { on: 6, wait: q[1] }); }).join('');
    return { s: s, dy: 0 };
  };

  S[30] = function () {
    var s = '', H = 128, Y = function (i) { return 92 + i * 142; }, row = function (i, icon, a, b, o) { return part(D.sheet(96, Y(i), 1088, H) + k.known(icon, 154, Y(i) + H / 2, 64) + text(208, Y(i) + 56, a, { s: 'font-size:28px;font-weight:700' }) + text(208, Y(i) + 94, b, { s: 'font-size:23px;font-weight:600' }), KP(Object.assign({ now: [] }, o))); };
    s += row(0, 'disk', 'A disk gets full', 'The same at each hour', { on: 0, now: ['1@disk'] }) + P('<g class="own"><rect x="620" y="130" width="360" height="52" rx="12" fill="#EEF1F6" stroke="#8794AE" stroke-width="2"/><rect x="622" y="132" width="290" height="48" rx="10" fill="#7FA6E2"/><path d="M944,116 V196" stroke="#3F8F5F" stroke-width="6" stroke-linecap="round"/></g>', { on: 1, wait: '@disk' }) + P(D.pill(1082, 156, 'fixed limit', 'good', 25), { on: 1, wait: '@fixed' });
    s += row(1, 'agent', 'Can a customer buy a hammer?', 'A program asks this directly', { on: 0, now: ['2@direct'] }) + P(D.panel(650, Y(1) + 28, 290, 72, 'grey') + mid(795, Y(1) + 73, 'every five minutes', 'font-size:26px;font-weight:700'), { on: 3, wait: '@every' }) + P(D.pill(1064, Y(1) + 64, 'soon after 07:00', 'good', 23), { on: 3, wait: '@finds' });
    var paper = function (x, y, h, n, c) { return '<g class="own"><rect x="' + x + '" y="' + y + '" width="112" height="' + h + '" rx="8" fill="#fff" stroke="' + c + '" stroke-width="2.4"/></g>' + mid(x + 56, y + h / 2 + 8, n, 'font-size:24px;font-weight:700;fill:' + c); };
    s += row(2, 'log', 'The stock list of today', 'Compare it with yesterday', { on: 0, now: ['4@compare'] }) + P(paper(640, Y(2) + 14, 76, '2,000', '#5F6F8C') + mid(696, Y(2) + 114, 'yesterday', 'font-size:21px;font-weight:600'), { on: 4, wait: '@yesterday' }) + P(paper(816, Y(2) + 52, 38, '1,000', '#B4553F') + mid(872, Y(2) + 114, 'today', 'font-size:21px;font-weight:600'), { on: 4, wait: '@half' }) + P(D.pill(1072, Y(2) + 50, 'do not load it', 'good', 24) + mid(1072, Y(2) + 108, 'Example: lines', 'font-size:20px;font-weight:500'), { on: 4, wait: '@load' });
    s += D.words(96, 520, 532, 124, ['Do these first:', 'they tell you what is broken'], { on: 5, wait: '@first' }, 'good', 28) + D.words(652, 520, 532, 124, ['The band: for the faults', 'that nobody thought of'], { on: 6, wait: '@band' }, 'blue', 28);
    return { s: s, dy: 0 };
  };

  S[31] = function () {
    return { s: k.dos([['Compare the same hours', 'Day and night are different', 2, '@compare', '@day'], ['Take the middle value', 'One strange day moves it only a little', 3, '@middle', '@strange'], ['Show the usual number too', 'A person sees at once how bad it is', 4, '@usual', '@person']],
      [['Use a rule before you count', 'Test it on old weeks first', 5, '@use', '@old'], ['Learn from bad hours', 'With many of them, bad looks normal', 6, '@learn', '@bad#2'], ['Read silence as good news', 'Some hours can never ring', 7, '@silence', '@never']], { H: 154 }), dy: 0 };
  };

  S[32] = function () {
    var s = '', d = D.d, HX = function (h) { return 654 + (h - 7) * 98; }, i;
    s += D.time(104, 92, '07:00', { on: 0, off: '2@nine', now: ['1@seven'] }, 1.4) + D.time(104, 92, '09:00', { on: 2, wait: '@nine', now: ['2@nine'] }, 1.4);
    s += D.stock(96, 192, .8, 'half', { on: 1, off: '3@full', wait: '@half' }) + D.stock(96, 192, .8, 'ok', { on: 3, wait: '@full' });
    var g = D.gauge(d, 102, 486, 190, 154, .5, 9); s += P('<g class="own">' + g.wall + g.usual + g.band + g.now + '</g>', { on: 0 });
    s += t.phone(324, 92, 264, { on: 0, now: ['2@phone'] }, { name: 'Phone of Nina', input: 0 }).replace('>9:41<', '><') + P('<text x="350" y="132" style="font-size:20px;fill:#111A2E;font-weight:650">07:00</text>', { on: 0, off: '2@nine' }) + P('<text x="350" y="132" style="font-size:20px;fill:#111A2E;font-weight:650">09:00</text>', { on: 2, wait: '@nine' });
    s += P(D.panel(346, 210, 220, 246, 'bad') + W.bellD(376, 244, 28, '#B4553F') + text(400, 252, 'Nailbox', { s: 'font-size:25px;font-weight:700;fill:#8E3A26' }) + text(362, 296, 'Monday', { s: 'font-size:22px;font-weight:600' }) + text(362, 326, '08:00 to 09:00', { s: 'font-size:22px;font-weight:600' }), { on: 2, wait: '@rings' }) + P(text(362, 378, '3 orders', { s: 'font-size:29px;font-weight:700;fill:#8E3A26' }), { on: 2, wait: '@three' }) + P(text(362, 428, 'usual 21', { s: 'font-size:29px;font-weight:700;fill:#24478A' }), { on: 2, wait: '@twenty' });
    s += D.words(346, 210, 220, 80, ['No alarm yet'], { on: 0, off: '2@rings' }, 'grey', 25);
    // two bad hours, not five
    s += P(D.sheet(620, 92, 564, 226) + text(646, 130, 'The shop, from 07:00 to 12:00', { s: 'font-size:24px;font-weight:700' }) + [7, 8, 9, 10, 11, 12].map(function (h) { return mid(HX(h), 262, (h < 10 ? '0' : '') + h, 'font-size:22px;font-weight:600'); }).join(''), { on: 0 });
    for (i = 0; i < 5; i++) s += P(D.panel(HX(7 + i) + 4, 154, 90, 78, i < 2 ? 'bad' : 'good') + (i < 2 ? k.xmark(HX(7 + i) + 49, 193) : k.tick(HX(7 + i) + 49, 193)), { on: i < 2 ? i ? 2 : 1 : 3, wait: i < 2 ? i ? 0 : '@half' : L(3, '@full', 0) + i * 120 });
    s += P(mid(902, 300, 'About 2 hours wrong, and not 5', 'font-size:23px;font-weight:700;fill:#1F5B3E'), { on: 3, wait: '@two' });
    // your turn
    s += P(D.sheet(620, 338, 564, 306) + text(646, 378, 'Your turn', { s: 'font-size:27px;font-weight:700' }), { on: 4, wait: '@turn' });
    [['One number of your app, now', 4, '@number'], ['The same hour of the last 4 weeks', 5, '@hour'], ['Put them in order: see the middle', 6, '@order'], ['How far away is today?', 6, '@far']].forEach(function (q, i) { var y = 398 + i * 60; s += P(D.panel(640, y, 524, 50, 'blue', 12) + '<g class="own"><circle cx="668" cy="' + (y + 25) + '" r="16" fill="#2F74DA"/></g><text x="668" y="' + (y + 32.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(696, y + 33.6, q[0], { s: 'font-size:25px;font-weight:650' }), { on: q[1], wait: q[2] }); });
    return { s: s, dy: 0 };
  };
})();
