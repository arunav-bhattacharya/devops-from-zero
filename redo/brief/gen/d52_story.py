"""The script of the film d52. Run: python3 redo/brief/gen/d52_story.py   writes videos/story/d52/story.json and commands.txt.
The numbers come from redo/brief/runs/d52."""
import json, pathlib
OUT = pathlib.Path(__file__).resolve().parents[3] / "videos/story/d52"
S = []


def step(title, picture, *lines, more=None, **k):
    d = {"title": title, **k, "picture": picture, "lines": list(lines)}
    if more: d["more"] = {str(a): b for a, b in more.items()}
    S.append(d)


step("The alarm that never rang",
     "Priya (cu9-balcony) stands on her balcony between her plants, with her phone. The phone shows the page “Bookshop”, the last page of an order: “A book about plants”, 1 book, the button “Order”. It is Saturday, 19:40 (the clock of the phone too). At “not possible” a red line comes on the page: “Order not possible”. Signs: Expected “Order saved” (green), Wrong “Order not possible” (red). Behind the scene, at “The team has an alarm”: a smoke detector on a ceiling, open, large and straight. Smoke goes up to it. Its label says “OK”. At “old name” the place for the battery gets visible, and it is empty and red. At “stays green” the label “OK” is still green, and the smoke is all around. At “The cure” a battery stands in this place, in green, a finger holds the test button, and the lamp is on. At “Alertmanager” a line goes from the lamp to a pager.",
     "On Saturday evening, Priya orders a book about plants. The shop says: order not possible.",
     "The disk of the order database became full at noon, so the shop cannot save new orders.",
     "The team has an alarm for exactly this. But nobody gets a call, and nobody comes until Monday.",
     "The alarm asks for a number with an old name. The new name is a little longer.",
     "So it finds no number, and no error comes. On its page, the alarm stays green.",
     "The cure: let each alarm ring one time, before you need it.",
     "Prometheus finds the problem, and Alertmanager decides who gets the call.",
     "In this video, you write an alarm, test it, and send it to the right person.",
     more={1: .5, 3: .6, 5: .6, 6: .5},
     open={"problem": "The disk of the order database is full, and nobody gets a call. The rule of the alarm asks for a metric with an old name, so it can never ring, and its page stays green.",
           "topic": "Alarms with Prometheus and Alertmanager", "promise": "You write an alarm, test it, and send it to the right person."})

step("Monday: a green page",
     "Flat. Monday, 08:30. Leo (grey hair, glasses, dark blue top) at his desk with a laptop. At “full disk” an upright disk, filled to the top in red, with the name “order disk”; at “old files” its level goes down to a third, and it gets green. At “collects” a card with the sign of Prometheus and “collects the numbers of each server”, at “rule” a card “An alarm is a rule for one number”. At “page with the alarms” the window of Prometheus, page Alerts, comes large: the group “bookshop”, its green badge “inactive (2)”, and the row DiskAlmostFull with a green line at its left. At “less than ten percent” a mark at 10% on the disk, with “ring below this line”. At “nothing free” the disk of Saturday (full, red, “Saturday 12:00”) stands beside the green row, and a question mark stands between them.",
     "On Monday morning, Leo finds the full disk. He removes old files, and the shop saves orders again.",
     "Then he wants to know why nobody got a call.",
     "Prometheus collects the numbers of each server. An alarm is a rule for one of these numbers.",
     "He opens the page with the alarms in Prometheus. The rule is there, and it is green.",
     "Its name is DiskAlmostFull. It must ring when less than ten percent of the disk is free.",
     "On Saturday, the disk had nothing free. So why did the rule stay green?",
     more={2: .4, 3: .5, 4: .4, 6: .7})

