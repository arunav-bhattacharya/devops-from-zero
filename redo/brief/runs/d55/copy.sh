# copy.sh TARGET: a copy of the lab with the names and ports of this lesson (the computer is shared)
rm -rf "$1"; mkdir -p "$1"; cp labs/train-tickets/{app.py,Dockerfile,.dockerignore,compose.yaml,fluent-bit.yaml,double-payments.json} "$1"/
sed -i '' -e 's/^name: train/name: dfz-d55-train/' -e 's/image: tickets/image: dfz-d55-tickets/' -e 's/127.0.0.1:8000:/127.0.0.1:20550:/' -e 's/127.0.0.1:9200:/127.0.0.1:20551:/' \
  -e 's/127.0.0.1:5601:/127.0.0.1:20552:/' -e 's/127.0.0.1:24224/127.0.0.1:20553/' "$1"/compose.yaml
