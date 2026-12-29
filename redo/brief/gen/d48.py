"""Lesson d48, "From test to production with GitOps", in the form of the model site: one part for each chapter of the film. Run: python3 redo/brief/gen/d48.py

Each output comes from a run on a Mac with 18 cores (kind 0.33.0 with three nodes, Kubernetes 1.37.0, Argo CD 3.6.7). The scripts and the logs: brief/runs/d48/.
The film: videos/story/d48. The text obeys ASD-STE100. The page has the work at the desk."""
import json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d48_values import part, FILM, V, sec
from d48_fig import F8
LAB = ROOT.parent / "labs/bookshop-promote"
FILE = lambda f: (LAB / f).read_text().rstrip()
def LINES(f, a, b): return "\n".join(FILE(f).split("\n")[a - 1:b])
CUT = lambda t: re.sub(r"(sha256:[0-9a-f]{6})[0-9a-f]{58}", r"\1...", t)
def RUN(name, cmd, show=None, nth=0, keep=None):
    """A command and its output from one part of film.log, with short digests. show: the form of the command on the page. keep: only the lines with this text."""
    o = part(name).split("$ " + cmd + "\n")[1 + nth].split("\n$ ")[0].rstrip()
    o = "\n".join(l for l in o.split("\n") if not l.startswith("[") or l.startswith("[main") or l.startswith("[production"))
    if keep: o = "\n".join(l for l in o.split("\n") if re.search(keep, l))
    return CUT("$ " + (show or cmd) + "\n" + o)
IDS = "kubectl get pods -A -l app=bookshop -o custom-columns=PLACE:.metadata.namespace,IMAGE:.spec.containers[0].image,IMAGE ID:.status.containerStatuses[0].imageID"
SMOKE = lambda p: f"kubectl exec -n {p} deployment/bookshop -- python smoke.py"

S1 = """Start the practice system, and play Monday: build version 1.4.2, and put it into the test shop.

Here are the two places of the lab. An [environment](#d34) is one full copy of a system for one purpose:

| | Test | Production |
|---|---|---|
| Who orders | The team | The customers |
| Copies of the shop | 1 | 3 |
| Folder in Git | `overlays/test` | `overlays/prod` |
| Namespace in the cluster | `test` | `prod` |

`prod` is the usual short form of production. Both places are in one small cluster on your laptop, and each one has a server of its own. In many companies, production is a cluster of its own.

The shop answers one question: what does a book of 20 euros cost with this voucher?

```python shop.py:7,13
""" + FILE("places/shop/shop.py") + """
```

Line 7 is the list of vouchers. Line 13 looks for the word of the customer in this list.

On Wednesday, a colleague adds one line after line 12: `code = code.lower()`. It makes all letters small, so that customers can also type `book10`. But the list has `BOOK10` in capital letters. Now no word fits any more, and each customer pays the full price.

He gives the new image the same name. On Thursday, production gets it. Ask the cluster for the name and for the content:

```text
""" + (RUN("Thursday: production", IDS, "./ids.sh").replace("localhost:5001/bookshop@sha256:", "...").replace("localhost:5001/bookshop:", "...:").replace("IMAGE                           IMAGE ID", "IMAGE       IMAGE ID") if FILM else "") + """
```

The names and the digests are cut here, with dots. The script `ids.sh` holds one long `kubectl` command. It takes three fields from each Pod: the namespace, the name of the image in the file, and the image ID. The image ID is the content that the server got.

All names are equal, and the content is not. A person who looks only at the version sees no problem."""

S2 = """Make a number from a content yourself, first in the head, and then with a tool.

Take two short texts, `18` and `20`. The rule: add the digits.

| Content | Digits | Number |
|---|---|---|
| `18` | 1 + 8 | 9 |
| `20` | 2 + 0 | 2 |
| `27` | 2 + 7 | 9 |

The first two rows show the use: different content, a different number, and nobody had to choose it. The third row shows the weak point: two contents have the same number. Such a number proves nothing.

SHA-256 is a rule for real work. It mixes each part of the content into the result, so one changed character gives a completely different number. The result always has 64 characters, for a file with two digits and for a film.

```text
""" + (re.sub(r"(?m)^([0-9a-f]{16})[0-9a-f]{48}", r"\1...", RUN("two text files", "shasum -a 256 monday/1.4.2.txt wednesday/1.4.2.txt")) if FILM else "") + """
```

Your computer must show the same two numbers, because you have the same content. The command prints all 64 characters. Here you see the first 16.

Three facts about such a number:

- The name does not count: a copy with a different file name has the same number.
- You cannot calculate backwards: the number does not tell you the content. It only tells you if two contents are equal.
- Equal numbers are possible, but nobody ever found them. There are more contents than numbers with 64 characters. But the count of these numbers is so large that no computer finds two equal ones by trying.

For an image, this number is called the [digest](#d18). It is written as `sha256:` and the 64 characters. A tag comes from a person, and a digest comes from the content."""

