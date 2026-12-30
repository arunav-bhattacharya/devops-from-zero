/* A copy that still starts at the end of its sentence: its bar goes to the middle in 0.9 seconds and waits there. drain.js lets it run for 5 seconds, so the picture needed more time than the voice; the next sentence shows the bar in the middle anyway. */
(function () {
  var k = KIT, N = k.nodes, to = N.copyTo;
  N.copyTo = function (id, mv, start, keys) {
    var L = keys && keys[keys.length - 1], fly = k.fly; if (!mv || !L || L[1] !== 'S') return to.apply(null, arguments);
    k.fly = function (i, m, K) { if (i === id + 'b' && K && K.length === 3) K = [K[0], K[1], [K[1][0] + 900, [K[0][1][0] / 2, 0], 1]]; return fly.call(k, i, m, K); };
    try { return to.apply(null, arguments); } finally { k.fly = fly; }
  };
})();
