"""The script of the film d53. Run: python3 redo/brief/gen/d53_story.py   writes videos/story/d53/story.json and commands.txt.
The numbers come from redo/brief/runs/d53. The lab is labs/campus."""
import json, pathlib
OUT = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d53"
S = []


def step(title, picture, *lines, more=None, **k):
    d = {"title": title, **k, "picture": picture, "lines": list(lines)}
    if more: d["more"] = {str(a): b for a, b in more.items()}
    S.append(d)


step("Forty-four lines and no answer",
     "Iris (cu1-sofa) on her sofa in the evening, with her phone. The clock of the phone says 20:30, and the alarm stands on it: “Campus: students cannot open their courses”. No panel “Behind the scene”: she sees all of it. At “opens the dashboard” the old dashboard fills the wide place beside her, as in pics/old-wide.png: one graph with 44 thin blue lines, the scale 0 to 7 with no unit, the list of names below it, cut off. At “no unit” the scale gets a grey mark. At “value” the two names “value” in the list get a mark. At “zero point nine” the line at 0.9 gets red. At “good or bad” a question mark at this line. At “twenty-five minutes” the clock goes from 20:30 to 20:55. At “nine of ten” the words “nine of ten requests failed” come at the red line. Signs: Wrong “Twenty-five minutes” (red), Expected “Answer in a minute” (green). At “The cure” the same wide screen gets the new page, as in pics/bad-wide.png: four large numbers, three graphs, one closed row. Errors says 91.7% in white on red. This page is the cure, so the frame of the screen is green with a tick, and only the number is red.",
     "It is half past eight in the evening. An alarm says: students cannot open their courses.",
     "Iris opens the dashboard on her phone. Forty-four lines run through one picture.",
     "No line has a unit. Two lines have the same name: value. One of them is at zero point nine.",
     "Is that good or bad? Iris looks at them for twenty-five minutes, and then she calls a colleague.",
     "The answer was on the page from the start: nine of ten requests failed.",
     "During the day, somebody always knows each line. In the evening, Iris is alone with them.",
     "The cure is a page with four large numbers. The errors are red: ninety-one point seven percent.",
     "In this video, you build such a page with Grafana, give it units, and keep it in Git.",
     more={2: .5, 3: .6, 4: .6, 5: .6, 7: .6},
     open={"problem": "The alarm comes in the evening. The dashboard has forty-four lines with no unit, so Iris needs twenty-five minutes for an answer that was there from the start.",
           "topic": "A dashboard that you read in one minute", "promise": "You build a Grafana dashboard with three rows, give it units, and keep it in Git."})

step("How do you see that a site is well?",
     "Flat. At the left the site of the campus in a browser and, behind it, a server with a question mark: from outside, nobody sees if it is well. At “counts” three numbers come out of it as text, one below the other: 20:10 → 0, 20:20 → 0, 20:30 → 9, with “failed of ten requests”. At “a thousand such lines” the text goes on, small and grey, down the page. At “line” the three points go onto a small chart, and a line joins them: flat, flat, up. At “dashboard” three such pictures stand on one page, and the word comes in blue above them.",
     "The site of the campus is a program on a server. From outside, nobody sees if it is well.",
     "So the program counts, for example how many of ten requests fail. At ten past eight: none.",
     "At twenty past eight: none. At half past eight: nine.",
     "Three numbers are easy to read. After one day, there are thousands of them.",
     "But a line through the numbers shows the change at once: flat, flat, and then up.",
     "A page with such pictures is called a dashboard. A person looks at it to see if all is well.",
     more={1: .4, 3: .5, 5: .6, 6: .6})

step("How forty-four lines came together",
     "The next morning, 09:10. Alice (cast.js) and Iris at one desk, a laptop with a graph. The graph begins with one line. At “one line” only this line. At “after an update” three lines more, with a small paper “after the update”; at “Before an exam” ten more, “for the exam”. Then the picture fills up to the 44 lines of pics/old-wide.png. At “no line went away” a counter below says 44. At “knows a line” three small faces, each one tied to one or two lines; at the last sentence the face of Iris is tied to no line, red.",
     "The next morning, Iris shows the old dashboard to Alice. Alice builds the site of the campus.",
     "The page began with one line. After an update, somebody added three more lines, to be safe.",
     "Before an exam, ten more, and so it went on. Each line had a reason, but no line went away.",
     "Each person knows the lines that this person added. Nobody knows all of them.",
     "And in the evening, the one person on call must read them all, with no help.",
     more={2: .4, 3: .6, 5: .5})

