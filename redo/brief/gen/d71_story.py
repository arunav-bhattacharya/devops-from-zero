"""The script of the film of d71, "Unusual or normal?". Run: python3 redo/brief/gen/d71_story.py
It writes videos/story/d71/story.json and commands.txt. Each number comes from redo/brief/runs/d71."""
import json, pathlib
F = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d71"
S = []


def step(title, picture, lines, more=None, **k):
    d = {"title": title, **k, "picture": picture, "lines": lines}
    if more: d["more"] = {str(a): b for a, b in more.items()}
    S.append(d)


step("Fourteen orders, and no alarm",
    "Adam behind the counter of his shop (cu6-shop), with a phone. The large phone shows the clock 12:00, the app “Nailbox” and “Orders since 07:00: 14”. At “sold out” the phone shows a page of the shop: “Hammer: sold out”, “Drill: sold out”, “Saw: sold out”. Signs: Expected “100 orders” (green), Wrong “14, no alarm” (red). Behind the scene, at “alarm”: a water gauge in a harbour, straight from the front, with exact marks. One fixed line is painted at the bottom, with the word “alarm”. At “quiet night” a pale blue curve comes, the usual water: high at noon, low at night. At “a fault” the water of today stands far below the curve, but over the painted line, and the empty space between them is red. At the title (“The cure”) the painted line is gone. A green band goes up and down with the usual water, the water of today is under the band, and a green bell hangs there.",
    ["On a normal Monday, Adam gets about one hundred online orders before noon. Today he has fourteen.",
     "His shelves are full. But since seven, his online shop says of most tools: sold out.",
     "The shop has an alarm. It rings only when no order comes for one hour.",
     "A few tools still sold, two or three in each hour, so the alarm said nothing.",
     "In the quiet night, three orders are good. On a Monday morning, three orders are a fault.",
     "The cure: compare each hour with the same hour of the last weeks.",
     "In this video, you calculate what is normal for each hour, first by hand, and then with Python.",
     "And you see where this method fails."],
    {3: 0.4, 5: 0.6},
    open={"problem": "The online shop says sold out, but a few orders still come, so an alarm with one limit for all hours stays silent.",
          "topic": "Normal is different for each hour, so compare an hour with the same hour of the last weeks",
          "promise": "You calculate what is normal for each hour, first by hand and then with Python, and you see where this method fails."})

step("Half of the list, and no error",
    "At the left the server of Nailbox as a rack with a green light. At “stock list” a paper goes to it: “hammer 40, drill 12, saw 25, ...”, with the clock 07:00. At “half” the lower half of the paper is torn away (red). At “sold out” a phone page of the shop beside it: “Drill: sold out”, and a customer who closes the page. At “no error” the log of the server with green lines, all “200”. At “number of orders” a small counter: “since 07:00: 14”. At the last sentence the paper is complete, green, and the orders come again.",
    ["Nina is the developer of Nailbox, the online shop of Adam. At noon, he calls her.",
     "The shop runs on a server, a computer that answers its customers at each hour.",
     "Each morning at seven, it loads the stock list: how many pieces of each tool are there?",
     "Today it got only half of the list, because the copy in the night stopped too early.",
     "If a tool is not in the list, the shop says: sold out. For the server, this page is normal.",
     "So the server looked healthy. Only the number of orders showed the fault.",
     "Nina loads the full list, and the orders come back."],
    {3: 0.4, 5: 0.4})

step("The old alarm waits for zero",
    "At the left a bell with the rule on a card: “ring below 1 order in an hour”. At the right five bars on a line of time, one after the other at their words: 07: 3, 08: 3, 09: 2, 10: 3, 11: 3. A red dashed line lies under all of them at the height 1. At “never broken” the bell stays grey. At “fixed limit” the line gets its name in blue, and it runs through a full day from 00 to 23, always at the same height.",
    ["Why did the alarm not help? An alarm is a rule about one number.",
     "This rule says: ring when an hour has fewer than one order.",
     "From seven to noon, the hours had three, three, two, three and three orders.",
     "Each of these numbers is more than zero. So the alarm did not ring.",
     "Such a rule has a fixed limit: one number that is the same for all hours."],
    {2: 0.6, 4: 0.6})

step("One limit does not fit day and night",
    "The line of step 3 goes up from 1 to 5. The five bars of the morning are now under it, and the bell rings (green). At “night” a moon, and the bars of a normal night: 1, 0, 1, 2, 1. At “rings in each night” the bell rings there too, red, and the phone beside the bed of Nina lights up. At “two meanings” two cards side by side: “Monday 10:00, 3 orders: fault” (red) and “Monday 03:00, 3 orders: good” (green). The number 3 is large and equal on both.",
    ["So take a higher limit: ring below five orders. Now each hour of this morning rings.",
     "But look at the night. At three, one order or no order is normal, because people sleep.",
     "With this limit, the phone of Nina rings each night, and nothing is broken.",
     "Three orders at ten in the morning are a fault. Three orders in the middle of the night are good.",
     "The same number has two meanings. So one limit cannot be right for all hours.",
     "Nina must know what is usual for each hour."],
    {2: 0.5, 4: 0.6})

