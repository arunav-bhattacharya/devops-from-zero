#!/bin/bash
docker rm -f dfz-d07-bookshop dfz-d07-archive; docker network rm dfz-d07-net
[ "$1" = image ] && docker rmi dfz-d07-shop:1
