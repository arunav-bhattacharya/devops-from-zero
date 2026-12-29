# Clinic Booking: a cluster that follows Git

The lab of the lesson "GitOps with Argo CD". A small booking page asks a calendar for a free time. The address of the calendar in Git is wrong. You repair it by hand, lose the repair, and then let Argo CD keep the cluster equal to Git.

You need Docker Desktop, `kind`, `kubectl`, `git` and `argocd` (`brew install kind kubectl argocd`). Argo CD needs about 2 GB of memory in Docker and some hundred MB for its images. You need no account.

| File | What it is |
|---|---|
| `clinic.py`, `times.py`, `book.py` | The booking page, the calendar, and one booking as a test |
| `Dockerfile` | All three in one image. The number of the version comes from `--build-arg VERSION=1.3` |
| `calendar.yaml` | The calendar with its new address, and the namespace `clinic`. Another team looks after it |
| `git-server/` | A small Git server with one empty repository, `booking.git`. It stands in for GitHub |
| `booking/` | The content of the repository. Copy it to `~/clinic/booking` |
| `booking/k8s/` | The three files of the page. `configmap.yaml` has the old address |
| `booking/application.yaml` | What Argo CD must follow, and where it must put it |
| `booking/steps/` | The next states of the files: `friday`, `heal`, `repair`, `prune`, `wrong-name` |
| `task/` | The Application of the calendar, with one wrong word |

The commands are on the page of the lesson. In short:

```bash
mkdir ~/clinic && cp -R booking ~/clinic
kind create cluster --name clinic --wait 90s
docker build -t clinic:1.3 --build-arg VERSION=1.3 .
docker build -t clinic-git:1 git-server
kind load docker-image clinic:1.3 --name clinic
kubectl apply -f calendar.yaml
kubectl create namespace argocd
kubectl apply -n argocd --server-side -f https://raw.githubusercontent.com/argoproj/argo-cd/v3.6.7/manifests/install.yaml
kubectl wait -n argocd deployment --all --for=condition=Available --timeout=600s
docker run -d --name clinic-git --network kind -p 8047:8000 clinic-git:1
cd ~/clinic/booking
git init -b main
git add .
git commit -m "Booking page 1.3"
git remote add origin http://localhost:8047/booking.git
git push -u origin main
kubectl apply -n argocd -f application.yaml
```

The Git server has two addresses: `http://localhost:8047/booking.git` from your terminal, and `http://clinic-git:8000/booking.git` from the cluster.

**The Git server is only for this lab.** Each person who reaches it can write to it, and its content is lost when you remove the container.

## A webhook

The Git server can send a message to Argo CD after each push. Give it the address in the variable `HOOK`:

```bash
kubectl patch service -n argocd argocd-server --type merge -p '{"spec":{"type":"NodePort"}}'
kubectl get service -n argocd argocd-server
docker run -d --name clinic-git --network kind -p 8047:8000 \
  -e HOOK=https://clinic-control-plane:PORT/api/webhook clinic-git:1
```

`PORT` is the number behind `443:` in the output of the second command. Remove the old container `clinic-git` first, and push your repository again.

## Clean up

```bash
kind delete cluster --name clinic
docker rm -f clinic-git
rm -rf ~/clinic/booking
```
