#!/bin/bash
# A visitor gets an answer through the door.
. checks/lib.sh
page=$(ask http://localhost:8068/) ||
  stop "the front page does not answer"
echo "the front page says: $page"
