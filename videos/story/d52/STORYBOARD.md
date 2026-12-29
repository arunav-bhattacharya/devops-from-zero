# Alarms with Prometheus and Alertmanager: storyboard

**Claim:** A rule with a wrong name shows no error and never rings, so let each alarm ring one time.

**The idea:** Priya cannot order her book, because the disk of the order database is full. The alarm for the disk asks for a metric with an old name, so it never rang. The hospital at night shows one time, in steps 5 and 6, who beeps and who decides about the call. After that, the story is only the work of Leo: the rule DiskAlmostFull, first with the old name, then with the right name, tested, sent to the pager, and moved into a cluster.

| Real thing | In the story |
|---|---|
| The rule in Prometheus | The device at the bed, which beeps |
| Alertmanager | The desk of the nurses, which decides who gets the call |
| Grouping | Twenty beeps after a power fault, one call |
| Routing | The heart goes to the doctor, the empty bottle to the morning list |
| A silence | The note: planned test, do not call |

## Where the comparison stops

1. A nurse sees a device that is not connected. Alertmanager does not see a rule that never rings. Step 6 says this.
2. The bookshop, Priya, the days and times, the old article and the 9 percent of the last step are examples.
3. Each terminal line comes from a real run (redo/brief/runs/d52) of the lab labs/bookshop-watch. The order database of the lab is Redis, and its disk of 100 megabytes lies in memory.
4. The new names came with node exporter 0.16.0, in 2018. So the rule comes from an old article, not from an update of last week.
5. The two minutes, the ten percent and the thirty seconds are the settings of the lab. A real disk needs a limit that gives a person enough time.
6. The label release is a setting of the Helm chart kube-prometheus-stack, not a rule of the Operator. So step 20 says: this Prometheus looks for it.
7. Inhibition and the timers group_interval and repeat_interval are only on the page.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The alarm that never rang |  | 45 s |
| 2 | Monday: a green page |  | 34 s |
| 3 | The same question on a laptop |  | 33 s |
| 4 | The right name |  | 44 s |
| 5 | The beeps at night | Hospital | 33 s |
| 6 | The device and the desk | Hospital | 27 s |
| 7 | What is an alert rule? |  | 40 s |
| 8 | The rule in its file |  | 39 s |
| 9 | What does “for” do? |  | 32 s |
| 10 | A check that sees no fault |  | 27 s |
| 11 | What is a rule test? |  | 32 s |
| 12 | The test must know the real names |  | 37 s |
| 13 | What is Alertmanager? |  | 26 s |
| 14 | Who gets the message? |  | 35 s |
| 15 | Let it ring |  | 41 s |
| 16 | Many alarms, one message |  | 40 s |
| 17 | What is a silence? |  | 32 s |
| 18 | An alarm for no number |  | 37 s |
| 19 | Who brings the rule into a cluster? |  | 34 s |
| 20 | A rule that nobody loads |  | 31 s |
| 21 | The way of an alarm |  | 28 s |
| 22 | When is a simpler thing enough? |  | 28 s |
| 23 | Dos and don’ts |  | 37 s |
| 24 | The order is saved |  | 27 s |

Total: about 13:41.

### 1. The alarm that never rang

**Picture:** Priya (cu9-balcony) stands on her balcony between her plants, with her phone. The phone shows the page “Bookshop”, the last page of an order: “A book about plants”, 1 book, the button “Order”. It is Saturday, 19:40 (the clock of the phone too). At “not possible” a red line comes on the page: “Order not possible”. Signs: Expected “Order saved” (green), Wrong “Order not possible” (red). Behind the scene, at “The team has an alarm”: a smoke detector on a ceiling, open, large and straight. Smoke goes up to it. Its label says “OK”. At “old name” the place for the battery gets visible, and it is empty and red. At “stays green” the label “OK” is still green, and the smoke is all around. At “The cure” a battery stands in this place, in green, a finger holds the test button, and the lamp is on. At “Alertmanager” a line goes from the lamp to a pager.

