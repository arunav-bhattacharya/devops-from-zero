# Before the voice, the films and the live site

A list of small things that are only right at the end. Each one has the lesson that found it.

- d63: nobody had the name `textfix` on PyPI on 28 December 2026 in the evening. Look again on the day of the launch.
- d02: the three output lines of `gh repo create` are from the source code of `gh`, and the page says so. The owner chose on 30 December not to create `hello-devops`. The other runs are done in `bookshop-practice` (d15, d30, d37, d65, d66 on 30 December: redo/brief/runs/<id>/github-*.log). Open for d65: one run with a real AWS role, and the approval of a code owner.
- d14, d35, d13: the AWS texts have one place in the parts of each film (`d.TX`, `H.T`, `KIT.ident.T`), if a real account confirms them.
- d61, d62: the Playground of Dynatrace, if the owner signs up.
- Each film: the part `## Film` of its notes lists the movements to look at when the voice is there.
- New objects for the store `iso-objects`: named in the notes of the films (race of d01, ship of d55, bridge of d40, soup kitchen of d42, camp of d39, cockpit of d23).
- Signs for Loki, Alloy (d54) and k6 (d77): drawn signs stand there now, not the logos. The same small files from Simple Icons would do.
- Signs for Datadog and CloudWatch (d71 step 29 has one general sign for them). They need two small files from Simple Icons, or the general sign stays.
- Idea for the boxes: a click on one line copies only this line. The steps often say "Run the third line", and the Copy button takes the full box.
- d38 (the approved sample; change the page together with the next build of the site): the first box says "Count to three", and pasted at once, `once` still shows `Up` (3 of 3): `sleep 3` belongs into the box. In part 3, `curl` comes too early in 1 of 3 runs: `sleep 2;` before it. Parts 1 and 3 delete the containers `once`, `again` and `shop`: a reader with an own container of this name loses it. The check of the cluster comes by itself with the new build (safePaste and context() in the site).

## Quiet runs
Timed or loaded labs, one after the other on the second Mac, when no other lab and no browser check runs. Compare with the page; a difference changes the page, not only the log.

| Lesson | Command | Why |
|---|---|---|
| d43 | done on 28 December, 20:36, on the calm first Mac (boxes-3.log) | same results as the page; the numbers of books in the first 5 seconds change from run to run |
| d64 | done on 28 December, 20:14 (boxes-again.log) | all seven boxes in their last form, each pasted at once |
| d53 | the time under a fault: 414 ms on the full Mac, 95 ms on a quiet one | the film shows 414, and page and limits say why |

## When the second Mac is back
It left the network at about 12:20 on 28 December, in the middle of labs. Remove only what our labs left there: clusters and containers with `dfz-` (d44x, d46, d48, d56, d59, d60, d64, d73-evening, d78), the images `bookshop:2.3`, `2.4`, `2.5`, and old folders in `~/dfz-mirror/tmp`. Nothing of the other project.

## The boxes
After each change of a box: `redo/tools/copybox.cjs` takes the text of the copy button, and `redo/tools/rightplace.py` plays a reader in the right folder with false tools. Last run on 28 December: 626 boxes; no valid box refuses to run. d21, d38, d52 and d54 have endless loops with false tools, so only their first boxes were in this test.

## A note changed, the film did not
A new word in `limits` or in a comment of a scene file makes a film look old for `filmq.py`. `redo/tools/samefilm.py <id>` compares the files with the last commit and moves the fingerprint, but only if the film is the same.

## Directly before the voice
`redo/tools/cuecheck.sh` builds and opens all films: "0 faults". Last good run: 28 December 2026, 84 films.

## The voice: what is prepared
- One table of sounds: `say` in videos/story/cv.json, 134 words for all films (docs/stories/reading/part-6.md has the list). A word of one lesson stands in the story of this lesson. The approved d38 gets the same text for the voice as before (its own `kubectl` = `kubectl`). Listen to d38 step 17, sentence 6: if its "kubectl" sounds different from "cube control" in the other films, record this one sentence again.
- All 83 new scripts had their language reading (docs/stories/reading/part-1.md to part-6.md; d68 and d82 with their fresh check), and all captions show names and options as a person types them.
- The order: `redo/tools/cuecheck.sh` (0 faults), then `cv.py videos/story/<id> voice time`, then the movements that the notes of each lesson name in `## Film`, then `slides` and the record, then the render.

