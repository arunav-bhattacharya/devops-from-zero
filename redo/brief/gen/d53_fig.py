"""The figure of lesson d53. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | A longer graph sees less with a fixed window | chart | four shares on one scale (question 1) |

The steps (15 s, 1 min, 10 min, 30 min) are the ones that Grafana 13.3.0 asked with: redo/brief/runs/d53/film.log. The shares are arithmetic: the window of one minute, divided by the step."""
from fig2 import bars, figure

ALT = ("Four bars: how much of the time a fixed window of one minute sees. Graph of 30 minutes: all, 100 percent. 24 hours: 100 percent. "
       "7 days: 10 percent. 30 days: 3 percent.")
ROWS = [("30 minutes", 100, "100%", "sky"), ("24 hours", 100, "100%", "sky"), ("7 days", 10, "10%", "acc"), ("30 days", 3, "3%", "sky")]
GAP = figure("The longer the graph, the less a fixed window sees",
             "The part of the time that the window [1m] looks at, for four times on the screen.",
             bars(ROWS, 100, ALT, 2), bars(ROWS, 100, ALT, 2, False),
             "One minute divided by the step that Grafana took in the lab. With $__rate_interval, each bar is 100%.")