1. On Saturday evening, Priya orders a book about plants. The shop says: order not possible.
2. The disk of the order database became full at noon, so the shop cannot save new orders.
3. The team has an alarm for exactly this. But nobody gets a call, and nobody comes until Monday.
4. The alarm asks for a number with an old name. The new name is a little longer.
5. So it finds no number, and no error comes. On its page, the alarm stays green.
6. The cure: let each alarm ring one time, before you need it.
7. Prometheus finds the problem, and Alertmanager decides who gets the call.
8. In this video, you write an alarm, test it, and send it to the right person.

### 2. Monday: a green page

**Picture:** Flat. Monday, 08:30. Leo (grey hair, glasses, dark blue top) at his desk with a laptop. At “full disk” an upright disk, filled to the top in red, with the name “order disk”; at “old files” its level goes down to a third, and it gets green. At “collects” a card with the sign of Prometheus and “collects the numbers of each server”, at “rule” a card “An alarm is a rule for one number”. At “page with the alarms” the window of Prometheus, page Alerts, comes large: the group “bookshop”, its green badge “inactive (2)”, and the row DiskAlmostFull with a green line at its left. At “less than ten percent” a mark at 10% on the disk, with “ring below this line”. At “nothing free” the disk of Saturday (full, red, “Saturday 12:00”) stands beside the green row, and a question mark stands between them.

1. On Monday morning, Leo finds the full disk. He removes old files, and the shop saves orders again.
2. Then he wants to know why nobody got a call.
3. Prometheus collects the numbers of each server. An alarm is a rule for one of these numbers.
4. He opens the page with the alarms in Prometheus. The rule is there, and it is green.
5. Its name is DiskAlmostFull. It must ring when less than ten percent of the disk is free.
6. On Saturday, the disk had nothing free. So why did the rule stay green?

### 3. The same question on a laptop

**Picture:** The black terminal, folder bookshop-watch: export COMPOSE_FILE=... with its four files, at “Four files”; then docker compose up -d --wait with only its last line (notes). Beside it come the things as signs: the shop, Prometheus, Alertmanager; at “one hundred megabytes” a small disk with “/orders, 100 MB”. Then typed: python3 ask.py 'node_filesystem_avail{mountpoint="/orders"}' and its answer: no rows. At “no rows” these two words get a red mark. At “not an error” a sign “error” is crossed out in grey. At the last sentence the chain in three small cards: “no number”, “nothing is under the limit”, “the rule stays green”.

1. Leo has the same setup on his laptop. Four files start the shop, Prometheus and the alarms.
2. Here the order database has a very small disk: one hundred megabytes. Its name is slash orders.
3. The rule asks for the free bytes of this disk, with the name node_filesystem_avail.
4. Leo sends only this name to Prometheus, with no limit.
5. The answer is: no rows. Prometheus has no number with this name.
6. For Prometheus, this is not an error. No number is under the limit, so the rule stays green.

### 4. The right name

**Picture:** At the left the server as a rack with its disk, and on it the small program “node exporter”; at “page” its page localhost:9100/metrics as a paper with lines. The terminal: curl -s localhost:9100/metrics | grep 'filesystem_avail.*orders' and its one line (notes; the line can wrap). At “move” the number is written in two forms on the page: 1.0481664e+08 = 104,816,640. At “bytes” the ending _bytes gets a blue mark. Then the two names stand one above the other, letter below letter: node_filesystem_avail (red) and node_filesystem_avail_bytes (green). At “old article” a page of a blog with the date 2017 and the old name comes, with an arrow to the file of the rule. Then the terminal, empty: python3 ask.py 'node_filesystem_avail_bytes{mountpoint="/orders"}' and its row, with a green tick at the number.

1. Where does this number come from? The node exporter gives it, a small program on each server.
2. Leo opens its page, and looks for the free space of the disk slash orders.
3. He finds one line with a number. The e and the eight mean: move the point eight places.
4. It is about one hundred and five million. But the name is longer: it ends with the word bytes.
5. Since version zero point sixteen, the node exporter writes the unit into the name.
6. Leo copied his rule from an old article, with the old name. So the rule never worked, not one day.
7. He asks again with the new name, and he gets a number: about one hundred and five million bytes.

### 5. The beeps at night

