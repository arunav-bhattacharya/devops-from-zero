"""The script of the film d75, "Change a database with no pause". Run: python3 redo/brief/gen/d75_story.py
It writes videos/story/d75/story.json and commands.txt. The numbers come from redo/brief/runs/d75/film.log (where.log says on which computer)."""
import json, pathlib
TOP = pathlib.Path(__file__).resolve().parents[3]; OUT = TOP / "videos/story/d75"; OUT.mkdir(parents=True, exist_ok=True)
STEPS = []


def step(title, picture, *lines, more=None, **kw):
    s = {"title": title, **kw, "picture": picture, "lines": list(lines)}
    if more: s["more"] = {str(k): v for k, v in more.items()}
    STEPS.append(s)


step("The bus leaves without Frank",
     "Frank in the hall of the airport with his suitcase and his phone (cu10-airport). The large phone shows the page of Wheelaway: “Booking 2”, below it “Code of the car”, and at “error” in this place “error” in red. Signs: Expected “Code of the car” (green, at “code”), Wrong “Error at the bus” (red, at “error”). A small bus with a clock: 3 min. "
     "Behind the scene, at “new name”: a railway platform, straight from the front, with one large sign. The sign changes from code to key_code. At “most copies” the train of the old version comes in, and its door has the word code on it. The door and the sign do not agree, and the door stays closed: red with a cross. At “bus leaves” the bus drives away. "
     "At “cure” the same platform has two signs side by side, code and key_code. The old train and the new train stand there, and both doors are open, green.",
     "Frank just landed, and the last bus to the rental cars leaves in three minutes.",
     "The driver wants to see the code of his booking. But the app shows only one word: error.",
     "At this moment, Wheelaway gets a new version, and in its database, the codes get a new name.",
     "But most copies of the app are still the old ones, and they ask for the old name.",
     "All tests were green, because each test had only one version. Nobody tested the two together.",
     "So the bus leaves, and Frank stands in the hall.",
     "The cure: for some time, the database has both names, so the old and the new app both work.",
     "In this video, you change a database in small steps, and the app works at each moment.",
     more={2: 0.5, 6: 0.6},
     open={"problem": "Frank needs the code of his rental car now, and the app shows an error: the database has a new name for the codes, and most copies of the app still ask for the old one.",
           "topic": "Change a database with no pause: for some time, the table fits the old and the new version of the app",
           "promise": "You change a database in small steps, and the app works at each moment."})

step("What is a table?",
     "Grace at the left with her laptop (small). At “database” the cylinder with the sign of Postgres in the middle. At “table” it opens, and a large table comes out of it, with the name booking above it. First three rows with empty cells; at “three” the rows light up one after the other. At “column” the two heads come: number, code. Then the values: 1 2093, 2 4417, 3 8850. At “Frank” the row 2 gets the blue light and a small head of Frank beside it. At “opens” a small key box with a keypad: 4417. At “only one time” a second row with the number 2 tries to come in, and it is refused (red cross), then it goes away.",
     "Grace is the developer of Wheelaway. Her app must remember each booking, also after a restart.",
     "So it uses a database: a program that keeps data, and gives answers about it. Here it is Postgres.",
     "Postgres keeps the bookings in a table. It is like a list on paper, with rows and columns.",
     "Each row is one booking. This small table has three rows, so it has three bookings.",
     "Each column has a name, and it holds one kind of value. Here we have two: number and code.",
     "The booking of Frank has the number two. His code is forty-four seventeen.",
     "It opens a small box, and the key of his car is in this box.",
     "Each number comes only one time in the table. So a number always means one booking.",
     more={3: 0.4, 5: 0.5, 6: 0.5})

step("A question uses the name",
     "At the left the table with three rows. At the right the console psql with the prompt wheelaway=#. The question comes in three parts, each one at its words, and the same part of the table lights up: SELECT code (the column code), FROM booking (the name of the table), WHERE number = 2 (the row 2). The cell where the two lights meet gets the blue mark: 4417, and the answer comes in the console. Then the second question with key_code: nothing lights up in the table, a dashed empty column stands beside code with a question mark, and the error comes in red.",
     "How does Grace get one value out of the table? She asks in SQL, the language of databases.",
     "She types into psql, a small program that sends her text to Postgres.",
     "Select code is the column. From booking is the table. Where number is two: this is the row.",
     "Postgres goes to this row and this column, and answers: forty-four seventeen.",
     "Now she changes one word. She asks for key_code, and not for code.",
     "Postgres gives an error: this column does not exist. It never guesses.",
     "So the name in the question must be exactly the name in the table.",
     more={3: 0.6, 4: 0.4, 6: 0.5})