step("The baker knows Saturday",
    "Soft 3D: a small bakery with its counter, a basket of rolls and a clock at 10:00. A calendar on the wall. At “Saturday” the calendar shows Saturday, and a counter says “80 rolls”; at “Tuesday” it shows Tuesday and “40 rolls”. At “today” the counter says 40, and the calendar has a question mark. At “usual” the calendar shows Tuesday with a green tick; at “wrong” it shows Saturday with a red cross. At the last sentence a row of Saturdays stands behind the counter, with no other day between them.",
    ["Think of a baker. On a normal Saturday, eighty rolls are gone by ten in the morning.",
     "On a normal Tuesday, only forty are gone by ten.",
     "Today, forty rolls are gone by ten. Is this good or bad?",
     "On a Tuesday, it is as usual. On a Saturday, something is wrong.",
     "So the baker compares a Saturday only with other Saturdays, at the same time of the day."],
    {2: 0.6})

step("A few rolls mean nothing",
    "The same bakery, Saturday. The counter says 77: the baker stays calm. At “forty” the counter says 40, and the baker looks out of the door. At “empty” the street has no people, and at “holiday” the page of the calendar is red: “public holiday”. At “script” a sheet with a column of numbers stands beside the bakery, with no calendar. At the last sentence two empty cards: “the usual number” and “how far is still normal?”.",
    ["On one Saturday, seventy-seven rolls are gone. This means nothing, because no two days are equal.",
     "But forty is far away from eighty. So the baker goes to the door and looks outside.",
     "The street is empty, because today is a public holiday. The calendar said it.",
     "Here the picture ends. A script has no window and no calendar. It knows only old numbers.",
     "From these numbers, Nina needs two things.",
     "What is usual? And how far away from it is still normal?"],
    {1: 0.4, 3: 0.4})

step("Five Mondays at ten",
    "Flat again. Five bars in a row, each at its word: 24, 26, 20, 27, 3. Under them the word “Monday, 10:00 to 11:00”. At “about twenty-four” a dashed line with a question mark. At “holiday” the bar with the 3 gets a small red calendar page. At “average” a sum on paper: 24 + 26 + 20 + 27 + 3 = 100, then 100 / 5 = 20. At “twenty is the worst” a line at 20 goes over the bars: it only touches the lowest of the four normal ones. An arrow from the 3 pulls the line down.",
    ["Nina begins small, with one hour of the week: Monday, from ten to eleven.",
     "She takes five old Mondays: twenty-four, twenty-six, twenty, twenty-seven, and three orders.",
     "What is usual here? Look at them. Most people say: about twenty-four.",
     "The three does not fit. It was a public holiday, and most customers of Adam did not work.",
     "The first idea is the average: add the five, and divide by five. One hundred by five is twenty.",
     "But twenty is the worst of the four normal Mondays. One holiday pulled the average down."],
    {2: 1.2, 4: 0.6})

step("What is the median?",
    "The five numbers as cards. At “in order” they move into a row: 3, 20, 24, 26, 27. At “middle” the card 24 comes forward; two cards are left of it, two are right. At “change” the 3 becomes 0: a small field “average” goes from 20 to 19.4, and the field “middle” stays at 24. At “left and right” small arrows show only the places, not the distances. At “median” the name comes in blue under the 24.",
    ["Now put the five numbers in order: three, twenty, twenty-four, twenty-six, twenty-seven.",
     "Take the one in the middle. Two numbers are smaller, and two are larger.",
     "It is twenty-four, as you said.",
     "Now change the three to a zero. The average falls again, but the middle is still twenty-four.",
     "Because it only counts how many stand left and right. It does not ask how far away they are.",
     "This middle value has a name: the median."],
    {2: 0.6, 4: 0.4})

step("Twelve weeks in one file",
    "At the left the database of the shop as a cylinder with many orders. At “counts” the orders fall into boxes, one for each hour, and a file comes out: orders.csv. Then the black terminal, folder normal-or-not, no branch: wc -l orders.csv with “    2016 orders.csv”, and tail -n 3 orders.csv with its three lines (notes). At “date”, “day”, “hour” and “number” the four pieces of the first line get a mark, one after the other. At “not from a real shop” a sign at the file: “made by a script”. This sign stays in the title of each later terminal as “example orders”.",
    ["Nina wants more than five Mondays. All orders of the shop stand in its database.",
     "She counts them for each hour, and the file orders.csv gets the result.",
     "The tool wc counts its lines: two thousand and sixteen. These are all hours of twelve weeks.",
     "The tool tail prints the last three. Each line is one hour, with its orders after the comma.",
     "The last one says: on Sunday, from eleven in the evening to midnight, two orders came.",
     "The numbers are not from a real shop. A script made them, so we know which hours were bad."],
    {3: 0.6})

