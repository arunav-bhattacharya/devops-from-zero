# Search in log files: storyboard

**Claim:** Do not read a log from top to bottom. Ask it one question, then the next one.

**The idea:** Max is on call for Bookshop. Since ten in the evening nobody can pay, and the reason is one warning in a log of 48,000 lines. A search for the word error finds nothing, so Max scrolls for two hours. A metal detector on a beach shows the cure one time, in steps 3 and 4: a setting, a walk, a sound, and no sound when the setting is wrong. After that, the story is only the work of Max: which file, how large, the order of one customer, a pattern for three words, the line with the reason, its neighbours, a new key and the first good payment.

| Real thing | In the story |
|---|---|
| The log | The beach |
| A line of the log | A grain of sand |
| grep | The metal detector |
| The pattern | The setting: gold or silver |
| An empty answer | No sound: perhaps the setting is wrong |

## Where the comparison stops

1. The detector only says where to dig. grep shows the line itself, and with an option also the lines around it. Step 4 says the first half, step 18 shows the second one.
2. Bookshop, the night, the customer and the bank are examples. A script makes the log (labs/payment-log/make_log.py): 48,000 lines, always the same. The service itself does not exist. On a real server the log also grows while Max searches.
3. The two hours are a calculation: 960 screens of 50 lines, with 7.5 seconds for each one.
4. Each terminal line comes from a real run (redo/brief/runs/d04), on macOS and in a Debian container. In step 19, a script writes the five new lines, in place of a service that starts again.
5. The level names are a habit of programs, not a law. Some logs also have DEBUG and FATAL, and some have no level.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One grey line of 48,000 |  | 48 s |
| 2 | Two hours of grey lines |  | 40 s |
| 3 | A metal detector on the beach | Beach | 25 s |
| 4 | No sound, but a ring | Beach | 26 s |
| 5 | What is a log? |  | 45 s |
| 6 | What is a log level? |  | 29 s |
| 7 | Which file? Ask find |  | 36 s |
| 8 | How large is it? Ask wc |  | 26 s |
| 9 | What is less? |  | 30 s |
| 10 | What is grep? |  | 26 s |
| 11 | First question: any error? |  | 35 s |
| 12 | Second question: one order |  | 33 s |
| 13 | The answer is the next question |  | 31 s |
| 14 | What is a regular expression? |  | 35 s |
| 15 | One pattern for three words |  | 36 s |
| 16 | Three lines of 48,000 |  | 29 s |
| 17 | Why only a warning? |  | 38 s |
| 18 | The lines around the line |  | 31 s |
| 19 | The first good payment |  | 37 s |
| 20 | Each answer made the next question |  | 27 s |
| 21 | When is something else better? |  | 28 s |
| 22 | Dos and don’ts |  | 51 s |
| 23 | That night again, and your turn |  | 36 s |

Total: about 12:55.

### 1. One grey line of 48,000

**Picture:** Max at his desk at night (max-office). His screen is the terminal with the log: equal grey lines with INFO. At “bank” one line says what the payment service does: it asks the bank. At “error” a search field with the word error comes, and its result: no line. At “read” the lines go up, screen after screen, and a clock goes from ten past ten to ten past twelve. Signs: Expected “Reason in one minute” (green), Wrong “Two hours of scrolling” (red). Behind the scene, at “one line”: an endless paper roll that runs over the table and onto the floor, full of equal grey lines, straight and large. One single line in the middle is red: “WARN bank login refused: key expired”. At the title the roll is cut to one short strip. The line on it is green, with its line number 44612.

1. Since ten in the evening, no customer can pay in your online shop.
2. The payment service is one program of the shop. It asks the bank for the money.
3. You open its log: the file where it writes down what it does.
4. You search for the word error, and the log has none.
5. So you read line after line, and all of the forty-eight thousand lines look the same.
6. After two hours, the shop still takes no money.
7. One line has the reason. But it is only a warning, and after it come normal lines again.
8. The right search in this log file finds it in less than one second.
9. In this video, you look into a large log, search it with grep, and describe a text by its shape.

### 2. Two hours of grey lines

