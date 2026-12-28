/* Steps 5 to 8: the paper of the doctor, the paper with everything on it, a right as one sentence, first for a door and then for the script */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, I = k.ident, R = k.rights, d = k.d81, OK = '#3F8F5F', BAD = '#B4553F', E = 'cubic-bezier(.45,0,.2,1)';
  var DOC = { who: 'cu13' }, DRUG = { who: 'work', nr: 3 }, PAT = { who: 'cu4' };
  var RX = 545, RY = 440, Z = 1.9, say = function (x, y, s, tail, o, c) { return part(k.bubble(x, y, s, tail), KP(o)); };
  var room = function (o) { return t.pic('Pharmacy', RX, RY, Z, o, {}, [0, 0]); };
  var man = function (look, x, y, z, o, f, tag, ty) { return part('<g' + (f && f.id ? ' id="' + f.id + '"' : '') + '>' + k.halo(x, y, 31 * z, 15 * z) + k.draw('Figure', x, y, z, Object.assign({}, look, f)) + '</g>', KP(o)) + (tag ? part(k.label(x, ty || y + 34, tag), KP(Object.assign({ now: [] }, o))) : ''); };
  var pack = function (id, x, y, z, o, c) { return part('<g id="' + id + '">' + k.draw('MedicineBox', x, y, 1, { s: z, c: c }) + '</g>', KP(Object.assign({ now: [] }, o))); };
  d.man = man;

  S[5] = function () {
    var s = '', PX = 884, PY = 128, PW = 300;
    s += t.txt(640, 350, 'What may this person take?', { on: 0, off: '1@doctor' }, { a: 'middle', s: 'font-size:42px;font-weight:700' }) + room({ on: 1, now: [], wait: '@pharmacy' });
    s += man(DOC, 146, 520, 2.1, { on: 1, now: ['1@doctor', '2@doctor'], wait: '@doctor' }, { pose: 'stand' }, 'Doctor');
    s += man(DRUG, 601, 402, 1.95, { on: 1, now: ['4@pharmacy', '5@no'], wait: '@pharmacy' }, { pose: 'stand', flip: 1 }) + t.pic('DrugCounter', 601, 440, 2, { on: 1, now: [], wait: '@pharmacy' }, {}, [0, 0]) + t.tag('Pharmacist', 690, 530, { on: 1, now: [], wait: '@pharmacy' });
    s += man(PAT, 455, 488, 1.95, { on: 4, now: ['4@patient', '5@patient'], wait: '@patient' }, { pose: 'stand' }, 'Patient');
    s += pack('p5', 598, 380, 1.9, { on: 4, wait: '@gets' }, '#C48C7D');
    s += R.paper('pp5', PX, PY, PW, 'Prescription', [[0, 'who: the patient', { on: 3, now: ['3@who'], wait: '@who' }], [2, 'medicine: cough syrup', { on: 3, now: ['3@medicine'], wait: '@medicine' }], [3, 'how much: one pack', { on: 3, now: ['3@much'], wait: '@much' }], [4, 'until: Friday', { on: 3, now: ['3@until'], wait: '@until' }]], { on: 2, now: ['2@prescription'], wait: '@paper' }, { bar: '#5F7393' });
    s += part(k.bubble(410, 268, 'And this one?', 450), KP({ on: 5, wait: '@second' })) + part(k.bubble(684, 190, 'No', 622), KP({ on: 5, wait: '@answer' }));
    s += pack('q5', 1034, 524, 3.4, { on: 5, wait: '@second' }, '#8DA3C4') + t.txt(1034, 572, 'The second medicine', { on: 5, wait: '@second' }, { a: 'middle', s: 'font-size:23px;font-weight:650' }) + d.empty(PX, 366, PW, 62, 'no line for it', { on: 5, now: ['6@yes'], wait: '@not' });
    s += part('<g class="own">' + I.R(PX, 592, PW, 50, 12, '#EEF1FA', '#5B6FB0', 2) + '</g>' + text(PX + PW / 2, 625, 'No yes, so it is a no', { a: 'middle', s: 'font-size:23px;font-weight:650' }), KP({ on: 6, wait: '@enough' }));
    return { s: s, dy: 0, go: d.each(6, function (n, mv) { var T = [-112, 52]; if (n === 4 && mv) { var u = L(4, '@gets', 0); k.fly('p5', mv, [[0, [0, 0], 1], [u + 300, [0, 0], 1, E], [u + 1200, T, 1]]); } else k.fly('p5', false, [[0, n < 4 ? [0, 0] : T, 1]]); }) };
  };

  S[6] = function () {
    var s = '', PX = 884, PY = 128, PW = 300, END = '4@obeys', off = { off: 3 }, O = function (o) { return Object.assign({}, o, off); };
    s += room(O({ on: 0, now: [] })) + man(DRUG, 601, 402, 1.95, { on: 0, off: '2@calls', now: ['2@pharmacist'] }, { pose: 'stand', flip: 1 }) + man(DRUG, 601, 402, 1.95, { on: 2, off: 3, wait: '@calls' }, { pose: 'phone', flip: 1 }) + t.pic('DrugCounter', 601, 440, 2, O({ on: 0, now: [] }), {}, [0, 0]) + t.tag('Pharmacist', 690, 530, O({ on: 0, now: [] }));
    s += man(DOC, 146, 520, 2.1, O({ on: 0, now: ['1@doctor'] }), { pose: 'stand' }, 'Doctor');
    s += part(k.bubble(500, 176, 'Really everything?', 578), KP({ on: 2, off: 3, wait: '@really' }));
    s += '<g id="g6">' + R.paper('pp6', PX, PY, PW, 'Prescription', [[0, 'who: the patient', { on: 1, now: ['1@patient'], wait: '@patient' }], [2, 'medicine: everything', { on: 1, now: ['1@everything'], wait: '@everything' }], [3, 'how much: everything', { on: 1, now: ['1@everything'], wait: '@everything' }], [4, 'until: no end', { on: 1, now: ['1@end'], wait: '@end' }]], { on: 1, now: [], wait: '@writes' }) + '</g>';
    // the cloud: a gate, and nobody who asks
    s += I.gate(560, 150, 330, 330, { on: 3, now: ['3@cloud', '4@cloud'], wait: '@cloud' }, { sub: 'Is it on the paper?' }) + part('<circle class="own" cx="725" cy="350" r="50" fill="#F6F8FC" stroke="#8EA3C6" stroke-width="2.400" stroke-dasharray="8 7"/>' + text(725, 440, 'Nobody asks a question', { a: 'middle', s: 'font-size:23px;font-weight:650' }) + k.known.sign('person', 725, 350, 40, '#A9B4C8'), KP({ on: 4, wait: '@nobody' }));
    s += t.ar('M410,315 H532', [544, 315], { on: 4, now: [], wait: '@each' }) + part('<g class="own">' + I.R(938, 283, 246, 64, 14, '#FBE4DC', BAD, 2.4) + '</g>' + text(1061, 324, 'Yes, to everything', { a: 'middle', s: 'font-size:25px;font-weight:700;fill:#8E4636' }), KP({ on: 4, now: [], wait: '@everything' })) + t.ar('M904,315 H916', [926, 315], { on: 4, now: [], wait: '@everything' });
    s += part('<g class="own">' + I.R(96, 520, 1088, 104, 16, '#FBEDE8', BAD, 2.2) + '</g>' + k.known('shell', 156, 572, 62) + text(206, 564, 'The counting script', { s: 'font-size:26px;font-weight:650' }) + text(206, 598, 'from its first day', { c: 'k' }) + text(1150, 583, 'everything, with everything', { a: 'end', s: 'font-size:30px;font-weight:700;fill:#8E4636' }), KP({ on: 5, now: [], wait: '@paper' }));
    return { s: s, dy: 0, go: d.each(6, function (n, mv) { var T = [-788, 60]; if (n === 3 && mv) { var u = L(3, '@cloud', 0); k.fly('g6', mv, [[0, [0, 0], 1], [u - 300 > 0 ? u - 300 : 0, [0, 0], 1, E], [u + 700, T, 1]]); } else k.fly('g6', false, [[0, n < 3 ? [0, 0] : T, 1]]); }) };
  };

  var DOOR = ['The cleaner', 'may', 'open', ['the door of', 'the archive']], SC = ['The role counter', 'may', 'delete', ['each file in', 'the folder lists']];
  S[7] = function () {
    var s = '', Y = 150, H = 120, r = R.row(96, Y, 1088, DOOR, [{ on: 2, now: ['2@cleaner', '3@who'], wait: '@cleaner' }, { on: 2, now: ['2@may', '3@may'], wait: '@may' }, { on: 2, now: ['2@open', '3@do'], wait: '@open' }, { on: 2, off: '4@safe', now: ['2@door', '3@with'], wait: '@door' }], { h: H, z: 28 });
    var x3 = r.X[3], w3 = r.W[3], DX = 560, DY = 356;
    s += t.txt(640, 330, 'What stands on such a paper?', { on: 1, off: 2, wait: '@what' }, { a: 'middle', s: 'font-size:40px;font-weight:700' });
    s += r.s + R.names(r, Y + H + 40, [{ on: 3, wait: '@who' }, { on: 3, wait: '@may' }, { on: 3, wait: '@do' }, { on: 3, wait: '@with' }]);
    s += R.field(3, x3, Y, w3, 'the safe', { on: 4, off: 5, now: ['4@safe'], wait: '@safe' }, { h: H, z: 28 }) + part('<g class="own">' + I.R(x3, Y, w3, H, 14, '#fff', BAD, 2.4, '9 8') + '</g><text x="' + (x3 + w3 / 2) + '" y="' + (Y + 80) + '" text-anchor="middle" style="font-size:58px;font-weight:700;fill:#8E4636">?</text>', KP({ on: 5, off: 6, wait: '@leave' })) + R.field(3, x3, Y, w3, DOOR[3], { on: 6, now: [], wait: 0 }, { h: H, z: 28 });
    // the things of the sentence
    s += man({ who: 'cu9' }, 230, 584, 2.35, { on: 2, now: [], wait: '@cleaner' }, { pose: 'stand' }, 'The cleaner');
    s += I.door(560, DY, 150, 220, '', '', { on: 2, now: ['2@archive', '6@door'], wait: '@door' }) + t.tag('Archive', 635, 610, { on: 2, now: [], wait: '@archive' }) + I.safe(900, DY + 20, 200, 190, { on: 4, now: ['4@safe'], wait: '@safe' }) + t.tag('Safe', 1000, 610, { on: 4, now: [], wait: '@safe' });
    s += t.ar('M330,466 H532', [544, 466], { on: 2, off: '4@safe', now: [], wait: '@open' }, OK) + t.ar('M330,466 C440,466 440,340 560,340 H800 C880,340 870,466 880,466', [890, 466], { on: 4, off: 5, now: [], wait: '@safe' }) + part('<text x="440" y="486" text-anchor="middle" style="font-size:64px;font-weight:700;fill:#8E4636">?</text>', KP({ on: 5, off: 6, wait: '@what' })) + t.ar('M330,466 H532', [544, 466], { on: 6, now: [], wait: 0 }, OK);
    s += R.frame(82, Y - 14, 1116, H + 74, { on: 6, wait: '@four' });
    return { s: s, dy: 0 };
  };

  S[8] = function () {
    var s = '', Y = 118, H = 108, r = R.row(96, Y, 1088, SC, [{ on: 2, now: ['2@counter'], wait: '@counter' }, { on: 4, now: ['4@may'], wait: '@may' }, { on: 3, now: ['3@delete'], wait: '@delete' }, { on: 3, now: ['3@each'], wait: '@each' }], { h: H, z: 27 }), BX = 560, BY = 330, g = d.geo(BX, BY, 614, 300);
    s += r.X.map(function (x, i) { return part('<g class="own">' + I.R(x, Y, r.W[i], H, 14, '#F9FAFD', R.C[i], 1.8, '9 8') + '</g>', KP({ on: 0, off: ['2@counter', '4@may', '3@delete', '3@each'][i], now: [] })); }).join('') + r.s + R.names(r, Y + H + 38, [{ on: 0 }, { on: 0 }, { on: 0 }, { on: 0 }]) + R.frame(82, Y - 14, 1116, H + 70, { on: 4, wait: '@full' });
    s += d.sc(96, 330, 380, { on: 1, now: ['1@script'], wait: '@script' }) + d.badge(96, 472, 380, { on: 1, now: ['2@role'], wait: '@role' }) + part(text(286, 612, 'A name with rights, no password', { a: 'middle', c: 'k', s: 'font-size:23px' }), KP({ on: 2, off: 6, wait: '@name' }));
    s += d.bucket(BX, BY, 614, 300, { on: 3, wait: '@thing' }, { files: { on: 3, wait: '@thing' }, list: { on: 3, wait: '@lists' }, lists: { now: ['3@lists', '4@lists'] }, inv: { now: ['5@invoices'] } });
    s += part(d.lock(g.a[0] + g.a[2] - 24, g.a[1] + 14, 46, '#5B6B85'), KP({ on: 5, now: [], wait: '@no' })) + d.mark(g.a, 'Closed for this sentence', { on: 5, wait: '@delete' });
    s += part('<rect class="own" x="96" y="592" width="380" height="50" rx="12" fill="#EEF1FA" stroke="#5B6FB0" stroke-width="2"/>' + text(286, 625, 'The cloud reads no English', { a: 'middle', s: 'font-size:23px;font-weight:650' }), KP({ on: 6, wait: '@cloud' }));
    return { s: s, dy: 0 };
  };
})();
