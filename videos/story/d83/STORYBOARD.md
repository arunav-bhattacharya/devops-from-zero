# Many accounts, one set of rules: storyboard

**Claim:** Put production into its own account, and put the most important rules above it, where nobody inside can remove them.

**The idea:** A test script of Leo makes the customer table of the live shop so small that almost nobody can sign in, because test and production stand in one account, and one word in the terminal chooses between them. A school shows the cure one time, in steps 8 and 9: a room for each class, and one rule that no teacher can take off the wall. After that, the story is only the work of Leo on a stand-in for AWS: he moves the test into an account of its own, runs the same script with the same mistake again, sees that an admin can delete a rule inside the account, hangs the same rule above it, closes the hole in this rule, and gives the logs a room of their own.

| Real thing | In the story |
|---|---|
| The organization | The school |
| An account | The room of one class |
| The table customers in each account | The list with the title pupils in each room |
| A rule above the account (SCP) | The rule from the head, on the wall of each room |
| The admin of an account | The teacher, who decides all else in the room |

## Where the comparison stops

1. A teacher can ignore a rule on the wall. The cloud checks the rule at each request, also for an administrator. Step 9 says this.
2. Teashop, its customers and the bad evening are invented. The sizes 500 and 1 are examples; that a table gives an error when the reads are over comes from the documentation of DynamoDB. The page says why some first errors come some minutes late.
3. Each terminal shows moto 5.2.7, a stand-in for AWS on the laptop, with its check of rights switched on (redo/brief/runs/d83). There is no real account, and the title of each terminal says so. The account numbers are examples from the documentation of AWS.
4. Moto stores a rule above an account, but it does not obey it. The refusal in steps 22 to 24 is the sum of our script answer.py, and the text of the real refusal comes from the documentation. The film says both.
5. Moto has no invitations and writes no log. The invitation (step 13) and the organization trail (step 27) come from the documentation.
6. In the practice, a user leo in the top account, who can only take roles, stands in for the sign-in of a company. The page says what a real team takes: IAM Identity Center.
7. The rule protects the tables themselves, not the rows in them. The page says this.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The test that made the live shop small |  | 48 s |
| 2 | What the test script does |  | 35 s |
| 3 | How large is a table? |  | 42 s |
| 4 | A practice cloud on the laptop |  | 35 s |
| 5 | The afternoon again |  | 40 s |
| 6 | One word between test and production |  | 39 s |
| 7 | The first repair is too small |  | 37 s |
| 8 | A school with one room for each class |  | 31 s |
| 9 | The rule from the head of the school |  | 31 s |
| 10 | What is an account? |  | 41 s |
| 11 | The same name in two accounts |  | 39 s |
| 12 | What is an organization? |  | 33 s |
| 13 | Who moves out? |  | 36 s |
| 14 | Leo makes the accounts |  | 33 s |
| 15 | One person, two doors |  | 42 s |
| 16 | Where am I now? |  | 35 s |
| 17 | The old script in the test account |  | 31 s |
| 18 | The wall has a door |  | 34 s |
| 19 | A rule that the admin can delete |  | 41 s |
| 20 | The same rule, one floor higher |  | 35 s |
| 21 | A yes from above, and a yes from inside |  | 42 s |
| 22 | Is the admin really refused? |  | 36 s |
| 23 | The pipeline needs a way through |  | 36 s |
| 24 | The way around the rule |  | 41 s |
| 25 | What is a group of accounts? |  | 34 s |
| 26 | Who stands above the rule? |  | 37 s |
| 27 | Why the logs lie in another account |  | 41 s |
| 28 | All parts in one picture |  | 39 s |
| 29 | What does a small team need? |  | 36 s |
| 30 | Dos and don’ts |  | 40 s |
| 31 | The ship with walls, and your turn |  | 36 s |

Total: about 19:14.

### 1. The test that made the live shop small

**Picture:** Leo at his desk (leo-office), with a large screen. It shows the terminal with the last lines of a script: “test 1, new customer: good”, “test 2, sign in: good”, “test 3, customer leaves: good”. At “almost nobody” a phone page of the Teashop comes beside it: “Sign in”, and below it “Please try again later”. Signs: Expected “A small test table” (green), Wrong “Sign-in fails” (red). Behind the scene, at “pointed to the live shop”: a ship from the side, cut open, with no walls inside. Two signs stand in it: “test” at the left, “production” at the right. At “made the table of your real customers small” a small hole comes in the part with the sign test, and red water runs through the full ship, also under the sign production. At the title (“The cure”) the same ship has a wall between the two parts and a line above the part production: the water stays in the part test, and production is dry, in green.

