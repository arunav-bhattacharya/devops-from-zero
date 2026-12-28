/* Steps 21 to 24: nobody brings the Pod back, when to write a Pod by hand, dos and don'ts, the turn of the viewer. */
(function () {
  var k = KIT, S = k.S, t = k.work, part = k.part, text = k.text, L = k.when, KP = t.KP, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, D = k.tokd, RED = '#C07F6E', OKC = '#7FA487', GR = '#8DA3C4', E = 'cubic-bezier(.45,0,.2,1)';
  var tx = k.tx9;

  S[21] = function () {
    k.dir = 'bookshop-reader';
    var s = '', go = {}, W = 664, y = function (i) { return 184 + i * 33; }, RX = 784, RW = 400, cm = function (i, q, o) { return t.cmd(108, y(i), W - 24, q, Object.assign({ now: [] }, o)); };
    s += t.term(96, 112, W, 200, 'Terminal of Sam', { on: 0, now: [] }) + cm(0, '$ kubectl delete pod reader', { on: 1, now: ['1@deletes'], wait: '@deletes' }) + cm(1, 'pod "reader" deleted from default namespace', { on: 1, wait: '@pod' }) + cm(2, '$ kubectl get pods', { on: 2, now: ['2@looks'], wait: '@looks' }) + cm(3, 'No resources found in default namespace.', { on: 2, now: ['2@empty'], wait: '@list' });
    s += k.duoI('kubelet', RX, 112, RW, 'The kubelet', 'Needs a Pod that exists', { on: 3, now: ['3@kubelet'], wait: '@kubelet' }, {}, { on: 3, wait: '@only' });
    s += part('<rect class="own" x="' + RX + '" y="218" width="' + RW + '" height="94" rx="12" fill="#fff" fill-opacity=".7" stroke="#B4553F" stroke-width="2" stroke-dasharray="9 8"/>' + k.known('controller', RX + 49, 265, 58, { state: 'off' }) + tx(RX + 94, 257, 'No controller', 24, 'start', 650) + tx(RX + 94, 291, 'Nobody compares', 24, 'start', 500, '#8E3A26'), KP({ on: 4, off: '6@deployment', now: [], wait: '@controller' }));
    s += k.duoI('deployment', RX, 218, RW, 'Deployment', 'Wants 3 copies', { on: 6, now: ['6@deployment', '6@it'], wait: '@deployment' }, {}, { on: 6, wait: '@controller' });
    var P = [{ name: 'reader', label: 'app: reader', states: ['runs', 'gone'] }], NEW = function () { return { name: 'reader', label: 'app: reader', states: ['starts', 'runs'] }; };
    s += part(k.cluster('w21', { y: 330, h: 308, nodes: ['Node'], cp: 'api', ku: 1, pods: [[0, 0, 'w21p', P[0]], [0, 0, 'w21a', NEW()], [0, 1, 'w21b', NEW()], [0, 2, 'w21c', NEW()]] }), KP({ on: 0 }));
    var N = k.CL.w21.node[0], p = k.CL.w21.place(0, 0);
    s += part('<g transform="translate(' + N[0] + ' ' + N[1] + ')">' + k.rack(N[2], N[3], 'dead', 'Node') + '</g>' + k.pod('w21d', p[0], p[1], { name: 'reader', label: 'app: reader', states: ['error', 'gone'] }) + tx(p[0] + 230, p[1] + 72, 'The node is dead, and its Pod is lost', 24, 'start', 650, '#8E3A26') + tx(p[0] + 230, p[1] + 106, 'Nobody makes a new one', 22, 'start', 500), KP({ on: 5, off: 6, now: [], wait: '@dies' }));
    s += t.txt(p[0] + 230, p[1] + 86, 'Nobody starts a new Pod', { on: 3, off: '5@dies', wait: '@exists' }, { s: t.bold });
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { k.podTo('w21p', false, n < 1 ? 'runs' : 'gone'); k.see('w21p-head', n < 1); k.see('w21p-tag', n < 1); k.podPut('w21p', false, n < 6); k.podTo('w21d', false, 'error'); ['a', 'b', 'c'].forEach(function (q) { k.podPut('w21' + q, false, n === 6); k.podTo('w21' + q, false, 'runs'); }); if (!mv) return; var u;
      if (n === 1) { u = L(1, '@pod', 0); k.podTo('w21p', mv, 'runs', [[u, 'gone']]); k.fade('w21p-head', mv, u - 40, 0, 40); k.fade('w21p-tag', mv, u - 40, 0, 40); }
      if (n === 6) { u = L(6, '@makes', 0); ['a', 'b', 'c'].forEach(function (q, i) { k.podPut('w21' + q, mv, 1, u + i * 200); k.podTo('w21' + q, mv, 'starts', [[u + 1000 + i * 200, 'runs']]); }); } }; });
    return { s: s, dy: 0, go: go };
  };

  S[22] = function () {
    var s = '', X = 146, W = 440, RX = 716, RW = 468, Y = [112, 218, 324], IY = 440, ln = function (i) { return IY + 68 + i * 28; };
    [['To try one container?', 'On your laptop', 'docker run', 'It is enough', 'whale', 1, '@try', '@laptop', '@docker', '@enough'], ['To learn, or to test?', 'An image in the cluster', 'A Pod', 'Write its file by hand', 'pod', 2, '@learn', '@test', '@pod', '@write'], ['Customers need the app?', 'It must always be there', 'A Deployment', 'Not a Pod', 'deployment', 3, '@customers', '@need', '@deployment', '@not']].forEach(function (r, i) { var y = Y[i], g = { on: r[5], now: [r[5] + r[8]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: r[5], wait: 0 }) + k.duo(X, y, W, r[0], r[1], { on: r[5], now: [r[5] + r[6]], wait: 0 }, GR, 0, { on: r[5], wait: r[7] });
      s += t.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], Object.assign({}, g, { now: [] }), NAVY) + k.duoI(r[4], RX, y, RW, r[2], r[3], g, {}, { on: r[5], wait: r[9] }); });
    s += t.ide(96, IY, 570, 200, 'deployment.yaml', { on: 4, now: ['4@file'], wait: '@file' });
    [[2, D.k('kind') + ': ' + D.s('Deployment')], [6, '  ' + D.k('replicas') + ': ' + D.n('3')], [15, '      ' + D.k('containers') + ':'], [16, '        - ' + D.k('name') + ': ' + D.s('reader')], [17, '          ' + D.k('image') + ': ' + D.s('reader:1.0')]].forEach(function (q, i) { s += t.src(108, ln(i), 546, q[0], q[1], { on: 4, now: i > 2 ? ['4@same', '4@lines'] : [], wait: '@file' }); });
    s += k.duoI('pod', RX, IY, RW, 'The same lines of the Pod', 'Nothing is lost', { on: 4, now: ['4@pod'], wait: '@same' }) + k.duo(RX, IY + 106, RW, 'The same states', 'The same events and the same logs', { on: 5, now: ['5@states'], wait: '@states' }, OKC, 0, { on: 5, wait: '@events' });
    return { s: s, dy: 0 };
  };

  S[23] = function () {
    k.dir = '';
    var s = k.dos([
      ['Look again after one minute', 'A bad app looks good for five seconds', 2, '@look', '@bad'],
      ['Read events, then the previous log', 'Together they name the cause', 3, '@read', '@together'],
      ['Give the image a fixed version', 'You know what runs', 4, '@give', '@know']], [
      ['Trust the word created', 'It only means: the file is stored', 5, '@trust', '@only'],
      ['Delete a Pod before you read its log', 'The log goes with the Pod', 6, '@delete', '@log#2'],
      ['Delete before you check the cluster', 'You can be in the wrong one', 7, '@delete', '@check']], { H: 126 });
    s += k.duo(652, 120, 532, 'For each Pod', 'Three things to do, three to avoid', { on: 1, off: 5, now: ['1@rules'], wait: '@rules' }, null, {}, { on: 1, off: 5, wait: '@each' });
    s += part('<rect class="own" x="652" y="584" width="532" height="46" rx="11" fill="#15171A"/>', KP({ on: 7, now: [], wait: '@kubectl' })) + t.cmd(660, 607, 516, '$ kubectl config current-context', { on: 7, now: ['7@kubectl'], wait: '@kubectl' });
    return { s: s, dy: 0 };
  };

  S[24] = function () {
    k.dir = '~';
    var s = '', PX = 292, PY = 112, PW = 216, PH = 326, X = [540, 868], W = 316, TY = 446, y = function (i) { return TY + 70 + i * 32; };
    s += t.who({ who: 'cu4' }, 182, 366, 2.4, { on: 0, now: ['1@felix'] }, {}, 'Felix');
    s += part('<rect class="hl" x="' + (PX - 7) + '" y="' + (PY - 7) + '" width="' + (PW + 14) + '" height="' + (PH + 14) + '" rx="38"/><g class="own"><rect x="' + PX + '" y="' + PY + '" width="' + PW + '" height="' + PH + '" rx="32" fill="#fff" stroke="#1F2A44" stroke-width="7"/><rect x="' + (PX + 74) + '" y="' + (PY + 14) + '" width="68" height="18" rx="9" fill="#1F2A44"/></g>' + k.known('bookshop', PX + 42, PY + 66, 34) + tx(PX + 68, PY + 74, 'Bookshop', 22), KP({ on: 0, now: ['1@reads'] }));
    s += part(tx(PX + 24, PY + 134, 'Chapter one', 27, 'start', 750) + tx(PX + 24, PY + 174, 'The rain stopped,', 20, 'start', 500) + tx(PX + 24, PY + 202, 'and the bus came.', 20, 'start', 500) + '<path d="M' + (PX + 24) + ',' + (PY + 232) + ' h164 M' + (PX + 24) + ',' + (PY + 254) + ' h150 M' + (PX + 24) + ',' + (PY + 276) + ' h120" stroke="#D3D8E3" stroke-width="7" stroke-linecap="round"/>', KP({ on: 1, now: [], wait: '@reads' })) + t.ok(PX + PW - 36, PY + 280, { on: 1, wait: '@chapter' });
    // the way of Sam
    s += k.duo(540, 112, 644, 'Only two letters', 'Nothing refused them', { on: 2, now: ['2@two'], wait: '@two' }, RED, 0, { on: 2, wait: '@nothing' }) + part('<text class="mono" x="1156" y="168" text-anchor="end" style="font-size:26px;font-weight:700;fill:#1F2A44">LIBRARY_HO<tspan fill="#2F7D55">ST</tspan></text>', KP({ on: 2, now: [], wait: '@letters' }));
    [['State', 'Stops, again and again', 4, '@state', '@again', 'pod', 0, 0], ['Events', 'The node is good', 4, '@events', '@node', 'node', 1, 0], ['Log', 'The name of the setting', 5, '@log', '@name', 'source', 0, 1], ['File', 'The name is right now', 5, '@setting', '@setting', 'settings', 1, 1]].forEach(function (q, i) { var x = X[q[6]], yy = 228 + q[7] * 112; s += part('<rect x="' + x + '" y="' + yy + '" width="' + W + '" height="94" rx="10" fill="#fff" stroke="#A9B9D6" stroke-width="1.800" stroke-dasharray="8 7"/>' + tx(x + W / 2, yy + 56, i + 1, 24, 'middle'), KP({ on: 3, off: q[2] + q[3], now: [], wait: L(3, '@step', 0) + i * 160 })); s += k.duo(x, yy, W, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, i === 3 ? OKC : GR, 0, { on: q[2], wait: q[4] }); });
    // your turn
    s += t.term(96, TY, 700, 194, 'Your terminal', { on: 6, now: ['6@turn'], wait: 0 }) + t.cmd(108, y(0), 676, '$ kubectl get pods -A', { on: 6, now: ['6@run'], wait: '@run' }) + t.cmd(108, y(1), 676, 'NAMESPACE   NAME     READY   STATUS    RESTARTS      AGE', { on: 6, now: [], wait: '@large' }) + t.cmd(108, y(2), 676, 'default     reader   1/1     Running   0             10s', { on: 6, now: [], wait: '@large+200' }) + t.cmd(108, y(3), 676, 'test        reader   0/1     Error     2 (22s ago)   38s', { on: 6, now: ['7@highest'], wait: '@large+300' });
    s += k.ring(120 + 39 * 12 - 9, y(1) - 14, 11 * 12 + 16, 92, 6, { on: 7, wait: '@column' }) + k.duo(812, TY, 372, 'Your turn', 'A cluster that you can read', { on: 6, now: ['6@turn'], wait: '@turn' }, NAVY, 0, { on: 6, wait: '@cluster' }) + t.txt(832, TY + 136, 'Look at RESTARTS, and begin', { on: 7, now: [], wait: '@restarts' }, { s: 'font-weight:600' }) + t.txt(832, TY + 168, 'with the highest number', { on: 7, now: [], wait: '@highest' }, { s: 'font-weight:600' });
    return { s: s, dy: 0 };
  };
})();
