"""The script of the film of d68, "Your own final project". Run: python3 redo/brief/gen/d68_story.py      writes videos/story/d68/story.json and commands.txt
The outputs come from redo/brief/runs/d68/ (film.log, boxes.log). V holds each measured value in the words of the voice."""
import json, pathlib
OUT = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d68"
from d68_values import V
V = {**V, "FAILSAY": "Thirteen stages pass. Only the alarm says fail.", "WAITSAY": "Most of it is the wait.",
     "NOFAIL": "no visitor got an error" if not V["LOST"] else f"of {V['ASKED']} questions, only {V['LOST']} got no answer",
     "LIMIT": "The times are from one laptop (redo/brief/runs/d68). The way of the change needed " + V["WAYS"] + " in " + V["RUNS"] + " runs, because each push comes at another moment before the next question of Argo CD."}
S = []


def step(title, picture, lines, **more): S.append({"title": title, "picture": picture % V, **more, "lines": [l.strip() % V for l in lines.strip().split("\n")]})


step("Nothing to show", "Felix sits on the stairs in front of his house in the morning, his phone in his hand (cu4-stairs). No panel here: the form is the real page, large. First the phone with the mail: “Thank you for the interview”, and at “chose a person” the line “We chose a person who showed us a system that runs”. At “what did you make” the sign “Expected: One running system”, at “no answer” the sign “Wrong: Only small tests”, red. At “each small practice” the large page comes: his profile on GitHub, with a long list of folders, test-docker, test-helm, try-prometheus and more, each with a small green tick. At “nothing to show” the place for the pinned project at the top of the page is empty, with a dashed red line. At the title the cure on the same page: one project fills this place, “bookshop”, with a picture of the full way from a laptop to a phone, and a green tick for each stage.", """
    Felix sits on the stairs in front of his house, and reads the answer to his interview.
    It says: you know the tools well. But we chose a person who showed us a system that runs.
    In the interview, they asked him: what did you make? He had no answer.
    He finished each lesson of this course, and each small practice was green.
    But the parts never worked together, so he had nothing to show.
    The cure is a final project: one app, and one small change that goes the full way to its users.
    In this video, you see fourteen stages, a check for each one, and how to break your own system.""",
    open={"problem": "Felix did many small tests, and each one was green. But the parts never worked together, so he has no system to show.", "topic": "Your own final project", "promise": "You see fourteen stages, a check for each one, and how to break your own system on purpose."}, more={"3": 0.4, "5": 0.5})
step("Many small tests", "Felix at his desk with his laptop. The page of his profile, larger: the folders as cards, test-docker, test-helm, try-prometheus, first-cluster and others, each with a green tick. At “container” the card test-docker opens: a small container that says “hello”. At “invented numbers” the card try-prometheus opens: a graph. At “its own small app” each card shows another small app sign. At “never ran” a line begins at the container of the first card and goes to the cluster of another card; it stops half way and stays dashed, gray. At the last sentence a question mark stands on the dashed line.", """
    At home, Felix opens his page on GitHub, where he keeps his work.
    He sees many folders: test-docker, test-helm, try-prometheus, and more.
    In one folder, a container says hello. In another one, a graph shows invented numbers.
    Each folder has its own small app, and each test ended with a good result.
    But no container of one folder ever ran in the cluster of another folder.
    So no test told him if the parts also work together.""")
step("Two good parts, and nothing starts", "Two large cards with a gap between them. Left: “Part 1: the build”, an image as a small package, with the name bookshop:1.0; at “its own test” it starts, green tick. Right: “Part 2: the file for the cluster”, an editor with one line, image: bookshop:v1.0; green tick “no error in the file”. At “together” the two cards move towards each other, and the names stand one above the other: bookshop:1.0 and bookshop:v1.0. The letter v gets a red mark, and at “nothing starts” a red cross stands at the gap, not on a card. At “joint” the gap gets this name in blue. A small note: “Example”.", """
    How can two good parts make a system that does not run? Take a small example.
    The first part builds an image, the package of the app. Its name is bookshop:1.0.
    The second part is a file for the cluster. It asks for bookshop:v1.0.
    Each part passes its own test. The image starts on the laptop, and the file has no error.
    But together, nothing starts, because no image has the name with the v.
    The fault is not in one of the parts. It is at the place where they meet.
    Such a place is called a joint. You find its fault only when you run both parts together.""", more={"5": 0.4})
