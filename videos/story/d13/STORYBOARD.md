# An AWS account with no stored key: storyboard

**Claim:** People sign in, and programs take a role. So no long-lived key lies in a file for a stranger to find.

**The idea:** Kate, an engineer of Practice Desk, gets an email about 4,300 dollars, because a script with an access key stood on a public page for one night. A hotel with a master key, a card for a guest and a card for a worker shows the cure one time, in steps 4 and 5. After that, the story is only her work: she makes a new account for tests safe, signs in from the terminal, puts a report into a bucket, and gives the same script a role in place of its key.

| Real thing | In the story |
|---|---|
| The root user | The master key in the safe |
| The daily user | The guest with a name at the reception |
| The sign-in with aws login | The room card that ends |
| A policy | The list of doors that a card opens |
| A role | The card for a worker, who gives it back in the evening |

## Where the comparison stops

1. A stolen card is dangerous until it ends, and so is a short key. Step 5 and step 12 say it. A hotel also sees your face, but AWS sees only the signature.
2. Kate, the forty servers and the 4,300 dollars are an example: 40 servers for 8.568 dollars an hour (a c7i.48xlarge, US East, list price, December 2026), for about 12.5 hours. A new account has small limits for servers, so this can only occur in an older account with higher limits.
3. No AWS account was used. The sign-in, the short keys, the end of the signed link, the second proof and the late budget come from the documentation of AWS and from the code of its command line 2.39.6.
4. The other terminal lines are real runs of labs/practice-desk-access against moto, a program that answers like AWS and checks the policies (redo/brief/runs/d13). The real AWS gives a longer text for the refusal.
5. AWS puts a limit on a leaked key that it finds. This often helps, and the film says only that it was too late here.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The key on the public page |  | 47 s |
| 2 | What is an access key? |  | 46 s |
| 3 | First, delete the key |  | 41 s |
| 4 | The master key and the guest | A hotel | 35 s |
| 5 | The card of a worker | A hotel | 41 s |
| 6 | What is the root user? |  | 33 s |
| 7 | What is a second proof? |  | 35 s |
| 8 | An alarm that comes late |  | 31 s |
| 9 | A normal user for each day |  | 32 s |
| 10 | She signs in from the terminal |  | 43 s |
| 11 | Who am I? |  | 43 s |
| 12 | What is on the disk now? |  | 34 s |
| 13 | What is a bucket? |  | 41 s |
| 14 | The report and its old version |  | 32 s |
| 15 | Share one file for five minutes |  | 38 s |
| 16 | What is a policy? |  | 38 s |
| 17 | What is a role? |  | 39 s |
| 18 | Read yes, delete no |  | 39 s |
| 19 | The script with no key |  | 35 s |
| 20 | Clean up |  | 35 s |
| 21 | When is a stored key necessary? |  | 39 s |
| 22 | Dos and don’ts |  | 35 s |
| 23 | Your turn |  | 35 s |

Total: about 14:29.

### 1. The key on the public page

**Picture:** Kate at home in the evening, with her laptop (picture kate-home). On its screen the mail app is large beside her: from "AWS Budgets", subject "Practice Desk: 4,300 dollars this month" (an example, in simple words). At "public page" a small web page for code comes, with the script of five lines, and at "line four" this line is marked in red. The sign "Expected: One script" (green, tick) at "script" in sentence 2, the sign "Wrong: Forty servers" (red, cross) at "forty". Panel at "forty": a taxi meter that counts for forty cars. Forty small server signs drive away from one key, and the amount runs up to 4,300 dollars, in red. At the title: the meter stands at zero, the script has no key in line four, and a card with an end time lies beside it, in green.

1. Kate gets an email in the evening: her cloud bill is four thousand three hundred dollars.
2. The night before, a colleague had a question, so she put a small script on a public page for code.
3. Line four of this script had an access key, and this key opens the cloud account.
4. Strangers found it, and they started forty large servers, in regions that Kate never opens.
5. The app worked all day, and the email about the cost came many hours late.
6. Nobody asked the strangers for a password, because an access key needs none.
7. The cure is an account with no stored key: people sign in, and programs take a role.
8. In this video, you make an account safe, sign in with no stored key, and use a private bucket.

