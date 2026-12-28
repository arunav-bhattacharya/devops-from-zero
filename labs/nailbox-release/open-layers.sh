#!/usr/bin/env bash
# open-layers.sh IMAGE FILE: saves an image, and looks for FILE in each of its layers.
# The layers stay in the folder "layers": 1.tar is the lowest one.
set -euo pipefail
image=$1 file=$2 n=0 found=0
rm -rf layers && mkdir layers
docker save "$image" | tar -x -C layers
for layer in $(jq -r '.[0].Layers[]' layers/manifest.json); do
  n=$((n + 1))
  cp "layers/$layer" "layers/$n.tar"
  # .wh.FILE is the mark for "FILE is deleted"
  for hit in $(tar -tf "layers/$n.tar" | grep -E "(^|/)(\.wh\.)?$file\$" || true); do
    echo "layer $n: $hit"
    found=1
  done
done
[ $found = 1 ] || echo "$n layers, and no $file"