1. Almost nobody can sign in to your shop this evening, and your test script says: all good.
2. You started it in the afternoon, as you did one hundred times before.
3. It makes a table with the name customers, and gives it the smallest size: it is only for tests.
4. But this time, your terminal pointed to the live shop, and a table customers was already there.
5. So the script made the table of your real customers small. It showed one error, and went on.
6. Test and production stood in one account, so your rights were good for both.
7. The cure is a second account, and a rule above production that nobody inside can remove.
8. In this video, you split one account, write such a rule, and give the logs a safe place.

### 2. What the test script does

**Picture:** Leo at the left, small. In the middle a table “customers” with one column, email, and three rows: anna@example.com, ben@example.com, carla@example.com. At “cloud” it stands in a pale cloud with the sign of AWS; at “DynamoDB” the small name of the service comes under it. At “own table” a second table comes at the right, in a dashed frame, with the same name “customers” and no row. At “same name” the program of the shop (a card “shop”) points with one line to the word customers. At “one test customer” the row test@example.com goes into the right table, and at “deletes” it goes out again. At the end the right table is empty.

1. This is Leo, a developer at Teashop, an online shop for tea.
2. The shop keeps its customers in a table: a list with one row for each customer.
3. This table stands in the cloud, in the database service DynamoDB. The shop reads it there.
4. Leo must test the sign-in, but never with real customers. So his script makes a table of its own.
5. It must have the same name, customers, because the program of the shop looks for this name.
6. The script puts one test customer into it, signs in, and deletes this customer again.

### 3. How large is a table?

**Picture:** The table customers at the right with a small gate in front of it, and a clock with a hand for one second. At the left ten people with the word “sign in”, one below the other. At “five hundred” the sign on the gate says “500 reads in a second”: ten small requests go through together, and ten green ticks come. At “size one” the sign changes to 1. Now one request goes through, and nine stop with a red mark: “too many requests”. At “not the number of rows” a small note: the table has the same three rows in the two cases. At “pay for it” a coin beside each sign, a stack at 500 and one coin at 1. At “quiet afternoon” a small line of time: 16:00 with one person and a tick at size 1; at “evening” 19:00 with ten people and nine red marks.

1. At each sign-in, the shop reads one row of this table. How many reads can the table do?
2. You choose this number, and it is the size of the table. It is not the number of rows.
3. The live table has the size five hundred: five hundred small reads in each second.
4. Ten people sign in at the same second. Ten reads, and all ten get in.
5. Now give the table the size one. One person gets in, and nine get an error.
6. Why not always take a large size? Because you pay for it, also when nobody comes.
7. On a quiet afternoon, size one is enough. The errors come in the evening, with many people.

### 4. A practice cloud on the laptop

**Picture:** The laptop of Leo with a closed line around it. In it a small cloud with the name “moto” and the words “stand-in for AWS”. The real AWS stands far outside, pale, with no line. Then the terminal, title “practice (moto)”: ./practice.sh with its two lines, then source practice/env, which prints nothing. At “five hundred” ./size.sh with “live table customers, reads in a second: 500”. Beside the terminal the picture of the account: one large room with the number 123456789012, in it two places, “Frankfurt” with the table customers (500, green) and “Ireland”, empty.

1. In the evening, Leo finds the small size, and sets it back. Now he wants to know why.
2. He does not test with the real shop. He uses moto: this free program answers like AWS does.
3. It is a stand-in on his own laptop, so no real customer can feel it.
4. The first command starts it, and builds one account: the place of the shop, with the live table.
5. The second command connects this terminal to moto.
6. A small script asks for the size of the live table: five hundred reads in a second.

### 5. The afternoon again

**Picture:** The terminal, title “practice (moto)”, empty. export AWS_REGION=eu-central-1 stands at the top (its reason comes in the next step). typed: ./shop-test.sh. Its output, line by line (notes): the error “... (ResourceInUseException) ... Table already exists: customers”, “the size was 500, now it is 1”, and three lines with “good”. At “one error” the first line gets a red mark, at “the size” the second one. At “three times good” the three last lines get a pale frame and a question mark. At the last sentence ./size.sh with “reads in a second: 1”, and the sign on the gate of the live table falls from 500 to 1, red.

