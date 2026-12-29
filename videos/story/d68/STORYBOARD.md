# Your own final project: storyboard

**Claim:** Bring one small change from your laptop to the users, with a check at each stage. This shows what you can do.

**The idea:** Felix knows the tools, and he has only small tests to show. A carpenter who makes one chair shows the idea one time, in steps 4 and 5. After that, the story is only the work of Felix: he cuts the full way into fourteen stages, writes a check for each one before he builds it, brings one new greeting from his laptop to a visitor, and breaks his own system two times. The first time, it repairs itself. The second time, the phone rings, and a check turns out to be blind.

| Real thing | In the story |
|---|---|
| The tools of the course | The tools of the carpenter |
| The final project | The chair |
| A check for each stage | The pull at each leg |
| The game day | A heavy person sits on the chair |

## Where the comparison stops

1. A chair is ready one time. A system changes each week, so its checks must run again and again. Step 5 says this.
2. Felix, the interviews and the Bookshop are examples. No company is meant, and no project can promise a job. Step 32 says this.
3. All parts run on one laptop: a small Git server and a registry stand in for GitHub, a small program for its runner, one for the visitors and one for the phone. The steps 11 and 13 and the page say this.
4. The times are from one laptop (redo/brief/runs/d68). The way of the change needed 91 to 349 seconds in six runs, because each push comes at another moment before the next question of Argo CD.
5. “Joint” is a word of this lesson. In books you find “integration”.
6. The names of the images in step 3 are an example, and not a run.
7. More than five of one hundred orders for one minute is the rule of this small shop. Another shop needs other numbers.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Nothing to show |  | 41 s |
| 2 | Many small tests |  | 29 s |
| 3 | Two good parts, and nothing starts |  | 40 s |
| 4 | The carpenter makes a chair |  | 32 s |
| 5 | The chair and the system |  | 32 s |
| 6 | What is a final project? |  | 33 s |
| 7 | What is a stage? |  | 45 s |
| 8 | When is a stage ready? |  | 41 s |
| 9 | Fourteen checks, and nothing runs |  | 32 s |
| 10 | Four questions, fourteen stages |  | 32 s |
| 11 | Build: code, image, pipeline |  | 40 s |
| 12 | Run: servers, cluster, Argo CD |  | 34 s |
| 13 | Watch: numbers and an alarm |  | 36 s |
| 14 | Watch: graphs, log lines, traces |  | 33 s |
| 15 | Protect: backup, signature, rules |  | 38 s |
| 16 | One good line, and red |  | 34 s |
| 17 | A joint that no lesson showed |  | 30 s |
| 18 | One small change |  | 23 s |
| 19 | The way of the change |  | 37 s |
| 20 | Three tools, one version |  | 33 s |
| 21 | What is a game day? |  | 36 s |
| 22 | The first try |  | 30 s |
| 23 | The fault comes through Git |  | 30 s |
| 24 | The phone rings |  | 29 s |
| 25 | A hole in the list |  | 34 s |
| 26 | Back to green |  | 36 s |
| 27 | What is a runbook? |  | 34 s |
| 28 | What is a decision record? |  | 35 s |
| 29 | When is less enough? |  | 35 s |
| 30 | Dos and don’ts |  | 35 s |
| 31 | What you can do now, and what not yet |  | 39 s |
| 32 | One change, live, and your turn |  | 36 s |

Total: about 18:23.

### 1. Nothing to show

**Picture:** Felix sits on the stairs in front of his house in the morning, his phone in his hand (cu4-stairs). No panel here: the form is the real page, large. First the phone with the mail: “Thank you for the interview”, and at “chose a person” the line “We chose a person who showed us a system that runs”. At “what did you make” the sign “Expected: One running system”, at “no answer” the sign “Wrong: Only small tests”, red. At “each small practice” the large page comes: his profile on GitHub, with a long list of folders, test-docker, test-helm, try-prometheus and more, each with a small green tick. At “nothing to show” the place for the pinned project at the top of the page is empty, with a dashed red line. At the title the cure on the same page: one project fills this place, “bookshop”, with a picture of the full way from a laptop to a phone, and a green tick for each stage.

