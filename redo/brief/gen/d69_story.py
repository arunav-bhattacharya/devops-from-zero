"""The script of the film of d69, "300 alarms, one incident". Run: python3 redo/brief/gen/d69_story.py
It writes videos/story/d69/story.json and commands.txt. Each number comes from redo/brief/runs/d69."""
import json, pathlib
F = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d69"
S = []


def step(title, picture, lines, more=None, **k):
    d = {"title": title, **k, "picture": picture, "lines": lines}
    if more: d["more"] = {str(a): b for a, b in more.items()}
    S.append(d)


step("Three hundred alarms in four minutes",
    "Max at his desk in the office at night (max-office), with a phone. The large phone shows the clock 01:40 and a list of alarms of the app “Bookshop”: at “three hundred” a counter runs from 0 to 300, and the lines come fast: “web-17 does not answer”, “web-31 does not answer”, “web-21 does not answer”, “web-14 does not answer”. At “forty minutes” the clock runs to 02:20. Signs: Expected “One incident” (green), Wrong “300 alarms” (red). Behind the scene, at “healthy”: a long row of dominoes that all lie down, in exact steps, each with the name of a server. At “network box” the first piece, far at the back, gets its name “network box rack-7”: red, small and far away. At “late” its small clock says 01:42:32. At the title (“The cure”) one green frame closes around the full row, with the words “one incident”, and the first piece stands large at the front, in green, with its name.",
    ["At twenty to two in the morning, your phone gets three hundred alarms in four minutes.",
     "You read the first twenty, and each one names a different server.",
     "So you look for a fault in the servers, one after the other, for forty minutes.",
     "But all these servers are healthy. One small network box in front of them is dead.",
     "Its own alarm came late, in the middle of all the others.",
     "The cure: put all alarms with the same cause into one group, and call it one incident.",
     "In this video, you do this by hand with ten alarms, and then with a small Python script.",
     "And you count how often the script is wrong."],
    {3: 0.4, 5: 0.6},
    open={"problem": "Three hundred alarms name healthy servers, so for forty minutes nobody looks at the one small network box that is dead.",
          "topic": "Alarm grouping: many alarms with the same cause become one incident",
          "promise": "You group ten alarms by hand, then three hundred with a small script, and you count its mistakes."})

step("One box for twenty-four servers",
    "Max at the left with his phone. At “data centre” a hall from the front with some tall cupboards in a row; at “rack” one of them comes to the front, large, with the sign “rack-7”. In it 24 flat servers, one above the other, with the first names “web-11”, “web-12” and the last one “web-34”. At “cable” thin lines go from the servers to one flat box at the top of the cupboard; at “network box” it gets its name in blue. At “all messages” small letters go from the left through the box to some servers and back. At the last sentence the box turns red with a cross, and the servers keep their green lights, but no letter comes to them.",
    ["This was the night of Max. He is on call: the alarms of an online bookshop come to his phone.",
     "The shop runs on servers: computers that wait for a question and send an answer.",
     "They stand in a data centre, a hall full of computers, in tall cupboards.",
     "One such cupboard is a rack. Rack seven has twenty-four servers of the shop.",
     "From each server, a cable goes to one small box at the top. This is the network box.",
     "All messages to these servers, and all their answers, go through it.",
     "So when the box dies, the servers still run, but nobody can talk to them."],
    {3: 0.4, 4: 0.6, 5: 0.6})

step("Why the important alarm came late",
    "At the left a watch program: a card with an eye and the name “monitoring”. At the right the rack of step 2 with its red box. At “are you there” a question goes from the card to one server; before the fault, an answer comes back, green. At “twenty to two” the clock says 01:40:00 and the box dies: all questions stop at the box. Then two rows on one line of time from 01:40:00 to 01:42:40. Upper row “servers: every 15 seconds”: at “fifteen” 24 small bells come between 01:40:02 and 01:40:17. Lower row “network box: every minute”: at “three missed answers” three crosses at 01:40:32, 01:41:32 and 01:42:32, and only at the third one a bell. At “one hundred and eighty-seven” this bell gets the number 187.",
    ["A program watches the shop. It asks each server again and again: are you there?",
     "When no answer comes, the program sends an alarm. For a server, one missed answer is enough.",
     "It asks the servers every fifteen seconds. So the first twenty-four alarms came almost at once.",
     "It asks the network box only one time in a minute, and it waits for three missed answers.",
     "Each check has its own number. Here it is three, because one lost answer can be chance.",
     "So the alarm of the box came after two and a half minutes.",
     "It was alarm number one hundred and eighty-seven."],
    {3: 0.5, 4: 0.6, 6: 0.6})