step("One name in two places",
     "From left to right: the phone of Frank, the app Wheelaway (a container), the database with the table. At “sends” the number 2 goes from the phone to the app. At “question” the code of the app opens: the line SELECT code FROM booking WHERE number = %(number)s, and the last part shows 2, then 3. The answer 4417 goes back to the phone. At “two places” the word code gets the blue mark in the table and in the code of the app, and a thin line joins them. At “alone” the app moves up a little to a new version, and the database stays. At “fails” the line between the two words breaks (red).",
     "Frank does not type SQL. His phone sends the number two to the app on a server.",
     "The app has the question in its code, and it only puts the number in: two for Frank.",
     "So the name of the column stands in two places: in the table, and in the code of the app.",
     "The app and the database are two programs, and each one changes at its own moment.",
     "Change the name in only one place, and the question fails.",
     "Keep this picture: one name, two places.",
     more={3: 0.6, 5: 0.5})

step("Grace starts the app on her laptop",
     "At the top the row of Frank with a second value in grey: “gate 71”, and a question mark on the head code at “not clear”. Then the head shows the wish: key_code (dashed, blue). Terminal, folder wheelaway: docker compose up -d --build --wait and its last lines, then python3 look.py and its two lines. Above the terminal the big picture of this film, which stays until the end: at the left two containers of the app, one above the other, with the signs “old copy” and “new copy” and on both the badge “version 1”; at the right the database with the table of three rows. At “asks” five small questions go from look.py to each copy, and five green ticks come back.",
     "Why a new name? Soon each booking gets a second code, for the gate of the car park.",
     "Then the name code is not clear any more. So the old one gets the name key_code.",
     "She tries it on her laptop first. Docker Compose starts one database and two copies of the app.",
     "Real apps also run in some copies. When one copy stops, the others do the work.",
     "Both copies are version one now, and both ask for code. The new copy gets new versions first.",
     "Grace also has a small program, look.py. It asks each copy for the code of Frank, five times.",
     "All answers are good: five of five, from each copy.",
     more={2: 0.4, 6: 0.4, 7: 0.4})

step("The short way: one command",
     "The big picture (two copies, the table). Terminal: docker compose exec db psql, and the prompt becomes wheelaway=#. Console: typed: ALTER TABLE booking RENAME COLUMN code TO key_code; -> ALTER TABLE. At “rename” the head of the column changes from code to key_code, and the values below do not move. Then python3 look.py: both lines with 0 of 5 good; the two copies get red. At “new version” NEW=4 docker compose up -d --wait new: the lower copy becomes the new version (badge “new version”, and its question key_code). look.py again: the old copy red, 0 of 5; the new copy green, 5 of 5, 4417. At “minute” a small phone of Frank with “error” beside the old copy.",
     "Grace opens psql and tries the short way. ALTER TABLE changes the form of a table.",
     "This one says: rename the column code to key_code.",
     "It works at once. All three values are still there, and only the name is new.",
     "But look.py shows zero of five for both copies: column code does not exist.",
     "Now she starts the new version in one copy. It asks for key_code, and its answers are good.",
     "The old copy still fails, and each customer who gets this copy sees an error.",
     "This is the minute of Frank at the airport.",
     more={2: 0.5, 4: 0.6, 6: 0.5})

step("The other order fails too",
     "The big picture. Console: ALTER TABLE booking RENAME COLUMN key_code TO code; the head goes back to code. look.py: old copy 5 of 5 green, new copy 0 of 5 red. At “both orders” two short lines of time below each other: “rename, then new app” and “new app, then rename”, each with a red piece in the middle. At “rollout” a row of four small copies changes one after the other from old to new (a reminder of a Deployment). At “stop” all copies go dark for a moment, with the word “pause”. At “tests” two small test cards, each with one version and its own table, both green; between them an empty place: “together: no test”.",
     "Is the other order better? First the new app, and then the new name?",
     "Grace gives the column its old name back. Now the old copy works, and the new one fails.",
     "So with both orders, some customers see an error. But for how long?",
     "In a rollout, the copies change one after the other. So for some minutes, both versions run.",
     "She can also stop all copies, rename the column, and start them again. But this is a pause.",
     "Her tests did not show this, because each test had one version, and a table that fits it.",
     "So for these minutes, she needs a table that fits both versions.",
     more={2: 0.5, 4: 0.6, 5: 0.4, 7: 0.4})

