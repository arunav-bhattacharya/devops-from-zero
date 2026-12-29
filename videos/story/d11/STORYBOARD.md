# HTTPS and the server in front: storyboard

**Claim:** A certificate proves the name of your server until a date. The web server shows the one that it loaded.

**The idea:** Edith wants to pay her electricity bill, and a red page stops her: the certificate of City Power ended last night. The new certificate was on the disk for thirty days, but nginx never read it. A receptionist with an identity card shows the parts one time, in steps 3 and 4. After that, the story is only the work of Emma: she reads the date at the door and on the disk, does a reload, repairs the renewal and the check, and then puts nginx in front of two copies of the app.

| Real thing | In the story |
|---|---|
| The encrypted connection | The sealed letter |
| The certificate | The identity card |
| The certificate authority | The office that stamps the card |
| nginx, the web server in front | The receptionist |
| The two copies of the app | Two clerks behind the reception |

## Where the comparison stops

1. You look at an identity card one time and believe it. A browser checks the name, the signature and the date at each new connection. Step 4 says this.
2. The two small calculations of steps 6 and 7 are toys. A real connection mixes the text in many rounds (AES or ChaCha20). It also hides the zeros: it keeps only the rest of a division, or it calculates with points on a curve. The steps are the same: two secrets, two public results, one common number.
3. In step 10, the server signs more than one number: it signs all messages of the start, and the new number of the browser is in them (RFC 8446, 4.4.3).
4. City Power, Edith, the bill of 64.20, the calls to the support team and the nightly check are examples. The dates 30 November and 29 January are real dates in the test certificates.
5. Each terminal line comes from a real run with nginx 1.28.3 and OpenSSL 3.5 in containers (redo/brief/runs/d11). A small authority for practice signed the certificates, and only the laptop of the test trusted it.
6. The red page is the real page of Chrome 159 for the test server. Chrome did not trust the practice authority, so its code was NET::ERR_CERT_AUTHORITY_INVALID. The words for a date that is over come from the source code of Chrome. The large text “Your connection is not private” is the same in the two cases.
7. certbot and Let’s Encrypt are from their documentation. They need a public name, so no run shows them.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The red page |  | 43 s |
| 2 | The same error on the laptop |  | 38 s |
| 3 | The letter and the identity card | Reception | 31 s |
| 4 | The new card is in the drawer | Reception | 26 s |
| 5 | What is HTTP? |  | 40 s |
| 6 | How do you hide a text? |  | 45 s |
| 7 | How do two computers get one secret? |  | 47 s |
| 8 | What is TLS? |  | 38 s |
| 9 | What is a certificate? |  | 40 s |
| 10 | Why is a copy not enough? |  | 41 s |
| 11 | What is a certificate authority? |  | 38 s |
| 12 | The date at the door |  | 32 s |
| 13 | The date on the disk |  | 30 s |
| 14 | One server, two dates |  | 44 s |
| 15 | What is a reload? |  | 37 s |
| 16 | One more line in the renewal |  | 42 s |
| 17 | A check at the open door |  | 36 s |
| 18 | What is a reverse proxy? |  | 39 s |
| 19 | One copy is not enough |  | 31 s |
| 20 | What is a load balancer? |  | 39 s |
| 21 | The full path in one picture |  | 34 s |
| 22 | Emma stops one copy |  | 37 s |
| 23 | Do you need your own nginx? |  | 35 s |
| 24 | Dos and don’ts |  | 45 s |
| 25 | Edith pays, and your turn |  | 42 s |

Total: about 15:49.

### 1. The red page

**Picture:** Edith in her armchair at the window with her phone (cu5-window). The large phone shows the page of City Power: “Bill for November”, “64.20”, a button “Pay”. At “red page” the page of Chrome comes, with its real words: a red warning sign, “Your connection is not private”, “Attackers might be trying to steal your information from pay.citypower.example”, and the button “Back to safety”. Signs: Expected “Bill paid” (green), Wrong “Connection not private” (red), at “not pay”. Behind the scene, at “certificate”: an identity card of a server, straight and large, with a server in the place of the photo, the name “pay.citypower.example” and the line “valid until 30 November” in red, with a stamp over it: “ended last night”. At “new certificate” a second card with “valid until 29 January” lies in a drawer under it, and the drawer is closed. At the title the new card stands in the place of the old one, in the hand of the web server, its date in green with a tick, and the file stays in the drawer, because nginx took only a copy.