step("What is an alarm storm?",
    "One server large, web-17. Around it its checks as small cards, each at its word: “disk report”, “memory report”, “shop program”; each one gets a small bell at “its own alarm”. Then the camera goes back: 24 servers, each with its bells, and at “pages” a phone page of the shop with “/cart” and “/search”, with bells too. A counter runs to 300. At “alarm storm” the name comes in blue over the picture. At “three seconds” a sum on paper: 300 lines x 3 seconds = 15 minutes.",
    ["Only one box is dead. So why did so many alarms come?",
     "The program also asks each server for its disk, its memory and its programs.",
     "No answer comes to any of these questions, and each one sends an alarm of its own.",
     "The pages of the shop need these servers. So the checks of the pages fail too.",
     "One fault makes hundreds of alarms in a few minutes. This is called an alarm storm.",
     "Each alarm in it is true. But with three seconds for a line, a person reads for fifteen minutes."],
    {3: 0.4, 5: 0.8})

step("Each flat calls the caretaker",
    "Soft 3D: a house, open at the front, with flats on some floors, and a cellar with one thick water pipe that goes up to all flats. In a small room on the ground floor the caretaker with a telephone. At “breaks” the pipe in the cellar gets a crack, and water runs out. At “rings” calls come from the flats, one after the other: “Flat 3: no water”, “Flat 9: no water”, then many. At “does not visit” the way up the stairs gets a grey line. At “which pipe” the pipe lights up in blue, from the flats down to the crack. At the last sentence one paper on the desk: “one broken pipe”.",
    ["Think of a house with many flats. In the cellar, a water pipe breaks.",
     "Now the telephone of the caretaker rings. No water in flat three. No water in flat nine.",
     "The caretaker does not visit each flat, because nothing in the flats is broken.",
     "The caretaker asks one question: which pipe goes to all of you?",
     "All these flats get their water from one pipe. So thirty calls are one fault."],
    {4: 0.7}, beat="MAP", shows="House")

step("The call that does not belong",
    "The same house. At “lamp” a call from flat 12: “The lamp on the stairs is dark”; the lamp on the stairs is off. The clock on the wall shows the same minute as the other calls. At “under the broken pipe” the caretaker writes the lamp on the paper “one broken pipe”, and the lamp gets a red sign, because it stays dark. At “knows the pipes” the pipes in the walls of the house light up for a moment. At the last sentence a sheet of paper with a short list stands beside the house.",
    ["In the same minutes, flat twelve calls. The lamp on the stairs is dark.",
     "The time is the same, but the lamp has nothing to do with the pipe.",
     "If the caretaker writes it under the broken pipe, nobody repairs the lamp.",
     "One thing is different for Max. The caretaker knows the pipes of the house.",
     "A script knows only the list that you give it."],
    {3: 0.6}, beat="SHOW", shows="House")

step("What is an incident?",
    "Flat again. At the left the long list of alarms, small lines, no names to read. At the right one empty card. At “cause” the dead network box comes on the card, red; at “all the alarms” many small lines go from the list to the card and lie under the box. At “incident” the card gets its name in blue: “one incident = one cause + all its alarms”. At “repair” a new box, green, comes in the place of the red one, and at “go away” the lines on the card get a tick and get pale, all at one time.",
    ["What does Max want to see in the night? Not the alarms, but the faults behind them.",
     "A cause is the thing that you must repair. An alarm only shows that something is wrong.",
     "One cause, together with all the alarms that it makes: this is an incident.",
     "When you repair the cause, all alarms of its incident go away.",
     "So the repair is also a test: an alarm that stays has a different cause."],
    {2: 0.4, 3: 0.8, 5: 0.5})

