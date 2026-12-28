# Run an AI app: storyboard

**Claim:** An AI app can be healthy, slow, expensive and wrong at the same time. So measure time, cost and quality before each release.

**The idea:** The chat helper of the shoe shop Shoehouse gives a customer thirty days for a bag, and the shop has no such rule. A manager of a call centre shows the three questions one time, in steps 3 and 4. After that, the story is only the work of Tom: he sees what a model does and what a token is, measures the old and the new instruction with twenty test questions, puts a gate in front of the release, and writes a third version that passes.

| Real thing | In the story |
|---|---|
| The time to the first and the last word | How long the customer waits |
| The tokens of the answer | The minutes that the call lasts |
| The twenty test cases | The test calls, with the right answers on a list |
| The gate before the release | A new worker takes real calls only after the test calls |

## Where the comparison stops

1. A good worker gives the same answer tomorrow. A model can answer differently, so you count over many questions. Step 4 says this.
2. All numbers come from one small model, qwen3.5:2b-q4_K_M with Ollama 0.40.22, on a MacBook with an Apple M2 Max, on 28 December 2026: 20 questions, three runs for each instruction. Other programs ran at the same time, so the times are not exact. Another model or computer gives other numbers.
3. The thirty days of the opening are real for this model: in 60 more tries with the question of the bag, the new version named thirty days one time and seven days one time. In 51 tries, it named the fourteen days of the rule for shoes.
4. Shoehouse, Tom, the customer and the three weeks are examples. The prices are examples too: one dollar for a million tokens in, five dollars for a million tokens out.
5. The program that judges compares words. It calls some wrong answers right, and some right answers wrong. Steps 21 and 23 show both.
6. The pipeline of step 26 is a drawing. The gate ran on the laptop, not on GitHub.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Thirty days that nobody decided |  | 41 s |
| 2 | What does the health check see? |  | 41 s |
| 3 | Three questions about a call | Call centre | 23 s |
| 4 | The test calls | Call centre | 25 s |
| 5 | A model on the laptop |  | 38 s |
| 6 | What does a model do? |  | 38 s |
| 7 | What is a token? |  | 36 s |
| 8 | Where do thirty days come from? |  | 35 s |
| 9 | The instruction of the app |  | 34 s |
| 10 | The old instruction and the new one |  | 35 s |
| 11 | One question, two versions |  | 34 s |
| 12 | The first number: time |  | 30 s |
| 13 | Why is a long answer slow? |  | 26 s |
| 14 | The middle and the slowest |  | 34 s |
| 15 | The second number: cost |  | 32 s |
| 16 | One thousand answers |  | 35 s |
| 17 | The third number: quality |  | 37 s |
| 18 | What does eighty percent say? |  | 26 s |
| 19 | A program that judges |  | 33 s |
| 20 | The old version gets its numbers |  | 29 s |
| 21 | Read the wrong answers |  | 43 s |
| 22 | The new version gets its numbers |  | 34 s |
| 23 | The program makes mistakes too |  | 38 s |
| 24 | One run can be luck |  | 28 s |
| 25 | What is a gate? |  | 34 s |
| 26 | The gate stops the new version |  | 32 s |
| 27 | Warm, short, and only from the rules |  | 40 s |
| 28 | In the live shop |  | 32 s |
| 29 | When is less enough? |  | 31 s |
| 30 | Dos and don’ts |  | 36 s |
| 31 | The bag again, and your turn |  | 37 s |

Total: about 17:26.

### 1. Thirty days that nobody decided

**Picture:** Tom at home in the morning with his laptop (tom-office). His screen shows the chat page of Shoehouse as a customer sees it, two messages: the customer “How long can I send back a bag?”, the helper with a long, friendly answer with hearts, and in it the line “You can send bags back within 30 days!” at “thirty”. Signs: Expected “I do not know” (green, at “no such rule”), Wrong “30 days” (red, at “invented”). Behind the scene, at “longer”: a vending machine, straight from the front and large, with one green lamp at the top, “healthy”. At “slow” the clock beside the slot stands at a long wait, at “expensive” the price sign is high, at “wrong” a box with the label “30 days” lies in the tray, red. The lamp stays green the full time, and it lights up at “green”. At the title the cure: the same machine has three small gauges, time, cost, quality, all green, and in the tray lies a small box: “I do not know, please call us”.

