# the shop of the story, in a container: a function that makes the folder again
shop() {
  rm -rf /srv/bookshop /srv/trash; mkdir -p /srv/bookshop && cd /srv/bookshop
  mkdir -p app config photos logs/old-2026-09 logs/old-2026-10
  echo "print('Bookshop')" > app/shop.py;  echo "port: 8080" > config/shop.yaml
  echo "DB_PASSWORD=example" > .env;  echo "a photo" > photos/1001.jpg
  touch logs/app.log logs/access.log logs/old-2026-09/app.log logs/old-2026-10/app.log
}
