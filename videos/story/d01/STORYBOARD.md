# What DevOps is: storyboard

**Claim:** One team builds the software and runs it in small steps, and it measures the way to the customer.

**The idea:** Olivia, a developer of the Bookshop, repairs a wrong price on a Monday. The work takes three hours, but the fix waits nineteen days for the monthly release of another team. A relay race shows the cause one time, in steps 3 and 4: the runners are fast, and the baton waits between them. After that, the story is only the work of Olivia. Some months later the team builds and runs the shop together, and a second price fix goes through a pull request, a test that finds an error, a package, a deployment and a look at production in two hours. It is also line ten in the list of deployments from which Olivia calculates five numbers.

| Real thing | In the story |
|---|---|
| The change | The baton |
| A step: build, test, deploy | One runner |
| The hand-over between two teams | The place where the baton changes hands |
| The time from the change to the customer | The time of the full race, not of one runner |

## Where the comparison stops

1. A race has one baton and one end. A team has many changes at the same time, and what it learns starts the next change. Step 4 says this.
2. The Bookshop is an example. Its numbers are examples too: nine hundred customers, three hours of work, nineteen days, forty changes, four minutes, two of ten orders with gift wrap, the ten deployments and all times of the day.
3. The five numbers of steps 17 to 20 are calculated from the ten example lines with a script (labs/delivery/dora.py). The two tests of step 11 are real tests of a small Python file, and the first fix really fails (redo/brief/runs/d01/run.log).
4. “The same day” in the opening is the goal of Olivia. The two hours of steps 8 to 13 are the story of a second fix, not a measured result.
5. The five numbers and their two groups are from dora.dev. DORA says change lead time, failed deployment recovery time and deployment rework rate; the film uses shorter names, and the page gives the full ones.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The price fix that waits nineteen days |  | 39 s |
| 2 | Olivia draws the way of her fix |  | 45 s |
| 3 | A relay race | Relay race | 24 s |
| 4 | The time of the full race | Relay race | 33 s |
| 5 | What is production? |  | 29 s |
| 6 | What is a release? |  | 36 s |
| 7 | What is DevOps? |  | 37 s |
| 8 | What is a pipeline? |  | 42 s |
| 9 | What is a build? |  | 44 s |
| 10 | What is continuous integration? |  | 38 s |
| 11 | What does a test find? |  | 37 s |
| 12 | What is continuous delivery? |  | 34 s |
| 13 | What is a deployment? |  | 34 s |
| 14 | Is a release the same as a deployment? |  | 43 s |
| 15 | Does it work in production? |  | 38 s |
| 16 | The full path in one picture |  | 33 s |
| 17 | How often does the team deploy? |  | 32 s |
| 18 | How long is a change on its way? |  | 35 s |
| 19 | How often does a change hurt? |  | 31 s |
| 20 | What are the DORA numbers? |  | 48 s |
| 21 | A number is not a target |  | 33 s |
| 22 | What do you change first? |  | 34 s |
| 23 | Do you need all this? |  | 35 s |
| 24 | Dos and don’ts |  | 35 s |
| 25 | The price fix again, and your turn |  | 36 s |

Total: about 15:04.

### 1. The price fix that waits nineteen days

**Picture:** Olivia stands at the white board in the meeting room (olivia-board). She has no phone and no laptop: she looks at the drawing itself, which stands large in the free place at the right. The drawing: two rooms, seen straight from the front, with a wall between them. The left room has the sign “build”, the right room has the sign “run”, and beyond it stand the customers. At “fix” a box “price fix” comes in the left room. At “done” a small green tick with the word “done” comes on it. At “month” the hatch in the wall is closed, with the text “opens one time in a month”. At “nineteen” the box stands at the end of a pile of other boxes in front of the hatch, and it gets its red label “19 days”. At “hundred” the count “900 customers” comes at the right. Signs: Expected “Correct price today” (green), Wrong “19 days later” (red). At “three” two bars: work 3 hours, a very short one, and the long red queue. At the title: the hatch is open, the pile is gone, and one small green box goes through with the label “same day”.

