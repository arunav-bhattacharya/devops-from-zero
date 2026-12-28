#!/bin/bash
# teaches the shell the word "shop". Use it only in the container
shop() {
  rm -rf /srv/bookshop /srv/trash
  mkdir -p /srv/bookshop
  cd /srv/bookshop || return
  mkdir -p app config photos logs/old-2026-09 logs/old-2026-10
  echo 'port: 8080' > config/shop.yaml
  echo 'DB_PASSWORD=example' > .env
  touch app/shop.py photos/1001.jpg logs/app.log logs/access.log
}
