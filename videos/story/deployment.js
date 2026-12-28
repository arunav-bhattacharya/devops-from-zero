/* A Deployment, its ReplicaSets and their Pods, first made for d40. For each film that shows Pods behind something (d41 to d44): copy this file, or load it as a shared file. It needs known.js and lib.js.
   Nothing in it knows the story: names, versions and states come from the scene. Each version has one colour in the full film: k.VER['1.1'].

   THE VERSION
     k.VER                              { '1.1': orange, '1.2': violet }. A film can add one: k.VER['1.3'] = '#2F8487'
     k.verPill(x, y, '1.1', h)          the number of a version on its colour. (x, y) = its middle, h = its height (30). Width: k.verW('1.1', h)

   PODS OF AN APP (smaller than k.pod of cluster.js, with the version on the container and the column READY of kubectl)
     k.pods(id, [{ x, y, v: '1.1', name: '7jrr2' }, ...], { w, h, word })      gives svg; put it into part(...). w = 152, h = 150 (118 or more). word: { R: 'Runs' } = other words in the line below
         Each Pod has one letter as its state:   .  not there      S  starts      R  ready, 1/1 (green tick)      U  runs, but not ready, 0/1 (red ring)      B  1/1, and it does not work: the red words of o.bad ('No basket')
     k.podsTo(id, mv, 'RRR.', [[ms, 'RRRS'], [ms, 'RRRR'], ...])      in EACH go: the state of all Pods before this sentence, and its changes in it. A Pod comes from above and goes down. With mv false the last state stands there
         For signs.txt: each Pod has the words of all its states in it, also the hidden ones, and the program can take a hidden one. So give no sign to 'Ready 0/1' or 'No basket' (they are red already), but to a card beside the Pods
     k.podHole(x, y, w, h)              the dashed place of a Pod

   THE FULL PICTURE
     k.deploy(id, { x, y, w, ph, title, sub, sets: [{ v: '1.1', code: '6f66667cd7', pods: ['7jrr2', 'phvwz', 'qsqpr'], o: {...}, podO: {...} }, ...], o: {...}, places, word, bad })
         gives the finished parts: the Deployment above, a line to each ReplicaSet, in it its Pods and its number. x 96, w 1088. ph = the height of a Pod (150). Full height: 144 + ph. k.deployH(ph)
         o = the options of part() for the Deployment; sets[n].o = for one ReplicaSet and its line (on, wait, now); podO = for its Pods, when they come later than the ReplicaSet.
         code: the code of its template; ['a', 'b'] = two codes, one after the other (k.codeTo). places: 0 = no dashed places
     k.deployTo(id, mv, 'RRR|...', [[ms, 'RRR|...:1'], [ms, 'RRR|S..'], ...])      in EACH go: one group of letters for each ReplicaSet. The number of a ReplicaSet is the number of its Pods; :1 = another number (it wants a Pod that is not there yet)
     k.codeTo(id, set, mv, start, [[ms, 1]])      which code stands in the head of a ReplicaSet
     k.DP[id]                           after k.deploy: dep = [x, y, w, h], set[n] = [x, y, w, h], pod[n][i] = [x, y, w, h], num[n] = the middle of the number, code[n] = [x, y, w, h] of the code */
