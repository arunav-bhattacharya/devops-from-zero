# Scripts that you can trust: storyboard

**Claim:** A script that runs alone must bring its own settings, stop at the first error, and prove its result.

**The idea:** Zoe looks after the data of Bookshop. At night, cron starts her backup script without the folder of the export tool. The script goes on after the error and writes “backup done” for eleven nights, and the folder is empty. A recipe for a substitute cook shows the cure one time, in steps 6 and 7: write down the drawer, stop when a step fails, taste before you serve. After that, the story is only the work of Zoe: she makes the night at her desk, repairs the script part by part, copies the file to a second server, and restores it.

| Real thing | In the story |
|---|---|
| The script | The recipe |
| cron, which starts it at night | The substitute cook |
| PATH, the list of folders with tools | The drawers in which the cook looks |
| Strict mode | The rule: when a step fails, stop, and do not serve |
| The check of the file, and the restore | The cook tastes the soup before it goes out |

## Where the comparison stops

1. A cook sees that the pot is empty. A script sees nothing, only what you tell it to check. Step 7 says this.
2. Bookshop, the eleven nights, the 4,120 orders and the days in February are examples. The lab labs/shop-backup makes the orders.
3. Each terminal line comes from a real run (redo/brief/runs/d07) on two practice servers: containers with Ubuntu 24.04, cron and SSH. The run was on another day, so the day and the time of the files belong to the story. The words, the sizes and the codes are real.
4. The eleven nights in the log of the lab are eleven starts with a short PATH, one after the other. That cron itself shows the same fault is measured with a job for each minute.
5. Ann, Ben and Cem and their three orders are a small example. The file that loses an order, the small database and the signature are real runs (ground.log).
6. The database of the lab is SQLite, a database in one file, and shop-export is a small stand-in for the export tool of a large database.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Eleven times done |  | 41 s |
| 2 | One file, and a lost order |  | 35 s |
| 3 | One program keeps the list |  | 39 s |
| 4 | By hand, it works |  | 47 s |
| 5 | What is a script? |  | 32 s |
| 6 | A recipe for a substitute |  | 27 s |
| 7 | Stop, and taste |  | 27 s |
| 8 | What is cron? |  | 34 s |
| 9 | What is an environment variable? |  | 33 s |
| 10 | The folders of the day |  | 31 s |
| 11 | The folders of the night |  | 31 s |
| 12 | Zoe makes the night |  | 32 s |
| 13 | What is an exit code? |  | 31 s |
| 14 | Why the script said done |  | 31 s |
| 15 | What is strict mode? |  | 32 s |
| 16 | The other two parts |  | 35 s |
| 17 | The script brings its own PATH |  | 32 s |
| 18 | First the new file, then the old one |  | 39 s |
| 19 | The error must stay in the log |  | 45 s |
| 20 | What is an SSH key? |  | 44 s |
| 21 | How do you prove a name? |  | 51 s |
| 22 | The archive learns the key |  | 28 s |
| 23 | A key for one job only |  | 37 s |
| 24 | Only a restore is a proof |  | 35 s |
| 25 | When is something simpler enough? |  | 30 s |
| 26 | Dos and don’ts |  | 34 s |
| 27 | The twelfth night, and your turn |  | 37 s |

Total: about 15:46.

### 1. Eleven times done

**Picture:** Zoe (zoe-night) at her desk at home, dark window, with her laptop. The screen is a dark terminal on the server bookshop. At “empty” the command ls -l /srv/backup and its output “total 0”. At “eleven nights” the log: eleven lines “backup done”, one after the other. At “eleven days old” a card of the old disk with “11 days old”; beside it eleven small days go grey: the orders of these days are gone. At “did not find” the panel: a key cabinet with ten hooks in two rows, one for each folder of the PATH. The label says “night shift”. Nine hooks have a key. Red: the empty hook “/opt/bookshop/bin”. Signs: Expected “A backup each night” (green), Wrong “An empty folder” (red). At the title: the hook “/opt/bookshop/bin” has its key, in green. A small list beside it shows “shop.dump 212434”.

