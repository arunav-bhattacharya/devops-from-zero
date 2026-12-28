"""The figure of lesson d52. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 4 | Most of the time before a message is the word for | chart | four times on one scale |

The times are the settings of labs/bookshop-watch. One measured way is in redo/brief/runs/d52/film.log."""
from fig2 import bars, figure

ALT = ("Four bars with the longest time of each wait. The visit of Prometheus: 15 seconds. The next check of the rule: 15 seconds. "
       "The time of the word for: 120 seconds. The wait for more alarms in Alertmanager, group_wait: 30 seconds.")
ROWS = [("scrape_interval", 15, "15 s", "sky"), ("evaluation_interval", 15, "15 s", "sky"), ("for", 120, "120 s", "acc"), ("group_wait", 30, "30 s", "mint")]
WAIT = figure("Most of the time before a message comes from the word for",
              "The longest time of each wait, from the full disk to the message at the pager.",
              bars(ROWS, 120, ALT, 2), bars(ROWS, 120, ALT, 2, False),
              "The settings of the lab. Together they are 180 seconds. One check that does not run adds 15 seconds.")
