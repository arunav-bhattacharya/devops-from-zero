# d27: the lesson and the real GitHub

All real outputs are in this folder. The login is replaced with `bookshop-example`, the repository with `shop`.

| Place | It said | GitHub says | Now |
|---|---|---|---|
| Film step 17, sentences 1 and 2 | a new package is private at first, Mia makes it public | the workflow of the public repository made a public package | she looks at the sign: public; in a different project it can be private |
| Page part 6, table | a new package is private | the same | "The package is private", and a paragraph |
| Page part 6, `docker pull` | works | on a Mac with an Apple processor: `no matching manifest for linux/arm64/v8` | a new row with `--platform linux/amd64` |
| Page part 6, media type | `...docker.distribution.manifest.v2+json` | `application/vnd.oci.image.index.v1+json` | corrected |
| Page part 4, box 4 | GitHub has different words | `denied: installation not allowed to Write organization package` | the words are there |
| Page part 5, no rule | from the practice runner | the same: the job runs at once | the page says it |
| Page part 5, a no | the run fails | `The deployment was rejected or didn't satisfy other protection rules.` | the words are there |
| Film step 14, the run that waits | "Waiting" | also "production require an approval to start deploying changes", "production waiting for review" | in the picture text and on the page |
| Page part 4, the stars | from the source of the runner | the same three results | the page says it |
| Page part 7, Dependabot | no result | the pull request came after about a minute, with the title of film step 19 | one sentence |
| Limits 4, 5, 8 | no run on GitHub | see above | new sentences |

The diagram needs no change.

For the drawer: film step 17 has no option `--platform`. This is right for a laptop with Intel or AMD, and the page has the other case. The output of `imagetools inspect` goes on with a list `Manifests:`; leave it out.

Open: the lockfile (the extension was not permitted), the buttons of the review, the tags v1.5.0 and v1.5.1 (both got a no, because the package is public).