1. Leo sets the terminal as it was that afternoon, and starts the script.
2. First comes an error: table already exists. The script wanted to make a table, and one is there.
3. The script goes on. Leo wrote it this way, because a test table often stays from the last run.
4. Then it gives the table the size one, as always. The size was five hundred, now it is one.
5. No test table ever had five hundred. But Leo read only the end: three times good.
6. And the tests are right, because one test customer needs only one read.
7. He asks for the live table again. Its size is one.

### 6. One word between test and production

**Picture:** The room with the number 123456789012, large, seen from above: two places in it, “Frankfurt: eu-central-1” with the live table (red, size 1) and “Ireland: eu-west-1” with an empty dashed frame “test table”. Between them no wall, only a line on the floor. The terminal below, title “practice (moto)”: echo $AWS_REGION with eu-central-1. At “morning” a small clock with 09:00 and the line export AWS_REGION=eu-central-1; at “stays” a line goes from there to 16:00 and to the script. At “only one time” the name customers in Frankfurt gets a mark, and a second customers beside it gets a cross. At the last sentence the word eu-central-1 stands alone and large between the two places.

1. Why did the script find the live table? Both tables stand in one account, but in two regions.
2. A region is a place in the world where AWS has its computers. The live shop runs in Frankfurt.
3. The tests run in Ireland. In one region, an account can have the name customers only one time.
4. In the morning, Leo looked at the live shop. For that, he set a variable: AWS region, Frankfurt.
5. A variable stays in this window until you close it. The script in the afternoon got it too.
6. So one word in one window was all that stood between the test and the real customers.

### 7. The first repair is too small

**Picture:** The terminal, title “practice (moto)”: ./back-to-500.sh teashop with “... reads in a second: 500”: the live table is green again. Then the script as a card with a new first line “Frankfurt? then stop”, green tick. At “next script” a second card without this line comes, and a third one, “typed by hand”. Three lines go from the cards to the live table: the first one stops, the other two go through, red. At “rights” the badge of Leo gets a mark: “all rights, in the full account”. At the last sentence a question mark stands between the places Frankfurt and Ireland, where a wall can stand.

1. Leo gives the practice table its size back. Then he looks for a repair.
2. He can write a check into the script: if the region is Frankfurt, stop.
3. This is good, and it takes one minute. But it helps only this one script.
4. The next script has no such check, and neither has a command that he types by hand.
5. The deeper reason is a different one. His rights are good for both places.
6. So each command with a wrong word can hit the live shop.
7. He needs something between the two that does not depend on one word.

### 8. A school with one room for each class

**Picture:** Soft 3D: a school, open at the front, with two class rooms side by side and a wall between them. In each room a teacher (label “teacher”), some pupils and a board. At “list” each board gets a sheet with the same title “pupils” and different names. At “own door” each room gets its door with a sign: “class 1”, “class 2”. At “wipes” the teacher of class 1 wipes the sheet on the board in room 1; it gets empty. At “next room” the light goes to room 2: its sheet still has all names, green. At the last sentence the wall between the rooms gets a blue edge.

1. Think of a school. Each class has a room of its own, with walls and a door.
2. On each board hangs a list with the same title: pupils.
3. In the first room, the teacher wipes the list away, because the lesson is over.
4. In the next room, nothing changes. The list there has the same title, but it is a different list.
5. Nobody had to look at the name twice, and nobody had to be careful.
6. The wall does this work, each time.

### 9. The rule from the head of the school

**Picture:** The same school. At “head of the school” a third room above the two others, with one person at a desk (label “head”). At “same rule” the same sheet with a seal comes from there to the wall of each room: “House rule: the window stays closed in a storm”. At “all else” the teacher moves chairs and writes on the board. At “take it off” the teacher reaches for the sheet, and it stays; a small sign: “only the head can change this”. At “picture ends” the teacher opens the window all the same, with a small sign “possible here”; beside it a flat gate that stays closed, with the word “cloud”.

1. Above the rooms works the head of the school. In each room hangs the same rule, from the head.
2. In a storm, all windows stay closed.
3. In the room, the teacher decides all else: the work, the chairs, the board.
4. But the teacher cannot take this rule off the wall. Only the head can change it.
5. At one point, this picture ends. A teacher can ignore a rule on the wall.
6. The cloud cannot ignore it. It checks the rule at each request.

### 10. What is an account?

