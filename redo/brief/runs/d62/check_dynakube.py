"""Checks labs/ticketline-report/dynakube.yaml against the schema in the chart of the Dynatrace Operator. No cluster and no account.
    helm template dynatrace-operator oci://public.ecr.aws/dynatrace/dynatrace-operator --include-crds > operator.yaml
    uv run --with pyyaml --with jsonschema python3 redo/brief/runs/d62/check_dynakube.py operator.yaml"""
import pathlib, sys, jsonschema, yaml
docs = [d for d in yaml.safe_load_all(open(sys.argv[1])) if d]
print("programs:", [(d["kind"], d["metadata"]["name"]) for d in docs if d["kind"] in ("Deployment", "DaemonSet")])
crd = next(d for d in docs if d["kind"] == "CustomResourceDefinition" and d["metadata"]["name"].startswith("dynakubes"))
schema = next(v for v in crd["spec"]["versions"] if v["name"] == "v1beta6")["schema"]["openAPIV3Schema"]
obj = yaml.safe_load((pathlib.Path(__file__).resolve().parents[4] / "labs/ticketline-report/dynakube.yaml").read_text())
jsonschema.validate(obj, schema)
def unknown(o, s, path=""):
    for k, v in (o.items() if isinstance(o, dict) and "properties" in s else ()):
        if k not in s["properties"]: print("unknown field:", path + k)
        else: unknown(v, s["properties"][k], path + k + ".")
unknown({"spec": obj["spec"]}, schema); print("dynakube.yaml fits the schema of v1beta6")
