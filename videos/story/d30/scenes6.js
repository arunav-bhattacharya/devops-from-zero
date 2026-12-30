/* Steps 21 to 23: when you need it, dos and don'ts, and the airport one more time. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, KP = t.KP, B = t.B, C = k.COL, NAVY = k.NAVY, BIG = 'font-size:26px;font-weight:650';

  S[22] = function () {
    var s = '', X = 146, W = 462, RX = 694, RW = 490, Y = [112, 246, 380], Q = [['java', 'A Java app in a container?', 'For example Cloudbird', '2@app', 'Set a limit', 'And look at MaxHeapSize', 2, '@limit', '@look'], ['service', 'A small service, little load?', 'For example a price list', '3@service', 'No option', 'A quarter is enough', 3, '@no', '@quarter'], ['gradle', 'A build of some minutes?', 'On each laptop and in the CI', '5@build', 'Use the build cache', 'It is worth it', 5, '@cache', '@worth']];
    Q.forEach(function (q, i) { var two = i === 1 ? { off: 4 } : {}; s += k.num(112, Y[i] + 47, i + 1, { on: 0 }) + k.duoI(q[0], X, Y[i], W, q[1], q[2], { on: 0, now: [q[3]] }); if (i) s += part('<path class="rule" d="M96,' + (Y[i] - 20) + ' H1184"/>', KP({ on: 0 }));
      s += t.ar('M' + (X + W + 8) + ',' + (Y[i] + 47) + ' H' + (RX - 22), [RX - 10, Y[i] + 47], { on: q[6], now: [], wait: q[7] }, NAVY, { w: 3 }) + k.duo(RX, Y[i], RW, q[4], q[5], Object.assign({ on: q[6], now: [q[6] + q[7]], wait: q[7] }, two), '#7FA487', {}, Object.assign({ on: q[6], wait: q[8] }, two)); });
    s += k.duo(RX, Y[1], RW, 'Little load: no option, a quarter', 'More load: a percentage, and a load test', { on: 4, now: ['4@percentage'], wait: 0 }, '#7FA487', {}, { on: 4, wait: '@give' });
    s += part('<rect class="hl" x="89" y="507" width="1102" height="112" rx="20"/><rect class="sheet" x="96" y="514" width="1088" height="98" rx="14"/><text class="own" x="126" y="581" style="font-size:46px;font-weight:700;fill:#8E3A26">137</text>' + text(240, 556, 'The same number for other languages', B) + text(240, 590, 'Each container can go over its limit', { c: 'k' }) + k.known('nodejs', 1130, 563, 56) + k.known('python', 1056, 563, 56), KP({ on: 6, now: ['6@same'], wait: '@exit' }));
    return { s: s, dy: 0 };
  };

  S[23] = function () {
    var s = k.dos([
      ['Set a memory limit', 'Or one app can take the memory of all', 2, '@set', '@without'],
      ['Use a percentage', 'The heap follows the limit', 3, '@use', '@follows'],
      ['Read the exit code and OOMKilled', 'The log cannot tell you', 4, '@read', '@cannot']], [
      ['A fixed heap above the limit', 'Java believes it, and cleans up too late', 5, '@fixed', '@believes'],
      ['100 percent for the heap', 'Java itself needs memory too', 6, '@hundred', '@itself'],
      ['The JDK in the image', 'The server only runs the app', 7, '@ship', '@server']]);
    s += k.duoI('java', 652, 120, 532, 'For each Java container', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' });
    return { s: s, dy: 0 };
  };

  S[24] = function () {
    var s = '', d = k.pen30, end = 5;
    // Frank, his phone, the gate, the cage
    s += part('<rect class="sheet" x="96" y="104" width="1088" height="514" rx="18"/><g class="own"><rect x="97" y="520" width="1086" height="97" fill="#E6EBF3"/><path d="M97,520 H1183" stroke="#C6D1E4" stroke-width="2"/>' + [0, 1, 2, 3].map(function (i) { return '<rect x="' + (850 + i * 78) + '" y="130" width="66" height="390" fill="#EAF2FB" stroke="#C6D5EA" stroke-width="2"/>'; }).join('') + '</g>', KP({ on: 0, off: end, now: [] }));
    s += part(k.halo(240, 556, 80, 26) + k.draw('Figure', 240, 556, 4.7, { who: 'cu10', pose: 'phone' }), KP({ on: 0, off: '3@goes', now: ['1@frank', '2@he'] }));
    var phone = function (inner, o) { return part('<rect class="hl" x="405" y="117" width="294" height="490" rx="46"/><g class="own"><rect x="412" y="124" width="280" height="476" rx="40" fill="#22304F"/><rect x="421" y="133" width="262" height="458" rx="32" fill="#FDFDFE"/><rect x="512" y="143" width="80" height="20" rx="10" fill="#22304F"/></g>' + k.known('cloudbird', 452, 194, 34) + text(478, 202, 'Cloudbird', B) + inner, KP(o)); };
    s += phone(text(552, 380, 'Your boarding pass', { a: 'middle', c: 'k' }), { on: 0, off: '2@opens', now: ['1@app'] }) + phone(k.pass30(456, 224, 192, { h: 336, words: 1 }) + k.tick(646, 226), { on: 2, off: end, now: ['2@pass'], wait: '@opens' });
    // the gate with its lamp
    s += part('<g class="own"><rect x="760" y="196" width="26" height="324" rx="6" fill="#5A6884"/><rect x="1010" y="196" width="26" height="324" rx="6" fill="#5A6884"/><rect x="748" y="140" width="300" height="66" rx="12" fill="#1F3A78"/></g><text class="own" x="778" y="183" style="font-size:28px;font-weight:700;fill:#fff">The gate</text><g class="own"><circle cx="1012" cy="173" r="17" fill="#5DB974" stroke="#fff" stroke-width="3"/></g>', KP({ on: 3, off: end, now: ['3@gate'], wait: 0 })) + t.tag('Open for some minutes more', 898, 560, { on: 3, off: end, now: ['3@minutes'], wait: '@few' });
    s += part(k.halo(898, 520, 58, 18) + k.draw('Figure', 898, 522, 3.3, { who: 'cu10', pose: 'phone' }), KP({ on: 3, off: 4, now: ['3@goes'], wait: '@goes+150' })); // he goes through the gate
    s += part('<rect x="728" y="128" width="430" height="466" rx="14" fill="#fff" stroke="#7FA487" stroke-width="2.500"/><g class="own" transform="translate(792 118)">' + k.cage30(d, 0, 26, 'back') + k.balloon30(d, 0, 26, 100, '#8CCBA8', '#2F7D55') + k.cage30(d, 0, 26, 'front') + '<rect x="66" y="176" width="168" height="70" rx="9" fill="#8CCBA8"/></g>' + '<text class="own" x="942" y="322" text-anchor="middle" style="font-size:22px;font-weight:600;fill:#17402C">heap</text><text class="own" x="942" y="354" text-anchor="middle" style="font-size:29px;font-weight:700;fill:#17402C">384 MB</text>' + text(942, 524, 'limit: 512 MB', { a: 'middle', s: BIG }) + text(942, 566, 'Java knows its limit', { a: 'middle', s: 'font-weight:650;fill:#3F7A54' }), KP({ on: 4, off: end, now: ['4@limit'], wait: 0 }));
    // the turn of the viewer
    s += part('<rect x="96" y="104" width="1088" height="514" rx="16" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(130, 160, 'Your turn', { s: 'font-size:34px;font-weight:650' }), KP({ on: 5, wait: 0 }));
    s += k.num(148, 218, 1, { on: 5, wait: '@start' }) + t.txt(182, 226, 'Start your own Java container with a limit, and ask for its largest heap', { on: 5, now: ['5@limit'], wait: '@start' }) + part('<g class="own"><rect x="130" y="256" width="1020" height="136" rx="14" fill="#15171A"/></g><g class="own"><text class="mono" xml:space="preserve" x="156" y="298" style="font-size:22px;fill:#E9EBEE"><tspan fill="#3FD36B">docker</tspan> <tspan fill="#E9CF5E">run</tspan> <tspan fill="#3CCFE0">--rm -m</tspan> 512m \\</text><text class="mono" xml:space="preserve" x="156" y="332" style="font-size:22px;fill:#E9EBEE">    <tspan fill="#3CCFE0">-e</tspan> JAVA_TOOL_OPTIONS=-XX:+PrintFlagsFinal \\</text><text class="mono" xml:space="preserve" x="156" y="366" style="font-size:22px;fill:#E9EBEE">    your-image | <tspan fill="#3FD36B">grep</tspan> <tspan fill="#E9CF5E">\' MaxHeapSize\'</tspan></text><text x="1124" y="366" text-anchor="end" style="font-size:21px;font-weight:600;fill:#A9B0BD">Then stop it with Ctrl+C</text></g>', KP({ on: 5, now: ['5@ask'], wait: '@container' }));
    s += k.num(148, 436, 2, { on: 6, wait: 0 }) + t.txt(182, 444, 'Is this number smaller than the limit?', { on: 6, now: ['6@number'], wait: 0 });
    var bar = function (y, w, c, a, o) { return part('<g class="own"><rect x="400" y="' + y + '" width="' + w + '" height="44" rx="8" fill="' + k.twoTone(c) + '"/></g>' + text(182, y + 31, a, B), KP(o)); };
    s += bar(476, 440, '#2F6FD8', 'The largest heap', { on: 6, now: ['6@number'], wait: '@number' }) + bar(544, 700, '#1F3A78', 'The limit', { on: 6, now: ['6@limit'], wait: '@limit' }) + part('<g class="own"><path d="M1100,470 V594" stroke="#1F3A78" stroke-width="3" stroke-dasharray="8 7"/></g>', KP({ on: 6, now: [], wait: '@limit' }));
    return { s: s, dy: 0 };
  };
})();
