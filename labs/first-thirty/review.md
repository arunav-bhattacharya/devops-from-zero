# Review: on Monday, nobody was able to pay for 122 minutes

About 1,220 payments failed: ten in each minute.

## Three lengths

- Until somebody saw it: 3 minutes (18:02 to 18:05)
- Until the damage stopped: 122 minutes (18:02 to 20:04)
- Until the cause was repaired: 3 days (version 2.6, Thursday)

## What helped, and what made it longer?

- The alarm came after three minutes.
- The first rollback was right. It worked for one minute.
- A second change took it back, and the graph did not show this.

## Causes

- Nobody had the job to write down each change.
- The pipeline lets two people ship at the same time.
- No test pays with a practice bank. Version 2.4 sent the field
  `total`, and the bank knows only `amount`.
- The graph counts five minutes together.

## Tasks

| Task | Name | Until | How do we see that it is done? |
|---|---|---|---|
| In an incident, only the worker can ship | Tom | 14 January | In a game, Tom tries to ship: STOP |
| A test pays with a practice bank | Nina | 14 January | Version 2.4 fails the test |
| The graph also shows each minute alone | Sam | 12 January | The minute 18:18 stands out |

We look at the tasks again on: 21 January
