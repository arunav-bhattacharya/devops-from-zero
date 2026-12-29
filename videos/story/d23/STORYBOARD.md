# Pull requests and code review: storyboard

**Claim:** A change goes to main only through a pull request, after the checks and a second person looked at it.

**The idea:** Olivia changes the discount of an online bookshop and pushes the line 0.5 directly to main. The test reads the same line and stays green, and 180 orders go out at half the price. Two pilots with one list show the second look one time, in steps 5 and 6. After that, the story is only the work of the team: Olivia tries the new way with the same line, Tom finds it because the title and the line do not agree, she repairs it, and the correct discount becomes version 1.4.1.

| Real thing | In the story |
|---|---|
| The author of the change | The pilot who sets the switches |
| The reviewer | The second pilot, who looks at each switch |
| The pull request | The list that both of them read |
| The merge into main | The start of the aircraft |

## Where the comparison stops

1. The two pilots sit side by side and look at the same time. A reviewer often reads some hours later, so the pull request must say why the change is there. Step 6 says this.
2. Bookshop, the 180 orders, the team and the days are examples. The code is small: one file with one function. A real shop has a price for each country and each customer.
3. Each line of git and Python in a terminal comes from a real run with Git 2.56 and folders on one disk (redo/brief/runs/d23). The bare folder origin.git does the job of GitHub.
4. The two commands of gh, the refused push and the check on the joined commit also ran on GitHub, in a practice repository with one account (redo/brief/runs/d23/github). There, the numbers of the pull requests are different: 12 to 15 are examples. The approval and the answer “Request changes” need a second person, so their words are from the official documentation.
5. A reviewer does not find each mistake. Tom finds this one because the title and the line do not agree. So the film also adds a test with a real price (step 13).

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One line on a Friday |  | 43 s |
| 2 | The Friday of Olivia |  | 37 s |
| 3 | Why did the test stay green? |  | 32 s |
| 4 | Monday: undo it first |  | 33 s |
| 5 | One pilot alone | Cockpit | 23 s |
| 6 | Two pilots, one list | Cockpit | 36 s |
| 7 | What is a branch? |  | 40 s |
| 8 | What is a pull request? |  | 43 s |
| 9 | What is a diff? |  | 31 s |
| 10 | What is a check? |  | 37 s |
| 11 | What does a reviewer see? |  | 39 s |
| 12 | A comment that helps |  | 38 s |
| 13 | The repair on the same page |  | 35 s |
| 14 | What is CODEOWNERS? |  | 37 s |
| 15 | A rule on main |  | 35 s |
| 16 | What is a merge with squash? |  | 33 s |
| 17 | What is CI? |  | 32 s |
| 18 | Delivery and deployment |  | 31 s |
| 19 | What is a version? |  | 35 s |
| 20 | A tag: a name for one version |  | 33 s |
| 21 | Two green, one red |  | 43 s |
| 22 | When do you need it? |  | 29 s |
| 23 | Dos and don’ts |  | 38 s |
| 24 | That Friday again, and your turn |  | 41 s |

Total: about 14:12.

### 1. One line on a Friday

**Picture:** Olivia at her desk in the office with a laptop, daylight behind her (olivia-office). Her screen is the editor with prices.py: the line “DISCOUNT = 0” becomes “DISCOUNT = 0.5” at “one line”. At “directly” the terminal: git push, “d223b05..eda6352  main -> main”. At “fifty” the 0.5 turns red. At “half the price” the list of orders of the shop: “Book 20.00, paid 10.00”, three times, and the number 180. Signs: Expected “5 percent off” (green), Wrong “50 percent off” (red). Behind the scene, at “But the line”: a safe with two keyholes, from the front, straight and large. The door is the way into main. One key is turned, with the name Olivia. At “second person” the second keyhole lights up: it is empty, and the door is open all the same. Red: the empty keyhole, and the paper in the safe with “DISCOUNT = 0.5”. At the title the cure in green: two keys are turned, “author” and “reviewer”, and the paper says “DISCOUNT = 0.05”.

1. On Friday afternoon, you change one line in your online shop: a discount of five percent.
2. You send it directly to main, the branch that goes live, and you go home.
3. But the line says zero point five, and for the shop, this is fifty percent.
4. All weekend, one hundred and eighty orders go out at half the price.
5. No error comes: the number is correct for the program, and the test reads the same line.
6. And no second person looked at it.
7. A pull request is a page that asks for this second look, before a change goes into main.
8. In this video, you open a pull request, give a useful review, and mark a version.

