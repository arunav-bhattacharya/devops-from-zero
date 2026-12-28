#!/bin/bash
# Which image runs in each place? The name comes from the file, and the ID is the content that the server got.
kubectl get pods -A -l app=bookshop -o "custom-columns=PLACE:.metadata.namespace,IMAGE:.spec.containers[0].image,IMAGE ID:.status.containerStatuses[0].imageID"
