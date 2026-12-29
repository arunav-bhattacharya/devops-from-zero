# The shell and the file system: storyboard

**Claim:** The shell writes the names in place of the star before the command starts, so look at the names first.

**The idea:** Jack wants to delete two old log folders on the server of an online bookshop. One space before the star changes his list of names, and the full shop goes. An archive shows it one time, in steps 3 and 4: a clerk who does exactly what the slip says, and a worker who shreds each box on the list. After that, the story is only the work of Jack: he learns how the shell cuts the line, where he stands, and what the star becomes. Then he does the same job again, and only the two old folders go.

| Real thing | In the story |
|---|---|
| The shell | The clerk, who reads the slip |
| The command line | The slip |
| A space | The gap between two parts on the slip |
| The star | The words: all in this room |
| The program rm | The worker, who gets a list of names and shreds them |

## Where the comparison stops

1. A good clerk asks when an order is strange. The shell on this server, bash, does not ask. The shell zsh asks before rm with a star alone.
2. Options, paths and hidden files have no partner in the archive. Steps 10 to 16 show them with the real terminal and the tree of folders.
3. The bookshop, the two folders, the one second, the shop on a laptop (step 5), and the backup at two o’clock with its three photos (step 19) are examples. The terminal lines come from real runs in a container with Debian 13 and bash 5.2 (redo/brief/runs/d03). The question of zsh comes from a run on a Mac with a false rm, which deletes nothing.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One space too much |  | 51 s |
| 2 | The line that Jack typed |  | 44 s |
| 3 | A clerk who does what you write | Archive | 28 s |
| 4 | One gap on the slip | Archive | 32 s |
| 5 | What is a server? |  | 46 s |
| 6 | What is a terminal? |  | 40 s |
| 7 | What is a shell? |  | 32 s |
| 8 | What is a command? |  | 35 s |
| 9 | What is an argument? |  | 35 s |
| 10 | What is an option? |  | 37 s |
| 11 | What is a path? |  | 36 s |
| 12 | What is the working directory? |  | 30 s |
| 13 | Two ways to write one address |  | 32 s |
| 14 | What is a wildcard? |  | 37 s |
| 15 | The space before the star |  | 37 s |
| 16 | The file that stayed |  | 38 s |
| 17 | See the list first |  | 34 s |
| 18 | What does rm do? |  | 31 s |
| 19 | What is a backup? |  | 42 s |
| 20 | The job, done right: look |  | 28 s |
| 21 | The job, done right: delete |  | 32 s |
| 22 | A softer way: move it first |  | 30 s |
| 23 | Do you need the star? |  | 29 s |
| 24 | Dos and don’ts |  | 40 s |
| 25 | The same server, and your turn |  | 31 s |

Total: about 14:48.

### 1. One space too much

**Picture:** Jack at his desk, with the black terminal of his laptop beside him. The line rm -rf logs/old * stands there from the start. At 'log' the words: log = what a program did. At 'one space too much', a red mark stands on the space before the star. At 'prints nothing', only an empty prompt comes under the line. Sign 'Expected: Two folders deleted' at 'delete two old', sign 'Wrong: The shop is empty' at 'gone'. The panel is a paper shredder that pulls in a list of names from above. The list has five rows: logs/old, app, config, logs, photos. At 'the app, its settings and all photos', the rows app, config, logs and photos are red. At the title, the list in front of the shredder is short: logs/old-2026-09 and logs/old-2026-10, in green, with a green tick.

1. You want to delete two old log folders on the server of your online bookshop.
2. A log is a file in which a program writes what it does. The old ones only take space.
3. You type one command with a star. The star stands for all names that fit.
4. But one space too much stands before the star.
5. The command asks nothing and prints nothing, so nothing looks wrong.
6. One second later, the app, its settings and all photos of the books are gone.
7. The backup, a second copy of all files, is from last night. So the photos of today are lost.
8. The shell is the program that reads your line, and it makes a list of names from the star.
9. In this video, you see how it reads a line, find your way on a server, and delete safely.

### 2. The line that Jack typed

**Picture:** Jack at the left with his laptop. A line goes from his laptop to a server (a rack) with the sign of the bookshop. The terminal, large. It shows '$ rm -rf logs/old *' and a new empty prompt, then '$ ls' and again an empty prompt. At 'a space', a red mark stands on the space. At the last two sentences, two small cards: 'zsh on a Mac' with the question 'sure you want to delete all 4 files', and 'bash on the server' with no question. The real text of the question is in the notes.