step("A street gets a new name", "Soft 3D: a corner of a street with a post and one sign, “Mill Street”. At “new name” a worker brings a second sign, “River Street”, and hangs it beside the first one. At “letter” a mail carrier comes with a letter “Mill Street 5”, looks at the sign, and puts it into the box of the house; then a letter “River Street 5” into the same box. At “lists” a clerk in the post office writes the new name into a list, line by line. At the last sentence a worker takes the sign “Mill Street” down, and only “River Street” hangs there.",
     "Think of a street that gets a new name. The city does not take the old sign down at once.",
     "It puts the new sign beside the old one, and for one year, both signs hang there.",
     "A letter with the old name arrives, and a letter with the new name arrives too.",
     "In this year, the post office writes the new name into its lists, line by line.",
     "When no letter has the old name any more, the city takes the old sign away.",
     more={2: 0.5, 3: 0.4, 5: 0.5}, beat="MAP", shows="A street")

step("Two signs are two columns", "The same picture. The names come on the parts, each one at its word: the old sign = “column code”, the new sign = “column key_code”, the lists in the post office = “the values that are there already”, a person who writes the old name = “the old version of the app”. At “empty of” the old sign gets a small lock with the words “last”. At “wrong” the two signs become two small boxes with a value in each one: 9052 and 7230, not the same, red.",
     "The two signs are two columns: code and key_code, side by side in one table.",
     "The lists of the post office are the old values. Somebody must copy them into the new column.",
     "The person who still writes the old name is the old version of the app.",
     "And the old column goes last, when no copy of the old version runs any more.",
     "In one thing, the picture is wrong. A sign only shows a name, but a column holds values.",
     "Two columns can hold two different values for one booking. Grace must watch this.",
     more={2: 0.4, 4: 0.4, 6: 0.6}, beat="SHOW", shows="A street")

step("Four small steps",
     "Flat again. Four small tables from left to right, each one with its word above it. “add”: code is full, key_code is empty. “copy”: the values go from code to key_code. “change”: the question of the app moves from the head code to the head key_code. “remove”: only key_code stays. Each one comes at its word. At “after each step” a green tick below each table. At “migration” the full row gets a frame with this name. At the last sentence a clock with a question mark, and a row of phones that wait.",
     "Grace makes a plan with four steps. Each one is small, and the app works after each one.",
     "Add: a new, empty column stands beside the old one.",
     "Copy: each value of the old column also comes into the new one.",
     "Change: the app reads the new column. And remove: the old column goes away.",
     "She can wait after each step, for an hour or for a week, because the app always works.",
     "Such a planned change of a table is called a migration.",
     "But one question is open. The table is in use all day. Do the customers wait while she changes it?",
     more={2: 0.3, 3: 0.3, 4: 0.5, 6: 0.5})

step("Two commands that belong together",
     "The table with three rows at the left, the console at the right. A small car goes from row 2 to row 3 and back, at “exchange”. After the first UPDATE both rows show 8850: red marks on both, at “same code”. Then the second UPDATE: row 3 shows 4417. A frame goes around the lines from BEGIN to the end, at “transaction”. At “COMMIT” the frame closes with a green tick (only the idea, dashed). At “ROLLBACK” the table goes back to 4417 and 8850. The console: BEGIN; / UPDATE booking SET code = '8850' WHERE number = 2; / UPDATE booking SET code = '4417' WHERE number = 3; / ROLLBACK;",
     "To see such a wait, Grace needs one more idea. Bookings two and three exchange their cars.",
     "So two codes must change. UPDATE is the command that writes a new value into a row.",
     "After the first UPDATE, both rows have the same code. Now Frank gets the car of a stranger.",
     "So the two commands belong together. She writes BEGIN before them, and COMMIT after them.",
     "Then Postgres saves both of them, or none. Such a group is a transaction.",
     "ROLLBACK in place of COMMIT takes all of it back. This is only a test, so she does that.",
     "A command with no BEGIN is a small transaction of its own.",
     more={3: 0.5, 5: 0.6, 6: 0.4})

