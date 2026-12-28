# d26: the lesson and the real GitHub

All real outputs are in this folder. The login is replaced with `bookshop-example`, the repository with `bookshop-alarm`.

No word of the film or of the page was wrong. The changes:

| Place | It said | GitHub says | Now |
|---|---|---|---|
| Limits 2 and 3 | no run on GitHub yet | all runs are there | new sentences |
| Page part 2, the table | from the practice runner | the same table | "on GitHub" |
| Page part 3, `gh workflow run` | no output | `✓ Created workflow_dispatch event for deploy.yml at main`, the address, two hints | the first line, and a sentence |
| Page part 3, the time limits | from the documentation | both cases are as described | the page says that it was tried |
| Page part 5, the title | from the practice runner | the same three lines | the page says it |
| Page part 6, the names of the called jobs | `shop / deploy` | `shop / deploy` when it runs, only `shop` when it is skipped; `gh run view --log` writes `UNKNOWN STEP` for the steps of a called job | both are there |
| Page, deeper, the alarm as a job | from the practice runner | the same | "On GitHub" |

For the drawer: the final list of a broken run is `✓ build` / `X deploy` / `✓ Get the code` / `✓ Get the package` / `X Deploy` / `- Ring the alarm` (or `✓`). `gh run watch` also shows the steps of the green job; `gh run view` shows only the steps of the red one. In film step 16, the last line of the red step is `##[error]Process completed with exit code 1.`

Open: the email after a red run.
