# The software supply chain: storyboard

**Claim:** Know each part in your image, and check a new version before you take it. A signature proves only who signed the image.

**The idea:** A plant shop writes clean code, and still sends the addresses of its customers to a stranger: the build took a poisoned new version of a small library by itself. A jar of jam shows the idea one time, in steps 8 and 9: the label lists what is in it, and the seal shows who closed it. After that, the story is only the work of Helen: she finds the way of the poison, fixes each version, makes a list of parts, searches and scans it, builds a good image, signs it, and lets the cluster refuse an image with no signature.

| Real thing | In the story |
|---|---|
| The image | The jar |
| The parts from other people | The sugar from a mill |
| The list of parts, SBOM | The label |
| The signature | The seal |
| The check in the cluster | The shop that refuses a jar with no seal |

## Where the comparison stops

1. A seal does not say that the sugar is good. A signature also does not say that the parts are clean. Step 9 says it, and step 18 shows it.
2. A label on a jar can be wrong. An SBOM can also miss a part: syft reads the notes of the packages, and a loose file has none. Step 10 says it.
3. Greenleaf, Simon, the package textfix, the stolen account, the three days and the warning are inventions. On the day of the test, the public store of Python had no package with the name textfix. In the lab, the package comes from a small store on the laptop. Its version 3.2.0 is harmless: it writes the text into a file in its own container, and sends nothing. Never start a really poisoned package, also not for a test.
4. The scanner does not know textfix because it is an invention. For real poison, it can take hours or days until it is in a list.
5. All lines in the terminal come from runs (redo/brief/runs/d63). The scan is from the day of the test, and it changes. The address after --index-url is the small store of the lab. Without it, uv asks the public store, and there a stranger can take the free name textfix. One command is shorter in the film: in the lab, helm also gets a file with settings (kyverno.yaml).
6. The signature stays away from the public log and needs no sign-in. A real release usually writes into this log. The page says it.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | One poisoned part |  | 43 s |
| 2 | A part with a second job |  | 40 s |
| 3 | What is a supply chain? |  | 29 s |
| 4 | What is a dependency? |  | 27 s |
| 5 | How did the poison come in? |  | 35 s |
| 6 | What is a fixed version? |  | 33 s |
| 7 | A fingerprint for each part |  | 33 s |
| 8 | A jar with a label and a seal | Jar | 32 s |
| 9 | The jar and the image | Jar | 31 s |
| 10 | What is an SBOM? |  | 31 s |
| 11 | Which images have the part? |  | 36 s |
| 12 | What is a scanner? |  | 30 s |
| 13 | What does a scan miss? |  | 32 s |
| 14 | A good image goes to the registry |  | 31 s |
| 15 | What is a digest? |  | 29 s |
| 16 | What is a signature? |  | 33 s |
| 17 | Helen closes the image |  | 33 s |
| 18 | What does it not prove? |  | 32 s |
| 19 | What is an admission check? |  | 40 s |
| 20 | The cluster refuses a strange image |  | 35 s |
| 21 | All steps in one picture |  | 34 s |
| 22 | When is less enough? |  | 31 s |
| 23 | Dos and don’ts |  | 35 s |
| 24 | A chain with names, and your turn |  | 36 s |

Total: about 13:19.

### 1. One poisoned part

**Picture:** Simon, a customer, at his kitchen counter with a paper letter in his hand. Beside him the same letter, large: Greenleaf, plants and garden. Its text: "Dear Simon, a stranger copied your name and your address from our shop." It is there from the first word, and the words "your name and your address" turn red at "copied" in sentence 2. The sign "Expected: Only our own code" (green, tick) at "care" in sentence 3, the sign "Wrong: A poisoned part" (red, cross) at "poisoned" in sentence 5. At "parts" in sentence 4 the panel comes: a chain with nine links, straight, from the left to the right. Eight links have the same metal, with the names app, web server, base system and others. At "One" in sentence 5 the link textfix gets a different metal and a small crack, red. In sentence 6 a small green tick "all tests passed" stands over the chain, and the link stays red. At the title the same chain: a good link stands in the place of the strange one, large and green, with the text "textfix 3.1.0" and a tick, and a small seal closes the chain.