step("What is a lock?",
     "Two consoles side by side, the table small above the middle. Left (“Grace”): BEGIN; and ALTER TABLE booking ADD COLUMN test text; -> BEGIN, ALTER TABLE. In the table, a third column comes, dashed. Right (“Frank”): SELECT code FROM booking WHERE number = 2; and the cursor stands below it with no answer; a clock counts to 5 s. At “lock” a padlock comes on the table, and a line goes from it to the left console (“belongs to this transaction”). Then ROLLBACK; at the left: the dashed column goes, the padlock opens, and in the same moment the right console shows 4417.",
     "Now she opens psql in two windows. At the left, she begins a transaction and adds a column.",
     "She does not end it. The change is made, but it is not saved yet.",
     "At the right, she asks the question of Frank. No answer comes. The question waits.",
     "Why? The table changes its form now, and Postgres lets nobody read a table with half a change.",
     "So it puts a mark on the table: this transaction works here, and the others wait.",
     "This mark is a lock. It stays until its transaction ends.",
     "She types ROLLBACK at the left. In the same moment, the answer comes at the right.",
     more={3: 0.8, 6: 0.6, 7: 0.5})

step("Weak locks and one strong lock",
     "The table in the middle. Three rows below each other, each with two cards that want the table at one time: “read” and “read” -> both go in, green. “read” and “write a value” -> both go in, green, and the reader gets the old value 4417 while the writer writes 9052. “read” and “ALTER TABLE” -> the reader stands in front of the closed padlock, yellow. At “ACCESS EXCLUSIVE” this name comes on the padlock of the third row.",
     "Does each command stop all others? No. Two readers do not hurt each other.",
     "So a SELECT takes only a weak lock. Many weak locks fit on one table at the same time.",
     "Why does a reader need a lock? While she reads a column, nobody may remove it.",
     "An UPDATE also lets the readers go on. Until its COMMIT, they see the old value.",
     "But most forms of ALTER TABLE take the strongest lock. It fits with no other lock.",
     "So not even a reader can go in. Its name in Postgres is access exclusive.",
     "Grace needs this lock for her new column. The question is only: for how long?",
     more={2: 0.4, 3: 0.5, 4: 0.4, 6: 0.5})

step("Two million rows, and no wait",
     "The table grows downward: three rows, then very many small lines, and a counter that goes to 2,000,003. Console: \\timing on, then ALTER TABLE booking ADD COLUMN test text; -> ALTER TABLE, Time: @ADD@ ms. At “list” the database opens a small card “columns of booking: number, code”, and one line is added: test. The two million rows do not move. The new cells are empty, with the small word NULL. Below, look.py 5 and its two lines; at “slowest” the number at the end of the line gets the green mark.",
     "With three rows, each command is fast. So Grace puts two million example bookings into the table.",
     "In psql, the word timing shows her the time of each command.",
     "She adds a column with the name test. Postgres needs about @ADDW@.",
     "How can it be so fast? For each table, Postgres keeps a short list of its columns.",
     "It writes one new line into this list, and it touches no row.",
     "In each old row, the new column is empty. SQL has a word for an empty place: null.",
     "The lock was there, but so short that no customer felt it.",
     more={3: 0.5, 5: 0.5, 6: 0.4})

step("The same lock for @SLOWW@ seconds",
     "Console: ALTER TABLE booking DROP COLUMN test; then ALTER TABLE booking ADD COLUMN test uuid \\ DEFAULT gen_random_uuid(); -> at the end Time: @SLOWMS@ ms. In the table, a pen goes from row to row and writes a different long value into each one, and a second copy of the full table grows beside the first one. The padlock is closed all the time, and a clock counts to @SLOWT@ s. A line of phones grows in front of the padlock (red). Then the two lines of look.py 25, with the slowest answer in red. At the last sentence two small cards: “only the list” (green, 0.00x s) and “each row” (red, @SLOWT@ s).",
     "She removes the test column, and tries a different one: a random number for each booking.",
     "Such a value has a name: a default. Postgres writes it when nobody gives a value.",
     "Here, the default is different in each row. So Postgres must write the full table again.",
     "Two million rows need almost @SLOWW@ seconds, and the strong lock stays all the time.",
     "look.py asked for the code of Frank all the time. Its slowest answer needs @LOOKW@ seconds.",
     "It is the same command and the same lock. Only the time is different.",
     "So ask this about each change: does it touch only the list, or each row?",
     more={3: 0.4, 4: 0.6, 5: 0.6})