step("The carpenter makes a chair", "Soft 3D: a small workshop with a bench. A young carpenter with a saw, a plane, a pot of glue. At “small piece of wood” some small pieces lie in a row on a shelf, each with one cut or one hole. At “one chair” the parts of a chair lie on the bench: a seat, four legs, a back. At “fit” the legs go into the seat, one after the other. At “pulls” the carpenter pulls at one leg, and it holds. At “heavy person” a heavy person comes and sits down, and the chair holds.", """
    A young carpenter learns for some years: the saw, the plane, the glue.
    For each tool, a small piece of wood on the shelf shows the practice.
    At the end, the carpenter makes one chair. This is the final piece.
    No tool in it is new. But now, each leg must fit into the seat.
    Where two pieces of wood meet, the carpenter pulls, to see if they hold.
    Then a heavy person sits down. The chair holds, and each visitor can see it.""")
step("The chair and the system", "The chair stays at the left, small, in soft 3D. At the right flat, each pair at its word: the tools and the tools of the course; the chair and “final project”; the pull at a leg and “a check”; the heavy person and “break it on purpose”. At “one thing is different” the pairs get pale. Then two lines of time: the chair is a straight line, “ready one time”; the system has a new small mark each week, and a tick must come again at each mark.", """
    The tools of the carpenter stand for the tools of this course.
    The chair stands for the final project: one thing in which all parts must hold together.
    The pull at each leg is a check, one for each place.
    And the heavy person is the day when you break your own system on purpose.
    One thing is different. A chair is ready one time, and then it stays the same.
    A system changes each week. So its checks must run again and again.""")
step("What is a final project?", "Flat. In the middle the app, a page “Bookshop” on a phone with two parts: the line “Welcome to the Bookshop.” and a button “Order a book”. At “order” a small order goes from the page to the known sign of Redis, and the counter there goes from 41 to 42. At “one wish” a laptop comes at the far left and a visitor with a phone at the far right. A long pale way goes from the one to the other, still empty. The new greeting stands on the laptop. At “everything between” the way gets a blue frame with the name “final project”.", """
    So Felix begins again, with only one app: the Bookshop. It does two things.
    It shows a greeting, the first line of its page, and it takes orders for books.
    Redis, a small store, counts the orders: this is order number forty-two.
    Now he has one wish. He changes the greeting on his laptop, and the visitors read the new one.
    Everything between the laptop and the visitors belongs to his system.
    This is a final project: one app, one change, and the full way from you to your users.""")
step("What is a stage?", "The long way of step 6, larger. The greeting is one small card that moves from the left to the right, and changes its form at each place. At “a line in a file” it lies in an editor on the laptop. At “Git” it goes to a second computer, the Git server. At “image” it goes into a package, an image. At “the cluster” the package goes into the cluster and becomes a running container; a visitor reads the greeting. Then the way gets cuts between these places. At “stage” one piece gets its name in blue. At “look at it” an eye stands at each cut. At “fourteen” the line below says: 14 such places, so 14 stages.", """
    The full way is too long to build in one evening. So Felix cuts it into pieces.
    Look at the greeting. First, it is a line in a file on the laptop.
    Git brings this line to a server. Now, a second computer has it.
    A build packs it into an image. Now, each server can start it.
    The cluster starts the image. Now, a visitor can read the greeting.
    Each piece leaves a result, and the next piece needs this result. Such a piece is a stage.
    So cut the way where a result goes from one part to the next. There, you can look at it.
    In his full system, Felix finds fourteen such places. So he has fourteen stages.""", more={"6": 0.4})
