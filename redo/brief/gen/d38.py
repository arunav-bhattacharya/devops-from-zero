"""Lesson d38, "Why Kubernetes", in the form of the model site: one part for each chapter of the film. Run: python3 brief/gen/d38.py

Each number comes from a run on the test Mac (Apple M2 Max, 12 cores, macOS 27, Docker 29.5.3 with 7.75 GiB, kind 0.33.0,
Kubernetes 1.37.0). The scripts and the logs: brief/runs/d38/ (heal, nodeloss, tries) and brief/runs/d38b/ (night, serverloss,
page, docker-rule). The film: videos/story/d38. The text obeys ASD-STE100. The page has the work at the desk: commands, exact
numbers, exceptions. It does not tell the story of the film again.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
K = "https://kubernetes.io/docs/"

# ------------------------------------------------------------------ part 1
S0 = """A start command acts one time. After that, no program looks after the bookshop when its server dies.

The bookshop runs on a server: a computer that is always on. `docker run` starts a container: a program, packed with all that it needs. One setting, the restart policy, says what Docker does when this program stops. On the test Mac, we stopped the program in two containers and waited three seconds:

| Command | What `docker ps -a` showed |
|---|---|
| `docker run -d nginx:1.28` | `Exited (0)`. Nothing starts it again |
| `docker run -d --restart always nginx:1.28` | `Up 2 seconds`. Docker started it again |

The restart policy has two limits:

1. It lives on one server. When the server is dead, no Docker reads the policy.
2. It respects your hand. After `docker stop`, the container stays `Exited`, until you or a restart of Docker starts it.

Now count a company with 40 small apps and 3 copies of each. Somebody must answer these questions, day and night:

1. Which server has free space for this copy?
2. A copy stopped at three in the morning. Who starts a new one?
3. A server is dead. Who starts its copies on a different server?
4. The number of customers doubles. Who adds copies?
5. The copies move. How does one app find a different app?

**Kubernetes** answers them. It is a free, open-source system that runs containers on a group of servers. People also write K8s: a K, then 8 letters, then an s."""

# ------------------------------------------------------------------ part 2
WEB = (ROOT / "brief/runs/d38b/web.yaml").read_text().rstrip()
S1 = """Write the result in a file, and a program in the cluster keeps it true. You do not write the steps.

This is the complete file for three copies of the bookshop:

```yaml web.yaml:6
""" + WEB + """
```

