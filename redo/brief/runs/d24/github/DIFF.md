# d24: the lesson and the real GitHub

All real outputs are in this folder. The login is replaced with `bookshop-example`, the repository with `bookshop`.

| Place | It said | GitHub says | Now |
|---|---|---|---|
| Page part 4, table and the sentence below it | `ubuntu-latest` is Ubuntu 24.04 | Ubuntu 26.04.1, image `ubuntu-26.04` | 26.04 |
| Film step 15, last line of the log | `Process completed with exit code 2.` | `##[error]Process completed with exit code 2.` in `gh`; the box "Annotations" of the page has it with no sign | the sign in the terminal |
| Page part 6, end of the log | `Error: Process completed ...` | `##[error]Process completed ...` | corrected |
| Film step 15, a grey line | `rootdir: ~/bookshop` | `rootdir: /home/runner/work/bookshop/bookshop` | `/home/runner/work/...` |
| Page part 5, `gh run watch` | knows only runs that did not end | the run needs 11 to 19 seconds; after it: `found no in progress runs to watch` | both are there |
| Page part 5, the list of steps | not there | also `Set up job`, `Post ...`, `Complete job` | one sentence |
| Page part 6, table of red logs | four, from the practice runner | the same words at GitHub, and `The version '3.1' ... was not found` | five |
| Limits, sentence 3 | did not run on GitHub | ran | new sentence |

The same in the lesson and at GitHub: `JOBS`, the signs `✓ X * -`, the names of the steps, exit code 2, the lines of pytest, the skipped steps after a red one, no run and no message with the folder `workflow`, green with 100 percent.

Shortened in the film: `X test in 9s (ID ...)` is `X test`; each line of the log has the job, the step and the time in front of it.

Open: the words inside the log on the website need a sign-in.
