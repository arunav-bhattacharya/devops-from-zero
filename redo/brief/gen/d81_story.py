"""The script of the film of d81, "Rights in the cloud". Run: python3 redo/brief/gen/d81_story.py
It writes videos/story/d81/story.json and commands.txt. Each output comes from redo/brief/runs/d81."""
import json, pathlib
F = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d81"
S = []


def step(title, picture, lines, more=None, **k):
    d = {"title": title, **k, "picture": picture, "lines": lines}
    if more: d["more"] = {str(a): b for a, b in more.items()}
    S.append(d)


step("One wrong letter, and a year is gone",
    "Victor at his desk with a view of the harbour (victor-office), with his laptop. The large screen shows a page of Bookshop, “Invoices 2025”, with no row: “0 files”. At “each night” a small line above it: “count-invoices, 02:00, done”. At “one letter” the word LISTS stands large, and its last S falls out: LIST. Signs: Expected “One list deleted” (green), Wrong “A year deleted” (red). Behind the scene, at “told the cloud”: a remote control with one hundred buttons in exact rows, with small labels: count, read, delete, users, servers. Three buttons have a mark. At “delete everything” the button “delete all” is pressed: red. At the title (“The cure”) the same remote control has a cover. Only three buttons are free, in green: “list”, “write a list”, “delete a list”.",
    ["This morning, the folder with your invoices is empty. The invoices of a full year are gone.",
     "Each night, a small script counts them. At the end, it deletes its own list, and only this list.",
     "But yesterday, you changed one line, and one letter in the name of a folder is missing.",
     "So in the night, the script told the cloud: delete everything here. And the cloud did it.",
     "The script had all rights from its first day. It always worked, so nobody looked at them.",
     "The cure is a short policy: a text that gives a program only the rights that it needs.",
     "In this video, you read a policy, see what a script really used, and cut its rights to that."],
    {3: 0.6, 5: 0.6},
    open={"problem": "A script that only counts has the right to delete everything, so one missing letter deletes the invoices of a year.",
          "topic": "Policy: the text that says what a program may do in the cloud",
          "promise": "You read a policy line by line, see what a script really used, and cut its rights to that."})

step("What the script does each night",
    "Victor at the left. In the middle a bucket, large, with the name “bookshop-invoices”, open at the front, with two folders: “invoices” with twelve small files (2025-01 to 2025-12), and “lists”, empty. At the right the script as a card. At “names” twelve short names go from the folder invoices onto a paper “names.txt”. At “puts this list” the paper goes into the folder lists. At “counts” the number 12 comes on the card. At “deletes” the paper goes out of the folder lists; the twelve files stay. At the last sentence, for a moment, the card stops with a grey mark and the paper still lies in lists; the small words “what if it stops here?”.",
    ["This is the story of Victor, an engineer at Bookshop. His script has a small job.",
     "The invoices lie in a bucket: a store with a name in S3, the service of AWS for files.",
     "First, the script asks for the names of all invoices, and writes them into a list.",
     "It puts this list into the same bucket, into a folder of its own: lists.",
     "Then it counts the lines of the list, and shows the number.",
     "At the end, it deletes the list, because the work is done.",
     "Why a list at all? If the script stops too early, the list is still there, and Victor sees it."],
    {3: 0.4, 5: 0.6})

step("The letter that is missing",
    "The editor with count-invoices.sh (nine lines, see the notes). At “line four” LISTS=lists gets a blue mark. At “line nine” the last line gets it. At “LIST” the end of the name in line nine, $LIST, gets a red mark, with the place of the missing S. Then the editor goes up and gets small, and two lines come large, one below the other: with $LISTS “delete  s3://bookshop-invoices/lists” with one small paper beside it, green; with $LIST “delete  s3://bookshop-invoices/” with an empty place after the slash and the full bucket beside it, red. At “puts nothing” the word $LIST changes into an empty frame.",
    ["Victor opens the script. Line four keeps the name of the folder in a variable, LISTS.",
     "Line nine deletes. It takes the bucket, a slash, and then the value of this variable.",
     "But since yesterday, line nine says LIST. The letter S at the end is missing.",
     "Bash does not know a variable LIST. So it puts nothing in this place, and shows no error.",
     "With the right name, the line says: delete the folder lists in this bucket.",
     "With the wrong name, nothing stands after the slash. So it says: delete all in this bucket."],
    {2: 0.5, 3: 0.6, 5: 0.8})

step("Two faults, not one",
    "Two cards side by side. Left: “1  a wrong letter”, with the word LIST. Right: “2  all rights”, with a large open gate. At “emails” above them, small: twelve letters go to an office, “two weeks of work”. At “one minute” the left card gets the small words “1 minute”. At “next month” a new wrong letter comes on the left card, then one more. At “asked” a request goes from the script to the gate: “may I delete the invoices?”; at “yes” the answer comes back, red: “yes”. At “never needs” the word yes gets a cross. At the last sentence the right card gets a blue frame and grows, and the left one waits, small, at the side.",
    ["The customers got their invoices by email. So the office can collect them again, in two weeks.",
     "Victor asks a different question. Why was this possible at all?",
     "The first fault is the letter. He can repair it in one minute.",
     "But next month he writes a new line, and each person writes a wrong letter at some time.",
     "The second fault is larger. The script asked to delete the invoices, and the cloud said yes.",
     "A script that only counts never needs this yes.",
     "So he begins with the rights. Then the next wrong letter can break only a little."],
    {4: 0.8, 6: 0.5})