1. Tonight the program that keeps the orders of your bookshop breaks, so you need the backup.
2. Zoe opens the backup folder, and it is empty.
3. But the log of the backup script says backup done, eleven nights in a row.
4. The last good copy is on an old disk. It is eleven days old, so all newer orders are gone.
5. Each night, the script did not find its export tool. But it went on, and it wrote done.
6. A script is a file of commands that a computer runs alone, even when you sleep.
7. In this video, you write a script that stops at an error, runs at night, and copies its backup.

### 2. One file, and a lost order

**Picture:** At the top the big question “What broke?”, then a very small shop. Large in the middle at the top: the file orders.csv as a paper with one line, “Ann, The Last Tram, paid”. At “Two programs” two cards below it: at the left “The website” (Ben buys), at the right “The app” (Cem buys). Each one gets its own copy of the file: a paper with the line of Ann. At “adds Ben” the left copy gets the line “Ben, Small Boats, not paid”; at “saves” it flies up and is the file now: Ann, Ben. At “old text” the right copy still has only Ann (blue). At “adds Cem” it gets the line “Cem, A Map of Rain, paid”; at “saves” it flies up: Ann, Cem. At “gone” the place of Ben is empty, red. At the last sentence “No error message” and “One order is lost”.

1. What broke tonight? To see it, start with a very small shop.
2. It writes its orders into a file, with one line for each order. Ann has the first line.
3. Now Ben and Cem buy at the same moment. Two programs open the file, and each one sees only Ann.
4. The first program adds Ben, and saves the file.
5. The second one still has the old text. It adds Cem, and saves the file too. So Ben is gone.
6. No program had an error. But the shop lost one order, and nobody knows it.

### 3. One program keeps the list

**Picture:** The same two programs, the website at the left top and the app at the left bottom. In the middle one new program, at the right the list with its three places. At “one program” the ways of the two programs to the list go away; both ways go to the program in the middle now. At “Ben” the order of Ben goes in and becomes a row; at “Cem” the next one. Three rows: Ann, Ben, Cem. At “not paid” a question comes in as a card: “Which order is not paid?” The program goes over the column “paid”: yes, no, yes. At “one answer” the card “Ben, Small Boats” goes out, green. At “database” the program in the middle gets the sign of a database and its name. At “table” the list gets the name orders, at “row” one row is marked. At “thousands” the table grows (many pale rows). At the last sentence the database goes red, “Broken tonight”, and at “copy” a file stands beside it in a different place: “The backup”.

1. The cure: only one program may write the list. All others must ask it.
2. It takes the order of Ben, and then the order of Cem. Now nobody gets lost.
3. It also answers questions. Which order is not paid? It looks at three orders, and says: Ben.
4. A program that keeps lists and answers questions about them is a database.
5. One such list is a table, and each order is one row of it.
6. The table of Bookshop has thousands of orders. With no database, the shop must close.
7. This database broke tonight. Only a copy in a different place brings the orders back: the backup.

### 4. By hand, it works

**Picture:** Zoe at the left, the terminal large at the right, folder ~. A small clock: 22:00. At “old copy” a card “shop.db, 11 days old” goes into the shop, and the page of the shop is open again. At “cat” the command cat backup.log with eleven lines “backup done” (show them small, or the first three and the last one with a counter 11). At “folder” ls -l /srv/backup with “total 0”. At “by hand” ./backup.sh with “backup done”. At “shop dump” ls -l /srv/backup with the line “-rw-rw-r-- 1 zoe zoe 212434 Feb 3 22:10 shop.dump”, green. At “byte” one letter in one box, then a book with “212,434 letters, about 100 pages”. At “megabyte” and “gigabyte” two cards: 1,000,000 bytes, and 1,000 megabytes. At the last sentence two cards: “Zoe starts it” with a green tick, “the night starts it” with a red cross.

1. Zoe looks after the database of Bookshop, an online shop for books.
2. She loads the old copy, and the shop is open again. Now she looks for the reason.
3. With cat, she reads the log. Eleven lines, and each one says backup done.
4. But the folder for the backups has no file.
5. By hand, she starts the script backup.sh in her folder.
6. It works. Now the file shop.dump is there, with more than two hundred thousand bytes.
7. A byte is the space for one letter, so this is as long as a book of one hundred pages.
8. One million bytes are a megabyte, and one thousand megabytes are a gigabyte.
9. So the script works when Zoe starts it, and it fails when the night starts it.

### 5. What is a script?