1. Felix sits on the stairs in front of his house, and reads the answer to his interview.
2. It says: you know the tools well. But we chose a person who showed us a system that runs.
3. In the interview, they asked him: what did you make? He had no answer.
4. He finished each lesson of this course, and each small practice was green.
5. But the parts never worked together, so he had nothing to show.
6. The cure is a final project: one app, and one small change that goes the full way to its users.
7. In this video, you see fourteen stages, a check for each one, and how to break your own system.

### 2. Many small tests

**Picture:** Felix at his desk with his laptop. The page of his profile, larger: the folders as cards, test-docker, test-helm, try-prometheus, first-cluster and others, each with a green tick. At “container” the card test-docker opens: a small container that says “hello”. At “invented numbers” the card try-prometheus opens: a graph. At “its own small app” each card shows another small app sign. At “never ran” a line begins at the container of the first card and goes to the cluster of another card; it stops half way and stays dashed, gray. At the last sentence a question mark stands on the dashed line.

1. At home, Felix opens his page on GitHub, where he keeps his work.
2. He sees many folders: test-docker, test-helm, try-prometheus, and more.
3. In one folder, a container says hello. In another one, a graph shows invented numbers.
4. Each folder has its own small app, and each test ended with a good result.
5. But no container of one folder ever ran in the cluster of another folder.
6. So no test told him if the parts also work together.

### 3. Two good parts, and nothing starts

**Picture:** Two large cards with a gap between them. Left: “Part 1: the build”, an image as a small package, with the name bookshop:1.0; at “its own test” it starts, green tick. Right: “Part 2: the file for the cluster”, an editor with one line, image: bookshop:v1.0; green tick “no error in the file”. At “together” the two cards move towards each other, and the names stand one above the other: bookshop:1.0 and bookshop:v1.0. The letter v gets a red mark, and at “nothing starts” a red cross stands at the gap, not on a card. At “joint” the gap gets this name in blue. A small note: “Example”.

1. How can two good parts make a system that does not run? Take a small example.
2. The first part builds an image, the package of the app. Its name is bookshop:1.0.
3. The second part is a file for the cluster. It asks for bookshop:v1.0.
4. Each part passes its own test. The image starts on the laptop, and the file has no error.
5. But together, nothing starts, because no image has the name with the v.
6. The fault is not in one of the parts. It is at the place where they meet.
7. Such a place is called a joint. You find its fault only when you run both parts together.

### 4. The carpenter makes a chair

**Picture:** Soft 3D: a small workshop with a bench. A young carpenter with a saw, a plane, a pot of glue. At “small piece of wood” some small pieces lie in a row on a shelf, each with one cut or one hole. At “one chair” the parts of a chair lie on the bench: a seat, four legs, a back. At “fit” the legs go into the seat, one after the other. At “pulls” the carpenter pulls at one leg, and it holds. At “heavy person” a heavy person comes and sits down, and the chair holds.

1. A young carpenter learns for some years: the saw, the plane, the glue.
2. For each tool, a small piece of wood on the shelf shows the practice.
3. At the end, the carpenter makes one chair. This is the final piece.
4. No tool in it is new. But now, each leg must fit into the seat.
5. Where two pieces of wood meet, the carpenter pulls, to see if they hold.
6. Then a heavy person sits down. The chair holds, and each visitor can see it.

### 5. The chair and the system

**Picture:** The chair stays at the left, small, in soft 3D. At the right flat, each pair at its word: the tools and the tools of the course; the chair and “final project”; the pull at a leg and “a check”; the heavy person and “break it on purpose”. At “one thing is different” the pairs get pale. Then two lines of time: the chair is a straight line, “ready one time”; the system has a new small mark each week, and a tick must come again at each mark.

1. The tools of the carpenter stand for the tools of this course.
2. The chair stands for the final project: one thing in which all parts must hold together.
3. The pull at each leg is a check, one for each place.
4. And the heavy person is the day when you break your own system on purpose.
5. One thing is different. A chair is ready one time, and then it stays the same.
6. A system changes each week. So its checks must run again and again.