S3 = """Play Wednesday and Thursday. Push a different image with the same tag, and look at the last line of each push:

```text
""" + (RUN("Monday: build, push, test", "docker push localhost:5001/bookshop:1.4.2", keep="digest: ").replace("\n", "\n...\n") + "\n" + RUN("Wednesday: one more change, the same name", "docker push localhost:5001/bookshop:1.4.2", keep="digest: ").replace("\n", "\n...\n") if FILM else "") + """
```

The tag is the same, and the digest is not. The registry moved the tag to the new image and said nothing.

Why did the test shop not see the new image? A server keeps the images that it got. When a copy starts, the field `imagePullPolicy` decides if the server asks the registry again. If you do not write this field, Kubernetes fills it from the name of the image:

| Name of the image | Default | What the server does |
|---|---|---|
| A tag such as `1.4.2` | `IfNotPresent` | It asks only if it does not have this name |
| `latest`, or no tag | `Always` | It asks at each start which content the tag has now |
| A digest | `IfNotPresent` | It asks only if it does not have this content |

We tested the first row. After Wednesday's push, we started the copy in the test shop again. It still ran the image from Monday, because its server had the name already.

Is `Always` the cure? No. Then a copy that starts again at night gets the content that the tag has at that moment. So a restart becomes a new version, and nobody decided it.

Some registries can lock a tag. On Docker Hub, this setting has the name "immutable tags": a second push with the same tag stops with an error. Turn it on if you have it. Then this story cannot occur in your registry."""

S4 = """Write the digest of the test into the overlay of production.

You know the [base and the overlay](#d45). The base has the lines that both places share. Each place has a small folder with its differences, and the image is one of them:

```yaml overlays/prod/kustomization.yaml:8
""" + FILE("places/overlays/prod/kustomization.yaml") + """
```

The block `images` says: look for this name in the base, and give it this tag. With `digest` in place of `newTag`, the finished plan has an `@` sign:

```text
""" + (RUN("the digest of the test goes to production", "git diff", keep=r"^[-+] ") + "\n" + CUT("$ kubectl kustomize overlays/prod | grep image:\n      - image: localhost:5001/bookshop@" + __import__("d48_values").A) if FILM else "") + """
```

Read a full name of an image from the left: the registry, the name, and then `:` with a tag or `@` with a digest. If both stand there, Kubernetes uses only the digest.

The part after `#` is a comment. No program reads it, so it can be wrong. It is for the people who read the file.

What if the registry does not have this content? We tried a digest with 64 zeros. The new copy did not start (`ImagePullBackOff`), and the old copy went on. So a wrong digest gives an error that you see, and a moved tag gives a wrong program that you do not see.

Why not build the image again, from the same code? We built the same folder three times, with no change and with no stored steps:

| Build | Digest |
|---|---|
""" + "\n".join(f"| {n} | `{CUT(d)}` |" for n, d in zip(("First", "Second", "Third"), __import__("d48_values").AGAIN)) + """

One reason is small: the files get the time of the build. The other one is a danger: `FROM python:3.13-slim` is also a tag, and a build can get newer packages than the last one. So a second build is a second program. **Build one time, and use this image in each place.**"""

S5 = """Install Argo CD, and give it one file for both places.

[Argo CD](#d47) keeps the cluster equal to Git. For each place, it needs an Application: this folder in Git goes into this namespace. The two texts are equal, and only one word is different. So write a template and a list:

```yaml applicationset.yaml:12,13,16
""" + FILE("places/applicationset.yaml") + """
```

Read it in three blocks:

- Lines 7 and 8: a hole is written as `{{.place}}`: two braces, a dot and a name. Argo CD calls this form a Go template, because it comes from the programming language Go. If a hole has no value, the second line makes an error. Without it, a typing mistake gives a strange text in place of an error.
- Lines 9 to 13: the generator, the part that makes the values. Here it is a list with two entries.
- From line 14 on: the template. It is a normal Application, with a hole in the name, in the folder and in the namespace.

```text
""" + (RUN("box and setting", "kubectl get -n argocd applications") if FILM else "") + """
```

What happens when you change the list?

| Change | Result |
|---|---|
| A new entry `load-test`, and a folder with this name | One more Application, and one more place |
| An entry goes out | Its Application goes away, and its shop too |
| A new line in the template | Both Applications change |

Be careful with the second row. We took `test` out of the list and applied the file. The Application, the Deployment, the Service and the Pods of the test were gone in less than a minute, and only the empty namespace stayed. If the shop must stay, write `preserveResourcesOnDeletion: true` under `syncPolicy` of the ApplicationSet.

Both Applications follow the branch `main`. The folder makes the difference, not the branch. Teams that use one branch for each place must merge between them, and the branches become different over time. With folders, you see both places side by side in one commit."""

S6 = """Build version 1.4.3 one time, and bring it into the test shop.

The new version has two changes:

```diff shop.py
""" + (CUT("\n".join(re.sub(r" +# .*", "", l) for l in part("1.4.3, built one time").split("$ git diff\n")[1].split("\n$ ")[0].split("\n") if re.match(r"[-+][^-+]", l) and "import" not in l)) if FILM else "") + """
```

- Each letter becomes big, as in the list. So `book10` and `BOOK10` both work.
- The list comes from a setting, the environment variable `VOUCHERS`. So the team can add a voucher with no new build.

A new setting needs a value in each place. In the test, it goes into the overlay:

```yaml overlays/test/settings.yaml:14,15
""" + FILE("places/steps/new-version/settings-test.yaml") + """
```

After the push, only the test changes. Production follows its own folder, and this folder still has the old number.

Now test it. `Healthy` says only that the copies answer. A smoke test is one short, real use of the app, directly after a new version starts:

```text
""" + (RUN("test", SMOKE("test")) if FILM else "") + """
```

The script orders one book with a voucher. It ends with the exit code 0 only if the voucher counts. So a pipeline can use it too, and not only a person."""