1. On Monday, you repair a wrong price in your shop: one book costs five euros too much.
2. Your code is complete, so the board of your team says: done.
3. But another team brings the changes to the customers, and only one time a month.
4. So your fix waits nineteen days, and nine hundred customers pay too much.
5. The work took three hours. All the rest was a queue, and no list showed it.
6. DevOps takes this queue away: one team builds the software, and the same team runs it.
7. In this video, you follow one change, find where it waits, and measure a team with five numbers.

### 2. Olivia draws the way of her fix

**Picture:** The white board, large and flat, and Olivia small at the left with a marker. She draws one line of time from left to right. Monday 9:00 at the start. At “one hour” the block “write, 1 h” comes, at “colleague” the block “review, 30 min”, at “test” the block “test by hand, 30 min”. At “eleven” the mark “Monday 11:00, done”. At “operations” a wall comes on the line, with the name “operations team” behind it. At “Saturday” the long red part grows over a calendar of October, day after day, from Monday 5 to Saturday 24. Then the block “deploy, 1 h” comes, with “live: Saturday 24, 11:00”. At the last sentence the two sums: work 3 hours, queue 19 days. Note: Example numbers.

1. This is Olivia, a developer of the Bookshop, an online shop for books.
2. She takes a marker, and draws the way of her price fix on the white board.
3. She wrote the fix in one hour. A colleague read it in half an hour.
4. The test by hand took half an hour too. So on Monday at eleven, the fix was complete.
5. Then it went to the operations team: the people who look after the computers of the shop.
6. They bring changes to the customers on one fixed day: the fourth Saturday of the month.
7. On that Saturday, they needed one hour, and the customers saw the correct price.
8. So the way has three hours of work, and nineteen days of queue.

### 3. A relay race

**Picture:** Soft 3D: a part of a running track with four runners, each one at a place of the track, and one baton. The first runner runs to the second place. At “look” the picture goes near to the place where the baton changes hands. The first runner holds the baton out, and the place of the next runner is empty. A clock over the track goes on (red ring at “clock”). Then the next runner comes and takes the baton.

1. Think of a relay race: four runners, and one short stick, the baton, that goes from hand to hand.
2. Each runner is fast, and still the team can lose.
3. Look at the place where the baton changes hands.
4. One runner holds the baton out, but the next runner is not there yet.
5. So the baton waits, and the clock goes on.

### 4. The time of the full race

**Picture:** The same track. Three small name cards come beside the things, each at its word: “the change” at the baton, “a step: test” at a runner, “a hand-over between two teams” at the place where the baton changes hands. A stopwatch over one runner (green) and a stopwatch over the full track (red) at “full race”. At “many” more batons come onto the track, and an arrow goes from the end back to the start.

1. The change is the baton, and each step, such as a test, is one runner.
2. Olivia was fast, and the operations team was fast. The fix waited between them.
3. The board of her team measured one runner. The customers feel the time of the full race.
4. So the good question is: where does the baton wait?
5. One thing is different: a race has one baton and one end. A team has many changes at a time.
6. And what the team learns from one change starts the next one.

### 5. What is production?

**Picture:** Flat. At the left the laptop of Olivia with the page of the Bookshop: a book, 20 euros, green tick. At the right a server rack with the word “production”, and the same page: 25 euros, red. Customers with phones look at the right page only. At “laptop” in the third sentence a line from the customers to the laptop ends at a wall. At the last sentence the word “done” goes from the laptop to the right page.

1. Where must the fix arrive? The laptop of Olivia is not the right place.
2. Production is the live system: the shop that the customers use now.
3. On her laptop, the book costs twenty euros again, but no customer can see her laptop.
4. In production, the same book still costs twenty-five euros.
5. So a change is complete only when it runs in production.
6. Olivia moves the word done on her board, from the code to the customers.