step("Seven alarms stayed",
    "The rack with a new box, green, and the counter 300. At “two hundred and ninety-three” the counter falls to 7. The seven lines that stay come large, one block after the other: six lines “mail-1: certificate is too old” to “mail-6: ...” with a paper with a seal, whose end date is over; then “payment check: bank does not answer” with a bank. At “three things” three cards side by side: “network box: 293 alarms”, “certificate: 6 alarms”, “bank: 1 alarm”.",
    ["At twenty past two, Max finds the dead box. Later in the night, a new one is in the rack.",
     "Two hundred and ninety-three alarms go away. So the box was their cause.",
     "But seven alarms stay, and Max did not see them in the storm.",
     "Six come from the servers that send the emails: the certificate is too old.",
     "A certificate is a small file that proves the name of a server, and it has an end date.",
     "The last one comes from the payment check: the bank does not answer.",
     "So in the same four minutes, three different things were broken."],
    {2: 0.5, 4: 0.4, 7: 0.7})

step("Ten alarms on one screen",
    "The black terminal, folder alarm-storm, no branch. The command cat ten.csv, then its ten lines (notes), one after the other. At “time and the text” the comma of the first line gets a blue mark, with “time” over the left part and “text” over the right part. At “CSV” the name comes beside the terminal: “comma-separated values”. Ten lines are the full window here: nothing else stands in it.",
    ["For the next storm, Max wants a script. But first, he does the work by hand.",
     "He takes only ten of the three hundred alarms, so all of them fit on the screen.",
     "Each line is one alarm. It has two parts with a comma between them: the time and the text.",
     "A file in this form is a CSV file. The letters mean comma-separated values.",
     "The first line says: at two seconds after twenty to two, web seventeen does not answer.",
     "Web seventeen is the name of one server in rack seven."],
    {3: 0.6, 4: 0.5})

step("The answers of a person",
    "The ten lines at the left as a table, and an empty column “cause” at the right. The words come into the column one after the other: box, box, box, box, certificate, box, box, bank, certificate, box. Each word has its own calm colour (three colours in all). At “seven” the seven lines of the box light up, then the two of the certificate, then the one of the bank. At “second file” the column moves out of the table and becomes a file of its own, ten-causes.csv. At “must not see” a line stands between this file and the script group.py. At “teacher” a tick and a cross come as small signs beside the file.",
    ["Max writes the true cause beside each line. He knows it from the night.",
     "Seven alarms belong to the box, two to the certificate, and one to the bank.",
     "So the correct result for these ten alarms is three groups.",
     "He saves the causes in a second file. The rules of the script must not see this file.",
     "It is like the paper with the answers of a teacher: if you see it, a good result proves nothing.",
     "The script makes its groups first. Then this file shows which alarms are in the wrong place."],
    {2: 0.7, 4: 0.5})

step("The first rule: near in time",
    "A line of time. Three bells come on it, each at its word: 10:00:00, 10:00:20, 10:05:00. Between the first two “20 seconds”, green; between the second and the third “280 seconds”. At “same group” one frame closes around the first two; at “new group” a second frame comes around the third one. At “sixty” the rule stands over the line, large: “less than 60 seconds after the last one: same group”. At the last sentence a card: “In one minute, each check asks at least one time”. The small note “Example times”.",
    ["Now the rules. What can a script see, when it reads two alarms? First, their times.",
     "One fault makes many alarms, and they come quickly, one after the other.",
     "Take three alarms: one at ten o'clock, one twenty seconds later, and one at five past ten.",
     "The first two are near in time, so they go into the same group.",
     "The third one comes much later, so it starts a new group.",
     "How near? Max sets a limit: less than sixty seconds after the last alarm of the group.",
     "Why sixty? In one minute, each check asks at least one time, so each one can see the fault."],
    {4: 0.4, 5: 0.4, 6: 0.7})

