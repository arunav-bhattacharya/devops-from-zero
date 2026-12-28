# The reader app of Bookshop

A small app that shows the first page of an e-book. The lesson "Your first Pod" uses it, and the lessons after it use it again.

The app waits five seconds, as an app with a slow start does. Then it reads the setting `LIBRARY_HOST`. If the setting is not there, the app prints one line and stops with exit code 1. The library itself is not a part of this lab, and the app does not call it.

| File | What it is |
|---|---|
| `reader.py` | The app. It uses only the standard library of Python |
| `Dockerfile` | The image `reader:1.0` |
| `reader-wrong.yaml` | The Pod of the story: one setting has a wrong name |
| `reader.yaml` | The same Pod with the correct name |
| `reader-helpers.yaml` | A Pod with an init container and a sidecar |
| `task.yaml` | The Pod of the task, with two faults |

Start:

1. Make the cluster: `kind create cluster --name bookshop --wait 90s`
2. Make the image: `docker build -t reader:1.0 .`
3. Copy the image into the cluster: `kind load docker-image reader:1.0 --name bookshop`
4. Start the Pod: `kubectl apply -f reader.yaml`
5. Open a way to it: `kubectl port-forward pod/reader 8000:8000`, and open `localhost:8000`

Remove all of it: `kind delete cluster --name bookshop`
