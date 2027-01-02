---
slug: installation
nav: Installation
title: Install StreamCow: Linux, Docker, Podman, VM or Proxmox
description: Install StreamCow on Linux with one command, as a ready-made VM, as a Proxmox container or with Docker Compose. With requirements and all options.
---
# Install StreamCow

There are five ways:

| Option | For whom |
|---|---|
| [One command](#option-1-one-command) | you already have a Linux machine |
| [Ready-made VM](#option-2-ready-made-vm) | you have Proxmox, VMware, Hyper-V or VirtualBox and do not want to look after a system |
| [Ready-made Proxmox container](#option-3-ready-made-proxmox-container) | you have Proxmox, lighter than a VM. [Guide with pictures](doc:proxmox) |
| [Unattended Linux](doc:unattended) | you want to set up Ubuntu, Debian, RHEL or a relative from scratch |
| [Compose file](doc:compose) | you manage your containers yourself, for example with Portainer |

## Requirements

| | |
|---|---|
| System | 64-bit Linux, Intel/AMD or ARM. On Windows and macOS you need a VM. |
| Software | Docker with Docker Compose, or Podman with podman-compose. If both are missing, the command installs one. |
| Resources | The ready-made VM needs at least 2 cores, 4 GB RAM and a 20 GB disk. That is a good guideline in general. Recordings need extra space. |
| Free ports | 443, 8443, 5000 and 4000 (all can be changed), plus 5433, 8248, 8249, 5001, 4001 and 2019 internally |
| Network | The server needs internet access, but the ready-made VM and the Proxmox container can be set up without it. A fixed IP address in your home network is strongly recommended. |

### On which Linux?

| Distribution | Versions |
|---|---|
| Ubuntu | 22.04, 24.04, 26.04 |
| Debian | 12, 13 |
| Rocky Linux | 9, 10 |
| AlmaLinux | 9, 10 |
| RHEL | 9, 10 |
| Fedora | current version |

On these the command installs Docker by itself. It has been tried on Ubuntu, Debian, Rocky Linux 9 and 10 and AlmaLinux 10; RHEL uses the same packages. On other distributions install Docker or Podman yourself first, instructions are at [Docker](https://docs.docker.com/engine/install/).

## Option 1: one command

```installer
```

The command downloads StreamCow, starts it together with the database, HTTPS, Telerising and easyEPG, and creates the user `admin`. If Docker and Podman are missing, it installs Docker first. If a firewall is running (firewalld or ufw), it opens the four ports. This takes a few minutes. If you are root already, leave out `sudo`.

At the end the terminal shows a summary:

```text
------------------------------------------------------------
  StreamCow is running.

  Admin:      https://192.168.1.10:8443
  Kodi:       https://192.168.1.10/repo/
  Telerising: https://192.168.1.10:5000
  easyEPG:    https://192.168.1.10:4000

  User:       admin
  Password:   …
------------------------------------------------------------
```

> [!WARNING] The password is shown this one time only. Write it down right away.

### With your own domain and a valid certificate

Without further options the server gets a self-signed certificate. That is fine at home, but browsers warn on the first visit. If you own a domain, StreamCow fetches a certificate from Let's Encrypt:

```installer
--host tv.example.org --tls letsencrypt --email you@example.org
```

Two things must be in place before you run it:

- The domain points to your internet connection.
- Your router forwards port 443 from the internet to the server.

Try to settle on address, ports and certificate now. You can change them later, but it takes more effort, see [Address, ports and certificate](doc:access).

### Podman instead of Docker

```installer
--engine podman
```

If only Podman is installed, the command uses it by itself. On RHEL and relatives, podman-compose comes from the EPEL repository, which the command sets up.

### Set up providers without an account right away

ORF ON, Teleboy and Yallo also work without an account. With `--providers` StreamCow adds them on the first start, loads their channels and then fills the guide:

```installer
--providers orfon,teleboych,yalloch
```

Some content only plays in the provider’s country. Add accounts of your own later under [Providers](doc:providers).

### All options

| Option | Default | Meaning |
|---|---|---|
| `--host` | first IP address | name or IP address of the server, without `https://` and port |
| `--tls` | `selfsigned` | `selfsigned` or `letsencrypt` |
| `--email` | empty | contact for Let's Encrypt, optional |
| `--port` | 443 | devices, streams and the viewers' site |
| `--admin-port` | 8443 | administration |
| `--telerising-port` | 5000 | Telerising interface |
| `--easyepg-port` | 4000 | easyEPG interface |
| `--dir` | `/opt/streamcow` | folder for the Compose file and keys |
| `--engine` | Docker, otherwise Podman | `docker` or `podman`, installed if missing |
| `--providers` | empty | providers without an account: `orfon`, `teleboych`, `yalloch`, separated by commas |
| `--backup` | | write a [backup](doc:maintenance#backup) to this file |
| `--with-recordings` | | together with `--backup`: recordings too |
| `--restore` | | restore the backup from this file |
| `--overwrite` | | together with `--restore`: replace existing data |
| `--reset-password` | | new password for `admin` of an existing installation |
| `--lang` | system language | `de` or `en` for the messages |

The form on the [home page](home#install) puts the command together for you.

## Option 2: ready-made VM

If you have no Linux machine, StreamCow sets up its own virtual machine, for example under Proxmox, VMware, Hyper-V or VirtualBox. For Proxmox there is a [guide with pictures](doc:proxmox#vm-with-the-iso). It is based on an original Fedora CoreOS.

Address of the ISO for Intel/AMD:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-vm.iso
```

For ARM:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-vm-arm.iso
```

The addresses stay the same and always lead to the latest version.

> [!NOTE] The download in the [form](home#install) is unlocked as soon as it is available.

1. In the [form](home#install) choose the ready-made VM and download the ISO. It also works as it is, with DHCP. For your own settings, enter host name, network and preferably a public SSH key, then choose the ISO you downloaded. Your browser writes the details into it and saves a new ISO, nothing is transmitted.
2. Create a VM with 2 cores, 4 GB RAM and exactly one disk of at least 20 GB. ARM needs UEFI.
3. Insert the ISO and start the VM. It installs itself and starts StreamCow. No internet access is needed for that, StreamCow is already on the ISO.
4. When it is done, the VM's screen shows the address and the password for `admin`.

Good to know:

- If the disk already holds data, the installer asks on the screen before erasing anything. With several disks it stops and changes nothing.
- The ISO can stay inserted, a finished installation is not overwritten.
- SSH only works with your key: `ssh core@<address>`.
- Updates for StreamCow and CoreOS run by themselves: the first one as soon as the VM has internet access, then every night. Never during a recording.
- If the VM was off or offline at night for more than three days, it catches up as soon as it can.

## Option 3: ready-made Proxmox container

If you have Proxmox VE, a container is the quickest way. It needs less memory than a VM and runs Fedora CoreOS too.

One command in the shell of your Proxmox host creates it:

```bash
curl -fsSL https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox.sh | bash
```

The command downloads the template (about 1 GB), creates the container and starts it. After a few minutes the shell shows the address and the password for `admin`. Without any options the container gets its address by DHCP.

> [!NOTE] The command will work once StreamCow is released.

### With your own details

You can set host name, network, certificate and ports right away:

```bash
curl -fsSL https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox.sh | bash -s -- \
  --hostname tv --ip 192.168.1.50/24 --gateway 192.168.1.1 --dns 192.168.1.1 \
  --host tv.example.org --tls letsencrypt --port 443 --admin-port 8443
```

The [form](home#install) builds the command for you: choose “As a Proxmox container” there. [StreamCow on Proxmox](doc:proxmox) shows every step with a picture.

| Option | Default | Meaning |
|---|---|---|
| `--hostname` | `streamcow` | name of the container |
| `--ip`, `--gateway` | DHCP | fixed address with prefix such as `192.168.1.50/24`, and its gateway |
| `--dns` | from the router, with a fixed address from Proxmox | up to three servers, separated by commas |
| `--bridge`, `--vlan` | `vmbr0`, no VLAN | network in Proxmox |
| `--ssh-key` | | public key for `root`, may be repeated |
| `--timezone` | like Proxmox | for example `Europe/London` |
| `--update-hour` | `3` | start of the two hours for nightly updates |
| `--disk`, `--cores`, `--memory` | `32`, `2`, `4096` | disk in GB, cores, memory in MB |
| `--storage`, `--id` | `local-lvm` or similar, next free one | storage for the disk, number of the container |
| `--host`, `--tls`, `--email`, `--providers` and the ports | | as in [option 1](#option-1-one-command) |

### In the Proxmox interface

This works too, with the defaults for certificate and ports. The [guide with pictures](doc:proxmox#container-in-the-web-interface) shows every click. Address of the template for Intel/AMD:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox.tar.zst
```

For ARM:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox-arm.tar.zst
```

The addresses stay the same and always lead to the latest version.

> [!NOTE] The download will work once StreamCow is released.

Good to know:

- “Nesting” is not nested virtualization. It only allows containers inside the container, and StreamCow consists of several Docker containers. Without it StreamCow does not start. You do not need nested virtualization.
- Not enough memory, or the disk is too small? The console tells you what to change. Setup then continues by itself.
- You can change network, name and password in Proxmox later. They apply from the next start.
- To get in, run `pct enter <number>` on the Proxmox host, or use SSH as `root`, which needs a key. The console asks for a password: set one in the interface when creating the container, or inside it with `passwd`.
- StreamCow and CoreOS update themselves as in the VM. This needs 3.5 GB of free space for a short time.
- If a new CoreOS version does not run, the container goes back to the previous one after 20 minutes.

## Option 4: unattended Linux

The [form](home#install) creates a file with which Ubuntu, RHEL, AlmaLinux, Rocky Linux or a cloud image installs itself together with StreamCow, no questions asked. Steps and requirements: [Install Linux unattended](doc:unattended).

## Option 5: Docker Compose

The [form](home#install) also fills in a Compose file, with keys, ports and folders. Starting, backing up and restoring: [StreamCow with Docker Compose](doc:compose).

## What is running afterwards

| Container | Purpose |
|---|---|
| `app` | server, interface and streaming |
| `db` | PostgreSQL, reachable internally only |
| `front` | Caddy, accepts all outside connections over HTTPS |
| `addons` | Telerising and easyEPG |

Continue with the [first steps](doc:start).