**Picture:** Soft 3D: a hospital at night, seen from above at an angle. Four beds, each with a small device on a stand. In the middle the desk of the nurses, with a lamp, a telephone and a list; a nurse sits there. At “the heart” one device shows a heart line, and at “beeps” it gets red and rings. At “only beeps” no person stands at the device. At “the desk” the beep goes as a light to the desk. At “calls the doctor” the telephone lights up, and a doctor comes; at “empty bottle” a second device gives a small yellow light, and the nurse writes a line on the list “morning”. At “power fault” the lamp goes off and on, all devices beep at one time, and one single call goes to the doctor.

1. Think of a hospital at night. A small device stands at each bed.
2. It measures one thing, for example the heart. When the number is bad, it beeps.
3. The device does not know who must come. It can only beep.
4. The beep arrives at the desk of the nurses, and the desk decides who gets the call.
5. For the heart, it calls the doctor at once. An empty bottle goes on the list for the morning.
6. After a power fault, twenty devices beep. The doctor gets one call, not twenty.

### 6. The device and the desk

**Picture:** The same hospital at the left, small and calm. At the right the pairs come one after the other, each at its word: “device at the bed” with “rule in Prometheus” (sign of Prometheus), “desk of the nurses” with “Alertmanager”, “twenty beeps, one call” with “grouping”, “note: planned test, do not call” with “silence”. At “not connected” one device in the hospital has its plug beside it on the floor, and the nurse goes to it. At “never rings” the same place at the right: a rule with an empty dashed frame, and nobody looks at it, red. At the last sentence a finger holds the test button of a device.

1. The rule in Prometheus is the device at the bed. Alertmanager is the desk.
2. Twenty beeps and one call: this is called grouping.
3. A note at a bed says: planned test, do not call. This is called a silence.
4. One thing is different. A nurse sees a device that is not connected.
5. Alertmanager does not see a rule that can never ring.
6. So you must test each rule yourself.

### 7. What is an alert rule?

**Picture:** Flat again. The query grows large in the middle in three lines. First the fraction: node_filesystem_avail_bytes above, node_filesystem_size_bytes below, both with {mountpoint="/orders"}; at “almost one” the disk beside it is almost empty, and the number 0.9996 comes. At “limit” < 0.10 comes behind the fraction in blue, and a line at 10% on the disk. At “no rows” the terminal shows the full query and its answer: no rows, with a green tick at “good news”. At “Each row” a small example at the side: three disks, two of them red, and two rows with two bells. At “alert rule” a wide card: “Alert rule = a query with a limit”. At the last sentence two cards stand in its place, side by side: “healthy disk: no rows” (green) and “wrong name: no rows” (red), and both have the same two words.

1. How does a number become an alarm? Leo tries it first with a question to Prometheus, a query.
2. He divides the free bytes by the size of the disk. The result is almost one: the disk is empty.
3. Then he adds the limit: smaller than zero point one, so less than ten percent free.
4. Now the answer is no rows. This is good news, because this disk is not full.
5. When a row comes, the alarm begins. Each row is one alarm.
6. This is called an alert rule: a query with a limit.
7. But the old name also gives no rows. A healthy disk and a wrong name look the same.

### 8. The rule in its file

**Picture:** The editor with the file prometheus/alarms/bookshop.yml, only the rule DiskAlmostFull (10 lines, still with the old names). Each word gets a blue mark at its sentence: alert, expr, severity: page, summary. At “pair” the label severity: page stands large below the editor, with “name” and “value” under its two parts. At “page” and at “ticket” two cards: “page: call a person now” with a pager and “ticket: read it in the morning” with a list; page is marked. At “puts the number” the piece {{ $value | humanizePercentage }} gets a mark and turns into 4.883% in a small message at the right. At “old names” the two names in expr get a red line. At the last sentence for: 2m gets a blue mark.

1. The rule stands in a file. Behind alert is its name, and behind expr is the query.
2. A label is a pair of a name and a value. The label severity says how urgent the alarm is.
3. Here the value is page: call a person now. The other value is ticket: read it in the morning.
4. The summary is the text of the message. Prometheus puts the number into it.
5. In the file, the query still has the old names. Leo does not repair them now.
6. First he wants a test that finds such a fault.
7. One line is still open: the word for, with two minutes.

