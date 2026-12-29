# DQL: ask the right question: storyboard

**Claim:** A query answers only for its own time range and its own field names. A small number is no proof that all is well.

**The idea:** Paula reads a weekly report with three failed payments and says yes to a big sale. The query had no time range, so it looked at two hours; in the full week, four hundred and twelve payments failed. A shop assistant who tells only the sales of his own shift shows the idea one time, in steps 3 and 4. After that, the story is the work of Nina: she repeats the fault with a small script, looks at the way of the data, builds the query line by line, and uses it to stop a bad release.

| Real thing | In the story |
|---|---|
| The query | The question of the owner |
| The time range | The days in the question |
| The default of two hours | The shift of the assistant |
| Grail, the store | The book of the shop |

## Where the comparison stops

1. You can ask the assistant again. A number in a report stands there alone. Step 4 says this.
2. The assistant shows only the time range. The wrong field name (step 13) has no partner in the shop, so the film shows it with the script only.
3. Ticketline, its log lines, the 412 failed payments, the umbrellas and the two tests of the release are examples. The files are in labs/ticketline-report.
4. All answers in the terminal are real runs of a small script on these files (redo/brief/runs/d62). The script knows a small part of DQL and is not Dynatrace. Five examples and four rules of the official reference give the same result in it.
5. No query ran in Dynatrace, because this needs a sign-up. The default of two hours, the picker, the null rule, the limit of 500 GB and the parts in the cluster come from its documentation, opened on 27 December 2026.
6. The commands of steps 7 to 9 did not run against a cluster. We read the chart of the operator and checked dynakube.yaml against its schema. The line with the status in step 8 is the example of the documentation.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Three errors, and the truth |  | 39 s |
| 2 | One query, two answers |  | 34 s |
| 3 | Three umbrellas | Shop assistant | 30 s |
| 4 | Ask for the days | Shop assistant | 28 s |
| 5 | What is a time range? |  | 37 s |
| 6 | The picker hides the fault |  | 34 s |
| 7 | What is an operator? |  | 34 s |
| 8 | What is a DynaKube? |  | 29 s |
| 9 | Two ways out of the cluster |  | 32 s |
| 10 | What is DQL? |  | 33 s |
| 11 | Look at ten lines first |  | 34 s |
| 12 | What is a filter? |  | 35 s |
| 13 | A wrong name gives a zero |  | 35 s |
| 14 | What does summarize do? |  | 29 s |
| 15 | Now with the full week |  | 33 s |
| 16 | A number that shows its range |  | 35 s |
| 17 | A wide range has a price |  | 33 s |
| 18 | All parts in one picture |  | 28 s |
| 19 | What is a release check? |  | 37 s |
| 20 | The pipeline stops |  | 35 s |
| 21 | When do you need this? |  | 29 s |
| 22 | Dos and don’ts |  | 38 s |
| 23 | Thursday again, and your turn |  | 35 s |

Total: about 12:44.

### 1. Three errors, and the truth

**Picture:** Paula in the canteen (cu9-break), a cup on the table, the phone in her hand. Her screen is an email of the shop: from “Ticketline reports”, subject “Failed payments of the week”, and large “3 errors”. At “very good” she writes one line back: “Yes to the sale on Friday”. Signs: Expected “412 errors” (green) at “four hundred”; Wrong “3 errors” (red) at “three failed”. Behind the scene, at “four hundred”: a keyhole, large and straight, from the front. Through it you see a small part of a room with three red marks. At “no time range” a thin line shows the full room around the keyhole, with the label “seven days”, and it is full of small marks, 412 in all; the marks that the keyhole hides are red. At “two hours” the keyhole gets the label “last 2 hours”. At the title the cure: the door is open, the full room is visible with the label “seven days”, and a green tick stands beside “412”.

