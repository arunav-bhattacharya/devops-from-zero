/* Identity in AWS: a stored key, a pass that ends, a user, a role, a policy, a request, the gate of AWS and its answer. Made for d13; d14 and d35 can use it too (copy the file, or put it into "shared").
   It needs known.js and lib.js. All are flat. (x, y) is the upper left corner if nothing else is said. o = the options of part(): on, off, wait, now. Everything is in KIT.ident:

   I.arn(s)       an ARN with its colons as they are typed. I.T has the ARNs in this form already
   I.T            the texts of AWS and the names of the story. A real run can change a word: change it here, one time
   I.keyArt(x, y, z, state)            only the drawing of a key, 120 x 44 at z = 1, (x, y) = its middle. state 'dead' = broken in two, grey-red; 'grey' = no colour
   I.key(x, y, w, name, sub, o, state) a stored key on a card, 96 high: the key, its name, a line below. state 'dead' or 'bad'
   I.pass(id, x, y, w, name, sub, o, f)       a pass that ends, 132 high: a sign, a name, a line, and a bar with the time that is left. f.icon: a name of k.known (person), f.c: its colour, f.time: the word at the right of the bar ('1 hour')
   I.passTime(id, w, mv, from, keys)          in EACH go: the bar of that pass. from = 0 to 1 before this sentence, keys = [[ms, share, how long]]. I.passTime('p', 340, mv, 1, [[k.when(5, '@ends', 0), 0, 900]])
   I.user(x, y, w, name, sub, o, f)    a user: portrait sign, name, a line, 94 high. f.root: 1 = the gold colour of the root user, f.c: another colour
   I.role(x, y, w, name, o, f)         a role as a badge holder with a clip, 236 high: its name, "No password, no stored key", and two empty places for its two files. f.small: 1 = without the places, 132 high
   I.roleSlot(x, y, w, i)              the place [x, y, w, h] of file i (0 = who may take it, 1 = the list of doors) in that holder
   I.file(x, y, w, head, sub, o, f)    a small paper with two lines, 72 high, for these places. f.c: the colour of its edge, f.id: for a movement
   I.policy(x, y, w, title, rows, o, f)       the list of doors as a paper. rows: [text, options, 'ok' | 'bad' | '']. 58 + 46 for each row
   I.req(id, x, y, w, text, o, f)      a request, 66 high: its sign, its words, and at the right a signature (f.sign = the options of the signature, 0 = none). It moves with k.fly(id, ...)
   I.gate(x, y, w, h, o, f)            the gate of AWS: a wall with a sign and a slot at its left side. f.sub: the line below the name
   I.lamp(x, y, ok, o, word)           its answer: a green or a red lamp with a word (Allowed, Refused). (x, y) = the middle, 48 high
   I.safe(x, y, w, h, o, open)         a grey safe from the front
   I.door(x, y, w, h, name, state, o)  a door with its number: 'open' (green), 'shut' (red cross), '' (closed, no sign)
   I.stranger(x, y, z, o, name)        a grey person with no face; (x, y) = its middle, z = its size
   I.clock(x, y, r, c)                 only the drawing of a clock
   I.stamp(x, y, words, ok, o)         a mark in a frame: green or red */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, I = k.ident = {}, OK = '#3F8F5F', BAD = '#B4553F', T20 = 'font-size:20px;font-weight:600', GOLD = '#B0832A';
  I.T = {
    account: '123456789012', bucket: 'practice-desk-reports-123456789012',
    region: 'AWS Region [us-east-1]: ', browser: 'Attempting to open your default browser.',
    updated: ['Updated profile learn to use', 'arn:aws:iam::123456789012:user/kate credentials.'],
    arn: ['arn:aws:iam::123456789012:', 'user/kate'], root: 'arn:aws:iam::123456789012:root', userId: '...',
    list: [['access_key', '****************MPLE'], ['secret_key', '****************EKEY']], login: 'login',
    logout: "Removed cached login credentials for profile 'learn'.",
    denied: ['delete failed: s3://.../2026-11-06.csv', 'An error occurred (AccessDenied) when', 'calling the DeleteObject operation: ...'], forbidden: '403',
    listed: '2026-12-28 00:15:58         44 2026-11-06.csv',
    id: 'AKIAIOSFODNN7EXAMPLE', secret: 'wJalr...EXAMPLEKEY'      // the example key of the AWS documentation. Never another text in this form
  };
  // the code font joins two colons, so an ARN is written with k.apart
  I.arn = function (s) { return s.replace(/::+/g, function (q) { return k.apart(q); }); };
  I.T.updated[1] = I.arn(I.T.updated[1]); I.T.arn[0] = I.arn(I.T.arn[0]); I.T.root = I.arn(I.T.root);
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r + 7) + '"/>'; };
  var R = function (x, y, w, h, r, f, s, sw, d) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (sw || 1.6) + '"' : '') + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>'; };
  I.hl = hl; I.R = R;
  var fits = function (s, z, wt, room) { if (k.tw2(s, z, wt) > room) throw new Error('too narrow for: ' + s); };

  I.clock = function (x, y, r, c) { return '<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + (c || '#2F74DA') + '" stroke-width="' + r * .17 + '"/><path d="M' + x + ',' + (y - r * .55) + ' V' + y + ' L' + (x + r * .4) + ',' + (y + r * .22) + '" fill="none" stroke="' + (c || '#2F74DA') + '" stroke-width="' + r * .17 + '" stroke-linecap="round" stroke-linejoin="round"/></g>'; };
  I.keyArt = function (x, y, z, state) {
    var c = state === 'dead' ? '#C08A7C' : state === 'grey' ? '#8794AE' : GOLD, d = state === 'dead' ? '#8E4636' : state === 'grey' ? '#5F6D88' : '#7C5A17', g = state === 'dead' ? 9 : 0;
    var head = '<path fill-rule="evenodd" d="M-60,0 a21,21 0 1 1 42,0 a21,21 0 1 1 -42,0 Z M-48,0 a7,7 0 1 0 14,0 a7,7 0 1 0 -14,0 Z M-20,-6 H4 l-5,6 l5,6 H-20 Z" fill="' + k.twoTone(c) + '" stroke="' + d + '" stroke-width="1.800" stroke-linejoin="round"/>', tail = '<path d="M4,-6 H56 a4,4 0 0 1 4,4 V20 H50 V9 H43 V16 H33 V6 H4 l-5,-6 Z" fill="' + k.twoTone(c) + '" stroke="' + d + '" stroke-width="1.800" stroke-linejoin="round"/>', one = '<path fill-rule="evenodd" d="M-60,0 a21,21 0 0 1 41,-6 H56 a4,4 0 0 1 4,4 V20 H50 V9 H43 V16 H33 V6 H-19 a21,21 0 0 1 -41,-6 Z M-48,0 a7,7 0 1 0 14,0 a7,7 0 1 0 -14,0 Z" fill="' + k.twoTone(c) + '" stroke="' + d + '" stroke-width="1.800" stroke-linejoin="round"/>';
    return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')">' + (g ? '<g transform="translate(-7 0)">' + head + '</g><g transform="translate(9 3)">' + tail + '</g>' : one) + '</g>';
  };
  I.key = function (x, y, w, name, sub, o, state) {
    var bad = state === 'dead' || state === 'bad'; fits(name, 24, 650, w - 170); fits(sub, 21, 500, w - 170);
    return part(hl(x, y, w, 96, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="96" rx="14"/>' + (bad ? '<g class="own">' + R(x, y, w, 96, 14, '#FBEDE8', BAD, 2) + '</g>' : '') + I.keyArt(x + 82, y + 46, 1, state === 'bad' ? '' : state) + text(x + 158, y + 41, name, B) + text(x + 158, y + 74, sub, { c: 'k', s: 'font-size:21px' }), KP(o));
  };
  I.pass = function (id, x, y, w, name, sub, o, f) {
    f = f || {}; var c = f.c || '#2F74DA', tw = f.time ? k.tw2(f.time, 20, 600) + 14 : 0, bw = w - 40 - tw; fits(name, 25, 650, w - 104 - 46); fits(sub, 21, 500, w - 104);
    return part('<g id="' + id + '">' + hl(x, y, w, 132, 18) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="132" rx="18"/><g class="own">' + R(x, y, w, 132, 18, '#fff', c, 2.4) + '</g>' + k.known(f.icon || 'person', x + 50, y + 46, 54, { c: c }) + text(x + 90, y + 41, name, { s: 'font-size:25px;font-weight:650' }) + text(x + 90, y + 72, sub, { c: 'k', s: 'font-size:21px' }) + I.clock(x + w - 32, y + 32, 14, c)
      + '<clipPath id="' + id + 'c"><rect x="' + (x + 20) + '" y="' + (y + 98) + '" width="' + bw + '" height="16" rx="8"/></clipPath><g class="own"><rect x="' + (x + 20) + '" y="' + (y + 98) + '" width="' + bw + '" height="16" rx="8" fill="#DDE4F0"/><g clip-path="url(#' + id + 'c)"><g id="' + id + 'b"><rect x="' + (x + 20) + '" y="' + (y + 98) + '" width="' + bw + '" height="16" fill="' + c + '"/></g></g></g>' + (tw ? text(x + w - 20, y + 113, f.time, { a: 'end', s: T20 }) : '') + '</g>', KP(o));
  };
  I.passTime = function (id, w, mv, from, keys) { var P = function (q) { return [-(1 - q) * w, 0]; }, K = [[0, P(from), 1]], at = from; (keys || []).forEach(function (q) { K.push([q[0], P(at), 1, 'linear'], [q[0] + (q[2] || 900), P(q[1]), 1]); at = q[1]; }); k.fly(id + 'b', mv && K.length > 1, mv ? K : [[0, P(at), 1]]); };
  I.user = function (x, y, w, name, sub, o, f) {
    f = f || {}; var c = f.root ? GOLD : f.c || '#2F6FB4'; fits(name, 25, 650, w - 96); fits(sub, 21, 500, w - 96);
    return part((f.id ? '<g id="' + f.id + '">' : '') + hl(x, y, w, 94, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="14"/>' + k.known('person', x + 48, y + 47, 58, { c: c }) + text(x + 90, y + 41, name, { s: 'font-size:25px;font-weight:650' }) + text(x + 90, y + 73, sub, { c: 'k', s: 'font-size:21px' }) + (f.id ? '</g>' : ''), KP(o));
  };
  I.role = function (x, y, w, name, o, f) {
    f = f || {}; var h = f.small ? 132 : 236, m = x + w / 2, s = '<g class="own">' + R(m - 30, y - 22, 60, 34, 9, '#8FA2BF', '#5F7393', 1.8) + R(m - 14, y - 13, 28, 9, 4.5, '#fff') + R(x, y, w, h, 20, '#F1F5EC', '#6D7F52', 2.6) + R(x + 8, y + 8, w - 16, 84, 14, '#6D7F52') + '</g>';
    s += k.known('role', x + 52, y + 50, 56) + '<text class="onb" x="' + (x + 92) + '" y="' + (y + 45) + '" style="font-size:22px;font-weight:600;fill:#E4EBD8">Role</text><text class="onb" x="' + (x + 92) + '" y="' + (y + 76) + '" style="font-size:27px;font-weight:700;fill:#fff">' + name + '</text>' + text(m, y + 118, 'No password, no stored key', { a: 'middle', s: 'font-size:21px;font-weight:600' });
    if (!f.small) [0, 1].forEach(function (i) { var q = I.roleSlot(x, y, w, i); s += '<g class="own">' + R(q[0], q[1], q[2], q[3], 11, '#fff', '#A3B388', 2, '8 7') + '</g>' + text(q[0] + q[2] / 2, q[1] + 45, ['Who may take it?', 'Which doors?'][i], { a: 'middle', c: 'k', s: 'font-size:21px' }); });
    return part(hl(x, y, w, h, 20) + s, KP(o));
  };
  I.roleSlot = function (x, y, w, i) { var g = (w - 48) / 2; return [x + 16 + i * (g + 16), y + 142, g, 76]; };
  I.file = function (x, y, w, a, b, o, f) { f = f || {}; fits(a, 21, 650, w - 30); fits(b, 20, 500, w - 30); return part((f.id ? '<g id="' + f.id + '">' : '<g>') + hl(x, y, w, 76, 11) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="76" rx="11"/><g class="own">' + R(x, y, w, 76, 11, '#fff', f.c || '#5E86B0', 2) + '</g>' + text(x + 16, y + 32, a, { s: 'font-size:21px;font-weight:650' }) + text(x + 16, y + 60, b, { c: 'k', s: 'font-size:20px' }) + '</g>', KP(o)); };
  I.policy = function (x, y, w, title, rows, o, f) {
    f = f || {}; var H = f.H || 46, s = t.paper(x, y, w, 66 + rows.length * H, title, f.c || '#5E86B0', o);
    rows.forEach(function (r, i) { var ry = y + 62 + H * (i + .5) + (f.dy || 0); s += part('<rect class="hl' + (r[2] === 'bad' ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (ry - H / 2 + 2) + '" width="' + (w - 20) + '" height="' + (H - 4) + '" rx="8"/>' + (r[2] === 'ok' ? k.tick(x + 34, ry) : r[2] === 'bad' ? k.xmark(x + 34, ry) : '') + text(x + (r[2] ? 58 : 24), ry + 8, r[0]), KP(r[1])); });
    return s;
  };
  I.sign = function (x, y, z, c) { return '<path class="own" transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')" d="M0,6 c6,-22 14,-22 11,-4 c-2,12 -8,12 -5,2 c4,-10 12,-14 13,-6 c1,8 5,8 8,0 c3,-8 8,-8 8,0 c0,7 6,7 10,0 c3,-6 8,-6 9,0 c1,6 9,5 15,-3" fill="none" stroke="' + (c || '#2E5FB4') + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'; };
  I.req = function (id, x, y, w, s, o, f) {
    f = f || {}; fits(s, 23, 600, w - 74 - (f.sign === 0 ? 0 : 96));
    return '<g id="' + id + '">' + part(hl(x, y, w, 66, 12) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="66" rx="12"/><g class="own">' + R(x, y, w, 66, 12, '#fff', f.c || '#8DA3C4', 1.8) + '</g>' + k.known(f.icon || 'document', x + 36, y + 33, 40, f.ic ? { c: f.ic } : 0) + text(x + 66, y + 41, s, { s: 'font-size:23px;font-weight:600' }), KP(o)) + (f.sign === 0 ? '' : part(I.sign(x + w - 90, y + 33, 1.05, f.sc), KP(Object.assign({ now: [] }, f.sign || o)))) + '</g>';
  };
  I.gate = function (x, y, w, h, o, f) {
    f = f || {}; return part(hl(x, y, w, h, 18) + '<g class="own">' + R(x, y, w, h, 18, '#EAF0FA', '#5F7393', 2.4) + '<path d="M' + x + ',' + (y + 74) + ' V' + (y + 18) + ' a18,18 0 0 1 18,-18 H' + (x + w - 18) + ' a18,18 0 0 1 18,18 V' + (y + 74) + ' Z" fill="#33456B"/>' + '</g>' + k.known('cloud', x + 42, y + 38, 46) + '<text class="onb" x="' + (x + 78) + '" y="' + (y + 48) + '" style="font-size:28px;font-weight:700;fill:#fff">AWS</text>' + (f.sub ? text(x + w / 2, y + 108, f.sub, { a: 'middle', s: 'font-size:21px;font-weight:600' }) : ''), KP(o));
  };
  I.lamp = function (x, y, ok, o, word) { var s = word || (ok ? 'Allowed' : 'Refused'), w = k.tw2(s, 23, 650) + 66, c = ok ? OK : BAD; return part('<g class="own">' + R(x - w / 2, y - 24, w, 48, 24, ok ? '#DDF0E3' : '#FBE4DC', c, 2.2) + '</g>' + (ok ? k.tick : k.xmark)(x - w / 2 + 26, y) + text(x - w / 2 + 46, y + 8, s, { s: 'font-size:23px;font-weight:650' }), KP(o)); };
  I.safe = function (x, y, w, h, o, open) {
    var c = '<g class="own">' + R(x + 18, y + h - 6, 34, 16, 3, '#5F6D88') + R(x + w - 52, y + h - 6, 34, 16, 3, '#5F6D88') + R(x, y, w, h, 18, k.twoTone('#8794AE'), '#4E5B78', 2.4) + R(x + 16, y + 16, w - 32, h - 32, 11, open ? '#2B3550' : '#C6CFDE', '#5F6D88', 2);
    if (!open) { var m = x + w - 66, v = y + h / 2, i; c += '<circle cx="' + m + '" cy="' + v + '" r="26" fill="#EEF2F8" stroke="#4E5B78" stroke-width="3"/>'; for (i = 0; i < 6; i++) { var a = i * Math.PI / 3; c += '<path d="M' + m + ',' + v + ' L' + (m + 23 * Math.cos(a)).toFixed(1) + ',' + (v + 23 * Math.sin(a)).toFixed(1) + '" stroke="#4E5B78" stroke-width="3.600" stroke-linecap="round"/>'; } c += '<circle cx="' + m + '" cy="' + v + '" r="7" fill="#4E5B78"/>' + R(x + 9, y + h * .24, 11, 30, 4, '#4E5B78') + R(x + 9, y + h * .76 - 30, 11, 30, 4, '#4E5B78'); }
    return part(hl(x, y, w, h, 18) + c + '</g>', KP(o));
  };
  I.door = function (x, y, w, h, name, state, o) {
    var open = state === 'open', c = open ? OK : state === 'shut' ? BAD : '#46536E', s = '<g class="own">' + R(x, y, w, h, 7, open ? '#2B3A55' : '#DCE6F6', c, 4) + (open ? '<path d="M' + (x + 3) + ',' + (y + 3) + ' l' + w * .62 + ',' + h * .1 + ' v' + h * .85 + ' l-' + w * .62 + ',' + (h * .05 - 6) + ' z" fill="#CFE8DF" stroke="#46536E" stroke-width="2.400" stroke-linejoin="round"/>' : R(x + w * .16, y + h * .34, w * .68, h * .22, 4, 'none', '#A9B9D6', 2) + R(x + w * .16, y + h * .64, w * .68, h * .26, 4, 'none', '#A9B9D6', 2) + '<circle cx="' + (x + w * .86) + '" cy="' + (y + h * .6) + '" r="6" fill="#46536E"/>') + '</g>';
    return part(hl(x, y, w, h, 7) + s + '<text x="' + (x + (open ? w * .32 : w / 2)) + '" y="' + (y + h * .24) + '" text-anchor="middle" style="font-size:30px;font-weight:700">' + name + '</text>' + (open ? k.tick(x + w, y) : state === 'shut' ? k.xmark(x + w, y) : ''), KP(o));
  };
  I.strangerArt = function (x, y, z) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><circle r="46" fill="#E4E8EF" stroke="#8794AE" stroke-width="2"/><path d="M-30,34 a30,27 0 0 1 60,0 a46,46 0 0 1 -60,0 Z" fill="#5F6D88"/><circle cy="-10" r="17" fill="#7A879E"/><path d="M-27,-15 H27 M-15,-17 q0,-15 15,-15 q15,0 15,15 Z" fill="#46536E" stroke="#46536E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>'; };
  I.stranger = function (x, y, z, o, name) { return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + 54 * z + '"/>' + I.strangerArt(x, y, z) + (name === 0 ? '' : k.label(x, y + 46 * z + 26, name || 'A stranger')), KP(o)); };
  I.stamp = function (x, y, s, ok, o) { return k.stampMark ? k.stampMark(x, y, s, ok ? OK : BAD, o) : part('<g class="own">' + R(x - k.tw2(s, 26, 700) / 2 - 17, y - 25, k.tw2(s, 26, 700) + 34, 50, 8, ok ? '#EDF6F0' : '#FBEDE8', ok ? OK : BAD, 3.4) + '</g><text x="' + x + '" y="' + (y + 9) + '" text-anchor="middle" style="font-size:26px;font-weight:700;fill:' + (ok ? '#2B6B49' : '#8E4636') + '">' + s + '</text>', KP(o)); };
})();