step("A paper from the doctor",
    "Soft 3D: a pharmacy, open at the front, with a shelf of medicine, a counter and a pharmacist with the label “pharmacist”. At the left a doctor with the label “doctor” writes a paper; at “prescription” its name comes over it. At “who” the paper gets its parts, one after the other, as four short lines: “who: the patient”, “medicine: cough syrup”, “how much: one pack”, “until: Friday”. The patient, label “patient”, goes to the counter with the paper and gets one pack. At “second medicine” the patient points at another pack on the shelf; at “no” the pharmacist holds up one hand, and the pack stays there. At the last sentence the paper stands large, with an empty place under its four lines.",
    ["Who decides what a person may take? Think of a doctor and a pharmacy.",
     "The doctor writes a paper for a patient: a prescription.",
     "It says who gets it, which medicine, how much, and until when.",
     "In the pharmacy, the patient shows the paper, and gets exactly this one pack.",
     "Then the patient asks for a second medicine. It is not on the paper, so the answer is no.",
     "Nobody wrote this no. The paper has no yes for it, and that is enough."],
    {2: 0.6, 5: 0.8})

step("A paper with everything on it",
    "The same pharmacy. The doctor writes a second paper in a hurry; at “everything” it stands large: “who: the patient”, “medicine: everything”, “how much: everything”, “until: no end”. At “stops” the pharmacist holds the paper and lifts a telephone. At “asks nobody” the pharmacy turns into a quiet hall with one gate and no person, and the same paper goes in: the gate opens fully. At the last sentence the paper has the words “the counting script: everything”, with a red mark.",
    ["Now the doctor is in a hurry, and writes: this patient, everything, with no end.",
     "The pharmacist stops, and calls the doctor. Is this really what you want?",
     "The cloud checks each paper too. But at one point, this picture ends.",
     "The cloud asks nobody. It obeys each line, also a line that gives everything.",
     "And the paper of Victor’s script had such a line from its first day."],
    {3: 0.8})

step("A right is one sentence",
    "Flat. In the middle one sentence on four cards in a row, each card at its word: “The cleaner” | “may” | “open” | “the door of the archive”. At “four parts” small names come below the cards: who | may, or may not | do what | with which thing. At “close” the third card changes to “close”, blue, and at “safe” the fourth card changes to “the safe”, blue; then both change back. At “leave one part out” the fourth card goes out, and a question mark stands in its place. At the last sentence all four cards are there, with one frame around them.",
    ["What must stand on such a paper? Start with one door, and one sentence.",
     "The cleaner may open the door of the archive.",
     "This sentence has four parts: who, may or may not, do what, and with which thing.",
     "Change one part, and you have a different right. The cleaner may open the safe.",
     "Leave one part out: the cleaner may open. Open what? Now nobody can check it.",
     "So a right needs all four parts. This is true for a door, and also for the cloud."],
    {1: 0.6, 2: 0.8, 4: 0.4})

step("The same sentence for the script",
    "The four cards of the step before, with their small names below. Card for card, the text changes: at “counter” the first card says “The role counter”, with the sign of a role (a badge) over it, and the script card behind it; “may”; at “delete” the third says “delete”; at “each file” the fourth says “each file in the folder lists”. At “full sentence” one frame closes around the four cards. Below, the bucket with its two folders: at “no word about invoices” the folder lists has an open door, green, and the folder invoices has a closed one. At the last sentence the sentence stands at the left of a gate with a question mark.",
    ["Now the same for the script. Who? In the cloud, the script takes a role.",
     "A role is a name with rights, and with no password. This one has the name counter.",
     "Do what? Delete. With which thing? With each file in the folder lists.",
     "So the full sentence is: the role counter may delete each file in the folder lists.",
     "It has no word about invoices. So with this sentence, the script can delete no invoice.",
     "This is the sentence that Victor wants. But the cloud does not read English."],
    {3: 0.8, 4: 0.5})

step("What is a statement?",
    "The four cards at the top, small, in one row. Below them, large, three lines of code (lines 5 to 7 of one-sentence.json): \"Effect\": \"Allow\", / \"Action\": \"s3:DeleteObject\", / \"Resource\": \"arn:aws:s3:::bookshop-invoices/lists/*\". Each line comes at its word, and a thin line joins it with its card: Effect with “may”, Action with “delete”, Resource with “each file in the folder lists”. At “object” a small file gets the name “object”. At “statement” one frame closes around the three lines, with the name in blue. At “Where is the who” the first card has no line; at “gives this text” the text goes onto the badge of the role counter.",
    ["The cloud reads JSON: a form of text in which each value has a name.",
     "Effect: Allow. This is the word may.",
     "Action: S3, delete object. This is the do what. An object is a file in a bucket.",
     "Resource: a long name, and its end is lists/*. This is the thing.",
     "These lines together are one statement. A statement is one sentence about a right.",
     "Where is the who? It does not stand in this text.",
     "Victor gives the text to the role counter. So the role is the who."],
    {1: 0.5, 2: 0.6, 3: 0.6, 4: 0.8, 6: 0.4})