The line `replicas: 3` is the plan. The label `app: web` is the mark by which Kubernetes finds the copies of this app. The lesson [Pods, kubectl and YAML](#d39) explains the other lines.

Kubernetes stores the file as an object: a record with a name. Each object has two halves:

| Field | Who writes it | In this object |
|---|---|---|
| `spec` | You. It is the desired state | `replicas: 3` |
| `status` | Kubernetes. It is the actual state | `readyReplicas: 3` |

A controller works on the two halves in a loop:

1. Read `spec`.
2. Count the copies that run.
3. If the two numbers are different, make one change that brings them nearer.
4. Start again at step 1.

The loop works in the two directions. We changed the plan to 5, and four seconds later 5 copies were ready. Then we changed it to 2, and the loop deleted three copies.

The loop is the difference from other tools that you know. [Terraform](#d33) also compares files with facts, but only when you run it. A controller compares all the time."""

# part 3 is in d38_image.py
# ------------------------------------------------------------------ part 4
S2 = """Keep three words, and you know the map: ask, decide, work. You ask the API server. The control plane decides. The nodes work.

A cluster has two kinds of nodes. The control plane node decides, and the other nodes run your apps.

| Program | Where | Its job |
|---|---|---|
| `kube-apiserver` | Control plane | It checks each request, stores the object and answers |
| `etcd` | Control plane | The database behind the API server. No other part talks to it |
| `kube-controller-manager` | Control plane | It runs the controllers |
| `kube-scheduler` | Control plane | It picks a node for each new Pod |
| `kubelet` | Each node | It starts the containers of its Pods and reports |
| `containerd` | Each node | It gets the image and runs the container. The kubelet gives the orders |
| `kube-proxy` | Each node | It reads the list of Pods from the API server and writes the network rules, so that a request gets to a correct Pod |

A Pod holds one container, or some containers that belong together. It has an IP address of its own.

What does each program do for you? Stop it, and look. We did this on the test Mac, one program at a time:

| We stopped | We did | We saw |
|---|---|---|
| Scheduler | Asked for a fourth copy | The copy stayed `Pending`, with no node |
| Controller manager | Deleted 2 of 4 copies | 2 copies stayed, and nothing made new ones |
| API server | Ran `kubectl get pods` | `Unable to connect to the server` |
| API server | Called the shop 5 times | It answered 5 times with code 200 |

The last line is the important one. **When the control plane stops, your app continues.** You lose the repair and the control, not the shop.

The task at the end of this lesson uses the same test. It has one number that surprises most people."""

# ------------------------------------------------------------------ part 5
S3 = """`created` means that the API server stored your plan. It does not mean that a copy runs.

This is the run of the film. Only read it: your cluster has the Deployment `web` already.

```text
$ kubectl create deployment web --image=nginx:1.28 --replicas=3
deployment.apps/web created
$ kubectl get pods
NAME                   READY   STATUS              RESTARTS   AGE
web-6f9bcdc979-9mpr6   0/1     ContainerCreating   0          0s
web-6f9bcdc979-pkdvv   0/1     ContainerCreating   0          0s
web-6f9bcdc979-tpjdm   0/1     ContainerCreating   0          0s
$ kubectl get pods
NAME                   READY   STATUS    RESTARTS   AGE
web-6f9bcdc979-9mpr6   1/1     Running   0          1s
web-6f9bcdc979-pkdvv   1/1     Running   0          1s
web-6f9bcdc979-tpjdm   1/1     Running   0          1s
```

It was fast, because the nodes had the image already. When they had to get it first, 61 MB, three copies were ready after 6.0 s.

Each step on the way has one owner:

1. `kubectl` reads the address of the cluster from `~/.kube/config`, and sends the object to the API server.
2. The API server checks who you are and what you can do. It stores the object in etcd, and it answers `created`.
3. The Deployment controller makes a ReplicaSet, the object that keeps the number of Pods. The ReplicaSet controller makes three Pods. They have no node.
4. The scheduler removes the nodes that do not have enough free CPU and memory. It gives the others a score, and writes the name of the best one into each Pod.
5. The kubelet of this node sees its Pod. containerd gets the image and starts the container, and the kubelet reports the state.

A small example for step 4: node A has 1 free CPU, node B has 3, and the Pod asks for 2. So node B gets it.

If one step cannot occur, the path stops there. A Pod that fits on no node stays `Pending`, and its events tell you why."""

# ------------------------------------------------------------------ part 6
S4 = """Three things can stop, and each one has its own repair. Know the last line before the night when you need it:

| What stops | Who repairs it | Time |
|---|---|---|
| The program in a Pod | The kubelet, in the same Pod. `RESTARTS` goes from 0 to 1 | 1.0 s |
| The full Pod | A controller makes a Pod with a new name | 0.6 to 0.9 s |
| The full node | A controller makes new Pods on a different node | 353 s |

The times are from the test Mac. The second line is from seven tries, and in the film it was 0.8 s.

We stopped the node `devops-worker` with `docker stop`. Two of the three copies ran on it. A script sent one request after the other to the shop, and each request had one second for its answer.

In the first 51 seconds, 34 of 47 requests failed. Kubernetes still sent two of three requests to the two dead copies. At 53 seconds the node was `NotReady`, and all requests went to the third copy. After the first minute, only 2 of 645 requests were too slow.

Then nothing occurs for five minutes. A node that sends no report is not always dead: perhaps only its network is slow. So each Pod has a rule: stay on an unreachable node for 300 seconds. You find this rule in the Pod, under `tolerations`, and you can change it.

Two results surprised us:

- `kubectl get pods` showed three Pods with the state `Running`, and two of them were on the dead node. The kubelet writes this state, and that kubelet was dead too.
- After the node came back, the new copies stayed where they were. Kubernetes does not move a healthy Pod only to make the numbers equal.

With all three copies on one node, the shop is closed for these six minutes. The number of copies helps only when they are on different nodes."""

# ------------------------------------------------------------------ part 7
S5 = """For one small app, you do not need Kubernetes. For many apps, rent the control plane, because it is much work to run etcd and to update a cluster by hand.

You meet Kubernetes in four places of your work:

- In a pull request that changes a YAML file with `kind: Deployment`.
- In the last step of a pipeline, `kubectl apply` or a tool that does the same.
- In a terminal at an alarm, with `kubectl get nodes` and `kubectl get pods`.
- On the bill of the cloud, as a cluster and its nodes.

The three large clouds sell a managed cluster. They run the control plane, and you run your apps on the nodes:

| Service | Cloud | It also runs the nodes |
|---|---|---|
| EKS | Amazon Web Services | EKS Auto Mode |
| AKS | Microsoft Azure | AKS Automatic |
| GKE | Google Cloud | GKE Autopilot |

A person must still learn Kubernetes, update it and keep it safe. Do not use Kubernetes when one of these lines is true:

- You run a small number of apps, and the traffic is constant.
- Nobody in the team has the time to own the cluster.
- A simpler service is sufficient. A serverless container service, such as Google Cloud Run, takes one container and hides the servers.

One question helps: who updates the cluster next spring? If nobody has this job, start with a simpler service.

For practice, use kind: Kubernetes in Docker. After the download of its image, a cluster with three nodes was there in 34 s. It used 1.0 GiB of memory. kind has no load balancer of a cloud, so a Service with the type `LoadBalancer` waits for an address."""

# ------------------------------------------------------------------ part 8
S6 = """Each rule here has a command, and we ran each command on the test Mac.

Do this:

- Use `kubectl apply -f web.yaml` with the file from Git, not `kubectl create`. You can apply the same file two times: the second answer is `deployment.apps/web unchanged`.
- Look where the copies are: `kubectl get pods -o wide`. In our run, two of three copies were on one node. The setting `topologySpreadConstraints` makes the rule stricter.
- When customers complain and all Pods show `Running`, run `kubectl get nodes` first.
- Practise the loss of a server on kind, before a real one dies. `docker stop` on a node costs nothing.

Do not do this:

- Do not repair a file in a container with `kubectl exec`. We changed the start page of one copy and deleted the Pod. The new Pod had the old page, because it starts from the image.
- Do not start a Pod without a Deployment. We made one with `kubectl run solo` and deleted it. Nothing made a new one, because no controller owned it.
- Do not delete Pods to stop an app. `kubectl scale deployment web --replicas=0` stops it and keeps the Deployment. `kubectl delete deployment web` removes the Deployment too. After you try one of them, run `kubectl apply -f web.yaml`: the task needs three copies."""


def step(title, minutes, steps, expect, src=None, run=None, name=None):
    t = {"title": title, "minutes": minutes, "steps": steps, "expect": expect}
    if src:
        t["code"] = {"lang": "bash", "title": name or "Terminal", "src": src}
    return t


T0 = step("Stop a program, two times", 4,
    ["Open Docker Desktop. Run the first two lines of the box: they start two containers, the second one with a restart policy.",
     "Run the next two lines. They stop the program in each container.",
     "Run the fifth line, and compare the column `STATUS`. `sleep 3` waits three seconds first, because Docker needs a moment to see the stop.",
     "Run the last line. It removes the two containers."],
    "The container `once` shows `Exited (0)`, and it stays so. The container `again` shows `Up`, with some seconds.",
    "docker run -d --name once nginx:1.28\ndocker run -d --name again --restart always nginx:1.28\ndocker exec once nginx -s stop\ndocker exec again nginx -s stop\nsleep 3; docker ps -a --filter name=once --filter name=again\ndocker rm -f once again")
T1 = step("Write the plan, and change it", 6,
    ["Open the folder `labs/hello-devops`, and save the file from this part as `web.yaml`.", "Run the first line of the box. It makes a cluster with three nodes.",
     "Run the next two lines. They store the plan and print the two halves of the object.",
     "Run the last two lines. They change the plan and count the copies."],
    "`kubectl apply` prints `deployment.apps/web created`. The next line prints `spec 3, status` with a number, or with no number. Run it again until you see `status 3`. After the change, five Pods. The first line needs some minutes if Docker must get the image of the node.",
    "kind create cluster --name devops --config kind-config.yaml\nkubectl apply -f web.yaml\nkubectl get deployment web -o jsonpath='spec {.spec.replicas}, status {.status.readyReplicas}'\nkubectl scale deployment web --replicas=5\nkubectl get pods")
TI = step("Make your own image", 6,
    ["Make an empty folder `bookshop`, and save the two files of this part there. Open the folder in the terminal.",
     "Run the first two lines of the box. They make the image and count its layers.",
     "Run the next two lines. They start a container from the image and ask it for the page. `sleep 2` waits first, because the shop does not answer directly after the start.",
     "Change the words in `index.html`, and run the first line again. Find the word `CACHED`.",
     "Run the last line. It removes the container."],
    "First `8 layers`, then `<h1>Bookshop</h1>`. In the second build, the line with `FROM` shows `CACHED`, and only the line with `COPY` runs again.",
    "docker build -t bookshop:1.0 .\ndocker image inspect bookshop:1.0 --format '{{len .RootFS.Layers}} layers'\ndocker run -d --name shop -p 8080:80 bookshop:1.0\nsleep 2; curl localhost:8080\ndocker rm -f shop")
T2 = step("Stop the scheduler", 4,
    ["Run the first line of the box. The kubelet runs each program that has a file in this folder. Without its file, the scheduler stops.",
     "Run the second line again and again, until the list does not show `kube-scheduler`.",
     "Run the next two lines. Find the Pod that has no node.",
     "Run the last line. It puts the file back. After some seconds, look at the Pods again."],
    "The sixth Pod is `Pending`, and its column `NODE` is `<none>`. When the scheduler is back, the Pod gets a node. On the test Mac, that took 1.5 s.",
    "docker exec devops-control-plane mv /etc/kubernetes/manifests/kube-scheduler.yaml /root/\nkubectl get pods -n kube-system\nkubectl scale deployment web --replicas=6\nkubectl get pods -o wide\ndocker exec devops-control-plane mv /root/kube-scheduler.yaml /etc/kubernetes/manifests/")
T3 = step("Read who did what", 3,
    ["Run the first line of the box. It makes a second Deployment with one copy.",
     "Wait five seconds, and run the second line. Read the last ten lines from the top to the bottom.",
     "For each line, say which program wrote it.",
     "Run the last line. It removes the second Deployment."],
    "You see `ScalingReplicaSet`, `SuccessfulCreate`, `Scheduled`, `Pulled`, `Created` and `Started`. Two lines of the same second can change places.",
    "kubectl create deployment hello --image=nginx:1.28\nkubectl get events --sort-by=.metadata.creationTimestamp -o custom-columns=FROM:.reportingComponent,REASON:.reason,MESSAGE:.message\nkubectl delete deployment hello")
T4 = step("Stop a server, and watch the answers", 8,
    ["Run the first three lines of the box. The second line makes a Service: one address for all copies. Run the third line again until you see only three Pods, each one with its node.",
     "Open a second terminal, and run the fourth line there. It prints one code for each request.",
     "In the first terminal, stop the node with two copies. In the box it is `devops-worker`: change the name if your two copies are on `devops-worker2`.",
     "Watch the codes for one minute, and run `kubectl get nodes`. Do a different task for 6 minutes, and run the third line again.",
     "Start the same node again with the last line. In the second terminal, stop the loop with Ctrl+C."],
    "Only `200` before the stop. Then `000` and `200` together for about 50 seconds, and after that only `200`. After 6 minutes, two new Pods run on the other node, and the two old ones show `Terminating`. The shop has the address `localhost:8081`, because `kind-config.yaml` connects this port of your computer to port 30080 of the cluster.",
    "kubectl scale deployment web --replicas=3\nkubectl create service nodeport web --tcp=80:80 --node-port=30080\nkubectl get pods -o wide\nwhile sleep 1; do curl -s -o /dev/null -m 1 -w '%{http_code} ' localhost:8081; done\ndocker stop devops-worker\ndocker start devops-worker")
T5 = step("See one limit of kind", 3,
    ["Run the first two lines of the box. They ask for a Service with the type `LoadBalancer`.",
     "Look at the column `EXTERNAL-IP`.",
     "Run the last line. It removes the Service."],
    "The column shows `<pending>`, and it stays so. A cluster in a cloud gets an address here.",
    "kubectl expose deployment web --name=web-lb --port=80 --type=LoadBalancer\nkubectl get service web-lb\nkubectl delete service web-lb")

import d38_image
from d38_zoom import ZOOM   # the big picture that the reader goes into
from d38_map import F3   # the map of the full cluster (asked for by the owner)
from d38_fig import F4, F5   # the figures of parts 5 and 6; the top of that file says why the others are gone

FILM = "The film and the lesson diagram show this picture already. The part adds commands, a table and exceptions."
SECTIONS = [
    {"h": "One command, one time", "steps": [1, 3], "still": "3.96", "body": S0, "try": T0, "no_figure": FILM,
     "q": "Why was the shop closed for forty minutes, with a free server beside it?",
     "next": "Which job does the shop need in place of a command?",
     "refs": [{"title": "Docker: start containers automatically", "url": "https://docs.docker.com/engine/containers/start-containers-automatically/", "kind": "docs"}]},
    {"h": "A plan and a loop", "steps": [4, 6], "still": "6.96", "body": S1, "try": T1, "no_figure": FILM,
     "q": "Which job does the shop need in place of a command?",
     "next": "The plan says `image`. How is an image made, and where does Docker fit in?",
     "refs": [{"title": "Kubernetes: controllers", "url": K + "concepts/architecture/controller/", "kind": "docs"}]},
    {"h": "Images, and where Docker fits", "steps": [7, 9], "still": "8.96", "terminal": {"dir": "bookshop", "branch": ""}, "body": d38_image.BODY, "figure": d38_image.FIG, "try": TI,
     "q": "The plan says `image`. How is an image made, and where does Docker fit in?",
     "next": "Who does the comparison, and on which computer?",
     "refs": [{"title": "Docker: what is an image?", "url": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/", "kind": "docs"},
              {"title": "Kubernetes: container runtimes", "url": K + "setup/production-environment/container-runtimes/", "kind": "docs"}]},
    {"h": "The parts of a cluster", "steps": [10, 15], "still": "12.66", "body": S2, "zoom": ZOOM, "figure": F3, "try": T2,
     "q": "Who does the comparison, and on which computer?",
     "next": "What happens between `created` and a copy that runs?",
     "refs": [{"title": "Kubernetes: the components of a cluster", "url": K + "concepts/overview/components/", "kind": "docs"},
              {"title": "The signs in the film: Kubernetes Icons Set (Apache 2.0), changed", "url": "https://github.com/kubernetes/community/tree/master/icons", "kind": "read"}]},
    {"h": "From command to copy", "steps": [16, 17], "still": "16.96", "body": S3, "figure": F4, "try": T3,
     "q": "What happens between `created` and a copy that runs?",
     "next": "Who repairs what, and how long does it take?",
     "refs": [{"title": "Kubernetes: Deployments", "url": K + "concepts/workloads/controllers/deployment/", "kind": "docs"}]},
    {"h": "A copy or a server stops", "steps": [18, 19], "still": "19.96", "body": S4, "figure": F5, "try": T4,
     "q": "Who repairs what, and how long does it take?",
     "next": "Do you need this for one small shop?",
     "refs": [{"title": "Kubernetes: taints, tolerations and the 300 seconds", "url": K + "concepts/scheduling-eviction/taint-and-toleration/", "kind": "docs"}]},
    {"h": "When you need it", "steps": [20, 20], "still": "20.96", "body": S5, "try": T5, "no_figure": "The services have the same properties, so a table says it.",
     "q": "Do you need this for one small shop?",
     "next": "Which rules keep your cluster out of trouble?",
     "refs": [{"title": "Amazon EKS Auto Mode", "url": "https://docs.aws.amazon.com/eks/latest/userguide/automode.html", "kind": "docs"},
              {"title": "Azure AKS Automatic", "url": "https://learn.microsoft.com/en-us/azure/aks/intro-aks-automatic", "kind": "docs"},
              {"title": "Google GKE Autopilot", "url": "https://cloud.google.com/kubernetes-engine/docs/concepts/autopilot-overview", "kind": "docs"}]},
    {"h": "Dos and don\u2019ts", "steps": [21, 22], "still": "21.96", "body": S6, "no_figure": "Two lists of rules have no relation to draw.",
     "q": "Which rules keep your cluster out of trouble?",
     "next": "Now you know who keeps three copies alive. But what is in a Pod, and how do you read its file? The lesson [Pods, kubectl and YAML](#d39) opens one.",
     "refs": [{"title": "Kubernetes: spread the Pods over the nodes", "url": K + "concepts/scheduling-eviction/topology-spread-constraints/", "kind": "docs"}]},
]

L = {
    "id": "d38", "format": 2, "title": "Why Kubernetes", "minutes": 90, "film": "d38-concept",
    "lead": "A server dies at three in the morning. A second server is free, but nothing starts the online bookshop there, so it is closed for forty minutes. Sam, the engineer on call, wants a system that starts it without him.",
    "goal": "By the end, you can make an image, name each part of a cluster, follow one request to its copy, and say who repairs what.",
    "before": [
        {"id": "d17", "idea": "A container is a program that is packed with all that it needs, and `docker run` starts one."},
        {"id": "d21", "idea": "Docker Compose starts some containers together, on one computer."},
        {"id": "d33", "idea": "Terraform compares your files with the facts, but only when you run it."}],
    "warmup": {
        "q": "A cluster runs three copies of a shop. The server with two of the copies stops. No person does anything. When do three copies run again?",
        "options": ["After about 1 second", "After about 50 seconds", "After almost 6 minutes", "Only after a person starts the server again"],
        "answer": 2,
        "why": "On the test Mac, three copies were ready again after 353 seconds. Kubernetes marked the dead server after 53 seconds. Then it waited 5 minutes, because a silent server can come back. The part \"A copy or a server stops\" has the numbers."},
    "sections": SECTIONS,
    "analogy_part": 2,
    "analogy": "The film compares the loop with a milk shelf and its plan. This picture stops at one place: customers take milk, and that is normal. A copy of your app that is gone is a fault. The repair is the same: a new one comes, and nobody repairs the old one.",
    "in_your_world": "Your team meets this idea at the first alarm at night. With one command for each app, a person gets up and starts the copy again. With Kubernetes, a stopped copy is back in seconds. After a dead server, the other copies answer, and the person reads about it later. The same loop also runs in Argo CD: it compares the cluster with your Git repository.",
    "mistake": "The usual mistake is to repair the copy and not the plan. A person changes a setting inside a container, and the setting is gone with the next Pod. Change the file, and run `kubectl apply`. Use `kubectl scale` only for a test: the next `apply` sets the number of the file again.",
    "compare": {
        "title": "Who acts when something goes wrong?",
        "head": ["What occurs", "Docker, Docker Compose", "Kubernetes"],
        "rows": [["The program in a container stops", "Docker, when you set a restart rule", "The kubelet"],
                 ["A person deletes the container", "Nobody, until you run your command again", "A controller makes a new Pod"],
                 ["The full computer stops", "Nobody", "A controller, on a different node"],
                 ["You want five copies", "You run a command, for one computer", "You change one number, for all nodes"]],
        "note": "Compose is good for your laptop and for one server. Kubernetes is worth its work when you have more than one server and more than one team."},
    "worked": {
        "title": "Be the controller for one minute",
        "steps": [
            {"say": "You are the loop. You read two numbers and you act on the difference. The plan says 3, and 3 Pods are ready. The difference is 0, so you do nothing.",
             "code": "$ kubectl get deployment web\nNAME   READY   UP-TO-DATE   AVAILABLE\nweb    3/3     3            3", "lang": "text"},
            {"say": "A person deletes one Pod. The plan says 3, and you count 2. The difference is 1, so you make 1 Pod. You do not ask who deleted it, or why."},
            {"say": "A person changes the plan to 5. You count 3. The difference is 2, so you make 2 Pods.",
             "code": "$ kubectl scale deployment web --replicas=5\ndeployment.apps/web scaled", "lang": "text"},
            {"say": "A person changes the plan to 2. You count 5. The difference is 3 the other way, so you delete 3 Pods. The same loop does the two directions."},
            {"say": "You stop for ten minutes, and in this time 1 Pod dies. When you start again, you read the plan and count the Pods again. The difference is 1, so you make 1 Pod. You lost no message, because you act on the state and not on the news."}]},
    "lab": {
        "title": "Break the cluster, and write who repairs it", "minutes": 15,
        "files": ["labs/hello-devops/kind-config.yaml"],
        "run": "kind create cluster --name devops --config kind-config.yaml",
        "steps": ["Use the cluster of the boxes. For a new one, run the command above in `labs/hello-devops`, and then `kubectl apply -f web.yaml`. Set the plan to four copies: `kubectl scale deployment web --replicas=4`.",
                  "Stop the controller manager: use the first line of the box \"Stop the scheduler\" with the file `kube-controller-manager.yaml`. Wait until `kubectl get pods -n kube-system` does not show it.",
                  "Delete two Pods. Write what `kubectl get pods` shows, and what `kubectl get deployment web` shows.",
                  "Put the file back. Run `kubectl get pods --watch`, and count the seconds until four copies show `1/1`.",
                  "Write one sentence for each of three cases: a container stops, a Pod is gone, a node is dead. Say who repairs it."],
        "hints": ["The two commands show different numbers. The controller writes the number of `kubectl get deployment`, so without a controller this number is old. On the test Mac it was `4/4`, and only 2 copies ran.",
                  "The controller manager needs some seconds to start again. On the test Mac, four copies were ready after 18.7 s.",
                  "When you do not need the cluster, remove it: `kind delete cluster --name devops`."],
        "done_when": "You can say which program repairs each of the three cases, and which number on the screen was old."},
    "drill": {
        "title": "Write the path of one request", "minutes": 5,
        "prompt": "Close this page. Write five lines, one for each step from `kubectl apply` to a container that runs. Name the program that acts in each line. Then compare your lines with the answer.",
        "answer": {"lang": "md", "src": "1. kubectl sends the object to the API server.\n2. The API server checks it, stores it in etcd, and answers.\n3. The Deployment controller makes a ReplicaSet, and the ReplicaSet controller makes the Pods.\n4. The scheduler writes a node in each Pod.\n5. The kubelet of that node gets the image, starts the container and reports."}},
    "recap": ["One command acts one time. With a stored plan, controllers compare the desired state with the actual state again and again.",
              "Docker packs the image, a registry stores it, and Kubernetes runs it with `containerd`.",
        "The API server is the only door. The app continues when the control plane stops.",
              "The kubelet starts a stopped container again in the same Pod. A controller replaces a Pod that is gone.",
              "`created` means stored. A controller, the scheduler and the kubelet do the work after it.",
              "A dead server is `NotReady` after about 50 seconds, and its copies come back after almost 6 minutes."],
    "quiz": [
        {"q": "The scheduler of a cluster stops. A teammate applies a new Deployment with two copies. What occurs?",
         "options": ["`kubectl` prints an error, and nothing is stored", "`kubectl` prints `created`, and the two Pods stay `Pending`", "The two copies start on the first node", "All other apps in the cluster stop too"],
         "answer": 1, "why": "To store an object needs only the API server and etcd. The Pods wait until a scheduler writes a node in them."},
        {"q": "You want two copies and not three. You delete one Pod, and a second later three Pods run. What do you do?",
         "options": ["Delete the Pod again, and faster", "Stop the kubelet on that node", "Restart the API server", "Set the number of copies in the Deployment to 2"],
         "answer": 3, "why": "The loop follows the plan. While the plan says 3, each delete makes a new Pod. Change the plan, and the loop deletes one Pod for you."},
        {"q": "The API server is down for five minutes. The nodes have no problem. What do the users of your app see?",
         "options": ["The app answers as before", "Each request fails for five minutes", "Only new users can use the app", "The app is slow, because requests wait"],
         "answer": 0, "why": "The requests of users do not go through the API server. In the test, the app answered 5 of 5 requests with code 200. You lose the repair and the control for five minutes."},
        {"q": "`kubectl get pods` shows a Pod with `RESTARTS` 7, and its name did not change. Which program started it again each time?",
         "options": ["The scheduler", "The ReplicaSet controller", "The kubelet of its node", "etcd"],
         "answer": 2, "why": "The name is the same, so it is the same Pod. The kubelet starts a stopped container again in its Pod. A controller makes a Pod with a new name."},
        {"q": "Terraform also has a desired state. Who corrects a server that a person changes by hand at night?", "from": "d31",
         "options": ["Terraform, some seconds later", "Nobody, until a person or a pipeline runs `terraform apply`", "The cloud, because it has a copy of the state file", "Terraform, but only when the server restarts"],
         "answer": 1, "why": "Terraform compares only when you run it. A Kubernetes controller compares all the time. The idea is the same, and the loop is the difference."}],
    "terms": [
        {"term": "Cluster", "plain": "A group of machines that Kubernetes manages as one."},
        {"term": "Node", "plain": "One machine of the cluster."},
        {"term": "Pod", "plain": "One copy of your app in the cluster: one container, or some containers that belong together, with one IP address."},
        {"term": "Desired state", "plain": "The result that you write, for example three copies. It is in the field `spec`."},
        {"term": "Controller", "plain": "A program that compares the desired state with the actual state again and again, and acts on the difference."},
        {"term": "Control plane", "plain": "The programs that store the objects and make the decisions: API server, etcd, scheduler and controller manager."},
        {"term": "kubelet", "plain": "The program on each node that starts the containers of its Pods, looks after them and reports."},
        {"term": "Deployment", "plain": "An object that keeps a number of equal Pods."}],
    "commands": [
        {"cmd": "docker info | grep -i cgroup", "what": "Check that Docker uses cgroup version 2."},
        {"cmd": "kind create cluster --name devops --config kind-config.yaml", "what": "Make the cluster: one control plane node and two workers."},
        {"cmd": "kind get clusters", "what": "List the kind clusters on this computer."},
        {"cmd": "kubectl config current-context", "what": "Show the cluster that `kubectl` talks to now."},
        {"cmd": "kubectl cluster-info", "what": "Show the address of the API server."},
        {"cmd": "kubectl get nodes -o wide", "what": "List the nodes with their state, version and address."},
        {"cmd": "kubectl get pods -o wide", "what": "List your Pods, with the node of each one."},
        {"cmd": "kubectl get pods -n kube-system -o wide", "what": "List the Pods of Kubernetes itself."},
        {"cmd": "docker exec devops-worker crictl ps", "what": "List the containers that containerd runs on one node."},
        {"cmd": "kubectl get events --sort-by=.metadata.creationTimestamp", "what": "List what occurred, the oldest line first."},
        {"cmd": "kubectl api-resources", "what": "List each kind of object that this cluster knows."},
        {"cmd": "kind delete cluster --name devops", "what": "Remove the cluster and its containers."}],
    "explain_back": {
        "prompt": "A teammate says: \"The deployment is done, because `kubectl apply` printed `created`.\" Explain what `created` means, and what must occur after it.",
        "answer": "`created` means that the API server checked the object and stored it in etcd. At that moment no container runs. A controller makes the Pods, the scheduler gives each Pod a node, and the kubelet of that node gets the image and starts the container. Look at `kubectl get pods`: the deployment is done when each Pod is ready."},
    "interview": [
        {"q": "What occurs when you run `kubectl apply` for a Deployment?",
         "a": "`kubectl` sends the object to the API server. The API server checks who I am and what I can do, and stores the object in etcd. The Deployment controller makes a ReplicaSet, and the ReplicaSet controller makes the Pods. The scheduler gives each Pod a node. The kubelet on that node tells the container runtime to get the image and to start the container. No part calls a different part directly: each one watches the API server."},
        {"q": "What is the difference between Docker and Kubernetes?",
         "a": "Docker makes images and runs containers on one computer. Kubernetes runs containers from finished images on many computers, and keeps the number of copies that you write down. It does not make images, and its nodes do not need Docker: a container runtime such as `containerd` starts the containers. The two use the same form of image."},
        {"q": "What is the difference between the control plane and the worker nodes?",
         "a": "The control plane stores the state and makes the decisions. The worker nodes run the apps. If the control plane stops, the apps continue, but nothing gets a repair and no change is possible. In EKS, AKS and GKE, the cloud runs the control plane."},
        {"q": "What does declarative mean, and why does it help?",
         "a": "You write the result, not the steps. Controllers compare the result with the facts again and again, so the cluster repairs itself. You can apply the same file two times and get the same result. The file is in Git, so a teammate can review each change."}],
    "deeper": {"minutes": 8, "body": """How does the scheduler learn about a new Pod, when nobody calls it?

It keeps a watch. A part asks the API server for a list of objects and keeps the request open. The API server then sends each change through it. The scheduler watches the Pods with no node. Each kubelet watches the Pods of its own node.

A controller acts on the state of now, not on a list of old messages. If a controller stops and starts again, it reads the full list and continues. No message is lost, because the state is in etcd.

Two fields in `metadata` come back in later work:

- `resourceVersion` changes with each write. If two programs change one object at the same time, the second one gets a conflict error. It must read the object again.
- `ownerReferences` points from a Pod to its ReplicaSet. If you delete the owner, a cleanup controller deletes the things that it owns.

A cluster for a real product has more than one control plane node, usually three. etcd continues while more than half of its members agree. So three members can lose one.

kind builds a cluster in these steps:

1. It starts one Docker container for each node, from the image `kindest/node`.
2. In each container, systemd starts containerd and the kubelet.
3. kind runs `kubeadm`. The control plane parts start from files on the disk of the node. For this reason, you can stop one with `mv`.
4. It installs the network plugin and a small program for storage.
5. It writes the address of the cluster in `~/.kube/config`.

Since Kubernetes 1.35, the kubelet does not start on a Linux host that uses cgroup version 1, unless you change its settings. `docker info | grep -i cgroup` shows your version.

Google built Kubernetes from its experience with an internal system, Borg, and made it open source in 2014. The Cloud Native Computing Foundation looks after it today."""},
    "sources": [
        {"title": "Kubernetes: the components of a cluster", "url": K + "concepts/overview/components/"},
        {"title": "Kubernetes: controllers", "url": K + "concepts/architecture/controller/"},
        {"title": "Kubernetes: nodes, and the time until a node counts as lost", "url": K + "concepts/architecture/nodes/"},
        {"title": "kind: quick start", "url": "https://kind.sigs.k8s.io/docs/user/quick-start/"},
        {"title": "Kubernetes: large-scale cluster management at Google with Borg", "url": "https://research.google/pubs/large-scale-cluster-management-at-google-with-borg/"}],
}


try:
    L["stage"] = json.loads((ROOT / "content/stage/d38.stage.json").read_text())
except FileNotFoundError:
    print("no stage yet")

out = ROOT / "content/lessons/d38.json"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
