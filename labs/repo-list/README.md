# labs/repo-list: read an API to its last page

A small Python script asks GitHub for all repositories of an organisation. A stand-in server gives the answers, so you need no account and no token.

| Path | What it is |
|---|---|
| `steps/1-one-page.py` | The first script. It reads one page and says nothing about the other pages. It sends a token if you have one |
| `steps/2-all-pages.py` | It follows the header `Link` to the last page |
| `steps/3-complete.py` | The complete script: a time limit, new tries, clear messages, exit codes 0 and 2 |
| `stand_in.py` | A stand-in for the API of GitHub, with 112 repositories of the organisation `fjord-shop` |
| `test_gh_repos.py` | Three tests that need no network |
| `aws_pages.py` | The same trap at AWS, with moto as the stand-in |

Use two terminals. Start the stand-in in the first one:

```bash
uv run stand_in.py
```

Run the script in the second one:

```bash
export GITHUB_API_URL=http://localhost:8000
cp steps/1-one-page.py gh_repos.py
uv run gh_repos.py fjord-shop > repos.txt
```

Run the tests, after you made a copy with the name `gh_repos.py`:

```bash
uvx pytest -v
```

You need `uv`. The script uses only parts that come with Python. The tests need `pytest`, and `aws_pages.py` needs `boto3` and `moto`: uv gets them.

The stand-in copies the form of GitHub: 30 entries for each page, 100 at most, the header `Link`, and 60 requests in one hour. The names are examples, and it ignores a token.
