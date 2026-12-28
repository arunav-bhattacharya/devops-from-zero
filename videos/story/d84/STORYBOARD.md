# Find the hole before the release: storyboard

**Claim:** Ask first how a stranger can come in. Then let a tool search, and decide yourself which finding counts.

**The idea:** A stranger types a long search word into the shop Nailbox and gets all voucher codes. A builder who walks through a house before it is sold shows the cure one time, in steps 11 and 12. After that, the story is only the work of Nina: she writes a list of threats, scans the code, finds out which finding is a hole, sends the word as a parameter, finds a key in the files, and closes a page that no scan complained about.

| Real thing | In the story |
|---|---|
| The list of threats | The walk with a question at each door and window |
| The scan of the code | A device that beeps at a wall that can be weak |
| The false alarm | It beeps at a wall with a steel plate behind it |
| The scan for keys | A look under the doormat |

## Where the comparison stops

1. A house keeps its windows, and code gets new ones with each change. Step 12 says this.
2. Nina, the stranger, the 120 vouchers and the 6,000 euros are examples. The copy on the laptop has three vouchers.
3. Each terminal line and each answer of the shop comes from a real run (redo/brief/runs/d84). The key is invented by a script at run time, and no file of the course has it.
4. The lab has the search and the office page. The sign-in and the picture upload stand only in the drawing and in the list, and the store of AWS is not there.
5. Two scanners are shown: Bandit reads only Python. Other languages need another tool, and the page names two.
6. The attack text is the usual example of schools and of the documentation. It runs only against the reader's own program.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One very long search word |  | 43 s |
| 2 | Nina plays it again on her laptop |  | 38 s |
| 3 | Where do the hammers come from? |  | 38 s |
| 4 | How do you ask a database? |  | 34 s |
| 5 | What do the small marks say? |  | 35 s |
| 6 | The shop glues its question together |  | 36 s |
| 7 | One mark too many |  | 36 s |
| 8 | Two questions, one answer |  | 32 s |
| 9 | The strange word, piece by piece |  | 44 s |
| 10 | The name of this hole |  | 34 s |
| 11 | A walk through the house | House | 34 s |
| 12 | The same walk through the code | House | 32 s |
| 13 | What is a list of threats? |  | 36 s |
| 14 | Four doors of the shop |  | 40 s |
| 15 | Three questions at each door |  | 38 s |
| 16 | What is a code scan? |  | 43 s |
| 17 | The scan finds two lines |  | 40 s |
| 18 | Follow the value: the first finding |  | 32 s |
| 19 | Follow the value: the second finding |  | 34 s |
| 20 | How sure is the tool? |  | 41 s |
| 21 | First, a red test |  | 34 s |
| 22 | The value goes on its own way |  | 41 s |
| 23 | The strange word finds nothing |  | 40 s |
| 24 | Write down why it is safe |  | 39 s |
| 25 | Why does a key lie in the files? |  | 42 s |
| 26 | The scan finds a key |  | 41 s |
| 27 | What do the tools not see? |  | 40 s |
| 28 | The scans join the pipeline |  | 37 s |
| 29 | When is less enough? |  | 33 s |
| 30 | Dos and don’ts |  | 39 s |
| 31 | The long word again, and your turn |  | 40 s |

Total: about 19:26.

### 1. One very long search word

**Picture:** nina-office. The large window is a dark terminal with the log of the shop, three lines, each at its word: “200 /?q=hammer”, “200 /?q=drill”, and at “long” a line that is much longer than the window: “200 /?q=hammer' UNION SELECT code, value FROM voucher --”. At “showed” the page of the shop comes over it: two hammers, and below them a list of voucher codes (BIRCH, MAPLE, OAK, ...). Signs: Expected “Hammers and drills” (green, at “hammer”), Wrong “All voucher codes” (red, at “voucher codes”). A counter at “thousand”: 120 codes x €50 = €6,000. Behind the scene, at “hole”: an open umbrella, straight from the front, eight equal fields, one field with a small hole. A dry room; a sheet on the handle says “All tests green”. At “tests” the rain comes, and one line of drops falls through the hole (red). At the title: the same umbrella in the rain, a green patch on the hole, the ground below is dry.