1. Edith wants to pay her electricity bill on her phone, as she does each month.
2. Today a red page comes: your connection is not private.
3. She is careful, so she stops and does not pay.
4. The certificate of the payment page ended last night, so each customer sees this red page.
5. A new certificate came to the server thirty days ago, but the web server never loaded it.
6. The team checked only the new file. The file was good, so nobody saw the fault.
7. A certificate is the identity card of a server, and each page with HTTPS needs one.
8. In this video, you read a certificate, renew it, and put one server in front of two copies.

### 2. The same error on the laptop

**Picture:** Emma at her desk at the left, with her laptop. At “opens” the same red page in the window of her browser. Then the terminal in the folder city-power. typed: curl -I https://pay.citypower.example. Output, one line: “curl: (60) SSL certificate problem: certificate has expired”. The words “certificate has expired” get a red mark at “expired”. At “new certificate” a small card with a question mark beside the server rack of City Power.

1. The payment page belongs to City Power, and Emma is the engineer who looks after it.
2. At eight in the morning, the support team calls her: no customer can pay.
3. She opens the page on her laptop, and the same red page comes.
4. Then she asks the server from the terminal, with the tool curl.
5. It sends a request, like a browser, and shows the answer as text.
6. But no page comes, only an error: certificate has expired. Its last day is over.
7. Emma knows that a new certificate is on the server. So she must find out why nobody gets it.

### 3. The letter and the identity card

**Picture:** Soft 3D: the entrance of a company. A visitor holds a letter with a seal. Behind a reception desk stands a receptionist, and behind the receptionist a door to two clerks at their desks. At “identity card” the receptionist holds up a card. At “name”, “date” and “stamp” the three places on the card light up, one after the other. Then the letter goes over the desk, and the receptionist takes it to a clerk.

1. You bring a letter to a company, and your bank number is in it.
2. The letter is sealed, so nobody on the way can read it.
3. At the entrance stands a receptionist. But is this person from the company?
4. The receptionist first shows you an identity card.
5. It has a name, a last date, and the stamp of an office that you trust.
6. All three are right, so you hand over the letter, and a clerk behind the door does the work.

### 4. The new card is in the drawer

**Picture:** The same reception. The receptionist shows a card, and its date is red. The visitor keeps the letter and turns to the exit. At “drawer” the drawer of the desk is open: the new card with a green date lies in it. At “manager” the manager looks into the drawer and nods, and a red cross comes on this nod. At “browser” a phone comes in the place of the visitor, and the card gets three small marks each time.

1. One morning, the last date on the card was yesterday.
2. You are careful, so you keep your letter and go home.
3. A new card came last month. It lies in the drawer, and nobody told the receptionist.
4. The manager looks into the drawer, sees the good card, and thinks that all is well.
5. You look at such a card one time. A browser checks it at each new connection.

### 5. What is HTTP?

**Picture:** Flat again. At the left the phone of Edith, at the right the server of City Power as a rack, with nginx in it (its known sign). At “question” a message goes to the right, at “answer” a message comes back. The two messages stand large as text cards: “GET /bill HTTP/1.1” and “Host: pay.citypower.example”; then “HTTP/1.1 200 OK” and “Bill for November: 64.20”. The 200 is green at its word. At “four” the sample 404, at “five” the sample 502, both red, small. At “read” a router and a café network stand on the line, each with an eye, and the text is open for them (red).

1. On the server of City Power, the receptionist is a program: nginx. It is a web server.
2. The phone of Edith sends a question to it, and it sends back an answer.
3. The rules for them are called HTTP, hypertext transfer protocol. The messages are plain text.
4. The question says: get the page bill, from the host with this name.
5. The answer begins with a number, the status code. Two hundred means that all is good.
6. A code that begins with four means a wrong question. With five, the server has a problem.
7. But each machine on the way can read plain text, even the network of a café.