step("When is a stage ready?", "Two persons with a cloud: Felix at ten o'clock, “It looks good”, with the page of the shop; a friend at eleven o'clock, “I see nothing”, with an empty page. At “Both are right” a clock turns between them. Then the terminal: curl -f localhost:8068, the answer Welcome to the Bookshop., then echo $? and 0. Beside it the same with no shop: echo $? and 7. The 0 gets a green card “PASS”, the 7 a red card “FAIL”. At “acceptance check” the name comes in blue over the command.", """
    When is a stage ready? At ten, Felix opens the page of his shop, and says: it looks good.
    At eleven, a friend opens the same page and sees nothing. Both are right, for their moment.
    So a look is no proof. A command is better, because it asks the same question each time.
    Curl asks for the page. The page comes, and the command ends with the number zero: pass.
    No page comes, and it ends with another number: fail.
    This is an acceptance check: one command for one stage, and it says only pass or fail.
    The name says it: when it passes, you accept the stage. You need no opinion.""", more={"6": 0.4})
step("Fourteen checks, and nothing runs", "The terminal, folder bookshop-final, no branch yet. typed: ./check.sh. A pause at “take a guess”: the window shows only the command, and beside it a card “? of 14”. Then the output comes: the first three lines and the last line (notes), with ... between them. Beside the terminal a panel with fourteen lamps, all gray; at “fail” all get a red ring. At “list of work” the panel gets the title “To do: 14”. At the last sentence one lamp as an example: green on an empty table, with a yellow question mark.", """
    Felix writes the checks before he builds the system: one small file for each stage.
    A short script, check.sh, runs all of them.
    At this moment, no part of the system runs. What does the script say? Take a guess.
    Zero pass, and fourteen fail.
    He is happy with this, for two reasons. First, he now has his list of work.
    Second, each check showed that it can say fail.
    If a check is green when nothing runs, it looks at the wrong thing.""", more={"3": 1.2, "4": 0.4})
step("Four questions, fourteen stages", "The big picture, for the camera: the long way from the laptop at the left to the visitors at the right, with fourteen pale places. At each question one field gets its color and its name: “Build” (3 places, at the left), “Run” (3 places, in the middle), “Watch” (5 places, above the middle), “Protect” (3 places, below the middle). The names of the single stages come only as small words. At the last sentence all fourteen lamps are pale, and the counter says 0 of 14.", """
    Fourteen stages are too many for one look. But they answer only four questions.
    Build: how does a change become a package? These are three stages.
    Run: where does the package run, and who brings it there? Three more.
    Watch: how do you see from outside that all is well? Five stages.
    Protect: what if something is lost, or somebody makes a mistake? The last three.
    Each stage comes from a lesson of this course. The page has the full table with the links.""")
step("Build: code, image, pipeline", "Camera into the field “Build” of the big picture. Place 1, “code”: a folder goes from the Git server into an empty box, and three small tests get ticks. At “forgets to push” one file stays on the laptop, and the lamp is red for a moment (marked “what if”), then the picture goes back. Place 2, “image”: a package in a registry, with a small sign “user 10001, not root”. Place 3, “pipeline”: three small steps in a row, test, build, write into Git. At “stands in” a small card on the laptop: “runner.py, in the place of GitHub Actions”. At the end three lamps are green, and the counter says 3 of 14.", """
    The first group is build. Stage one is the code.
    The check gets a fresh copy from the Git server, and runs the tests of the shop there.
    So it also says fail when Felix forgets to push a file.
    Stage two is the image. Is it in the registry, the store for images?
    And does its program run without root, the user who can do everything?
    Stage three is the pipeline, the steps that a machine does after each push.
    At GitHub, this machine is a runner. Here, a small program on the laptop stands in for it.
    The script says: three pass, eleven fail.""")
