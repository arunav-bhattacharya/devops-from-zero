/* What only this film has (k.d83): an account as a house with thick walls and a plate at its door, the rule as a roof above it, the table with its size, the badge of a role, the terminal that shows in which account it stands.
   One colour for each account: d.H. The colours of a right (who, may, do what, which thing) come from rights.js. */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, I = k.ident, D = k.tokd, R = k.rights, J = R.J, d = k.d83 = {}, OK = '#3F8F5F', BAD = '#B4553F';
  d.TT = 'practice (moto)'; d.DIR = 'teashop-accounts'; d.OK = OK; d.BAD = BAD;
  // the colour of an account: its plate, its floor, the word in the prompt
  d.H = { old: ['#5F6F8C', '#F4F6FA', '#C5CEDD'], production: ['#AE3446', '#FCF5F5', '#FF7B84'], test: ['#2E8656', '#F2F9F4', '#5FDC8C'], top: ['#2F4F96', '#F1F5FC', '#8DB4FF'], logs: ['#7656A6', '#F7F3FC', '#C9A6F2'], payments: ['#2A7C8C', '#F0F8F9', '#74D2CD'] };
  d.N = { production: '123456789012', old: '123456789012', test: '444455556666', top: '111122223333', logs: '777788889999' };
  d.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  d.big = function (x, y, s, o, z, c, a) { return part(text(x, y, s, { a: a || 'middle', s: 'font-size:' + (z || 28) + 'px;font-weight:650' + (c ? ';fill:' + c : '') }), KP(o)); };
  d.off = function (o, x) { return Object.assign({}, o, x); };
  var N = function (o) { return Object.assign({}, o, { now: [] }); }; d.quiet = N;

  // THE PROMPT with the profile in its colour, as prompt.zsh of the lab draws it: d.prof('production'). d.prof() = no profile
  var PRO = ''; d.prof = function (p) { PRO = p || ''; var L = d.DIR.length + (PRO ? PRO.length + 1 : 0); k.dir = { toString: function () { return d.DIR; }, length: L }; };
  var ARW = '<tspan fill="#3FD36B" font-weight="700">➜</tspan>', put = function (s) { return PRO ? s.replace(ARW, '<tspan fill="' + d.H[PRO.split('-')[0]][2] + '" font-weight="700">' + PRO + '</tspan> ' + ARW) : s; };
  var c0 = k.cmd, t0 = t.typ; k.cmd = function (x, y, w, s, bad) { return put(c0(x, y, w, s, bad)); }; t.typ = function () { return put(t0.apply(null, arguments)); };
  // the terminal. who: the account in which its commands run, on a plate in the bar (its own options as the 7th value)
  d.plate = function (x, y, w, h, who, s, o) { return part('<g class="own">' + I.R(x, y, w, h, 7, d.H[who][0]) + '</g><text class="onb" x="' + (x + w / 2) + '" y="' + (y + h / 2 + 7) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + s + '</text>', KP(N(o))); };
  d.term = function (x, y, w, h, o, who, o2) { var W = who ? k.tw2(who === 'old' ? 'one account' : who, 20, 700) + 26 : 0; return t.term(x, y, w, h, d.TT, Object.assign({ now: [] }, o)) + (who ? d.plate(x + w - 74 - W, y + 7, W, 28, who, who === 'old' ? 'one account' : who, o2 || o) : ''); };
  // its lines, g apart (31): [text, options, bad]. y0 = the first line
  d.L = function (x, y0, w, L, g) { return L.map(function (q, i) { return q ? t.cmd(x + 12, y0 + i * (g || 31), w - 24, q[0], q[1], q[2]) : ''; }).join(''); };
  d.ERR = k.apart('aws: [ERROR]'); d.GR = function (q) { return '<tspan fill="#7FD3A2">' + q + '</tspan>'; }; d.BL = function (q) { return '<tspan fill="#7CC4F2">' + q + '</tspan>'; };

  // AN ACCOUNT: a house from above, with thick walls and a plate. f.name, f.num (0 = none), f.id, f.dash = not there yet, f.pale, f.floor 0, f.small = plate 34 high
  d.room = function (x, y, w, h, who, o, f) {
    f = f || {}; var c = d.H[who], nm = f.name === undefined ? who : f.name, num = f.num === undefined ? d.N[who] : f.num, wl = f.wall || 9, ph = f.small ? 34 : 40, z = f.small ? 21 : 24, nw = nm ? k.tw2(nm, z, 700) + 28 : 0, uw = num ? num.length * 12.1 + 22 : 0;
    if (nw + uw + 2 * wl > w) throw new Error('room too narrow: ' + nm + ', it needs ' + Math.ceil(nw + uw + 2 * wl));
    var s = '<g class="own">' + I.R(x + wl / 2, y + wl / 2, w - wl, h - wl, 9, f.dash ? '#FAFBFD' : c[1], f.dash ? '#A9B4C8' : c[0], f.dash ? 3 : wl, f.dash ? '11 9' : 0) + (nm ? '<path d="M' + x + ',' + (y + ph) + ' V' + (y + 10) + ' a10,10 0 0 1 10,-10 H' + (x + nw) + ' V' + (y + ph) + ' Z" fill="' + (f.dash ? '#A9B4C8' : c[0]) + '"/>' : '') + '</g>';
    if (nm) s += '<text class="onb" x="' + (x + 14) + '" y="' + (y + ph / 2 + z * .35) + '" style="font-size:' + z + 'px;font-weight:700;fill:#fff">' + nm + '</text>';
    if (num) s += '<text class="mono" x="' + (x + nw + 14) + '" y="' + (y + ph / 2 + 11) + '" style="font-size:20px;font-weight:600">' + num + '</text>';
    return part((f.id ? '<g id="' + f.id + '">' : '<g>') + I.hl(x, y, w, h, 12) + s + (f.inner || '') + '</g>', KP(o));
  };
  // THE RULE as a roof, 52 high; its lower edge is y. f.id, f.s = its words
  d.roof = function (x, y, w, o, f) {
    f = f || {}; var s = f.s || 'No change of a table', c = f.pale ? '#9CCBB0' : OK, iw = k.tw2(s, 22, 700) + 40; if (iw + 40 > w) throw new Error('roof too narrow: ' + s + ', it needs ' + Math.ceil(iw + 40)); var m = x + w / 2, x0 = m - iw / 2;
    return part((f.id ? '<g id="' + f.id + '">' : '<g>') + '<path class="hl" d="M' + (x - 22) + ',' + (y + 7) + ' L' + (x + 14) + ',' + (y - 59) + ' H' + (x + w - 14) + ' L' + (x + w + 22) + ',' + (y + 7) + ' Z"/><g class="own"><path d="M' + (x - 10) + ',' + y + ' L' + (x + 20) + ',' + (y - 52) + ' H' + (x + w - 20) + ' L' + (x + w + 10) + ',' + y + ' Z" fill="' + c + '" stroke="#2B6B49" stroke-width="2" stroke-linejoin="round"' + (f.pale ? ' stroke-dasharray="8 6"' : '') + '/></g>' + k.known.sign('guardrail', x0 + 12, y - 26, 28, '#fff') + '<text class="onb" x="' + (x0 + 34) + '" y="' + (y - 18) + '" style="font-size:22px;font-weight:700;fill:#fff">' + s + '</text></g>', KP(o));
  };
  d.nw = function (n, z) { return String(n).length * z * .64; };
  // THE TABLE customers with its size, 212 x 104 or wider. kind: ok, bad, new, wish (a dashed place)
  d.KD = { ok: ['#EDF6F0', OK], bad: ['#FBE9E3', BAD], 'new': ['#EEF3FC', '#5B82C4'], wish: ['#FAFBFD', '#A9B4C8'] };
  d.tbl = function (x, y, w, size, kind, o, f) {
    f = f || {}; var c = d.KD[kind], s = '';
    if (kind === 'wish') return part('<g class="own">' + I.R(x, y, w, 104, 10, c[0], c[1], 2.4, '9 8') + '</g>' + text(x + w / 2, y + 62, size, { a: 'middle', c: 'k', s: 'font-size:22px' }), KP(o));
    s = I.hl(x, y, w, 104, 10) + '<g class="own">' + I.R(x, y, w, 104, 10, c[0], c[1], 2.4) + '<path d="M' + x + ',' + (y + 38) + ' V' + (y + 10) + ' a10,10 0 0 1 10,-10 H' + (x + w - 10) + ' a10,10 0 0 1 10,10 V' + (y + 38) + ' Z" fill="' + c[1] + '"/></g><text class="onb" x="' + (x + 14) + '" y="' + (y + 27) + '" style="font-size:22px;font-weight:700;fill:#fff">customers</text>' + '<text x="' + (x + 14) + '" y="' + (y + 82) + '" style="font-size:34px;font-weight:700">' + size + '</text>' + text(x + 22 + d.nw(size, 34), y + 81, f.sub || 'reads a second', { s: 'font-size:20px;font-weight:600' });
    if (d.nw(size, 34) + k.tw2(f.sub || 'reads a second', 20, 600) + 26 > w) throw new Error('table too narrow: ' + size);
    return part((f.id ? '<g id="' + f.id + '">' : '<g>') + s + '</g>', KP(o));
  };
  // a table with names in it: rows are parts of their own. d.names(x, y, w, n, o, f) = the empty sheet; d.name(x, y, w, i, text, o, id)
  d.names = function (x, y, w, n, o, f) { f = f || {}; var h = 46 + 40 + n * 42 + 8, c = f.dash ? '#8794AE' : '#3F6FA6'; return part(I.hl(x, y, w, h, 12) + '<g class="own">' + I.R(x, y, w, h, 12, '#fff', c, 2.2, f.dash ? '9 7' : 0) + '<path d="M' + x + ',' + (y + 46) + ' V' + (y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + w - 12) + ' a12,12 0 0 1 12,12 V' + (y + 46) + ' Z" fill="' + c + '"/><path d="M' + (x + 2) + ',' + (y + 86) + ' H' + (x + w - 2) + '" stroke="#C3D1E8" stroke-width="2"/></g><text class="onb" x="' + (x + 18) + '" y="' + (y + 32) + '" style="font-size:25px;font-weight:700;fill:#fff">customers</text>' + text(x + 18, y + 75, 'email', { c: 'k', s: 'font-size:22px;font-weight:600' }), KP(o)); };
  d.name = function (x, y, w, i, s, o, id) { var v = y + 90 + i * 42; return part((id ? '<g id="' + id + '">' : '<g>') + '<rect class="hl" x="' + (x + 8) + '" y="' + v + '" width="' + (w - 16) + '" height="38" rx="8"/><text class="mono" x="' + (x + 18) + '" y="' + (v + 26) + '" style="font-size:21px">' + s + '</text></g>', KP(o)); };

  // the badge of a role, 80 high, in the colour of its account
  d.badge = function (x, y, w, name, sub, who, o, f) { f = f || {}; var c = d.H[who][0]; if (Math.max(k.tw2(name, 24, 700), k.tw2(sub, 20, 500)) + 82 > w) throw new Error('badge too narrow: ' + name + ', it needs ' + Math.ceil(Math.max(k.tw2(name, 24, 700), k.tw2(sub, 20, 500)) + 82)); return part((f.id ? '<g id="' + f.id + '">' : '<g>') + I.hl(x, y, w, 80, 14) + '<g class="own">' + I.R(x, y, w, 80, 14, '#fff', c, 2.6) + '</g>' + k.known(f.icon || 'role', x + 40, y + 40, 48, { c: c }) + text(x + 74, y + 35, name, { s: 'font-size:24px;font-weight:700' }) + text(x + 74, y + 63, sub, { c: 'k', s: 'font-size:20px' }) + '</g>', KP(o)); };
  // a card with a frame in a colour and words in its middle. kind: 0, ok, bad, look, grey
  d.CK = { 0: ['#fff', '#A9B9D6'], ok: ['#EDF6F0', OK], bad: ['#FBE9E3', BAD], look: ['#EEF3FC', '#4F8AEA'], grey: ['#F1F3F7', '#A9B4C8'] };
  d.box = function (x, y, w, h, o, inner, kind, id) { var c = d.CK[kind || 0]; return part((id ? '<g id="' + id + '">' : '<g>') + I.hl(x, y, w, h, 14) + '<g class="own">' + I.R(x, y, w, h, 14, c[0], c[1], 2.2) + '</g>' + (inner || '') + '</g>', KP(o)); };
  d.say = function (x, y, w, s, o, kind, f) { f = f || {}; var L = Array.isArray(s) ? s : [s], z = f.z || 24, g = z * 1.36, h = f.h || L.length * g + 26, y0 = y + h / 2 + z * .35 - (L.length - 1) * g / 2; L.forEach(function (q) { if (k.tw2(q, z, 650) + 24 > w) throw new Error('box too narrow: ' + q + ', it needs ' + Math.ceil(k.tw2(q, z, 650) + 24)); }); return d.box(x, y, w, h, o, L.map(function (q, i) { return text(x + w / 2, y0 + i * g, q, { a: 'middle', s: 'font-size:' + z + 'px;font-weight:' + (i && f.thin ? 500 : 650) }); }).join(''), kind, f.id); };
  // a card with the sign of a thing, a name and a line, 92 high
  d.card = function (x, y, w, icon, a, b, o, kind, f) { f = f || {}; var h = f.h || 92, need = Math.max(k.tw2(a, 24, 650), b ? k.tw2(b, 21, 500) : 0) + 104; if (need > w) throw new Error('card too narrow: ' + a + ', it needs ' + Math.ceil(need)); return d.box(x, y, w, h, o, (icon === 'github' ? k.logo('github', x + 46, y + h / 2, 52) : k.known(icon, x + 46, y + h / 2, 54, f.c ? { c: f.c } : 0)) + text(x + 86, y + h / 2 + (b ? -6 : 9), a, { s: 'font-size:24px;font-weight:650' }) + (b ? text(x + 86, y + h / 2 + 26, b, { c: 'k', s: 'font-size:21px' }) : ''), kind, f.id); };
  // the bill of an account, 96 x 118
  d.bill = function (x, y, who, o, f) { f = f || {}; var c = d.H[who][0]; return part((f.id ? '<g id="' + f.id + '">' : '<g>') + I.hl(x, y, 96, 112, 8) + '<g class="own">' + I.R(x, y, 96, 112, 8, '#fff', c, 2) + '<path d="M' + x + ',' + (y + 32) + ' V' + (y + 8) + ' a8,8 0 0 1 8,-8 H' + (x + 88) + ' a8,8 0 0 1 8,8 V' + (y + 32) + ' Z" fill="' + c + '"/>' + [48, 62].map(function (q) { return '<path d="M' + (x + 14) + ',' + (y + q) + ' h38 M' + (x + 66) + ',' + (y + q) + ' h16" stroke="#B4BFD2" stroke-width="4.500" stroke-linecap="round"/>'; }).join('') + '<path d="M' + (x + 12) + ',' + (y + 76) + ' h72" stroke="#6E7F9E" stroke-width="2"/></g><text class="onb" x="' + (x + 48) + '" y="' + (y + 24) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">Bill</text>' + text(x + 48, y + 101, f.sum || '$', { a: 'middle', s: 'font-size:22px;font-weight:700' }) + '</g>', KP(o)); };
  d.note = function (x, y, s, o, a) { return part(text(x, y, s, { a: a, c: 'k', s: 'font-size:20px' }), KP(N(o))); };
  // the words yes and no of a request
  d.yn = function (x, y, w, h, yes, o, big) { var z = big ? 34 : 27, s = yes ? 'yes' : 'no'; return part(I.hl(x, y, w, h, 12) + '<g class="own">' + I.R(x, y, w, h, 12, yes ? '#DDF0E4' : '#E6EAF1', yes ? OK : '#7C89A2', big ? 3 : 2) + '</g><text x="' + (x + w / 2) + '" y="' + (y + h / 2 + z * .35) + '" text-anchor="middle" style="font-size:' + z + 'px;font-weight:700;fill:' + (yes ? '#1F5B3E' : '#3E4A63') + '">' + s + '</text>', KP(o)); };
  // four fields: two accounts (columns) and two regions (rows). It gives { s, f(col, row): [x, y, w, h] }. Row 0 = Ireland, row 1 = Frankfurt; column 0 = production, 1 = test
  d.four = function (x, y, w, h, O, f) {
    f = f || {}; var g = 26, cw = (w - g) / 2, rh = (h - 50 - 12) / 2, s = '', F = function (c, r) { return [x + c * (cw + g), y + 50 + r * (rh + 12), cw, rh]; };
    ['production', 'test'].forEach(function (n, c) { var q = F(c, 0); s += part('<g class="own">' + I.R(q[0], y, cw, 40, 9, d.H[n][0]) + '</g><text class="onb" x="' + (q[0] + cw / 2) + '" y="' + (y + 28) + '" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">' + n + '</text>', KP(N(O[c]))); [0, 1].forEach(function (r) { var p = F(c, r); s += part(I.hl(p[0], p[1], p[2], p[3], 10) + '<g class="own">' + I.R(p[0], p[1], p[2], p[3], 10, d.H[n][1], d.H[n][0], 2) + '</g>' + text(p[0] + 12, p[1] + 27, ['Ireland', 'Frankfurt'][r], { s: 'font-size:20px;font-weight:600' }), KP(Object.assign({ now: [] }, O[c], f.now ? { now: f.now[c + '' + r] || [] } : {}))); }); });
    s += part('<g class="own">' + I.R(x + cw + g / 2 - 6, y, 12, h, 4, '#46536E') + '</g>', KP(Object.assign({ now: [] }, O[1], O[2])));
    return { s: s, f: F };
  };
  // the lines of the policy files of the lab, by their number
  var cond = [[8, '      ' + J.k('Condition') + ': {'], [9, '        ' + J.k('ArnNotLike') + ': {' + J.k('aws:PrincipalArn') + ': ' + J.v('arn:aws:iam::*:role/pipeline') + '}'], [10, '      }']], T2 = ['dynamodb:UpdateTable', 'dynamodb:DeleteTable'];
  d.GUARD = [[5, J.pair(6, 'Effect', 'Deny', ',')], [6, J.pair(6, 'Action', T2, ',')], [7, J.pair(6, 'Resource', '*')]];
  d.COND = [[5, J.pair(6, 'Effect', 'Deny', ',')], [6, J.pair(6, 'Action', T2, ',')], [7, J.pair(6, 'Resource', '*', ',')]].concat(cond);
  d.LIVE = [[12, '    {'], [13, J.pair(6, 'Effect', 'Deny', ',')], [14, J.pair(6, 'Action', 'iam:*', ',')], [15, J.pair(6, 'Resource', 'arn:aws:iam::*:role/pipeline')], [16, '    }']];
  k.known.add('lock', 'Lock', '#5B6B85', '<rect x="-6" y="-1.500" width="12" height="9" rx="2" fill="#fff"/><path d="M-3.600,-2 v-2 a3.600,3.600 0 0 1 7.200,0 v2" fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round"/><circle cy="3" r="1.400" fill="@"/>');
  k.known.add('mail', 'Mail', '#5C7FB8', '<rect x="-7.500" y="-5.500" width="15" height="11" rx="2" fill="none" stroke="#fff" stroke-width="1.800"/><path d="M-7,-4.500 L0,1.200 L7,-4.500" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/>');
  k.known.add('globe', 'Region', '#4A7F9E', '<circle r="7.300" fill="none" stroke="#fff" stroke-width="1.700"/><path d="M-7.300,0 H7.300 M0,-7.300 c-4.600,4.400 -4.600,10.200 0,14.600 c4.600,-4.400 4.600,-10.200 0,-14.600" fill="none" stroke="#fff" stroke-width="1.500"/>');
  k.known.add('teashop', 'Teashop', '#5F7F4B', '<path d="M-6.500,-2 H4 V2.500 a4.500,4.500 0 0 1 -4.500,4.500 h-1.500 a4.500,4.500 0 0 1 -4.500,-4.500 Z" fill="#fff"/><path d="M4,-.500 h1.300 a2,2 0 0 1 0,4 H4" fill="none" stroke="#fff" stroke-width="1.600"/><path d="M-3.400,-4 q-1.200,-1.300 0,-2.600 M.6,-4 q-1.200,-1.300 0,-2.600" fill="none" stroke="#fff" stroke-width="1.300" stroke-linecap="round"/>');
})();
// the prompt of zsh that waits, so that a terminal never stands empty: k.idle(x, y, w, o), (x, y) as in t.cmd
KIT.idle = function (x, y, w, o) { return KIT.work.cmd(x, y, w, '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + KIT.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>', Object.assign({ now: [] }, o)); };