**Picture:** Max at the left with his laptop. A line goes from the laptop to a server (a rack) with the sign of Bookshop, and in it the file payments.log. At “call” his card says: on call tonight. At “rang” his phone with the clock 22:10 and the text “I cannot pay. My order: 5521”, under the name Bookshop. Then one screen with 50 grey lines. At “sixty” the screen becomes a long row of small screens, with the number 960. The clock goes from 22:10 to 00:10. At the last sentence the row fades, and one large question mark stands over the file.

1. This was the night of Max, an engineer who looks after the online shop Bookshop.
2. He was on call. This means: this night, his phone rings when the shop has a problem.
3. At ten past ten, it rang. A customer cannot pay the order fifty-five twenty-one.
4. Nobody knew when it began, so he opened the log at its first line, and read.
5. One screen shows fifty lines. This log has nine hundred and sixty screens.
6. With seven or eight seconds for each one, this takes two hours, and tired eyes miss a line.
7. More time does not help Max. He needs a question that the log can answer.

### 3. A metal detector on the beach

**Picture:** Soft 3D: a long beach, a person with a metal detector. First the sand from near, with a great number of grains. At “sets” the dial of the detector turns to “gold”. The person walks in straight lines, the detector is grey. At “sound” a blue wave comes out of the detector over one place, the person digs with a small shovel, and the ring lies there, with a green tick.

1. Think of a person who lost a gold ring on a beach.
2. The beach has millions of grains of sand, and nobody looks at each one.
3. So the person takes a metal detector, and sets it to gold.
4. Over the sand, the detector is quiet, and the person walks on.
5. Over the ring it makes a sound, and the person digs only at this place.

### 4. No sound, but a ring

**Picture:** The same beach. The dial stands on “silver” (red). The person walks over the ring, which is seen under the sand, and no wave comes: red cross. At “second setting” the dial turns to “gold”, and the wave comes at once: green tick. At “where to dig” an arrow points into the sand. At the last sentence the ring fades and one line of the log stands in its place.

1. Now the setting is wrong: silver, not gold.
2. The person walks over the ring, and the detector makes no sound.
3. No sound can mean that no ring is there. It can also mean that the setting is wrong.
4. So a good searcher tries a second setting before the way home.
5. A detector only says where to dig. The search tool of Max also shows the line itself.

### 5. What is a log?

**Picture:** Flat again. A page payments.log. At “one line for each event” three events come from the left (a card payment, a health check with its question “Do you still run?”, a disk) and each one becomes a line at the bottom of the page. Then one real line stands large: “2026-11-27 22:00:01 INFO payments order=5508 paid: 19.95 EUR”. Its parts get their names at their words: date and time, level, service, text. At the last sentence three small signs: server, container, pipeline.

1. A log is a text file. A program writes one line into it for each event.
2. One event is a payment. Another one is a health check: a small question, do you still run?
3. A new line always comes at the end, so the last line is the newest one.
4. Look at one line of the payment service. First come the date and the time.
5. Then comes the level, and then the name of the service: payments.
6. The rest is the text: an order is paid, with its number and its price.
7. Each program has its own form, but almost each line has a time and a text.
8. You meet logs on a server, in a container, and in the steps of a pipeline.

### 6. What is a log level?

**Picture:** Three cards, each comes at its word, each with a line: INFO (grey) “order=5508 paid: 19.95 EUR”; WARN (amber) “bank is slow: 2140 ms”, with the note “example”; ERROR (red) “cannot write the order”, with the note “example”. At “developer” an editor with one line of code: log.warning("bank is slow"), and the word warning gets a mark. At the last sentence a large event (a closed shop) stands beside the small amber card WARN.

1. The level says how serious an event is, for the program that writes the line.
2. Info is a normal event, for example a good payment.
3. Warn means: something is not normal, but the program continues.
4. Error means: the program did not finish a piece of its work.
5. Who decides this? The developer of the program, with one word in the code.
6. So a level is a choice, and a large problem can have a small level.

### 7. Which file? Ask find

**Picture:** Max and the server. Terminal, prompt “~”. The command comes in two parts with the voice: find /var/log -name '*.log' (at “names”), then -mmin -180 (at “three hours”). Beside it the folder /var/log/bookshop with five files: payments.log, shop.log, mail.log, stock.log, old/payments-1126.log. At “three hours” a clock goes back three hours, and three files turn grey. The real output: “/var/log/bookshop/payments.log” and “/var/log/bookshop/shop.log”. Then $ cd /var/log/bookshop, and the prompt changes to bookshop.

