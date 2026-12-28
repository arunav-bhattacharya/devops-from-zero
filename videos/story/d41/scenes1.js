/* Steps 2 to 4: healthy Pods and no price, the address of last night, what the address of a Pod is. The lines of the terminals are from the real run (redo/brief/runs/d41/film.log), without the columns AGE and NODE. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, L = k.when, KP = t.KP, tx = k.tx, mo = k.mo, C = k.C, NAVY = k.NAVY;

  S[2] = function () {
    k.dir = 'bookshop-shop';
    var s = '', X = 400, W = 784, ln = function (y, q, o, bad) { return t.cmd(X + 12, y, W - 24, q, Object.assign({ now: [] }, o), bad); };
    s += t.who('Sam', 236, 420, 2.4, { on: 0, now: ['1@sam'] });
    s += k.one(X, 112, W, 'person', 'Support team: books have no price in the app', { on: 1, now: ['1@support'], wait: '@support' }, { h: 60, z: 24 });
    [0, 1, 2].forEach(function (i) { s += k.one(X + i * 265, 188, 254, 'phone', 'No price', { on: 2, off: 3, now: i ? [] : ['2@no'], wait: L(2, '@many', 0) + i * 260 }, { h: 60, z: 24 }); });
    s += t.term(X, 188, W, 312, 'Terminal of Sam', { on: 3, off: 5, now: ['3@kubectl'], wait: 0 }) + ln(258, '$ kubectl get pods', { on: 3, off: 5, now: ['3@kubectl'], wait: '@pods' });
    ['NAME                        READY   STATUS    RESTARTS', 'basket-78fd959bfd-mtmbz     1/1     ' + k.GRN('Running') + '   0', 'bookshop-7d5b44bf99-bjnch   1/1     ' + k.GRN('Running') + '   0', 'bookshop-7d5b44bf99-ntjbw   1/1     ' + k.GRN('Running') + '   0', 'bookshop-7d5b44bf99-zx4mk   1/1     ' + k.GRN('Running') + '   0', 'prices-7b58554d9f-4wgmk     1/1     ' + k.GRN('Running') + '   0', 'prices-7b58554d9f-55t25     1/1     ' + k.GRN('Running') + '   0'].forEach(function (q, i) { s += ln(290 + i * 31, q, { on: 4, off: 5, wait: i * 60, now: i > 1 && i < 5 ? ['4@three'] : i > 4 ? ['4@two'] : [] }); });
    s += t.term(X, 188, W, 172, 'Terminal of Sam', { on: 5, now: ['5@kubectl'], wait: 0 }) + ln(258, '$ kubectl exec deployment/bookshop \\', { on: 5, now: ['5@kubectl'], wait: '@starts' }) + ln(291, '    -- python book.py', { on: 5, now: ['5@kubectl'], wait: '@opens' }) + ln(326, k.RED('Cookbook: no price'), { on: 6, now: ['6@no'], wait: '@no' }, 1);
    s += k.duo(X, 384, 384, 'The page comes', 'So no customer gets an error', { on: 6, now: ['6@page'], wait: '@page' }, C.GR) + k.duo(X + 400, 384, 384, 'Nobody got an alarm', 'Nobody looks for a fault', { on: 6, now: ['6@alarm'], wait: '@alarm' }, C.GR);
    s += k.duo(X, 520, 384, 'A Pod', 'The thin box around one copy', { on: 3, off: 5, now: ['3@pod'], wait: '@pod' }) + k.duo(X + 400, 520, 384, 'kubectl', 'The command for the cluster', { on: 3, off: 5, now: [], wait: 0 });
    // healthy parts, and no way between them
    var Y = 508; s += part(k.svPod('w2a', X, Y, 'bookshop', { w: 250, name: 'shop', ch: 84 }), KP({ on: 7, now: ['7@healthy'], wait: 0 })) + part(k.svPod('w2b', X + 534, Y, 'prices', { w: 250, ch: 84 }), KP({ on: 7, now: ['7@healthy'], wait: 0 }));
    s += part('<g class="own"><path d="M' + (X + 262) + ',' + (Y + 68) + ' h80 M' + (X + 442) + ',' + (Y + 68) + ' h80" stroke="#B4553F" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 0"/><path d="M' + (X + 380) + ',' + (Y + 56) + ' l24,24 m0,-24 l-24,24" stroke="#B4553F" stroke-width="6" stroke-linecap="round"/></g>' + tx(X + 392, Y + 112, 'Not found', 22, 'middle', 650, '#8E3A26'), KP({ on: 7, now: ['7@not'], wait: '@not' }));
    return { s: s, dy: 0, go: { 0: function () { k.svPodTo('w2a', false, 'R'); k.svPodTo('w2b', false, 'R'); } } };
  };

  S[3] = function () {
    k.dir = 'bookshop-shop';
    var s = '', X = 96, W = 824, RX = 940, RW = 244, ln = function (y, q, o, bad) { return t.cmd(X + 12, y, W - 24, q, Object.assign({ now: [] }, o), bad); }, F = k.ENV('http://10.244.1.3:8000'), go = {};
    s += t.term(X, 112, W, 196, 'Terminal of Sam', { on: 0, now: [] }) + ln(184, '$ kubectl logs deployment/bookshop --tail=2', { on: 1, off: 4, now: ['1@kubectl'], wait: '@reads' }) + ln(218, k.RED('no price from http://10.244.1.3:8000: &lt;urlopen error timed out&gt;'), { on: 2, off: 4, now: ['2@timed'], wait: 0 }, 1) + ln(252, '/cookbook 200', { on: 2, off: 4, wait: 0 });
    s += ln(184, '$ kubectl get pods -l app=prices -o wide', { on: 4, now: ['4@kubectl'], wait: '@kubectl' }) + ln(218, 'NAME                      READY   IP', { on: 4, wait: '@wide' }) + ln(250, 'prices-7b58554d9f-4wgmk   1/1     ' + k.GRN('10.244.3.6'), { on: 4, now: ['5@both'], wait: '@wide' }) + ln(282, 'prices-7b58554d9f-55t25   1/1     ' + k.GRN('10.244.3.2'), { on: 4, now: ['5@both'], wait: '@wide' });
    s += k.duo(RX, 112, RW, 'timed out', 'Nobody answered', { on: 2, off: 4, now: ['2@nobody'], wait: '@timed' }, C.RED, 0, { on: 2, off: 4, wait: '@nobody' }) + k.duo(RX, 112, RW, 'Two Pods', 'Two addresses', { on: 4, now: ['5@both'], wait: '@wide' }, C.OK);
    // the setting and its age
    s += t.ide(X, 326, W - 204, 132, 'bookshop.yaml', { on: 3, now: ['3@settings'], wait: '@address' }) + t.src(X + 12, 398, W - 228, 25, F[2], { on: 3, now: [], wait: '@address' }) + t.src(X + 12, 432, W - 228, 26, F[3], { on: 3, now: ['3@address', '5@address'], wait: '@address' });
    s += part('<rect class="hl" x="714" y="320" width="212" height="144" rx="20"/><g class="own"><rect x="720" y="326" width="200" height="132" rx="13" fill="#fff" stroke="#A9B9D6" stroke-width="1.600"/><path d="M720,362 V339 a13,13 0 0 1 13,-13 H907 a13,13 0 0 1 13,13 V362 Z" fill="#7A6CA4"/>' + [0, 1, 2].map(function (r) { return [0, 1, 2, 3, 4, 5, 6].map(function (c) { return '<rect x="' + (734 + c * 25) + '" y="' + (374 + r * 16) + '" width="20" height="11" rx="3" fill="' + (r === 0 && c === 1 ? '#2F74DA' : '#E1E7F1') + '"/>'; }).join(''); }).join('') + '</g>' + tx(820, 446, '3 weeks ago', 21, 'middle', 650), KP({ on: 3, now: ['3@three'], wait: '@three' }));
    s += part('<rect class="sheet" x="' + RX + '" y="326" width="' + RW + '" height="132" rx="13"/>' + mo(RX + RW / 2, 372, '10.244.1.3', 24, 'middle', 700, '#8E3A26') + tx(RX + RW / 2, 408, 'Not one of them', 22, 'middle', 650, '#8E3A26') + k.xmark(RX + RW / 2, 436), KP({ on: 5, now: ['5@none'], wait: '@none' }));
    // the night: two servers
    var Y = 476, H = 170; s += k.server(330, Y, 412, H, 'web-1', { on: 6, now: ['6@servers'], wait: 0 }) + k.server(772, Y, 412, H, 'web-2', { on: 6, now: ['6@another'], wait: 0 });
    s += t.txt(556, Y + 114, 'Update', { on: 6, now: [], wait: '@update' }, { s: 'font-size:24px;font-weight:650' }) + part(k.known('restart', 672, Y + 106, 44), KP({ on: 6, wait: '@update' }));
    s += part(k.svHole(354, Y + 62, 180, 84), KP({ on: 6, wait: '@update' })) + part(k.svPod('w3a', 354, Y + 62, 'prices', { w: 180, ch: 0, ip: '10.244.1.3' }) + k.svPod('w3b', 798, Y + 62, 'prices', { w: 180, ch: 0, ip: '10.244.3.6' }) + k.svPod('w3c', 988, Y + 62, 'prices', { w: 180, ch: 0, ip: '10.244.3.2' }), KP({ on: 6, wait: 0 }));
    s += part(k.svPod('w3d', 96, Y + 40, 'bookshop', { w: 150, name: 'shop', ch: 60 }), KP({ on: 7, now: ['7@shop'], wait: 0 })) + t.ar('M252,' + (Y + 104) + ' H330', [342, Y + 104], { on: 7, now: ['7@calls'], wait: '@calls' }, '#B4553F', { w: 3.4 }) + part(tx(444, Y + 100, 'Nobody', 22, 'middle', 650, '#8E3A26') + mo(444, Y + 128, '10.244.1.3', 20, 'middle', 600, '#8E3A26'), KP({ on: 7, wait: '@exist' }));
    [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { k.svPodTo('w3c', false, 'R'); k.svPodTo('w3d', false, 'R'); if (mv && n === 6) { k.svPodTo('w3a', mv, 'R', [[L(6, '@update', 0) + 300, '.']]); k.svPodTo('w3b', mv, '.', [[L(6, '@new', 0), 'R']]); } else { k.svPodTo('w3a', false, n < 6 ? 'R' : '.'); k.svPodTo('w3b', false, n < 6 ? '.' : 'R'); } }; });
    return { s: s, dy: 0, go: go };
  };

  S[4] = function () {
    var s = '', go = {}, O = { w: 250, ch: 104 }, Y = 128, H = k.svPodH(Object.assign({ ip: 1 }, O)), X = [96, 514, 934], M = Y + H / 2;
    s += part(k.svPod('w4a', X[0], Y, 'bookshop', Object.assign({ name: 'shop', ip: '' }, O)), KP({ on: 1, now: ['1@other'], wait: '@other' })) + part(k.svPod('w4b', X[1], Y, 'prices', Object.assign({ ip: '10.244.1.3' }, O)), KP({ on: 0, now: ['1@each', '2@pod'] }));
    s += part(k.svHole(X[1], Y, O.w, H, 1) + tx(X[1] + 125, M + 2, 'No Pod', 24, 'middle', 650, '#8E3A26') + mo(X[1] + 125, M + 34, '10.244.1.3', 21, 'middle', 600, '#8E3A26'), KP({ on: 2, off: 5, now: [], wait: '@address#2' }));
    s += t.ar('M' + (X[0] + 256) + ',' + (M - 26) + ' H' + (X[1] - 22), [X[1] - 10, M - 26], { on: 1, off: '2@goes', now: ['1@call'], wait: '@call' }, '#3F8F5F', { w: 3.4 }) + t.ar('M' + (X[0] + 256) + ',' + (M - 26) + ' H' + (X[1] - 22), [X[1] - 10, M - 26], { on: 2, now: [], wait: '@address#2' }, '#B4553F', { w: 3.4 }) + k.bubbleCall((X[0] + 250 + X[1]) / 2, M - 60, '10.244.1.3', { on: 1, now: [], wait: '@call' });
    s += part(k.svPod('w4c', X[2], Y, 'prices', Object.assign({ ip: '10.244.3.6' }, O)), KP({ on: 3, now: ['3@new', '3@another'], wait: 0 })) + part(tx(X[2] + 125, Y + H + 34, 'Same job, another address', 21, 'middle', 600), KP({ on: 3, wait: '@another' }));
    [['image', 'Each new version', '@version'], ['node', 'Each server update', '@update'], ['alarm', 'Each fault', '@fault']].forEach(function (q, i) { s += k.one(96 + i * 370, 404, 348, q[0], q[1], { on: 4, now: ['4' + q[2]], wait: q[2] }, { h: 72, z: 25 }); });
    s += part(k.svPod('w4d', X[1], Y, 'newsletter', Object.assign({ ip: '10.244.1.3' }, O)), KP({ on: 5, now: ['5@different'], wait: '@different' })) + part(tx(X[1] + 125, Y + H + 34, 'Example: the wrong app', 21, 'middle', 650, '#8E3A26'), KP({ on: 5, wait: '@different' }));
    s += t.ide(96, 502, 700, 140, 'bookshop.yaml', { on: 6, now: ['6@settings'], wait: 0 }) + t.src(108, 574, 676, 25, k.ENV('')[2], { on: 6, now: [], wait: 0 }) + t.src(108, 608, 676, 26, k.ENV('http://10.244.1.3:8000')[3], { on: 6, now: ['6@address'], wait: 0 }) + k.duo(816, 524, 368, 'Not in your settings', 'It is right only for today', { on: 6, now: ['6@never'], wait: '@never' }, C.RED, 0, { on: 6, wait: '@settings' });
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { k.svPodTo('w4a', false, 'R'); if (mv && n === 2) k.svPodTo('w4b', mv, 'R', [[L(2, '@goes', 0), '.']]); else k.svPodTo('w4b', false, n < 2 ? 'R' : '.');
      if (mv && n === 3) k.svPodTo('w4c', mv, '.', [[L(3, '@new', 0), 'R']]); else k.svPodTo('w4c', false, n < 3 ? '.' : 'R'); if (mv && n === 5) k.svPodTo('w4d', mv, '.', [[L(5, '@different', 0), 'R']]); else k.svPodTo('w4d', false, n < 5 ? '.' : 'R'); }; });
    return { s: s, dy: 0, go: go };
  };
})();
