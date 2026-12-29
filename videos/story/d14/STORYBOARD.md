# A server with no open door: storyboard

**Claim:** Open no door to the server. It calls out, AWS checks who you are, and you come in through that connection.

**The idea:** Emma, an engineer of Practice Desk, opened port 22 for five minutes and forgot it, and a stranger guessed a simple password. A house with no front door and a caretaker who calls an office show the cure one time, in steps 4 and 5. After that, the story is only her work: a server that installs itself, a way in with no open port, an alarm, and a cleanup that counts to zero.

| Real thing | In the story |
|---|---|
| The server | The house |
| A security group with no rule for the way in | The wall in place of the front door |
| The agent on the server | The caretaker, who calls the office |
| Session Manager | The office, which asks who you are and connects you |
| User data, the script of the first start | The note for the first day |

## Where the comparison stops

1. The caretaker thinks when the note is wrong. The script stops at the first error. Step 5 and step 15 say it.
2. Emma, Practice Desk, the half year and the twenty seconds are an example. The three lines of the log in step 2 are real: two local containers, a server and a stranger with eight usual passwords (labs/practice-desk-server/open-door.sh).
3. No AWS account was used. The session (step 14), the port on the laptop (step 17), the time of the first start, the state running with a stopped script and the emails (steps 18 and 19) come from the documentation of AWS and from the code of the Session Manager plugin.
4. The lines of server-up.sh, alarm.sh, cleanup.sh and open-rules.sh are real runs against moto, a program that answers like AWS and starts no server. The script of the first start ran in a container of Ubuntu 24.04 with systemd, and the app answered there (redo/brief/runs/d14).
5. The price of about one cent for an hour is the list price of a t4g.micro in US East, 0.0084 dollars, December 2026. Other regions cost a little more.
6. A server with no open port can still be attacked through its app, through the user of Emma, or through a package that it installs.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Five minutes in spring |  | 47 s |
| 2 | Which door was it? |  | 40 s |
| 3 | Do not clean this server |  | 32 s |
| 4 | A house with no front door | A house with no front door | 34 s |
| 5 | The note for the first day | A house with no front door | 39 s |
| 6 | What is an instance? |  | 42 s |
| 7 | What is an image? |  | 35 s |
| 8 | What is a security group? |  | 41 s |
| 9 | The server calls out |  | 36 s |
| 10 | What is an instance role? |  | 41 s |
| 11 | What is user data? |  | 39 s |
| 12 | Ask before you start |  | 32 s |
| 13 | The server starts |  | 31 s |
| 14 | Get in with no open port |  | 37 s |
| 15 | Did the first start work? |  | 38 s |
| 16 | It starts again alone |  | 26 s |
| 17 | The app on her laptop |  | 40 s |
| 18 | What is an alarm? |  | 38 s |
| 19 | Test the alarm |  | 32 s |
| 20 | All parts in one picture |  | 34 s |
| 21 | Stop is not delete |  | 38 s |
| 22 | When do you need no server? |  | 34 s |
| 23 | Dos and don’ts |  | 38 s |
| 24 | Your turn |  | 26 s |

Total: about 14:28.

### 1. Five minutes in spring

**Picture:** Emma in the office with her laptop (picture emma-office). Her note, which is blank in the picture, has the word "later". On the screen of the laptop is the page of a firewall rule: "SSH, port 22, from all addresses". The sign "Expected: Open five minutes" (green, tick) at "five" in sentence 1, the sign "Wrong: Open six months" (red, cross) at "half a year" in sentence 4. At "test" in sentence 2 a small row comes on the screen: user test, password test. At "twenty" the page of Practice Desk loads and loads: 20 s. Panel at "stranger": a front door with the number 22, and a very long row of grey people who try keys. Red is the one person whose key turns: test / test. At "log" a paper with many equal lines, and nobody in front of it. At the title the cure: the door is a wall now, the row is gone, and a telephone line goes from the house to the outside, in green.

1. In spring, Emma opens a door of her server to the full internet, only for five minutes.
2. A colleague must look at something, so she also makes a user, test, with the password test.
3. The work is done, and Emma forgets the door and the user.
4. In autumn, half a year later, many pages of Practice Desk need twenty seconds.
5. A stranger guessed the password, and now a strange program works so hard that the pages wait.
6. The rule had no end date, and each wrong password was one line in a log that nobody read.
7. The cure is a server with no open door: it calls out, and AWS checks who wants to come in.
8. In this video, you start such a server, get in, watch it, and delete it.

