/* Steps 20 to 22: when you need it, dos and don'ts, the garden gate again. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, label = k.label, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, TF = k.TF;
  var o = function (on, w, now, off) { return { on: on, wait: w, now: now || [], off: off }; };

  S[20] = function () {
    var s = '', H = 252, row = function (i, y, a, bb, on, w, now) { return part('<rect class="hl" x="90" y="' + (y - 6) + '" width="532" height="' + (H + 12) + '" rx="20"/><rect class="sheet" x="96" y="' + y + '" width="520" height="' + H + '" rx="14"/>', KP(o(1, w, now))) + k.num(130, y + 34, i, o(1, w)) + part(text(160, y + 43, a, { s: 'font-size:26px;font-weight:650' }), KP(o(1, w))) + part(text(160, y + 77, bb, { c: 'k' }), KP(o(on, 0))); };
    var Y1 = 100, Y2 = 384;
    s += row(1, Y1, 'One or two containers', 'On one computer', 2, '@two', ['2@containers']) + row(2, Y2, 'Servers, networks, storage', 'Other people must build them again', 4, '@two+400', ['4@servers']);
    s += part(k.known('laptop', 170, Y1 + 170, 84), KP(o(2, '@computer'))) + part(k.crate(250, Y1 + 126, 156, 88, 'shop', { fs: 22 }), KP(o(2, '@one'))) + part(k.crate(424, Y1 + 126, 156, 88, 'data', { fs: 22, c: '#6E7F99' }), KP(o(2, '@two')));
    [['node', '@servers'], ['network', '@networks'], ['disk', '@storage']].forEach(function (q, i) { s += part(k.known(q[0], 176 + i * 112, Y2 + 170, 84), KP(o(4, q[1]))); });
    s += part(k.known('person', 540, Y2 + 170, 84), KP(o(4, '@people', ['4@people'])));
    s += t.ar('M626,' + (Y1 + H / 2) + ' H674', [688, Y1 + H / 2], o(3, 0), NAVY, { w: 4 }) + t.ar('M626,' + (Y2 + H / 2) + ' H674', [688, Y2 + H / 2], o(5, 0), NAVY, { w: 4 });
    s += part('<rect class="hl" x="694" y="' + (Y1 - 6) + '" width="496" height="' + (H + 12) + '" rx="20"/><rect class="sheet" x="700" y="' + Y1 + '" width="484" height="' + H + '" rx="14"/>' + k.known('docker', 760, Y1 + 62, 76) + text(814, Y1 + 56, 'Docker Compose', { s: 'font-size:28px;font-weight:650' }) + text(814, Y1 + 90, 'is enough', { s: 'font-size:24px;font-weight:650;fill:#2B6B49' }) + k.tick(1148, Y1 + 48), KP(o(3, '@compose', ['3@compose'])));
    s += part('<g class="own"><rect x="724" y="' + (Y1 + 122) + '" width="436" height="50" rx="10" fill="#15171A"/></g><text class="mono" x="744" y="' + (Y1 + 154) + '" style="font-size:22px;fill:#E9EBEE">docker compose up</text>', KP(o(3, '@enough'))) + t.txt(724, Y1 + 218, 'Also a file:', o(3, '@file'), { c: 'k' }) + part('<text class="mono" x="856" y="' + (Y1 + 218) + '" style="font-size:22px;font-weight:700">compose.yaml</text>', KP(o(3, '@file', ['3@file'])));
    s += part('<rect class="hl" x="694" y="' + (Y2 - 6) + '" width="496" height="' + (H + 12) + '" rx="20"/><rect class="sheet" x="700" y="' + Y2 + '" width="484" height="' + H + '" rx="14"/>' + k.known('terraform', 760, Y2 + 62, 76) + text(814, Y2 + 56, 'Terraform', { s: 'font-size:28px;font-weight:650' }) + text(814, Y2 + 90, 'One tool, one language', { c: 'k' }) + k.tick(1148, Y2 + 48), KP(o(5, '@terraform', ['5@terraform', '5@language'])));
    s += part('<text class="mono" x="724" y="' + (Y2 + 186) + '" style="font-size:24px;font-weight:700">main.tf</text><path class="own" d="M846,' + (Y2 + 178) + ' H894 m-11,-10 l12,10 l-12,10" fill="none" stroke="#3767B8" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' + ['docker', 'cloud', 'github', 'network'].map(function (q, i) { return k.known(q, 932 + i * 66, Y2 + 178, 54); }).join(''), KP(o(5, '@many', ['5@platforms'])));
    return { s: s, dy: 0 };
  };

  S[21] = function () {
    var s = k.dos([
      ['Read the last line of the plan aloud', 'One small edit can destroy a thing', 2, '@read', '@small'],
      ['Commit the lock file', 'All work with the same provider', 3, '@commit', '@same'],
      ['Build it one time as a test', 'Only this shows that nothing is missing', 4, '@build', '@only']], [
      ['Commit the state', 'It can hold passwords', 5, '@commit', '@passwords'],
      ['Change a thing by hand', 'The next apply takes your change away', 6, '@change', '@next'],
      ['Write yes before you read', 'Terraform has no way back', 7, '@write', '@back']], { H: 122 });
    s += k.duo(652, 120, 532, 'From the first file on', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }, C.BLUE[1]);
    return { s: s + part('<rect class="hl" x="90" y="566" width="1100" height="74" rx="17"/><rect class="sheet" x="96" y="572" width="1088" height="62" rx="12"/>' + k.known('database', 134, 603, 40) + text(168, 611.5, 'Think of the data: the file does not keep it', B), KP({ on: 8, now: ['8@data'], wait: '@think' })), dy: 0 };
  };

  // step 22: the same call, but now the setup is in Git
  S[22] = function () {
    k.dir = 'teashop'; var s = '', PX = 96, PW = 330;
    // the phone of Rosa, the people
    s += t.phone(PX, 96, PW, { on: 0, now: [] }, { h: 380, name: 'Office' });
    s += t.chat(PX, 96, PW, [{ t: 'The new server is ready.', o: o(1, '@again') }, { t: 'Where is the setup?', o: o(1, '@dead') }, { me: 1, t: 'In Git: teashop', o: o(1, '@git', ['1@git']) }, { t: 'The shop is open!', o: o(3, '@open', ['3@open']) }], { at: 112, gap: 14 });
    s += t.who('Rosa', 508, 198, 1.05, { on: 0, now: ['3@rosa'] }, {}, 0) + t.txt(576, 148, 'Rosa', { on: 0 }, { s: 'font-size:26px;font-weight:650' }) + t.txt(576, 182, 'At the garden gate', { on: 0, off: '3@stays' }, { c: 'k' }) + t.txt(576, 182, 'Stays on holiday', o(3, '@stays', ['3@holiday']), { s: 'font-weight:650;fill:#2B6B49' });
    // the terminal of the office
    var TX = 446, TW = 440, y = function (i) { return 292 + i * 32; }, c = function (i, q, op) { return t.cmd(TX + 10, y(i), TW - 20, q, op); };
    s += t.term(TX, 226, TW, 250, 'The office', o(2, '@office')) + c(0, k.idle(), o(2, '@office', [], '2@init')) + c(0, '$ terraform init', o(2, '@init', ['2@init'])) + c(1, '$ terraform apply', o(2, '@apply', ['2@apply'])) + c(2, 'Plan: 2 to add, 0 to change, ...', o(3, '@plan', ['3@plan'])) + c(3, '  Enter a value: <tspan font-weight="700" fill="#6FD38F">yes</tspan>', o(3, '@yes', ['3@yes'])) + c(4, 'Apply complete! Resources: 2 ...', o(3, '@shop', ['3@shop'])) + t.ok(TX + TW - 34, y(5), o(3, '@open'));
    // the plan of the opening, small, with its green field
    var z = .68, BX = 906, BY = 122; s += part('<rect class="hl" x="' + (BX - 14) + '" y="' + (BY - 14) + '" width="290" height="346" rx="18"/><g class="own" transform="translate(' + (BX + 4) + ' ' + BY + ') scale(' + z + ')">' + k.plan31(0, 0, 'base') + k.plan31(0, 0, 'full') + '</g><text class="mono" x="' + (BX + 4 + 192 * z) + '" y="' + (BY + 262 * z) + '" text-anchor="middle" style="font-size:30px;font-weight:700;fill:#1F5B3E">main.tf</text>', KP(o(1, '@setup', ['1@setup', '2@folder', '4@write'])));
    s = '<g id="g22">' + s + '</g>';
    s += part('<rect x="96" y="500" width="1088" height="140" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 546, 'Your turn', B), KP(o(5, 0))) + k.num(286, 538, 1, o(5, '@choose')) + t.txt(314, 546, 'Choose one server or service', o(5, '@choose', ['5@service']), B) + t.txt(690, 546, 'Can another person build it again?', o(5, '@can'), { c: 'k' }) + k.num(286, 598, 2, o(6, '@write')) + t.txt(314, 606, 'Write its first three settings into a file', o(6, '@write'), B);
    s += part('<rect class="hl" x="90" y="494" width="1100" height="152" rx="18"/><rect class="sheet" x="96" y="500" width="1088" height="140" rx="12"/>' + text(640, 560, 'Write down what must exist', { a: 'middle', s: 'font-size:32px;font-weight:700;fill:#1D4FA3' }), KP(o(4, '@write', [], 5))) + t.txt(640, 608, 'The tool compares it with the real world, and makes the difference', o(4, '@compares', [], 5), { a: 'middle' });
    var go = {}, E = 'cubic-bezier(.45,0,.2,1)'; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { if (n === 4 && mv) k.fly('g22', mv, [[0, [0, 64], 1], [60, [0, 64], 1, E], [560, [0, 0], 1]]); else k.fly('g22', false, [[0, [0, n < 4 ? 64 : 0], 1]]); }; });
    return { s: s, dy: 0, go: go };
  };
})();