### 9. What does “for” do?

**Picture:** A line of time from 0 to 5 minutes, and above it the free space of a disk as a line, with the limit at 10%. First example, grey: at “large file” the line falls under the limit for a short moment and comes back; a bell stays silent. Then the second example: the line falls under the limit at minute 2 and stays there. Three fields follow each other on the line of time, each at its word: “inactive” (green), “pending” (yellow, two minutes long), “firing” (red, a bell). At “goes away” the first example comes again: the field pending is cut at its middle, and a small clock goes back to 0.

1. The word for gives a time. Here, the disk must stay under the limit for two minutes.
2. Why? A program can write a large file, and delete it after some seconds.
3. Nobody has to get up at night for this. So an alarm has three states.
4. With no row, it is inactive. With the first row it is pending: it waits.
5. After two minutes it is firing, and now the alarm goes out.
6. If the row goes away before that, the clock goes back to zero.

### 10. A check that sees no fault

**Picture:** The terminal: docker compose exec prometheus \ and in the second line promtool check rules with the path, then its two lines (notes): SUCCESS: 2 rules found. At “second one” a small card: “CopyDown: a copy of the shop does not answer”. At “old names” the two old names stand beside the green word SUCCESS, in red. At “form” a sheet of paper with empty fields: alert, expr, for, each with a green tick; at “which names exist” one more field below, “Is this name there?”, with no tick, dashed and grey.

1. Now to the test. Prometheus has a tool for its files, with the name promtool.
2. Leo asks it to check the file. The answer is: success, two rules found.
3. The second one, CopyDown, rings when a copy of the shop does not answer.
4. But the first rule still has the old names, and promtool finds nothing wrong.
5. This check reads only the form of the file. It does not know which names exist.

### 11. What is a rule test?

**Picture:** The editor with prometheus/tests/bookshop_test.yml, in two pieces, one after the other, never the full file. First input_series: the values 50 50 5 5 5 5 5. At “for each minute” these seven numbers go out of the file onto a line of time, minute 0 to 6, as bars; at “limit” a dashed line at 10. The bars from minute 2 on are under it. Then the piece alert_rule_test: at “minute three” eval_time: 3m and exp_alerts: [] get a mark, and on the line of time a yellow field “pending” with an empty bell; at “minute five” eval_time: 5m, and a red bell with the text “Order disk: 5% free”. At the last sentence a clock turns five minutes very fast.

1. A rule test is a small file with invented numbers, and with the alarm that must come.
2. Leo writes one number of free space for each minute: fifty, fifty, and then only five.
3. The disk has one hundred. So from minute two on, it is under the limit.
4. At minute three, it is too early. The test expects no alarm.
5. At minute five, the test expects DiskAlmostFull, with its text.
6. The test needs no real disk, and it plays the five minutes in less than a second.

### 12. The test must know the real names

**Picture:** Two ways into the test, above and below. Above, red: an arrow from the rule (old name) into the test; the test has the old name too, and its result is SUCCESS in grey with “proves nothing”. Below, green: an arrow from the page of the node exporter (new name) into the test. At “starts the test” typed: docker compose exec prometheus \ and promtool test rules /etc/prometheus/tests/bookshop_test.yml, and its output, shortened (notes): FAILED, exp with DiskAlmostFull, got:[]. At “nothing came” got:[] gets a red mark. At “new names” the editor with the two lines of expr: _bytes comes into both in green. Then the terminal, empty: the same test, SUCCESS, green. Then docker compose restart prometheus.

1. Now the important question: which names does Leo write into the test?
2. If he copies them from the rule, both have the same fault. The green test then proves nothing.
3. So he copies the names from the page of the node exporter. These names are real.
4. He starts the test, and it fails: at minute five the alarm must come, and nothing came.
5. This is what he wanted. The fault is visible, and it is not Saturday evening.
6. He writes the new names into the rule. Now the test is green.
7. Then he restarts Prometheus, and it reads the new rule.

### 13. What is Alertmanager?

