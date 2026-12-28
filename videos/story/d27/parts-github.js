/* The texts of GitHub that stand on a screen of this film. Each one stands only here: change it here, and all steps have it.
   MEASURED: from the runs of 28 December 2026 (redo/brief/runs/d27/github).
   NOT RUN YET ("To run" in docs/stories/notes/d27.md): the lockfile and the buttons of the review come from the documentation. */
(function () {
  KIT.GH27 = {
    // measured
    status: 'Waiting', bar: ['production require an approval', 'to start deploying changes'], jobWaits: 'waiting for review', visible: 'Public', hidden: 'Private', bump: 'Bump docker/login-action', bump2: 'from 4.7.0 to 4.8.0',
    // not run yet: the review (step 14)
    review: 'Review deployments', approve: 'Approve and deploy', reviewers: 'Required reviewers', settings: 'Settings', environments: 'Environments',
    // not run yet: the lockfile (steps 9 and 19). V = the version, ID = the first signs of its commit
    lockName: 'actions.lock', lockOut: [],                                   // lockOut: the lines that `gh actions-lock` prints. Empty = the terminal shows no output
    lockKey: function (v) { return "'docker/login-action@" + v + "':"; }, lockRef: function (v) { return "    ref: '" + v + "'"; }, lockCommit: function (id) { return "    commit: 'sha1-" + id + "'"; }
  };
})();
