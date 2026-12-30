# d66: GitHub against the lesson

**Done on 30 December 2026** in the repository bookshop-practice: see `## To run` in docs/stories/notes/d66.md and the logs `../github-*.log`. The text below is the state before.

**Not run (28 December 2026).** The first step, `gh repo create hello-devops --public --source=. --push`, was blocked by the permission check of Claude Code (auto mode, reason "Sensitive Information Leakage"). No repository was made and nothing was pushed, so there is no output of GitHub to compare. The words in the lesson stay as they are, and `## To run` in the notes stays open.

## Found without GitHub
- **Repaired by the fresh checker (28 December 2026):** both workflows now write the new issue into `issues/NUMBER.md` with `gh issue view`, and page part 4 says why. actionlint finds no fault. This step did not run on GitHub. The next point tells the state before the repair.
- **The workflow cannot answer a new issue as it is.** agent.py reads issues/NUMBER.md from the repository, and there are only 61 and 62. In a new repository, the first issue or pull request has the number 1. A local `python3 agent.py draft-job 1` prints `tool answers REFUSED: no issue 1` and still writes draft/1.md with the fixed answer, exit 0. So the run would be green, but the agent never read the issue. For the test, add a copy of issues/61.md with the number of the issue. Page part 4 says that the workflow is for reading, so no sentence is false.
- The tags upload-artifact v7 and download-artifact v8 exist.

## To compare after the run
Film step 14 (job draft green, job post waits, button "Review deployments"), last sentence of `limits`, page parts 4 and 5. The run needs a real issue and writes one comment. The order names the environment and its reviewer, not the issue and the comment: ask for them.