### 6. What is a release?

**Picture:** The wall with the closed hatch, flat and large. Boxes come one after the other and make a pile of 40; the box “price fix” is blue in the middle of them. At “release” one frame closes around the full pile, with the word “release”. The hatch opens, all 40 go through, and the shop at the right gets a red cross. At “which” a question mark goes over the boxes. At “larger” the next pile is higher. At the end, one box alone goes through, and it has the mark “one possible cause”. Note: Example numbers.

1. A release is a set of changes that goes to the customers together.
2. The Bookshop has one release a month, so all changes of the month wait in one pile.
3. The price fix is one of forty changes.
4. Now imagine that the shop fails after this release. Which of the forty changes did it?
5. The search is long, so the team is afraid of the next release, and makes it later.
6. Then the next pile is larger, and its risk is larger too.
7. A release with one change has only one possible cause when it fails.

### 7. What is DevOps?

**Picture:** The two rooms of the opening, flat: build at the left with Olivia, run at the right with a person of the operations team (no name). Over the left person “bring changes”, over the right person “keep the shop up”, each in green. At “wall” the wall between them gets a red mark, and it goes away. The two rooms become one room, and the two persons stand together, with the shop beside them. At “name” the two words Development and Operations come together to DevOps. At “phone” one telephone rings on the common table. At the last sentence a tool box and a door sign “DevOps engineer” come and get a red cross.

1. The developers want to bring changes. The operations team wants a shop that never fails.
2. Each team is right, and the wall stands between them.
3. DevOps takes the wall away: one team builds the shop, and the same team runs it.
4. The name comes from two words: development and operations.
5. The people who write a change now also get the phone call when the shop fails.
6. So they have a good reason to make small changes, and to test them.
7. DevOps is a way of work. It is not a tool, and it is not the title of one person.

### 8. What is a pipeline?

**Picture:** The board again, with the new way. At the top the date: Friday, 9:00. The page of the shop shows a book for 25 euros in place of 20, and a small gift box with “+ 5” hangs on it, red. Olivia sits at her laptop and sends the fix. At “pipeline” a belt of four stations comes, one after the other: build, test, package, deploy. A machine arm stands at each one, no person. The blue box “price fix” goes onto the belt. At “person” a person points at the box, at “machine” the four stations light up. At the last sentence the station “test” is empty, and a box goes past it (red).

1. A few months later, the Bookshop works in this way, and a price is five euros too high again.
2. This time, a new page adds the gift wrap to each book, even when nobody asked for it.
3. On Friday at nine, Olivia sends her fix. No person carries it from here.
4. It goes into a pipeline: fixed steps that a machine does in the same order for each change.
5. The machine builds the shop from the code, tests it, packs it, and brings it to the customers.
6. A person decides what must change. The machine does the steps that are always the same.
7. A person who does them by hand forgets one on a bad day.

### 9. What is a build?

**Picture:** One picture, from left to right. Left: the files of the shop. Middle: the large machine Build of the belt, with its hammer. Right: the program. At “build” the machine comes. At “price” the file price.py comes, at “order” the file order.py. At “customers” the place at the right is empty and pale, at “program” it says: one program. At “takes” the arrows go from the files into the machine, at “parts” the box “Finished parts, from other people” comes below the files, and at “makes” the page of the shop comes at the right with a green tick: it starts. At “build” the word stands over the machine, at “text” and “program” the two ends light up. At “missing” the box of the parts is an empty red place, at “stops” the machine has a red cross, and at “old” the program at the right is still there, green: the old shop still runs. At “changes” one line of price.py is blue and new, the parts are back, and at “program” the right side says: still the old one. At “new” the machine lights up, and the program at the right is new.

