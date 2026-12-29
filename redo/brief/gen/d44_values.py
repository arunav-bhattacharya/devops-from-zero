"""The real outputs of lesson d44, copied from redo/brief/runs/d44 (film.log, boxes.log, extra.log). d44.py puts them into the page, d44_story.py into the film."""
import pathlib, re
R = pathlib.Path(__file__).resolve().parents[1] / "runs/d44"
log = lambda f: (R / f).read_text() if (R / f).exists() else ""
FILM, BOX, EX = log("film.log"), log("boxes.log"), log("extra.log")


def out(text, cmd, n=None, start=0):
    """A command and its output (n lines of it) from a log."""
    a = text.index("$ " + cmd, start); ls = [l.rstrip() for l in text[a:].split("\n")]; k = next(i for i, l in enumerate(ls[1:], 1) if l.startswith(("$ ", "[exit", "## ")) or (not l and n is None))
    return "\n".join(ls[:k][:(n or 99) + 1])


SHARES = [int(x) for x in re.findall(r"^ *(\d+) Invoices 1\.1$", EX[EX.find("## the shares"):EX.find("## the last day")], re.M)] or [10] * 5
CERT_SAY, CERT_PAGE = "less than one second", "0.2 to 0.7 seconds, and no call is lost"      # renew.log
NUM = {5: "five", 6: "six", 7: "seven", 8: "eight", 9: "nine", 10: "ten", 11: "eleven", 12: "twelve", 13: "thirteen", 14: "fourteen", 15: "fifteen", 85: "eighty-five", 86: "eighty-six", 87: "eighty-seven", 88: "eighty-eight", 89: "eighty-nine", 90: "ninety", 91: "ninety-one", 92: "ninety-two", 93: "ninety-three", 94: "ninety-four", 95: "ninety-five", 4: "four", 96: "ninety-six"}
a, b = SHARES[0], next((x for x in SHARES if abs(x - SHARES[0]) > 2), SHARES[1])
CUT = lambda t: "\n".join(t.split("\n"))
desc = [l.strip() for l in FILM[FILM.index("  Parents:\n    Conditions:"):].split("\n")[2:14] if not re.match(r"\s*(Last|Observed)", l)]
S = "  "
V = {
    "IP": re.search(r"invoices +ClusterIP +(\S+)", FILM)[1],
    "EXPIRED": "$ curl https://invoices.bookshop.example/1042\ncurl: (60) SSL certificate problem: certificate has expired",
    "REQUEST": "$ curl -v http://localhost:8080/1042\n...\n> GET /1042 HTTP/1.1\n> Host: localhost:8080\n> User-Agent: curl/8.7.1\n> Accept: */*\n...\nInvoice 1042: 40 euros",
    "NOKIND": "$ kubectl apply -f gateway.yaml\nerror: resource mapping not found for name: \"bookshop\" ...\nno matches for kind \"Gateway\" in version \"gateway.networking.k8s.io/v1\"\nensure CRDs are installed first",
    "GATEWAY": "$ kubectl get gateway\nNAME      ... ADDRESS     PROGRAMMED\nbookshop  ... 10.96.7.204 True",      # without the columns CLASS and AGE, because of the phone
    "EMPTY": "$ curl -K door.txt -i https://invoices.bookshop.example/1042\nHTTP/2 404",
    "DESCRIBE": "$ kubectl describe httproute invoices\n...\n" + "\n".join(S + l if not l.startswith("Message:               Failed") else S + "Message:               ... service default/invoice not found." for l in desc) + "\n...",
    "COUNT1042": out(BOX, "for i in $(seq 100); do curl -K door.txt https://invoices.bookshop.example/1042; done | sort | uniq -c", 2).replace("curl -K door.txt https", "curl -K door.txt \\\n    https", 1),
    "RESTARTFILE": "Gone",
    "PVC": "$ kubectl get pvc\nNAME            STATUS    ...\ninvoice-files   Pending   ...\n$ kubectl apply -f invoices-stay.yaml\ndeployment.apps/invoices configured\ndeployment.apps/invoices-new configured\n$ kubectl get pvc\nNAME            STATUS    ...\ninvoice-files   Bound     ...",
    "W1": f"{100 - a} Invoices 1.0 and {a} Invoices 1.1", "W1A": str(100 - a), "W1B": str(a), "W2": f"{100 - b} Invoices 1.0 and {b} Invoices 1.1",
    "COUNT1": f"{NUM[100 - a].capitalize()} answers come from the old version, and {NUM[a]} from the new one.",
    "COUNT2": f"{NUM[100 - b]} and {NUM[b]}",
    "M1": "90 Invoice 1042: 40 euros and 10 No such invoice", "MISS": "ten",
    "HA": "lost calls: 0", "HASAY": "No call is lost. With only one proxy, all calls fail for about ten seconds when it crashes.",
    "HA2": "No lost call in six runs with about 300 calls each", "HA1": "All calls fail for 9 to 10 seconds, in three runs",
    "CERT": CERT_SAY, "CERTP": CERT_PAGE,
    "DELETE": "$ kubectl delete pvc invoice-files --wait=false\npersistentvolumeclaim \"invoice-files\" deleted from default namespace\n$ kubectl delete deployment invoices invoices-new\n...\n$ kubectl get pvc\nNo resources found in default namespace.\n$ kubectl get pv\nNo resources found",
}
W = BOX[BOX.index("## the worked example"):]
C5 = lambda l: re.sub(r" +<unset> +\S+$", "", l)
WORKED = [
    {"say": "A colleague starts the review app with its own claim. The Pod waits, and it has no log, because no container started.",
     "code": "$ kubectl get pod reviews\nNAME      READY   STATUS    ...\nreviews   0/1     Pending   ...", "lang": "text"},
    {"say": "Read the events of the Pod. They name the claim, so go one step further.",
     "code": "$ kubectl describe pod reviews\n...\n  Warning  FailedScheduling  ...\n  0/1 nodes are available:\n  pod has unbound immediate PersistentVolumeClaims.", "lang": "text"},
    {"say": "The claim is `Pending`. This alone is no fault, because the class of kind waits for a Pod. But here, a Pod is there. Look at the class: `fast`.",
     "code": "$ kubectl get pvc reviews\nNAME      STATUS    ...   STORAGECLASS\nreviews   Pending   ...   fast\n$ kubectl describe pvc reviews\n...\n  Warning  ProvisioningFailed  ...\n  storageclass.storage.k8s.io\n  \"fast\" not found", "lang": "text"},
    {"say": "`kubectl get storageclass` shows only `standard`. So you take the line `storageClassName: fast` out of the file, and the claim gets the normal class. But a claim cannot change its class.",
     "code": "$ kubectl apply -f task-claim.yaml\n...\nThe PersistentVolumeClaim \"reviews\" is invalid: spec: Forbidden:\nspec is immutable after creation ...", "lang": "text"},
    {"say": "This claim never had a disk, so no file is lost. Delete it with its Pod, and start both again.",
     "code": "$ kubectl delete -f task-claim.yaml\npersistentvolumeclaim \"reviews\" deleted ...\npod \"reviews\" deleted ...\n$ kubectl apply -f task-claim.yaml\n$ kubectl get pvc reviews\nNAME      STATUS   ...   STORAGECLASS\nreviews   Bound    ...   standard", "lang": "text"},
    {"say": "You went from the Pod to the claim, and from the claim to the class. Before you delete a claim that is `Bound`, stop: its disk goes too."}]
