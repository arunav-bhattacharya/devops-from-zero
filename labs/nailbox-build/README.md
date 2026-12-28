# Nailbox: the build

A small copy of the online shop Nailbox, to learn how Docker builds an image. The page `page.html` has one wrong word, and you correct it in the lesson.

| File | What it is |
|---|---|
| `app.py` | The app. It sends `page.html` to each visitor |
| `requirements.txt` | The libraries of the shop: for photos, for invoices and for payments. The start page does not use them. They are here because a real shop has them, and because they make the build slow |
| `Dockerfile.slow` | The first order of the steps: all files, then the libraries |
| `Dockerfile` | The good order: the list of libraries, the libraries, then all files |
| `Dockerfile.task` | For the task of the lesson: a slow Dockerfile that you correct |

```bash
docker build -f Dockerfile.slow -t nailbox:slow .     # slow after each change of a file
docker build -t nailbox:1.0 .                         # fast after a change of the page
docker run -d --name nailbox -p 8000:8000 nailbox:1.0
curl localhost:8000
docker rm -f nailbox
```

In the lesson you also write a `.dockerignore` file. It is not in this folder, so that you see the difference.