1. The first thing that the machine does is a build. Why does the code need it?
2. Olivia writes code: text in files, for example one file for the price and one for the order.
3. Customers cannot use these texts. A computer needs one program that it can start.
4. So a machine takes all files, adds finished parts from other people, and makes this program.
5. This work is a build: text goes in, and a program comes out.
6. If one part is missing, the build stops. The customers do not notice it: the old shop still runs.
7. Now Olivia changes one line of the text. The program does not change, because it was made before.
8. So each change needs a new build.

### 10. What is continuous integration?

**Picture:** In the middle the shared code of the team, one stack of files with the name “shared code”. Three developers around it. First each one has a long line of own changes, and the lines do not fit when they come together (red). Then small boxes go into the shared code each day (green). At “pull request” a page of a pull request comes, large: title “Remove the gift wrap from the price”, the red line “- return book + GIFT_WRAP”, the green line “+ return book”, and below it one line “Tests” with a yellow point that turns. At “without” the page has no line “Tests”, and a grey question mark stands there.

1. All developers of the shop work on the same shared code.
2. When a person keeps changes away for a month, they do not fit into the shared code any more.
3. Continuous integration means: each person adds small changes to the shared code, each day.
4. And for each change, a machine builds the shop and tests it.
5. Olivia opens a pull request: a page that asks the team to take her change into the shared code.
6. It shows the old line, the new line, and the result of the machine.
7. Without the machine, the team learns only later that two changes do not fit.

### 11. What does a test find?

**Picture:** The pull request at the left, small. At the right two test cards, one under the other. Card 1 “book alone”: must be 20, is 20, green tick. Card 2 “book with gift wrap”: must be 25, is 20, red cross, comes at “second”. The line “Tests” in the pull request gets red. A line of time with “9:00” and “9:04” at “four minutes”, and under it a grey line “19 days”. At “repairs” the code line changes to “return book + (GIFT_WRAP if wrap else 0)”. Both cards are run again: 20 and 25, two green ticks, and the line “Tests” is green. A small group of customers at the right never gets a red mark.

1. A test is a small program that uses the shop and checks the answer.
2. Olivia wrote the first test with her fix: a book alone must cost twenty euros, and it does.
3. The second test is older: the same book with gift wrap must cost twenty-five euros.
4. But the fix says twenty: Olivia took the five euros away from all orders.
5. The machine tells her this after four minutes, not after nineteen days.
6. She repairs the line: five euros, but only for an order with gift wrap.
7. Now both tests are green, and no customer saw this error.

### 12. What is continuous delivery?

**Picture:** The pull request with a tick from a colleague at “colleague”, 10:00, and the box goes into the shared code. The station “package” closes a parcel with the shop in it, and writes the label “version 42” on it at “number”. The parcel stands on a shelf “ready for the customers”, green. At “click” a button “Deploy” lights up beside the calendar page “fourth Saturday”, which gets crossed out. At “alone” the button goes away, and the parcel moves on by itself, with the words “continuous deployment”. Then the button comes back, because the Bookshop keeps it.

1. At ten, a colleague reads the change and says yes. It is now in the shared code.
2. The pipeline makes a package: the full shop in one file, with a number, version forty-two.
3. Continuous delivery means: each change that passes is ready for the customers at any time.
4. So version forty-two waits for one click. It does not wait for the fourth Saturday.
5. Some teams take the click away too, so each good change goes to the customers by itself.
6. This has almost the same name: continuous deployment. The Bookshop keeps the click.

### 13. What is a deployment?

**Picture:** Production as a server rack with version 41 in it, and customers at the right with lines to it. A list “Deployments” at the left: “version 42, Friday 10:55”. At “click” the button. At “beside” version 42 comes beside version 41. At “answers” a tick on 42, then the lines of the customers move from 41 to 42. At “eleven” the clock 11:00 and the price 20 euros in green. At “rollback” an arrow goes back from 42 to 41, dashed, as a possible way: version 41 still stands on the shelf.