### 6. How do you hide a text?

**Picture:** The line from the phone to the server, with the café on it. Below it the word in four large fields: B I L L. At “three” a small “+3” stands between two rows, and at each letter its new letter comes below: E L O O. At “café” ELOO goes over the line, and the eye of the café has a question mark. At “back” the server has the number 3, and BILL stands there again (green). At “encrypt” the name, large. At “twenty-five” a list of tries runs: 1 DKNN, 2 CJMM, 3 BILL, and the third is red. At “forty” a number with 39 digits stands in place of the 3.

1. Edith sends a bank number, so plain text is not enough. How do you hide a text?
2. Take a short word, BILL. Move each letter three places on in the alphabet.
3. BILL becomes ELOO: from B to E, from I to L, and from L to O, two times.
4. A machine in the café reads ELOO, and it cannot use this.
5. The server knows the secret number, three. It moves each letter back, and reads BILL.
6. To change a text with a secret number like this is called: to encrypt it.
7. But three is a weak secret. There are only twenty-five such numbers, so a thief tries them all.
8. A real connection uses a number with about forty digits. No computer can try them all.

### 7. How do two computers get one secret?

**Picture:** The phone at the left, the server at the right, the café with its eye in the middle. At “send” the secret 3 goes over the line, and the eye reads it: red. Then each side gets a card. At “two” the phone has “my secret: 2”, at “three” the server has “my secret: 3”. At “hundred” 10 × 10 = 100 goes to the right, at “thousand” 10 × 10 × 10 = 1,000 goes to the left. At “million” in sentence 4 the phone has 1,000 × 1,000 = 1,000,000; in sentence 5 the server has 100 × 100 × 100 = 1,000,000. At “same” the two numbers get a green frame. At “zeros” the zeros of 100 and 1,000 are marked at the eye, in red: 2 and 3. At the last sentence a card: very long numbers, no way back.

1. The phone cannot send the secret number to the server, because the café reads it too.
2. So the two calculate it. The phone picks a secret, two. The server picks a secret, three.
3. The phone sends ten times ten, a hundred. The server sends ten times ten times ten, a thousand.
4. Now the phone takes the thousand two times: a thousand times a thousand is a million.
5. The server takes the hundred three times, and this is a million too.
6. Both have the same secret number now, and this number was never on the way.
7. But the café saw a hundred and a thousand. It counts the zeros, and knows the two secrets.
8. So a real connection takes very long numbers, and a calculation that no computer can turn back.

### 8. What is TLS?

**Picture:** At the title the word TLS, large, with its long form. At “number” a card “1 A secret number”, at “message” a card “2 Encrypted messages”. The same line from the phone to the server, with a small script on it that listens: listen.py. First the real text that it sees: “GET /bill HTTP/1.1”, “Host: 127.0.0.1:20112”, “User-Agent: curl/8.7.1”, with a red open eye. At “with TLS” an envelope closes around the request, and the script sees “\x16\x03\x01\x01F\x01\x00\x01B...” in grey, and only the name pay.citypower.example is still clear in it (blue mark at “name”). At “HTTPS” the word HTTP goes into the envelope and gets its S. At “who” a question mark stands at the right end of the envelope.

1. TLS is the set of rules for these two things. The letters mean transport layer security.
2. First comes a new secret number for each connection. Then each message is a sealed envelope.
3. Emma tries it. A small script listens on the way and prints what it can read.
4. With HTTP only, it reads each word of the request.
5. With TLS, it reads the name of the server, but no page and no bank number.
6. HTTP in this envelope is called HTTPS. The last letter means secure.
7. But an envelope does not say who opens it. For this, the server needs its identity card.

### 9. What is a certificate?

**Picture:** The identity card of the opening, large, now as the certificate of the server, with four rows that come one after the other: “Name: pay.citypower.example”, “Valid from: 2 September”, “Valid until: 30 November”, “Signed by: Example Authority”, and “Public key”. At “private key” a key with a lock in the server rack; the card stands outside of it. At “copies” a second, grey server holds a copy of the card, and a question mark stands beside it.

