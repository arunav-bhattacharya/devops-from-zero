"""gh_repos: write the name of each repository of an organisation on GitHub."""
import json
import os
import sys
from urllib.request import Request, urlopen

API = os.environ.get("GITHUB_API_URL", "https://api.github.com")


def ask(url):
    """Send one request, and give back the entries and the header Link."""
    request = Request(url)
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        request.add_header("Authorization", f"Bearer {token}")
    with urlopen(request) as answer:
        return json.load(answer), answer.headers.get("Link", "")


def all_repos(org):
    repos, link = ask(f"{API}/orgs/{org}/repos?sort=created")
    return repos


if __name__ == "__main__":
    repos = all_repos(sys.argv[1])
    for repo in repos:
        print(repo["name"])
    print(f"gh_repos: {len(repos)} repositories", file=sys.stderr)