1. A deployment puts a new version into production, in place of the old one.
2. Olivia clicks, and the pipeline starts version forty-two beside the old one.
3. When the new version answers well, the customers get it, and the old one stops.
4. At eleven, the book costs twenty euros in production.
5. Olivia sent the fix at nine, so it was on its way for two hours.
6. The old package is still there. When a new version is bad, the team puts the old one back.
7. This way back is a rollback.

### 14. Is a release the same as a deployment?

**Picture:** Two lanes on one line of time: above “Release: people decide”, below “Deployment: the machine works”. At “click” the button Deploy comes between the lanes. At “decided” Olivia comes in the upper lane, with the words “The customers may have it”, and at “released” its sign. At “machine” the pipeline comes in the lower lane, with the package Version 42 and the word production, and at “deployed” its sign. At “both” one frame goes around both: one click. From “gift” on the second example: a line of time with Friday and Monday. At “friday” the lower lane has the box Gift cards in production on Friday, at “closed” the page has a lock and the words “closed for customers”. At “opens” the upper lane has the mark on Monday, and the page is open. At the last sentence both lanes light up at their words.

1. One click made two things happen. They have two names, and people often mix them.
2. Olivia decided that the customers may have version forty-two. She released it.
3. The machine did the work, and put version forty-two into production. It deployed it.
4. Here, both came with one click, so it looks like one thing.
5. Now take a new page for gift cards. The shop wants to open it on Monday.
6. The machine deploys it on Friday, but a switch in the code keeps it closed for customers.
7. On Monday, a person opens it. So it was deployed on Friday, and released on Monday.
8. To deploy is the work of the machine. To release is a decision of people.

### 15. Does it work in production?

**Picture:** The dashboard of the shop, large, with the time on the lower edge and a line “version 42” at 11:00. Graph 1: “orders with gift wrap”, 10 of 10 before the line, 2 of 10 after it. Graph 2: “errors”, flat and low before and after. At “sees” the word “observability” comes over the two graphs. At the end a small new card, “idea: a test for each part of the price”, goes from the dashboard back to the laptop of Olivia. Note: Example numbers.

1. Is the work complete now? Not yet. She looks at the shop in production.
2. A page with graphs shows the numbers of the shop while the customers use it.
3. Before eleven, each order had gift wrap. After eleven, two of ten orders have it.
4. The number of errors did not change. So the price is correct, and nothing else is bad.
5. A system that shows from the outside how it works has observability.
6. Without it, Olivia only hopes that the fix works, until a customer calls.
7. And what she sees gives her the next change: a test for each part of the price.

### 16. The full path in one picture

**Picture:** One map with three fields from left to right: Make, Deliver, Run. Each field comes at its word, and its three parts one after the other. Make: code, build, test. Deliver: package, release, deploy. Run: run, observe, feedback. The blue box “price fix” goes through all nine parts while the voice names them, with 9:00 at the start and 11:00 at “deploy”. At “loop” an arrow goes from feedback back to code. At the last sentence the place of the old wall, between Make and Deliver, lights up for a moment as a thin dashed line and goes away.

1. This is the full path in one picture. It has three fields: make, deliver and run.
2. Make: Olivia writes the code, and the machine builds the shop and tests it.
3. Deliver: the machine packs the shop, the team releases it, and the machine deploys it.
4. Run: the shop runs, the team observes it, and what they learn is the feedback.
5. The feedback starts the next change, so the way is a loop.
6. The price fix went from the code to production in two hours, and it met no wall.

### 17. How often does the team deploy?

**Picture:** A list with ten lines, large, columns: number, sent, live, result. The lines come one after the other, the last one is blue: “10, Fri 9:00, Fri 11:00, good”. The real lines are in deployments.csv. At “three facts” the three columns light up in their order. At “frequency” five day cards, Mon to Fri, with 2, 2, 2, 3 and 1 points, one for each deployment that went live on this day. The number 2 a day comes large, as card 1 of five empty cards at the foot. Beside it, small and grey: “before: 1 in a month”. Note: Example numbers. (Live on Mon: 1, 2. Tue: 3, 4. Wed: 5, 6. Thu: 7, 8, 9. Fri: 10.)