step("The same hour on eight Mondays",
    "The terminal, empty: grep \"Mon 10:00\" orders.csv | tail -n 9, and its nine lines (notes). At “eight” a frame closes around the first eight lines; at “last line” the ninth gets a red mark. At the right the eight numbers as cards; at “in order” they stand in a row: 3, 20, 21, 24, 24, 26, 27, 28. At “two in the middle” the fourth and the fifth card come forward. At “usual” one large card: “Monday 10:00, usual: 24”. At “why eight” the column of the holiday gets a mark: it is one of eight, and the middle stays. At “older” a card: “much older: a different shop”.",
    ["The tool grep prints each line with the text Mon ten o'clock, and tail keeps the last nine.",
     "In the first eight weeks, the shop worked. The last line is the Monday of the fault: three orders.",
     "Put the eight in order: three, twenty, twenty-one, twenty-four, twenty-four, and so on.",
     "Eight is an even number, so two cards stand in the middle. Take the value halfway between them.",
     "Here, both are twenty-four. So on a Monday at ten, twenty-four orders are usual.",
     "Why eight? With so many, one or two strange Mondays move the middle only a little.",
     "But much older Mondays help less, because the shop was different then."],
    {2: 0.6, 3: 0.6})

step("How far away is still normal?",
    "A line of numbers from 0 to 30, with a tall mark at 24. The eight Mondays are dots on it. At “twenty-one” and “fifteen” two question marks. At “two away” a small arrow goes from 24 to 26, with “2”; at “four away” one goes from 24 to 20, with “4”. Then all eight arrows, and their numbers fall into a row and stand in order: 0, 0, 2, 3, 3, 4, 4, 21. At “holiday” the 21 gets the red calendar page.",
    ["Twenty-four is usual. But are twenty-one orders still normal? And fifteen?",
     "Ask the old Mondays: how far away from twenty-four was each one?",
     "Twenty-six is two away. Twenty is four away. Above or below, only the distance counts.",
     "Do this for all eight, and put the distances in order.",
     "Zero, zero, two, three, three, four, four, twenty-one.",
     "The twenty-one is the holiday again."],
    {2: 0.6, 4: 0.6})

step("What is the spread?",
    "The row of distances: 0, 0, 2, 3, 3, 4, 4, 21. At “average” a small field “average: 4.6” with a red arrow from the 21. At “middle” the two cards 3 and 3 come forward. At “spread” the name comes in blue: “spread = 3 orders”. At “almost the same” eight dots stand close together, with a short arrow; at “jump” eight dots stand far apart, with a long arrow.",
    ["Nina wants one number for all these distances.",
     "The average listens to the holiday again. So she takes the middle one more time.",
     "The two in the middle are three and three. So the middle distance is three orders.",
     "In this lesson, its name is the spread. It says how much this hour usually moves.",
     "A small spread means that all Mondays are almost the same.",
     "A large spread means that they jump."],
    {3: 0.6})

step("One spread is not enough",
    "The line of numbers with the mark at 24. At “one spread” a narrow field from 21 to 27. The dots 20 and 28 stand outside, and at “healthy” both get a green tick and a grey bell that rings. At “three times” the field grows on both sides, in three equal pieces of 3, to 15 and 33. At “nine” the sum “3 x 3 = 9”. At “first choice” a small sign at the 3: “count later”.",
    ["Is an hour unusual when it is more than one spread away? Look at our eight Mondays.",
     "Twenty is four away, and twenty-eight too. But on these two days, the shop was healthy.",
     "A rule with one spread rings again and again on good days, so it needs more room.",
     "Nina takes three times the spread. Three times three is nine.",
     "Why three, and not two or four? It is a first choice. Later, she counts how good it is."],
    {1: 0.4, 3: 0.6})

step("What is a band?",
    "The same line. At “fifteen” and “thirty-three” the two edges get their numbers with the sums 24 - 9 and 24 + 9. At “band” the field between them becomes a green band with its name in blue. At “three orders” a red dot falls at 3, far left of the band. At “too many” a price tag “Drill: 0.01” with a dot far at the right of 33. At “lower edge” the edge at 15 gets large, and the upper edge gets pale.",
    ["Twenty-four minus nine is fifteen. Twenty-four plus nine is thirty-three.",
     "Between these two numbers, a Monday at ten is normal. This field is called the band.",
     "On the Monday of the fault, three orders came. This is far below the band.",
     "Too many orders can be a fault too, for example when a drill costs one cent.",
     "But this time, Nina looks for lost orders. So she uses only the lower edge: fifteen."],
    {1: 0.6, 2: 0.4})