1. Simon opens a letter from the plant shop Greenleaf, and it is bad news.
2. A stranger copied his name and his address from the shop.
3. The team of the shop wrote its own code with care, and no line of it was bad.
4. But the app also uses small parts from other people.
5. One of these parts got a poisoned new version, and the next build took it by itself.
6. The part still did its normal job, so all tests passed.
7. All that goes into your app is its supply chain. Know each part, and check each new version.
8. In this video, you list the parts of an image, sign it, and learn what a signature proves.

### 2. A part with a second job

**Picture:** Helen at her desk with a laptop. In sentence 2 a page with a public warning: "textfix 3.2.0 copies each text that it gets" (note: Example). In sentence 3 a small form: simon  stone, 12 mill  road goes into a block textfix, and Simon Stone, 12 Mill Road comes out. In sentence 4 the terminal, folder greenleaf: the curl command with the answer Simon Stone, 12 Mill Road, green tick. In sentence 5 docker exec shop cat /tmp/copy.txt and its two lines, red. In sentence 6 an arrow from this copy out of the shop to a grey person with no name, red. In sentence 7 the terminal: python -m unittest with OK, and a small eye that looks only at the label.

1. Helen builds the web shop of Greenleaf. Yesterday, she read a public warning.
2. It names a small library that her shop uses: textfix, version three dot two.
3. Its job is simple. A customer types an address with too many spaces, and textfix makes it tidy.
4. In a closed test, Helen asks her shop for a parcel label. The label is correct.
5. Then she looks into the container. A second file has a copy of the name and the address.
6. In the live shop, this copy went out to a stranger, for three days.
7. The test of the shop looks only at the label. So it said: all is well.

### 3. What is a supply chain?

**Picture:** The image of the shop as an open box. In sentence 2 one small blue block app.py. In sentence 3 many small blocks fill the box around it, a counter goes up to 99. In sentence 4 the blocks sort into three groups with their numbers: Linux 87, Python packages 11, Python 1. In sentence 5 a way from the left to the right: other people, build, registry, server, customer, with the name software supply chain. In sentence 6 one place in the way gets a red cross, and app.py stays blue.

1. How much of this shop did Helen write? She counts.
2. Her own code is one file: app dot py.
3. All other parts come from other people, and there are ninety-nine of them.
4. Eighty-seven belong to Linux, eleven are Python packages, and one is Python itself.
5. All parts, and all tools on the way to the customer, are the software supply chain.
6. An attacker needs only one weak place in it. He never touches the code of Helen.

### 4. What is a dependency?

**Picture:** A tree that grows from the left to the right. At the left app.py. In sentence 2 three blocks: Flask, gunicorn, textfix. In sentence 3 behind Flask: Jinja2, Werkzeug, click, blinker, itsdangerous; behind Jinja2: MarkupSafe; behind gunicorn: packaging. In sentence 4 a counter: 3 names, 10 packages, and pip beside it. In sentence 5 the seven that she never chose get a sand ring, each with the same small key of the shop.

1. A part of other people that your app needs is a dependency.
2. Helen chose three: Flask for the web page, gunicorn as the server, and textfix.
3. But Flask needs more parts, for example Jinja and Werkzeug. And these need one more.
4. So her three names became ten packages. With pip, the install tool, there are eleven.
5. Helen never chose the other seven, but their code runs with the same rights as her own.

### 5. How did the poison come in?

**Picture:** In sentence 2 the editor with requirements.in, three lines: flask==3.1.2, gunicorn==23.0.0, textfix==3.*, the last one marked. In sentence 3 a shelf, the package store, with textfix 3.1.0, and an arrow into the image greenleaf:1.3.0, green. In sentence 4 a second box comes onto the shelf: textfix 3.2.0, red. In sentence 5 a second build with the same file; a small sign "the same file". In sentence 6 the arrow takes the new box, and the image greenleaf:1.4.0 gets a red part.

1. How did the poison come in? Nobody at Greenleaf chose the new version.
2. The file requirements dot in has the names. For textfix, it says: any version three.
3. The shop one dot three got textfix three dot one. That was the newest one on that day.
4. Then an attacker stole the account of the author, and put version three dot two into the store.
5. Three days ago, the pipeline built the shop one dot four, from the same file.
6. But now three dot two was the newest one, so the build took it by itself.

### 6. What is a fixed version?