1. Is this new way really better? Olivia does not guess. She counts.
2. The pipeline writes a list with one line for each deployment.
3. Each line has three facts: when the change was sent, when it was live, and the result.
4. This list has ten deployments, from Monday to Friday. The price fix is the last line.
5. The first number is the deployment frequency: how often the team deploys.
6. Ten deployments in five days are two for each day. In the old way, it was one a month.

### 18. How long is a change on its way?

**Picture:** The same list. At “lead time” a line from “sent” to “live” in line 10: 9:00 to 11:00, 2 hours. Then the ten times come out of the list at its right side and sort themselves: 1:05, 2, 2, 3, 4, 5, 5, 6, 6, 18. At “middle” a frame closes around the 4 and the 5, and the number 4.5 hours comes, which goes onto card 2. At “eighteen” line 7 lights up, with a moon between Wed 15:00 and Thu 9:00; the frame in the middle does not move. At the end the two numbers side by side: before 19 days, now 4.5 hours.

1. The second number is the lead time: from the moment a change is sent until it is live.
2. The price fix was sent at nine and live at eleven, so its lead time is two hours.
3. Olivia does this for each line, and sorts the ten times.
4. In the middle stand four and five hours, so the middle value, the median, is four and a half.
5. One change waited for a night, eighteen hours. The median does not follow this one slow change.
6. In the old way, the price fix alone needed nineteen days.

### 19. How often does a change hurt?

**Picture:** The same list. At “four” line 4 gets red: “failed, old version back after 25 min”. At “eight” line 8 gets red: “failed, repaired after 95 min”. At “two of ten” ten points, two of them red, and “20%” goes onto card 3 “change fail rate”. Then two bars, 25 and 95 minutes, and the average line at 60; “60 min” goes onto card 4 “recovery time”.

1. Fast is not enough. Olivia also counts the changes that hurt the customers.
2. Deployment four failed, and the team put the old version back after twenty-five minutes.
3. Deployment eight failed too, and the repair came after ninety-five minutes.
4. So two of ten failed. This is the third number, the change fail rate: twenty percent.
5. The fourth number is the recovery time: from the bad deployment until the shop is good again.
6. Twenty-five and ninety-five minutes have an average of sixty minutes.

### 20. What are the DORA numbers?

**Picture:** The same list. Line 9 lights up: “not planned, repairs number 8”, with a small arrow from 9 to 8. “10%” goes onto card 5 “rework rate”. Then the list goes away, and the five cards stand large in two groups. Group “fast”, blue: deployment frequency 2 a day, lead time 4.5 hours, recovery time 60 minutes. Group “safe”, green: change fail rate 20%, rework rate 10%. At “DORA” the name comes over the two groups, and at “research” its long form. At “repair” the card of the recovery time lights up in the group “fast”. At the last sentence the card of the research shows the reason: a small change is fast, and its error is easy to find.

1. Now look at deployment nine. Nobody planned it: it repairs number eight.
2. This is the fifth number, the rework rate: one of ten, so ten percent.
3. These five have a name: the DORA numbers. DORA means DevOps Research and Assessment.
4. It is a research program about teams and how they bring software to their customers.
5. Three numbers show how fast changes flow: frequency, lead time and recovery time.
6. Recovery time is here too, because a repair is also a change that must arrive fast.
7. Two numbers show how often changes hurt: the fail rate and the rework rate.
8. The research says that speed and safety go together: good teams are good at both.
9. You saw the reason: a small change is fast to bring, and its error is easy to find.

### 21. A number is not a target