step("The wait behind a wait",
     "A line in front of the table, from right to left. At “report” a wide card “report: 20 s” is in the table with a weak lock (green). At “ALTER TABLE” the card of Grace comes and stands in front of the padlock: it waits. At “Frank” his card comes and stands behind the card of Grace; at “fits” a thin green dashed line shows that he and the report fit together, but Grace stands between them. More phones come behind him. A clock counts to @REPW@ s. Then the two lines of look.py with the slowest answer in red.",
     "Even a fast change can stop the app. At this moment, a long report reads all bookings.",
     "It needs twenty seconds. It holds only a weak lock, and nobody feels it.",
     "Now Grace adds her column. The strong lock does not fit beside the report, so ALTER TABLE waits.",
     "Then Frank asks for his code. His question fits beside the report.",
     "But the locks have one line, and ALTER TABLE stands in front of him. So Frank waits too.",
     "The slowest answer needs more than @REPWORD@ seconds, for a change of a few milliseconds.",
     "Without this line, new readers always go first, and ALTER TABLE never gets its turn.",
     more={3: 0.4, 5: 0.7, 6: 0.5})

step("Give up after two seconds",
     "The same line. Console: typed: SET lock_timeout = '2s'; -> SET. Then ALTER TABLE booking ADD COLUMN key_code text; and after two seconds the line in red-brown: ERROR:  canceling statement due to lock timeout. A small clock beside the card of Grace counts to 2, then her card goes out of the line, and Frank and the phones go in at once (green). The report stays in the table. Then the two lines of look.py with the slowest answer. At “after” a thin bar: “wait for the lock: 2 s at most” and beside it “the work: no limit”.",
     "Grace does not know when a report runs. But she can say how long she waits.",
     "She sets the lock timeout to two seconds. It means: no lock after two seconds, so give up.",
     "Why two? Frank waits as long as she waits. Two seconds are slow, but he does not go away.",
     "She removes the column and tries again beside a report. After two seconds, Postgres stops her.",
     "The error says: canceling statement due to lock timeout. This is good news.",
     "Her place in the line is free, so Frank goes on. In the table, nothing changed.",
     "The slowest customer waited two seconds, and not @REPWORD@.",
     "One limit stays: this setting stops only the wait for the lock, not a long piece of work after it.",
     more={2: 0.5, 3: 0.5, 5: 0.5, 6: 0.5})

step("Step one: add",
     "The big picture (two copies of the app at the left, the table at the right), and the four words add, copy, change, remove at the top; “add” is on. Console: typed: ALTER TABLE booking ADD COLUMN key_code text; -> ALTER TABLE, Time: @ADD2@ ms. In the table the new head key_code comes, with three empty cells. look.py: both copies version 1, 5 of 5, green. At “never asks” the question of a copy goes to the head code, and the new head stays grey. At “rule” a small card “must have a value” wants to go to the head key_code, and it is refused (red cross).",
     "After the report, Grace tries again, and the lock timeout is still on. Now the real work begins.",
     "Step one is add. Grace adds the column key_code, for text, and it takes only a few milliseconds.",
     "The table has the two columns side by side, and the new one is empty in each row.",
     "Both copies of the app are still version one. She runs look.py: five of five, two times.",
     "The old version never asks for the new column, so it does not see a difference.",
     "One thing is important: the new column must accept an empty place.",
     "The old version saves bookings and does not know this column. With a strict rule, each save fails.",
     more={2: 0.5, 4: 0.4, 7: 0.4})

step("Write to both columns",
     "At the left two short files below each other: v1.py with INSERT INTO booking (number, code), and v2.py with INSERT INTO booking (number, code, key_code); the added name and the second value are green. Then the big picture: OLD=1 NEW=2 docker compose up -d --wait, the lower copy becomes version 2. curl -d 7230 localhost:8002/code/4 -> saved. The value 7230 goes to version 2, and from there two arrows go to the two columns of the new row 4. The cells of the rows 1 to 3 in key_code stay empty.",
     "The new column is empty. Who fills it? For each new booking, the app must do it.",
     "INSERT is the command for a new row. Version one saves two values: the number and the code.",
     "Version two writes the code two times: into the old column and into the new one.",
     "It still reads the old column, because the booking of Frank has no new value yet.",
     "Grace starts version two in one copy. Now two versions run together, and both work.",
     "She saves booking four in version two. Its code is seventy-two thirty, and both columns have it.",
     "So each booking from version two is complete. But the old rows still have an empty place.",
     more={3: 0.6, 6: 0.6})

step("The old copy still writes",
     "The big picture, the row 4 large: code 7230, key_code 7230. curl -X PUT -d 9052 localhost:8001/code/4 -> saved. The value 9052 goes to the old copy (version 1), and only one arrow goes from there to code. The row shows 9052 and 7230: red, with the sign “not the same”. At “first” the old copy changes to version 2: OLD=2 NEW=2 docker compose up -d --wait. Both copies have the badge version 2, and from each one two arrows go to the two columns.",
     "Can she copy the old values now? Not yet. One old copy still runs.",
     "The customer of booking four gets a different car, so the code changes to ninety fifty-two.",
     "This time, the old copy writes it, and version one does not know the new column.",
     "Look at the row. The old column has the new code, and the new column has the old code.",
     "The two columns are different, and nobody gets an error. This is the danger of two columns.",
     "So the order is important: first, the last old copy must go.",
     "Grace changes this copy to version two. From now on, each write goes to both columns.",
     more={4: 0.7, 5: 0.5, 7: 0.4})