step("What is an anomaly?",
    "The band of step 14 and the red dot at 3. At “anomaly” the dot gets its name in blue. At “broken” a card “anomaly = broken?” gets a red cross, and a card “anomaly = look here” gets a green tick. At “holiday” the dot of the holiday lies beside the dot of the fault, both at 3: one with a calendar page, one with half a stock list. At “AIOps” the card of the lesson before: “a program looks for a pattern, a person decides”. At the last sentence the eight cards of step 10, small.",
    ["A value outside the band is an anomaly. It does not fit the usual values of its hour.",
     "This word does not say that something is broken. It says: this is unusual, so look here.",
     "On the holiday, three orders came too, and the shop was healthy.",
     "To find anomalies is one task of AIOps: programs that help people to run a live system.",
     "It sounds difficult. But you did it now, with eight numbers on paper."],
    {0: 0.6, 2: 0.4})

step("A spread of zero is a trap",
    "Eight equal cards: 5, 5, 5, 5, 5, 5, 5, 5. At “zero” the row of distances: eight times 0. At “only the five” the band is a thin line at 5. At “one order less” a dot at 4 lies outside, and a bell rings, red. At “chance” a customer who shuts his laptop: “I buy it tomorrow”. At “smallest spread” the thin line grows to a band, with the rule: “spread below 2: take 2”. At “why two” a card: “most hours of the day: spread 2 or more” (69 of 100 hours from 08:00 to 22:00, widths.log). At “price” a small sign at the lower edge: “5 - 6 = -1”.",
    ["One trap is left. Think of an hour with five orders in each of the eight weeks.",
     "All distances are zero. So the spread is zero, and three times zero is zero.",
     "Now only the five is normal. With one order less, the alarm rings.",
     "But one order less is chance. One customer had no time today, and buys tomorrow.",
     "So Nina sets a smallest spread: two orders. When the spread is smaller, she takes two.",
     "Why two? In most hours of the day, the orders usually move by two or more.",
     "This has a price in the night, and you see it later."],
    {1: 0.6, 4: 0.4})

step("One band for each hour of the week",
    "A sheet with seven columns (Mon to Sun) and 24 rows. The field “Mon 10” is filled: “24, limit 15”. At “seven days” the columns get a mark, at “one hundred and sixty-eight” the number comes large, and all fields fill with small numbers. Then the terminal, empty. typed: python3 normal.py --show \"2026-09-28 Mon 10:00\", and its four lines (notes). At “usual” the third line gets a mark, and beside it stands the paper of steps 10 to 14 with the same three numbers and three ticks.",
    ["Monday at ten has its band now. But Tuesday at ten is different, and Monday at eleven too.",
     "Seven days with twenty-four hours: this makes one hundred and sixty-eight hours.",
     "Each one needs its own eight numbers, its own middle and its own spread.",
     "This is work for a small Python script, normal.py. It does the same steps as you.",
     "With the option show, it prints the calculation for one hour: the Monday of the fault, at ten.",
     "Usual twenty-four, spread three, limit fifteen. These are the numbers that you know."],
    {1: 0.6, 5: 0.6})

step("False alarm, missed fault",
    "Two rows. Upper row, at “three in the night”: a moon, “0 orders”, the old bell rings, and beside it a healthy shop with a green light. At “false alarm” the name comes. Lower row, at “Monday at ten”: a sun, “3 orders”, the shop with the page “sold out” in red, and the bell is grey and silent. At “missed fault” the name comes. At “costs sleep” a phone in the night at the upper row, and at “nobody looks” the phone lies upside down. At “costs orders” an empty basket at the lower row.",
    ["Is this rule better than the old one? Nina must count the mistakes, and there are two kinds.",
     "At three in the morning, no order comes, because people sleep. The old alarm rings.",
     "Nothing is broken, so this is a false alarm.",
     "On the Monday at ten, the shop is broken, and three orders come. The old alarm is silent.",
     "This is a missed fault.",
     "False alarms cost sleep, and after some nights nobody looks at the phone.",
     "A missed fault costs orders."],
    {2: 0.5, 4: 0.5})