**Picture:** At the left Prometheus with a red bell (firing). At “does not call” a telephone beside it, crossed out. At “Alertmanager” its sign comes in the middle, larger, and an arrow with the bell goes to it. At “Many” two more signs of Prometheus come below the first one, small, and all three arrows go to the one Alertmanager. At “address” a small piece of prometheus/alarm.yml: alerting: ... targets: ["alertmanager:9093"], the last line with a blue mark. At the last sentence three empty cards at the right: “Who?”, “When?”, “How often?”.

1. Now the rule can ring. But Prometheus does not call a person.
2. It sends each firing alarm to another program: Alertmanager.
3. Many Prometheus servers can use the same Alertmanager, so the rules for calls are in one place.
4. In the file of Prometheus, two things are new: the folder with the alarms, and this address.
5. Alertmanager answers three questions: who gets the message, when, and how often?

### 14. Who gets the message?

**Picture:** Alertmanager at the left. At “receiver” two places at the right: a pager (“pager”) and a list (“tickets”). At “small script” both get the small note “receiver.py, prints only”. At “route” a way with a fork between them; the word “route” in blue. At “page” an alarm with the label severity=page goes on the upper way to the pager; at “All other” an alarm with severity=ticket goes on the lower way to the list. Beside it the piece of alertmanager/alertmanager.yml with route, receiver: tickets, matchers: [severity="page"], receiver: pager; the lines light up with the two ways. Then the terminal: docker compose exec alertmanager amtool \ and config routes test severity=page, with its answer: pager.

1. The first question: who? A receiver is a place for messages, such as a pager, a chat or a mailbox.
2. On his laptop, Leo has two receivers. Both are one small script that only prints the messages.
3. A route decides which alarm goes to which receiver. It reads the labels of the alarm.
4. Severity page goes to the pager, so a person gets a call now.
5. All other alarms go to the tickets. Somebody reads them in the morning.
6. The tool amtool can test a route. Leo asks for severity page, and the answer is: pager.

### 15. Let it ring

**Picture:** At the left the small disk /orders; at “ninety-five megabytes” it fills from below up to 95, over the red line. The terminal: typed: docker compose exec redis fallocate -l 95M /data/big-file. At “ALERTS” python3 ask.py 'count by (alertname, alertstate) (ALERTS)' with alertstate="pending"; at “firing” the same question again with "firing". Old lines go away. At “message” docker compose logs receiver with its lines (notes): PAGER: one message, 1 alarm, and RINGS DiskAlmostFull: Order disk: 4.883% free. A pager at the right rings, large, with this text. At “still takes orders” a small phone page “Order saved”, green. At “deletes” the terminal: docker compose exec redis rm /data/big-file; the disk is empty again. At the last sentence a small card “real server: limit 0.10 → 1.00, some minutes, then back”.

1. Now the alarm must ring one time, on the full way. Leo writes a large file on the small disk.
2. It has ninety-five megabytes, so only about five percent is free.
3. Prometheus keeps its active alarms as a metric, ALERTS. Leo counts them: one alarm, pending.
4. After two minutes, it is firing.
5. About half a minute later, the message is at the pager: only four point nine percent is free.
6. And the shop still takes orders. The alarm came before the damage.
7. Leo deletes the file, because the test is over.
8. On a real server, never fill the disk. Set the limit very high, and after the test set it back.

### 16. Many alarms, one message

**Picture:** Three containers of the shop: shop, shop2, shop3. The terminal: docker compose stop shop2 shop3, with its two last lines; shop2 and shop3 turn grey. At “two alarms” two bells CopyDown go to Alertmanager. At “waits” a small clock of 30 seconds at Alertmanager, and both bells go into one envelope with the name CopyDown. At “one message” the envelope goes to the list “tickets”, and the terminal shows docker compose logs --tail 3 receiver with its three lines (notes): TICKETS: one message, 2 alarms, and two lines RINGS CopyDown. At “still sells” the first container is green, with small orange orders. At “fifty” fifty tiny bells go into the same one envelope. At “how often” a card “How often? Again after 4 hours” takes the place of the bells. Then docker compose start shop2 shop3, and all three are green.

