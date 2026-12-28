// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ uv run gh_repos.py fjord-shop &gt; repos.txt": "<tspan fill=\"#3FD36B\">uv</tspan> run <tspan fill=\"#D392F0\">gh_repos.py</tspan> fjord-shop &gt; <tspan fill=\"#D392F0\">repos.txt</tspan>",
 "$ grep photo-import repos.txt": "<tspan fill=\"#3FD36B\">grep</tspan> photo-import <tspan fill=\"#D392F0\">repos.txt</tspan>",
 "$ curl -sI -H \"Authorization: Bearer $GITHUB_TOKEN\" \\": "<tspan fill=\"#3FD36B\">curl</tspan> <tspan fill=\"#3CCFE0\">-sI</tspan> <tspan fill=\"#3CCFE0\">-H</tspan> <tspan fill=\"#E9CF5E\">\"Authorization: Bearer </tspan><tspan fill=\"#3CCFE0\">$GITHUB_TOKEN</tspan><tspan fill=\"#E9CF5E\">\"</tspan> \\",
 "    \"https://api.github.com/orgs/fjord-shop/repos?sort=created\" \\": "    <tspan fill=\"#E9CF5E\">\"https://api.github.com/orgs/fjord-shop/repos?sort=created\"</tspan> \\",
 "    | grep -i '^link'": "    | <tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#3CCFE0\">-i</tspan> <tspan fill=\"#E9CF5E\">'^link'</tspan>",
 "$ grep -n photo-import repos.txt": "<tspan fill=\"#3FD36B\">grep</tspan> <tspan fill=\"#3CCFE0\">-n</tspan> photo-import <tspan fill=\"#D392F0\">repos.txt</tspan>",
 "$ echo $?": "<tspan fill=\"#3FD36B\">echo</tspan> <tspan fill=\"#87D75F\">$?</tspan>",
 "$ uv run gh_repos.py fjord-shopp": "<tspan fill=\"#3FD36B\">uv</tspan> run <tspan fill=\"#D392F0\">gh_repos.py</tspan> fjord-shopp",
 "$ uvx pytest -k next_page -v": "<tspan fill=\"#3FD36B\">uvx</tspan> pytest <tspan fill=\"#3CCFE0\">-k</tspan> next_page <tspan fill=\"#3CCFE0\">-v</tspan>",
 "$ uvx pytest -v": "<tspan fill=\"#3FD36B\">uvx</tspan> pytest <tspan fill=\"#3CCFE0\">-v</tspan>",
 "$ uv run aws_pages.py": "<tspan fill=\"#3FD36B\">uv</tspan> run <tspan fill=\"#D392F0\">aws_pages.py</tspan>",
 "$ gh api --paginate \"/orgs/fjord-shop/repos?sort=created\"": "<tspan fill=\"#3FD36B\">gh</tspan> api <tspan fill=\"#3CCFE0\">--paginate</tspan> <tspan fill=\"#E9CF5E\">\"/orgs/fjord-shop/repos?sort=created\"</tspan>"
});