### 2. Which door was it?

**Picture:** The terminal, folder practice-desk-server. At "script" the command ./open-rules.sh and its line: sg-2cb1f49407027dd7c  22  22  for five minutes. At "twenty-two" the two numbers are marked in red, at "five" the words "for five minutes". At "public" the words "Public address: not removed" in red in the server. At "keys" a flat server with two small signs: a key with a tick, a password field with a cross. At "changed" the cross at the password becomes a tick, in red. Then the terminal is clear, and the second command comes at "log": grep "password for" auth.log | tail -3, with its three real lines. At "wrong" the two lines Failed, at "accepted" the line "Accepted password for test" in red.

1. Emma is an engineer of Practice Desk. A small script lists each rule for the full internet.
2. It finds port twenty-two. A port is a door with a number. This one is for SSH, the remote sign-in.
3. The rule still says: for five minutes. And nobody removed the public address of this old server.
4. Usually, a new server in AWS accepts only keys. In spring, Emma also allowed passwords.
5. Then she searches the log of the server for the word password.
6. The first lines are wrong guesses, each one from the same stranger.
7. The last line says: accepted password for test. This is how the stranger came in.

### 3. Do not clean this server

**Picture:** At "deletes" the row of the rule goes away, and door 22 closes. At "still runs" the server behind the closed door: its processor bar is full, in red. At "new keys" three grey question marks in the server: a new key, a changed program, a new user. At "nobody knows" a cleaning cloth stops in front of the server, with a red cross. At "load balancer" the sign of the load balancer with two racks behind it: its line to the old one goes, and the line to the second copy stays, in green. At "new one" an empty place for a new rack, with a dashed edge. At "test account" a frame with the name "test account" around this place.

1. First, Emma deletes the rule. Now no new stranger comes in.
2. But the strange program still runs. A closed door throws nobody out.
3. Can she clean the server? Possibly the stranger added a key, or changed a program.
4. Nobody knows what is different now.
5. Practice Desk has a second copy on another server. The load balancer sends all customers there.
6. So Emma has time to build a new server from zero.
7. She tries it in her test account first, before a customer comes.

### 4. A house with no front door

**Picture:** A small house in soft 3D, seen from the front. The front door has a number 22 and a row of people. At "no front door" the door becomes a plain wall, and the row goes away. At "caretaker" a caretaker stands inside at a telephone. At "calls" a line goes from the house to a small office with a desk. At "stays" the line stays, calm and blue. At "you" a person comes to the desk of the office, at "who" the person shows a card. At "connects" the line gets green from the person to the caretaker.

1. How do you get into a house that has no front door? You ask the person inside.
2. Think of a house with only walls. A caretaker lives in it, and has a telephone.
3. In the morning, the caretaker calls an office, and the line stays open all day.
4. You go to this office. It asks who you are, and it looks at your card.
5. Then the office connects you, and you speak with the caretaker.
6. A stranger on the street finds a wall. No key helps, because it has no lock.

### 5. The note for the first day

**Picture:** The same house, empty inside. At "note" a paper with four short lines: get the boxes, make a room, put in the lamp, turn it on. At "boxes", "room" and "lamp" the caretaker does each thing, and each line gets a tick. At "wrong word" line 2 has a red mark, and the caretaker thinks, asks on the telephone, and goes on. At "computer" a small flat script paper with the same red mark: it stops there, and the lines below stay grey. At the last sentence four small signs: a wall, a telephone, an office, a note.

1. The house is new and empty. So how does it get ready, when you never go in?
2. You write a note for the caretaker, for the first day.
3. Get the boxes, make a room, put in the lamp, and turn it on.
4. The caretaker does this one time, in this order. After that, the house is ready.
5. If one word in the note is wrong, the caretaker thinks, and asks.
6. A computer does not. It stops at the first error, and the rest of the note stays undone.
7. Emma needs the same four things in AWS: a wall, a caller, an office and a note.

### 6. What is an instance?