step("Run: servers, cluster, Argo CD", "Camera into the field “Run”. Place 4, “servers”: a door (nginx) in front of the cluster and a screen for graphs (Grafana), and between them the file main.tf; at “no difference” an equal sign. Place 5, “cluster”: the cluster with two copies of the shop and Redis; a visitor asks through the door and reads “Welcome to the Bookshop.”. Place 6, “Argo CD”: the text in Git at the left, the cluster at the right, and Argo CD between them with an equal sign and the last commit. Three more lamps get green, the counter says 6 of 14.", """
    The second group is run. Stage four: two servers beside the cluster.
    One is the door for the visitors, and the other one shows graphs. Terraform made both from files.
    The check asks Terraform: is there a difference between the files and the servers?
    Stage five is the cluster, which runs two copies of the shop. The check asks for the front page.
    Stage six is Argo CD. It reads Git, and makes the cluster equal to the last commit.
    So Felix sends nothing into the cluster by hand. Six pass, eight fail.""")
step("Watch: numbers and an alarm", "Camera into the field “Watch”, its left part. A small program “visitors” sends one order each second through the door of the shop. Place 7, “numbers”: Prometheus asks each of the two copies, and gets a number from each. Place 8, “alarm”: a scale from 0 to 100 percent with a mark at 5, and a clock with one minute. At “chance” one single red order among many, and the bell stays calm. At “new start” a short red piece of a few seconds, and the bell stays calm. Beside the bell a phone, silent, with the note “phone.py, in the place of a real phone”.", """
    The third group is watch. A small program plays the visitors: one order in each second.
    Stage seven is the numbers. Prometheus asks both copies again and again: how many orders?
    Stage eight is an alarm. It rings when more than five of one hundred orders fail for one minute.
    Why five? One single lost order can be chance, and it must not wake a person.
    Why one minute? A copy that starts again needs a few seconds. The alarm must not ring for this.
    But a real fault must not wait longer, because each second costs an order.""")
step("Watch: graphs, log lines, traces", "Camera into the right part of the field “Watch”. Place 9, “dashboard”: the page Bookshop with three small graphs and a list. Place 10, “logs”: two copies, and from each one lines go into one store, Loki. Place 11, “traces”: one order as two bars, one below the other: “POST /order” and in it “INCRBY”, the call to Redis. At the last sentence five lamps get green, one after the other, and the counter says 11 of 14.", """
    Stage nine is a dashboard, one page with graphs. The check asks if each graph gets values.
    Stage ten is the log. Each copy writes a line for each order, and one store keeps all lines.
    The check looks for lines from the last five minutes. An old line proves nothing about now.
    Stage eleven is the trace: the way of one single order, with the time of each step.
    The check sends an order with its own number, and looks for exactly this number.
    Eleven pass, three fail.""")
step("Protect: backup, signature, rules", "Camera into the field “Protect”. Place 12, “backup”: the store Redis with the number %(BACKUP)s; a copy goes into a second, empty Redis, and there the same number comes. Place 13, “signature”: an image with a seal goes through the gate of the cluster; an image with no seal is stopped (green shield, the protection works). Place 14, “rules”: a card “team: ?” is stopped at the gate; beside it a small robot with an eye, and a crossed-out bin. The last three lamps get green, the counter says 14 of 14.", """
    The last group is protect. Stage twelve is a backup, a second copy of the orders.
    The check starts an empty Redis with the newest copy, and counts. So it proves the way back too.
    Stage thirteen is the signature. The pipeline signs each image, and this proves who built it.
    The cluster refuses an image of the shop with no signature.
    Stage fourteen is two rules. Each part of the shop must name its team, so you know whom to ask.
    And a helper, for example an AI agent, can look at the shop, but it cannot delete.
    Fourteen pass, zero fail.""", more={"7": 0.5})
step("One good line, and red", "The editor with redis.yaml: one new line, green, limits: {memory: 100Mi}. Then the terminal: git push, then ./check.sh run with its three lines (notes): stages 04 and 05 PASS, stage 06 FAIL “shop OutOfSync Healthy”. At “write the label” the message of the gate comes large (notes). In the big picture small at the right: the new file stands in front of the gate, stopped; behind the gate the old Redis goes on, green. At “older than the rule” two dates of the story: the file of Redis, then the rule.", """
    The next day, Felix gives Redis a limit for its memory, one line in a file.
    Such a limit protects the other programs on the same server. It is a good line.
    He pushes the change, and runs the checks. Stage six is red.
    The cluster did not take the change. Its message says: write the label team.
    Redis has no team name, because its file is older than the rule. So the new rule refuses it.
    The shop still sells books: the old Redis goes on. Only the change stays outside.""")