S7 = """Write the same digest into the folder of production, on a branch of its own.

This step is called a promotion. Nobody builds, and nobody copies an image. One line changes:

```diff overlays/prod/kustomization.yaml
""" + (CUT("\n".join(l for l in part("promotion").split("$ git diff\n")[1].split("\n$ ")[0].split("\n") if re.match(r"[-+][^-+]", l))) if FILM else "") + """
```

This line changes the shop for all customers, so a second person must say yes. On GitHub, this is a [pull request](#d23). With the program `gh`, you open it from the terminal:

```bash
gh pr create --reviewer sam \\
  --title "Production gets 1.4.3" --body-file pr.md
```

**We did not run this command**, because it needs an account at GitHub. It comes from the documentation. In the lab, `git merge` takes the place of the button on the page.

Two numbers with 64 characters do not help a reader. So the text of the pull request must answer four questions:

| Question of the reader | Example of an answer |
|---|---|
| Does exactly this image run in the test now? | Yes, `ids.sh` shows """ + f"`{V['NS']}`" + """ in `test` |
| What is new for the customers? | Small letters in a voucher. The list of vouchers is a setting now |
| Who tested it, how long, and with which result? | The team, since Monday. Smoke test: `Voucher counted` |
| What is the way back? | The line with the minus: """ + f"`{V['AS']}`, version 1.4.2" + """ |

Make the second person necessary. In a [ruleset](#d25) for `main`, turn on "Require a pull request before merging", with one approval. Also turn on that a new commit takes the old approval away. If not, somebody can change the digest after the yes.

After the merge, Kubernetes changes the three copies one after the other. All three have the tested image. And then the smoke test says:

```text
""" + (RUN("promotion", SMOKE("prod")) if FILM else "") + """
```

The image is equal, and the result is not. The log shows the reason: `""" + (re.search(r"shop starts.*", part("promotion"))[0] if FILM else "") + """`. Production does not have the setting `VOUCHERS`."""

S8 = """First go back, then look for the reason. The way back is the same line, backwards:

```diff overlays/prod/kustomization.yaml
""" + (CUT("\n".join(l for l in part("back").split("$ git show HEAD\n")[1].split("\n$ ")[0].split("\n") if re.match(r"[-+][^-+]", l))) if FILM else "") + """
```

`git revert` writes this commit. In our run, production had its old copies back @@BACK@@ after the push, with a refresh by hand. The server still had the old image, so it did not wait for a download.

This command needs a merge that made one normal commit, as "Squash and merge" does. A merge commit has two parents, and then `git revert HEAD` stops with an error. On GitHub, a merged pull request also has a button "Revert". It opens a new pull request with the opposite change.

The old image must still be in the registry when you need it. Many registries delete old images with no tag. So look at this rule of your registry, and keep each image that ran in production.

Now the reason. Compare the finished plans, and not only the images:

```text
""" + (RUN("the difference", "python3 compare.py") if FILM else "") + """
```

What can be different between two places, and what cannot?

| Thing | Different? | Because |
|---|---|---|
| Digest of the image | No, after a promotion | Else you run something that nobody tested |
| Names of the settings | No | The program needs each of them in each place |
| Values of the settings | Often yes | An address or a list can belong to one place |
| Copies, memory, server | Yes | Production has more customers |

So a promotion carries two things: the digest, and each new setting. `compare.py` finds a name that is missing. It ends with the exit code 1 then, so it can be a [required check](#d25) for each pull request.

Why not write the setting into the base? A line in the base reaches both places with the same commit. We tested it with one number: test and production both had it after the same push. So the base is good for a line that is old and equal in both places, and bad when you only try something.

The figure shows the full story. Look at the two rows with 20 euros in production.

Is this too much for you?

- One place: you need no overlay. But write the digest, or a tag that nobody uses a second time.
- A registry that locks its tags: then a tag is as fixed as a digest.
- A test on your own laptop: a tag is enough.

Do this:

- Build one time, and move the digest.
- Send an image and its new settings in one pull request.
- Order one book after each new version, in each place.

Do not do this:

- Do not use a version number for a second build.
- Do not read `Healthy` as "the voucher counts".
- Do not change the base to try something."""


def step(title, minutes, steps, expect, src, dir=None):
    c = {"lang": "bash", "title": "Terminal", "src": src}
    if dir: c["terminal"] = {"dir": dir, "branch": ""}
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": c}


ROLL = lambda p: f"kubectl rollout status -n {p} deployment/bookshop"
SMK = lambda p: f"kubectl exec -n {p} deployment/bookshop -- python smoke.py"
RUNS_IN_TEST = "D=$(./ids.sh | awk '$1 == \"test\" {print $3}' | cut -d @ -f 2)"
T1 = step("Monday: build, push and test", 12,
    ["Open Docker Desktop, and open the folder `labs/bookshop-promote` in the terminal. You need `kind`, `kubectl` and `python3`.",
     "Run the first line of the box. It starts a cluster with three servers, a small registry and a small Git server. Wait until the prompt comes back.",
     "Run the next five lines. They copy the files of the shop into your home folder, and make a repository there. All next boxes work in this folder.",
     "Run the next five lines. They build version 1.4.2, push it, start the test shop, and wait five seconds. The shop gets its address in this time.",
     "Run the last line. It orders one book with a voucher."],
    "At the end: `Voucher counted: 18 euros`.",
    "./start.sh\ncp -R places ~/bookshop-places\ncd ~/bookshop-places\ngit init -b main\ngit add .\ngit commit -m \"Bookshop 1.4.2\"\ndocker build -t localhost:5001/bookshop:1.4.2 shop\ndocker push localhost:5001/bookshop:1.4.2\nkubectl apply -k overlays/test\n" + ROLL("test") + "\nsleep 5\n" + SMK("test"), "bookshop-promote")