step("The eight bad hours",
    "Four weeks as a sheet with 28 columns (days) and 24 rows (hours), all fields pale green. At “the Monday” five fields get red, from 07 to 11, with the name “stock list”. At “Wednesday” three fields get red, from 02 to 04, with the name “payment”; beside them one line of a log: “02:00 payment service: no answer”. At “second file” the eight fields move out into a file, orders-faults.csv, and a line stands between it and normal.py. At the last sentence an arrow goes from one field back over the eight weeks before it.",
    ["To count mistakes, Nina needs the truth. She looks at the last four weeks.",
     "She writes down each hour in which the shop was broken.",
     "Five are on the Monday, from seven to noon.",
     "Three more are in a Wednesday night. From two to five, the payment service gave no answer.",
     "These eight bad hours stand in a second file. The rule must not see it.",
     "A rule that knows the answers proves nothing.",
     "For each hour, the rule sees only the eight weeks before it. So four of twelve are left to test."],
    {3: 0.4, 6: 0.4})

step("Nina counts the fixed limits",
    "The terminal, empty: python3 normal.py --limit 1, and only its last line (the six alarms and the line “hours checked” are left out, with “...”): “alarms: 56, false: 53, found: 3 of 8 bad hours”. At the right the sheet of step 19: small bells in the rows of the night, and the five red fields of the Monday stay without a bell. Then the old lines go away, and typed: python3 normal.py --limit 5, with “alarms: 236, false: 228, found: 8 of 8 bad hours”. On the sheet, the full night is now full of bells. At the last sentence the phone lies upside down.",
    ["First the old rule. The option limit gives one fixed number: ring below one order.",
     "In four weeks, it rings fifty-six times. Fifty-three alarms are false, almost all in the night.",
     "It finds three bad hours, the ones of the Wednesday. It misses the full Monday.",
     "Now a higher limit: ring below five orders. It finds all eight bad hours.",
     "But two hundred and twenty-eight alarms are false. This is about eight for each day.",
     "Nobody looks at a phone that rings so often."],
    {2: 0.6, 4: 0.6})

step("Nina counts the band",
    "The terminal, empty: python3 normal.py, and its eight lines (notes). At “last six” a frame around the six alarms. At “own limit” the numbers 7, 13, 14, 15, 10 get a blue mark, one after the other. At “all five” the five lines of the Monday get a green tick. At “twenty-five” the word “false: 25” gets a mark. At the right three bars: “below 1: 53 false”, “below 5: 228 false”, “band: 25 false”. At the last sentence the line of the Friday gets a question mark.",
    ["Now the band, with no fixed number. The script prints its last six alarms, and then the count.",
     "Look at the limits: seven, thirteen, fourteen, fifteen, ten. Each hour has its own.",
     "The five bad hours of the Monday are all found.",
     "And twenty-five alarms are false. This is better than two hundred, but still almost one each day.",
     "Why do they come? Nina looks at the last one, on a Friday at one."],
    {1: 0.6, 3: 0.4})

step("One low hour can be chance",
    "The terminal, empty: python3 normal.py --show \"2026-10-02 Fri 13:00\", and its four lines (notes). At the right the line of numbers: the band begins at 10, and the dot of the Friday lies at 9, only one step outside. At “hundreds of hours” many small dots come, most of them in the band, and a few fall out at the lower side, at random places. The shop has a green light all the time. At “counts” a table with three rows: 2 spreads, 48 false, limit 18; 3 spreads, 25 false, limit 15; 4 spreads, 12 false, limit 12 (widths.log). At “half” a last column: 12 orders in place of 24, does it ring? Yes, yes, no (red). At “keeps three” the middle row gets green.",
    ["Usually, sixteen orders come in this hour. The spread is two, so the limit is ten.",
     "On this Friday, nine orders came. This is one below the limit, and the shop was healthy.",
     "Nothing happened. Some customers ate their lunch, and they bought later.",
     "The script looks at hundreds of hours. So a few of them are very low, only by chance.",
     "A wider band has fewer such alarms, but then it also misses more faults.",
     "Now Nina counts. With two spreads, forty-eight alarms are false. With four, only twelve.",
     "With four, the limit of Monday at ten is twelve. Half of the orders can go, and no alarm rings.",
     "Nina keeps three. Each width is a choice between false alarms and missed faults."],
    {1: 0.4, 3: 0.6, 5: 0.4, 6: 0.6})

