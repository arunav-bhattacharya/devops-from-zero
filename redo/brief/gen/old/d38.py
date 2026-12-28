"""Lesson d38, format 2 (see brief/LESSON2.md). Run: python3 brief/gen/d38.py

Each number in this lesson comes from a run on the test Mac (Apple M2 Max, 12 cores, macOS 27, Docker 29.5.3 with 7.75 GiB,
kind 0.33.0, Kubernetes 1.37.0). The scripts and the logs of the runs are in brief/runs/d38/. The text obeys ASD-STE100.
"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "brief/gen"))
from fig2 import Svg, bars, compare, figure, flow, iso, sequence

# ------------------------------------------------------------------ part 1: why
S0 = """One command starts a program one time. It does not look at the program again.

Run `docker run -d nginx:1.28`, and Docker starts one container. A container is a program that is packed with all that it needs. On the test Mac, we stopped such a container with `docker kill` and waited 5 seconds. `docker ps -a` showed `Exited (137)`. No program started the container again.

You can add a rule to the command: `--restart always`. Docker then starts a dead container again, on the same computer. The lesson on Docker Compose uses this rule. It is not sufficient when the full computer stops.

Now count a real product. Take 40 small apps, with 3 copies of each. That is 120 copies, on perhaps 20 servers. A person must answer these questions day and night:

1. Which server has room for this copy?
2. A copy is gone at 3 in the morning. Who starts a new one?
3. A server is dead. Who starts its copies on a different server?
4. The number of users doubles. Who adds copies?
5. The copies move. How does one app find a different app?

**Kubernetes** answers these questions. It is a free, open-source system that runs containers on a group of machines. The group is a cluster. People also write K8s: a K, then 8 letters, then an s.

Next action: run the box below, and see that nobody starts the container again."""

# ------------------------------------------------------------------ part 2: the loop
S1 = """Write the result that you want, and Kubernetes keeps it true. You do not write the steps.

The result is your desired state, for example "3 copies of this app". Kubernetes stores it as an object: a record with a name. The copies that run now are the actual state. A small program, a controller, compares the two in a loop:

1. Read the desired state.
2. Read the actual state.
3. If the two are different, make one change that brings them nearer.
4. Start again at step 1.

You can see the two states in each object. The field `spec` has your result, and Kubernetes writes the field `status`. On the test Mac, the object `web` had these values:

```text
spec.replicas=3 status.readyReplicas=3
```

Then we deleted one copy by hand, three times. After each delete, 3 copies were ready again in 0.9 s, 0.6 s and 0.9 s. We wrote no script for this case. The loop saw "3 wanted, 2 here", and it made a new copy.

This has an effect that surprises many people: Kubernetes also reverses a change that you make by hand. If you delete a copy because you do not want it, the loop makes a new one. Change the desired state, and the loop follows.

**Change the result in the object, not the copy.**

Next action: make the cluster in the box below, and delete one copy."""

# ------------------------------------------------------------------ part 3: the control plane
S2 = """Four programs make the decisions, and together they are the control plane. Only one of them is a door: the API server. Each command and each other part goes through it.

- API server (`kube-apiserver`): it checks each request, stores the object and answers.
- etcd: the database behind the API server. No other part talks to it.
- Scheduler (`kube-scheduler`): it picks a machine for each new copy.
- Controller manager (`kube-controller-manager`): it runs the loops, for example the loop that keeps 3 copies.

These parts do not call each other. Each one reads objects from the API server and writes objects back. It also keeps a watch: one open request, and the API server sends each change through it. So a part can stop, start again, read the present state and continue.

What does each part do for you? Stop it, and look. We did this on the test Mac, one part at a time:

| We stopped | We did | We saw |
|---|---|---|
| Scheduler | asked for a fourth copy | The copy stayed `Pending`, with no machine |
| Controller manager | deleted 2 of 4 copies | 2 copies stayed, and nobody made new ones |
| API server | ran `kubectl get pods` | `Unable to connect to the server` |
| API server | called the app 5 times | The app answered 5 times with code 200 |

The last line is the important one: when the control plane stops, your app continues. You lose the repair and the control, not the service.