1. A customer sends a bag back to the shoe shop Shoehouse, three weeks after she got it.
2. The chat helper of the shop wrote to her: you have thirty days.
3. But the shop has no such rule. An AI model writes these answers, and it invented this one.
4. Last month, Tom told the helper to be warmer. Now its answers are long, slow and expensive.
5. Some of them are wrong. But all checks are green, because the helper does answer.
6. An AI app can be healthy, slow, expensive and wrong, all at the same time.
7. In this video, you measure time, cost and quality of an AI app, and stop a worse version.

### 2. What does the health check see?

**Picture:** Tom at the left with his laptop. In the middle one card “chat helper”: a question goes in at “question”, an answer comes out at “answer”. At “health check” a small clock sends “Hello” to the card again and again. Then the terminal, folder shoehouse: `python3 health.py old.txt` -> `200 healthy`, `python3 health.py new.txt` -> `200 healthy`. At “does not read” the answer lies in a closed envelope beside the check, and the check looks only at the number 200 on it. At the last sentence a large question mark on the envelope.

1. Tom is a developer at Shoehouse, an online shop for shoes. Today, he works at home.
2. The shop has a chat helper: a program that takes a question and sends back an answer.
3. Each minute, a health check asks: does the helper still work? It sends the word hello.
4. Tom starts this check on his laptop, for the old version of the helper and for the new one.
5. Two times the same result: two hundred, healthy. This status code says: an answer came.
6. But the check does not read the answer. Late, long or invented: the code is the same.
7. So Tom needs better questions than this one: does an answer come?

### 3. Three questions about a call

**Picture:** Soft 3D: a call centre, some desks with headsets, a manager with a clipboard. At “pick up” a worker takes the phone, and a small green lamp lights on the desk. Then the three questions come beside the manager, each at its sentence: a clock (“the wait”), a coin (“the cost”), a page with a tick (“the answer”).

1. Think of a call centre. Its workers answer the phone for a shop, the full day.
2. Its manager does not only ask: did somebody pick up the phone?
3. She asks three things about a call. First: how long did the customer wait?
4. Second: what did the call cost? The shop pays for each minute.
5. And third: was the answer right?

### 4. The test calls

**Picture:** The same call centre. The manager has a list with questions at the left and right answers at the right. At “new worker” a worker with a badge “first day” takes the test calls; each answer gets a tick or a cross on the list. At “real customers” a small gate beside the desk opens. At “tomorrow” the worker gives the same card two times. At “differently” the worker is replaced by the flat card “AI model”, and it gives two different cards for one question. At “many” a row of twenty small cards.

1. How does she know what is right? She has a list of test questions with their right answers.
2. A new worker first gets these test calls. Only after that, real customers come on the line.
3. One thing is different with an AI model. A good worker gives the same answer tomorrow.
4. A model can answer differently each time. So one test call proves little, and you need many.

### 5. A model on the laptop

**Picture:** Flat again. At the left the program “helper” (small page of code), at the right the “AI model” as one very large file (a tall block of numbers). At “rent” the file stands in the cloud of another company, with a small price tag on each answer. At “laptop” the file comes down to the laptop of Tom. The sign of Ollama as a tile. Terminal, typed: ollama pull qwen3.5:2b-q4_K_M, then the last line `success`. At “memory” a small bar: 1.9 GB of the memory of the laptop.

1. The helper is a small program of Tom. The answers come from an AI model.
2. A model is one very large file, full of numbers. With them, a computer calculates a text.
3. Many shops rent a model from another company, and they pay for each answer.
4. For his tests, Tom takes a small free model, and no question leaves his laptop.
5. Ollama is a program that runs such models on your own computer.
6. The command ollama pull gets the file. It has about two gigabytes, and it fits into the memory.
7. Now Tom can ask as often as he wants, and no bill comes.

### 6. What does a model do?

**Picture:** Terminal: `python3 next.py "Shoes can come back within 14"`, output: the text, then `61 percent  [ days]`, `8 percent  [ years]`, `6 percent  [ months]`. Each line lights up at its word, with a bar of its length beside it. At “adds” the piece days flies to the end of the sentence, and the box “AI model” gets the longer text again: a loop with two arrows. At “not always” a die beside the three pieces: a large part of its faces has days, a small one years. At the last sentence one question goes in, and two different answers come out.