step("A joint that no lesson showed", "Two green cards side by side: “limit for the memory” and “rule: name the team”, each with a tick. They move together, and the gap between them gets a red cross and the blue name “joint”, as in step 3. At “stage six” the lamp 6 in the panel of fourteen lamps is red, all others are green. The editor: one word more, team: felix, green. At “fourteen” lamp 6 gets green again, and the counter says 14 of 14.", """
    The limit is right. The rule is right too. Only together, they are red.
    This is a joint, as with the two names before. No single practice shows it.
    But the list of checks named the place at once: stage six, the way from Git into the cluster.
    Felix writes the team name into the file of Redis, and pushes. All fourteen pass again.
    This is why he runs the full list after each change, and not only the newest check.""", more={"2": 0.3})
step("One small change", "The editor with app.py: the line GREETING = \"Welcome to the Bookshop.\" gets the new text \"Which book do you read next? Welcome to the Bookshop.\" (red line away, green line in). The terminal: git commit -am \"A new greeting\", then typed: git push. At “the last thing” his hands leave the keyboard. A clock starts at 0. At “guess” three cards: “10 seconds”, “1 minute”, “5 minutes”, all gray, with a question mark.", """
    Now the question from the interview: can you show us a change?
    Felix changes one line, the greeting. The new one asks: which book do you read next?
    He makes a commit, and types git push. This is the last thing that he does.
    How long is the way to the first visitor? Ten seconds, one minute, or five? Take a guess.""", more={"4": 1.4})
step("The way of the change", "The big picture, seen in full, with a clock. The change is one small bright card. It goes from the laptop to the Git server. At “%(PIPE)s” the three steps of the pipeline get ticks, and the clock says %(PIPE_N)s s. The number of the new image goes into the file in Git. Then the card stands still in front of Argo CD, and the clock runs. At “every few minutes” a dashed ring on a clock at Argo CD. At “%(WAY)s” the clock says %(WAY_N)s, and the first visitor reads the new greeting. Below, one bar for the time: pipeline, wait, new copies, with the wait as the longest piece. At the last sentence the counter of orders: %(FAILED)s.", """
    After %(PIPE)s, the pipeline is green: the tests, the image and the signature.
    Its last step writes the number of the new image into the files in Git.
    Then nothing moves. Argo CD asks Git for news only every few minutes.
    So the new commit waits for the next question. After that, the new copies start.
    After %(WAY)s, the first visitor reads the new greeting.
    In %(RUNS)s runs, it took from %(MIN)s to %(MAX)s. %(WAITSAY)s
    And in this run, the shop was open all the time: %(NOFAIL)s.""", more={"3": 0.6})
step("Three tools, one version", "Three windows side by side, each at its word. Left the dashboard, the graph “Paid orders each second” with two lines: %(OLD)s goes down to zero, and %(NEW)s goes up. In the middle one line of the log, large, with \"version\": \"%(NEW)s\". At the right the list of commits, git log, with the line %(NEW)s A new greeting. At “the same” these seven signs light up in all three windows in one color.", """
    What did the change do inside the shop? Each copy knows its version.
    The version is the first seven signs of the id of the commit that made this image.
    On the dashboard, the line of the old version goes down to zero, and a new line goes up.
    In the log, each order has the same seven signs, and Git has them too.
    So if orders fail after ten o'clock, Felix can see which version took them.
    Then Git says which line changed, who changed it, and why.""")
