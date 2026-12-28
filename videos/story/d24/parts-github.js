/* The texts of GitHub, as the real runs of redo/brief/runs/d24/github show them. Each one stands only here: change it here, and all steps have it. One letter of a terminal is 12 wide. */
(function () {
  KIT.GHT = {
    jobs: 'JOBS',                                              // steps 13 and 16: the head of the list of `gh run watch`
    job: 'test',                                               // the name of the job, from ci.yml
    steps: ['Get the code', 'Get Python', 'Install the tools', 'Run the tests'],
    ok: '✓', bad: 'X', busy: '*',                              // the signs of gh before a line
    exit: 'Process completed with exit code 2.',               // step 15: the last line of the log. In the terminal, gh writes ##[error] in front of it
    log: ['app.py:1: in &lt;module&gt;', '    from discount import reduced', "E   ModuleNotFoundError: No module named 'discount'", '1 error'],      // step 15: the lines above it
    noCheckout: ['ERROR: Could not open', 'requirements file: ...', "'requirements-dev.txt'"],      // step 11: no checkout
    tab: 'Actions', skipped: 'skipped', repo: 'bookshop / shop'
  };
})();