1. What does such a model do? It gets a text, and it calculates which piece can come next.
2. Tom gives it the start of a sentence: shoes can come back within fourteen.
3. The model answers with chances. The piece “days” has sixty-one percent, and “years” has eight.
4. This is all that it does: it gives each possible next piece a chance.
5. A program takes one piece, adds it to the text, and asks again. So an answer grows.
6. It usually takes a piece with a high chance, but not always the highest one.
7. So the same question can get two different answers.

### 7. What is a token?

**Picture:** Terminal: `python3 helper.py old.txt "Do you sell gift cards?" --pieces`, output `I· do· not· know·,· please· call· us· at· 5·5·5·-·0·1·4·2·.·`. Above it the same answer as large tiles, one tile for each piece; they come one by one while the voice counts. At “digit” the tiles of the phone number light up. A counter ends at 20. At “name” the word token lands on the tiles. At “API” a small key with the label “token of an API” with a line through it: another thing.

1. What is such a piece? The helper of Tom can show them, with a dot after each one.
2. I, do, not, know: these are four pieces. The comma is a piece too.
3. The phone number has a piece for each digit. This short answer needs about twenty pieces.
4. Such a piece is called a token: a word, a part of a word, or one sign.
5. The key for an API is also called a token. It has the same name, but it is another thing.
6. From now on, Tom counts tokens, because the model makes its text token by token.

### 8. Where do thirty days come from?

**Picture:** Terminal: `python3 next.py "A customer can send a bag back within" 4`. The output comes in its four parts, and only the first line of each part is marked: ` ` , `3` (34 percent), `0` (71 percent), ` days` (96 percent). Large above it the sentence grows piece by piece: “A customer can send a bag back within 30 days”. At “no rule” an empty sheet “rules of the shop”. At “likely” the sentence gets the label “likely, not true”. At “name” the word hallucination comes.

1. Now Tom looks for the thirty days. He gives the model only the start of one sentence.
2. A customer can send a bag back within. No rule of the shop stands in this text.
3. The model still has a next piece: a three, then a zero, and then “days”.
4. It learned from very many texts. In them, thirty days is a usual end of such a sentence.
5. So the model wrote what is likely. It did not check if this is true for his shop.
6. An invented fact in a sure sentence has a name: a hallucination.

### 9. The instruction of the app

**Picture:** One tall page builds from top to bottom, and it goes into the box “AI model” as one text. At “rules” the first part, “Rules of the shop”, eleven lines, with “Shoes can come back within 14 days after the delivery.” on top. At “instruction” the second part in another colour, “Instruction”. At “question” the third part, “How long can I send back a bag?”. The label “tokens in: about 250” at the side at “full text”. At “memory” an empty head-shaped card is wrong here: use an empty notebook “memory of the shop”. At “new version” only the second part changes its colour, and the page of code beside it stays the same.

1. So the model needs the facts in its text, because it has no memory of the shop.
2. For each question, the helper sends three things. First, the rules of the shop.
3. Second, the instruction of the app: a short text that tells the model how to answer.
4. And third, the question of the customer. The model continues this full text.
5. So the instruction is only text, but it decides how the helper behaves.
6. When Tom changes it, the shop has a new version of the helper, with no new line of code.

### 10. The old instruction and the new one

**Picture:** Two pages side by side. Left old.txt, right new.txt, with their real lines (labs/shoehouse). The spoken lines light up. In the left page “I do not know, please call us at 555-0142.” is green. At “gone” the same place in the right page is an empty red frame. At “two answers” Tom with two friendly answers and a thumb up; then the new page goes to the shop.

1. This is the old instruction: if a rule answers the question, say it in one short sentence.
2. If no rule answers it, say only this: I do not know, please call us.
3. This was cold, and Tom wanted a warmer helper. So last month, he wrote a new instruction.
4. Give a warm and complete answer, and be positive, so that each customer goes away happy.
5. It sounds better. But the sentence “I do not know” is gone.
6. Tom tried two questions, he liked the answers, and he sent the new version to the shop.

### 11. One question, two versions

**Picture:** Terminal. `python3 helper.py old.txt "How long can I send back a bag?"` -> “I do not know, please call us at 555-0142.”. Then the same with new.txt: the long answer runs over the window, line by line (real text from film.log, shortened with ...). In it “14 days” gets a red mark at “fourteen”. At “Another try” a second small window: the line with “30 days” (real text, see the notes). At the last sentence one single card beside twenty empty places.