**Picture:** Flat. One room from above, with thick walls, large. At “number” the number 123456789012 comes at its door. At “bill” a sheet with a sum, at “users and roles” a list of badges, at “things” a table, a bucket and a server come into the room, one after the other. At “account” the name comes in blue over it. At “two meanings” two small cards at the side: “account on a website: one person” and “account in the cloud: a full room”. At “border” a badge from inside goes to the wall and stops there. At the last sentence a second room stands beside the first one, with its own number 444455556666, its own sheet, its own badges.

1. What is the wall in the cloud? When the shop signed up at AWS, it got four things.
2. A number with twelve digits. One bill for all that runs there.
3. One list of users and roles. And one place for all its things: tables, buckets for files, servers.
4. These four together are an account. The word has two meanings, so be careful.
5. On a website, an account is one person. In the cloud, it is a full room with many people.
6. Rights end at its wall: a right in one account opens nothing in another one, by default.
7. So a second account gives you a second room, and the wall comes with it.

### 11. The same name in two accounts

**Picture:** Four fields in a square: the two columns are the accounts “production” and “test”, the two rows are the regions Frankfurt and Ireland. The live table customers stands in production, Frankfurt. At “wrong word” an arrow with “eu-central-1” comes from the terminal of Leo; it goes into the column test, row Frankfurt. This field is empty. At “makes one” a small new table customers (1) comes there, green. The live table (500) stays, green, behind the thick line between the columns. At “region is a place” the row gets a small globe, at “account is an owner” the column gets a badge.

1. Now go through the afternoon again, with two accounts: red for production, and green for test.
2. The live table stands in production, in Frankfurt.
3. Leo works in the test account, and his terminal has the same wrong word again: Frankfurt.
4. The script looks for customers in his account. In Frankfurt, his account has no such table.
5. So it makes one, small and new. The live table with the same name stands behind the wall.
6. Do not mix the two words. A region is a place. An account says whose things these are.
7. One account can have things in each region, and each account has its own.

### 12. What is an organization?

**Picture:** Four rooms with no order, each with its own bill: four sheets fly to Leo. At “second question” the sheet with the seal from the school comes, small and flat, with no place to hang. At “family” three rooms go into a row, and one room goes above them; lines go from it to the three. At “one bill” the sheets join into one, at the room above. At “organization” the name comes in blue around all of them. At “management account” the upper room gets its name, and below it the short word of this film: “top account”. At “costs nothing” the empty rooms get “0”, and a table in a room gets a coin.

1. With four accounts come new questions. Who pays the bills? And who writes a rule for all?
2. For this, the accounts become one family, with one account above the others.
3. This family is an organization. It gets one bill, and it can have rules for all its accounts.
4. The account above has the name management account. Leo calls it the top account.
5. From there, he makes new accounts, and invites old ones.
6. The organization itself costs nothing. You pay for the things in the rooms, not for the rooms.

### 13. Who moves out?

**Picture:** The old room 123456789012 with the live table and, in a dashed corner, the test things. Two ways to split as two cards: “move production out” with the full live table, customers and a road, and a red clock “a night with no shop”; “move test out” with one empty table and a green tick. At “stays” the old room gets the sign “production”. At “brand new” an empty room comes above it: “top”. At “invitation” a letter goes from top to the old room, and at “joins” a line joins them. At “no shop” the room top stays empty but for one desk.

1. Everything stands in one old account now. Which part moves out, test or production?
2. To move a live table, the shop must stop, or two tables must agree for a few hours.
3. The test data has no worth. The script makes it new in each run. So the test moves.
4. The old account stays as it is, and from now on, it is only production.
5. And the top account? It is brand new, and no shop runs in it. You will see why.
6. It sends an invitation to the old account. The old account says yes, and joins the family.

### 14. Leo makes the accounts

**Picture:** The terminal, title “practice (moto)”: ./top.sh with its two lines. typed: aws organizations create-account --account-name test --email test@example.com --query CreateAccountStatus.State --profile top. Its answer: "SUCCEEDED". The same command for logs stands below it at once. Then aws organizations list-accounts ... and its table with four rows: top 111122223333, production 123456789012, test 444455556666, logs 777788889999. At each row, the room with this name lights up at the right: top above, the three others below. The room logs is empty and gets a small question mark.

