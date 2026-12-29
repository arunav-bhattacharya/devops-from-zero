# Branches and a safe push: storyboard

**Claim:** Fetch first, join the work, and never overwrite a shared branch that you did not look at.

**The idea:** Tom and Nina write the gift cards of an online bookshop on one shared branch. Tom answers a refused push with force, and two commits of Nina leave the branch: the rule “one card, one payment” and its test. Two people with one travel plan show merge, conflict and force one time, in steps 3 and 4. After that, the story is only the work of the two: the commits come back from the laptop of Nina, Tom joins them, cleans a branch of his own, and learns to push with a lease.

| Real thing | In the story |
|---|---|
| The shared branch | The plan on the kitchen wall |
| A branch of your own | Your copy at home |
| Merge | Both changes go into one new plan |
| A conflict | Both changed the same line: Tuesday |
| A push with force | A copy hangs over the plan on the wall, and nobody read the plan |

## Where the comparison stops

1. Two people talk about Tuesday. Git only stops and shows both lines, and a person decides. Step 4 says this.
2. Bookshop, the customer, the twenty euros and the days are examples. The code is small: it keeps the cards in a list in memory. A real shop keeps them in a database.
3. Each terminal line comes from a real run with Git 2.56 and three folders on one disk (redo/brief/runs/d09). The bare folder origin.git does the job of GitHub. The push to GitHub shows a different address and some lines more.
4. The commits of Nina are away from the shared branch, not destroyed. They were on her laptop, and the shared repository also kept them for some time with no name.
5. Many teams protect the shared branch, and then GitHub refuses the push with force of the opening. Step 23 says this.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The push that took two days |  | 45 s |
| 2 | Two commits that Tom did not know |  | 45 s |
| 3 | One travel plan, two copies |  | 31 s |
| 4 | The copy over the plan |  | 32 s |
| 5 | What is a branch? |  | 37 s |
| 6 | What is a remote? |  | 37 s |
| 7 | The rescue from the other laptop |  | 39 s |
| 8 | What is fetch? |  | 37 s |
| 9 | What is a merge? |  | 38 s |
| 10 | What is a conflict? |  | 34 s |
| 11 | One line from two people |  | 35 s |
| 12 | The normal push |  | 32 s |
| 13 | A branch of his own |  | 33 s |
| 14 | What is a rebase? |  | 44 s |
| 15 | Three commits become one |  | 39 s |
| 16 | New numbers |  | 38 s |
| 17 | What does force do? |  | 28 s |
| 18 | What is a lease? |  | 35 s |
| 19 | Look, take, push |  | 31 s |
| 20 | A fetch that nobody read |  | 28 s |
| 21 | Into the shared branch |  | 29 s |
| 22 | When is one branch enough? |  | 33 s |
| 23 | Dos and don’ts |  | 35 s |
| 24 | Monday again, and your turn |  | 44 s |

Total: about 14:20.

### 1. The push that took two days

**Picture:** Tom at his desk at home in the morning (tom-office). His screen is a dark terminal in the folder tom. At “refuses”: git push with “! [rejected] gift-cards -> gift-cards (fetch first)”. At “force”: git push --force with “+ df68047...4086691 gift-cards -> gift-cards (forced update)”. At “green” the line “Ran 2 tests, OK”. At “customer” the page of the shop: the gift card BOOK-20 pays 20 euros, and at “two times” it pays 20 euros again (red). Signs: Expected “A card works once” (green), Wrong “The card pays twice” (red). Behind the scene, at “took”: a railway switch from above, straight and large. The track of Tom leads into the station “shared branch”. Red: a wagon with the name “Nina, 2 days” stands beside the track. At the title the cure in green: both wagons stand on one track, one behind the other, and the switch has a small lock with the word “lease”.

