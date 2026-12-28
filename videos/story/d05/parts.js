/* What only this film has: the small machines (head, wc, awk, uniq, sort, cat, jq) with pipes between them, the rows that go through them, and the juice factory of steps 3 and 4.
     D.mach(x, y, w, h, name, kind, o, f)   a machine, (x, y) = its middle. kind: the sign in its window. f.c: another colour, f.z: the size of its name
     D.row(s, f)            a paper strip with one line: (0, 0) = the middle of its left edge. f.c = 'att' (the attacker, blue), 'sch' (the school, teal), 'plain'; f.w, f.z, f.h
     D.at(x, y, row, o)     the same strip as a part that stands still
     D.mv(id, svg, o)       a part that moves; its life stands in the list of D.go. A fourth value [x, y, w, h] = it is seen only there, so a row goes into a machine and does not come out at its back
     D.go(n, T, more)       T = { id: [[x, y, opacity], [sentence, '@word', { x, y, o }, ms, delay], ...] }. It gives the go for a step with n sentences. more(sentence, moving) runs after it */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, text = k.text, draw = k.draw, KP = t.KP, B = t.B, E = 'cubic-bezier(.45,0,.2,1)', D = k.D5 = {};
  D.ATT = '#2F6FD8'; D.SCH = '#2E8A8C'; D.BAD = '#B4553F'; D.GOOD = '#3F8F5F'; D.ORG = '#C77A3A';
  D.o = function (on, wait, more) { return Object.assign({ on: on, wait: wait, now: [] }, more); };
  var NOLIG = function (s) { return '<tspan style="font-feature-settings:\'calt\' 0,\'liga\' 0!important">' + s + '</tspan>'; }; D.plain = NOLIG;
  // the two characters > and = stay two characters
  Object.keys(k.LINES).forEach(function (q) { k.LINES[q] = k.LINES[q].replace(/&gt;=/g, NOLIG('&gt;=')); });
  k.known.add('d5mail', 'Mail', '#4A7FC4', '<g transform="scale(.7) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4.500" width="20" height="15" rx="2.500"/><path d="M3 7l9 6 9-6"/></g>');
  k.known.add('d5school', 'School', '#2E8A8C', '<g transform="scale(.7) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21V11l9-5 9 5v10zM12 6V2h5v2.600h-5M10 21v-5h4v5M6.500 14v2M17.500 14v2"/></g>');
  k.known.add('d5bad', 'Attacker', '#46536C', '<g transform="scale(.7) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.500 12h19M6 12l1.500-7h9L18 12"/><circle cx="7.500" cy="17" r="3"/><circle cx="16.500" cy="17" r="3"/><path d="M10.500 17h3"/></g>');

  D.card = function (x, y, w, h, inner, o, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="17"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + inner, KP(o)); };
  D.mono = function (x, y, s, z, c, a, b) { return '<text class="mono own" xml:space="preserve" x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:' + (z || 20) + 'px;fill:' + (c || '#1F2A44') + (b ? ';font-weight:' + b : '') + '">' + s + '</text>'; };
  D.big = function (x, y, s, z, c, o, a) { return part('<text class="own" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" style="font-size:' + z + 'px;font-weight:700;fill:' + (c || '#1F2A44') + '">' + s + '</text>', KP(o)); };
  D.sign = function (x, y, bad, o, z) { z = z || 1; /* bad: 0 = green tick, 1 = red cross, 2 = grey bar (left out, not wrong) */ return part('<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><circle r="18" fill="#fff"/><circle r="15" fill="' + (bad === 2 ? '#7C8AA5' : bad ? '#B24A31' : '#2F7D55') + '"/>' + (bad === 2 ? '<path d="M-7,0 h14"' : bad ? '<path d="M-5.500,-5.500 l11,11 m0,-11 l-11,11"' : '<path d="M-7,.5 l4.800,4.800 l9,-10"') + ' fill="none" stroke="#fff" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/></g>', KP(o)); };

  // ---- the machines
  var COL = { cat: '#5F6F8C', head: '#4A5D86', wc: '#5B6C93', awk: '#2E7F8A', sort: '#7A5FB4', uniq: '#3C66C4', jq: '#A2703C', any: '#7C8AA5' }; D.COL = COL;
  var bar = function (x, y, w, op) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="5" rx="2.500" fill="#fff" fill-opacity="' + (op || 1) + '"/>'; };
  var SG = {      // each sign lies in a window of 64 x 40, around (0, 0)
    head: bar(-20, -15, 40) + bar(-20, -5.5, 32) + bar(-20, 4, 38, .32) + bar(-20, 13, 28, .32),
    wc: '<path d="M-17,-13 v26 M-7,-13 v26 M3,-13 v26 M13,-13 v26 M-23,9 L19,-9" stroke="#fff" stroke-width="4.200" stroke-linecap="round"/>',
    awk: '<path d="M-20,-14 H20 L5,3 V15 L-5,10 V3 Z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>',
    sort: bar(-20, -15, 12) + bar(-20, -5.5, 22) + bar(-20, 4, 31) + bar(-20, 13, 40),
    uniq: '<rect x="-23" y="-15" width="30" height="8" rx="3" fill="#fff" fill-opacity=".5"/><rect x="-23" y="-4" width="30" height="8" rx="3" fill="#fff" fill-opacity=".5"/><rect x="-23" y="7" width="30" height="8" rx="3" fill="#fff" fill-opacity=".5"/><path d="M13,-6 l7,6 l-7,6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    cat: '<rect x="-21" y="-15" width="18" height="24" rx="3" fill="#fff" fill-opacity=".55"/><rect x="3" y="-9" width="18" height="24" rx="3" fill="#fff"/>',
    jq: '<path d="M-10,-15 q-7,0 -7,6 v4 q0,5 -5,5 q5,0 5,5 v4 q0,6 7,6 M10,-15 q7,0 7,6 v4 q0,5 5,5 q-5,0 -5,5 v4 q0,6 -7,6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle r="3.600" cy="3" fill="#fff"/>',
    any: '<circle r="4.500" cx="-13" fill="#fff"/><circle r="4.500" fill="#fff"/><circle r="4.500" cx="13" fill="#fff"/>' };
  D.machSvg = function (x, y, w, h, name, kind, f) {
    f = f || {}; var c = f.c || COL[kind], z = f.z || 22, wh = Math.min(h - z - 34, h * .5), q = Math.min((w - 20) / 64, wh / 42), wy = y - h / 2 + 12 + wh / 2;
    return '<g class="own"><rect x="' + (x - w / 2 - 9) + '" y="' + (y - 21) + '" width="' + (w + 18) + '" height="42" rx="7" fill="#8492AC"/><rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="17" fill="' + k.twoTone(c) + '"/><rect x="' + (x - w / 2 + 1.5) + '" y="' + (y - h / 2 + 1.5) + '" width="' + (w - 3) + '" height="' + (h - 3) + '" rx="15.500" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.500"/><rect x="' + (x - w / 2 + 11) + '" y="' + (wy - wh / 2) + '" width="' + (w - 22) + '" height="' + wh + '" rx="9" fill="#0B1B3A" fill-opacity=".24"/>' + (f.blank ? '' : '<g transform="translate(' + x + ' ' + wy + ') scale(' + q * .9 + ')">' + SG[kind] + '</g>') + '</g>' + (name ? '<text class="mono own" x="' + x + '" y="' + (y + h / 2 - 14) + '" text-anchor="middle" style="font-size:' + z + 'px;font-weight:700;fill:#fff">' + name + '</text>' : '');
  };
  D.mach = function (x, y, w, h, name, kind, o, f) { return part('<rect class="hl" x="' + (x - w / 2 - 8) + '" y="' + (y - h / 2 - 8) + '" width="' + (w + 16) + '" height="' + (h + 16) + '" rx="24"/>' + D.machSvg(x, y, w, h, name, kind, f), KP(o)); };
  D.pipe = function (d, o, c, w) { return k.pipe(d, c || '#8FA3C6', o, { w: w || 44 }); };

  // ---- the rows
  var RC = { att: ['#2F6FD8', '#fff', '#2459B4'], sch: ['#2E8A8C', '#fff', '#236E70'], plain: ['#fff', '#1F2A44', '#A9B9D6'], bad: ['#F6DDD5', '#8E3A26', '#C98F80'], pale: ['#EEF2F8', '#7C879C', '#C9D3E4'], ok: ['#3F8F5F', '#fff', '#2F7450'] };
  D.who = function (s) { return /113\.66/.test(s) ? 'att' : /100\.20\b/.test(s) ? 'sch' : 'plain'; };
  D.rowW = function (s, f) { f = f || {}; return f.w || s.length * (f.z || 20) * .6 + 24; };
  D.row = function (s, f) { f = f || {}; var c = RC[f.c || D.who(s)], z = f.z || 20, h = f.h || 32, w = D.rowW(s, f); return '<rect class="own" x="0" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="7" fill="' + c[0] + '" stroke="' + c[2] + '" stroke-width="1.500"/><text class="mono own" xml:space="preserve" x="' + (f.mid ? w / 2 : 12) + '" y="' + z * .35 + '"' + (f.mid ? ' text-anchor="middle"' : '') + ' style="font-size:' + z + 'px;fill:' + c[1] + '">' + s + '</text>'; };
  D.at = function (x, y, svg, o) { return part('<g transform="translate(' + x + ' ' + y + ')">' + svg + '</g>', KP(o)); };
  D.mv = function (id, svg, o, c) { return part((c ? '<clipPath id="' + id + 'c"><rect class="own" x="' + c[0] + '" y="' + c[1] + '" width="' + c[2] + '" height="' + c[3] + '"/></clipPath><g clip-path="url(#' + id + 'c)">' : '') + '<g id="' + id + '">' + svg + '</g>' + (c ? '</g>' : ''), KP(Object.assign({ on: 0, now: [] }, o))); };
  // abstract lines: ws = their lengths
  D.lines = function (x, y, ws, c, gap, h) { return '<g class="own">' + ws.map(function (w, i) { return '<rect x="' + x + '" y="' + (y + i * (gap || 20)) + '" width="' + w + '" height="' + (h || 10) + '" rx="' + (h || 10) / 2 + '" fill="' + (Array.isArray(c) ? c[i] : c || '#9FB2D3') + '"/>'; }).join('') + '</g>'; };
  D.go = function (n, T, more) {
    var go = {}, j; for (j = 0; j <= n; j++) (function (j) { go[j] = function (mv) {
      Object.keys(T).forEach(function (id) { var L = T[id], s = L[0].slice(), F = null, last = 0; L.slice(1).forEach(function (q) { var a = q[2], nx = [a.x === undefined ? s[0] : a.x, a.y === undefined ? s[1] : a.y, a.o === undefined ? s[2] : a.o]; if (q[0] < j || (q[0] === j && !mv)) { s = nx; return; } if (q[0] > j) return;
          if (!F) F = [[0, [s[0], s[1]], s[2]]]; var b = Math.max(last, k.when(q[0], q[1], 0) + (q[4] || 0)), ms = q[3] || 600; F.push([b, [s[0], s[1]], s[2], E], [b + ms, [nx[0], nx[1]], nx[2]]); last = b + ms; s = nx; });
        if (F) k.fly(id, mv, F); else k.fly(id, false, [[0, [s[0], s[1]], s[2]]]); });
      if (more) more(j, mv); }; })(j); return go;
  };
  // the ten real lines of the result
  D.TEN = [[412, '203.0.113.66'], [238, '198.51.100.20'], [96, '192.0.2.38'], [83, '192.0.2.113'], [71, '192.0.2.188'], [64, '198.51.100.8'], [57, '198.51.100.83'], [55, '192.0.2.7'], [49, '198.51.100.158'], [42, '198.51.100.233']];
  D.pad = function (n, w) { n = String(n); while (n.length < (w || 3)) n = ' ' + n; return n; };
  // a sheet of paper with its name: w x h, the head 44 high
  D.sheet = function (x, y, w, h, title, o, icon, bad) { return D.card(x, y, w, h, (icon ? k.known(icon, x + 32, y + 30, 32) : '') + text(x + (icon ? 58 : 20), y + 38, title, { s: 'font-size:22px;font-weight:650' }), o, bad); };
  D.out = function (x, y, w, s, o, bad) { return t.cmd(x, y, w, s, o, bad); };

  // ---- the juice factory. F = its size, (BX, BY) = the middle of its floor
  var F = 1.42, BX = 523, BY = 398, U = 205, V = 96, S0 = [-110, 0, 110], cyl = P.cyl, box = P.box, r = P.r;
  D.at3 = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [BX + F * q[0], BY + F * q[1]]; };
  var tone = function (c) { c = P.T[c]; return { t: c.t, l: c.m, r: c.d }; }, C3 = [tone('blue'), tone('teal'), tone('plum')], ST = { t: '#D5DDEA', l: '#A9B2C4', r: '#8792A8' }, OAK = P.OAK;
  K.D05Floor = function (x, y) { return box(x, y, -U, U, -V, V, -14, 0, { t: '#EEF2F8', l: '#CFD8E7', r: '#B7C3D8' }); };
  K.D05Back = function (x, y, o) {
    var s = '', u; S0.forEach(function (a, i) { s += box(x + a, y + a / 2, -24, 24, 18, 27, 0, 60, C3[i], { R: 3, f: 0 }); });
    for (u = -180; u <= 180; u += 60) s += box(x, y, u - 3, u + 3, -13, -9, 0, 22, ST, { f: 0 });
    s += box(x, y, -198, 198, -16, 16, 21, 28, ST, { R: 4 }) + P.plate(x, y, -194, 194, -11.5, 11.5, 28.2, '#6F7E9C', { R: 3 });
    if (o && o.side) s += box(x, y, -119, -101, -92, -88, 0, 14, ST, { f: 0 }) + box(x, y, -122, -98, -94, -16, 14, 20, ST, { R: 4 }) + P.plate(x, y, -118.5, -101.5, -90, -18, 20.2, '#8C7B66', { R: 3 });
    return s;
  };
  var SIGN3 = ['<path d="M0,16 q-8,10 -8,15 a8,8 0 0 0 16,0 q0,-5 -8,-15z" fill="#fff"/>', '<path d="M0,15 V34 M-8,27 L0,36 L8,27 M-10,41 H10" fill="none" stroke="#fff" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/>', '<path d="M-3,14 h6 v7 q5,3 5,8 v12 h-16 v-12 q0,-5 5,-8z" fill="#fff"/>'];
  K.D05Front = function (x, y, o) {
    var s = ''; S0.forEach(function (a, i) { var X = x + a, Y = y + a / 2; if (o.i !== i) return;
      s += box(X, Y, -24, 24, -27, -18, i === 0 && o.side ? 20 : 0, 60, C3[i], { R: 3 }) + '<g transform="' + P.onU(X, Y, -27, 60) + '">' + SIGN3[i] + '</g>' + box(X, Y, -25, 25, -28, 28, 60, 74, C3[i], { R: 4 });
      s += i === 0 ? cyl(X, Y, 0, 0, 16, 74, 98, { t: '#CFE2F6', l: '#A9C6E4', r: '#86A8CD' }) : i === 1 ? cyl(X, Y, 0, 0, 7, 74, 96, ST) + cyl(X, Y, 0, 0, 19, 96, 101, { t: '#CCE0E0', l: '#5E9698', r: '#47787B' }) : cyl(X, Y, 0, 0, 17, 74, 90, { t: '#F0C36D', l: '#D9C4DE', r: '#A394B8' }); });
    return s;
  };
  D.apple = function (z, bad) { return '<g class="own" transform="scale(' + z + ')"><ellipse cx="0" cy="1" rx="11" ry="4" fill="#1B2B4D" fill-opacity=".2"/><path d="M0,-17 q-12,-5 -12,7 q0,11 8,11 q4,-1.500 8,0 q8,0 8,-11 q0,-12 -12,-7z" fill="' + (bad ? '#8C6A45' : '#C85A4C') + '" stroke="' + (bad ? '#624727' : '#93392E') + '" stroke-width="1.200"/>' + (bad ? '<circle cx="-4" cy="-8" r="2.600" fill="#5C4224"/><circle cx="4.500" cy="-5" r="1.900" fill="#5C4224"/>' : '<path d="M-7.500,-12 q-1.500,4 0,7" stroke="#fff" stroke-opacity=".75" stroke-width="2" fill="none" stroke-linecap="round"/>') + '<path d="M0,-17 q0,-4 3,-6" stroke="#6B4A2C" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="M2,-20 q6,-5 9,0 q-5,4 -9,0z" fill="#7C9E58"/></g>'; };
  D.juice = function (z) { return '<g class="own" transform="scale(' + z + ')"><path d="M-10,-20 h20 l-2,20 q-8,3 -16,0z" fill="#fff" fill-opacity=".8" stroke="#8792A8" stroke-width="1.200"/><path d="M-9.300,-13 h18.600 l-1.400,12.500 q-7.900,3 -15.800,0z" fill="#E5A93F"/><ellipse cx="0" cy="-13" rx="9.300" ry="2.400" fill="#F3CB74"/></g>'; };
  D.bottle = function (z) { return '<g class="own" transform="scale(' + z + ')">' + K.JuiceBottle(0, 2, { s: .24, cap: 'best', far: 1 }) + '</g>'; };
  D.fac = { F: F, back: function (o, f) { return part(draw('D05Floor', BX, BY, F) + '<g class="own" transform="translate(' + BX + ' ' + BY + ') scale(' + F + ')">' + K.FarmCrate(-136, -118, {}) + '</g>', KP(o)) + part(draw('D05Back', BX, BY, F, f), KP(Object.assign({}, o, { now: [] }))); },
    front: function (o, f) { return [0, 1, 2].map(function (i) { var p = D.at3(S0[i], 0, 0); return part(k.halo(p[0], p[1], 60, 30) + draw('D05Front', BX, BY, F, Object.assign({ i: i }, f)), KP(o[i])); }).join(''); },
    p: function (u, v) { return D.at3(u, v || 0, 28.5); } };
})();
