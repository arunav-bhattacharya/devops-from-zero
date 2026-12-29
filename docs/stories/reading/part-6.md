# Last repairs, part 6: all films, before the voice

Films d01 to d84 without d38, d68 and d82. d38 has only one new thing: a list `say` with `kubectl` = `kubectl`. All its 146 sentences give the voice the same text as before.

| Point | What | Number |
|---|---|---|
| 1 | Words in the one table (`say` in `videos/story/cv.json`) | 134 (3 before) |
| 2 to 4 | Sentences with a changed caption (table below) | 143 |
| 3 | Titles of the seven "full way" steps, and d06, d14, d42, d47 | 11 |
| 4 | Pages with a changed word (spelling, temporary keys, capital letters, titles, "by itself") | 36 |
| 5 | Labels "Sam’s terminal" | 162 |
| 6 | "some seconds" to "a few seconds" and so on | 69 sentences in 38 films |

**Real numbers in place of "some":** d47 19.2 "Two seconds later" (2.0 s in the notes), d47 21.5 "about five seconds" (4.7 s), d71 30.3 "at most five minutes after seven" (the check runs every five minutes). The others stay "a few", because the notes have no number, or a different one in each run.

## The table of sounds

`cv.json` holds each word that comes in two or more lessons; a word of one lesson stays in the list of its story. Entries with no effect (`pip`: `pip`, `curl`: `curl`) are gone. `env` is a word now, never "E N V". Before, SQL, GitHub, JSON, PostgreSQL, Redis, kubelet, nginx, OOMKilled, AKIA, .gitignore, moto, mkdir and `aws sts get-caller-identity` had more than one sound.

| Word | Sound | Word | Sound | Word | Sound |
|---|---|---|---|---|---|
| `0.0.0.0/0` | four zeros, slash zero | `403` | four oh three | `-A` | minus capital A |
| `-a` | minus A | `AIOps` | A I ops | `AKIA` | A K I A |
| `Alertmanager` | alert manager | `apiVersion` | A P I version | `app.py` | app dot P Y |
| `Argo CD` | Argo C D | `ARN` | A R N | `ask.py` | ask dot P Y |
| `AWS` | A W S | `aws` | A W S | `aws sts get-caller-identity` | A W S, S T S, get caller identity |
| `bookshop.yaml` | bookshop dot yammel | `café` | cafay | `CD` | C D |
| `cd` | C D | `check.sh` | check dot S H | `CI` | C I |
| `clean-up` | clean up | `CloudTrail` | cloud trail | `ConfigMap` | config map |
| `COPY` | copy | `cp` | C P | `CrashLoopBackOff` | crash loop back off |
| `CreateContainerConfigError` | create container config error | `cron` | kron | `-d` | minus D |
| `DaemonSet` | daemon set | `/data` | slash data | `db` | D B |
| `DevOps` | dev ops | `DNS` | D N S | `DQL` | D Q L |
| `-e` | minus E | `endpointslices` | endpoint slices | `.env` | dot env |
| `Envoy` | en-voy | `etcd` | et see dee | `expr` | expression |
| `FROM` | from | `get-caller-identity` | get caller identity | `gh` | G H |
| `.git` | dot git | `GitHub` | git hub | `.gitignore` | dot git ignore |
| `GitOps` | git ops | `gradlew` | gradle W | `Grafana` | gra-FAH-na |
| `HTTPRoute` | H T T P route | `HTTPS` | H T T P S | `IAM` | I A M |
| `ID` | I D | `id` | I D | `ids` | I Ds |
| `init` | in-it | `IP` | I P | `Istio` | iss-tee-oh |
| `jq` | J Q | `JSON` | jay-son | `json` | jay-son |
| `Kubectl` | Cube control | `kubectl` | cube control | `kubelet` | cube-let |
| `kubelets` | cube-lets | `kustomize` | customize | `Kyverno` | kai-verno |
| `-l` | minus L | `Linkerd` | linker-dee | `LoadBalancer` | load balancer |
| `log-failed` | log failed | `Loki` | low-key | `look.py` | look dot P Y |
| `ls` | L S | `main.tf` | main dot T F | `mkdir` | make-dir |
| `Moto` | Moh-toh | `moto` | moh-toh | `mv` | M V |
| `nginx` | engine X | `-o wide` | minus O wide | `OIDC` | O I D C |
| `OK` | okay | `OneAgent` | One Agent | `OOMKilled` | O O M killed |
| `openssl` | open S S L | `option f` | option F | `option r` | option R |
| `p95` | P ninety-five | `PATH` | path | `/pay` | slash pay |
| `pg` | P G | `pipefail` | pipe fail | `port-forward` | port forward |
| `Postgres` | post-gress | `PostgreSQL` | Postgres Q L | `pr` | P R |
| `PromQL` | prom Q L | `promtool` | prom tool | `proxy_pass` | proxy pass |
| `ps` | P S | `psql` | P S Q L | `pytest` | pie test |
| `Redis` | reddis | `redis` | reddis | `rm` | R M |
| `-s` | minus S | `S3` | S three | `SHA` | S H A |
| `shop_responses_total` | shop responses total | `SQL` | S Q L | `SSH` | S S H |
| `sts` | S T S | `subnets` | sub-nets | `systemd` | system D |
| `-t` | minus T | `terraform.tfstate` | terraform dot T F state | `TLS` | T L S |
| `trivy` | trivvy | `-u` | minus U | `Ubuntu` | oo-boon-too |
| `UPDATE` | update | `UTC` | U T C | `uv` | U V |
| `-v` | minus V | `v1` | v one | `.venv` | dot venv |
| `wc` | W C | `Wheelhouse` | wheel-house | `WHERE` | where |
| `YAML` | yammel | `yaml` | yammel |  |  |

