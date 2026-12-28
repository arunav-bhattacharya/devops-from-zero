/* Two sides that a program makes equal: the plan in Git at the left, the cluster at the right, and between them Argo CD. Made for d47, and written so that d48 can share it. Nothing in it knows the story.
   It needs known.js, brands.js, lib.js and git.js. o = the options of part(): on, off, wait, now. All of it is k.gitops (O).
   Movements are written as a life: moves = [[sentence, '@word+300', value], ...]. Each life gives a function (sentence, moving); a step gives go: k.git.go(number of sentences, [the functions]).

     O.C                                         colours: git, cluster, argo, ok, bad, sand, ink, mut
     O.TONE                                      one colour for each value, in the full film: O.TONE['calendar-old'] = sand. A film adds its own values
     O.pick(ids, all, mv, start, keys)           one of several drawings with one place stands there, and it changes at once
     O.life(ids, all, start, moves)              the same as a life
     O.show(id, on, moves)                       a group is there (1) or not (0), as a life
     O.tx(x, y, words, size, anchor, weight, colour), O.mn(...)     a text, a text in the font of the code, as svg
     O.words(x, y, words, o, f)                  a line of words as a part. f: { z, a, c, w }
     O.chip(x, y, value, h, f)                   a value on its colour, svg. (x, y) = the middle of its right edge; f.a 'middle' or 'start' = its middle or its left edge. O.chipW(value, h) = its width
     O.side('git' | 'cluster' | 'ns', x, y, w, h, title, o, f)      the frame of one side. f.icon: another tile, f.right: words at the right of its head, f.pale: 1 = with a broken edge
     O.sheet(id, x, y, w, f, o)                  a sheet with rows, for a file or for an object. f: { icon, name, kind, state, rh, rows: [[label, values, options], ...], code: 1 = the labels in the font of the code }. The first value stands there
     O.sheetH(rows, rh)                          its height
     O.set(id, row, start, moves)                the life of one value of a sheet: O.set('cl', 1, 'calendar-old', [[3, '@writes', 'calendar-new']])
     O.app(id, x, y, z, o, f)                    the program between the sides: the tile of Argo CD in a ring of two arrows. (x, y) = its middle, z = its size. f.icon: another tile, f.name: words below it
     O.spin(id, moves)                           its ring goes round: [[sentence, '@word', number of turns], ...]
     O.eq(id, x, y, z, o)                        the sign between the sides: '=' green, '!' = not equal, sand, '?' open. Its life: O.life(id + '-', ['=', '!', '?'], '=', moves)
     O.lamp(id, x, y, w, question, words, o, f)  a lamp for one question: the word of the state, large, and the question below it. words: [['Synced', 'ok'], ['OutOfSync', 'wait'], ['Degraded', 'bad']]; f.q: options of the question. Life: O.life(id + '-', O.names(words), 'Synced', moves)
     O.hand(id, x, y, name, o)                   a hand that changes a thing, with the name of its person; its finger is at (x, y) and points up. It moves with k.git.track
     O.first(x, y, number, words, o)             a small flag "1 Changed first" for the head of a side, so that one sees which side moved first. (x, y) = its right upper corner
     O.pods(id, list, f, o)                      copies of an app. list: [{ x, y, n: 'name' }], f: { w, h, app: its tile, use: { a: ['run', 'calendar-old'], ... } }. kinds: run, start, wait, bad (no container). f.word: { bad: 'No image' }
     O.podsLife(id, 'aa.', moves)                one letter for each copy, '.' = not there: [[4, '@start', 'bb.'], ...]
     O.wire(d, tip, o, f)                        an arrow between the sides. f: { c: colour, a: angle, dash, w }
     O.run(id, d, moves, tile, c)                a thing that goes along a line: moves = [[sentence, '@word', ms], ...]. It gives { s, go } */
