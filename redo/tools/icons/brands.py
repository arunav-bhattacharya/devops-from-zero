#!/usr/bin/env python3
"""brands.py FOLDER: the signs of the products in the lessons (Terraform, Grafana, GitHub ...) as tiles, next to the known things of make.py. Writes videos/story/brands.js, which is in "shared" of videos/story/cv.json.
Eleven of the names (github, git, python, redis ...) have a flat logo in the engine too: k.known() draws the tile, and a window or a label keeps the flat logo.
FOLDER holds one SVG for each product from Simple Icons 15 (CC0): https://cdn.jsdelivr.net/npm/simple-icons@15/icons/<name>.svg . The logos belong to their owners; they stand in a film only to name the product.
A light brand colour is a little darker here, so that the white sign can be read."""
import json, pathlib, re, sys
K = {"terraform": ("Terraform", "#7340C4"), "ansible": ("Ansible", "#C22A2A"), "helm": ("Helm", "#1B2A8F"), "argo": ("Argo CD", "#D9622F"), "github-actions": ("GitHub Actions", "#2A6FD6", "githubactions"), "github": ("GitHub", "#24292F"), "git": ("Git", "#D9472B"),
     "gradle": ("Gradle", "#0B3B45"), "java": ("Java", "#B5562C", "openjdk"), "kotlin": ("Kotlin", "#6F4BD8"), "python": ("Python", "#3570A3"), "grafana": ("Grafana", "#D96A24"), "prometheus": ("Prometheus", "#D1492A"), "elasticsearch": ("Elasticsearch", "#1B6F86"), "kibana": ("Kibana", "#1D6E77"),
     "fluent-bit": ("Fluent Bit", "#2F7F8F", "fluentbit"), "istio": ("Istio", "#3F63A8"), "linkerd": ("Linkerd", "#1F9CA8"), "envoy": ("Envoy", "#A4479A", "envoyproxy"), "cilium": ("Cilium", "#A8741F"), "dynatrace": ("Dynatrace", "#1470C4"), "trivy": ("Trivy", "#1C6FB0"),
     "opentelemetry": ("OpenTelemetry", "#4A5FB8"), "jaeger": ("Jaeger", "#3D8CA6"), "nginx": ("nginx", "#1C8A47"), "redis": ("Redis", "#CC3B2E"), "postgres": ("PostgreSQL", "#3A618C", "postgresql"), "ubuntu": ("Ubuntu", "#CF5024"), "linux": ("Linux", "#3C4250"), "bash": ("Bash", "#3E4A55", "gnubash"),
     "backstage": ("Backstage", "#3E9A84"), "letsencrypt": ("Let's Encrypt", "#1E3F7A"), "uv": ("uv", "#A83AA0"), "pytest": ("pytest", "#1F7C9C"), "dependabot": ("Dependabot", "#2468C4"), "opentofu": ("OpenTofu", "#8A7418")}
D = pathlib.Path(sys.argv[1]); out = []
for n, v in K.items():
    s = (D / f"{v[2] if len(v) > 2 else n}.svg").read_text(); d = re.findall(r'<path d="([^"<>]+)"', s); assert len(d) == 1 and re.fullmatch(r"[-\d.,\sA-Za-z]+", d[0]) and 'viewBox="0 0 24 24"' in s, n
    out.append(f"    [{json.dumps(n)}, {json.dumps(v[0])}, '{v[1]}', '{d[0]}']")
F = pathlib.Path(__file__).resolve().parents[3] / "videos/story/brands.js"
F.write_text("""/* The products of the lessons as tiles, in the look of known.js: Terraform, Ansible, Helm, Argo CD, GitHub, Grafana, Prometheus and more. Made by redo/tools/icons/brands.py from Simple Icons (CC0); do not edit the list by hand.
   Use: KIT.known('terraform', x, y, size), or the name as the sign of a window, a block or a label, as with the names of known.js. */
(function () {
  [
""" + ",\n".join(out) + """
  ].forEach(function (b) { if (KIT.known.names.indexOf(b[0]) < 0) KIT.known.names.push(b[0]), KIT.known.add(b[0], b[1], b[2], '<g transform="scale(.6) translate(-12 -12)"><path d="' + b[3] + '" fill="#fff"/></g>'), KIT.known(b[0], 0, 0, 22); });      // the last call makes the gradient of the tile
})();
""")
print(len(K), "products,", F.stat().st_size // 1024, "KB")
