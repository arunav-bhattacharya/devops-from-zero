# A CI pipeline that people wait for: storyboard

**Claim:** Quick checks go first, slow ones last, and a rule stops the merge while a required check is not green.

**The idea:** The checks of the Bookshop take twenty-five minutes, with the slowest one first, so four people merged six changes before the result came. The inspection of a car shows the cure one time, in steps 4 and 5: the lamps first, the engine last, and no road without the stamp. After that, the story is only the work of Zoe: one pull request with a forgotten import goes through the old job, then through three jobs, a matrix, a cache and a report, and at the end through a rule that stops a red merge.

| Real thing | In the story |
|---|---|
| The style check, ruff | The lamps |
| The tests | The brakes |
| The build of the image | The engine |
| The rule on main | No stamp, no road |

## Where the comparison stops

1. One car goes through the hall alone. In a pipeline, the style check and the tests start on different machines at the same time. Step 5 says this.
2. The twenty-five minutes (14, 10 and 1), the six changes, the four people and the one minute in step 9 are example numbers. The real shop of the lab needs only seconds. The new order makes the first answer quick; it does not make the full run quick.
3. The runs of the pipeline, the cache, the reports, the two rules and the refused merge are real runs on GitHub, in a practice repository (redo/brief/runs/d25/github). There, the number of the pull request is 1, and 21 is an example. The commits of Git on the screen come from the same commands on a laptop.
4. The lines of gh and of the cache are shortened. That a skipped check counts as passed, and that a red check with no rule does not stop a merge, was also the answer of GitHub in the practice repository. The approval of a second person was not tried.
5. The thirteen megabytes of the cache are pytest, ruff and their packages on a machine of GitHub. The jobs of the lab need only 7 to 17 seconds, so the film gives no saved time.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The day of the release |  | 38 s |
| 2 | One job, and the slow work first |  | 42 s |
| 3 | The merge first, the result later |  | 37 s |
| 4 | The engine first | Hall | 27 s |
| 5 | The lamps first, and no road without the stamp | Hall | 28 s |
| 6 | Three jobs in place of one |  | 32 s |
| 7 | What is lint? |  | 37 s |
| 8 | What does needs do? |  | 28 s |
| 9 | Red after one minute |  | 36 s |
| 10 | What is a matrix? |  | 41 s |
| 11 | Green on one, red on the other |  | 36 s |
| 12 | What is a cache? |  | 30 s |
| 13 | What is a cache key? |  | 46 s |
| 14 | What is an artifact? |  | 42 s |
| 15 | The full pipeline in one picture |  | 27 s |
| 16 | Fast is not enough |  | 33 s |
| 17 | What is a ruleset? |  | 32 s |
| 18 | The open door |  | 32 s |
| 19 | Red means stop |  | 34 s |
| 20 | Do you need all this? |  | 30 s |
| 21 | Dos and don’ts |  | 37 s |
| 22 | The train again, and your turn |  | 38 s |

Total: about 12:42.

### 1. The day of the release

**Picture:** Zoe in the train with her laptop (zoe-train). Her screen is the page of GitHub with the list of commits on main: six commits, each with a red cross, of four people (Zoe, Victor, Olivia, Tom). The six come at “six changes”, the red crosses at “red”. At “waits” a line “Release: waits”. Signs: Expected “Main is green” (green), Wrong “Main is red” (red). Behind the scene, at “twenty-five minutes”: a tower of three sieves, straight and large, and the changes fall in from the top like grains. The finest sieve, with the name “image”, is on top, and all grains wait on it: the pile is red. The sieve “tests” is in the middle. The coarse sieve, “style”, is empty at the bottom. At “Each red result” one grain has gone past the tower to the exit, and only then it turns red. At the title the tower turns its order: style on top, tests, image. One bad grain stays on top, the others fall through, and the exit at the bottom is green. Small note: Example numbers.

1. Today your team has a release, and you want to send the new version from the train.
2. But main is red. The tests fail, and six changes of four people are in it.
3. Nobody knows which change broke the shop, so the release waits for a day.
4. The checks take twenty-five minutes, so for weeks your team merged without them.
5. Each red result came after the merge, and nobody looked at it.
6. A CI pipeline is the row of checks that each change goes through before the merge.
7. In this video, you put quick checks first, make them faster, and stop a red merge.