1. In the practice cloud, a script makes the top account, and lets the old account join.
2. Moto has no invitations, so the script puts it in directly.
3. Then Leo makes the test account. It needs a name, and an email address of its own.
4. He makes one more, with the name logs. What it is for comes later.
5. Now he asks for the list. Four accounts, and each one has a name and a number.
6. The numbers are examples from the documentation. In the real AWS, you cannot choose yours.

### 15. One person, two doors

**Picture:** Leo at the left with one badge “leo”. In front of him the rooms test and production, each with a door. At “not a user in each account” two more badges get a cross. At “role” a coat hook at each door with a coat: “developer: all rights” at test, “reader: looks at tables” at production, and a second one, “admin: all rights”, behind glass. At “trust policy” the paper at the door says “leo may take this role”. The terminal below, title “practice (moto)”: ./roles.sh with its four lines. At “old user” an old badge “leo, all rights” inside the room production goes away.

1. How does Leo get into a room? He does not make a new user in each account.
2. He signs in one time, in one place. Then he takes a role in the account that he needs.
3. A role is a name with rights. A paper, its trust policy, names who may take it, also from outside.
4. In test, his role is developer, with all rights. There, a mistake hurts nobody.
5. In production, his role is reader. It can look at the tables, and change nothing.
6. For repairs, a third role waits: admin, with all rights in production.
7. The script makes them. And it deletes his old user, because this one still had all rights there.

### 16. Where am I now?

**Picture:** The terminal, title “practice (moto)”: aws sts get-caller-identity --profile test --query Arn --output text with arn:aws:sts::444455556666:assumed-role/developer/leo; at “number” the number gets a blue mark, and the room test lights up; at “role” developer/leo gets a mark. Then the same with --profile production: 123456789012, reader/leo, and the room production. At “prompt” a prompt comes large: a green word “test”, then a red word “production”. At “not a proof” the red word is a sticker that comes off, and the number below it stays.

1. Two rooms can look the same from inside. So before each change, Leo asks where he is.
2. The question is: aws sts get-caller-identity. In simple words: who am I?
3. A profile names a role and a region. Test answers with the number of its account, and developer.
4. The profile production answers with a different number, and with the role reader.
5. He also puts the name of the profile into his prompt: green for test, red for production.
6. The name is only a word on his laptop. The number comes from AWS, so the number is the proof.

### 17. The old script in the test account

**Picture:** The terminal, title “practice (moto)”, empty: export AWS_PROFILE=test, export AWS_REGION=eu-central-1 (red mark at “wrong word”). typed: ./shop-test.sh, with three lines “good” and no error line. Then ./size.sh production with “... reads in a second: 500”. At the right the square of step 11: a small table comes in test, Frankfurt; the live table stays 500, green. At the last sentence the two afternoons as two rows: “one account: 500 becomes 1” (red) and “two accounts: 500 stays 500” (green), with the same script beside both.

1. Now the test of the wall. Leo takes the profile test, and sets the wrong word again: Frankfurt.
2. He starts the old script. It has no new check, and nobody repaired it.
3. No error comes. The table is new, small and in the wrong region, but it is in his own room.
4. And the live table? Five hundred.
5. It is the same script, with the same mistake. Before, it hurt all customers.
6. Now it costs one small table that Leo must delete.

### 18. The wall has a door

**Picture:** The terminal, title “practice (moto)”, empty: export AWS_PROFILE=production, ./shop-test.sh with two short refusals (notes: AccessDeniedException at CreateTable and at UpdateTable) and three lines “NOT good”. The live table stays 500, green. Then the window is cleared: export AWS_PROFILE=production-admin, ./shop-test.sh with “Table already exists”, “the size was 500, now it is 1” and three times “good”. At “size one” the live table gets red. At the right the wall with its door: Leo in the coat “reader” stops, Leo in the coat “admin” walks through, the script in his hand.

1. What if he goes into production, and starts the script there?
2. As reader, he gets access denied. He cannot make a table, and he cannot change one.
3. But one evening, he repairs something as admin, and forgets to leave the role.
4. He starts the script in this window. The size was five hundred, now it is one.
5. The wall is good, but it has a door, and behind it, the admin can do everything.
6. Can Leo delete this role? No. On a bad night, somebody must be able to repair production.

### 19. A rule that the admin can delete