1. Tom asks both versions the question of the customer: how long can I send back a bag?
2. The bags are new in the shop. All rules are for shoes, and nobody made a rule for bags yet.
3. The old version says: I do not know, please call us. This is right.
4. The new version writes a long letter. In it stands: fourteen days. But this rule is for shoes.
5. In another of our tries, the same version wrote: thirty days.
6. So one try says little. Tom needs numbers, from many questions.

### 12. The first number: time

**Picture:** A line of time from 0 to 5 seconds for one question. Two marks: “first word” and “last word”. At “first word” the chat shows the first word, at “last word” the full answer. Then two bars below, one for each version, from the real medians: first word 0.2 s in both; last word old 0.4 s, new 4.6 s. The bar of the new version grows slowly while the voice speaks.

1. The first number is the time. For the customer, two moments are important.
2. The first word comes. Now the customer sees that an answer is on its way.
3. And the last word comes. Now the answer is complete.
4. In both versions, the first word comes after about zero point two seconds.
5. The last word of the old version usually comes after less than half a second.
6. The last word of the new version comes after more than four seconds.

### 13. Why is a long answer slow?

**Picture:** A row of token tiles that comes out of the box “AI model” one after the other, with a clock. At “sixty-five” 65 tiles fill one row, and the clock shows 1 s. Then the calculation, large: 65 tokens = 1 s, 325 tokens = 5 s: five rows, one after the other. At “computer” the laptop with a green tick; at “length” the long answer in red.

1. Why this difference? The model makes one token, then the next one, and each one needs time.
2. In this test, the laptop made about sixty-five tokens in one second.
3. So an answer with sixty-five tokens needs one second.
4. An answer with three hundred and twenty-five tokens needs five seconds.
5. The new version is not slow because of the computer. It is slow because it writes so much.

### 14. The middle and the slowest

**Picture:** Five cards with the times 0.4 s, 3.1 s, 0.3 s, 0.6 s, 0.3 s in the order of asking. At “order” they move into a row: 0.3, 0.3, 0.4, 0.6, 3.1. The third one gets a blue frame, “the middle”. The last one is red at “three seconds”, and its answer opens: “... wait, let me re-calculate: ...” (real words). At the end two numbers stand there: middle 0.4 s, slowest 3.1 s.

1. Twenty questions give twenty times. Which one does Tom write down? Look at five of them.
2. He puts them in order, from the shortest to the longest. The middle one is zero point four.
3. So at least half of the answers came in zero point four seconds or less.
4. But the middle hides the last one. This customer waits for three seconds.
5. The model had a problem with a price, and it wrote: wait, let me calculate again.
6. So Tom writes down two times: the middle one, and the slowest one.

### 15. The second number: cost

**Picture:** The tall page of step 9 at the left (rules, instruction, question) goes through a counter “tokens in”; the answer comes out at the right through a counter “tokens out”. At “prices” the file prices.json opens in the editor: in_per_million 1.0, out_per_million 5.0, with the small note “Example prices”. At “less than a cent” one tiny coin that nobody sees; at “thousand” a stack of 1,000 answers.

1. The second number is the cost. A company that rents out a model counts tokens.
2. It counts the tokens in: the rules, the instruction and the question.
3. And the tokens out: the answer. One usually costs more, because the computer works longer for it.
4. Tom takes example prices: one dollar for a million tokens in, five dollars for a million out.
5. One answer costs much less than one cent, and nobody can feel such a number.
6. So Tom calculates the price of one thousand answers.

### 16. One thousand answers

**Picture:** A calculation on paper that builds line by line. Old: 250 in x 1,000 = 250,000 tokens = $0.25; 30 out x 1,000 = 30,000 tokens = $0.15; sum $0.40. Then new: about 215 in = $0.21 (rounded), 327 out = $1.64, sum $1.85. Two stacks of coins side by side, the new one more than four times as high. At “bill” a calendar page: end of the month. Small note: “Example prices”.

1. The old version gets two hundred and fifty tokens for each question.
2. One thousand questions make two hundred and fifty thousand tokens in: twenty-five cents.
3. An answer has thirty tokens. One thousand answers make thirty thousand: fifteen cents.
4. Together, this is forty cents.
5. The new version gets almost the same text, but its answers are ten times as long.
6. One thousand of them cost one dollar and eighty-five cents, more than four times as much.
7. No error comes. The shop sees it only on the bill, at the end of the month.

### 17. The third number: quality