step("Three questions on paper",
     "At “closes” the laptop closes, and a sheet of paper gets large in the middle. The three questions come one after the other, in hand writing: “1. Is it broken?”, “2. Since when?”, “3. Where?”. At each “because” the reason comes beside it, smaller: “broken → act now, or go back to bed”, “since when → what changed then?”, “where → what to repair”. At “one minute” a small clock with 1:00.",
     "So Alice closes the page, and takes a sheet of paper. What must Iris know in the evening?",
     "One: is it broken? Because if it is not, she can close the page again.",
     "Two: since when? Because then she can ask what changed in this minute.",
     "Three: where? Because she must know which part to repair.",
     "The new page must answer them in one minute, because students wait while she reads.",
     "A line that answers none of the three stays away.",
     more={1: .4, 2: .4, 3: .4, 4: .5, 5: .4})

step("The weather map",
     "Soft 3D: a living room in the evening, a large television on a low table, from the front at a small angle. On it the weather map of a country with five regions. At “coat” a coat on a hook beside the television gets a light. At “sun” a large sun stands on one region, at “storm” a large cloud with lightning on another one. At “degrees” the numbers 20° and 14° come on the regions. At “red field” the region with the storm gets a red field with the word “Warning”. At “your own region” one region gets a thick outline and moves a little to the front, and the other ones get pale.",
     "Think of the weather map on television. You look one time, and you know if you need a coat.",
     "A large sun or a large storm stands on the map. Nobody reads a table first.",
     "Each number has its degrees, so everybody knows what twenty means.",
     "A storm warning is a red field. The colour says: now you must act.",
     "And you look at your own region, not at the full country.",
     more={1: .5, 3: .4, 4: .5}, shows="The weather map")

step("The map and the dashboard",
     "The same television at the left, small and calm. At the right an empty page fills up, each thing at its word: “sun and the storm” → a few large numbers, “degrees” → the small sign % behind a number, “red field” → one number on red, “your region” → a list with courses, library, homework. No technical name yet (unit, threshold, variable come later). At “tomorrow” the map changes to the next day, with “Tomorrow” on it. At “until now” a line chart at the right ends at a vertical line “now”, and the place after it is empty and dashed.",
     "Our page can do the same. The sun and the storm become a few very large numbers.",
     "Each number gets the word that says what it is, like the degrees on the map.",
     "A bad number gets a red field. Your region becomes a list with the parts of the campus.",
     "One thing is different. The weather map also shows tomorrow.",
     "A dashboard shows only what was measured until now.",
     more={1: .5, 3: .5, 4: .4, 5: .6}, shows="The weather map")

step("Who keeps the questions?",
     "Flat. The page Query of Prometheus (k.watch.prom): the query up, and its rows as text. At “one question” only this one field. At “closes the page” the page goes away, and the question too. Then an empty page with three frames comes, and at “draws” each frame gets a picture. At “Grafana” its sign and its name. At the last sentence the two signs side by side: Prometheus “collects and keeps”, Grafana “asks and draws”.",
     "The numbers of the campus are in Prometheus, the program that collects them every fifteen seconds.",
     "Prometheus has a page for questions. But it is made for one person who asks something now.",
     "Iris must type each question. And when she closes the page, her questions are gone.",
     "Another program can keep the questions, ask them all, and draw the answers on one page.",
     "This program is Grafana. Prometheus collects and keeps the numbers, and Grafana asks and draws.",
     more={2: .4, 3: .5, 5: .7})

step("Where are the numbers?",
     "Three things from the left to the right on one line: the browser of Iris, Grafana (its sign), Prometheus (its sign, with a small store of numbers in it). At “opens the page” the question goes the way: browser, Grafana, Prometheus. At “comes back” the number 6 goes the same way back and stands in a frame in the browser. At “no numbers of its own” Grafana gets an empty drawer, “no numbers here”, and the store in Prometheus gets a blue mark. At “stops” Prometheus gets dark, and the frame in the browser gets empty with a small red sign. At the last sentence a number with a dashed frame is missing in Prometheus, and the frame says “No data”.",
     "What happens when Iris opens a page? Her browser asks Grafana, and Grafana asks Prometheus.",
     "Prometheus looks into its store. The answer comes back the same way: six requests each second.",
     "Grafana keeps no numbers of its own. At the next look, it asks again.",
     "So if Prometheus stops, the pictures are empty, and Grafana itself still works.",
     "And if Prometheus never collected a number, Grafana cannot draw it.",
     more={1: .4, 2: .5, 3: .5, 4: .5, 5: .4})

