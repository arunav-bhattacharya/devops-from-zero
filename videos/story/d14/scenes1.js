/* Steps 2 and 3: the rule and the log of the old server, and why Emma does not clean it */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, I = k.ident, d = k.d14, X = d.TX, OK = d.OK, BAD = d.BAD, T26 = d.T26;
  var ring = function (x, y, w, o, c) { return part('<rect class="own" x="' + x + '" y="' + (y - 17) + '" width="' + w + '" height="34" rx="7" fill="none" stroke="' + (c || '#FF8F80') + '" stroke-width="3"/>', KP(Object.assign({ now: [] }, o))); };
  d.mark = ring;

  S[2] = function () {
    k.dir = d.DIR; k.shell = 'zsh'; var s = '', y = function (i) { return 172 + i * 36; }, W = 1088, C = 108;
    s += t.term(96, 100, W, 190, 'Terminal', { on: 0, now: [] }) + t.cmd(C, y(0), W - 24, '$ ', { on: 0, off: '1@script', now: [] }) + t.cmd(C, y(0), W - 24, '$ ./open-rules.sh', { on: 1, off: 5, now: ['1@script'], wait: '@script' }) + t.cmd(C, y(1), W - 24, X.oldGroup + '    22    22    for five minutes', { on: 1, off: 5, now: ['2@port'], wait: '@rule' });
    s += ring(C + 8 + 24 * 12, y(1), 32, { on: 2, off: 5, wait: '@twenty' }) + ring(C + 8 + 30 * 12, y(1), 32, { on: 2, off: 5, wait: '@twenty' }) + ring(C + 8 + 36 * 12, y(1), 200, { on: 3, off: 5, wait: '@five' });
    s += t.cmd(C, y(0), W - 24, '$ ', { on: 5, off: '5@searches', now: [], wait: 0 }) + t.cmd(C, y(0), W - 24, '$ grep "password for" auth.log | tail -3', { on: 5, now: ['5@searches'], wait: '@searches' });
    ['Failed password for invalid user guest from 203.0.113.77 ...', 'Failed password for invalid user oracle from 203.0.113.77 ...'].forEach(function (q, i) { s += t.cmd(C, y(i + 1), W - 24, q, { on: 6, now: ['6@wrong'], wait: 0 }); });
    s += t.cmd(C, y(3), W - 24, d.RD('Accepted password for test from 203.0.113.77 ...'), { on: 7, now: ['7@accepted'], wait: '@accepted' }, 1);
    // below: Emma, the server with door 22, what it accepts, the stranger
    s += t.who('Emma', 230, 500, 2.2, { on: 0, off: '4@usually', now: ['1@emma'] }, {}, 'Emma, engineer');
    s += d.srv(660, 330, 500, 280, 'The server', { on: 0, now: ['4@server'] });
    s += d.door(560, 390, 104, 218, 0, { on: 2, off: '3@still', now: ['2@door'], wait: '@door' }) + d.door(560, 390, 104, 218, 1, { on: 3, now: [], wait: '@still' }) + d.pill(612, 338, 'SSH', '', { on: 2, now: [], wait: '@ssh' });
    s += part(k.known('practice-desk', 800, 486, 64) + text(846, 496, 'Practice Desk', { s: 'font-size:30px;font-weight:650' }), KP({ on: 0, off: '2@ssh', now: [] }));
    s += t.txt(910, 470, 'Port 22 is for SSH,', { on: 2, off: 3, wait: '@ssh' }, { a: 'middle', s: T26 }) + t.txt(910, 508, 'the remote sign-in', { on: 2, off: 3, wait: '@remote' }, { a: 'middle', s: T26 });
    s += t.txt(910, 470, 'Planned: five minutes', { on: 3, off: 4, wait: '@five' }, { a: 'middle', s: T26 }) + t.txt(910, 512, 'Open since spring', { on: 3, off: 4, wait: '@minutes' }, { a: 'middle', s: T26 + ';fill:#8E4636' }) + t.txt(910, 564, 'Public address: not removed', { on: 3, off: 4, wait: '@public' }, { a: 'middle', s: T26 + ';fill:#8E4636' });
    [['key', 'With a key', 398, '@keys'], ['shell', 'With a password', 486, '@accepts']].forEach(function (q, i) { s += part('<rect class="hl" x="694" y="' + (q[2] - 6) + '" width="434" height="86" rx="16"/><g class="own">' + I.R(700, q[2], 422, 74, 12, '#fff', '#A9B9D6', 1.8) + '</g>' + k.known(q[0], 742, q[2] + 37, 48) + text(782, q[2] + 46, q[1], { s: 'font-size:25px;font-weight:650' }), KP({ on: 4, now: i ? ['4@passwords'] : ['4@keys'], wait: q[3] })) + (i ? t.no(1086, q[2] + 37, { on: 4, off: '4@passwords', wait: '@only' }) + part('<g class="own">' + I.R(700, q[2], 422, 74, 12, 'none', BAD, 3) + '</g>' + text(1106, q[2] + 45, 'allowed', { a: 'end', s: 'font-weight:650;fill:#8E4636' }), KP({ on: 4, now: [], wait: '@passwords' })) : t.ok(1086, q[2] + 37, { on: 4, wait: '@keys' })); });
    s += '<g id="st2">' + I.stranger(230, 410, 1.5, { on: 6, now: ['6@stranger'], wait: '@wrong' }, 'One stranger') + '</g>' + t.ar('M330,410 H530', [542, 410], { on: 6, off: 7, now: [], wait: '@each' }, '#8794AE') + part(k.xmark(436, 380) , KP({ on: 6, off: 7, wait: '@each' })) + part(text(436, 450, 'guest? oracle?', { a: 'middle', s: 'font-weight:650' }), KP({ on: 6, off: 7, wait: '@guesses' }));
    s += t.ar('M330,410 H640', [652, 410], { on: 7, now: [], wait: '@how' }, BAD) + d.pill(436, 370, 'test / test', 'bad', { on: 7, now: [], wait: '@test' });
    return { s: s, dy: 0, go: d.each(7, function () { k.see('st2', 1); }) };
  };

  S[3] = function () {
    var s = '', a = { on: 0, off: 5, now: [] }, i;
    s += d.list(96, 130, 400, 'Way in', 1, [['Port 22, all addresses', { on: 0, off: '1@deletes', now: [] }, 'bad'], ['empty', { on: 1, off: 5, now: [], wait: '@deletes' }, 'grey']], { on: 0, off: 5, now: [] });
    s += I.stranger(180, 430, 1.25, { on: 1, off: 2, now: [], wait: '@stranger' }, 'A new stranger') + d.stop(256, 574, 430, { on: 1, off: 2, now: [], wait: '@stranger' });
    s += d.srv(660, 120, 524, 500, 'The old server', a) + d.door(574, 330, 96, 206, 1, { on: 0, off: '1@deletes', now: [] }) + d.door(574, 330, 96, 206, 0, { on: 1, off: 5, now: ['1@deletes', '2@door'], wait: '@deletes' });
    s += I.stranger(790, 268, 1.05, { on: 0, off: 5, now: [] }, 0) + t.txt(856, 262, 'A strange program', { on: 0, off: 5 }, { s: T26 }) + t.txt(856, 294, 'still runs', { on: 2, off: 5, wait: '@still' }, { s: 'font-size:23px;font-weight:650;fill:#8E4636' }) + d.cpu(700, 348, 440, 100, { on: 2, off: 5, now: ['2@runs'], wait: '@program' }, 1);
    [['key', 'A new key?', '@key'], ['source', 'A changed program?', '@changed'], ['person', 'What more?', '@nobody']].forEach(function (q, j) { var n = j === 2 ? 4 : 3; s += part('<g class="own">' + I.R(700, 410 + j * 66, 440, 56, 11, '#EEF1F6', '#8EA3C6', 2, '8 7') + '</g>' + k.known(q[0], 732, 438 + j * 66, 38, { c: '#8794AE' }) + text(764, 446 + j * 66, q[1], { s: 'font-size:23px;font-weight:600' }), KP({ on: n, off: 5, now: [], wait: q[2] })); });
    s += part(text(296, 412, 'Clean it?', { a: 'middle', s: 'font-size:40px;font-weight:700' }), KP({ on: 3, off: 5, wait: '@clean' })) + d.pill(296, 470, 'Nobody knows what is different', 'bad', { on: 4, off: 5, now: [], wait: '@nobody' });
    // the load balancer, two copies, the place of the new server
    var b = { on: 5, now: [], wait: 0 };
    s += part('<rect class="hl" x="180" y="298" width="96" height="96" rx="26"/>' + k.known('load-balancer', 228, 346, 80) + text(228, 420, 'Load balancer', { a: 'middle', s: 'font-size:22px;font-weight:650' }), KP({ on: 5, now: ['5@load'], wait: '@load' })) + part(k.known('person', 128, 180, 46) + k.known('person', 186, 180, 46) + k.known('person', 244, 180, 46) + text(186, 236, 'All customers', { a: 'middle', s: 'font-size:22px;font-weight:600' }), KP({ on: 5, now: [], wait: '@customers' })) + t.ar('M228,250 V284', [228, 296], { on: 5, now: [], wait: '@customers' }, OK, { a: 90 });
    s += d.srv(480, 120, 330, 190, 'Second copy', { on: 5, now: ['5@copy'], wait: '@second' }) + part(k.known('practice-desk', 540, 226, 52) + text(578, 235, 'Practice Desk', { s: 'font-size:24px;font-weight:650' }), KP({ on: 5, wait: '@second' })) + t.ar('M280,346 H380 V215 H456', [468, 215], { on: 5, now: [], wait: '@there' }, OK, { w: 5 });
    s += d.srv(480, 420, 330, 190, 'Old server', b, 'dead') + I.stranger(560, 520, .85, b, 0) + t.txt(616, 529, 'no customers', b, { s: 'font-size:23px;font-weight:600' }) + d.stop(292, 402, 515, { on: 9, now: [] });
    s += part('<rect class="hl" x="863" y="103" width="328" height="534" rx="24"/><g class="own">' + I.R(870, 110, 314, 520, 18, '#F0F6EE', '#6D9A7A', 2.4) + '</g>' + k.known('cloud', 902, 144, 38, { c: '#6D9A7A' }) + text(930, 153, 'Test account', { s: T26 }), KP({ on: 7, now: ['7@test'], wait: '@test' })) + d.dash(894, 280, 266, 180, { on: 6, now: ['6@new'], wait: '@new' }, 'A new server') + t.txt(1027, 540, 'No customer yet', { on: 7, wait: '@customer' }, { a: 'middle', c: 'k', s: 'font-size:23px' });
    return { s: s, dy: 0 };
  };
})();