step("Ten alarms, one group",
    "The terminal, empty. typed: python3 group.py ten.csv --by time. Above it, at “forty”, the ten alarms on a line of time from 01:40:02 to 01:42:32, with the largest pause marked: 40 seconds. Then the output, three lines (notes): “10  web-17 does not answer”, “1 group”. The third line “hidden: 3, split: 0, right: 7” comes at “three of them”. The ten dots on the line have the three colours of step 10, and one frame closes around all of them.",
    ["He writes this rule into a small script, group.py, and gives it the ten alarms.",
     "With the option “by”, he names the rules that it uses. Here, it is only the time.",
     "The longest pause between two of these alarms is forty seconds. So no new group begins.",
     "The answer is one group with ten alarms. One line is easy to read.",
     "But Max knows the causes, and three of the ten do not belong to the box.",
     "The last line of the output counts this, in three words. The next steps explain them."],
    {3: 0.5, 4: 0.4, 5: 0.6})

step("What is a hidden alarm?",
    "One frame with the ten lines, and its name at the top: “web-17 does not answer”. Seven lines are calm. The two certificates and the bank stand between them; at “hidden alarm” these three get a red mark and the name. At “lamp” the lamp of step 6 comes small beside them (flat, no house). At “counts” the last line of the terminal comes below, large: “hidden: 3, split: 0, right: 7”, with a red mark on “hidden: 3”. At the last sentence the certificate and the bank stay red while the box in the rack turns green.",
    ["Most alarms in this group come from the box. So a person repairs the box, and nothing more.",
     "The certificates and the bank stand in the same group, but nobody looks for them.",
     "This is a hidden alarm: it stands in a group where most alarms have a different cause.",
     "It is the lamp on the paper of the broken pipe.",
     "The script compares its group with the answers of Max, and counts: three hidden, seven right.",
     "This mistake is dangerous. You repair the box and go home, and the second fault stays."],
    {3: 0.8, 5: 0.5, 6: 0.6})

step("The full night by time",
    "The terminal, empty: wc -l alarms.csv and its line “     300 alarms.csv”. Then typed: python3 group.py --by time, and its three lines (notes). At the right a tall column of 300 thin lines in one frame; seven of them are not in the colour of the rest, and at “seven” they get a red mark. At the last two sentences two bells at the same time on a line, and between them an arrow with the word “caused”, which gets a red cross.",
    ["Now the full night. The tool wc counts the lines of the file alarms.csv: three hundred alarms.",
     "Without a file name, the script reads this file.",
     "It makes one group. From three hundred alarms to one incident, this looks perfect.",
     "But the count says: seven alarms are hidden in it. These are the seven that stayed.",
     "The time shows that two things occurred together.",
     "It does not show that one of them caused the other."],
    {3: 0.4, 4: 0.7, 5: 0.4})

step("The second rule: the same place",
    "At the left the alarm “web-17 does not answer”, large. At “what stands in front” three servers, web-17, web-21, web-30, and a thing in front of them with a question mark. At “list” the editor with places.csv, four lines (notes): web-17,rack-7 / web-21,rack-7 / web-30,rack-7 / mail-1,rack-2, and “...” above and below. At “looks for” the word web-17 goes from the alarm to its line in the list, the line gets a blue mark, and at “place” the word rack-7 comes back and stands under the alarm. The question mark becomes the network box of rack-7.",
    ["The caretaker did not ask for the time. The question was: which pipe goes to all of you?",
     "Max asks the same: what stands in front of all these servers?",
     "The text of an alarm names web seventeen. But it does not say where this server stands.",
     "So Max writes a list, places.csv. Each line has one machine and its rack.",
     "Web seventeen: rack seven. Mail one: rack two.",
     "The script looks for each word of an alarm in this list, and so it finds the place."],
    {2: 0.5, 4: 0.5, 6: 0.7})