1. On Thursday at noon, Paula reads the weekly report of your ticket shop: three failed payments.
2. This looks very good, so she says yes to the big sale on Friday.
3. But in these seven days, four hundred and twelve payments failed.
4. On Friday the same fault comes back, with ten times more customers.
5. The query behind the report had no time range, so it looked only at the last two hours.
6. DQL is the language for such queries. It answers what you ask, and nothing more.
7. In this video, you see how data come in, how a query grows, and how it stops a release.

### 2. One query, two answers

**Picture:** Nina (cast) at her desk at the left, a window beside her. In the window, a neutral page with the word “Notebook” and the note “Example”. The file report.dql comes line by line: fetch logs / | filter k8s.workload.name == "payments" / | filter loglevel == "ERROR" / | summarize errors = count(). At “log lines” three lines of a log come beside it (order 42958: bank: no answer in 10 s). At “keeps the payments” the second line gets the blue mark, at “keeps the errors” the third, at “counts” the fourth. At “four hundred” the notebook shows 412. At “three” the email of step 1 comes at the right with 3. At the last sentence a question mark stands between the two numbers.

1. Nina writes the reports of Ticketline. After the bad Friday, she opens the query of that report.
2. It has four short lines, and it runs with no fault.
3. It takes the log lines: the lines that each program writes about its work.
4. It keeps the payments, it keeps the errors, and then it counts them.
5. In her notebook, the answer for these seven days is four hundred and twelve.
6. In the report, the answer was three.
7. The words are the same in the two places. So what is different?

### 3. Three umbrellas

**Picture:** Soft 3D: a small shop for umbrellas on a Saturday evening. The owner stands in front of the counter, the assistant behind it, with a short paper list. At “own list” he lifts the list: three lines. At “three” three umbrellas stand on the counter. At “hats” a hat stands in the place of the umbrellas, as a thought. At “two o’clock” a clock on the wall shows 14:00, and the top of the list gets the same time. At the last sentence the space above the list is dashed and empty.

1. On Saturday evening, the owner of a small shop comes in and asks: what did we sell this week?
2. The assistant looks at his own list and says: three umbrellas.
3. For a full week, this is very little. So the owner thinks: nobody buys umbrellas here.
4. Next week, hats can stand in their place.
5. But his shift started today at two o’clock, and his list begins there.
6. The number is correct. But he does not say which hours it covers.

### 4. Ask for the days

**Picture:** The same shop. At “from Monday” the owner points at a calendar with six marked days. At “book” the assistant opens the thick book of the shop, and at “sixty-four” umbrellas fill the counter and the shelf behind it. At “query” four small labels come: “the query” at the question, “the time range” at the calendar, “the last two hours” at the short list. At “report” a paper with the number 3 lies alone on the counter, with no person beside it.

1. So the owner asks again, with the days: from Monday to Saturday.
2. Now the assistant opens the book of the shop, and the answer is sixty-four.
3. A query is this question, and the time range is the days in it.
4. With no days in the question, you get only the last shift. In Dynatrace, this is two hours.
5. One thing is different. You can ask the assistant again. A number in a report stands there alone.

### 5. What is a time range?

**Picture:** Left: two files, logs.csv (four lines of it) and report.dql. Right: the terminal, folder ticketline-report. At “model” a small note stays below the terminal: “a model of DQL, not Dynatrace”. At “Thursday” a clock with Thu 19 Nov 12:00. typed: uv run ask.py logs.csv report.dql. The answer “errors” and “3”. At “when” a line of seven days grows below, Thursday to Thursday, with small red marks for the errors, most of them on Saturday. At “last two hours” a narrow blue window closes at its right end, over three marks. At “time range” the window gets this name.

1. Nina wants to see this fault again, in a small test.
2. She copies the log lines of this week into a file, and she writes a Python script.
3. The script knows a small part of DQL. It is a model, and not Dynatrace.
4. Its clock stands at Thursday noon. She gives it the log lines and the query of the report.
5. The answer is three.
6. The query says what to count, but not when. So the last two hours count, as in Dynatrace.
7. This piece of time, from a start to an end, is the time range of a query.

### 6. The picker hides the fault

