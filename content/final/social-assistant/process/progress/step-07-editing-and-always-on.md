---
title: "Step 7: Editing clips, saved styles and always on"
description: "Fine-tuning a clip from the phone, saving looks per account, and a Mac that runs Clipper without a terminal."
order: 7
updated: 2026-12-21
author: Claude (what was built) and Jason (reflection)
---

The last milestone of v1: clips can be fixed from the phone, looks can be saved and reused, and the Mac's side starts by itself.

## What was built

*Summary written with Claude.*

**Trimming.** On a clip's screen, the start and end can each move up to 2 seconds from where Claude picked. The Mac re-renders just that clip in about a minute, and the old version stays until the new one is ready.

**The edit screen.** Captions (position, font, size, colours, outline, shadow), colour (brightness, contrast, saturation), crop (zoom and shift the vertical frame when it framed me badly) and pauses. The preview is drawn over a clean frame of my video, so I can see the captions in place before sending it to the Mac.

![The edit screen, with the caption, colour, crop and pause settings in tabs](_images/m6-edit-tabs.jpg)

![A clip after the Mac re-rendered it with a different caption font](_images/m6-edit-result.jpg)

**Channels and styles.** A channel is one of my social accounts, and each can have several saved styles, with one as its default. A look made on the edit screen can be saved as a style, then picked when starting a new video or tapped on another clip. Two channels can't share a name.

**"Can't reach your Mac."** When the phone can't find the Mac, the app says so, lists what to check, and won't start an upload until the Mac answers.

**Always on.** The API and worker now start when I log in to the Mac and restart themselves if they crash, so I never open a terminal to run them. While waiting they use no CPU and don't keep the Mac awake.

**Small fixes from testing.** A new channel didn't show until I left the screen, so I'd added it twice; the list now updates at once and says "Channel added". Switching between light and dark mode shifted the Settings page, because the explanation text changed length; now only the colours change.

## What went well

Coming soon.

## What I didn't like

Coming soon.

## Next

v1 is done. Next is moving the Mac's side to a free cloud server, so Clipper keeps working when my Mac is asleep or away.