1. On Monday morning, Git refuses your push. So you push with force, and Git takes it.
2. All tests are green, and at noon the new gift cards of your bookshop go live.
3. Then a customer pays two times with the same card, and the shop loses the money.
4. Your colleague Nina wrote a rule against this: one card, one payment.
5. But your push took two days of her work away from the shared branch.
6. Her test left together with her rule, so nothing was red. And Nina does not work on Monday.
7. A safe push looks first: it never removes a commit that you did not see.
8. In this video, you join two branches, solve a conflict, and push with no damage to others.

### 2. Two commits that Tom did not know

**Picture:** Two lines of commits from the left to the right, as round points with their numbers. The base 0790545 “Add the gift cards” in the middle, at “together”. At “Thursday” the two commits of Nina in purple, with the label “origin”: ca5e1be “One card, one payment”, df68047 “Test: a card pays one time”. At “one commit” the commit of Tom in teal, with the label “laptop of Tom”: 4086691 “The price is never below zero”. At “refused” the terminal of Tom: git push, “! [rejected] gift-cards -> gift-cards (fetch first)”, the words “fetch first” marked. At “force” git push --force and “+ df68047...4086691 (forced update)”. At “laptop” the line at origin becomes the line of Tom, and the two purple points fall away from it (red). At “test run”: python3 -m unittest, “Ran 2 tests”, “OK”; beside it a counter 2 with a small red mark, and the number 3 in grey.

1. This was the Monday of Tom, a developer at Bookshop, an online shop for books.
2. He and Nina write the gift cards together, and both push to one shared branch, gift-cards.
3. On Thursday and Friday, Nina pushed two commits: the rule, and a test for it.
4. Tom had one new commit on his laptop, and he did not know the two of Nina.
5. So Git refused his push, and it gave the reason: fetch first.
6. Tom did not read this line. He pushed again, now with the option force.
7. The answer is one normal line, forced update. The shared branch is now the same as his laptop.
8. And the test run says: two tests, all good. With the test of Nina, the number is three.

### 3. One travel plan, two copies

**Picture:** Soft 3D: a kitchen with a travel plan on the wall, a large sheet with seven lines, one for each day. Two people take a copy each and leave to the left and to the right. In each home a table with the copy. At “museum” a line appears on the left copy at Monday. At “boat” a line appears on the right copy at Friday. At “one new plan” the two copies come back, and the new plan on the wall has both lines, green. At “Tuesday” this line on the wall gets two texts, “beach” and “market”, and a red mark. At “decide” the two people stand in front of it.

1. Think of two people who plan one journey. The plan hangs on the kitchen wall.
2. Each one takes a copy home, and changes it there.
3. One writes a museum into Monday. The other one writes a boat trip into Friday.
4. Later, both changes go into one new plan. This is a merge.
5. But both of them also changed Tuesday: one wrote beach, and the other one wrote market.
6. Two different texts for the same line: this is a conflict, and somebody must decide.

### 4. The copy over the plan

**Picture:** The same kitchen. The plan on the wall has the boat trip (Friday). At “hurry” the left person hangs the own copy over the plan, and the boat trip is covered: red mark on Friday. At “not destroyed” the view goes to the right home: the copy with the boat trip lies on the table, green. At “talk” the two people speak at the wall. At “Git” the wall is a file with the two lines beside each other. At “person” Tom stands in front of it.

1. What if one of them is in a hurry, and only hangs a copy over the plan on the wall?
2. Nobody read the plan under it, so the boat trip is not on the wall any more.
3. This is a push with force.
4. But the boat trip is not destroyed. It is still on the copy in the other home.
5. One thing is different: two people talk about Tuesday. Git only stops, and shows both lines.
6. Then a person decides. In our story, this person is Tom.

### 5. What is a branch?

