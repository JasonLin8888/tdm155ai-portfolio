---
title: "Step 17: Clips and a demo editor with split screens"
description: "Mark the best part of each take, put them together over the music like in a video editor, show overlapping takes side by side, and export an MP4."
order: 17
updated: 2026-12-28
author: Claude (what was built) and Jason (reflection)
---

After filming, a choreographer usually wants one video that teaches the dance: the best take of each part, or two versions side by side to compare. Jason's plan had clips, a demo editor, split screens and export as separate pieces. Claude made them one new page, **Demo**, between Record and Blocking. The reasons behind each choice are in the [decisions](/final/choreographer/process/decisions).

*Code: commit [`f15dabe`](https://github.com/JasonLin8888/choreographer/tree/f15dabe) in the choreographer repo.*

## What was built

*Summary written with Claude.*

**Clips.** While watching a take, I and O mark the start and end of a good part, and Save clip keeps it (named after the 8-count it starts on). Clips are listed under their take with a note, and "Add to demo" puts one on the demo. Nothing is copied: a clip is just where it is in the take.

**The demo editor.** It's laid out like a video editor:
- **The preview** on top, with play, pause and Space.
- **The music track**, with its waveform and 8-count numbers. It can be dragged to start later, if someone talks first.
- **Video tracks** below. Each piece lands **where it was danced to the music**, since every take is lined up with the cut. Dragged, it snaps back to that spot or to an 8-count; Alt places it freely. Its edges trim it.
- **A library** of takes and clips on the side, with "+ Whole take" and "+ Add".

**Split screens.** Where pieces overlap, they share the screen. By default it's an automatic grid that loses the least picture. Presets are big + small, two-thirds + stacked, and quadrants + center. Boxes can be dragged and resized by hand (snapping to thirds and halves), with "Bring to front" and "Reset to auto". Changes animate over half a second. "View" switches to one track, like cutting to one camera angle.

**Gaps and sound.** The first time the demo has a stretch with no video, Groovy asks whether gaps should hold the last picture or go black; each gap can be changed by clicking it. Sound can be the clean music cut, the videos' own sound (counting or talking through the moves), or a mix with the music underneath, and each piece has its own volume.

**Export.** An MP4 in 16:9, 9:16 or square, made on the computer (Chrome or Edge), to download or save to the dance's Drive folder. The preview and the export draw each frame with the same code, so the video matches what's on screen. It can be exported as laid out or as one track only. A dance can have several named demos.

![The demo editor: three takes overlapping in a "big + small" layout, the music track with its 8-counts, and the takes and clips library](_images/step-17-demo.jpg)

*Tested with a test dance, generated music and three test videos that show their own time, so the split screen and the export could be checked frame by frame. A 40-second demo exported in about 15 seconds.*

## What went well

Coming soon.

## What I didn't like

Coming soon.
