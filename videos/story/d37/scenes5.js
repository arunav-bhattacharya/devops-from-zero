/* Steps 20 to 22: when a role is right, dos and don'ts, the email comes and the turn of the viewer. */
(function () {
  var k = KIT, S = k.S, F = k.fleet, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, D = k.tokd, GOOD = '#3F8F5F', mo = k.mo;

  // step 20: four cases and their answers
  S[20] = function () {
    var s = '', Y = function (i) { return 110 + i * 133; }, H = 120, RX = 520, RW = 664, W0 = ['@look', '@look+250', '@look+500', '@look+750'], ON = ['@write', '@group', '@role', '@lock'], Q = [['One playbook', 'It has three values', 'source', ['2@playbook']], ['Some servers', 'They need other values', 'node', ['3@servers']], ['Two playbooks', 'They do the same job', 'document', ['4@playbooks']], ['A secret value', 'A password, a key', 'key', ['5@secret']]];
    Q.forEach(function (q, i) { s += part('<rect class="hl" x="90" y="' + (Y(i) - 6) + '" width="376" height="' + (H + 12) + '" rx="17"/><rect class="sheet" x="96" y="' + Y(i) + '" width="364" height="' + H + '" rx="13"/>' + k.known(q[2], 136, Y(i) + 60, 50) + text(174, Y(i) + 54, q[0], { s: 'font-size:23px;font-weight:650' }) + text(174, Y(i) + 86, q[1], { c: 'k', s: 'font-size:21px' }), KP({ on: 1, now: q[3], wait: W0[i] })) + t.ar('M466,' + (Y(i) + 60) + ' H500', [512, Y(i) + 60], { on: i + 2, wait: ON[i] }, NAVY);
      s += part('<rect class="hl" x="' + (RX - 6) + '" y="' + (Y(i) - 6) + '" width="' + (RW + 12) + '" height="' + (H + 12) + '" rx="17"/><rect class="sheet" x="' + RX + '" y="' + Y(i) + '" width="' + RW + '" height="' + H + '" rx="13"/>', KP({ on: i + 2, now: [(i + 2) + ON[i]], wait: ON[i] })) + t.ok(RX + RW - 34, Y(i) + 60, { on: i + 2, wait: ON[i] }); });
    var c = function (i) { return Y(i) + 60; };
    s += part('<rect class="own" x="' + (RX + 18) + '" y="' + (Y(0) + 14) + '" width="300" height="92" rx="11" fill="#191A1C"/><text class="mono" xml:space="preserve" x="' + (RX + 36) + '" y="' + (Y(0) + 52) + '" style="font-size:21px;fill:#D5D8DE">' + D.k('vars') + ':</text><text class="mono" xml:space="preserve" x="' + (RX + 36) + '" y="' + (Y(0) + 84) + '" style="font-size:21px;fill:#D5D8DE">  ' + k.yam('mail_port', '25') + '</text>', KP({ on: 2, now: [], wait: '@write' })) + t.txt(RX + 340, Y(0) + 54, 'In the playbook', { on: 2, wait: '@write' }, B) + t.txt(RX + 340, Y(0) + 86, 'You need no role', { on: 2, wait: '@no' }, { c: 'k', s: 'font-size:22px' });
    [['group_vars', 0, '@group'], ['host_vars', 316, '@host']].forEach(function (q) { s += part(k.folderSign(RX + 58 + q[1], c(1), 62) + mo(RX + 104 + q[1], c(1) + 8, q[0], 24), KP({ on: 3, now: [], wait: q[2] })); });
    s += part(k.folderSign(RX + 58, c(2), 62) + mo(RX + 104, c(2) + 8, 'roles/mail', 24), KP({ on: 4, now: [], wait: '@role' })) + t.txt(RX + 316, c(2) + 8, 'One folder, two playbooks', { on: 4, wait: '@role' }, { c: 'k', s: 'font-size:22px' });
    s += part(k.lockPic(RX + 56, c(3) + 4, 50) + text(RX + 100, Y(3) + 54, 'Vault', B) + text(RX + 100, Y(3) + 86, 'Before Git', { c: 'k', s: 'font-size:22px' }), KP({ on: 5, now: [], wait: '@lock' })) + t.txt(RX + 256, c(3) + 8, 'or', { on: 5, wait: '@use' }, { c: 'k' }) + part('<g transform="translate(' + (RX + 304) + ' ' + (Y(3) + 12) + ')">' + k.rack(296, 96, '', 'Secret store') + '</g>' + k.known('key', RX + 344, Y(3) + 75, 30) + text(RX + 366, Y(3) + 82, 'your secrets', { s: 'font-size:21px' }), KP({ on: 5, now: [], wait: '@store' }));
    return { s: s, dy: 0 };
  };

  // step 21
  S[21] = function () {
    return { s: k.dos([
      ['Give each value one home', 'Ansible does not tell you about a second', 2, '@one', '@ansible'],
      ['Normal values go into defaults', 'Each other place can replace them', 3, '@normal', '@place'],
      ['Search for the name first', 'A stronger place can have it too', 4, '@search', '@stronger'],
      ['Look at the plan each time', 'An empty plan: your value lost', 5, '@plan', '@empty']], [
      ['A value that changes in role vars', 'The group cannot replace it', 6, '@changes', '@group'],
      ['Repair a value only with -e', 'The next run brings the old one back', 7, '@repair', '@next'],
      ['An open password in Git', 'It stays there when you delete it', 8, '@open', '@stays']], { H: 114 }) + k.duo(652, 120, 532, 'For your values', 'Four things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }, C.BLUE[1]), dy: 0 };
  };

  // step 22: one green note, eighty euros, and the turn of the viewer
  S[22] = function () {
    k.dir = '';
    var s = '', A = k.ladder(806, 112, 378, { rh: 42, gap: 6, fs: 20, nw: 120 });
    s += part(k.door(124, 122, .92), KP({ on: 0, now: ['3@home'] })) + part(k.sticky(144, 206, 190, 86, 'mail-new', 'win', 30), KP({ on: 0, now: ['3@one'] }));
    s += t.who('cu11', 446, 196, 1.2, { on: 0, now: ['1@ingrid', '2@her'] }, { pose: 'phone' }, 'Ingrid') + k.duoI('mail', 404 - 4, 292, 376, 'Your tracking number', 'PP-4821', { on: 1, now: ['1@email'], wait: '@email' }, {}, { on: 1, wait: '@tracking' });
    s += part('<rect class="hl" x="522" y="130" width="260" height="106" rx="15"/><rect class="own" x="528" y="136" width="248" height="94" rx="12" fill="#CFE8DF" stroke="#2F7D55" stroke-width="2"/>' + text(550, 178, '80 euros', { s: 'font-size:29px;font-weight:700;fill:#1F5B3E' }) + text(550, 212, 'paid by the shop', { s: 'font-size:22px;fill:#1F5B3E' }), KP({ on: 2, now: ['2@pays'], wait: '@pays' }));
    s += [0, 1, 2, 3, 4, 5].map(function (i) { return A.step(i, { on: 3, now: i === 1 ? ['3@one'] : [], wait: L(3, '@strongest', 0) - 300 + i * 70 }); }).join('') + A.note(1, 'mail-new', 'win', { on: 3, wait: '@one' });
    s += k.duoI('ansible', 96, 446, 532, 'Ansible takes the strongest value', 'It says nothing about the others', { on: 3, off: 4, now: ['3@strongest'], wait: '@strongest' }, {}, { on: 3, off: 4, wait: '@nothing' }) + k.duo(652, 446, 532, 'So give each value one home', 'mail_host: only in group_vars', { on: 3, off: 4, now: ['3@home'], wait: '@give' }, C.OK[1]);
    s += part('<rect x="96" y="424" width="1088" height="212" rx="14" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 466, 'Your turn', B), KP({ on: 4, wait: 0 })) + k.num(286, 458, 1, { on: 4, wait: '@pick' }) + t.txt(314, 466, 'Pick one important variable', { on: 4, now: [], wait: '@pick' }) + k.num(286, 514, 2, { on: 5, wait: '@search' }) + t.chip(314, 514, 330, '$ grep -rn its_name .', { on: 5, now: [], wait: '@grep' }) + t.txt(664, 522, 'How many places give it a value?', { on: 5, wait: '@count' });
    s += t.txt(314, 578, 'Two places? Find out which one wins,', { on: 6, wait: '@two' }, B) + t.txt(314, 612, 'before you change anything', { on: 6, wait: '@before' }, { c: 'k' });
    return { s: s, dy: 0 };
  };
})();
