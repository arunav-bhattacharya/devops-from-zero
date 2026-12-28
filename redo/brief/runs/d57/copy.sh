# copy.sh TARGET: a copy of the lab with the names and ports of this lesson (the computer is shared)
rm -rf "$1"; mkdir -p "$1"; cp labs/train-tickets/tracing/{*,.dockerignore} "$1"/
sed -i '' -e 's/^name: train/name: dfz-d57-train/' -e 's/image: tickets-tracing/image: dfz-d57-tickets-tracing/' -e 's/127.0.0.1:8000:/127.0.0.1:20570:/' \
  -e 's/127.0.0.1:16686:/127.0.0.1:20571:/' -e 's/^    build: \.$/    build: {context: ., labels: {dfz: d57}}/' "$1"/compose.yaml
