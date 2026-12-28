# d25: the lesson and the real GitHub

All real outputs are in this folder. The login is replaced with `bookshop-example`, the repository with `bookshop`.

| Place | It said | GitHub says | Now |
|---|---|---|---|
| Film step 13, the key | `python-3.14-pip-c8c7ad95` | `setup-python-Linux-x64-26.04-Ubuntu-python-3.14.11-pip-b6bd93505b61...` | `...python-3.14.11-pip-b6bd9350...` |
| Film step 13, the size of ruff | 9.6 MB | 10.7 MB | 10.7 MB |
| Film step 13, voice and picture; page part 4 | about twelve megabytes | `Cache Size: ~13 MB (13446152 B)` | thirteen |
| Page part 4 | no key | the key above. A red job saves no cache; the next `lint` found the one of `test (3.14)` | both are there |
| Film step 2, `gh pr create --fill` | no output | the address | the address |
| Film step 19, the merge | no output | `✓ Squashed and merged pull request ...` | the line |
| Page part 6, the refusal | not there | `X Pull request ... is not mergeable: the base branch policy prohibits the merge.` and two hints | it is there |
| Page, deeper, `all-green` | did not run on GitHub | red, and not skipped | corrected |
| Limits 3, 4, 5 | laptop, source code, twelve | real runs | new sentences |

The same in the lesson and at GitHub: `pip cache is not found`, `Cache saved with the key:`, `Cache restored from key:`, the names `test (3.13)` and `test (3.14)`, the skipped build, the order of the list (red, skipped, green), the text of ruff, both folders of the reports, the open merge with a rule that asks only for `build`, the error of `uuid7`, the run on main after the merge.

Details with no change in the lesson: `gh pr checks` prints `skipping` when its output goes into a file. The ruleset gets one more field from GitHub, `require_extra_approval_for_unattributed_changes`.

Open: the box of the merge and the settings page need a sign-in in the browser; the approval needs a second account; `--auto` was not in the order.
