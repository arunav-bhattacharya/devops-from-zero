# Parcelpost: three servers and one forgotten step

A practice place for Ansible. Three small servers take the payments of the parcel company Parcelpost. A load balancer gives them the payments in turn, and a practice bank says yes to each payment. On `web3`, the certificate of the bank is missing.

You need Docker and [uv](https://docs.astral.sh/uv/).

```bash
./setup.sh                                 # make the keys, and start the servers (one or two minutes at first)
./pay.sh 9                                 # nine payments: each third one fails
uv tool install ansible-core               # install Ansible on this computer
ansible all -m ansible.builtin.ping        # three times pong
ansible-playbook payments.yml --check --diff
ansible-playbook payments.yml
./pay.sh 9                                 # nine labels
./setup.sh down                            # remove the servers, the image and the keys
```

| File | What it is |
|---|---|
| `inventory.ini` | The list of the servers: `web1`, `web2` and `web3` in the group `web` |
| `ssh_config` | The address, the port and the user of each server. SSH and Ansible use this file |
| `ansible.cfg` | The settings of Ansible for this folder |
| `payments.yml` | The playbook: four tasks and one handler |
| `broken.yml` | The same playbook with one small fault, for the task of the lesson |
| `files/` | The files that the servers get. `setup.sh` puts the certificate `bank-ca.crt` here |
| `server/` | The image of a server: Ubuntu 24.04 with systemd, SSH, Python and the payment service |
| `lb.conf`, `bank.conf` | The load balancer and the practice bank, both nginx |

`setup.sh` makes the SSH key and the certificates new on your computer, in the folder `.keys`. Do not put this folder into a repository.

The servers are containers with the setting `privileged`, because systemd needs it. Use this only to practise.