1. The second question: when? Three copies of the shop run, and Leo stops two of them.
2. The rule CopyDown gives two rows, one for each copy. So two alarms are firing.
3. Alertmanager waits thirty seconds, and puts alarms with the same name into one group.
4. Then one message goes out, with both alarms in it. This is grouping.
5. It goes to the tickets, not to the pager, because the third copy still sells books.
6. If fifty copies stop at one time, it is still one message.
7. The third question: how often? While the fault stays, the message comes again every four hours.
8. Leo starts the two copies again.

### 17. What is a silence?

**Picture:** Alertmanager in the middle, the two bells CopyDown at the left, the list and the pager at the right. The terminal: docker compose exec alertmanager \ and amtool silence add alertname=CopyDown \ and --duration=30m --comment="new version of the shop", with its answer, a long id (notes). At “pause” a note is put on the way of CopyDown: “CopyDown, until 20:30, leo, new version of the shop”; end, name and reason get a mark at their words. At “no message” the two bells come to the note and stop there, grey; the list stays empty. At “full disk” a bell DiskAlmostFull passes on its own way to the pager. At the last sentence the clock goes to 20:30, and the note goes away by itself.

1. Tonight, Leo installs a new version, and for some minutes two copies are away.
2. He knows that CopyDown rings then. So he makes a silence.
3. A silence is a planned pause for one alarm. It has an end, a name and a reason.
4. He stops the two copies. In Prometheus both alarms are firing, but no message comes.
5. All other alarms still ring. A full disk calls him now too.
6. After thirty minutes, the silence ends by itself. Nobody can forget to remove it.

### 18. An alarm for no number

**Picture:** The rule DiskAlmostFull at the left, green, with an empty dashed frame: “no rows”. At “node exporter stops” the small program goes dark and the frame gets empty again. At “absent” the word in blue, and two rows of a small table turn the answer around: “a number comes → no rows”, “no number comes → 1 row”. The terminal: python3 ask.py 'absent(node_filesystem_avail{mountpoint="/orders"})' with its row, {mountpoint="/orders"}  1. At “one more rule” the editor with the new rule DiskNumberMissing (alert, expr with the new name, for: 2m, severity: ticket), each line with a green plus. At the last sentence a small calendar: the first day has a bell, and the Saturday stands far to the right.

1. One problem stays. Some day the name changes again, or the node exporter stops.
2. Then the rule gets no number, and it is quiet again.
3. PromQL, the language of the queries, has a function for this: absent. It turns the answer around.
4. When a number comes, it gives no rows. When no number comes, it gives one row.
5. Leo tries it with the old name, and now he gets a row.
6. So he writes one more rule: tell me when the number of the order disk is missing.
7. Such a rule finds a wrong name on its first day.

### 19. Who brings the rule into a cluster?

**Picture:** The cluster as a large frame. At “runs in a cluster” the namespace “shop” with a container of the shop, at “Pod” Prometheus in its Pod, at the right. At “file” a small file bookshop.yml in this Pod, with a green plus; at “new Pod” the file is gone, a dashed red place, and below: “A new Pod, and the change is gone”. At “object” a sheet “bookshop, alert rule” in the namespace, and below: “The cluster keeps its objects”. At “files” the Pod shows the word “files”, and between the sheet and the Pod stands an empty dashed place with a question mark. At “operator” the sign of an operator comes into this place. At “PrometheusRule” this word comes on the sheet, a point goes from the sheet through the Operator to the Pod, and a rule file with a green tick is there.

1. The shop of the team runs in a cluster, on Kubernetes. Prometheus runs there too, in a Pod.
2. Leo can change a file in this Pod. But a new Pod starts without his change.
3. So the rule must be an object, like a Deployment. The cluster keeps its objects.
4. But Prometheus reads files, not objects. A program must stand between the two.
5. Such a program is called an operator. It reads objects, and does the work of a person.
6. The Prometheus Operator reads the object PrometheusRule, and makes a rule file for Prometheus.

### 20. A rule that nobody loads

**Picture:** The same cluster: the sheet in the namespace “shop”, the Operator, Prometheus. The terminal: kubectl apply -f kubernetes/prometheusrule.yaml and “created”. At “not there” the page Rules of Prometheus, large and empty. At “more than one” two cards below: “Prometheus 1: rules of the shop” and “Prometheus 2: rules of another team”. At “looks only” a filter in front of Prometheus with “release: monitoring”; the sheet stands before it and has no label, red. Then typed: kubectl -n shop label prometheusrule bookshop release=monitoring, and “labeled”. The sheet gets the label in green and goes through the filter, and the group “bookshop” comes on the page Rules, with a green tick.