step("What is a policy?",
    "The editor with one-sentence.json, complete, ten lines (see the notes). At “list” the two square brackets get a blue mark, and the statement lies between them. At “policy” the name comes over the file. At “date” line 2, \"Version\": \"2012-10-17\", gets a mark, with the words “version of the language”. At “keep it” a small lock stands beside the date. At “each request” three requests of the badge counter come to a gate, one after the other, and each time the gate looks into the file.",
    ["A program often needs more than one sentence. So the statements stand in a list.",
     "The file with this list is a policy.",
     "At the top stands a version with an old date. It is not the date of your file.",
     "It is the version of the policy language. Keep it, because AWS knows only its own dates.",
     "When the role has this policy, AWS looks into it at each request.",
     "And one request is one question: may this role do this, with this thing?"],
    {1: 0.8, 4: 0.5})

step("What is an action?",
    "The word s3:DeleteObject, large. At “two parts” it falls apart at its colon: “s3” with the name “service” and “DeleteObject” with the name “what to do”. Then four cards in two rows, each at its word, with a small picture of a bucket: “s3:ListBucket” a paper with names; “s3:GetObject” a file that opens; “s3:PutObject” a file that goes in; “s3:DeleteObject” a file that goes out. At “right of its own” each card gets its own small switch. At “see the names” only the first switch is on: the names are there, and the files are closed. At the last sentence a fifth card, of a different colour: “ec2:TerminateInstances”, with a server that goes out.",
    ["What can stand at Action? Only a word from a fixed list, because AWS must know what it means.",
     "Each word has two parts with a colon between them: the service, and what to do there.",
     "S3 is the service for files. List bucket gives you the names of the files.",
     "Get object reads one file. Put object writes one. Delete object deletes one.",
     "Each one is a right of its own. With list bucket, you see the names, but you open no file.",
     "Other services have other words. In the service for servers, one action deletes a server."],
    {1: 0.5, 3: 0.6, 4: 0.6})

step("What is a resource?",
    "The long name arn:aws:s3:::bookshop-invoices/lists/*, large, in parts. At “from the left” the parts light up one after the other: arn | aws | s3 | (two empty places between the three colons, with pale frames “region” and “account”) | bookshop-invoices | /lists/*. Then two rows. Upper row: arn:aws:s3:::bookshop-invoices with the bucket from outside, name “the bucket”. Lower row: arn:aws:s3:::bookshop-invoices/lists/* with files inside the folder lists, name “the files”. At “list bucket” the card s3:ListBucket goes to the upper row, at “delete object” the card s3:DeleteObject goes to the lower row. At the last sentence the two cards change places for a moment, and both get a red cross.",
    ["At Resource stands an ARN, the full name of one thing in the cloud.",
     "Read it from the left: ARN, AWS, S3. Then come two empty places, for region and account.",
     "A bucket does not need them, because its name is enough to find it.",
     "Up to the name bookshop invoices, it means the bucket itself.",
     "With /lists/*, it means the files in the folder lists.",
     "To show the names is a question to the bucket. To delete is an order for one file.",
     "So list bucket needs the first form, and delete object needs the second one."],
    {1: 0.5, 4: 0.6, 6: 0.8})

step("How large is a star?",
    "Three rings, one in the other, and beside them the end of the name. At “lists, slash, star” the small ring holds the files of the folder lists: “.../lists/*”. At “shorter” the middle ring holds the full bucket with the twelve invoices: “arn:aws:s3:::bookshop-invoices/*”. At “alone” the outer ring holds the full account: buckets, servers, users: “*”. At “Action” three short lines beside each other: s3:DeleteObject, s3:*, *. Then the rings go, and the editor shows all.json with \"Action\": \"*\" and \"Resource\": \"*\", red. At the last sentence the four cards of step 8 come back: “The role counter” | “may” | “do everything” | “with everything”.",
    ["The star means: any text fits here. After lists/, it takes each file in this folder.",
     "Make the name shorter: bookshop-invoices/*. Now each invoice fits too.",
     "And a star alone fits each thing in the account: all buckets, all servers, all users.",
     "The same at Action: S3, colon, star is each action for files. A star alone is all.",
     "Now Victor opens the policy of his script. Action: star. Resource: star.",
     "In English: the role counter may do everything, with everything."],
    {1: 0.6, 2: 0.6, 4: 0.8, 5: 0.6})

