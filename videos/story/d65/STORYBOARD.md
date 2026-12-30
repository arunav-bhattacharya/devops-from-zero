# Check what an AI assistant writes: storyboard

**Claim:** A check proves only the question that it asks. Correct form and a working result do not prove that a change is safe.

**The idea:** Zoe asks her coding assistant for one firewall rule, so that a report tool can read the database of Bookshop. The report works at the first try, and three weeks later strangers try passwords: the rule is open for all addresses. A fast trainee in a hotel shows the reason one time, in steps 6 and 7. After that, the story is only the work of Zoe: she sends the same rule through each check, writes a rule of her own that stops it, and gives the assistant better input.

| Real thing | In the story |
|---|---|
| The assistant | The fast trainee |
| Your files, addresses and errors | The tour of the hotel |
| The automatic checks | The list with fixed points |
| Your review | The colleague who asks: who else can use this key? |

## Where the comparison stops

1. A trainee remembers a mistake tomorrow. The assistant starts new each time, so the rule must stand in a file or in a check. Step 7 says this.
2. Zoe, Bookshop, the three weeks and the forty thousand failed sign-ins are examples. The first draft is an example too: it was written for the story.
3. What small models really wrote: we asked two local models (qwen3.5:9b and qwen3.5:4b) the question of Zoe, five times each. No answer had the address of the report tool. Two of the ten had 0.0.0.0/0 as a source of port 5432, each with a note to change it or to use it with caution. With the address in the question, the larger one wrote the correct address five times of five, and a wrong field name four times of five (redo/brief/runs/d65). Larger models can do better or make other mistakes.
4. Step 4: the points of the next word and the address 192.168.1.100 are from qwen3.5:9b on our computer (redo/brief/runs/d65/next-word.log). Another model, or another run, gives a little different points. A model works with pieces of words, and the film says words.
5. Each terminal line comes from a real run: Terraform 1.17.3 with the AWS provider 6.75.0, checkov 3.4.18, pytest and check_plan.py. The plan ran with invented keys and no AWS account, and nothing was applied. The job on GitHub in step 19 is a drawing. The same job ran on 30 December 2026 in a practice repository, without the login to AWS.
6. A firewall rule alone does not open a database: its server must also have a public address. Step 2 says why this one has it. A password still stands behind the firewall.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | It works, and it is open |  | 46 s |
| 2 | One small task |  | 40 s |
| 3 | The answer comes fast |  | 37 s |
| 4 | Where does the answer come from? |  | 50 s |
| 5 | Why the four zeros? |  | 41 s |
| 6 | A fast trainee | Hotel | 26 s |
| 7 | The list and the colleague | Hotel | 32 s |
| 8 | What does a check of the form prove? |  | 37 s |
| 9 | Valid, and still open |  | 24 s |
| 10 | What is a plan? |  | 35 s |
| 11 | What is a security scan? |  | 27 s |
| 12 | The door that is not on the list |  | 31 s |
| 13 | What is a team rule? |  | 37 s |
| 14 | The team rule stops the draft |  | 32 s |
| 15 | What is context? |  | 37 s |
| 16 | The second draft |  | 36 s |
| 17 | What does a person see? |  | 40 s |
| 18 | Which check finds which fault? |  | 35 s |
| 19 | The checks in the pipeline |  | 37 s |
| 20 | When is less enough? |  | 33 s |
| 21 | Dos and don’ts |  | 47 s |
| 22 | The firewall again, and your turn |  | 35 s |

Total: about 13:13.

### 1. It works, and it is open

