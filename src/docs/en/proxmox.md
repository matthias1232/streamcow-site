---
slug: proxmox
nav: Proxmox
title: Install StreamCow on Proxmox: VM or container, with pictures
description: Step by step: upload the ISO to Proxmox and create a VM, or create a container with one command. With screenshots, backup and restore.
---
# StreamCow on Proxmox

On Proxmox VE, StreamCow runs as a container or as a VM. Both set themselves up, keep themselves up to date and need no existing Linux.

| | Container | VM |
|---|---|---|
| Memory | uses only what it really needs | always takes its 4 GB |
| Creating it | one command, or the web interface | upload an ISO and click through |
| Right if | you want it simple | you want StreamCow fully separated from the host |

The container is right for most people. The pictures show Proxmox VE 9.

> [!NOTE] The command and the downloads work once StreamCow is released.

## Container with one command

1. Enter your details in the [form](home#install) under “As a Proxmox container” and copy the command.
2. In Proxmox, click your host on the left, open “Shell” and paste the command.

![Shell of the Proxmox host with the command pasted in](p-ct-shell "Paste the command into the host’s shell and press Enter")

3. The command downloads the template, creates the container and starts it. After a few minutes the shell shows the address and the password for `admin`.

![Shell with address and password at the end of the setup](p-ct-done "Done: address and password are in the shell")

All options of the command are listed under [Installation](doc:install#option-3-ready-made-proxmox-container).

## Container in the web interface

This works without the shell too, with the defaults for ports and certificate.

### Download the template

Click a storage on the left, such as `local`, then “CT Templates” and “Download from URL”. Paste the address, click “Query URL” and then “Download”:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox.tar.zst
```

![List of container templates in the storage local](p-ct-list "Storage local, CT Templates")
![Window for downloading from a URL](p-ct-url "Paste the address and query it")

### Create the container

Click “Create CT” at the top right and go through the pages.

1. General: enter a name and a password. Leave “Unprivileged container” and “Nesting” ticked. Without nesting StreamCow does not start.
2. Template: choose the one you just downloaded.

![Container wizard, page General](p-ct-general "General: name and password, nesting stays on")
![Container wizard, page Template](p-ct-template "Choose the template")

3. Disks: 32 GB, more for recordings.
4. CPU and Memory: 2 cores and 4096 MB.

![Container wizard, page Disks](p-ct-disk "A 32 GB disk")
![Container wizard, page Memory](p-ct-memory "4096 MB of memory")

5. Network: set IPv4 to “DHCP”, or to “Static” with a fixed address such as `192.168.1.50/24` and the gateway.
6. Confirm: tick “Start after created” and finish.

![Container wizard, page Network](p-ct-network "IPv4 by DHCP or with a fixed address")
![Summary of the new container](p-ct-confirm "Tick “Start after created”")

Then open the container’s console. After a few minutes it shows the address and the password for `admin`.

![Console of the container with address, certificate and ports](p-ct-console "The console shows address, certificate and ports")

## VM with the ISO

### Upload the ISO

1. Download the ISO in the [form](home#install) under “As a ready-made VM”. For a fixed address or an SSH key, you write your details into it right there.
2. In Proxmox, click a storage on the left, such as `local`, then “ISO Images” and “Upload”.
3. Select the file and click “Upload”. Depending on your network this takes a few minutes.

![List of ISO images in the storage local](p-iso-list "Storage local, ISO Images")
![Upload window with the ISO selected](p-iso-upload "Select the ISO and upload it")

If you need no details of your own, use “Download from URL” with this address:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-vm.iso
```

### Create the VM

Click “Create VM” at the top right and go through the pages. Leave everything not mentioned here as it is.

1. General: enter a name, for example `streamcow`.
2. OS: choose the uploaded ISO. The type “Linux” is already right.

![VM wizard, page General](p-vm-general "General: only the name")
![VM wizard, page OS with the ISO selected](p-vm-os "OS: the StreamCow ISO")

3. System: tick “Qemu Agent”. Proxmox then shows the IP address and shuts the VM down cleanly.
4. Disks: 32 GB, more for recordings. Create only one disk.

![VM wizard, page System](p-vm-system "System: tick Qemu Agent")
![VM wizard, page Disks](p-vm-disk "Disks: one disk of 32 GB")

5. CPU: 2 cores.
6. Memory: 4096 MB.

![VM wizard, page CPU](p-vm-cpu "CPU: 2 cores")
![VM wizard, page Memory](p-vm-memory "Memory: 4096 MB")

7. Network: `vmbr0` is usually right.
8. Confirm: tick “Start after created” and finish.

![VM wizard, page Network](p-vm-network "Network: vmbr0")
![Summary of the new VM](p-vm-confirm "Tick “Start after created”")

### Wait and sign in

Open the VM’s console. It installs itself, restarts and sets up StreamCow. This takes about five to ten minutes.

![Console during the installation](p-vm-install "The installation asks no questions")
![Console with address and password](p-vm-console "Done: address, user and password")

Open the address in your browser and sign in as `admin`. The ISO can stay inserted, it does not overwrite a finished installation.

## Back up and restore

Proxmox backs up the VM or container with all data and recordings.

1. Select the VM or container on the left, then “Backup” and “Backup now”.
2. Leave the mode at “Snapshot”, so StreamCow keeps running.

![Window for a new backup](p-backup "Mode Snapshot: StreamCow keeps running")
![Window for restoring a backup](p-restore "Restoring replaces the current state")

To restore, shut down the VM or container, select the backup in the same place and click “Restore”. This replaces the current state. If the guest is still running, Proxmox refuses.

If the VM or container no longer exists, or you want a second copy, open the storage that holds the backup, go to “Backups” and restore it under a new number.

For regular backups, go to “Datacenter”, “Backup”, “Add”. A second device as the target also protects you if the host fails.

> [!WARNING] Never run the original and the copy at the same time. Both would have the same address and the same recordings scheduled.

A small backup without recordings, which also runs on an ordinary Linux machine, is described under [Updates and backup](doc:maintenance#backup).
