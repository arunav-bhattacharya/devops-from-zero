# Pipes and small tools: storyboard

**Claim:** Each tool does one small job, and a pipe joins them to an answer that you can repeat.

**The idea:** Alice works on Bookshop, an online shop for books. She counts nineteen hundred errors by hand. The attacker stands in two places of her list, so she blocks a school. A juice factory shows the cure one time, in steps 3 and 4: machines with one job and a belt between them. After that, the story is only the work of Alice: she builds the same count with awk, uniq and sort, makes the same mistake with uniq one time, repairs it, and asks with jq who is behind the two addresses.

| Real thing | In the story |
|---|---|
| The log | The box of fruit |
| One tool | One machine |
| The pipe | The belt between two machines |
| The error output | The second belt for bad fruit |
| The list of ten addresses | The full bottle |

## Where the comparison stops

1. A machine can take one apple after the other. The tool sort must wait for the last line, because it can be the first one in the order. Step 4 says this.
2. Bookshop, the attacker, the teacher and the school are examples. The script labs/error-count/make_logs.py makes the log and the events, so all numbers are numbers of an example. The tools really counted them.
3. Each terminal line comes from a real run (redo/brief/runs/d05), on a Mac and in a Linux container. jq ran only on the Mac. The rule deny and the reload ran in a container with nginx 1.28.
4. An error here is each status of 400 or more. An attacker can come back with another address, so a block of one address is only a first help. The page says this.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The wrong address |  | 55 s |
| 2 | The question again |  | 45 s |
| 3 | Three machines, one line |  | 28 s |
| 4 | The second belt |  | 27 s |
| 5 | What is output? |  | 28 s |
| 6 | What is a pipe? |  | 33 s |
| 7 | What is a filter? |  | 29 s |
| 8 | What is awk? |  | 28 s |
| 9 | Only the rows with an error |  | 27 s |
| 10 | What is uniq? |  | 29 s |
| 11 | One address in two places |  | 33 s |
| 12 | What is sort? |  | 34 s |
| 13 | The largest number first |  | 30 s |
| 14 | The full line, from left to right |  | 32 s |
| 15 | What is redirection? |  | 29 s |
| 16 | What is the error output? |  | 33 s |
| 17 | Keep the message in a file |  | 33 s |
| 18 | What is JSON? |  | 32 s |
| 19 | What is jq? |  | 27 s |
| 20 | Who is behind the address? |  | 37 s |
| 21 | The correct address, and a small script |  | 33 s |
| 22 | When is a table enough? |  | 23 s |
| 23 | Dos and don’ts |  | 40 s |
| 24 | The same morning, and your turn |  | 34 s |

Total: about 12:58.

### 1. The wrong address

**Picture:** Full screen of Alice (alice-office) at her desk, with the calculator and the pile of paper. The wide place beside her is one table: two columns, address and status, with small rows that run on to “1,900 rows”. At “number” one row of the table is large: 192.0.2.22, “the number of one computer”. At “counts” a second, narrow table comes at the right: her hand count, address and number, in no order of size: “203.0.113.66  206”, some small ones, “198.51.100.20  238”, some small ones, “203.0.113.66  206”. At “top” the largest number, 238 with 198.51.100.20, goes to the top and gets the word “blocked”. At “school” it is red, with the text “a school, 200 readers”. At “attacker” a red card on the table: 203.0.113.66, password one, two, three, each wrong, each one an error. At “two places” the two rows with 203.0.113.66 light up, 206 and 206, far from each other. Signs: Expected “Block the attacker” (green), Wrong “A school is blocked” (red). At the title the tables are gone: one command line stands there with ten sorted rows, and 203.0.113.66 with 412 is at the top, in green with a tick.