**Picture:** Flat again. The line of commits from step 2. At “same” one point, 0790545. At “each one” the teal point 4086691 goes up to the right, and the purple points ca5e1be and df68047 go down to the right, one after the other. At “branch” each line gets a soft colour. At “name” a flag with the name gift-cards stands on the last point. At “new commit” a point comes, and the flag moves to it. At “command” the terminal of Tom: git branch -v, two lines: “* gift-cards 4086691 The price is never below zero”, “ main cf60dbb Start the checkout”. At “Without” both people push half a feature onto one line: a red mark, one of them waits.

1. Back to the real work. On Wednesday, Tom and Nina had the same last commit.
2. Then each of them added commits, and from there, the work has two lines.
3. Such a line is a branch. Two people can work, and nobody waits for the other one.
4. A branch is very small: it is a name that points at one commit.
5. With each new commit, the name moves one step forward.
6. The command git branch, with the option v, shows each name and its commit.
7. Without branches, the unfinished work of one person is in the way of all others.

### 6. What is a remote?

**Picture:** One big picture with three places, used until step 21: the laptop of Tom at the left, origin at the top in the middle (a rack with the GitHub sign and the word “origin”), the laptop of Nina at the right. In each place a small line of commits with the flag gift-cards. At “Push” an arrow goes up from the laptop of Tom, at “Fetch” an arrow comes down. At “three places” the three flags light up. At “alone” one flag moves and the two others stay. At “Monday” the flag at origin jumps from df68047 to 4086691 (red), and at “Nina” her laptop gets a green mark: her two commits are there.

1. How does a commit get from one laptop to the other one?
2. The team has a shared copy of the repository, for example at GitHub.
3. A copy in another place is a remote. The usual name of this remote is origin.
4. Push sends commits from a laptop to origin. Fetch gets commits from origin.
5. So the branch gift-cards is in three places: at origin, and on two laptops.
6. Each of these three names moves alone, so they can point at different commits.
7. On Monday, the force moved only the name at origin. The laptop of Nina did not change.

### 7. The rescue from the other laptop

**Picture:** The big picture, the camera goes to the laptop of Nina. At “git log” her terminal: git log --oneline -3, output “df68047 Test: a card pays one time”, “ca5e1be One card, one payment”, “0790545 Add the gift cards”; the first two green. At “force” a greyed arrow with a red cross: the commit of Tom falls away. At “git switch” the command git switch -c one-payment with “Switched to a new branch 'one-payment'”, and a second flag, one-payment, on df68047. At “pushes” git push -u origin one-payment with “* [new branch] one-payment -> one-payment”. The two purple points go up to origin under the new flag, green. The flag gift-cards of Tom at origin does not move.

1. On Monday afternoon, the team takes the gift cards off the shop. On Tuesday, Nina is back.
2. She looks at her branch with git log, and her two commits are still there.
3. Does she push with force too? No, because then the commit of Tom is gone.
4. She gives her work a branch of its own. The command is git switch, with the option c for create.
5. The new name, one-payment, points at her last commit.
6. Then she pushes this branch to origin. The option u connects the two names for later.
7. Git answers: new branch. Her two commits are safe, and Tom loses nothing.

### 8. What is fetch?

**Picture:** The big picture, the camera goes to the laptop of Tom. typed: git fetch. Output: “From ../origin”, “ * [new branch] one-payment -> origin/one-payment”. Two purple points come down from origin into the repository of Tom and get a flag with a dashed edge, “origin/one-payment”. At “no file” the folder of Tom with its files stays the same, with a green tick; his flag gift-cards does not move. At “note” the dashed flag gets the text “last seen”. At “two dots” typed: git log --oneline HEAD..origin/one-payment. Output: “df68047 Test: a card pays one time”, “ca5e1be One card, one payment”.

1. Now the two commits are at origin, but Tom does not have them.
2. He types git fetch. It asks origin for news, and downloads each new commit.
3. It changes no file of Tom, and it does not move his own branch.
4. Git puts the news under names that begin with origin, for example origin/one-payment.
5. Such a name is a note: at the last fetch, the branch was here.
6. Then Tom reads the news with git log and two dots. What does origin have that he does not have?
7. Two commits: one card, one payment, and the test for it.