**Picture:** A data centre with many racks. At "rent" one part of one rack lights up and gets the name "practice-desk-server". At "instance" the word, large. At "size" a card with "t4g.micro", at "two" two processor signs, at "one gigabyte" one memory sign. Sentence 4: the two processor signs, with the words: it calculates. Sentence 5: the memory sign, with the words: what the programs need now. At "second" a counter runs while the light of the server is green, and at "one cent" the amount: about 1 cent for one hour (US East, example). At "address" and "disk" two small lines below it, each with its own small amount.

1. Emma does not buy a computer. She rents one from AWS, in a data centre.
2. Such a rented server has the name instance.
3. She chooses a size. The small one, t4g micro, has two processors and one gigabyte of memory.
4. The processor is the part that calculates. The strange program used all of it, so pages waited.
5. The memory holds what the programs need at this moment. The disk keeps all files.
6. She pays for each second that the server runs. This size costs about one cent for each hour.
7. The disk and the public address cost a little too.
8. One day is cheap. A server that somebody forgets for a year is not.

### 7. What is an image?

**Picture:** At "disk" an empty disk for the new server. At "image" a flat template with the sign of Ubuntu and the words "Ubuntu 24.04". At "copy" a copy of it goes onto the disk. At "AMI" the name, large, with its words: Amazon Machine Image. At "number" the ID ami-... changes one time, two times. At "name" the fixed name .../ubuntu/server/24.04/.../ami-id stays, and an arrow goes from it to the newest ID. At "small program" one small green block in the image gets light: "agent".

1. A new computer has an empty disk. Where does Linux come from?
2. From an image: a finished disk with a system on it. The server starts with a copy.
3. In AWS, the name is AMI: Amazon machine image. Emma takes the one with Ubuntu.
4. Each new version of the image gets a new number. So a number in a script gets old.
5. The script asks for a fixed name, and AWS gives the number of the newest image.
6. This image has one more thing in it: a small program, the agent. Emma needs it soon.

### 8. What is a security group?

**Picture:** The server, large, with a frame around it. At "security group" the frame gets its name. At "way in" a list with the head "way in", at "way out" a second list with the head "way out". The old group at the left: way in: port 22 from 0.0.0.0/0, in red. At "zeros" the line shows 0.0.0.0/0, and three addresses that fit it. At "practice-desk-web" the new group at the right with this name, its list "way in" is empty. At "stops" three grey arrows from the internet stop at the frame. At "out" one green arrow goes out from the server, and at "answer" the answer comes back on the same line.

1. Who may talk to this server? A security group decides it. This is a firewall around the server.
2. It has two lists: one for the way in, and one for the way out.
3. The old group had one line for the way in: port twenty-two, for all addresses.
4. It looks like this: four zeros, slash, zero. No number is fixed, so each address fits.
5. The new group has the name practice-desk-web, and its list for the way in is empty.
6. So each call from the internet stops here. No port answers, and no password helps.
7. The way out is open. The server can start a call, and the answer may come back.

### 9. The server calls out

**Picture:** The new server in its frame, with no door, at the right. The small green block "agent" is in it. In the middle the service Session Manager. At "agent" the block gets light. At "calls" a line goes from the agent out to Session Manager. At "stays" the line gets steady. At "Emma" the laptop of Emma at the left, at "signs in" a card goes from her to Session Manager. At "allowed" a tick. At "connects" the line is green from the laptop to the server. At "way in" the empty list of the security group again. At "caretaker" one flat small sign of a telephone.

1. But now the door is closed for Emma too. How does she get in?
2. The agent does it. This small program runs on the server, and it calls AWS from the inside.
3. It calls the service Session Manager, and the line stays open.
4. Emma calls Session Manager too, and signs in with her own user.
5. AWS checks if this user is allowed to open a session on this server.
6. Then Session Manager connects her with the open line. The list for the way in stays empty.
7. The agent is the caretaker, and Session Manager is the office.

### 10. What is an instance role?

**Picture:** The server at the right, a bucket with two files (app.py, practice-desk.service) at the left, Session Manager above. At "key" an access key goes to the disk of the server, in red with a cross. At "role" a card holder with the name practice-desk-server hangs on the server. At "two things" its list: "talk to Session Manager", "read the app files". At "asks" the server shows the card and gets a short key with a clock, at "new ones" the next one comes alone. At "nothing else" three grey requests stop: delete a file, start a server, read another bucket.