step("Grafana needs an address",
     "Grafana and Prometheus with a gap between them, and a question mark at Grafana. At “address” the words http://prometheus:9090 come. Then the editor with the file grafana/provisioning/datasources/prometheus.yaml (the lines of the notes, with no comments). At “name” name: Prometheus gets a mark, at “kind of program” type: prometheus, at “where it is” url: http://prometheus:9090, and a line closes the gap. At “data source” the word in blue. At “fifteen seconds” timeInterval: 15s gets a mark, and a small clock with 15 s stands at Prometheus. At “at its start” the file goes into Grafana, with a green tick.",
     "Grafana is new on this server, and it does not know where Prometheus is.",
     "So Alice writes a small file with three things. A name, so that a person can choose it.",
     "The kind of program, because Grafana must speak its language. And where it is: name and port.",
     "Such an entry is called a data source: one program that Grafana can ask.",
     "One more line says that Prometheus collects every fifteen seconds. Grafana needs this later.",
     "Grafana reads the file at its start, so nobody types the address by hand.",
     more={1: .5, 3: .4, 4: .6, 6: .4})

step("An empty page",
     "The terminal, folder campus. Typed: docker compose up -d --wait, and only its last line (notes). Beside it come three containers: courses, library, homework, then Prometheus and Grafana with their signs. At “small script” a little crowd of dots goes to the three containers, with “10 requests each second”. Then the browser, large: localhost:3000. At “signs in” the sign-in page, user admin (no password in the picture). At “new page” the empty page as in pics/build-1.png. At the last sentence the sheet with the three questions stands small at its right.",
     "Alice has the campus on her laptop. It has three services: courses, library and homework.",
     "One command starts them, together with Prometheus and Grafana, each one in its container.",
     "A small script plays the students. It sends about ten requests each second.",
     "She opens Grafana in the browser. Everybody can look here, but only a user with rights can build.",
     "So she signs in as admin, and makes a new dashboard. The page is empty.",
     more={2: .5, 3: .5, 4: .4, 5: .6})

step("The same fault again",
     "At the left the service courses with its store Redis (a small database in a container), a line between them. The terminal at the right. Typed: docker compose stop redis, and its last line (notes); at “stops the store” the store gets grey, and the line is cut, red. Below, twelve small requests in a row, each one a page: the first one “front page”, the second one “list”, then ten times “course”. At “front page” the first one gets a green tick, at “eleven” the other ones get red crosses, one after the other. At “divide” the fraction 11 / 12, and at the last sentence = 0.917.",
     "Alice wants to see the fault of the evening again. Then she knows if the new page shows it.",
     "The texts of the courses are in a store, a small database. That evening, it did not answer.",
     "So on her laptop, she stops the store: docker compose stop redis.",
     "Look at twelve requests. The first one wants the front page. It needs no store, so it is good.",
     "The other eleven want a list or a course. They need the store, so all eleven fail.",
     "Eleven failed of twelve. If you divide, you get about zero point nine one seven.",
     more={2: .5, 3: .5, 4: .5, 5: .6, 6: .7})

step("The number behind the line",
     "The terminal: python3 ask.py with the query in three lines (commands.txt) and its answer (the digits of the notes). At “failed requests” the upper line of the query gets a mark, with the words “failed, each second”, at “all requests” the lower one, with “all, each second”. At “one minute” [1m] gets a mark. At “the twelve requests” the answer and 11 / 12 stand side by side, with a green tick. At “line of the evening” the red line of the opening comes small beside it, with its name “value”, and at the last sentence the name gets a red mark.",
     "In the real system, requests come all the time. So Alice asks Prometheus for this number.",
     "Her question has two parts: the failed requests, divided by all requests of the last minute.",
     "This is called the error share. After one minute, the answer is zero point nine one seven.",
     "It is the number of the twelve requests, because the students always ask in this order.",
     "And it is the line of the evening, at zero point nine. Its name was only: value.",
     "The number was right all the time. But the page did not say what it means.",
     more={2: .5, 3: .7, 5: .5, 6: .6})

step("A question and its picture",
     "The browser with the empty dashboard. At “question” the query on a small sheet, at “picture” three small cards: a line, a table, one large number, each one at its sentence, with “how does it change?”, “which one of many?”, “how much now?”. At “one number now” the third card gets a blue mark. At “box” a box with a frame comes on the page, the query goes into it, and 0.917 stands in it, large and green, with the title Errors (pics/build-2.png; the green is the normal colour of a new panel, and step 15 explains why it is wrong). At “panel” the word in blue. At the last sentence a question mark beside the green number: “good or bad?”.",
     "Now the number must come onto the page. For this, Grafana needs a question and a picture.",
     "Which picture? A line shows how a number changes. A table compares many things.",
     "But the first question on the paper is: is it broken now? This needs one number, very large.",
     "In Grafana, this kind of picture has the name Stat.",
     "Alice puts the question into a box on the page and chooses Stat. This box is called a panel.",
     "Zero point nine one seven stands there now, very large, and in green. Is that good or bad?",
     more={2: .5, 3: .4, 5: .7, 6: .6})

