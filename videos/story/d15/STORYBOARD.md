# A script that tells the truth: storyboard

**Claim:** A script must say loudly that it failed: a clear message for people, and an exit code for the pipeline.

**The idea:** Helen looks after the Fjord Shop. Her script counts the server errors in a log. The log moves to another folder, but the script hides the error, writes zero and ends with exit code 0, so the pipeline is green for two weeks. A clerk at a counter shows the parts one time, in steps 5 and 6: a form, a paper, a word and a stamp. After that, the story is only the work of Helen: she takes the hiding lines out, gives each failure its number, and builds the report again.

| Real thing | In the story |
|---|---|
| The arguments | The filled form |
| The report on standard output | The paper that you take home |
| The message on standard error | What the clerk says to you |
| The exit code | The stamp: done or refused |
| The pipeline | The next office, which looks only at the stamp |

## Where the comparison stops

1. A clerk asks when something is not clear. A script never asks, so the code must say what counts as a failure. Step 6 says this.
2. The Fjord Shop, the two weeks, the customer and the teammate who moved the log are examples. The 238 requests and the 11 server errors come from one sample log of 49 minutes (labs/log-report/shop/access.log), not from two weeks of logs.
3. Each terminal line comes from a real run (redo/brief/runs/d15). The step on GitHub in step 17 is not a real run yet: its two commands ran on a laptop in the way that GitHub starts them (bash -e), and the line “Process completed with exit code 2.” is from the source code of the GitHub runner.
4. An unexpected exception also ends with exit code 1, the same number as “too many errors”. The text on standard error shows the difference. The page says this.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The report that said zero |  | 44 s |
| 2 | What is a script? |  | 40 s |
| 3 | She starts it by hand |  | 38 s |
| 4 | The lines that hide the error |  | 31 s |
| 5 | A form, a paper and a stamp | Office | 27 s |
| 6 | The wrong stamp | Office | 24 s |
| 7 | What is an exit code? |  | 37 s |
| 8 | What is an exception? |  | 37 s |
| 9 | Zero, one or two |  | 31 s |
| 10 | Catch one error by its name |  | 31 s |
| 11 | Two ways out |  | 33 s |
| 12 | What is an argument? |  | 42 s |
| 13 | The true number |  | 32 s |
| 14 | The limit decides |  | 33 s |
| 15 | An empty log is not good news |  | 29 s |
| 16 | What is JSON? |  | 35 s |
| 17 | The script in the pipeline |  | 44 s |
| 18 | A pipe can hide the code again |  | 40 s |
| 19 | One run in one picture |  | 23 s |
| 20 | When is one line enough? |  | 31 s |
| 21 | Dos and don’ts |  | 41 s |
| 22 | That Monday again, and your turn |  | 40 s |

Total: about 12:45.

### 1. The report that said zero

**Picture:** Helen at her desk with a laptop (helen-office). Her screen is the page of the pipeline: a list of mornings, each with a green tick, and the report line “server errors: 0”. A line “Customer: the checkout failed 3 times” comes at “customer”. At “count”, the log lines with 500, 502 and 504 come, and the number 11, with 8 at the checkout. Signs: Expected “Eleven errors” (green), Wrong “Zero errors” (red). Behind the scene, at “moved”: a bridge that is open in the middle, seen from the side, straight and large. Red is the gap, with the text “no such file”. In front of it stands a green light with the text “exit 0”, at “told”. At the title the bridge is still open, but the light is red and says “exit 2”, with a green tick beside it: the fault is visible.

1. For two weeks, your report says the same: the online shop has zero server errors.
2. The pipeline that starts it each morning is green, so nobody looks closer.
3. Then a customer calls: the checkout failed three times.
4. You count eleven server errors in the log of this morning, eight of them at the checkout.
5. The log file moved to another folder, and your script did not find it.
6. But the script hid this error, wrote zero, and told the pipeline that all is good.
7. The cure is a true exit code: the one number that a program gives back at its end.
8. In this video, you write a log report with options, clear errors and an exit code you can trust.

### 2. What is a script?

