"""The script of the film d54. Run: python3 redo/brief/gen/d54_story.py   writes videos/story/d54/story.json and commands.txt.
The numbers come from redo/brief/runs/d54. The lab is labs/campus-logs."""
import json, pathlib
OUT = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d54"
S = []


def cut(l):
    """A caption has one line: 98 characters and 20 words at most. A longer one breaks between two sentences, near its middle."""
    if len(l) <= 98 and len(l.split()) <= 20: return [l]
    at = [i for i in range(len(l)) if l[i - 2:i] in (". ", "? ")]
    if not at: return [l]
    i = min(at, key=lambda q: abs(q - len(l) / 2))
    return cut(l[:i].strip()) + cut(l[i:])


def step(title, picture, *lines, more=None, **k):
    lines = [c for l in lines for c in cut(l)]
    d = {"title": title, **k, "picture": picture, "lines": list(lines)}
    if more: d["more"] = {str(a): b for a, b in more.items()}
    S.append(d)


ERR = "ConnectionError: Error -2 connecting to store:6379. Name or service not known."

step("Two clocks that do not agree",
     "David (cu8-campus) on the steps of the university, with his phone. The clock of the phone says 17:50. On the phone the page “Campus, homework”: the file “essay.pdf”, a button “Hand in”. At “error” the page says “error, try again” in red. At “At six” a row “closes at 18:00”; the clock runs to 18:00, and the button gets grey. Signs: Expected “Work handed in” (green), Wrong “Too late” (red). At “graph” the panel comes in: two rulers, one above the other, with exact lines. On the upper ruler a small graph, flat and then up, with the name “homework” and a mark at 17:15. On the lower ruler small log lines, with the name “7b96c1d0e2f4” and a mark at 16:15. The two marks do not stand under each other; at “one hour behind” the gap between them gets red. At “finds nothing” a grey dashed line goes down from 17:15 and meets no line. At “The cure” the lower ruler moves until its mark stands under the upper one: both rulers say “homework” and 17:15 now, and one green line goes from the graph to one log line, “no connection to the store”.",
     "It is ten to six in the evening. David hands in his work, and the page says: error, try again.",
     "At six, the hand-in closes. He is too late, with work that was ready.",
     "The graph of the team shows errors since a quarter past five. But a graph does not say why.",
     "The reason stands in a log, in another program. There, the app has another name.",
     "And the clock is one hour behind. So the team searches at the wrong hour, and finds nothing.",
     "The cure: the same name and the same clock on both sides. Then one line gives the reason.",
     "In this video, you put the logs beside the graphs with Loki, search them, and make one alarm.",
     open={"problem": "The graph shows errors since 17:15. The reason stands in a log, with another name for the app and another clock. So nobody finds it before six.",
           "topic": "Logs beside the graphs with Loki",
           "promise": "You bring the log lines of all containers to one place, find the reason for a point in the graph, and make one alarm from log lines."})

step("What does a graph not say?",
     "The next morning. Alice (cast.js) at her desk with a laptop, small at the left. In the middle three small pages, one after the other, each with the button “Hand in”: the first two get a green tick, the third one a red cross, each at its sentence. Below them two rows with a name each. Upper row “graph”: a counter of failed requests that says 0, 0, and at “goes up by one” 1; a small line goes up. Lower row “log”: at “wrote a line” three lines come, one under each page: “17:14  handed in  201”, “17:14  handed in  201”, “17:15  error  503  no connection to the store”. At “log line” the word in blue at the lower row. At the last two sentences: beside the upper row “something is wrong, since 17:15”, beside the lower row “why”. Small note “Example lines”.",
     "The next morning, Alice wants to know what happened. She builds the site of the campus.",
     "What does this graph count? Take three students who hand in their work.",
     "For the first two, all is good. The third one gets an error, so the graph goes up by one.",
     "But one what? The graph keeps only the number. It does not keep a reason.",
     "The program also wrote a line for each of the three: the time and the result. The third line has the error too: no connection to the store, the database with the work.",
     "Such a line about one event is a log line. All of them together are the log.",
     "So the graph says that something is wrong, and since when. The log line can say why.")

step("One app with two names",
     "Flat. A server as a rack, large. In it three shipping containers. At “prints” small lines come out of the middle one and go into a file below it. At “number” the file gets its name: “7b96c1d0e2f4…-json.log”, and the two others get “c03f…” and “a81e…”. At “homework” the graph of the evening comes at the right with its name “homework”. At “settings of Prometheus” a small sheet prometheus.yml with the line “service: homework”, and a thin line from it to the graph. At “neither of the two” the container itself gets a question mark: “who am I?”; one of its lines lights up, and no name stands in it. At “translate” a small table with two columns comes: 7b96c1d0e2f4 | homework. At “new number” the container goes away, and a new one comes with “52e8…”; the row of the table is grey.",
     "Why was this line so hard to find? The first problem is the name.",
     "On the server, each program runs in a container. Docker, which runs them, writes down all that they print.",
     "It keeps one file for each container. The name of the file is the number of the container.",
     "In the graph, the same program has the name homework. This name stands in the settings of Prometheus, the program that keeps the numbers.",
     "The program itself knows neither of the two. So no name stands in its lines.",
     "Docker can translate: it knows which container has which number.",
     "But each new version of the app is a new container, and it has a new number.")