step("An AWS on the laptop",
    "The laptop of Victor, large, with a closed line around it. In it a small cloud with the name “moto” and the words “stand-in for AWS”. Outside, far at the right, the real AWS, pale, with no line to it. At “says yes” the small gate in the laptop stands open; at “switches on” it closes and gets a small paper to read. Then the terminal, title “practice (moto)”: ./practice.sh with its two lines, and source practice/env, which prints nothing. At “twelve” twelve small files go into a bucket beside the terminal, and at “all rights” the badge counter gets the paper with the two stars.",
    ["Victor wants to see this night again, but never again with real invoices.",
     "So he uses moto, a free program that gives the answers of AWS on his own laptop.",
     "It is a stand-in. No request goes to the real AWS, so no real thing can break.",
     "Normally, moto says yes to each request. Victor switches on its check, and then it reads policies.",
     "A small script starts it, and makes the role with all rights and a bucket with twelve files.",
     "The second command connects this terminal to moto, and to nothing else."],
    {2: 0.5, 4: 0.6})

step("The night again",
    "The terminal, title “practice (moto)”, empty. typed: ./count-invoices.sh. Output: “invoices: 12”. Then echo $? with 0. Then aws s3 ls s3://bookshop-invoices --recursive, and below it nothing: the next prompt comes at once. At the right the bucket with its two folders: at “no line comes back” both folders are empty, red. At “counted first” a small line of time: “list”, “count: 12”, “delete everything”. At the last sentence ./fill.sh with “invoices in the bucket: 12”, and the twelve files stand in the bucket again.",
    ["Now he starts the script with the missing letter.",
     "It says: invoices, twelve. No error comes, and the exit code is zero.",
     "Then he asks for the files in the bucket. No line comes back. The bucket is empty.",
     "The script counted first, and deleted after that. So the number twelve was true, for one second.",
     "Nobody looks at a script that says twelve, and zero errors.",
     "A second script puts twelve new files into the bucket. Victor needs them for the next tests."],
    {2: 0.8, 3: 0.4})

step("No sentence means no",
    "At the left the badge counter with its paper. At “takes the policy away” the paper goes, and the badge has an empty place. The terminal at the right, title “practice (moto)”: aws iam delete-role-policy ... prints nothing; then aws s3 ls s3://bookshop-invoices/invoices/ --profile counter with the answer “An error occurred (AccessDenied) ... Access Denied”. At “the yes is not there” the paper of the pharmacy with its empty place, small and flat, for one moment. At “one sentence” a paper with one line goes to the badge: “may list this bucket”; the terminal: aws iam put-role-policy ... file://list-only.json, and the same question again with | wc -l and 12. The answer gets green.",
    ["How does the cloud decide? Victor tests it with the smallest paper: an empty one.",
     "He takes the policy away from the role. Now the role has a name, and not one sentence.",
     "He asks for the names of the invoices. The option profile counter says: ask as this role.",
     "The answer is: access denied. Nobody wrote a no. Only the yes is not there.",
     "Then he gives the role one sentence: it may list this bucket.",
     "He asks the same question again. This time, twelve names come back."],
    {1: 0.4, 3: 0.8, 5: 0.6})

step("How do you read AccessDenied?",
    "The terminal, title “practice (moto)”, empty. typed: aws s3 rm s3://bookshop-invoices/invoices/2025-01.txt --profile counter. The answer: “delete failed: s3://bookshop-invoices/invoices/2025-01.txt An error occurred (AccessDenied) when calling the DeleteObject operation: Access Denied”. Below it three cards, each at its question, with a line to its place in the answer: “do what?  DeleteObject”, “with which thing?  invoices/2025-01.txt”, “who?  counter”. At “real AWS” a second box, title “real AWS (from its documentation)”: “User: arn:aws:sts::123456789012:assumed-role/counter/... is not authorized to perform: s3:DeleteObject on resource: \"arn:aws:s3:::bookshop-invoices/invoices/2025-01.txt\" because no identity-based policy allows the s3:DeleteObject action”. At “reason” its last part, from “because”, gets a blue mark. At “list objects” this box goes, and two cards come: “the answer says  ListObjectsV2”, “the policy says  s3:ListBucket”.",
    ["The role can list now, and nothing more. Victor tries to delete the invoice of January.",
     "Delete failed. Access denied, when calling the delete object operation.",
     "Look for the parts of the sentence in it. Do what? Delete object.",
     "With which thing? The file of January. And who? The role counter, because he asked with it.",
     "The real AWS says more than moto. It writes the who too, and the reason.",
     "The reason is: no policy of this role allows this action.",
     "Most names are the same in a policy. But for list objects, you write list bucket.",
     "So the answer names the missing sentence. Before you add it, ask if the job needs it."],
    {1: 0.6, 3: 0.4, 5: 0.6})