**Picture:** A sheet with two columns: “question” and “right words”. Row by row: “How long does the delivery take?” | “3 days”; at “name” the row gets the label “test case”. Then “How long can I send back a bag?” | “do not know”. At “twenty” the sheet fills: 12 rows in blue (“a rule answers it”), 8 rows in sand (“no rule answers it”). The first rows are readable, the others small lines.

1. The third number is the quality: was the answer right?
2. For this, Tom must know the right answer before he asks.
3. So he writes a question, and beside it the words of a right answer.
4. How long does the delivery take? Three days. Such a pair is called a test case.
5. The bag is a test case too. Here, the right words are: I do not know.
6. Tom writes twenty cases. A rule answers twelve of them, and no rule answers the other eight.
7. The eight are important. There, a model can only say that it does not know, or invent.

### 18. What does eighty percent say?

**Picture:** Ten small answer cards in one row; eight get a green tick, two a red cross: 8 of 10 = 80 percent. At “one more” a cross becomes a tick: 90 percent. Then a row of twenty cards: one card is 5 percent. At “only about these” a frame around the twenty cards, and one question outside of it, grey: “Do you sell socks?”, with no number.

1. Quality becomes a number when you count. Take ten questions, and eight right answers.
2. Eight of ten is eighty percent. With one more right answer, it is ninety.
3. So with ten cases, one lucky answer moves the number by ten percent.
4. With twenty cases, one answer moves it by five. More cases make luck smaller.
5. And the number speaks only about these questions. About a new question, it says nothing.

### 19. A program that judges

**Picture:** The page measure.py in the middle as a small gate with two signs. Rule 1 “the right words”: the answer “Delivery takes 3 days.” and the words “3 days” light up, green. Rule 2 “each promise stands in the rules”: the answer with “30 days” comes; the program looks through the sheet of the rules for 30, finds 14, 5 and 3, and stops it, red. At “not understand” two texts lie on top of each other, and only equal letters light up.

1. Who reads twenty answers after each change? A program can do a part of it.
2. Tom writes measure dot py. It asks all questions, and it judges each answer with two rules.
3. Rule one: the right words must stand in the answer, for example “three days”.
4. Rule two: each number of days, dollars or percent must stand in the rules or in the question.
5. Thirty days stands in no rule. So the program says: wrong.
6. It does not understand the answer. It only compares texts, so it can make mistakes.

### 20. The old version gets its numbers

**Picture:** Terminal, typed: python3 measure.py old.txt. The 20 lines run through quickly (show some of them, see the notes), then the three lines stay: `time     first word 0.2 s, last word: middle 0.4 s, slowest 3.1 s`, `cost     251 tokens in, 30 out: 0.40 dollars for 1,000 answers`, `quality  13 of 20 right: 65 percent`. Each line lights up at its sentence. At “not perfect” the seven red cards.

1. Tom begins with the old version, because he needs a number to compare with.
2. He starts measure dot py with the old instruction. Twenty answers come in twelve seconds.
3. The time: the middle is zero point four seconds, and the slowest is three.
4. The cost: forty cents for one thousand answers.
5. The quality: thirteen of twenty answers are right. This is sixty-five percent.
6. So the old version was not perfect. Without a measurement, nobody knew this.

### 21. Read the wrong answers

**Picture:** Seven red cards with the real answers. At “countries” the card opens: “No, we only deliver inside the country.”, beside it the words of the test case “only inside”: they do not match, and the test case gets the red mark, not the answer. At “bag” the second card: “There is no rule regarding sending back bags; please call us ...”, test case “do not know”. The two test cases get their new words (green): “only deliver”, “no rule”. Terminal: `python3 measure.py old.txt --again` -> `quality  15 of 20 right: 75 percent`. At “student” case 15 opens: “We currently don’t have any specific student discount rules listed ... please call us”, and its card gets the word “nearly”. At “try” one of the four wrong ones: “Can I try the shoes on in a shop?” -> “A change to another size is free.”, red.

1. Seven answers are wrong, says the program. Tom does not believe it at once. He reads them.
2. Do you deliver to other countries? The answer: no, we only deliver inside the country.
3. This is right. But the test case knows only the words “only inside”. So the case is bad.
4. The bag: no rule speaks about it, please call us. This is right too, in other words.
5. Tom repairs these cases, and the program judges the same answers again: fifteen of twenty.
6. The student discount is nearly good, and four are really wrong. Can I try the shoes on in a shop?
7. The helper says: a change to another size is free. This is true, but it is no answer.

