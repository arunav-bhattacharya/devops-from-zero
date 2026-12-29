# A client directly after a start: the paste test

28 December 2026. Each box was pasted at once into a real zsh, three times before and three times after the change (`redo/brief/runs/d17/paste_start.py`, on this Mac). The logs are `redo/brief/runs/<id>/paste-start.log`.
"Failed" is the number of rounds in which a client asked too early.

## Changed

| Place | Failed before | Now | Failed after |
|---|---|---|---|
| d06 part 1 | 3 of 3 | `sleep 2; curl` | 0 of 3 |
| d11 part 2 | 2 of 3 (first request; the output of the script was missing) | `sleep 2; curl`, two times | 0 of 3 |
| d17 part 4 | 3 of 3 | `sleep 2; curl`, two times; the text says that "running" and "ready to answer" are two things | 0 of 3 |
| d17 part 7 | 3 of 3 | `sleep 2; curl`, two times | 0 of 3 |
| d18 part 1 | 3 of 3 | `sleep 2; curl` | 0 of 3 |
| d18 part 5 | 3 of 3 | `sleep 2; curl`, two times | 0 of 3 |
| d19 part 3 | 2 of 3 | `sleep 2; curl` | 0 of 3 |
| d19 part 6 | 3 of 3 | `sleep 2; curl` | 0 of 3 |
| d20 part 1 | 3 of 3 | `sleep 2; curl`, three times | 0 of 3 |
| d20 part 3 | 3 of 3 | `sleep 2; curl`, three times | 0 of 3 |
| d20 part 4 | 3 of 3 | `sleep 2; curl`, two times | 0 of 3 |
| d20 parts 5 and 6 | 0 of 3 for the last `curl`; in a test of its own 3 of 15 (`no database at redis`) | `sleep 2; curl` after the start of Redis | 0 of 3 |
| d27 part 6 | 3 of 3 | `sleep 2; curl` | 0 of 3 |
| d37 part 5 | 0 of 3, but the step said "wait five seconds" and the box had no wait | `sleep 5; ./inbox.sh` | 0 of 3 |

## Tested, right each time, not changed

- d10 parts 1 to 6 and d11 parts 1, 3, 4, 5, 6 and 7: 3 of 3. The other commands of the box take enough time, or a `sleep` is there.
- d18 part 3 (push directly after the start of the registry): 3 of 3.
- d21 parts 1 to 6: 3 of 3. The boxes have `sleep` or an `until` loop.
- d22 part 1 (the build asks the store): 3 of 3.
- d31: `curl` directly after `terraform apply`: 10 of 10.
- d36 parts 1 and 6 and the task, d37 part 1: 3 of 3. `setup.sh` waits for SSH.

## Read, not run

- d02, d05, d24, d25, d26: no box starts a server and asks it in the next line.
- d30: each start has its `sleep` already.
- The worked examples of d17 and d18 show a terminal with its output, so nobody pastes them. The tasks say their steps in words, and the hint of d18 names the error.

## Open, for the main session

- **d38 (approved sample, not touched), part 3:** the same fault. `docker run` and `curl` in one go failed 1 of 3 times (`Connection reset by peer`).
- **d38 part 1:** the step says "Count to three", but the box has no `sleep 3`. In one go, `once` still showed `Up` and not `Exited (0)`, 3 of 3 times.
- **d07 part 1:** the second line opens a shell on the server. When the full box is pasted, zsh keeps the lines after it, and they run on the reader's own computer after `exit`, also `./backup.sh`. Read, not run. A `sleep` does not help: the box needs two parts.