step("The same question on a laptop",
     "The black terminal, folder bookshop-watch: export COMPOSE_FILE=... with its four files, at “Four files”; then docker compose up -d --wait with only its last line (notes). Beside it come the things as signs: the shop, Prometheus, Alertmanager; at “one hundred megabytes” a small disk with “/orders, 100 MB”. Then typed: python3 ask.py 'node_filesystem_avail{mountpoint=\"/orders\"}' and its answer: no rows. At “no rows” these two words get a red mark. At “not an error” a sign “error” is crossed out in grey. At the last sentence the chain in three small cards: “no number”, “nothing is under the limit”, “the rule stays green”.",
     "Leo has the same setup on his laptop. Four files start the shop, Prometheus and the alarms.",
     "Here the order database has a very small disk: one hundred megabytes. Its name is slash orders.",
     "The rule asks for the free bytes of this disk, with the name node_filesystem_avail.",
     "Leo sends only this name to Prometheus, with no limit.",
     "The answer is: no rows. Prometheus has no number with this name.",
     "For Prometheus, this is not an error. No number is under the limit, so the rule stays green.",
     more={2: .4, 5: .6, 6: .6})

step("The right name",
     "At the left the server as a rack with its disk, and on it the small program “node exporter”; at “page” its page localhost:9100/metrics as a paper with lines. The terminal: curl -s localhost:9100/metrics | grep 'filesystem_avail.*orders' and its one line (notes; the line can wrap). At “move” the number is written in two forms on the page: 1.0481664e+08 = 104,816,640. At “bytes” the ending _bytes gets a blue mark. Then the two names stand one above the other, letter below letter: node_filesystem_avail (red) and node_filesystem_avail_bytes (green). At “old article” a page of a blog with the date 2017 and the old name comes, with an arrow to the file of the rule. Then the terminal, empty: python3 ask.py 'node_filesystem_avail_bytes{mountpoint=\"/orders\"}' and its row, with a green tick at the number.",
     "Where does this number come from? The node exporter gives it, a small program on each server.",
     "Leo opens its page, and looks for the free space of the disk slash orders.",
     "He finds one line with a number. The e and the eight mean: move the point eight places.",
     "It is about one hundred and five million. But the name is longer: it ends with the word bytes.",
     "Since version zero point sixteen, the node exporter writes the unit into the name.",
     "Leo copied his rule from an old article, with the old name. So the rule never worked, not one day.",
     "He asks again with the new name, and he gets a number: about one hundred and five million bytes.",
     more={1: .4, 3: .7, 4: .6, 6: .6, 7: .5})

step("The beeps at night",
     "Soft 3D: a hospital at night, seen from above at an angle. Four beds, each with a small device on a stand. In the middle the desk of the nurses, with a lamp, a telephone and a list; a nurse sits there. At “the heart” one device shows a heart line, and at “beeps” it gets red and rings. At “only beeps” no person stands at the device. At “the desk” the beep goes as a light to the desk. At “calls the doctor” the telephone lights up, and a doctor comes; at “empty bottle” a second device gives a small yellow light, and the nurse writes a line on the list “morning”. At “power fault” the lamp goes off and on, all devices beep at one time, and one single call goes to the doctor.",
     "Think of a hospital at night. A small device stands at each bed.",
     "It measures one thing, for example the heart. When the number is bad, it beeps.",
     "The device does not know who must come. It can only beep.",
     "The beep arrives at the desk of the nurses, and the desk decides who gets the call.",
     "For the heart, it calls the doctor at once. An empty bottle goes on the list for the morning.",
     "After a power fault, twenty devices beep. The doctor gets one call, not twenty.",
     more={3: .5, 5: .5, 6: .6}, shows="Hospital")

step("The device and the desk",
     "The same hospital at the left, small and calm. At the right the pairs come one after the other, each at its word: “device at the bed” with “rule in Prometheus” (sign of Prometheus), “desk of the nurses” with “Alertmanager”, “twenty beeps, one call” with “grouping”, “note: planned test, do not call” with “silence”. At “not connected” one device in the hospital has its plug beside it on the floor, and the nurse goes to it. At “never rings” the same place at the right: a rule with an empty dashed frame, and nobody looks at it, red. At the last sentence a finger holds the test button of a device.",
     "The rule in Prometheus is the device at the bed. Alertmanager is the desk.",
     "Twenty beeps and one call: this is called grouping.",
     "A note at a bed says: planned test, do not call. This is called a silence.",
     "One thing is different. A nurse sees a device that is not connected.",
     "Alertmanager does not see a rule that can never ring.",
     "So you must test each rule yourself.",
     more={1: .5, 3: .5, 5: .6, 6: .5}, shows="Hospital")