1. Nina reads the search words of her shop: hammer, drill, and then one very long line.
2. A stranger typed it into the search field, and the shop showed him all its voucher codes.
3. With each code, an order costs fifty euros less.
4. Strangers used one hundred and twenty codes, so the shop lost six thousand euros.
5. This hole was open for a year. All tests were green, because they searched only for normal words.
6. The page looked normal too, so no alarm came.
7. So ask before each release: how can a stranger come in? And let a tool search your code.
8. In this video, you write a list of threats, scan your code, and close the hole.

### 2. Nina plays it again on her laptop

**Picture:** Nina at the left with her laptop. Terminal, folder nailbox-search: python3 -m shop.data -> nailbox.db: 3 tools, 3 vouchers, 2 orders; then python3 -m shop.app -> Nailbox on http://localhost:8000. At “browser” a browser window with the page of Nailbox: the heading, one search field, the button Search. She types hammer: “claw hammer, 19.5 euros”, “rubber hammer, 14.0 euros”. In the terminal the log line “200 /?q=hammer” comes, the 200 gets a green tick. At “crime” a small card: “Only on your own laptop”.

1. Nina wrote this shop. It is Nailbox, a small online shop for tools.
2. She wants to see the fault, so she starts a copy of the shop on her own laptop.
3. The first command makes invented data: three tools, three vouchers and two orders.
4. The second command starts the shop, and she opens it in the browser.
5. She searches for hammer, and the page shows two hammers with their prices.
6. The log shows one line for this search. It begins with two hundred: the request was good.
7. She never tries this on the shop of somebody else, because that is a crime.

### 3. Where do the hammers come from?

**Picture:** The browser gets small. In the middle a cylinder with the name nailbox.db opens into two tables. First, at “rows”, the table tool grows line by line: head name | kind | price, then claw hammer | hammer | 19.5, rubber hammer | hammer | 14.0, hand drill | drill | 32.0. At “row” one row is blue; at “column” the column kind is blue. Then the second table voucher comes at the right: code | value: BIRCH 50, MAPLE 50, OAK 50, with a small lock and the words “only for the team”.

1. The page does not know the tools. If Nina writes them into it, each new price needs a release.
2. So the tools stand in one place outside of the program, and the program asks for them.
3. Look at this list. Each tool is one row, and each row has a name, a kind and a price.
4. All the prices together are one column.
5. Such a list is a table, and the program that keeps the tables is a database.
6. This database has a second table: the vouchers, each with its code and its value.
7. The page of the search must never show this one.

### 4. How do you ask a database?

**Picture:** At the top one sentence in normal words: “Give me the name and the price of each tool of the kind hammer.” Below it the question grows part by part, and each part gets a line to its words above: SELECT name, price / FROM tool / WHERE kind = 'hammer'. At “three” the table tool stands below; a light goes over its three rows: tick, tick, grey bar. Then the terminal with the command and its two lines of output: ('claw hammer', 19.5), ('rubber hammer', 14.0). The name “SQL” comes only at “SQL”.

1. You can say it in normal words: give me the name and the price of each hammer.
2. A database wants the same question in fixed words, because a program reads it.
3. Select says which columns you want. From says which table.
4. Where says which rows: here, only the rows with the kind hammer.
5. The database looks at three rows. Two of them fit, so two rows come back.
6. This language for databases is SQL.
7. Nina types the question herself, with no shop between, and gets the same two hammers.

### 5. What do the small marks say?

**Picture:** The end of the question, very large: kind = 'hammer'. At “mark” the two marks light up in blue, first the left one, then the right one. The text between them gets a pale blue field: “a text”. All that is outside gets a grey field: “a command”. At “Without” the marks go away, hammer turns grey, and below it: “no such column: hammer” (red).

1. Look at the word hammer in the question. A small mark stands before it, and one after it.
2. In most programs, such a mark is a quote mark.
3. The first mark says: here a text begins. The second one says: here the text ends.
4. Between the marks, the database only compares the text with its rows.
5. Outside of the marks, it reads commands, and it does what they say.
6. Without the marks, the database looks for a column with the name hammer, and finds none.
7. So two small marks separate text from command.

### 6. The shop glues its question together

**Picture:** Editor with shop/search.py, lines 6 to 8; line 7 marked: question = "SELECT name, price FROM tool WHERE kind = '" + word + "'". Below, three paper strips: SELECT name, price FROM tool WHERE kind = '   |   hammer   |   '. At “glues” the three strips slide together into one. Then the middle strip changes to drill, and the joined question changes too. At “year” a small diff of one line with a date one year before and a green tick “tests”.