step("The same time and the same place",
    "The terminal, empty: python3 group.py ten.csv --by time,place, and its lines (notes): five groups. At the right the ten dots of step 12 go into frames: at “rack seven” five dots in the frame “rack-7”, at “rack two” two dots in the frame “rack-2”; three dots stand alone. At “names rack seven itself” the line “network box rack-7 does not answer” gets a blue mark. At “nothing is hidden” the words “hidden: 0” get green. At the last sentence “5” and “7” stand beside each other with a question mark.",
    ["Now an alarm joins a group only when it is near in time and has the same place.",
     "Four alarms name servers in rack seven, so they go together.",
     "The alarm of the box names rack seven itself, so it joins them.",
     "The two certificates come from mail servers in rack two, and they get a group of their own.",
     "The bank has no rack, so it stands alone. Nothing is hidden, and nobody can miss the second fault.",
     "But the group of the box has five alarms, and Max found seven. Where are the other two?"],
    {1: 0.4, 3: 0.4, 5: 0.6, 6: 0.5})

step("What is a split alarm?",
    "Two lines large: “page check: /cart does not answer” and “page check: /search does not answer”. At “opens one page” a phone page of the shop with the address /cart. At “no server” the list places.csv comes at the right, and the words go through it and find nothing (dashed, grey). At “split alarm” the frame rack-7 stands at the left, and the two lines stand outside, with a yellow mark and the name. At the last two sentences two cards: “hidden: a fault that nobody sees” (red) and “split: one more line to read” (yellow).",
    ["Two alarms say: page check, slash cart does not answer, and slash search does not answer.",
     "A page check opens one page of the shop, as a customer does. These names are addresses of pages.",
     "The text names no server. So the script finds no place, and each of the two stays alone.",
     "This is a split alarm: it has the same cause as a group, but it stands outside.",
     "A split alarm costs you time, because you read one more line. But it hides nothing.",
     "So a hidden alarm is the worse mistake."],
    {3: 0.4, 4: 0.8, 5: 0.5})

step("The full night by time and place",
    "The terminal, empty: python3 group.py --by time,place, and its nine lines (notes); the command stands alone above them. At “two hundred and seventy-two” and “six” the first two numbers get a blue mark. At “zero” the words “hidden: 0” get green, at “twenty-one” the words “split: 21” get yellow. At the right the column of 300 lines falls into one large block, one small block and 22 single lines.",
    ["The same two rules for the full night. The script makes twenty-four groups.",
     "The first group has two hundred and seventy-two alarms, all from rack seven.",
     "The certificates are a group of six. Zero alarms are hidden.",
     "But twenty-one alarms are split. Most of them are page checks, and each one is a line of its own.",
     "Twenty-four groups are better than three hundred lines. Can a third rule join the page checks?"],
    {2: 0.5, 3: 0.4, 4: 0.6})

step("The third rule: equal words",
    "The two page checks one above the other, each word in a small card: page, check, /cart, does, not, answer and page, check, /search, does, not, answer. At “five” the five equal pairs get joined by short lines, and the counter “in both: 5” comes. At “seven” all different words go into one row: page, check, /cart, /search, does, not, answer, with “all words: 7”. At “divided” the fraction 5 / 7 = 0.71. At “likeness” the name comes in blue. At the last sentence a scale from 0 (“no word in both”) to 1 (“the same words”) with the needle at 0.71.",
    ["The page checks have no place, but their texts look almost the same. How can a script see this?",
     "It counts words. Take the two texts with slash cart and slash search.",
     "Five words stand in both texts: page, check, does, not, answer.",
     "Together, the two texts have seven different words.",
     "Five divided by seven is about zero point seven. Max calls this number the likeness.",
     "Zero means that no word is in both. One means that all words are."],
    {3: 0.6, 4: 0.6, 5: 0.8})

step("Is one half enough?",
    "The same picture with one page check and the alarm of the bank: page, check, /cart, does, not, answer and payment, check, bank, does, not, answer. At “four” four pairs get joined: check, does, not, answer. At “eight” the row of all words: 8. The fraction 4 / 8 = 0.5. Then the scale of step 19 with two needles: 0.71 (“page check”) and 0.5 (“bank”). At “limit” a line on the scale at 0.5, and at “higher” the line moves to 0.6, between the two needles.",
    ["Now compare a page check with the alarm of the bank: payment check, bank does not answer.",
     "Four words are in both: check, does, not, answer. All together, there are eight words.",
     "Four divided by eight is one half. The texts are similar, but the causes are different.",
     "The script needs a limit: how similar must an alarm be to one alarm of a group, to join it?",
     "Is one half enough, or must the limit be higher? Max tries both, and counts."],
    {2: 0.6, 3: 0.6, 4: 0.4})

