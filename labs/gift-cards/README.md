# labs/gift-cards: two people and one shared branch

One script makes a small team on your own disk. Tom and Nina write the gift cards of an online bookshop. You need `git` and `python3`. You need no account and no internet.

| Folder | What it is |
|---|---|
| `origin.git` | The shared repository. It does the job of GitHub |
| `tom` | The laptop of Tom |
| `nina` | The laptop of Nina |

The script has two states:

| Command | What you get |
|---|---|
| `bash make-team.sh ~/gift-cards-team monday` | Nina pushed two commits. Tom has one commit, and he did not fetch |
| `bash make-team.sh ~/gift-cards-tuesday tuesday` | Tom pushed three small commits on `card-message`. Nina has a test for it that she did not push |

Start as Tom:

```bash
bash make-team.sh ~/gift-cards-team monday
cd ~/gift-cards-team/tom
git log --oneline --graph --all
python3 -m unittest
```

The commits of the script have the same numbers on each computer, for example `df68047`. Your own commits have different numbers, because the time is a part of a commit.

To start again, remove the folder that you made, and run the script again. The script does not touch a folder that exists.