**Picture:** Helen at the left. At the right the server of the Fjord Shop as a rack, and the log file as a long page: one line falls into it for each request. Real lines, shortened: “GET /products 200”, “GET /api/checkout 500”. At “status” the column with the number gets a mark, and 500 is red. At “two hundred” the count 238 lines. At “script” the file logsum.py comes, and its mark moves from the top to the bottom. Then it goes over the log lines, and a counter grows by one at each red 5.

1. This was the Monday of Helen, an engineer who looks after the Fjord Shop, an online shop.
2. Its server writes a log: a file with one line for each request.
3. Each line has a status. A status of five hundred or more means that the server failed.
4. The log of one morning has two hundred and thirty-eight lines, too many to count by hand.
5. So Helen wrote a script: a file with commands that the computer runs from top to bottom.
6. Her script opens the log, looks at each line, and counts each status that begins with a five.
7. At the end, it writes one number. This number is the report.

### 3. She starts it by hand

**Picture:** The black terminal in the folder log-report. typed: uv run logsum.py. Output: “server errors: 0”. Then ls logs/access.log, output “ls: logs/access.log: No such file or directory”, the words “No such file” marked red at “file”. Beside the terminal two folders: logs (empty) and shop, and the file access.log moves from logs to shop at “moved”. The 0 in the output gets a red cross at “no work”.

1. Now Helen wants to know why the report was wrong, so she starts the script by hand.
2. She uses the tool uv. It finds the correct Python and runs the script.
3. The answer is the same as each morning: zero server errors.
4. Then she looks for the log file with the command ls. The answer: no such file.
5. Two weeks ago, a teammate moved the log from the folder logs to the folder shop.
6. So the script did no work at all, and it still wrote a zero.
7. A zero looks like good news, and this is why nobody saw the fault.

### 4. The lines that hide the error

**Picture:** The editor with the nine real lines of logsum.py (steps/1-silent.py). A mark goes with the voice: “try”, then the line with open, which gets a red cross at “fails”; an arrow jumps from there over the loop down to “except Exception”; then “pass” large at “pass”. At the right the counter errors = 0, which never moves. At the end “server errors: 0” goes out with the green word “success”, and a red cross on it.

1. How can a script lose its file and say nothing? Helen opens the code.
2. The word try means: try these lines. The line with open fails, because the file is not there.
3. So Python jumps down to the line with except. It catches errors of all kinds.
4. And under it stands only one word: pass. It means: do nothing.
5. The counter still has its first value, zero, and the last line writes it.
6. Then the script ends, and it tells the pipeline: success.

### 5. A form, a paper and a stamp

**Picture:** Soft 3D: an office with a counter, a clerk behind it and a visitor in front. The visitor gives a filled form. The clerk goes to the cabinet and comes back, a paper goes over the counter to the visitor. The clerk speaks (a speech mark). Then the stamp comes down on the paper: “done”, green. Behind the visitor the second office, with a queue, where a worker looks only at the stamp.

1. Think of a clerk at a counter in an office.
2. You fill in a form, and the clerk looks into the cabinet for you.
3. The clerk writes the answer on a paper. If something is wrong, the clerk tells you.
4. The last thing is a stamp on the paper: done, or refused.
5. The next office has a long queue. It does not read the paper. It looks only at the stamp.

### 6. The wrong stamp

**Picture:** The same office. The drawer of the cabinet is empty (red). The clerk writes 0 on the paper and stamps it “done”. The next office sees the green stamp and lets the paper through; a red cross comes on the stamp. Then the clerk with a question mark; at “script” the question mark goes away, and the file logsum.py stands in its place.

1. One day, the drawer in the cabinet is empty, and the clerk does not say it.
2. The clerk writes a zero on the paper, and stamps it: done.
3. The next office sees the stamp, and nobody asks a question.
4. A good clerk asks you when something is not clear. A script never asks.
5. So the code must say what counts as a failure.

### 7. What is an exit code?

**Picture:** Flat again. At the left the program logsum.py as a file; when it ends, one number drops out of it: the exit code. 0 is green, 1, 2 and 127 are red. Then the terminal: uv run logsum.py with “server errors: 0”, then typed: echo $?, output 0. At the right the pipeline of GitHub with one step, which reads only the number: 0 makes it green. At “other” a second step with the number 2 turns red. At the end three small signs: pipeline, clock (a timer), container.