### 2. One job, and the slow work first

**Picture:** Zoe at the left. At the right the editor with the file .github/workflows/ci.yml of the team (labs/ci-pipeline/ci-old.yml): only the job `check` and the last three steps are large: “Build the image”, “Run the tests”, “Check the style”. At “fourteen”, “ten” and “one minute” three bars grow one after the other on one line of time: image 14, tests 10, style 1. At “free delivery” the page of the shop gets the line “Free delivery from 30 dollars”. Then the terminal, folder bookshop, branch free-delivery: `git push -u origin free-delivery`, `gh pr create --fill` with the address of the pull request, and the page of the pull request 21. At “twenty-five minutes” a mark goes along the line of time to its end, and only there the red cross comes on the bar “style”. At “the last one” the small bar is marked. Small note: Example numbers.

1. Zoe is a developer of the Bookshop. After that day, she opens the workflow of her team.
2. It has only one job, and this job does all the checks, one after the other.
3. First, it builds the image of the shop. This takes fourteen minutes.
4. Then it starts the tests: ten minutes. At the end, it checks the style: one minute.
5. Zoe tries it with a small change: free delivery from thirty dollars.
6. She pushes her branch, opens a pull request, and waits.
7. After twenty-five minutes, the result is red: the check of the style found a fault.
8. This check needs one minute, but it was the last one in the row.

### 3. The merge first, the result later

**Picture:** A line of time for one week, from left to right. Six marks “merge” in blue. First only one of them, large: a pull request opens, a colleague puts “Approved” on it, a hand goes to the button “Merge pull request”, the merge comes. The bar of 25 minutes goes on, and its red cross comes far after the merge, at “later”. Then the camera goes back: six merges, each with its red cross later. At “the next ones red” a red line goes from main into the check of the next pull request. At “normal” all crosses get grey. At the end two cards: “The quick answer comes late” and “Red does not stop a merge”.

1. Now look at the six changes of that week. All of them had the same story.
2. A person opens a pull request, and a colleague reads it and says yes.
3. The checks are not complete, but the button for the merge works already.
4. So the person merges, and begins the next work. The red result comes later.
5. And one red change makes the next ones red too, because each one is tested with main.
6. After some days, red is normal. Nobody looks for the cause.
7. Two things are wrong: the quick answer comes late, and red does not stop a merge.

### 4. The engine first

**Picture:** Soft 3D: a hall for the inspection of cars. One car, one driver at the side, one mechanic without a name. A clock on the wall. The mechanic has the engine open first, and the clock goes on to noon. Then the brakes. At “lamps” the light goes on: the left lamp stays dark, with a red mark. The driver looks at the clock. At “next time” the same car goes past the hall, with its one dark lamp.

1. Think of the hall where a car gets its inspection each year.
2. This mechanic opens the engine first, and works on it for the full morning.
3. Then come the brakes. At the end, the mechanic turns on the lamps, and one is dark.
4. The driver waited the full morning for an answer that needs ten seconds.
5. Next time, the driver does not wait, and goes back on the road with one dark lamp.

### 5. The lamps first, and no road without the stamp

**Picture:** The same hall, the other order. The lamps go on first: one is dark, red mark. The engine stays closed. The driver changes the lamp: green. Then the brakes, green, and the engine, green. At “stamp” a stamp comes down on a paper, and a barrier at the door goes up. Without the stamp, for a moment, the barrier is down. At the last sentence three small cars stand in three halls beside each other.

1. A good hall turns the order around. The lamps come first, because this takes seconds.
2. When a lamp is dark, nobody opens the engine. The driver changes the lamp and comes back.
3. Then come the brakes, and the engine comes last.
4. One more thing helps: the stamp. Without it, the car does not go on the road.
5. But one car goes through the hall alone. Checks for code can start at the same time.

### 6. Three jobs in place of one