T2 = step("Two files, one name", 4,
    ["Before you start: which number does the rule \"add the digits\" give for `36`? Find a second content with the same number.",
     "Run the first five lines of the box. They make two files with the same name in two folders, and print them.",
     "Run the next line. Compare the two numbers with the ones above.",
     "Run the next two lines. Which number does the copy have?",
     "Run the last two lines. They remove the small folder."],
    "`36` gives 9, as `18` does. The two files have the two numbers of the text above. The copy has the number from Monday, because only the content counts.",
    "mkdir -p ~/bookshop-names/monday ~/bookshop-names/wednesday\ncd ~/bookshop-names\necho 18 > monday/1.4.2.txt\necho 20 > wednesday/1.4.2.txt\ncat monday/1.4.2.txt wednesday/1.4.2.txt\nshasum -a 256 monday/1.4.2.txt wednesday/1.4.2.txt\ncp monday/1.4.2.txt copy.txt\nshasum -a 256 copy.txt\ncd ~/bookshop-places\nrm -r ~/bookshop-names", "bookshop-places")
T3 = step("Wednesday and Thursday: the same name again", 6,
    ["Run the first three lines of the box. They bring the change from Wednesday. Find the new line in the diff.",
     "Run the next two lines. Compare the digest in the last line with the one of the first box.",
     "Run the next three lines. They start production for the first time, and wait five seconds.",
     "Run the last two lines. What does a customer pay, and what is different in the list?"],
    "The push gives a new digest and no warning. Production says `Full price paid: 20 euros`. The list shows one name for all copies, and a different image ID in `test`.",
    "cp steps/one-more-change/shop.py shop/\ngit --no-pager diff\ngit commit -am \"Read vouchers in small letters\"\ndocker build -t localhost:5001/bookshop:1.4.2 shop\ndocker push localhost:5001/bookshop:1.4.2\nkubectl apply -k overlays/prod\n" + ROLL("prod") + "\nsleep 5\n" + SMK("prod") + "\n./ids.sh")
T4 = step("Give production the tested image", 6,
    ["Run the first two lines of the box. They take the digest that runs in the test, and print it.",
     "Run the next three lines. The small script `put.py` writes the digest into the last line of both overlays. Read the diff.",
     "Run the next line. It shows the finished name of the image, and it changes nothing.",
     "Run the next five lines. They send both plans to the cluster, and wait until the new copies are ready.",
     "Run the last three lines."],
    "The diff shows `newTag` with a minus and `digest` with a plus, two times. At the end, all image IDs are equal, and production says `Voucher counted: 18 euros`.",
    RUNS_IN_TEST + "\necho $D\npython3 put.py test $D 1.4.2\npython3 put.py prod $D 1.4.2\ngit --no-pager diff\nkubectl kustomize overlays/prod | grep image:\nkubectl apply -k overlays/test\nkubectl apply -k overlays/prod\n" + ROLL("test") + "\n" + ROLL("prod") + "\nsleep 5\n./ids.sh\n" + SMK("prod") + "\ngit commit -am \"Both places run the tested 1.4.2\"")
T5 = step("One file for two places", 10,
    ["You need the tool `argocd` (`brew install argocd`). Run the first four commands of the box. They install Argo CD and wait for it (60 seconds in our run).",
     "Run the next two commands. They connect the tool with your cluster. `--context` names the practice cluster, so an Argo CD in a different one stays as it is.",
     "Run the next two lines. They push your repository to the small Git server.",
     "Run the next line. It gives Argo CD the ApplicationSet.",
     "Run the next two lines. The script `follow.sh` asks Argo CD to read Git now, and waits until the place runs your last commit.",
     "Run the last line. Who made these two Applications?"],
    "`bookshop-prod` and `bookshop-test`, both `Synced` and `Healthy`. You applied only one file. Argo CD made the two Applications from it.",
    "kubectl create namespace argocd\nkubectl apply --context kind-bookshop-places \\\n  -n argocd --server-side -f https://raw.githubusercontent.com/argoproj/argo-cd/v3.6.7/manifests/install.yaml\nkubectl wait -n argocd deployment --all --for=condition=Available --timeout=900s\nkubectl rollout status -n argocd statefulset/argocd-application-controller\nkubectl config set-context kind-bookshop-places \\\n  --namespace=argocd\nargocd login --core\ngit remote add origin http://localhost:8048/bookshop-places.git\ngit push -u origin main\nkubectl apply -n argocd -f applicationset.yaml\n./follow.sh test\n./follow.sh prod\nkubectl get -n argocd applications")
T6 = step("Bring 1.4.3 into the test", 7,
    ["Run the first three lines of the box. They bring the code of the new version. Find the two changes.",
     "Run the next two lines. This is the only build of 1.4.3.",
     "Run the next line. It asks the registry for the digest.",
     "Run the next five lines. They write the digest and the new setting into the overlay of the test, and push them.",
     "Run the last three lines. Which place has the new image?"],
    "`Voucher counted: 18 euros` in the test. The list shows a new image ID in `test`, and the old one in `prod`.",
    "cp steps/new-version/shop.py shop/\ngit --no-pager diff\ngit commit -am \"Bookshop 1.4.3\"\ndocker build -t localhost:5001/bookshop:1.4.3 shop\ndocker push localhost:5001/bookshop:1.4.3\nD=$(docker buildx imagetools inspect localhost:5001/bookshop:1.4.3 --format '{{.Manifest.Digest}}')\npython3 put.py test $D 1.4.3\ncp steps/new-version/settings-test.yaml overlays/test/settings.yaml\ngit --no-pager diff\ngit commit -am \"Test gets 1.4.3\"\ngit push\n./follow.sh test\n" + SMK("test") + "\n./ids.sh")