### 6. What is a final project?

**Picture:** Flat. In the middle the app, a page “Bookshop” on a phone with two parts: the line “Welcome to the Bookshop.” and a button “Order a book”. At “order” a small order goes from the page to the known sign of Redis, and the counter there goes from 41 to 42. At “one wish” a laptop comes at the far left and a visitor with a phone at the far right. A long pale way goes from the one to the other, still empty. The new greeting stands on the laptop. At “everything between” the way gets a blue frame with the name “final project”.

1. So Felix begins again, with only one app: the Bookshop. It does two things.
2. It shows a greeting, the first line of its page, and it takes orders for books.
3. Redis, a small store, counts the orders: this is order number forty-two.
4. Now he has one wish. He changes the greeting on his laptop, and the visitors read the new one.
5. Everything between the laptop and the visitors belongs to his system.
6. This is a final project: one app, one change, and the full way from you to your users.

### 7. What is a stage?

**Picture:** The long way of step 6, larger. The greeting is one small card that moves from the left to the right, and changes its form at each place. At “a line in a file” it lies in an editor on the laptop. At “Git” it goes to a second computer, the Git server. At “image” it goes into a package, an image. At “the cluster” the package goes into the cluster and becomes a running container; a visitor reads the greeting. Then the way gets cuts between these places. At “stage” one piece gets its name in blue. At “look at it” an eye stands at each cut. At “fourteen” the line below says: 14 such places, so 14 stages.

1. The full way is too long to build in one evening. So Felix cuts it into pieces.
2. Look at the greeting. First, it is a line in a file on the laptop.
3. Git brings this line to a server. Now, a second computer has it.
4. A build packs it into an image. Now, each server can start it.
5. The cluster starts the image. Now, a visitor can read the greeting.
6. Each piece leaves a result, and the next piece needs this result. Such a piece is a stage.
7. So cut the way where a result goes from one part to the next. There, you can look at it.
8. In his full system, Felix finds fourteen such places. So he has fourteen stages.

### 8. When is a stage ready?

**Picture:** Two persons with a cloud: Felix at ten o'clock, “It looks good”, with the page of the shop; a friend at eleven o'clock, “I see nothing”, with an empty page. At “Both are right” a clock turns between them. Then the terminal: curl -f localhost:8068, the answer Welcome to the Bookshop., then echo $? and 0. Beside it the same with no shop: echo $? and 7. The 0 gets a green card “PASS”, the 7 a red card “FAIL”. At “acceptance check” the name comes in blue over the command.

1. When is a stage ready? At ten, Felix opens the page of his shop, and says: it looks good.
2. At eleven, a friend opens the same page and sees nothing. Both are right, for their moment.
3. So a look is no proof. A command is better, because it asks the same question each time.
4. Curl asks for the page. The page comes, and the command ends with the number zero: pass.
5. No page comes, and it ends with another number: fail.
6. This is an acceptance check: one command for one stage, and it says only pass or fail.
7. The name says it: when it passes, you accept the stage. You need no opinion.

### 9. Fourteen checks, and nothing runs

**Picture:** The terminal, folder bookshop-final, no branch yet. typed: ./check.sh. A pause at “take a guess”: the window shows only the command, and beside it a card “? of 14”. Then the output comes: the first three lines and the last line (notes), with ... between them. Beside the terminal a panel with fourteen lamps, all gray; at “fail” all get a red ring. At “list of work” the panel gets the title “To do: 14”. At the last sentence one lamp as an example: green on an empty table, with a yellow question mark.

1. Felix writes the checks before he builds the system: one small file for each stage.
2. A short script, check.sh, runs all of them.
3. At this moment, no part of the system runs. What does the script say? Take a guess.
4. Zero pass, and fourteen fail.
5. He is happy with this, for two reasons. First, he now has his list of work.
6. Second, each check showed that it can say fail.
7. If a check is green when nothing runs, it looks at the wrong thing.