1. The script of Helen is like this clerk, and its stamp is the exit code.
2. Each program gives back one number when it ends. This number is the exit code.
3. Zero means success. Each other number means that something went wrong.
4. The terminal keeps this number, but does not show it. Helen asks for it with echo.
5. The old script gave back a zero: success.
6. A pipeline reads only this number. Zero is a green step, and each other number is a red one.
7. You meet exit codes in each pipeline, at each timed job, and when a container stops.

### 8. What is an exception?

**Picture:** The editor: the lines try, except and pass go away (steps/2-crash.py stays). The terminal: uv run logsum.py with the last two lines of the real output large: “with open("logs/access.log") as log:” and “FileNotFoundError: [Errno 2] No such file or directory”. Two marks: the name of the error, and line 2 of the code. Then echo $? with 1, and the step of the pipeline turns red, with a green tick beside it: the fault is visible.

1. What does Python do when nobody hides the error? Helen takes try, except and pass away.
2. She starts the script again, and Python stops at the line with open.
3. It writes an exception: the name of the error, and its place in the code.
4. The name of this one is file not found error.
5. The exit code is now one, so the pipeline shows a red step.
6. This is better than a wrong zero. A script that stops does not lie.
7. But this text is for a programmer. A person who waits for the report needs one clear line.

### 9. Zero, one or two

**Picture:** Three large cards beside each other, each comes at its number: 0 “the shop is good” (green), 1 “too many errors in the log” (red), 2 “the script did no work” (red). Under each card who acts: 0 nobody, 1 a hand that points to the shop, 2 a hand that points to the script. The cards stay small in the corner of later steps.

1. One number can say more than good or bad. So the team of Helen agrees on three.
2. Zero: the script read the log, and the shop is good.
3. One: the script read the log, and the shop has too many errors.
4. Two: the script did no work, because the file or an option was wrong.
5. So one means: look at the shop. And two means: look at the script.
6. With a number for each case, the right person starts at the right place.

### 10. Catch one error by its name

**Picture:** The editor with steps/3-named.py. The line “except FileNotFoundError as err:” gets a mark at “name”. A small gate beside it: the card FileNotFoundError goes in, another card, PermissionError, does not go in and stops the script (red step). Then the marks on the print line and on sys.exit(2). The terminal: uv run logsum.py, output “logsum: no such file: logs/access.log”, echo $?, output 2.

1. Now Helen writes the except line again, but with a name: file not found error.
2. So this line catches only this one error. Each other error still stops the script.
3. Under it stand two lines. The first one writes a message: no such file, with its name.
4. The second one ends the script with the exit code two.
5. She starts it with the lost file again. One clear line comes, and the exit code is two.
6. Nobody can read this as zero errors.

### 11. Two ways out

**Picture:** The file logsum.py in the middle with two pipes to the right. The upper one, blue, “standard output: the report”. The lower one, orange, “standard error: messages”. First both end on the screen. Then the terminal: uv run logsum.py > report.txt. The upper pipe turns to the file report.txt, the lower one still ends on the screen: “logsum: no such file: logs/access.log”. cat report.txt shows nothing. At the last sentence, for a moment, both texts go through one pipe into the file, and the message is lost in it (red).

1. A script has two ways out for its text. Usually, both of them end on your screen.
2. The first one is standard output. It is for the result: the report.
3. The second one is standard error. It is for messages, such as a warning or a failure.
4. Helen tries it: the sign greater than sends the standard output into a file, report.
5. The message still comes to her screen, and the file is empty.
6. With only one way, the message goes into the file too, and nobody reads it there.

### 12. What is an argument?

**Picture:** The line open("logs/access.log") in the editor: the path gets a red mark at “code”. Then the path comes out of the code, and the command stands large as an anatomy: “uv run logsum.py”, “shop/access.log” (the argument), “--max-error-rate 5” (an option), each part with its name at its word. A small form with two lines, file and limit, looks back at the clerk one time. Then the terminal: uv run logsum.py, output two lines: “usage: logsum [-h] [--max-error-rate PCT] [--json] file” and “logsum: error: the following arguments are required: file”. Card 2 lights up.