step("The word behind the number",
     "At first only the number 20 in the middle. At “degrees” it becomes 20 °C, at “euros” 20 €, at “minutes” 20 min, one after the other. Then the panel, large: 0.917. At “from zero to one” a ruler from 0 to 1 below it, with a mark at 0.917. At “unit” the word in blue. At “chooses this unit” the field “Unit” of the settings at the right: Percent (0.0-1.0), and the panel changes to 91.7%; the ruler gets a second scale, 0% to 100%, with the mark at the same place. At “still has” a small Prometheus with 0.917 in it. At the last sentence a second small panel: 0.1 becomes 100 ms, with “1 second = 1,000 milliseconds”.",
     "Twenty says nothing. Twenty degrees, twenty euros or twenty minutes: now you know what it is.",
     "The word behind the number is its unit. Without it, a reader must guess.",
     "An error share goes from zero to one. Zero is no error, and one means that all requests fail.",
     "People know this better as percent. So in the settings of the panel, Alice chooses this unit.",
     "Now it says ninety-one point seven percent. Prometheus still has the old number.",
     "Times too: with the unit seconds, zero point one shows as one hundred milliseconds.",
     more={1: .5, 2: .5, 3: .4, 5: .8, 6: .5})

step("When is a number bad?",
     "The panel 91.7%, green, with a red mark at its colour. At “eighty” a scale from 0 to 80 with the red field only from 80 on, and at “stored number” the share far at the left, between 0 and 1, with “0.917 is far below”. Then three small panels side by side, all in black: 0.2%, 2.0%, 91.7%. At “one percent” a scale below them (not to scale) with a mark at 1% and the words “one student of a hundred”, at “five percent” a mark at 5%. At “lower limit” and “higher one” the two costs stand at the left and at the right of the mark at 5%. The fields get their colours at “green”, “orange” and “red”, and at the same words the three panels get theirs. At “threshold” the word in blue. At “Now the panel” the third one gets large, white number on red (pics/build-3.png; on the finished page the full box is red, as in pics/bad-wide.png). At the last sentence a page where all panels are red, orange and green, with a grey line through it.",
     "The panel is still green. A new panel gets red only at eighty, the limit that Grafana sets.",
     "Grafana compares the stored number, zero point nine one seven. This is far below eighty.",
     "So Alice must say what is bad. Below one percent, a few students try again, and it works.",
     "From one percent, somebody must look. From five percent, somebody must act now.",
     "With a lower limit, Iris acts for nothing. With a higher one, many students wait too long.",
     "She writes zero point zero one for orange, and zero point zero five for red. Below, it is green.",
     "Such a limit with a colour is called a threshold. Now the panel is red, and Iris knows enough.",
     "But use a colour only where somebody must act. If all is red or green, no colour says anything.",
     more={1: .4, 2: .6, 3: .4, 5: .6, 6: .5, 7: .7, 8: .4})

step("The first row: is it broken?",
     "The sheet with the three questions, small at the left; line 1 gets a blue mark. The left half of the top row, large, as in pics/bad-wide.png: Errors 91.7% (red), then Requests 6.0 req/s. At “phone” a phone beside it: Errors stands at its top (pics/bad-phone.png). At “six” the unit req/s gets a mark, with “requests in each second”. At “broken cable” a cut line between the students and the server; at “divided by zero” the fraction 0 / 0. At “empty” a small second picture as in pics/nobody.png: Errors green and with no number, Requests 0.0 req/s; at “nobody” the 0.0 gets a red mark.",
     "The first row answers the first question: is it broken? The error share stands at the left.",
     "On the small screen of a phone, the boxes stand one below the other. The left one comes first.",
     "Beside it stands the number of requests: six in each second.",
     "Why is it there? Think of a broken cable. No request arrives: zero divided by zero has no answer.",
     "Then the box of the errors is empty. No number is over a limit, so the box stays green.",
     "Only the second number says: nobody is here.",
     more={2: .4, 3: .4, 4: .6, 5: .6, 6: .7})