1. In the shop, nobody types the question. The program makes it for each search.
2. One line does this. It has a first piece, then the search word, then a last piece: the end mark.
3. The plus sign glues the three pieces together into one long text.
4. A customer types hammer, and the question asks for hammer. He types drill, and it asks for drill.
5. This line came one year ago, in a small change. It worked, so nobody looked at it again.
6. But look at the middle piece. It comes from outside, and each person can type what he wants.

### 7. One mark too many

**Picture:** The same three strips. The middle one is now: carpenter's hammer. They slide together: ... kind = 'carpenter's hammer'. At “ends” the pale blue field of the text stops after carpenter; s hammer' stands in the grey field of the commands and turns red. Browser: the search field with carpenter's hammer, below it “The shop has a problem.” Log: OperationalError: near "s": syntax error, then 500 /?q=carpenter's hammer.

1. Now a harmless customer looks for a carpenter's hammer. This word has a quote mark in it.
2. The program glues the question together as always.
3. But the database reads from left to right. For it, the text ends at the second mark.
4. So the text is only: carpenter. And the letter s stands outside, where commands stand.
5. The database does not know a command s, so it stops with an error.
6. The customer did nothing wrong, and a part of his word was read as a command.
7. What happens when somebody writes a real command there?

### 8. Two questions, one answer

**Picture:** Two questions stand one above the other. The upper one: SELECT name, price FROM tool WHERE kind = 'hammer', with its two rows at the right. The lower one: SELECT code, value FROM voucher, with its three rows at the right. At “union” the word UNION comes between the two, and the rows go together into one list of five rows. At “permitted” a green tick: “normal SQL”.

1. For the next part, you need one more word of SQL.
2. Sometimes a person wants the answers of two questions in one list.
3. The first question gives two hammers. The second one gives three vouchers.
4. The word union between them joins the two answers: one list with five rows.
5. One condition: the two questions ask for the same number of columns. Here, it is two and two.
6. Union is a normal and useful word, for example for the orders of this year and of last year.

### 9. The strange word, piece by piece

**Picture:** The strange word large, in one line, grey: hammer' UNION SELECT code, value FROM voucher --. Four pieces light up one after the other, each with its short note: hammer “the text”, ' “the text ends here”, UNION SELECT code, value FROM voucher “a second question”, -- “ignore the rest”. Then the three strips glue together again, and the end mark ' after the two dashes is grey. Browser: BIRCH, 50 euros; MAPLE, 50 euros; OAK, 50 euros (red); claw hammer; rubber hammer. Log: 200 /?q=hammer' UNION SELECT code, value FROM voucher --.

1. Now read the long word of the stranger. It begins with hammer, and then comes a quote mark.
2. This mark ends the text too early. All that follows is a command for the database.
3. The command is union and a second question: give me all codes from the table voucher.
4. The two dashes at the end say: ignore the rest of this line. So the last mark makes no error.
5. Nina types it into her copy. The page shows all three voucher codes, and then the two hammers.
6. The log says two hundred. For the shop, this was one more good search.
7. How did he know the name of the table? He can guess, or ask for a list of the tables.

### 10. The name of this hole

**Picture:** In the middle the picture of the last steps in short: a search field, an arrow, the question with its text field and its command field; the word of the stranger goes over the border from text to command. At “injection” the name comes: SQL injection. Below, at “other”, two more small examples with the same border: a file name that goes into a shell command, and a text that goes into a web page. At “border” the border between text and command gets a blue line.

1. A stranger puts his own command into the question of the shop. This is called SQL injection.
2. The cause is always the same: text from outside and a command are glued into one line.
3. The database cannot see who wrote which piece. It gets only the full line.
4. With some databases, such a command can also change the prices or delete a table.
5. Other places have the same problem, for example a file name that goes into a shell command.
6. So each text from outside needs a border that it cannot cross.

### 11. A walk through the house

**Picture:** Soft 3D: a small house with a front door, two windows and a cellar window. A builder with a clipboard walks from the left to the right, stands at each door and window, and a question mark comes at each one. At “device” the builder holds a small device to a wall, and it beeps (a small wave); behind this wall stands a steel plate. At “doormat” the builder lifts the doormat: a key.