step("What is an alert rule?",
     "Flat again. The query grows large in the middle in three lines. First the fraction: node_filesystem_avail_bytes above, node_filesystem_size_bytes below, both with {mountpoint=\"/orders\"}; at “almost one” the disk beside it is almost empty, and the number 0.9996 comes. At “limit” < 0.10 comes behind the fraction in blue, and a line at 10% on the disk. At “no rows” the terminal shows the full query and its answer: no rows, with a green tick at “good news”. At “Each row” a small example at the side: three disks, two of them red, and two rows with two bells. At “alert rule” a wide card: “Alert rule = a query with a limit”. At the last sentence two cards stand in its place, side by side: “healthy disk: no rows” (green) and “wrong name: no rows” (red), and both have the same two words.",
     "How does a number become an alarm? Leo tries it first with a question to Prometheus, a query.",
     "He divides the free bytes by the size of the disk. The result is almost one: the disk is empty.",
     "Then he adds the limit: smaller than zero point one, so less than ten percent free.",
     "Now the answer is no rows. This is good news, because this disk is not full.",
     "When a row comes, the alarm begins. Each row is one alarm.",
     "This is called an alert rule: a query with a limit.",
     "But the old name also gives no rows. A healthy disk and a wrong name look the same.",
     more={1: .5, 3: .4, 5: .5, 6: .6, 7: .7})

step("The rule in its file",
     "The editor with the file prometheus/alarms/bookshop.yml, only the rule DiskAlmostFull (10 lines, still with the old names). Each word gets a blue mark at its sentence: alert, expr, severity: page, summary. At “pair” the label severity: page stands large below the editor, with “name” and “value” under its two parts. At “page” and at “ticket” two cards: “page: call a person now” with a pager and “ticket: read it in the morning” with a list; page is marked. At “puts the number” the piece {{ $value | humanizePercentage }} gets a mark and turns into 4.883% in a small message at the right. At “old names” the two names in expr get a red line. At the last sentence for: 2m gets a blue mark.",
     "The rule stands in a file. Behind alert is its name, and behind expr is the query.",
     "A label is a pair of a name and a value. The label severity says how urgent the alarm is.",
     "Here the value is page: call a person now. The other value is ticket: read it in the morning.",
     "The summary is the text of the message. Prometheus puts the number into it.",
     "In the file, the query still has the old names. Leo does not repair them now.",
     "First he wants a test that finds such a fault.",
     "One line is still open: the word for, with two minutes.",
     more={2: .6, 3: .5, 4: .4, 6: .5})

step("What does “for” do?",
     "A line of time from 0 to 5 minutes, and above it the free space of a disk as a line, with the limit at 10%. First example, grey: at “large file” the line falls under the limit for a short moment and comes back; a bell stays silent. Then the second example: the line falls under the limit at minute 2 and stays there. Three fields follow each other on the line of time, each at its word: “inactive” (green), “pending” (yellow, two minutes long), “firing” (red, a bell). At “goes away” the first example comes again: the field pending is cut at its middle, and a small clock goes back to 0.",
     "The word for gives a time. Here, the disk must stay under the limit for two minutes.",
     "Why? A program can write a large file, and delete it after some seconds.",
     "Nobody has to get up at night for this. So an alarm has three states.",
     "With no row, it is inactive. With the first row it is pending: it waits.",
     "After two minutes it is firing, and now the alarm goes out.",
     "If the row goes away before that, the clock goes back to zero.",
     more={1: .4, 3: .4, 5: .6, 6: .5})

step("A check that sees no fault",
     "The terminal: docker compose exec prometheus \\ and in the second line promtool check rules with the path, then its two lines (notes): SUCCESS: 2 rules found. At “second one” a small card: “CopyDown: a copy of the shop does not answer”. At “old names” the two old names stand beside the green word SUCCESS, in red. At “form” a sheet of paper with empty fields: alert, expr, for, each with a green tick; at “which names exist” one more field below, “Is this name there?”, with no tick, dashed and grey.",
     "Now to the test. Prometheus has a tool for its files, with the name promtool.",
     "Leo asks it to check the file. The answer is: success, two rules found.",
     "The second one, CopyDown, rings when a copy of the shop does not answer.",
     "But the first rule still has the old names, and promtool finds nothing wrong.",
     "This check reads only the form of the file. It does not know which names exist.",
     more={2: .4, 4: .5, 5: .6})

