"""The figure of lesson d80. Only part 8 has one:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 8 | A function gets more expensive with each hour of work, and a server does not | bars | question 1: the reader compares five numbers. The film shows only the two ends |

The prices: Lambda 0.0000166667 dollars for one gigabyte and second, t4g.micro 0.0096 dollars for an hour (Frankfurt, December 2026)."""
from fig2 import bars, figure

GBS, SERVER = 0.0000166667, 0.0096 * 720
ALT = ("Five bars, the cost of 30 days. A function with one gigabyte: one hour of work a day costs 1.80 dollars, four hours 7.20, twelve hours 21.60, and 24 hours 43.20. "
       "Between the first two stands the server, all day: 6.91 dollars.")
ROWS = [(f"Function, {h} hour{'s' if h > 1 else ''} a day", h * 3600 * 30 * GBS, f"${h * 3600 * 30 * GBS:.2f}", "peach") for h in (1, 4, 12, 24)]
ROWS.insert(1, ("Server, all day", SERVER, f"${SERVER:.2f}", "sky"))
COST = figure("From four hours of work a day, the server is cheaper",
              "The cost of 30 days, for a function with one gigabyte of memory and for a small server with the same memory.",
              bars(ROWS, 46, ALT, 1), bars(ROWS, 46, ALT, 1, False),
              "Calculated from the price lists of AWS for Frankfurt, December 2026. No free amount, no starts, no disk and no address.")
