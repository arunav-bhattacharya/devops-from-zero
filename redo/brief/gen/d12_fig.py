"""The figures of lesson d12.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 6 | The two ways out cost more than all the other parts together | bars | question 1: three numbers to compare. The film shows them only in a terminal |
| 7 | Two repairs run beside each other, and each one needs a minute or two | sequence | question 4: three parties, and the order matters. The film shows only the end |

The other parts have no figure: the film and the diagram show the network, and tables have the rules.
The amounts come from labs/practice-desk-network/idle_cost.py. The times of part 7 come from the documentation of AWS.
"""
from fig2 import bars, figure, sequence

SAY6 = "Bars for 30 days with no request: two NAT gateways 64.80 dollars, one load balancer 16.20 dollars, four public addresses 14.40 dollars."
R6 = [("2 NAT gateways", 64.8, "64.80", "lilac"), ("1 load balancer", 16.2, "16.20", "sky"), ("4 public addresses", 14.4, "14.40", "stone")]
F6 = figure("The two ways out cost more than all the other parts together", "Dollars for 30 days with no request. Example prices for US East.",
            bars(R6, 66, SAY6, 0, True), bars(R6, 66, SAY6, 0, False),
            "The prices are from the price pages of AWS, December 2026. The servers, the disks, the database and the traffic are not in the bars.")

SAY7 = ("Zone a is lost. The load balancer asks the copy in zone a two times and gets no answer, so it sends no more requests to this copy. At the same time, "
        "the standby in zone b becomes the database. Then a request goes to the copy in zone b, and from there to the new database.")
P7 = [(("Load balancer", "Balancer"), "sky"), (("App, zone b", "App b"), "mint"), (("Standby, zone b", "Standby b"), "lilac")]
ROWS = [("note", 0, ("zone a: no answer, two times", "a: no answer"), "peach"),
        ("note", 0, ("zone a gets no more requests", "a is out"), "sky"),
        ("note", 2, ("becomes the database", "database now"), "acc"),
        ("call", 0, 1, ("open the file", "open file")),
        ("call", 1, 2, ("read the medicines", "read")),
        ("reply", 2, 1, ("the medicines", "medicines")),
        ("reply", 1, 0, ("the page", "page"))]
F7 = figure("The load balancer and the database repair themselves separately", "Time goes from the top to the bottom. A solid arrow is a request. A dashed arrow is an answer.",
            sequence(SAY7, P7, ROWS, True), sequence(SAY7, P7, ROWS, False),
            "From the documentation of AWS, not from a run. The first note: two checks, 30 seconds apart. The database: in most cases 60 to 120 seconds.")
