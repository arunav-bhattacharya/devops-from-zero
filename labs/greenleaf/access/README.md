# Greenleaf: end a leaked password, and close the ways to the new one

The web shop of a plant nursery. Its first password is still in the history of Git. You end it, give the shop a new one, see who can read it, and let the cluster refuse a Pod that prints it.

**No file here has a password.** `make-history.sh` invents the old one, and `openssl` makes the new ones. They stand only in `~/keys` and in the two small repositories `shop-code` and `shop-copy` on your computer.

| File | What it is |
|---|---|
| `make-history.sh` | Makes the repository `shop-code` with four commits. The first one has the password |
| `start.sh` | Starts the cluster, the database outside of it, and the shop with the old password |
| `sign-in.sh`, `set-password.sh`, `admin.sh` | Sign in as the shop, give the shop a new password, run SQL as the owner of the database |
| `rotate.sh` | The full change in one command: a new password, the database, the Secret, and a new start of the shop |
| `prices.sql` | The correct price list |
| `shop/`, `Dockerfile`, `shop.yaml` | The shop and its place in the cluster |
| `helper.yaml` | The role of the helper: start Pods, and read their logs |
| `look.yaml`, `look-file.yaml` | Two Pods that print the password of the shop |
| `look-deployment.yaml` | The same Pod from a Deployment. The policy does not stop it |
| `look-node.yaml` | A Pod that uses no Secret and reads the disk of the server. The policy does not stop it, and Pod Security does. Use it only in this practice cluster |
| `policy/no-secret-in-own-pod.yaml` | The policy for Kyverno. It begins with `Audit` |
| `policy/built-in.yaml` | The same rule with no extra tool |
| `policy/no-latest.yaml` | The second policy, for the task |
| `labels.yaml` | A second program with its own copy of the Secret, for the worked example |
| `kyverno.yaml` | The settings for the install of Kyverno |

You need Docker, git, openssl, kind, kubectl and helm. The cluster and the database need about 2 GB of memory.

```bash
./make-history.sh
./start.sh
curl localhost:8000/price/olive-tree
```

Clean up:

```bash
kind delete cluster --name greenleaf
docker rm -f -v db
rm -rf shop-code shop-copy ~/keys/shop-db*.env
```