step("What is a game day?", "The panel with fourteen green lamps. A phone beside it, silent. At “calm” two cards with a question mark: “All is well” and “The bell is broken”; both show the same silent phone. At “break” a hand comes near the plug of one part of the system. At “game day” the name comes in blue. Then a sheet of paper, “What I expect”, and three lines come at their words: “1 I stop Redis”, “2 the orders fail”, “3 after one minute, the phone rings”.", """
    All lamps are green. But one thing stays open: does the phone ring when the shop breaks?
    It was calm all the time. All is well, or the bell is broken. Both look the same.
    To know it, something must break. Better today, at his desk, than in a night.
    You break one part of your own system on purpose, and look at what happens. This is a game day.
    First, Felix writes down what he expects. Without this, each result looks right afterwards.
    He writes: I stop Redis. The orders fail, and after one minute, the phone rings.""", more={"4": 0.4})
step("The first try", "The terminal, typed: kubectl -n shop scale deployment/redis --replicas=0, and its answer deployment.apps/redis scaled. A pause: the sheet “What I expect” beside it. Then in the big picture Redis goes away, and some orders turn red. At “%(HAND)s” Redis is back, green, with an arrow from Argo CD to it; under the arrow “Git says: 1”. The phone stays silent. On the sheet, line 3 gets a crossed-out mark in blue (“not so”), not in red.", """
    Felix stops Redis by hand: zero copies. Now look at his list. Does the phone ring?
    Some orders fail. But after %(HAND)s, Redis is back, and the phone is silent.
    Who repaired it? Argo CD. The files in Git say: one copy of Redis.
    It saw a difference, and set the number back. Eleven seconds are too short for the alarm.
    So his guess was wrong. For a game day, this is a good result: now he knows his system better.""", more={"1": 1.0})
step("The fault comes through Git", "The editor with redis.yaml: replicas: 1 becomes replicas: 0. The terminal: git commit -am \"Save memory\", git push. A pause at “guess”: three gray cards, “Argo CD”, “orders”, “phone”, each with a question mark. Then in the big picture: Argo CD takes the commit, Redis goes away. Card 1: “Synced, Healthy”, green. Card 2: “503”, red. At “the plan” the text in Git and the cluster stand side by side with an equal sign, and both say 0.", """
    A real fault often comes in another way. Somebody writes a wrong number into Git.
    Felix does this now: zero copies of Redis, with the reason, save memory. Then he pushes it.
    What do you expect from Argo CD this time? Take a guess.
    It takes the commit, and stops Redis. Then it says: synced and healthy.
    For Argo CD, all is well, because the cluster is equal to Git.
    But the plan itself is wrong, and each order fails.""", more={"3": 1.0})
step("The phone rings", "One line of time from the first failed order. At “%(RING)s” the phone rings, with the text of the alarm (notes). Then three windows at their words: the graph “Failed orders each second” goes up from zero; one line of the log, large, \"event\": \"order failed\", \"reason\": \"no answer from Redis\"; the trace of one order with two bars, POST /order and INCRBY, both red. At “Redis” the same word lights up in the log and at the trace.", """
    %(RING_CAP)s after the first lost order, the phone rings. Orders fail.
    The rule waits one minute, and its message needs a few seconds more. So the bell works.
    The dashboard shows since when: the line of the failed orders goes up.
    The log says why: no answer from Redis.
    And the trace of one order shows where: the step to Redis has the error.
    Since when, why, and where: now he knows the place to repair.""")
step("A hole in the list", "The terminal with ./check.sh, only the lines that matter (notes): 05 cluster PASS, 08 alarm FAIL, 12 backup FAIL and the last line. At “stage five” its PASS gets a yellow question mark. Beside it the shop as a phone page: the greeting is there, and the button “Order a book” gives “order failed”. Then the check as one line in an editor: the old question GET /, and below it, green, the new one, POST /order. The terminal once more, one line: FAIL 05 cluster, “the page is there, and the order fails”.", """
    While Redis is gone, Felix runs his list. %(FAILSAY)s
    But look at stage five, the cluster: pass. And no visitor can buy a book.
    Its check asks only for the front page, and this page does not need Redis.
    So the check is true, and still blind for the thing that counts.
    He changes it: now the check buys one book, as a visitor does. And it says fail.
    This is a second good result of the game day. It found a hole in the list.""", more={"2": 0.5})