step("Wait for the second low hour",
    "A line of time. Upper row “chance”: one low hour, then a normal one. Lower row “fault”: low, low, low, low, low. At “in a row” a frame closes around two low hours, and the bell hangs at the second one. Then the terminal: typed: python3 normal.py --twice, with only its last line (“...” above): “alarms: 16, false: 12, found: 4 of 8 bad hours”. At “price” the Monday from 07:00 to 10:00: the hour 07 is full at 08:00, the hour 08 is full at 09:00, and the bell rings at 09:00. At “no alarm of its own” the field 07 has no bell. At “third” a card: “a third hour: rings at 10”.",
    ["Chance does not often come two times in a row. But a broken shop stays broken.",
     "So the script waits for two low hours, one after the other. This is the option twice.",
     "Now it rings sixteen times, not thirty. The Friday is gone.",
     "The price is time. An hour must be over before the script can count its orders.",
     "The fault begins at seven. The first bad hour is over at eight, and the second one at nine.",
     "So the phone rings at nine. The first hour has no alarm of its own, so it finds only four.",
     "Why not wait for a third hour? Then the phone rings at ten, and Adam loses more orders."],
    {2: 0.4, 4: 0.8})

step("The holiday looks like a fault",
    "The sheet of step 19 with the 16 bells of now: four on the Monday, twelve in one column, a Thursday. At “public holiday” this column gets a red calendar page. At “healthy” the shop has a green light. At “calendar” the editor with holidays.txt: two lines, “2026-08-31” and “2026-09-17”. At “leaves these days out” the column gets grey. Then the terminal: typed: python3 normal.py --twice --holidays holidays.txt, with its last line: “alarms: 4, false: 0, found: 4 of 8 bad hours”. At “no alarm is false” the text “false: 0” gets green. At “two hundred other files” a field of 200 small grey squares comes below it, one for each file. At “one or two” some squares get orange, at “missed” one square gets red. A small note: “200 files with other chance numbers”. Of the 200 files, 126 gave no false alarm, 59 gave one and 15 gave two (seeds.log).",
    ["Twelve alarms are still false, and all twelve came on one Thursday.",
     "It was a public holiday. Few orders came all day, and the shop was healthy.",
     "The baker knew it from the calendar. So Nina gives the script a calendar too.",
     "The file holidays.txt has one date in each line.",
     "The script leaves these days out. It does not check them, and it does not learn from them.",
     "Now it rings four times, all on the Monday of the fault. No alarm is false.",
     "But this zero is also luck. We made two hundred other files, with other chance numbers.",
     "Some gave one or two false alarms. And in one file, the script missed the full Monday."],
    {1: 0.4, 5: 0.6})

step("The script is blind in the night",
    "The sheet again: the four bells of the Monday, and the three red fields of the Wednesday night with no bell. The terminal, empty: python3 normal.py --show \"2026-09-23 Wed 03:00\", and its four lines (notes). At “below zero” the line of numbers: the lower edge stands at -5.5, left of 0, and the part left of 0 is grey: “no such number of orders”. At “from ten in the evening” the rows 22 to 06 of the sheet get grey. At “different check” a small robot with a basket goes to the shop, with a clock “every 5 minutes” and a hammer.",
    ["Is the script perfect now? No. It never rang for the three bad hours of the Wednesday night.",
     "At three in the morning, one order comes, or none. So the usual number is one half.",
     "The smallest spread is two. So the limit is one half minus six, and this is below zero.",
     "But no hour has fewer than zero orders. So this alarm can never ring.",
     "This is true for almost all hours from ten in the evening to seven in the morning.",
     "The night needs a different check: a program that tries to buy a hammer every five minutes."],
    {3: 0.6, 4: 0.4})

step("A new shop has no old Mondays",
    "Two cards: “24” and “3”, with a question mark between them. At “nobody can say” the band cannot close: two loose edges. Then the terminal, empty: head -n 504 orders.csv > new.csv, and python3 normal.py new.csv with its two lines: “hours checked: 0, hours that can never ring: 0” and “alarms: 0”. At “zero alarms” the last line gets a yellow mark: “silent, not healthy”. At the last sentence a card with a fixed limit for the day, 08:00 to 20:00, and an eye beside it.",
    ["Now think of a new shop. It has only two old Mondays: one with twenty-four orders, one with three.",
     "Which of them is normal? With two numbers, nobody can say it.",
     "Nina tries it. The tool head takes only the first three weeks and puts them into a new file.",
     "The script wants five old values for each hour. Then two strange ones are never in the middle.",
     "Here it has two at most, so it checks zero hours.",
     "It prints zero alarms. This does not mean that all is good. It means: I do not know.",
     "So in the first weeks, use a fixed limit for the day, and look at the numbers yourself."],
    {1: 0.6, 5: 0.6})