### 2. The Friday of Olivia

**Picture:** Olivia at the left. The editor with the real prices.py (runs/d23/film.log). At “one line” the line DISCOUNT goes from 0 to 0.5. The terminal, one command at each word: python3 -m unittest, “Ran 1 test in 0.000s”, “OK” (green); git commit -am "5 percent off", “[main eda6352] 5 percent off”; git push, “d223b05..eda6352  main -> main”. At “machine” a path at the right: the branch main, a machine, the shop with customers; the commit eda6352 goes along it. At “ten euros” the terminal: python3 prices.py 20, “A book of 20.00 euros costs 10.00 euros.”, the 10.00 red, and a small 19.00 beside it in grey.

1. This was the Friday of Olivia, a developer at Bookshop, an online shop for books.
2. One file, prices.py, has all prices of the shop.
3. She changes one line: the discount goes from zero to zero point five.
4. Then she runs the test, and it is green.
5. She makes a commit with the text: five percent off.
6. And she pushes it to main, the branch that the full team shares.
7. At Bookshop, a machine brings each new commit on main to the customers, a few minutes later.
8. So a book of twenty euros costs ten euros, and not nineteen.

### 3. Why did the test stay green?

**Picture:** Two files beside each other. Left prices.py with the lines “DISCOUNT = 0.5” and “return round(price * (1 - DISCOUNT), 2)”. Right test_prices.py with “right = 20 * (1 - prices.DISCOUNT)” and “self.assertEqual(prices.to_pay(20), right)”. At “same line” an arrow goes from DISCOUNT = 0.5 to each of the two files. At “ten euros” a 10.00 falls out of each file, the two numbers meet, and a green tick comes. At “five percent” the commit text “5 percent off” stands above, with no arrow to the test; the green tick gets a red cross beside it.

1. Why did the test say nothing? Look at how it finds the right answer.
2. The shop calculates the price with one line, the discount.
3. And the test calculates its answer with the same line.
4. The line says one half, so both of them get ten euros, and they agree.
5. So this test compares the code with itself.
6. It does not know that the team wanted five percent.
7. This stood only in the text of the commit, and a test does not read it.

### 4. Monday: undo it first

**Picture:** The list of orders with the number 180 and “half the price” (red). The line of commits as points: d223b05 “Start the prices”, eda6352 “5 percent off” (red). At “git revert” the terminal: git revert --no-edit HEAD, “[main 139dbb2] Revert "5 percent off"”. At “new commit” a third point comes, 139dbb2, green; the red point stays. At “pushes” git push, “eda6352..139dbb2  main -> main”, then python3 prices.py 20, “A book of 20.00 euros costs 20.00 euros.” At “lost” the 180 stay red. At “still open” the safe of the opening, small, with the open door and the empty keyhole.

1. On Monday morning, Olivia sees the list of orders: one hundred and eighty at half the price.
2. First, she undoes the change. The command is git revert.
3. It makes a new commit that takes the last one back. No old commit goes away.
4. She pushes it, and a few minutes later, the book costs twenty euros again.
5. The shop is right, but the money of the weekend is lost.
6. And the way into main is still open. On another Friday, another wrong line can go the same way.

### 5. One pilot alone

**Picture:** Soft 3D: the cockpit of an aircraft on the ground, with a row of switches. One pilot sits at the left, and the seat at the right is empty. The hand goes along the switches, each one turns at “sets”. At “one of them” the third switch stands the wrong way, red. At “again” the head turns along the row, and the red switch gets no mark of the pilot. At “own mistake” a question mark over the empty seat.

1. Think of a pilot in an aircraft, a few minutes before the flight.
2. The pilot sets the switches for the start, one after the other. But one of them is wrong.
3. The pilot looks at all of them again, and does not see it.
4. Most people do not see their own mistake, because they see what they wanted to do.

### 6. Two pilots, one list

**Picture:** The same cockpit, now with two pilots and a list between them. At “reads” a mark goes down the list; at “looks” the second pilot turns to the switch, and the line gets a tick. At “third line” no tick comes, the switch lights up red. At “set it right” the switch turns, green tick. At “starts” the aircraft rolls. At “pull request” the list gets this name; at “reviewer” the second pilot gets this name. At “some hours later” a clock between the two seats. At “why” one line on the list lights up: “why?”.

