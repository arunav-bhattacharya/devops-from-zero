#!/bin/bash
# Removes the practice system. Your folder ~/bookshop-final and your key in ~/final-keys stay.
[ -f ~/bookshop-final/.runner/pid ] && kill "$(cat ~/bookshop-final/.runner/pid)" 2> /dev/null
kind delete cluster --name bookshop-final
docker rm -f -v final-git final-registry final-door final-grafana 2> /dev/null
docker network rm final
docker rmi -f final-git:1 final-tools:1 > /dev/null 2>&1
docker images -q registry.localhost:5068/bookshop | sort -u | xargs docker rmi -f > /dev/null 2>&1
echo "gone: the cluster, the servers and the images of the bookshop"