**Picture:** Flat again. The old job as one long bar: image, tests, style. At “three” it breaks into three cards: lint, test, build. Each card gets its line at its word. At “own machine” each card gets a rack; the racks of lint and test light up together, the rack of build stays dark. Then the page of the pull request 21 with the box of the checks: three lines, lint, test, build, each with a place for a tick or a cross. At the last sentence the editor with the lines `push:`, `branches: [main]`, `pull_request:`.

1. For code, this hall is a CI pipeline. CI is short for continuous integration.
2. Zoe takes the one job apart and makes three: lint, test and build.
3. Lint checks the style, test starts the tests, and build makes the image.
4. Each job gets its own machine, so lint and test start at the same moment.
5. Each job also has its own line on the pull request, with a tick or a cross.
6. The workflow starts for each pull request, and again for each push to main.

### 7. What is lint?

**Picture:** The terminal, folder bookshop, branch free-delivery. typed: ruff check . Then the real output: “F401 [*] `json` imported but unused”, “ --> app.py:1:8”, the code lines “1 | import json” with the marks under json, and “Found 1 error.”. The mark goes to app.py at “the file”, to 1 at “the line”, to the first line at “the fault”. Beside it the editor with app.py: line 1 `import json` gets a red line. At “No test” the line “3 passed” of pytest stands beside it, green. At “one” the exit code 1 drops out of ruff, and the card lint is red.

1. What is lint? It is a check that reads your code, but does not start it.
2. For Python, Zoe uses the tool ruff. She types ruff check, and a dot for this folder.
3. The answer comes in less than a second.
4. It names the file, the line and the fault: json is imported, and nothing uses it.
5. An import loads code from another place. Zoe tried json, and forgot to remove the line.
6. No test finds this, because the shop works with the line too.
7. But ruff gives back the exit code one, so the job lint is red.

### 8. What does needs do?

**Picture:** The editor with the job build: `build:`, `needs: [lint, test]`, `run: docker build -t bookshop:ci .`; only the line with needs is marked. At the right three racks: lint and test at the left, build at the right, with two arrows to build. At “waits” build is grey with a clock. At “both are green” two ticks, and build lights up. At “one is red” lint gets a cross, and build gets a grey line with the word “skipped”. At “Without this word” the line needs goes away, all three racks light up together, and build works on while lint is red.

1. The build is slow. It must not start when a quick check is red already.
2. One word does this: needs. Zoe writes that build needs lint and test.
3. So build waits, and when both are green, it starts.
4. When one of them is red, build does not start. GitHub calls this skipped.
5. Without this word, all three jobs start together.
6. Then a change with a small fault still pays for the full build.

### 9. Red after one minute

**Picture:** The terminal, branch free-delivery. `git commit -am "Quick checks first"`, `git push`. Old lines go away. typed: gh pr checks --watch. The list as gh writes it: “X  ci/lint (pull_request)”, “✓  ci/test (pull_request)”, “-  ci/build (pull_request)”; no time and no address on the screen. At “one minute” the line of time of step 2 stands small beside it: the red cross is at 1, and not at 25 (note: Example numbers). typed: gh run view --log-failed. Show only the text of the step: “F401 [*] `json` imported but unused”, “ --> app.py:1:8”. Then `ruff check --fix .` with “Found 1 error (1 fixed, 0 remaining).”, and the line import json goes out of the editor. At the last sentence `git commit -am "Remove an import"`, `git push`, and three green ticks.

1. Zoe commits the new workflow on the branch of her pull request, and pushes.
2. The tool gh is GitHub for your terminal. With gh pr checks and watch, she sees each job.
3. After one minute, and not after twenty-five, lint is red. Build is skipped.
4. What is the cause? With gh run view and log-failed, she reads only the red step.
5. It is the import that nothing uses: app.py, line one.
6. Ruff can repair this fault: ruff check, with fix, removes the line.
7. She commits and pushes again, and now all three jobs are green.

### 10. What is a matrix?

**Picture:** At the left the laptop of Zoe with the sign of Python and 3.14, at the right the server of the shop (a rack) with 3.13. At “says nothing” a green tick on the laptop and a question mark on the server. Then the editor: `strategy:`, `matrix:`, `python: ["3.13", "3.14"]`, and in the step “Get Python” the line `python-version: ${{ matrix.python }}`. At “one text” the card test stands alone; at “list” it opens into two cards, one for each version. At “brackets” the sign `${{ matrix.python }}` large, and at “puts” 3.13 and 3.14 stand in its place, one for each job. At “names” the two names as GitHub writes them: “test (3.13)” and “test (3.14)”, on the lines of the pull request.

