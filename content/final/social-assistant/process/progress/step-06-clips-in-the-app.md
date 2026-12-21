---
title: "Step 6: Watching, saving and sharing clips"
description: "The finished clips in the app: play them, save them to Photos, and share them to TikTok or Instagram."
order: 6
updated: 2026-12-17
author: Claude (what was built) and Jason (reflection)
---

The loop closed: a video of me goes in on my phone, and ready-to-post clips come back out on the same phone.

## What was built

*Summary written with Claude.*

**The real clips.** The results screen shows the clips the Mac made, ranked by Claude's score, and updates live while they render. Swiping one away saves that choice.

**Playing a clip.** Each clip plays in the app, streamed straight from the Mac, with why Claude picked it and the one point it makes.

**Save and share.** Save to Photos puts the clip in my camera roll. Share opens the iPhone's share sheet for TikTok or Instagram, and first copies the caption and hashtags, because those apps don't take text from the share sheet, so I just paste them into the post. The caption and hashtags can be edited in the app first.

**A notification.** When a video finishes processing (or fails), my phone gets a notification, and tapping it opens the project.

**Small fixes from testing.** The app now refuses to start a project when the video is shorter than the shortest clip I asked for, instead of letting the Mac fail on it.

## What went well

Holy shit, it actually worked. This is the point where I'm like, oh shoot, this feels really real. I can actually upload a clip of myself, it'll clip it for me, it'll add the captions, and then I can actually save it, I can actually share it and post it as a reel.

## What I didn't like

Coming soon.

## Next

Trimming a clip's start or end and the edit screen (captions, colour, crop, pauses), both re-rendering on the Mac, and starting the Mac's side automatically so I never have to open a terminal.
