#!/bin/bash
# Two workspaces with the name of the workspace in the name of the container. W=<empty folder> bash space.sh > space.log 2>&1
. "$(dirname "$0")/lib.sh"
copy; docker network create ${P}tea-mail >/dev/null; cd envs/test
perl -pi -e "s/${P}mailer-test/${P}mailer-\\$\{terraform.workspace}/; s/^ *external = .*\n//" main.tf; grep -n 'name    =' main.tf | back
tf init -no-color >/dev/null
show "terraform apply" yes_tf apply | grep -E '^Plan|^Apply|^\$'
show "terraform workspace new tryout" tf workspace new -no-color tryout
show "terraform apply" yes_tf apply | grep -E '^Plan|^Apply|^\$|Error'
show "docker ps" mailers
