# Backup, and the way back: storyboard

**Claim:** A backup is good only after you bring a database back from it. Know how much you lose and how long it takes.

**The idea:** A wrong command gives all patients of Practice Desk the same medicine. The backup was green for two years, and nobody ever brought it back. A spare wheel in a car shows the reason one time, in steps 3 and 4. After that, the story is only the work of Emma: she sets two limits, learns what the journal of a database is, brings a small database back to the second before the wrong command, puts one table back into the live one, and lets a script test this each week.

| Real thing | In the story |
|---|---|
| The backup | The spare wheel |
| The check that the file is good | Is there air in it? |
| The command and the free disk for the way back | The tool in the car |
| The weekly test | You change the wheel one time in daylight |
| How long the way back may take | The time until you must be at work |

## Where the comparison stops

1. A spare wheel is as good as the old one. A backup is older than today, so step 4 says this difference, and step 5 begins with it.
2. The journal has no partner in the car. Steps 11 to 16 show it flat, as a notebook.
3. Clara, the two years, the eleven hours, the forty minutes and the limits of the doctors are an example. All patients and medicines are inventions.
4. The terminal lines come from real runs with labs/practice-desk-backup (redo/brief/runs/d74). The seconds of steps 9 and 27 come from a Mac with 12 cores, and a different computer gives other times.
5. In the lab, the archive is a second volume on the same computer. This is a stand-in: a real archive is on a different computer.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Two years of green |  | 50 s |
| 2 | What did green mean? |  | 45 s |
| 3 | The spare wheel in the car | Dark road at night | 25 s |
| 4 | One try in daylight | In front of the house | 33 s |
| 5 | How much may be lost? |  | 35 s |
| 6 | How long may it take? |  | 35 s |
| 7 | What is in the file of the night? |  | 32 s |
| 8 | What is an index? |  | 31 s |
| 9 | The old way grows with the rows |  | 24 s |
| 10 | Memory is quick, and it forgets |  | 34 s |
| 11 | What is the journal? |  | 32 s |
| 12 | She stops it in the middle |  | 39 s |
| 13 | What is a base copy? |  | 35 s |
| 14 | The copy and the journal together |  | 36 s |
| 15 | The journal needs a second place |  | 44 s |
| 16 | One quiet evening |  | 45 s |
| 17 | Three new medicines |  | 26 s |
| 18 | What does WHERE do? |  | 26 s |
| 19 | She makes the accident again |  | 29 s |
| 20 | The second copy is wrong too |  | 27 s |
| 21 | When did it happen? |  | 34 s |
| 22 | A second database beside it |  | 28 s |
| 23 | Stop before the accident |  | 29 s |
| 24 | Is everything there? |  | 25 s |
| 25 | Only one table goes back |  | 29 s |
| 26 | The names go back to their rows |  | 27 s |
| 27 | What makes the way back long? |  | 40 s |
| 28 | A test that runs each week |  | 47 s |
| 29 | Red, with a reason |  | 34 s |
| 30 | When is a dump enough? |  | 29 s |
| 31 | Dos and don’ts |  | 37 s |
| 32 | Three in the afternoon again |  | 29 s |

Total: about 17:51.

### 1. Two years of green

**Picture:** Clara (picture cu13-practice) at her desk with the laptop. The screen is the page of Practice Desk: patient Ines Holm, medicine Vitamin D (red). At “next page” two more pages, Otto Lind and Mila Berg, each with Vitamin D. Signs: Expected “Back in minutes” (green, tick), Wrong “Eleven hours” (red, cross) at “eleven hours”. At “backup” the panel: a parachute in its closed bag, straight from the front, exact seams, one handle; beside it a row of small green ticks, one for each night. At “nobody” the label on the bag: “packed two years ago, opened never”. Red: the word never. At the title the cure: the same parachute is open, round and even, and the label says in green “opened this week, 40 minutes”.

