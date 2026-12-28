"""The figure of lesson d54. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 7 | A label and an hour make the question small | chart | four numbers on one scale (question 1) |

The numbers are arithmetic from the lab: ten lines each second, one of them from homework. The first and the last one are measured too (redo/brief/runs/d54/film.log)."""
from fig2 import bars, figure

ALT = ("Four bars: how many lines Loki reads. One day, all services: 864,000. One day, homework: 86,400. One hour, all services: 36,000. One hour, homework: 3,600.")
ROWS = [("Day, all services", 864000, "864,000", "sky"), ("Day, homework", 86400, "86,400", "sky"), ("Hour, all services", 36000, "36,000", "sky"), ("Hour, homework", 3600, "3,600", "acc")]
READ = figure("A label and an hour make the question small",
              "The lines that Loki must read for the same word, with four questions.",
              bars(ROWS, 864000, ALT, 3), bars(ROWS, 864000, ALT, 3, False),
              "The campus of the lab writes ten lines each second, and one of them comes from homework.")
