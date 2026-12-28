# Rights in the cloud: storyboard

**Claim:** Give a program only the rights that it used, so that a typing error can break only a little.

**The idea:** A small script of Victor counts the invoices of Bookshop each night. One letter is missing in the name of a folder, and its role may do everything, so the invoices of a year are gone. A prescription from a doctor shows the idea one time, in steps 5 and 6: what stands on the paper you get, and nothing else. After that, the story is only the work of Victor: one sentence about a door becomes one sentence about the script, and then three lines of JSON. He tests on a stand-in for AWS how the cloud says yes and no, reads in the log which three rights the script used, and runs the same wrong letter again: the list goes, and each invoice stays.

| Real thing | In the story |
|---|---|
| The role | The name of the patient |
| The action in a policy | The medicine |
| The resource | The amount: this pack and no other |
| The condition | Until when |
| No sentence for it means no | Not on the paper, so no medicine |

## Where the comparison stops

1. A pharmacist asks the doctor about a strange line. The cloud asks nobody: it obeys each line, also a line with all rights. Step 6 says this.
2. Bookshop, its script and the lost invoices are invented. The two weeks to collect the invoices again are an example. The twelve files of the practice stand for the invoices of a year.
3. Each terminal shows moto 5.2.7, a stand-in for AWS on the laptop, with its check of rights switched on, and the AWS command line 2.39.6 (redo/brief/runs/d81). There is no real account. The title of each terminal says so.
4. The long text of the real refusal in step 17, CloudTrail (step 22), last accessed information (step 23) and the condition (step 27) come from the documentation of AWS. Moto has only a short text for a refused file, and it does not test a condition for S3.
5. Steps 16 to 19 show the decision for one role in one account. AWS has more kinds of policies, for example on the bucket itself or for all accounts of a company. A written no wins in all of them. The page says this.
6. The three rights cover this script. A large file, a different storage class or an encrypted bucket can need more actions. The page says how to find them.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One wrong letter, and a year is gone |  | 44 s |
| 2 | What the script does each night |  | 40 s |
| 3 | The letter that is missing |  | 35 s |
| 4 | Two faults, not one |  | 37 s |
| 5 | A paper from the doctor |  | 32 s |
| 6 | A paper with everything on it |  | 26 s |
| 7 | A right is one sentence |  | 32 s |
| 8 | The same sentence for the script |  | 34 s |
| 9 | What is a statement? |  | 35 s |
| 10 | What is a policy? |  | 32 s |
| 11 | What is an action? |  | 36 s |
| 12 | What is a resource? |  | 38 s |
| 13 | How large is a star? |  | 32 s |
| 14 | An AWS on the laptop |  | 35 s |
| 15 | The night again |  | 32 s |
| 16 | No sentence means no |  | 33 s |
| 17 | How do you read AccessDenied? |  | 42 s |
| 18 | A no wins against a yes |  | 38 s |
| 19 | Two questions for each request |  | 39 s |
| 20 | Is one no enough? |  | 35 s |
| 21 | What did the script really use? |  | 37 s |
| 22 | The log of a real account |  | 35 s |
| 23 | When was it used last? |  | 36 s |
| 24 | The short policy |  | 39 s |
| 25 | The same letter again |  | 38 s |
| 26 | Now the letter |  | 40 s |
| 27 | What is a condition? |  | 36 s |
| 28 | A second wall for the invoices |  | 38 s |
| 29 | Cut a role that many jobs use |  | 38 s |
| 30 | When is a wide role right? |  | 30 s |
| 31 | Dos and don’ts |  | 39 s |
| 32 | Three buttons, and your turn |  | 37 s |

Total: about 19:09.

### 1. One wrong letter, and a year is gone

**Picture:** Victor at his desk with a view of the harbour (victor-office), with his laptop. The large screen shows a page of Bookshop, “Invoices 2025”, with no row: “0 files”. At “each night” a small line above it: “count-invoices, 02:00, done”. At “one letter” the word LISTS stands large, and its last S falls out: LIST. Signs: Expected “One list deleted” (green), Wrong “A year deleted” (red). Behind the scene, at “told the cloud”: a remote control with one hundred buttons in exact rows, with small labels: count, read, delete, users, servers. Three buttons have a mark. At “delete everything” the button “delete all” is pressed: red. At the title (“The cure”) the same remote control has a cover. Only three buttons are free, in green: “list”, “write a list”, “delete a list”.