The engine has these already: AI "A I", API "A P I", APIs "A P I s", LLM "L L M", LLMs "L L Ms", HTTP "H T T P", JSON-RPC "JSON R P C", GPU "G P U", CPU "C P U", URL "U R L", SDK "S D K", RAG "rag", KV "K V".

## Changed sentences (without "a few")

| Sentence | Before | After |
|---|---|---|
| d01 16.1 | This is the full way in one picture. It has three fields: make, deliver and run. | This is the full path in one picture. It has three fields: make, deliver and run. |
| d03 10.5 | Two options can share one dash, so people type rm, dash, r f, and many do it by habit. | Two options can share one dash, so people type rm -rf, and many do it by habit. |
| d06 2.5 | So he starts the program in the same way: sudo, minus u, report, and its name. | So he starts the program in the same way: sudo -u report, and its name. |
| d06 3.1 | Think of a theatre, behind the stage. Each room has a door, and each door has a list. | Think of a theater, behind the stage. Each room has a door, and each door has a list. |
| d06 7.5 | With minus u and a name, sudo takes this user, and not root. | With -u and a name, sudo takes this user, and not root. |
| d06 8.1 | Now Victor looks at the files. ls minus l shows one long line for each file. | Now Victor looks at the files. ls -l shows one long line for each file. |
| d06 20.3 | Minus u takes one service, and minus n takes the last lines, here twenty. | The option -u takes one service, and -n takes the last lines, here twenty. |
| d06 21.5 | And systemctl, minus minus failed, lists each service with a fault. | And systemctl --failed lists each service with a fault. |
| d06 24.5 | Now look at the files that a job of yours writes, with ls minus l. | Now look at the files that a job of yours writes, with ls -l. |
| d07 8.2 | Each user can have a timetable for it, the crontab. Crontab minus L shows it. | Each user can have a timetable for it, the crontab. Crontab -l shows it. |
| d07 12.2 | Env minus I starts a program with an empty list of settings. | Env -i starts a program with an empty list of settings. |
| d07 15.2 | Zoe writes it below the first line: set, minus E U O, pipefail. | Zoe writes it below the first line: set -euo pipefail. |
| d07 18.4 | Then comes the proof. Test minus S asks: is the file there, and is it not empty? | Then comes the proof. Test -s asks: is the file there, and is it not empty? |
| d07 27.6 | Now take one of your own scripts that a timetable starts. Start it with env minus I. | Now take one of your own scripts that a timetable starts. Start it with env -i. |
| d08 23.4 | The three photos hang on their pegs again, and the cart is complete. | The three photos are back in their places, and the cart is complete. |
| d10 18.1 | This is the full way of the order of Laura, in three parts: look up, connect, answer. | This is the full path of the order of Laura, in three parts: look up, connect, answer. |
| d11 15.5 | So no customer is thrown out. Emma gives the command: nginx, s, reload. | So no customer is thrown out. Emma gives the command: nginx -s reload. |
| d11 20.4 | First she tests the settings with nginx, t. Then she does a reload, as before. | First she tests the settings with nginx -t. Then she does a reload, as before. |
| d11 21.1 | This is the full way of one request, in three parts: ask, receive, answer. | This is the full path of one request, in three parts: ask, receive, answer. |
| d12 1.3 | The app, Practice Desk, runs in a data centre: a building full of servers. | The app, Practice Desk, runs in a data center: a building full of servers. |
| d12 6.2 | A region is a part of the world where the provider has data centres, for example Frankfurt. | A region is a part of the world where the provider has data centers, for example Frankfurt. |
| d12 7.2 | A zone is one data centre, or a small group of them, with its own power and its own cables. | A zone is one data center, or a small group of them, with its own power and its own cables. |
| d12 10.1 | Kate writes this block in a short form, and at its end stands slash twenty-four. Why twenty-four? | Kate writes this block in a short form, and at its end stands /24. Why twenty-four? |
| d12 10.4 | Slash sixteen fixes only two numbers, because two times eight is sixteen. Two numbers are free. | And /16 fixes only two numbers, because two times eight is sixteen. Two numbers are free. |
| d12 10.8 | And slash zero fixes nothing. Four zeros and slash zero mean all addresses in the world. | And /0 fixes nothing. The block 0.0.0.0/0 means all addresses in the world. |
| d12 10.9 | For the full network, Kate takes the block 10.0, slash sixteen. | For the full network, Kate takes the block 10.0.0.0/16. |
| d12 11.4 | Each subnet gets a block with slash twenty-four. This is two hundred and fifty-six addresses. | Each subnet gets a block with /24. This is two hundred and fifty-six addresses. |
| d12 15.7 | It begins with four zeros and slash zero. It fits each address, but the more exact line wins. | It begins with 0.0.0.0/0. It fits each address, but the more exact line wins. |
| d13 10.7 | The terminal gets a card back: short keys, with an end. | The terminal gets a card back: temporary keys, with an end. |
| d13 11.4 | STS means security token service. It gives out short keys, and it knows who has them. | STS means security token service. It gives out temporary keys, and it knows who has them. |
| d13 12.3 | So there are keys on the disk, but they are short keys. Each one ends after fifteen minutes. | So there are keys on the disk, but they are temporary keys. Each one ends after fifteen minutes. |
| d13 12.6 | And with aws logout, she deletes the short keys earlier. | And with aws logout, she deletes the temporary keys earlier. |
| d13 17.6 | When a program takes the role, AWS gives it short keys. They end after one hour. | When a program takes the role, AWS gives it temporary keys. They end after one hour. |
| d14 6.1 | Emma does not buy a computer. She rents one from AWS, in a data centre. | Emma does not buy a computer. She rents one from AWS, in a data center. |
| d14 8.4 | It looks like this: four zeros, slash, zero. No number is fixed, so each address fits. | It looks like this: 0.0.0.0/0. No number is fixed, so each address fits. |
| d14 15.2 | Emma reads the last two lines of this log: tail, minus two. | Emma reads the last two lines of this log: tail -2. |
| d17 11.4 | The option minus minus r m removes the container when its program ends. | The option --rm removes the container when its program ends. |
| d17 15.3 | A web server must not end, so it runs in the background. The option minus d does this. | A web server must not end, so it runs in the background. The option -d does this. |
| d17 15.4 | The option minus minus name gives the container a name: web. | The option --name gives the container a name: web. |
| d17 16.4 | The option minus p opens a way through the wall. It is the window of the caravan. | The option -p opens a way through the wall. It is the window of the caravan. |
| d17 19.4 | Now docker ps shows nothing. But with minus a, it shows all containers, even the stopped ones. | Now docker ps shows nothing. But with -a, it shows all containers, even the stopped ones. |
| d17 20.3 | To throw it away, she stops it again, and then she removes it with docker rm. | To throw it away, she stops it again, and then docker rm removes it. |
| d17 23.3 | Give a container a name if it stays, because a name is easier than a long ID. | Give a container a name if it stays, because a long ID is harder than a name. |
| d17 23.4 | Use minus minus r m for a short test, because old containers fill your list. | Use --rm for a short test, because old containers fill your list. |
| d17 24.4 | The option minus v shows the folder of the shop to the container. | The option -v shows the folder of the shop to the container. |
| d17 25.3 | The command docker run, with minus minus r m, asks it for its version. | The command docker run, with --rm, asks it for its version. |
| d17 25.4 | After the answer, docker ps minus a shows that nothing stays behind. | After the answer, docker ps -a shows that nothing stays behind. |
| d18 14.2 | The command is docker images, with the option minus minus digests. | The command is docker images, with the option --digests. |
| d18 23.5 | Ask for the digest of one of them, with docker images and minus minus digests. | Ask for the digest of one of them, with docker images and --digests. |
| d19 10.2 | The option minus t gives the image a name and a version: Nailbox, one dot zero. | The option -t gives the image a name and a version: Nailbox, one dot zero. |
| d20 10.7 | The option minus v mounts the volume at /data, because Redis writes its files there. | The option -v mounts the volume at /data, because Redis writes its files there. |
| d21 2.5 | The command docker compose ps, with the option minus a, lists the two containers. | The command docker compose ps, with the option -a, lists the two containers. |
| d21 3.2 | At its start, the app reads the catalogue: the list of all tools in the shop. | At its start, the app reads the catalog: the list of all tools in the shop. |
| d21 11.2 | The option minus d means: run in the background, and give the terminal back. | The option -d means: run in the background, and give the terminal back. |
| d21 14.4 | About one second later, the app starts, asks for the catalogue, and ends. | About one second later, the app starts, asks for the catalog, and ends. |
| d21 18.5 | Only now does Compose start the app, and the app gets its catalogue. | Only now does Compose start the app, and the app gets its catalog. |
| d21 21.4 | But one small option changes this: minus v. | But one small option changes this: -v. |
| d21 24.7 | And do not type minus v from habit, because it deletes your data. | And do not type -v from habit, because it deletes your data. |
| d22 11.1 | The build command gets an option too. She gives the secret with minus minus secret. | The build command gets an option too. She gives the secret with --secret. |
| d22 13.2 | The line COPY minus minus from takes them out of the first stage: only this one folder. | The line COPY --from takes them out of the first stage: only this one folder. |
| d26 2.6 | Under it stands the alarm, and it is grey. This means skipped: GitHub did not run it. | Under it stands the alarm, and it is gray. This means skipped: GitHub did not run it. |
| d27 16.1 | Look at the full way in one picture. It has three parts: ask, build, and store. | Look at the full path in one picture. It has three parts: ask, build, and store. |
| d30 19.1 | Look at the full way one time, from left to right. | Look at the full path one time, from left to right. |
| d31 11.4 | Known after apply means: Docker gives this value later, for example the id. | Known after apply means: Docker gives this value later, the id for example. |
| d31 13.3 | In the file, the container is docker container shop. In Docker, it has a long id. | In the file, the container is docker container shop. In Docker, a long id stands for it. |
| d31 15.1 | This is the full way in one picture: write, compare, build. | This is the full path in one picture: write, compare, build. |
| d31 17.5 | For this small shop, that is fine: a short break, and a container with a new id. | For this small shop, that is fine: a short break, and a new id for the container. |
| d33 4.2 | The clerk also has a catalogue. It says which book stands on which shelf. | The clerk also has a catalog. It says which book stands on which shelf. |
| d33 4.3 | He does not walk to the shelves. He compares the list of wishes with the catalogue. | He does not walk to the shelves. He compares the list of wishes with the catalog. |
| d33 4.4 | One book is on the list, but not in the catalogue. So he buys it, and writes it down. | One book is on the list, but not in the catalog. So he buys it, and writes it down. |
| d33 4.5 | Now the list and the catalogue are equal, and he has nothing to do. | Now the list and the catalog are equal, and he has nothing to do. |
| d33 5.1 | Then a second clerk comes. She has the same list of wishes, but her catalogue is empty. | Then a second clerk comes. She has the same list of wishes, but her catalog is empty. |
| d33 5.2 | All the books stand on the shelves. But she looks only into her catalogue. | All the books stand on the shelves. But she looks only into her catalog. |
| d33 5.3 | So she buys each book again, and writes it into her own catalogue. | So she buys each book again, and writes it into her own catalog. |
| d33 6.2 | The catalogue is the state. It says which real thing belongs to which line of the files. | The catalog is the state. It says which real thing belongs to which line of the files. |
| d33 20.3 | The state is between them. It joins each address with a real id. | The state is between them. It joins each address with the id of a real thing. |
| d33 21.4 | She types yes. The database is still calm owl, with the same id. | She types yes. The database is still calm owl, and its id is the same. |
| d34 15.2 | Only the address in the state is new. The container is the same one, with the same id. | Only the address in the state is new. The container is the same one, and its id did not change. |
| d34 16.5 | Peter types apply, and yes. The mail program is away for some seconds, and it has no data to lose. | Peter types apply, and yes. The mail program is away for a few seconds, and has no data to lose. |
| d34 18.3 | A mock provider is a stand-in. It says yes to each request, and invents values such as the id. | A mock provider is a stand-in. It says yes to each request, and invents the id and other values. |
| d35 8.3 | Peter signs in with aws login, and his terminal gets short keys that end the same day. | Peter signs in with aws login, and his terminal gets temporary keys that end the same day. |
| d37 8.5 | And you can give a value directly in the command, with the option dash E. | And you can give a value directly in the command, with the option -e. |
| d37 9.6 | At the top is the option dash E. It beats all others. | At the top is the option -e. It beats all others. |
| d37 21.7 | Do not repair a value only with dash E, because the next run without it brings the old one back. | Do not repair a value only with -e, because the next run without it brings the old one back. |
| d41 3.4 | Now Sam asks for the addresses of today: kubectl get pods, with minus o wide. | Now Sam asks for the addresses of today: kubectl get pods, with -o wide. |
| d45 4.1 | How can a number change, when nobody changes it? Think of a kitchen from a catalogue. | How can a number change, when nobody changes it? Think of a kitchen from a catalog. |
| d46 20.7 | Why not ten times? Then a fault in this program can take the memory of its neighbours. | Why not ten times? Then a fault in this program can take the memory of its neighbors. |
| d47 12.2 | The next command makes a namespace for the three parts, with the name argocd. | The next command makes a namespace with the name argocd, for the three parts. |
| d47 19.2 | Some seconds later, the state is OutOfSync, because Argo CD watches the cluster all the time. | Two seconds later, the state is OutOfSync, because Argo CD watches the cluster all the time. |
| d47 21.5 | She tries it again. This time it takes some seconds longer, but it comes back too. | She tries it again. This time it takes about five seconds, but it comes back too. |
| d48 4.1 | What did this one line do? The shop has a list of its vouchers, and the word has big letters. | What did this one line do? The shop has a list of its vouchers, and the word has capital letters. |
| d48 4.3 | Now Henry types his word in big letters, and the line changes them to small letters. | Now Henry types his word in capital letters, and the line changes them to small letters. |
| d48 4.4 | The shop looks for the small word in its list with big letters, and finds nothing. | The shop looks for the small word in its list with capital letters, and finds nothing. |
| d48 6.1 | Think of a theatre. The workshop builds one set for a play: a small house of wood. | Think of a theater. The workshop builds one set for a play: a small house of wood. |
| d48 7.5 | One thing is different. The theatre has only one set, and it moves. | One thing is different. The theater has only one set, and it moves. |
| d48 19.2 | The new line makes each letter big, exactly as in the list. So big and small letters both work. | The new line makes each letter a capital, as in the list. So capital and small letters both work. |
| d48 32.5 | Now it is your turn. Take one app that runs in two places, and ask both for the image ID. | Now it is your turn. Take one app in two places, and ask both for the ID of its image. |
| d49 21.1 | This is the full way in one picture. | This is the full path in one picture. |
| d50 6.4 | Here, the path is slash pay, and the code is two hundred and one. This means: paid. | Here, the path is /pay, and the code is two hundred and one. This means: paid. |
| d50 8.5 | Prometheus adds slash metrics, and the address is complete. | Prometheus adds /metrics, and the address is complete. |
| d50 21.1 | This is the full way in one picture, in three fields: show, collect, ask. | This is the full path in one picture, in three fields: show, collect, ask. |
| d51 7.1 | Leo wants only the payments. So he writes a label in braces behind the name: the path slash pay. | Leo wants only the payments. So he writes a label in braces behind the name: the path /pay. |
| d52 3.2 | Here the order database has a very small disk: one hundred megabytes. Its name is slash orders. | Here the order database has a very small disk: one hundred megabytes. Its name is /orders. |
| d52 4.2 | Leo opens its page, and looks for the free space of the disk slash orders. | Leo opens its page, and looks for the free space of the disk /orders. |
| d53 5.4 | A storm warning is a red field. The colour says: now you must act. | A storm warning is a red field. The color says: now you must act. |
| d53 15.7 | Such a limit with a colour is called a threshold. Now the panel is red, and Iris knows enough. | Such a limit with a color is called a threshold. Now the panel is red, and Iris knows enough. |
| d53 15.8 | But use a colour only where somebody must act. If all is red or green, no colour says anything. | But use a color only where somebody must act. If all is red or green, no color says anything. |
| d53 26.4 | You can find the title of the panel, its unit, and the limit with its colour. | You can find the title of the panel, its unit, and the limit with its color. |
| d53 31.5 | Do not do this: give each panel a colour. Then nobody sees the one that matters. | Do not do this: give each panel a color. Then nobody sees the one that matters. |
| d55 5.3 | So the radio operator sends each new line to the harbour at once. | So the radio operator sends each new line to the harbor at once. |
| d55 5.4 | In the harbour, an archive keeps the lines of all ships, and an index says where each word is. | In the harbor, an archive keeps the lines of all ships, and an index says where each word is. |
| d55 6.1 | One night, the ship sinks. But the harbour has each line, up to the last one. | One night, the ship sinks. But the harbor has each line, up to the last one. |
| d56 4.3 | All letters go to one sorting centre, and there you find each of them. | All letters go to one sorting center, and there you find each of them. |
| d56 5.4 | The sorting centre is Elasticsearch. | The sorting center is Elasticsearch. |
| d61 17.1 | This is the full way in one picture. It has three fields: collect, keep, explain. | This is the full path in one picture. It has three fields: collect, keep, explain. |
| d62 18.1 | This is the full way in one picture. It has three fields: bring in, ask, act. | This is the full path in one picture. It has three fields: bring in, ask, act. |
| d65 3.3 | The source is four zeros, and then slash zero. This looks like an empty value. | The source is 0.0.0.0/0. This looks like an empty value. |
| d65 16.1 | The second draft has one address, with slash thirty-two at the end. This means: one computer. | The second draft has one address, with /32 at the end. This means: one computer. |
| d69 2.3 | They stand in a data centre, a hall full of computers, in tall cupboards. | They stand in a data center, a hall full of computers, in tall cupboards. |
| d69 17.1 | Two alarms say: page check, slash cart does not answer, and slash search does not answer. | Two alarms say: page check, /cart does not answer, and /search does not answer. |
| d69 19.2 | It counts words. Take the two texts with slash cart and slash search. | It counts words. Take the two texts with /cart and /search. |
| d71 30.3 | A program asks this every five minutes. So it finds the fault some minutes after seven. | A program asks this every five minutes. So it finds the fault at most five minutes after seven. |
| d72 3.1 | Think of a call centre. Its workers answer the phone for a shop, all day. | Think of a call center. Its workers answer the phone for a shop, all day. |
| d73 8.4 | One person talks to the neighbours, so nobody has to shout at the team. | One person talks to the neighbors, so nobody has to shout at the team. |
| d74 3.2 | One night, on a dark road, a tyre loses its air. Now you need this wheel. | One night, on a dark road, a tire loses its air. Now you need this wheel. |
| d75 26.1 | Look at the full way one time. At the left, the table has only the old column. | Look at the full path one time. At the left, the table has only the old column. |
| d78 2.3 | She asks for the Pods, and the option o wide adds a column: the machine on which each one runs. | She asks for the Pods, and the option -o wide adds a column: the machine on which each one runs. |
| d78 32.5 | Now it is your turn. Run kubectl get pods, with the options capital A and o wide. | Now it is your turn. Run kubectl get pods, with the options -A and -o wide. |
| d79 14.2 | A zone is one or more data centres with their own power. So the standby needs a second zone. | A zone is one or more data centers with their own power. So the standby needs a second zone. |
| d79 23.1 | The laptop needed some seconds. But AWS has real machines in two zones, so look at its own number. | The laptop needed a few seconds. But AWS has real machines in two zones, so see its own number. |
| d80 8.7 | It keeps each piece of work in more than one data centre, so one dead computer loses nothing. | It keeps each piece of work in more than one data center, so one dead computer loses nothing. |
| d81 9.4 | Resource: a long name, and its end is lists, slash, star. This is the thing. | Resource: a long name, and its end is lists/*. This is the thing. |
| d81 12.5 | With slash, lists, slash, star, it means the files in the folder lists. | With /lists/*, it means the files in the folder lists. |
| d81 13.1 | The star means: any text fits here. After lists, slash, it takes each file in this folder. | The star means: any text fits here. After lists/, it takes each file in this folder. |
| d81 13.2 | Make the name shorter: bookshop invoices, slash, star. Now each invoice fits too. | Make the name shorter: bookshop-invoices/*. Now each invoice fits too. |
| d81 26.2 | He starts the script with minus U. Then bash stops at a name that has no value. | He starts the script with -u. Then bash stops at a name that has no value. |
| d81 26.6 | Does he still need the short policy? Yes. Minus U finds only a name with no value. | Does he still need the short policy? Yes. The option -u finds only a name with no value. |
| d81 27.4 | Now a stranger steals the short keys of the role, and asks from a different place. | Now a stranger steals the temporary keys of the role, and asks from a different place. |
| d83 31.2 | Now the ship has walls. The script makes a small table in test, and no customer feels it. | Like a ship, the cloud now has walls. The small table is in test, and no customer feels it. |
| d84 4.6 | This language for databases is SQL. | SQL is this language for databases. |
| d84 8.1 | For the next part, you need one more word of SQL. | For the next part, you need one more SQL word. |
| d84 14.7 | The colour of the page is no door, because nothing comes in there. So she leaves it out. | The color of the page is no door, because nothing comes in there. So she leaves it out. |
| d84 17.1 | Nina uses bandit, a free scanner for Python. The option minus r means: all files in this folder. | Nina uses bandit, a free scanner for Python. The option -r means: all files in this folder. |

Fourteen sentences ended with spelled letters after the new sounds ("docker rm.", "the id.", "SQL."), and the voice swallows letters at the end. They have a new order of words now (d17, d31, d33, d34, d47, d48, d84).

## In the pictures

- About 60 cues moved with their words. Each trigger of each film was compared before and after: none lost its word, and those that moved stand on the same word at its new place.
- d35 step 8: "Temporary keys" is smaller, because the clock covered it. d06 step 12: the large line says "The maker of the file is its owner".

## What stays, with the reason

- British spelling: names (The Winter Harbour, The Blue Harbour, Harbour Lights, Earl Grey), GitHub's `cancelled()`, Terraform's "Apply cancelled.", and the output of our own labs ("Nailbox reads the catalogue" and `colours:` in d21, "no such organisation" in d16). To change these, change the labs and run them again.
- "The option f", "the option capital E": the caption is clear, and no sign is spelled.
- "slash" and "minus" where the sentence explains the sign or a number (d03, d06, d12, d23, d44, d81).
- "The full way" in other words: d41, d42, d46, d52, d54, d55, d56, d84 (titles "The full way of a line" in d55 and d56). Only the phrase of the decision changed, and the sentence that is spoken with it.
- Labels such as "The laptop of Grace": about 60 in 30 films. The decision names only the terminals.

## Open for d68 and d82 (other helpers work there)

- **d68:** "some years" (4.1), "some weeks" (30.3), "Some weeks later" (32.1). "The full way" in 1.6, 6.6 and 7.1 can stay. `check.sh` can leave the list of the story: it is in the table now.
- **d82:** `kubectl` and `kind` can leave the list of the story (`kubectl` is in the table, `kind` has no effect). `-A` can leave it too: it is in the table now, with the same sound.
- Both: look for "Terminal of", British spelling and "some minutes" again when they are finished. Then `redo/tools/cuecheck.sh d68 d82`.