1. This was the afternoon of Jack, an engineer who looks after the servers of Bookshop.
2. A server is a computer that is always on, and the shop runs on it.
3. Jack sits at his laptop, but his command runs on the server.
4. The command rm deletes. He wants the folders in logs whose names begin with old.
5. But between the word old and the star is a space, and Jack does not see it.
6. He looks with the command ls, and it prints no name. The folder is empty.
7. On his Mac, the shell zsh asks a question before it deletes with a star alone.
8. But Jack is on the server. Its shell is bash, and bash did not ask.

### 3. A clerk who does what you write

**Picture:** An archive in soft 3D: a door, a clerk at a desk, and a room with boxes on a shelf. A person gives a slip to the clerk. The clerk writes a list of names from the boxes in the room. A worker takes the list to a shredder.

1. Think of an archive: a room with many boxes, and a clerk at the door.
2. You do not go in. You write a slip, and the clerk does what the slip says.
3. A gap on the slip ends one part, and then the next part begins.
4. When you write “all in this room”, the clerk writes down each box of the room.
5. Then a worker gets this list of names, and shreds each box on it.

### 4. One gap on the slip

**Picture:** The same archive. The slip, large: 'old', a gap in red, 'all in this room'. The clerk makes a list with five names from it: the first name 'old' is grey, because no box has it, and the other four names are red. The worker shreds the four boxes, and the shelf is empty. At the last two sentences, three name cards come: clerk = shell, slip = command line, worker = the program rm.

1. You want to shred only the old boxes, but your slip has one gap too much.
2. Now it has two parts: the box with the name old, and all in this room.
3. No box has the name old. But the second part is clear, so all boxes go on the list.
4. The worker shreds them all. A good clerk asks when an order is strange, but this one never asks.
5. On a server, the clerk is the shell, the slip is your line, and the worker is a program.

### 5. What is a server?

**Picture:** Left: a customer with a phone. Right: the computer on which the shop runs. At “ten” the tag: ten minutes before the mistake, with Jack. At “laptop” the open laptop of Jack with the page of the shop, at “asks” an arrow goes to it, at “answers” a green one goes back. At “closes” the laptop is dark, at “no” a red cross at the customer. At “computer” a rack stands in place of the laptop, with the shop in it, at “day” and “night” the words: always on. At “asks” and “sends” the two arrows. At “server” the name comes, with two cards: it waits, it answers. At “disk”, “files” and “programs” the inside of the rack shows these three. At “stops” the rack is dark, and at “all” three customers have a red cross.

1. Go back ten minutes, before the mistake. Why does a shop need a server?
2. Imagine that the shop runs on the laptop of Jack. A customer asks for a page, and gets it.
3. In the evening, Jack closes his laptop. The shop stops, and no customer gets an answer.
4. So the shop runs on a computer that nobody closes, by day and by night.
5. The phone of a customer asks this computer for a page, and the computer sends the page.
6. Such a computer is a server: it waits for other computers, and it answers them.
7. Inside, it is a normal computer, with a disk, files and programs. Only its job is different.
8. And when it stops, the shop is closed for all customers at the same time.

### 6. What is a terminal?

**Picture:** The server (rack) without a screen, in another building. At 'SSH' this name comes on the line between the two. Then the laptop of Jack, and on it an empty dark window opens: the name 'Terminal' stands beside it. A line connects the window with the server. The prompt appears with the folder bookshop. At 'You type a line', the letters ls go from the window to the server, and the text 'app  config  logs  photos' comes back.

1. Jack wants to work on the server. But it stands in another building, and it has no screen.
2. So he opens a window on his laptop: a terminal.
3. A terminal is a window for text. You type a line, and you read the answer.
4. The window is connected to the server, so each line runs there, not on the laptop.
5. The tool SSH makes this connection between the two computers. You see it in a later video.
6. The text before the cursor is the prompt. It says: I am ready for your next line.
7. But the window does not understand your line. It only sends the text and shows text.

### 7. What is a shell?

**Picture:** The same window at the left, the server at the right, now open: in it a box with the terminal sign and the name 'Shell: bash'. The line ls goes to the shell. The shell starts a small program box 'ls'. ls gives the four names back to the window. Then the box ls goes away, and the prompt comes again.

1. Who understands the line? On the server, a program reads it: the shell.
2. The shell reads your line, finds the program that you want, and starts it.
3. Jack types ls, the command that lists a folder. The shell starts it, and four names come.
4. Then the program ends, and the shell shows the prompt again.
5. The shell on this server is bash. On a Mac it is zsh, and the job is the same.
6. Without a shell, your line is only text, and no program starts.

### 8. What is a command?

