/* Steps 22 to 24: when one zone is enough, dos and don'ts, the two houses again and the turn of the viewer */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, draw = k.draw, L = k.when, KP = t.KP, B = t.B, C = k.COL, OK = '#3F8F5F', BAD = '#B4553F';
  // a small zone with its power and the things in it: n = how many zones, what = the names in each one
  var zone = function (x, y, w, h, name, things) { return k.cloudFrame([x, y, w, h], 13, '#EEF3FB', '#8DA3C4', 1.8, '8 6') + k.known('power', x + 24, y + 22, 24) + text(x + 42, y + 29, name, { s: 'font-size:20px;font-weight:600' }) + things.map(function (q, i) { return k.known(q, x + w / 2 + (i - (things.length - 1) / 2) * 62, y + 78, 50, q === 'sb' ? {} : 0); }).join(''); };

  // step 22: three questions, one under the other, and the answer of each one
  S[26] = function () {
    var s = '', Y = [104, 288, 472], H = 160, Q = [['Can it be closed', 'for some hours?', 2, '@closed'], ['Needed at', 'each hour?', 4, '@each'], ['Must it work when', 'a region fails?', 6, '@region']], A = [[3, '@one'], [5, '@two'], [7, '@second']];
    Q.forEach(function (q, i) { var y = Y[i], o = { on: q[2], wait: 0 };
      s += part('<rect class="sheet" x="96" y="' + y + '" width="410" height="' + H + '" rx="16"/>', KP(o)) + k.num(136, y + H / 2, i + 1, Object.assign({}, o, { now: [] })) + part('<rect class="hl" x="166" y="' + (y + 30) + '" width="328" height="100" rx="13"/>' + text(182, y + 73, q[0], { s: 'font-size:27px;font-weight:650' }) + text(182, y + 109, q[1], { s: 'font-size:27px;font-weight:650' }), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] }));
      s += t.ar('M514,' + (y + H / 2) + ' H560', [574, y + H / 2], { on: A[i][0], now: [], wait: A[i][1] }); });
    var box = function (i, now) { return '<rect class="hl" x="577" y="' + (Y[i] - 7) + '" width="614" height="' + (H + 14) + '" rx="22"/><rect class="sheet" x="584" y="' + Y[i] + '" width="600" height="' + H + '" rx="16"/>'; };
    s += part(box(0) + zone(604, Y[0] + 20, 190, 120, 'Zone a', ['node']) + text(826, Y[0] + 62, 'One zone', { s: 'font-size:26px;font-weight:650' }), KP({ on: 3, now: ['3@zone'], wait: '@one' })) + part(k.known('backup', 850, Y[0] + 104, 50) + text(886, Y[0] + 112, 'and a good backup', {}), KP({ on: 3, wait: '@backup' }));
    s += part(box(1) + zone(604, Y[1] + 20, 158, 120, 'Zone a', ['practice-desk', 'database']) + zone(776, Y[1] + 20, 158, 120, 'Zone b', ['practice-desk', 'database']) + text(958, Y[1] + 72, 'Two zones', { s: 'font-size:26px;font-weight:650' }) + text(958, Y[1] + 108, 'app and data', { c: 'k' }), KP({ on: 5, now: ['5@zones'], wait: '@two' }));
    s += part(box(2) + [0, 1].map(function (i) { var x = 604 + i * 172, y = Y[2] + 20; return '<g class="own"><rect x="' + x + '" y="' + y + '" width="158" height="120" rx="14" fill="#fff" stroke="#326CE5" stroke-width="2.200"/></g>' + text(x + 79, y + 32, 'Region ' + (i + 1), { a: 'middle', s: 'font-size:20px;font-weight:600' }) + k.known('network', x + 79, y + 78, 52); }).join('') + text(958, Y[2] + 72, 'Two regions', { s: 'font-size:26px;font-weight:650' }), KP({ on: 7, now: ['7@network'], wait: '@second' })) + t.txt(958, Y[2] + 108, 'much more work', { on: 7, wait: '@much' }, { c: 'k' });
    s += t.tag('Few apps need this', 740, Y[2] + 80, { on: 6, off: 7, now: [], wait: '@few' }) + t.tag('A page with an address: yes', 780, Y[0] + 80, { on: 2, off: 3, now: [], wait: '@page' }) + t.who('cu13', 640, Y[1] + 84, .9, { on: 4, off: 5, now: [], wait: '@clara' }, {}, 'Clara') + part(zone(300, 210, 320, 150, 'Zone a', ['load-balancer', 'practice-desk', 'database']), KP({ on: 1, off: 2, wait: 0 })) + part(zone(660, 210, 320, 150, 'Zone b', ['load-balancer', 'practice-desk', 'database']), KP({ on: 1, off: 2, wait: 300 })) + [460, 820].map(function (x, i) { return part('<g class="own"><circle cx="' + x + '" cy="410" r="30" fill="' + k.twoTone('#B0832A') + '" stroke="#fff" stroke-width="3"/><text x="' + x + '" y="424" text-anchor="middle" style="font-size:40px;font-weight:700;fill:#fff">$</text></g>', KP({ on: 1, off: 2, wait: L(1, '@pay', 0) + i * 400 })); }).join('') + t.tag('You pay for each part two times', 640, 492, { on: 1, off: 2, now: [], wait: '@two#2' }) + t.tag('Three questions', 640, 560, { on: 1, off: 2, now: [], wait: '@three' });
    return { s: s, dy: 0 };
  };

  S[27] = function () {
    var s = k.dos([
      ['Write the zone beside each copy', 'Two copies in one zone fail together', 2, '@write', '@two'],
      ['Make one zone strong enough', 'One day it is alone', 3, '@make', '@one#2'],
      ['Check the blocks before you build', 'Their size cannot change later', 4, '@check', '@cannot']], [
      ['Put a database in a public subnet', 'Only the app needs it', 5, '@put', '@only'],
      ['Give a program all rights', 'A stolen key then opens each door', 6, '@give', '@stolen'],
      ['Trust the email of a budget', 'It stops nothing', 7, '@trust', '@stops']], { H: 144 });
    return { s: s + k.duo(652, 120, 532, 'Your first network', 'Three things to do, three to avoid', { on: 1, off: 5, wait: '@rules' }, C.BLUE[1]), dy: 0 };
  };

  // step 24: zone a is dark, zone b has light, Clara works; then the claim; then a paper with the places of an app
  S[28] = function () {
    var s = '', H = k.h12, A = H.A, Z = H.Z4, off = { on: 0, off: 3 }, PX = 640, PW = 544, y = function (i) { return 262 + i * 88; };
    s += H.house(A, { on: 0, off: '1@dark', now: [] }) + H.house(Z, { on: 0, off: 3, now: [] }) + H.street({ a: off, b: off }, Z) + H.lit(A, 0, { on: 0, off: '1@dark' }) + H.lit(Z, 0, off) + H.night(A, { on: 1, off: 3, wait: '@dark' });
    s += t.tag('Zone a', 270, 172, { on: 0, off: 3, now: [] }) + t.tag('Zone b', 1010, 172, { on: 0, off: 3, now: [] }) + t.who('cu13', 640, 226, 1.5, { on: 1, off: 3, now: ['1@clara'], wait: 0 }, {}, 'Clara');
    s += part('<rect class="hl" x="497" y="357" width="286" height="112" rx="20"/><rect class="sheet" x="504" y="364" width="272" height="98" rx="14"/>' + k.known('practice-desk', 548, 413, 52) + text(586, 405, 'Patient file', B) + text(586, 437, 'is open', { c: 'k' }) + k.tick(752, 388), KP({ on: 1, off: 3, now: [], wait: '@reads' }));
    s += t.tag('You choose the place', 640, 520, { on: 2, off: 3, now: [], wait: '@choose' });
    // the claim
    [['cloud', 'Two copies, two zones', 'No common power', '@two', '#326CE5'], ['key', 'Only the needed rights', 'A small key', '@only', '#B0832A'], ['alarm', 'An alarm for the cost', 'And a list of all parts', '@alarm', 0]].forEach(function (q, i) { s += k.duoI(q[0], 96, 116 + i * 124, 500, q[1], q[2], { on: 3, now: ['3' + q[3]], wait: q[3] }); });
    // your turn
    s += part('<rect x="96" y="500" width="500" height="126" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 546, 'Your turn', { s: 'font-size:26px;font-weight:650' }) + text(122, 588, 'One app that you know', {}), KP({ on: 4, now: [], wait: 0 }));
    s += t.win(PX, 116, PW, 510, 'My app in the cloud', 'cloud', { on: 4, now: ['4@website'], wait: '@open' }) + part(text(PX + 32, 210, 'Copy', { c: 'k' }) + text(PX + 380, 210, 'Zone', { c: 'k' }) + '<path d="M' + (PX + 24) + ',226 H' + (PX + PW - 24) + '" stroke="#C3D1E8" stroke-width="1.800"/>', KP({ on: 4, wait: '@choose' }));
    [['practice-desk', 'App, copy 1', '@copy'], ['practice-desk', 'App, copy 2', '@copy+300'], ['database', 'Database', '@database']].forEach(function (q, i) { s += part(k.known(q[0] === 'practice-desk' ? 'container' : q[0], PX + 54, y(i) + 6, 44) + text(PX + 90, y(i) + 15, q[1], { s: 'font-size:25px;font-weight:600' }), KP({ on: 5, wait: q[2] })) + part('<rect class="own" x="' + (PX + 372) + '" y="' + (y(i) - 22) + '" width="130" height="56" rx="11" fill="#F3F6FB" stroke="#8EA3C6" stroke-width="2" stroke-dasharray="8 7"/>', KP({ on: 5, off: '6@same', wait: q[2] }));
      s += part('<rect class="own" x="' + (PX + 372) + '" y="' + (y(i) - 22) + '" width="130" height="56" rx="11" fill="#FBE4DC" stroke="' + BAD + '" stroke-width="2"/>' + text(PX + 437, y(i) + 15, 'a', { a: 'middle', s: 'font-size:28px;font-weight:700' }), KP({ on: 6, now: [], wait: L(6, '@same', 0) + i * 150 })); });
    s += t.tag('Repair this first', PX + PW / 2, 566, { on: 6, now: [], wait: '@repair' });
    return { s: s, dy: 0 };
  };
})();