step("What is a rule test?",
     "The editor with prometheus/tests/bookshop_test.yml, in two pieces, one after the other, never the full file. First input_series: the values 50 50 5 5 5 5 5. At “for each minute” these seven numbers go out of the file onto a line of time, minute 0 to 6, as bars; at “limit” a dashed line at 10. The bars from minute 2 on are under it. Then the piece alert_rule_test: at “minute three” eval_time: 3m and exp_alerts: [] get a mark, and on the line of time a yellow field “pending” with an empty bell; at “minute five” eval_time: 5m, and a red bell with the text “Order disk: 5% free”. At the last sentence a clock turns five minutes very fast.",
     "A rule test is a small file with invented numbers, and with the alarm that must come.",
     "Leo writes one number of free space for each minute: fifty, fifty, and then only five.",
     "The disk has one hundred. So from minute two on, it is under the limit.",
     "At minute three, it is too early. The test expects no alarm.",
     "At minute five, the test expects DiskAlmostFull, with its text.",
     "The test needs no real disk, and it plays the five minutes in less than a second.",
     more={1: .5, 3: .4, 5: .5, 6: .4})

step("The test must know the real names",
     "Two ways into the test, above and below. Above, red: an arrow from the rule (old name) into the test; the test has the old name too, and its result is SUCCESS in grey with “proves nothing”. Below, green: an arrow from the page of the node exporter (new name) into the test. At “starts the test” typed: docker compose exec prometheus \\ and promtool test rules /etc/prometheus/tests/bookshop_test.yml, and its output, shortened (notes): FAILED, exp with DiskAlmostFull, got:[]. At “nothing came” got:[] gets a red mark. At “new names” the editor with the two lines of expr: _bytes comes into both in green. Then the terminal, empty: the same test, SUCCESS, green. Then docker compose restart prometheus.",
     "Now the important question: which names does Leo write into the test?",
     "If he copies them from the rule, both have the same fault. The green test then proves nothing.",
     "So he copies the names from the page of the node exporter. These names are real.",
     "He starts the test, and it fails: at minute five the alarm must come, and nothing came.",
     "This is what he wanted. The fault is visible, and it is not Saturday evening.",
     "He writes the new names into the rule. Now the test is green.",
     "Then he restarts Prometheus, and it reads the new rule.",
     more={2: .6, 4: .6, 5: .5, 6: .5})

step("What is Alertmanager?",
     "At the left Prometheus with a red bell (firing). At “does not call” a telephone beside it, crossed out. At “Alertmanager” its sign comes in the middle, larger, and an arrow with the bell goes to it. At “Many” two more signs of Prometheus come below the first one, small, and all three arrows go to the one Alertmanager. At “address” a small piece of prometheus/alarm.yml: alerting: ... targets: [\"alertmanager:9093\"], the last line with a blue mark. At the last sentence three empty cards at the right: “Who?”, “When?”, “How often?”.",
     "Now the rule can ring. But Prometheus does not call a person.",
     "It sends each firing alarm to another program: Alertmanager.",
     "Many Prometheus servers can use the same Alertmanager, so the rules for calls are in one place.",
     "In the file of Prometheus, two things are new: the folder with the alarms, and this address.",
     "Alertmanager answers three questions: who gets the message, when, and how often?",
     more={2: .5, 3: .4, 5: .6})

step("Who gets the message?",
     "Alertmanager at the left. At “receiver” two places at the right: a pager (“pager”) and a list (“tickets”). At “small script” both get the small note “receiver.py, prints only”. At “route” a way with a fork between them; the word “route” in blue. At “page” an alarm with the label severity=page goes on the upper way to the pager; at “All other” an alarm with severity=ticket goes on the lower way to the list. Beside it the piece of alertmanager/alertmanager.yml with route, receiver: tickets, matchers: [severity=\"page\"], receiver: pager; the lines light up with the two ways. Then the terminal: docker compose exec alertmanager amtool \\ and config routes test severity=page, with its answer: pager.",
     "The first question: who? A receiver is a place for messages, such as a pager, a chat or a mailbox.",
     "On his laptop, Leo has two receivers. Both are one small script that only prints the messages.",
     "A route decides which alarm goes to which receiver. It reads the labels of the alarm.",
     "Severity page goes to the pager, so a person gets a call now.",
     "All other alarms go to the tickets. Somebody reads them in the morning.",
     "The tool amtool can test a route. Leo asks for severity page, and the answer is: pager.",
     more={1: .5, 3: .5, 5: .4, 6: .4})