**Picture:** Left: the notebook of step 2, large, and above the query a drop-down field “Last 7 days”. At “went into” a blue line goes from the field into the query. The terminal, typed: uv run ask.py logs.csv report.dql --picker 7d, with the answer “errors” and “412”. At “workflow” a chain of two boxes comes at the right: “Thursday 12:00”, “run query”, and an arrow to the email. At “no picker” the place of the field above the box is dashed and empty. The blue window of step 5 becomes narrow again: 2 hours.

1. And why did her notebook give the correct number?
2. A notebook is a page for queries. Above each query, it has a time picker.
3. Before, Nina set the picker to seven days, and this range went into the query.
4. Her script can do the same. With the picker at seven days, it says four hundred and twelve.
5. But the report runs alone, in a workflow: a list of steps that Dynatrace starts by itself.
6. A workflow has no picker. So the rule of two hours is back, and nobody sees it.

### 7. What is an operator?

**Picture:** The big picture of the cluster for the steps 7 to 9 and 18: a light frame “Kubernetes” with two servers, and Pods on them: web, checkout, payments, mail. At “new Pods” one payments Pod goes and another one comes. At “go too” the log lines of the old Pod fall into a dashed empty box. At “Operator” a new Pod “Dynatrace Operator” comes at the side. The terminal: helm install dynatrace-operator \ oci://public.ecr.aws/dynatrace/dynatrace-operator \ --namespace dynatrace --create-namespace (three lines, not typed, no output). At “nothing” the four Pods of the shop stay grey.

1. Nina wants a better report. First she asks: do all log lines come in?
2. The shop now runs in Kubernetes. Each program runs in a Pod, and a new version gets new Pods.
3. When an old Pod goes, its log lines go too. So something must send them out before.
4. For this job, Nina installs the Dynatrace Operator.
5. An operator is a program in the cluster. It installs a different tool and looks after it.
6. One command of Helm brings it into the cluster. But it does not watch the shop yet.

### 8. What is a DynaKube?

**Picture:** Left: the editor with dynakube.yaml, only these lines: kind: DynaKube / apiUrl: https://ENVIRONMENTID.live.dynatrace.com/api / tokens: dynakube / oneAgent: / applicationMonitoring: / logMonitoring: {}. Each line gets the blue mark at its word: “address”, “key”, “log lines”, “requests”. Right: the operator Pod with an empty hand, then with the file. At “applies” the command kubectl apply -f dynakube.yaml. At “state” the command kubectl -n dynatrace get dynakube with one line below, NAME dynakube, STATUS Running, and the note “output from the documentation”. At “starts” new small Pods come in the cluster: ActiveGate, one log program on each server.

1. The operator now waits for an order: what do you want to see?
2. This order is a file with the name DynaKube.
3. It has the address of your Dynatrace, and the name of the secret with the key.
4. Below that stands one entry for each thing to collect: the requests, and the log lines.
5. Nina applies the file, and the operator starts the programs that are missing.
6. Then she asks for the state. It must say: running.

### 9. Two ways out of the cluster

**Picture:** The cluster, nearer: one server with the Pod payments (version runs since Monday), and the log program at the foot of the server. At “reads” a line “ERROR order 42958” goes from payments to a file on the server, then to the log program and out to Grail. At “labels” three small labels come onto the line: cluster, Pod, workload payments. At “inside” an empty dashed place for OneAgent in the Pod. The two commands come one after the other: kubectl label namespace shop monitoring=dynatrace, then kubectl -n shop rollout restart deployment payments. At “new Pods” the old Pod goes, a new one comes with a small blue part OneAgent, and a chain of bars (a request) goes out too.

1. For the log lines, one small program on each server is enough.
2. It reads what all containers there write, and it sends each line to Dynatrace.
3. On the way, each line gets labels: the cluster, the Pod, and the part of the shop.
4. The requests need more. For them, OneAgent must sit inside the program.
5. The operator can put it in only when a new Pod starts.
6. So Nina gives the shop a label, and she starts the payments again. The new Pods have the agent.