1. It is three in the afternoon, and Clara sees a wrong medicine on the page of her patient.
2. She opens the next page. All patients in the app, Practice Desk, now have the same medicine.
3. A wrong command wrote it into each list, and nobody knows all the old lists.
4. The team is calm at first. A script makes a backup each night, and it was green for two years.
5. But nobody ever brought one back. This needs eleven hours, and the work of today is not in it.
6. Green only said that a file was written. Nobody checked if a database comes out of it.
7. The way back from a backup to a database that works is called a restore.
8. In this video, you bring a database back to a second of your choice, and test this each week.

### 2. What did green mean?

**Picture:** Emma (emma-office) small at the left. In the middle the way of the night job, one thing for each sentence: a clock 01:00, a script, the database (a cylinder with the name practice), one file. At “code zero” the small number 0 at the script, and a green lamp. At “what is in it” two questions stand under the lamp, with no answer: “What is in the file?”, “How long is the way back?”. At “wrong option” the proof (boxes.log): “One wrong option”, at “no patient” in red “0 patients in the file”, and the code 0 lights up again.

1. Emma is an engineer of Practice Desk. The next day, she asks: what did the green sign test?
2. The lists of medicines are in a database: the program that keeps the data of the app.
3. At one in the morning, a script starts. It lets the database write all its data into one file.
4. This file is the backup: a second copy of the data, for a bad day.
5. The file is there, so the script ends with the code zero: no command failed. The sign is green.
6. So green says: a file is there. It does not say what is in it, or how to come back.
7. Emma tries it with one wrong option: no patient is in the file, and the code is still zero.

### 3. The spare wheel in the car

**Picture:** Soft 3D: a car on a dark road at night, one flat tyre. The floor of the boot opens, and a spare wheel lies there with dust on it. At each question a small sign with a question mark: at the wheel “air?”, at an empty place “tool?”, at the person “first time”.

1. Many cars have a spare wheel. It lies under the floor for years, and nobody looks at it.
2. One night, on a dark road, a tyre loses its air. Now you need this wheel.
3. Is there still air in it? And where is the tool?
4. You never changed a wheel before. How long do you need?
5. On the dark road, each answer comes too late.

### 4. One try in daylight

**Picture:** The same car in front of a house, in daylight. The person takes the wheel out, and a pump stands beside it. At “look at the clock” a clock with “25 minutes”. Then the names, one at a time: at the spare wheel “backup”, at the change “restore”, at the day “test”. At the last sentence the wheel gets a small calendar sheet of an older day.

1. So you try it one time before, on a free Saturday, in daylight.
2. The wheel has no air. That is no problem today, because you have time for a pump.
3. Then you change the wheel, and you look at the clock: twenty-five minutes.
4. The backup is the spare wheel, and the restore is the change of the wheel.
5. The Saturday is the test. Practice Desk never had one.
6. One thing is different: a spare wheel is as good as the old one. A backup is older than today.

### 5. How much may be lost?

**Picture:** One long line of time (it comes back in step 6): marks 01:00 “backup” and 15:00 “wrong command” (red). At “fourteen hours” the piece between them fills with small papers in red. At “five minutes” the piece shrinks to a very short one before 15:00, green. At “called” the name over it: “RPO: how much may be lost”.

1. So the first question is: what is missing? Look at one line of time.
2. The backup is from one in the morning. The wrong command comes at three in the afternoon.
3. The backup knows nothing of the fourteen hours between them, so this work is lost.
4. Emma asks the doctors: how much can you write again from memory? They say: five minutes.
5. Now she has a limit. This limit is called the RPO, the recovery point objective.
6. An objective is a goal, and the point is a point in time: the last moment that comes back.

### 6. How long may it take?

**Picture:** The same line, now also to the right of 15:00. At “paper” a doctor with paper at 15:00. At “two in the night” the mark 02:00, and the piece from 15:00 to 02:00 fills in red: “11 hours”. At “one hour” it shrinks to 16:00, green. Name over it: “RTO: how long it may take”. At “sheets” a note: “After one hour: too many sheets”. At the last sentence both lengths: left of the accident RPO, right of it RTO.

1. The second question is about the time after the wrong command.
2. The team stops the app, because nobody can trust a list now. The doctors write on paper.
3. After eleven hours, at two in the morning, the app is back.
4. Emma asks the doctors again: how long can you work on paper? They say: one hour.
5. After that, there are so many sheets that nobody finds the right one.
6. This second limit is called the RTO, the recovery time objective.
7. So the RPO looks back from the accident, and the RTO looks forward.