### 2. What is an access key?

**Picture:** The editor with report-with-key.sh, title "report.sh", at the left: seven lines. At "line four" the line with AKIAIOSFODNN7EXAMPLE is marked, with the label "ID". At "secret" line 5 is marked, with the label "secret". At the right a request, a small paper, gets a signature at "signs" and goes to a gate with the name AWS. At "signature" the gate looks only at the signature: tick. At "stranger" the same paper with the same signature comes from a second laptop with no name, and it gets the same tick, in red. At "no end" a calendar beside the key turns page after page, and the key stays bright. Sentence 4: a number, def2...b8, goes with the request to AWS. Sentence 5: in AWS stand two rows, the number from Kate and the number that AWS calculates, and they are equal.

1. Kate is an engineer of Practice Desk. She opens the script again, and looks at line four.
2. An access key has two parts: an ID in line four, and a secret in line five.
3. The ID is like a user name. With the secret, the script signs each request to the cloud.
4. To sign means: it calculates a number from the request and the secret, and sends it too.
5. AWS has the same secret. It calculates the number again, and compares the two.
6. They are equal, so AWS says yes. It does not see who holds the key.
7. So the key works for Kate, and it works in the same way for a stranger.
8. And a key like this has no end. It works until somebody deletes it.

### 3. First, delete the key

**Picture:** At "page" the public page goes away, but three copies of the key stay in the hands of three grey strangers. At "website" the page of AWS for the user, with the row of the key AKIA...MPLE and the button Delete. At "no copy" the three copies break, in green. At "forty" forty small racks still run, with a counter for the cost. At "one region" a list of servers with the region Frankfurt at the top and no unknown server in it. At "each region" the region changes: Mumbai with servers, Sao Paulo with servers, and she deletes them. At "new users" a list of users with one unknown name in red. At the last sentence a search light of AWS finds a key on another page and puts a lock on it, but the page of Kate is outside the light.

1. What does Kate do first? She removes the page, but strangers already have copies of the key.
2. So on the website of AWS, she deletes the key itself. From now on, no copy of it works.
3. But the forty servers still run, and they still cost money.
4. The list of servers shows one region at a time, and her own region looks normal.
5. So she opens each region, and deletes the servers that she does not know.
6. She also looks for new users and new keys, because strangers often make a second way in.
7. AWS also searches for leaked keys, and limits a key that it finds. This time, that came too late.

### 4. The master key and the guest

**Picture:** A small hotel in soft 3D with a reception. At "master key" one gold key, and at "safe" it goes into a safe behind the reception. At "name" a guest with a suitcase stands at the desk and shows a passport. At "card" the guest gets a white card, and it opens one room door, in green. At "ends" a small clock stands on the card. At "loses" the card lies on the street, and the clock on it runs out: the door stays closed.

1. How do you let people in, with no key that works for ever? Think of a hotel.
2. It has one master key for all doors. This key lies in the safe, and nobody uses it each day.
3. With it, a thief opens each room, and the hotel must change all the locks.
4. A guest says a name at the reception, and shows a passport.
5. Then the guest gets a card. It opens one room, and it ends on the last day.
6. If the guest loses this card, the damage is small, because the card ends soon.

### 5. The card of a worker

**Picture:** The same hotel. At "list" a paper at the reception: card, doors. At "worker" a person with a tool box comes. At "this room" the worker gets a card with the number 12, it opens door 12 (green) and not door 14 (red). At "evening" the card comes back to the desk. At "different worker" another person takes the same card. At "stolen" a hand takes the card, and its clock still runs. At the last sentence four small signs: a safe, a reception, a card with a clock, a list.

1. The reception also has a list. It says which doors each card opens.
2. In the morning, a worker comes to repair a lamp in room twelve.
3. The worker does not get the master key, because one lamp needs only one door.
4. The worker gets a card for this room only, and gives it back in the evening.
5. This card belongs to the job. The next day, a different worker takes it and does the next job.
6. A stolen card is dangerous too, until it ends. But it ends alone, and the master key does not.
7. Kate needs the same four things in AWS: a safe, a reception, a card and a list.

### 6. What is the root user?