step("Two limits, two results",
    "The terminal, empty: python3 group.py --by time,place,words --like 0.5 and its lines (notes): 4 groups, hidden: 1, split: 21. At “bank” a page of the group of 21 opens at the right: twenty page checks, and between them the bank with a red mark. Then the old lines go away, and typed: python3 group.py --by time,place,words --like 0.6, with its lines: 5 groups, hidden: 0. At “alone again” the line “1  payment check: bank does not answer” gets a green mark. At “too few orders” the last single line gets a mark, and a card says why the box is its cause: no page, no order.",
    ["The script uses this rule only for an alarm with no place. First, the limit is one half.",
     "Now the night has four groups. But one alarm is hidden: the bank stands with the page checks.",
     "With the limit zero point six, the bank stands alone again, and nobody can miss it.",
     "These are five groups, and nothing is hidden.",
     "Twenty-one alarms are still split, so not in the group of the box: the page checks and one more.",
     "This one says: too few orders. Customers cannot buy, because the pages do not open.",
     "Max accepts this. He reads five lines in place of three hundred, and each fault has its line."],
    {2: 0.7, 4: 0.5, 5: 0.4, 7: 0.5})

step("Which alarm do you read first?",
    "The large group opens: 272 thin lines from top to bottom, with the times 01:40:02 at the top and 01:43:57 at the bottom. At “first in time” the top line “web-17 does not answer” gets a grey mark, and beside it Max with many healthy servers. At “names the place itself” the word rack-7 runs down the list and stops at line 187 of the night: “01:42:32 network box rack-7 does not answer”. At “first line” this line goes up and stands over the group, large, green. At “guess” a small sign at it: “look here first”.",
    ["The first group has two hundred and seventy-two alarms. Which one does the script show?",
     "The first in time says: web seventeen does not answer. This one sent Max to the wrong place.",
     "A fault of the place explains all its servers. So the script looks for an alarm that names it.",
     "It finds one: network box rack seven does not answer.",
     "In the storm, this was number one hundred and eighty-seven. Now it is the first line.",
     "It is a good guess, not a proof. Max must still look at the box."],
    {3: 0.6, 5: 0.6, 6: 0.4})

step("A test with a different night",
    "At the left the first night as a sheet with the name alarms.csv, and the three rules as three small cards above it; at “made the rules” lines go from the sheet to the cards. At “second night” a new sheet, night2.csv, with “96 alarms”. At “name server” a rack-like machine dns-1 in the middle, and machines in six racks around it that ask it: “orders?”, “prices?”. At “no address” dns-1 is red, and all questions end there. At “broken disk” one machine in rack-4, app-9, gets a disk with a red cross.",
    ["Is the script good now? Max made the rules and the limit with this one night.",
     "So the good result is no surprise. It is a test where he knew the questions before.",
     "He takes the alarms of a second night, which he did not use for the rules: ninety-six alarms.",
     "In that night, the name server was dead. This machine gives the address for each name.",
     "The machines in six racks ask it. Without it, no program finds another one.",
     "And in the same minutes, one server had a broken disk."],
    {1: 0.4, 3: 0.5, 5: 0.5})

step("The rules do not fit each fault",
    "The terminal, empty: python3 group.py night2.csv --by time,place,words, and its eight lines (notes). At “six groups” six frames, one for each rack, all with the same colour inside; at “one fault” a line joins them to dns-1. At “largest” the frame of rack-4 lights up, and at “hidden” the two alarms of app-9 in it get a red mark. At “seventy-six” the number of the split alarms comes. At “eighteen” the words “right: 18” get a red mark, with “of 96”. At “not in one rack” the list places.csv comes, and beside it the empty line “who needs whom?”. At the last sentence a card with two rows: “fault of a rack: good”, “fault of a shared service: bad”.",
    ["The script makes six groups, one for each rack. But the name server was one fault, not six.",
     "The largest group counts as the main one. Two alarms in it are hidden: the broken disk.",
     "The seventy-six in the other groups are split. So only eighteen of the ninety-six are right.",
     "Why? The rule asks which rack is broken, and this fault was not in one rack.",
     "These machines all need the name server, and the list of Max does not say this.",
     "Max writes this result down too. Now the team knows when it can trust the script, and when not."],
    {2: 0.6, 3: 0.5, 5: 0.6})