step("A no wins against a yes",
    "At the left the badge counter with two papers. The first one: “may do everything with everything” (Allow, *, *). At “guard” the second one comes: “may not delete each file in the folder invoices”, with its three code lines: \"Effect\": \"Deny\", \"Action\": \"s3:DeleteObject\", \"Resource\": \"arn:aws:s3:::bookshop-invoices/invoices/*\". At “both fit” one request, “delete invoices/2025-01.txt”, touches the two papers: a grey yes at the first, a green no at the second, because this no protects. The terminal, title “practice (moto)”: aws s3 rm ... 2025-01.txt --profile counter, with “delete failed: ... (AccessDenied) ...”. At “no wins” the no covers the yes. At “explicit deny” the name comes in blue. At the last sentence the two papers change places, and the answer stays no.",
    ["Effect has a second word: Deny. It means: may not.",
     "For a test, Victor gives the role all rights again, the two stars.",
     "And he adds a second policy, guard. It says: may not delete a file in the folder invoices.",
     "Now he tries to delete the invoice of January. Both sentences fit this request.",
     "One says yes, and one says no. The answer is: access denied. The no wins.",
     "Such a no is an explicit deny. Explicit means that somebody wrote it down.",
     "The order does not matter. A written no always wins, so a new yes cannot open it again."],
    {0: 0.4, 4: 0.8, 5: 0.6})

step("Two questions for each request",
    "One big picture: a request card at the left and a way with two gates. First gate: “Does a sentence say no?”; its way “yes” goes down to a red end, “no”. Second gate: “Does a sentence say yes?”; its way “yes” goes to a green end, “yes”, and its way “no” goes down to a red end, “no”. Then three requests go through it, each at its word: “delete invoices/2025-01.txt, with guard” stops at the first gate; “list the bucket, with one sentence” goes to the green end; “list the bucket, with no sentence” goes to the last red end. At the last sentence the two red ends light up, then the green one. At “forgotten” two cards take the place of the three requests: “a forgotten yes: an error, and you see it” (green), “a forgotten no: silent, nobody sees it” (red).",
    ["So for each request, AWS asks two questions, always in this order.",
     "First: does a sentence say no to it? Then the answer is no, and the check is over.",
     "Second: does a sentence say yes to it? Then the answer is yes.",
     "And if no sentence fits, the answer is no.",
     "The tests of Victor went these three ways: the guard, the one sentence, and the empty paper.",
     "Two ways end with no, and only one ends with yes. So a right that you forget is never open.",
     "Why? A forgotten yes gives an error, and you see it. But a forgotten no is silent."],
    {1: 0.5, 3: 0.6, 5: 0.6})

step("Is one no enough?",
    "The remote control of the opening, large, with its hundred buttons. The button “delete invoices” has a cover, green. All other buttons are still open, some with their names: users, servers, buckets, bills. The terminal, title “practice (moto)”: aws iam list-users --profile counter --query 'Users[].UserName' --output text with the answer “victor”; at “victor” the button users lights up, red. At “thousands” more buttons come at the edge of the remote control. At “short list” all buttons go pale, and three stay. At the last sentence the paper guard leaves the badge.",
    ["With the guard, the missing letter deletes no invoice. Is the work done?",
     "No. The two stars still give the role all other rights. Victor asks for the list of users.",
     "The answer is his own name. Why can a script that counts invoices see the users?",
     "He cannot write a no for each danger. AWS has thousands of actions, and new ones come.",
     "A list of all that is wrong is never complete. A list of what the job needs is short.",
     "So he takes the guard away for now, and looks for the short list."],
    {2: 0.5, 4: 0.8})

step("What did the script really use?",
    "The terminal, title “practice (moto)”: ./requests.sh new with “the log is empty now”, then ./count-last-week.sh with “invoices: 12”, then ./requests.sh with its four lines (notes). Beside the four lines, one card comes for each line at its word: “GET ?prefix=invoices/” = s3:ListBucket; “PUT /lists/names.txt” = s3:PutObject; “GET ?prefix=lists/” = s3:ListBucket; “DELETE /lists/names.txt” = s3:DeleteObject. At the last sentence the two equal cards lie on each other: three cards stay, and small beside them the star of all rights.",
    ["Which rights does the job need? Victor does not guess. He looks at one normal night.",
     "He takes the script of last week, with the right letter, and starts with an empty request log.",
     "This log gets one line for each request to the cloud. The script runs, and four lines are there.",
     "Get: the names of the invoices. This is list bucket.",
     "Put: the script writes its list. This is put object.",
     "Get again: a delete first asks for the names. Then the list goes. This is delete object.",
     "The role had all actions of AWS. The script used three."],
    {2: 0.5, 5: 0.5, 6: 0.8})

step("The log of a real account",
    "Flat. At the left a real account as a large pale frame with the name “AWS account”. In it a long paper that grows, with the name “CloudTrail”; its lines have three parts: when | who | what. At “from the start” the first group of lines: “a bucket is made”, “a policy changes”, green tick. At “single files” a second group: “a file is written”, “a file is deleted”, pale, with a switch that is off; its name comes at “data events”. At “switch them on” the switch goes on, and a small coin stands beside it. At “millions” the paper gets very long. At the last sentence one bucket gets a frame, with “some weeks”.",
    ["This was the practice. In a real account, a service with the name CloudTrail writes such a log.",
     "Each line says when, who, and what.",
     "It writes from the start when somebody makes a bucket, or changes a policy.",
     "But it does not write what happens to single files. These lines have the name data events.",
     "You must switch them on, and they cost money. A busy bucket can get millions of requests in a day.",
     "So switch them on for the one bucket that you want to check, before you look at the role."],
    {1: 0.4, 3: 0.6})

