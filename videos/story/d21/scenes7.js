/* Steps 22 to 24: when Compose is enough, dos and don'ts, and ten o'clock again. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, each = k.each, T20 = 'font-size:20px;font-weight:600', all = { on: 0, now: [] }, RX = 840, RW = 344;

  S[22] = function () {
    var s = '', X = 146, WD = 470, QX = 748, QW = 436, Y = [104, 256, 470], Q = [
      ['One container?', 'With no database', 2, '@one', '@database', 'container', 'docker run', 'One command is enough', 2, '@docker', '@command'],
      ['Two or more containers?', 'On one computer', 3, '@two', '@computer', 'settings', 'A Compose file', 'compose.yaml', 3, '@write', '@compose'],
      ['Open when the server dies?', 'Then it needs many servers', 5, '@must', '@dies', 'cluster', 'Kubernetes', 'It needs much more work', 7, '@kubernetes', '@work']];
    Q.forEach(function (r, i) { var y = Y[i], g = { on: r[8], now: [r[8]], wait: r[9] }, w = L(1, '@three', 0) + i * 200;
      s += k.num(112, y + 47, i + 1, { on: 1, wait: w }) + part('<rect class="own" x="' + X + '" y="' + y + '" width="' + WD + '" height="94" rx="10" fill="#fff" fill-opacity=".6" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + text(X + 24, y + 55, ['How many containers?', 'How many computers?', 'Must it always be open?'][i], { c: 'k' }), KP({ on: 1, off: r[2] + r[3], now: [], wait: w }));
      s += k.duo(X, y, WD, r[0], r[1], { on: r[2], now: [r[2]], wait: r[3] }, '#8DA3C4', {}, { on: r[2], wait: r[4] });
      s += t.ar('M' + (X + WD + 10) + ',' + (y + 47) + ' H' + (QX - 24), [QX - 12, y + 47], g, GREEN) + part(text((X + WD + QX) / 2, y + 34, 'Yes', { a: 'middle', s: t.bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duoI(r[5], QX, y, QW, r[6], r[7], g, {}, { on: r[8], wait: r[10] }); });
    [['laptop', 'A laptop', '@laptop'], ['pipeline', 'A test pipeline', '@pipeline'], ['server21', 'One server', '@server']].forEach(function (q, i) { var x = 146 + i * 350, w = 338; s += part('<rect class="hl" x="' + (x - 6) + '" y="366" width="' + (w + 12) + '" height="72" rx="15"/><rect class="sheet" x="' + x + '" y="372" width="' + w + '" height="60" rx="11"/>' + k.known(q[0], x + 36, 402, 38) + text(x + 66, 410, q[1], { s: 'font-size:23px;font-weight:650' }), KP({ on: 4, now: ['4' + q[2]], wait: q[2] })) + part(k.tick(x + w - 28, 402), KP({ on: 4, now: [], wait: q[2] })); });
    s += k.duoI('settings', QX, Y[2], QW, 'Compose is not enough', 'It knows only one computer', { on: 6, off: '7@kubernetes', now: ['6@compose'], wait: '@compose' }, {}, { on: 6, off: '7@kubernetes', wait: '@one' });
    s += part([0, 1, 2].map(function (i) { return '<g transform="translate(' + (QX + i * 148) + ' 580)">' + k.rack(140, 64, '', '') + '</g>'; }).join(''), KP({ on: 7, now: [], wait: '@many' })) + part('<g transform="translate(146 580)">' + k.rack(470, 64, 'dead', 'The server is dead') + '</g>', KP({ on: 5, now: [], wait: '@dies' }));
    return { s: s, dy: 0 };
  };
  k.known.add('server21', 'Server', '#4E6286', '<g transform="scale(.66) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01M12 7h5M12 17h5"/></g>');

  S[23] = function () {
    return { s: k.dos([
      ['Put the file into Git', 'The team sees who changed what', 2, '@put', '@team'],
      ['Give an exact version', 'All people get the same database', 3, '@give', '@same'],
      ['Let the check read the answer', 'A zero can hide an error', 4, '@let', '@zero']], [
      ['Wait with a fixed pause', 'The data grows, the pause does not', 5, '@wait', '@data'],
      ['Open the port of the database', 'Only the app talks to it', 6, '@open', '@only'],
      ['Type -v from habit', 'It deletes your data', 7, '@type', '@deletes']]) + k.duoI('nailbox', 652, 120, 532, 'An open shop', 'Three things to do, three to avoid', { on: 1, off: 2, wait: '@rules' }, {}, { on: 1, off: 2, wait: '@rules' }), dy: 0 };
  };

  S[24] = function () {
    var T = k.T21(), s = T.s + T.idle('2@types'), O = '6@open';
    s += T.l(0, '$ docker compose up -d', { on: 2, off: O, now: ['2@command'], wait: '@types' }) + T.l(1, k.up('Network', 'nailbox_default', 'Created', '0.0s'), { on: 2, off: O, wait: '@command' }) + T.l(2, '  Container nailbox-redis-1   Waiting', { on: 2, off: '3@healthy', now: ['2@waiting'], wait: '@says' }) + T.l(2, k.up('Container', 'nailbox-redis-1', 'Healthy', '9.1s'), { on: 3, off: O, now: ['3@healthy'], wait: '@healthy' }) + T.l(3, k.up('Container', 'nailbox-web-1', 'Started', '9.2s'), { on: 3, off: O, now: ['3@starts'], wait: '@starts' });
    [['$ grep -A 3 depends_on compose.yaml', '@look', ['6@look']], ['    depends_on:', '@depends', ['6@depends']], ['      redis:', '@depends', []], ['        condition: ' + k.gd('service_healthy'), '@depends', ['7@healthy']], ['    restart: unless-stopped', '@depends', []]].forEach(function (q, i) { s += T.l(i, q[0], { on: 6, now: q[2], wait: q[1] }); });
    s += part(k.tick(566, T.y(3)), KP({ on: 6, now: [], wait: '@depends+400' }));
    s += t.who('Kate', RX + 76, 216, 1.28, { on: 0, now: ['2@kate'] }) + t.who('cu10', RX + 264, 216, 1.28, { on: 0, now: ['1@customer'] }, {}, 'Customer') + k.pill(RX + 172, 334, 'Ten o’clock', 'blue', { on: 1, off: '3@shop', now: ['1@ten'], wait: '@ten' }, 23) + k.pill(RX + 172, 334, 'The shop is open', 'ok', { on: 3, now: ['3@opens'], wait: '@shop' }, 23);
    s += k.shop21(96, 392, 1088, 244, 'wait', { on: 0, off: '3@shop', now: ['1@screen'] }) + k.shop21(96, 392, 1088, 244, 'ok', { on: 3, off: 4, now: ['3@opens'], wait: '@shop' }, { z: 42, t: 104, big: 1 });
    s += part('<rect class="own" x="96" y="392" width="1088" height="244" rx="16" fill="#fff" stroke="#C9D3E6" stroke-width="1.400"/>' + text(640, 474, 'Write in one file what belongs together.', { a: 'middle', s: 'font-size:38px;font-weight:700' }), KP({ on: 4, off: 6, wait: 0, now: [] })) + part(text(640, 540, 'Let each part wait', { a: 'middle', s: 'font-size:38px;font-weight:700;fill:#2B6B49' }) + text(640, 592, 'until the other one is ready.', { a: 'middle', s: 'font-size:38px;font-weight:700;fill:#2B6B49' }), KP({ on: 5, off: 6, wait: '@let', now: [] }));
    s += k.duoI('source', 96, 400, 1088, 'Your turn: open a Compose file of your own', 'Look for depends_on. Does it wait for service_healthy?', { on: 6, now: ['6@file'], wait: 0 }, {}, { on: 6, wait: '@look' }) + k.duoI('test', 96, 526, 532, 'No? Write a check', 'It must read the answer', { on: 7, now: ['7@check'], wait: '@write' }) + k.duoI('volume', 652, 526, 532, 'Test it with much data', 'Little data hides the gap', { on: 7, now: ['7@data'], wait: '@test' });
    return { s: s, dy: 0 };
  };
})();