**Picture:** At the left a large card for the new account, name "practice-desk-test", number 1234 5678 9012. At "first user" an email address and a password become a person sign with the name root (example address: cloud@practice-desk.example). At "all things" lines go from root to servers, files, users, bill, and at "close" to the sign of the full account. At "never" a key with a red cross beside root. At "safe" root goes into a flat grey safe, one time the sign of the hotel. At "two jobs" two short lines: make the account safe, make a normal user.

1. The old account belongs to her team. To learn, Kate opens a new account, only for tests.
2. AWS makes its first user from her email address and her password. This is the root user.
3. The root user can do all things in the account. It can also close it.
4. It is the master key, so Kate never makes an access key for it.
5. Today she uses it for two jobs only: to make the account safe, and to make a normal user.
6. After that, it stays in the safe.

### 7. What is a second proof?

**Picture:** The sign-in page of AWS, simple: email and password. At "stranger" a grey hand has the same password and gets in, in red. At "second proof" a second field comes after the password. At "finger" a finger on the sensor of the laptop, at "phone" a phone with six numbers. At "MFA" the name, large, with its words: multi-factor authentication. The stranger stops at the second field. At "two weeks" a small calendar with 14 days. At "two" the laptop and the phone stand side by side with a tick, one goes away, the other stays. At the last sentence the old script with line four, and no field for a second proof.

1. A password can leak too. What stops a stranger who knows the password of root?
2. A second proof: a thing that only Kate has. Her finger on the laptop, or a code on her phone.
3. The short name for this is MFA. AWS asks for it after the password.
4. For the root user, AWS demands it in the first two weeks.
5. Kate registers two, the laptop and the phone. If she loses one, she still has the other.
6. The access key in the script had no such question. This made it so easy for the strangers.

### 8. An alarm that comes late

**Picture:** A bar for one month with a line at 5 dollars. At "email" the bar goes over the line, and an email comes. At "three times" a line of one day with three marks. At "hours" the distance between two marks is marked with "8 to 12 hours". At "forty" the same line for the night of the opening: the servers start at 23:00, the first count, the email at 20:00, and between them the cost runs in red. At "stops" the racks still run beside the email. At the last sentence the card with the clock from the hotel, flat.

1. Next, Kate sets a budget: five dollars for one month, and her email address.
2. When the cost goes over this amount, AWS sends an email.
3. But AWS counts the cost only up to three times a day, so an email can be twelve hours late.
4. This is why the email about the forty servers came so late.
5. And the email stops nothing. It is an alarm, and not a brake.
6. So Kate needs more than an alarm: she needs keys that end.

### 9. A normal user for each day

**Picture:** The page of the service IAM with the head Users. At "kate" a row with the name kate comes. At "password" and "second proof" two ticks in this row. At "all things" the right "AdministratorAccess" with the note "only in this account for tests". At "company" a second small card with a short list of rights. At "button" the button "Create access key", and at "does not" it gets grey with a red cross. At the last sentence root goes into the safe, and kate sits at the laptop.

1. For her daily work, Kate makes a normal user in IAM. IAM is the service for users and rights.
2. The user gets the name kate, a password, and a second proof too.
3. This account is only for tests, so she gives this user all rights.
4. In the account of a company, a user gets only the rights that the work needs.
5. The website also has a button for an access key. Kate does not press it.
6. Then she signs out as root, and signs in as kate.

### 10. She signs in from the terminal

**Picture:** The terminal, folder practice-desk-access, with a browser window beside it from "browser" on. typed: aws login --profile learn. At "profile" a small card: learn = account, user, region. At "region" the terminal asks: AWS Region [us-east-1]: eu-central-1. At "browser" the sign-in page with the user kate, password, second proof, and a tick. At "card" a white card with a clock goes from the browser into the terminal. At the last sentence the line: Updated profile learn to use arn:aws:iam::123456789012:user/kate credentials.

1. Kate works in the terminal. There, the command line of AWS has the short name aws in each command.
2. It needs a way in too. In the past, people put an access key into its settings.
3. Kate types: aws login, with a profile. The profile gets the name learn.
4. A profile is a set of settings with a name: which user, and which region.
5. The command asks for the region one time, and she writes the code of Frankfurt.
6. Then the browser opens, and she signs in as kate, with her second proof.
7. The terminal gets a card back: short keys, with an end.
8. The last line says that the profile learn now uses the user kate.

