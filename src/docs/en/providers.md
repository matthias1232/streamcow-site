---
slug: providers
nav: Providers
title: Add TV subscriptions to StreamCow: Zattoo, Joyn & co.
description: How to add Zattoo, Joyn, waipu.tv, ORF ON and other TV subscriptions to StreamCow, use several accounts and set the number of simultaneous streams.
---
# Providers: your TV subscriptions

A provider is a streaming service StreamCow signs in to with your account. Once it is set up, StreamCow takes care of session, channel list and guide.

![Providers page with cards for several sources](providers "Every source has a card with state, channels and actions")

## Built-in providers

| Country | Provider | Sign-in |
|---|---|---|
| Germany | Joyn, PŸUR, waipu.tv | account |
| Germany | Zattoo | account or anonymous |
| Austria | Joyn, simpliTV, xploreTV | account |
| Austria | Zattoo | account or anonymous |
| Austria | ORF ON | none |
| Switzerland | Teleboy, Zattoo | account or anonymous |
| Switzerland | Yallo | none |

More providers such as o2 TV, blue TV Air or Salt TV come through [Telerising](doc:telerising). How far back you can rewind with each one is listed on the [home page](home#providers).

Most providers only serve their own country. If your server is somewhere else, you need a [proxy or SmartDNS](doc:network).

## Add a provider

1. **Providers** → **Add provider**, then choose the service.
2. Under **Sign-in method** pick **With my account** or, where possible, **Without account**. Anonymous access has fewer channels and a single stream.
3. **Account name** helps if you have several accounts with the same provider. You can leave it empty.
4. **Sign in**. If the provider asks for a code by email or SMS, StreamCow asks you for it.
5. StreamCow fetches the channels, matches them with existing ones and creates the rest.

## Simultaneous streams and identities

Your subscription allows a certain number of simultaneous streams. StreamCow has to know it so that it can switch to another source in time. Enter the number under **Login & streams** if it was not detected.

Some providers count devices instead of streams. That is what **+ Identity** is for: the same login, but one more device at the provider. Anonymous accounts get an extra stream this way too. By default each provider may have only one anonymous identity, [`STREAMCOW_ANON_IDENTITIES`](doc:env#streamcow-anon-identities) allows more.

> [!NOTE] Never enter more streams than your plan allows. The provider would cut off playback and StreamCow would treat the source as faulty.

## What the card tells you

| Shown | Meaning | What to do |
|---|---|---|
| **signed in** | all good | nothing |
| **code needed** | the provider is waiting for a confirmation | **Enter code** |
| **sign-in needed** | session expired or password changed | **Sign in again** |
| **error** | the provider does not answer as expected | **Check**, then [troubleshooting](doc:trouble) |
| **paused** | stopped by you | **Resume** |

**Pause** takes a source out for a while without deleting anything. **Remove** deletes the account including the stored password. If the provider comes back later, its channels return to their old places.

## Automatic upkeep

StreamCow keeps channel lists and sessions up to date by itself. The intervals are under **Settings** → **Automation**: **Channel lists (minutes)** defaults to 360 and **Check sessions (minutes)** to 60. 0 turns a run off.

![Settings, Automation tab](d-set-auto "Settings, “Automation” tab")