1. This morning, the folder with your invoices is empty. The invoices of a full year are gone.
2. Each night, a small script counts them. At the end, it deletes its own list, and only this list.
3. But yesterday, you changed one line, and one letter in the name of a folder is missing.
4. So in the night, the script told the cloud: delete everything here. And the cloud did it.
5. The script had all rights from its first day. It always worked, so nobody looked at them.
6. The cure is a short policy: a text that gives a program only the rights that it needs.
7. In this video, you read a policy, see what a script really used, and cut its rights to that.

### 2. What the script does each night

**Picture:** Victor at the left. In the middle a bucket, large, with the name “bookshop-invoices”, open at the front, with two folders: “invoices” with twelve small files (2025-01 to 2025-12), and “lists”, empty. At the right the script as a card. At “names” twelve short names go from the folder invoices onto a paper “names.txt”. At “puts this list” the paper goes into the folder lists. At “counts” the number 12 comes on the card. At “deletes” the paper goes out of the folder lists; the twelve files stay. At the last sentence, for a moment, the card stops with a grey mark and the paper still lies in lists; the small words “what if it stops here?”.

1. This is the story of Victor, an engineer at Bookshop. His script has a small job.
2. The invoices lie in a bucket: a store with a name in S three, the service of AWS for files.
3. First, the script asks for the names of all invoices, and writes them into a list.
4. It puts this list into the same bucket, into a folder of its own: lists.
5. Then it counts the lines of the list, and shows the number.
6. At the end, it deletes the list, because the work is done.
7. Why a list at all? If the script stops too early, the list is still there, and Victor sees it.

### 3. The letter that is missing

**Picture:** The editor with count-invoices.sh (nine lines, see the notes). At “line four” LISTS=lists gets a blue mark. At “line nine” the last line gets it. At “LIST” the end of the name in line nine, $LIST, gets a red mark, with the place of the missing S. Then the editor goes up and gets small, and two lines come large, one below the other: with $LISTS “delete  s3://bookshop-invoices/lists” with one small paper beside it, green; with $LIST “delete  s3://bookshop-invoices/” with an empty place after the slash and the full bucket beside it, red. At “puts nothing” the word $LIST changes into an empty frame.

1. Victor opens the script. Line four keeps the name of the folder in a variable, LISTS.
2. Line nine deletes. It takes the bucket, a slash, and then the value of this variable.
3. But since yesterday, line nine says LIST. The letter S at the end is missing.
4. Bash does not know a variable LIST. So it puts nothing in this place, and shows no error.
5. With the right name, the line says: delete the folder lists in this bucket.
6. With the wrong name, nothing stands after the slash. So it says: delete all in this bucket.

### 4. Two faults, not one

**Picture:** Two cards side by side. Left: “1  a wrong letter”, with the word LIST. Right: “2  all rights”, with a large open gate. At “emails” above them, small: twelve letters go to an office, “two weeks of work”. At “one minute” the left card gets the small words “1 minute”. At “next month” a new wrong letter comes on the left card, then one more. At “asked” a request goes from the script to the gate: “may I delete the invoices?”; at “yes” the answer comes back, red: “yes”. At “never needs” the word yes gets a cross. At the last sentence the right card gets a blue frame and grows, and the left one waits, small, at the side.

1. The customers got their invoices by email. So the office can collect them again, in two weeks.
2. Victor asks a different question. Why was this possible at all?
3. The first fault is the letter. He can repair it in one minute.
4. But next month he writes a new line, and each person writes a wrong letter at some time.
5. The second fault is larger. The script asked to delete the invoices, and the cloud said yes.
6. A script that only counts never needs this yes.
7. So he begins with the rights. Then the next wrong letter can break only a little.

### 5. A paper from the doctor

**Picture:** Soft 3D: a pharmacy, open at the front, with a shelf of medicine, a counter and a pharmacist with the label “pharmacist”. At the left a doctor with the label “doctor” writes a paper; at “prescription” its name comes over it. At “who” the paper gets its parts, one after the other, as four short lines: “who: the patient”, “medicine: cough syrup”, “how much: one pack”, “until: Friday”. The patient, label “patient”, goes to the counter with the paper and gets one pack. At “second medicine” the patient points at another pack on the shelf; at “no” the pharmacist holds up one hand, and the pack stays there. At the last sentence the paper stands large, with an empty place under its four lines.

1. Who decides what a person may take? Think of a doctor and a pharmacy.
2. The doctor writes a paper for a patient: a prescription.
3. It says who gets it, which medicine, how much, and until when.
4. In the pharmacy, the patient shows the paper, and gets exactly this one pack.
5. Then the patient asks for a second medicine. It is not on the paper, so the answer is no.
6. Nobody wrote this no. The paper has no yes for it, and that is enough.