step("Let it ring",
     "At the left the small disk /orders; at “ninety-five megabytes” it fills from below up to 95, over the red line. The terminal: typed: docker compose exec redis fallocate -l 95M /data/big-file. At “ALERTS” python3 ask.py 'count by (alertname, alertstate) (ALERTS)' with alertstate=\"pending\"; at “firing” the same question again with \"firing\". Old lines go away. At “message” docker compose logs receiver with its lines (notes): PAGER: one message, 1 alarm, and RINGS DiskAlmostFull: Order disk: 4.883% free. A pager at the right rings, large, with this text. At “still takes orders” a small phone page “Order saved”, green. At “deletes” the terminal: docker compose exec redis rm /data/big-file; the disk is empty again. At the last sentence a small card “real server: limit 0.10 → 1.00, some minutes, then back”.",
     "Now the alarm must ring one time, on the full way. Leo writes a large file on the small disk.",
     "It has ninety-five megabytes, so only about five percent is free.",
     "Prometheus keeps its active alarms as a metric, ALERTS. Leo counts them: one alarm, pending.",
     "After two minutes, it is firing.",
     "About half a minute later, the message is at the pager: only four point nine percent is free.",
     "And the shop still takes orders. The alarm came before the damage.",
     "Leo deletes the file, because the test is over.",
     "On a real server, never fill the disk. Set the limit very high, and after the test set it back.",
     more={2: .4, 3: .6, 5: .7, 6: .6, 8: .5})

step("Many alarms, one message",
     "Three containers of the shop: shop, shop2, shop3. The terminal: docker compose stop shop2 shop3, with its two last lines; shop2 and shop3 turn grey. At “two alarms” two bells CopyDown go to Alertmanager. At “waits” a small clock of 30 seconds at Alertmanager, and both bells go into one envelope with the name CopyDown. At “one message” the envelope goes to the list “tickets”, and the terminal shows docker compose logs --tail 3 receiver with its three lines (notes): TICKETS: one message, 2 alarms, and two lines RINGS CopyDown. At “still sells” the first container is green, with small orange orders. At “fifty” fifty tiny bells go into the same one envelope. At “how often” a card “How often? Again after 4 hours” takes the place of the bells. Then docker compose start shop2 shop3, and all three are green.",
     "The second question: when? Three copies of the shop run, and Leo stops two of them.",
     "The rule CopyDown gives two rows, one for each copy. So two alarms are firing.",
     "Alertmanager waits thirty seconds, and puts alarms with the same name into one group.",
     "Then one message goes out, with both alarms in it. This is grouping.",
     "It goes to the tickets, not to the pager, because the third copy still sells books.",
     "If fifty copies stop at one time, it is still one message.",
     "The third question: how often? While the fault stays, the message comes again every four hours.",
     "Leo starts the two copies again.",
     more={3: .5, 4: .6, 6: .6, 7: .6})

step("What is a silence?",
     "Alertmanager in the middle, the two bells CopyDown at the left, the list and the pager at the right. The terminal: docker compose exec alertmanager \\ and amtool silence add alertname=CopyDown \\ and --duration=30m --comment=\"new version of the shop\", with its answer, a long id (notes). At “pause” a note is put on the way of CopyDown: “CopyDown, until 20:30, leo, new version of the shop”; end, name and reason get a mark at their words. At “no message” the two bells come to the note and stop there, grey; the list stays empty. At “full disk” a bell DiskAlmostFull passes on its own way to the pager. At the last sentence the clock goes to 20:30, and the note goes away by itself.",
     "Tonight, Leo installs a new version, and for some minutes two copies are away.",
     "He knows that CopyDown rings then. So he makes a silence.",
     "A silence is a planned pause for one alarm. It has an end, a name and a reason.",
     "He stops the two copies. In Prometheus both alarms are firing, but no message comes.",
     "All other alarms still ring. A full disk calls him now too.",
     "After thirty minutes, the silence ends by itself. Nobody can forget to remove it.",
     more={3: .6, 4: .5, 6: .6})

