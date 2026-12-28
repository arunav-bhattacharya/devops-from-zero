/* Step 9: what a build makes from the files of the shop. Step 14: a release is a decision, a deployment is the work. */
(function () {
  var k = KIT, S = k.S, t = k.work, D = k.D1, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, BLUE = '#2F6FD8', BUILD = '#8A6B45', REL = '#B0642F', DEP = '#5A66B8';
  var MID = function (s) { return { a: 'middle', s: s || D.S22 }; };

  // step 9: text goes in, a program comes out
  S[9] = function () {
    var s = '', FX = 96, FW = 362, MX = 512, MW = 256, PX = 854, PW = 330, H = 228, PY = 150;
    var file = function (y, name, a, b, o, more) { return D.card(FX, y, FW, 124, k.known('source', FX + 34, y + 32, 34) + '<text class="mono" x="' + (FX + 60) + '" y="' + (y + 39) + '" style="font-size:21px;font-weight:650">' + name + '</text><path class="rule" d="M' + (FX + 16) + ',' + (y + 58) + ' h' + (FW - 32) + '"/>' + (a ? k.mono(FX + 20, y + 100, a) : ''), o) + (more || ''); };
    s += t.txt(FX, 122, 'Text', { on: 2, wait: '@text' }, { s: 'font-size:26px;font-weight:700' }) + t.txt(PX, 122, 'One program', { on: 3, wait: '@program' }, { s: 'font-size:26px;font-weight:700' });
    // the files
    s += file(140, 'price.py', '', '', { on: 2, wait: '@price', now: ['2@price', '5@text'] }) + part(k.mono(FX + 20, 240, 'return book + GIFT_WRAP'), KP({ on: 2, off: '7@changes', wait: '@price', now: [], cls: 'code' })) + part('<rect class="own" x="' + (FX + 10) + '" y="217" width="' + (FW - 20) + '" height="34" rx="7" fill="#DCE6F6"/>' + k.mono(FX + 20, 240, 'return book'), KP({ on: 7, wait: '@changes', now: ['7@line'], cls: 'code' }));
    s += file(282, 'order.py', 'pay(price(book, wrap))', '', { on: 2, wait: '@order', now: ['2@order', '5@text'] });
    var pc = function (o) { return k.duoI('package', FX, 424, FW, 'Finished parts', 'From other people', o, { c: 'k' }); };
    s += pc({ on: 4, off: '6@missing', wait: '@parts', now: ['4@parts'] }) + pc({ on: 7, wait: 0, now: [] });
    s += part('<rect class="own" x="' + FX + '" y="424" width="' + FW + '" height="94" rx="11" fill="#FBEAE4" stroke="' + D.BAD + '" stroke-width="2.500" stroke-dasharray="9 7"/>' + k.xmark(FX + 48, 471) + text(FX + 84, 479, 'This part is missing', { s: 'font-size:24px;' + D.RED }), KP({ on: 6, off: 7, wait: '@missing', now: ['6@missing'] }));
    // the machine
    s += part('<rect class="hl" x="' + (MX - 8) + '" y="202" width="' + (MW + 16) + '" height="246" rx="28"/><g class="own"><path d="M' + (MX + 26) + ',400 h26 v44 h-26 z M' + (MX + MW - 52) + ',400 h26 v44 h-26 z" fill="#C3CEE0" stroke="#8D9BB5" stroke-width="1.200"/><rect x="' + MX + '" y="210" width="' + MW + '" height="196" rx="22" fill="' + k.twoTone(BUILD) + '"/></g>' + k.known('d1build', MX + MW / 2, 282, 96) + '<text class="own" x="' + (MX + MW / 2) + '" y="376" text-anchor="middle" style="font-size:36px;font-weight:700;fill:#fff">Build</text>', KP({ on: 1, wait: '@machine', now: ['1@build', '4@machine', '5@build', '8@build'] }));
    [[202, 270], [344, 312], [471, 356]].forEach(function (q, i) { [[4, i === 2 ? '6@missing' : 7, i === 2 ? '@adds' : '@takes'], [8, 99, '@needs']].forEach(function (v) { s += t.ar('M466,' + q[0] + ' C486,' + q[0] + ' 474,' + q[1] + ' 490,' + q[1], [502, q[1]], { on: v[0], off: v[1], wait: v[2], now: [] }, D.GREY, { w: 3.800, k: 1.300 }); }); });
    [[4, '6@stops', '@makes'], [8, 99, '@new']].forEach(function (v) { s += t.ar('M776,308 H828', [844, 308], { on: v[0], off: v[1], wait: v[2], now: [] }, D.GOOD, { w: 5, k: 1.700 }); });
    s += part(k.xmark(804, 308), KP({ on: 6, off: 7, wait: '@stops', now: [] })) + D.pill(MX + MW / 2, 128, 'The build stops', D.BAD, { on: 6, off: 7, wait: '@stops', now: ['6@stops'] }, { mid: 1, z: 26 });
    // the program
    s += part('<rect class="own" x="' + PX + '" y="' + PY + '" width="' + PW + '" height="' + H + '" rx="13" fill="#F3F6FB" stroke="#9AA8C2" stroke-width="2.200" stroke-dasharray="10 8"/>' + D.big(PX + PW / 2, PY + 140, '?', 76, '#9AA8C2', 'middle'), KP({ on: 3, off: '4@makes', wait: '@customers', now: ['3@program'] }));
    s += D.page(PX, PY, PW, H, { on: 4, wait: '@makes', now: ['4@program', '5@program', '6@shop', '7@program'] }) + D.price(PX, PY, H, '€25', { on: 4, off: '8@new', wait: '@makes', now: [] }) + D.price(PX, PY, H, '€20', { on: 8, wait: '@new', now: [] });
    s += D.pill(PX + PW / 2, 400, 'A computer can start it', D.GOOD, { on: 4, off: 6, wait: '@makes+400', now: [] }, { mid: 1, z: 22 }) + D.pill(PX + PW / 2, 400, 'The old shop still runs', D.GOOD, { on: 6, off: 7, wait: '@old', now: ['6@old'] }, { mid: 1, z: 22 }) + D.pill(PX + PW / 2, 400, 'Still the old program', D.GREY, { on: 7, off: '8@new', wait: '@program', now: ['7@program'] }, { mid: 1, z: 22 }) + D.pill(PX + PW / 2, 400, 'The new program', D.GOOD, { on: 8, wait: '@new', now: ['8@new'] }, { mid: 1, z: 22 });
    // the foot
    s += k.duoI('source', 96, 548, 530, 'Text', 'Olivia can read it and change it', { on: 2, off: 8, wait: '@text', now: ['5@text'] }, { c: 'k' }) + k.duoI('bookshop', 654, 548, 530, 'Program', 'A computer can start it', { on: 3, off: 8, wait: '@program', now: ['5@program'] }, { c: 'k' });
    s += k.duoI('d1build', 96, 548, 1088, 'Each change of the text needs a new build', 'Without it, the customers keep the old program', { on: 8, wait: 0, now: ['8@change'] }, { c: 'k' }, { on: 8, wait: '@needs' });
    return { s: s };
  };

  // step 14: two lanes. Above, people decide; below, the machine works
  S[14] = function () {
    var s = '', Y1 = 140, Y2 = 366, H = 206, CF = 366, CM = 782, CW = 388, one = { on: 1, off: 5 };
    [[Y1, 'Release', 'People decide', REL, 'person', '@decided', '2@released', '8@release', 2], [Y2, 'Deployment', 'The machine works', DEP, 'd1deploy', '@machine', '3@deployed', '8@deploy', 3]].forEach(function (q) {
      s += part('<rect class="hl" x="89" y="' + (q[0] - 7) + '" width="1102" height="' + (H + 14) + '" rx="23"/><rect class="own" x="96" y="' + q[0] + '" width="1088" height="' + H + '" rx="17" fill="#F6F9FE" stroke="' + q[3] + '" stroke-opacity=".55" stroke-width="2.200"/>', KP({ on: 1, wait: '@two', now: [q[7]] }));
      s += part(k.known(q[4], 136, q[0] + 62, 50, { c: q[3] }) + text(172, q[0] + 71, q[1], { s: 'font-size:27px;font-weight:700' }) + text(112, q[0] + 128, q[2], { s: 'font-size:23px;font-weight:600' }), KP({ on: q[8], wait: q[5], now: [q[6], q[7]] }));
    });
    s += [[Y1, 2, '@decided'], [Y2, 3, '@machine']].map(function (q) { return part(D.big(216, q[0] + 124, '?', 64, '#9AA8C2', 'middle'), KP({ on: 1, off: q[1] + q[2], wait: '@names', now: [] })); }).join('');
    // one click, two results
    s += D.btn(380, 321, { on: 1, off: 5, wait: '@click', now: ['1@click', '4@click'] });
    s += t.ar('M560,316 C586,300 584,246 624,244', [640, 243], { on: 2, off: 5, wait: '@decided', now: [] }, REL, { w: 4.500, k: 1.500 }) + t.ar('M560,396 C586,412 584,468 624,470', [640, 470], { on: 3, off: 5, wait: '@machine', now: [] }, DEP, { w: 4.500, k: 1.500 });
    s += t.who('Olivia', 712, 304, 1.450, { on: 2, off: 5, wait: '@olivia', now: ['2@olivia'] }, {}, 0) + t.txt(792, 212, 'Customers may have', { on: 2, off: 5, wait: '@customers' }, { s: 'font-size:26px;font-weight:650' }) + t.txt(792, 246, 'version 42', { on: 2, off: 5, wait: '@version' }, { s: 'font-size:26px;font-weight:650' }) + D.pill(792, 270, 'Released', REL, { on: 2, off: 5, wait: '@released', now: ['2@released'] }, { z: 24 });
    s += part('<g transform="translate(652 398)">' + D.pack(0, 0, 236, 144, 'Version 42') + '</g>', KP({ on: 3, off: 5, wait: '@put', now: ['3@version'] })) + t.txt(912, 446, 'In production', { on: 3, off: 5, wait: '@production' }, { s: 'font-size:26px;font-weight:650' }) + D.pill(912, 470, 'Deployed', DEP, { on: 3, off: 5, wait: '@deployed', now: ['3@deployed'] }, { z: 24 });
    s += D.pill(640, 588, 'One click, so it looks like one thing', D.GREY, { on: 4, off: 5, wait: '@both', now: ['4@looks'] }, { mid: 1, z: 26 });
    // the second example: Friday and Monday
    [[CF, 'Friday', '@gift'], [CM, 'Monday', '@monday']].forEach(function (q) { s += t.txt(q[0] + CW / 2, 122, q[1], { on: 5, wait: q[2] }, MID('font-size:27px;font-weight:700')); });
    s += part('<path class="own" d="M768,104 V572" stroke="#9AA8C2" stroke-width="2.600" stroke-dasharray="9 8"/>', KP({ on: 5, wait: '@monday', now: [] }));
    s += k.duoI('d1gift', CM, Y1 + 56, CW, 'A page for gift cards', 'It must open on Monday', { on: 5, off: '7@person', wait: '@gift', now: ['5@gift', '5@open'] }, { c: 'k' }, { on: 5, off: '7@person', wait: '@open' });
    var gift = function (x, y, open, o) { return D.card(x, y, CW, 166, '<path class="own" d="M' + x + ',' + (y + 46) + ' V' + (y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + CW - 12) + ' a12,12 0 0 1 12,12 V' + (y + 46) + ' Z" fill="' + (open ? '#E3EFE3' : '#E9EDF4') + '"/>' + k.known('bookshop', x + 28, y + 23, 32) + text(x + 52, y + 31, 'Gift cards', { s: 'font-size:23px;font-weight:650' }) + k.known(open ? 'd1gift' : 'secret', x + 56, y + 106, 66) + text(x + 104, y + 100, open ? 'Open' : 'Switch is off', { s: 'font-size:26px;' + (open ? D.GRN : 'font-weight:650') }) + text(x + 104, y + 134, open ? 'Customers can buy' : 'No customer sees it', { s: 'font-size:22px' }), o); };
    s += gift(CF, Y2 + 20, 0, { on: 6, wait: '@deploys', now: ['6@closed'] }) + D.pill(CF + CW / 2, 588, 'Deployed on Friday', DEP, { on: 7, wait: '@deployed', now: ['7@deployed'] }, { mid: 1, z: 25 });
    s += D.crowd(CF + 72, Y1 + 88, 3, 100, 1.040, { on: 6, wait: '@customers', now: [] }) + t.txt(CF + CW / 2, Y1 + 186, 'The customers have the old shop', { on: 6, wait: '@customers' }, MID('font-size:22px;font-weight:600'));
    s += t.who('Olivia', CM + 66, Y1 + 172, 1.500, { on: 7, wait: '@person', now: ['7@person'] }, {}, 0) + part('<g class="own"><rect x="' + (CM + 170) + '" y="' + (Y1 + 56) + '" width="150" height="72" rx="36" fill="' + D.GOOD + '"/><circle cx="' + (CM + 284) + '" cy="' + (Y1 + 92) + '" r="29" fill="#fff"/></g>' + text(CM + 245, Y1 + 168, 'Switch is on', { a: 'middle', s: 'font-size:24px;font-weight:650' }), KP({ on: 7, wait: '@opens', now: ['7@opens'] }));
    s += gift(CM, Y2 + 20, 1, { on: 7, wait: '@opens', now: [] }) + D.pill(CM + CW / 2, 588, 'Released on Monday', REL, { on: 7, wait: '@released', now: ['7@released'] }, { mid: 1, z: 25 });
    return { s: s };
  };
})();