### 6. A paper with everything on it

**Picture:** The same pharmacy. The doctor writes a second paper in a hurry; at “everything” it stands large: “who: the patient”, “medicine: everything”, “how much: everything”, “until: no end”. At “stops” the pharmacist holds the paper and lifts a telephone. At “asks nobody” the pharmacy turns into a quiet hall with one gate and no person, and the same paper goes in: the gate opens fully. At the last sentence the paper has the words “the counting script: everything”, with a red mark.

1. Now the doctor is in a hurry, and writes: this patient, everything, with no end.
2. The pharmacist stops, and calls the doctor. Is this really what you want?
3. The cloud checks each paper too. But at one point, this picture ends.
4. The cloud asks nobody. It obeys each line, also a line that gives everything.
5. And the paper of Victor’s script had such a line from its first day.

### 7. A right is one sentence

**Picture:** Flat. In the middle one sentence on four cards in a row, each card at its word: “The cleaner” | “may” | “open” | “the door of the archive”. At “four parts” small names come below the cards: who | may, or may not | do what | with which thing. At “close” the third card changes to “close”, blue, and at “safe” the fourth card changes to “the safe”, blue; then both change back. At “leave one part out” the fourth card goes out, and a question mark stands in its place. At the last sentence all four cards are there, with one frame around them.

1. What must stand on such a paper? Start with one door, and one sentence.
2. The cleaner may open the door of the archive.
3. This sentence has four parts: who, may or may not, do what, and with which thing.
4. Change one part, and you have a different right. The cleaner may open the safe.
5. Leave one part out: the cleaner may open. Open what? Now nobody can check it.
6. So a right needs all four parts. This is true for a door, and also for the cloud.

### 8. The same sentence for the script

**Picture:** The four cards of the step before, with their small names below. Card for card, the text changes: at “counter” the first card says “The role counter”, with the sign of a role (a badge) over it, and the script card behind it; “may”; at “delete” the third says “delete”; at “each file” the fourth says “each file in the folder lists”. At “full sentence” one frame closes around the four cards. Below, the bucket with its two folders: at “no word about invoices” the folder lists has an open door, green, and the folder invoices has a closed one. At the last sentence the sentence stands at the left of a gate with a question mark.

1. Now the same for the script. Who? In the cloud, the script takes a role.
2. A role is a name with rights, and with no password. This one has the name counter.
3. Do what? Delete. With which thing? With each file in the folder lists.
4. So the full sentence is: the role counter may delete each file in the folder lists.
5. It has no word about invoices. So with this sentence, the script can delete no invoice.
6. This is the sentence that Victor wants. But the cloud does not read English.

### 9. What is a statement?

**Picture:** The four cards at the top, small, in one row. Below them, large, three lines of code (lines 5 to 7 of one-sentence.json): "Effect": "Allow", / "Action": "s3:DeleteObject", / "Resource": "arn:aws:s3:::bookshop-invoices/lists/*". Each line comes at its word, and a thin line joins it with its card: Effect with “may”, Action with “delete”, Resource with “each file in the folder lists”. At “object” a small file gets the name “object”. At “statement” one frame closes around the three lines, with the name in blue. At “Where is the who” the first card has no line; at “gives this text” the text goes onto the badge of the role counter.

1. The cloud reads JSON: a form of text in which each value has a name.
2. Effect: Allow. This is the word may.
3. Action: S three, delete object. This is the do what. An object is a file in a bucket.
4. Resource: a long name, and its end is lists, slash, star. This is the thing.
5. These lines together are one statement. A statement is one sentence about a right.
6. Where is the who? It does not stand in this text.
7. Victor gives the text to the role counter. So the role is the who.

### 10. What is a policy?

**Picture:** The editor with one-sentence.json, complete, ten lines (see the notes). At “list” the two square brackets get a blue mark, and the statement lies between them. At “policy” the name comes over the file. At “date” line 2, "Version": "2012-10-17", gets a mark, with the words “version of the language”. At “keep it” a small lock stands beside the date. At “each request” three requests of the badge counter come to a gate, one after the other, and each time the gate looks into the file.

1. A program often needs more than one sentence. So the statements stand in a list.
2. The file with this list is a policy.
3. At the top stands a version with an old date. It is not the date of your file.
4. It is the version of the policy language. Keep it, because AWS knows only its own dates.
5. When the role has this policy, AWS looks into it at each request.
6. And one request is one question: may this role do this, with this thing?

### 11. What is an action?