step("What is world time?",
     "Two friends on the telephone, side by side, each one with a round clock above: left “London”, right “Paris”. A line of the call between them. At “quarter past four” the left clock shows 16:15, at “quarter past five” the right one 17:15. At “the same moment” one blue line goes through both clocks. At “time zone” the word in blue over the two clocks. At “autumn” the right clock turns back from 03:00 to 02:00, and “02:30” stands there two times. At “never jumps” a third clock comes in the middle, calm: “UTC, world time”, 16:15. At “one hour ahead” the building of the university with the clock 17:15 stands beside the UTC clock, and “+1 hour” between the two. At the last sentence the log line of the evening: “16:15” gets a mark, and “17:15 here” beside it. Small note: “in winter”.",
     "The second problem is the clock. Think of two friends on the telephone, in the winter.",
     "In London, it is a quarter past four. In Paris, it is a quarter past five. It is the same moment.",
     "Each place has the clock of its time zone. So one moment has many clock times.",
     "And in autumn, the clock in Paris goes back. Then half past two comes two times in one night.",
     "Programs need one clock that is the same everywhere and never goes back: UTC, the world time.",
     "In the winter, the university of David is one hour ahead of it.",
     "So the log says a quarter past four, and it means a quarter past five here.")

step("Three lines, and nobody finds them",
     "The two rulers of the opening, larger, with no person. Upper ruler (graph): one line “homework  17:15  9 of 10 requests fail”. Lower ruler (file 7b96c1d0e2f4): two lines “16:14  /hand-in  201” and “16:15  /hand-in  503  ConnectionError: … store”. Each line comes at its sentence. Above, a clock: 17:40. At “the word homework” a search field with “homework” goes over the lower lines, and “0 lines” comes in red. At “seventeen fifteen” the field says “17:15”, and again “0 lines”. At “sixteen forty” a mark “now” stands on the lower ruler at 16:40, and the place after it is empty and dashed. At “the right line” the second line of the file gets a yellow mark: it was there all the time. At the last sentence the two rulers get a calm tick each, and only the gap between them is red.",
     "Put three lines side by side. One comes from the graph: homework, seventeen fifteen, errors.",
     "Two come from the file of Docker: sixteen fourteen, good. Sixteen fifteen, no connection to the store.",
     "At twenty to six, the team searches this file for the word homework, and finds no line.",
     "Then it searches for seventeen fifteen. Again no line, because this file has only sixteen forty now.",
     "But the right line was there all the time.",
     "Each program was right alone. The gap shows only when somebody must read both, and this was the first time.")

step("One name and one clock",
     "A sheet of paper, large, in the middle. At “sign” one log line comes on it, and a small tag hangs on its left end: “homework”; the same tag hangs at the graph above. At “label” the word in blue, and the tag gets its full text: service = homework. At “the clock of the reader” two clocks turn to 17:15 at the same moment. At the last two sentences three empty places come on the paper, with a number each: “1 one place for all lines”, “2 somebody who puts the label on”, “3 one page for both”.",
     "What must change? The program and the graph can stay as they are.",
     "But each log line needs a small sign with the name that the graph uses.",
     "Prometheus has such signs already. Each one is a label: a word and its value. Here: service, homework.",
     "And one page must show both sides, with the clock of the reader.",
     "So Alice needs three things. One: a place for all log lines.",
     "Two: somebody who puts the label on each line. Three: a page that shows the graph and the lines.")

step("Signs on the shelves",
     "Soft 3D: a library hall with four long shelves full of books, a person at the entrance (no name). At “bridge” a paper in the hand: “the old bridge”. At “thousands of books” all shelves light up for a moment. At “sign” a sign hangs at the end of each shelf: “Animals”, “My city”, “Music”, “Ships”; “My city” gets a blue light. At “walks” the person goes to this shelf. At “reads” one book after the other opens, and at “bridge” (sentence 4) one page gets a green mark. At “no sign on each page” one page is large for a moment, with no sign on it.",
     "Think of a library. You look for a sentence about the old bridge in your city.",
     "The library has thousands of books, and you cannot read them all.",
     "But at the end of each shelf hangs a sign. You walk to the shelf with the sign: my city.",
     "There you open the books, one after the other, until you find the word bridge.",
     "Nobody made a sign for each page. The few signs on the shelves are enough.")

step("The shelf of a log line",
     "The same hall, small and calm, at the left. At the right flat pairs come, one below the other: “page → log line”, “sign on the shelf → label”. At “brings the new books” a person with a trolley comes into the hall, and “a small helper program” stands beside it. At “do not know the shelf” the sign at the shelf is covered, and the light goes over all shelves, one after the other; “read everything” in yellow. At “one thing is different” the hall gets pale, and a counter runs: “10 new lines each second”; at the last sentence a shelf is read in one flash.",
     "Our place for the log lines works in the same way. The lines are the pages, and the label is the sign.",
     "Somebody brings the new books each day and puts them on the right shelf. We need such a helper too.",
     "And if you do not know the shelf? Then you must read the full library. This is the price of few signs.",
     "One thing is different. A library does not get ten new pages each second.",
     "And no person reads a full shelf in a second. A computer can do this.")