**Picture:** An editor with the file backup.sh, five lines: #!/bin/bash, cd /srv/backup, rm -f shop.dump, shop-export shop.dump, echo "backup done". Each line gets its mark at its sentence. At the right the folder /srv/backup as a small box: at “deletes” the old file goes out, at “shop export” the new file shop.dump comes in. At the last sentence the line echo is large, with an open question “after the tool, or because of the tool?”.

1. A script is a text file with commands. You write the work one time and start it many times.
2. The first line says which program reads the file. Here it is bash, the shell.
3. Then the script goes into the folder for the backups.
4. It deletes the old backup.
5. The tool shop-export takes all orders from the database, and writes a new file, shop.dump.
6. And the last line writes backup done.
7. This line does not look at the file. It only comes last.

### 6. A recipe for a substitute

**Picture:** Soft 3D: the kitchen of a small restaurant, with a stove, a pot of soup and a wall of drawers. The regular cook goes to one drawer without a look at the recipe. At “substitute” this cook goes out and another cook comes in, with a recipe on paper in the hand. At “large spoon” the finger is on this line of the recipe. At “which drawer” the eyes go over ten drawers that all look the same. At “names the drawer” one line comes on the paper: “drawer 1”, and this drawer opens, with the spoon in it.

1. Think of a cook in a small restaurant. This cook knows each drawer of the kitchen.
2. One evening, a substitute comes, who does not know this kitchen and has only a recipe.
3. The recipe says: take the large spoon. But in which drawer is it?
4. The regular cook did not write this down, because for a regular cook it is clear.
5. So a good recipe for a substitute also names the drawer.

### 7. Stop, and taste

**Picture:** The same kitchen. The recipe gets two lines at the foot: “A step fails? Stop.” and “Taste it before it goes out.” At “stop” the substitute stands with a raised hand at the stove, and the plates stay empty. At “taste” a spoon goes from the pot to the mouth. At “A script” the paper turns into the file backup.sh, flat, for one moment. At “the pot is empty” the cook looks into an empty pot and is surprised. At “sees nothing” the flat file writes “done” beside the same empty pot.

1. The recipe needs two more rules.
2. When a step fails, stop, and do not serve the soup.
3. And at the end, taste it before it goes out to the guests.
4. A script is such a recipe, and at night a substitute starts it.
5. This picture stops at one point: a cook sees that the pot is empty.
6. A script sees nothing, only what you tell it to check.

### 8. What is cron?

**Picture:** The big word “cron” with a clock. Then the terminal: crontab -l with its line “0 2 * * * /home/zoe/backup.sh >> /home/zoe/backup.log”. Below it the line again, large and in parts: 0 | 2 | * | * | * | the command | >> the log. At “minute, hour” the five places get their names. At “two in the morning” the clock goes to 02:00. At “command” and “log” the two other parts get their mark. At “substitute” one small flat sign of the cook beside cron, and an empty chair at the desk of Zoe.

1. Who starts the script at night? cron, a program on the server that starts jobs at fixed times.
2. Each user can have a timetable for it, the crontab. Crontab minus L shows it.
3. One line is one job. First come five places: minute, hour, day, month, and day of the week.
4. Zero and two mean two in the morning. The three stars mean each day.
5. Then comes the command, and its output goes into the log.
6. So cron is the substitute. It starts the script, and nobody sits at the screen.

### 9. What is an environment variable?

**Picture:** At the left the program that starts (the shell of Zoe), at the right the program that it starts (backup.sh). At “list of settings” a list goes from the left to the right: a copy, the first list stays. Lines of the list: SHELL=/bin/bash, HOME=/home/zoe, LOGNAME=zoe. At “name and a value” the line HOME is large: name, =, value. At “env” the terminal with env (its first four lines: SHELL=/bin/bash, PWD=/home/zoe, LOGNAME=zoe, HOME=/home/zoe). At “own copy” a value changes in the right list, and the left list does not change. At the end two starts, one above the other: Zoe with a long list, cron with a short list that has a question mark.

1. Now the question of the drawers. What does a program know when it starts?
2. It gets a list of settings from the program that starts it.
3. Each setting has a name and a value. This is an environment variable, and env shows them all.
4. HOME, for example, is the folder of the user: /home/zoe.
5. Each program gets its own copy of the list, so two starts can have two different lists.
6. By hand, the script gets the list of Zoe. At night, it gets the list of cron.