(function () {
  var k = KIT, t = k.work, part = k.part, KP = t.KP, INK = '#1F2A44', POD = '#326CE5', OKC = '#3F8F5F', BADC = '#B4553F', MUT = '#5B6B85', E = 'cubic-bezier(.45,0,.2,1)';
  var tx = function (x, y, s, z, a, w, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + z + 'px;font-weight:' + (w || 600) + ';fill:' + (c || INK) + '">' + s + '</text>'; };
  k.VER = { '1.1': '#C27A2C', '1.2': '#7A5FB4' }; k.DP = {};
  k.verW = function (v, h) { return Math.round(k.tw2(v, (h || 30) * .72, 700) + (h || 30) * .72); };
  k.verPill = function (x, y, v, h) { h = h || 30; var w = k.verW(v, h); return '<g class="own"><rect x="' + (x - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + h * .28 + '" fill="' + k.VER[v] + '"/><text x="' + x + '" y="' + (y + h * .25) + '" text-anchor="middle" style="font-size:' + h * .72 + 'px;font-weight:700;fill:#fff">' + v + '</text></g>'; };
  k.podHole = function (x, y, w, h) { return '<rect class="own" x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="13" fill="#fff" fill-opacity=".5" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="7 7"/>'; };

  // several drawings with one place: one of them stands there, and it changes at once
  var turn = function (ids, all, mv, start, keys) { var end = keys && keys.length ? keys[keys.length - 1][1] : start; all.forEach(function (q) { var id = ids + q; if (!mv || !keys || !keys.length) { k.see(id, q === end); return; }
      var K = [[0, [0, 0], q === start ? 1 : 0, 'steps(1,end)']]; keys.forEach(function (w) { K.push([w[0], [0, 0], w[1] === q ? 1 : 0, 'steps(1,end)']); }); K.push([keys[keys.length - 1][0] + 20, [0, 0], q === end ? 1 : 0]); k.fly(id, mv, K); }); };
  var L4 = ['S', 'R', 'U', 'B'], N = {};
  k.pods = function (id, list, o) {
    o = o || {}; var W = o.w || 152, H = o.h || 150, word = Object.assign({ S: 'Starts', R: 'Ready 1/1', U: 'Ready 0/1', B: 'Ready 1/1' }, o.word), ch = H - 34 - 40; N[id] = list.length;
    var ring = function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="8.500" fill="#fff" stroke="' + c + '" stroke-width="2.400" stroke-dasharray="4.300 3.300"/>'; }, tick = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="' + OKC + '"/><path d="M' + (x - 4.6) + ',' + (y + .4) + ' l3.400,3.500 l6,-7" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>'; };
    return list.map(function (p, i) {
      var c = k.VER[p.v], pale = k.podPale(c), one = function (q) {
        var tw = k.tw2(word[q], 20, 600), x0 = (W - tw - 26) / 2, s = '<g id="' + id + i + '-' + q + '" opacity="' + (q === 'R' ? 1 : 0) + '">';
        s += '<rect x="1.100" y="1.100" width="' + (W - 2.2) + '" height="' + (H - 2.2) + '" rx="13" fill="' + (q === 'U' || q === 'B' ? '#FBF0EC' : '#EEF4FF') + '" stroke="' + (q === 'U' || q === 'B' ? BADC : POD) + '" stroke-width="2.200"/>' + k.crate(11, 35, W - 22, ch, '', { c: q === 'S' ? pale : c });
        var two = q === 'B', ph = two ? Math.min(ch - 8, 60) : Math.min(ch - 12, 40), vw = two ? Math.min(W - 30, k.tw2(o.bad || 'No basket', 20, 650) + 18) : 70, cy = 35 + ch / 2;
        s += '<rect x="' + (W - vw) / 2 + '" y="' + (cy - ph / 2) + '" width="' + vw + '" height="' + ph + '" rx="8" fill="#fff"/>' + tx(W / 2, two ? cy - 3 : cy + 9, p.v, two ? 22 : 26, 'middle', 750, q === 'S' ? MUT : c) + (two ? tx(W / 2, cy + 20, o.bad || 'No basket', 20, 'middle', 650, '#A03E28') : '');
        return s + tx(x0, H - 12, word[q], 20, 'start', 600, q === 'U' ? '#8E3A26' : q === 'S' ? MUT : INK) + (q === 'R' || q === 'B' ? tick : ring)(x0 + tw + 16, H - 19, q === 'U' ? BADC : '#8DA3C4') + '</g>'; };
      return '<g id="' + id + i + '"><g transform="translate(' + p.x + ' ' + p.y + ')"><g class="own">' + L4.map(one).join('') + k.known('pod', 21, 18, 24) + tx(39, 25, p.name, 20) + '</g></g></g>';
    }).join('');
  };
  k.podPale = function (c) { return '#' + [1, 3, 5].map(function (i) { return Math.round(parseInt(c.substr(i, 2), 16) * .5 + 190 * .5).toString(16).padStart(2, '0'); }).join(''); };
  k.podsTo = function (id, mv, start, keys) {
    keys = keys || []; var end = keys.length ? keys[keys.length - 1][1] : start, i, U = [0, -14], D = [0, 26], O = [0, 0];
    for (i = 0; i < N[id]; i++) { (function (i) {
      var on = start[i] !== '.', last = start[i], K = [[0, on ? O : U, on ? 1 : 0]], T = 0, IN = [], st = on ? last : 'R', first = st;
      if (!mv || !keys.length) { k.see(id + i, end[i] !== '.'); turn(id + i + '-', L4, false, end[i] === '.' ? 'R' : end[i]); return; }
      keys.forEach(function (w) { var q = w[1][i], a = Math.max(w[0], T); if (q === last) return;
        if (last === '.') { K.push([a, U, 0], [a + 130, [0, -12], 1, E], [a + 560, O, 1]); T = a + 560; } else if (q === '.') { K.push([a, O, 1, E], [a + 420, D, 0], [a + 421, U, 0]); T = a + 421; }
        if (q !== '.') { if (last === '.' && !IN.length) first = q; IN.push([a, q]); st = q; } last = q; });
      if (K.length > 1) k.fly(id + i, mv, K); else k.see(id + i, on);
      turn(id + i + '-', L4, mv, first, IN);
    })(i); }
  };

  // ---- the Deployment with its ReplicaSets
  var DH = 62, GAP = 24, HD = 46, PAD = 12, SETS = {}, CODE = {};
  k.deployH = function (ph) { return DH + GAP + HD + (ph || 150) + PAD; };
  k.deploy = function (id, o) {
    var X = o.x || 96, Y = o.y || 112, W = o.w || 1088, ph = o.ph || 150, n = o.sets.length, g = 24, sw = (W - g * (n - 1)) / n, dw = o.dw || 380, dx = X + W / 2 - dw / 2, sy = Y + DH + GAP, sh = HD + ph + PAD, D = k.DP[id] = { dep: [dx, Y, dw, DH], set: [], pod: [], num: [], code: [] }, s = '', P = []; SETS[id] = []; CODE[id] = [];
    o.sets.forEach(function (q, i) {
      var x = X + i * (sw + g), cx = x + sw / 2, so = Object.assign({}, o.o, { now: [] }, q.o), c = k.VER[q.v], m = q.pods.length, pw = Math.min(o.pw || 168, (sw - 2 * 14 - (m - 1) * 10) / m), x0 = x + (sw - m * pw - (m - 1) * 10) / 2, cod = q.code ? [].concat(q.code) : [], vw = k.verW(q.v, 30), hx = x + 50 + k.tw2('ReplicaSet', 21, 650) + 12;
      D.set.push([x, sy, sw, sh]); D.num.push([x + sw - 30, sy + 24]); D.code.push([hx + vw + 12, sy + 9, cod[0] ? cod[0].length * 12 : 0, 30]); SETS[id].push(m); CODE[id].push(cod.length);
      s += part('<path d="M' + (X + W / 2) + ',' + (Y + DH - 4) + ' V' + (Y + DH + GAP / 2) + ' H' + cx + ' V' + sy + '" fill="none" stroke="#8DA3C4" stroke-width="2.600" stroke-linejoin="round"/>', KP(Object.assign({}, so, { now: [] })));
      s += part('<rect class="hl" x="' + (x - 7) + '" y="' + (sy - 7) + '" width="' + (sw + 14) + '" height="' + (sh + 14) + '" rx="23"/><g class="own"><rect x="' + x + '" y="' + sy + '" width="' + sw + '" height="' + sh + '" rx="16" fill="#F7F9FD" stroke="' + c + '" stroke-width="2.200"/></g>' + k.known('replicaset', x + 28, sy + 24, 30) + tx(x + 50, sy + 31, 'ReplicaSet', 21, 'start', 650) + k.verPill(hx + vw / 2, sy + 24, q.v, 30)
        + cod.map(function (z, j) { return '<g id="' + id + '-c' + i + j + '" opacity="' + (j ? 0 : 1) + '"><text class="mono" x="' + (hx + vw + 12) + '" y="' + (sy + 31) + '" style="font-size:20px;fill:' + MUT + '">' + z + '</text></g>'; }).join('')
        + '<rect class="own" x="' + (x + sw - 52) + '" y="' + (sy + 7) + '" width="40" height="34" rx="9" fill="#fff" stroke="#A9B9D6" stroke-width="1.600"/>' + [0, 1, 2, 3, 4].map(function (z) { return '<g id="' + id + '-n' + i + z + '" opacity="0">' + tx(x + sw - 32, sy + 33, z, 26, 'middle', 750) + '</g>'; }).join('')
        + (o.places === 0 ? '' : q.pods.map(function (_, j) { return k.podHole(x0 + j * (pw + 10), sy + HD, pw, ph); }).join('')), KP(so));
      var list = q.pods.map(function (nm, j) { return { x: x0 + j * (pw + 10), y: sy + HD, v: q.v, name: nm }; }); D.pod.push(list.map(function (z) { return [z.x, z.y, pw, ph]; }));
      P.push(part(k.pods(id + '-p' + i, list, { w: pw, h: ph, word: o.word, bad: o.bad }), KP(Object.assign({}, so, { now: [] }, q.podO))));
    });
    s += part('<rect class="hl" x="' + (dx - 6) + '" y="' + (Y - 6) + '" width="' + (dw + 12) + '" height="' + (DH + 12) + '" rx="18"/><rect class="sheet" x="' + dx + '" y="' + Y + '" width="' + dw + '" height="' + DH + '" rx="13"/>' + k.known('deployment', dx + 34, Y + DH / 2, 42) + tx(dx + 66, Y + 39, (o.title || 'Deployment'), 23, 'start', 700) + tx(dx + dw - 20, Y + 38, o.sub || 'wants 3 copies', 21, 'end', 500), KP(o.o));
    return s + P.join('');
  };
  k.deployTo = function (id, mv, start, keys) {
    var cut = function (st) { return st.split('|').map(function (q) { var a = q.split(':'); return [a[0], a[1] === undefined ? a[0].replace(/\./g, '').length : +a[1]]; }); }, A = cut(start), K = (keys || []).map(function (q) { return [q[0], cut(q[1])]; });
    SETS[id].forEach(function (_, i) { k.podsTo(id + '-p' + i, mv, A[i][0], K.map(function (q) { return [q[0], q[1][i][0]]; })); turn(id + '-n' + i, [0, 1, 2, 3, 4], mv, A[i][1], K.map(function (q) { return [q[0], q[1][i][1]]; })); });
  };
  k.codeTo = function (id, set, mv, start, keys) { var a = [], i; for (i = 0; i < CODE[id][set]; i++) a.push(i); turn(id + '-c' + set, a, mv, start, keys); };
})();