### 10. Four questions, fourteen stages

**Picture:** The big picture, for the camera: the long way from the laptop at the left to the visitors at the right, with fourteen pale places. At each question one field gets its color and its name: “Build” (3 places, at the left), “Run” (3 places, in the middle), “Watch” (5 places, above the middle), “Protect” (3 places, below the middle). The names of the single stages come only as small words. At the last sentence all fourteen lamps are pale, and the counter says 0 of 14.

1. Fourteen stages are too many for one look. But they answer only four questions.
2. Build: how does a change become a package? These are three stages.
3. Run: where does the package run, and who brings it there? Three more.
4. Watch: how do you see from outside that all is well? Five stages.
5. Protect: what if something is lost, or somebody makes a mistake? The last three.
6. Each stage comes from a lesson of this course. The page has the full table with the links.

### 11. Build: code, image, pipeline

**Picture:** Camera into the field “Build” of the big picture. Place 1, “code”: a folder goes from the Git server into an empty box, and three small tests get ticks. At “forgets to push” one file stays on the laptop, and the lamp is red for a moment (marked “what if”), then the picture goes back. Place 2, “image”: a package in a registry, with a small sign “user 10001, not root”. Place 3, “pipeline”: three small steps in a row, test, build, write into Git. At “stands in” a small card on the laptop: “runner.py, in the place of GitHub Actions”. At the end three lamps are green, and the counter says 3 of 14.

1. The first group is build. Stage one is the code.
2. The check gets a fresh copy from the Git server, and runs the tests of the shop there.
3. So it also says fail when Felix forgets to push a file.
4. Stage two is the image. Is it in the registry, the store for images?
5. And does its program run without root, the user who can do everything?
6. Stage three is the pipeline, the steps that a machine does after each push.
7. At GitHub, this machine is a runner. Here, a small program on the laptop stands in for it.
8. The script says: three pass, eleven fail.

### 12. Run: servers, cluster, Argo CD

**Picture:** Camera into the field “Run”. Place 4, “servers”: a door (nginx) in front of the cluster and a screen for graphs (Grafana), and between them the file main.tf; at “no difference” an equal sign. Place 5, “cluster”: the cluster with two copies of the shop and Redis; a visitor asks through the door and reads “Welcome to the Bookshop.”. Place 6, “Argo CD”: the text in Git at the left, the cluster at the right, and Argo CD between them with an equal sign and the last commit. Three more lamps get green, the counter says 6 of 14.

1. The second group is run. Stage four: two servers beside the cluster.
2. One is the door for the visitors, and the other one shows graphs. Terraform made both from files.
3. The check asks Terraform: is there a difference between the files and the servers?
4. Stage five is the cluster, which runs two copies of the shop. The check asks for the front page.
5. Stage six is Argo CD. It reads Git, and makes the cluster equal to the last commit.
6. So Felix sends nothing into the cluster by hand. Six pass, eight fail.

### 13. Watch: numbers and an alarm

**Picture:** Camera into the field “Watch”, its left part. A small program “visitors” sends one order each second through the door of the shop. Place 7, “numbers”: Prometheus asks each of the two copies, and gets a number from each. Place 8, “alarm”: a scale from 0 to 100 percent with a mark at 5, and a clock with one minute. At “chance” one single red order among many, and the bell stays calm. At “new start” a short red piece of a few seconds, and the bell stays calm. Beside the bell a phone, silent, with the note “phone.py, in the place of a real phone”.

1. The third group is watch. A small program plays the visitors: one order in each second.
2. Stage seven is the numbers. Prometheus asks both copies again and again: how many orders?
3. Stage eight is an alarm. It rings when more than five of one hundred orders fail for one minute.
4. Why five? One single lost order can be chance, and it must not wake a person.
5. Why one minute? A copy that starts again needs a few seconds. The alarm must not ring for this.
6. But a real fault must not wait longer, because each second costs an order.

### 14. Watch: graphs, log lines, traces

