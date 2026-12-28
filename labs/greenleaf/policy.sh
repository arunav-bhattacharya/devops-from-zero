#!/usr/bin/env bash
# policy.sh PUBLIC-KEY: prints the policy with your own public key in it.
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
    - glob: "registry.localhost:5001/*"
  attestors:
    - name: greenleaf
      cosign:
        ctlog:
          insecureIgnoreTlog: true
        key:
          data: |
$(sed 's/^/            /' "$1")
  validations:
    - message: This image has no signature of Greenleaf.
      expression: >-
        images.containers.map(i,
        verifyImageSignatures(i, [attestors.greenleaf])).all(n, n > 0)
TOP