One result surprised us. With the controller manager stopped, `kubectl get deployment` still printed `4/4`, and only 2 copies ran. The controller writes that number, so the number was old.

A cluster in a cloud has one more part, the cloud controller manager. It asks the cloud for things such as a load balancer.

Next action: stop the scheduler in the box below, and find the copy with no machine."""

# ------------------------------------------------------------------ part 4: the node
S3 = """Each machine of the cluster runs its own copies. Kubernetes calls the machine a node, and it calls a copy a Pod. A Pod holds one container, or some containers that belong together, and it has its own IP address.

Three programs work on each node:

- kubelet: it watches the API server for Pods with the name of its node. It starts them, looks after them and reports.
- Container runtime, usually containerd: it gets the image and starts the container. The kubelet gives it the orders.
- kube-proxy: it writes the network rules, so that a request gets to a correct Pod.

An image is the packed file that a container starts from. Your Docker images work here without a change, because containerd and Docker use the same image format.

Who repairs what? There are two cases:

1. The program in a Pod stops. The kubelet starts it again, in the same Pod, on the same node.
2. The full Pod is gone. The kubelet does nothing. A controller makes a new Pod, and the scheduler picks a node.

We tested case 1. We stopped the container of one Pod on the node `devops-worker2`. After 1.0 s it ran again. The Pod kept its name, and the column `RESTARTS` changed from 0 to 1.

Two helpers run as normal Pods. CoreDNS changes a name into an address. The network plugin gives each Pod its address. kind uses a small plugin with the name kindnet.

One setting of the machine can stop a node before it starts. Since Kubernetes 1.35, the kubelet does not start on a Linux host that uses cgroup version 1, unless you change its settings. Docker Desktop on the test Mac uses version 2.

Next action: stop one container in the box below, and look at the column `RESTARTS`."""

# ------------------------------------------------------------------ part 5: one apply
S4 = """`created` means that your request is stored. It does not mean that a copy runs.

We asked for three copies of nginx with one command, and we looked immediately:

```text
$ kubectl create deployment web --image=nginx:1.28 --replicas=3
deployment.apps/web created
$ kubectl get pods
NAME                   READY   STATUS              RESTARTS   AGE
web-6f9bcdc979-csdzh   0/1     ContainerCreating   0          0s
web-6f9bcdc979-n4pwl   0/1     ContainerCreating   0          0s
web-6f9bcdc979-pvgjf   0/1     ContainerCreating   0          0s
```

All three copies were ready after 6.0 s. The nodes needed most of this time to get the image, which has 61 MB.

A Deployment is an object that keeps a number of equal Pods. Follow it from the command to the container:

1. `kubectl` reads the address of the cluster from `~/.kube/config`. It sends the object to the API server.
2. The API server checks who you are and what you can do. It stores the object in etcd, and it answers `created`.
3. The Deployment controller sees a new Deployment, and it makes a ReplicaSet. The ReplicaSet controller makes three Pods. They have no node.
4. The scheduler sees three Pods with no node. It removes the nodes with no room, gives the others a score, and writes a node in each Pod.
5. The kubelet of that node sees its Pod. containerd gets the image and starts the container. The kubelet reports the state to the API server.

You usually send a file and not a long command. The file is a manifest, in the format YAML, and the command is `kubectl apply -f app.yaml`. The path is the same.

If one step cannot occur, the path stops there. A Pod that fits on no node stays `Pending`, and its events tell you why.

Next action: read the path of your own Deployment in the events of the box below."""

# ------------------------------------------------------------------ part 6: a node dies
S5 = """When a machine stops, Kubernetes waits first and then replaces the copies. Know this time before you need it.

We stopped the node `devops-worker` with `docker stop`. Two of the three copies ran on it. This is the clock of that run:

| Time after the stop | We saw |
|---|---|
| @NR s | The node was `NotReady`, and the Deployment showed `1/3` |
| @TM s | The two old Pods were marked `Terminating`, and two new Pods started |
| @RD s | Three copies were ready, all on `devops-worker2` |

Why does Kubernetes wait almost 6 minutes? A node that sends no report is not always dead. Perhaps only its network is slow, and its copies still answer your users. So each Pod gets a rule: stay on an unreachable node for 300 seconds. You can read the rule in the Pod, under `tolerations`, and you can change it.