### 10. What is DQL?

**Picture:** The store Grail, large, open at the front, with rows in it. At “record” one row comes out and gets its four field names above it: timestamp, loglevel, k8s.workload.name, content. At “reads” a small lock on the store. At “chain” three empty command boxes come in a row, with an upright line between them. At “goes into” a table of eight rows goes into the first box, a table of three rows comes out, and goes into the next; at the end one number.

1. All these lines come into Grail, the store of Dynatrace.
2. There, each line is a record: one row with named fields, such as the time and the text.
3. DQL is the language to ask this store. A query only reads, and it never changes a record.
4. It is a chain of commands. Between two commands stands a pipe: an upright line.
5. A table goes into a command, and a new table comes out.
6. So you can build a query line by line, and look at the result each time.

### 11. Look at ten lines first

**Picture:** Left: the editor, empty. At “fetch” the line fetch logs, at “limit” the line | limit 10 (file 1-look.dql). Right: the terminal, uv run ask.py logs.csv 1-look.dql, with the line of names and the first five records of the real output. At “at the top” the line of names gets the blue mark; at “level” the name loglevel, at “workload” the name k8s.workload.name. At “guess” three wrong names stand beside it in grey with a question mark: level, severity, service.

1. Nina starts from zero. The first command is fetch: take the log lines from the store.
2. The second command is limit, with the number ten. For a first look, ten lines are enough.
3. She does not read the text of the lines now. She reads the names at the top.
4. The level has the name loglevel, in one word.
5. The part of the shop is the workload name, with a short form of Kubernetes in front.
6. These names are fixed in the store, so she copies them. She does not guess.

### 12. What is a filter?

**Picture:** The editor: | limit 10 goes away, and at “filter” the line | filter loglevel == "ERROR" comes. Beside it a sieve: 91 small rows go in from above, 4 come out below. At “fields” the line | fields timestamp, k8s.workload.name, content comes. Terminal: uv run ask.py logs.csv 2-errors.dql, the real output with four records. At “the same” the text “bank: no answer in 10 s” gets a red mark in three records.

1. Now comes filter, in the place of the limit. It keeps only the records that fit.
2. She writes loglevel, two equals signs, and the word ERROR in quotes.
3. Ninety-one lines go in, and four come out.
4. With the command fields, she picks three columns: the time, the part and the text.
5. One line comes from the mail program, and three come from the payments.
6. All three say the same: the bank gave no answer in ten seconds.
7. This is the fault of the bad Friday, and it was there on Thursday already.

### 13. A wrong name gives a zero

**Picture:** The editor with 3-wrong-name.dql: | filter level == "ERROR" and | summarize errors = count(). The word level has the blue mark. Terminal: uv run ask.py logs.csv 3-wrong-name.dql, answer “errors” and “0”. At “perfect” a green tick wants to come beside the zero and stops in grey. At “no record” the row of field names of step 10 comes, with no field “level”; an empty dashed cell stands there with the word null. At “keeps no line” the sieve is empty. At “two meanings” two cards: “no errors” (green tick) and “wrong question” (red cross).

1. In the code of the shop, this field has the name level. So one time, Nina writes level.
2. She lets the query count the lines. It runs, and the answer is zero.
3. A zero looks like perfect work.
4. But no record in the store has a field with this name. The value is null: it is not there.
5. A comparison with null is never true, so the filter keeps no line.
6. And the count of no lines is zero.
7. So a zero can mean two things: no errors, or a wrong question.

### 14. What does summarize do?

**Picture:** The editor, 4-count.dql, line by line: fetch logs / | filter loglevel == "ERROR" / | summarize errors = count(), by: {k8s.workload.name} / | sort errors desc. At “one number” the four records of step 12 slide into one box with the number 4. At “by” the box splits into two: payments 3, mail 1. At “sort” the larger one goes to the top. Terminal: uv run ask.py logs.csv 4-count.dql with the real output. At the last sentence the narrow blue window “2 hours” of step 5 comes back.