**Picture:** One line of the terminal, large: 'rm' in a blue box with the name 'command'. Then the terminal: '$ type rm' and its answer 'rm is /usr/bin/rm'. A file sign with the name rm stands on the disk of the server. Then '$ remove logs' and the error 'bash: remove: command not found', with an amber sign: nothing happens.

1. The first word of your line is the command: the name of the thing that must happen.
2. Most commands are small programs, and each program is a file on the disk.
3. With the command type, Jack sees where the program rm is: in a folder with the name bin.
4. The name rm is short for remove. It deletes files, and it has no other job.
5. What happens with a wrong name? Jack types remove. The shell does not find it, and stops.
6. So a wrong name costs nothing. The dangerous line is one that the shell understands.

### 9. What is an argument?

**Picture:** The line 'ls logs', large, cut at the space into two pieces: 'ls' (command) and 'logs' (argument). The answer in the terminal: the four names of logs. Then one space comes into the word: 'ls log s'. The line falls into three pieces, and the terminal shows the two errors of ls. The space is marked in red.

1. After the command come the arguments: the words that the program gets from you.
2. The shell cuts your line at each space. Each piece after the first one is an argument.
3. In the line ls logs, the program gets one argument, and it lists the folder logs.
4. Now one space comes into the word. The shell cuts there too, and ls gets two arguments.
5. So ls looks for two folders, and it finds none of them.
6. The shell does not ask what you mean. With ls this is safe, but with rm it is not.

### 10. What is an option?

**Picture:** The terminal: '$ rm logs/old-2026-09' and the error 'Is a directory'. Then the line 'rm -r logs/old-2026-09' stands large and is not run: -r in a blue box, with the words 'folders too'. Then -f in a red box, with the words 'no questions, no message for a missing name'. Then the two boxes join: -rf.

1. Jack tries to delete one old folder, and rm refuses: this is a folder, not a file.
2. So he needs an option: an argument that begins with a dash, and changes how a program works.
3. The option r lets rm take a folder, with all that is in it.
4. The option f means force. Then rm asks no question, and is silent when a name is missing.
5. Two options can share one dash, so people type rm, dash, r f, and many do it by habit.
6. In the mistake, the f did not delete the shop. But it took away the only message.

### 11. What is a path?

**Picture:** One big picture: the tree of folders. At the top the folder '/', below it srv beside other folders (etc, home, usr, var), below srv the folder bookshop, below it app, config, logs, photos, and below logs the two old folders and two files. The camera goes down with the voice. The path grows under the tree: /, /srv, /srv/bookshop, /srv/bookshop/logs.

1. Which folder does Jack mean? To answer this, look at all files of the server.
2. All folders make one tree. At the top is one folder, and its name is only a slash.
3. In it is the folder srv, in srv is bookshop, and in bookshop are the folders of the shop.
4. The way from the top down to a folder is its path. A slash stands between two names.
5. So the logs of the shop have this path: /srv/bookshop/logs
6. A server can have ten folders with the name logs, but each path is there only one time.

### 12. What is the working directory?

**Picture:** The same tree. A pin with the name of Jack stands on bookshop. Beside it the terminal: '$ pwd' and '/srv/bookshop', '$ ls' and the four names. At 'cd', the pin moves down into logs, and the terminal shows '$ cd logs' and '$ ls' with other names. With '$ cd ..' the pin goes back up to bookshop. Old lines go away, so that at most five lines stand there.

1. You always stand in one of these folders. It is called the working directory.
2. The command pwd prints it. Jack stands in the folder bookshop.
3. The command ls lists this place: app, config, logs and photos.
4. The command cd moves you. Jack goes into logs, and now the same ls shows other names.
5. With cd and two dots, he goes one folder up again.
6. So the same line can do different things in different places. First know where you stand.

### 13. Two ways to write one address

**Picture:** The same tree with the pin on bookshop. Two lines go to the folder logs: a long one from the top, with the text /srv/bookshop/logs, and a short one from the pin, with the text logs. Two terminal lines with the same answer. Then '$ cd /': the pin goes to the top, and '$ ls logs' gives the error 'No such file or directory'. The short line ends in an empty place, in red.

1. Now you can write the address of one folder in two ways.
2. A full path begins with a slash, at the top of the tree. It is correct from each place.
3. A short path begins where you stand. In bookshop, the word logs is enough.
4. Jack tries both, and he gets the same four names.
5. Then he goes to the top folder. From there, the short path finds nothing.
6. This error is the lucky case. In a wrong folder, a short path can also find wrong files.

### 14. What is a wildcard?

