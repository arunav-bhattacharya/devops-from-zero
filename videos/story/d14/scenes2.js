/* Steps 4 and 5: the comparison, one time: the house with no front door, the caretaker who calls the office, and the note for the first day */
(function () {
  var k = KIT, P = PRO, S = k.S, t = k.work, part = k.part, text = k.text, draw = k.draw, L = k.when, KP = t.KP, I = k.ident, d = k.d14, OK = d.OK, BAD = d.BAD, T26 = d.T26, E = 'cubic-bezier(.45,0,.2,1)';
  var CARE = { who: 'site', nr: 1 }, CLERK = { who: 'cu14', nr: 1 }, YOU = { who: 'cu15', nr: 1, flip: 1 }, BADMAN = ['cu23', 'cu22', 'cu6', 'cu9'];
  var F = 1.8, FH = 4.24, H = [336, 452], O = [944, 452], pos = function (c, f, u, v, z) { var q = P.Q(0, 0, u, v, z || 0); return [c[0] + f * q[0], c[1] + f * q[1]]; };
  var fig = function (id, look, p, f, o) { return part('<g id="' + id + '">' + k.halo(p[0], p[1], 40, 18) + draw('Figure', p[0], p[1], f, look) + '</g>', KP(o)); };
  var phoneAt = pos(H, F, 26, 14, 38), deskAt = pos(O, F, 18, 14), ofPhone = pos(O, F, 40, 14, 40);

  S[4] = function () {
    var s = '', LINE = 'M' + phoneAt[0] + ',' + phoneAt[1] + ' C' + (phoneAt[0] + 60) + ',150 ' + (ofPhone[0] - 120) + ',150 ' + ofPhone[0] + ',' + (ofPhone[1] - 14), you = pos(O, F, 34, -40), W0 = [-110, 60];
    var out = function (door, o) { return part(k.under(H[0], H[1], 24, 16, FH) + draw('House14', H[0], H[1], FH, { door: door }), KP(o)); };
    s += out(1, { on: 0, off: '1@no', now: [] }) + out(0, { on: 1, off: '2@caretaker', now: ['2@walls'], wait: '@no' });
    BADMAN.forEach(function (w, i) { var p = pos(H, FH, 2 + i * 14, -35); s += part(draw('Figure', p[0], p[1], 1.25, { who: w, nr: 1 }), KP({ on: 0, off: '1@no', now: [] })); });
    s += t.txt(880, 330, 'No front door.', { on: 1, off: 2, wait: '@no' }, { a: 'middle', s: d.BIG }) + t.txt(880, 380, 'How do you get in?', { on: 1, off: 2, wait: '@door' }, { a: 'middle', s: d.BIG }) + d.pill(880, 450, 'Ask the person inside', '', { on: 1, off: 2, now: [], wait: '@ask' });
    // inside
    s += part(k.under(H[0], H[1], 78, 54, F) + draw('Inside14', H[0], H[1], F, { shelf: 1 }), KP({ on: 2, off: 6, now: [], wait: '@caretaker' })) + fig('c4', CARE, pos(H, F, -8, 12), F * .98, { on: 2, off: 6, now: ['2@caretaker', '5@caretaker'], wait: '@caretaker' }) + part(draw('SideTable', phoneAt[0], phoneAt[1] + 62, F * .95, {}) + draw('DeskPhone', phoneAt[0], phoneAt[1] + 18, .4, {}), KP({ on: 2, off: 6, now: ['2@telephone', '3@calls'], wait: '@telephone' }));
    s += t.tag('A caretaker', 200, 612, { on: 2, off: 6, now: [], wait: '@caretaker' }) + t.txt(880, 330, 'Only walls', { on: 2, off: 3, wait: '@walls' }, { a: 'middle', s: d.BIG }) + t.txt(880, 380, 'A caretaker with a telephone', { on: 2, off: 3, wait: '@telephone' }, { a: 'middle', s: T26 });
    // the office
    s += part(k.under(O[0], O[1], 78, 54, F) + draw('Office14', O[0], O[1], F, {}), KP({ on: 3, now: [], wait: '@calls-300' })) + part(k.halo(deskAt[0], deskAt[1], 80, 34) + draw('PhoneDesk', deskAt[0], deskAt[1], F, { who: CLERK }), KP({ on: 3, now: ['3@office', '4@office', '5@office'], wait: '@calls-300' })) + t.tag('The office', 1090, 612, { on: 3, now: [], wait: '@office' });
    s += t.ar(LINE, [ofPhone[0], ofPhone[1] - 2], { on: 3, off: '5@connects', now: [], wait: '@calls' }, '#2F74DA', { a: 80, w: 5 }) + d.pill(640, 168, 'The line stays open', '', { on: 3, off: '5@connects', now: [], wait: '@stays' });
    s += fig('y4', YOU, you, F, { on: 4, off: 6, now: ['4@you'], wait: '@you' }) + t.tag('You', you[0], you[1] + 30, { on: 4, off: 6, now: [], wait: '@go' }) + part(k.bubble(deskAt[0] + 90, 236, 'Who are you?', deskAt[0] + 60), { on: 4, off: '5@connects', now: [], wait: '@who' });
    s += part('<g class="own">' + I.R(you[0] - 126, you[1] - 150, 92, 60, 9, '#fff', '#2F74DA', 2.6) + I.R(you[0] - 74, you[1] - 132, 30, 6, 3, '#A9B9D6') + I.R(you[0] - 74, you[1] - 118, 24, 6, 3, '#A9B9D6') + '</g>' + k.known('person', you[0] - 100, you[1] - 120, 32), KP({ on: 4, off: 6, wait: '@card' })) + t.ok(you[0] - 36, you[1] - 150, { on: 4, off: 6, wait: '@looks+600' });
    s += d.join(LINE + ' L' + (you[0] + 8) + ',' + (you[1] - 116), { on: 5, off: 6, wait: '@connects' }) + d.pill(640, 168, 'You speak with him', 'ok', { on: 5, off: 6, now: [], wait: '@speak' });
    // the street
    var R = [H[0] + 6, H[1]], q = pos(H, FH, 4, -37); s += out(0, { on: 6, now: ['6@wall'], wait: 0 }) + part(draw('Figure', q[0] - 14, q[1] + 4, 1.7, { who: 'cu23', nr: 1 }), KP({ on: 6, now: ['6@stranger'], wait: '@stranger' })) + t.tag('A stranger', q[0] - 14, q[1] + 34, { on: 6, now: [], wait: '@stranger' }) + part(I.keyArt(q[0] - 84, q[1] - 66, .8, 'grey') , KP({ on: 6, wait: '@key' }));
    s += d.join('M' + (H[0] + 130) + ',250 C600,120 760,130 ' + ofPhone[0] + ',' + (ofPhone[1] - 14), { on: 6, wait: 0 }) + d.pill(640, 330, 'No door, no lock', 'ok', { on: 6, now: [], wait: '@no#2' });
    return { s: s, dy: 0, go: d.each(6, function (n, mv) { k.see('c4', 1); if (n === 4 && mv) { var u = L(4, '@go', 0); k.fly('y4', mv, [[0, W0, 0], [u, W0, 0], [u + 100, W0, 1, E], [u + 900, [0, 0], 1]]); } else k.fly('y4', false, [[0, [0, 0], 1]]); }) };
  };

  S[5] = function () {
    var s = '', G = 2.05, C = [360, 420], X = 712, W = 472, y = function (i) { return 214 + i * 62; }, at = function (u, v, z) { return pos(C, G, u, v, z); }, thing = function (n, u, v, z, o, f) { var p = at(u, v); return part(k.halo(p[0], p[1], 40, 18) + draw(n, p[0], p[1], z, f || {}), KP(o)); }, H1 = at(-30, -34), a = { on: 0, off: 7, now: [] };
    s += part(k.under(C[0], C[1], 78, 54, G) + draw('Inside14', C[0], C[1], G, { shelf: 1 }), KP({ on: 0, off: 7, now: ['1@empty'] }));
    s += thing('ParcelBox', -36, 28, 1.3, { on: 4, off: 7, now: [], wait: '@does' }) + thing('ParcelBox', -16, 34, 1.3, { on: 4, off: 7, now: [], wait: '@does+150' }) + thing('KitchenTable', 40, -12, 1.35, { on: 4, off: 7, now: [], wait: '@one' }) + thing('FloorLamp', 34, 38, 2, { on: 4, off: 7, now: [], wait: '@this' });
    s += part('<ellipse class="own" cx="' + at(34, 38)[0] + '" cy="' + (at(34, 38)[1] - 128) + '" rx="62" ry="50" fill="#FFE9A8" fill-opacity=".55"/>', KP({ on: 4, off: 7, wait: '@order' }));
    s += fig('c5', CARE, H1, G, { on: 2, off: 7, now: ['2@caretaker', '4@caretaker'], wait: '@caretaker' }) + t.tag('The caretaker', H1[0] + 18, H1[1] + 34, { on: 2, off: 7, now: [], wait: '@caretaker' });
    s += d.pill(360, 628, 'The house is ready', 'ok', { on: 4, off: 5, now: [], wait: '@ready' });
    // the note
    s += t.paper(X, 120, W, 330, 'For the first day', '#5E86B0', { on: 2, off: 6, now: ['2@note'], wait: '@note' });
    [['Get the boxes', '@boxes', '@does'], ['Make a room', '@room', '@one'], ['Put in the lamp', '@lamp', '@this'], ['Turn it on', '@turn', '@order']].forEach(function (q, i) {
      s += k.num(X + 40, y(i) - 8, i + 1, { on: 3, off: 6, now: [], wait: q[1] }) + t.txt(X + 74, y(i), q[0], { on: 3, off: i === 1 ? '5@word' : 6, wait: q[1] }, { s: 'font-size:27px;font-weight:600' }) + t.ok(X + W - 40, y(i) - 8, { on: 4, off: i === 1 ? '5@one' : 6, wait: q[2] + '+200' }); });
    s += part('<g class="own">' + I.R(X + 64, y(1) - 34, 220, 48, 10, '#FBE4DC', BAD, 2.4) + '</g>' + text(X + 74, y(1), 'Make a <tspan style="font-weight:800;fill:#8E4636">rom</tspan>', { s: 'font-size:27px;font-weight:600' }), KP({ on: 5, off: 6, wait: '@word' }));
    s += part(k.bubble(H1[0] + 10, H1[1] - 262, 'Rom? A room?', H1[0]), { on: 5, off: 6, now: [], wait: '@thinks' }) + k.duoI('telephone', X, 490, W, 'He asks, and goes on', 'A person sees what you mean', { on: 5, off: 6, now: [], wait: '@asks' }, OK);
    // the computer
    s += t.laptop(X + 26, 124, W - 52, { on: 6, off: 7, now: ['6@computer'], wait: 0 }) + part(d.script(X + 66, 146, W - 132, 214, 5, 1, 1), KP({ on: 6, off: 7, wait: '@stops' })) + t.txt(X + W / 2, 476, 'The script stops at the first error', { on: 6, off: 7, wait: '@first' }, { a: 'middle', s: 'font-size:25px;font-weight:650' }) + d.pill(X + W / 2, 530, 'The rest stays undone', 'bad', { on: 6, off: 7, now: [], wait: '@rest' });
    // the four things
    s += t.who('Emma', 640, 230, 1.6, { on: 7, now: ['7@emma'], wait: 0 }) ;
    [['firewall', 'A wall', '@wall', '#5B6B85'], ['telephone', 'A caller', '@caller'], ['session', 'An office', '@office'], ['document', 'A note', '@note']].forEach(function (q, i) { var x = 96 + i * 276, w = 260; s += part(I.hl(x, 340, w, 270, 18) + '<rect class="sheet" x="' + x + '" y="340" width="' + w + '" height="270" rx="18"/>' + k.known(q[0], x + w / 2, 448, 124, q[3] ? { c: q[3] } : 0) + text(x + w / 2, 572, q[1], { a: 'middle', s: 'font-size:29px;font-weight:650' }), KP({ on: 7, now: ['7' + q[2]], wait: q[2] })); });
    return { s: s, dy: 0, go: d.each(7, function () { k.see('c5', 1); }) };
  };
})();