**Picture:** Zoe at her desk in the office with her laptop (zoe-office). Her screen is the dark terminal of a coding agent, with no brand. It shows her real words, “The report tool cannot reach the database on port 5432. Write a firewall rule in Terraform for AWS.”, then the file report.tf as written, and at “works” a line “sales report: full” with a green tick. At “three weeks later” the screen changes to the log of the database: lines “FATAL: password authentication failed for user "postgres"” run up, and a counter ends at 40,000 at “forty thousand” (small note: Example numbers). Signs: Expected “One tool gets in” (green), at “let” ; Wrong “Everybody gets in” (red), at “internet”. Behind the scene, at “rule” in sentence 4: a garden fence from the front, straight and large, with a small gate. A person with the sign “report” goes in through it. At “other” a bush at the side moves away, and a second gate stands open to the street, red, with 0.0.0.0/0 on it. At the title the cure: the bush is small, the second gate is closed, and the first gate has one address on it, 203.0.113.25, with a green tick.

1. Your coding assistant writes one firewall rule, and the sales report works on the first try.
2. The check of the form is green, so the change goes live on the same day.
3. Three weeks later, the log of the database shows forty thousand failed sign-ins from strangers.
4. The rule let the report tool in, and also all other computers on the internet.
5. Too much access breaks nothing, so no tool and no person saw it.
6. The assistant did its task, but nobody asked: who else can come in now?
7. An answer of an AI assistant needs checks, and each check proves only the question that it asks.
8. In this video, you see which check finds which fault, and how to stop a rule that is too open.

### 2. One small task

**Picture:** Zoe at the left. One wide picture that later steps use again: at the left, outside, the report tool as one server (rack) with its chart of sales; at the right the cloud as a large light frame, and in it the database (known sign of PostgreSQL) with a label “public address”. Between them, at “firewall”, a wall with small closed doors, each with a port number: 22, 80, 443, 5432. The line from the report tool ends at the closed door 5432 (red cross). At “assistant” the dark window of the coding agent comes, and at “types” her sentence is typed: “The report tool cannot reach the database on port 5432. Write a firewall rule in Terraform for AWS.”

1. This was the work of Zoe, an engineer at Bookshop, an online bookshop.
2. The sales are in a database, and a report tool makes a chart from them each morning.
3. The report tool runs outside the cloud, so the database has a public address: all can reach it.
4. A firewall stands in front of the database. Each door, a port, is closed until a rule opens it.
5. The database listens on port fifty-four thirty-two, and this door is still closed.
6. Zoe opens her coding assistant: a program that reads her files and writes code for her.
7. She types: the report tool cannot reach the database, write a firewall rule.

### 3. The answer comes fast

**Picture:** The window of the coding agent writes the file report.tf (labs/check-the-answer/draft-1/report.tf), nine lines. Marks go with the voice: “ip_protocol, from_port, to_port” at “port”, then the line cidr_ipv4 = "0.0.0.0/0" at “source”, large and still blue. At “each address” the wide picture of step 2 comes back: door 5432 opens, the report tool goes in (green), and then many small unknown computers from all sides also find the open door (red). In front of the database a second small lock, “password”, holds; strangers try it, and a counter runs at “day and night”. Zoe sees only the full report on her screen.

1. The answer comes in a minute: a file for Terraform, the tool that builds a cloud from text.
2. The rule has a port, the correct one. And it has a source: who can come in.
3. The source is 0.0.0.0/0. This looks like an empty value.
4. But it means the opposite: each address on the internet.
5. So the report tool gets in, and all other computers can knock at the same door.
6. The password still stands behind it. But now strangers can try passwords, day and night.
7. Zoe sees a full report, and she goes to her next task.

### 4. Where does the answer come from?

**Picture:** Top: a card “You” with the sentence and an empty place; the word blue comes into it at “blue”, and below it some sentences with a blue sky. Bottom: a program with many texts, the same sentence, and the real chances of the next word as bars (blue 26, clear 7, bright 7, all others 60 of 100). Blue goes into the empty place, then “because”, then “of”. At “called”, the program gets its name: AI model. Then the other test: “The IP address of our report tool is” and the invented answer 192.168.1.100, with a red cross. Real output: redo/brief/runs/d65/next-word.log.

