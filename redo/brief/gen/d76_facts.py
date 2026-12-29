"""The texts of d76 that hold numbers of a run: redo/brief/runs/d76/film.log, extra.log, boxes.log."""
FACTS = {
 "LOG": """This is the result of our run. The film shows the same one:

```text
group           opened   paid   of 100
new                109     99     90.8
old               1891   1860     98.4
```

We played this three times. The new group had 96, 110 and 109 customers, and its rate was 86.5, 90.9 and 90.8. The old group had 97.6, 98.3 and 98.4. So the numbers move, but the gap is there each time.""",
 "BROWSER": """```text
group           opened   paid   of 100
new, Safari 12       7      0      0.0
new, Safari 18     102     99     97.1
old, Safari 12     152    148     97.4
old, Safari 18    1739   1712     98.4
```

Read the first and the third row. The same old browser pays with the old page, and never with the new page. So the reason is not the phone alone and not the page alone, but the two together. Seven customers are few. But zero of seven is far from 98 of 100, so this is hardly chance.""",
 "STEPS": """| Weight of the repaired page | New group | Old group |
|---|---|---|
| 5 percent | 96.2 of 100 (106 customers) | 98.4 |
| 25 percent | 97.3 of 100 (473 customers) | 98.5 |
| 100 percent | 98.0 of 100 (2,000 customers) | Nobody |

At 5 percent, the new group was 2.2 points lower. Is this a second fault? The limit is 5 points, so Tom goes on. At 25 percent, the gap is only 1.2 points. In our two other runs, the new group was even a little better at 5 percent. So this is probably chance.""",
 "FLAG": """With the flag at 5 percent, 95 of 2,000 customers had the button. After the zero, no customer had it, and the container was never started again. The program reads the file for each request.""",
 "ZERO": """nginx does not take it: `invalid percent value "0%"`. The test finds this before the reload, and the old settings go on. The star alone is correct.""",
 "RELOAD": """We gave ten reloads while a script asked the shop again and again. All 19,230 requests got a good answer. Then we did a restart in place of a reload, and more than 2,000 requests got no answer in a few seconds.

The new settings do not work at once. In one of our three runs, one customer still got the new page directly after the reload. So wait two seconds before you count again.""",
 "STICKY": """We tested it with 2,000 fixed numbers: 94 were `new` at 5 percent, and all 94 were still `new` at 25 percent.""",
 "WHEEL": """We sent two requests for each of 2,000 customers, with a weight of 5 percent. For 205 customers, the two answers came from two different versions. So one customer of ten met both.""",
 "T1": """The script says `0 got an error`, and the count of bad answers is `0`. But the success rate is about 90 of 100, and not 98. Our run had 91.7. Each reload prints only the note `signal process started`. In the box, the end `< /dev/null` gives `exec` an empty input. Without it, `exec` can take the next lines of the box as its input.""",
 "T2": """The first line shows `Set-Cookie: visitor=` and 32 random characters. Customer 4703 gets the same button five times. It is the old page, `Pay`. For nginx, the last two digits alone do not count, because it mixes all characters. The last line prints `9`: 9 of 200 numbers are new, near 5 percent.""",
 "T3": """Your new group has about 80 to 130 customers, and its rate is some points lower than the rate of the old group. In our four runs, it was between 86 and 91. The groups of 20 show one `90`, and the groups of 100 show no number below 96. The last line is `88.6 of 100 releases`. So in about one of ten tries, your gap is smaller than 5 points: chance can hide a fault too.""",
 "T4": """The test says `test is successful`. In the table with the browsers, the row `new, Safari 12` has `0.0`, and each other row has more than 90. With the repaired page, about 500 customers are new, and the two rates are near each other.""",
 "T5": """First, one customer gets both buttons: `Pay now` about 10 times, and `Pay` about 30 times. Then the same customer gets `Pay` 40 times.""",
 "T6": """The first table has about 100 customers in the group `on`. After the zero, the table has only the group `off`. The time since the start goes on, so nobody started the shop again.""",
}