**Picture:** The word s3:DeleteObject, large. At “two parts” it falls apart at its colon: “s3” with the name “service” and “DeleteObject” with the name “what to do”. Then four cards in two rows, each at its word, with a small picture of a bucket: “s3:ListBucket” a paper with names; “s3:GetObject” a file that opens; “s3:PutObject” a file that goes in; “s3:DeleteObject” a file that goes out. At “right of its own” each card gets its own small switch. At “see the names” only the first switch is on: the names are there, and the files are closed. At the last sentence a fifth card, of a different colour: “ec2:TerminateInstances”, with a server that goes out.

1. What can stand at Action? Only a word from a fixed list, because AWS must know what it means.
2. Each word has two parts with a colon between them: the service, and what to do there.
3. S three is the service for files. List bucket gives you the names of the files.
4. Get object reads one file. Put object writes one. Delete object deletes one.
5. Each one is a right of its own. With list bucket, you see the names, but you open no file.
6. Other services have other words. In the service for servers, one action deletes a server.

### 12. What is a resource?

**Picture:** The long name arn:aws:s3:::bookshop-invoices/lists/*, large, in parts. At “from the left” the parts light up one after the other: arn | aws | s3 | (two empty places between the three colons, with pale frames “region” and “account”) | bookshop-invoices | /lists/*. Then two rows. Upper row: arn:aws:s3:::bookshop-invoices with the bucket from outside, name “the bucket”. Lower row: arn:aws:s3:::bookshop-invoices/lists/* with files inside the folder lists, name “the files”. At “list bucket” the card s3:ListBucket goes to the upper row, at “delete object” the card s3:DeleteObject goes to the lower row. At the last sentence the two cards change places for a moment, and both get a red cross.

1. At Resource stands an ARN, the full name of one thing in the cloud.
2. Read it from the left: ARN, AWS, S three. Then come two empty places, for region and account.
3. A bucket does not need them, because its name is enough to find it.
4. Up to the name bookshop invoices, it means the bucket itself.
5. With slash, lists, slash, star, it means the files in the folder lists.
6. To show the names is a question to the bucket. To delete is an order for one file.
7. So list bucket needs the first form, and delete object needs the second one.

### 13. How large is a star?

**Picture:** Three rings, one in the other, and beside them the end of the name. At “lists, slash, star” the small ring holds the files of the folder lists: “.../lists/*”. At “shorter” the middle ring holds the full bucket with the twelve invoices: “arn:aws:s3:::bookshop-invoices/*”. At “alone” the outer ring holds the full account: buckets, servers, users: “*”. At “Action” three short lines beside each other: s3:DeleteObject, s3:*, *. Then the rings go, and the editor shows all.json with "Action": "*" and "Resource": "*", red. At the last sentence the four cards of step 8 come back: “The role counter” | “may” | “do everything” | “with everything”.

1. The star means: any text fits here. After lists, slash, it takes each file in this folder.
2. Make the name shorter: bookshop invoices, slash, star. Now each invoice fits too.
3. And a star alone fits each thing in the account: all buckets, all servers, all users.
4. The same at Action: S three, colon, star is each action for files. A star alone is all.
5. Now Victor opens the policy of his script. Action: star. Resource: star.
6. In English: the role counter may do everything, with everything.

### 14. An AWS on the laptop

**Picture:** The laptop of Victor, large, with a closed line around it. In it a small cloud with the name “moto” and the words “stand-in for AWS”. Outside, far at the right, the real AWS, pale, with no line to it. At “says yes” the small gate in the laptop stands open; at “switches on” it closes and gets a small paper to read. Then the terminal, title “practice (moto)”: ./practice.sh with its two lines, and source practice/env, which prints nothing. At “twelve” twelve small files go into a bucket beside the terminal, and at “all rights” the badge counter gets the paper with the two stars.

1. Victor wants to see this night again, but never again with real invoices.
2. So he uses moto, a free program that gives the answers of AWS on his own laptop.
3. It is a stand-in. No request goes to the real AWS, so no real thing can break.
4. Normally, moto says yes to each request. Victor switches on its check, and then it reads policies.
5. A small script starts it, and makes the role with all rights and a bucket with twelve files.
6. The second command connects this terminal to moto, and to nothing else.

### 15. The night again

**Picture:** The terminal, title “practice (moto)”, empty. typed: ./count-invoices.sh. Output: “invoices: 12”. Then echo $? with 0. Then aws s3 ls s3://bookshop-invoices --recursive, and below it nothing: the next prompt comes at once. At the right the bucket with its two folders: at “no line comes back” both folders are empty, red. At “counted first” a small line of time: “list”, “count: 12”, “delete everything”. At the last sentence ./fill.sh with “invoices in the bucket: 12”, and the twelve files stand in the bucket again.

1. Now he starts the script with the missing letter.
2. It says: invoices, twelve. No error comes, and the exit code is zero.
3. Then he asks for the files in the bucket. No line comes back. The bucket is empty.
4. The script counted first, and deleted after that. So the number twelve was true, for one second.
5. Nobody looks at a script that says twelve, and zero errors.
6. A second script puts twelve new files into the bucket. Victor needs them for the next tests.

### 16. No sentence means no

**Picture:** At the left the badge counter with its paper. At “takes the policy away” the paper goes, and the badge has an empty place. The terminal at the right, title “practice (moto)”: aws iam delete-role-policy ... prints nothing; then aws s3 ls s3://bookshop-invoices/invoices/ --profile counter with the answer “An error occurred (AccessDenied) ... Access Denied”. At “the yes is not there” the paper of the pharmacy with its empty place, small and flat, for one moment. At “one sentence” a paper with one line goes to the badge: “may list this bucket”; the terminal: aws iam put-role-policy ... file://list-only.json, and the same question again with | wc -l and 12. The answer gets green.

1. How does the cloud decide? Victor tests it with the smallest paper: an empty one.
2. He takes the policy away from the role. Now the role has a name, and not one sentence.
3. He asks for the names of the invoices. The option profile counter says: ask as this role.
4. The answer is: access denied. Nobody wrote a no. Only the yes is not there.
5. Then he gives the role one sentence: it may list this bucket.
6. He asks the same question again. This time, twelve names come back.

### 17. How do you read AccessDenied?

**Picture:** The terminal, title “practice (moto)”, empty. typed: aws s3 rm s3://bookshop-invoices/invoices/2025-01.txt --profile counter. The answer: “delete failed: s3://bookshop-invoices/invoices/2025-01.txt An error occurred (AccessDenied) when calling the DeleteObject operation: Access Denied”. Below it three cards, each at its question, with a line to its place in the answer: “do what?  DeleteObject”, “with which thing?  invoices/2025-01.txt”, “who?  counter”. At “real AWS” a second box, title “real AWS (from its documentation)”: “User: arn:aws:sts::123456789012:assumed-role/counter/... is not authorized to perform: s3:DeleteObject on resource: "arn:aws:s3:::bookshop-invoices/invoices/2025-01.txt" because no identity-based policy allows the s3:DeleteObject action”. At “reason” its last part, from “because”, gets a blue mark. At “list objects” this box goes, and two cards come: “the answer says  ListObjectsV2”, “the policy says  s3:ListBucket”.

1. The role can list now, and nothing more. Victor tries to delete the invoice of January.
2. Delete failed. Access denied, when calling the delete object operation.
3. Look for the parts of the sentence in it. Do what? Delete object.
4. With which thing? The file of January. And who? The role counter, because he asked with it.
5. The real AWS says more than moto. It writes the who too, and the reason.
6. The reason is: no policy of this role allows this action.
7. Most names are the same in a policy. But for list objects, you write list bucket.
8. So the answer names the missing sentence. Before you add it, ask if the job needs it.

### 18. A no wins against a yes

**Picture:** At the left the badge counter with two papers. The first one: “may do everything with everything” (Allow, *, *). At “guard” the second one comes: “may not delete each file in the folder invoices”, with its three code lines: "Effect": "Deny", "Action": "s3:DeleteObject", "Resource": "arn:aws:s3:::bookshop-invoices/invoices/*". At “both fit” one request, “delete invoices/2025-01.txt”, touches the two papers: a grey yes at the first, a green no at the second, because this no protects. The terminal, title “practice (moto)”: aws s3 rm ... 2025-01.txt --profile counter, with “delete failed: ... (AccessDenied) ...”. At “no wins” the no covers the yes. At “explicit deny” the name comes in blue. At the last sentence the two papers change places, and the answer stays no.

1. Effect has a second word: Deny. It means: may not.
2. For a test, Victor gives the role all rights again, the two stars.
3. And he adds a second policy, guard. It says: may not delete a file in the folder invoices.
4. Now he tries to delete the invoice of January. Both sentences fit this request.
5. One says yes, and one says no. The answer is: access denied. The no wins.
6. Such a no is an explicit deny. Explicit means that somebody wrote it down.
7. The order does not matter. A written no always wins, so a new yes cannot open it again.

### 19. Two questions for each request

**Picture:** One big picture: a request card at the left and a way with two gates. First gate: “Does a sentence say no?”; its way “yes” goes down to a red end, “no”. Second gate: “Does a sentence say yes?”; its way “yes” goes to a green end, “yes”, and its way “no” goes down to a red end, “no”. Then three requests go through it, each at its word: “delete invoices/2025-01.txt, with guard” stops at the first gate; “list the bucket, with one sentence” goes to the green end; “list the bucket, with no sentence” goes to the last red end. At the last sentence the two red ends light up, then the green one. At “forgotten” two cards take the place of the three requests: “a forgotten yes: an error, and you see it” (green), “a forgotten no: silent, nobody sees it” (red).

1. So for each request, AWS asks two questions, always in this order.
2. First: does a sentence say no to it? Then the answer is no, and the check is over.
3. Second: does a sentence say yes to it? Then the answer is yes.
4. And if no sentence fits, the answer is no.
5. The tests of Victor went these three ways: the guard, the one sentence, and the empty paper.
6. Two ways end with no, and only one ends with yes. So a right that you forget is never open.
7. Why? A forgotten yes gives an error, and you see it. But a forgotten no is silent.

### 20. Is one no enough?

**Picture:** The remote control of the opening, large, with its hundred buttons. The button “delete invoices” has a cover, green. All other buttons are still open, some with their names: users, servers, buckets, bills. The terminal, title “practice (moto)”: aws iam list-users --profile counter --query 'Users[].UserName' --output text with the answer “victor”; at “victor” the button users lights up, red. At “thousands” more buttons come at the edge of the remote control. At “short list” all buttons go pale, and three stay. At the last sentence the paper guard leaves the badge.

1. With the guard, the missing letter deletes no invoice. Is the work done?
2. No. The two stars still give the role all other rights. Victor asks for the list of users.
3. The answer is his own name. Why can a script that counts invoices see the users?
4. He cannot write a no for each danger. AWS has thousands of actions, and new ones come.
5. A list of all that is wrong is never complete. A list of what the job needs is short.
6. So he takes the guard away for now, and looks for the short list.

### 21. What did the script really use?

**Picture:** The terminal, title “practice (moto)”: ./requests.sh new with “the log is empty now”, then ./count-last-week.sh with “invoices: 12”, then ./requests.sh with its four lines (notes). Beside the four lines, one card comes for each line at its word: “GET ?prefix=invoices/” = s3:ListBucket; “PUT /lists/names.txt” = s3:PutObject; “GET ?prefix=lists/” = s3:ListBucket; “DELETE /lists/names.txt” = s3:DeleteObject. At the last sentence the two equal cards lie on each other: three cards stay, and small beside them the star of all rights.

1. Which rights does the job need? Victor does not guess. He looks at one normal night.
2. He takes the script of last week, with the right letter, and starts with an empty request log.
3. This log gets one line for each request to the cloud. The script runs, and four lines are there.
4. Get: the names of the invoices. This is list bucket.
5. Put: the script writes its list. This is put object.
6. Get again: a delete first asks for the names. Then the list goes. This is delete object.
7. The role had all actions of AWS. The script used three.

### 22. The log of a real account

**Picture:** Flat. At the left a real account as a large pale frame with the name “AWS account”. In it a long paper that grows, with the name “CloudTrail”; its lines have three parts: when | who | what. At “from the start” the first group of lines: “a bucket is made”, “a policy changes”, green tick. At “single files” a second group: “a file is written”, “a file is deleted”, pale, with a switch that is off; its name comes at “data events”. At “switch them on” the switch goes on, and a small coin stands beside it. At “millions” the paper gets very long. At the last sentence one bucket gets a frame, with “some weeks”.

1. This was the practice. In a real account, a service with the name CloudTrail writes such a log.
2. Each line says when, who, and what.
3. It writes from the start when somebody makes a bucket, or changes a policy.
4. But it does not write what happens to single files. These lines have the name data events.
5. You must switch them on, and they cost money. A busy bucket can get millions of requests in a day.
6. So switch them on for the one bucket that you want to check, before you look at the role.

### 23. When was it used last?

**Picture:** Flat, no copy of a page of AWS; a small line says “example, from the documentation”. A table “role counter: last accessed” with two columns, service and last use: “S3 | today”, “IAM (users) | not accessed”, “EC2 (servers) | not accessed”. The rows come one after the other. At “first cut” the two rows with no use get a dashed line and go pale. At “single files” the row S3 opens: “which file action?” with a question mark. At “data events” the paper of the step before comes to the question mark, small, and the question mark gets a tick.

1. AWS has a second place to look: the page of the role, in the part last accessed.
2. It has a line for each service that the policy allows, and the day of the last use.
3. This is last accessed information. For our role, only the service for files has a day.
4. So the first cut is easy: all services with no day can go.
5. But for single files, this page does not know if the script reads, writes or deletes.
6. For that, you need the data events. The page shows the service, and the log shows the action.

### 24. The short policy

**Picture:** The three cards of step 21 at the left, the editor with counter.json at the right, empty at first. At “list bucket” the first statement comes (lines 4 to 8), with the bucket from outside beside it. At “put object and delete object” the second one comes (lines 9 to 13), with the folder lists beside it. At “two actions” the list ["s3:PutObject", "s3:DeleteObject"] gets a blue mark. At “not one line” the folder invoices stands closed. Then the terminal below: typed: aws iam put-role-policy --role-name counter --policy-name counter --policy-document file://counter.json (prints nothing). At “old one” the paper with the two stars leaves the badge, and the new one takes its place. At “least privilege” the name comes in blue.

1. Now Victor writes the new policy from the log. Three actions, and for each one: with which thing?
2. List bucket is a question to the bucket. So the bucket stands in the first statement.
3. Put object and delete object touch only files in the folder lists.
4. So they share the second statement: two actions, and one resource.
5. Not one line gives a right to write, read or delete an invoice.
6. The command put role policy gives it to the role. With the same name, it replaces the old one.
7. This is least privilege: a program gets the rights that its job needs, and no others.

### 25. The same letter again

**Picture:** The terminal, title “practice (moto)”, empty: ./count-last-week.sh with “invoices: 12”. Cleared. typed: ./count-invoices.sh, with “invoices: 12”, then two lines “delete failed: s3://bookshop-invoices/invoices/2025-01.txt ... (AccessDenied) ...”, “... 2025-02.txt ...” and “... and 10 more”. Then echo $? with 1. At the right the bucket: at “tries” twelve requests go to the twelve files, and each one stops at the closed folder; the paper in lists goes out. At “still there” a counter: “12 invoices”, green. At “exit code” the number 1 gets large and goes to a line “count-invoices, 02:00: failed” in a list of jobs. At the last sentence two rows: “first night: silent, 12 lost” and “now: loud, 0 lost”.

1. A short policy can be too short. So first the good script: twelve invoices, and no error.
2. And now the script with the missing letter. It counts twelve, as before.
3. Then it tries to delete everything. Twelve times, the answer is: access denied.
4. Only the list goes. Each of the twelve invoices is still there.
5. And the exit code is one, not zero. So the job is red in the morning, and somebody looks.
6. It is the same wrong letter. The first time, it was silent and took a year.
7. This time it makes a loud error, and no invoice is lost.

### 26. Now the letter

**Picture:** The terminal, title “practice (moto)”: bash -u count-invoices.sh with “invoices: 12” and “count-invoices.sh: line 9: LIST: unbound variable”. At “unbound” the word LIST with an empty frame beside it. Then aws s3 ls s3://bookshop-invoices/lists/ with the line “... 624 names.txt”: at “still there” the paper lies in the folder lists, blue. Then the editor: line 2, set -euo pipefail, and the last line with $LISTS, the S green. At the last sentence two walls side by side: “set -u: a name with no value” and “the policy: each wrong order”.

1. Now Victor repairs the letter too. First he asks: can bash find it for him?
2. He starts the script with minus U. Then bash stops at a name that has no value.
3. Line nine: LIST, unbound variable. The script stops before it deletes.
4. The list is still there. It shows him that the script did not come to its end.
5. So he writes the letter, and adds strict mode: the script now stops at an error.
6. Does he still need the short policy? Yes. Minus U finds only a name with no value.
7. A wrong name that has a value goes through. The policy stops this one too.

### 27. What is a condition?

**Picture:** The paper of the doctor, small and flat, with its last line “until: Friday” in blue. Then the statement with s3:PutObject and s3:DeleteObject, large, and below Resource a new block, each line at its word: "Condition": { "IpAddress": { "aws:SourceIp": "203.0.113.7/32" } }. A small line: “from the documentation; moto does not check it”. Two requests with the same badge counter: from the computer 203.0.113.7, which goes through (green), and from another place, 198.51.100.20, with a stranger who holds the short keys: the statement goes pale, and the request ends at “no sentence, so no”.

1. The paper of the doctor had one more part: until when. A statement can have such a part too.
2. A condition is one more test. The statement counts only when the test is true.
3. For example: the request must come from this one address, the computer that runs the script.
4. Now a stranger steals the short keys of the role, and asks from a different place.
5. The test is false, so the statement does not count. No sentence fits, and the answer is no.
6. This part comes from the documentation of AWS. Moto does not test a condition for files.

### 28. A second wall for the invoices

**Picture:** The folder invoices with twelve files, and two walls that come in front of it. At “guard” the first one: the paper guard, “may not delete”. At “versions” the second one: a stack behind each file. Then the test, title “practice (moto)”: the badge has the paper with the two stars and no guard. ./count-invoices.sh with “invoices: 12”; aws s3 ls s3://bookshop-invoices --recursive with no line. At “mark” each file has a grey cover with “deleted”, and the file lies below it. ./bring-back.sh with “invoices in the bucket: 12”: the covers go. At the last sentence the short policy and the guard stand on the badge again.

1. Next year, a colleague in a hurry can give this role the two stars again. What then?
2. First, the guard comes back. Its no wins, also against two stars.
3. Second, Victor switches on versions for the bucket. Then a delete destroys nothing.
4. It only puts a mark on the file: deleted. The file stays below this mark.
5. He tests it with all rights, no guard, and the missing letter. The list of files is empty.
6. Then he removes the marks, and the twelve invoices are back.
7. Each old version costs money. After the test, the short policy and the guard come back.

### 29. Cut a role that many jobs use

**Picture:** A line of time of ninety days with small dots: one dot each night, a larger one at each end of a month (“report”), one at the end of the quarter (“tax”). At “one night” a small window covers only one dot; at “ninety days” it covers the full line. Then a badge with five papers: files, mail, servers, users, bills. At “one service” one paper goes out, and a clock turns; then the next one. At “Git” the old paper lies in a drawer with the name of Git. At “refused” one red line comes back from a job “tax report”, and its small sentence goes onto the paper, green.

1. This role was easy: one script, and one kind of night. An old role often has many jobs.
2. One night is not enough there. A report runs one time in a month, and a tax job each quarter.
3. So look at ninety days, also at the end of a quarter.
4. Then take away one service, and wait some days before the next one.
5. Keep the old policy in Git. If something important stops, one command brings it back.
6. A refused request is not bad here. It shows you a job that nobody knew.
7. Give this job its one sentence, and not the star.

### 30. When is a wide role right?

**Picture:** Two fields. Left: “a wide role is fine”, with a test account: an empty bucket, a laptop, a calendar with one day. Right: “cut it”, with three rows that come at their words: “real data”, “a program that runs alone”, “a right to delete”, each with its small picture (invoices, a clock at 02:00, a file that goes out). At “still learn” a small paper with some words and a question mark in the left field. At the last sentence the script of Victor goes to the right field and gets three ticks.

1. Do you always need this work? No.
2. In a test account with nothing real in it, the two stars are fine for one day.
3. You still learn there which actions you need. After that, read the log and cut.
4. Cut a role when it can reach real data.
5. Cut it when a program uses it alone in the night, and no person looks.
6. And cut it when it can delete.
7. The script of Victor had all three.

### 31. Dos and don’ts

**Picture:** Two columns, dos in green and don’ts in red, one line at each sentence, short: “one role for each job”, “the exact name of the thing”, “test what it may not do”, “look each quarter”; “no star beside a delete”, “no star as the answer to AccessDenied”.

1. Some rules keep the rights short.
2. Give each job its own role, because a shared role has the rights of all its jobs.
3. Write the exact name of the thing, because then a wrong word cannot reach the others.
4. Test what a role may not do, because too many rights never show an error.
5. Look at each role one time in a quarter, because jobs go away, and their rights stay.
6. Do not put a star beside an action that deletes, because nobody can say how much it takes.
7. Do not answer access denied with a star, because one sentence is missing, and not all of them.

### 32. Three buttons, and your turn

**Picture:** The opening again: Victor at his desk, and the page “Invoices 2025” with twelve rows: “12 files”. The remote control with its cover and three free buttons, green: “list”, “write a list”, “delete a list”. At “delete everything” the order comes and stops at the cover; one list goes. At “Your turn” the terminal or the editor with a policy, large: "Action": "*" and "Resource": "*" with a mark on each star, and beside it a paper “which program uses it?” with an empty line.

1. Look at that night one last time. One letter is missing, and the script says: delete everything.
2. But the role has three rights: list the names, write a list, delete a list.
3. So one list is gone, and the invoices of a year are still there.
4. No person can write without faults. But the rights decide how large a fault can get.
5. Now it is your turn. Open one policy of your project today.
6. Look for a star at Action and a star at Resource. Write down which program uses it.
7. This is the first role that you cut.
