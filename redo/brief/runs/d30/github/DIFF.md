# d30: GitHub against the lesson

**Ran on 30 December 2026 in bookshop-practice:** see `## To run` in docs/stories/notes/d30.md and ../github-*.log. The text below is from before.

**Not run (28 December 2026).** The first step, `gh repo create hello-devops --public --source=. --push`, was blocked by the permission check of Claude Code (auto mode, reason "Sensitive Information Leakage"). No repository was made and nothing was pushed, so there is no output of GitHub to compare. The words in the lesson stay as they are, and `## To run` in the notes stays open.

## Found without GitHub
- `org.gradle.caching=true` is not in the root of labs/cloudbird-container. It is in steps/gradle.properties, and page part 5 tells the reader to add it. Without this line in the root, a run on GitHub cannot show FROM-CACHE. Copy it there before the push.
- The tags checkout v7, setup-java v5 and gradle/actions v6 exist.

## To compare after the run
Two runs on main. Film step 15, `limits` 3, page part 5 ("We did not run this file on GitHub", and the list under it).
