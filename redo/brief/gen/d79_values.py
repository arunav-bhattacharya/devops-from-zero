# The measured values of d79, for the script, the page and the diagram. Source: redo/brief/runs/d79 (film-laptop.log, film-cloud.log, gaps*.log, late*.log). Prices: the public price files of AWS, 28 December 2026.
V = dict(
    KEEP_OK="twenty-three", KEEP_OKN="23", KEEP_BAD="seventy-six", KEEP_BADN="76",
    NEW_ALL="eighty-four", NEW_ALLN="84", NEW_WAIT="three", NEW_WAITN="3.0",
    LIM_WAIT="six", LIM_WAITN="5.9", TWICE="five thousand and twenty-eight", TWICEN="5028",
    SAME_SENT="83", SAME_ROWS="83", NEWN_SENT="83", NEWN_ROWS="84", GAPS="""| The longest wait of one order | First Mac | Second Mac |
|---|---|---|
| db1 dies, five runs | 3.0 to 3.1 s | 2.6 to 4.1 s |
| db1 loses its network, three runs | 5.7 to 6.0 s | 6.0 s |

In these runs, no order was lost. The second Mac had more other work, so its times are less equal.""",
)
