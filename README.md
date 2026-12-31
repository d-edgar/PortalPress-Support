# Portal Press — Ads for WUBER

Portal Press helps you advertise your WUBER captain’s live destination and fare, organize crews and reply to riders in World of Warcraft Forever. This is the public home for the guide, bug reports and feature requests.

[Setup and FAQ](https://d-edgar.github.io/PortalPress-Support/) · [Report a bug](https://github.com/d-edgar/PortalPress-Support/issues/new?template=bug.yml) · [Request a feature](https://github.com/d-edgar/PortalPress-Support/issues/new?template=feature.yml) · [Browse issues](https://github.com/d-edgar/PortalPress-Support/issues)

## New in Portal Press 1.3.0

- [**Ad tracking**](https://d-edgar.github.io/PortalPress-Support/#ads) marks channels where your last ad had a different price or destination. Hover to compare the two offers and check today’s submissions. A gold button means the channel is ready for an updated ad. Posting still takes a click.
- [**Market alerts**](https://d-edgar.github.io/PortalPress-Support/#alerts) flag changes in competition at your stop or two or more active wishes at a stop with no visible driver. Both alerts start off. Choose **Settings → Notifications** on each character.
- [**Favorites**](https://d-edgar.github.io/PortalPress-Support/#insights) keep your regular stops near the top of matching results. The recommendation still follows rider demand. **Gaps** includes stops with even one unserved wish.
- [**Crew count**](https://d-edgar.github.io/PortalPress-Support/#crews) shows how many saved members have joined. Hover for missing names, offline members and promotions. **Use current crew** starts a draft from grouped WUBER crew members.

Saved crews, channel waits and preferences carry over from 1.2.8. Ad tracking starts with the next submission on each character. Counts reset at local midnight and exclude Community drafts and failed submissions.

[![Portal Press 1.3.0 sample showing the previous fare and daily channel counts](assets/channel.webp)](https://d-edgar.github.io/PortalPress-Support/#ads)

## Compare local fares

- [**Other drivers at your stop**](https://d-edgar.github.io/PortalPress-Support/#fares) shows the number of other drivers and the lowest open fare below your streak. Hover to compare your fare with the lowest open price and check the age of up to five listings. Each character reads its own WUBER data at the captain’s stop, even if the messenger is in town.
- **Lowered your fare from 3g to 2g?** Riders can book at 2g as soon as they receive the update. For riders who saw 3g, [WUBER may still sort your listing at 3g](https://github.com/WuberAddon/wuber/blob/1d9f773de3bed4e7eb93f53f5c4fd8fc2a0186f6/Wuber/Net/Beacons.lua#L153-L182) for up to ten minutes. The gold countdown estimates the time left. You can still post when your channel is ready.
- Open [**Help**](https://d-edgar.github.io/PortalPress-Support/#help) in expanded view for quick guides to fares, market insights, ads, crew setup and replies.

## Market Insights and updates

Click [**Insights**](https://d-edgar.github.io/PortalPress-Support/#insights) below the channels in compact view or at the top of the expanded panel. The guide lets you try all six views with sample data.

- **Top picks**, **Demand** and **Gaps** show where riders are asking to go and which active wishes have no visible driver.
- **Value** compares earning potential. **Rivals** finds stops with demand and fewer drivers. **Earnings** shows seven days of actual trade payments on this WUBER account.
- [**Update notifications**](https://d-edgar.github.io/PortalPress-Support/#notifications) are on by default. When two characters in your group or guild report the same newer version, the header highlights it and you get a local reminder at most once a day. Turn it off under **Settings → Notifications** on any character. Install releases through [CurseForge](https://www.curseforge.com/wow/addons/portal-press-ads-for-wuber).

## Captain shortcuts

On your WUBER captain, open **Crew** and **Settings** in one click. The shortcuts sit below the channel buttons in [compact view](https://d-edgar.github.io/PortalPress-Support/#compact) and together at the top in expanded view. **Back** returns you to your previous view.

If WUBER minimizes while you’re editing, click the matching shortcut to resume your draft. Paired messengers and helpers still expand Portal Press to open **Settings**. [Find the captain shortcuts](https://d-edgar.github.io/PortalPress-Support/#shortcuts).

## Window and reply preferences

- [Minimize with WUBER](https://d-edgar.github.io/PortalPress-Support/#windows) keeps your ad buttons beside the mini driver controls. Reopen the phone to restore your previous view, position and unsaved edits. Turn off **Settings → Match WUBER’s window size** to keep your preferred size on that character.
- [Set your reply delay](https://d-edgar.github.io/PortalPress-Support/#replies) under **Settings → Thank-you replies**. Choose a whole number from 0 to 30 seconds. The default is two seconds. Use 0 for an immediate reply.

## From FelFare in 1.2.2

- [Saved crews](https://d-edgar.github.io/PortalPress-Support/#crews) let the captain save up to eight characters per crew, invite missing members, convert a party to a raid and promote assistants. Switching crews keeps your WUBER pairings. Use **Review WUBER** to change them separately.
- [Thank-you replies](https://d-edgar.github.io/PortalPress-Support/#replies) are **on by default** for captains, messengers and helpers. The character who receives a matching whisper replies at most once per rider every two minutes. Open **Settings → Thank-you replies** on that character to customize the reply, phrases and optional endings, or turn replies off.

## Getting started

1. Enable [WUBER](https://www.curseforge.com/wow/addons/wuber) on the captain and each advertiser. Enable [Portal Press](https://www.curseforge.com/wow/addons/portal-press-ads-for-wuber) on each character that posts ads or replies to riders, and on the captain to manage crews.
2. Pair your crew in WUBER and have the captain lead. In WUBER 3, enable **Choose who summons** and select only the captain. Open **Sell summons** with two paired helpers nearby.
3. Portal Press opens and hides with WUBER. If you closed it separately, click its minimap icon or type `/portalpress`. Choose **Settings → Channels** and save your joined channels.
4. Hover to check the destination, fare and message before clicking a channel. Community posts open a draft that you confirm with Enter.

## Reporting a problem

Check [existing issues](https://github.com/d-edgar/PortalPress-Support/issues?q=is%3Aissue) first. Open **Settings → Report a bug** and copy the template. Paste it into the bug form and fill in the steps, expected result and actual result. If the panel won't open, send the details you have.

**Issues are public.** Remove player names, private messages and account details. Avoid posting full logs or saved settings.

Portal Press is an independent companion. WUBER handles bookings, rider invitations and rides. This repository contains support materials only.