### 9. What is a merge?

**Picture:** The lines of commits, large. At “last commit” the point 0790545 lights up with the label “both have it”. At “compares” two arrows go from it: one to 4086691, one to df68047. At “only one side” the file test_one_payment.py, purple, goes into the result with a green tick. At “two parents” a new point comes at the right with a line to each of the two ends, still with a dashed edge. At “types” the terminal of Tom: git merge origin/one-payment, no output yet.

1. Tom wants both: his own line, and the two commits of Nina.
2. A merge joins two branches. First, Git looks for the last commit that both of them have.
3. In our case, this is the commit of Wednesday: add the gift cards.
4. Then Git compares each side with it. What did Tom change, and what did Nina change?
5. A change from only one side goes in, with no question. The test of Nina is such a change.
6. The result is a commit with two parents, because it stands at the end of both lines.
7. Tom types git merge, and the name origin/one-payment.

### 10. What is a conflict?

**Picture:** The terminal: git merge origin/one-payment, output “Auto-merging giftcard.py”, “CONFLICT (content): Merge conflict in giftcard.py”, “Automatic merge failed; fix conflicts and then commit the result.” The word CONFLICT red. At “same line” the three versions of the line, one under the other: base “rest = price - cards[code]”, Tom in teal “rest = max(price - cards[code], 0)”, Nina in purple “rest = price - cards.pop(code, 0)”. At “below zero” max(…, 0) has a mark; at “out of the list” cards.pop has a mark. At “marks” the editor with giftcard.py: “<<<<<<< HEAD”, the line of Tom, “=======”, the line of Nina, “>>>>>>> origin/one-payment”.

1. But this time, Git stops with the word conflict.
2. Tom and Nina changed the same line, each in a different way. It calculates the rest to pay.
3. Tom wrote: the rest is never below zero, even when a book costs less than the card.
4. Nina wrote: take the card out of the list, so it pays only one time.
5. Git does not know which line is right. So it writes both into the file, with marks.
6. Above the equal signs is the line of Tom. Below them is the line of Nina.

### 11. One line from two people

**Picture:** The editor with the marks. At “one new line” the line “rest = max(price - cards.pop(code, 0), 0)” is written between them: max( … , 0) teal, cards.pop(code, 0) purple. At “removes” the three mark lines and the two old lines go away. At “tests” the terminal: python3 -m unittest, “Ran 3 tests”, “OK”, green, and the counter goes from 2 to 3. At “git add” git add giftcard.py. At “git commit” git commit -m "Merge the rule of Nina" with “[gift-cards 1946066] Merge the rule of Nina”; the dashed point of step 9 becomes solid, with the number 1946066 and two lines to its parents.

1. Tom does not choose one side. He reads both lines, and both are right.
2. So he writes one new line: take the card out of the list, and never go below zero.
3. Then he removes the old lines and the three marks.
4. Git compares text. It does not know the sense, so Tom runs the tests before he goes on.
5. Three tests, all good. The test of Nina is back.
6. With git add, he tells Git that the conflict in this file is solved.
7. And git commit makes the commit with the two parents.

### 12. The normal push

**Picture:** The big picture. The terminal of Tom: git push, output “4086691..1946066 gift-cards -> gift-cards”. At “question” origin shows a question mark at its last point 4086691. At “part” this point lights up inside the new line of Tom, green tick. The flag at origin moves forward to 1946066, and the purple points stand at origin again. At “Monday” the picture of step 2 comes for a moment, small: the last point of origin, df68047, is not in the line of Tom, red. At “back” the rule and the test, green, at origin.