1. Which address sends the most errors to your shop? The address is the number of a computer.
2. Alice copies nineteen hundred rows from the log into a table, and she counts them by hand.
3. It takes the full morning, and then she blocks the address at the top of her list.
4. But it is the address of a school, and two hundred readers cannot order their books.
5. The real sender is an attacker. This program tries many passwords, and each wrong one is an error.
6. It came two times in the night, so her list has it in two places.
7. Each place has only half of its errors, and a wrong total looks like a right total.
8. A pipe joins small tools: each one does one job, and gives its lines to the next one.
9. In this video, you join small tools with a pipe, keep errors in a file, and read JSON.

### 2. The question again

**Picture:** Alice at the left, a small mail “From: a teacher. Nobody in our school can order.” At “off the list” the list of blocked addresses: 198.51.100.20 goes out, and the list is empty. Then the terminal: wc -l access.log, output “12400 access.log”. Then head -n 1 access.log with its real line, large and shortened after the status: “192.0.2.214 - - [30/Oct/2026:00:00:50 +0000] "GET /cart HTTP/1.1" 200 2026”. At “address” the first part gets a mark, at “status” the 200. At “error” three small cards: 200 without colour, 401 and 404 red. At the end the question stands as one line, with ten empty rows below it. At “A request is” a browser asks the shop “Show me my cart”, and one line comes into the log.

1. This was the morning of Alice, a developer at Bookshop, an online shop for books.
2. Now a teacher writes: nobody in our school can order.
3. So Alice takes the school off the list of blocked addresses, and starts again.
4. She has the log of one day on her laptop: a file with one line for each request.
5. A request is one question to the shop, for example: show me my cart.
6. The command wc counts the lines: twelve thousand four hundred.
7. With head, she looks at the first line. It begins with the address of the sender.
8. Later comes the status, a number. Four hundred or more means an error.
9. Her question is the same: which ten addresses send the most errors?

### 3. Three machines, one line

**Picture:** Soft 3D: a small juice factory. Three machines in a row, each with one job: wash, press, fill. A belt runs between them. At “washes” apples go through the first machine, at “presses” juice comes, at “fills” bottles. At “belt” the belt gets a mark. At the end a box of fruit at the left and one full bottle at the right.

1. Think of a small juice factory with three machines in a line.
2. The first one washes the apples, the second one presses them, and the third one fills the bottles.
3. Each machine does one job, and it knows nothing about the others.
4. A belt carries the work from one machine to the next one.
5. So a box of fruit goes in at one end, and a full bottle comes out at the other end.

### 4. The second belt

**Picture:** The same factory. At “bad fruit” one brown apple leaves the first machine on a second belt, to the side, where a worker looks at it. The bottles stay clean. Then, at “one after the other”, apples go through the machine one by one. At “sorts” a fourth machine comes for a moment: it holds all apples in its tray, and lets nothing out until the last one is there.

1. Bad fruit must not come into the juice. It goes out on a second belt, to the side.
2. A worker looks at this belt, and the juice stays clean.
3. But a line of tools is different from this factory in one way.
4. A machine can take one apple after the other.
5. A tool that sorts must wait for the last line, because it can be the first one in the order.

### 5. What is output?

**Picture:** Flat again. The tool wc as a small card in the middle, the file access.log at its left. At “reads” lines go in, at “result” one number comes out: 12400, with the word “output”. At “screen” it lands in a black terminal with wc -l access.log. At “file” and “second tool” two more places come beside the screen: a file, and a second tool card, both with an empty place for the number.

1. Back to the laptop. A tool in the terminal is like one of these machines.
2. It reads something, does its job, and writes a result. This result is its output.
3. When wc counts the lines of the log, its output is one number.
4. The number comes on the screen, because Alice gave it no other place.
5. But the screen is only one of the places. A file can take the output, or a second tool.

### 6. What is a pipe?

**Picture:** Two tool cards, head and wc, with a gap between them. At “upright line” the sign | comes into the gap, large, and becomes a pipe between the two cards. The terminal: typed: head -n 3 access.log | wc -l. Three lines leave head and go through the pipe into wc. Output in the terminal: 3. The three lines never touch the terminal. At “person” the pipe is away for a moment, and a hand carries a paper from head to wc: a red cross.