step("What is Loki?",
     "Flat. At the left the three containers with their names below: courses, library, homework. At “ten lines” the clock says “1 second”, and ten small lines come out: six, three, one, each at its word, with one colour for each service. In the middle three shelves (flat, long boxes) with the tags “courses”, “library”, “homework”. At “puts each line” the lines go onto their shelves: 6, 3, 1. At “order of time” the next line comes at the right end of a shelf. At “Loki” its sign and its name over the three shelves, in blue. At the last sentence a frame of a container goes around the shelves, and an arrow “other programs send lines” points at it from the left.",
     "How does such a place for lines work? In one second, the campus writes ten log lines.",
     "Six come from the courses, three from the library, and one from the homework.",
     "A program reads the label of each line, and puts the line on the shelf with this label.",
     "On each shelf, a new line goes to the end. So the lines stay in the order of time.",
     "This program is Loki. It keeps log lines, sorted by their labels.",
     "It runs in a container of its own, and it waits until another program sends it lines.")

step("What is a stream?",
     "The three shelves of the step before. At “one label” the tag of each shelf in full: {service=\"courses\"}, {service=\"library\"}, {service=\"homework\"}. At “a second label” an example comes, marked “Example”: each service runs two times, “live” and “test”. At “six shelves” the three shelves split into six, with two tags each, for example {service=\"homework\", system=\"test\"}. At “stream” the word in blue, and one shelf gets a frame. At “multiply” the sum 3 × 2 = 6. At the last sentence the example goes away, and the three shelves are back.",
     "What makes a shelf? Here, each line has one label, service, with three values. So Loki has three shelves.",
     "Now add a second label. For example, each service runs two times: live for the students, and in a test.",
     "Loki must keep live and test apart. So three services and two systems need six shelves.",
     "All lines with exactly the same labels are called one stream.",
     "The values of the labels multiply, as they do for the rows of numbers in Prometheus.",
     "Alice needs only the label service. So her three services give three streams.")

step("What can Loki find?",
     "The three shelves with the ten lines of one second. At the top the question on a sheet: “homework, error”. At “short list” a small list with three rows at the left: courses, library, homework; at “at once” the row homework gets blue, and the shelf homework lights up; the two others get pale. At “no list” a second, empty sheet with a grey dashed frame: “where is the word error?”. At “reads” a light goes along the shelf homework, line by line, and at “keeps” one line stays bright. At “one line, and not ten” two counters: “read: 1”, “not read: 9”. At the last sentence two words, large: “label: find” and “text: read”.",
     "Alice asks for the lines of homework with the word error. Loki does this in two steps.",
     "First the label. Loki has a short list of its streams, only three rows. So it finds homework at once.",
     "Then the word. Loki has no list that says in which line the word error stands.",
     "So it reads each line of this stream, and keeps the ones with the word.",
     "In our second, it reads one line, and not ten. The nine others stay on their shelves.",
     "So remember: Loki finds by the label, and it reads the text.")

step("What does this save, and what does it cost?",
     "Two halves with one line between them. Left, title “when a line comes”. One log line, large: time, path, status, ms, with four values marked at “four values”. Below it, at “a list with each value”, a long list grows: four rows for the first line, then very fast; at “forty” the counter says “40 rows each second”. This list is grey, with the words “another kind of program”. At “no such list” the shelf of Loki stands beside it, and the line goes only to its end. Right, title “when a question comes”. At “thirty-six hundred” the sum: 1 line × 3,600 seconds = 3,600 lines, with a short bar; at “eight hundred and sixty-four thousand” 10 lines × 86,400 seconds = 864,000 lines, with a bar that goes over the full width and further. At the last sentence a green tick at the short bar and a yellow mark at the long one.",
     "Another kind of program writes a list with each value of each line. Then it finds each word at once.",
     "But such a list is work. Each line has four values: the time, the page, the result, and how long it took.",
     "Ten lines each second make forty new rows in the list, each second, all day.",
     "Loki does not write this list. So it needs less memory and less disk.",
     "It pays later, when somebody asks. One hour of homework has three thousand six hundred lines to read.",
     "One full day of all services has eight hundred and sixty-four thousand.",
     "So a question with a label and a short time is cheap. Without them, Loki must read everything.")