1. The new server needs the files of the app, and they are in a closed bucket.
2. Emma can copy an access key onto the server. But then a stranger on it has the key too.
3. So the server gets a role: a name with rights, but with no password and no stored key.
4. This one allows two things: talk to Session Manager, and read the app files.
5. Programs on the server ask for keys, and AWS gives them short ones.
6. The role can do nothing else. It cannot delete a file, and it cannot start a server.
7. Without the first right, the agent calls, and AWS refuses. Then Emma has no way in.

### 11. What is user data?

**Picture:** The editor with first-start.sh, large. At "user data" the name stands above the file. At "one time" a small line of time of the server: first start with the script, second start without it. At "packages" the echo line 1 and apt-get, at "command line" the echo line 2, at "user" the line useradd ... desk, at "files" the line aws s3 cp, at "service" the line systemctl enable --quiet --now practice-desk. Each line gets its mark at its word, and the file moves up. At "set, e" the line set -euo pipefail is marked. At "note" one small flat sign of the note.

1. Who installs the app, when nobody goes onto the server? A script: the note for the first day.
2. In AWS it has the name user data. The server runs it one time, on its first start, as root.
3. First it installs the packages, and the aws command.
4. Then it makes a normal user for the app, with the name desk.
5. It gets the app files from the bucket, with the role of the server. No key is in this script.
6. At the end, systemd starts the app as a service.
7. Near the top is the line set -e. With it, the script stops at the first error.

### 12. Ask before you start

**Picture:** The terminal, folder practice-desk-server: ./server-up.sh test. Its four real lines come one after the other: 1. app files ... / 2. role: practice-desk-server / 3. security group: sg-... / 4. dry run: the start is allowed. Beside it, at "files", "role" and "group", the three things get their place on an empty floor. At "dry run" line 4 is marked, and a paper with a question goes to AWS: "May I?". At "starts nothing" the place of the server stays empty, with a dashed edge. At "right" a small red example of a refusal, at "pays" a green card: no server, no cost.

1. All parts are clear now. The script server-up.sh puts them together.
2. Emma starts it with the word test. So it makes the small parts, but no server.
3. The app files go into the bucket. The role and the security group are there too.
4. The last line is the dry run. The script asks AWS: may I start this server?
5. AWS checks the rights, and says yes. But it starts nothing.
6. If a right is missing, Emma sees it here, before she pays for a server.

### 13. The server starts

**Picture:** The terminal: typed: ./server-up.sh. The four lines of the step before come fast, then line 5: "5. server: i-8469058dcb4841d0b is running", and below it the line export INSTANCE_ID=i-8469058dcb4841d0b. At "number" the ID is marked. At "copies" the command export INSTANCE_ID=... comes at the prompt. Beside it the rack gets its light at "runs". At "running" a small sign: "running = the computer is on". At "note" the script paper in the rack, its lines get ticks one after the other. At "some minutes" a clock.

1. Now for real. Emma types server-up.sh with no other word.
2. The first four lines are the same. Then the fifth line comes: the server runs.
3. It has a number, the instance ID. Emma copies the last line, and keeps it in a variable.
4. Be careful with this word. Running means only that the computer is on.
5. The script of the first start needs some minutes to install all things.
6. Until then, no app answers. If the script stops, AWS still says running.

### 14. Get in with no open port

**Picture:** At the left the terminal of the laptop: typed: aws ssm start-session --target $INSTANCE_ID. Then the line: Starting session with SessionId: emma-..., and the prompt changes to a plain $. At "who am I" the command whoami with the answer ssm-user. At the right the picture of step 9: laptop, Session Manager, server, and the line gets green at "open". At "no port" the empty list for the way in. At "stranger" a grey person in front of the plain wall. At "log" the name emma and a time in a small list at Session Manager.

1. The server has no open port, and Emma wants to get in.
2. She types: aws ssm start-session, and the target is the number of her server.
3. For this, her laptop needs one small addition, the Session Manager plugin.
4. The session starts, and the prompt changes. From now on, she works on the server.
5. She asks: who am I? The answer is ssm-user. This user comes with the agent.
6. The list for the way in is still empty. A stranger finds no port, and no place for a password.
7. And AWS writes down who opened a session, and when.

### 15. Did the first start work?