1. Alice wants to give the output of one tool to the next one.
2. The sign for this is one upright line between two commands. This is a pipe.
3. She tries it with a small example: head takes the first three lines of the log.
4. The pipe carries them to wc, and wc counts them.
5. The three lines do not come on the screen. Only the last output does: the number three.
6. Without a pipe, a person carries the lines from tool to tool, and a person makes mistakes.

### 7. What is a filter?

**Picture:** One tool card with a pipe at each side. At “reads lines” six lines go in from the left, at “writes lines” lines come out at the right. Then three small filters one under the other, each with the same six lines at its left: at “first ones” head lets the first ones out, at “change” one makes each line shorter, at “order” one puts the lines in a new order. At “join” the three stand in one row with pipes between them. At the end three name cards: awk, uniq, sort.

1. A tool that reads lines and writes lines is a filter.
2. The tool head is a filter: all lines go in, and only the first ones come out.
3. Other filters change the lines, count them, or put them in order.
4. The output is lines again, so the next filter can read it.
5. This is why you can join filters that know nothing about each other.
6. Alice needs three more of them: awk, uniq and sort.

### 8. What is awk?

**Picture:** The log line of step 2, large, in one row. At “spaces” it breaks into parts, and small numbers 1 to 9 come below them. At “dollar one” part 1 gets a mark and the name $1, at “dollar nine” part 9 with the name $9. Then the terminal: awk '{print $1, $9}' access.log \ | head -n 3, output three lines: “192.0.2.214 200”, “192.0.2.39 200”, “198.51.100.234 200”. At “braces” the program for awk is large: { } = the job for each line, ' ' = one argument for awk.

1. The first one is awk. It cuts each line at its spaces, and each part is a field.
2. Dollar one is the first field: the address.
3. Dollar nine is the ninth field: the status.
4. Alice tells awk to print only these two, and head shows three lines.
5. In braces stands the job for each line. The quotes keep it together as one argument.
6. From each long line, an address and a number stay.

### 9. Only the rows with an error

**Picture:** The command large as an anatomy: '$9 >= 400 {print $1}'. At “condition” the part in front of the braces gets a mark, at “prints its address” the part in the braces. Below it a gate: rows with 200 stop, rows with 401 and 404 go through, and only their address comes out. Then the terminal: awk '$9 >= 400 {print $1}' access.log \ | wc -l, output 1900. Beside it, small, the table of the opening with its 1,900 rows, and an equal sign.

1. Now awk must keep only the rows with an error.
2. In front of the braces stands a condition: the status is four hundred or more.
3. If a line fits, awk prints its address. If not, it prints nothing.
4. Alice counts the addresses with wc: nineteen hundred.
5. These are the same rows that she copied into her table by hand.
6. The tool awk needs less than one second for them.

### 10. What is uniq?

**Picture:** The tool card uniq: three equal lines go in, and one line with a 3 in front of it comes out. Then the terminal, typed: awk '$9 >= 400 {print $1}' access.log \ | uniq -c | head -n 5. Five output rows, real: “1 192.0.2.22”, “206 203.0.113.66”, “1 198.51.100.106”, “1 192.0.2.176”, “206 203.0.113.66”. At “sixty-six” row 2 gets a mark. At “the same address again” row 5 gets a red mark. At the end a question mark beside the two rows.

1. The next tool is uniq. It makes one line from equal lines.
2. With the option c, it also writes how many they were.
3. Alice joins it to awk, and head shows the first five lines.
4. The address that ends with sixty-six has two hundred and six errors.
5. But look at the last line: the same address again, and again two hundred and six.
6. The tool gives no error message, so this looks like a correct result.

### 11. One address in two places

