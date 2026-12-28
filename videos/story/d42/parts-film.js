/* What only this film has: the price of a delivery, one colour for each price (4 sand, 6 blue, 5 violet), the ConfigMap as a card with its values, a copy of the shop with the value that it read at its start,
   one large Pod that is open, the gate at the start of a container, the restaurant (steps 4 and 5) and the files of labs/bookshop-shop.
     k.cfg(id, x, y, w, { name, rows: [[key, value or 'P']], vals: [4, 6], z, secret }, o)      a finished part. 'P' = the place of the price; k.cfgTo(id, mv, start, [[ms, 6]]) says which price stands there
     k.shop(id, [{ x, y, n: 'fjmjn' }, ...], { w, h })      gives svg; k.shopTo(id, mv, '44.', [[ms, '44s'], ...]) in EACH go. One letter for each copy:   .  not there     4 5 6  runs with this price     r s t  starts with 4, 5, 6     w  waits, no container
     k.pick(ids, all, mv, start, keys)      one of several drawings with one place stands there */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, t = k.work, part = k.part, KP = t.KP, D = k.tokd, INK = '#1F2A44', POD = '#326CE5', OKC = '#3F8F5F', BADC = '#B4553F', MUT = '#5B6B85', E = 'cubic-bezier(.45,0,.2,1)';
  var tx = k.tx = function (x, y, s, z, a, w, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + z + 'px;font-weight:' + (w || 600) + ';fill:' + (c || INK) + '">' + s + '</text>'; };
  var mono = k.mn = function (x, y, s, z, a, w, c) { return '<text class="mono" xml:space="preserve" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + (z || 21) + 'px;font-weight:' + (w || 500) + ';fill:' + (c || INK) + '">' + s + '</text>'; };
  k.GRN = function (q) { return '<tspan fill="#8FE0AE">' + q + '</tspan>'; }; k.RED = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; };
  k.C = { RED: '#C07F6E', OK: '#7FA487', GR: '#8DA3C4' }; k.PC = { 0: '#66718A', 4: '#B07C3A', 5: '#7A5FB4', 6: '#2F6FD8' };

  // ---- one of several drawings with one place
  k.pick = function (ids, all, mv, start, keys) { var end = keys && keys.length ? keys[keys.length - 1][1] : start; all.forEach(function (q) { var id = ids + q; if (!mv || !keys || !keys.length) { k.see(id, q === end); return; }
      var K = [[0, [0, 0], q === start ? 1 : 0, 'steps(1,end)']]; keys.forEach(function (w) { K.push([w[0], [0, 0], w[1] === q ? 1 : 0, 'steps(1,end)']); }); K.push([keys[keys.length - 1][0] + 20, [0, 0], q === end ? 1 : 0]); k.fly(id, mv, K); }); };
  // go for a step with n sentences: f(sentence, mv)
  k.each42 = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (i) { go[i] = function (mv) { f(i, mv); }; })(i); return go; };

  // ---- the price: a tag with a hole. (x, y) = its middle, h = its height
  k.priceW = function (v, h) { return Math.round(k.tw2(v + ' euros', h * .58, 700) + h * .98); };
  k.price = function (x, y, v, h, c) { var w = k.priceW(v, h), a = x - w / 2, b = y - h / 2, r = h * .2, z = h * .3; return '<g class="own"><path d="M' + (a + z) + ',' + b + ' H' + (a + w - r) + ' a' + r + ',' + r + ' 0 0 1 ' + r + ',' + r + ' V' + (b + h - r) + ' a' + r + ',' + r + ' 0 0 1 ' + -r + ',' + r + ' H' + (a + z) + ' L' + a + ',' + (b + h * .7) + ' V' + (b + h * .3) + ' Z" fill="' + (c || k.PC[v]) + '" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><circle cx="' + (a + h * .31) + '" cy="' + y + '" r="' + h * .1 + '" fill="#fff"/><text x="' + (a + h * .56) + '" y="' + (y + h * .2) + '" style="font-size:' + h * .58 + 'px;font-weight:700;fill:#fff">' + v + ' euros</text></g>'; };
  // the value alone, in quotes, as it stands in the ConfigMap
  k.val = function (x, y, v, h, q) { var s = q === 0 ? String(v) : '"' + v + '"', w = s.length * h * .42 + h * .5; return '<g class="own"><rect x="' + (x - w) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + h * .24 + '" fill="' + k.PC[v] + '"/><text class="mono" x="' + (x - w / 2) + '" y="' + (y + h * .24) + '" text-anchor="middle" style="font-size:' + h * .68 + 'px;font-weight:700;fill:#fff">' + s + '</text></g>'; };

  // ---- the ConfigMap, and the Secret with another edge and a key
  var CV = {};
  k.cfgH = function (o) { var z = o.z || 1; return (58 + (o.rows || [['DELIVERY_PRICE', 'P']]).length * 46 + 8) * z; };
  k.cfg = function (id, x, y, w, o, op) {
    var R = o.rows || [['DELIVERY_PRICE', 'P']], V = o.vals || [4], z = o.z || 1, W = w / z, H = 58 + R.length * 46 + 8, c = o.secret ? '#A0587A' : '#4F7DB8', s; CV[id] = V;
    s = '<rect class="hl" x="-6" y="-6" width="' + (W + 12) + '" height="' + (H + 12) + '" rx="19"/><g class="own"><rect width="' + W + '" height="' + H + '" rx="13" fill="' + (o.pale ? '#F7F9FD' : '#fff') + '" stroke="' + c + '" stroke-width="2.200"' + (o.secret ? ' stroke-dasharray="11 6"' : '') + '/><path d="M1.100,54 V14 a12.900,12.900 0 0 1 12.900,-12.900 H' + (W - 14) + ' a12.900,12.900 0 0 1 12.900,12.900 V54 Z" fill="' + (o.secret ? '#F6E8EF' : '#E3ECF8') + '"/></g>' + k.known(o.secret ? 'secret' : 'configmap', 30, 28, 36) + mono(58, 36, o.name || 'shop-config', 22, 0, 700) + (o.kind ? tx(W - 18, 35, o.kind, 20, 'end', 600, MUT) : '');
    var G = '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')">', more = '', rw = function (r, i) { var cy = 58 + i * 46 + 23; return (i ? '<path d="M16,' + (cy - 23) + ' H' + (W - 16) + '" stroke="#E3E7EF" stroke-width="1.600"/>' : '') + '<rect class="hl" x="6" y="' + (cy - 20) + '" width="' + (W - 12) + '" height="40" rx="9"/>' + mono(18, cy + 7, r[0], 20, 0, 600) + (r[1] === 'P' ? V.map(function (v, j) { return '<g id="' + id + '-' + v + '" opacity="' + (j ? 0 : 1) + '">' + k.val(W - 14, cy, v, 36) + '</g>'; }).join('') : mono(W - 18, cy + 7, r[1], 20, 'end', 500, MUT)); };
    // ro: each row has its own options, so it can come at its word
    R.forEach(function (r, i) { if (o.ro) more += part(G + rw(r, i) + '</g>', KP(Object.assign({ now: [] }, o.ro[i]))); else s += rw(r, i).replace(/<rect class="hl"[^>]*>/, ''); });
    return part(G + s + '</g>', KP(op)) + more;
  };
  k.cfgTo = function (id, mv, start, keys) { k.pick(id + '-', CV[id], mv, start, keys); };
  k.R3 = [['DELIVERY_PRICE', 'P'], ['BASKET_HOST', 'basket'], ['PRICES_URL', 'http://prices']];

  // ---- the copies of the shop: a Pod with its container, and on it the price that it read at its start
  var LV = { 4: 4, 5: 5, 6: 6, r: 4, s: 5, t: 6 }, SH = {};
  var ring = function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="8.500" fill="#fff" stroke="' + c + '" stroke-width="2.400" stroke-dasharray="4.300 3.300"/>'; }, tick = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="' + OKC + '"/><path d="M' + (x - 4.6) + ',' + (y + .4) + ' l3.400,3.500 l6,-7" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>'; };
  k.shop = function (id, list, o) {
    o = o || {}; var W = o.w || 172, H = o.h || 172, use = o.use || ['4', '5', '6', 'r', 's', 't', 'w']; SH[id] = { n: list.length, use: use };
    return list.map(function (p, i) {
      var one = function (q, j) { var w = q === 'w', st = LV[q] && isNaN(+q), word = w ? 'Waits' : st ? 'Starts' : 'Runs', ch = H - 34 - 38, th = Math.min(46, ch - 14), tw = k.tw2(word, 20, 600), x0 = (W - tw - 26) / 2, s;
        while (!w && k.priceW(LV[q], th) > W - 30) th -= 1;
        s = '<g id="' + id + i + '-' + q + '" opacity="' + (j ? 0 : 1) + '"><rect x="1.100" y="1.100" width="' + (W - 2.2) + '" height="' + (H - 2.2) + '" rx="13" fill="' + (w ? '#FBF0EC' : '#EEF4FF') + '" stroke="' + (w ? BADC : POD) + '" stroke-width="2.200"/>';
        s += w ? '<rect x="11" y="35" width="' + (W - 22) + '" height="' + ch + '" rx="9" fill="#fff" stroke="' + BADC + '" stroke-width="2" stroke-dasharray="7 6"/>' + tx(W / 2, 35 + ch / 2 + 7, 'No container', 20, 'middle', 600, '#8E3A26') : k.crate(11, 35, W - 22, ch, '', { c: st ? '#A9BBD0' : '#6F93B8' }) + k.price(W / 2, 35 + ch / 2, LV[q], th);
        return s + tx(x0, H - 12, word, 20, 0, 600, w ? '#8E3A26' : st ? MUT : INK) + (w || st ? ring : tick)(x0 + tw + 16, H - 19, w ? BADC : '#8DA3C4') + '</g>'; };
      return '<g id="' + id + i + '"><g transform="translate(' + p.x + ' ' + p.y + ')"><g class="own">' + use.map(one).join('') + k.known('pod', 21, 18, 24) + tx(39, 25, p.n, 20) + '</g></g></g>'; }).join('');
  };
  k.shopTo = function (id, mv, start, keys) {
    keys = keys || []; var end = keys.length ? keys[keys.length - 1][1] : start, i, U = [0, -14], G = [0, 26], O = [0, 0], S = SH[id], one = S.use[0];
    for (i = 0; i < S.n; i++) (function (i) {
      var on = start[i] !== '.', last = start[i], K = [[0, on ? O : U, on ? 1 : 0]], T = 0, IN = [], first = on ? last : one;
      if (!mv || !keys.length) { k.see(id + i, end[i] !== '.'); k.pick(id + i + '-', S.use, false, end[i] === '.' ? one : end[i]); return; }
      keys.forEach(function (w) { var q = w[1][i], a = Math.max(w[0], T); if (q === last) return;
        if (last === '.') { K.push([a, U, 0], [a + 130, [0, -12], 1, E], [a + 560, O, 1]); T = a + 560; } else if (q === '.') { K.push([a, O, 1, E], [a + 420, G, 0], [a + 421, U, 0]); T = a + 421; }
        if (q !== '.') { if (last === '.' && !IN.length) first = q; IN.push([a, q]); } last = q; });
      if (K.length > 1) k.fly(id + i, mv, K); else k.see(id + i, on);
      k.pick(id + i + '-', S.use, mv, first, IN);
    })(i);
  };
  k.hole42 = function (x, y, w, h, o) { return part('<rect class="own" x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="13" fill="#fff" fill-opacity=".5" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="7 7"/>', KP(o)); };

  // ---- a variable as a tag: NAME=value. vals: the values that can stand in it, k.envTo changes them. (x, y) = its left end, middle of its height; 46 high
  k.envW = function (key, v, z) { return Math.round((key.length + 1 + String(v).length) * (z || 22) * .605 + 54); };
  k.env = function (id, x, y, key, vals, o, f) { f = f || {}; var z = f.z || 22, h = f.h || 46, w = k.envW(key, vals[0], z); EV[id] = vals; var g = z * .605, c = f.c || function (v) { return k.PC[v] || '#5B6B85'; };
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - h / 2 - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="15"/>' + vals.map(function (v, i) { return '<g id="' + id + '-' + v + '" opacity="' + (i ? 0 : 1) + '"><g class="own"><path d="M' + (x + 13) + ',' + (y - h / 2) + ' H' + (x + w - 9) + ' a9,9 0 0 1 9,9 V' + (y + h / 2 - 9) + ' a9,9 0 0 1 -9,9 H' + (x + 13) + ' L' + x + ',' + (y + h * .2) + ' V' + (y - h * .2) + ' Z" fill="#fff" stroke="' + c(v) + '" stroke-width="2.600" stroke-linejoin="round"/><circle cx="' + (x + 16) + '" cy="' + y + '" r="4.600" fill="' + c(v) + '"/></g>' + mono(x + 32, y + z * .34, key + '=', z, 0, 600) + mono(x + 32 + (key.length + 1) * g, y + z * .34, v, z, 0, 700, c(v)) + '</g>'; }).join(''), KP(o)); };
  var EV = {}; k.envTo = function (id, mv, start, keys) { k.pick(id + '-', EV[id], mv, start, keys); };
  // the page of the shop: Delivery: 4 euros
  k.pageTo = function (id, mv, start, keys) { k.pick(id + '-', EV[id], mv, start, keys); };
  k.page42 = function (id, x, y, w, vals, o, f) { f = f || {}; var h = f.h || 92; EV[id] = vals; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="18"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + k.known('bookshop', x + 32, y + h / 2, 38) + tx(x + 62, y + h / 2 - 8, f.head || 'Page of the shop', 20, 0, 600, MUT) + vals.map(function (v, i) { return '<g id="' + id + '-' + v + '" opacity="' + (i ? 0 : 1) + '">' + tx(x + 62, y + h / 2 + 22, 'Delivery: ' + v + ' euros', 25, 0, 700, k.PC[v]) + '</g>'; }).join(''), KP(o)); };
  // one Pod, large and open, with an open container in it
  k.open42 = function (x, y, w, h, name, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="25"/>' + k.podOpen(x, y, w, h, name, { state: f.state }) + '<g class="own"><rect x="' + (x + 18) + '" y="' + (y + 54) + '" width="' + (w - 36) + '" height="' + (h - 72) + '" rx="13" fill="#fff" stroke="#4E7598" stroke-width="2.200"/><g transform="translate(' + (x + 18) + ' ' + (y + 54) + ')">' + k.crate(0, 0, w - 36, 48, '', { c: '#6F93B8' }) + '</g></g>' + '<rect class="own" x="' + (x + w / 2 - 132) + '" y="' + (y + 62) + '" width="264" height="32" rx="8" fill="#fff"/>' + k.known('container', x + w / 2 - 112, y + 78, 24) + mono(x + w / 2 - 92, y + 85, f.image || 'bookshop:1.4', 20, 0, 650), KP(o)); };
  // a file in the container: its name and its text
  k.fileTo = k.pageTo; k.file42 = function (id, x, y, w, name, vals, o) { EV[id] = vals; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="54" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="10"/>' + k.known('document', x + 26, y + 22, 28) + mono(x + 48, y + 29, name, 20, 0, 600) + vals.map(function (v, i) { return '<g id="' + id + '-' + v + '" opacity="' + (i ? 0 : 1) + '">' + (k.PC[v] ? k.val(x + w - 10, y + 22, v, 32, 0) : mono(x + w - 16, y + 29, v, 20, 'end', 500, MUT)) + '</g>'; }).join(''), KP(o)); };
  // a card with one line, h high (52)
  k.one = function (x, y, w, icon, s, o, f) { f = f || {}; var h = f.h || 52, z = f.z || 23, p = icon ? h + 4 : 22; if (k.tw2(s, z, 650) + p + 14 > w) throw new Error('card too narrow: ' + s + ', it needs ' + Math.ceil(k.tw2(s, z, 650) + p + 14)); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="17"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + (icon ? k.known(icon, x + h / 2 + 3, y + h / 2, h * .66, f.i) : '') + tx(x + p, y + h / 2 + z * .35, s, z, 0, 650, f.c), KP(o)); };
  // a white field with nothing in it
  k.field = function (x, y, w, h, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="23"/><rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="17" fill="' + (f.c || '#fff') + '" stroke="' + (f.s || '#C3D1E8') + '" stroke-width="2"' + (f.dash ? ' stroke-dasharray="9 8"' : '') + '/>', KP(o)); };
  // the gate on the way to a container: (x, y) = the middle of the way. k.gateTo(id, mv, 'c' | 'o', keys)
  k.gate = function (id, x, y, o) { var post = function (d) { return '<rect x="' + (x + d - 7) + '" y="' + (y - 62) + '" width="14" height="124" rx="5" fill="#8896AE" stroke="#5F6F8C" stroke-width="1.600"/>'; }; return part('<g class="own">' + post(0) + '<g id="' + id + '-c"><rect x="' + (x - 13) + '" y="' + (y - 40) + '" width="26" height="80" rx="7" fill="' + BADC + '" stroke="#fff" stroke-width="2"/><path d="M' + (x - 6) + ',' + (y - 6) + ' l12,12 m0,-12 l-12,12" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/></g><g id="' + id + '-o" opacity="0"><rect x="' + (x - 9) + '" y="' + (y - 40) + '" width="18" height="80" fill="#F4F7FC"/><path d="M' + (x - 7) + ',' + (y - 40) + ' l-34,-22 M' + (x - 7) + ',' + (y + 40) + ' l-34,22" stroke="' + OKC + '" stroke-width="9" stroke-linecap="round"/></g></g>', KP(o)); };
  k.gateTo = function (id, mv, start, keys) { k.pick(id + '-', ['c', 'o'], mv, start, keys); };
  k.lock = function (x, y, z, c) { return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')"><path d="M-9,-3 v-8 a9,9 0 0 1 18,0 v8" fill="none" stroke="#46536C" stroke-width="4" stroke-linecap="round"/><rect x="-16" y="-4" width="32" height="25" rx="6" fill="' + (c || '#46536C') + '"/><circle cy="7" r="3.400" fill="#fff"/><path d="M0,8 v6" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>'; };

  // ---- the files
  var y = function (a, b) { return D.k(a) + ':' + (b ? ' ' + b : ''); }; k.Y = y;
  k.FCFG = function (v, name) { return [y('apiVersion', D.s('v1')), y('kind', D.s('ConfigMap')), y('metadata'), '  ' + y('name', D.s(name || 'shop-config')), y('data'), '  ' + y('DELIVERY_PRICE', D.s('"' + (v || 4) + '"')), '  ' + y('BASKET_HOST', D.s('basket')), '  ' + y('PRICES_URL', D.s('http://prices'))]; };
  // the lines 20 to 26 of bookshop.yaml
  k.FSHOP = function (name) { return ['        - ' + y('name', D.s('shop')), '          ' + y('image', D.s('bookshop:1.4')), '          ' + y('envFrom'), '            - ' + y('configMapRef'), '                ' + y('name', D.s(name || 'shop-config')), '            - ' + y('secretRef'), '                ' + y('name', D.s('shop-payment'))]; };

  // ---- the restaurant. (x, y) = the middle of the floor
  var ln = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }, word = function (x, y, s, z, c, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + z + 'px;font-weight:700;fill:' + c + '">' + s + '</text>'; };
  K.SoupRoom = function (x, y) { var U = 118, V = 70, H = 104, g = P.r(-100, 14, 98, 56, '#B99A78', { s: 1, rx: 2 }) + P.r(-96, 18, 90, 48, '#33415F', { rx: 1 }) + P.r(30, 22, 62, 40, '#D6E2F0', { s: 1, rx: 1 }) + ln('M61,22 v40', '#F7F5F1', 2.2), s = P.room(x, y, U, V, H, P.T.sage, g, P.r(-52, 26, 70, 34, '#D6E2F0', { s: 1, rx: 1 }) + ln('M-17,26 v34', '#F7F5F1', 2.2), null); var a = Q(x, y, 98, 50); return s + P.plant(a[0], a[1]); };
  K.SoupBoard = function (x, y, o) { return '<g transform="' + P.onU(x, y, 70, 104) + '">' + word(-90, 51, 'Soup', 25, '#fff') + word(-11, 52, o.v, 28, o.v === 6 ? '#A9D8FF' : '#F3D9A8', 'end') + '</g>'; };
  K.SoupOffice = function (x, y) { var U = 70, V = 52, H = 104, g = P.r(-52, 18, 46, 40, '#EAF0F8', { s: 1, rx: 1 }) + ln('M-46,28 h34 M-46,36 h26 M-46,44 h30', '#A9B9D6', 2.2), s = P.room(x, y, U, V, H, P.T.sky || P.T.sage, g, P.r(-34, 24, 44, 32, '#D6E2F0', { s: 1, rx: 1 }), null); return s; };
  K.SoupDesk = function (x, y) { return P.shadow(x, y, -40, 40, -18, 18) + P.box(x, y, -38, -34, -16, 16, 0, 26, P.OAK) + P.box(x, y, 34, 38, -16, 16, 0, 26, P.OAK) + P.box(x, y, -42, 42, -19, 19, 26, 30, P.OAK); };
})();
