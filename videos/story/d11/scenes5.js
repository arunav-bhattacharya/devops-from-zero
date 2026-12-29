/* Steps 20 to 22: when you need it, the rules, the morning of Edith and the turn of the viewer. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, C = k.COL, G = k.each, P = CP.PATH, W = CP.W, CA = W.CARD, OKC = '#1F5B3E', GREEN = '#3F8F5F';

  // step 20: three questions
  S[23] = function () {
    var s = '', Y = [112, 282, 452], LX = 146, LW = 470, RX = 700, RW = 484;
    var q = function (i, sign, a, b, o, o2) { return k.num(112, Y[i] + 47, i + 1, { on: 1, wait: L(1, '@three', 0) + i * 250 }) + k.duoI(sign, LX, Y[i], LW, a, b, Object.assign({ wait: L(1, '@three', 0) + i * 250 }, o), {}, o2); };
    s += [0, 1, 2].map(function (i) { return part('<g class="own"><rect x="' + LX + '" y="' + Y[i] + '" width="' + LW + '" height="94" rx="10" fill="#F6F8FC" stroke="#8EA3C6" stroke-width="1.800" stroke-dasharray="8 7"/></g>' + text(LX + LW / 2, Y[i] + 55, '?', { a: 'middle', s: 'font-size:32px;font-weight:700;fill:#8EA3C6' }), KP({ on: 0, off: '1@three+' + i * 250, now: [] })); }).join('');
    s += q(0, 'cloud', 'A service shows your page?', 'It gives you a certificate', { on: 1, now: ['2@service'] }, { on: 2, wait: '@certificate' }) + q(1, 'node', 'A server with your own apps?', 'You look after it', { on: 1, now: ['4@server'] }, { on: 1, wait: L(1, '@three', 0) + 300 }) + q(2, 'citypower', 'Is a stop of minutes fine?', 'Think of your customers', { on: 1, now: ['6@fine'] }, { on: 1, wait: L(1, '@three', 0) + 550 });
    s += [0, 1].map(function (i) { return part('<path class="rule" d="M96,' + (Y[i] + 132) + ' H1184"/>', KP({ on: 0, now: [] })); }).join('');
    var ar = function (y, y2, o) { return t.ar('M' + (LX + LW + 8) + ',' + y + ' H' + (RX - 20), [RX - 8, y], o, NAVY); };
    s += ar(Y[0] + 47, 0, { on: 3, now: [], wait: 0 }) + k.duoI('certificate', RX, Y[0], RW, 'The service renews it', 'No nginx of your own', { on: 3, now: ['3@service'], wait: '@renews' }, { s: 'font-weight:650;fill:' + OKC }, { on: 3, wait: '@no' });
    s += ar(Y[1] + 47, 0, { on: 5, now: [], wait: 0 }) + k.duoI('nginx', RX, Y[1], RW, 'One server in front', 'A program renews the certificate', { on: 5, now: ['5@front'], wait: '@put' }, { c: 'k' }, { on: 5, wait: '@program' });
    s += ar(Y[2] + 47, 0, { on: 6, now: [], wait: '@then' }) + CP.chip(RX, Y[2] + 19, RW, 'ok', 'Yes: one copy is enough', { on: 6, now: ['6@one'], wait: '@one' });
    s += part(CP.hl([RX, Y[2] + 95, RW, 92], 12) + '<rect class="sheet" x="' + RX + '" y="' + (Y[2] + 95) + '" width="' + RW + '" height="92" rx="12"/>' + [0, 1].map(function (i) { return k.known('citypower', RX + 44 + i * 62, Y[2] + 141, 52); }).join('') + text(RX + 148, Y[2] + 134, 'No: run two copies', B) + text(RX + 148, Y[2] + 168, 'Each stop costs customers', { c: 'k' }), KP({ on: 7, now: ['7@two'], wait: '@costs' }));
    return { s: s, dy: 0 };
  };

  S[24] = function () {
    var s = k.dos([
      ['Check the date at the open door', 'Customers do not get the file', 2, '@check', '@customers'],
      ['Reload after each renewal', 'nginx reads the file only then', 3, '@reload', '@reads'],
      ['Test the settings before a reload', 'You see a fault before you use it', 4, '@test', '@fault']], [
      ['Put the private key into Git', 'Others can act as your server', 5, '@put', '@others'],
      ['Go past the red page', 'Who reads your bank number?', 6, '@go', '@who'],
      ['Renew by hand', 'A person forgets a date', 7, '@renew', '@forgets']], { H: 120 });
    s += k.duo(652, 120, 532, 'For each server in front', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }, C.BLUE[1]);
    s += part('<rect class="hl" x="90" y="560" width="1100" height="78" rx="17"/><rect class="sheet" x="96" y="566" width="1088" height="66" rx="12"/>' + k.known('node', 134, 599, 40) + text(168, 607.5, 'One server dies: its two copies die with it.', B), KP({ on: 8, now: ['8@dies'], wait: '@if' })) + part(text(1160, 607.5, 'More safety: two servers', { a: 'end', s: 'font-weight:650;fill:' + OKC }), KP({ on: 8, now: [], wait: '@safety' }));
    return { s: s, dy: 0 };
  };

  // step 22: the same morning, without the red page
  S[25] = function () {
    var s = CP.ph({ on: 0, now: ['1@edith', '3@phone'] }) + CP.page('bill', { on: 0, off: '3@pays', now: [] }) + CP.page('paid', { on: 3, now: ['3@pays'], wait: '@pays' }) + CP.server({ on: 0, now: [] }) + CP.wire('in', { on: 0 }) + CP.nginx({ on: 0, now: ['2@nginx', '5@nginx'] }, { role: 'server in front' }) + CP.card('', CA[0], CA[1], '30 November', 'old', { on: 0, off: '2@reads', now: [] }) + CP.card('', CA[0], CA[1], '29 January', 'ok', { on: 2, now: ['2@reads', '5@certificate'], wait: '@reads' }) + CP.door({ on: 0, now: ['6@door'] });
    s += CP.copy(1, { on: 0, off: '4@puts', now: [] }) + CP.copy(1, { on: 4, off: 5, now: ['4@one'], wait: '@puts' }, { state: 'off' }) + CP.copy(1, { on: 5, now: [], wait: 0 }) + CP.copy(2, { on: 0, now: ['4@two'] }) + CP.wire('c1', { on: 0, off: '4@puts' }) + CP.wire('c1', { on: 5, wait: 0 }) + CP.wire('c2', { on: 0 });
    s += t.who('cu5', 160, 512, 1.15, { on: 0, off: 5, now: ['1@edith', '3@edith'] }, {}, 'Edith') + k.duoI('restart', 262, 428, 440, 'The new line', 'Reload after each renewal', { on: 1, off: 5, now: ['1@line', '2@certificate'], wait: '@line' }) + k.duoI('test', 262, 540, 440, 'The new check', 'Asks the open door', { on: 1, off: 5, now: ['1@check'], wait: '@check' });
    s += CP.chip(724, 428, 460, 'ok', 'No red page', { on: 2, off: 5, now: ['2@red'], wait: '@no' }) + CP.chip(724, 503, 460, 'ok', 'The bill is paid', { on: 3, off: 5, now: ['3@bill'], wait: '@pays' }) + CP.chip(724, 578, 460, 'citypower', 'Copy 2 answers', { on: 4, off: 5, now: ['4@answers'], wait: '@answers' });
    s += part('<rect class="sheet" x="96" y="428" width="1088" height="206" rx="14"/>' + text(640, 512, 'A certificate proves the name until a date.', { a: 'middle', s: 'font-size:38px;font-weight:700' }), KP({ on: 5, off: 6, now: [], wait: 0 })) + part(text(640, 578, 'nginx shows the one that it loaded.', { a: 'middle', s: 'font-size:38px;font-weight:700;fill:#2B6B49' }), KP({ on: 5, off: 6, now: [], wait: '@shows' }));
    k.dir = '';
    s += part('<rect x="96" y="420" width="1088" height="222" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 464, 'Your turn', B), KP({ on: 6, now: [], wait: 0 })) + k.num(286, 456, 1, { on: 6, wait: '@read' }) + t.txt(314, 464, 'Read the end date at the door of your own site', { on: 6, now: ['6@site'], wait: '@read' }, { s: 'font-weight:600' });
    s += part('<g class="own"><rect x="286" y="478" width="780" height="112" rx="10" fill="#15171A"/></g>', KP({ on: 6, now: [], wait: '@ask' })) + t.cmd(294, 501, 764, '$ openssl s_client -connect your-site.example:443 \\', { on: 6, now: ['7@command'], wait: '@ask' }) + t.cmd(294, 534, 764, '    -servername your-site.example &lt;/dev/null 2&gt;/dev/null \\', { on: 6, now: ['7@command'], wait: '@ask' }) + t.cmd(294, 567, 764, '    | openssl x509 -noout -enddate', { on: 6, now: ['7@command'], wait: '@ask' });
    s += k.num(286, 616, 2, { on: 7, wait: '@put' }) + t.txt(314, 624, 'Put this date into a check', { on: 7, now: ['7@check'], wait: '@put' }, { s: 'font-weight:600' }) + CP.thing('a22', CP.env(.85)) + CP.thing('b22', CP.sheet(.8));
    return { s: s, dy: 0, go: G(7, function (n, mv) { CP.go('a22', mv && (n === 3 || n === 4), n === 3 ? [[L(3, '@opens', 0), P['in'], 800]] : n === 4 ? [[L(4, '@two', 0) - 900, P['in'], 700]] : 0); CP.go('b22', mv && (n === 3 || n === 4), n === 3 ? [[L(3, '@opens', 0) + 1000, P.c1, 700]] : n === 4 ? [[L(4, '@two', 0), P.c2, 700]] : 0); }) };
  };
})();