step("When was it used last?",
    "Flat, no copy of a page of AWS; a small line says “example, from the documentation”. A table “role counter: last accessed” with two columns, service and last use: “S3 | today”, “IAM (users) | not accessed”, “EC2 (servers) | not accessed”. The rows come one after the other. At “first cut” the two rows with no use get a dashed line and go pale. At “single files” the row S3 opens: “which file action?” with a question mark. At “data events” the paper of the step before comes to the question mark, small, and the question mark gets a tick.",
    ["AWS has a second place to look: the page of the role, in the part last accessed.",
     "It has a line for each service that the policy allows, and the day of the last use.",
     "This is last accessed information. For our role, only the service for files has a day.",
     "So the first cut is easy: all services with no day can go.",
     "But for single files, this page does not know if the script reads, writes or deletes.",
     "For that, you need the data events. The page shows the service, and the log shows the action."],
    {2: 0.6, 4: 0.5})

step("The short policy",
    "The three cards of step 21 at the left, the editor with counter.json at the right, empty at first. At “list bucket” the first statement comes (lines 4 to 8), with the bucket from outside beside it. At “put object and delete object” the second one comes (lines 9 to 13), with the folder lists beside it. At “two actions” the list [\"s3:PutObject\", \"s3:DeleteObject\"] gets a blue mark. At “not one line” the folder invoices stands closed. Then the terminal below: typed: aws iam put-role-policy --role-name counter --policy-name counter --policy-document file://counter.json (prints nothing). At “old one” the paper with the two stars leaves the badge, and the new one takes its place. At “least privilege” the name comes in blue.",
    ["Now Victor writes the new policy from the log. Three actions, and for each one: with which thing?",
     "List bucket is a question to the bucket. So the bucket stands in the first statement.",
     "Put object and delete object touch only files in the folder lists.",
     "So they share the second statement: two actions, and one resource.",
     "Not one line gives a right to write, read or delete an invoice.",
     "The command put role policy gives it to the role. With the same name, it replaces the old one.",
     "This is least privilege: a program gets the rights that its job needs, and no others."],
    {1: 0.4, 3: 0.4, 6: 0.8})

step("The same letter again",
    "The terminal, title “practice (moto)”, empty: ./count-last-week.sh with “invoices: 12”. Cleared. typed: ./count-invoices.sh, with “invoices: 12”, then two lines “delete failed: s3://bookshop-invoices/invoices/2025-01.txt ... (AccessDenied) ...”, “... 2025-02.txt ...” and “... and 10 more”. Then echo $? with 1. At the right the bucket: at “tries” twelve requests go to the twelve files, and each one stops at the closed folder; the paper in lists goes out. At “still there” a counter: “12 invoices”, green. At “exit code” the number 1 gets large and goes to a line “count-invoices, 02:00: failed” in a list of jobs. At the last sentence two rows: “first night: silent, 12 lost” and “now: loud, 0 lost”.",
    ["A short policy can be too short. So first the good script: twelve invoices, and no error.",
     "And now the script with the missing letter. It counts twelve, as before.",
     "Then it tries to delete everything. Twelve times, the answer is: access denied.",
     "Only the list goes. Each of the twelve invoices is still there.",
     "And the exit code is one, not zero. So the job is red in the morning, and somebody looks.",
     "It is the same wrong letter. The first time, it was silent and took a year.",
     "This time it makes a loud error, and no invoice is lost."],
    {2: 0.6, 3: 0.8, 4: 0.5})

step("Now the letter",
    "The terminal, title “practice (moto)”: bash -u count-invoices.sh with “invoices: 12” and “count-invoices.sh: line 9: LIST: unbound variable”. At “unbound” the word LIST with an empty frame beside it. Then aws s3 ls s3://bookshop-invoices/lists/ with the line “... 624 names.txt”: at “still there” the paper lies in the folder lists, blue. Then the editor: line 2, set -euo pipefail, and the last line with $LISTS, the S green. At the last sentence two walls side by side: “set -u: a name with no value” and “the policy: each wrong order”.",
    ["Now Victor repairs the letter too. First he asks: can bash find it for him?",
     "He starts the script with -u. Then bash stops at a name that has no value.",
     "Line nine: LIST, unbound variable. The script stops before it deletes.",
     "The list is still there. It shows him that the script did not come to its end.",
     "So he writes the letter, and adds strict mode: the script now stops at an error.",
     "Does he still need the short policy? Yes. The option -u finds only a name with no value.",
     "A wrong name that has a value goes through. The policy stops this one too."],
    {2: 0.6, 5: 0.4, 6: 0.5})