1. Now Tom types git push, with no force.
2. A normal push has one question: is the last commit of origin also a part of your line?
3. This time, it is. So nothing gets lost, and origin takes the new commits.
4. On Monday, the answer was no. The refused push was a help, not a fault.
5. Now the rule of Nina is on the shared branch again, together with the work of Tom.
6. Many teams merge and push like this each day, and they never need force.

### 13. A branch of his own

**Picture:** The shop on a phone: a used gift card and an empty field, at “see” the text “This card is empty.” The terminal of Tom: git switch -c card-message with “Switched to a new branch 'card-message'”. At “three small” three teal points with the names “Show what is on a card”, “wip”, “Fix a typo” (395ffff, b8c0ba0, c361b1e). At “pushes” git push -u origin card-message, “* [new branch] card-message -> card-message”; the three points go to origin. At “Nina” a purple point 5d19bd3 “Add a card of 50 euros” comes at origin on gift-cards. At “fetches” git fetch, then git log --oneline HEAD..origin/gift-cards with “5d19bd3 Add a card of 50 euros”.

1. One thing is missing: a customer must see when a card is empty.
2. Tom makes a branch of his own with git switch: card-message.
3. He makes three small commits. The name of the second one is only wip, for work in progress.
4. The third one repairs a typo. Then he pushes the branch, so that Nina can read it.
5. In the same hour, Nina pushes a commit to gift-cards: a card of fifty euros.
6. Tom fetches and reads the news. Now his branch is one commit behind the shared one.

### 14. What is a rebase?

**Picture:** The lines, large: 1946066, from there the purple 5d19bd3 below (gift-cards) and the three teal points above (card-message). At “takes” the three teal points lift off. At “start” the line where they begin moves to 5d19bd3. At “one after the other” three new teal points are written on top, one by one; the old ones stay as grey shadows. At “types” the terminal: git rebase origin/gift-cards, “Successfully rebased and updated refs/heads/card-message.” At “straight” git log --oneline --graph -5: “* a08a62e Fix a typo”, “* 554770d wip”, “* 1df9170 Show what is on a card”, “* 5d19bd3 Add a card of 50 euros”. Then beside it, small, the same with a merge: two lines and one more point. At “straight line” the row of five commits, large. At “one by one” a mark goes back from the newest one: test red, red, then green. The first red commit brought the fault.

1. Tom can merge again. But for a branch of his own, he has a second way: a rebase.
2. A rebase takes his three commits off, and looks for the newest commit of gift-cards.
3. Then it writes his commits again on top of it, one after the other.
4. He types git rebase, and the name origin/gift-cards.
5. Now the history is one straight line: the new card of Nina, then his three commits.
6. With a merge, the history has two lines, and one more commit that joins them.
7. Why is a straight line better? Each commit changes only the state directly before it.
8. So if a fault comes, you go back one by one, and you find the commit that brought it.

### 15. Three commits become one

**Picture:** The terminal: git rebase -i origin/gift-cards. At “list” the editor opens with the three real lines “pick 1df9170 # Show what is on a card”, “pick 554770d # wip”, “pick a08a62e # Fix a typo”. At “pick” this word has a mark in each line. At “fixup” the word changes in line 2 and in line 3. At “saves” the three teal points go into one: 86cd074 “Show what is on a card”. Then python3 -m unittest, “Ran 3 tests”, “OK”.

1. The name wip helps nobody who reads this history in one year.
2. So Tom starts a rebase with the option i, for interactive. Now Git shows him a list first.
3. It has one line for each of his commits, and the oldest one is at the top.
4. In front of each line is the word pick. It means: keep this commit.
5. In the second and the third line, he writes fixup: put this one into the commit above it.
6. He saves the list, and three commits are one: show what is on a card.
7. Then he runs the tests again, because this is a new commit.

### 16. New numbers