1. This identity card is the certificate: a small file with facts about the server.
2. The server sends it at the start of each connection, before the first request.
3. The first fact is the name: the address of the payment page.
4. Then come two dates: it is good from the second of September to the thirtieth of November.
5. Then come a public key, and the signature of an office. Each reader can check this signature.
6. This key has a partner, the private key. It is secret, and it must stay on the server.
7. But each visitor gets the certificate, so a thief can copy it. Is this copy enough?

### 10. Why is a copy not enough?

**Picture:** The browser at the left, the server at the right, the certificate at each of them. At “thief” the server is grey: the server of a thief, with a copy of the card. At “number” the browser sends a new number, 58214. Then the real server: at “signs” the number and the private key go into one sign, a long number: 24 9c e1 ... At “public” the browser has the number, the sign and the public key from the certificate, and at “fits” a green tick. In sentence 6 the thief has the number and the card, and an empty place for the private key: red, “The signature does not fit”. At “old” the number changes to 90377, and the old sign gets a red cross.

1. A thief shows a copy of the certificate. The name and the signature of the office are right.
2. So the browser asks for a proof. It sends a new number that nobody knew before.
3. The server signs this number with its private key, as the SSH key does at a login.
4. Only the private key can make this signature. The public key can only check it.
5. The browser takes the public key from the certificate and checks: the signature fits.
6. The thief has no private key. The signature of the thief does not fit, and the browser stops.
7. An old signature does not help the thief, because each connection has a new number.

### 11. What is a certificate authority?

**Picture:** At the left a self-made card with the name of City Power and no signature (red). At “authority” an office with a stamp, “Example Authority”, signs the real card. At the right the phone of Edith with its list “Trusted authorities”, a real list form with some grey lines and one line “Example Authority”. A line goes from the signature on the card to this line in the list, and it gets a green tick. Then three questions stand under each other: name, signature, date, each at its word; the date gets the red cross at “one no”. At the end a card with the name “pay-citypower.example” (another name, a dash) and a green signature, with a warning sign.

1. Anybody can write a card with the name of City Power. Why does a browser believe this one?
2. Because a certificate authority signed it. This office checks who controls the name.
3. Each phone and each browser has a list of the authorities that it trusts.
4. The browser reads the signature, and looks for this authority in its list.
5. So it asks three questions: is the name right, is the signature good, and is the date good?
6. One no is enough, and the red page comes.
7. But three times yes does not mean honest. A thief can get a certificate too, for a different name.

### 12. The date at the door

**Picture:** The three questions of the step before, small at the top: name with a tick, signature with a tick, date open. The laptop of Emma at the left, the server at the right with its open door, port 443. The terminal in the folder city-power: openssl s_client -connect pay.citypower.example:443 \ </dev/null 2>/dev/null | openssl x509 -noout -enddate. The certificate moves from the door to the laptop at “gets”. Output: “notAfter=Nov 30 23:59:59 2026 GMT”. “Nov 30” gets a red mark at “thirtieth”, and the question of the date gets its red cross.

1. For City Power, the name is right and the signature is good. So Emma looks at the date.
2. She wants the certificate that the server sends now, at its open door.
3. The tool openssl connects to the server like a browser, and gets the certificate.
4. The second line sends nothing in, and throws the messages away. Only the certificate goes on.
5. Then it prints only the end date: not after the thirtieth of November.
6. This was yesterday. So the browser is right, and Edith was right too.

### 13. The date on the disk

**Picture:** The server rack, open: in it the disk with the folder certs and the file pay.crt. The terminal, now on the server, in the folder city-power. typed: openssl x509 -in certs/pay.crt -noout -enddate. Output: “notAfter=Jan 29 23:59:59 2027 GMT”, with a green mark at “twenty-ninth”. At “timer” a clock with the date 31 October, from which the file falls onto the disk. At “check” a list of green ticks, one for each night, beside the file. At “door” the list has a line only to the file, and the door with the red date 30 November stands alone.

