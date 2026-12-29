# Users, permissions and services: storyboard

**Claim:** Each file and each program has a user. Let a job run as its own user, never as root by hand.

**The idea:** Victor looks after the server of Bookshop. On the first of the month, he starts the sales report with sudo. The new file belongs to root, so the nightly job cannot write into it for nine days. A theatre shows the cure one time, in steps 3 and 4: a list at each door, and a stage manager who starts each evening with the correct person. After that, the story is only the work of Victor: he reads the owner and the permissions, repairs the owner, and lets systemd run the job with a user of its own.

| Real thing | In the story |
|---|---|
| A user | A person with a name on the list |
| The permissions of a file | The list at one door |
| root | The house master with the key for all doors |
| systemd | The stage manager, who starts each evening |
| The log of the service | The book in which the stage manager writes each evening |

## Where the comparison stops

1. At a door, a guard can make an exception for a friend. Linux makes no exception, only for root. Step 4 says this. In Linux, a process can also have parts of the rights of root; the page says it in one sentence.
2. Bookshop, its books, the nine days and the numbers of copies are examples. The lab labs/sales-report makes the orders, and the program really counted them: 3 and 411, 41 and 828.
3. Each terminal line comes from a real run (redo/brief/runs/d06) on a practice server: a container with Ubuntu 24.04 and systemd. The run was on another day, so the day and the time in the log lines, in the last file and in the timer belong to the story. The words and the numbers are real.
4. cron does not run in the lab. The nine nights are nine real starts of the job as the user report, one after the other.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The report that stands still |  | 49 s |
| 2 | Victor starts the job as its own user |  | 38 s |
| 3 | A list at each door |  | 29 s |
| 4 | The stage manager |  | 31 s |
| 5 | What is a user? |  | 33 s |
| 6 | What is root? |  | 29 s |
| 7 | What is sudo? |  | 27 s |
| 8 | Who is the owner of a file? |  | 30 s |
| 9 | What is a group? |  | 29 s |
| 10 | Nine letters |  | 30 s |
| 11 | Linux goes down the list |  | 28 s |
| 12 | Who makes a file is its owner |  | 36 s |
| 13 | The repair: chown |  | 29 s |
| 14 | Why not chmod 777? |  | 39 s |
| 15 | What is a process? |  | 30 s |
| 16 | What is a service? |  | 27 s |
| 17 | What is systemd? |  | 29 s |
| 18 | What is a timer? |  | 39 s |
| 19 | Start it by hand, with the correct user |  | 27 s |
| 20 | The log of the service |  | 26 s |
| 21 | A bad night has a name |  | 34 s |
| 22 | When do you need a service? |  | 26 s |
| 23 | Dos and don’ts |  | 37 s |
| 24 | The first of the next month, and your turn |  | 35 s |

Total: about 12:47.

### 1. The report that stands still

**Picture:** Victor (victor-office) at his desk with a view of the harbour, with his laptop. The screen is a page of the shop: “Sales in December”, five books with a number each, “The Winter Harbour  3” large. At “same numbers” a small calendar beside it goes from 1 to 10, and the numbers do not move. At “four hundred and eleven” the true number 411 stands beside the 3. At “first of the month” the calendar goes back to 1 and a dark terminal shows: sales-report, Permission denied; at “sudo” the line sudo sales-report and the output “/srv/reports/sales-2026-12.csv: 41 books”. At “belongs to root” the panel: a drawer with three locks, owner, group, others, and the file in it; the lock “owner” has a red key with the name root. At “cannot write” the job (a small gear with the name report) stands in front of the drawer with its own key, which does not fit. Signs: Expected “New numbers each night” (green), Wrong “Nine days old” (red). At the title the owner lock has the green key with the name report, and 411 lies in the drawer.

1. The sales report of a bookshop shows the same numbers for nine days, and nobody gets an error.
2. It says three copies of The Winter Harbour, so the shop does not order more.
3. But customers bought four hundred and eleven, and now the book is sold out.
4. On the first of the month, Victor started the report by hand, but he did not have enough rights.
5. So he put one word in front: sudo. It worked, but the new file now belongs to root.
6. Root is the user with all rights. The nightly job is a different user, and it cannot write.
7. Users and permissions decide this: who you are, and what you may do with a file.
8. In this video, you read who may use a file, repair the owner, and let systemd run the job.

### 2. Victor starts the job as its own user