step("A slow loss becomes normal",
    "Eight bars that go down by one: 31, 30, 29, 28, 27, 26, 25, 24. At “middle” the line 27.5. At “limit” the band with its lower edge at 21.5. At “twenty-three” the ninth bar comes, over the edge, with a green tick from the script and a yellow question mark from Nina. At “goes down too” three more bars come (22, 21, 20), and the band slides down with them, always a little below.",
    ["The last case is the most dangerous one. Think of a shop that loses one order each Monday.",
     "Thirty-one, thirty, twenty-nine, and so on, down to twenty-four.",
     "The middle of these eight is twenty-seven and a half, and the spread is two.",
     "So the limit is six lower: twenty-one and a half.",
     "The next Monday has twenty-three orders. For the script, this is normal.",
     "The week after, it is normal again, because the band goes down with the orders."],
    {3: 0.4, 5: 0.6})

step("One third is gone",
    "The terminal, empty: python3 normal.py slow.csv --twice, with only its last line (“...” above): “alarms: 2”. At the right twelve bars, one for each week, that go down: 1698, 1590, 1587, 1549, 1385, 1355, 1325, 1223, 1233, 1216, 1115, 1126. At “start” and “end” the two ends get their numbers large. At “one third” the lost part gets red. At “full weeks” a long arrow goes from the last bar back to the first one.",
    ["Nina tries this with a second file, slow.csv. Each week has about four percent fewer orders.",
     "In the last four weeks, the script rings only two times, on two different days.",
     "But at the start, the shop had one thousand six hundred and ninety-eight orders in a week.",
     "At the end, it has one thousand one hundred and twenty-six.",
     "One third is gone, and no alarm says it.",
     "So once a month, compare full weeks, and look far back: three months, or one year.",
     "A band finds a sudden change. For a slow one, a person must look."],
    {4: 0.8})

step("What do the usual products add?",
    "Three products as simple windows with their names, Datadog, Dynatrace, Amazon CloudWatch, each with the same picture: a wavy line in a grey band. At “by themselves” small signs: “hour of the day” and “day of the week”. At “trend” a band that goes slowly up. At “calendar” a window “Grafana Cloud” with a calendar page. At “three weeks” three calendar pages beside Datadog. At the last sentence three cards of this film: “no history”, “holiday”, “slow change”, each with an eye.",
    ["You can also buy this. Datadog, Dynatrace and Amazon CloudWatch draw such a band around a number.",
     "They learn the hours of the day and the days of the week by themselves.",
     "CloudWatch also learns a trend: a number that slowly goes up or down.",
     "Holidays are more difficult. Grafana Cloud takes them from a calendar that you give it.",
     "And history is still necessary. To learn a week, Datadog wants at least three weeks.",
     "So ask each product about the same three things: no history, a holiday, and a slow change."],
    {1: 0.4, 5: 0.6})

step("When is a simpler thing enough?",
    "Three cases from top to bottom, each with its answer at the right. “Disk 90 percent full”: a fixed line, green. “Can a customer buy a hammer?”: the robot with the basket, every 5 minutes, green, and the clock 07:05. “Stock list”: two papers, yesterday 2,000 lines and today 1,000 lines, with a red stop sign; a small note “example”. At the last two sentences the band stands below the three, with the words “for the faults that nobody thought of”.",
    ["Some numbers are the same at each hour. For a disk that gets full, a fixed limit is good.",
     "For the fault of Adam, a direct question is faster: can a customer buy a hammer?",
     "A program asks this every five minutes. So it finds the fault some minutes after seven.",
     "Or compare the stock list with the one of yesterday. If it is half as long, do not load it.",
     "Do these things first, because they also tell you what is broken.",
     "The band is for the faults that nobody thought of."],
    {2: 0.4, 4: 0.4})

step("Dos and don’ts",
    "Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “Compare the same hours”, “Take the middle value”, “Show the usual number too”. Do not: “Use a rule before you count”, “Learn from bad hours”, “Read silence as good”. Each line comes at its sentence.",
    ["Some rules help you with each alarm of this kind.",
     "Compare an hour only with the same hour of other weeks, because day and night are different.",
     "Take the middle value and not the average, because one strange day moves it only a little.",
     "Show the usual number beside the current number. Then a person sees at once how bad it is.",
     "Do not use a rule before you count its false alarms and its missed faults on old weeks.",
     "Do not learn from bad hours. When most of the old Mondays are bad, bad looks normal.",
     "Do not read silence as good news. Know the hours in which your alarm can never ring."])

step("The Monday again, and your turn",
    "Adam behind his counter again, a small clock 07:00. The stock list with its torn half. At “nine” the clock says 09:00, and the phone of Nina rings with one message: “Nailbox, Monday 08:00 to 09:00: 3 orders, usual 21”. At “full list” the paper is complete, green. At “two hours” two bars in red and three in green on the line from 07 to 12. The gauge of the opening with its green band, small. Below, two steps for the viewer: “1. Write one number of your app, now” and “2. Write the same hour of the last 4 weeks”.",
    ["Look at the Monday of Adam one more time. At seven, the shop loads half of the stock list.",
     "At nine, the phone of Nina rings: three orders in the last hour, and twenty-one are usual.",
     "She loads the full list. So the shop is wrong for about two hours, and not for five.",
     "Now it is your turn. Take one important number of your app, and write down its current value.",
     "Then write the values of the same hour in the last four weeks.",
     "Put them in order, and look at the middle. How far away is today?"],
    {2: 0.6, 3: 0.4})

