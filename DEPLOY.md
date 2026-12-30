# Deploy to Cloudflare

The site is the folder `redo/web`. `redo/site/build.py` writes it, and it is in git, so Cloudflare needs no build step.
`wrangler.jsonc` in the repo root names this folder and a small Worker (`redo/site/worker.js`). The Worker answers requests for a part
of a video, so a viewer can jump in a film. There is no sign-in: anyone with the link can read each lesson, and the progress of each
visitor stays in their own browser.

The new films are too large for git. They are in a Worker of their own, `devops-from-zero-films` (`redo/films/wrangler.jsonc`).
`python3 redo/tools/filmstore.py deploy` sends them from the computer that made them. The site asks this Worker through the binding
`FILMS`, so it must exist before the first deploy of the site.

Cloudflare's dashboard changes now and then, so button names may differ a little from these steps.

## Quickest: one script on your Mac

```bash
git clone https://github.com/arunav-bhattacharya/devops-from-zero ~/code/devops-from-zero
```

```bash
bash ~/code/devops-from-zero/scripts/cloudflare-setup.sh
```

It deploys the site now (Option B below), then offers to set up Option A for you: it checks the API token
you paste, stores both GitHub secrets with `gh secret set`, and runs the deploy workflow once.
If the folder already exists, skip the clone; the script pulls the latest code itself.

## Option A: GitHub Actions deploys on every push (set up once)

The repo has `.github/workflows/deploy.yml`. On every push to `main` it runs `wrangler deploy` on GitHub's servers.
It needs two secrets from your Cloudflare account:

1. Create an API token. In the Cloudflare dashboard, open **My Profile** (top right) → **API Tokens** → **Create Token**.
   Next to **Edit Cloudflare Workers**, click **Use template**. Under **Account Resources**, pick your account.
   Click **Continue to summary**, then **Create Token**, and copy the token (Cloudflare shows it only once).
2. Find your Account ID. Open **Workers & Pages**: the **Account ID** is in the right-hand panel. It is also the long
   code in the dashboard address, `https://dash.cloudflare.com/<account-id>/...`.
3. Add both as GitHub secrets. In the repo on GitHub, open **Settings** → **Secrets and variables** → **Actions** →
   **New repository secret**, and add:
   - `CLOUDFLARE_API_TOKEN` with the token from step 1
   - `CLOUDFLARE_ACCOUNT_ID` with the ID from step 2
4. Run the first deploy. Open the **Actions** tab → **deploy** → **Run workflow** → **Run workflow**.
   It takes about a minute. The log ends with the site's URL.

From then on, every push to `main` redeploys. Without the secrets, each run shows "Skipped" instead of deploying.

## Option C: let Cloudflare watch the repo instead

Use this instead of Option A, not as well.

1. In the Cloudflare dashboard, open **Workers & Pages** → `devops-from-zero` → **Settings** → **Build**, and connect the
   GitHub repository (or, for a new Worker: **Create** → **Import a repository** → GitHub).
2. Settings: production branch `main`, no build command, deploy command `npx wrangler deploy`, root directory `/`.
3. Deploy. Cloudflare then posts a check on each commit in GitHub, so you can see every build.

## Option B: deploy from your Mac

```bash
brew install node
```

```bash
git clone https://github.com/arunav-bhattacharya/devops-from-zero ~/code/devops-from-zero
```

```bash
cd ~/code/devops-from-zero
```

```bash
npx wrangler login
```

```bash
npx wrangler deploy
```

`wrangler login` opens a browser to approve access once. `wrangler deploy` prints the site's URL at the end.

## Changing the course later

1. Change a lesson with its generator in `redo/brief/gen/`, or the site in `redo/site/`.
2. Build the site:

   ```bash
   cd redo && uv run --with markdown --with pygments python site/build.py
   ```

3. Look at it on the preview address first (`redo/tools/preview.sh`), and test it with `redo/tools/sitecheck.py` and
   `redo/tools/pagecheck.cjs`.
4. Commit and push to `main`. With Option A or C, the site changes by itself. With Option B, run `npx wrangler deploy` again.
   After a new film, run `python3 redo/tools/filmstore.py deploy` before the push.

## Optional extras

- Your own domain: open the Worker, then **Settings** → **Domains & Routes** → **Add** → **Custom domain**.

## If something goes wrong

- The live site still shows an old version (for example a sign-in page): it was deployed by hand and never updated.
  Use Option A (or run Option B again), then open the site in a private window.
- "Worker name does not match": make the dashboard name and `"name"` in `wrangler.jsonc` the same.
- The page shows old content: build the site again and commit `redo/web`.
- Blank page or 404: check that `redo/web/index.html` exists in the repo and that `wrangler.jsonc` says `"directory": "./redo/web"`.
- A film does not start: deploy the films (`python3 redo/tools/filmstore.py deploy`), then the site.
- For the first seconds after a deploy, some files can be missing at some places. Wait two minutes and look again.
