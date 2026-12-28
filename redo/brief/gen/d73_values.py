"""The measured numbers of d73, one place for the film, the page and the diagram.
Sources: labs/first-thirty/payments-1.csv (redo/brief/runs/d73/evenings.log) and redo/brief/runs/d73/boxes.log"""
WORDS = {"GOODMINUTE": "nine of ten payments are good", "BADMINUTE": "all ten fail again", "MINAVGWORDS": "eighty-two", "MINAVG": "82"}
LOWNOTE = "never below 82 %"
L = "; kubectl logs deployment/customers --tail=2"
P = {
    "CSV": "time,version,result\n17:55:02,2.3,paid\n...\n18:18:02,2.4,failed\n18:18:08,2.3,paid",
    "SUM": "in the four minutes from 18:14 to 18:17, 40 of 40 payments fail. At 18:18, only 1 of 10 fails. Together, this is 41 of 50, or 82 percent. The one bad payment came at 18:18:02, while the versions changed.",
    "UNIQN": "four",
    "T1": "18:18 has 1 failed payment of 10, but 82 percent in the last column. Monday has four lines: 71 paid with 2.3, 160 failed with 2.4, 9 paid with 2.3, and 110 failed with 2.5. The evening with roles has three lines: 71 paid, 100 failed, 129 paid. So the version changes three times on Monday, and two times in the game.",
    "T4": "After version 2.4 and after version 2.5, the last lines end with `bank says: no field amount`. After each undo, they end with `2.3 paid`. The list has the numbers 2, 3 and 4. So the version before Tom is number 3, the good one, and the second undo goes there.\n\nThe first number of a payment is its time in seconds, as a computer counts it. The second one is the code of the shop. The code 200 is good. The code 502 means that a server behind the shop said no: here the bank.",
    "T6": "Tom gets `STOP: an incident is open. Only Nina ships. Ask Zoe.` and the exit code 1. Nina gets `GO: Nina is the worker` and 0. After the end of the incident, Tom gets `GO: no open incident` and 0.",
    "BOX4": f"""bash cluster/build.sh
kind create cluster --name first-thirty --wait 90s
kind load docker-image bookshop:2.3 bookshop:2.4 bookshop:2.5 --name first-thirty
kubectl apply -f cluster/bookshop.yaml -f cluster/town.yaml
kubectl rollout status deployment/bookshop
kubectl rollout status deployment/customers
kubectl set image deployment/bookshop shop=bookshop:2.4
sleep 30{L}
kubectl rollout undo deployment/bookshop
sleep 30{L}
kubectl set image deployment/bookshop shop=bookshop:2.5
sleep 30{L}
kubectl rollout history deployment/bookshop
kubectl rollout undo deployment/bookshop
sleep 30{L}
kind delete cluster --name first-thirty""",
    "DEEPER": """Why did `kubectl rollout undo` work two times? Each version of a Deployment has a number, a revision. "Undo" means: take the version before this one. On Monday, the numbers were these:

| Moment | The change | Revision | Version |
|---|---|---|---|
| before 18:02 | | 1 | 2.3 |
| 18:02 | a new version | 2 | 2.4 |
| 18:18 | undo | 3 | 2.3 |
| 18:19 | the version of Tom | 4 | 2.5 |
| 20:04 | undo | 5 | 2.3 |

Before the last undo, the list of the cluster has the numbers 2, 3 and 4. So the version before Tom was the good one. Now Nina runs the undo, and then the same command again. The version before 2.3 is now 2.5, so the bad one comes back. Undo goes back and forth between two versions. In a call with many people, use the number, because it always means the same version:

```bash
kubectl rollout history deployment/bookshop --revision=3
kubectl rollout undo deployment/bookshop --to-revision=3
```

The first line shows the image of this revision, so you see where you go before you go. After an undo, the old number goes away and the version gets a new one. So look at the list again before each use.

This list has no times and no names. It says that version 2.3 was there between two others, and not when or because of whom. For this, you need the page of the writer.""",
}