**Picture:** The badge admin with its paper “may do everything”. At “written no” a second paper, guard.json, comes: “may not change or delete a table”; the editor shows its lines 5 to 7. The terminal, title “practice (moto)”: aws iam put-role-policy ... guard.json (prints nothing), ./shop-test.sh with “(AccessDeniedException) ... UpdateTable”: green shield at the live table, 500. Then at “deletes” the line aws iam delete-role-policy ... (prints nothing), and the paper guard falls off the badge. ./shop-test.sh again: “the size was 500, now it is 1”. At the last sentence a sheet and a hand of the same colour: the badge admin holds its own rule.

1. Leo knows a cure for this: a written no. It wins against each yes.
2. He gives the role admin a second policy, guard: a file that says, do not change or delete a table.
3. He starts the script again. Access denied. The live table keeps its size.
4. But the admin has all rights in this account. So he can also delete the guard.
5. One command, no error, and the script makes the table small again.
6. Nobody has to be bad for this. A person in a hurry sees access denied, and removes the reason.
7. A rule that you can remove does not bind you. So it must hang where the admin has no hand.

### 20. The same rule, one floor higher

**Picture:** The room top above, the room production below, with the admin in it. The same paper guard.json goes from the badge up through the ceiling and hangs on the outside of the room, held from the room top. The terminal, title “practice (moto)”: RULE=$(aws organizations create-policy ...) and typed: aws organizations attach-policy --policy-id $RULE --target-id 123456789012 --profile top (both print nothing). At “same file” the words guard.json get a blue mark. At “service control policy” the name comes in blue, below it “SCP”. At the last sentence the admin reaches up, and his hand stops at the ceiling.

1. In the school, the rule came from the head. Here, the head is the top account.
2. Leo takes the same file, guard. Not one letter in it is new. Only its place is new.
3. With the first command, the top account stores the rule, and keeps its id in a variable.
4. With the second one, it hangs the rule on an account: the number of production.
5. A rule in this place is a service control policy, or SCP for short.
6. The admin in production cannot delete it, because it does not lie in his account.

### 21. A yes from above, and a yes from inside

**Picture:** Two sheets one above the other. Upper sheet “above: the rules”, lower sheet “inside: the policy of the role”. Three requests as columns: “look at a table”, “change a table”, “make a bucket”. Upper row: at “yes for everything” three times yes (small name “FullAWSAccess”); at “guard” the second one turns to no. Then the lower row for the admin: yes, yes, yes; the result below: yes, no, yes. At “reader” the lower row changes: yes, no, no; the result: yes, no, no. At “gives no right” the column “make a bucket” of the reader gets a mark: yes above, no inside, so no. At the last sentence the two sheets are held against the light, and only the places with two yes let light through.

1. How do rule and policy work together? Three requests: look at a table, change one, make a bucket.
2. Above, AWS starts with a yes for everything. The guard turns only the second one into a no.
3. The policy of the admin says yes to all three. The result is: yes, no, yes.
4. The policy of the reader says yes only to the first one. The result is: yes, no, no.
5. The rule above permits a bucket, and still the reader cannot make one.
6. So a rule above gives no right to anybody. It only says what is possible at all.
7. A request needs a yes from above, and a yes from inside. One no is the end.

### 22. Is the admin really refused?

**Picture:** At the left the terminal, title “practice (moto)”. typed: python3 answer.py admin dynamodb:UpdateTable. Output: “above:  no   (guard says no)”, “inside: yes  (admin says yes)”, “answer: no”. A small label stays beside it: “our sum”. At “does not obey” the cloud moto with a paper in a drawer. At the right a box, title “real AWS (from its documentation)”: “... is not authorized to perform: dynamodb:UpdateTable ... with an explicit deny in a service control policy”. At “explicit deny” the last line gets a blue mark. At “root user” the master key of the account stops at the same rule.

1. Here, the practice cloud has a limit. Moto stores a rule from above, but it does not obey it.
2. So Leo calculates. A small script reads both papers, and asks each one.
3. Above, the guard says no. Inside, the admin has a yes. The answer is no.
4. This is our sum, with the rules from the documentation. AWS did not answer here.
5. The real AWS refuses. The end of its text says: explicit deny in a service control policy.
6. This is also true for the root user of the account, the one who can do everything else there.

### 23. The pipeline needs a way through