step("One big copy makes writers wait",
     "The long table. Console: UPDATE booking SET key_code = code; and a clock that counts to @UPDW@ s. Small padlocks come on the rows, one after the other from the top, and they stay: soon each row has one. The row 2 has one too. A reader card goes to row 2 and gets its answer (green). At “different car” a writer card comes to row 2 and stands before its small padlock (red). At the end all small padlocks open at the same moment, and the writer goes in. The two lines of look.py 30 change with the slowest answer in red.",
     "Now the old values can come over. One UPDATE can copy all of them: two million rows.",
     "It takes no strong lock on the table, so the readers go on.",
     "But it puts a small lock on each row that it changes, so that no second writer comes in between.",
     "And you know the rule: a lock stays until its transaction ends.",
     "The UPDATE needs about @UPDWORD@ seconds. All its rows are locked until the last one is done.",
     "In this time, Frank gets a different car. The app wants to write his new code, and it waits.",
     "The slowest write in her test needs @UPDLOOK@ seconds.",
     more={3: 0.5, 5: 0.6, 7: 0.5})

step("Step two: copy in batches",
     "The four words at the top, “copy” is on. The same long table. A frame for the numbers 1 to 10,000 lies on the first rows: small padlocks inside only, then they open, a tick, a short rest, and the frame goes to the next 10,000. A counter of the batches runs to @BATCHES@. Writer cards for different rows go in between two batches (green). Terminal: docker compose exec new python batches.py and its two lines. Then the console: SELECT count(*) FROM booking WHERE key_code IS DISTINCT FROM code; -> 0, green, large. The row 4 shows 9052 and 9052 now.",
     "Grace takes this try back. Now her program works in small groups.",
     "Ten thousand numbers, save, a short rest for other work, and then the next group.",
     "Such a group is a batch. Each batch is a transaction of its own, so its locks go away soon.",
     "Why ten thousand? One group needs about a tenth of a second, so a writer hardly waits.",
     "With larger groups, the writers wait longer. With smaller ones, the full copy needs more time.",
     "Her program copies a value where the two columns are different, or where the new one is empty.",
     "So it also repairs booking four.",
     "It needs @BATCHWORD@ batches. The slowest write needs @BATLOOK@.",
     "In how many rows are the two columns different now? Postgres counts: zero. So she goes on.",
     more={3: 0.5, 5: 0.4, 8: 0.5, 9: 0.8})

step("Step three: change",
     "The four words at the top, “change” is on. At the left two short files: v2.py READ = SELECT code ..., v3.py READ = SELECT key_code ...; the changed word is green, and below both the same INSERT with the two columns. Then the big picture: OLD=2 NEW=3 docker compose up -d --wait. The question of the old copy goes to the head code, the question of the new copy goes to the head key_code; both get 4417. look.py: version 2 and version 3, 5 of 5. At “way back” an arrow goes from version 3 to version 2, with a green tick.",
     "Now both columns are complete, so the app can read the new one.",
     "In version three, one word of the question is new: key_code in place of code.",
     "Grace starts it in one copy. Version two reads the old column, and version three the new one.",
     "Both give the same answer: forty-four seventeen.",
     "Version three still writes both columns. Why, when it does not read the old one?",
     "Perhaps version three has a fault, and she must go back to version two.",
     "Version two reads the old column. So the old column must have each new booking too.",
     more={2: 0.5, 4: 0.4, 7: 0.5})

step("One rule less",
     "The big picture. OLD=3 NEW=4 docker compose up -d --wait: the lower copy gets version 4, with the sign “only key_code”. curl -d 6618 localhost:8002/code/5 -> error: null value in column \"code\" of relation \"booking\" violates not-null constraint, red. On the head code, a small card “must have a value” lights up. Console: ALTER TABLE booking ALTER COLUMN code DROP NOT NULL; the small card goes away. curl again -> saved, green. The new row 5: code empty, key_code 6618. At “version three” an arrow reads 6618 from key_code, green.",
     "Version four is the goal. It is the new version of the first try, and it knows only key_code.",
     "Both copies are version three now. She changes one to version four, and saves booking five.",
     "Error: the column code has no value, and this breaks a rule.",
     "The rule is from the first day: a booking must have a code. Its name in SQL is not null.",
     "Version four never fills the old column. So Grace takes this rule away, and saves again.",
     "Now it works. Version three can read booking five too, because it reads the new column.",
     "But version two finds no code there. So from now on, the way back ends at version three.",
     more={3: 0.5, 5: 0.6, 7: 0.4})