During the first @NR s, `kubectl get pods` was wrong. It showed three Pods with the state `Running`, and two of them were on a dead machine. The kubelet writes the state of a Pod, and that kubelet was dead too. Look at the nodes also, not only at the Pods.

What did a user see? One copy still ran on the other node, so the app was up. With three copies on one node, the app is down until the new copies are ready. More copies on more nodes make this time safe.

The new copies stayed on `devops-worker2` after the old node came back. Kubernetes does not move a healthy Pod only to make the numbers equal.

Next action: stop one node in the box below. Do a different task for 6 minutes, and then look again."""

# ------------------------------------------------------------------ part 7: rent, or skip
S6 = """For a real product, rent the control plane, or do not use Kubernetes. To run etcd and to update a cluster by hand is a job of its own.

The three large clouds sell a managed cluster. They run the control plane, and you run your apps on the nodes:

| Service | Cloud | The cloud also runs the nodes |
|---|---|---|
| EKS | Amazon Web Services | EKS Auto Mode |
| AKS | Microsoft Azure | AKS Automatic |
| GKE | Google Cloud | GKE Autopilot |

A person must still learn Kubernetes, update it and keep it safe. Do not use it when one of these lines is true:

- You run one app or a small number of apps, and the traffic is constant.
- Nobody in the team has the time to own the cluster.
- A simpler service is sufficient. A PaaS (platform as a service) takes your code. A serverless container service takes one container. The two hide the servers from you.

One question helps: who updates the cluster next spring? If you have no name, start with something simpler.

For practice, use kind: Kubernetes in Docker. Each node is a Docker container with its own kubelet and containerd, so you get a real control plane. On the test Mac, a cluster with three nodes was there in 34 s, after the download of its image. The three nodes used 1.0 GiB of memory.

kind has two limits that you meet soon. It has no load balancer of a cloud, so a Service with the type `LoadBalancer` waits for an address. A Service is one fixed address for a group of Pods. Its nodes are inside the virtual machine of Docker Desktop, so you cannot open their addresses from your Mac. The file `kind-config.yaml` connects port 8081 of your Mac to port 30080 of the cluster for this reason.