1. Leo sends his rule to the cluster with kubectl apply. The answer is: created.
2. But on the page Rules of Prometheus, the rule is not there. And no error comes.
3. Why? A cluster can have more than one Prometheus, and each one has its own rules.
4. So this Prometheus looks only for rules with the label release and the value monitoring.
5. Leo adds the label. About half a minute later, the rule is there.
6. So after each apply, look at the page Rules.

### 21. The way of an alarm

**Picture:** One large picture with three fields from the left to the right: “watch”, “sort”, “call”. Watch: node exporter, Prometheus, and in it the alert rule. Sort: Alertmanager, and in it three small stations: group, silence, route. Call: pager and tickets. The parts come at their words. One red point (the alarm) goes the full way from the disk to the pager. At “one part is missing” one station goes dark, first the node exporter, then the rule, then the route; each time the point stops there, and the pager is silent. At “looks like good news” a green “OK” stands at the silent pager, and a red cross comes on it. At the last sentence the point goes the full way again, and the pager lights up in green.

1. This is the full way, from the disk to a person.
2. Watch: the node exporter gives the numbers, and Prometheus asks its rules every fifteen seconds.
3. Sort: Alertmanager makes groups, looks for a silence, and takes the route.
4. Call: the pager for now, the tickets for the morning.
5. If one part is missing, the pager is silent. And this looks like good news.
6. So one test must always go the full way.

### 22. When is a simpler thing enough?

**Picture:** Four cases, one at each sentence, each with its own thing at the right: “one server” with a cloud and one bell (“alarm of the cloud provider”); “many servers, own numbers” with the signs of Prometheus and Alertmanager; “nobody must act” with a graph on a dashboard and no bell; “the full monitoring stops” with a small lamp outside of the frame, far from Prometheus (“check from outside”). The first and the third have a grey frame with a green tick “simpler”.

1. When do you need all this, and when is a simpler thing enough?
2. For one server, an alarm of your cloud provider for the disk is enough. Let it ring one time too.
3. Take Prometheus and Alertmanager when you have many servers, or numbers of your own app.
4. If nobody has to do anything, you need no alarm. A graph is enough.
5. And one check must come from outside, because a dead Prometheus cannot call you.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason in smaller words. Do: “Let each rule ring one time”, “Test with the names of the exporter”, “An absent rule for each important number”. Do not: “Every alarm to the pager”, “A rule with no for”, “Delete a rule for planned work”. Each line comes at its sentence.

1. Do this: let each rule ring one time, because a quiet rule can be a broken rule.
2. Do this: copy the names for a test from the exporter, because the rule itself can be wrong.
3. Do this: write an absent rule for each important number, because no number is not a good number.
4. Do not do this: send all alarms to the pager. After ten useless calls, nobody listens.
5. Do not do this: write a rule with no time. Then each short peak calls a person.
6. And do not delete a rule for planned work. Make a silence, because it ends by itself.

### 24. The order is saved

**Picture:** First Leo at his desk, Friday, 15:10: the order disk is at 9% free, red line. His pager rings, with the real form of the message: “DiskAlmostFull: Order disk: 9% free”. He removes files, and the disk gets green. Then Priya (cu9-balcony) on her balcony, Saturday, 19:40: the same page as in the opening, now “Order saved” in green. Beside it, small, the smoke detector of the opening with its battery and the lamp. Below two steps for the viewer: “1. Take the query of one important alarm, without its limit” and “2. No rows? This alarm can never ring.” A small note: Example numbers.

1. Some weeks later, on a Friday afternoon, the order disk is almost full again.
2. But now the pager rings. Leo removes old files, and the disk has room.
3. On Saturday evening, Priya orders her next book about plants. The shop says: order saved.
4. Now it is your turn. Take one important alarm.
5. Put its query into Prometheus, without the limit.
6. If the answer is empty, this alarm can never ring.