**Picture:** Victor at the left, the terminal large at the right, folder ~. A small calendar: December 10. At “cat” the command cat /srv/reports/sales-2026-12.csv with its five lines, the line “The Winter Harbour,3” marked. At “the job” a small card “sales-report, each night at 23:30”. At “its own account” the card gets the name report. At “minus u” the command sudo -u report sales-report. At “permission denied” its error line in red. At “nobody looked” a log file /var/log/sales-report.log with the same line nine times, grey, in a dark corner.

1. Victor looks after the server of Bookshop, an online shop for books.
2. It is the tenth of December. With cat, he reads the report: still three copies.
3. A small program writes this file each night at half past eleven. We call it the job.
4. The job does not use the account of Victor. It has its own account, with the name report.
5. So he starts the program in the same way: sudo, minus u, report, and its name.
6. Now he sees what the job saw for nine nights: permission denied.
7. Each night, this line went into a log file, and nobody looked there.

### 3. A list at each door

**Picture:** Soft 3D: the corridor of a theatre behind the stage, with three doors. The door in front has a list with three lines: “Owner: Clara”, “Group: actors”, “All others”, and small signs beside each line (an eye for “look”, a pencil for “change”). A guard stands at the door. At “first line that fits” a person of the technical team comes, and the finger of the guard goes down the list to the third line: eye yes, pencil no. At “house master” a person with a large ring of keys walks through all three doors, and the guard does not look at the list.

1. Think of a theatre, behind the stage. Each room has a door, and each door has a list.
2. The list has three lines: the owner of the room, one group, and all others.
3. Behind each line stands what these people may do there: look, or also change things.
4. A guard goes down the list, and only the first line that fits you counts.
5. One person needs no list: the house master, with the key for all doors.

### 4. The stage manager

**Picture:** The same theatre, from the side of the stage. A stage manager at a small desk with a clock (19:30), a plan with three lines (when, what, who) and an open book. At “gives the sign” a light goes on, and an actor goes on the stage. At “writes” a line comes into the book, with a green tick; the line above it has a red cross and a short reason. At “exception” the guard of step 3 smiles at a friend and opens the door; beside it, flat, the word “Linux” with a closed lock.

1. Also, somebody must open the show each evening. This is the stage manager.
2. The stage manager has a plan: what happens, when, and who does it.
3. At the right minute, the sign comes, and the right person goes on the stage.
4. Then the stage manager writes the evening into a book, even when it was a bad one.
5. This picture stops at one point: a guard can make an exception for a friend.
6. Linux makes no exception for a friend, only for root.

### 5. What is a user?

**Picture:** The big word “user” with its short meaning. At “whoami” the terminal: whoami, output victor. At “id” the command id and its output: uid=1001(victor) gid=1001(victor) groups=1001(victor),4(adm),27(sudo); the part uid=1001(victor) gets a mark. At “not each user” two cards: victor (a person, signs in) and report (a gear, nobody signs in). At “each file and each program” a file and a small program window each get a name tag.

1. The first word is the user: a name and a number that Linux knows.
2. The command whoami shows the name, and the command id also shows the number.
3. With each action, Linux asks one question: which user wants to do this?
4. Not every user is a person. Victor signs in, but nobody signs in as report.
5. The user report is only for the job, so the job gets only the rights that it needs.
6. Each file has a user, and each program that runs has a user too.

### 6. What is root?

**Picture:** One card in the middle: root, number 0, with a large ring of keys (flat, small). Around it four files with locks: a report, a password file, a log, a program. At “read, change and delete” all four locks open for root. At “install programs” two small signs: a parcel (install) and a new user card. At “no limit” one wrong command deletes all four files, red. At “all day” the terminal prompt of Victor with the name victor, green.

1. One user is different from all others. It has the name root and the number zero.
2. For root, Linux checks almost no permission.
3. So root can read, change and delete each file on the server.
4. Somebody must have these rights, for example to install a program or to add a user.
5. But a mistake as root has no limit, so nobody works as root all day.
6. Victor signs in as a normal user, with the name victor.

### 7. What is sudo?

**Picture:** The terminal at the left, folder ~. whoami with victor. Then sudo whoami with root; at the right a card changes from “victor” to “root” for one command and then back to “victor”. At “minus u” the large command sudo -u report sales-report with names on its parts: -u report = “as this user”. At “first of December” the calendar at 1 and the large command sudo sales-report beside it; the place of -u is empty, red, and the card says root.

1. Sometimes Victor needs these rights for one command. For this, he has sudo.
2. He writes sudo in front, and this one command runs as root.
3. Whoami says victor, and sudo whoami says root.
4. The next command runs as victor again.
5. With minus u and a name, sudo takes this user, and not root.
6. On the first of December, Victor wrote sudo with no name, so the job ran as root.