1. Nina knows this hole now. But where is the next one?
2. Think of a house before somebody sells it. A builder walks through it with a list.
3. At each door and each window, the builder asks: how can a thief come in here?
4. Then the builder holds a small device to each wall. It beeps when a wall can be weak.
5. One time it beeps, but behind this wall stands a steel plate. So this place is safe.
6. And at the end, the builder looks under the doormat, and finds a key.

### 12. The same walk through the code

**Picture:** The same house. The names come on the parts, each at its word: the clipboard = “list of threats”, the device = “scan of the code”, the beep at the steel plate = “false alarm”, the key under the doormat = “scan for keys”. At “grows” the house gets two new windows, one after the other, and the builder begins again.

1. Nina does the same three things with her shop, and each one answers another question.
2. The list of the builder is a list of threats. What can go wrong?
3. The device is a scan of the code. Which line is dangerous?
4. The look under the doormat is a scan for keys. Does a key lie in the files?
5. In one thing, the picture is wrong. A house keeps its windows.
6. Code grows, and each change can bring a new window. So this walk never ends.

### 13. What is a list of threats?

**Picture:** An empty file threats.md in an editor, large. Beside it a card of the search: “a stranger reads all voucher codes”, at “threat” it gets the name threat. Then four questions come as lines, each at its word: 1 What do we build? 2 What can go wrong? 3 What do we do about it? 4 Was it enough? At the last sentence a calendar: before the code, before the release.

1. Nina begins with the list, and she needs no tool for it.
2. A stranger reads all voucher codes. This is one bad thing that somebody can do to the shop.
3. Such a thing is called a threat, also when it did not happen yet.
4. Her list has four questions. What do we build? What can go wrong?
5. What do we do about it? And at the end: was it enough?
6. The best time is before the code, because then a change costs only a new line on paper.
7. But a late list is better than none.

### 14. Four doors of the shop

**Picture:** The answer to question one as a drawing: Nailbox as one box in the middle, the database behind it. Around it nothing. At “search” a door at the left with the name “search”, then “sign-in”, “picture upload”, “office page”, one after the other, each at its word, each with a small arrow from outside. At “inside” the box itself gets a grey tone: “the prices, the design: no door”. The database has no door to the outside: only the shop goes to it.

1. The first question: what do we build? Nina draws the shop as one box, with the database behind it.
2. Then she marks each place where something comes in from outside. She calls it a door.
3. The first door is the search. A customer types a word.
4. The second is the sign-in. A customer types a name and a password.
5. The third is the picture upload. The team sends a photo of a new tool.
6. The fourth is the office page. It shows all orders to the people in the office.
7. The colour of the page is no door, because nothing comes in there. So she leaves it out.

### 15. Three questions at each door

**Picture:** The editor with threats.md as a table with four columns: Door, Who is outside?, What can he send?, What can he get? The first row comes cell by cell: search | each stranger | each text | the full database. Then the three other rows quickly: sign-in | each stranger | many passwords | one account; picture upload | the team | a file that is no picture | a wrong file in the shop; office page | who knows the address | nothing | all orders. At “top” the row of the search gets a blue frame. At “second” the row office page gets a sand frame.

1. The second question: what can go wrong? Nina asks three small questions at each door.
2. Who stands outside? What can he send? And what can he get?
3. At the search, each stranger can stand outside. He can send each text that he wants.
4. And behind this door is the database, with all vouchers. So this line comes to the top.
5. At the upload, only the team stands outside. This line comes to the end.
6. At the office page, she stops. Who stands outside there? Each person who knows the address.
7. She does not remember a password on this page. She writes: test this.

### 16. What is a code scan?

**Picture:** Many files as grey sheets with lines, and one lens. At “pattern” a card with the smallest example: left “SQL words + a glued piece” as a shape, right two lines of code: "SELECT ... = '" + word (beep, blue) and "SELECT ... = 'hammer'" (no beep, grey). The lens goes down over search.py line by line, and at line 7 it stops. At “start” a power sign with a line through it: the shop does not run.

1. The list says where to look: at the search. But it does not say which line is wrong.
2. This shop is small. A real one has thousands of lines, and new ones each day.
3. So Nina wants a program that reads all lines. It reads the code, and it does not start it.
4. How can it know a bad line? It has a list of patterns that are often a hole.
5. One pattern is this: a text with words of SQL, and a second piece glued to it.
6. A fixed question with no glued piece does not fit, so the program says nothing.
7. This is a code scan. A linter reads code too, but most of its rules are about style.

