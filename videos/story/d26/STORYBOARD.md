# When does a step run?: storyboard

**Claim:** A step runs only if all steps before it were good, until you write a different condition yourself.

**The idea:** A deploy of the Bookshop fails at night, and the step for the alarm is skipped. Its condition asks only if the deploy failed, but GitHub puts a hidden success() in front of it. Three lamps in a stairwell show this one time, in steps 4 and 5: an emergency lamp behind the normal lamp can never come on. After that, the story is only the work of Sam: he sees the fault again, writes failure(), sends the version from job to job until it stands on his phone, and writes the same lines only one time.

| Real thing | In the story |
|---|---|
| success(), the default | The normal lamp: only while all is good |
| failure() | The emergency lamp: only if the power fails |
| always() | The exit sign: always on |
| The hidden success() before your own condition | The emergency lamp behind the normal lamp |

## Where the comparison stops

1. A lamp can come on at any time. A step gets its turn one time, in its order, and then GitHub asks the question. Step 5 says this.
2. The runs of the workflows are real runs on GitHub, in a practice repository (redo/brief/runs/d26/github). The commands of Git and actionlint ran on a laptop, so the ids of the commits, for example 0eaf411, are from there.
3. That GitHub adds success() comes from the documentation and from the source code of the runner, and the runs show its effect. The lines of gh are shortened: the times, the numbers and the steps that GitHub adds are left out.
4. The deploy of the lab is a practice deploy: the server is the machine of the job. The alarm of the lab is a line in the log, and the phone in the film stands for an alarm service.
5. The versions 1.2.0 and 1.3.0 in step 11 are examples. GitHub sends the email only to the person who started the run, and only if this person has these emails on.
6. In step 13, a missing needs gives an empty value. GitHub shows no error at this place, but actionlint finds it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The alarm that did not ring |  | 46 s |
| 2 | The morning after |  | 38 s |
| 3 | The condition looks right |  | 35 s |
| 4 | Three lamps in a stairwell | Stairwell | 28 s |
| 5 | The wrong wire | Stairwell | 38 s |
| 6 | What is a condition? |  | 33 s |
| 7 | The hidden success() |  | 38 s |
| 8 | Four status functions |  | 34 s |
| 9 | See the fault first |  | 38 s |
| 10 | The alarm rings |  | 36 s |
| 11 | Which version failed? |  | 29 s |
| 12 | What is a step output? |  | 42 s |
| 13 | What is a job output? |  | 35 s |
| 14 | What is an expression? |  | 27 s |
| 15 | Text from strangers |  | 38 s |
| 16 | The alarm names the version |  | 34 s |
| 17 | What is a composite action? |  | 36 s |
| 18 | What is a reusable workflow? |  | 36 s |
| 19 | Some steps, or a full job? |  | 30 s |
| 20 | Do you need all this? |  | 34 s |
| 21 | Dos and don’ts |  | 37 s |
| 22 | The night again, and your turn |  | 41 s |

Total: about 13:01.

### 1. The alarm that did not ring

**Picture:** Sam in the dark office in the evening with the open laptop (sam-office). The screen is his terminal: `$ gh workflow run deploy.yml` stands there already, and at “home” a small moon. At “alarm must ring” the sign Expected “The alarm rings” (green). At “does not start” the terminal shows the list of the run: a red cross at “Deploy”. At “does not run” the line “Ring the alarm” gets a grey line and the word “skipped”, and the sign Wrong “Alarm step skipped” (red). Behind the scene, from “the alarm is there”: a canal lock from the side, straight and large. A small boat with the word “alarm” waits in front of the gate. The gate has the words “only if all is green”, and it is closed, in red, because the deploy before it has a red cross. At “closed all night” the sign of the shop says “Closed”. At “condition” the words on the gate get a blue mark. At the title the same lock: the words on the gate change to “if something failed”, in green, the gate opens, and the boat goes through to a phone that rings.

1. Late in the evening, you start a new version of your shop, and you go home.
2. If the deploy fails, an alarm must ring on your phone. So you sleep well.
3. At night, the old version stops, and the new one does not start.
4. The step for the alarm is there, but it does not run, and your phone stays quiet.
5. So your shop is closed all night, and you see it only in the morning.
6. Each step has a condition: a question that GitHub asks before the step runs.
7. This one had a hidden part: only if all is good. So the alarm never had a chance.
8. In this video, you run a step after a failure, send a value to the next job, and repeat less.