### 10. The folders of the day

**Picture:** The terminal: echo $PATH with its output (one long line, wrapped): /opt/bookshop/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/snap/bin. At “ten folders” the line falls apart into the ten hooks of the key cabinet, label “day shift”, each hook with its key. At “first one” the hook /opt/bookshop/bin is blue. At “which” the command which shop-export with /opt/bookshop/bin/shop-export. At “each login” a small file “bookshop.sh” hangs the key on the hook while Zoe signs in. At “cron” no such hand comes.

1. One of these variables is PATH: the folders in which the shell looks for a program.
2. Echo, a dollar sign and the name: this shows the value.
3. Zoe has ten folders, with a colon between them.
4. The first one belongs to the company. Bookshop keeps its own tools there.
5. With the command which, she sees it: the export tool is in this folder.
6. When Zoe signs in, a file of the company adds this folder. cron does not read that file.

### 11. The folders of the night

**Picture:** The editor with the crontab: below the old line a new one, “* * * * * env > /home/zoe/night.txt”. A clock goes on by one minute. Then the terminal: cat night.txt with six lines (see the notes); the line PATH is large. At “nine folders” the key cabinet again, label “night shift”: nine keys, and the hook /opt/bookshop/bin is empty, red. At “Debian” a second, small cabinet with only two keys: /usr/bin and /bin. At “deletes” the test line goes out of the crontab.

1. Which folders does cron give? Zoe does not guess. She asks cron.
2. For one minute, she adds a test line: five stars, and env goes into the file night.txt.
3. Then she reads the file. It has only six settings.
4. PATH has nine folders here. The folder of the company is not one of them.
5. A different system can give less. On Debian, cron gives only two folders.
6. Zoe deletes the test line. Now she knows which folder is missing at night.

### 12. Zoe makes the night

**Picture:** The terminal, large. typed: env -i PATH=/usr/bin:/bin ./backup.sh. While it comes, its parts get names: env -i = “an empty list”, PATH=... = “two folders”, ./backup.sh = “the script”. Output: “./backup.sh: line 4: shop-export: command not found” (red), then “backup done”. Then ls -l /srv/backup with “total 0”. At “deleted the old file” the box of the folder: shop.dump goes out, and nothing comes in.

1. Now she can make the night at her desk, and she does not wait until two in the morning.
2. Env minus I starts a program with an empty list of settings.
3. Then she gives it one setting, a PATH with only two folders, and the name of the script.
4. And now the error is on her screen: shop-export, command not found.
5. One line below it, the script says backup done.
6. The folder is empty again. The script deleted the old file, and no new one came.

### 13. What is an exit code?

**Picture:** The big words “exit code”. A program window goes out at the right and leaves a small number: 0 green “good”, each other number red “error”. Then the terminal: ls /srv/backup/shop.dump with “ls: cannot access '/srv/backup/shop.dump': No such file or directory”; echo $? with 2. Cleared. Then env -i PATH=/usr/bin:/bin ./backup.sh with its two lines; echo $? with 0. At “all is good” the 0 gets a red cross: it is a false 0.

1. When a program ends, it gives a number back. This is the exit code.
2. Zero means good, and each other number means an error.
3. A dollar sign and a question mark show the code of the last command.
4. Zoe asks for the file that is not there. ls gives an error, and its code is two.
5. Now she makes the night again, and asks for the code of the script. It is zero.
6. So the script tells the world that all is good.

### 14. Why the script said done

**Picture:** The five lines of backup.sh, large, each with a place for its exit code at the right. A light goes down from line to line. cd: 0, rm: 0, shop-export: 127 red, with the message; the light goes on; echo: 0. At “last line” the 0 of the last line goes down to a box “code of the script: 0”, and the 127 becomes grey. At the end “done” = “I came to the end”.

1. How can this be zero? Bash runs the lines one after the other.
2. It does not find the export tool. This line has the code one hundred and twenty-seven.
3. Bash writes the message, and then it goes on with the next line.
4. Echo writes backup done. This works, so its code is zero.
5. And the code of the last line is the code of the script. The error is lost.
6. So done had only one meaning: the script came to its end.

### 15. What is strict mode?