step("What is AIOps?",
    "At the left many signals come in lines: bells (alarms), a small line chart (numbers), a log line. They are too many, and they run past Max. In the middle a card “program”: at “pattern” it puts them into three groups. At “AIOps” the name comes in blue over the card, and its two parts come below: “AI: artificial intelligence”, “Ops: operations, the work that keeps a live system healthy”. At “learned” a small model sign, at “count” the fraction 5 / 7. At “decides” an arrow goes from the card to Max, and from Max to the rack. A second arrow from the card directly to the rack gets a grey line through it.",
    ["A live system sends more signals than a person can read, also on a good day.",
     "Signals are alarms, numbers and log lines.",
     "So a program looks for the pattern: what belongs together, and what is not normal?",
     "The script of Max does this, and the name for it is AIOps: artificial intelligence for operations.",
     "Operations is the work that keeps a live system healthy.",
     "Some tools use a model that learned from many old nights. Others count, as this script does.",
     "AIOps does not mean that the program is right. It shows a pattern, and a person decides."],
    {3: 0.5, 4: 0.8, 7: 0.7})

step("When is a simpler thing enough?",
    "Three cases from top to bottom, each with its answer at the right. “10 alarms in a night”: a person reads them, green. “Each alarm has a label for its rack”: at “label” a bell with “rack=rack-7”, then the sign of Alertmanager and one envelope “rack-7: 272 alarms”; at “mute” the bells of the servers get grey while the bell of the box rings. “Many tools, many teams”: a finished product as an empty window with three words: time, place, words. At the last sentence two questions under it: “How many hidden?”, “How many split?”.",
    ["With ten alarms in a night, read all of them. You need no script.",
     "Alertmanager sends the messages. It can group alarms by a label: a name and a value on the alarm.",
     "So if each alarm has a label with its rack, this is enough for the second rule.",
     "It can also mute: while the box has an alarm, the alarms of its servers send no new message.",
     "With many tools and many teams, a finished product helps. It uses the same ideas.",
     "Ask it the two questions of Max: how many alarms are hidden, and how many are split?"],
    {3: 0.5, 4: 0.5, 6: 0.5})

step("Dos and don’ts",
    "Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “Write the true causes of one night”, “Count the hidden alarms first”, “Keep the list of places new”. Do not: “Delete an alarm in a group”, “Test only with your own night”, “Take time alone as proof”. Each line comes at its sentence.",
    ["Some rules help you with each storm.",
     "Write the true causes of one night by hand. Without them, you cannot count a mistake.",
     "Count the hidden alarms first, because a hidden alarm can be a second fault.",
     "Keep the list of places up to date. An old list puts a server that moved into the wrong group.",
     "Do not delete an alarm because it is in a group. You need it when the group is wrong.",
     "Do not test the rules only with the night that you made them for: they fit it already.",
     "Do not say that one thing caused another, only because both came at the same time."],
    {4: 0.4})

step("The night again, and your turn",
    "Max at his desk again, 01:40. The phone, now with groups. At “after two and a half minutes” the clock says 01:42, and the first line, large and green, is “network box rack-7 does not answer”, with no number yet. At “own lines” the clock says 01:44, the first line gets its number 272, and the next lines come: “page check: /login does not answer” 20, “mail-1: certificate is too old” 6, “payment check: bank does not answer” 1, “too few orders in the last minute” 1. Then the row of dominoes of the opening in its green frame, small. Below, two steps for the viewer: “1. Take the busiest ten minutes of your alarms” and “2. Write the place behind each one”.",
    ["At twenty to two, the storm comes again. Now the script groups each alarm of Max as it comes.",
     "After two and a half minutes, the first line on his phone names the network box.",
     "So Max looks at one box, and not at twenty-four healthy servers.",
     "And the certificate and the bank have their own lines, so nobody forgets them.",
     "Now it is your turn. Take the busiest ten minutes of your alarms.",
     "Write the place behind each alarm. How many different places are left?",
     "If one place comes again and again, look there first."],
    {2: 0.6, 4: 0.6})