**Picture:** At the left, small, the hand count of the opening with its two rows for 203.0.113.66. At the right the real order of the addresses as a column of cards: a block of equal cards (blue, “206”), two other cards, a second block of blue cards (“206”). uniq is a small frame that sees two cards at one time and goes down the column. At “adds one” its counter grows on the blue cards, at “new count” it jumps back to 1 at the other card. At “four hundred and twelve” the two halves come together: 206 + 206 = 412.

1. This is the fault of her table one more time: one address in two places.
2. The tool uniq compares each line only with the line before it.
3. If the two are equal, it adds one. If not, it begins a new count.
4. Between the two visits of the attacker, two other readers had an error.
5. So the count began again, and each half has two hundred and six errors.
6. The correct total is four hundred and twelve.
7. uniq gives this total only when equal lines stand together.

### 12. What is sort?

**Picture:** Six address cards in a column in the order A, B, A, C, B, A, each letter with its own light colour. They go into the tool card sort. At “the last one” sort waits, with five cards in it, until the sixth comes. At “writes them” they come out as A, A, A, B, B, C. At “uniq” each block becomes one card: 3 A, 2 B, 1 C. Then the terminal: awk '$9 >= 400 {print $1}' access.log \ | sort | uniq -c | head -n 3, output: “3 192.0.2.102”, “3 192.0.2.107”, “6 192.0.2.112”. At “not at the top” a small arrow from the numbers 3, 3, 6: the smallest number is first.

1. The tool sort puts lines in order. Then equal lines stand together.
2. Look at six lines from the log. The tool sort waits until it has the last one.
3. Then it writes them again, and each address is one block.
4. Now uniq finds each address one time, with its full count.
5. So Alice puts sort in front of uniq, and she looks at three lines.
6. The counts are correct now, but the lines are in the order of the addresses.
7. The largest number is not at the top.

### 13. The largest number first

**Picture:** The terminal, typed: awk '$9 >= 400 {print $1}' access.log \ | sort | uniq -c | sort -rn | head. The ten real rows come as a large list beside the terminal, two or three at a time: 412 203.0.113.66, 238 198.51.100.20, 96 192.0.2.38, 83 192.0.2.113, 71 192.0.2.188, 64 198.51.100.8, 57 198.51.100.83, 55 192.0.2.7, 49 198.51.100.158, 42 198.51.100.233. At “attacker” row 1 is green with a tick, at “school” row 2 is blue. At “her table” three bars: 238 for the school, and 206 and 206 for the attacker; then the two short bars become one bar of 412.

1. So she uses sort a second time, after uniq.
2. The option n sorts by number. The option r turns the order around: the largest one is first.
3. At the end, head keeps the first ten lines. Ten is its normal number.
4. The attacker stands at the top, one time, with four hundred and twelve errors.
5. The school is second, with two hundred and thirty-eight.
6. In her table, the school was first, because each half of the attacker was smaller.

### 14. The full line, from left to right

**Picture:** One row from left to right with a pipe between each two parts: access.log, awk, sort, uniq -c, sort -rn, head. Below each pipe the number of lines that goes through it, at its word: 12,400, then 1,900, then 1,900, then 159, then 159, then 10. A small stack of lines goes from part to part and gets smaller. At the end the list of ten stands at the right, and the same row lights up a second time at “tomorrow”.

1. You read the full line from left to right.
2. The log goes in, with twelve thousand four hundred lines.
3. The tool awk lets nineteen hundred addresses out.
4. Then sort puts equal ones together, and uniq makes one line for each address.
5. Now it is one hundred and fifty-nine lines, each with its count.
6. The second sort puts the largest count at the top, and head keeps ten.
7. Each tool does one small job. Tomorrow, Alice can ask again with the same line.

### 15. What is redirection?