**Picture:** Camera into the right part of the field “Watch”. Place 9, “dashboard”: the page Bookshop with three small graphs and a list. Place 10, “logs”: two copies, and from each one lines go into one store, Loki. Place 11, “traces”: one order as two bars, one below the other: “POST /order” and in it “INCRBY”, the call to Redis. At the last sentence five lamps get green, one after the other, and the counter says 11 of 14.

1. Stage nine is a dashboard, one page with graphs. The check asks if each graph gets values.
2. Stage ten is the log. Each copy writes a line for each order, and one store keeps all lines.
3. The check looks for lines from the last five minutes. An old line proves nothing about now.
4. Stage eleven is the trace: the way of one single order, with the time of each step.
5. The check sends an order with its own number, and looks for exactly this number.
6. Eleven pass, three fail.

### 15. Protect: backup, signature, rules

**Picture:** Camera into the field “Protect”. Place 12, “backup”: the store Redis with the number 213; a copy goes into a second, empty Redis, and there the same number comes. Place 13, “signature”: an image with a seal goes through the gate of the cluster; an image with no seal is stopped (green shield, the protection works). Place 14, “rules”: a card “team: ?” is stopped at the gate; beside it a small robot with an eye, and a crossed-out bin. The last three lamps get green, the counter says 14 of 14.

1. The last group is protect. Stage twelve is a backup, a second copy of the orders.
2. The check starts an empty Redis with the newest copy, and counts. So it proves the way back too.
3. Stage thirteen is the signature. The pipeline signs each image, and this proves who built it.
4. The cluster refuses an image of the shop with no signature.
5. Stage fourteen is two rules. Each part of the shop must name its team, so you know whom to ask.
6. And a helper, for example an AI agent, can look at the shop, but it cannot delete.
7. Fourteen pass, zero fail.

### 16. One good line, and red

**Picture:** The editor with redis.yaml: one new line, green, limits: {memory: 100Mi}. Then the terminal: git push, then ./check.sh run with its three lines (notes): stages 04 and 05 PASS, stage 06 FAIL “shop OutOfSync Healthy”. At “write the label” the message of the gate comes large (notes). In the big picture small at the right: the new file stands in front of the gate, stopped; behind the gate the old Redis goes on, green. At “older than the rule” two dates of the story: the file of Redis, then the rule.

1. The next day, Felix gives Redis a limit for its memory, one line in a file.
2. Such a limit protects the other programs on the same server. It is a good line.
3. He pushes the change, and runs the checks. Stage six is red.
4. The cluster did not take the change. Its message says: write the label team.
5. Redis has no team name, because its file is older than the rule. So the new rule refuses it.
6. The shop still sells books: the old Redis goes on. Only the change stays outside.

### 17. A joint that no lesson showed

**Picture:** Two green cards side by side: “limit for the memory” and “rule: name the team”, each with a tick. They move together, and the gap between them gets a red cross and the blue name “joint”, as in step 3. At “stage six” the lamp 6 in the panel of fourteen lamps is red, all others are green. The editor: one word more, team: felix, green. At “fourteen” lamp 6 gets green again, and the counter says 14 of 14.

1. The limit is right. The rule is right too. Only together, they are red.
2. This is a joint, as with the two names before. No single practice shows it.
3. But the list of checks named the place at once: stage six, the way from Git into the cluster.
4. Felix writes the team name into the file of Redis, and pushes. All fourteen pass again.
5. This is why he runs the full list after each change, and not only the newest check.

### 18. One small change

**Picture:** The editor with app.py: the line GREETING = "Welcome to the Bookshop." gets the new text "Which book do you read next? Welcome to the Bookshop." (red line away, green line in). The terminal: git commit -am "A new greeting", then typed: git push. At “the last thing” his hands leave the keyboard. A clock starts at 0. At “guess” three cards: “10 seconds”, “1 minute”, “5 minutes”, all gray, with a question mark.

1. Now the question from the interview: can you show us a change?
2. Felix changes one line, the greeting. The new one asks: which book do you read next?
3. He makes a commit, and types git push. This is the last thing that he does.
4. How long is the way to the first visitor? Ten seconds, one minute, or five? Take a guess.

