"""Prints one shell script with the worked example, the task, the drill and some more commands of the page. boxes.sh runs it after paste.py."""
import json, pathlib, shlex, sys
ROOT = pathlib.Path(sys.argv[1]); L = json.loads((ROOT / "redo/content/lessons/d48.json").read_text()); LAB = ROOT / "labs/bookshop-promote"
print("cd ~/bookshop-places || exit 1")
def run(c, wait=0):
    if wait: print(f"sleep {wait}")
    print("echo " + shlex.quote("$ " + c)); print(c.replace("localhost:8048", "localhost:$GIT_PORT")); print('x=$?; [ $x = 0 ] || echo "[exit $x]"')
def head(t): print("echo; echo " + shlex.quote("## " + t))
SMK = "python smoke.py"
GREP, DIG = "grep digest overlays/*/kustomization.yaml", lambda t: "docker buildx imagetools inspect localhost:5001/bookshop:" + t + " --format '{{.Manifest.Digest}}'"
head("the worked example")
for c in ("git switch -c production-again", "docker build -q --no-cache -t localhost:5001/bookshop:1.4.3-prod shop", "docker push -q localhost:5001/bookshop:1.4.3-prod", "python3 put.py prod $(" + DIG("1.4.3-prod") + ") 1.4.3", GREP, "python3 compare.py", DIG("1.4.3"), DIG("1.4.3-prod"), "git checkout overlays", "git switch main", "git branch -D production-again"): run(c)
head("the task"); T = "D=$(" + DIG("1.4.4") + ")"
for c in (f"cp {LAB}/task/shop.py shop/", "git diff", 'git commit -am "The shop needs its vouchers"', "docker build -q -t localhost:5001/bookshop:1.4.4 shop", "docker push -q localhost:5001/bookshop:1.4.4", T, "python3 put.py test $D 1.4.4", 'git commit -am "Test gets 1.4.4"', "git push", "./follow.sh test", "kubectl exec -n test deployment/bookshop -- " + SMK,
          "git switch -c no-setting", "python3 put.py prod $D 1.4.4", "sed '/containers:/,$d' steps/new-version/settings-prod.yaml > overlays/prod/settings.yaml", "git diff", 'git commit -am "Production gets 1.4.4 with no setting"', "git switch main", "git merge no-setting", "git push", "argocd app get bookshop-prod --refresh > /dev/null", "sleep 60", "kubectl get pods -n prod", "kubectl exec -n prod deployment/bookshop -- " + SMK, "kubectl logs -n prod $(kubectl get pods -n prod | awk '$2 == \"0/1\" {print $1}') --tail=2",
          "git revert --no-edit HEAD", "git push", "./follow.sh prod", "git switch -c production-1.4.4", "python3 put.py prod $D 1.4.4", "python3 compare.py", 'git commit -am "Production gets 1.4.4"', "git switch main", "git merge production-1.4.4", "git push", "./follow.sh prod", "./ids.sh", "kubectl exec -n prod deployment/bookshop -- " + SMK): run(c)
head("the drill"); print("mkdir -p try/overlays/prod; cp -R base try/; sed -i.bak 's#localhost:5001/bookshop#ghcr.io/example/library#' try/base/bookshop.yaml; cat > try/overlays/prod/kustomization.yaml <<'X'\n" + L["drill"]["answer"]["src"] + "\nX"); run("kubectl kustomize try/overlays/prod | grep -E 'namespace|image'"); print("rm -r try")
head("more commands of the page"); run("kubectl get pods -n prod -o jsonpath='{.items[*].status.containerStatuses[*].imageID}'"); print("echo"); run("git log --oneline")
head("an entry goes out of the list")
SEE = "kubectl get -n test deployment,service,pods; kubectl get -n argocd applications; kubectl get namespace test"
for c in ("kubectl get -n argocd application bookshop-test -o jsonpath='{.metadata.finalizers}'", SEE, "sed -i.bak '/- place: test/d' applicationset.yaml", "git --no-pager diff", "kubectl apply -n argocd -f applicationset.yaml"): run(c)
run("kubectl wait -n argocd application/bookshop-test --for=delete --timeout=180s"); run("sleep 40"); run(SEE)
head("the end"); run(f"{LAB}/stop.sh"); run("rm -rf ~/bookshop-places")