T7 = step("The promotion", 7,
    ["Run the first four lines of the box. They make a branch, take the digest that runs in the test, and write it into the overlay of production.",
     "Run the next two lines. At work, you now open the pull request, and a colleague reads it.",
     "Be the colleague: run the next line, and compare the two numbers.",
     "Say yes: run the next three lines. They bring the branch into `main`.",
     "Run the last three lines. The images are equal. What does a customer pay?"],
    "All four image IDs are equal. But the smoke test says `Full price paid: 20 euros`, because production has no setting `VOUCHERS`. You repair it in the next box.",
    "git switch -c production-1.4.3\n" + RUNS_IN_TEST + "\npython3 put.py prod $D 1.4.3\ngit --no-pager diff\ngit commit -am \"Production gets 1.4.3\"\ngit push -u origin production-1.4.3\ngrep digest overlays/*/kustomization.yaml\ngit switch main\ngit merge production-1.4.3\ngit push\n./follow.sh prod\n./ids.sh\n" + SMK("prod"))
T8 = step("Go back, and promote again", 9,
    ["Run the first five lines of the box. They take the promotion back, and order a book.",
     "Run the next line. Which setting is missing?",
     "Run the next five lines. They make a new branch with the digest and the setting. The check must be good now.",
     "Run the next five lines. They bring the branch into `main`, and wait for production.",
     "Run the last two lines."],
    "After the revert: `Voucher counted: 18 euros`, with the old image. Then `VOUCHERS is only in test`. On the new branch: `the same` and `the same names`. At the end, production runs 1.4.3, and the voucher counts.",
    "git revert --no-edit HEAD\ngit --no-pager show HEAD\ngit push\n./follow.sh prod\n" + SMK("prod") + "\npython3 compare.py\ngit switch -c production-1.4.3-again\n" + RUNS_IN_TEST + "\npython3 put.py prod $D 1.4.3\ncp steps/new-version/settings-prod.yaml overlays/prod/settings.yaml\npython3 compare.py\ngit commit -am \"Production gets 1.4.3 and its setting\"\ngit switch main\ngit merge production-1.4.3-again\ngit push\n./follow.sh prod\n./ids.sh\n" + SMK("prod"))

K = "https://kubernetes.io/docs/"
A = "https://argo-cd.readthedocs.io/en/stable/"
GH = "https://docs.github.com/en/"
KU = "https://kubectl.docs.kubernetes.io/references/kustomize/kustomization/images/"
FM = "The film and the lesson diagram show this picture already. "
SECTIONS = [
    {"h": "One name, two programs", "steps": [1, 5], "still": "5.96", "body": S1, "try": T1, "no_figure": FM + "The part adds the lab and the list of the image IDs.",
     "q": "Both places show version 1.4.2. Why does the voucher count in only one of them?", "next": "What is this long number, and where does it come from?",
     "refs": [{"title": "kubectl get: custom columns", "url": K + "reference/kubectl/#custom-columns", "kind": "docs"}]},
    {"h": "A number from the content", "steps": [6, 11], "still": "10.96", "body": S2, "try": T2, "no_figure": "The three contents and their numbers are a table.",
     "q": "What is this long number, and where does it come from?", "next": "How can one tag have two contents at the same time?",
     "refs": [{"title": "Docker: image digests", "url": "https://docs.docker.com/dhi/core-concepts/digests/", "kind": "docs"}]},
    {"h": "A tag can move", "steps": [12, 13], "still": "13.96", "body": S3, "try": T3, "no_figure": FM + "The rules for a new pull are a table.",
     "q": "How can one tag have two contents at the same time?", "next": "Which name do you write into the file, so that this cannot occur?",
     "refs": [{"title": "Kubernetes: images, pull policy", "url": K + "concepts/containers/images/", "kind": "docs"}, {"title": "Docker Hub: immutable tags", "url": "https://docs.docker.com/docker-hub/repos/manage/hub-images/immutable-tags/", "kind": "docs"}]},
    {"h": "The digest in the file", "steps": [14, 16], "still": "14.96", "body": S4, "try": T4, "no_figure": "The change is one line of a file, and the three builds are a table.",
     "q": "Which name do you write into the file, so that this cannot occur?", "next": "Who sends two folders to two places, and forgets none?",
     "refs": [{"title": "Kustomize: images", "url": KU, "kind": "docs"}, {"title": "Renovate: files of Kustomize", "url": "https://docs.renovatebot.com/modules/manager/kustomize/", "kind": "docs"}, {"title": "Dependabot: open request for the images of Kustomize", "url": "https://github.com/dependabot/dependabot-core/issues/15291", "kind": "docs"}]},
    {"h": "Two places from one pattern", "steps": [17, 18], "still": "18.96", "body": S5, "try": T5, "no_figure": "The template and its list are one file, and the film shows how two Applications come out of it.",
     "q": "Who sends two folders to two places, and forgets none?", "next": "How does a new version begin its way?",
     "refs": [{"title": "Argo CD: list generator", "url": A + "operator-manual/applicationset/Generators-List/", "kind": "docs"}]},
    {"h": "The first stop: test", "steps": [19, 21], "still": "20.96", "body": S6, "try": T6, "no_figure": FM + "The part adds the exact lines of the files.",
     "q": "How does a new version begin its way?", "next": "How does the same image get to the customers?",
     "refs": [{"title": "Kubernetes: environment variables of a container", "url": K + "tasks/inject-data-application/define-environment-variable-container/", "kind": "docs"}]},
    {"h": "One line for production", "steps": [22, 25], "still": "23.96", "body": S7, "try": T7, "no_figure": "The four questions of the reader are a table, and the film shows the page.",
     "q": "How does the same image get to the customers?", "next": "What do you do first, and how do you find the reason?",
     "refs": [{"title": "GitHub CLI: gh pr create", "url": "https://cli.github.com/manual/gh_pr_create", "kind": "docs"}, {"title": "GitHub: rules for a branch", "url": GH + "repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets", "kind": "docs"}]},
    {"h": "The way back, and the missing setting", "steps": [26, 32], "still": "28.96", "body": S8, "try": T8, **({"figure": F8} if F8 else {"no_figure": "?"}),
     "q": "What do you do first, and how do you find the reason?", "next": "Each version now reaches all customers at the same moment. The lesson [A few customers first](#d76) shows how a new version begins with a small part of them.",
     "refs": [{"title": "GitHub: revert a pull request", "url": GH + "pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/reverting-a-pull-request", "kind": "docs"}]},
]