### 7. What is in the file of the night?

**Picture:** At the left the table medicine with three rows (id, patient, name): 1034 Ines Holm Iron, 1035 Otto Lind Ibuprofen, 1036 Mila Berg Insulin. At the right the file practice.sql, dark editor, few lines: CREATE TABLE medicine (...); then the three rows as text; the last line CREATE INDEX ... stays grey (step 8). At “dump” the name of the file kind. At “writes each row again” the rows go one after the other from the text into a new, empty cylinder.

1. Why does the way back take so long? Emma opens the file of the night.
2. The database of this app is Postgres. It keeps the medicines in a table, each one in its row.
3. The file begins with a command: make this table. Then all the rows come, as text.
4. Such a file is called a dump.
5. A dump is not a database. It is a list of work for a database.
6. On the way back, Postgres reads the text, and writes each row again.

### 8. What is an index?

**Picture:** A long table with many rows; a light goes down row by row for “Otto Lind” and is slow. Then beside it a small sorted list: Holm, Lind, Berg becomes Berg, Holm, Lind, each with an arrow to its row; the light finds Lind at once. At “called an index” the name. At “dump” the file of step 7 again with its last line, now lit: CREATE INDEX medicine_patient ON medicine (patient);

1. And the rows are not all. Clara asks for the medicines of Otto Lind.
2. Without help, Postgres must read each row of the table to find them.
3. So it keeps a second, sorted list: Berg, Holm, Lind. Each name points to its row.
4. This list is called an index, like the list at the end of a book.
5. The dump has only the command for it: build this index.
6. So on the way back, Postgres must also sort all the names again.

### 9. The old way grows with the rows

**Picture:** Three bars that grow one after the other: rows and seconds of the old way. 100 thousand rows: 1 s, 1 million: 2 s, 10 million: 70 s (exact: 1.1, 2.3 and 70.5 s). A small note: “a Mac with 12 cores”. At “larger” a fourth bar leaves the picture at the right, with no number. At the last sentence three small cards: the file, the disk, the command, each with a question mark.

1. Emma measures it on her laptop. For one hundred thousand rows, the way back needs one second.
2. One million rows need about two seconds.
3. Ten million rows need seventy seconds.
4. The database of Practice Desk is much larger, so it needs hours.
5. And in the eleven hours, people also looked for the file, for a free disk and for the command.

### 10. Memory is quick, and it forgets

**Picture:** Two places of a computer: the memory (a board with a lamp) and the disk (a drive). On the disk three large files of tables. At “small change” one tiny place in a file lights up. At “ten doctors” ten places in the three files. At “memory first” the ten changes stand on the board. At “power” the lamp goes out, and the ten changes are gone, red.

1. Emma looks for a better way. For this, she must know what Postgres does when it writes.
2. A computer has memory. It is quick, but it forgets everything when the power goes.
3. And it has a disk. It is slower, but it keeps everything.
4. The tables are large files on the disk. Ten new medicines change ten small places in them.
5. To write each place to the disk at once is slow, so Postgres changes them in memory first.
6. But if the power goes now, the ten new medicines are gone.

### 11. What is the journal?

**Picture:** The same two places. On the disk, beside the files of the tables, a notebook. Three lines come, one after the other, always at the end: “1 Ines Holm: Iron”, “2 Otto Lind: Ibuprofen”, “3 Mila Berg: Insulin”. At “saved” a tick goes to the doctor, only after the line is in the notebook. At “later” the three changes go from the memory into the files of the tables. At “called” the name “journal”, then “write-ahead log, WAL”.

1. So Postgres writes each change to a second place on the disk, before it says: saved.
2. It is like a notebook: Ines Holm gets iron. Next line: Otto Lind gets ibuprofen.
3. A new line always goes to the end. That is quick, because the disk needs only one place.
4. The large files of the tables get the changes later, many at one time.
5. This notebook is called the journal. In Postgres, its name is WAL, the write-ahead log.
6. Write ahead means: first the journal, then the tables.

### 12. She stops it in the middle

