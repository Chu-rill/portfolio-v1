---
title: Setting Up My Homelab with Ubuntu Server
description: No WiFi, no working Ethernet, and a missing package. How I got a fresh Ubuntu Server install online, reachable over SSH, and using its whole drive.
date: 2026-12-22
tags: [homelab, linux, ubuntu server, networking]
cover: /images/blogs/homelab-setup/2.webp
coverSize: 1200x675
coverAlt: My homelab machine running Ubuntu Server.
draft: false
---

I wanted a server of my own at home, somewhere to run my backend projects without depending on a hosting provider for everything. So I took a machine, installed Ubuntu Server on it, and expected the hard part to be over.

Then I logged in and found out I had no internet.

This post covers what it took to go from a fresh install to a server I can actually use: getting WiFi working, connecting over SSH, and claiming the disk space Ubuntu leaves unused.

![The machine I'm using for my homelab](/images/blogs/homelab-setup/1.webp)

## Installing Ubuntu Server

I installed Ubuntu Server from a USB stick. There's no desktop, just a terminal, which suits a machine that will spend its life being controlled from another computer.

One tip before you go further: **don't wipe that USB stick after the install.** It ended up saving me.

![The Ubuntu Server installer running from the USB stick](/images/blogs/homelab-setup/3.webp)

## The first problem: no WiFi

My first thought was that Ubuntu couldn't see my WiFi card. You can check that with:

```bash
ip link
```

WiFi interfaces usually start with `wl`. Mine showed up as `wlo1`, so the card was detected and the driver was fine. The real problem was a missing package:

```bash
dpkg -l wpasupplicant
```

The last line of the output started with `un`, which means not installed. `wpasupplicant` is what handles the login to a password-protected WiFi network. Without it, the card works but can't join anything.

![Terminal output showing wpasupplicant is not installed](/images/blogs/homelab-setup/4.webp)

So I needed the internet to install the package that would give me the internet.

## Trying Ethernet

The obvious fix is to plug in a cable, install the package, and unplug it again:

```bash
sudo apt update && sudo apt install -y wpasupplicant
```

If Ethernet works for you, do this and skip the next section. For me it didn't. The cable was in the router, but there were no lights on the port and I couldn't get online.

If you're stuck at the same point, you can ask Linux whether it detects a cable at all. Replace `enp0s25` with your own Ethernet interface from `ip link`:

```bash
cat /sys/class/net/enp0s25/carrier
```

`1` means there's a link. `0` means there isn't, so try another router port or another cable.

![The Ethernet cable plugged into my router](/images/blogs/homelab-setup/5.webp)

## The fix: installing from the USB stick

The Ubuntu installer carries a set of packages on the USB stick itself, and `wpasupplicant` is normally one of them. That means you can install it with no internet at all.

**1. Find the USB stick.** Plug it in and run:

```bash
lsblk
```

Look for the partition that matches your USB's size. Mine was `sdb1`. Yours may be different, so use your own name in the next command.

<!-- ![lsblk output showing the internal drive and the USB installer](/images/homelab-lsblk-usb.jpeg) -->

**2. Mount it and look for the package:**

```bash
sudo mount /dev/sdb1 /mnt
find /mnt/pool -name "wpasupplicant*"
```

A warning that it was mounted read-only is normal.

**3. If that prints a `.deb` file, install it with its dependencies:**

```bash
sudo dpkg -i $(find /mnt/pool -name "wpasupplicant_*.deb" -o -name "libpcsclite1_*.deb" -o -name "libnl-*.deb")
```

Use the same USB you installed from, so the package versions match your system.

**4. Check that it worked:**

```bash
dpkg -l wpasupplicant
```

The last line should now start with `ii` instead of `un`.

<!-- ![Terminal output showing wpasupplicant is now installed](/images/homelab-wpasupplicant-installed.jpeg) -->

**5. Unmount the USB before pulling it out:**

```bash
sudo umount /mnt
```

## Connecting to WiFi with Netplan

Ubuntu Server manages its network through **Netplan**, which reads YAML files. I created one for WiFi:

```bash
sudo nano /etc/netplan/60-wifi.yaml
```

```yaml
network:
  version: 2
  renderer: networkd
  wifis:
    wlo1:
      dhcp4: true
      optional: true
      access-points:
        "YourWiFiName":
          password: "YourWiFiPassword"
```

Swap in your interface name, WiFi name and password, matching capitals exactly. Save with `Ctrl+O`, `Enter`, then `Ctrl+X`.

The `optional: true` line tells the server not to hold up booting while it waits for WiFi.

**Watch the indentation.** This caught me. I had `password` lined up with the WiFi name, when it needs to sit two spaces further in. YAML uses that spacing to know the password belongs to that network. Use spaces, not tabs.

<!-- ![My Netplan WiFi config, with the network name and password hidden](/images/homelab-netplan-config.jpeg) -->

The file contains your WiFi password, so make it readable by root only, then check it for mistakes:

```bash
sudo chmod 600 /etc/netplan/60-wifi.yaml
sudo netplan generate
```

If `generate` prints nothing, the file is valid. Apply it and give it about 10 seconds:

```bash
sudo netplan apply
sleep 10
```

Then test it:

```bash
ip a show wlo1
ping -c 3 google.com
```

You want to see an `inet` address on `wlo1` and replies from the ping.

<!-- ![A successful ping over WiFi](/images/homelab-ping-success.jpeg) -->

## Setting up SSH

With the network working, the next step was to stop needing a keyboard and screen attached to the server. SSH lets me control it from my own computer.

If you didn't tick the OpenSSH option during the install, add it now:

```bash
sudo apt update
sudo apt install -y openssh-server
sudo systemctl enable --now ssh
```

Next, get the server's IP address:

```bash
hostname -I
```

That's a **capital** `I`. The lowercase version often returns `127.0.1.1` on Ubuntu, which only means "this machine" and is no use from anywhere else.

Then, from another computer on the same network:

```bash
ssh your-username@192.168.x.x
```

Type `yes` the first time it asks about the fingerprint, enter your password, and you're in.

![Connected to the server over SSH from my own computer](/images/blogs/homelab-setup/6.webp)

Two things worth doing while you're here:

- **Reserve the IP address in your router's DHCP settings.** Otherwise it can change, and your SSH command stops working.
- **Use an SSH key instead of a password.** If you already have one, `ssh-copy-id your-username@192.168.x.x` copies it to the server. If not, run `ssh-keygen` first.

## Claiming the rest of the drive

Here's something I didn't expect: **Ubuntu Server doesn't use all of your disk by default.** With the installer's default LVM layout, it can leave a good part of the drive unallocated.

Start by checking what you have:

```bash
lsblk
df -h
sudo vgs
```

- `lsblk` shows the size of the physical drive.
- `df -h` shows how much space the system can actually use.
- `sudo vgs` shows the unallocated space in the `VFree` column.

<!-- ![Disk layout before expanding, with unallocated space in VFree](/images/homelab-disk-before.jpeg) -->

It helps to picture LVM as layers. The **physical volume** is the partition on the disk, the **volume group** is a pool of space made from it, and the **logical volume** is the slice of that pool your system lives on. The filesystem sits on top.

### If `VFree` shows free space

This is the usual case after a fresh install. Grow the logical volume, then grow the filesystem to match:

```bash
sudo lvextend -l +100%FREE /dev/ubuntu-vg/ubuntu-lv
sudo resize2fs /dev/ubuntu-vg/ubuntu-lv
```

You need both. The first makes the slice bigger, and the second lets the filesystem use the new space. It works while the server is running, with no reboot.

`resize2fs` is for ext4, which is what the installer uses by default.

### If the disk itself got bigger

This applies if you cloned to a larger drive or enlarged a virtual disk. The partition has to grow first, then LVM needs to be told about it. Back up anything important before you change partitions, and check the names against `lsblk`. Here the LVM partition is number 3 on `sda`:

```bash
sudo growpart /dev/sda 3
sudo pvresize /dev/sda3
sudo lvextend -l +100%FREE /dev/ubuntu-vg/ubuntu-lv
sudo resize2fs /dev/ubuntu-vg/ubuntu-lv
```

Either way, run `df -h` again and the root filesystem should now be close to the full size of your drive.

<!-- ![df -h after expanding, showing the full drive in use](/images/homelab-disk-after.jpeg) -->

## What I learned

- **Keep the installer USB.** It doubles as an offline package source.
- **"No WiFi" doesn't always mean a driver problem.** My card was fine. One package was missing.
- **YAML spacing matters.** Two spaces can be the difference between online and offline.
- **Check your disk after installing.** You may have more space than Ubuntu is showing you.

## What's next

Right now it's a server that's online, reachable, and using its whole drive. Next I want to run my backend APIs on it with Docker, each with its own URL, so the frontends I deploy on Vercel can talk to them.

It isn't fancy yet, but it's mine, and I understand it better because it didn't work the first time.

If you're running a homelab, I'd love to hear what you host on it and what you'd set up first.

![Connected to the server over SSH from my own computer](/images/blogs/homelab-setup/7.webp)