step("Step four: remove",
     "The four words at the top, “remove” is on. The big picture with version 4 on both copies. A calendar: one week goes by. At “name” a search over three small cards: app, report, letters; ticks. Console: typed: ALTER TABLE booking DROP COLUMN code; -> ALTER TABLE, Time: @DROP@ ms. The column code gets grey and goes away; in the small card “columns of booking” its line is crossed out. At “way back” a one-way sign. At the end the table with two columns: number and key_code, and look.py: version 4, 5 of 5, two times.",
     "Now both copies are version four, and no copy uses the old column.",
     "Grace waits for a week, because a weekly report can still use the old name. So she looks.",
     "Then comes step four: drop column code. It needs only a few milliseconds.",
     "Postgres touches no row here. It takes the column out of its list, and nobody sees it any more.",
     "This step has no simple way back, because the old column is gone. So it comes last.",
     "The table has two columns again: number and key_code. And look.py shows five of five.",
     "On her laptop, Grace found each error. So in the real release, no customer sees one.",
     more={2: 0.5, 3: 0.4, 5: 0.6})

step("The full way in one picture",
     "One large picture, it is the map of the film. From left to right six small tables: “code” / “code + key_code (empty)” / “code + key_code (full)” / the same / “code (can be empty) + key_code” / “key_code”. Below them four long bars for the versions: version 1 from table 1 to the start of table 2; version 2 over 2 and 3; version 3 over 4 and 5; version 4 over 5 and 6. Neighbours overlap for a short piece: green. The words add, copy, change, remove stand above. Each part lights up at its word. At the last two sentences version 1 and version 4 come out alone, with a gap between them, red: “never together”.",
     "Look at the full way one time. At the left, the table has only the old column.",
     "Add: the new column comes. Version two starts, and it writes to both columns.",
     "Copy: the old values come over, in batches, and the count is zero.",
     "Change: version three reads the new column. After it, version four forgets the old one.",
     "Remove: the old column goes away.",
     "At each moment, two versions run at most, and the table fits both of them.",
     "Versions one and four never meet. At the airport, they met.",
     more={2: 0.4, 4: 0.4, 6: 0.5})

step("When is this too much?",
     "Three cases from top to bottom, each with its answer at the right, each one at its sentence. A moon and a closed shop: “stop, rename, start”. A file with the line SELECT code AS key_code: “only in the code”. A table with a plus and no old column: “add, then the new version”. At the last sentence the four steps, with three examples below: “new name”, “new type”, “remove”.",
     "Four versions for one new name are a lot of work. Do you always need this? No.",
     "Nobody uses your app at night? Then stop it for two minutes, rename the column, and start.",
     "Is the old name only hard to understand? Keep it in the table, and use a better one in code.",
     "Do you only need one more column? Add it, and then start the version that uses it.",
     "Use all four steps when the app is always open, and the old version loses something.",
     "This can be a new name, a new type of value, or a column that goes.",
     more={2: 0.4, 3: 0.4, 5: 0.5})

step("Dos and don’ts",
     "Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason, each at its sentence.",
     "Some rules help you with each change of a table.",
     "Set a lock timeout before each ALTER TABLE, because a long report can run at each moment.",
     "Try the change with a table of the real size, because with three rows each command is fast.",
     "Count the different rows before you change the app, because a missing value gives no error.",
     "Do not rename a column that a version in use asks for, because it fails at once.",
     "Do not copy all rows with one command, because its row locks stay until the end.",
     "Do not remove a column on the day of the new version, because then you have no way back.",
     more={4: 0.5})