**Picture:** The terminal in the session (bash, plain $). At "log" the command sudo tail -2 /var/log/cloud-init-output.log with its last line "first start: done", green tick. Then a second, smaller terminal with the title "another server, one wrong word": the line "gunicron" in the script gets a red mark at "letters", and at "unable" the real line: E: Unable to locate package gunicron. At "lines after it" the four lower lines of the script stay grey: no user, no files, no service. At "running" the sign "running" of AWS stands green beside the dead app.

1. Is the app there now? The script wrote each step into a log on the server.
2. Emma reads the last two lines of this log: tail, minus two.
3. The last line says: first start, done. So all the steps worked.
4. And with an error? In a test, two letters in the name of a package are in the wrong order.
5. The log says: unable to locate package. The script stopped there, at step one of five.
6. No user, no files, no app. And AWS still shows this server as running.
7. So look into this log first, when a new server does not answer.

### 16. It starts again alone

**Picture:** The terminal in the session. At "curl" the command curl localhost:8000 with its answer {"app":"Practice Desk","server":"practice-desk-server","status":"ok","user":"desk"}. At "desk" the last part is marked in green. At "kills" the command sudo systemctl kill -s KILL practice-desk; beside it the app block falls, in red. At "two seconds" a small clock with 2 s, and the block stands again, in green, with systemd as a hand behind it. At "active" the command systemctl is-active practice-desk with the answer active. At "full computer" two small cases: app as root with the full rack in red, app as desk with only its own folder in red.

1. Emma asks the app on the server itself, with curl. It answers: status okay.
2. The answer also shows the user of the app: desk. It is not root.
3. So a stranger who breaks into the app does not get the full computer.
4. What occurs when the app crashes? Emma tries it, and kills the program.
5. After two seconds, systemd starts it again.
6. The state is active again.

### 17. The app on her laptop

**Picture:** Two terminals of the laptop, one above the other. The first one at "second session": the command in three lines: aws ssm start-session --target $INSTANCE_ID \ --document-name AWS-StartPortForwardingSession \ --parameters portNumber=8000,localPortNumber=8000, then: Port 8000 opened for sessionId emma-... / Waiting for connections... At "port eight thousand" the two numbers are marked. The second one at "asks": curl localhost:8000 with the same answer as in the step before. Beside them the line laptop, Session Manager, server: a small request goes through it at "through". At "closes" the first terminal ends, and the way is gone.

1. Emma wants to see the app on her laptop. But port eight thousand of the server is closed too.
2. So she opens a second session. This one brings a port, and not a prompt.
3. The long name means: forward a port. Then come the port of the server and her own.
4. Port eight thousand opened, says the first terminal, and it waits.
5. In a second terminal, she asks her own laptop, and the app on the server answers.
6. The request went through the line of the agent. No rule changed for it.
7. When she closes this session, the way is gone. Emma cannot forget it for half a year.

### 18. What is an alarm?

**Picture:** A line of the processor over time, from the left to the right, with the number line 0 to 100 percent. At "each five minutes" dots come on it. At "seventy" a line at 70. At "two" two dots above the line, one after the other, are red, and the bell rings. At "short" one single dot above the line, and the bell stays calm, in green. The terminal at "alarm": typed: ./alarm.sh emma@example.com with its three real lines. At "confirm" an email with a button "Confirm subscription". At the last sentence the line of the old server: full from one moment on, and an email ten to fifteen minutes later.

1. Nobody saw the strange program until the pages were slow. So the server needs an alarm.
2. AWS measures the processor of each server, and writes down one number for each five minutes.
3. The alarm has one rule: more than seventy percent, two times one after the other.
4. So a short peak sends no email, but ten minutes of heavy work send one.
5. Emma starts the script alarm.sh, with her email address.
6. AWS first sends a message with a link. She must confirm it, or no alarm gets to her.
7. With this rule, the email comes ten to fifteen minutes after such a program starts.

### 19. Test the alarm

**Picture:** The terminal: the command in two lines: aws cloudwatch set-alarm-state --alarm-name practice-desk-cpu \ --state-value ALARM --state-reason "a test by hand" (it prints nothing). At "changes" the lamp of the alarm changes from OK to ALARM. At "mailbox" the message goes from the alarm to a mailbox with the name practice-desk-alarms and on to the phone. At "email" the phone shows an email: "ALARM: practice-desk-cpu", green tick. At "goes back" the lamp is OK again. At "spam" a spam folder with an email in it, in red.

