# labs/log-report: a script that tells the truth

A small Python script counts the server errors in the access log of an online shop.

| Path | What it is |
|---|---|
| `shop/access.log` | One access log of the shop: 238 requests in 49 minutes, 11 server errors |
| `steps/1-silent.py` | The first script. It hides each error and ends with exit code 0 |
| `steps/2-crash.py` | The same script without `try`. Python stops it, and the exit code is 1 |
| `steps/3-named.py` | It catches one error by its name, and ends with exit code 2 |
| `steps/4-report.py` | The complete script: arguments, a limit, JSON, exit codes 0, 1 and 2 |
| `report.yaml` | A GitHub Actions workflow that starts the script each morning |

Start with a copy, and change the copy:

```bash
cp steps/1-silent.py logsum.py
uv run logsum.py
echo $?
```

You need `uv`, and `jq` for the step with JSON. The script installs no package.