**Picture:** The editor with requirements.in: at "writes" in sentence 2 textfix==3.* becomes textfix==3.1.0, green. In sentence 3 the tree of step 4, small: three blocks have a lock, seven are open. In sentence 4 the terminal, typed: uv pip compile requirements.in --generate-hashes --index-url http://localhost:8063/simple/ --no-header -o requirements.txt, with a label at the address (the small store of this lab), and the answer Resolved 10 packages. In sentence 5 a second file requirements.txt with ten lines, and all ten blocks of the tree get a lock. In sentence 6 two builds side by side with the same ten versions.

1. The first cure is a fixed version: one exact number in place of any version three.
2. Helen goes back to the good version. She writes three dot one dot zero into her file.
3. But seven other packages do not stand in this file, so they can still change.
4. So a tool writes the complete list for her: uv pip compile.
5. The new file, requirements dot txt, has all ten packages, each with its exact version.
6. Now two builds of this file get the same versions, today and next month.

### 7. A fingerprint for each part

**Picture:** In sentence 1 two boxes with the same label textfix 3.1.0, and one has a different content (red dot). In sentence 2 the editor with requirements.txt: textfix==3.1.0 \ and --hash=sha256:eb515dfe22458aef..., the hash is marked. In sentence 3 a package, one letter changes, and its fingerprint changes completely. In sentence 4 a line "# one more line" goes into the package. In sentence 5 the terminal: docker build -t greenleaf:try . and the answer ERROR: THESE PACKAGES DO NOT MATCH THE HASHES, with the lines Expected and Got; here the red is good, so the build gets a stop sign and a green tick "stopped". In sentence 6 a pull request with one changed line, and a person who looks.

1. Is a number enough? In some stores, a different file can stand behind the same number.
2. So the list also has a fingerprint for each package: a hash, made from its content.
3. If one letter in the package changes, its fingerprint is a different one.
4. Helen tests it. She changes the good textfix a little, and keeps the number.
5. The build stops, because the package does not match its fingerprint.
6. From now on, a new version changes this file. So it comes with a pull request, and a person looks.

### 8. A jar with a label and a seal

**Picture:** Soft 3D. A farm shop table with a jar of jam. In sentence 2 a bag of sugar from a mill and an empty glass from a factory come to the farm, and the jar gets full. In sentence 3 a small radio with waves, and the bag of sugar turns red. In sentence 4 the label on the jar, large: strawberries, sugar (mill), and a finger on the word sugar. In sentence 5 a paper seal goes over the lid. In sentence 6 a shop keeper puts a jar with no seal aside, and takes a jar with a seal.

1. Think of a jar of jam from a small farm.
2. The farm cooks the jam, but the sugar comes from a mill, and the glass from a factory.
3. One day, the radio warns people about bad sugar from this mill.
4. Which jars have it? The label tells you, because it lists the fruit, the sugar and the mill.
5. Over the lid goes a seal. It shows who closed the jar, and that nobody opened it.
6. A careful shop refuses a jar with no seal.

### 9. The jar and the image

**Picture:** The same jar. In sentence 1 the jar gets the name image, the bag of sugar gets the name dependency. In sentence 2 the label gets the name SBOM. In sentence 3 the seal gets the name signature. In sentence 4 the shop keeper gets the name check in the cluster. In sentence 5 the seal is green and the sugar in the jar is red, at the same time. In sentence 6 the 3D scene goes, and the image of the shop stands there, with an empty place for a label and an empty place for a seal.

1. The jar is the image, and the sugar is a part from other people.
2. The label is the list of parts. In software, this list has the name SBOM.
3. The seal is the signature of the image.
4. And the careful shop is the cluster: it looks for the seal before it takes the jar.
5. But a seal does not say that the sugar is good. A farm can also close a bad jar.
6. Now Helen makes the label first, and then the seal.

### 10. What is an SBOM?

**Picture:** In sentence 1 the image greenleaf:1.4.0 and a white label. In sentence 2 the four words software bill of materials, with the letters S B O M marked. In sentence 3 the terminal, typed: syft greenleaf:1.4.0 -o spdx-json=sbom/greenleaf-1.4.0.json. In sentence 4 the list scrolls: names with versions, and the counter 99. In sentence 5 the line pkg:pypi/textfix@3.2.0 stops in the middle, red. In sentence 6 a package with a small note goes into the list, and a loose file with no note stays outside, sand.

1. An SBOM is a file with the name and the version of each part.
2. The letters mean: software bill of materials.
3. The tool syft reads an image and writes this file. Helen starts with the shop one dot four.
4. The list has ninety-nine parts from other people. This is how she counted them.
5. And one line of the list says: textfix, three dot two dot zero.
6. Syft reads the note that each package brings. It can miss a loose file with no note.