1. Does this email really come? Emma does not wait for the next stranger. She tests it.
2. This command sets the state of the alarm to alarm, by hand, with a reason.
3. The processor of the server is calm.
4. The alarm writes to a mailbox in AWS, and the mailbox sends the email to Emma.
5. The email is there. A moment later, the alarm goes back to its true state.
6. If no email comes, look at two places: the link to confirm, and the spam folder.

### 20. All parts in one picture

**Picture:** The full map, wide, with three fields. Field 1 "prepare" at "prepare": bucket with the app files, role, security group, user data, each at its word. Field 2 "run" at "run": the instance, large, with the agent, the app as a service and its user desk. Field 3 "watch" at "watch": Session Manager, the alarm with the mailbox, the log. At "calls" the line from the agent to Session Manager gets light, at "Emma" the line from her laptop to Session Manager. At "customers" the load balancer comes at the edge, with one green arrow to port 8000, and the word "only from the load balancer". A grey arrow from the internet to the server stops.

1. These are all the parts. Prepare: the app files, the role, the security group and the script.
2. Run: the instance starts, the script installs the app, and the agent calls out.
3. Watch: Session Manager for the way in, the alarm for the processor, and the log.
4. Emma comes in through the line of the agent, and nobody comes in from the internet.
5. And the customers? They come to the load balancer, as before.
6. For them, the security group gets one rule later: only the load balancer may talk to the app.

### 21. Stop is not delete

**Picture:** Two racks side by side. At "stop" the left one is dark, but its disk still has a light and a small running amount, in red. At "terminate" the right one goes away with its disk, in green. Then the terminal: typed: ./cleanup.sh. Its real lines come one after the other: deleted: server i-... / alarm and mailbox / security group / role / bucket, and at each line the thing goes from the map of the step before. At "count" the four last lines: servers: 0, disks: 0, fixed addresses: 0, buckets: 0. At "zero" the four zeros are green.

1. The test is over. Emma can stop the server, but stop is not delete.
2. A stopped server still has its disk, and the disk still costs money.
3. Terminate is the word for delete. The server goes, and its disk goes with it.
4. Emma starts cleanup.sh. It removes the server first, because the group is still around it.
5. Then the group, the role and the bucket go.
6. At the end, the script counts what is left.
7. Servers, disks, fixed addresses, buckets: four times zero.
8. Now Emma knows the way. She builds the real server, and then terminates the old one.

### 22. When do you need no server?

**Picture:** Three questions from top to bottom, each with its answer at the right. At "one small web app" a container goes into a container service of the cloud: no server to update. At "own programs" a server with a tool of its own: tick. At "other cloud" a row of other servers with a telephone line each: "the same idea". At "work" a small list beside the server: updates, disk, users, alarms. At the last sentence a scale: one small app, and a server with its list.

1. Do you need a server at all? It is work: updates, disks, users and alarms.
2. For one small web app, a container service is enough. There, you look after no server.
3. Take a server when a program needs the full computer, or when it cannot run in a container.
4. And for a server in another cloud? The idea is the same.
5. Look for a tool that calls out from the inside, and that asks who you are.
6. If you must keep SSH, open it only for your own network, and only with keys.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.

1. Some rules keep your servers safe.
2. Give a server a role, because a key on its disk is there for each stranger who gets in.
3. Read the log of the first start, because the server is on, even when no app is there.
4. Test the alarm one time, because an email that nobody confirmed never comes.
5. Do not open a port for five minutes, because a rule has no end date.
6. Do not clean a server after a stranger was on it, because nobody knows what is different.
7. And do not only stop a test server, because its disk still costs money.

### 24. Your turn

**Picture:** The cure of the opening, large: the house with a wall in place of door 22, no row of people, and the green telephone line. Emma works at her laptop, and the page of Practice Desk is fast. At "calls out" the claim in two lines: the server calls out, AWS checks who you are. Then the terminal, large: ./open-rules.sh with the real line of step 2, its numbers 22 marked in red at "twenty-two". At "close" this line gets a green line through it.

1. Look at Practice Desk one last time. The pages are fast, and no stranger stands at a door.
2. The new server has no open door. It calls out, and AWS checks who wants to come in.
3. Now look at your own account. The script open-rules.sh lists each rule for the full internet.
4. Is port twenty-two there? Possibly it was only for five minutes.
5. If nobody needs it, close it now.
