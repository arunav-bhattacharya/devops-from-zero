# Cloudbird: a Java app in a container

Cloudbird is the booking app of a small airline. It shows the price of a flight, and it draws a boarding pass. This folder is the practice for the lesson "Java in a container: fast builds and a memory limit". It starts with a fault: the heap can grow to 1 GB, and the container can use only 512 MB.

You need Docker. For the box about the Gradle cache, you also need Java 21 or newer.

```bash
docker build -t cloudbird:2.0 .
docker run -d --name cloudbird -m 512m --memory-swap 512m \
    -p 8080:8080 cloudbird:2.0
./load.sh 300
docker inspect -f '{{.State.ExitCode}} {{.State.OOMKilled}}' cloudbird
docker rm -f cloudbird
```

Before you start the load, open http://localhost:8080/pass. You see the boarding pass of Frank. After the load, the last answer is `137 true`: Linux stopped the app at its memory limit.

| File | What it is |
|---|---|
| `app/` | The app. `BoardingPass.java` draws a picture of about 8 MB for each pass |
| `Dockerfile` | The old file, with one stage and `-Xmx1g` |
| `steps/Dockerfile` | The new file, with two stages, a cache folder and `-XX:MaxRAMPercentage=75` |
| `steps/gradle.properties` | One line that turns on the build cache of Gradle |
| `load.sh` | Asks for many passes, eight at the same time, and counts the answers |

The square on the pass is only a pattern. No gate can read it. If port 8080 is in use, choose a different one, and tell the script: `CLOUDBIRD=http://localhost:8081 ./load.sh 300`.

To start again, remove the images: `docker rmi cloudbird:2.0 cloudbird:2.1`.