1. For this reason, two pilots read one list together before each flight.
2. One pilot reads a line. The other one looks at the switch, and answers.
3. At the third line, the answer does not come, because this switch is wrong.
4. They set it right, and only then does the aircraft start.
5. The list is the pull request, and the second pilot is the reviewer.
6. One thing is different: two pilots sit side by side, but a reviewer often reads a few hours later.
7. So a pull request must also say why the change is there.

### 7. What is a branch?

**Picture:** Flat again. The line main with its three points. At “old wrong line” DISCOUNT = 0.5 on a card with the text “a trial”. At “branch” a second line goes up from 139dbb2, with the flag five-percent-off. The terminal, typed: git switch -c five-percent-off, “Switched to a new branch 'five-percent-off'”. At “commit” git commit -am "5 percent off", “[five-percent-off e148977] 5 percent off”, and the point e148977 comes on the new line. At “main still says” two small files: on the branch DISCOUNT = 0.5, on main DISCOUNT = 0 (green).

1. Back to the shop. The team wants the discount, but now a second person must look first.
2. On Tuesday, Olivia tries this new way with the old wrong line. Does it stop the line?
3. First, she needs a place for the change that is not main. This is a branch.
4. A branch is a line of work with a name of its own. Its commits do not change main.
5. She types git switch, the option c for create, and the name: five percent off.
6. Then she writes zero point five again, and makes a commit. Main still says zero.
7. The lesson Branches and a safe push explains branches in full.

### 8. What is a pull request?

**Picture:** Her laptop at the left, GitHub (its sign) at the right. The terminal: git push -u origin five-percent-off, “ * [new branch]      five-percent-off -> five-percent-off”, and the branch goes up to GitHub. At “tool” the lines of git push go away. typed: gh pr create --fill. Its two lines: at “title” “Creating pull request for five-percent-off into main ...”, at “page” the address “https://github.com/.../shop/pull/12”. At “title” the text of the commit goes into the page. At “page” the page of the pull request, large: the title “5 percent off”, the number #12, the green sign “Open”, the line “olivia wants to merge 1 commit into main from five-percent-off”, the tabs Conversation, Commits, Checks, Files changed. At “nothing” the flag of main stays, and the shop still says 20.00. At “Tom” his name comes at “Reviewers”.

1. Now the branch is only on her laptop. How does another person see it?
2. Olivia pushes the branch to GitHub, the place with the shared copy of the project.
3. Then she types gh pr create. The tool gh is GitHub for the terminal.
4. The option fill takes the title from her commit: five percent off.
5. GitHub makes a page with this title and a question: can this branch go into main?
6. This page is a pull request. This one gets the number twelve.
7. At this moment, nothing goes into main. The branch waits, and the shop does not change.
8. On the page, Olivia chooses a reviewer, the person who must look. It is her colleague Tom.

### 9. What is a diff?

**Picture:** The page of the pull request, tab “Files changed”. The file prices.py with the real diff: “-DISCOUNT = 0” red, “+DISCOUNT = 0.5” green, some grey lines around them. At “minus” a mark on the red line, at “plus” on the green one. At “thirteen” the full file stands beside it, 13 grey lines, and only one has a colour. At “by hand” two full folders beside each other with a question mark.

1. The page has a tab with the name Files changed. It shows the diff.
2. A diff is the list of the lines that this branch changes, and nothing else.
3. A red line with a minus goes away. A green line with a plus comes in.
4. In our case, discount zero goes away, and discount zero point five comes in.
5. The file has thirteen lines, but the reviewer reads only this change.
6. Without a diff, a reviewer must compare two full projects by hand.

### 10. What is a check?

**Picture:** A machine (a rack with the name “check”) beside the page. At “joins” the branch and main run together into a point with a dashed edge, “branch + main”. At “runs the tests” the machine shows python3 -m unittest, “Ran 1 test in 0.000s”, “OK”. At “bottom” the foot of the page: a green tick with “tests”; beside the page the two possible answers, a green tick and a red cross. At “although” the line DISCOUNT = 0.5 red beside the green tick. At “same line” the arrow of step 3, small: the test reads DISCOUNT.

1. First, a machine looks at the pull request. This is a check.
2. GitHub joins the branch with main, only for a trial, and a machine runs the tests on the result.
3. So it tests the code as it is after the merge.
4. The answer stands at the bottom of the page: a green tick, or a red cross.
5. In our case, the tick is green, although the line is wrong.
6. A check knows only the tests that a person wrote, and this test reads the same line.
7. The lesson Your first GitHub Actions workflow builds such a check.