1. The path of the log still stands in the code. When the log moves again, the code must change.
2. An argument is a word that you write after the name of the script, like the form for the clerk.
3. So Helen takes the path out of the code. Now the script gets its file as an argument.
4. An option is an argument with a name. You can leave it out, because it has a normal value.
5. Her option is a limit: how many percent of the requests can fail.
6. A part of Python, argparse, reads all these words from the command.
7. Helen leaves the file out one time. argparse says what is missing, and ends with two.

### 13. The true number

**Picture:** The terminal. typed: uv run logsum.py shop/access.log. The real output, five lines: “238 requests, 11 server errors (4.6%)”, “6  500 /api/checkout”, “3  502 /api/payments/charge”, “2  504 /api/checkout”, “logsum: 4.6% is above the limit of 1.0%”. Beside it 238 small squares, 11 of them red, and then 8 of these with the word checkout. The number 0 of the old report stands small at the top, crossed out, and 11 in its place.

1. Now Helen gives the script the new path, in the folder shop.
2. It reads two hundred and thirty-eight requests, and eleven of them are server errors.
3. This is four point six percent of this one log.
4. Under this line stand the pages: six errors and two errors at the checkout, three at the payment.
5. So eight of the eleven are at the checkout. This is the fault that the customer met.
6. The last line is a message: the rate is above the limit of one percent.

### 14. The limit decides

**Picture:** A scale from 0 to 6 percent with a needle at 4.6. The limit is a line at 1 percent: the needle is above it, red, card 1 lights up, and the terminal shows echo $? with 1. Then typed: uv run logsum.py shop/access.log --max-error-rate 5. The line moves to 5, the needle does not move, and the scale is green: echo $? shows 0. At “facts” the needle has a mark, at “decision” the line. At the end the line moves back to 1.

1. Is four point six percent too much? The limit decides it.
2. Helen gave no limit, so the normal value of one percent counts. The exit code is one.
3. Now she makes a test, and sets the option max error rate to five.
4. The same log and the same eleven errors, but the exit code is zero.
5. So the numbers in the report are facts, and the limit is a decision of the team.
6. A shop with one failure in twenty requests is not good, so the team keeps one percent.

### 15. An empty log is not good news

**Picture:** Two log files beside each other: the full one with 238 lines and an empty one with 0. Over the empty one the words “0 errors of 0 requests” with a green tick, which turns into a red cross at “lie”. Then the terminal: touch empty.log, uv run logsum.py empty.log, output “logsum: no requests in empty.log”, echo $?, output 2. Card 2 lights up.

1. One more zero can lie. The file is there, but it is empty.
2. Zero errors in zero requests: this looks like a perfect morning.
3. But the shop was open, so its log cannot be empty.
4. For this reason, the script also counts the requests that it read.
5. Helen makes an empty file with touch, and gives it to the script.
6. The message says: no requests. The exit code is two, because the script did no work.

### 16. What is JSON?

**Picture:** At the left the report for people, at the right the same numbers as JSON, with the real five lines: {, "requests": 238, "server_errors": 11, "error_rate": 4.62, }. At “name” the names get a mark, at “value” the values. Then the terminal: uv run logsum.py shop/access.log --json | jq .server_errors. The upper pipe (standard output) goes into jq, and 11 comes out. The lower pipe with the message “logsum: 4.6% is above the limit of 1.0%” goes past jq to the screen.

1. A person reads this report. But a program also wants one number from it, for a chart.
2. A sentence is hard for a program, because its words and spaces can change.
3. JSON is a form of text for data. Each value has a name in front of it.
4. With the option json, the script writes the same numbers in this form.
5. Then the tool jq reads the JSON. Helen asks for the server errors, and gets one number: eleven.
6. This works because only the report goes to jq. The message goes the other way, to her screen.

### 17. The script in the pipeline

**Picture:** The file report.yaml in the editor, with its last two lines marked: “name: Error report” and “run: uv run logsum.py shop/access.log”. At the right the page of a run on GitHub with three steps: checkout, setup-uv, Error report. First the path in the run line is logs/access.log, and the step turns red: “logsum: no such file: logs/access.log”, “Error: Process completed with exit code 2.” Then the path is shop/access.log: the five lines of the report and “exit code 1”. The cards 2 and 1 light up in turn. Sentence 2: the file report.yaml lights up, and beside it the two signs: the dash, and a name with a colon.