### 2. The morning after

**Picture:** Sam at the left. At “deploy” a small picture: a box with the word “new” goes from GitHub to a server (rack) with the sign “Bookshop”. At “opens the page” the page of GitHub for the run of the night: the workflow “deploy”, the job “build” with a tick, the job “deploy” with a red cross. The four steps of the job deploy come one after the other: “Get the code” (tick), “Get the package” (tick), “Deploy” (red cross at “red”), “Ring the alarm”. At “setting” the red step opens and shows its last lines: “KeyError: 'DISCOUNT'” and “The shop does not answer.”. At “grey” the last step gets the grey sign of a skipped step. At “email” an envelope beside a phone with the moon on it, and the phone makes no sound.

1. Sam is an engineer, and he looks after the Bookshop. This was his night.
2. A deploy puts a new version on the server. Here, a GitHub workflow does this work.
3. In the morning, he opens the page of the run. The job deploy has four steps.
4. The first two are green. The third one, the deploy, is red.
5. The new version needs a setting that the server does not have, so it stopped at once.
6. Under it stands the alarm, and it is gray. This means skipped: GitHub did not run it.
7. GitHub also sent him an email. But an email wakes nobody.

### 3. The condition looks right

**Picture:** At “open” the server gets its setting, and the sign of the shop says “Open”. Then the editor with `.github/workflows/deploy.yml`, large: “- name: Ring the alarm”, “  if: steps.deploy.outcome == 'failure'”, “  run: ./alarm.sh "The deploy failed"”. Only the line with `if` is marked. At “result” the part `steps.deploy.outcome` is marked, at “failure” the word `'failure'`. At “why” the red deploy of step 2 stands beside the line, with a question mark. At “each good run” five small runs, all green, each with a grey alarm. At “on purpose” an empty, dashed place: “a failed test run: never”.

1. Sam adds the setting and starts the deploy again. Now the shop is open.
2. Then he opens the workflow file and looks for the step with the alarm.
3. It has a special line, and this line begins with if.
4. It says: run this step if the result of the deploy is failure.
5. The result was failure. So why did the step not run?
6. Nobody saw this before. In each good run, the alarm was skipped, and that looked right.
7. And nobody ever made the deploy fail on purpose, to test the alarm.

### 4. Three lamps in a stairwell

**Picture:** Soft 3D: the stairwell of a large house at night, seen from the side. A person goes down the stairs. The normal lamp on the ceiling is on. At “emergency lamp” a small lamp on the wall, dark. At “fails” the normal lamp goes out and the emergency lamp comes on. At “people” the person goes down in this light to the door. At “exit sign” the green sign over the door, on in both cases. At the last sentence the three lamps stand beside each other, each with its rule: “while the power is good”, “only if the power fails”, “always”.

1. Think of the stairwell in a large house. It has three lamps.
2. The normal lamp is on while the power is good.
3. The emergency lamp has a battery. It comes on only if the power fails.
4. With its light, people still see the stairs and find the way out.
5. The exit sign over the door is always on, with power or without it.
6. Three lamps, and each one has its own rule.

### 5. The wrong wire

**Picture:** The same stairwell, and now the wires are visible: from the power to the switch, to the normal lamp. At “behind” the wire of the emergency lamp goes also through this switch, in red. At “normal day” the normal lamp is on, the emergency lamp is dark, with a grey “looks right”. At “fails” the power goes away: all is dark but the exit sign, and the emergency lamp gets a red cross. At “dark” two persons stand still on the stairs. At “never” the wire is marked. At “own wire” the wire goes from the battery directly to the emergency lamp, green, and the lamp comes on. At the last sentence a row of steps in their order, and a mark goes past each of them one time.

1. In this house, somebody connected the emergency lamp behind the normal lamp.
2. On a normal day, it is dark. This looks right, so nobody asks.
3. Then the power fails. Now it must come on, but it waits for a good normal lamp.
4. So the stairwell is dark, and the people stop on the stairs.
5. Its rule is correct, but something stands in front of it. So it can never come on.
6. With a wire of its own, it comes on when the power fails.
7. One thing is different: a lamp can come on at any time. A step gets only one turn.