step("Is the number of a student a good label?",
     "Alice, and beside her a tag with student = 1042 (blue, with a question mark). Then two halves. Left “the number in the line”: one long shelf with many lines on it, and the counter at “one stream”: 1,000 lines, 1 stream, green tick. Right “the number as a label”: shelves come one after the other, each one with one line and its own tag student=1, student=2, student=3 …; at “one thousand streams” the counter says 1,000 lines, 1,000 streams, red. At “a shelf for each page” the picture goes back until the shelves are tiny. At “says no” the answer of Loki in a terminal frame: error 429: maximum active stream limit exceeded … At the last sentence the tag 1042 goes from the shelf into the line, green.",
     "Alice has an idea. If the number of the student is a label, then each student has a shelf.",
     "She tries it with one thousand invented students, and one line for each.",
     "With the number in the line, she gets one stream with one thousand lines.",
     "With the number as a label, she gets one thousand streams with one line in each.",
     "This is a library with a shelf for each page. The list of the shelves is as long as the text.",
     "Each stream needs a place in the memory.",
     "So Loki permits only five thousand. With six thousand students, it says no: too many streams.",
     "So the number stays in the line. Loki can read it there, as you will see soon.")

step("What is Alloy?",
     "From the left to the right on one line: the container homework, Docker with its file 1c73f0e27b5b…, a gap, Loki with its shelves. At “nobody brings” a line stops at the gap, grey. At “helper” the sign of Alloy comes into the gap, and at “Alloy” its name in blue. At “which containers” a question goes from Alloy to Docker, and three names come back. At “each new line” lines go from Docker to Alloy; at “puts the label on” each line gets its tag “homework” there; at “sends” it goes to the shelf of Loki. At “stops” Alloy gets dark, and the container goes on with a green light; new lines collect in the file of Docker. At “goes on” Alloy is back, and the waiting lines go to Loki in one row.",
     "Loki waits for lines. But the programs send nothing. They only print, and Docker writes it down.",
     "So Alice needs the helper who brings the lines. It is called Alloy, and it is a collector.",
     "Alloy asks Docker: which containers run here? Then it reads each new line that they print.",
     "It puts the label on the line, and sends it to Loki. This takes about a second.",
     "The programs do not know Alloy. If it stops, the students can still hand in their work.",
     "Docker keeps the lines in this time. When Alloy is back, it goes on where it stopped.")

step("Where does the label come from?",
     "The editor with loki/config.alloy, only block 2 (the lines of the notes). Above it the container 1c73f0e27b5b with a question mark (the number on the laptop of Alice). At “file of Compose” a small sheet compose.yaml with the names courses:, library:, homework:. At “writes this name” the name homework goes from the sheet onto the container as a small plate “com.docker.compose.service = homework”. At “first line” source_labels gets a mark, and a line goes from the plate to it. At “second line” target_label = \"service\" gets a mark. At “same word” the line “service: homework” of prometheus.yml comes beside it, and the two words service get the same green mark. At “new version” the container changes its number to 138332b000e8, the plate stays, and the shelf of Loki is the same.",
     "How does Alloy know that this container is homework? The number does not say it.",
     "Alice starts the campus with Docker Compose. In its file, each service has a name.",
     "When Compose makes a container, it writes this name on it. So Alloy can read it there.",
     "In the file of Alloy, the first line says: take the name that Compose wrote.",
     "The second line says: write it into the label service. This word is a choice of Alice.",
     "It must be the same word as in the settings of Prometheus. Now both sides have one name.",
     "A new version gets a new number, but it keeps the name. So its lines go to the same shelf.")

step("Alice adds the two new programs",
     "The terminal, folder campus-logs. Above it at the left six small containers with their names: courses, library, homework, store, prometheus, grafana. At “store” a small database lights up. At “second file” two sheets: compose.yaml and compose.loki.yaml; at “adds” the second one lies on the first one. Typed: docker compose -f compose.yaml \\ -f compose.loki.yaml up -d --wait (two lines). Its last line (notes). Two new containers come at the right, with their signs: loki, alloy, and at “plays a phone” a third, small one: messages. At “ready” the command curl localhost:3100/ready and its answer ready, with a green tick.",
     "Alice has the campus on her laptop: three services, Prometheus and Grafana. A script plays the students.",
     "The laptop also has the store, the small database with the work of the students.",
     "A second file has the new programs: Loki, Alloy, and a small script that plays a phone.",
     "Compose can read two files. The option f names a file, and the second one adds its parts to the first.",
     "She starts all of them with one command.",
     "Then she asks Loki on port thirty-one hundred if it is ready. It is.")

step("One page, one clock",
     "At the left Grafana with its sign, a line to Prometheus (it exists already) and at “address” a new line to Loki; the small sheet grafana/loki.yaml with name: Loki, type: loki, url: http://loki:3100. Then the clocks. At “counts the seconds” a long line of time that begins at 1970; the moment of the fault is one point on it, with the number 1798449310. At “Both” the graph point of Prometheus and the log line of Loki hang on this same point. At “clock of the reader” Grafana turns the number into “10:15” for a laptop with “Paris”; at “London” a second laptop shows “09:15”. At the last sentence the log line comes large: at the left, outside, “10:15:10”, and inside its text “09:15:10Z”; the two get the same thin blue line.",
     "Grafana draws the graphs, and it asks Prometheus for the numbers. It can also ask Loki.",
     "For this, it needs one more data source: a name, the kind of program, and the address.",
     "And the clocks? Prometheus and Loki do not keep a clock time. They count the seconds since the start of nineteen seventy, as most computers do.",
     "This number is the same in London and in Paris. So a point and a line of the same moment have the same number.",
     "Grafana makes a clock time from it, for the time zone of the reader.",
     "So in one browser, both sides show the same hour. Only the text inside the line still says world time.")