**Picture:** The folder logs, open, with its four names: access.log, app.log, old-2026-09, old-2026-10. Above it the line 'rm -r logs/old*'. At 'looks into the folder', a light goes over the four names, and the two that begin with old get a blue mark. They fly into the line, in place of the star: 'rm -r logs/old-2026-09 logs/old-2026-10'. Only then does the program box rm come and take the list.

1. Jack has two old folders today. In a year he has twelve, and nobody types twelve names.
2. For this, the shell has a wildcard: a sign that stands for any text. It is the star.
3. When he writes old and a star, he means all names that begin with old.
4. But who finds these names? Not the program. The shell looks into the folder.
5. It writes the names that fit into the line, in place of the star. Here they are two.
6. Only then does the shell start the program. So rm gets a list of names, and never a star.

### 15. The space before the star

**Picture:** The line of the mistake, large: 'rm -rf logs/old *'. It falls apart at the spaces: rm, -rf, logs/old, *. The piece logs/old stays as it is, in grey, with the words 'no folder has this name'. The star opens and becomes app, config, logs, photos, in red. Under it the full list with five names, and the box rm takes it. At the last sentence, the line without the space stands below, in green, with its two names.

1. Now look at the line of the mistake again, one piece after the other.
2. The shell cuts at each space. So logs/old is one argument, and the star is the next one.
3. The first one has no star, so it stays as it is. No folder has this name.
4. The star stands alone, so each name in the working directory fits.
5. These names are app, config, logs and photos. They are the full shop.
6. So rm gets five names. One is not there, and the other four go.
7. Without the space, the list has only two names: the two old folders.

### 16. The file that stayed

**Picture:** The terminal after the mistake: '$ ls' with no answer, then '$ ls -A' with the answer '.env'. The file .env stands alone in the empty folder bookshop, half transparent at first, then clear. At 'database' two cards come below: the database keeps all orders, and the shop needs the password to read them. Beside it a star with a line that goes around the file. At the last sentence, a folder 'copy' gets the four folders, and .env stays outside, with an amber sign.

1. One file is still there after the mistake. Jack sees it only with the option capital A.
2. Its name is .env, and it begins with a dot. Such a file is a hidden file.
3. Programs often keep their settings in hidden files. This one has the password of the database.
4. The database keeps all orders, and the shop needs the password to read them.
5. A normal ls does not show it, and the star does not take it.
6. So an empty list does not always mean an empty folder.
7. And when you copy a folder with a star, your copy has no hidden files.

### 17. See the list first

**Picture:** The line 'rm -rf logs/old *' with the word echo that moves in front of it. The shell makes the same list, but at the end stands the box echo, not the box rm, and it only prints. The terminal: '$ echo rm -rf logs/old *' and the answer 'rm -rf logs/old app config logs photos'. The four names get a red mark. All folders below are still there. typed: echo rm -rf logs/old *

1. The shell makes the list before rm starts. So you can also read the list before rm starts.
2. The command echo prints its arguments, and it does no other thing.
3. Put echo in front of the full line. The shell still puts the names in place of the star.
4. But now rm does not start. It is only a word that echo prints.
5. Jack does it in a test copy of the shop. The answer shows app, config, logs and photos.
6. Nothing is deleted, and each person sees that this list is wrong.

### 18. What does rm do?

**Picture:** At the left a laptop with a trash can: a file goes in and comes out again. At the right the server: the name of a file goes out of its folder, and nothing is behind it. Then the terminal: '$ rm -r logs/old *', the one message about logs/old (at 'all four folders'), and '$ ls' with no answer.

1. Why must you look first? Because rm has no trash.
2. On your laptop, a file that you delete goes into the trash, and you can take it back.
3. But rm takes the name out of its folder, and the system can use the space again.
4. No normal command brings the file back.
5. Does it help to leave out the f? In the test copy, all four folders still go.
6. So the missing f does not protect the shop. The look before it does.

### 19. What is a backup?

**Picture:** Two racks: left the server of the shop, right another computer. Below them one line of time. At “rm” the server is empty, red. At “copy” the second copy comes at the right. At “another” the name of the right computer comes, at “broken” the left one is dark, and the right one has a tick. At “night” the line of time comes with 2:00, and at “copy” the arrow goes from the left to the right. At “nine”, “eleven” and “one” three photos come on the line and into the server, not into the copy. At “line” the mark rm comes in the afternoon, at “gone” the server is empty. At “backup” the name comes on the copy, and at “back” the arrow goes from the right to the left, and the shop is there again, with no new photos. At “lost” the three photos have red crosses. At the last sentence: the last copy, not the last minute.

