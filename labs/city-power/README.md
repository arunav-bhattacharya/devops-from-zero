# labs/city-power: a certificate that ended, and two copies of an app

The server of a small electricity company, on your laptop. nginx stands in front, and a payment app answers behind it.

| Path | What it is |
|---|---|
| `compose.yaml` | The server: nginx and the copies of the app. They share one network, as programs on one server do |
| `conf/pay.conf` | The settings of nginx for one copy of the app |
| `steps/two-copies.conf` | The settings for two copies |
| `app.py` | The payment app. `python3 app.py 1` starts copy 1 on port 8001 |
| `certs.sh` | Makes a small authority for practice and a certificate: `old` ended yesterday, `new` has 60 days left |
| `renew.sh` | The renewal. One line is missing: the reload |
| `check-door.sh` | Asks the server for its certificate. It fails when fewer than 14 days are left |
| `laptop.curl` | Settings for curl: it trusts the practice authority and finds the server on your laptop |
| `listen.py` | Prints the first bytes of a connection, as a computer on the way can read them |

```bash
docker compose run --rm web ./certs.sh old
docker compose up -d
docker compose exec web ./certs.sh new
curl -K laptop.curl -I https://pay.citypower.example
```

The last command says that the certificate has expired. The new file is on the disk, but nginx did not load it.

The folders `ca` and `certs` have private keys. The file `.gitignore` keeps them out of Git. Do not add the practice
authority to the trusted authorities of your computer: `laptop.curl` gives it to curl only.

The end: `docker compose --profile two down`, then `rm -rf ca certs`.

You need Docker, `curl`, `openssl` and `python3`. The server uses ports 20110 and 20111, and `listen.py` uses port 20112.
