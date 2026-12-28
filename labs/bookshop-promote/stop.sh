#!/bin/bash
# Removes everything that start.sh made. Your folder ~/bookshop-places stays.
P=${PREFIX:-}
kind delete cluster --name "${P}bookshop-places"
docker rm -f -v "${P}bookshop-registry" "${P}bookshop-git"