1. Where does such an answer come from? First, try a small test on yourself.
2. Complete this sentence: on a sunny day, the sky is ...
3. You thought: blue. You did not look out of the window. You know it from many sentences.
4. A program can do this too. From many texts, it learned which word often comes next.
5. We asked a small one. Blue gets twenty-six points of one hundred, and clear gets about seven.
6. It writes blue, reads all the text again, and chooses the next word. So the answer grows.
7. Such a program is called an AI model.
8. But likely is not the same as true. We wrote: the address of our report tool is ...
9. The model wrote a full address. It never saw our tool, so it wrote one that is likely.

### 5. Why the four zeros?

**Picture:** At the left the words of Zoe go into a box “AI model”. Out of it comes the file, word after word. Behind the box a stack of many small example files; some of them light up with the line 0.0.0.0/0. At “stands in no example” an empty field “address of the report tool: ?” in the words of Zoe gets a red mark. At “ten times” ten small answers stand in two rows of five, each with its source line: real values from the log, for example 192.0.2.0/28, var.report_tool_public_ip, 10.0.1.0/24, <REPORT_TOOL_CIDR>, 192.168.1.50/32, 10.0.0.0/8, and two times 0.0.0.0/0, red at “two of them”. Label: “two small local models, our runs”.

1. Now look at the rule again. The words of Zoe go into the model.
2. The model writes the text that is likely after these words. It learned this from many examples.
3. Many examples open a port for each address, because then the example works for each reader.
4. The address of this report tool stands in no example, and Zoe did not give it.
5. We asked two small local models the same question, ten times in all.
6. No answer had the correct address. The models put an invented value or an empty place there.
7. And two of them had the four zeros. So look first at the thing that you did not say.

### 6. A fast trainee

**Picture:** Soft 3D: the front desk of a hotel. A trainee with a badge “first day”, a guest-less lobby, a manager (Zoe has no part here) and a window cleaner. At “key” the manager points to a row of keys. The trainee works fast at a key machine, and a clean key with a neat label “window cleaner” comes out. The window cleaner opens room one (green tick). At “each room” all doors of the corridor open one after the other with the same key, red.

1. Think of a fast trainee on the first day in a hotel.
2. You ask for a key for the window cleaner. One minute later, the key is ready.
3. It has a clean label, and the window cleaner gets into the first room.
4. But the same key opens each room of the hotel, also the room with the safe.
5. The trainee did not know the hotel, and did not ask.

### 7. The list and the colleague

**Picture:** The same hotel. A colleague with a list on a clipboard: “label”, “key turns” get green ticks. The point “which rooms?” is not on the list: an empty line, red at “only”. Then the colleague holds the key up and looks along the corridor (question mark). The trainee gets a tour of the house: floor plan in hand, and the next key opens one room only (green). At “remembers” the trainee with a memory mark; at “new” the coding agent with an empty window. At “file” the file and the check list stand in the place of the trainee.

1. So a colleague looks at each key, with a list. Is the label correct? Does the key turn?
2. The list is fast, but it finds only the faults that stand on it.
3. Then the colleague asks one more question: who else can use this key?
4. The trainee gets a tour of the hotel, and the next key opens one room.
5. One thing is different: a trainee remembers a mistake, but the assistant starts from zero.
6. So your rule must stand in a file, or in a check.

### 8. What does a check of the form prove?

**Picture:** Flat again. Zoe closes door 5432 first (red to grey). Then an empty row of five places for checks, which grows in the next steps: “form” lights up now. The black terminal in the folder check-the-answer. `cp wrong-name/report.tf .`, `terraform init` (its long output is left out). typed: terraform validate. Output, shortened to four lines: “Error: Missing required argument” and “The argument "ip_protocol" is required, but no definition was found.” at “missing”, then “Error: Unsupported argument” and “An argument named "protocol" is not expected here.” at “not expected”. Beside it the two names: protocol (red cross) and ip_protocol (green tick).

1. The assistant is like this trainee. So Zoe closes the door again, and tests each check.
2. Which one can stop such a rule? She begins with the check of the form.
3. It asks: does each name in the file exist, and does each value have the correct type?
4. This is useful, because a model also invents names. Our small model wrote protocol.
5. The correct name is a little different: IP protocol.
6. Zoe tries this file. The command terraform init gets the parts that Terraform needs.
7. Then terraform validate stops: one name is missing, and one name is not expected here.

