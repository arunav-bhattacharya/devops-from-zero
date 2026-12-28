/* The look of Nailbox, the shop app of the films d17 to d22. It is shared ("shared" in videos/story/cv.json), first made for d20: each film has the same shop, the same containers and the same volume.
   o = the options of part() (on, off, wait, now). (x, y) = the upper left corner if nothing else is said.

   k.known('nailbox', x, y, size)      the sign of the app: a nail above an open box, white on ochre. Also as sign: 'nailbox' in k.crate, t.win, t.block, k.duoI
   k.NB                                 the colours: app (ochre), vol (violet, the volume and all that is joined with it), net (the container network)
   k.nbCrate(x, y, w, h, name, sign, f)      a container that is open at the side: its name on the upper rail, a white inside. A drawing, not yet a part. f.state: 'off' (stopped), 'dead', 'new'
   k.nbBox(id, x, y, w, h, name, sign, o, f) the same as a part with an id, so that it can move. f.inner = more drawing in it
   k.nbApp(x, y, name, sign, z)         the program in a container: its tile and its name below. (x, y) = the middle of the tile
   k.nbDir(x, y, w, h, name, on)        a folder in a container, its name in the font of the code. on = 1: the volume is mounted there, so it has the colour of the volume
   k.nbVolume(x, y, w, h, name, f)      a volume: a round store, 212 high in the big picture, with a window for the paper. f.state: 'dead', 'ghost' (an empty place)
   k.nbPipe(d, o)                       the mount: a violet pipe between a volume and a folder
   k.nbOrder(id, x, y, o, f)            one order as a small paper, 96 x 66: number and thing. f.n, f.t: other words; f.z: size; f.bad: clay. (x, y) = its middle
   k.nbBook(x, y, z, f)                 all orders as a book, 1,042 on its cover. (x, y) = its middle; f.c: 'bad' | 'ok'
   k.nbBin(x, y, w, h, side)            the bin for old containers: a wire basket, side 'back' first, then the thing in it, then 'front'. (x, y) = the middle of its foot
   k.nbOld(id, x, y, w, h, sign, word, o)    an old container in the bin, (x, y) = its middle
   k.nbPage(T, b, version)              the first line of the page of the shop on the phone of the opening (tools T of k.scr)
   k.nbPhone(x, y, w, h, o, rows)       the shop on a phone in a later step: rows = [[words, value, o, 'ok' | 'bad'], ...]
   k.nbPhoneRow(x, y, w, i, words, value, o, kind)      one row of this page alone, for a row that changes
   k.W20                                the places of the big picture (steps 10 to 19 and 22): NET, NAIL, REDIS, VOL, and the points where an order stands: P.laptop, P.nail, P.redis, P.data, P.vol */
