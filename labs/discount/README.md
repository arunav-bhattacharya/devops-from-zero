# labs/discount: one wrong line in a shop

A small bookshop with one price file. The line `DISCOUNT = 0.5` gives 50 percent off, but the team wants 5 percent. The test is green all the same. Find out why, and repair it. You need `git` and `python3`. You need no account and no internet.

| File | What it is |
|---|---|
| `shop/prices.py` | The prices, with the wrong line |
| `shop/test_prices.py` | The test that stays green |
| `make-shop.sh` | Makes the shop on your disk, with a shared repository and two laptops |

The script makes three folders: `origin.git` does the job of GitHub, `olivia` and `tom` are the two laptops. It has three states:

| Command | What you get |
|---|---|
| `bash make-shop.sh ~/bookshop friday` | Olivia pushed the wrong line directly to main |
| `bash make-shop.sh ~/bookshop-review review` | The wrong line waits on the branch `five-percent-off` |
| `bash make-shop.sh ~/bookshop-two two-branches` | Two branches with good tests, `clear-name` and `cart`, that do not fit together |

Start as Olivia:

```bash
bash make-shop.sh ~/bookshop friday
cd ~/bookshop/olivia
python3 -m unittest
python3 prices.py 20
```

The commits of the script have the same numbers on each computer, for example `eda6352`. Your own commits have different numbers, because the time is a part of a commit.

To start again, remove the folder that you made, and run the script again. The script does not touch a folder that exists.
