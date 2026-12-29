#!/bin/bash
# filmsheet.sh OUT id...: 12 frames of each finished film (from its pieces in build/films) on one picture, OUT/sheet-<id>.jpg. A last look at the real file, after the render.
cd "$(dirname "$0")/../.." || exit 2; S=${1:?folder}; shift; mkdir -p "$S"
one(){ local i=$1 U D k t; U="concat:$(ls build/films/video/story/"$i"-concept.mp4.p* | paste -sd'|' -)"; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$U"); mkdir -p "$S/$i"
  for k in 1 2 3 4 5 6 7 8 9 10 11 12; do t=$(python3 -c "print($D*($k-0.45)/12)"); nice -n 10 ffmpeg -v error -y -ss "$t" -i "$U" -frames:v 1 -vf scale=640:-1 "$S/$i/$(printf %02d $k).jpg"; done
  nice -n 10 ffmpeg -v error -y -pattern_type glob -i "$S/$i/??.jpg" -vf tile=3x4:padding=6:color=gray -frames:v 1 "$S/sheet-$i.jpg"
  echo "$i ${D%.*} s  $(grep -h "words heard" build/filmq/$i.render.log | tail -1 | cut -c1-40)"; }
while [ $# -gt 0 ]; do for i in "${@:1:4}"; do one "$i" & done; wait; shift $(( $# < 4 ? $# : 4 )); done
