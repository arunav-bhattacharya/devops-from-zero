# labs/error-count: count the errors of each address

The small tools `awk`, `sort`, `uniq` and `head` find the ten addresses with the most errors in the log of an online shop. The tool `jq` reads the events of the shop.

Make the files first:

```bash
python3 make_logs.py
```

The script always makes the same files:

| File | What it is |
|---|---|
| `access.log` | The log of one day: 12,400 requests, and 1,900 of them have an error |
| `access.log.1` | The log of the day before: 500 requests. You cannot read it, and this is a part of the exercise |
| `events.jsonl` | 1,481 events in JSON, one in each line: who signed in, and who ordered |

Then ask your question:

```bash
awk '$9 >= 400 {print $1}' access.log | sort | uniq -c | sort -rn | head
```

You need Python 3 for the script, and `jq` for the events. All addresses are from the ranges for examples in documentation.

Git does not keep the files that you make here. To remove them: `rm -f access.log access.log.1 events.jsonl top10.txt problems.txt top-errors.sh`.