step("Back to green", "The terminal: git revert --no-edit HEAD, git push, then ./now.sh with its line “Argo CD reads Git now”. The clock starts. In the big picture Redis comes back, the orders get green after %(BACK)s. The phone shows the second message, OVER. The lamps get green, the last one is the alarm, at %(GREEN)s. Then the counter of Redis: %(BEFORE)s before the fault and %(AFTER)s after it; the disk stands below Redis.", """
    How does he go back? With Git, because the fault came through Git.
    Git revert makes a new commit that does the opposite of the last one.
    He does not want to wait, so a small script asks Argo CD to read Git now.
    After %(BACK)s, a visitor can buy again.
    The alarm needs longer. It looks at a full minute, and this minute still has failed orders.
    After %(GREEN)s, all fourteen are green, and the phone says: over.
    The orders go on from the old number, because Redis keeps it on a disk.""")
step("What is a runbook?", "A calendar turns from today to a night in three months; Felix in bed, the phone rings, a cloud “What did I do then?”. Then the file runbooks/orders-fail.md in the editor, four headings that come at their words: “How you see it”, “What you check”, “What helps”, “How you know that it is over”, each with one short line. At “runbook” the name comes in blue.", """
    In three months, the same alarm rings at night. Does Felix still know what helped?
    So he writes it down now, on one page: how you see the fault, and what you check first.
    Then what helps, with the exact command. And how you know that it is over.
    Such a page for one known fault is called a runbook.
    Why now? Today he knows each step. And a tired person can follow a list.
    It is only for faults that you know. For a new one, you still have to look.""", more={"4": 0.4})
step("What is a decision record?", "An interview table: a person asks, in a cloud, “Why does the change wait three minutes?”. Then the file decisions/1-argo-asks-git.md in the editor, four lines that come at their words: “Decision”, “Why”, “Price”, “Look again when”. At “price” the line gets a blue mark. Beside the file the folder of the project: README.md, decisions, runbooks. At the last sentence the README with a picture of the full way and one line “how to start”.", """
    The next question in an interview is not what, but why. Why does the change wait for minutes?
    Felix chose this. The cluster asks Git, so a thief finds no key for the cluster in the pipeline.
    The price is the wait. He writes this down, in four lines.
    What he decided, why, what it costs, and when he looks at it again.
    This is a decision record. Without the price, it is only praise.
    His project has two of them, and a first page with a picture and the way to start it.""", more={"5": 0.4})
step("When is less enough?", "Two shelves. Left “a small project”: five lamps in a row, code, pipeline, cluster, numbers, one alarm, all green, and a small chair. Right “fourteen half stages”: fourteen lamps, many yellow, and a chair with a loose leg. At “stays out” a third list, gray: “a real cloud”, “Java”, “a service mesh”, “many teams”, with a small note “own lessons”. At “your own app” the word bookshop is replaced by an empty name field.", """
    All fourteen? No. A small system that holds together is better than a large one, half ready.
    Begin with five. Code, pipeline and cluster bring a change. Numbers and an alarm show a fault.
    Add a stage only when its check has a clear question.
    Some parts of the course stay out here, for example a real cloud and a service mesh.
    This small shop does not need them, and a part with no need is only more work.
    And take your own app, not the Bookshop. You can explain best what you chose yourself.""")
step("Dos and don’ts", "Two columns, dos green, don'ts red, each line at its word. Dos: “Write the check first”, “Run the full list after each change”, “Break one part each month”, “Write the price of a decision”. Don'ts: “A check that says pass when it cannot ask”, “A password in the project”, “A project that nobody can start”.", """
    Do write the check before the stage. Then you see it fail one time.
    Do run the full list after each change, because the faults are in the joints.
    Do break one part again after some weeks. Your system is not the same any more.
    Do not let a check say pass when it gets no answer. No answer is a fail.
    Do not put a password into the project. Other people read it, and Git never forgets.
    Do not keep the start in your head. Write it down, and test it in an empty folder.""")
