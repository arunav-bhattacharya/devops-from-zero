# d23: the lesson and the real GitHub

All real outputs are in this folder. The login is replaced with `bookshop-example`, the repository with `bookshop`.

| Place | It said | GitHub says | Now |
|---|---|---|---|
| Film step 8, `gh pr create --fill` | no output | `Creating pull request for five-percent-off into main in ...`, an empty line, the address | the two lines, shortened |
| Page part 2 | no output | the same | the output is there |
| Film step 15, `git push` | `! [remote rejected]  main -> main` | the same words, and `(push declined due to repository rule violations)`; above it `Changes must be made through a pull request.` | the second half of the line, shortened |
| Page part 5, the rule | no output | the same | the two lines are there |
| Film step 16, `gh pr merge` | no output | `✓ Squashed and merged pull request ...`, a `git pull`, `✓ Deleted local branch ... and switched to branch main`, `✓ Deleted remote branch ...` | the three lines, shortened |
| Page part 5, the merge | no output | the same | the three lines are there |
| Page part 7 (two green branches) | the rule stops this | `Required status check "tests" is expected.` | the words are there |
| Page part 7 (alone) | you cannot approve your own pull request | `Review Can not approve your own pull request` | the words are there |
| Limits, sentence 4 | the commands of gh did not run | they ran | new sentence |

The same in the lesson and at GitHub: "Open", "wants to merge 1 commit into", the four tabs, the title and text from the commit, the check on the joined commit (`refs/remotes/pull/3/merge`), the green check with the wrong line, the same page after the second push, the message with the number (also with two commits), the tag, both green branches and the red test on main.

Details with no change in the lesson:
- `gh pr merge --delete-branch` already goes to main and gets the new commit. In film step 20, `git switch main` then says `Already on 'main'` and `git pull` says `Already up to date.` Both commands are not wrong.
- With two commits, the text of the squash commit has the texts of the commits too.

Open: the review of a second person ("Changes requested", "Approved"), the buttons after a sign-in, CODEOWNERS with a real team.
