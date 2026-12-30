# d37: GitHub against the lesson

**Ran on 30 December 2026 in bookshop-practice:** see `## To run` in docs/stories/notes/d37.md and ../github-*.log. The text below is from before.

**Not run (28 December 2026).** The first step, `gh repo create hello-devops --public --source=. --push`, was blocked by the permission check of Claude Code (auto mode, reason "Sensitive Information Leakage"). No repository was made and nothing was pushed, so there is no output of GitHub to compare. The words in the lesson stay as they are, and `## To run` in the notes stays open.

## Checked without GitHub
In a local Git copy with the workflow file of the page, `echo no-real-password > .vault_pass`, then ansible-lint 26.11.1 with ansible-core 2.22.1:
- As the lab starts: `1 failure(s)`, exit 2 (risky-file-permissions). The job is red until the reader adds `mode: "0600"`.
- With the mode: `Passed: 0 failure(s), 0 warning(s) in 13 files`, exit 0. Film step 19 and the page say 12 files: this is right without the workflow file. On GitHub it is 13, because the workflow file is a file too.
- No fault in the workflow file itself.

## To compare after the run
Page part 6 ("We ran the last two commands on the test Mac, and not on GitHub"). The workflow starts `on: pull_request`, so the test needs a pull request. The order names commits, branches and runs, not pull requests: ask for it.