### 8. Who is the owner of a file?

**Picture:** The terminal. typed: ls -l /srv/reports. Output (without the line “total 8”): “-rw-r--r-- 1 report report 94 Nov 30 23:30 sales-2026-11.csv” and “-rw-r--r-- 1 root   root   85 Dec  1 15:12 sales-2026-12.csv”. At “two names” the third and the fourth column get a mark, with “owner” and “group” above them. At “November” the first line green, at “December” the second one red. At the end the drawer of the opening, small, with the key root in the lock “owner”.

1. Now Victor looks at the files. ls minus l shows one long line for each file.
2. In the middle of the line stand two names: the owner and the group.
3. The owner is the user to whom the file belongs.
4. The file of November belongs to report, as it must be.
5. But the file of December belongs to root, from three in the afternoon on the first.
6. This is the wrong key in the lock of the owner.

### 9. What is a group?

**Picture:** The big word “group”. Three user cards go into one frame with the name adm; one of them is victor. A log file with the group adm; one line “group: read” goes to the frame. At “new person” a fourth card goes into the frame, and the line at the file does not change. At “report” the two names report report of the November line, large: the first one with “owner”, the second one with “group”.

1. And what is the second name, the group? A group is one name for some users together.
2. On this server, Victor is in the group adm, and this group may read the system logs.
3. So one permission is enough for a full team.
4. When a new person comes, you add this person to the group, and you change no file.
5. The user report has a group of its own, with the same name. So you see report two times.

### 10. Nine letters

**Picture:** The start of the December line, very large: -rw-r--r--. At “first sign” the first minus goes a little to the side, grey, with “a file”. At “three blocks” the nine others move apart: rw- | r-- | r--, with “owner”, “group”, “others” below. At “r”, “w”, “x” a small table: r read, w write, x run; at “minus” a grey minus = no. Then each block gets its words, one after the other: “read, write”, “read”, “read”.

1. At the start of the line stand the permissions. The first sign only says: this is a file.
2. Then come nine places. Cut them into three blocks: the owner, the group, and all others.
3. In each block, r is read, w is write, and x is run.
4. A minus sign means that this right is missing.
5. So the owner of this file may read and write.
6. The group may only read, and all others may only read too.

### 11. Linux goes down the list

**Picture:** At the left the job with the name tag report. At the right the December file with the three blocks as three rows: owner root rw-, group root r--, others r--. At “the owner?” the light goes to row 1, grey cross. At “group root” to row 2, grey cross. At “third block” to row 3, blue; the letter w is missing, red. At “permission denied” the red line of step 2 comes. At “website” a browser window reads the same file (row 3, r) and shows 3, with no red sign.

1. Now the job wants to write into the file of December. Its user is report.
2. Is report the owner? No, the owner is root.
3. Is report in the group root? No.
4. So the third block counts, for all others. It permits read, and not write.
5. Linux does not ask for a reason. It says permission denied.
6. The website only reads the file. This is permitted, so it shows the old numbers with no error.

### 12. Who makes a file is its owner

**Picture:** A line of time from December 1 to December 10. At “makes a file” the rule as one large sentence: “Who makes the file is its owner”. At “most nights” a file with the owner report: the job writes new numbers into it, the owner stays. At “first of the month” an empty place in the folder. At “Victor came first” the hand of Victor with root puts the file there (15:12), the owner root, red; the job comes at 23:30, too late. At “later day” the other case: the file of report is there, sudo sales-report writes into it, the owner stays report, green.

1. But why does the file belong to root? The rule is short.
2. The user who makes a file is its owner.
3. On most nights, the file is there already. The job writes new numbers, and the owner stays.
4. On the first of the month, the file is not there. The user who comes first makes it.
5. In December, Victor came first, at three in the afternoon, and he came as root.
6. On a later day, the same mistake changes nothing, because the file has its owner already.
7. So this fault can hide for many months.

### 13. The repair: chown

**Picture:** The terminal. typed: sudo chown report:report \ /srv/reports/sales-2026-12.csv (two lines, one command). Above it the parts: “owner : group”. Then ls -l with the December line: “-rw-r--r-- 1 report report 85 Dec  1 15:12 sales-2026-12.csv”, green. Then sudo -u report sales-report with “/srv/reports/sales-2026-12.csv: 828 books”. At “four hundred and eleven” the page of the shop: The Winter Harbour from 3 to 411. The drawer, small: the green key report.

