# d15: GitHub against the lesson

**Ran on 30 December 2026 in bookshop-practice:** see `## To run` in docs/stories/notes/d15.md and ../github-*.log. The text below is from before.

**Not run (28 December 2026).** The first step, `gh repo create hello-devops --public --source=. --push`, was blocked by the permission check of Claude Code (auto mode, reason "Sensitive Information Leakage"). No repository was made and nothing was pushed, so there is no output of GitHub to compare. The words in the lesson stay as they are, and `## To run` in the notes stays open.

## Checked without GitHub
- The hash of setup-uv in report.yaml is the commit of v10.4.0 (`gh api repos/astral-sh/setup-uv/commits/v10.4.0`), and the tag v7 of actions/checkout exists.
- The workflow starts by a schedule or by hand, not by a push: start it with `gh workflow run report.yaml`. A schedule in the public repository goes on each day, so remove the file after the test.

## To compare after the run
Film step 17: red step, `logsum: no such file: logs/access.log`, `Error: Process completed with exit code 2.`, then the report and exit code 1. With the correct path, the run stays red (code 1), because the shop is above its limit. It gets green only with `--max-error-rate 5`. Also `limits` 3 and page part 6.
