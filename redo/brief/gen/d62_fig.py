"""The figure of lesson d62. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | With 100 GB of logs a day, one week does not fit into the default limit | bars | the reader compares four amounts with one limit (question 1) |
"""
from fig2 import bars, figure

ROWS = [("1 hour", 100 / 24, "4 GB", "sky"), ("2 hours", 200 / 24, "8 GB", "sky"), ("1 day", 100, "100 GB", "sky"), ("7 days", 700, "700 GB", "sky")]
ALT = ("Four bars for the logs in a time range, at 100 GB a day. 1 hour has 4 GB, 2 hours have 8 GB, 1 day has 100 GB, and 7 days have 700 GB. "
       "A dashed mark stands at 500 GB, the default limit of fetch. Only the bar for 7 days goes past it.")
draw = lambda wide: bars(ROWS, 700, ALT, 3, wide, ref=(500, "default limit: 500 GB"))
LIMIT = figure("With 100 GB of logs a day, one week does not fit into the default limit",
               "The amount of logs in four time ranges, in GB, and the point where fetch stops by default.",
               draw(True), draw(False),
               "The limit of 500 GB comes from the documentation of Dynatrace. The 100 GB a day are an example, and the bars are calculated from it.")