1. Zoe has Python three point fourteen on her laptop. The server has three point thirteen.
2. So a green test on her laptop says nothing about the server.
3. Must she write the job test two times? No, she uses a matrix.
4. A matrix makes more than one job from one text.
5. She gives it a list with two versions, and GitHub starts one job for each of them.
6. A sign in brackets keeps the place in the file. GitHub puts the version there before it starts.
7. The two jobs start together, so the second version costs almost no time.
8. Each one has a name of its own, with the version in it.

### 11. Green on one, red on the other

**Picture:** The editor with the new file order.py: `return f"order-{uuid.uuid7()}"`, the part uuid7 marked. Under it the laptop with 3.14 and “4 passed”. Then the two cards of the matrix: “test (3.14)” gets a tick, “test (3.13)” gets a cross, with the real line “AttributeError: module 'uuid' has no attribute 'uuid7'”. At “fail-fast” the line `fail-fast: false` comes into the file. At “stops” for a moment the line is not there: the other card gets a grey line before its end. Then it comes back, and both cards have their result. At the end the branch with order.py goes away, and the pull request 21 stands there again.

1. Does this find a real fault? On a second branch, Zoe writes a number for each order.
2. She uses uuid seven, a new function of Python. On her laptop, all tests are green.
3. In the pipeline, three fourteen is green, and three thirteen is red.
4. The log says why: this function does not exist in the version of the server.
5. One more line is important here: fail-fast, false.
6. Without it, GitHub stops the other job when one is red.
7. With it, both go to their end, and Zoe sees that only one version has the fault.

### 12. What is a cache?

**Picture:** Three racks, new and empty: lint, test (3.13), test (3.14). At “from the internet” the same small boxes (pytest, ruff) fall into each of them from a cloud. At “next run” three new racks, and the same boxes come again. At “cache” a store of GitHub comes in the middle: the boxes go into it one time, and the next racks take them from there. Then the editor, step “Get Python”: the two lines `cache: pip` and `cache-dependency-path: requirements-dev.txt`. At “still installs” the boxes open inside the rack.

1. The order is good now. But each machine is new, and it has none of the tools.
2. So each job gets pytest and ruff from the internet, and the next run does it again.
3. A cache keeps such files at GitHub, and the next run takes them from there.
4. Zoe adds two lines: a cache for pip, and the file with the list of the tools.
5. The program pip installs the tools. It still does that, but it does not download them again.

### 13. What is a cache key?

**Picture:** The store of step 12 with one box. The file requirements-dev.txt: `pytest==9.2.0`, `ruff==0.17.8`. At “name” a label goes onto the box: “python-3.14.11-pip-b6bd9350” (shortened form of the real key), and a line goes from the text of the list to its last part. At “one version” 0.17.8 changes to another number, and the last part of the label changes too: the old box does not fit. Then two logs beside each other. Run 1: “pip cache is not found”, and below, at the end of the job, “Cache saved with the key: ...”. Run 2: “Cache restored from key: ...”. The same key is marked in both. At “thirteen megabytes” the two lines of pip: “Downloading ruff-0.17.8 ... (10.7 MB)” in run 1, and “Using cached ruff-0.17.8 ... (10.7 MB)” in run 2. At “compare” two bars with the times of two runs and a question mark, with no numbers.

1. But what if the list of the tools changes? Then the old files do not fit.
2. So each cache has a name, the cache key. A part of it comes from the text of the list.
3. Change one version in the list, and the key is different. Then pip downloads what is new.
4. Zoe starts the pipeline two times, and compares the two logs.
5. The first log says: pip cache is not found. At the end of the job, it is saved.
6. The second log says: cache restored, with the same key.
7. The second run downloads none of the tools again: about thirteen megabytes for each job.
8. The cache also needs time. So compare two runs of your own project, and keep it if it helps.

### 14. What is an artifact?

