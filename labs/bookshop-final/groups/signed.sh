#!/usr/bin/env bash
# signed.sh PUBLIC-KEY: prints the rule "only signed images" with your own public key in it.
cat <<TOP
apiVersion: policies.kyverno.io/v1
kind: ImageValidatingPolicy
metadata:
  name: only-signed
spec:
  validationActions: [Deny]
  matchConstraints:
    resourceRules:
      - apiGroups: [""]
        apiVersions: [v1]
        resources: [pods]
        operations: [CREATE, UPDATE]
  matchImageReferences:
    - glob: "registry.localhost:5068/*"
  attestors:
    - name: felix
      cosign:
        ctlog:
          insecureIgnoreTlog: true
        key:
          data: |
$(sed 's/^/            /' "$1")
  validations:
    - message: This image has no signature of the pipeline.
      expression: >-
        images.containers.map(i,
        verifyImageSignatures(i, [attestors.felix])).all(n, n > 0)
TOP
