---
title: "Step 5: Uploading from my phone"
description: "Sending a video from the iPhone to the Mac over Wi-Fi, and watching it turn into clips live."
order: 5
updated: 2026-12-21
author: Claude (what was built) and Jason (reflection)
---

The first time the app did something real: I chose a video on my phone, and the Mac received it and started working on it while the app showed each stage as it happened.

## What was built

*Summary written with Claude.*

**Sending the video.** The phone cuts the video into 50 MB parts and hands all of them to iOS as background uploads, so the upload keeps going after I leave the app. The parts can arrive in any order. If the connection drops or the app is closed early, the app asks the Mac which parts it already has and sends only the rest. When the last part arrives, the Mac joins them and starts the job by itself, even if the app is closed by then.

**Watching it live.** The processing screen and the project list update on their own as the worker on the Mac moves through transcribing, picking and rendering, through Supabase's live updates.

**Signing in.** The app now has an account screen with sign in, create account and forgot password. Anyone can make an account, but the Mac only accepts videos from my own.

![The account screen: create an account, and forgot password](_images/m4-sign-in.jpg)

**Settings.** Light, dark, or follow the phone; the Mac's address with a connection test; and sign out.

**No more polling.** The worker used to ask the database every 5 seconds whether there was anything to do. I asked why it had to keep asking when the phone usually isn't sending anything. Now the Mac's upload service wakes the worker the moment a video has arrived, and the worker otherwise waits without doing anything.

**Tested.** A 21-second, 50 MB video from my phone, plus a 1 GB test on the Mac with two parts deliberately lost and resent.

## What went well

Coming soon.

## What I didn't like

Coming soon.

## Next

Watching the finished clips in the app, saving them to Photos, sharing them to TikTok, and a notification when they're ready.