step("Frank again, and your turn",
     "Frank in the hall again, with his suitcase and his phone. The platform of the opening, small, with two signs side by side, code and key_code, and the old and the new train with open doors, green. At “old copy” the phone shows “Code of the car: 4417” with the small badge “version 1”, at “new one” the same with “version 2”. Then the bus with Frank in it. Below, two steps for the viewer, one after the other: “1. Open the next change of your database” and “2. Does the version of now still work after it?”. At “no” one card becomes two cards.",
     "Look at Frank one more time. He lands, and the bus leaves in three minutes.",
     "Wheelaway gets a new version now. His question goes to an old copy: forty-four seventeen.",
     "He asks again, and a new copy answers: forty-four seventeen. So he gets his car.",
     "For some minutes, the old and the new version run together. So the table must fit both.",
     "Now it is your turn. Open the next change of your database, and ask one question.",
     "Does the version that runs now still work after this change?",
     "If the answer is no, make two changes out of it.",
     more={3: 0.5, 4: 0.6, 6: 0.5})

N = json.loads((TOP / "redo/brief/runs/d75/numbers.json").read_text())


def fill(o):
    if isinstance(o, str):
        for k, v in N.items(): o = o.replace(f"@{k}@", v)
        assert "@" not in o, o
        return o
    return {k: fill(v) for k, v in o.items()} if isinstance(o, dict) else [fill(v) for v in o] if isinstance(o, list) else o


S = {
    "slug": "d75-concept", "lesson": "d75", "title": "Change a database with no pause",
    "claim": "For some minutes, the old and the new version of your app run together. So the table must fit both: add, copy, change, remove.",
    "idea": "Frank needs the code of his rental car, and the app shows an error, because a column in the database has a new name and most copies of the app are still old. A street with two signs shows the cure one time, in steps 8 and 9. After that, the story is only the work of Grace: "
            "she builds the table and its question from the ground, sees which change makes others wait, and gives the column its new name in four steps. After each step, the code of Frank comes from both versions.",
    "map": [["The new column key_code", "The new sign beside the old one"], ["The copy of the old values", "The post office writes the new name into its lists"],
            ["The old version of the app", "A person who still writes the old name"], ["Remove the old column", "The old sign goes when no letter has the old name any more"]],
    "limits": [
        "A sign only shows a name. Two columns hold two values, and they can become different. Step 9 says it, and step 20 shows it.",
        "Frank, his bus, his code and the gate of the car park are examples.",
        "Each terminal line comes from a real run (redo/brief/runs/d75) on two Macs that had other work too. The times change from run to run: the new column with a random number for each row needed between two and twenty-four seconds. Steps 21 and 22 show the waits of the second Mac.",
        "The report of 20 seconds is a stand-in: it counts all bookings, and then it sleeps inside its transaction. A real report holds the same weak lock while it works.",
        "In the lab, two copies of the app stand for a rollout. A real app has more copies, and each step of the versions is a rollout of its own.",
        "In a real release, some copies are new already, so Frank can have luck when he tries again. The opening says most copies.",
        "Step 6 starts the last version first. This is wrong on purpose, and she takes it back in step 7."],
    "poster": "1.96",
    "fine": ["booking", "evening", "missing", "nothing", "during", "everything", "timing", "canceling"],
    "say": {"SQL": "sequel", "psql": "P S Q L", "key_code": "key code", "Postgres": "post-gress", "look.py": "look dot P Y", "ALTER TABLE": "alter table", "UPDATE": "update", "SELECT": "select", "BEGIN": "begin", "COMMIT": "commit", "ROLLBACK": "roll back"},
    "view": {"open": [1], "analogy": [8, 9], "back": [10], "job": [18, 25], "where": [3, 5, 14, 18], "when": [27], "dos": [28],
             "hard": {"one name stands in the table and in the app": [3, 4], "two versions run at the same time": [6, 7], "a lock lasts until its transaction ends": [11, 13], "the short command that stops the app": [16, 17], "two columns can become different": [19, 20], "small batches": [21, 22]}},
    "steps": STEPS}

CMDS = r"""docker compose up -d --build --wait

python3 look.py

docker compose exec db psql

NEW=4 docker compose up -d --wait new

python3 look.py 5

python3 look.py 25

python3 look.py 10

OLD=1 NEW=2 docker compose up -d --wait

curl -d 7230 localhost:8002/code/4

curl -X PUT -d 9052 localhost:8001/code/4

OLD=2 NEW=2 docker compose up -d --wait

python3 look.py 30 change

docker compose exec new python batches.py

OLD=2 NEW=3 docker compose up -d --wait

OLD=3 NEW=4 docker compose up -d --wait

curl -d 6618 localhost:8002/code/5
"""
if __name__ == "__main__":
    (OUT / "story.json").write_text(json.dumps(fill(S), indent=1, ensure_ascii=False) + "\n"); (OUT / "commands.txt").write_text(CMDS)
    print(len(STEPS), "steps,", sum(len(l.split()) for s in STEPS for l in s["lines"]), "words")