### 11. What does a reviewer see?

**Picture:** Tom with a laptop; his screen is the page of pull request 12. At “title” the title “5 percent off” gets a blue mark. At “line” the green line “+DISCOUNT = 0.5” gets a mark, and beside it “1 - 0.5 = 0.5”, then “one half”. At “do not say the same” the two marks turn red, with a line between them: 5 percent and 50 percent. At “does not read the title” the machine of step 10, small, with the title outside of it. At “try” the terminal of Tom: python3 prices.py 20, “A book of 20.00 euros costs 10.00 euros.”, 10.00 red.

1. Now Tom opens the page. He was not in the office on Friday, and nobody told him about the line.
2. He reads the title first: five percent off. So he knows what the change must do.
3. Then he reads the line. One minus zero point five is one half.
4. The title and the line do not say the same.
5. The check did not find this, because it does not read the title.
6. Tom also tries it with a real price: a book of twenty euros costs ten euros.
7. He does not know more than Olivia. But he reads what the line says, not what she wanted.

### 12. A comment that helps

**Picture:** The tab “Files changed”. At “clicks” a comment field opens under the line +DISCOUNT = 0.5. At “This is wrong” these words stand in it, and get a red cross. At “asks” they go away, and the real comment comes: “The title says 5 percent. Is 0.5 not 50 percent?” with a green tick. At “place” a mark on the line, at “sees” on the first sentence, at “question” on the second one. At “three” the menu “Review changes” with three rows: Comment, Approve, Request changes, each one lights up at its word. The last one stays marked, and the page shows “Changes requested”.

1. How does Tom say it? He clicks the line in the diff, and writes a comment there.
2. The words, this is wrong, do not help. Olivia does not know what is wrong, or why.
3. So he asks: the title says five percent. Is zero point five not fifty percent?
4. A good comment stands at the line, says what the reader sees, and asks a question.
5. At the end, Tom sends his review with one of three answers.
6. Comment means: I say something. Approve means: for me, this can go into main.
7. Request changes means: please repair this first. Tom takes this one.

### 13. The repair on the same page

**Picture:** The editor of Olivia: DISCOUNT = 0.5 becomes DISCOUNT = 0.05 (green). At “second test” test_prices.py gets the lines “def test_book_of_20_euros(self):” and “self.assertEqual(prices.to_pay(20), 19)”. At “With the old line” this test in red: “AssertionError: 10.0 != 19”; then green again. The terminal: git commit -am "Use 0.05 for 5 percent", “[five-percent-off 1284334] Use 0.05 for 5 percent”; git push, “e148977..1284334  five-percent-off -> five-percent-off”. At “same page” the page of number 12 gets a second commit in its list. At “again” the check: “Ran 2 tests”, “OK”.

1. Olivia reads the comment, and changes the line to zero point zero five.
2. But a tired reviewer can miss such a line one day. So she also writes a second test.
3. This test has a real price: a book of twenty euros costs nineteen euros.
4. With the old line, it is red, because the shop says ten euros.
5. She makes a commit, and pushes it to the same branch.
6. She needs no new pull request. The same page shows the new commit.
7. The check runs again, now with two tests, and both are green.

### 14. What is CODEOWNERS?

**Picture:** The editor with the file .github/CODEOWNERS: “# prices.py goes to the people who know the prices”, “/prices.py  @bookshop/prices”. At “place” a mark on /prices.py, at “people” on @bookshop/prices. At “asks this team” a new pull request with prices.py; an arrow goes from it through the line of the file to the team, two people, with the word “review requested”. At “different file” a pull request with README.md goes past the line, and nobody lights up. At “Without” the file gets grey, and the pull request with prices.py goes to a person with a question mark (red).

1. This time, Olivia knew whom to ask. But a new colleague does not know it.
2. GitHub can ask the right people by itself. It needs one file, with the name CODEOWNERS.
3. Each line has a place in the project, and the people who look after it.
4. Our line says: the file prices.py belongs to the team prices.
5. Now each pull request that changes prices.py asks this team for a review.
6. A change of a different file asks nobody, because no line names it.
7. Without this file, a new price can go to a reviewer who does not know the prices.

### 15. A rule on main