Next action: write one sentence for an app that you know. Does it need Kubernetes, and why?"""


K = "https://kubernetes.io/docs/"
NODELOSS = json.loads((ROOT / "brief/runs/d38/nodeloss.json").read_text())   # seconds after the stop; d38_fig.py reads the same file
for _k, _v in NODELOSS.items():
    S5 = S5.replace("@" + _k, str(_v))


def step(title, minutes, steps, expect, src=None, run=None, name=None):
    t = {"title": title, "minutes": minutes, "steps": steps, "expect": expect}
    if src:
        t["code"] = {"lang": "bash", "title": name or "Terminal", "src": src}
    return t


T0 = step("Stop a container, and wait", 3,
    ["Open Docker Desktop. Run the first two lines of the box: the first starts a container, and the second stops it.",
     "Count to five, and run the third line. Look at the column `STATUS`.",
     "Run the last line. It removes the container."],
    "The status is `Exited (137)`, and it stays so. Docker did its job one time.",
    "docker run -d --name web1 nginx:1.28\ndocker kill web1\ndocker ps -a --filter name=web1\ndocker rm web1")
T1 = step("Delete a copy, and count", 5,
    ["Open the folder `labs/hello-devops`. Run the first line of the box: it makes a cluster with three nodes.",
     "Run the second line. Then run the third line again and again, until you see three Pods with `1/1`.",
     "Delete one Pod: put the name of your Pod in the fourth line.",
     "Run the last line immediately, and look at the names and the ages."],
    "Three Pods again. One has a new name and an age of some seconds. On the test Mac, three copies were ready again in less than 1 second. The first line needs some minutes if Docker must get the image of the node.",
    "kind create cluster --name devops --config kind-config.yaml\nkubectl create deployment web --image=nginx:1.28 --replicas=3\nkubectl get pods\nkubectl delete pod web-6f9bcdc979-csdzh\nkubectl get pods")
T2 = step("Stop the scheduler", 4,
    ["Run the first line of the box. It moves the file of the scheduler away, and the scheduler stops.",
     "Run the next two lines. Find the Pod that has no node.",
     "Run the last line. It puts the file back. After some seconds, look at the Pods again."],
    "The fourth Pod is `Pending`, and its column `NODE` is `<none>`. When the scheduler is back, the Pod gets a node. On the test Mac, that took 1.5 s.",
    "docker exec devops-control-plane mv /etc/kubernetes/manifests/kube-scheduler.yaml /root/\nkubectl scale deployment web --replicas=4\nkubectl get pods -o wide\ndocker exec devops-control-plane mv /root/kube-scheduler.yaml /etc/kubernetes/manifests/")
T3 = step("Stop one container in a Pod", 4,
    ["Run the first line of the box. Choose a Pod on the node `devops-worker2`, and write down its name.",
     "Run the second line. Find the line of your Pod, and copy the ID at its start.",
     "Put that ID in the third line, and run it.",
     "Run the last line, and look at the column `RESTARTS`."],
    "The Pod has the same name, and `RESTARTS` is 1. On the test Mac, the container ran again after 1.0 s.",
    "kubectl get pods -o wide\ndocker exec devops-worker2 crictl ps --name nginx\ndocker exec devops-worker2 crictl stop 3f1c0a5be2d47\nkubectl get pods")
T4 = step("Read who did what", 3,
    ["Run the first line of the box. It makes a second Deployment with one copy.",
     "Run the second line. Read the last six lines from the top to the bottom.",
     "For each line, say which program wrote it.",
     "Run the last line. It removes the second Deployment."],
    "You see `ScalingReplicaSet`, `SuccessfulCreate`, `Scheduled`, `Pulled`, `Created` and `Started`. Two lines of the same second can change places.",
    "kubectl create deployment hello --image=nginx:1.28\nkubectl get events --sort-by=.metadata.creationTimestamp -o custom-columns=FROM:.reportingComponent,REASON:.reason,MESSAGE:.message\nkubectl delete deployment hello")
T5 = step("Stop a node", 5,
    ["Run the first line of the box, and look at the clock.",
     "Wait 1 minute, and run the next two lines. Compare the state of the node with the state of its Pods.",
     "Come back 6 minutes after the stop, and run the third line again.",
     "Run the last line. It starts the node again."],
    "After 1 minute, the node is `NotReady`, and its Pods still show `Running`. After 6 minutes, the new Pods run on the other node.",
    "docker stop devops-worker\nkubectl get nodes\nkubectl get pods -o wide\ndocker start devops-worker")
T6 = step("See one limit of kind", 3,
    ["Run the first two lines of the box. They ask for a Service with the type `LoadBalancer`.",
     "Look at the column `EXTERNAL-IP`.",
     "Run the last line. It removes the Service."],
    "The column shows `<pending>`, and it stays so. A cluster in a cloud gets an address here.",
    "kubectl expose deployment web --port=80 --type=LoadBalancer\nkubectl get service web\nkubectl delete service web")

from d38_fig import F0, F1, F2, F3, F4, F5   # the drawings of the parts

SECTIONS = [
    {"h": "One command acts only one time", "body": S0, "figure": F0, "try": T0,
     "refs": [{"title": "Docker: start containers automatically", "url": "https://docs.docker.com/engine/containers/start-containers-automatically/", "kind": "docs"}]},
    {"h": "Say the result, and a loop keeps it", "body": S1, "figure": F1, "try": T1,
     "refs": [{"title": "Kubernetes: controllers", "url": K + "concepts/architecture/controller/", "kind": "docs"}]},
    {"h": "Four programs make the decisions", "body": S2, "figure": F2, "try": T2,
     "refs": [{"title": "Kubernetes: the components of a cluster", "url": K + "concepts/overview/components/", "kind": "docs"}]},
    {"h": "Each node runs its own copies", "body": S3, "figure": F3, "try": T3,
     "refs": [{"title": "Kubernetes: container runtimes and cgroup version 2", "url": K + "concepts/architecture/cgroups/", "kind": "docs"}]},
    {"h": "Follow one request to a container", "body": S4, "figure": F4, "try": T4,
     "refs": [{"title": "Kubernetes: Deployments", "url": K + "concepts/workloads/controllers/deployment/", "kind": "docs"}]},
    {"h": "A dead machine: wait, then replace", "body": S5, "figure": F5, "try": T5,
     "refs": [{"title": "Kubernetes: taints, tolerations and the 300 seconds", "url": K + "concepts/scheduling-eviction/taint-and-toleration/", "kind": "docs"}]},
    {"h": "Rent it, try it, or do not use it", "body": S6, "try": T6,
     "no_figure": "The part gives four items with the same properties (the services of the clouds) and a list of reasons. A table and a list say that; a drawing has no relation to show.",
     "refs": [{"title": "Amazon EKS Auto Mode", "url": "https://docs.aws.amazon.com/eks/latest/userguide/automode.html", "kind": "docs"},
              {"title": "Azure AKS Automatic", "url": "https://learn.microsoft.com/en-us/azure/aks/intro-aks-automatic", "kind": "docs"},
              {"title": "Google GKE Autopilot", "url": "https://cloud.google.com/kubernetes-engine/docs/concepts/autopilot-overview", "kind": "docs"}]},
]

L = {
    "id": "d38", "format": 2, "title": "Why Kubernetes", "minutes": 80,
    "goal": "By the end, you can say what each part of a Kubernetes cluster does. You can follow one request from your terminal to a container that runs, and you can say who repairs what.",
    "before": [
        {"id": "d17", "idea": "A container is a program that is packed with all that it needs, and `docker run` starts one."},
        {"id": "d21", "idea": "Docker Compose starts some containers together, on one computer."},
        {"id": "d33", "idea": "Terraform compares your files with the facts, but only when you run it."}],
    "warmup": {
        "q": "A cluster runs three copies of an app. The machine with two of the copies stops. No person does anything. When do three copies run again?",
        "options": ["After about 1 second", "After about 45 seconds", "After almost 6 minutes", "Only after a person starts the machine again"],
        "answer": 2,
        "why": f"On the test Mac, three copies were ready again after {NODELOSS['RD']} seconds. Kubernetes saw the dead machine after {NODELOSS['NR']} seconds. Then it waited 5 minutes, because a machine that is silent can come back. The part \"A dead machine\" shows the clock."},
    "sections": SECTIONS,
    "analogy": "A town needs three ambulances ready at each hour of the night. Grace writes the plan on a board: three ready. Each station writes its count on the same board. The planner compares the two, and an order card goes up when one is missing. The dispatcher writes a station on the card, and that station makes the ambulance ready. The picture breaks at repair: a garage repairs a broken ambulance, but Kubernetes throws a broken copy away and starts a new one.",
    "in_your_world": "Your team meets this idea at the first alarm at night. With one command for each app, a person gets up and starts the copy again. With Kubernetes, the copy is back before the alarm, and the person reads about it in the morning. The same loop also runs in Argo CD: it compares the cluster with your Git repository.",
    "mistake": "The usual mistake is to repair the copy and not the plan. A person deletes a Pod to get one copy less, and a new Pod comes immediately. A person changes a setting inside a container, and the setting is gone after the next restart. Change the object: `kubectl scale`, or the file and `kubectl apply`. The loop then does the work.",
    "compare": {
        "title": "Who acts when something goes wrong?",
        "head": ["What occurs", "`docker run`", "Docker Compose", "Kubernetes"],
        "rows": [["The program in a container stops", "Nobody, or Docker with `--restart`", "Docker, with `restart: always`", "The kubelet"],
                 ["A person deletes the container", "Nobody", "Nobody, until you run `up` again", "A controller makes a new Pod"],
                 ["The full computer stops", "Nobody", "Nobody", "A controller, on a different node"],
                 ["You want five copies", "You run five commands", "You run one command, on one computer", "You change one number, on all nodes"]],
        "note": "Compose is good for your laptop and for one server. Kubernetes starts to pay when you have more than one server and more than one team."},
    "worked": {
        "title": "Be the controller for one minute",
        "steps": [
            {"say": "You are the loop. You read two numbers and you act on the difference. The plan says 3, and 3 Pods are ready. The difference is 0, so you do nothing.",
             "code": "$ kubectl get deployment web\nNAME   READY   UP-TO-DATE   AVAILABLE\nweb    3/3     3            3", "lang": "text"},
            {"say": "A person deletes one Pod. The plan says 3, and you count 2. The difference is 1, so you make 1 Pod. You do not ask who deleted it, or why."},
            {"say": "A person changes the plan to 5. You count 3. The difference is 2, so you make 2 Pods.",
             "code": "$ kubectl scale deployment web --replicas=5\ndeployment.apps/web scaled", "lang": "text"},
            {"say": "A person changes the plan to 2. You count 5. The difference is 3 the other way, so you delete 3 Pods. The same loop does the two directions."},
            {"say": "You stop for ten minutes, and in this time 1 Pod dies. When you start again, you read the plan and the count of now. The difference is 1, so you make 1 Pod. You lost no message, because you act on the state and not on the news."}]},
    "lab": {
        "title": "Break the cluster, and write who repairs it", "minutes": 15,
        "files": ["labs/hello-devops/kind-config.yaml"],
        "run": "kind create cluster --name devops --config kind-config.yaml",
        "steps": ["Use the cluster of the first boxes, or make it with the command above. Set the plan to four copies: `kubectl scale deployment web --replicas=4`.",
                  "Stop the controller manager. Use the command from the box \"Stop the scheduler\", with the file `kube-controller-manager.yaml`.",
                  "Delete two Pods. Write what `kubectl get pods` shows, and what `kubectl get deployment web` shows.",
                  "Put the file back. Write the number of seconds until four copies are ready.",
                  "Write one sentence for each of three cases: a container stops, a Pod is gone, a node is dead. Say who repairs it."],
        "hints": ["The two commands show different numbers. Read the part \"Four programs make the decisions\" to find out which one is old.",
                  "The controller manager needs some seconds to start again. On the test Mac, four copies were ready after 18.7 s.",
                  "When you do not need the cluster, remove it: `kind delete cluster --name devops`."],
        "done_when": "You can say which program repairs each of the three cases, and which number on the screen was old."},
    "drill": {
        "title": "Write the path of one request", "minutes": 5,
        "prompt": "Close this page. Write five lines, one for each step from `kubectl apply` to a container that runs. Name the program that acts in each line. Then compare your lines with the answer.",
        "answer": {"lang": "text", "src": "1. kubectl sends the object to the API server.\n2. The API server checks it, stores it in etcd, and answers.\n3. The Deployment controller makes a ReplicaSet, and the ReplicaSet controller makes the Pods.\n4. The scheduler writes a node in each Pod.\n5. The kubelet of that node gets the image, starts the container and reports."}},
    "recap": ["One command acts one time, and nobody looks at the program after it.",
              "You store the desired state, and controllers compare it with the actual state again and again.",
              "The API server is the only door. The app continues when the control plane stops.",
              "The kubelet starts a stopped container again in the same Pod. A controller replaces a Pod that is gone.",
              "`created` means stored. A controller, the scheduler and the kubelet do the work after it.",
              f"A dead node is `NotReady` after {NODELOSS['NR']} seconds, and its copies come back after almost 6 minutes."],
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

Google built Kubernetes from its experience with an internal system, Borg, and made it open source in 2014. The Cloud Native Computing Foundation looks after it today."""},
    "sources": [
        {"title": "Kubernetes: the components of a cluster", "url": K + "concepts/overview/components/"},
        {"title": "Kubernetes: controllers", "url": K + "concepts/architecture/controller/"},
        {"title": "Kubernetes: nodes, and the time until a node counts as lost", "url": K + "concepts/architecture/nodes/"},
        {"title": "kind: quick start", "url": "https://kind.sigs.k8s.io/docs/user/quick-start/"},
        {"title": "Kubernetes: large-scale cluster management at Google with Borg", "url": "https://research.google/pubs/large-scale-cluster-management-at-google-with-borg/"}],
}

try:
    from d38_stage import STAGE
    L["stage"] = STAGE
except ImportError:
    print("no stage yet")

out = ROOT / "content/lessons/d38.json"
out.write_text(json.dumps(L, indent=1, ensure_ascii=False) + "\n")
print("wrote", out.relative_to(ROOT))