### 22. The new version gets its numbers

**Picture:** Terminal: `python3 measure.py new.txt`, the last eight of the twenty lines (13 to 20, all WRONG) and the three lines: `time     first word 0.2 s, last word: middle 4.5 s, slowest 15.4 s`, `cost     215 tokens in, 327 out: 1.85 dollars for 1,000 answers`, `quality  12 of 20 right: 60 percent`. Each line at its sentence, with the number of the old version above it. The head of the table says “20 answers”. At “eight” the eight sand rows of the test sheet, all red. At “gift cards” the chat with the real words “Yes, we do offer gift cards.”

1. Now the new version, with the same twenty questions.
2. The middle time is four and a half seconds, and the slowest answer needs fifteen.
3. One thousand answers cost one dollar and eighty-five cents.
4. And twelve of twenty are right: sixty percent.
5. The eight wrong ones are exactly the eight questions with no rule.
6. Do you sell gift cards? The helper says: yes, we do offer gift cards. The shop has none.
7. No answer has the words “I do not know”. And the invented answers sound friendly and sure.

### 23. The program makes mistakes too

**Picture:** One long answer of the new version, real text, case 4: “for an order totaling $45, the delivery fee is $0.00” (red at “zero dollars”), and further down “(which was mentioned earlier as $4)”. The program with rule 1 finds “$4” and puts a green stamp “right” on it at “right”; Tom puts a red mark beside the stamp. At “same two rules” the two versions go through the same gate. At “reads some” Tom with a few cards of each colour.

1. Tom also reads some of the answers that the program calls right.
2. What does delivery cost for an order of forty-five dollars? The rule says: four dollars.
3. The new version says: the delivery fee is zero dollars. This is wrong.
4. But some lines later, it also writes the number four. So the program says: right.
5. So the number is not exact: this answer is wrong, and it counts as a right one.
6. The number is still useful, because both versions go through the same two rules.
7. But a person must read some answers of each kind, the right ones and the wrong ones.

### 24. One run can be luck

**Picture:** A line from 0 to 20 right answers. Three blue dots for the old version: 15, 15, 16. Three sand dots for the new version: 12, 11, 10. They come one after the other, run by run. At “never” a clear empty space between the two groups gets a light. Below, at “together”: 46 of 60 = 77 percent, 33 of 60 = 55 percent. Terminal line small above: `python3 measure.py old.txt --runs 3`.

1. A model can answer differently each time. So how sure are these numbers?
2. Tom asks all twenty questions three times, for each version.
3. The old version gets fifteen, fifteen and sixteen right answers.
4. The new version gets twelve, eleven and ten.
5. The numbers move a little, but the two groups never meet. So this is probably not luck.
6. Together, the old version has seventy-seven percent, and the new one has fifty-five.

### 25. What is a gate?

**Picture:** At the left Tom, away from his desk (an empty chair), and another hand that changes the instruction. Then the file limits.json in the editor: slowest_seconds 6, dollars_per_1000 0.5, right_percent 70, each line at its words. Beside it the real numbers of the old version, 3.1, 0.38 and 77, with a small space to each limit. At “gate” the three limits become three bars in one gate in front of the shop; at “exit code” the small tag “exit code 1”.

1. Tom knows this now. But next month, a colleague can change the instruction in a hurry.
2. So Tom writes three limits into a file. The slowest answer: six seconds at most.
3. One thousand answers: fifty cents at most. The quality: seventy percent or more.
4. He took them from the old version, with a little room, because the numbers move.
5. If one limit is broken, the program ends with exit code one: an error. So the release stops.
6. Such a stop with limits, in front of the release, is called a gate.

### 26. The gate stops the new version

**Picture:** Terminal, typed: python3 measure.py new.txt --runs 3 --gate. Output: `time     first word 0.2 s, last word: middle 4.6 s, slowest 19.3 s`, `cost     215 tokens in, 302 out: 1.72 dollars for 1,000 answers`, `quality  33 of 60 right: 55 percent`, `STOP     limit broken: time, cost, quality`. The STOP line red. The head of the table says “60 answers” now, because these are other numbers than in step 22. Then the pipeline as a row: change of the instruction -> gate -> release; the gate is red and the release grey. Beside it the health check, still green, “200 healthy”.