### 19. The way of the change

**Picture:** The big picture, seen in full, with a clock. The change is one small bright card. It goes from the laptop to the Git server. At “sixteen seconds” the three steps of the pipeline get ticks, and the clock says 16 s. The number of the new image goes into the file in Git. Then the card stands still in front of Argo CD, and the clock runs. At “every few minutes” a dashed ring on a clock at Argo CD. At “four minutes” the clock says 237, and the first visitor reads the new greeting. Below, one bar for the time: pipeline, wait, new copies, with the wait as the longest piece. At the last sentence the counter of orders: 0 of 791 questions with no answer.

1. After sixteen seconds, the pipeline is green: the tests, the image and the signature.
2. Its last step writes the number of the new image into the files in Git.
3. Then nothing moves. Argo CD asks Git for news only every few minutes.
4. So the new commit waits for the next question. After that, the new copies start.
5. After four minutes, the first visitor reads the new greeting.
6. In six runs, it took from ninety-one seconds to six minutes. Most of it is the wait.
7. And in this run, the shop was open all the time: no visitor got an error.

### 20. Three tools, one version

**Picture:** Three windows side by side, each at its word. Left the dashboard, the graph “Paid orders each second” with two lines: 8639de0 goes down to zero, and bb5c0ca goes up. In the middle one line of the log, large, with "version": "bb5c0ca". At the right the list of commits, git log, with the line bb5c0ca A new greeting. At “the same” these seven signs light up in all three windows in one color.

1. What did the change do inside the shop? Each copy knows its version.
2. The version is the first seven signs of the id of the commit that made this image.
3. On the dashboard, the line of the old version goes down to zero, and a new line goes up.
4. In the log, each order has the same seven signs, and Git has them too.
5. So if orders fail after ten o'clock, Felix can see which version took them.
6. Then Git says which line changed, who changed it, and why.

### 21. What is a game day?

**Picture:** The panel with fourteen green lamps. A phone beside it, silent. At “calm” two cards with a question mark: “All is well” and “The bell is broken”; both show the same silent phone. At “break” a hand comes near the plug of one part of the system. At “game day” the name comes in blue. Then a sheet of paper, “What I expect”, and three lines come at their words: “1 I stop Redis”, “2 the orders fail”, “3 after one minute, the phone rings”.

1. All lamps are green. But one thing stays open: does the phone ring when the shop breaks?
2. It was calm all the time. All is well, or the bell is broken. Both look the same.
3. To know it, something must break. Better today, at his desk, than in a night.
4. You break one part of your own system on purpose, and look at what happens. This is a game day.
5. First, Felix writes down what he expects. Without this, each result looks right afterwards.
6. He writes: I stop Redis. The orders fail, and after one minute, the phone rings.

### 22. The first try

**Picture:** The terminal, typed: kubectl -n shop scale deployment/redis --replicas=0, and its answer deployment.apps/redis scaled. A pause: the sheet “What I expect” beside it. Then in the big picture Redis goes away, and some orders turn red. At “eleven seconds” Redis is back, green, with an arrow from Argo CD to it; under the arrow “Git says: 1”. The phone stays silent. On the sheet, line 3 gets a crossed-out mark in blue (“not so”), not in red.

1. Felix stops Redis by hand: zero copies. Now look at his list. Does the phone ring?
2. Some orders fail. But after eleven seconds, Redis is back, and the phone is silent.
3. Who repaired it? Argo CD. The files in Git say: one copy of Redis.
4. It saw a difference, and set the number back. Eleven seconds are too short for the alarm.
5. So his guess was wrong. For a game day, this is a good result: now he knows his system better.

### 23. The fault comes through Git

**Picture:** The editor with redis.yaml: replicas: 1 becomes replicas: 0. The terminal: git commit -am "Save memory", git push. A pause at “guess”: three gray cards, “Argo CD”, “orders”, “phone”, each with a question mark. Then in the big picture: Argo CD takes the commit, Redis goes away. Card 1: “Synced, Healthy”, green. Card 2: “503”, red. At “the plan” the text in Git and the cluster stand side by side with an equal sign, and both say 0.