**Picture:** The terminal, folder practice-desk-backup, and at the right the container desk-live with its disk: the file of the table and the journal. The commands and outputs of the notes, step 12: compose up, INSERT, grep with 0 and 1, docker kill, docker start, the lines “redo starts”, “redo done”, SELECT. At “zero” the file of the table is empty, at “one” the journal has the line. At “kill” the container goes dark. At “does each line again” the line goes from the journal into the table, green. At “deletes” the DELETE and its answer DELETE 1 stand in the terminal, the row leaves the table, and the table shows 1,000 rows.

1. Is this true? Emma starts a small Postgres in a container, with one thousand invented medicines.
2. She saves one more: magnesium, for a test person.
3. Then a small script counts the word on the disk. In the file of the table: zero.
4. In the journal: one. The new medicine is only there.
5. Now docker kill stops Postgres at once, and everything in its memory is gone.
6. She starts it again, and the log says redo: Postgres reads the journal, and does each line again.
7. She asks for the medicine, and it is there.
8. Then she deletes this test row, so one thousand rows are left.

### 13. What is a base copy?

**Picture:** The database desk-live at the left with its files: tables, index, journal. The terminal at the top. typed: docker exec desk-live pg_basebackup -D /base/monday -c fast. At “copies all files” the files go one after the other into a box “/base/monday” at the right, and a small doctor goes on writing at the left. At “index” the index goes too, with a tick. At “one moment” the box gets a clock with one time.

1. The journal saved one medicine. It has only the newest changes. For all lists, it needs a start.
2. The start is a copy of all files of the database. The command for it is pg_basebackup.
3. The app goes on during the copy. So some files are a little newer than others.
4. Postgres also copies the journal of these seconds, and with it the files fit together again.
5. The indexes are files too, so nobody must build them again.
6. This is called the base copy. But alone, it gives only one moment: the end of the copy.

### 14. The copy and the journal together

**Picture:** Calm and large, an example with small numbers. At the left the base copy “10:00: Ines Holm, no medicine”. At the right three lines of the journal with their time: 11:00 Iron, 12:00 Insulin, 15:00 Vitamin D for all (red). At “half past eleven” the first line goes into the copy, a green stop sign stands after it: result Iron. Back to the start. At “one second before three” two lines go in, the stop stands before the third: Iron, Insulin. At “called” the name “point in time recovery”.

1. Put the two together, in a small example. The copy is from ten o’clock, with no medicine for Ines.
2. The journal has three lines. At eleven: iron. At twelve: insulin. At three: the wrong command.
3. Each line in the journal has its time.
4. You want the lists of half past eleven? Take the copy, do line one, and stop.
5. You want one second before three? Do lines one and two, and stop before line three.
6. So a copy and a journal give you each moment after the copy.
7. This is called point in time recovery.

### 15. The journal needs a second place

**Picture:** The disk of desk-live with the journal in pieces, each “16 MB”. At “uses the old pieces again” the oldest piece gets a new text over the old one, red. Then a second place outside, the shelf “archive”, and each full piece goes there. Then the editor compose.yaml with the settings archive_mode=on and archive_command=test ! -f /archive/%f && cp %p /archive/%f; at “copies” cp lights up, at “never” test ! -f lights up. At “counts” a sign under the disk: “Failed: counted, then tried again”.

1. Where is the journal? On the disk of the live database, in pieces of sixteen megabytes.
2. Postgres uses the old pieces again. So after some time, the old lines are gone.
3. And if this disk breaks, the tables and the journal are gone together.
4. So Postgres must copy each full piece to a second place, before it uses the piece again.
5. This place is called the archive. In the real app, it is on a different computer.
6. One setting turns it on. The other one is the command that copies one piece.
7. It never writes over a piece that is there, because each piece is needed later.
8. If a copy fails, Postgres keeps the piece, counts the failure, and tries again.

### 16. One quiet evening

**Picture:** One piece of the journal as a glass, 16 MB. In the evening it has only three thin lines, and it does not go to the archive: red, “not in the archive”. At “sixty seconds” the setting archive_timeout=60 and a clock that goes around once; the glass closes, nearly empty, and goes to the shelf. At “price” 1,440 glasses for one day, “up to 23 GB a day”; at “ten seconds” “up to 138 GB”. Before it, at “four minutes”, the rest of the bar says “time to try again”.

