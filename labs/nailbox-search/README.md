# Nailbox: find the hole before the release

A small shop with three faults in it: a search that a stranger can use to read the full database, an office page with no lock, and a key in a file. You find each one with another tool, and you close it.

| File | What it is |
|---|---|
| `shop/search.py` | The search. Two functions ask the database |
| `shop/app.py` | The web pages: `/`, `/search`, `/tools`, `/office` |
| `shop/data.py` | Makes `nailbox.db` with invented tools, vouchers and orders |
| `test_search.py` | Two tests with normal words. Both are green |
| `make-key.py` | Writes an invented key into `shop/settings.py`. It opens nothing |
| `threats.md` | The empty list of threats |
| `change/` | A later change that glues the question again. You use it to see the check get red |
| `right/` | The finished files. Look there after your own try |

You need `uv` and Docker. The commands stand on the page of the lesson. The start:

```bash
uv venv --python 3.14
source .venv/bin/activate
uv pip install bandit==1.9.4
python3 -m shop.data
python3 -m shop.app
```

The shop listens only on your own computer. It has holes, so never open it to a network. Try the strange search word only on this shop. On the shop of somebody else, it is a crime.

`shop/settings.py` and `nailbox.db` are in `.gitignore`. A key in the form of a real one can stop your push, also when it is invented.