step("The fault again",
     "The terminal at the right, two small things at the left: the container homework and the store, with a line between them. A clock: 10:15. curl -X POST 'localhost:8000/hand-in?student=1503' → handed in. Typed: docker compose stop store, and its last line (notes): the store gets grey, and the line is cut, red. Then curl -X POST 'localhost:8000/hand-in?student=1042' → error, try again; at “David” the phone of the opening stands beside it, small. At “nine of ten” the graph comes: flat, then up to 90%, with 10:15 below. Ten small requests: nine red, one green with “front page”.",
     "Alice plays the evening again. It is a quarter past ten in the morning.",
     "First she hands in a file as the student fifteen oh three. The answer: handed in.",
     "Then she stops the store. This also happened on the evening of David.",
     "She hands in again, now with the number of David: ten forty-two. The answer: error, try again.",
     "In the graph, nine of ten requests to homework fail. The tenth one only opens the front page.",
     "The graph says it: something is wrong, since a quarter past ten. Now she wants to know why.")

step("First the shelf",
     "The terminal. Typed: python3 look.py '{service=\"homework\"}'. At “braces” the two braces get a mark, at “shelf” the shelf homework comes small above and lights up. The answer, five lines (notes, shortened with …), and the last row “Loki read …”. At “left” the clock time at the left end of one line gets a mark: “10:15:08”; at “inside” the time in the text: “09:15:08Z”; at “letter Z” the Z gets a small note “world time”. At “LogQL” the word in blue above the question.",
     "Loki has a language for questions. It is called LogQL, a query language for logs, with the same form as the one of Prometheus.",
     "A question begins with the shelf, in braces: service is homework.",
     "Alice sends it with a small script, look.py. Later, the same question works in Grafana too.",
     "The answer is the newest lines of homework. All lines are here, the good ones too.",
     "At the left is the time on her clock: ten fifteen. Inside the line, it is nine fifteen.",
     "The letter Z at the end of this time means world time. So the two are the same moment.")

step("Then the word",
     "The terminal: python3 look.py '{service=\"homework\"} |= \"503\"'. At “five hundred and three” a small card: “503 = the program cannot answer now”. At “contains” the sign |= gets a mark, with “contains this text”. The answer: the rows of the notes, one below the other. At “first line” the first row gets a mark: status 201, and at “fifteen oh three” the digits 503 inside 1503 light up in yellow. The other rows: status 503, calm. At the last sentence the digits stand alone, large: “1503” and “503”, with “only signs”.",
     "She wants only the failed requests. Their status is five hundred and three: the program cannot answer now.",
     "So she adds a part: a pipe with an equals sign, and then the text. It means: the line contains this text.",
     "Loki takes the shelf, reads each line, and keeps the ones with this text.",
     "But look at the first line. Its status is two hundred and one. This is good. Why is it here?",
     "Its student has the number fifteen oh three, and five oh three stands in it.",
     "The search sees only signs in a row. It does not know what a number means.")

step("Read the names in the line",
     "The terminal: python3 look.py '{service=\"homework\"} \\ | json | status >= 500' in two lines. Above it one log line, large, as JSON. At “a name” the names path, status, student, error get a mark. At “| json” the line opens into a small table: path /hand-in, status 503, student 1042, error ConnectionError…. At “five hundred or more” status >= 500 gets a mark. The answer: the same rows, but the first one (1503) is gone: it gets a grey bar. At “from the left” three marks on the question, one after the other: shelf, read the names, keep. At the last sentence a second, short question … | json | student = 1042, with one line.",
     "Each line has the form JSON: each value has a name. The names are path, status, student and error.",
     "The word json after a pipe says to Loki: read these names now.",
     "Then she can ask for a value: status is five hundred or more. These are the faults of a server.",
     "The student fifteen oh three is not in the answer now.",
     "Read the question from the left: take the shelf, read the names, keep the failed requests.",
     "And with student equals ten forty-two, she finds one hand-in. No label was necessary for this.")

step("The graph and the lines side by side",
     "The page Explore of Grafana, large (pics/explore-2.png), in two halves. At “Explore” its name at the top. Left: the source Prometheus, a graph with two lines, 201 falls and 503 goes up at 10:15. Right: the source Loki, the question of the step before and its lines. At “linked” the chain sign beside the time gets a mark on both sides. At “marks” a blue band goes over the graph from 10:14 to 10:16, and at “these minutes” the time field of both halves changes to 10:14 to 10:16. At “failed lines” the first line at the right opens, large: " + ERR + " At “In simple words” three small pictures: homework asks “who is store?”, and no answer comes, because the container store is grey. At the last sentence a small clock: 1 minute, green tick.",
     "Now she puts both sides together. Grafana has a page for questions of the moment: Explore.",
     "She splits it. At the left stands the graph from Prometheus, at the right the lines from Loki.",
     "The two sides are linked, so they always show the same time. She marks the minutes of the jump.",
     "Now both sides show only these minutes, and the failed lines say: connection error.",
     "In simple words: homework looks for a container with the name store, and finds none.",
     "The container of the store does not run, so nobody has this name.",
     "From the point in the graph to the reason, she needed one minute.")

