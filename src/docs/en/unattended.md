---
slug: unattended
nav: Unattended Linux
title: Install Linux with StreamCow unattended
description: Install Ubuntu, RHEL, AlmaLinux, Rocky Linux or a cloud image together with StreamCow and no questions asked, using autoinstall, Kickstart or cloud-init.
---
# Install Linux unattended

A small second ISO answers every question of the installer. You end up with an ordinary Linux of your choice with StreamCow in it. If you do not want to look after the system at all, take the [ready-made VM](doc:install#option-2-ready-made-vm), it updates itself.

## Which system?

| System | What you need | Method |
|---|---|---|
| Ubuntu Server 22.04, 24.04, 26.04 | the regular server ISO | autoinstall |
| RHEL, AlmaLinux, Rocky Linux 9 and 10 | the “minimal” or “DVD” ISO | Kickstart |
| Debian and others | a cloud image or a rented server | cloud-init |

RHEL 10 and its relatives need a processor from about 2013 or later (x86-64-v3). Older ones run the `x86_64_v2` edition of AlmaLinux 10, where StreamCow uses Podman.

## Generate the file

1. In the [form](home#install) choose “Linux that installs itself” and your system.
2. Enter host name, network and user. You need a password or an SSH key, otherwise you cannot get in later.
3. Click “Save the small ISO”.

> [!WARNING] A password is readable in the file. Change it with `passwd` after your first login and delete the small ISO.

## Install

> [!WARNING] All disks in the machine are erased. Disconnect any others first.

1. Create a VM with 2 cores, 4 GB RAM and a disk of at least 20 GB.
2. Insert the installation ISO into the first drive and the small ISO into a second one. In Proxmox: select the VM, “Hardware”, “Add”, “CD/DVD Drive”.
3. Boot from the installation ISO.

Ubuntu asks once “Continue with autoinstall?”, type `yes`. Other messages sometimes push the question away, press Enter to see it again. RHEL, AlmaLinux and Rocky Linux ask nothing.

After the restart the machine downloads StreamCow. The address and the password for `admin` then appear on the screen and here:

```bash
sudo cat /root/streamcow-install.log
```

If it does not work right away, for example because there is no internet yet, the machine tries again every 30 seconds.

## Rented server and cloud image

Copy the text from the form into your host’s “User data” or “Cloud-init” field before you create the server. The host configures the network card, so leave it on DHCP in the form.

A cloud image at home starts with the small ISO in its drive. That also carries a fixed IP address if you entered one.

> [!WARNING] A rented server can be reached from the whole internet. The administration, Telerising and easyEPG only answer from there once you allow your address, see [Address, ports and certificate](doc:access).

## Afterwards

Updating, backing up and restoring work as with the [one-command installation](doc:maintenance).