1. After a wrong rm, only one thing helps: a second copy of the files.
2. It is on another computer, so one broken computer does not take both copies.
3. At the Bookshop, a machine makes this copy each night, at two o’clock.
4. On the day of the mistake, three new photos came: at nine, at eleven and at one.
5. In the afternoon, Jack typed his line, and the files on the server were gone.
6. The second copy is a backup. It brings back the shop as it was in the night.
7. The three photos are younger than the backup, so they are lost.
8. So a backup gives you the last copy, not the last minute.

### 20. The job, done right: look

**Picture:** Jack and his terminal, large. The shop is back: four folders with green ticks. '$ pwd' and '/srv/bookshop'. '$ ls logs' and four names. These lines go away, then '$ echo rm -r logs/old*' and 'rm -r logs/old-2026-09 logs/old-2026-10'. The two names get a green mark. Beside the terminal, three small steps get their ticks: where, what, list. typed: ls logs; echo rm -r logs/old*

1. Jack puts the shop back from the backup. The two old folders are back too.
2. Now he does the job again. First pwd: he stands in bookshop, and this is correct.
3. Then ls logs: two files that the shop writes now, and two old folders.
4. Then echo, in front of the full line. This time no space stands before the star.
5. The answer has two names, and both are old folders. The list is right.

### 21. The job, done right: delete

**Picture:** The same terminal. The line with echo comes back, and only the word echo goes away. '$ rm -r logs/old*' and a new prompt with no text. Then '$ ls logs' and 'access.log  app.log'. Then '$ ls' and the four folders. The tree beside it: only the two old folders go, all others stay, with green ticks. typed: rm -r logs/old*

1. Now he presses the arrow key up. The same line comes back, and he takes only echo away.
2. So he does not type the line again, and no new space comes into it.
3. The option f is not there, because Jack wants to see each message.
4. The command prints nothing. This is normal, but he looks again.
5. In logs, the two files are there, and the old folders are gone.
6. The four folders of the shop are there too, and the shop is open.

### 22. A softer way: move it first

**Picture:** The folder logs with a third old folder, old-2026-11, that has a question mark. '$ mkdir /srv/trash': a new folder trash comes beside bookshop in the tree. '$ mv logs/old* /srv/trash': the folder moves over. '$ ls /srv/trash' and 'old-2026-11'. Then a calendar: one month, nobody asks. At the last sentence, the bar of the disk does not get shorter.

1. One month later, logs has a new old folder. This time Jack is not sure: who needs it?
2. So he does not delete it. With mkdir, he makes a folder with the name trash, outside the shop.
3. Then mv moves the old folder into it.
4. When somebody needs the folder, one more mv brings it back.
5. When nobody asks for a month, Jack deletes it.
6. This has a price: until then, the folder still takes space on the disk.

### 23. Do you need the star?

**Picture:** Three questions from top to bottom, and at the right what to use for each one: 'One file?' and the full name with the key Tab, 'Many files with one pattern?' and the star with echo first, 'The same job each month?' and the sign of a tool with the name logrotate.

1. Do you always need a star? Ask three questions.
2. Is it only one file? Then write its full name. The Tab key completes it for you.
3. Are there many files with the same start? Then use the star, and look with echo first.
4. Does the same job come back each month? Then do not type it by hand.
5. On Linux, a tool with the name logrotate deletes old logs by a rule that you write one time.

### 24. Dos and don’ts

**Picture:** Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence. Small code examples: pwd, echo, logs/old*, 'old logs' with a space, -f, and the two names zsh and bash.

1. Some rules help you on each server.
2. Run pwd first, because the same line does a different thing in a different folder.
3. Put echo before a line with a star, because then you read the same list that rm gets.
4. Put some letters before the star, because a star alone takes each name.
5. Do not use a space in the name of a file, because the shell makes two arguments from it.
6. Do not type the f by habit, because it hides a message that can warn you.
7. Do not wait for a question. The zsh on your Mac asks before a star alone, but bash does not.

### 25. The same server, and your turn

**Picture:** The panel of the opening again, large and calm. At the left the line with the space and its five names, in red. At the right the line without the space and its two names, in green, with a tick. Under it the server with the shop open. At the end two steps for the viewer: 'Take your last line with a star' and 'Put echo in front of it'.

1. Look at the two lines one more time.
2. With the space, the shell makes a list of five names, and the shop is gone.
3. Without the space, the list has two names, and only the two old folders go.
4. The shell writes the names in place of the star, before the command starts.
5. So Jack reads the names first, and then he deletes.
6. Now take your last command with a star. Put echo in front of it, and read the list.
