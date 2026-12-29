# Steps and lines of the boxes, d43 to d84

28 December 2026. All 313 boxes and 42 tasks were read against their lines: count, order, folder, `expect`.
"Part" counts the parts of the page from 1. ⏎ is a new line in a box. A command that goes over more lines is now called "command" where the count was wrong.

| Lesson | Part | Before | After | Why |
|---|---|---|---|---|
| d44 | part 1 | Run the next three lines. They write an invoice, | Run the next three commands. They write an invoice, | wrong count: three commands on four lines |
| d44 | part 3 | Run the next two lines. They install Envoy Gateway | Run the next two commands. They install Envoy Gateway | wrong count: two commands on four lines |
| d44 | part 3 | Run the next two lines. They make a tunnel to the door, in the background. | Run the next two commands. They make a tunnel to the door, in the background, and wait four seconds. | wrong count: two commands on three lines |
| d44 | part 8 | Run the first line of the box. It reads the certificate at the open door | Run the first command of the box. It reads the certificate at the open door | wrong count: one command on two lines |
| d44 | part 8 | Run the next two lines. They show the rule of the disk | Run the next two commands. They show the rule of the disk | wrong count: two commands on three lines |
| d44 | part 8 | Run the next two lines. They delete one of the two proxies. | Run the next two commands. They delete one of the two proxies, and wait five seconds. | wrong count: two commands on three lines |
| d44 | part 8 | Run the last three lines. They make a new tunnel | Run the last three commands. They make a new tunnel | wrong count: three commands on four lines |
| d49 | part 2 | Wait until the 20 seconds are over. Then run the next three lines. They stop | Run the next line, which waits until the 20 seconds are over. Then run the next three lines. They stop | wrong count: the line with `sleep 20` was not counted, so one line was left over |
| d49 | part 6 | Run the first line of the box. It makes the fault. The second line is the symptom. | Run the first two lines of the box. The first one makes the fault, and the second one shows the symptom. | a line that no step names (line 2) |
| d51 | part 2 | Run the next line after 20 seconds, and count the rows. | Run the next two lines. The first one waits 20 seconds. Count the rows of the second one. | wrong count: `sleep 20` is a line too |
| d52 | part 1 | Run the next lines. They wait for the first visit | Run the next two lines. They wait for the first visit | no count |
| d52 | part 5 | Run the first three lines. They stop two copies | Run the first three commands. They stop two copies | wrong count: three commands on four lines |
| d52 | part 6 | Run the next three lines. The check must find three rules. Then wait 30 seconds, because | Run the next three commands. The check must find three rules. The last one waits 30 seconds, because | wrong count: three commands on four lines; the wait is in the box |
| d52 | task | Let it ring: ... fail. The line with `until` waits for the message, two to three minutes. In this time, look at the alarm on `localhost:9090/alerts`. | Let it ring: the page `/test` makes half of the payments of one copy fail. The line with `until` waits two to three minutes for the message, so look at the alarm on `localhost:9090/alerts` in this time. Then run the last two lines: they show the message, and remove all containers. | a line that no step names (the last two) |
| d53 | part 6 | Run the first command. The store stops again, and the second one waits | Run the first two commands. The store stops again, and the second one waits | wrong count: the step speaks of the second command |
| d54 | part 2 | with 500 values. Calculate again. | with 500 values. Calculate again. Then run the line of the box, and compare your two numbers with it. | a line that no step names (the only one) |
| d54 | part 3 | Count the lines of the three services in one minute. | Run the last two commands. They wait one minute, and count the lines of the three services in this minute. | a line that no step names (`sleep 60`) |
| d54 | part 4 | Run the next two. The store stops, and David cannot hand in. | Run the next three. The store stops, David cannot hand in, and `sleep 2` gives his line the time to come to Loki. | wrong count: `sleep 2` was left over |
| d54 | part 6 | Then run it, and wait for the message, for about four minutes. | Then run it and the command after it, and wait for the message, for about four minutes. If it does not come after six minutes, press Ctrl+C, and look at the state of the two rules on `localhost:3000/alerting/list`. | order: Ctrl+C belongs to this wait, not to the last command |
| d54 | part 6 | Start Alloy again, and look at all messages. If a message does not come after six minutes, press Ctrl+C. Then look at the state of the two rules on `localhost:3000/alerting/list`. | Start Alloy again, and wait four minutes. Then run the last command, and look at all messages. If `RESOLVED NoLines` is not there, wait one minute, and run it one more time. | order: directly after the start, `RESOLVED NoLines` is not there (boxes.log); it came in less than 200 seconds (film.log) |
| d55 | part 1 | 8000:8000 tickets:1.4 ⏎ curl -d amount=48 localhost:8000/orders/4709 | 8000:8000 tickets:1.4 ⏎ sleep 2; curl -d amount=48 localhost:8000/orders/4709 | box: no wait. `Connection reset by peer` in 3 of 3 runs, good in 3 of 3 with it (no-wait.log) |
| d55 | part 3 | .Status}}' ⏎ curl -d amount=48 localhost:8000/orders/4710 | .Status}}' ⏎ sleep 2; curl -d amount=48 localhost:8000/orders/4710 | box: no wait. The shop starts last and answers 0.3 to 0.5 seconds later (start-time.log) |
| d56 | part 1 | Ask the store how full its disk is. | Run the next two commands. They show the nodes and the Pods. Then ask the store with the last command how full its disk is. | a line that no step names (two) |
| d56 | part 2 | It waits until the DaemonSet is complete. Then read the column NODE. | It waits until the DaemonSet is complete. Then run the last command, and read the column NODE. | a line that no step names: the column comes from the last command |
| d56 | part 5 | waits until the store is open again. Then look for the order one more time. | waits until the store is open again. Then look at the disk, and look for the order one more time. | a line that no step names (the disk) |
| d56 | part 7 | Compare the two times with your clock. The store writes world time (UTC). | Run the last command. It shows the time now in world time (UTC), which the store also writes. Compare the two times with it. | a line that no step names (`date -u`) |
| d57 | part 6 | Run the next three commands. They repair the header | Run the next two commands. They repair the header | wrong count: the third one is the loop of the next step |
| d59 | task | The office needs its report again. It may read ... | Use the cluster of the boxes, and run the two commands above. The office needs its report again: it may read ... | a line that no step names (both) |
| d63 | part 1 | greenleaf:1.4.0 ⏎ curl "localhost:8000/label | greenleaf:1.4.0 ⏎ sleep 2; curl "localhost:8000/label | box: no wait. `Connection reset by peer` in 3 of 3 runs, good in 3 of 3 with it (no-wait.log) |
| d63 | part 3 | Run the loop. It writes one list for each image. | Make the folder `sbom`, and run the loop. It writes one list for each image. | a line that no step names (`mkdir`) |
| d63 | part 5 | Build the good shop, and push it. | Build the good shop, and push it. The command with `IMAGE=` keeps the digest for the next steps. | a line that no step names (`IMAGE=`) |
| d63 | part 7 | Run the third line. It removes the images. | Run the next command. It removes the images. | wrong count: one command on three lines |
| d63 | part 7 | Remove the keys of this lab, and put the files back with `git restore .`. | Run the last three lines. They remove the keys and the new files of this lab, and show the clusters. Then put the changed files back with `git restore .`. | a line that no step names (two) |
| d64 | part 2 | because Docker gets the images. / Play the stranger: change all prices to one euro with the old password. | Run `./start.sh`. It makes ... the shop with the old password, and the first time takes longest, because Docker gets the images. Then ask for a price. / Play the stranger: change all prices to one euro with the old password. Ask for the price again. | a line that no step names (two times `curl`) |
| d64 | part 6 | Start the Pod, and read the report. | Start the Pod, read the report, and remove the Pod. | a line that no step names (`delete pod`) |
| d67 | task | Build the image `parcel-photo:1.0`, copy it | Go back to the folder `labs/cargobird` with `cd ..`. Build the image `parcel-photo:1.0`, copy it | folder: the first command of the task goes into `parcel-photo`, but the image, the chart and `cost.jq` are called from `labs/cargobird` |
| d71 | part 8 | Run the first line of the box. It checks the form of the rule. | Run the first command of the box. It checks the form of the rule. | wrong count: one command on two lines |
| d71 | part 8 | Run the second line. The test wants no alarm | Run the second command. The test wants no alarm | wrong count: the second line is a half of the first command |
| d74 | part 4 | Remove the test row with the last line. | Remove the test row with the last command. | wrong count: one command on two lines |
| d74 | part 8 | The next two commands save one more row, and take the newest piece out of the archive. | The next four commands save one more row, close its piece, wait three seconds, and take this piece out of the archive. | wrong count: four commands |
| d81 | part 4 | Run the next three lines. They are the bad night, and the look | Run the next two lines. They are the bad night, and the look | wrong count: the third one fills the bucket, and this is the next step |
| d81 | part 4 | Give the role one sentence with the last command, and ask again. | Give the role one sentence with the next command. Then ask again with the last line. | wrong count: the last line is the question |
| d81 | part 6 | Run the last two lines: one more request | Run the last two commands: one more request | wrong count: two commands on three lines |

## Changed lines of a box
Three boxes got `sleep 2;` before `curl`: d55 parts 1 and 3, d63 part 1. The tool `runbox.py` waits by itself after a start, so the older logs did not show this fault.
- Tests: `redo/brief/runs/d55/no-wait.log`, `redo/brief/runs/d55/start-time.log`, `redo/brief/runs/d63/no-wait.log`. They ran on this Mac, because the second Mac did not answer.
- Not run: the full box of d55 part 3 with Elasticsearch. Only the start of the shop was measured there, with the same image and Compose. In d63 part 1, only the build of 1.4.0, the test, the start and the copy ran, not the build of 1.3.0.

## Not run
- d54 part 6: the new wait of four minutes comes from the old logs, not from a new run.