step("What is a condition?",
    "The paper of the doctor, small and flat, with its last line “until: Friday” in blue. Then the statement with s3:PutObject and s3:DeleteObject, large, and below Resource a new block, each line at its word: \"Condition\": { \"IpAddress\": { \"aws:SourceIp\": \"203.0.113.7/32\" } }. A small line: “from the documentation; moto does not check it”. Two requests with the same badge counter: from the computer 203.0.113.7, which goes through (green), and from another place, 198.51.100.20, with a stranger who holds the short keys: the statement goes pale, and the request ends at “no sentence, so no”.",
    ["The paper of the doctor had one more part: until when. A statement can have such a part too.",
     "A condition is one more test. The statement counts only when the test is true.",
     "For example: the request must come from this one address, the computer that runs the script.",
     "Now a stranger steals the temporary keys of the role, and asks from a different place.",
     "The test is false, so the statement does not count. No sentence fits, and the answer is no.",
     "This part comes from the documentation of AWS. Moto does not test a condition for files."],
    {1: 0.6, 4: 0.6})

step("A second wall for the invoices",
    "The folder invoices with twelve files, and two walls that come in front of it. At “guard” the first one: the paper guard, “may not delete”. At “versions” the second one: a stack behind each file. Then the test, title “practice (moto)”: the badge has the paper with the two stars and no guard. ./count-invoices.sh with “invoices: 12”; aws s3 ls s3://bookshop-invoices --recursive with no line. At “mark” each file has a grey cover with “deleted”, and the file lies below it. ./bring-back.sh with “invoices in the bucket: 12”: the covers go. At the last sentence the short policy and the guard stand on the badge again.",
    ["Next year, a colleague in a hurry can give this role the two stars again. What then?",
     "First, the guard comes back. Its no is stronger, also against two stars.",
     "Second, Victor switches on versions for the bucket. Then a delete destroys nothing.",
     "It only puts a mark on the file: deleted. The file stays below this mark.",
     "He tests it with all rights, no guard, and the missing letter. The list of files is empty.",
     "Then he removes the marks, and the twelve invoices are back.",
     "Each old version costs money. After the test, the short policy and the guard come back."],
    {1: 0.4, 3: 0.6, 5: 0.6})

step("Cut a role that many jobs use",
    "A line of time of ninety days with small dots: one dot each night, a larger one at each end of a month (“report”), one at the end of the quarter (“tax”). At “one night” a small window covers only one dot; at “ninety days” it covers the full line. Then a badge with five papers: files, mail, servers, users, bills. At “one service” one paper goes out, and a clock turns; then the next one. At “Git” the old paper lies in a drawer with the name of Git. At “refused” one red line comes back from a job “tax report”, and its small sentence goes onto the paper, green.",
    ["This role was easy: one script, and one kind of night. An old role often has many jobs.",
     "One night is not enough there. A report runs one time in a month, and a tax job each quarter.",
     "So look at ninety days, also at the end of a quarter.",
     "Then take away one service, and wait a few days before the next one.",
     "Keep the old policy in Git. If something important stops, one command brings it back.",
     "A refused request is not bad here. It shows you a job that nobody knew.",
     "Give this job its one sentence, and not the star."],
    {2: 0.5, 5: 0.6})

step("When is a wide role right?",
    "Two fields. Left: “a wide role is fine”, with a test account: an empty bucket, a laptop, a calendar with one day. Right: “cut it”, with three rows that come at their words: “real data”, “a program that runs alone”, “a right to delete”, each with its small picture (invoices, a clock at 02:00, a file that goes out). At “still learn” a small paper with some words and a question mark in the left field. At the last sentence the script of Victor goes to the right field and gets three ticks.",
    ["Do you always need this work? No.",
     "In a test account with nothing real in it, the two stars are fine for one day.",
     "You still learn there which actions you need. After that, read the log and cut.",
     "Cut a role when it can reach real data.",
     "Cut it when a program uses it alone in the night, and no person looks.",
     "And cut it when it can delete.",
     "The script of Victor had all three."],
    {1: 0.4, 6: 0.5})

step("Dos and don’ts",
    "Two columns, dos in green and don’ts in red, one line at each sentence, short: “one role for each job”, “the exact name of the thing”, “test what it may not do”, “look each quarter”; “no star beside a delete”, “no star as the answer to AccessDenied”.",
    ["Some rules keep the rights short.",
     "Give each job its own role, because a shared role has the rights of all its jobs.",
     "Write the exact name of the thing, because then a wrong word cannot reach the others.",
     "Test what a role may not do, because too many rights never show an error.",
     "Look at each role one time in a quarter, because jobs go away, and their rights stay.",
     "Do not put a star beside an action that deletes, because nobody can say how much it takes.",
     "Do not answer access denied with a star, because one sentence is missing, and not all of them."],
    {})

