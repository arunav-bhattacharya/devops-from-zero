/* What only this film has: the bucket as a store with a blind in front of it (H.store, H.shut, H.blind), its four switches, the invoices, the pass of GitHub (H.pass), the page of the cloud (H.console),
   the office house at night (steps 3 and 4) and the shop window of the opening (k.win35).
   H = k.h35. H.T has all texts of AWS and GitHub that a real run must still confirm: change a word here, one time. */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, P = PRO, K = P.K, L = k.when, I = k.ident, H = k.h35 = {}, OK = '#3F8F5F', BAD = '#B4553F';
  H.OK = OK; H.BADC = BAD; H.GOOD = '#2B6B49'; H.BAD = '#8E3A26'; H.BLUE = '#1D4FA3';
  // ---- the texts of AWS and GitHub (notes: "To run")
  H.T = {
    old: 'teashop-invoices-old', bucket: 'teashop-invoices-123456789012', state: 'teashop-state-123456789012', account: '123456789012',
    block: 'Block all public access', on: 'On', off: 'Off',
    arn: I.arn('arn:aws:iam::123456789012:user/peter'),
    addr: ['https://teashop-invoices-123456789012.s3.', 'eu-central-1.amazonaws.com/2207.txt'], forbidden: ['403', 'Forbidden'], denied: 'AccessDenied',
    iss: 'token.actions.githubusercontent.com', aud: 'sts.amazonaws.com', repo: 'repo:teashop@1234567/invoices@7654321', alien: 'repo:stranger@5550001/tools@5550002', env: ':environment:production',
    hour: 'one hour', wait: 'Waiting for review: production', approve: 'Approve and deploy', secrets: 'Repository secrets', nosecret: 'No secrets', mail: 'terraform: night failed',
    destroy: ['aws_s3_bucket_public_access_block.invoices: Destruction complete after 0s', 'Error: deleting S3 Bucket (teashop-invoices-123456789012): ...', 'BucketNotEmpty: The bucket you tried to delete is not empty']
  };
  // the four switches in the order of the file
  H.SW = ['block_public_acls', 'ignore_public_acls', 'block_public_policy', 'restrict_public_buckets'];

  k.known.add('teashop', 'Teashop', '#5E8A5A', '<g transform="scale(.62) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17 9h1.500a3 3 0 0 1 0 6H17"/><path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M8 2.500c-1 1.200 1 1.800 0 3M12.500 2.500c-1 1.200 1 1.800 0 3"/></g>');
  k.known.add('lock35', 'Lock', '#1F5FA8', '<g fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><rect x="-5.500" y="-1" width="11" height="7.500" rx="1.600" fill="#fff"/><path d="M-3.600,-1 V-3.400 a3.600,3.600 0 0 1 7.200,0 V-1"/></g>');
  k.known.add('unlock35', 'Open lock', '#5F6F8C', '<g fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><rect x="-5.500" y="-1" width="11" height="7.500" rx="1.600"/><path d="M-3.600,-1 V-4.400 a3.600,3.600 0 0 1 6.900,-1.300"/></g>');
  k.known.add('s3', 'Amazon S3', '#4F8A3C', '<path d="M-6.200,-5 L-4.300,6 q4.300,2.200 8.600,0 L6.200,-5" fill="#fff" stroke="#fff" stroke-width="1.200" stroke-linejoin="round"/><ellipse cx="0" cy="-5" rx="6.200" ry="1.900" fill="@" stroke="#fff" stroke-width="1.500"/>');
  k.known.add('night', 'Night', '#33456B', '<path d="M2.400,-6.800 a7,7 0 1 0 4.600,9.800 a5.800,5.800 0 0 1 -4.600,-9.800 Z" fill="#fff"/>');
  k.known.add('guard35', 'Guard', '#46536E', '<circle cy="-1.600" r="3.300" fill="#fff"/><path d="M-6.500,7.500 a6.500,5.800 0 0 1 13,0 Z" fill="#fff"/><path d="M-4.800,-3.600 h9.600 M-3.200,-4 q0,-3.500 3.200,-3.500 q3.200,0 3.200,3.500 Z" fill="#fff" stroke="#fff" stroke-width="1.400" stroke-linecap="round" stroke-linejoin="round"/><path d="M-4.600,-3.100 h9.200" stroke="@" stroke-width=".9"/>');
  k.known.add('link35', 'Link', '#2F6FB4', '<g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M-1,2.800 L-3,4.800 a2.900,2.900 0 0 1 -4.100,-4.100 L-3.800,-2.600 a2.900,2.900 0 0 1 4.100,0"/><path d="M1,-2.800 L3,-4.800 a2.900,2.900 0 0 1 4.100,4.100 L3.800,2.600 a2.900,2.900 0 0 1 -4.100,0"/></g>');

  // ---- small helpers, as in d33
  var o = H.o = function (on, w, now, off) { return { on: on, wait: w, now: now || [], off: off }; };
  H.each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  H.E = 'cubic-bezier(.45,0,.2,1)';
  // a group stands d lower until sentence b, when the next things come below it
  H.down = function (id, b, d, n, mv) { if (n === b && mv) k.fly(id, mv, [[0, [0, d], 1, H.E], [480, [0, 0], 1]]); else k.fly(id, false, [[0, [0, n < b ? d : 0], 1]]); };
  // a thing with an id comes (come = 1) or goes in sentence b at a word, by the way d
  H.move = function (id, n, mv, b, at, d, ms, come) { var a = [come ? d : [0, 0], come ? 0 : 1], z = [come ? [0, 0] : d, come ? 1 : 0]; if (n < b) k.fly(id, false, [[0, a[0], a[1]]]); else if (n > b || !mv) k.fly(id, false, [[0, z[0], z[1]]]); else k.fly(id, mv, [[0, a[0], a[1]], [at, a[0], a[1]], [at + 80, a[0], 1, H.E], [at + (ms || 700), z[0], 1], [at + (ms || 700) + 120, z[0], z[1]]]); };
  H.mono = function (x, y, s, z, f) { f = f || {}; return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '"' + (f.a ? ' text-anchor="' + f.a + '"' : '') + ' style="font-size:' + (z || 20) + 'px;font-weight:' + (f.b || 600) + ';fill:' + (f.c || '#1F2A44') + '">' + s + '</text>'; };
  H.mid = function (x, y, s, z, w, c) { return text(x, y, s, { a: 'middle', s: 'font-size:' + (z || 24) + 'px;font-weight:' + (w || 650) + (c ? ';fill:' + c : '') }); };
  H.big = function (x, y, s, z, w, c) { return text(x, y, s, { s: 'font-size:' + (z || 28) + 'px;font-weight:' + (w || 700) + (c ? ';fill:' + c : '') }); };
  // a white box with something in it. c: 'ok' green, 'bad' red, 'soft' a calm blue
  H.box = function (x, y, w, h, s, op, c) { var q = { ok: ['#F2FAF4', '#7FB59B'], bad: ['#FBEEEA', '#CF8F7C'], soft: ['#EDF1F8', '#8DA3C4'] }[c], r = 14; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="20"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '"/>' + (q ? '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="1.800"/>' : '') + s, KP(op)); };
  H.ghost = function (x, y, w, h, s, op, bad) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" fill-opacity=".6" stroke="' + (bad ? BAD : '#8EA3C6') + '" stroke-width="2.400" stroke-dasharray="9 8"/>' + (s ? text(x + w / 2, y + h / 2 + 9, s, { a: 'middle', c: bad ? 'badt' : 'k', s: 'font-size:25px;font-weight:600' }) : ''), KP(op)); };
  // a card: its tile at the left, two lines. z: the size of the first line; f.m = 1: the second line is code
  H.card = function (x, y, w, h, icon, a, b, op, f) {
    f = f || {}; var z = f.z || 27, T = f.t || Math.min(72, h - 26), X = x + T + 34, two = !!b; if (k.tw2(a, z, 700) + T + 46 > w) throw new Error('card too narrow: ' + a);
    return H.box(x, y, w, h, (f.face ? H.face(x + 18 + T / 2, y + h / 2 + 43 * T / 88, T / 88, f.face) : k.known(icon, x + 18 + T / 2, y + h / 2, T, f.ic ? { c: f.ic } : f.st ? { state: f.st } : 0)) + H.big(X, y + h / 2 + (two ? -5 : z * .36), a, z, 700, f.c) + (two ? f.m ? H.mono(X, y + h / 2 + 27, b, f.bz || 20, { b: 500 }) : text(X, y + h / 2 + 28, b, { c: f.bc ? '' : 'k', s: 'font-size:' + (f.bz || 23) + 'px' + (f.bc ? ';font-weight:650;fill:' + f.bc : '') }) : ''), op, f.box);
  };
  H.face = function (x, y, z, who, n) { return '<g class="obj">' + k.ink.portrait(x, y, z, who, n || 1, {}) + '</g>'; };
  H.badge = function (x, y, z, who, name, op) { return part(k.halo(x, y - 43 * z, 48 * z, 48 * z) + H.face(x, y, z, who) + (name ? H.mid(x, y + 30, name, 25, 700) : ''), KP(op)); };
  H.GR = function (s) { return '<tspan fill="#6FD38F">' + s + '</tspan>'; }; H.RD = function (s) { return '<tspan fill="#F4A79A">' + s + '</tspan>'; }; H.BO = function (s) { return '<tspan font-weight="700">' + s + '</tspan>'; };
  H.YES = '  Enter a value: <tspan font-weight="700" fill="#6FD38F">yes</tspan>';

  // the terminal: H.term(x, y, w, h, op), then its lines: H.out(i, text, op, bad)
  k.idle = function () { return '<tspan fill="#3FD36B" font-weight="700">➜</tspan>  <tspan fill="#3CCFE0">' + k.dir + '</tspan> <tspan fill="#E9EBEE">█</tspan>'; };
  var PEND = null; H.idle = function (op, c, s) { if (PEND && /^\$ /.test(s) && typeof op.wait === 'string' && op.on >= PEND.on && !(op.on === PEND.on && op.wait === PEND.wait)) { var p = PEND; PEND = null; return c(k.idle(), Object.assign({}, p, { now: [], off: op.on + op.wait })); } PEND = null; return ''; };      // the prompt waits until the first command
  var TM = [96, 92, 800, 30]; H.term = function (x, y, w, h, op, gap, title) { TM = [x, y, w, gap || 30]; PEND = op; return t.term(x, y, w, h, title || 'Terminal', op); };
  H.at = function (x, y, w, gap) { TM = [x, y, w, gap || 30]; };
  H.out = function (i, s, op, bad) { return (i === 0 ? H.idle(op, function (q, u) { return t.cmd(TM[0] + 10, TM[1] + 64, TM[2] - 20, q, u); }, s) : '') + t.cmd(TM[0] + 10, TM[1] + 64 + i * TM[3], TM[2] - 20, s, op, bad); };
  H.type = function (id, i, s, op, at, ms) { PEND = null; return t.typ(id, TM[0] + 10, TM[1] + 64 + i * TM[3], TM[2] - 20, s, op, at, ms || 44); };
  // the lines of an editor: H.code(x, y, w, [[html, op, kind], ...], first number, gap)
  H.code = function (x, y, w, rows, first, gap) { return rows.map(function (r, i) { return t.src(x + 8, y + 72 + i * (gap || 36), w - 16, (first || 1) + i, r[0], r[1], r[2]); }).join(''); };

  // ---- an invoice: a small paper, w x h
  H.inv = function (x, y, n, op, f) {
    f = f || {}; var w = f.w || 96, h = f.h || 116, q = { bad: ['#FBEEEA', BAD, H.BAD], old: ['#EEF1F6', '#AEB8CB', '#5A6884'] }[f.c] || ['#FFFFFF', '#7F96BC', '#1F2A44'], u = 18, i, s = '';
    for (i = 0; i < Math.floor((h - 66) / 14); i++) s += '<path d="M' + (x + 14) + ',' + (y + 66 + i * 14) + ' h' + (w - 28 - (i % 2) * 18) + '" stroke="' + q[1] + '" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>';
    return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="12"/><g class="own"><path d="M' + x + ',' + (y + 6) + ' a6,6 0 0 1 6,-6 H' + (x + w - u) + ' l' + u + ',' + u + ' V' + (y + h - 6) + ' a6,6 0 0 1 -6,6 H' + (x + 6) + ' a6,6 0 0 1 -6,-6 Z" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="2" stroke-linejoin="round"/><path d="M' + (x + w - u) + ',' + y + ' v' + (u - 5) + ' a5,5 0 0 0 5,5 h' + (u - 5) + '" fill="none" stroke="' + q[1] + '" stroke-width="1.800"/>' + s + '</g><text x="' + (x + w / 2 - 2) + '" y="' + (y + 48) + '" text-anchor="middle" style="font-size:' + (f.z || 27) + 'px;font-weight:700;fill:' + q[2] + '">' + n + '</text></g>', KP(op));
  };

  // ---- the bucket as a store: its sign and its name above, inside the files, in front a blind. c: 'ok' | 'bad' | ''. The inside: H.in(x, y, w, h)
  H.HD = 48; H.in = function (x, y, w, h) { return [x + 10, y + H.HD, w - 20, h - H.HD - 10]; };
  H.store = function (x, y, w, h, name, op, f) {
    f = f || {}; var q = H.in(x, y, w, h), c = { ok: '#3F8F5F', bad: BAD }[f.c] || '#5B7FB4', z = f.z || 20, m = Math.min(w - 62, 9999); if (!f.sans && name.length * z * .6 > m) throw new Error('store too narrow: ' + name + ' ' + (name.length * z * .6 + 62));
    return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="22"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="15" fill="#fff" stroke="' + c + '" stroke-width="2.600" filter="url(#lift)"/>' + k.known('s3', x + 28, y + 25, 34) + (f.sans ? H.big(x + 54, y + 33, name, z, 700) : H.mono(x + 54, y + 32, name, z, { b: 700 })) + '<g class="own"><rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="8" fill="' + (f.c === 'bad' ? '#F8E3DB' : '#E3EBF8') + '"/><path d="M' + (q[0] + 8) + ',' + (q[1] + q[3] - 8) + ' H' + (q[0] + q[2] - 8) + '" stroke="#A9B9D6" stroke-width="5" stroke-linecap="round"/></g>' + (f.inner || '') + '</g>', KP(op));
  };
  // the blind in front of the inside. f.id: it moves with H.blind; f.word: a word on its plate ('' = only the lock)
  var BL = {};
  H.shut = function (x, y, w, h, op, f) {
    f = f || {}; var q = H.in(x, y, w, h), id = f.id || 'sh' + (H.n = (H.n || 0) + 1), i, n = Math.floor(q[3] / 18), g = q[3] / n, s = '', cx = q[0] + q[2] / 2, cy = q[1] + q[3] / 2, W = f.word === '' ? 0 : k.tw2(f.word || 'private', 25, 700), T = Math.min(52, q[3] - 24); BL[id] = q[3];
    for (i = 0; i < n; i++) s += '<rect x="' + q[0] + '" y="' + (q[1] + i * g) + '" width="' + q[2] + '" height="' + (g + .5) + '" fill="' + (i % 2 ? '#93A9CC' : '#A6B9D8') + '"/>';
    s = '<g class="own">' + s + '<rect x="' + q[0] + '" y="' + (q[1] + q[3] - 10) + '" width="' + q[2] + '" height="10" fill="#50658C"/>' + (W ? '<rect x="' + (cx - (W + T + 30) / 2) + '" y="' + (cy - T / 2 - 7) + '" width="' + (W + T + 30) + '" height="' + (T + 14) + '" rx="14" fill="#fff"/>' : '') + '</g>' + k.known('lock35', W ? cx - (W + T + 30) / 2 + 8 + T / 2 : cx, cy, T, { state: 'new' }) + (W ? '<text x="' + (cx + (W + T + 30) / 2 - 14) + '" y="' + (cy + 9) + '" text-anchor="end" style="font-size:25px;font-weight:700;fill:#1F5B3E">' + (f.word || 'private') + '</text>' : '');
    return part('<clipPath id="' + id + 'c"><rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="8"/></clipPath><g clip-path="url(#' + id + 'c)"><g id="' + id + '">' + s + '</g></g>', KP(op));
  };
  // in EACH go: H.blind(id, n, mv, open at the start, [[sentence, '@word', 1 = opens, 0 = closes], ...])
  H.blind = function (id, n, mv, start, list) {
    var up = [0, -(BL[id] - 14)], st = start, me = null; (list || []).forEach(function (q) { if (q[0] < n) st = q[2]; else if (q[0] === n) me = (me || []).concat([q]); });
    var A = st ? up : [0, 0]; if (!me) return k.fly(id, false, [[0, A, 1]]); var K = [[0, A, 1]]; me.forEach(function (q) { var a = Math.max(L(n, q[1], 0), K[K.length - 1][0] + 20), z = q[2] ? up : [0, 0]; K.push([a, A, 1, H.E], [a + 760, z, 1]); A = z; }); k.fly(id, mv, mv ? K : [[0, A, 1]]);
  };

  // ---- a switch: 60 x 34 at z = 1, (x, y) = its middle
  H.tog = function (x, y, on, z) { z = z || 1; return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><rect x="-30" y="-17" width="60" height="34" rx="17" fill="' + (on ? OK : BAD) + '"/><circle cx="' + (on ? 13 : -13) + '" r="13" fill="#fff"/></g>'; };
  // one of the four switches with its name, 44 high; y = its middle. ops = [[on, options], ...]: the switch changes when the next one comes
  H.sw = function (x, y, w, i, nameOp, ops, f) { f = f || {}; return part('<rect class="hl" x="' + x + '" y="' + (y - 23) + '" width="' + w + '" height="46" rx="10"/>' + (f.name === 0 ? '' : H.mono(x + 86, y + 7, H.SW[i], f.z || 21)), KP(nameOp)) + ops.map(function (q) { return part(H.tog(x + 42, y, q[0]), KP(Object.assign({ now: [] }, q[1]))); }).join(''); };

  // ---- the page of the cloud: "Block all public access" for a bucket, h 210 or more. ops as in H.sw
  H.console = function (x, y, w, h, name, op, ops) {
    var cy = y + 138; return t.win(x, y, w, h, 'Amazon S3', 's3', op) + part(H.mono(x + 28, y + 86, name, 21, { b: 500 }), KP(Object.assign({}, op, { now: [] }))) + part('<rect class="own" x="' + (x + 20) + '" y="' + (cy - 34) + '" width="' + (w - 40) + '" height="74" rx="12" fill="#F6F8FC" stroke="#C6D1E4" stroke-width="1.600"/>' + H.big(x + 42, cy + 12, H.T.block, 27, 650), KP(Object.assign({}, op, { now: [] }))) + ops.map(function (q) { return part(H.tog(x + w - 78, cy + 3, q[0], 1.2) + text(x + w - 126, cy + 12, q[0] ? H.T.on : H.T.off, { a: 'end', s: 'font-size:27px;font-weight:700;fill:' + (q[0] ? H.GOOD : H.BAD) }), KP(q[1])); }).join('');
  };

  // ---- the pass of GitHub, w (500 or more) x 292: who writes it, for whom, the repository, the place, its end, the seal. f.alien: the pass of a stranger; f.now = { repo, env, end, seal }: when a line lights up
  H.seal = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')"><circle r="27" fill="#2F6FB4"/><circle r="22" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 3.900"/></g>' + k.logo('github', x, y, 25 * (z || 1)); };
  H.pass = function (x, y, w, op, f) {
    f = f || {}; var N = f.now || {}, c = f.alien ? '#7A879E' : '#2F6FB4', q = function (a) { return Object.assign({}, op, { now: a || [] }); }, row = function (yy, h, a, s, now, ds) { return part('<rect class="hl" x="' + (x + 10) + '" y="' + yy + '" width="' + (w - 20) + '" height="' + h + '" rx="9"/>' + text(x + 24, yy + 27, a, { c: 'k', s: 'font-size:21px' }) + s, KP(Object.assign(q(now), ds || {}))); };
    return '<g' + (f.id ? ' id="' + f.id + '"' : '') + '>' + part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="306" rx="22"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="292" rx="16" fill="#fff" stroke="' + c + '" stroke-width="2.600" filter="url(#lift)"/><g class="own"><path d="M' + x + ',' + (y + 62) + ' V' + (y + 16) + ' a16,16 0 0 1 16,-16 H' + (x + w - 16) + ' a16,16 0 0 1 16,16 V' + (y + 62) + ' Z" fill="' + (f.alien ? '#E8ECF3' : '#DFEAF9') + '"/></g>' + H.big(x + 24, y + 41, f.title || 'The pass of the job', 27, 700), KP(op))
      + part('<circle class="hl" cx="' + (x + w - 44) + '" cy="' + (y + 40) + '" r="37"/>' + H.seal(x + w - 44, y + 40), KP(q(N.seal))) + row(y + 72, 38, 'from', H.mono(x + 78, y + 98, H.T.iss, 20, { b: 500 }), N.from) + row(y + 108, 38, 'for', H.mono(x + 78, y + 134, H.T.aud, 20, { b: 500 }), N.aud)
      + row(y + 148, 38, 'sub', H.mono(x + 78, y + 175, f.alien ? H.T.alien : H.T.repo, 20, { b: 700, c: H.BLUE }), N.repo) + part('<rect class="hl" x="' + (x + 66) + '" y="' + (y + 190) + '" width="' + (w - 76) + '" height="38" rx="9"/>' + H.mono(x + 78, y + 216, H.T.env, 20, { b: 700, c: H.BLUE }), KP(q(N.env))) + row(y + 238, 44, 'ends', H.big(x + 78, y + 266, 'soon', 24, 700) + I.clock(x + 160, y + 258, 15), N.end) + '</g>';
  };
  // a small pass: the seal and one line, h 78
  H.pass2 = function (x, y, w, a, b, op, f) { f = f || {}; return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + ((f.h || 78) + 12) + '" rx="20"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + (f.h || 78) + '" rx="14" fill="#fff" stroke="#2F6FB4" stroke-width="2.400"/>' + H.seal(x + 40, y + (f.h || 78) / 2, .88) + H.big(x + 78, y + (f.h || 78) / 2 - 5, a, 25, 700) + (f.m ? H.mono(x + 78, y + (f.h || 78) / 2 + 25, b, 20, { b: 600, c: H.BLUE }) : text(x + 78, y + (f.h || 78) / 2 + 26, b, { c: 'k', s: 'font-size:22px' })) + '</g>', KP(op)); };
  // a role, small: its sign and its name, h 78. f.hour: the clock with its end
  H.role = function (x, y, w, name, sub, op, f) { f = f || {}; var h = f.h || 78; return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="20"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#F1F5EC" stroke="#6D7F52" stroke-width="2.400"/>' + k.known('role', x + 42, y + h / 2, 50) + H.mono(x + 78, y + h / 2 + (sub ? -4 : 8), name, 23, { b: 700 }) + (sub ? text(x + 78, y + h / 2 + 26, sub, { c: 'k', s: 'font-size:22px' }) : '') + (f.hour ? I.clock(x + w - 32, y + h / 2, 17) : '') + '</g>', KP(op)); };
  // the notebook of Terraform: a page with rings
  H.nb = function (x, y, w, h, title, op, f) {
    f = f || {}; var i, s = '', n = Math.floor((w - 40) / 28), z = f.z || 20; for (i = 0; i < n; i++) s += '<path d="M' + (x + 20 + i * (w - 40) / (n - 1)) + ',' + (y - 6) + ' v13" stroke="#7D8CA8" stroke-width="4" stroke-linecap="round"/>';
    return part('<g' + (f.id ? ' id="' + f.id + '"' : '') + '><rect class="hl" x="' + (x - 6) + '" y="' + (y - 10) + '" width="' + (w + 12) + '" height="' + (h + 16) + '" rx="15"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="#FFFDF6" stroke="#B9A77C" stroke-width="1.800" filter="url(#lift)"/><g class="own">' + s + '</g>' + H.mono(x + w / 2, y + (f.sub ? h / 2 - 2 : h / 2 + 9), title, z, { a: 'middle', b: 700 }) + (f.sub ? text(x + w / 2, y + h / 2 + 28, f.sub, { a: 'middle', c: 'k', s: 'font-size:22px' }) : '') + '</g>', KP(op));
  };
  // a line between two things
  H.line = function (d, op, c, dash) { return part('<path class="own" d="' + d + '" fill="none" stroke="' + (c || '#3F8F5F') + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="2 11"' : '') + '/>', KP(op)); };
  // an email: from, subject, words
  H.mail = function (x, y, w, h, from, sub, op, c) { return H.box(x, y, w, h, '<g class="own"><rect x="' + (x + 22) + '" y="' + (y + h / 2 - 27) + '" width="76" height="54" rx="8" fill="' + (c === 'bad' ? '#F6D5CB' : '#DCE6F6') + '" stroke="' + (c === 'bad' ? BAD : '#5B7FB4') + '" stroke-width="2.400"/><path d="M' + (x + 26) + ',' + (y + h / 2 - 22) + ' l34,28 l34,-28" fill="none" stroke="' + (c === 'bad' ? BAD : '#5B7FB4') + '" stroke-width="2.400" stroke-linejoin="round"/></g>' + text(x + 118, y + h / 2 - 12, from, { c: 'k', s: 'font-size:22px' }) + H.big(x + 118, y + h / 2 + 22, sub, 27, 700, c === 'bad' ? H.BAD : ''), op); };
})();
/* The office house at night, steps 3 and 4: a corridor with four doors, a guard, the desk of the clerk with a cabinet of keys. And the shop window of the opening and of the last step */
(function () {
  var k = KIT, H = k.h35, P = PRO, K = P.K, part = k.part, text = k.text, KP = k.work.KP;
  var WALL = { t: '#C9D3E6', m: '#7F93B8', d: '#61759B', g: '#B9C7DF' }, r = function (x, y, w, h, f, s, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 1.5) + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="1"' : '') + '/>'; };
  H.DU = [-108, -46, 16, 78]; var DW = 38, DH = 84, HH = 114;
  // the corridor: a long floor and one back wall with four door frames
  K.D35Hall = function (x, y) {
    var s = P.shadow(x, y, -146, 136, -34, 40) + P.box(x, y, -146, 136, -34, 42, -12, 0, { t: '#E9E5DE', l: '#CFC8BC', r: '#B3AA9B' }, { R: 8 }) + P.box(x, y, -140, 132, 32, 38, 0, HH, { t: '#D5DEEC', l: '#B4C2DB', r: '#8FA2C4' }, { R: 1.5 });
    var g = r(-139, HH - 7, 270, 6, '#EEF2F8') + H.DU.map(function (u, i) { return r(u - 3, HH - DH - 4, DW + 6, DH + 4, '#F6F8FB', '#7388A9') + '<circle cx="' + (u + DW / 2) + '" cy="' + (HH - DH - 14) + '" r="8" fill="#fff" stroke="#7388A9"/><text x="' + (u + DW / 2) + '" y="' + (HH - DH - 9.500) + '" text-anchor="middle" style="font-size:12px;font-weight:700;fill:#1F2A44">' + (i + 1) + '</text>'; }).join('') + r(-139, 8, 270, 5, '#8FA2C4');
    return s + '<g transform="' + P.onU(x, y, 32, HH) + '">' + g + '</g>';
  };
  // door i: closed (dark blue) or open (warm light, the leaf stands into the corridor)
  K.D35Door = function (x, y, f) {
    var u = H.DU[f.i], a = '<g transform="' + P.onU(x, y, 32, HH) + '">', p;
    if (!f.open) return a + r(u, HH - DH, DW, DH, '#5D7BAA', '#3A4F7E') + r(u + 6, HH - DH + 8, DW - 12, 20, 'none', '#A9BEDC') + r(u + 6, HH - DH + 35, DW - 12, 24, 'none', '#A9BEDC') + '<circle cx="' + (u + DW - 6) + '" cy="' + (HH - DH + 34) + '" r="2.200" fill="#F0E2C0"/></g>';
    p = function (v, z) { var q = P.Q(x, y, u, v, z); return q[0].toFixed(1) + ',' + q[1].toFixed(1); };
    return a + r(u, HH - DH, DW, DH, '#FBE9BE', '#8E6B2E') + r(u + 9, HH - 26, 20, 3, '#D9B978') + r(u + 11, HH - 23, 2, 23, '#D9B978') + r(u + 25, HH - 23, 2, 23, '#D9B978') + '</g><path d="M' + p(32, 0) + ' L' + p(2, 0) + ' L' + p(2, DH) + ' L' + p(32, DH) + ' Z" fill="#5D7BAA" stroke="#3A4F7E" stroke-width="1.200" stroke-linejoin="round"/>';
  };
  // the entrance of the same house: a wall with the cabinet of keys and a window, the desk of the clerk. f.day: the window is light
  K.D35Lobby = function (x, y) {
    var c = P.Q(x, y, -34, 40, 44); return P.shadow(x, y, -104, 104, -50, 52) + P.box(x, y, -104, 104, -50, 52, -12, 0, { t: '#E9E5DE', l: '#CFC8BC', r: '#B3AA9B' }, { R: 8 }) + P.box(x, y, -100, 100, 42, 48, 0, HH, { t: '#D5DEEC', l: '#B4C2DB', r: '#8FA2C4' }, { R: 1.5 }) + K.KeyCabinet(c[0], c[1], { red: 0 });
  };
  K.D35Window = function (x, y, f) { return '<g transform="' + P.onU(x, y, 42, HH) + '">' + r(44, 16, 46, 48, f.day ? '#FBF1CF' : '#24345A', '#F6F8FB', 2) + (f.day ? '<circle cx="67" cy="46" r="10" fill="#F2C75A"/><path d="M45,54 h44 v9 h-44 z" fill="#BFD0EE"/>' : '<circle cx="74" cy="31" r="7" fill="#F3EFD9"/><circle cx="71" cy="29" r="6" fill="#24345A"/><circle cx="54" cy="28" r="1" fill="#fff"/><circle cx="60" cy="48" r="1" fill="#fff"/><circle cx="82" cy="50" r="1" fill="#fff"/>') + '<path d="M67,16 V64 M44,40 H90" stroke="#F6F8FB" stroke-width="2"/></g>'; };
  K.D35Desk = function (x, y) { return P.shadow(x, y, -44, 44, -14, 14) + P.box(x, y, -42, 42, -12, 12, 0, 30, { t: '#F4EFE6', l: '#EFE7DA', r: '#D9CDBA' }) + P.box(x, y, -46, 46, -15, 15, 30, 34, P.OAK); };
  H.LX = 390; H.LY = 462; H.LZ = 1.86; H.lp = function (u, v, z) { var q = P.Q(0, 0, u, v, z || 0); return [H.LX + H.LZ * q[0], H.LY + H.LZ * q[1]]; };
  // the place of the corridor on the page
  H.HX = 806; H.HY = 450; H.HZ = 1.75; H.hp = function (u, v, z) { var q = P.Q(0, 0, u, v, z || 0); return [H.HX + H.HZ * q[0], H.HY + H.HZ * q[1]]; };
  H.hall = function (op) { return part(k.draw('D35Hall', H.HX, H.HY, H.HZ, {}), KP(op)); };
  H.door = function (i, open, op) { return part(k.draw('D35Door', H.HX, H.HY, H.HZ, { i: i, open: open }), KP(op)); };
  H.GUARD = { who: 'work', nr: 2 }; H.CLERK = { who: 'bank', nr: 3 };
  H.man = function (id, look, x, y, z, op) { return part('<g id="' + id + '">' + k.halo(x, y, 24 * z, 11 * z) + k.draw('Figure', x, y, z, look) + '</g>', KP(op)); };
  // the lamp of the guard: a soft cone and a small torch
  H.torch = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M10,-3 L64,-24 V22 L10,3 Z" fill="#F7E3A6" fill-opacity=".55"/><rect x="-8" y="-3.500" width="14" height="7" rx="2" fill="#33456B"/><rect x="5" y="-5" width="6" height="10" rx="1.500" fill="#50658C"/></g>'; };

  // ---- the shop window, straight from the front, w x h: a sign above, the glass with invoices, a sill. d = the drawing tools T.d
  k.win35 = function (d, x, y, w, h) {
    var s = d.box(x, y, w, h, 6, '#BFD0EE', 1.800) + d.box(x + 12, y + 46, w - 24, h - 62, 3, '#F4F7FC', 1.600) + d.box(x - 8, y + h - 8, w + 16, 16, 4, '#24345A', 0), i, W = (w - 24 - 52) / 3, HH2 = (h - 62 - 40) / 2;
    for (i = 0; i < 6; i++) { var X = x + 25 + (i % 3) * (W + 13), Y = y + 58 + Math.floor(i / 3) * (HH2 + 13), j; s += d.sheet(X, Y, W, HH2, '#fff', 14); s += d.box(X + 9, Y + 12, W - 36, 8, 3, '#2E5FB4', 0); for (j = 0; j < Math.floor((HH2 - 42) / 13); j++) s += d.box(X + 9, Y + 32 + j * 13, (W - 18) * (j % 2 ? .7 : 1), 5, 2.500, '#C3D1E8', 0); }
    return s;
  };
  // its blind, as high as the glass. c: 'bad' | 'ok' | 'calm'
  k.blind35 = function (d, x, y, w, h, c) { var q = { bad: ['#F6D5CB', '#EDBDAF', '#B24A31'], ok: ['#CFE8DF', '#B4D8C8', '#2F7D55'], calm: ['#DCE6F6', '#CBDAF1', '#24345A'] }[c], n = Math.max(1, Math.round((h - 62) / 19)), g = (h - 62) / n; return d.many(n, function (i) { return d.box(x + 12, y + 46 + i * g, w - 24, g, 2, q[i % 2], 1.100, q[2]); }); };
  // people in the street, from behind: heads and shoulders. (x, y) = the ground line
  k.folk35 = function (d, x, y, z) { return d.shape('M' + (x - 34 * z) + ' ' + y + 'v' + -34 * z + 'a' + 34 * z + ' ' + 30 * z + ' 0 0 1 ' + 68 * z + ' 0v' + 34 * z + 'Z', '#8794AE', 1.500) + d.disc(x, y - 82 * z, 20 * z, '#A9B4C8', 1.500) + d.shape('M' + (x - 20 * z) + ' ' + (y - 84 * z) + 'a' + 20 * z + ' ' + 20 * z + ' 0 0 1 ' + 40 * z + ' 0q' + -20 * z + ' ' + 10 * z + ' ' + -40 * z + ' 0Z', '#46536E', 1.200); };
})();