step("Is it slow? Does it answer?",
     "The right half of the top row, large: Time (95 of 100) with its ms (number in the notes), and Does it answer? yes, green. At “one hundred requests” a row of 100 small bars, sorted from short to long; at “ninety-five” bar 95 gets a blue mark, and its length is the number in the panel. At “visits it” Prometheus goes to the container courses; at “yes” the word yes. At “its store” the cut line to the store, red. At the last sentence yes and 91.7% stand side by side, with one mark around both.",
     "The third number is a time. Put one hundred requests into a row, the fastest one first.",
     "The panel shows number ninety-five. So ninety-five students waited this time or less.",
     "The last box asks: does the program answer? Prometheus visits it all the time, so it knows.",
     "Now it says yes, in green, and nine of ten requests fail. How can both be true?",
     "The program runs, and it answers each visit. But it cannot reach its store.",
     "So a yes alone does not mean that all is well. Read the four numbers together.",
     more={1: .5, 2: .4, 4: .7, 5: .5})

step("The second row: since when?",
     "On the sheet, line 2 gets the mark. The second row of the dashboard, large, as in pics/bad-wide.png: Errors since when?, Requests by code, Time (95 of 100), with the time at the bottom. At “flat at zero” the first line grows from the left at 0%, at “goes up” it climbs to about 92%, and a vertical mark stands at this minute (time in the notes). At “new version” two small cards at the mark: “new version?”, “disk full?”. At “dashed line” the limit at 5% gets a mark. At “one or two lines” each graph gets its number of lines. At “thirty minutes” the field with the time gets a mark, and three cards come: 5 minutes, 30 minutes, a full day.",
     "One number does not say when the fault began. For this, you need the numbers before it, as a line.",
     "So the second row shows errors, requests and time again, over the last thirty minutes.",
     "The errors are flat at zero, and then the line goes up. In this minute, the fault began.",
     "Now Iris can ask what changed in this minute: a new version, or a full disk?",
     "The dashed line is the limit of five percent, the same one as in the first row.",
     "Each graph has one or two lines, so a reader does not need to search for a name.",
     "Why thirty minutes? With five, the start can be gone. With a full day, one minute is too small.",
     more={1: .4, 3: .7, 4: .5, 6: .4, 7: .5})

step("A line is made of points",
     "One graph, large: a line over thirty minutes. At “made of points” the line falls apart into its points. At “fifteen seconds” two neighbours get large, with 15 s between them. At “four” one minute of the axis with 4 points in it, then 30 × 4 = 120. At “looks back” one point gets a blue field to its left, one minute wide, with the words “window: 1 minute”. At the last sentence the blue fields of all points come: each one covers its neighbour, so no place of the axis is white.",
     "Before the next step, look at such a line from close up. It is made of points.",
     "A new point comes every fifteen seconds, with each visit of Prometheus. This is four each minute.",
     "Thirty minutes have one hundred and twenty points. For each one, Grafana gets one answer.",
     "And each answer looks back over its window. Here, this is one minute: four visits of Prometheus.",
     "One minute is longer than fifteen seconds. So the windows overlap, and no second is lost.",
     more={1: .4, 3: .5, 4: .6, 5: .7})

step("A trap on a long graph",
     "The same line, now over seven days, as the upper graph of pics/windows.png, name “[1m]”. At “thousand points” the axis with seven days, and the points; at “ten minutes” two neighbours get large, with 10 min between them. The blue field of each point is still 1 minute wide, so a wide white place stands between two fields. At “nine minutes” this white place gets a mark. At “four minutes” a red field, 4 minutes wide, falls into the white place, and no blue field touches it. At the last sentence the upper graph again: a flat line at 0%, with a red mark at the place of the fault. Small note: Example numbers.",
     "One day, Alice wants to see the last seven days on the same graph.",
     "The screen has no room for forty thousand points. So Grafana takes about one thousand.",
     "Seven days in one thousand steps: now the next point comes after ten minutes.",
     "But the window of each point is still one minute. Nobody looks at the nine minutes in between.",
     "A fault of four minutes falls into this gap. It really happened, and the graph is flat.",
     more={2: .5, 3: .5, 4: .7, 5: .8})

step("A window that grows",
     "The same axis with its points and the red field of 4 minutes. At “as wide as the gap” each blue field grows to the left until it touches the point before it; the red field is now in one of them. At “rate interval” the word in blue, and below it two lines of a query: [1m] in grey, [$__rate_interval] in blue. At “seven days” a small table: “30 minutes → 1 minute”, “7 days → 10 minutes 15 seconds” (notes). At “peak” the lower graph of pics/windows.png with its peak (number in the notes). At the last sentence the peak gets a small mark, “lower, but visible”.",
     "The cure: the window must be as wide as the gap between two points.",
     "But the gap changes when somebody chooses more or fewer days. Nobody can write a fixed number.",
     "Grafana knows the gap. So Alice writes a name in place of the number: rate interval.",
     "Grafana puts the right time there. For seven days: the gap, and one more visit of Prometheus.",
     "Now the four minutes are on the graph, as a clear peak.",
     "The peak is lower than the real fault, because the good minutes beside it count too.",
     more={1: .5, 2: .4, 3: .6, 5: .6, 6: .5})