**Picture:** The rack of test (3.13) with the file junit.xml in it. At “goes away” the rack fades, and the file with it: a red, dashed place. At “artifact” the file goes up to a shelf of GitHub before the rack fades. The editor: the step “Keep the report” with `uses: actions/upload-artifact@v7`, `name: report-${{ matrix.python }}`, `path: reports/junit.xml`. At “do not start” the step “Run the tests” is red, and the step under it is grey. At “condition” the line `if: ${{ !cancelled() }}` comes, and the step gets its tick, while the test stays red. At “laptop” the terminal: `gh run download`, and two folders: report-3.13 and report-3.14. At the last sentence two small signs: the store with an arrow to the next rack, the file with an arrow to Zoe.

1. One thing is lost: the tests write a report, but the machine goes away after the job.
2. An artifact is a file that a job gives to GitHub before the machine goes.
3. Zoe adds a last step for it. The name of the file has the Python version in it.
4. But after a red test, the next steps do not start. And then she needs the report most.
5. So the step gets a condition, a question: did a person stop the run? If not, the report is saved.
6. With gh run download, the two reports come to her laptop.
7. A cache helps the next run. An artifact is a result, for a person or for another job.

### 15. The full pipeline in one picture

**Picture:** One picture in three fields, from left to right: Start, Check, Decide. Start: a pull request, and a push to main. Check: lint, test (3.13), test (3.14) in one column, each with its rack; the cache above them, the reports below; then build at the right of them. Decide: an empty, dashed place with a question mark. The camera goes into each field at its sentence, and back at the end. At “four results” four ticks go to the edge of Decide and stop there. The full file of 65 lines stands small at the edge.

1. This is the pipeline in one picture. It has three parts: start, check, decide.
2. A pull request starts it, or a push to main.
3. Lint and the two tests check the change at the same time.
4. The cache gives them their tools, and the tests leave their reports.
5. When all three are green, build makes the image.
6. So GitHub has four results. But the last part, decide, is still empty.

### 16. Fast is not enough

**Picture:** The page of the pull request 21, as it was in step 9: “lint” with a red cross, “Approved” by Victor with a green tick, and the button “Merge pull request”. A hand goes to the button: it works. At “only a note” the red cross gets a small paper label. Then the rule on main as a card with two lines: “A pull request”, “One approval”, both with ticks, and a third, dashed line in red: “The checks?”. At the last sentence a second person with a clock goes to the button. Do not draw the color of the button as a sign of a result.

1. Fast is not enough. Look at the pull request again, at the moment when lint was red.
2. Victor read the change and said yes. The button for the merge worked, with a red check.
3. A red check is only a note. It does not stop a merge by itself.
4. Main has a rule already: a pull request, and the yes of a second person.
5. But this rule does not ask for the checks.
6. Zoe saw the red cross and did not merge. On a busy day, another person does.

### 17. What is a ruleset?

**Picture:** The page of GitHub, Settings of the repository. Left column: “Rulesets”. The mark follows the voice: Settings, Rulesets, the ruleset for main. The page of the ruleset: “Enforcement status: Active”, the target “Default branch”, and the list of the rules with check boxes: “Require a pull request before merging” (ticked), “Require status checks to pass” (not ticked). At “one more” the second box gets its tick, and a field for the names opens. At “only build” the name `build` goes into the field. No colors of a result here: nothing is proved yet. At the last sentence a question mark beside the field.

1. On GitHub, such a rule is a ruleset: a list of rules for a branch, for example main.
2. Zoe opens the settings of the repository, then rulesets, and then the ruleset for main.
3. She adds one more rule: status checks must pass before the merge.
4. A check in this list is a required check. Which names does she write?
5. Build is the last job, and it needs all the others. So she writes only build.
6. This looks clever, but is it right? Zoe tests it.

### 18. The open door

**Picture:** The editor: discount.py, `PERCENT = 10` changes to `PERCENT = 20`, red. The terminal: `git commit -am "Try a wrong discount"`, `git push`. The page of the pull request: lint with a tick, “test (3.13)” and “test (3.14)” with a cross, build grey with “Skipped”. Beside it the ruleset with its one name, build. At “the merge is open” a door to main stands open, with a red cross on it. At “counts as passed” the grey “Skipped” of build gets a small green tick in the list of the rule. At “all four” three more names come into the ruleset: lint, test (3.13), test (3.14), build, each in green; the door closes. At “never gets a result” the name “test 3.13” without brackets stands there for a moment with a clock.