## Before the launch: the full sound check
Since 29 December, 21:35, `listen` hears one step in three (build/engine/engine/audio/hear.py, CV_HEAR 3), so that the voice has the computer. When the last voice is recorded: `CV_HEAR=1`, the full `listen` for each film that was rendered after that time (the log says "words heard" with fewer words than the film has), and the 1 back into hear.py.

## The live step, in this order
1. All 83 films rendered (`filmq.py status`), all diagrams have their voice (`stageq.py --status`), the full sound check (above).
2. `redo/tools/filmstore.py list` (84 films, nothing WRONG), then `redo/tools/filmstore.py deploy` (only new pieces go up).
3. `redo/tools/preview.sh`, some minutes later: `redo/tools/sitecheck.py <preview>` (0 wrong) and `redo/tools/pagecheck.cjs <preview> --play` (168 pages, wide and phone).
4. `redo/web` into git (without films, see .gitignore), no path and no address of a person in it, no file over 25 MiB.
5. The branch into `main` (fast-forward: main has nothing that the branch does not have) and the push. The GitHub Action builds the live site from it (Cloudflare's own build is switched off since 30 December 2026).
6. Some minutes later the same two tests with the live address. The way back: `git revert`, or the version before in the Cloudflare dashboard.

## Done: the live step of 30 December 2026
- 02:41 push to `main` (653f1dc0; before it: 7c2f67c4), 02:43 live through the GitHub build. sitecheck.py: 1,915 files, 69 old videos, 84 films, 0 wrong. pagecheck.cjs --play: 168 of 168 pages. The progress of old readers comes over (tested with both old forms).
- The build of Cloudflare itself (Workers Builds) failed after 0 seconds; its log is only in the dashboard. One build is enough.
- The author address of the 400 commits was changed to the noreply address of GitHub before the push. The commits with the old address are in the local branch `backup/redo-before-author-change`: never push it.
- `course.json` has `core`: 24 films to watch first.

## After the launch: 30 December 2026, the order "Do all 3"
- The 69 old videos (style "Manim") are out of the site since 30 December 2026.
- 08:59 push to `main` (071a232d; before it: 653f1dc0), live after 31 seconds. sitecheck.py: 1,708 files, 84 films, 0 wrong. pagecheck.cjs --play: 168 of 168 pages. An old video gives 404, and a reader with the old style "Manim" gets the film.
- Practice runs in `bookshop-practice`: d15 and d30 on branches and `main`, d37 in pull request 8, d65 in pull request 7 (base `main-d65` with a ruleset), d66 with issue 9 and the environment `public-comments`. The two pull requests and the issue are closed.
- The build of Cloudflare itself (Workers Builds) did not fail: Cloudflare skipped it, and GitHub shows this as a failure. The settings page says: all 3,000 included build minutes of the month are used, and they reset on 31 December 2026, 16:59 (MST). The minutes count for the full account. The GitHub build does not use them.
- 30 December, on the word of the owner: the builds of Cloudflare itself are switched off for this Worker (Settings, Builds, "Disable builds"). The switch turns them on again.
- 30 December, on the word of the owner: the package `bookshop-practice` on ghcr.io is private (it was public by itself since its first run). The repository stays public. No lesson, lab or film loads this package.

## 1 January 2027: the old videos are out of git too
On the word of the owner, the history of `main` was written again without the Manim videos, their captions, posters and scene scripts (657 commits before, 587 after; `.git` from 1.8 GB to about 230 MB). All commit numbers changed, so commit numbers in older notes do not exist any more. The old videos cannot come back. A clone from before this day must be made again; never push from one. The site code has no Manim style any more.