W = lambda c, keep=None: ""
if (ROOT / "brief/runs/d48/boxes.log").exists():
    WL = (ROOT / "brief/runs/d48/boxes.log").read_text().split("## the worked example")[1].split("\n## ")[0]
    def W(c, keep=None):
        o = "\n".join(l for l in WL.split("$ " + c + "\n")[1].split("\n$ ")[0].rstrip().split("\n") if not l.startswith("[exit"))
        return CUT("$ " + c + "\n" + o)
BR = {"dir": "bookshop-places", "branch": "production-again"}
L = {
    "id": "d48", "format": 2, "title": "From test to production with GitOps", "minutes": 85, "film": "d48-concept",
    "terminal": {"dir": "bookshop-places", "branch": "main"},
    "lead": "A team tested version 1.4.2 of its shop for three days. Then somebody built it again with the same name, and production got a program that nobody tested. No tool complained.",
    "goal": "By the end, you can move one tested image to production with one line in Git, prove it, and go back.",
    "before": [
        {"id": "d47", "idea": "Argo CD keeps a cluster equal to a folder in Git. An Application says which folder goes where."},
        {"id": "d45", "idea": "A base has the lines that all places share. An overlay has the differences of one place."},
        {"id": "d18", "idea": "A tag is a label at an image, and it can move. A digest comes from the content."}],
    "warmup": {
        "q": "The file of the test and the file of production both say `image: shop:1.4.2`. What do you know for sure?",
        "options": ["Both places run the same program", "Both files have the same name of an image", "The registry has only one image", "Production is tested"],
        "answer": 1,
        "why": "A name is only a name. Each server can have different content under it. The part \"A tag can move\" shows how this occurs."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the image with the set of a theater. The workshop builds it one time. It stands on the rehearsal stage first, and then the same set goes to the main stage. A number that is burned into the wood shows that it is the same one, and the director says yes before it moves. This picture stops at one place: a theater has only one set, and an image is copied. So test and production can run it at the same time.",
    "in_your_world": "You see this fault when somebody says \"but it worked in the test\". Then ask two questions. Is it the same image ID in both places? And do both places have the same names of settings? In a review, a change of a version in a file is not enough: ask where exactly this image ran before.",
    "mistake": "The usual mistake is to build two times: one image from the branch of the test, and one image from the branch of production. Both have the same code, so it seems safe. But the second image is a new program, and the first customer is its first tester.",
    "compare": {
        "title": "Three ways to name an image in a file",
        "head": ["Question", "`latest`", "A version, `1.4.3`", "A digest"],
        "rows": [["Can it get different content?", "Yes, all the time", "Yes, if the registry does not lock it", "No"],
                 ["Can a person read it?", "Yes, but it says nothing", "Yes", "No, so write the version beside it"],
                 ["What does `git revert` bring back?", "The same word", "The old name", "The old content"],
                 ["Good for", "A try on your laptop", "A registry that locks tags", "Test and production"]],
        "note": "A digest does not get security updates by itself. Renovate, a program that opens pull requests for newer versions, can change the line `digest` in a file of Kustomize. If only a digest stands there, it follows the tag `latest`. [Dependabot](#d27) changes a digest in a Dockerfile. In December 2026, it does not read the block `images` of Kustomize."},
    "worked": {
        "title": "A pull request with a wrong number",
        "steps": [
            {"say": "A colleague opens a pull request: \"Production gets 1.4.3\". Sam must read it. The version in the comment is right. So he compares the two numbers first.",
             "code": W("grep digest overlays/*/kustomization.yaml"), "lang": "text", "terminal": BR},
            {"say": "The version is equal, and the numbers are not. The check says the same.",
             "code": W("python3 compare.py"), "lang": "text", "terminal": BR},
            {"say": "Where does the new number come from? Sam asks the registry for the digest of 1.4.3, and then for the one of a second tag that the colleague made.",
             "code": W("docker buildx imagetools inspect localhost:5001/bookshop:1.4.3 --format '{{.Manifest.Digest}}'") + "\n" + W("docker buildx imagetools inspect localhost:5001/bookshop:1.4.3-prod --format '{{.Manifest.Digest}}'"), "lang": "text", "terminal": BR},
            {"say": "The colleague built the image again \"for production\", from the same code. It has a new digest, and nobody tested it."},
            {"say": "Sam clicks \"Request changes\", and writes: \"Please use the digest that runs in the test. We build one time.\""},
            {"say": "The rule: do not read the version. Compare the number with the one that runs in the test."}]},
    "lab": {
        "title": "Let the shop refuse to start", "minutes": 25,
        "files": ["labs/bookshop-promote/task/shop.py"],
        "run": "docker build -t localhost:5001/bookshop:1.4.4 shop",
        "steps": ["Version 1.4.3 starts with an empty list when the setting is missing. Copy `task/shop.py` from the lab into `shop/`. Read its line with `VOUCHERS`: what happens now with no setting?",
                  "Commit it, build it one time as 1.4.4 with the command above, push it, and bring it into the test.",
                  "Make a branch for production with the new digest. On purpose, take the last five lines out of `overlays/prod/settings.yaml`, from `containers:` to `value:`. Merge it and push.",
                  "Run `argocd app get bookshop-prod --refresh`, wait for one minute, and look with `kubectl get pods -n prod`. Then run the smoke test. What do the customers see?",
                  "Take it back with `git revert`. Then promote 1.4.4 in the right way. At the end, clean up: `./stop.sh` in the folder of the lab, and `rm -rf ~/bookshop-places`."],
        "hints": ["`os.environ[\"VOUCHERS\"]` stops the program with a `KeyError` when the name is not there. `os.environ.get` gives an empty text.",
                  "The file `settings.yaml` ends after the line `place: prod` then. Look at it with `git diff` before you commit.",
                  "`follow.sh` waits for five minutes if the new copy never becomes ready. So use `argocd app get` in step 4."],
        "done_when": "In step 4, one new Pod does not start, and three old ones go on. The smoke test still says `Voucher counted: 18 euros`. At the end, `./ids.sh` shows the digest of 1.4.4 in both places."},
    "drill": {
        "title": "Write an overlay with a digest", "minutes": 5,
        "prompt": "Close this page. Write `overlays/prod/kustomization.yaml` for an app `library`. It uses the base two folders higher, and goes into the namespace `prod`. The image `ghcr.io/example/library` gets the digest `sha256:abc123`, which is short only for this exercise. Add the version 2.1.0 for people. Then compare your text with the answer.",
        "answer": {"lang": "yaml", "src": "namespace: prod\nresources:\n  - ../../base\nimages:\n  - name: ghcr.io/example/library\n    # 2.1.0\n    digest: sha256:abc123"}},
    "recap": ["A tag is a sticker, and a person can put it on a different image.",
              "A digest is a number from the content. Different content gives a different number.",
              "Build one time, and move the digest from test to production.",
              "An ApplicationSet makes one Application for each place, from one template and a list.",
              "The reader of the pull request must see the number of the test, what is new, the result, and the way back.",
              "The same image can give a different result, if a setting is missing. Send both together."],
    "quiz": [
        {"q": "You push a second image with the tag `1.4.2`. The registry has its normal settings. What happens?",
         "options": ["The registry refuses the push", "The tag moves to the new image", "The old image goes away at once", "All servers get the new image"],
         "answer": 1, "why": "Normally, a registry moves the tag and says nothing. The old image stays there with its digest. A server that has the name already does not ask again."},
        {"q": "Production and test have the same image ID, but production gives a different result. Where do you look first?",
         "options": ["In the registry", "In the code of the last commit", "In the settings of the two places", "In the version of Argo CD"],
         "answer": 2, "why": "The program is equal. So something around it is different: a setting, an address, the data. Compare the finished plans of both overlays."},
        {"q": "Your pipeline builds one image for the test and later a second one for production, from the same commit. What is wrong?",
         "options": ["Nobody tested the second image", "Nothing, the code is the same", "The registry becomes full", "Git does not permit it"],
         "answer": 0, "why": "A second build can have newer packages, and it has a different digest. The test says nothing about it."},
        {"q": "You write a new line into the base, and push it to `main`. Both overlays use this base. What changes?",
         "options": ["Only the test", "Nothing, until a promotion", "Only production", "Both places, with the same commit"],
         "answer": 3, "why": "Both overlays read the same base. So no test comes before production."},
        {"q": "Argo CD says `Synced` and `Healthy` for production. What does this not tell you?", "from": "d47",
         "options": ["That the cluster is equal to Git", "That the copies are ready", "That a voucher counts", "That the sync worked"],
         "answer": 2, "why": "The two words compare the cluster with Git, and look at the readiness of the copies. Only a real order tests the voucher."}],
    "terms": [
        {"term": "Tag (of an image)", "plain": "The part after the colon. A person chooses it, and it can move to a different image."},
        {"term": "Digest", "plain": "A number that is calculated from the content: sha256 and 64 characters. It cannot move."},
        {"term": "Image ID", "plain": "In the state of a Pod: the content that the server got."},
        {"term": "ApplicationSet", "plain": "A template and a list for Argo CD. It makes one Application for each entry of the list."},
        {"term": "Smoke test", "plain": "One short, real use of the app, directly after a new version starts."},
        {"term": "Promotion", "plain": "A tested image goes one place further, for example from test to production. Nobody builds again."}],
    "commands": [
        {"cmd": "docker push localhost:5001/bookshop:1.4.3", "what": "Send an image to the registry. The last line shows its digest."},
        {"cmd": "docker buildx imagetools inspect localhost:5001/bookshop:1.4.3", "what": "Ask the registry which digest a tag has now."},
        {"cmd": "kubectl kustomize overlays/prod", "what": "Show the finished plan of one place, and change nothing."},
        {"cmd": "kubectl get pods -n prod -o jsonpath='{.items[*].status.containerStatuses[*].imageID}'", "what": "Show which content the servers really got."},
        {"cmd": "kubectl get -n argocd applications", "what": "Show the state of each place."},
        {"cmd": "gh pr create --fill", "what": "Open a pull request on GitHub. Title and text come from your commits."},
        {"cmd": "git revert --no-edit HEAD", "what": "Make a new commit that does the opposite of the last one."}],
    "explain_back": {
        "prompt": "A teammate says: \"I tested 1.4.2 for three days. How can production be broken with 1.4.2?\" What do you answer? Explain it with the bookshop.",
        "answer": "1.4.2 is only a sticker. You tested the image from Monday. On Wednesday, somebody built a second image and gave it the same tag, so the sticker moved. The test server had its image already and did not ask again. The production server asked on Thursday, and got the image from Wednesday. Compare the image IDs: they are different. So we write the digest into the file. It comes from the content, and nobody can put it on a different image."},
    "interview": [
        {"q": "Why do you build an image only one time?",
         "a": "A test is only true for the thing that I tested. A second build can get a newer base image or newer packages, also from the same commit. So I build one time, test this image, and move its digest to production. The things that must be different, such as addresses and the number of copies, are settings outside of the image."},
        {"q": "How does a promotion work with GitOps?",
         "a": "Each environment has a folder with an overlay. The overlay names the image by its digest. A pull request copies the digest from the overlay of the test into the one of production, together with new settings. A colleague and the checks look at it. After the merge, Argo CD syncs production. The way back is a revert of this commit."},
        {"q": "Folders or branches for the environments: what do you choose?",
         "a": "Folders on one branch. I see all environments side by side, and a shared base holds the common lines. With one branch for each environment, I must merge between them, and a merge can also bring lines that I do not want. The rights can still be different: CODEOWNERS can ask for other people for the folder of production."},
        {"q": "What is the danger of a change in the base?",
         "a": "It reaches all environments at the same moment, so nobody tests it first. I try the line in the overlay of the test, promote it into production, and move it into the base when both have it."}],
    "deeper": {"minutes": 7, "body": """In this lesson, you start the smoke test by hand. Can Argo CD do it after each sync?

Yes, with a hook. A Job is an object of Kubernetes that runs a program one time. With one note, Argo CD starts it after each sync, when all copies are ready:

```yaml smoke-job.yaml:6,7
""" + FILE("task/smoke-job.yaml") + """
```

Line 6 says when. Line 7 says that the old Job goes away before the next one starts. We put this file into the base. Then we took the setting out of production and pushed again:

```text
""" + (CUT("$ kubectl get jobs -n prod\n" + "\n".join(l[12:] for l in part("the smoke test as a job after each sync").split("$ kubectl get jobs -A\n")[2].split("\n")[:2]) + "\n$ kubectl logs -n prod job/smoke\n" + part("the smoke test as a job after each sync").split("$ kubectl logs -n prod job/smoke\n")[2].split("\n")[0]) if FILM else "") + """
```

The Job failed, and Argo CD said "Retrying operation": it tries the sync again a few times, and then calls it failed. But the new copies run already, because the test comes after them. And the two words of the Application still said `Synced` and `Healthy`. So the hook finds the fault, but somebody must hear about it, and it does not take the version back. For this, you need a part of the customers first: [A few customers first](#d76).

One surprise from our run: a commit that only adds the hook starts no sync. The first Job came with the next change.

A better place for the setting is the program itself. In the task, version 1.4.4 stops when `VOUCHERS` is missing. Then the new copy never becomes ready, and the old copies go on. A loud error in one new copy is better than a quiet one in all three.

Must the code of the shop and the files for the cluster stand in one repository? In this lab they do, because it is simple. The documentation of Argo CD recommends two. Then a promotion does not start a new build of the code. And other people can have the right to change production.

And who writes the digest into the overlay of the test each day? Often the pipeline does it. It builds, pushes, and makes a commit with the new digest in the folder of the test. The step to production stays a pull request with a person."""},
    "sources": [
        {"title": "Kubernetes: images, tags and digests", "url": K + "concepts/containers/images/"},
        {"title": "Kustomize: images", "url": KU},
        {"title": "Argo CD: ApplicationSet, list generator", "url": A + "operator-manual/applicationset/Generators-List/"},
        {"title": "Argo CD: best practices", "url": A + "user-guide/best_practices/"},
        {"title": "GitHub: available rules for rulesets", "url": GH + "repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets"}],
}
FILL = {"BACK": f"about {sec('back'):.0f} seconds" if FILM else "?"}


def fill(o):
    if isinstance(o, str):
        for k, v in FILL.items(): o = o.replace(f"@@{k}@@", v)
        return o
    if isinstance(o, dict): return {k: fill(v) for k, v in o.items()}
    return [fill(v) for v in o] if isinstance(o, list) else o


L["sections"][1]["terminal"] = {"dir": "bookshop-names", "branch": ""}
L = fill(L)
try: L["stage"] = json.loads((ROOT / "content/stage/d48.stage.json").read_text())
except FileNotFoundError: print("no stage yet")
if __name__ == "__main__":
    # the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
    for n, d in {1: "bookshop-promote", 2: "bookshop-places", 3: "bookshop-places", 4: "bookshop-places", 5: "bookshop-places", 6: "bookshop-places", 7: "bookshop-places", 8: "bookshop-places"}.items(): L["sections"][n - 1]["try"]["code"]["in"] = d
    t = json.dumps(L, indent=1, ensure_ascii=False)
    out = ROOT / "content/lessons/d48.json"
    out.write_text(t + "\n")
    print("wrote", out.relative_to(ROOT), "NUMBERS MISSING" if "@@" in t or "?" == FILL["BACK"] else "")
