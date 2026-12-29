"""The script of the film of d14, "A server with no open door". Run: python3 redo/brief/gen/d14_story.py
It writes videos/story/d14/story.json and commands.txt. The real lines of the terminals are in docs/stories/notes/d14.md."""
import json, pathlib
F = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d14"
F.mkdir(parents=True, exist_ok=True)


def s(title, picture, lines, more=None, **k):
    return {"title": title, **k, "picture": picture, "lines": lines, **({"more": more} if more else {})}


STEPS = [
 s("Five minutes in spring", "Emma in the office with her laptop (picture emma-office). Her note, which is blank in the picture, has the word \"later\". On the screen of the laptop is the page of a firewall rule: \"SSH, port 22, from all addresses\". The sign \"Expected: Open five minutes\" (green, tick) at \"five\" in sentence 1, the sign \"Wrong: Open six months\" (red, cross) at \"half a year\" in sentence 4. At \"test\" in sentence 2 a small row comes on the screen: user test, password test. At \"twenty\" the page of Practice Desk loads and loads: 20 s. Panel at \"stranger\": a front door with the number 22, and a very long row of grey people who try keys. Red is the one person whose key turns: test / test. At \"log\" a paper with many equal lines, and nobody in front of it. At the title the cure: the door is a wall now, the row is gone, and a telephone line goes from the house to the outside, in green.",
   ["In spring, Emma opens a door of her server to the full internet, only for five minutes.",
    "A colleague must look at something, so she also makes a user, test, with the password test.",
    "The work is done, and Emma forgets the door and the user.",
    "In autumn, half a year later, many pages of Practice Desk need twenty seconds.",
    "A stranger guessed the password, and now a strange program works so hard that the pages wait.",
    "The rule had no end date, and each wrong password was one line in a log that nobody read.",
    "The cure is a server with no open door: it calls out, and AWS checks who wants to come in.",
    "In this video, you start such a server, get in, watch it, and delete it."],
   open={"problem": "A door for remote work stays open for half a year, with a user test and the password test. A stranger comes in, and a strange program takes all the work of the server.", "topic": "A server with no open door", "promise": "You start a server that has no open port, get in, watch it, and delete it."}),
 s("Which door was it?", "The terminal, folder practice-desk-server. At \"script\" the command ./open-rules.sh and its line: sg-2cb1f49407027dd7c  22  22  for five minutes. At \"twenty-two\" the two numbers are marked in red, at \"five\" the words \"for five minutes\". At \"public\" the words \"Public address: not removed\" in red in the server. At \"keys\" a flat server with two small signs: a key with a tick, a password field with a cross. At \"changed\" the cross at the password becomes a tick, in red. Then the terminal is clear, and the second command comes at \"log\": grep \"password for\" auth.log | tail -3, with its three real lines. At \"wrong\" the two lines Failed, at \"accepted\" the line \"Accepted password for test\" in red.",
   ["Emma is an engineer of Practice Desk. A small script lists each rule for the full internet.",
    "It finds port twenty-two. A port is a door with a number. This one is for SSH, the remote sign-in.",
    "The rule still says: for five minutes. And nobody removed the public address of this old server.",
    "Usually, a new server in AWS accepts only keys. In spring, Emma also allowed passwords.",
    "Then she searches the log of the server for the word password.",
    "The first lines are wrong guesses, each one from the same stranger.",
    "The last line says: accepted password for test. This is how the stranger came in."],
   {"2": 0.5, "7": 0.4}),
 s("Do not clean this server", "At \"deletes\" the row of the rule goes away, and door 22 closes. At \"still runs\" the server behind the closed door: its processor bar is full, in red. At \"new keys\" three grey question marks in the server: a new key, a changed program, a new user. At \"nobody knows\" a cleaning cloth stops in front of the server, with a red cross. At \"load balancer\" the sign of the load balancer with two racks behind it: its line to the old one goes, and the line to the second copy stays, in green. At \"new one\" an empty place for a new rack, with a dashed edge. At \"test account\" a frame with the name \"test account\" around this place.",
   ["First, Emma deletes the rule. Now no new stranger comes in.",
    "But the strange program still runs. A closed door throws nobody out.",
    "Can she clean the server? Possibly the stranger added a key, or changed a program.",
    "Nobody knows what is different now.",
    "Practice Desk has a second copy on another server. The load balancer sends all customers there.",
    "So Emma has time to build a new server from zero.",
    "She tries it in her test account first, before a customer comes."],
   {"2": 0.4, "4": 0.4}),
 s("A house with no front door", "A small house in soft 3D, seen from the front. The front door has a number 22 and a row of people. At \"no front door\" the door becomes a plain wall, and the row goes away. At \"caretaker\" a caretaker stands inside at a telephone. At \"calls\" a line goes from the house to a small office with a desk. At \"stays\" the line stays, calm and blue. At \"you\" a person comes to the desk of the office, at \"who\" the person shows a card. At \"connects\" the line gets green from the person to the caretaker.",
   ["How do you get into a house that has no front door? You ask the person inside.",
    "Think of a house with only walls. A caretaker lives in it, and has a telephone.",
    "In the morning, the caretaker calls an office, and the line stays open all day.",
    "You go to this office. It asks who you are, and it looks at your card.",
    "Then the office connects you, and you speak with the caretaker.",
    "A stranger on the street finds a wall. No key helps, because it has no lock."],
   {"3": 0.4, "6": 0.4}, beat="MAP", shows="A house with no front door"),
 s("The note for the first day", "The same house, empty inside. At \"note\" a paper with four short lines: get the boxes, make a room, put in the lamp, turn it on. At \"boxes\", \"room\" and \"lamp\" the caretaker does each thing, and each line gets a tick. At \"wrong word\" line 2 has a red mark, and the caretaker thinks, asks on the telephone, and goes on. At \"computer\" a small flat script paper with the same red mark: it stops there, and the lines below stay grey. At the last sentence four small signs: a wall, a telephone, an office, a note.",
   ["The house is new and empty. So how does it get ready, when you never go in?",
    "You write a note for the caretaker, for the first day.",
    "Get the boxes, make a room, put in the lamp, and turn it on.",
    "The caretaker does this one time, in this order. After that, the house is ready.",
    "If one word in the note is wrong, the caretaker thinks, and asks.",
    "A computer does not. It stops at the first error, and the rest of the note stays undone.",
    "Emma needs the same four things in AWS: a wall, a caller, an office and a note."],
   {"6": 0.4}, beat="SHOW", shows="A house with no front door"),
 s("What is an instance?", "A data centre with many racks. At \"rent\" one part of one rack lights up and gets the name \"practice-desk-server\". At \"instance\" the word, large. At \"size\" a card with \"t4g.micro\", at \"two\" two processor signs, at \"one gigabyte\" one memory sign. Sentence 4: the two processor signs, with the words: it calculates. Sentence 5: the memory sign, with the words: what the programs need now. At \"second\" a counter runs while the light of the server is green, and at \"one cent\" the amount: about 1 cent for one hour (US East, example). At \"address\" and \"disk\" two small lines below it, each with its own small amount.",
   ["Emma does not buy a computer. She rents one from AWS, in a data centre.",
    "Such a rented server has the name instance.",
    "She chooses a size. The small one, t4g micro, has two processors and one gigabyte of memory.",
    "The processor is the part that calculates. The strange program used all of it, so pages waited.",
    "The memory holds what the programs need at this moment. The disk keeps all files.",
    "She pays for each second that the server runs. This size costs about one cent for each hour.",
    "The disk and the public address cost a little too.",
    "One day is cheap. A server that somebody forgets for a year is not."],
   {"2": 0.4, "4": 0.5, "6": 0.4}),
 s("What is an image?", "At \"disk\" an empty disk for the new server. At \"image\" a flat template with the sign of Ubuntu and the words \"Ubuntu 24.04\". At \"copy\" a copy of it goes onto the disk. At \"AMI\" the name, large, with its words: Amazon Machine Image. At \"number\" the ID ami-... changes one time, two times. At \"name\" the fixed name .../ubuntu/server/24.04/.../ami-id stays, and an arrow goes from it to the newest ID. At \"small program\" one small green block in the image gets light: \"agent\".",
   ["A new computer has an empty disk. Where does Linux come from?",
    "From an image: a finished disk with a system on it. The server starts with a copy.",
    "In AWS, the name is AMI: Amazon machine image. Emma takes the one with Ubuntu.",
    "Each new version of the image gets a new number. So a number in a script gets old.",
    "The script asks for a fixed name, and AWS gives the number of the newest image.",
    "This image has one more thing in it: a small program, the agent. Emma needs it soon."],
   {"3": 0.4}),
 s("What is a security group?", "The server, large, with a frame around it. At \"security group\" the frame gets its name. At \"way in\" a list with the head \"way in\", at \"way out\" a second list with the head \"way out\". The old group at the left: way in: port 22 from 0.0.0.0/0, in red. At \"zeros\" the line shows 0.0.0.0/0, and three addresses that fit it. At \"practice-desk-web\" the new group at the right with this name, its list \"way in\" is empty. At \"stops\" three grey arrows from the internet stop at the frame. At \"out\" one green arrow goes out from the server, and at \"answer\" the answer comes back on the same line.",
   ["Who may talk to this server? A security group decides it. This is a firewall around the server.",
    "It has two lists: one for the way in, and one for the way out.",
    "The old group had one line for the way in: port twenty-two, for all addresses.",
    "It looks like this: four zeros, slash, zero. No number is fixed, so each address fits.",
    "The new group has the name practice-desk-web, and its list for the way in is empty.",
    "So each call from the internet stops here. No port answers, and no password helps.",
    "The way out is open. The server can start a call, and the answer may come back."],
   {"2": 0.4, "4": 0.5, "5": 0.4}),
 s("The server calls out", "The new server in its frame, with no door, at the right. The small green block \"agent\" is in it. In the middle the service Session Manager. At \"agent\" the block gets light. At \"calls\" a line goes from the agent out to Session Manager. At \"stays\" the line gets steady. At \"Emma\" the laptop of Emma at the left, at \"signs in\" a card goes from her to Session Manager. At \"allowed\" a tick. At \"connects\" the line is green from the laptop to the server. At \"way in\" the empty list of the security group again. At \"caretaker\" one flat small sign of a telephone.",
   ["But now the door is closed for Emma too. How does she get in?",
    "The agent does it. This small program runs on the server, and it calls AWS from the inside.",
    "It calls the service Session Manager, and the line stays open.",
    "Emma calls Session Manager too, and signs in with her own user.",
    "AWS checks if this user is allowed to open a session on this server.",
    "Then Session Manager connects her with the open line. The list for the way in stays empty.",
    "The agent is the caretaker, and Session Manager is the office."],
   {"3": 0.4, "6": 0.5}),
 s("What is an instance role?", "The server at the right, a bucket with two files (app.py, practice-desk.service) at the left, Session Manager above. At \"key\" an access key goes to the disk of the server, in red with a cross. At \"role\" a card holder with the name practice-desk-server hangs on the server. At \"two things\" its list: \"talk to Session Manager\", \"read the app files\". At \"asks\" the server shows the card and gets a short key with a clock, at \"new ones\" the next one comes alone. At \"nothing else\" three grey requests stop: delete a file, start a server, read another bucket.",
   ["The new server needs the files of the app, and they are in a closed bucket.",
    "Emma can copy an access key onto the server. But then a stranger on it has the key too.",
    "So the server gets a role: a name with rights, but with no password and no stored key.",
    "This one allows two things: talk to Session Manager, and read the app files.",
    "Programs on the server ask for keys, and AWS gives them short ones.",
    "The role can do nothing else. It cannot delete a file, and it cannot start a server.",
    "Without the first right, the agent calls, and AWS refuses. Then Emma has no way in."],
   {"3": 0.4, "7": 0.4}),
 s("What is user data?", "The editor with first-start.sh, large. At \"user data\" the name stands above the file. At \"one time\" a small line of time of the server: first start with the script, second start without it. At \"packages\" the echo line 1 and apt-get, at \"command line\" the echo line 2, at \"user\" the line useradd ... desk, at \"files\" the line aws s3 cp, at \"service\" the line systemctl enable --quiet --now practice-desk. Each line gets its mark at its word, and the file moves up. At \"set, e\" the line set -euo pipefail is marked. At \"note\" one small flat sign of the note.",
   ["Who installs the app, when nobody goes onto the server? A script: the note for the first day.",
    "In AWS it has the name user data. The server runs it one time, on its first start, as root.",
    "First it installs the packages, and the aws command.",
    "Then it makes a normal user for the app, with the name desk.",
    "It gets the app files from the bucket, with the role of the server. No key is in this script.",
    "At the end, systemd starts the app as a service.",
    "Near the top is the line set -e. With it, the script stops at the first error."],
   {"2": 0.5, "5": 0.4}),
 s("Ask before you start", "The terminal, folder practice-desk-server: ./server-up.sh test. Its four real lines come one after the other: 1. app files ... / 2. role: practice-desk-server / 3. security group: sg-... / 4. dry run: the start is allowed. Beside it, at \"files\", \"role\" and \"group\", the three things get their place on an empty floor. At \"dry run\" line 4 is marked, and a paper with a question goes to AWS: \"May I?\". At \"starts nothing\" the place of the server stays empty, with a dashed edge. At \"right\" a small red example of a refusal, at \"pays\" a green card: no server, no cost.",
   ["All parts are clear now. The script server-up.sh puts them together.",
    "Emma starts it with the word test. So it makes the small parts, but no server.",
    "The app files go into the bucket. The role and the security group are there too.",
    "The last line is the dry run. The script asks AWS: may I start this server?",
    "AWS checks the rights, and says yes. But it starts nothing.",
    "If a right is missing, Emma sees it here, before she pays for a server."],
   {"4": 0.4}),
 s("The server starts", "The terminal: typed: ./server-up.sh. The four lines of the step before come fast, then line 5: \"5. server: i-8469058dcb4841d0b is running\", and below it the line export INSTANCE_ID=i-8469058dcb4841d0b. At \"number\" the ID is marked. At \"copies\" the command export INSTANCE_ID=... comes at the prompt. Beside it the rack gets its light at \"runs\". At \"running\" a small sign: \"running = the computer is on\". At \"note\" the script paper in the rack, its lines get ticks one after the other. At \"some minutes\" a clock.",
   ["Now for real. Emma types server-up.sh with no other word.",
    "The first four lines are the same. Then the fifth line comes: the server runs.",
    "It has a number, the instance ID. Emma copies the last line, and keeps it in a variable.",
    "Be careful with this word. Running means only that the computer is on.",
    "The script of the first start needs some minutes to install all things.",
    "Until then, no app answers. If the script stops, AWS still says running."],
   {"4": 0.4, "6": 0.5}),
 s("Get in with no open port", "At the left the terminal of the laptop: typed: aws ssm start-session --target $INSTANCE_ID. Then the line: Starting session with SessionId: emma-..., and the prompt changes to a plain $. At \"who am I\" the command whoami with the answer ssm-user. At the right the picture of step 9: laptop, Session Manager, server, and the line gets green at \"open\". At \"no port\" the empty list for the way in. At \"stranger\" a grey person in front of the plain wall. At \"log\" the name emma and a time in a small list at Session Manager.",
   ["The server has no open port, and Emma wants to get in.",
    "She types: aws ssm start-session, and the target is the number of her server.",
    "For this, her laptop needs one small addition, the Session Manager plugin.",
    "The session starts, and the prompt changes. From now on, she works on the server.",
    "She asks: who am I? The answer is ssm-user. This user comes with the agent.",
    "The list for the way in is still empty. A stranger finds no port, and no place for a password.",
    "And AWS writes down who opened a session, and when."],
   {"4": 0.4, "6": 0.5}),
 s("Did the first start work?", "The terminal in the session (bash, plain $). At \"log\" the command sudo tail -2 /var/log/cloud-init-output.log with its last line \"first start: done\", green tick. Then a second, smaller terminal with the title \"another server, one wrong word\": the line \"gunicron\" in the script gets a red mark at \"letters\", and at \"unable\" the real line: E: Unable to locate package gunicron. At \"lines after it\" the four lower lines of the script stay grey: no user, no files, no service. At \"running\" the sign \"running\" of AWS stands green beside the dead app.",
   ["Is the app there now? The script wrote each step into a log on the server.",
    "Emma reads the last two lines of this log: tail, minus two.",
    "The last line says: first start, done. So all the steps worked.",
    "And with an error? In a test, two letters in the name of a package are in the wrong order.",
    "The log says: unable to locate package. The script stopped there, at step one of five.",
    "No user, no files, no app. And AWS still shows this server as running.",
    "So look into this log first, when a new server does not answer."],
   {"3": 0.4, "6": 0.5}),
 s("It starts again alone", "The terminal in the session. At \"curl\" the command curl localhost:8000 with its answer {\"app\":\"Practice Desk\",\"server\":\"practice-desk-server\",\"status\":\"ok\",\"user\":\"desk\"}. At \"desk\" the last part is marked in green. At \"kills\" the command sudo systemctl kill -s KILL practice-desk; beside it the app block falls, in red. At \"two seconds\" a small clock with 2 s, and the block stands again, in green, with systemd as a hand behind it. At \"active\" the command systemctl is-active practice-desk with the answer active. At \"full computer\" two small cases: app as root with the full rack in red, app as desk with only its own folder in red.",
   ["Emma asks the app on the server itself, with curl. It answers: status okay.",
    "The answer also shows the user of the app: desk. It is not root.",
    "So a stranger who breaks into the app does not get the full computer.",
    "What occurs when the app crashes? Emma tries it, and kills the program.",
    "After two seconds, systemd starts it again.",
    "The state is active again."],
   {"3": 0.4, "5": 0.4}),
 s("The app on her laptop", "Two terminals of the laptop, one above the other. The first one at \"second session\": the command in three lines: aws ssm start-session --target $INSTANCE_ID \\ --document-name AWS-StartPortForwardingSession \\ --parameters portNumber=8000,localPortNumber=8000, then: Port 8000 opened for sessionId emma-... / Waiting for connections... At \"port eight thousand\" the two numbers are marked. The second one at \"asks\": curl localhost:8000 with the same answer as in the step before. Beside them the line laptop, Session Manager, server: a small request goes through it at \"through\". At \"closes\" the first terminal ends, and the way is gone.",
   ["Emma wants to see the app on her laptop. But port eight thousand of the server is closed too.",
    "So she opens a second session. This one brings a port, and not a prompt.",
    "The long name means: forward a port. Then come the port of the server and her own.",
    "Port eight thousand opened, says the first terminal, and it waits.",
    "In a second terminal, she asks her own laptop, and the app on the server answers.",
    "The request went through the line of the agent. No rule changed for it.",
    "When she closes this session, the way is gone. Emma cannot forget it for half a year."],
   {"5": 0.4, "7": 0.5}),
 s("What is an alarm?", "A line of the processor over time, from the left to the right, with the number line 0 to 100 percent. At \"each five minutes\" dots come on it. At \"seventy\" a line at 70. At \"two\" two dots above the line, one after the other, are red, and the bell rings. At \"short\" one single dot above the line, and the bell stays calm, in green. The terminal at \"alarm\": typed: ./alarm.sh emma@example.com with its three real lines. At \"confirm\" an email with a button \"Confirm subscription\". At the last sentence the line of the old server: full from one moment on, and an email ten to fifteen minutes later.",
   ["Nobody saw the strange program until the pages were slow. So the server needs an alarm.",
    "AWS measures the processor of each server, and writes down one number for each five minutes.",
    "The alarm has one rule: more than seventy percent, two times one after the other.",
    "So a short peak sends no email, but ten minutes of heavy work send one.",
    "Emma starts the script alarm.sh, with her email address.",
    "AWS first sends a message with a link. She must confirm it, or no alarm gets to her.",
    "With this rule, the email comes ten to fifteen minutes after such a program starts."],
   {"3": 0.5, "6": 0.4}),
 s("Test the alarm", "The terminal: the command in two lines: aws cloudwatch set-alarm-state --alarm-name practice-desk-cpu \\ --state-value ALARM --state-reason \"a test by hand\" (it prints nothing). At \"changes\" the lamp of the alarm changes from OK to ALARM. At \"mailbox\" the message goes from the alarm to a mailbox with the name practice-desk-alarms and on to the phone. At \"email\" the phone shows an email: \"ALARM: practice-desk-cpu\", green tick. At \"goes back\" the lamp is OK again. At \"spam\" a spam folder with an email in it, in red.",
   ["Does this email really come? Emma does not wait for the next stranger. She tests it.",
    "This command sets the state of the alarm to alarm, by hand, with a reason.",
    "The processor of the server is calm.",
    "The alarm writes to a mailbox in AWS, and the mailbox sends the email to Emma.",
    "The email is there. A moment later, the alarm goes back to its true state.",
    "If no email comes, look at two places: the link to confirm, and the spam folder."],
   {"5": 0.4}),
 s("All parts in one picture", "The full map, wide, with three fields. Field 1 \"prepare\" at \"prepare\": bucket with the app files, role, security group, user data, each at its word. Field 2 \"run\" at \"run\": the instance, large, with the agent, the app as a service and its user desk. Field 3 \"watch\" at \"watch\": Session Manager, the alarm with the mailbox, the log. At \"calls\" the line from the agent to Session Manager gets light, at \"Emma\" the line from her laptop to Session Manager. At \"customers\" the load balancer comes at the edge, with one green arrow to port 8000, and the word \"only from the load balancer\". A grey arrow from the internet to the server stops.",
   ["These are all the parts. Prepare: the app files, the role, the security group and the script.",
    "Run: the instance starts, the script installs the app, and the agent calls out.",
    "Watch: Session Manager for the way in, the alarm for the processor, and the log.",
    "Emma comes in through the line of the agent, and nobody comes in from the internet.",
    "And the customers? They come to the load balancer, as before.",
    "For them, the security group gets one rule later: only the load balancer may talk to the app."],
   {"3": 0.4, "4": 0.4}),
 s("Stop is not delete", "Two racks side by side. At \"stop\" the left one is dark, but its disk still has a light and a small running amount, in red. At \"terminate\" the right one goes away with its disk, in green. Then the terminal: typed: ./cleanup.sh. Its real lines come one after the other: deleted: server i-... / alarm and mailbox / security group / role / bucket, and at each line the thing goes from the map of the step before. At \"count\" the four last lines: servers: 0, disks: 0, fixed addresses: 0, buckets: 0. At \"zero\" the four zeros are green.",
   ["The test is over. Emma can stop the server, but stop is not delete.",
    "A stopped server still has its disk, and the disk still costs money.",
    "Terminate is the word for delete. The server goes, and its disk goes with it.",
    "Emma starts cleanup.sh. It removes the server first, because the group is still around it.",
    "Then the group, the role and the bucket go.",
    "At the end, the script counts what is left.",
    "Servers, disks, fixed addresses, buckets: four times zero.",
    "Now Emma knows the way. She builds the real server, and then terminates the old one."],
   {"2": 0.4, "7": 0.5}),
 s("When do you need no server?", "Three questions from top to bottom, each with its answer at the right. At \"one small web app\" a container goes into a container service of the cloud: no server to update. At \"own programs\" a server with a tool of its own: tick. At \"other cloud\" a row of other servers with a telephone line each: \"the same idea\". At \"work\" a small list beside the server: updates, disk, users, alarms. At the last sentence a scale: one small app, and a server with its list.",
   ["Do you need a server at all? It is work: updates, disks, users and alarms.",
    "For one small web app, a container service is enough. There, you look after no server.",
    "Take a server when a program needs the full computer, or when it cannot run in a container.",
    "And for a server in another cloud? The idea is the same.",
    "Look for a tool that calls out from the inside, and that asks who you are.",
    "If you must keep SSH, open it only for your own network, and only with keys."]),
 s("Dos and don’ts", "Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.",
   ["Some rules keep your servers safe.",
    "Give a server a role, because a key on its disk is there for each stranger who gets in.",
    "Read the log of the first start, because the server is on, even when no app is there.",
    "Test the alarm one time, because an email that nobody confirmed never comes.",
    "Do not open a port for five minutes, because a rule has no end date.",
    "Do not clean a server after a stranger was on it, because nobody knows what is different.",
    "And do not only stop a test server, because its disk still costs money."]),
 s("Your turn", "The cure of the opening, large: the house with a wall in place of door 22, no row of people, and the green telephone line. Emma works at her laptop, and the page of Practice Desk is fast. At \"calls out\" the claim in two lines: the server calls out, AWS checks who you are. Then the terminal, large: ./open-rules.sh with the real line of step 2, its numbers 22 marked in red at \"twenty-two\". At \"close\" this line gets a green line through it.",
   ["Look at Practice Desk one last time. The pages are fast, and no stranger stands at a door.",
    "The new server has no open door. It calls out, and AWS checks who wants to come in.",
    "Now look at your own account. The script open-rules.sh lists each rule for the full internet.",
    "Is port twenty-two there? Possibly it was only for five minutes.",
    "If nobody needs it, close it now."],
   {"2": 0.5}),
]

