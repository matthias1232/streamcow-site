---
slug: proxy-dns
nav: Proxies and DNS
title: Proxy and SmartDNS per TV provider in StreamCow
description: Send individual TV providers through a proxy or SmartDNS in StreamCow, separately for sign-in, manifest, video and licence. With tests and typical setups.
---
# Proxies and DNS per provider

Many providers only serve their own country. In StreamCow you decide for each provider which route is used to reach it. Nothing changes on your devices, because they only talk to StreamCow.

Follow your provider's terms when doing this. Not every one allows use from abroad or through a proxy.

## Create a proxy

1. Open **Proxies** and click **Proxy**.
2. Enter name and address, for example `socks5h://192.0.2.10:1080` or `http://user:password@192.0.2.10:8080`.
3. **Save**, then use **Test** to see whether the proxy answers.

![Dialog for creating a proxy](d-proxy-add "http, https, socks5 and socks5h are allowed")

With `socks5h` the proxy also resolves host names, which is usually the better choice. Only switch on **VPN (allowed for Plex)** for a proxy that [Plex](doc:plex) should use.

## Assign it to a provider

Open **Proxy** in the menu of the provider's card. You choose per kind of request:

![Proxy dialog of a provider with four selection fields](proxy "Four kinds of requests, each set separately")

| Request | Volume | Note |
|---|---|---|
| **Sign-in & API** | small | providers almost always check the country here |
| **Manifest** | small | same here |
| **Video** | very large | going direct saves proxy traffic if the provider permits it |
| **Licence (DRM)** | small | encrypted channels only |

**Same for all** sets all four at once. Start with that. Once the channel plays, try setting **Video** to **Direct (no proxy)**.

If a single account should take another route, switch on **Own proxies for this identity** there. **Proxies** → **Assignment** gives you the overview.

### Switching on failure

**Failure & switching (experts)** holds two values: how long StreamCow waits for a request before it takes the next source (8 seconds by default), and how long a failed channel is avoided (5 minutes). With a slow proxy the wait can be a little longer.

## SmartDNS

A SmartDNS service only redirects certain names. You create a DNS set for it.

1. **DNS** → **Add DNS set**.
2. Enter **Primary** and preferably **Secondary**. An IP address, a server name or an address like `https://dns.example.net/dns-query` will do.
3. Only switch on **Default for all** if the set should apply to every provider without a proxy.

![Dialog for adding a DNS set](d-dns-add "Both servers should belong to the same service")

Then choose the set on the provider's card at **DNS of the provider**, or for a single account at **DNS of this account**.

![DNS page with one DNS set](dns "A DNS set with two servers, with the rules below")

> [!TIP] SmartDNS services often require you to register your public IP address with them. **Test** shows it and compares the answers with the system DNS.

## What takes precedence?

1. The choice on the individual account.
2. The choice on the provider.
3. The default set, but only without a proxy.

An explicitly chosen DNS set replaces the proxy. **System DNS** keeps it. Plex has no DNS choice, see [Plex through a VPN proxy](doc:plex#plex-through-a-vpn-proxy).
