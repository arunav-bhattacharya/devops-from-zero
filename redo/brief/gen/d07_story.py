"""Writes videos/story/d07/story.json, the script of the film of d07. Run: python3 redo/brief/gen/d07_story.py"""
import json, pathlib
OUT = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d07/story.json"


def s(title, picture, more, *lines, **k):
    d = {"title": title, **k, "picture": " ".join(picture.split()), "lines": list(lines)}
    if more: d["more"] = more
    return d


STEPS = [
 s("Eleven times done", """Zoe (zoe-night) at her desk at home, dark window, with her laptop. The screen is a dark terminal on the server bookshop.
   At “empty” the command ls -l /srv/backup and its output “total 0”. At “eleven nights” the log: eleven lines “backup done”, one after the other.
   At “eleven days old” a card of the old disk with “11 days old”; beside it eleven small days go grey: the orders of these days are gone.
   At “did not find” the panel: a key cabinet with ten hooks in two rows, one for each folder of the PATH. The label says “night shift”. Nine hooks have a key.
   Red: the empty hook “/opt/bookshop/bin”. Signs: Expected “A backup each night” (green), Wrong “An empty folder” (red).
   At the title: the hook “/opt/bookshop/bin” has its key, in green. A small list beside it shows “shop.dump  212434”.""", {"2": 0.4, "4": 0.4},
   "Tonight the program that keeps the orders of your bookshop breaks, so you need the backup.",
   "Zoe opens the backup folder, and it is empty.",
   "But the log of the backup script says backup done, eleven nights in a row.",
   "The last good copy is on an old disk. It is eleven days old, so all newer orders are gone.",
   "Each night, the script did not find its export tool. But it went on, and it wrote done.",
   "A script is a file of commands that a computer runs alone, even when you sleep.",
   "In this video, you write a script that stops at an error, runs at night, and copies its backup.",
   open={"problem": "At night, a backup script does not find its export tool, goes on, and writes “backup done” for eleven nights.",
         "topic": "Scripts that you can trust: a file of commands that runs alone",
         "promise": "You write a script that stops at an error, runs at night, and copies its backup."}),
 s("One file, and a lost order", """At the top the big question “What broke?”, then a very small shop. Large in the middle at the top: the file orders.csv as a paper with one line, “Ann, The Last Tram, paid”.
   At “Two programs” two cards below it: at the left “The website” (Ben buys), at the right “The app” (Cem buys). Each one gets its own copy of the file: a paper with the line of Ann.
   At “adds Ben” the left copy gets the line “Ben, Small Boats, not paid”; at “saves” it flies up and is the file now: Ann, Ben.
   At “old text” the right copy still has only Ann (blue). At “adds Cem” it gets the line “Cem, A Map of Rain, paid”; at “saves” it flies up: Ann, Cem. At “gone” the place of Ben is empty, red.
   At the last sentence “No error message” and “One order is lost”.""", {"1": 0.5, "2": 0.5, "3": 0.6, "4": 0.5, "5": 0.8},
   "What broke tonight? To see it, start with a very small shop.",
   "It writes its orders into a file, with one line for each order. Ann has the first line.",
   "Now Ben and Cem buy at the same moment. Two programs open the file, and each one sees only Ann.",
   "The first program adds Ben, and saves the file.",
   "The second one still has the old text. It adds Cem, and saves the file too. So Ben is gone.",
   "No program had an error. But the shop lost one order, and nobody knows it."),
 s("One program keeps the list", """The same two programs, the website at the left top and the app at the left bottom. In the middle one new program, at the right the list with its three places.
   At “one program” the ways of the two programs to the list go away; both ways go to the program in the middle now. At “Ben” the order of Ben goes in and becomes a row; at “Cem” the next one. Three rows: Ann, Ben, Cem.
   At “not paid” a question comes in as a card: “Which order is not paid?” The program goes over the column “paid”: yes, no, yes. At “one answer” the card “Ben, Small Boats” goes out, green.
   At “database” the program in the middle gets the sign of a database and its name. At “table” the list gets the name orders, at “row” one row is marked.
   At “thousands” the table grows (many pale rows). At the last sentence the database goes red, “Broken tonight”, and at “copy” a file stands beside it in a different place: “The backup”.""", {"1": 0.6, "2": 0.5, "3": 0.8, "4": 0.8, "5": 0.5, "6": 0.5},
   "The cure: only one program may write the list. All others must ask it.",
   "It takes the order of Ben, and then the order of Cem. Now nobody gets lost.",
   "It also answers questions. Which order is not paid? It looks at three orders, and says: Ben.",
   "A program that keeps lists and answers questions about them is a database.",
   "One such list is a table, and each order is one row of it.",
   "The table of Bookshop has thousands of orders. With no database, the shop must close.",
   "This database broke tonight. Only a copy in a different place brings the orders back: the backup."),
 s("By hand, it works", """Zoe at the left, the terminal large at the right, folder ~. A small clock: 22:00. At “old copy” a card “shop.db, 11 days old” goes into the shop, and the page of the shop is open again.
   At “cat” the command cat backup.log with eleven lines “backup done” (show them small, or the first three and the last one with a counter 11). At “folder” ls -l /srv/backup with “total 0”.
   At “by hand” ./backup.sh with “backup done”. At “shop dump” ls -l /srv/backup with the line “-rw-rw-r-- 1 zoe zoe 212434 Feb  3 22:10 shop.dump”, green.
   At “byte” one letter in one box, then a book with “212,434 letters, about 100 pages”. At “megabyte” and “gigabyte” two cards: 1,000,000 bytes, and 1,000 megabytes.
   At the last sentence two cards: “Zoe starts it” with a green tick, “the night starts it” with a red cross.""", {"3": 0.5, "4": 0.4, "5": 0.6, "6": 0.5, "7": 0.5, "8": 0.6},
   "Zoe looks after the database of Bookshop, an online shop for books.",
   "She loads the old copy, and the shop is open again. Now she looks for the reason.",
   "With cat, she reads the log. Eleven lines, and each one says backup done.",
   "But the folder for the backups has no file.",
   "By hand, she starts the script backup.sh in her folder.",
   "It works. Now the file shop.dump is there, with more than two hundred thousand bytes.",
   "A byte is the space for one letter, so this is as long as a book of one hundred pages.",
   "One million bytes are a megabyte, and one thousand megabytes are a gigabyte.",
   "So the script works when Zoe starts it, and it fails when the night starts it."),
 s("What is a script?", """An editor with the file backup.sh, five lines: #!/bin/bash, cd /srv/backup, rm -f shop.dump, shop-export shop.dump, echo "backup done". Each line gets its mark at its sentence.
   At the right the folder /srv/backup as a small box: at “deletes” the old file goes out, at “shop export” the new file shop.dump comes in.
   At the last sentence the line echo is large, with an open question “after the tool, or because of the tool?”.""", {"1": 0.5, "2": 0.5, "4": 0.4, "5": 0.5, "6": 0.4},
   "A script is a text file with commands. You write the work one time and start it many times.",
   "The first line says which program reads the file. Here it is bash, the shell.",
   "Then the script goes into the folder for the backups.",
   "It deletes the old backup.",
   "The tool shop-export takes all orders from the database, and writes a new file, shop.dump.",
   "And the last line writes backup done.",
   "This line does not look at the file. It only comes last."),
 s("A recipe for a substitute", """Soft 3D: the kitchen of a small restaurant, with a stove, a pot of soup and a wall of drawers. The regular cook goes to one drawer without a look at the recipe.
   At “substitute” this cook goes out and another cook comes in, with a recipe on paper in the hand. At “large spoon” the finger is on this line of the recipe. At “which drawer” the eyes go over ten drawers that all look the same.
   At “names the drawer” one line comes on the paper: “drawer 1”, and this drawer opens, with the spoon in it.""", {"2": 0.5, "3": 0.6},
   "Think of a cook in a small restaurant. This cook knows each drawer of the kitchen.",
   "One evening, a substitute comes, who does not know this kitchen and has only a recipe.",
   "The recipe says: take the large spoon. But in which drawer is it?",
   "The regular cook did not write this down, because for a regular cook it is clear.",
   "So a good recipe for a substitute also names the drawer."),
 s("Stop, and taste", """The same kitchen. The recipe gets two lines at the foot: “A step fails? Stop.” and “Taste it before it goes out.” At “stop” the substitute stands with a raised hand at the stove, and the plates stay empty. At “taste” a spoon goes from the pot to the mouth.
   At “A script” the paper turns into the file backup.sh, flat, for one moment. At “the pot is empty” the cook looks into an empty pot and is surprised. At “sees nothing” the flat file writes “done” beside the same empty pot.""", {"2": 0.4, "3": 0.5, "4": 0.4},
   "The recipe needs two more rules.",
   "When a step fails, stop, and do not serve the soup.",
   "And at the end, taste it before it goes out to the guests.",
   "A script is such a recipe, and at night a substitute starts it.",
   "This picture stops at one point: a cook sees that the pot is empty.",
   "A script sees nothing, only what you tell it to check."),
 s("What is cron?", """The big word “cron” with a clock. Then the terminal: crontab -l with its line “0 2 * * * /home/zoe/backup.sh >> /home/zoe/backup.log”.
   Below it the line again, large and in parts: 0 | 2 | * | * | * | the command | >> the log. At “minute, hour” the five places get their names. At “two in the morning” the clock goes to 02:00. At “command” and “log” the two other parts get their mark.
   At “substitute” one small flat sign of the cook beside cron, and an empty chair at the desk of Zoe.""", {"1": 0.5, "2": 1.0, "3": 0.8, "4": 0.6},
   "Who starts the script at night? cron, a program on the server that starts jobs at fixed times.",
   "Each user can have a timetable for it, the crontab. Crontab minus L shows it.",
   "One line is one job. First come five places: minute, hour, day, month, and day of the week.",
   "Zero and two mean two in the morning. The three stars mean each day.",
   "Then comes the command, and its output goes into the log.",
   "So cron is the substitute. It starts the script, and nobody sits at the screen."),
 s("What is an environment variable?", """At the left the program that starts (the shell of Zoe), at the right the program that it starts (backup.sh). At “list of settings” a list goes from the left to the right: a copy, the first list stays.
   Lines of the list: SHELL=/bin/bash, HOME=/home/zoe, LOGNAME=zoe. At “name and a value” the line HOME is large: name, =, value. At “env” the terminal with env (its first four lines: SHELL=/bin/bash, PWD=/home/zoe, LOGNAME=zoe, HOME=/home/zoe).
   At “own copy” a value changes in the right list, and the left list does not change. At the end two starts, one above the other: Zoe with a long list, cron with a short list that has a question mark.""", {"2": 0.6, "3": 0.8, "4": 0.4, "5": 0.6},
   "Now the question of the drawers. What does a program know when it starts?",
   "It gets a list of settings from the program that starts it.",
   "Each setting has a name and a value. This is an environment variable, and env shows them all.",
   "HOME, for example, is the folder of the user: /home/zoe.",
   "Each program gets its own copy of the list, so two starts can have two different lists.",
   "By hand, the script gets the list of Zoe. At night, it gets the list of cron."),
 s("The folders of the day", """The terminal: echo $PATH with its output (one long line, wrapped): /opt/bookshop/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/snap/bin.
   At “ten folders” the line falls apart into the ten hooks of the key cabinet, label “day shift”, each hook with its key. At “first one” the hook /opt/bookshop/bin is blue.
   At “which” the command which shop-export with /opt/bookshop/bin/shop-export. At “each login” a small file “bookshop.sh” hangs the key on the hook while Zoe signs in. At “cron” no such hand comes.""", {"2": 0.8, "3": 0.6, "4": 0.5, "5": 0.8},
   "One of these variables is PATH: the folders in which the shell looks for a program.",
   "Echo, a dollar sign and the name: this shows the value.",
   "Zoe has ten folders, with a colon between them.",
   "The first one belongs to the company. Bookshop keeps its own tools there.",
   "With the command which, she sees it: the export tool is in this folder.",
   "When Zoe signs in, a file of the company adds this folder. cron does not read that file."),
 s("The folders of the night", """The editor with the crontab: below the old line a new one, “* * * * * env > /home/zoe/night.txt”. A clock goes on by one minute. Then the terminal: cat night.txt with six lines (see the notes); the line PATH is large.
   At “nine folders” the key cabinet again, label “night shift”: nine keys, and the hook /opt/bookshop/bin is empty, red. At “Debian” a second, small cabinet with only two keys: /usr/bin and /bin. At “deletes” the test line goes out of the crontab.""", {"2": 0.8, "3": 1.0, "4": 0.7, "5": 0.4},
   "Which folders does cron give? Zoe does not guess. She asks cron.",
   "For one minute, she adds a test line: five stars, and env goes into the file night.txt.",
   "Then she reads the file. It has only six settings.",
   "PATH has nine folders here. The folder of the company is not one of them.",
   "A different system can give less. On Debian, cron gives only two folders.",
   "Zoe deletes the test line. Now she knows which folder is missing at night."),
 s("Zoe makes the night", """The terminal, large. typed: env -i PATH=/usr/bin:/bin ./backup.sh. While it comes, its parts get names: env -i = “an empty list”, PATH=... = “two folders”, ./backup.sh = “the script”.
   Output: “./backup.sh: line 4: shop-export: command not found” (red), then “backup done”. Then ls -l /srv/backup with “total 0”.
   At “deleted the old file” the box of the folder: shop.dump goes out, and nothing comes in.""", {"2": 0.5, "4": 0.5, "5": 0.7, "6": 0.5},
   "Now she can make the night at her desk, and she does not wait until two in the morning.",
   "Env minus I starts a program with an empty list of settings.",
   "Then she gives it one setting, a PATH with only two folders, and the name of the script.",
   "And now the error is on her screen: shop-export, command not found.",
   "One line below it, the script says backup done.",
   "The folder is empty again. The script deleted the old file, and no new one came."),
 s("What is an exit code?", """The big words “exit code”. A program window goes out at the right and leaves a small number: 0 green “good”, each other number red “error”.
   Then the terminal: ls /srv/backup/shop.dump with “ls: cannot access '/srv/backup/shop.dump': No such file or directory”; echo $? with 2.
   Cleared. Then env -i PATH=/usr/bin:/bin ./backup.sh with its two lines; echo $? with 0. At “all is good” the 0 gets a red cross: it is a false 0.""", {"2": 0.5, "3": 0.8, "4": 0.6, "5": 0.8},
   "When a program ends, it gives a number back. This is the exit code.",
   "Zero means good, and each other number means an error.",
   "A dollar sign and a question mark show the code of the last command.",
   "Zoe asks for the file that is not there. ls gives an error, and its code is two.",
   "Now she makes the night again, and asks for the code of the script. It is zero.",
   "So the script tells the world that all is good."),
 s("Why the script said done", """The five lines of backup.sh, large, each with a place for its exit code at the right. A light goes down from line to line. cd: 0, rm: 0, shop-export: 127 red, with the message; the light goes on; echo: 0.
   At “last line” the 0 of the last line goes down to a box “code of the script: 0”, and the 127 becomes grey. At the end “done” = “I came to the end”.""", {"2": 0.6, "3": 0.5, "5": 0.6},
   "How can this be zero? Bash runs the lines one after the other.",
   "It does not find the export tool. This line has the code one hundred and twenty-seven.",
   "Bash writes the message, and then it goes on with the next line.",
   "Echo writes backup done. This works, so its code is zero.",
   "And the code of the last line is the code of the script. The error is lost.",
   "So done had only one meaning: the script came to its end."),
 s("What is strict mode?", """The editor with backup.sh. typed, as line 2: set -euo pipefail. At “letter e” the e is blue.
   Then the terminal: env -i PATH=/usr/bin:/bin ./backup.sh with only one line, “./backup.sh: line 5: shop-export: command not found”; echo $? with 127. At “no done” an empty place below the message, green.
   At “recipe” the first rule of the paper, small and flat: “A step fails? Stop.”""", {"2": 1.2, "3": 0.5, "4": 0.8, "5": 0.6},
   "Bash can also stop at an error. One line at the top asks for it: strict mode.",
   "Zoe writes it below the first line: set, minus E U O, pipefail.",
   "The letter E is for error. The script stops at the first command that fails.",
   "She makes the night again. The error comes, and no done comes after it.",
   "The code is one hundred and twenty-seven now. It means: command not found.",
   "This is the rule of the recipe: when a step fails, stop."),
 s("The other two parts", """The line set -euo pipefail, large, stays at the top. At “letter U” the u is blue. Below: echo "folder: $FOLDR" two times: without u the output “folder: ” with an empty place, red; with u “FOLDR: unbound variable”, green tick for “stops”.
   Then these two go, and at “Pipefail” the word pipefail is blue. A pipe with two tools: shop-exprt | sort. At “is not found” the first tool is red, 127. sort is green, 0. At “code is zero” the result 0, false. At “With pipefail” the result changes to 127.""", {"2": 0.6, "3": 0.8, "4": 0.4, "5": 0.6, "6": 0.5},
   "The other two parts find errors that make even less noise.",
   "The letter U is for unset, a variable with no value. Here, the name FOLDER is wrong by one letter.",
   "Without U, bash puts nothing in this place and goes on. With U, it stops and shows the name.",
   "Pipefail is for a pipe. Normally, only the last tool gives the exit code.",
   "Here, the first tool is not found. But sort works, with no lines, so the code is zero.",
   "With pipefail, one error in the pipe is an error of the full line."),
 s("The script brings its own PATH", """The editor with backup.sh. At “into the script” a third line comes: export PATH=/opt/bookshop/bin:/usr/bin:/bin. The three folders get their names: company, system, system. At “export” an arrow from the script to shop-export with the list.
   Then the terminal: env -i PATH=/usr/bin:/bin ./backup.sh with “backup done”; ls -l /srv/backup with “-rw-rw-r-- 1 zoe zoe 212434 Feb  3 22:31 shop.dump”, green.
   At “does not matter” three hands at one script: Zoe, cron, a colleague.""", {"2": 0.8, "3": 0.5, "5": 0.8},
   "The script stops now. But Zoe does not only want an error, she wants a backup.",
   "So she writes the drawers into the recipe. The PATH now stands in the script.",
   "It has three folders: the tools of the company, and two of the system.",
   "The word export gives this list to each program that the script starts.",
   "She makes the night again. Now the file is there, and backup done is true.",
   "It does not matter who starts this script: Zoe, cron or a colleague."),
 s("First the new file, then the old one", """The editor with the script. The line rm -f shop.dump gets a red mark. The box of the folder at the right: the old file goes, the export fails, the box is empty.
   At “changes the order” the lines change: shop-export shop.new, test -s shop.new, mv shop.new shop.dump. The box again, from the start: shop.dump (old) stays, shop.new comes in beside it.
   At “test” a tick on shop.new, “there, and not empty”. At “If not” a short other way: shop.new is empty, red, and the old shop.dump is still there, green. At “mv” the new file gets the name shop.dump and takes the place.""", {"2": 0.5, "3": 0.8, "4": 0.8, "5": 0.5, "6": 0.6},
   "One line is still dangerous. The script deletes the old backup before it has a new one.",
   "If the export fails, the script stops, and then you have no backup at all.",
   "So Zoe changes the order. The tool now writes into a file with a new name, shop.new.",
   "Then comes the proof. Test minus S asks: is the file there, and is it not empty?",
   "If not, the script stops at this point, and the old backup stays.",
   "Only after the test, mv gives the new file the name of the old one, and replaces it.",
   "This is the spoon of soup before it goes out."),
 s("The error must stay in the log", """backup.sh with two ways out: the upper pipe “output” goes into backup.log (eleven lines “done”). The lower pipe “error output” goes to cron, to an envelope, and then into a bin. The line of the journal below it, small: “(CRON) info (No MTA installed, discarding output)”.
   Then the terminal: crontab -l with the new line “0 2 * * * /home/zoe/backup.sh >> /home/zoe/backup.log 2>&1”; the end 2>&1 is blue. At “number one” and “number two” the two pipes get their numbers. At “same place” the lower pipe turns and goes into the log too, green.
   At “and sign” the end of the line comes large, in its three parts: 2, >, &1, each with its meaning.
   At “bad night” one line in the log: “/home/zoe/backup.sh: line 5: shop-export: command not found”. At “read it” an eye, and at “alarm” a bell, grey.""", {"2": 0.4, "4": 0.6, "5": 0.5, "6": 1.0, "7": 0.6},
   "But why did nobody see the error for eleven nights?",
   "A program has two ways out: the output and the error output.",
   "The crontab sends only the output into the log, so only the word done arrived there.",
   "cron sends the rest by mail. This server has no mail program, so cron throws it away.",
   "The output has the number one, and the error output has the number two.",
   "So Zoe adds: two, greater than, and, one. This sends number two to the same place as number one.",
   "The and sign means: one is a way out here, and not the name of a file.",
   "So a bad night leaves its reason. But somebody must read it, or an alarm must do this."),
 s("What is an SSH key?", """Two racks: bookshop at the left with the shop and the backup, archive at the right, empty. At “both are gone” the left rack goes grey with everything in it, then it comes back. At “SSH” a closed tube between the two racks. At “nobody types” a password field with an empty chair and 02:00.
   Then the terminal: typed: ssh-keygen -t ed25519 -f ~/.ssh/backup_key; the two questions “Enter passphrase (empty for no passphrase):” and “Enter same passphrase again:” with nothing typed. Then two cards: backup_key (private, stays on bookshop) and backup_key.pub (public, may go out).
   A key in this film is two flat cards that belong together, not a metal key: the cabinet has the metal keys.""", {"2": 0.4, "3": 0.5, "5": 1.2, "6": 0.7},
   "The backup is on the same server as the shop. If this server is lost, both are gone.",
   "So a copy must go to a second server, with the name archive.",
   "The way is SSH: a shell on a different server, through a line that nobody else can read.",
   "SSH can ask for a password. But at two in the morning, nobody is there to type it.",
   "So Zoe makes a key with ssh-keygen. A key has two parts, in two files.",
   "The private part stays here. The public part has the ending .pub, and it may go to other servers.",
   "A passphrase is a password for the key file itself.",
   "This key gets none, because cron cannot type one."),
 s("How do you prove a name?", """At the left Zoe with her private card, at the right the archive with the public card. In the middle the text “I am Zoe”.
   At “stranger” a second person at the left, grey, sends the same text “I am Zoe”: the archive has a question mark. At “password” the password goes away as a card: “You give it away”.
   At “calculates” the text and the private card go into one box, and a long number comes out: 81 5f 2c ... (the real one is in the notes). At “fit” the archive holds the text, the number and the public card: green, “They fit”.
   At “change” the last letter of the text changes, Zoe to Zoa, red letter; the number is the same; the sign goes red: “They do not fit”.
   At “signature” the number gets its name. At “only the private part” two rows: Private part: makes a signature, checks. Public part: makes none, only checks. At the last sentence a small note: “Everybody can read the text”.""", {"1": 0.5, "2": 0.5, "3": 0.8, "4": 0.7, "5": 0.8, "6": 0.6, "7": 0.6},
   "Zoe sends a text to the archive: I am Zoe. But a stranger can send the same text.",
   "A password proves more, but it is a secret that you give to the other side each time.",
   "The private part never goes out. It calculates a long number from the text and its own secret.",
   "The archive has the text, the number and the public part. It calculates too, and says: they fit.",
   "Now change one letter of the text. The same number does not fit any more.",
   "This number is a signature. It proves two things: who signed, and that the text is still the same.",
   "The public part only checks. Nobody can make a signature with it, so each person may have it.",
   "But a signature hides nothing. And if a thief gets the private part, the thief can sign too."),
 s("The archive learns the key", """Two racks again. At “list” the archive has a paper “authorized_keys”, empty. The terminal: ssh-copy-id -i ~/.ssh/backup_key.pub copies@archive, then “copies@archive's password:” and “Number of key(s) added: 1”. The public card goes over the line and lies on the list.
   At “signs” the private card stays at the left and puts a signature on a new text; the text goes to the right; at “checks” the public card at the right gives it a green tick.
   Cleared. ssh -i ~/.ssh/backup_key copies@archive hostname with the output “archive”.""", {"2": 1.2, "3": 0.6, "4": 0.4, "5": 1.0},
   "How does the archive know this key? It has a list of permitted keys.",
   "ssh-copy-id puts the public part on this list. For this, Zoe types a password one last time.",
   "At each login, the private part signs a new text.",
   "The archive checks the signature with the public part.",
   "The private part itself never goes over the line.",
   "Zoe tests it with a small command, hostname. The answer comes with no password: archive."),
 s("A key for one job only", """At “copies this file” a second hand copies the card backup_key, red. Then the list on the archive, large, one line in parts: restrict,command="internal-sftp" | ssh-ed25519 AAAA... . At “limit” the first part comes in front, blue.
   The terminal: ssh -i ~/.ssh/backup_key copies@archive hostname with “This service allows sftp connections only.”, green. Then the editor with backup.sh, complete (nine lines and one empty line, see the notes); the new line scp -i ~/.ssh/backup_key shop.dump copies@archive: is blue.
   Then env -i PATH=/usr/bin:/bin ./backup.sh with “backup done”, and shop.dump stands in the two racks.""", {"2": 0.6, "3": 0.6, "4": 0.8, "5": 0.8, "6": 0.5},
   "A key with no passphrase is a risk. A person who copies this file can use it.",
   "So the key gets a limit. On the archive, Zoe writes it into the list, in front of the key.",
   "The word restrict takes the extra rights away. The command permits only the transfer of files.",
   "The same test now gets a refusal: only SFTP is permitted. This is how SSH transfers files.",
   "The script gets its last step, scp. It copies the file to the archive with this key.",
   "She makes the night one more time, and now the file is on two servers."),
 s("Only a restore is a proof", """The terminal. scp -i ~/.ssh/backup_key copies@archive:shop.dump copy.dump (no output). At “test database” sqlite3 test.db < copy.dump (no output): a second, small database comes beside the real one, name test.db.
   Cleared. sqlite3 test.db 'SELECT count(*) FROM orders' with 4120. Then sqlite3 /srv/shop/shop.db 'SELECT count(*) FROM orders' with 4120. The two numbers stand side by side, green, “the same”.
   At “no orders” a second file: wrong.dump, 52 bytes, test -s: green tick; its database: 0 tables, red.""", {"2": 0.8, "3": 0.8, "4": 1.0, "5": 0.8, "6": 0.6, "7": 0.6},
   "Is this file a backup? It is one only if you can read it.",
   "So Zoe takes the copy back from the archive.",
   "She makes a new test database from it, beside the real one.",
   "She asks it a question in SQL, the language for databases: how many rows has the table orders?",
   "Four thousand one hundred and twenty. The shop has the same number.",
   "So this copy can bring the shop back.",
   "A file can have a size, and still have no orders in it. Only a restore shows you this."),
 s("When is something simpler enough?", """Four cases from top to bottom, with the answer at the right. “Database in a cloud”: a cloud with its own backup, and a small tick “restore it one time”. “Job on a server, for other people”: service and timer of systemd. “A short list of commands”: backup.sh with set -euo pipefail. “Hundreds of lines”: the sign of Python with a test tick.""", {"2": 0.4, "3": 0.4, "4": 0.4},
   "Do you need a script of your own? Look for a ready tool first.",
   "A cloud company runs your database on its computers. Then its backup is enough, but restore it.",
   "Other people need the job, and it runs on Linux. Then a systemd timer also keeps its log.",
   "You have a short list of commands. Then a script with strict mode is right.",
   "Your script grows to hundreds of lines. Then take a language such as Python, and write tests."),
 s("Dos and don’ts", """Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. Each one comes at its sentence. Small code in the text: env -i, set -euo pipefail, test -s, rm, 2>&1, backup_key.""",
   {"2": 0.4, "3": 0.4, "4": 0.4, "5": 0.4, "6": 0.4, "7": 0.4},
   "Some rules make a night job honest.",
   "Test the script with an empty list of settings, because cron does not have yours.",
   "Put strict mode at the top, because bash goes on after an error.",
   "Check the result, because an exit code does not know what is in the file.",
   "Do not delete the old backup first, because the new one can fail.",
   "Do not lose the error output, because it has the reason.",
   "Do not use one key for all jobs, because a stolen key then opens all of them."),
 s("The twelfth night, and your turn", """The desk of Zoe at night, dark, the chair is empty; the clock goes to 02:00. cron starts backup.sh. The key cabinet: the script itself hangs the key on the hook /opt/bookshop/bin, green. Then shop.new, a tick, shop.dump, and the copy goes to the archive.
   At “In the morning” light in the window, and the log with a twelfth line “backup done”, green. The list: “-rw-rw-r-- 1 zoe zoe 212434 Feb  4 02:00 shop.dump”.
   At the claim three words come: settings, stop, proof. At the end the task for the viewer, large: env -i PATH=/usr/bin:/bin ./your-script.sh""", {"3": 0.5, "4": 0.6, "5": 0.6},
   "It is the twelfth night, two in the morning. Zoe is asleep.",
   "cron starts the script with its nine folders, but now the script brings its own list.",
   "The new file comes, the test says yes, and a copy goes to the archive.",
   "In the morning, the log says backup done for the twelfth time. This time, it is true.",
   "A script that runs alone must bring its settings, stop at an error, and prove its result.",
   "Now take one of your own scripts that a timetable starts. Start it with env minus I.",
   "Does it still work?"),
]
D = {
 "slug": "d07-concept", "lesson": "d07", "title": "Scripts that you can trust",
 "claim": "A script that runs alone must bring its own settings, stop at the first error, and prove its result.",
 "idea": "Zoe looks after the data of Bookshop. At night, cron starts her backup script without the folder of the export tool. The script goes on after the error and writes “backup done” for eleven nights, and the folder is empty. "
         "A recipe for a substitute cook shows the cure one time, in steps 6 and 7: write down the drawer, stop when a step fails, taste before you serve. After that, the story is only the work of Zoe: she makes the night at her desk, repairs the script part by part, copies the file to a second server, and restores it.",
 "map": [["The script", "The recipe"], ["cron, which starts it at night", "The substitute cook"], ["PATH, the list of folders with tools", "The drawers in which the cook looks"],
         ["Strict mode", "The rule: when a step fails, stop, and do not serve"], ["The check of the file, and the restore", "The cook tastes the soup before it goes out"]],
 "limits": ["A cook sees that the pot is empty. A script sees nothing, only what you tell it to check. Step 7 says this.",
            "Bookshop, the eleven nights, the 4,120 orders and the days in February are examples. The lab labs/shop-backup makes the orders.",
            "Each terminal line comes from a real run (redo/brief/runs/d07) on two practice servers: containers with Ubuntu 24.04, cron and SSH. The run was on another day, so the day and the time of the files belong to the story. The words, the sizes and the codes are real.",
            "The eleven nights in the log of the lab are eleven starts with a short PATH, one after the other. That cron itself shows the same fault is measured with a job for each minute.",
            "Ann, Ben and Cem and their three orders are a small example. The file that loses an order, the small database and the signature are real runs (ground.log).",
            "The database of the lab is SQLite, a database in one file, and shop-export is a small stand-in for the export tool of a large database."],
 "poster": "1.96", "fine": ["morning", "evening", "nothing", "meaning", "ending"],
 "say": {"SSH": "S S H", "cron": "kron", "crontab": "kron tab", "ls": "L S", "mv": "M V", "HOME": "home", "PATH": "path", "FOLDER": "folder", "systemd": "system D", "backup.sh": "backup dot S H", "shop.dump": "shop dot dump", "shop.new": "shop dot new", "shop-export": "shop export", "/home/zoe": "slash home, slash zoe", "night.txt": "night dot text", "ssh-keygen": "S S H key gen", ".pub": "dot pub", "ssh-copy-id": "S S H copy I D", "SFTP": "S F T P", "scp": "S C P", "SQL": "S Q L"},
 "view": {"open": [1], "analogy": [6, 7], "back": [8, 15, 17, 18], "job": [12, 24], "where": [2, 4, 8, 12, 19, 25], "when": [25], "dos": [26],
          "hard": {"a program gets its settings from the program that starts it": [9, 10, 11], "bash goes on after an error": [13, 14, 15, 16], "a file with a size is not yet a backup": [18, 24], "a database": [2, 3], "a signature": [21, 22],
                   "the error goes to a different place than the output": [19], "a key has two parts": [20, 21, 22, 23]}},
 "steps": STEPS}
OUT.write_text(json.dumps(D, indent=1, ensure_ascii=False) + "\n")
print(len(STEPS), "steps,", sum(len(l.split()) for x in STEPS for l in x["lines"]), "words")