step("Three buttons, and your turn",
    "The opening again: Victor at his desk, and the page “Invoices 2025” with twelve rows: “12 files”. The remote control with its cover and three free buttons, green: “list”, “write a list”, “delete a list”. At “delete everything” the order comes and stops at the cover; one list goes. At “Your turn” the terminal or the editor with a policy, large: \"Action\": \"*\" and \"Resource\": \"*\" with a mark on each star, and beside it a paper “which program uses it?” with an empty line.",
    ["Look at that night one last time. One letter is missing, and the script says: delete everything.",
     "But the role has three rights: list the names, write a list, delete a list.",
     "So one list is gone, and the invoices of a year are still there.",
     "No person can write without faults. But the rights decide how large a fault can get.",
     "Now it is your turn. Open one policy of your project today.",
     "Look for a star at Action and a star at Resource. Write down which program uses it.",
     "This is the first role that you cut."],
    {2: 0.6, 3: 0.6})

STORY = {
    "slug": "d81-concept", "lesson": "d81", "title": "Rights in the cloud",
    "claim": "Give a program only the rights that it used, so that a typing error can break only a little.",
    "idea": "A small script of Victor counts the invoices of Bookshop each night. One letter is missing in the name of a folder, and its role may do everything, so the invoices of a year are gone. A prescription from a doctor shows the idea one time, in steps 5 and 6: what stands on the paper you get, and nothing else. After that, the story is only the work of Victor: one sentence about a door becomes one sentence about the script, and then three lines of JSON. He tests on a stand-in for AWS how the cloud says yes and no, reads in the log which three rights the script used, and runs the same wrong letter again: the list goes, and each invoice stays.",
    "map": [["The role", "The name of the patient"],
            ["The action in a policy", "The medicine"],
            ["The resource", "The amount: this pack and no other"],
            ["The condition", "Until when"],
            ["No sentence for it means no", "Not on the paper, so no medicine"]],
    "limits": [
        "A pharmacist asks the doctor about a strange line. The cloud asks nobody: it obeys each line, also a line with all rights. Step 6 says this.",
        "Bookshop, its script and the lost invoices are invented. The two weeks to collect the invoices again are an example. The twelve files of the practice stand for the invoices of a year.",
        "Each terminal shows moto 5.2.7, a stand-in for AWS on the laptop, with its check of rights switched on, and the AWS command line 2.39.6 (redo/brief/runs/d81). There is no real account. The title of each terminal says so.",
        "The long text of the real refusal in step 17, CloudTrail (step 22), last accessed information (step 23) and the condition (step 27) come from the documentation of AWS. Moto has only a short text for a refused file, and it does not test a condition for S3.",
        "Steps 16 to 19 show the decision for one role in one account. AWS has more kinds of policies, for example on the bucket itself or for all accounts of a company. A written no wins in all of them. The page says this.",
        "The three rights cover this script. A large file, a different storage class or an encrypted bucket can need more actions. The page says how to find them."],
    "poster": "1.96", "fine": ["morning", "nothing", "missing", "during", "counting", "calling", "wrong"],
    "say": {"LISTS": "lists", "LIST": "list", "/lists/*": "slash, lists, slash, star", "bookshop-invoices/*": "bookshop invoices, slash, star", "lists/": "lists, slash", "lists/*": "lists, slash, star"},
    "view": {"open": [1], "analogy": [5, 6], "back": [16, 27], "job": [14, 15, 21, 24, 25], "where": [2, 4, 14, 22, 23, 30], "when": [30], "dos": [31],
             "hard": {"an empty name deletes everything": [3], "a right as one sentence, and then as JSON": [7, 8, 9], "the bucket itself or the files in it": [12], "how much a star takes": [13],
                      "no sentence means no, and a no wins": [16, 18, 19], "which rights a program really used": [21, 22, 23], "from the log to a short policy": [24, 25]}},
    "steps": S}
CMDS = ["./practice.sh", "source practice/env", "./count-invoices.sh", "echo $?", "aws s3 ls s3://bookshop-invoices \\\n    --recursive", "./fill.sh",
        "aws iam delete-role-policy \\\n    --role-name counter \\\n    --policy-name counter",
        "aws s3 ls \\\n    s3://bookshop-invoices/invoices/ \\\n    --profile counter",
        "aws iam put-role-policy \\\n    --role-name counter \\\n    --policy-name counter \\\n    --policy-document file://list-only.json",
        "aws s3 ls \\\n    s3://bookshop-invoices/invoices/ \\\n    --profile counter | wc -l",
        "aws s3 rm \\\n    s3://bookshop-invoices/invoices/2025-01.txt \\\n    --profile counter",
        "aws iam list-users --profile counter \\\n    --query 'Users[].UserName' --output text",
        "./requests.sh new", "./count-last-week.sh", "./requests.sh",
        "aws iam put-role-policy \\\n    --role-name counter \\\n    --policy-name counter \\\n    --policy-document file://counter.json",
        "bash -u count-invoices.sh", "aws s3 ls s3://bookshop-invoices/lists/", "./bring-back.sh"]
F.mkdir(parents=True, exist_ok=True)
(F / "story.json").write_text(json.dumps(STORY, indent=1, ensure_ascii=False) + "\n")
(F / "commands.txt").write_text("\n\n".join(CMDS) + "\n")
print(len(S), "steps", sum(len(l.split()) for s in S for l in s["lines"]), "words")