STORY = {
    "slug": "d69-concept", "lesson": "d69", "title": "300 alarms, one incident",
    "claim": "Many alarms at the same time often have one cause. Group them, and count how often your groups are wrong.",
    "idea": "Max is on call for the bookshop. Three hundred alarms come in four minutes, and he looks at healthy servers for forty minutes, because the alarm of the dead network box is number 187. A caretaker with a broken water pipe shows the question one time, in steps 5 and 6: which pipe goes to all of you? After that, the story is only the work of Max: ten alarms by hand, three rules in a small script, the same rules for the full night, and the count of their mistakes. A second night shows where the rules fail.",
    "map": [["An alarm", "A call from one flat"], ["The place: rack-7", "The pipe that goes to all these flats"], ["The dead network box", "The crack in the pipe in the cellar"],
            ["An alarm with a different cause", "In the same minute, one flat calls about a dark lamp"], ["A hidden alarm", "The lamp on the paper of the broken pipe, so nobody repairs it"]],
    "limits": [
        "The caretaker knows the pipes of the house. The script knows only the list of places that a person writes, and an old list gives wrong groups. Step 6 says this.",
        "The bookshop, its racks, the two nights and all alarms are invented. The script labs/alarm-storm/make_alarms.py makes them, so the true causes are known. The faults and the texts are our choice, so the good result of the first night is partly built in. Steps 23 and 24 show a night where the rules fail.",
        "Each terminal line comes from a real run (redo/brief/runs/d69). With 60 other sets of times, the numbers of hidden and split alarms were the same.",
        "In this lesson, an incident is one cause with all its alarms. In many companies, the word means each event that disturbs the customers. The page says this.",
        "“Hidden” and “split” are names of this lesson. “Likeness” is the Jaccard index of the two sets of words. The page says this.",
        "Three seconds for each line is an example. The checks every fifteen seconds and every minute are the settings of the story.",
        "The script reads the night after it is over. The last step shows the same rules during the night."],
    "poster": "1.96", "fine": ["missing", "nothing", "morning", "during", "monitoring", "grouping"],
    "say": {"CSV": "C S V", "alarms.csv": "alarms dot C S V", "places.csv": "places dot C S V", "group.py": "group dot P Y", "wc": "W C", "AIOps": "A I ops"},
    "view": {"open": [1], "analogy": [5, 6], "back": [7, 13, 15], "job": [14, 21], "where": [2, 3, 8, 25, 26], "when": [26], "dos": [27],
             "hard": {"the important alarm comes late": [2, 3], "one cause, many alarms": [4, 7, 8], "the same time is no proof": [11, 12, 14], "two kinds of mistakes": [13, 17], "a place that the text does not name": [15, 16],
                      "a number for equal texts": [19, 20, 21], "a good result on one night is no proof": [23, 24]}},
    "steps": S}
# a long command stands in two lines, because the picture stands beside the terminal
CMDS = ["cat ten.csv", "python3 group.py ten.csv \\\n    --by time", "wc -l alarms.csv", "python3 group.py --by time", "python3 group.py ten.csv \\\n    --by time,place", "python3 group.py \\\n    --by time,place",
        "python3 group.py \\\n    --by time,place,words --like 0.5", "python3 group.py \\\n    --by time,place,words --like 0.6", "python3 group.py night2.csv \\\n    --by time,place,words"]
F.mkdir(parents=True, exist_ok=True)
(F / "story.json").write_text(json.dumps(STORY, indent=1, ensure_ascii=False) + "\n")
(F / "commands.txt").write_text("\n\n".join(CMDS) + "\n")
print(len(S), "steps")