(function () {
  var k = KIT, t = k.work, part = k.part, KP = t.KP, L = k.when, E = 'cubic-bezier(.45,0,.2,1)', INK = '#1F2A44', MUT = '#5B6B85', OKC = '#2F7D55', BADC = '#B4553F', SAND = '#B07C3A', POD = '#326CE5', O = k.gitops = {};
  O.C = { git: '#D9472B', cluster: POD, argo: '#D9622F', ok: OKC, bad: BADC, sand: SAND, ink: INK, mut: MUT }; O.TONE = {};
  var hl = function (x, y, w, h, r, c) { return '<rect class="hl' + (c ? ' ' + c : '') + '" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r + 6) + '"/>'; };
  var tx = O.tx = function (x, y, s, z, a, w, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + (z || 22) + 'px;font-weight:' + (w || 600) + ';fill:' + (c || INK) + '">' + s + '</text>'; };
  var mn = O.mn = function (x, y, s, z, a, w, c) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + (z || 20) + 'px;font-weight:' + (w || 500) + ';fill:' + (c || INK) + '">' + s + '</text>'; };
  O.words = function (x, y, s, o, f) { f = f || {}; return part(tx(x, y, s, f.z || 23, f.a, f.w || 650, f.c), KP(o)); };

  // ---- lives
  O.pick = function (ids, all, mv, start, keys) { var end = keys && keys.length ? keys[keys.length - 1][1] : start; all.forEach(function (q) { var id = ids + q; if (!mv || !keys || !keys.length) { k.see(id, q === end); return; }
      var K = [[0, [0, 0], q === start ? 1 : 0, 'steps(1,end)']]; keys.forEach(function (w) { K.push([w[0], [0, 0], w[1] === q ? 1 : 0, 'steps(1,end)']); }); K.push([keys[keys.length - 1][0] + 20, [0, 0], q === end ? 1 : 0]); k.fly(id, mv, K); }); };
  var cut = function (n, start, moves) { var v = start, K = []; (moves || []).forEach(function (m) { if (m[0] < n) v = m[2]; else if (m[0] === n) K.push([L(n, m[1], 0), m[2]]); }); return [v, K]; };
  O.life = function (ids, all, start, moves) { return function (n, mv) { var q = cut(n, start, moves); O.pick(ids, all, mv, q[0], q[1]); }; };
  O.show = function (id, on, moves) { return function (n, mv) { var q = cut(n, on, moves); if (!mv || !q[1].length) { k.see(id, q[1].length ? q[1][q[1].length - 1][1] : q[0]); return; } var K = [[0, [0, 0], q[0]]], v = q[0]; q[1].forEach(function (w) { K.push([w[0], [0, 0], v], [w[0] + 260, [0, 0], w[1]]); v = w[1]; }); k.fly(id, mv, K); }; };

  // ---- a value on its colour
  O.chipW = function (v, h) { h = h || 36; return Math.round(String(v).length * Math.max(20, h * .56) * .6 + h * .56); };
  O.chip = function (x, y, v, h, f) { f = f || {}; h = h || 36; var w = O.chipW(v, h), x0 = f.a === 'start' ? x : f.a === 'middle' ? x - w / 2 : x - w; return '<g class="own"><rect x="' + x0 + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + h * .26 + '" fill="' + (f.c || O.TONE[v] || '#5B6B85') + '"/><text class="mono" x="' + (x0 + w / 2) + '" y="' + (y + Math.max(20, h * .56) * .35) + '" text-anchor="middle" style="font-size:' + Math.max(20, h * .56) + 'px;font-weight:700;fill:#fff">' + v + '</text></g>'; };

  // ---- the frame of a side
  var LOOK = { git: ['#FBF5EC', '#CDB07B', 'git'], cluster: ['#EEF4FF', POD, 'cluster'], ns: ['#FFFFFF', '#8DA3C4', 'namespace'] };
  O.side = function (kind, x, y, w, h, title, o, f) { f = f || {}; var q = LOOK[kind]; return part(hl(x, y, w, h, 18) + '<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="18" fill="' + (f.fill || q[0]) + '"' + (kind === 'ns' ? ' fill-opacity=".75"' : '') + ' stroke="' + q[1] + '" stroke-width="2.200"' + (f.pale ? ' stroke-dasharray="9 8"' : '') + '/>' + k.known(f.icon || q[2], x + 28, y + 24, 32) + tx(x + 52, y + 32, title, 22, 0, 650) + (f.right ? tx(x + w - 18, y + 31, f.right, 20, 'end', 600, MUT) : ''), KP(o)); };

  // ---- a sheet: a file in Git, or an object in the cluster
  var SH = {}; O.sheetH = function (n, rh) { return 46 + n * (rh || 46) + 6; };
  O.sheet = function (id, x, y, w, f, o) {
    var R = f.rows || [], rh = f.rh || 46, H = O.sheetH(R.length, rh), st = { ok: ['#E3F1E7', '#6FAF86'], bad: ['#F9E5DF', '#CF8F7C'], wait: ['#FBF2E0', '#CDA45E'] }[f.state] || ['#E9EFF9', '#A9B9D6'], s; SH[id] = R.map(function (r) { return [].concat(r[1]); });
    s = part(hl(x, y, w, H, 12) + '<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="12" fill="#fff" stroke="' + st[1] + '" stroke-width="1.800"' + (f.gone ? ' stroke-dasharray="8 7"' : '') + '/><path d="M' + (x + .9) + ',' + (y + 45) + ' V' + (y + 13) + ' a12,12 0 0 1 12,-12 H' + (x + w - 12.9) + ' a12,12 0 0 1 12,12 V' + (y + 45) + ' Z" fill="' + st[0] + '"/></g>' + k.known(f.icon || 'source', x + 26, y + 23, 30) + (f.plain ? tx(x + 48, y + 31, f.name, 21, 0, 650) : mn(x + 48, y + 30, f.name, 20, 0, 650)) + (f.kind ? tx(x + w - 14, y + 30, f.kind, 20, 'end', 560, MUT) : ''), KP(o));
    R.forEach(function (r, i) { var cy = y + 46 + rh * i + rh / 2 + 2; s += part((i ? '<path d="M' + (x + 14) + ',' + (cy - rh / 2) + ' H' + (x + w - 14) + '" stroke="#E3E7EF" stroke-width="1.600"/>' : '') + '<rect class="hl" x="' + (x + 5) + '" y="' + (cy - rh / 2 + 3) + '" width="' + (w - 10) + '" height="' + (rh - 6) + '" rx="8"/>' + (f.code ? mn(x + 16, cy + 7, r[0], 20, 0, 600) : tx(x + 16, cy + 7.5, r[0], f.fs || 21, 0, 600)) + SH[id][i].map(function (v, j) { return '<g id="' + id + '-' + i + '-' + j + '" opacity="' + (j ? 0 : 1) + '">' + (v === '' ? '' : O.chip(x + w - 11, cy, v, f.ch || Math.min(rh - 10, 38))) + '</g>'; }).join(''), KP(Object.assign({}, o, { now: [] }, r[2]))); });
    return s;
  };
  O.set = function (id, row, start, moves) { var V = SH[id][row], no = function (v) { var i = V.indexOf(v); if (i < 0) throw new Error('sheet ' + id + ' has no value ' + v); return i; }; return O.life(id + '-' + row + '-', V.map(function (_, i) { return i; }), no(start), (moves || []).map(function (m) { return [m[0], m[1], no(m[2])]; })); };

  // ---- the program that compares: a tile in a ring of two arrows
  O.app = function (id, x, y, z, o, f) { f = f || {}; var r = z * .5, d = r * .72, c = f.c || O.C.argo, arc = function (a) { return '<g transform="rotate(' + a + ')"><path d="M' + (-r * .966).toFixed(1) + ',' + (-r * .259).toFixed(1) + ' A' + r + ',' + r + ' 0 0 1 ' + (r * .819).toFixed(1) + ',' + (-r * .574).toFixed(1) + '" fill="none" stroke="' + c + '" stroke-width="' + (z * .062).toFixed(1) + '" stroke-linecap="round"/><path d="M0,0 l' + (-z * .13).toFixed(1) + ',' + (-z * .015).toFixed(1) + ' l' + (z * .125).toFixed(1) + ',' + (-z * .115).toFixed(1) + ' Z" transform="translate(' + (r * .90).toFixed(1) + ' ' + (-r * .44).toFixed(1) + ')" fill="' + c + '" stroke="' + c + '" stroke-width="3" stroke-linejoin="round"/></g>'; };
    return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + (r + 14) + '"/><circle class="own" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff"/><g id="' + id + '" class="own"><g transform="translate(' + x + ' ' + y + ')">' + arc(0) + arc(180) + '</g></g>' + k.known(f.icon || 'argo', x, y, d * 1.25) + (f.name ? tx(x, y + r + 34, f.name, 22, 'middle', 650) : ''), KP(o)); };
  O.spin = function (id, moves, x, y) { return function (n, mv) { var e = k.el(id); if (!mv) { e.animate([{ transform: 'none' }, { transform: 'none' }], { duration: 1, fill: 'forwards' }); return; }
      moves.forEach(function (m) { if (m[0] !== n) return; var a = L(n, m[1], 0) * k.RATE, d = m[2] * 1500, D = a + d, f = function (r) { return 'translate(' + x + 'px,' + y + 'px) rotate(' + r + 'deg) translate(' + -x + 'px,' + -y + 'px)'; }; e.animate([{ transform: f(0), offset: 0 }, { transform: f(0), offset: a / D, easing: E }, { transform: f(360 * m[2]), offset: 1 }], { duration: D, fill: 'forwards' }); }); }; };

  // ---- the sign between the sides
  O.eq = function (id, x, y, z, o) { var one = function (q, c, d) { return '<g id="' + id + '-' + q + '" opacity="' + (q === '=' ? 1 : 0) + '"><circle cx="' + x + '" cy="' + y + '" r="' + z / 2 + '" fill="' + c + '"/><g transform="translate(' + x + ' ' + y + ') scale(' + z / 60 + ')" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">' + d + '</g></g>'; };
    return part('<g class="own"><circle cx="' + x + '" cy="' + y + '" r="' + (z / 2 + 4) + '" fill="#fff"/>' + one('=', OKC, '<path d="M-13,-7 h26 M-13,7 h26"/>') + one('!', SAND, '<path d="M-13,-7 h26 M-13,7 h26 M8,-17 L-8,17"/>') + one('?', '#8794AE', '<path d="M-8,-9 q0,-9 9,-9 q9,0 9,8 q0,6 -10,10 v4 M0,16 v.5"/>') + '</g>', KP(Object.assign({ now: [] }, o))); };

  // ---- a lamp for one question
  O.names = function (w) { return w.map(function (q) { return q[0]; }); };
  O.lamp = function (id, x, y, w, question, words, o, f) { f = f || {}; var CC = { ok: ['#E3F1E7', '#6FAF86', '#3F9A68', '#1F5B3E'], wait: ['#FBF2E0', '#CDA45E', '#D79A2B', '#7A5413'], bad: ['#F9E5DF', '#CF8F7C', '#C4573F', '#8E3A26'], off: ['#F3F5F9', '#B8C2D4', '#B4BDCD', '#5B6B85'] }, h = f.h || 104;
    return part(hl(x, y, w, h, 16) + words.map(function (q, i) { var c = CC[q[1]]; return '<g id="' + id + '-' + q[0] + '" opacity="' + (i ? 0 : 1) + '"><g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2"/><circle cx="' + (x + 50) + '" cy="' + (y + h / 2) + '" r="31" fill="' + c[2] + '" fill-opacity=".2"/><circle cx="' + (x + 50) + '" cy="' + (y + h / 2) + '" r="21" fill="' + c[2] + '" stroke="#fff" stroke-width="3"/><path d="M' + (x + 39) + ',' + (y + h / 2 - 7) + ' a13,13 0 0 1 11,-7" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/></g>' + tx(x + 98, y + (f.one ? h / 2 + 10 : h / 2 - 5), q[0], 30, 0, 700, c[3]) + '</g>'; }).join(''), KP(o)) + (question ? part(tx(x + 98, y + h / 2 + 30, question, f.z || 23, 0, 600), KP(Object.assign({}, o, { now: [] }, f.q))) : ''); };

  // ---- a hand from below, its finger at (x, y)
  O.handD = function (x, y, c) { return '<g class="own" transform="translate(' + x + ' ' + y + ')"><path d="M-7,8 a7,7 0 0 1 14,0 V32 l19,5 q8,2 7,11 l-3,20 q-1,8 -9,8 H-6 q-6,0 -10,-5 l-15,-19 q-4,-6 1,-9 q5,-3 10,2 l13,11 Z" fill="' + (c || '#E8C4A8') + '" stroke="#7A5A45" stroke-width="2.200" stroke-linejoin="round"/><path d="M7,32 v13 M16,35 v11 M25,37 v10" stroke="#7A5A45" stroke-width="1.800" stroke-linecap="round"/><rect x="-10" y="75" width="37" height="17" rx="4" fill="#3E5C94"/></g>'; };      // the drawing alone
  O.hand = function (id, x, y, name, o, c) { return part('<g id="' + id + '">' + O.handD(x, y, c) + (name ? '<g class="own"><rect x="' + (x + 38) + '" y="' + (y + 42) + '" width="' + (k.tw2(name, 21, 650) + 26) + '" height="36" rx="10" fill="#fff" stroke="#8496B8" stroke-width="1.400"/></g>' + tx(x + 51, y + 67, name, 21, 0, 650) : '') + '</g>', KP(Object.assign({ now: [] }, o))); };

  // ---- which side changed first
  O.first = function (x, y, n, s, o) { var w = k.tw2(s, 20, 650) + 56, c = n === 1 ? '#2C4273' : '#6A7C9C'; return part('<g class="own"><rect x="' + (x - w) + '" y="' + y + '" width="' + w + '" height="32" rx="16" fill="' + c + '"/><circle cx="' + (x - w + 17) + '" cy="' + (y + 16) + '" r="12" fill="#fff"/><text x="' + (x - w + 17) + '" y="' + (y + 23) + '" text-anchor="middle" style="font-size:20px;font-weight:750;fill:' + c + '">' + n + '</text><text x="' + (x - 15) + '" y="' + (y + 23) + '" text-anchor="end" style="font-size:20px;font-weight:650;fill:#fff">' + s + '</text></g>', KP(Object.assign({ now: [] }, o))); };

  // ---- the copies of an app
  var PO = {}, ring = function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="8.500" fill="#fff" stroke="' + c + '" stroke-width="2.400" stroke-dasharray="4.300 3.300"/>'; }, tick = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="#3F8F5F"/><path d="M' + (x - 4.6) + ',' + (y + .4) + ' l3.400,3.500 l6,-7" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>'; }, cross = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="' + BADC + '"/><path d="M' + (x - 3.8) + ',' + (y - 3.8) + ' l7.600,7.600 m0,-7.600 l-7.600,7.600" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>'; };
  O.podHole = function (x, y, w, h, o) { return part('<rect class="own" x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="13" fill="#fff" fill-opacity=".5" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="7 7"/>', KP(Object.assign({ now: [] }, o))); };
  O.pods = function (id, list, f, o) {
    var W = f.w || 200, H = f.h || 134, use = f.use, keys = Object.keys(use), word = Object.assign({ run: 'Runs', start: 'Starts', wait: 'Waits', bad: 'No container' }, f.word); PO[id] = { n: list.length, keys: keys };
    return part((f.hl ? hl(f.hl[0], f.hl[1], f.hl[2], f.hl[3], 14) : '') + list.map(function (p, i) {
      return '<g id="' + id + i + '"><g transform="translate(' + p.x + ' ' + p.y + ')"><g class="own">' + keys.map(function (q, j) { var a = use[q][0], v = use[q][1], bad = a === 'bad', ch = H - 34 - 36, h = Math.min(38, ch - 12), s, _ = (function () { while (v && h > 32 && O.chipW(v, h) > W - 14) h--; })(), tw = k.tw2(word[a], 20, 600), x0 = (W - tw - 26) / 2;
        s = '<g id="' + id + i + '-' + q + '" opacity="' + (j ? 0 : 1) + '"><rect x="1.100" y="1.100" width="' + (W - 2.2) + '" height="' + (H - 2.2) + '" rx="13" fill="' + (bad ? '#FBF0EC' : '#EEF4FF') + '" stroke="' + (bad ? BADC : POD) + '" stroke-width="2.200"/>';
        s += bad ? '<rect x="11" y="35" width="' + (W - 22) + '" height="' + ch + '" rx="9" fill="#fff" stroke="' + BADC + '" stroke-width="2" stroke-dasharray="7 6"/>' : k.crate(11, 35, W - 22, ch, '', { c: a === 'run' ? '#6F93B8' : '#B3C2D4' });
        s += v ? O.chip(W / 2, 35 + ch / 2, v, h, { a: 'middle', c: f.tone && f.tone[v] }) : bad ? '' : '<rect x="' + (W / 2 - 24) + '" y="' + (35 + ch / 2 - 22) + '" width="48" height="44" rx="10" fill="#fff"/>' + k.known(f.app || 'container', W / 2, 35 + ch / 2, 34);
        return s + tx(x0, H - 11, word[a], 20, 0, 600, bad ? '#8E3A26' : a === 'run' ? INK : MUT) + (bad ? cross : a === 'run' ? tick : ring)(x0 + tw + 16, H - 18, '#8DA3C4') + '</g>'; }).join('') + k.known('pod', 21, 18, 24) + tx(39, 25, p.n, 20) + '</g></g></g>'; }).join(''), KP(o));
  };
  O.podsLife = function (id, start, moves) { return function (n, mv) {
    var c = cut(n, start, moves), st = c[0], K0 = c[1], P = PO[id], i, U = [0, -14], G = [0, 26], Z = [0, 0], one = P.keys[0], end = K0.length ? K0[K0.length - 1][1] : st;
    for (i = 0; i < P.n; i++) (function (i) {
      var on = st[i] !== '.', last = st[i], K = [[0, on ? Z : U, on ? 1 : 0]], T = 0, IN = [], first = on ? last : one;
      if (!mv || !K0.length) { k.see(id + i, end[i] !== '.'); O.pick(id + i + '-', P.keys, false, end[i] === '.' ? one : end[i]); return; }
      K0.forEach(function (w) { var q = w[1][i], a = Math.max(w[0], T); if (q === last) return;
        if (last === '.') { K.push([a, U, 0], [a + 130, [0, -12], 1, E], [a + 560, Z, 1]); T = a + 560; } else if (q === '.') { K.push([a, Z, 1, E], [a + 420, G, 0], [a + 421, U, 0]); T = a + 421; }
        if (q !== '.') { if (last === '.' && !IN.length && !on) first = q; IN.push([a, q]); } last = q; });
      if (K.length > 1) k.fly(id + i, mv, K); else k.see(id + i, on);
      O.pick(id + i + '-', P.keys, mv, first, IN);
    })(i); }; };

  // ---- ways between the sides
  O.wire = function (d, tip, o, f) { f = f || {}; return t.ar(d, tip, Object.assign({ now: [] }, o), f.c || k.NAVY, { a: f.a || 0, dash: f.dash, w: f.w || 3.4, k: f.k || 1.35 }); };
  O.run = function (id, d, moves, tile, c) { return { s: k.dot(id, c, tile), go: function (n, mv) { var m = moves.filter(function (q) { return q[0] === n; })[0]; if (mv && m) k.along(id, d, mv, L(n, m[1], 0), m[2] || 800); else k.see(id, 0); } }; };
})();
