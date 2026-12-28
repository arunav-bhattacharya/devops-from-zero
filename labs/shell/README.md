# The bookshop in a container

`shop.sh` teaches the shell a new word, `shop`. It builds the folder `/srv/bookshop` of the lesson "The shell and the file system" again.

1. Start a container: `docker run -it --rm --network none --hostname bookshop python:3.13-slim bash`
2. Make sure that the prompt begins with `root@bookshop`. The lines delete folders, so use them only there.
3. Paste the lines of `shop.sh`, and type `shop`.
4. To end, type `exit`. The container is then deleted.
