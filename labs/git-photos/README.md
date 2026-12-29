# labs/git-photos: a repository to lose and to find

One script makes the practice repositories of Bookshop, an example shop. You can break them. They are only for this.

| Command | What it makes |
|---|---|
| `bash make-shop.sh` | `~/grace/bookshop`: six commits. The cart is complete |
| `bash make-shop.sh start` | `~/grace/bookshop-start`: three commits. The cart is a new file with no commit |

Each name, address and date in the script is fixed. So the six commits have the same ids on each computer. The newest one is `9d8d7c6`.
Your own commits get other ids, because the time is part of a commit.

Try this:

```bash
bash make-shop.sh
cd ~/grace/bookshop
git reset --hard HEAD~3
git reflog
git reset --hard 9d8d7c6
```

Do you want to start again? Run the script again. It makes the folder new, and all your changes in it are gone.
The script does not touch a folder that it did not make.

You need Git 2.32 or newer. The password in the file `.env` is only an example.