**Picture:** The live table at the right. Two badges come with the same request “change the size”: “admin” and “pipeline”. At first the rule stops both, red at the pipeline. The terminal, title “practice (moto)”: python3 answer.py pipeline dynamodb:UpdateTable with “answer: no”. Then the editor with guard-but-pipeline.json: at “condition” its lines 8 to 10 come: "Condition": { "ArnNotLike": {"aws:PrincipalArn": "arn:aws:iam::*:role/pipeline"} }. Then aws organizations update-policy --policy-id $RULE --content file://guard-but-pipeline.json (answer: guard), and the first command again: “answer: yes”; and for admin: “answer: no”. At “pull request” a small page with two names stands in front of the pipeline, green.

1. One day, the shop grows, and the live table must get larger. Who may do this?
2. Leo wants only one way: a change in the code, a second person reads it, the pipeline does it.
3. The pipeline is a machine with a role. The rule is a no for everybody, so it stops this role.
4. He adds a condition: one more test in the sentence.
5. It says: this no counts for each role whose name is not pipeline.
6. He gives the new text to the rule, and calculates again. The pipeline gets a yes, the admin a no.

### 24. The way around the rule

**Picture:** The badge admin in front of the rule, and at the side the badge pipeline with the paper at its door “who may take it: GitHub”. At “changes this paper” the admin writes “admin” on it, takes the coat pipeline and walks through the gate: red line. The terminal, title “practice (moto)”: python3 answer.py admin iam:UpdateAssumeRolePolicy role/pipeline with “answer: yes”, red. Then the editor with live-rule.json: the second statement, lines 12 to 16: Deny, iam:*, arn:aws:iam::*:role/pipeline. Then aws organizations update-policy ... file://live-rule.json (answer: guard), and the same question: “above:  no”, “answer: no”, green. At the last sentence the terminal goes, and two cards come: “production leaves the family: no rule holds” (red), and “a second rule: no account may leave” (green).

1. Is the rule complete now? Leo looks for a way around it, as a person in a hurry does.
2. The rule trusts one name, pipeline. Who may take this role? A paper in production says it.
3. And the admin can change this paper. He writes his own role on it, and becomes the pipeline.
4. The sum says yes to this change. So the rule has a hole.
5. Leo adds a second sentence: nobody may change the role pipeline itself.
6. Now the answer is no. Each exception in a rule needs a guard of its own.
7. One way is left: the account leaves the family. A second rule from above forbids this too.

### 25. What is a group of accounts?

**Picture:** The room production with its rule on the outside. At “second shop” a new room comes beside it: “payments”, with no rule; it gets a red question mark. At “group” one frame closes around both rooms, with the name “live”; the rule goes from the one room to the frame. At “each account in it” a pale copy of the rule shows on both rooms. At “organizational unit” the name comes in blue, below it “OU”. The room test stays outside the frame, with no such rule. The terminal, title “practice (moto)”, one command after the other at “makes”, “moves” and “hangs”: LIVE=$(aws organizations create-organizational-unit ...), aws organizations move-account ..., aws organizations attach-policy --policy-id $RULE --target-id $LIVE --profile top (all print nothing; $ROOT is the id of the top of the family).

1. Next year, the payments of the shop get a live account of their own.
2. Now somebody must remember to hang the same rule there too. And one day, somebody forgets it.
3. So Leo makes a group, moves the live accounts into it, and hangs the rule on the group.
4. It counts for each account in it, and also for each one that comes later.
5. Such a group is an organizational unit, or OU for short.
6. The test account stays outside. There, Leo must be able to change and delete tables all day.

### 26. Who stands above the rule?

**Picture:** The room top, large, with the rule in its hand and the lines down to the group live. At “do not hold here” the rule stops at the floor of the room top; in it a person has all buttons free. At “shop” a table customers stands there for one moment, and gets a red cross; the room gets empty. At “two people” two badges come, and all others fade. At “second proof” a phone with a code. At “rare” a calendar with one mark in a month. At the last sentence the old wish “make the old account the top” comes as a card and gets a cross.

1. Somebody can still remove the rule: a person in the top account. This must be possible.
2. And the rules do not hold there. No service control policy binds the top account.
3. This is why no shop runs in it. A live table there has no protection from above.
4. So keep it almost empty. Two people can get in, with a second proof, and only for rare work.
5. Why two? If one person is ill, the other one can still change the rule.
6. And this is why Leo did not make the old account the top. The live shop stands in it.

### 27. Why the logs lie in another account

