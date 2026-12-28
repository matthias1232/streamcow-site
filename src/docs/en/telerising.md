---
slug: telerising
nav: Telerising and easyEPG
title: Using Telerising and easyEPG in StreamCow
description: Telerising and easyEPG are already built into StreamCow. How to add o2 TV, blue TV, Salt TV and more, and how to fetch missing guide data for channels.
---
# Telerising and easyEPG

Both programs are preinstalled in the StreamCow image and already connected. Telerising adds many more TV providers, easyEPG supplies guide data for channels that have none. You don't have to install anything else.

![Settings, Services tab, with Telerising and easyEPG](services "Settings, “Services” tab: both are running")

## Add a provider through Telerising

1. Open **Settings** → **Services** and use **Show** at Telerising to see its password.
2. Click **Manage providers in Telerising**. The interface opens on port 5000.
3. Sign in there with the password and add your provider with your own login.
4. After a few seconds it appears in StreamCow under **Providers**, tab **Telerising**.

![Telerising interface with a signed-in provider](telerising "Telerising: status OK means the provider is signed in")

Telerising covers o2 TV, 1&1 TV, M-net TVplus, NetTV, blue TV Air, Salt TV, SAK TV, Monaco Telecom TV and others. The full list is on the [home page](home#providers).

## The card in StreamCow

Every provider becomes a provider of its own, with its own priority, streams and proxies.

![Card of a Telerising server with status lights](trcard "The lights show whether Telerising is reachable, signed in and has its provider list")

- **Choose providers** decides which ones StreamCow uses, with how many streams and which priority.
- **Sync now** picks up changes immediately.
- StreamCow checks everything every 30 seconds. While a provider is down, StreamCow uses other sources.

## Connect your own Telerising

If you already run Telerising, choose **Telerising API** under **Add provider**. Enter address and password and click **Scan**. Then select the providers and confirm with **Apply**.

## Password, API code and exit

All under **Settings** → **Services**:

- **Password** protects the Telerising interface. Changing it restarts Telerising briefly, StreamCow bridges running channels.
- **API protection code** keeps others from fetching channel lists straight from Telerising. StreamCow adapts by itself.
- **Telerising internet exit** sends all Telerising providers through a proxy. Teleboy, for example, needs an exit in Switzerland there.

## easyEPG

easyEPG fetches guide data for channels whose provider has none.

1. Click **Open easyEPG** under **Settings** → **Services**.
2. Select your channels there and save.
3. Back in StreamCow, **Fetch guide now** starts the first run.

![easyEPG interface with channel list and running download](easyepg "easyEPG: the chosen channels while the guide is loading")

StreamCow imports the result as an EPG source. How sources and channels are matched is explained in [Guide and teletext](doc:epg).

easyEPG has no password by default but is only reachable from your home network. If you set one, the user name is `streamcow`.

## Turning off and updating

If you don't need one of them, switch **Enabled** off. New versions arrive with StreamCow [updates](doc:maintenance).

Thanks to sunsettrack4 and DEvmIb for both projects. Help with Telerising and easyEPG themselves is available in the [Kodinerds forum](https://www.kodinerds.net/thread/72127/) (in German).