S = {
 "slug": "d14-concept", "lesson": "d14", "title": "A server with no open door",
 "claim": "Open no door to the server. It calls out, AWS checks who you are, and you come in through that connection.",
 "idea": "Emma, an engineer of Practice Desk, opened port 22 for five minutes and forgot it, and a stranger guessed a simple password. A house with no front door and a caretaker who calls an office show the cure one time, in steps 4 and 5. After that, the story is only her work: a server that installs itself, a way in with no open port, an alarm, and a cleanup that counts to zero.",
 "map": [["The server", "The house"], ["A security group with no rule for the way in", "The wall in place of the front door"], ["The agent on the server", "The caretaker, who calls the office"], ["Session Manager", "The office, which asks who you are and connects you"], ["User data, the script of the first start", "The note for the first day"]],
 "limits": [
  "The caretaker thinks when the note is wrong. The script stops at the first error. Step 5 and step 15 say it.",
  "Emma, Practice Desk, the half year and the twenty seconds are an example. The three lines of the log in step 2 are real: two local containers, a server and a stranger with eight usual passwords (labs/practice-desk-server/open-door.sh).",
  "No AWS account was used. The session (step 14), the port on the laptop (step 17), the time of the first start, the state running with a stopped script and the emails (steps 18 and 19) come from the documentation of AWS and from the code of the Session Manager plugin.",
  "The lines of server-up.sh, alarm.sh, cleanup.sh and open-rules.sh are real runs against moto, a program that answers like AWS and starts no server. The script of the first start ran in a container of Ubuntu 24.04 with systemd, and the app answered there (redo/brief/runs/d14).",
  "The price of about one cent for an hour is the list price of a t4g.micro in US East, 0.0084 dollars, December 2026. Other regions cost a little more.",
  "A server with no open port can still be attacked through its app, through the user of Emma, or through a package that it installs."],
 "poster": "1.96",
 "say": {"SSH": "S S H", "AWS": "A W S", "AMI": "A M I", "t4g": "T four G", "ID": "I D", "practice-desk-web": "practice desk web", "systemd": "system D", "Ubuntu": "oo-boon-too", "okay": "okay", "set -e": "set, E", "server-up.sh": "server up dot S H", "alarm.sh": "alarm dot S H", "cleanup.sh": "cleanup dot S H", "open-rules.sh": "open rules dot S H", "ssm": "S S M", "ssm-user": "S S M user", "start-session": "start session"},
 "fine": ["morning", "running", "Running"],
 "view": {"open": [1], "analogy": [4, 5], "back": [9], "job": [12, 21], "where": [2, 14, 15, 24], "when": [22], "dos": [23],
          "hard": {"a server with no way in that you can still reach": [8, 9, 14], "rights without a key on the server": [10], "a script that nobody watches": [11, 13, 15], "a port that lives only as long as the session": [17], "stop and terminate": [21]}},
 "steps": STEPS}
(F / "story.json").write_text(json.dumps(S, indent=1, ensure_ascii=False) + "\n")

CMDS = r'''./open-rules.sh

grep "password for" auth.log | tail -3

./server-up.sh test

./server-up.sh

export INSTANCE_ID=i-8469058dcb4841d0b

aws ssm start-session --target $INSTANCE_ID

whoami

sudo tail -2 /var/log/cloud-init-output.log

sudo tail -1 /var/log/cloud-init-output.log

curl localhost:8000

sudo systemctl kill -s KILL practice-desk

systemctl is-active practice-desk

aws ssm start-session --target $INSTANCE_ID \
  --document-name AWS-StartPortForwardingSession \
  --parameters portNumber=8000,localPortNumber=8000

./alarm.sh emma@example.com

aws cloudwatch set-alarm-state --alarm-name practice-desk-cpu \
  --state-value ALARM --state-reason "a test by hand"

./cleanup.sh
'''
(F / "commands.txt").write_text(CMDS)
print(len(STEPS), "steps", sum(len(l.split()) for x in STEPS for l in x["lines"]), "words")