1. You can read four lines. You cannot read four hundred, so you must count them.
2. The command for this is summarize. It makes one number from many records.
3. With the word by, it makes one row for each part of the shop.
4. The last command is sort, with the largest number at the top.
5. The payments have three errors, and the mail program has one.
6. The query looks complete. But it still shows only two hours.

### 15. Now with the full week

**Picture:** The editor with 5-week.dql. At “from” the words , from: now() - 7d are written behind fetch logs and get the blue mark. typed: uv run ask.py logs.csv 5-week.dql. The real output, three rows. At “three becomes” the number 3 of step 14 grows to 412. At “Saturday” the line of seven days comes with a bar for each day: Thu 4, Fri 6, Sat 371, Sun 12, Mon 5, Tue 6, Wed 4, Thu 4; Saturday is red. The blue window becomes wide and covers all days. At “wins” the picker of step 6 stands there in grey, and the range in the query gets a green tick.

1. Now she adds the words that the report did not have, in the first line.
2. From: now, minus seven days.
3. Nothing else changes. She runs it again, and three becomes four hundred and twelve.
4. The web page has twenty-one errors. Before, it was not in the list at all.
5. On one day, Saturday, a sale started at ten, and most of the payments failed there.
6. And the range in the query wins over the picker.
7. So the notebook and the report give the same answer, each time.

### 16. A number that shows its range

**Picture:** Left: the old report of Paula, “3 errors”. Right: the new one. The editor with new-report.dql: fetch logs, from: now() - 7d / | filter k8s.workload.name == "payments" / | summarize payments = count(), / errors = countIf(loglevel == "ERROR"), / oldest = min(timestamp). Terminal: uv run ask.py logs.csv new-report.dql, real output: payments 2000, errors 412, oldest 2026-11-12 12:26:27. Each value goes into the new report at its word. At “all payments” a small second report with “0 payments, 0 errors” and a red cross. At “title” the title is written: “Failed payments, last 7 days”.

1. One thing is still missing. Paula sees a number, but she does not see its range.
2. So the new report has three values, and not one.
3. It counts all payments: two thousand. It counts the errors: four hundred and twelve.
4. And it shows the time of the oldest line: Thursday of last week.
5. So Paula can see that the full week is in there.
6. And if the number of payments is zero, the question is wrong, or the data did not come in.
7. The title now says: failed payments, last seven days.

### 17. A wide range has a price

**Picture:** A large meter “data that the query reads”. At “two hours” the pointer moves a little: 91 lines. At “seven days” it moves far: 2,589 lines. At “contract” a small bill with no number. At “each minute” a dashboard tile with a round arrow, and the meter goes up again and again. At “stop” a barrier with “500 GB” stands on the line of seven days, and the days behind it are grey. At “one hour” the pointer is small again, green tick.

1. Is a wide range always better? No. Dynatrace counts the data that a query reads.
2. In this file, two hours are ninety-one lines. Seven days are about two thousand six hundred.
3. In some contracts, you pay for each gigabyte that a query reads.
4. A dashboard that asks each minute reads the same week again and again.
5. The command fetch also has a stop: five hundred gigabytes, if you do not set another limit.
6. So Nina tests a new query with one hour. Only the report takes the full week.

### 18. All parts in one picture

**Picture:** One map in three fields. Left, bring in: the cluster with the operator, the file DynaKube, the log program and OneAgent. Middle, ask: Grail, and a DQL query with its four commands. Right, act: the report of Paula, and a gate with the words “release check”. Each part lights up at its name. At “range” and “names” two green ticks stand at the query. At the last sentence the gate gets the blue mark.

1. This is the full path in one picture. It has three fields: bring in, ask, act.
2. The operator reads the DynaKube, and it starts the programs that bring in the data.
3. Grail keeps the records. A DQL query asks for them, with a range and with the true names.
4. Two things use the answer: a report tells it to a person, and a release check can say no.
5. The report is ready. Now comes the check.