### 9. Valid, and still open

**Picture:** The terminal: `cp draft-1/report.tf .`, `terraform validate`, output “Success! The configuration is valid.” The place “form” in the row gets a green tick. Beside it the wide picture with door 5432 open, and red. The two stand side by side: green word “valid”, red open door.

1. Now Zoe takes the first draft, the one that was live, and she starts the same command.
2. The answer: success, the configuration is valid.
3. Each name exists, and each value has the correct type.
4. But this rule still opens the door for each address.
5. Valid means only that Terraform can read the file. It does not mean that the rule is good.

### 10. What is a plan?

**Picture:** The terminal. typed: terraform plan -out=plan.out. Shortened output, five lines: “# aws_vpc_security_group_ingress_rule.report will be created”, “+ from_port = 5432”, “+ to_port = 5432”, “+ cidr_ipv4 = "0.0.0.0/0"”, “Plan: 1 to add, 0 to change, 0 to destroy.” The mark goes to the last line at “one”, then to the source line at “source”. At the right a sheet plan.out comes out of the terminal. The place “plan” in the row gets a neutral blue eye, no tick. At “hundred lines” the plan becomes a long page, and the source line gets small in it.

1. The second look is the plan: the list of changes that Terraform will make, before it makes them.
2. Zoe starts terraform plan, and saves the result in a file.
3. At the end stands a sum: one to add, nothing to change, nothing to destroy.
4. And in the middle stands the source, with all its zeros.
5. The plan shows the fact. But it does not say: this is bad.
6. In a plan with hundreds of lines, a tired person does not see it.
7. Keep this file in mind, because a later check reads it.

### 11. What is a security scan?

**Picture:** The file report.tf at the left, at the right a long list “known faults”, and a lens goes down the list. The terminal: `uvx checkov -f report.tf --compact --quiet`, real output two lines: “terraform scan results:” and “Passed checks: 5, Failed checks: 0, Skipped checks: 0”. The place “scan” gets a green tick, and then a red cross beside the open door at “still”.

1. The third check is a security scan. It compares your file with a list of known faults.
2. Such a list is large, and other people keep it up to date for you.
3. Zoe uses checkov, a free scanner, and gives it the file with the open rule.
4. The result: five checks passed, and zero failed.
5. So a tool for security is green, and this rule still opens the database for everybody.

### 12. The door that is not on the list

**Picture:** The five checks as five cards, each at its words: 22, 3389, 80, all ports, description. At “no card” a sixth, empty place with 5432, red. Then the terminal: `uvx checkov -f port-22/report.tf --compact --quiet`, output “Passed checks: 4, Failed checks: 1, Skipped checks: 0”, and “Check: CKV_AWS_24: "Ensure no security groups allow ingress from 0.0.0.0:0 to port 22"” with “FAILED” red. The card 22 lights up.

1. How can this be? Zoe looks at the names of the five checks.
2. Three of them look at one port each: twenty-two, thirty-three eighty-nine, and eighty.
3. One looks for a rule with all ports. The last one looks for a missing description.
4. None of the five has the port of her database.
5. She makes a test: the same open rule, but now for port twenty-two.
6. The scan stops it. So the scanner works, but it knows only the doors on its list.

### 13. What is a team rule?

**Picture:** One sentence stands large: “Port 5432 never opens for all addresses.” It changes into a small file check_plan.py with two questions as a small gate: “Is 5432 in this rule?” and “Is the source all addresses?”, two times yes leads to a red STOP. Then the terminal: `uv run --with pytest pytest -q`, output “6 passed” with six dots, and beside it six small cards: three bad rules that stop (red), three good ones that go through (green).