STORY = {
    "slug": "d71-concept", "lesson": "d71", "title": "Unusual or normal?",
    "claim": "Normal is different for each hour of the week. So compare an hour with the same hour of the last weeks.",
    "idea": "Adam has fourteen online orders at noon in place of a hundred, and the alarm is silent, because it waits for an hour with zero orders. Nina, who builds the shop, looks for a rule that knows what is usual. A baker shows the question one time, in steps 5 and 6: forty rolls are good on a Tuesday and strange on a Saturday. After that, the story is only the work of Nina. By hand, with one hour of the week: the middle of five and of eight Mondays, the distances, the spread, the band. Then a small script does the same for each hour, and she counts false alarms and missed faults on four weeks. At the end she looks for the cases where the method is wrong.",
    "map": [["The same hour of the week", "Saturday at ten"], ["The middle of the last eight weeks", "What the baker sold on other Saturdays"], ["The spread", "A few rolls more or less mean nothing"],
            ["An anomaly", "Forty rolls on a Saturday"], ["A public holiday", "The street is empty, and the calendar says why"]],
    "limits": [
        "The baker reads the calendar and looks out of the door. The script knows only old numbers. Step 6 says this, and step 24 gives the script a calendar.",
        "Nailbox and all its orders are invented. The script labs/normal-or-not/make_orders.py makes them with chance numbers. We wrote the eight bad hours and the two holidays by hand. Step 9 says that a script made the numbers.",
        "We chose the set of chance numbers (seed 3464) so that the Mondays at ten are easy to calculate in the head, and so that the band finds all five hours of the Monday. With 200 other sets, the rule of step 24 gave 0 to 2 false alarms in four weeks, and it found 0 to 4 of the 8 bad hours, on average 3.5 (redo/brief/runs/d71/seeds.log). The page says this.",
        "Real orders are less regular: offers, seasons, a newsletter. So a real shop gets more false alarms.",
        "Each terminal line comes from a real run (redo/brief/runs/d71). Steps 20, 23, 24 and 28 show only the last line of an output.",
        "“Spread” is a name of this lesson. The usual name is median absolute deviation (MAD). The page says this.",
        "The rolls of the baker, the shop that loses one order each Monday, and the lengths of the two stock lists are examples."],
    "poster": "1.96", "fine": ["morning", "evening", "nothing", "during"],
    "say": {"CSV": "C S V", "orders.csv": "orders dot C S V", "slow.csv": "slow dot C S V", "holidays.txt": "holidays dot text", "normal.py": "normal dot P Y", "wc": "W C", "AIOps": "A I ops", "Mon": "Monday"},
    "view": {"open": [1], "analogy": [5, 6], "back": [15, 24, 32], "job": [9, 10, 17, 20, 21, 23, 24, 26], "where": [2, 25, 29], "when": [30], "dos": [31],
             "hard": {"one number has two meanings": [3, 4, 18], "average and middle value": [7, 8, 10], "how far away is normal": [11, 12, 13, 14], "a spread of zero": [16], "two kinds of mistakes": [18, 19, 20, 21],
                      "chance": [22, 23], "an alarm that can never ring": [25], "a slow loss": [27, 28]}},
    "steps": S}
CMDS = ["wc -l orders.csv", "tail -n 3 orders.csv", "grep \"Mon 10:00\" orders.csv | tail -n 9", "python3 normal.py --show \"2026-09-28 Mon 10:00\"", "python3 normal.py --limit 1", "python3 normal.py --limit 5", "python3 normal.py",
        "python3 normal.py --show \"2026-10-02 Fri 13:00\"", "python3 normal.py --twice", "python3 normal.py --twice --holidays holidays.txt", "python3 normal.py --show \"2026-09-23 Wed 03:00\"",
        "head -n 504 orders.csv > new.csv", "python3 normal.py new.csv", "python3 normal.py slow.csv --twice"]
F.mkdir(parents=True, exist_ok=True)
(F / "story.json").write_text(json.dumps(STORY, indent=1, ensure_ascii=False) + "\n")
(F / "commands.txt").write_text("\n\n".join(CMDS) + "\n")
print(len(S), "steps", sum(len(l.split()) for s in S for l in s["lines"]), "words")
for i, s in enumerate(S, 1):
    for l in s["lines"]:
        if len(l) > 98: print(i, len(l), l)