1. The repair is one command: chown, for change owner.
2. Before the colon stands the new owner, and after it the new group.
3. Only root can give a file to a different user, so sudo is correct here.
4. Victor looks again. The file belongs to report.
5. Then he starts the job as report, and it counts eight hundred and twenty-eight books.
6. The Winter Harbour now has four hundred and eleven, and the shop orders new copies.

### 14. Why not chmod 777?

**Picture:** A page of a forum with one line: chmod 777 (large command sudo chmod 777 /srv/reports/sales-2026-12.csv, with a red cross at the end). At “seven” the sum 4 read + 2 write + 1 run = 7. At “three sevens” rwx | rwx | rwx, below owner, group, others. At “web server” a card: the web server sends the pages, and it runs as the user www-data. At “website” the user www-data writes a 0 into the line of The Winter Harbour, red. At the end two cards: “chown: one user more” green, “777: each user” red.

1. In a forum, Victor finds a shorter answer: chmod seven seven seven.
2. The command chmod changes the nine letters.
3. Read counts four, write counts two, and run counts one. Together, this is seven.
4. Three sevens give all rights to the owner, to the group and to all others.
5. The job can write then. But each other user can write too.
6. One of them is www-data, the user of the web server: the program that sends the pages.
7. An attacker who comes in through the website can then change your sales numbers.
8. So repair the owner, and do not open the file for all.

### 15. What is a process?

**Picture:** At the left a program as a file on a disk, grey. At “runs” a window comes out of it, coloured: the process, with two tags: a number and a user. Then the terminal: ps -eo pid,user,comm with five lines of the real output: “1 root systemd”, “92 root nginx”, “93 www-data nginx”, “104 victor bash”, “152 victor ps”. At “web server” the line www-data, at “shell” the line victor. At “takes the user” an arrow from bash (victor) to a new process (victor). At the end the question in large letters: “Who starts the job?”

1. The file is good again. Now look at the job.
2. A program on the disk does nothing. When it runs, it is a process.
3. Linux gives each process a number and a user. The command ps shows them.
4. Here, the web server has its own user, and the shell of Victor has the user victor.
5. A new process takes its user from the process that starts it.
6. So one question decides who owns the new file: who starts the job?

### 16. What is a service?

**Picture:** An editor with the file sales-report.service, seven lines: [Unit], Description=Sales report of the Bookshop, [Service], Type=oneshot, User=report, ExecStart=/usr/local/bin/sales-report. Before it, for one moment, a yellow note at the screen of Victor: “sudo -u report !!”, crossed out. At “which program” the line ExecStart is blue, at “which user” the line User=report is green, at “one shot” the line Type. At “web server” a small card: nginx, a service that runs all day.

1. Victor does not want to think of the correct user each time. So he writes it into a file.
2. The file describes a service: a program that the server starts, and not a person.
3. ExecStart says which program runs.
4. User says who runs it: always report.
5. Type=oneshot means: the program does its work one time and then stops.
6. The web server is a service too, but it runs all day.

### 17. What is systemd?

**Picture:** The big word “systemd” with the sign of a program and “process 1”. Below it three services that it starts: nginx, the log, sales-report. Then the terminal: sudo cp sales-report.* /etc/systemd/system/ and sudo systemctl daemon-reload, no output. The file goes into the folder of systemd. At “changes the user” systemd (root) starts a new process, and its tag changes from root to report before the program runs. At “stage manager” one small flat sign of the clock and the book.

1. Who reads this file? systemd, the first process on most Linux servers.
2. It starts the services, and it knows if one of them fails.
3. Victor copies his files into the folder of systemd.
4. The command daemon-reload tells systemd to read its files again.
5. systemd runs as root. But it changes the user to report before the job starts.
6. So it is the stage manager of the server: it knows what runs, when, and who does it.

### 18. What is a timer?

**Picture:** The editor with sales-report.timer: [Unit], Description=Sales report each night, [Timer], OnCalendar=*-*-* 23:30:00, Persistent=true, [Install], WantedBy=timers.target. At “when” the line OnCalendar is blue with a small clock 23:30. At “off at this time” the line Persistent. At “last two lines” the lines [Install] and WantedBy=timers.target are blue, and below them: the server starts, then all the timers, and this one is with them. Then the terminal: sudo systemctl enable --now sales-report.timer (its output line is left out), then systemctl list-timers sales-report.timer with the columns NEXT, UNIT, ACTIVATES. At “cron” sudo rm /etc/cron.d/sales-report, and an old paper timetable goes away.