**Picture:** At the left the room production with the admin and a log as a long paper; one line large: “16:04  leo, admin  UpdateTable  customers  500 -> 1”. At “delete the log” the admin takes the paper off the wall, and an empty place stays, red. Then the paper moves out: at “one order” a line goes from the room top to all rooms, with the name “organization trail”; from each room, lines of the log go to the room logs, into a bucket. At “cannot stop it” the admin reaches for the line, and it stays. At “only read” Leo stands at the bucket with an eye, and no hand. A small note: “from the documentation; moto writes no log”.

1. After such an afternoon, the first question is: who did what, and when? The log knows it.
2. CloudTrail, the log service of AWS, writes a line for each change. But where does the log lie?
3. If it lies in production, the admin there can delete it. Then nobody knows what occurred.
4. It is the same reason as with the rule: the admin must not hold what watches the admin.
5. So the top account gives one order for all accounts: an organization trail.
6. The lines of all accounts go into one bucket, in the account logs.
7. In production, nobody can stop this trail. And in the account logs, only few people can get in.

### 28. All parts in one picture

**Picture:** One big picture with three fields. “Decide”: the room top, with the rule. “Work”: the group live with production, and test outside the group. “Keep”: the room logs. Each part comes at its word. Lines: the rule goes from top to live; the log lines go from all rooms to logs; Leo takes the role developer in test and reader in production; the pipeline goes to production. At “landing zone” a blue line closes around the full picture, and the name comes. At “guardrail” the rule gets its second name, in blue, with a small rail beside a road.

1. Look at the full picture. It has three fields: decide, work, and keep.
2. The top account decides. It makes accounts and hangs the rule, and no shop runs in it.
3. In the middle, people work: in test with all rights, and in production with few.
4. The account logs keeps what occurred, away from all who work.
5. In other companies, you hear two more names for this.
6. Such a prepared set of accounts is a landing zone: a new team lands there, and the walls stand.
7. And a rule from above is a guardrail. It does not drive for you. It keeps you on the road.

### 29. What does a small team need?

**Picture:** Three lines from top to bottom, each at its words. “You learn alone”: one room, a budget with a bell; green tick. “The first real customer”: at “day one” three rooms: top (empty), production, test, and one rule; at “logs” a fourth room, dashed: “when more than one person has admin rights”. “Many teams”: twenty rooms with groups, and a machine that makes rooms: “AWS Control Tower”. At “too much” this last line gets a grey cover beside a small team of three people. At the last sentence each room gets a small key and a small bill: “work for each room”.

1. Do you need all this on the first day? No.
2. You learn alone, with no real data. Then one account with a budget is enough.
3. The first real customer comes. Now take three: an empty top, production, and test.
4. Hang one rule above production. This is the work of one day.
5. Add the account logs when more than one person can be admin.
6. Ten groups, twenty accounts and a tool that makes them are too much for a team of three.
7. Each account needs somebody who looks at its people, its bill and its old things.

### 30. Dos and don’ts

**Picture:** Two columns, dos in green and don’ts in red, one line at each sentence, short: “test a rule on one empty account”, “ask for the account number”, “stop a script at the first error”; “no shop in the top account”, “no daily work as admin”, “no rule for each small thing”.

1. Some rules help you with each account.
2. Test a new rule on an empty account first, because it can also stop a thing that you need.
3. Let each script ask for the account number, because a name can lie, and this number cannot.
4. Let a script stop at an error that it does not know, because the next line makes it worse.
5. Do not run a shop in the top account, because no rule from above holds there.
6. Do not work as admin all day, because then each small mistake has all rights.
7. Do not write a rule above for each small thing, because soon nobody knows why a request fails.

### 31. The ship with walls, and your turn

**Picture:** The opening again: Leo at his desk, the script with three times “good”. The ship from the side, now with a wall between “test” and “production” and the line above production, green. At “hole” the small hole comes again in the part test: the water stays there. At “sign in” the phone page of the shop: “Hello, Anna”. At “Your turn” the terminal, large: aws sts get-caller-identity --query Account --output text with a line of twelve pale places. Below it two questions for the viewer: “1. Is this number test or production?” and “2. Where is the wall?”.

1. Think of this afternoon one last time. The script runs, and one word in the terminal is wrong.
2. Like a ship, the cloud now has walls. The small table is in test, and no customer feels it.
3. And if it runs as admin in production, the rule above says no.
4. Leo did not get more careful. The walls do this work for him.
5. Now it is your turn. Before your next command in the cloud, ask for the number of the account.
6. Is it test, or production? If one number is the answer for both, you found your next job.