1. One hole is still open. On a quiet evening, few doctors write, so a piece needs hours to get full.
2. Until then, the newest medicines are only on the live disk.
3. So Emma sets a third thing, the archive timeout, to sixty seconds.
4. When a piece has something new, Postgres now closes it after one minute, also when nearly empty.
5. So about one minute of work can be lost, and the limit of the doctors is five.
6. The other four minutes are for a copy that fails and must be tried again.
7. This has a price. Each piece needs its sixteen megabytes: up to twenty-three gigabytes in a day.
8. With ten seconds, it is six times as much. So she does not go lower.

### 17. Three new medicines

**Picture:** The terminal with the INSERT and then SELECT count(*), count(DISTINCT name): 1003 and 9. At the right three things: live (1,003), the base copy monday (1,000), the archive. The three papers Ines Holm Iron, Otto Lind Ibuprofen, Mila Berg Insulin go into live and into the journal, and not into the base copy.

1. The base copy is there, and the archive runs. Now the day goes on.
2. Emma saves three medicines: iron for Ines Holm, ibuprofen for Otto Lind, insulin for Mila Berg.
3. She counts two things: all rows, and the different names.
4. One thousand and three rows, with nine different medicines. She writes down both numbers.
5. The three new rows are not in the base copy. They are only in the journal.

### 18. What does WHERE do?

**Picture:** The three rows of the table, large. Above them the command, in two parts: UPDATE medicine SET name = 'Vitamin D' and WHERE patient = 'Otto Lind'. At “which rows” only the row of Otto Lind lights up, green. Then the second part goes away, and at “all rows” each row lights up, red. It says “what if”: nothing changes in the real table yet.

1. Then Otto Lind needs a different medicine: vitamin D in place of ibuprofen.
2. The command for a change is UPDATE. It names the table, the column and the new value.
3. The word WHERE says for which rows: here, only for the patient Otto Lind.
4. And if somebody forgets this last part? The command is still correct.
5. It now means: all rows. Postgres does not ask, and it gives no error.

### 19. She makes the accident again

**Picture:** The terminal. typed: docker exec desk-live psql -c "UPDATE medicine SET name = 'Vitamin D';" The answer UPDATE 1003, red. Then the count: 1003 and 1. At the right the table: each name turns to Vitamin D, in red. At “transaction” a frame around all rows with a number, 762.

1. In her small database, Emma makes the accident again: the UPDATE without its WHERE.
2. Postgres answers: UPDATE one thousand and three. She wanted one.
3. She counts again. All rows are there, but they have only one medicine.
4. So a count of the rows finds no fault. Only the different names show it.
5. Postgres saved all these rows as one change: all of them, or none.
6. Such a change is called a transaction, and it has a number.

### 20. The second copy is wrong too

**Picture:** Two cylinders: live, and “follower” beside it. A line joins them, and the lines of the journal go over it. The UPDATE goes over it too, and the follower turns red right after live. A small label “In a test: in less than 1 second”. At “dies” (green): live goes dark, and the follower works. At “not a backup” the follower with a red cross.

1. Practice Desk also has a follower: a second database that copies the first one all the time.
2. It gets each new line of the journal, and does it at once.
3. The wrong UPDATE goes the same way. In a test, the follower had it in less than one second.
4. So a follower helps when a computer breaks.
5. It does not help when a person makes a mistake. A follower is not a backup.

### 21. When did it happen?

**Picture:** The terminal: docker logs desk-live | grep UPDATE, and its one line. At “time” the time in the line gets a frame, 15:54:29.026. Below it a small line of time: the start of the second with a green stop sign, and 26 milliseconds later the UPDATE in red.

1. To go back, Emma needs the exact time. Her database also writes each UPDATE into its log.
2. This log is a text for people. The journal is only for Postgres.
3. She looks for the word UPDATE with grep, and finds one line.
4. The line has the time of the accident, also with the parts of a second.
5. She takes the start of this second, so the target is a moment before the UPDATE.
6. And she uses the clock of the database. The one on the wall can show a different time.