**Picture:** The full line of step 14, small, with its output at the screen. At “greater than” the sign > comes behind head, and the output turns from the screen to a file top10.txt. The terminal: the command with | sort | uniq -c | sort -rn | head \ > top10.txt: no output. Then cat top10.txt: the first rows, “412 203.0.113.66”, “238 198.51.100.20”, “96 192.0.2.38” (the rest of the ten in the file card). At “empties” an old file with the same name loses its lines first, and then the new ones come in.

1. Alice wants to send the ten lines to her team, but they are only on her screen.
2. The sign greater than sends the output into a file. This is redirection.
3. She writes the sign at the end of the line, and then a file name: top10.txt.
4. Now nothing comes on the screen. The lines are in the file, and cat shows them.
5. Be careful with a name that exists. The sign empties this file first, and it asks nothing.

### 16. What is the error output?

**Picture:** Two files: access.log and access.log.1 (the day before) with a small lock. The terminal: cat access.log access.log.1 | wc -l. The first file goes through cat and the pipe into wc. At “permission denied” the line “cat: access.log.1: Permission denied” comes on the screen, red, and then 12400. At “second output” the card cat shows two ways out: the upper one, blue, “output”, into the pipe; the lower one, orange, “error output”, past wc directly to the screen. A small second belt looks back at the factory, one time, flat.

1. Did the attacker also come on the day before? That day has its own log file.
2. Alice gives the two files to cat. It reads them one after the other.
3. But she has no right to read the old one, so a message comes: permission denied.
4. The message did not go through the pipe. It came directly to the screen.
5. Each tool has this second way out: the error output, like the belt for the bad fruit.
6. So a message never stands between the lines that the next tool counts.

### 17. Keep the message in a file

**Picture:** The card cat with its two ways out. The terminal: cat access.log access.log.1 \ 2> problems.txt | wc -l, output 12400 and no message. At “a two” the sign 2> gets a mark, and the orange way turns from the screen into a file problems.txt. Then cat problems.txt, output “cat: access.log.1: Permission denied”. At “one of the two days” a card with two days: 30 October with a tick, 29 October with a red cross. At the end two small states of the file: empty = all logs are there; a line in it = one is missing.

1. This message is important. The count has only one of the two days in it.
2. But between many lines on a screen, a message gets lost.
3. The error output has the number two. So Alice writes a two and the sign greater than.
4. Now the screen shows only the number, and the message is in the file problems.txt.
5. She reads this file after each run. If it is empty, all the logs were there.
6. Today it has one line, so she asks for the right to read the old log.

### 18. What is JSON?

**Picture:** At the left the two addresses, 66 and 20, each with a question mark. The file events.jsonl comes. The terminal: head -n 1 events.jsonl, output: {"time": "05:00:50", "event": "login", "address": "203.0.113.217", "customer": 4295}. Then this line stands large with one pair in each row. At “name” the four names get a mark, at “value” the four values. At “ninth field” awk stands beside it with the number 9 and finds nothing.

1. Who is behind these two addresses? The access log does not say it.
2. But the shop also writes a file with events: who signed in, and who ordered.
3. Alice looks at its first line. It is JSON, a form of text for data.
4. In JSON, each value has a name in front of it: the event, the address, the customer.
5. For awk, a value has a place, for example the ninth. In JSON, it has a name.
6. So Alice needs a tool that knows names.

### 19. What is jq?

**Picture:** The tool card jq. The JSON pairs go in at the left. At “dot” the filter .customer comes on the card, and the pair with this name lights up; only its value comes out at the right: 4295. The terminal: head -n 1 events.jsonl | jq .customer, output 4295. At “order” the four pairs change their places, and .customer still finds 4295, with a green tick.

1. This tool is jq. You write a dot and a name, and it gives you the value.
2. Alice sends the first event through a pipe to jq, and asks for the customer.
3. The answer is one number: four thousand two hundred and ninety-five.
4. The order of the names does not matter, because jq looks for the name.
5. And its output is lines again, so jq is one more filter for the pipe.