step("An alarm for no number",
     "The rule DiskAlmostFull at the left, green, with an empty dashed frame: “no rows”. At “node exporter stops” the small program goes dark and the frame gets empty again. At “absent” the word in blue, and two rows of a small table turn the answer around: “a number comes → no rows”, “no number comes → 1 row”. The terminal: python3 ask.py 'absent(node_filesystem_avail{mountpoint=\"/orders\"})' with its row, {mountpoint=\"/orders\"}  1. At “one more rule” the editor with the new rule DiskNumberMissing (alert, expr with the new name, for: 2m, severity: ticket), each line with a green plus. At the last sentence a small calendar: the first day has a bell, and the Saturday stands far to the right.",
     "One problem stays. Some day the name changes again, or the node exporter stops.",
     "Then the rule gets no number, and it is quiet again.",
     "PromQL, the language of the queries, has a function for this: absent. It turns the answer around.",
     "When a number comes, it gives no rows. When no number comes, it gives one row.",
     "Leo tries it with the old name, and now he gets a row.",
     "So he writes one more rule: tell me when the number of the order disk is missing.",
     "Such a rule finds a wrong name on its first day.",
     more={2: .5, 4: .6, 5: .4, 7: .6})

step("Who brings the rule into a cluster?",
     "The cluster as a large frame. At “runs in a cluster” the namespace “shop” with a container of the shop, at “Pod” Prometheus in its Pod, at the right. At “file” a small file bookshop.yml in this Pod, with a green plus; at “new Pod” the file is gone, a dashed red place, and below: “A new Pod, and the change is gone”. At “object” a sheet “bookshop, alert rule” in the namespace, and below: “The cluster keeps its objects”. At “files” the Pod shows the word “files”, and between the sheet and the Pod stands an empty dashed place with a question mark. At “operator” the sign of an operator comes into this place. At “PrometheusRule” this word comes on the sheet, a point goes from the sheet through the Operator to the Pod, and a rule file with a green tick is there.",
     "The shop of the team runs in a cluster, on Kubernetes. Prometheus runs there too, in a Pod.",
     "Leo can change a file in this Pod. But a new Pod starts without his change.",
     "So the rule must be an object, like a Deployment. The cluster keeps its objects.",
     "But Prometheus reads files, not objects. A program must stand between the two.",
     "Such a program is called an operator. It reads objects, and does the work of a person.",
     "The Prometheus Operator reads the object PrometheusRule, and makes a rule file for Prometheus.",
     more={2: .6, 4: .5, 5: .6, 6: .6})

step("A rule that nobody loads",
     "The same cluster: the sheet in the namespace “shop”, the Operator, Prometheus. The terminal: kubectl apply -f kubernetes/prometheusrule.yaml and “created”. At “not there” the page Rules of Prometheus, large and empty. At “more than one” two cards below: “Prometheus 1: rules of the shop” and “Prometheus 2: rules of another team”. At “looks only” a filter in front of Prometheus with “release: monitoring”; the sheet stands before it and has no label, red. Then typed: kubectl -n shop label prometheusrule bookshop release=monitoring, and “labeled”. The sheet gets the label in green and goes through the filter, and the group “bookshop” comes on the page Rules, with a green tick.",
     "Leo sends his rule to the cluster with kubectl apply. The answer is: created.",
     "But on the page Rules of Prometheus, the rule is not there. And no error comes.",
     "Why? A cluster can have more than one Prometheus, and each one has its own rules.",
     "So this Prometheus looks only for rules with the label release and the value monitoring.",
     "Leo adds the label. About half a minute later, the rule is there.",
     "So after each apply, look at the page Rules.",
     more={2: .6, 3: .4, 4: .6, 5: .5})

