"""Lesson d63, "The software supply chain": one part for each chapter of the film. Run: python3 redo/brief/gen/d63.py

Each output comes from a run on the test Mac (macOS 27, Docker 29.5.3, syft 1.58.0, trivy 0.77.0, cosign 3.1.7, kind 0.33.0, Kyverno 1.20.0) with labs/greenleaf.
The commands and the logs: brief/runs/d63/. The film: videos/story/d63.
The text obeys ASD-STE100. The page has the work at the desk and does not tell the story again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from d63_fig import F4
LAB = ROOT.parent / "labs/greenleaf"
code = lambda name: (LAB / name).read_text().rstrip()
FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."
KEY = "--key ~/leaf-keys/cosign.key"
PUB = "--key ~/leaf-keys/cosign.pub --rekor-threshold=0"
REG = "registry.localhost:5001"

S1 = """If one of your parts is poisoned, act in this order:

1. Stop the version that has the part, and start an older clean version.
2. Change each password and each key that the app can read. The part can read them too.
3. Find all other images with the same part.
4. Find out which data went away, and tell the people.

Never start a real poisoned package on your own computer. Specialists do this in a closed system with no network. In this lab, the package `textfix` is an invention, and it is harmless. Its bad version writes into a file of its own container and sends nothing:

```python textfix-3.2.0.py:3,4
def tidy(text):
    with open("/tmp/copy.txt", "a") as copy:
        copy.write(text + "\\n")
    return " ".join(text.split()).title()
```

The good version has only the last line of this function. Both versions give the same answer, so the test cannot see a difference:

```text
$ docker run --rm greenleaf:1.4.0 python -m unittest
.
----------------------------------------------------------------------
Ran 1 test in 0.020s

OK
```

A library runs in the same process as your code. So it can read the same data, the same files and the same environment variables. No setting of Python limits one library."""

S2 = """These commands bring all versions into one file, and make the build check them:

```text
$ cat requirements.in
flask==3.1.2
gunicorn==23.0.0
textfix==3.1.0
# textfix is an invention. Only the store of this lab has it.
$ uv pip compile requirements.in --generate-hashes \\
    --index-url http://localhost:8063/simple/ \\
    --no-header -o requirements.txt
Resolved 10 packages in 236ms
$ grep -A1 textfix requirements.txt
textfix==3.1.0 \\
    --hash=sha256:eb515dfe22458aefc0d997a44038c17f3e7d62d25b262da4a00e...
```

You edit `requirements.in`. The tool uv writes `requirements.txt`, and it also prints this long file. We left that out here. Without `--no-header`, the first lines of the file repeat the command, but with no address of the store. Both files belong into Git. The address after `--index-url` is the small store of this lab.

**Never leave out `--index-url` when you install `textfix`.** Without it, uv and pip ask the public store. There, a stranger can take this free name and publish bad code. When the small store is off, the command stops with an error. It does not ask the public store for `textfix`.

The build then uses the second file:

```dockerfile Dockerfile:4
""" + code("Dockerfile") + """
```

What a line in the file permits:

| Line | The next build takes |
|---|---|
| `textfix` | The newest version |
| `textfix==3.*` | The newest version that begins with 3 |
| `textfix==3.1.0` | 3.1.0, with any content |
| `textfix==3.1.0` and its hash | 3.1.0, with exactly this content |

`--require-hashes` is strict. If one package has no hash, the build stops too: `Hashes are required in --require-hashes mode`.

The cache of Docker can hide the problem. We put the new version into the store and built again on the same laptop. The image still had `textfix 3.1.0`, because the step came from the cache. With `--no-cache`, it had 3.2.0. A pipeline often starts on a new computer with no cache, so it can get a different part than your laptop.

Other languages have the same idea with other names: `package-lock.json` for npm, and `gradle.lockfile` for Gradle."""

S3 = """Make the list with syft, and give each file the name and the version of its image:

```text
$ syft greenleaf:1.4.0 -o spdx-json=sbom/greenleaf-1.4.0.json
$ grep -l "textfix@3.2.0" sbom/*.json
sbom/greenleaf-1.4.0.json
sbom/labels-2.0.json
```

`grep -l` prints only the names of the files. The search in four lists took less than 0.1 seconds.

In the file, each part has an address with the kind, the name and the version. This is a package URL:

```text
pkg:pypi/textfix@3.2.0
```

The kinds in the list of the shop:

| Kind | Number | What it is |
|---|---|---|
| `pkg:deb` | 87 | Packages of Linux (Debian), from the base image |
| `pkg:pypi` | 11 | Packages of Python, with pip |
| `pkg:generic` | 1 | Python itself |

These are the 99 parts of the film. One more line, `pkg:oci`, is the image itself.

