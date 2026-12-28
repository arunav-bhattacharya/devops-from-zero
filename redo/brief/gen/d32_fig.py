"""The figure of lesson d32. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 6 | With count, the place of the name decides how many servers go | chart | question 1: the reader compares four numbers |

The numbers: redo/brief/runs/d32/film.log and more.log (count), extra.log (for_each).
"""
from fig2 import bars, figure

ALT = ("Bars: how many servers the plan destroys when one of three cities goes out. With count: Berlin, the first one, 3. Oslo, in the middle, 2. "
       "Rome, the last one, 1. With for_each, any city: 1.")
ROWS = [("count: Berlin, the first", 3, "3", "peach"), ("count: Oslo, in the middle", 2, "2", "peach"), ("count: Rome, the last", 1, "1", "peach"), ("for_each: any city", 1, "1", "mint")]

GAP = figure("With count, the place of the name decides how many servers go",
             "Servers that the plan destroys when one of the three cities goes out.",
             bars(ROWS, 3, ALT, 0), bars(ROWS, 3, ALT, 0, False),
             "From our plans with three containers. For `for_each`, we took out each city one time.")
