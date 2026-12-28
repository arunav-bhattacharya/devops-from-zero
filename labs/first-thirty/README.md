# The first thirty minutes of an incident

One evening of a bookshop, two times: on Monday with no roles, on Wednesday as a game with four roles. The shop, the people and the chat are invented. The payments come from a real run of the practice shop.

You need an editor and Python 3 (no package). Only the folder `cluster` needs Docker, kind and kubectl.

| File | What it is |
|---|---|
| `chat.txt` | The chat of Monday, 43 messages |
| `payments-1.csv` | The payments of Monday, 17:55 to 18:30 |
| `payments-2.csv` | The payments of the game, 17:55 to 18:25 |
| `minutes.py` | Counts the failed payments of each minute, and of five minutes together |
| `incident.md` | An empty page for your next incident |
| `monday-answer.md` | The page of Monday, filled from the chat and the payments. Look at it after your own try |
| `game.md` | The page of the game, at 18:13 |
| `faults.txt`, `blame.txt` | Two small exercises, with their `-answers` |
| `review-empty.md`, `review.md` | An empty review, and the review of Monday |
| `may-ship.sh` | The first step of a pipeline: while an incident is open, only the worker can ship |
| `drill.md` | A game for three or four people |
| `cluster/` | The shop in three versions, a practice bank and practice customers |

Count the minutes around the first repair:

    python3 minutes.py payments-1.csv 18:15 18:21

How the payments were made: the programs in `cluster` ran for 35 minutes as normal processes on one computer, not in a cluster, with three copies of the shop. Ten customers pay in each minute. The clock of the run was moved, so that its start is 17:55. Version 2.4 came at 18:02:00, the rollback at 18:18:00, and version 2.5 at 18:19:00. In the game, the rollback came at 18:12:00.