1. So Max starts again, now with questions. The first one: which file?
2. A server has many logs, and most of them are old.
3. The tool find looks through a folder and all folders in it, and shows the files that fit.
4. Max asks for names that end with dot log. The star stands for all other letters.
5. He also asks for a change in the last three hours: one hundred and eighty minutes.
6. Two files fit: the log of the payments, and the log of the shop pages.
7. With cd, he goes into their folder.

### 8. How large is it? Ask wc

**Picture:** Terminal, folder bookshop. $ wc -l payments.log, output “48000 payments.log”. At “forty-eight thousand” a counter goes up to 48,000. At “paper” a pile of 800 pages grows beside it. At “cat” the lines fly past in a second small terminal, with a red cross.

1. The second question: how large is this log?
2. The tool wc counts. With the option l, it counts lines.
3. The answer is forty-eight thousand.
4. With sixty lines on each page, this is a book of eight hundred pages.
5. The command cat writes a full file on the screen. Here, the lines only fly past.
6. So Max must see one part of the log at a time.

### 9. What is less?

**Picture:** Terminal, folder bookshop. $ less payments.log. Then the screen of less: the first lines of the log (06:00:00), at the bottom “payments.log”. Three keys, each comes at its word: space (the page moves one screen), G (the last lines come, 00:12:00, at the bottom “(END)”), q (the prompt is there again). At the last sentence the line form gets four thin marks: time, level, service, text.

1. The tool less shows a file one screen at a time, and it changes nothing in it.
2. The first line of this log is from six in the morning.
3. The space key goes one screen down.
4. A capital G goes to the end. The last line is from twelve minutes after midnight.
5. And with q, Max is back at his prompt.
6. Now he knows the form of the lines. This is all that he needs from his eyes.

### 10. What is grep?

**Picture:** At the left a small page with six log lines. In the middle the tool grep, a frame that goes over the lines from the top to the bottom, with the pattern 'paid' on it. Two of the six lines have the word paid. They light up blue and move to the right, to the screen. The other four stay grey. At “anatomy”, the command stands large: grep, 'paid', payments.log, each part with its name: tool, pattern, file. At “detector” a small dial comes at the pattern, for one sentence only.

1. Now comes the tool for the search: grep.
2. It reads a file line by line, and prints each line that has your text.
3. All other lines stay away from your screen.
4. The text that you look for is the pattern.
5. In the command, the tool comes first, then the pattern, then the file.
6. Think of the beach: grep is the detector, and the pattern is its setting.

### 11. First question: any error?

**Picture:** Terminal, folder bookshop. typed: grep -c ERROR payments.log. Output 0. At “small letters” two words beside each other: ERROR and error, with an unequal sign, which turns into an equal sign at “option i”. $ grep -c -i error payments.log, output 0. At “It does not say” a card “0 = no line has this text” (green) and a card “0 = all is well” (red cross).

1. The first search of this night was the word error. Max asks for it again, now with grep.
2. The option c gives only the number of lines. With capital letters, the answer is zero.
3. But for grep, capital letters and small letters are different.
4. With the option i, they are the same. The answer is zero again.
5. So this log has no error, in no form.
6. Zero says only this: no line has your text. It does not say that all is well.
7. The detector is quiet, so Max changes the setting.

### 12. Second question: one order

**Picture:** Max with his phone, and the message of 22:10 again: “I cannot pay. My order: 5521”. Terminal, folder bookshop. typed: grep 'order=5521' payments.log. The three real lines come. Marks with the voice: “received: 24.90 EUR”, then “not started: payments stopped”, then the time 22:09:42 on the third line. At “alone” a small line beside the terminal: “queue: 0 waiting, 5521 done”, with a red cross.

1. A good question begins with a thing that you know.
2. Max knows one order that nobody can pay. Its number is fifty-five twenty-one.
3. Max searches for the word order, an equals sign, and this number.
4. The number alone is not enough. It also stands in a line that counts finished jobs.
5. Three lines come. The order comes in, for twenty-four euros and ninety cents.
6. In the same second: not started, payments stopped.
7. One minute later, the customer tries again, and the answer is the same.

### 13. The answer is the next question

