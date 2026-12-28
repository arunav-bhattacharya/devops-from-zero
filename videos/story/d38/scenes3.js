/* Step 15: the map. The full cluster in one picture with three parts: ask, decide, work. Each thing comes at its word, at the place that a pale outline kept free for it.
   The way of the customers goes below the control plane, so the last sentence is easy to see: it stops, and the shop stays open. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, NAVY = k.NAVY;
  var ZA = [84, 108, 184, 412], ZD = [288, 108, 436, 412], ZW = [744, 108, 440, 412], NX = 760, NW = 408, NH = 166, NY = [164, 342], IN = [56, 162, 262, 350];
  var name = function (x, y, s) { return text(x, y, s, { a: 'middle', s: 'font-size:22px;font-weight:650' }); }, job = function (x, y, s) { return text(x, y, s, { a: 'middle', c: 'k', s: 'font-size:20px' }); };
  S[15] = function () {
    var s = '', late = [];
    // one part of the map: a soft field with its number and its word
    [[ZA, 1, 'Ask', '#F4F7FC', '@ask', '2@you'], [ZD, 2, 'Decide', '#F4F3FB', '@decide', '3@control'], [ZW, 3, 'Work', '#F1F6FA', '@work', '5@nodes']].forEach(function (z) { var r = z[0], o = { on: 1, wait: z[4], now: ['1' + z[4], z[5]] };
      s += part('<rect class="hl" x="' + (r[0] - 6) + '" y="' + (r[1] - 6) + '" width="' + (r[2] + 12) + '" height="' + (r[3] + 12) + '" rx="26"/><rect class="own" x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="20" fill="' + z[3] + '" stroke="#B9C6DF" stroke-width="1.6"/>' + text(r[0] + 54, r[1] + 34, z[2], t.B), KP(o)) + k.num(r[0] + 30, r[1] + 26, z[1], Object.assign({}, o, { now: [] })); });
    // the free places: a pale outline until the thing has its word
    var hole = function (x, y, z, on, wait, from) { s += part('<rect class="own" x="' + (x - z / 2) + '" y="' + (y - z / 2) + '" width="' + z + '" height="' + z + '" rx="' + z * .24 + '" fill="#fff" fill-opacity=".7" stroke="#A9B9D6" stroke-width="1.6" stroke-dasharray="6 6"/>', KP({ on: from ? 1 : 0, off: on + wait, wait: from })); };
    var API = [392, 246], ETCD = [392, 414], CON = [628, 204], SCH = [628, 402];
    hole(API[0], API[1], 76, 2, '@api'); hole(ETCD[0], ETCD[1], 64, 3, '@etcd'); hole(CON[0], CON[1], 64, 3, '@controllers'); hole(SCH[0], SCH[1], 64, 4, '@scheduler');
    // ask: Sam and his command
    s += t.who('Sam', 176, 246, .95, { on: 0, now: ['2@you'] }) + t.chip(98, 366, 156, '$ kubectl', { on: 2, now: ['2@command'], wait: '@command' }) + t.txt(176, 410, 'Your command', { on: 2, wait: '@command' }, { a: 'middle', s: 'font-size:20px' });
    // decide: the control plane and its four programs
    var thing = function (id, p, z, a, b, o, w2) { s += part('<rect class="hl" x="' + (p[0] - z / 2 - 7) + '" y="' + (p[1] - z / 2 - 7) + '" width="' + (z + 14) + '" height="' + (z + 14) + '" rx="' + (z * .24 + 7) + '"/>' + k.known(id, p[0], p[1], z) + name(p[0], p[1] + z / 2 + 25, a), KP(o)) + part(job(p[0], p[1] + z / 2 + 49, b), KP({ on: o.on, wait: w2 })); };
    s += part(k.known('control-plane', 558, 134, 32) + text(582, 142, 'Control plane', { s: 'font-size:20px;font-weight:600' }), KP({ on: 3, now: ['3@control'], wait: '@control' }));
    thing('api', API, 76, 'API server', 'The one door', { on: 2, now: ['2@api'], wait: '@api' }, '@door');
    thing('etcd', ETCD, 64, 'etcd', 'Keeps the plan', { on: 3, now: ['3@etcd'], wait: '@etcd' }, '@keeps');
    thing('controller', CON, 64, 'Controllers', 'Compare', { on: 3, now: ['3@controllers'], wait: '@controllers' }, '@compare');
    thing('scheduler', SCH, 64, 'Scheduler', 'Picks a node', { on: 4, now: ['4@scheduler'], wait: '@scheduler' }, '@picks');
    s += t.ar('M262,366 C318,366 290,250 334,250', [346, 250], { on: 2, now: ['2@goes'], wait: '@goes' }, NAVY) + t.ar('M392,342 V364', [392, 376], { on: 3, now: ['3@etcd'], wait: '@etcd' }, NAVY, { a: 90 });
    s += t.ar('M590,204 C520,204 510,232 450,232', [438, 232], { on: 3, now: ['3@compare'], wait: '@compare' }, NAVY, { a: 180 }) + t.ar('M590,402 C520,402 524,276 450,276', [438, 276], { on: 4, now: ['4@picks'], wait: '@picks' }, NAVY, { a: 180 });
    // work: two nodes, each with its kubelet, its network rules and its Pods
    var tile = function (n, i, id, a, o, state) { var x = NX + IN[i], y = NY[n] + 78; return part('<rect class="hl" x="' + (x - 31) + '" y="' + (y - 31) + '" width="62" height="62" rx="18"/>' + k.known(id, x, y, 50, { state: state }) + text(x, y + 43, a, { a: 'middle', s: 'font-size:20px;font-weight:600' }), KP(o)); };
    [0, 1].forEach(function (n) { (n ? [0, 1, 2] : [0, 1, 2, 3]).forEach(function (i) { late.push([NX + IN[i], NY[n] + 78, i]); }); });
    [0, 1].forEach(function (n) {
      s += part('<g transform="translate(' + NX + ' ' + NY[n] + ')">' + k.rack(NW, NH, '', 'Node ' + (n + 1)) + '</g>', KP({ on: 1, wait: '@work+200' }));
      s += tile(n, 0, 'kubelet', 'kubelet', { on: 5, now: ['5@kubelet'], wait: L(5, '@kubelet', 0) + n * 160 }) + tile(n, 1, 'k-proxy', 'kube-proxy', { on: 6, now: ['6@network'], wait: L(6, '@network', 0) + n * 160 }) + part(job(NX + IN[1], NY[n] + 142, 'Network rules'), KP({ on: 6, wait: L(6, '@rules', 0) + n * 160 }));
      (n ? [2] : [2, 3]).forEach(function (i, j) { s += tile(n, i, 'pod', 'Pod', { on: 5, now: ['5@containers', '6@pod'], wait: L(5, '@containers', 0) + (n * 2 + j) * 140 }) + part(k.known('pod', NX + IN[i], NY[n] + 78, 50, { state: 'new' }), KP({ on: 7, now: [], wait: '@shop' })); });
    });
    s += t.ar('M784,242 C736,242 752,334 690,334 H640 C540,334 540,254 450,254', [438, 254], { on: 5, now: ['5@kubelet'], wait: '@kubelet+300' }, NAVY, { a: 180 }) + part('<path d="M784,420 C736,420 752,334 690,334" fill="none" stroke="' + NAVY + '" stroke-width="2.400" stroke-linecap="round"/>', KP({ on: 5, wait: '@kubelet+300' }));
    late.forEach(function (q) { hole(q[0], q[1], 50, q[2] === 1 ? 6 : 5, q[2] === 1 ? '@network' : q[2] ? '@containers' : '@kubelet', '@work+200'); });
    // below: the image comes from its store, and the customers come to a Pod
    s += part('<rect class="hl" x="1049" y="541" width="62" height="62" rx="18"/>' + k.known('image', 1080, 572, 50) + text(1116, 567, 'Image', { s: 'font-size:20px;font-weight:600' }) + text(1116, 591, 'registry', { s: 'font-size:20px' }), KP({ on: 5, now: ['5@image'], wait: '@image' })) + t.ar('M1080,540 V522', [1080, 510], { on: 5, now: ['5@image'], wait: '@image' }, NAVY, { a: -90 });
    s += part('<rect class="hl" x="145" y="535" width="62" height="62" rx="18"/>' + k.known('phone', 176, 566, 50) + text(176, 620, 'Customers', { a: 'middle', s: 'font-size:22px;font-weight:650' }), KP({ on: 6, now: ['6@customers'], wait: '@customers' }));
    s += t.ar('M214,574 H886 C914,574 922,566 922,544 V522', [922, 510], { on: 6, now: ['6@requests', '7@open'], wait: '@different' }, '#3F8F5F', { a: -90 }) + t.txt(520, 562, 'Requests to the shop', { on: 6, wait: '@requests' }, { a: 'middle', s: 'font-size:20px' });
    // the control plane stops
    s += part('<rect class="own" x="' + (ZD[0] + 2) + '" y="' + (ZD[1] + 44) + '" width="' + (ZD[2] - 4) + '" height="' + (ZD[3] - 48) + '" rx="18" fill="#F6F0EE" fill-opacity=".78"/>', KP({ on: 7, wait: '@stops' }));
    s += part(text(392, 188, 'Stopped', { a: 'middle', c: 'badt', s: 'font-size:22px;font-weight:650' }), KP({ on: 7, now: [], wait: '@stops' }));
    s += t.tag('No repairs', 572, 328, { on: 7, now: [], wait: '@stops' }) + part(label(1010, 131, 'The shop stays open'), { on: 7, now: [], wait: '@shop' });
    // what moves: the command, the plan, and the requests of the customers. When the control plane stops, only the customers go on
    s += k.dot('v12a') + k.dot('v12b') + [0, 1, 2, 3, 4, 5].map(function (q) { return k.dot('v12c' + q, '#3F8F5F'); }).join('');
    var go = {}, WAY = 'M214,574 H886 C914,574 922,566 922,544 V516';
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { ['a', 'b', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5'].forEach(function (q) { k.see('v12' + q, 0); }); if (!mv) return;
      if (n === 2) k.along('v12a', 'M262,366 C318,366 290,250 340,250', mv, L(2, '@goes', 0) + 500, 900);
      if (n === 3) k.along('v12b', 'M392,350 V372', mv, L(3, '@keeps', 0) + 200, 700);
      if (n === 6) [0, 1, 2].forEach(function (q) { k.along('v12c' + q, WAY, mv, L(6, '@requests', 0) - 300 + q * 380, 1500); });
      if (n === 7) [3, 4, 5].forEach(function (q) { k.along('v12c' + q, WAY, mv, L(7, '@shop', 0) - 200 + (q - 3) * 380, 1400); }); }; });
    return { s: s, dy: 0, go: go };
  };
})();