### 17. The scan finds two lines

**Picture:** Terminal, typed: bandit -r shop. Then two findings, shortened: >> Issue: [B608:hardcoded_sql_expressions] Possible SQL injection vector ... / Severity: Medium   Confidence: Low / Location: shop/search.py:7:15, and the second one: Severity: Medium   Confidence: Medium / Location: shop/search.py:14:10. At “finding” the first block gets a frame and its name. At “number”, “line”, “damage” the parts B608, 7 and Severity: Medium light up in turn. At the end echo $? -> 1.

1. Nina uses bandit, a free scanner for Python. The option minus r means: all files in this folder.
2. The scan needs less than a second, and it shows two places.
3. Each place is a finding: a line that fits a pattern.
4. The number says which pattern: B six oh eight, a glued question. Then come the file and the line.
5. The word severity says how large the damage can be, if it is a hole. Here, it is medium.
6. The exit code is one, because the scan found something. A pipeline can use this later.
7. A finding is a question to you. The tool does not say: this is a hole.

### 18. Follow the value: the first finding

**Picture:** The browser at the left, the code at the right. The word from the search field travels as a blue dot: search field -> value.get("q") in app.py -> word in search.py -> line 7 -> the database. Each place lights up at its word. No gate stands on this way. At “hole” a red mark on line 7.

1. Which finding is a hole? Nina asks one question: where does the glued piece come from?
2. In the first finding, the piece has the name word. She follows it back through the code.
3. The search gets it from the page, and the page gets it from the search field.
4. There, each stranger can type what he wants.
5. On the full way, no line checks this text, and nothing stops it.
6. So the first finding is a real hole. It is the line that the stranger used.

### 19. Follow the value: the second finding

**Picture:** Editor with lines 11 to 15 of search.py (line 14 marked), and line 3: COLUMNS = {"name": "name", "price": "price"}. A customer value comes from the left: price -> the list -> price goes on (green). Then the strange word -> the list does not know it -> name goes on in its place (green), the strange word falls down. At “alarm” the finding gets the name “false alarm”.

1. In the second finding, the glued piece is a column name. It sorts the tools by name or price.
2. The customer sends a word here too. But the program does not use this word in the question.
3. It looks into a fixed list with two entries. For the word price, the list gives: price.
4. For each word that is not in the list, the program takes: name.
5. So only two pieces are possible, and Nina wrote both of them herself.
6. The pattern fits, but no hole is there. This is a false alarm.

### 20. How sure is the tool?

**Picture:** The two findings as two cards side by side. First card: line 7, Confidence: Low, below it “a real hole” in red. Second card: line 14, Confidence: Medium, below it “a false alarm” in grey. At “sort” a filter “only medium and high” comes, and the first card goes away: red. At “back” it returns.

1. Each finding also has the word confidence. It says how sure the tool is about its pattern.
2. Now look at the two. At the real hole, the confidence is low. At the false alarm, it is medium.
3. Why? At the second one, the tool sees the question directly in the call to the database.
4. At the first one, the question is made one line earlier, so the tool is less sure.
5. It knows only the form of the code. It does not know who can type the word.
6. If Nina reads only the findings with medium, she never sees the hole.
7. So with two findings she reads both, and she follows each value herself.

### 21. First, a red test

**Picture:** Editor with test_search.py: the two old tests grey (test_two_hammers, test_one_drill), then the new one: test_strange_word_finds_nothing, with STRANGE = "hammer' UNION SELECT code, value FROM voucher --". Terminal, typed: python3 -m unittest -> FAIL: test_strange_word_finds_nothing ... / First list contains 5 additional elements. / Ran 3 tests ... / FAILED (failures=1). The FAILED is red.

1. The third question of the list: what do we do about it? Nina begins with a test.
2. The two old tests look for hammer and for drill. So they were green for a year.
3. The new test uses the word of the stranger. No tool has this kind.
4. So the correct answer is an empty list, and the test asks for exactly this.
5. She runs the tests, and the new one is red: it gets five rows and not zero.
6. This is good. Now she knows that the test sees the hole.

### 22. The value goes on its own way