### 6. What is a condition?

**Picture:** Flat again. A step as a card: “Ring the alarm”. At “question” a small gate comes in front of it, with the word `if`. At “Yes” the gate opens and the card gets a tick, at “No” the gate closes and the card gets the grey sign “skipped”. Then the four steps of the job deploy in one column; three of them have no line `if`. At “They have one too” a gate comes in front of each of these three, with the words “all good until now?”. At “success” these words change to `success()`. At “red” the step “Deploy” gets a red cross, the gate of a step after it closes, and this step gets grey.

1. Now back to the workflow. A condition is a question in front of a step, after the word if.
2. The answer is yes or no. Yes: the step runs. No: GitHub skips it.
3. Most steps have no such line. Do they run without a question?
4. No, they have one too. For them, GitHub asks: was all good until now?
5. This question has a name: success, with two brackets behind it.
6. So after one red step, the next steps answer no. This is why a job stops at a fault.

### 7. The hidden success()

**Picture:** The line of Sam, large in the middle: `steps.deploy.outcome == 'failure'`. At “two” an empty place opens in front of it. At “success” the words `success() &&` come into this place, in blue. Under the line two fields. Left: “All good until now?”. Right: “Did the deploy fail?”. At “never” two cases come as two rows. Good night: yes, no → no. Bad night: no, yes → no. Each “no” at the end is red. At “lamp” the small, flat sign of the emergency lamp behind the switch. At the last sentence the words `success() &&` stay marked.

1. Look at the condition of Sam again. He wrote one question, but GitHub asks two.
2. In front of his text, GitHub puts success, and then the two signs for and.
3. So the full question is: was all good until now, and did the deploy fail?
4. These two are never true together. If the deploy failed, not all was good.
5. On a good night, the answer is no. On a bad night, the answer is no again.
6. It is the emergency lamp behind the normal one. This alarm can never ring.
7. GitHub adds this hidden part because the line has no status function.

### 8. Four status functions

**Picture:** Four cards come one after the other, each at its word: `success()` “All good until now?”, `failure()` “Did a step before fail?”, `cancelled()` “Did somebody stop the run?”, `always()` “Yes, in each case”. Beside the cards three columns: a good run, a run with a fault, a stopped run; each card gets its ticks and grey lines there: success yes/no/no, failure no/yes/no, cancelled no/no/yes, always yes/yes/yes. Small flat signs of the lamps stand at the first, second and fourth card. At “adds nothing” the line of Sam with `failure()` in it, and the place in front of it stays empty.

1. A status function is a question about the steps before. GitHub has four of them.
2. Success: was all good until now? This is the default, so nobody writes it.
3. Failure: did a step before this one fail?
4. Cancelled: did somebody stop the run?
5. Always: the answer is yes in each case, also after somebody stopped the run.
6. When one of the four is in your condition, GitHub adds nothing in front of it.
7. So for a step after a fault, you must write failure yourself, with its brackets.

### 9. See the fault first

**Picture:** The editor with the top of deploy.yml: `workflow_dispatch:`, `inputs:`, `break-deploy:`, `type: boolean`. At “test server” two racks: “shop” with the sign Open, and “test” with an arrow from the deploy. Then the terminal, folder bookshop, branch main. typed: gh workflow run deploy.yml -f break-deploy=true. Answer: “✓ Created workflow_dispatch event for deploy.yml at main”. typed: gh run watch. The list of the job deploy: “X deploy”, “✓ Get the code”, “✓ Get the package”, “X Deploy”, “- Ring the alarm”. At “skipped” the last line is marked in red. At “actionlint” old lines go away: `actionlint`, and no output; a small note “no output = no fault found”.

1. Before Sam repairs the line, he wants to see the fault again, in the light of day.
2. His workflow has an input for this: break-deploy. An input is a value for one run.
3. With it, the deploy goes to a test server and fails there. The real shop stays open.
4. He types gh workflow run, the name of the file, and break-deploy, true.
5. With gh run watch, he follows the steps of the run.
6. Deploy is red, and the alarm is skipped. It is the same fault as in the night.
7. He also asks actionlint, a tool that checks workflow files. It finds nothing.

### 10. The alarm rings