### 11. Which images have the part?

**Picture:** Four lists side by side with their names: greenleaf-1.3.0, greenleaf-1.4.0, labels-2.0, stock-1.1. The two new apps come at their words in sentence 2. In sentence 4 the terminal, typed: grep -l "textfix@3.2.0" sbom/*.json. In sentence 5 the two names sbom/greenleaf-1.4.0.json and sbom/labels-2.0.json, and their lists turn red. In sentence 6 the other two lists get a green tick. In sentence 7 a clock with "under 1 second".

1. The warning brings one more question. Who else at Greenleaf uses this part?
2. The company has two more apps. One prints the parcel labels, and one counts the plants.
3. Helen makes a list for each image, four lists in total.
4. Then one command looks for textfix three dot two in all four.
5. Two names come back: the shop one dot four, and the app for the labels.
6. The old shop has the good version, and the stock app never used textfix.
7. The search took less than one second. With no lists, she must open each image.

### 12. What is a scanner?

**Picture:** In sentence 1 many warnings fall like papers, and Helen cannot read them all. In sentence 2 two lists beside each other: the SBOM at the left, a public list of known faults at the right, and lines compare them. In sentence 3 the terminal: trivy sbom --ignore-unfixed sbom/greenleaf-1.4.0.json; the image stays outside, grey. In sentence 4 one row: Flask, 3.1.2, fixed 3.1.3, CVE-2026-27205, LOW. In sentence 5 the editor: flask==3.1.2 becomes flask==3.1.3. In sentence 6 the line textfix 3.2.0 of the SBOM, with an empty place beside it in the public list.

1. This warning came to Helen by luck. Nobody can read all warnings for ninety-nine parts.
2. A scanner does it. It compares your list with a public list of known faults.
3. Helen gives her list to trivy. It needs only this file, and not the image.
4. One line comes back: Flask has a small fault, and three dot one dot three repairs it.
5. So she writes this new version into her file.
6. But about textfix, the scanner says nothing.

### 13. What does a scan miss?

**Picture:** In sentence 1 the scanner in front of the red part, it looks at it, and passes. In sentence 2 the public list: only faults with a number stand there. In sentence 3 a line of time: the day of the build, then the day of the warning; between them the poison is there and nobody sees it. In sentence 4 two cards: "no known fault" green tick, "no fault" red cross. In sentence 5 a new version stands in a waiting place with seven small days, and other people look at it. In sentence 6 a repair for a known fault goes past the waiting place at once.

1. Why nothing? A scanner knows only what somebody reported, and what stands in its list.
2. New poison is not in this list.
3. On the day of the build, nobody knew about it. So a scan on that day was clean too.
4. A clean scan means: no known fault. It does not mean: no fault.
5. Against new poison, time helps. Helen now waits seven days before she takes a new version.
6. Other people can find the poison in this time. Only an urgent repair does not wait.

### 14. A good image goes to the registry

**Picture:** The terminal, folder greenleaf: docker build -t greenleaf:1.4.1 . In sentence 2 requirements.txt goes into the build, textfix 3.1.0 and flask 3.1.3 green. In sentence 3 the new list, grep -o "textfix@[0-9.]*" with textfix@3.1.0, and the scan with 0, green. In sentence 4 a second small image labels:2.1, green. In sentence 5 a registry on the laptop, name registry.localhost:5001, and docker push registry.localhost:5001/greenleaf:1.4.1; the image goes into it.

1. Now Helen builds the shop again, as one dot four dot one.
2. The build takes the fixed list, with the good textfix and the new Flask.
3. She makes a new list of parts and scans it. Textfix is the good one, and no fault comes back.
4. The app for the labels gets the good version too.
5. Then she gives it the name of a registry, the store for images, and pushes it there.
6. For this test, the registry is on her laptop.

### 15. What is a digest?

**Picture:** The registry with the image greenleaf:1.4.1. In sentence 1 the last line of the push: 1.4.1: digest: sha256:..., the digest is marked blue. In sentence 2 the tag 1.4.1 as a label on a string. In sentence 3 the label moves to a second, different image, red. In sentence 4 the digest is pressed into the image like a stamp and does not move. In sentence 5 the terminal: IMAGE=$(docker inspect -f '{{join .RepoDigests "\n"}}' registry.localhost:5001/greenleaf:1.4.1 | grep registry), then echo $IMAGE with the full name.

1. The push gives back a digest. It is the fingerprint of the complete image.
2. Why does Helen need it? The image already has a name: greenleaf, one dot four dot one.
3. But this name is only a label. Tomorrow, somebody can put it on a different image.
4. A digest belongs to one content. A different image always has a different digest.
5. So Helen asks for the name with the digest, and keeps it in the variable IMAGE.

### 16. What is a signature?

**Picture:** In sentence 1 the image with its digest, and a question mark over it: who? In sentence 2 two keys, one clay and one blue. In sentence 3 the private key goes to Helen, with a lock. In sentence 4 copies of the public key go to three people and to a cluster. In sentence 5 the terminal: cosign generate-key-pair --output-key-prefix ~/keys/cosign, and the answers Private key written to, Public key written to. In sentence 6 the folder ~/keys stands outside of the folder greenleaf, which has the sign of Git. In sentence 7 a small page of a GitHub run with no key in it.

1. The digest says which image it is. But who says that it is ours?
2. A signature gives the answer. It needs two keys that belong together.
3. The private key signs. Only Helen has it.
4. The public key checks a signature. All people can have it.
5. The tool cosign makes both, and a password protects the private one.
6. Helen keeps the keys outside of the project folder, so they never go into Git.
7. A pipeline on GitHub can also sign with no stored key at all.

### 17. Helen closes the image

**Picture:** The terminal, folder greenleaf. typed: cosign sign --key ~/keys/cosign.key --signing-config no-log.json $IMAGE. In sentence 2 the private key and the digest go together, and a seal comes out. In sentence 3 the option --signing-config no-log.json is marked. In sentence 4 Pushing signature to: registry.localhost:5001/greenleaf, and the seal lies beside the image in the registry. In sentence 5 cosign verify --key ~/keys/cosign.pub --rekor-threshold=0 $IMAGE. In sentence 6 the line "The signatures were verified against the specified public key", green tick. In sentence 7 the seal, large, with two words: who, unchanged.

1. Now Helen signs the image with the command cosign sign.
2. It takes the private key and the digest, and makes the signature from both.
3. Cosign can also write into a public log. This is a private test, so the option turns it off.
4. The signature goes into the registry, beside the image.
5. Then she checks it with the public key: cosign verify.
6. The answer: the signature belongs to this key.
7. So the owner of the key signed this image, and nobody changed it after that.

### 18. What does it not prove?

**Picture:** In sentence 1 the old image greenleaf:1.4.0 with the red part textfix 3.2.0; it goes into a separate place of the registry with the name test. In sentence 2 the green seal goes onto it. In sentence 3 the terminal: cosign verify --key ~/keys/cosign.pub --rekor-threshold=0 $BAD and the same line "The signatures were verified against the specified public key". In sentence 4 the image is seen from the outside with a green seal, then from the inside with the red part. In sentence 5 the red part does its job again, copy.txt. In sentence 6 two cards: signature = who, list of parts = what.

1. Does a signature stop poison? For a test, Helen takes the old image, one dot four.
2. She knows that the bad textfix is in it, and she signs it with the same key.
3. Then she checks it. The answer is the same: the signature belongs to this key.
4. And this is true. Helen signed the image. But the poison is still in it.
5. A signature does not look into the image.
6. So the signature says who, and the list of parts says what. You need both.

### 19. What is an admission check?

**Picture:** The entrance of a cluster: orders come from the left, the API server stands in the middle, the Pods are at the right. In sentence 2 an order comes, stops at the entrance, and a check says yes or no. In sentence 3 Kyverno with its sign stands at the entrance; the terminal: helm install kyverno ... In sentence 4 the editor with policy.yaml. In sentence 5 glob: "registry.localhost:5001/*" is marked. In sentence 6 -----BEGIN PUBLIC KEY----- is marked. In sentence 7 verifyImageSignatures and validationActions: [Deny] are marked. In sentence 8 kubectl apply -f policy.yaml with imagevalidatingpolicy.policies.kyverno.io/only-signed created, and the policy goes to Kyverno.

1. A signature helps only if somebody looks at it, each time. The cluster can do this.
2. Each new Pod goes through the entrance of Kubernetes. There, an admission check says yes or no.
3. For signatures, Helen installs a tool with the name Kyverno.
4. Kyverno needs a rule from her: a policy. It is one file with three parts.
5. Part one says where: each Pod with an image from the registry of Greenleaf.
6. Part two is the public key of Helen.
7. Part three says: each image needs a signature for this key. If not, deny the Pod.
8. She sends the policy to the cluster with kubectl apply.

### 20. The cluster refuses a strange image

**Picture:** The registry at the left, the entrance with Kyverno in the middle, the server at the right. In sentence 1 a grey person puts an image into the registry, name greenleaf:1.4.2, no seal. In sentence 2 the terminal: kubectl run shop --image=registry.localhost:5001/greenleaf:1.4.2. In sentence 3 the image stops at the entrance, and the answer comes in short lines: denied the request: ... This image has no signature of Greenleaf. ... no signatures found. In sentence 4 the server stays empty. In sentence 5 the same command with 1.4.1: pod/shop created, the image with the seal goes through, green, and a Pod runs. In sentence 6 the name of the image in the Pod: greenleaf:1.4.1@sha256:..., the digest is marked blue.

1. Now a test. Helen plays a stranger who pushes his own image, one dot four dot two.
2. It has a good name, so nobody sees a difference. Then the order to start it comes in.
3. Kyverno looks for a signature, finds none, and refuses the Pod.
4. Nothing starts, and the error says why: this image has no signature of Greenleaf.
5. Then Helen starts her own shop, one dot four dot one. The signature is there, and the shop runs.
6. Kyverno also wrote the digest into the Pod. So a moved label cannot change this Pod.

### 21. All steps in one picture

**Picture:** One big map with three fields from the left to the right. In sentence 2 the field Choose with your code, parts from other people, fixed versions. In sentence 3 the field Build with image, SBOM, scan, signature. In sentence 4 the field Run with registry, admission check, cluster. In sentence 5 a red part textfix 3.2.0 comes from the left and stops at fixed versions. In sentence 6 a light goes over the SBOM and the scan. In sentence 7 a strange image comes into the registry and stops at the admission check.

1. Look at the complete way of the shop. It has three fields.
2. Choose: your code, the parts from other people, and a fixed version for each part.
3. Build: the image, its list of parts, the scan, and the signature.
4. Run: the registry, the admission check, and the cluster.
5. The fixed versions stop a surprise. No new part comes in by itself.
6. The list and the scan find a bad part, as soon as somebody reports it.
7. And the signature with its check stops an image that is not yours.

### 22. When is less enough?

**Picture:** Three cases from top to bottom, each with its answer at the right at its sentence: a small private tool = fixed versions and one scan; an app with data of customers = also a list for each version; a cluster where many people start images = also signature and check. In sentence 5 three small places: the file requirements.txt, a pipeline, a policy in a cluster.

1. Do you need all of this? Ask who uses your app, and who can start images.
2. A small tool that only you use? Fixed versions and one scan in the pipeline are enough.
3. An app with data of customers? Then also keep a list of parts for each version that you ship.
4. A cluster where many people start images? Then sign, and let the cluster check it.
5. You meet these things in the file with your libraries, in a pipeline, and in a cluster.

### 23. Dos and don’ts

**Picture:** Two columns: three things to do in green, three things not to do in red, each with its reason. Each line comes at its sentence.

1. Some rules help you with each image.
2. Fix each version with its fingerprint, because then no new part comes in by itself.
3. Keep the list of each image that runs, because a warning can come months later.
4. Scan your old lists again, because people report new faults each day.
5. Do not sign a name, because a name can move. Sign the digest.
6. Do not read a signature as clean. It says only who signed.
7. And do not put the private key into Git, because each person with the key can sign as you.

### 24. A chain with names, and your turn

**Picture:** Simon at his kitchen counter again, with a second letter: "The bad part is out. Each part of our app now has a name and a fixed version." In sentence 2 the chain of the opening comes, with the green link textfix 3.1.0 and the seal. In sentence 3 a light goes from link to link and each link shows its name. At sentence 4 and 5 the claim, large, in two lines. In sentence 6 the terminal: syft my-app:1.0. In sentence 7 a light goes over grey lines, and one line gets a question mark.

1. Simon gets a second letter. The bad part is out, and the shop tells him how it came in.
2. In the chain of Greenleaf, a good link now stands in the place of the poisoned one.
3. And each link has a name and an exact version.
4. Know each part in your image, and check a new version before you take it.
5. A signature proves only who signed the image.
6. Now it is your turn. Run syft for one image that you use.
7. Count the names that you do not know. These people are in your supply chain.