**Picture:** Two ways to the database, one above the other. Above, the old one: one strip with all, one arrow (red border crossed). Below, the new one: the strip SELECT name, price FROM tool WHERE kind = ? goes first; the database gets a small sign “question is complete”. Then, on a second arrow, a closed envelope with the strange word goes to the place of the question mark. At “compares” the envelope is compared with the three rows: hammer, hammer, drill: no, no, no. The name “parameter” comes at “parameter”.

1. How can the shop take each word, also one with a quote mark, and stay safe?
2. The idea: the shop sends two things, the question and the word, and it never glues them.
3. In the question, a question mark keeps an empty place for the word.
4. The database reads the question first. Now it knows all commands, and no new one can come.
5. Then the word comes on its own way, and goes into the empty place.
6. The database only compares it with its rows. Marks and commands in it are normal letters now.
7. Such a value is called a parameter. It is a value for a place that the question left empty.

### 23. The strange word finds nothing

**Picture:** Editor with search.py, the two lines change: question = "SELECT name, price FROM tool WHERE kind = ?" and return db.execute(question, (word,)).fetchall(). Terminal: python3 -m unittest -> Ran 3 tests ... / OK (green). At “again” the second terminal: Ctrl+C, then python3 -m shop.app. Browser: the strange word in the search field, below it “no tools” (green tick). Then carpenter's hammer: “no tools”, and no error.

1. In the code, the repair is two short lines.
2. The question has the question mark in it, and the word stands beside it in the call.
3. Nina runs the tests again: three tests, all green.
4. The shop still runs with the old code, so she starts it again.
5. Then she types the long word of the stranger into the page. The answer is: no tools.
6. The database looked for a tool with this strange kind, and it has none.
7. The harmless word with a quote mark also gives no error now.
8. The test stays in the project. If somebody glues the question again, it is red.

### 24. Write down why it is safe

**Picture:** Terminal: bandit -r shop, now only one finding: Location: shop/search.py:14:10. Editor: above line 12 the comment “# Safe: column comes from COLUMNS above, never from the customer.” comes, and at the end of the line with the question “# nosec B608”. Terminal again: No issues identified. and echo $? -> 0 (green).

1. Nina scans again. The hole is gone, and the false alarm is still there.
2. If it stays, each later scan is red, and soon nobody reads the scans any more.
3. So she writes one sentence above this line: why it is safe.
4. Then she adds a mark for the tool: no sec, and the number of the pattern.
5. The mark is good only for this line and this pattern. All other lines stay under the scan.
6. The next scan finds nothing, and its exit code is zero.
7. Without the reason, the next person cannot know if this line is safe or if somebody was lazy.

### 25. Why does a key lie in the files?

**Picture:** The picture upload: Nailbox -> a store for pictures in AWS (its known sign, a bucket nailbox-pictures). The store asks: who are you? At “access key” a key comes from the file shop/settings.py: KEY_ID = "AKIA••••••••••••••••" and KEY = "••••" (never show signs that look like a real key). Then copies of the project go to three laptops and to GitHub, and each copy has the small key (red). At “shape” the text of the ID comes large: AKIA in blue, then 16 places; below it “4 fixed letters + 16 random signs = 20”. Beside it a normal word: rubber hammer, no match.

1. The builder also looked under the doormat. Where does a key of the shop lie?
2. The pictures of the tools are in a store of AWS. The shop shows an access key to come in.
3. For a quick test, somebody wrote this key into the file with the settings.
4. Now each copy of the project has the key, and each person who reads the file can use it.
5. How can a program find it? A key of AWS has two parts, an ID and a secret.
6. The ID has a fixed shape: A, K, I, A, then sixteen random signs. No normal word is like this.
7. A program that looks for such shapes is a secret scanner.

### 26. The scan finds a key

**Picture:** Terminal, typed: betterleaks fs shop --redact. The finding as in the notes: aws-access-token, line 4, KEY_ID = "REDACTED", shop/settings.py, confidence HIGH, leaks found: 1. At “end” the page of AWS is not drawn as a real page: a flat card “Access key” with two states, Active -> Inactive (green tick). Only then, at “takes”, the lines with the key go out of the editor. Terminal again: no leaks found (green).