**Picture:** The editor: the line `if: steps.deploy.outcome == 'failure'` gets red, and the new line comes under it in green: `if: failure() && steps.deploy.outcome == 'failure'`. At “second part” the part after `&&` is marked. At “earlier step” a small job: “Get the package” red, “Deploy” grey, and the server still has the sign “Open”. Then the terminal: `git commit -am "Ring after a failed deploy"`, `git push`, old lines go away, `gh workflow run deploy.yml -f break-deploy=true` and the list: “X Deploy”, “✓ Ring the alarm”, green mark. At “rings” the phone of Sam on the desk: “The deploy failed”. At “no fault” a second, small list: “✓ Deploy”, “- Ring the alarm”, with a green “right”.

1. Now the repair. Sam writes failure with its brackets, and the two signs for and.
2. The new question is: did a step fail, and was it the deploy?
3. Why the second part? If an earlier step fails, the old version still runs.
4. Then nobody must get up at night.
5. He commits the file, pushes it, and breaks the deploy again.
6. The deploy is red, and this time the alarm has a tick. His phone rings on the desk.
7. Then he starts a run with no fault. The alarm is skipped, and now this is really right.

### 11. Which version failed?

**Picture:** The phone with the text “The deploy failed”, and a question mark beside it. At “which version” three boxes of the shop: 1.2.0, 1.3.0, 1.4.0. At “number” the name comes in parts: `1.4.0-ci.` and then, from the id of a commit (`0eaf411...`), its first seven characters: `0eaf411`. At “one job” a card “version”, and at “all other jobs” two cards at its right: “build” and “deploy”. At “machine” each card gets a rack. At “share nothing” walls stand between the racks, and the name stays in the first one. At the last sentence a dashed way with a question mark from the first rack to the next one.

1. The alarm works. But at night, Sam needs one thing more: which version failed?
2. So each deploy gets a name of its own.
3. It has the number of the release, and the first seven characters of the id of the commit.
4. One job makes this name, and all other jobs use it.
5. But each job has its own machine, and these machines share nothing.
6. So the name needs a way from one machine to the next.

### 12. What is a step output?

**Picture:** The rack of the job “version”. In it the step “Make the version”, and at “file” an empty paper with the name `GITHUB_OUTPUT`. At “one line” the line grows on the paper: `version=1.4.0-ci.0eaf411`. Above it the command of the step in the editor: `id: make`, `run: echo "version=1.4.0-ci.${GITHUB_SHA::7}" >> "$GITHUB_OUTPUT"`. At “equals” the sign = is marked. At “id” the line `id: make` is marked, and a label “make” goes onto the paper. At “only prints” the same text goes into the log beside the paper, a person reads it, and the arrow to the next step has a red cross. At “seven” the part `${GITHUB_SHA::7}` is marked, at “arrows” the sign `>>`.

1. The way begins in the step. A step output is a value that a step leaves for others.
2. GitHub gives each step an empty file for this. Its name is GITHUB_OUTPUT.
3. The step writes one line into it: a name, the equals sign, and the value.
4. Here, the name is version, and the value is one point four with the characters of the commit.
5. GITHUB_SHA is the id of the commit. The seven takes its first characters. Two arrows add a line.
6. The step also gets an id: make. With this id, others find its output.
7. What if the step only prints the version? Then a person can read it, but no other step can.

### 13. What is a job output?

**Picture:** Two racks: “version” at the left, “build” at the right, and GitHub in the middle. The paper of step 12 is in the left rack. The editor over it, only the lines of the job version: `outputs:`, `version: ${{ steps.make.outputs.version }}`. At “GitHub keeps” the value goes from the paper to GitHub, and the left rack fades. At “needs” the line `needs: version` in the job build. At “reads” the line `VERSION: ${{ needs.version.outputs.version }}`; its four parts are marked one after the other at “needs”, “the job”, “outputs”, “the name”, and the value goes into the right rack. At “empty” the line `needs` goes away for a moment, and the place of the value is empty: `VERSION=`, in red.

1. A step output stays in its own job. For another job, it must go up one level.
2. At the top of the job, Sam adds outputs: version comes from the step with the id make.
3. This is a job output. When the job ends, GitHub keeps the value.
4. The job build says that it needs the job version. So it waits, and then it can read.
5. Read the line from left to right: needs, the job, outputs, the name.
6. Without the word needs, the value is empty, and the run shows no error at this place.

