---
slug: access
nav: Address, ports, certificate
title: StreamCow ports, certificate and watching on the go
description: Which ports StreamCow needs, how to watch safely while travelling, open the administration to chosen addresses and get a Let's Encrypt certificate.
---
# Address, ports and certificate

StreamCow strictly separates what devices need from the administration. Only a single port belongs on the internet.

## The four ports

| Port | For | Reachable from |
|---|---|---|
| 443 | devices, streams, channel lists, Kodi repository, viewers' site | everywhere |
| 8443 | administration | home network and allowlist only |
| 5000 | Telerising interface | home network and allowlist only |
| 4000 | easyEPG interface | home network and allowlist only |

All four speak HTTPS only and share the same certificate.

## Watching on the go

1. In your router, forward only port 443 to the server.
2. Point a domain to your connection. If your IP address changes, a dynamic DNS service helps.
3. Get a valid certificate, see below.
4. Enter the domain under **Settings** → **Access** in **Fixed hostname (optional)** and click **Apply hostname**.

From then on the fixed hostname is used in every address StreamCow hands out: channel lists, stream access, pairing and the Kodi repository. If you leave it empty, the name you are currently using to open the server applies.

![Settings, Access tab, with hostname, allowlist and proxies](d-set-access "Settings, “Access” tab")

> [!TIP] If the domain works on the go but not at home, your router does not support NAT loopback. Add the domain with the server's local IP address to your router or DNS server.

## Opening the administration to the outside

From outside, the administration only answers addresses you explicitly allow.

1. Open **Settings** → **Access**.
2. At the **Allowlist**, click **+ Entry**. IPv4 and IPv6 addresses, ranges and DNS names are allowed. **+ My address** adds the one you are using right now.
3. **Applies to** decides whether the entry covers everything or only administration, Telerising or easyEPG.
4. Click **Save and apply**, then **Confirm** within the time shown. Without confirmation StreamCow restores the old rules so you cannot lock yourself out.

StreamCow resolves DNS names again regularly, which is handy for changing addresses.

If you did lock yourself out, this command on the server clears the list:

```bash
cd /opt/streamcow
docker compose exec app python -m streamcow.cli access-reset
```

## Your own reverse proxy

If there is a proxy of your own in front of StreamCow, enter its address under **Trusted proxies**, one per line. Only then does the visitor's real address from `X-Forwarded-For` count. Without it StreamCow only sees the proxy.

The proxy has to connect to StreamCow over HTTPS and pass on the original host name.

## Certificate

| Kind | Suited for |
|---|---|
| Self-signed | home network. Browsers warn once, in Kodi you turn on **Trust any certificate**. |
| Let's Encrypt | your own domain. No warnings, StreamCow renews it by itself. |
| Your own certificate | if you already have one, such as a wildcard certificate |

The easiest time to choose is during [installation](doc:install).

### Changing the certificate later

There is no dedicated page for this in the interface yet. It does work through the built-in API page, which uses your login:

1. Sign in as admin and open `https://<server>:8443/docs`.
2. Find the right entry and click *Try it out*.
3. Fill in the values and click *Execute*.

Let's Encrypt over port 443, with `POST /api/system/acme/request`:

```text
{ "method": "tls-alpn", "domains": ["tv.example.org"], "email": "you@example.org" }
```

Upload your own certificate with `POST /api/system/certificate/upload`. With `"check_only": true` it is only checked.

If you cannot open port 443 or need a wildcard certificate, Let's Encrypt also works over DNS: store the credentials with `PUT /api/system/acme/providers/{provider}`, then request the certificate with the method `dns-api`. Cloudflare, Hetzner, deSEC, DuckDNS and AutoDNS are supported.

## Changing ports later

The ports of Telerising and easyEPG are under **Settings** → **Access**. **Apply port** saves them.

Ports 443 and 8443 are changed on the same API page with `PUT /api/system/access`. A new administration port has to be confirmed at its new address within 60 seconds, otherwise the old one returns. After changing the device port, paired devices need the new address.