**Picture:** The safe of the opening, large, with the door “main”. At “still” a small arrow goes from the laptop of Olivia directly into main, red. At “rule” the settings page of GitHub with the title “Ruleset” and two rows, each with a tick at its word: “Require a pull request before merging”, “Required approvals: 1”. At “refuses” the arrow stops at the door: git push and the red line “! [remote rejected] main -> main”, and under it “(push declined due to repository rule ...)”. At “her own” the button Approve is grey for Olivia. At “second key” the second keyhole lights up blue and waits for Tom.

1. One hole is left: Olivia can still push directly to main, as on that Friday.
2. So the team sets a rule on main, in the settings of the project at GitHub.
3. A change comes in only through a pull request, and one person must approve it.
4. Now GitHub refuses each direct push to main.
5. And Olivia cannot approve her own pull request. GitHub does not allow it.
6. So the second key always belongs to a second person.
7. The lesson A CI pipeline that people wait for sets such a rule, step by step.

### 16. What is a merge with squash?

**Picture:** The page of number 12: at “approve” Tom clicks Approve, and the sign “Approved” comes, green, beside the green check. The two keys of the safe turn. The lines of commits: main with 139dbb2, the branch with e148977 and 1284334. typed: gh pr merge --squash --delete-branch. Its lines: at “one” “✓ Squashed and merged pull request bookshop/shop#12 ...”, at “takes” “✓ Deleted local branch five-percent-off ...” and “✓ Deleted remote branch five-percent-off”. At “one commit” the two points of the branch go together into one new point on main: d7ac17f “5 percent off (#12)”. At “old branch” the branch and its flag go away. At “nineteen” the shop: python3 prices.py 20, “A book of 20.00 euros costs 19.00 euros.”, green.

1. Tom looks at the page again: the line is right, and both tests are green. He clicks Approve.
2. Now Olivia can merge. This means that the change goes into main.
3. The branch has two commits, the wrong line and its repair. Later, nobody needs both.
4. She types gh pr merge with two options. Squash makes one commit of the two.
5. The option delete branch takes the old branch away, because its work is now in main.
6. A few minutes later, the book costs nineteen euros. This is five percent off.

### 17. What is CI?

**Picture:** One long path from the left to the right, used in the next step too: branch, pull request, check, review, main. Three people send small points along it, each point gets a tick at the check. At “integration” the points of the three people come together on main. At “each day” a week with many small points; before it, grey, a month with one large block. At “twenty lines” a small page with a lens on one line, green. At “two thousand” a page of long length, and the lens slides over it, red. At “cause” one red point among green ones.

1. This path has a name that you hear in many teams: CI, or continuous integration.
2. Integration means that the work of all people comes together in main.
3. Continuous means that this occurs with each small change, many times in a week.
4. And a machine tests each change on its way.
5. Why small? In twenty lines, a reviewer finds a mistake.
6. In two thousand lines, nobody reads with care.
7. And when a test turns red, only one small change can be the cause.

### 18. Delivery and deployment

**Picture:** The path of the step before, now longer: after main comes “ready”, a door, and “customers”. Two rows, one under the other. Upper row, at “delivery”: a point waits at “ready”, and a hand opens the door at “person decides”. Lower row, at “deployment”: the same path with no hand, the point goes directly to the customers. At “Bookshop” the sign of the shop stands at the lower row, and the point “0.5” of the Friday goes through it, red. At “last stop” the check and the review light up blue.

1. And after main? Two words sound almost the same: delivery and deployment.
2. With continuous delivery, each change on main is ready for the customers.
3. But a person decides when it goes live, for example with one click.
4. With continuous deployment, each change on main goes live, and nobody clicks.
5. Bookshop works in this second way, so the wrong line was live after a few minutes.
6. This way is good. But then the check and the review are the last stop before the customer.

### 19. What is a version?

**Picture:** The line of main with its four points. At “which state” a question mark over them. At “version” the number 1.4.0 comes large, in three parts. A label flies to eda6352: v1.4.0 (red line under it: 0.5). At “last number” the 0 gets a mark, “a repair”; at “middle” the 4, “something new”; at “first” the 1, “something old stops”. At “one point four point one” the last part goes from 0 to 1.

1. A colleague asks: which state of the shop had the wrong price?
2. For this, a state of the project gets a name with three numbers. This is a version.
3. The version of Friday was one point four point zero. It brought the discount.
4. The last number goes up for a repair. The middle one goes up when something new comes in.
5. The first one goes up when something old stops, so that other people must change their work.
6. The correct discount is a repair. So the new version is one point four point one.

