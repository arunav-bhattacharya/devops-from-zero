/* Steps 4 and 5: the comparison, one time. A hall for the inspection of cars: first with the engine at the beginning, then with the lamps at the beginning. The stations stand at the right, with the time that each one takes. */
(function () {
  var k = KIT, S = k.S, D = k.D, A = D.A, G = k.git, J = k.J, t = k.work, part = k.part, text = k.text, draw = k.draw, KP = t.KP, L = k.when, X = D.PX, W = D.PW;
  var ME = [100, 6], DR = [-92, -46];
  // a station: its number, its name, the time, and a place for the result
  var st = function (y, n, name, time, o, res) { return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="94" rx="20"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="82" rx="14"/><circle class="own" cx="' + (X + 44) + '" cy="' + (y + 41) + '" r="20" fill="#2C4273"/><text class="own" x="' + (X + 44) + '" y="' + (y + 50) + '" text-anchor="middle" style="font-size:25px;font-weight:700;fill:#fff">' + n + '</text>' + text(X + 82, y + 51, name, { s: 'font-size:29px;font-weight:700' }) + text(X + W - 74, y + 50, time, { a: 'end', s: 'font-size:23px;font-weight:500;fill:#4A5670' }), KP(o)) + res.map(function (r) { return J.sign(X + W - 36, y + 41, 1.7, r[0], r[1]); }).join(''); };

  S[4] = function () {
    var s = D.hall(A(0, 0, ['1@hall'])), c = function (o, f, id) { return D.car(o, f, id); };
    s += c(A(0, 0, ['1@car'], '2@opens'), {}) + c(A(2, '@opens', ['2@engine'], 3), { open: 1 }) + c(A(3, 0, ['3@brakes'], '3@turns'), { brakes: 1 }) + c(A(3, '@turns', ['3@lamps'], 5), { lamps: 'bad' }) + c(A(5, 0, ['5@lamp']), { lamps: 'bad' }, 'c4');
    s += D.obj('Figure', DR[0], DR[1], A(0, 0, ['4@driver', '5@driver'], '5@goes'), D.driver) + D.tagAt('The driver', DR[0], DR[1], 98, A(0, 0, [], '5@goes'), 0, -4) + D.obj('Figure', ME[0], ME[1], A(0, 0, ['2@mechanic', '3@mechanic']), Object.assign({ flip: 1 }, D.mech)) + D.tagAt('The mechanic', ME[0], ME[1], 98, A(0, 0), 6, -4);
    s += part(k.label(372, 520, 'One dark lamp', [486, 424]), KP(A(3, '@dark', ['4@answer'], '5@goes')));
    // the clock on the wall of the hall, large at the right
    s += t.win(X, 96, W, 214, 'The morning', 'schedule', A(1, 0, ['4@morning'])) + D.clock(X + 104, 228, 62, A(1, 0, [], '2@morning'), 8, 0) + D.clock(X + 104, 228, 62, A(2, '@morning', ['2@morning'], '3@brakes'), 11, 0) + D.clock(X + 104, 228, 62, A(3, '@brakes', [], '3@turns'), 11, 45) + D.clock(X + 104, 228, 62, A(3, '@turns', ['4@morning']), 12, 0);
    s += [['8:00', 'The car comes in', A(1, 0, [], '2@morning')], ['11:00', 'Still the engine', A(2, '@morning', [], '3@brakes')], ['11:45', 'The brakes', A(3, '@brakes', [], '3@turns')], ['12:00', 'One lamp is dark', A(3, '@turns', [], '4@waited')], ['4 hours', 'For an answer of ten seconds', A(4, '@waited', ['4@answer'], '5@next')], ['Next time', 'The driver does not wait', A(5, '@next', ['5@wait'])]].map(function (q) { return part(text(X + 196, 222, q[0], { s: 'font-size:42px;font-weight:700' }) + text(X + 196, 262, q[1], { s: 'font-size:' + (q[1].length > 24 ? 20 : 23) + 'px;font-weight:500' }), KP(q[2])); }).join('');
    s += st(330, 1, 'The engine', '', A(2, '@engine', ['2@engine']), [['ok', A(3, '@brakes')]]) + st(430, 2, 'The brakes', '', A(3, '@brakes', ['3@brakes']), [['ok', A(3, '@turns')]]) + st(530, 3, 'The lamps', 'ten seconds', A(3, '@lamps', ['3@lamps', '4@seconds']), [['bad', A(3, '@dark')]]);
    return { s: s, dy: 0, go: D.go(5, [G.track('c4', [0, 0, 1], [[5, '@goes', [250, 144, 0], 1300]])]) };
  };

  S[5] = function () {
    var s = D.hall(A(0, 0, ['1@hall'], '5@code')), E = '5@code', c = function (o, f, id) { return D.car(o, f, id); }, py = 118;
    s += c(A(0, 0, [], '1@lamps'), {}) + c(A(1, '@lamps', ['1@lamps', '2@lamp'], '2@changes'), { lamps: 'bad' }) + c(A(2, '@changes', ['2@changes'], '3@brakes'), { lamps: 'on' }) + c(A(3, '@brakes', ['3@brakes'], '3@engine'), { lamps: 'on', brakes: 1 }) + c(A(3, '@engine', ['3@engine'], 4), { lamps: 'on', open: 1 }) + c(A(4, 0, ['4@car'], E), { lamps: 'on' });
    s += D.obj('Figure', DR[0], DR[1], A(0, 0, ['2@driver'], '2@changes'), D.driver) + D.obj('Figure', ME[0], ME[1], A(2, '@changes', ['2@changes'], 3), Object.assign({ flip: 1 }, D.driver)) + D.obj('Figure', DR[0], DR[1], A(3, 0, [], E), D.driver) + D.tagAt('The driver', DR[0], DR[1], 98, A(0, 0, [], '2@changes'), 0, -4) + D.tagAt('The driver', DR[0], DR[1], 98, A(3, 0, [], E), 0, -4);
    s += D.obj('Figure', ME[0], ME[1], A(0, 0, ['1@hall'], '2@changes'), Object.assign({ flip: 1 }, D.mech)) + D.obj('Figure', ME[0], ME[1], A(3, 0, [], E), Object.assign({ flip: 1 }, D.mech)) + D.tagAt('The mechanic', ME[0], ME[1], 98, A(0, 0, [], '2@changes'), 6, -4) + D.tagAt('The mechanic', ME[0], ME[1], 98, A(3, 0, [], E), 6, -4);
    s += part(k.label(372, 520, 'One dark lamp', [486, 424]), KP(A(1, '@seconds', ['2@lamp'], '2@changes')));
    // the other order
    s += st(96, 1, 'The lamps', 'seconds', A(1, '@lamps', ['1@seconds'], E), [['bad', A(1, '@seconds', [], '2@comes')], ['ok', A(2, '@comes', [], E)]]) + st(196, 2, 'The brakes', '', A(3, '@brakes', ['3@brakes'], E), [['ok', A(3, '@engine', [], E)]]) + st(296, 3, 'The engine', 'last', A(3, '@engine', ['3@last'], E), [['ok', A(3, '@last+500', [], E)]]);
    s += k.duo(X, 196, W, 'Nobody opens the engine', 'First the dark lamp', A(2, '@nobody', ['2@nobody'], 3), D.OK);
    // the paper with the stamp, and the barrier
    s += part('<rect class="hl" x="' + (X - 6) + '" y="390" width="236" height="256" rx="18"/><rect class="sheet" x="' + X + '" y="396" width="224" height="244" rx="10"/>' + text(X + 112, 434, 'The paper', { a: 'middle', s: 'font-size:25px;font-weight:650' }) + '<g class="own">' + [0, 1, 2].map(function (i) { return '<path d="M' + (X + 30) + ',' + (462 + i * 24) + ' h' + [160, 130, 150][i] + '" stroke="#C3CEE0" stroke-width="7" stroke-linecap="round"/>'; }).join('') + '</g>', KP(A(4, '@stamp', ['4@stamp'], E)));
    s += part('<g id="st5">' + draw('CityStamp', 0, 0, 1.7, {}) + '</g>', KP(A(4, '@stamp', [], E)));
    s += t.txt(X + 356, 424, 'The way to the road', A(4, '@stamp', [], E), { a: 'middle', s: 'font-size:23px;font-weight:650' }) + part(draw('WashGate', X + 296, 624, 2.2, {}), KP(A(4, '@stamp', [], '4@road'))) + part(draw('WashGate', X + 296, 624, 2.2, { open: 1 }), KP(A(4, '@road', ['4@road'], E)));
    // three halls beside each other
    s += [0, 1, 2].map(function (i) { var x = 270 + i * 370; return part('<g id="h5' + i + '">' + k.under(x, 330, 124, 76, .8) + draw('Workshop', x, 330, .8) + draw('D25Car', x + 2, 338, 1.22, { lamps: i ? 0 : 'on', brakes: i === 1, open: i === 2 }) + '</g>' + text(x, 540, ['The style', 'The tests', 'The image'][i], { a: 'middle', s: 'font-size:32px;font-weight:700' }), KP(A(5, '@code', ['5@start']))); }).join('') + D.t(640, 612, 'Checks for code: two or more can start at the same time', 28, A(5, '@start'), D.BLUET, 'middle', 650);
    return { s: s, dy: 0, go: D.go(5, [G.track('st5', [X + 150, 480, 0], [[4, '@stamp+350', [X + 146, 568, 1], 420]])]) };
  };
})();