1. Each team knows something that no public list has. A team rule writes it down as code.
2. The rule of Zoe is one sentence: port fifty-four thirty-two never opens for all addresses.
3. She writes it as a small script in Python. It asks two questions about each firewall rule.
4. Is our port in it? Is the source all addresses? Two times yes means: stop.
5. But a check that never stops anything looks green too.
6. So she writes six tests: three bad rules that it must stop, and three good ones.
7. All six pass. Now she can trust the script.

### 14. The team rule stops the draft

**Picture:** plan.out from step 9 goes into `terraform show -json plan.out > plan.json` and becomes a page of data; the three values address, to_port 5432 and cidr_ipv4 0.0.0.0/0 light up. Terminal, typed: uv run check_plan.py plan.json. Real output: “DENY aws_vpc_security_group_ingress_rule.report: port 5432 is open for 0.0.0.0/0”. `echo $?` is not shown; a small tag “exit code 1” comes at “exit code”. The place “team rule” in the row gets red with a green tick beside it: the fault is visible.

1. The script needs data. The command terraform show writes it as JSON, text for programs.
2. Now Zoe starts her own rule, and gives it this plan.
3. The answer begins with the word deny. Then comes the reason: the port is open for all addresses.
4. The exit code is one, so a pipeline stops here too.
5. The form, the plan and the scan did not stop this rule. Her sentence did.
6. It found the open door because it is the first check that asked for it.

### 15. What is context?

**Picture:** The box “AI model” of step 4 again. In front of it a frame “context”: all that the model reads for one answer. First it holds only the one sentence of Zoe, and most of it is empty. Then three cards go in, each at its words: “address: 203.0.113.25”, “plan: + cidr_ipv4 = 0.0.0.0/0”, “DENY ... port 5432 is open”. Then a fourth card: “Change only this one rule.” The empty place of step 5 is filled, green. At “file” the page AGENTS.md with two lines: “A firewall rule names one source.” and “If you do not know an address, ask.”

1. Now the assistant gets a second try, with a better context.
2. The context is all the text that the model reads for one answer: your words, files and errors.
3. Zoe adds three facts: the address of the report tool, the plan, and the message of her rule.
4. She also writes a limit: change only this one rule.
5. With the address in the text, the model does not need to invent it.
6. And the rules for all tasks go into a file with the name AGENTS.md, in the repository.
7. Many assistants read this file at the start of each task.

### 16. The second draft

**Picture:** The file draft-2/report.tf in the editor, first only its first block: cidr_ipv4 = "203.0.113.25/32" gets green at “one computer”. Then the terminal: `cp draft-2/report.tf .`; the checks run one after the other as short lines with their real results: “Success! The configuration is valid.”, “Passed checks: 10, Failed checks: 0, Skipped checks: 0”, “OK 2 firewall rule(s) read, port 5432 is not open for all”. The row of checks is green. At “two” the number 2 in the last line gets a sand mark, and a question mark stands beside it. The second block of the file stays folded.

1. The second draft has one address, with /32 at the end. This means: one computer.
2. With these facts, our small model wrote the correct address five times out of five.
3. In four of these five answers, a field had a wrong name. So the check of the form stays.
4. Zoe makes a new plan, and sends the second draft through all checks.
5. The form is valid. The scan has no failure. Her own rule says OK.
6. All green. But one small number stands in the last line: two firewall rules read.
7. Zoe asked for one.

### 17. What does a person see?

**Picture:** The pull request of Zoe on GitHub, the page “Files changed”. Three questions at the left, each at its words. “Who can come in?”: the block with 203.0.113.25/32, green. “What did nobody ask for?”: the second block opens: port 22, cidr_ipv4 = "10.0.0.0/16", red. “What is missing?”: an empty line in the description of the pull request, and then the words “After the change: start the report one time”, green. At “takes” the second block goes away, and the wide picture shows two doors: 5432 with one address, and 22 closed. `cp draft-3/report.tf .` stands small below.