1. A real fault often comes in another way. Somebody writes a wrong number into Git.
2. Felix does this now: zero copies of Redis, with the reason, save memory. Then he pushes it.
3. What do you expect from Argo CD this time? Take a guess.
4. It takes the commit, and stops Redis. Then it says: synced and healthy.
5. For Argo CD, all is well, because the cluster is equal to Git.
6. But the plan itself is wrong, and each order fails.

### 24. The phone rings

**Picture:** One line of time from the first failed order. At “seventy-two seconds” the phone rings, with the text of the alarm (notes). Then three windows at their words: the graph “Failed orders each second” goes up from zero; one line of the log, large, "event": "order failed", "reason": "no answer from Redis"; the trace of one order with two bars, POST /order and INCRBY, both red. At “Redis” the same word lights up in the log and at the trace.

1. Seventy-two seconds after the first lost order, the phone rings. Orders fail.
2. The rule waits one minute, and its message needs a few seconds more. So the bell works.
3. The dashboard shows since when: the line of the failed orders goes up.
4. The log says why: no answer from Redis.
5. And the trace of one order shows where: the step to Redis has the error.
6. Since when, why, and where: now he knows the place to repair.

### 25. A hole in the list

**Picture:** The terminal with ./check.sh, only the lines that matter (notes): 05 cluster PASS, 08 alarm FAIL, 12 backup FAIL and the last line. At “stage five” its PASS gets a yellow question mark. Beside it the shop as a phone page: the greeting is there, and the button “Order a book” gives “order failed”. Then the check as one line in an editor: the old question GET /, and below it, green, the new one, POST /order. The terminal once more, one line: FAIL 05 cluster, “the page is there, and the order fails”.

1. While Redis is gone, Felix runs his list. Thirteen stages pass. Only the alarm says fail.
2. But look at stage five, the cluster: pass. And no visitor can buy a book.
3. Its check asks only for the front page, and this page does not need Redis.
4. So the check is true, and still blind for the thing that counts.
5. He changes it: now the check buys one book, as a visitor does. And it says fail.
6. This is a second good result of the game day. It found a hole in the list.

### 26. Back to green

**Picture:** The terminal: git revert --no-edit HEAD, git push, then ./now.sh with its line “Argo CD reads Git now”. The clock starts. In the big picture Redis comes back, the orders get green after four seconds. The phone shows the second message, OVER. The lamps get green, the last one is the alarm, at ninety-four seconds. Then the counter of Redis: 1543 before the fault and 2061 after it; the disk stands below Redis.

1. How does he go back? With Git, because the fault came through Git.
2. Git revert makes a new commit that does the opposite of the last one.
3. He does not want to wait, so a small script asks Argo CD to read Git now.
4. After four seconds, a visitor can buy again.
5. The alarm needs longer. It looks at a full minute, and this minute still has failed orders.
6. After ninety-four seconds, all fourteen are green, and the phone says: over.
7. The orders go on from the old number, because Redis keeps it on a disk.

### 27. What is a runbook?

**Picture:** A calendar turns from today to a night in three months; Felix in bed, the phone rings, a cloud “What did I do then?”. Then the file runbooks/orders-fail.md in the editor, four headings that come at their words: “How you see it”, “What you check”, “What helps”, “How you know that it is over”, each with one short line. At “runbook” the name comes in blue.

1. In three months, the same alarm rings at night. Does Felix still know what helped?
2. So he writes it down now, on one page: how you see the fault, and what you check first.
3. Then what helps, with the exact command. And how you know that it is over.
4. Such a page for one known fault is called a runbook.
5. Why now? Today he knows each step. And a tired person can follow a list.
6. It is only for faults that you know. For a new one, you still have to look.

### 28. What is a decision record?

