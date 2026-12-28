/* Steps 28 to 31: all parts in one picture, a small team, dos and don'ts, the ship again and the turn of the viewer */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, I = k.ident, R = k.rights, d = k.d83, OK = d.OK, BAD = d.BAD;

  S[28] = function () {
    var s = '', field = function (x, y, w, h, n, w0) { return part('<g class="own">' + I.R(x, y, w, h, 18, '#F6F8FC', '#C3CFE3', 2) + '</g>', KP({ on: 1, now: [], wait: w0 })) + part(text(x + 22, y + 40, n, { s: 'font-size:30px;font-weight:700;fill:#1F3A78' }), KP({ on: 1, now: [], wait: w0 })); };
    s += field(110, 118, 684, 146, 'Decide', '@decide') + field(110, 276, 684, 358, 'Work', '@work') + field(808, 118, 364, 516, 'Keep', '@keep');
    s += d.room(456, 128, 320, 126, 'top', { on: 2, now: ['2@top'], wait: '@top' }, { num: 0 }) + part(text(480, 208, 'makes accounts,', { s: 'font-size:23px' }) + text(480, 238, 'hangs the rule', { s: 'font-size:23px' }), KP({ on: 2, now: [], wait: '@makes' })) + part(text(132, 206, 'no shop runs in it', { c: 'k', s: 'font-size:23px' }), KP({ on: 2, now: [], wait: '@no' }));
    s += part('<path class="own" d="M616,256 V288" stroke="#2F4F96" stroke-width="5"/>', KP({ on: 2, now: [], wait: '@rule' })) + d.roof(456, 342, 320, { on: 2, now: ['2@rule', '7@guardrail'], wait: '@rule' }, { s: 'guard' });
    s += d.room(130, 346, 300, 236, 'test', { on: 3, now: ['3@test'], wait: '@test' }, { num: 0 }) + d.badge(150, 410, 260, 'developer', 'all rights', 'test', { on: 3, now: [], wait: '@all' });
    s += d.room(456, 346, 320, 236, 'production', { on: 3, now: ['3@production'], wait: '@production' }, { num: 0 }) + d.badge(476, 396, 280, 'reader', 'looks at tables', 'production', { on: 3, now: [], wait: '@few' }) + d.badge(476, 486, 280, 'pipeline', 'changes tables', 'production', { on: 3, now: [], wait: '@few' }, { icon: 'pipeline' });
    s += part('<g class="own"><rect x="446" y="338" width="340" height="254" rx="14" fill="none" stroke="#1F5FC4" stroke-width="3"/>' + I.R(706, 572, 72, 34, 9, '#1F5FC4') + '</g><text class="onb" x="742" y="596" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">live</text>', KP({ on: 3, now: [], wait: '@production' }));
    s += d.room(828, 176, 324, 270, 'logs', { on: 4, now: ['4@logs'], wait: '@logs' }, { num: 0 }) + part(k.known('volume', 990, 300, 86) + text(990, 384, 'each change', { a: 'middle', s: 'font-size:24px;font-weight:650' }) + text(990, 416, 'of each account', { a: 'middle', c: 'k', s: 'font-size:22px' }), KP({ on: 4, now: [], wait: '@occurred' }));
    s += t.ar('M790,400 H806', [818, 400], { on: 4, now: [], wait: '@occurred' }, d.H.logs[0]) + t.ar('M780,192 H806', [818, 200], { on: 4, now: [], wait: '@occurred' }, d.H.logs[0]).replace('M780,192 H806', 'M780,200 H806') + t.ar('M280,586 V612 H850 V464', [850, 452], { on: 4, now: [], wait: '@occurred' }, d.H.logs[0], { a: -90 });
    s += part('<rect class="own" x="98" y="104" width="1086" height="542" rx="26" fill="none" stroke="#1F5FC4" stroke-width="5"/>', KP({ on: 6, now: [], wait: '@landing' })) + d.blue(930, 92, 236, 'Landing zone', { on: 6, wait: '@landing' });
    s += t.tag('Two more names', 1010, 540, { on: 5, off: 6, wait: '@names' });
    s += d.blue(230, 284, 200, 'Guardrail', { on: 7, wait: '@guardrail' });
    // the road with its rails
    s += part('<g class="own">' + I.R(884, 500, 268, 74, 6, '#5F6F8C') + '<path d="M898,537 H1140" stroke="#fff" stroke-width="4" stroke-dasharray="20 16"/><path d="M884,492 H1152 M884,582 H1152" stroke="' + OK + '" stroke-width="7" stroke-linecap="round"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<path d="M' + (900 + i * 50) + ',486 v14 M' + (900 + i * 50) + ',576 v14" stroke="#2B6B49" stroke-width="5"/>'; }).join('') + I.R(950, 544, 66, 26, 8, '#8DB4FF', '#fff', 2) + I.R(968, 548, 30, 18, 4, '#fff') + '</g>', KP({ on: 7, now: [], wait: '@drive' }));
    return { s: s, dy: 0 };
  };

  S[29] = function () {
    var s = '', X = 96, W = 1088, Y = [104, 266, 428], H = 150, mini = function (x, y, w, h, who, o, f) { return d.room(x, y, w, h, who, o, Object.assign({ num: 0, small: 1, wall: 7 }, f)); };
    var row = function (i, a, b, o, kind) { return d.box(X, Y[i], W, H, o, text(X + 28, Y[i] + 66, a, { s: 'font-size:28px;font-weight:700' }) + text(X + 28, Y[i] + 102, b, { c: 'k', s: 'font-size:23px' }), kind); };
    s += d.big(640, 380, 'All this on the first day?', { on: 1, off: 2, now: [], wait: 0 }, 42);
    s += row(0, 'You learn alone', 'no real data', { on: 2, now: ['2@learn'], wait: '@learn' }) + mini(480, Y[0] + 28, 190, 94, 'old', { on: 2, now: [], wait: '@account' }, { name: 'one account' }) + part(k.known('alarm', 740, Y[0] + 75, 60) + text(784, Y[0] + 84, 'a budget with an alarm', { s: 'font-size:24px' }) + k.tick(X + W - 36, Y[0] + 75), KP({ on: 2, now: [], wait: '@budget' }));
    s += row(1, 'The first customer', 'the work of one day', { on: 3, now: ['3@first', '4@day'], wait: '@first' }) + mini(430, Y[1] + 46, 150, 84, 'top', { on: 3, now: [], wait: '@top' }) + mini(610, Y[1] + 46, 172, 84, 'production', { on: 3, now: [], wait: '@production' }) + mini(812, Y[1] + 46, 150, 84, 'test', { on: 3, now: [], wait: '@test' });
    s += part('<g class="own"><path d="M602,' + (Y[1] + 43) + ' L622,' + (Y[1] + 14) + ' H770 L790,' + (Y[1] + 43) + ' Z" fill="' + OK + '" stroke="#2B6B49" stroke-width="2" stroke-linejoin="round"/></g><text class="onb" x="696" y="' + (Y[1] + 36) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">one rule</text>', KP({ on: 4, now: [], wait: '@rule' })) + mini(992, Y[1] + 46, 150, 84, 'logs', { on: 5, now: ['5@logs'], wait: '@logs' }, { dash: 1 }) + part(text(1067, Y[1] + 32, 'for more admins', { a: 'middle', s: 'font-size:20px;font-weight:600' }), KP({ on: 5, now: [], wait: '@more' }));
    var i, g = ''; for (i = 0; i < 20; i++) g += I.R(440 + i % 10 * 34, Y[2] + 26 + Math.floor(i / 10) * 40, 27, 30, 4, '#F1F5FC', '#5F6F8C', 3);
    s += row(2, 'Many teams', 'ten groups, twenty accounts', { on: 6, now: ['6@ten'], wait: 0 }, 'grey') + part('<g class="own">' + g + '</g>', KP({ on: 6, now: [], wait: '@twenty' })) + part(k.known('settings', 830, Y[2] + 58, 56) + text(872, Y[2] + 50, 'AWS Control Tower', { s: 'font-size:23px;font-weight:650' }) + text(872, Y[2] + 80, 'a tool makes them', { c: 'k', s: 'font-size:22px' }), KP({ on: 6, now: [], wait: '@tool' })) + part('<g class="own">' + I.R(X + 660, Y[2] + 104, 400, 34, 9, '#FBE9E3', BAD, 2) + '</g>' + text(X + 860, Y[2] + 128, 'too much for a team of three', { a: 'middle', s: 'font-size:21px;font-weight:650' }), KP({ on: 6, now: [], wait: '@much' }));
    s += d.say(X, 592, W, 'Each account is work: its people, its bill, its old things', { on: 7, now: [], wait: '@needs' }, 'look', { z: 25, h: 50 });
    return { s: s, dy: 0 };
  };

  S[30] = function () {
    var s = k.dos([
      ['Test a rule on one empty account', 'It can also stop a thing you need', 2, '@test', '@stop'],
      ['Ask for the account number', 'A name can lie, this number cannot', 3, '@ask', '@lie'],
      ['Stop a script at an unknown error', 'The next line makes it worse', 4, '@stop', '@worse']], [
      ['A shop in the top account', 'No rule from above holds there', 5, '@run', '@holds'],
      ['Work as admin all day', 'Each small mistake has all rights', 6, '@work', '@mistake'],
      ['A rule for each small thing', 'Nobody knows why a request fails', 7, '@write', '@nobody']], { H: 144 });
    return { s: s + k.duo(652, 120, 532, 'Rules for each account', 'Three things to do, three to avoid', { on: 1, off: 5, wait: '@rules' }, k.COL.BLUE[1]), dy: 0 };
  };

  S[31] = function () {
    d.prof(); var s = '', X = 622, Y = 104, W = 540, H = 530, q = d.ship('sj', X + 10, Y, W, H), a = q.a, b = q.b, T = { on: 0, off: 5, now: [] }, G = function (v, o) { return part('<g class="own">' + v + '</g>', KP(Object.assign({ off: 5, now: [] }, o))); };
    var tag = function (r, n) { return part('<g class="own">' + I.R(r[0] + 20, r[1] + 4, r[2] - 40, 42, 9, '#fff', '#24345A', 1.5) + '</g>' + text(r[0] + r[2] / 2, r[1] + 33, n, { a: 'middle', s: 'font-size:25px;font-weight:700' }), KP(T)); };
    s += t.who('Leo', 146, 220, 1.2, { on: 0, off: 5, now: ['4@leo'] }) + d.term(216, 104, 382, 200, { on: 1, off: 5, wait: '@script' }).replace('practice (moto)', 'Terminal') + [['$ ./shop-test.sh', '@script'], ['test 1, new customer: ' + d.GR('good'), '@runs'], ['test 2, sign in: ' + d.GR('good'), '@runs'], ['test 3, customer leaves: ' + d.GR('good'), '@runs']].map(function (c, i) { k.dir = ''; return t.cmd(228, 168 + i * 33, 358, c[0], { on: 1, off: 5, now: [], wait: c[1] }); }).join(''); d.prof();
    s += G(q.base, { on: 0 }) + G(q.dry, { on: 2, wait: '@walls' }) + G(q.wet, { on: 2, wait: '@small' }) + G(q.hole, { on: 1, wait: '@wrong' }) + tag(a, 'test') + tag(b, 'production') + G(q.wall, { on: 2, wait: '@walls' }) + G(q.rule, { on: 3, wait: '@rule' });
    s += d.tbl(b[0] + 24, b[1] + 62, 230, 500, 'ok', { on: 0, off: 5, now: ['3@production'] }) + d.tbl(a[0] + 16, a[1] + 62, 200, 1, 'new', { on: 2, off: 5, now: ['2@table'], wait: '@table' });
    s += d.box(96, 350, 470, 130, { on: 2, off: 5, now: ['2@customer'], wait: '@no' }, k.known('teashop', 156, 415, 68) + text(210, 406, 'Hello, Anna', { s: 'font-size:30px;font-weight:700' }) + text(210, 444, 'The sign-in works', { c: 'k', s: 'font-size:23px' }) + k.tick(540, 376), 'ok') + d.say(96, 506, 470, 'As admin in production: no', { on: 3, off: 5, now: [], wait: '@no' }, 'ok', { z: 26, h: 66 }) + d.note(331, 612, 'The walls do the work, not the care of Leo', { on: 4, off: 5, wait: '@walls' }, 'middle');
    s += t.term(96, 120, 1088, 230, 'Terminal', { on: 5, now: [], wait: 0 }) + [['$ aws sts get-caller-identity \\', '@before'], ['    --query Account --output text', '@before']].map(function (c, i) { k.dir = '~'; return t.cmd(108, 194 + i * 40, 1064, c[0], { on: 5, now: ['5@ask'], wait: c[1] }); }).join('');
    s += part([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return '<rect class="own" x="' + (122 + i * 40) + '" y="282" width="30" height="40" rx="6" fill="#2D3744" stroke="#8DB4FF" stroke-width="2"/>'; }).join(''), KP({ on: 5, now: [], wait: '@number' }));
    s += d.card(96, 390, 1088, 'find', '1. Is this number test or production?', 'Each account has a number of its own', { on: 6, now: ['6@test'], wait: '@test' }, 'look', { h: 104 }) + d.card(96, 516, 1088, 'firewall', '2. Where is the wall?', 'If one number is the answer for both, there is no wall yet', { on: 6, now: ['6@both'], wait: '@both' }, 'look', { h: 104, c: '#2F4F96' });
    return { s: s, dy: 0 };
  };
})();