### 20. A tag: a name for one version

**Picture:** The line of main with the flag “main” on d7ac17f. At “tag” a label with a pin, not a flag. At “moves” the flag main goes one step on to a grey point and back; at “stays” the pin v1.4.0 on eda6352 does not move. The terminal: git pull, “Already up to date.”, git tag -a v1.4.1 -m "Repair the discount"; the pin v1.4.1 goes into d7ac17f. At “by its name” git push origin v1.4.1, “ * [new tag]         v1.4.1 -> v1.4.1”. At “between” git diff v1.4.0 v1.4.1 -- prices.py, only the two lines “-DISCOUNT = 0.5” and “+DISCOUNT = 0.05”.

1. How does a version come into Git? With a tag: a name that stays at one commit.
2. A branch moves forward with each new commit. A tag stays where it is.
3. Olivia gets the newest main, and types git tag, the name, and a short message.
4. A normal push does not send a tag. So she pushes it by its name.
5. Now each person finds this state, also after one year.
6. Git also shows what changed between two versions: zero point five is now zero point zero five.

### 21. Two green, one red

**Picture:** Two pull requests beside each other, #14 of Tom and #15 of Olivia, each with a green tick. At “clear name” the file prices.py of Tom: to_pay becomes price_to_pay. At “cart” the file cart.py of Olivia with “prices.to_pay(book)”, marked. At “different files” the two pages lie over each other and do not touch. At “Both” the two go into main, one after the other. At “red” the terminal: python3 -m unittest, “AttributeError: module 'prices' has no attribute 'to_pay'”, “FAILED (errors=1)”. At “morning” main as it was, with two dashed test points, one for each branch. At “on main too” a check behind main, blue; at “rule” the row “Require branches to be up to date before merging” with a tick.

1. One trap is left. A few days later, two pull requests are open, and both are green.
2. Tom gives a function in prices.py a clear name.
3. Olivia writes a cart for more than one book, and her code calls the function by its old name.
4. The two branches change different files, so Git finds no conflict.
5. Both go into main. Then the test of the cart is red, because the old name is gone.
6. Each branch was good with the main of that morning, but nobody tested the two together.
7. So run the checks on main too, after each merge.
8. And a rule can ask for more: a branch must have the newest main before it goes in.

### 22. When do you need it?

**Picture:** Three rows, one after the other, with the path at the right. “Alone, no users”: branch, check, main. “Alone, with users”: branch, pull request, check, and one person who reads the own page. “A team, or customers who pay”: the full path with check, second person and the rule on main. At “cannot approve” in the first row the rule with “1 approval” and a red cross.

1. Do you need all this for each project? Three cases help you.
2. You work alone, and nobody uses the project. Then a branch and the checks are enough.
3. A rule with one approval is wrong here, because you cannot approve your own work.
4. You work alone, but people use it? Open a pull request, and read your own diff.
5. You work in a team, or customers pay? Then use the check, the second person, and the rule.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason, each at its sentence.

1. Some rules make a review useful.
2. Keep a change small, because a person reads twenty lines with care, but not two thousand.
3. Say why the change is there, because the reviewer often reads it a few hours later.
4. Ask a question at the line, because the author knows things that you do not know.
5. Do not push to main, because then the customer is the first person who sees the change.
6. Do not approve a page that you did not read, because all others trust your name.
7. Do not trust a green check alone, because it knows only the tests that a person wrote.

### 24. That Friday again, and your turn

**Picture:** The office of the opening, Olivia at her laptop, daylight. The page of the pull request: DISCOUNT = 0.5, the check green; main does not move. At “question” the comment of Tom. At “repair” the line DISCOUNT = 0.05 and “Approved”. At “weekend” the list of orders: “Book 20.00, paid 19.00”, three times, 180, green. Then the safe of the opening, small, with its two keys, green. Below two steps for the viewer: “1. Open one pull request” and “2. Read your own diff before you merge”.

1. Look at that Friday one more time, now with the new way.
2. Olivia writes zero point five, and pushes a branch. Main does not move.
3. The check is green, but Tom reads the title and the line, and asks one question.
4. Olivia makes the repair, Tom approves it, and the right line goes into main.
5. All weekend, one hundred and eighty orders go out with five percent off.
6. A change goes to main only through a pull request, after the checks and a second person.
7. Now open one pull request in your own project, also when you work alone.
8. And read your own diff on the page before you merge.