step("Keep both on one page",
     "The terminal, small: docker compose start --wait store, its last line (notes); the store is green again. Then the page “Homework” of Grafana, large (pics/page-bad.png, then pics/page-good.png). At “above” the graph “Errors, from Prometheus”; at “below” the list “Failed requests, from Loki”. At “same label” the word homework lights up in both questions, on two small sheets beside the page. At “the time at the top” the field “Last 15 minutes” gets a mark, and two thin lines go to both parts. At the last sentence the two rulers of the opening lie over the page for a moment, one above the other, with one green line.",
     "She starts the store again, and the errors fall to zero.",
     "But the questions in Explore are gone when she closes the page. The next evening needs them ready.",
     "So she makes a dashboard with two parts. Above is the graph, and below are the failed lines.",
     "Both questions have the same label, homework. And the time at the top of the page is for both.",
     "The page is a file, like each good dashboard. Grafana loads it at its start.",
     "Now a jump in the graph and its reason stand one above the other.")

step("A number from log lines",
     "Five short log lines of one minute, one below the other: ok, ConnectionError, ok, ConnectionError, ok (example). At “contain” the two lines get a mark, and at “two” the number 2 comes. At “count_over_time” the question comes in the terminal: python3 look.py 'sum(count_over_time( \\ {service=\"homework\"} |= \"ConnectionError\" [1m]))'; its parts get a mark at their words: the shelf, the text, one minute. The title of the terminal says “While the store was away”, because step 23 started the store again. At “fifty-four” the answer 54. At “three reasons” three cards side by side: “503”, and under it “store away”, “disk full”, “fault in the code”; the graph sees only 503. At the last sentence a sheet with a tip: “A counter in the program is cheaper”.",
     "Nobody looks at a page all evening. So Alice wants an alarm, and an alarm needs a number.",
     "Take five lines of one minute. Two of them contain the word ConnectionError. So the number is two.",
     "LogQL has count over time, here for one minute. While the store was away, it gave fifty-four.",
     "Why count lines, when Prometheus already counts the failed requests?",
     "Prometheus knows only that they failed. The lines know the reason, so the message can say what to repair.",
     "If you need such a number for a long time, let the program count it. This is cheaper than the reading of lines.")

step("What is an alert rule in Grafana?",
     "At the left a known picture, small: the rule of Prometheus with its three parts: query, limit, time. At “only itself” a line from this rule to Prometheus, and a grey one with a stop before Loki. At the right the rule of Grafana, larger, with lines to both. Then the rule opens, as a table with three rows: query: “lines with ConnectionError in one minute”; at “more than five” limit: more than 5; at “one minute” time: 1 minute. At “one or two” two small red dots on a line of time, then green again: “short break”. At “about fifty” 54 dots. At “two costs” two cards: “4 lost hand-ins: no call”, “a slow new start: one call for nothing”.",
     "An alert rule has a query, a limit and a time. Prometheus can have such rules, but it asks only itself.",
     "It cannot read log lines. Grafana can ask Loki too, so this rule lives in Grafana.",
     "The query counts the lines with ConnectionError in one minute. The limit is five. Why five?",
     "One or two can come from a short break, and nobody has to get up for this. A dead store makes about fifty.",
     "And the number must stay over the limit for one minute, because a break can end by itself.",
     "Each limit has two costs. Four failed students give no call, and a slow new start can call for nothing.")

step("Who gets the message?",
     "At the left the rule StoreAway, in the middle a small door with the words “contact point: phone”, at the right the phone of the person on call. At “email” and “chat” two other doors come for a moment, grey. At “contact point” the word in blue. Then the terminal: docker compose stop store. A line of time below, in seconds (the numbers of the notes): 0 the store stops; the rule goes from normal to “pending”, then to “firing”; at “message” the line comes on the phone: FIRING StoreAway: Students cannot hand in: no connection to the store. At “starts the store” RESOLVED StoreAway in green. At the last sentence two bells for one fault, one from Prometheus and one from Grafana, and one of them gets grey.",
     "Where does the message of a rule go? In Grafana, this place has the name contact point.",
     "It can be an email address, a chat, or the phone of the person on call. On the laptop, a script plays the phone.",
     "A rule that never rang can be wrong. So Alice lets it ring: she stops the store again.",
     "About a minute and a half later, the message is there: students cannot hand in.",
     "She starts the store, and a second message comes: resolved.",
     "Prometheus and Grafana can both send alarms now. Give each alarm one home, or one fault calls two times.")

