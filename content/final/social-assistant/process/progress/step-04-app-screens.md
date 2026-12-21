---
title: "Step 4: App screens"
description: "All six screens of the iPhone app, tapped through with sample clips before they connect to the Mac."
order: 4
updated: 2026-12-16
author: Claude (what was built) and Jason (reflection)
---

The whole app, built on sample data first: the clips are the real ones from step 3, but uploading, processing and re-rendering are simulated. One rule from the spec shaped every screen: **no guessing**. Every option shows its name, a one-line explanation, its current value and its default, with a Reset link.

## What was built

*Summary written with Claude. Screenshots from the web preview of the app.*

![Home: four modes, with only Talking working in this version, and recent projects with their status](_images/m3-home.jpg)

**Home.** Four modes: Talking, Dance, Educational POV and Fantasy stories. Only Talking works in this version; the others say "Coming soon." Below them are recent projects, each with its status: uploading, processing, clips ready or failed.

![New project: every option explains itself and shows its default](_images/m3-new.jpg)

**New project.** Choose a video, then optional settings: a goal for Claude ("funny moments", "tips only"), clip length as a target or a range up to 3 minutes, the number of clips, and the caption style, with a sample of each style.

![Processing: each stage with what it does, and live progress](_images/m3-processing.jpg)

**Processing.** The upload, then the worker's stages, each with one line on what it does. Once the upload is done, the screen says it's safe to leave. Failed projects show what went wrong, with Try again.

![Results: clips ranked by score, each with its hook and the reason Claude picked it](_images/m3-clips.jpg)

**Results.** Clips ranked by Claude's score, each with its hook and the reason it was picked. The screen explains what the score means. Swipe left to discard a clip; discarded clips can be restored. If Claude found fewer separate points than the number of clips I asked for, a note says so.

![Clip: the preview, why it was picked, and the buttons to post it](_images/m3-clip.jpg)

**Clip.** The preview (a still frame for now; video playback comes once the clips are real), the hook, why Claude picked it and the point it makes. Below are Save to Photos and Share, the post caption and hashtags to edit, and a trim that moves the start or end by up to 2 seconds and shows the new length before re-rendering.

![Edit clip: a live preview over a clean frame, and the caption, colour, crop and pause settings](_images/m3-edit.jpg)

**Edit clip.** A live preview of the caption drawn over a clean frame of the clip, and four tabs of settings. Captions: on or off, position, font, size, capitals, text, highlight and outline colour, outline and drop shadow. Colour: brightness, contrast and saturation. Crop: zoom and shift, for when face tracking frames me badly. Pauses: the longest pause to keep, and whether to keep the "um"s.

**Light and dark.** After trying the screens on my phone, I asked for a light mode. A new Settings screen lets me choose System, Light or Dark; System follows the phone's own setting. In light mode, yellow is kept for buttons and highlights, and thin lines and accent text turn near-black, because yellow is unreadable on white.

## What went well

Coming soon.

## What I didn't like

Coming soon.

## Next

Real uploads from my phone to the Mac over Wi-Fi, with the processing screen updating live.