step("The way of an alarm",
     "One large picture with three fields from the left to the right: “watch”, “sort”, “call”. Watch: node exporter, Prometheus, and in it the alert rule. Sort: Alertmanager, and in it three small stations: group, silence, route. Call: pager and tickets. The parts come at their words. One red point (the alarm) goes the full way from the disk to the pager. At “one part is missing” one station goes dark, first the node exporter, then the rule, then the route; each time the point stops there, and the pager is silent. At “looks like good news” a green “OK” stands at the silent pager, and a red cross comes on it. At the last sentence the point goes the full way again, and the pager lights up in green.",
     "This is the full way, from the disk to a person.",
     "Watch: the node exporter gives the numbers, and Prometheus asks its rules every fifteen seconds.",
     "Sort: Alertmanager makes groups, looks for a silence, and takes the route.",
     "Call: the pager for now, the tickets for the morning.",
     "If one part is missing, the pager is silent. And this looks like good news.",
     "So one test must always go the full way.",
     more={1: .4, 4: .5, 5: .7})

step("When is a simpler thing enough?",
     "Four cases, one at each sentence, each with its own thing at the right: “one server” with a cloud and one bell (“alarm of the cloud provider”); “many servers, own numbers” with the signs of Prometheus and Alertmanager; “nobody must act” with a graph on a dashboard and no bell; “the full monitoring stops” with a small lamp outside of the frame, far from Prometheus (“check from outside”). The first and the third have a grey frame with a green tick “simpler”.",
     "When do you need all this, and when is a simpler thing enough?",
     "For one server, an alarm of your cloud provider for the disk is enough. Let it ring one time too.",
     "Take Prometheus and Alertmanager when you have many servers, or numbers of your own app.",
     "If nobody has to do anything, you need no alarm. A graph is enough.",
     "And one check must come from outside, because a dead Prometheus cannot call you.",
     more={2: .5, 4: .5})

step("Dos and don’ts",
     "Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “Let each rule ring one time”, “Test with the names of the exporter”, “An absent rule for each important number”. Do not: “Every alarm to the pager”, “A rule with no for”, “Delete a rule for planned work”. Each line comes at its sentence.",
     "Do this: let each rule ring one time, because a quiet rule can be a broken rule.",
     "Do this: copy the names for a test from the exporter, because the rule itself can be wrong.",
     "Do this: write an absent rule for each important number, because no number is not a good number.",
     "Do not do this: send all alarms to the pager. After ten useless calls, nobody listens.",
     "Do not do this: write a rule with no time. Then each short peak calls a person.",
     "And do not delete a rule for planned work. Make a silence, because it ends by itself.")

step("The order is saved",
     "First Leo at his desk, Friday, 15:10: the order disk is at 9% free, red line. His pager rings, with the real form of the message: “DiskAlmostFull: Order disk: 9% free”. He removes files, and the disk gets green. Then Priya (cu9-balcony) on her balcony, Saturday, 19:40: the same page as in the opening, now “Order saved” in green. Beside it, small, the smoke detector of the opening with its battery and the lamp. Below two steps for the viewer: “1. Take the query of one important alarm, without its limit” and “2. No rows? This alarm can never ring.” A small note: Example numbers.",
     "Some weeks later, on a Friday afternoon, the order disk is almost full again.",
     "But now the pager rings. Leo removes old files, and the disk has room.",
     "On Saturday evening, Priya orders her next book about plants. The shop says: order saved.",
     "Now it is your turn. Take one important alarm.",
     "Put its query into Prometheus, without the limit.",
     "If the answer is empty, this alarm can never ring.",
     more={2: .6, 3: .6, 5: .4})

