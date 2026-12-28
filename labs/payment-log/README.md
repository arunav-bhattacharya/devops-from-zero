# labs/payment-log: one line of 48,000

A script makes the logs of a practice shop, Bookshop. At ten in the evening the payments stop. One line in the payment log has the reason.

| Path | What it is |
|---|---|
| `make_log.py` | Makes the folder `bookshop` with its logs. The lines are the same each time |
| `bookshop/payments.log` | The log of the payment service: 48,000 lines, from 06:00 to 00:12 |
| `bookshop/shop.log` | Three lines of the shop pages |
| `bookshop/mail.log`, `bookshop/stock.log`, `bookshop/old/` | Older logs, for the search with `find` |

Start here:

```bash
python3 make_log.py
cd bookshop
wc -l payments.log
```

- `python3 make_log.py` also starts again from the beginning. Use it when you changed a log, or when the files are older than three hours.
- `python3 make_log.py --new-key` writes five new lines to the end of the log, as the service does after it gets a new key.

You need Python 3, and the tools `find`, `less`, `grep` and `tail`. macOS and Linux have them. A small container image often has no `less`.

No service and no bank is behind these files. All orders and prices are examples.
