"""The figure of lesson d51. Only one part has a figure, because the film shows the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 4 | Read a query from the inside: each layer changes the rows | flow | one set of rows goes through four stages, with the real numbers of one run |

The numbers come from redo/brief/runs/d51/film.log (three copies, 5 payments each second)."""
from fig2 import figure, flow

ALT = ("A query as four stages, from the inside to the outside. The window of five minutes gives three rows with many values each. The function rate gives three rows with one speed each, about 1.7. "
       "The function sum gives one row, about 5 orders for each second. The multiplication by 60 gives one row, about 300 orders for each minute.")
STAGES = [("[5m]", ("3 rows, 20 values", "3 rows with 20 values each"), "lilac"), ("rate()", ("3 rows: about 1.7", "3 rows: about 1.7 each second"), "acc"),
          ("sum()", ("1 row: about 5", "1 row: about 5 each second"), "sky"), ("* 60", ("1 row: about 300", "1 row: about 300 each minute"), "mint")]

LAYERS = figure("Read a query from the inside: each layer changes the rows",
                "The query is sum(rate(shop_orders_total[5m])) * 60, with three copies of the shop.",
                flow(ALT, STAGES, True), flow(ALT, STAGES, False),
                "Measured on the test Mac, with a script that sends 5 payments each second.")
