/* Steps 11 to 17: the service account, the pass, the certificate for one day, mutual TLS, a caller with no certificate, the new kinds, the strict mode. */
(function () {
  var k = KIT, S = k.S, M = k.mesh, X = k.ist, I = k.ident, D = k.tokd, t = k.work, part = k.part, text = k.text, label = k.label, L = k.when, KP = t.KP, B = t.B, o = X.o, c = X.c, each = X.each, tx = M.tx, mo = k.mo, G = X.geo(), ALL = ['checkout', 'newsletter', 'payments'];
  var kv = function (a, b) { return D.k(a) + ': ' + b; };

  S[11] = function () {
    var g = X.row(322), s = '', y2 = 500;
    s += X.file(96, 100, 700, 'shop.yaml', [[15, kv('kind', 'ServiceAccount'), o(2, '@cluster', ['4@account'])], [16, kv('metadata', '{ ' + kv('name', D.s('newsletter')) + ', ' + kv('namespace', 'shop') + ' }'), o(2, '@newsletter', ['2@newsletter', '3@name'])], ['<tspan letter-spacing="-1.6">107</tspan>', '      ' + kv('serviceAccountName', D.s('newsletter')), o(3, '@line', ['3@line', '6@line'])]], o(2, 0));
    s += X.sheet(820, 100, 364, 168, o(4, '@service', ['4@service', '4@name']), k.known('serviceaccount', 862, 142, 46) + text(896, 151, 'Service account', B) + text(844, 200, 'A name for a program,', {}) + text(844, 236, 'not for a person', { c: 'k' }));
    s += X.shop(g, o(0), { px: 1, now: { newsletter: ['1@pod', '3@app'], 'newsletter.pod': ['1@pod'] } });
    ALL.forEach(function (n) { var p = g.pod[n]; s += X.pill(p[0] + p[2] - 9, p[1] + 5, n, n === 'newsletter' ? o(3, '@name', ['3@name']) : o(5, '@' + (n === 'payments' ? 'payments' : 'checkout'), ['5@' + n])); });
    [['an app', 0], ['another app', 1]].forEach(function (q, i) { var x = 114 + i * 356, w = o(6, i ? '@many' : '@pod', []); s += X.podBox(x, y2 + 14, 340, 104, w, 1) + M.app(x + 10, y2 + 50, 320, 58, q[0], w, { c: '#8A93A5', fs: 21 }) + X.pill(x + 331, y2 + 19, 'default', o(6, L(6, '@default', 0) + i * 700, []), i ? 'bad' : 'bad'); });
    s += part(tx(840, y2 + 62, 'Two apps, one name:', 22, '#8E3A26', 650) + tx(840, y2 + 94, 'nobody can tell them apart', 22, '#8E3A26', 550), KP(o(6, '@same', [])));
    return { s: s, dy: 0 };
  };

  // step 12: a word is no proof; the pass with its signature; the way to istiod
  S[12] = function () {
    var s = '<g id="y12">', PX = 470, PW = 714, PY = 190, NM = function (last, col) { return 'sub: system:serviceaccount:shop:newslette' + '<tspan fill="' + (col || '#1F2A44') + '">' + last + '</tspan>'; };
    s += part(k.bubble(266, 170, 'I am the checkout', 200), KP(o(1, '@say', [], 2))) + X.podBox(96, 232, 340, 128, o(0, 0, ['2@pod', '6@pod'])) + X.app([106, 270, 198, 78], 'newsletter', o(0, 0, ['1@newsletter'])) + M.proxy(314, 270, 112, 78, o(0, 0, ['7@proxy']), { t: 'proxy', fs: 21 }) + part(tx(106, 400, 'Only a word', 23, '#8E3A26', 650), KP(o(1, '@word', [], 2)));
    s += X.kube(PX, 100, 330, o(2, '@kubernetes', ['2@kubernetes', '3@kubernetes', '4@kubernetes', '7@so']), '', 66);
    s += X.sheet(PX, PY, PW, 190, o(2, '@pass', ['2@pass']), k.known('document', PX + 40, PY + 38, 40) + text(PX + 70, PY + 47, 'The pass', B) + part(text(PX + 186, PY + 47, 'its name: token', { c: 'k' }), KP(o(6, '@token', []))) + '<path class="rule" d="M' + (PX + 20) + ',' + (PY + 68) + ' h' + (PW - 40) + '"/>') + X.arrow(PX - 6, 300, 440, 300, o(2, '@into', [], 3));
    s += part('<rect class="hl" x="' + (PX + 12) + '" y="' + (PY + 76) + '" width="' + (PW - 24) + '" height="40" rx="9"/>' + mo(PX + 24, PY + 104, NM('r'), 22, 'start', 700), KP(o(2, '@name', ['2@name', '3@text', '5@old'], '4@changes'))) + part(mo(PX + 24, PY + 104, NM('x', '#C0391F'), 22, 'start', 700), KP(o(4, '@changes', [], 5))) + part(mo(PX + 24, PY + 104, NM('r'), 22, 'start', 700), KP(o(5, 0)));
    var stamp = function (q, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (PX + 16) + '" y="' + (PY + 124) + '" width="290" height="58" rx="15"/><g class="own"><rect x="' + (PX + 22) + '" y="' + (PY + 130) + '" width="278" height="46" rx="10" fill="' + (bad ? '#FBEDE8' : '#EEF4FF') + '" stroke="' + (bad ? '#B4553F' : '#2F6FD8') + '" stroke-width="2.600"/></g>' + tx(PX + 38, PY + 161, 'Signature', 22, bad ? '#8E3A26' : '#1F4F9E', 650) + I.sign(PX + 176, PY + 153, 1.15, bad ? '#A03E28' : '#2E5FB4'), KP(q)); };
    s += stamp(o(3, '@signature', ['3@signature'], '4@no')) + stamp(o(4, '@no', [], 5), 1) + stamp(o(5, 0, ['5@signature'])) + part(text(PX + 322, PY + 161, 'calculated from the text', { c: 'k' }), KP(o(3, '@calculates', [], '4@no'))) + part(k.xmark(PX + 334, PY + 153) + tx(PX + 356, PY + 161, 'does not fit the new text', 22, '#8E3A26', 650), KP(o(4, '@no', [], 5))) + part(k.tick(PX + 334, PY + 153) + tx(PX + 356, PY + 161, 'fits only this text', 22, '#1F5B3E', 650), KP(o(5, '@fits', [])));
    s += part(M.hl(820, 100, 364, 66, 14) + '<rect class="sheet" x="820" y="100" width="364" height="66" rx="12"/>' + I.keyArt(878, 128, .8) + text(944, 141, 'The secret key', B), KP(o(3, '@secret', ['3@secret', '5@key'])));
    s += '</g>' + X.sheet(96, 420, 340, 104, o(6, '@reads', ['6@reads']), tx(120, 464, 'Who reads the token', 22, '#8E3A26', 650) + tx(120, 498, 'can act as the newsletter', 22, '#8E3A26', 550), X.RED) + part(k.known('secret', 130, 572, 40) + text(160, 580, 'So it stays in the Pod', { s: 'font-weight:650' }), KP(o(6, '@stays', [])));
    s += X.istiod(PX, 440, 260, o(7, '@istiod', ['7@istiod']), '', 74) + X.kube(884, 440, 300, o(7, '@so', []), '', 74) + t.ar('M738,464 H864', [876, 464], o(7, '@so', []), k.NAVY) + X.arrow(878, 496, 738, 496, o(7, '@knows'), '#3F8F5F') + part(k.tick(807, 532) + tx(828, 540, 'true', 23, '#1F5B3E', 700), KP(o(7, '@knows', []))) + part(label(827, 600, 'istiod knows: this is the newsletter'), KP(o(7, '@true', [])));
    s += part('<g id="p12"><g class="own"><rect x="-23" y="-29" width="46" height="58" rx="6" fill="#fff" stroke="#2F6FD8" stroke-width="2.600"/><path d="M-13,-15 H13 M-13,-5 H13" stroke="#8FA4C8" stroke-width="3" stroke-linecap="round"/></g>' + I.sign(-15, 13, .5) + '</g>', { on: 0, cls: 'keep' });
    return { s: s, dy: 0, go: each(7, function (n, mv) { X.shift('y12', n, mv, 6); if (n === 7) { var u = L(7, '@shows', 0), a = [370, 268], b = [700, 446]; k.fly('p12', mv, mv ? [[0, a, 0], [u, a, 0], [u + 120, a, 1, 'cubic-bezier(.45,0,.2,1)'], [u + 1000, b, 1]] : [[0, b, 1]]); } else X.off('p12'); }) };
  };

  // the paper of a certificate, 470 x 150
  X.cert = function (x, y, w, name, q, q2) { return X.sheet(x, y, w, 156, q, text(x + 26, y + 44, 'Certificate', B) + X.seal(x + w - 44, y + 32, 18)) + part('<rect class="hl" x="' + (x + 12) + '" y="' + (y + 66) + '" width="' + (w - 24) + '" height="40" rx="9"/>' + mo(x + 24, y + 94, 'spiffe://cluster.local/<tspan fill="#1F5B3E">ns/shop/sa/' + name + '</tspan>', 22, 'start', 700), KP(q2 || Object.assign({}, q, { now: [] }))); };
  S[13] = function () {
    k.dir = 'wheelhouse-mesh';
    var s = '<g id="y13">', CX = 560;
    s += X.podBox(96, 150, 340, 128, o(0, 0, ['1@newsletter'])) + X.app([106, 188, 198, 78], 'newsletter', o(0)) + M.proxy(314, 188, 112, 78, o(0, 0, ['4@proxy', '6@proxy']), { t: 'proxy', fs: 21 });
    s += part(M.hl(96, 300, 340, 64, 14) + '<rect class="sheet" x="96" y="300" width="340" height="64" rx="12"/>' + I.keyArt(150, 327, .8) + text(210, 340, 'Private key: stays here', { s: 'font-size:21px;font-weight:650' }), KP(o(3, '@private', ['3@private', '7@key'])));
    s += X.istiod(CX, 104, 290, o(4, '@istiod', ['4@istiod', '4@office']), '', 70) + part(text(CX + 310, 148, 'signs', { c: 'k' }), KP(o(4, '@signs', [], 7))) + X.cert(CX, 208, 624, 'newsletter', o(2, '@certificate', ['2@certificate', '3@certificate', '4@certificate']), o(4, '@name', ['4@name', '5@name', '5@account'])) + part(text(CX + 24, 340, 'A small signed file with a name', { c: 'k' }), KP(o(2, '@small', [], '3@public'))) + part(text(CX + 24, 340, 'Public: everybody can see it', { c: 'k' }), KP(o(3, '@public', [], 6))) + part(k.known('schedule', CX + 42, 334, 32) + text(CX + 68, 342, 'Good for about one day', { s: 'font-weight:650' }), KP(o(6, '@one', ['6@day'])));
    s += X.arrow(CX - 6, 240, 444, 240, o(4, '@each', []), '#3F63A8') + '</g>';
    s += X.term(o(5, 420), { h: 152 }) + c(0, '$ istioctl proxy-config secret deploy/newsletter', o(5, Math.max(480, L(5, '@looks', 0)), ['5@looks'])) + c(1, 'RESOURCE NAME  TYPE        STATUS  ...  NOT AFTER             NOT BEFORE', o(5, '@certificate')) + c(2, 'default        Cert Chain  ACTIVE  ...  2026-12-29T13:27:43Z  2026-12-28T13:25:43Z', o(5, '@certificate', ['5@newsletter'], '6@one')) + c(2, 'default        Cert Chain  ACTIVE  ...  ' + X.H('2026-12-29') + 'T13:27:43Z  ' + X.H('2026-12-28') + 'T13:25:43Z', o(6, '@one', ['6@one']));
    // one certificate after the other
    [0, 1, 2].forEach(function (i) { var x = 96 + i * 272, w = 544, y = 568 + (i % 2) * 38, q = o(6, L(6, '@new', 0) - 200 + i * 350, []); s += part('<g class="own"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="34" rx="9" fill="' + ['#3F8F5F', '#5BA57A', '#3F8F5F'][i] + '"/></g>' + tx(x + w / 2, y + 24, 'Certificate ' + (i + 1), 20, '#fff', 650, 'middle'), KP(q)); });
    s += part(k.label(1020, 139, 'Stolen key: only for this time'), KP(o(7, '@only', ['7@only'])));
    return { s: s, dy: 0, go: each(7, function (n, mv) { X.shift('y13', n, mv, 5); }) };
  };

  S[14] = function () {
    k.dir = 'wheelhouse-mesh';
    var s = '', q = o(1, 0, [], 3), ce = function (x, y, w, name, op) { return part(M.hl(x, y, w, 58, 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="58" rx="12"/>' + k.known('certificate', x + 32, y + 29, 38) + text(x + 60, y + 38, name, { s: 'font-size:22px;font-weight:650' }), KP(op)); };
    // a browser and a web server
    [['browser', 'Your browser', 96, '1@browser'], ['nginx', 'The web server', 804, '1@web']].forEach(function (r) { s += X.sheet(r[2], 220, 380, 150, o(0, 0, [r[3]], 3), k.known(r[0], r[2] + 60, 295, 72) + text(r[2] + 114, 304, r[1], { s: 'font-size:27px;font-weight:650' })); });
    s += k.pipe('M480,295 H800', '#3F8F5F', o(1, '@tls', [], 3), { w: 30 }) + part(label(640, 250, 'TLS: a sealed envelope'), KP(o(1, '@sealed', ['1@sealed'], 3))) + ce(850, 392, 288, 'Its certificate', o(1, '@certificate', ['1@certificate'], 3)) + part('<g class="own"><rect x="142" y="392" width="288" height="58" rx="12" fill="#FFF8F5" stroke="#B4553F" stroke-width="2" stroke-dasharray="8 7"/></g>' + tx(286, 429, 'Who are you? Not asked', 22, '#8E3A26', 650, 'middle'), KP(o(2, '@ask', [], 3)));
    // the shop
    s += '<g id="y14">' + X.shop(G, o(3, 0), { px: 1, now: { 'checkout.px': ['3@caller', '8@proxies'], 'payments.px': ['3@service', '8@proxies'], checkout: ['6@checkout', '8@apps'], payments: ['8@apps'] } });
    ALL.forEach(function (n) { var p = G.pod[n]; s += X.pill(p[0] + p[2] - 9, p[1] + 5, n, n === 'newsletter' ? o(3, 0) : o(3, n === 'checkout' ? '@caller' : '@service', n === 'checkout' ? ['3@caller', '5@caller'] : ['3@service', '5@payments#2']), 'cert'); });
    s += X.line(G, 'checkout', o(3, 0, [], 5)) + X.line(G, 'checkout', o(5, 0), 'pipe') + part(label(G.mid + 10, 162, 'Mutual TLS'), KP(o(4, '@mutual', ['4@mutual'], 7))) + part(label(G.mid + 10, 162, 'Closed: nobody reads it'), KP(o(7, '@nobody', [], 8)));
    s += part(k.tick(G.mid - 158, 330) + tx(G.mid - 134, 338, 'payments know the caller', 22, '#1F5B3E', 650), KP(o(5, '@name', [], 8))) + part(k.tick(G.mid - 158, 364) + tx(G.mid - 134, 372, 'the caller knows the payments', 22, '#1F5B3E', 650), KP(o(5, '@knows', [], 8)));
    s += part(label(G.mid + 10, 340, 'No change in the apps'), KP(o(8, '@nothing', []))) + M.call('q14') + '</g>';
    s += X.term(o(6, 420), { h: 186 }) + c(0, '$ ./listen.sh', o(6, Math.max(480, L(6, '@listens', 0)), ['6@listens'])) + c(1, 'listening ...', o(6, '@node')) + c(2, '...........|K.]V.7h.% ... .....1....-.....+.......', o(6, '@call', ['7@read'])) + c(3, '.........R......bB... ... o..g$.K....&lt;.d....$.l.t.', o(6, '@call+200', ['7@read']));
    s += X.sheet(96, 594, 1088, 50, o(7, '@now', []), text(118, 627, 'Before:', { c: 'k', s: 'font-size:21px;font-weight:650' }) + mo(214, 627, 'POST /charge HTTP/1.1 ... customer=edith&amp;euros=480', 21, 'start', 500, '#5B6780'));
    return { s: s, dy: 0, go: each(8, function (n, mv) { X.shift('y14', n, mv, 6); if (n === 6) { var u = L(6, '@sends', 0); M.callTo('q14', mv, [{ at: u - 100, to: G.way('checkout'), ms: 1000, s: 'go' }, { at: u + 1000, off: 1 }]); } else M.callOff('q14'); }) };
  };

  // the shop with the office at its left: steps 15 and 17
  var OG = X.OG = X.geo({ x: 404, w: 780, pod: 268, px: 74 }), RP = [112, 203, 260, 108], RW = 'M' + (RP[0] + RP[2] + 3) + ',257 L' + (OG.pod.payments[0] - 3) + ',257';
  X.OW = RW;
  X.office = function (q, now) { now = now || {}; var w = function (a) { return Object.assign({}, q, { now: now[a] || [] }); }; return X.frame({ x: 96, y: 96, w: 292, h: 288 }, w('frame'), { t: 'office' }) + X.podBox(RP[0], RP[1], RP[2], RP[3], w('pod')) + X.app([RP[0] + 10, RP[1] + 36, RP[2] - 20, 62], 'report', w('app')); };
  var CURL = "$ kubectl exec -n office deploy/report -- curl -sS \\", CUR2 = "  -w '\\n%{http_code}\\n' payments.shop/version";
  S[15] = function () {
    k.dir = 'wheelhouse-mesh';
    var s = X.shop(OG, o(0), { px: 1, cert: 1, now: { frame: ['1@mesh'], 'payments.px': ['4@proxy'] } }) + X.office(o(1, '@office', []), { frame: ['2@namespace'], app: ['1@report', '3@report'], pod: ['2@pod'] }), PP = OG.pod.payments;
    s += X.wire(RW, o(3, '@asks')) + part(text(242, 352, 'no proxy', { a: 'middle', s: 'font-weight:650;fill:#8E3A26' }), KP(o(2, '@no', [])));
    s += part(M.hl(706, 326, 462, 46, 14) + '<g class="own"><rect x="706" y="326" width="462" height="46" rx="12" fill="#FFF7E6" stroke="#B08A3E" stroke-width="2.200"/></g>' + tx(724, 357, 'permissive: with or without a certificate', 21, '#1F2A44', 650), KP(o(5, '@permissive', ['5@permissive'])));
    s += part(k.tick(846, 142) + tx(868, 150, 'with a certificate', 21, '#1F2A44', 600), KP(o(4, '@certificate', []))) + part(k.tick(846, 174) + tx(868, 182, 'with none', 21, '#1F2A44', 600), KP(o(4, '@none', [])));
    s += X.term(o(2, 0)) + c(0, '$ kubectl get pods -n office', o(2, 0, ['2@namespace'], 3)) + c(1, 'NAME                      READY   STATUS    RESTARTS   AGE', o(2, '@pod', [], 3)) + c(2, 'report-6cdbcb847f-2wlc9   ' + X.H('1/1') + '     Running   0          1s', o(2, '@pod+80', ['2@one'], 3));
    s += c(0, CURL, o(3, 0, ['3@asks'])) + c(1, CUR2, o(3, 60, ['3@asks'])) + c(2, 'version 1', o(3, '@still', ['3@answer'])) + c(3, '200', o(3, '@still+150', ['3@answer']));
    s += M.call('q15');
    return { s: s, dy: 0, go: each(6, function (n, mv) { var a = [RP[0] + RP[2] + 3, 257], b = [PP[0], 257]; if (n === 3) { var u = L(3, '@asks', 0), v = L(3, '@still', 0); M.callTo('q15', mv, [{ at: u, to: 'M' + a + ' L' + b, ms: 800, s: 'go' }, { at: Math.max(u + 900, v), to: 'M' + b + ' L' + a, ms: 800, s: 'ok' }, { at: Math.max(u + 1800, v + 900), off: 1 }]); } else M.callOff('q15'); }) };
  };

  S[16] = function () {
    k.dir = 'wheelhouse-mesh';
    var s = '', kinds = [['pod', 'Pod', '@pod'], ['deployment', 'Deployment', '@deployment'], ['service', 'Service', '@service']], nw = [['certificate', 'PeerAuthentication'], ['policy', 'AuthorizationPolicy'], ['route', 'and more, for later']];
    s += t.term(96, 96, 1088, 122, 'A cluster with no Istio', o(3, 0, ['3@no'])) + c(0, '$ kubectl get peerauthentication', o(3, '@asks', ['3@asks']), { y: 90 }) + c(1, "error: the server doesn't have a resource type \"peerauthentication\"", o(3, '@not', ['3@not']), { y: 90, bad: 1 });
    s += t.term(96, 234, 1088, 122, 'The test cluster, with Istio', o(4, '@answer')) + c(0, '$ kubectl get peerauthentication', o(4, '@answer', ['4@answer']), { y: 228 }) + c(1, 'No resources found in shop namespace.', o(4, '@no', ['4@no', '5@list']), { y: 228 });
    s += X.sheet(270, 170, 740, 130, o(1, '@close', ['1@rule'], 3), k.known('document', 322, 235, 60) + text(368, 224, 'A new rule: only with a certificate', B) + text(368, 262, 'Where does Alice write it?', { c: 'k' }));
    s += X.sheet(96, 374, 600, 266, o(2, 0, ['2@kinds', '4@kinds', '5@known']), k.known('api', 134, 408, 38) + text(162, 417, 'Kinds of files in this cluster', B) + '<path class="rule" d="M116,436 H676"/>');
    kinds.forEach(function (q, i) { s += part(k.known(q[0], 138, 474 + i * 56, 38) + text(166, 482 + i * 56, q[1], {}), KP(o(2, q[2], []))); });
    nw.forEach(function (q, i) { s += part('<rect class="hl" x="340" y="' + (450 + i * 56) + '" width="342" height="48" rx="12"/><g class="own"><rect x="344" y="' + (454 + i * 56) + '" width="334" height="42" rx="10" fill="#E4EDFD" stroke="#2F6FD8" stroke-width="2"/></g>' + tx(366, 482 + i * 56, q[1], 22, '#1F2A44', 650) , KP(o(4, L(4, '@taught', 0) + i * 220, ['4@kinds']))); });
    s += X.istiod(740, 470, 230, o(6, '@istiod', ['6@istiod']), '', 74) + t.ar('M700,507 H722', [734, 507], o(6, '@reads', [])) + ALL.map(function (n, i) { var y = 384 + i * 90; return X.arrow(974, 507, 1046, y + 32, o(6, '@tells', []), '#3F63A8') + M.proxy(1052, y, 132, 64, o(6, '@proxies', ['6@proxies', '7@proxy']), { t: 'proxy', fs: 21 }); }).join('');
    s += part(label(855, 590, 'One file is enough'), KP(o(7, '@one', ['7@one'])));
    return { s: s, dy: 0 };
  };

  S[17] = function () {
    k.dir = 'wheelhouse-mesh';
    var g = OG, PP = g.pod.payments, s = X.shop(g, o(0), { px: 1, cert: 1, now: { frame: ['3@namespace'], 'payments.px': ['4@connection', '5@proxy'], checkout: ['7@each'], newsletter: ['7@each'] } }) + X.office(o(0), { app: ['4@report', '6@caller'] });
    s += X.wire(RW, o(0)) + ['checkout', 'newsletter'].map(function (n) { return X.line(g, n, o(0), 'pipe'); }).join('');
    var sign = function (a, w, q, f) { return part(M.hl(1168 - w, 326, w, 46, 14) + '<g class="own"><rect x="' + (1168 - w) + '" y="326" width="' + w + '" height="46" rx="12" fill="' + f[0] + '" stroke="' + f[1] + '" stroke-width="2.200"/></g>' + tx(1168 - w + 18, 357, a, 21, '#1F2A44', 650), KP(q)); };
    s += sign('permissive: both get in', 270, o(0, 0, [], '3@applies'), ['#FFF7E6', '#B08A3E']) + sign('strict: only with a certificate', 330, o(3, '@applies+900', ['3@applies']), ['#E6F4EA', '#3F8F5F']);
    s += X.file(96, 398, 560, 'peerauthentication.yaml', [[2, kv('kind', 'PeerAuthentication'), o(0, 0, ['1@peer'])], [4, '  ' + kv('name', 'default'), o(0)], [5, '  ' + kv('namespace', 'shop'), o(0, 0, ['3@namespace'])], [7, '  ' + D.k('mtls') + ':', o(0)], [8, '    ' + kv('mode', D.s('STRICT')), o(0, 0, ['2@mode', '2@strict'])]], o(0, 0, [], 3));
    s += X.sheet(680, 398, 504, 108, o(1, '@peer', ['1@peer'], 3), text(706, 442, 'Peer', B) + text(706, 480, 'The program at the other side', { c: 'k' })) + X.sheet(680, 524, 504, 108, o(2, '@strict', ['2@strict'], 3), text(706, 568, 'Strict', B) + text(706, 606, 'Only calls with a certificate', { c: 'k' }));
    s += X.term(o(3, 0)) + t.typ('c17', 108, X.Y(0), 1064, '$ kubectl apply -f peerauthentication.yaml', o(3, 0, ['3@applies'], 4), Math.max(200, L(3, '@alice', 0) - 1300), 42) + c(1, 'peerauthentication.security.istio.io/default created', o(3, '@applies+900', [], 4));
    s += c(0, CURL, o(4, 0, ['4@asks'])) + c(1, CUR2, o(4, 60, ['4@asks'])) + c(2, 'curl: (56) Recv failure: Connection reset by peer', o(4, '@ends', ['4@ends'])) + c(4, '000', o(4, '@answer', ['5@status'])) + c(5, 'command terminated with exit code 56', o(4, '@answer+100'));
    s += part(tx(792, 172, 'the proxy reads nothing', 21, '#8E3A26', 650), KP(o(5, '@stops', [], 6)));
    s += part(tx(790, 138, 'First: find callers with no proxy', 21, '#1F2A44', 650), KP(o(6, '@find', [], 7))) + part(tx(790, 170, 'Then: change to strict', 21, '#1F2A44', 650), KP(o(6, '@change', [], 7)));
    s += ALL.map(function (n) { var p = g.pod[n]; return part(k.tick(p[0] + p[2] - 2, p[1] + p[3] - 2), KP(o(7, '@proven', []))); }).join('') + M.call('q17');
    return k.typed({ s: s, dy: 0, go: each(7, function (n, mv) { var a = [RP[0] + RP[2] + 3, 257], b = [g.pod.payments[0] - 2, 257]; if (n === 4) { var u = L(4, '@asks', 0); M.callTo('q17', mv, [{ at: u - 200, to: 'M' + a + ' L' + b, ms: 900, s: 'go' }, { at: Math.max(u + 750, L(4, '@ends', 0)), s: 'bad' }]); } else if (n > 4) M.callTo('q17', false, [{ at: 0, p: b, s: 'bad' }, { at: 100, to: 'M' + b + ' h.1', ms: 10, s: 'bad' }]); else M.callOff('q17'); }) }, 7);
  };
})();