step("An empty answer has two meanings",
     "Two rows, one below the other, each one with the same empty box “no lines with ConnectionError”. Row 1: Alloy runs, the shelf homework is full of good lines; at “good news” a green tick. Row 2: at “stops Alloy” the terminal docker stop campus-logs-alloy-1, Alloy is dark, and the shelf gets no new line; at “nobody knows” a red mark and a question mark. At “second rule” a card “NoLines: count all lines of homework in 2 minutes”; at “none” the number 0, and at “message” the line on the phone: FIRING NoLines: No log lines from homework. Does Alloy run? At the last sentence a night with a moon and no students: the same bell, grey.",
     "On a good day, no line contains ConnectionError. So the answer of Loki is empty, and this is good news.",
     "In the rule, Alice writes it down: no data means OK.",
     "But now she stops Alloy. No new line comes to Loki, so the answer is empty too.",
     "This time it is not good news. The store can be dead, and nobody knows it.",
     "So she adds a second rule. It counts all lines of homework, good or bad.",
     "Homework writes sixty lines in a minute. If none comes in two minutes, the rule rings.",
     "She waits, and the message comes: no log lines. So the second rule watches over the first one.",
     "This is right only for an app that always has visitors. At night, silence can be normal.")

step("Write, keep, look",
     "The one big picture, three fields: “write”, “keep”, “look”. Pale places first, then each part at its word. Write: the containers courses, library, homework, and Alloy beside Docker. Keep: Prometheus with its numbers, Loki with its three shelves. Look: the page Homework, Explore, the two rules, the contact point with the phone. At “one failed hand-in” one red point goes two ways: as +1 to Prometheus and as one line over Alloy to Loki. At “same label” the tag homework stands on both; at “same moment” one blue line joins both. At the last sentence the two ways come together on the page and in the message.",
     "This is the full way, in three fields: write, keep, look.",
     "Write: a hand-in fails. The program adds one to its count, and it prints one line.",
     "Keep: Prometheus gets the count. Alloy brings the line to Loki, with the label homework.",
     "Look: the page shows both, for the same time. Explore answers a new question.",
     "And the rule counts the lines, and sends its message to the contact point.",
     "The same label and the same moment join the two ways.")

step("When is another tool better?",
     "At the top a parcel of books with the number 8841 and a question mark. Below, the full day as one long bar of 864,000 lines, in three colours for the three services. At “read all” a light goes over the full bar; the terminal: python3 look.py --since 50h --until 23h '{day=\"example\"} |= \"8841\"', the found line, and “Loki read 864,000 lines in …” (notes). At “One hour” a very short piece of the bar: 3,600 lines, with its time. At “a hundred times larger” the bar gets a hundred copies. At “list of all words” the grey list of step 12 comes back, now in green, with “8841 → line 214,476”. At “memory and disk” a small scale. At the last sentence two cards: “You know the app and the time → Loki”, “You know only a word → a program with a list of all words”.",
     "A parcel of books is lost. It has the number eighty-eight forty-one.",
     "Which service wrote about it, and when? Nobody knows, so no label helps.",
     "Loki must read the full day, all eight hundred and sixty-four thousand lines. On the laptop, this takes less than a second.",
     "But with a hundred times more lines, each such question means a hundred times more work.",
     "Do people search for single words all day? Then take a program that writes a list of all words.",
     "The list costs memory and disk. But it knows the place of each word at once.",
     "Such a program is Elasticsearch, a topic of its own. Loki is right when you know the app and the time.")

step("When is a simpler thing enough?",
     "Three cards from the left to the right, each at its sentence. Card 1: one server with one container; the terminal docker compose logs --since 10m homework, with a green tick, and below it a small “-t: the time of Docker, UTC”. Card 2: a cloud with a log page: “comes with the platform”. Card 3: many containers, Loki beside Prometheus. At “same names” the tag homework on a sheet of paper, for all three cards.",
     "Do you always need Loki and Alloy? No.",
     "With one server and one app, ask Docker for the lines of the last ten minutes. You need no new program.",
     "Many cloud platforms collect the log lines for you. Then use their page.",
     "Take Loki when you have many containers, and when your graphs are already in Grafana.",
     "But one name for each app helps in all three cases, and it costs nothing.")

step("Dos and don’ts",
     "The two lists of lib.js: at the left three dos in green, at the right three don'ts in red. Each one comes at its sentence, short: “same label in graph and log”, “let the program write UTC”, “an end date: 7 days”; “no student number as a label”, “no password in a line”, “no alarm that never rang”.",
     "Do this: use the same label for the graph and for the log, because then nobody has to translate.",
     "Do this: let each program write world time, because this clock never goes back.",
     "Do this: give the lines an end date, because each disk gets full.",
     "Here, Loki deletes them after seven days, so a fault of this week is still there.",
     "Do not do this: put a student or an order into a label. Each one makes a new stream.",
     "Do not do this: write a password into a log line. Everybody who can search can read it.",
     "Do not do this: trust an alarm that never rang. Stop something on a test system, and wait for the message.")

