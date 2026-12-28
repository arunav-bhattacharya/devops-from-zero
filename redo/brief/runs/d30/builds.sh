#!/usr/bin/env bash
# The times of the two Dockerfiles, after a change of one word in the code. Run it in a copy of labs/cloudbird-container.
F=app/src/main/java/cloudbird/App.java; T=app/src/test/java/cloudbird/FareTest.java; O=$(mktemp)
build() { # build TAG FILE TITLE
  local a=$SECONDS; docker build --progress=plain -f "$2" -t "dfz-d30-cloudbird:$1" . >"$O" 2>&1 || { tail -20 "$O"; exit 1; }
  echo "== $3: $((SECONDS-a)) s"; grep -oE '(CACHED|Downloading http.*|> Task :app.*|[0-9]+ actionable.*|BUILD SUCC.*)$' "$O" | grep -v NO-SOURCE
}
word() { perl -pi -e "s/Cloudbird( \d+)? listens/Cloudbird $1 listens/" $F; }
for i in 1 2 3; do word $i; build old Dockerfile "old Dockerfile, one word in the code, run $i"; done
word 4; build new steps/Dockerfile "new Dockerfile, first build"
for i in 5 6 7; do word $i; build new steps/Dockerfile "new Dockerfile, one word in the code, run $((i-4))"; done
echo "// one more line" >> $T; cp steps/gradle.properties .; word 8
build new steps/Dockerfile "new Dockerfile with org.gradle.caching=true, one word in the code"
echo "// one more line" >> $T; build new steps/Dockerfile "the same, only a test changed"
docker images dfz-d30-cloudbird --format '{{.Tag}} {{.Size}}'
docker rmi dfz-d30-cloudbird:old dfz-d30-cloudbird:new >/dev/null