**Picture:** The line “order=5521 not started: payments stopped” large. A path of three stations: customer, payment service, bank. The path of the order stops at the service (red), and the bank gets nothing. Then the terminal: $ grep -c 'not started' payments.log, output 204. 204 small lines fill a block, all grey, each with INFO. At the last two sentences the words “payments stopped” go out of the line and become a question: “why?”.

1. So the customer did nothing wrong. The service did not ask the bank at all.
2. How many orders are like this one? Max counts the words not started.
3. The answer is two hundred and four lines, and each one has the level info.
4. The service followed a rule of its own, so for the service, all this was normal.
5. Now the next question is clear: why did the payments stop?
6. But Max does not know which words the developer wrote for the reason.

### 14. What is a regular expression?

**Picture:** Three real lines under each other: “order=1012 paid: 60.95 EUR”, “order=5508 paid: 19.95 EUR”, and “order=5521 received: 24.90 EUR”. Above them the pattern order=[0-9]+ paid, which builds part by part at its words: order=, [0-9], +, paid. A frame goes over the lines: it fits the first two (the number has another width each time) and does not fit the third. Then the terminal: $ grep -c -E 'order=[0-9]+ paid' payments.log, output 4497.

1. When you do not know the exact text, you can describe its shape.
2. A pattern that describes a shape is a regular expression.
3. Take a good payment: the word order, an equals sign, a number, and the word paid.
4. The number is different in each line. Zero to nine in square brackets means: one digit.
5. The plus sign after it means: one or more of them.
6. For grep, the option capital E switches the plus sign on.
7. Max counts this shape: four thousand four hundred and ninety-seven good payments on this day.

### 15. One pattern for three words

**Picture:** Three cards come at their words: refused, expired, timeout. They move together into one pattern, with a vertical line between two cards; at “or” the line gets the name “or”. Terminal, folder bookshop: $ grep 'refused|expired|timeout' payments.log, and then an empty prompt. At “forgot” a free place with a dashed frame opens in the command, where -E is missing (red). At “itself” the three words with their lines become one long text, “refused|expired|timeout”, and no log line has it.

1. What can stop a service that needs a bank? Max thinks of three words.
2. The bank refused something. A key or a card expired. Or no answer came in time: a timeout.
3. One pattern can have all three words. The vertical line between them means: or.
4. He starts the search, and the answer is empty.
5. But this time, the log is not the cause. Max forgot the option capital E.
6. Without it, grep looks for the vertical line itself, as a part of the text.
7. So before you believe an empty answer, check the pattern.

### 16. Three lines of 48,000

**Picture:** Terminal, folder bookshop. typed: grep -n -E 'refused|expired|timeout' payments.log. The three real lines, each with its number: 14583, 28184, 44612. The first two stay grey, with a small sun at “daytime”. The third one gets a green frame at “refused”: “bank login refused: key expired”. Above it the paper roll as a thin strip, with a mark near its end at “line forty-four thousand”. At “key” a key card with an end time “22:00”.

1. Now with the capital E. The option n also writes the number of each line.
2. Three lines come, in less than one second.
3. Two of them are from the daytime. The payments continued after them.
4. The third one is from ten in the evening: bank login refused, key expired.
5. It is line forty-four thousand six hundred and twelve.
6. The key is like a password that the service shows to the bank. This one had an end date.

### 17. Why only a warning?

**Picture:** The line large, with a mark on WARN. Beside it the rule of the service as three small steps: login refused, stop all payments, write one line. At “again and again” many arrows go to the bank and are crossed out, one arrow stays. Then a line of time from 22:00 to 00:12: one amber point at 22:00:03, and after it only grey points, with “order=... not started” and “health check ok”. No red point at all. At “asks” a card shows the health check: it asks “Do you still run?”, and not “Can the customers pay?”.

1. Why is this line a warning, and not an error? The developer made a rule.
2. If the bank refuses the login, the service stops all payments.
3. So it does not ask the bank again and again with a wrong key.
4. For the service, this was a plan that worked. It wrote one warning, and continued.
5. After that came normal lines: orders that did not start, and a health check that said OK.
6. The health check asks only: do you still run? It does not ask: can the customers pay?
7. The reason was in the log all the time. But nobody asked for it.

### 18. The lines around the line

**Picture:** Terminal, folder bookshop. $ grep -C 2 'key expired' payments.log. The five real lines. The middle one is there first, then at “before” the two above it, at “after” the two below it. Marks with the voice: 22:00:01 paid (green), 22:00:03 login refused (red), all payments stopped (red), order=5509 not started (red). Beside it a short line of time with these three seconds.