**Picture:** The five cards, large. At “one of five” the card 20% gets a red frame, and lines 4 and 8 come out beside it with the question “why?”. Then a boss points at card 1 and writes “5 a day” on it. One box is cut into five thin slices, the card shows “5 a day” with a green tick, and the customer at the right gets the same one book: a red cross on the tick. At “yourself” two sets of the five cards, one with “before”, one with “now”, both with the name Bookshop.

1. Read the five numbers together. This team is fast, but one of five deployments fails.
2. So Olivia does not ask how to be faster. She asks: why did four and eight fail?
3. Now imagine a manager who says: I want five deployments each day.
4. The team cuts one change into five pieces, and the number looks good.
5. But the customers get nothing more. The number was the target, not the shop.
6. And do not compare a small shop with a bank. Compare your team with itself, a few months ago.

### 22. What do you change first?

**Picture:** The first drawing of the board comes back: write 1 h, review 30 min, test by hand 30 min, the long red queue, deploy 1 h. At “longest” a frame goes along the line and stops around the queue. At “faster” the block of the test gets half as long, but the end “Saturday 24, 11:00” does not move. Then the hatch of the opening opens, the red part goes away, and the end jumps to the left. At “then” the block “test by hand” gets the mark “next”, and a machine takes its place. At the end a small loop of three words: find, change, measure.

1. How did the Bookshop get here? It did not buy ten tools in one day.
2. Olivia went back to her white board, and searched for the longest wait.
3. A faster test does not help: the fix is still live only on the fourth Saturday.
4. So the fourth Saturday went away first: one team, and a release for each good change.
5. After that, each small release needed a test by hand again, so a machine does it now.
6. This is the rule: find the longest wait, take it away, and measure again.

### 23. Do you need all this?

**Picture:** Three questions from top to bottom, each with its answer at the right. 1 “One person, one small app?” with the answer “a test and one script”. 2 “More people, or customers who depend on it?” with the answer “one shared pipeline, and one team that builds and runs”. 3 “Many teams, each with its own pipeline?” with the answer “a platform: tools for all teams”.

1. Does each app need all this? Ask three questions.
2. Do you work alone on one small app, and nobody waits for it?
3. Then a test is enough, and one script: a file with the commands that deploy the app.
4. Do more people change the same app, or do customers need it each day?
5. Then you need one team that builds it and runs it, and one pipeline for all changes.
6. Do many teams make the same pipeline again and again?
7. Then some people make shared tools for all of them. This is a platform.

### 24. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each one comes at its sentence with its reason in a small line. Do: small changes / a bad one is easy to find. A machine for fixed steps / nobody forgets one. Look at production after each deployment / a test does not know everything. Do not: only hire a “DevOps engineer” / the wall stays. Start with a tool / the queue stays. Make a number the target / people work for the number.

1. Bring small changes, because a bad one is easy to find and easy to take back.
2. Give each fixed step to a machine, because a person forgets one on a bad day.
3. Look at production after each deployment, because a test does not know everything.
4. Do not only hire a DevOps engineer, because one new person does not take the wall away.
5. Do not start with a tool, because a tool does not end a queue between two teams.
6. And do not make a number the target, because people then work for the number.

### 25. The price fix again, and your turn

**Picture:** The two ways, one under the other, on the same board. Top: Monday 9:00, three small blocks, the long red queue, Saturday 24, “19 days”. Below, at “new way”: Friday 9:00, the small belt with the red and then green test, 11:00, “2 hours”, green. At “one team” the one room without the wall, with the open hatch as a small green sign. Then a card for the viewer with three lines, each at its word: “sent: ...”, “live: ...”, “it waited: ...”.

1. Look at the price fix one more time.
2. In the old way, it had three hours of work, and it waited nineteen days for the monthly release.
3. In the new way, the second fix was live after two hours, and a test found an error.
4. One team builds the software and runs it, in small steps, and it measures the way to the customer.
5. Now take your own last change, and write down when you sent it.
6. Write down when the customers got it, and where it waited.
7. The longest wait is the first thing to change.