(function () {
  var k = KIT, t = k.work, part = k.part, text = k.text, KP = t.KP, T20 = 'font-size:20px;font-weight:600';
  k.known.add('nailbox', 'Nailbox', '#B07A1F', '<g transform="scale(.66) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8.600 2.500h6.800M12 2.500v9.200"/><path d="M10.700 11.700h2.600L12 14.400z" fill="#fff" stroke-width="1"/><path d="M3 12.500v7.200a1.800 1.800 0 0 0 1.800 1.800h14.400a1.800 1.800 0 0 0 1.800-1.800v-7.200"/><path d="M3 12.500l3.200-2.600M21 12.500l-3.200-2.600"/></g>');
  var C = k.NB = { app: '#B07A1F', vol: '#7456A8', volL: '#ECE8F8', volE: '#A99CD8', net: '#4F74B8', netF: '#F0F5FD' };
  var f1 = function (v) { return Math.round(v * 10) / 10; };

  k.nbCrate = function (x, y, w, h, name, sign, f) {
    f = f || {}; var tw = k.tw2(name, 22, 650), ic = sign ? 34 : 0, pw = tw + ic + 28, dead = f.state === 'dead' || f.state === 'off', T = f.top || 46;
    return k.crate(x, y, w, h, '', { state: f.state, c: f.c }) + '<g class="own"><rect x="' + (x + 18) + '" y="' + (y + 9) + '" width="' + f1(pw) + '" height="' + (T - 14) + '" rx="7" fill="#fff"/>' + (sign ? k.known(sign, x + 37, y + 9 + (T - 14) / 2, 25) : '') + '<text x="' + (x + 32 + ic) + '" y="' + (y + 9 + (T - 14) / 2 + 7.5) + '" style="font-size:22px;font-weight:650;fill:' + (f.state === 'dead' ? '#8E3A26' : '#1F2A44') + '">' + name + '</text>'
      + '<rect x="' + (x + 12) + '" y="' + (y + T) + '" width="' + (w - 24) + '" height="' + (h - T - 14) + '" rx="9" fill="' + (dead ? '#F1F3F7' : '#FBFDFF') + '" stroke="#0B1B3A" stroke-opacity=".22" stroke-width="1.400"/></g>';
  };
  k.nbBox = function (id, x, y, w, h, name, sign, o, f) { return part('<g' + (id ? ' id="' + id + '"' : '') + ' style="transform-origin:' + f1(x + w / 2) + 'px ' + f1(y + h / 2) + 'px"><rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="16"/>' + k.nbCrate(x, y, w, h, name, sign, f) + (f && f.inner || '') + '</g>', KP(o)); };
  k.nbApp = function (x, y, name, sign, z, f) { z = z || 60; return k.known(sign, x, y, z, f) + (name ? text(x, y + z / 2 + 25, name, { a: 'middle', s: T20 }) : ''); };
  k.nbDir = function (x, y, w, h, name, on) {
    var c = on ? [C.volL, C.vol, '#CFC6EE'] : ['#F1F4F9', '#8794AE', '#DDE4EF'], tw = name.length * 12.2 + 26;
    return '<g class="own"><path d="M' + x + ',' + (y + 40) + ' V' + (y + 9) + ' a9,9 0 0 1 9,-9 H' + (x + tw - 12) + ' q7,0 9,6 l3,8 q2,5 8,5 H' + (x + w - 9) + ' a9,9 0 0 1 9,9 V' + (y + 40) + ' Z" fill="' + c[2] + '" stroke="' + c[1] + '" stroke-width="1.600"/><rect x="' + x + '" y="' + (y + 29) + '" width="' + w + '" height="' + (h - 29) + '" rx="9" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.600"/></g><text class="mono" x="' + (x + 12) + '" y="' + (y + 21.5) + '" style="font-size:20px;font-weight:600">' + name + '</text>';
  };
  k.nbVolume = function (x, y, w, h, name, f) {
    f = f || {}; var ry = f.ry || 20, c = f.state === 'dead' ? '#A8705F' : C.vol, body = 'M' + x + ',' + (y + ry) + ' V' + (y + h - ry) + ' a' + w / 2 + ',' + ry + ' 0 0 0 ' + w + ',0 V' + (y + ry), wx = x + 26, wy = y + ry * 2 + 40, wh = h - ry * 3 - 52;
    if (f.state === 'ghost') return '<g class="own"><path d="' + body + ' a' + w / 2 + ',' + ry + ' 0 0 0 ' + -w + ',0 a' + w / 2 + ',' + ry + ' 0 0 0 ' + w + ',0" fill="#fff" fill-opacity=".6" stroke="' + C.volE + '" stroke-width="1.800" stroke-dasharray="8 7"/></g>';
    return '<g class="own"><path d="' + body + ' Z" fill="' + k.twoTone(c) + '"/><ellipse cx="' + (x + w / 2) + '" cy="' + (y + ry) + '" rx="' + w / 2 + '" ry="' + ry + '" fill="' + (f.state === 'dead' ? '#D8B3A8' : '#B9ADE4') + '"/><ellipse cx="' + (x + w / 2) + '" cy="' + (y + ry) + '" rx="' + (w / 2 - 9) + '" ry="' + (ry - 5) + '" fill="' + (f.state === 'dead' ? '#C08D7F' : '#9384CF') + '"/><rect x="' + wx + '" y="' + wy + '" width="' + (w - 52) + '" height="' + wh + '" rx="10" fill="#fff"/><text' + (f.plain ? '' : ' class="mono"') + ' x="' + (x + w / 2) + '" y="' + (y + ry * 2 + 27) + '" text-anchor="middle" style="font-size:' + (f.fs || 22) + 'px;font-weight:600;fill:#fff">' + name + '</text></g>';
  };
  k.nbVolumeWindow = function (x, y, w, h, f) { var ry = f && f.ry || 20; return [x + w / 2, y + ry * 2 + 40 + (h - ry * 3 - 52) / 2]; };      // the middle of its window
  k.nbPipe = function (d, o) { return k.pipe(d, C.vol, o, { w: 26 }); };
  k.nbSlip = function (f) {
    f = f || {}; var z = f.z || 1, c = f.bad ? ['#FBEDE8', '#B4553F'] : ['#fff', '#2C4273'];
    return '<g class="own" transform="scale(' + z + ')"><path d="M-48,-33 H34 l14,14 V33 H-48 Z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2" stroke-linejoin="round"/><path d="M34,-33 v14 h14" fill="none" stroke="' + c[1] + '" stroke-width="2" stroke-linejoin="round"/><text x="-38" y="-5" style="font-size:25px;font-weight:700;fill:#1F2A44">' + (f.n || '1042') + '</text><text x="-39" y="20" style="font-size:20px;font-weight:600;fill:#34456B">' + (f.t || 'hammer') + '</text></g>';
  };
  k.nbOrder = function (id, x, y, o, f) { return part('<g transform="translate(' + x + ' ' + y + ')"><g' + (id ? ' id="' + id + '"' : '') + '>' + k.nbSlip(f) + '</g></g>', KP(o)); };
  k.nbBook = function (x, y, z, f) {
    f = f || {}; z = z || 1; var c = f.c === 'bad' ? ['#B4553F', '#8E3A26'] : f.c === 'ok' ? ['#3F8F5F', '#2B6B49'] : ['#2E5FB4', '#1F437F'];
    return '<g class="own" transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-52,-52 H46 a8,8 0 0 1 8,8 V52 H-44 a8,8 0 0 1 -8,-8 Z" fill="' + c[1] + '"/><path d="M-46,44 H50 V54 H-44 q-8,-4 -2,-10" fill="#fff" stroke="' + c[1] + '" stroke-width="1.600"/><rect x="-52" y="-56" width="102" height="100" rx="7" fill="' + c[0] + '"/><path d="M-38,-56 V44" stroke="' + c[1] + '" stroke-width="3"/><rect x="-29" y="-36" width="70" height="58" rx="5" fill="#fff"/><text x="6" y="-11" text-anchor="middle" style="font-size:' + 20 / Math.min(1, z) + 'px;font-weight:600;fill:#34456B">Orders</text><text x="6" y="14" text-anchor="middle" style="font-size:25px;font-weight:700;fill:#1F2A44">1,042</text></g>';
  };
  // the bin has a back part with its wires and a front part with its rim: draw the back, then the thing in it, then the front. So no wire goes over a word
  k.nbBin = function (x, y, w, h, side) {
    var a = w / 2, b = w * .4, i, s = '', n = Math.max(5, Math.round(w / 24));
    for (i = 1; i < n; i++) { var q = -1 + 2 * i / n; s += 'M' + f1(x + a * q) + ',' + (y - h) + ' L' + f1(x + b * q) + ',' + y + ' '; }
    for (i = 1; i < 4; i++) { var u = i / 4, r = a - (a - b) * u; s += 'M' + f1(x - r) + ',' + f1(y - h + h * u) + ' H' + f1(x + r) + ' '; }
    if (side === 'back') return '<g class="own"><path d="M' + (x - a) + ',' + (y - h) + ' H' + (x + a) + ' L' + (x + b) + ',' + y + ' H' + (x - b) + ' Z" fill="#E6EBF3"/><path d="' + s + '" stroke="#6E7F9E" stroke-opacity=".5" stroke-width="1.700"/></g>';
    return '<g class="own"><path d="M' + (x - a) + ',' + (y - h) + ' L' + (x - b) + ',' + y + ' H' + (x + b) + ' L' + (x + a) + ',' + (y - h) + '" fill="none" stroke="#5A6884" stroke-width="3" stroke-linejoin="round"/><rect x="' + (x - a - 7) + '" y="' + (y - h - 7) + '" width="' + (w + 14) + '" height="12" rx="6" fill="#5A6884"/></g>';
  };
  // an old container in the bin: small, so only its sign and one word stand on it, in a size that one can read
  k.nbOld = function (id, x, y, w, h, sign, word, o) { return part('<g id="' + id + '">' + k.crate(x - w / 2, y - h / 2, w, h, '') + '<g class="own"><rect x="' + (x - w / 2 + 14) + '" y="' + (y - h / 2 + 14) + '" width="' + (w - 28) + '" height="' + (h - 28) + '" rx="8" fill="#fff"/></g>' + (word ? k.known(sign, x - w / 2 + 40, y, 36) + text(x + 22, y + 8, word, { a: 'middle', s: 'font-size:22px;font-weight:700' }) : k.known(sign, x, y, Math.min(w, h) - 34)) + '</g>', KP(Object.assign({ now: [] }, o))); };
  // the page of the shop on the phone of the opening. b = the free box in the phone
  k.nbPage = function (T, b, id, version) { return T.g(id, T.row(b.x + 2, b.y - 2, 30, 'Nailbox ' + version, 21, { b: 1, c: T.MUT })); };
  k.nbPhoneRow = function (x, y, w, i, a, v, o, kind) {      // one row of this page, i = its number from 0
    var b = Math.round(w * .036), X = x + b + 14, Wi = w - 2 * b - 28, Y = y + b + 100 + i * 60, c = kind === 'ok' ? ['#E3F1EA', '#7FB59B', '#1F5B3E'] : kind === 'bad' ? ['#F6E4DE', '#CF8F7C', '#A03E28'] : ['#F3F6FB', '#A9B9D6', '#1F2A44'];
    return part('<g class="own"><rect x="' + X + '" y="' + Y + '" width="' + Wi + '" height="52" rx="12" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.400"/></g>' + text(X + 16, Y + 34, a, { s: 'font-size:22px;font-weight:600;fill:' + c[2] }) + text(X + Wi - 16, Y + 34, v, { a: 'end', s: 'font-size:24px;font-weight:700;fill:' + c[2] }), KP(o));
  };
  k.nbPhone = function (x, y, w, h, o, rows) { return t.phone(x, y, w, o, { h: h, name: 'Nailbox', input: 0 }) + rows.map(function (r, i) { return k.nbPhoneRow(x, y, w, i, r[0], r[1], r[2], r[3]); }).join(''); };

  // ---- the big picture: the same places in each step
  var NAIL = [238, 420, 290, 212], REDIS = [574, 420, 290, 212], VOL = [946, 416, 238, 220];
  k.W20 = { NET: [212, 372, 678, 272], NAIL: NAIL, REDIS: REDIS, VOL: VOL, DIR: [REDIS[0] + 142, REDIS[1] + 62, 130, 124], P: { laptop: [134, 440], nail: [446, 534], rail: 397, redis: [646, 534], data: [REDIS[0] + 207, 558], vol: k.nbVolumeWindow(VOL[0], VOL[1], VOL[2], VOL[3]) } };
  var W = k.W20;
  // the parts of the big picture. id: a word of this step, so that no id is there two times
  k.w20 = {      // the parts: k.w20.net(o, { half: 1 }), .plug(x, o), .addr('172.24.0.2', o), .nail(id, o), .redis(id, o), .vol(id, o, { state, note: 'Empty' }), .pipe(o), .hole(box, words, o), .laptop(o)
    // the network: a frame, its name, and a rail to which each container has a plug (k.w20.plug). half = 1: only the database is in it; ghost = 1: only the idea, with no name
    net: function (o, f) { f = f || {}; var n = W.NET, x = f.half ? 556 : n[0], w = n[0] + n[2] - x; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (n[1] - 7) + '" width="' + (w + 14) + '" height="' + (n[3] + 14) + '" rx="26"/><g class="own"><rect x="' + x + '" y="' + n[1] + '" width="' + w + '" height="' + n[3] + '" rx="20" fill="' + C.netF + '" stroke="' + C.net + '" stroke-width="2.400"' + (f.ghost ? ' stroke-dasharray="9 8"' : '') + '/><path d="M' + (f.half ? 600 : 420) + ',397 H662" stroke="' + C.net + '" stroke-width="7" stroke-linecap="round"/></g>' + k.known('network', 690, 397, 28) + (f.ghost ? text(712, 404, 'A network', { s: 'font-size:21px;font-weight:600' }) : '<text class="mono" x="711" y="404" style="font-size:21px;font-weight:600">nailbox-net</text>'), KP(o)); },
    plug: function (x, o) { return part('<g class="own"><path d="M' + x + ',397 V426" stroke="' + C.net + '" stroke-width="7"/><circle cx="' + x + '" cy="397" r="8" fill="#fff" stroke="' + C.net + '" stroke-width="4"/></g>', KP(Object.assign({ now: [] }, o))); },
    addr: function (s, o) { return part('<g class="own"><rect x="' + (REDIS[0] + 146) + '" y="' + (REDIS[1] + 9) + '" width="130" height="32" rx="7" fill="#fff"/></g><text class="mono" x="' + (REDIS[0] + 211) + '" y="' + (REDIS[1] + 32) + '" text-anchor="middle" style="font-size:20px;font-weight:600">' + s + '</text>', KP(o)); },
    nail: function (id, o, f) { f = f || {}; var b = NAIL; return k.nbBox(id, b[0], b[1], b[2], b[3], 'nailbox', 'nailbox', o, Object.assign({ inner: k.nbApp(b[0] + 62, b[1] + 104, 'The app', 'nailbox', 64) }, f)); },
    redis: function (id, o, f) { f = f || {}; var b = REDIS; return k.nbBox(id, b[0], b[1], b[2], b[3], 'redis', 'redis', o, Object.assign({ inner: k.nbApp(b[0] + 72, b[1] + 104, f.word || 'Redis', 'redis', 64, f.state === 'off' ? { state: 'off' } : 0) + k.nbDir(W.DIR[0], W.DIR[1], W.DIR[2], W.DIR[3], '/data', f.data === 0 ? 0 : 1) }, f)); },
    vol: function (id, o, f) { var b = VOL; return part('<g' + (id ? ' id="' + id + '"' : '') + '>' + (f && f.state === 'ghost' ? '' : '<rect class="hl" x="' + (b[0] - 8) + '" y="' + (b[1] - 8) + '" width="' + (b[2] + 16) + '" height="' + (b[3] + 16) + '" rx="24"/>') + k.nbVolume(b[0], b[1], b[2], b[3], f && f.name || 'nailbox-data', f) + (f && f.note ? text(W.P.vol[0], W.P.vol[1] + 8, f.note, { a: 'middle', c: 'k' }) : '') + '</g>', KP(o)); },
    pipe: function (o) { return k.nbPipe('M' + (REDIS[0] + 262) + ',558 H' + (VOL[0] + 8), o); },
    hole: function (b, s, o) { return part('<rect class="own" x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="12" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + (s ? text(b[0] + b[2] / 2, b[1] + b[3] / 2 + 8, s, { a: 'middle', c: 'k' }) : ''), KP(Object.assign({ now: [] }, o))); },
    laptop: function (o) { return part('<rect class="hl" x="84" y="476" width="100" height="142" rx="18"/>' + k.known('laptop', 134, 520, 66) + text(134, 580, 'Laptop', { a: 'middle', s: T20 }) + '<text class="mono" x="134" y="606" text-anchor="middle" style="font-size:20px">:8000</text>', KP(o)); }
  };
})();