step("The third row: where?",
     "On the sheet, line 3 gets the mark. The third row: first only its closed line “Where? One line for each path”. At “opens it” it opens, as in pics/where.png: columns Path, Errors, Requests; rows /courses/<id> 100.0%, /courses 100.0%, / 0.0%. The rows come at their sentences, the first two red, the last one green. At “need the store” the picture of courses with its cut line to the store, small at the right. At “closed” the row closes again.",
     "The third question: where? The site has many pages, and the error share is one number for all.",
     "So the third row is a table with one line for each page of the site.",
     "The list of the courses: one hundred percent errors. Each single course: the same.",
     "The front page: zero percent. What do the broken pages have in common? They need the store.",
     "This row is closed until Iris opens it, because she needs it only when something is broken.",
     more={2: .4, 3: .5, 4: .8})

step("Three services, one page",
     "Three containers courses, library, homework at the left, and three copies of the dashboard at the right. At “three copies” all three; at “changes a limit” the 5% becomes 3% in the first copy only, and the two other ones get a red mark. Then two copies go away. One line of a query, large: service=\"courses\". At “the only difference” the word courses gets a mark; library and homework come into the same place, one after the other.",
     "The page shows the courses. But the campus also has a library and the homework.",
     "Alice can make three copies of the page. But when she changes a limit, she must do it three times.",
     "If she forgets one, the pages say different things about the same fault.",
     "Look at the questions of the three pages. Only one word is different: the name of the service.",
     more={2: .5, 3: .5, 4: .6})

step("One place for the name",
     "The line of the query, large: service=\"courses\". At “empty place” the word courses goes out and an empty place stands there; at “name” $service comes into it, in blue, and at “variable” the word. At “list” the list Service comes at the top of the page, with courses. At “asks Prometheus” three names go from Prometheus into the list. At “chooses library” the list opens, library goes into the place of the query, and the numbers change as in pics/library.png: Errors 0.0% green, Requests 3.0 req/s. At the last sentence library with a green tick, courses with a red cross.",
     "So Alice takes this word out, and leaves a place with a name: dollar service.",
     "At the top of the page stands a list. The word that you choose there goes into each such place.",
     "Such a place with a name is called a variable, as in a program.",
     "Grafana asks Prometheus which services exist. So a new one comes into the list by itself.",
     "Now Alice chooses library. All numbers change: no errors, and three requests each second.",
     "So the library is good, and only the courses are broken. This is also an answer to: where?",
     more={1: .5, 2: .5, 3: .5, 5: .7})

step("The test with a second person",
     "The terminal: docker compose start redis with its last line; the panel Errors goes from red 91.7% to green 0.0%. At “did not see” Iris comes, with a phone; the phone has the new dashboard, all calm. At “stops it again” the terminal, empty: docker compose stop redis. A clock begins at 0:00. At “courses are broken” Errors on her phone is red, at “three minutes” the line of the second row, at “only the pages” the open table; each one gets a mark at its word, with a tick at question 1, 2, 3 of the sheet. At “forty seconds” the clock stops at 0:40. Small note: Example of the story.",
     "Alice starts the store again. After about one minute, the panel is green, at zero percent.",
     "Is the page good now? Alice cannot say, because she knows what each box means.",
     "Iris does not know it. So Alice stops the store again. After three minutes, Iris gets the page.",
     "Iris reads from the top down. It is broken, she says, and it began three minutes ago.",
     "Then she opens the table. Only the pages that need the store do not work.",
     "This took forty seconds, and not twenty-five minutes. A person who did not build it can read it.",
     more={1: .5, 2: .5, 4: .5, 5: .5, 6: .6})

step("The page is a text",
     "Grafana with a drawer: “its own database”. At “in the database” the dashboard lies in this drawer; at “disk breaks” the drawer falls out, empty, red. At “text” the dashboard turns to a sheet with text: campus.json. At “title” \"title\": \"Errors\" gets a mark, at “unit” \"unit\": \"percentunit\", at “limits” the 0.05 with \"color\": \"red\"; each one has a thin line to its place in the panel beside it. At “saves” the sheet goes into the folder grafana/dashboards.",
     "Where is this page now? Only in the database of this one Grafana, on one laptop.",
     "If the disk breaks, the work is gone. And nobody can see who changed a limit, and why.",
     "But behind the picture, a dashboard is only a text, in the format JSON: names with their values.",
     "You can find the title of the panel, its unit, and the limit with its colour.",
     "A text can go into a file. So Alice exports the page, and saves it as campus.json.",
     more={2: .5, 3: .6, 4: .6})

