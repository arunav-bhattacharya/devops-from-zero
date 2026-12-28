/* Steps 16 to 20: the way out, a place for each part, the standby, the locks. The lines of the terminals are real (redo/brief/runs/d12/film.log) */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, C = k.CLOUD, V = k.cloudView, OK = '#3F8F5F', BAD = '#B4553F', D = k.tokd, T20 = 'font-size:20px;font-weight:600', E = 'cubic-bezier(.45,0,.2,1)';
  var each = function (n, f) { var go = {}, i; for (i = 0; i <= n; i++) (function (j) { go[j] = function (mv) { f(j, mv); }; })(i); return go; };
  var GR = function (q) { return '<tspan fill="#7FD3A2">' + q + '</tspan>'; }, RD = function (q) { return '<tspan fill="#FFA79C">' + q + '</tspan>'; };
  // the camera goes at one word from one view to the next: list = [[sentence, word, view], ...]
  var camGo = function (id, first, list) { return function (n, mv) { var v = first, m = null; list.forEach(function (q) { if (q[0] < n) v = q[2]; if (q[0] === n) m = q; }); if (m && mv) { var u = Math.max(20, L(n, m[1], 0)); k.cam(id, mv, [[0, v], [u, v], [u + 1000, m[2]]]); } else k.cam(id, false, [[0, m ? m[2] : v]]); }; };
  k.camGo = camGo;

  // step 20: the gateway changes the address of the sender, and keeps a note
  S[16] = function () {
    var s = '', m = '', PUB = '198.51.100.7', PRI = '10.0.11.5', big = function (o) { return Object.assign({ on: 3, wait: 0 }, o); };
    var mono = function (x, y, q, z, a, c) { return '<text class="mono" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '" style="font-size:' + (z || 20) + 'px' + (c ? ';fill:' + c : '') + '">' + q + '</text>'; };
    m += k.cloudFree('puba', { on: 0 }) + k.cloudFree('pubb', { on: 0 }) + k.cloudFree('priva', { on: 0, off: '2@app' }) + k.cloudFree('privb', { on: 0, off: '2@app' });
    m += t.ar('M640,224 V417 H470 V424', [470, 430], { on: 1, off: 2, now: [], wait: '@connection' }, BAD, { a: 90 }) + t.no(470, 446, { on: 1, off: 2, wait: '@outside' }) + t.tag('No connection from outside', 640, 510, { on: 1, off: 2, now: [], wait: '@outside' });
    m += t.ar('M156,462 V430', [156, 418], { on: 2, now: [], wait: '@out' }, k.NAVY, { a: -90 }) + t.ar('M1124,462 V430', [1124, 418], { on: 2, now: [], wait: '@out' }, k.NAVY, { a: -90 }) + t.tag('How does it get an update?', 640, 580, { on: 2, now: [], wait: '@update' });
    s += k.cloudMap('v16n', { internet: 1, region: 1, zones: 1, vpc: 1, igw: 1, puba: 1, pubb: 1, priva: { on: 0, now: ['1@private'] }, privb: { on: 0, now: ['1@private'] }, server: { on: 2, now: ['2@app'], wait: '@app' } }, { more: m });
    // from near: the app, the gateway, the internet
    s += part(k.cloudFrame([84, 100, 776, 546], 20, '#EEF3FB', '#326CE5', 2.6) + text(110, 132, 'Network of Kate', { s: 'font-size:22px;font-weight:700' }), KP(big())) + part(k.cloudFrame([104, 148, 344, 300], 14, '#ECEAF8', '#948EC6', 2) + text(124, 180, 'private-a', { s: 'font-size:22px;font-weight:650' }), KP(big())) + part(k.cloudFrame([492, 148, 348, 300], 14, '#E2F2F6', '#6FA9B8', 2) + text(512, 180, 'public-a', { s: 'font-size:22px;font-weight:650' }), KP(big({ now: ['4@public'] }))) + part(k.cloudFrame([896, 100, 300, 546], 20, '#F7F9FD', '#A9B9D6', 2) + k.known('cloud', 932, 132, 38) + text(960, 140, 'Internet', { s: 'font-size:22px;font-weight:700' }), KP(big({ now: ['3@internet'] })));
    s += part('<rect class="hl" x="118" y="194" width="316" height="122" rx="22"/><g transform="translate(124 200)">' + k.rack(304, 110, '', 'App') + '</g><rect class="own" x="146" y="252" width="260" height="44" rx="10" fill="#fff" stroke="#7657B8" stroke-width="2"/>' + mono(276, 283, PRI, 27, 'middle'), KP(big({ now: ['3@address', '6@app'] })));
    s += part('<rect class="hl" x="910" y="164" width="272" height="96" rx="20"/><g transform="translate(916 170)">' + k.rack(260, 84, '', 'Updates') + '</g>', KP(big({ now: ['3@answer'] })));
    s += part('<rect class="hl" x="546" y="188" width="240" height="138" rx="24"/>' + k.known('nat', 666, 234, 78) + text(666, 312, 'NAT gateway', { a: 'middle', s: 'font-size:25px;font-weight:700' }), KP({ on: 4, now: ['4@gateway', '5@it', '6@gateway'], wait: '@gateway' })) + part('<rect class="hl" x="530" y="324" width="272" height="56" rx="14"/><rect class="own" x="536" y="330" width="260" height="44" rx="10" fill="#E3F1E8" stroke="' + OK + '" stroke-width="2.400"/>' + mono(666, 361, PUB, 27, 'middle'), KP({ on: 4, now: ['4@address', '5@address'], wait: '@public#2' }));
    var pk = function (id, a, q, c) { return '<g id="' + id + '">' + part('<g class="own"><rect x="-134" y="-25" width="268" height="50" rx="10" fill="#fff" stroke="' + c + '" stroke-width="2.800" filter="url(#lift)"/></g>' + text(-118, 8, a, { c: 'k', s: 'font-size:21px;font-weight:600' }) + mono(118, 8, q, 21, 'end', c), KP({ on: 3 })) + '</g>'; };
    s += part(k.xmark(1046, 384) + text(1046, 432, 'No way to it', { a: 'middle', s: 'font-size:26px;font-weight:650;fill:' + BAD }), KP({ on: 3, off: 4, now: [], wait: '@find' }));
    // the note of the gateway
    s += part('<rect class="hl" x="98" y="466" width="748" height="78" rx="18"/><rect x="104" y="472" width="736" height="66" rx="13" fill="#FFF8DF" stroke="#D8B24A" stroke-width="1.800"/>' + k.known('document', 144, 505, 42, { c: '#B0832A' }) + text(178, 514, 'Note:', { s: 'font-size:24px;font-weight:700' }) + mono(250, 514, PRI, 24) + text(392, 514, 'asked the update server', { s: 'font-size:23px;font-weight:600' }), KP({ on: 5, now: ['5@notes', '6@note'], wait: '@notes' })) + part(k.tick(808, 505), KP({ on: 6, off: 7, now: [], wait: '@note' }));
    s += part('<rect class="hl" x="910" y="516" width="272" height="96" rx="20"/><g transform="translate(916 522)">' + k.rack(260, 84, 'x', 'Stranger') + '</g>', KP({ on: 7, now: ['7@stranger'], wait: 0 })) + part(k.xmark(560, 590) + text(586, 599, 'No note: thrown away', { s: 'font-size:24px;font-weight:650;fill:' + BAD }), KP({ on: 7, off: 8, now: [], wait: '@no' }));
    s += part('<rect class="hl" x="98" y="556" width="748" height="76" rx="18"/><rect class="sheet" x="104" y="562" width="736" height="64" rx="13"/>' + text(132, 604, 'NAT', { s: 'font-size:30px;font-weight:700;fill:#2E5FB4' }) + text(214, 602, 'network address translation', { s: 'font-size:26px;font-weight:600' }), KP({ on: 8, now: ['8@nat'], wait: '@network' }));
    s += pk('p16a', 'to:', PRI, BAD) + pk('p16b', 'from:', PRI, '#7657B8') + pk('p16c', 'from:', PUB, OK) + pk('p16d', 'to:', PUB, OK) + pk('p16e', 'to:', PRI, '#7657B8') + pk('p16f', 'to:', PUB, '#7A879E');
    var Y = 412, A = [276, Y], M = [666, Y], Z = [1046, 306], go = function (id, mv, at, p, q, stay) { k.fly(id, mv, [[0, p, 0], [at, p, 0], [at + 150, p, 1], [at + 1050, q, 1], [at + 1250, q, stay ? 1 : 0]]); };
    return { s: s, dy: 0, go: each(8, function (n, mv) { k.cam('v16n', false, [[0, null]]); k.see('v16nall', n < 3); 'abcdef'.split('').forEach(function (c) { k.see('p16' + c, 0); });
      if (n === 3) { if (mv) go('p16a', mv, L(3, '@answer', 0), Z, [1046, 336], 1); else k.fly('p16a', false, [[0, [1046, 336], 1]]); }
      if (n === 5) { if (mv) { go('p16b', mv, L(5, '@takes', 0), A, M); go('p16c', mv, Math.max(L(5, '@sender', 0), L(5, '@takes', 0) + 1300), M, Z, 1); } else k.fly('p16c', false, [[0, Z, 1]]); }
      if (n === 6) { if (mv) { go('p16d', mv, L(6, '@answer', 0), Z, M); go('p16e', mv, Math.max(L(6, '@gives', 0), L(6, '@answer', 0) + 1300), M, A, 1); } else k.fly('p16e', false, [[0, A, 1]]); }
      if (n === 7) { if (mv) go('p16f', mv, L(7, '@message', 0), [1046, 480], M, 0); } }) };
  };

  // step 17: one gateway for the two zones, then one for each
  S[17] = function () {
    k.dir = 'practice-desk-network';
    var s = '', m = '', W = 1112, y = function (i) { return 424 + i * 32; };
    m += k.cloudFree('pubb', { on: 0, off: 2 });
    ['nata', 'outa'].forEach(function (n) { m += k.cloudWay(n, { on: 0, off: '1@loss', now: [] }, OK) + k.cloudWay(n, { on: 2, now: [], wait: '@two' }, OK); }); ['natb', 'outb'].forEach(function (n) { m += k.cloudWay(n, { on: 2, now: [], wait: '@two' }, OK); });
    m += k.cloudWay('out0', { on: 0, off: '3@writes', now: [] }, OK) + k.cloudWay('natshare', { on: 1, off: '1@loss', now: [], wait: '@share' }, OK) + k.cloudWay('natshare', { on: 1, off: 2, now: [], wait: '@loss' }, BAD) + t.no(800, 417, { on: 1, off: 2, wait: '@closes' });
    s += k.cloudMap('v17', { internet: 1, region: 1, zones: 1, vpc: 1, igw: 1, pub: { on: 0, now: ['2@public'] }, priv: 1, server: 1, nata: { on: 0, now: ['1@one', '2@two'] }, natb: { on: 2, now: ['2@two'], wait: '@two' }, darka: { on: 1, off: 2, wait: '@loss' } }, { more: m });
    s += t.tag('Private-b has no way out', 910, 590, { on: 1, off: 2, now: [], wait: '@both' });
    // the script
    s += t.term(84, 352, W, 286, 'Terminal', { on: 3, now: [], wait: '@writes' }) + t.cmd(96, y(0), W - 24, '$ python3 subnet_plan.py', { on: 3, now: ['3@runs'], wait: '@runs' });
    [['network    10.0.0.0/16  65536 addresses'], ['public-a   10.0.1.0/24   zone a  251 free  ', 'public', '@public'], ['public-b   10.0.2.0/24   zone b  251 free  ', 'public', '@public#2'], ['private-a  10.0.11.0/24  zone a  251 free  ', 'private', '@private', 1], ['private-b  10.0.12.0/24  zone b  251 free  ', 'private', '@private#2', 1], [GR('plan OK')]].forEach(function (q, i) { s += t.cmd(96, y(i + 1), 700, q[0] + (q[1] ? '<tspan fill="#7CC4F2">' + q[1] + '</tspan>' : ''), { on: 4, now: q[2] ? ['4' + q[2]].concat(q[3] ? ['5@private'] : []) : [], wait: 0 }); });
    s += part('<rect class="sheet" x="860" y="452" width="312" height="150" rx="14"/>' + text(884, 490, 'Plan of the ways out', B) + k.known('gateway', 900, 526, 30, {}) + text(926, 533, 'public: the gateway', { s: T20 }) + k.known('nat', 900, 570, 30, {}) + text(926, 577, 'private: its NAT', { s: T20 }), KP({ on: 3, off: 5, wait: '@four' }));
    s += k.duo(860, 452, 312, 'Private', 'Out: yes. In: no', { on: 5, now: ['5@way'], wait: '@private' }, OK);
    var cam = camGo('v17', null, [[3, '@writes', V.top]]);
    return { s: s, dy: 0, go: each(5, function (n, mv) { cam(n, mv); }) };
  };

  // step 18: the load balancer, the old places, and one word that changes
  S[18] = function () {
    k.dir = 'practice-desk-network';
    var s = '', m = '', y = function (i) { return 386 + i * 31; }, W = 760;
    m += k.cloudFree('priva', { on: 0, off: '4@copies' }) + k.cloudFree('privb', { on: 0, off: '4@copies' });
    m += t.tag('Where does each part go?', 640, 417, { on: 1, off: 2, now: [], wait: '@place' });
    m += k.cloudWay('in0', { on: 2, now: [], wait: '@request' }) + k.cloudWay('ina', { on: 2, now: ['3@internet'], wait: '@request' }) + k.cloudWay('inb', { on: 2, now: ['3@internet'], wait: '@request' });
    [[136, 468], [968, 468]].forEach(function (q, i) { m += part('<rect class="own" x="' + q[0] + '" y="' + q[1] + '" width="176" height="78" rx="10" fill="#fff" fill-opacity=".7" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="8 7"/>' + text(q[0] + 88, q[1] + 46, 'App copy ?', { a: 'middle', s: T20 }), KP({ on: 4, off: 5, now: [], wait: L(4, '@copies', 0) + i * 200 })); });
    s += k.cloudMap('v14', { internet: 1, region: 1, zones: 1, vpc: 1, igw: 1, pub: { on: 0, now: ['3@public'] }, priv: { on: 0, now: ['4@private'] }, nat: 1, lb: { on: 2, now: ['2@load'], wait: '@load' }, appa: { on: 5, wait: '@old' }, app2: { on: 5, now: ['7@copy'], wait: '@old+250' }, db: { on: 5, wait: '@places' } }, { more: m });
    // the script and the plan
    s += t.term(84, 314, W, 214, 'Terminal', { on: 5, now: [], wait: '@writes' }) + t.cmd(96, y(0), W - 24, '$ python3 subnet_plan.py | tail -4', { on: 5, now: ['5@runs', '8@runs'], wait: '@runs' });
    [['app: private-a, private-a', { on: 5, now: ['5@lines'], wait: '@tail' }], ['database: private-a', { on: 5, now: ['5@lines'], wait: '@tail' }], [RD('ONE ZONE: app'), { on: 5, now: ['6@app'], wait: '@tail' }, 1], [RD('ONE ZONE: database'), { on: 5, now: ['6@database'], wait: '@tail' }, 1]].forEach(function (q, i) { s += t.cmd(96, y(i + 1), W - 24, q[0], Object.assign({ off: 8 }, q[1]), q[2]); });
    [['load balancer: public-a, public-b'], ['app: private-a, ' + GR('private-b')], ['database: private-a'], [RD('ONE ZONE: database'), 1]].forEach(function (q, i) { s += t.cmd(96, y(i + 1), W - 24, q[0], { on: 8, now: q[1] ? ['8@database'] : [], wait: '@now' }, q[1]); });
    s += t.ide(84, 542, W, 96, 'plan.json', { on: 5, now: ['7@changes'], wait: '@plan' });
    var app = function (a, b) { return D.f('"app"') + ': [' + D.s('"private-a"') + ', ' + (b ? '<tspan fill="#7FD3A2">"' + a + '"</tspan>' : D.s('"' + a + '"')) + '],'; };
    s += t.src(96, 610, W - 24, 15, app('private-a'), { on: 5, off: '7@word', now: [], wait: '@plan' }) + t.src(96, 610, W - 24, 15, app('private-b', 1), { on: 7, now: ['7@second'], wait: '@word' }, 'new');
    s += k.duo(864, 330, 332, 'Two parts, one zone', 'Five hours with no app', { on: 6, off: '7@changes', now: [], wait: '@zone' }, '#C07F6E', {}, { on: 6, off: '7@changes', wait: '@five' });
    s += k.duo(864, 330, 332, 'App: two zones', 'One word in the plan', { on: 7, now: [], wait: '@goes' }, OK) + k.duo(864, 448, 332, 'Database: one zone', 'Still one fault', { on: 8, now: [], wait: '@database' }, '#C07F6E');
    var cam = camGo('v14', null, [[5, '@writes', V.priv]]);
    return { s: s, dy: 0, go: each(8, function (n, mv) { cam(n, mv); if (n === 7 && mv) { var u = L(7, '@copy', 0); k.fly('v14app2', mv, [[0, [0, 0], 1], [u, [0, 0], 1, E], [u + 380, [50, 100], 1, E], [u + 1050, [560, 100], 1, E], [u + 1450, [646, 0], 1]]); } else k.fly('v14app2', false, [[0, [n > 6 ? 646 : 0, 0], 1]]); }) };
  };

  // step 19: each change goes to the two databases; the standby takes over
  S[19] = function () {
    k.dir = 'practice-desk-network';
    var s = '', m = '', y = function (i) { return 386 + i * 31; }, W = 760;
    m += k.cloudWay('dba', { on: 4, off: '5@fails', now: [], wait: '@talks' }) + k.cloudWay('dbb', { on: 4, off: '5@fails', now: [], wait: '@talks' }) + k.cloudWay('copy', { on: 3, off: '5@fails', now: [], wait: '@change' }, OK) + k.cloudWay('sba', { on: 5, off: '7@runs', now: [], wait: '@new' }, OK) + k.cloudWay('sbb', { on: 5, off: '7@runs', now: [], wait: '@new' }, OK);
    m += k.cloudWay('dba', { on: 1, off: '1@lost', now: [], wait: '@copies' }) + k.cloudWay('dbb', { on: 1, off: '1@lost', now: [], wait: '@copies' }) + k.cloudWay('dba', { on: 1, off: 2, now: [], wait: '@lost' }, BAD) + k.cloudWay('dbb', { on: 1, off: 2, now: [], wait: '@lost' }, BAD);
    m += t.tag('Waits', 720, 598, { on: 4, off: 5, now: [], wait: '@waits' }) + t.tag('Two copies of the app, no patient file', 640, 592, { on: 1, off: 2, now: [], wait: '@nothing' });
    m += t.tag('In most cases 1 to 2 minutes', 910, 598, { on: 6, off: 7, now: ['6@minutes'], wait: '@takes' });
    m += k.dot('c15a', '#B0757C', 'document') + k.dot('c15b', '#B0757C', 'document') + t.ok(312, 470, { on: 3, off: 4, wait: '@files' });
    s += k.cloudMap('v15', { internet: 1, region: 1, zones: 1, vpc: 1, igw: 1, pub: 1, priva: 1, privb: { on: 0, now: ['2@private'] }, nat: 1, lb: 1, app: { on: 0, now: ['1@app', '4@app'] }, db: [{ on: 0, off: '1@lost', now: ['1@database'] }, { on: 2, off: '5@fails', now: ['2@database', '4@first'], wait: 0 }, { on: 7, wait: '@adds' }], dbdead: [{ on: 1, off: 2, wait: '@lost' }, { on: 5, off: '7@adds', wait: '@fails' }],
      sb: [{ on: 2, off: '5@new', now: ['2@standby', '3@standby', '4@standby'], wait: '@second' }, { on: 7, now: [], wait: '@adds' }], sb1: { on: 5, off: '7@adds', now: ['5@database'], wait: '@new' } }, { more: m });
    s += t.term(84, 314, W, 214, 'Terminal', { on: 7, now: [], wait: '@adds' }) + t.cmd(96, y(0), W - 24, '$ python3 subnet_plan.py | tail -4', { on: 7, now: ['7@runs'], wait: '@runs' });
    [['load balancer: public-a, public-b'], ['app: private-a, private-b'], ['database: private-a, ' + GR('private-b')], [GR('plan OK'), 1]].forEach(function (q, i) { s += t.cmd(96, y(i + 1), W - 24, q[0], { on: 7, now: q[1] ? ['7@plan'] : [], wait: '@says' }); });
    s += t.ide(84, 542, W, 96, 'plan.json', { on: 7, now: [], wait: '@adds' }) + t.src(96, 610, W - 24, 16, D.f('"database"') + ': [' + D.s('"private-a"') + ', <tspan fill="#7FD3A2">"private-b"</tspan>]', { on: 7, now: ['7@adds'], wait: '@adds' }, 'new');
    s += k.duo(864, 330, 332, 'App: two zones', 'Two copies work', { on: 7, now: [], wait: '@says' }, OK) + k.duo(864, 448, 332, 'Database: two zones', 'One works, one waits', { on: 7, now: [], wait: '@plan' }, OK);
    var cam = camGo('v15', null, [[7, 0, V.priv]]);
    return { s: s, dy: 0, go: each(7, function (n, mv) { cam(n, mv); k.see('c15a', 0); k.see('c15b', 0); if (n === 3 && mv) { var u = L(3, '@change', 0); k.along('c15a', 'M224,507 H560', mv, u, 800); k.along('c15b', 'M560,500 H720', mv, u + 900, 700); } }) };
  };

  // step 20: all lines, then the three locks, and only three ways stay
  S[20] = function () {
    var s = '', m = '', u = '', P = [C.lba, C.lbb, [224, 507], [1056, 507], C.db, C.sb], i, j, o = { on: 1, off: '4@takes', wait: '@each' }, O2 = function (n, w, d) { return { on: n, now: [], wait: L(n, w, 0) + (d || 0) }; };
    for (i = 0; i < 6; i++) for (j = i + 1; j < 6; j++) u += '<path d="M' + P[i] + ' L' + P[j] + '"/>';
    u = part('<g class="own" fill="none" stroke="#7A8AA8" stroke-width="2.200" stroke-dasharray="3 6" stroke-linecap="round">' + u + '</g>' + '<g class="own" fill="#E2F2F6"><rect x="214" y="334" width="136" height="32" rx="8"/><rect x="930" y="334" width="136" height="32" rx="8"/></g>', KP(o));
    // the locks: the load balancer, the app, the database
    var R = { lb: [142, 312, 214, 76], app: [126, 461, 196, 92], db: [509, 459, 102, 112] }, mir = function (r) { return [1280 - r[0] - r[2], r[1], r[2], r[3]]; }, cx = function (r) { return r[0] + r[2] / 2; };
    [['lb', '443 from all', 4, '@internet', 340, 0], ['app', '8000 from the load balancer', 5, '@only', 592, 26], ['db', '5432 from the app', 6, '@only', 592, 0]].forEach(function (q, i) { [R[q[0]], mir(R[q[0]])].forEach(function (r, b) {
      var X = q[0] === 'lb' ? (b ? 1280 - 438 : 438) : cx(r) + (b ? -1 : 1) * (q[0] === 'app' ? 40 : -40), Y = q[0] === 'lb' ? 350 : q[4]; m += k.cloudLock(r, q[1], X, Y, O2(2, '@lock', i * 260 + b * 120), { on: q[2], now: [], wait: q[3] }, { lb: ['br', 'bl'], app: ['tl', 'tr'], db: ['tr', 'tl'] }[q[0]][b]); }); });
    m += k.cloudWay('in0', { on: 4, now: [], wait: '@takes' }, OK);
    [['ina', 4, '@requests'], ['inb', 4, '@requests'], ['appa', 5, '@requests'], ['appb', 5, '@requests'], ['dba', 6, '@requests'], ['dbb', 6, '@requests']].forEach(function (q) { m += k.cloudWay(q[0], { on: q[1], now: [], wait: q[2] }, OK); });
    m += k.dot('g16a') + k.dot('g16b') + k.dot('g16c');
    m += t.ar('M178,380 V417 H500 V480 H504', [512, 480], { on: 8, now: [], wait: '@reach' }, BAD) + t.no(500, 446, { on: 8, wait: '@cannot' });
    s += k.cloudMap('v16', { internet: 1, region: 1, zones: 1, vpc: 1, igw: 1, pub: 1, priv: 1, lb: { on: 0, now: ['4@load'] }, app: { on: 0, now: ['5@app'] }, db: { on: 0, now: ['6@database'] }, sb: 1 }, { under: u, more: m });
    s += t.tag('Who has a reason?', 640, 417, { on: 1, off: 2, now: [], wait: '@reason' }) + t.tag('All others stay out', 640, 417, { on: 3, off: 4, now: [], wait: '@stay' });
    return { s: s, dy: 0, go: each(8, function (n, mv) { k.cam('v16', false, [[0, null]]); ['a', 'b', 'c'].forEach(function (q) { k.see('g16' + q, 0); }); if (n === 7 && mv) { var w = L(7, '@answer', 0); k.along('g16a', 'M520,507 H314', mv, w, 600); k.along('g16b', 'M178,466 V376', mv, w + 700, 500); k.along('g16c', 'M178,318 V231 H626 V200', mv, w + 1300, 800); } }) };
  };
})();