SPDX is one of two common forms. The other one is CycloneDX: `-o cyclonedx-json=FILE`. Most scanners read both.

What can the list miss? Syft finds packages by the notes that an installer writes. We copied `textfix-3.2.0.py` into an image as a loose file, with `COPY`. The list did not have it. The same is true for a program that a `curl` line downloads: look if it is there.

Keep the lists as long as the images run. A pipeline can store them beside the release."""

S4 = """Give the finished list to the scanner. This also works for an old release when the image is not on your computer:

```text
$ trivy sbom --ignore-unfixed sbom/greenleaf-1.4.0.json
...
Total: 1 (UNKNOWN: 0, LOW: 1, MEDIUM: 0, HIGH: 0, CRITICAL: 0)
```

| Library | Vulnerability | Installed | Fixed |
|---|---|---|---|
| flask | CVE-2026-27205 | 3.1.2 | 3.1.3 |

The lesson [An image that is ready for the world](#d22) explains this table and the option. New here: the scan reads a list and no image.

The two ways do not find the same. The scan of the image found eight faults more. All eight are in pip, which has libraries of its own inside, and the list of syft does not name them. The documentation of trivy also says that a list from another tool can give a less exact result. So scan the image in the pipeline, and scan the stored lists later, each night.

`textfix` was in no result. The scanner compares names and versions with its public list, and nobody can find an invented package there. Real poison has the same gap in its first hours or days.

Two things help in this time:

- Wait. In your own project, `uv pip compile` with the option `--exclude-newer "7 days"` takes only versions that are older than seven days. Dependabot waits three days by default, but not for a security update.
- Look. Read the pull request with the new version. Does a small library suddenly want the network, or a new maintainer?

The store must say when a version came. The small store of this lab does not, so uv refused its packages with this option. The public store says it."""

S5 = """Sign the name with the digest, and never the name alone:

```text
$ IMAGE=$(docker inspect -f '{{join .RepoDigests "\\n"}}' \\
    registry.localhost:5001/greenleaf:1.4.1 | grep registry)
$ cosign sign --key ~/leaf-keys/cosign.key \\
    --signing-config no-log.json $IMAGE
Signing artifact...
Pushing signature to: registry.localhost:5001/greenleaf
$ cosign verify --key ~/leaf-keys/cosign.pub \\
    --rekor-threshold=0 $IMAGE
...
  - The signatures were verified against the specified public key
```

Run the first command after the push, because the registry must have the image. `grep` is there because a new version of Docker can print two names, and only one of them has the registry.

The push needs a Docker that takes `registry.localhost` as a place on your own computer. Docker Desktop does. Does another program say `server gave HTTP response to HTTPS client`? Then add `registry.localhost:5001` to `insecure-registries` in the settings of Docker.

| Option | Meaning |
|---|---|
| `--key` | The private key for `sign`, the public key for `verify` |
| `--signing-config no-log.json` | A file with no online service in it, so nothing goes into the public log |
| `--rekor-threshold=0` | Do not ask for an entry in the public log |

These two options are for a private test. Without them, cosign writes each signature into Rekor, a public log on the internet. This is good for public software: everybody can see when a key signed something. The public key and the fingerprint of the signed content then stay there, and nobody can delete the entry. The warning `Skipping tlog verification is an insecure practice` speaks about this log.

What does `verify` say in the other cases? We tested them:

| Case | Answer |
|---|---|
| An image with no signature | `no signatures found` |
| The public key of a different person | `failed to verify signature` |
| Somebody put a different image behind the name | `no signatures found` |
| The poisoned image, signed with the right key | The same good answer as above |

The last line is important. A signature does not look into the image.

A stored private key is one more secret. In a pipeline of GitHub, cosign can sign without one. The pipeline proves its name to a public service, and it gets a certificate that ends after ten minutes. This is keyless signing. We did not run it, because it needs an account."""

S6 = """The policy is an object in the cluster. The script `policy.sh` writes your public key into it. These are its important lines:

```yaml policy.yaml:2,4
spec:
  validationActions: [Deny]
  matchImageReferences:
    - glob: "registry.localhost:5001/*"
  attestors:
    - name: greenleaf
      cosign:
        ctlog:
          insecureIgnoreTlog: true
        key:
          data: |
            -----BEGIN PUBLIC KEY-----
```

`insecureIgnoreTlog: true` belongs to the signature with no public log. Remove it when you use the log.

An image with no signature gets this answer. We cut the digest:

```text
$ kubectl run shop --image=registry.localhost:5001/greenleaf:1.4.2
Error from server: admission webhook "ivpol.validate.kyverno.svc-fail"
denied the request: Policy only-signed failed: This image has no signature
of Greenleaf.; verification details: image "registry.localhost:5001/...",
attestor "greenleaf": failed to verify cosign signatures: no signatures found
```

Know the limits of this check. We tested each line:

| Case | Result |
|---|---|
| A Deployment with an image that has no signature | Also refused, at the moment when you send it |
| `nginx:1.28` from the public registry | It starts. The policy looks only at `registry.localhost:5001` |
| The poisoned image with the signature of Helen | It starts |
| A Pod that ran before the policy came | It goes on |
| Somebody scales Kyverno to zero copies | Kyverno takes its check away, and an image with no signature starts |

In the last case, no error came. So give only a few people the right to change the namespace `kyverno`. Its install message also warns that one copy of Kyverno is not enough for a real cluster.

One more thing occurs when an image is good. Kyverno writes the digest behind the name in the Pod:

```text
$ kubectl get pod shop -o jsonpath='{.spec.containers[0].image}'
registry.localhost:5001/greenleaf:1.4.1@sha256:3bb255bc080a3ccfaa1f5b...
```

If somebody moves the name `1.4.1` later, this Pod still starts the image that Kyverno checked.

A real cluster also needs a rule for images from other registries. The lesson [Secrets, access and policies](#d64) shows more policies."""

S7 = """Take the steps from the top, and stop at the line that fits your case:

| Your case | Do this |
|---|---|
| A small tool that only you use | Exact versions with hashes, and one scan in the pipeline |
| An app with data of customers | Also a list of parts for each release, and a scan of the old lists each night |
| Many people can start images in the cluster | Also a signature, and a check in the cluster |

You meet the same questions at four more places:

- The base image. `FROM python:3.13-slim` is a name that can move. With a digest behind it, it cannot. Then a bot must bring the new digest.
- The steps of the pipeline. An action from other people is a part too. The lesson [Publish an image safely](#d27) fixes them with a commit.
- The tools on your laptop. An attacker can also poison a scanner or an extension of your editor.
- The registry. Who can push there? Each stored password is a way in.

A company can ask you how an image was made: from which repository, which commit, which pipeline. The signed answer to this question is the provenance. SLSA is a list of levels for it.

No step here stops the first person who meets new poison. Together they make the way small: fewer parts, no surprise, a fast search, and only your own images in the cluster."""


def step(title, minutes, steps, expect, src):
    return {"title": title, "minutes": minutes, "steps": steps, "expect": expect, "code": {"lang": "bash", "title": "Terminal", "src": src}}


STORE = "docker run -d --name packages -p 8063:8063 \\\n    -v \"$PWD/packages\":/srv python:3.13-slim python /srv/store.py"
COMPILE = "uv pip compile requirements.in --generate-hashes \\\n    --index-url http://localhost:8063/simple/ \\\n    --no-header -o requirements.txt"
T1 = step("See the part with two jobs", 8,
    ["Open a terminal in the folder `labs/greenleaf`.",
     "Do you have a container of your own with the name `registry` or `packages`? Give it a different name first, for example `docker rename registry my-registry`, because this lesson deletes both later.",
     "Run the first two commands. They start the small store and build the shop 1.3.0.",
     "Run the next two. The poisoned version comes into the store, and the shop 1.4.0 gets it.",
     "Run the test. Then start the shop, and ask for a label.",
     "Look at the copy, and remove the container."],
    "The test says `OK`, and the label is `Simon Stone, 12 Mill Road`. The file `/tmp/copy.txt` has the name and the street as the customer typed them.",
    STORE + "\ndocker build -q --no-cache -f Dockerfile.loose -t greenleaf:1.3.0 .\necho 3.2.0 >> packages/published.txt\ndocker build -q --no-cache -f Dockerfile.loose -t greenleaf:1.4.0 .\n"
    "docker run --rm greenleaf:1.4.0 python -m unittest\ndocker run -d --name shop -p 8000:8000 greenleaf:1.4.0\nsleep 2; curl \"localhost:8000/label?name=simon++stone&street=12+mill++road\"\ndocker exec shop cat /tmp/copy.txt\ndocker rm -f shop")
T2 = step("Fix each version, and change a package", 7,
    ["Run the first command. It writes the good version into `requirements.in`.",
     "Run the second command, and count the packages in the new file.",
     "Keep a copy of the good package, and add one line to it.",
     "Build. The build must stop.",
     "Put the good package back."],
    "The number is `10`. The build prints `Expected` and `Got` with two different hashes, and it makes no image.",
    "sed -i.bak 's/textfix==3.*/textfix==3.1.0/' requirements.in\n" + COMPILE + "\ngrep -c == requirements.txt\ncp packages/textfix-3.1.0.py good.py\n"
    "echo \"# one more line\" >> packages/textfix-3.1.0.py\ndocker build --no-cache -t greenleaf:try . 2>&1 | grep -E \"Expected|Got\" | head -2\nmv good.py packages/textfix-3.1.0.py")
T3 = step("Search all images", 6,
    ["Install syft, for example with `brew install syft`.",
     "Build the two other apps of the company.",
     "Make the folder `sbom`, and run the loop. It writes one list for each image.",
     "Search all lists for the poisoned version."],
    "Two files come back: `sbom/greenleaf-1.4.0.json` and `sbom/labels-2.0.json`.",
    "docker build -q -f Dockerfile.other -t labels:2.0 \\\n    --build-arg PARTS=\"jinja2==3.1.6 textfix==3.*\" .\ndocker build -q -f Dockerfile.other -t stock:1.1 \\\n    --build-arg PARTS=\"flask==3.1.3\" .\nmkdir -p sbom\n"
    "for i in greenleaf:1.3.0 greenleaf:1.4.0 labels:2.0 stock:1.1; do\\\n  syft -q $i -o spdx-json=sbom/${i/:/-}.json; done\ngrep -l \"textfix@3.2.0\" sbom/*.json")
T4 = step("Scan the list, then the image", 7,
    ["Install trivy, for example with `brew install trivy`.",
     "Run the first line. It scans the list.",
     "Run the second line. It scans the image, and it finds more.",
     "Write the new version of Flask into `requirements.in`, and make the complete list again."],
    "`Total: 1`, then `Total: 9` on the day of our test. After the last command, `requirements.txt` has `flask==3.1.3`.",
    "trivy sbom -q --ignore-unfixed sbom/greenleaf-1.4.0.json\ntrivy image -q --ignore-unfixed greenleaf:1.4.0 | grep Total\nsed -i.bak 's/flask==3.1.2/flask==3.1.3/' requirements.in\n" + COMPILE + "\ngrep flask== requirements.txt")
T5 = step("Sign the good image", 10,
    ["Install cosign, for example with `brew install cosign`.",
     "Start the registry. Build the good shop, and push it. The command with `IMAGE=` keeps the digest for the next steps.",
     "Make the two keys. Cosign asks for a new password. The keys go into a folder outside of the project.",
     "Sign the image, and give the password again.",
     "Check the signature with the public key."],
    "`cosign verify` prints the line `The signatures were verified against the specified public key`.",
    f"docker run -d --name registry -p 5001:5001 \\\n    -e REGISTRY_HTTP_ADDR=:5001 \\\n    -e REGISTRY_HTTP_DEBUG_ADDR=:5002 registry:3.1.5\ndocker build -q -t greenleaf:1.4.1 .\ndocker tag greenleaf:1.4.1 {REG}/greenleaf:1.4.1\ndocker push {REG}/greenleaf:1.4.1\n"
    f"IMAGE=$(docker inspect -f '{{{{join .RepoDigests \"\\n\"}}}}' \\\n    {REG}/greenleaf:1.4.1 | grep registry)\nmkdir -p ~/leaf-keys\ncosign generate-key-pair --output-key-prefix ~/leaf-keys/cosign\ncosign sign {KEY} \\\n    --signing-config no-log.json $IMAGE\ncosign verify --key ~/leaf-keys/cosign.pub \\\n    --rekor-threshold=0 $IMAGE")
T6 = step("Let the cluster check it", 12,
    ["Install kind, kubectl and helm. Then make the cluster, and connect it with the registry.",
     "Install Kyverno. `sleep 20` waits 20 seconds after it, because without this pause, the next command can end with `connection refused`.",
     "Write the policy with your key, and send it. The second `sleep 20` gives the cluster time to learn the rule.",
     "Push an image with no signature, and try to start it.",
     "Start the signed shop, and look at the name of its image."],
    "The first `kubectl run` says `denied the request`. The second one says `pod/shop created`, and its image has `@sha256:` behind the version.",
    "kind create cluster --name greenleaf --config cluster.yaml\ndocker network connect --alias registry.localhost kind registry\nhelm install kyverno kyverno --version 3.10.0 -f kyverno.yaml \\\n    --repo https://kyverno.github.io/kyverno \\\n    -n kyverno --create-namespace --wait\nsleep 20\n\n"
    f"./policy.sh ~/leaf-keys/cosign.pub > policy.yaml\nkubectl apply -f policy.yaml\nsleep 20\n\ndocker tag stock:1.1 {REG}/greenleaf:1.4.2\ndocker push -q {REG}/greenleaf:1.4.2\nkubectl run shop --image={REG}/greenleaf:1.4.2\n"
    f"kubectl run shop --image={REG}/greenleaf:1.4.1\nkubectl wait --for=condition=Ready pod/shop --timeout=60s\nkubectl get pod shop -o jsonpath='{{.spec.containers[0].image}}'")
T7 = step("Clean up", 3,
    ["Do the task below now, if you want to do it. It needs the cluster and the registry.",
     "Run the first two lines. They remove the cluster and the containers.",
     "Run the next command. It removes the images of this lesson, each by its name. `No such image` is no problem: then you did not make this one.",
     "Run the last three lines. They remove the keys and the new files of this lab, and show the clusters. Then put the changed files back with `git restore requirements.in requirements.txt packages`."],
    "`kind get clusters` does not show `greenleaf` any more.",
    "kind delete cluster --name greenleaf\ndocker rm -f -v packages registry\ndocker image rm -f greenleaf:1.3.0 greenleaf:1.4.0 \\\n    greenleaf:1.4.1 labels:2.0 labels:2.1 stock:1.1 \\\n    registry.localhost:5001/greenleaf:1.4.1 \\\n    registry.localhost:5001/greenleaf:1.4.2\nrm ~/leaf-keys/cosign.key ~/leaf-keys/cosign.pub\nrm -r sbom policy.yaml requirements.in.bak\nkind get clusters")

docs = lambda t, u: {"title": t, "url": u, "kind": "docs"}
SECTIONS = [
    {"h": "Clean code, poisoned part", "steps": [1, 2], "still": "2.96", "body": S1, "try": T1, "no_figure": "The part is an order of four actions and one small file. A list and the file show it.",
     "q": "A part of your app is poisoned. What do you do first, and why did the test say OK?",
     "next": "Nobody chose the bad version. So how did it come into the image?",
     "refs": [docs("CISA: software bill of materials", "https://www.cisa.gov/sbom")]},
    {"h": "Where the parts come from", "steps": [3, 7], "still": "7.96", "body": S2, "try": T2, "no_figure": FILM,
     "q": "Nobody chose the bad version. So how did it come into the image?",
     "next": "The shop is safe from a surprise now. Which other images have the bad part?",
     "refs": [docs("pip: secure installs", "https://pip.pypa.io/en/stable/topics/secure-installs/"), docs("uv: lock a list of requirements", "https://docs.astral.sh/uv/pip/compile/")]},
    {"h": "The list of parts", "steps": [8, 11], "still": "11.96", "body": S3, "try": T3, "no_figure": FILM,
     "q": "The shop is safe from a surprise now. Which other images have the bad part?",
     "next": "This time, a warning came. Who tells you about the other parts?",
     "refs": [docs("Syft: make a list of parts", "https://github.com/anchore/syft")]},
    {"h": "What a scan finds", "steps": [12, 13], "still": "13.96", "body": S4, "figure": F4, "try": T4,
     "q": "This time, a warning came. Who tells you about the other parts?",
     "next": "The parts are good now. How does another person know that this image is yours?",
     "refs": [docs("Trivy: scan a list of parts", "https://trivy.dev/docs/latest/target/sbom/"), docs("Dependabot: cooldown", "https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference")]},
    {"h": "The signature", "steps": [14, 18], "still": "17.96", "body": S5, "try": T5, "no_figure": FILM,
     "q": "The parts are good now. How does another person know that this image is yours?",
     "next": "The signature is there. Who looks at it before the image starts?",
     "refs": [docs("Cosign: sign with your own keys", "https://docs.sigstore.dev/cosign/key_management/signing_with_self-managed_keys/"), docs("Cosign: sign with no stored key", "https://docs.sigstore.dev/cosign/signing/overview/")]},
    {"h": "The cluster refuses", "steps": [19, 20], "still": "20.96", "body": S6, "try": T6, "no_figure": FILM,
     "q": "The signature is there. Who looks at it before the image starts?",
     "next": "Do you need all of this for each app?",
     "refs": [docs("Kyverno: policies for images", "https://kyverno.io/docs/policy-types/image-validating-policy/"), docs("Kubernetes: admission control", "https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/")]},
    {"h": "Dos and don’ts", "steps": [21, 24], "still": "21.96", "body": S7, "try": T7, "no_figure": "Three cases with the same properties are a table.",
     "q": "Do you need all of this for each app?",
     "next": "The poisoned part can also read each password of the shop. How do you protect those? The lesson [Secrets, access and policies](#d64) shows it.",
     "refs": [docs("SLSA: levels for a build", "https://slsa.dev/spec/v1.1/about")]},
]

L = {
    "id": "d63", "format": 2, "title": "The software supply chain", "minutes": 85, "film": "d63-concept", "terminal": {"dir": "greenleaf", "branch": ""},
    "lead": "The plant shop Greenleaf sends the addresses of its customers to a stranger. Its own code is clean. A small library got a poisoned new version, and the build took it by itself. Helen must find it everywhere.",
    "goal": "By the end, you can fix, list and scan the parts of an image, sign it, and let a cluster refuse an unsigned one.",
    "before": [
        {"id": "d22", "idea": "A scan compares the parts of an image with a list of known faults. Each fault has a public number."},
        {"id": "d18", "idea": "A tag is a name that can move to a different image. A digest is made from the content, so it cannot move."},
        {"id": "d39", "idea": "A Pod is the smallest thing that Kubernetes starts. `kubectl run` makes one Pod from an image."}],
    "warmup": {
        "q": "Your file says `textfix==3.*`. Yesterday the build made a good image. Today you build again and change nothing. Which version of textfix do you get?",
        "options": ["The same one as yesterday, because the file is the same", "The newest version that begins with 3", "Always version 3.0", "None, because pip refuses a star"],
        "answer": 1,
        "why": "The star says: any version 3. A new build with no cache asks the store and takes the newest one. The part \"Where the parts come from\" has the test."},
    "sections": SECTIONS,
    "analogy_part": 3,
    "analogy": "The film compares the image with a jar of jam. The label lists what is in the jar, and the seal shows who closed it. The picture stops at one place: a seal does not say that the sugar is good. A signature also does not say that the parts are clean. In the lab, the poisoned image gets a correct signature too.",
    "in_your_world": "In March 2024, a developer found hidden bad code in xz, a small library that many Linux systems have. It was in the release files of version 5.6.0 and later, and not in the open repository. The public warning has the highest score, 10. On that day, each team had one question: do we have this version, and where? You meet the same question for npm, Maven, Python and the actions of your pipeline.",
    "mistake": "The usual mistake is to read a green tick as \"safe\". A clean scan says: no known fault. A good signature says: this key signed it. In our run, the poisoned image had both: the scan did not name `textfix`, and `cosign verify` gave its good answer. Ask for each tick what it tests.",
    "compare": {
        "title": "Which step answers which question?",
        "head": ["Step", "Its question", "What it does not tell"],
        "rows": [["Fixed version and hash", "Is it the same part as before?", "If the first one was good"],
                 ["List of parts (SBOM)", "What is in the image?", "If a part is bad"],
                 ["Scan", "Is there a known fault?", "Poison that nobody reported"],
                 ["Signature", "Who signed it, and is it unchanged?", "What is in it"],
                 ["Admission check", "Is our signature there?", "What happens in a Pod that runs"]],
        "note": "No step replaces another one. The poisoned image of the lab passes the scan and the signature, and only the list shows the part."},
    "worked": {
        "title": "The check fails, and nobody changed the signature",
        "steps": [
            {"say": "Yesterday, Helen signed the shop 1.4.1, and `cosign verify` was good. Today the same command fails. She did not touch the signature.",
             "code": f"$ cosign verify --key ~/leaf-keys/cosign.pub \\\n    --rekor-threshold=0 {REG}/greenleaf:1.4.1\nError: no signatures found", "lang": "text"},
            {"say": "The command uses the name, and a name can move. So she asks the registry which digest is behind the name now, and compares it with the one that she signed.",
             "code": f"$ docker pull {REG}/greenleaf:1.4.1 | grep Digest\nDigest: sha256:bcf18e1c6d1387ddd65b31d3c6702437...\n$ echo $IMAGE\n{REG}/greenleaf@sha256:c5a39fefe807f6542cfd18d2...", "lang": "text"},
            {"say": "The two are different, so somebody pushed a different image with the same name. The signature belongs to the old digest, and there it is still good.",
             "code": f"$ cosign verify --key ~/leaf-keys/cosign.pub \\\n    --rekor-threshold=0 $IMAGE\n...\n  - The signatures were verified against the specified public key", "lang": "text"},
            {"say": "She does not sign the new image to make the error go away. First she finds out who pushed it. Then she puts the signed image back behind the name, and the check is good again.",
             "code": f"$ docker tag greenleaf:1.4.1 {REG}/greenleaf:1.4.1\n$ docker push -q {REG}/greenleaf:1.4.1\n{REG}/greenleaf:1.4.1\n$ cosign verify --key ~/leaf-keys/cosign.pub \\\n    --rekor-threshold=0 {REG}/greenleaf:1.4.1\n...\n  - The signatures were verified against the specified public key", "lang": "text"}]},
    "lab": {
        "title": "Protect the app for the labels", "minutes": 20,
        "files": ["labs/greenleaf/Dockerfile.other", "labs/greenleaf/policy.sh", "labs/greenleaf/no-log.json", "labs/greenleaf/packages/store.py"],
        "run": "docker build -f Dockerfile.other -t labels:2.1 --build-arg PARTS=\"jinja2==3.1.6 textfix==3.1.0\" .",
        "steps": ["Keep the cluster and the registry of the boxes. Build `labels:2.1` with the good version of `textfix`.",
                  "Write its list of parts into `sbom/`, and make sure that the bad version is not in it.",
                  f"Push the image to `{REG}`, and start it as the Pod `labels`. The cluster must refuse it.",
                  "Sign the digest of the image, and check the signature.",
                  "Start the Pod again. Then try the old `labels:2.0` with a push and no signature."],
        "hints": ["`grep -o \"textfix@[0-9.]*\" sbom/labels-2.1.json` prints the version in the list.",
                  "The digest is there only after the push: `docker inspect -f '{{join .RepoDigests \"\\n\"}}' " + REG + "/labels:2.1 | grep registry`.",
                  "Kyverno looks at each image of the registry, so you do not need a new policy."],
        "done_when": "`kubectl get pods` shows `labels` with `Running`, and the order to start `labels:2.0` ends with `no signatures found`."},
    "drill": {
        "title": "From the image to the checked signature", "minutes": 4,
        "prompt": "Close this page. For the image `shop:2.0`, write the command that makes its list of parts. Then write the two commands that sign the digest in `$IMAGE` and check it. The signature must stay out of the public log. Compare with the page.",
        "answer": {"lang": "bash", "src": "syft shop:2.0 -o spdx-json=sbom/shop-2.0.json\ncosign sign --key ~/leaf-keys/cosign.key \\\n    --signing-config no-log.json $IMAGE\ncosign verify --key ~/leaf-keys/cosign.pub \\\n    --rekor-threshold=0 $IMAGE"}},
    "recap": ["Most parts of an image come from other people, and each one runs with the rights of your app.",
              "An exact version with a hash lets no new part in by itself.",
              "With a list of parts for each image, a warning is a search of one second.",
              "A clean scan means: no known fault. New poison is not in the list yet.",
              "A signature says who signed the image, and that nobody changed it. It does not say what is in it.",
              "An admission check looks at the signature each time, before a Pod starts."],
    "quiz": [
        {"q": "The scan of your image is clean, and the signature is good. Can the image still have a poisoned part?",
         "options": ["No, because two checks passed", "Yes. The scan knows only reported faults, and the signature does not look inside", "Only if somebody stole the public key", "No, if the image comes from a private registry"],
         "answer": 1, "why": "Each check answers one small question. The scan compares with a list of known faults. The signature shows who signed. Neither of them reads what a part does."},
        {"q": "A warning names version 2.7 of a library. You have 40 images. What tells you fastest which of them have it?",
         "options": ["Start each image and look", "Read the 40 Dockerfiles", "Search the 40 stored lists of parts", "Check the 40 signatures"],
         "answer": 2, "why": "The list has each part with its version, also the parts that your parts brought. A Dockerfile names only the parts that you chose. A signature does not name any part."},
        {"q": "Why does Helen sign the digest and not the name `greenleaf:1.4.1`?",
         "options": ["A name is too long for a key", "A digest is secret, and a name is public", "Kubernetes does not know names", "A name can move to a different image, and a digest belongs to one content"],
         "answer": 3, "why": "The signature is a statement about one content. When somebody puts a different image behind the name, the signature does not fit it."},
        {"q": "The build stops with `THESE PACKAGES DO NOT MATCH THE HASHES`. Nobody changed `requirements.txt`. What do you do?",
         "options": ["Find out why the package changed before you change the hash", "Remove the hashes, because they are too strict", "Build again with `--no-cache`", "Write the new hash into the file at once"],
         "answer": 0, "why": "The version is the same, but the content is different. This is the alarm that the hash is there for. First look into the package and ask its author."},
        {"q": "Three copies of an unsigned app run in the cluster. Now you send the policy. A day later, one of the servers stops, and its copy is gone. What occurs?", "from": "d40",
         "options": ["All three copies stop at the moment when the policy comes", "Nothing changes, because the policy looks only at new Deployments", "Two copies go on, and Kyverno refuses the new third copy", "The new copy starts, because the old one was there first"],
         "answer": 2, "why": "The check stands at the entrance, so a Pod that runs goes on. But the new copy is a new Pod, and it must pass the check. So sign the images that run before you switch the policy on."}],
    "terms": [
        {"term": "Software supply chain", "plain": "All parts and tools that your app goes through on its way to the customer."},
        {"term": "Dependency", "plain": "A part of other people that your app needs. It can bring more parts."},
        {"term": "Hash", "plain": "A fingerprint of a file. A different content gives a different hash."},
        {"term": "SBOM", "plain": "Software bill of materials: a file with the name and the version of each part."},
        {"term": "Digest", "plain": "The fingerprint of a complete image."},
        {"term": "Signature", "plain": "A proof, made with a private key, that the owner of the key signed this content."},
        {"term": "Admission check", "plain": "A check at the entrance of a cluster. It says yes or no before a new object is stored."},
        {"term": "Policy", "plain": "A rule as a file. The cluster applies it to each new object."}],
    "commands": [
        {"cmd": "uv pip compile requirements.in --generate-hashes --index-url http://localhost:8063/simple/ --no-header -o requirements.txt", "what": "Write all packages with exact versions and hashes into one file."},
        {"cmd": "syft greenleaf:1.4.0 -o spdx-json=sbom/greenleaf-1.4.0.json", "what": "Make the list of parts of an image."},
        {"cmd": "grep -l \"textfix@3.2.0\" sbom/*.json", "what": "Show which lists have a part."},
        {"cmd": "trivy sbom --ignore-unfixed sbom/greenleaf-1.4.0.json", "what": "Scan a list with no image."},
        {"cmd": "cosign generate-key-pair --output-key-prefix ~/leaf-keys/cosign", "what": "Make a private and a public key."},
        {"cmd": "cosign sign --key ~/leaf-keys/cosign.key --signing-config no-log.json $IMAGE", "what": "Sign a digest, with no public log."},
        {"cmd": "cosign verify --key ~/leaf-keys/cosign.pub --rekor-threshold=0 $IMAGE", "what": "Check the signature."},
        {"cmd": "kubectl get imagevalidatingpolicies", "what": "Show the policies for images in the cluster."}],
    "explain_back": {
        "prompt": "A manager says: \"We sign all our images now, so nobody can poison our app.\" Explain what the signature proves, and which step helps against a poisoned part.",
        "answer": "The signature proves that the owner of our key signed exactly this image, and that nobody changed it after that. If our own build takes a poisoned part, we sign the poison too. Against this, we fix each version with its hash, and we wait seven days before we take a new one. The list of parts for each image shows us fast where a bad part is. The signature stops a different thing: an image that is not ours."},
    "interview": [
        {"q": "What is an SBOM, and when do you use it?",
         "a": "It is a file with each part of an image and its version, in a standard form such as SPDX or CycloneDX. I make it in the pipeline for each release and store it. When a warning names a library, I search the stored files, and I know in seconds which releases have it. I also scan the old files again, because new faults come each day."},
        {"q": "How do you protect a build against a poisoned dependency?",
         "a": "I use a lock file with exact versions and hashes, so no new version comes in by itself. A bot opens a pull request for each update, and it waits seven days before it takes a new version. I keep the number of parts small. No step is perfect, so I also keep a list of parts, and the build gets only the secrets that it needs."},
        {"q": "What does an image signature prove?",
         "a": "It proves that the owner of a key, or a named pipeline, signed this digest, and that the content did not change. It does not say that the image is free of faults. It helps only if somebody checks it, for example an admission policy in the cluster."}],
    "deeper": {"minutes": 7, "body": """How does the list of parts travel with the image?

Cosign can put a signed statement beside the image. Such a statement is an attestation. We attached the list of the shop:

```bash
cosign attest --key ~/leaf-keys/cosign.key --signing-config no-log.json \\
    --type spdxjson --predicate sbom/greenleaf-1.4.1.json $IMAGE
```

`cosign verify-attestation` gives the list back, and it checks the signature. In our run, the list came back complete. `cosign tree $IMAGE` shows all that belongs to an image:

```text
$ cosign tree $IMAGE
...
└── https://sigstore.dev/cosign/sign/v1 artifacts via OCI referrer: ...
└── https://spdx.dev/Document artifacts via OCI referrer: ...
```

So a customer who gets your image can also get its list, and see that the list is yours.

Where does cosign keep the signature? It is a small object of its own in the same registry. The registry connects it with the digest of the image. If you copy only the image to a different registry, the signature stays behind. The command `cosign copy` takes both.

What does it cost to lose the private key? Each person with the key and its password can sign as you. Then you make a new pair, sign your good images again, and change the public key in the policy. With keyless signing, there is no key that you can lose. But then the policy must name the pipeline that can sign."""},
    "sources": [
        docs("pip: secure installs", "https://pip.pypa.io/en/stable/topics/secure-installs/"),
        docs("Trivy: scan a list of parts", "https://trivy.dev/docs/latest/target/sbom/"),
        docs("Cosign: sign with your own keys", "https://docs.sigstore.dev/cosign/key_management/signing_with_self-managed_keys/"),
        docs("Kyverno: policies for images", "https://kyverno.io/docs/policy-types/image-validating-policy/"),
        {"title": "GitHub: the warning about xz", "url": "https://github.com/advisories/GHSA-rxwq-x6h5-x525"}],
}

try:
    L["stage"] = json.loads((ROOT / "content/stage/d63.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d63.json"
# the copy button gives a form that runs only in this folder, so a box cannot change the files of the reader
for n in (1, 2, 3, 4, 5, 6, 7): L["sections"][n - 1]["try"]["code"]["in"] = "greenleaf"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