1. Now Emma goes onto the server, and reads the new file on its disk.
2. The same tool prints the end date of this file: the twenty-ninth of January.
3. So the file is good for two more months.
4. A timer on the server got it thirty days ago, long before the old one ended.
5. And each night, the check of the team read this file, and it was green.
6. The check looked into the drawer. Nobody looked at the door.

### 14. One server, two dates

**Picture:** At “disk” the disk gets its light: “keeps files, also when the server is off”. At “memory” the box of nginx gets its light: “fast, and empty after a stop”. The server rack, large, in two halves: at the left the disk with the file pay.crt, at the right the memory of nginx. A line of time under it: 2 September, 31 October, 30 November. At “starts” the old card goes from the disk into the memory. At “each connection” copies of it go out of the door. At “new file” the card on the disk changes to 29 January (green), and the card in the memory stays at 30 November. The line of time runs to 30 November, and at “last minute” the card in the memory turns red.

1. So one server has two dates. How is this possible?
2. The disk keeps a file for years, even when the server is off. But it is slow.
3. So a program works with a copy in the memory. This is fast, and a stop empties it.
4. When nginx starts, it reads the certificate from the disk into its memory.
5. After that, it shows the copy in its memory at each connection.
6. It started in September, with the old certificate.
7. In October the new file came to the disk, but nginx did not read it.
8. The old copy still worked, day after day, until its last minute.
9. So a new file on the disk changes nothing at the door.

### 15. What is a reload?

**Picture:** nginx in the server with two workers that hold the old card (red date). At “breaks” an open request that is cut (red). Then the reload: two new workers come with the new card (green date). New requests go to the new workers; one old request ends at an old worker and gets its answer, then the old workers go out. The terminal on the server: typed: nginx -s reload. Output: “[notice] signal process started” (shortened). Then on the laptop the openssl command of step 9 again, output “notAfter=Jan 29 23:59:59 2027 GMT” in green. Then curl -I https://pay.citypower.example, output “HTTP/1.1 200 OK”.

1. Emma can stop nginx and start it again. But this breaks each open request.
2. A reload is softer. It tells nginx to read its files again.
3. nginx does its work with helpers, called workers. New workers start with the new certificate.
4. They take each new connection. The old workers finish their open requests, and then they stop.
5. So no customer is thrown out. Emma gives the command: nginx -s reload.
6. She asks at the door again, and now the date is the twenty-ninth of January.
7. Then she sends a request with curl, and the status is two hundred.

### 16. One more line in the renewal

**Picture:** The editor with the real file renew.sh: “#!/bin/sh”, “set -e”, “./certs.sh new”. At “stops” a mark after the last line. At “adds” the new line “nginx -s reload” comes under it, blue. Beside it the way of the card: authority, disk, memory of nginx, door; with the new line the last arrow comes in green. At “certbot” its name on a small card with the line “certbot renew --deploy-hook "nginx -s reload"”. At “ninety” a line of time with a new card each sixty days.

1. The page is green again. But at the next renewal, the same thing can happen.
2. The timer starts a small script. It gets a new certificate, and there it stops.
3. So Emma adds one line: the reload.
4. Now each new certificate goes from the disk to the door, and no person must think of it.
5. Many teams use a finished tool for this, certbot. It can also start a command after a renewal.
6. A free authority, Let's Encrypt, gives certificates for ninety days at most.
7. The short time has a reason: a stolen key works only until this last date.
8. So a renewal comes many times, and a person can forget it.

### 17. A check at the open door

**Picture:** At the left the old check with its line to the file on the disk; the line goes away at “new check”. The new check, check-door.sh, has a line to the door of the server, beside the phone of Edith, which uses the same door. The terminal on the laptop: ./check-door.sh pay.citypower.example:443, output “notAfter=Jan 29 23:59:59 2027 GMT” and “Certificate will not expire”, then echo $?, output 0 (green). At “ten days” a card with “11 December”, and the output “Certificate will expire” with the number 1 and a bell (red). Under it a line of time: the alarm stands fourteen days before the end date.