### 11. Who am I?

**Picture:** The terminal, folder practice-desk-access. At "export" the command: export AWS_PROFILE=learn. typed: aws sts get-caller-identity. Then the real answer, five lines: { UserId, Account 123456789012, Arn arn:aws:iam::123456789012:user/kate }. At "Account" this line is marked, at "kate" the end of the line Arn is marked in green. At "root" beside it a small line in red: arn:aws:iam::123456789012:root, with a cross. Sentence 4: a card says what STS is. Sentence 6: a card says what ARN means, beside the line Arn.

1. Which account does this terminal use now? Kate asks before she changes something.
2. First she chooses the profile for this terminal: export, AWS profile, learn.
3. Then she types: aws, S T S, get caller identity. In simple words: who am I?
4. S T S means security token service. It gives out short keys, and it knows who has them.
5. The line Account shows the number of the account. It is the one for tests.
6. A R N means Amazon resource name. Each thing in AWS has such a full name.
7. This Arn is the name of the user, and it ends with kate.
8. If it ends with root, she stops, and signs in again as kate.

### 12. What is on the disk now?

**Picture:** The terminal: aws configure list. Its real lines, the last column left out: profile learn / access_key ****************MPLE login / secret_key ****************EKEY login / region eu-central-1 config-file. At "login" this word is marked in green. Below it a line of time: at "fifteen" small cards of 15 minutes, one after the other, at "twelve" the line ends after 12 hours, and a new sign-in stands there. At "copies" a grey hand takes one card, and it can use the line only to its end. At "for ever" above it, for comparison, the old key in red: a line that goes out of the picture. At "logout" the command aws logout, and the cards are gone.

1. What can a stranger copy from this laptop now? Kate types: aws configure list.
2. It shows the last letters of the keys, and where they come from: login.
3. So there are keys on the disk, but they are short keys. Each one ends after fifteen minutes.
4. The command line gets new ones alone, for twelve hours at most. Then Kate must sign in again.
5. If somebody copies the full folder, the damage ends after some hours. The old key had no end.
6. And with aws logout, she deletes the short keys earlier.

### 13. What is a bucket?

**Picture:** At "report" a small file 2026-11-06.csv with its two lines: date,appointments,missed / 2026-11-06,1520,12. At "store" a large bucket sign comes with the name practice-desk-reports-123456789012. At "number" the last twelve digits are marked. The terminal: export BUCKET=practice-desk-reports-123456789012, then at "M B" aws s3 mb s3://$BUCKET and its answer make_bucket: practice-desk-reports-123456789012. At "closed" a green lock on the bucket, and an arrow from the internet stops there. Sentence 3: the web address of a bucket, and its first part is the name.

1. Now the script needs its data. Each day, Practice Desk writes a report about its appointments.
2. A good place for it is a bucket. A bucket is a store for files, and it has a name.
3. The name is a part of a web address, so usually two buckets cannot have the same one.
4. So Kate puts the account number into it, because no other account has this number.
5. She keeps this long name in a variable, BUCKET.
6. Then she types: aws, S three, M B. S three is the storage service, and M B means make bucket.
7. A new bucket is closed. Nobody on the internet can read it, until somebody opens it.

### 14. The report and its old version

**Picture:** The bucket, large, at the right, and the terminal at the left. At "versions" the command in two lines: aws s3api put-bucket-versioning --bucket $BUCKET \ --versioning-configuration Status=Enabled (it prints nothing). At "copies" in sentence 3: aws s3 cp reports/2026-11-06.csv s3://$BUCKET/reports/ and the report goes into the bucket. At "list" aws s3 ls s3://$BUCKET/reports/ with its line: 44 2026-11-06.csv. At "second time" the copy goes in again: the new file lies on the old one, and the old one is paler. At "two" the number 2 beside the bucket.

1. Before the first file, Kate turns on versions for this bucket.
2. With versions, a new file does not destroy an old one of the same name. The bucket keeps the two.
3. With the command S three, C P, she copies the report into the bucket.
4. She asks for the list, and the report is there, with forty-four bytes.
5. Later she copies the report a second time. The list still shows one file.
6. But there are two versions in the bucket. This is important when she cleans up.