**Picture:** The editor with backup.sh. typed, as line 2: set -euo pipefail. At “letter e” the e is blue. Then the terminal: env -i PATH=/usr/bin:/bin ./backup.sh with only one line, “./backup.sh: line 5: shop-export: command not found”; echo $? with 127. At “no done” an empty place below the message, green. At “recipe” the first rule of the paper, small and flat: “A step fails? Stop.”

1. Bash can also stop at an error. One line at the top asks for it: strict mode.
2. Zoe writes it below the first line: set, minus E U O, pipefail.
3. The letter E is for error. The script stops at the first command that fails.
4. She makes the night again. The error comes, and no done comes after it.
5. The code is one hundred and twenty-seven now. It means: command not found.
6. This is the rule of the recipe: when a step fails, stop.

### 16. The other two parts

**Picture:** The line set -euo pipefail, large, stays at the top. At “letter U” the u is blue. Below: echo "folder: $FOLDR" two times: without u the output “folder: ” with an empty place, red; with u “FOLDR: unbound variable”, green tick for “stops”. Then these two go, and at “Pipefail” the word pipefail is blue. A pipe with two tools: shop-exprt | sort. At “is not found” the first tool is red, 127. sort is green, 0. At “code is zero” the result 0, false. At “With pipefail” the result changes to 127.

1. The other two parts find errors that make even less noise.
2. The letter U is for unset, a variable with no value. Here, the name FOLDER is wrong by one letter.
3. Without U, bash puts nothing in this place and goes on. With U, it stops and shows the name.
4. Pipefail is for a pipe. Normally, only the last tool gives the exit code.
5. Here, the first tool is not found. But sort works, with no lines, so the code is zero.
6. With pipefail, one error in the pipe is an error of the full line.

### 17. The script brings its own PATH

**Picture:** The editor with backup.sh. At “into the script” a third line comes: export PATH=/opt/bookshop/bin:/usr/bin:/bin. The three folders get their names: company, system, system. At “export” an arrow from the script to shop-export with the list. Then the terminal: env -i PATH=/usr/bin:/bin ./backup.sh with “backup done”; ls -l /srv/backup with “-rw-rw-r-- 1 zoe zoe 212434 Feb 3 22:31 shop.dump”, green. At “does not matter” three hands at one script: Zoe, cron, a colleague.

1. The script stops now. But Zoe does not only want an error, she wants a backup.
2. So she writes the drawers into the recipe. The PATH now stands in the script.
3. It has three folders: the tools of the company, and two of the system.
4. The word export gives this list to each program that the script starts.
5. She makes the night again. Now the file is there, and backup done is true.
6. It does not matter who starts this script: Zoe, cron or a colleague.

### 18. First the new file, then the old one

**Picture:** The editor with the script. The line rm -f shop.dump gets a red mark. The box of the folder at the right: the old file goes, the export fails, the box is empty. At “changes the order” the lines change: shop-export shop.new, test -s shop.new, mv shop.new shop.dump. The box again, from the start: shop.dump (old) stays, shop.new comes in beside it. At “test” a tick on shop.new, “there, and not empty”. At “If not” a short other way: shop.new is empty, red, and the old shop.dump is still there, green. At “mv” the new file gets the name shop.dump and takes the place.

1. One line is still dangerous. The script deletes the old backup before it has a new one.
2. If the export fails, the script stops, and then you have no backup at all.
3. So Zoe changes the order. The tool now writes into a file with a new name, shop.new.
4. Then comes the proof. Test minus S asks: is the file there, and is it not empty?
5. If not, the script stops at this point, and the old backup stays.
6. Only after the test, mv gives the new file the name of the old one, and replaces it.
7. This is the spoon of soup before it goes out.

### 19. The error must stay in the log

**Picture:** backup.sh with two ways out: the upper pipe “output” goes into backup.log (eleven lines “done”). The lower pipe “error output” goes to cron, to an envelope, and then into a bin. The line of the journal below it, small: “(CRON) info (No MTA installed, discarding output)”. Then the terminal: crontab -l with the new line “0 2 * * * /home/zoe/backup.sh >> /home/zoe/backup.log 2>&1”; the end 2>&1 is blue. At “number one” and “number two” the two pipes get their numbers. At “same place” the lower pipe turns and goes into the log too, green. At “and sign” the end of the line comes large, in its three parts: 2, >, &1, each with its meaning. At “bad night” one line in the log: “/home/zoe/backup.sh: line 5: shop-export: command not found”. At “read it” an eye, and at “alarm” a bell, grey.

