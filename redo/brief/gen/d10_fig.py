"""The figure of lesson d10. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 2 | The first question needs three servers, and the next one needs none | sequence | four parties talk in turns, and the order is the point |
"""
from fig2 import sequence, figure

ALT = ("Four parties: your device, the resolver, the servers for the root and for org, and the name server of wikipedia.org. Your device asks for www.wikipedia.org. "
       "The resolver asks the root, then the servers of org, then the name server. It keeps the answer and gives it to your device. The next question gets the answer from the cache.")
PARTIES = [(("Your device", "Device"), "sky"), ("Resolver", "stone"), (("Root and .org", "Root/org"), "lilac"), (("Name server", "Names"), "lilac")]
ROWS = [
    ("call", 0, 1, ("www.wikipedia.org?", "address?")),
    ("call", 1, 2, ("root: who has .org?", "who has .org?")),
    ("reply", 2, 1, ("these servers", "these")),
    ("call", 1, 2, (".org: who has wikipedia.org?", "who has it?")),
    ("reply", 2, 1, ("ns0.wikimedia.org", "ns0")),
    ("call", 1, 3, ("www.wikipedia.org?", "address?")),
    ("reply", 3, 1, ("the record", "the record")),
    ("note", 1, ("it keeps the answer", "it keeps it"), "acc"),
    ("reply", 1, 0, ("the answer", "the answer")),
    ("call", 0, 1, ("www.wikipedia.org?", "address?")),
    ("reply", 1, 0, ("from the cache", "from cache")),
]
WAY = figure("The first question needs three servers, and the next one needs none",
             "The way of a question for www.wikipedia.org, first with an empty cache and then with a full one.",
             sequence(ALT, PARTIES, ROWS), sequence(ALT, PARTIES, ROWS, wide=False),
             "The servers come from a run of `dig +trace` on the test Mac. A resolver also keeps the servers of .org, so it seldom begins at the root.")
