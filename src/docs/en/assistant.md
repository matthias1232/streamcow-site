---
slug: ai-assistant
nav: AI assistant (MCP)
title: Connect an AI assistant to StreamCow through MCP
description: Connect Claude Code, OpenCode, Codex, Cursor or VS Code to StreamCow through its MCP server and manage channels, guide, Plex, proxies and users.
---
# Connect an AI assistant through MCP

StreamCow has an MCP server built in. Through it an AI assistant runs the administration for you: you write what you want, it searches, sorts and sets things up. This is optional. StreamCow works entirely without AI, and no API key is stored anywhere.

## Connecting

1. Open **MCP** in the administration and enter a name, such as the name of your computer.
2. Choose **Valid for**. If the assistant should only look things up, turn on **Read only**.
3. Click **Create token**. The token is shown only this once, together with the finished entry.
4. Pick your program under **Assistant** and copy the entry there.

![MCP page with the form for a token and the setup](mcp "The finished entry is available for Claude Code, OpenCode, Codex, Cursor and VS Code")

For Claude Code it is a command in the terminal:

```bash
claude mcp add --transport http streamcow \
  https://SERVER:8443/api/mcp \
  --header "Authorization: Bearer scmcp_…"
```

The address belongs to the administration, so it uses port 8443 and not the device port 443. Assistants that only support signing in with OAuth cannot be connected.

### With a self-signed certificate

Many assistants reject a self-signed certificate. Either set up [a certificate of your own](doc:access) or connect over SSH. That needs no token:

```json
{
  "mcpServers": {
    "streamcow": {
      "command": "ssh",
      "args": ["root@SERVER", "docker exec -i streamcow-app-1 python -m streamcow.cli mcp"]
    }
  }
}
```

The assistant then works as the first admin. Append `--read-only` to the command if it must not change anything, or `--username NAME` for another account.

## What you can say

| Request | What happens |
|---|---|
| “Tidy up my channel list.” | Assign free services, merge duplicates, create groups, number everything, best source first |
| “Complete the missing guide.” | Look for channels without a guide in the sources and in easyEPG, add and assign them |
| “Build a channel from Plex with crime shows from the 90s.” | Search the library, mix the episodes, create the 24/7 channel |
| “Send the Joyn sign-in through the proxy DE 1, the video direct.” | Assign the proxy, separately for each kind of request |
| “Which channels have no teletext? Assign matching ones.” | Search the sources for similar names, set match and order |
| “Create a package called Family with live TV and 3 devices and give it to Anna until the end of the year.” | Save the package and assign it with an end date |
| “Pair Anna’s box, the code is ABCD-EFGH.” | Approve the device for the account |
| “Why doesn’t this channel play?” | Look at sources, accounts and the log |

One request covers any number of channels. Ask for a preview before larger changes; the tools have a dry run for that.

Some assistants also offer five ready-made requests of the server as commands: tidy up the channel list, complete the guide, build a 24/7 channel, set up a provider and check the server.

### Good to know

- Channels with a fixed number keep it when you have the list renumbered. Say so if those numbers may change too.
- Sorting by picture quality needs the sources to be measured once. That happens on the [Channels](doc:channels) page under **Quality**.
- Teletext has to be [turned on](doc:epg) on the server. The sources are built in; you choose their order and the match.
- easyEPG fetches new channels in the background. It takes a few minutes until the guide is there.
- Plex only uses proxies marked as VPN. More under [Proxies and DNS](doc:network).

## Permissions and privacy

- A token belongs to your account and can never do more than it. **Revoke** makes it invalid immediately.
- Every change is in the audit log with the name of the token.
- Whatever the assistant looks up and you type goes to its provider. It is better to enter passwords in the web interface yourself.

> [!WARNING] A token without **Read only** is as powerful as your account. Keep it like a password and have deletions shown to you first.