### 15. Share one file for five minutes

**Picture:** The terminal. typed: aws s3 presign "s3://$BUCKET/reports/2026-11-06.csv" \ --expires-in 300 (two lines). At "long" the link comes as one long strip in parts: address, X-Amz-Expires=300, X-Amz-Signature=... At "end" the part with 300 is marked, at "signature" the part with the signature. At "opens" the phone of the colleague shows the file, with a clock of five minutes, in green. At "refuses" the clock is at zero, and the page says 403. At "without" the strip loses its second half: 403, in red. At "each person" a second hand holds the same strip.

1. A colleague without an account needs this report. The trouble began with such a question.
2. This time, Kate gives no key. She makes a signed link for this one file.
3. She types: aws, S three, presign, the file, and an end after three hundred seconds.
4. The link is long, because the end time and a signature are in it.
5. With this link, the colleague opens the file for five minutes. After that, AWS refuses.
6. The same link without its signature gets the status 403, forbidden.
7. But a signed link works for each person who has it. So she keeps the time short.

### 16. What is a policy?

**Picture:** The editor with reader-policy.json, 15 lines, large. At "list" the small paper of the hotel, flat, one time. At "two blocks" the two blocks get a frame each. At "list bucket" "s3:ListBucket" and its Resource are marked, with the words "see the list". At "get object" "s3:GetObject" and its Resource with /* are marked, with the words "read a file". At "delete" and at "server" two grey requests, "delete a file" and "start a server", stop beside the paper, in red.

1. The report script runs each night, and no person signs in for it. What may this script do?
2. The answer stands in a policy. It is the list of doors, as a file.
3. This one has two blocks. Each block has the word Allow, an action, and a thing.
4. The first one allows: list bucket, on this one bucket.
5. The second one allows: get object, on the files in it. This means: read a file.
6. No block says delete a file, and no block says start a server.
7. And what no block allows, AWS refuses. With such a key, the strangers start no server.

### 17. What is a role?

**Picture:** At "role" a coat-like card holder with the name report-reader, empty: "no password, no key". The terminal below, in two commands of three lines: aws iam create-role --role-name report-reader \ --assume-role-policy-document file://reader-trust.json \ --query Role.Arn --output text, with the answer arn:aws:iam::123456789012:role/report-reader. At "trust" the first file goes into the holder: reader-trust.json, "who may take it: user/kate". At "list of doors" the second file: reader-policy.json, with aws iam put-role-policy --role-name report-reader \ --policy-name read-reports \ --policy-document file://reader-policy.json (it prints nothing). At "takes" a program takes the holder and gets a white card with a clock: 1 hour.

1. Who gets this policy? Not the user kate, because she already has all rights.
2. Kate makes a role. A role is a name with rights. It has no password and no stored key.
3. The name of this role is report-reader, and it needs two files.
4. The first file is the trust policy. It says who may take the role: the user kate.
5. The second file is the list of doors. She adds it to the role.
6. When a program takes the role, AWS gives it short keys. They end after one hour.
7. It is the card of the worker: for one job, and only for some hours.

### 18. Read yes, delete no

**Picture:** First the editor with the file ~/.aws/config: the block [profile report-reader] with role_arn = arn:aws:iam::123456789012:role/report-reader / source_profile = learn / region = eu-central-1, each line at its word. At "source" two cards: the card of kate goes to AWS, and the card of report-reader comes back. Then the terminal: aws s3 ls s3://$BUCKET/reports/ \ --profile report-reader with the line 44 2026-11-06.csv, green tick. typed: aws s3 rm s3://$BUCKET/reports/2026-11-06.csv \ --profile report-reader. At "denied" the short answer in red: delete failed: ... (AccessDenied) ... Access Denied. The file in the bucket stays.

1. How does a program take the role? Kate adds a second profile to the settings of the command line.
2. It has three lines: the role, its source, and the region.
3. The source is the profile learn. So the card of kate asks for the card of the role.
4. Now she tests it. With the new profile, she lists the reports, and the file is there.
5. Then she tries to delete the report, with the same profile.
6. Access denied. The role can read the file, and it can do no more.
7. Test the refusal too. Only then do you know that the list of doors is short.

### 19. The script with no key

**Picture:** The editor with report-with-key.sh at the left. At "deletes" the lines 4 and 5 get red minus signs and go. At "only a name" the new line 4 comes in green: export AWS_PROFILE=report-reader. Then the terminal: ./report.sh 2026-11-06, and at "appointments" its line: 2026-11-06: 1520 appointments, 12 missed. At "public page" the page of the opening with the new script, and a grey hand takes the name report-reader to a door: the door stays closed. At the last sentence a rack holds the card of the role itself, and line 4 gets pale.

1. Back to the script. Line four had the ID of the key, and line five had the secret.
2. Kate deletes the two lines. The new line four has only a name: the profile report-reader.
3. She starts the script with a date: dot, slash, report.
4. The answer: one thousand five hundred and twenty appointments, and twelve of them missed.
5. This script can stand on a public page. A stranger finds only a name, and a name opens no door.
6. Later, on a server in AWS, even this line goes away. There, the server itself takes the role.

### 20. Clean up

**Picture:** The bucket at the right with the visible file and the paler old one behind it. The terminal: aws s3 rb s3://$BUCKET --force with its two lines: delete: s3://.../reports/2026-11-06.csv / remove_bucket failed: ... (BucketNotEmpty) ... The bucket you tried to delete is not empty. At "refuses" the last line in red. At "old versions" the pale files in the bucket get light: two versions and one small flag "deleted". Then ./empty-bucket.sh with three lines deleted one version of reports/2026-11-06.csv and remove_bucket: practice-desk-reports-123456789012. At each line one paper goes, and at the last one the bucket is gone, in green.

1. The test is over, so Kate removes what she made.
2. The command R B removes a bucket, and with force it deletes the files first.
3. But AWS refuses: the bucket is not empty.
4. The old versions are still in it, and this command does not touch them.
5. So she starts a small script, empty bucket. It deletes each version, and then the bucket.
6. Three things go: two copies of the report, and the mark that AWS set for the delete.
7. Old versions cost money too. So look for them before you forget a bucket.

### 21. When is a stored key necessary?

**Picture:** Four questions from top to bottom, each with its answer at the right: a person -> sign in; a program in AWS -> a role; a program outside, for example a GitHub workflow -> a role, with the sign-in of GitHub; an old tool -> a stored key, small. At "small" three short marks beside the last line: one user, few rights, a date for the change. At the last sentence a laptop with the word moto and a small cloud on it: no account, no bill.

1. Do you ever need a stored key? Ask who needs the way in.
2. Is it a person? Then sign in, with aws login, or with the sign-in of your company.
3. Is it a program on a server in AWS? Then give the server a role.
4. Does the program run outside, for example on GitHub? There, it can take a role too.
5. Some old tools know only a stored key. Then make a user for this one tool, with few rights.
6. And write down a date when you change this key.
7. To learn the commands, you need no account. The program moto plays AWS on your laptop.

### 22. Dos and don’ts

**Picture:** Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.

1. Some rules keep your account safe.
2. Give the root user a second proof, because this one user can do all things.
3. Ask who you are before each change, because the terminal can use a different account.
4. Test what a role may not do, because a list that is too long shows no error.
5. Do not put a key into a script, because people share scripts.
6. Do not only remove the page with the key, because the copies still work.
7. And do not look at one region only, because strangers take the others.

### 23. Your turn

**Picture:** The cure of the opening, large: the meter at zero, the script with the name in line four, and the card with the clock beside it. Kate works at her laptop. At "people sign in" the claim, in two lines: people sign in, programs take a role. At "A K I A" the four letters, large. At "command" the terminal: grep -rnE 'AKIA[A-Z0-9]{16}' . and its line: ./report-with-key.sh:4:export AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE, with the number 4 marked in red. At "the key" the key itself breaks, not only the line.

1. Look at Kate one last time. Her script is on the public page, and no strange server starts.
2. It has no key to steal, because people sign in, and programs take a role.
3. Now look at your own projects. A stored key begins with A K I A, four capital letters.
4. This grep command searches a full folder for them.
5. It prints the file and the number of the line. In the old script of Kate, it is line four.
6. If you find a key that nobody needs, delete it today. Not only the line: the key.