1. Now a person looks at the change. This is the review, and it asks questions that are on no list.
2. First: who can come in? The report tool, with one address. Good.
3. Second: what did nobody ask for? A second rule opens port twenty-two for the internal network.
4. The assistant added it. No check is red, because no check has a question about it.
5. Two of our ten test answers did the same: they added port twenty-two, and nobody asked.
6. Third: what is missing? A test: after the change, Zoe must start the report one time.
7. She takes the second rule out. The third draft has one rule with one address.

### 18. Which check finds which fault?

**Picture:** One table that builds row by row; the five columns are the places of the row: form, plan, scan, team rule, person. Row 1 “name that does not exist”: tick at form. Row 2 “port 22 open for all”: tick at scan. Row 3 “port 5432 open for all”: tick at team rule. Row 4 “a rule that nobody asked for”: tick at person. All other places are empty and grey. The column “plan” has a small eye, and a line goes from it to team rule and to person.

1. These are the four faults, and the check that found each one.
2. A name that does not exist: the check of the form finds it.
3. An open port twenty-two: the scan finds it, because this door is on its list.
4. The open door of the database: only her own rule stops it.
5. A second rule that nobody asked for: the person sees it.
6. And the plan gives the facts to her own rule and to the person.
7. So each check has its own question, and not one of them has all the questions.

### 19. The checks in the pipeline

**Picture:** The page of a pull request on GitHub with a job “checks” and its four steps: Form, Known faults, Plan, Our own rule. With draft 1 the last step is red, and the button “Merge” is grey, with the word “Required”. At “files” the assistant (dark window) reaches for check_plan.py and checks.yaml; at “approve” a small person sign “code owner” stands in front of the two files, and the way is closed.

1. A check that you must remember is a check that you forget. So Zoe puts them into the pipeline.
2. Each pull request now runs the form, the scan, the plan and her own rule.
3. On GitHub, she makes this job a required check. When it is red, nobody can merge.
4. One way is still open. The assistant writes files, and the checks are files too.
5. It can change a red check so that it is green.
6. So a person of the team must approve each change of these files.
7. Then the assistant cannot switch off its own check alone.

### 20. When is less enough?

**Picture:** Three questions from top to bottom, with the answer at the right, each at its words. 1 “A text, or a small script for your own laptop” → “Read it, and run it”. 2 “It changes a server, a network or data” → “Checks and a review”. 3 “You cannot read this file” → “Ask a person who can”.

1. Do you need all this for each answer? Three cases help you.
2. The assistant writes a text for you, or a small script that changes nothing outside your laptop.
3. Then read it and run it. This is enough.
4. The answer changes a server, a network or data of other people.
5. Then use the checks, and let a person review it.
6. Or you cannot read the language of the file.
7. Then ask a person who can, before you use it. A green check does not replace this person.

### 21. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. The last sentence gets a line of its own below.

1. Some rules help you with each assistant.
2. Give it the address, the versions and the exact error, because it fills each gap with a guess.
3. Ask for one small change at a time, because a person can read ten lines better than five hundred.
4. Write a rule of your own after a fault, because the assistant does not remember it.
5. Do not put a password or data of a customer into the question. The text can leave your computer.
6. Do not merge a file that nobody can review, because then nobody knows what it opens.
7. Do not take the words “this is safe” as a proof. The model writes them as easily as the rule.
8. And test each check with a bad file, not only with a good one.

### 22. The firewall again, and your turn

**Picture:** The garden fence of the opening, now with the cure: the bush is small, the second gate is closed, the first gate has one address and a green tick. Before it, for a moment, the pull request with draft 1: “Our own rule” red, the merge is closed. Then Zoe, calm, with the full sales report. Below, for the viewer: “1. Take one change that an assistant wrote for you” and “2. Ask: who else can use this now?”

1. Look at the firewall of Bookshop one more time, now with the checks.
2. The assistant writes the open rule again, and the team rule is red before the merge.
3. The next draft has one address, so the report tool gets in, and strangers find a closed door.
4. The report is as full as before.
5. A check proves only the question that it asks. A result that works does not prove that it is safe.
6. Now take one change that an assistant wrote for you.
7. Ask one question: who else can use this now?