### 19. What is a release check?

**Picture:** A pipeline from left to right: build, test, check, release. At “before” the check stands between test and release as a gate. The editor with failed-share.dql: fetch logs / | filter k8s.workload.name == "payments" / | summarize failed_percent = / 100.0 * countIf(loglevel == "ERROR") / count(). At “limit” a scale from 0 to 3 percent with a line at 1. At “Guardian” a card with this name and three rows: question, limit, result; note “Example”. At “no range” an empty dashed place behind fetch logs; at “time of the test” two clocks, 14:00 and 14:15, go from the gate into this place.

1. A report comes after the damage. A release check asks before, while only a test runs.
2. The question is almost the same: what part of the payments failed, in percent?
3. Only the limit is new. More than one percent stops the release.
4. In Dynatrace, the name of this tool is Site Reliability Guardian.
5. Look at the line with fetch: this query has no range, and here this is correct.
6. The check itself gives the range: the time of the test, from the start to the end.
7. So somebody must give the range, and you must know who it is.

### 20. The pipeline stops

**Picture:** The same pipeline above, small. Below it the terminal. typed: uv run check.py test-runs.csv failed-share.dql \ 2026-11-25T14:00 2026-11-25T14:15. Real output: “failed payments: 2.25 percent, limit: 1.0” and “result: fail”. At “exit code” the number 1 beside it, red. The gate closes with a red cross, and the box release stays grey. At “again” the terminal is empty, then the second command with 15:30 and 15:45: “failed payments: 0.25 percent, limit: 1.0” and “result: pass”, exit code 0. The gate opens, green tick, and release gets its light.

1. Nina tries the idea with a second script. A test of the new version ran at two o’clock.
2. She gives it the question, and the start and the end of the test: fifteen minutes.
3. In this test, nine of four hundred payments failed. This is more than two percent.
4. The result is: fail. The script ends with exit code one, so the pipeline stops.
5. The developers repair the wait for the bank. At half past three, they test again.
6. Now one payment of four hundred fails. The result is: pass, and the release can go out.

### 21. When do you need this?

**Picture:** Three questions from top to bottom, and the answer at the right of each. 1 “One app, one server?” a saved log search with a fixed range, and one alarm. 2 “A different log store?” keep it: a range and field names are there too. 3 “Many teams, the same data?” one store and one language. At “ten payments” a small box with ten dots, one of them red, and the words “10 percent”.

1. Do you need all this? Ask three questions.
2. Do you have one app? Then a saved log search with a fixed range and one alarm are enough.
3. Do you have a different log store? Keep it. Its queries also need a range and true names.
4. Do many teams ask about the same data? Then one store with one language helps.
5. And a release check needs a test with many requests. With ten payments, one fault is ten percent.

### 22. Dos and don’ts

**Picture:** Two columns: three things to do, three things not to do, each with its reason.

1. Some rules help with each query, in each tool.
2. Write the range into the query and into the title, because a report has no picker.
3. Read ten records first, because the names in the store are not the names in your code.
4. Show how many records you counted, because zero errors of zero payments is not good news.
5. Do not put a limit before a count, because then you count only these few lines.
6. Do not trust a small number before you know its hours.
7. And do not run a wide query each minute, because each run reads all the data again.

### 23. Thursday again, and your turn

**Picture:** Paula in the canteen again, small, and the open door of the opening with the full room. Her phone shows the new report with the note “Example”: “Failed payments, last 7 days: 412 of 2,000”. At “calls” her phone shows a call with Nina. At “your turn” a sheet of paper with three empty lines: report, range, who gives it?

1. Look at the Thursday of Paula one more time, now with the new report.
2. It says: four hundred and twelve of two thousand payments failed in the last seven days.
3. So she does not say yes. She calls Nina, and the sale waits until the fault is gone.
4. The three errors were true. They were only the answer to a much smaller question.
5. Now it is your turn. Open one report or one graph that you trust, and find its time range.
6. Then find out who gives this range: the query, the picker, or nobody.