STORY = {
    "slug": "d52-concept", "lesson": "d52", "title": "Alarms with Prometheus and Alertmanager",
    "claim": "A rule with a wrong name shows no error and never rings, so let each alarm ring one time.",
    "idea": "Priya cannot order her book, because the disk of the order database is full. The alarm for the disk asks for a metric with an old name, so it never rang. The hospital at night shows one time, in steps 5 and 6, who beeps and who decides about the call. After that, the story is only the work of Leo: the rule DiskAlmostFull, first with the old name, then with the right name, tested, sent to the pager, and moved into a cluster.",
    "map": [["The rule in Prometheus", "The device at the bed, which beeps"], ["Alertmanager", "The desk of the nurses, which decides who gets the call"],
            ["Grouping", "Twenty beeps after a power fault, one call"], ["Routing", "The heart goes to the doctor, the empty bottle to the morning list"], ["A silence", "The note: planned test, do not call"]],
    "limits": [
        "A nurse sees a device that is not connected. Alertmanager does not see a rule that never rings. Step 6 says this.",
        "The bookshop, Priya, the days and times, the old article and the 9 percent of the last step are examples.",
        "Each terminal line comes from a real run (redo/brief/runs/d52) of the lab labs/bookshop-watch. The order database of the lab is Redis, and its disk of 100 megabytes lies in memory.",
        "The new names came with node exporter 0.16.0, in 2018. So the rule comes from an old article, not from an update of last week.",
        "The two minutes, the ten percent and the thirty seconds are the settings of the lab. A real disk needs a limit that gives a person enough time.",
        "The label release is a setting of the Helm chart kube-prometheus-stack, not a rule of the Operator. So step 20 says: this Prometheus looks for it.",
        "Inhibition and the timers group_interval and repeat_interval are only on the page."],
    "poster": "1.96", "fine": ["morning", "nothing", "firing", "pending", "missing", "evening", "during", "grouping", "monitoring", "string", "ring", "thing"],
    "say": {"PromQL": "prom Q L", "node_filesystem_avail": "node file system avail", "DiskAlmostFull": "disk almost full", "CopyDown": "copy down", "promtool": "prom tool", "amtool": "A M tool",
            "Alertmanager": "alert manager", "expr": "expression", "kubectl": "cube control", "PrometheusRule": "Prometheus rule"},
    "view": {"open": [1], "analogy": [5, 6], "back": [7], "job": [10, 18], "where": [2, 8, 14, 20], "when": [22], "dos": [23],
             "hard": {"a wrong name gives no error": [3, 7], "pending and firing": [9], "a test that proves nothing": [10, 12], "who gets the message": [13, 14], "no number is not a good number": [18]}},
    "steps": S}

X = "docker compose exec "
COMMANDS = ["export COMPOSE_FILE=compose.yaml:compose.watch.yaml:compose.query.yaml:compose.alarm.yaml", "docker compose up -d --wait",
    "python3 ask.py 'node_filesystem_avail{mountpoint=\"/orders\"}'", "curl -s localhost:9100/metrics | grep 'filesystem_avail.*orders'",
    "python3 ask.py 'node_filesystem_avail_bytes{mountpoint=\"/orders\"}'",
    "python3 ask.py '\n  node_filesystem_avail_bytes{mountpoint=\"/orders\"}\n  / node_filesystem_size_bytes{mountpoint=\"/orders\"}'",
    "python3 ask.py '\n  node_filesystem_avail_bytes{mountpoint=\"/orders\"}\n  / node_filesystem_size_bytes{mountpoint=\"/orders\"} < 0.10'",
    X + "prometheus \\\n  promtool check rules /etc/prometheus/alarms/bookshop.yml", X + "prometheus \\\n  promtool test rules /etc/prometheus/tests/bookshop_test.yml",
    "docker compose restart prometheus", X + "alertmanager amtool \\\n  config routes test severity=page", X + "redis fallocate -l 95M /data/big-file",
    "python3 ask.py 'count by (alertname, alertstate) (ALERTS)'", "docker compose logs receiver", X + "redis rm /data/big-file", "docker compose stop shop2 shop3",
    "docker compose logs --tail 3 receiver", "docker compose start shop2 shop3",
    X + "alertmanager \\\n  amtool silence add alertname=CopyDown \\\n  --duration=30m --comment=\"new version of the shop\"",
    "python3 ask.py 'absent(node_filesystem_avail{mountpoint=\"/orders\"})'", "kubectl apply -f kubernetes/prometheusrule.yaml",
    "kubectl -n shop label prometheusrule bookshop release=monitoring"]

if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    (OUT / "story.json").write_text(json.dumps(STORY, indent=1, ensure_ascii=False) + "\n")
    (OUT / "commands.txt").write_text("\n\n".join(COMMANDS) + "\n")
    w = [sum(len(l.split()) for l in s["lines"]) for s in S]
    print(len(S), "steps", sum(w), "words")
    for i, s in enumerate(S, 1):
        for l in s["lines"]:
            if len(l) > 98 or any(len(x.split()) > 20 for x in l.replace("?", ".").replace(":", ":").split(". ")): print(i, len(l), l)
