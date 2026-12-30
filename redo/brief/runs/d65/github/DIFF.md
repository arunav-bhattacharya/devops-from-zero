# d65: GitHub against the lesson

**Done on 30 December 2026** in the repository bookshop-practice: see `## To run` in docs/stories/notes/d65.md and the logs `../github-*.log`. The text below is the state before.

**Not run (28 December 2026).** The first step, `gh repo create hello-devops --public --source=. --push`, was blocked by the permission check of Claude Code (auto mode, reason "Sensitive Information Leakage"). No repository was made and nothing was pushed, so there is no output of GitHub to compare. The words in the lesson stay as they are, and `## To run` in the notes stays open.

## Checked without GitHub
The hash of setup-uv is the commit of v10.4.0. The tags checkout v7, setup-terraform v4 and configure-aws-credentials v6 exist.

## To compare after the run
Film step 18, last sentence of `limits`, page part 6 ("This job did not run on GitHub for this page"). The step configure-aws-credentials and the plan need an AWS role, so they stay open also after a run. The workflow starts `on: pull_request`: ask for this too.