1. One line gives the reason. The lines around it show what happened.
2. These lines are the context. The option capital C prints them too.
3. Max wants two lines before, and two lines after.
4. Two seconds before the warning, one more payment was good.
5. Then the bank refused the login, and all payments stopped in the same second.
6. The next order is the first one that did not start.
7. Now Max knows the reason and the time, and he can repair it.

### 19. The first good payment

**Picture:** Left: a new key card comes from the bank and goes into the settings of the service in the rack; the rack goes off and on. Right: the terminal, folder bookshop. typed: tail -n 1 -f payments.log. One old line (00:12:00), and the cursor waits. Then the new lines come one after the other, at their words: “bank login ok”, “all payments open again”, “order=5521 sent to the bank”, “order=5521 bank says yes in 398 ms”, “order=5521 paid: 24.90 EUR”. The last one is green with a tick. When the fifth new line comes, the old line goes out at the top.

1. Max gets a new key from the bank, puts it into the settings, and starts the service again.
2. Does it work now? The next lines of the log tell him.
3. The tool tail shows the end of a file. Here, it shows only the last line.
4. With the option f, tail stays open, and prints each new line when it comes.
5. The bank login is OK, and all payments are open again.
6. Then the customer tries again: sent to the bank, the bank says yes, paid.
7. It is thirteen minutes after midnight, and the shop takes money again.

### 20. Each answer made the next question

**Picture:** One drawing that builds from the top to the bottom, as a stair: the full roll with 48,000 lines; under it “order=5521” with 3 lines and the words “payments stopped”; under it “refused|expired|timeout” with 3 lines, one of them blue; under it the one line with its two neighbours above and below, and the time 22:00:03. An arrow goes from the answer of each stair to the question of the next one.

1. Look at the full search in one picture.
2. It began with one file of forty-eight thousand lines.
3. The order of one customer gave three lines, and a new fact: the payments stopped.
4. A pattern with three words gave three lines again, and one of them had the reason.
5. The lines around it gave the time: ten in the evening.
6. No question was difficult. Each answer made the next one.

### 21. When is something else better?

**Picture:** Four rows from top to bottom, each with a small picture at the left and the answer at the right, each comes at its sentence: a short page → less; one long roll on one server → grep; a row of twenty servers → one place for all logs; a customer with a phone at night → an alarm.

1. Do you need grep for each log? Four cases help you.
2. The log has one page or two. Then open it with less, and read it.
3. The log is large, and it lies on one server. Then ask it with grep.
4. Your app runs on twenty servers. Then send all logs to one place, and ask there.
5. You want to know of a problem before your customers. Then you need an alarm, not a search.

### 22. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. At the sentence about the shell two cards stand in the free right column: the line with no quotes gives the output to another tool, and in quotes it is a part of the pattern. The last sentence gets a line of its own below the two columns.

1. Some rules help you with each log.
2. Start with a thing that you know, such as an order number or a time. Then the answer is short.
3. Put the pattern in single quotes, because the shell uses the vertical line for itself.
4. For the shell, it means: give the output to another tool. In quotes, it is part of the pattern.
5. Read the lines around a result, because one line does not show the order of events.
6. Do not search only for the word error, because the reason can be a warning.
7. Do not believe an empty answer at once, because the pattern can be wrong.
8. Do not print a large log with cat, because nobody can read lines that fly past.
9. And never write a password or a card number into a log, because many people can read it.

### 23. That night again, and your turn

**Picture:** The desk of Max from the opening. The clock stands at 22:10. The three searches come one after the other as short lines, and the clock goes to 22:11. The strip from the title: the one green line with its number 44612. Max is calm, and the order 5521 has a green tick. Below two steps for the viewer: “1. Count the lines of one log of your app” and “2. Ask it one question with grep”.

1. Look at the night of Max one more time. It is ten past ten, and his phone rings.
2. This time, he does not scroll. He asks for the order of one customer.
3. The payments stopped, so he asks for refused, expired or timeout.
4. One minute later, he has the line: the key for the bank expired at ten.
5. Do not read a log from top to bottom. Ask it one question, then the next one.
6. Now open a log of your own app. With wc, you count its lines.
7. Then ask it one question with grep.