### 14. What is an expression?

**Picture:** The line `${{ needs.version.outputs.version }}`, large. At “braces” the signs `${{` and `}}` are marked. At “formula” the inner part. Then two fields from left to right, each with a small clock: “1 GitHub fills in” and “2 The shell runs”. In the first field the line `echo "Version ${{ needs.version.outputs.version }}"`, and at “result” the part in braces changes to `1.4.0-ci.0eaf411`. The finished line goes to the second field, a dark terminal, and at “runs” its output comes: `Version 1.4.0-ci.0eaf411`.

1. Look at the form of this line: a dollar sign and two braces. It is an expression.
2. An expression is a small formula. GitHub puts its result into the text.
3. And it does this before the shell starts.
4. So the shell never sees the formula. It gets a finished line with the real version in it.
5. These are two moments: first GitHub fills in the text, and then the shell runs it.

### 15. Text from strangers

**Picture:** The two fields of step 14 again. A pull request with its title: `New page"; echo "I am a command`. First field: `echo "${{ github.event.pull_request.title }}"`. At “puts the title” the finished line: `echo "New page"; echo "I am a command"`; the quote mark after “page” is red at “ends”, and the second command is red at “runs”. The terminal shows two lines: `New page` and `I am a command`. Then the cure, in green: `env:`, `TITLE: ${{ github.event.pull_request.title }}`, `run: echo "$TITLE"`. The terminal shows one line, the full title as it stands. At the last sentence the line `run: ./deploy.sh "$VERSION"`.

1. This order has a danger. What if the text comes from a stranger?
2. In a public repository, everybody can open a pull request, with any title.
3. This title has a quote mark in it, and after it a command.
4. GitHub puts the title into the line. The quote mark ends the text too early.
5. So the shell runs the words of a stranger as a command of your workflow.
6. The cure is env. It makes a variable from the title, and the shell only prints it.
7. Sam uses env for his version too, because one good habit is enough for all values.

### 16. The alarm names the version

**Picture:** One picture with three racks in one line: “version”, “build”, “deploy”, and the phone at the right end. The name `1.4.0-ci.0eaf411` goes through all of them: at “makes” in the first rack, at “packs” as the file `bookshop-1.4.0-ci.0eaf411.tar.gz`, at “starts” in the line `./deploy.sh "$VERSION"`, at “alarm” on the phone. Then the terminal: `git commit -am "The alarm names the version"`, `git push`, `gh workflow run deploy.yml -f break-deploy=true`; old lines go away; typed: gh run view --log. Show only the text of the line: `ALARM: Version 1.4.0-ci.0eaf411 did not start` (in the real line, `deploy`, `Ring the alarm` and a time stand in front of it). At the last sentence the same name is marked in the file, in the log and on the phone.

1. Now Sam connects the parts. The job version makes the name.
2. The job build packs the shop into a file, and the name is on this file.
3. The job deploy takes this file and starts it on the server.
4. And the alarm says which version did not start.
5. He commits, pushes, and breaks the deploy one more time.
6. With gh run view and log, he opens the log and goes to the line of the alarm.
7. The same name is on the file, in the log, and on his phone.

### 17. What is a composite action?

**Picture:** Three cards: lint, test, build. In each the same lines, marked in one color: “Get Python” with `python-version: "3.14"`, “Install the tools”. At “new version” the number changes to 3.15 in two of the cards, and the third one stays at 3.14, in red. At “one small file” the lines go out of the three cards into one file: `.github/actions/setup-app/action.yml` with `using: composite` and `steps:`. At “one line” each card gets the line `uses: ./.github/actions/setup-app`. At “after the checkout” the step “Get the code” stands over it, with an arrow down.

1. Next, Sam sees the same lines three times: in the jobs lint, test and build.
2. Each of them gets Python, and then installs the tools.
3. For a new Python, he must change three places. One day, he forgets one.
4. A composite action is a group of steps in one small file. You use it as one step.
5. Sam moves the lines into the file action.yml, in the folder setup-app.
6. In each job, one line is left: uses, and the path of this folder.
7. It must come after the checkout, because the file is in the repository.

### 18. What is a reusable workflow?