### 22. A second database beside it

**Picture:** At the left live, with a sign “do not touch”. At the right an empty container desk-second. The terminal: docker compose run --rm second cp -r /base/monday /restore/data, then ... touch /restore/data/recovery.signal. At “copy of the base copy” the box monday stays, and a copy goes into desk-second. At “empty file” a small flag recovery.signal stands on it.

1. Emma does not touch the live database. A wrong step there makes the damage larger.
2. She builds a second database beside it, in a container with the name desk second.
3. It gets a copy of the base copy. The base copy itself stays as it is, for the next try.
4. Then she makes one empty file with the name recovery.signal.
5. When Postgres sees this file at its start, it does the lines of the journal first.

### 23. Stop before the accident

**Picture:** The editor compose.yaml with the three settings of the service second, one at each sentence: restore_command=cp /archive/%f %p, recovery_target_time=${TARGET}, recovery_target_action=promote. Then the terminal. typed: TARGET="2026-12-28 15:54:29+00" docker compose up -d --wait second. Then the log, three lines: starting point-in-time recovery, recovery stopping before commit of transaction 762, archive recovery complete. In the picture the lines of the journal go into desk-second, the three medicines first, and a green stop sign stands before the red one.

1. Three settings tell it what to do.
2. The first one is the command that brings a piece back from the archive.
3. The second one is the time at which it must stop.
4. The third one says promote: after the stop, become a normal database.
5. She gives the time, and starts it. Plus zero zero means world time, with no shift for a country.
6. The log says: it stopped before transaction seven hundred and sixty-two, the wrong UPDATE.

### 24. Is everything there?

**Picture:** The terminal: the count in desk-second, 1003 and 9, green. Then the three newest rows: Iron, Ibuprofen, Insulin. Beside it the paper of step 17 with the two numbers, and a tick at each one. At the last sentence desk-live beside it, still 1003 and 1, red.

1. Now Emma counts in the second database.
2. One thousand and three rows, and nine different medicines. These are the two numbers from before.
3. She also looks at the newest rows: iron, ibuprofen, insulin. All three came out of the journal.
4. So the second database is at the moment before the accident.
5. But the app still uses the live one, and there each name is wrong.

### 25. Only one table goes back

**Picture:** Two cylinders. Live: the table medicine (red) and the table appointment with two new rows (green). desk-second: medicine (green), appointment empty. At “lost” a big arrow from second to live gets a red cross, and the two appointments under it. Then the good way: in desk-second a table medicine_good, it goes as the file good.sql into live, and stands there beside medicine. Terminal lines of the notes, step 25, two at a time.

1. Can the second database take the place of the live one? Look at the other tables first.
2. After the accident, two patients got an appointment. These two are only in the live database.
3. If Emma changes the full database, both appointments are lost.
4. So she copies the good medicines into a table of their own, with the name medicine_good.
5. A dump of this one table goes into the live database. For one table, a dump is quick.

### 26. The names go back to their rows

**Picture:** In live: medicine (red) at the left, medicine_good (green) at the right. Three rows large, joined by their number: 1034, 1035, 1036. At “same number” lines join them, and each name goes over: Iron, Ibuprofen, Insulin. Terminal: UPDATE medicine SET name = medicine_good.name FROM medicine_good WHERE medicine.id = medicine_good.id; the answer UPDATE 1003, now green. Then the count 1003 and 9, and the two appointments.

1. Now the wrong table and the good table stand side by side in the live database.
2. One UPDATE takes each name from the good table, for the row with the same number.
3. This time it has a WHERE, and it says exactly this: the two numbers are equal.
4. Postgres answers one thousand and three again, and now this is correct.
5. She counts: nine different medicines. And the two appointments are still there.

### 27. What makes the way back long?

**Picture:** Two rows of bars for the same ten million rows: the old way 70 s, the new way 5 s. Then the new way in two parts: “copy the files” and “do the journal”. At “journal” the second part grows with 1 million changed rows (5 s becomes 37 s), then with 2 million (95 s). At “each night” the second part gets short again. A note: “a Mac with 12 cores”.