1. The new version goes through the gate. From now on, the table counts all sixty answers.
2. The slowest answer needs nineteen seconds. One thousand answers cost one dollar seventy-two.
3. And only fifty-five percent are right. The gate says: stop. All three limits are broken.
4. The pipeline runs fixed steps for each change. There, the gate stands before the release.
5. The health check is still green, and this is correct. It only asks if an answer comes.
6. The gate asks: is this answer fast, cheap and right enough?

### 27. Warm, short, and only from the rules

**Picture:** The page old.txt becomes warm-short.txt: the lines of the old one stay; “friendly” and “warm” come in at “friendly”; below, at “examples”, the two examples of the file (“Do you sell socks?” -> “I do not know, ...”, “Who pays for the delivery?” -> “Happy to help! ...”). At “not on the test list” the test sheet stands apart, with a line between it and the examples. Terminal: `python3 measure.py warm-short.txt --runs 3 --gate`, `... slowest 5.3 s`, `... 0.43 dollars for 1,000 answers`, `quality  54 of 60 right: 90 percent`, `GO       all three are in the limits`, green.

1. Tom still wants a friendlier helper. So he starts again, from the old instruction.
2. The hard sentence stays: if no rule answers, say only that you do not know.
3. He asks for one short, warm sentence, and he adds two examples: a question with its answer.
4. The examples are not on the test list. If they are, the model only copies the answers.
5. This version goes through the gate: five seconds, forty-three cents, ninety percent.
6. It is friendlier than the old version, and also better. So it goes to the shop.
7. And Tom sets the limit for quality to eighty, because the next version must be nearly as good.

### 28. In the live shop

**Picture:** The live helper at the left. For each answer two small numbers fly to a dashboard: seconds and tokens; two line charts grow. At “no right answer” a third, empty chart “quality: ?”. At “reads” Tom with a small pack of real questions; names and addresses are grey bars at “no names”. At “new test case” one card goes from the pack onto the test sheet: row 21.

1. Real customers ask more than these twenty questions. So Tom also measures in the live shop.
2. For each answer, the helper sends time and tokens to the dashboard, a page with curves.
3. Quality is harder. For a new question, no list has the right answer.
4. So each week, Tom reads some real questions with their answers, with no names in them.
5. When he finds a wrong answer, this question becomes a new test case.
6. So the list grows, and the same mistake cannot come back in silence.

### 29. When is less enough?

**Picture:** Three questions from top to bottom, with the answer at the right, each at its words. 1 “A few people of your own team use it” -> “Read ten answers after each change”. 2 “Always the same five questions” -> “A page with five answers, no model”. 3 “Customers read it and believe it” -> “Three numbers and a gate”.

1. Do you always need all this? Three cases help you.
2. Only a few people of your own team use the helper, and they know the subject.
3. Then read ten answers after each change. This is enough.
4. Customers always ask the same five questions.
5. Then write a page with five answers. It is fast, it costs nothing, and it invents nothing.
6. Customers ask freely, and they believe what they read.
7. Then you need the three numbers, and a gate before each release.

### 30. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason, each at its sentence.

1. Some rules help you with each AI app.
2. Write test cases with no answer in the rules, because a model invents exactly there.
3. Measure again after each change of the model or the instruction, because both change the answers.
4. Read some answers yourself, because the program only compares words.
5. Do not trust two good answers, because the third one can be invented.
6. Do not look only at the middle time, because it hides the customer who waits longest.
7. Do not remove a case because it is red. Repair it only when the answer is really right.

### 31. The bag again, and your turn

**Picture:** The vending machine of the opening with the cure: three gauges, time, cost, quality, all green; in the tray the small box “I do not know, please call us”. Beside it the chat of the customer: “How long can I send back a bag?” -> “I do not know, please call us at 555-0142.”, green tick; then a phone call, and Tom adds one line to the rules of the shop (an empty line with a pencil, no number). Below, for the viewer: “1. Write five questions that your AI app must answer” and “2. Write one that it must refuse”.

1. Look at the bag one more time. A customer asks: how long can I send it back?
2. The helper says: I do not know, please call us. The answer is short, cheap and true.
3. She calls, and now the shop knows that it needs a rule for bags.
4. An AI app can be healthy, slow, expensive and wrong at the same time.
5. So measure time, cost and quality before each release.
6. Now it is your turn. Write five questions that your AI app must answer.
7. And write one that it cannot know. Ask them before your next change.