### 20. Who is behind the address?

**Picture:** The terminal: jq 'select(.address == "198.51.100.20") \ | .customer' events.jsonl \ | sort | uniq | wc -l, output 200. At “select” a gate: only events with this address go through. At “customer number” the numbers 3001, 3002, 3003 ... fall into sort and uniq, and a double one goes away. At “two hundred” 200 small readers stand behind the address of the school. Then the same command with 203.0.113.66, output 0: behind this address nobody stands, red, with “412 errors, 0 customers”. At “computers of a school” many laptops go into one small box, and only one address comes out.

1. Now the question about the school. With select, jq keeps only the events of one address.
2. From each of these events, it takes the customer number.
3. One customer can have many events, so sort and uniq come again. Then wc counts.
4. Behind the address of the school are two hundred customers.
5. The computers of a school go to the internet through one small box, so they share one address.
6. Then Alice asks the same about the address of the attacker. The answer is zero.
7. So it has four hundred and twelve errors, and not one customer signed in from there.

### 21. The correct address, and a small script

**Picture:** At “web server” a browser sends a request to the rack, and nginx takes it first and gives the page back. Then: An editor with the file blocked.conf, one line: “deny 203.0.113.66;”. At “refuses” a request from 203.0.113.66 comes to the web server (a rack) and gets 403, red; a request from the school goes through, green, and a book order comes. At “reload” the terminal: sudo nginx -s reload, no output. Then a second file, top-errors.sh, with its three real lines: “#!/bin/bash”, “awk '$9 >= 400 {print $1}' access.log |” and “  sort | uniq -c | sort -rn | head”. At “bash” the terminal: bash top-errors.sh, and the first three rows of the ten.

1. Now Alice is sure. The program that takes each request first is the web server, here nginx.
2. It has a list. She writes the address of the attacker into it.
3. The word deny in front of it means: the server refuses this address.
4. With reload, nginx reads its list again.
5. The school orders its books, and the attacker gets no page.
6. Then she saves her long line in a file, top-errors.sh, for the full team.
7. The program bash runs this file, and the same ten lines come.

### 22. When is a table enough?

**Picture:** Three questions from top to bottom, with the answer at the right. “20 rows, one time”: a small table and an eye, green. “Thousands of rows, or again tomorrow”: the line with its pipes, green. “Each hour, for the full team”: a dashboard with a graph, green.

1. Do you need a pipe for each question? Three cases help you.
2. You have twenty rows, and you ask one time. Then a table and your eyes are enough.
3. The file has thousands of rows, or you ask again tomorrow. Then join small tools with a pipe.
4. The team asks each hour. Then use a dashboard, which asks the question for you.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. Each one comes at its sentence.

1. Some rules help you with each pipe.
2. Add one tool at a time and look at its output, because then you see which one is wrong.
3. Put sort in front of uniq, because uniq sees only the line before.
4. Read the error output, because a file that is missing makes the count too small.
5. Do not write the result into the file that you read, because it is empty before the tool reads it.
6. Do not count a long file by hand, because a wrong total looks like a right one.
7. And do not block an address before you know who is behind it. Many people can share one.

### 24. The same morning, and your turn

**Picture:** The desk of the opening again. The table with 1,900 rows goes away, and the command line stands there with the ten rows; 203.0.113.66 with 412 at the top, green. The calculator is pushed aside. The school with an open book order, green. Below two steps for the viewer: “1. How many ...?” and “2. sort | uniq -c | sort -rn”.

1. Look at the morning of Alice one more time, now with the pipe.
2. The same nineteen hundred rows go in, and the answer comes in less than one second.
3. The attacker stands in one place, with all its errors, and Alice blocks the correct address.
4. Each tool does one small job, and a pipe joins them to an answer that you can repeat.
5. Now take one log of your own, and ask a question that begins with how many.
6. Use sort, then uniq with the option c, and then sort by number.