step("Check it, and put it into Git",
     "The terminal, folder campus. Typed: jq empty grafana/dashboards/campus.json. At “no answer” the prompt comes back, with a green tick beside it. Beside the terminal, small: the same command on a file with a missing comma, and its error (notes), red. Then git add grafana and git commit -m \"Dashboard for the campus\" with its lines (notes). At “history” the commit goes as a point onto a line of commits, with a name and a date.",
     "One comma too few, and Grafana cannot read the file. So Alice checks it first.",
     "The tool jq reads JSON. The command is: jq empty, and the name of the file.",
     "No answer is good here. If the form is wrong, jq prints the line with the fault.",
     "Then she puts the file into Git: git add, and git commit.",
     "Now the page has a history. Each change has a name, a date and a reason.",
     more={1: .5, 2: .5, 3: .5, 5: .5})

step("A new Grafana with no click",
     "A new, empty Grafana at the right, and the folder of the project in Git at the left. At “click it together” a long row of small clicks, grey. At “small file” the file grafana/provisioning/dashboards/campus.yaml with the line path: /var/lib/grafana/dashboards, which gets a mark. At “reads” the two files go into Grafana: prometheus.yaml (the data source) and campus.json (the page), and the page is there, with a green tick. At “provisioning” the word in blue. At the last sentence two more Grafanas get the same page.",
     "The team starts a second Grafana, on a real server. It is empty. Must Alice click all of it again?",
     "No. A small file tells Grafana in which folder the pages are.",
     "At its start, Grafana reads this folder, and also the file with the address of Prometheus.",
     "Then the source and the page are there, with no click. This is called provisioning.",
     "To provision means: to give a new thing all that it needs, before somebody uses it.",
     "So each Grafana that starts with these files has the same page.",
     more={1: .5, 3: .4, 4: .6, 5: .5})

step("A change goes through Git",
     "The browser with the dashboard Campus. At “adds a line” a third line comes in one graph, and at “Save” the real answer of Grafana, as in pics/ui-save.png: “This dashboard cannot be saved from the Grafana UI because it has been provisioned from another source.” At “two different pages” the page in the browser and the file with a red sign between them. At “the file” an arrow from the file to the browser, green. At “pull request” the way: file campus.json, pull request with the small + line, the word “approved”, the branch main, and Grafana. At “which question” a speech bubble at the pull request. At “thirty seconds” a clock at Grafana with 30 s. At the last sentence the old page with 44 lines, small and grey, with a line through it.",
     "Some days later, a colleague adds a line in the browser, and tries to save it.",
     "Grafana refuses: this page comes from a file, so the browser cannot save it. Why?",
     "With a save, the page and the file are two different pages. At the next start, the change is lost.",
     "So the colleague changes the file, and opens a pull request. A second person reads it.",
     "This person asks: which of the three questions does your line answer?",
     "Grafana looks into the folder every thirty seconds, so the new file is soon on the page.",
     "And the page does not grow to forty-four lines again.",
     more={2: .7, 3: .6, 5: .6})

step("When is a simpler thing enough?",
     "Four cases, one at each sentence, each with its own thing at the right: “one question, one time” with the page Query of Prometheus; “a known program” with a ready dashboard (“database”, “web server”) that comes from a shelf; “a page for the team on call” with the three rows; “nobody looks” with a bell that calls a person (“an alarm”). The first two have a grey frame with a green tick “simpler”.",
     "When do you need such a dashboard, and when is a simpler thing enough?",
     "For one question that you ask one time, the page of Prometheus is enough.",
     "For a known program, such as a database, Grafana has many finished dashboards. Begin with one.",
     "Build your own page for the app that your team must repair at night.",
     "And a dashboard does not call you. For this, you still need an alarm.",
     more={2: .4, 4: .4, 5: .5})

step("Dos and don’ts",
     "Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “One dashboard, one job”, “A unit on each panel”, “The file in Git”. Do not: “A new line for each new idea”, “A colour on everything”, “A fixed window on a long graph”. Each line comes at its sentence.",
     "Do this: give each dashboard one job, because a page for everything answers nothing.",
     "Do this: put a unit on each panel, because the reader at night does not know your query.",
     "Do this: keep the file in Git, because then a second person sees each change.",
     "Do not do this: add a line for each new idea. Make a second page, or ask Prometheus.",
     "Do not do this: give each panel a colour. Then nobody sees the one that matters.",
     "And do not use a fixed window on a long graph. A short fault gets lost between two points.",
     more={3: .4, 6: .4})