1. One thing is still wrong: the check of the team reads the file on the disk.
2. Emma writes a new check. It connects to the door of the server, like the phone of Edith.
3. It asks openssl one question: does this certificate end in the next fourteen days?
4. The answer is no. So the check gives back the number zero, and this means that all is good.
5. Then she tests it with a certificate that ends in ten days. The number is one, and an alarm comes.
6. So next time, the team knows it two weeks before Edith.

### 18. What is a reverse proxy?

**Picture:** The server rack, large. At the door (port 443) nginx with its card. Behind it, in the same server, the payment app as a program with its name “app.py” and its number “8001”. A request of Edith comes in an envelope; at “opens” nginx opens it, and the plain request goes on to the app; the answer comes back and goes out in an envelope. At “reverse proxy” the name stands over nginx. The settings pay.conf in the editor: “location / {” and “proxy_pass http://127.0.0.1:8001;”, the second line marked at “proxy pass”. At “directly” an arrow from outside to 8001 stops at the wall of the server.

1. The certificate is safe now. But nginx does not know any bill. So who writes the answer?
2. Behind nginx, on the same server, runs the payment app. It listens on port eight thousand and one.
3. nginx opens the envelope, and gives the request to the app.
4. The app writes the answer, and nginx sends it back to Edith.
5. A server that stands in front of your apps like this is called a reverse proxy.
6. One line in the settings of nginx does it: proxy_pass, with the address of the app.
7. So the app needs no certificate. It listens only inside the server: nobody can reach it directly.

### 19. One copy is not enough

**Picture:** The same server. The app is one box with the name “copy 1”. At “stops the app” the box goes dark. nginx still stands at the door with its green card, and its arrow to 8001 ends in nothing (red). The terminal on the laptop: curl -I https://pay.citypower.example, output “HTTP/1.1 502 Bad Gateway”, with 502 red at its word. Beside it the phone of Edith with the real page of nginx: “502 Bad Gateway”, “nginx/1.28.3”.

1. In the afternoon, Emma brings a new version of the app. For this, she stops the app.
2. nginx still stands at the door, and its certificate is good. But nobody is behind it.
3. Emma asks with curl. The status is five hundred and two: bad gateway.
4. It means that the server in front works, but the app behind it gave no good answer.
5. For Edith, the reason is not important. She cannot pay again.
6. So one copy of the app is not enough.

### 20. What is a load balancer?

**Picture:** The same server with copy 1 on 8001. The terminal on the server: python3 app.py 2, output “copy 2 listens on port 8002”, and the box copy 2 comes under copy 1. Then the settings two-copies.conf in the editor: “upstream payment {”, “zone payment 64k;”, “server 127.0.0.1:8001;”, “server 127.0.0.1:8002;”, “}”. The two server lines get a mark at “two copies”, the zone line at “zone”. Then nginx -t with “syntax is ok” and nginx -s reload. Then four requests with curl https://pay.citypower.example/bill: “(copy 1)”, “(copy 2)”, “(copy 1)”, “(copy 2)”, and four balls go from nginx to the copies in turn. At the end the name “load balancer” over nginx.

1. Emma starts the app again, and then a second copy of it, on port eight thousand and two.
2. In the settings of nginx, she writes a list with the two copies. The list is called upstream.
3. The line zone gives all workers one common count. Without it, each worker counts alone.
4. First she tests the settings with nginx -t. Then she does a reload, as before.
5. She sends four requests: copy one, copy two, copy one, copy two.
6. A server that shares the requests between copies like this is called a load balancer.
7. So nginx has two jobs now. It is one program with two names.

### 21. The full path in one picture

**Picture:** One map in three fields: Ask, Receive, Answer. Left: the phone of Edith with the browser and its list of trusted authorities. Middle: the server in front with nginx, the certificate (green, 29 January) and the private key. Right: copy 1 (8001) and copy 2 (8002). One request goes from the left to the right and back: in an envelope between the phone and nginx, plain between nginx and a copy. Each field lights up at its sentence.

1. This is the full path of one request, in three parts: ask, receive, answer.
2. Edith asks, at the left. Her browser has its list of authorities.
3. nginx receives, in the middle. It shows the certificate, and proves it with the private key.
4. Then it opens the envelope, and picks a copy of the app.
5. The copy answers, at the right. It knows nothing about certificates.
6. The answer goes back through nginx, again in an envelope.
7. So the server in front proves the name, and it shares the work.

### 22. Emma stops one copy

**Picture:** The right half of the map: nginx and the two copies. At “stops copy one” the box copy 1 goes dark. The terminal on the laptop: curl https://pay.citypower.example/bill, three times the output “Bill for November: 64.20 (copy 2)”. A ball goes from nginx to copy 1, comes back, and goes to copy 2, at “no connection”. Beside it the phone of Edith: “Bill paid”, green. At “starts again” copy 1 gets its light back, and a ball goes to it. At “middle of a payment” a single request “POST” in copy 1, which goes dark: the arrow to copy 2 gets a cross, and 502 comes. At “two times” two bills of 64.20 with a red cross.

1. Now the test. Emma stops copy one, between two requests.
2. She asks three times, and three times the bill comes from copy two.
3. nginx tried copy one, got no connection, and gave the request to copy two.
4. Each answer needs less than one tenth of a second, so Edith sees nothing of it.
5. When copy one starts again, it gets requests again after a few seconds.
6. But one case is different: a copy dies in the middle of a payment.
7. Then nginx does not send the payment again, because a second try can take the money two times.

### 23. Do you need your own nginx?

**Picture:** Three questions from top to bottom, with the answer at the right, each at its word. First: “A hosting service shows your page” with “it renews the certificate, no nginx”, green. Second: “A server of your own” with nginx, a certificate and a timer. Third: “A stop of some minutes is fine” with one copy, or “not fine” with two copies.

1. Do you need all this for each web page? Three questions help you.
2. Does a hosting service show your page, and does it give you a certificate?
3. Then the service also renews the certificate, and you need no nginx of your own.
4. Or do you have a server with your own apps on it?
5. Then put one server in front, and let a program renew the certificate.
6. And is it fine when your app stops for a few minutes? Then one copy is enough.
7. If each stop costs you customers, run two copies.

### 24. Dos and don’ts

**Picture:** Two columns: three things to do (green ticks), three things not to do (red crosses), each with its reason. The last sentence gets a line of its own below the two columns.

1. Some rules help you with each certificate and each server in front.
2. Check the date at the open door, because the customers do not get the file on the disk.
3. Do a reload after each renewal, because nginx reads the file only at a start or a reload.
4. Test the settings before each reload, because then you see a fault before you use it.
5. Do not put the private key into Git, because then others can act as your server.
6. Do not go past the red page, because you do not know who reads your bank number.
7. Do not renew by hand, because a person forgets a date.
8. And if one server dies, its two copies die with it. For more safety, use two servers.

### 25. Edith pays, and your turn

**Picture:** The scene of the opening again: Edith in her armchair, calm. Her large phone shows the page of City Power with “Bill for November”, “64.20” and then “Bill paid” in green. Beside it the card with “valid until 29 January”, green, in the hand of nginx, small. At “new version” copy 1 is dark for a moment, and copy 2 answers. Below two steps for the viewer: “1. Read the end date at the door of your own site”, with the command openssl s_client -connect your-site.example:443 \ -servername your-site.example </dev/null 2>/dev/null | openssl x509 -noout -enddate, and “2. Put this date into a check”.

1. Look at the morning of Edith one more time, now with the new line and the new check.
2. The new certificate comes, nginx reads it on the same night, and no red page comes.
3. Edith opens the page on her phone, sees her bill, and pays it.
4. At this moment, Emma puts a new version into copy one. Copy two answers.
5. A certificate proves the name of your server until a date. nginx shows the one that it loaded.
6. Now read the end date of your own site. Ask the open door, and not the file.
7. The command is on the screen. Then put this date into a check, so that you hear of it first.