1. For ten million rows, the old way needed seventy seconds, and the new way five.
2. Nobody writes the rows again, and nobody sorts the names. Postgres only copies the files.
3. The new way has two parts. The first one copies the files, so it grows with the database.
4. The second one does the journal. After one million changes, five seconds became thirty-seven.
5. So Emma makes a new base copy each night. Then the journal is never longer than one day.
6. She does not do it each hour, because each copy reads the full database again.
7. For her real database, the first test needs forty minutes. The limit is one hour.

### 28. A test that runs each week

**Picture:** The script restore-test.sh as four cards, one at each sentence: 1 “write a mark into live”, 2 “wait for the archive: 5 minutes at most”, 3 “build a second database: 1 hour at most”, 4 “look for the mark, count the rows”. Then the terminal. typed: ./restore-test.sh, and its line GREEN “GREEN 1003 medicines, the mark is there, 3 s”. A calendar with one tick for each week. Before the cards, why each week: “today: it works”, “tomorrow: the disk is full” (red), then two bars, no test 2 years (red) and a test each week 7 days (green).

1. A backup that works today can break tomorrow, for example when a disk is full.
2. With a test each week, such a fault hides for seven days at most, and not for two years.
3. Emma will not do this by hand each week. So she writes restore-test.sh, a script for it.
4. First it writes a mark into the live database: one row with the time.
5. Then it waits until this row is in the archive. This is the RPO: five minutes at most.
6. It builds a new database from the copy and the journal. This is the RTO: one hour at most.
7. At the end it looks for the mark, and counts the medicines.
8. Now green says much more: a database came back, with the newest row, in this time.

### 29. Red, with a reason

**Picture:** The shelf archive with its pieces. At “takes one piece” one of them goes away, an empty place. The terminal: ./restore-test.sh again, and the line RED “RED the mark is not there: a piece is missing”. In the picture: the base copy, the pieces before the hole (green), the hole (red), and the mark behind the hole. At “starts” the new database has a green lamp, and at “mark” the red cross. At the last sentence a phone with the alarm.

1. Does the test also find a fault? Emma takes one piece out of the archive, and starts it again.
2. The new database starts, and it gives no error.
3. But Postgres stopped at the hole, because it can only do the lines in their order.
4. The mark was behind the hole. So the test says red, and it says why: a piece is missing.
5. Then the script ends with the code one, and this code starts the alarm for a person.
6. She puts the piece back, and the test is green again.

### 30. When is a dump enough?

**Picture:** Three questions from top to bottom, and at the right of each one the answer: “a dump each night”, “base copy and archive”, “the backup of the cloud”. At the last sentence under all three the same green line: “bring it back, look at the clock”.

1. Do you need all this? Ask how much you may lose.
2. One day is no harm, and the database is small. Then a dump each night is enough.
3. You may lose only minutes. Then take a base copy and the journal.
4. Your database runs in a cloud. Then the cloud usually does both for you, and you choose the time.
5. In all three, bring one backup back, and look at the clock. Nobody else knows your numbers.

### 31. Dos and don’ts

**Picture:** Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.

1. Some rules keep the way back open.
2. Keep the copy and the archive on a different computer, because one broken disk can take all.
3. Look at the counter of failed copies, because Postgres goes on when the archive does not work.
4. Write the steps of the way back down, because on a bad day nobody remembers them.
5. Do not try the way back in the live database, because it still has good data.
6. Do not trust a follower as a backup, because it copies each mistake.
7. And do not trust a green sign before you know what it tested.

### 32. Three in the afternoon again

**Picture:** Clara at her desk, the page of Ines Holm with Iron in green. Beside it the line of time of steps 5 and 6: left of 15:00 a very short green piece “1 minute”, right of it a green piece “40 minutes” that ends before the limit “1 hour”. At “your turn” three lines, one at each sentence: the newest backup, beside the live one, the minutes. At the end the claim, large.

1. Look at the afternoon of Clara one more time.
2. The wrong command comes at three. Emma knows the way, and she knows the minutes before.
3. After forty minutes, Ines Holm has her iron again, and no appointment is lost.
4. Now it is your turn. Take the newest backup of one database.
5. Bring it back beside the live one, and write down the minutes.
6. A backup is good only after you bring a database back from it.
