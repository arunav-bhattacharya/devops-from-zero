# The measured values of d79, for the script, the page and the diagram. Source: redo/brief/runs/d79 (film-laptop.log, film-cloud.log, gaps*.log, late*.log). Prices: the public price files of AWS, 28 December 2026.
V = dict(
    KEEP_OK="twenty-three", KEEP_OKN="23", KEEP_BAD="seventy-six", KEEP_BADN="76",
    NEW_ALL="eighty-four", NEW_ALLN="84", NEW_WAIT="three", NEW_WAITN="3.0",
    LIM_WAIT="six", LIM_WAITN="5.9", TWICE="five thousand and twenty-eight", TWICEN="5028",
    SAME_SENT="83", SAME_ROWS="83", NEWN_SENT="83", NEWN_ROWS="84", GAPS="""| The longest wait of one order | Quiet Mac | Very busy Mac |
|---|---|---|
| db1 dies, five runs | 3.0 to 3.6 s | 4.6 to 25.7 s |
| db1 loses its network | 5.6 to 6.0 s | 6.0 to 10.9 s |

In these runs, no order was lost. The busy Mac had many other programs, so each step came later.

In a different run on this busy Mac, the watcher turned db1 off before the test began. db1 was healthy, and only too slow with its answers. So \"no answer\" does not always mean dead.""",
)