1. On purpose, she makes the discount wrong: twenty percent in place of ten.
2. She commits and pushes. Both tests are red, so build is skipped.
3. And the merge is open.
4. Why? For GitHub, a skipped check counts as passed.
5. The rule asked only for build, and build did not say no.
6. So Zoe writes all four names into the rule: lint, the two tests, and build.
7. The names must be exact. A wrong name never gets a result, and then each merge waits.

### 19. Red means stop

**Picture:** The terminal, branch free-delivery. typed: gh pr merge --squash. The answer: “X Pull request bookshop/shop#21 is not mergeable:” and “the base branch policy prohibits the merge.” (one line, broken in two). The door to main is closed, with a green tick: this is right. Then `git revert --no-edit HEAD`, `git push`, and `gh pr checks --watch` with four ticks: lint, test (3.13), test (3.14), build. The door opens. `gh pr merge --squash` again (not typed), with the line “✓ Squashed and merged pull request bookshop/shop#21 ...”, and the change goes as one point onto main. At the last sentence the list of commits on main with a green tick.

1. The wrong discount is still there. Zoe tries the merge: gh pr merge, with squash.
2. GitHub refuses: the base branch policy prohibits the merge. The base branch is main.
3. She takes the wrong discount back with git revert, and pushes.
4. This time, gh pr checks shows four ticks.
5. Now the same command works, and the free delivery is in main.
6. Nobody must remember the rule. The merge is closed, or it is open.
7. And the pipeline runs one more time, on main, and it is green there too.

### 20. Do you need all this?

**Picture:** Three questions from top to bottom, each with its answer at the right. First: “You work alone, two minutes”: one job with the steps “Check the style” and “Run the tests”, green. Second: “People merge before the result”: three jobs and the ruleset, green. Third: “Only one version of Python”: the matrix gets a grey line. At the end a small table: public repository, rulesets free; private repository, a paid plan.

1. Do you need all this? Three questions help you.
2. You work alone, and your checks end in two minutes? Then one job is enough.
3. Put the style check first and the tests after it.
4. People merge before the result comes? Then split the job, and set the rule.
5. Your code runs on only one version of Python? Then you need no matrix.
6. In a public repository, rulesets are free. In a private one, they need a paid plan.

### 21. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. Beside the second one, small: `cancel-in-progress`, and an old run gets a grey line when a new push comes. Beside the third one: `timeout-minutes: 10`. Beside the check that starts only for some files (`paths:`): a check with a clock that never ends. Beside the last one: a cross that comes and goes with no change in the code.

1. Some rules keep a pipeline useful.
2. Put the quick check first, because people read an answer that comes in time.
3. Stop the old run when a new push comes, because nobody needs its result.
4. Set a time limit for each job, because a job that hangs also blocks the merge.
5. Do not start a required check only for some files. If it does not start, the merge waits.
6. Do not put a password into a cache, because each pull request can read it.
7. Do not require a test that is red by chance. It teaches people to ignore red.

### 22. The train again, and your turn

**Picture:** The train of the opening, with Zoe and her laptop. The list of commits on main: six commits, each with a green tick. For one of them, a small look back: a red cross on its pull request, then the repair, then the tick. `Release` goes out, the train goes past a station. The tower of sieves of the opening, small, with the coarse sieve on top. The claim as one large line. Below, two steps for the viewer: “1. Look at your last ten merges” and “2. Put the quick check first”.

1. It is the day of the next release, and Zoe is in the train again.
2. Main is green. Each of the last six changes came in with four ticks.
3. One of them was red at first. Its author repaired it, and main never saw the fault.
4. Zoe sends the new version before the next station.
5. Quick checks first, slow ones last, and a rule that stops the merge when one is red.
6. Now look at your last ten merges. How many came before the checks were complete?
7. If you find some, change the order of your checks first. Then set the rule.
