# 1. Argo CD asks Git

## Decision

The pipeline writes the new image into Git. Argo CD in the
cluster reads it from there.

## Why

The pipeline needs no key for the cluster. Each state of the
cluster is a commit, so the way back is `git revert`.

## Price

A change waits for the next question of Argo CD. In our
runs, this took about one to six minutes.

## Look again when

A team waits for changes many times each day. Then the Git
server can send a message (webhook).