step("The work is handed in",
     "David on the steps again (cu8-campus), some weeks later. At first Alice: her phone says 17:16, FIRING StoreAway; the page Homework is large: the graph goes up at 17:15, and the first line below says 17:15, no connection to the store. At “starts the store” the graph falls. A clock runs from 17:16 to 17:20. Then David at 17:50: his phone says “handed in” in green, and “closes at 18:00” below it. At “your turn” two short fields side by side: “name in the graph: …”, “name in the log: …”, and an equals sign between them.",
     "Some weeks later, the store stops again, at a quarter past five. At sixteen minutes past, Alice gets the message.",
     "She opens the page. The graph goes up, and the line below it says: no connection to the store.",
     "She starts the store. At twenty past five, all is good again.",
     "At ten to six, David hands in his work. The page says: handed in.",
     "Now it is your turn. Take one app of your team, and write down its name in the graphs and in the logs.",
     "If they are different, make them the same. Then compare the two clocks.")

story = {
    "slug": "d54-concept", "lesson": "d54", "title": "Logs beside the graphs with Loki",
    "claim": "Give graphs and logs the same names and the same clock, and you find the reason in one minute.",
    "idea": "David cannot hand in his work at ten to six. The graph of the team shows errors since a quarter past five, but the log with the reason has another name for the app and another clock, so nobody finds the line. A library with signs on its shelves shows one time, in steps 7 and 8, why a few labels are enough. After that, the story is only the work of Alice: one place for all lines, one label on both sides, the way from a point in the graph to the line of the same minute, and one alarm that counts such lines.",
    "map": [["Loki", "The library"], ["The label of a stream", "The sign on the shelf"], ["The log lines", "The pages of the books"],
            ["A search with a label and a word", "Go to the right shelf, then read there"], ["Alloy", "The person who brings the new books each day"]],
    "limits": [
        "A library does not get ten new pages each second, and nobody reads a full shelf in a second. Step 8 says this.",
        "David, the evening and its three log lines are an example. The lines have the form of the lab, and the number 7b96c1d0e2f4 is invented.",
        "The campus is a stand-in with three small services. A script sends exactly ten requests each second: six, three and one. Nine of ten requests to homework hand in a file, so nine of ten fail with no store.",
        "The terminal lines come from a real run (redo/brief/runs/d54). All its clock times are moved by the same number of minutes, so that the store stops at 10:15 and ten seconds. Nothing else in an output is changed.",
        "Paris and the university of David are one hour ahead of UTC in winter, and two hours in summer.",
        "“Shelf” is a word of the comparison. The word of Loki is stream.",
        "A line has four values in the calculation of step 12. A store that lists all words has more rows or fewer, from its settings.",
        "Loki also compresses the lines, and it can use small filters for numbers such as 8841 (bloom filters, not in this setup). The page says this.",
        "The day with 864,000 lines is invented, made by a script of the lab. The number of the read lines is measured."],
    "poster": "1.96",
    "fine": ["morning", "nothing", "evening", "during", "string", "thing", "provisioning", "warning", "everything", "monitoring", "reading", "building", "something", "beginning", "homework"],
    "say": {"Loki": "low-key", "Grafana": "gra-FAH-na", "UTC": "U T C", "JSON": "jason", "LogQL": "log Q L", "look.py": "look dot P Y", "ConnectionError": "connection error"},
    "view": {"open": [1], "analogy": [7, 8], "back": [9], "job": [16, 27], "where": [2, 16, 22, 26], "when": [29, 30], "dos": [31],
             "hard": {"two names and two clocks": [3, 6], "a label finds, the text is read": [9, 13], "who puts the label on": [14, 15], "one moment on both sides": [17, 22], "an empty answer has two meanings": [27, 27]}},
    "steps": S}
COMMANDS = ["docker compose -f compose.yaml \\\n  -f compose.loki.yaml up -d --wait", "curl localhost:3100/ready",
            "curl -X POST 'localhost:8000/hand-in?student=1503'", "docker compose stop store", "curl -X POST 'localhost:8000/hand-in?student=1042'",
            "python3 look.py '{service=\"homework\"}'", "python3 look.py '{service=\"homework\"} |= \"503\"'",
            "python3 look.py '{service=\"homework\"}\n  | json | status >= 500'", "python3 look.py '{service=\"homework\"}\n  | json | student = 1042'",
            "docker compose start --wait store", "python3 look.py 'sum(count_over_time(\n  {service=\"homework\"} |= \"ConnectionError\" [1m]))'",
            "docker stop campus-logs-alloy-1", "python3 look.py --since 50h --until 23h \\\n  '{day=\"example\"} |= \"8841\"'",
            "docker compose logs --since 10m homework"]
if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "story.json").write_text(json.dumps(story, ensure_ascii=False, indent=1) + "\n")
    (OUT / "commands.txt").write_text("\n\n".join(COMMANDS) + "\n")
    bad = [(i, l) for i, s in enumerate(S, 1) for l in s["lines"] if any(len(q.split()) > 20 for q in l.replace("? ", ". ").replace(": ", ": ").split(". "))]
    print(len(S), "steps,", sum(len(l.split()) for s in S for l in s["lines"]), "words", bad)