step("What you can do now, and what not yet", "Two columns with calm colors, no trophy. Left “You can”: “bring a change to users”, “prove each stage”, “find a fault with numbers, log and trace”, “undo it”. Right “Not yet”, gray, not red: “many users”, “a team on call”, “years of old decisions”, “a real bill”. At “one good next step” a card: “Give it to one other person”, with a second laptop that starts the project from the first page.", """
    Here the course ends. What can you do now?
    You can bring a change to users, prove each stage, find a fault, and take it back.
    What can you not do yet? This system has one server, one user, and invented visitors.
    A real company has thousands of users, a bill, old systems, and a team that must agree.
    No course can give you that. You learn it at work, beside people who do it.
    One good next step: give your project to one other person, and say nothing.
    Can this person start it, and get all checks green? Each question is your next task.""", more={"5": 0.5})
step("One change, live, and your turn", "Felix in the video call of his next interview: two faces, and his shared screen with the profile page of step 1. The pinned place is not empty any more: “bookshop”, with the picture of the full way and fourteen green ticks. At “git push” the change goes the full way in the small picture. The voice does not say that he gets the job, so the picture does not show it. Then the page gets empty for the viewer: a file check.sh with one line, and one lamp, red: “0 pass, 1 fail”.", """
    Some weeks later, Felix has the next interview. Again they ask: what did you make?
    He shares his screen, changes one line, and types git push.
    While the change is on its way, he tells them what broke, and what he changed after it.
    Nobody can promise him the job. But this time, he has an answer.
    Now it is your turn. Choose your own small app, and make one file with your stages.
    Write the first check today, and start it, even if nothing runs yet.
    It says fail. And with this, your project begins.""", more={"4": 0.5})

D = {"slug": "d68-concept", "lesson": "d68", "title": "Your own final project", "claim": "Bring one small change from your laptop to the users, with a check at each stage. This shows what you can do.",
     "idea": "Felix knows the tools, and he has only small tests to show. A carpenter who makes one chair shows the idea one time, in steps 4 and 5. After that, the story is only the work of Felix: he cuts the full way into fourteen stages, writes a check for each one before he builds it, brings one new greeting from his laptop to a visitor, and breaks his own system two times. The first time, it repairs itself. The second time, the phone rings, and a check turns out to be blind.",
     "map": [["The tools of the course", "The tools of the carpenter"], ["The final project", "The chair"], ["A check for each stage", "The pull at each leg"], ["The game day", "A heavy person sits on the chair"]],
     "limits": ["A chair is ready one time. A system changes each week, so its checks must run again and again. Step 5 says this.",
                "Felix, the interviews and the Bookshop are examples. No company is meant, and no project can promise a job. Step 32 says this.",
                "All parts run on one laptop: a small Git server and a registry stand in for GitHub, a small program for its runner, one for the visitors and one for the phone. The steps 11 and 13 and the page say this.",
                V["LIMIT"],
                "“Joint” is a word of this lesson. In books you find “integration”.",
                "The names of the images in step 3 are an example, and not a run.",
                "More than five of one hundred orders for one minute is the rule of this small shop. Another shop needs other numbers."],
     "poster": "1.96", "fine": ["greeting", "during", "nothing", "something", "morning", "evening", "opening"],
     "say": {"bookshop:1.0": "bookshop, one point zero", "bookshop:v1.0": "bookshop, V one point zero", "test-docker": "test docker", "test-helm": "test helm", "try-prometheus": "try prometheus"},
     "view": {"open": [1], "analogy": [4, 5], "back": [17], "job": [18, 26], "where": [2, 11, 12, 13, 14, 15], "when": [29], "dos": [30],
              "hard": {"two good parts can fail together": [3, 16, 17], "a result between two parts is a place to look": [7], "a check that cannot fail proves nothing": [8, 9], "a calm bell proves nothing": [21, 24], "equal to Git is not the same as right": [22, 23], "a true check can be blind": [25]}},
     "steps": S}
if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    (OUT / "story.json").write_text(json.dumps(D, indent=1, ensure_ascii=False) + "\n")
    print(len(S), "steps", sum(len(l.split()) for s in S for l in s["lines"]), "words")