**Picture:** The job deploy as one card with its four steps. At “test server” a second, equal card for the server “test” in front of the first one for “shop”. At “reusable workflow” the two cards become one file: `.github/workflows/deploy-to.yml` with `workflow_call:` and `inputs:` (server, version). At “two short jobs” two small cards call it, each with an arrow to the file: “test-server” with `server: test`, “shop” with `server: shop`. At “fails” the first one gets a red cross, and the card “shop” gets grey with the word “skipped”; the shop keeps its sign “Open”. At the last sentence the line with `failure()` is marked in the one file.

1. The next wish is larger: each version goes to the test server first, and then to the shop.
2. This is the same job two times: get the package, deploy, ring the alarm.
3. A reusable workflow is a full workflow that another workflow calls.
4. It starts with workflow_call. Its inputs are the server and the version.
5. Two short jobs call it. The first one says test, and the second one says shop.
6. If the version fails on the test server, GitHub skips the job for the shop.
7. And the condition of the alarm stands in only one file.

### 19. Some steps, or a full job?

**Picture:** A table with two columns, “Composite action” and “Reusable workflow”, and three rows that come at their sentences: “You repeat”: some steps / a full job. “Machine”: the one of your job / its own. “Log”: one step / each step. Beside the first column a rack with a small group of steps in it, beside the second one a new rack. At “branch” the history of Git: main with the commit “The alarm names the version”, and a branch “tidy” with two commits.

1. Both files save you lines. Which one do you take? Ask what you repeat.
2. You repeat some steps in a job? Take a composite action. It uses the machine of this job.
3. You repeat a full job? Take a reusable workflow. It brings its own machine.
4. In the log, a composite action is one step. A reusable workflow shows each of its steps.
5. Sam does this work on a branch, and a colleague reads it. The alarm on main works already.

### 20. Do you need all this?

**Picture:** Four questions from top to bottom, each with its answer at the right, green: “You only want to know that a run failed” → an envelope “the email of GitHub”. “Somebody must get up” → `failure()` and a phone. “Two jobs need one value” → “an output”. “The same lines, the third time” → “a shared file”. At “Two times” a small grey “two times: leave it”.

1. Do you need all this? Often, you need less.
2. You only want to know that a run failed? Then the email of GitHub is enough.
3. Somebody must get up at night? Then you need the alarm, with failure in its condition.
4. Two jobs need the same value? Then give it from job to job with an output.
5. The same lines stand there for the third time? Then make a shared file.
6. When they stand there only two times, leave them as they are. You see all of them in one place.

### 21. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. Beside the first one: `-f break-deploy=true`. Beside the second one: `failure()`. Beside the third one: `!cancelled()`. Beside the fourth one: a red card “test” and a deploy that runs, `always()`. Beside the fifth one: a value that is empty on its way, `token=`. Beside the last one: the line of step 15 with the title in it.

1. Some rules keep your conditions right.
2. Break a deploy on purpose, because a quiet alarm proves nothing.
3. Use failure for an alarm, because then it rings only after a fault.
4. Use not cancelled for a report, because you want it after a good run and after a bad one.
5. Do not put always on a deploy, because it then also runs after a red test.
6. Do not put a password into an output, because GitHub does not pass it to the next job.
7. Do not put the text of a stranger into a command. With env, it stays a text.

### 22. The night again, and your turn

**Picture:** The office of the opening in the evening, then the bedroom of Sam is not necessary: only the phone, large, with the moon. The list of the job deploy: “X Deploy”, “✓ Ring the alarm”. The canal lock of the opening, small, with its gate open and the words “if something failed”. At “rings” the phone: “Version 1.4.0-ci.0eaf411 did not start”. At “open again” the sign of the shop changes from Closed to Open. The claim as one large line. Below, two steps for the viewer: “1. Find each if with the word failure” and “2. Make one run fail on purpose”.

1. Look at the night again, now with the new condition.
2. Sam starts the deploy in the evening, and goes home.
3. At night, the new version does not start, and the deploy is red.
4. The alarm asks its own question: did the deploy fail? Yes, so it runs.
5. The phone rings and names the version. Sam gets up, and the shop is open again.
6. A step runs only if all steps before it were good, unless you write a different condition.
7. Now find each condition with the word failure in your workflows. Does it have its two brackets?
8. Then make one run fail on purpose, and see if your alarm comes.