1. The service says what runs, and a timer says when.
2. The timer is a second file with the same name. It has the time: each night at half past eleven.
3. Persistent means: if the server was off at this time, the job runs after the next start.
4. The last two lines tell systemd to start this timer together with all the other timers.
5. With enable and now, Victor switches the timer on, also for each later start of the server.
6. Before, a line in cron started the job. Cron is the older timetable of Linux.
7. He deletes this line, or the job runs two times each night.

### 19. Start it by hand, with the correct user

**Picture:** The terminal. typed: sudo systemctl start sales-report. No output. At the right a chain of three cards: Victor with sudo (root) gives an order to systemd; systemd reads User=report; the job runs as report. At “looks at the owner” ls -l /srv/reports with two lines, both report report, green. At the end two ways into the same service: a hand and a clock, and both come out as report.

1. Can Victor still start the job by hand? Yes, but now he asks systemd.
2. He writes sudo, systemctl, start, and the name of the service.
3. Here, sudo is only for the order to systemd.
4. systemd reads the file and starts the job as report.
5. Victor looks at the owner: report, as it must be.
6. By hand or by timer, the job now has the same user each time.

### 20. The log of the service

**Picture:** The terminal. typed: journalctl -u sales-report -n 20. Output, four lines (see the notes): Starting, 828 books, Deactivated successfully, Finished. At “journal” a card “journal: the log of systemd”. At “minus u” and “minus n” the two options get names: one service, the last lines. Then the lines get marks: the start, the message of the program, the end.

1. And where do the messages go now? systemd keeps them in its log, the journal.
2. The command journalctl reads it.
3. Minus u takes one service, and minus n takes the last lines, here twenty.
4. The first line is the start, with the day and the time.
5. Then comes the message of the job: eight hundred and twenty-eight books.
6. The last line says that the service finished.

### 21. A bad night has a name

**Picture:** The terminal, cleared before each new command. sudo chown root:root \ /srv/reports/sales-2026-12.csv, then sudo systemctl start sales-report with “Job for sales-report.service failed because the control process exited with error code.” Then journalctl -u sales-report -n 4 with its four lines: Permission denied (red), status=1/FAILURE, Failed with result, Failed to start (red). Then systemctl --failed with one line: sales-report.service loaded failed failed. At “gives the file back” the chown to report:report, the start, and systemctl --failed with “0 loaded units listed.”, green. At “does not call you” a silent phone beside the list.

1. Does a bad night look different? Victor tests it on purpose.
2. He makes root the owner one more time, and he starts the service.
3. Now systemctl says it directly: the job failed.
4. The journal has the reason, permission denied, and one clear line: failed to start.
5. And systemctl, minus minus failed, lists each service with a fault.
6. He gives the file back to report and starts the job again. The list is empty.
7. But the list does not call you. Look at it, or connect it to an alarm.

### 22. When do you need a service?

**Picture:** Three questions from top to bottom, with the answer at the right. “One time, now”: a hand and a terminal with sudo -u. “Each day, only for you, on your laptop”: a small paper timetable, cron. “On a server, for other people”: the two files, service and timer, with the tag report.

1. Do you need all this for each small program? Three cases help you.
2. You need the job one time. Then start it by hand, as the correct user.
3. The job is only for you, on your own laptop. Then a line in cron is enough.
4. The job runs on a server, and other people need its result.
5. Then give it a user of its own, a service and a timer.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. Each one comes at its sentence. Small code in the text: ls -l, systemctl start, --failed, sudo, 777.

1. Some rules keep your files with the correct user.
2. Look at the owner first when you read permission denied, because the letters alone do not help.
3. Give each job its own user, because a fault then stays small.
4. Start a job through systemd, because then the user is always the same.
5. Do not put sudo in front only because a command fails. Find out first which right is missing.
6. Do not use seven seven seven, because then each user can change the file.
7. Do not send errors to a place where nobody looks, because a fault can then stay for days.

### 24. The first of the next month, and your turn

**Picture:** The desk of Victor again, the calendar at January 1. The folder has two files, and the place for January is empty. The terminal: sudo systemctl start sales-report. The new file comes: “-rw-r--r-- 1 report report 87 Jan  1 15:12 sales-2027-01.csv”, green. At “in the night” the clock 23:30, and the numbers in the file grow. The drawer with three locks, the green key report. Below two steps for the viewer: “1. ls -l” and “2. Is the owner the user of the job?”

1. It is the first of January. The file for the new month is not there.
2. Victor does not want to wait for the night, and he starts the job by hand, through systemd.
3. The new file belongs to report. In the night, the job writes into it, and all numbers are new.
4. Each file and each program has a user. So let a job run as its own user, not as root.
5. Now look at the files that a job of yours writes, with ls minus l.
6. Is the owner the user of the job?
