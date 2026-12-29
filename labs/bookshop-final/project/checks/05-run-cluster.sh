#!/bin/bash
# The shop answers a visitor, through the door in front of the cluster.
. checks/lib.sh
page=$(ask http://localhost:8068/) ||
  stop "the front page does not answer"
echo "the front page says: $page"