**Picture:** One commit as a card with its number at the top and two parts inside: “content” and “the commit before it”. At “calculates” both parts go into the number. At “different” the part “the commit before it” changes from 1946066 to 5d19bd3, and the number changes with it. At “origin” the big picture: at origin the three old points 395ffff, b8c0ba0, c361b1e, on the laptop of Tom one point 86cd074. At “types” git push, “! [rejected] card-message -> card-message (non-fast-forward)”. At “answer” the last point of origin, c361b1e, is not in the line of Tom.

1. A second thing changed too: the number of the commit.
2. Git calculates this number from the content, and from the commit before it.
3. After a rebase, a different commit is before it. So each commit is new, with a new number.
4. At origin, the branch still has the three old commits. On the laptop, it has the new one.
5. Tom types git push, and Git refuses it: non-fast-forward.
6. It is the same question. Is the last commit of origin a part of his line? The answer is no.
7. But this time, Tom wants to replace the old commits. For this, he needs force.

### 17. What does force do?

**Picture:** The big picture, only the branch card-message. At “no question” the question mark at origin gets a cross. At “exactly” the line of the laptop, one point, lies over the line at origin. At “leave” the three old points fall away: grey, a green tick at “wants”. At “Nina” the laptop of Nina: a purple point 09afce4 “Test the empty card” goes up to origin and stands after c361b1e. At “does not know” the laptop of Tom has no such point. At “force” a greyed preview: the purple point falls away too, red cross. This push does not happen: the picture goes back.

1. A push with force does not ask this question.
2. The branch at origin gets exactly the state of the laptop.
3. Each commit that the laptop does not have leaves the branch.
4. For his own three old commits, this is right.
5. But a minute ago, Nina read his branch, and pushed a test to it: an empty card.
6. Tom does not know this. With force, her test goes away, the same as on Monday.

### 18. What is a lease?

**Picture:** At “condition” a small lock comes on the arrow from the laptop to origin, as in the opening. typed: git push --force-with-lease. At “note” the dashed flag origin/card-message on the laptop of Tom, at c361b1e “Fix a typo”. At “compares” this flag goes up beside the real last point at origin, 09afce4 “Test the empty card”: not the same, red, and the lock closes. Output: “! [rejected] card-message -> card-message (stale info)”. At “No commit” all four points at origin are still there, green.

1. Tom needs force with a condition: only if the branch at origin is still as he saw it last.
2. Git has an option for this. Its name is force-with-lease.
3. On his laptop, the note from the last fetch says: the last commit is, fix a typo.
4. Git compares this note with the branch at origin. There, the last commit is the test of Nina.
5. The two are not the same, so the push stops. Git says stale info: your note is old.
6. No commit is lost, and Tom knows now that something new is there.

### 19. Look, take, push

**Picture:** The terminal of Tom. At “fetches” git fetch, “c361b1e..09afce4 card-message -> origin/card-message”. At “reads” git log --oneline HEAD..origin/card-message with four lines: 09afce4 Test the empty card (purple), c361b1e Fix a typo, b8c0ba0 wip, 395ffff Show what is on a card (grey, “his own old ones”). At “copies” git cherry-pick 09afce4, “[card-message cef844a] Test the empty card”; a copy of the purple point lands after 86cd074. At “four tests” python3 -m unittest, “Ran 4 tests”, “OK”. At “lease” git push --force-with-lease, “+ 09afce4...cef844a card-message -> card-message (forced update)”; the lock is open, green. At origin: 86cd074 and cef844a.

1. So Tom fetches, and reads what is new at origin.
2. He sees four commits. Three of them are his own old ones, and one is from Nina.
3. He wants her test. The command git cherry-pick copies this one commit onto his branch.
4. He runs the tests: four tests, all good.
5. Then he pushes with the lease again. His note and the branch are the same now, so Git takes it.
6. His three old commits leave the branch, and the test of Nina stays.

### 20. A fetch that nobody read

