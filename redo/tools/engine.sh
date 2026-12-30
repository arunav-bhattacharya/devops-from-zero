#!/bin/bash
# engine.sh: puts the film engine of this course into build/engine/ (not in git): concept-video 3.5.0, commit 6f9f447e1 of AI Engineer from zero, the version of the approved film d38.
# The repository there goes on with its own work, and a change in the middle of our films must not change them. To take a newer version: change the commit here, and look at some films before and after.
set -e; cd "$(dirname "$0")/../.."; A=~/workspace/claude-code/ai-engineer-from-zero; C=6f9f447e1
rm -rf build/engine.new; mkdir -p build/engine.new; git -C "$A" archive "$C" plugins/concept-video/skills/concept-video | tar -x -C build/engine.new --strip-components 4
python3 redo/tools/engine-words.py build/engine.new; python3 redo/tools/engine-signs.py build/engine.new; echo "$C" > build/engine.new/COMMIT; rm -rf build/engine; mv build/engine.new build/engine; ls build/engine; du -sh build/engine
