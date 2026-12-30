/* Steps 14 to 18: the good image goes to the registry, the digest, the two keys, the signature, and what it does not prove. All output is from redo/brief/runs/d63/film1.log.
   The seal lies beside the image in the registry. It has the leaf of Greenleaf, because it says who. It is green also on the bad image, because the signature is correct there too. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, each = k.each, D = k.tokd, OK = '#1F5B3E', RED = '#8E3A26', BAD = '#B4553F', REG = 'registry.localhost:5001', DG = 'sha256:3bb255bc080a3ccfaa1f5b48...';
  var person = function (x, y, z, o) { return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + (z / 2 + 8) + '"/>' + k.known('person', x, y, z), KP(o)); };

  S[14] = function () {
    k.dir = 'greenleaf'; var s = '', T = k.tt(96, 96, 1088, 214, 'Terminal', { on: 1, wait: 0 }, 31, 66), Y = 346, o5 = { on: 5, now: [], wait: '@pushes' };
    s += T.s + T.l(0, '$ docker build -t greenleaf:1.4.1 .', { on: 1, off: 3, now: ['1@builds'], wait: '@builds' });
    s += T.l(0, '$ syft greenleaf:1.4.1 -o spdx-json=sbom/greenleaf-1.4.1.json', { on: 3, off: 5, now: ['3@list'], wait: '@makes' }) + T.l(1, '$ grep -o "textfix@[0-9.]*" sbom/greenleaf-1.4.1.json', { on: 3, off: 5, now: ['3@textfix'], wait: '@textfix' }) + T.l(2, k.gd('textfix@3.1.0'), { on: 3, off: 5, now: ['3@good'], wait: '@good' }) + T.l(3, '$ trivy sbom --ignore-unfixed sbom/greenleaf-1.4.1.json', { on: 3, off: 5, now: ['3@no'], wait: '@no' }) + T.l(4, 'Python    python-pkg    ' + k.gd('0'), { on: 3, off: 5, now: ['3@no'], wait: '@no' });
    s += T.l(0, '$ docker tag greenleaf:1.4.1 registry.localhost:5001/greenleaf:1.4.1', { on: 5, now: ['5@name'], wait: '@gives' }) + T.l(1, '$ docker push registry.localhost:5001/greenleaf:1.4.1', { on: 5, now: ['5@pushes'], wait: '@pushes' });
    // the fixed list goes into the build
    s += k.g63('f14', k.sheet63(96, Y, 300, 290, k.known('source', 132, Y + 36, 38) + k.mo(160, Y + 43, 'requirements.txt', 21, 0, 0, 700) + k.pkgD63(116, Y + 78, 260, 'textfix', '3.1.0', 'ok', { h: 58, fs: 22, icon: 0 }) + k.pkgD63(116, Y + 146, 260, 'flask', '3.1.3', 'ok', { h: 58, fs: 22, icon: 0 }) + text(246, Y + 252, 'The fixed list', k.mid(22)), { on: 2, off: 5, now: ['2@list'], wait: '@takes' }));
    s += t.ar('M406,490 H462', [474, 490], { on: 2, off: 5, now: [], wait: '@list' }, GREEN, { w: 3.4, k: 1.2 });
    s += k.g63('i14', k.im63(0, 484, Y, 250, 290, { v: '1.4.1', part: '', fs: 34 }, { on: 1, off: '2@textfix', now: ['1@shop'], wait: '@shop' }) + k.im63(0, 484, Y, 250, 290, { v: '1.4.1', part: 'ok', fs: 34 }, { on: 2, now: [], wait: '@textfix' }));
    s += part(k.tick(728, Y + 4), KP({ on: 3, off: 5, now: [], wait: '@no' }));
    s += k.im63(0, 830, Y + 40, 210, 250, { v: '2.1', part: 'ok', fs: 34, sign: 'tag', c: '#5F6FA8' }, { on: 4, off: 5, now: ['4@app'], wait: '@app' }) + t.txt(935, Y + 24, 'The app for the labels', { on: 4, off: 5, wait: '@labels' }, k.mid(23));
    // the registry
    s += k.store(0, 640, Y, 544, 290, 'Registry', Object.assign({}, o5, { now: ['5@registry'], wait: '@registry' }), { shelves: [Y + 262], sub: REG }) + k.g63('j14', k.im63(0, 740, Y + 62, 160, 198, { v: '1.4.1', part: 'ok', fs: 28 }, { on: 5, now: [], wait: '@pushes' })) + t.txt(930, Y + 150, 'For this test:', { on: 6, wait: '@test' }, k.fz(23)) + t.txt(930, Y + 184, 'on her laptop', { on: 6, wait: '@laptop' }, k.fz(23)) + part(k.known('laptop', 1130, Y + 164, 56), KP({ on: 6, now: [], wait: '@laptop' }));
    s += t.ar('M' + 380 + ',490 H612', [626, 490], { on: 5, now: [], wait: '@pushes' }, NAVY, { w: 3.4, k: 1.2 });
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      if (n === 2 && mv) { var u = L(2, '@takes', 0); k.go('f14', mv, [[0, [-60, 0]], [u, [-60, 0]], [u + 700, [0, 0]]]); } else k.go('f14', false, [[0, [0, 0]]]);
      if (n === 5 && mv) { k.go('i14', mv, [[0, [0, 0]], [80, [0, 0]], [800, [-368, 0]]]); var w = L(5, '@pushes', 0); k.go('j14', mv, [[0, [-420, 0], 0], [w, [-420, 0], 0], [w + 60, [-420, 0], 1], [w + 1000, [0, 0], 1]]); } else { k.go('i14', false, [[0, n < 5 ? [0, 0] : [-368, 0]]]); k.go('j14', false, [[0, [0, 0]]]); } }) };
  };

  S[15] = function () {
    k.dir = 'greenleaf'; var s = '', T = k.tt(96, 96, 1088, 150, 'Terminal', { on: 0 }, 34, 74), Y = 276, H = 364;
    s += T.s + T.l(0, '$ docker push registry.localhost:5001/greenleaf:1.4.1', { on: 0, off: 5, now: [] }) + T.l(1, '1.4.1: digest: ' + k.bl('sha256:3bb255bc080a3ccfaa1f5b48...') + ' size: 1991', { on: 1, off: 5, now: ['1@digest'], wait: '@push' });
    s += T.l(0, "$ IMAGE=$(docker inspect -f '{{join .RepoDigests \"\\n\"}}' \\", { on: 5, now: ['5@asks'], wait: '@helen' }) + T.l(1, '    registry.localhost:5001/greenleaf:1.4.1 | grep registry)', { on: 5, now: ['5@asks'], wait: '@helen' });
    s += k.store(0, 96, Y, 700, H, 'Registry', { on: 0, now: [] }, { shelves: [Y + 288], sub: REG });
    s += k.im63(0, 150, Y + 92, 170, 194, { v: '1.4.1', part: 'ok', fs: 28, sign: 0 }, { on: 0, now: ['1@image', '4@content'] });
    s += k.im63(0, 540, Y + 92, 170, 194, { v: 'other', part: '', fs: 28, sign: 0, c: BAD }, { on: 3, off: 5, now: ['3@different', '4@different'], wait: '@somebody' });
    // the paper label moves, the metal plate does not
    s += k.g63('t15', k.label18(0, 334, Y + 96, 'greenleaf:1.4.1', { on: 2, now: ['2@name', '3@label'], wait: '@name' }, { fs: 20 }));
    s += k.digest(0, 115, Y + 304, 240, '3bb255bc...', { on: 1, now: ['1@fingerprint', '4@digest'], wait: '@fingerprint' }, { fs: 21, h: 42, kind: 'app' }) + part(k.hl63(505, Y + 304, 240, 42, 6) + k.digestD(505, Y + 304, 240, 'another one', { fs: 21, h: 42, which: 2, kind: 'key' }), KP({ on: 4, off: 5, now: ['4@always'], wait: '@always' }));
    s += k.pill63(625, Y + 69, 'What if?', '', { on: 3, off: 5, now: [], wait: '@tomorrow' });
    // the two ideas
    s += k.duoI('tag', 820, Y, 364, 'The name', 'A label that can move', { on: 2, now: ['2@name', '3@label'], wait: '@already' }, {}, { on: 3, wait: '@label' }) + t.txt(914, Y + 73, 'greenleaf:1.4.1', { on: 2, off: '3@label', wait: '@greenleaf' }, { c: 'k' }) + k.duoI('digest', 820, Y + 118, 364, 'The digest', 'Of the complete image', { on: 1, now: ['1@digest', '4@digest'], wait: '@digest' }, {}, { on: 1, off: '4@belongs', wait: '@complete' }) + t.txt(914, Y + 191, 'Fixed to one content', { on: 4, wait: '@belongs' }, { c: 'k' });
    s += k.sheet63(820, Y + 236, 364, 128, text(844, Y + 278, 'In the variable IMAGE:', k.fz(22)) + k.mo(844, Y + 312, 'registry.../greenleaf', 21) + k.mo(844, Y + 342, '@sha256:3bb255bc...', 21, '#2C5CB0', 0, 700), { on: 5, now: ['5@keeps'], wait: '@keeps' });
    return { s: s, dy: 0, go: each(5, function (n, mv) { var A = [0, 0], M = [130, 86]; if (n === 3 && mv) { var u = L(3, '@put', 0); k.go('t15', mv, [[0, A], [u, A], [u + 900, M]]); } else if (n === 5 && mv) { k.go('t15', mv, [[0, M], [100, M], [900, A]]); } else k.go('t15', false, [[0, n === 3 || n === 4 ? M : A]]); }) };
  };

  S[16] = function () {
    k.dir = 'greenleaf'; var s = '', T = k.tt(96, 424, 1088, 200, 'Terminal', { on: 5, off: 6, wait: 0 }, 34, 74), KX = 330;
    s += '<g id="i16">' + k.im63(0, 96, 116, 196, 230, { v: '1.4.1', part: 'ok', fs: 30, sign: 0 }, { on: 1, now: ['1@image'], wait: 0 }) + k.digest(0, 96, 360, 196, '3bb255bc...', { on: 1, now: ['1@digest'], wait: '@digest' }, { fs: 21, h: 42, kind: 'app' }) + t.txt(480, 200, 'The digest says which image it is.', { on: 1, off: 2, wait: '@which' }, k.fz(31)) + t.txt(480, 260, 'But who says that it is ours?', { on: 1, off: 2, wait: '@who' }, k.fz(40, '#2C5CB0'));
    var key = function (y, name, sub, c, o, w) { return part(k.hl63(KX, y, 330, 130, 14) + '<rect class="sheet" x="' + KX + '" y="' + y + '" width="330" height="130" rx="14"/>' + k.key63(KX + 42, y + 44, 1.5, c) + text(KX + 126, y + 53, name, { s: 'font-size:26px;font-weight:700' }) + text(KX + 24, y + 104, sub, { s: 'font-size:23px' }), KP(o)); };
    s += key(100, 'Private key', 'It signs', k.PRIV, { on: 2, now: ['3@private'], wait: '@keys' }) + key(258, 'Public key', 'It checks a signature', k.PUB, { on: 2, now: ['4@public'], wait: '@keys' });
    s += part('<path class="own" d="M' + (KX - 8) + ',165 h-14 v158 h14" fill="none" stroke="#8DA3C4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 2, now: [], wait: '@belong' }));
    s += t.ar('M672,165 H776', [788, 165], { on: 3, now: [], wait: '@only' }, k.PRIV, { w: 3.4, k: 1.2 }) + t.who('Helen', 870, 226, 1.3, { on: 3, now: ['3@helen'], wait: '@helen' }, {}, 0) + part(k.lock63(924, 126, 1.6), KP({ on: 3, now: [], wait: '@has' })) + t.txt(956, 174, 'Only Helen has it', { on: 3, wait: '@has' }, k.fz(24));
    s += t.ar('M672,323 H776', [788, 323], { on: 4, now: [], wait: '@public' }, k.PUB, { w: 3.4, k: 1.2 });
    [0, 1, 2, 3].forEach(function (i) { var x = 838 + i * 96, w = L(4, '@all', 0) + i * 200; s += part(k.known(i === 3 ? 'cluster' : 'person', x, 304, 66), KP({ on: 4, now: [], wait: w })) + part(k.key63(x - 22, 362, 1, k.PUB), KP({ on: 4, now: [], wait: w + 200 })); });
    s += '</g>';
    s += T.s + T.l(0, '$ cosign generate-key-pair --output-key-prefix ~/keys/cosign', { on: 5, off: 6, now: ['5@cosign'], wait: 0 }) + T.l(1, 'Private key written to ' + k.apart('<tspan fill="#E0A37F" font-weight="700">~/keys/cosign.key</tspan>'), { on: 5, off: 6, now: ['5@both'], wait: '@both' }) + T.l(2, 'Public key written to ' + k.bl('~/keys/cosign.pub'), { on: 5, off: 6, now: ['5@both'], wait: '@both' }) + part(k.known('guardrail', 900, 566, 44) + '<text class="onb own" x="932" y="574" style="font-size:22px;font-weight:650;fill:#E9EBEE">with a password</text>', KP({ on: 5, off: 6, now: [], wait: '@password' }));
    // the folder of the project has the sign of Git, and the keys lie in another folder
    s += k.folder(96, 424, 300, 216, 'greenleaf', { on: 6, now: ['6@project'], wait: 0 }) + part(k.known('git', 150, 520, 60) + text(192, 530, 'Goes into Git', k.fz(23)) + k.mo(120, 598, 'app.py  sbom', 21), KP({ on: 6, now: [], wait: '@project' }));
    s += k.folder(420, 424, 300, 216, '~/keys', { on: 6, now: ['6@keys'], wait: '@keys' }) + part(k.key63(456, 510, 1.2, k.PRIV) + k.mo(520, 517, 'cosign.key', 21) + k.key63(456, 566, 1.2, k.PUB) + k.mo(520, 573, 'cosign.pub', 21), KP({ on: 6, now: [], wait: '@keys' })) + t.txt(570, 622, 'Never in Git', { on: 6, wait: '@never' }, k.mid(23, OK));
    s += k.run(744, 424, 440, 216, 'greenleaf / shop', 'Release', { on: 7, now: ['7@pipeline'], wait: '@pipeline' }) + k.runStep(756, 494, 416, 'Build the image', 'ok', { on: 7, now: [], wait: '@github' }) + k.runStep(756, 538, 416, 'Sign the image', 'ok', { on: 7, now: ['7@sign'], wait: '@sign' }) + t.txt(964, 610, 'No stored key in it', { on: 7, wait: '@no' }, k.mid(24, OK));
    return { s: s, dy: 0, go: each(7, function (n, mv) { k.low63('i16', n, mv, 5, '@tool', 120); }) };
  };

  // the terminal at the left, the registry below: steps 17 and 18
  S[17] = function () {
    k.dir = 'greenleaf'; var s = '', T = k.tt(96, 96, 800, 294, 'Terminal', { on: 1, wait: 0 }, 32, 68), Y = 416, V = '#EEF3FB';
    s += T.s + T.typ('t17a', 0, '$ cosign sign --key ~/keys/cosign.key \\', { on: 1, now: [] }, L(1, '@helen', 0), 44) + T.typ('t17b', 1, '    --signing-config no-log.json $IMAGE', { on: 1, now: ['3@option'], wait: L(1, '@helen', 0) + 37 * 44 + 30 }, L(1, '@helen', 0) + 38 * 44, 44);
    s += T.l(2, 'Signing artifact...', { on: 2, now: [], wait: '@makes' }) + T.l(3, 'Pushing signature to: registry.localhost:5001/greenleaf', { on: 4, now: ['4@signature'], wait: 0 }) + T.l(4, '$ cosign verify --key ~/keys/cosign.pub \\', { on: 5, now: ['5@checks'], wait: '@checks' }) + T.l(5, '    --rekor-threshold=0 $IMAGE', { on: 5, now: ['5@checks'], wait: '@checks' }) + T.l(6, k.gd('The signatures were verified against the specified public key'), { on: 6, now: ['6@signature'], wait: '@answer' });
    // key + digest = seal
    s += k.sheet63(920, 96, 264, 294, '', { on: 2, now: [], wait: 0 }) + part(k.key63(956, 134, 1.3, k.PRIV) + text(1028, 144, 'Private key', k.fz(23)), KP({ on: 2, now: [], wait: '@private' })) + t.txt(1052, 184, '+', { on: 2, wait: '@digest' }, k.mid(32)) + part(k.digestD(936, 196, 232, '3bb255bc...', { fs: 21, h: 44, kind: 'app' }), KP({ on: 2, now: [], wait: '@digest' })) + t.ar('M1052,250 V270', [1052, 280], { on: 2, now: [], wait: '@makes' }, NAVY, { a: 90 }) + k.g63('z17', k.seal63(0, 1052, 332, 88, { on: 2, now: ['2@signature'], wait: '@makes' }));
    // the registry
    s += k.store(0, 96, Y, 560, 230, 'Registry', { on: 1, now: ['4@registry'], wait: 0 }, { shelves: [Y + 206], sub: REG }) + k.im63(0, 150, Y + 58, 130, 146, { v: '1.4.1', part: 'ok', fs: 24, sign: 0 }, { on: 1, now: ['1@image', '4@image'], wait: 0 });
    s += k.g63('y17', part(k.sealD63(372, Y + 132, 108), KP({ on: 4, now: [], wait: '@goes' }))) + t.txt(446, Y + 126, 'The signature,', { on: 4, wait: '@beside' }, k.fz(23)) + t.txt(446, Y + 156, 'beside the image', { on: 4, wait: '@beside' }, k.fz(23));
    s += k.duoI('log', 680, Y, 504, 'The public log: turned off', 'This is a private test', { on: 3, off: 5, now: ['3@log'], wait: '@log' }, {}, { on: 3, off: 5, wait: '@private' });
    s += k.duoI('key', 680, Y, 504, 'The public key checks it', 'It fits the private key of Helen', { on: 5, off: 7, now: ['5@public'], wait: '@public' }, {}, { on: 6, off: 7, wait: '@key' });
    s += k.duoI('person', 680, Y, 504, 'Who', 'The owner of the key signed it', { on: 7, now: ['7@owner'], wait: '@owner' }) + k.duoI('digest', 680, Y + 118, 504, 'Not changed', 'It is the same image since then', { on: 7, now: ['7@changed'], wait: '@nobody' });
    return k.typed({ s: s, dy: 0, go: each(7, function (n, mv) { if (n === 4 && mv) { var u = L(4, '@goes', 0); k.go('y17', mv, [[0, [680, -216]], [u, [680, -216]], [u + 900, [0, 0]]]); } else k.go('y17', false, [[0, [0, 0]]]); }) }, 7);
  };

  S[18] = function () {
    k.dir = 'greenleaf'; var s = '', T = k.tt(96, 96, 1088, 236, 'Terminal', { on: 2, wait: 0 }, 32, 68), Y = 360, H = 284;
    s += t.txt(640, 200, 'Does a signature stop poison?', { on: 1, off: 2, wait: '@signature' }, k.mid(40)) + t.txt(640, 256, 'A test with the old image', { on: 1, off: 2, wait: '@test' }, k.mid(28, '#2C5CB0'));
    s += T.s + T.l(0, '$ cosign sign --key ~/keys/cosign.key \\', { on: 2, now: ['2@signs'], wait: '@signs' }) + T.l(1, '    --signing-config no-log.json $BAD', { on: 2, now: ['2@signs'], wait: '@signs' }) + T.idle('2@signs', 2) + T.l(2, '$ cosign verify --key ~/keys/cosign.pub \\', { on: 3, now: ['3@checks'], wait: '@checks' }) + T.l(3, '    --rekor-threshold=0 $BAD', { on: 3, now: ['3@checks'], wait: '@checks' }) + T.l(4, k.gd('The signatures were verified against the specified public key'), { on: 3, now: ['3@same'], wait: '@answer' });
    s += k.store(0, 96, Y, 400, H, 'Registry: test', { on: 1, now: [], wait: '@test' }, { shelves: [Y + 252] }) + k.im63(0, 130, Y + 64, 170, 186, { v: '1.4.0', part: 'bad', fs: 28, sign: 0 }, { on: 1, now: ['1@image', '2@bad'], wait: '@old' }) + k.g63('y18', part(k.sealD63(396, Y + 156, 124), KP({ on: 2, now: [], wait: '@signs' })));
    s += k.duoI('package', 520, Y + 95, 664, 'Helen knows: a bad part is in it', 'textfix 3.2.0', { on: 2, off: 3, now: ['2@knows'], wait: '@knows' }, {}, { on: 2, off: 3, wait: '@textfix' }) + k.duoI('key', 520, Y + 95, 664, 'The same answer as before', 'The signature belongs to this key', { on: 3, off: 4, now: ['3@same'], wait: '@same' }, {}, { on: 3, off: 4, wait: '@belongs' });
    // from the outside, and inside
    var fr = function (x, a, c, o) { return part(k.hl63(x, Y, 320, H, 14) + '<rect class="own" x="' + x + '" y="' + Y + '" width="320" height="' + H + '" rx="14" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.400"/>' + text(x + 160, Y + 40, a, k.mid(25)), KP(o)); };
    s += fr(520, 'What the check sees', ['#F1F8F4', '#3F8F5F'], { on: 4, off: 6, now: [], wait: '@true' }) + part(k.imD63(556, Y + 62, 140, 196, { v: '1.4.0', part: '', open: 0, fs: 26, sign: 0 }) + k.sealD63(768, Y + 160, 112), KP({ on: 4, off: 6, now: [], wait: '@signed' }));
    s += fr(864, 'What is in the image', ['#FBEFEB', BAD], { on: 4, off: 6, now: [], wait: '@poison' }) + part(k.imD63(884, Y + 62, 280, 196, { v: '1.4.0', part: 'bad', fs: 26, sign: 0, rh: 52, pfs: 24, hh: 48 }), KP({ on: 4, off: '5@signature', now: [], wait: '@poison' }));
    s += part(k.imD63(884, Y + 62, 280, 110, { v: '1.4.0', part: 'bad', fs: 24, sign: 0, rh: 44, pfs: 22, hh: 36, n: 1 }) + '<rect class="own" x="884" y="' + (Y + 186) + '" width="280" height="78" rx="10" fill="#fff" stroke="#B4553F" stroke-width="2"/>' + k.known('document', 916, Y + 225, 38, { c: BAD }) + k.mo(946, Y + 218, 'copy.txt', 21, RED, 0, 700) + k.mo(946, Y + 248, 'simon  stone', 21, RED), KP({ on: 5, off: 6, now: [], wait: '@signature' }));
    s += k.duoI('certificate', 520, Y + 18, 664, 'The signature says who', 'Helen signed this image', { on: 6, now: ['6@who'], wait: '@signature' }, {}, { on: 6, wait: '@who' }) + k.duoI('document', 520, Y + 134, 664, 'The list of parts says what', 'textfix 3.2.0 is in it', { on: 6, now: ['6@what'], wait: '@list' }, {}, { on: 6, wait: '@what' }) + t.txt(852, Y + 272, 'You need both', { on: 6, wait: '@both' }, k.mid(29, '#2C5CB0'));
    return { s: s, dy: 0, go: each(6, function (n, mv) { if (n === 2 && mv) { var u = L(2, '@same', 0); k.go('y18', mv, [[0, [120, -40], 0], [u, [120, -40], 0], [u + 60, [120, -40], 1], [u + 700, [0, 0], 1]]); } else k.go('y18', false, [[0, [0, 0]]]); }) };
  };
})();