1. But why did nobody see the error for eleven nights?
2. A program has two ways out: the output and the error output.
3. The crontab sends only the output into the log, so only the word done arrived there.
4. cron sends the rest by mail. This server has no mail program, so cron throws it away.
5. The output has the number one, and the error output has the number two.
6. So Zoe adds: two, greater than, and, one. This sends number two to the same place as number one.
7. The and sign means: one is a way out here, and not the name of a file.
8. So a bad night leaves its reason. But somebody must read it, or an alarm must do this.

### 20. What is an SSH key?

**Picture:** Two racks: bookshop at the left with the shop and the backup, archive at the right, empty. At “both are gone” the left rack goes grey with everything in it, then it comes back. At “SSH” a closed tube between the two racks. At “nobody types” a password field with an empty chair and 02:00. Then the terminal: typed: ssh-keygen -t ed25519 -f ~/.ssh/backup_key; the two questions “Enter passphrase (empty for no passphrase):” and “Enter same passphrase again:” with nothing typed. Then two cards: backup_key (private, stays on bookshop) and backup_key.pub (public, may go out). A key in this film is two flat cards that belong together, not a metal key: the cabinet has the metal keys.

1. The backup is on the same server as the shop. If this server is lost, both are gone.
2. So a copy must go to a second server, with the name archive.
3. The way is SSH: a shell on a different server, through a line that nobody else can read.
4. SSH can ask for a password. But at two in the morning, nobody is there to type it.
5. So Zoe makes a key with ssh-keygen. A key has two parts, in two files.
6. The private part stays here. The public part has the ending .pub, and it may go to other servers.
7. A passphrase is a password for the key file itself.
8. This key gets none, because cron cannot type one.

### 21. How do you prove a name?

**Picture:** At the left Zoe with her private card, at the right the archive with the public card. In the middle the text “I am Zoe”. At “stranger” a second person at the left, grey, sends the same text “I am Zoe”: the archive has a question mark. At “password” the password goes away as a card: “You give it away”. At “calculates” the text and the private card go into one box, and a long number comes out: 81 5f 2c ... (the real one is in the notes). At “fit” the archive holds the text, the number and the public card: green, “They fit”. At “change” the last letter of the text changes, Zoe to Zoa, red letter; the number is the same; the sign goes red: “They do not fit”. At “signature” the number gets its name. At “only the private part” two rows: Private part: makes a signature, checks. Public part: makes none, only checks. At the last sentence a small note: “Everybody can read the text”.

1. Zoe sends a text to the archive: I am Zoe. But a stranger can send the same text.
2. A password proves more, but it is a secret that you give to the other side each time.
3. The private part never goes out. It calculates a long number from the text and its own secret.
4. The archive has the text, the number and the public part. It calculates too, and says: they fit.
5. Now change one letter of the text. The same number does not fit any more.
6. This number is a signature. It proves two things: who signed, and that the text is still the same.
7. The public part only checks. Nobody can make a signature with it, so each person may have it.
8. But a signature hides nothing. And if a thief gets the private part, the thief can sign too.

### 22. The archive learns the key

**Picture:** Two racks again. At “list” the archive has a paper “authorized_keys”, empty. The terminal: ssh-copy-id -i ~/.ssh/backup_key.pub copies@archive, then “copies@archive's password:” and “Number of key(s) added: 1”. The public card goes over the line and lies on the list. At “signs” the private card stays at the left and puts a signature on a new text; the text goes to the right; at “checks” the public card at the right gives it a green tick. Cleared. ssh -i ~/.ssh/backup_key copies@archive hostname with the output “archive”.

1. How does the archive know this key? It has a list of permitted keys.
2. ssh-copy-id puts the public part on this list. For this, Zoe types a password one last time.
3. At each login, the private part signs a new text.
4. The archive checks the signature with the public part.
5. The private part itself never goes over the line.
6. Zoe tests it with a small command, hostname. The answer comes with no password: archive.

### 23. A key for one job only

