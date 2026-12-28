# Parcelpost: one address in two places

A practice place for Ansible roles, variables and Vault. Three small servers take parcels and send an email with the tracking number. The old mail server is switched off. The new address is in `group_vars`, but no email comes, because the role has a stronger value.

You need Docker and [uv](https://docs.astral.sh/uv/). Stop the practice place of the folder above first, or both use memory at the same time.

```bash
uv tool install ansible-core               # install Ansible on this computer
./setup.sh                                 # make the keys, and start the servers (one or two minutes at first)
./parcels.sh                               # three customers bring a parcel
./inbox.sh                                 # the new mail server: no email
ansible-playbook site.yml                  # changed=0
./setup.sh down                            # remove the servers, the image, the key and the password
```

| File | What it is |
|---|---|
| `site.yml` | The playbook: the group `web` gets the role `mail` |
| `group_vars/web.yml` | The values for all servers of the group `web` |
| `host_vars/web3.yml` | One value only for `web3` |
| `roles/mail/` | The role: tasks, template, handler, `defaults` and `vars` |
| `inventory.ini`, `ssh_config`, `ansible.cfg` | The list of the servers, the way to them, and the settings of Ansible |
| `server/` | The mail service of the three servers, and the practice mail server |

`setup.sh` makes the SSH key in the folder `.keys` and the password of the Vault in the file `.vault_pass`. `.gitignore` names both. All passwords here are invented texts for practice.

To start from the beginning, put the files back with `git checkout .`, and run `./setup.sh down` and `./setup.sh`.

The servers are containers with the setting `privileged`, because systemd needs it. Use this only to practise. The practice mail server has no encrypted connection. A real one needs it.