step("One look in the evening",
     "Iris (cu1-sofa) on her sofa, some weeks later, 21:15 (the clock of the phone too). The new dashboard fills the wide place beside her: Errors 91.7% on red, the line that goes up at 21:12, the list with courses. At “one look” the three questions get their ticks. At “starts the store” Errors gets 0.0% and green, and the clock says 21:20. Below two steps for the viewer: “1. Open your main dashboard on the phone” and “2. Count the seconds until you know if all is well”. At the last sentence “3. Give each number a unit”. A small note: Example numbers.",
     "Some weeks later, the alarm comes again, at a quarter past nine in the evening.",
     "Iris takes one look. The courses broke three minutes ago, and the front page still opens.",
     "She starts the store again. Soon the number is zero percent, and green.",
     "Now it is your turn. Open your main dashboard on your phone.",
     "Count the seconds until you know if all is well.",
     "If you need more than sixty, begin with one thing: give each number a unit.",
     more={2: .7, 3: .6, 5: .5})

STORY = {
    "slug": "d53-concept", "lesson": "d53", "title": "A dashboard that you read in one minute",
    "claim": "A dashboard answers three questions in one minute: is it broken, since when, and where.",
    "idea": "Iris gets an alarm in the evening, and her dashboard has forty-four lines with no unit. She needs twenty-five minutes, and the answer was on the page all the time. The weather map on television shows one time, in steps 5 and 6, how a page can answer in one look. After that, the story is only the work of Alice: one number, 0.917, gets a panel, a unit, a limit and a colour, then three rows come around it, and the page goes into Git as a file.",
    "map": [["The top row with four numbers", "The large signs on the map: sun or storm"], ["The unit", "The degrees: everybody knows what twenty means"],
            ["The threshold, a limit with a colour", "The red field of a storm warning"], ["The variable, a list for the service", "Your own region on the map"]],
    "limits": [
        "The weather map also shows tomorrow. A dashboard shows only what was measured until now. Step 6 says this.",
        "Iris, the times, the twenty-five minutes, and the forty seconds of the test are examples of the story. One person who reads a page fast is a test, not a proof.",
        "The dashboards are real: both are files of the lab labs/campus, and the pictures come from Grafana 13.3.0 (redo/brief/runs/d53/pics). The old one has exactly 44 lines while the store is stopped.",
        "The campus is a stand-in with three small services. A script plays the students: one of twelve requests is the front page, so eleven of twelve fail with no store. This is 91.7 percent.",
        "The limits of one and five percent are the choice of Alice, not a rule. The lesson about SLOs says how a team chooses them.",
        "The seven days of steps 20 and 21 are invented numbers, made by a script of the lab. The two graphs of them are real.",
        "The time of 414 milliseconds with no store comes from a run on a busy computer. On a quiet one, it stayed at about 95. The errors were the same in all runs.",
        "The sign-in admin is the default of a new Grafana. The lab opens its ports only on the own computer. A Grafana for a team needs real accounts."],
    "poster": "1.96", "fine": ["morning", "nothing", "evening", "during", "string", "thing", "provisioning", "warning", "everything", "monitoring", "lightning"],
    "say": {"Grafana": "gra-FAH-na", "JSON": "jason", "jq": "J Q", "campus.json": "campus dot jason", "Redis": "red iss"},
    "view": {"open": [1], "analogy": [5, 6], "back": [7], "job": [10, 29], "where": [2, 7, 10, 16, 29], "when": [30], "dos": [31],
             "hard": {"Grafana keeps no numbers": [7, 9], "a number with a unit and a limit": [11, 15], "a fixed window is blind on a long graph": [19, 21], "one page for all services": [23, 24], "the file is right, not the browser": [26, 29]}},
    "steps": S}

ERR = '''sum(rate(campus_responses_total{service="courses", code=~"5.."}[1m]))
  / sum(rate(campus_responses_total{service="courses"}[1m]))'''
COMMANDS = ["docker compose up -d --wait", "docker compose stop redis", f"python3 ask.py '\n  {ERR}'", "docker compose start redis",
            "jq empty grafana/dashboards/campus.json", "git add grafana", "git commit -m \"Dashboard for the campus\""]

if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    (OUT / "story.json").write_text(json.dumps(STORY, indent=1, ensure_ascii=False) + "\n")
    (OUT / "commands.txt").write_text("\n\n".join(COMMANDS) + "\n")
    w = [sum(len(l.split()) for l in s["lines"]) for s in S]
    print(len(S), "steps", sum(w), "words")
    for i, s in enumerate(S, 1):
        for l in s["lines"]:
            if len(l) > 98 or any(len(x.split()) > 20 for x in l.replace("?", ".").replace(":", ":").split(". ")): print(i, len(l), l)
