#!/bin/bash
# The test with no stand-in, while the real mailer-prod runs in the same Docker. W=<empty folder> bash beside.sh > beside.log 2>&1
. "$(dirname "$0")/lib.sh"
copy; ./databases.sh start | back
at done/envs/prod "the real mailer-prod runs"; rm moved.tf; tf init -no-color > /dev/null; yes_tf apply | back | grep -E '^(Plan|Apply)'; mailers | back
at done/modules/mailer "the test with no mock beside it"; tf init -no-color > /dev/null; perl -ni -e 'print unless /mock_provider/' tests/mailer.tftest.hcl
show "terraform test" tf test -no-color
echo "after it:"; mailers | back
