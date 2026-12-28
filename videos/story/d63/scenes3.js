/* Steps 8 and 9: a jar of plum jam from a small farm. Then the names: image, dependency, SBOM, signature, the check in the cluster. The jar stands large in the middle, so that its label and its seal can be read. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, each = k.each, OK = '#1F5B3E', RED = '#8E3A26', BAD = '#B4553F';
  var KEEPER = { hair: '#6B4A35', cut: 'short', top: '#5E7F6A', topD: '#4A6655', pants: '#3F4B66', pantsD: '#323D56', skin: '#D9B08C', skinD: '#B98F6C', wears: 'shirt' }, ROWS = ['Plums', 'Sugar', 'Hill Mill'], FLOOR = 566;
  // the man of the shop stands behind the table, so the table hides his feet
  var keeper = function (id, x, z, o) { return part('<clipPath id="' + id + '"><rect class="own" x="' + (x - 200) + '" y="100" width="400" height="' + (FLOOR - 98) + '"/></clipPath><g clip-path="url(#' + id + ')">' + k.draw('Figure', x, FLOOR + 104, z, KEEPER) + '</g>', KP(o)); };
  var jar = function (x, y, z, f, o) { return part('<g>' + k.halo(x, y - 8, 128 * z, 26 * z) + k.jar63(x, y, z, f) + (f.label ? k.jarLab63(x, y, z, ROWS, f.badRow) : '') + (f.seal ? k.jarSeal63(x, y, z) : '') + '</g>', KP(o)); };
  var waves = function (x, y, o) { return part('<g class="own" fill="none" stroke="#B4553F" stroke-width="5" stroke-linecap="round"><path d="M' + x + ',' + (y - 16) + ' q12,16 0,32"/><path d="M' + (x + 16) + ',' + (y - 28) + ' q22,28 0,56"/><path d="M' + (x + 32) + ',' + (y - 40) + ' q32,40 0,80"/></g>', KP(o)); };

  S[8] = function () {
    var s = '', Z = 1.42, JX = 560;
    s += part(k.board63(FLOOR), KP({ on: 0, now: [] }));
    // the farm behind the table
    s += part(k.draw('FarmBarn', 1000, 380, 1.5, {}), KP({ on: 1, off: '2@glass', now: ['1@farm'], wait: '@small' })) + t.txt(1000, 528, 'A small farm', { on: 1, off: '2@glass', wait: '@farm' }, k.mid(25));
    // the bag from the mill, the glass from the factory
    s += k.g63('b8', part(k.halo(232, FLOOR - 6, 120, 22) + k.bag63(232, FLOOR, 1.15, 0), KP({ on: 2, off: '3@bad', now: ['2@sugar'], wait: '@sugar' })) + part(k.halo(232, FLOOR - 6, 120, 22) + k.bag63(232, FLOOR, 1.15, 1), KP({ on: 3, off: 6, now: ['3@sugar'], wait: '@bad' })));
    s += t.txt(232, 320, 'From a mill', { on: 2, off: 6, wait: '@mill' }, k.mid(25)) + k.g63('g8', part(k.halo(930, FLOOR - 6, 110, 22) + k.jar63(930, FLOOR, 1, { empty: 1 }), KP({ on: 2, off: 3, now: ['2@glass'], wait: '@glass' }))) + t.txt(930, 282, 'From a factory', { on: 2, off: 3, wait: '@factory' }, k.mid(25));
    s += t.ar('M340,440 H398', [410, 440], { on: 2, off: 4, now: [], wait: '@sugar' }, NAVY, { w: 3.4, k: 1.2 }) + t.ar('M806,440 H738', [726, 440], { on: 2, off: 3, now: [], wait: '@glass' }, NAVY, { a: 180, w: 3.4, k: 1.2 });
    // the jar: with its label from sentence 4, with its seal from sentence 5
    s += jar(JX, FLOOR, Z, {}, { on: 1, off: 6, now: ['1@jar', '2@jam'], wait: 0 });
    s += part(k.jarLab63(JX, FLOOR, Z, ROWS), KP({ on: 4, off: 6, now: [], wait: '@label' }));
    s += k.g63('sl8', part(k.jarSeal63(JX, FLOOR, Z), KP({ on: 5, off: 6, now: [], wait: '@goes' })));
    // the radio
    s += part(k.halo(890, FLOOR - 6, 130, 22) + k.radio63(890, FLOOR, 1.25), KP({ on: 3, off: 4, now: ['3@radio'], wait: '@radio' })) + waves(1040, 480, { on: 3, off: 4, now: [], wait: '@warns' }) + k.sheet63(780, 210, 404, 112, text(808, 258, 'Bad sugar', { s: 'font-size:29px;font-weight:700;fill:' + RED }) + text(808, 296, 'from Hill Mill', k.fz(25)), { on: 3, off: 4, now: [], wait: '@bad' });
    // the label, large
    var row = function (i, a, b, o, bad) { var y = 210 + i * 96; return part(k.hl63(812, y, 344, 78, 10) + '<rect class="own" x="812" y="' + y + '" width="344" height="78" rx="10" fill="' + (bad ? '#F6D5CB' : '#F7F2E4') + '" stroke="' + (bad ? BAD : '#C9BB98') + '" stroke-width="2"/>' + text(834, y + 34, a, k.fz(20, bad ? RED : '#5E5338')) + text(834, y + 64, b, { s: 'font-size:28px;font-weight:700' + (bad ? ';fill:' + RED : '') }), KP(o)); };
    s += k.sheet63(784, 110, 400, 408, text(812, 166, 'Plum jam: the label', { s: 'font-size:29px;font-weight:700' }), { on: 4, off: 5, now: ['4@label'], wait: '@label' }) + t.ar('M776,440 H722', [710, 440], { on: 4, off: 5, now: [], wait: '@label' }, NAVY, { a: 180 });
    s += row(0, 'Fruit', 'Plums', { on: 4, off: 5, now: [], wait: '@fruit' }) + row(1, 'Sugar', 'White sugar', { on: 4, off: 5, now: [], wait: '@sugar' }) + row(2, 'From', 'Hill Mill', { on: 4, off: 5, now: [], wait: '@mill' }, 1);
    // what the seal shows
    s += k.duoI('certificate', 784, 180, 400, 'Who closed the jar', 'The farm', { on: 5, off: 6, now: ['5@who'], wait: '@who' }) + k.duoI('find', 784, 300, 400, 'Nobody opened it', 'The seal is not broken', { on: 5, off: 6, now: ['5@nobody'], wait: '@nobody' });
    // the shop
    s += k.g63('k8', keeper('c8', 640, 4.8, { on: 6, now: [], wait: 0 })) + t.txt(640, 220, 'A careful shop', { on: 6, wait: '@shop' }, k.mid(27)) + part(k.board63(FLOOR), KP({ on: 6, now: [], wait: 0 }));
    s += k.g63('n8', jar(300, FLOOR, 1.1, { label: 1 }, { on: 6, now: ['6@jar'], wait: 0 })) + jar(980, FLOOR, 1.1, { label: 1, seal: 1 }, { on: 6, now: [], wait: 0 });
    s += k.pill63(300, 210, 'No seal: the shop says no', 'bad', { on: 6, now: [], wait: '@refuses' }, 23) + part(k.xmark(410, 268), KP({ on: 6, now: [], wait: '@refuses' })) + k.pill63(980, 210, 'With a seal: the shop takes it', 'ok', { on: 6, now: [], wait: '@seal' }, 23);
    return { s: s, dy: 0, go: each(6, function (n, mv) {
      if (n === 2 && mv) { var u = L(2, '@sugar', 0), v = L(2, '@glass', 0); k.go('b8', mv, [[0, [-140, 0]], [u, [-140, 0]], [u + 700, [0, 0]]]); k.go('g8', mv, [[0, [140, 0]], [v, [140, 0]], [v + 700, [0, 0]]]); } else { k.go('b8', false, [[0, [0, 0]]]); k.go('g8', false, [[0, [0, 0]]]); }
      if (n === 5 && mv) { var w = L(5, '@goes', 0); k.go('sl8', mv, [[0, [0, -60]], [w, [0, -60]], [w + 700, [0, 0]]]); } else k.go('sl8', false, [[0, [0, 0]]]);
      if (n === 6 && mv) { var q = L(6, '@refuses', 0); k.go('n8', mv, [[0, [150, 0]], [q, [150, 0]], [q + 700, [0, 0]]]); } else k.go('n8', false, [[0, [0, 0]]]); }) };
  };

  S[9] = function () {
    var s = '', Z = 1.3, JX = 470, off = 6;
    var tag = function (x, y, a, b, c, o, to) { var w = Math.max(k.tw2(a, 27, 700), k.tw2(b, 21, 600)) + 44; return part((to ? '<path class="own" d="' + to + '" stroke="' + c + '" stroke-width="3" stroke-linecap="round"/>' : '') + k.hl63(x - w / 2, y, w, 76, 12) + '<rect class="own" x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="76" rx="12" fill="' + k.twoTone(c) + '"/><text class="own" x="' + x + '" y="' + (y + 33) + '" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#fff">' + a + '</text><text class="own" x="' + x + '" y="' + (y + 62) + '" text-anchor="middle" style="font-size:21px;font-weight:600;fill:#fff">' + b + '</text>', KP(o)); };
    s += keeper('c9', 1010, 4.8, { on: 0, off: off, now: [] }) + part(k.board63(FLOOR), KP({ on: 0, off: off, now: [] }));
    s += part(k.bag63(190, FLOOR, 1.05, 0), KP({ on: 0, off: '5@sugar', now: [] })) + part(k.bag63(190, FLOOR, 1.05, 1), KP({ on: 5, off: off, now: [], wait: '@sugar' }));
    s += jar(JX, FLOOR, Z, { label: 1, seal: 1 }, { on: 0, off: '5@also', now: ['1@jar'] }) + jar(JX, FLOOR, Z, { label: 1, seal: 1, bad: 1, badRow: 1 }, { on: 5, off: off, now: [], wait: '@also' });
    s += tag(JX, 98, 'Image', 'The jar', '#8A5C86', { on: 1, off: off, now: ['1@image'], wait: '@image' }) + tag(190, 256, 'Dependency', 'The sugar', '#A98B52', { on: 1, off: off, now: ['1@part'], wait: '@sugar' });
    s += tag(724, 440, 'SBOM', 'The label', '#2F6FD8', { on: 2, off: off, now: ['2@sbom'], wait: '@sbom' }, 'M656,478 H574') + tag(724, 236, 'Signature', 'The seal', '#3F8F5F', { on: 3, off: off, now: ['3@signature'], wait: '@signature' }, 'M640,274 H512');
    s += tag(1010, 98, 'The check in the cluster', 'The careful shop', '#326CE5', { on: 4, off: off, now: ['4@cluster'], wait: '@cluster' });
    s += k.pill63(764, 372, 'A seal, and bad sugar', 'bad', { on: 5, off: off, now: [], wait: '@close' }, 23);
    // back to the image of the shop
    s += k.im63(0, 480, 120, 320, 440, { v: '1.4.0', part: '', fs: 40, hh: 100 }, { on: 6, now: ['6@helen'], wait: 0 }) + t.txt(640, 610, 'The image of the shop', { on: 6, wait: 0 }, k.mid(25));
    s += k.hole63(130, 200, 270, 280, ['1. The label', 'All its parts'], { on: 6, now: ['6@label'], wait: '@label' }, 'font-size:27px;font-weight:650') + part('<circle class="own" cx="1010" cy="340" r="130" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + text(1010, 334, '2. The seal', k.mid(27)) + text(1010, 368, 'Who closed it', k.mid(27)), KP({ on: 6, now: [], wait: '@seal' }));
    return { s: s, dy: 0 };
  };
})();