**Picture:** An interview table: a person asks, in a cloud, “Why does the change wait three minutes?”. Then the file decisions/1-argo-asks-git.md in the editor, four lines that come at their words: “Decision”, “Why”, “Price”, “Look again when”. At “price” the line gets a blue mark. Beside the file the folder of the project: README.md, decisions, runbooks. At the last sentence the README with a picture of the full way and one line “how to start”.

1. The next question in an interview is not what, but why. Why does the change wait for minutes?
2. Felix chose this. The cluster asks Git, so a thief finds no key for the cluster in the pipeline.
3. The price is the wait. He writes this down, in four lines.
4. What he decided, why, what it costs, and when he looks at it again.
5. This is a decision record. Without the price, it is only praise.
6. His project has two of them, and a first page with a picture and the way to start it.

### 29. When is less enough?

**Picture:** Two shelves. Left “a small project”: five lamps in a row, code, pipeline, cluster, numbers, one alarm, all green, and a small chair. Right “fourteen half stages”: fourteen lamps, many yellow, and a chair with a loose leg. At “stays out” a third list, gray: “a real cloud”, “Java”, “a service mesh”, “many teams”, with a small note “own lessons”. At “your own app” the word bookshop is replaced by an empty name field.

1. All fourteen? No. A small system that holds together is better than a large one, half ready.
2. Begin with five. Code, pipeline and cluster bring a change. Numbers and an alarm show a fault.
3. Add a stage only when its check has a clear question.
4. Some parts of the course stay out here, for example a real cloud and a service mesh.
5. This small shop does not need them, and a part with no need is only more work.
6. And take your own app, not the Bookshop. You can explain best what you chose yourself.

### 30. Dos and don’ts

**Picture:** Two columns, dos green, don'ts red, each line at its word. Dos: “Write the check first”, “Run the full list after each change”, “Break one part each month”, “Write the price of a decision”. Don'ts: “A check that says pass when it cannot ask”, “A password in the project”, “A project that nobody can start”.

1. Do write the check before the stage. Then you see it fail one time.
2. Do run the full list after each change, because the faults are in the joints.
3. Do break one part again after some weeks. Your system is not the same any more.
4. Do not let a check say pass when it gets no answer. No answer is a fail.
5. Do not put a password into the project. Other people read it, and Git never forgets.
6. Do not keep the start in your head. Write it down, and test it in an empty folder.

### 31. What you can do now, and what not yet

**Picture:** Two columns with calm colors, no trophy. Left “You can”: “bring a change to users”, “prove each stage”, “find a fault with numbers, log and trace”, “undo it”. Right “Not yet”, gray, not red: “many users”, “a team on call”, “years of old decisions”, “a real bill”. At “one good next step” a card: “Give it to one other person”, with a second laptop that starts the project from the first page.

1. Here the course ends. What can you do now?
2. You can bring a change to users, prove each stage, find a fault, and take it back.
3. What can you not do yet? This system has one server, one user, and invented visitors.
4. A real company has thousands of users, a bill, old systems, and a team that must agree.
5. No course can give you that. You learn it at work, beside people who do it.
6. One good next step: give your project to one other person, and say nothing.
7. Can this person start it, and get all checks green? Each question is your next task.

### 32. One change, live, and your turn

**Picture:** Felix in the video call of his next interview: two faces, and his shared screen with the profile page of step 1. The pinned place is not empty any more: “bookshop”, with the picture of the full way and fourteen green ticks. At “git push” the change goes the full way in the small picture. The voice does not say that he gets the job, so the picture does not show it. Then the page gets empty for the viewer: a file check.sh with one line, and one lamp, red: “0 pass, 1 fail”.

1. Some weeks later, Felix has the next interview. Again they ask: what did you make?
2. He shares his screen, changes one line, and types git push.
3. While the change is on its way, he tells them what broke, and what he changed after it.
4. Nobody can promise him the job. But this time, he has an answer.
5. Now it is your turn. Choose your own small app, and make one file with your stages.
6. Write the first check today, and start it, even if nothing runs yet.
7. It says fail. And with this, your project begins.