1. Now the script goes back into its pipeline on GitHub. There, it is one step.
2. The file report.yaml gives GitHub the steps. A dash begins a step, with names and values.
3. The step has one line: run, with the same command as on the laptop.
4. GitHub starts the command, waits for its end, and reads the exit code.
5. First, Helen puts the old path in, because she wants to see the failure.
6. The step is red: no such file, exit code two. This red step was missing for two weeks.
7. Then she writes the correct path. The step is still red, but now with the exit code one.
8. The script works, and it tells the truth: the shop has a problem.

### 18. A pipe can hide the code again

**Picture:** The two programs logsum.py and jq with a pipe between them, each with its own exit code under it. With the wrong path: logsum.py gets 2 (red), jq gets 0 (green), and only the last number goes on to the step, which turns green, with a red cross on it. The terminal: uv run logsum.py logs/access.log --json | jq .server_errors, output “logsum: no such file: logs/access.log”, echo $?, output 0. Then set -o pipefail, the same command again, echo $?, output 2, and the step turns red. At the end the line “shell: bash” in report.yaml.

1. One trap is left: the sign between the script and jq. It is a pipe.
2. A pipe connects two programs: what the first one writes, the second one reads.
3. But the exit code of a pipe comes only from the last program.
4. Helen tries it with the wrong path. The script ends with two, and jq gets no text.
5. For jq, this is no fault, so the full line ends with zero. A pipeline shows it in green.
6. One setting repairs this: pipefail. Now one failure in the pipe is enough, and the code is two.
7. On GitHub, the line shell bash in the step switches it on.

### 19. One run in one picture

**Picture:** One drawing that builds from the left to the right. Left: the arguments, file and limit. Middle: logsum.py, which reads the log shop/access.log below it. Right, three ways out, one under the other: standard output with the report to a person and to jq; standard error with the message to Helen; the exit code to the pipeline. The cards 0, 1 and 2 stand at the exit code.

1. This is one run of the script in one picture.
2. The arguments go in: the file, and the limit.
3. The report goes out on standard output, for a person or for the next program.
4. The message goes out on standard error, for the person who repairs the fault.
5. And the exit code goes to the pipeline, which reads nothing else.

### 20. When is one line enough?

**Picture:** Two questions from top to bottom, with the answer at the right. First: “One time, and you read it yourself” with the terminal line awk '$9 >= 500' shop/access.log | wc -l and its output 11, green. Second: “Each day, or for others” with the file logsum.py, its limit, its message and its exit code.

1. Do you need such a script for each question? Two cases help you.
2. You ask one time, and you read the answer yourself.
3. Then one line is enough. The tool awk looks at one column, and finds the same eleven errors.
4. If the file is not there, you see the message with your own eyes.
5. Or a pipeline asks each day, and other people trust the answer.
6. Then write a script with a limit, a clear message and an exit code.

### 21. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. The last sentence gets a line of its own below the two columns.

1. Some rules help you with each script.
2. Catch an error by its name, because then an unknown error still stops the script.
3. Send messages to standard error, because the report must stay clean for the next program.
4. Say how much the script read, because zero errors in zero requests is no result.
5. Do not write except with pass, because a hidden error looks the same as a success.
6. Do not write a zero for a lost file, because nobody can see that it is not true.
7. Do not use one number for each failure, because then nobody knows where to look.
8. And test the failure too, not only the success.

### 22. That Monday again, and your turn

**Picture:** The pipeline page of the opening again. This time the step is red on the first morning, with “no such file” and exit code 2. Then the report with 11 server errors and the 8 at the checkout. Helen, calm. Then the bridge of the opening, small, with its red light. Below two steps for the viewer: “1. Start your script with a wrong path” and “2. echo $?”.

1. Look at the story of Helen one more time, now with the new script.
2. Again the log moves to another folder, but on the next morning the step is red.
3. The message names the lost file, so Helen repairs the path on the same day.
4. Then the report shows eleven server errors, and the team looks at the checkout.
5. A script must say loudly that it failed: a message for people, an exit code for the pipeline.
6. Now take one of your own scripts, and start it with a wrong path.
7. Then ask for the exit code with echo. If it is zero, your script does not tell the truth.