1. Nina uses betterleaks, a free scanner for keys. The letters F S mean: look at the files here.
2. The option redact hides the key in the output, so the log does not have a second copy of it.
3. The scan finds one key, in the settings file, in line four.
4. What does she do first? She does not begin with the file.
5. Somebody can have a copy of the key already, and a deleted line does not change this copy.
6. So first she ends the key at AWS. From now on, it opens nothing.
7. Then she takes the key out of the file, and the shop gets a new one from a safe outside.

### 27. What do the tools not see?

**Picture:** First the terminal: curl localhost:8000/office -> 1042 Adam: claw hammer / 1043 Rosa: hand drill. No question for a password: at “nobody” an empty lock, red. Then a table with three rows and two columns, row by row: List of threats: finds “a page with no lock”, does not see “the exact line”. Code scan: finds “a glued question”, does not see “a lock that is not there”. Scan for keys: finds “a key with a known shape”, does not see “BIRCH, MAPLE, OAK: worth money, but normal words”. At “closes” the page /office answers “Sign in first.” with 401 (green).

1. One line of the list is still open: test the office page. Nina asks for it as a stranger.
2. All orders come, and nobody asks her for a password. This is a second hole.
3. Did the code scan see it? No. The code looks normal, and a missing lock has no pattern.
4. Only the list found it, because a person asked: who stands outside?
5. The scan for keys has a limit too. The voucher codes are normal words, so it says nothing.
6. And the list does not know the wrong line. So you need all three.
7. Nina closes this page too. Now it says to a stranger: sign in first.

### 28. The scans join the pipeline

**Picture:** The page of a pull request on GitHub with three checks: tests, code, keys. Beside it the two short jobs of scan.yml: “bandit -r shop” and “betterleaks fs . --redact”. A change with a glued question comes: the check code gets a red cross, “exit code 1”, and the merge is closed. Then the change with a parameter: three green ticks, the merge opens. At “list” a small paper beside the button: “A new door? Write its line.”

1. Today, Nina started the scans by hand. In a month, she will forget them.
2. So she puts both scans into the pipeline, beside the tests. They run for each pull request.
3. A scan that finds something ends with exit code one, so its check is red.
4. With a rule for the main branch, a red check stops the merge.
5. The same glued line from last year cannot come in with a green tick any more.
6. One thing stays with people. No machine writes the list of threats.
7. So the team asks in each review: does this change open a new door?

### 29. When is less enough?

**Picture:** Three cases from top to bottom, each with its answer at the right: a small script on one laptop -> one scan before the first push. A page with no input field and no database -> no list, only the scan for keys. A shop with customers, a database and strangers -> all three, for each change (blue).

1. Do you need all of this for each program? Look at who can send something to it.
2. A small script that only you use has no stranger at its door.
3. One scan before the first push is enough, because a key can still be in it.
4. A web page with no input field and no database needs no long list.
5. But an app where strangers can type, with data of customers behind it, needs all three.
6. There, write the list one time, and add a line for each new door.

### 30. Dos and don’ts

**Picture:** Two columns, each line at its sentence. Do: “Send values as parameters”, “Follow the value of each finding”, “End a leaked key first”. Do not: “Clean the word by hand”, “Switch off a finding with no reason”, “Try this on a shop that is not yours”.

1. Some rules help you with the next hole.
2. Send each value as a parameter, because then it can never become a command.
3. Follow the value of each finding, because the tool knows only the form of the code.
4. End a leaked key first, because a deleted line does not change the copies.
5. Do not take quote marks out of the word yourself, because you will forget one way around.
6. Do not switch off a finding with no reason, because the next person must know why it is safe.
7. And try strange words only on your own app, because on another one it is a crime.

### 31. The long word again, and your turn

**Picture:** nina-office again with the log: “200 /?q=hammer” and below it the long word of the stranger. The page beside it: “no tools”, green. The umbrella of the opening in the rain with its green patch. Then a short list with one line: “one field -> which code? -> which command?” and an empty line for the viewer. At the end four small doors with empty names.

1. The next day, a long search word comes again. It is the same text, from another stranger.
2. The shop looks for a tool with this strange name, and answers: no tools.
3. No voucher code leaves the shop. The word is only a word.
4. The fourth question of the list was: was it enough? For this hole, a green test says yes.
5. Now it is your turn. Take one field of your app where a stranger can type.
6. Follow the text through the code, to the database or to the command that uses it.
7. If you find a plus sign on this way, you know what to do today.