**Picture:** At “copies this file” a second hand copies the card backup_key, red. Then the list on the archive, large, one line in parts: restrict,command="internal-sftp" | ssh-ed25519 AAAA... . At “limit” the first part comes in front, blue. The terminal: ssh -i ~/.ssh/backup_key copies@archive hostname with “This service allows sftp connections only.”, green. Then the editor with backup.sh, complete (nine lines and one empty line, see the notes); the new line scp -i ~/.ssh/backup_key shop.dump copies@archive: is blue. Then env -i PATH=/usr/bin:/bin ./backup.sh with “backup done”, and shop.dump stands in the two racks.

1. A key with no passphrase is a risk. A person who copies this file can use it.
2. So the key gets a limit. On the archive, Zoe writes it into the list, in front of the key.
3. The word restrict takes the extra rights away. The command permits only the transfer of files.
4. The same test now gets a refusal: only SFTP is permitted. This is how SSH transfers files.
5. The script gets its last step, scp. It copies the file to the archive with this key.
6. She makes the night one more time, and now the file is on two servers.

### 24. Only a restore is a proof

**Picture:** The terminal. scp -i ~/.ssh/backup_key copies@archive:shop.dump copy.dump (no output). At “test database” sqlite3 test.db < copy.dump (no output): a second, small database comes beside the real one, name test.db. Cleared. sqlite3 test.db 'SELECT count(*) FROM orders' with 4120. Then sqlite3 /srv/shop/shop.db 'SELECT count(*) FROM orders' with 4120. The two numbers stand side by side, green, “the same”. At “no orders” a second file: wrong.dump, 52 bytes, test -s: green tick; its database: 0 tables, red.

1. Is this file a backup? It is one only if you can read it.
2. So Zoe takes the copy back from the archive.
3. She makes a new test database from it, beside the real one.
4. She asks it a question in SQL, the language for databases: how many rows has the table orders?
5. Four thousand one hundred and twenty. The shop has the same number.
6. So this copy can bring the shop back.
7. A file can have a size, and still have no orders in it. Only a restore shows you this.

### 25. When is something simpler enough?

**Picture:** Four cases from top to bottom, with the answer at the right. “Database in a cloud”: a cloud with its own backup, and a small tick “restore it one time”. “Job on a server, for other people”: service and timer of systemd. “A short list of commands”: backup.sh with set -euo pipefail. “Hundreds of lines”: the sign of Python with a test tick.

1. Do you need a script of your own? Look for a ready tool first.
2. A cloud company runs your database on its computers. Then its backup is enough, but restore it.
3. Other people need the job, and it runs on Linux. Then a systemd timer also keeps its log.
4. You have a short list of commands. Then a script with strict mode is right.
5. Your script grows to hundreds of lines. Then take a language such as Python, and write tests.

### 26. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. Each one comes at its sentence. Small code in the text: env -i, set -euo pipefail, test -s, rm, 2>&1, backup_key.

1. Some rules make a night job honest.
2. Test the script with an empty list of settings, because cron does not have yours.
3. Put strict mode at the top, because bash goes on after an error.
4. Check the result, because an exit code does not know what is in the file.
5. Do not delete the old backup first, because the new one can fail.
6. Do not lose the error output, because it has the reason.
7. Do not use one key for all jobs, because a stolen key then opens all of them.

### 27. The twelfth night, and your turn

**Picture:** The desk of Zoe at night, dark, the chair is empty; the clock goes to 02:00. cron starts backup.sh. The key cabinet: the script itself hangs the key on the hook /opt/bookshop/bin, green. Then shop.new, a tick, shop.dump, and the copy goes to the archive. At “In the morning” light in the window, and the log with a twelfth line “backup done”, green. The list: “-rw-rw-r-- 1 zoe zoe 212434 Feb 4 02:00 shop.dump”. At the claim three words come: settings, stop, proof. At the end the task for the viewer, large: env -i PATH=/usr/bin:/bin ./your-script.sh

1. It is the twelfth night, two in the morning. Zoe is asleep.
2. cron starts the script with its nine folders, but now the script brings its own list.
3. The new file comes, the test says yes, and a copy goes to the archive.
4. In the morning, the log says backup done for the twelfth time. This time, it is true.
5. A script that runs alone must bring its settings, stop at an error, and prove its result.
6. Now take one of your own scripts that a timetable starts. Start it with env minus I.
7. Does it still work?