**Picture:** The same picture as step 18, as a preview with a grey edge and the label “another way”. At “editor” the window of an editor with a small round arrow: it fetches alone, and the dashed flag of Tom moves to 09afce4; an eye with a line through it. At “lets” the lock opens, and the push goes through: “(forced update)”. At “away” the purple point falls off, red. At “directly before” the right order as three small cards: fetch, read, push with a lease, green.

1. The lease has one limit. It compares with your last fetch, not with your eyes.
2. Some editors fetch in the background. Then the note is new, but you did not read the news.
3. Now the note and the branch are the same, so the lease lets the push through.
4. And the test of Nina goes away, with no error.
5. So the lease does not read for you. Look at the new commits directly before you push.

### 21. Into the shared branch

**Picture:** The big picture. At “switch” git switch gift-cards. At “merges” git merge card-message, output “Updating 1946066..cef844a”, “Fast-forward”. The flag gift-cards moves forward over 5d19bd3 and 86cd074 to cef844a, no new point. At “push” git push, “5d19bd3..cef844a gift-cards -> gift-cards”. At “live” the shop with a green sign. At “two times” the page of the shop: price 50 euros; first time the card pays 20, the rest is 30; second time the card pays 0, the rest is 50, and “This card is empty.” Green sign “A card works once”.

1. On Wednesday morning, the message is ready for the shared branch.
2. Tom goes to gift-cards with git switch, and merges card-message.
3. His new line already has each commit of gift-cards. So Git only moves the name forward.
4. This is a fast-forward: a merge with no new commit.
5. A normal push is enough, and at noon the gift cards go live again.
6. A customer tries one card two times. The second time, the customer pays the full price.

### 22. When is one branch enough?

**Picture:** Three rows, one after the other, each with a small line of commits at the right. “Alone, one computer”: one straight line, git push. “Two people or more”: a short branch for each piece of work. “Your branch is behind”: at “merge” two lines that join, at “rebase” one straight line, and a sign “only your own commits”. At “build on” a second person stands on one of the points, and the rebase gets a red cross. At “git revert” a new point that takes an old one back.

1. You work alone, on one computer? Then one branch and the normal push are enough.
2. With two people or more, give each piece of work a branch of its own, for a short time.
3. Is your branch behind? A merge is the safe way, because it changes no old commit.
4. A rebase is good for commits that only you use.
5. But when other people build on your commits, do not rebase them.
6. And a mistake on the shared branch needs no force. The command git revert makes a new commit.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason, each at its sentence. At “Protect” the sign of GitHub with a lock on the branch gift-cards.

1. Some rules keep the work of your colleagues safe.
2. Fetch and read before you push, because then you know what is new.
3. Run the tests after each merge, because Git compares text and not sense.
4. Protect the shared branch at GitHub, because then it refuses a push with force.
5. Do not answer a refused push with force, because the branch can have commits that you did not see.
6. Do not rebase a shared branch, because all others still have the old commits.
7. Do not use force with no lease, because it asks no question.

### 24. Monday again, and your turn

**Picture:** The room of Tom from the opening. The terminal: git push with “(fetch first)”, the words marked. At “fetch” git fetch; the two purple points of Nina come to his laptop. At “joins” the two lines join, at “three tests” “Ran 3 tests, OK”. At “noon” the shop with the green sign “A card works once”. Then the railway of the opening, small: both wagons on one track, green. Below two steps for the viewer: “1. git fetch” and “2. git log --oneline HEAD..@{u}”.

1. Look at that Monday one more time. Git refuses the push of Tom, and says: fetch first.
2. This time, he reads the line, and he fetches.
3. He sees the two commits of Nina, joins them with his own, and runs three tests.
4. Then a normal push is enough. At noon the gift cards go live, and one card pays one time.
5. Fetch first, join the work, and never overwrite a shared branch that you did not look at.
6. Now open a project of your own. Type git fetch before your next push.
7. Then read what is new on the branch, with git log and the two dots.
8. The sign at, with a u in braces, means: your branch at origin.
